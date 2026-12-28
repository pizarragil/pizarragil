import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { tableroNuevo } from "../tablero/formato";
import { aplicar } from "../tablero/operaciones";
import { CLAVE, PREFIJO_COPIA, crearGuardado, crearGuardador } from "./guardado";

class Falso {
  datos = new Map<string, string>();
  bloqueado = false;
  lleno = false;
  getItem(k: string) {
    if (this.bloqueado) throw new Error("bloqueado");
    return this.datos.get(k) ?? null;
  }
  setItem(k: string, v: string) {
    if (this.bloqueado || this.lleno) throw new Error("sin espacio");
    this.datos.set(k, v);
  }
  removeItem(k: string) {
    this.datos.delete(k);
  }
}
const ejemplo = () =>
  aplicar(tableroNuevo(), {
    tipo: "crear",
    objeto: { id: "a", tipo: "postit", x: 1.5, y: -2, orden: 3, color: "azul", texto: "hola\n😀" },
  });

describe("guardar y leer", () => {
  it("recupera el tablero igual", () => {
    const f = new Falso();
    const t = ejemplo();
    expect(crearGuardado(() => f).guardar(t)).toBe(true);
    expect(crearGuardado(() => f).leer()).toEqual({ tablero: t });
  });
  it.each([["danado", "{roto"], ["version", '{"version":2,"cosas":[]}']])("aparta una copia intacta: %s", (problema, crudo) => {
    const f = new Falso();
    f.datos.set(CLAVE, crudo);
    const g = crearGuardado(() => f, () => 7);
    const lectura = g.leer();
    expect(lectura).toMatchObject({ problema, copiado: true });
    expect(lectura.tablero.objetos).toEqual({});
    expect(g.guardar(ejemplo())).toBe(true);
    expect(f.datos.get(PREFIJO_COPIA + 7)).toBe(crudo);
  });
  it("si no puede hacer la copia, no escribe encima", () => {
    const f = new Falso();
    f.datos.set(CLAVE, "{roto");
    f.lleno = true;
    const g = crearGuardado(() => f, () => 7);
    expect(g.leer()).toMatchObject({ problema: "danado", copiado: false });
    expect(g.guardar(ejemplo())).toBe(false);
    expect(f.datos.get(CLAVE)).toBe("{roto");
    f.lleno = false;
    expect(g.guardar(ejemplo())).toBe(true);
    expect(f.datos.get(PREFIJO_COPIA + 7)).toBe("{roto");
  });
  it("si estaba bloqueado al abrir, no pisa lo que hubiera", () => {
    const f = new Falso();
    const anterior = JSON.stringify(ejemplo());
    f.datos.set(CLAVE, anterior);
    f.bloqueado = true;
    const g = crearGuardado(() => f, () => 7);
    expect(g.leer().problema).toBe("sin-acceso");
    expect(g.guardar(tableroNuevo())).toBe(false);
    f.bloqueado = false;
    expect(g.guardar(tableroNuevo())).toBe(true);
    expect(f.datos.get(PREFIJO_COPIA + 7)).toBe(anterior);
  });
  it("aguanta que el navegador niegue el almacén entero", () => {
    const g = crearGuardado(() => {
      throw new Error("prohibido");
    });
    expect(g.leer().problema).toBe("sin-acceso");
    expect(g.guardar(ejemplo())).toBe(false);
  });
});

describe("cuándo se guarda", () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());

  it("agrupa cambios seguidos y guarda el último", () => {
    const guardar = vi.fn(() => true);
    const g = crearGuardador(guardar, () => {});
    const ultimo = ejemplo();
    g.programar(tableroNuevo());
    vi.advanceTimersByTime(200);
    g.programar(ultimo);
    vi.advanceTimersByTime(299);
    expect(guardar).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(guardar).toHaveBeenCalledExactlyOnceWith(ultimo);
  });
  it("guarda antes de un segundo aunque no se pare de escribir", () => {
    const guardar = vi.fn(() => true);
    const g = crearGuardador(guardar, () => {});
    for (let i = 0; i < 10; i++) {
      g.programar(ejemplo());
      vi.advanceTimersByTime(100);
    }
    expect(guardar).toHaveBeenCalled();
  });
  it("al cerrar guarda en el momento y no repite", () => {
    const guardar = vi.fn(() => true);
    const g = crearGuardador(guardar, () => {});
    g.programar(ejemplo());
    g.ya();
    g.ya();
    vi.runAllTimers();
    expect(guardar).toHaveBeenCalledOnce();
  });
  it("si falla avisa, y avisa también cuando vuelve a funcionar", () => {
    let funciona = false;
    const avisos: boolean[] = [];
    const g = crearGuardador(() => funciona, (bien) => avisos.push(bien));
    g.programar(ejemplo());
    vi.advanceTimersByTime(300);
    funciona = true;
    g.ya();
    expect(avisos).toEqual([false, true]);
  });
});
