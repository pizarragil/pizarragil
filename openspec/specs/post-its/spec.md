# post-its Specification

## Purpose

Los post-its son la pieza principal de la pizarra: notas de color que una persona crea, escribe, coloca, distingue por color y borra, igual en ordenador que en móvil.

## Requirements

### Requirement: Crear un post-it
La persona MUST poder crear un post-it eligiendo dónde aparece, y empezar a escribir en él sin más pasos.

#### Scenario: Con la herramienta Post-it
- **WHEN** la persona elige «Post-it» y pulsa en una zona vacía del tablero
- **THEN** aparece un post-it amarillo centrado en ese punto, por encima de los demás y listo para escribir
- **AND** la herramienta activa vuelve a ser «Mover»

#### Scenario: Con doble clic
- **WHEN** la persona hace doble clic o doble toque en una zona vacía del tablero
- **THEN** aparece un post-it amarillo en ese punto, listo para escribir

### Requirement: Escribir en un post-it
La persona MUST poder escribir y cambiar el texto de un post-it, con saltos de línea, hasta 300 caracteres. El texto se muestra siempre tal cual se escribió, sin interpretarlo como código o formato.

#### Scenario: Cambiar un texto existente
- **WHEN** la persona hace doble clic o doble toque en un post-it, o pulsa Intro con el post-it seleccionado
- **THEN** puede cambiar el texto, con el cursor al final

#### Scenario: Terminar de escribir
- **WHEN** la persona pulsa fuera del post-it o la tecla Esc
- **THEN** el texto queda como estaba al terminar y el post-it deja de estar en edición

#### Scenario: Texto largo
- **WHEN** el texto no cabe con el tamaño de letra normal
- **THEN** la letra se reduce lo necesario para que se vea entero dentro del post-it

#### Scenario: Se alcanza el límite
- **WHEN** la persona escribe o pega más de 300 caracteres
- **THEN** se conservan los 300 primeros y se avisa de que se ha llegado al límite

#### Scenario: Escribir en el móvil
- **WHEN** se abre el teclado del móvil al escribir
- **THEN** el post-it que se está editando queda visible por encima del teclado

### Requirement: Mover un post-it
La persona MUST poder arrastrar un post-it, con ratón o con el dedo, a cualquier punto del tablero y con cualquier nivel de zoom.

#### Scenario: Arrastrar
- **WHEN** la persona arrastra un post-it
- **THEN** el post-it sigue al puntero o al dedo, pasa por encima de los demás y se queda donde se suelta
- **AND** el tablero no se desplaza

#### Scenario: Toque sin querer
- **WHEN** la persona pulsa un post-it y lo suelta sin apenas mover el puntero
- **THEN** el post-it queda seleccionado y no cambia de sitio

#### Scenario: Con el teclado
- **WHEN** la persona pulsa una flecha del teclado con un post-it seleccionado y sin estar escribiendo
- **THEN** el post-it se mueve un paso en esa dirección

### Requirement: Seleccionar un post-it
La app SHALL permitir seleccionar un post-it cada vez y mostrar junto a él sus opciones: cambiar color y borrar.

#### Scenario: Seleccionar
- **WHEN** la persona pulsa un post-it o llega a él con el tabulador
- **THEN** se ve el borde de selección y sus opciones, enteras dentro de la pantalla

#### Scenario: Quitar la selección
- **WHEN** la persona pulsa en una zona vacía del tablero
- **THEN** el post-it deja de estar seleccionado y sus opciones desaparecen

### Requirement: Cambiar el color
La persona MUST poder cambiar el color de un post-it por cualquiera de los ocho colores de la guía visual.

#### Scenario: Elegir otro color
- **WHEN** la persona abre los colores del post-it seleccionado y elige uno
- **THEN** el post-it cambia a ese color y conserva su texto y su posición

#### Scenario: Colores con nombre
- **WHEN** una persona recorre los colores con el teclado o con un lector de pantalla
- **THEN** cada color se identifica por su nombre y se sabe cuál está puesto

### Requirement: Borrar un post-it
La persona MUST poder borrar el post-it seleccionado y recuperarlo si ha sido un error.

#### Scenario: Borrar
- **WHEN** la persona pulsa «Borrar» o la tecla Supr o Retroceso con un post-it seleccionado y sin estar escribiendo
- **THEN** el post-it desaparece y se ve el aviso «Post-it borrado» con la opción «Recuperar» durante al menos 6 segundos

#### Scenario: Recuperar
- **WHEN** la persona pulsa «Recuperar» en el aviso
- **THEN** el post-it vuelve con el mismo texto, color y posición

#### Scenario: Borrar letras mientras se escribe
- **WHEN** la persona pulsa Supr o Retroceso mientras escribe en un post-it
- **THEN** se borran letras del texto y no el post-it
