import { DurableObject } from "cloudflare:workers";
import { MAX_MENSAJE, MAX_MENSAJE_INICIAL, PROTOCOLO, type MensajeServidor, type Motivo } from "../../app/src/compartir/protocolo";
import { VERSION, type Tablero } from "../../app/src/tablero/formato";
import { cabeOtraPersona, crearRitmo, limpiarNombre, limpiarTablero, origenAdmitido, recibir, salaDeRuta } from "./sala";

/** Lo que se recuerda de cada conexión aunque la sala hiberne. */
interface Persona {
  id: string;
  nombre?: string;
}

/** Un tablero compartido: recibe los cambios, los guarda y los reparte. */
export class Sala extends DurableObject<Env> {
  private tablero: Tablero | null = null;
  private ritmos = new Map<string, (ahora: number) => boolean>();

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    // Los latidos se contestan sin despertar la sala.
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
  }

  async fetch(): Promise<Response> {
    // Con margen sobre el máximo de personas, para poder explicar a quien sobra por qué no entra.
    if (this.ctx.getWebSockets().length >= 60) return new Response("Sala llena", { status: 503 });
    const [cliente, servidor] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(servidor);
    servidor.serializeAttachment({ id: crypto.randomUUID() } satisfies Persona);
    return new Response(null, { status: 101, webSocket: cliente });
  }

  webSocketMessage(ws: WebSocket, mensaje: string | ArrayBuffer) {
    const persona = ws.deserializeAttachment() as Persona;
    let ritmo = this.ritmos.get(persona.id);
    if (!ritmo) this.ritmos.set(persona.id, (ritmo = crearRitmo()));
    if (!ritmo(Date.now())) return ws.close(1008, "Demasiados mensajes");

    if (typeof mensaje !== "string" || mensaje.length > (persona.nombre ? MAX_MENSAJE : MAX_MENSAJE_INICIAL)) {
      return ws.close(1009, "Mensaje no válido");
    }
    let datos: any;
    try {
      datos = JSON.parse(mensaje);
    } catch {
      return this.rechazar(ws, "invalido");
    }
    if (datos?.t === "hola" && !persona.nombre) return this.entrar(ws, persona, datos);
    if (datos?.t === "op" && persona.nombre && Number.isSafeInteger(datos.n)) return this.cambiar(ws, persona, datos.n, datos.op);
    this.rechazar(ws, "invalido");
  }

  webSocketClose(ws: WebSocket) {
    this.salir(ws);
  }

  webSocketError(ws: WebSocket) {
    this.salir(ws);
  }

  private entrar(ws: WebSocket, persona: Persona, datos: any) {
    if (datos.v !== PROTOCOLO) return this.despedir(ws, "version");
    const nombre = limpiarNombre(datos.nombre);
    if (!nombre) return this.despedir(ws, "invalido");
    if (!cabeOtraPersona(this.nombres().length)) return this.despedir(ws, "llena");

    let tablero = this.leer();
    if (!tablero) {
      if (datos.inicial === undefined) return this.despedir(ws, "no-existe");
      const inicial = limpiarTablero(datos.inicial);
      if (typeof inicial === "string") return this.despedir(ws, inicial);
      tablero = this.crear(inicial);
    }
    ws.serializeAttachment({ ...persona, nombre } satisfies Persona);
    this.enviar(ws, { t: "tablero", yo: persona.id, tablero, personas: this.nombres() });
    this.repartir({ t: "personas", nombres: this.nombres() }, ws);
  }

  private cambiar(ws: WebSocket, persona: Persona, n: number, op: unknown) {
    const tablero = this.leer();
    if (!tablero) return this.despedir(ws, "no-existe");
    const resultado = recibir(tablero, op);
    if ("motivo" in resultado) return this.rechazar(ws, resultado.motivo, n);
    if (resultado.cambia) {
      this.escribir(resultado.tablero, resultado.op.tipo === "crear" ? resultado.op.objeto.id : resultado.op.id);
    }
    // También a quien lo envió: así sabe que está hecho y en qué orden.
    this.repartir({ t: "op", de: persona.id, n, op: resultado.op });
  }

  private salir(ws: WebSocket) {
    const persona = ws.deserializeAttachment() as Persona;
    this.ritmos.delete(persona.id);
    try {
      ws.close(1000);
    } catch {
      // Ya estaba cerrada.
    }
    if (persona.nombre) this.repartir({ t: "personas", nombres: this.nombres(ws) }, ws);
  }

  private nombres(sin?: WebSocket): string[] {
    return this.ctx
      .getWebSockets()
      .filter((s) => s !== sin && s.readyState === WebSocket.OPEN)
      .flatMap((s) => (s.deserializeAttachment() as Persona).nombre ?? []);
  }

  private enviar(ws: WebSocket, mensaje: MensajeServidor) {
    try {
      ws.send(JSON.stringify(mensaje));
    } catch {
      // Se está cerrando; al reconectar recibirá el tablero entero.
    }
  }

  private repartir(mensaje: MensajeServidor, menos?: WebSocket) {
    for (const s of this.ctx.getWebSockets()) {
      if (s !== menos && (s.deserializeAttachment() as Persona).nombre) this.enviar(s, mensaje);
    }
  }

  private rechazar(ws: WebSocket, motivo: Motivo, n?: number) {
    this.enviar(ws, { t: "error", motivo, n });
  }

  private despedir(ws: WebSocket, motivo: Motivo) {
    this.rechazar(ws, motivo);
    ws.close(1000, motivo);
  }

  // Guardado: un post-it por fila. Las tablas solo se crean al compartir, para que
  // probar enlaces que no existen no escriba nada.

  private leer(): Tablero | null {
    if (this.tablero) return this.tablero;
    const sql = this.ctx.storage.sql;
    if (!sql.exec("SELECT 1 FROM sqlite_master WHERE name = 'ficha'").toArray().length) return null;
    const ficha = sql.exec<{ id: string; nombre: string }>("SELECT id, nombre FROM ficha").toArray()[0];
    if (!ficha) return null;
    const objetos: Tablero["objetos"] = {};
    for (const fila of sql.exec<{ id: string; datos: string }>("SELECT id, datos FROM objetos")) {
      objetos[fila.id] = JSON.parse(fila.datos);
    }
    return (this.tablero = { version: VERSION, id: ficha.id, nombre: ficha.nombre, objetos });
  }

  private crear(tablero: Tablero): Tablero {
    const sql = this.ctx.storage.sql;
    this.ctx.storage.transactionSync(() => {
      sql.exec("CREATE TABLE ficha (id TEXT PRIMARY KEY, nombre TEXT NOT NULL) WITHOUT ROWID");
      sql.exec("CREATE TABLE objetos (id TEXT PRIMARY KEY, datos TEXT NOT NULL) WITHOUT ROWID");
      sql.exec("INSERT INTO ficha VALUES (?, ?)", tablero.id, tablero.nombre);
      for (const o of Object.values(tablero.objetos)) sql.exec("INSERT INTO objetos VALUES (?, ?)", o.id, JSON.stringify(o));
    });
    return (this.tablero = tablero);
  }

  private escribir(tablero: Tablero, id: string) {
    const objeto = tablero.objetos[id];
    if (objeto) this.ctx.storage.sql.exec("INSERT OR REPLACE INTO objetos VALUES (?, ?)", id, JSON.stringify(objeto));
    else this.ctx.storage.sql.exec("DELETE FROM objetos WHERE id = ?", id);
    this.tablero = tablero;
  }
}

export default {
  fetch(peticion, env) {
    const sala = salaDeRuta(new URL(peticion.url).pathname);
    if (!sala) return new Response("PizarrÁgil: aquí no hay nada", { status: 404 });
    if (peticion.headers.get("Upgrade") !== "websocket") return new Response("Se esperaba un WebSocket", { status: 426 });
    if (!origenAdmitido(peticion.headers.get("Origin"), peticion.url, env.ORIGENES)) {
      return new Response("Origen no admitido", { status: 403 });
    }
    return env.SALA.getByName(sala).fetch(peticion);
  },
} satisfies ExportedHandler<Env>;
