# PizarrÁgil

Pizarra colaborativa abierta y gratuita para equipos ágiles: un sustituto de Miro centrado en facilitar retros, story maps y dinámicas. Es la entrada del equipo 4 (David BJ y Alex Vega) en el reto «Pesadill_IA antes de Navidad» de Rebeldes IÁgiles y 233 Academy.

## Reglas del reto (no negociables)

- **Sin escribir código a mano:** todo el código lo genera la IA. El equipo define, prueba y decide.
- **Open:** código público en GitHub con licencia MIT. Toda dependencia debe tener una licencia compatible con MIT (MIT, Apache-2.0, BSD, ISC). Nada de tldraw ni librerías con licencia comercial o marca de agua.
- **Instalable:** web instalable (PWA) para móvil y ordenador.
- **Útil:** para el día a día de la Comunidad.

## Cómo trabajar con nosotros

- **Todo en español:** conversación, comentarios del código, textos de la interfaz, mensajes de commit y documentación.
- El equipo **no programa**. Explica qué vas a hacer y por qué en lenguaje sencillo antes de hacer cambios grandes, y al terminar resume qué ha cambiado y cómo probarlo.
- **Pasos pequeños:** un cambio cada vez, que se pueda probar en el navegador antes de seguir.
- **Pregunta antes** de añadir dependencias nuevas, cambiar la arquitectura o borrar archivos.
- **Nunca** subas secretos al repo (tokens, claves, contraseñas). Van en variables de entorno o en los secretos de Cloudflare, y los archivos `.env` en `.gitignore`.
- Mensajes de commit cortos y en español, en presente: «Añade la votación por puntos».

## Trabajo en paralelo con OpenSpec

Dos personas trabajan a la vez, cada una con su Claude. Las reglas completas están en `docs/como-trabajamos.md`. Lo esencial para Claude:

- **Antes de empezar,** actualiza `main` y mira qué ramas, pull requests y propuestas de OpenSpec hay abiertas. Avisa si algo toca los mismos archivos.
- **Nunca subas cambios directamente a `main`:** usa una rama por tarea, con su número de Vikunja (`13-app-instalable`), y un pull request.
- **Funciones nuevas:** primero la propuesta de OpenSpec, en español. No escribas código hasta que la persona confirme que está acordada con la otra. Los arreglos pequeños no necesitan propuesta.
- **Lo compartido se acuerda antes de cambiarlo:** el formato de los tableros, los mensajes entre `app/` y `server/`, este archivo y las dependencias.
- **Si hay un conflicto al unir ramas,** explícalo en lenguaje sencillo y pregunta. No descartes trabajo de la otra persona.
- **Antes de unir a `main`,** archiva la propuesta en la misma rama.

## Arquitectura

| Pieza | Dónde vive | Para qué |
| --- | --- | --- |
| `app/` | PWA publicada en GitHub Pages | La pizarra: lienzo, post-its, plantillas, facilitación |
| `server/` | Cloudflare Workers + Durable Objects (plan gratuito) | Un Durable Object por tablero: tiempo real por WebSocket y guardado; servidor MCP remoto |
| `bot/` | Cloudflare Workers | Bot de Telegram del equipo (@pizarragil_bot, «Pizarrín») conectado al backlog de Vikunja |

- Stack por defecto: **TypeScript**, **Vite** para la app y **Wrangler** para Cloudflare. Propón alternativas solo si hay una buena razón.
- Los tableros se comparten con un enlace secreto, sin cuentas de usuario. El acceso por MCP usa una clave por tablero.
- Mantén todo dentro de los límites del plan gratuito de Cloudflare.
- El aspecto de la app sigue `docs/guia-visual.md`: colores, letra, post-its y disposición de la pantalla.

## Alcance de la primera versión

- Lienzo infinito con post-its, textos, zonas y flechas.
- Plantillas ágiles: retro (Start/Stop/Continue, Velero, 4L), story map, lean coffee, mapa de empatía, ROAM de riesgos.
- Facilitación: votación por puntos, temporizador, modo anónimo, seguir al facilitador.
- Colaboración en tiempo real por enlace.
- Conexión de la IA del usuario por MCP: leer, resumir, agrupar y añadir post-its.
- Exportar a imagen o Markdown.

**Fuera de alcance:** dibujo libre avanzado, cuentas de usuario y permisos, integraciones con otras herramientas.

## Calendario

- Sprint 1 (hasta el 4 ene 2027): spec y primer prototipo (post-its que se crean, mueven, editan y guardan).
- Sprint 2 (5–15 ene): app instalable, servidor en tiempo real, plantillas, facilitación y MCP.
- Sprint 3 (16–22 ene): pulir, README y vídeo de 3 minutos. Entrega el 22 de enero.

## Backlog

Las tareas viven en Vikunja (proyecto «PizarrÁgil · Backlog»), no en este repo.
