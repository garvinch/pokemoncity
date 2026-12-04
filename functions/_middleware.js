// Password gate for Cloudflare Pages (free). Only used if you deploy to Cloudflare instead of Netlify.
// Set SITE_PASSWORD in Pages → Settings → Environment variables to change it.
// To go public, delete this file.
export async function onRequest(context) {
  const password = (context.env && context.env.SITE_PASSWORD) || "garvin";
  const header = context.request.headers.get("authorization") || "";
  if (header.startsWith("Basic ")) {
    try {
      const decoded = atob(header.slice(6));
      if (decoded.slice(decoded.indexOf(":") + 1) === password) {
        const res = await context.next();
        const out = new Response(res.body, res);
        out.headers.set("X-Robots-Tag", "noindex, nofollow");
        return out;
      }
    } catch (e) {}
  }
  return new Response("Password required", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="PokemonCity (private preview)", charset="UTF-8"',
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "no-store"
    }
  });
}
