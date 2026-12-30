/* study-hubs guided tours: one for the dashboard, one for the inside of a hub.
   Loaded by widget/dash.js (the dashboard, when "Take the tour" is tapped) and by widget/v3.js in a hub (window.shLoadTour,
   when More's "Take the tour" is tapped).

   Each page gives its own steps through window.SH_TOUR.steps({ phone, visible }) (widget/dash.js, widget/hub.js). A step
   puts a spotlight on a real part of the page; a step with no part is a plain card. A step can first do something (go to
   another page of a hub) and then find its part; steps whose part isn't on the page for this visitor are left out. A hub
   tour puts the hub back on the page it started on. Nothing asks on arrival (Sam, 2026-11-05: the tour is in the menu);
   the question the old pages asked came out on 2026-11-30.

   shTour.mount({ where: "hub", hub })   // v3.js: this is a hub's tour
   shTour.start()                        // run it now ("Take the tour")
   shTour.whenIdle(fn)                   // run fn once the tour isn't on screen (other pop-ups wait) */
(function(){
  "use strict";
  if (window.shTour) return;

  var WHERE = "dashboard";
  function track(what){ if (window.shTrack) window.shTrack((WHERE === "hub" ? "tour-hub:" : "tour:") + what); }
  var reduced = false;
  try { reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  /* colors and fonts come from the page's own tokens: the dashboard's (--surface, --ink-2, --serif) or a hub's
     (--surface, --ink-soft, --font-display), with fallbacks */
  var CSS = [
    ".sh-tour{--sht-bg:var(--surface,#fff); --sht-bg2:var(--surface-2, var(--bg,#F3F6F8)); --sht-ink:var(--ink,#15202A);",
    "  --sht-ink2:var(--ink-soft, var(--ink-2,#3E4C57)); --sht-ink3:var(--ink-faint, var(--ink-3,#6B7A86)); --sht-line:var(--line,#D3DADF);",
    "  --sht-font:var(--font-body, var(--sans, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif)); --sht-display:var(--font-display, var(--serif, Georgia, serif));}",
    ".sh-tour-block{position:fixed; inset:0; z-index:20000; background:transparent;}",
    ".sh-tour-block.is-dim{background:rgba(8,14,18,.55);}",
    /* one dim layer with a rounded hole cut where the spotlight is (a huge box-shadow doesn't paint on every page, and
       four panels around the spot left seams and square corners when zoomed in) */
    ".sh-tour-dim{position:fixed; inset:0; z-index:20000; background:rgba(8,14,18,.55); pointer-events:none; transition:clip-path .3s ease;}",
    ".sh-tour-dim[hidden]{display:none;}",
    "html.sh-tour-follow .sh-tour-dim, html.sh-tour-follow .sh-tour-spot, html.sh-tour-follow .sh-tour{transition:none;}",   /* while the page scrolls: stick to the part, don't trail it */
    "html.sh-touring .survey, html.sh-touring .sh-reply, html.sh-touring .sh-reply-scrim{visibility:hidden;}",     /* an open survey or reply card steps aside */
    ".sh-tour-spot{position:fixed; z-index:20001; border-radius:14px; pointer-events:none; box-shadow:0 0 0 2px var(--focus, var(--accent,#2F6FD6));",
    "  transition:left .3s ease, top .3s ease, width .3s ease, height .3s ease, opacity .2s;}",
    ".sh-tour-spot[hidden]{display:block; opacity:0;}",
    ".sh-tour{position:fixed; z-index:20002; box-sizing:border-box; width:min(380px, calc(100% - 32px)); background:var(--sht-bg); color:var(--sht-ink); font-family:var(--sht-font);",
    "  border:1px solid var(--sht-line); border-radius:16px; box-shadow:0 2px 4px rgba(0,0,0,.08), 0 24px 48px -16px rgba(0,0,0,.5); padding:20px 20px 16px; text-align:left;",
    "  max-height:calc(100% - 32px); overflow:auto; transition:left .3s ease, top .3s ease, opacity .2s;}",
    ".sh-tour *{box-sizing:border-box;}",
    ".sh-tour.is-center{left:50% !important; top:50% !important; transform:translate(-50%,-50%); width:min(440px, calc(100% - 32px));}",
    ".sh-tour-x{position:absolute; top:10px; right:10px; width:32px; height:32px; border:0; border-radius:50%; background:transparent; color:var(--sht-ink3); font-size:22px; line-height:1; cursor:pointer; padding:0;}",
    ".sh-tour-x:hover{background:var(--sht-bg2); color:var(--sht-ink);}",
    ".sh-tour-eyebrow{font-size:12px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:var(--sht-ink3);}",
    ".sh-tour h3{font-family:var(--sht-display); font-weight:400; font-size:25px; line-height:1.15; margin:4px 32px 8px 0; color:var(--sht-ink); letter-spacing:0; text-transform:none;}",
    ".sh-tour-body{font-size:14.5px; line-height:1.5; color:var(--sht-ink2);}",
    ".sh-tour-body p{margin:0 0 8px;} .sh-tour-body b{color:var(--sht-ink);}",
    ".sh-tour-body ul{margin:4px 0 8px; padding-left:18px;} .sh-tour-body li{margin:0 0 5px;}",
    ".sh-tour-bar{height:3px; border-radius:3px; background:var(--sht-line); margin:12px 0 0; overflow:hidden;}",
    ".sh-tour-bar i{display:block; height:100%; background:var(--sht-ink); border-radius:3px; transition:width .3s ease;}",
    ".sh-tour-foot{display:flex; align-items:center; gap:8px; margin:14px -20px -16px; padding:8px 20px 16px; position:sticky; bottom:-16px; background:var(--sht-bg);}",   /* stays in view when a long card scrolls */
    ".sh-tour-skip{margin-right:auto; font:inherit; font-size:13.5px; border:0; background:none; color:var(--sht-ink3); cursor:pointer; text-decoration:underline; text-underline-offset:3px; padding:6px 2px;}",
    ".sh-tour-btn{display:inline-flex; align-items:center; justify-content:center; font:inherit; font-size:14px; font-weight:600; line-height:1.2; padding:9px 16px; border-radius:999px;",
    "  border:1px solid var(--sht-line); background:transparent; color:var(--sht-ink); cursor:pointer; text-decoration:none; white-space:nowrap;}",
    ".sh-tour-btn:hover{background:var(--sht-bg2);}",
    ".sh-tour-btn.is-primary{background:var(--sht-ink); border-color:var(--sht-ink); color:var(--sht-bg);}",
    ".sh-tour-btn.is-primary:hover{opacity:.9;}",
    "@media (max-width:640px){",
    "  .sh-tour:not(.is-center){left:8px !important; right:8px; top:auto !important; bottom:calc(8px + env(safe-area-inset-bottom, 0px)); width:auto; max-height:52%; padding:16px 16px 14px;}",
    "  .sh-tour.is-top:not(.is-center){top:calc(8px + env(safe-area-inset-top, 0px)) !important; bottom:auto; max-height:46%;}",    /* the part is low on the screen (the phone bar) */
    "  .sh-tour h3{font-size:22px;} .sh-tour-body{font-size:14px;}",
    "  .sh-tour:not(.is-center) .sh-tour-foot{margin:10px -16px -14px; padding:8px 16px 14px; bottom:-14px;}",
    "}",
    /* short screens (a laptop zoomed to 200% or more, a phone on its side): smaller type so the card isn't all scrollbar */
    "@media (max-height:560px){",
    "  .sh-tour{padding:14px 16px 12px;} .sh-tour h3{font-size:19px; margin:2px 32px 6px 0;} .sh-tour-body{font-size:13.5px; line-height:1.45;}",
    "  .sh-tour-eyebrow{font-size:11px;} .sh-tour-bar{margin-top:8px;} .sh-tour-x{top:6px; right:6px;}",
    "  .sh-tour-foot, .sh-tour:not(.is-center) .sh-tour-foot{margin:8px -16px -12px; padding:6px 16px 12px; bottom:-12px;}",
    "  .sh-tour-btn{padding:7px 13px; font-size:13.5px;}",
    "}",
    "@media (prefers-reduced-motion: reduce){ .sh-tour, .sh-tour-spot, .sh-tour-dim, .sh-tour-bar i{transition:none;} }"
  ].join("\n");

  function visible(el){
    if (!el || el.closest("[hidden]")) return false;
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }
  function $(sel){ return document.querySelector(sel); }
  function $$(sel){ return [].slice.call(document.querySelectorAll(sel)); }
  function phone(){ return window.innerWidth <= 640; }
  /* the text-size setting zooms <html>: getBoundingClientRect and the window are in screen px, a style's px and offsetWidth
     in the page's zoomed px, so positions are worked out on the screen and divided by this when set (BUG-190) */
  function zoom(){ try { return parseFloat(getComputedStyle(document.documentElement).zoom) || 1; } catch (e) { return 1; } }
  /* fixed or sticky parts (a hub's top bar and tab bar) don't need the page scrolled to them */
  function pinned(el){
    for (var e = el; e && e !== document.body; e = e.parentElement) {
      var p = getComputedStyle(e).position; if (p === "fixed" || p === "sticky") return true;
    }
    return false;
  }

  /* ---------- the steps: the page's own (the old dashboard's and the old single-file hubs' came out with them) ---------- */
  function steps(){
    if (window.SH_TOUR && typeof window.SH_TOUR.steps === "function") { try { return window.SH_TOUR.steps({ phone: phone(), visible: visible }); } catch (e) {} }
    return [];
  }

  /* where a hub tour started (its tab in the engine's #modeSwitch, the scroll), so it can put things back */
  function isOn(b){ return !!b && b.classList.contains("is-active"); }
  var home = null;
  function remember(){
    if (WHERE !== "hub") return;
    home = { mode: $$("#modeSwitch [data-mode]").filter(isOn)[0] || null, y: window.pageYOffset };
  }
  function restore(back){
    function focusTour(){
      var btn = $("[data-tour]");
      if (visible(btn)) btn.focus({ preventScroll: true });
      else if (visible(back)) back.focus({ preventScroll: true });
    }
    if (home && home.mode && !isOn(home.mode)) {
      /* The hub's hashchange handler redraws More, replacing the original button. */
      window.addEventListener("hashchange", focusTour, { once: true });
      home.mode.click();
    } else focusTour();
  }

  /* ---------- whenIdle: other pop-ups wait for the tour ---------- */
  var busy = false, waiting = [];
  function idle(wait){ busy = false; var w = waiting; waiting = []; w.forEach(function(fn){ setTimeout(fn, wait || 600); }); }
  function whenIdle(fn){ if (busy) waiting.push(fn); else fn(); }

  function ensureCss(){
    if (document.getElementById("sh-tour-css")) return;
    var st = document.createElement("style"); st.id = "sh-tour-css"; st.textContent = CSS; document.head.appendChild(st);
  }

  /* ---------- the tour ---------- */
  var T = null;
  function resolve(s){ var el = typeof s.el === "function" ? s.el() : $(s.el); return visible(el) ? el : null; }
  function start(){
    if (T) return;
    ensureCss(); busy = true; remember();
    document.documentElement.classList.add("sh-touring");
    /* steps that don't change the page can be checked now; the others are checked when reached */
    var list = steps().filter(function(s){
      if (!s.el || s.before || WHERE === "hub") return true;       /* a hub changes under the tour: check each part on arrival */
      s.node = resolve(s); return !!s.node || s.last;
    });
    var back = document.activeElement;
    var block = document.createElement("div"); block.className = "sh-tour-block is-dim";
    var dim = document.createElement("div"); dim.className = "sh-tour-dim"; dim.hidden = true; document.body.appendChild(dim);
    var spot = document.createElement("div"); spot.className = "sh-tour-spot"; spot.hidden = true;
    var card = document.createElement("section"); card.className = "sh-tour";
    card.setAttribute("role", "dialog"); card.setAttribute("aria-modal", "true"); card.setAttribute("aria-labelledby", "shTourH");
    document.body.appendChild(block); document.body.appendChild(spot); document.body.appendChild(card);
    T = { list: list, i: 0, block: block, dim: dim, spot: spot, card: card, back: back, raf: 0, seq: 0 };
    track("start");

    function onMove(){
      var h = document.documentElement; h.classList.add("sh-tour-follow");
      clearTimeout(T && T.follow); if (T) T.follow = setTimeout(function(){ h.classList.remove("sh-tour-follow"); }, 160);
      if (T && !T.raf) T.raf = requestAnimationFrame(function(){ if (T) { T.raf = 0; place(); } });
    }
    T.onMove = onMove;
    window.addEventListener("scroll", onMove, { passive: true });
    window.addEventListener("resize", onMove);
    card.addEventListener("click", function(e){
      var b = e.target.closest("[data-act]"); if (!b) return;
      var a = b.getAttribute("data-act");
      if (a === "next") go(T.i + 1, 1);
      else if (a === "back") go(T.i - 1, -1);
      else if (a === "about") { finish("done"); }
      else finish(T.i === T.list.length - 1 ? "done" : "skipped");
    });
    card.addEventListener("keydown", trapTab);
    document.addEventListener("keydown", onKey, true);
    go(0, 1);
  }
  function onKey(e){
    if (!T) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); finish(T.i === T.list.length - 1 ? "done" : "skipped"); }
    else if (e.key === "ArrowRight" && !/INPUT|TEXTAREA/.test(e.target.tagName)) { e.preventDefault(); e.stopPropagation(); go(T.i + 1, 1); }
    else if (e.key === "ArrowLeft" && !/INPUT|TEXTAREA/.test(e.target.tagName)) { e.preventDefault(); e.stopPropagation(); go(T.i - 1, -1); }
  }
  function trapTab(e){
    if (e.key !== "Tab") return;
    var f = [].slice.call(e.currentTarget.querySelectorAll("button, a[href]"));
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  /* run a step's action after this click has finished bubbling (the widget closes its menu on any outside click),
     give the page a moment to redraw, then find its part; a part that isn't there drops the step */
  function go(i, dir){
    if (!T) return;
    if (i >= T.list.length) { finish("done"); return; }
    if (i < 0) return;
    var s = T.list[i], seq = ++T.seq;
    if (!s.before && WHERE !== "hub") { show(i, dir); return; }
    setTimeout(function(){
      if (!T || seq !== T.seq) return;
      try { if (s.before) s.before(); } catch (e) {}
      setTimeout(function(){
        if (!T || seq !== T.seq) return;
        if (s.el) s.node = resolve(s);
        if (s.el && !s.node && !s.last) { T.list.splice(i, 1); go(dir < 0 ? i - 1 : i, dir); return; }
        show(i, dir);
      }, s.wait || 120);
    }, 0);
  }
  function show(i){
    T.i = i;
    var s = T.list[i], n = T.list.length, last = i === n - 1;
    var body = typeof s.body === "function" ? s.body() : s.body;
    T.card.innerHTML = '<button type="button" class="sh-tour-x" data-act="close" aria-label="End the tour">×</button>' +
      '<div class="sh-tour-eyebrow">' + (s.eyebrow ? s.eyebrow + " · " : "Tour · ") + (i + 1) + " of " + n + '</div>' +
      '<h3 id="shTourH">' + s.title + '</h3><div class="sh-tour-body" aria-live="polite">' + body + '</div>' +
      '<div class="sh-tour-bar" aria-hidden="true"><i style="width:' + Math.round((i + 1) / n * 100) + '%"></i></div>' +
      '<div class="sh-tour-foot">' + (last ? '<span class="sh-tour-skip" aria-hidden="true" style="visibility:hidden">.</span>' : '<button type="button" class="sh-tour-skip" data-act="close">End tour</button>') +
      (i ? '<button type="button" class="sh-tour-btn" data-act="back">Back</button>' : '') +
      (last && s.about ? '<a class="sh-tour-btn" href="' + s.about + '" data-act="about">Open About</a>' : '') +
      '<button type="button" class="sh-tour-btn is-primary" data-act="next">' + (last ? "Done" : i ? "Next" : "Let's go") + '</button></div>';
    T.card.scrollTop = 0;
    if (s.node && !pinned(s.node)) {
      var r = s.node.getBoundingClientRect();
      var y = Math.max(0, r.top + window.pageYOffset - (phone() ? 64 : 96));
      window.scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" });
    }
    place();
    var nx = T.card.querySelector('[data-act="next"]');
    try { nx.focus({ preventScroll: true }); } catch (e) { nx.focus(); }
  }
  function place(){
    var s = T.list[T.i], card = T.card, spot = T.spot;
    var vw = window.innerWidth, vh = window.innerHeight, z = zoom(), px = function(n){ return n / z + "px"; };
    if (!s || !s.node || !document.contains(s.node)) {
      spot.hidden = true; T.block.classList.add("is-dim"); T.dim.hidden = true;
      card.classList.add("is-center"); card.classList.remove("is-top"); card.style.left = card.style.top = card.style.maxHeight = "";
      return;
    }
    T.block.classList.remove("is-dim"); card.classList.remove("is-center");
    var r = s.node.getBoundingClientRect(), pad = 8;
    var top = Math.max(r.top - pad, 6), bottom = Math.min(r.bottom + pad, vh - 6);
    var left = Math.max(r.left - pad, 6), right = Math.min(r.right + pad, vw - 6);
    spot.hidden = false;
    spot.style.left = px(left); spot.style.top = px(top);
    spot.style.width = px(Math.max(0, right - left)); spot.style.height = px(Math.max(0, bottom - top));
    T.dim.hidden = false; hole(T.dim, vw / z, vh / z, left / z, top / z, right / z, bottom / z);
    if (vw <= 640) {      /* phones: docked by CSS, away from the part; a short screen lets it use more of the height */
      var low = (top + bottom) / 2 > vh * .5;
      card.classList.toggle("is-top", low);
      card.style.maxHeight = vh < 560 ? px(Math.round(Math.max(low ? top : vh - bottom, vh * .6) - 16)) : "";
      return;
    }
    card.style.maxHeight = "";
    var cw = card.offsetWidth * z, ch = card.offsetHeight * z, gap = 14, y, x = Math.min(Math.max(16, r.left), vw - cw - 16);
    if (vh - bottom >= ch + gap + 16) y = bottom + gap;
    else if (top >= ch + gap + 16) y = top - gap - ch;
    else { y = vh - ch - 16; x = r.left > vw / 2 ? 16 : vw - cw - 16; }     /* no room either side: a bottom corner, over the part */
    card.style.left = px(x); card.style.top = px(Math.max(16, y));
  }
  /* the whole screen minus a rounded rectangle the shape of the spotlight ring (evenodd: the inner path is the hole) */
  function hole(el, vw, vh, l, t, r, b){
    var k = Math.max(0, Math.min(14, (r - l) / 2, (b - t) / 2)), f = function(n){ return Math.round(n * 10) / 10; };
    var a = " A" + k + " " + k + " 0 0 1 ";
    el.style.clipPath = 'path(evenodd, "M0 0H' + vw + "V" + vh + 'H0Z M' + f(l + k) + " " + f(t) + "H" + f(r - k) + a + f(r) + " " + f(t + k) +
      "V" + f(b - k) + a + f(r - k) + " " + f(b) + "H" + f(l + k) + a + f(l) + " " + f(b - k) + "V" + f(t + k) + a + f(l + k) + " " + f(t) + 'Z")';
  }
  function finish(how){
    if (!T) return;
    var t = T; T = null;
    track(how === "done" ? "done" : "quit@" + (t.i + 1));
    window.removeEventListener("scroll", t.onMove); window.removeEventListener("resize", t.onMove);
    document.removeEventListener("keydown", onKey, true);
    if (t.raf) cancelAnimationFrame(t.raf);
    t.block.remove(); t.spot.remove(); t.card.remove(); t.dim.remove();
    document.documentElement.classList.remove("sh-touring", "sh-tour-follow"); clearTimeout(t.follow);
    if (WHERE === "hub") {
      restore(t.back);
      if (home) { var y = home.y; setTimeout(function(){ window.scrollTo({ top: y, behavior: "auto" }); }, 60); }
    } else {
      var menu = $("#menuBtn");
      if (menu) menu.focus({ preventScroll: true });
    }
    idle();
  }

  /* ---------- in a hub (v3.js): a hub's tour ---------- */
  function mount(opt){ WHERE = (opt && opt.where) || "hub"; }

  window.shTour = { start: start, whenIdle: whenIdle, mount: mount };
})();
