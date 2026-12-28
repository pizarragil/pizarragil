# Inception Ágil: PizarrÁgil

**Estado:** propuesta de Alex, pendiente de revisar con David.
**Fecha:** 27 de diciembre de 2026.

## 1. Propósito (¿por qué estamos aquí?)

Que cualquier persona que facilite equipos ágiles o levante procesos con ellos pueda preparar y llevar una buena sesión colaborativa gratis y sin pedir a nadie que se cree una cuenta. Así la energía se va en la conversación del equipo, no en pelearse con la herramienta ni con sus límites de pago.

## 2. Elevator pitch

Para **quienes facilitan equipos ágiles** y necesitan trabajar en grupo sobre una pizarra, sea una retro, un story map o un proceso, **PizarrÁgil** es la pizarra colaborativa **hecha por facilitadores para facilitadores**. A diferencia de **Miro**, trae las dinámicas ya preparadas, es **gratis y abierta**, y se empieza con solo compartir un enlace.

## 3. La caja (eslogan)

> **Tú facilita. La pizarra ya está lista.**
> *Hecha por facilitadores, para facilitadores.*

## 4. Lista de los NO (fuera de la entrega del 22 de enero)

- Vídeo, audio y chat.
- Dibujo libre avanzado.
- Cuentas de usuario y permisos.
- Integraciones con otras herramientas, aparte de conectar la IA de cada usuario.
- BPMN formal, el resto de formas de Visio e intercambio de archivos de procesos.
- Trabajar sin conexión en un tablero compartido.
- Varios idiomas: solo español.

**Siguientes pasos, después de la entrega:** limitar quién puede entrar en cada tablero.

## 5. Concepto

Una web instalable (PWA), totalmente funcional en ordenador, tableta y móvil. Quien facilita crea un tablero, en blanco o desde una plantilla, y comparte el enlace. El equipo entra sin registrarse, pone su nombre y trabaja a la vez en la misma pizarra. Al terminar, se exporta el resultado.

**Dispositivos compatibles (propuesta):** versiones recientes de Chrome, Edge, Safari y Firefox en Windows, Mac, Android y iPhone/iPad.

**Reglas de trabajo (propuesta):**

- Se diseña para táctil desde el prototipo.
- Una función no está terminada hasta que se ha probado en ordenador y en móvil.

### Novedades respecto al alcance del `CLAUDE.md`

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

## 6. Los vecinos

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

## 7. Lo que nos quita el sueño (riesgos)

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

## 8. Tamaño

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

## 9. Prioridades (sesión de sinceridad)

1. **Tiempo (innegociable):** el 22 de enero no se mueve.
2. **Calidad:** lo que haya tiene que funcionar en una sesión real, en ordenador y en móvil.
3. **Presupuesto:** el objetivo es 0 €, pero se podría valorar el plan de pago de Cloudflare (unos 5 dólares al mes, a confirmar) si el gratuito se queda corto.
4. **Funcionalidad (lo primero que cede):** si llegamos justos, quitamos funciones y pasan a la siguiente versión.

## Para hablar con David

- [ ] ¿Está de acuerdo con el propósito y con incluir el levantamiento de procesos?
- [ ] ¿Está de acuerdo con el orden de prioridades, incluida la opción de pagar Cloudflare?
- [ ] ¿Las 6 horas semanales son entre los dos o cada uno?
- [ ] ¿Está de acuerdo con el reparto por sprints del story map, con los procesos solo si sobra hueco?
- [ ] ¿Puede confirmar los límites de Cloudflare antes del 5 de enero? (tarea #27)
- [ ] ¿Qué día se hace la retro real?
- [ ] ¿Quién hace qué? (tarea #6 del backlog)
- [x] Acceso de Alex a GitHub (resuelto el 28 de diciembre).
