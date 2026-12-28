# Proposal

Tarea #11 de Vikunja, Sprint 1 (4 de enero de 2027). Cubre también lo que la spec (#10) necesita para este sprint.

## Why

Todavía no existe la pizarra, que es la base de todo lo demás. Necesitamos una primera versión para una sola persona que confirme cuanto antes que se usa con comodidad en ordenador y en móvil, uno de nuestros dos riesgos principales.

## What Changes

- Se crea la app web en `app/`, con un tablero en blanco que ocupa toda la pantalla.
- La persona puede moverse por el tablero y acercarse o alejarse, con ratón, panel táctil o dedos.
- La persona puede crear, escribir, mover, cambiar de color y borrar post-its.
- El tablero se guarda solo en el dispositivo y sigue ahí al volver a abrir la app.
- Se define cómo se guarda un tablero. Es un acuerdo compartido: el servidor del Sprint 2 partirá de él.
- El aspecto sigue `docs/guia-visual.md`. Solo se muestran las herramientas que ya funcionan.

**Fuera de este cambio:**

- Compartir, tiempo real y varias personas; instalar la app; plantillas, votos y temporizador (Sprint 2).
- Textos sueltos, zonas, duplicar, y deshacer y rehacer completos (Sprint 2). Aquí solo se puede recuperar el último post-it borrado.
- Varios tableros o cambiar el nombre del tablero.
- Publicar la app en GitHub Pages: es la tarea #36, que puede empezar en cuanto esté hecho el primer grupo de pasos.

## Capabilities

### New Capabilities

- `lienzo`: superficie del tablero, cómo se recorre y cómo se acerca o aleja en ordenador y móvil.
- `post-its`: crear, escribir, mover, cambiar de color, borrar y recuperar post-its.
- `guardado-tablero`: conservar el tablero entre visitas y avisar cuando no se puede guardar o leer.

### Modified Capabilities

Ninguna.

## Impact

- **Código:** carpeta nueva `app/`. No cambia nada en `bot/`.
- **Dependencias nuevas, por aprobar:** React y React DOM para la app; Vite, su complemento de React, TypeScript, Vitest y los tipos de React para desarrollar. Las licencias están en `design.md`.
- **Datos:** se guardan solo en el navegador de cada persona. No sale nada del dispositivo.
- **Depende de:** la guía visual (`docs/guia-visual.md`), que está en otro pull request.
