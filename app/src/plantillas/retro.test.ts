import { describe, expect, it } from "vitest";
import { crearGuardado } from "../guardado/guardado";
import { tableroNuevo, VERSION, type PostIt, type Tablero } from "../tablero/formato";
import { aplicar } from "../tablero/operaciones";
import { plantillaRetro } from "./retro";

const cargar = (tablero: Tablero) =>
  plantillaRetro(tablero).reduce((t, objeto) => aplicar(t, { tipo: "crear", objeto }), tablero);

const postIt = (id: string, x: number, y: number, orden: number): PostIt => ({
  id,
  tipo: "postit",
  x,
  y,
  orden,
  color: "amarillo",
  texto: id,
});

const conContenido = () =>
  [postIt("a", -500, 300, 1), postIt("b", 900, -200, 7)].reduce(
    (t, objeto) => aplicar(t, { tipo: "crear", objeto }),
    tableroNuevo(),
  );

describe("plantilla Start/Stop/Continue", () => {
  it("en un tablero vacío pone tres columnas centradas", () => {
    const nuevos = plantillaRetro(tableroNuevo());
    expect(nuevos.map((p) => p.texto)).toEqual(["Empezar", "Parar", "Continuar"]);
    expect(nuevos.map((p) => [p.x, p.y])).toEqual([[-192, 0], [0, 0], [192, 0]]);
    expect(new Set(nuevos.map((p) => p.color)).size).toBe(3);
  });

  it("con contenido va a la derecha de todo, a la altura de lo más alto y por encima", () => {
    const nuevos = plantillaRetro(conContenido());
    expect(nuevos.map((p) => p.x)).toEqual([1260, 1452, 1644]);
    expect(nuevos.every((p) => p.y === -200)).toBe(true);
    expect(nuevos.map((p) => p.orden)).toEqual([8, 9, 10]);
  });

  it("no modifica los post-its anteriores", () => {
    const antes = conContenido();
    const despues = cargar(antes);
    expect(despues.objetos.a).toEqual(antes.objetos.a);
    expect(despues.objetos.b).toEqual(antes.objetos.b);
    expect(Object.keys(despues.objetos)).toHaveLength(5);
  });

  it("cargada dos veces, el segundo juego va a la derecha del primero", () => {
    const una = cargar(tableroNuevo());
    const segundo = plantillaRetro(una);
    expect(segundo.map((p) => p.x)).toEqual([552, 744, 936]);
    expect(Object.keys(cargar(una).objetos)).toHaveLength(6);
  });

  it("se guarda y se lee igual, con la misma versión del formato", () => {
    const datos = new Map<string, string>();
    const guardado = crearGuardado(() => ({
      getItem: (clave) => datos.get(clave) ?? null,
      setItem: (clave, valor) => void datos.set(clave, valor),
      removeItem: (clave) => void datos.delete(clave),
    }));
    const tablero = cargar(tableroNuevo());
    expect(guardado.guardar(tablero)).toBe(true);
    const leido = guardado.leer().tablero;
    expect(leido).toEqual(tablero);
    expect(leido.version).toBe(VERSION);
  });
});
