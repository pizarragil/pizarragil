# Mapa de historias: PizarrÁgil

**Estado:** revisado por Alex el 28 de diciembre, pendiente de acordar con David.

**Segmento:** personas que facilitan sesiones con equipos ágiles, presenciales o en remoto.
**Persona:** Nora, facilitadora. Lleva varias retros y talleres al mes y a veces levanta procesos con los equipos. Quiere llegar con la pizarra lista y que todo el mundo participe sin trabas, también desde el móvil. `[SUPOSICIÓN: perfil basado en la inception, sin entrevistas]`
**Narrativa:** «Llevar una sesión con mi equipo, desde prepararla hasta salir con un resultado que podamos usar».

## El mapa

De izquierda a derecha, la sesión en orden. De arriba abajo, cuándo se construye cada cosa.

| | 1. Preparar la sesión | 2. Reunir al equipo | 3. Trabajar en la pizarra | 4. Dirigir la dinámica | 5. Llevarse el resultado |
| --- | --- | --- | --- | --- | --- |
| **Pasos** | Crear tablero · Elegir dinámica · Ajustarla | Compartir enlace · Entrar · Identificarse | Escribir ideas · Moverlas y agruparlas · Relacionarlas | Marcar el tiempo · Votar · Centrar la atención | Resumir · Exportar · Guardar o borrar |
| **Sprint 1** (4 ene) Prototipo | Tablero en blanco | Abrir la app en ordenador y móvil desde una dirección web | Crear, mover, editar y borrar post-its · Color · Moverse y hacer zoom, también con el dedo | — | El tablero se guarda en el dispositivo |
| **Sprint 2** (15 ene) Retro real | Plantilla de retro Start/Stop/Continue · Duplicar tablero · Aviso sobre datos personales | Compartir por enlace · Entrar solo con un nombre · Tiempo real · Reconexión automática · App instalable | Zonas y textos · Deshacer | Temporizador · Votación por puntos | El tablero se guarda en el servidor · Exportar a Markdown · Borrar tablero |
| **Sprint 3** (22 ene) Entrega | Resto de plantillas: 4L, Velero, story map, lean coffee, mapa de empatía y ROAM | Arreglos de la retro real | — | Modo anónimo | Conectar tu IA (MCP): leer, resumir, agrupar y añadir post-its · Exportar a imagen y PDF · Exportar el tablero a un archivo que se pueda importar más adelante |
| **Si sobra hueco** | — | — | **Procesos:** post-it con forma de rombo y flechas | Seguir al facilitador | Borrado automático |
| **Después** | Plantillas propias · Importar un tablero exportado · Importar textos de Miro | Limitar el acceso al tablero | Imágenes | — | Historial de versiones |

## Qué demuestra cada iteración

- **Sprint 1:** una persona puede usar la pizarra con comodidad en ordenador, iPhone y Android. Aún no hay sesión en equipo.
- **Sprint 2:** Nora puede llevar una retro completa de principio a fin. Es la primera versión útil de verdad y se prueba con un equipo real.
- **Sprint 3:** cada persona puede conectar su IA al tablero, hay plantillas para todas las dinámicas previstas y el resultado se puede exportar a imagen, PDF o archivo. Incluye correcciones, README, vídeo y entrega.

**Regla de recorte:** los fallos de la retro real van antes que cualquier función nueva del Sprint 3.

## Decisiones tomadas

- **Orden del Sprint 3:** arreglos de la retro real, MCP, modo anónimo, plantillas y exportar.
- **Procesos es lo primero que cae.** Solo se hace si sobra hueco, y en su versión mínima: un post-it con forma de rombo y flechas. Los carriles se pueden montar con zonas.
- **Las plantillas y el modo anónimo no caen.**
- **Exportar a un archivo** deja preparado el poder importar tableros más adelante. Importarlos no entra en la entrega.
- **El servidor de tiempo real se empieza el primer día del Sprint 2**, porque de él depende la retro real.
- **Límites de Cloudflare:** los confirma David, junto con la prueba de participantes simulados (tarea #27).
- **Reconexión, al estilo de Miro:** si se pierde la conexión, la app lo detecta, se reconecta sola y vuelve a cargar el tablero al día.
  - Se usa la misma conexión WebSocket del tiempo real, con una comprobación pequeña cada cierto tiempo. No hacen falta cookies.
  - Propuesta: mientras no hay conexión se ve «Reconectando…» y no se puede editar, para no perder cambios.
  - Propuesta: se recarga el contenido del tablero, no la página entera, para no perder el texto que se estaba escribiendo.

## Cambios respecto al backlog de Vikunja

| Tarea | Propuesta |
| --- | --- |
| #13 App instalable y publicada | Publicarla ya en el Sprint 1, para poder probar en móviles; hacerla instalable en el Sprint 2 |
| #15 Plantillas | Repartir: Start/Stop/Continue en el Sprint 2 y el resto en el Sprint 3 |
| #17 Modo anónimo y seguir al facilitador | Separar: modo anónimo al Sprint 3, seguir al facilitador si sobra hueco |
| #18 Exportar | Separar: Markdown en el Sprint 2; imagen, PDF y archivo en el Sprint 3 |
| #19 Servidor MCP | Pasa del Sprint 2 al Sprint 3, como primera función nueva |
| #27 Límites de Cloudflare y prueba con participantes simulados | Ya creada, en el Sprint 2 y asignada a David |
| Nuevas, sin crear todavía | Duplicar tablero, reconexión, aviso y borrado de tableros, y procesos (si sobra hueco) |

## Lo que hay que vigilar

- **El Sprint 3 va justo:** correcciones, MCP, modo anónimo, plantillas, exportar, README, vídeo y entrega en 7 días. Lo que se pueda adelantar al Sprint 2, mejor. Sin procesos, falta decidir qué sería lo siguiente en caer.
- **No prometer procesos antes de tenerlos:** el propósito y el pitch los mencionan. Si al final no entran, hay que quitarlos del README, el vídeo y el post de entrega.
