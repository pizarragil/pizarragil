import { useEffect, useState, type FormEvent } from "react";
import { entrar, SALA, useSala } from "../tablero/tienda";
import { CLAVE_COMPARTIR, CLAVE_NOMBRE, recordado, recordar } from "./enlace";
import { MAX_NOMBRE, type Motivo } from "./protocolo";
import "./compartir.css";

const POR_QUE: Record<Motivo, string> = {
  "no-existe": "Este enlace no corresponde a ningún tablero.",
  llena: "Este tablero ya tiene el máximo de personas.",
  lleno: "El tablero tiene demasiados post-its para compartirlo.",
  version: "La app está desactualizada. Recarga la página.",
  invalido: "No se ha podido entrar en el tablero.",
};

/** Lo que tapa el tablero compartido mientras no se puede usar: pedir el nombre o avisar del corte. */
export function Puerta() {
  const { fase, motivo, listo } = useSala();
  const [nombre, setNombre] = useState(() => recordado("local", CLAVE_NOMBRE) ?? "");
  // Quien acaba de crear el enlace ya ha dicho su nombre.
  const [dentro, setDentro] = useState(() => !!nombre && recordado("sesion", CLAVE_COMPARTIR) === SALA);
  const tapado = !!SALA && (!dentro || fase !== "conectado");

  useEffect(() => {
    if (SALA && dentro) entrar(nombre.trim());
  }, [dentro]);

  // Mientras está tapado, el teclado tampoco llega al tablero.
  useEffect(() => {
    if (!tapado) return;
    const frenar = (e: KeyboardEvent) => e.key !== "Tab" && e.stopPropagation();
    window.addEventListener("keydown", frenar, true);
    return () => window.removeEventListener("keydown", frenar, true);
  }, [tapado]);

  if (!tapado) return null;

  function enviar(e: FormEvent) {
    e.preventDefault();
    if (!nombre.trim()) return;
    recordar("local", CLAVE_NOMBRE, nombre.trim());
    setDentro(true);
  }

  return (
    <div className="puerta">
      <div className="puerta-caja">
        {!dentro ? (
          <form onSubmit={enviar}>
            <h2>¿Cómo te llamas?</h2>
            <p>Vas a entrar en un tablero compartido. Las demás personas verán tu nombre.</p>
            <input aria-label="Tu nombre" autoFocus value={nombre} maxLength={MAX_NOMBRE} onChange={(e) => setNombre(e.target.value)} />
            <button type="submit" className="boton principal" disabled={!nombre.trim()}>
              Entrar
            </button>
          </form>
        ) : fase === "fuera" ? (
          <p role="alert">{POR_QUE[motivo ?? "invalido"]}</p>
        ) : (
          <p role="status">{listo ? "Reconectando…" : "Conectando…"}</p>
        )}
        {(!dentro || fase !== "conectado") && (
          <a className="boton" href={location.pathname}>
            Volver a mi tablero
          </a>
        )}
      </div>
    </div>
  );
}
