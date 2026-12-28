# Tasks

## 1. Preparar la app

- [x] 1.1 Crear `app/` con React, TypeScript, Vite y Vitest, y las órdenes `dev`, `build`, `test` y `tipos`; verificar que las cuatro terminan sin errores y que se ve una página con el fondo de la guía visual
- [x] 1.2 Revisar las licencias de todas las dependencias instaladas, también las indirectas; verificar que la lista queda en `app/README.md` y que cualquiera fuera de MIT, Apache-2.0, BSD o ISC se consulta antes de seguir
- [x] 1.3 Escribir en `app/README.md` cómo arrancar la app y cómo abrirla desde un móvil en la misma red; verificar que siguiendo los pasos se abre en un móvil

## 2. Datos y guardado

- [x] 2.1 Crear el formato del tablero y las operaciones `crear`, `cambiar` y `borrar`; verificar con pruebas automáticas, incluidos el orden, el límite de 300 caracteres y recuperar un post-it borrado
- [x] 2.2 Guardar y leer el tablero en el dispositivo, también al ocultar o cerrar la página; verificar con pruebas automáticas que se recupera igual y que se guarda antes de un segundo
- [x] 2.3 Tratar los fallos: sin espacio, guardado bloqueado, datos dañados y versión más nueva; verificar con pruebas automáticas que nunca se sobrescribe un tablero que no se puede leer

## 3. Lienzo

- [x] 3.1 Mostrar el tablero a pantalla completa con la cuadrícula y recorrerlo con ratón, rueda y un dedo; verificar en el navegador y con pruebas de los cálculos de posición
- [x] 3.2 Acercar y alejar con pellizco, con Ctrl y rueda y con botones, entre 25 % y 300 %; verificar con pruebas que el punto de referencia no se mueve
- [x] 3.3 Añadir «Ver todo»; verificar con pruebas los casos de tablero vacío, un post-it y post-its muy separados

## 4. Post-its

- [x] 4.1 Mostrar los post-its con los colores y sombras de la guía, y seleccionarlos con pulsación o tabulador; verificar comparándolos con la guía visual
- [x] 4.2 Crear con la herramienta «Post-it» y con doble clic o doble toque, y mostrar la indicación inicial; verificar en ordenador y en la vista de móvil
- [x] 4.3 Escribir y cambiar el texto, con letra que se ajusta y límite de 300 caracteres; verificar con texto largo, saltos de línea, emojis y código pegado, que debe verse como texto
- [x] 4.4 Mover con ratón, dedo y flechas del teclado; verificar al 25 %, 100 % y 300 %, y que un segundo dedo cancela el arrastre y empieza el pellizco
- [x] 4.5 Cambiar el color y borrar, con el aviso «Recuperar»; verificar también solo con el teclado y que al escribir no se borra el post-it

## 5. Pantalla completa

- [x] 5.1 Montar las barras de la guía visual solo con lo que funciona: logo, Mover, Post-it, zoom y «Ver todo»; verificar a 360, 768 y 1440 px de ancho que nada se tapa y que los botones táctiles miden al menos 44 px
- [x] 5.2 Mostrar los avisos de guardado; verificar bloqueando el guardado en el navegador y comprobando que desaparecen al recuperarse
- [x] 5.3 Completar `app/README.md` con qué hace el prototipo y sus límites; verificar que menciona dónde se guardan los datos y el caso de Safari

## 6. Comprobación final

- [x] 6.1 Recorrer todos los escenarios de las specs en Chrome, Edge o Firefox de ordenador; verificar que queda una lista con el resultado de cada uno en el pull request
- [ ] 6.2 El equipo prueba en un iPhone y un Android de verdad: crear, escribir, mover, pellizcar, girar el móvil, cerrar y volver a abrir; verificar que el resultado queda anotado en el pull request
- [ ] 6.3 Medir el arrastre y el pellizco con 100 post-its; verificar que en un móvil real se mueven sin saltos y anotar la medida

## Workflow follow-up

- La otra persona del equipo prueba la app y da el OK en el pull request.
- Archivar el cambio en la misma rama antes de unirla a `main`.
