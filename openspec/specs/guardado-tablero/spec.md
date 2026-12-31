# guardado-tablero Specification

## Purpose

Conserva el contenido del tablero entre visitas sin que la persona tenga que guardarlo, y avisa con claridad cuando algo impide guardarlo o leerlo.

## Requirements

### Requirement: Guardado automático en el dispositivo
La app SHALL guardar el tablero en el dispositivo como máximo un segundo después de cada cambio, sin que la persona tenga que hacer nada.

#### Scenario: Volver a abrir la app
- **WHEN** la persona cierra la app y la abre de nuevo en el mismo navegador
- **THEN** encuentra los mismos post-its, con su texto, color, posición y orden

#### Scenario: Cerrar justo después de un cambio
- **WHEN** la persona cambia algo y enseguida cierra la pestaña o pasa a otra aplicación
- **THEN** ese cambio está guardado al volver

### Requirement: Los datos no salen del dispositivo
La app MUST NOT enviar el contenido de un tablero a ningún servidor mientras la persona no lo comparta o entre en uno compartido.

#### Scenario: Uso normal
- **WHEN** la persona crea, cambia o borra post-its en su tablero local
- **THEN** la app no hace ninguna petición de red con ese contenido

### Requirement: Aviso si no se puede guardar
La app SHALL avisar de forma visible cuando no pueda guardar, sin perder lo que hay en pantalla.

#### Scenario: Sin espacio o guardado bloqueado
- **WHEN** el navegador no permite guardar
- **THEN** se ve un aviso que dice que los cambios no se están guardando y la persona puede seguir trabajando
- **AND** el aviso desaparece cuando un guardado posterior funciona

### Requirement: Proteger datos que no se pueden leer
La app MUST NOT sobrescribir un tablero guardado que no sepa leer.

#### Scenario: Datos dañados o de una versión más nueva
- **WHEN** la app encuentra un tablero guardado que no puede leer
- **THEN** guarda aparte una copia intacta, abre un tablero en blanco y avisa de lo ocurrido
