import { useCallback, useState } from "react";
import { AvisoBorrado, Avisos } from "./Avisos";
import { Compartir } from "./compartir/Compartir";
import { Puerta } from "./compartir/Puerta";
import { Exportar } from "./exportar/Exportar";
import { Lienzo } from "./lienzo/Lienzo";
import type { PostIt } from "./tablero/formato";
import { operar, SALA, useSala } from "./tablero/tienda";

export function App() {
  const { listo, motivo } = useSala();
  const [borrado, setBorrado] = useState<{ postIt: PostIt; conTeclado: boolean } | null>(null);
  const [recuperado, setRecuperado] = useState<string | null>(null);
  const [limite, setLimite] = useState(0);

  const alBorrar = useCallback((postIt: PostIt, conTeclado: boolean) => setBorrado({ postIt, conTeclado }), []);
  const alPasarLimite = useCallback(() => setLimite((veces) => veces + 1), []);
  const cerrarBorrado = useCallback(() => setBorrado(null), []);
  const cerrarLimite = useCallback(() => setLimite(0), []);

  return (
    <>
      {/* Al llegar el tablero compartido se monta de nuevo, para encuadrarlo. */}
      <Lienzo key={String(listo)} recuperado={recuperado} alBorrar={alBorrar} alPasarLimite={alPasarLimite} />
      <div className="arriba-derecha">
        <Exportar />
        <Compartir />
      </div>
      <Avisos limite={limite} cerrarLimite={cerrarLimite}>
        {SALA && listo && motivo === "lleno" && (
          <div className="aviso">
            <p>El tablero está lleno: no caben más post-its.</p>
          </div>
        )}
        {borrado && (
          <AvisoBorrado
            key={borrado.postIt.id}
            enfocar={borrado.conTeclado}
            cerrar={cerrarBorrado}
            recuperar={() => {
              operar({ tipo: "crear", objeto: borrado.postIt });
              setRecuperado(borrado.postIt.id);
              setBorrado(null);
            }}
          />
        )}
      </Avisos>
      <Puerta />
    </>
  );
}
