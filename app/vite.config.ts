import { defineConfig } from "vite";

export default defineConfig({
  // Rutas relativas: la app funciona igual en la raíz de un dominio que en una carpeta de GitHub Pages.
  base: "./",
  // React se compila con lo que ya trae Vite, sin complementos (ver design.md, decisión 1).
  // "inline" conserva en la app publicada los avisos de licencia de React.
  esbuild: { jsx: "automatic", legalComments: "inline" },
});
