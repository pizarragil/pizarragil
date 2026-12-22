// Pizarrín, el bot de Telegram del equipo.
// Paso 1: esqueleto mínimo. Solo responde «hola» para comprobar que el Worker funciona.

export default {
  async fetch(_peticion: Request): Promise<Response> {
    return new Response("Hola, soy Pizarrín 👋", {
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  },
} satisfies ExportedHandler;
