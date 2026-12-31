# Design

## Context

La app está en `main` con el prototipo. A la vez, David construye la plantilla de retro (#40), que cambia `Lienzo.tsx`, `estilos.css` y la barra de abajo. Motivo en `proposal.md`; comportamiento en `specs/exportar-markdown/spec.md`.

## Goals / Non-Goals

**Goals:**

- Que una retro hecha en columnas salga ordenada sin que nadie haga nada especial.
- No coincidir en ningún archivo de código con la tarea #40.

**Non-Goals:**

- Adivinar grupos en tableros desordenados. Con las zonas (tarea #15) se sabrá qué va con qué.

## Decisions

### 1. Reparto para no pisarnos

| Quién | Archivos |
| --- | --- |
| #18 Exportar | `app/src/exportar/` (nueva, con sus propios estilos) y `App.tsx` |
| #40 Plantilla | `Lienzo.tsx`, `estilos.css`, `Iconos.tsx` y su función de plantillas |
| Las dos | `app/README.md`: exportar añade una sección propia y no toca las demás |

Ninguna cambia `src/tablero/` ni `package.json`. Si alguna lo necesita, se avisa antes. La primera que se una a `main` no espera a la otra; la segunda se pone al día antes de unirse.

*Alternativa:* poner «Exportar» en la barra de abajo; obligaría a los dos a cambiar las mismas líneas y no cabe bien en el móvil.

### 2. Cómo se decide qué es una columna

1. Se descartan los post-its sin texto.
2. Se recorren de arriba abajo. Cada uno entra en la columna cuyo primer post-it esté más cerca en horizontal, si sus centros se separan 96 unidades o menos; si no, empieza otra. Es la mitad de la distancia entre columnas de la plantilla (192).
3. Las columnas salen de izquierda a derecha, y dentro de cada una, de arriba abajo.
4. Si alguna columna tiene dos post-its o más, el primero de cada columna es su título. Si no, todo va en una sola lista, por filas: de arriba abajo y de izquierda a derecha.

*Alternativas:* usar «Columna 1, Columna 2», más neutro pero inútil para un acta; agrupar por color, que obligaría a usar los colores de una forma concreta.

### 3. El texto se respeta

Los signos que Markdown interpreta (`*`, `_`, `#`, `<`…) se protegen para que se lea lo mismo que en el post-it. Los saltos de línea se conservan en las listas y se convierten en espacios en los títulos.

### 4. Copiar y descargar

- **Copiar** usa el portapapeles del navegador, que solo funciona en páginas seguras: sí en la app publicada, no al probar por la wifi de casa. Si falla, se dice y queda «Descargar».
- **Descargar** crea el archivo en el propio dispositivo, con un nombre como `mi-tablero-2026-12-30.md`.

Ninguna de las dos envía nada a un servidor.

### 5. Funciones aparte de la pantalla

Convertir el tablero en texto es una función que recibe el tablero y la fecha y devuelve el Markdown. Se prueba sola, y servirá también para el servidor MCP (#19).

## Risks / Trade-offs

- [Dos post-its uno al lado del otro bajo un mismo título pueden acabar en la columna vecina] → Es el límite de no tener zonas; se explica en el README y se resuelve con la #15.
- [En un tablero libre con dos post-its alineados por casualidad, uno saldrá como título] → No se pierde texto, solo cambia el orden; se corrige a mano.
- [Con post-its rectangulares y de otro tamaño (#39 y #38), 96 unidades puede no valer] → Queda en un solo sitio, fácil de ajustar.
- [Algunos móviles abren el archivo en vez de guardarlo] → «Copiar» es la primera opción; se prueba en iPhone y Android.
