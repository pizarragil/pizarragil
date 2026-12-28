// Cálculos de la vista: qué parte del tablero se ve y a qué tamaño.
// pantalla = tablero × zoom + (x, y)

export interface Punto {
  x: number;
  y: number;
}
export interface Vista extends Punto {
  zoom: number;
}
export interface Tamano {
  ancho: number;
  alto: number;
}
export interface Margenes {
  arriba: number;
  abajo: number;
  lados: number;
}

export const ZOOM_MIN = 0.25;
export const ZOOM_MAX = 3;
const PASOS = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3];

export const limitarZoom = (zoom: number) => Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, zoom));

export const aTablero = (v: Vista, p: Punto): Punto => ({ x: (p.x - v.x) / v.zoom, y: (p.y - v.y) / v.zoom });
export const aPantalla = (v: Vista, p: Punto): Punto => ({ x: p.x * v.zoom + v.x, y: p.y * v.zoom + v.y });

export const vistaInicial = (t: Tamano): Vista => ({ x: t.ancho / 2, y: t.alto / 2, zoom: 1 });

/** Cambia el zoom dejando quieto un punto de la pantalla. */
export function zoomEn(v: Vista, punto: Punto, zoom: number): Vista {
  const nuevo = limitarZoom(zoom);
  const fijo = aTablero(v, punto);
  return { x: punto.x - fijo.x * nuevo, y: punto.y - fijo.y * nuevo, zoom: nuevo };
}

export function siguienteZoom(zoom: number, sentido: 1 | -1): number {
  const margen = 0.005;
  return sentido === 1
    ? (PASOS.find((p) => p > zoom + margen) ?? ZOOM_MAX)
    : (PASOS.findLast((p) => p < zoom - margen) ?? ZOOM_MIN);
}

const medio = (a: Punto, b: Punto): Punto => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
export const distancia = (a: Punto, b: Punto) => Math.hypot(a.x - b.x, a.y - b.y);

/** Vista que resulta de pellizcar: el punto que estaba entre los dedos sigue entre los dedos. */
export function pellizcar(inicial: Vista, antes: [Punto, Punto], ahora: [Punto, Punto]): Vista {
  const escala = distancia(...ahora) / Math.max(1, distancia(...antes));
  const zoom = limitarZoom(inicial.zoom * escala);
  const fijo = aTablero(inicial, medio(...antes));
  const centro = medio(...ahora);
  return { x: centro.x - fijo.x * zoom, y: centro.y - fijo.y * zoom, zoom };
}

/** Vista en la que se ven todos los post-its, sin pasar del 100 %. */
export function verTodo(centros: Punto[], lado: number, t: Tamano, m: Margenes): Vista {
  if (centros.length === 0) return vistaInicial(t);
  const xs = centros.map((c) => c.x);
  const ys = centros.map((c) => c.y);
  const [x1, x2] = [Math.min(...xs) - lado / 2, Math.max(...xs) + lado / 2];
  const [y1, y2] = [Math.min(...ys) - lado / 2, Math.max(...ys) + lado / 2];
  const ancho = Math.max(1, t.ancho - m.lados * 2);
  const alto = Math.max(1, t.alto - m.arriba - m.abajo);
  const zoom = limitarZoom(Math.min(1, ancho / (x2 - x1), alto / (y2 - y1)));
  return {
    x: m.lados + ancho / 2 - ((x1 + x2) / 2) * zoom,
    y: m.arriba + alto / 2 - ((y1 + y2) / 2) * zoom,
    zoom,
  };
}

/** Desplaza lo justo para que un post-it quede dentro de la zona visible. */
export function asegurarVisible(v: Vista, centro: Punto, lado: number, zona: { x1: number; y1: number; x2: number; y2: number }): Vista {
  const p = aPantalla(v, centro);
  const mitad = (lado * v.zoom) / 2;
  const mover = (c: number, min: number, max: number) => {
    // Si no cabe entero, se ve desde el principio, que es donde empieza el texto.
    if (c - mitad < min || max - min < mitad * 2) return min - (c - mitad);
    return c + mitad > max ? max - (c + mitad) : 0;
  };
  const dx = mover(p.x, zona.x1, zona.x2);
  const dy = mover(p.y, zona.y1, zona.y2);
  return dx || dy ? { ...v, x: v.x + dx, y: v.y + dy } : v;
}
