// La lógica de una sala, sin nada de Cloudflare, para poder probarla sola.
import { ES_SALA, MAX_NOMBRE, MAX_POSTITS, MAX_PERSONAS, type Motivo } from "../../app/src/compartir/protocolo";
import { COLORES, recortarTexto, VERSION, type PostIt, type Tablero } from "../../app/src/tablero/formato";
import { aplicar, type Cambios, type Operacion } from "../../app/src/tablero/operaciones";

const esObjeto = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const esId = (v: unknown): v is string => typeof v === "string" && /^[0-9a-zA-Z-]{1,64}$/.test(v);

const CAMPOS: Record<keyof Cambios, (v: unknown) => boolean> = {
  x: (v) => Number.isFinite(v) && Math.abs(v as number) <= 1e7,
  y: (v) => Number.isFinite(v) && Math.abs(v as number) <= 1e7,
  orden: (v) => Number.isFinite(v),
  color: (v) => (COLORES as readonly unknown[]).includes(v),
  texto: (v) => typeof v === "string" && v.length <= 2000,
};

/** Devuelve el post-it con solo los campos conocidos, o nada si alguno no vale. */
function limpiarPostIt(v: unknown): PostIt | null {
  if (!esObjeto(v) || !esId(v.id) || v.tipo !== "postit") return null;
  if (!Object.entries(CAMPOS).every(([campo, vale]) => vale(v[campo]))) return null;
  const { id, x, y, orden, color, texto } = v as unknown as PostIt;
  return { id, tipo: "postit", x, y, orden, color, texto: recortarTexto(texto) };
}

export function limpiarOperacion(v: unknown): Operacion | null {
  if (!esObjeto(v)) return null;
  if (v.tipo === "borrar") return esId(v.id) ? { tipo: "borrar", id: v.id } : null;
  if (v.tipo === "crear") {
    const objeto = limpiarPostIt(v.objeto);
    return objeto && { tipo: "crear", objeto };
  }
  if (v.tipo !== "cambiar" || !esId(v.id) || !esObjeto(v.cambios)) return null;
  const cambios = Object.entries(v.cambios);
  if (!cambios.length || !cambios.every(([c, valor]) => Object.hasOwn(CAMPOS, c) && CAMPOS[c as keyof Cambios](valor))) return null;
  const limpios = Object.fromEntries(cambios) as Cambios;
  if (limpios.texto !== undefined) limpios.texto = recortarTexto(limpios.texto);
  return { tipo: "cambiar", id: v.id, cambios: limpios };
}

/** Comprueba el tablero que llega al compartir por primera vez. */
export function limpiarTablero(v: unknown): Tablero | Motivo {
  if (!esObjeto(v) || v.version !== VERSION || !esId(v.id) || typeof v.nombre !== "string" || !esObjeto(v.objetos)) return "invalido";
  const entradas = Object.entries(v.objetos);
  if (entradas.length > MAX_POSTITS) return "lleno";
  const objetos: Record<string, PostIt> = {};
  for (const [id, objeto] of entradas) {
    const limpio = limpiarPostIt(objeto);
    if (!limpio || limpio.id !== id) return "invalido";
    objetos[id] = limpio;
  }
  return { version: VERSION, id: v.id, nombre: v.nombre.slice(0, 100), objetos };
}

export function limpiarNombre(v: unknown): string | null {
  if (typeof v !== "string") return null;
  return Array.from(v.trim()).slice(0, MAX_NOMBRE).join("") || null;
}

export const cabeOtraPersona = (dentro: number) => dentro < MAX_PERSONAS;

export type Resultado = { motivo: Motivo } | { op: Operacion; tablero: Tablero; cambia: boolean };

/** Aplica un cambio recibido respetando los límites. */
export function recibir(tablero: Tablero, datos: unknown): Resultado {
  const op = limpiarOperacion(datos);
  if (!op) return { motivo: "invalido" };
  if (op.tipo === "crear" && !Object.hasOwn(tablero.objetos, op.objeto.id) && Object.keys(tablero.objetos).length >= MAX_POSTITS) {
    return { motivo: "lleno" };
  }
  const nuevo = aplicar(tablero, op);
  return { op, tablero: nuevo, cambia: nuevo !== tablero };
}

/** Cubo de fichas: admite ráfagas, pero no un goteo sin fin de mensajes. */
export function crearRitmo(rafaga = 200, porSegundo = 20) {
  let fichas = rafaga;
  let antes: number | null = null;
  return (ahora: number) => {
    if (antes !== null) fichas = Math.min(rafaga, fichas + ((ahora - antes) / 1000) * porSegundo);
    antes = ahora;
    if (fichas < 1) return false;
    fichas -= 1;
    return true;
  };
}

/** En local se admite cualquier página de la red de casa; publicado, solo las de la lista. */
export function origenAdmitido(origen: string | null, servidor: string, lista: string): boolean {
  const local = (host: string) => /^(localhost|127\.0\.0\.1|\[::1\]|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+)$/.test(host);
  if (!origen) return false;
  if (lista.split(",").map((o) => o.trim()).includes(origen)) return true;
  try {
    return local(new URL(servidor).hostname) && local(new URL(origen).hostname);
  } catch {
    return false;
  }
}

export const salaDeRuta = (ruta: string) => {
  const id = ruta.match(/^\/sala\/([^/]+)$/)?.[1];
  return id && ES_SALA.test(id) ? id : null;
};
