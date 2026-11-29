/* =========================================================================
   TOPOLOGY DIAGRAM
   Draws the animated Kafka Streams topology into any element that has the
   attribute data-topology. Used on the home page and in notes.
   Colours come from the tokens in assets/css/styles.css.
   ========================================================================= */

(function () {
  function topic(x, y, w, label, sub) {
    var cx = x + w - 62, cy = y + 17, cells = "";
    for (var i = 0; i < 4; i++) {
      cells += '<rect class="cell' + (i === 3 ? ' head' : '') + '" x="' + (cx + i * 13) + '" y="' + cy + '" width="9" height="16" rx="1"/>';
    }
    return '<g class="topic"><rect class="box" x="' + x + '" y="' + y + '" width="' + w + '" height="50" rx="6"/>' + cells +
      '<text class="lbl" x="' + (x + 14) + '" y="' + (y + 22) + '">' + label + '</text>' +
      '<text class="sub" x="' + (x + 14) + '" y="' + (y + 39) + '">' + sub + '</text></g>';
  }
  function processor(x, y, w, label, sub) {
    return '<g><rect class="box" x="' + x + '" y="' + y + '" width="' + w + '" height="50" rx="6"/>' +
      '<text class="lbl" x="' + (x + 14) + '" y="' + (y + 22) + '">' + label + '</text>' +
      '<text class="sub" x="' + (x + 14) + '" y="' + (y + 39) + '">' + sub + '</text></g>';
  }
  function store(x, y, w, label, sub) {
    var cx = x + w - 24, cy = y + 14;
    return '<g class="store"><rect class="box" x="' + x + '" y="' + y + '" width="' + w + '" height="50" rx="6"/>' +
      '<ellipse class="cyl" cx="' + cx + '" cy="' + cy + '" rx="7" ry="2.5"/>' +
      '<path class="cyl" d="M' + (cx - 7) + ' ' + cy + ' L' + (cx - 7) + ' ' + (cy + 12) + ' A7 2.5 0 0 0 ' + (cx + 7) + ' ' + (cy + 12) + ' L' + (cx + 7) + ' ' + cy + '"/>' +
      '<text class="lbl" x="' + (x + 14) + '" y="' + (y + 22) + '">' + label + '</text>' +
      '<text class="sub" x="' + (x + 14) + '" y="' + (y + 39) + '">' + sub + '</text></g>';
  }
  function dot(cls, r, dur, begin, path, hold) {
    var timing = hold ? ' calcMode="linear" keyPoints="0;1;1" keyTimes="0;' + hold + ';1"' : '';
    return '<circle class="' + cls + '" r="' + r + '"><animateMotion dur="' + dur + '" begin="' + begin + '" repeatCount="indefinite"' + timing + ' path="' + path + '"/></circle>';
  }
  function edge(d, extra) {
    return '<path class="edge' + (extra ? ' ' + extra : '') + '" d="' + d + '" marker-end="url(#ah)"/>';
  }

  var MAIN = "M105 50 L105 392", DUP = "M105 50 L105 214", REF = "M350 50 L350 214", LOOK = "M350 230 L350 297 L214 297";

  var svg =
    '<svg viewBox="0 0 440 418" role="img" aria-labelledby="topo-title topo-desc">' +
    '<title id="topo-title">Enrichment and deduplication topology</title>' +
    '<desc id="topo-desc">An events topic is re-keyed and repartitioned, deduplicated over a two-hour window, enriched with a lookup into a GlobalKTable built from a reference topic, and written to an enriched output topic.</desc>' +
    '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="ahd" d="M0 0 L10 5 L0 10 z"/></marker></defs>' +
    // edges
    edge("M105 58 L105 95") + edge("M105 146 L105 183") + edge("M105 234 L105 271") + edge("M105 322 L105 359") +
    edge("M350 58 L350 95") + edge("M350 146 L350 183") + edge("M350 234 L350 297 L211 297", "lookup") +
    '<text class="sub" x="360" y="272">lookup</text>' +
    // moving records, drawn under the nodes so they show only between steps
    dot("dot", 4.5, "4.2s", "0s", MAIN) + dot("dot", 4.5, "4.2s", "-1.4s", MAIN) + dot("dot", 4.5, "4.2s", "-2.8s", MAIN) +
    dot("dup", 4.5, "4.2s", "-0.7s", DUP, 0.45) + dot("dup", 4.5, "4.2s", "-3.5s", DUP, 0.45) +
    dot("refd", 4, "5s", "0s", REF) + dot("refd", 4, "5s", "-2.5s", REF) + dot("refd", 3.5, "4.2s", "-1s", LOOK, 0.5) +
    // main flow
    topic(0, 8, 210, "events", "driving topic") +
    processor(0, 96, 210, "re-key &amp; repartition", "same key → same partition") +
    store(0, 184, 210, "dedup", "2h window, drops repeats") +
    processor(0, 272, 210, "enrich", "custom processor") +
    topic(0, 360, 210, "enriched", "output topic") +
    // reference flow
    topic(260, 8, 180, "reference", "topic") +
    processor(260, 96, 180, "re-key", "selectKey") +
    store(260, 184, 180, "GlobalKTable", "full table per instance") +
    '</svg>';

  window.mountTopology = function () {
    var targets = document.querySelectorAll("[data-topology]");
    for (var i = 0; i < targets.length; i++) {
      if (!targets[i].firstChild) targets[i].innerHTML = svg;
    }
  };
  window.mountTopology();
})();
