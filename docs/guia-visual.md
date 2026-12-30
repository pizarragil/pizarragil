# Guía visual de PizarrÁgil

**Estado:** aprobada por Alex y David el 28 de diciembre de 2026.

**Idea:** la claridad de Microsoft Whiteboard (azul, grises claros, barra abajo) con los post-its sombreados y los paneles flotantes de Miro. La app es neutra para que destaquen los post-its. No usamos logos, iconos ni letras de Miro o Microsoft.

## Colores de la app

| Uso | Color |
| --- | --- |
| Azul principal: botón principal, selección, votos | `#0F6CBD` |
| Azul oscuro: texto sobre azul suave, botón pulsado | `#0C5293` |
| Azul suave: herramienta activa, botón secundario | `#EBF3FC` |
| Texto | `#242424` |
| Texto secundario | `#5C5F66` |
| Iconos | `#424242` |
| Líneas y bordes | `#D9DDE3` |
| Fondo de la pizarra | `#F4F6F8` |
| Puntos de la cuadrícula, cada 24 px | `#CFD5DC` |
| Paneles | `#FFFFFF` |
| Borrar y acciones sin vuelta atrás | `#B3263E` |

El azul principal se reserva para lo importante: un solo botón principal por pantalla.

## Post-its

| Color | Valor |
| --- | --- |
| Amarillo (por defecto) | `#FFE27A` |
| Naranja | `#FFC78A` |
| Rosa | `#F9B4C8` |
| Morado | `#D3C0F7` |
| Azul | `#A9D3FB` |
| Turquesa | `#9FE3DC` |
| Verde | `#BFE59A` |
| Gris | `#E3E6EA` |

- Cuadrados: 168 px en ordenador y 156 px en móvil, con el tablero al 100 %. Esquinas de 2-3 px.
- Texto siempre oscuro (`#242424`). Autor abajo a la izquierda (`#3B3B3B`) y votos abajo a la derecha.
- Luz suave por encima del color: `linear-gradient(180deg, rgba(255,255,255,.22), rgba(255,255,255,0) 45%, rgba(0,0,0,.035))`.

| Estado | Sombra |
| --- | --- |
| En reposo | `0 1px 2px rgba(0,0,0,.14), 0 14px 14px -10px rgba(0,0,0,.36)` |
| Seleccionado | `0 0 0 3px #0F6CBD, 0 16px 18px -8px rgba(0,0,0,.34)` |
| Moviéndose, girado -2° y subido 4 px | `0 2px 4px rgba(0,0,0,.12), 0 26px 26px -10px rgba(0,0,0,.32)` |

## Letra

**Figtree**, con `Segoe UI` y la letra del sistema como alternativa. La app debe llevarla incluida, sin pedirla a Google en cada visita.

Tiene licencia OFL, que no está en la lista del `CLAUDE.md`. El equipo la ha aceptado como excepción, con el texto de la licencia dentro de la app.

| Uso | Tamaño | Peso |
| --- | --- | --- |
| Título de zona | 22 | 700 |
| Nombre del tablero | 17 | 700 |
| Texto de post-it | 17 | 500 |
| Botones y menús | 15 | 400-600 |
| Autor y etiquetas de herramientas | 13 | 500 |

## Piezas de la pantalla

- **Barra de herramientas:** abajo en el centro, con icono y nombre: Mover, Post-it, Texto, Zona y Plantillas. En móvil, Plantillas va dentro de «Más».
- **Arriba a la izquierda:** logo, nombre del tablero, deshacer y rehacer.
- **Arriba en el centro:** temporizador y votos que quedan. Solo se ve cuando se usan.
- **Arriba a la derecha:** personas conectadas y Compartir.
- **Abajo a la derecha:** zoom. En móvil se hace con dos dedos.
- **Junto al post-it seleccionado:** color, votar, duplicar y borrar.
- **Paneles:** blancos, esquinas de 12-16 px y sombra suave. Botones con esquinas de 8 px.
- **Zonas:** blanco al 78 %, borde de 1,5 px y esquinas de 16 px.

## Para que la use todo el mundo

- Botones de al menos 44 px de alto o ancho en pantallas táctiles.
- Todo botón que solo tenga icono lleva un nombre para lectores de pantalla.
- El color nunca es la única pista: la selección también lleva borde y las zonas llevan título.
- Si la persona tiene activado «reducir movimiento», los post-its no se inclinan al moverlos.

## Logo

Primer boceto: [`imagen/logo.svg`](imagen/logo.svg), dos post-its, uno azul y otro amarillo. El nombre se escribe «PizarrÁgil», con «Ágil» en azul.
