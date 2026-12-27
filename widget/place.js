/* ============ TIMMY'S PLACE (widget/place.js, window.shPlace): redesign phase 4, part C ============
   The house card redrawn as a scene you build. Only the redesign's pages load this file, and only on first use (the new
   dashboard when its "you" card is first touched, a new hub from More, Timmy's place): never with a page, and the live
   hubs and the live dashboard keep widget/pet.js's house card until the release. From widget/pet.js it reads shPet.hp(),
   art() and holidayId(), and it tells shPet.setOutfit() when the outfit slot changes, so Timmy on the bar and the
   dashboard's card wears it at once (everyone has Timmy, vault/tasks/2026-11-12-redesign-ask-timmy.md, part 4).

   The drawings are a kit, widget/hub-art/place.js (window.SH_PLACE, built from tools/figures/site/place.mjs), fetched
   here the first time a place is drawn; each seasonal set and the rank sets are a file of their own
   (widget/hub-art/place/<set>.js), fetched only when a piece of that set stands at the place or is in Customize's list.

   What it shows:
     - the card (shPlace.card): the place as a picture with Timmy at the door; tapping it opens the full view;
     - the full view (shPlace.open): Timmy hops between spots on the ground, waves, talks from a bubble over his head,
       and looks, moves and behaves as his HP says (the kit's HEALTH table); tapping things plays their eggs; the medal
       board opens the big view of every hub's medal;
     - the customizer: what stands where, from what you own, saved at once through equip_item. Four tabs (Timmy, Home,
       Scene, Yard, with the yard's five spots under its tab) over one list of what you own of that kind, newest first;
       a tap answers at once and redraws only what changed (Sam, 2026-11-24, "Customize" below);
     - Collections (open({ collections: true }), or its button by Customize and Shop): every season's set, every
       year-round collection and the rare costumes, with what you own of each, and the bonus a finished one pays
       (migration_v75: get_my_collections, claim_collections_v2).

   The server is migration_v54 (vault/reference/game-server.md): get_my_shop's inventory, locked and equipped, and
   equip_item(visitor, slot, item) with its thirteen slots (outfit, home, scene, the five yard spots yard-left,
   yard-front, yard-corner, yard-side, yard-right, and windows, porch, chimney, flag, paint). The bowling lane is wide:
   it always stands in the side yard and takes the front corner too. On a database without the game layer the place
   shows the defaults with your rank and medals, and the customizer isn't offered.

   The customizer's "Get more in the shop" fetches Timmy's shop (widget/shop.js, part B) and opens it over the place.

   Every button carries a fixed data-tp value, so click counts (widget/clicks.js) never pick up anyone's words.
   ============ */
