// Agrega a la portada los datos para que el enlace muestre imagen al compartirlo en WhatsApp.
// Se hace aquí porque la imagen necesita la dirección completa del sitio.
export default {
  async fetch(request, env) {
    const { origin } = new URL(request.url);
    const datos = {
      "og:title": "Próximamente: Dominium Makeup",
      "og:description": "Dominium Makeup y Estudio Binario preparan la nueva tienda de maquillaje en línea de Morelia.",
      "og:url": `${origin}/`,
      "og:image": `${origin}/og.jpg`,
    };
    return new HTMLRewriter()
      .on("head", {
        element(head) {
          for (const [p, c] of Object.entries(datos)) head.append(`<meta property="${p}" content="${c}">`, { html: true });
        },
      })
      .transform(await env.ASSETS.fetch(request));
  },
};
