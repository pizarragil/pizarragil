# La pizarra de PizarrÁgil

Prototipo del Sprint 1: un tablero para una sola persona, en ordenador y en móvil.

## Qué hace

- Crear post-its con la herramienta «Post-it» o con doble clic o doble toque.
- Escribir (hasta 300 caracteres), mover, cambiar de color, borrar y recuperar el último borrado.
- Recorrer el tablero, acercar y alejar entre el 25 % y el 300 %, y «Ver todo».
- Cargar la plantilla de retro Start/Stop/Continue.
- Guardar solo, en el propio dispositivo.
- Compartir el tablero con un enlace y trabajar a la vez, si hay un servidor configurado (`server/`).

| Con el teclado | Qué hace |
| --- | --- |
| Tabulador | Pasa de un post-it a otro |
| Intro | Escribe en el post-it seleccionado |
| Esc | Termina de escribir |
| Flechas | Mueven el post-it seleccionado |
| Supr o Retroceso | Borra el post-it seleccionado |

## Plantilla de retro

Pulsa «Plantillas», en la barra de abajo, y elige «Start/Stop/Continue». Aparecen tres títulos en columnas (Empezar, Parar y Continuar) para escribir las ideas debajo.

- Si el tablero ya tiene post-its, las columnas se ponen a la derecha de todos, sin tocarlos.
- Los títulos son post-its normales. Si la cargas sin querer, se borran uno a uno.

## Límites de esta versión

- **Tu tablero está solo en ese navegador y ese dispositivo** mientras no lo compartas. Si se borran los datos del navegador, se pierde.
- **Safari puede borrar los datos** de una web que no se usa durante unos 7 días.
- Con el tablero abierto en dos pestañas, se queda lo de la última que guarda.
## Compartir

Pulsa «Compartir», arriba a la derecha, escribe tu nombre y «Crear enlace». El tablero compartido es una copia: el tuyo se queda como estaba.

- **Cualquiera con el enlace puede ver y cambiar el tablero.** No escribas datos personales ni sensibles.
- Si se corta la conexión aparece «Reconectando…» y no se puede editar hasta que vuelve.
- Si dos personas cambian lo mismo a la vez, queda lo último.
- «Volver a mi tablero» está dentro del mismo botón.
- Para entrar desde un móvil, abre ese botón y apunta con la cámara al código QR.
- «Enviar por email» abre tu programa de correo con la invitación y el enlace; tú eliges a quién.

## Cómo arrancarla

