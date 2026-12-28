import { describe, expect, it } from "vitest";
import { crearId, leerTablero, tableroNuevo, type PostIt } from "./formato";
import { aplicar, deAbajoArriba, ordenEncima } from "./operaciones";

const postIt = (id: string, mas: Partial<PostIt> = {}): PostIt => ({
  id, tipo: "postit", x: 0, y: 0, orden: 1, color: "amarillo", texto: "", ...mas,
});
const con = (...objetos: PostIt[]) =>
  objetos.reduce((t, objeto) => aplicar(t, { tipo: "crear", objeto }), tableroNuevo());

describe("operaciones", () => {
  it("crea, cambia y borra sin tocar el tablero anterior", () => {
    const vacio = tableroNuevo();
    const uno = aplicar(vacio, { tipo: "crear", objeto: postIt("a") });
    const cambiado = aplicar(uno, { tipo: "cambiar", id: "a", cambios: { x: 5, color: "rosa" } });
    expect(vacio.objetos).toEqual({});
    expect(uno.objetos.a.x).toBe(0);
    expect(cambiado.objetos.a).toEqual(postIt("a", { x: 5, color: "rosa" }));
    expect(aplicar(cambiado, { tipo: "borrar", id: "a" }).objetos).toEqual({});
  });
  it("no hace nada si el objeto no existe o ya existe", () => {
    const t = con(postIt("a"));
    expect(aplicar(t, { tipo: "cambiar", id: "z", cambios: { x: 1 } })).toBe(t);
    expect(aplicar(t, { tipo: "borrar", id: "z" })).toBe(t);
    expect(aplicar(t, { tipo: "crear", objeto: postIt("a", { x: 9 }) })).toBe(t);
  });
  it("conserva los 300 primeros caracteres sin partir emojis", () => {
    const t = con(postIt("a", { texto: "x".repeat(400) }), postIt("b"));
    expect(t.objetos.a.texto).toHaveLength(300);
    const emojis = aplicar(t, { tipo: "cambiar", id: "b", cambios: { texto: "😀".repeat(301) } });
    expect(emojis.objetos.b.texto).toBe("😀".repeat(300));
  });
  it("recupera un post-it borrado con los mismos datos", () => {
    const t = con(postIt("a", { x: 7, y: 8, orden: 4, color: "verde", texto: "hola" }), postIt("b"));
    const borrado = aplicar(t, { tipo: "borrar", id: "a" });
    expect(aplicar(borrado, { tipo: "crear", objeto: t.objetos.a }).objetos).toEqual(t.objetos);
  });
  it("ordena por «orden» y, si empatan, por identificador", () => {
    const t = con(postIt("c", { orden: 2 }), postIt("b", { orden: 2 }), postIt("a", { orden: 5 }));
    expect(deAbajoArriba(t).map((p) => p.id)).toEqual(["b", "c", "a"]);
    expect(ordenEncima(t, "b")).toBe(6);
    expect(ordenEncima(t, "a")).toBe(5);
    expect(ordenEncima(tableroNuevo())).toBe(1);
  });
});

describe("formato", () => {
  it("lee lo mismo que se escribió", () => {
    const t = con(postIt("a", { texto: "línea 1\nlínea 2 <b>😀</b>" }));
    expect(leerTablero(JSON.stringify(t))).toEqual({ ok: true, tablero: t });
  });
  it("distingue datos dañados de una versión más nueva", () => {
    const t = con(postIt("a"));
    const malos = ["", "{", "null", "[]", "{}", JSON.stringify({ ...t, objetos: { a: { ...t.objetos.a, x: "1" } } }),
      JSON.stringify({ ...t, objetos: { a: { ...t.objetos.a, color: "fucsia" } } }), JSON.stringify({ ...t, objetos: { z: t.objetos.a } })];
    for (const malo of malos) expect(leerTablero(malo)).toEqual({ ok: false, motivo: "danado" });
    expect(leerTablero(JSON.stringify({ version: 2 }))).toEqual({ ok: false, motivo: "version" });
  });
  it("crea identificadores distintos", () => {
    expect(new Set(Array.from({ length: 500 }, crearId)).size).toBe(500);
  });
});
