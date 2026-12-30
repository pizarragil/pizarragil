import { recortarTexto, type PostIt, type Tablero } from "./formato";

// Todo cambio del tablero es una de estas tres operaciones, sobre un solo objeto.
// En el Sprint 2 serán también los mensajes que se envíen al servidor.
export type Cambios = Partial<Pick<PostIt, "x" | "y" | "orden" | "color" | "texto">>;

export type Operacion =
  | { tipo: "crear"; objeto: PostIt }
  | { tipo: "cambiar"; id: string; cambios: Cambios }
  | { tipo: "borrar"; id: string };

/** Devuelve el tablero con la operación hecha. Si no hay nada que hacer, devuelve el mismo tablero. */
export function aplicar(tablero: Tablero, operacion: Operacion): Tablero {
  const { objetos } = tablero;
  switch (operacion.tipo) {
    case "crear": {
      const { objeto } = operacion;
      if (Object.hasOwn(objetos, objeto.id)) return tablero;
      return { ...tablero, objetos: { ...objetos, [objeto.id]: { ...objeto, texto: recortarTexto(objeto.texto) } } };
    }
    case "cambiar": {
      if (!Object.hasOwn(objetos, operacion.id)) return tablero;
      const nuevo = { ...objetos[operacion.id], ...operacion.cambios };
      nuevo.texto = recortarTexto(nuevo.texto);
      return { ...tablero, objetos: { ...objetos, [operacion.id]: nuevo } };
    }
    case "borrar": {
      if (!Object.hasOwn(objetos, operacion.id)) return tablero;
      const { [operacion.id]: _borrado, ...resto } = objetos;
      return { ...tablero, objetos: resto };
    }
  }
}

/** Post-its de abajo arriba. Con el mismo orden, decide el identificador. */
export function deAbajoArriba(tablero: Tablero): PostIt[] {
  return Object.values(tablero.objetos).sort((a, b) => a.orden - b.orden || (a.id < b.id ? -1 : 1));
}

/** Orden necesario para que un post-it quede encima de todos. Si ya lo está, conserva el suyo. */
export function ordenEncima(tablero: Tablero, id?: string): number {
  const ultimo = deAbajoArriba(tablero).at(-1);
  if (!ultimo) return 1;
  return ultimo.id === id ? ultimo.orden : ultimo.orden + 1;
}
