/* The cram video's study guide (Sam, 2026-12-03: "is there a way to condense the information into maybe 15 pages", then
   "dont make the button a pdf download, but it should open a page for this"): every slide of the Review of Systems cram
   session written out as a cram sheet, a course at a time, in the video's colors: each slide's title, what it shows
   (bullets, cards, a table, a flow, a mnemonic's letters, a figure with its lettered key, a curve, a pyramid), the memory
   trick on a yellow note, and the course's lightning round with its answers behind "Show the answer".

   One renderer for two places. On a hub, widget/hub.js fetches this file the first time More, Cram Session, Study guide
   opens (#more/video/sheet) and calls window.shCramSheet.mount(el, data, { fig, track, video }); data is the hub's
   content/cram.json, which tools/cram-video/sheet.mjs builds from the video's chapters (tools/cram-video/chapters/), and
   fig(key) draws a figure (the hub's own from figures.js, or one of the video's diagrams carried in cram.json).
   In Node, tools/cram-video/sheet.mjs require()s it to print the same slides as a 15-page PDF (its own stylesheet, the
   same markup), so the page and the paper never drift. The page's styles are inside (CSS below). */
(function(){
  "use strict";
  var esc = function(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var fmt = function(s){ return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); };
  /* a table cell's long words (9 letters or more: "immunocompromised", "desmopressin") get soft hyphens between
     syllables (before a consonant between two vowels, before a cluster that starts a syllable, or between two other
     consonants), so a narrow column breaks them with a hyphen instead of running over */
  var soft = function(h){
    return h.replace(/(^|>)([^<]+)/g, function(m, a, t){ return a + t.replace(/[A-Za-z]{9,}/g, function(w){
      var o = "", last = 0;
      var V = function(c){ return /[aeiouy]/i.test(c || ""); }, ONSET = /^([bcdfgkpt][lr]|th|ch|sh|ph|wh|qu|ck|gh|sc|sp|st)$/i;
      for (var i = 4; i <= w.length - 4; i++) {
        var vcv = V(w[i - 1]) && !V(w[i]) && V(w[i + 1]);
        var vccv = V(w[i - 1]) && ONSET.test(w[i] + w[i + 1]) && V(w[i + 2]);
        var vc_cv = V(w[i - 2]) && !V(w[i - 1]) && !V(w[i]) && V(w[i + 1]) && !ONSET.test(w[i - 1] + w[i]);
        if ((vcv || vccv || vc_cv) && i - last >= 3) { o += w.slice(last, i) + "&shy;"; last = i; }
      }
      return o + w.slice(last);
    }); });
  };
  var cell = function(s){ return soft(fmt(s)); };

  /* a curves slide as a small plot: the same curves the video draws (stage.js), on 0-100 by 0-100 */
  var INK = ["var(--cs-cd)", "var(--cs-ink2)", "#E64D72", "#3D9BE0"];
  function curves(d){
    var W = 300, H = 150, L = 30, R = 10, T = 14, B = 30, pw = W - L - R, ph = H - T - B;
    var X = function(x){ return L + pw * x / 100; }, Y = function(y){ return T + ph * (1 - Math.max(0, Math.min(100, y)) / 100); };
    var fn = function(c, x){ return c.kind === "sigmoid" ? 100 / (1 + Math.exp(-(x - c.a) * c.b / 10)) : c.kind === "hyperbola" ? c.b * x / (c.a + x) : c.kind === "line" ? c.a * x + c.b : c.b * Math.pow(0.5, x / c.a); };
    var s = '<svg class="cs-cv" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(d.y) + " against " + esc(d.x) + '">';
    [25, 50, 75].forEach(function(g){ s += '<line class="gr" x1="' + X(0) + '" x2="' + X(100) + '" y1="' + Y(g) + '" y2="' + Y(g) + '"/>'; });
    s += '<path class="ax" d="M' + X(0) + " " + (Y(100) - 6) + " L" + X(0) + " " + Y(0) + " L" + (X(100) + 6) + " " + Y(0) + '"/>';
    (d.marks || []).forEach(function(m, i){ s += '<line class="mk" x1="' + X(m.x) + '" x2="' + X(m.x) + '" y1="' + Y(0) + '" y2="' + Y(100) + '"/><text class="mkl" x="' + (X(m.x) + 3) + '" y="' + (T + 9 + i * 11) + '">' + esc(m.label) + "</text>"; });
    d.curves.forEach(function(c, i){
      var pts = [];
      for (var x = 0; x <= 100; x++) { var y = fn(c, x); if (y < -2 || y > 102) { if (pts.length) break; continue; } pts.push(X(x).toFixed(1) + " " + Y(y).toFixed(1)); }
      s += '<path class="cu" style="stroke:' + INK[i % 4] + '" d="M' + pts.join(" L") + '"/>';
    });
    s += '<text class="axl" x="' + X(50) + '" y="' + (H - 8) + '" text-anchor="middle">' + esc(d.x) + "</text>";
    s += '<text class="axl" transform="translate(11 ' + Y(50) + ') rotate(-90)" text-anchor="middle">' + esc(d.y) + "</text></svg>";
    return s + '<div class="cs-lg">' + d.curves.map(function(c, i){ return '<span><i style="background:' + INK[i % 4] + '"></i>' + fmt(c.label) + "</span>"; }).join("") + "</div>";
  }
  var BODY = {
    bullets: function(d){ return '<ul class="cs-ul">' + d.items.map(function(x){ return "<li>" + fmt(x) + "</li>"; }).join("") + "</ul>"; },
    cards: function(d){ return '<div class="cs-cds' + (d.big ? " big" : "") + '">' + d.cards.map(function(c){ return '<div class="cs-cd"><b class="cs-hd">' + fmt(c.head) + "</b> " + fmt(c.body) + "</div>"; }).join("") + "</div>"; },
    table: function(d){
      return '<table class="cs-tb"><thead><tr>' + d.heads.map(function(h){ return "<th>" + cell(h) + "</th>"; }).join("") + "</tr></thead><tbody>" +
        d.rows.map(function(r){ return "<tr>" + r.map(function(c, i){ return i ? "<td>" + cell(c) + "</td>" : '<th scope="row">' + cell(c) + "</th>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
    },
    mnemonic: function(d){
      var L = d.word.replace(/[^A-Za-z]/g, "").split("");
      return '<div class="cs-mw" aria-label="' + esc(d.word) + '">' + L.map(function(c){ return '<i aria-hidden="true">' + esc(c) + "</i>"; }).join("") + '</div><div class="cs-mi">' + d.items.map(function(x, k){
        var c = L[k] || "";
        return x[0] && c && x[0].toUpperCase() === c.toUpperCase() ? '<span><b class="cs-L">' + esc(x[0]) + "</b>" + fmt(x.slice(1)) + "</span>" : '<span><b class="cs-L">' + esc(c) + "</b> " + fmt(x) + "</span>";
      }).join("") + "</div>" + (d.phrase ? '<div class="cs-ph">' + fmt(d.phrase) + "</div>" : "");
    },
    /* steps as boxes and arrows; an arrow stays on the line of the step before it; a column flows down */
    flow: function(d){
      var lab = function(k){ return d.labels && d.labels[k] ? "<em>" + fmt(d.labels[k]) + "</em>" : ""; };
      var s = '<div class="cs-fl ' + esc(d.layout || "row") + '">';
      d.steps.forEach(function(st, k){
        var ar = k < d.steps.length - 1 ? '<span class="cs-ar" aria-hidden="true">' + (d.layout === "col" ? "↓" : "→") + lab(k) + "</span>"
          : d.layout === "cycle" ? '<span class="cs-ar">↻' + lab(k) + "<em>back to the start</em></span>" : "";
        s += d.layout === "col" ? '<span class="cs-st">' + fmt(st) + "</span>" + ar : '<span class="cs-sw"><span class="cs-st">' + fmt(st) + "</span>" + ar + "</span>";
      });
      return s + "</div>";
    },
    figure: function(d, fig){
      return '<div class="cs-fig">' + (fig(d.fig) || "") + '</div><div class="cs-keys">' + d.items.map(function(x){
        var m = x.match(/^([A-J]):\s*(.*)$/); if (!m) return '<div class="cs-ky">' + fmt(x) + "</div>";
        var t = m[2], k = t.indexOf(": "); if (k > 0 && !/\*\*/.test(t.slice(0, k))) t = "**" + t.slice(0, k) + "**" + t.slice(k);
        return '<div class="cs-ky"><i>' + m[1] + "</i><span>" + fmt(t) + "</span></div>";
      }).join("") + "</div>";
    },
    curves: curves,
    pyramid: function(d){ return '<div class="cs-py">' + d.levels.map(function(x, k){ return '<div style="width:' + Math.round(48 + 52 * k / Math.max(1, d.levels.length - 1)) + '%">' + fmt(x) + "</div>"; }).join("") + "</div>"; }
  };
  /* one slide; part is its kicker ("HN-2 · Skull and cranial nerves"), shown when the part changes */
  function scene(s, part, fig){
    return '<article class="cs-sc t-' + esc(s.type) + '">' + (part ? '<div class="cs-pt">' + fmt(part) + "</div>" : "") +
      '<div class="cs-h">' + fmt(s.title || "") + "</div>" + (BODY[s.type] ? BODY[s.type](s, fig || function(){ return ""; }) : "") +
      (s.trick ? '<div class="cs-tr"><span class="cs-tl">Trick</span> ' + fmt(s.trick) + "</div>" : "") + "</article>";
  }
  function scenes(list, fig){
    var last = "";
    return list.map(function(s){ var p = s.kicker || "", show = p && p !== last; if (p) last = p; return scene(s, show ? p : "", fig); }).join("");
  }
  /* the lightning round: on paper each answer is written out after its question; on the page it waits behind a tap */
  function lightning(quiz, paper){
    if (!quiz || !quiz.length) return "";
    return '<div class="cs-lr"><div class="cs-lrh">Lightning round</div><ol>' + quiz.map(function(q){
      var a = '<span class="cs-a">' + fmt(q.choices[q.answer]) + '</span> <span class="cs-w">' + fmt(q.why) + "</span>";
      return paper ? '<li><span class="cs-q">' + fmt(q.stem) + "</span> " + a + "</li>"
        : '<li><p class="cs-q">' + fmt(q.stem) + '</p><ol class="cs-ch" type="A">' + q.choices.map(function(c){ return "<li>" + fmt(c) + "</li>"; }).join("") +
          '</ol><details class="cs-ans"><summary data-cs="answer">Show the answer</summary><p>' + a + "</p></details></li>";
    }).join("") + "</ol></div>";
  }
  /* a course's look: its color, its deep shade for words (light on dark: the page's dark theme mixes its own), its tint */
  function vars(c){ return "--cs-c:" + c.c[0] + ";--cs-deep:" + c.c[1] + ";--cs-tint:" + c.c[2]; }

  var CSS = ".cs{--cs-ink2:var(--text,#3b2e3a);display:grid;gap:22px}" +
    ".cs-lede{margin:0;color:var(--muted,#685c66)}" +
    ".cs-top{display:flex;flex-wrap:wrap;gap:10px;align-items:center}" +
    ".cs-jump{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}" +
    ".cs-jump button{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:6px 10px 6px 6px;border-radius:999px;border:2px solid var(--border,#e8e0e6);background:var(--row,#fff);font-weight:700;font-size:.92rem;color:var(--text,#3b2e3a)}" +
    ".cs-jump button:hover{border-color:var(--cs-c)}.cs-jump button:focus-visible{outline:3px solid var(--hub,#6b46a8);outline-offset:2px}" +
    ".cs-chip{flex:none;font-weight:900;font-size:.78rem;letter-spacing:.06em;padding:3px 8px;border-radius:999px;background:var(--cs-deep);color:#fff}" +
    ".cs-course{--cs-cd:var(--cs-deep);--cs-cl:var(--cs-tint);scroll-margin-top:calc(var(--bar-h,64px) + 12px);border-radius:16px;border:2px solid var(--border,#e8e0e6);background:var(--row,#fff);overflow:hidden}" +
    ":root[data-theme=dark] .cs-course{--cs-cd:color-mix(in srgb,var(--cs-c) 55%,#fff);--cs-cl:color-mix(in srgb,var(--cs-c) 20%,#1c1b1c)}" +
    "@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .cs-course{--cs-cd:color-mix(in srgb,var(--cs-c) 55%,#fff);--cs-cl:color-mix(in srgb,var(--cs-c) 20%,#1c1b1c)}}" +
    ".cs-band{display:flex;align-items:center;gap:12px;padding:12px 16px;background:var(--cs-deep);color:#fff;border-bottom:6px solid var(--cs-c)}" +
    ".cs-band .cs-chip{background:#fff;color:var(--cs-deep)}" +
    ".cs-band h2{margin:0;flex:1;font-size:1.3rem;line-height:1.15;color:#fff}" +
    ".cs-band .n{flex:none;font-size:.8rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;opacity:.9}" +
    ".cs-cols{columns:19rem;column-gap:28px;column-rule:1px solid var(--rule,#efe9ed);padding:16px 18px 6px;font-size:.97rem;line-height:1.4}" +
    ".cs b{font-weight:800;color:var(--cs-cd)}" +
    ".cs-sc{margin:0 0 16px;break-inside:avoid}.cs-pt,.cs-h{break-after:avoid}" +
    ".cs-fig,.cs tr,.cs li,.cs-ky,.cs-cd,.cs-tr,.cs-mw,.cs-mi,.cs-fl,.cs-py,.cs-cv,.cs-lg{break-inside:avoid}" +
    ".cs-pt{font-size:.78rem;font-weight:900;letter-spacing:.09em;text-transform:uppercase;color:var(--cs-cd);border-bottom:2px solid var(--cs-c);padding-bottom:3px;margin:2px 0 8px}" +
    ".cs-h{font-weight:900;font-size:1.06rem;line-height:1.2;margin-bottom:5px}" +
    ".cs-ul{margin:0;padding:0 0 0 1.1em;list-style:none}.cs-ul li{position:relative;margin:0 0 3px}" +
    ".cs-ul li::before{content:'';position:absolute;left:-.85em;top:.55em;width:.4em;height:.4em;border-radius:2px;background:var(--cs-c)}" +
    ".cs-cd{margin:0 0 5px;padding-left:9px;border-left:3px solid var(--cs-c)}.cs-cds.big .cs-hd{font-size:1.1em}" +
    ".cs-tb{width:100%;border-collapse:collapse;font-size:.92em;line-height:1.3}" +
    ".cs-tb thead th{background:var(--cs-deep);color:#fff;font-weight:800;text-align:left;padding:5px 7px}" +
    ".cs-tb tbody th{text-align:left;font-weight:800;color:var(--cs-cd);padding:5px 7px;vertical-align:top}" +
    ".cs-tb td{padding:5px 7px;vertical-align:top}.cs-tb th,.cs-tb td{overflow-wrap:break-word}" +
    ".cs-tb tbody tr:nth-child(odd){background:var(--cs-cl)}" +
    ".cs-mw{display:flex;flex-wrap:wrap;gap:4px;margin:3px 0 6px}" +
    ".cs-mw i{font-style:normal;font-weight:900;color:#fff;background:var(--cs-deep);border-radius:6px;width:1.7em;height:1.7em;display:grid;place-items:center}" +
    ".cs-mi{display:flex;flex-wrap:wrap;gap:2px 14px}.cs-L{font-size:1.08em}" +
    ".cs-ph{font-style:italic;font-weight:700;margin-top:5px;color:var(--cs-cd)}" +
    ".cs-fl{display:flex;flex-wrap:wrap;align-items:center;gap:5px}" +
    ".cs-fl.col{flex-direction:column;align-items:flex-start;gap:2px}.cs-fl.col .cs-ar{padding-left:14px}" +
    ".cs-sw{display:inline-flex;align-items:center;gap:5px}" +
    ".cs-st{background:var(--cs-cl);border:1.5px solid var(--cs-c);border-radius:8px;padding:2px 8px}" +
    ".cs-ar{font-weight:900;color:var(--cs-cd);display:inline-flex;align-items:baseline;gap:4px}" +
    ".cs-fl em{font-style:italic;font-weight:700;font-size:.86em;color:var(--muted,#685c66)}" +
    ".cs-fig{margin:4px 0 8px;text-align:center}.cs-fig svg{display:inline-block;max-width:100%;height:auto;max-height:300px;width:auto}" +
    ".cs-fig .rsf{width:100%!important;max-width:420px}" +
    ".cs-ky{display:flex;gap:8px;margin:0 0 4px;align-items:baseline}" +
    ".cs-ky i{flex:none;font-style:normal;font-weight:900;font-size:.82em;color:#fff;background:#6b46a8;border-radius:50%;width:1.55em;height:1.55em;display:grid;place-items:center;transform:translateY(.12em)}" +
    ".cs-cv{display:block;width:100%;max-width:420px;height:auto}.cs-cv .gr{stroke:var(--rule,#efe9ed);stroke-width:1}.cs-cv .ax{fill:none;stroke:var(--text,#3b2e3a);stroke-width:1.6}" +
    ".cs-cv .cu{fill:none;stroke-width:2.6;stroke-linecap:round}.cs-cv .mk{stroke:var(--muted,#685c66);stroke-dasharray:3 3}" +
    ".cs-cv .mkl{font-size:9px;font-weight:900;fill:var(--muted,#685c66)}.cs-cv .axl{font-size:9.5px;font-weight:800;fill:var(--muted,#685c66)}" +
    ".cs-lg{display:flex;flex-wrap:wrap;gap:2px 14px;margin-top:3px;font-size:.92em}" +
    ".cs-lg i{display:inline-block;width:1.4em;height:.3em;border-radius:2px;margin-right:6px;vertical-align:middle}" +
    ".cs-py{display:flex;flex-direction:column;align-items:center;gap:3px}" +
    ".cs-py div{text-align:center;background:var(--cs-cl);border:1.5px solid var(--cs-c);border-radius:6px;padding:2px 6px}" +
    ".cs-tr{margin-top:6px;background:#FFE68A;color:#3b2e3a;border:2px solid #3b2e3a;border-radius:10px 10px 10px 18px;padding:5px 10px 6px;font-style:italic;font-weight:700;line-height:1.3}" +
    ".cs-tr .cs-tl{font-style:normal;font-weight:900;font-size:.76em;letter-spacing:.1em;text-transform:uppercase;color:#8a5d00;margin-right:4px}.cs-tr b{color:#3b2e3a}" +
    ".cs-lr{margin:6px 18px 18px;border-radius:14px;background:var(--cs-cl);padding:14px 16px}" +
    ".cs-lrh{font-weight:900;font-size:.82rem;letter-spacing:.1em;text-transform:uppercase;color:var(--cs-cd);margin-bottom:6px}" +
    ".cs-lr>ol{margin:0;padding-left:1.4em;display:grid;gap:14px;list-style:decimal}.cs-lr>ol>li::marker{font-weight:900;color:var(--cs-cd)}" +
    ".cs-q{margin:0 0 4px;font-weight:700}.cs-ch{margin:0 0 6px;padding-left:1.6em;list-style:upper-alpha}.cs-ch li{margin:0 0 2px}" +
    ".cs-ans summary{cursor:pointer;font-weight:800;color:var(--cs-cd);width:fit-content}" +
    ".cs-ans summary:focus-visible{outline:3px solid var(--hub,#6b46a8);outline-offset:2px;border-radius:4px}" +
    ".cs-ans p{margin:6px 0 0}.cs-a{font-weight:900;color:var(--cs-cd)}" +
    "@media (max-width:520px){.cs-tb{font-size:.88em}.cs-cols{padding:14px 14px 4px}.cs-lr{margin:6px 12px 14px}.cs-band{padding:10px 12px}}";

  function mount(el, data, opts){
    opts = opts || {};
    if (!document.getElementById("cs-css")) { var st = document.createElement("style"); st.id = "cs-css"; st.textContent = CSS; document.head.appendChild(st); }
    var cs = (data && data.courses) || [];
    if (!cs.length) { el.innerHTML = '<p class="cs-lede">No study guide for this hub yet.</p>'; return; }
    var fig = opts.fig || function(){ return ""; };
    el.innerHTML = '<div class="cs">' +
      '<p class="cs-lede">Every slide of the video, written out: the facts, the diagrams, the memory tricks on yellow notes, and each course\'s lightning round at the end. Try the questions before you open the answers.</p>' +
      (opts.video ? '<div class="cs-top"><a class="btn btn-ghost" href="' + esc(opts.video) + '" data-cs="video">Watch the video</a></div>' : "") +
      '<ul class="cs-jump" aria-label="Courses">' + cs.map(function(c){ return '<li><button type="button" data-cs="jump" data-ch="' + esc(c.id) + '" style="' + vars(c) + '"><span class="cs-chip">' + esc(c.code) + "</span>" + esc(c.title) + "</button></li>"; }).join("") + "</ul>" +
      cs.map(function(c, i){
        return '<section class="cs-course" id="cs-' + esc(c.id) + '" style="' + vars(c) + '" aria-labelledby="csh-' + esc(c.id) + '">' +
          '<div class="cs-band"><span class="cs-chip">' + esc(c.code) + '</span><h2 id="csh-' + esc(c.id) + '">' + esc(c.title) + '</h2><span class="n">' + (i + 1) + " of " + cs.length + "</span></div>" +
          '<div class="cs-cols">' + scenes(c.scenes, fig) + "</div>" + lightning(c.quiz, false) + "</section>";
      }).join("") + "</div>";
    el.addEventListener("click", function(e){
      var b = e.target.closest('[data-cs="jump"]'); if (!b) return;
      var sec = el.querySelector("#cs-" + b.getAttribute("data-ch"));
      if (sec) { sec.scrollIntoView({ behavior: window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); var h = sec.querySelector("h2"); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); } }
    });
    if (opts.track) opts.track("video:sheet");
  }

  var API = { mount: mount, scene: scene, scenes: scenes, lightning: lightning, vars: vars, css: CSS };
  if (typeof module === "object" && module.exports) module.exports = API;
  if (typeof window !== "undefined") window.shCramSheet = API;
})();
