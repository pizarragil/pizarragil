# PizarrÁgil: inception y story map

Propuesta de Alex para revisar con David. 28 de diciembre de 2026.

## Para hablar con David

- [ ] ¿Está de acuerdo con el propósito y con incluir el levantamiento de procesos?
- [ ] ¿Está de acuerdo con el orden de prioridades, incluida la opción de pagar Cloudflare?
- [ ] ¿Las 6 horas semanales son entre los dos o cada uno?
- [ ] ¿Está de acuerdo con el reparto por sprints del story map, con los procesos solo si sobra hueco?
- [ ] ¿Puede confirmar los límites de Cloudflare antes del 5 de enero? (tarea #27)
- [ ] ¿Qué día se hace la retro real?
- [ ] ¿Quién hace qué? (tarea #6 del backlog)
- [x] Acceso de Alex a GitHub (resuelto el 28 de diciembre).

## Inception Ágil: PizarrÁgil

**Estado:** propuesta de Alex, pendiente de revisar con David.
**Fecha:** 27 de diciembre de 2026.

### 1. Propósito (¿por qué estamos aquí?)

Que cualquier persona que facilite equipos ágiles o levante procesos con ellos pueda preparar y llevar una buena sesión colaborativa gratis y sin pedir a nadie que se cree una cuenta. Así la energía se va en la conversación del equipo, no en pelearse con la herramienta ni con sus límites de pago.

### 2. Elevator pitch

Para **quienes facilitan equipos ágiles** y necesitan trabajar en grupo sobre una pizarra, sea una retro, un story map o un proceso, **PizarrÁgil** es la pizarra colaborativa **hecha por facilitadores para facilitadores**. A diferencia de **Miro**, trae las dinámicas ya preparadas, es **gratis y abierta**, y se empieza con solo compartir un enlace.

### 3. La caja (eslogan)

> **Tú facilita. La pizarra ya está lista.**
> *Hecha por facilitadores, para facilitadores.*

### 4. Lista de los NO (fuera de la entrega del 22 de enero)

- Vídeo, audio y chat.
- Dibujo libre avanzado.
- Cuentas de usuario y permisos.
- Integraciones con otras herramientas, aparte de conectar la IA de cada usuario.
- BPMN formal, el resto de formas de Visio e intercambio de archivos de procesos.
- Trabajar sin conexión en un tablero compartido.
- Varios idiomas: solo español.

**Siguientes pasos, después de la entrega:** limitar quién puede entrar en cada tablero.

### 5. Concepto

Una web instalable (PWA), totalmente funcional en ordenador, tableta y móvil. Quien facilita crea un tablero, en blanco o desde una plantilla, y comparte el enlace. El equipo entra sin registrarse, pone su nombre y trabaja a la vez en la misma pizarra. Al terminar, se exporta el resultado.

**Dispositivos compatibles (propuesta):** versiones recientes de Chrome, Edge, Safari y Firefox en Windows, Mac, Android y iPhone/iPad.

**Reglas de trabajo (propuesta):**

- Se diseña para táctil desde el prototipo.
- Una función no está terminada hasta que se ha probado en ordenador y en móvil.

#### Novedades respecto al alcance del `CLAUDE.md`

| Novedad | Versión mínima propuesta |
| --- | --- |
| Levantamiento de procesos | Post-it con forma de rombo para las decisiones y flechas. Es lo primero que cae: solo entra si sobra hueco |
| Exportar a PDF y a un archivo | El archivo deja preparado el poder importar tableros más adelante |
| Duplicar tablero | Un botón que crea una copia |
| Plantillas propias | Guardar un tablero como plantilla |
| Imágenes | Subir o pegar una imagen, con límite de tamaño |
| Historial de versiones | Copias automáticas que se pueden restaurar |
| Importar de Miro | Traer solo los textos como post-its, sin conservar el diseño |

Son candidatas: el user story map decide en qué iteración entra cada una.

### 6. Los vecinos

| Vecino | Cómo nos afecta |
| --- | --- |
| Organización del reto (Rebeldes IÁgiles y 233 Academy) | Pone las reglas y la fecha, y recibe la entrega |
| La Comunidad | La usará y nos dirá si es útil |
| El equipo de la retro real | Ya lo tenemos. Falta cerrar día; propuesta: entre el 12 y el 15 de enero |
| Cloudflare | Aloja los tableros; sus límites gratuitos marcan cuánta gente cabe |
| GitHub | Aloja el código y la app |
| Autores de las librerías que usemos | Sus licencias tienen que ser compatibles con MIT |
| Miro | Si importamos tableros, dependemos de lo que deje exportar |
| Empresas de quienes la usen | Pueden bloquear la web o prohibir meter datos en ella |

### 7. Lo que nos quita el sueño (riesgos)

**Los dos principales**

1. **Superar los límites gratuitos de Cloudflare**, sobre todo en mitad de una sesión.
   - Confirmar los límites actuales antes de diseñar el servidor (David, tarea #27).
   - Agrupar los mensajes de tiempo real desde el principio.
   - Hacer una prueba con participantes simulados antes de la retro real.
2. **Que en dispositivos móviles vaya peor.**
   - Probar el prototipo en un iPhone y un Android de verdad.
   - Arreglar lo que falle ahí antes de seguir construyendo.

**Los demás**

| Riesgo | Qué podemos hacer |
| --- | --- |
| No llegar al 22 de enero | Tener pronto una versión pequeña que funcione e ir sumando |
| Que falle en una sesión real | Probar antes con varias personas, guardar continuamente y tener una pizarra de reserva |
| Datos personales en tableros abiertos por enlace (RGPD) | Aviso al crear el tablero, borrado manual y borrado automático; después, limitar el acceso. Conviene que lo revise alguien que sepa de protección de datos |
| Código hecho por IA que el equipo no puede revisar | Pasos pequeños, pruebas automáticas y probar cada cambio |
| Que la red de una empresa bloquee la web o el tiempo real | Probar antes desde la red del equipo de la retro |

### 8. Tamaño

| Bloque | Talla |
| --- | --- |
| Lienzo con post-its, textos, zonas y flechas, también en móvil | L |
| Tiempo real y guardado en el servidor | L |
| Procesos: post-it con forma de rombo y flechas | S |
| Plantillas ágiles, propias y duplicar tablero | M |
| Facilitación: votación, temporizador, anónimo y seguir al facilitador | M |
| Conexión con la IA del usuario (MCP) | M |
| Imágenes | M |
| Historial de versiones | M |
| Importar de Miro, solo textos | M |
| Exportar a Markdown, imagen, PDF y archivo | M |
| Instalable y publicada | S |

**Todo junto es una XL y el hueco disponible es más bien de una L.** Hay que recortar.

**Capacidad:** 6 horas semanales. Contando con que sean entre los dos, salen unas 22 horas hasta la entrega. Quitando vídeo, README, posts y retro real (6-8 horas, estimación a ojo), quedan unas 15 para probar y decidir sobre la app.

### 9. Prioridades (sesión de sinceridad)

1. **Tiempo (innegociable):** el 22 de enero no se mueve.
2. **Calidad:** lo que haya tiene que funcionar en una sesión real, en ordenador y en móvil.
3. **Presupuesto:** el objetivo es 0 €, pero se podría valorar el plan de pago de Cloudflare (unos 5 dólares al mes, a confirmar) si el gratuito se queda corto.
4. **Funcionalidad (lo primero que cede):** si llegamos justos, quitamos funciones y pasan a la siguiente versión.

## Mapa de historias: PizarrÁgil

**Estado:** revisado por Alex el 28 de diciembre, pendiente de acordar con David.

**Segmento:** personas que facilitan sesiones con equipos ágiles, presenciales o en remoto.
**Persona:** Nora, facilitadora. Lleva varias retros y talleres al mes y a veces levanta procesos con los equipos. Quiere llegar con la pizarra lista y que todo el mundo participe sin trabas, también desde el móvil. `[SUPOSICIÓN: perfil basado en la inception, sin entrevistas]`
**Narrativa:** «Llevar una sesión con mi equipo, desde prepararla hasta salir con un resultado que podamos usar».

### El mapa

De izquierda a derecha, la sesión en orden. De arriba abajo, cuándo se construye cada cosa.

| | 1. Preparar la sesión | 2. Reunir al equipo | 3. Trabajar en la pizarra | 4. Dirigir la dinámica | 5. Llevarse el resultado |
| --- | --- | --- | --- | --- | --- |
| **Pasos** | Crear tablero · Elegir dinámica · Ajustarla | Compartir enlace · Entrar · Identificarse | Escribir ideas · Moverlas y agruparlas · Relacionarlas | Marcar el tiempo · Votar · Centrar la atención | Resumir · Exportar · Guardar o borrar |
| **Sprint 1** (4 ene) Prototipo | Tablero en blanco | Abrir la app en ordenador y móvil desde una dirección web | Crear, mover, editar y borrar post-its · Color · Moverse y hacer zoom, también con el dedo | — | El tablero se guarda en el dispositivo |
| **Sprint 2** (15 ene) Retro real | Plantilla de retro Start/Stop/Continue · Duplicar tablero · Aviso sobre datos personales | Compartir por enlace · Entrar solo con un nombre · Tiempo real · Reconexión automática · App instalable | Zonas y textos · Deshacer | Temporizador · Votación por puntos | El tablero se guarda en el servidor · Exportar a Markdown · Borrar tablero |
| **Sprint 3** (22 ene) Entrega | Resto de plantillas: 4L, Velero, story map, lean coffee, mapa de empatía y ROAM | Arreglos de la retro real | — | Modo anónimo | Conectar tu IA (MCP): leer, resumir, agrupar y añadir post-its · Exportar a imagen y PDF · Exportar el tablero a un archivo que se pueda importar más adelante |
| **Si sobra hueco** | — | — | **Procesos:** post-it con forma de rombo y flechas | Seguir al facilitador | Borrado automático |
| **Después** | Plantillas propias · Importar un tablero exportado · Importar textos de Miro | Limitar el acceso al tablero | Imágenes | — | Historial de versiones |

### Qué demuestra cada iteración

- **Sprint 1:** una persona puede usar la pizarra con comodidad en ordenador, iPhone y Android. Aún no hay sesión en equipo.
- **Sprint 2:** Nora puede llevar una retro completa de principio a fin. Es la primera versión útil de verdad y se prueba con un equipo real.
- **Sprint 3:** cada persona puede conectar su IA al tablero, hay plantillas para todas las dinámicas previstas y el resultado se puede exportar a imagen, PDF o archivo. Incluye correcciones, README, vídeo y entrega.

**Regla de recorte:** los fallos de la retro real van antes que cualquier función nueva del Sprint 3.

### Decisiones tomadas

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

### Cambios respecto al backlog de Vikunja

| Tarea | Propuesta |
| --- | --- |
| #13 App instalable y publicada | Publicarla ya en el Sprint 1, para poder probar en móviles; hacerla instalable en el Sprint 2 |
| #15 Plantillas | Repartir: Start/Stop/Continue en el Sprint 2 y el resto en el Sprint 3 |
| #17 Modo anónimo y seguir al facilitador | Separar: modo anónimo al Sprint 3, seguir al facilitador si sobra hueco |
| #18 Exportar | Separar: Markdown en el Sprint 2; imagen, PDF y archivo en el Sprint 3 |
| #19 Servidor MCP | Pasa del Sprint 2 al Sprint 3, como primera función nueva |
| #27 Límites de Cloudflare y prueba con participantes simulados | Ya creada, en el Sprint 2 y asignada a David |
| Nuevas, sin crear todavía | Duplicar tablero, reconexión, aviso y borrado de tableros, y procesos (si sobra hueco) |

### Lo que hay que vigilar

- **El Sprint 3 va justo:** correcciones, MCP, modo anónimo, plantillas, exportar, README, vídeo y entrega en 7 días. Lo que se pueda adelantar al Sprint 2, mejor. Sin procesos, falta decidir qué sería lo siguiente en caer.
- **No prometer procesos antes de tenerlos:** el propósito y el pitch los mencionan. Si al final no entran, hay que quitarlos del README, el vídeo y el post de entrega.
