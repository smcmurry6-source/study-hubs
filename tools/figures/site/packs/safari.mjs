/* The Safari collection of Timmy's place (tools/figures/site/sets.mjs, COLLECTIONS, lists its eight pieces; the shop's
   catalog has the same rows): golden grass, flat-topped acacias, a far snowy mountain and giraffes on the skyline. One
   self-contained function: the build hands it the kit's tools (place.mjs, TOOLS) and pastes its source into the files
   that draw it, so it may use nothing from outside itself but T. Structure: packs/thanksgiving.mjs.

   - home:    safari-lodge, a canvas tent lodge on a raised wooden deck under a tall thatched hip roof on timber poles:
              steps up to the deck, the door's flaps tied back, the window flaps rolled up over their screens, clay
              water jars on the side porch, hurricane lanterns on the front poles and a tooth carved on top of the ridge.
              It stands on posts, so no skirt runs along its foot (its base sits in the doorway's gap): dry grass at
              its corner posts instead.
   - scene:   golden-savanna, golden grass, flat-topped acacias (one of them the yard's tree), kopje rocks, a termite
              mound and a grazing zebra; on the skyline giraffes, elephants and a far snow-capped mountain with a
              wisp of cloud, under a big warm sun; at night the moon and the stars.
   - yard:    watering-hole (Uncommon: a pond with reeds, rocks, lily pads and an egret; a hippo surfaces), safari-jeep
              (Rare: an open-top jeep, a roof rack and a spare wheel on the back; it bounces and blinks its lights),
              baobab-tree (Epic: a fat bottle trunk, stubby branches and hanging fruit; a giraffe peeks out).
   - outfits: safari-camera (Common), bush-hat (Uncommon: one side of the brim pinned up), lion-mane (Rare: a mane hood,
              the big mane behind him so his arms show, a tufted ring round his face, round ears and a tail).
   The savanna is drawn by its land and its animals, all of them calm. Never sugar (Timmy is a tooth).
   No ids, gradients, filters, text, images or emoji: flat fills and ink outlines. */
