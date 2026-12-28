# Cómo trabajamos en PizarrÁgil

Somos dos personas, cada una con su Claude, trabajando en paralelo sobre el mismo repo.

**La idea:** primero acordamos qué se construye y después lo construye la IA. Cada tarea tiene una persona responsable, su propia rama y su propuesta en OpenSpec.

## Dónde está cada cosa

- **Vikunja:** quién hace qué y cómo va.
- **OpenSpec (`openspec/`):** qué hay que construir y cómo debe comportarse.
- **GitHub:** el código. `main` siempre tiene que funcionar.

## Paso a paso

1. **Coger la tarea.** Me la asigno en Vikunja y la paso a «En curso». Una por persona.
2. **Partir de lo último.** Le pido a mi Claude que actualice `main` y cree una rama con el número de la tarea, por ejemplo `13-app-instalable`.
3. **Proponer.** «Haz una propuesta de OpenSpec para la tarea #13». Claude escribe qué se hará, cómo debe comportarse y los pasos. Todavía no hay código.
4. **Acordar.** Subo la propuesta y la otra persona la lee y da el OK. Es la revisión más importante: corregir un texto es mucho más barato que corregir código.
5. **Construir.** «Aplica la propuesta». Claude programa en pasos pequeños y yo los pruebo en ordenador y en móvil.
6. **Revisar.** Abro un pull request. La otra persona prueba la app, no hace falta que lea el código, y su Claude puede revisarlo.
7. **Cerrar.** Con el OK, se archiva la propuesta en la misma rama, para que las specs queden al día. Después se une a `main` y la tarea pasa a «Hecho».

Los arreglos pequeños, como una errata o un color, no necesitan propuesta: basta con rama y pull request.

## Reglas para no pisarnos

- **Nadie sube código directamente a `main`.** Siempre con rama y pull request.
- **Cada persona en una zona distinta.** Por ejemplo, una en `app/` y la otra en `server/`. Si las dos necesitan la misma, se avisa antes.
- **Lo compartido se acuerda antes.** Lo principal es cómo se guarda un tablero y qué mensajes se cruzan la app y el servidor. También cuentan el `CLAUDE.md` y las dependencias nuevas.
- **Ramas cortas:** de uno o dos días. Cuanto más duran, más cuesta unirlas.
- **Los Claudes no se hablan entre ellos.** Lo que se decide en un chat no existe para el otro hasta que está escrito en el repo.
- **Si hay un conflicto,** se para y lo hablamos. Claude no elige por su cuenta qué versión se queda.
- **Si nadie responde en 24 horas,** se puede seguir con lo pequeño. Lo compartido siempre espera.

## Al empezar y al acabar

- **Al empezar:** «Actualiza el repo y dime qué ha cambiado y qué propuestas hay abiertas».
- **Al acabar:** «Sube mi rama y resume cómo queda», y dos líneas en Telegram.

## Preparar el ordenador (solo la primera vez)

Hace falta tener [Node.js](https://nodejs.org) instalado. Después, los dos instalamos la misma versión de OpenSpec:

```
npm install -g @fission-ai/openspec@2.2.0
```

Las skills de OpenSpec para Claude ya vienen en el repo. Si Claude estaba abierto, hay que empezar una sesión nueva para que las vea. Para cambiar de versión, lo acordamos y lo hacemos los dos a la vez.
