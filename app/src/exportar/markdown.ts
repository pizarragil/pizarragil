import type { PostIt, Tablero } from "../tablero/formato";

// Convierte un tablero en texto. No depende de la pantalla, para poder usarlo también en el servidor MCP.

/** Separación máxima, en horizontal, para estar en la misma columna: la mitad de la que usa la plantilla de retro. */
const MEDIA_COLUMNA = 96;
/** Separación máxima, en vertical, para estar en la misma fila: medio post-it. */
const MEDIA_FILA = 84;

const deArribaAbajo = (a: PostIt, b: PostIt) => a.y - b.y || a.x - b.x || (a.id < b.id ? -1 : 1);
const deIzquierdaADerecha = (a: PostIt, b: PostIt) => a.x - b.x || a.y - b.y || (a.id < b.id ? -1 : 1);

function conTexto(tablero: Tablero): PostIt[] {
  return Object.values(tablero.objetos)
    .filter((p) => p.texto.trim() !== "")
    .sort(deArribaAbajo);
}

/** Cada post-it va a la columna cuyo primer post-it tenga más cerca; si no hay ninguna cerca, empieza otra. */
function enColumnas(postIts: PostIt[]): PostIt[][] {
  const columnas: PostIt[][] = [];
  for (const p of postIts) {
    const lejos = (columna: PostIt[]) => Math.abs(columna[0].x - p.x);
    const cercana = columnas.filter((c) => lejos(c) <= MEDIA_COLUMNA).sort((a, b) => lejos(a) - lejos(b))[0];
    if (cercana) cercana.push(p);
    else columnas.push([p]);
  }
  return columnas.sort((a, b) => deIzquierdaADerecha(a[0], b[0]));
}

/** Orden de lectura: por filas y, dentro de cada una, de izquierda a derecha. */
function porFilas(postIts: PostIt[]): PostIt[] {
  const filas: PostIt[][] = [];
  for (const p of postIts) {
    const fila = filas.at(-1);
    if (fila && p.y - fila[0].y <= MEDIA_FILA) fila.push(p);
    else filas.push([p]);
  }
  return filas.flatMap((fila) => fila.sort(deIzquierdaADerecha));
}

/** Protege los signos que Markdown interpreta, solo donde los interpretaría, para no ensuciar el texto. */
function protegerLinea(linea: string): string {
  const texto = linea
    .trim()
    .replace(/[\\`*~[<]/g, "\\$&")
    .replace(/(?<![\p{L}\p{N}])_|_(?![\p{L}\p{N}])/gu, "\\_")
    .replace(/&(?=#?\w+;)/g, "\\&");
  if (/^(#{1,6}(\s|$)|[-+](\s|$)|>)/.test(texto) || /^[|:=\s-]*[=-][|:=\s-]*$/.test(texto)) return `\\${texto}`;
  return texto.replace(/^(\d+)([.)])(?=\s|$)/, "$1\\$2");
}

const lineas = (texto: string) => texto.split(/\r\n|\r|\n/).filter((linea) => linea.trim() !== "");

function titulo(nivel: string, texto: string): string {
  const enUna = protegerLinea(lineas(texto).join(" "));
  return `${nivel} ${enUna.replace(/(^|\s)(#+)$/, "$1\\$2")}`;
}

// Dos espacios al final son un salto de línea en Markdown.
const elemento = (p: PostIt) => `- ${lineas(p.texto).map(protegerLinea).join("  \n  ")}`;

export const hayQueExportar = (tablero: Tablero) => conTexto(tablero).length > 0;

export function aMarkdown(tablero: Tablero, fecha: Date): string {
  const postIts = conTexto(tablero);
  const dia = fecha.toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
  const bloques = [titulo("#", tablero.nombre.trim() || "Tablero"), `Exportado de PizarrÁgil el ${dia}.`];

  const columnas = enColumnas(postIts);
  if (columnas.some((columna) => columna.length > 1)) {
    for (const [cabecera, ...resto] of columnas) {
      bloques.push(titulo("##", cabecera.texto));
      if (resto.length) bloques.push(resto.map(elemento).join("\n"));
    }
  } else if (postIts.length) {
    bloques.push(porFilas(postIts).map(elemento).join("\n"));
  }
  return bloques.join("\n\n") + "\n";
}

/** Por ejemplo, «mi-tablero-2026-12-30.md». Sin acentos ni signos, para que valga en cualquier sistema. */
export function nombreArchivo(tablero: Tablero, fecha: Date): string {
  const nombre = tablero.nombre
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const dos = (n: number) => String(n).padStart(2, "0");
  return `${nombre || "tablero"}-${fecha.getFullYear()}-${dos(fecha.getMonth() + 1)}-${dos(fecha.getDate())}.md`;
}
