export default {
  async fetch(request, env) {
    const password = "garvin";
    const header = request.headers.get("authorization") || "";

    if (header.startsWith("Basic ")) {
      try {
        const decoded = atob(header.slice(6));
        if (decoded.slice(decoded.indexOf(":") + 1) === password) {
          return env.ASSETS.fetch(request);
        }
      } catch (e) {}
    }

    return new Response(
      `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>PokemonCity — Coming Soon</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: #0a0a0a;
      color: #fff;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      text-align: center;
      padding: 2rem;
    }
    h1 { font-size: 3rem; font-weight: 800; letter-spacing: -2px; margin-bottom: 1rem; }
    p { font-size: 1.2rem; color: #aaa; max-width: 400px; }
    .ball { font-size: 4rem; margin-bottom: 1.5rem; }
  </style>
</head>
<body>
  <div class="ball">⚪</div>
  <h1>Coming Soon...</h1>
  <p>Something exciting is on its way. Check back soon!</p>
</body>
</html>`,
      {
        status: 401,
        headers: {
          "WWW-Authenticate": 'Basic realm="PokemonCity", charset="UTF-8"',
          "Content-Type": "text/html;charset=UTF-8",
          "Cache-Control": "no-store",
        },
      }
    );
  },
};
