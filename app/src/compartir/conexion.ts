// La conexión con la sala: entra, envía, recibe y se reconecta sola.
import type { Tablero } from "../tablero/formato";
import type { Operacion } from "../tablero/operaciones";
import { PROTOCOLO, type MensajeApp, type MensajeServidor, type Motivo } from "./protocolo";
import { alReconectar, apuntar, descartar, estadoInicial, marcarEnviados, puedeEsperar, recibirOperacion, visible, type Estado } from "./sincronia";

export type Fase = "conectando" | "conectado" | "reconectando" | "fuera";

export interface Vista {
  tablero: Tablero;
  fase: Fase;
  personas: string[];
  /** Por qué no se puede entrar, o qué se ha rechazado. */
  motivo: Motivo | null;
  /** Ya ha llegado el tablero del servidor al menos una vez. */
  listo: boolean;
}

export type Socket = Pick<WebSocket, "send" | "close" | "onopen" | "onmessage" | "onclose">;

export interface Opciones {
  crear: () => Socket;
  nombre: string;
  vacio: Tablero;
  inicial?: Tablero;
  alCambiar: (vista: Vista) => void;
}

const ESPERA_TEXTO = 300;
const LATIDO = 20_000;
const PLAZO_LATIDO = 8_000;

export function crearConexion({ crear, nombre, vacio, inicial, alCambiar }: Opciones) {
  let estado: Estado = estadoInicial(inicial ?? vacio);
  let vista: Vista = { tablero: visible(estado), fase: "conectando", personas: [], motivo: null, listo: false };
  let socket: Socket | null = null;
  let yo = "";
  let intentos = 0;
  let reintento: ReturnType<typeof setTimeout> | undefined;
  let envio: ReturnType<typeof setTimeout> | undefined;
  let latido: ReturnType<typeof setTimeout> | undefined;
  let plazo: ReturnType<typeof setTimeout> | undefined;

  function publicar(cambios: Partial<Vista> = {}) {
    vista = { ...vista, ...cambios, tablero: visible(estado) };
    alCambiar(vista);
  }

  const mandar = (mensaje: MensajeApp) => socket?.send(JSON.stringify(mensaje));

  function enviarPendientes() {
    clearTimeout(envio);
    envio = undefined;
    if (vista.fase !== "conectado") return;
    const marcado = marcarEnviados(estado);
    estado = marcado.estado;
    for (const p of marcado.envio) mandar({ t: "op", n: p.n, op: p.op });
  }

  function latir() {
    clearTimeout(latido);
    latido = setTimeout(() => {
      socket?.send("ping");
      plazo = setTimeout(perder, PLAZO_LATIDO);
    }, LATIDO);
  }

  function soltar() {
    for (const reloj of [reintento, envio, latido, plazo]) clearTimeout(reloj);
    envio = undefined;
    if (!socket) return;
    socket.onopen = socket.onmessage = socket.onclose = null;
    socket.close();
    socket = null;
  }

  /** Se ha cortado: se vuelve a intentar, cada vez con más calma. */
  function perder() {
    if (vista.fase === "fuera") return;
    soltar();
    publicar({ fase: vista.listo ? "reconectando" : "conectando", personas: [] });
    reintento = setTimeout(conectar, Math.min(10_000, 500 * 2 ** intentos++));
  }

  function alLlegar(texto: string) {
    clearTimeout(plazo);
    latir();
    if (texto === "pong") return;
    const m = JSON.parse(texto) as MensajeServidor;
    if (m.t === "tablero") {
      yo = m.yo;
      intentos = 0;
      estado = alReconectar(estado, m.tablero);
      publicar({ fase: "conectado", personas: m.personas, listo: true, motivo: null });
      enviarPendientes();
    } else if (m.t === "op") {
      estado = recibirOperacion(estado, m.op, m.de === yo ? m.n : null);
      publicar();
    } else if (m.t === "personas") {
      publicar({ personas: m.nombres });
    } else if (m.n !== undefined) {
      estado = descartar(estado, m.n);
      publicar({ motivo: m.motivo });
    } else if (vista.fase !== "conectado") {
      // Rechazo al entrar: no tiene sentido insistir.
      soltar();
      publicar({ fase: "fuera", motivo: m.motivo });
    }
  }

  function conectar() {
    soltar();
    socket = crear();
    socket.onopen = () => {
      // El tablero inicial va siempre hasta que el servidor contesta; si la sala ya existe, lo ignora.
      mandar({ t: "hola", v: PROTOCOLO, nombre, inicial: vista.listo ? undefined : inicial });
      plazo = setTimeout(perder, PLAZO_LATIDO);
    };
    socket.onmessage = (e) => alLlegar(String(e.data));
    socket.onclose = perder;
  }

  conectar();

  return {
    vista: () => vista,
    operar(op: Operacion) {
      estado = apuntar(estado, op);
      publicar();
      if (!puedeEsperar(estado)) enviarPendientes();
      else envio ??= setTimeout(enviarPendientes, ESPERA_TEXTO);
    },
    /** Al volver a la pestaña o recuperar la red, sin esperar al siguiente reintento. */
    reintentar() {
      if (vista.fase === "conectado" || vista.fase === "fuera") return;
      intentos = 0;
      conectar();
    },
    perder,
    enviarYa: enviarPendientes,
    cerrar: soltar,
  };
}

export type Conexion = ReturnType<typeof crearConexion>;
