// Password gate for the whole site (Netlify Edge Function — works on the free plan).
// The browser shows a sign-in box. Any username works; the password must match.
// Set SITE_PASSWORD in Netlify → Site configuration → Environment variables to change it.
// To take the site public, delete this file and the [[edge_functions]] block in netlify.toml.

export default async (request, context) => {
  const password = Netlify.env.get("SITE_PASSWORD") || "garvin";
  const header = request.headers.get("authorization") || "";

  if (header.startsWith("Basic ")) {
    try {
      const decoded = atob(header.slice(6));
      const given = decoded.slice(decoded.indexOf(":") + 1);
      if (given === password) {
        const res = await context.next();
        res.headers.set("X-Robots-Tag", "noindex, nofollow");
        return res;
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
};

export const config = { path: "/*" };
