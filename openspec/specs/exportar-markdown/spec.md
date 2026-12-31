# exportar-markdown Specification

## Purpose

Permite sacar lo escrito en el tablero como texto en Markdown, para llevarlo a un acta, a un chat o a una IA sin volver a escribirlo.

## Requirements

### Requirement: Abrir las opciones de exportar
La app SHALL ofrecer un botón «Exportar» con las opciones «Copiar» y «Descargar», utilizable con ratón, dedo y teclado.

#### Scenario: Abrir y cerrar
- **WHEN** la persona pulsa «Exportar»
- **THEN** ve las dos opciones
- **AND** se cierran al pulsar Esc, al pulsar fuera o al volver a pulsar «Exportar»

#### Scenario: En el móvil
- **WHEN** la app se usa en una pantalla de 360 px de ancho
- **THEN** el botón y las opciones se ven enteros, sin tapar otros botones, y miden al menos 44 px

#### Scenario: Tablero sin texto
- **WHEN** el tablero está vacío o ningún post-it tiene texto
- **THEN** las dos opciones están desactivadas y se explica que todavía no hay nada que exportar

### Requirement: Contenido del texto
El texto exportado SHALL incluir el nombre del tablero, la fecha y el texto de todos los post-its que no estén vacíos, cada uno una sola vez.

#### Scenario: Post-its en columnas
- **WHEN** hay post-its colocados en columnas, como tras cargar una plantilla de retro
- **THEN** cada columna sale de izquierda a derecha, con el post-it de arriba como título y los de debajo como lista, de arriba abajo

#### Scenario: Columna solo con título
- **WHEN** una columna tiene únicamente su título y otra tiene más post-its
- **THEN** el título aparece igualmente, sin lista

#### Scenario: Post-its sueltos
- **WHEN** ningún post-it está debajo de otro
- **THEN** salen todos en una sola lista, de arriba abajo y de izquierda a derecha

#### Scenario: Signos especiales y saltos de línea
- **WHEN** un post-it contiene signos como `*`, `#` o `<b>`, emojis o varias líneas
- **THEN** al leer el Markdown se ve el mismo texto que en el post-it

### Requirement: Copiar
La persona MUST poder copiar el texto exportado para pegarlo en otra aplicación.

#### Scenario: Se copia
- **WHEN** la persona pulsa «Copiar»
- **THEN** el texto queda en el portapapeles y se ve «Copiado»

#### Scenario: El navegador no deja copiar
- **WHEN** el navegador impide usar el portapapeles
- **THEN** se avisa de que no se ha podido copiar y se propone «Descargar»

### Requirement: Descargar
La persona MUST poder descargar el texto exportado como un archivo `.md`.

#### Scenario: Se descarga
- **WHEN** la persona pulsa «Descargar»
- **THEN** se guarda un archivo con el nombre del tablero y la fecha, que conserva acentos y emojis

### Requirement: Exportar no cambia nada
Exportar MUST NOT modificar el tablero ni enviar su contenido a ningún servidor.

#### Scenario: Después de exportar
- **WHEN** la persona copia o descarga
- **THEN** el tablero, la selección y la vista siguen como estaban
- **AND** la app no hace ninguna petición de red con el contenido