Hace falta [Node.js](https://nodejs.org) 22 o superior. Desde la carpeta `app/`:

```
npm install
npm run dev
```

Se abre en http://localhost:5173.

### Abrirla en un móvil

1. Conecta el móvil a la misma wifi que el ordenador.
2. En `app/`, ejecuta `npm run movil`.
3. Escribe en el navegador del móvil la dirección que aparece junto a «Network», por ejemplo `http://192.168.1.20:5173`.

Si no carga, seguramente el cortafuegos de Windows ha bloqueado Node.js: hay que permitirlo en redes privadas.

### Otras órdenes

| Orden | Para qué |
| --- | --- |
| `npm test` | Pasa las pruebas automáticas |
| `npm run tipos` | Busca errores en el código sin ejecutarlo |
| `npm run build` | Prepara en `dist/` la versión para publicar |

## Exportar a Markdown

Pulsa «Exportar», arriba a la derecha. «Copiar» deja el texto listo para pegar en un chat o un acta; «Descargar» guarda un archivo `.md`.

- Si hay post-its colocados unos debajo de otros, cada columna sale aparte: el de arriba es el título y los demás, su lista.
- Si están todos sueltos, salen en una sola lista.
- Los post-its sin texto no salen.
- **Límite:** dos post-its uno al lado del otro bajo el mismo título pueden acabar en la columna vecina. Colócalos en vertical.
- «Copiar» solo funciona en la app publicada o en el propio ordenador, no al probarla desde el móvil por la wifi.

## Cómo está organizada

| Carpeta | Qué hay |
| --- | --- |
| `src/tablero/` | Formato del tablero y las operaciones crear, cambiar y borrar |
| `src/guardado/` | Leer y guardar en el dispositivo |
| `src/exportar/` | Convertir el tablero en texto, copiarlo y descargarlo |
| `src/compartir/` | Enlace, conexión con el servidor y sincronización |
| `src/lienzo/` | Lo que se ve: tablero, post-its, gestos y zoom |

## Licencias

El código es MIT. Revisadas el 28 de diciembre de 2026 todas las dependencias, también las indirectas y las de otros sistemas operativos (`package-lock.json`):

| Licencia | Paquetes |
| --- | --- |
| MIT | `@esbuild/aix-ppc64`, `@esbuild/android-arm`, `@esbuild/android-arm64`, `@esbuild/android-x64`, `@esbuild/darwin-arm64`, `@esbuild/darwin-x64`, `@esbuild/freebsd-arm64`, `@esbuild/freebsd-x64`, `@esbuild/linux-arm`, `@esbuild/linux-arm64`, `@esbuild/linux-ia32`, `@esbuild/linux-loong64`, `@esbuild/linux-mips64el`, `@esbuild/linux-ppc64`, `@esbuild/linux-riscv64`, `@esbuild/linux-s390x`, `@esbuild/linux-x64`, `@esbuild/netbsd-arm64`, `@esbuild/netbsd-x64`, `@esbuild/openbsd-arm64`, `@esbuild/openbsd-x64`, `@esbuild/openharmony-arm64`, `@esbuild/sunos-x64`, `@esbuild/win32-arm64`, `@esbuild/win32-ia32`, `@esbuild/win32-x64`, `@jridgewell/resolve-uri`, `@jridgewell/sourcemap-codec`, `@jridgewell/trace-mapping`, `@rollup/rollup-android-arm-eabi`, `@rollup/rollup-android-arm64`, `@rollup/rollup-android-x64`, `@rollup/rollup-darwin-arm64`, `@rollup/rollup-darwin-x64`, `@rollup/rollup-freebsd-arm64`, `@rollup/rollup-freebsd-x64`, `@rollup/rollup-linux-arm-gnueabihf`, `@rollup/rollup-linux-arm-musleabihf`, `@rollup/rollup-linux-arm64-gnu`, `@rollup/rollup-linux-arm64-musl`, `@rollup/rollup-linux-loong64-gnu`, `@rollup/rollup-linux-loong64-musl`, `@rollup/rollup-linux-ppc64-gnu`, `@rollup/rollup-linux-ppc64-musl`, `@rollup/rollup-linux-riscv64-gnu`, `@rollup/rollup-linux-riscv64-musl`, `@rollup/rollup-linux-s390x-gnu`, `@rollup/rollup-linux-x64-gnu`, `@rollup/rollup-linux-x64-musl`, `@rollup/rollup-openbsd-x64`, `@rollup/rollup-openharmony-arm64`, `@rollup/rollup-win32-arm64-msvc`, `@rollup/rollup-win32-ia32-msvc`, `@rollup/rollup-win32-x64-gnu`, `@rollup/rollup-win32-x64-msvc`, `@types/chai`, `@types/deep-eql`, `@types/estree`, `@types/react`, `@types/react-dom`, `@vitest/mocker`, `@vitest/spy`, `assertion-error`, `chai`, `csstype`, `es-module-lexer`, `esbuild`, `estree-walker`, `fdir`, `fsevents`, `magic-string`, `nanoid`, `obug`, `picomatch`, `postcss`, `react`, `react-dom`, `rollup`, `scheduler`, `std-env`, `tinybench`, `tinyexec`, `tinyglobby`, `vite`, `vitest`, `why-is-node-running` |
| Apache-2.0 | `@typescript/typescript-aix-ppc64`, `@typescript/typescript-android-arm64`, `@typescript/typescript-darwin-arm64`, `@typescript/typescript-darwin-x64`, `@typescript/typescript-freebsd-arm64`, `@typescript/typescript-freebsd-x64`, `@typescript/typescript-linux-arm`, `@typescript/typescript-linux-arm64`, `@typescript/typescript-linux-loong64`, `@typescript/typescript-linux-mips64el`, `@typescript/typescript-linux-ppc64`, `@typescript/typescript-linux-riscv64`, `@typescript/typescript-linux-s390x`, `@typescript/typescript-linux-x64`, `@typescript/typescript-netbsd-arm64`, `@typescript/typescript-netbsd-x64`, `@typescript/typescript-openbsd-arm64`, `@typescript/typescript-openbsd-x64`, `@typescript/typescript-sunos-x64`, `@typescript/typescript-win32-arm64`, `@typescript/typescript-win32-x64`, `expect-type`, `typescript` |
| ISC | `picocolors` |
| BSD-3-Clause | `source-map-js` |

`qrcode-generator` 2.0.4 (MIT, sin más dependencias, añadida el 31 de diciembre de 2026) dibuja el código QR; su aviso está en `public/licencias/` y se publica con la app.

La letra Figtree tiene licencia OFL 1.1, aceptada por el equipo; su texto está en `public/fuentes/LICENCIA-Figtree.txt` y se publica con la app.

**Vite se queda en la versión 7** y sin el complemento de React: Vite 8 trae `lightningcss`, con licencia MPL-2.0, que no está en nuestra lista.
