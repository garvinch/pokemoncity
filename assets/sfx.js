/* PokemonCity — Sound Effects (Web Audio API, no files needed) */
(function () {
  var ctx;

  function ac() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    // Resume on first user gesture (browser autoplay policy)
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, dur, type, vol, startFreq) {
    try {
      var c = ac();
      var osc = c.createOscillator();
      var gain = c.createGain();
      osc.connect(gain);
      gain.connect(c.destination);
      osc.type = type || "square";
      if (startFreq) {
        osc.frequency.setValueAtTime(startFreq, c.currentTime);
        osc.frequency.exponentialRampToValueAtTime(freq, c.currentTime + dur * 0.5);
      } else {
        osc.frequency.setValueAtTime(freq, c.currentTime);
      }
      gain.gain.setValueAtTime(vol || 0.12, c.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
      osc.start(c.currentTime);
      osc.stop(c.currentTime + dur + 0.01);
    } catch (e) {}
  }

  var SFX = {
    // Crisp UI click — buttons, nav
    click: function () {
      tone(900, 0.07, "square", 0.1);
    },

    // Soft pop — filter chips, toggles
    pop: function () {
      tone(500, 0.06, "sine", 0.15);
      setTimeout(function () { tone(700, 0.05, "sine", 0.1); }, 40);
    },

    // Category tile select — ascending two-note
    select: function () {
      tone(523, 0.1, "square", 0.12);
      setTimeout(function () { tone(784, 0.12, "square", 0.1); }, 80);
    },

    // Success / form submit — 4-note ascending chime
    success: function () {
      var notes = [523, 659, 784, 1047];
      notes.forEach(function (f, i) {
        setTimeout(function () { tone(f, 0.18, "square", 0.1); }, i * 70);
      });
    },

    // Card hover — tiny tick
    tick: function () {
      tone(1200, 0.03, "sine", 0.05);
    },

    // Error / wrong input — descending wah
    error: function () {
      tone(300, 0.15, "sawtooth", 0.12, 500);
    },
  };

  // ── Button & nav clicks ──
  document.addEventListener("click", function (e) {
    var el = e.target.closest(".btn, .nav a, .logo");
    if (el) { SFX.click(); return; }

    var chip = e.target.closest(".chip");
    if (chip) { SFX.pop(); return; }

    var cat = e.target.closest(".cat-tile");
    if (cat) { SFX.select(); return; }

    var card = e.target.closest(".card, .guide-card");
    if (card) { SFX.click(); return; }
  }, true);

  // ── Form submit ──
  document.addEventListener("submit", function (e) {
    var input = e.target.querySelector('input[type="email"]');
    if (input && input.value) SFX.success();
  });

  // ── Password gate form ──
  var pwForm = document.querySelector('form[action="/auth"]');
  if (pwForm) {
    pwForm.addEventListener("submit", function () { SFX.select(); });
  }

  // ── Card hover ──
  document.addEventListener("mouseover", function (e) {
    if (e.target.closest && e.target.closest(".card, .cat-tile")) {
      // Throttle so it doesn't spam
      if (!SFX._hoverThrottle) {
        SFX.tick();
        SFX._hoverThrottle = true;
        setTimeout(function () { SFX._hoverThrottle = false; }, 100);
      }
    }
  });
})();
