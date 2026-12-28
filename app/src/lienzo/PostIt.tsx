import { memo, useLayoutEffect, useMemo, useRef } from "react";
import { recortarTexto, type PostIt as Datos } from "../tablero/formato";
import { operar } from "../tablero/tienda";
import { medirLetra } from "./letra";

interface Props {
  datos: Datos;
  x: number;
  y: number;
  /** Posición en la pila: los números altos van encima. */
  capa: number;
  lado: number;
  seleccionado: boolean;
  editando: boolean;
  moviendo: boolean;
  alEnfocar: (id: string) => void;
  alTerminar: (id: string, conEsc: boolean) => void;
  alPasarLimite: () => void;
}

export const PostIt = memo(function PostIt(p: Props) {
  const { datos, lado, editando } = p;
  const letra = useMemo(() => medirLetra(datos.texto, lado), [datos.texto, lado]);
  const campo = useRef<HTMLTextAreaElement>(null);

  // Se enfoca antes de pintar: el iPhone solo abre el teclado si ocurre dentro del propio toque.
  useLayoutEffect(() => {
    if (!editando || !campo.current) return;
    const fin = campo.current.value.length;
    campo.current.focus({ preventScroll: true });
    campo.current.setSelectionRange(fin, fin);
  }, [editando]);

  const clases = ["postit", p.seleccionado && "seleccionado", p.moviendo && "moviendo"].filter(Boolean).join(" ");
  return (
    <div
      className={clases}
      data-postit={datos.id}
      data-color={datos.color}
      role="group"
      aria-label={`Post-it ${datos.color}: ${datos.texto || "vacío"}`}
      tabIndex={editando ? -1 : 0}
      style={{ width: lado, height: lado, left: p.x - lado / 2, top: p.y - lado / 2, zIndex: p.capa }}
      onFocus={(e) => e.target === e.currentTarget && p.alEnfocar(datos.id)}
    >
      {editando ? (
        <textarea
          ref={campo}
          className="postit-texto"
          aria-label="Texto del post-it"
          style={{ fontSize: letra }}
          value={datos.texto}
          onChange={(e) => {
            const texto = recortarTexto(e.target.value);
            if (texto !== e.target.value) p.alPasarLimite();
            operar({ tipo: "cambiar", id: datos.id, cambios: { texto } });
          }}
          onKeyDown={(e) => {
            if (e.key !== "Escape" || e.nativeEvent.isComposing) return;
            e.stopPropagation();
            p.alTerminar(datos.id, true);
          }}
          // Al cambiar de pestaña el campo también pierde el foco, pero ahí se sigue escribiendo a la vuelta.
          onBlur={() => document.hasFocus() && p.alTerminar(datos.id, false)}
        />
      ) : (
        <div className="postit-texto" style={{ fontSize: letra }}>
          {datos.texto}
        </div>
      )}
    </div>
  );
});
