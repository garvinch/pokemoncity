const PASSWORD = "garvin";
const COOKIE = "pk_auth=1";

function gateHTML(error) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>PokemonCity — Welcome, Trainer!</title>
  <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      min-height: 100vh;
      font-family: "Inter", sans-serif;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 20px;
      position: relative;
    }

    /* ── Sky & ground ── */
    .sky {
      position: fixed; inset: 0;
      background: linear-gradient(to bottom, #05082b 0%, #0d1b5e 55%, #1a3a6b 70%, #2d5a1b 70%, #3a7a22 80%, #4a9a2a 100%);
      z-index: 0;
    }

    /* ── Stars ── */
    .stars {
      position: fixed; top: 0; left: 0; width: 100%; height: 65%;
      z-index: 1; pointer-events: none;
    }
    .star {
      position: absolute; background: #fff; border-radius: 50%;
      animation: twinkle var(--d, 2s) ease-in-out infinite alternate;
    }
    @keyframes twinkle { from { opacity: 0.2; transform: scale(0.8); } to { opacity: 1; transform: scale(1.2); } }

    /* ── Moon ── */
    .moon {
      position: fixed; top: 48px; right: 10%;
      width: 64px; height: 64px; border-radius: 50%;
      background: radial-gradient(circle at 35% 35%, #fffde7, #fff9c4);
      box-shadow: 0 0 24px rgba(255,249,196,.8), 0 0 60px rgba(255,249,196,.3);
      z-index: 2;
    }

    /* ── Clouds ── */
    .cloud {
      position: fixed; border-radius: 999px; background: rgba(255,255,255,0.08);
      z-index: 2; animation: drift var(--d, 60s) linear infinite;
    }
    @keyframes drift { from { transform: translateX(-200px); } to { transform: translateX(calc(100vw + 200px)); } }

    /* ── Large Pokéball ── */
    .pokeball-wrap {
      position: fixed; top: 10%; left: 50%; transform: translateX(-50%);
      z-index: 3; animation: float 4s ease-in-out infinite;
    }
    @keyframes float { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(-18px)} }

    .pokeball {
      width: 140px; height: 140px; border-radius: 50%;
      border: 6px solid #1a1a1a;
      position: relative; overflow: hidden;
      box-shadow: 0 12px 48px rgba(204,26,26,.5), 0 4px 16px rgba(0,0,0,.6), inset 0 2px 4px rgba(255,255,255,.2);
    }
    .pb-top { position: absolute; top: 0; left: 0; right: 0; height: 50%; background: linear-gradient(135deg, #e02020, #cc0000); }
    .pb-top::after { content: ""; position: absolute; top: 10px; left: 20px; width: 30px; height: 12px; background: rgba(255,255,255,.25); border-radius: 999px; transform: rotate(-30deg); }
    .pb-bot { position: absolute; bottom: 0; left: 0; right: 0; height: 50%; background: linear-gradient(135deg, #f5f5f5, #e8e8e8); }
    .pb-line { position: absolute; top: 50%; left: 0; right: 0; height: 7px; background: #1a1a1a; transform: translateY(-50%); z-index: 2; }
    .pb-btn {
      position: absolute; top: 50%; left: 50%;
      width: 28px; height: 28px; border-radius: 50%;
      background: radial-gradient(circle at 35% 35%, #fff, #e0e0e0);
      border: 5px solid #1a1a1a;
      transform: translate(-50%,-50%); z-index: 3;
      box-shadow: 0 0 0 4px rgba(255,255,255,.15), inset 0 2px 4px rgba(0,0,0,.1);
    }

    /* ── Mini floating Pokéballs ── */
    .mini-ball {
      position: fixed; border-radius: 50%; border: 2px solid rgba(26,26,26,.5);
      overflow: hidden; z-index: 2; opacity: 0.35;
      animation: float2 var(--d, 6s) ease-in-out infinite var(--delay, 0s);
    }
    .mini-ball .pb-top { background: #cc0000; }
    .mini-ball .pb-bot { background: #f0f0f0; }
    .mini-ball .pb-line { height: 2px; }
    .mini-ball .pb-btn { width: 8px; height: 8px; border-width: 2px; }
    @keyframes float2 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-12px) rotate(15deg)} }

    /* ── Pikachu SVG ── */
    .pikachu-wrap {
      position: fixed; bottom: 28%; right: 6%;
      z-index: 4; width: 110px;
      animation: pikabounce 1.8s ease-in-out infinite;
      filter: drop-shadow(0 8px 16px rgba(0,0,0,.4));
    }
    @keyframes pikabounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }

    /* ── Bulbasaur ── */
    .bulba-wrap {
      position: fixed; bottom: 28%; left: 6%;
      z-index: 4; width: 90px;
      animation: float2 2.4s ease-in-out infinite;
      filter: drop-shadow(0 8px 16px rgba(0,0,0,.4));
      --d: 2.4s; --delay: 0.6s;
    }

    /* ── Dialog box ── */
    .dialog {
      position: relative; z-index: 10;
      background: #fff;
      border: 5px solid #1a1a1a;
      border-radius: 20px;
      padding: 32px 36px 28px;
      max-width: 420px;
      width: 100%;
      text-align: center;
      box-shadow: 6px 6px 0 #1a1a1a, 0 20px 60px rgba(0,0,0,.5);
      margin-top: 160px;
    }
    .dialog::before {
      content: "";
      position: absolute; inset: 6px;
      border: 2px solid rgba(26,26,26,.12);
      border-radius: 14px;
      pointer-events: none;
    }

    .dialog-badge {
      display: inline-flex; align-items: center; gap: 6px;
      background: #FFCB05; color: #1a1a1a;
      font-family: "Press Start 2P", monospace;
      font-size: 8px; padding: 5px 12px; border-radius: 999px;
      border: 2px solid #1a1a1a; margin-bottom: 16px;
      box-shadow: 2px 2px 0 #1a1a1a;
    }

    h1 {
      font-family: "Press Start 2P", monospace;
      font-size: 15px; color: #1a1a1a;
      line-height: 1.6; margin-bottom: 10px;
    }
    .sub {
      font-size: 13px; color: #666; margin-bottom: 24px; line-height: 1.6;
    }

    input[type="password"] {
      width: 100%;
      padding: 13px 18px;
      background: #f8f8f8;
      border: 3px solid #1a1a1a;
      border-radius: 12px;
      font-size: 18px;
      font-family: "Press Start 2P", monospace;
      color: #1a1a1a;
      outline: none;
      text-align: center;
      letter-spacing: 4px;
      transition: border-color 0.2s, box-shadow 0.2s;
      margin-bottom: 10px;
      box-shadow: 3px 3px 0 #1a1a1a;
    }
    input[type="password"]:focus {
      border-color: #cc0000;
      box-shadow: 3px 3px 0 #cc0000;
    }
    input[type="password"]::placeholder { letter-spacing: 0; font-size: 11px; color: #aaa; font-family: "Inter", sans-serif; }

    .error {
      font-family: "Press Start 2P", monospace;
      font-size: 8px; color: #cc0000; line-height: 1.8;
      margin-bottom: 10px;
    }

    button {
      width: 100%;
      padding: 14px;
      background: #FFCB05;
      color: #1a1a1a;
      border: 3px solid #1a1a1a;
      border-radius: 12px;
      font-family: "Press Start 2P", monospace;
      font-size: 11px;
      cursor: pointer;
      transition: transform 0.1s, box-shadow 0.1s;
      box-shadow: 4px 4px 0 #1a1a1a;
      letter-spacing: .05em;
    }
    button:hover { transform: translate(-1px,-1px); box-shadow: 5px 5px 0 #1a1a1a; }
    button:active { transform: translate(2px,2px); box-shadow: 2px 2px 0 #1a1a1a; }

    .footer-note {
      margin-top: 18px;
      font-family: "Press Start 2P", monospace;
      font-size: 7px; color: #aaa; line-height: 2;
    }

    /* ── Grass decoration ── */
    .grass-line {
      position: fixed; bottom: 0; left: 0; right: 0;
      height: 28%; z-index: 1;
      background: linear-gradient(to bottom, #4a9a2a, #3a7a22);
    }
    .grass-line::before {
      content: "";
      position: absolute; top: -12px; left: 0; right: 0; height: 24px;
      background: repeating-linear-gradient(90deg, #5ab52e 0px, #5ab52e 20px, #4a9a2a 20px, #4a9a2a 40px);
      clip-path: polygon(0% 100%, 2.5% 0%, 5% 100%, 7.5% 0%, 10% 100%, 12.5% 0%, 15% 100%, 17.5% 0%, 20% 100%, 22.5% 0%, 25% 100%, 27.5% 0%, 30% 100%, 32.5% 0%, 35% 100%, 37.5% 0%, 40% 100%, 42.5% 0%, 45% 100%, 47.5% 0%, 50% 100%, 52.5% 0%, 55% 100%, 57.5% 0%, 60% 100%, 62.5% 0%, 65% 100%, 67.5% 0%, 70% 100%, 72.5% 0%, 75% 100%, 77.5% 0%, 80% 100%, 82.5% 0%, 85% 100%, 87.5% 0%, 90% 100%, 92.5% 0%, 95% 100%, 97.5% 0%, 100% 100%);
    }

    ${error ? `
    .pokeball { animation: shake 0.5s ease !important; }
    @keyframes shake { 0%,100%{transform:translateX(0)} 15%{transform:translateX(-10px) rotate(-8deg)} 30%{transform:translateX(10px) rotate(8deg)} 45%{transform:translateX(-8px) rotate(-5deg)} 60%{transform:translateX(8px) rotate(5deg)} 75%{transform:translateX(-4px)} 90%{transform:translateX(4px)} }
    ` : ""}
  </style>
</head>
<body>

  <!-- Background -->
  <div class="sky"></div>
  <div class="grass-line"></div>

  <!-- Moon -->
  <div class="moon"></div>

  <!-- Stars -->
  <div class="stars">
    <div class="star" style="width:3px;height:3px;top:8%;left:12%;--d:1.8s"></div>
    <div class="star" style="width:2px;height:2px;top:15%;left:28%;--d:2.4s"></div>
    <div class="star" style="width:3px;height:3px;top:5%;left:45%;--d:1.5s"></div>
    <div class="star" style="width:2px;height:2px;top:20%;left:60%;--d:3s"></div>
    <div class="star" style="width:3px;height:3px;top:10%;left:75%;--d:2.1s"></div>
    <div class="star" style="width:2px;height:2px;top:25%;left:88%;--d:1.7s"></div>
    <div class="star" style="width:2px;height:2px;top:35%;left:8%;--d:2.8s"></div>
    <div class="star" style="width:3px;height:3px;top:40%;left:35%;--d:1.4s"></div>
    <div class="star" style="width:2px;height:2px;top:30%;left:52%;--d:2.2s"></div>
    <div class="star" style="width:2px;height:2px;top:18%;left:93%;--d:3.2s"></div>
    <div class="star" style="width:3px;height:3px;top:45%;left:70%;--d:1.9s"></div>
    <div class="star" style="width:2px;height:2px;top:12%;left:3%;--d:2.6s"></div>
  </div>

  <!-- Clouds -->
  <div class="cloud" style="width:120px;height:30px;top:20%;--d:70s;opacity:0.06"></div>
  <div class="cloud" style="width:80px;height:20px;top:32%;--d:90s;opacity:0.05;animation-delay:-30s"></div>

  <!-- Mini Pokéballs in background -->
  <div class="mini-ball" style="width:32px;height:32px;top:20%;left:8%;--d:5s;--delay:0s">
    <div class="pb-top"></div><div class="pb-bot"></div><div class="pb-line"></div><div class="pb-btn"></div>
  </div>
  <div class="mini-ball" style="width:24px;height:24px;top:38%;right:12%;--d:7s;--delay:1s">
    <div class="pb-top"></div><div class="pb-bot"></div><div class="pb-line"></div><div class="pb-btn"></div>
  </div>
  <div class="mini-ball" style="width:20px;height:20px;top:55%;left:18%;--d:6s;--delay:2s">
    <div class="pb-top"></div><div class="pb-bot"></div><div class="pb-line"></div><div class="pb-btn"></div>
  </div>

  <!-- Large Pokéball -->
  <div class="pokeball-wrap">
    <div class="pokeball">
      <div class="pb-top"></div>
      <div class="pb-bot"></div>
      <div class="pb-line"></div>
      <div class="pb-btn"></div>
    </div>
  </div>

  <!-- Pikachu SVG (right) -->
  <div class="pikachu-wrap">
    <svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
      <!-- Tail -->
      <polygon points="85,90 100,65 90,55 100,38 86,42 90,58 80,78" fill="#FFCB05" stroke="#c8960c" stroke-width="1.5" stroke-linejoin="round"/>
      <polygon points="100,38 86,42 95,36" fill="#1a1a1a"/>
      <!-- Body -->
      <ellipse cx="50" cy="88" rx="30" ry="24" fill="#FFCB05" stroke="#c8960c" stroke-width="1.5"/>
      <!-- Belly -->
      <ellipse cx="50" cy="92" rx="16" ry="12" fill="#f5e6a3"/>
      <!-- Arms -->
      <ellipse cx="22" cy="82" rx="9" ry="6" fill="#FFCB05" stroke="#c8960c" stroke-width="1.5" transform="rotate(-20,22,82)"/>
      <ellipse cx="78" cy="82" rx="9" ry="6" fill="#FFCB05" stroke="#c8960c" stroke-width="1.5" transform="rotate(20,78,82)"/>
      <!-- Feet -->
      <ellipse cx="38" cy="109" rx="12" ry="7" fill="#FFCB05" stroke="#c8960c" stroke-width="1.5"/>
      <ellipse cx="62" cy="109" rx="12" ry="7" fill="#FFCB05" stroke="#c8960c" stroke-width="1.5"/>
      <!-- Head -->
      <circle cx="50" cy="46" r="30" fill="#FFCB05" stroke="#c8960c" stroke-width="1.5"/>
      <!-- Left ear -->
      <polygon points="24,22 16,2 36,16" fill="#FFCB05" stroke="#c8960c" stroke-width="1.5" stroke-linejoin="round"/>
      <polygon points="25,20 19,6 33,15" fill="#1a1a1a"/>
      <!-- Right ear -->
      <polygon points="76,22 84,2 64,16" fill="#FFCB05" stroke="#c8960c" stroke-width="1.5" stroke-linejoin="round"/>
      <polygon points="75,20 81,6 67,15" fill="#1a1a1a"/>
      <!-- Eyes -->
      <circle cx="38" cy="43" r="6" fill="#1a1a1a"/>
      <circle cx="62" cy="43" r="6" fill="#1a1a1a"/>
      <circle cx="40" cy="41" r="2.5" fill="white"/>
      <circle cx="64" cy="41" r="2.5" fill="white"/>
      <!-- Cheeks -->
      <circle cx="27" cy="54" r="8" fill="#FF6B6B" opacity="0.9"/>
      <circle cx="73" cy="54" r="8" fill="#FF6B6B" opacity="0.9"/>
      <!-- Nose -->
      <ellipse cx="50" cy="50" rx="2.5" ry="2" fill="#1a1a1a"/>
      <!-- Smile -->
      <path d="M 42 57 Q 50 64 58 57" stroke="#1a1a1a" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>
  </div>

  <!-- Bulbasaur SVG (left) -->
  <div class="bulba-wrap">
    <svg viewBox="0 0 90 110" xmlns="http://www.w3.org/2000/svg">
      <!-- Bulb on back -->
      <ellipse cx="45" cy="38" rx="22" ry="20" fill="#48a830" stroke="#2d6b1e" stroke-width="1.5"/>
      <ellipse cx="45" cy="30" rx="14" ry="12" fill="#5cc83c" stroke="#2d6b1e" stroke-width="1"/>
      <line x1="45" y1="18" x2="45" y2="38" stroke="#2d6b1e" stroke-width="1.5"/>
      <line x1="34" y1="22" x2="45" y2="38" stroke="#2d6b1e" stroke-width="1.2"/>
      <line x1="56" y1="22" x2="45" y2="38" stroke="#2d6b1e" stroke-width="1.2"/>
      <!-- Body -->
      <ellipse cx="45" cy="78" rx="30" ry="24" fill="#78c850" stroke="#4a8c30" stroke-width="1.5"/>
      <!-- Spots -->
      <circle cx="30" cy="80" r="5" fill="#5aaa3c" opacity="0.6"/>
      <circle cx="60" cy="75" r="4" fill="#5aaa3c" opacity="0.6"/>
      <circle cx="55" cy="88" r="3.5" fill="#5aaa3c" opacity="0.6"/>
      <!-- Legs -->
      <ellipse cx="30" cy="98" rx="10" ry="7" fill="#78c850" stroke="#4a8c30" stroke-width="1.5"/>
      <ellipse cx="60" cy="98" rx="10" ry="7" fill="#78c850" stroke="#4a8c30" stroke-width="1.5"/>
      <!-- Head -->
      <circle cx="45" cy="54" r="24" fill="#78c850" stroke="#4a8c30" stroke-width="1.5"/>
      <!-- Eyes -->
      <circle cx="36" cy="50" r="6" fill="#f0f0f0" stroke="#1a1a1a" stroke-width="1.5"/>
      <circle cx="54" cy="50" r="6" fill="#f0f0f0" stroke="#1a1a1a" stroke-width="1.5"/>
      <circle cx="37" cy="49" r="3.5" fill="#c03838"/>
      <circle cx="55" cy="49" r="3.5" fill="#c03838"/>
      <circle cx="38" cy="48" r="1.5" fill="white"/>
      <circle cx="56" cy="48" r="1.5" fill="white"/>
      <!-- Nostrils -->
      <circle cx="42" cy="57" r="1.5" fill="#4a8c30"/>
      <circle cx="48" cy="57" r="1.5" fill="#4a8c30"/>
      <!-- Mouth -->
      <path d="M 37 62 Q 45 68 53 62" stroke="#4a8c30" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>
  </div>

  <!-- Dialog Box -->
  <div class="dialog">
    <div class="dialog-badge">⚡ POKEMONCITY</div>
    <h1>Welcome,<br>Trainer!</h1>
    <p class="sub">Enter the secret password to access the city.</p>
    <form method="POST" action="/auth">
      <input type="password" name="password" placeholder="Enter password..." autofocus autocomplete="current-password" />
      ${error ? '<p class="error">✗ Wrong password!<br>Try again, Trainer.</p>' : ""}
      <button type="submit">▶ ENTER THE CITY</button>
    </form>
    <p class="footer-note">🔒 Private preview</p>
  </div>

  <script>
    document.querySelector('form').addEventListener('submit', function() {
      try {
        var c = new (window.AudioContext || window.webkitAudioContext)();
        [523,659,784,1047].forEach(function(f,i) {
          var o = c.createOscillator(), g = c.createGain();
          o.connect(g); g.connect(c.destination);
          o.type = 'square'; o.frequency.value = f;
          g.gain.setValueAtTime(0.07, c.currentTime + i*0.08);
          g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + i*0.08 + 0.15);
          o.start(c.currentTime + i*0.08);
          o.stop(c.currentTime + i*0.08 + 0.16);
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
