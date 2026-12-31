# Design

## Context

La app publicada no tiene servidor. Todos los cambios pasan ya por `operar` con tres operaciones (`crear`, `cambiar`, `borrar`) sobre un solo objeto, pensadas para viajar por la red. Motivo en `proposal.md`; comportamiento en `specs/`.

## Goals / Non-Goals

**Goals:**

- Que un equipo pueda hacer una retro desde varios dispositivos.
- Caber en el plan gratuito de Cloudflare.
- Sin dependencias nuevas en la app.

**Non-Goals:**

- Edición a la vez dentro del mismo texto, letra a letra.
- Trabajar sin conexión en un tablero compartido.

## Decisions

### 1. Un Durable Object por tablero, con hibernación y SQLite

Cada tablero es una «sala» que recibe los cambios, los guarda y los reparte. Se usa la hibernación de WebSockets: mientras nadie hace nada, la sala no consume tiempo. Cada post-it es una fila, así que un cambio escribe una fila.

*Alternativa:* guardar el tablero entero en cada cambio; con cientos de post-its es más lento y complica superar el límite de tamaño de una fila.

### 2. El enlace es la llave

`https://pizarragil.github.io/pizarragil/#t=<identificador>`. El identificador son 128 bits al azar (la función `crearId` que ya existe). Va detrás de `#`, así que no llega a GitHub al abrir la página; sí al servidor de Cloudflare al conectar.

### 3. Mensajes (acuerdo entre `app/` y `server/`)

| De | Mensaje | Para qué |
| --- | --- | --- |
| App | `hola {v:1, nombre, inicial?}` | Entrar. `inicial` lleva el contenido al compartir por primera vez |
| App | `op {n, op}` | Un cambio, con su número |
| Servidor | `tablero {yo, tablero, personas}` | Estado completo al entrar y al reconectar; `yo` identifica los cambios propios |
| Servidor | `op {de, n, op}` | Cambio aceptado, para todos, también quien lo envió |
| Servidor | `personas {nombres}` | Alguien entra o sale |
| Servidor | `error {motivo, n?}` | Cambio o entrada rechazados |

`op` es la misma `Operacion` de `operaciones.ts`. El servidor importa `formato.ts` y `operaciones.ts` de la app, sin copiarlos.

### 4. Manda el orden del servidor

La app guarda el tablero confirmado por el servidor y, aparte, sus cambios aún sin confirmar; lo que se ve es la suma. Así todo el mundo acaba viendo lo mismo y lo que estás escribiendo no salta hacia atrás. Si dos personas cambian lo mismo a la vez, gana el último que llega.

### 5. Ahorrar mensajes

Mover un post-it ya envía solo al soltar. Escribir cambia el texto con cada tecla: los textos se agrupan y se envían como mucho cada 300 ms.

### 6. Límites

El servidor comprueba todo lo que recibe: forma del mensaje, color, números, 300 caracteres, 500 post-its por tablero, 30 personas, 64 KB por mensaje (256 KB el de compartir por primera vez), ritmo por conexión y que la conexión venga de la app (publicada o en local). Esto frena abusos corrientes; sin cuentas no puede impedirlos todos.

### 7. Plan gratuito

Cifras de la documentación de Cloudflare, consultada el 31 de diciembre de 2026:

| Recurso | Al día | Fuente |
| --- | --- | --- |
| Peticiones a Durable Objects | 100.000; 20 mensajes recibidos cuentan como 1 y los enviados no cuentan | [Precios](https://developers.cloudflare.com/durable-objects/platform/pricing/) |
| Tiempo activo | 13.000 GB-s | ídem |
| Filas escritas / leídas | 100.000 / 5 millones | ídem |
| Almacenado en total | 5 GB | ídem |

Los límites diarios se reinician a las 00:00 UTC; si se superan, las operaciones fallan. Una retro de 10 personas debería gastar una parte muy pequeña. Es una estimación: la confirma la prueba de la #27.

### 8. Licencias de `wrangler`

`wrangler` trae dos piezas fuera de MIT, Apache-2.0, BSD e ISC: `sharp` (LGPL, imágenes) y `@speed-highlight/core` (CC0, colorea páginas de error). Se sustituyen por un paquete vacío propio con `overrides`.

Probado el 31 de diciembre en una carpeta aparte: el árbol queda solo con MIT, Apache-2.0 y BSD; `wrangler dev` atiende dos clientes por WebSocket, guarda en SQLite, y `deploy --dry-run` funciona. No se ha probado el despliegue real ni la página de error.

*Alternativas:* aceptar esas dos como excepción, o usar el panel web de Cloudflare sin herramienta local, que no permite probar en el ordenador.

### 9. Dirección del servidor y despliegue

La app lee la dirección de `VITE_SERVIDOR` (no es secreta). Si no está, no aparece «Compartir» y todo sigue como hoy. El primer despliegue lo hace a mano quien tenga la cuenta, con `wrangler login`. Ninguna clave va al repositorio.

### 10. Pruebas sin dependencias de más

La lógica de la sala (validar, aplicar, límites) se prueba con Vitest. Un guion propio arranca `wrangler dev` y conecta varios clientes.

## Risks / Trade-offs

- [Alguien reenvía el enlace] → Aviso al compartir; borrado en la #34; más adelante, limitar el acceso.
- [Alguien crea muchas salas y agota el cupo del día] → Límites de ritmo y tamaño; no se puede evitar del todo sin cuentas.
- [Una actualización del servidor corta las conexiones] → Reconexión automática.
- [El paquete vacío deja de valer al actualizar `wrangler`] → Versión fija y la prueba automática al actualizar.
- [La red de la empresa bloquea WebSockets] → El tablero local y exportar siguen funcionando.

## Migration Plan

1. Servidor probado en local.
2. Desplegar el servidor.
3. Publicar la app con `VITE_SERVIDOR`. Para volver atrás se quita esa variable y se publica de nuevo.

## Open Questions

- ¿En qué cuenta de Cloudflare se despliega y quién lo hace?
- ¿Quién construye esta tarea y quién sigue con la app?
