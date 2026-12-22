# Pizarrín, el bot de Telegram de PizarrÁgil

Bot de Telegram del equipo (@pizarragil_bot) conectado al backlog de Vikunja (proyecto 2, «PizarrÁgil · Backlog»). Vive en un Cloudflare Worker (plan gratuito) y recibe los mensajes por webhook.

## Qué hace

- Solo responde en nuestro grupo de Telegram. Todo lo demás lo ignora.
- Solo acepta peticiones que traen el secreto del webhook. Las demás reciben un 401.
- Lee y actualiza tareas de Vikunja. No puede borrar nada (el token tampoco).

## Comandos

| Comando | Qué hace |
| --- | --- |
| `/ayuda` | Muestra la ayuda |
| `/tareas` | Lista las tareas abiertas por columna (Por hacer, En curso, Bloqueado), de menor a mayor número |
| `/nueva Título` | Crea una tarea en «Por hacer» y dice su número |
| `/encurso 26` | Mueve la tarea #26 a «En curso» |
| `/bloqueado 26` | Mueve la tarea #26 a «Bloqueado» |
| `/hecho 26` | Mueve la tarea #26 a «Hecho» y la marca como hecha |

- El número es el que se ve en el tablero. Vale `26` o `#26`.
- Si se saca una tarea de «Hecho», se desmarca.
- Si la lista de `/tareas` es larga, se envía en varios mensajes.

## Secretos

Solo se guardan como secretos de Wrangler. Nunca van en archivos del repo ni en el chat.

- `TELEGRAM_BOT_TOKEN`: token del bot, que da @BotFather.
- `TELEGRAM_WEBHOOK_SECRET`: texto largo y aleatorio que se inventa el equipo. Telegram lo envía en cada petición.
- `TELEGRAM_CHAT_ID`: número del grupo en el que responde el bot.
- `VIKUNJA_TOKEN`: token de Vikunja con permiso para leer y crear tareas, actualizarlas y moverlas de columna.
- `VIKUNJA_URL`: dirección del servidor de Vikunja.

Para probar en local con `npm run dev`, esos mismos nombres van en un archivo `bot/.dev.vars`, que Git ignora.

## Cómo publicarlo

Desde la carpeta `bot/`:

1. Instalar las herramientas (solo la primera vez): `npm install`
2. Entrar en Cloudflare (solo la primera vez): `npx wrangler login`
3. Crear cada secreto. Wrangler pide el valor en pantalla, sin mostrarlo:
   `npx wrangler secret put NOMBRE_DEL_SECRETO`
4. Comprobar que no hay errores de tipos: `npm run tipos`
5. Publicar: `npm run deploy`
6. Decirle a Telegram dónde está el bot (solo la primera vez o si cambia la dirección). Sustituye los valores entre `<>`:

   ```
   curl "https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/setWebhook" \
     --data-urlencode "url=https://<dirección-del-worker>" \
     --data-urlencode "secret_token=<TELEGRAM_WEBHOOK_SECRET>"
   ```

7. Escribir `/ayuda` en el grupo para comprobar que responde.

Cada vez que cambie el código, basta con repetir `npm run deploy`.

## Archivos

- `src/index.ts`: recibe el webhook, comprueba el secreto y el grupo y reparte los comandos.
- `src/vikunja.ts`: comunicación con la API de Vikunja.
- `src/tareas.ts`: formato y troceado de la lista de tareas.
- `wrangler.toml`: configuración del Worker. No contiene secretos.

## Licencia

MIT, como el resto del repositorio.
