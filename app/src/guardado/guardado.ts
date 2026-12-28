import { leerTablero, tableroNuevo, type Tablero } from "../tablero/formato";

export const CLAVE = "pizarragil:tablero";
export const PREFIJO_COPIA = "pizarragil:copia:";

export type Almacen = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export interface LecturaInicial {
  tablero: Tablero;
  /** Por qué no se pudo abrir el tablero guardado, si pasó. */
  problema?: "danado" | "version" | "sin-acceso";
  /** Hay una copia intacta de lo que no se pudo leer. */
  copiado?: boolean;
}

export interface Guardado {
  leer(): LecturaInicial;
  /** Devuelve si se ha podido guardar. */
  guardar(tablero: Tablero): boolean;
}

/**
 * Lee y guarda el tablero en el dispositivo. Es la única pieza que conoce localStorage.
 * El almacén se pide cada vez porque el navegador puede bloquear hasta el acceso a él.
 */
export function crearGuardado(almacen: () => Almacen, ahora: () => number = Date.now): Guardado {
  // Mientras haya algo guardado que no hemos sabido leer, no se escribe encima sin apartarlo antes.
  let sinApartar = false;

  function apartar(): boolean {
    try {
      const guardado = almacen().getItem(CLAVE);
      if (guardado !== null) {
        const clave = PREFIJO_COPIA + ahora();
        almacen().setItem(clave, guardado);
        if (almacen().getItem(clave) !== guardado) return false;
        almacen().removeItem(CLAVE);
      }
      sinApartar = false;
      return true;
    } catch {
      return false;
    }
  }

  return {
    leer() {
      let texto: string | null;
      try {
        texto = almacen().getItem(CLAVE);
      } catch {
        sinApartar = true;
        return { tablero: tableroNuevo(), problema: "sin-acceso" };
      }
      if (texto === null) return { tablero: tableroNuevo() };
      const lectura = leerTablero(texto);
      if (lectura.ok) return { tablero: lectura.tablero };
      sinApartar = true;
      return { tablero: tableroNuevo(), problema: lectura.motivo, copiado: apartar() };
    },
    guardar(tablero) {
      if (sinApartar && !apartar()) return false;
      try {
        almacen().setItem(CLAVE, JSON.stringify(tablero));
        return true;
      } catch {
        return false;
      }
    },
  };
}

const ESPERA = 300;
const ESPERA_MAXIMA = 900;

/** Agrupa los cambios seguidos: guarda 300 ms después del último y siempre antes de un segundo. */
export function crearGuardador(guardar: (tablero: Tablero) => boolean, alTerminar: (bien: boolean) => void) {
  let pendiente: Tablero | null = null;
  let primero: number | null = null;
  let aviso: ReturnType<typeof setTimeout> | undefined;

  function ya() {
    clearTimeout(aviso);
    primero = null;
    if (!pendiente) return;
    const bien = guardar(pendiente);
    // Si falla, se conserva para volver a intentarlo con el próximo cambio o al cerrar.
    if (bien) pendiente = null;
    alTerminar(bien);
  }

  return {
    ya,
    programar(tablero: Tablero) {
      pendiente = tablero;
      primero ??= Date.now();
      clearTimeout(aviso);
      aviso = setTimeout(ya, Math.max(0, Math.min(ESPERA, primero + ESPERA_MAXIMA - Date.now())));
    },
  };
}
