# Proposal

Tarea #40 de Vikunja: la versión simple de la plantilla de retro. La plantilla completa, con zonas, queda para la tarea #15.

## Why

Para hacer una retro, quien facilita tiene que preparar el tablero a mano. Con una plantilla puede empezar en dos pulsaciones: «Como facilitador, quiero cargar una plantilla simple de retro para empezar sin preparar el tablero».

## What Changes

- La barra de herramientas tiene un botón nuevo, «Plantillas», que ofrece una: «Start/Stop/Continue».
- Al elegirla aparecen tres post-its de título, en tres columnas: «Empezar», «Parar» y «Continuar».
- Si el tablero ya tiene post-its, la plantilla se coloca a la derecha de todos, sin borrar, mover ni tapar ninguno.
- La vista se desplaza para que las tres columnas se vean enteras.
- Los títulos son post-its normales: se editan, mueven, borran y guardan como los demás.

**Fuera de este cambio:**

- Otras plantillas (tarea #32) y plantillas propias.
- La plantilla completa con zonas (tarea #15), textos sueltos y títulos con un aspecto especial.
- Deshacer la plantilla de una vez: los títulos se borran uno a uno.

## Capabilities

### New Capabilities

- `plantillas`: elegir una plantilla y cargarla en el tablero.

### Modified Capabilities

Ninguna.

## Impact

- **Código:** solo `app/`.
- **Sin** servidor, dependencias nuevas ni cambios en el formato del tablero.
- **Depende de:** el prototipo (#11, pull request #3), todavía sin unir. Esta rama sale de la suya, así que #3 tiene que unirse antes.
- **Guía visual:** dice que en el móvil «Plantillas» va dentro de «Más». Como «Más» todavía no existe, aquí el botón se ve directamente en la barra.
