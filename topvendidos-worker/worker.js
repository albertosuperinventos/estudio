// Lo+vendido: convierte enlaces cortos de Amazon (amzn.eu, amzn.to, a.co) en la ficha
// del producto con nuestro ID de afiliado. Uso: /ir?u=<enlace>
// Los archivos de la web (carpeta topvendidos) los sirve Cloudflare directamente.
const TAG = "bertonitop-21";
const CORTOS = /^(www\.)?(amzn\.(eu|to)|a\.co)$/i;
const AMAZON = /^(www\.)?amazon\.[a-z.]+$/i;
const RE_ASIN = /(?:\/dp\/|\/gp\/product\/|\/gp\/aw\/d\/)([A-Z0-9]{10})/i;

function ficha(asin) {
  return `https://www.amazon.es/dp/${asin.toUpperCase()}?tag=${TAG}`;
}

async function resolver(enlace) {
  let url = enlace;
  for (let i = 0; i < 5; i++) {
    const m = url.match(RE_ASIN);
    if (m) return ficha(m[1]);
    const host = new URL(url).hostname;
    if (!CORTOS.test(host) && !AMAZON.test(host)) break;
    const r = await fetch(url, { redirect: "manual", headers: { "User-Agent": "Mozilla/5.0" } });
    const loc = r.headers.get("Location");
    if (!loc) break;
    url = new URL(loc, url).toString();
  }
  // Sin código de producto: abrimos lo que haya con nuestro ID
  const u = new URL(url);
  if (AMAZON.test(u.hostname)) { u.searchParams.set("tag", TAG); return u.toString(); }
  return "https://www.amazon.es/?tag=" + TAG;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/ir") {
      const enlace = (url.searchParams.get("u") || "").trim();
      let destino = "https://www.amazon.es/?tag=" + TAG;
      try {
        const h = new URL(enlace).hostname;
        if (CORTOS.test(h) || AMAZON.test(h)) destino = await resolver(enlace);
      } catch (e) { /* enlace no válido: va a la portada de Amazon con el ID */ }
      return Response.redirect(destino, 302);
    }
    return new Response("Página no encontrada", { status: 404 });
  },
};
