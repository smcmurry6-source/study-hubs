/* The Ancient Egypt collection of Timmy's place (tools/figures/site/sets.mjs, COLLECTIONS, lists its eight pieces; the
   shop's catalog has the same rows): a pyramid to live in, the Nile at sunset and a sphinx with a perfect smile. One
   self-contained function: the build hands it the kit's tools (place.mjs, TOOLS) and pastes its source into the files
   that draw it, so it may use nothing from outside itself but T. Structure: packs/thanksgiving.mjs.

   - home:    pyramid-house, a smooth sandstone pyramid on a low plinth, its courses of blocks showing, a gold capstone,
              small windows cut into the slopes (lit at night) and a porch let into the front: a blue door between two
              painted columns under a striped cornice, and a mast flying two streamers beside it.
   - scene:   nile-sunset, a rose and gold sunset over the river: the three pyramids far off on the right, a sailboat
              and a reed skiff on the water, palms on the far bank; on the hill date palms, papyrus, fallen blocks,
              water jars and a camel. The tree spot is a date palm.
   - yard:    palm-oasis (Uncommon: a pool, two date palms, papyrus; a little crocodile peeks out), obelisk (Rare: rose
              granite, a gold tip, four carved pictures and never a letter; the tip sparkles), sphinx (Epic: lying on
              its plinth in a striped headcloth, with a big smile of perfect teeth; they sparkle and it winks).
   - outfits: scarab-collar (Common), pharaoh-headdress (Uncommon: the striped headcloth and a small cobra),
              pharaoh-robes (Rare: the tall double crown, the crook and flail crossed, a gold collar).
   Drawn by its architecture, its river and its royal trimmings: no gods, no writing. Never sugar (Timmy is a tooth).
   No ids, gradients, filters, text, images or emoji: flat fills and ink outlines. */
