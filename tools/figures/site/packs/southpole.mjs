/* The South Pole collection of Timmy's place (tools/figures/site/sets.mjs, COLLECTIONS, lists its eight pieces; the shop's
   catalog has the same rows): a research station on the ice, icebergs in a cold blue bay and penguins everywhere. One
   self-contained function: the build hands it the kit's tools (place.mjs, TOOLS) and pastes its source into the files
   that draw it, so it may use nothing from outside itself but T. Structure: packs/thanksgiving.mjs.

   - home:    polar-station, a bright red research module raised on steel legs with cross braces: round porthole
              windows, metal steps up to its door, a white roof carrying a radome, a lattice radio mast with a red
              beacon, a solar panel, a weather vane and a windsock (the Timmy flag takes its pole), fuel drums and a
              crate by its side. Boxy, colorful and on legs: nothing like the igloo or the moon base's dome.
   - scene:   iceberg-bay, a pale polar sky over dark blue water: a tall pinnacled iceberg, a flat-topped one with a
              cave at its waterline, a far ice shelf and peaks on the horizon, a floe with a line of penguins and a
              whale's tail. Snow all year: penguins, a seal, ice blocks and marker flags round the yard, and a striped
              pole with a mirrored ball where the tree stands. Daylight ice and sea; a faint aurora at night.
   - yard:    ice-fishing (Uncommon: a round hole in the ice, a rod on a forked stick, a stool, a bucket and the catch;
              a penguin pops up with a fish), penguin-slide (Rare: an ice ramp, a penguin on top, one sliding down on
              its belly, one cheering at the bottom with a chick), snowcat (Epic: an orange tracked snow tractor with a
              cab, a roof light bar and a beacon, towing a sled with a crate and a penguin on it; it drives and flashes).
   - outfits: earmuffs (Common), parka (Uncommon: an orange parka, its fur-trimmed hood framing his face, a zipper and
              mittens), penguin-suit (Rare: a black hood with the penguin's eyes and beak over his own face, a white
              belly, flipper sleeves and orange feet).
   Never sugar (Timmy is a tooth). No ids, gradients, filters, text, images or emoji: flat fills and ink outlines. */
