import { useMemo } from "react";
import { dibujarQr } from "./codigo";

export function Qr({ texto }: { texto: string }) {
  const { lado, trazado } = useMemo(() => dibujarQr(texto), [texto]);
  return (
    <svg className="qr" viewBox={`0 0 ${lado} ${lado}`} shapeRendering="crispEdges" role="img" aria-label="Código QR del enlace del tablero">
      <rect width={lado} height={lado} fill="#fff" />
      <path d={trazado} fill="#000" />
    </svg>
  );
}
