# Proposal

Tarea #14 de Vikunja, con la #42 (compartir por enlace) y la #35 (reconexión). Sprint 2.

## Why

Hoy cada tablero vive en un solo dispositivo, así que no sirve para una retro en equipo. «Como facilitador, quiero compartir un enlace para que mi equipo trabaje a la vez en el mismo tablero sin registrarse».

## What Changes

- Botón «Compartir»: convierte el tablero que tienes en uno compartido y da su enlace.
- Quien abre el enlace escribe un nombre y entra. Sin cuentas.
- Los cambios de cada persona se ven en las demás al momento, y se ve quién está.
- Si se pierde la conexión aparece «Reconectando…», no se puede editar y, al volver, el tablero se pone al día solo.
- El tablero compartido se guarda en el servidor. Tu tablero local sigue en tu dispositivo, sin tocar.
- Aviso corto al compartir: cualquiera con el enlace puede ver y cambiar el tablero; no escribas datos sensibles.

**Fuera de este cambio:**

- Borrar un tablero compartido y el aviso completo de datos personales (#34). **Tienen que estar antes de la retro real (#20).**
- Borrado automático (#30), varios tableros (#41), seguir al facilitador (#29), votación y temporizador (#16), modo anónimo (#17), MCP (#19).
- La prueba con participantes simulados (#27, de David).
- Deshacer, permisos y contraseñas.

## Capabilities

### New Capabilities

- `tablero-compartido`: trabajar varias personas a la vez en un tablero mediante un enlace.

### Modified Capabilities

- `guardado-tablero`: el contenido de un tablero deja de quedarse siempre en el dispositivo cuando se comparte.

## Impact

- **Carpeta nueva `server/`:** Cloudflare Workers y un Durable Object por tablero.
- **App:** `tablero/tienda.ts`, `App.tsx`, `lienzo/Lienzo.tsx` y una carpeta nueva `compartir/`.
- **Acuerdo nuevo entre `app/` y `server/`:** los mensajes (ver `design.md`). El formato del tablero no cambia.
- **Dependencias nuevas:** `wrangler`, solo para desarrollar y desplegar `server/`, y `qrcode-generator` (MIT) en la app, para el código QR.
- **Cloudflare:** hace falta la cuenta donde se desplegará.
