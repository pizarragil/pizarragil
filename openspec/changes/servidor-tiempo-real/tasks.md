# Tasks

## 1. El servidor

- [ ] 1.1 Crear `server/` con `wrangler` y los dos `overrides`; verificar que arranca en local y que el árbol de dependencias solo tiene MIT, Apache-2.0, BSD e ISC
- [ ] 1.2 Escribir la lógica de la sala (validar, aplicar, límites); verificar con pruebas automáticas cada límite y mensaje mal formado
- [ ] 1.3 Crear el Durable Object con WebSockets, SQLite e hibernación; verificar con un guion de varios clientes que se reparten los cambios y se conservan al reiniciar

## 2. La app

- [ ] 2.1 Sincronizar el tablero (confirmado y pendiente) y reconectar; verificar con pruebas automáticas cambios cruzados y cortes
- [ ] 2.2 Añadir «Compartir», el aviso, el nombre y la lista de personas; verificar en dos navegadores y a 360 px
- [ ] 2.3 Mostrar «Reconectando…» y bloquear la edición; verificar parando el servidor
- [ ] 2.4 Verificar que sin compartir no hay ninguna petición de red y que el tablero local no cambia al entrar en otro

## 3. Publicar y comprobar

- [ ] 3.1 Documentar en `server/README.md` cómo arrancar y desplegar; verificar siguiendo el texto
- [ ] 3.2 Desplegar el servidor y publicar la app con su dirección; verificar entre un ordenador y un móvil
- [ ] 3.3 Ejecutar `test`, `tipos` y `build` en `app/` y `server/` sin errores
- [ ] 3.4 El equipo prueba con dos personas en sus dispositivos; verificar que queda anotado en el pull request

## Workflow follow-up

- La otra persona del equipo da el OK en el pull request.
- Archivar el cambio en la misma rama antes de unirla a `main`.
