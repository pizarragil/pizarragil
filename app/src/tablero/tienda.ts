import { useSyncExternalStore } from "react";
import { crearGuardado, crearGuardador } from "../guardado/guardado";
import { aplicar, type Operacion } from "./operaciones";

// Guarda el tablero abierto y es la única puerta para cambiarlo.
// En el Sprint 2, `operar` enviará además cada operación al servidor.

const guardado = crearGuardado(() => window.localStorage);
export const lecturaInicial = guardado.leer();

let tablero = lecturaInicial.tablero;
let guardando = lecturaInicial.problema !== "sin-acceso" && lecturaInicial.copiado !== false;
const oyentes = new Set<() => void>();
const avisar = () => oyentes.forEach((oyente) => oyente());

const guardador = crearGuardador(guardado.guardar, (bien) => {
  if (bien === guardando) return;
  guardando = bien;
  avisar();
});

export const leerTableroActual = () => tablero;

export function operar(operacion: Operacion) {
  const nuevo = aplicar(tablero, operacion);
  if (nuevo === tablero) return;
  tablero = nuevo;
  guardador.programar(tablero);
  avisar();
}

function suscribir(oyente: () => void) {
  oyentes.add(oyente);
  return () => void oyentes.delete(oyente);
}
export const useTablero = () => useSyncExternalStore(suscribir, leerTableroActual);
/** Falso cuando el navegador no deja guardar. */
export const useGuardando = () => useSyncExternalStore(suscribir, () => guardando);

window.addEventListener("pagehide", guardador.ya);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") guardador.ya();
});