export function pack(T){
  var K = T.K, P = T.P, D = T.D, D2 = T.D2, f = T.f, F = T.F, O = T.O, L = T.L, FO = T.FO, G = T.G, circ = T.circ, ell = T.ell, box = T.box, cyl = T.cyl, INK = T.INK;
  var lumps = T.lumps, rng = T.rng, seg = T.seg;
  var p = T.p, O2 = T.O2, O3 = T.O3, O4 = T.O4;
  function hex(c){ return [1, 3, 5].map(function(i){ return parseInt(c.substr(i, 2), 16); }); }
  function mix(a, b, t){ var x = hex(a), y = hex(b); return "#" + x.map(function(v, i){ return ("0" + Math.round(v + (y[i] - v) * t).toString(16)).slice(-2); }).join(""); }
  function op(s, a){ return s.replace("/>", ' opacity="' + a + '"/>'); }
  function lerp3(a, b, t){ return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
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
  /* the convex hull of some screen points (a lying cylinder's outline, a tire seen at an angle) */
  function hull(pts){
    pts = pts.slice().sort(function(a, b){ return a[0] - b[0] || a[1] - b[1]; });
    var cr = function(o, a, b){ return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }, lo = [], hi = [], i;
    for (i = 0; i < pts.length; i++){ while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], pts[i]) <= 0) lo.pop(); lo.push(pts[i]); }
    for (i = pts.length - 1; i >= 0; i--){ while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], pts[i]) <= 0) hi.pop(); hi.push(pts[i]); }
    return lo.slice(0, -1).concat(hi.slice(0, -1));
  }
  /* a circle standing up in the plane y = const (a wheel seen from the side), and in the plane x = const */
  function yRing(x, y, z, r, n){ var out = []; n = n || 20; for (var i = 0; i < n; i++){ var t = i / n * Math.PI * 2; out.push(P(x + Math.cos(t) * r, y, z + Math.sin(t) * r)); } return out; }
  function xRing(x, y, z, r, n){ var out = []; n = n || 20; for (var i = 0; i < n; i++){ var t = i / n * Math.PI * 2; out.push(P(x, y + Math.cos(t) * r, z + Math.sin(t) * r)); } return out; }

  var GRASS = ["#EACB78", "#DFBD66", "#CCA552", "#A9853C"], NGRASS = ["#7E7A5A", "#716D50", "#636046", "#4E4B37"], SNOWG = ["#F7FBFF", "#E8F0F8", "#D6E4F1", "#BCD2E6"];
  var STRAW = ["#F0D58A", "#D9B866", "#B8923F"], NSTRAW = ["#8E8A62", "#7A7652", "#625E40"];
  var ACAC = ["#9DBA5C", "#7A9A44", "#5E7E36"], NACAC = ["#4F7A52", "#3E6444", "#2E4E36"], SNOWL = ["#F4F8FB", "#DCE8F2", "#B9CCDD"];
  function straw(o){ return o.snow ? SNOWL : o.night ? NSTRAW : STRAW; }
  /* a clump of tall dry grass in screen space, foot at (x, y) */
  function grassClump(x, y, k, c){
    var d = "", R = rng(Math.round(x * 3 + y * 7));
    for (var i = 0; i < 7; i++){ var a = -1.1 + i * .37 + (R() - .5) * .2, h = (9 + R() * 6) * k; d += "M" + f(x + (i - 3) * 1.1 * k) + " " + f(y) + " q" + f(Math.sin(a) * h * .3) + " " + f(-h * .6) + " " + f(Math.sin(a) * h * .75) + " " + f(-h); }
    return L(d, 2.6 * k + .6) + L(d, 1.4 * k, c[0]) + L("M" + f(x - 2 * k) + " " + f(y) + " q.4 -4 1 -7 M" + f(x + 2 * k) + " " + f(y) + " q-.2 -4 -1 -6", 1, c[2], .8);
  }
  /* a flat-topped acacia in screen space: foot at (x, y), h tall to the canopy, w its half width */
  function acacia(x, y, h, w, c, wood, seed, sw){
    sw = sw || 1;
    var ty = y - h, s = "", tr = "M" + f(x) + " " + f(y) + " Q" + f(x + 1) + " " + f(y - h * .45) + " " + f(x + 1.4) + " " + f(y - h * .62);
    var br = " M" + f(x + 1.4) + " " + f(y - h * .62) + " Q" + f(x - w * .2) + " " + f(y - h * .8) + " " + f(x - w * .62) + " " + f(ty + 2) +
      " M" + f(x + 1.4) + " " + f(y - h * .62) + " Q" + f(x + w * .25) + " " + f(y - h * .82) + " " + f(x + w * .6) + " " + f(ty + 2) +
      " M" + f(x + 1.4) + " " + f(y - h * .62) + " Q" + f(x + 1) + " " + f(y - h * .85) + " " + f(x - w * .05) + " " + f(ty + 1);
    s += L(tr + br, 4.6 * sw + 1) + L(tr, 3 * sw, wood) + L(br, 1.9 * sw, wood);
    /* the canopy: wide and flat, a lit top and a shade underneath */
    var top = lumps(x, ty - 1, w, seed, 12, .26), und = lumps(x + w * .08, ty + 1.6, w * .9, seed + 4, 10, .2);
    s += F(top, c[0]) + F(und, c[1], .95) + O(top, 1.3 * sw) + F(lumps(x - w * .18, ty - 3, w * .62, seed + 9, 9, .22), mix(c[0], "#FFFFFF", .14), .9);
    return s;
  }

  /* ------------------------------------------------------------------ the home: a safari lodge --------------------- */
  var CANVAS = { c: "#EFE3C2", s: "#D3C296", d: "#B9A676" }, THATCH = ["#E5C26E", "#C9A04E", "#A8823A", "#8A6A2E"];
  var DECK = { top: K.woodLight, left: K.wood, right: K.woodShade };
  /* the lodge's measures: the deck, the tent on it, the roof's eaves and ridge */
  var LG = { dz: .75, dx0: 2.5, dx1: 8.6, dy0: 3.0, dy1: 8.9, tx0: 3.0, tx1: 7.9, ty0: 3.45, ty1: 8.1, ex0: 2.3, ex1: 8.78, ey0: 2.8, ey1: 9.02, ze: 3.9, rx0: 4.55, rx1: 6.6, zr: 7.05 };
  function lantern(x, y, night){
    /* a hurricane lantern hanging from a hook at screen (x, y) */
    var g = night ? K.lit : "#FFF3C4", s = L("M" + f(x) + " " + f(y) + " v3", 1.1);
    s += L("M" + f(x - 3) + " " + f(y + 6) + " Q" + f(x) + " " + f(y + 1) + " " + f(x + 3) + " " + f(y + 6), .9);
    s += FO("M" + f(x - 2.6) + " " + f(y + 5.6) + " h5.2 l-.8 -2 h-3.6 z", "#5E6A76", .9);
    s += ell(x, y + 9.6, 3.1, 4, g, 1.1) + L("M" + f(x - 1.6) + " " + f(y + 6.4) + " v6.4 M" + f(x + 1.6) + " " + f(y + 6.4) + " v6.4", .6, INK, .5);
    s += FO("M" + f(x - 3.2) + " " + f(y + 13.2) + " h6.4 v1.8 h-6.4 z", "#5E6A76", .9);
    return s;
  }
  var homes = {
    "safari-lodge": {
      note: "A canvas tent lodge on a raised deck under a tall thatched roof: steps up, the flaps rolled up, lanterns on the poles and a tooth on the ridge",
      ups: ["flag", "paint"], upn: { flag: "A Timmy flag on the ridge", paint: "Canvas color" },
      door: [5.5, 9.1], brush: [8.0, 9.35], statue: [3.15, 9.55], spots: { door: [6.45, 10.25] }, h: 8.0,
      eaves: [[LG.ex0, LG.ey1, LG.ze], [LG.ex1, LG.ey1, LG.ze], 4], foot: [LG.dx0, LG.dy0, LG.dx1, LG.dy1], base: [[5.2, 8.95], [5.8, 8.95]], block: [2.3, 2.75, 8.9, 9.3],
      draw: function(o){
        var u = o.up, pt = o.paint && o.paint !== "cream" && T.PAINTS[o.paint] ? T.PAINTS[o.paint] : null, s = "", lights = "", i, w;
        var cv = pt ? { c: mix(pt.c, CANVAS.c, .3), s: mix(pt.s, CANVAS.s, .3), d: mix(pt.s, CANVAS.d, .5) } : CANVAS;
        var dz = LG.dz, dk = LG.dz - .22, zw = dz + 3.0;
        /* under the deck: the dark between its posts */
        s += box(LG.dx0 + .2, LG.dy0 + .2, 0, LG.dx1 - LG.dx0 - .4, LG.dy1 - LG.dy0 - .4, dk, { top: "#5E4A3A", left: "#5E4A3A", right: "#4A3A30" }, { sw: 1.2, si: .6 });
        [[2.6, 8.8], [4.1, 8.8], [6.9, 8.8], [8.5, 8.8], [8.5, 6.9], [8.5, 4.9], [8.5, 3.1]].forEach(function(q){ s += box(q[0] - .1, q[1] - .1, 0, .2, .2, dk, DECK, { sw: 1.1, si: .6 }); });
        /* the deck and its planks */
        s += box(LG.dx0, LG.dy0, dk, LG.dx1 - LG.dx0, LG.dy1 - LG.dy0, .22, DECK, { sw: 1.6, si: 1 });
        for (i = 1; i < 14; i++){ var px = LG.dx0 + i * (LG.dx1 - LG.dx0) / 14; s += L(D([[px, LG.dy0, dz], [px, LG.dy1, dz]], true), .7, K.woodShade, .8); }
        /* the steps up to the deck */
        for (i = 0; i < 3; i++) s += box(4.85, LG.dy1 + i * .35, 0, 1.3, .35, dz * (3 - i) / 4, DECK, { sw: 1.3, si: .8 });
        /* the railing down the far left side, seen past the tent's corner */
        var post = function(x, y, h){ var a = D([[x, y, dz], [x, y, dz + h]], true); return L(a, 3) + L(a, 1.5, K.wood); };
        var rail = function(a, b, z, wd){ var d = D([[a[0], a[1], z], [b[0], b[1], z]], true); return L(d, (wd || 1.6) + 1.6) + L(d, wd || 1.6, K.woodLight); };
        for (i = 0; i < 4; i++) s += post(2.58, 3.1 + i * 1.6, .7);
        s += rail([2.58, 3.1], [2.58, 8.82], dz + .7) + rail([2.58, 3.1], [2.58, 8.82], dz + .36, 1);
        s += rail([7.9, 3.08], [8.55, 3.08], dz + .7);
        /* the back-right pole */
        s += cyl(8.55, 3.08, 0, .11, LG.ze, .11, K.wood, K.woodShade, K.woodShade, { sw: 1.3, si: .7 });
        /* the tent: the side wall in shade, then the front; canvas seams and a darker sod cloth at the foot */
        var X1 = LG.tx1, Y1 = LG.ty1;
        s += FO(D(T.onX(X1, T.rectUV(LG.ty0, Y1, dz, zw))), cv.s, 1.6);
        for (i = 1; i < 6; i++) s += L(D(T.onX(X1, [[LG.ty0 + i * (Y1 - LG.ty0) / 6, dz + .05], [LG.ty0 + i * (Y1 - LG.ty0) / 6, zw]]), true), .8, INK, .2);
        s += F(D(T.onX(X1, T.rectUV(LG.ty0, Y1, dz, dz + .2))), cv.d, .9);
        s += FO(D(T.onY(Y1, T.rectUV(LG.tx0, X1, dz, zw))), cv.c, 1.6);
        for (i = 1; i < 7; i++){ var sx = LG.tx0 + i * (X1 - LG.tx0) / 7; if (Math.abs(sx - 5.5) > .6) s += L(D(T.onY(Y1, [[sx, dz + .05], [sx, zw]]), true), .8, INK, .2); }
        s += F(D(T.onY(Y1, T.rectUV(LG.tx0, X1, dz, dz + .2))), cv.d, .9);
        /* the roof's shade on the top of both walls */
        var vf = LG.ze - (LG.ey1 - Y1), vr = LG.ze - (LG.ex1 - X1);
        s += F(D(T.onY(Y1, T.rectUV(LG.tx0, X1, vf - .55, zw))), INK, .16) + F(D(T.onX(X1, T.rectUV(LG.ty0, Y1, vr - .55, zw))), INK, .16);
        /* the windows: screens with their canvas flaps rolled up over them and strapped */
        var screen = function(face, plane, u0, u1, v0, v1){
          var on = face === "y" ? T.onY : T.onX, out = FO(D(on(plane, T.rectUV(u0, u1, v0, v1))), o.night ? K.lit : "#5B4A3C", 1.3), g = "";
          for (var k = 1; k < 5; k++) g += D(on(plane, [[u0 + k * (u1 - u0) / 5, v0], [u0 + k * (u1 - u0) / 5, v1]]), true) + " ";
          for (k = 1; k < 4; k++) g += D(on(plane, [[u0, v0 + k * (v1 - v0) / 4], [u1, v0 + k * (v1 - v0) / 4]]), true) + " ";
          out += L(g, .6, o.night ? "#E8B84A" : "#9A8A78", .7);
          var roll = D(on(plane, [[u0 - .1, v1 + .14], [u1 + .1, v1 + .14]]), true);
          out += L(roll, 6.4) + L(roll, 4.2, cv.s) + L(roll, 1, cv.c, .9);
          out += L(D(on(plane, [[u0 + .18, v1 + .38], [u0 + .18, v1 - .02]]), true) + D(on(plane, [[u1 - .18, v1 + .38], [u1 - .18, v1 - .02]]), true), 1.6, "#7A5A3A");
          var lt = ""; if (o.night){ var c = P.apply(null, face === "y" ? [(u0 + u1) / 2, plane, (v0 + v1) / 2] : [plane, (u0 + u1) / 2, (v0 + v1) / 2]); lt = T.glowAt(c[0], c[1], 9); }
          return { s: out, lights: lt };
        };
        [[3.45, 4.5], [6.5, 7.55]].forEach(function(q){ w = screen("y", Y1, q[0], q[1], dz + .72, dz + 1.42); s += w.s; lights += w.lights; });
        w = screen("x", X1, 5.05, 6.55, dz + .72, dz + 1.42); s += w.s; lights += w.lights;
        /* the doorway: dark inside (lamplit at night), its two flaps tied back to the sides */
        var dU0 = 5.05, dU1 = 5.95, dTop = dz + 1.8, opening = D(T.onY(Y1, T.archUV(dU0, dU1, dz, dTop, 8)));
        s += FO(opening, o.night ? K.lit : "#4E3E32", 1.4);
        if (!o.night) s += F(D(T.onY(Y1, [[dU0 + .1, dz], [dU1 - .1, dz], [dU1 - .25, dz + .5], [dU0 + .25, dz + .5]])), "#6E5A48", .8);
        else lights += T.glowAt.apply(null, P(5.5, Y1, dz + .9).concat([13])) + FO(opening, K.lit, 1.4);
        var flap = function(m){
          var u = function(v){ return 5.5 + (v - 5.5) * m; };
          var q = [[u(4.72), dTop + .06], [u(5.6), dTop + .06], [u(5.02), dz + .82], [u(5.1), dz + .02], [u(4.74), dz + .02], [u(4.8), dz + .82]];
          return FO(D(T.onY(Y1 + .02, q)), m > 0 ? cv.c : mix(cv.c, cv.s, .5), 1.3) + L(D(T.onY(Y1 + .02, [[u(5.2), dTop - .1], [u(4.94), dz + .86]]), true), .8, cv.d) +
            L(D(T.onY(Y1 + .03, [[u(4.72), dz + .84], [u(5.06), dz + .84]]), true), 2.2, "#7A5A3A");
        };
        s += flap(1) + flap(-1);
        /* a potted aloe by the door, on the front porch */
        var pa = P(4.5, 8.55, dz);
        s += FO("M" + f(pa[0] - 3.4) + " " + f(pa[1] - 5.4) + " h6.8 l-1 5.2 q-2.4 1.2 -4.8 0 z", "#C9603E", 1.1);
        [[-5, -9], [-2.4, -12], [0, -13], [2.6, -12], [5, -9]].forEach(function(q){ s += FO("M" + f(pa[0] - 1) + " " + f(pa[1] - 5) + " L" + f(pa[0] + q[0]) + " " + f(pa[1] + q[1]) + " L" + f(pa[0] + 1) + " " + f(pa[1] - 5) + " Z", "#7FA88A", .8); });
        /* on the side porch, by the back corner: two clay water jars, a big one and a small one */
        [[8.2, 4.5, .18, .46], [8.22, 4.02, .13, .32]].forEach(function(q){
          s += cyl(q[0], q[1], dz, q[2] * .8, dz + q[3], q[2] * .62, "#C9744A", "#A65A36", "#5E3A2A", { sw: 1.1, si: .6 });
          s += L(D([[q[0] + q[2] * .7, q[1] + q[2] * .5, dz + q[3] * .55], [q[0] - q[2] * .2, q[1] + q[2] * .8, dz + q[3] * .55]], true), .8, "#F0C9A0", .8);
        });
        /* the railings along the front and the right side, open where the steps come up */
        [[2.58, 3.35, 4.15, 4.85], [6.15, 6.95, 7.75]].forEach(function(xs){ xs.forEach(function(x){ s += post(x, 8.82, .7); }); });
        s += rail([2.58, 8.82], [4.85, 8.82], dz + .7) + rail([6.15, 8.82], [8.55, 8.82], dz + .7) + rail([2.58, 8.82], [4.85, 8.82], dz + .36, 1) + rail([6.15, 8.82], [8.55, 8.82], dz + .36, 1);
        [3.85, 4.8, 5.85, 6.85, 7.85].forEach(function(y){ s += post(8.55, y, .7); });
        s += rail([8.55, 3.08], [8.55, 8.82], dz + .7) + rail([8.55, 3.08], [8.55, 8.82], dz + .36, 1);
        /* the front poles, rough timber, a lantern hanging from each */
        s += cyl(2.55, 8.85, 0, .12, LG.ze, .12, K.wood, K.woodShade, K.woodShade, { sw: 1.4, si: .7 }) + cyl(8.55, 8.85, 0, .12, LG.ze, .12, K.wood, K.woodShade, K.woodShade, { sw: 1.4, si: .7 });
        [[2.55, 8.85], [8.55, 8.85]].forEach(function(q, k){
          var a = P(q[0], q[1], LG.ze - .55), hx = a[0] + (k ? -4.6 : 4.6);
          s += L("M" + f(a[0]) + " " + f(a[1]) + " h" + (k ? -4.6 : 4.6), 1.6) + lantern(hx, a[1], o.night);
          if (o.night) lights += T.glowAt(hx, a[1] + 10, 12) + ell(hx, a[1] + 9.6, 3.1, 4, K.litHot, 1.1);
        });
        /* the roof: a tall hip roof of thatch, the front slope lit, the right hip in shade, rows of straw, a ragged
           fringe along the eaves and a bound ridge */
        var E0 = [LG.ex0, LG.ey1, LG.ze], E1 = [LG.ex1, LG.ey1, LG.ze], B = [LG.ex1, LG.ey0, LG.ze], R0 = [LG.rx0, (LG.ey0 + LG.ey1) / 2, LG.zr], R1 = [LG.rx1, (LG.ey0 + LG.ey1) / 2, LG.zr];
        var th = o.snow ? ["#E9D9A6", "#C9B27A", "#A8904E", "#8A6A2E"] : THATCH;
        s += F(D([E0, E1, R1, R0]), th[0]) + F(D([B, E1, R1]), th[1]);
        var rows = "", ticks = "", R = rng(19);
        for (i = 1; i < 7; i++){
          var t = i / 7.2, a0 = lerp3(E0, R0, t), a1 = lerp3(E1, R1, t), b0 = lerp3(B, R1, t);
          rows += D([a0, a1, b0], true) + " ";
          for (var j = 0; j < 22; j++){ var tt = (j + R() * .6) / 22, q = j < 15 ? P.apply(null, lerp3(a0, a1, tt * 22 / 15)) : P.apply(null, lerp3(a1, b0, (j - 15 + R() * .6) / 7)); ticks += "M" + f(q[0]) + " " + f(q[1] + .4) + " l" + f((R() - .5) * .8) + " 2.6 "; }
        }
        s += L(rows, 1, th[2], .8) + L(ticks, .8, th[2], .65);
        /* the hip and the ridge, bound */
        var hip = D([E1, R1], true), rdg = D([R0, R1], true);
        s += L(hip, 2.2, th[2], .9) + L(rdg, 6.4) + L(rdg, 4, th[3]) + L(rdg, 1.2, th[1], .9);
        [.25, .5, .75].forEach(function(t){ var q = P.apply(null, lerp3(R0, R1, t)); s += L("M" + f(q[0] - 1) + " " + f(q[1] - 3) + " l1.6 5", 1.3, "#6B4A2B"); });
        /* the fringe: the thatch's thick edge, cut ragged */
        var fringe = function(a, b, n){
          var pa = P.apply(null, a), pb = P.apply(null, b), d = "M" + f(pa[0]) + " " + f(pa[1]) + " L" + f(pb[0]) + " " + f(pb[1]);
          for (var k = n; k >= 0; k--){ var tt = k / n, x = pa[0] + (pb[0] - pa[0]) * tt, y = pa[1] + (pb[1] - pa[1]) * tt; d += " L" + f(x) + " " + f(y + (k % 2 ? 3 : 4.6)); }
          return d + " Z";
        };
        s += FO(fringe(E0, E1, 34), th[1], 1.4) + FO(fringe(E1, B, 20), th[2], 1.4);
        s += O(D([E0, E1, B, R1, R0]), 2);
        if (o.snow){
          var cap = function(a, b, top0, top1, n){
            var d = D([top0, top1], true), pa = lerp3(top1, b, .5), pb = lerp3(top0, a, .5), qa = P.apply(null, pa), qb = P.apply(null, pb);
            d += " L" + f(qa[0]) + " " + f(qa[1]);
            for (var k = 1; k <= n; k++){ var tt = k / n, x = qa[0] + (qb[0] - qa[0]) * tt, y = qa[1] + (qb[1] - qa[1]) * tt, mx = qa[0] + (qb[0] - qa[0]) * (tt - .5 / n), my = qa[1] + (qb[1] - qa[1]) * (tt - .5 / n); d += " Q" + f(mx) + " " + f(my + (k % 2 ? 4 : 2.4)) + " " + f(x) + " " + f(y); }
            return FO(d + " Z", "#FFFFFF", 1.2);
          };
          s += cap(E0, E1, R0, R1, 9) + cap(E1, B, R1, R1, 5);
        }
        /* on top: a carved post with a tooth, and the flag on the ridge's far end */
        var tp = P.apply(null, lerp3(R0, R1, .3));
        s += L("M" + f(tp[0]) + " " + f(tp[1]) + " v-6", 3.6) + L("M" + f(tp[0]) + " " + f(tp[1]) + " v-6", 1.8, K.wood) + T.tinyTooth(tp[0], tp[1] - 10, .9, "#FFFDF6");
        if (u.flag) s += T.flagOn(R1[0] - .05, R1[1], R1[2] - .05, 2.0);
        /* dry grass round the deck's corner posts (the lodge stands on posts, so no skirt runs along its foot) */
        [[2.62, 9.08, .8], [8.8, 5.9, .75], [8.8, 7.9, .6]].forEach(function(q){ var a = P(q[0], q[1], 0); s += grassClump(a[0], a[1], q[2], straw(o)); });
        if (o.night) lights += T.firefly(132, 140, .3) + T.firefly(272, 128, 1.5);
        return { body: s, lights: lights };
      }
    }
  };

  /* ------------------------------------------------------------------ the scene: golden savanna ------------------- */
  /* farLift 0: the backdrop is drawn where it shows, over the hill's crest (y 128 at the picture's edges, 78 in the middle) */
  function giraffe(x, y, k, c, ink, flip){
    /* a giraffe standing on the far plain, hooves at (x, y), facing left (flip: right): a sloping back, a long neck
       tapering to a wedge of a head with two ossicones, patches in a darker tan */
    var m = flip ? -1 : 1, q = function(a, b){ return f(x + a * k * m) + " " + f(y + b * k); };
    var body = "M" + q(-8.6, -15) + " C" + q(-9.4, -20.6) + " " + q(-5, -23) + " " + q(0, -21.6) + " C" + q(4.6, -20.4) + " " + q(8.4, -19.2) + " " + q(8.8, -16.2) + " C" + q(9, -13.6) + " " + q(7, -12.4) + " " + q(4, -12.6) + " L" + q(-5, -12.6) + " C" + q(-7.4, -12.6) + " " + q(-8.6, -13.4) + " " + q(-8.6, -15) + " Z";
    var neck = "M" + q(-8.8, -17.6) + " C" + q(-10, -25) + " " + q(-11.2, -31) + " " + q(-12.4, -37.6) + " L" + q(-9, -38.6) + " C" + q(-7.6, -31) + " " + q(-5.6, -25) + " " + q(-3.2, -21.2) + " Z";
    var head = "M" + q(-8.6, -39) + " C" + q(-9.2, -41.6) + " " + q(-12.4, -42) + " " + q(-13.8, -40.6) + " L" + q(-17.6, -37.2) + " C" + q(-18.4, -36) + " " + q(-17.2, -34.6) + " " + q(-15.8, -35.2) + " L" + q(-11, -36.4) + " C" + q(-9, -36.8) + " " + q(-8.2, -37.6) + " " + q(-8.6, -39) + " Z";
    var s = sil([
      [neck, c[0]], [head, c[0]], [body, c[0]],
      ["M" + q(-6.8, -13.4) + " L" + q(-7.2, 0) + " M" + q(-4, -13) + " L" + q(-3.8, 0) + " M" + q(4.2, -13) + " L" + q(4.4, 0) + " M" + q(6.8, -13.6) + " L" + q(7.4, 0), c[0], 1.6 * k],
      ["M" + q(8.6, -17) + " Q" + q(10, -14) + " " + q(9.6, -9.8), c[0], .8 * k],
      ["M" + q(-11.6, -41) + " L" + q(-12, -44) + " M" + q(-9.8, -40.6) + " L" + q(-9.6, -43.6) + " M" + q(-9.6, -39.6) + " L" + q(-6.8, -41), c[0], 1 * k]
    ], ink, .7);
    s += L("M" + q(-12, -44) + " l.01 0 M" + q(-9.6, -43.6) + " l.01 0 M" + q(9.6, -9.8) + " l.01 0", 1.9 * k, ink);
    s += L("M" + q(-8.4, -37.6) + " C" + q(-7.2, -31) + " " + q(-5.4, -25.6) + " " + q(-3.6, -22), 1.1 * k, c[1]);
    var sp = ""; [[-5.4, -18], [-1.6, -19.6], [2.2, -18.6], [5.6, -17], [-3, -15], [1, -14.8], [4.6, -14.4], [-8.4, -22.6], [-9.4, -27.4], [-10.6, -32.4], [-7, -18.4]].forEach(function(t){ sp += "M" + q(t[0], t[1]) + " l" + f(.9 * k * m) + " .2 "; });
    return s + L(sp, 1.6 * k, c[1]) + ell(x - 15.6 * k * m, y - 36.6 * k, .7 * k, .5 * k, ink, 0);
  }
  function elephant(x, y, k, c, ink, flip){
    var m = flip ? -1 : 1, q = function(a, b){ return f(x + a * k * m) + " " + f(y + b * k); };
    return sil([
      ["M" + q(-10, -6) + " C" + q(-12, -16) + " " + q(-4, -20) + " " + q(4, -19) + " C" + q(12, -18) + " " + q(14, -12) + " " + q(12, -5) + " C" + q(6, -3) + " " + q(-6, -3) + " " + q(-10, -6) + " Z", c[0]],
      ["M" + q(-8.6, -6) + " L" + q(-8.6, 0) + " M" + q(-4.4, -5) + " L" + q(-4.4, 0) + " M" + q(6, -5) + " L" + q(6, 0) + " M" + q(10, -6) + " L" + q(10.2, 0), c[0], 3.2 * k],
      ["M" + q(-12, -10) + " C" + q(-17, -11) + " " + q(-17, -18) + " " + q(-11, -19) + " C" + q(-8, -19) + " " + q(-7, -15) + " " + q(-8, -11) + " Z", c[0]],
      ["M" + q(-15, -12) + " Q" + q(-17.4, -6) + " " + q(-16, -1.6), c[0], 2 * k],
      ["M" + q(12.4, -12) + " Q" + q(14.4, -9) + " " + q(14, -6), c[0], .9 * k]
    ], ink, .7) + F("M" + q(-11.4, -17.4) + " C" + q(-7.4, -18) + " " + q(-6.6, -12.4) + " " + q(-9, -10.6) + " C" + q(-11, -12.4) + " " + q(-12, -15) + " " + q(-11.4, -17.4) + " Z", c[1]) +
      L("M" + q(-13, -10.4) + " Q" + q(-14.8, -8.4) + " " + q(-17, -9.2), 1.6 * k + .9, ink) + L("M" + q(-13, -10.4) + " Q" + q(-14.8, -8.4) + " " + q(-17, -9.2), 1.2 * k, c[2] || "#FFFBEF");
  }
  function zebra(x, y, k, night){
    /* a zebra grazing, head down, in screen space: hooves at (x, y) */
    var q = function(a, b){ return f(x + a * k) + " " + f(y + b * k); }, w = night ? "#C9C4D0" : "#FFFFFF", b = night ? "#2B2834" : "#2B2230";
    var s = sil([
      ["M" + q(-7, -9) + " C" + q(-7, -13.4) + " " + q(4, -14) + " " + q(7, -12) + " C" + q(9.4, -10.4) + " " + q(9, -7) + " " + q(7, -6) + " C" + q(2, -5) + " " + q(-5, -5) + " " + q(-7, -9) + " Z", w],
      ["M" + q(-5.6, -7) + " L" + q(-6, 0) + " M" + q(-3, -6) + " L" + q(-2.8, 0) + " M" + q(4.6, -6) + " L" + q(4.4, 0) + " M" + q(6.6, -7) + " L" + q(7, 0), w, 1.6 * k],
      ["M" + q(-6, -11) + " C" + q(-9, -10) + " " + q(-11, -6) + " " + q(-11.4, -2.4), w, 3 * k],
      ["M" + q(-12.6, -3.4) + " C" + q(-13, -1) + " " + q(-11, .6) + " " + q(-9.6, -.6) + " L" + q(-10, -3.6) + " Z", w],
      ["M" + q(8.4, -10.4) + " Q" + q(10.6, -8) + " " + q(10, -4.6), w, .8 * k]
    ], INK, .7);
    s += L("M" + q(-4, -12.6) + " q1 3 0 6.4 M" + q(-1, -13) + " q1.2 3.4 0 7.4 M" + q(2, -13) + " q1 3.4 -.2 7.4 M" + q(5, -12.6) + " q1 3 0 6.2 M" + q(-7.6, -10) + " l2 2 M" + q(-9, -7.6) + " l2.2 1.4 M" + q(-10.4, -5) + " l2.2 .8", 1.2 * k, b);
    s += L("M" + q(-6, -11.6) + " C" + q(-9, -10.6) + " " + q(-10.8, -7) + " " + q(-11.2, -4), 1.4 * k, b) + L("M" + q(-5.8, -2) + " h.8 M" + q(4.4, -2) + " h.8", 1.2 * k, b);
    return s;
  }
  function kopje(x, y, k, o){
    var c = o.night ? ["#8E8A9A", "#6E6A7C"] : ["#D9CCB8", "#B5A690"], s = "";
    [[-6, 0, 8, 6], [5, 1, 6, 4.6], [-1, -7, 6, 5]].forEach(function(r, i){
      var d = lumps(x + r[0] * k, y + r[1] * k - r[3] * k * .7, r[2] * k, 31 + i, 8, r[3] / r[2]);
      s += F(d, c[0]) + F(lumps(x + r[0] * k + r[2] * k * .3, y + r[1] * k - r[3] * k * .5, r[2] * k * .66, 34 + i, 7, r[3] / r[2]), c[1], .9) + O(d, 1.3) + (o.snow ? F(lumps(x + r[0] * k - 1, y + r[1] * k - r[3] * k * 1.2, r[2] * k * .7, 40 + i, 7, .3), "#FFFFFF") : "");
    });
    return s;
  }
  function termites(x, y, k, o){
    /* a termite mound: a tall knobbly tower of red earth with a few chimneys */
    var c = o.night ? ["#8A6A62", "#6E544E"] : ["#C9744A", "#A65A36"], q = function(a, b){ return f(x + a * k) + " " + f(y + b * k); };
    var d = "M" + q(-8, 0) + " Q" + q(-9, -6) + " " + q(-6, -10) + " Q" + q(-6, -18) + " " + q(-3, -24) + " Q" + q(-2, -30) + " " + q(0, -31) + " Q" + q(2, -30) + " " + q(2.6, -24) + " Q" + q(4, -22) + " " + q(5, -18) + " Q" + q(6, -16) + " " + q(6.4, -12) + " Q" + q(9, -8) + " " + q(8.4, 0) + " Q" + q(0, 2.4) + " " + q(-8, 0) + " Z";
    var s = F(d, c[0]) + F("M" + q(1.4, -29) + " Q" + q(2, -26) + " " + q(2.6, -24) + " Q" + q(4, -22) + " " + q(5, -18) + " Q" + q(6, -16) + " " + q(6.4, -12) + " Q" + q(9, -8) + " " + q(8.4, 0) + " Q" + q(4, 1.6) + " " + q(1, 1.6) + " Q" + q(3, -12) + " " + q(1.4, -29) + " Z", c[1], .9) + O(d, 1.3);
    s += L("M" + q(-5, -6) + " q2 1 4 0 M" + q(-3, -15) + " q1.4 .8 3 0 M" + q(2, -9) + " q1.6 1 3.4 0", .9, c[1]) + ell(x - .6 * k, y - 30.4 * k, 1.1 * k, .6 * k, "#5E3A2A", 0) + ell(x + 5.6 * k, y - 13.4 * k, 1 * k, .5 * k, "#5E3A2A", 0);
    if (o.snow) s += F("M" + q(-2.6, -24) + " Q" + q(0, -32) + " " + q(2.6, -24) + " q-2.6 1.4 -5.2 0 z", "#FFFFFF");
    return s;
  }
  var scenes = {
    "golden-savanna": T.hillScene({
      note: "Golden grass and flat-topped acacias, giraffes and an elephant on the skyline, a far snowy mountain and a big warm sun",
      path: "dirt", lamp: "lantern", skirt: "sand", grade: ["#FFC870", .06], farLift: 0,
      /* the tree spot: a flat-topped acacia; tapped, it shakes and a few curly seed pods drop */
      tree: function(b, o){
        var c = o.snow ? SNOWL : o.night ? NACAC : ACAC, wood = o.night ? "#5E4A40" : "#7A5A44";
        var s = acacia(b[0], b[1], 36, 25, c, wood, 61, 1.1);
        if (!o.snow) s += F(lumps(b[0] + 9, b[1] - 38.4, 7, 66, 7, .3), c[2], .6);
        var pods = ""; [[-12, -28], [4, -24], [14, -30]].forEach(function(q, i){ pods += L("M" + f(b[0] + q[0]) + " " + f(b[1] + q[1]) + " q2.4 -2 3.6 .6 q1.2 2.6 3.6 1", 2.8) + L("M" + f(b[0] + q[0]) + " " + f(b[1] + q[1]) + " q2.4 -2 3.6 .6 q1.2 2.6 3.6 1", 1.4, "#B98A4E"); });
        return { s: s, bits: G("tp-drop", pods) };
      },
      ground: function(o){ return o.snow ? SNOWG : o.night ? NGRASS : GRASS; },
      sky: function(o){
        if (o.night) return T.bands(["#1A1E4A", "#222960", "#2C3470", "#3A3F7C", "#4A4A86"], 0, 170) + T.starField(57, 30, 120) + T.moon(98, 38);
        var birds = ""; [[156, 50, 1], [166, 44, .8], [176, 52, .9], [262, 36, .7], [270, 40, .6]].forEach(function(q){ birds += L("M" + f(q[0] - 3.6 * q[2]) + " " + f(q[1] - 1) + " q" + f(1.8 * q[2]) + " " + f(-2 * q[2]) + " " + f(3.6 * q[2]) + " 0 q" + f(1.8 * q[2]) + " " + f(-2 * q[2]) + " " + f(3.6 * q[2]) + " 0", 1.2, INK, .7); });
        var streak = function(x, y, w){ return FO("M" + f(x) + " " + f(y) + " q" + f(w * .2) + " -4.6 " + f(w * .45) + " -2.6 q" + f(w * .25) + " -4 " + f(w * .55) + " 1 q" + f(-w * .5) + " 3.6 " + f(-w) + " 1.6 z", "#FFF4DC", 1.1); };
        /* a big warm sun: its glow spreads wide over the sky */
        var glow = op(circ(100, 40, 40, "#FFE9B0", 0), .45) + op(circ(100, 40, 28, "#FFE29A", 0), .6);
        return T.bands(["#F6C680", "#F8D294", "#FADCA8", "#FCE6BC", "#FDEFD2"], 0, 170) + glow + T.sun(100, 40) + streak(196, 30, 48) + streak(318, 22, 40) + T.cloud(236, 16, .55) + birds;
      },
      far: function(o){
        var n = o.night, sn = o.snow, s = "";
        var mt = sn ? ["#E6EEF6", "#C9D7E6"] : n ? ["#4A4A7A", "#3C3C68"] : ["#B9A8C2", "#A090AE"], cap = n ? "#DCE0F0" : "#FFFFFF";
        var plain = sn ? ["#EEF4FA", "#DCE8F2"] : n ? ["#5E5E62", "#545458"] : ["#F0D69A", "#E6C884"];
        var dark = sn ? ["#B9C4D2", "#9AA6B6"] : n ? ["#26253E", "#1C1B30"] : ["#B98A52", "#946A3C"], ink = n ? "#14132A" : sn ? "#7E8A9C" : "#7A5A36";
        /* the mountain: broad and gentle, a flat snowy top, far off on the right; a wisp of cloud round its waist */
        var mtn = "M240 136 C262 118 282 92 298 74 Q304 67 312 66 L330 65.4 Q338 65.6 343 71 C356 88 376 112 404 126 V170 H240 Z";
        s += F(mtn, mt[0]) + F("M330 65.4 Q338 65.6 343 71 C356 88 376 112 404 126 V170 H344 C350 136 346 98 330 65.4 Z", mt[1], .9) + L("M240 136 C262 118 282 92 298 74 Q304 67 312 66 L330 65.4 Q338 65.6 343 71 C356 88 376 112 404 126", 1.4, INK, .5);
        s += FO("M295 78 Q302 67 312 66 L330 65.4 Q338 65.6 345 73.4 L340 76.4 L335 72.4 L330 79 L323 73.6 L317 80 L310 74.6 L303 81 Z", cap, 1.1);
        s += L("M300 90 q-6 12 -14 22 M314 86 q-2 14 -8 28 M334 84 q6 14 16 26", 1, mt[1], .8);
        s += G("tp-cloud", FO("M272 90 q6 -6 16 -4 q8 -5 18 -1 q10 -4 18 1 q10 -2 14 3 q-6 3 -16 2 q-10 3 -20 0 q-10 3 -18 0 q-8 2 -12 -1 z", n ? "#8E8EB4" : "#FFFFFF", 1), ' opacity=".9"');
        /* the far plain, hazy gold, and on it giraffes, acacias and an elephant */
        s += F("M0 112 Q40 104 86 108 Q150 100 210 104 Q280 96 322 102 Q364 98 404 104 V300 H0 Z", plain[0]) + L("M0 112 Q40 104 86 108 Q150 100 210 104 Q280 96 322 102 Q364 98 404 104", 1.2, INK, .4);
        var fc = sn ? ["#DCE6F0", "#B9C9DA", "#A4B4C6"] : n ? ["#2E3E40", "#263436", "#1E2A2C"] : ["#B9B070", "#9A9258", "#868048"];
        s += acacia(282, 101, 14, 13, fc, ink, 71, .7) + acacia(352, 104, 12, 11, fc, ink, 73, .7);
        var gc = sn ? ["#CDBFAE", "#A8988A"] : n ? ["#2A2944", "#1E1D34"] : ["#D9A464", "#A8703C"];
        s += giraffe(62, 110.6, .9, gc, ink) + giraffe(75, 111.4, .5, gc, ink) + giraffe(88, 108, .76, gc, ink, true);
        s += elephant(322, 103, .9, [mt[0] === "#B9A8C2" ? "#A3949C" : dark[0], n ? "#1C1B30" : "#8A7C86", n ? "#8E8AA6" : "#FFFBEF"], n ? ink : "#6E6270") + elephant(337, 103.6, .5, [mt[0] === "#B9A8C2" ? "#A3949C" : dark[0], n ? "#1C1B30" : "#8A7C86", n ? "#8E8AA6" : "#FFFBEF"], n ? ink : "#6E6270");
        s += F("M0 150 Q70 134 140 142 Q230 130 300 146 Q360 136 404 144 V300 H0 Z", plain[1]);
        return s;
      },
      flat: function(o, on){
        var c = straw(o);
        if (o.snow) return T.scatter(171, 12, on, function(sx, sy){ return ell(sx, sy, 2.4, 1.2, "#D6E4F1", 0); }).join("");
        return T.scatter(171, 34, on, function(sx, sy, i){ return i % 3 ? L("M" + f(sx - 2.4) + " " + f(sy) + " l-.4 -4.6 M" + f(sx) + " " + f(sy) + " v-6 M" + f(sx + 2.4) + " " + f(sy) + " l.6 -4.4", 1.1, c[i % 2 ? 1 : 2]) : T.tuft(sx, sy, o.night ? "#6E6C4E" : "#C9A85A", .9); }).join("") +
          T.scatter(172, 12, on, function(sx, sy, i){ return ell(sx, sy, 1.8, 1, o.night ? "#7A7468" : ["#D9C9A8", "#C4B08C"][i % 2], .6); }).join("") +
          T.scatter(173, 7, on, function(sx, sy, i){ return circ(sx, sy - 2, 1.4, o.night ? "#9C8FB0" : ["#F2F2F2", "#E8A33D", "#B08CFF"][i % 3], .6); }).join("");
      },
      props: function(o, on){
        /* set by hand round the yard: [x, y on the plot, what, size] */
        var c = o.snow ? SNOWL : o.night ? NACAC : ACAC, wood = o.night ? "#5E4A40" : "#7A5A44", out = [];
        [[-3.2, 12.6, 2], [17.4, 4.2, 0, 1.15], [12.4, 19.6, 0, .95], [13.6, -2.4, 0, .7], [19.6, 11.4, 3], [-2.8, 8.6, 1], [16.4, 15.6, 2], [3.2, 17.4, 4],
          [18.4, 8.4, 1], [8.2, 19.6, 2], [21, 6.4, 1], [16.4, .6, 1], [5.6, 19.4, 1]].forEach(function(q, i){
          var a = P(q[0], q[1], 0), sx = a[0], sy = a[1], k = q[2], s;
          if (!on(sx, sy, q[0], q[1])) return;
          if (k === 0) s = ell(sx + 2, sy + .6, 14 * q[3], 3, "#1B2A3A", 0, .1) + acacia(sx, sy, 34 * q[3], 24 * q[3], c, wood, 80 + i, q[3]) + grassClump(sx - 6, sy + 1, .8, straw(o));
          else if (k === 1) s = grassClump(sx, sy, 1, straw(o)) + grassClump(sx + 7, sy + 2, .75, straw(o));
          else if (k === 2) s = kopje(sx, sy, 1, o) + grassClump(sx + 9, sy + 1, .7, straw(o));
          else if (k === 3) s = termites(sx, sy, 1, o) + grassClump(sx - 8, sy + 1, .7, straw(o));
          else s = ell(sx, sy + .6, 13, 2.6, "#1B2A3A", 0, .1) + (o.snow ? "" : zebra(sx, sy, 1.15, o.night)) + grassClump(sx - 12, sy + 1, .8, straw(o));
          out.push({ x: q[0], y: q[1], s: s });
        });
        return out;
      },
      fg: function(o){ return o.night ? T.firefly(90, 200, .3) + T.firefly(308, 214, 1.2) + T.firefly(250, 236, 2.1) : ""; }
    })
  };

  /* ------------------------------------------------------------------ the yard -------------------------------------- */
  /* the jeep: along x, its front (grille and headlights) facing +x; the tub open, a roll frame carrying the rack */
  var JP = { x0: .45, x1: 3.15, y0: 1.2, y1: 2.45, zb: .52, zt: 1.15, wr: .4, ax: [.98, 2.62], zr: 1.95 };
  var OLIVE = { c: "#8FA65E", s: "#6E8648", t: "#A9BF78", d: "#4E6034" };
  function tire(x, y, z, r, wd, o){
    var outer = yRing(x, y, z, r, 22), inner = yRing(x, y - wd, z, r, 22), rub = o.night ? "#2E2A36" : "#3A3640";
    var s = FO(D2(hull(outer.concat(inner))), rub, 1.4) + FO(D2(outer), "#4A4652", 1.2) + FO(D2(yRing(x, y + .01, z, r * .56, 16)), o.night ? "#9AA4AF" : "#C9D1D9", 1) + circ.apply(null, P(x, y + .02, z).concat([1.3, "#5E6A76"]));
    var tr = ""; for (var i = 0; i < 10; i++){ var t = i / 10 * Math.PI * 2, a = P(x + Math.cos(t) * r * .78, y + .01, z + Math.sin(t) * r * .78), b = P(x + Math.cos(t) * r * .96, y + .01, z + Math.sin(t) * r * .96); tr += seg(a, b) + " "; }
    return s + L(tr, .9, "#6E6A74");
  }
  function headlamps(){ var J = JP; return [P(J.x1 + .02, J.y0 + .3, J.zt - .24), P(J.x1 + .02, J.y1 - .3, J.zt - .24)]; }
  var yard = {
    "watering-hole": {
      note: "A little pond with reeds at the back, rounded rocks, lily pads and an egret on a stone", spot: [3.35, 3.4],
      egg: { n: "The watering hole", does: "a hippo surfaces, wiggles its ears and blows bubbles", say: "Blub blub! A hippo's big tusks are teeth that never stop growing." }, anim: "tp-peek 2.6s",
      draw: function(o){
        var c = P(1.75, 1.75, 0), x = c[0], y = c[1], s = ell(x + 2, y + 3, 33, 13, "#1B2A3A", 0, .1), i;
        var bank = lumps(x, y, 31, 23, 11, .5), mud = o.snow ? ["#E8EEF4", "#C9D7E4"] : o.night ? ["#7A6650", "#5E4E3E"] : ["#C9A272", "#A8835A"];
        var water = o.snow ? "#CFE6F4" : o.night ? "#3E6E98" : K.water, wl = o.snow ? "#FFFFFF" : o.night ? "#7FA8CC" : K.waterLight;
        s += FO(bank, mud[0], 1.5) + F(lumps(x + 2, y + 2, 27, 29, 10, .48), mud[1], .5);
        var pool = lumps(x + 1, y + .5, 24, 27, 10, .46);
        s += FO(pool, water, 1.3) + F(lumps(x + 5, y + 2.6, 17, 33, 9, .4), o.snow ? "#B9D9EC" : o.night ? "#335E86" : K.waterShade, .55);
        if (!o.snow) s += G("tp-water", L("M" + f(x - 12) + " " + f(y - 2) + " q4 -1.6 8 0 M" + f(x + 4) + " " + f(y + 4) + " q4 -1.6 8 0 M" + f(x - 4) + " " + f(y + 7) + " q3 -1.2 6 0", 1.1, wl, .9));
        /* reeds at the back left, cattails on some */
        var rd = P(.55, .85, 0), rc = o.snow ? ["#C9D9E6", "#A9BDD0"] : o.night ? ["#4C7A52", "#3A6040"] : ["#7FB05A", "#5E9444"];
        [[-6, 22, -2], [-3, 26, 1], [0, 20, -1], [3, 28, 2], [6, 18, 3], [-9, 16, -3], [9, 21, 1]].forEach(function(q, k){
          var d = "M" + f(rd[0] + q[0]) + " " + f(rd[1]) + " q" + f(q[2] * .4) + " " + f(-q[1] * .5) + " " + f(q[2]) + " " + f(-q[1]);
          s += L(d, 3.2) + L(d, 1.6, rc[k % 2]);
          if (k % 2 === 1 && !o.snow) s += FO("M" + f(rd[0] + q[0] + q[2] - 1.4) + " " + f(rd[1] - q[1] + 1) + " q0 -5 1.4 -6 q1.4 1 1.4 6 q-1.4 1 -2.8 0 z", "#8A5A3A", .9);
        });
        s += FO("M" + f(rd[0] + 6) + " " + f(rd[1] - 4) + " q8 -10 14 -8 q-4 2 -14 8 z", rc[0], .9) + FO("M" + f(rd[0] - 8) + " " + f(rd[1] - 3) + " q-6 -9 -12 -8 q3 3 12 8 z", rc[1], .9);
        /* lily pads, one in flower */
        if (!o.snow){
          [[x + 8, y - 3, 3.6], [x + 13, y + 1, 3], [x - 2, y + 4, 2.8]].forEach(function(q, k){ s += FO("M" + f(q[0]) + " " + f(q[1]) + " l" + f(q[2]) + " -.6 a" + f(q[2]) + " " + f(q[2] * .5) + " 0 1 1 0 1.2 z", o.night ? "#3E6E52" : "#6CB060", .9); });
          var fl = [x + 8.6, y - 4.4]; for (i = 0; i < 5; i++){ var t = i / 5 * Math.PI * 2; s += ell(fl[0] + Math.cos(t) * 1.8, fl[1] - 1.4 + Math.sin(t) * .9, 1.6, 1, o.night ? "#C9A0C0" : "#F9B8D0", .6); }
          s += circ(fl[0], fl[1] - 1.6, .9, "#FFE27A");
        }
        /* rocks round the front right, an egret standing on the biggest */
        var rk = [[2.95, 2.55, 7, 5], [3.25, 1.75, 4.6, 3.4], [2.35, 3.15, 4.4, 3.2], [.6, 2.75, 4, 3]];
        rk.forEach(function(r, k){ var q = P(r[0], r[1], 0), d = lumps(q[0], q[1] - r[3] * .6, r[2], 40 + k, 8, r[3] / r[2]); s += F(d, o.night ? "#8E8A9A" : "#D9CCB8") + F(lumps(q[0] + r[2] * .3, q[1] - r[3] * .4, r[2] * .66, 44 + k, 7, r[3] / r[2]), o.night ? "#6E6A7C" : "#B5A690", .9) + O(d, 1.3) + (o.snow ? F(lumps(q[0] - 1, q[1] - r[3] * 1.1, r[2] * .7, 48 + k, 7, .3), "#FFFFFF") : ""); });
        var eg = P(2.95, 2.55, 0), ex = eg[0] + 1, ey = eg[1] - 9;
        s += L("M" + f(ex - 1) + " " + f(ey) + " l-.6 -7 M" + f(ex + 1) + " " + f(ey) + " l.4 -7", 1.2, "#3B2E3A");
        s += FO("M" + f(ex - 5) + " " + f(ey - 9) + " Q" + f(ex - 4) + " " + f(ey - 14) + " " + f(ex + 1) + " " + f(ey - 13) + " Q" + f(ex + 4) + " " + f(ey - 12) + " " + f(ex + 3) + " " + f(ey - 8) + " Q" + f(ex - 1) + " " + f(ey - 6) + " " + f(ex - 5) + " " + f(ey - 9) + " Z", "#FFFFFF", 1.1);
        s += L("M" + f(ex + 1.6) + " " + f(ey - 12.6) + " Q" + f(ex + 4) + " " + f(ey - 16) + " " + f(ex + 2) + " " + f(ey - 19), 3.4) + L("M" + f(ex + 1.6) + " " + f(ey - 12.6) + " Q" + f(ex + 4) + " " + f(ey - 16) + " " + f(ex + 2) + " " + f(ey - 19), 1.6, "#FFFFFF");
        s += ell(ex + 2.6, ey - 19.6, 2, 1.6, "#FFFFFF", 1) + FO("M" + f(ex + 4.2) + " " + f(ey - 20) + " l4 .8 l-4 .8 z", "#F2C230", .7) + circ(ex + 3, ey - 20, .5, INK);
        return s;
      },
      bits: function(o){
        /* the hippo, facing you, up to its snout in the water: a broad head, eyes on bumps, little ears, a wide muzzle
           with its nostrils on top, and bubbles */
        var c = P(1.75, 1.75, 0), x = c[0] + 2, y = c[1] + 1, hp = o && o.night ? ["#8E7E96", "#6E607A", "#A898AE"] : ["#A8929E", "#8A7480", "#C2AEB8"], s = "";
        var X = function(a){ return f(x + a); }, Y = function(b){ return f(y + b); };
        s += ell(x, y + 1.4, 15, 4.4, K.waterLight, 1).replace('fill="' + K.waterLight + '"', 'fill="none"').replace('stroke="' + INK + '"', 'stroke="#FFFFFF"');
        s += circ(x - 9.4, y - 10.6, 2.2, hp[0], 1.1) + circ(x + 9.4, y - 10.6, 2.2, hp[0], 1.1) + circ(x - 9.4, y - 10.6, 1, "#E39AA8") + circ(x + 9.4, y - 10.6, 1, "#E39AA8");
        s += FO("M" + X(-11) + " " + Y(.6) + " Q" + X(-12) + " " + Y(-9) + " " + X(-5) + " " + Y(-10) + " Q" + X(0) + " " + Y(-10.6) + " " + X(5) + " " + Y(-10) + " Q" + X(12) + " " + Y(-9) + " " + X(11) + " " + Y(.6) + " Z", hp[0], 1.3);
        s += circ(x - 4.4, y - 10, 3, hp[0], 1.2) + circ(x + 4.4, y - 10, 3, hp[0], 1.2) + circ(x - 4.4, y - 10.4, 1.8, "#FFFFFF", .9) + circ(x + 4.4, y - 10.4, 1.8, "#FFFFFF", .9) + circ(x - 4.2, y - 10.2, .9, INK) + circ(x + 4.6, y - 10.2, .9, INK);
        s += FO("M" + X(-9.4) + " " + Y(1) + " Q" + X(-10.4) + " " + Y(-6.4) + " " + X(0) + " " + Y(-6.6) + " Q" + X(10.4) + " " + Y(-6.4) + " " + X(9.4) + " " + Y(1) + " Z", hp[2], 1.2);
        s += F("M" + X(3) + " " + Y(-6.4) + " Q" + X(10.4) + " " + Y(-6.4) + " " + X(9.4) + " " + Y(1) + " L" + X(4) + " " + Y(1) + " Q" + X(6.6) + " " + Y(-3) + " " + X(3) + " " + Y(-6.4) + " Z", hp[0], .7);
        s += ell(x - 3.4, y - 4.2, 1.3, .8, INK, 0) + ell(x + 3.4, y - 4.2, 1.3, .8, INK, 0) + L("M" + X(-6) + " " + Y(-1.4) + " q6 2.6 12 0", .9, INK, .6);
        s += circ(x - 7.4, y - 2.6, .5, hp[1]) + circ(x - 6.4, y - 1.4, .5, hp[1]) + circ(x + 7.4, y - 2.6, .5, hp[1]) + circ(x + 6.4, y - 1.4, .5, hp[1]);
        [[12, -10, 1.8], [14.6, -15, 2.4], [11, -20, 1.6], [15, -23, 1.2]].forEach(function(q){ s += circ(x + q[0], y + q[1], q[2], "#E6F6FF", .9); });
        return s;
      }
    },
    "safari-jeep": {
      note: "An open-top jeep with a roll frame and a roof rack, a spare wheel on the back and a little tooth on the door", spot: [3.35, 3.45],
      egg: { n: "The safari jeep", does: "it bounces on its springs and blinks its headlights", say: "Beep beep! Safari spotted so far: two giraffes, a hippo and zero cavities." }, anim: "tp-pop 2.4s",
      move: { "": "tp-boing .55s ease 3", ".tp-hlite": "tp-tw .5s ease-in-out 4" },
      draw: function(o){
        var J = JP, s = ell.apply(null, P(1.85, 1.9, 0).concat([31, 11, "#1B2A3A", 0, .12])), i, bd = OLIVE, mtl = o.night ? "#9AA4AF" : "#C9D1D9";
        var seat = { top: "#C9925A", left: "#B07A44", right: "#94643A" }, dark = "#3B3540";
        /* the far wheels */
        J.ax.forEach(function(x){ s += tire(x, J.y0 + .02, J.wr, J.wr, .24, o); });
        /* the spare wheel, high on the back */
        var sw0 = J.x0 - .1, sc = [(J.y0 + J.y1) / 2, J.zt + .12], so = xRing(sw0 - .2, sc[0], sc[1], .42, 22), si = xRing(sw0, sc[0], sc[1], .42, 22);
        s += FO(D2(hull(so.concat(si))), o.night ? "#2E2A36" : "#3A3640", 1.4) + FO(D2(si), "#4A4652", 1.2) + FO(D2(xRing(sw0 + .01, sc[0], sc[1], .22, 14)), mtl, 1);
        /* the body: an open tub behind, the hood in front */
        s += box(J.x0, J.y0, J.zb, J.x1 - J.x0, J.y1 - J.y0, J.zt - J.zb, { top: bd.t, left: bd.c, right: bd.s }, { sw: 1.6, si: 1 });
        var tub = [[J.x0 + .1, J.y0 + .1, J.zt], [2.28, J.y0 + .1, J.zt], [2.28, J.y1 - .1, J.zt], [J.x0 + .1, J.y1 - .1, J.zt]];
        s += FO(D(tub), bd.d, 1.1) + F(D([[J.x0 + .1, J.y0 + .1, J.zt], [2.28, J.y0 + .1, J.zt], [2.28, J.y0 + .32, J.zt], [J.x0 + .1, J.y0 + .32, J.zt]]), "#2E3A22", .6);
        s += L(D([[2.75, J.y0 + .12, J.zt], [2.75, J.y1 - .12, J.zt]], true), .9, bd.s) + L(D([[2.45, (J.y0 + J.y1) / 2, J.zt], [J.x1 - .08, (J.y0 + J.y1) / 2, J.zt]], true), .8, bd.s, .8);
        /* the far uprights of the frame */
        var up = function(x, y, z0, z1){ var d = D([[x, y, z0], [x, y, z1]], true); return L(d, 3.6) + L(d, 1.8, mtl); };
        s += up(.6, J.y0 + .08, J.zt, J.zr) + up(2.3, J.y0 + .08, J.zt, J.zr);
        /* the seats: the bench at the back, two up front, and the wheel */
        s += box(.62, J.y0 + .16, J.zt - .3, .14, J.y1 - J.y0 - .32, .62, seat, { sw: 1.2, si: .7 });
        s += box(1.7, J.y0 + .16, J.zt - .3, .14, .44, .62, seat, { sw: 1.2, si: .7 }) + box(1.7, J.y1 - .6, J.zt - .3, .14, .44, .62, seat, { sw: 1.2, si: .7 });
        var st = P(2.12, J.y1 - .38, J.zt + .24), sb = P(2.3, J.y1 - .38, J.zt);
        s += L(seg(sb, st), 2.4) + L(seg(sb, st), 1, "#5E6A76") + ell(st[0], st[1], 3.4, 2, "none", 2) + '<ellipse cx="' + f(st[0]) + '" cy="' + f(st[1]) + '" rx="3.4" ry="2" fill="none" stroke="' + dark + '" stroke-width="1.2"/>';
        /* the windshield in its frame, then the near uprights */
        var ws = D(T.onX(2.3, T.rectUV(J.y0 + .12, J.y1 - .12, J.zt + .04, J.zt + .56)));
        s += F(ws, o.night ? "#8FB0D0" : K.glass, .55) + O(ws, 1.6) + L(D(T.onX(2.3, [[J.y0 + .3, J.zt + .44], [J.y0 + .5, J.zt + .2]]), true), 1.2, "#FFFFFF", .8);
        s += up(.6, J.y1 - .08, J.zt, J.zr) + up(2.3, J.y1 - .08, J.zt, J.zr);
        /* the rack on top, with a jerry can and a rolled tent strapped on */
        var rk = [[.5, J.y0, J.zr], [2.4, J.y0, J.zr], [2.4, J.y1, J.zr], [.5, J.y1, J.zr]], rails = D(rk);
        [.98, 1.45, 1.92].forEach(function(x){ rails += " " + D([[x, J.y0, J.zr], [x, J.y1, J.zr]], true); });
        s += L(rails, 3.6) + L(rails, 1.7, mtl);
        s += box(.72, J.y0 + .18, J.zr, .4, .56, .38, { top: "#5E8A4A", left: "#4E7A3E", right: "#3E6432" }, { sw: 1.2, si: .7 }) + L(D(T.onY(J.y0 + .74, [[.76, J.zr + .04], [1.08, J.zr + .34]]), true) + D(T.onY(J.y0 + .74, [[.76, J.zr + .34], [1.08, J.zr + .04]]), true), .8, "#2E4A26");
        var tz = J.zr + .2, ta = yRing(1.7, J.y0 + .12, tz, .2, 14), tb = yRing(1.7, J.y1 - .12, tz, .2, 14);
        s += FO(D2(hull(ta.concat(tb))), o.night ? "#8A8A6A" : "#C9B98A", 1.3) + FO(D2(tb), o.night ? "#7A7A5A" : "#B5A576", 1.1) + L("M" + f(P(1.7, J.y1 - .12, tz)[0] - 1.6) + " " + f(P(1.7, J.y1 - .12, tz)[1]) + " a1.6 1.6 0 1 1 1.6 1.6", .8, "#8A7A52");
        [J.y0 + .45, J.y1 - .45].forEach(function(y){ s += L(D2(yRing(1.7, y, tz, .21, 12)), 1.2, "#6B4A2B"); });
        /* the front: the grille, the headlights, the bumper and a little winch hook */
        var fx = J.x1 + .01;
        s += FO(D(T.onX(fx, T.rectUV(J.y0 + .5, J.y1 - .5, J.zb + .14, J.zt - .1))), "#3B3540", 1.1);
        var gr = ""; for (i = 1; i < 5; i++){ var gy = J.y0 + .5 + i * (J.y1 - J.y0 - 1) / 5; gr += D(T.onX(fx, [[gy, J.zb + .18], [gy, J.zt - .14]]), true) + " "; }
        s += L(gr, 1, "#8E98A3");
        headlamps().forEach(function(h){ s += circ(h[0], h[1], 2.6, mtl, 1.1) + circ(h[0], h[1], 1.6, o.night ? K.litHot : "#FFF3C4", .8); });
        s += box(J.x1, J.y0 - .1, J.zb - .1, .14, J.y1 - J.y0 + .2, .2, { top: "#5E5A66", left: "#4A4652", right: dark }, { sw: 1.2, si: .6 });
        /* the near side: a pinstripe, the door's edge, a tooth on the door, the near wheels under their fenders */
        s += L(D([[J.x0, J.y1, J.zt - .14], [J.x1, J.y1, J.zt - .14]], true), 1.2, "#F2E6C4", .9) + L(D([[1.6, J.y1, J.zb + .06], [1.6, J.y1, J.zt - .02]], true) + D([[2.3, J.y1, J.zb + .06], [2.3, J.y1, J.zt - .02]], true), .9, bd.d);
        s += T.tinyTooth.apply(null, P(1.95, J.y1, .86).concat([.75, "#FFFDF6"]));
        J.ax.forEach(function(x){
          var fd = []; for (var k = 0; k <= 10; k++){ var t = Math.PI * k / 10; fd.push([x + Math.cos(t) * (J.wr + .12), J.y1 + .06, J.wr + Math.sin(t) * (J.wr + .12)]); }
          s += tire(x, J.y1 + .22, J.wr, J.wr, .24, o) + L(D(fd, true), 4.4) + L(D(fd, true), 2.4, bd.d);
        });
        if (o.snow) s += F(D([[2.32, J.y0 + .06, J.zt + .02], [J.x1 - .04, J.y0 + .06, J.zt + .02], [J.x1 - .04, J.y1 - .06, J.zt + .02], [2.32, J.y1 - .06, J.zt + .02]]), "#FFFFFF", .95) + F(D([[.74, J.y0 + .2, J.zr + .4], [1.1, J.y0 + .2, J.zr + .4], [1.1, J.y0 + .72, J.zr + .4], [.74, J.y0 + .72, J.zr + .4]]), "#FFFFFF");
        return s;
      },
      lights: function(){ return headlamps().map(function(h){ return T.glowAt(h[0], h[1], 8); }).join(""); },
      bits: function(){
        /* two beams of light out across the ground ahead, flickering on and off (move) */
        var J = JP, s = "";
        [J.y0 + .3, J.y1 - .3].forEach(function(y){ var a = P(J.x1 + .05, y, J.zt - .24), b = P(J.x1 + 1.5, y - .45, 0), c = P(J.x1 + 1.5, y + .45, 0); s += F("M" + f(a[0]) + " " + f(a[1]) + " L" + f(b[0]) + " " + f(b[1]) + " L" + f(c[0]) + " " + f(c[1]) + " Z", "#FFF3C4", .55) + circ(a[0], a[1], 3.4, "#FFFBE0", .8); });
        return G("tp-hlite", s);
      }
    },
    "baobab-tree": {
      note: "A fat baobab, its bottle trunk crowned with stubby root-like branches, a few leaves and hanging fruit", spot: [3.35, 3.4],
      egg: { n: "The baobab tree", does: "a giraffe peeks out from behind the crown", say: "Peekaboo! Giraffes have no top front teeth, just a tough pad. Mine stay put." }, anim: "tp-peek 2.6s",
      draw: function(o){
        var b = P(1.6, 1.65, 0), x = b[0], y = b[1], s = ell(x + 5, y + 2, 30, 11, "#1B2A3A", 0, .1), i;
        var bark = o.snow ? ["#C9B8AE", "#A8968C"] : o.night ? ["#9A8890", "#7A6A72"] : ["#C2A898", "#9E8474"], lf = o.snow ? SNOWL : o.night ? NACAC : ["#8CC060", "#6AA048", "#4E8438"];
        /* the branches: stubby and forked, like roots turned up to the sky */
        var brs = [["M-8 -38 Q-18 -39 -27 -43", "M-20 -40.4 q-2 -5 -1 -10", "M-27 -43 q-4 -.4 -7 1.6"], ["M-4 -40 Q-9 -46 -15 -50", "M-15 -50 q-5 -1 -8 -4", "M-13 -49 q0 -4 2 -8"],
          ["M1 -41 Q2 -47 -1 -53", "M-1 -53 q-3 -1.6 -4.6 -5", "M-.4 -51.6 q3 -2.4 6 -3"], ["M5 -40 Q11 -46 17 -49", "M17 -49 q1.6 -4 .6 -8", "M15 -48.4 q3 -.6 6 .6"], ["M8 -38 Q18 -38 28 -42", "M22 -40.2 q3 -3.6 3.4 -7.6", "M28 -42 q4 0 6.4 2.4"]];
        var crown = function(d){ return d.replace(/([MLQ])?(-?[\d.]+) (-?[\d.]+)/g, function(m, c, a, bb){ return (c || "") + f(x + parseFloat(a)) + " " + f(y + parseFloat(bb)); }); };
        var bd = "", bt = ""; brs.forEach(function(g){ bd += crown(g[0]) + " "; });
        brs.forEach(function(g){ g.slice(1).forEach(function(t){ var m = t.match(/^M(-?[\d.]+) (-?[\d.]+) (.*)$/); bt += "M" + f(x + parseFloat(m[1])) + " " + f(y + parseFloat(m[2])) + " " + m[3] + " "; }); });
        s += L(bd, 8.2) + L(bt, 5) + L(bd, 5.2, bark[0]) + L(bt, 2.4, bark[0]);
        /* the trunk: a great bottle, swollen in the middle, lit on the left; its bark wrinkled */
        var tr = "M" + f(x - 15) + " " + f(y + 1.6) + " C" + f(x - 19) + " " + f(y - 12) + " " + f(x - 18) + " " + f(y - 28) + " " + f(x - 10) + " " + f(y - 40) + " Q" + f(x) + " " + f(y - 43) + " " + f(x + 10) + " " + f(y - 40) +
          " C" + f(x + 18) + " " + f(y - 28) + " " + f(x + 19) + " " + f(y - 12) + " " + f(x + 15) + " " + f(y + 1.6) + " Q" + f(x) + " " + f(y + 6) + " " + f(x - 15) + " " + f(y + 1.6) + " Z";
        s += F(tr, bark[0]) + F("M" + f(x + 4) + " " + f(y - 42) + " Q" + f(x + 7) + " " + f(y - 41.4) + " " + f(x + 10) + " " + f(y - 40) + " C" + f(x + 18) + " " + f(y - 28) + " " + f(x + 19) + " " + f(y - 12) + " " + f(x + 15) + " " + f(y + 1.6) + " Q" + f(x + 9) + " " + f(y + 4.4) + " " + f(x + 5) + " " + f(y + 4.6) + " C" + f(x + 11) + " " + f(y - 12) + " " + f(x + 11) + " " + f(y - 30) + " " + f(x + 4) + " " + f(y - 42) + " Z", bark[1], .9);
        s += L("M" + f(x - 9) + " " + f(y - 4) + " q-3 -14 0 -30 M" + f(x - 3) + " " + f(y) + " q-2 -18 1 -36 M" + f(x + 4) + " " + f(y - 2) + " q2 -16 0 -32 M" + f(x + 11) + " " + f(y - 6) + " q2 -12 -1 -24", .9, bark[1], .9);
        s += L("M" + f(x - 12) + " " + f(y - 18) + " q2 1.4 4 0 M" + f(x + 6) + " " + f(y - 24) + " q2 1.4 4 0 M" + f(x - 4) + " " + f(y - 30) + " q1.6 1 3.2 0", .8, INK, .4);
        s += O(tr, 1.7) + T.HI("M" + f(x - 13) + " " + f(y - 8) + " Q" + f(x - 15) + " " + f(y - 22) + " " + f(x - 9) + " " + f(y - 34), 1.6);
        /* leaves in tufts at the branch tips, and baobab fruit hanging on long stalks */
        [[-35, -42, 4.6, 1], [-21, -52, 5, 2], [-23, -55, 4.4, 7], [-11, -58, 4.6, 3], [-6, -59, 4.4, 8], [6, -56, 4.6, 4], [18, -58, 4.6, 5], [23, -50, 5, 9], [26, -49, 4.6, 10], [35, -39, 4.4, 6]].forEach(function(q){ var d = lumps(x + q[0], y + q[1], q[2], 90 + q[3], 7, .7); s += F(d, lf[0]) + F(lumps(x + q[0] + 1.6, y + q[1] + 1.4, q[2] * .6, 95 + q[3], 6, .7), lf[1], .9) + O(d, 1.2); });
        if (!o.snow) [[-17, -40, 7], [13, -44, 8], [24, -41, 6]].forEach(function(q){ s += L("M" + f(x + q[0]) + " " + f(y + q[1]) + " v" + q[2], .9) + ell(x + q[0], y + q[1] + q[2] + 2.6, 1.8, 3, o.night ? "#8A8A6A" : "#C9C08A", 1); });
        if (o.snow) s += ell(x, y - 42.4, 9, 2, "#FFFFFF", 0) + ell(x - 20, y - 43, 4, 1.2, "#FFFFFF", 0) + ell(x + 19, y - 42, 4, 1.2, "#FFFFFF", 0);
        /* a few stones and dry grass at its foot */
        s += grassClump(x - 18, y + 4, .7, straw(o)) + grassClump(x + 20, y + 3, .6, straw(o)) + ell(x + 16, y + 6, 3, 2, o.night ? "#8E8A9A" : "#D9CCB8", 1);
        return s;
      },
      bits: function(o){
        /* the giraffe's head and neck rise up behind the crown's right side; a tuft of leaves stays in front of its neck */
        var b = P(1.6, 1.65, 0), x = b[0] + 22, y = b[1] - 54, g = ["#F2C46A", "#B8763A"], s = "";
        s += sil([["M" + f(x + 3) + " " + f(y + 5) + " C" + f(x + 2) + " " + f(y) + " " + f(x + 1) + " " + f(y - 6) + " " + f(x - 1) + " " + f(y - 12), g[0], 6]], INK, 1.3);
        s += FO("M" + f(x - 2) + " " + f(y - 10) + " C" + f(x - 6) + " " + f(y - 12) + " " + f(x - 12) + " " + f(y - 12) + " " + f(x - 13) + " " + f(y - 15) + " C" + f(x - 13) + " " + f(y - 18) + " " + f(x - 7) + " " + f(y - 20) + " " + f(x - 1) + " " + f(y - 19) + " C" + f(x + 3) + " " + f(y - 18) + " " + f(x + 3) + " " + f(y - 12) + " " + f(x - 2) + " " + f(y - 10) + " Z", g[0], 1.3);
        s += L("M" + f(x - 4) + " " + f(y - 19) + " l-.6 -4 M" + f(x - 1) + " " + f(y - 19) + " l.4 -4", 2.6) + L("M" + f(x - 4) + " " + f(y - 19) + " l-.6 -4 M" + f(x - 1) + " " + f(y - 19) + " l.4 -4", 1.2, g[0]) + circ(x - 4.6, y - 23.4, 1.2, "#6B4A2B") + circ(x - .6, y - 23.4, 1.2, "#6B4A2B");
        s += FO("M" + f(x + 1) + " " + f(y - 17.6) + " q4 -2 5.4 .6 q-2.6 1.6 -5.4 1 z", g[0], 1);
        s += circ(x - 5.4, y - 16, 1.2, INK) + circ(x - 5, y - 16.4, .4, "#FFFFFF") + ell(x - 11.6, y - 14.6, .8, .5, INK, 0) + L("M" + f(x - 12) + " " + f(y - 12.6) + " q2 .8 4 .2", .8);
        s += ell(x + 1.2, y - 4, 1.6, 1.2, g[1], 0) + ell(x + 2.6, y + 2, 1.4, 1.1, g[1], 0) + ell(x - 1, y - 13.6, 1.4, 1, g[1], 0) + ell(x - 7, y - 16.4, 1.2, .9, g[1], 0);
        var lf = o && o.night ? NACAC : ["#8CC060", "#6AA048", "#4E8438"], q = [23, -50, 5, 9], d = lumps(b[0] + q[0], b[1] + q[1], q[2], 90 + q[3], 7, .7);
        s += F(d, lf[0]) + F(lumps(b[0] + q[0] + 1.6, b[1] + q[1] + 1.4, q[2] * .6, 95 + q[3], 6, .7), lf[1], .9) + O(d, 1.2);
        return s;
      }
    }
  };

  /* ------------------------------------------------------------------ the outfits ----------------------------------- */
  var KH = ["#D2B97E", "#B89D62", "#9A7F48"], MANE = ["#B8621E", "#D9852E", "#F0A848"], FUR = ["#EDBB66", "#D9A04E", "#B97F36"];
  /* a ring of fluffy pointed tufts round (cx, cy): n tips at radii rx, ry, the valleys at k of them */
  function tufts(cx, cy, rx, ry, n, k, a0){
    var d = "";
    for (var i = 0; i <= n; i++){
      var a = (a0 || 0) + i / n * Math.PI * 2, am = a - Math.PI / n, tx = cx + Math.cos(a) * rx, ty = cy + Math.sin(a) * ry, vx = cx + Math.cos(am) * rx * k, vy = cy + Math.sin(am) * ry * k;
      var c1x = cx + Math.cos(am + Math.PI / n * .2) * rx * (k + .12), c1y = cy + Math.sin(am + Math.PI / n * .2) * ry * (k + .12);
      d += (i ? " Q" + f(c1x) + " " + f(c1y) + " " + f(tx) + " " + f(ty) : "M" + f(tx) + " " + f(ty));
      if (i < n){ var an = a + Math.PI / n, wx = cx + Math.cos(an) * rx * k, wy = cy + Math.sin(an) * ry * k, c2x = cx + Math.cos(a + Math.PI / n * .55) * rx * (k + .2), c2y = cy + Math.sin(a + Math.PI / n * .55) * ry * (k + .2); d += " Q" + f(c2x) + " " + f(c2y) + " " + f(wx) + " " + f(wy); }
    }
    return d + " Z";
  }
  /* a shaggy ring of rounded locks round (cx, cy): n of them, unevenly spaced and of uneven length, each swept a little
     to one side, the hollows between them at 1 - dep of the radii (a mane, not petals) */
  function shag(cx, cy, rx, ry, n, dep, seed, a0){
    var R = rng(seed), v = [], i, d = "";
    for (i = 0; i < n; i++) v.push(a0 + (i + (R() - .5) * .55) / n * Math.PI * 2);
    v.push(v[0] + Math.PI * 2);
    var at = function(a, k){ return f(cx + Math.cos(a) * rx * k) + " " + f(cy + Math.sin(a) * ry * k); };
    d = "M" + at(v[0], 1 - dep);
    for (i = 0; i < n; i++){
      var a = v[i], b = v[i + 1], sp = b - a, k = 1.02 + R() * .12 - (i % 3 === 1 ? .08 : 0);
      d += " C" + at(a + sp * .08, k) + " " + at(a + sp * .78, k + .04) + " " + at(b, 1 - dep);
    }
    return d + " Z";
  }
  var LION = { dark: "#5E3A1E", mid: "#7E4E26", warm: "#9A6430", tawny: "#B7803F", rim: "#D2A060", ear: "#C48A48", inner: "#4E3020" };
  var outfits = {
    "safari-camera": {
      note: "A camera with a long lens on a leather strap round his neck",
      face: '<path d="M50.6 98 C53 116 64 128 80 133 M149.4 98 C147 116 136 128 120 133" fill="none" stroke="' + INK + '" stroke-width="8.6" stroke-linecap="round"/>' +
        '<path d="M50.6 98 C53 116 64 128 80 133 M149.4 98 C147 116 136 128 120 133" fill="none" stroke="#7A5232" stroke-width="5"/>' +
        '<path d="M52.4 104 C55 117 64 126 78 130.6 M147.6 104 C145 117 136 126 122 130.6" fill="none" stroke="#C9A06A" stroke-width="1" stroke-dasharray="2.4 2.4"/>' +
        /* the body: dark, a silver top plate, the viewfinder hump, the shutter button */
        p("M90 127 L93 119 H107 L110 127 Z", "#3B3540", O2) + p("M80 126 H120 Q125 126 125 131 V152 Q125 157 120 157 H80 Q75 157 75 152 V131 Q75 126 80 126 Z", "#3B3540", O3) +
        p("M80 126 H120 Q125 126 125 131 V134 H75 V131 Q75 126 80 126 Z", "#C9D1D9", O2) + '<circle cx="117" cy="123.4" r="2.6" fill="#E5484D" ' + O2.replace("2.2", "1.4") + "/>" +
        '<circle cx="79" cy="131" r="2.2" fill="#8E98A3" ' + O2.replace("2.2", "1.2") + '/><circle cx="121" cy="131" r="2.2" fill="#8E98A3" ' + O2.replace("2.2", "1.2") + "/>" +
        '<path d="M78 138 h6 M78 142 h6 M78 146 h6 M78 150 h6" stroke="#5E5862" stroke-width="1.6" stroke-linecap="round"/>' + T.tinyTooth(118, 150, .7, "#FFFDF6") +
        /* the long lens, reaching out toward you: its barrel, a gold ring, the grip, the glass */
        '<path d="M89 136 Q90 128 100 128 Q110 128 112 136 L127 157 Q128 168 116 170 Q104 171 102 162 Z" fill="#2E2A34" ' + O3 + "/>" +
        '<path d="M96 146 Q100 141 108 142 L111 147 Q103 146 99 151 Z" fill="#F2C94C" stroke="' + INK + '" stroke-width="1.2"/>' +
        '<path d="M101 153 l2.4 -3 M105 157 l3 -3.4 M109 160 l3.4 -3.6 M113 162 l3.6 -3.6" stroke="#5E5862" stroke-width="1.6" stroke-linecap="round"/>' +
        '<ellipse cx="114.6" cy="163.4" rx="12.6" ry="9" transform="rotate(-34 114.6 163.4)" fill="#3B3540" ' + O3 + "/>" +
        '<ellipse cx="114.6" cy="163.4" rx="9" ry="6.2" transform="rotate(-34 114.6 163.4)" fill="#3E6A8E" stroke="' + INK + '" stroke-width="1.6"/>' +
        '<path d="M109 162 q2 -4.4 6.4 -5" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".85"/>',
      say: ["Say cheese! Actually, say floss.", "Safari snapshot: two giraffes, one hippo, thirty-two teeth.", "Long lens, big smile. Every good shot has a flash of enamel."]
    },
    "bush-hat": {
      note: "A khaki slouch hat, its left brim pinned up against the crown with a tooth badge, the rest of the brim drooping",
      top: /* the brim slouching down on the right, then the soft round crown, its band, and the pinned-up side */
        p("M60 38 Q108 30 156 38 Q174 42 176 52 Q177 60 166 61 Q146 62 120 58 Q90 56 64 50 Z", KH[1]) + '<path d="M70 48 Q110 54 160 56" fill="none" stroke="' + KH[2] + '" stroke-width="1.8" stroke-dasharray="3 3"/>' +
        p("M64 46 C62 18 78 4 100 4 C122 4 138 18 136 46 Q100 54 64 46 Z", KH[0]) + '<path d="M114 6 C128 12 136 26 136 46 Q126 49 118 50 C124 30 122 16 114 6 Z" fill="' + KH[1] + '" opacity=".8"/>' +
        '<path d="M84 9 Q100 17 116 9" fill="none" stroke="' + KH[2] + '" stroke-width="2.2" stroke-linecap="round"/>' +
        p("M64.4 35 Q100 43 135.6 35 L136 46 Q100 54 64 46 Z", "#6E7A45", O3) + '<path d="M120 39 l8 -2 2 10 -8 1.6 z" fill="#5E6A3A" stroke="' + INK + '" stroke-width="1.6"/>' +
        p("M70 50 Q52 52 40 42 Q30 30 34 12 Q37 4 45 6 Q58 12 66 26 Q70 38 70 50 Z", KH[0], O4) + '<path d="M66 46 Q52 46 43 38 Q36 28 38 16" fill="none" stroke="' + KH[2] + '" stroke-width="1.6" stroke-dasharray="3 3"/>' +
        '<circle cx="54" cy="26" r="8" fill="#F2C94C" ' + O3 + "/>" + '<circle cx="54" cy="26" r="5.4" fill="none" stroke="#C9971C" stroke-width="1.4"/>' + T.tinyTooth(54, 26.4, .78, "#FFFFFF") +
        '<path d="M78 14 Q84 7 94 6" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".55"/>',
      say: ["Bush hat on: shade for my crown. The other crown, I mean.", "One side pinned up, so I can see the giraffes coming.", "Safari kit: a hat, some water and a toothbrush. That's plenty."]
    },
    "lion-mane": {
      note: "A big round lion's mane framing his face, little round ears on top and a tufted tail behind",
      back: /* the mane behind him, so his arms show in front: shaggy locks in two layers of dark brown; then the tail */
        '<path d="' + shag(100, 88, 90, 84, 13, .17, 7, -Math.PI / 2 + .1) + '" fill="' + LION.dark + '" ' + O4 + "/>" +
        '<path d="' + shag(100, 89, 79, 73, 12, .16, 12, -Math.PI / 2 + .35) + '" fill="' + LION.mid + '"/>' +
        '<path d="M150 200 C172 204 189 192 187 172 C186 160 185 150 185 144" fill="none" stroke="' + INK + '" stroke-width="9.4" stroke-linecap="round"/>' +
        '<path d="M150 200 C172 204 189 192 187 172 C186 160 185 150 185 144" fill="none" stroke="' + FUR[1] + '" stroke-width="5" stroke-linecap="round"/>' +
        p("M182 146 C176 140 176 128 184 124 C186 116 196 118 194 126 C202 128 200 140 192 142 C190 148 184 150 182 146 Z", MANE[0], O3) + '<path d="M183 138 Q187 132 192 132" fill="none" stroke="' + MANE[1] + '" stroke-width="2" stroke-linecap="round"/>',
      top: /* the mane's inner ring of locks round his face (evenodd: his face shows through), a few strands, a band of
              tawny fur at its edge, a shaggy forelock, and the ears on top of the mane, tawny with dark insides */
        '<path fill-rule="evenodd" d="' + shag(100, 90, 68, 62, 11, .15, 5, -Math.PI / 2 + .2) + ' M49 92 A51 40 0 1 0 151 92 A51 40 0 1 0 49 92 Z" fill="' + LION.warm + '" ' + O4 + "/>" +
        (function(){
          var st = "";
          [[-2.5, .08], [-2.05, -.06], [-1.45, .05], [-.95, -.05], [-.35, .06], [.25, -.05], [.75, .07], [1.3, -.04], [1.85, .06], [2.6, -.05], [3.1, .05]].forEach(function(q){
            var a = q[0], b = a + q[1] * 4, p0 = [100 + Math.cos(a) * 58, 90 + Math.sin(a) * 47.6], p1 = [100 + Math.cos(b) * 64, 90 + Math.sin(b) * 57];
            st += "M" + f(p0[0]) + " " + f(p0[1]) + " Q" + f((p0[0] + p1[0]) / 2 + Math.sin(a) * 1.6) + " " + f((p0[1] + p1[1]) / 2 - Math.cos(a) * 1.6) + " " + f(p1[0]) + " " + f(p1[1]) + " ";
          });
          return '<path d="' + st + '" fill="none" stroke="' + LION.mid + '" stroke-width="1.8" stroke-linecap="round"/>';
        })() +
        '<path fill-rule="evenodd" d="M44.4 92 A55.6 44.6 0 1 0 155.6 92 A55.6 44.6 0 1 0 44.4 92 Z M49 92 A51 40 0 1 0 151 92 A51 40 0 1 0 49 92 Z" fill="' + LION.rim + '" stroke="' + INK + '" stroke-width="2.6"/>' +
        '<path d="M118 49 Q140 56 151 78" fill="none" stroke="' + LION.tawny + '" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>' +
        p("M82 44 C80 34 86 26 94 27 C96 21 104 20 108 25 C116 24 121 32 118 40 C113 46 105 47.4 99 47.4 C92 47.4 86 47 82 44 Z", LION.tawny, O3) +
        '<path d="M91 40 Q93 33 98 31 M103 40 Q105 33 110 31" fill="none" stroke="' + LION.mid + '" stroke-width="1.6" stroke-linecap="round"/>' +
        '<circle cx="60" cy="15" r="12.6" fill="' + LION.ear + '" ' + O4 + '/><circle cx="61.6" cy="17" r="6.4" fill="' + LION.inner + '"/>' +
        '<circle cx="140" cy="15" r="12.6" fill="' + LION.ear + '" ' + O4 + '/><circle cx="138.4" cy="17" r="6.4" fill="' + LION.inner + '"/>' +
        '<path d="M52 9 Q56 5 61 5 M132 7 Q136 5 141 5.4" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".45"/>' +
        '<path d="M80 52 Q90 47.6 102 47.6" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>',
      say: ["Roar! A lion's canine is about as long as your finger.", "King of the savanna, and the prince of plaque control.", "My mane is fluffy and my enamel is shiny. Rawr."]
    }
  };

  return { k: "safari", homes: homes, scenes: scenes, yard: yard, outfits: outfits };
}
