# Spec Delta

## MODIFIED Requirements

### Requirement: Los datos no salen del dispositivo
La app MUST NOT enviar el contenido de un tablero a ningún servidor mientras la persona no lo comparta o entre en uno compartido.

#### Scenario: Uso normal
- **WHEN** la persona crea, cambia o borra post-its en su tablero local
- **THEN** la app no hace ninguna petición de red con ese contenido
