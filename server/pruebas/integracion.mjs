// Arranca el servidor en local y conecta varios clientes de verdad. Uso: npm run integracion
import { spawn, execSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";
import { connect } from "node:net";
import { randomBytes } from "node:crypto";

const PUERTO = 8798;
const datos = mkdtempSync(join(tmpdir(), "pizarragil-"));
let servidor, registro;

function arrancar() {
  registro = "";
  servidor = spawn(process.execPath, ["node_modules/wrangler/bin/wrangler.js", "dev", "--port", String(PUERTO), "--persist-to", datos], {
    env: { ...process.env, WRANGLER_SEND_METRICS: "false" },
    detached: process.platform !== "win32",
  });
  servidor.stdout.on("data", (d) => (registro += d));
  servidor.stderr.on("data", (d) => (registro += d));
  return espera(() => registro.includes("Ready on"), "el servidor no arranca");
}

function parar() {
  try {
    if (process.platform === "win32") execSync(`taskkill /PID ${servidor.pid} /T /F`, { stdio: "ignore" });
    else process.kill(-servidor.pid);
  } catch {
    // Ya no estaba.
  }
}

async function espera(condicion, motivo, plazo = 20000) {
  const fin = Date.now() + plazo;
  while (!condicion()) {
    if (Date.now() > fin) throw new Error(`${motivo}\n${registro.slice(-1500)}`);
    await new Promise((r) => setTimeout(r, 25));
  }
}

function cliente(sala, nombre, inicial) {
  const ws = new WebSocket(`ws://localhost:${PUERTO}/sala/${sala}`, { headers: { Origin: "http://localhost:5173" } });
  const c = { ws, recibidos: [], cerrado: false };
  ws.onopen = () => nombre && c.enviar({ t: "hola", v: 1, nombre, inicial });
  ws.onmessage = (e) => c.recibidos.push(e.data === "pong" ? e.data : JSON.parse(e.data));
  ws.onclose = () => (c.cerrado = true);
  c.enviar = (m) => ws.send(typeof m === "string" ? m : JSON.stringify(m));
  c.llega = async (cumple) => {
    let hallado;
    await espera(() => (hallado = c.recibidos.find(cumple)), `no llega a ${nombre}: ${JSON.stringify(c.recibidos).slice(-600)}`);
    return hallado;
  };
  return c;
}

/** Cómo responde el servidor a un intento de conexión desde otra web. */
const estadoConOrigen = (sala, origen) =>
  new Promise((resolver, fallar) => {
    const s = connect(PUERTO, "127.0.0.1", () =>
      s.write(
        `GET /sala/${sala} HTTP/1.1\r\nHost: localhost:${PUERTO}\r\nConnection: Upgrade\r\nUpgrade: websocket\r\nOrigin: ${origen}\r\n` +
          `Sec-WebSocket-Version: 13\r\nSec-WebSocket-Key: ${randomBytes(16).toString("base64")}\r\n\r\n`,
      ),
    );
    s.once("data", (d) => (s.destroy(), resolver(Number(String(d).split(" ")[1]))));
    s.on("error", fallar);
  });

const sala = randomBytes(16).toString("hex");
const nota = { id: "a1", tipo: "postit", x: 0, y: 0, orden: 1, color: "amarillo", texto: "hola" };
const inicial = { version: 1, id: "t1", nombre: "Retro", objetos: { a1: nota } };

try {
  await arrancar();

  assert.equal(await estadoConOrigen(sala, "https://otra.example"), 403);

  const perdido = cliente(sala, "Nadie");
  assert.equal((await perdido.llega((m) => m.t === "error")).motivo, "no-existe");

  const ana = cliente(sala, "Ana", inicial);
  assert.deepEqual((await ana.llega((m) => m.t === "tablero")).tablero.objetos, { a1: nota });
  const beto = cliente(sala, "Beto");
  assert.equal((await beto.llega((m) => m.t === "tablero")).tablero.nombre, "Retro");
  await ana.llega((m) => m.t === "personas" && m.nombres.length === 2);

  ana.enviar({ t: "op", n: 1, op: { tipo: "crear", objeto: { ...nota, id: "b2", texto: "nueva" } } });
  ana.enviar({ t: "op", n: 2, op: { tipo: "cambiar", id: "a1", cambios: { x: 40 } } });
  ana.enviar({ t: "op", n: 3, op: { tipo: "borrar", id: "b2" } });
  await beto.llega((m) => m.t === "op" && m.n === 3);
  assert.deepEqual(beto.recibidos.filter((m) => m.t === "op").map((m) => m.n), [1, 2, 3]);

  ana.enviar({ t: "op", n: 4, op: { tipo: "cambiar", id: "a1", cambios: { color: "negro" } } });
  assert.equal((await ana.llega((m) => m.t === "error" && m.n === 4)).motivo, "invalido");
  ana.enviar("esto no es JSON");
  await ana.llega((m) => m.t === "error" && m.n === undefined);
  ana.enviar("ping");
  await ana.llega((m) => m === "pong");

  const grande = cliente(sala, "Grande");
  await grande.llega((m) => m.t === "tablero");
  grande.enviar("x".repeat(70_000));
  await espera(() => grande.cerrado, "no cierra al mandar algo enorme");

  beto.ws.close();
  await ana.llega((m) => m.t === "personas" && m.nombres.join() === "Ana");

  // Se conserva al reiniciar, aunque no quede nadie.
  ana.ws.close();
  parar();
  await arrancar();
  const luego = cliente(sala, "Carla");
  assert.deepEqual((await luego.llega((m) => m.t === "tablero")).tablero.objetos, { a1: { ...nota, x: 40 } });

  const gente = Array.from({ length: 30 }, (_, i) => cliente(sala, `P${i}`));
  await espera(() => gente.every((c) => c.recibidos.some((m) => m.t === "tablero" || m.t === "error")), "no contestan");
  assert.equal(gente.filter((c) => c.recibidos.some((m) => m.motivo === "llena")).length, 1);

  console.log("Integración: todo bien");
} finally {
  parar();
  await new Promise((r) => setTimeout(r, 500));
  rmSync(datos, { recursive: true, force: true, maxRetries: 5 });
}
process.exit();
