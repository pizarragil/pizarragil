// Dibuja un código QR como un trazado, para pintarlo con SVG sin enviar el enlace a ningún sitio.
// Librería qrcode-generator (MIT); su aviso está en public/licencias/.
import qrcode from "qrcode-generator";

/** Margen en blanco alrededor, que las cámaras necesitan para encontrar el código. */
const MARGEN = 4;

export function dibujarQr(texto: string): { lado: number; trazado: string } {
  const qr = qrcode(0, "M");
  qr.addData(texto);
  qr.make();
  const n = qr.getModuleCount();
  let trazado = "";
  for (let fila = 0; fila < n; fila++) {
    for (let col = 0; col < n; col++) {
      if (qr.isDark(fila, col)) trazado += `M${col + MARGEN} ${fila + MARGEN}h1v1h-1z`;
    }
  }
  return { lado: n + MARGEN * 2, trazado };
}
