// Acceso a la API de Vikunja (v2.9.1). Solo lectura por ahora.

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
  tasks: { index: number; title: string; done: boolean }[] | null;
}

async function pedir(env: EntornoVikunja, ruta: string): Promise<unknown> {
  const base = env.VIKUNJA_URL.replace(/\/+$/, "");
  let respuesta: Response;
  try {
    respuesta = await fetch(`${base}/api/v1${ruta}`, {
      headers: { Authorization: `Bearer ${env.VIKUNJA_TOKEN}` },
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

// Devuelve las columnas con sus tareas abiertas (sin las hechas), en el orden del tablero.
export async function leerColumnas(env: EntornoVikunja): Promise<Columna[]> {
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

  return [...porId.values()].map((c) => ({
    titulo: c.title,
    tareas: (c.tasks ?? [])
      .filter((t) => !t.done)
      .map((t) => ({ numero: t.index, titulo: t.title })),
  }));
}
