const PASSWORD = "garvin";
const COOKIE = "pk_auth=1";

function gateHTML(error) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>PokemonCity — Welcome, Trainer</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');
    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #0d0d14;
      font-family: "Inter", system-ui, sans-serif;
      padding: 1.5rem;
      overflow: hidden;
    }

    /* Background orbs */
    body::before, body::after {
      content: "";
      position: fixed;
      border-radius: 50%;
      filter: blur(100px);
      pointer-events: none;
      z-index: 0;
    }
    body::before {
      width: 500px; height: 500px;
      background: #cc1a1a;
      top: -150px; right: -100px;
      opacity: 0.25;
    }
    body::after {
      width: 400px; height: 400px;
      background: #2b59c3;
      bottom: -100px; left: -100px;
      opacity: 0.2;
    }

    .card {
      position: relative; z-index: 1;
      background: #16171f;
      border: 1.5px solid rgba(255,255,255,0.08);
      border-radius: 24px;
      padding: 48px 40px 40px;
      max-width: 400px;
      width: 100%;
      text-align: center;
      box-shadow: 0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04);
    }

    /* CSS Pokéball */
    .ball {
      width: 80px; height: 80px;
      border-radius: 50%;
      border: 4px solid #111;
      margin: 0 auto 28px;
      position: relative;
      overflow: hidden;
      animation: wobble 3s ease-in-out infinite;
      box-shadow: 0 8px 32px rgba(204,26,26,0.4), 0 2px 8px rgba(0,0,0,0.5);
    }
    .ball-top { position: absolute; top: 0; left: 0; right: 0; height: 50%; background: #cc1a1a; }
    .ball-bottom { position: absolute; bottom: 0; left: 0; right: 0; height: 50%; background: #f0f0f0; }
    .ball-line {
      position: absolute; top: 50%; left: 0; right: 0;
      height: 4px; background: #111;
      transform: translateY(-50%); z-index: 2;
    }
    .ball-btn {
      position: absolute; top: 50%; left: 50%;
      width: 20px; height: 20px; border-radius: 50%;
      background: #fff; border: 4px solid #111;
      transform: translate(-50%, -50%); z-index: 3;
      box-shadow: 0 0 0 3px rgba(255,255,255,0.15);
    }
    @keyframes wobble {
      0%, 100% { transform: rotate(0deg); }
      20% { transform: rotate(-8deg); }
      40% { transform: rotate(8deg); }
      60% { transform: rotate(-4deg); }
      80% { transform: rotate(4deg); }
    }
    ${error ? ".ball { animation: shake 0.4s ease; } @keyframes shake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-8px)} 40%{transform:translateX(8px)} 60%{transform:translateX(-6px)} 80%{transform:translateX(6px)} }" : ""}

    .logo-text {
      font-size: 13px; font-weight: 700; letter-spacing: .1em;
      text-transform: uppercase; color: rgba(255,255,255,0.35);
      margin-bottom: 10px;
    }
    h1 {
      font-size: 1.75rem; font-weight: 800; color: #fff;
      letter-spacing: -0.03em; margin-bottom: 6px;
    }
    .sub { font-size: 14px; color: rgba(255,255,255,0.4); margin-bottom: 32px; }

    input[type="password"] {
      width: 100%;
      padding: 14px 20px;
      background: rgba(255,255,255,0.06);
      border: 1.5px solid rgba(255,255,255,0.1);
      border-radius: 999px;
      font-size: 15px;
      font-family: inherit;
      color: #fff;
      outline: none;
      text-align: center;
      letter-spacing: 3px;
      transition: border-color 0.2s, background 0.2s;
      margin-bottom: 10px;
    }
    input[type="password"]:focus {
      border-color: #cc1a1a;
      background: rgba(204,26,26,0.08);
    }
    input[type="password"]::placeholder { letter-spacing: 0; color: rgba(255,255,255,0.25); }

    .error {
      color: #ff6b6b; font-size: 13px; font-weight: 600;
      margin-bottom: 10px; display: flex; align-items: center;
      justify-content: center; gap: 6px;
    }

    button {
      width: 100%;
      padding: 14px;
      background: #cc1a1a;
      color: #fff;
      border: none;
      border-radius: 999px;
      font-size: 15px;
      font-weight: 700;
      font-family: inherit;
      cursor: pointer;
      transition: filter 0.2s, transform 0.1s;
      box-shadow: 0 4px 20px rgba(204,26,26,0.4);
      letter-spacing: .02em;
    }
    button:hover { filter: brightness(1.15); transform: translateY(-1px); }
    button:active { transform: scale(0.97); }

    .footer-note {
      margin-top: 24px;
      font-size: 12px;
      color: rgba(255,255,255,0.2);
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="ball">
      <div class="ball-top"></div>
      <div class="ball-bottom"></div>
      <div class="ball-line"></div>
      <div class="ball-btn"></div>
    </div>
    <div class="logo-text">PokemonCity</div>
    <h1>Welcome, Trainer.</h1>
    <p class="sub">Enter the password to access the site.</p>
    <form method="POST" action="/auth">
      <input type="password" name="password" placeholder="Password" autofocus autocomplete="current-password" />
      ${error ? '<p class="error">⚡ Wrong password — try again.</p>' : ""}
      <button type="submit">Enter the City →</button>
    </form>
    <p class="footer-note">Private preview · Coming soon to everyone</p>
  </div>
  <script>
    document.querySelector('form').addEventListener('submit', function() {
      try {
        var c = new (window.AudioContext || window.webkitAudioContext)();
        [523,659,784].forEach(function(f,i) {
          var o = c.createOscillator(), g = c.createGain();
          o.connect(g); g.connect(c.destination);
          o.type = 'square'; o.frequency.value = f;
          g.gain.setValueAtTime(0.08, c.currentTime + i*0.07);
          g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + i*0.07 + 0.12);
          o.start(c.currentTime + i*0.07);
          o.stop(c.currentTime + i*0.07 + 0.13);
        });
      } catch(e) {}
    });
  </script>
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
