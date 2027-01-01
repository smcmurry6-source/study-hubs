/* The boards hub's own pages, over the engine's (widget/hub.js, window.SH_HUB_EXT: what each part here is for is written there).
   Progress is kept by section of the notes, the same three steps everywhere (Home, the notes' library, a unit's page, the
   list beside a section, Crown Harbor's page): not started; started, once you've read it or answered from it; mastered, at
   80% of its questions right on the latest try. A unit shows them as one bar, a piece for each section. The look is the
   regular hubs' (Sam, 2026-12-31: "I dont want the crown harbor theme to be everywhere in the regular hub"): pixel art and
   harbor words stay on the game's card and its tab. Each unit's picture is widget/hub-art/boards.js's (units).
   The notes are read a section at a time (#notes, #notes/<unit>, #notes/<unit>/<section>): the engine draws the whole unit
   (so search, Ask Timmy, highlights and Listen find every paragraph where they expect it) and this shows one section of it.
   core.json gives the sections, their lengths and each question's (secs, secOf) and the game's map (harbor), so Home needs
   nothing but core.json. What's read is STATE.secs, on this device like the notes' own marks. */
window.SH_HUB_EXT = function(HX){
  "use strict";
  var $ = HX.$, $$ = HX.$$, esc = HX.esc, icon = HX.icon, pl = HX.pl, fmt = HX.fmt, STATE = HX.STATE, LBY = HX.LBY, ART = window.SH_HUB_ART_HUB || {}, doc = document;
  var HY = "high-yield", PASS = .8, WORDS = 200;

  /* ---------- how each section stands ---------- */
  var SECS = null, UNITS = null, OF = {};
  /* the units' names where there's little room; their full titles are on the notes' library and on their own pages */
  var NAME = { anat: "Head and neck anatomy", physio: "Physiology", micro: "Microbiology", gpath: "General pathology", opath: "Oral pathology", rad: "Radiology", medcx: "Medically complex patients", perio: "Periodontics", endo: "Endodontics", oper: "Operative dentistry", pros: "Prosthodontics", ortho: "Orthodontics and TMD", peds: "Pediatric dentistry", oms: "Oral surgery", anes: "Anesthesia and pain control", pharm: "Pharmacology", infect: "Infection control", prof: "Ethics and behavior", pubh: "Research and public health" };
  function setup(){
    if (SECS) return;
    var C = HX.CORE, gi = {}; SECS = C.secs || {}; UNITS = [];
    HX.lecGroups(HX.LECS).forEach(function(x, i){ x.lecs.forEach(function(l){ if (!SECS[l.id]) return; gi[l.id] = i; UNITS.push({ id: l.id, n: SECS[l.id].length, g: i, name: NAME[l.id] || HX.shortTitle(l), full: String(l.title), lec: l }); }); });
    UNITS.forEach(function(u){
      var m = OF[u.id] = SECS[u.id].map(function(){ return []; }), s = (C.secOf || {})[u.id] || "";
      (HX.QBL[u.id] || []).forEach(function(q, k){ var i = parseInt(s.charAt(k), 36); if (m[i]) m[i].push(q.id); });
    });
  }
  function unit(id){ setup(); return UNITS.filter(function(u){ return u.id === id; })[0]; }
  function isSecRead(u, sec){ return !!(STATE.secs || {})[sec] || (sec !== HY && HX.isRead(u)); }
  function secStat(u, i){
    var ids = OF[u][i], o = { n: ids.length, tried: 0, right: 0, read: isSecRead(u, SECS[u][i][0]) };
    ids.forEach(function(id){ var a = HX.ansOf(id); if (a) { o.tried++; if (a.last) o.right++; } });
    o.s = o.n ? (o.right >= o.n * PASS ? 2 : o.tried || o.read ? 1 : 0) : o.read ? 2 : 0;
    return o;
  }
  function unitStat(id){
    var o = { n: 0, tried: 0, right: 0, done: 0, read: 0, steps: [], secs: SECS[id].length };
    SECS[id].forEach(function(x, i){ var s = secStat(id, i); o.n += s.n; o.tried += s.tried; o.right += s.right; o.read += s.read ? 1 : 0; o.done += s.s === 2 ? 1 : 0; o.steps.push(s.s); });
    o.s = o.done === o.secs ? 2 : o.steps.some(Boolean) ? 1 : 0;
    return o;
  }
  function all(){ setup(); var o = { by: {}, done: 0, begun: 0, secs: 0 }; UNITS.forEach(function(u){ var s = o.by[u.id] = unitStat(u.id); o.done += s.done; o.secs += s.secs; o.begun += s.steps.filter(function(x){ return x === 1; }).length; }); return o; }
  function deep(){ return STATE.ui.level === "full"; }
  function mins(w){ return Math.max(1, Math.round(w / WORDS)); }
  function secMin(x){ return mins(deep() ? x[3] : x[2]); }
  function unitMin(id){ return SECS[id].reduce(function(n, x){ return n + secMin(x); }, 0); }
  var SAY = ["not started", "started", "mastered"];
  function mark3(s, cls){ return '<i class="mk k' + s + (cls ? " " + cls : "") + '" aria-hidden="true">' + (s === 2 ? icon("check", 12) : "") + "</i>"; }
  function strip(ws){ return '<span class="sbar" aria-hidden="true">' + ws.map(function(x){ return '<i class="k' + x + '"></i>'; }).join("") + "</span>"; }
  function pic(id, cls){ return '<span class="upic' + (cls ? " " + cls : "") + '" aria-hidden="true"><svg viewBox="-2 -2 68 68" focusable="false">' + ((ART.units || {})[id] || (ART.emblem || {}).body || "") + "</svg></span>"; }

  /* where to read next: the section you left if it isn't read, else the next one in its unit, else the first unread after it */
  function upNext(){
    setup();
    var at = UNITS.map(function(u){ return u.id; }).indexOf(STATE.ui.lec); if (at < 0) at = 0;
    var from = STATE.ui.sec, k, u, i, L;
    for (k = 0; k < UNITS.length; k++) {
      u = UNITS[(at + k) % UNITS.length]; L = SECS[u.id];
      i = k ? 0 : Math.max(0, L.map(function(x){ return x[0]; }).indexOf(from));
      for (var j = 0; j < L.length; j++) { var x = L[(i + j) % L.length]; if (!isSecRead(u.id, x[0])) return { u: u, x: x }; }
    }
    return { u: UNITS[at], x: SECS[UNITS[at].id][0] };
  }

  /* ---------- the answers page's filters, from a section, a unit or a set ---------- */
  function practice(lec, sec, title, ids){
    HX.bankReset(); var U = STATE.ui; U.qset = ""; U.qlec = lec; U.qsec = sec || ""; U.qsecT = title || ""; U.qE1auto = false; U.qstatus = "all"; U.qlikely = ""; U.qfmt = "all"; U.qsrc = "all"; HX.bankSearch = ""; HX.saveState();
    HX.track(sec ? "notes:practice-section" : "notes:practice"); HX.go("questions");
  }
  function wirePractice(el){ $$("[data-prac]", el).forEach(function(b){ b.addEventListener("click", function(){ practice(b.getAttribute("data-prac"), b.getAttribute("data-psec"), b.getAttribute("data-ptitle")); }); }); }

  /* ---------- the game's save, read only (src/boards/pocket/ writes it) ---------- */
  function save(){
    var v = null; try { v = JSON.parse(localStorage.getItem("boards-pocket-v1") || "null"); } catch (e) {}
    var H = HX.CORE.harbor || { regions: [], acts: [], after: {} }, best = v && v.best || {}, far = function(r){ return +best["story:" + r] || 0; };
    var now = -1; H.acts.some(function(a, i){ if (a.some(function(r){ return far(r) < 3; })) { now = i; return true; } return false; });
    var open = {}; H.acts.forEach(function(a, i){ a.forEach(function(r){ if (now < 0 || far(r) > 0 || (i <= now && (H.after[r] || []).every(function(x){ return far(x) > 2; }))) open[r] = 1; }); });
    var list = H.regions.map(function(r){ var f = far(r[0]); return { id: r[0], name: r[1], units: r[2], far: f, s: f > 2 ? 2 : open[r[0]] ? 1 : 0 }; });
    var going = list.filter(function(r){ return r.s === 1; }).sort(function(a, b){ return b.far - a.far; })[0];
    return { on: !!(v && (best.level > 1 || (v.last && Object.keys(v.last).length) || Object.keys(v.best || {}).length)), level: best.level || 1, list: list, at: going || list[list.length - 1] || { id: "gumwood", name: "Gumwood" }, well: list.filter(function(r){ return r.s === 2; }).length };
  }
  function trip(r){ return "game/trip-" + r + ".webp"; }

  /* ---------- the game's card, moving (card.js), unless motion is off, data is being saved or it's been paused here ---------- */
  var PAUSE = "boards-card-paused", coming = null;
  function motionOff(){ return doc.documentElement.classList.contains("hx-still") || !!(navigator.connection && navigator.connection.saveData); }
  function paused(){ try { return localStorage.getItem(PAUSE) === "1"; } catch (e) { return false; } }
  function sceneOff(){ return motionOff() || paused(); }
  function backdrop(r){ return "background-image:url(" + trip(r) + ")"; }
  function stopIcon(){ return paused() ? '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z"/></svg>' : '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg>'; }
  function stopName(){ return paused() ? "Play the scene" : "Pause the scene"; }
  var idle = window.requestIdleCallback || function(f){ setTimeout(f, 300); };
  /* the game's pictures (half a megabyte) wait for the shared widget, which saves the answers: on a slow phone they held it up by 10 seconds.
     If it never comes (a blocked file), they load after a minute anyway */
  function afterWidget(f){ var t0 = Date.now(); (function poll(){ if ("shSupabase" in window || Date.now() - t0 > 60000) f(); else setTimeout(poll, 200); })(); }
  /* opening the game: the ferry comes in over the page, Timmy jumps aboard from the card, and that crossing is the game's loading screen (window.SH_ARCADE.ferry, src/boards/pocket/arcade.js).
     Only once it's drawn and with motion on; a tap or a key goes straight on, and the browser's Back calls it off */
  var ferry = null;
  function ferryReady(){ if (!motionOff()) afterWidget(function(){ idle(function(){ HX.loadScript(HX.BASE + "arcade.js").then(function(){ return window.SH_ARCADE.ferry.ready(HX.loadScript); }).catch(function(){}); }, { timeout: 2500 }); }); }
  function sail(el){
    var F = window.SH_ARCADE && window.SH_ARCADE.ferry, root = doc.documentElement; if (ferry) return true; if (motionOff() || !F || !el) return false;
    var small = innerWidth <= 540, b = ($("[data-scene]", el) || el).getBoundingClientRect(), hero = !$("[data-scene]", el), at = window.shHarborCard && $(".hb-cv", el) && window.shHarborCard.leave() || { x: b.left + b.width * (small ? .5 : .74), y: Math.min(small && hero ? b.top + 185 : b.top + b.height * .8, innerHeight - 90), k: small ? 2 : 3, pop: true };
    var key = function(e){ if (e.key === "Tab" || e.metaKey || e.ctrlKey || e.altKey) return; e.preventDefault(); e.stopPropagation(); ferry.over(); }, tap = function(e){ if (e.timeStamp - t0 < 250) return; e.preventDefault(); e.stopPropagation(); ferry.over(); }, t0 = performance.now();
    var clear = function(){ doc.removeEventListener("keydown", key, true); doc.removeEventListener("click", tap, true); root.classList.remove("hb-boarding"); }, left = function(){ if (location.hash !== "#harbor/play") { clear(); if (ferry) ferry.drop(); } window.removeEventListener("hashchange", left); ferry = null; };
    ferry = F.board(at, function(){ clear(); HX.go("harbor/play"); }); if (!ferry) return false;
    root.classList.add("hb-boarding"); doc.addEventListener("keydown", key, true); doc.addEventListener("click", tap, true); if (location.hash !== "#harbor/play") history.pushState(null, "", "#harbor/play"); window.addEventListener("hashchange", left); HX.needArcade().catch(function(){}); return true;
  }
  function scene(el, G){
    var link = $("a.hb", el); if (link) link.addEventListener("click", function(e){ if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; if (sail($(".hbw", el))) e.preventDefault(); });
    ferryReady();
    var w = $(".hbw", el), b = $("[data-scenestop]", el); if (!w) return;
    var still = function(){ w.classList.remove("is-moving"); w.style.cssText = backdrop(G.at.id); }, names = {}; G.list.forEach(function(r){ names[r.id] = r.name; });
    var start = function(){
      if (sceneOff() || !w.isConnected) return; if (window.shHarborCard) { window.shHarborCard.put(w, { at: G.at.id, names: names, fail: still }); return; }
      coming = coming || new Promise(function(ok, no){ var s = doc.createElement("script"); s.src = "card.js"; s.onload = ok; s.onerror = no; doc.head.appendChild(s); });
      coming.then(start, function(){ coming = null; still(); });
    };
    if (b) b.addEventListener("click", function(){
      try { if (paused()) localStorage.removeItem(PAUSE); else localStorage.setItem(PAUSE, "1"); } catch (e) {}
      b.innerHTML = stopIcon(); b.setAttribute("aria-label", stopName()); if (paused()) { if (window.shHarborCard) window.shHarborCard.stop(); still(); } else { w.classList.add("is-moving"); w.style.cssText = ""; start(); }
    });
    if (!sceneOff()) { if (window.shHarborCard) start(); else afterWidget(function(){ idle(start, { timeout: 1500 }); }); }
  }

  /* ======================= Home ======================= */
  function home(el){
    setup();
    var A = all(), today = HX.todayPanel(), up = upNext(), G = save(), rows = HX.LECS.map(HX.lecProgress), missed = rows.reduce(function(n, r){ return n + r.missed; }, 0), daily = (HX.CORE.plan || {}).daily || 12, M = ART.masthead || { body: "", label: "" };
    var act = function(href, ic, b, small, cls){ return '<a class="ha ' + cls + '" href="' + href + '">' + icon(ic, 26) + "<span><b>" + esc(b) + "</b><small>" + esc(small) + "</small></span></a>"; };
    var set = function(href, ic, b, n){ return '<a class="btn" href="' + href + '">' + icon(ic, 18) + esc(b) + (n ? ' <span class="n num">' + n + "</span>" : "") + "</a>"; };
    var due = HX.cardsDue(), X0 = (HX.CORE.exams || [])[0] || {}, dated = !!X0.date || (HX.CORE.examNote || "INBDE") !== "INBDE",   /* a booked date, or a note that says more than the name */
         pc = function(n){ return n / A.secs * 100; };
    el.innerHTML = '<div class="hx-page home bh">' +
      '<div class="home-top"><figure class="mast"><svg viewBox="0 0 600 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(M.label) + '">' + M.body + "</svg></figure>" +
        '<div class="examcard"><h1>INBDE</h1>' + (dated ? '<div id="hxCount">' + HX.countHTML() + "</div>" : "") +
          '<div class="pg"><p><b class="num">' + A.done + '</b> <span>of <span class="num">' + A.secs + '</span> sections mastered</span></p><span class="bar" role="img" aria-label="' + A.done + " sections mastered and " + A.begun + " started, of " + A.secs + '"><i class="tried" style="width:' + pc(A.done + A.begun) + '%"></i><i class="right" style="width:' + pc(A.done) + '%"></i></span></div>' +
          '<p class="live-line" data-liveline></p></div></div>' +
      '<div class="hgo quick" aria-label="Start studying" role="group">' +
        act("#questions/drill", "drill", "Today’s " + daily, "Reviews first, then something new", "is-primary") +
        act("#notes/" + up.u.id + "/" + up.x[0], "notes", (A.done || STATE.ui.sec || Object.keys(STATE.secs || {}).length ? "Keep reading: " : "Start reading: ") + up.x[1], up.u.name + ", " + secMin(up.x) + " min", "is-read") +
        '<div class="hbw' + (sceneOff() ? "" : " is-moving") + '"' + (sceneOff() ? ' style="' + backdrop(G.at.id) + '"' : "") + '><span class="hb-scene" data-scene></span>' +
          '<a class="hb" href="#harbor/play"><span class="hb-in"><b>Crown Harbor</b><small>' + (G.on ? "Level " + G.level + ". <i>Next: </i>" + esc(G.at.name) : "Run a clinic by day. By night, take Timmy underground<i> and answer your way through</i>.") + '</small><span class="hb-go">' + icon("play", 18) + (G.on ? "Continue" : "Play") + "</span></span></a>" +
          '<span class="hb-at" data-place aria-hidden="true"></span>' + (motionOff() ? "" : '<button class="hb-stop" type="button" data-scenestop aria-label="' + stopName() + '">' + stopIcon() + "</button>") + "</div>" +
      "</div>" +
      '<nav class="hsets" aria-label="More ways to practice">' + set("#questions", "questions", "All questions") + (missed ? set("#questions/missed", "misses", "Missed", missed) : "") + (due ? '<a class="btn" href="#questions" data-cardsdue>' + icon("cards", 18) + 'Flashcards due <span class="n num">' + due + "</span></a>" : "") + set("#questions/weak", "weak", "Weak spots") + set("#questions/cases", "notes", "Cases") + set("#questions/mock", "mock", "INBDE mock") + "</nav>" +
      '<div class="eve-slot" data-eveslot hidden></div>' +
      '<div class="home-grid"><section class="panel dist" aria-labelledby="dsH"><h2 id="dsH">Your progress</h2>' + key() + progress(A) + "</section>" + today + "</div>" +
      '<p class="note aff">This hub isn’t affiliated with or endorsed by the ADA or the JCNDE; INBDE is their registered trademark. The notes and questions are original, written with AI from public sources and checked against them.</p></div>';
    var tp = $("[data-today]", el); if (tp) tp._hxH = today;
    $$("[data-cardsdue]", el).forEach(function(a){ a.addEventListener("click", function(){ HX.bankReset(); HX.bankSearch = ""; STATE.ui.qview = "cards"; HX.saveState(); HX.track("home:cards-due"); }); });
    scene(el, G);
    HX.paintLive();
    if (window.shEggs && window.shEggs.eveSlot) window.shEggs.eveSlot();
  }
  function key(){ return '<p class="pkey"><span>' + mark3(0) + "Not started</span><span>" + mark3(1) + "Started</span><span>" + mark3(2) + "Mastered: 80% of its questions right</span></p>"; }
  /* every unit under its part of the exam: its picture, its bar (a piece for each section) and how many are mastered */
  function progress(A){
    return HX.lecGroups(HX.LECS).map(function(x, gi){
      var us = UNITS.filter(function(u){ return u.g === gi; }), n = 0, done = 0; us.forEach(function(u){ n += A.by[u.id].secs; done += A.by[u.id].done; });
      return '<div class="pgp"><h3><span>' + esc(x.g.title) + '</span><span class="num">' + done + " of " + n + "</span></h3><ul>" + us.map(function(u){ var s = A.by[u.id];
        return '<li><a class="pu' + HX.lc(u.id) + '" href="#notes/' + u.id + '">' + pic(u.id) + '<span class="pu-t"><b>' + esc(u.name) + "</b>" + strip(s.steps) + '</span><span class="num" aria-label="' + s.done + " of " + s.secs + ' sections mastered">' + s.done + "/" + s.secs + "</span></a></li>"; }).join("") + "</ul></div>";
    }).join("");
  }

  /* ======================= Notes: the library ======================= */
  function levelSeg(){ return '<span class="seg" role="group" aria-label="Reading level">' + [["plain", "Core"], ["full", "Deep dive"]].map(function(k){ return '<button type="button" data-lv="' + k[0] + '" aria-pressed="' + ((k[0] === "full") === deep()) + '">' + k[1] + "</button>"; }).join("") + "</span>"; }
  function wireLevel(el, again){ $$("[data-lv]", el).forEach(function(b){ b.addEventListener("click", function(){ var k = b.getAttribute("data-lv"); STATE.ui.level = k; HX.saveState(); HX.track("notes:level=" + k); again(); var f = $('[data-lv="' + k + '"]', el); if (f) f.focus(); }); }); }
  function library(el){
    setup(); var A = all(), up = upNext();
    el.innerHTML = '<div class="hx-page lib"><div class="lib-head"><h1>Notes</h1>' + levelSeg() + '<button class="btn" type="button" data-find>' + icon("search", 18) + "Search the notes</button></div>" +
      '<a class="lib-next" href="#notes/' + up.u.id + "/" + up.x[0] + '">' + pic(up.u.id) + "<span><small>Up next in " + esc(up.u.name) + "</small><b>" + esc(up.x[1]) + '</b></span><span class="num">' + secMin(up.x) + " min</span>" + icon("chevron", 20) + "</a>" +
      HX.lecGroups(HX.LECS).map(function(x, gi){
        var us = UNITS.filter(function(u){ return u.g === gi; }), n = us.reduce(function(a, u){ return a + A.by[u.id].secs; }, 0), done = us.reduce(function(a, u){ return a + A.by[u.id].done; }, 0);
        return '<section class="lib-g" aria-labelledby="lg' + gi + '"><div class="lib-gh"><h2 id="lg' + gi + '">' + esc(x.g.title) + '</h2><span class="note num">' + done + " of " + n + " mastered</span></div><ul>" + us.map(function(u){ var s = A.by[u.id];
          return '<li><a class="un' + HX.lc(u.id) + '" href="#notes/' + u.id + '">' + pic(u.id) + '<span class="un-t"><b>' + esc(u.full) + '</b><small class="num">' + pl(s.secs, "section") + ", " + unitMin(u.id) + " min</small>" + strip(s.steps) + '<small class="num">' + (s.s ? s.done + " mastered, " + s.right + " of " + s.n + " questions right" : pl(s.n, "question") + ", not started") + "</small></span></a></li>"; }).join("") + "</ul></section>";
      }).join("") + "</div>";
    wireLevel(el, function(){ library(el); });
    $("[data-find]", el).addEventListener("click", function(){ HX.track("notes:search"); if (window.shWidgetPanel) window.shWidgetPanel("search"); });
  }

  /* ======================= Notes: a unit ======================= */
  function unitPage(el, id){
    setup(); var u = unit(id), s = unitStat(id), L = SECS[id], first = L.filter(function(x){ return !isSecRead(id, x[0]); })[0] || L[0], begun = s.read > 0;
    var row = function(href, w, t, sub, rd){ return '<li><a href="' + href + '">' + w + "<span><b>" + esc(t) + '</b><small class="num">' + esc(sub) + "</small></span>" + (rd ? '<span class="sx-read">' + icon("check", 16) + "Read</span>" : "") + icon("chevron", 18) + "</a></li>"; };
    el.innerHTML = '<div class="hx-page unitp' + HX.lc(id) + '"><a class="btn btn-text back" href="#notes">' + icon("chevron", 18, "flip") + 'All units</a><div class="up"><div class="up-l">' + pic(id, "is-big") + "<h1>" + esc(u.name) + "</h1>" + (u.full !== u.name ? '<p class="up-full">' + esc(u.full) + "</p>" : "") +
        '' + strip(s.steps) + '<p class="num">' + s.done + " of " + s.secs + " sections mastered. " + s.read + " read, " + s.right + " of " + s.n + " questions right.</p>" +
        '<div class="up-acts"><a class="btn btn-primary" href="#notes/' + id + "/" + first[0] + '">' + icon("notes", 18) + (begun && s.read < s.secs ? "Keep reading" : begun ? "Read again" : "Start reading") + '</a><button class="btn" type="button" data-prac="' + id + '">' + icon("questions", 18) + "Practice (" + s.n + ")</button></div>" +
        '<div class="up-lv">' + levelSeg() + '<p class="note">' + (deep() ? "Deep dive has the whole story: " : "Core is what you need to know: ") + unitMin(id) + " min for the unit.</p></div></div>" +
      '<section class="up-r" aria-labelledby="upH"><h2 id="upH" class="sr">Sections</h2><ol class="sx">' +
        row("#notes/" + id + "/" + HY, '<span class="sx-hy">' + icon("cram", 20) + "</span>", "High-yield list", "The facts to know cold, in a minute", isSecRead(id, HY)) +
        L.map(function(x, i){ var t = secStat(id, i); return row("#notes/" + id + "/" + x[0], '<span class="mkw">' + mark3(t.s, "is-l") + '<span class="sr">' + SAY[t.s] + "</span></span>", x[1], secMin(x) + " min" + (t.n ? ", " + (t.tried ? t.right + " of " + t.n + " right" : pl(t.n, "question")) : ""), t.read); }).join("") + "</ol></section></div></div>";
    wireLevel(el, function(){ unitPage(el, id); }); wirePractice(el);
  }

  /* ======================= Notes: a section ======================= */
  var cur = null, jump = "", goto0 = null;
  function titleOf(id, sec){ var x = SECS[id].filter(function(y){ return y[0] === sec; })[0]; return sec === HY ? "High-yield list" : x ? x[1] : ""; }
  function noteList(lec){
    var id = lec.id, L = SECS[id], at = cur && cur.id === id ? cur.sec : "", s = unitStat(id);
    var item = function(sec, w, t, rd){ return '<li><a class="lt' + (rd ? " is-read" : "") + '" href="#notes/' + id + "/" + sec + '"' + (sec === at ? ' aria-current="page"' : "") + ">" + w + "<span>" + esc(t) + "</span>" + (rd ? '<span class="lt-ck">' + icon("check", 14) + '<span class="sr">read</span></span>' : "") + "</a></li>"; };
    return '<nav class="lec-list secs' + HX.lc(id) + '" aria-label="Sections of ' + esc(unit(lec.id).name) + '"><button class="lec-pick btn" type="button" aria-expanded="false" data-lecpick><span class="lp-t"><b>' + esc(unit(lec.id).name) + "</b><small>" + s.read + " of " + s.secs + " read. Change section</small></span>" + icon("chevron", 18, "rot") + "</button><ul>" +
      '<li class="grp"><a href="#notes/' + id + '"><b>' + esc(unit(lec.id).name) + '</b></a><span class="num">' + s.done + " of " + s.secs + " mastered</span></li>" +
      item(HY, '<span class="sx-hy">' + icon("cram", 16) + "</span>", "High-yield list", isSecRead(id, HY)) + L.map(function(x, i){ return item(x[0], mark3(s.steps[i]), x[1], isSecRead(id, x[0])); }).join("") + "</ul></nav>";
  }
  function partOf(prose, sec){ return sec === HY ? $("aside.hy", prose) : $$("section[id]", prose).filter(function(x){ return x.id === sec; })[0]; }
  function redrawList(el, lec){ var nav = $(".lec-list", el); if (nav) { nav.outerHTML = noteList(lec); HX.wireLecPick(el); } }

  /* this section's recording at the level on show, or "" (Listen then reads it in the device's voice). Each section has its
     own: core.json's recBy, tools/audio/texts.mjs */
  function recOf(id, sec){ var lv = (HX.NOTES.plain || {})[id] && STATE.ui.level === "plain" ? "plain" : "full"; return HX.recURL((sec === HY ? id + "-" + HY : sec) + "-" + lv); }
  /* Listen belongs to the section on show: the last one's player and Follow along go with it */
  function listenTo(el, id, sec){
    var b = $("#sh-tts-btn", el), url = recOf(id, sec), at = id + "/" + sec; if (!b) return;
    if (b.__sec && b.__sec !== at) { if (b.__shPlayer) b.__shPlayer.hidden = true; var f = $("[data-follow]", el); if (f) f.hidden = true; }
    b.__sec = at;
    if (url) { b.setAttribute("data-sh-tts-audio", "1"); b.removeAttribute("title"); } else { b.removeAttribute("data-sh-tts-audio"); b.title = "Read aloud in your device's voice"; }
  }

  /* the engine has drawn the unit's notes, or a section of the same unit was opened: show the one */
  function notesDrawn(el, lec){
    var id = lec.id, prose = $(".reading-prose", el), art = $(".reading", el); if (!prose || !SECS[id]) return;
    art.classList.add("one"); art.classList.toggle("show-src", !!STATE.ui.srcs);
    var bar = $(".toolbar", art), tts = $("#sh-tts-btn", art);
    /* the unit's name over the section leads back to its page */
    var h1 = $(".rd-title", art); h1.innerHTML = '<a href="#notes/' + id + '">' + icon("chevron", 18, "flip") + esc(unit(lec.id).name) + "</a>";
    [".sub", ".mmap", "[data-mmap]", "[data-fold]", ".tool-tip", ".lec-note"].forEach(function(s){ var x = $(s, art); if (x) x.remove(); });
    $$(".reading > .note, .toolbar [data-report-notes]", el).forEach(function(x){ x.remove(); });
    if (tts) { var t2 = tts.cloneNode(true); tts.replaceWith(t2); t2.addEventListener("click", function(){ var p = partOf(prose, cur.sec); if (window.shTTS && p) window.shTTS.speak(p, t2, recOf(id, cur.sec)); }); }
    var src = HX.h('<button type="button" class="btn btn-text" data-srcs aria-pressed="' + !!STATE.ui.srcs + '">' + icon("check", 18) + "<span>Sources in the text</span></button>"); bar.appendChild(src);
    src.addEventListener("click", function(){ var on = !STATE.ui.srcs; STATE.ui.srcs = on; HX.saveState(); src.setAttribute("aria-pressed", String(on)); art.classList.toggle("show-src", on); HX.track("notes:sources=" + (on ? "on" : "off")); });
    $$("[data-level]", bar).forEach(function(b){ b.addEventListener("click", function(){ setTimeout(function(){ var n = $('[data-level="' + b.getAttribute("data-level") + '"]', el); if (n) n.focus(); }, 0); }); });
    [".foot-acts", ".foot-nav"].forEach(function(s){ var x = $(s, art); if (x) x.remove(); });
    $(".check", art).insertAdjacentHTML("beforebegin", '<details class="srcs"><summary>' + icon("chevron", 16) + '<span></span></summary><ul></ul></details>');
    $(".foot-report", art).insertAdjacentHTML("beforebegin", '<div class="sec-foot"></div>');
    if ("onbeforematch" in doc.body) $$("aside.hy, section[id]", prose).forEach(function(x){ x.addEventListener("beforematch", function(){ openSec(el, lec, x.matches("aside") ? HY : x.id); }); });
    if (!cur || cur.id !== id) cur = { id: id, sec: SECS[id][0][0] };
    show(el, lec);
  }
  function show(el, lec){
    var id = lec.id, prose = $(".reading-prose", el), sec = cur.sec, part = partOf(prose, sec), find = "onbeforematch" in doc.body;
    if (!part) { sec = cur.sec = SECS[id][0][0]; part = partOf(prose, sec); }
    $$("aside.hy, section[id]", prose).forEach(function(x){ if (x === part) x.removeAttribute("hidden"); else x.setAttribute("hidden", find ? "until-found" : ""); });
    prose.classList.toggle("nt-find", find);
    STATE.ui.lec = id; if (sec !== HY) STATE.ui.sec = sec; HX.saveState();
    var L = SECS[id], i = L.map(function(x){ return x[0]; }).indexOf(sec), x = L[i], st = i < 0 ? null : secStat(id, i), nx = L[i + 1], pv = i > 0 ? L[i - 1] : null, k = UNITS.map(function(u){ return u.id; }).indexOf(id), nu = UNITS[k + 1];
    /* a line under the section's title: how long it is and how its questions stand */
    $$(".sec-line", prose).forEach(function(n){ n.remove(); });
    var hd = $("h2, h3", part);
    if (hd) hd.insertAdjacentHTML("afterend", '<p class="sec-line num" data-sh-noread>' + (x ? mark3(st.s) + "<span>" + secMin(x) + " min" + (st.n ? ", " + (st.tried ? st.right + " of " + pl(st.n, "question") + " right" + (st.s === 2 ? ": mastered" : ". " + (Math.ceil(st.n * PASS) - st.right) + " more to master it") : pl(st.n, "question")) : "") + "</span>" : "<span>Know these cold. Each one is explained in the sections.</span>") + "</p>");
    /* done with it */
    var read = isSecRead(id, sec), to = nx ? id + "/" + nx[0] : nu ? nu.id : "", f = $(".sec-foot", el);
    f.innerHTML = '<nav class="foot-acts" aria-label="Next">' +
      (to ? '<a class="btn btn-primary sf-next" href="#notes/' + to + '" data-done="' + sec + '"><span><small>' + (read ? "Next" : "Mark as read, then") + "</small><b>" + esc(nx ? nx[1] : "Next unit: " + nu.name) + "</b></span>" + icon("chevron", 20) + "</a>" : '<a class="btn btn-primary" href="#notes" data-done="' + sec + '">Mark as read</a>') +
      (st && st.n ? '<button class="btn" type="button" data-prac="' + id + '" data-psec="' + sec + '" data-ptitle="' + esc(x[1]) + '">' + icon("questions", 18) + "Practice this section (" + st.n + ")</button>" : "") +
      (pv ? '<a class="btn btn-text" href="#notes/' + id + "/" + pv[0] + '">' + icon("chevron", 18, "flip") + esc(pv[1]) + "</a>" : "") +
      (read ? '<button class="btn btn-text" type="button" data-unread>' + icon("check", 18) + "Read. Undo</button>" : "") + "</nav>";
    wirePractice(f);
    var d = $("[data-done]", f); d.addEventListener("click", function(){ mark(el, lec, d.getAttribute("data-done"), true); });
    var ur = $("[data-unread]", f); if (ur) ur.addEventListener("click", function(){ mark(el, lec, sec, false); redrawList(el, lec); show(el, lec); });
    check(el, lec, sec); sources(el, part); listenTo(el, id, sec);
    redrawList(el, lec);
  }
  function mark(el, lec, sec, on){
    var id = lec.id, S = STATE.secs = STATE.secs || {};
    if (on) { if (S[sec]) return; S[sec] = HX.day(0); }
    else { if (HX.isRead(id)) { SECS[id].forEach(function(x){ S[x[0]] = S[x[0]] || HX.day(0); }); HX.setRead(el, lec, false, "section"); } delete S[sec]; }
    HX.saveState(); HX.track("notes:section-" + (on ? "read" : "unread"));
    if (on && !HX.isRead(id) && SECS[id].every(function(x){ return S[x[0]]; })) { HX.setRead(el, lec, true, "sections"); HX.toast("Every section of " + unit(id).name + " read.", { kind: "notes", title: "Unit read" }); }
  }
  /* three questions from this section, ones you haven't tried or missed first */
  function check(el, lec, sec){
    var box = $(".check", el), host = $("[data-check]", box), qs = (HX.QS || []).filter(function(q){ return q.lec === lec.id && !q.case && (q.type === "mcq" || q.type === "multi") && (sec === HY || q.sec === sec); });
    var score = function(q){ var a = HX.ansOf(q.id); return (a ? (a.last ? 3 : 1) : 0) + Math.random(); };
    qs = qs.map(function(q){ return [score(q), q]; }).sort(function(a, b){ return a[0] - b[0]; }).slice(0, 3).map(function(x){ return x[1]; });
    /* the engine's three, from the whole unit, are on their way into the old list: these get one of their own */
    var h2 = host.cloneNode(false); host.replaceWith(h2); box.hidden = !qs.length;
    $(".note", box).textContent = qs.length === 1 ? "One question from this section. It counts like anywhere else." : (qs.length === 2 ? "Two" : "Three") + " questions from " + (sec === HY ? "this unit" : "this section") + ". They count like anywhere else.";
    (qs.some(HX.needsFig) ? HX.needFigures() : Promise.resolve()).then(function(){ if (h2.isConnected) qs.forEach(function(q){ h2.appendChild(HX.card(q, { ctx: "check" })); }); });
  }
  function sources(el, part){
    var box = $(".srcs", el); if (!box) return; box.open = false; box.hidden = true;
    HX.needFacts().then(function(){ setTimeout(function(){
      if (!box.isConnected || part.hidden || part.getAttribute("hidden") !== null) return;
      var seen = {}, out = [];
      $$(".src-refs a", part).forEach(function(a){ var k = a.href; if (seen[k]) return; seen[k] = 1; out.push('<li><a href="' + esc(k) + '" target="_blank" rel="noopener noreferrer">' + esc(a.title) + "</a></li>"); });
      box.hidden = !out.length; $("summary span", box).textContent = pl(out.length, "source") + " for this section"; $("ul", box).innerHTML = out.join("");
    }, 0); }).catch(function(){});
  }
  function openSec(el, lec, sec){
    if (cur && cur.id === lec.id && cur.sec === sec) return;
    cur = { id: lec.id, sec: sec }; history.replaceState(null, "", "#notes/" + lec.id + "/" + sec); HX.setView("notes", lec.id + "/" + sec); show(el, lec);
  }
  function reveal(node){
    var p = node.closest && node.closest(".reading.one aside.hy, .reading.one section[id]"); if (!p || p.getAttribute("hidden") === null) return;
    var el = p.closest(".hx-view"), id = p.closest(".reading").id.replace(/^lec-/, ""); if (LBY[id]) openSec(el, LBY[id], p.matches("aside") ? HY : p.id);
  }
  function notes(el, s){
    setup(); var b = String(s || "").split("/"), lec = LBY[b[0]];
    if (!lec || !SECS[lec.id]) { library(el); return true; }
    if (!b[1] && jump !== lec.id) { STATE.ui.lec = lec.id; HX.saveState(); unitPage(el, lec.id); return true; }
    jump = "";
    var sec = b[1] === HY || SECS[lec.id].some(function(x){ return x[0] === b[1]; }) ? b[1] : SECS[lec.id][0][0];
    cur = { id: lec.id, sec: sec };
    var here = $("#lec-" + lec.id + ".one", el); if (here) { show(el, lec); return true; }
    return false;   // the engine draws the unit, then notesDrawn() above
  }

  /* ======================= Crown Harbor ======================= */
  function harbor(el, s){
    setup(); var G = save(), n = HX.IDX.length, st = { 0: "Not open yet", 1: "Open", 2: "Healed" };
    el.innerHTML = '<div class="hx-page hbp"><section class="hb-hero" style="background-image:url(' + trip(G.at.id) + ')" aria-labelledby="hbH"><div><h1 id="hbH">Crown Harbor</h1><p>' + esc(G.on ? "Level " + G.level + ", with " + G.well + " of " + G.list.length + " places healed. Next stop: " + G.at.name + "." : "A clinic in a harbor town, and something living under the gums. Treat patients by day, take Timmy underground at night, and answer boards questions to win.") + '</p><button class="hb-go" type="button" data-game="deep-pocket">' + icon("play", 22) + (G.on ? "Continue" : "Play") + "</button></div></section>" +
      '<section class="hb-map" aria-labelledby="hmH"><h2 id="hmH">Where the questions come from</h2><p class="note">Each place asks about its own units, so going there is studying them.</p><ol>' + G.list.map(function(r, i){
        return '<li class="pl s' + r.s + '"><span class="pl-pic" style="background-position:' + (i % 3) * 50 + "% " + Math.floor(i / 3) * 50 + '%" aria-hidden="true"></span><h3>' + esc(r.name) + "</h3><p class=\"pl-s\">" + (r.s === 2 ? icon("check", 16) : "") + (r.s === 1 && r.far ? r.far + " of 3 nights won" : st[r.s]) + "</p><ul>" + r.units.map(function(id){ var u = unit(id), t = unitStat(id); return '<li><a href="#notes/' + id + '">' + mark3(t.s) + "<span>" + esc(u.name) + '</span><span class="num">' + t.done + " of " + t.secs + "</span></a></li>"; }).join("") + "</ul></li>"; }).join("") + "</ol></section>" +
      '<section class="hb-how" aria-labelledby="hhH"><h2 id="hhH">It’s the same studying</h2><p>The game asks from the hub’s ' + fmt(n) + " questions, picked the way Today’s " + ((HX.CORE.plan || {}).daily || 12) + " are: reviews first, then something new. A right answer there counts toward each section here, keeps your streak and earns the same XP. There’s no clock.</p></section></div>" +
      '<div id="panel-arcade" class="arcade-stage" hidden></div>';
    var stage = $("#panel-arcade", el), btn = $("[data-game]", el);
    var play = function(){ if (HX.sub === "play") start(el); else HX.go("harbor/play"); };
    btn.addEventListener("click", function(){ if (!sail($(".hb-hero", el))) play(); });
    if (s !== "play") ferryReady();
    stage.addEventListener("click", function(e){ if (e.target.closest("[data-back]")) { e.stopPropagation(); e.preventDefault(); shut(el); } }, true);
    if (s === "play") start(el);
  }
  function start(el){
    var stage = $("#panel-arcade", el), btn = $("[data-game]", el); btn.setAttribute("aria-busy", "true");
    HX.needArcade().then(function(){
      ferry = null; if (!stage.isConnected || HX.view !== "harbor" || HX.sub !== "play") return;
      btn.removeAttribute("aria-busy"); stage.hidden = false; HX.track("arcade:open=deep-pocket"); HX.ARC.arcade.startGame("deep-pocket");
    }).catch(function(e){ if (ferry) ferry.drop(); ferry = null; btn.removeAttribute("aria-busy"); HX.toast("Couldn’t open the game. Check your connection and try again.", "wait"); if (window.console) console.error(e); });
  }
  /* out of the game: its page again, with what the night changed */
  function shut(el){
    try { HX.ARC.arcade.stopAll(); } catch (e) {}
    history.replaceState(null, "", "#harbor"); HX.setView("harbor", ""); harbor(el, ""); window.scrollTo(0, 0);
    var b = $("[data-game]", el); if (b) b.focus({ preventScroll: true });
  }

  /* ======================= Questions: what to do first, the filters second ======================= */
  function bank(el, preset){
    var main = $(".bank-main", el), bar = $(".qbar", el), A = 0; if (!main) return;
    HX.IDX.forEach(function(q){ var a = HX.ansOf(q.id); if (a && a.last === false || a && a.last === 0) A++; });
    var missed = !preset && STATE.ui.qstatus === "missed", daily = (HX.CORE.plan || {}).daily || 12;
    var it = function(k, ic, t, n, on){ return '<a href="#questions' + (k ? "/" + k : "") + '"' + (on ? ' aria-current="page"' : "") + (k ? "" : " data-allq") + ">" + icon(ic, 22) + "<b>" + esc(t) + '</b><small class="num">' + esc(n) + "</small></a>"; };
    var caseOpen = preset === "cases" && !bar, inMock = preset === "mock" && !bar; if (caseOpen || inMock) return;
    main.insertAdjacentHTML("afterbegin", '<nav class="bl" aria-label="What to practice">' + it("drill", "drill", "Today’s " + daily, "Reviews, then new", preset === "drill") + it("", "questions", "All questions", fmt(HX.IDX.length), !preset && !missed) + it("missed", "misses", "Missed", A ? fmt(A) + " to retry" : "None waiting", missed) + it("weak", "weak", "Weak spots", "Your lowest units", preset === "weak") + it("cases", "notes", "Cases", fmt((HX.CORE.cases || []).length) + " patients", preset === "cases") + it("mock", "mock", "INBDE mock", "Timed, no feedback", preset === "mock") + "</nav>");
    var aq = $("[data-allq]", main); aq.addEventListener("click", function(e){ if (STATE.ui.qstatus === "missed") { STATE.ui.qstatus = "all"; HX.saveState(); } if (location.hash === "#questions") { e.preventDefault(); HX.route(); } });
    if (!bar) return;
    if (preset === "mock" || preset === "cases") { bar.hidden = true; return; }
    /* the filters fold to one button; what's on stays in view as the removable tags under it (question-bank-filter-panel) */
    var open = !!STATE.ui.qpanel, b = HX.h('<button class="btn fl-tog" type="button" aria-expanded="' + open + '" aria-controls="qfil">' + icon("filter", 18) + "Choose units and filters" + icon("chevron", 16, "rot") + "</button>"), row = $(".studyas", main);
    bar.id = "qfil"; bar.hidden = !open;
    if (row) row.appendChild(b); else bar.insertAdjacentElement("beforebegin", b);
    b.addEventListener("click", function(){ var on = bar.hidden; bar.hidden = !on; b.setAttribute("aria-expanded", String(on)); STATE.ui.qpanel = on; HX.saveState(); HX.track("bank:filters=" + (on ? "open" : "shut")); });
  }

  /* ======================= More ======================= */
  function highYield(body){
    setup(); body.innerHTML = '<p class="note loading">Loading…</p>';
    HX.needNotes().then(function(N){
      if (!body.isConnected) return;
      body.innerHTML = '<div class="hyl">' + HX.lecGroups(HX.LECS).map(function(x, gi){ return "<h2>" + esc(x.g.title) + "</h2>" + UNITS.filter(function(u){ return u.g === gi; }).map(function(u){
        var t = doc.createElement("template"); t.innerHTML = (N.plain || {})[u.id] || (N.full || {})[u.id] || ""; var a = t.content.querySelector("aside.hy"), ol = a && a.querySelector("ol, ul");
        return ol ? '<details class="hyu' + HX.lc(u.id) + '" id="cram-' + u.id + '"><summary>' + icon("chevron", 18) + "<b>" + esc(u.name) + '</b><span class="note num">' + pl(ol.children.length, "fact") + '</span></summary><div class="reading-prose">' + ol.outerHTML + '</div><p><a class="btn" href="#notes/' + u.id + '">' + icon("notes", 18) + "Open the unit</a></p></details>" : ""; }).join(""); }).join("") + "</div>";
    }).catch(function(){ body.innerHTML = "<p>Couldn’t load the lists. Check your connection, then reload.</p>"; });
  }

  /* ---------- a section is mastered: say so, wherever the answer came from ---------- */
  var lastT = 0;
  doc.addEventListener(HX.EVT, function(e){
    var d = e.detail || {}; if (!d.correct || !d.qid || !HX.CORE) return; setup();
    var u = d.lec, i = -1; (OF[u] || []).some(function(ids, k){ if (ids.indexOf(d.qid) > -1) { i = k; return true; } return false; }); if (i < 0) return;
    setTimeout(function(){
      var s = secStat(u, i), need = Math.ceil(s.n * PASS), x = SECS[u][i], W = STATE.litWins = STATE.litWins || {};
      if (s.s === 2 && s.right === need && !W[x[0]]) { W[x[0]] = HX.day(0); HX.saveState(); if (d.ctx !== "mock" && Date.now() - lastT > 3000 && !$(".dp-stage")) { lastT = Date.now(); HX.toast(x[1] + ", in " + unit(u).name + ".", { kind: "goal", title: "Section mastered" }); } }
      if (HX.view === "notes" && cur && cur.id === u && $(".reading.one")) redrawList($('.hx-view[data-view="notes"]'), LBY[u]);
    }, 0);
  });
  goto0 = window.SH_GOTO; window.SH_GOTO = function(g){ if (g && g.v === "notes") jump = g.lec; goto0(g); };

  return {
    tabs: [["home", "Home"], ["notes", "Notes"], ["questions", "Questions"], ["harbor", "Crown Harbor", "Harbor"], ["more", "More"]],
    pages: { home: home, notes: notes, harbor: harbor },
    alias: function(p){ if (p[0] === "more" && p[1] === "arcade") return "harbor" + (p[2] ? "/play" : ""); if (p[0] === "more" && (p[1] === "hints" || p[1] === "side")) return "more/cram"; return ""; },
    leave: function(v, s, to){ if (v === "harbor" && s === "play" && HX.ARC) { try { HX.ARC.arcade.stopAll(); } catch (e) {} } },
    section: function(v){ return v === "harbor" ? "arcade/" + (HX.ARC && HX.ARC.arcade.current() || "lobby") : ""; },
    sections: true, noteList: noteList, notes: notesDrawn, reveal: reveal, bank: bank,
    more: { hide: ["hints", "side", "arcade"], pages: { cram: highYield }, words: { cram: ["High-yield lists", "The facts to know cold, unit by unit", "19 units"] }, lede: "Timmy’s place and shop, the high-yield lists, your stats and your settings." },
    tour: function(o, press){ return [
      { title: "Welcome to the INBDE Hub", body: "<p>A quick look at where everything is, on the real buttons. It switches pages for you and takes about a minute.</p>" },
      { before: press("home"), wait: 500, el: ".hgo", title: "Start here", body: "<p>Today’s set brings back what you’re about to forget and adds something new. Keep reading opens the next section of the notes.</p>" },
      { el: ".dist", title: "Your progress", body: "<p>Each bar is a unit and each piece of it a section of the notes. A piece fills in when you’ve got 80% of that section’s questions right. Tap a unit to open it.</p>" },
      { el: "#modeSwitch", title: "Five pages", body: "<ul><li><b>Notes</b>: 19 units, a section at a time.</li><li><b>Questions</b>: the bank, missed ones, weak spots, cases and the INBDE mock.</li><li><b>Crown Harbor</b>: the game. Its answers count here too.</li><li><b>More</b>: high-yield lists, Timmy’s place, stats and settings.</li></ul>" },
      { el: function(){ return [].slice.call(doc.querySelectorAll("[data-goalm]")).filter(o.visible)[0]; }, title: "Your daily goal", body: "<p>The ring fills toward " + HX.goal() + " questions a day, and the flame counts the days in a row you study.</p>" },
      { el: function(){ return [doc.querySelector(".shpet-home"), doc.querySelector(".ska-fab")].filter(o.visible)[0]; }, title: "Ask Timmy", body: "<p>Tap Timmy to ask about the notes: he answers from this hub’s notes and links each point to where it came from.</p>", last: true }
    ]; }
  };
};
