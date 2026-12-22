// Convierte las columnas de Vikunja en mensajes de texto para Telegram.

import type { Columna } from "./vikunja";

// Columnas que enseña /tareas, en este orden. «Hecho» no se muestra.
const COLUMNAS_ABIERTAS = ["Por hacer", "En curso", "Bloqueado"];

// Telegram admite 4096 caracteres por mensaje; dejamos margen.
const LIMITE_MENSAJE = 3500;

const normalizar = (texto: string) => texto.trim().toLowerCase();

export function textosDeTareas(columnas: Columna[]): string[] {
  // Cada línea lleva anotada la columna a la que pertenece, para poder repetir
  // el título si el mensaje se corta a mitad de una columna.
  const lineas: { texto: string; columna?: string }[] = [];
  let total = 0;

  for (const nombre of COLUMNAS_ABIERTAS) {
    const columna = columnas.find((c) => normalizar(c.titulo) === normalizar(nombre));
    // De menor a mayor número del tablero (sin tocar la lista original).
    const tareas = [...(columna?.tareas ?? [])].sort((a, b) => a.numero - b.numero);
    total += tareas.length;

    if (lineas.length > 0) lineas.push({ texto: "" });
    lineas.push({ texto: `📋 ${nombre} (${tareas.length})` });
    if (tareas.length === 0) lineas.push({ texto: "— nada por aquí" });
    for (const t of tareas) {
      lineas.push({ texto: `#${t.numero} ${t.titulo}`, columna: nombre });
    }
  }

  if (total === 0) return ["No hay tareas abiertas 🎉"];

  // Reparte las líneas en mensajes que no pasen del límite.
  const mensajes: string[] = [];
  let actual: string[] = [];
  let largo = 0;
  for (const linea of lineas) {
    if (largo + linea.texto.length + 1 > LIMITE_MENSAJE && actual.length > 0) {
      mensajes.push(actual.join("\n").trim());
      actual = linea.columna ? [`📋 ${linea.columna} (continúa)`] : [];
      largo = actual.join("\n").length;
    }
    actual.push(linea.texto);
    largo += linea.texto.length + 1;
  }
  mensajes.push(actual.join("\n").trim());
  return mensajes;
}
