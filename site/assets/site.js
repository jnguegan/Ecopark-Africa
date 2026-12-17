/* EcoPark Africa — site behaviour */
(function () {
  var EP = window.EP || { lang: "en", t: {} };
  var T = EP.t;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* header state */
  var hdr = $(".hdr");
  function onScroll() { if (hdr) hdr.classList.toggle("scrolled", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* menu */
  var menu = $("#menu"), openBtn = $(".menu-btn"), closeBtn = $(".menu-close");
  function setMenu(open) {
    if (!menu) return;
    menu.classList.toggle("open", open);
    menu.setAttribute("aria-hidden", open ? "false" : "true");
    openBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
    $$(".menu-nav li", menu).forEach(function (li, i) { li.style.transitionDelay = open ? (60 + i * 35) + "ms" : "0ms"; });
    if (open) closeBtn.focus(); else openBtn.focus();
  }
  if (openBtn) openBtn.addEventListener("click", function () { setMenu(true); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu && menu.classList.contains("open")) setMenu(false); });

  /* respect reduced motion: no autoplaying banner video */
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    $$(".hero-bg video").forEach(function (v) { v.removeAttribute("autoplay"); v.pause(); });
  }

  /* reveal on scroll */
  var rv = $$(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add("in"); });

  /* helpers */
  function tx(v) {
    if (v == null) return "";
    if (typeof v === "object" && !Array.isArray(v)) return v[EP.lang] || v.en || "";
    return String(v);
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function media(src, alt) {
    return src ? '<div class="media"><img src="' + esc(src) + '" alt="' + esc(alt || "") + '" loading="lazy"></div>'
      : '<div class="media"><div class="ph"></div></div>';
  }
  function getJSON(url, cb) {
    fetch(url, { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : []; }).then(cb).catch(function () { cb([]); });
  }

  /* catalogues (plants / wildlife) */
  $$("[data-catalogue]").forEach(function (box) {
    var kind = box.getAttribute("data-catalogue");
    var grid = $(".cat-grid", box), empty = $(".empty", box), q = $("input", box), sel = $("select", box), dlg = $("dialog", box);
    getJSON("/data/" + kind + ".json", function (items) {
      items = (items || []).filter(function (it) { return it.verified !== false; });
      if (!items.length) { $(".cat-tools", box).hidden = true; empty.hidden = false; return; }
      var groups = {};
      items.forEach(function (it) { var g = tx(it.group); if (g) groups[g] = 1; });
      Object.keys(groups).sort().forEach(function (g) { var o = document.createElement("option"); o.value = g; o.textContent = g; sel.appendChild(o); });
      if (!Object.keys(groups).length) sel.hidden = true;
      function render() {
        var term = (q.value || "").toLowerCase().trim(), g = sel.value;
        var list = items.filter(function (it) {
          if (g && tx(it.group) !== g) return false;
          if (!term) return true;
          return [tx(it.common), it.scientific, tx(it.local), tx(it.group), tx(it.habitat)].join(" ").toLowerCase().indexOf(term) > -1;
        });
        grid.innerHTML = list.map(function (it, i) {
          return '<button type="button" class="cat-item" data-i="' + items.indexOf(it) + '">' + media(it.photo, tx(it.common)) +
            '<div class="t"><h3>' + esc(tx(it.common)) + '</h3><i>' + esc(it.scientific || "") + "</i></div></button>";
        }).join("") || '<p class="lead">' + esc(T.cat_none) + "</p>";
      }
      grid.addEventListener("click", function (e) {
        var b = e.target.closest(".cat-item"); if (!b) return;
        var it = items[+b.getAttribute("data-i")];
        var rows = (T.cat_fields || []).map(function (f) {
          var v = it[f[0]]; v = Array.isArray(v) ? v.map(tx).join(", ") : tx(v);
          return v ? "<dt>" + esc(f[1]) + "</dt><dd>" + esc(v) + "</dd>" : "";
        }).join("");
        dlg.innerHTML = '<button class="x" type="button" aria-label="' + esc(T.close) + '">&times;</button>' + media(it.photo, tx(it.common)) +
          '<div class="pbody"><h3>' + esc(tx(it.common)) + '</h3><i>' + esc(it.scientific || "") + "</i><dl>" + rows + "</dl>" +
          (kind === "plants" ? '<p class="form-note" style="margin-top:22px">' + esc(T.cat_safety) + "</p>" : "") + "</div>";
        $(".x", dlg).addEventListener("click", function () { dlg.close(); });
        dlg.showModal();
      });
      dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
      q.addEventListener("input", render); sel.addEventListener("change", render);
      empty.hidden = true; render();
    });
  });

  /* development journal */
  $$("[data-journal]").forEach(function (box) {
    var limit = +box.getAttribute("data-limit") || 0;
    getJSON("/data/journal.json", function (items) {
      items = (items || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : (a.date > b.date ? -1 : 0); });
      if (limit) items = items.slice(0, limit);
      if (!items.length) { box.innerHTML = '<p class="lead">' + esc(T.j_empty) + "</p>"; return; }
      var fmt = new Intl.DateTimeFormat(EP.lang, { day: "numeric", month: "long", year: "numeric" });
      box.innerHTML = items.map(function (it) {
        var body = tx(it.body).split(/\n\n+/).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
        return '<article class="entry"><div><time datetime="' + esc(it.date) + '">' + esc(fmt.format(new Date(it.date + "T12:00:00"))) + "</time>" +
          (it.category ? '<br><span class="tag">' + esc(tx(it.category)) + "</span>" : "") + "</div><div><h3>" + esc(tx(it.title)) + "</h3>" + body + "</div></article>";
      }).join("");
    });
  });

  /* gallery */
  $$("[data-gallery]").forEach(function (box) {
    var tabs = $(".g-tabs", box), grid = $(".g-grid", box), cats = $(".g-cats", box);
    getJSON("/data/gallery.json", function (items) {
      items = items || [];
      if (!items.length) return; // category preview stays visible
      cats.hidden = true; tabs.hidden = false; grid.hidden = false;
      function render(c) {
        grid.innerHTML = items.filter(function (it) { return !c || it.category === c; }).map(function (it) {
          var m = it.video ? '<div class="media"><video src="' + esc(it.video) + '"' + (it.poster ? ' poster="' + esc(it.poster) + '"' : '') + ' controls muted playsinline preload="none"></video></div>' : media(it.src, tx(it.caption));
          if (it.concept) m = m.replace('<div class="media">', '<div class="media"><span class="badge">' + esc(T.concept) + "</span>");
          return "<figure>" + m + (it.caption ? "<figcaption>" + esc(tx(it.caption)) + "</figcaption>" : "") + "</figure>";
        }).join("");
      }
      tabs.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        $$("button", tabs).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        render(b.getAttribute("data-c"));
      });
      render("");
    });
  });
})();
