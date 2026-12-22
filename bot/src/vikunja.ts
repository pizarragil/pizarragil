// Acceso a la API de Vikunja (v2.9.1).

export interface EntornoVikunja {
  VIKUNJA_URL: string; // dirección del servidor (secreto de Wrangler)
  VIKUNJA_TOKEN: string; // secreto de Wrangler
}

// Proyecto «PizarrÁgil · Backlog».
const PROYECTO_ID = 2;
const TAREAS_POR_PAGINA = 50; // máximo que permite este servidor
const MAX_PAGINAS = 10; // tope de seguridad para no encadenar peticiones sin fin

export interface Tarea {
  numero: number; // el número que se ve en el tablero (#9)
  titulo: string;
}

export interface Columna {
  titulo: string;
  tareas: Tarea[];
}

// Error con un mensaje que se puede enseñar tal cual en el grupo.
export class ErrorVikunja extends Error {}

interface ColumnaApi {
  id: number;
  title: string;
  tasks: { id: number; index: number; title: string; done: boolean }[] | null;
}

// Una columna del tablero con todas sus tareas (también las hechas).
interface ColumnaCompleta {
  id: number;
  titulo: string;
  tareas: { id: number; numero: number; titulo: string; hecha: boolean }[];
}

// Para comparar nombres de columna sin fijarse en mayúsculas ni espacios.
export const normalizar = (texto: string) => texto.trim().toLowerCase();

