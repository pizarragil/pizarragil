# Design

## Context

No hay código de la app: `app/` se crea desde cero. En el repo solo existe `bot/`, independiente. Motivo y alcance en `proposal.md`; comportamiento en `specs/`.

Lo que condiciona el diseño:

- El Sprint 2 añade tiempo real, así que los datos deben poder sincronizarse sin rehacerlos.
- El móvil es uno de los dos riesgos principales: se diseña para el dedo desde el principio.
- El equipo no programa: pocas piezas, conocidas, y pasos que se puedan probar en el navegador.
- Solo se admiten licencias compatibles con MIT.

## Goals / Non-Goals

**Goals:**

- Separar los datos del tablero, el guardado y lo que se ve, para poder cambiar el guardado local por el servidor.
- Acordar el formato del tablero antes de que `app/` y `server/` avancen en paralelo.
- Que arrastrar y pellizcar vaya fluido con 100 post-its en un móvil normal.

**Non-Goals:**

- Resolver ya los conflictos entre varias personas.
- Funcionar bien con miles de objetos.
- Abrir el mismo tablero en dos pestañas a la vez.

## Decisions

### 1. React con TypeScript y Vite

React dibuja la pantalla. TypeScript y Vite ya son el stack del `CLAUDE.md`. En el Sprint 2 llegan paneles, votos, temporizador y participantes, y React ordena bien todo eso. Además, es muy conocido por las IA que escriben el código.

*Alternativas:* sin librería, más ligero ahora pero más difícil de mantener con dos personas en paralelo; Preact o Svelte, válidas, pero con menos ejemplos y sin una ventaja que notemos.

| Dependencia | Para qué | Licencia |
| --- | --- | --- |
| `react`, `react-dom` | La app | MIT |
| `vite` 7 | Desarrollar y compilar | MIT |
| `typescript` | Detectar errores antes de ejecutar | Apache-2.0 |
| `vitest` | Pruebas automáticas | MIT |
| `@types/react`, `@types/react-dom` | Tipos de React | MIT |

Vite se queda en la versión 7 y sin su complemento de React. La 8 trae `lightningcss`, con licencia MPL-2.0, y el complemento para la 7 trae `caniuse-lite`, con CC-BY-4.0: ninguna está en nuestra lista. Vite ya sabe compilar React solo; únicamente se pierde el refresco sin recargar mientras se desarrolla.

### 2. Post-its como elementos normales de la página

Cada post-it es un elemento HTML dentro de una capa que se desplaza y se escala entera. Así el texto se escribe de forma natural, funciona el teclado del móvil y los lectores de pantalla pueden leerlo.

*Alternativas:* dibujar en un `<canvas>`, más rápido con miles de objetos, pero obliga a reconstruir la escritura y la accesibilidad; una librería de pizarra, descartada por licencias y por no poder dar forma propia a la facilitación.

### 3. Formato del tablero (acuerdo compartido)

```json
{
  "version": 1,
  "id": "k3f9…",
  "nombre": "Mi tablero",
  "objetos": {
    "p7x2…": {
      "id": "p7x2…",
      "tipo": "postit",
      "x": 120,
      "y": -40,
      "orden": 3,
      "color": "amarillo",
      "texto": "Probar en el móvil"
    }
  }
}
```

- `objetos` va por identificador, no en una lista: dos personas podrán cambiar post-its distintos sin chocar.
- `tipo` permite añadir zonas, textos o rombos sin cambiar lo anterior.
- `x` e `y` son el centro del objeto, en unidades del tablero, sin depender del zoom ni de la pantalla.
- `color` guarda el nombre y no el código, para poder ajustar la paleta: `amarillo`, `naranja`, `rosa`, `morado`, `azul`, `turquesa`, `verde` y `gris`.
- `orden` dice cuál va encima. Si hay empate, decide el identificador.
- La vista (posición y zoom) no forma parte del tablero: es de cada persona.
- Autor y votos se añadirán en el Sprint 2 como datos nuevos.

### 4. Todos los cambios pasan por tres operaciones

`crear`, `cambiar` y `borrar`, cada una sobre un solo objeto. La pantalla nunca modifica el tablero directamente. En el Sprint 2 se enviarán esas mismas operaciones al servidor. Recuperar un post-it borrado es volver a crearlo con sus mismos datos.

*Alternativa:* guardar y enviar el tablero entero en cada cambio; más simple, pero en tiempo real una persona borraría lo de otra.

Al arrastrar se mueve solo el elemento en pantalla, y la operación `cambiar` se registra al soltar. En el Sprint 2 se decidirá con qué frecuencia se envían las posiciones intermedias.

### 5. Guardado en `localStorage`

Es inmediato, también al cerrar la pestaña, y basta para un tablero de solo texto. Se guarda 300 ms después del último cambio, sin pasar nunca de un segundo, y siempre al ocultar o cerrar la página. Queda detrás de una pieza propia con dos acciones, leer y guardar, para poder sustituirla.

*Alternativa:* IndexedDB, con más espacio, pero más complejo y menos fiable al cerrar. Se valorará cuando haya imágenes.

### 6. Gestos con eventos de puntero

Un único sistema, los *pointer events*, trata ratón, dedo y lápiz. Un movimiento de menos de 5 px cuenta como pulsación. Si aparece un segundo dedo mientras se arrastra un post-it, el arrastre se cancela, el post-it vuelve a su sitio y empieza el pellizco. El navegador no hace sus propios gestos sobre el tablero.

### 7. Identificadores sin funciones restringidas

Se generan con `crypto.getRandomValues`. `crypto.randomUUID` solo funciona en páginas seguras y fallaría al probar en el móvil por la red de casa.

### 8. Figtree incluida en la app

David la aceptó el 28 de diciembre de 2026. Los archivos de la letra van en `app/public/fuentes/`, junto al texto de su licencia (OFL 1.1), y no se piden a Google. `Segoe UI` y la letra del sistema quedan como alternativa.

## Risks / Trade-offs

- [El teclado del móvil tapa el post-it, sobre todo en iPhone] → Se desplaza la vista según la zona visible real; se prueba en un iPhone de verdad antes de dar el paso por terminado.
- [Safari puede borrar los datos de una web tras unos 7 días sin usarla] → Aceptable en un prototipo, y se explica en el README de la app. Con el servidor del Sprint 2 deja de depender del dispositivo.
- [Con dos pestañas abiertas gana la última que guarda] → Se documenta como límite; lo resuelve el tiempo real.
- [Alguna herramienta de desarrollo puede traer por debajo piezas con licencias fuera de nuestra lista] → Se revisan todas al instalar. Si aparece alguna, se para y se decide entre los dos.
- [React añade peso] → Asumible para una app que se instala; se mide al compilar.
- [El formato puede quedarse corto] → Lleva `version`, para poder convertir tableros antiguos.
