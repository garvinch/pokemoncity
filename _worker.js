const PASSWORD = "garvin";
const COOKIE = "pk_auth=1";

function gateHTML(error) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>PokemonCity</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #0a0a0a;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      padding: 1rem;
    }
    .modal {
      background: #fff;
      color: #111;
      border-radius: 16px;
      padding: 48px 40px;
      max-width: 400px;
      width: 100%;
      text-align: center;
      box-shadow: 0 24px 80px rgba(0,0,0,0.5);
    }
    h1 { font-size: 2rem; font-weight: 700; margin-bottom: 8px; letter-spacing: -0.5px; }
    .sub { font-size: 1rem; color: #555; margin-bottom: 32px; }
    input[type="password"] {
      width: 100%;
      padding: 14px 18px;
      border: 1.5px solid #e0e0e0;
      border-radius: 999px;
      font-size: 15px;
      font-family: inherit;
      outline: none;
      text-align: center;
      letter-spacing: 2px;
      transition: border-color 0.2s;
      margin-bottom: 12px;
    }
    input[type="password"]:focus { border-color: #111; }
    input[type="password"]::placeholder { letter-spacing: 0; color: #aaa; }
    .error { color: #e8452c; font-size: 13px; margin-bottom: 10px; }
    button {
      width: 100%;
      padding: 14px;
      background: #111;
      color: #fff;
      border: none;
      border-radius: 999px;
      font-size: 15px;
      font-weight: 600;
      font-family: inherit;
      cursor: pointer;
      transition: background 0.2s, transform 0.1s;
    }
    button:hover { background: #333; }
    button:active { transform: scale(0.98); }
  </style>
  <script>
    // Tiny inline SFX for the gate page
    window.addEventListener('click', function(e) {
      try {
        var c = new (window.AudioContext || window.webkitAudioContext)();
        var o = c.createOscillator(), g = c.createGain();
        o.connect(g); g.connect(c.destination);
        o.type = 'square'; o.frequency.value = 800;
        g.gain.setValueAtTime(0.1, c.currentTime);
        g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.08);
        o.start(); o.stop(c.currentTime + 0.09);
      } catch(e) {}
    });
  </script>
</head>
<body>
  <div class="modal">
    <h1>Welcome.</h1>
    <p class="sub">Enter the password to continue.</p>
    <form method="POST" action="/auth">
      <input type="password" name="password" placeholder="Password" autofocus autocomplete="current-password" />
      ${error ? '<p class="error">Incorrect password. Try again.</p>' : ""}
      <button type="submit">Enter</button>
    </form>
  </div>
</body>
</html>`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cookie = request.headers.get("cookie") || "";
    const authed = cookie.includes(COOKIE);

    // Handle password form submission
    if (request.method === "POST" && url.pathname === "/auth") {
      const body = await request.formData();
      const pw = (body.get("password") || "").trim();
      if (pw === PASSWORD) {
        return new Response(null, {
          status: 302,
          headers: {
            "Location": "/",
            "Set-Cookie": "pk_auth=1; Path=/; Max-Age=604800; HttpOnly; SameSite=Lax",
            "Cache-Control": "no-store",
          },
        });
      }
      return new Response(gateHTML(true), {
        status: 401,
        headers: { "Content-Type": "text/html;charset=UTF-8", "Cache-Control": "no-store" },
      });
    }

    // Authenticated — serve the site
    if (authed) {
      return env.ASSETS.fetch(request);
    }

    // Not authenticated — show gate
    return new Response(gateHTML(false), {
      status: 200,
      headers: { "Content-Type": "text/html;charset=UTF-8", "Cache-Control": "no-store" },
    });
  },
};
