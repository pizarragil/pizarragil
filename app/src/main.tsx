import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./estilos.css";

// Se espera un momento a la letra, porque el tamaño del texto de cada post-it se mide con ella.
const letra = document.fonts.load("500 17px Figtree").catch(() => []);
const tope = new Promise((seguir) => setTimeout(seguir, 1000));

Promise.race([letra, tope]).then(() => {
  createRoot(document.getElementById("raiz")!).render(<App />);
});
