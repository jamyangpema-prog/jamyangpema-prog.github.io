/* ==========================================================================
   main.js: navigation, timeline tabs, project gallery and case studies,
   scroll effects, contact form. No dependencies.
   ========================================================================== */
(function () {
  "use strict";

  /* Set to false once you have added your own photos, to hide the
     "add your photo here" file-path hints inside the placeholders. */
  var SHOW_PLACEHOLDER_HINTS = true;

  var EMAIL = "jamyang.pema@gmail.com";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* ---------- Footer year ---------- */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Header state + back to top ---------- */
  var header = $(".site-header");
  var toTop = $("[data-to-top]");
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 12);
    if (toTop) toTop.classList.toggle("is-visible", y > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) {
    toTop.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      var brand = $(".brand");
      if (brand) brand.focus({ preventScroll: true });
    });
  }

  /* ---------- Mobile navigation ---------- */
  var navToggle = $(".nav-toggle");
  var nav = $("#site-nav");
  function setNav(open) {
    if (!navToggle || !nav) return;
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  }
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      setNav(navToggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setNav(false); navToggle.focus(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 960) setNav(false); });
  }

  /* ---------- Active section highlighting ---------- */
  var navLinks = $$(".site-nav ul a");
  var sections = navLinks.map(function (a) { return $(a.getAttribute("href")); }).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    var visible = {};
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { visible[en.target.id] = en.isIntersecting ? en.intersectionRatio : 0; });
      var best = null, bestRatio = 0;
      sections.forEach(function (s) { if ((visible[s.id] || 0) > bestRatio) { bestRatio = visible[s.id]; best = s.id; } });
      if (best) navLinks.forEach(function (a) {
        var on = a.getAttribute("href") === "#" + best;
        a.classList.toggle("is-active", on);
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: [0, .01, .25, .5, 1] });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Reveal on scroll (content stays visible without JS) ---------- */
  function setupReveal(root) {
    var items = $$(".reveal", root || document).filter(function (el) { return !el.classList.contains("is-revealed") && !el.classList.contains("is-pending"); });
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    var vh = window.innerHeight || 800;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-revealed");
          en.target.classList.remove("is-pending");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.95) return;           // already on screen: leave as is
      el.classList.add("is-pending");
      io.observe(el);
    });
  }

  /* ---------- Experience tabs ---------- */
  var tabs = $$(".exp-tab");
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute("aria-controls"));
      if (panel) {
        panel.hidden = !on;
        if (on && !reduceMotion) { panel.classList.remove("is-entering"); void panel.offsetWidth; panel.classList.add("is-entering"); }
      }
    });
    if (focus) tab.focus();
    if (tab.scrollIntoView && window.innerWidth <= 960) {
      try { tab.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduceMotion ? "auto" : "smooth" }); } catch (e) { /* older browsers */ }
    }
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { selectTab(tab, false); });
    tab.addEventListener("keydown", function (e) {
      var k = e.key, n = null;
      if (k === "ArrowDown" || k === "ArrowRight") n = tabs[(i + 1) % tabs.length];
      else if (k === "ArrowUp" || k === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (k === "Home") n = tabs[0];
      else if (k === "End") n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); selectTab(n, true); }
    });
  });

  /* ---------- Projects ---------- */
  var PROJECTS = window.PROJECTS || [];
  var FILTERS = window.PROJECT_FILTERS || [];
  var grid = $("[data-project-grid]");
  var filterBar = $("[data-filters]");
  var filterStatus = $("[data-filter-status]");

  function projectById(id) {
    for (var i = 0; i < PROJECTS.length; i++) if (PROJECTS[i].id === id) return PROJECTS[i];
    return null;
  }

  function cardHTML(p) {
    var img = p.cover || p.drawing;
    var badge = p.cover ? (p.coverNote ? '<span class="pc-badge">Illustration</span>' : "") : '<span class="pc-badge">Schematic</span>';
    var specA = p.value ? { k: "Value", v: p.value } : { k: "Scale", v: p.scale };
    var specB = { k: "Location", v: p.location };
    return (
      '<article class="project-card' + (p.featured ? " is-featured" : "") + (p.wide ? " is-wide" : "") + ' reveal" id="card-' + esc(p.id) + '" data-category="' + esc(p.category) + '">' +
        '<div class="pc-media">' +
          '<img src="' + esc(img) + '" alt="' + esc(p.cover ? p.title : "Illustrative schematic for " + p.title) + '" loading="lazy" decoding="async" width="800" height="500">' +
          '<span class="pc-num">P-' + esc(p.number) + "</span>" + badge +
        "</div>" +
        '<div class="pc-body">' +
          '<p class="pc-cat">' + esc(p.categoryLabel) + "</p>" +
          '<h3 class="pc-title">' + esc(p.title) + "</h3>" +
          '<p class="pc-short">' + esc(p.short) + "</p>" +
          '<dl class="pc-specs">' +
            "<div><dt>" + esc(specB.k) + "</dt><dd>" + esc(specB.v) + "</dd></div>" +
            "<div><dt>" + esc(specA.k) + "</dt><dd>" + esc(specA.v) + "</dd></div>" +
          "</dl>" +
          '<button class="pc-open" type="button" data-open-project="' + esc(p.id) + '" aria-haspopup="dialog">View case study <span aria-hidden="true">→</span></button>' +
        "</div>" +
      "</article>"
    );
  }

  function renderProjects() {
    if (!grid) return;
    grid.innerHTML = PROJECTS.map(cardHTML).join("");
    if (filterBar) {
      filterBar.innerHTML = FILTERS.map(function (f, i) {
        var count = f.id === "all" ? PROJECTS.length : PROJECTS.filter(function (p) { return p.category === f.id; }).length;
        return '<button class="filter-btn" type="button" data-filter="' + esc(f.id) + '" aria-pressed="' + (i === 0 ? "true" : "false") + '">' +
          esc(f.label) + ' <span class="count">' + count + "</span></button>";
      }).join("");
      filterBar.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-filter]");
        if (!btn) return;
        applyFilter(btn.getAttribute("data-filter"));
      });
    }
  }

  function applyFilter(id) {
    $$(".filter-btn", filterBar).forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-filter") === id ? "true" : "false"); });
    var shown = 0;
    $$(".project-card", grid).forEach(function (card) {
      var match = id === "all" || card.getAttribute("data-category") === id;
      card.classList.toggle("is-hidden", !match);
      if (match) {
        shown++;
        card.classList.remove("is-pending");
        card.classList.add("is-revealed");
      }
      // when filtered, featured layout only applies to "all"
      var data = projectById(card.id.replace("card-", "")) || {};
      card.classList.toggle("is-featured", id === "all" && !!data.featured);
      card.classList.toggle("is-wide", id !== "all" || !!data.wide);
    });
    if (filterStatus) filterStatus.textContent = shown + (shown === 1 ? " project" : " projects") + " shown";
  }

  renderProjects();
  setupReveal();

  /* ---------- Case study dialog ---------- */
  var dialog = $("#case-dialog");
  var dialogBody = $("[data-case-body]");
  var lastTrigger = null;
  var currentId = null;
  var navigatedInPage = false;
  var HASH_PREFIX = "project-";

  var ICON_CAMERA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3l2-2h6l2 2h3v12H4z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="12" cy="13" r="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
  var ICON_SHEET = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v16H4zM4 15h16M13 15v5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';

  function list(items) {
    return '<ul class="case-list">' + items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";
  }

  function placeholders(p) {
    var design = p.category === "design" || p.category === "academic";
    var labels = design
      ? ["CAD render or model view", "Drawing sheet", "Detail or result"]
      : ["Site progress photo", "Structural works photo", "Completed works photo"];
    return labels.map(function (label, i) {
      var hint = SHOW_PLACEHOLDER_HINTS ? '<code>assets/images/projects/' + esc(p.id) + "/</code>" : "";
      return '<div class="photo-ph" role="img" aria-label="Placeholder: ' + esc(label) + '">' + (design ? ICON_SHEET : ICON_CAMERA) +
        "<span>" + esc(label) + "</span><span>Photo placeholder</span>" + hint + "</div>";
    }).join("");
  }

  function photosHTML(p) {
    if (p.photos && p.photos.length) {
      return p.photos.map(function (ph) {
        return '<figure' + (ph.drawing ? ' class="is-drawing"' : ph.sheet ? ' class="is-sheet"' : "") + '><a href="' + esc(ph.src) + '" target="_blank" rel="noopener" title="Open full size"><img src="' + esc(ph.src) + '" alt="' + esc(ph.caption || p.title) + '" loading="lazy" decoding="async"></a>' +
          (ph.caption ? "<figcaption>" + esc(ph.caption) + "</figcaption>" : "") + "</figure>";
      }).join("");
    }
    return placeholders(p);
  }

  function cbrMini() {
    var max = 14;
    return '<div class="mini-chart" role="img" aria-label="CBR rose from about 0.8 percent untreated to 12.467 percent stabilised">' +
      '<div class="bar-row"><span>Untreated</span><span class="track"><span class="fill" style="width:' + (0.8 / max * 100).toFixed(2) + '%"></span></span><span class="val">≈ 0.8%</span></div>' +
      '<div class="bar-row"><span>Stabilised</span><span class="track"><span class="fill strong" style="width:' + (12.467 / max * 100).toFixed(2) + '%"></span></span><span class="val">12.467%</span></div>' +
      '<div class="axis"><span></span><span><span>0</span><span>7</span><span>14% CBR</span></span><span></span></div>' +
    "</div>";
  }

  function caseHTML(p) {
    var idx = PROJECTS.indexOf(p);
    var prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
    var next = PROJECTS[(idx + 1) % PROJECTS.length];
    var heroImg = p.cover || p.drawing;
    var rows = [
      ["Location", p.location],
      ["Type", p.type],
      ["Value", p.value],
      ["Scale", p.scale],
      ["My role", p.role],
      [p.category === "academic" ? "Institution" : "Organisation", p.employer],
      ["Period", p.period],
      ["Software", p.software]
    ].filter(function (r) { return r[1]; });

    var html = "";
    html += '<div class="case-bar">' +
      '<span class="case-bar-label">Project ' + esc(p.number) + " / " + String(PROJECTS.length).padStart(2, "0") + " · " + esc(p.categoryLabel) + "</span>" +
      '<span class="case-bar-actions">' +
        '<button class="icon-btn" type="button" data-case-go="' + esc(prev.id) + '" aria-label="Previous project: ' + esc(prev.title) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>' +
        '<button class="icon-btn" type="button" data-case-go="' + esc(next.id) + '" aria-label="Next project: ' + esc(next.title) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>' +
        '<button class="icon-btn" type="button" data-case-close aria-label="Close case study"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>' +
      "</span></div>";

    html += '<div class="case-hero' + (p.cover ? " has-photo" : "") + '"><img src="' + esc(heroImg) + '" alt="' + esc(p.cover ? p.title : "Illustrative schematic for " + p.title) + '" width="800" height="500">' +
      (p.cover ? (p.coverNote ? '<span class="case-hero-tag">' + esc(p.coverNote) + "</span>" : "") : '<span class="case-hero-tag">Illustrative schematic, not a project document</span>') + "</div>";

    html += '<div class="case-intro"><p class="case-kicker">' + esc(p.location) + (p.value ? " · " + esc(p.value) : "") + "</p>" +
      '<h2 class="case-title" id="case-title">' + esc(p.title) + '</h2><p class="case-summary">' + esc(p.summary) + "</p></div>";
    html += '<div class="case-content"><div class="case-main">';
    if (p.notice) {
      html += '<div class="case-notice" role="note"><strong>' + esc(p.noticeLabel || "Design status") + '</strong><span>' + esc(p.notice) + "</span></div>";
    }
    if (p.chart) {
      html += '<section><h3 class="case-h">Key finding</h3>' + cbrMini() + (p.findings ? '<div style="margin-top:1rem">' + list(p.findings) + "</div>" : "") + "</section>";
    } else if (p.findings && p.findings.length) {
      html += '<section><h3 class="case-h">Key findings</h3>' + list(p.findings) + "</section>";
    }
    html += '<section><h3 class="case-h">Scope of work</h3>' + list(p.scope) + "</section>";
    if (p.responsibilities && p.responsibilities.length) html += '<section><h3 class="case-h">' + (p.category === "academic" ? "My work" : "My responsibilities") + "</h3>" + list(p.responsibilities) + "</section>";
    if (p.challenges && p.challenges.length) {
      html += '<section><h3 class="case-h">Challenges and how I handled them</h3><div class="cs-pairs">' +
        p.challenges.map(function (c) {
          var ev = (c.evidence || []).map(function (ph) {
            return '<figure><a href="' + esc(ph.src) + '" target="_blank" rel="noopener" title="Open full size"><img src="' + esc(ph.src) + '" alt="' + esc(ph.caption) + '" loading="lazy" decoding="async"></a><figcaption>' + esc(ph.caption) + "</figcaption></figure>";
          }).join("");
          return '<div class="cs-pair"><div><span>Challenge</span>' + esc(c.challenge) + "</div><div><span>Response</span>" + esc(c.response) + "</div>" +
            (ev ? '<div class="cs-evidence"><span>Site evidence</span><div class="cs-evidence-grid">' + ev + "</div></div>" : "") + "</div>";
        }).join("") + "</div></section>";
    }
    if (p.publication) {
      html += '<section><h3 class="case-h">Publication</h3><p>' + esc(p.publication) + "</p>" +
        (p.publicationUrl ? '<p><a class="btn btn-outline btn-small" href="' + esc(p.publicationUrl) + '" target="_blank" rel="noopener">Read the paper (PDF)</a></p>' : "") + "</section>";
    }
    html += '<section><h3 class="case-h">' + (p.photosHeading ? esc(p.photosHeading) : p.photos && p.photos.length ? (p.photos.every(function (x) { return x.sheet || x.drawing; }) ? "Drawing set" : "Photographs") : "Photographs and drawings") + '</h3><div class="photo-grid' + (p.photos && p.photos.length ? " has-photos" : "") + '">' + photosHTML(p) + "</div></section>";
    html += "</div>";

    html += '<aside class="case-side">';
    html += '<div class="titleblock"><div class="titleblock-head"><span>Project data</span><span>P-' + esc(p.number) + "</span></div><dl>" +
      rows.map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("") + "</dl></div>";
    if (p.standards && p.standards.length) {
      html += '<section><h3 class="case-h">Standards</h3><ul class="chips chips-std">' + p.standards.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul></section>";
    }
if (p.skills && p.skills.length) html += '<section><h3 class="case-h">Skills demonstrated</h3><ul class="chips">' + p.skills.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul></section>";
    html += "</aside></div>";

    html += '<div class="case-foot">' +
      '<button class="case-nav-btn" type="button" data-case-go="' + esc(prev.id) + '"><span>← Previous</span><strong>' + esc(prev.title) + "</strong></button>" +
      '<button class="case-nav-btn next" type="button" data-case-go="' + esc(next.id) + '"><span>Next →</span><strong>' + esc(next.title) + "</strong></button>" +
    "</div>";
    return html;
  }

  function openCase(id, trigger) {
    var p = projectById(id);
    if (!p || !dialog || !dialogBody) return;
    if (trigger) lastTrigger = trigger;
    currentId = id;
    dialogBody.innerHTML = caseHTML(p);
    dialogBody.scrollTop = 0;
    if (!dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
      document.body.classList.add("case-open");
    }
    var closeBtn = $("[data-case-close]", dialog);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
    document.title = p.title + " | Jamyang Pema";
  }

  function closeCase(fromHash) {
    if (!dialog || !dialog.open) return;
    var closingId = currentId;
    if (typeof dialog.close === "function") dialog.close(); else dialog.removeAttribute("open");
    document.body.classList.remove("case-open");
    document.title = "Jamyang Pema | Civil Engineer, Perth WA";
    currentId = null;
    if (!fromHash && location.hash.indexOf("#" + HASH_PREFIX) === 0) {
      if (navigatedInPage) { navigatedInPage = false; history.back(); }
      else { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { location.hash = ""; } }
    }
    var card = closingId ? document.getElementById("card-" + closingId) : null;
    var back = (lastTrigger && document.contains(lastTrigger)) ? lastTrigger : (card && card.querySelector(".pc-open"));
    if (back && document.contains(back)) back.focus({ preventScroll: true });
  }

  function goToProject(id, trigger) {
    lastTrigger = trigger || lastTrigger;
    var target = "#" + HASH_PREFIX + id;
    if (location.hash === target) { openCase(id, trigger); return; }
    if (dialog && dialog.open) {
      // switching between projects inside the dialog: replace, don't stack history
      try { history.replaceState(null, "", target); } catch (e) { /* ignore */ }
      openCase(id);
      return;
    }
    navigatedInPage = true;
    location.hash = target;   // hashchange opens it
  }

  function syncFromHash() {
    var h = decodeURIComponent(location.hash || "");
    if (h.indexOf("#" + HASH_PREFIX) === 0) {
      var id = h.slice(HASH_PREFIX.length + 1);
      if (projectById(id)) { if (currentId !== id) openCase(id); return; }
    }
    if (dialog && dialog.open) closeCase(true);
  }

  document.addEventListener("click", function (e) {
    var opener = e.target.closest("[data-open-project]");
    if (opener) {
      e.preventDefault();
      goToProject(opener.getAttribute("data-open-project"), opener);
      return;
    }
    if (dialog && dialog.open) {
      var go = e.target.closest("[data-case-go]");
      if (go) { goToProject(go.getAttribute("data-case-go")); var c = $("[data-case-close]", dialog); if (c) c.focus({ preventScroll: true }); return; }
      if (e.target.closest("[data-case-close]")) { closeCase(false); return; }
    }
  });

  if (dialog) {
    dialog.addEventListener("cancel", function (e) { e.preventDefault(); closeCase(false); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog) closeCase(false); });
    dialog.addEventListener("keydown", function (e) {
      if (!currentId) return;
      if (e.target.closest && e.target.closest("input, textarea")) return;
      var idx = PROJECTS.indexOf(projectById(currentId));
      if (e.key === "ArrowRight") goToProject(PROJECTS[(idx + 1) % PROJECTS.length].id);
      if (e.key === "ArrowLeft") goToProject(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length].id);
    });
  }
  window.addEventListener("hashchange", syncFromHash);
  syncFromHash();

  /* ---------- CBR chart animation ---------- */
  var cbr = $("[data-cbr-chart]");
  if (cbr && !reduceMotion && "IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { cbr.classList.add("is-animated"); cio.disconnect(); }
      });
    }, { threshold: 0.4 });
    cio.observe(cbr);
  }

  /* ---------- Certificates and reference letters ---------- */
  var docsGrid = $("[data-docs]");
  var DOCS = window.DOCUMENTS || [];
  var viewer = $("#doc-viewer");
  var lastDocTrigger = null;
  if (docsGrid && DOCS.length) {
    docsGrid.innerHTML = DOCS.map(function (d) {
      var mark = d.logo
        ? '<img src="' + esc(d.logo) + '" alt="" loading="lazy">'
        : '<span class="doc-monogram">' + esc(d.monogram || d.issuer.charAt(0)) + "</span>";
      var preview = d.thumb ? '<img class="doc-thumb" src="' + esc(d.thumb) + '" alt="" loading="lazy">' : "";
      var action = d.file
        ? '<button class="doc-action" type="button" data-doc="' + esc(d.id) + '">View document <span aria-hidden="true">→</span></button>'
        : '<a class="doc-action is-muted" href="mailto:' + EMAIL + "?subject=" + encodeURIComponent("Request: " + d.title + " (" + d.issuer + ")") + '">Available on request <span aria-hidden="true">→</span></a>';
      return '<article class="doc-card reveal' + (d.file ? " has-file" : "") + '">' +
        preview +
        '<div class="doc-top"><span class="doc-mark">' + mark + '</span><span class="doc-kind">' + esc(d.kind) + "</span></div>" +
        '<h4 class="doc-title">' + esc(d.title) + "</h4>" +
        '<p class="doc-issuer">' + esc(d.issuer) + (d.date ? " · " + esc(d.date) : "") + "</p>" +
        (d.detail ? '<p class="doc-detail">' + esc(d.detail) + "</p>" : "") +
        action + "</article>";
    }).join("");
    setupReveal(docsGrid);
    docsGrid.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-doc]");
      if (!btn) return;
      var d = DOCS.filter(function (x) { return x.id === btn.getAttribute("data-doc"); })[0];
      if (!d) return;
      if (!viewer || typeof viewer.showModal !== "function") { window.open(d.file, "_blank", "noopener"); return; }
      lastDocTrigger = btn;
      $("#doc-viewer-title").textContent = d.title + " · " + d.issuer;
      $("[data-doc-open]", viewer).href = d.file;
      $("[data-doc-body]", viewer).innerHTML = /\.pdf($|\?)/i.test(d.file)
        ? '<iframe src="' + esc(d.file) + '#view=FitH" title="' + esc(d.title) + '"></iframe>'
        : '<img src="' + esc(d.file) + '" alt="' + esc(d.title + ", " + d.issuer) + '">';
      viewer.showModal();
    });
  }
  if (viewer) {
    var closeDoc = function () { viewer.close(); $("[data-doc-body]", viewer).innerHTML = ""; if (lastDocTrigger) lastDocTrigger.focus(); };
    $("[data-doc-close]", viewer).addEventListener("click", closeDoc);
    viewer.addEventListener("cancel", function (e) { e.preventDefault(); closeDoc(); });
    viewer.addEventListener("click", function (e) { if (e.target === viewer) closeDoc(); });
  }

  /* ---------- Scroll progress bar ---------- */
  var progress = $(".scroll-progress span");
  if (progress) {
    var ticking = false;
    var updateProgress = function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = "scaleX(" + (h > 0 ? Math.min(1, window.scrollY / h) : 0) + ")";
      ticking = false;
    };
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(updateProgress); } }, { passive: true });
    updateProgress();
  }

  /* ---------- Count-up for hero figures ---------- */
  if (!reduceMotion && "IntersectionObserver" in window) {
    $$(".metric-value").forEach(function (el) {
      var text = el.textContent;
      var m = text.match(/^(\D*)([\d.]+)(.*)$/);
      if (!m) return;
      var target = parseFloat(m[2]), decimals = (m[2].split(".")[1] || "").length;
      var mio = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        mio.disconnect();
        var start = null, dur = 1400;
        var step = function (t) {
          if (!start) start = t;
          var k = Math.min(1, (t - start) / dur), eased = 1 - Math.pow(1 - k, 3);
          el.textContent = m[1] + (target * eased).toFixed(decimals) + m[3];
          if (k < 1) requestAnimationFrame(step); else el.textContent = text;
        };
        requestAnimationFrame(step);
      }, { threshold: 0.6 });
      mio.observe(el);
    });
  }

  /* ---------- Rotating focus in the hero disciplines ---------- */
  var disc = $(".hero-disciplines");
  if (disc && !reduceMotion) {
    var parts = disc.textContent.split("|").map(function (x) { return x.trim(); });
    disc.innerHTML = parts.map(function (x) { return '<span class="disc">' + esc(x) + "</span>"; }).join(' <span aria-hidden="true">|</span> ');
    var discs = $$(".disc", disc), di = 0;
    discs[0].classList.add("is-on");
    setInterval(function () {
      discs[di].classList.remove("is-on"); di = (di + 1) % discs.length; discs[di].classList.add("is-on");
    }, 2200);
  }

  /* ---------- Subtle tilt on cards (mouse only) ---------- */
  if (!reduceMotion && window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var tilted = null;
    document.addEventListener("mousemove", function (e) {
      var card = e.target.closest && e.target.closest(".project-card, .org, .doc-card");
      if (tilted && tilted !== card) { tilted.style.transform = ""; tilted.classList.remove("is-tilting"); tilted = null; }
      if (!card) return;
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.classList.add("is-tilting"); tilted = card;
      card.style.transform = "perspective(900px) rotateX(" + (-y * 3).toFixed(2) + "deg) rotateY(" + (x * 4).toFixed(2) + "deg) translateY(-3px)";
    });
  }

  /* ---------- Copy email ---------- */
  $$("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      var done = function () { btn.textContent = "Copied"; setTimeout(function () { btn.textContent = "Copy"; }, 1800); };
      var fallback = function () {
        var link = btn.parentNode.querySelector("a");
        if (link && window.getSelection) {
          var range = document.createRange(); range.selectNodeContents(link);
          var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
          btn.textContent = "Selected";
          setTimeout(function () { btn.textContent = "Copy"; }, 1800);
        }
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else { fallback(); }
    });
  });

  /* ---------- Contact form (opens the visitor's email app) ---------- */
  var form = $("#contact-form");
  if (form) {
    var errorEl = $("[data-form-error]", form);
    var statusEl = $("[data-form-status]", form);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.name, email = form.elements.email, msg = form.elements.message, org = form.elements.org;
      var problems = [];
      [name, email, msg].forEach(function (f) { f.removeAttribute("aria-invalid"); });
      if (!name.value.trim()) { problems.push("your name"); name.setAttribute("aria-invalid", "true"); }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { problems.push("a valid email address"); email.setAttribute("aria-invalid", "true"); }
      if (!msg.value.trim()) { problems.push("a message"); msg.setAttribute("aria-invalid", "true"); }
      if (problems.length) {
        errorEl.textContent = "Please add " + problems.join(", ").replace(/, ([^,]*)$/, " and $1") + ".";
        errorEl.hidden = false;
        var first = form.querySelector('[aria-invalid="true"]');
        if (first) first.focus();
        return;
      }
      errorEl.hidden = true;
      var subject = "Portfolio enquiry from " + name.value.trim() + (org.value.trim() ? " (" + org.value.trim() + ")" : "");
      var body = msg.value.trim() + "\n\n" + name.value.trim() + (org.value.trim() ? "\n" + org.value.trim() : "") + "\n" + email.value.trim();
      var href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      statusEl.textContent = "Your email app should open with this message. If it doesn't, email " + EMAIL + " directly.";
      window.location.href = href;
    });
  }
})();
