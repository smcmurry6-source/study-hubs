/* The cram video's picture, in one page: window.draw(t) sets everything on screen from the time alone (out/timeline.json),
   so a frame is the same however often or in whatever order it is drawn, and render.mjs can draw stretches of the video in
   parallel. draw(t) returns whether anything changed since the last frame, so a frame where nothing moved is not
   captured again. Every write to the page goes through S/V/A/K/T below, which remember the last value and flag a change.

   Runs in the page (stage.mjs puts it there with window.TL, the timeline, and window.G, the drawings). */
(function(){
  "use strict";
  var TL = window.TL, G = window.G, FPS = TL.fps;
  var mouthSvg = eval("(" + G.mouthSrc + ")");
  var DIRTY = false;
  var $ = function(s, r){ return (r || document).querySelector(s); }, $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function S(el, k, v){ var c = el.__s || (el.__s = {}); if (c[k] !== v) { el.style[k] = v; c[k] = v; DIRTY = true; } }
  function V(el, k, v){ var c = el.__s || (el.__s = {}); if (c[k] !== v) { el.style.setProperty(k, v); c[k] = v; DIRTY = true; } }
  function A(el, k, v){ var c = el.__a || (el.__a = {}); if (c[k] !== v) { el.setAttribute(k, v); c[k] = v; DIRTY = true; } }
  function K(el, k, on){ var c = el.__k || (el.__k = {}); on = !!on; if (c[k] !== on) { el.classList.toggle(k, on); c[k] = on; DIRTY = true; } }
  function T(el, h){ if (el.__h !== h) { el.innerHTML = h; el.__h = h; DIRTY = true; } }
  var clamp = function(x, a, b){ a = a == null ? 0 : a; b = b == null ? 1 : b; return x < a ? a : x > b ? b : x; };
  var lerp = function(a, b, k){ return a + (b - a) * k; };
  var eout = function(x){ x = clamp(x); return 1 - Math.pow(1 - x, 3); };
  var io = function(x){ x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  var back = function(x){ x = clamp(x); var c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  var r2 = function(x){ return Math.round(x * 100) / 100; }, r1 = function(x){ return Math.round(x * 10) / 10; };
  var rnd = function(i, j){ var x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); };
  var esc = function(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
  var fmt = function(s){ return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); };
  function div(cls, html){ var d = document.createElement("div"); if (cls) d.className = cls; if (html != null) d.innerHTML = html; return d; }
  function seen(t0, t, dur){ return clamp((t - t0) / dur); }

  /* ---------- the courses' colors ---------- */
  var COL = G.colors;
  function setColors(el, ch){ var c = COL[ch] || COL._; el.style.setProperty("--c", c[0]); el.style.setProperty("--cd", c[1]); el.style.setProperty("--cl", c[2]); }

  /* ---------- what is where on the timeline ---------- */
  var BL = {}; TL.blocks.forEach(function(b){ if (!BL[b.kind]) BL[b.kind] = b; });
  var chapters = TL.blocks.filter(function(b){ return b.kind === "chapter"; });
  var SC = TL.scenes, CARDS = TL.cards;
  var cardOf = {}; CARDS.forEach(function(c){ cardOf[c.ch] = c; });
  /* when each scene is on screen: from its start until the next scene has slid it away (or a chapter card or the studio
     has covered it) */
  SC.forEach(function(s, i){
    var n = SC[i + 1];
    s.next = n && n.ch === s.ch ? n : null;
    s.vis1 = s.next ? s.next.t0 + 0.5 : n ? cardOf[n.ch].t0 + 0.9 : BL.outro.t0 + 0.9;
    s.first = !SC[i - 1] || SC[i - 1].ch !== s.ch;
    s.q = s.type === "quiz" ? SC.filter(function(x){ return x.ch === s.ch && x.type === "quiz"; }).indexOf(s) : -1;
    s.nq = SC.filter(function(x){ return x.ch === s.ch && x.type === "quiz"; }).length;
  });
  function sceneAt(t){ var cur = null; for (var i = 0; i < SC.length; i++) { if (SC[i].t0 <= t) cur = SC[i]; else break; } return cur; }
  function chapterAt(t){ var cur = null; chapters.forEach(function(c){ if (c.t0 <= t) cur = c; }); return cur; }

  /* ---------- small drawings ---------- */
  var STAR = '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.6 6.1 6.6.6-5 4.4 1.5 6.5L12 16.7l-5.7 3.4 1.5-6.5-5-4.4 6.6-.6z" fill="#FFD95A" stroke="#3B2E3A" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  var BOLT = '<svg viewBox="0 0 24 24"><path d="M13.5 2 4 13.5h6.5L9.5 22 20 9.5h-6.6z" fill="#FFD95A" stroke="#3B2E3A" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  var CHECK = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="#2FB673" stroke="#1f7a45" stroke-width="1.6"/><path d="M7 12.4l3.2 3.2L17.2 8.6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- Timmy ---------- */
  var BLINKS = []; for (var b = 3.1; b < TL.dur; b += 2.6 + rnd(b, 3) * 2.4) BLINKS.push(b);
  function mouthAt(t){ var f = Math.floor(t * FPS); f -= f % 2; return Math.round((TL.mouth[clamp(f, 0, TL.mouth.length - 1)] || 0) * 10) / 10; }
  function blinkAt(t){ var f = Math.floor(t * FPS); f -= f % 2; var tt = f / FPS; for (var i = 0; i < BLINKS.length; i++) { var d = tt - BLINKS[i]; if (d >= 0 && d < 0.14) return 0.12; if (d < 0) break; } return 1; }
  function talk(root, t, opt){
    /* his mouth and eyes on twos (15 drawings a second, the way a cartoon is animated). His body only breathes, slowly
       and smoothly, and his arm stays still: a bob and an arm that followed his voice jumped every two frames (Sam, on the
       first cut: "It looks jittery") */
    opt = opt || {};
    var o = opt.shut ? 0 : mouthAt(t), f = Math.floor(t * FPS); f -= f % 2;
    var tt = f / FPS, wob = Math.round(Math.sin(tt * 1.9) * 10) / 10;
    $$(".tm-mouth", root).forEach(function(m){ T(m, mouthSvg(o, wob, G.INK)); });
    var bl = blinkAt(t);
    $$(".shpet-eye", root).forEach(function(e){ S(e, "transform", "scaleY(" + bl + ")"); });
    var tim = $(".tm-timmy", root);
    if (tim) S(tim, "transform", "translateY(" + r1(Math.sin(tt * 1.4) * (opt.bob ? 2 : 1)) + "px)");
    var arm = $(".tm-arm-r", root);
    if (arm) S(arm, "transform", "rotate(" + r1(opt.wave != null ? opt.wave : 0) + "deg)");
  }
  function prepTimmy(root){
    $$(".shpet-eye", root).forEach(function(e){ e.style.transformBox = "fill-box"; e.style.transformOrigin = "50% 55%"; });
    $$(".tm-arm-r", root).forEach(function(a){ a.style.transformBox = "fill-box"; a.style.transformOrigin = "0% 20%"; });
    $$(".tm-timmy", root).forEach(function(a){ a.style.transformBox = "fill-box"; a.style.transformOrigin = "50% 100%"; });
  }

  /* ---------- the fixed layers ---------- */
  var bg = $("#bg"), head = $("#head"), prog = $("#prog"), scenesEl = $("#scenes"), chapsEl = $("#chaps"), booth = $("#booth");
  var studio = $("#studio"), title = $("#title"), endc = $("#end"), fadeEl = $("#fade");
  prepTimmy(booth); prepTimmy(studio); prepTimmy(title); prepTimmy(endc);
  prog.innerHTML = chapters.map(function(c){ return "<i><s style=\"background:" + (COL[c.id] || COL._)[0] + "\"></s></i>"; }).join("");
  var progBars = $$("#prog s");

  /* confetti: ink-lined bits in the site's colors, thrown from the middle */
  var CONF = ["#FFD95A", "#F7A3BA", "#8FD0F2", "#9BE3B8", "#FFB86B", "#FFFDF6", "#E5484D", "#8A76D6"];
  $$(".conf").forEach(function(box, bi){
    for (var i = 0; i < 48; i++) { var e = document.createElement("i"), s = 16 + rnd(i, bi) * 24, kind = i % 3; e.style.width = s + "px"; e.style.height = (kind === 1 ? s * 0.45 : s) + "px"; e.style.borderRadius = kind === 0 ? "50%" : "5px"; e.style.background = CONF[(i + bi) % CONF.length]; box.appendChild(e); }
  });
  function confetti(box, u, bi){
    var kids = box.children, f = 1 - Math.exp(-3.2 * u);
    for (var i = 0; i < kids.length; i++) {
      var a = rnd(i, bi + 7) * Math.PI * 2, v = 520 + rnd(i, bi + 3) * 900, x = 960 + Math.cos(a) * v * f * 1.25, y = 480 + Math.sin(a) * v * f * 0.8 + 300 * u * u;
      S(kids[i], "transform", u <= 0 ? "translate(-200px,-200px)" : "translate(" + r1(x) + "px," + r1(y) + "px) rotate(" + Math.round((rnd(i, bi) - 0.5) * 900 * f) + "deg)");
      S(kids[i], "opacity", u <= 0 ? "0" : String(r2(clamp(1.6 - u * 0.7))));
    }
  }

  /* ---------- the scenes: one builder and one animator for each type ---------- */
  function fitFs(el, box, fs, min){
    /* shrink the scene's type until its body fits */
    el.style.setProperty("--fs", fs + "px");
    var guard = 0;
    while (guard++ < 40 && fs > min && (box.scrollHeight > box.clientHeight + 2 || box.scrollWidth > box.clientWidth + 2)) { fs -= 1.5; el.style.setProperty("--fs", fs + "px"); }
    return fs;
  }
  function reveal(el, p, dy, dx){
    /* a step coming in: p from 0 (not yet) to 1 */
    if (p <= 0) { S(el, "opacity", "0"); S(el, "transform", "translate(" + (dx || 0) + "px," + (dy || 0) + "px)"); return; }
    var e = back(p);
    S(el, "opacity", String(r2(clamp(p * 2.4))));
    S(el, "transform", "translate(" + r1((1 - e) * (dx || 0)) + "px," + r1((1 - e) * (dy || 0)) + "px)");
  }
  function pop(el, p, from){
    if (p <= 0) { S(el, "opacity", "0"); S(el, "transform", "scale(" + (from || 0.86) + ")"); return; }
    S(el, "opacity", String(r2(clamp(p * 2.4))));
    S(el, "transform", "scale(" + r2(lerp(from || 0.86, 1, back(p))) + ")");
  }
  function stepState(s, t){
    /* each step's progress, and which one is the newest */
    var cur = -1, ps = s.steps.map(function(at, k){ if (t >= at) cur = k; return seen(at, t, 0.42); });
    return { ps: ps, cur: cur };
  }

  var B = {};
  B.bullets = function(s, d, body){
    var box = div("bl");
    box.innerHTML = d.items.map(function(x, i){ return '<div class="it"><div class="hl"></div><div class="n">' + (i + 1) + '</div><div class="tx">' + fmt(x) + "</div></div>"; }).join("");
    body.appendChild(box);
    var n = d.items.length;
    fitFs(s.el, body, n <= 2 ? 60 : n === 3 ? 54 : n === 4 ? 50 : n === 5 ? 46 : 42, 28);
    var its = $$(".it", box), hls = $$(".hl", box);
    return function(t){
      var st = stepState(s, t);
      its.forEach(function(el, k){ reveal(el, st.ps[k], 28, 0); });
      hls.forEach(function(el, k){
        var on = k === st.cur, p = seen(s.steps[k], t, 0.35), off = k < st.cur ? seen(s.steps[k + 1], t, 0.35) : 0;
        S(el, "transform", "scaleX(" + r2(eout(p)) + ")"); S(el, "opacity", String(r2(on || k === st.cur ? 1 : 1 - off)));
      });
    };
  };
  B.cards = function(s, d, body){
    /* the grid whose cells come closest to 1.5 : 1 */
    var n = d.cards.length, Wb = body.clientWidth, Hb = body.clientHeight, best = null;
    [1, 2, 3, 4, 5, 6].forEach(function(c){ if (c > n || (n === 5 && c === 4)) return; var r = Math.ceil(n / c); if (c * r - n >= c) return; var a = ((Wb - 30 * (c - 1)) / c) / ((Hb - 30 * (r - 1)) / r), sc = Math.abs(Math.log(a / 1.5)) + (c === 1 && n > 2 ? 1 : 0) + 0.6 * (c * r - n); if (!best || sc < best[0]) best = [sc, c, r]; });
    var cols = best[1], rows = best[2];
    var box = div("cg" + (d.big ? " big" : ""));
    box.style.gridTemplateColumns = "repeat(" + cols + ", 1fr)"; box.style.gridTemplateRows = "repeat(" + rows + ", 1fr)";
    box.innerHTML = d.cards.map(function(c){ return '<div class="cc"><div class="h">' + fmt(c.head) + '</div><div class="bd">' + fmt(c.body) + "</div></div>"; }).join("");
    body.appendChild(box);
    var ccs = $$(".cc", box);
    fitFs(s.el, body, rows === 1 ? 52 : 46, 26);
    /* a card's text may not fit its cell: shrink until every card fits */
    var fs = parseFloat(s.el.style.getPropertyValue("--fs")), g = 0;
    while (g++ < 30 && fs > 24 && ccs.some(function(c){ return c.scrollHeight > c.clientHeight + 2; })) { fs -= 1.5; s.el.style.setProperty("--fs", fs + "px"); }
    /* a big head stays on one line: shrink it alone until it fits its card */
    if (d.big) $$(".h", box).forEach(function(h){ var f = parseFloat(getComputedStyle(h).fontSize), k = 0; while (k++ < 40 && f > 26 && h.scrollWidth > h.clientWidth + 1) { f -= 2; h.style.fontSize = f + "px"; } });
    return function(t){ var st = stepState(s, t); ccs.forEach(function(el, k){ pop(el, st.ps[k], 0.84); }); };
  };
  B.table = function(s, d, body){
    var nc = d.heads.length;
    var w = d.heads.map(function(h, j){ return Math.max.apply(null, [h.length * 0.8].concat(d.rows.map(function(r){ return String(r[j]).length; }))); });
    w = w.map(function(x){ return Math.pow(Math.max(x, 8), 0.75); });
    var tot = w.reduce(function(a, b){ return a + b; }, 0);
    var box = div("tb");
    box.style.gridTemplateColumns = w.map(function(x){ return Math.max(12, Math.round(100 * x / tot)) + "fr"; }).join(" ");
    var h = d.heads.map(function(x){ return '<div class="th">' + fmt(x) + "</div>"; }).join("");
    h += d.rows.map(function(r, i){ return '<div class="row">' + r.map(function(c, j){ return '<div class="td c' + j + ' r' + i + '">' + fmt(c) + "</div>"; }).join("") + "</div>"; }).join("");
    box.innerHTML = h;
    body.appendChild(box);
    var n = d.rows.length;
    fitFs(s.el, body, n <= 3 ? 44 : n <= 4 ? 41 : n === 5 ? 38 : n === 6 ? 35 : 32, 22);
    var rows = d.rows.map(function(r, i){ return $$(".r" + i, box); });
    return function(t){ var st = stepState(s, t); rows.forEach(function(cells, k){ cells.forEach(function(c){ reveal(c, st.ps[k], 0, -34); }); }); };
  };
  B.mnemonic = function(s, d, body){
    var letters = d.word.replace(/[^A-Za-z0-9]/g, "").split("");
    var n = letters.length, wide = body.clientWidth;
    var tw = Math.min(150, Math.floor((wide - 16 * (n - 1)) / n));
    s.el.style.setProperty("--tw", tw + "px");
    var box = div("mn");
    var cols = n > 4 ? 2 : 1;
    var h = '<div class="tiles">' + letters.map(function(L){ return '<div class="tl">' + esc(L) + '<div class="f">' + esc(L) + "</div></div>"; }).join("") + "</div>";
    h += '<div class="ex" style="grid-template-rows:repeat(' + Math.ceil(n / cols) + ', auto)">' + d.items.map(function(x, i){ return '<div class="e"><span class="L">' + esc(letters[i]) + "</span><span>" + fmt(x.slice(0, 1)) + fmt(x.slice(1)) + "</span></div>"; }).join("") + "</div>";
    if (d.phrase) h += '<div class="ph">' + esc(d.phrase).split(" ").map(function(w){ return "<em>" + w.slice(0, 1) + "</em>" + w.slice(1); }).join(" ") + "</div>";
    box.innerHTML = h;
    body.appendChild(box);
    var ph = $(".ph", box);
    fitFs(s.el, body, n > 4 ? 42 : 48, 26);
    if (ph) {
      /* the phrase banner shrinks until it fits under the list */
      var ex = $(".ex", box), fsP = 46, g = 0;
      while (g++ < 30 && (ph.offsetWidth > body.clientWidth || ex.offsetTop + ex.offsetHeight > body.clientHeight - ph.offsetHeight - 16) && fsP > 24) { fsP -= 2; ph.style.fontSize = fsP + "px"; if (ex.offsetTop + ex.offsetHeight > body.clientHeight - ph.offsetHeight - 16) { var fs = parseFloat(s.el.style.getPropertyValue("--fs")) - 1.5; s.el.style.setProperty("--fs", fs + "px"); } }
    }
    var tls = $$(".tl", box), fs2 = $$(".tl .f", box), es = $$(".e", box);
    return function(t){
      var st = stepState(s, t);
      tls.forEach(function(el, k){
        var p = seen(s.steps[k], t, 0.5);
        S(fs2[k], "transform", p <= 0 ? "rotateY(90deg)" : "rotateY(" + Math.round((1 - back(p)) * 90) + "deg)");
        S(fs2[k], "opacity", p <= 0 ? "0" : "1");
        S(el, "transform", "translateY(" + r1(-20 * Math.sin(Math.PI * clamp(p * 1.3))) + "px)");
      });
      es.forEach(function(el, k){ reveal(el, st.ps[k], 0, -30); });
      if (ph) { var p = s.star == null ? 0 : seen(s.star, t, 0.5); S(ph, "opacity", String(r2(clamp(p * 2)))); S(ph, "transform", "translateY(" + r1((1 - back(p)) * 40) + "px) scale(" + r2(lerp(0.9, 1, back(p))) + ")"); }
    };
  };
  B.flow = function(s, d, body){
    var box = div("fl"), n = d.steps.length, Wb = body.clientWidth, Hb = body.clientHeight;
    /* a row of long steps reads better as a column */
    if (d.layout === "row" && (n >= 5 || Math.max.apply(null, d.steps.map(function(x){ return x.length; })) > 26 - 3 * (n - 3))) d = Object.assign({}, d, { layout: "col" });
    var svgNS = "http://www.w3.org/2000/svg";
    var sv = document.createElementNS(svgNS, "svg"); sv.setAttribute("class", "ar"); sv.setAttribute("viewBox", "0 0 " + Wb + " " + Hb);
    sv.innerHTML = '<defs><marker id="ah' + s.id + '" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#3B2E3A"/></marker></defs>';
    box.appendChild(sv);
    var pos = [], bw, bh, fs = 34, arcs = [], labPos = [];
    if (d.layout === "row") {
      var gap = d.labels ? 120 : 86; bw = (Wb - gap * (n - 1)) / n; bh = Math.min(Hb * 0.66, Math.max(220, bw * 1.0)); fs = n >= 5 ? 33 : n === 4 ? 37 : 42;
      for (var i = 0; i < n; i++) pos.push([i * (bw + gap), (Hb - bh) / 2]);
      for (i = 1; i < n; i++) { var x0 = pos[i - 1][0] + bw + 10, x1 = pos[i][0] - 14, y = Hb / 2; arcs.push("M" + x0 + " " + y + " L" + x1 + " " + y); labPos.push([(x0 + x1) / 2, y - 46]); }
    } else if (d.layout === "col") {
      var g2 = n >= 5 ? 28 : 40; bh = Math.min(130, (Hb - g2 * (n - 1)) / n); bw = Math.min(1150, Wb * 0.76); fs = Math.min(38, Math.round(bh * 0.4));
      var x = d.labels ? (Wb - bw) * 0.32 : (Wb - bw) / 2;
      var top = (Hb - (bh * n + g2 * (n - 1))) / 2;
      for (i = 0; i < n; i++) pos.push([x, top + i * (bh + g2)]);
      for (i = 1; i < n; i++) { var xx = x + bw / 2, y0 = pos[i - 1][1] + bh + 6, y1 = pos[i][1] - 8; arcs.push("M" + xx + " " + y0 + " L" + xx + " " + y1); labPos.push([xx + 34, (y0 + y1) / 2, "l"]); }
    } else {
      bw = n <= 4 ? 470 : 400; bh = n <= 4 ? 150 : 132; fs = n <= 4 ? 35 : 31;
      var cx = Wb / 2, cy = Hb / 2, rx = (Wb - bw) / 2 - 10, ry = (Hb - bh) / 2 - 4;
      var ang = function(k){ return -Math.PI / 2 + (k * 2 * Math.PI) / n; };
      for (i = 0; i < n; i++) pos.push([cx + rx * Math.cos(ang(i)) - bw / 2, cy + ry * Math.sin(ang(i)) - bh / 2]);
      for (i = 0; i < n; i++) {
        var a0 = ang(i), a1 = ang(i + 1), pts = [];
        /* the arc between two boxes, along the ellipse, starting and ending clear of them */
        var inside = function(px, py){ for (var k = 0; k < n; k++) { if (px > pos[k][0] - 12 && px < pos[k][0] + bw + 12 && py > pos[k][1] - 12 && py < pos[k][1] + bh + 12) return true; } return false; };
        for (var j = 0; j <= 60; j++) { var a = a0 + (a1 - a0) * j / 60, px = cx + rx * Math.cos(a), py = cy + ry * Math.sin(a); if (!inside(px, py)) pts.push([px, py]); }
        if (pts.length < 2) { pts = [[cx + rx * Math.cos((a0 + a1) / 2) - 20, cy + ry * Math.sin((a0 + a1) / 2)], [cx + rx * Math.cos((a0 + a1) / 2) + 20, cy + ry * Math.sin((a0 + a1) / 2)]]; }
        arcs.push("M" + pts.map(function(p){ return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L"));
        var mid = pts[Math.floor(pts.length / 2)]; labPos.push([mid[0] + (mid[0] - cx) * 0.18, mid[1] + (mid[1] - cy) * 0.2]);
      }
    }
    s.el.style.setProperty("--fs", fs + "px");
    var paths = arcs.map(function(dd){ var p = document.createElementNS(svgNS, "path"); p.setAttribute("d", dd); p.setAttribute("fill", "none"); p.setAttribute("stroke", "#3B2E3A"); p.setAttribute("stroke-width", "7"); p.setAttribute("stroke-linecap", "round"); p.setAttribute("marker-end", "url(#ah" + s.id + ")"); sv.appendChild(p); return p; });
    var bxs = d.steps.map(function(x, i){ var b = div("bx", '<span class="k">' + (i + 1) + "</span><span>" + fmt(x) + "</span>"); b.style.left = pos[i][0] + "px"; b.style.top = pos[i][1] + "px"; b.style.width = bw + "px"; b.style.height = bh + "px"; box.appendChild(b); return b; });
    var labs = (d.labels || []).map(function(x, i){ var l = div("lb", fmt(x)); l.style.left = labPos[i][0] + "px"; l.style.top = labPos[i][1] + "px"; if (labPos[i][2] === "l") { l.style.transform = "translate(0,-50%)"; } box.appendChild(l); return l; });
    body.appendChild(box);
    /* a box's words may not fit it: shrink them */
    var g = 0; while (g++ < 30 && fs > 20 && bxs.some(function(b){ return b.scrollHeight > b.clientHeight + 2 || b.scrollWidth > b.clientWidth + 2; })) { fs -= 1.5; s.el.style.setProperty("--fs", fs + "px"); }
    var lens = paths.map(function(p){ var L = p.getTotalLength(); p.style.strokeDasharray = L + " " + L; return L; });
    return function(t){
      var st = stepState(s, t);
      bxs.forEach(function(el, k){ pop(el, st.ps[k], 0.8); K(el, "cur", k === st.cur && st.cur < n - 1 + (d.layout === "cycle" ? 1 : 0)); });
      paths.forEach(function(p, k){
        /* the arrow into step k+1 draws just before it shows; a cycle's last arrow closes the loop after the last step */
        var at = k + 1 < n ? s.steps[k + 1] - 0.3 : s.steps[n - 1] + 0.5;
        var u = eout(seen(at, t, 0.45));
        S(p, "strokeDashoffset", String(Math.round(lens[k] * (1 - u)))); S(p, "opacity", u > 0 ? "1" : "0");
        if (labs[k]) S(labs[k], "opacity", String(r2(clamp((u - 0.4) * 2))));
      });
    };
  };
  B.figure = function(s, d, body){
    var f = G.figs[d.fig];
    var box = div("fg");
    var svg = f.svg.replace(/__U__/g, "u" + s.id.replace(/\W/g, "") + "-");
    box.innerHTML = '<div class="pic"><div class="zoom">' + svg + '</div></div><div class="keys">' + d.items.map(function(x){ var m = x.match(/^([A-J]):\s*(.*)$/); var txt = m[2], k = txt.indexOf(": "); if (k > 0) txt = "**" + txt.slice(0, k) + "**" + txt.slice(k); return '<div class="ky"><div class="hl"></div><div class="L">' + m[1] + '</div><div class="tx">' + fmt(txt) + "</div></div>"; }).join("") + "</div>";
    body.appendChild(box);
    var keys = $(".keys", box);
    if (s.trickH) keys.style.paddingBottom = s.trickH + "px";
    var n = d.items.length;
    /* the key fits above the trick's note, measured from its last item (a column's scroll height misses what runs into
       its padding): the type shrinks, then the picture gives up some width, then the note's words shrink */
    var over = function(){ var kr = keys.getBoundingClientRect(), last = $$(".ky", keys).pop(); return !!last && last.getBoundingClientRect().bottom > kr.bottom - (parseFloat(keys.style.paddingBottom) || 0) + 2; };
    var fitKeys = function(){ var f = n <= 3 ? 42 : n <= 5 ? 37 : 33, g = 0; s.el.style.setProperty("--fs", f + "px"); while (g++ < 40 && f > 22 && over()) { f -= 1.5; s.el.style.setProperty("--fs", f + "px"); } };
    fitKeys();
    if (over()) {
      $(".pic", box).style.width = "44%";
      var tk = $(".trick", s.el);
      if (tk && s.trickH) { tk.style.left = (64 + Math.round((s.el.querySelector(".card").clientWidth - 128) * 0.44) + 40) + "px"; s.trickH = tk.offsetHeight + 30; keys.style.paddingBottom = s.trickH + "px"; }
      fitKeys();
      var tx2 = tk && $(".tx", tk), f2 = tx2 ? parseFloat(getComputedStyle(tx2).fontSize) : 0, g3 = 0;
      while (tk && s.trickH && over() && f2 > 22 && g3++ < 12) { f2 -= 2; tx2.style.fontSize = f2 + "px"; s.trickH = tk.offsetHeight + 30; keys.style.paddingBottom = s.trickH + "px"; }
    }
    var pic = $(".pic", box), zoom = $(".zoom", box), pr = pic.getBoundingClientRect();
    var labs = {};
    $$(".rsf-lab", pic).forEach(function(g){ var tx = $("text", g); if (tx) labs[tx.textContent.trim()] = g; });
    var targets = d.items.map(function(x){
      var L = x[0], g = labs[L];
      if (!g) return null;
      var disc = $(".rsf-disc", g) || $("circle", g), r = disc.getBoundingClientRect();
      var ring = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      ring.setAttribute("class", "hlring"); ring.setAttribute("cx", disc.getAttribute("cx")); ring.setAttribute("cy", disc.getAttribute("cy")); ring.setAttribute("r", disc.getAttribute("r")); ring.style.opacity = "0";
      g.appendChild(ring);
      /* zoom toward the label's lead: its other end, the dot on the structure, when there is one */
      var dot = $(".rsf-dot", g), dr = dot ? dot.getBoundingClientRect() : r;
      return { g: g, ring: ring, r0: parseFloat(disc.getAttribute("r")), x: (dr.left + dr.right) / 2 - pr.left, y: (dr.top + dr.bottom) / 2 - pr.top };
    });
    var kys = $$(".ky", box), hls = $$(".ky .hl", box);
    var Z = 1.14;
    return function(t){
      var st = stepState(s, t);
      kys.forEach(function(el, k){ reveal(el, st.ps[k], 0, -30); });
      hls.forEach(function(el, k){ var on = k === st.cur; S(el, "transform", "scaleX(" + r2(eout(seen(s.steps[k], t, 0.35))) + ")"); S(el, "opacity", on ? "1" : "0"); });
      targets.forEach(function(g, k){
        if (!g) return;
        K(g.g, "hl", k === st.cur);
        var p = seen(s.steps[k], t, 0.9);
        A(g.ring, "r", String(r1(g.r0 + 22 * eout(p)))); S(g.ring, "opacity", p > 0 && p < 1 ? String(r2(1 - p)) : "0");
      });
      /* the camera on the picture: in toward the newest label, moving from the last one */
      var cur = st.cur, prev = cur - 1;
      var a = prev >= 0 && targets[prev] ? targets[prev] : null, b2 = cur >= 0 && targets[cur] ? targets[cur] : null;
      var u = cur >= 0 ? io(seen(s.steps[cur], t, 0.8)) : 0;
      var za = a ? Z : 1, zb = b2 ? Z : 1;
      var pa = a || b2 || { x: pr.width / 2, y: pr.height / 2 }, pb = b2 || pa;
      var z = lerp(za, zb, u), px = lerp(pa.x, pb.x, u), py = lerp(pa.y, pb.y, u);
      S(zoom, "transform", "translate(" + r1(px * (1 - z)) + "px," + r1(py * (1 - z)) + "px) scale(" + r2(z) + ")");
    };
  };
  B.curves = function(s, d, body){
    var Wb = body.clientWidth, Hb = body.clientHeight, svgNS = "http://www.w3.org/2000/svg";
    var LG = Math.round(Wb * 0.34), Wp = Wb - LG - 30;
    var L = 120, R = 40, Tp = 30, Bt = 96, pw = Wp - L - R, ph = Hb - Tp - Bt;
    var X = function(x){ return L + pw * x / 100; }, Y = function(y){ return Tp + ph * (1 - clamp(y, 0, 100) / 100); };
    var cols = [getComputedStyle(s.el).getPropertyValue("--cd").trim() || "#6b46a8", "#3B2E3A", "#E64D72", "#3D9BE0"];
    var fn = function(c, x){
      if (c.kind === "sigmoid") return 100 / (1 + Math.exp(-(x - c.a) * c.b / 10));
      if (c.kind === "hyperbola") return c.b * x / (c.a + x);
      if (c.kind === "line") return c.a * x + c.b;
      return c.b * Math.pow(0.5, x / c.a);
    };
    var h = '<svg viewBox="0 0 ' + Wp + " " + Hb + '" style="width:' + Wp + 'px"><defs><marker id="ax' + s.id + '" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#3B2E3A"/></marker></defs>';
    [25, 50, 75].forEach(function(g){ h += '<line class="gr" x1="' + X(0) + '" x2="' + X(100) + '" y1="' + Y(g) + '" y2="' + Y(g) + '"/><line class="gr" y1="' + Y(0) + '" y2="' + Y(100) + '" x1="' + X(g) + '" x2="' + X(g) + '"/>'; });
    h += '<path class="ax" d="M' + X(0) + " " + Y(0) + " L" + (X(100) + 30) + " " + Y(0) + '" marker-end="url(#ax' + s.id + ')"/><path class="ax" d="M' + X(0) + " " + Y(0) + " L" + X(0) + " " + (Y(100) - 24) + '" marker-end="url(#ax' + s.id + ')"/>';
    h += '<text class="lab" x="' + (X(50)) + '" y="' + (Y(0) + 64) + '" text-anchor="middle">' + esc(d.x) + "</text>";
    h += '<text class="lab" transform="translate(' + (L - 54) + " " + Y(50) + ') rotate(-90)" text-anchor="middle">' + esc(d.y) + "</text>";
    (d.marks || []).forEach(function(m, i){ h += '<g class="mkg" data-i="' + i + '"><line class="mk" x1="' + X(m.x) + '" x2="' + X(m.x) + '" y1="' + Y(0) + '" y2="' + Y(100) + '"/><text class="mkl" x="' + (X(m.x) + 8) + '" y="' + (Tp - 8 - i * 28) + '">' + esc(m.label) + "</text></g>"; });
    var ends = [];
    d.curves.forEach(function(c, i){
      var pts = [], last = null;
      for (var j = 0; j <= 140; j++) { var x = j * 100 / 140, y = fn(c, x); if (y < -2 || y > 102) { if (pts.length) break; else continue; } pts.push(X(x).toFixed(1) + " " + Y(y).toFixed(1)); last = [x, y]; }
      h += '<path class="cu" data-i="' + i + '" d="M' + pts.join(" L") + '" fill="none" stroke="' + cols[i % 4] + '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"' + (i === 1 ? ' stroke-dasharray="1 0"' : "") + "/>";
      ends.push([X(last[0]), Y(last[1]), cols[i % 4], c.label]);
    });
    /* each curve's end gets a numbered dot; the names are a legend beside the plot, where they wrap */
    ends.forEach(function(e, i){ h += '<g class="cl"><circle cx="' + e[0].toFixed(1) + '" cy="' + e[1].toFixed(1) + '" r="17" fill="' + e[2] + '" stroke="#3B2E3A" stroke-width="4"/><text x="' + e[0].toFixed(1) + '" y="' + (e[1] + 8).toFixed(1) + '" text-anchor="middle" font-size="22" font-weight="1000" fill="#fff" font-family="Nunito Sans">' + (i + 1) + "</text></g>"; });
    h += "</svg>";
    h += '<div class="cvl" style="width:' + LG + 'px">' + d.curves.map(function(c, i){ return '<div class="li"><span class="sw" style="background:' + cols[i % 4] + '">' + (i + 1) + '</span><span class="tx">' + fmt(c.label) + "</span></div>"; }).join("") + "</div>";
    var box = div("cv", h);
    body.appendChild(box);
    var cus = $$(".cu", box), cls = $$(".cl", box), lis = $$(".cvl .li", box), mks = $$(".mkg", box);
    var lens = cus.map(function(p){ var Lx = p.getTotalLength(); p.style.strokeDasharray = Lx + " " + Lx; return Lx; });
    return function(t){
      cus.forEach(function(p, k){ var u = eout(seen(s.steps[k], t, 1.0)); S(p, "strokeDashoffset", String(Math.round(lens[k] * (1 - u)))); S(p, "opacity", u > 0 ? "1" : "0"); if (cls[k]) S(cls[k], "opacity", String(r2(clamp((u - 0.7) * 3.3)))); if (lis[k]) reveal(lis[k], seen(s.steps[k], t, 0.42), 0, 30); });
      mks.forEach(function(m){ S(m, "opacity", String(r2(seen(s.t0 + 0.7, t, 0.5)))); });
    };
  };
  B.pyramid = function(s, d, body){
    var n = d.levels.length, Wb = body.clientWidth, Hb = body.clientHeight, gap = 10;
    var hL = (Hb - gap * (n - 1)) / n, maxW = Math.min(Wb, 1500), minW = maxW * 0.36;
    var c = COL[s.ch] || COL._;
    var box = div("py");
    var lv = d.levels.map(function(x, i){
      var wTop = lerp(minW, maxW, i / n), wBot = lerp(minW, maxW, (i + 1) / n), y = i * (hL + gap);
      var k = i / Math.max(1, n - 1), dark = k < 0.55;
      var el = div("lv" + (dark ? "" : " dk"), '<div class="sh"></div><span>' + fmt(x) + "</span>");
      el.style.top = y + "px"; el.style.height = hL + "px"; el.style.width = wBot + "px"; el.style.marginLeft = -wBot / 2 + "px";
      var inset = (wBot - wTop) / 2;
      var sh = $(".sh", el);
      sh.style.clipPath = "polygon(" + inset + "px 0, " + (wBot - inset) + "px 0, 100% 100%, 0 100%)";
      sh.style.background = mixHex(c[1], "#FFFFFF", k * 0.72);
      el.style.padding = "0 " + (inset + 30) + "px";
      box.appendChild(el);
      return el;
    });
    body.appendChild(box);
    s.el.style.setProperty("--fs", (n <= 4 ? 40 : n <= 5 ? 36 : 32) + "px");
    /* a level's words shrink until they fit inside its slope */
    lv.forEach(function(el){ var sp = $("span", el), f = parseFloat(getComputedStyle(el).fontSize), k = 0; while (k++ < 30 && f > 18 && (sp.offsetHeight > el.clientHeight - 6 || sp.offsetWidth > el.clientWidth - parseFloat(el.style.paddingLeft) * 2 + 4)) { f -= 1.5; el.style.fontSize = f + "px"; } });
    var order = d.build === "up" ? lv.map(function(_, i){ return n - 1 - i; }) : lv.map(function(_, i){ return i; });
    return function(t){ var st = stepState(s, t); order.forEach(function(li, k){ reveal(lv[li], st.ps[k], 26, 0); }); };
  };
  B.quiz = function(s, d, body){
    var box = div("qz");
    var long = d.choices.some(function(c){ return c.length > 34; });
    var h = '<div class="bolt">' + BOLT + "Lightning round · " + (s.q + 1) + " of " + s.nq + "</div>";
    h += '<div class="stem">' + fmt(d.stem) + "</div>";
    h += '<div class="ch' + (long ? " one" : "") + '">' + d.choices.map(function(c, i){ return '<div class="c"><span class="L">' + "ABCDE"[i] + "</span><span>" + fmt(c) + '</span><span class="chk">' + (i === d.answer ? CHECK : "") + "</span></div>"; }).join("") + "</div>";
    h += '<div class="why">' + fmt(d.why) + "</div>";
    h += '<svg class="clock" viewBox="0 0 200 200"><circle cx="100" cy="100" r="82" fill="#fff" stroke="#3B2E3A" stroke-width="10"/><circle class="rg" cx="100" cy="100" r="66" fill="none" stroke="#FFD95A" stroke-width="22" transform="rotate(-90 100 100)"/><circle cx="100" cy="100" r="82" fill="none" stroke="#3B2E3A" stroke-width="10"/></svg><div class="clock num"><span></span></div>';
    box.innerHTML = h;
    s.el.querySelector(".card").appendChild(box);
    body.style.display = "none";
    var stem = $(".stem", box), ch = $(".ch", box), why = $(".why", box);
    var fs = d.stem.length <= 110 ? 48 : d.stem.length <= 170 ? 44 : 40;
    s.el.style.setProperty("--fs", fs + "px");
    var g = 0; while (g++ < 30 && fs > 24 && box.scrollHeight > box.clientHeight + 1) { fs -= 1.5; s.el.style.setProperty("--fs", fs + "px"); }
    var cs = $$(".c", box), chks = $$(".chk", box), rg = $(".rg", box), num = $(".clock.num span", box), clock = $("svg.clock", box), numBox = $(".clock.num", box);
    var C = 2 * Math.PI * 66; rg.style.strokeDasharray = C + " " + C;
    var Q = s.quiz;
    return function(t){
      cs.forEach(function(el, k){
        var p = seen(s.t0 + 0.35 + k * 0.1, t, 0.4);
        var rv = seen(Q.reveal, t, 0.4);
        if (k === d.answer) {
          K(el, "ok", rv > 0);
          S(el, "opacity", String(r2(clamp(p * 2.4))));
          S(el, "transform", "translate(" + r1((1 - back(p)) * -24) + "px,0) scale(" + r2(1 + 0.06 * Math.sin(Math.PI * clamp(rv * 1.2))) + ")");
          S(chks[k], "opacity", String(r2(clamp(rv * 2)))); S(chks[k], "transform", "scale(" + r2(back(rv)) + ")");
        } else {
          S(el, "opacity", String(r2(clamp(p * 2.4) * (1 - 0.62 * clamp(rv * 1.5)))));
          S(el, "transform", "translate(" + r1((1 - back(p)) * -24) + "px,0)");
        }
      });
      var u = clamp((t - Q.count) / (Q.reveal - Q.count));
      var live = t >= Q.count && t < Q.reveal;
      S(rg, "strokeDashoffset", String(Math.round(C * (t < Q.count ? 0 : u))));
      A(rg, "stroke", u > 0.74 ? "#E5484D" : u > 0.45 ? "#F59A1E" : "#FFD95A");
      T(num, t < Q.count ? "?" : t < Q.reveal ? String(Math.ceil((Q.reveal - t) - 1e-6)) : "");
      var cin = seen(s.t0 + 0.2, t, 0.5), cout = seen(Q.reveal, t, 0.3);
      var sc = r2(back(cin) * (1 - cout) * (live ? 1 + 0.04 * Math.sin((t - Q.count) * Math.PI * 2) : 1));
      S(clock, "transform", "scale(" + sc + ")"); S(numBox, "transform", "scale(" + sc + ")");
      var w = seen(Q.reveal + 0.15, t, 0.45); S(why, "opacity", String(r2(clamp(w * 2)))); S(why, "transform", "translateY(" + r1((1 - back(w)) * 40) + "px)");
    };
  };
  B.timmy = function(s, d, body){
    s.el.querySelector(".card").style.display = "none";
    var box = div("tm", '<div class="spot"></div><svg class="big" viewBox="0 -30 200 262">' + G.timmy("s" + s.id.replace(/\W/g, "")) + '</svg><div class="cap"><span>' + fmt(d.caption || "") + "</span></div>");
    s.el.appendChild(box);
    prepTimmy(box);
    var cap = $(".cap span", box), big = $("svg.big", box);
    return function(t){
      talk(box, t, { bob: true });
      var p = seen(s.t0 + 0.15, t, 0.55);
      S(big, "transform", "translateY(" + r1((1 - back(p)) * 160) + "px)"); S(big, "opacity", String(r2(clamp(p * 3))));
      var c = seen(s.t0 + 0.45, t, 0.5); S(cap, "opacity", String(r2(clamp(c * 2)))); S(cap, "transform", "translateY(" + r1((1 - back(c)) * 50) + "px)");
    };
  };

  function mixHex(a, b, k){
    var pa = [1, 3, 5].map(function(i){ return parseInt(a.slice(i, i + 2), 16); }), pb = [1, 3, 5].map(function(i){ return parseInt(b.slice(i, i + 2), 16); });
    return "#" + pa.map(function(v, i){ return Math.round(lerp(v, pb[i], k)).toString(16).padStart(2, "0"); }).join("");
  }

  function mount(s){
    var d = s.data;
    var el = div("scene" + (d.type === "quiz" ? " quiz" : "") + (!d.kicker ? " no-kick" : ""));
    setColors(el, s.ch);
    var h = '<div class="card">';
    if (d.type !== "quiz" && d.type !== "timmy") {
      if (d.kicker) h += '<div class="kick">' + esc(d.kicker) + "</div>";
      h += '<div class="ttl"><span>' + fmt(d.title) + "</span></div>";
    }
    h += '<div class="body"></div>';
    if (d.trick && d.type !== "quiz") h += '<div class="trick"><div class="tape"></div><div class="lab">' + STAR + "Timmy's trick</div><div class=\"tx\">" + fmt(d.trick) + "</div></div>";
    h += "</div>";
    el.innerHTML = h;
    scenesEl.appendChild(el);
    s.el = el;
    var bodyEl = $(".body", el), trick = $(".trick", el), sparks = [];
    bodyEl.classList.add("t-" + d.type);
    if (trick) {
      /* where the trick's note goes: in a figure, under the key (the picture keeps its height); otherwise pinned at the
         top right beside the title when there is room, or along the bottom */
      var tx = $(".tx", trick), fs = 40, g = 0, card = $(".card", el), cw = card.clientWidth;
      var ttl = $(".ttl span", el), titleRight = ttl ? ttl.offsetLeft + ttl.offsetWidth + $(".ttl", el).offsetLeft : 0;
      if (cw - titleRight - 100 >= 640) {
        trick.classList.add("top");
        trick.style.maxWidth = Math.min(800, cw - titleRight - 100) + "px";
        fs = 34;
        tx.style.fontSize = fs + "px";
        while (g++ < 20 && trick.offsetHeight > 158 && fs > 24) { fs -= 2; tx.style.fontSize = fs + "px"; }
        if (trick.offsetHeight > 158) { trick.classList.remove("top"); trick.style.maxWidth = ""; fs = 40; tx.style.fontSize = fs + "px"; }
      }
      if (d.type === "figure" && !trick.classList.contains("top")) {
        var keysLeft = 64 + Math.round((cw - 128) * 0.52) + 40;
        trick.style.left = keysLeft + "px"; trick.style.right = "52px"; trick.style.maxWidth = "none";
        while (g++ < 20 && trick.offsetHeight > 200 && fs > 24) { fs -= 2; tx.style.fontSize = fs + "px"; }
        s.trickH = trick.offsetHeight + 30;
      }
      if (d.type !== "figure" && !trick.classList.contains("top")) {
        while (g++ < 40 && trick.offsetHeight > 190 && fs > 26) { fs -= 2; tx.style.fontSize = fs + "px"; }
        bodyEl.style.bottom = (trick.offsetHeight + 40 + 28) + "px";
      }
      for (var i = 0; i < 7; i++) { var sp = div("spark", STAR); el.appendChild(sp); sparks.push(sp); }
    }
    var anim = B[d.type](s, d, bodyEl);
    var tr = trick ? trick.getBoundingClientRect() : null, er = el.getBoundingClientRect();
    s.anim = function(t){
      anim(t);
      if (trick) {
        var at = s.star == null ? s.t1 : s.star, p = seen(at, t, 0.55);
        S(trick, "opacity", String(r2(clamp(p * 3))));
        S(trick, "transform", "rotate(" + r1(lerp(-14, -2.5, back(p))) + "deg) scale(" + r2(lerp(0.55, 1, back(p))) + ")");
        var q = seen(at + 0.05, t, 0.9);
        sparks.forEach(function(sp, k){
          var a = -Math.PI * 0.95 + k * 0.32, dist = 30 + 150 * eout(q), cx = tr.right - er.left - 40, cy = tr.top - er.top + 30;
          S(sp, "left", r1(cx + Math.cos(a) * dist - 17) + "px"); S(sp, "top", r1(cy + Math.sin(a) * dist - 17) + "px");
          S(sp, "opacity", q > 0 && q < 1 ? String(r2(1 - q)) : "0"); S(sp, "transform", "scale(" + r2(0.6 + 0.6 * (1 - q)) + ") rotate(" + Math.round(q * 140) + "deg)");
        });
      }
    };
  }
  function unmount(s){ if (s.el) { s.el.remove(); s.el = null; s.anim = null; DIRTY = true; } }

  /* ---------- the chapter cards ---------- */
  function mountCard(c){
    var el = div("chap");
    setColors(el, c.ch);
    var name = c.title;
    el.innerHTML = '<div class="pn ink"></div><div class="pn tint">' + G.tiles + '</div><div class="bigcode">' + esc(c.code) + '</div><div class="lab"><div class="num">Chapter ' + c.n + " of " + CARDS.length + '</div><div class="nm">' + esc(name).split(" ").map(function(w){ return "<span>" + w + "</span>"; }).join(" ") + '</div><div class="parts">' + c.parts.map(function(p, i){ return "<div><i>" + esc(c.code) + "-" + (i + 1) + "</i><span>" + esc(p) + "</span></div>"; }).join("") + "</div></div>";
    chapsEl.appendChild(el);
    var c0 = (COL[c.ch] || COL._)[0], lum = [1, 3, 5].map(function(i){ return parseInt(c0.slice(i, i + 2), 16) / 255; }).reduce(function(a, v, i){ return a + v * [0.299, 0.587, 0.114][i]; }, 0);
    if (lum > 0.55) $(".pn.tint", el).style.background = mixHex(c0, (COL[c.ch] || COL._)[1], 0.5);
    var nm = $(".nm", el), fs = 150, g = 0;
    while (g++ < 20 && nm.scrollWidth > nm.clientWidth + 2 && fs > 90) { fs -= 8; nm.style.fontSize = fs + "px"; }
    var parts = $$(".parts div", el);
    if (parts.length > 6) parts.forEach(function(p){ p.style.fontSize = "27px"; });
    c.el = el;
    var ink = $(".pn.ink", el), tint = $(".pn.tint", el), num = $(".num", el), words = $$(".nm span", el), big = $(".bigcode", el);
    c.anim = function(t){
      var a = eout(seen(c.t0, t, 0.5)), b = eout(seen(c.t0 + 0.09, t, 0.55));
      S(ink, "transform", "translateX(" + r1((1 - a) * 115) + "%) skewX(-14deg)"); S(tint, "transform", "translateX(" + r1((1 - b) * 115) + "%) skewX(-14deg)");
      reveal(num, seen(c.t0 + 0.4, t, 0.4), 0, -40);
      words.forEach(function(w, i){ var k = back(seen(c.t0 + 0.48 + i * 0.07, t, 0.42)); S(w, "transform", "translateY(" + r1((1 - k) * 110) + "%)"); });
      parts.forEach(function(p, i){ reveal(p, seen(c.t0 + 0.85 + i * 0.09, t, 0.4), 22, 0); });
      S(big, "transform", "translateX(" + r1((1 - eout(seen(c.t0 + 0.2, t, 1.2))) * 200 - (t - c.t0) * 6) + "px)");
      /* out: the card lifts away as the first scene slides in */
      var o = io(seen(c.t1, t, 0.6));
      S(el, "transform", "translateY(" + r1(-o * 110) + "%)");
    };
  }

  /* ---------- the studio ---------- */
  var cam = $("#studio .cam"), dark = $("#studio .tm-dark"), lampOn = $("#studio .tm-lamp-on"), glow = $("#studio .tm-glow"), spill = $("#studio .tm-spill"), keyL = $("#studio .tm-key"), shaft = $("#studio .tm-shaft");
  var segs = $$("#studio .tm-seg"), motes = $$("#studio .tm-mote"), steam = $("#studio .tm-steam"), clouds = $$("#studio .tm-cloud"), sblk = $("#studio .blk");
  /* the camera glides: its scale to four places and its offset worked out from that same scale. Rounded to two places, the
     32-second zoom-out stepped every half second, and the offset, worked out from the unrounded scale, put Timmy's face up
     to 5 px off between steps, so the whole studio shook (Sam: "The jittering is just in the intro as it zooms out") */
  function camAt(sc, fx, fy, sx, sy){ sc = Math.round(sc * 10000) / 10000; return "translate(" + r2(sx - fx * sc) + "px," + r2(sy - fy * sc) + "px) scale(" + sc + ")"; }
  function drawStudio(t, mode){
    var F = G.FACE, I = BL.intro, O = BL.outro;
    var lamp = 1, lights = 1, camS, camY;
    if (mode === "intro") {
      var flick = t < 0.45 ? 0 : t < 0.75 ? ((Math.floor((t - 0.45) * 30) % 3) ? 1 : 0.2) : 1;
      lamp = flick;
      lights = eout(seen(0.6, t, 1.3));
      var u = io(seen(0.4, t, I.t1 - 0.4));
      camS = lerp(2.05, 1.42, u); camY = lerp(F.y, F.y + 70, u);
      S(sblk, "opacity", String(r2(1 - eout(seen(0.2, t, 0.5)) * 0.0 - (t > 0.45 ? 1 : 0))));
    } else {
      var off = seen(O.lampOff, t, 0.08);
      lamp = 1 - off; lights = 1 - 0.75 * eout(seen(O.lampOff, t, 0.7));
      var u2 = io(seen(O.t0, t, O.t1 - O.t0));
      camS = lerp(1.38, 1.7, u2); camY = lerp(F.y + 60, F.y + 10, u2);
      S(sblk, "opacity", "0");
    }
    S(cam, "transform", camAt(camS, F.x, camY, 960, 560));
    S(lampOn, "opacity", String(r2(lamp))); S(glow, "opacity", String(r2(lamp * 0.9)));
    S(dark, "opacity", String(r2(0.92 * (1 - lights) + (mode === "intro" && t < 0.45 ? 0.08 : 0))));
    S(spill, "opacity", String(r2(0.28 * lamp * lights + 0.1 * lamp))); S(keyL, "opacity", String(r2(0.6 * lights))); S(shaft, "opacity", String(r2(0.32 * lights)));
    var f = Math.floor(t * FPS); f -= f % 2; var tt = f / FPS;
    var lv = Math.round(mouthAt(t) * 8);
    segs.forEach(function(sg){ var i = +sg.getAttribute("data-i"); S(sg, "opacity", i < lv ? "1" : ".22"); });
    motes.forEach(function(m, i){ S(m, "opacity", String(r2(lights * (0.25 + 0.35 * Math.sin(tt * 0.7 + i))))); S(m, "transform", "translate(" + r1(Math.sin(tt * 0.3 + i) * 14) + "px," + r1(-((tt * 9 + i * 37) % 60)) + "px)"); });
    if (steam) S(steam, "transform", "translateY(" + r1(-((tt * 10) % 18)) + "px)");
    clouds.forEach(function(c, i){ S(c, "transform", "translateX(" + r1(((tt * (6 + i * 3)) % 120) - 30) + "px)"); });
    talk(studio, t, {});
  }

  /* ---------- the title card and the end card ---------- */
  var tBig = $$("#title .big span"), tK = $("#title .k"), tUl = $("#title .ul"), tSub = $("#title .sub"), tTim = $("#title .tim"), tConf = $("#title .conf");
  var eBig = $$("#end .big span"), eSub = $("#end .sub"), eChips = $$("#end .chips i"), eTim = $("#end .tim"), eConf = $("#end .conf"), eFoot = $("#end .foot");
  function drawTitle(t){
    var T0 = BL.title.t0, u = t - T0;
    reveal(tK, seen(T0 + 0.05, t, 0.4), -24, 0);
    tBig.forEach(function(sp, i){ var k = back(seen(T0 + 0.08 + i * 0.035, t, 0.38)); S(sp, "transform", "translateY(" + r1((1 - k) * 118) + "%)"); });
    S(tUl, "transform", "scaleX(" + r2(eout(seen(T0 + 0.55, t, 0.6))) + ")");
    reveal(tSub, seen(T0 + 0.8, t, 0.45), 30, 0);
    var tp = back(seen(T0 + 0.9, t, 0.6));
    S(tTim, "transform", "translateY(" + r1((1 - tp) * 520) + "px) rotate(" + r1(-6 + 6 * tp) + "deg)");
    confetti(tConf, Math.max(0, u - 0.05) / 2.4, 0);
    talk(title, t, { shut: true, wave: -20 + 18 * Math.sin(u * 7) });
  }
  function drawEnd(t){
    var E0 = BL.end.t0, u = t - E0;
    eBig.forEach(function(sp, i){ var k = back(seen(E0 + 0.05 + i * 0.03, t, 0.38)); S(sp, "transform", "translateY(" + r1((1 - k) * 118) + "%)"); });
    reveal(eSub, seen(E0 + 0.55, t, 0.45), 30, 0);
    eChips.forEach(function(c, i){ pop(c, seen(E0 + 0.9 + i * 0.09, t, 0.35), 0.5); });
    reveal(eFoot, seen(E0 + 2.4, t, 0.6), 20, 0);
    var tp = back(seen(E0 + 0.5, t, 0.6));
    S(eTim, "transform", "translateY(" + r1((1 - tp) * 520) + "px)");
    confetti(eConf, Math.max(0, u - 0.02) / 2.6, 1);
    talk(endc, t, { shut: true, wave: -26 + 22 * Math.sin(u * 5) });
  }

  /* ---------- a frame ---------- */
  var lastCh = null, lastScene = null;
  window.draw = function(t){
    DIRTY = false;
    var I = BL.intro, Ti = BL.title, O = BL.outro, E = BL.end;
    var firstCard = CARDS[0];
    /* the studio: the cold open and the sign-off */
    var inIntro = t < Ti.t0 + 0.05, inOutro = t >= O.t0 && t < E.t0 + 0.05;
    K(studio, "hide", !(inIntro || inOutro));
    if (inIntro) drawStudio(t, "intro");
    if (inOutro) { S(studio, "opacity", String(r2(eout(seen(O.t0, t, 0.6))))); drawStudio(t, "outro"); } else S(studio, "opacity", "1");
    var inTitle = t >= Ti.t0 && t < firstCard.t0 + 0.7;
    K(title, "hide", !inTitle);
    if (inTitle) drawTitle(t);
    var inEnd = t >= E.t0;
    K(endc, "hide", !inEnd);
    if (inEnd) drawEnd(t);
    /* the chapters */
    var ch = chapterAt(t);
    var inCh = t >= firstCard.t0 && t < O.t0 + 0.9;
    K(bg, "hide", !inCh); K(head, "hide", !inCh); K(prog, "hide", !inCh);
    if (inCh && ch) {
      if (lastCh !== ch.id) { setColors(bg, ch.id); setColors(head, ch.id); DIRTY = true; lastCh = ch.id; }
      var s = sceneAt(t);
      if (s && s.ch !== ch.id) s = null;
      var cs = SC.filter(function(x){ return x.ch === ch.id; });
      var hh = '<span class="code">' + esc(ch.code) + '</span><span class="name">' + esc(ch.title) + '</span><span class="sp"></span><span class="dots">' + cs.map(function(x, i){ return '<i class="' + (x.type === "quiz" ? "q " : "") + (s && i < s.i ? "done" : s && i === s.i ? "on" : "") + '"></i>'; }).join("") + '</span><span class="brand">Cram Session</span>';
      T(head, hh);
      chapters.forEach(function(c, k){
        var f = c.t0 > t ? 0 : c.t1 <= t ? 1 : 0;
        if (c === ch) { var ss = cs.filter(function(x){ return x.t0 <= t; }); var last = ss[ss.length - 1]; f = last ? (last.i + eout(seen(last.t0, t, 0.6))) / cs.length : 0; }
        S(progBars[k], "width", r1(f * 100) + "%");
      });
    }
    /* which scenes are on screen, and the cards */
    var need = SC.filter(function(x){ return t >= x.t0 && t < x.vis1; });
    SC.forEach(function(x){ if (x.el && need.indexOf(x) < 0) unmount(x); });
    need.forEach(function(x){
      if (!x.el) { mount(x); DIRTY = true; }
      var e = eout(seen(x.t0, t, 0.55)), o = x.next ? io(seen(x.next.t0, t, 0.45)) : 0;
      S(x.el, "transform", "translateX(" + r1((1 - e) * 110 - o * 110) + "px)");
      S(x.el, "opacity", String(r2(clamp(e * 1.6) * clamp(1 - o * 1.7))));
      x.anim(t);
    });
    var cneed = CARDS.filter(function(c){ return t >= c.t0 && t < c.t1 + 0.65; });
    CARDS.forEach(function(c){ if (c.el && cneed.indexOf(c) < 0) { c.el.remove(); c.el = null; DIRTY = true; } });
    cneed.forEach(function(c){ if (!c.el) { mountCard(c); DIRTY = true; } c.anim(t); });
    /* the booth cam: from the first chapter card to the sign-off; away while Timmy has the whole screen */
    var bIn = back(seen(firstCard.t0 + 0.45, t, 0.5)), bOut = eout(seen(O.t0, t, 0.35));
    var cur = sceneAt(t), away = 0;
    if (cur && cur.type === "timmy" && t < cur.vis1) away = Math.max(eout(seen(cur.t0, t, 0.3)) - (cur.next ? eout(seen(cur.next.t0, t, 0.3)) : 0), 0);
    var bs = clamp(bIn * (1 - bOut) * (1 - away));
    K(booth, "hide", bs <= 0.001);
    if (bs > 0.001) { S(booth, "transform", "scale(" + r2(bs) + ")"); talk(booth, t, {}); }
    /* the very end fades to black */
    S(fadeEl, "opacity", String(r2(seen(TL.dur - 1.3, t, 1.2))));
    return DIRTY;
  };
  window.ready = true;
})();