export function pack(T){
  var K = T.K, P = T.P, D = T.D, D2 = T.D2, f = T.f, F = T.F, O = T.O, L = T.L, FO = T.FO, G = T.G, circ = T.circ, ell = T.ell, box = T.box, cyl = T.cyl, INK = T.INK;
  var p = T.p, O2 = T.O2, O3 = T.O3, O4 = T.O4, onY = T.onY, onX = T.onX, rectUV = T.rectUV, lumps = T.lumps, seg = T.seg;
  function hex(c){ return [1, 3, 5].map(function(i){ return parseInt(c.substr(i, 2), 16); }); }
  function mix(a, b, t){ var x = hex(a), y = hex(b); return "#" + x.map(function(v, i){ return ("0" + Math.round(v + (y[i] - v) * t).toString(16)).slice(-2); }).join(""); }
  function f2(n){ return Math.round(n * 100) / 100; }
  function op(s, a){ return s.replace("/>", ' opacity="' + a + '"/>'); }
  /* points round a circle in a wall's plane: on a wall turned left (y = Y, u along x) or turned right (x = X, u along y) */
  function ringY(Y, uc, vc, r, n){ var out = []; n = n || 20; for (var i = 0; i < n; i++){ var a = i / n * Math.PI * 2; out.push([uc + Math.cos(a) * r, Y, vc + Math.sin(a) * r]); } return out; }
  function ringX(X, uc, vc, r, n){ return ringY(0, uc, vc, r, n).map(function(q){ return [X, q[0], q[2]]; }); }
  function hull(pts){
    pts = pts.slice().sort(function(a, b){ return a[0] - b[0] || a[1] - b[1]; });
    var cr = function(o, a, b){ return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }, lo = [], hi = [], i;
    for (i = 0; i < pts.length; i++){ while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], pts[i]) <= 0) lo.pop(); lo.push(pts[i]); }
    for (i = pts.length - 1; i >= 0; i--){ while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], pts[i]) <= 0) hi.pop(); hi.push(pts[i]); }
    return lo.slice(0, -1).concat(hi.slice(0, -1));
  }
  /* a stroke in a color with an ink edge */
  function inked(d, w, c){ return L(d, w + 2) + L(d, w, c); }
  var STEEL = { top: "#EEF2F6", left: "#D9DFE5", right: "#A9B3BE" }, IRON = { top: "#8E98A3", left: "#7A8590", right: "#5E6A76" };
  var WOOD = { top: K.woodLight, left: K.wood, right: K.woodShade };

  /* ------------------------------------------------------------------ the penguins ---------------------------------- */
  var PG = { blk: "#2F3340", hi: "#586078", org: "#F59A2E", yel: "#FFD766" };
  /* a penguin standing in screen space, feet at (x, y), about 17 k tall. o.dir: 0 faces you, 1 looks right, -1 left;
     o.up: flippers raised; o.night; o.nofeet */
  function penguin(x, y, k, o){
    o = o || {};
    var d = o.dir || 0, n = o.night, blk = n ? "#272B3A" : PG.blk, wht = n ? "#D3DBEC" : "#FFFFFF", org = n ? "#D98A3A" : PG.org, s = "", sw = Math.max(.8, 1.1 * k);
    var X = function(a){ return f(x + a * k); }, Y = function(b){ return f(y + b * k); };
    if (!o.nofeet) s += ell(x + (d * 1.2 - 2.5) * k, y - .2 * k, 2.5 * k, 1.15 * k, org, .8) + ell(x + (d * 1.2 + 2.5) * k, y - .2 * k, 2.5 * k, 1.15 * k, org, .8);
    var fl = function(m){
      return o.up ? "M" + X(m * 4.4) + " " + Y(-11.4) + " Q" + X(m * 10) + " " + Y(-15.4) + " " + X(m * 9.8) + " " + Y(-10) + " Q" + X(m * 7) + " " + Y(-8) + " " + X(m * 4.8) + " " + Y(-6.6) + " Z"
        : "M" + X(m * 4.4) + " " + Y(-11.6) + " Q" + X(m * 8.8) + " " + Y(-7.6) + " " + X(m * 7.4) + " " + Y(-2.8) + " Q" + X(m * 5.6) + " " + Y(-4.6) + " " + X(m * 4.6) + " " + Y(-6.6) + " Z";
    };
    if (d <= 0) s += FO(fl(1), blk, sw);
    if (d >= 0) s += FO(fl(-1), blk, sw);
    s += FO("M" + X(-5.2) + " " + Y(-1.6) + " C" + X(-6.6) + " " + Y(-8) + " " + X(-5.2) + " " + Y(-17) + " " + X(0) + " " + Y(-17.4) + " C" + X(5.2) + " " + Y(-17) + " " + X(6.6) + " " + Y(-8) + " " + X(5.2) + " " + Y(-1.6) + " Q" + X(0) + " " + Y(.4) + " " + X(-5.2) + " " + Y(-1.6) + " Z", blk, sw);
    if (!d){
      s += F("M" + X(-3.6) + " " + Y(-1.7) + " C" + X(-4.9) + " " + Y(-6) + " " + X(-4.3) + " " + Y(-10.6) + " " + X(-2.6) + " " + Y(-12) + " Q" + X(0) + " " + Y(-10.6) + " " + X(2.6) + " " + Y(-12) + " C" + X(4.3) + " " + Y(-10.6) + " " + X(4.9) + " " + Y(-6) + " " + X(3.6) + " " + Y(-1.7) + " Q" + X(0) + " " + Y(-.4) + " " + X(-3.6) + " " + Y(-1.7) + " Z", wht);
      s += F("M" + X(-2.8) + " " + Y(-11) + " Q" + X(0) + " " + Y(-9.8) + " " + X(2.8) + " " + Y(-11) + " Q" + X(0) + " " + Y(-8) + " " + X(-2.8) + " " + Y(-11) + " Z", PG.yel, n ? .5 : .85);
      s += circ(x - 2.1 * k, y - 14.3 * k, 1.35 * k, wht) + circ(x + 2.1 * k, y - 14.3 * k, 1.35 * k, wht) + circ(x - 1.9 * k, y - 14.2 * k, .65 * k, INK) + circ(x + 1.9 * k, y - 14.2 * k, .65 * k, INK);
      s += FO("M" + X(-1.5) + " " + Y(-12.9) + " L" + X(0) + " " + Y(-11) + " L" + X(1.5) + " " + Y(-12.9) + " L" + X(0) + " " + Y(-13.7) + " Z", org, .6);
    } else {
      s += F("M" + X(d * 1) + " " + Y(-12.4) + " C" + X(d * 5.4) + " " + Y(-11) + " " + X(d * 5.9) + " " + Y(-5) + " " + X(d * 4.5) + " " + Y(-1.9) + " Q" + X(d * 1.5) + " " + Y(-.5) + " " + X(-d * 1.6) + " " + Y(-1.4) + " C" + X(d * .2) + " " + Y(-5) + " " + X(-d * .4) + " " + Y(-10) + " " + X(d * 1) + " " + Y(-12.4) + " Z", wht);
      s += F("M" + X(d * 1.4) + " " + Y(-12.2) + " Q" + X(d * 4) + " " + Y(-11.6) + " " + X(d * 5) + " " + Y(-9.6) + " Q" + X(d * 2.6) + " " + Y(-9.6) + " " + X(d * 1.4) + " " + Y(-12.2) + " Z", PG.yel, n ? .5 : .85);
      s += ell(x + d * 2.5 * k, y - 14 * k, 2.2 * k, 1.9 * k, wht, 0) + circ(x + d * 2.8 * k, y - 14.2 * k, .7 * k, INK);
      s += FO("M" + X(d * 4.6) + " " + Y(-14.4) + " L" + X(d * 8.6) + " " + Y(-12.8) + " L" + X(d * 4.8) + " " + Y(-11.8) + " Z", org, .7);
      s += FO(fl(-d), blk, sw);
    }
    return s + L("M" + X(-3.4) + " " + Y(-15) + " Q" + X(-1.6) + " " + Y(-16.6) + " " + X(.6) + " " + Y(-16.6), .8 * k, n ? "#4A5270" : PG.hi, .9);
  }
  /* a chick: gray and fluffy, a black cap, a white face */
  function chick(x, y, k, n){
    var X = function(a){ return f(x + a * k); }, Y = function(b){ return f(y + b * k); }, g = n ? "#8C96AA" : "#C3CBD6", sw = Math.max(.8, 1.1 * k);
    var s = ell(x - 1.9 * k, y - .2 * k, 1.9 * k, .9 * k, "#5A5560", .6) + ell(x + 1.9 * k, y - .2 * k, 1.9 * k, .9 * k, "#5A5560", .6);
    s += FO("M" + X(-4.8) + " " + Y(-1.4) + " C" + X(-6.2) + " " + Y(-6) + " " + X(-4.4) + " " + Y(-10) + " " + X(0) + " " + Y(-10.4) + " C" + X(4.4) + " " + Y(-10) + " " + X(6.2) + " " + Y(-6) + " " + X(4.8) + " " + Y(-1.4) + " Q" + X(0) + " " + Y(.4) + " " + X(-4.8) + " " + Y(-1.4) + " Z", g, sw);
    s += F("M" + X(-3) + " " + Y(-1.6) + " Q" + X(-4) + " " + Y(-6) + " " + X(0) + " " + Y(-7.6) + " Q" + X(4) + " " + Y(-6) + " " + X(3) + " " + Y(-1.6) + " Q" + X(0) + " " + Y(-.4) + " " + X(-3) + " " + Y(-1.6) + " Z", n ? "#AAB4C6" : "#E8EDF3");
    s += circ(x, y - 12 * k, 3.9 * k, n ? "#272B3A" : PG.blk, sw) + ell(x, y - 11.5 * k, 2.9 * k, 2.4 * k, n ? "#D3DBEC" : "#FFFFFF", 0);
    return s + circ(x - 1.2 * k, y - 12 * k, .6 * k, INK) + circ(x + 1.2 * k, y - 12 * k, .6 * k, INK) + F("M" + X(-.9) + " " + Y(-10.8) + " L" + X(0) + " " + Y(-9.7) + " L" + X(.9) + " " + Y(-10.8) + " Z", "#3B3540");
  }
  /* a penguin sliding on its belly, head first along ang (degrees on the screen), its middle at (x, y) */
  function pengSlide(x, y, k, ang, n){
    var blk = n ? "#272B3A" : PG.blk, wht = n ? "#D3DBEC" : "#FFFFFF", org = n ? "#D98A3A" : PG.org;
    var s = ell(-10, 1.4, 2.3, 1.1, org, .7) + ell(-9.6, -1, 2.3, 1.1, org, .7);
    s += FO("M-8.6 0 C-8.6 -4.8 -2 -5.8 3 -5.4 C7.4 -5 9.8 -3 9.8 -.4 C9.8 2.4 6 3.4 0 3.4 C-5 3.4 -8.6 2.8 -8.6 0 Z", blk, 1.1);
    s += F("M-7.8 1.2 C-4 2 3 2 6 .2 Q8.4 -1 9.4 .2 C9 2.6 5.4 3.4 0 3.4 C-4.4 3.4 -7.4 2.8 -7.8 1.2 Z", wht);
    s += FO("M2 -3.4 Q-3.4 -3.6 -7 -.4 Q-2.6 .6 2.6 -1 Z", blk, .9) + L("M1 -2.6 Q-3 -2.6 -5.6 -.8", .7, PG.hi, .9);
    s += ell(6.2, -2.3, 1.9, 1.6, wht, 0) + circ(6.6, -2.4, .7, INK) + FO("M8.8 -2.4 L12.8 -1 L9.2 .6 Z", org, .7);
    return '<g transform="translate(' + f(x) + " " + f(y) + ") rotate(" + f(ang) + ") scale(" + f2(k) + ')">' + s + "</g>";
  }
  /* a fish lying in screen space, its head to the left before it is turned */
  function fish(x, y, k, ang, c){
    var s = FO("M-6 0 C-4 -3.4 2.6 -3.6 5.6 -.6 L8.8 -3 Q9.6 0 8.8 3 L5.6 .6 C2.6 3.6 -4 3.4 -6 0 Z", c[0], .9) + F("M-5 .7 C-2 2.8 2.6 2.8 5.2 .9 C2 1.7 -2 1.7 -5 .7 Z", c[1]) + circ(-3.7, -.7, .75, INK) + L("M-1.9 -2 q1 2 0 4", .6, INK, .6);
    return '<g transform="translate(' + f(x) + " " + f(y) + ") rotate(" + f(ang) + ") scale(" + f2(k) + ')">' + s + "</g>";
  }
  function iceC(o){ return o.night ? { top: "#C5D2E8", lit: "#A6B9D8", sh: "#7D94C0", deep: "#5F7AAA", ln: "#56709E" } : { top: "#FFFFFF", lit: "#E7F4FB", sh: "#B6DBF0", deep: "#86C3E6", ln: "#74B3DA" }; }
  /* a block of ice in screen space, its foot at (x, y): a white top, a lit face and a blue one */
  function iceBlock(x, y, w, h, o){
    var c = iceC(o), q = function(a, b){ return f(x + a * w) + " " + f(y - b * h); };
    var s = F("M" + q(-1, .05) + " L" + q(-.78, .82) + " L" + q(.12, .4) + " L" + q(.08, -.14) + " Z", c.lit) + F("M" + q(.08, -.14) + " L" + q(.12, .4) + " L" + q(.92, .64) + " L" + q(1, .06) + " Z", c.sh) + F("M" + q(-.78, .82) + " L" + q(-.08, 1) + " L" + q(.92, .64) + " L" + q(.12, .4) + " Z", c.top);
    s += O("M" + q(-1, .05) + " L" + q(-.78, .82) + " L" + q(-.08, 1) + " L" + q(.92, .64) + " L" + q(1, .06) + " L" + q(.08, -.14) + " Z", 1.3) + L("M" + q(-.78, .82) + " L" + q(.12, .4) + " L" + q(.92, .64) + " M" + q(.12, .4) + " L" + q(.08, -.14), .9, INK, .55);
    return s + L("M" + q(-.6, .5) + " L" + q(-.44, .14) + " M" + q(.5, .42) + " L" + q(.56, .12), .8, c.ln, .9);
  }

  /* ------------------------------------------------------------------ the home: a polar research station ------------ */
  var ST = { x0: 2.8, x1: 8.3, y0: 3.5, y1: 8.1, zl: .95, zt: 3.75 };
  /* a porthole with a white bolted rim, on the wall turned left ("y") or right ("x") */
  function port(face, plane, uc, vc, r, night){
    var ring = face === "y" ? ringY : ringX, c = face === "y" ? P(uc, plane, vc) : P(plane, uc, vc), glass = D(ring(plane, uc, vc, r, 18)), s;
    s = FO(D(ring(plane, uc, vc, r + .16, 20)), face === "y" ? "#F7F9FB" : "#D3DBE3", 1.4) + FO(glass, night ? K.lit : face === "y" ? K.glassDay : K.glass, 1.1);
    if (!night) s += L("M" + f(c[0] - 2.6) + " " + f(c[1] - .4) + " l2.2 -2.2", 1.2, "#FFFFFF");
    return { s: s, lights: night ? T.glowAt(c[0], c[1], 9) + FO(glass, K.lit, 1.1) : "" };
  }
  /* snow hanging over an edge from a to b: a scalloped lip */
  function drip(a, b, n, dz){
    var pa = P(a[0], a[1], a[2]), pb = P(b[0], b[1], b[2]), d = "M" + f(pa[0]) + " " + f(pa[1]) + " L" + f(pb[0]) + " " + f(pb[1]);
    for (var k = n - 1; k >= 0; k--){ var t = k / n, tm = (k + .5) / n; d += " Q" + f(pa[0] + (pb[0] - pa[0]) * tm) + " " + f(pa[1] + (pb[1] - pa[1]) * tm + (k % 2 ? dz : dz * .6) * 2) + " " + f(pa[0] + (pb[0] - pa[0]) * t) + " " + f(pa[1] + (pb[1] - pa[1]) * t); }
    return d + " Z";
  }
  var homes = {
    "polar-station": {
      note: "A bright red research module on steel legs: porthole windows, metal steps to the door, and a radome, a radio mast, a solar panel and a weather vane on its white roof",
      ups: ["flag", "paint"], upn: { flag: "A Timmy flag on the roof", paint: "Module paint" },
      door: [5.5, 9.1], brush: [8.0, 9.4], statue: [3.15, 9.55], spots: { door: [6.5, 10.3] }, h: 8.0,
      eaves: [[ST.x0, ST.y1 + .14, ST.zt + .12], [ST.x1, ST.y1 + .14, ST.zt + .12], 4], foot: [ST.x0, ST.y0, ST.x1 + .4, ST.y1], base: [[5.2, 8.95], [5.8, 8.95]], block: [2.5, 3.1, 9.4, 9.2],
      draw: function(o){
        var u = o.up || {}, n = o.night, sn = o.snow, bp = o.paint && o.paint !== "cream" && T.BOLD[o.paint] ? T.BOLD[o.paint] : { c: "#EA5241", s: "#C33C2F" }, s = "", lights = "", i, w;
        var x0 = ST.x0, x1 = ST.x1, y0 = ST.y0, y1 = ST.y1, zl = ST.zl, zt = ST.zt, zr = zt + .16, steel = n ? "#B9C2CC" : "#D9DFE5";
        var wy = function(a, b, c, d){ return D(onY(y1, rectUV(a, b, c, d))); }, wx = function(a, b, c, d){ return D(onX(x1, rectUV(a, b, c, d))); };
        /* the shade under the module */
        s += F(D([[x0 + .4, y0 + .7, 0], [x1 + .55, y0 + .7, 0], [x1 + .55, y1 + .5, 0], [x0 + .4, y1 + .5, 0]]), "#1B2A3A", .17);
        /* the legs: steel posts on wide pads, cross braces between them; the side row first, then the front row */
        var leg = function(cx, cy){
          return (sn ? ell.apply(null, P(cx + .05, cy + .05, 0).concat([6.4, 2.6, "#FFFFFF", 0])) : "") + box(cx - .27, cy - .27, 0, .54, .54, .1, IRON, { sw: 1.1, si: .6 }) + box(cx - .12, cy - .12, .1, .24, .24, zl - .1, STEEL, { sw: 1.2, si: .7 });
        };
        var brace = function(a, b){ var d = D([[a[0], a[1], .18], [b[0], b[1], zl - .1]], true) + D([[a[0], a[1], zl - .1], [b[0], b[1], .18]], true); return L(d, 2.8) + L(d, 1.2, "#C9D2DA"); };
        var xl = x1 - .36, yl = y1 - .36, sy = [y0 + .36, 5.8], fx = [x0 + .36, 4.25, 6.75, xl];
        s += brace([xl, sy[0]], [xl, sy[1]]) + brace([xl, sy[1]], [xl, yl]);
        sy.forEach(function(y){ s += leg(xl, y); });
        s += brace([fx[0], yl], [fx[1], yl]) + brace([fx[2], yl], [fx[3], yl]);
        fx.forEach(function(x){ s += leg(x, yl); });
        /* the module on its skid frame: red panels, a darker foot, a white band under the roof */
        s += box(x0, y0, zl - .16, x1 - x0, y1 - y0, .16, IRON, { sw: 1.4, si: .9 });
        s += F(wy(x0, x1, zl, zt), bp.c) + F(wx(y0, y1, zl, zt), bp.s);
        s += F(wy(x0, x1, zl, zl + .3), mix(bp.c, INK, .24)) + F(wx(y0, y1, zl, zl + .3), mix(bp.s, INK, .24));
        s += F(wy(x0, x1, zt - .46, zt - .16), "#FFFDF6") + F(wx(y0, y1, zt - .46, zt - .16), "#E3DCCB");
        var seam = "", q;
        for (q = x0 + 1.1; q < x1 - .3; q += 1.1) if (Math.abs(q - 5.5) > .7) seam += D(onY(y1, [[q, zl + .3], [q, zt - .46]]), true) + " ";
        for (q = y0 + .92; q < y1 - .3; q += .92) seam += D(onX(x1, [[q, zl + .3], [q, zt - .46]]), true) + " ";
        s += L(seam, .8, INK, .28) + L(D(onY(y1, [[x0, zl + .3], [x1, zl + .3]]), true) + D(onX(x1, [[y0, zl + .3], [y1, zl + .3]]), true) + D(onY(y1, [[x0, zt - .46], [x1, zt - .46]]), true) + D(onX(x1, [[y0, zt - .46], [y1, zt - .46]]), true), .8, INK, .4);
        s += O(wy(x0, x1, zl, zt)) + O(wx(y0, y1, zl, zt));
        if (!n) s += T.HI(D(onY(y1, [[x0 + .25, zt - .7], [x0 + .25, zl + 1.2]]), true), 1.6);
        /* the portholes: two in front, two on the side, and the station's badge (a tooth) where a third would be */
        [3.72, 7.38].forEach(function(x){ w = port("y", y1, x, zl + 1.5, .47, n); s += w.s; lights += w.lights; });
        [4.5, 5.9].forEach(function(y){ w = port("x", x1, y, zl + 1.5, .47, n); s += w.s; lights += w.lights; });
        var bd = P(x1, 7.22, zl + 1.5);
        s += FO(D(ringX(x1, 7.22, zl + 1.5, .56, 20)), "#F4F7FA", 1.3) + FO(D(ringX(x1, 7.22, zl + 1.5, .42, 18)), "#3F8FCB", 1) + T.tinyTooth(bd[0], bd[1] + .3, .62, "#FFFFFF");
        /* the door: a pale hatch with a round window and a bar handle, a lamp over it */
        var hatch = D(onY(y1, [[5.03, zl + .05], [5.97, zl + .05], [5.97, zl + 1.86], [5.82, zl + 2.02], [5.18, zl + 2.02], [5.03, zl + 1.86]])), dwin = D(ringY(y1, 5.5, zl + 1.42, .25, 16));
        s += FO(wy(4.9, 6.1, zl, zl + 2.14), "#7A8590", 1.4) + FO(hatch, "#E8EEF3", 1.3) + F(D(onY(y1, [[5.03, zl + .05], [5.97, zl + .05], [5.97, zl + .5], [5.03, zl + .5]])), "#C9D5DF") + L(hatch, 1.3);
        s += FO(D(ringY(y1, 5.5, zl + 1.42, .34, 18)), "#A9B3BE", 1) + FO(dwin, n ? K.lit : K.glassDay, 1) + L(D(onY(y1, [[5.8, zl + .78], [5.8, zl + 1.12]]), true), 2.2) + L(D(onY(y1, [[5.14, zl + .7], [5.5, zl + .7]]), true), .9, INK, .45);
        var lp = P(5.5, y1, zl + 2.42), lamp = "M" + f(lp[0] - 3) + " " + f(lp[1] - 1.4) + " h6 l-1 3 h-4 z";
        s += FO(lamp, n ? K.litHot : "#FFF3C4", 1) + L("M" + f(lp[0] - 3.6) + " " + f(lp[1] - 1.6) + " h7.2", 1.6);
        if (n){ var dc = P(5.5, y1, zl + 1.42); lights += T.glowAt(dc[0], dc[1], 7) + FO(dwin, K.lit, 1) + T.glowAt(lp[0], lp[1] + 3, 12) + FO(lamp, K.litHot, 1); }
        /* fuel drums and a crate by the side legs */
        s += cyl(9.0, 4.2, 0, .27, .72, .27, n ? "#3F78A8" : "#4F93C9", n ? "#2F5E88" : "#3A76A8", n ? "#5A8FBC" : "#7FB8E0", { sw: 1.3, si: .8 }) + L(D([[8.74, 4.36, .26], [9.0, 4.47, .26], [9.2, 4.38, .26]], true) + D([[8.74, 4.36, .5], [9.0, 4.47, .5], [9.2, 4.38, .5]], true), .8, INK, .5);
        s += cyl(9.02, 4.82, 0, .27, .72, .27, n ? "#C99A2E" : "#F2C230", n ? "#A67C1E" : "#D4A21C", n ? "#D9B04A" : "#FFE27A", { sw: 1.3, si: .8 }) + L(D([[8.76, 4.98, .26], [9.02, 5.09, .26], [9.22, 5.0, .26]], true) + D([[8.76, 4.98, .5], [9.02, 5.09, .5], [9.22, 5.0, .5]], true), .8, INK, .5);
        s += box(8.72, 5.45, 0, .52, .52, .46, WOOD, { sw: 1.3, si: .8 }) + L(D(onX(9.24, [[5.5, .05], [5.92, .41]]), true) + D(onY(5.97, [[8.77, .41], [9.19, .05]]), true), .8, K.woodShade);
        if (sn) s += ell.apply(null, P(9.0, 4.2, .74).concat([2.6, 1.3, "#FFFFFF", 0])) + ell.apply(null, P(9.02, 4.82, .74).concat([2.6, 1.3, "#FFFFFF", 0])) + ell.apply(null, P(8.98, 5.7, .48).concat([4, 1.6, "#FFFFFF", 0]));
        /* the landing at the door, the steps down from it and their yellow handrails */
        var sz = zl - .04, rail = "#F2C230";
        [[4.9, 8.8], [6.1, 8.8]].forEach(function(t){ s += box(t[0] - .06, t[1] - .06, 0, .12, .12, zl - .16, STEEL, { sw: 1, si: .6 }); });
        s += box(4.8, y1, zl - .16, 1.4, .8, .12, STEEL, { sw: 1.3, si: .8 });
        var gr = ""; for (i = 1; i < 6; i++) gr += D([[4.8 + i * .233, y1, sz], [4.8 + i * .233, y1 + .8, sz]], true) + " ";
        s += L(gr, .7, "#8E98A3") + L(D([[4.8, y1 + .4, sz], [6.2, y1 + .4, sz]], true), .7, "#8E98A3");
        s += inked(D([[4.92, 8.9, zl - .16], [4.92, 9.98, .02]], true), 1.5, "#A9B3BE");
        for (i = 0; i < 3; i++) s += box(4.92, 8.9 + i * .36, zl * (3 - i) / 4 - .1, 1.16, .32, .1, STEEL, { sw: 1.2, si: .7 });
        s += inked(D([[6.08, 8.9, zl - .16], [6.08, 9.98, .02]], true), 1.5, "#A9B3BE");
        var post = function(x, y, z0, z1){ var d = D([[x, y, z0], [x, y, z1]], true); return L(d, 2.8) + L(d, 1.3, rail); };
        var hand = function(list){ var d = D(list, true); return L(d, 3.2) + L(d, 1.6, rail); };
        s += post(4.86, y1 + .08, sz, sz + .82) + post(4.86, 8.86, sz, sz + .82) + post(4.92, 9.94, 0, .84) + hand([[4.86, y1 + .08, sz + .82], [4.86, 8.86, sz + .82], [4.92, 9.94, .84]]);
        s += post(6.08, 8.92, zl * .75, sz + .82) + post(6.08, 9.94, 0, .84) + hand([[6.08, 8.92, sz + .82], [6.08, 9.94, .84]]);
        /* the roof: a white slab with a lip; snow lies on it and hangs over its edges */
        s += box(x0 - .14, y0 - .14, zt, x1 - x0 + .28, y1 - y0 + .28, .16, { top: sn ? "#FFFFFF" : "#E3EAF0", left: "#F4F7FA", right: "#B9C4CF" }, { sw: 1.8, si: 1.1 });
        if (!sn) s += L(D([[x0 + .2, y0 + .2, zr], [x1 - .2, y0 + .2, zr], [x1 - .2, y1 - .2, zr], [x0 + .2, y1 - .2, zr]]), .8, INK, .22);
        else s += FO(drip([x0 - .14, y1 + .14, zr], [x1 + .14, y1 + .14, zr], 9, 2.1), "#FFFFFF", 1.2) + FO(drip([x1 + .14, y1 + .14, zr], [x1 + .14, y0 - .14, zr], 7, 2.1), "#EEF4FA", 1.2);
        /* the radome on its ring */
        s += cyl(4.05, 4.9, zr, .6, zr + .2, .6, "#C9D2DA", "#A9B3BE", "#C9D2DA", { sw: 1.3, si: .8 }) + T.dome(4.05, 4.9, zr + .2, .82, .86, n ? "#DDE5F0" : "#FFFFFF", n ? "#B4C3DC" : "#D3DFEB", { sw: 1.6 });
        var rd = P(4.05, 4.9, zr + .2), rx = rd[0], ry = rd[1];
        s += L("M" + f(rx - 9.4) + " " + f(ry - 4.6) + " Q" + f(rx) + " " + f(ry - 1) + " " + f(rx + 9.4) + " " + f(ry - 4.6) + " M" + f(rx - 4) + " " + f(ry + 3.6) + " Q" + f(rx - 5.4) + " " + f(ry - 5) + " " + f(rx - 1) + " " + f(ry - 11.4) + " M" + f(rx + 4.4) + " " + f(ry + 3.4) + " Q" + f(rx + 6) + " " + f(ry - 5) + " " + f(rx + 2) + " " + f(ry - 11.2), .8, INK, .3);
        /* the windsock on its pole (the Timmy flag takes the pole) */
        if (u.flag) s += T.flagOn(3.3, 7.5, zr, 2.3);
        else {
          var wb = P(3.3, 7.5, zr), wt = P(3.3, 7.5, zr + 2.2), sock = "";
          s += inked(seg(wb, wt), 1.4, steel) + circ(wt[0], wt[1] - 1, 1.5, K.gold, .8);
          for (i = 0; i < 4; i++){ var a0 = i * 3.6, t0 = 4.4 - i * .7, t1 = 4.4 - (i + 1) * .7; sock += F("M" + f(wt[0] + 1 + a0) + " " + f(wt[1] + 5.4 - t0) + " L" + f(wt[0] + 4.6 + a0) + " " + f(wt[1] + 5.9 - t1) + " L" + f(wt[0] + 4.6 + a0) + " " + f(wt[1] + 5.9 + t1) + " L" + f(wt[0] + 1 + a0) + " " + f(wt[1] + 5.4 + t0) + " Z", i % 2 ? "#FFFFFF" : "#F5852E"); }
          s += G("tp-flag", sock + O("M" + f(wt[0] + 1) + " " + f(wt[1] + 1) + " L" + f(wt[0] + 15.4) + " " + f(wt[1] + 4.3) + " L" + f(wt[0] + 15.4) + " " + f(wt[1] + 7.5) + " L" + f(wt[0] + 1) + " " + f(wt[1] + 9.8) + " Z", 1.2));
        }
        /* the radio mast: a lattice tower, guyed to the roof, crossbars and a red beacon on top */
        var mb = P(7.3, 4.35, zr), mx = mb[0], my = mb[1], lat = "M" + f(mx - 4.2) + " " + f(my + 1) + " L" + f(mx - .9) + " " + f(my - 27) + " M" + f(mx + 4.2) + " " + f(my + 1) + " L" + f(mx + .9) + " " + f(my - 27), zz = "";
        for (i = 0; i < 5; i++){ var ya = my - 1 - i * 5.2, wa = 3.9 - i * .62, wc = 3.9 - (i + 1) * .62; zz += "M" + f(mx - wa) + " " + f(ya) + " L" + f(mx + wc) + " " + f(ya - 5.2) + " L" + f(mx - wc) + " " + f(ya - 5.2) + " "; }
        var g1 = P(x1 - .15, y0 + .1, zr), g2 = P(6.0, 5.9, zr), g3 = P(8.1, 5.6, zr);
        s += L(seg([mx, my - 25], g1) + " " + seg([mx, my - 25], g2) + " " + seg([mx, my - 25], g3), .7, INK, .45);
        s += L(lat, 3) + L(zz, 1, INK, .8) + L(lat, 1.3, steel) + inked("M" + f(mx) + " " + f(my - 27) + " V" + f(my - 39), 1.3, steel) + inked("M" + f(mx - 5.4) + " " + f(my - 31) + " h10.8 M" + f(mx - 3.6) + " " + f(my - 34.6) + " h7.2", 1, steel);
        s += circ(mx, my - 40.6, 2.1, n ? "#FF6A5E" : K.red, 1);
        if (n) lights += '<g class="tp-twinkle">' + op(circ(mx, my - 40.6, 8, "#FF6A5E", 0), .35) + circ(mx, my - 40.6, 2.1, "#FF8A7E", 1) + "</g>";
        if (sn) s += ell(mx, my + 1.4, 6, 2, "#FFFFFF", 0);
        /* the solar panel, tilted to the front on its struts */
        var pnl = [[5.0, 7.45, zr + .12], [6.55, 7.45, zr + .12], [6.55, 6.75, zr + .86], [5.0, 6.75, zr + .86]], pg = "";
        s += L(D([[5.1, 6.75, zr + .86], [5.1, 6.6, zr]], true) + D([[6.45, 6.75, zr + .86], [6.45, 6.6, zr]], true), 2.6) + F(D([[6.55, 7.45, zr + .12], [6.55, 6.75, zr + .86], [6.55, 6.75, zr]]), "#5E6A76") + FO(D(pnl), n ? "#27446E" : "#2F64A8", 1.4);
        for (i = 1; i < 5; i++) pg += D([[5.0 + i * .31, 7.45, zr + .12], [5.0 + i * .31, 6.75, zr + .86]], true) + " ";
        s += L(pg + D([[5.0, 7.1, zr + .49], [6.55, 7.1, zr + .49]], true), .7, "#BFE0F7", .75) + (n ? "" : T.HI(D([[5.12, 7.3, zr + .28], [5.4, 6.95, zr + .65]], true), 1.2));
        if (sn) s += L(D([[5.0, 6.75, zr + .88], [6.55, 6.75, zr + .88]], true), 2, "#FFFFFF");
        /* the weather vane: an anemometer's three cups over a red arrow */
        var vb = P(7.75, 7.5, zr), vx = vb[0], vy = vb[1];
        s += inked("M" + f(vx) + " " + f(vy) + " V" + f(vy - 13), 1.2, steel) + inked("M" + f(vx - 5) + " " + f(vy - 6.4) + " h9", 1, K.red) + FO("M" + f(vx + 3.6) + " " + f(vy - 8.6) + " l4 2.2 -4 2.2 z", K.red, .7) + FO("M" + f(vx - 4.6) + " " + f(vy - 6.4) + " l-3 -2.6 v5.2 z", K.red, .7);
        s += L("M" + f(vx - 5) + " " + f(vy - 13) + " h10", 2.4) + L("M" + f(vx - 5) + " " + f(vy - 13) + " h10", 1, steel) + circ(vx - 5.4, vy - 13, 1.7, "#F4F7FA", .9) + circ(vx + 5.4, vy - 13, 1.7, "#F4F7FA", .9) + circ(vx, vy - 14.2, 1.7, "#F4F7FA", .9);
        return { body: s, lights: lights };
      }
    }
  };

  /* ------------------------------------------------------------------ the scene: iceberg bay ------------------------ */
  /* farLift 0: the backdrop is drawn where it shows, over the hill's crest (y 128 at the picture's edges, 78 in the middle) */
  function tinyPeng(x, y, k, d, n){
    return ell(x, y - 3.2 * k, 1.9 * k, 3.3 * k, n ? "#1C2030" : "#2B2E3C", 0) + ell(x + d * .5 * k, y - 2.6 * k, 1.15 * k, 2.3 * k, n ? "#C9D3E6" : "#FFFFFF", 0) + F("M" + f(x + d * 1.2 * k) + " " + f(y - 5.4 * k) + " l" + f(d * 1.9 * k) + " " + f(.5 * k) + " l" + f(-d * 1.9 * k) + " " + f(.6 * k) + " z", n ? "#C98A3A" : PG.org);
  }
  /* a seal lying on the snow in screen space, its head to the right */
  function seal(x, y, k, n){
    var q = function(a, b){ return f(x + a * k) + " " + f(y + b * k); }, c = n ? ["#7E8698", "#99A2B4", "#636B7E"] : ["#A6AFBB", "#CBD2DA", "#858E9C"];
    var body = "M" + q(-15, -1) + " C" + q(-13, -6.6) + " " + q(-5, -9.6) + " " + q(3, -8.8) + " C" + q(7, -8.4) + " " + q(9.6, -11.6) + " " + q(13.6, -10.8) + " C" + q(18, -9.8) + " " + q(18.4, -4.6) + " " + q(15, -3) + " C" + q(12, -1.4) + " " + q(10, .6) + " " + q(4, .8) + " C" + q(-3, 1) + " " + q(-10, 1.2) + " " + q(-15, -1) + " Z";
    var s = FO("M" + q(-14, -2) + " Q" + q(-19, -6) + " " + q(-21, -3.4) + " Q" + q(-18.6, -1.6) + " " + q(-20.4, .8) + " Q" + q(-16, 1.4) + " " + q(-13.6, -.4) + " Z", c[2], 1.1);
    s += FO(body, c[0], 1.3) + F("M" + q(-12, .2) + " C" + q(-4, -2.4) + " " + q(6, -2.6) + " " + q(13.6, -5.4) + " C" + q(14.6, -3.4) + " " + q(11, .4) + " " + q(4, .8) + " C" + q(-3, 1) + " " + q(-8, 1) + " " + q(-12, .2) + " Z", c[1]);
    s += FO("M" + q(3, -1) + " Q" + q(5.6, 2.6) + " " + q(9.6, 2.2) + " Q" + q(8.6, -.6) + " " + q(6, -1.8) + " Z", c[2], 1);
    s += circ(x + 13.4 * k, y - 8 * k, .9 * k, INK) + circ(x + 17.4 * k, y - 6.6 * k, .8 * k, INK) + L("M" + q(16.6, -5.4) + " l" + f(3 * k) + " " + f(-.6 * k) + " M" + q(16.6, -5) + " l" + f(3 * k) + " " + f(.6 * k), .6, INK, .7);
    return s + circ(x - 6 * k, y - 5.6 * k, .7 * k, c[2]) + circ(x - 2 * k, y - 6.6 * k, .6 * k, c[2]) + circ(x + 2.4 * k, y - 5.4 * k, .7 * k, c[2]) + circ(x - 9 * k, y - 3.4 * k, .6 * k, c[2]);
  }
  /* a route flag: a thin cane with a small plain pennant */
  function routeFlag(x, y, h, col){
    return L("M" + f(x) + " " + f(y) + " L" + f(x + 1) + " " + f(y - h), 2.4) + L("M" + f(x) + " " + f(y) + " L" + f(x + 1) + " " + f(y - h), 1, "#D9B36A") + G("tp-flag", FO("M" + f(x + 1) + " " + f(y - h) + " l8 2.6 -7.6 3 z", col, 1));
  }
  var SNOW = ["#F8FCFF", "#E6F1FA", "#D2E5F3", "#B2D0E8"], NSNOW = ["#C6D4EA", "#B1C1DC", "#9CAECC", "#8092B4"];
  var scenes = {
    "iceberg-bay": T.hillScene({
      note: "Blue-white icebergs in dark polar water under a pale sky, a far ice shelf, penguins on a floe and a whale's tail; snow, penguins and a seal round the yard",
      path: "snow", skirt: "snow", lamp: "iron", grade: ["#BFE3F7", .06], snowy: true, farLift: 0,
      /* where the tree would stand: the pole's marker, a striped post with a mirrored ball, two route flags by it */
      tree: function(b, o){
        var x = b[0], y = b[1] + 2, n = o.night, s = "", i, st = "";
        s += ell(x, y + .6, 9, 3, "#FFFFFF", 0) + routeFlag(x - 13, y + 2, 20, n ? "#3F78A8" : "#3FA7E0") + routeFlag(x + 12, y + 3, 17, n ? "#C9A23A" : "#F2C230");
        var post = "M" + f(x - 2.4) + " " + f(y) + " v-29 h4.8 v29 z";
        for (i = 0; i < 5; i++) st += "M" + f(x - 2.4) + " " + f(y - 1.6 - i * 5.8) + " l4.8 -2.9 v-2.9 l-4.8 2.9 z ";
        s += F(post, n ? "#D3DBEC" : "#FFFFFF") + F(st, n ? "#B8433F" : K.red) + O(post, 1.4);
        s += circ(x, y - 34.6, 6.4, n ? "#9FB0CC" : "#DCE6EE", 1.5) + F("M" + f(x - 6) + " " + f(y - 33) + " q6 3.4 12 0 q-1.6 4.8 -6 4.8 q-4.4 0 -6 -4.8 z", n ? "#8092B4" : "#A9C3D9", .9) + L("M" + f(x - 3.8) + " " + f(y - 37) + " q1.4 -2.4 3.8 -2.8", 1.6, "#FFFFFF", .9);
        var lump = function(dx, dy, r){ return ell(x + dx, y + dy, r, r * .7, "#FFFFFF", .9); };
        return { s: s, bits: G("tp-drop", lump(-5, -36, 2.4) + lump(4, -32, 2) + lump(-1, -28, 1.6)) };
      },
      ground: function(o){ return o.night ? NSNOW : SNOW; },
      sky: function(o){
        if (o.night){
          var au = F("M36 58 Q110 18 190 42 Q262 62 364 26 L364 38 Q262 76 190 55 Q110 32 36 72 Z", "#7CF5B0", .2) + F("M36 44 Q120 10 200 30 Q270 46 364 14 L364 22 Q270 56 200 39 Q120 20 36 54 Z", "#6FD9E8", .14);
          return T.bands(["#0C1438", "#111C4A", "#17265C", "#1E326E", "#273F80", "#314C90"], 0, 72) + au + T.starField(31, 28, 62) + T.moon(142, 30);
        }
        var streak = function(x, y, w){ return FO("M" + f(x) + " " + f(y) + " q" + f(w * .2) + " -4.4 " + f(w * .45) + " -2.6 q" + f(w * .25) + " -3.8 " + f(w * .55) + " 1 q" + f(-w * .5) + " 3.4 " + f(-w) + " 1.6 z", "#FFFFFF", 1.1); };
        var halo = '<circle cx="142" cy="30" r="23" fill="none" stroke="#FFFFFF" stroke-width="1.6" opacity=".55"/>' + op(circ(142, 30, 17, "#FFF6D6", 0), .5);
        return T.bands(["#A6D7F2", "#B8DFF4", "#CAE8F6", "#DCF0F7", "#EDF5F3", "#FBF2E4"], 0, 72) + halo + T.sun(142, 30) + streak(212, 22, 44) + T.cloud(262, 20, .55) + streak(58, 18, 30);
      },
      far: function(o){
        var n = o.night, c = iceC(o), sea = n ? ["#152E57", "#1C3B6A", "#2A548E"] : ["#2B6AA2", "#397EB5", "#69ABD6"], s = "", i;
        /* the bay: dark water, lighter toward the horizon */
        s += F("M0 66 H400 V220 H0 Z", sea[0]) + F("M0 66 H400 V70.6 H0 Z", sea[2]) + F("M0 70.6 H400 V79 H0 Z", sea[1]);
        /* far peaks and the ice shelf along the horizon */
        s += '<g opacity="' + (n ? ".8" : ".9") + '">' + FO("M126 66 L142 55 L152 60 L166 49 L180 58 L196 52 L210 60 L224 50 L238 58 L252 54 L272 66 Z", c.sh, 1) + F("M166 49 L172 54 L167 53.4 L163 56 L160 53.6 Z M224 50 L230 55 L225 54.4 L221 57 L218 54.6 Z M196 52 L200 55.4 L196 55 L193 57 Z", c.top) + "</g>";
        s += FO("M88 66 V61.4 Q124 59 166 60.6 Q212 59.2 252 60.8 Q290 59.4 322 62 V66 Z", c.top, 1.1) + F("M88 66 V63.6 Q124 61.6 166 63.2 Q212 61.8 252 63.4 Q290 62 322 64.4 V66 Z", c.sh);
        s += L("M0 66 H400", 1, INK, .35);
        s += G("tp-water", L("M112 73 h7 M150 75 h6 M226 74 h8 M262 72 h6 M92 81 h8 M286 80 h7 M62 99 h8 M328 92 h8 M54 116 h7 M338 110 h7", 1.1, sea[2], .9));
        /* small bergs out in the bay */
        s += FO("M114 77 L118 70 L124 67.6 L129 72 L133 77 Z", c.lit, 1) + F("M124 67.6 L129 72 L133 77 L125 77 Z", c.sh) + FO("M272 76 L276 71 L281 69.6 L288 76 Z", c.lit, 1) + F("M281 69.6 L288 76 L281 76 Z", c.sh);
        /* the tall pinnacled iceberg on the left: lit faces to the left, blue ones to the right, a glow where it goes under */
        s += F("M42 94 Q75 101 110 94 L106 99 Q75 106 46 99 Z", n ? "#3A6E9C" : "#7FD0E6", .85) + F("M52 99 L66 114 L76 122 L88 110 L100 99 Z", sea[2], .3);
        var berg = "M44 94 L50 75 L58 69 L63 47 L74 31 L83 41 L87 57 L95 50 L101 67 L108 94 Z";
        s += F(berg, c.lit) + F("M74 31 L83 41 L87 57 L86 94 L73 94 L70 60 Z", c.sh) + F("M95 50 L101 67 L108 94 L97 94 Z", c.sh) + F("M63 47 L74 31 L70 60 L60 70 Z", c.top) + F("M50 75 L58 69 L60 70 L54 94 L44 94 Z", c.top, .7) + F("M87 57 L95 50 L97 94 L86 94 Z", c.lit);
        s += L("M70 60 L73 94 M60 70 L62 94 M87 57 L86 94 M54 84 L66 80 M76 70 L84 74 M90 76 L99 72", .9, c.ln, .85) + O(berg, 1.4) + L("M44 94 H108", 1.1, c.ln);
        /* the flat-topped iceberg on the right, a blue cave at its waterline */
        s += F("M288 91 Q326 98 366 91 L366 96 Q326 103 290 96 Z", n ? "#3A6E9C" : "#7FD0E6", .85);
        var tab = "M290 91 L293 57 L310 49.6 L352 44.4 L366 47 L366 91 Z";
        s += F(tab, c.lit) + F("M338 52.6 L366 47 L366 91 L338 91 Z", c.sh) + F("M293 57 L310 49.6 L352 44.4 L366 47 L338 52.6 Z", c.top);
        var str = ""; [298, 305, 313, 321, 330].forEach(function(x, k){ str += "M" + x + " " + f(57.4 - (x - 293) * .1 + (k % 2 ? 4 : 1)) + " V" + (k % 2 ? 86 : 91) + " "; }); [345, 353, 360].forEach(function(x, k){ str += "M" + x + " " + f(52 - (x - 338) * .2 + 2) + " V" + (k % 2 ? 84 : 91) + " "; });
        s += L(str, .9, c.ln, .7) + L("M292 66 L338 61.6 L366 56.4 M291 78 L338 74 L366 69.6", .8, c.ln, .55);
        s += FO("M303 91 Q304 79 311 78.6 Q318 79 319 91 Z", c.deep, 1) + F("M307 91 Q308 83 311 82.6 Q314 83 315 91 Z", sea[0], .8);
        s += O(tab, 1.4) + L("M293 57 L338 52.6 L366 47 M338 52.6 V91", 1, INK, .6) + L("M290 91 H366", 1.1, c.ln);
        /* a floe with a line of penguins, and a whale's tail going down */
        s += FO("M43 110 Q58 105.6 73 108 L75 110.4 Q58 113.4 43 113 Z", c.top, 1) + F("M43 111.6 Q58 112.6 75 110.4 Q58 113.4 43 113 Z", c.sh);
        [[49, 108.6, 1.05, 1], [55, 107.8, 1.2, 1], [61, 107.6, 1, -1], [66.6, 108, 1.15, 1]].forEach(function(q){ s += tinyPeng(q[0], q[1], q[2], q[3], n); });
        var wh = n ? "#22304E" : "#35506E";
        s += op(ell(334, 103.6, 9, 2.4, "#FFFFFF", 0), .5) + FO("M331.4 103.6 C332.4 98 332 95 325.4 92 C330 89.6 334 92 335 96 C336 92 340 89.6 344.6 92 C338 95 337.6 98 338.6 103.6 Z", wh, 1.1) + L("M329 94 q3 .4 5 3.4", .8, n ? "#4A5E82" : "#6E8CAE", .8) + L("M327 104 q3 -1.6 6 0 M337 104.4 q3 -1.6 6 0", 1, "#FFFFFF", .8);
        return s;
      },
      flat: function(o, on){
        var c = o.night ? "#8496B8" : "#B5D2E8", ice = o.night ? "#A9BDDC" : "#D6ECF8";
        return T.scatter(211, 30, on, function(sx, sy, i){ return i % 3 ? L("M" + f(sx - 5) + " " + f(sy) + " q5 -2.4 10 0", 1.1, c, .8) : ell(sx, sy, 3.2, 1.3, o.night ? "#B1C1DC" : "#E6F1FA", 0); }).join("") +
          T.scatter(213, 6, on, function(sx, sy, i){ return F(lumps(sx, sy, 6 + i % 3, 40 + i, 8, .42), ice, .8) + L("M" + f(sx - 3) + " " + f(sy - .6) + " l3 1 2.4 -1.2", .7, "#FFFFFF", .9); }).join("") +
          T.scatter(214, 5, on, function(sx, sy){ var d = ""; for (var k = 0; k < 4; k++) d += "M" + f(sx + k * 5) + " " + f(sy - k * 2.2 + (k % 2 ? 1.6 : 0)) + " l1.6 -.6 "; return L(d, 1.4, c, .9); }).join("");
      },
      props: function(o, on){
        /* set by hand round the yard: [x, y on the plot, what, size] */
        var n = o.night, out = [], cols = n ? ["#B8433F", "#3F78A8", "#C9A23A"] : [K.red, "#3FA7E0", "#F2C230"];
        [[-3.2, 12.6, 1, 1], [17.4, 4.2, 0, 1.2], [12.4, 19.6, 0, 1.1], [13.6, -2.4, 1, .8], [19.6, 11.4, 4, 1], [-2.8, 8.6, 3, 1.1], [16.4, 15.6, 2, 1], [3.2, 17.4, 5, 1.1],
          [18.4, 8.4, 1, 1.1], [8.2, 19.6, 1, .9], [21, 6.4, 3, 1], [16.4, .6, 2, .9], [5.6, 19.4, 3, 1.15]].forEach(function(q, i){
          var a = P(q[0], q[1], 0), sx = a[0], sy = a[1], k = q[2], z = q[3], s;
          if (!on(sx, sy, q[0], q[1])) return;
          if (k === 0) s = ell(sx + 2, sy + 1, 17 * z, 3.4, "#1B2A3A", 0, .1) + penguin(sx - 9 * z, sy - 1, 1.1 * z, { dir: 1, night: n }) + penguin(sx + 9 * z, sy, 1.15 * z, { dir: -1, night: n, up: true }) + penguin(sx, sy + 2, 1.25 * z, { night: n });
          else if (k === 1) s = ell(sx + 2, sy + 1, 15 * z, 3, "#1B2A3A", 0, .1) + iceBlock(sx - 5 * z, sy - 1, 8 * z, 13 * z, o) + iceBlock(sx + 7 * z, sy + 1, 6 * z, 8 * z, o) + ell(sx - 2, sy + 2, 9 * z, 2, "#FFFFFF", 0);
          else if (k === 2) s = routeFlag(sx - 8, sy, 19 * z, cols[i % 3]) + routeFlag(sx + 3, sy + 2, 16 * z, cols[(i + 1) % 3]) + ell(sx - 3, sy + 2, 8, 2, "#FFFFFF", 0);
          else if (k === 3) s = ell(sx + 1, sy + 1, 8 * z, 2.4, "#1B2A3A", 0, .1) + penguin(sx, sy, 1.15 * z, { dir: i % 2 ? 1 : -1, night: n }) + chick(sx + (i % 2 ? -9 : 9) * z, sy + 1.6, .82 * z, n);
          else if (k === 4) s = ell(sx, sy + 1, 20 * z, 3.4, "#1B2A3A", 0, .1) + seal(sx, sy, 1.05 * z, n);
          else s = ell(sx + 1, sy + 1, 14 * z, 3, "#1B2A3A", 0, .1) + penguin(sx - 6 * z, sy, 1.2 * z, { dir: 1, night: n }) + pengSlide(sx + 9 * z, sy - 2.4, 1.15 * z, 0, n) + L("M" + f(sx - 12 * z) + " " + f(sy + 2.6) + " h-7 M" + f(sx - 10 * z) + " " + f(sy + 4.4) + " h-5", 1, n ? "#8496B8" : "#B5D2E8");
          out.push({ x: q[0], y: q[1], s: s });
        });
        return out;
      }
    })
  };

  /* ------------------------------------------------------------------ the yard -------------------------------------- */
  /* the fishing hole's middle on the screen */
  function holeAt(){ var c = P(1.7, 1.8, 0); return [c[0] - 4, c[1] - 1]; }
  /* the slide: a tower of ice at the back, a curved chute down to the front right */
  var SL = { y0: 1.15, y1: 2.45, tx0: .2, tx1: 1.0, zt: 1.75, xe: 3.05, x1: 3.3 };
  function slideZ(x){ var t = Math.max(0, Math.min(1, (x - SL.tx1) / (SL.xe - SL.tx1))); return .12 + (SL.zt - .37) * Math.pow(1 - t, 1.8); }
  function slideAng(x){ var a = P(x - .1, 1.8, slideZ(x - .1)), b = P(x + .1, 1.8, slideZ(x + .1)); return Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; }
  /* the snow tractor: along x, its front (windshield, headlights) facing +x; a sled on a tow bar behind it */
  var SC = { hx0: 1.1, hx1: 3.3, hy0: 1.32, hy1: 2.28, ty0: 1.0, ty1: 2.6, tw: .38, zh: 1.0, cx0: 1.95, cx1: 3.2, zc: 2.05 };
  var TRK = [[1.42, .33, .33], [2.84, .3, .3], [3.12, .52, .27]];
  function beltPts(y, less){ var out = []; TRK.forEach(function(c){ for (var i = 0; i < 16; i++){ var a = i / 16 * Math.PI * 2; out.push(P(c[0] + Math.cos(a) * (c[2] - less), y, c[1] + Math.sin(a) * (c[2] - less))); } }); return out; }
  /* one caterpillar track between y = ya and its outer face at y = yb: the belt with its cleats, the wheels inside it */
  function track(ya, yb, o){
    var rub = o.night ? "#2E2A36" : "#3A3640", s = FO(D2(hull(beltPts(ya, 0).concat(beltPts(yb, 0)))), rub, 1.5), cl = "", x;
    for (x = 1.3; x <= 3.12; x += .2) cl += D([[x, ya, .665 + (x - 1.42) / 1.7 * .125], [x, yb, .665 + (x - 1.42) / 1.7 * .125]], true) + " ";
    [55, 20, -15, -45].forEach(function(dg){ var a = dg * Math.PI / 180, cx = 3.12 + Math.cos(a) * .275, cz = .52 + Math.sin(a) * .275; cl += D([[cx, ya, cz], [cx, yb, cz]], true) + " "; });
    s += L(cl, 1, "#7E7A86") + FO(D2(hull(beltPts(yb, 0))), "#55515E", 1.3);
    s += '<path d="' + D2(hull(beltPts(yb, .045))) + '" fill="none" stroke="#8E8A96" stroke-width="1.5" stroke-dasharray="1.2 2.1"/>' + F(D2(hull(beltPts(yb, .11))), o.night ? "#24212B" : "#2E2A34");
    [[1.42, .33, .2], [1.89, .25, .15], [2.36, .25, .15], [2.84, .3, .18], [3.12, .52, .16]].forEach(function(w){
      var h = P(w[0], yb, w[1]), r = w[2] * .72;
      s += FO(D(ringY(yb, w[0], w[1], w[2], 14)), o.night ? "#9AA4AF" : "#C9D1D9", .9) + T.spinner([w[0], yb, w[1]], [1, 0, 0], [0, 0, 1], L("M" + f2(-r) + " 0 H" + f2(r) + " M0 " + f2(-r) + " V" + f2(r), 1, "#6E7884")) + circ(h[0], h[1], .9, "#5E6A76");
    });
    return s;
  }
  var CAT = { top: "#FFA552", left: "#F5852E", right: "#D4671C", dark: "#A94E12" };
  function catLamps(){ return [1.5, 1.7, 1.9, 2.1].map(function(y){ return P(SC.cx1 + .07, y, SC.zc + .24); }); }
  function catHeads(){ return [P(SC.hx1 + .02, 1.55, .78), P(SC.hx1 + .02, 2.05, .78)]; }
  var yard = {
    "ice-fishing": {
      note: "A round hole cut in the ice, a short rod propped on a forked stick, a stool, a bucket and the catch beside it", spot: [3.35, 3.4],
      egg: { n: "The ice fishing hole", does: "a penguin pops up out of the hole with a fish in its beak", say: "Hey, that was my catch! Oh well. Fish is good for teeth, yours too." }, anim: "tp-peek 2.6s",
      draw: function(o){
        var n = o.night, c = P(1.7, 1.8, 0), x = c[0], y = c[1], s = "", ice = n ? ["#9DBEDD", "#86AAD0", "#6E94BE"] : ["#D3ECF8", "#B9DDF1", "#8FC3E2"], h = holeAt(), hx = h[0], hy = h[1];
        /* the ice: a pale blue sheet, swept clear, a few cracks in it */
        s += FO(lumps(x, y + 1, 32, 17, 11, .5), ice[0], 1.4) + F(lumps(x + 4, y + 3.4, 25, 23, 10, .46), ice[1], .5);
        s += L("M" + f(x - 24) + " " + f(y + 3) + " l7 2 4 -1.6 M" + f(x + 8) + " " + f(y + 11) + " l6 -2.4 5 1.4 M" + f(x + 12) + " " + f(y - 10) + " l5 2", .9, ice[2], .8) + L("M" + f(x - 20) + " " + f(y - 4) + " q5 -3 11 -3.4 M" + f(x - 6) + " " + f(y + 12) + " q6 1 11 -.6", 1.1, "#FFFFFF", .9);
        /* the hole: its rim of chipped ice, the wall of the ice, dark water */
        s += ell(hx, hy, 12, 6.2, "#FFFFFF", 1.2) + ell(hx, hy + .3, 9.8, 4.9, n ? "#7FA6CC" : "#9FD2EC", .9) + ell(hx, hy + 1.7, 8.5, 3.5, n ? "#1F4470" : "#2C6CA6", .8);
        s += G("tp-water", L("M" + f(hx - 4.6) + " " + f(hy + 1.2) + " q2.4 -1.2 4.8 0 M" + f(hx + .4) + " " + f(hy + 3) + " q2 -1 4 0", 1, "#A9E1F7", .9));
        [[-13, 3, 2.6], [-9.6, 6.4, 2], [-15, -.6, 1.8], [10, 6, 1.7]].forEach(function(q){ s += FO(lumps(hx + q[0], hy + q[1], q[2], 9 + q[2] * 3, 6, .7), "#FFFFFF", .8); });
        /* the rod: propped on a forked stick, its line down into the hole, a red and white float on the water */
        s += L("M" + f(hx + 1) + " " + f(hy - 15) + " V" + f(hy + 1), .7, INK, .8) + circ(hx + 1, hy + .6, 1.9, "#FFFFFF", .8) + F("M" + f(hx - .9) + " " + f(hy + .6) + " a1.9 1.9 0 0 1 3.8 0 z", K.red);
        s += inked("M" + f(hx + 15) + " " + f(hy + 2) + " V" + f(hy - 7.6) + " M" + f(hx + 15) + " " + f(hy - 7.4) + " l-2.6 -4 M" + f(hx + 15) + " " + f(hy - 7.4) + " l2.6 -4", 1.4, K.wood);
        s += L("M" + f(hx + 1) + " " + f(hy - 15) + " L" + f(hx + 28) + " " + f(hy - 4.4), 3) + L("M" + f(hx + 1) + " " + f(hy - 15) + " L" + f(hx + 28) + " " + f(hy - 4.4), 1.3, "#D9B36A") + L("M" + f(hx + 20) + " " + f(hy - 7.6) + " L" + f(hx + 28) + " " + f(hy - 4.4), 2.2, "#3B3540");
        s += circ(hx + 21.4, hy - 5.4, 2.2, K.red, 1) + circ(hx + 21.4, hy - 5.4, .8, "#FFFFFF");
        /* the bucket, with the first catch in it, and two more fish on the ice */
        s += cyl(.72, 2.5, 0, .25, .52, .33, n ? "#4A86B8" : "#5DA9DD", n ? "#356A98" : "#3F86BC", n ? "#27507A" : "#2F6FA8", { sw: 1.3, si: .8 });
        var bk = P(.72, 2.5, .52), fc = n ? ["#9FB0C4", "#DCE4EE"] : ["#B9C8D6", "#F4F8FB"];
        s += L("M" + f(bk[0] - 4) + " " + f(bk[1]) + " Q" + f(bk[0]) + " " + f(bk[1] - 9) + " " + f(bk[0] + 4) + " " + f(bk[1]), 1.1) + FO("M" + f(bk[0] - 1.6) + " " + f(bk[1] + .6) + " l-1.4 -4.6 l2.6 1.4 l2.2 -2.4 l.2 5.4 z", fc[0], .8);
        var fa = P(1.5, 3.1, 0), fb = P(2.15, 3.2, 0);
        s += fish(fa[0], fa[1] - 1.6, 1.05, -14, fc) + fish(fb[0], fb[1] - 1.4, .85, 12, [n ? "#8FA8C0" : "#A9C3D9", fc[1]]);
        /* the stool and a flask beside it */
        var sl = P(2.72, 2.55, .5), lg = "M" + f(sl[0] - 2.6) + " " + f(sl[1] + 1) + " l-1.6 5.6 M" + f(sl[0] + 2.6) + " " + f(sl[1] + 1) + " l1.6 5.6 M" + f(sl[0]) + " " + f(sl[1] + 1.6) + " v6.4";
        s += ell(sl[0] + 1, sl[1] + 7.4, 6, 2, "#1B2A3A", 0, .12) + inked(lg, 1.4, K.wood) + cyl(2.72, 2.55, .5, .36, .62, .36, K.woodLight, K.wood, sn(o) ? "#FFFFFF" : K.woodLight, { sw: 1.3, si: .8 });
        s += cyl(3.2, 2.05, 0, .1, .4, .1, K.red, "#B8323A", K.red, { sw: 1.1, si: .6 }) + cyl(3.2, 2.05, .4, .08, .5, .08, "#D9DFE5", "#A9B3BE", "#EEF2F6", { sw: 1, si: .6 });
        return s;
      },
      bits: function(o){
        /* the penguin, up to its chest in the hole, the fish crosswise in its beak, water flying */
        var h = holeAt(), hx = h[0], hy = h[1], n = o && o.night, s = penguin(hx, hy + 8.6, 1.3, { night: n, up: true, nofeet: true });
        s += fish(hx + .4, hy - 7, .95, 6, n ? ["#9FB0C4", "#DCE4EE"] : ["#B9C8D6", "#F4F8FB"]);
        s += ell(hx, hy + 4, 9.6, 3.6, "#FFFFFF", .9) + ell(hx, hy + 4.4, 7, 2.2, n ? "#3A6E9C" : "#7FC4EA", 0);
        [[-12, -4, 1.5], [-15, -10, 1.1], [12, -6, 1.4], [15, -13, 1], [-9, -14, 1]].forEach(function(q){ s += circ(hx + q[0], hy + q[1], q[2], "#CFEFFC", .7); });
        return s;
      }
    },
    "penguin-slide": {
      note: "A little ramp of blue ice: one penguin waits on top, one slides down on its belly, one cheers at the bottom with a chick", spot: [3.4, 3.45],
      egg: { n: "The penguin slide", does: "the penguin on top does a wiggle and another shoots off the end in a puff of snow", say: "Wheee! Belly first. Penguins have no teeth, but they have style." }, anim: "tp-pop 2.6s",
      move: { ".tp-pw": "tp-wiggle .7s ease 3" },
      draw: function(o){
        var n = o.night, c = iceC(o), s = ell.apply(null, P(1.9, 1.95, 0).concat([32, 11, "#1B2A3A", 0, .1])), i, x, far = [], near = [], prof = [[SL.tx0, 0], [SL.tx0, SL.zt], [SL.tx1, SL.zt]];
        for (i = 0; i <= 14; i++){ x = SL.tx1 + (SL.x1 - SL.tx1) * i / 14; far.push([x, SL.y0, slideZ(x)]); near.push([x, SL.y1, slideZ(x)]); prof.push([x, slideZ(x)]); }
        prof.push([SL.x1, 0]);
        /* the tower's top and the step down to the chute, the chute's shining floor, the end, then the near side */
        s += FO(D([[SL.tx0, SL.y0, SL.zt], [SL.tx1, SL.y0, SL.zt], [SL.tx1, SL.y1, SL.zt], [SL.tx0, SL.y1, SL.zt]]), c.top, 1.3) + FO(D(onX(SL.tx1, rectUV(SL.y0, SL.y1, slideZ(SL.tx1), SL.zt))), c.sh, 1.1);
        s += FO(D(far.concat(near.slice().reverse())), n ? "#B4C6E0" : "#F0F9FE", 1.3) + FO(D(onX(SL.x1, rectUV(SL.y0, SL.y1, 0, .12))), c.sh, 1);
        var mid = function(yy, a, b){ var out = []; for (var k = a; k <= b; k++) out.push([far[k][0], yy, far[k][2] + .01]); return D(out, true); };
        s += L(mid(1.45, 1, 13) + " " + mid(2.15, 2, 12), 1.2, c.sh, .9) + L(mid(1.75, 1, 8), 2, "#FFFFFF", .95) + L(mid(1.95, 5, 13), 1.4, "#FFFFFF", .9);
        s += FO(D(onY(SL.y1, prof)), c.lit, 1.5);
        /* the side is built of blocks: courses and joints, stopped at the chute's curve */
        var jt = "";
        [.45, .9, 1.35].forEach(function(z, k){
          var xe = SL.tx1; while (xe < SL.x1 && slideZ(xe + .02) > z) xe += .02;
          jt += D(onY(SL.y1, [[SL.tx0, z], [xe, z]]), true) + " ";
          for (var jx = SL.tx0 + (k % 2 ? .3 : .6); jx < xe - .12; jx += .6) jt += D(onY(SL.y1, [[jx, z - .45], [jx, z]]), true) + " ";
        });
        s += L(jt + D(onY(SL.y1, [[.6, 1.35], [.6, SL.zt]]), true), .9, c.ln, .8) + L(D(onY(SL.y1, [[SL.tx0 + .08, SL.zt - .08], [SL.tx1 - .06, SL.zt - .08]]), true), 1.4, "#FFFFFF", .9);
        /* the chute's near rim, a rounded lip of snow */
        var rim = D(near.map(function(q){ return [q[0], q[1], q[2] + .05]; }), true);
        s += L(rim, 4.2) + L(rim, 2.4, n ? "#D3DBEC" : "#FFFFFF");
        /* a pennant on the tower's back corner */
        var fb = P(SL.tx0 + .14, SL.y0 + .16, SL.zt);
        s += L("M" + f(fb[0]) + " " + f(fb[1]) + " v-15", 2.6) + L("M" + f(fb[0]) + " " + f(fb[1]) + " v-15", 1.1, "#D9B36A") + G("tp-flag", FO("M" + f(fb[0]) + " " + f(fb[1] - 15) + " l9 3 -9 3.4 z", "#F5852E", 1));
        /* the penguins: one on top, waiting its turn; one on its belly halfway down; one at the bottom, flippers up, and a chick */
        var pt = P(.6, 1.8, SL.zt), ps = P(2.0, 1.8, slideZ(2.0) + .06), pb = P(3.2, 3.1, 0), pc = P(2.45, 3.3, 0);
        s += '<g class="tp-pw" style="transform-box:fill-box;transform-origin:50% 100%">' + penguin(pt[0], pt[1] + .6, 1.1, { dir: 1, night: n }) + "</g>";
        s += pengSlide(ps[0], ps[1] - 3, 1.12, slideAng(2.0), n) + L("M" + f(ps[0] - 9) + " " + f(ps[1] - 15) + " l-3.4 -4.6 M" + f(ps[0] - 13) + " " + f(ps[1] - 11) + " l-3 -4", 1.1, n ? "#8496B8" : "#8FC3E2");
        var snow = P(3.5, 1.8, 0);
        s += FO(lumps(snow[0], snow[1] - 1.6, 7, 51, 8, .5), "#FFFFFF", 1) + F(lumps(snow[0] + 2, snow[1] - .6, 4.4, 53, 7, .5), n ? "#B1C1DC" : "#DDEAF5", .8);
        s += ell(pb[0], pb[1] + .6, 7, 2.2, "#1B2A3A", 0, .12) + penguin(pb[0], pb[1], 1.12, { dir: -1, up: true, night: n }) + chick(pc[0], pc[1], .85, n);
        return s;
      },
      bits: function(o){
        /* one more penguin, off the end of the chute and across the snow, in a burst of powder */
        var n = o && o.night, e = P(3.75, 1.8, 0), x = e[0], y = e[1], s = "";
        [[-9, -5, 3.4], [-12, -1, 2.6], [-6, -9, 2.4], [9, 6, 2.6], [-3, 4, 2.2]].forEach(function(q){ s += circ(x + q[0], y + q[1], q[2], "#FFFFFF", .8); });
        s += pengSlide(x + 2, y - 2.6, 1.12, 30, n) + L("M" + f(x - 12) + " " + f(y - 12) + " l-5 -3.6 M" + f(x - 15) + " " + f(y - 7) + " l-5.4 -2.6", 1.3, n ? "#8496B8" : "#8FC3E2");
        return s + T.dmStar(x + 13, y - 9, 3, "#FFFFFF", "") + T.dmStar(x - 2, y - 14, 2.4, "#FFF3C4", "");
      }
    },
    "snowcat": {
      note: "An orange snow tractor on two caterpillar tracks: a cab with big windows, a light bar and a beacon on its roof, and a sled on a tow bar with a crate and a penguin riding on it", spot: [3.4, 3.5],
      egg: { n: "The snow tractor", does: "it rumbles forward and back on its tracks, the wheels turning and the roof lights flashing", say: "Vroom! Next stop, the South Pole. Did everybody pack a toothbrush?" }, anim: "tp-pop 2.6s",
      move: { "": "tp-rove 2.6s ease-in-out", ".tp-spin": "tp-spin .8s linear 3" },
      draw: function(o){
        var n = o.night, sn = o.snow, C = SC, s = ell.apply(null, P(1.85, 1.9, 0).concat([34, 12, "#1B2A3A", 0, .12])), i, glass = n ? K.lit : K.glassDay;
        /* the sled: two runners turned up at the front, a deck, a roped crate, and a penguin riding on it */
        var runner = function(y){ var d = D([[.02, y, .05], [.7, y, .05], [.86, y, .12], [.94, y, .3]], true); return L(d, 3.4) + L(d, 1.6, K.woodLight); };
        s += runner(1.5) + L(D([[.2, 1.5, .05], [.2, 1.5, .22]], true) + D([[.62, 1.5, .05], [.62, 1.5, .22]], true) + D([[.2, 2.1, .05], [.2, 2.1, .22]], true) + D([[.62, 2.1, .05], [.62, 2.1, .22]], true), 2.2);
        s += box(.06, 1.42, .2, .76, .76, .08, WOOD, { sw: 1.3, si: .8 }) + runner(2.1);
        s += box(.14, 1.5, .28, .5, .56, .42, WOOD, { sw: 1.3, si: .8 }) + L(D([[.39, 1.5, .7], [.39, 2.06, .7], [.39, 2.06, .28]], true) + D([[.14, 1.78, .7], [.64, 1.78, .7], [.64, 1.78, .28]], true), 1, "#F4EBD8");
        var rp = P(.39, 1.78, .7);
        s += penguin(rp[0], rp[1] + .4, .82, { dir: 1, night: n });
        s += inked(D([[.82, 1.8, .26], [1.12, 1.8, .46]], true), 1.4, "#8E98A3");
        /* the far track, the hull between the tracks, then the near track */
        s += track(C.ty0, C.ty0 + C.tw, o);
        s += box(C.hx0, C.hy0, .46, C.hx1 - C.hx0, C.hy1 - C.hy0, C.zh - .46, { top: CAT.top, left: CAT.left, right: CAT.right }, { sw: 1.6, si: 1 });
        /* the front of the hull: a dark grille, two headlights, a bumper bar */
        s += FO(D(onX(C.hx1 + .01, rectUV(1.68, 1.92, .58, .92))), "#3B3540", 1) + L(D(onX(C.hx1 + .02, [[1.76, .6], [1.76, .9]]), true) + D(onX(C.hx1 + .02, [[1.84, .6], [1.84, .9]]), true), .8, "#8E98A3");
        catHeads().forEach(function(h){ s += circ(h[0], h[1], 2.5, "#C9D1D9", 1) + circ(h[0], h[1], 1.5, n ? K.litHot : "#FFF3C4", .7); });
        s += box(C.hx1, C.hy0 - .04, .4, .1, C.hy1 - C.hy0 + .08, .14, IRON, { sw: 1.2, si: .6 });
        s += track(C.ty1 - C.tw, C.ty1, o);
        if (sn) s += L(D([[1.5, C.ty1 - .19, .7], [2.7, C.ty1 - .19, .79]], true), 2, "#FFFFFF", .9);
        s += L(D([[C.hx0, C.hy1, C.zh - .1], [C.hx1, C.hy1, C.zh - .1]], true), 1.2, "#FFE3B8", .9);
        /* the rear deck: a fuel drum lying down, strapped, and the exhaust stack */
        var da = ringX(1.2, 1.8, C.zh + .24, .24, 16).map(function(q){ return P(q[0], q[1], q[2]); }), db = ringX(1.72, 1.8, C.zh + .24, .24, 16).map(function(q){ return P(q[0], q[1], q[2]); });
        s += FO(D2(hull(da.concat(db))), n ? "#3F78A8" : "#4F93C9", 1.3) + FO(D2(db), n ? "#2F5E88" : "#3A76A8", 1.1);
        [1.36, 1.56].forEach(function(xx){ var bn = []; for (var k = 0; k <= 8; k++){ var t = (-45 + 180 * k / 8) * Math.PI / 180; bn.push(P(xx, 1.8 + Math.cos(t) * .245, C.zh + .24 + Math.sin(t) * .245)); } s += L(D2(bn, true), 2.2) + L(D2(bn, true), 1, "#F2C230"); });
        s += cyl(1.82, 1.46, C.zh, .07, 2.3, .07, "#8E98A3", "#5E6A76", "#3B3540", { sw: 1.2, si: .7 }) + cyl(1.82, 1.46, 2.3, .1, 2.4, .1, "#5E6A76", "#4A5560", "#2E2A34", { sw: 1.1, si: .7 });
        /* the cab: big windows in the side and the front, a tooth on its door, a white roof */
        s += box(C.cx0, C.hy0, C.zh, C.cx1 - C.cx0, C.hy1 - C.hy0, C.zc - C.zh, { top: CAT.top, left: CAT.left, right: CAT.right }, { sw: 1.6, si: 1 });
        var sw1 = D(onY(C.hy1, rectUV(2.07, 2.52, 1.42, 1.92))), sw2 = D(onY(C.hy1, rectUV(2.62, 3.1, 1.42, 1.92))), ws = D(onX(C.cx1, rectUV(1.42, 2.18, 1.4, 1.92)));
        s += FO(sw1, glass, 1.3) + FO(sw2, glass, 1.3) + FO(ws, n ? K.lit : K.glass, 1.3);
        if (!n) s += T.HI(D(onY(C.hy1, [[2.14, 1.84], [2.3, 1.56]]), true), 1.3) + T.HI(D(onY(C.hy1, [[2.7, 1.84], [2.86, 1.56]]), true), 1.3) + L(D(onX(C.cx1, [[1.56, 1.84], [1.76, 1.5]]), true), 1.2, "#FFFFFF", .8);
        s += L(D(onX(C.cx1 + .01, [[1.62, 1.42], [1.9, 1.62]]), true) + D(onX(C.cx1 + .01, [[2.0, 1.42], [2.14, 1.58]]), true), 1, INK, .7);
        s += L(D(onY(C.hy1, [[2.57, 1.06], [2.57, 1.98]]), true), .9, CAT.dark) + L(D(onY(C.hy1, [[2.66, 1.3], [2.8, 1.3]]), true), 1.6);
        s += T.tinyTooth.apply(null, P(2.3, C.hy1, 1.2).concat([.72, "#FFFDF6"]));
        s += box(C.cx0 - .08, C.hy0 - .1, C.zc, C.cx1 - C.cx0 + .2, C.hy1 - C.hy0 + .2, .1, { top: sn ? "#FFFFFF" : "#F4F7FA", left: "#F4F7FA", right: "#C9D2DA" }, { sw: 1.5, si: .9 });
        /* on the roof: the beacon, a whip aerial with a pennant, and the light bar at the front */
        var zb = C.zc + .1, bc = P(2.35, 1.8, zb + .12);
        s += cyl(2.35, 1.8, zb, .13, zb + .07, .13, "#5E6A76", "#4A5560", "#5E6A76", { sw: 1, si: .6 }) + T.dome(2.35, 1.8, zb + .07, .12, .17, "#F5A623", "#D4821A", { sw: 1.1 });
        var ab = P(2.08, 1.42, zb);
        s += L("M" + f(ab[0]) + " " + f(ab[1]) + " l-1.4 -15", 1.1) + G("tp-flag", FO("M" + f(ab[0] - 1.4) + " " + f(ab[1] - 15) + " l6.4 2 -6 2.4 z", K.red, .8));
        s += box(C.cx1 - .06, 1.38, zb, .12, .84, .08, IRON, { sw: 1.1, si: .6 });
        catLamps().forEach(function(q){ s += circ(q[0], q[1], 2.4, "#3B3540", .9) + circ(q[0] + .2, q[1], 1.5, n ? K.litHot : "#FFF3C4", .6); });
        if (sn) s += ell.apply(null, P(2.75, 1.9, zb + .02).concat([6, 2.2, "#FFFFFF", 0])).replace("/>", ' opacity=".0"/>');
        void bc; void i;
        return s;
      },
      lights: function(){
        var s = "";
        catHeads().forEach(function(h, k){ var y = k ? 2.05 : 1.55, b = P(SC.hx1 + 1.5, y - .4, 0), c = P(SC.hx1 + 1.5, y + .4, 0); s += F("M" + f(h[0]) + " " + f(h[1]) + " L" + f(b[0]) + " " + f(b[1]) + " L" + f(c[0]) + " " + f(c[1]) + " Z", "#FFF3C4", .2) + T.glowAt(h[0], h[1], 7); });
        catLamps().forEach(function(q){ s += T.glowAt(q[0], q[1], 5); });
        var w = P(2.6, SC.hy1, 1.67);
        return s + T.glowAt(w[0], w[1], 9);
      },
      bits: function(){
        /* the roof lamps flash in turn, the beacon glows, the stack puffs and powder flies up behind the tracks */
        var s = "", bc = P(2.35, 1.8, SC.zc + .29), st = P(1.82, 1.46, 2.42), sp = P(1.0, 2.5, .1);
        catLamps().forEach(function(q, k){ s += '<g class="tp-twinkle" style="animation-duration:.5s;animation-delay:' + (k % 2 ? "-.25s" : "0s") + '">' + op(circ(q[0], q[1], 5, "#FFF3C4", 0), .6) + circ(q[0] + .2, q[1], 1.9, "#FFFBE0", .6) + "</g>"; });
        s += '<g class="tp-twinkle" style="animation-duration:.7s">' + op(circ(bc[0], bc[1], 7, "#F5A623", 0), .45) + circ(bc[0], bc[1], 2, "#FFD27A", .6) + "</g>";
        [[-2, -5, 3], [-6, -11, 3.8], [-3, -18, 4.6]].forEach(function(q){ s += FO(lumps(st[0] + q[0], st[1] + q[1], q[2], 61 + q[2] * 2, 7), "#EEF2F6", .8); });
        [[-4, -2, 2.8], [-9, -5, 2.2], [-7, 2, 2], [-13, -1, 1.6]].forEach(function(q){ s += circ(sp[0] + q[0], sp[1] + q[1], q[2], "#FFFFFF", .8); });
        return s;
      }
    }
  };
  function sn(o){ return !!(o && o.snow); }

  /* ------------------------------------------------------------------ the outfits ----------------------------------- */
  /* Timmy's box: 200 x 262, y from -30; his eyes at y 84, his smile from 101 to 116, his body's edge at 110 runs from
     x 50.6 to 149.4 and its hem (HEM) round the bottom of the crown to 157 */
  var HEM = "Q149.6 121 146.6 131 Q140 132 135 143 Q120 156 100 157 Q80 156 65 143 Q60 132 53.4 131 Q50.4 121 50.6 110";
  var RJ = ' stroke-linejoin="round"', O3r = O3 + RJ, O4r = O4 + RJ, O2r = O2 + RJ, O14 = O2.replace("2.2", "1.4") + RJ;
  var ln = function(d, col, w, a){ return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (a ? ' opacity="' + a + '"' : "") + "/>"; };
  var mir = function(x){ return f(200 - x); };
  /* a fluffy round: scallops round an ellipse */
  function fluff(cx, cy, rx, ry, n, b, a0){
    var d = "", i;
    for (i = 0; i <= n; i++){
      var a = (a0 || 0) + i / n * Math.PI * 2, m = a - Math.PI / n;
      d += i ? " Q" + f(cx + Math.cos(m) * rx * (1 + b)) + " " + f(cy + Math.sin(m) * ry * (1 + b)) + " " + f(cx + Math.cos(a) * rx) + " " + f(cy + Math.sin(a) * ry) : "M" + f(cx + rx * Math.cos(a)) + " " + f(cy + ry * Math.sin(a));
    }
    return d + " Z";
  }
  /* a fluffy band along a curve: bumps drawn in ink first, then filled, so they share one outline */
  function furBand(pts, r, fill, sw){
    var a = "", b = "";
    pts.forEach(function(q, i){ var rr = r * (i % 2 ? 1 : .88); a += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f(rr + sw) + '" fill="' + INK + '"/>'; b += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f(rr) + '" fill="' + fill + '"/>'; });
    return a + b;
  }
  function quadPts(a, c, b, n){ var out = []; for (var i = 0; i <= n; i++){ var t = i / n, u = 1 - t; out.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]); } return out; }
  var MUFF = { c: "#7CC4F0", s: "#58A6DA", d: "#3D82B8", band: "#34507E" };
  var PK = { c: "#F7962E", s: "#DE7718", d: "#B95E10", fur: "#F8EEDC", furS: "#E2CFAE", mit: "#34507E", mitS: "#263E66" };
  var SUIT = { c: "#2F3340", hi: "#586078", org: "#F59A2E", orgS: "#D9731A" };
  var muff = function(cx){
    var m = cx < 100 ? 1 : -1;
    return '<path d="' + fluff(cx, 86, 19, 21, 11, .2, .3) + '" fill="' + MUFF.c + '" ' + O4r + "/>" + '<path d="' + fluff(cx + 2.6, 89.6, 12.6, 14, 9, .2, .9) + '" fill="' + MUFF.s + '" opacity=".75"/>' +
      ln("M" + f(cx - 7) + " " + f(96) + " q2.6 3 6 3.4 M" + f(cx + 5) + " " + f(78) + " q3.4 1.6 4.6 5 M" + f(cx - 2) + " " + f(87) + " q2.4 1.4 3 4", MUFF.d, 1.6, .75) +
      ln("M" + f(cx - 11 * m - 2) + " " + f(80) + " Q" + f(cx - 10 * m - 2) + " " + f(72) + " " + f(cx - 3 * m - 2) + " " + f(69.6), "#FFFFFF", 2.6, .75);
  };
  var mitten = function(mx){
    var X = mx ? mir : f;
    return p("M" + X(28) + " 110 C" + X(24) + " 103 " + X(27) + " 97 " + X(32) + " 98.4 C" + X(36) + " 99.6 " + X(37) + " 105 " + X(35) + " 110 Z", PK.mit, O3r) +
      p("M" + X(31) + " 106 C" + X(20) + " 104 " + X(12) + " 112 " + X(14) + " 122 C" + X(16) + " 132 " + X(28) + " 135 " + X(34) + " 128 C" + X(39) + " 122 " + X(38) + " 111 " + X(31) + " 106 Z", mx ? PK.mitS : PK.mit, O3r) +
      ln("M" + X(19) + " 114 Q" + X(18) + " 120 " + X(21) + " 125", "#FFFFFF", 2, .35) +
      furBand(quadPts([mx ? 200 - 37.4 : 37.4, 104.6], [mx ? 200 - 44 : 44, 116], [mx ? 200 - 39.4 : 39.4, 128], 4), 4.2, mx ? PK.furS : PK.fur, 1.5);
  };
  var foot = function(cx){
    return p("M" + f(cx) + " 151.6 C" + f(cx - 9) + " 153 " + f(cx - 15) + " 160 " + f(cx - 15) + " 166 Q" + f(cx - 11) + " 169.4 " + f(cx - 8) + " 165.6 Q" + f(cx - 4) + " 170.6 " + f(cx) + " 166.4 Q" + f(cx + 4) + " 170.6 " + f(cx + 8) + " 165.6 Q" + f(cx + 11) + " 169.4 " + f(cx + 15) + " 166 C" + f(cx + 15) + " 160 " + f(cx + 9) + " 153 " + f(cx) + " 151.6 Z", SUIT.org, O3r) +
      ln("M" + f(cx - 5) + " 158 L" + f(cx - 7.6) + " 164 M" + f(cx + 5) + " 158 L" + f(cx + 7.6) + " 164", SUIT.orgS, 1.6);
  };
  var outfits = {
    "earmuffs": {
      note: "Big fluffy blue earmuffs on a band over his head",
      top: ln("M41 76 C44 7 156 7 159 76", INK, 11.4) + ln("M41 76 C44 7 156 7 159 76", MUFF.band, 6.6) + ln("M51 46 Q64 23 90 17", "#FFFFFF", 1.8, .5) + muff(40) + muff(160),
      say: ["Earmuffs on. I can still hear you skipping the floss.", "Warm ears, cool head. That's how you take an exam.", "Brr. If a cold drink makes a tooth zing, tell your dentist."]
    },
    "parka": {
      note: "An orange expedition parka: its fur-trimmed hood framing his face, a zipper, flap pockets and navy mittens",
      back: /* the hood, up behind his head, and the ring of fur round its opening */
        p("M27 114 C10 62 38 4 100 4 C162 4 190 62 173 114 Q100 132 27 114 Z", PK.c, O4r) +
        '<path d="M150 18 C178 40 186 78 173 114 Q160 118 146 121 C164 92 166 50 150 18 Z" fill="' + PK.s + '"/>' + ln("M36 100 C24 58 46 16 96 11", PK.d, 1.6, .7) + ln("M48 30 Q64 14 86 10", "#FFFFFF", 2.6, .5) +
        '<path d="' + fluff(100, 78, 61, 57, 20, .17, .15) + '" fill="' + PK.fur + '" ' + O3r + "/>" +
        '<path d="' + fluff(103, 81, 55, 51, 18, .14, .5) + '" fill="' + PK.furS + '" opacity=".55"/>',
      face: /* the sleeves down his arms, fur cuffs and mittens */
        p("M57 101.6 C44 97 30 104 26 114.6 C22.6 124 30 132 38.6 128 C43.6 124.6 48.6 120.6 57 120.6 Z", PK.c, O3r) + p("M143 101.6 C156 97 170 104 174 114.6 C177.4 124 170 132 161.4 128 C156.4 124.6 151.4 120.6 143 120.6 Z", PK.s, O3r) +
        mitten(false) + mitten(true) +
        /* the parka, the right half in shade; a ribbed hem, the pockets' flaps with a snap on each */
        p("M50.6 108 Q100 130 149.4 108 L149.4 110 " + HEM + " Z", PK.c, O3r) + '<path d="M101 120 Q126 116 149.4 108 L149.4 110 Q149.6 121 146.6 131 Q140 132 135 143 Q120 156 99 157 Q101 140 101 120 Z" fill="' + PK.s + '"/>' +
        '<path d="M50.6 108 Q100 130 149.4 108 L149.4 110 ' + HEM + ' Z" fill="none" ' + O3r + "/>" +
        ln("M58.6 131 Q62 135 67 142 Q82 152 100 153 Q118 152 133 142 Q138 135 141.4 131", PK.d, 1.6, .8) +
        p("M61.4 130 L82.6 135.6 L81.6 142 L64 138 Z", PK.d, O14) + p("M138.6 130 L117.4 135.6 L118.4 142 L136 138 Z", PK.d, O14) + '<circle cx="72.4" cy="136.4" r="1.7" fill="#EEF2F6" stroke="' + INK + '" stroke-width=".9"/><circle cx="127.6" cy="136.4" r="1.7" fill="#EEF2F6" stroke="' + INK + '" stroke-width=".9"/>' +
        /* the zipper and its pull */
        ln("M100 128 V156", INK, 6) + ln("M100 128 V156", "#D9DFE5", 3.2) + ln("M98.6 135 h2.8 M98.6 139 h2.8 M98.6 143 h2.8 M98.6 147 h2.8 M98.6 151 h2.8", "#7A8590", 1) +
        p("M97 133.4 h6 l-1 8 h-4 z", "#F2C94C", O14) +
        /* the fur under his chin, closing the hood's ring */
        furBand(quadPts([45.6, 105], [100, 149], [154.4, 105], 12), 7, PK.fur, 1.7) + ln("M70 126.6 q4 3 9 3.4 M120 130 q5 -.6 9 -3.6 M96 136.6 q4 1 8 0", PK.furS, 1.8, .9),
      say: ["Zipped up to my chin. Do I have a chin?", "Expedition rule one: pack a toothbrush. Rule two: use it.", "It's so cold my enamel is chattering. That's all of me, by the way."]
    },
    "penguin-suit": {
      note: "A penguin costume: a black hood with the penguin's eyes and orange beak over his own face, a white belly, flipper sleeves and orange feet",
      face: /* the flipper sleeves, the suit with its white belly, the feet */
        p("M58 100.6 C44 94 26 102 19 119 C14.6 131 21 143 31 138 C40 132 48 123 58 122 Z", SUIT.c, O3r) + p("M142 100.6 C156 94 174 102 181 119 C185.4 131 179 143 169 138 C160 132 152 123 142 122 Z", SUIT.c, O3r) +
        ln("M28 116 Q23 126 27 134", SUIT.hi, 2, .9) + ln("M172 116 Q177 126 173 134", SUIT.hi, 2, .5) +
        p("M50.6 107 Q100 128 149.4 107 L149.4 110 " + HEM + " Z", SUIT.c, O3r) +
        p("M70 129 Q100 121 130 129 Q135.6 141 123 150 Q100 157 77 150 Q64.4 141 70 129 Z", "#FFFFFF", O2r) + '<path d="M112 124.6 Q122 126.4 130 129 Q135.6 141 123 150 Q116 152.6 108 154 Q120 142 112 124.6 Z" fill="#DCE8F2"/>' +
        '<path d="M80 126.6 Q100 121.6 120 126.6 Q100 133 80 126.6 Z" fill="#FFD766" opacity=".8"/>' +
        foot(76) + foot(124),
      top: /* the hood: his face shows in its opening, the penguin's beak sits on the opening's peak, its eyes above */
        '<path fill-rule="evenodd" d="M40 106 C26 60 44 10 100 10 C156 10 174 60 160 106 C158 116 153 122 149 126 Q100 141 51 126 C47 122 42 116 40 106 Z M100 69 C92 55 68 55 59 71 C50 88 56 109 73 118 Q100 127 127 118 C144 109 150 88 141 71 C132 55 108 55 100 69 Z" fill="' + SUIT.c + '" ' + O4r + "/>" +
        '<path d="M145 30 C164 48 170 78 160 106 C158 116 153 122 149 126 L141 128.6 C156 104 160 60 145 30 Z" fill="#232631" opacity=".7"/>' +
        ln("M50 62 C52 38 70 20 92 16", "#FFFFFF", 3, .3) +
        '<circle cx="77" cy="38" r="7" fill="#FFFFFF" ' + O2 + '/><circle cx="123" cy="38" r="7" fill="#FFFFFF" ' + O2 + '/><circle cx="78.6" cy="39" r="3.4" fill="' + INK + '"/><circle cx="121.4" cy="39" r="3.4" fill="' + INK + '"/><circle cx="79.8" cy="37.6" r="1.1" fill="#FFFFFF"/><circle cx="122.6" cy="37.6" r="1.1" fill="#FFFFFF"/>' +
        p("M88 55 Q100 47 112 55 Q108 68 100 74 Q92 68 88 55 Z", SUIT.org, O3r) + ln("M91 58.6 Q100 63.6 109 58.6", SUIT.orgS, 1.8) + ln("M93 53.6 Q97 51 101 50.6", "#FFFFFF", 2, .6),
      say: ["Waddle, waddle. Penguins have no teeth at all, so I'm the special one.", "Black tie, white belly, orange feet. Dressed for the ice.", "Penguins swallow their fish whole. Please chew. You have the teeth for it."]
    }
  };

  return { k: "southpole", homes: homes, scenes: scenes, yard: yard, outfits: outfits };
}
