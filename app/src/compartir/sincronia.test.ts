import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { tableroNuevo, type PostIt, type Tablero } from "../tablero/formato";
import { crearConexion, type Socket, type Vista } from "./conexion";
import { correoDe, leerSala } from "./enlace";
import { dibujarQr } from "./codigo";
import type { MensajeServidor } from "./protocolo";

const nota: PostIt = { id: "a", tipo: "postit", x: 0, y: 0, orden: 1, color: "amarillo", texto: "" };
const conNota = (): Tablero => ({ ...tableroNuevo(), objetos: { a: nota } });

function montar(inicial?: Tablero) {
  const sockets: (Socket & { enviados: any[]; cerrado: boolean })[] = [];
  let vista!: Vista;
  const conexion = crearConexion({
    nombre: "Ana",
    vacio: tableroNuevo(),
    inicial,
    alCambiar: (v) => (vista = v),
    crear: () => {
      const s = {
        enviados: [] as any[],
        cerrado: false,
        onopen: null,
        onmessage: null,
        onclose: null,
        send: (t: any) => void s.enviados.push(t === "ping" ? t : JSON.parse(t)),
        close: () => void (s.cerrado = true),
      };
      sockets.push(s);
      return s;
    },
  });
  const ultimo = () => sockets.at(-1)!;
  const abrir = () => (ultimo().onopen as any)?.();
  const llega = (m: MensajeServidor) => (ultimo().onmessage as any)?.({ data: JSON.stringify(m) });
  const entrar = (tablero = conNota(), yo = "yo") => (abrir(), llega({ t: "tablero", yo, tablero, personas: ["Ana"] }));
  const ops = () => ultimo().enviados.filter((m) => m.t === "op");
  return { conexion, sockets, ultimo, abrir, llega, entrar, ops, vista: () => vista };
}

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

describe("conexión", () => {
  it("entra con el nombre y, al compartir, lleva el tablero", () => {
    const m = montar(conNota());
    m.abrir();
    expect(m.ultimo().enviados[0]).toMatchObject({ t: "hola", nombre: "Ana", inicial: { objetos: { a: nota } } });
  });
  it("junta las teclas en un envío y no junta lo demás", () => {
    const m = montar();
    m.entrar();
    for (const texto of ["h", "ho", "hol", "hola"]) m.conexion.operar({ tipo: "cambiar", id: "a", cambios: { texto } });
    expect(m.ops()).toHaveLength(0);
    expect(m.vista().tablero.objetos.a.texto).toBe("hola");
    vi.advanceTimersByTime(300);
    expect(m.ops().map((o) => o.op.cambios.texto)).toEqual(["hola"]);
    m.conexion.operar({ tipo: "cambiar", id: "a", cambios: { x: 1, y: 1 } });
    expect(m.ops()).toHaveLength(2);
  });
  it("lo que estoy escribiendo no salta atrás cuando llega lo de otra persona", () => {
    const m = montar();
    m.entrar();
    m.conexion.operar({ tipo: "cambiar", id: "a", cambios: { texto: "mío" } });
    m.llega({ t: "op", de: "otro", n: 1, op: { tipo: "cambiar", id: "a", cambios: { texto: "suyo", color: "verde" } } });
    expect(m.vista().tablero.objetos.a).toMatchObject({ texto: "mío", color: "verde" });
    // El servidor confirma el mío después: ese es el orden que vale para todos.
    vi.advanceTimersByTime(300);
    m.llega({ t: "op", de: "yo", n: 1, op: { tipo: "cambiar", id: "a", cambios: { texto: "mío" } } });
    expect(m.vista().tablero.objetos.a.texto).toBe("mío");
  });
  it("si dos cambian lo mismo, queda lo último que ordena el servidor", () => {
    const m = montar();
    m.entrar();
    m.conexion.operar({ tipo: "cambiar", id: "a", cambios: { x: 10 } });
    m.llega({ t: "op", de: "yo", n: 1, op: { tipo: "cambiar", id: "a", cambios: { x: 10 } } });
    m.llega({ t: "op", de: "otro", n: 7, op: { tipo: "cambiar", id: "a", cambios: { x: 20 } } });
    expect(m.vista().tablero.objetos.a.x).toBe(20);
  });
  it("tras un corte reconecta y reenvía lo que no se confirmó", () => {
    const m = montar(conNota());
    m.entrar();
    m.conexion.operar({ tipo: "cambiar", id: "a", cambios: { color: "rosa" } });
    (m.ultimo().onclose as any)();
    expect(m.vista().fase).toBe("reconectando");
    vi.advanceTimersByTime(600);
    expect(m.sockets).toHaveLength(2);
    m.abrir();
    expect(m.ultimo().enviados[0].inicial).toBeUndefined();
    m.llega({ t: "tablero", yo: "yo2", tablero: conNota(), personas: ["Ana"] });
    expect(m.ops().map((o) => o.op.cambios.color)).toEqual(["rosa"]);
    expect(m.vista()).toMatchObject({ fase: "conectado", tablero: { objetos: { a: { color: "rosa" } } } });
  });
  it("si no contesta al latido, da la conexión por perdida", () => {
    const m = montar();
    m.entrar();
    vi.advanceTimersByTime(20_000);
    expect(m.ultimo().enviados.at(-1)).toBe("ping");
    vi.advanceTimersByTime(8_000);
    expect(m.vista().fase).toBe("reconectando");
  });
  it("si no deja entrar, no insiste", () => {
    const m = montar();
    m.abrir();
    m.llega({ t: "error", motivo: "no-existe" });
    vi.advanceTimersByTime(60_000);
    expect(m.vista()).toMatchObject({ fase: "fuera", motivo: "no-existe" });
    expect(m.sockets).toHaveLength(1);
  });
  it("un cambio rechazado se deshace", () => {
    const m = montar();
    m.entrar();
    m.conexion.operar({ tipo: "crear", objeto: { ...nota, id: "b" } });
    m.llega({ t: "error", motivo: "lleno", n: 1 });
    expect(Object.keys(m.vista().tablero.objetos)).toEqual(["a"]);
    expect(m.vista().motivo).toBe("lleno");
  });
});

describe("enlace", () => {
  it("solo reconoce identificadores completos", () => {
    expect(leerSala(`#t=${"0".repeat(32)}`)).toBe("0".repeat(32));
    expect(leerSala("#t=abc")).toBeNull();
    expect(leerSala("")).toBeNull();
  });
});

describe("código QR", () => {
  it("dibuja un cuadrado con margen y las tres esquinas de guía", () => {
    const { lado, trazado } = dibujarQr(`https://pizarragil.github.io/pizarragil/#t=${"a".repeat(32)}`);
    expect((lado - 8 - 17) % 4).toBe(0);
    for (const esquina of ["M4 4h", `M${lado - 5} 4h`, `M4 ${lado - 5}h`]) expect(trazado).toContain(esquina);
    expect(trazado).not.toContain("M0 0h");
  });
});

describe("invitación por correo", () => {
  it("lleva el enlace entero en el texto y no pone destinatario", () => {
    const enlace = `https://pizarragil.github.io/pizarragil/#t=${"a".repeat(32)}`;
    const correo = correoDe(enlace);
    expect(correo.startsWith("mailto:?subject=")).toBe(true);
    expect(correo).not.toContain("#");
    expect(decodeURIComponent(correo.split("&body=")[1]!)).toContain(enlace);
  });
});