(function(){
  "use strict";
  if (window.shPlace) return;
  var W = window, D = document, me = D.currentScript;
  var BASE = me && me.src ? me.src.replace(/[^\/]*(\?.*)?$/, "") : "widget/";
  var reduced = false; try { reduced = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  function ls(k){ try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v){ try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function $(s, r){ return (r || D).querySelector(s); }
  function $$(s, r){ return [].slice.call((r || D).querySelectorAll(s)); }
  function copy(o){ var c = {}; Object.keys(o || {}).forEach(function(k){ c[k] = o[k]; }); return c; }
  function track(k){ try { if (W.shTrack) W.shTrack(k); } catch (e) {} }
  function lowerFirst(t){ t = String(t || ""); return /^[A-Z]([a-z]| )/.test(t) && !/^Timmy/.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t; }
  function cardName(n){ n = String(n || "").replace(/^(The|A|An) /, ""); return n.charAt(0).toUpperCase() + n.slice(1); }
  function num(n){ return String(Math.round(+n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function keyed(el, fn){ el.addEventListener("keydown", function(e){ if (e.key === "Enter" || e.key === " "){ e.preventDefault(); e.stopPropagation(); fn(); } }); }

  /* ---------- loading: the kit, the stylesheet and a set's file, each once and only when first needed ---------- */
  var memo = {}, TP = null, KEYS = null;
  function script(src){
    return memo[src] || (memo[src] = new Promise(function(res, rej){ var s = D.createElement("script"); s.src = src; s.async = true; s.onload = function(){ res(); }; s.onerror = function(){ delete memo[src]; rej(new Error(src)); }; D.head.appendChild(s); }));
  }
  function css(){ if (memo.css) return; memo.css = 1; var l = D.createElement("link"); l.rel = "stylesheet"; l.href = BASE + "place.css"; D.head.appendChild(l); }
  function kit(){
    css();
    if (TP) return Promise.resolve(TP);
    return script(BASE + "hub-art/place.js").then(function(){ TP = W.SH_PLACE; if (!TP || !TP.addPack) { TP = null; throw new Error("no kit"); } return TP; });
  }
  /* the rank sets' pieces are the set "rank" in the kit's list, and their file is ranks.js */
  function packOf(id){ var s = id && TP.setOf(id); return s === "rank" ? "ranks" : s; }
  function needPacks(ids){
    var want = {}; (ids || []).forEach(function(id){ var k = packOf(id); if (k && !TP.hasPack(k)) want[k] = 1; });
    var list = Object.keys(want); if (!list.length) return Promise.resolve();
    return Promise.all(list.map(function(k){ return script(BASE + "hub-art/place/" + k + ".js").then(null, function(){}); })).then(function(){ KEYS = null; });
  }
  /* the kit's own key for a shop id ("sunglasses-lei" is its "sunnies"); a set's piece has one name for both */
  function keys(){
    if (KEYS) return KEYS;
    KEYS = { home: {}, scene: {}, yard: {}, outfit: {} };
    [["home", TP.HOMES], ["scene", TP.SCENES], ["yard", TP.YARD], ["outfit", TP.OUTFITS]].forEach(function(p){ p[1].forEach(function(x){ if (x.id) KEYS[p[0]][x.id] = x.k; }); });
    return KEYS;
  }
  function key(kind, id){ return id ? keys()[kind][id] || "" : ""; }
  function byK(list, k){ for (var i = 0; i < list.length; i++) if (list[i].k === k) return list[i]; return null; }

  /* ---------- what the place knows: whose it is, what's owned, what stands where, the rank and the medals ---------- */
  var S = { sb: null, visitor: null, game: false, eq: {}, own: {}, at: {}, locked: [], seasons: [], coll: null, collPays: 0, profile: null, flair: null, tints: null, asked: false };
  var YARD_SLOTS = ["left", "front", "corner", "side", "right"], UPS = ["windows", "porch", "chimney", "flag"];
  function takeShop(sh){
    if (!sh || typeof sh !== "object" || !sh.inventory) return false;
    S.game = true; S.eq = copy(sh.equipped); S.own = {}; S.at = {};
    (sh.inventory || []).forEach(function(x){ if (x && x.id) { S.own[x.id] = x.how || "bought"; var t = x.at ? Date.parse(x.at) : NaN; if (t === t) S.at[x.id] = t; } });
    S.locked = (sh.locked || []).filter(function(x){ return x && x.id; });
    S.seasons = Array.isArray(sh.seasons) ? sh.seasons.slice() : [];
    return true;
  }
  function setup(o){
    o = o || {};
    if (o.sb) S.sb = o.sb;
    if (o.visitor) S.visitor = o.visitor;
    if (o.profile) S.profile = o.profile;
    if (o.flair != null) S.flair = o.flair;
    if (o.tints) S.tints = o.tints;
    if (o.shop) takeShop(o.shop);
    return api;
  }
  /* today's shop for this visitor, for what's owned and where it stands (another device may have moved things) */
  function readShop(){
    if (!S.sb || !S.visitor || (S.asked && !S.game)) return Promise.resolve(S.game);
    S.asked = true;
    return S.sb.rpc("get_my_shop", { p_visitor: S.visitor }).then(function(r){ if (r && !r.error) takeShop(r.data); return S.game; }, function(){ return S.game; });
  }
  D.addEventListener("sh:rank-profile", function(e){ var d = e.detail || {}; if (d.profile) { S.profile = d.profile; repaint(); } });

  /* the model a view draws: yours, or someone's you are visiting (get_place: the place, the rank and the medals, and
     never their HP, so a visited Timmy is always drawn well) */
  function mine(){ return { eq: S.eq, profile: S.profile, flair: S.flair != null ? S.flair : ls("sh_rank_flair"), visiting: false, name: "" }; }
  /* top: their place on the Ranks board, 1 to 10, or 0 (Sam, 2026-11-13: "the people in the top ten should also get a
     special number badge next to their name when you visit them"; widget/dash.js gives it from the board's rows) */
  function theirs(p){ var t = Math.floor(+p.top || 0);
    return { eq: copy(p.equipped), profile: p.rank || null, flair: p.flair || "", visiting: true, name: String(p.name || ""), top: t >= 1 && t <= 10 ? t : 0 }; }
  /* the rank the place shows: the journey (0 the Handpiece, 1 the ModuPro, 2 the Loupes), its tier and level. Past the
     Handpiece the pedestal carries the ModuPro and, in the loupes journey, Timmy wears loupes (Sam's yes to the contact
     sheet, 2026-11-12) */
  function rankOf(m){
    var p = m.profile;
    if (!p) return { journey: 0, tier: m.visiting ? 0 : Math.max(0, Math.min(6, +(ls("sh_rank_tier") || 0))), level: 1 };
    var j = Math.max(0, Math.min(2, p.journey | 0)), t = Math.max(0, Math.min(6, p.tier | 0)), lv = Math.max(1, Math.min(3, p.level | 0 || 1));
    return { journey: j, tier: t, level: lv };
  }
  function flairOf(m){
    var tints = S.tints || (W.SH_DASH_ART && W.SH_DASH_ART.tints) || {}, own = W.SH_HUB_ART_HUB, here = W.SH_HUB && W.SH_HUB.id;
    return String(m.flair || "").split(",").map(function(x){ var i = x.lastIndexOf(":"); return { hub: x.slice(0, i), lvl: +x.slice(i + 1) }; })
      .filter(function(x){ return x.hub && x.lvl >= 1 && x.lvl <= 4; })
      .map(function(x){ var t = tints[x.hub] || (own && here === x.hub && own.tint) || null; if (t && (t.ink || t.mid)) x.tint = t.ink || t.mid; return x; });
  }
  var HOLIDAYS = ["halloween", "thanksgiving", "winter", "newyear", "valentine", "dentist", "stpatrick", "easter"];
  function holiday(){ var h = ""; try { h = W.shPet && W.shPet.holidayId ? W.shPet.holidayId() : ""; } catch (e) {} return HOLIDAYS.indexOf(h) >= 0 ? h : ""; }
  /* the long seasons at the place, by the Central day (YYYY-MM-DD): spring March 20 to May 31, summer June 1 to
     September 21, fall September 22 to November 30, and none from December to March 19. The same days the server puts
     those seasons' sets on sale (sh_shop_seasons in migration_v54; tools/release/xp.js checks every day of three
     years). Timmy's own holidays stay widget/pet.js's holidayId(), which the server's sh_season follows. */
  function seasonOn(day){ var p = String(day).split("-"), x = +p[1] * 100 + +p[2]; return x >= 320 && x <= 531 ? "spring" : x >= 601 && x <= 921 ? "summer" : x >= 922 && x <= 1130 ? "fall" : ""; }
  function centralDay(){ try { return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(new Date()); } catch (e) { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); } }
  function night(){ var h = new Date().getHours(); return h < 7 || h >= 19; }
  function hpOf(m){ var hp = null; if (!m.visiting) { try { hp = W.shPet && W.shPet.hp ? W.shPet.hp() : null; } catch (e) {} } return typeof hp === "number" ? Math.max(0, Math.min(100, Math.round(hp))) : 82; }

  /* what the kit is asked to draw */
  function optsOf(m, extra){
    var e = m.eq || {}, r = rankOf(m), s = seasonOn(centralDay());
    var o = { home: key("home", e.home) || "cottage", scene: key("scene", e.scene) || "hill", yard: {}, up: {}, paint: e.paint ? String(e.paint).replace(/^paint-/, "") : "cream",
      tier: r.tier, level: r.level, journey: r.journey, flair: flairOf(m), holiday: holiday(), season: s === "summer" ? "" : s, night: night() };
    YARD_SLOTS.forEach(function(k){ var y = key("yard", e["yard-" + k]); if (y) o.yard[k] = y; });
    var lane = o.yard.side && (byK(TP.YARD, o.yard.side) || {}).wide; if (lane) delete o.yard.corner;
    UPS.forEach(function(u){ if (e[u]) o.up[u] = true; });
    if (!byK(TP.PAINTS, o.paint)) o.paint = "cream";
    /* your newest weekly pennant flies from the lamp post (widget/pet.js's shPet.week, drawn by window.SH_PENNANT); a
       visit shows none: get_place says nothing about which weeks someone studied */
    if (!m.visiting) { var pw = pennants(); if (pw.list[0]) o.pennant = W.SH_PENNANT.flag(pw.list[0], { edge: true }); }
    if (extra) Object.keys(extra).forEach(function(k){ o[k] = extra[k]; });
    return o;
  }
  /* the weekly pennants earned (newest first) and where this week stands, or nothing without widget/pet.js or the art */
  function pennants(ask){
    var P = W.shPet, K = W.SH_PENNANT, w = null;
    try { w = P && P.week && K ? P.week(ask) : null; } catch (e) { w = null; }
    return w ? { w: w, list: w.pennants || [], K: K } : { w: null, list: [], K: null };
  }
  /* Timmy, as widget/pet.js draws him at this HP, in what he has on at his place, and nothing when nothing is on (Sam,
     2026-11-12: "if someone doesnt have a costume applied, they are naked. What you put wins"): never a holiday's
     outfit. In the loupes journey he wears his loupes, in the rank's material. */
  function timmySvg(m){
    var P = W.shPet; if (!P || !P.art) return "";
    var k = key("outfit", (m.eq || {}).outfit), r = rankOf(m), svg = "";
    try { svg = P.art({ hp: hpOf(m), hat: "" }, 100); } catch (e) { return ""; }
    return TP.dress(svg, k, r.journey === 2 ? { loupes: r.tier } : null);
  }
  /* Timmy inside a scene: his drawing at 36 wide, its feet (pet.js's shadow, y 226) on the spot */
  function timmyG(m){
    var svg = timmySvg(m); if (!svg) return "";
    var H = TP.healthFor(hpOf(m));
    var star = function(x, y, k, d){ return '<path class="tp-twinkle" style="animation-delay:' + d + 's" transform="translate(' + x + " " + y + ") scale(" + k + ')" d="M0 -3 L.8 -.8 L3 0 L.8 .8 L0 3 L-.8 .8 L-3 0 L-.8 -.8 Z" fill="#FFE27A" stroke="#3B2E3A" stroke-width=".35"/>'; };
    return '<g class="tp-tface"><g class="tp-tmood">' + '<svg x="-18" y="-46.1" width="36" height="47.2" viewBox="0 -30 200 262" overflow="visible">' + svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "") + "</svg></g>" +
      (H.k === "sparkling" ? star(-17, -38, 1, 0) + star(17, -28, .8, .7) + star(-19, -14, .7, 1.3) + star(15, -44, .6, 1.9) : "") + "</g>";
  }
  function sceneAlt(m){
    var o = optsOf(m), h = byK(TP.HOMES, o.home), sc = byK(TP.SCENES, o.scene), items = YARD_SLOTS.map(function(k){ return o.yard[k] ? lowerFirst(byK(TP.YARD, o.yard[k]).n) : ""; }).filter(Boolean);
    return (m.visiting && m.name ? m.name + "’s place: " : "Timmy’s place: ") + lowerFirst(h.n) + ", " + lowerFirst(sc.n) + (items.length ? ", with " + items.join(", ") : "");
  }
  function equippedIds(m){ var e = m.eq || {}; return Object.keys(e).map(function(k){ return e[k]; }); }
  function ready(m){ return kit().then(function(){ return needPacks(equippedIds(m || mine())); }); }
  function img(svg, alt, cls){
    if (!/xmlns=/.test(svg)) svg = svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
    return '<img' + (cls ? ' class="' + cls + '"' : "") + ' src="data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) + '" alt="' + esc(alt || "") + '" decoding="async">';
  }

  /* ---------- the card: the place as a picture, Timmy at the door. A still of it is kept on the device
     (sh_place_still), so a page can show the place at once and fetch this file and the kit only on first use ---------- */
  var CARDS = [], STILL = "sh_place_still";
  /* the card's drawing, and where the top of Timmy's head is in it (percent across and down), for a page that hangs
     its own bubble over him (the dashboard's "you" card) */
  function cardArt(m){
    var o = optsOf(m, { viewBox: TP.CARD }); var g = timmyG(m); if (g) o.timmy = { g: g, at: "door" };
    var r = TP.render(o), d = r.spots && r.spots.door, c = TP.CARD;
    return { svg: r.svg, at: d ? [Math.round((d[0] - c[0]) / c[2] * 1000) / 10, Math.round((d[1] - ((m.eq || {}).outfit ? 60 : 50) - c[1]) / c[3] * 1000) / 10] : null };
  }
  function card(host, opt){
    opt = opt || {};
    var c = { host: host, opt: opt };
    var btn = $(".tpc", host);
    if (!btn) { host.innerHTML = '<button type="button" class="tpc" data-tp="open" aria-label="Timmy’s place. Open it"></button>'; btn = host.firstChild; }
    if (!btn.__tp) { btn.__tp = 1; btn.addEventListener("click", function(){ open(); }); }
    c.paint = function(){
      return ready().then(function(){
        if (!host.isConnected) return;
        var m = mine(), art = cardArt(m), svg = art.svg, moving = !reduced && !opt.still;
        /* with its caption showing, the button is named by what's in it (the picture's description, then the caption);
           as a bare picture it carries the description itself */
        /* the picture is a still, with the moving one drawn over it in its own shadow root (as the full view's stage
           is). It was one image that moved inside, which a browser draws again whole on every frame: a drawing in the
           page costs a third of that and can be taken away. A page puts .is-away on the moving one (.tpc-live) while
           the card is off the screen (the dashboard, lifeWatch), and place.css then doesn't draw it: every moving shape
           in it is a layer to the browser. It starts that way inside anything that is .is-away */
        btn.innerHTML = img(svg, opt.label === false ? "" : sceneAlt(m) + ". Open it.") + (moving ? '<span class="tpc-live" aria-hidden="true"></span>' : "") +
          (opt.label === false ? "" : '<span class="tpc-foot"><b>Timmy’s place</b><span>' + esc(cardName(byK(TP.HOMES, optsOf(m).home).n)) + " · " + esc(lowerFirst(byK(TP.SCENES, optsOf(m).scene).n)) + "</span></span>");
        if (opt.label === false) btn.setAttribute("aria-label", sceneAlt(m) + ". Open it"); else btn.removeAttribute("aria-label");
        var live = moving && btn.attachShadow !== undefined ? $(".tpc-live", btn) : null;
        if (live) {
          live.attachShadow({ mode: "open" }).innerHTML = "<style>" + TP.CSS.replace(/\.tp-still[^\n]*/, "") +
            /* the stars and sparkles hold still on the card: each one that twinkles is a layer (25 on a night sky) */
            "svg{display:block;width:100%;height:auto}.tp-star,.tp-twinkle{animation:none!important}</style>" + svg;
          if (btn.closest(".is-away")) live.classList.add("is-away");
        }
        btn.classList.add("is-live");
        if (svg.length < 240000) { lsSet(STILL, /xmlns=/.test(svg) ? svg : svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"')); lsSet(STILL + "_at", art.at ? art.at.join(",") : null); }
        if (opt.onDraw) opt.onDraw(btn, art.at);
      }, function(){ if (opt.onFail) opt.onFail(); });
    };
    CARDS = CARDS.filter(function(x){ return x.host !== host && x.host.isConnected; }); CARDS.push(c);
    c.paint();
    return c;
  }
  var repaintT = 0;
  function repaint(){ clearTimeout(repaintT); repaintT = setTimeout(function(){ CARDS = CARDS.filter(function(x){ return x.host.isConnected; }); CARDS.forEach(function(x){ x.paint(); }); if (V && !V.m.visiting) build(); }, 60); }
  D.addEventListener("sh:rank", repaint);

  /* ---------- the full view ---------- */
  /* the stage's own rules, inside its shadow root with the kit's: the tap areas, the bubble over Timmy's head, his wave,
     and how he stands at each health level (as on the design page) */
  var STAGE_CSS = [
    ":host{display:block}.tp-box{position:relative;line-height:0}.tp-box>svg.tp-scene{display:block;width:100%;height:auto;user-select:none;-webkit-user-select:none}",
    ".tp-egg{outline:none}.tp-egg:focus-visible{filter:drop-shadow(0 0 2px #fff) drop-shadow(0 0 2px #fff)}.tp-timmy{cursor:pointer}",
    ".tp-hit{position:absolute;inset:0;width:100%;height:100%}.tp-hitarea{fill:transparent;stroke:transparent;stroke-width:2;cursor:pointer;outline:none;transition:fill .15s}",
    ".tp-hitarea:hover,.tp-hitarea:focus-visible{fill:rgba(255,255,255,.2);stroke:#fff;stroke-dasharray:4 4}.tp-hitarea.on{stroke:#fff;stroke-width:2.6;stroke-dasharray:5 4;fill:rgba(255,255,255,.16)}",
    ".tp-hithome.on,.tp-hithome:hover,.tp-hithome:focus-visible{fill:rgba(255,255,255,.08)}",
    /* the speech bubble comes from Timmy: it sits over his head, its tail points at him, and it follows him as he hops */
    ".tp-bubble{position:absolute;left:0;top:0;width:max-content;max-width:min(72%,300px);transform:translateY(5px) scale(.96);transform-origin:var(--tail,50%) 100%;background:#fff;color:#3B2E3A;border:2px solid #3B2E3A;border-radius:14px;",
    "padding:6px 11px;font:inherit;font-size:13.5px;font-weight:650;line-height:1.35;opacity:0;transition:opacity .18s,transform .18s;pointer-events:none;text-align:center;z-index:2}",
    ".tp-bubble.on{opacity:1;transform:none}",
    ".tp-bubble::before,.tp-bubble::after{content:'';position:absolute;left:var(--tail,50%);top:100%;transform:translateX(-50%);border-left:7px solid transparent;border-right:7px solid transparent;border-top:9px solid #3B2E3A}",
    ".tp-bubble::after{border-left-width:5px;border-right-width:5px;border-top:7px solid #fff;margin-top:-.5px}",
    ".tp-bubble.below{transform-origin:var(--tail,50%) 0}.tp-bubble.below::before,.tp-bubble.below::after{top:auto;bottom:100%;border-top:0;border-bottom:9px solid #3B2E3A}.tp-bubble.below::after{border-bottom:7px solid #fff;margin:0 0 -.5px}.tp-bubble.small{font-size:12px;padding:5px 9px;max-width:min(66%,220px)}.tp-bubble.tiny{box-sizing:border-box;max-width:calc(100% - 12px)}",
    ".tp-burstpos{position:absolute;width:26%;aspect-ratio:1;transform:translate(-50%,-50%);pointer-events:none;line-height:0}",
    /* Timmy waves with his right arm (the same move as the pet's do-wave) */
    ".tp-timmy .shpet-arm-r{transform-box:fill-box;transform-origin:0% 40%}.tp-timmy.do-wave .shpet-arm-r{animation:tp-wave .38s ease-in-out var(--wn,6) alternate}@keyframes tp-wave{from{transform:rotate(0)}to{transform:rotate(var(--wa,-58deg))}}",
    /* how he stands follows his health: a bounce at his best, a droop and sway when he hurts, a shiver at his worst */
    ".tp-tmood{transform-box:fill-box;transform-origin:50% 100%}",
    ".tp-timmy.hl-bounce .tp-tmood{animation:tp-hl-bounce 1.1s ease-in-out infinite}@keyframes tp-hl-bounce{0%,100%{transform:translateY(0) scale(1,1)}50%{transform:translateY(-1.7px) scale(.985,1.025)}}",
    ".tp-timmy.hl-droop .tp-tmood{animation:tp-hl-droop 3.6s ease-in-out infinite}@keyframes tp-hl-droop{0%,100%{transform:rotate(-2.4deg) scale(1,.962)}50%{transform:rotate(2.4deg) scale(1.012,.948)}}",
    ".tp-timmy.hl-shiver .tp-tmood{animation:tp-hl-shiver 2.2s linear infinite}@keyframes tp-hl-shiver{0%,56%,100%{transform:translateX(0) scale(1.01,.935)}60%,68%,76%,84%,92%{transform:translateX(-.55px) scale(1.01,.935)}64%,72%,80%,88%,96%{transform:translateX(.55px) scale(1.01,.935)}}",
    ".tp-still .tp-tmood{animation:none!important}.tp-still .tp-timmy.hl-droop .tp-tmood{transform:scale(1,.96)}.tp-still .tp-timmy.hl-shiver .tp-tmood{transform:scale(1.01,.935)}",
    "@media (prefers-reduced-motion: reduce){.tp-bubble{transition:none}.tp-timmy.do-wave .shpet-arm-r,.tp-tmood{animation:none!important}}"
  ].join("\n");
  var V = null;                        // the open view
  var X_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  /* the window's own icons (20 px, drawn in the button's color) */
  var IC = function(d){ return '<svg class="tpv-ic" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + "</g></svg>"; };
  var ICON = {
    visit: IC('<path d="M4.5 17V4.6c0-.9.7-1.6 1.6-1.6h7.8c.9 0 1.6.7 1.6 1.6V17M2.5 17h15"/><path d="M12.2 10.4v.1"/>'),
    brush: IC('<path d="M16.6 3.4c-1-1-2.5-.4-3.2.4L8 9.6l2.4 2.4 5.8-5.4c.8-.7 1.4-2.2.4-3.2z"/><path d="M7.4 10.6c-2 .2-3 1.5-3.2 3.2-.1 1-.6 1.8-1.4 2.2 2.6.8 6.6.4 6.9-3.2"/>'),
    dice: IC('<rect x="3" y="3" width="14" height="14" rx="3.2"/><path d="M7 7v.1M13 7v.1M10 10v.1M7 13v.1M13 13v.1"/>'),
    bag: IC('<path d="M4 7h12l-.9 9.2c-.1.5-.5.8-1 .8H5.9c-.5 0-.9-.3-1-.8z"/><path d="M7.2 9V6.2a2.8 2.8 0 0 1 5.6 0V9"/>'),
    check: IC('<path d="M4.5 10.5l3.6 3.6 7.4-8"/>'),
    zoom: IC('<circle cx="9" cy="9" r="5.2"/><path d="M13 13l4 4M9 6.8v4.4M6.8 9h4.4"/>'),
    medal: IC('<circle cx="10" cy="12" r="4.6"/><path d="M7.2 8.2L5 3h3.2L10 6.6 11.8 3H15l-2.2 5.2"/>'),
    album: IC('<rect x="2.6" y="5.2" width="10.4" height="12.2" rx="2"/><path d="M6.4 5.2V4.4c0-1 .8-1.8 1.8-1.8h7.4c1 0 1.8.8 1.8 1.8v9.2c0 1-.8 1.8-1.8 1.8H13"/><path d="M5.4 13.6l1.8-2.4 1.6 1.6 1.4-1.6 1.2 2.4"/>')
  };
  function isStill(){ return reduced; }
  function HL(){ return TP.healthFor(hpOf(V.m)); }
  function hpLine(t){ return String(t || "").replace("{hp}", hpOf(V.m)); }
  function canChange(){ return !!(V && !V.m.visiting && S.game && S.sb && S.visitor); }

  /* ---------- a visit is a trip through the clouds: the one Sam approved on the design page (2026-11-10, round 3: "a cloud
     transition of soft separate clouds (not two curtains closing)", then "the individual clouds should be less harsh so it
     comes together more seamlessly"), ported from clouds() in tools/preview/design/design.js with its shapes and timings.
     Separate soft clouds drift in from every side and pile up over the whole screen with "Off to <name>'s place" and their
     rank, the place opens behind them, and they scatter outward again; then a burst goes up over their home. The design
     page's whoosh isn't here (the place has no sounds). None with reduced motion. ---------- */
  var CLOUD_SHAPES = [
    [[30, 62, 22], [58, 44, 30], [92, 50, 26], [118, 66, 18], [74, 70, 26], [48, 74, 18], [100, 76, 16]],
    [[26, 60, 18], [50, 48, 26], [82, 40, 28], [112, 54, 24], [92, 72, 22], [60, 74, 22], [34, 74, 14]],
    [[34, 56, 24], [66, 42, 26], [98, 46, 30], [122, 68, 16], [84, 72, 24], [52, 72, 20]]
  ];
  /* soft clouds: no ink outline, a pale underside and a faint halo, so a pile of them melts into one sky */
  function cloudSvg(k){
    var c = CLOUD_SHAPES[k % CLOUD_SHAPES.length], ring = function(grow, dy){ return c.map(function(q){ return '<circle cx="' + q[0] + '" cy="' + (q[1] + dy) + '" r="' + (q[2] + grow) + '"/>'; }).join(""); };
    return '<svg viewBox="-12 -8 168 128" aria-hidden="true" focusable="false"><g fill="#B9AEDA" opacity=".16">' + ring(9, 8) + '</g><g fill="#FFFFFF" opacity=".55">' + ring(6, 0) + '</g><g fill="#E0D8EF">' + ring(0, 5) + '</g><g fill="#FFFFFF">' + ring(0, 0) + "</g>" +
      '<g fill="none" stroke="#E4DDF1" stroke-width="4" stroke-linecap="round">' + c.slice(1, 4).map(function(q){ return '<path d="M' + (q[0] - q[2] * .5).toFixed(1) + " " + (q[1] + q[2] * .52).toFixed(1) + " q" + (q[2] * .5).toFixed(1) + " " + (q[2] * .3).toFixed(1) + " " + (q[2] * 1.02).toFixed(1) + ' 0"/>'; }).join("") + "</g></svg>";
  }
  /* the clouds and the line over them; the same clouds for the same screen every time, so one window can give way to the next under them */
  function cloudsHTML(msg){
    var vw = W.innerWidth, vh = W.innerHeight, cols = vw > vh ? 4 : 3, rows = vw > vh ? 3 : 4, size = Math.max(vw / cols, vh / rows) * 2.05, far = Math.max(vw, vh) * .9, html = "", n = 0;
    for (var r = 0; r < rows; r++) for (var q = 0; q < cols; q++, n++) {
      var jx = ((n * 37) % 11 - 5) / 60, jy = ((n * 53) % 9 - 4) / 60, x = (q + .5) / cols + jx, y = (r + .5) / rows + jy;
      var dx = x - .5, dy = (y - .5) * .8, len = Math.sqrt(dx * dx + dy * dy);
      if (len < .12) { var a = n * 2.4; dx = Math.cos(a); dy = Math.sin(a) + .4; len = Math.sqrt(dx * dx + dy * dy); }
      html += '<span class="tpv-cloud" style="--x:' + (x * 100).toFixed(1) + "%;--y:" + (y * 100).toFixed(1) + "%;--s:" + Math.round(size * (.86 + ((n * 29) % 7) / 22)) + "px;--dx:" + Math.round(dx / len * far) + "px;--dy:" + Math.round(dy / len * far) +
        "px;--r:" + (((n * 17) % 9) - 4) * 3 + "deg;--d:" + ((n * 7) % cols * 45 + (n % 3) * 35) + "ms;--d2:" + ((n * 5) % 4) * 45 + 'ms">' + cloudSvg(n) + "</span>";
    }
    return '<i class="tpv-clfill"></i>' + html + '<div class="tpv-clmsg">' + msg + "</div>";
  }
  /* the line: "Off to <name>'s place" (or "Heading home") under that rank, as the boards draw it; a random trip rolls a die
     first ("Off to someone random…"), and the next window opens with the name the server picked */
  var DIE_SVG = '<svg viewBox="0 0 72 72" width="72" height="72" aria-hidden="true" focusable="false"><g transform="rotate(-12 36 36)"><rect x="13" y="17" width="46" height="46" rx="12" fill="#3B2E3A"/>' +
    '<rect x="13" y="12" width="46" height="46" rx="12" fill="#FFE9A3" stroke="#3B2E3A" stroke-width="3.5"/><g fill="#3B2E3A"><circle cx="25" cy="24" r="4"/><circle cx="47" cy="24" r="4"/><circle cx="36" cy="35" r="4"/><circle cx="25" cy="46" r="4"/><circle cx="47" cy="46" r="4"/></g></g></svg>';
  function tripMsg(line, rk){
    var R = W.shRanks, em = "";
    if (rk === "die") em = DIE_SVG;
    else try { if (R && rk) em = rk.journey > 0 && R.artOf ? R.artOf(rk.journey, rk.tier, 72, { level: rk.level }) : R.art(rk.tier, 72, { level: rk.level }); } catch (e) { em = ""; }
    return (em ? '<span class="tpv-clhp">' + em + "</span>" : "") + "<b>" + esc(line) + "</b>";
  }
  /* the clouds roll in over the page or the place you're leaving (a first visit keeps its window hidden until they cover
     it, is-trip, and shows it behind them at 800 ms) */
  function tripIn(dlg, line, rk){
    var c = D.createElement("div"); c.className = "tpv-clouds"; c.setAttribute("aria-hidden", "true");
    c.innerHTML = cloudsHTML(tripMsg(line, rk));
    dlg.appendChild(c); void c.offsetWidth; c.classList.add("in");
    dlg._tripAt = Date.now();
    setTimeout(function(){ dlg.classList.remove("is-trip"); }, 800);
  }
  /* the next window of a tour starts under the clouds the last one rolled in (the same line, the same start time) */
  function tripCovered(dlg, cov){
    var c = D.createElement("div"); c.className = "tpv-clouds is-covered"; c.setAttribute("aria-hidden", "true");
    c.innerHTML = cloudsHTML(cov.msg);
    if (cov.fresh) $(".tpv-clmsg", c).classList.add("is-new");
    dlg.appendChild(c); dlg._tripAt = cov.at;
  }
  /* once the place is drawn, and not before 1.4 s (the design page's timing), the clouds scatter */
  function tripOut(dlg, quiet){
    var c = $(".tpv-clouds", dlg); if (!c) return;
    setTimeout(function(){
      if (!c.isConnected) return;
      dlg.classList.remove("is-trip"); c.classList.remove("in", "is-covered"); c.classList.add("out");
      if (!quiet) setTimeout(function(){ if (V && V.dlg === dlg && V.o) burstAt("home", V.o); }, 550);
      setTimeout(function(){ tripGone(dlg); }, 950);
    }, Math.max(0, 1400 - (Date.now() - (dlg._tripAt || 0))));
  }
  function tripGone(dlg){ var c = $(".tpv-clouds", dlg); if (c && c.parentNode) c.parentNode.removeChild(c); dlg.classList.remove("is-trip"); }
  /* ---------- the tour (Sam, 2026-11-13: "build the random visit and next/back", from round 3's design page): a visit
     opened from a board carries it (nav: { at, list: [{ name, rank }], load(i) }, from widget/dash.js, names and ranks
     only). The arrows go to the next or the last person on it and "Back to mine" goes home: the clouds roll in over this
     place, and once they cover the screen and the next place is here, this window gives way to the next one under the
     same clouds, which then scatter over it. A place that can't be read leaves you where you are with one plain line.
     With reduced motion there are no clouds.
     A random trip (Sam, 2026-11-13: "i want random to be for the whole class") also has more(), which asks the server for
     someone else and resolves to their place in the list: the list is the trip so far, Previous goes back through it (not
     past the first), and Next past the last rolls the die again.
     nav.what names the list in the line under the place ("Place 2 of 5 studying now"; "on the board" without it). ---------- */
  var HOME_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="M3 9.5L10 3.5l7 6M5 8.5V16.5h10V8.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var NAV_SVG = { prev: '<svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true" focusable="false"><path d="M12.5 4.5L7 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    next: '<svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true" focusable="false"><path d="M7.5 4.5L13 10l-5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' };
  function navStep(nav, d){ var n = nav.list.length; return (nav.at + d + n) % n; }
  function navPrev(nav){ return nav.more ? nav.at - 1 : navStep(nav, -1); }   /* -1: the first place of a random trip */
  function navNext(nav){ return nav.more ? (nav.at + 1 < nav.list.length ? nav.at + 1 : "more") : navStep(nav, 1); }
  function navAt(nav, i){ var n = {}; Object.keys(nav).forEach(function(k){ n[k] = nav[k]; }); n.at = i; return n; }
  function hop(to, focus){
    if (!V || !V.nav || V.hopping || $(".tpv-clouds", V.dlg)) return;
    var v = V, dlg = v.dlg, nav = v.nav, home = to === "home", more = to === "more" && typeof nav.more === "function", e = home || more ? null : nav.list[to], t0 = Date.now();
    if (!home && !more && (!e || to === nav.at)) return;
    v.hopping = true;
    if (!reduced) tripIn(dlg, home ? "Heading home" : more ? "Off to someone random…" : "Off to " + e.name + "’s place", home ? rankOf(mine()) : more ? "die" : e.rank);
    /* a random trip: the server picks while the die shows; the next window then opens under the clouds with that
       person's name popping in (fresh), and they part a moment later than a board tour's, so the name is read first */
    var load = home ? Promise.resolve(true) : !more ? nav.load(to) : nav.more().then(function(i){ to = i; e = nav.list[i]; if (!e) throw new Error("place"); return nav.load(i); });
    Promise.all([load, new Promise(function(res){ setTimeout(res, reduced ? 0 : more ? 1150 : 850); })]).then(function(a){
      if (V !== v) return;
      if (!a[0]) throw new Error("place");
      var m = $(".tpv-clmsg", dlg), onClose = v.onClose,
        cov = !m ? null : more ? { at: t0 + 750, msg: tripMsg("Off to " + e.name + "’s place", e.rank), fresh: true } : { at: t0, msg: m.innerHTML };
      v.onClose = null; v.back = null; shut();
      open(home ? { covered: cov, back: null, onClose: onClose ? function(){ onClose("home"); } : null }
        : { place: a[0], nav: navAt(nav, to), covered: cov, back: null, onClose: onClose, focus: focus });
    }).then(null, function(){
      if (V !== v) return;
      v.hopping = false; tripOut(dlg, true);
      var w = $(".tpv-wait", dlg); w.hidden = false; w.textContent = "That place couldn’t be opened just now.";
      clearTimeout(v.navT); v.navT = setTimeout(function(){ if (V === v) w.hidden = true; }, 4000);
    });
  }
  function navHTML(nav){
    if (!nav || (!nav.more && nav.list.length < 2)) return "";
    var p = navPrev(nav), n = navNext(nav);
    return (p >= 0 ? '<button type="button" class="tpv-vnav prev" data-tp="visit-prev" aria-label="' + esc("Previous place: " + nav.list[p].name) + '">' + NAV_SVG.prev + "</button>" : "") +
      '<button type="button" class="tpv-vnav next" data-tp="visit-next" aria-label="' + esc(n === "more" ? "Visit someone else at random" : "Next place: " + nav.list[n].name) + '">' + NAV_SVG.next + "</button>";
  }
  function open(o){
    o = o || {};
    if (V) return;
    css();
    var dlg = D.createElement("dialog");
    var nav = o.place && o.nav && o.nav.list && o.nav.list.length && typeof o.nav.load === "function" ? o.nav : null;
    dlg.className = "tpv" + (o.place ? " is-visit" + (reduced || o.covered ? "" : " is-trip") : " is-home"); dlg.setAttribute("aria-labelledby", "tpvT");
    dlg.innerHTML = '<div class="tpv-in"><header class="tpv-top"><div class="tpv-title">' + '<p class="tpv-kick" aria-hidden="true">' + (o.place ? "Welcome to" : "Welcome home") + '</p><h2 id="tpvT">Timmy’s place</h2><p class="tpv-sub"></p></div>' +
      '<div class="tpv-acts"><span class="tpv-seg" role="group" aria-label="What to do here" hidden><button type="button" data-tp="play" aria-pressed="true">' + ICON.visit + '<span>Visit</span></button><button type="button" data-tp="customize" aria-pressed="false">' + ICON.brush + "<span>Customize</span></button></span>" +
      (nav ? '<button type="button" class="tpv-home" data-tp="visit-home" aria-label="Back to mine">' + HOME_SVG + "<span>Back to mine</span></button>" : "") +
      '<button type="button" class="tpv-x" data-tp="close" aria-label="Close Timmy’s place">' + X_SVG + "</button></div></header>" +
      '<div class="tpv-body"><div class="tpv-stagewrap"><div class="tpv-frame"><div class="tpv-stage"></div>' +
      '<button type="button" class="tpv-chip tpv-zoom" data-tp="zoom" aria-pressed="true" hidden>' + ICON.zoom + "<span>Close-up</span></button></div>" + navHTML(nav) + '<p class="tpv-wait" role="status">Opening the door…</p></div><div class="tpv-side"></div></div><div class="tpv-over" hidden></div></div>';
    D.body.appendChild(dlg);
    V = { dlg: dlg, m: o.place ? theirs(o.place) : mine(), mode: "play", pick: "home", cat: "", spot: "", ask: /^(home|scene|timmy|left|front|corner|side|right)$/.test(o.pick || "") ? o.pick : "", wide: false, at: "door", pos: null, dir: 1, busy: false, next: null, raf: 0, camRaf: 0, cam: null, bub: null,
      lastTap: 0, wander: 0, visible: true, back: o.back !== undefined ? o.back : D.activeElement, onClose: o.onClose || null, nav: nav };
    dlg.addEventListener("close", function(){ if (V && V.dlg === dlg) shut(); });   /* only this window: on a tour the next one may be open already */
    dlg.addEventListener("cancel", function(e){ if (!$(".tpv-over", dlg).hidden) { e.preventDefault(); overClose(); } });
    dlg.addEventListener("click", function(e){ if (e.target === dlg) close(); });
    $('[data-tp="close"]', dlg).addEventListener("click", close);
    $('[data-tp="play"]', dlg).addEventListener("click", function(){ setMode("play"); });
    $('[data-tp="customize"]', dlg).addEventListener("click", function(){ setMode("customize"); });
    $('[data-tp="zoom"]', dlg).addEventListener("click", function(){ V.wide = !V.wide; stageFocus(); });
    if (nav) {
      $('[data-tp="visit-home"]', dlg).addEventListener("click", function(){ hop("home"); });
      ["prev", "next"].forEach(function(k){ var b = $('[data-tp="visit-' + k + '"]', dlg); if (b) b.addEventListener("click", function(){ hop(k === "prev" ? navPrev(nav) : navNext(nav), k); }); });
    }
    try { dlg.showModal(); } catch (e) { dlg.setAttribute("open", ""); }
    D.documentElement.classList.add("tpv-open");
    if (o.focus) { var fb = $('[data-tp="visit-' + o.focus + '"]', dlg) || $('[data-tp="visit-next"]', dlg); if (fb) try { fb.focus(); } catch (e) {} }   /* pressing Next again goes on (back at a random trip's first place, Previous is gone: Next) */
    if (o.covered && !reduced) tripCovered(dlg, o.covered);
    else if (o.place && !reduced) tripIn(dlg, "Off to " + V.m.name + "’s place", rankOf(V.m));
    track(V.m.visiting ? "place:visit" : "place:open");   /* a visit is counted, never whose (visiting: widget/dash.js) */
    var first = V.m.visiting ? Promise.resolve() : readShop();
    first.then(function(){ if (V && !V.m.visiting) V.m = mine(); return ready(V && V.m); }).then(function(){
      if (!V) return;
      $(".tpv-wait", dlg).hidden = true;
      /* straight into Customize (the shop's "Put it on", coming back from the shop): drawn once, already in it */
      if (o.customize && canChange()) { V.mode = "customize"; czStart(); build({ now: true }); czLoad(); }
      else {
        build({ hello: !o.collections && !o.pennants });
        if (canChange()) czWarm();
        if (o.collections && !V.m.visiting && S.game) openCollections({ only: true });
        else if (o.pennants && !V.m.visiting) openPennants({ only: true });
      }
      tripOut(dlg);
    }, function(){ if (V) { tripGone(dlg); var w = $(".tpv-wait", dlg); w.hidden = false; w.textContent = "Timmy’s place couldn’t be opened just now. Try again in a moment."; } });
    return api;
  }
  function close(){ if (V) { try { V.dlg.close(); } catch (e) { shut(); } } }
  function shut(){
    if (!V) return;
    var v = V; V = null;
    cancelAnimationFrame(v.raf); cancelAnimationFrame(v.camRaf); clearInterval(v.wander); clearTimeout(v.sayT); clearTimeout(v.waveT); clearTimeout(v.mt);
    if (v.panes) Object.keys(v.panes).forEach(function(k){ if (v.panes[k].io) v.panes[k].io.disconnect(); });
    if (W.shBowl && W.shBowl.showing()) W.shBowl.close();
    if (v.mode === "customize") czSeen();
    if (v.dlg.parentNode) v.dlg.parentNode.removeChild(v.dlg);
    D.documentElement.classList.remove("tpv-open");
    /* the cards on the page behind (and the still kept for the dashboard) are drawn again once, now, not at every pick */
    if (v.dirty) repaintCards();
    try { if (v.back && v.back.isConnected && v.back.focus) v.back.focus(); } catch (e) {}
    clearTimeout(v.navT);
    if (v.onClose) v.onClose(v.nav ? v.nav.at : undefined);   /* a tour says which place it ended at, for the focus */
  }
  /* The stage keeps moving all the time, in Visit and in Customize, while the list beside it scrolls too (Sam,
     2026-11-22: "I also hate that animations pause"). Until then it held still while anything in the window scrolled
     and rested 5 s after a change in Customize, and each of those restyled every shape on the stage (:host(.is-rest) *),
     which cost more than the motion it saved. */
  /* Customize opens at once: the panel is drawn from what's already here, and a piece whose set's drawing is still on its
     way shows its frame and name until it comes (czLoad). Until 2026-11-25 it waited for every owned set's file and the
     shop's frames first ("Getting Timmy's things out…": about a second on a slowed phone) */
  function setMode(mode){
    if (!V || (mode === "customize" && !canChange()) || V.mode === mode) return;
    var was = V.mode;
    V.mode = mode;
    if (was === "customize") czSeen();
    if (mode === "customize") czStart();
    /* the panel now, and the stage (its tap areas on or off) once that is on the screen */
    chrome(); side();
    czAfter({ stage: true });
    if (mode === "customize") czLoad();
  }

  /* the camera: in Customize the view moves in on what's being changed (the home, a yard spot, Timmy), and back out for
     the scene, for Visit and when Close-up is off. One viewBox, eased, shared by the picture and its tap areas */
  function crop(pts, pad){
    var xs = [], ys = [];
    pts.forEach(function(p){ var q = TP.project(p[0], p[1], p[2]); xs.push(q[0]); ys.push(q[1]); });
    var x0 = Math.min.apply(null, xs) - pad, y0 = Math.min.apply(null, ys) - pad, x1 = Math.max.apply(null, xs) + pad, y1 = Math.max.apply(null, ys) + pad;
    return [Math.round(x0), Math.round(y0), Math.round(x1 - x0), Math.round(y1 - y0)];
  }
  function cube(x0, y0, x1, y1, z){ return [[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0], [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]; }
  function camFor(o){
    var B = TP.VIEWBOX, c, frac;
    if (V.mode !== "customize" || V.wide || V.pick === "scene" || !V.layout) return B.slice();
    if (V.pick === "home") { c = crop(cube(1.2, 1.6, 10, 10.6, 11.6), 6); frac = .74; }
    else if (V.pick === "timmy") { var sp = V.layout.spots[V.at] || V.layout.spots.door, q = TP.project(sp[0], sp[1], sp[2] || 0); c = [q[0] - 22, q[1] - 62, 44, 70]; frac = .46; }
    else { var it = byK(TP.YARD, o.yard[V.pick] || ""), s = TP.SLOT_AT[V.pick]; c = crop(cube(s.x - .6, s.y - .6, s.x + TP.S + .6, s.y + (it && it.wide ? 7.5 : TP.S) + .6, 3.4), 8); frac = .58; }
    var w = Math.min(B[2], Math.max(c[2] * 1.2, c[3] * 1.2 * B[2] / B[3], B[2] * frac)), h = w * B[3] / B[2];
    return [Math.max(B[0], Math.min(B[0] + B[2] - w, c[0] + c[2] / 2 - w / 2)), Math.max(B[1], Math.min(B[1] + B[3] - h, c[1] + c[3] / 2 - h / 2)), w, h];
  }
  function camTo(svgs, to, now){
    cancelAnimationFrame(V.camRaf); V.camGoal = to;
    var from = V.cam || TP.VIEWBOX.slice(), set = function(v){ if (!V) return; V.cam = v; svgs.forEach(function(n){ n.setAttribute("viewBox", v.map(function(x){ return x.toFixed(2); }).join(" ")); }); bubbleAt(); };
    if (now || from.join() === to.join()) { set(to.slice()); return; }
    set(from); var t0 = performance.now();
    var step = function(t){ if (!V) return; var u = Math.min(1, (t - t0) / 560), e = 1 - Math.pow(1 - u, 3); set(from.map(function(a, i){ return a + (to[i] - a) * e; })); if (u < 1) V.camRaf = requestAnimationFrame(step); };
    V.camRaf = requestAnimationFrame(step);
  }

  /* draw the stage and the panel beside it */
  function build(opt){
    if (!V || !TP) return;
    stage(opt);
    side(V.o);
  }
  /* the stage: the scene inline, in a shadow root so the kit's CSS stays with it. In Customize it carries a tap area for
     each yard spot, the house and Timmy (on top, following him), and the empty spots are dashed, whatever is being
     changed: picking another spot or tab moves the camera and the highlight (czFocus) and never draws the scene again */
  function stage(opt){
    if (!V || !TP) return;
    opt = opt || {};
    var dlg = V.dlg, host = $(".tpv-stage", dlg), m = V.m, custom = V.mode === "customize" && canChange();
    if (!custom) V.mode = "play";
    if (!host.shadowRoot) host.attachShadow({ mode: "open" });
    var sr = host.shadowRoot, still = isStill(), o = optsOf(m, { marks: custom }), L = TP.layout(o), vb = TP.VIEWBOX;
    cancelAnimationFrame(V.raf); V.busy = false; V.next = null; V.bub = null;
    if (!L.spots[V.at]) V.at = "door";
    var H = HL(); if (H.stay) V.at = "door";
    var g = timmyG(m); if (g) o.timmy = { g: g, at: V.at };
    var r = TP.render(o), home = byK(TP.HOMES, o.home), sc = byK(TP.SCENES, o.scene);
    var hits = !custom ? "" : '<svg class="tp-hit" viewBox="' + vb.join(" ") + '" aria-label="Spots you can change">' +
      Object.keys(r.slots).map(function(k){ var it = o.yard[k], name = byK(TP.SLOTS, k).n;
        return '<path class="tp-hitarea' + (V.pick === k ? " on" : "") + '" data-pick="' + k + '" d="' + r.slots[k] + '" tabindex="0" role="button" aria-label="' + esc(name + ": " + (it ? byK(TP.YARD, it).n : "empty") + ". Change it") + '"/>'; }).join("") +
      '<path class="tp-hitarea tp-hithome' + (V.pick === "home" ? " on" : "") + '" data-pick="home" d="' + r.homeHit + '" tabindex="0" role="button" aria-label="' + esc(home.n + ". Change it") + '"/>' +
      (g ? '<rect class="tp-hitarea tp-hittimmy' + (V.pick === "timmy" ? " on" : "") + '" data-pick="timmy" width="34" height="48" rx="10" tabindex="0" role="button" aria-label="' + esc(czTimmyName() + ". Change his outfit") + '"/>' : "") + "</svg>";
    host.classList.toggle("is-night", !!(o.night || sc.alwaysNight));
    sr.innerHTML = "<style>" + TP.CSS + "\n" + STAGE_CSS + "</style>" + '<div class="tp-box' + (still ? " tp-still" : "") + '">' +
      r.svg.replace(' aria-hidden="true" focusable="false"', ' role="group" aria-label="' + esc(sceneAlt(m)) + '"') + hits + '<div class="tp-bubble" role="status" aria-live="polite"></div></div>';
    V.sr = sr; V.layout = L; V.o = o; V.depth = $(".tp-depth", sr); V.tg = $(".tp-timmy", sr); V.tw = V.tg && V.tg.parentNode; V.face = V.tg && $(".tp-tface", V.tg); V.th = $(".tp-hittimmy", sr);
    V.pos = L.spots[V.at].slice(); setTimmy(V.pos, 0, 1, 1);
    camTo($$("svg.tp-scene, svg.tp-hit", sr), camFor(o), still || opt.hello || opt.now);
    if (V.tg) {
      V.tg.setAttribute("role", "button"); V.tg.setAttribute("tabindex", "0"); V.tg.setAttribute("data-tp", "timmy");
      V.tg.setAttribute("aria-label", m.visiting ? "Timmy. Tap him and he waves" : "Timmy, " + H.n.toLowerCase() + ", " + hpOf(m) + " HP. Tap him and he waves");
      if (H.idle) V.tg.classList.add("hl-" + H.idle);
      V.tg.addEventListener("click", function(e){ e.stopPropagation(); tapTimmy(); }); keyed(V.tg, tapTimmy);
    }
    $$(".tp-egg", sr).forEach(function(n){
      var k = n.dataset.egg, e = TP.EGGS[k] || TP.EGGS.home;
      if (custom) return;                      // in Customize a tap picks a spot; the eggs are for Visit
      n.setAttribute("role", "button"); n.setAttribute("tabindex", "0"); n.setAttribute("data-tp", "egg"); n.setAttribute("aria-label", e.n + ": " + e.does);
      n.addEventListener("click", function(ev){ ev.stopPropagation(); playEgg(n); });
      keyed(n, function(){ playEgg(n); });
    });
    $$(".tp-hitarea", sr).forEach(function(p){
      var go = function(){ czGo(p.dataset.pick); };
      p.addEventListener("click", function(e){ e.stopPropagation(); go(); }); keyed(p, go);
    });
    /* the top bar and the panel */
    $(".tpv-sub", dlg).textContent = cardName(home.n) + " · " + lowerFirst(sc.n);
    /* a top-ten visit: the number badge after the name (gold, silver and bronze for the first three), read out as words */
    $("#tpvT", dlg).innerHTML = m.visiting && m.name ? esc(m.name + "’s place") + (m.top ? ' <span class="tpv-num t' + (m.top <= 3 ? m.top : "x") + '" title="Number ' + m.top + ' on the leaderboard">' +
      '<span aria-hidden="true"><i>#</i>' + m.top + '</span><span class="tpv-sr">, number ' + m.top + " on the leaderboard</span></span>" : "") : "Timmy’s place";
    chrome(true);
    if (opt.burst && !still) burstAt(opt.burst, o);
    if (opt.burst && opt.burst !== "home" && L.spots[opt.burst]) setTimeout(function(){ if (V) goTo(opt.burst); }, still ? 0 : 450);
    if (opt.say) say(opt.say);
    else if (opt.hello && !custom) say(m.visiting ? "Hi! Welcome. Have a look around." : hpLine(H.hello[0]));
    wanderOn();
  }

  /* ---------- Timmy on the stage: the bubble, the hops, the wave, the flip, the wandering (the reference is the design
     page's stage, tools/preview/design/design.js) ---------- */
  function say(text){
    var b = V && V.sr && $(".tp-bubble", V.sr); if (!b || !text) return;
    b.textContent = text; b.classList.toggle("small", b.parentNode.clientWidth < 440); b.classList.toggle("tiny", b.parentNode.clientWidth < 260); V.bub = { el: b, w: b.offsetWidth, h: b.offsetHeight }; bubbleAt();
    b.classList.add("on"); clearTimeout(V.sayT); V.sayT = setTimeout(function(){ b.classList.remove("on"); if (V) V.bub = null; }, Math.max(3200, Math.min(7000, text.length * 62)));
  }
  /* the bubble sits over Timmy's head (under him when there's no room above and more below), kept inside the picture, its
     tail on him. On a small stage (a phone at the largest text) it can be taller than either side: then it stays in the
     picture over him rather than run off its edge (BUG-185) */
  function bubbleAt(){
    var u = V && V.bub; if (!u || !V.pos) return;
    var box = u.el.parentNode, Wd = box.clientWidth, Ht = box.clientHeight, vb = V.cam || TP.VIEWBOX, q = TP.project(V.pos[0], V.pos[1], V.pos[2] || 0);
    var x = (q[0] - vb[0]) / vb[2] * Wd, head = (q[1] - ((V.m.eq || {}).outfit ? 60 : 50) - vb[1]) / vb[3] * Ht, feet = (q[1] + 4 - vb[1]) / vb[3] * Ht;
    var left = Math.max(6, Math.min(Wd - u.w - 6, x - u.w / 2)), below = head - u.h - 11 < 4 && Ht - feet > head, top = Math.max(4, Math.min(Ht - u.h - 4, below ? feet + 11 : head - u.h - 11));
    u.el.style.left = left.toFixed(1) + "px"; u.el.style.top = top.toFixed(1) + "px"; u.el.style.setProperty("--tail", Math.max(16, Math.min(u.w - 16, x - left)).toFixed(1) + "px"); u.el.classList.toggle("below", below);
  }
  function rankName(m){
    var p = m.profile, R = W.shRanks, r = rankOf(m);
    try { if (p && R && R.nameOf && p.journey > 0) return R.nameOf(p); if (R && R.rankName) return R.rankName(r.tier, r.level); } catch (e) {}
    return ["Stone", "Antique", "Bronze", "Silver", "Gold", "Diamond", "Dark Matter"][r.tier] + " " + ["I", "II", "III"][r.level - 1];
  }
  function rankLine(){
    var r = rankOf(V.m), who = V.m.visiting ? "Their rank, " : "Your rank, ";
    if (r.journey === 1) return who + rankName(V.m) + ". The handpiece is finished, and the ModuPro is on the pedestal now.";
    if (r.journey === 2) return who + rankName(V.m) + ". The handpiece and the ModuPro are finished, and the loupes are on me.";
    return who + rankName(V.m) + (r.level < 3 ? ". One more step at the next level." : r.tier < 6 ? ". The next rank changes what it's made of." : ". Made of Dark Matter, and it glows.");
  }
  function masteryLine(){
    var fl = flairOf(V.m), n = [0, 0, 0, 0, 0]; fl.forEach(function(x){ n[x.lvl]++; });
    var parts = [[4, "Crown"], [3, "Gold"], [2, "Silver"], [1, "Bronze"]].filter(function(q){ return n[q[0]]; }).map(function(q){ return n[q[0]] + " " + q[1]; });
    return fl.length + (fl.length === 1 ? " hub" : " hubs") + " mastered: " + (parts.length > 1 ? parts.slice(0, -1).join(", ") + " and " + parts[parts.length - 1] : parts[0]) + ".";
  }
  /* the bowling lane plays one of the bowling egg's eight clips inside the view (widget/bowling.js, fetched on the first
     tap); with the eggs off or in Focus mode it keeps its own small surprise (the mint and "Strike! Well, close.") */
  function eggsOff(){ return ls("sh_pref_eggs") === "off" || ls("sh_pref_focus") === "on"; }
  function playLane(fallback){
    script(BASE + "bowling.js").then(function(){
      var B = W.shBowl, host = V && $(".tpv-stagewrap", V.dlg);
      if (!B || !host) { if (V) say(fallback); return; }
      B.play(B.random(), { host: host, say: say }).then(function(shown){ if (!shown && V) say(fallback); });
    }, function(){ if (V) say(fallback); });
  }
  function playEgg(n){
    var k = n.dataset.egg, e = TP.EGGS[k] || {};
    n.classList.remove("tp-on"); void n.getBoundingClientRect(); n.classList.add("tp-on");
    clearTimeout(n._t); n._t = setTimeout(function(){ n.classList.remove("tp-on"); }, 2600);
    var H = HL(), line = k === "statue" ? rankLine() : k === "mastery" ? masteryLine() : e.say;
    if (H.stay && k !== "mastery" && k !== "statue") { V.rested = !V.rested; line = V.rested ? H.rest : line; }
    if (k === "lane" && !eggsOff()) playLane(line); else say(line);
    V.lastTap = Date.now();
    if (k === "mastery") { clearTimeout(V.mt); V.mt = setTimeout(function(){ if (V) openMastery(); }, isStill() ? 0 : 650); }
    if (k === "pennant") { clearTimeout(V.mt); V.mt = setTimeout(function(){ if (V) openPennants(); }, isStill() ? 0 : 650); }
    if (isStill()) return;
    var target = spotFor(n);
    if (H.stay) { lookAt(target); return; }
    if (target) goTo(target); else hopInPlace();
  }
  /* he turns to face a spot without leaving his own */
  function lookAt(spot){
    var sp = V.layout && V.layout.spots[spot]; if (!sp || !V.pos || V.busy) return;
    var a = TP.project(V.pos[0], V.pos[1], 0), b = TP.project(sp[0], sp[1], 0);
    if (Math.abs(b[0] - a[0]) > .5) { V.dir = b[0] < a[0] ? -1 : 1; setTimmy(V.pos, 0, 1, 1); }
  }
  /* where Timmy goes to see a thing: its yard spot, the door for the home and what's by it, else the nearest spot when
     it stands on the ground in the yard; things in the sky or far off, he hops where he is */
  function spotFor(n){
    var it = n.closest(".tp-item"), k = n.dataset.egg, sp = V.layout.spots;
    if (it && sp[it.dataset.slot]) return it.dataset.slot;
    if (k === "home" || k === "statue" || k === "brush" || k === "mastery" || k === "pennant") return sp.deck && Math.random() < .4 ? "deck" : "door";
    var b; try { b = n.getBBox(); } catch (x) { return null; }
    var q = TP.unproject(b.x + b.width / 2, b.y + b.height);
    if (!(q[0] > -2 && q[1] > -2 && q[0] < 16.5 && q[1] < 16.5)) return null;
    var best = null, bd = 1e9; Object.keys(sp).forEach(function(s){ var p = sp[s], d = (p[0] - q[0]) * (p[0] - q[0]) + (p[1] - q[1]) * (p[1] - q[1]); if (d < bd) { bd = d; best = s; } });
    return best;
  }
  function setTimmy(p, arc, kx, ky){
    if (!V || !V.tg) return;
    var q = TP.project(p[0], p[1], p[2] || 0);
    V.tg.setAttribute("transform", "translate(" + q[0].toFixed(1) + " " + (q[1] - arc).toFixed(1) + ")");
    V.face.setAttribute("transform", "scale(" + (V.dir * kx).toFixed(3) + " " + ky.toFixed(3) + ")");
    if (V.th) { V.th.setAttribute("x", (q[0] - 17).toFixed(1)); V.th.setAttribute("y", (q[1] - arc - 47).toFixed(1)); }
    /* drawn in the scene's depth order: in front of what's behind him, behind what's in front */
    var z = TP.timmyZ ? TP.timmyZ(V.layout, p) : p[0] + p[1] + .3, c = V.depth.firstChild;
    while (c && (c === V.tw || +c.getAttribute("data-z") <= z)) c = c.nextSibling;
    if (c !== V.tw.nextSibling) V.depth.insertBefore(V.tw, c);
    if (V.bub) { var keep = V.pos; V.pos = p; bubbleAt(); V.pos = keep; }
  }
  function lerp(a, b, t){ return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, (a[2] || 0) + ((b[2] || 0) - (a[2] || 0)) * t]; }
  function goTo(spot){
    if (!V || !V.layout || !V.layout.spots[spot]) return;
    if (HL().stay && spot !== "door") { lookAt(spot); return; }
    if (isStill()) { V.at = spot; V.pos = V.layout.spots[spot].slice(); setTimmy(V.pos, 0, 1, 1); return; }
    if (V.busy) { V.next = spot; return; }
    if (spot === V.at) { hopInPlace(); return; }
    var path = TP.route(V.o, V.at, spot); V.at = spot;
    hops(path);
  }
  function hops(path, plain){
    var list = [], H = HL(), stride = 1.15 * H.stride, soft = Math.min(1, H.hop + .25);
    for (var i = 1; i < path.length; i++){
      var a = path[i - 1], b = path[i], dz = (b[2] || 0) - (a[2] || 0), d = Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1]) + dz * dz * 1.4);
      var n = Math.max(1, Math.ceil(d / stride));
      for (var j = 0; j < n; j++) list.push([lerp(a, b, j / n), lerp(a, b, (j + 1) / n), Math.abs(dz) > .3]);
    }
    if (!list.length) return;
    V.busy = true;
    var hi = 0, t0 = performance.now(), AIR = 260 * H.pace, LAND = 90 * Math.max(1, H.pace * .8) + (H.hop < .5 ? 40 : 0), cheer = H.cheer && !plain;
    var start = function(h){ var p = TP.project(h[0][0], h[0][1], h[0][2]), q = TP.project(h[1][0], h[1][1], h[1][2]); if (Math.abs(q[0] - p[0]) > .5) V.dir = q[0] < p[0] ? -1 : 1; };
    start(list[0]);
    var v = V;
    var frame = function(now){
      if (V !== v || !V.tg) { v.busy = false; return; }
      var h = list[hi], t = now - t0;
      /* a hop; with no hop left in him (hop 0) it's a limp: he dips and leans into each short step */
      if (t < AIR) { var u = t / AIR, e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2, w = Math.sin(Math.PI * u);
        if (H.hop > 0) setTimmy(lerp(h[0], h[1], e), w * (h[2] ? 3 : 6) * H.hop, 1 - .04 * w * soft, 1 + .07 * w * soft);
        else setTimmy(lerp(h[0], h[1], e), 0, 1 + .05 * w, 1 - .07 * w); }
      else if (t < AIR + LAND) { var s = Math.sin(Math.PI * (t - AIR) / LAND); setTimmy(h[1], 0, 1 + .1 * s * soft, 1 - .13 * s * soft); }
      else {
        hi++; t0 = now;
        if (hi >= list.length) { V.busy = false; V.pos = h[1]; setTimmy(h[1], 0, 1, 1); if (V.next) { var nx = V.next; V.next = null; goTo(nx); } else if (cheer) hopInPlace(); return; }
        start(list[hi]);
      }
      V.raf = requestAnimationFrame(frame);
    };
    V.raf = requestAnimationFrame(frame);
  }
  function hopInPlace(){ if (isStill() || !V || V.busy || !V.pos || HL().hop <= 0) return; hops([V.pos, V.pos.slice(0, 2).concat([(V.pos[2] || 0) + .01]), V.pos], true); }
  /* Timmy waves hello when he's tapped (and now and then by himself); tap him again while he's waving and he flips */
  function wave(quiet){
    if (!V || !V.tg) return;
    var H = HL();
    if (quiet !== true) say(V.m.visiting ? "Hi! Thanks for stopping by." : hpLine(H.hello[(V.waveN = (V.waveN || 0) + 1) % H.hello.length]));
    if (isStill()) return;
    V.tg.style.setProperty("--wn", H.wave[0]); V.tg.style.setProperty("--wa", -H.wave[1] + "deg");
    V.tg.classList.remove("do-wave"); void V.tg.getBoundingClientRect(); V.tg.classList.add("do-wave"); V.waveAt = Date.now(); V.waveFor = H.wave[0] * 380 + 120;
    var tg = V.tg; clearTimeout(V.waveT); V.waveT = setTimeout(function(){ tg.classList.remove("do-wave"); }, V.waveFor);
  }
  /* a second tap while he waves: a flip when he's well; when he isn't, he says why not (and manages a small hop if he can) */
  function tapTimmy(){
    if (!V) return;
    V.lastTap = Date.now();
    var H = HL(), again = Date.now() - (V.waveAt || 0) < Math.max(1400, V.waveFor || 2400) && !isStill();
    if (!again) { wave(); return; }
    V.waveAt = 0; if (V.tg) V.tg.classList.remove("do-wave");
    if (H.flip) flip(); else { say(hpLine(H.tired)); hopInPlace(); }
  }
  function flip(quiet){
    if (!V) return;
    if (quiet !== true) say(TP.EGGS.timmy.say);
    if (isStill() || V.busy || !V.pos) return;
    var twice = HL().k === "sparkling", v = V;
    V.busy = true; var t0 = performance.now(), dur = twice ? 860 : 620, p = V.pos;
    var frame = function(now){
      if (V !== v || !V.tg) { v.busy = false; return; }
      var u = Math.min(1, (now - t0) / dur);
      setTimmy(p, Math.sin(Math.PI * u) * (twice ? 22 : 16), Math.cos(u * Math.PI * (twice ? 4 : 2)), 1);
      if (u < 1) V.raf = requestAnimationFrame(frame); else { setTimmy(p, 0, 1, 1); V.busy = false; }
    };
    V.raf = requestAnimationFrame(frame);
  }
  /* while it's on screen and nobody's tapping, he does something now and then: how often he wanders off, how far, and
     what he does instead all follow his health */
  function wanderOn(){
    if (!V || V.wander) return;
    var v = V;
    v.wander = setInterval(function(){
      if (V !== v || isStill() || V.mode !== "play" || V.busy || D.hidden || !$(".tpv-over", V.dlg).hidden || Date.now() - V.lastTap < 6000 || !V.layout) return;
      var H = HL(), sp = V.layout.spots;
      if (H.stay) return;
      if (Math.random() > H.roam) {
        if (H.idle === "bounce") { if (Math.random() < .4) flip(true); else if (Math.random() < .5) hopInPlace(); else wave(true); }
        else if (H.wave[0] >= 4 && Math.random() < .55) wave(true);
        return;
      }
      var ks = Object.keys(sp).filter(function(k){ return k !== V.at; });
      if (H.near) { var d = sp.door; ks = ks.filter(function(k){ var q = sp[k]; return k === "door" || k === "deck" || Math.sqrt((q[0] - d[0]) * (q[0] - d[0]) + (q[1] - d[1]) * (q[1] - d[1])) < 4.2; }); }
      if (ks.length) goTo(ks[Math.floor(Math.random() * ks.length)]);
    }, 5200);
  }
  /* a new piece lands with its rarity's burst */
  function burstAt(where, o){
    var it = where === "home" ? null : o.yard[where], x = it ? byK(TP.YARD, it) : byK(TP.HOMES, o.home), r = x && x.rarity || "Common", vb = V.camGoal || TP.VIEWBOX, q;
    if (where === "home") q = TP.project(5.5, 5.5, 4);
    else { var s = TP.SLOT_AT[where]; if (!s) return; q = TP.project(s.x + TP.S / 2, s.y + (x && x.wide ? 3.75 : TP.S / 2), 1); }
    var box = V.sr && $(".tp-box", V.sr); if (!box) return;
    box.insertAdjacentHTML("beforeend", '<div class="tp-burstpos" style="width:' + (26 * TP.VIEWBOX[2] / vb[2]).toFixed(1) + "%;left:" + ((q[0] - vb[0]) / vb[2] * 100).toFixed(2) + "%;top:" + ((q[1] - vb[1]) / vb[3] * 100).toFixed(2) + '%">' + TP.burst(r) + "</div>");
    var sr = V.sr; setTimeout(function(){ var b = $(".tp-burstpos", sr); if (b) b.remove(); }, 1700);
  }

  /* ---------- the medal board's big view: every hub's own mastery medal, at full size (widget/ranks.js draws them, the
     same medals that pop up when one is earned) ---------- */
  function openMastery(){
    var R = W.shRanks, list = flairOf(V.m).sort(function(a, b){ return b.lvl - a.lvl; }), n = [0, 0, 0, 0, 0]; list.forEach(function(x){ n[x.lvl]++; });
    var medal = function(x, px){ try { return R && R.medal ? R.medal(x.lvl, px, x.hub) : ""; } catch (e) { return ""; } };
    var name = function(h){ try { return R && R.hubName ? R.hubName(h) : h; } catch (e) { return h; } };
    var chips = [4, 3, 2, 1].filter(function(l){ return n[l]; }).map(function(l){ return '<span class="tpv-mchip"><b>' + n[l] + "</b> " + TP.MEDALS[l] + "</span>"; }).join("");
    overOpen('<div class="tpv-mhead"><h3 id="tpvO">' + (V.m.visiting ? "Hub mastery" : "Your hub mastery") + "</h3><p>" +
      (list.length ? list.length + (list.length === 1 ? " hub" : " hubs") + " mastered" : V.m.visiting ? "No hubs mastered yet" : "No hubs mastered yet: your first medal hangs here") + "</p></div>" +
      (chips ? '<p class="tpv-mchips">' + chips + "</p>" : "") +
      (list.length ? '<ul class="tpv-mgrid">' + list.map(function(x, i){ return '<li class="tpv-mcard lvl-' + x.lvl + '" style="--i:' + i + '">' + medal(x, 72) + "<b>" + esc(name(x.hub)) + '</b><span>' + TP.MEDALS[x.lvl] + "</span></li>"; }).join("") + "</ul>" : "") +
      '<p class="tpv-note">These are the medals each hub gives, the same ones that pop up when one is earned. The board by the house hangs the best twenty.</p>');
  }
  /* ---------- the weekly pennants (idea board #6, migration_v98): this week's, as far as it's got, and every one earned,
     newest first. 100 questions from Monday to Sunday (Central), in any hub, earn the week's; the newest flies from the
     lamp post. Asked of the server when it opens (shPet.week(true): at most every 30 minutes), and drawn again when
     its answer comes (sh:week). ---------- */
  function pennantsHTML(){
    var p = pennants(), w = p.w, K = p.K; if (!w || !K) return "";
    var d = K.design(w.week), got = w.done, left = Math.max(0, w.goal - w.n), pct = Math.round(Math.min(1, w.n / w.goal) * 100);
    var day = function(k, o){ var q = String(k).split("-"); return new Date(+q[0], +q[1] - 1, +q[2], 12).toLocaleDateString("en-US", o || { month: "short", day: "numeric", year: "numeric" }); };
    var now = '<div class="tpn-now' + (got ? " is-got" : "") + '">' + K.svg(w.week, 92, { dim: !got }) + '<div class="tpn-nowt"><p class="tpv-gk">This week, ' + esc(day(w.week, { month: "short", day: "numeric" })) + " to " + esc(day(w.ends, { month: "short", day: "numeric" })) + "</p>" +
      "<b>" + (got ? "Yours! It’s flying by the path." : w.n >= w.goal ? "A hundred! Your pennant is on its way." : esc(Math.min(w.n, 999) + " of " + w.goal + " questions")) + "</b>" +
      (got ? "" : '<div class="tpv-meter" aria-hidden="true"><i style="width:' + pct + '%"></i></div>') +
      "<span>" + (got ? esc((d ? d.name + "’s, with " + d.badge : "This week’s") + ".") : esc(left ? left + " more by Sunday night, in any hub" + (w.pays ? ", for this pennant and +" + w.pays.toLocaleString() + " XP and crowns." : ", for this pennant.") : "")) + "</span>" +
      (w.cls ? '<span class="tpn-class">' + w.cls.toLocaleString() + " in the class have theirs this week</span>" : "") + "</div></div>";
    var list = p.list.map(function(k, i){ var g = K.design(k); return '<li class="tpv-mcard tpn-card" style="--i:' + i + '">' + K.svg(k, 64) + "<b>" + esc(day(k, { month: "short", day: "numeric" })) + "</b><span>" + esc(g ? g.name + " #" + g.nth : "") + "</span></li>"; }).join("");
    return '<div class="tpv-mhead"><h3 id="tpvO">Your weekly pennants</h3><p>' + (p.list.length ? p.list.length + (p.list.length === 1 ? " pennant" : " pennants") + " earned" : "None yet: your first one flies by the path") + "</p></div>" + now +
      (list ? '<ul class="tpv-mgrid tpn-grid">' + list + "</ul>" : "") +
      '<p class="tpv-note">Answer 100 questions from Monday to Sunday, in any hub, and Timmy gets that week’s pennant. Each one is new: the felt and its badge are the month’s, the stars count which week of the month it is, and the sleeve is the school year’s color.</p>';
  }
  function openPennants(o){
    if (!V || V.m.visiting) return;
    o = o || {};
    track("place:pennants");
    pennants(true);
    overOpen(pennantsHTML(), "is-pennants", o.only ? "Close pennants" : "Back to the place");
    V.overOnly = !!o.only; V.penOpen = true;
  }
  D.addEventListener("sh:week", function(){
    var ov = V && V.penOpen && $(".tpv-over", V.dlg), box = ov && !ov.hidden && $(".tpv-overin.is-pennants", ov); if (!box) return;
    var x = $(".tpv-ox", box); Array.prototype.slice.call(box.childNodes).forEach(function(n){ if (n !== x) n.remove(); });
    box.insertAdjacentHTML("beforeend", pennantsHTML());
  });
  function overOpen(html, cls, xLabel){
    var ov = $(".tpv-over", V.dlg);
    ov.innerHTML = '<div class="tpv-overin' + (cls ? " " + cls : "") + '" role="dialog" aria-modal="true" aria-labelledby="tpvO"><button type="button" class="tpv-x tpv-ox" data-tp="over-close" aria-label="' + esc(xLabel || "Back to the place") + '">' + X_SVG + "</button>" + html + "</div>";
    ov.hidden = false; V.overBack = D.activeElement && V.dlg.contains(D.activeElement) ? D.activeElement : null;
    var x = $(".tpv-ox", ov); x.addEventListener("click", overClose); x.focus();
    ov.onclick = function(e){ if (e.target === ov) overClose(); };
  }
  function overClose(){
    if (!V) return;
    if (V.collIO) { V.collIO.disconnect(); V.collIO = null; }
    V.penOpen = false;
    if (V.overOnly) { V.overOnly = false; close(); return; }   /* opened for Collections alone (the dashboard's button): closing it closes the place */
    var ov = $(".tpv-over", V.dlg); ov.hidden = true; ov.innerHTML = "";
    var b = V.overBack || $('[data-tp="close"]', V.dlg); try { b.focus(); } catch (e) {}
  }

  /* ---------- Collections (Sam, 2026-11-19: "a button where you can view your collections of items bought in the shop.
     holiday collections and other things. you can see your progress and all and completing a collection gives 1000 xp
     and 1000 crowns as a bonus"). Every season's set, every year-round collection and the rare costumes, each with what
     you own of it, over the place like the medal board. The pieces and their names come from the kit (sets.mjs's lists,
     TP.SETS, and its costumes); what you own is get_my_shop's; the server (migration_v75) says which bonuses are paid
     (get_my_collections) and pays a finished collection's (claim_collections_v2: 1,000 XP and 1,000 crowns, once). A
     collection's drawings are fetched only when its card comes near the screen (its set's file, as the customizer
     does). A collection whose every piece is a gift (Halloween 2026's) is finished for everyone and pays nothing. ---------- */
  var COLL_KINDS = [["boards", "Boards rewards", ""], ["season", "Holidays and seasons", "Each set is in the shop in its own season, and now and then on a throwback day."],
    ["collection", "Year-round collections", "In the shop’s daily and weekly picks all year."], ["costumes", "Rare costumes", ""]];
  function collPays(){ var G = W.shGame, n = G && G.prizes && G.prizes.collection; return S.collPays || n || 1000; }
  function collList(){
    var SETS = TP.SETS || {}, out = [], piece = function(it){ return { id: it.id, n: it.n, kind: it.kind, rarity: rarOf(it.rarity), price: it.price, group: it.group, how: it.how, goal: it.goal }; };
    (SETS.seasons || []).forEach(function(se){ out.push({ k: se.k, kind: "season", n: se.n, about: se.when, gift: !!se.gift, items: (se.items || []).map(piece) }); });
    (SETS.collections || []).forEach(function(co){ out.push({ k: co.k, groups: co.groups, kind: co.groups ? "boards" : "collection", n: co.n, about: co.note, items: (co.items || []).map(piece) }); });
    var cos = TP.OUTFITS.filter(function(x){ return x.costume && x.id; });
    if (cos.length) out.push({ k: "costumes", kind: "costumes", n: "Rare costumes", about: "Timmy wears one now and then. Spot him in it and it comes into your shop.",
      items: cos.map(function(x){ return { id: x.id, n: cardName(x.n), kind: "outfit", rarity: rarOf(x.rarity), price: x.price }; }) });
    out.forEach(function(c){ c.have = c.items.filter(function(it){ return !!S.own[it.id]; }).length; c.done = c.items.length > 0 && c.have >= c.items.length; });
    return out;
  }
  function collName(k){ var c = TP ? collList().filter(function(x){ return x.k === k; })[0] : null; return c ? c.n : ""; }
  function takeColl(d){
    if (!d || d.ok === false || !Array.isArray(d.collections)) return false;
    if (d.boards) S.boards = d.boards;
    S.coll = {}; d.collections.forEach(function(c){ if (c && c.k) S.coll[c.k] = c; });
    if (d.pays > 0) S.collPays = d.pays;
    return true;
  }
  /* which bonuses are paid, as the server says (nothing when it can't say: the view then shows progress only) */
  function readColl(){
    if (!S.sb || !S.visitor || !S.game) return Promise.resolve(null);
    return S.sb.rpc("get_my_collections", { p_visitor: S.visitor }).then(function(r){ if (r && !r.error) takeColl(r.data); return S.coll; }, function(){ return S.coll; });
  }
  /* pay every finished collection not paid yet. What it paid goes out as sh:prize (the hub's reward card and the day's
     XP, the dashboard's toast), the balance as sh:crowns, as for every prize. The shop asks after a collection's piece is
     bought (shShop: o.sb, o.visitor). Test browsers ask nothing (as widget/v3.js's prizes). */
  function claimColl(o){
    o = o || {};
    var sb = o.sb || S.sb, v = o.visitor || S.visitor, bot = false; try { bot = !!navigator.webdriver; } catch (e) {}
    if (!sb || !v || bot) return Promise.resolve(null);
    return sb.rpc("claim_collections_v2", { p_visitor: v }).then(function(r){
      var d = r && !r.error ? r.data : null;
      if (!d || typeof d !== "object" || d.ok === false) return null;
      takeColl(d);
      var G = W.shGame, xp = d.xp | 0;
      if (typeof d.crowns === "number") { if (G && G.setCrowns) G.setCrowns(d.crowns); else try { D.dispatchEvent(new CustomEvent("sh:crowns", { detail: { balance: d.crowns } })); } catch (e) {} }
      if (xp > 0) { var n = (d.won || []).length, text = G && G.prizeText ? G.prizeText("collection", xp, d) : (n > 1 ? n + " collections finished" : "Collection finished") + ": +" + num(xp) + " XP and " + num(xp) + " crowns";
        try { D.dispatchEvent(new CustomEvent("sh:prize", { detail: { src: "collection", xp: xp, text: text, res: d } })); } catch (e) {} }
      return d;
    }, function(){ return null; });
  }
  function collStatus(c){
    var sv = S.coll && S.coll[c.k], pay = num(collPays()), left = c.items.length - c.have;
    if (c.gift && c.done) return '<p class="tco-st is-gift">' + ICON.check + "<span>A gift from Timmy: everyone’s from the start, so it pays no bonus.</span></p>";
    if (c.done && sv && sv.paid) return '<p class="tco-st is-paid">' + ICON.check + "<span>Finished. Bonus earned: +" + pay + " XP and " + pay + " crowns</span></p>";
    if (c.done && sv && sv.done && sv.pays) return '<button type="button" class="tpv-btn tpv-gold tco-claim" data-tp="coll-claim" data-k="' + esc(c.k) + '">' + ICON.check + "<span>Claim +" + pay + " XP and " + pay + " crowns</span></button>";
    if (c.done) return '<p class="tco-st is-paid">' + ICON.check + "<span>Finished</span></p>";
    /* a season's dates as sets.mjs words them ("October", "The week of Easter"): only "The"/"After" go lowercase mid-sentence */
    var when = String(c.about || "").replace(/^(The|After) /, function(w){ return w.toLowerCase(); });
    var where = c.groups ? "Every piece you earn stays yours." : c.kind === "season" ? (S.seasons.indexOf(c.k) >= 0 ? "On sale now: " : "Back in the shop: ") + when + "." : c.kind === "collection" ? "Turns up in the daily and weekly picks." : "Spot Timmy in one, then it’s in your shop.";
    /* a piece added to a collection after its bonus was paid: it's unfinished again, and the bonus stays paid */
    return '<p class="tco-st"><b>' + left + " to go</b>" + (sv && sv.paid ? " (bonus already earned)" : S.coll ? " for +" + pay + " XP and " + pay + " crowns" : "") + '<span class="tco-where">' + esc(where) + "</span></p>";
  }
  function pieceCount(it){
    return S.own[it.id] ? "Yours" : Math.min(it.goal, (S.boards && S.boards[it.id]) | 0) + " of " + it.goal;
  }
  function boardsPieces(c){
    return c.groups.map(function(name, i){
      var items = c.items.filter(function(it){ return it.group === i; });
      var note = ["Each finished region needs 30 Boards answers on record.", "Finish the story to light every window.", "A strong unit has at least 80% of its questions right on your latest try."][i];
      return '<details class="tco-group"><summary>' + esc(name) + ' <span class="num">' + items.filter(function(it){ return S.own[it.id]; }).length + ' of ' + items.length + '</span></summary>' +
        '<p class="tco-gn">' + note + '</p><ul class="tco-pieces">' +
        items.map(function(it){
          return '<li class="tco-p r-' + it.rarity.toLowerCase() + (S.own[it.id] ? ' is-own' : '') + '" data-id="' + esc(it.id) + '">' +
            '<span class="tco-pic" aria-hidden="true"></span><span class="tco-pn">' + esc(it.n) + '</span><small>' + esc(it.how) + '</small><b class="num">' + pieceCount(it) + '</b></li>';
        }).join("") + '</ul></details>';
    }).join("");
  }
  function collCard(c, i){
    var sale = c.kind === "season" && S.seasons.indexOf(c.k) >= 0, pct = Math.round(c.have / c.items.length * 100), id = "tco-" + c.k;
    return '<section class="tco' + (c.done ? " is-done" : "") + '" data-k="' + esc(c.k) + '" aria-labelledby="' + esc(id) + '" style="--i:' + i + '">' +
      '<div class="tco-top"><span class="tco-cover" aria-hidden="true"></span><div class="tco-txt"><h5 id="' + esc(id) + '">' + esc(c.n) + (sale ? ' <span class="tco-chip">In the shop now</span>' : "") + "</h5>" +
        (c.groups ? '<a class="tco-about" href="' + esc(BASE + '../hubs/boards/') + '">' + esc(c.about) + '</a>' : c.kind === "season" ? "" : '<p class="tco-about">' + esc(c.about) + "</p>") +
        '<p class="tco-prog"><span class="tco-bar" aria-hidden="true"><i style="width:' + pct + '%"></i></span><span class="num">' + c.have + " of " + c.items.length + "</span></p></div></div>" +
      (c.groups ? boardsPieces(c) : '<ul class="tco-pieces" aria-label="' + esc(c.n) + '">' + c.items.map(function(it){ var own = !!S.own[it.id];
        return '<li class="tco-p r-' + it.rarity.toLowerCase() + (own ? " is-own" : "") + '" data-id="' + esc(it.id) + '" title="' + esc(cardName(it.n) + " · " + it.rarity + (own ? " · yours" : " · " + num(it.price) + " crowns")) + '">' +
          '<span class="tco-pic" aria-hidden="true"></span><span class="tco-pn">' + esc(cardName(it.n)) + "</span>" +
          '<span class="tpv-sr">' + (own ? ", yours" : ", not yet: " + esc(it.rarity) + ", " + num(it.price) + " crowns") + "</span></li>"; }).join("") + "</ul>") +
      '<div class="tco-foot" aria-live="polite">' + collStatus(c) + "</div></section>";
  }
  function collHead(list){
    var fin = list.filter(function(c){ return c.done; }).length, got = 0, all = 0, pay = num(collPays()), paid = S.coll ? list.filter(function(c){ var sv = S.coll[c.k]; return sv && sv.paid; }).length : 0;
    list.forEach(function(c){ got += c.have; all += c.items.length; });
    return '<p class="tco-sum"><span><b class="num">' + fin + "</b> of " + list.length + " finished</span><span><b class=\"num\">" + got + "</b> of " + all + " pieces</span>" +
      (paid ? '<span><b class="num">+' + num(paid * collPays()) + "</b> XP and crowns earned</span>" : "") + "</p>" +
      '<p class="tco-lede">Finish one for a bonus of <b>+' + pay + " XP and " + pay + " crowns</b>.</p>";
  }
  /* the seasons in the shop now first, then the calendar's order; the rest as the lists have them */
  function collHTML(){
    var list = collList(), sale = function(c){ return c.kind === "season" && S.seasons.indexOf(c.k) >= 0 ? 0 : 1; }, i = 0;
    V.collList = list;
    return '<div class="tpv-mhead"><h3 id="tpvO">Your collections</h3><p>Boards rewards, holiday sets, year-round collections and rare costumes</p></div>' +
      '<div class="tco-headin">' + collHead(list) + "</div>" +
      COLL_KINDS.map(function(g){
        var cs = list.filter(function(c){ return c.kind === g[0]; }).map(function(c, j){ return [c, j]; }).sort(function(a, b){ return sale(a[0]) - sale(b[0]) || a[1] - b[1]; }).map(function(x){ return x[0]; });
        if (!cs.length) return "";
        var fin = cs.filter(function(c){ return c.done; }).length;
        return '<h4 class="tco-gh">' + esc(g[1]) + ' <span class="num">' + fin + " of " + cs.length + "</span></h4>" + (g[2] ? '<p class="tco-gn">' + esc(g[2]) + "</p>" : "") +
          '<div class="tco-list">' + cs.map(function(c){ return collCard(c, i++); }).join("") + "</div>";
      }).join("");
  }
  /* a card's drawings: its set's file first (a costume is in the kit), then each piece on the set's own scene */
  function collArt(sec){
    if (!V || !sec || sec.__art) return; sec.__art = 1;
    var c = (V.collList || []).filter(function(x){ return x.k === sec.dataset.k; })[0]; if (!c) return;
    needPacks(c.items.map(function(it){ return it.id; })).then(function(){
      if (!V || !sec.isConnected) return;
      var first = function(kind){ return c.items.filter(function(it){ return it.kind === kind; })[0]; };
      var sc = first("scene"), scK = sc ? key("scene", sc.id) : "", home = first("home"), pic = function(it){
        var k = key(it.kind, it.id); if (!k) return "";
        return it.kind === "outfit" ? thumb("outfit", k) : it.kind === "scene" ? thumb("scene", k) : thumb(it.kind, k, { scene: scK || "hill" }); };
      $$(".tco-p", sec).forEach(function(li){ var it = c.items.filter(function(x){ return x.id === li.dataset.id; })[0], p = $(".tco-pic", li); if (it && p) p.innerHTML = pic(it); });
      var cv = $(".tco-cover", sec), mine = c.items.filter(function(it){ return S.own[it.id]; })[0];
      if (cv) cv.innerHTML = home ? pic(home) : pic(mine || c.items[0]);
      sec.classList.add("has-art");
    }, function(){});
  }
  function collWire(ov){
    var box = $(".tpv-overin", ov), secs = $$(".tco", ov);
    if (W.IntersectionObserver) {
      V.collIO = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { collArt(e.target); V && V.collIO && V.collIO.unobserve(e.target); } }); }, { root: box, rootMargin: "320px 0px" });
      secs.forEach(function(s){ V.collIO.observe(s); });
    } else secs.forEach(collArt);
    ov.addEventListener("click", function(e){ var b = e.target.closest && e.target.closest('[data-tp="coll-claim"]'); if (b) collClaim(b); });
  }
  /* the server's word on the bonuses: each card's foot and the summary are drawn again, nothing else moves */
  function collRefresh(){
    var ov = V && $(".tpv-over", V.dlg); if (!ov || ov.hidden || !V.collList) return;
    V.collList = collList();
    V.collList.forEach(function(c){
      if (c.groups) c.items.forEach(function(it){
        var n = $('.tco-group [data-id="' + it.id + '"] b', ov); if (n) n.textContent = pieceCount(it);
      });
      var f = $('.tco[data-k="' + c.k + '"] .tco-foot', ov); if (f && !f.contains(D.activeElement)) f.innerHTML = collStatus(c); });
    var h = $(".tco-headin", ov); if (h) h.innerHTML = collHead(V.collList);
  }
  function collClaim(btn){
    if (!V || V.claiming) return;
    var k = btn.dataset.k, sec = btn.closest(".tco"), lab = $("span", btn);
    V.claiming = true; btn.disabled = true; if (lab) lab.textContent = "Claiming…";
    claimColl().then(function(d){
      if (!V) return;
      V.claiming = false;
      var foot = sec && $(".tco-foot", sec);
      if (!d) { btn.disabled = false; if (lab) lab.textContent = "That didn’t go through. Try again"; return; }
      var c = collList().filter(function(x){ return x.k === k; })[0], won = (d.won || []).indexOf(k) >= 0, pay = num(collPays());
      if (foot && c) foot.innerHTML = won ? '<p class="tco-st is-paid is-new">' + ICON.check + "<span><b>" + esc(c.n) + " finished!</b> +" + pay + " XP and " + pay + " crowns</span></p>" : collStatus(c);
      if (won && sec && !isStill()) {
        sec.classList.remove("is-claimed"); void sec.offsetWidth; sec.classList.add("is-claimed");
        /* the Legendary burst a new piece lands with, its moves from the kit's stylesheet (in its own shadow root) */
        var bu = D.createElement("span"); bu.className = "tco-burst"; bu.setAttribute("aria-hidden", "true");
        if (TP.burst) { if (bu.attachShadow) bu.attachShadow({ mode: "open" }).innerHTML = "<style>" + TP.CSS + "</style>" + TP.burst("Legendary"); else bu.innerHTML = TP.burst("Legendary"); }
        sec.appendChild(bu); setTimeout(function(){ if (bu.parentNode) bu.parentNode.removeChild(bu); }, 1800);
      }
      var keep = foot && $(".tco-st", foot); try { if (keep) { keep.setAttribute("tabindex", "-1"); keep.focus({ preventScroll: true }); } } catch (e) {}
      collRefresh();   /* another collection finished at the same time is paid in the same call: its card says so */
    });
  }
  function openCollections(o){
    if (!V || V.m.visiting || !S.game || !TP) return;
    o = o || {};
    track("place:collections");
    overOpen(collHTML(), "is-coll", o.only ? "Close collections" : "Back to the place");
    V.overOnly = !!o.only;
    var ov = $(".tpv-over", V.dlg);
    collWire(ov);
    readColl().then(function(){ collRefresh(); });
  }
  function collCount(){ if (!TP || !S.game) return null; var l = collList(); return { done: l.filter(function(c){ return c.done; }).length, of: l.length }; }
  function collBtn(){
    var n = collCount(); if (!n) return "";
    return '<button type="button" class="tpv-btn tpv-big tpv-collb" data-tp="collections">' + ICON.album + '<span>Collections</span><span class="tpv-collc num" aria-hidden="true">' + n.done + "/" + n.of + '</span><span class="tpv-sr">, ' + n.done + " of " + n.of + " finished</span></button>";
  }

  /* ---------- saving: each change shows at once and goes to equip_item; the calls go one after another, in order ---------- */
  function isWide(id){ var k = key("yard", id), y = k && byK(TP.YARD, k); return !!(y && y.wide); }
  /* what equip_item does to the map, done here first so the change shows at once */
  function applied(eq, slot, id){
    var e = copy(eq), sl = slot;
    if (!id) { delete e[slot]; return e; }
    if (slot.indexOf("yard-") === 0) {
      if (isWide(id)) { sl = "yard-side"; delete e["yard-corner"]; }
      else if (slot === "yard-corner" && e["yard-side"] && isWide(e["yard-side"])) delete e["yard-side"];
      Object.keys(e).forEach(function(k){ if (e[k] === id && k !== sl && k.indexOf("yard-") === 0) delete e[k]; });
    }
    e[sl] = id; return e;
  }
  /* Timmy everywhere else (widget/pet.js: the bar, the dashboard's card) wears what's in the outfit slot here: tell him
     at once when it changes, with the piece's drawing and lines from the kit, so he needs no file of his own for it */
  function barFollow(){
    var P = W.shPet; if (!P || !P.setOutfit || !TP) return;
    var id = (S.eq || {}).outfit || "", k = key("outfit", id), o = k ? byK(TP.OUTFITS, k) : null, parts = k && TP.outfitParts ? TP.outfitParts(k) : null;
    if (parts && o && o.say) parts.say = o.say;
    try { P.setOutfit(id, parts); } catch (e) {}
  }
  /* the bar's Timmy follows once you stop trying things on, not at every one */
  var followT = 0;
  function follow(){ clearTimeout(followT); followT = setTimeout(function(){ needPacks(equippedIds({ eq: S.eq })).then(barFollow, barFollow); }, 350); }
  var chain = Promise.resolve(), pending = 0;
  function equip(slot, id, fx){
    if (!canChange()) return;
    S.eq = applied(S.eq, slot, id || null); V.m = mine(); V.dirty = true;
    track("place:equip:" + slot);
    if (slot === "outfit") follow();
    if (fx !== false) czAfter(slot === "outfit" ? { timmy: true, fx: fx || {} } : { stage: true, fx: fx || {} });
    pending++;
    chain = chain.then(function(){ return S.sb.rpc("equip_item", { p_visitor: S.visitor, p_slot: slot, p_item: id || null }); }).then(function(r){ pending--; return r; }, function(){ pending--; return null; }).then(function(r){
      var d = r && r.data;
      if (!r || r.error || !d || !d.ok) throw new Error("refused");
      if (!pending && JSON.stringify(sorted(d.equipped || {})) !== JSON.stringify(sorted(S.eq))) { S.eq = copy(d.equipped); if (V && !V.m.visiting) { V.m = mine(); V.dirty = true; czMarks(); czAfter({ stage: true }); } else repaintCards(); follow(); }
    }).then(null, function(){
      /* it didn't save: show what the server has, and say so */
      return S.sb.rpc("get_my_shop", { p_visitor: S.visitor }).then(function(r){ if (r && !r.error) takeShop(r.data); }, function(){}).then(function(){
        if (slot === "outfit") follow();
        if (V && !V.m.visiting) { V.m = mine(); V.dirty = true; czMarks(); czAfter({ stage: true, fx: { say: "That didn’t save, so I put it back." } }); }
        else repaintCards();
      });
    });
  }
  function sorted(o){ var c = {}; Object.keys(o).sort().forEach(function(k){ c[k] = o[k]; }); return c; }
  function repaintCards(){ CARDS = CARDS.filter(function(x){ return x.host.isConnected; }); CARDS.forEach(function(x){ x.paint(); }); }

  /* ---------- the panel beside the stage: Visit (his health, the medals) or Customize (below) ---------- */
  /* what a locked rank piece says it needs, by the server's gtier: the Handpiece's names alone, the later journeys' with
     the journey first ("Reach ModuPro Gold"), as widget/ranks.js nameOf() names them */
  var RANKS = (function(){ var m = ["Stone", "Antique", "Bronze", "Silver", "Gold", "Diamond", "Dark Matter"], out = [""].concat(m.slice(1));
    ["ModuPro", "Loupes"].forEach(function(j){ m.forEach(function(n){ out.push(j + " " + n); }); }); return out; })();
  var THUMBS = {};
  function thumb(kind, k, o){
    var id = kind + ":" + k + ":" + JSON.stringify(o || {});
    if (!THUMBS[id]) {
      if (kind === "outfit") { var t = ""; try { t = W.shPet && W.shPet.art ? W.shPet.art({ hp: 85, hat: "" }, 100) : ""; } catch (e) {} THUMBS[id] = t ? img(TP.dress(t, k), "") : ""; }
      else THUMBS[id] = img(TP.thumb(kind, k, o), "");
    }
    return THUMBS[id];
  }
  /* a visit's panel: their rank as the boards draw it (the handpiece, or the journey's object), its name in gold, and
     each hub medal they've earned, the way a marquee bills the star. Only what get_place gives: no HP, no XP, no dates */
  function guestCard(el, m){
    var R = W.shRanks, r = rankOf(m), fl = flairOf(m).sort(function(a, b){ return b.lvl - a.lvl; }), big = "";
    try { if (R) big = r.journey > 0 && R.artOf ? R.artOf(r.journey, r.tier, 112, { level: r.level, animate: !reduced }) : R.art(r.tier, 112, { level: r.level, animate: !reduced }); } catch (e) { big = ""; }
    var medal = function(x){ try { return R && R.medal ? R.medal(x.lvl, 44, x.hub) : ""; } catch (e) { return ""; } };
    var hub = function(h){ try { return R && R.hubName ? R.hubName(h) : h; } catch (e) { return h; } };
    el.innerHTML = '<div class="tpv-guest">' +
      '<div class="tpv-gplate"><div class="tpv-grank" aria-hidden="true">' + big + '</div><p class="tpv-gk">Rank</p><p class="tpv-gr">' + esc(rankName(m)) + "</p></div>" +
      '<div class="tpv-gmedals"><p class="tpv-gk">Hub mastery</p>' + (fl.length
        ? '<ul class="tpv-gml">' + fl.slice(0, 8).map(function(x){ var n = hub(x.hub); return '<li title="' + esc(n) + '"><span aria-hidden="true">' + medal(x) + '</span><span class="tpv-gmn">' + esc(n) + "</span></li>"; }).join("") + "</ul>" +
          '<div class="tpv-row"><button type="button" class="tpv-btn tpv-gold" data-tp="mastery">See the medals</button></div>'
        : '<p class="tpv-gnone">No hub medals yet</p>') + "</div>" +
      '<p class="tpv-gtip">Tap Timmy and he waves. The sun, the house and the things in the yard each do something too.</p>' +
      (V.nav && V.nav.more ? '<p class="tpv-gnav">Picked at random from the class<span>Next: ' + (navNext(V.nav) === "more" ? "someone else at random" : esc(V.nav.list[navNext(V.nav)].name)) + "</span></p>"
        : V.nav && V.nav.list.length > 1 ? '<p class="tpv-gnav">Place ' + (V.nav.at + 1) + " of " + V.nav.list.length + " " + esc(V.nav.what || "on the board") + "<span>Next: " + esc(V.nav.list[navStep(V.nav, 1)].name) + "</span></p>" : "") + "</div>";
    var mb = $('[data-tp="mastery"]', el); if (mb) mb.addEventListener("click", openMastery);
  }
  /* your own place's panel (Sam, 2026-11-14: "way more epic and better buttons/ui"): Timmy as he is today with his
     health on a meter, your rank drawn big on its plate, the hub medals, and two big buttons: Customize and the shop */
  function hostCard(el, m, H){
    var R = W.shRanks, r = rankOf(m), fl = flairOf(m).sort(function(a, b){ return b.lvl - a.lvl; }), hp = hpOf(m), big = "", face = "";
    try { if (R) big = r.journey > 0 && R.artOf ? R.artOf(r.journey, r.tier, 96, { level: r.level, animate: !reduced }) : R.art(r.tier, 96, { level: r.level, animate: !reduced }); } catch (e) { big = ""; }
    try { var ts = timmySvg(m); face = ts ? img(ts, "") : ""; } catch (e) { face = ""; }
    var medal = function(x){ try { return R && R.medal ? R.medal(x.lvl, 44, x.hub) : ""; } catch (e) { return ""; } };
    var hub = function(h){ try { return R && R.hubName ? R.hubName(h) : h; } catch (e) { return h; } };
    var lvl = hp >= 70 ? "good" : hp >= 40 ? "fair" : hp >= 12 ? "low" : "out", can = canChange();
    el.innerHTML = '<div class="tpv-host">' +
      '<div class="tpv-me is-' + lvl + '">' + (face ? '<span class="tpv-meface" aria-hidden="true">' + face + "</span>" : "") +
        '<div class="tpv-mebody"><p class="tpv-gk">Timmy today</p><p class="tpv-hp"><b>' + esc(H.n) + '</b><span class="num">' + hp + " HP</span></p>" +
        '<div class="tpv-meter" aria-hidden="true"><i style="width:' + hp + '%"></i></div><p class="tpv-medoes">' + esc(H.does) + ".</p></div></div>" +
      (can ? '<div class="tpv-cta"><button type="button" class="tpv-btn tpv-gold tpv-big" data-tp="customize2">' + ICON.brush + '<span>Customize</span></button>' +
        '<button type="button" class="tpv-btn tpv-big" data-tp="shop" aria-label="Timmy’s shop">' + ICON.bag + "<span>Shop</span></button>" + collBtn() + "</div>" : "") +
      '<div class="tpv-gplate">' + (big ? '<div class="tpv-grank" aria-hidden="true">' + big + "</div>" : "") + '<p class="tpv-gk">Your rank</p><p class="tpv-gr">' + esc(rankName(m)) + "</p></div>" +
      '<div class="tpv-gmedals"><p class="tpv-gk">Hub mastery</p>' + (fl.length
        ? '<ul class="tpv-gml">' + fl.slice(0, 8).map(function(x){ var n = hub(x.hub); return '<li title="' + esc(n) + '"><span aria-hidden="true">' + medal(x) + '</span><span class="tpv-gmn">' + esc(n) + "</span></li>"; }).join("") + "</ul>" +
          '<div class="tpv-row"><button type="button" class="tpv-btn" data-tp="mastery">' + ICON.medal + "<span>See the medals</span></button></div>"
        : '<p class="tpv-gnone">No hub medals yet: your first one hangs on the board by the house.</p>') + "</div>" + pennantCard() +
      '<p class="tpv-gtip">Tap Timmy and he waves; tap him again while he’s waving. The sun, the house and the things in the yard each do something too.</p></div>';
    var mb = $('[data-tp="mastery"]', el); if (mb) mb.addEventListener("click", openMastery);
    var cb = $('[data-tp="customize2"]', el); if (cb) cb.addEventListener("click", function(){ setMode("customize"); });
    var sb = $('[data-tp="shop"]', el); if (sb) sb.addEventListener("click", toShop);
    var lb = $('[data-tp="collections"]', el); if (lb) lb.addEventListener("click", function(){ openCollections(); });
    var pb = $('[data-tp="pennants"]', el); if (pb) pb.addEventListener("click", function(){ openPennants(); });
  }
  /* the panel's pennant row: this week's (dimmed until it's earned), how far along, and the button to all of them */
  function pennantCard(){
    var p = pennants(), w = p.w; if (!w) return "";
    return '<div class="tpv-gmedals tpn-side"><p class="tpv-gk">Weekly pennant</p><div class="tpn-row">' + p.K.svg(w.week, 52, { dim: !w.done }) +
      "<p><b>" + (w.done ? "This week’s is yours" : esc(Math.min(w.n, 999) + " of " + w.goal + " this week")) + "</b>" + (p.list.length ? p.list.length + " earned in all" : "100 questions by Sunday earns it") + "</p></div>" +
      '<div class="tpv-row"><button type="button" class="tpv-btn" data-tp="pennants">' + ICON.medal + "<span>See the pennants</span></button></div></div>";
  }
  /* the customizer's cards sit in their rarity's frame, the shop's own card art (widget/hub-art/shop.js, SH_SHOP_ART.frame;
     Sam, 2026-11-14: "the things you have should reuse the rarity art instead of just having 'legendary' in yellow").
     Fetched the first time Customize opens; without it the cards are plain, with the rarity as a tag */
  var SA = null, FRAMES = {};
  function shopArt(){
    if (SA || memo.shopArt === 0) return Promise.resolve(SA);
    return script(BASE + "hub-art/shop.js").then(function(){ SA = W.SH_SHOP_ART && W.SH_SHOP_ART.frame ? W.SH_SHOP_ART : null; if (!SA) memo.shopArt = 0; return SA; }, function(){ memo.shopArt = 0; return null; });
  }
  function rarOf(r){ r = String(r || "common").toLowerCase(); return r.charAt(0).toUpperCase() + r.slice(1); }
  function rframe(r){
    if (!SA) return "";
    /* the frames hold still here (in the shop they move): Customize's list has dozens of them, each an image, and an image
       that moves inside is drawn again on every frame, which made the list jitter as it scrolled (2026-11-14) */
    var key = rarOf(r);
    if (!FRAMES[key]) FRAMES[key] = img(SA.frame(key), "", "tpv-rframe");
    return FRAMES[key];
  }
  function rarTag(r){ return '<i class="tpv-rar r-' + String(r || "free").toLowerCase() + '">' + esc(r || "Default") + "</i>"; }
  function owned(x){ return !x.id || !!S.own[x.id]; }
  function howTag(x){ var how = x.id ? S.own[x.id] : ""; return how === "gift" ? "A gift" : how === "rank" ? (x.rankName || "Rank") + " rank" : ""; }
  /* ---------- Customize (Sam, 2026-11-24: "I also want a better way to do the customization for Timmys place. Its
     clunky and inefficient"). One panel: four tabs, Timmy, Home, Scene and Yard (the yard's five spots in a row under
     its tab), over one list of what you own of that kind: what came since you last looked first, marked New, then the
     classics, each collection and season under its own name, and the rank rewards with the ones still to earn. A tap
     answers in the frame it was made in (the card it pressed, the line under the heading, the spot's picture), and the
     stage follows once that frame is on the screen, drawing again only what changed (Timmy alone for an outfit);
     another tab or spot only moves the camera. The stage's own tap areas (each spot, the house, Timmy) pick too. Every
     pick still saves at once through equip_item, in order (equip, above). Until 2026-11-25 the panel was a dock of
     eight tiles over a drawer with up to four tabs by where a piece came from, both drawn again whole with the stage at
     every tap, after every owned set's file had come: vault/reference/motion-cost.md has the numbers. ---------- */
  var SPOT_N = { right: "Back", side: "Side", left: "Path, left", front: "Path, right", corner: "Front" };
  var CATS = [["timmy", "Timmy"], ["home", "Home"], ["scene", "Scene"], ["yard", "Yard"]], FIRST_EMPTY = ["front", "left", "right", "side", "corner"];
  var SEP = '<span class="tpv-sr">, </span>';
  var PLUS = '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false"><path d="M10 4v12M4 10h12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  function kindOf(cat){ return cat === "timmy" ? "outfit" : cat; }
  function kindList(kind){ return kind === "home" ? TP.HOMES : kind === "scene" ? TP.SCENES : kind === "outfit" ? TP.OUTFITS : TP.YARD; }
  function slotOf(){ return V.cat === "timmy" ? "outfit" : V.cat === "yard" ? "yard-" + V.spot : V.cat; }
  function laneOn(){ var s = S.eq["yard-side"]; return !!(s && isWide(s)); }
  function kindById(id){ var r = "", i = TP.setInfo(id); if (i) return i.kind;
    [["home", TP.HOMES], ["scene", TP.SCENES], ["outfit", TP.OUTFITS], ["yard", TP.YARD]].some(function(p){ if (p[1].some(function(x){ return x.id === id; })) { r = p[0]; return true; } return false; }); return r; }
  function czName(kind, id){
    if (!id) return kind === "home" ? (byK(TP.HOMES, "cottage") || {}).n || "The cottage" : kind === "scene" ? (byK(TP.SCENES, "hill") || {}).n || "The hill" : "";
    var x = byK(kindList(kind), key(kind, id)); return x ? x.n : (TP.setInfo(id) || {}).n || id;
  }
  function czTimmyName(){ var id = S.eq.outfit; return id ? "Timmy, wearing " + lowerFirst(czName("outfit", id)) : "Timmy"; }
  function czScene(){ return key("scene", S.eq.scene) || "hill"; }
  /* what you own of a kind: the kit's pieces, and a set's piece whose file isn't here yet (the kit names every set piece
     before its drawing comes: setInfo), drawn as its frame and name until it does */
  function ownedOf(kind){
    var have = {}, out = kindList(kind).filter(function(x){ if (x.id) have[x.id] = 1; return owned(x); });
    Object.keys(S.own).forEach(function(id){ var i = !have[id] && TP.setInfo(id);
      if (i && i.kind === kind) out.push({ k: id, id: id, n: i.n, rarity: i.rarity, set: i.set, coll: !!i.coll, rank: i.rank, rankName: i.rankName, later: true }); });
    return out;
  }
  /* New: what came (bought, a gift, a rank's reward) since you last left Customize, by the server's own times, so a
     device's clock can't hide one. A first visit counts the last three days */
  function seenAt(){ var t = Date.parse(ls("sh_place_seen") || ""); return t === t ? t : Date.now() - 3 * 864e5; }
  function isNew(x){ var t = x.id && S.at[x.id]; return !!t && t > V.seen; }
  function czSeen(){ var t = 0; Object.keys(S.at).forEach(function(id){ if (S.at[id] > t) t = S.at[id]; }); lsSet("sh_place_seen", new Date(t || Date.now()).toISOString()); }
  /* where Customize opens: what was asked for (the shop's "Put it on"), else the newest piece you haven't seen, else where
     you were last time, else Timmy; in the yard, the spot asked for or the first empty one */
  function czWhich(){
    var ask = V.ask, last = String(ls("sh_place_cz") || "").split(":"), seen = seenAt(), nw = "", kind = "";
    if (!ask) Object.keys(S.at).forEach(function(id){ var kd = S.at[id] > seen && kindById(id); if (kd && (!nw || S.at[id] > S.at[nw])) { nw = id; kind = kd; } });
    var inYard = YARD_SLOTS.indexOf(ask) >= 0;
    var cat = ask ? (inYard ? "yard" : ask) : kind ? (kind === "outfit" ? "timmy" : kind) : /^(timmy|home|scene|yard)$/.test(last[0]) ? last[0] : "timmy";
    var spot = inYard ? ask : !kind && last[0] === "yard" && YARD_SLOTS.indexOf(last[1]) >= 0 ? last[1] : "";
    if (!spot) spot = FIRST_EMPTY.filter(function(k){ return !S.eq["yard-" + k] && !(k === "corner" && laneOn()); })[0] || "front";
    return { cat: cat, spot: spot };
  }
  function czStart(){ var w = czWhich(); V.ask = ""; V.seen = seenAt(); czSet(w.cat, w.spot); }
  function czSet(cat, spot){
    if (spot) V.spot = spot;
    if (cat === "yard" && V.spot === "corner" && laneOn()) V.spot = "side";
    V.cat = cat; V.pick = cat === "yard" ? V.spot : cat;
    lsSet("sh_place_cz", cat + (cat === "yard" ? ":" + V.spot : ""));
  }
  /* a tab, a spot, or a tap area on the stage */
  function czGo(pick){
    if (!V || V.mode !== "customize") return;
    var was = V.pick, cat = YARD_SLOTS.indexOf(pick) >= 0 ? "yard" : pick;
    if (!/^(timmy|home|scene|yard)$/.test(cat)) return;
    if (cat === V.cat && (pick === "yard" || pick === V.spot || cat !== "yard")) { if (pick === "timmy" && was === "timmy") tapTimmy(); return; }
    czSet(cat, cat === "yard" && pick !== "yard" ? pick : "");
    czSync(); czLoad();
    czAfter({ focus: true });
  }
  /* the stage's part of a tap waits until the panel's answer is on the screen: a frame, then the next task (a frame's own
     callback runs before its paint). Taps in between fold into one, so the stage is drawn once, for the last of them */
  function czAfter(job){
    var q = V.job || (V.job = {}), v = V;
    Object.keys(job).forEach(function(k){ q[k] = job[k]; });
    if (V.jobT) return;
    V.jobT = 1;
    requestAnimationFrame(function(){ setTimeout(function(){ if (V !== v) return; v.jobT = 0; var j = v.job; v.job = null; if (j) czRun(j); }, 0); });
  }
  function czRun(j){
    var fx = j.fx || {};
    if (!j.stage && !j.timmy) { stageFocus(); return; }
    needPacks(equippedIds(V.m)).then(function(){
      if (!V) return;
      if (j.stage || !swapTimmy()) { var was = V.wide; if (fx.wide) V.wide = true; stage(fx); V.wide = was; chrome(); }
      else { if (fx.say) say(fx.say); if (j.focus) stageFocus(); }
      if (fx.flip && !isStill()) setTimeout(function(){ if (V) flip(true); }, fx.burst ? 500 : 400);
    });
  }
  /* a new outfit: only Timmy is drawn again, where he stands */
  function swapTimmy(){
    if (!V || !V.tg || !V.tg.isConnected) return false;
    var g = timmyG(V.m); if (!g) return false;
    V.tg.innerHTML = g; V.face = $(".tp-tface", V.tg);
    setTimmy(V.pos || V.layout.spots[V.at], 0, 1, 1);
    if (V.th) V.th.setAttribute("aria-label", czTimmyName() + ". Change his outfit");
    return true;
  }
  /* another tab or spot: the camera moves in on it and its tap area lights up; nothing on the stage is drawn again */
  function stageFocus(){
    if (!V || !V.sr || !V.o) return;
    $$(".tp-hitarea", V.sr).forEach(function(p){ p.classList.toggle("on", p.dataset.pick === V.pick); });
    camTo($$("svg.tp-scene, svg.tp-hit", V.sr), camFor(V.o), isStill());
    chrome();
  }
  /* the top bar's Visit | Customize and the Close-up chip; with the stage (withStage), the window's own mode too, which
     sizes the stage: so a tap on Customize paints the panel first and the stage's new size comes with its new drawing */
  function chrome(withStage){
    var dlg = V.dlg, custom = V.mode === "customize";
    $(".tpv-seg", dlg).hidden = !canChange();
    $('[data-tp="play"]', dlg).setAttribute("aria-pressed", String(!custom)); $('[data-tp="customize"]', dlg).setAttribute("aria-pressed", String(custom));
    var zb = $(".tpv-zoom", dlg); zb.hidden = !custom || V.pick === "scene"; zb.setAttribute("aria-pressed", String(!V.wide));
    if (withStage) dlg.classList.toggle("is-custom", custom);
  }
  /* what the open tab needs, fetched as it's wanted: the shop's frames, and the files of the sets you own pieces of
     this kind from (and the rank pieces still to earn). Each is drawn in where it goes as it comes */
  function czLoad(){
    var v = V, kind = kindOf(V.cat);
    var ids = Object.keys(S.own).concat(S.locked.filter(function(x){ return x.kind === kind; }).map(function(x){ return x.id; })).filter(function(id){ var i = TP.setInfo(id); return i && i.kind === kind; });
    if (!SA && memo.shopArt !== 0) shopArt().then(function(){ if (V === v && SA) czFrames(); });
    needPacks(ids).then(function(){ if (V === v && V.mode === "customize" && kindOf(V.cat) === kind) czSync(); });
  }
  /* while you look around in Visit, what Customize shows first comes in the background */
  function czWarm(){
    var v = V;
    setTimeout(function(){
      var go = function(){
        if (V !== v || !canChange() || V.mode === "customize") return;
        var kind = kindOf(czWhich().cat);
        shopArt(); needPacks(Object.keys(S.own).filter(function(id){ var i = TP.setInfo(id); return i && i.kind === kind; }));
      };
      if (W.requestIdleCallback) W.requestIdleCallback(go, { timeout: 2500 }); else go();
    }, 1500);
  }
  function czFrames(){ $$(".tpv-cz .tpv-rf", V.dlg).forEach(function(n){ if (!n.firstChild) n.innerHTML = rframe(n.getAttribute("data-r")); }); }

  /* the panel: drawn once when Customize opens, then changed in place */
  function czShell(el){
    el.classList.add("is-cz");
    el.innerHTML = '<div class="tpv-cz">' +
      '<div class="tpv-cats" role="group" aria-label="What to change">' + CATS.map(function(c){ return '<button type="button" class="tpv-cat" data-tp="pick-' + c[0] + '" data-pick="' + c[0] + '" aria-pressed="false">' + c[1] + "</button>"; }).join("") + "</div>" +
      '<div class="tpv-spots" role="group" aria-label="The yard’s spots" hidden></div>' +
      '<div class="tpv-czhead"><h3 id="tpvCzH"></h3><p class="tpv-now" role="status"></p></div>' +
      '<div class="tpv-list" role="group" aria-labelledby="tpvCzH"></div>' +
      '<div class="tpv-row tpv-foot"><button type="button" class="tpv-btn" data-tp="surprise">' + ICON.dice + '<span>Surprise me</span></button><button type="button" class="tpv-btn" data-tp="shop" aria-label="Get more in the shop">' + ICON.bag + "<span>Shop</span></button>" +
      '<button type="button" class="tpv-btn tpv-gold tpv-done" data-tp="done">' + ICON.check + "<span>Done</span></button></div></div>";
    czDrop(); V.panes = {}; V.czKind = ""; V.lt = 0;
    var ls = $(".tpv-list", el); ls.addEventListener("scroll", function(){ V.lt = ls.scrollTop; }, { passive: true });
    $(".tpv-cz", el).addEventListener("click", czClick);
  }
  function czClick(e){
    var b = e.target.closest("button"); if (!b || !V || b.disabled) return;
    var tp = b.getAttribute("data-tp");
    if (b.hasAttribute("data-pick")) czGo(b.getAttribute("data-pick"));
    else if (b.hasAttribute("data-item")) czPick(b.getAttribute("data-item") || null);
    else if (b.hasAttribute("data-up")) czUp(b.getAttribute("data-up"));
    else if (b.hasAttribute("data-paint")) czPaint(b.getAttribute("data-paint"));
    else if (tp === "surprise") surprise();
    else if (tp === "shop") toShop();
    else if (tp === "done") { setMode("play"); var n = V && $('[data-tp="customize2"]', V.dlg); if (n) n.focus(); }
  }
  /* each kind's list is drawn the first time its tab opens and kept (with where it was scrolled to), so going back to a
     tab only shows it again; it is drawn again only when what it shows changed (czSig: what you own, a set's drawing
     come, the scene a home or yard piece is drawn on, what's New). In the yard, the spots the long lane can't take hide
     it (is-narrow). Everything else is marked in place. Where the list is scrolled to is kept from its scroll events (V.lt),
     so a tap reads no layout, and the list is scrolled only when the pane's place differs */
  function czSig(kind){ var mine = ownedOf(kind); return [mine.length, mine.filter(function(x){ return x.later; }).length, S.locked.length, V.seen, kind === "home" || kind === "yard" ? czScene() : ""].join("|"); }
  function czSync(){
    var el = $(".tpv-cz", V.dlg); if (!el) return;
    $$(".tpv-cat", el).forEach(function(b){ b.setAttribute("aria-pressed", String(b.dataset.pick === V.cat)); });
    var list = $(".tpv-list", el), kind = kindOf(V.cat), P = V.panes || (V.panes = {}), cur = P[kind], sig = czSig(kind), moved = V.czKind !== kind;
    if (moved && P[V.czKind]) { P[V.czKind].top = V.lt || 0; P[V.czKind].el.hidden = true; }
    var top = moved ? (cur && cur.top) || 0 : V.lt || 0, drawn = !cur || cur.sig !== sig;
    if (!cur) { cur = P[kind] = { el: D.createElement("div"), top: 0 }; cur.el.className = "tpv-pane"; list.appendChild(cur.el); }
    if (drawn) { czList(cur, kind); cur.sig = sig; }
    cur.el.hidden = false;
    cur.el.classList.toggle("is-narrow", kind === "yard" && V.spot !== "side" && V.spot !== "corner");
    if ((moved || drawn) && top !== (V.lt || 0)) { list.scrollTop = top; V.lt = list.scrollTop; }
    V.czKind = kind;
    czMarks();
  }
  function czPane(){ var p = V && V.panes && V.panes[kindOf(V.cat)]; return p ? p.el : null; }
  function czDrop(){ if (V && V.panes) Object.keys(V.panes).forEach(function(k){ if (V.panes[k].io) V.panes[k].io.disconnect(); }); if (V) V.panes = null; }
  function czMarks(){
    var el = V && $(".tpv-cz", V.dlg), pane = czPane(); if (!el) return;
    var cur = S.eq[slotOf()] || "", sp = $(".tpv-spots", el);
    if (pane) $$("button[data-item]", pane).forEach(function(b){ var on = (b.getAttribute("data-item") || "") === cur; if (b.classList.contains("on") !== on) { b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); } });
    sp.hidden = V.cat !== "yard"; if (V.cat === "yard") czSpots(sp);
    czHead(el);
    var ex = pane && $(".tpv-extras", pane); if (ex) keepFocus(ex, function(){ ex.innerHTML = czExtras(); });
  }
  /* the yard's spots: what stands in each, as a picture, and which one you're changing */
  function czSpots(sp){
    var lane = laneOn(), list = TP.SLOTS.filter(function(q){ return !(q.k === "corner" && lane); }), sc = czScene();
    if (sp.childElementCount !== list.length) sp.innerHTML = list.map(function(q){ return '<button type="button" class="tpv-spot" data-tp="pick-' + q.k + '" data-pick="' + q.k + '" aria-pressed="false"><span class="tpv-spic" aria-hidden="true"></span><span class="tpv-sname">' + esc(SPOT_N[q.k] || q.n) + "</span></button>"; }).join("");
    list.forEach(function(q){
      var b = $('[data-pick="' + q.k + '"]', sp); if (!b) return;
      var id = S.eq["yard-" + q.k] || "", it = id ? byK(TP.YARD, key("yard", id)) : null, nm = id ? czName("yard", id) : "", on = V.spot === q.k, s = id + "|" + sc + "|" + !!it;
      if (b.classList.contains("on") !== on) { b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); }
      b.classList.toggle("is-empty", !id);
      b.setAttribute("aria-label", q.n + ": " + (nm ? lowerFirst(nm) : "empty"));
      if (b._s !== s) { b._s = s; b.firstChild.innerHTML = it ? thumb("yard", it.k, { scene: sc }) : id ? "" : PLUS; }
    });
  }
  function czHead(el){
    var kind = kindOf(V.cat), id = S.eq[slotOf()] || "", nm = lowerFirst(czName(kind, id)), h = $("#tpvCzH", el), p = $(".tpv-now", el);
    var t = V.cat === "timmy" ? ["Timmy’s outfit", id ? "Wearing " + nm + "." : "Just Timmy, nothing on."]
      : V.cat === "home" ? ["Home", "Now: " + nm + "."]
      : V.cat === "scene" ? ["Scene", "Now: " + nm + ". It’s where the whole place stands."]
      : [(byK(TP.SLOTS, V.spot) || {}).n || "The yard", id ? "Here now: " + nm + "." : "Empty. Pick something for it."];
    if (h.textContent !== t[0]) h.textContent = t[0];
    if (p.textContent !== t[1]) p.textContent = t[1];
  }
  /* the list: New first, then the classics, each collection, each season, the rank rewards. Pictures already drawn come
     at once; the rest are drawn as they near the screen, a few at a time (czPics) */
  function czList(pane, kind){
    var el = pane.el, mine = ownedOf(kind), fresh = mine.filter(isNew).sort(function(a, b){ return S.at[b.id] - S.at[a.id]; }), rest = mine.filter(function(x){ return !isNew(x); });
    var locked = S.locked.filter(function(x){ return x.kind === kind; }), done = {}, html = "";
    var group = function(title, list, extra, locks, cls){
      var cards = extra + list.map(function(x){ done[x.id || x.k] = 1; return czCard(kind, x, cls === "is-new"); }).join("") + (locks || []).map(function(q){ return czLock(kind, q); }).join("");
      return cards ? '<div class="tpv-grp' + (cls ? " " + cls : "") + '"><h4 class="tpv-seth">' + esc(title) + '</h4><div class="tpv-cards">' + cards + "</div></div>" : "";
    };
    if (fresh.length) html += group("New since you last looked", fresh, "", null, "is-new");
    html += group("Classics", rest.filter(function(x){ return !x.set; }), kind === "outfit" ? czCard(kind, { k: "", id: "", n: "Just Timmy", rarity: "" }) : kind === "yard" ? czClear() : "");
    var sets = TP.SETS || {};
    (sets.collections || []).concat(sets.seasons || []).forEach(function(se){ html += group(se.n, rest.filter(function(x){ return x.set === se.k; }), ""); });
    var rk = rest.filter(function(x){ return x.set === "rank"; });
    if (rk.length || locked.length) html += group("Rank rewards", rk, "", locked) + '<p class="tpv-note">Rank pieces are earned, never sold: an outfit and a yard piece at every full rank-up.</p>';
    var left = rest.filter(function(x){ return !done[x.id || x.k]; }); if (left.length) html += group("More", left, "");
    if (kind === "home") html += '<div class="tpv-extras">' + czExtras() + "</div>";
    if (kind === "yard" && mine.some(function(y){ return y.wide; })) html += '<p class="tpv-note tpv-lanenote">The bowling lane is long: it takes the side yard and the front corner together.</p>';
    el.innerHTML = html;
    czPics(pane, kind);
  }
  function picOf(kind, k){ return kind === "outfit" ? thumb("outfit", k) : kind === "scene" ? thumb("scene", k) : thumb(kind, k, { scene: czScene() }); }
  function picReady(kind, k){ var o = kind === "outfit" || kind === "scene" ? null : { scene: czScene() }; return THUMBS[kind + ":" + k + ":" + JSON.stringify(o || {})]; }
  function czCard(kind, x, fresh){
    var id = x.id || "", on = id === (S.eq[slotOf()] || ""), r = x.rarity || "", pic = x.later ? "" : picReady(kind, x.k), how = fresh ? "" : howTag(x);
    return '<button type="button" class="tpv-card' + (on ? " on" : "") + (x.later ? " is-later" : "") + (x.wide ? " is-wide" : "") + '" data-tp="piece" data-item="' + esc(id) + '" aria-pressed="' + on + '">' +
      '<span class="tpv-rf" data-r="' + rarOf(r) + '">' + (SA ? rframe(r) : "") + "</span>" +
      '<span class="tpv-cpic' + (kind === "scene" ? " k-scene" : "") + '"' + (pic || x.later ? "" : ' data-want="' + esc(x.k) + '"') + ">" + (pic || "") + "</span>" +
      '<span class="tpv-ctext"><span class="tpv-cname">' + esc(cardName(x.n)) + "</span>" + SEP + '<span class="tpv-cmeta">' + rarTag(r) + "</span></span>" +
      (fresh ? SEP + '<span class="tpv-stamp is-new">New</span>' : how ? SEP + '<span class="tpv-stamp">' + esc(how) + "</span>" : "") + "</button>";
  }
  function czClear(){
    var on = !S.eq[slotOf()];
    return '<button type="button" class="tpv-card is-clear' + (on ? " on" : "") + '" data-tp="clear" data-item="" aria-pressed="' + on + '"><span class="tpv-rf" data-r="Common"></span><span class="tpv-cpic">' + PLUS + '</span><span class="tpv-ctext"><span class="tpv-cname">Leave it empty</span></span></button>';
  }
  function czLock(kind, q){
    var x = byK(kindList(kind), key(kind, q.id)), i = TP.setInfo(q.id) || {}, n = x ? x.n : i.n || q.name || "", r = (x && x.rarity) || i.rarity || "", pic = x ? picReady(kind, x.k) : "";
    return '<span class="tpv-card is-locked' + (x ? "" : " is-later") + '"><span class="tpv-rf" data-r="' + rarOf(r) + '">' + (SA ? rframe(r) : "") + "</span>" +
      '<span class="tpv-cpic"' + (x && !pic ? ' data-want="' + esc(x.k) + '"' : "") + ">" + (pic || "") + "</span>" +
      '<span class="tpv-ctext"><span class="tpv-cname">' + esc(cardName(n)) + "</span>" + SEP + '<span class="tpv-cmeta">' + (r ? rarTag(r) : "") + "</span></span>" +
      SEP + '<span class="tpv-stamp">Reach ' + esc(RANKS[q.rank_tier] || "the next rank") + "</span></span>";
  }
  /* a card's picture is drawn when it nears the screen, in slices of a frame so a long list never holds a tap up */
  function czPics(pane, kind){
    if (pane.io) pane.io.disconnect();
    var el = pane.el, want = $$(".tpv-cpic[data-want]", el); if (!want.length) return;
    var fill = function(n){ var k = n.getAttribute("data-want"); if (!n.isConnected || k == null) return; n.removeAttribute("data-want"); n.innerHTML = picOf(kind, k); };
    if (!W.IntersectionObserver) { want.forEach(fill); return; }
    var q = [], run = 0, v = V;
    var pump = function(){ if (V !== v) return; var t = performance.now(); while (q.length && performance.now() - t < 8) fill(q.shift()); if (q.length) requestAnimationFrame(pump); else run = 0; };
    var io = pane.io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { io.unobserve(e.target); q.push(e.target); } }); if (q.length && !run) { run = 1; requestAnimationFrame(pump); } }, { root: el.parentNode, rootMargin: "320px 0px" });
    want.forEach(function(n){ io.observe(n); });
  }
  /* the home's upgrades and paint, under the homes */
  function czExtras(){
    var hk = key("home", S.eq.home) || (S.eq.home ? "" : "cottage"), h = hk && byK(TP.HOMES, hk); if (!h || !h.ups) return "";
    var out = "", paint = S.eq.paint ? String(S.eq.paint).replace(/^paint-/, "") : "cream";
    var ups = TP.UPGRADES.filter(function(u){ return h.ups.indexOf(u.k) >= 0 && S.own[u.id]; }), paints = h.ups.indexOf("paint") < 0 ? [] : TP.PAINTS.filter(function(p){ return !p.id || S.own[p.id]; });
    if (ups.length) out += '<div class="tpv-extra"><h4>Upgrades for ' + esc(lowerFirst(h.n)) + '</h4><div class="tpv-opts">' + ups.map(function(u){
      var on = !!S.eq[u.k], ownName = h.upn && h.upn[u.k], same = cardName(ownName).toLowerCase() === cardName(u.n).toLowerCase();
      return '<button type="button" class="tpv-upg' + (on ? " on" : "") + '" data-tp="up-' + u.k + '" data-up="' + u.k + '" aria-pressed="' + on + '"><b>' + esc(cardName(u.n)) + "</b>" + (same || !ownName ? "" : "<small>" + esc(ownName) + "</small>") + "</button>"; }).join("") + "</div></div>";
    if (paints.length > 1) out += '<div class="tpv-extra"><h4>' + esc(h.upn && h.upn.paint || "Paint") + '</h4><div class="tpv-opts tpv-paints">' + paints.map(function(p){ var bold = /mushroom|castle|lighthouse/.test(hk) || !!h.set, c = h.set && p.k === "cream" ? "#F4EFE6" : bold ? p.bold : p.c, nm = bold ? p.boldName : p.n;
      return '<button type="button" class="tpv-swatch' + (paint === p.k ? " on" : "") + '" data-tp="paint" data-paint="' + p.k + '" aria-pressed="' + (paint === p.k) + '" aria-label="' + esc(nm) + '" title="' + esc(nm) + '" style="--sw:' + c + '"></button>'; }).join("") + "</div></div>";
    return out;
  }
  function keepFocus(box, fn){
    var a = D.activeElement, sel = a && box.contains(a) ? (a.dataset.up ? '[data-up="' + a.dataset.up + '"]' : a.dataset.paint ? '[data-paint="' + a.dataset.paint + '"]' : "") : "";
    fn(); if (sel) { var n = $(sel, box); if (n) try { n.focus({ preventScroll: true }); } catch (e) {} }
  }
  /* a pick: marked on the panel now, saved, and the stage follows after this frame */
  function czPick(id){
    if (!canChange()) return;
    var kind = kindOf(V.cat), x = id ? byK(kindList(kind), key(kind, id)) : null, nm = id ? czName(kind, id) : "";
    if (kind === "yard" && x && x.wide && V.spot !== "side") czSet("yard", "side");
    var slot = slotOf();
    if ((S.eq[slot] || null) === (id || null)) return;
    var fx = kind === "home" ? { burst: "home", say: (nm || "The cottage") + ". Home sweet home." }
      : kind === "scene" ? { say: (nm || "The hill") + ". Let’s look around." }
      : kind === "outfit" ? { say: x && x.say && x.say[0] ? x.say[0] : id ? "How do I look?" : "Back to just me.", flip: true }
      : id ? { burst: V.spot, say: "New: " + lowerFirst(nm) + "." } : {};
    equip(slot, id, fx);
    czSync();
  }
  function czUp(k){ var u = byK(TP.UPGRADES, k); if (!u) return; var on = !S.eq[u.k]; equip(u.k, on ? u.id : null, on ? { burst: "home" } : {}); czMarks(); }
  function czPaint(k){ var p = byK(TP.PAINTS, k); if (!p) return; var cur = S.eq.paint ? String(S.eq.paint).replace(/^paint-/, "") : "cream"; if (cur === p.k) return; equip("paint", p.id || null, {}); czMarks(); }
  function side(){
    var el = $(".tpv-side", V.dlg), m = V.m;
    if (V.mode !== "customize") { czDrop(); el.classList.remove("is-cz"); if (m.visiting) guestCard(el, m); else hostCard(el, m, HL()); return; }
    if (!$(".tpv-cz", el)) czShell(el);
    czSync();
  }
  /* Timmy's shop (widget/shop.js, phase 4 part B), fetched the first time it's wanted; it opens over the place, and what
     you buy there is handed back here (setup({ shop }) and repaint()) */
  /* the shop takes the screen; closing it comes back here, on the same tab (unless a purchase's "Put it on" or "Place it"
     already opened the place on that piece's tab) */
  function toShop(){
    script(BASE + "shop.js").then(function(){
      if (!W.shShop) return;
      var pick = V ? V.pick : "home";
      W.shShop.setup({ sb: S.sb, visitor: S.visitor, profile: S.profile || undefined });
      close();
      W.shShop.open({ onClose: function(){ if (!V) open({ customize: true, pick: pick }); } });
    }, function(){ say("The shop didn’t open just now. Try again in a moment."); });
  }
  /* Surprise me: a whole new place, from what you own */
  function surprise(){
    if (!canChange()) return;
    var any = function(l){ return l[Math.floor(Math.random() * l.length)]; }, own = function(l){ return l.filter(function(x){ return x.id && S.own[x.id]; }); };
    var homes = own(TP.HOMES).map(function(x){ return x.id; }).concat([null]), scenes = own(TP.SCENES).map(function(x){ return x.id; }).concat([null]), outs = own(TP.OUTFITS).map(function(x){ return x.id; }).concat([null]);
    var yard = own(TP.YARD).filter(function(y){ return !y.wide; }).map(function(y){ return y.id; }), want = { home: any(homes), scene: any(scenes), outfit: any(outs) };
    YARD_SLOTS.forEach(function(k){ var pickIt = yard.length && Math.random() < .72 ? yard.splice(Math.floor(Math.random() * yard.length), 1)[0] : null; want["yard-" + k] = pickIt; });
    var todo = Object.keys(want).filter(function(sl){ return (S.eq[sl] || null) !== want[sl]; });
    if (!todo.length) { say("I like it the way it is."); return; }
    todo.forEach(function(sl){ equip(sl, want[sl], false); });
    czMarks();
    czAfter({ stage: true, fx: { burst: "home", say: "A whole new look! What do you think?", flip: true, wide: true } });
  }

  var api = W.shPlace = { setup: setup, card: card, open: open, close: close, ready: ready, repaint: repaint, seasonOn: seasonOn, STILL: STILL,
    /* the shop asks after a collection's piece is bought (claimCollections({ sb, visitor }): the reply, or null), and
       names what was finished (collName(k)) */
    claimCollections: claimColl, collName: collName,
    /* for the tests: what stands where, and whether the customizer can be used */
    state: function(){ var oc = V && $(".tpv-over", V.dlg); return { game: S.game, equipped: copy(S.eq), owned: Object.keys(S.own).length, locked: S.locked.length, open: !!V, mode: V ? V.mode : "", at: V ? V.at : "", cat: V ? V.cat : "", spot: V ? V.spot : "",
      collections: oc && !oc.hidden ? $$(".tco", oc).length : 0, collPaid: S.coll ? Object.keys(S.coll).filter(function(k){ return S.coll[k].paid; }).length : null }; } };
})();
