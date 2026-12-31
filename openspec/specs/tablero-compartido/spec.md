# tablero-compartido Specification

## Purpose

Permite que varias personas trabajen a la vez en un mismo tablero desde sus dispositivos, entrando con un enlace y sin registrarse.

## Requirements

### Requirement: Compartir un tablero
La persona MUST poder convertir su tablero en compartido y obtener un enlace secreto.

#### Scenario: Compartir por primera vez
- **WHEN** la persona pulsa «Compartir» y confirma
- **THEN** obtiene un enlace que puede copiar, y el tablero compartido tiene los mismos post-its
- **AND** su tablero local se conserva como estaba

#### Scenario: Entrar con el móvil
- **WHEN** la persona abre «Compartir» en un tablero compartido
- **THEN** ve un código QR que, leído con la cámara de otro dispositivo, abre ese tablero
- **AND** el código se genera en el propio dispositivo, sin enviar el enlace a ningún servicio

#### Scenario: Enviar la invitación por correo
- **WHEN** la persona pulsa «Enviar por email» en un tablero compartido
- **THEN** se abre su programa de correo con un asunto, un texto de invitación y el enlace del tablero, sin destinatario
- **AND** la app no envía nada por su cuenta

#### Scenario: Aviso antes de compartir
- **WHEN** la persona pulsa «Compartir»
- **THEN** lee que cualquiera con el enlace puede ver y cambiar el tablero y que no debe escribir datos sensibles

### Requirement: Entrar con un enlace
La app SHALL permitir entrar en un tablero compartido con su enlace y un nombre, sin registro.

#### Scenario: Entrar
- **WHEN** alguien abre el enlace y escribe su nombre
- **THEN** ve el tablero actual
- **AND** su tablero local no se modifica

#### Scenario: Enlace que no existe
- **WHEN** alguien abre un enlace que no corresponde a ningún tablero
- **THEN** se le dice y puede volver a su tablero

### Requirement: Ver los cambios al momento
Los cambios de cada persona SHALL llegar a las demás, y todas MUST acabar viendo lo mismo.

#### Scenario: Dos personas
- **WHEN** una crea, mueve, escribe, colorea o borra un post-it
- **THEN** la otra lo ve en menos de 2 segundos con una conexión normal

#### Scenario: Cambio a la vez en lo mismo
- **WHEN** dos personas cambian lo mismo del mismo post-it
- **THEN** ambas acaban viendo el último cambio que llegó al servidor

#### Scenario: Quién está
- **WHEN** alguien entra o sale
- **THEN** las demás ven la lista de nombres actualizada

### Requirement: Reconectar sin perder el tablero
La app SHALL reconectarse sola cuando se pierda la conexión.

#### Scenario: Corte de red
- **WHEN** se pierde la conexión
- **THEN** se ve «Reconectando…» y no se puede editar
- **AND** al volver se muestra el tablero al día sin recargar la página

#### Scenario: Cambio sin confirmar
- **WHEN** el corte ocurre justo después de un cambio
- **THEN** el cambio se envía al reconectar

### Requirement: Guardar en el servidor
El tablero compartido SHALL conservarse en el servidor aunque salgan todas las personas.

#### Scenario: Volver al día siguiente
- **WHEN** todas salen y alguien vuelve a abrir el enlace
- **THEN** encuentra el tablero como se dejó

### Requirement: Rechazar lo que no es válido
El servidor MUST NOT aceptar mensajes mal formados ni que superen los límites, y MUST NOT dejar de atender al resto por ello.

#### Scenario: Mensaje no válido
- **WHEN** llega un cambio con datos incorrectos o demasiado grande
- **THEN** se rechaza y el tablero no cambia

#### Scenario: Tablero lleno
- **WHEN** se intenta crear el post-it 501 o entrar como persona 31
- **THEN** se rechaza y se explica el motivo
