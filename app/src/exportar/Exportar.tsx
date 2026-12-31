import { useEffect, useRef, useState } from "react";
import { useTablero } from "../tablero/tienda";
import { aMarkdown, hayQueExportar, nombreArchivo } from "./markdown";
import "./exportar.css";

/** Botón de arriba a la derecha para sacar el tablero como texto. */
export function Exportar() {
  const tablero = useTablero();
  const [abierto, setAbierto] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const raiz = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const hay = hayQueExportar(tablero);

  useEffect(() => {
    if (!abierto) return;
    function fuera(e: PointerEvent) {
      if (!raiz.current?.contains(e.target as Node)) setAbierto(false);
    }
    function tecla(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setAbierto(false);
      boton.current?.focus();
    }
    // En captura, para enterarse aunque el tablero se quede con el evento.
    window.addEventListener("pointerdown", fuera, true);
    window.addEventListener("keydown", tecla);
    return () => {
      window.removeEventListener("pointerdown", fuera, true);
      window.removeEventListener("keydown", tecla);
    };
  }, [abierto]);

  async function copiar() {
    setMensaje("");
    try {
      await navigator.clipboard.writeText(aMarkdown(tablero, new Date()));
      setMensaje("Copiado");
    } catch {
      // También se llega aquí si la página no es segura y el navegador no ofrece el portapapeles.
      setMensaje("No se ha podido copiar. Prueba con «Descargar».");
    }
  }

  function descargar() {
    const fecha = new Date();
    const nombre = nombreArchivo(tablero, fecha);
    const url = URL.createObjectURL(new Blob([aMarkdown(tablero, fecha)], { type: "text/markdown;charset=utf-8" }));
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = nombre;
    document.body.append(enlace);
    enlace.click();
    enlace.remove();
    // Con margen, porque algunos móviles preguntan antes de guardar.
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
    setMensaje(`Descargado como ${nombre}`);
  }

  return (
    <div ref={raiz} className="exportar">
      <div className="panel exportar-boton">
        <button
          ref={boton}
          type="button"
          className="boton"
          aria-expanded={abierto}
          onClick={() => {
            setMensaje("");
            setAbierto(!abierto);
          }}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6" />
          </svg>
          <span className="etiqueta">Exportar</span>
        </button>
      </div>
      {abierto && (
        <div className="panel exportar-opciones" role="group" aria-label="Exportar en Markdown">
          <button type="button" className="boton" disabled={!hay} onClick={copiar}>
            Copiar
          </button>
          <button type="button" className="boton" disabled={!hay} onClick={descargar}>
            Descargar
          </button>
          <p role="status">{hay ? mensaje : "Todavía no hay nada que exportar. Escribe algo en un post-it."}</p>
        </div>
      )}
    </div>
  );
}
