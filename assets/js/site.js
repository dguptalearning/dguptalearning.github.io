/* =========================================================================
   PAGE RENDERER
   Turns the content in assets/js/content.js into the home page.
   You normally don't need to edit this file: change content.js instead.
   Each section of index.html has data-section="..." and is filled below.
   ========================================================================= */

(function () {
  var S = window.SITE;
  if (!S) return;

  /* ---------- helpers ---------- */
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function list(items, fn) { return (items || []).map(fn).join(""); }
  function fill(name, html) {
    var el = document.querySelector('[data-section="' + name + '"]');
    if (el) el.innerHTML = html;
  }
  function sectionHead(id, title, intro) {
    return '<div class="sec-head"><h2 id="' + id + '-title">' + esc(title) + "</h2>" +
      (intro ? "<p>" + esc(intro) + "</p>" : "") + "</div>";
  }
  function actions(id) {
    var p = S.person;
    var fileName = (p.resume || "").split("/").pop();
    return '<div class="actions">' +
      (p.resume ? '<a class="btn" href="' + esc(p.resume) + '" download="' + esc(fileName) + '">Download resume</a>' : "") +
      (p.linkedin ? '<a class="btn ghost" href="' + esc(p.linkedin) + '" target="_blank" rel="noopener">LinkedIn ↗</a>' : "") +
      (p.github ? '<a class="btn ghost" href="' + esc(p.github) + '" target="_blank" rel="noopener">GitHub ↗</a>' : "") +
      '<span class="email"><span>' + esc(p.email) + '</span><button type="button" id="copy-' + id + '" data-copy="' + esc(p.email) + '">Copy</button></span>' +
      "</div>";
  }

  /* ---------- hero ---------- */
  var p = S.person;
  fill("hero",
    '<div class="hero-text">' +
      '<p class="eyebrow">' + esc(p.eyebrow) + "</p>" +
      "<h1>" + esc(p.name) + "</h1>" +
      '<p class="thesis">' + esc(p.thesis) + ' <span class="hl">' + esc(p.thesisHighlight) + "</span></p>" +
      '<p class="intro">' + esc(p.intro) + "</p>" +
      (p.openTo ? '<p class="open">' + esc(p.openTo) + "</p>" : "") +
      actions("hero") +
    "</div>" +
    '<figure class="topo"><div data-topology></div><figcaption>' + esc(S.topology.caption) +
      '<span class="legend"><span><span class="key ev"></span>event</span><span><span class="key du"></span>duplicate, dropped at dedup</span></span>' +
    "</figcaption></figure>");

  /* ---------- highlights ---------- */
  fill("highlights", '<ul class="stats" aria-label="Highlights">' + list(S.highlights, function (h) {
    return '<li class="stat"><b>' + esc(h.value) + (h.unit ? "<small>" + esc(h.unit) + "</small>" : "") + "</b><span>" + esc(h.label) + "</span></li>";
  }) + "</ul>");

  /* ---------- selected work ---------- */
  fill("work", sectionHead("work", S.work.title, S.work.intro) + '<div class="work">' + list(S.work.items, function (w) {
    return '<article class="case"><p class="label">' + esc(w.kind) + "</p><h3>" + esc(w.title) + "</h3><dl>" +
      "<div><dt>Problem</dt><dd>" + esc(w.problem) + "</dd></div>" +
      "<div><dt>What I did</dt><dd>" + esc(w.action) + "</dd></div>" +
      "<div><dt>Result</dt><dd>" + esc(w.result) + "</dd></div></dl>" +
      '<ul class="tags">' + list(w.tags, function (t) { return "<li>" + esc(t) + "</li>"; }) + "</ul></article>";
  }) + "</div>");

  /* ---------- experience ---------- */
  fill("experience", sectionHead("experience", S.experience.title, S.experience.intro) + '<ol class="log">' + list(S.experience.items, function (e) {
    return '<li class="rec' + (e.current ? " now" : "") + '"><div class="when">' + esc(e.period) + '</div><div class="rec-body"><h3>' + esc(e.role) +
      '</h3><p class="org">' + esc(e.org) + '</p><p class="desc">' + esc(e.summary) + "</p></div></li>";
  }) + "</ol>");

  /* ---------- building now ---------- */
  fill("building", sectionHead("building", S.building.title, S.building.intro) + '<div class="build">' + list(S.building.items, function (b) {
    return '<article><p class="label">' + esc(b.status) + "</p><h3>" + esc(b.title) + "</h3><p>" + esc(b.text) + "</p></article>";
  }) + "</div>");

  /* ---------- notes ---------- */
  fill("notes", sectionHead("notes", S.notes.title, S.notes.intro) + '<div class="notes">' + list(S.notes.items, function (n) {
    return '<a class="note-link" href="' + esc(n.href) + '"><span class="label">' + esc(n.meta) + "</span><h3>" + esc(n.title) +
      "</h3><p>" + esc(n.summary) + '</p><span class="more">Read the note →</span></a>';
  }) + "</div>");

  /* ---------- skills ---------- */
  fill("skills", sectionHead("skills", S.skills.title, S.skills.intro) + '<div class="skills">' + list(S.skills.groups, function (g) {
    return "<div><h3>" + esc(g.name) + "</h3><p>" + esc(g.items) + "</p></div>";
  }) + "</div>");

  /* ---------- recognition ---------- */
  fill("recognition", sectionHead("recognition", S.recognition.title) + '<div class="honors">' + list(S.recognition.columns, function (c) {
    return "<div><h3>" + esc(c.name) + '</h3><ul class="rows">' + list(c.rows, function (r) {
      return "<li><span>" + esc(r.title) + '<span class="by">' + esc(r.by) + '</span></span><span class="d">' + esc(r.date) + "</span></li>";
    }) + "</ul></div>";
  }) + "</div>");

  /* ---------- contact and footer ---------- */
  fill("contact", '<h2 id="contact-title">' + esc(S.contact.title) + "</h2><p>" + esc(S.contact.text) + "</p>" + actions("contact"));
  fill("footer", "<span>© " + new Date().getFullYear() + " " + esc(p.name) + "</span><span>" + esc(p.location) + "</span>");

  /* ---------- diagram and copy buttons ---------- */
  if (window.mountTopology) window.mountTopology();

  var buttons = document.querySelectorAll("[data-copy]");
  Array.prototype.forEach.call(buttons, function (btn) {
    var original = btn.textContent;
    function flash(msg) {
      btn.textContent = msg;
      setTimeout(function () { btn.textContent = original; }, 1800);
    }
    function selectText() {
      var range = document.createRange();
      range.selectNodeContents(btn.previousElementSibling);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      flash("Selected");
    }
    btn.addEventListener("click", function () {
      try {
        navigator.clipboard.writeText(btn.getAttribute("data-copy")).then(function () { flash("Copied"); }, selectText);
      } catch (e) {
        selectText();
      }
    });
  });
})();
