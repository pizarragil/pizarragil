import { useEffect, useRef, useState, type ReactNode } from "react";
import { MAX_CARACTERES } from "./tablero/formato";
import { lecturaInicial, useGuardando } from "./tablero/tienda";

function textoLectura(): string | null {
  const { problema, copiado } = lecturaInicial;
  if (problema !== "danado" && problema !== "version") return null;
  const motivo =
    problema === "version"
      ? "El tablero guardado es de una versión más nueva de PizarrÁgil."
      : "No hemos podido leer el tablero guardado.";
  return copiado
    ? `${motivo} Hemos guardado aparte una copia intacta y hemos abierto un tablero en blanco.`
    : `${motivo} Lo hemos dejado como estaba y hemos abierto un tablero en blanco.`;
}

interface Props {
  limite: number;
  cerrarLimite: () => void;
  children: ReactNode;
}

export function Avisos({ limite, cerrarLimite, children }: Props) {
  const guardando = useGuardando();
  const [lectura, setLectura] = useState(textoLectura);

  useEffect(() => {
    if (!limite) return;
    const reloj = setTimeout(cerrarLimite, 5000);
    return () => clearTimeout(reloj);
  }, [limite, cerrarLimite]);

  return (
    <div className="avisos" role="status">
      {!guardando && (
        <div className="aviso aviso-serio">
          <p>
            <strong>Los cambios no se están guardando.</strong> Puedes seguir, pero no cierres esta pestaña.
          </p>
        </div>
      )}
      {lectura && (
        <div className="aviso">
          <p>{lectura}</p>
          <button type="button" onClick={() => setLectura(null)}>
            Entendido
          </button>
        </div>
      )}
      {limite > 0 && (
        <div className="aviso">
          <p>Has llegado al límite de {MAX_CARACTERES} caracteres.</p>
        </div>
      )}
      {children}
    </div>
  );
}

interface PropsBorrado {
  enfocar: boolean;
  recuperar: () => void;
  cerrar: () => void;
}

export function AvisoBorrado({ enfocar, recuperar, cerrar }: PropsBorrado) {
  const boton = useRef<HTMLButtonElement>(null);
  // Mientras se señala o se llega a él con el teclado, el aviso no se va.
  const [retenido, setRetenido] = useState(false);

  useEffect(() => {
    if (enfocar) boton.current?.focus();
  }, [enfocar]);
  useEffect(() => {
    if (retenido) return;
    const reloj = setTimeout(cerrar, 8000);
    return () => clearTimeout(reloj);
  }, [retenido, cerrar]);

  return (
    <div className="aviso" onPointerEnter={() => setRetenido(true)} onPointerLeave={() => setRetenido(false)}>
      <p>Post-it borrado</p>
      <button ref={boton} type="button" onClick={recuperar} onFocus={() => setRetenido(true)} onBlur={() => setRetenido(false)}>
        Recuperar
      </button>
    </div>
  );
}
