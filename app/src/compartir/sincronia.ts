// Mantiene lo confirmado por el servidor y, aparte, los cambios propios aún sin confirmar.
// Lo que se ve es la suma: así lo que estás escribiendo no salta hacia atrás y todos acaban igual.
import type { Tablero } from "../tablero/formato";
import { aplicar, type Operacion } from "../tablero/operaciones";

export interface Pendiente {
  n: number;
  op: Operacion;
  enviado: boolean;
}

export interface Estado {
  confirmado: Tablero;
  pendientes: Pendiente[];
  siguiente: number;
}

export const estadoInicial = (tablero: Tablero): Estado => ({ confirmado: tablero, pendientes: [], siguiente: 1 });

export const visible = (estado: Estado): Tablero => estado.pendientes.reduce((t, p) => aplicar(t, p.op), estado.confirmado);

const soloTexto = (op: Operacion): op is Extract<Operacion, { tipo: "cambiar" }> =>
  op.tipo === "cambiar" && Object.keys(op.cambios).join() === "texto";

/** Apunta un cambio propio. Las teclas seguidas sobre el mismo post-it se juntan en un solo envío. */
export function apuntar(estado: Estado, op: Operacion): Estado {
  const ultimo = estado.pendientes.at(-1);
  if (ultimo && !ultimo.enviado && soloTexto(op) && soloTexto(ultimo.op) && ultimo.op.id === op.id) {
    return { ...estado, pendientes: [...estado.pendientes.slice(0, -1), { ...ultimo, op }] };
  }
  return {
    ...estado,
    siguiente: estado.siguiente + 1,
    pendientes: [...estado.pendientes, { n: estado.siguiente, op, enviado: false }],
  };
}

/** Si lo pendiente son solo teclas, se puede esperar un poco para enviarlo junto. */
export const puedeEsperar = (estado: Estado) => estado.pendientes.every((p) => p.enviado || soloTexto(p.op));

export function marcarEnviados(estado: Estado): { estado: Estado; envio: Pendiente[] } {
  const envio = estado.pendientes.filter((p) => !p.enviado);
  return { envio, estado: { ...estado, pendientes: estado.pendientes.map((p) => ({ ...p, enviado: true })) } };
}

/** Tras reconectar no se sabe qué llegó: lo no confirmado se vuelve a enviar. */
export const alReconectar = (estado: Estado, confirmado: Tablero): Estado => ({
  ...estado,
  confirmado,
  pendientes: estado.pendientes.map((p) => ({ ...p, enviado: false })),
});

const sin = (estado: Estado, n: number) => estado.pendientes.filter((p) => p.n !== n);

export const recibirOperacion = (estado: Estado, op: Operacion, mio: number | null): Estado => ({
  ...estado,
  confirmado: aplicar(estado.confirmado, op),
  pendientes: mio === null ? estado.pendientes : sin(estado, mio),
});

export const descartar = (estado: Estado, n: number): Estado => ({ ...estado, pendientes: sin(estado, n) });
