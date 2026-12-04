(function () {
  var PRODUCTS = window.PRODUCTS || [];
  var CATEGORIES = window.CATEGORIES || [];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Affiliate links: open in new tab, marked sponsored (Google's guidance for paid links)
  function linkAttrs(p) {
    var href = p.url && p.url !== "#" ? p.url : "#";
    return 'href="' + esc(href) + '" target="_blank" rel="sponsored nofollow noopener"' +
      ' data-product="' + esc(p.id) + '"';
  }

  function card(p) {
    var media = p.image
      ? '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy">'
      : '<span class="ph" aria-hidden="true">' + esc(p.emoji || "🛍️") + "</span>";
    return (
      '<article class="card">' +
        '<div class="card-media' + (p.image ? " has-img" : "") + '">' + media + (p.badge ? '<span class="badge">' + esc(p.badge) + "</span>" : "") + "</div>" +
        '<div class="card-body">' +
          '<span class="card-cat">' + esc(p.category) + "</span>" +
          "<h3>" + esc(p.name) + "</h3>" +
          "<p>" + esc(p.blurb) + "</p>" +
          '<a class="btn btn-primary" ' + linkAttrs(p) + ">Check price at " + esc(p.retailer) + " ↗</a>" +
        "</div>" +
      "</article>"
    );
  }

  // ----- Catalog page / homepage grid -----
  var grid = document.getElementById("grid");
  if (grid) {
    var filters = document.getElementById("filters");
    var search = document.getElementById("search");
    var limit = parseInt(grid.getAttribute("data-limit") || "0", 10);
    var state = { cat: "All", q: "" };

    // Pre-select category from ?cat= in the URL
    try {
      var urlCat = new URLSearchParams(location.search).get("cat");
      if (urlCat) state.cat = urlCat;
    } catch (e) {}

    if (filters) {
      var cats = ["All"].concat(CATEGORIES.map(function (c) { return c.name; }));
      filters.insertAdjacentHTML("afterbegin", cats.map(function (c) {
        return '<button type="button" class="chip" data-cat="' + esc(c) + '" aria-pressed="' + (c === state.cat) + '">' + esc(c) + "</button>";
      }).join(""));
      filters.addEventListener("click", function (e) {
        var b = e.target.closest(".chip");
        if (!b) return;
        state.cat = b.getAttribute("data-cat");
        filters.querySelectorAll(".chip").forEach(function (x) {
          x.setAttribute("aria-pressed", String(x === b));
        });
        render();
      });
    }
    if (search) {
      search.addEventListener("input", function () { state.q = search.value.trim().toLowerCase(); render(); });
    }

    function render() {
      var list = PRODUCTS.filter(function (p) {
        var okCat = state.cat === "All" || p.category === state.cat;
        var okQ = !state.q || (p.name + " " + p.blurb + " " + p.category).toLowerCase().indexOf(state.q) !== -1;
        return okCat && okQ;
      });
      if (limit) {
        list = list.slice().sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); }).slice(0, limit);
      }
      grid.innerHTML = list.length ? list.map(card).join("") : '<p class="empty">Nothing matches that yet — try another category.</p>';
    }
    render();
  }

  // ----- Category tiles (homepage) -----
  var catWrap = document.getElementById("cats");
  if (catWrap) {
    catWrap.innerHTML = CATEGORIES.map(function (c) {
      return '<a class="cat-tile" href="/shop.html?cat=' + encodeURIComponent(c.name) + '">' +
        '<span aria-hidden="true">' + esc(c.emoji) + "</span><strong>" + esc(c.name) + "</strong><small>" + esc(c.note) + "</small></a>";
    }).join("");
  }

  // ----- In-article picks: <a data-pick="plush-8"> gets its link from products.js -----
  document.querySelectorAll("[data-pick]").forEach(function (el) {
    var p = PRODUCTS.find(function (x) { return x.id === el.getAttribute("data-pick"); });
    if (!p) return;
    el.setAttribute("href", p.url || "#");
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "sponsored nofollow noopener");
    if (!el.textContent.trim()) el.textContent = "Check price at " + p.retailer + " ↗";
    var box = el.closest(".pick");
    var ph = box && box.querySelector(".ph");
    if (ph && p.image) {
      ph.innerHTML = '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy">';
      ph.classList.add("has-img");
    }
  });

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