async function pedir(
  env: EntornoVikunja,
  ruta: string,
  envio?: { metodo: "PUT" | "POST"; cuerpo: object },
): Promise<unknown> {
  const base = env.VIKUNJA_URL.replace(/\/+$/, "");
  let respuesta: Response;
  try {
    respuesta = await fetch(`${base}/api/v1${ruta}`, {
      method: envio?.metodo ?? "GET",
      headers: {
        Authorization: `Bearer ${env.VIKUNJA_TOKEN}`,
        ...(envio ? { "content-type": "application/json" } : {}),
      },
      body: envio ? JSON.stringify(envio.cuerpo) : undefined,
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    throw new ErrorVikunja(
      "No consigo conectar con Vikunja ahora mismo. Inténtalo de nuevo en unos minutos.",
    );
  }

  if (respuesta.status === 401 || respuesta.status === 403) {
    throw new ErrorVikunja(
      "Vikunja no me deja entrar: el token no es válido o no tiene permisos. Avisad al equipo.",
    );
  }
  if (!respuesta.ok) {
    console.error(`Vikunja respondió con el código ${respuesta.status} en ${ruta}`);
    throw new ErrorVikunja(
      `Vikunja ha dado un error (código ${respuesta.status}). Inténtalo de nuevo en unos minutos.`,
    );
  }
  try {
    return await respuesta.json();
  } catch {
    throw new ErrorVikunja("Vikunja ha enviado una respuesta que no entiendo.");
  }
}

// Busca la vista Kanban del proyecto (la del tablero con columnas).
async function buscarVistaKanban(env: EntornoVikunja): Promise<number> {
  const vistas = (await pedir(env, `/projects/${PROYECTO_ID}/views`)) as {
    id: number;
    view_kind: string;
  }[];
  const kanban = vistas.find((v) => v.view_kind === "kanban");
  if (!kanban) {
    throw new ErrorVikunja("No encuentro el tablero Kanban del proyecto en Vikunja.");
  }
  return kanban.id;
}

// Lee el tablero entero: todas las columnas con todas sus tareas, en el orden del tablero.
async function leerTablero(
  env: EntornoVikunja,
): Promise<{ vista: number; columnas: ColumnaCompleta[] }> {
  const vista = await buscarVistaKanban(env);

  const porId = new Map<number, ColumnaApi>();
  for (let pagina = 1; pagina <= MAX_PAGINAS; pagina++) {
    const columnas = (await pedir(
      env,
      `/projects/${PROYECTO_ID}/views/${vista}/tasks?per_page=${TAREAS_POR_PAGINA}&page=${pagina}`,
    )) as ColumnaApi[];

    let hayMas = false;
    for (const c of columnas) {
      const tareas = c.tasks ?? [];
      const previa = porId.get(c.id);
      if (previa) previa.tasks = [...(previa.tasks ?? []), ...tareas];
      else porId.set(c.id, { ...c, tasks: tareas });
      if (tareas.length >= TAREAS_POR_PAGINA) hayMas = true;
    }
    if (!hayMas) break;
  }

  const columnas = [...porId.values()].map((c) => ({
    id: c.id,
    titulo: c.title,
    tareas: (c.tasks ?? []).map((t) => ({
      id: t.id,
      numero: t.index,
      titulo: t.title,
      hecha: t.done,
    })),
  }));
  return { vista, columnas };
}

// Devuelve las columnas con sus tareas abiertas (sin las hechas), en el orden del tablero.
export async function leerColumnas(env: EntornoVikunja): Promise<Columna[]> {
  const { columnas } = await leerTablero(env);
  return columnas.map((c) => ({
    titulo: c.titulo,
    tareas: c.tareas.filter((t) => !t.hecha).map((t) => ({ numero: t.numero, titulo: t.titulo })),
  }));
}

// Crea una tarea en la columna «Por hacer» y devuelve su número del tablero.
export async function crearTarea(env: EntornoVikunja, titulo: string): Promise<number> {
  // Primero se busca la columna: si falla aquí, todavía no se ha creado nada.
  const vista = await buscarVistaKanban(env);
  const columnas = (await pedir(env, `/projects/${PROYECTO_ID}/views/${vista}/buckets`)) as {
    id: number;
    title: string;
  }[];
  const porHacer = columnas.find((c) => normalizar(c.title) === "por hacer");
  if (!porHacer) {
    throw new ErrorVikunja("No encuentro la columna «Por hacer» en el tablero de Vikunja.");
  }

  const tarea = (await pedir(env, `/projects/${PROYECTO_ID}/tasks`, {
    metodo: "PUT",
    cuerpo: { title: titulo },
  })) as { id: number; index: number; bucket_id?: number };

  // Vikunja suele dejarla en la primera columna, pero no damos nada por hecho:
  // si no está ya en «Por hacer», la movemos.
  if (tarea.bucket_id !== porHacer.id) {
    try {
      await pedir(env, `/projects/${PROYECTO_ID}/views/${vista}/buckets/${porHacer.id}/tasks`, {
        metodo: "POST",
        cuerpo: { task_id: tarea.id, bucket_id: porHacer.id, project_view_id: vista },
      });
    } catch {
      throw new ErrorVikunja(
        `He creado la tarea #${tarea.index}, pero no he podido colocarla en «Por hacer». Búscala en el tablero y muévela a mano.`,
      );
    }
  }
  return tarea.index;
}

export type ColumnaDestino = "En curso" | "Bloqueado" | "Hecho";

export interface ResultadoMover {
  numero: number;
  titulo: string;
  yaEstaba: boolean; // la tarea ya estaba donde se pedía y no se ha tocado nada
}

// Mueve la tarea con ese número del tablero a una columna.
// «Hecho» deja la tarea marcada como hecha; cualquier otra columna la deja sin marcar.
export async function moverTarea(
  env: EntornoVikunja,
  numero: number,
  destino: ColumnaDestino,
): Promise<ResultadoMover> {
  const { vista, columnas } = await leerTablero(env);

  const columnaDestino = columnas.find((c) => normalizar(c.titulo) === normalizar(destino));
  if (!columnaDestino) {
    throw new ErrorVikunja(`No encuentro la columna «${destino}» en el tablero de Vikunja.`);
  }

  let actual: ColumnaCompleta | undefined;
  let tarea: ColumnaCompleta["tareas"][number] | undefined;
  for (const c of columnas) {
    tarea = c.tareas.find((t) => t.numero === numero);
    if (tarea) {
      actual = c;
      break;
    }
  }
  if (!actual || !tarea) {
    throw new ErrorVikunja(
      `No encuentro la tarea #${numero} en el tablero. Mira los números con /tareas.`,
    );
  }

  const deboEstarHecha = destino === "Hecho";
  if (actual.id === columnaDestino.id && tarea.hecha === deboEstarHecha) {
    return { numero, titulo: tarea.titulo, yaEstaba: true };
  }

  const mover = () =>
    pedir(env, `/projects/${PROYECTO_ID}/views/${vista}/buckets/${columnaDestino.id}/tasks`, {
      metodo: "POST",
      cuerpo: { task_id: tarea.id, bucket_id: columnaDestino.id, project_view_id: vista },
    });

  if (actual.id !== columnaDestino.id) await mover();

  // Si el tablero tiene configurada la columna «Hecho», Vikunja ya marca o desmarca
  // la tarea al moverla. Lo comprobamos y, si no ha pasado, lo corregimos a mano.
  try {
    const guardada = (await pedir(env, `/tasks/${tarea.id}`)) as { done: boolean };
    if (guardada.done !== deboEstarHecha) {
      // Se reenvía la tarea entera con solo «done» cambiado, para no borrar sus otros datos.
      await pedir(env, `/tasks/${tarea.id}`, {
        metodo: "POST",
        cuerpo: { ...guardada, done: deboEstarHecha },
      });
      await mover(); // por si marcar o desmarcar la ha cambiado de columna
    }
  } catch {
    throw new ErrorVikunja(
      `He movido la tarea #${numero} a «${destino}», pero no he podido comprobar si queda ${
        deboEstarHecha ? "marcada como hecha" : "sin marcar como hecha"
      }. Revisadla en el tablero.`,
    );
  }

  return { numero, titulo: tarea.titulo, yaEstaba: false };
}
