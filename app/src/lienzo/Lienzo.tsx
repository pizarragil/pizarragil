import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Icono } from "../Iconos";
import { Plantillas } from "../plantillas/Plantillas";
import { plantillaRetro } from "../plantillas/retro";
import { crearId, type PostIt as Datos } from "../tablero/formato";
import { deAbajoArriba, ordenEncima } from "../tablero/operaciones";
import { leerTableroActual, operar, SALA, useTablero } from "../tablero/tienda";
import { Opciones } from "./Opciones";
import { PostIt } from "./PostIt";
import { useGestos } from "./useGestos";
import { aPantalla, aTablero, asegurarVisible, siguienteZoom, verTodo, vistaInicial, zoomEn, type Punto, type Vista } from "./vista";

const PASO_TECLADO = 10;
const FLECHAS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};
const MARGENES = { arriba: 80, abajo: 100, lados: 24 };
const medirVentana = () => ({ ancho: window.innerWidth, alto: window.innerHeight });

interface Props {
  /** Post-it recién recuperado, para seleccionarlo. */
  recuperado: string | null;
  alBorrar: (postIt: Datos, conTeclado: boolean) => void;
  alPasarLimite: () => void;
}

export function Lienzo({ recuperado, alBorrar, alPasarLimite }: Props) {
  const tablero = useTablero();
  const raiz = useRef<HTMLDivElement>(null);
  const [pantalla, setPantalla] = useState(medirVentana);
  const [vista, setVista] = useState<Vista>(() => {
    // Un tablero compartido puede tener ya contenido lejos del centro.
    const hay = SALA ? Object.values(tablero.objetos) : [];
    return hay.length ? verTodo(hay, pantalla.ancho < 768 ? 156 : 168, pantalla, MARGENES) : vistaInicial(pantalla);
  });
  const [herramienta, setHerramienta] = useState<"mover" | "postit">("mover");
  const [seleccion, setSeleccion] = useState<string | null>(null);
  const [edicion, setEdicion] = useState<string | null>(null);
  const [arrastre, setArrastre] = useState<{ id: string; dx: number; dy: number } | null>(null);
  const lado = pantalla.ancho < 768 ? 156 : 168;

  // Lo último de cada cosa, para los eventos que no pasan por React.
  const actual = useRef({ vista, pantalla, edicion, lado });
  actual.current = { vista, pantalla, edicion, lado };
  const pulsando = useRef(false);

  const cambiarVista = useCallback((nueva: Vista) => {
    actual.current.vista = nueva;
    setVista(nueva);
  }, []);

  const elemento = (id: string) => raiz.current?.querySelector<HTMLElement>(`[data-postit="${CSS.escape(id)}"]`);
  const enfocar = (id: string) => elemento(id)?.focus({ preventScroll: true });

  /** Mueve la vista si el post-it queda fuera, detrás de las barras o detrás del teclado del móvil. */
  const mostrar = useCallback(
    (id: string) => {
      const postIt = leerTableroActual().objetos[id];
      if (!postIt) return;
      const { vista, pantalla, lado, edicion } = actual.current;
      const visible = window.visualViewport;
      const y1 = visible?.offsetTop ?? 0;
      const alto = visible?.height ?? pantalla.alto;
      const conTeclado = edicion === id && alto < pantalla.alto - 100;
      const zona = {
        x1: 12,
        x2: pantalla.ancho - 12,
        y1: y1 + (conTeclado ? 12 : MARGENES.arriba),
        y2: y1 + alto - (conTeclado ? 12 : MARGENES.abajo),
      };
      cambiarVista(asegurarVisible(vista, postIt, lado, zona));
    },
    [cambiarVista],
  );

  function editar(id: string) {
    // flushSync abre el campo de texto dentro del propio toque, que es lo que exige el iPhone.
    flushSync(() => {
      setSeleccion(id);
      setEdicion(id);
    });
    mostrar(id);
  }

  function crear(p: Punto) {
    const centro = aTablero(actual.current.vista, p);
    const id = crearId();
    operar({
      tipo: "crear",
      objeto: { id, tipo: "postit", ...centro, orden: ordenEncima(leerTableroActual()), color: "amarillo", texto: "" },
    });
    setHerramienta("mover");
    editar(id);
  }

  function mover(id: string, dx: number, dy: number) {
    const postIt = leerTableroActual().objetos[id];
    if (!postIt) return;
    const orden = ordenEncima(leerTableroActual(), id);
    operar({ tipo: "cambiar", id, cambios: { x: postIt.x + dx, y: postIt.y + dy, orden } });
  }

  function borrar(id: string, conTeclado: boolean) {
    const postIt = leerTableroActual().objetos[id];
    if (!postIt) return;
    operar({ tipo: "borrar", id });
    setSeleccion(null);
    setEdicion(null);
    alBorrar(postIt, conTeclado);
  }

  /** Antes de elegir plantilla se deja lo que se estuviera haciendo. */
  function soltarTodo() {
    setHerramienta("mover");
    setSeleccion(null);
    setEdicion(null);
  }

  function cargarRetro() {
    const nuevos = plantillaRetro(leerTableroActual());
    nuevos.forEach((objeto) => operar({ tipo: "crear", objeto }));
    cambiarVista(verTodo(nuevos, lado, pantalla, MARGENES));
  }

  useGestos(raiz, {
    vista: () => actual.current.vista,
    cambiarVista,
    alEmpezar: () => {
      pulsando.current = true;
      setEdicion(null);
    },
    alPulsar: (id, p, doble) => {
      if (id) {
        if (doble) return editar(id);
        setSeleccion(id);
        enfocar(id);
      } else if (herramienta === "postit" || doble) {
        crear(p);
      } else {
        setSeleccion(null);
        (document.activeElement as HTMLElement | null)?.blur();
      }
    },
    alArrastrar: (id, dx, dy) => {
      setSeleccion(id);
      setArrastre({ id, dx, dy });
    },
    alSoltar: (id, dx, dy) => {
      setArrastre(null);
      mover(id, dx, dy);
      enfocar(id);
    },
    alCancelar: () => setArrastre(null),
    alAcabar: () => {
      pulsando.current = false;
    },
  });

  // Rueda: desplaza. Con Ctrl o Cmd, o pellizcando en el panel táctil: acerca y aleja.
  useEffect(() => {
    const el = raiz.current!;
    function rueda(e: WheelEvent) {
      e.preventDefault();
      if (e.buttons) return;
      const { vista } = actual.current;
      const unidad = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1;
      if (e.ctrlKey || e.metaKey) {
        const giro = Math.max(-60, Math.min(60, e.deltaY * unidad));
        cambiarVista(zoomEn(vista, { x: e.clientX, y: e.clientY }, vista.zoom * Math.exp(-giro * 0.005)));
      } else {
        const deLado = e.shiftKey && !e.deltaX;
        const dx = (deLado ? e.deltaY : e.deltaX) * unidad;
        const dy = (deLado ? 0 : e.deltaY) * unidad;
        cambiarVista({ ...vista, x: vista.x - dx, y: vista.y - dy });
      }
    }
    el.addEventListener("wheel", rueda, { passive: false });
    return () => el.removeEventListener("wheel", rueda);
  }, [cambiarVista]);

  // Al girar el móvil o cambiar la ventana, lo que estaba en el centro sigue en el centro.
  useLayoutEffect(() => {
    function ajustar() {
      const { vista, pantalla, edicion } = actual.current;
      const nueva = medirVentana();
      actual.current.pantalla = nueva;
      setPantalla(nueva);
      cambiarVista({
        ...vista,
        x: vista.x + (nueva.ancho - pantalla.ancho) / 2,
        y: vista.y + (nueva.alto - pantalla.alto) / 2,
      });
      if (edicion) mostrar(edicion);
    }
    function teclado() {
      if (actual.current.edicion) mostrar(actual.current.edicion);
    }
    window.addEventListener("resize", ajustar);
    window.visualViewport?.addEventListener("resize", teclado);
    return () => {
      window.removeEventListener("resize", ajustar);
      window.visualViewport?.removeEventListener("resize", teclado);
    };
  }, [cambiarVista, mostrar]);

  useEffect(() => {
    function tecla(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setHerramienta("mover");
        return;
      }
      const foco = document.activeElement;
      const enPostIt = foco === document.body || (foco instanceof HTMLElement && foco.dataset.postit === seleccion);
      if (!seleccion || edicion || arrastre || !enPostIt || e.ctrlKey || e.metaKey || e.altKey) return;
      if (FLECHAS[e.key]) {
        const [dx, dy] = FLECHAS[e.key];
        mover(seleccion, dx * PASO_TECLADO, dy * PASO_TECLADO);
        mostrar(seleccion);
      } else if (e.key === "Enter") {
        editar(seleccion);
      } else if (e.key === "Delete" || e.key === "Backspace") {
        borrar(seleccion, true);
      } else {
        return;
      }
      e.preventDefault();
    }
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  });

  useEffect(() => {
    if (!recuperado) return;
    setSeleccion(recuperado);
    enfocar(recuperado);
  }, [recuperado]);

  const alEnfocar = useCallback(
    (id: string) => {
      setSeleccion(id);
      // Con el ratón o el dedo ya se está viendo; con el tabulador puede estar fuera de la pantalla.
      if (!pulsando.current && elemento(id)?.matches(":focus-visible")) mostrar(id);
    },
    [mostrar],
  );
  const alTerminar = useCallback((id: string, conEsc: boolean) => {
    flushSync(() => setEdicion((actual) => (actual === id ? null : actual)));
    if (conEsc) enfocar(id);
  }, []);

  // Otra persona puede borrar lo que tengo seleccionado o estoy escribiendo.
  useEffect(() => {
    if (edicion && !tablero.objetos[edicion]) setEdicion(null);
    if (seleccion && !tablero.objetos[seleccion]) setSeleccion(null);
  }, [tablero, edicion, seleccion]);

  const capas = useMemo(() => new Map(deAbajoArriba(tablero).map((p, i) => [p.id, i + 1])), [tablero]);
  const postIts = Object.values(tablero.objetos);
  const elegido = seleccion ? tablero.objetos[seleccion] : undefined;
  const alZoom = (sentido: 1 | -1) =>
    cambiarVista(zoomEn(vista, { x: pantalla.ancho / 2, y: pantalla.alto / 2 }, siguienteZoom(vista.zoom, sentido)));

  // De lejos, los puntos se separan para que no se junten en una mancha gris.
  const cuadricula = 24 * vista.zoom * (vista.zoom < 0.5 ? 4 : 1);

  return (
    <>
      <main
        ref={raiz}
        className="lienzo"
        data-herramienta={herramienta}
        aria-label="Tablero"
        style={{ backgroundSize: `${cuadricula}px ${cuadricula}px`, backgroundPosition: `${vista.x}px ${vista.y}px` }}
      >
        <div className="capa" style={{ transform: `translate(${vista.x}px, ${vista.y}px) scale(${vista.zoom})` }}>
          {postIts.map((p) => {
            const moviendo = arrastre?.id === p.id;
            return (
              <PostIt
                key={p.id}
                datos={p}
                x={p.x + (moviendo ? arrastre.dx : 0)}
                y={p.y + (moviendo ? arrastre.dy : 0)}
                capa={moviendo ? postIts.length + 1 : capas.get(p.id)!}
                lado={lado}
                seleccionado={seleccion === p.id}
                editando={edicion === p.id}
                moviendo={moviendo}
                alEnfocar={alEnfocar}
                alTerminar={alTerminar}
                alPasarLimite={alPasarLimite}
              />
            );
          })}
        </div>
        {postIts.length === 0 && (
          <p className="indicacion">
            Pulsa <strong>Post-it</strong> y elige dónde ponerlo, o haz doble clic en el tablero.
          </p>
        )}
      </main>

      {elegido && !arrastre && (
        <Opciones
          key={elegido.id}
          postIt={elegido}
          centro={aPantalla(vista, elegido)}
          mitad={(lado * vista.zoom) / 2}
          pantalla={pantalla}
          borrar={() => borrar(elegido.id, false)}
        />
      )}

      <header className="panel marca">
        <img src="./logo.svg" alt="" width="28" height="28" />
        <h1>
          Pizarr<span>Ágil</span>
        </h1>
      </header>

      <div className="panel herramientas" role="toolbar" aria-label="Herramientas">
        <button type="button" className="herramienta" aria-pressed={herramienta === "mover"} onClick={() => setHerramienta("mover")}>
          <Icono nombre="mover" />
          Mover
        </button>
        <button type="button" className="herramienta" aria-pressed={herramienta === "postit"} onClick={() => setHerramienta("postit")}>
          <Icono nombre="postit" />
          Post-it
        </button>
        <Plantillas alAbrir={soltarTodo} cargarRetro={cargarRetro} />
      </div>

      <div className="panel zoom" role="group" aria-label="Zoom">
        <button type="button" className="boton solo-ordenador" aria-label="Alejar" onClick={() => alZoom(-1)}>
          <Icono nombre="menos" />
        </button>
        <span className="porcentaje solo-ordenador">{Math.round(vista.zoom * 100)} %</span>
        <button type="button" className="boton solo-ordenador" aria-label="Acercar" onClick={() => alZoom(1)}>
          <Icono nombre="mas" />
        </button>
        <button
          type="button"
          className="boton"
          aria-label="Ver todo"
          title="Ver todo"
          onClick={() => cambiarVista(verTodo(postIts, lado, pantalla, MARGENES))}
        >
          <Icono nombre="todo" />
        </button>
      </div>
    </>
  );
}
