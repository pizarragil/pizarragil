import { crearId, type Color, type PostIt, type Tablero } from "../tablero/formato";
import { ordenEncima } from "../tablero/operaciones";

// Los títulos son post-its normales, así no cambia el formato del tablero.
const TITULOS: [string, Color][] = [
  ["Empezar", "verde"],
  ["Parar", "rosa"],
  ["Continuar", "azul"],
];

// Las medidas usan el post-it grande (ordenador), para que no se toquen en ningún dispositivo.
const LADO = 168;
const COLUMNA = 192;
const HUECO = 192;

/**
 * Los tres post-its de la retro Start/Stop/Continue. Con el tablero vacío van en el centro;
 * si no, a la derecha de todo, para no tapar nada y dejar libre el espacio de debajo.
 */
export function plantillaRetro(tablero: Tablero): PostIt[] {
  const hay = Object.values(tablero.objetos);
  const x = hay.length ? Math.max(...hay.map((p) => p.x)) + LADO + HUECO : -COLUMNA;
  const y = hay.length ? Math.min(...hay.map((p) => p.y)) : 0;
  const orden = ordenEncima(tablero);
  return TITULOS.map(([texto, color], i) => ({
    id: crearId(),
    tipo: "postit",
    x: x + i * COLUMNA,
    y,
    orden: orden + i,
    color,
    texto,
  }));
}
