// Formato de un tablero. Es un acuerdo compartido entre `app/` y `server/`:
// no se cambia sin hablarlo antes (ver docs/como-trabajamos.md).

export const VERSION = 1;
export const MAX_CARACTERES = 300;

export const COLORES = ["amarillo", "naranja", "rosa", "morado", "azul", "turquesa", "verde", "gris"] as const;
export type Color = (typeof COLORES)[number];

export interface PostIt {
  id: string;
  tipo: "postit";
  /** Centro del post-it, en unidades del tablero. */
  x: number;
  y: number;
  /** Cuál va encima: el número más alto. */
  orden: number;
  color: Color;
  texto: string;
}

export interface Tablero {
  version: typeof VERSION;
  id: string;
  nombre: string;
  objetos: Record<string, PostIt>;
}

/** Identificador al azar. No usa crypto.randomUUID porque falla al probar en el móvil por la red de casa. */
export function crearId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export function tableroNuevo(): Tablero {
  return { version: VERSION, id: crearId(), nombre: "Mi tablero", objetos: {} };
}

/** Recorta al límite contando caracteres completos, para no partir un emoji sencillo por la mitad. */
export function recortarTexto(texto: string): string {
  if (texto.length <= MAX_CARACTERES) return texto;
  return Array.from(texto).slice(0, MAX_CARACTERES).join("");
}

export type Lectura = { ok: true; tablero: Tablero } | { ok: false; motivo: "danado" | "version" };

const esObjeto = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

function esPostIt(v: unknown, id: string): v is PostIt {
  return (
    esObjeto(v) &&
    v.id === id &&
    v.tipo === "postit" &&
    Number.isFinite(v.x) &&
    Number.isFinite(v.y) &&
    Number.isFinite(v.orden) &&
    COLORES.includes(v.color as Color) &&
    typeof v.texto === "string"
  );
}

/** Convierte un texto guardado en un tablero, comprobando que está entero. */
export function leerTablero(texto: string): Lectura {
  let datos: unknown;
  try {
    datos = JSON.parse(texto);
  } catch {
    return { ok: false, motivo: "danado" };
  }
  if (!esObjeto(datos)) return { ok: false, motivo: "danado" };
  if (typeof datos.version === "number" && datos.version > VERSION) return { ok: false, motivo: "version" };
  const entero =
    datos.version === VERSION &&
    typeof datos.id === "string" &&
    typeof datos.nombre === "string" &&
    esObjeto(datos.objetos) &&
    Object.entries(datos.objetos).every(([id, objeto]) => esPostIt(objeto, id));
  return entero ? { ok: true, tablero: datos as unknown as Tablero } : { ok: false, motivo: "danado" };
}
