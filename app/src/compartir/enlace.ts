// El enlace de una sala y la dirección del servidor.
import { ES_SALA } from "./protocolo";

/** En desarrollo, el servidor local; publicada, la que se indique al compilar. Sin ella no hay «Compartir». */
export const SERVIDOR: string =
  import.meta.env.VITE_SERVIDOR || (import.meta.env.DEV && typeof location !== "undefined" ? `ws://${location.hostname}:8787` : "");

/** El identificador va detrás de «#», así no llega al servidor que publica la página. */
export function leerSala(hash: string): string | null {
  const id = new URLSearchParams(hash.slice(1)).get("t");
  return id && ES_SALA.test(id) ? id : null;
}

export const enlaceDe = (sala: string) => `${location.origin}${location.pathname}#t=${sala}`;

export const CLAVE_NOMBRE = "pizarragil:nombre";
/** Marca, solo en esta pestaña, de que la sala se está creando con el tablero local. */
export const CLAVE_COMPARTIR = "pizarragil:compartir";

/** El navegador puede tener bloqueado el guardado; entonces se sigue sin recordar. */
export function recordado(donde: "local" | "sesion", clave: string): string | null {
  try {
    return (donde === "local" ? localStorage : sessionStorage).getItem(clave);
  } catch {
    return null;
  }
}

export function recordar(donde: "local" | "sesion", clave: string, valor: string | null) {
  try {
    const almacen = donde === "local" ? localStorage : sessionStorage;
    if (valor === null) almacen.removeItem(clave);
    else almacen.setItem(clave, valor);
  } catch {
    // Sin guardado: habrá que escribir el nombre otra vez.
  }
}
