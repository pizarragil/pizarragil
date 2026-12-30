# lienzo Specification

## Purpose

Superficie sin límites donde se coloca el contenido del tablero, y la forma de recorrerla y de acercarse o alejarse desde un ordenador, una tableta o un móvil.

## Requirements

### Requirement: Tablero en blanco al abrir
La app SHALL mostrar al abrirse un tablero que ocupa toda la ventana, sin pedir registro ni ningún paso previo.

#### Scenario: Primera visita
- **WHEN** una persona abre la app por primera vez en un dispositivo
- **THEN** ve un tablero vacío al 100 %, con la cuadrícula de puntos y la barra de herramientas
- **AND** ve una indicación breve de cómo crear el primer post-it, que desaparece al crearlo

#### Scenario: Cambio de tamaño de la ventana
- **WHEN** la persona gira el móvil o cambia el tamaño de la ventana
- **THEN** el tablero sigue ocupando toda la ventana y las barras siguen visibles y sin taparse entre ellas

### Requirement: Recorrer el tablero
La persona MUST poder desplazarse por el tablero en cualquier dirección, sin límites, sin cambiar la posición de los post-its.

#### Scenario: Con el ratón
- **WHEN** la persona arrastra desde una zona vacía del tablero
- **THEN** el tablero se desplaza siguiendo al puntero

#### Scenario: Con el dedo
- **WHEN** la persona arrastra un dedo desde una zona vacía del tablero
- **THEN** el tablero se desplaza siguiendo al dedo y la página del navegador no se mueve

#### Scenario: Con la rueda o el panel táctil
- **WHEN** la persona usa la rueda del ratón o desliza dos dedos en el panel táctil
- **THEN** el tablero se desplaza en esa dirección

### Requirement: Acercar y alejar
La persona MUST poder acercar y alejar el tablero entre el 25 % y el 300 %, manteniendo fijo el punto sobre el que actúa.

#### Scenario: Pellizcar en el móvil
- **WHEN** la persona separa o junta dos dedos sobre el tablero, aunque alguno esté sobre un post-it
- **THEN** el tablero se acerca o aleja alrededor del punto medio de los dedos
- **AND** ningún post-it cambia de sitio en el tablero

#### Scenario: Ctrl y rueda en el ordenador
- **WHEN** la persona gira la rueda con Ctrl (o Cmd) pulsado, o pellizca en el panel táctil
- **THEN** el tablero se acerca o aleja alrededor del puntero y el navegador no cambia su propio zoom

#### Scenario: Botones de zoom
- **WHEN** la persona pulsa «+» o «−» en un ordenador
- **THEN** el tablero se acerca o aleja un paso alrededor del centro de la pantalla y se ve el nuevo porcentaje

#### Scenario: Límite de zoom
- **WHEN** la persona intenta pasar del 300 % o bajar del 25 %
- **THEN** el zoom se queda en ese límite

### Requirement: Volver a ver el contenido
La app SHALL ofrecer la acción «Ver todo», que encuadra todos los post-its, para que nadie se pierda en el tablero.

#### Scenario: Hay post-its fuera de la vista
- **WHEN** la persona pulsa «Ver todo»
- **THEN** la vista se ajusta para que se vean todos los post-its, dentro de los límites de zoom

#### Scenario: Tablero vacío
- **WHEN** la persona pulsa «Ver todo» sin post-its en el tablero
- **THEN** la vista vuelve al centro inicial al 100 %

#### Scenario: Post-its demasiado separados
- **WHEN** no caben todos los post-its ni siquiera al 25 %
- **THEN** la vista se queda al 25 %, centrada en el conjunto
