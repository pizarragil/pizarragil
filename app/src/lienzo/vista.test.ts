import { describe, expect, it } from "vitest";
import { aPantalla, aTablero, asegurarVisible, pellizcar, siguienteZoom, verTodo, vistaInicial, zoomEn, type Punto, type Vista } from "./vista";

const cerca = (a: Punto, b: Punto) => {
  expect(a.x).toBeCloseTo(b.x, 6);
  expect(a.y).toBeCloseTo(b.y, 6);
};
const v: Vista = { x: 130, y: -45, zoom: 0.8 };
const t = { ancho: 1000, alto: 700 };
const m = { arriba: 80, abajo: 90, lados: 24 };

describe("vista", () => {
  it("convierte entre pantalla y tablero en los dos sentidos", () => {
    cerca(aPantalla(v, aTablero(v, { x: 321, y: 99 })), { x: 321, y: 99 });
  });
  it("el zoom deja quieto el punto, también en los límites", () => {
    const punto = { x: 400, y: 210 };
    for (const zoom of [0.01, 0.25, 1, 2.2, 99]) {
      const n = zoomEn(v, punto, zoom);
      cerca(aTablero(n, punto), aTablero(v, punto));
      expect(n.zoom).toBeGreaterThanOrEqual(0.25);
      expect(n.zoom).toBeLessThanOrEqual(3);
    }
  });
  it("al pellizcar, lo que había entre los dedos sigue entre los dedos", () => {
    const n = pellizcar(v, [{ x: 100, y: 100 }, { x: 200, y: 100 }], [{ x: 80, y: 140 }, { x: 280, y: 140 }]);
    expect(n.zoom).toBeCloseTo(1.6);
    cerca(aTablero(n, { x: 180, y: 140 }), aTablero(v, { x: 150, y: 100 }));
  });
  it("los botones van por pasos y se paran en los límites", () => {
    expect(siguienteZoom(1, 1)).toBe(1.25);
    expect(siguienteZoom(1.1, -1)).toBe(1);
    expect(siguienteZoom(3, 1)).toBe(3);
    expect(siguienteZoom(0.25, -1)).toBe(0.25);
  });
});

describe("ver todo", () => {
  it("vacío: vuelve al inicio al 100 %", () => expect(verTodo([], 168, t, m)).toEqual(vistaInicial(t)));
  it("un post-it: lo centra al 100 %", () => {
    const n = verTodo([{ x: 5000, y: -900 }], 168, t, m);
    expect(n.zoom).toBe(1);
    cerca(aPantalla(n, { x: 5000, y: -900 }), { x: 500, y: 80 + 530 / 2 });
  });
  it("varios: caben todos entre las barras", () => {
    const centros = [{ x: -700, y: 0 }, { x: 900, y: 400 }];
    const n = verTodo(centros, 168, t, m);
    for (const c of centros) {
      const p = aPantalla(n, c);
      const mitad = 84 * n.zoom - 0.001;
      expect(p.x - mitad).toBeGreaterThanOrEqual(24);
      expect(p.x + mitad).toBeLessThanOrEqual(976);
      expect(p.y - mitad).toBeGreaterThanOrEqual(80);
      expect(p.y + mitad).toBeLessThanOrEqual(610);
    }
  });
  it("demasiado separados: 25 % y centrado en el conjunto", () => {
    const n = verTodo([{ x: 0, y: 0 }, { x: 90000, y: 0 }], 168, t, m);
    expect(n.zoom).toBe(0.25);
    expect(aPantalla(n, { x: 45000, y: 0 }).x).toBeCloseTo(500);
  });
});

describe("asegurar visible", () => {
  const zona = { x1: 0, y1: 0, x2: 400, y2: 300 };
  const base = { x: 0, y: 0, zoom: 1 };
  it("no mueve lo que ya se ve", () => expect(asegurarVisible(base, { x: 200, y: 150 }, 100, zona)).toBe(base));
  it("sube lo que tapa el teclado", () => expect(asegurarVisible(base, { x: 200, y: 500 }, 100, zona).y).toBe(-250));
  it("si no cabe, enseña el principio", () => expect(asegurarVisible(base, { x: 200, y: 150 }, 500, zona)).toMatchObject({ x: 50, y: 100 }));
});
