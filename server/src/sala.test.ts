import { describe, expect, it } from "vitest";
import { tableroNuevo, type PostIt } from "../../app/src/tablero/formato";
import { cabeOtraPersona, crearRitmo, limpiarNombre, limpiarOperacion, limpiarTablero, origenAdmitido, recibir, salaDeRuta } from "./sala";

const nota: PostIt = { id: "a1", tipo: "postit", x: 0, y: 0, orden: 1, color: "amarillo", texto: "hola" };

describe("mensajes", () => {
  it("admite las tres operaciones y quita los campos de más", () => {
    expect(limpiarOperacion({ tipo: "crear", objeto: { ...nota, extra: 1 } })).toEqual({ tipo: "crear", objeto: nota });
    expect(limpiarOperacion({ tipo: "cambiar", id: "a1", cambios: { x: 5 } })).toEqual({ tipo: "cambiar", id: "a1", cambios: { x: 5 } });
    expect(limpiarOperacion({ tipo: "borrar", id: "a1" })).toEqual({ tipo: "borrar", id: "a1" });
  });
  it.each<[unknown]>(([
    null,
    "borrar",
    { tipo: "vaciar" },
    { tipo: "borrar", id: "__proto__" },
    { tipo: "crear", objeto: { ...nota, color: "negro" } },
    { tipo: "crear", objeto: { ...nota, x: null } },
    { tipo: "crear", objeto: { ...nota, tipo: "zona" } },
    { tipo: "cambiar", id: "a1", cambios: {} },
    { tipo: "cambiar", id: "a1", cambios: { id: "b" } },
    { tipo: "cambiar", id: "a1", cambios: { constructor: 1 } },
    { tipo: "cambiar", id: "a1", cambios: { x: 1e9 } },
    { tipo: "cambiar", id: "a1", cambios: { texto: "a".repeat(2001) } },
  ] as unknown[]).map((d): [unknown] => [d]))("rechaza %j", (dato) => expect(limpiarOperacion(dato)).toBeNull());
  it("recorta el texto a 300", () => {
    const op = limpiarOperacion({ tipo: "cambiar", id: "a1", cambios: { texto: "a".repeat(400) } });
    expect(op?.tipo === "cambiar" && op.cambios.texto?.length).toBe(300);
  });
});

describe("límites", () => {
  const lleno = () => {
    const t = tableroNuevo();
    for (let i = 0; i < 500; i++) t.objetos[`n${i}`] = { ...nota, id: `n${i}` };
    return t;
  };
  it("no admite el post-it 501, pero sí cambios en un tablero lleno", () => {
    expect(recibir(lleno(), { tipo: "crear", objeto: nota })).toEqual({ motivo: "lleno" });
    expect(recibir(lleno(), { tipo: "cambiar", id: "n0", cambios: { x: 1 } })).toMatchObject({ cambia: true });
  });
  it("no admite compartir un tablero de más de 500 ni uno mal formado", () => {
    const t = lleno();
    expect(limpiarTablero(t)).toMatchObject({ id: t.id });
    t.objetos.otro = { ...nota, id: "otro" };
    expect(limpiarTablero(t)).toBe("lleno");
    expect(limpiarTablero({ ...tableroNuevo(), version: 2 })).toBe("invalido");
    expect(limpiarTablero({ ...tableroNuevo(), objetos: { b: nota } })).toBe("invalido");
  });
  it("30 personas y ni una más", () => {
    expect(cabeOtraPersona(29)).toBe(true);
    expect(cabeOtraPersona(30)).toBe(false);
  });
  it("frena un goteo sin fin, pero se recupera", () => {
    const ritmo = crearRitmo(3, 1);
    expect([0, 0, 0, 0].map(ritmo)).toEqual([true, true, true, false]);
    expect(ritmo(1000)).toBe(true);
  });
  it("los nombres se recortan y no pueden estar vacíos", () => {
    expect(limpiarNombre("  Ana  ")).toBe("Ana");
    expect(limpiarNombre("x".repeat(50))).toHaveLength(30);
    expect(limpiarNombre("   ")).toBeNull();
  });
});

describe("quién puede conectar", () => {
  const LISTA = "https://pizarragil.github.io";
  it("publicado, solo la app; en local, también la red de casa", () => {
    expect(origenAdmitido(LISTA, "https://s.example.workers.dev/", LISTA)).toBe(true);
    expect(origenAdmitido("http://localhost:5173", "https://s.example.workers.dev/", LISTA)).toBe(false);
    expect(origenAdmitido("http://192.168.1.4:5173", "http://192.168.1.2:8787/", LISTA)).toBe(true);
    expect(origenAdmitido("https://otra.example", "http://localhost:8787/", LISTA)).toBe(false);
    expect(origenAdmitido(null, "http://localhost:8787/", LISTA)).toBe(false);
  });
  it("solo identificadores de sala completos", () => {
    expect(salaDeRuta(`/sala/${"a".repeat(32)}`)).toBe("a".repeat(32));
    expect(salaDeRuta("/sala/abc")).toBeNull();
    expect(salaDeRuta("/")).toBeNull();
  });
});
