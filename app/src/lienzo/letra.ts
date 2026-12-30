export const LETRA_NORMAL = 17;
const LETRA_MINIMA = 0.3;

let medidor: HTMLDivElement | undefined;

/** Busca el tamaño de letra más grande, hasta 17, con el que el texto cabe entero en el post-it. */
export function medirLetra(texto: string, lado: number): number {
  if (!medidor) {
    medidor = document.createElement("div");
    medidor.className = "postit-texto medidor";
    medidor.setAttribute("aria-hidden", "true");
    document.body.append(medidor);
  }
  const m = medidor;
  m.style.width = m.style.height = `${lado}px`;
  // El espacio final hace que cuente también una última línea vacía.
  m.textContent = texto + "\u200b";
  const cabe = (letra: number) => {
    m.style.fontSize = `${letra}px`;
    return m.scrollHeight <= m.clientHeight && m.scrollWidth <= m.clientWidth;
  };
  if (cabe(LETRA_NORMAL)) return LETRA_NORMAL;
  let [si, no] = [LETRA_MINIMA, LETRA_NORMAL];
  while (no - si > 0.2) {
    const mitad = (si + no) / 2;
    if (cabe(mitad)) si = mitad;
    else no = mitad;
  }
  return si;
}
