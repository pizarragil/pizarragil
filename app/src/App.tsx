import { useCallback, useState } from "react";
import { AvisoBorrado, Avisos } from "./Avisos";
import { Exportar } from "./exportar/Exportar";
import { Lienzo } from "./lienzo/Lienzo";
import type { PostIt } from "./tablero/formato";
import { operar } from "./tablero/tienda";

export function App() {
  const [borrado, setBorrado] = useState<{ postIt: PostIt; conTeclado: boolean } | null>(null);
  const [recuperado, setRecuperado] = useState<string | null>(null);
  const [limite, setLimite] = useState(0);

  const alBorrar = useCallback((postIt: PostIt, conTeclado: boolean) => setBorrado({ postIt, conTeclado }), []);
  const alPasarLimite = useCallback(() => setLimite((veces) => veces + 1), []);
  const cerrarBorrado = useCallback(() => setBorrado(null), []);
  const cerrarLimite = useCallback(() => setLimite(0), []);

  return (
    <>
      <Lienzo recuperado={recuperado} alBorrar={alBorrar} alPasarLimite={alPasarLimite} />
      <Exportar />
      <Avisos limite={limite} cerrarLimite={cerrarLimite}>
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
    </>
  );
}
