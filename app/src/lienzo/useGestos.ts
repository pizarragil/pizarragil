import { useEffect, useRef, type RefObject } from "react";
import { distancia, pellizcar, type Punto, type Vista } from "./vista";

// Un solo sistema para ratón, dedo y lápiz. Los gestos posibles son:
// pulsar, arrastrar un post-it, desplazar el tablero y pellizcar con dos dedos.

const UMBRAL = 5;
const DOBLE_MS = 350;
const DOBLE_PX = 24;

type Gesto =
  | { tipo: "pulsar"; id: string | null; inicio: Punto; vista: Vista }
  | { tipo: "arrastrar"; id: string; inicio: Punto; vista: Vista }
  | { tipo: "desplazar"; inicio: Punto; vista: Vista }
  | { tipo: "pellizcar"; dedos: [number, number]; antes: [Punto, Punto]; vista: Vista }
  | { tipo: "escribir" };

export interface AccionesGestos {
  vista: () => Vista;
  cambiarVista: (vista: Vista) => void;
  /** Se pulsa fuera del post-it que se está escribiendo. */
  alEmpezar: () => void;
  alPulsar: (id: string | null, punto: Punto, doble: boolean) => void;
  /** Desplazamiento en unidades del tablero. */
  alArrastrar: (id: string, dx: number, dy: number) => void;
  alSoltar: (id: string, dx: number, dy: number) => void;
  alCancelar: () => void;
  /** Ya no queda ningún dedo ni botón pulsado, sea cual sea el gesto. */
  alAcabar: () => void;
}

export function useGestos(ref: RefObject<HTMLElement | null>, acciones: AccionesGestos) {
  const actuales = useRef(acciones);
  actuales.current = acciones;

  useEffect(() => {
    const el = ref.current!;
    const punteros = new Map<number, Punto>();
    let gesto: Gesto | null = null;
    let anterior: { id: string | null; punto: Punto; hora: number } | null = null;
    const a = () => actuales.current;

    const punto = (e: PointerEvent): Punto => {
      const caja = el.getBoundingClientRect();
      return { x: e.clientX - caja.left, y: e.clientY - caja.top };
    };
    const recorrido = (g: { inicio: Punto; vista: Vista }, p: Punto) =>
      [(p.x - g.inicio.x) / g.vista.zoom, (p.y - g.inicio.y) / g.vista.zoom] as const;

    function abajo(e: PointerEvent) {
      if (e.button !== 0 || punteros.size >= 2) return;
      const p = punto(e);
      const objetivo = e.target as Element;
      punteros.set(e.pointerId, p);

      if (punteros.size === 2) {
        if (gesto?.tipo === "arrastrar") a().alCancelar();
        const [[id1, p1], [id2, p2]] = [...punteros];
        for (const id of [id1, id2]) el.setPointerCapture(id);
        gesto = { tipo: "pellizcar", dedos: [id1, id2], antes: [p1, p2], vista: a().vista() };
        anterior = null;
        return;
      }
      if (objetivo.closest("textarea")) {
        gesto = { tipo: "escribir" };
        return;
      }
      a().alEmpezar();
      el.setPointerCapture(e.pointerId);
      const id = objetivo.closest<HTMLElement>("[data-postit]")?.dataset.postit ?? null;
      gesto = { tipo: "pulsar", id, inicio: p, vista: a().vista() };
    }

    function mover(e: PointerEvent) {
      if (!punteros.has(e.pointerId)) return;
      const p = punto(e);
      punteros.set(e.pointerId, p);
      if (gesto?.tipo === "pulsar" && distancia(p, gesto.inicio) >= UMBRAL) {
        const { id, inicio, vista } = gesto;
        gesto = id ? { tipo: "arrastrar", id, inicio, vista } : { tipo: "desplazar", inicio, vista };
        anterior = null;
      }
      if (gesto?.tipo === "arrastrar") {
        a().alArrastrar(gesto.id, ...recorrido(gesto, p));
      } else if (gesto?.tipo === "desplazar") {
        const { inicio, vista } = gesto;
        a().cambiarVista({ ...vista, x: vista.x + p.x - inicio.x, y: vista.y + p.y - inicio.y });
      } else if (gesto?.tipo === "pellizcar") {
        const [d1, d2] = gesto.dedos;
        a().cambiarVista(pellizcar(gesto.vista, gesto.antes, [punteros.get(d1)!, punteros.get(d2)!]));
      }
    }

    function arriba(e: PointerEvent) {
      if (!punteros.has(e.pointerId)) return;
      const p = punto(e);
      punteros.delete(e.pointerId);
      const terminado = gesto;
      gesto = null;
      if (terminado?.tipo === "pellizcar") {
        // El dedo que queda sigue desplazando el tablero, sin saltos.
        const [resto] = punteros.values();
        if (resto) gesto = { tipo: "desplazar", inicio: resto, vista: a().vista() };
      } else if (terminado?.tipo === "arrastrar") {
        a().alSoltar(terminado.id, ...recorrido(terminado, p));
      } else if (terminado?.tipo === "pulsar") {
        const { id } = terminado;
        const doble =
          anterior !== null && anterior.id === id && e.timeStamp - anterior.hora < DOBLE_MS && distancia(anterior.punto, p) < DOBLE_PX;
        anterior = doble ? null : { id, punto: p, hora: e.timeStamp };
        a().alPulsar(id, p, doble);
      }
      if (punteros.size === 0) a().alAcabar();
    }

    function cancelar(e: PointerEvent) {
      if (!punteros.delete(e.pointerId)) return;
      if (gesto?.tipo === "arrastrar") a().alCancelar();
      gesto = null;
      punteros.clear();
      a().alAcabar();
    }

    // Sin esto, tras el toque el móvil simula un clic de ratón que quitaría el foco al texto recién abierto.
    function finToque(e: TouchEvent) {
      if (e.cancelable && !(e.target as Element).closest("textarea")) e.preventDefault();
    }

    el.addEventListener("pointerdown", abajo);
    el.addEventListener("pointermove", mover);
    el.addEventListener("pointerup", arriba);
    el.addEventListener("pointercancel", cancelar);
    el.addEventListener("touchend", finToque, { passive: false });
    return () => {
      el.removeEventListener("pointerdown", abajo);
      el.removeEventListener("pointermove", mover);
      el.removeEventListener("pointerup", arriba);
      el.removeEventListener("pointercancel", cancelar);
      el.removeEventListener("touchend", finToque);
    };
  }, [ref]);
}
