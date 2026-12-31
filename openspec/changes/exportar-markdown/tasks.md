# Tasks

## 1. Convertir el tablero en texto

- [x] 1.1 Crear en `app/src/exportar/` la función que ordena los post-its en columnas o en una lista; verificar con pruebas automáticas columnas, columna solo con título, post-its sueltos, vacíos y que no se pierde ni se repite ninguno
- [x] 1.2 Crear la función que escribe el Markdown y el nombre del archivo; verificar con pruebas automáticas signos especiales, varias líneas, emojis, acentos y tablero sin texto

## 2. El botón

- [x] 2.1 Añadir «Exportar» arriba a la derecha con sus dos opciones y estilos propios; verificar en el navegador con ratón y solo con teclado, y con el tablero vacío
- [x] 2.2 Copiar y descargar, con sus avisos; verificar pegando en otra aplicación, abriendo el archivo y con el portapapeles bloqueado
- [x] 2.3 Verificar a 320, 360, 768 y 1440 px que nada se tapa, tampoco los avisos, y que los botones miden al menos 44 px
- [x] 2.4 Añadir una sección propia en `app/README.md`; verificar que explica cómo se forman las columnas y su límite

## 3. Comprobación final

- [x] 3.1 Ejecutar `test`, `tipos` y `build` sin errores, y confirmar que no cambian `package.json`, `src/tablero/`, `Lienzo.tsx` ni `estilos.css`
- [ ] 3.2 Si la plantilla (#40) ya está en `main`, poner la rama al día y verificar que una retro hecha con ella sale en sus tres columnas
- [ ] 3.3 El equipo prueba en ordenador, iPhone y Android: copiar, pegar y descargar; verificar que el resultado queda anotado en el pull request

## Workflow follow-up

- La otra persona del equipo prueba la app y da el OK en el pull request.
- Archivar el cambio en la misma rama antes de unirla a `main`.
