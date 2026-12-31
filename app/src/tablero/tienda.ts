import { useSyncExternalStore } from "react";
import { crearConexion, type Conexion, type Vista } from "../compartir/conexion";
import { CLAVE_COMPARTIR, leerSala, recordado, recordar, SERVIDOR } from "../compartir/enlace";
import { crearGuardado, crearGuardador, type LecturaInicial } from "../guardado/guardado";
import { tableroNuevo } from "./formato";
import { aplicar, type Operacion } from "./operaciones";

// Guarda el tablero abierto y es la única puerta para cambiarlo. Puede ser el de este
// dispositivo o uno compartido (si el enlace lleva sala); cambiar de uno a otro recarga la página.

export const SALA = SERVIDOR ? leerSala(location.hash) : null;

const guardado = crearGuardado(() => window.localStorage);
// En una sala no se abre el tablero local, para no tocarlo.
export const lecturaInicial: LecturaInicial = SALA ? { tablero: tableroNuevo() } : guardado.leer();

let tablero = lecturaInicial.tablero;
let guardando = lecturaInicial.problema !== "sin-acceso" && lecturaInicial.copiado !== false;
let conexion: Conexion | null = null;
let sala: Vista = { tablero, fase: "conectando", personas: [], motivo: null, listo: false };
const oyentes = new Set<() => void>();
const avisar = () => oyentes.forEach((oyente) => oyente());

const guardador = crearGuardador(guardado.guardar, (bien) => {
  if (bien === guardando) return;
  guardando = bien;
  avisar();
});

export const leerTableroActual = () => tablero;

export function operar(operacion: Operacion) {
  if (SALA) return conexion?.operar(operacion);
  const nuevo = aplicar(tablero, operacion);
  if (nuevo === tablero) return;
  tablero = nuevo;
  guardador.programar(tablero);
  avisar();
}

/** Entra en la sala del enlace. Si la estamos creando, lleva el tablero local. */
export function entrar(nombre: string) {
  if (!SALA || conexion) return;
  const compartiendo = recordado("sesion", CLAVE_COMPARTIR) === SALA;
  conexion = crearConexion({
    crear: () => new WebSocket(`${SERVIDOR.replace(/\/$/, "")}/sala/${SALA}`),
    nombre,
    vacio: tablero,
    inicial: compartiendo ? guardado.leer().tablero : undefined,
    alCambiar: (vista) => {
      sala = vista;
      tablero = vista.tablero;
      if (vista.listo && compartiendo) recordar("sesion", CLAVE_COMPARTIR, null);
      avisar();
    },
  });
  sala = conexion.vista();
  tablero = sala.tablero;
  avisar();
}

/** Crea una sala con el tablero local. El local se queda como está. */
export function compartir(id: string) {
  guardador.ya();
  recordar("sesion", CLAVE_COMPARTIR, id);
  location.hash = `t=${id}`;
}

function suscribir(oyente: () => void) {
  oyentes.add(oyente);
  return () => void oyentes.delete(oyente);
}
export const useTablero = () => useSyncExternalStore(suscribir, leerTableroActual);
/** Falso cuando el navegador no deja guardar. */
export const useGuardando = () => useSyncExternalStore(suscribir, () => guardando);
export const useSala = () => useSyncExternalStore(suscribir, () => sala);

window.addEventListener("hashchange", () => location.reload());
window.addEventListener("pagehide", () => {
  guardador.ya();
  conexion?.enviarYa();
});
window.addEventListener("online", () => conexion?.reintentar());
window.addEventListener("offline", () => conexion?.perder());
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") return conexion?.reintentar();
  guardador.ya();
  conexion?.enviarYa();
});
