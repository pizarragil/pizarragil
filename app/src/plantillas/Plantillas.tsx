import { useEffect, useRef, useState } from "react";
import { Icono } from "../Iconos";

interface Props {
  alAbrir: () => void;
  cargarRetro: () => void;
}

/** Botón de la barra con la lista de plantillas. */
export function Plantillas({ alAbrir, cargarRetro }: Props) {
  const [abierta, setAbierta] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!abierta) return;
    function fuera(e: PointerEvent) {
      if (!raiz.current?.contains(e.target as Node)) setAbierta(false);
    }
    function tecla(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setAbierta(false);
      boton.current?.focus();
    }
    // En captura, para enterarse aunque el tablero se quede con el evento.
    window.addEventListener("pointerdown", fuera, true);
    window.addEventListener("keydown", tecla);
    return () => {
      window.removeEventListener("pointerdown", fuera, true);
      window.removeEventListener("keydown", tecla);
    };
  }, [abierta]);

  return (
    <div ref={raiz}>
      <button
        ref={boton}
        type="button"
        className="herramienta"
        aria-expanded={abierta}
        onClick={() => {
          if (!abierta) alAbrir();
          setAbierta(!abierta);
        }}
      >
        <Icono nombre="plantillas" />
        Plantillas
      </button>
      {abierta && (
        <div className="panel plantillas">
          <button
            type="button"
            className="boton"
            onClick={() => {
              setAbierta(false);
              boton.current?.focus();
              cargarRetro();
            }}
          >
            Start/Stop/Continue
          </button>
        </div>
      )}
    </div>
  );
}
