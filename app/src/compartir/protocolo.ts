// Mensajes entre `app/` y `server/`. Es un acuerdo compartido: no se cambia sin hablarlo antes.
import type { Tablero } from "../tablero/formato";
import type { Operacion } from "../tablero/operaciones";

export const PROTOCOLO = 1;
export const MAX_NOMBRE = 30;
export const MAX_POSTITS = 500;
export const MAX_PERSONAS = 30;
export const MAX_MENSAJE = 64 * 1024;
/** El primer mensaje al compartir lleva el tablero entero. */
export const MAX_MENSAJE_INICIAL = 256 * 1024;

export type MensajeApp =
  | { t: "hola"; v: number; nombre: string; inicial?: Tablero }
  | { t: "op"; n: number; op: Operacion };

export type Motivo = "no-existe" | "version" | "llena" | "lleno" | "invalido";

export type MensajeServidor =
  | { t: "tablero"; yo: string; tablero: Tablero; personas: string[] }
  | { t: "op"; de: string; n: number; op: Operacion }
  | { t: "personas"; nombres: string[] }
  | { t: "error"; motivo: Motivo; n?: number };

/** El identificador de una sala son 128 bits al azar: es la llave del tablero. */
export const ES_SALA = /^[0-9a-f]{32}$/;
