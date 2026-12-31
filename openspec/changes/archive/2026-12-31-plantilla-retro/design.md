# Design

## Context

Parte del prototipo (rama `11-prototipo-pizarra`). Todo cambio del tablero pasa por `operar` (crear, cambiar, borrar), que además lo guarda. Los post-its miden 168 unidades en ordenador y 156 en móvil. `vista.ts` ya sabe encuadrar un grupo de post-its (`verTodo`). Motivo en `proposal.md`; comportamiento en `specs/plantillas/spec.md`.

## Goals / Non-Goals

**Goals:**

- Usar solo lo que ya existe: el mismo formato, las mismas operaciones y el mismo guardado.
- Calcular dónde va la plantilla en una función aparte, que se pueda probar sola.

**Non-Goals:**

- Un sistema general de plantillas: se diseñará con la tarea #32, cuando haya varias.

## Decisions

### 1. Los títulos son post-its

Se crean con tres operaciones `crear`, con `tipo: "postit"`. No cambia el formato, y en el Sprint 2 viajarán al servidor como cualquier otro post-it.

*Alternativa:* un tipo «título» o zonas; quedaría mejor, pero cambia el formato compartido.

### 2. Dónde se colocan

- Centros separados 192 unidades en horizontal, calculado con el post-it grande (168) para que no se toquen en ningún dispositivo.
- Tablero vacío: centradas en el origen del tablero.
- Con contenido: a la derecha del post-it que esté más a la derecha, con un hueco de al menos 192 unidades, y a la altura del que esté más arriba. Así queda libre también el espacio de debajo de los títulos.

*Alternativas:* buscar un hueco cerca de la vista, más cómodo pero más complejo y fácil de equivocar; debajo de todo, que en el móvil aleja más la zona de trabajo.

### 3. La vista

Tras crear los títulos se encuadran solo esos tres con `verTodo`. En un móvil de 360 px el zoom queda cerca del 55 %.

### 4. El botón

Tercer botón de la barra, que abre un panel pequeño encima. Para que no choque con «Ver todo» a 360 px, en móvil los botones de la barra pasan de 72 a 64 px de ancho. Abrirlo deja la herramienta en «Mover».

## Risks / Trade-offs

- [Cargarla sin querer deja tres post-its que hay que borrar uno a uno] → Hace falta elegirla dentro de la lista; deshacer llega en el Sprint 2.
- [En pantallas de menos de 360 px la barra puede quedar muy justa] → Se comprueba a 320 px y se ajusta el ancho si se toca con «Ver todo».
- [El pull request #3 puede cambiar tras las pruebas y chocar en `Lienzo.tsx` o `estilos.css`] → Poner la rama al día antes de abrir el pull request.
