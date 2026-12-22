// Pizarrín, el bot de Telegram del equipo.
// Comprueba el secreto del webhook, ignora todo lo que no venga de nuestro
// grupo y responde a /ayuda, /tareas, /nueva, /encurso, /bloqueado y /hecho.

import {
  crearTarea,
  ErrorVikunja,
  leerColumnas,
  moverTarea,
  type ColumnaDestino,
  type EntornoVikunja,
} from "./vikunja";
import { textosDeTareas } from "./tareas";

// Secretos de Wrangler (nunca en archivos del repo).
interface Env extends EntornoVikunja {
  TELEGRAM_BOT_TOKEN: string;
  TELEGRAM_WEBHOOK_SECRET: string;
  TELEGRAM_CHAT_ID: string;
}

// Usuario del bot, para aceptar «/ayuda@pizarragil_bot» y rechazar el de otros bots.
const NOMBRE_BOT = "pizarragil_bot";

// Solo lo que necesitamos del mensaje que envía Telegram.
interface ActualizacionTelegram {
  message?: {
    text?: string;
    chat?: { id?: number };
  };
}

const TEXTO_AYUDA = [
  "Hola, soy Pizarrín 👋",
  "",
  "Comandos disponibles:",
  "/ayuda — muestra esta ayuda",
  "/tareas — lista las tareas abiertas por columna (Por hacer, En curso, Bloqueado), con su número del tablero",
  "/nueva Título — crea una tarea en «Por hacer» y te dice su número",
  "/encurso 26 — mueve la tarea #26 a «En curso»",
  "/bloqueado 26 — mueve la tarea #26 a «Bloqueado»",
  "/hecho 26 — mueve la tarea #26 a «Hecho» y la marca como hecha",
  "",
  "El número es el que se ve en el tablero (vale «26» o «#26»). Si sacas una tarea de «Hecho», se desmarca.",
].join("\n");

// Comandos para mover una tarea: nombre del comando → columna de destino.
const COMANDOS_MOVER: Record<string, { destino: ColumnaDestino; icono: string }> = {
  encurso: { destino: "En curso", icono: "▶️" },
  bloqueado: { destino: "Bloqueado", icono: "⛔" },
  hecho: { destino: "Hecho", icono: "✅" },
};

const TEXTO_USO_NUEVA = [
  "Para crear una tarea escribe el título justo después del comando:",
  "/nueva Título de la tarea",
  "",
  "Ejemplo: /nueva Preparar la retro del jueves",
].join("\n");

// Vikunja admite títulos de hasta 250 caracteres.
const MAX_TITULO = 250;

// Compara dos textos sin que el tiempo de respuesta delate cuánto coinciden.
function sonIguales(a: string, b: string): boolean {
  const ea = new TextEncoder().encode(a);
  const eb = new TextEncoder().encode(b);
  let diferencia = ea.length ^ eb.length;
  const largo = Math.max(ea.length, eb.length);
  for (let i = 0; i < largo; i++) {
    diferencia |= (ea[i] ?? 0) ^ (eb[i] ?? 0);
  }
  return diferencia === 0;
}

// Devuelve el comando en minúsculas («ayuda») o null si no es para nosotros.
function leerComando(texto: string | undefined): string | null {
  if (!texto?.startsWith("/")) return null;
  const primera = texto.split(/\s+/)[0].slice(1); // quita la «/»
  const [comando, destino] = primera.split("@");
  if (destino && destino.toLowerCase() !== NOMBRE_BOT) return null; // es para otro bot
  return comando.toLowerCase();
}

// Lo que se escribe después del comando, en una sola línea y sin espacios de más.
function leerArgumentos(texto: string | undefined): string {
  return (texto ?? "").replace(/^\S+\s*/, "").replace(/\s+/g, " ").trim();
}

// Lee un número de tarea escrito como «26» o «#26». Devuelve null si no es eso
// (incluye cuando hay más de una palabra, para no mover una tarea por error).
function leerNumeroTarea(argumentos: string): number | null {
  const coincidencia = /^#?(\d{1,9})$/.exec(argumentos);
  const numero = coincidencia ? Number(coincidencia[1]) : 0;
  return numero > 0 ? numero : null;
}

