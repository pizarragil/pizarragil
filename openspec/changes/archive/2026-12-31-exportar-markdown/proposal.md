# Proposal

Tarea #18 de Vikunja, Sprint 1.

## Why

Al terminar una retro, lo escrito en los post-its tiene que llegar al acta, a un chat o a una IA. Hoy habría que copiarlos uno a uno: «Como facilitador, quiero sacar el tablero en texto para compartir las conclusiones sin volver a escribirlas».

## What Changes

- Botón nuevo «Exportar», arriba a la derecha, que abre un panel pequeño con dos opciones: «Copiar» y «Descargar».
- El resultado es un texto en Markdown con el nombre del tablero, la fecha y el contenido de los post-its.
- Si los post-its están colocados en columnas, el texto respeta esas columnas: el de arriba hace de título y los de debajo son su lista. Así una retro sale ya ordenada en Empezar, Parar y Continuar.
- Si están sueltos, salen en una sola lista.

**Ejemplo:**

```markdown
# Mi tablero

Exportado de PizarrÁgil el 30 de diciembre de 2026.

## Empezar

- Hacer demos cada viernes

## Parar

- Reuniones sin agenda

## Continuar

- Las retros cortas
```

**Fuera de este cambio:**

- Imagen, PDF y archivo que se pueda volver a importar (tarea #31).
- Colores, posiciones, autor y votos en el texto.
- Exportar solo una parte del tablero.

## Capabilities

### New Capabilities

- `exportar-markdown`: sacar el contenido del tablero como texto en Markdown.

### Modified Capabilities

Ninguna.

## Impact

- **Código:** carpeta nueva `app/src/exportar/` y dos líneas en `App.tsx`.
- **Sin** servidor, dependencias nuevas ni cambios en el formato del tablero.
- **A la vez que la plantilla de retro (#40):** no dependen una de la otra. El reparto de archivos está en `design.md`.
- **Guía visual:** reserva arriba a la derecha para las personas conectadas y Compartir. Cuando lleguen en el Sprint 2, Exportar compartirá sitio con ellas.
