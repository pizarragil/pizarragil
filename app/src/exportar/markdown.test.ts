import { describe, expect, it } from "vitest";
import { tableroNuevo, type Tablero } from "../tablero/formato";
import { plantillaRetro } from "../plantillas/retro";
import { aMarkdown, hayQueExportar, nombreArchivo } from "./markdown";

const FECHA = new Date(2026, 11, 30, 23, 30);
const CABECERA = "# Mi tablero\n\nExportado de PizarrÁgil el 30 de diciembre de 2026.\n";

function con(...postIts: [texto: string, x: number, y: number][]): Tablero {
  const t = tableroNuevo();
  postIts.forEach(([texto, x, y], i) => {
    t.objetos[`p${i}`] = { id: `p${i}`, tipo: "postit", x, y, orden: i, color: "amarillo", texto };
  });
  return t;
}
const cuerpo = (t: Tablero) => aMarkdown(t, FECHA).slice(CABECERA.length + 1);
const uno = (texto: string) => cuerpo(con([texto, 0, 0]));

describe("orden del texto", () => {
  it("una retro sale en sus tres columnas, aunque los post-its estén algo torcidos", () => {
    const t = con(
      ["Las retros cortas", 210, 185],
      ["Continuar", 192, 0],
      ["Segunda idea", -160, 390],
      ["Empezar", -192, 0],
      ["Parar", 0, 0],
      ["Demos cada viernes", -230, 200],
      ["Reuniones sin agenda", 40, 190],
    );
    expect(aMarkdown(t, FECHA)).toBe(
      `${CABECERA}\n## Empezar\n\n- Demos cada viernes\n- Segunda idea\n\n## Parar\n\n- Reuniones sin agenda\n\n## Continuar\n\n- Las retros cortas\n`,
    );
  });
  it("una columna sin ideas conserva su título", () => {
    expect(cuerpo(con(["A", 0, 0], ["B", 192, 0], ["idea", 192, 192]))).toBe("## A\n\n## B\n\n- idea\n");
  });
  it("los post-its sueltos salen en una lista, por filas", () => {
    expect(cuerpo(con(["3", 0, 300], ["2", 400, 0], ["1", 200, 20]))).toBe("- 1\n- 2\n- 3\n");
  });
  it("descarta los vacíos, también como título", () => {
    expect(cuerpo(con(["  \n ", 0, 0], ["Título", 0, 200], ["idea", 0, 400]))).toBe("## Título\n\n- idea\n");
  });
  it("no pierde ni repite ninguno, estén donde estén", () => {
    let semilla = 7;
    const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
    for (let vuelta = 0; vuelta < 50; vuelta++) {
      const t = con(...Array.from({ length: 30 }, (_, i): [string, number, number] => [`n${i}n`, azar() * 1500, azar() * 1500]));
      const salen = cuerpo(t).match(/n\d+n/g)!;
      expect(salen).toHaveLength(30);
      expect(new Set(salen).size).toBe(30);
    }
  });
  it("no cambia el tablero", () => {
    const t = con(["b", 0, 200], ["a", 0, 0]);
    const antes = JSON.stringify(t);
    aMarkdown(t, FECHA);
    expect(JSON.stringify(t)).toBe(antes);
  });
});

describe("texto tal cual", () => {
  it.each([
    ["*muy* `raro` ~no~", "\\*muy\\* \\`raro\\` \\~no\\~"],
    ["<b>hola</b>", "\\<b>hola\\</b>"],
    ["# no es título", "\\# no es título"],
    ["- guion", "\\- guion"],
    ["1. uno", "1\\. uno"],
    ["> cita", "\\> cita"],
    ["[ ] tarea", "\\[ ] tarea"],
    ["_así_", "\\_así\\_"],
    ["&lt;", "\\&lt;"],
    ["C:\\temp", "C:\\\\temp"],
  ])("protege %s", (texto, esperado) => expect(uno(texto)).toBe(`- ${esperado}\n`));

  it.each(["Año 2026: 3.5 % (o más) 🎉", "mi_variable", "C# y F#", "I+D", "a - b", "https://ejemplo.es/a_b?c=1&d=2", "👩‍👩‍👧 ñÁü"])(
    "no toca %s",
    (texto) => expect(uno(texto)).toBe(`- ${texto}\n`),
  );
  it("conserva las líneas en las listas y las une en los títulos", () => {
    const t = con(["Título\nlargo", 0, 0], ["una\n\ndos\n---", 0, 200]);
    expect(cuerpo(t)).toBe("## Título largo\n\n- una  \n  dos  \n  \\---\n");
  });
  it("un título acabado en # lo conserva", () => {
    expect(cuerpo(con(["Grupo ##", 0, 0], ["x", 0, 200]))).toContain("## Grupo \\##\n");
  });
});

describe("archivo y tablero sin texto", () => {
  it("usa el nombre y la fecha de aquí", () => {
    expect(nombreArchivo(tableroNuevo(), FECHA)).toBe("mi-tablero-2026-12-30.md");
    expect(nombreArchivo({ ...tableroNuevo(), nombre: " Retro: Año/Nuevo 🎉 " }, new Date(2027, 0, 5))).toBe("retro-ano-nuevo-2027-01-05.md");
    expect(nombreArchivo({ ...tableroNuevo(), nombre: "🎉" }, FECHA)).toBe("tablero-2026-12-30.md");
  });
  it("sabe si hay algo que exportar", () => {
    expect(hayQueExportar(tableroNuevo())).toBe(false);
    expect(hayQueExportar(con([" \n", 0, 0]))).toBe(false);
    expect(hayQueExportar(con(["x", 0, 0]))).toBe(true);
  });
});

describe("con la plantilla de retro", () => {
  it("cada post-it escrito debajo de un título sale en su columna", () => {
    const t = tableroNuevo();
    for (const p of plantillaRetro(t)) t.objetos[p.id] = p;
    Object.values(t.objetos).forEach((p, i) => {
      t.objetos[`n${i}`] = { ...p, id: `n${i}`, y: p.y + 200, orden: 10 + i, texto: `Nota ${i + 1}` };
    });
    expect(cuerpo(t)).toBe("## Empezar\n\n- Nota 1\n\n## Parar\n\n- Nota 2\n\n## Continuar\n\n- Nota 3\n");
  });
});
