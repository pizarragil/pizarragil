import { useLayoutEffect, useRef, useState } from "react";
import { Icono } from "../Iconos";
import { COLORES, type PostIt } from "../tablero/formato";
import { operar } from "../tablero/tienda";
import type { Punto, Tamano } from "./vista";

interface Props {
  postIt: PostIt;
  /** Centro del post-it en la pantalla y su mitad, ya con el zoom. */
  centro: Punto;
  mitad: number;
  pantalla: Tamano;
  borrar: () => void;
}

const HUECO = 12;
const ZONA = { arriba: 76, abajo: 92, lados: 8 };
const limitar = (n: number, min: number, max: number) => Math.max(min, Math.min(n, max));

export function Opciones({ postIt, centro, mitad, pantalla, borrar }: Props) {
  const caja = useRef<HTMLDivElement>(null);
  const [abierto, setAbierto] = useState(false);

  // Encima del post-it; si no cabe, debajo; y siempre entera dentro de la pantalla.
  useLayoutEffect(() => {
    const el = caja.current!;
    const { offsetWidth: ancho, offsetHeight: alto } = el;
    const maximo = pantalla.alto - ZONA.abajo - alto;
    const encima = centro.y - mitad - HUECO - alto;
    const y = encima >= ZONA.arriba ? encima : centro.y + mitad + HUECO;
    el.style.left = `${limitar(centro.x - ancho / 2, ZONA.lados, pantalla.ancho - ancho - ZONA.lados)}px`;
    el.style.top = `${limitar(y, ZONA.arriba, maximo)}px`;
  });

  return (
    <div ref={caja} className="panel opciones" role="toolbar" aria-label="Opciones del post-it">
      <div className="fila">
        <button type="button" className="boton" aria-expanded={abierto} onClick={() => setAbierto(!abierto)}>
          <span className="muestra" data-color={postIt.color} />
          Color
        </button>
        <button type="button" className="boton boton-borrar" onClick={borrar}>
          <Icono nombre="borrar" />
          Borrar
        </button>
      </div>
      {abierto && (
        <fieldset className="colores">
          <legend className="solo-lectores">Color del post-it</legend>
          {COLORES.map((color) => (
            <label key={color} title={color}>
              <input
                type="radio"
                name="color"
                aria-label={color}
                checked={postIt.color === color}
                onChange={() => operar({ tipo: "cambiar", id: postIt.id, cambios: { color } })}
              />
              <span className="muestra" data-color={color} />
            </label>
          ))}
        </fieldset>
      )}
    </div>
  );
}
