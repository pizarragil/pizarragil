# Servidor en tiempo real

Un Cloudflare Worker con un Durable Object por tablero compartido. Los mensajes con la app están en `app/src/compartir/protocolo.ts`.

## Probarlo en tu ordenador

```sh
cd server
npm install
npm run dev
```

En otra terminal, `npm run dev` dentro de `app/`. La app en local usa este servidor sin configurar nada y muestra «Compartir».

Para probar desde el móvil por la wifi de casa: `npm run movil` en `server/` y en `app/`, y abre en el móvil la dirección de red que indica Vite.

## Comprobaciones

| Orden | Qué hace |
| --- | --- |
| `npm test` | Validación y límites |
| `npm run tipos` | Revisa los tipos |
| `npm run integracion` | Arranca el servidor y conecta varios clientes |

## Desplegarlo

Lo hace quien tenga la cuenta de Cloudflare. Ninguna clave va al repositorio.

1. `npm install` y `npx wrangler login` dentro de `server/`.
2. `npm run desplegar`. Anota la dirección, del tipo `https://pizarragil-server.<cuenta>.workers.dev`.
3. En GitHub, en *Settings → Secrets and variables → Actions → Variables*, crea `VITE_SERVIDOR` con esa dirección empezando por `wss://`.
4. En *Actions*, lanza «Publicar la app en GitHub Pages».

Para quitar «Compartir» de la app publicada, borra la variable y publica de nuevo.

## Límites

30 personas y 500 post-its por tablero, 300 caracteres por post-it y 64 KB por mensaje (256 KB al compartir). Solo se admiten conexiones desde la app publicada; en local, también desde la red de casa (`wrangler.jsonc`, `ORIGENES`).

Todavía **no se puede borrar un tablero compartido** (tarea 34): hace falta antes de la retro real.

## Licencias

Solo MIT, Apache-2.0, BSD e ISC, revisadas el 31 de diciembre de 2026. Dos piezas de `wrangler` no lo cumplen (`sharp`, LGPL, y `@speed-highlight/core`, CC0) y `package.json` las sustituye por el paquete vacío de `vacio/`. Al actualizar `wrangler`, repite las comprobaciones. `vite` se fija en la versión 7 por la misma razón que en la app.