export function pack(T){
  var K = T.K, P = T.P, D = T.D, D2 = T.D2, f = T.f, F = T.F, O = T.O, L = T.L, FO = T.FO, G = T.G, circ = T.circ, ell = T.ell, box = T.box, cyl = T.cyl, INK = T.INK;
  var lumps = T.lumps, rng = T.rng, seg = T.seg, onY = T.onY, onX = T.onX, rectUV = T.rectUV;
  var p = T.p, O2 = T.O2, O3 = T.O3, O4 = T.O4;
  function hex(c){ return [1, 3, 5].map(function(i){ return parseInt(c.substr(i, 2), 16); }); }
  function mix(a, b, t){ var x = hex(a), y = hex(b); return "#" + x.map(function(v, i){ return ("0" + Math.round(v + (y[i] - v) * t).toString(16)).slice(-2); }).join(""); }
  function op(s, a){ return s.replace("/>", ' opacity="' + a + '"/>'); }
  /* a stroke in a color with an ink edge */
  function inked(d, w, c, e){ return L(d, w + (e || 2.2)) + L(d, w, c); }
  /* outline-then-fill: every shape stroked in ink first, then filled on top, so a figure of overlapping parts has one
     outline round the outside (shapes: [d, fill] for areas, [d, color, width] for strokes) */
  function sil(shapes, ink, sw){
    var a = "", b = "";
    shapes.forEach(function(q){
      if (q[2]){ a += L(q[0], q[2] + sw * 2, ink); b += L(q[0], q[2], q[1]); }
      else { a += '<path d="' + q[0] + '" fill="' + ink + '" stroke="' + ink + '" stroke-width="' + f(sw * 2) + '"/>'; b += F(q[0], q[1]); }
    });
    return a + b;
  }
  function S2(q){ return f(q[0]) + " " + f(q[1]); }
  /* a scalloped edge in screen space from a to b (the lower edge of a cap of snow), as path segments */
  function scallop(a, b, n){
    var d = "";
    for (var k = 1; k <= n; k++){ var t = k / n, tm = (k - .5) / n; d += " Q" + f(a[0] + (b[0] - a[0]) * tm) + " " + f(a[1] + (b[1] - a[1]) * tm + (k % 2 ? 4.2 : 2.6)) + " " + f(a[0] + (b[0] - a[0]) * t) + " " + f(a[1] + (b[1] - a[1]) * t); }
    return d;
  }

  var TURQ = ["#2FB5B0", "#1F8F8C", "#8FE0DA"], LAPIS = ["#2F5FB0", "#234A8C", "#5E8AD6"], RED = ["#D9483B", "#B5382E", "#F0705E"], GOLD = [K.gold, K.goldShade, K.goldLight];
  var STONE = { c: "#F6E6B8", s: "#D9BD84", top: "#FCF2D4", d: "#B9975C" };
  var SNOWG = ["#F7FBFF", "#E8F0F8", "#D6E4F1", "#BCD2E6"];
  var PALM = ["#74B052", "#4F9040", "#3A7434"], NPALM = ["#3F7052", "#2F5A44", "#244A38"], SPALM = ["#F4F8FB", "#DCE8F2", "#B9CCDD"];
  function fronds(o){ return o.snow ? SPALM : o.night ? NPALM : PALM; }

  /* ------------------------------------------------------------------ plants and props ------------------------------ */
  /* one palm frond in screen space: from (x, y) out along a (radians), len long, arching up and drooping at its tip */
  function frond(x, y, a, len, w, droop, fill, rib, sw){
    var ca = Math.cos(a), sa = Math.sin(a), tx = x + ca * len, ty = y + sa * len + droop, mx = x + ca * len * .5, my = y + sa * len * .5 - len * .26;
    var d = "M" + f(x) + " " + f(y) + " Q" + f(mx) + " " + f(my) + " " + f(tx) + " " + f(ty) + " Q" + f(mx + ca * .6) + " " + f(my + w) + " " + f(x) + " " + f(y) + " Z";
    return FO(d, fill, sw) + L("M" + f(x) + " " + f(y) + " Q" + f(mx) + " " + f(my + w * .45) + " " + f(tx) + " " + f(ty), .7, rib, .8);
  }
  /* a date palm in screen space: foot at (x, y), h tall, its top leaning lean to the side, k its size; sway: the crown
     moves in the wind (the tree spot's only) */
  function datePalm(x, y, h, lean, k, o, sway){
    var c = fronds(o), wood = o.night ? "#7A6048" : "#B98A5A", ring = o.night ? "#54402E" : "#8A6238", tx = x + lean, ty = y - h, qx = x + lean * .15, qy = y - h * .6, i;
    var tr = "M" + f(x) + " " + f(y) + " Q" + f(qx) + " " + f(qy) + " " + f(tx) + " " + f(ty), s = L(tr, 5 * k + 2.4) + L(tr, 5 * k, wood), rg = "";
    for (i = 1; i < 8; i++){ var t = i / 8, bx = (1 - t) * (1 - t) * x + 2 * t * (1 - t) * qx + t * t * tx, by = (1 - t) * (1 - t) * y + 2 * t * (1 - t) * qy + t * t * ty; rg += "M" + f(bx - 2.5 * k) + " " + f(by + .8) + " q" + f(2.5 * k) + " " + f(-1.8) + " " + f(5 * k) + " 0 "; }
    s += L(rg, .9, ring) + FO("M" + f(x - 3.6 * k) + " " + f(y + .6) + " q" + f(3.6 * k) + " " + f(-3.4 * k) + " " + f(7.2 * k) + " 0 q" + f(-3.6 * k) + " 1.6 " + f(-7.2 * k) + " 0 z", wood, 1.1);
    var cr = "", R = 17 * k;
    [[-166, .82, .62, 1], [-14, .82, .62, 1], [-178, 1, .5, 0], [-2, 1, .5, 0], [-150, 1.05, .24, 1], [-30, 1.05, .24, 1], [-122, .98, .06, 0], [-58, .98, .06, 0], [-90, .86, 0, 1]].forEach(function(q){
      cr += frond(tx, ty, q[0] * Math.PI / 180, R * q[1], 4.2 * k, R * q[2], c[q[3]], c[2], 1.1);
    });
    /* bunches of dates under the crown (none in the snow) */
    var dt = "";
    if (!o.snow) [[-3.4, 2.4], [3, 3]].forEach(function(q){ dt += L("M" + f(tx) + " " + f(ty) + " l" + f(q[0] * k) + " " + f(q[1] * k), 1) + FO("M" + f(tx + (q[0] - 2) * k) + " " + f(ty + q[1] * k) + " q" + f(-.6 * k) + " " + f(5 * k) + " " + f(2 * k) + " " + f(6.4 * k) + " q" + f(2.6 * k) + " " + f(-1.4 * k) + " " + f(2 * k) + " " + f(-6.4 * k) + " z", o.night ? "#9A6A3E" : "#D98A3A", .9); });
    return s + dt + (sway ? G("tp-fronds", cr) : cr) + circ(tx, ty, 2.2 * k, wood, 1);
  }
  /* a clump of papyrus in screen space: tall stems, each with a fan of fine rays at its top */
  function papyrus(x, y, k, o, seed){
    var R = rng(seed || 3), st = o.snow ? "#A9C4B0" : o.night ? "#3E6E4E" : "#5E9E4A", fan = o.snow ? "#F4F8FB" : o.night ? "#7A9A5E" : "#B9CC5E", s = "", stems = "", fans = "";
    [[-5, 16, -3], [-2, 22, -1], [1.4, 18, 2], [4.6, 13, 4], [-7.4, 11, -5]].forEach(function(q){
      var h = q[1] * k * (.9 + R() * .2), bx = x + q[0] * k, tx = bx + q[2] * k, ty = y - h;
      stems += "M" + f(bx) + " " + f(y) + " Q" + f(bx + q[2] * k * .3) + " " + f(y - h * .6) + " " + f(tx) + " " + f(ty) + " ";
      for (var i = 0; i < 7; i++){ var a = (-170 + i * 26.6) * Math.PI / 180; fans += "M" + f(tx) + " " + f(ty) + " l" + f(Math.cos(a) * 4.6 * k) + " " + f(Math.sin(a) * 4.2 * k - 1) + " "; }
    });
    s += L(stems, 2.4 * k + .6) + L(fans, 1.9 * k + .5) + L(stems, 1.3 * k, st) + L(fans, 1 * k, fan);
    return s;
  }
  /* a clay water jar standing on the ground at plot (x, y) */
  function jar(x, y, k, o){
    var c = o.night ? ["#A66A4E", "#84503A"] : ["#D9865A", "#B5683F"];
    return cyl(x, y, 0, .16 * k, .3 * k, .24 * k, c[0], c[1], c[0], { sw: 1.1, si: .6, open: true }) + cyl(x, y, .3 * k, .24 * k, .56 * k, .12 * k, c[0], c[1], "#5E3A2A", { sw: 1.1, si: .6 }) +
      L(D([[x - .15 * k, y + .2 * k, .32 * k], [x + .2 * k, y + .12 * k, .32 * k]], true), .9, o.night ? "#C9A070" : "#F6DDB0", .9);
  }
  /* a sandstone block on the ground: one that was never set into the pyramid */
  function block(x, y, w, d, h, o){
    var c = o.snow ? { top: "#FFFFFF", left: "#F1E8CF", right: "#D4C19A" } : o.night ? { top: "#C9B88E", left: "#B5A27A", right: "#94825E" } : { top: STONE.top, left: STONE.c, right: STONE.s };
    return box(x, y, 0, w, d, h, c, { sw: 1.3, si: .8 }) + L(D([[x + w * .3, y + d, h * .2], [x + w * .5, y + d, h * .55]], true) + D([[x + w, y + d * .4, h * .3], [x + w, y + d * .6, h * .7]], true), .7, INK, .3);
  }
  /* a camel standing in screen space, hooves at (x, y), facing left: one hump under a striped saddle cloth */
  function camel(x, y, k, o){
    var c = o.night ? ["#A08462", "#7E6648"] : ["#DDB074", "#B98A50"], q = function(a, b){ return f(x + a * k) + " " + f(y + b * k); };
    var s = sil([
      ["M" + q(-7, -11.6) + " L" + q(-7.4, 0) + " M" + q(-4.2, -11) + " L" + q(-3.8, 0) + " M" + q(6, -11) + " L" + q(5.6, 0) + " M" + q(8.8, -11.6) + " L" + q(9.4, 0), c[0], 1.9 * k],
      ["M" + q(-9, -13) + " C" + q(-10, -19) + " " + q(-6, -19) + " " + q(-3, -20) + " C" + q(-1, -27) + " " + q(6, -27) + " " + q(7, -20) + " C" + q(11, -19.6) + " " + q(12.4, -16) + " " + q(11, -12) + " C" + q(7, -9.6) + " " + q(-5, -9.6) + " " + q(-9, -13) + " Z", c[0]],
      ["M" + q(-8, -15) + " C" + q(-12, -17) + " " + q(-12.6, -24) + " " + q(-13.6, -28), c[0], 3.2 * k],
      ["M" + q(-12, -31) + " C" + q(-14, -32.4) + " " + q(-18.6, -31) + " " + q(-20.4, -28.6) + " C" + q(-20.8, -26.8) + " " + q(-18, -26.2) + " " + q(-14.6, -26.8) + " C" + q(-12.4, -27.2) + " " + q(-11, -29) + " " + q(-12, -31) + " Z", c[0]],
      ["M" + q(11.4, -16) + " Q" + q(13.6, -13) + " " + q(13, -8.6), c[0], .9 * k]
    ], INK, .7);
    s += L("M" + q(-12.4, -31.4) + " l" + f(.8 * k) + " " + f(-2 * k), 1.6 * k + .8) + L("M" + q(-12.4, -31.4) + " l" + f(.8 * k) + " " + f(-2 * k), 1.2 * k, c[0]);
    s += F("M" + q(3, -10) + " C" + q(7, -10) + " " + q(10, -11) + " " + q(11, -12) + " C" + q(12, -15) + " " + q(11, -18) + " " + q(8, -19.6) + " C" + q(9, -15) + " " + q(7, -12) + " " + q(3, -10) + " Z", c[1], .7);
    /* the saddle cloth over the hump, in stripes, with a row of tassels */
    s += FO("M" + q(-3.6, -19.4) + " Q" + q(2, -27.6) + " " + q(7.4, -19.2) + " L" + q(7, -13) + " L" + q(-3.2, -13.4) + " Z", RED[0], .9) +
      L("M" + q(-3.4, -17.4) + " Q" + q(2, -24.6) + " " + q(7.2, -17.2), 1.2 * k, GOLD[0]) + L("M" + q(-3.3, -15.2) + " L" + q(7.1, -14.9), 1.2 * k, TURQ[0]) +
      L("M" + q(-2, -13.2) + " v" + f(1.8 * k) + " M" + q(.6, -13.1) + " v" + f(1.8 * k) + " M" + q(3.2, -13.1) + " v" + f(1.8 * k) + " M" + q(5.8, -13) + " v" + f(1.8 * k), 1 * k, GOLD[0]);
    s += circ(x - 16.2 * k, y - 29.6 * k, .8 * k, INK) + L("M" + q(-19.8, -27.6) + " q" + f(1.4 * k) + " " + f(.8 * k) + " " + f(3 * k) + " .2", .7) + L("M" + q(-7.4, -1.6) + " h" + f(.01) + " M" + q(-3.8, -1.6) + " h.01 M" + q(5.6, -1.6) + " h.01 M" + q(9.4, -1.6) + " h.01", 1.9 * k, c[1]);
    return s;
  }

  /* ------------------------------------------------------------------ the home: a pyramid --------------------------- */
  /* the pyramid's measures: its base on the plinth (zp), the apex over the middle, cap: where the gold capstone starts */
  var PY = { x0: 2.55, x1: 8.45, y0: 3.05, y1: 8.7, zp: .35, h: 6.1, cx: 5.5, cy: 5.875, cap: .86 };
  function pyA(t){ return [PY.x0 + (PY.cx - PY.x0) * t, PY.y1 - (PY.y1 - PY.cy) * t, PY.zp + PY.h * t]; }
  function pyB(t){ return [PY.x1 - (PY.x1 - PY.cx) * t, PY.y1 - (PY.y1 - PY.cy) * t, PY.zp + PY.h * t]; }
  function pyC(t){ return [PY.x1 - (PY.x1 - PY.cx) * t, PY.y0 + (PY.cy - PY.y0) * t, PY.zp + PY.h * t]; }
  /* a point on the front face (turned left) at x, and on the side face (turned right) at y, t of the way up */
  function pyL(x, t){ return [x, PY.y1 - (PY.y1 - PY.cy) * t, PY.zp + PY.h * t]; }
  function pyR(y, t){ return [PY.x1 - (PY.x1 - PY.cx) * t, y, PY.zp + PY.h * t]; }
  function slopeY(z){ return PY.y1 - (PY.y1 - PY.cy) * (z - PY.zp) / PY.h; }
  var homes = {
    "pyramid-house": {
      note: "A sandstone pyramid to live in: a gold capstone, little windows cut into the slopes, and a blue door between two painted columns",
      ups: ["flag", "paint"], upn: { flag: "A Timmy flag on the capstone", paint: "The casing stones' color" },
      door: [5.5, 9.3], brush: [7.75, 9.4], statue: [3.15, 9.6], spots: { door: [6.45, 10.3] }, h: 7.2,
      eaves: [[3.95, 8.92, 4.5], [6.64, 9.0, 3.0], 4], foot: [2.2, 2.7, 8.8, 9.0], base: [[2.2, 9.0], [8.8, 9.0], [8.8, 2.7]], block: [2.0, 2.5, 9.0, 9.2],
      draw: function(o){
        var u = o.up || {}, n = o.night, sn = o.snow, pt = o.paint && o.paint !== "cream" && T.PAINTS[o.paint], s = "", lights = "", i, t;
        var st = pt ? { c: mix(pt.c, STONE.c, .3), s: mix(pt.s, STONE.s, .3) } : STONE, joint = mix(st.s, "#7A5A34", .4);
        var zp = PY.zp, A = pyA(0), B = pyB(0), C = pyC(0), AP = pyA(1);
        /* the plinth, a course of big blocks */
        s += box(2.2, 2.7, 0, 6.6, 6.3, zp, { top: STONE.top, left: mix(STONE.c, STONE.s, .25), right: mix(STONE.s, STONE.d, .25) }, { sw: 1.6, si: 1 });
        var pj = ""; for (i = 1; i < 8; i++) pj += D([[2.2 + i * .825, 9.0, .04], [2.2 + i * .825, 9.0, zp - .03]], true) + D([[8.8, 2.7 + i * .79, .04], [8.8, 2.7 + i * .79, zp - .03]], true);
        s += L(pj, .8, INK, .28);
        /* the two faces that show: the front one in the light, the side one in shade */
        s += F(D([A, B, AP]), st.c) + F(D([B, C, AP]), st.s);
        /* a stone here and there weathered lighter or darker, then the courses and their joints */
        var N = 12, cs = "", js = "", R = rng(7), tint = "";
        for (i = 0; i < N; i++){
          var t0 = i * PY.cap / N, t1 = (i + 1) * PY.cap / N, off = i % 2 ? .45 : 0, v;
          for (v = PY.x0 + off; v < PY.x1; v += .9){
            if (v > pyA(t1)[0] + .12 && v < pyB(t1)[0] - .12) js += D([pyL(v, t0), pyL(v, t1)], true) + " ";
            if (R() < .17 && v > pyA(t1)[0] + .1 && v + .9 < pyB(t1)[0] - .1) tint += F(D([pyL(v, t0), pyL(v + .9, t0), pyL(v + .9, t1), pyL(v, t1)]), R() < .5 ? "#FFFFFF" : joint, .2);
          }
          for (v = PY.y0 + off; v < PY.y1; v += .9){
            if (v > pyC(t1)[1] + .12 && v < pyB(t1)[1] - .12) js += D([pyR(v, t0), pyR(v, t1)], true) + " ";
            if (R() < .17 && v > pyC(t1)[1] + .1 && v + .9 < pyB(t1)[1] - .1) tint += F(D([pyR(v, t0), pyR(v + .9, t0), pyR(v + .9, t1), pyR(v, t1)]), R() < .5 ? "#FFFFFF" : joint, .16);
          }
          if (i) cs += D([pyA(t0), pyB(t0), pyC(t0)], true) + " ";
        }
        s += tint + L(cs, .9, joint, .75) + L(js, .7, joint, .5);
        /* the windows, cut into the slopes: a pale stone frame, dark inside by day and lamplit at night */
        var win = function(face, a, b, t0, t1){
          var at = face === "L" ? pyL : pyR, e = .1, g = .016, d = D([at(a, t0), at(b, t0), at(b, t1), at(a, t1)]), c = P.apply(null, at((a + b) / 2, (t0 + t1) / 2));
          s += FO(D([at(a - e, t0 - g), at(b + e, t0 - g), at(b + e, t1 + g), at(a - e, t1 + g)]), face === "L" ? STONE.top : mix(STONE.top, STONE.s, .45), 1.1) + FO(d, n ? K.lit : "#5B4636", 1);
          if (n) lights += T.glowAt(c[0], c[1], 7.5) + FO(d, K.lit, 1);
        };
        win("L", 7.2, 7.72, .08, .19); win("L", 5.2, 5.8, .5, .61);
        win("R", 4.25, 4.8, .11, .22); win("R", 6.85, 7.4, .11, .22); win("R", 5.58, 6.14, .47, .58);
        /* the gold capstone, and the pyramid's outline */
        var ca = pyA(PY.cap), cb = pyB(PY.cap), cc = pyC(PY.cap), ap = P.apply(null, AP);
        s += F(D([ca, cb, AP]), GOLD[0]) + F(D([cb, cc, AP]), GOLD[1]) + L(D([ca, cb, cc], true), 1.3) + L(D([pyA(.9), pyA(.97)], true), 1.4, GOLD[2], .9);
        s += L(D([B, AP], true), 1.4) + O(D([A, B, C, AP]), 2);
        if (!n) s += T.dmStar(ap[0] - 4.6, ap[1] + 3.4, 3.2, "#FFFFFF", "tp-twinkle", .4);
        if (sn){
          var sa = P.apply(null, pyA(.55)), sb = P.apply(null, pyB(.55)), sc = P.apply(null, pyC(.55)), pa = P.apply(null, ca), pb = P.apply(null, cb), pc = P.apply(null, cc);
          s += FO("M" + S2(pa) + " L" + S2(pb) + " L" + S2(sb) + scallop(sb, sa, 6) + " Z", "#FFFFFF", 1.2) + FO("M" + S2(pb) + " L" + S2(pc) + " L" + S2(sc) + scallop(sc, sb, 6) + " Z", "#E3EDF6", 1.2);
        }
        if (u.flag) s += T.flagOn(PY.cx, PY.cy, zp + PY.h - .12, 1.9);
        /* the porch, let into the front face: its side in shade, its front wall, the door */
        var yw = 8.74, zl = 2.55, zt = zl + .42, wx0 = 4.62, wx1 = 6.38, dz = zp + 1.72;
        s += FO(D(onX(wx1, [[yw, zp], [yw, zl], [slopeY(zl), zl], [PY.y1, zp]])), STONE.s, 1.4);
        s += FO(D(onY(yw, rectUV(wx0, wx1, zp, zl))), STONE.top, 1.4);
        s += L(D(onY(yw, [[wx0, zp + .62], [wx1, zp + .62]]), true) + D(onY(yw, [[wx0, zp + 1.24], [wx1, zp + 1.24]]), true) + D(onY(yw, [[wx0, zp + 1.86], [wx1, zp + 1.86]]), true), .7, joint, .6);
        s += FO(D(onY(yw, [[4.98, zp], [6.02, zp], [5.95, dz + .1], [5.05, dz + .1]])), GOLD[1], 1.2);
        var door = D(onY(yw, [[5.08, zp], [5.92, zp], [5.86, dz], [5.14, dz]]));
        s += FO(door, LAPIS[0], 1.2) + L(D(onY(yw, [[5.36, zp + .04], [5.38, dz - .04]]), true) + D(onY(yw, [[5.64, zp + .04], [5.62, dz - .04]]), true), .8, LAPIS[1]);
        s += L(D(onY(yw, [[5.1, zp + .34], [5.9, zp + .34]]), true) + D(onY(yw, [[5.13, dz - .3], [5.87, dz - .3]]), true), 1.5, GOLD[0]);
        var dc = P(5.5, yw, zp + .98), kn = P(5.8, yw, zp + .78);
        s += T.tinyTooth(dc[0], dc[1], .62, "#FFFDF6") + circ(kn[0], kn[1], 1.1, GOLD[0], .7);
        /* a slit of a window over the door */
        var tr = D(onY(yw, rectUV(5.2, 5.8, dz + .22, dz + .4)));
        s += FO(tr, n ? K.lit : "#5B4636", 1);
        if (n){ var tc = P(5.5, yw, dz + .3); lights += T.glowAt(tc[0], tc[1], 9) + FO(tr, K.lit, 1); }
        /* the two columns: a cream shaft with painted rings, a flared capital in turquoise and gold */
        var column = function(cx, cy){
          var z1 = zl - .44, c = cyl(cx, cy, zp, .15, zp + .1, .15, STONE.c, STONE.s, STONE.top, { sw: 1.2, si: .7 });
          c += cyl(cx, cy, zp + .1, .125, z1, .125, "#FFF6DC", "#E3D2A4", "#FFF6DC", { sw: 1.3, si: .7, open: true });
          [[zp + .18, zp + .32, RED], [zp + .36, zp + .44, GOLD], [z1 - .56, z1 - .42, LAPIS], [z1 - .38, z1 - .26, GOLD], [z1 - .22, z1 - .06, RED]].forEach(function(b){ c += cyl(cx, cy, b[0], .128, b[1], .128, b[2][0], b[2][1], b[2][0], { sw: .8, open: true }); });
          c += cyl(cx, cy, z1, .125, zl - .05, .2, TURQ[0], TURQ[1], TURQ[2], { sw: 1.3, si: .7 });
          var a = P(cx, cy, z1 + .04), b2 = P(cx, cy, zl - .1);
          c += L("M" + f(a[0] - .9) + " " + f(a[1] + .8) + " L" + f(b2[0] - 1.9) + " " + f(b2[1] + 1) + " M" + f(a[0]) + " " + f(a[1] + 1.2) + " L" + f(b2[0]) + " " + f(b2[1] + 1.6), .9, GOLD[0]);
          return c;
        };
        s += column(4.84, 8.86) + column(6.16, 8.86);
        /* the cornice over them: its side, its top, and its front painted in stripes */
        var lx0 = 4.36, lx1 = 6.64, ly = 9.0, lw = (lx1 - lx0) / 13;
        s += FO(D(onX(lx1, [[ly, zl], [ly, zt], [slopeY(zt), zt], [slopeY(zl), zl]])), STONE.s, 1.3);
        s += FO(D([[lx0, slopeY(zt), zt], [lx1, slopeY(zt), zt], [lx1, ly, zt], [lx0, ly, zt]]), sn ? "#FFFFFF" : STONE.top, 1.3);
        s += F(D(onY(ly, rectUV(lx0, lx1, zl, zt))), GOLD[0]);
        for (i = 0; i < 13; i++) if (i % 2 === 0) s += F(D(onY(ly, rectUV(lx0 + i * lw + .02, lx0 + (i + 1) * lw - .02, zl + .1, zt - .05))), [TURQ[0], RED[0], LAPIS[0]][(i / 2) % 3]);
        s += L(D(onY(ly, [[lx0, zl + .08], [lx1, zl + .08]]), true), .8, GOLD[1]) + O(D(onY(ly, rectUV(lx0, lx1, zl, zt))), 1.4);
        /* the steps down from the plinth */
        s += box(4.85, 9.0, 0, 1.3, .3, .19, { top: STONE.top, left: STONE.c, right: STONE.s }, { sw: 1.3, si: .8 });
        /* one tall mast beside the porch, on the side away from the toothbrush, flying two long streamers */
        var mb = P(3.95, 8.92, zp), mt = P(3.95, 8.92, 5.2), mx = mt[0], my = mt[1];
        var streamer = function(x, y, k, col){
          return G("tp-flag", FO("M" + f(x + .8) + " " + f(y + 1.4) + " Q" + f(x + 9 * k) + " " + f(y - 1.4) + " " + f(x + 18 * k) + " " + f(y + 2) + " L" + f(x + 14 * k) + " " + f(y + 4.4) + " L" + f(x + 18 * k) + " " + f(y + 7) + " Q" + f(x + 9 * k) + " " + f(y + 4.4) + " " + f(x + .8) + " " + f(y + 7.2) + " Z", col, 1.2) +
            L("M" + f(x + 2) + " " + f(y + 4.2) + " Q" + f(x + 8 * k) + " " + f(y + 1.8) + " " + f(x + 13.4 * k) + " " + f(y + 4.3), 1, GOLD[0]));
        };
        s += box(3.83, 8.8, zp, .24, .24, .16, { top: STONE.top, left: STONE.c, right: STONE.s }, { sw: 1.1, si: .6 });
        s += L(seg(mb, mt), 3.4) + L(seg(mb, mt), 1.7, o.night ? "#A07850" : K.wood) + circ(mx, my - 1, 2, GOLD[0], 1);
        s += streamer(mx, my, 1, RED[0]) + streamer(mx, my + 9.6, .78, TURQ[0]);
        if (n) lights += T.firefly(128, 146, .3) + T.firefly(280, 130, 1.5);
        return { body: s, lights: lights };
      }
    }
  };

  /* ------------------------------------------------------------------ the scene: the Nile at sunset ---------------- */
  /* farLift 0: the backdrop is drawn where it shows, over the hill's crest (y 128 at the picture's edges, 78 in the
     middle): the river from y 83 down, the far bank along it, the pyramids beyond on the right, the sun on the left */
  var HZ = 83;
  function farPyramid(cx, hw, h, c, ink){
    var by = HZ - 2, d = "M" + f(cx - hw) + " " + f(by) + " L" + f(cx) + " " + f(by - h) + " L" + f(cx + hw) + " " + f(by) + " L" + f(cx + hw * .34) + " " + f(by + hw * .1) + " Z";
    var s = F(d, c[0]) + F("M" + f(cx) + " " + f(by - h) + " L" + f(cx + hw) + " " + f(by) + " L" + f(cx + hw * .34) + " " + f(by + hw * .1) + " Z", c[1]), cr = "";
    for (var i = 1; i < 5; i++){ var t = i / 5; cr += "M" + f(cx - hw * t) + " " + f(by - h * (1 - t)) + " L" + f(cx + hw * .34 * t) + " " + f(by - h * (1 - t) + hw * .1 * t) + " L" + f(cx + hw * t) + " " + f(by - h * (1 - t)) + " "; }
    return s + L(cr, .6, ink, .3) + L("M" + f(cx) + " " + f(by - h) + " L" + f(cx + hw * .34) + " " + f(by + hw * .1), .9, ink, .6) + L(d, 1.3, ink, .8);
  }
  function farPalm(x, y, k, c){
    var s = L("M" + f(x) + " " + f(y) + " q" + f(.8 * k) + " " + f(-4 * k) + " " + f(-.4 * k) + " " + f(-8 * k), 1.3 * k, c[1]), d = "";
    [[-5, -1], [-4, -4], [-1, -5.4], [3, -4.4], [5, -1.4], [-3, 1.6], [3.4, 1.4]].forEach(function(q){ d += "M" + f(x - .4 * k) + " " + f(y - 8 * k) + " q" + f(q[0] * .5 * k) + " " + f((q[1] - 2) * k * .6) + " " + f(q[0] * k) + " " + f(q[1] * k) + " "; });
    return s + L(d, 1.4 * k, c[0]);
  }
  /* a sailboat on the river, its waterline at (x, y): a dark hull, one tall slanting sail */
  function sailboat(x, y, k, o){
    var q = function(a, b){ return f(x + a * k) + " " + f(y + b * k); }, n = o.night, s = "";
    s += L("M" + q(-9, 4.6) + " h" + f(8 * k) + " M" + q(2, 6.4) + " h" + f(9 * k) + " M" + q(-5, 8) + " h" + f(6 * k), 1, n ? "#C9D2F0" : "#FFF3D6", .7);
    s += L("M" + q(-.6, 0) + " L" + q(-1.4, -15), 1.2 * k);
    s += FO("M" + q(-9.4, -3.6) + " L" + q(8.6, -26) + " Q" + q(11.6, -13) + " " + q(10.4, -2.8) + " Q" + q(0, -5.4) + " " + q(-9.4, -3.6) + " Z", n ? "#C9C4D6" : "#FFF6E0", 1.1 * k) +
      L("M" + q(-4, -7) + " L" + q(10.6, -10.4) + " M" + q(1.6, -14.6) + " L" + q(10.2, -17), .8 * k, n ? "#8E6A70" : RED[0], .8) + L("M" + q(-10.6, -2.6) + " L" + q(9.4, -27.4), 1.3 * k);
    s += FO("M" + q(-11, -1) + " Q" + q(-9, 3.6) + " " + q(-4, 3.8) + " H" + f(x + 7 * k) + " Q" + q(11.6, 3.4) + " " + q(13.4, -2.6) + " L" + q(9, -.4) + " H" + f(x - 7 * k) + " Z", n ? "#5E4638" : "#8A5A3A", 1.1 * k);
    if (n) s += circ(x + 9.6 * k, y - 3.4 * k, 1.5 * k, K.litHot, .6);
    return s;
  }
  /* a skiff of bundled reeds, both ends turned up and tied */
  function skiff(x, y, k, o){
    var q = function(a, b){ return f(x + a * k) + " " + f(y + b * k); }, n = o.night, c = n ? ["#8E7E52", "#6E603C"] : ["#E3BE62", "#B8923F"];
    var s = L("M" + q(-8, 4.6) + " h" + f(7 * k) + " M" + q(3, 6) + " h" + f(7 * k), 1, n ? "#C9D2F0" : "#FFF3D6", .7);
    s += FO("M" + q(-12, -1.4) + " Q" + q(-12.4, -6.4) + " " + q(-9.6, -8.6) + " Q" + q(-8.6, -3.4) + " " + q(-4, -1.6) + " H" + f(x + 5 * k) + " Q" + q(9.4, -2.4) + " " + q(10.6, -7.6) + " Q" + q(13.6, -4.6) + " " + q(12.4, 0) + " Q" + q(7, 3.4) + " " + q(0, 3.4) + " Q" + q(-8, 3.2) + " " + q(-12, -1.4) + " Z", c[0], 1.1 * k);
    s += L("M" + q(-9, .6) + " Q" + q(0, 2.6) + " " + q(10, .6), .7 * k, c[1]) + L("M" + q(-6, -1.6) + " v" + f(4 * k) + " M" + q(-1, -1.4) + " v" + f(4.6 * k) + " M" + q(4, -1.6) + " v" + f(4.6 * k) + " M" + q(8.6, -2.6) + " v" + f(4 * k) + " M" + q(-10.6, -5) + " l" + f(1.8 * k) + " " + f(.8 * k) + " M" + q(10.2, -4.4) + " l" + f(2 * k) + " " + f(-.8 * k), .8 * k, c[1]);
    return s;
  }
  var scenes = {
    "nile-sunset": T.hillScene({
      note: "The river at sunset: a sail on the water, palms and papyrus along the bank, and the three pyramids far off",
      path: "dirt", lamp: "lantern", skirt: "sand", grade: ["#FF9E6A", .07], farLift: 0,
      /* the tree spot: a tall date palm; tapped, it shakes and a few dates drop */
      tree: function(b, o){
        var dates = ""; [[-9, -44], [-2, -40], [6, -45]].forEach(function(q){ dates += ell(b[0] - 8 + q[0], b[1] + q[1], 1.6, 2.4, "#D98A3A", .9); });
        return { s: datePalm(b[0], b[1], 50, -8, 1.2, o, true), bits: G("tp-drop", dates) };
      },
      ground: function(o){ return o.snow ? SNOWG : o.night ? ["#8C7C66", "#7E6E5A", "#6E5E4C", "#54463A"] : ["#EDCB8B", "#E3BC78", "#D2A562", "#A8803F"]; },
      sky: function(o){
        if (o.night) return T.bands(["#17194A", "#1F1E58", "#2A2568", "#392C74", "#4C367C", "#62427E"], 0, 104) + T.starField(61, 30, 82) + T.moon(92, 42);
        var streak = function(x, y, w, c){ return F("M" + f(x) + " " + f(y) + " q" + f(w * .25) + " -3.6 " + f(w * .5) + " -2 q" + f(w * .3) + " -2.6 " + f(w * .5) + " 1.4 q" + f(-w * .5) + " 2.6 " + f(-w) + " .6 z", c, .85); };
        var birds = ""; [[232, 30, 1], [243, 25, .8], [254, 31, .9], [226, 40, .7]].forEach(function(q){ birds += L("M" + f(q[0] - 3.6 * q[2]) + " " + f(q[1] - 1) + " q" + f(1.8 * q[2]) + " " + f(-2 * q[2]) + " " + f(3.6 * q[2]) + " 0 q" + f(1.8 * q[2]) + " " + f(-2 * q[2]) + " " + f(3.6 * q[2]) + " 0", 1.2, INK, .7); });
        /* the low sun's glow spreads wide */
        var glow = op(circ(92, 46, 40, "#FFD98A", 0), .35) + op(circ(92, 46, 27, "#FFE7A8", 0), .5);
        return T.bands(["#B9628E", "#D4737E", "#EC8C70", "#F7A868", "#FBC473", "#FDDE96"], 0, 104) + glow + T.sun(92, 46) +
          streak(150, 24, 60, "#F7B4A0") + streak(286, 34, 52, "#FBC9A4") + streak(40, 22, 40, "#E79AA0") + streak(196, 46, 34, "#FDD9A8") + birds;
      },
      far: function(o){
        var n = o.night, sn = o.snow, s = "", i;
        var dune = sn ? "#E6EEF6" : n ? "#4E4474" : "#F0B487", ink = n ? "#141230" : "#7A4A3A";
        var pyr = sn ? ["#F4F8FB", "#C9D7E6"] : n ? ["#5A5088", "#3A3464"] : ["#F7CE8E", "#CC8C5C"];
        var bank = sn ? ["#DCE8F2", "#B9CCDD"] : n ? ["#2E5048", "#223E3A"] : ["#8FB45E", "#5E8E46"];
        var water = n ? ["#263E6E", "#30508A", "#C9D2F0"] : ["#5FA9C4", "#86C4D2", "#FFE2A6"];
        /* the desert beyond the river, low on the horizon, and the three pyramids */
        s += F("M0 " + (HZ - 5) + " Q50 " + (HZ - 10) + " 104 " + (HZ - 6) + " Q160 " + (HZ - 11) + " 214 " + (HZ - 6) + " Q262 " + (HZ - 3) + " 300 " + (HZ - 5) + " Q360 " + (HZ - 9) + " 404 " + (HZ - 5) + " V" + (HZ + 3) + " H0 Z", dune);
        s += farPyramid(331, 11, 17, pyr, ink) + farPyramid(305, 23, 35, pyr, ink) + farPyramid(275, 16, 24, pyr, ink);
        /* the river: the sky's last light along the far side, ripples, and the sun's (or the moon's) path across it */
        s += F("M0 " + HZ + " H404 V176 H0 Z", water[0]) + F("M0 " + HZ + " H404 V" + (HZ + 7) + " H0 Z", n ? water[1] : "#F3B98C", n ? .6 : .75) + F("M0 " + (HZ + 7) + " H404 V" + (HZ + 14) + " H0 Z", water[1], .6);
        s += G("tp-water", L("M70 89 h26 M78 94 h18 M66 99 h22 M82 104 h12 M72 109 h14", 1.6, water[2], .9));
        s += L("M54 93 h8 M104 91 h10 M288 92 h10 M338 104 h7 M314 103 h9 M302 97 h7 M56 107 h8 M100 101 h8", 1, n ? "#7F96C8" : "#D6F0F4", .7);
        /* the far bank: a strip of green, date palms in ones and twos */
        s += F("M0 " + (HZ - 3) + " Q60 " + (HZ - 5) + " 120 " + (HZ - 3) + " Q200 " + (HZ - 5) + " 270 " + (HZ - 2.6) + " Q340 " + (HZ - 4.6) + " 404 " + (HZ - 3) + " V" + (HZ + 1.4) + " H0 Z", bank[0]) + L("M0 " + (HZ + 1.4) + " H404", 1, bank[1], .9);
        [[57, 1.1], [65, .8], [120, .9], [133, 1.2], [146, .8], [256, .9], [337, 1], [344, .75]].forEach(function(q){ s += farPalm(q[0], HZ - 2, q[1], bank); });
        /* a sailboat under the sun, a far sail, and a reed skiff on the right */
        s += sailboat(76, HZ + 14, 1.05, o) + FO("M299 " + (HZ + 4) + " l4.6 -9 l1.4 8.6 z", n ? "#C9C4D6" : "#FFF6E0", .8) + L("M296 " + (HZ + 5) + " h10", 1.6, n ? "#5E4638" : "#8A5A3A") + skiff(329, HZ + 11, .9, o);
        return s;
      },
      flat: function(o, on){
        if (o.snow) return T.scatter(151, 12, on, function(sx, sy){ return ell(sx, sy, 2.4, 1.2, "#D6E4F1", 0); }).join("");
        var rip = o.night ? "#6E5E4C" : "#D2A562", peb = o.night ? ["#9C8C76", "#7A6A58"] : ["#F7E4B8", "#C9A26A"];
        return T.scatter(151, 22, on, function(sx, sy){ return L("M" + f(sx - 5) + " " + f(sy) + " q2.5 -1.6 5 0 q2.5 1.6 5 0", 1.1, rip, .9); }).join("") +
          T.scatter(152, 16, on, function(sx, sy, i){ return ell(sx, sy, 1.6 + (i % 3) * .5, 1, peb[i % 2], .6); }).join("") +
          T.scatter(153, 14, on, function(sx, sy){ return T.tuft(sx, sy, o.night ? "#56704E" : "#9DB45E", .8); }).join("");
      },
      props: function(o, on){
        /* set by hand round the yard: [x, y on the plot, what, size] */
        var out = [];
        [[-3.2, 12.6, -1, 1], [17.4, 4.2, 0, 1.12], [12.4, 19.6, 0, .95], [13.6, -2.4, 0, .74], [19.6, 11.4, 2], [-2.8, 8.6, -1, 1], [16.4, 15.6, 3], [3.2, 17.4, 4],
          [18.4, 8.4, 1, 1.1], [8.2, 19.6, 2], [21, 6.4, 3], [16.4, .6, 1, .8], [5.6, 19.4, 1, .9]].forEach(function(q, i){
          var a = P(q[0], q[1], 0), sx = a[0], sy = a[1], k = q[2], s;
          /* -1: a spot left empty, so the river and its sailboat show at the left */
          if (k < 0 || !on(sx, sy, q[0], q[1])) return;
          if (k === 0) s = ell(sx + 2, sy + .8, 11 * q[3], 2.8, "#1B2A3A", 0, .1) + datePalm(sx, sy, 40 * q[3], i % 2 ? 7 : -6, q[3], o) + papyrus(sx + 9, sy + 2, .5, o, 20 + i);
          else if (k === 1) s = ell(sx, sy + .6, 9 * q[3], 2.4, "#1B2A3A", 0, .08) + papyrus(sx, sy, q[3], o, 30 + i) + papyrus(sx + 8 * q[3], sy + 2, q[3] * .7, o, 40 + i);
          else if (k === 2) s = ell(sx + 2, sy + 1.6, 12, 3, "#1B2A3A", 0, .1) + block(q[0] - .5, q[1] - .4, 1.0, .8, .6, o) + block(q[0] + .55, q[1] + .1, .7, .7, .42, o) + (o.snow ? "" : T.tuft(sx - 9, sy + 2, o.night ? "#56704E" : "#9DB45E", 1));
          else if (k === 3) s = ell(sx + 2, sy + 1.2, 9, 2.4, "#1B2A3A", 0, .1) + jar(q[0], q[1], 1.5, o) + jar(q[0] + .55, q[1] + .35, 1.05, o);
          else s = ell(sx, sy + .6, 14, 2.8, "#1B2A3A", 0, .1) + (o.snow ? block(q[0], q[1], .9, .8, .5, o) : camel(sx, sy, .92, o)) + papyrus(sx + 15, sy + 2, .55, o, 50 + i);
          out.push({ x: q[0], y: q[1], s: s });
        });
        return out;
      },
      fg: function(o){ return o.night ? T.firefly(88, 204, .3) + T.firefly(306, 216, 1.2) + T.firefly(246, 238, 2.1) : ""; }
    })
  };

  /* ------------------------------------------------------------------ the yard -------------------------------------- */
  /* the obelisk: a square shaft tapering to its gold tip, half as wide as w(z) at height z */
  var OB = { c: [1.8, 1.8], z0: .62, z1: 4.75, zt: 5.45, w0: .56, w1: .35 };
  function obW(z){ return OB.w0 + (OB.w1 - OB.w0) * (z - OB.z0) / (OB.z1 - OB.z0); }
  /* a point on the obelisk's front face (turned left) or its side (turned right): u across, z up */
  function obPt(face, u, z){ var w = obW(z); return face === "L" ? P(OB.c[0] + u, OB.c[1] + w, z) : P(OB.c[0] + w, OB.c[1] - u, z); }
  function obPath(face, pts, zc, k, open){ return "M" + pts.map(function(q){ return S2(obPt(face, q[0] * k, zc + q[1] * k)); }).join(" L") + (open ? "" : " Z"); }
  /* the four pictures carved on it, drawn in a face's own plane as plain lines (the face is half a unit wide: anything
     finer turns to a blot): a sun, an eye, a wave and a tooth. Each fits in a square of -.6 to .6 */
  var GLYPH = {
    sun: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function(i){ var a = i * Math.PI / 5; return [Math.cos(a) * .5, Math.sin(a) * .5]; }),
    eye: [[-.62, 0], [-.3, .3], [0, .38], [.3, .3], [.62, 0], [.3, -.24], [0, -.3], [-.3, -.24]],
    wave: [[-.6, -.14], [-.36, .14], [-.12, -.14], [.12, .14], [.36, -.14], [.6, .14]],
    tooth: [[-.5, .42], [-.25, .54], [0, .42], [.25, .54], [.5, .42], [.54, .04], [.36, -.6], [.15, -.54], [0, -.1], [-.15, -.54], [-.36, -.6], [-.54, .04]]
  };
  function sphinxAt(){ return { z0: .52, X0: 1.08, X1: 2.52 }; }
  var yard = {
    "palm-oasis": {
      note: "A little pool in the sand with two date palms leaning over it, papyrus at the edge and a water jar", spot: [3.35, 3.4],
      egg: { n: "The date palm oasis", does: "a little crocodile peeks out of the pool and grins", say: "A little crocodile! It grows new teeth its whole life. I only get the one go." }, anim: "tp-peek 2.6s",
      draw: function(o){
        var c = P(2.0, 2.2, 0), x = c[0], y = c[1], s = ell(x + 2, y + 3, 33, 13, "#1B2A3A", 0, .1);
        var gr = o.snow ? ["#EEF4FA", "#D6E4F1"] : o.night ? ["#5E8458", "#4A6E4A"] : ["#A9CC6E", "#86B056"];
        var water = o.snow ? "#CFE6F4" : o.night ? "#3E6E98" : K.water, wl = o.snow ? "#FFFFFF" : o.night ? "#7FA8CC" : K.waterLight;
        /* the grass round the pool, the palms at its back, then the water */
        s += FO(lumps(x, y - 1, 31, 23, 11, .5), gr[0], 1.5) + F(lumps(x + 2, y + 1, 27, 29, 10, .48), gr[1], .5);
        var a = P(.35, 1.9, 0), b = P(2.4, .45, 0);
        s += datePalm(a[0], a[1], 44, -7, 1.0, o) + datePalm(b[0], b[1], 34, 8, .84, o);
        var pool = lumps(x + 1.4, y + 1.4, 21, 27, 10, .46);
        s += FO(pool, water, 1.3) + F(lumps(x + 5, y + 3.2, 14.6, 33, 9, .4), o.snow ? "#B9D9EC" : o.night ? "#335E86" : K.waterShade, .55);
        if (!o.snow) s += G("tp-water", L("M" + f(x - 11) + " " + f(y) + " q4 -1.6 8 0 M" + f(x + 3) + " " + f(y + 5) + " q4 -1.6 8 0 M" + f(x - 5) + " " + f(y + 7) + " q3 -1.2 6 0", 1.1, wl, .9));
        /* papyrus at the left of it, stones and a water jar on the right */
        var pp = P(.5, 3.0, 0); s += papyrus(pp[0], pp[1], .85, o, 5);
        [[3.2, 2.75, 4.4, 3.2], [2.55, 3.35, 3.4, 2.4]].forEach(function(r, k){ var q = P(r[0], r[1], 0), d = lumps(q[0], q[1] - r[3] * .6, r[2], 40 + k, 8, r[3] / r[2]); s += F(d, o.night ? "#A69A86" : "#E6D6B4") + F(lumps(q[0] + r[2] * .3, q[1] - r[3] * .4, r[2] * .62, 44 + k, 7, r[3] / r[2]), o.night ? "#84786A" : "#C4B08C", .9) + O(d, 1.2) + (o.snow ? F(lumps(q[0] - 1, q[1] - r[3] * 1.1, r[2] * .7, 48 + k, 7, .3), "#FFFFFF") : ""); });
        s += jar(3.5, .8, 1.25, o);
        return s;
      },
      bits: function(o){
        /* the crocodile, up to its eyes and its long snout in the water, grinning with every tooth */
        var c = P(2.0, 2.2, 0), x = c[0] + 3, y = c[1] + 3, g = o && o.night ? ["#5E8A5E", "#46704A"] : ["#7FB05A", "#5E9444"], s = "";
        s += op(ell(x, y + 1.6, 15, 4.2, "none", 0).replace('fill="none"', 'fill="none" stroke="#FFFFFF" stroke-width="1"'), .9);
        s += FO("M" + f(x - 13) + " " + f(y + 1) + " Q" + f(x - 14) + " " + f(y - 4.6) + " " + f(x - 7) + " " + f(y - 5.4) + " L" + f(x + 4) + " " + f(y - 5.6) + " Q" + f(x + 12) + " " + f(y - 5) + " " + f(x + 11.4) + " " + f(y + 1) + " Z", g[0], 1.2);
        s += circ(x + 3.6, y - 6.6, 3, g[0], 1.1) + circ(x + 8.6, y - 6.2, 3, g[0], 1.1) + circ(x + 3.4, y - 7, 1.7, "#FFFDF6", .8) + circ(x + 8.4, y - 6.6, 1.7, "#FFFDF6", .8) + circ(x + 3.2, y - 6.8, .8, INK) + circ(x + 8.2, y - 6.4, .8, INK);
        s += circ(x - 11, y - 3.4, .7, g[1]) + circ(x - 8.6, y - 3.8, .7, g[1]) + L("M" + f(x - 2) + " " + f(y - 4) + " q2 -1 4 0 M" + f(x - 7) + " " + f(y - 4.4) + " q2 -1 4 0", .8, g[1]);
        /* the grin: a white row of little teeth along the jaw */
        var tz = ""; for (var i = 0; i < 7; i++) tz += "M" + f(x - 11.6 + i * 3) + " " + f(y - 1.6) + " l1.5 2.6 l1.5 -2.6 Z ";
        s += FO(tz, "#FFFFFF", .7) + L("M" + f(x - 12.4) + " " + f(y - 1.6) + " H" + f(x + 10), .9);
        return s;
      }
    },
    "obelisk": {
      note: "A tall obelisk of rose granite on a stepped base, a gold tip and four carved pictures: a sun, an eye, a wave and a tooth", spot: [3.35, 3.4],
      egg: { n: "The obelisk", does: "its gold tip catches the light and sparkles", say: "Four carvings: a sun, an eye, a wave and a tooth. The tooth was my idea." }, anim: "tp-pop 2.4s",
      draw: function(o){
        var n = o.night, s = ell.apply(null, P(2.0, 2.0, 0).concat([27, 10, "#1B2A3A", 0, .12])), cx = OB.c[0], cy = OB.c[1], i;
        var base = o.snow ? { top: "#FFFFFF", left: STONE.c, right: STONE.s } : { top: STONE.top, left: STONE.c, right: STONE.s };
        var gr = n ? ["#C99C8C", "#A67C70", "#7E5A52"] : ["#EDBBA2", "#C98F7A", "#9A5E50"];
        s += box(.85, .85, 0, 1.9, 1.9, .3, base, { sw: 1.5, si: .9 }) + box(1.12, 1.12, .3, 1.36, 1.36, .32, base, { sw: 1.4, si: .9 });
        s += L(D([[.85 + .63, 2.75, .04], [.85 + .63, 2.75, .26]], true) + D([[.85 + 1.27, 2.75, .04], [.85 + 1.27, 2.75, .26]], true) + D([[2.75, .85 + .63, .04], [2.75, .85 + .63, .26]], true) + D([[2.75, .85 + 1.27, .04], [2.75, .85 + 1.27, .26]], true), .7, INK, .3);
        /* the shaft: the front in the light, the side in shade, a fleck or two of the granite */
        var w0 = OB.w0, w1 = OB.w1, z0 = OB.z0, z1 = OB.z1;
        var fl = [[cx - w0, cy + w0, z0], [cx + w0, cy + w0, z0], [cx + w1, cy + w1, z1], [cx - w1, cy + w1, z1]], fr = [[cx + w0, cy + w0, z0], [cx + w0, cy - w0, z0], [cx + w1, cy - w1, z1], [cx + w1, cy + w1, z1]];
        s += F(D(fl), gr[0]) + F(D(fr), gr[1]);
        /* the carvings, cut dark into the stone; the tooth is inlaid in ivory */
        var RJ0 = ' stroke-linejoin="round" stroke-linecap="round"/>';
        var cut = function(face, name, zc){
          var g = GLYPH[name], k = obW(zc) * .86, c = face === "L" ? gr[2] : mix(gr[2], "#3B2A30", .3), out, e = obPt(face, 0, zc);
          if (name === "wave") out = L(obPath(face, g, zc + .2 * k, k, true) + " " + obPath(face, g, zc - .34 * k, k, true), 1, c);
          else if (name === "tooth") out = F(obPath(face, g, zc, k), n ? "#E8DCC8" : face === "L" ? "#FFF8E8" : "#F1E2CC") + L(obPath(face, g, zc, k), .9, c);
          else out = L(obPath(face, g, zc, k), 1, c) + circ(e[0], e[1], name === "sun" ? .55 : .85, c);
          return out.replace(/\/>/g, RJ0);
        };
        s += cut("L", "sun", 3.98) + cut("L", "eye", 3.14) + cut("L", "wave", 2.3) + cut("L", "tooth", 1.42);
        s += cut("R", "eye", 3.98) + cut("R", "wave", 3.14) + cut("R", "tooth", 2.3) + cut("R", "sun", 1.42);
        s += L(D([[cx + w0, cy + w0, z0], [cx + w1, cy + w1, z1]], true), 1.2) + O(D([fl[0], fl[1], fr[1], fr[2], fl[2], fl[3]]), 1.7);
        /* the gold tip */
        var tp = [cx, cy, OB.zt];
        s += F(D([fl[3], fl[2], tp]), GOLD[0]) + F(D([fr[3], fr[2], tp]), GOLD[1]) + L(D([fl[2], tp], true), 1.1) + O(D([fl[3], fl[2], fr[2], tp]), 1.6);
        var t2 = P(cx - .1, cy + .14, OB.zt - .3); s += L("M" + f(t2[0] - .6) + " " + f(t2[1] + 1.6) + " l1 -2.6", 1.2, GOLD[2], .9);
        if (o.snow) s += F(D([[1.12, 1.12, .63], [2.48, 1.12, .63], [2.48, 1.6, .63], [1.12, 1.6, .63]]), "#FFFFFF", .9);
        /* a tuft of grass and a small stone at its foot */
        var g1 = P(.7, 2.9, 0), g2 = P(3.0, 2.2, 0);
        s += T.tuft(g1[0], g1[1], o.snow ? "#C9D9E6" : n ? "#56704E" : "#9DB45E", 1) + ell(g2[0], g2[1], 2.6, 1.6, n ? "#A69A86" : "#E6D6B4", 1);
        return s;
      },
      bits: function(){
        var t = P(OB.c[0], OB.c[1], OB.zt), x = t[0], y = t[1], r = "";
        for (var i = 0; i < 8; i++){ var a = i * Math.PI / 4 + .2; r += "M" + f(x + Math.cos(a) * 7) + " " + f(y + 1 + Math.sin(a) * 7) + " L" + f(x + Math.cos(a) * 12) + " " + f(y + 1 + Math.sin(a) * 12) + " "; }
        return L(r, 1.6, "#FFE27A") + T.dmStar(x - 1, y, 6.4, "#FFFFFF", "") + T.dmStar(x + 9, y - 7, 3.4, "#FFE27A", "") + T.dmStar(x - 10, y + 6, 3, "#FFFFFF", "");
      }
    },
    "sphinx": {
      note: "A sphinx lying on its plinth in a striped blue and gold headcloth, with a big friendly smile and perfect teeth", spot: [3.4, 3.45],
      egg: { n: "The smiling sphinx", does: "its perfect teeth sparkle and it winks", say: "The sphinx asked me a riddle: what has a crown and roots, but isn't a king or a tree? Me!" }, anim: "tp-pop 2.6s",
      draw: function(o){
        var n = o.night, M = sphinxAt(), z0 = M.z0, X0 = M.X0, X1 = M.X1, s = ell.apply(null, P(2.0, 2.0, 0).concat([33, 12, "#1B2A3A", 0, .12])), i;
        var st = n ? { c: "#CFAE72", s: "#A88A54", top: "#E2C88E", d: "#7E663C" } : { c: "#EBC376", s: "#C79A52", top: "#F8DC98", d: "#9C7430" };
        var pl = { top: o.snow ? "#FFFFFF" : STONE.top, left: STONE.c, right: STONE.s };
        /* the plinth: a low step, the block, a painted band along its front */
        s += box(.3, .08, 0, 3.0, 3.5, .16, pl, { sw: 1.5, si: .9 }) + box(.5, .25, .16, 2.6, 3.17, z0 - .16, pl, { sw: 1.5, si: .9 });
        for (i = 0; i < 9; i++) s += F(D(onY(3.42, rectUV(.56 + i * .285, .56 + i * .285 + .2, .27, .41))), [TURQ[0], RED[0], GOLD[0]][i % 3]);
        for (i = 0; i < 10; i++) s += F(D(onX(3.1, rectUV(.34 + i * .31, .34 + i * .31 + .2, .27, .41))), [LAPIS[1], RED[1], GOLD[1]][i % 3]);
        /* the tail, round the haunch and along the plinth */
        var tl = "M" + S2(P(X1 - .1, .5, z0 + .5)) + " Q" + S2(P(X1 + .5, .4, z0 + .3)) + " " + S2(P(X1 + .42, 1.0, z0 + .02)) + " Q" + S2(P(X1 + .38, 1.6, z0)) + " " + S2(P(X1 + .46, 2.1, z0));
        var te = P(X1 + .46, 2.1, z0);
        s += inked(tl, 2.2, st.c, 2) + FO("M" + f(te[0] + 1) + " " + f(te[1] - 2) + " q-4 0 -5.6 4 q4 1 6.6 -1.4 z", st.d, 1);
        /* the body: its top along the back, a haunch behind and the shoulders in front */
        var zTop = function(y){ return z0 + .9 + .22 * Math.exp(-Math.pow((y - .92) / .34, 2)) + .14 * Math.exp(-Math.pow((y - 2.22) / .3, 2)); };
        var prof = [[.47, z0], [.46, z0 + .46], [.5, z0 + .8], [.6, zTop(.6) - .06]], y;
        for (y = .7; y < 2.41; y += .1) prof.push([y, zTop(y)]);
        prof.push([2.42, z0 + .98]);
        var topNear = prof.slice(3).map(function(q){ return [X1, q[0], q[1]]; }), topFar = prof.slice(3).map(function(q){ return [X0, q[0], q[1]]; }).reverse();
        s += FO(D(topNear.concat(topFar)), st.top, 1.6);
        s += FO(D(prof.concat([[2.42, z0]]).map(function(q){ return [X1, q[0], q[1]]; })), st.s, 1.6);
        /* the haunch: a round thigh on the flank, the hind paw lying along the plinth */
        var th = []; for (i = 0; i <= 12; i++){ var a = (-8 + i * 11) * Math.PI / 180; th.push([X1, 1.02 + Math.cos(a) * .62, z0 + .08 + Math.sin(a) * .86]); }
        s += F(D(th.concat([[X1, th[12][1], z0]])), mix(st.c, st.s, .4)) + L(D(th, true), 1.2) + L(D([[X1, 1.9, z0 + .9], [X1, 2.0, z0 + .2]], true), 1, INK, .3);
        s += box(X1, 1.05, z0, .3, .95, .25, { top: st.top, left: st.c, right: st.s }, { sw: 1.3, si: .8 }) + L(D([[X1 + .1, 2.0, z0 + .04], [X1 + .1, 2.0, z0 + .2]], true) + D([[X1 + .2, 2.0, z0 + .04], [X1 + .2, 2.0, z0 + .2]], true), .8, INK, .5);
        if (o.snow) s += F(D([[X0 + .2, .8, zTop(.8) + .02], [X1 - .2, .8, zTop(.8) + .02], [X1 - .2, 1.9, zTop(1.9) + .02], [X0 + .2, 1.9, zTop(1.9) + .02]]), "#FFFFFF", .9);
        /* the chest, and the two forelegs stretched out in front, toes cut into the paws */
        s += FO(D(onY(2.42, rectUV(X0, X1, z0, z0 + .98))), st.c, 1.5);
        [X0, X1 - .44].forEach(function(lx){
          s += box(lx, 2.42, z0, .44, .98, .34, { top: st.top, left: st.c, right: st.s }, { sw: 1.4, si: .8 });
          s += L(D([[lx + .15, 3.4, z0 + .04], [lx + .15, 3.4, z0 + .26]], true) + D([[lx + .3, 3.4, z0 + .04], [lx + .3, 3.4, z0 + .26]], true), .9, INK, .55);
        });
        /* the head, big and friendly, in screen space over the chest: the headcloth behind, its lappets on the chest,
           the face, the brow band, and the smile */
        var h = P((X0 + X1) / 2, 2.5, z0 + 1.0), hx = h[0] - 1.5, hy = h[1] - 1, X = function(a){ return f(hx + a); }, Y = function(b){ return f(hy + b); };
        var wingR = " C" + X(12.6) + " " + Y(-10) + " " + X(15) + " " + Y(-5) + " " + X(16.2) + " " + Y(.6) + " L" + X(12) + " " + Y(2.4) + " L" + X(11) + " " + Y(5.6);
        var cloth = "M" + X(-9) + " " + Y(-17) + " C" + X(-10) + " " + Y(-27) + " " + X(-4) + " " + Y(-31) + " " + X(1) + " " + Y(-31) + " C" + X(7) + " " + Y(-31) + " " + X(12) + " " + Y(-27) + " " + X(11) + " " + Y(-17) +
          wingR + " Q" + X(8.4) + " " + Y(7.6) + " " + X(6) + " " + Y(5.6) + " L" + X(6) + " " + Y(1) +
          " L" + X(-5) + " " + Y(.4) + " L" + X(-5.4) + " " + Y(5) + " Q" + X(-8) + " " + Y(7) + " " + X(-10.4) + " " + Y(5) + " L" + X(-11) + " " + Y(1.6) + " L" + X(-14.4) + " " + Y(-.8) + " C" + X(-13.2) + " " + Y(-7) + " " + X(-10.6) + " " + Y(-11) + " " + X(-9) + " " + Y(-17) + " Z";
        s += FO(cloth, LAPIS[0], 1.6);
        var sg = "M" + X(-13.4) + " " + Y(-3.4) + " L" + X(-8) + " " + Y(-1.6) + " M" + X(-12.2) + " " + Y(-7.4) + " L" + X(-8) + " " + Y(-5.8) + " M" + X(-10.6) + " " + Y(-11.6) + " L" + X(-7) + " " + Y(-10.2) +
          " M" + X(15) + " " + Y(-2.2) + " L" + X(9) + " " + Y(-1) + " M" + X(13.6) + " " + Y(-6.4) + " L" + X(9.4) + " " + Y(-5.2) + " M" + X(12) + " " + Y(-11) + " L" + X(8.6) + " " + Y(-9.8) +
          " M" + X(-10.5) + " " + Y(3.2) + " h5 M" + X(6.2) + " " + Y(3.6) + " h5.2";
        s += L(sg, 1.7, GOLD[0]) + L("M" + X(-7.6) + " " + Y(-25) + " Q" + X(1) + " " + Y(-30.4) + " " + X(9.6) + " " + Y(-25) + " M" + X(-5) + " " + Y(-28.4) + " Q" + X(1) + " " + Y(-31.6) + " " + X(7) + " " + Y(-28.4), 1.6, GOLD[0]);
        s += F("M" + X(11) + " " + Y(-17) + wingR + " Q" + X(9.6) + " " + Y(6.8) + " " + X(8.4) + " " + Y(6.6) + " L" + X(8.6) + " " + Y(-16) + " Z", INK, .16) + O(cloth, 1.6);
        /* the face */
        var face = "M" + X(-9) + " " + Y(-15) + " C" + X(-9.4) + " " + Y(-23) + " " + X(-4) + " " + Y(-24) + " " + X(.6) + " " + Y(-24) + " C" + X(6) + " " + Y(-24) + " " + X(10.6) + " " + Y(-23) + " " + X(10) + " " + Y(-15) +
          " C" + X(9.6) + " " + Y(-7) + " " + X(5.4) + " " + Y(-2.4) + " " + X(.4) + " " + Y(-2.4) + " C" + X(-4.6) + " " + Y(-2.4) + " " + X(-8.6) + " " + Y(-7) + " " + X(-9) + " " + Y(-15) + " Z";
        s += FO(face, st.top, 1.5) + F("M" + X(6.6) + " " + Y(-22.6) + " C" + X(9.6) + " " + Y(-21) + " " + X(10.4) + " " + Y(-18) + " " + X(10) + " " + Y(-15) + " C" + X(9.6) + " " + Y(-7) + " " + X(5.4) + " " + Y(-2.4) + " " + X(.4) + " " + Y(-2.4) + " C" + X(6) + " " + Y(-6) + " " + X(8) + " " + Y(-14) + " " + X(6.6) + " " + Y(-22.6) + " Z", st.c, .9);
        s += FO("M" + X(-9.4) + " " + Y(-18.4) + " Q" + X(.6) + " " + Y(-22.6) + " " + X(10.4) + " " + Y(-18.4) + " L" + X(10.2) + " " + Y(-22) + " Q" + X(.6) + " " + Y(-26.6) + " " + X(-9.2) + " " + Y(-22) + " Z", GOLD[0], 1.1);
        /* its eyes, lined the old way, a small nose, rosy cheeks */
        s += G("tp-sphinx-eyes", ell(hx - 4.2, hy - 14.4, 1.3, 1.9, INK, 0) + ell(hx + 4.6, hy - 14.4, 1.3, 1.9, INK, 0) + circ(hx - 3.8, hy - 15.1, .5, "#FFFFFF") + circ(hx + 5, hy - 15.1, .5, "#FFFFFF"));
        s += L("M" + X(-6.4) + " " + Y(-17.4) + " q2.2 -1.4 4.4 0 M" + X(2.4) + " " + Y(-17.4) + " q2.2 -1.4 4.4 0", .9) + L("M" + X(-5.6) + " " + Y(-13.6) + " l-2 .6 M" + X(6) + " " + Y(-13.6) + " l2 .6", .8) + L("M" + X(.2) + " " + Y(-13.6) + " q-1 2 .6 2.6", .9, st.d);
        s += op(ell(hx - 6, hy - 10.6, 1.9, 1.2, "#F08FA0", 0), .6) + op(ell(hx + 6.8, hy - 10.6, 1.9, 1.2, "#F08FA0", 0), .6);
        /* the smile: a wide row of perfect white teeth */
        var grin = "M" + X(-5.6) + " " + Y(-9.4) + " Q" + X(.4) + " " + Y(-7.6) + " " + X(6.4) + " " + Y(-9.4) + " Q" + X(5.4) + " " + Y(-3.6) + " " + X(.4) + " " + Y(-3.4) + " Q" + X(-4.6) + " " + Y(-3.6) + " " + X(-5.6) + " " + Y(-9.4) + " Z";
        s += FO(grin, "#FFFFFF", 1.2) + L("M" + X(-2.6) + " " + Y(-8.4) + " v4.6 M" + X(.4) + " " + Y(-8) + " v4.6 M" + X(3.4) + " " + Y(-8.4) + " v4.6", .6, "#9AA8B6") + L("M" + X(-4.8) + " " + Y(-6.4) + " Q" + X(.4) + " " + Y(-5.2) + " " + X(5.6) + " " + Y(-6.4), .6, "#9AA8B6");
        s += T.dmStar(hx + 6.6, hy - 8.6, 2.6, "#FFFFFF", "tp-twinkle", .6);
        if (o.snow) s += FO("M" + X(-8) + " " + Y(-25.6) + " Q" + X(1) + " " + Y(-33.6) + " " + X(10) + " " + Y(-25.6) + " q-3 2.4 -6 0 q-3 2.4 -6 0 q-3 2.4 -6 0 z", "#FFFFFF", 1);
        return s;
      },
      bits: function(o){
        /* a wink, and the sparkle off its teeth */
        var M = sphinxAt(), h = P((M.X0 + M.X1) / 2, 2.5, M.z0 + 1.0), hx = h[0] - 1.5, hy = h[1] - 1, top = o && o.night ? "#E2C88E" : "#F8DC98";
        var s = ell(hx + 4.6, hy - 14.4, 2, 2.5, top, 0) + L("M" + f(hx + 2.8) + " " + f(hy - 14.6) + " q1.8 1.8 3.6 0", 1.1);
        s += T.dmStar(hx + 5, hy - 7, 6.4, "#FFFFFF", "") + T.dmStar(hx - 9, hy - 5, 3, "#FFE27A", "") + T.dmStar(hx + 13, hy - 14, 3.2, "#FFFFFF", "") + L("M" + f(hx + 10.6) + " " + f(hy - 3.4) + " l3 1.6 M" + f(hx + 11.6) + " " + f(hy - 8) + " l3.4 -.6", 1.2, "#FFE27A");
        return s;
      }
    }
  };

  /* ------------------------------------------------------------------ the outfits ----------------------------------- */
  /* Timmy's box: 200 x 262, y from -30; his eyes at y 84, his smile from 101 to 112, his body's edge at 110 runs from
     x 50.6 to 149.4 and the gum line meets it lower down (157 in the middle, 143 at x 65 and 135) */
  var RJ = ' stroke-linejoin="round" stroke-linecap="round"', O14 = 'stroke="' + INK + '" stroke-width="1.4"' + RJ, O2r = O2 + RJ, O3r = O3 + RJ, O4r = O4 + RJ;
  var ln = function(d, col, w, opa, extra){ return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '"' + (extra || RJ) + (opa ? ' opacity="' + opa + '"' : "") + "/>"; };
  /* a broad collar: curves across his chest, k from 0 (under his chin) to 1 (its lowest edge) */
  function colEnds(k){ return { l: [50.6 + .8 * k, 110 + 14 * k], r: [149.4 - .8 * k, 110 + 14 * k], c: 124 + 54 * k }; }
  function colLine(k){ var e = colEnds(k); return "M" + f(e.l[0]) + " " + f(e.l[1]) + " Q100 " + f(e.c) + " " + f(e.r[0]) + " " + f(e.r[1]); }
  function colBand(a, b){ var A = colEnds(a), B = colEnds(b); return colLine(a) + " L" + f(B.r[0]) + " " + f(B.r[1]) + " Q100 " + f(B.c) + " " + f(B.l[0]) + " " + f(B.l[1]) + " Z"; }
  function colPt(k, u){ var e = colEnds(k), v = 1 - u; return [v * v * e.l[0] + 2 * u * v * 100 + u * u * e.r[0], v * v * e.l[1] + 2 * u * v * e.c + u * u * e.r[1]]; }
  function collar(rows, drops){
    var s = "", last = rows[rows.length - 1][1];
    rows.forEach(function(r){
      s += '<path d="' + colBand(r[0], r[1]) + '" fill="' + r[2] + '"/>';
      if (r[4]){ var d = ""; for (var i = 0; i < r[4]; i++){ var u = (i + .5) / r[4], a = colPt(r[0], u), b = colPt(r[1], u); d += "M" + f(a[0]) + " " + f(a[1]) + " L" + f(b[0]) + " " + f(b[1]) + " "; } s += ln(d, r[3], 1.2, .9); }
    });
    rows.slice(1).forEach(function(r){ s += ln(colLine(r[0]), INK, 1.2, .75); });
    if (drops) for (var i = 0; i < drops; i++){ var q = colPt(last + .03, .13 + .74 * i / (drops - 1)); s += '<ellipse cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" rx="2.1" ry="2.7" fill="' + GOLD[0] + '" ' + O14.replace("1.4", "1.1") + "/>"; }
    return s + '<path d="' + colBand(0, last) + '" fill="none" ' + O3r + "/>" + ln(colLine(.045), "#FFFFFF", 1.6, .55);
  }
  /* a little cobra rearing on a brow band, its hood spread: (cx, y) the middle of the band */
  function cobra(cx, y){
    var X = function(a){ return f(cx + a); }, Y = function(b){ return f(y + b); };
    return p("M" + X(-3.4) + " " + Y(4) + " C" + X(-11) + " " + Y(-4) + " " + X(-9.6) + " " + Y(-16) + " " + X(0) + " " + Y(-19) + " C" + X(9.6) + " " + Y(-16) + " " + X(11) + " " + Y(-4) + " " + X(3.4) + " " + Y(4) + " Z", GOLD[0], O2r) +
      ln("M" + X(-4.6) + " " + Y(-9.4) + " Q" + X(0) + " " + Y(-6.6) + " " + X(4.6) + " " + Y(-9.4) + " M" + X(-4) + " " + Y(-4.4) + " Q" + X(0) + " " + Y(-2) + " " + X(4) + " " + Y(-4.4), TURQ[0], 2) + ln("M" + X(0) + " " + Y(-12.6) + " V" + Y(2), RED[0], 1.6) +
      '<ellipse cx="' + X(0) + '" cy="' + Y(-19.6) + '" rx="4.6" ry="3.9" fill="' + GOLD[0] + '" ' + O2r + "/>" + '<circle cx="' + X(-1.8) + '" cy="' + Y(-20.2) + '" r=".95" fill="' + INK + '"/><circle cx="' + X(1.8) + '" cy="' + Y(-20.2) + '" r=".95" fill="' + INK + '"/>' +
      ln("M" + X(0) + " " + Y(-16.4) + " v2.4 l-1.2 1.4 M" + X(0) + " " + Y(-14) + " l1.2 1.4", RED[0], 1);
  }
  /* the headcloth's dome over his head: its left edge is a curve from the brow (t 0) to the top (t 1) */
  function domeEdge(t){ var v = 1 - t; return [v * v * v * 43 + 3 * v * v * t * 38 + 3 * v * t * t * 62 + t * t * t * 100, v * v * v * 60 + 3 * v * v * t * 30 + 3 * v * t * t * 10 + t * t * t * 10]; }
  function domeArc(t){ var e = domeEdge(t); return [e, 200 - e[0], e[1] - (100 - e[0]) * .27]; }
  function domeBand(a, b){ var A = domeArc(a), B = domeArc(b); return "M" + S2(A[0]) + " Q100 " + f(A[2]) + " " + f(A[1]) + " " + f(A[0][1]) + " L" + f(B[1]) + " " + f(B[0][1]) + " Q100 " + f(B[2]) + " " + S2(B[0]) + " Z"; }
  /* the cloth's wing down to his shoulder: its outer edge on the left, t 0 at his temple, t 1 at the corner */
  function wingEdge(t){ var v = 1 - t; return [v * v * v * 36 + 3 * v * v * t * 32 + 3 * v * t * t * 22 + t * t * t * 12, v * v * v * 56 + 3 * v * v * t * 78 + 3 * v * t * t * 96 + t * t * t * 116]; }
  var nemesBack = (function(){
    var s = p("M100 12 C62 12 40 30 36 56 C32 78 22 96 12 116 Q34 124 58 118 L142 118 Q166 124 188 116 C178 96 168 78 164 56 C160 30 138 12 100 12 Z", LAPIS[0], O4r), st = "";
    [[.06, .2], [.34, .48], [.62, .76], [.88, .97]].forEach(function(q){
      var a = wingEdge(q[0]), b = wingEdge(q[1]);
      st += "M" + f(a[0] + 1.4) + " " + f(a[1]) + " L62 " + f(a[1] - 7) + " L62 " + f(b[1] - 7) + " L" + f(b[0] + 1.4) + " " + f(b[1]) + " Z M" + f(200 - a[0] - 1.4) + " " + f(a[1]) + " L138 " + f(a[1] - 7) + " L138 " + f(b[1] - 7) + " L" + f(200 - b[0] - 1.4) + " " + f(b[1]) + " Z ";
    });
    return s + '<path d="' + st + '" fill="' + GOLD[0] + '"/>' + '<path d="M164 56 C168 78 178 96 188 116 Q170 122.6 152 119 C158 100 158 78 152 58 Z" fill="' + INK + '" opacity=".14"/>' +
      '<path d="M100 12 C62 12 40 30 36 56 C32 78 22 96 12 116 Q34 124 58 118 L142 118 Q166 124 188 116 C178 96 168 78 164 56 C160 30 138 12 100 12 Z" fill="none" ' + O4r + "/>";
  })();
  var nemesTop = (function(){
    var dome = "M43 60 C38 30 62 10 100 10 C138 10 162 30 157 60 Q100 45 43 60 Z", s = p(dome, LAPIS[0], O4r), st = "";
    [[.1, .24], [.38, .52], [.66, .8]].forEach(function(q){ st += domeBand(q[0], q[1]) + " "; });
    s += '<path d="' + st + '" fill="' + GOLD[0] + '"/>' + '<path d="M128 16.6 C150 26 160 42 157 60 Q146 56.6 136 54.4 C140 40 138 28 128 16.6 Z" fill="' + INK + '" opacity=".14"/>' + '<path d="' + dome + '" fill="none" ' + O4r + "/>" +
      ln("M58 30 Q70 17 88 13.6", "#FFFFFF", 2.6, .45);
    /* the lappets hanging in front of his shoulders, striped across */
    var lap = function(m){
      var X = function(v){ return f(100 + (v - 100) * m); }, d = "M" + X(41) + " 62 L" + X(58) + " 58 Q" + X(60.6) + " 100 " + X(64) + " 134 Q" + X(56) + " 146 " + X(47) + " 137 Q" + X(41.4) + " 100 " + X(41) + " 62 Z", g = "";
      for (var y = 72; y < 132; y += 16){ var xl = 41.4 + (y - 62) / 75 * 5.6, xr = 58.4 + (y - 58) / 76 * 5.6; g += "M" + X(xl) + " " + f(y) + " L" + X(xr) + " " + f(y - 2.4) + " L" + X(xr + .5) + " " + f(y + 5) + " L" + X(xl + .5) + " " + f(y + 7.4) + " Z "; }
      return p(d, LAPIS[0], O3r) + '<path d="' + g + '" fill="' + GOLD[0] + '"/>' + (m < 0 ? '<path d="' + d + '" fill="' + INK + '" opacity=".12"/>' : "") + '<path d="' + d + '" fill="none" ' + O3r + "/>";
    };
    s += lap(1) + lap(-1);
    /* the gold band across his brow, and the cobra */
    s += p("M41 58 Q100 42 159 58 L159 67 Q100 51 41 67 Z", GOLD[0], O3r) + ln("M46 60.6 Q100 45.6 154 60.6", GOLD[2], 1.8, .9) + cobra(100, 53.6);
    return s;
  })();
  var crownTop = (function(){
    var s = "";
    /* the red crown's tall back, the curl of wire at its front, the white crown rising out of it, then its red rim */
    s += p("M116 26 L127 -24 Q135 -30 143 -24 L158 28 Z", RED[1], O4r) + ln("M130.6 -18 L124 16", RED[2], 2.2, .6);
    s += ln("M68 22 C60 6 48 -6 37 0 C29 5 31 17 40 17 C46.4 17 47.6 9.6 42.6 8.4", INK, 6) + ln("M68 22 C60 6 48 -6 37 0 C29 5 31 17 40 17 C46.4 17 47.6 9.6 42.6 8.4", RED[0], 2.8);
    var white = "M60 26 C56 2 74 -14 90 -19 C83 -24 86 -34 97 -34 C108 -34 111 -24 104 -19 C120 -13 131 4 127 26 Q94 14 60 26 Z";
    s += p(white, "#FFFDF6", O4r) + '<path d="M106 -17.6 C120 -11 130 5 127 26 Q118 22.4 110 20.6 C114 6 112 -8 104 -19 Z" fill="#DCD3BE" opacity=".85"/>' + '<path d="' + white + '" fill="none" ' + O4r + "/>" + ln("M70 8 Q74 -4 84 -11", "#FFFFFF", 3, .9);
    var red = "M44 61 L37 25 Q100 9 163 25 L156 61 Q100 46 44 61 Z";
    s += p(red, RED[0], O4r) + '<path d="M134 17.6 Q150 21 163 25 L156 61 Q146 57.4 137 55 Q141 36 134 17.6 Z" fill="' + RED[1] + '"/>' + '<path d="' + red + '" fill="none" ' + O4r + "/>" + ln("M43 29.6 Q100 14 157 29.6", RED[2], 2.2, .8);
    s += p("M42.6 57 Q100 42 157.4 57 L156.6 66 Q100 51 43.4 66 Z", GOLD[0], O3r) + ln("M48 59.6 Q100 45.6 152 59.6", GOLD[2], 1.8, .9) + cobra(100, 53.2);
    return s;
  })();
  /* the crook and the flail, crossed on his chest: gold staffs banded in blue */
  var regalia = (function(){
    var butt = ' stroke-linecap="butt" stroke-linejoin="round"', s = "";
    var rod = "M79 147 L164 89", crook = "M121 147 L47 96.6 C37 90 27.6 81 29.4 70 C31 59.6 45 59.6 46.4 69.6 C47 75.6 42.6 79.4 38 77.4";
    /* the flail: its three strands of beads hanging from the top */
    [["M164 89 Q172 84 176.6 93 L178 112", 176.6, 93, 1.4 / 19], ["M164 89 Q176 80 184.4 90 L187 107", 184.4, 90, 2.6 / 17], ["M164 89 Q168 88 169.6 97 L170 115", 169.6, 97, .4 / 18]].forEach(function(q, k){
      s += ln(q[0], INK, 3.4) + ln(q[0], GOLD[0], 1.5);
      for (var i = 0; i < 3; i++){ var y = q[2] + 3.4 + i * 5.4, x = q[1] + (y - q[2]) * q[3]; s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="2.3" fill="' + [RED[0], TURQ[0], LAPIS[0]][(i + k) % 3] + '" ' + O14.replace("1.4", "1.1") + "/>"; }
      var ey = q[2] + 21, ex = q[1] + 21 * q[3]; s += '<ellipse cx="' + f(ex) + '" cy="' + f(ey) + '" rx="2.1" ry="3.4" fill="' + GOLD[0] + '" ' + O14.replace("1.4", "1.1") + "/>";
    });
    s += ln(rod, INK, 8.4) + ln(rod, GOLD[0], 5) + '<path d="' + rod + '" fill="none" stroke="' + LAPIS[0] + '" stroke-width="5" stroke-dasharray="5.4 6.6" stroke-dashoffset="-4"' + butt + "/>" + ln("M82 143.4 L161 89.4", GOLD[2], 1.2, .8) +
      '<circle cx="164.6" cy="88.6" r="4.6" fill="' + GOLD[0] + '" ' + O2r + "/>";
    s += ln(crook, INK, 8.4) + ln(crook, GOLD[0], 5) + '<path d="' + crook + '" fill="none" stroke="' + LAPIS[0] + '" stroke-width="5" stroke-dasharray="5.4 6.6" stroke-dashoffset="-4"' + butt + "/>" + ln("M118 142.4 L48 94.6", GOLD[2], 1.2, .8);
    /* a gold clasp where they cross */
    return s + p("M100 126.4 L106.6 133 L100 139.6 L93.4 133 Z", GOLD[0], O2r) + '<circle cx="100" cy="133" r="2.2" fill="' + RED[0] + '" ' + O14.replace("1.4", "1") + "/>";
  })();
  var scarab = (function(){
    var s = "", legs = "M91.4 128.6 L84 124.6 l-1.6 -3.4 M90.4 134.6 L82.4 135.4 l-2.6 2.6 M92 140.6 L86 145.4 l-.4 3.2 M108.6 128.6 L116 124.6 l1.6 -3.4 M109.6 134.6 L117.6 135.4 l2.6 2.6 M108 140.6 L114 145.4 l.4 3.2";
    s += ln(legs, INK, 3.6) + ln(legs, GOLD[0], 1.6);
    s += '<ellipse cx="100" cy="136" rx="10.4" ry="11.6" fill="' + GOLD[0] + '" ' + O3r + "/>" + '<ellipse cx="100" cy="136.6" rx="7.8" ry="9" fill="' + TURQ[0] + '" ' + O14 + "/>" +
      '<path d="M100 130.6 C104.6 131 107.8 134 107.8 137 C107.8 141.6 104.4 145 100.6 145.6 Z" fill="' + TURQ[1] + '" opacity=".8"/>' + ln("M92.6 131.4 Q100 133.6 107.4 131.4 M100 132.6 V145.4", INK, 1.3) +
      p("M94 126.4 Q94 119.6 100 119.6 Q106 119.6 106 126.4 Q100 129 94 126.4 Z", LAPIS[0], O2r) + ln("M96.6 121.6 l-1.6 -2.6 M103.4 121.6 l1.6 -2.6", INK, 1.6) + ln("M95.4 135 Q95.6 131.6 98 130.4", "#FFFFFF", 1.6, .8);
    return s;
  })();
  var outfits = {
    "scarab-collar": {
      note: "A broad beaded collar in turquoise, gold and red, a scarab at its center and a fringe of gold drops",
      face: collar([[0, .1, GOLD[0]], [.1, .36, TURQ[0], TURQ[1], 17], [.36, .44, GOLD[0]], [.44, .7, RED[0], RED[1], 15], [.7, .78, GOLD[0]], [.78, 1, LAPIS[0], LAPIS[1], 13]], 9) + scarab,
      say: ["Turquoise, gold and red. It really brings out my enamel.", "A scarab for luck. Floss for everything else.", "So many beads, and I counted every one. That's a good warm-up for counting teeth."]
    },
    "pharaoh-headdress": {
      note: "The pharaoh's striped blue and gold headcloth framing his face, a gold band across the brow and a small cobra on it",
      back: nemesBack, top: nemesTop,
      say: ["Blue and gold stripes. Very flattering on a molar.", "The cobra on my brow is friendly. Mostly it reminds me to floss.", "Study like a pyramid builder: one block at a time, every day."]
    },
    "pharaoh-robes": {
      note: "The tall double crown, white inside red, with a cobra on its band; a gold collar, and the crook and flail crossed on his chest",
      face: collar([[0, .12, GOLD[0]], [.12, .22, LAPIS[0]], [.22, .5, GOLD[0], GOLD[1], 15], [.5, .6, TURQ[0]], [.6, .84, GOLD[0], GOLD[1], 13]], 0) + regalia,
      top: crownTop,
      say: ["Two crowns in one: the upper arch and the lower. I rule both.", "The crook is for guiding. The flail is for plaque. Kidding. Use floss.", "A very tall crown on top. A very clean one underneath."]
    }
  };

  return { k: "egypt", homes: homes, scenes: scenes, yard: yard, outfits: outfits };
}
