import { useEffect, useRef, useState, type FormEvent } from "react";
import { crearId } from "../tablero/formato";
import { compartir, SALA, useSala } from "../tablero/tienda";
import { CLAVE_NOMBRE, correoDe, enlaceDe, recordado, recordar, SERVIDOR } from "./enlace";
import { MAX_NOMBRE } from "./protocolo";
import { Qr } from "./Qr";
import "./compartir.css";

/** Botón de arriba a la derecha: compartir el tablero, ver el enlace y quién está. */
export function Compartir() {
  const { personas } = useSala();
  const [abierto, setAbierto] = useState(false);
  const [nombre, setNombre] = useState(() => recordado("local", CLAVE_NOMBRE) ?? "");
  const [mensaje, setMensaje] = useState("");
  const raiz = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);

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

  if (!SERVIDOR) return null;

  function crear(e: FormEvent) {
    e.preventDefault();
    if (!nombre.trim()) return;
    recordar("local", CLAVE_NOMBRE, nombre.trim());
    compartir(crearId());
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText(enlaceDe(SALA!));
      setMensaje("Enlace copiado");
    } catch {
      setMensaje("No se ha podido copiar. Selecciona el enlace y cópialo a mano.");
    }
  }

  return (
    <div ref={raiz} className="compartir">
      <div className="panel compartir-boton">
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
            <path d="M16 19v-1.5A3.5 3.5 0 0 0 12.5 14h-5A3.5 3.5 0 0 0 4 17.5V19M10 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6M19 8v6M22 11h-6" />
          </svg>
          {SALA ? `${personas.length} aquí` : <span className="etiqueta">Compartir</span>}
        </button>
      </div>
      {abierto && !SALA && (
        <form className="panel compartir-caja" onSubmit={crear}>
          <p>Cualquiera con el enlace podrá ver y cambiar este tablero. No escribas datos personales ni sensibles.</p>
          <label>
            Tu nombre
            <input value={nombre} maxLength={MAX_NOMBRE} onChange={(e) => setNombre(e.target.value)} />
          </label>
          <button type="submit" className="boton principal" disabled={!nombre.trim()}>
            Crear enlace
          </button>
        </form>
      )}
      {abierto && SALA && (
        <div className="panel compartir-caja" role="group" aria-label="Tablero compartido">
          <p>Para entrar desde el móvil, apunta con la cámara:</p>
          <Qr texto={enlaceDe(SALA)} />
          <label>
            Enlace del tablero
            <input readOnly value={enlaceDe(SALA)} onFocus={(e) => e.target.select()} />
          </label>
          <button type="button" className="boton principal" onClick={copiar}>
            Copiar enlace
          </button>
          <a className="boton" href={correoDe(enlaceDe(SALA))}>
            Enviar por email
          </a>
          <p role="status">{mensaje}</p>
          <strong>Están ahora</strong>
          <ul>
            {personas.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
          <a className="boton" href={location.pathname}>
            Volver a mi tablero
          </a>
        </div>
      )}
    </div>
  );
}