async function responder(env: Env, chatId: number, texto: string): Promise<void> {
  const respuesta = await fetch(
    `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: texto }),
    },
  );
  if (!respuesta.ok) {
    // No se imprime la URL ni el token, solo el código de error.
    console.error(`Telegram no aceptó el mensaje (código ${respuesta.status})`);
  }
}

// /tareas: lee Vikunja y envía la lista (en varios mensajes si es larga).
async function responderTareas(env: Env, chatId: number): Promise<void> {
  try {
    const columnas = await leerColumnas(env);
    for (const texto of textosDeTareas(columnas)) {
      await responder(env, chatId, texto);
    }
  } catch (error) {
    // Los mensajes de ErrorVikunja ya están escritos para el equipo; cualquier
    // otro fallo se resume sin detalles técnicos.
    const texto =
      error instanceof ErrorVikunja
        ? error.message
        : "Algo ha fallado al leer las tareas. Inténtalo de nuevo en unos minutos.";
    if (!(error instanceof ErrorVikunja)) console.error("Error inesperado en /tareas");
    await responder(env, chatId, `⚠️ ${texto}`);
  }
}

// /nueva Título: crea la tarea en «Por hacer» y contesta con su número.
async function responderNueva(env: Env, chatId: number, titulo: string): Promise<void> {
  if (!titulo) {
    await responder(env, chatId, TEXTO_USO_NUEVA);
    return;
  }
  if (titulo.length > MAX_TITULO) {
    await responder(
      env,
      chatId,
      `⚠️ El título es demasiado largo (${titulo.length} caracteres). Máximo ${MAX_TITULO}.`,
    );
    return;
  }
  try {
    const numero = await crearTarea(env, titulo);
    await responder(env, chatId, `✅ Tarea creada en «Por hacer»: #${numero} ${titulo}`);
  } catch (error) {
    const texto =
      error instanceof ErrorVikunja
        ? error.message
        : "Algo ha fallado al crear la tarea. Comprobad con /tareas si se ha creado antes de repetirla.";
    if (!(error instanceof ErrorVikunja)) console.error("Error inesperado en /nueva");
    await responder(env, chatId, `⚠️ ${texto}`);
  }
}

// /encurso 26, /bloqueado 26 y /hecho 26: mueven la tarea a esa columna.
async function responderMover(
  env: Env,
  chatId: number,
  comando: string,
  argumentos: string,
): Promise<void> {
  const { destino, icono } = COMANDOS_MOVER[comando];

  const numero = leerNumeroTarea(argumentos);
  if (numero === null) {
    await responder(
      env,
      chatId,
      [
        "Dime el número de la tarea, uno solo:",
        `/${comando} 26   (también vale /${comando} #26)`,
        "",
        "Mira los números con /tareas.",
      ].join("\n"),
    );
    return;
  }

  try {
    const r = await moverTarea(env, numero, destino);
    const texto = r.yaEstaba
      ? `La tarea #${r.numero} ya estaba en «${destino}». No he cambiado nada.`
      : `${icono} #${r.numero} ${r.titulo} → ${destino}`;
    await responder(env, chatId, texto);
  } catch (error) {
    const texto =
      error instanceof ErrorVikunja
        ? error.message
        : "Algo ha fallado al mover la tarea. Comprobad con /tareas dónde ha quedado antes de repetirlo.";
    if (!(error instanceof ErrorVikunja)) console.error("Error inesperado al mover una tarea");
    await responder(env, chatId, `⚠️ ${texto}`);
  }
}

export default {
  async fetch(peticion: Request, env: Env): Promise<Response> {
    // Comprobación rápida en el navegador de que el Worker está vivo.
    if (peticion.method === "GET") {
      return new Response("Hola, soy Pizarrín 👋", {
        headers: { "content-type": "text/plain; charset=utf-8" },
      });
    }
    if (peticion.method !== "POST") {
      return new Response("Método no permitido", { status: 405 });
    }

    // Si falta algún secreto, no se hace nada (mejor cerrado que abierto).
    if (
      !env.TELEGRAM_WEBHOOK_SECRET ||
      !env.TELEGRAM_CHAT_ID ||
      !env.TELEGRAM_BOT_TOKEN ||
      !env.VIKUNJA_TOKEN ||
      !env.VIKUNJA_URL
    ) {
      console.error("Faltan secretos de Wrangler");
      return new Response("Error de configuración", { status: 500 });
    }

    // 1. El secreto del webhook: solo Telegram lo conoce.
    const recibido = peticion.headers.get("X-Telegram-Bot-Api-Secret-Token") ?? "";
    if (!sonIguales(recibido, env.TELEGRAM_WEBHOOK_SECRET)) {
      return new Response("No autorizado", { status: 401 });
    }

    let actualizacion: ActualizacionTelegram;
    try {
      actualizacion = await peticion.json();
    } catch {
      return new Response("Petición no válida", { status: 400 });
    }

    // 2. Solo nuestro grupo. Lo demás se ignora en silencio (200 para que
    //    Telegram no lo reintente).
    const chatId = actualizacion.message?.chat?.id;
    if (chatId === undefined || String(chatId) !== env.TELEGRAM_CHAT_ID.trim()) {
      return new Response("ok");
    }

    // 3. Comandos.
    const comando = leerComando(actualizacion.message?.text);
    if (comando === "ayuda") {
      await responder(env, chatId, TEXTO_AYUDA);
    } else if (comando === "tareas") {
      await responderTareas(env, chatId);
    } else if (comando === "nueva") {
      await responderNueva(env, chatId, leerArgumentos(actualizacion.message?.text));
    } else if (comando !== null && Object.hasOwn(COMANDOS_MOVER, comando)) {
      await responderMover(env, chatId, comando, leerArgumentos(actualizacion.message?.text));
    }

    return new Response("ok");
  },
} satisfies ExportedHandler<Env>;
