// Arranca el servidor para probarlo desde el móvil por la wifi de casa. Se quita la página
// de Wrangler que deja consultar los datos guardados, para que no la vea nadie de la red.
import { spawn } from "node:child_process";

spawn(process.execPath, ["node_modules/wrangler/bin/wrangler.js", "dev", "--port", "8787", "--ip", "0.0.0.0"], {
  stdio: "inherit",
  env: { ...process.env, X_LOCAL_EXPLORER: "false" },
});
