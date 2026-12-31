# plantillas Specification

## Purpose

Permite a quien facilita preparar el tablero para una dinámica cargando una plantilla, sin colocar a mano sus títulos.

## Requirements

### Requirement: Elegir una plantilla
La app SHALL ofrecer un botón «Plantillas» con la plantilla «Start/Stop/Continue», utilizable con ratón, dedo y teclado.

#### Scenario: Abrir la lista
- **WHEN** la persona pulsa «Plantillas»
- **THEN** ve la opción «Start/Stop/Continue»
- **AND** el tablero todavía no cambia

#### Scenario: Cerrar sin elegir
- **WHEN** la persona pulsa Esc, pulsa fuera de la lista o vuelve a pulsar «Plantillas»
- **THEN** la lista se cierra sin añadir nada

#### Scenario: En el móvil
- **WHEN** la app se usa en una pantalla de 360 px de ancho
- **THEN** el botón y la lista se ven enteros, sin tapar otros botones, y miden al menos 44 px

### Requirement: Cargar Start/Stop/Continue
Al elegir la plantilla, la app SHALL crear tres post-its de título, «Empezar», «Parar» y «Continuar», alineados de izquierda a derecha y sin solaparse.

#### Scenario: Tablero vacío
- **WHEN** la persona elige la plantilla en un tablero vacío
- **THEN** aparecen los tres títulos en tres columnas, cada uno de un color
- **AND** la lista se cierra y no se abre el teclado

#### Scenario: Las tres columnas a la vista
- **WHEN** la plantilla se carga, en ordenador o en móvil
- **THEN** la vista se ajusta para que los tres títulos se vean enteros y sin quedar detrás de las barras

#### Scenario: Son post-its normales
- **WHEN** la persona edita, mueve, cambia de color o borra un título
- **THEN** se comporta como cualquier otro post-it

### Requirement: Respetar lo que ya hay
Cargar una plantilla MUST NOT borrar, modificar ni tapar el contenido del tablero.

#### Scenario: Tablero con post-its
- **WHEN** la persona elige la plantilla en un tablero con post-its
- **THEN** las tres columnas aparecen a la derecha de todos ellos, sin ninguno debajo de los títulos
- **AND** los post-its anteriores conservan texto, color, posición y orden

#### Scenario: Cargarla dos veces
- **WHEN** la persona elige la plantilla otra vez
- **THEN** aparece un segundo juego de columnas a la derecha del primero

### Requirement: Guardar la plantilla cargada
La app SHALL guardar los post-its de una plantilla igual que el resto del tablero.

#### Scenario: Volver a abrir la app
- **WHEN** la persona carga la plantilla, cierra la app y la abre de nuevo
- **THEN** los tres títulos siguen en su sitio
