/* The Golf course collection of Timmy's place (tools/figures/site/sets.mjs, COLLECTIONS, lists its eight pieces; the shop's
   catalog has the same rows). One self-contained function: the build hands it the kit's tools (place.mjs, TOOLS) and
   pastes its source into the files that draw it, so it may use nothing from outside itself but T.
   Structure: packs/thanksgiving.mjs.

   A links course by the sea, our own: no club's crest, no brand, no letters and no numbers (every flag is a plain pennant).
   - home golf-lodge:          a white clapboard lodge under a green roof: a covered veranda on white posts across the
                               front, a rack of clubs by the door, flower boxes on the windows and the railings, a stone
                               chimney, and a cupola whose vane is a gold tooth over a golf pennant
   - scene rolling-fairways:   cross-mown fairways rolling down to a blue sea: headlands on both sides, a far green with
                               its red flag on one, a windbreak of pines on the other, a sailboat and gulls; on the land
                               bunkers, a pond, a green with its pin, round trees and pines
   - outfit golf-visor:        a white sun visor with a green band, his crown showing over the top
   - outfit argyle-vest:       a green sweater vest in cream and gold argyle, a white collar out over the V
   - outfit plus-fours:        old-time golf dress: checked plus-fours on braces, argyle socks and saddle shoes, a bow tie,
                               a red tam with a pom-pom and a hickory putter in his hand
   - yard golf-bag:            a red golf bag: woods (one in a knit cover) and irons, a towel, a pail of balls;
                               egg: balls hop out of the pail
   - yard putting-green:       a kidney-shaped green with its cup and pin, a ball by the hole, a bunker and a rake;
                               egg: the putt drops and a little birdie pops out of the cup
   - yard golf-cart:           a cream golf cart: a striped canopy on posts, a bench seat, a steering wheel, two bags
                               strapped on the back; egg: it beeps and rolls out for a spin, lamps blinking
   Never sugar (Timmy is a tooth). No ids, gradients, filters, text, images or emoji: flat fills and ink outlines. */
export function pack(T){
  var K = T.K, P = T.P, D = T.D, D2 = T.D2, f = T.f, F = T.F, O = T.O, L = T.L, FO = T.FO, G = T.G, circ = T.circ, ell = T.ell, box = T.box, cyl = T.cyl, INK = T.INK;
  var onY = T.onY, onX = T.onX, rectUV = T.rectUV, lumps = T.lumps, rng = T.rng;
  var GREEN = { c: "#3A8A5C", s: "#2B6E48" }, WHT = "#FFFDF6", WSH = "#E5DFD2", CREAM = ["#F6EEDC", "#DDD2BA"], RED = ["#D9483B", "#B5382E"], NAVY = ["#2F4472", "#223358"], GOLD = ["#F2C94C", "#C9971C"];
  var STEEL = ["#D5DBE1", "#A9B3BE", "#6E7A88"], TAN = ["#C9925A", "#B07A44", "#94643A"], SAND = ["#F4E3B4", "#E2C98C", "#C9AC6A"];
  function m(x, y){ return f(x) + " " + f(y); }
  function hex(c){ return [1, 3, 5].map(function(i){ return parseInt(c.substr(i, 2), 16); }); }
  function mix(a, b, t){ var x = hex(a), y = hex(b); return "#" + x.map(function(v, i){ return ("0" + Math.round(v + (y[i] - v) * t).toString(16)).slice(-2); }).join(""); }
  /* a line in two strokes, ink under color */
  function rod(d, w, col){ return L(d, w + 1.6) + L(d, w, col); }
  /* points round a circle on a wall plane (face "y": the plane y = pl, u along x; face "x": x = pl, u along y) */
  function ring(face, pl, uc, vc, r, n, a0, a1){
    var out = [], k = n || 24, s0 = a0 == null ? 0 : a0, s1 = a1 == null ? 360 : a1;
    for (var i = 0; i <= k; i++){ if (i === k && s1 - s0 >= 360) break; var t = (s0 + (s1 - s0) * i / k) * Math.PI / 180, uu = uc + Math.cos(t) * r, vv = vc + Math.sin(t) * r; out.push(face === "y" ? [uu, pl, vv] : [pl, uu, vv]); }
    return out;
  }
  /* a golf ball in screen space: white, a few dimples when it is big enough to show them */
  function ball(x, y, r, sw){
    var s = circ(x, y, r, "#FFFFFF", sw == null ? .8 : sw);
    if (r > 2) s += circ(x - r * .3, y - r * .05, r * .12, "#B9C3CC") + circ(x + r * .3, y - r * .3, r * .12, "#B9C3CC") + circ(x + r * .1, y + r * .38, r * .12, "#B9C3CC");
    return s;
  }
  /* a flagstick with its plain red pennant, in screen space: its foot at (x, y), h tall */
  function pin(x, y, h, k){
    k = k || 1;
    var t = y - h, d = "M" + m(x, y) + " V" + f(t);
    return L(d, 1.1 * k + 1.5) + L(d, 1.1 * k, "#FFF4C2") + circ(x, t - 1.1 * k, 1.3 * k, GOLD[0], .7) +
      G("tp-flag", FO("M" + m(x + .7 * k, t + .5 * k) + " L" + m(x + 12 * k, t + 3.9 * k) + " L" + m(x + .7 * k, t + 7.4 * k) + " Z", RED[0], Math.max(.8, k)));
  }
  /* a club's head at the tip of its shaft, in screen space: "w" a wood, "c" a wood in its knit cover, "p" a putter,
     else an iron; it points right unless flip */
  function clubHead(x, y, kind, k, flip){
    var d = flip ? -1 : 1, q = function(a, b){ return m(x + a * k * d, y + b * k); };
    if (kind === "w") return FO("M" + q(-1.2, 1) + " C" + q(-2, -3.6) + " " + q(3, -5.4) + " " + q(6.4, -3.6) + " C" + q(8.8, -2) + " " + q(8, 1.8) + " " + q(4.6, 2.6) + " C" + q(2, 3) + " " + q(-.6, 2.6) + " " + q(-1.2, 1) + " Z", "#8A4E22", .9) +
      L("M" + q(.6, -1.6) + " Q" + q(3.2, -3.8) + " " + q(5.8, -2.6), .8, "#D9965A") + L("M" + q(.8, 2) + " L" + q(5, 2), .9, GOLD[0]);
    if (kind === "c") return FO("M" + q(-2.8, 3) + " C" + q(-4, -3) + " " + q(-2, -9.6) + " " + q(2.4, -10) + " C" + q(6.4, -10) + " " + q(7.4, -4.6) + " " + q(5, 2.4) + " Q" + q(1, 4.2) + " " + q(-2.8, 3) + " Z", GREEN.c, .9) +
      L("M" + q(-3.2, -1) + " Q" + q(1.4, .8) + " " + q(6, -1.6) + " M" + q(-2.8, -5) + " Q" + q(1.6, -3.4) + " " + q(6.4, -5.6), 1.3, WHT) + circ(x + 2.2 * k * d, y - 11.4 * k, 2.3 * k, WHT, .8);
    if (kind === "p") return FO("M" + q(-1, -1.2) + " L" + q(6.6, -1.8) + " L" + q(6.8, 1.4) + " L" + q(-1, 1.6) + " Z", GOLD[0], .9);
    return FO("M" + q(-1, 1) + " L" + q(.2, -2.8) + " L" + q(6, -4.4) + " L" + q(6.8, -1.2) + " L" + q(1.4, 2) + " Z", STEEL[0], .9) + L("M" + q(1.6, -1.6) + " L" + q(5.6, -2.8) + " M" + q(1.8, -.2) + " L" + q(5.8, -1.6), .5, STEEL[2]);
  }

  /* ------------------------------------------------------------------ the home: the golf lodge ---------------------- */
  var homes = {
    "golf-lodge": {
      note: "A white clapboard lodge under a green roof: a veranda on posts, clubs by the door, flower boxes, and a gold tooth over a golf pennant on the cupola",
      ups: ["flag", "paint"], upn: { flag: "A Timmy flag on the ridge", paint: "Roof paint: both roofs, the shutters and the door" },
      door: [5.5, 8.5], brush: [7.6, 9.2], statue: [3.15, 9.6], spots: { door: [6.45, 10.25] }, h: 8.8,
      eaves: [[2.4, 8.62, 3.66], [8.6, 8.62, 3.66]], foot: [2.6, 3.2, 8.4, 8.5], base: [[2.6, 8.5], [8.4, 8.5], [8.4, 3.2]], block: [2.4, 2.9, 8.8, 8.95],
      draw: function(o){
        var u = o.up || {}, n = o.night, sn = o.snow, s = "", lights = "", i, q, w, z;
        var tr = (o.paint && o.paint !== "cream" && T.BOLD[o.paint]) || GREEN;
        var roof = [tr.c, tr.s, mix(tr.s, "#1B2A3A", .25)], roofLt = mix(tr.c, "#FFFFFF", .18);
        var X0 = 2.6, X1 = 8.4, Y0 = 3.2, Y1 = 7.5, zw = 4.5, dz = .28;
        var e0 = X0 - .35, e1 = X1 + .35, ye = Y1 + .3, yb = Y0 - .3, ym = (ye + yb) / 2, ze = 4.45, zr = ze + (ye - ym);
        var wy = function(a, b, c, d){ return D(onY(Y1, rectUV(a, b, c, d))); };
        /* the stone chimney, behind the ridge (the roof covers its foot) */
        var ch = [6.6, 3.75, .9, .8, 7.7];
        s += box(ch[0], ch[1], 5, ch[2], ch[3], ch[4] - 5, { top: "#8E98A3", left: "#CFC7BA", right: "#A8A094" }, { sw: 1.6, si: 1 });
        var R = rng(9); for (i = 0; i < 6; i++){ z = 6.3 + (i % 3) * .42; s += L(D([[ch[0] + .08 + R() * .4, ch[1] + ch[3], z], [ch[0] + .42 + R() * .4, ch[1] + ch[3], z]], true), .8, "#8E8678"); }
        s += box(ch[0] - .1, ch[1] - .1, ch[4], ch[2] + .2, ch[3] + .2, .2, { top: sn ? "#FFFFFF" : "#8E98A3", left: "#DAD3C6", right: "#B5AD9F" }, { sw: 1.4, si: .9 });
        q = P(ch[0] + ch[2] / 2, ch[1] + ch[3] / 2, ch[4] + .2); s += T.smoke(q[0], q[1] - 6);
        /* the walls: the front in the light, the side and its gable in shade; clapboards, a stone footing */
        s += box(X0, Y0, 0, X1 - X0, Y1 - Y0, zw, { top: WSH, left: WHT, right: WSH });
        s += FO(D([[X1, Y0, 0], [X1, Y1, 0], [X1, Y1, zw + .25], [X1, ym, zr - .05], [X1, Y0, zw + .25]]), WSH, 2);
        var lap = "", lap2 = "";
        for (z = dz + .3; z < 3.1; z += .3) lap += D(onY(Y1, [[X0 + .1, z], [X1 - .1, z]]), true);
        for (z = .6; z < zr - .5; z += .3){ var hw = z > zw + .25 ? Math.max(0, zr - .05 - z) * (Y1 - ym) / (zr - .3 - zw) : 9; lap2 += D(onX(X1, [[Math.max(Y0 + .1, ym - hw + .1), z], [Math.min(Y1 - .1, ym + hw - .1), z]]), true); }
        s += L(lap, .6, INK, .14) + L(lap2, .6, INK, .16);
        s += F(D(onX(X1, rectUV(Y0, Y1, 0, .3))), "#B5AC9C") + L(D(onX(X1, [[Y0, .3], [Y1, .3]]), true), 1);
        s += L(D([[X1, Y1, .3], [X1, Y1, zw]], true), 2.4, "#FFFFFF", .9);
        /* the side wall: two windows with shutters and flower boxes, a little arched one up in the gable */
        [[3.75, 4.75], [5.9, 6.9]].forEach(function(t){ w = T.win("x", X1, t[0], t[1], 1.55, 2.95, { night: n, shutters: tr.c, box: true }); s += w.s; lights += w.lights; });
        w = T.win("x", X1, ym - .42, ym + .42, 4.5, 5.6, { night: n, arch: true }); s += w.s; lights += w.lights;
        /* the veranda's deck, its planks, the steps down to the path */
        var DK = { top: sn ? "#F4F8FC" : K.woodLight, left: K.wood, right: K.woodShade }, yd = 8.45;
        s += box(X0, Y1, 0, X1 - X0, yd - Y1, dz, DK, { sw: 1.6, si: 1 });
        if (!sn) for (i = 1; i < 13; i++) s += L(D([[X0 + i * .446, Y1, dz], [X0 + i * .446, yd, dz]], true), .6, K.woodShade, .7);
        s += box(4.7, yd, 0, 1.6, .26, .19, DK, { sw: 1.3, si: .8 }) + box(4.7, yd + .26, 0, 1.6, .24, .1, DK, { sw: 1.3, si: .8 });
        /* the front wall under the veranda: the door, with its two lights and a tooth for a knocker */
        s += FO(wy(4.77, 6.03, dz, dz + 2.53), WHT, 1.3) + FO(wy(4.85, 5.95, dz, dz + 2.45), tr.c, 1.5);
        var glass = wy(4.98, 5.34, dz + 1.38, dz + 2.24) + wy(5.46, 5.82, dz + 1.38, dz + 2.24);
        s += FO(glass, n ? K.lit : K.glassDay, .9) + L(wy(4.98, 5.34, dz + .2, dz + 1) + wy(5.46, 5.82, dz + .2, dz + 1), .7, INK, .5);
        q = P(5.84, Y1, dz + 1.18); s += circ(q[0], q[1], 1.1, GOLD[0], .6);
        q = P(5.4, Y1, dz + 1.2); s += T.tinyTooth(q[0], q[1], .34, "#FFFFFF");
        if (n){ q = P(5.4, Y1, dz + 1.8); lights += T.glowAt(q[0], q[1], 8) + FO(glass, K.lit, .9); }
        /* two windows right of the door, a flower box under each */
        [[6.36, 7.16], [7.58, 8.24]].forEach(function(t){ w = T.win("y", Y1, t[0], t[1], dz + 1.2, dz + 2.42, { night: n, box: true }); s += w.s; lights += w.lights; });
        /* the club rack by the door: a wooden frame, three irons, a wood and a putter leaning in it */
        var ry = Y1 + .14, rk = function(a){ return D(onY(ry, a), true); };
        s += rod(rk([[3.48, dz], [3.48, dz + 1.2]]) + rk([[4.62, dz], [4.62, dz + 1.2]]), 1.5, TAN[1]) + rod(rk([[3.48, dz + 1.1], [4.62, dz + 1.1]]) + rk([[3.48, dz + .32], [4.62, dz + .32]]), 1.3, TAN[0]);
        [[3.66, 3.6, "i"], [3.9, 3.88, "w"], [4.14, 4.18, "i"], [4.4, 4.48, "p"]].forEach(function(c){
          var a = P(c[0], ry + .05, dz + .04), b = P(c[1], ry + .05, dz + 2);
          s += rod("M" + m(a[0], a[1]) + " L" + m(b[0], b[1]), .9, STEEL[0]) + L("M" + m(a[0], a[1]) + " L" + m(a[0] + (b[0] - a[0]) * .28, a[1] + (b[1] - a[1]) * .28), 1.9, "#3B3540") + clubHead(b[0], b[1], c[2], .78);
        });
        /* a lantern on the wall left of the rack */
        q = P(2.92, Y1, dz + 1.9); s += L("M" + m(q[0], q[1] - 3.4) + " v2", 1.2) + FO("M" + m(q[0] - 2.2, q[1] - 1.6) + " h4.4 l-.6 5.4 h-3.2 z", n ? K.lit : "#FFF3C4", .9) + FO("M" + m(q[0] - 2.8, q[1] - 1.4) + " l2.8 -2.2 l2.8 2.2 z", "#3B3540", .8);
        if (n) lights += T.glowAt(q[0], q[1] + 1, 8);
        /* the railings: balusters between a top and a bottom rail, open at the steps; flower boxes hang on the outer bays */
        var py = 8.33, rail = function(a, b){
          var g = "", bal = "";
          for (var x = a + .22; x < b - .08; x += .22) bal += D([[x, py, dz + .1], [x, py, dz + .78]], true);
          g += L(bal, 1.9) + L(bal, .9, WHT);
          return g + rod(D([[a, py, dz + .8], [b, py, dz + .8]], true), 1.5, WHT) + rod(D([[a, py, dz + .12], [b, py, dz + .12]], true), 1.1, WHT);
        };
        var sideBal = ""; for (i = 1; i < 4; i++) sideBal += D([[X1 - .07, Y1 + i * .21, dz + .1], [X1 - .07, Y1 + i * .21, dz + .78]], true);
        s += L(sideBal, 1.9) + L(sideBal, .9, WSH) + rod(D([[X1 - .07, Y1, dz + .8], [X1 - .07, py, dz + .8]], true), 1.5, WSH);
        s += rail(2.72, 4.05) + rail(7.05, 8.28);
        var fl = ["#FF8FB1", "#FFE27A", "#B08CFF", "#FF7A5C", "#FFFFFF"];
        [[2.92, 3.86], [7.24, 8.1]].forEach(function(t, k){
          s += box(t[0], py + .08, dz + .4, t[1] - t[0], .2, .24, { top: K.soilShade, left: tr.c, right: tr.s }, { sw: 1.2, si: .7 });
          if (!sn) for (i = 0; i < 5; i++){ q = P(t[0] + .1 + i * (t[1] - t[0] - .2) / 4, py + .18, dz + .68); s += L("M" + m(q[0], q[1] + 1.4) + " v-2", 1, K.leafShade) + circ(q[0], q[1] - 1.6, 1.6, fl[(i + k * 2) % 5], .7); }
          else s += F(D([[t[0], py + .08, dz + .66], [t[1], py + .08, dz + .66], [t[1], py + .28, dz + .66], [t[0], py + .28, dz + .66]]), "#FFFFFF");
        });
        /* the posts */
        [2.72, 4.05, 7.05, 8.28].forEach(function(x){ s += box(x - .08, py - .08, dz, .16, .16, 3.4, { top: WHT, left: WHT, right: WSH }, { sw: 1.3, si: .8 }) + box(x - .12, py - .12, dz, .24, .24, .14, { top: WHT, left: WHT, right: WSH }, { sw: 1.1, si: .7 }); });
        /* a lantern hanging under the veranda roof, over the steps */
        q = P(5.5, 8.3, 3.25); s += L("M" + m(q[0], q[1] - 4) + " v3", 1.1) + FO("M" + m(q[0] - 2, q[1] - 1) + " h4 l-.5 4.6 h-3 z", n ? K.litHot : "#FFF3C4", .9) + FO("M" + m(q[0] - 2.6, q[1] - .8) + " l2.6 -2 l2.6 2 z", "#3B3540", .8);
        if (n) lights += T.glowAt(q[0], q[1] + 1.4, 11);
        /* the veranda's roof: a low metal roof with standing seams, a white fascia along its edge and up its end */
        var vx0 = X0 - .2, vx1 = X1 + .2, yv = 8.62, zv0 = 4.2, zv1 = 3.8;
        s += F(D([[vx0, Y1, zv0], [vx1, Y1, zv0], [vx1, yv, zv1], [vx0, yv, zv1]]), sn ? "#EEF4FA" : roofLt);
        var seam = ""; for (i = 1; i < 14; i++) seam += D([[vx0 + i * .443, Y1, zv0], [vx0 + i * .443, yv, zv1]], true);
        s += L(seam, .9, sn ? "#C9D7E6" : roof[1], .8);
        s += FO(D([[vx0, yv, zv1], [vx1, yv, zv1], [vx1, yv, zv1 - .15], [vx0, yv, zv1 - .15]]), WHT, 1.2) + FO(D([[vx1, Y1, zv0], [vx1, yv, zv1], [vx1, yv, zv1 - .15], [vx1, Y1, zv0 - .15]]), WSH, 1.2);
        s += O(D([[vx0, Y1, zv0], [vx1, Y1, zv0], [vx1, yv, zv1], [vx0, yv, zv1]]), 1.6);
        /* the main roof: green shingles, the lit slope toward you, a white barge board on the gable */
        var slope = [[e0, ye, ze], [e1, ye, ze], [e1, ym, zr], [e0, ym, zr]];
        s += F(D(slope), roof[0]) + F(D([[e0 + 4.3, ye, ze], [e1, ye, ze], [e1, ym, zr], [e0 + 5.5, ym, zr]]), roof[1], .4);
        var rows = "", tick = "";
        for (i = 1; i < 6; i++){
          var t = i / 6, yy = ye - (ye - ym) * t, zz = ze + (zr - ze) * t; rows += D([[e0, yy, zz], [e1, yy, zz]], true);
          for (var x = e0 + (i % 2 ? .3 : .62); x < e1 - .1; x += .64) tick += D([[x, yy, zz], [x, yy + (ye - ym) / 6, zz - (zr - ze) / 6]], true);
        }
        s += L(rows, 1, roof[2], .6) + L(tick, .7, roof[2], .45) + T.HI(D([[e0 + .4, ye - .3, ze + .3], [e0 + .9, ym + .5, zr - .5]], true), 2);
        s += FO(D([[e0, ye, ze], [e1, ye, ze], [e1, ye, ze - .17], [e0, ye, ze - .17]]), WHT, 1.1);
        s += FO(D([[e1, ye, ze], [e1, ym, zr], [e1, yb, ze], [e1, yb, ze - .32], [e1, ym, zr - .4], [e1, ye, ze - .32]]), WHT) + O(D(slope));
        if (sn) s += T.snowSlope(e0, e1, ye, ym, ze, zr);
        /* the cupola astride the ridge: louvers, a little green roof, and its vane: a gold tooth over a golf pennant */
        var cx = 5.5, cz = zr - .3, ct = zr + .62;
        s += box(cx - .4, ym - .4, cz, .8, .8, ct - cz, { top: WSH, left: WHT, right: WSH }, { sw: 1.4, si: .9 });
        s += FO(D(onY(ym + .4, rectUV(cx - .24, cx + .24, zr + .02, zr + .48))), n ? K.lit : "#5A6B7A", .9) + FO(D(onX(cx + .4, rectUV(ym - .24, ym + .24, zr + .02, zr + .48))), n ? K.lit : "#4A5A68", .9);
        var lv = ""; for (z = zr + .14; z < zr + .46; z += .12) lv += D(onY(ym + .4, [[cx - .24, z], [cx + .24, z]]), true) + D(onX(cx + .4, [[ym - .24, z], [ym + .24, z]]), true);
        s += L(lv, .6, n ? "#C9971C" : "#DDE4EA", .9);
        if (n){ q = P(cx + .2, ym + .2, zr + .25); lights += T.glowAt(q[0], q[1], 7); }
        var A = [cx, ym, ct + .72], c1 = [cx - .52, ym + .52, ct], c2 = [cx + .52, ym + .52, ct], c3 = [cx + .52, ym - .52, ct];
        s += FO(D([c1, c2, A]), sn ? "#FFFFFF" : roof[0], 1.4) + FO(D([c2, c3, A]), sn ? "#DCEAF6" : roof[1], 1.4);
        q = P(A[0], A[1], A[2]);
        s += L("M" + m(q[0], q[1]) + " v-13", 2.6) + L("M" + m(q[0], q[1]) + " v-13", 1.1, GOLD[0]) + circ(q[0], q[1] - .6, 1.5, GOLD[0], .8);
        s += G("tp-flag", FO("M" + m(q[0] + .7, q[1] - 10.2) + " L" + m(q[0] + 10.4, q[1] - 7.2) + " L" + m(q[0] + .7, q[1] - 4.2) + " Z", RED[0], 1));
        s += T.tinyTooth(q[0], q[1] - 16.6, .86, GOLD[0]) + L("M" + m(q[0] - 2.2, q[1] - 19.4) + " q.5 -1.2 1.6 -1.4", .8, "#FFFFFF", .85);
        if (u.flag) s += T.flagOn(2.75, ym, zr - .05, 2);
        /* tee markers by the foot of the steps: a white ball on a peg each side */
        [[4.48, 9.05], [6.52, 9.05]].forEach(function(t){ q = P(t[0], t[1], 0); s += L("M" + m(q[0], q[1]) + " v-4.4", 2.6) + L("M" + m(q[0], q[1]) + " v-4.4", 1.1, RED[0]) + ball(q[0], q[1] - 6, 2.3, .8); });
        if (n) lights += T.firefly(128, 152, .3) + T.firefly(284, 134, 1.4);
        return { body: s, lights: lights };
      }
    }
  };

  /* ------------------------------------------------------------------ the scene: rolling fairways ------------------- */
  var HT = T.HILL_TOP;
  /* the fairway, cross-mown: light bands one way and the other, so the grass shows a checker of three greens */
  function mown(o){
    if (o.snow) return "";
    var s = "", col = o.night ? "#93CF8E" : "#D2F2BC", opq = o.night ? .17 : .3, W = 1.7, x, pts, A, B;
    var cross = function(fn){ var lo = -60, hi = 60, mid, q; for (var k = 0; k < 44; k++){ mid = (lo + hi) / 2; q = fn(mid); if (q[1] > HT(q[0]) + 1.6) hi = mid; else lo = mid; } return fn(hi); };
    for (var a = -18; a < 34; a += W * 2){
      var along = function(t){ return P(a, t, 0); }, along2 = function(t){ return P(a + W, t, 0); }, over = function(t){ return P(t, a, 0); }, over2 = function(t){ return P(t, a + W, 0); };
      A = cross(along); B = cross(along2); pts = [A];
      for (x = A[0] + 3; x < B[0]; x += 3) pts.push([x, HT(x) + 1.6]);
      pts.push(B, P(a + W, 46 - a - W, 0), P(a, 46 - a, 0)); s += F(D2(pts), col, opq);
      A = cross(over); B = cross(over2); pts = [B];
      for (x = B[0] + 3; x < A[0]; x += 3) pts.push([x, HT(x) + 1.6]);
      pts.push(A, P(46 - a, a, 0), P(46 - a - W, a + W, 0)); s += F(D2(pts), col, opq);
    }
    return s;
  }
  function leaf(o){ return o.snow ? ["#F4F8FB", "#DCE8F2"] : o.night ? ["#3F7550", "#336244"] : ["#6DBB62", "#4A9652"]; }
  function pineC(o){ return o.night ? ["#2F5A4A", "#244A3D"] : ["#4A9164", "#357A50"]; }
  function roundTree(sx, sy, k, o, seed){
    var wd = o.night ? "#6B5548" : "#8A6444";
    return ell(sx + 2, sy + .6, 11 * k, 3.4 * k, "#1B2A3A", 0, .12) + FO("M" + m(sx - 2 * k, sy) + " L" + m(sx - 1.4 * k, sy - 12 * k) + " L" + m(sx + 1.4 * k, sy - 12 * k) + " L" + m(sx + 2 * k, sy) + " Z", wd, 1.3) + T.canopy(sx, sy - 19 * k, 11 * k, leaf(o), seed);
  }
  /* a sand bunker: a kidney of sand, its far lip in shade, rake marks, and sometimes the rake */
  function bunker(sx, sy, k, o, rake){
    var c = o.snow ? ["#F7FBFF", "#DCE8F2", "#B9CCDD"] : o.night ? ["#BCAC84", "#9A8A66", "#7E704E"] : SAND, d = lumps(sx, sy, 14 * k, 41, 9, .42);
    var s = FO(d, c[1], 1.3) + F(lumps(sx + .4 * k, sy + 1.5 * k, 12 * k, 41, 9, .36), c[0]);
    s += L("M" + m(sx - 7 * k, sy + 1.6 * k) + " q" + m(2.6 * k, -1.4 * k) + " " + m(5.2 * k, 0) + " q" + m(2.6 * k, 1.4 * k) + " " + m(5.2 * k, 0) + " M" + m(sx - 2 * k, sy + 3.8 * k) + " q" + m(2.4 * k, -1.2 * k) + " " + m(4.8 * k, 0), .8, c[2], .8);
    if (rake){
      var a = [sx - 3 * k, sy + 2.4 * k], b = [sx + 15 * k, sy - 5 * k], hd = "M" + m(a[0] - 2.4 * k, a[1] - 2.6 * k) + " L" + m(a[0] + 2 * k, a[1] + 2.4 * k);
      s += rod("M" + m(a[0], a[1]) + " L" + m(b[0], b[1]), 1.1, TAN[1]) + L(hd, 2.8) + L(hd, 1.3, STEEL[1]) +
        L("M" + m(a[0] - 2 * k, a[1] - 2.2 * k) + " l-1.6 1 M" + m(a[0] - .6 * k, a[1] - .6 * k) + " l-1.6 1 M" + m(a[0] + .8 * k, a[1] + 1 * k) + " l-1.6 1", .9);
    }
    return s;
  }
  /* a pond: reeds at the back, a lily pad, and somebody's ball that didn't make it over */
  function pond(sx, sy, k, o){
    var w = o.night ? ["#2C5A86", "#3C6E9C"] : o.snow ? ["#A9D4EC", "#D3ECF8"] : ["#5DBDEB", "#A9E1F7"], s = "";
    s += F(lumps(sx, sy + 1, 19.4 * k, 23, 10, .44), o.snow ? "#DCE8F2" : o.night ? "#3F7448" : "#5FA352") + FO(lumps(sx, sy, 17 * k, 23, 10, .42), w[0], 1.4) + F(lumps(sx - 2 * k, sy - .4 * k, 10.5 * k, 29, 8, .34), w[1], .7);
    s += G("tp-water", L("M" + m(sx - 9 * k, sy + 1.6 * k) + " q3 -1.6 6 0 M" + m(sx + 3 * k, sy + 3 * k) + " q3 -1.6 6 0 M" + m(sx + 5 * k, sy - 2.4 * k) + " q2.4 -1.4 4.8 0", 1.1, "#FFFFFF", .85));
    [[-12, -3.6, 9], [-9.4, -4.6, 12], [-6.6, -4.8, 8]].forEach(function(t){ var rx = sx + t[0] * k, ry = sy + t[1] * k; s += L("M" + m(rx, ry) + " v" + f(-t[2] * k), 1.2, o.night ? "#3E7446" : "#4F9A52") + L("M" + m(rx, ry - t[2] * k) + " v" + f(-3.4 * k), 3.2) + L("M" + m(rx, ry - t[2] * k) + " v" + f(-3.4 * k), 1.8, "#8A5A3A"); });
    s += ell(sx + 7 * k, sy - .4 * k, 3.2 * k, 1.5 * k, o.night ? "#3F7550" : "#6CB060", .8) + ell(sx - 1 * k, sy + 3.2 * k, 3 * k, 1.3 * k, "#FFFFFF", 0, .5) + ball(sx - 1 * k, sy + 2.4 * k, 1.6 * k, .7);
    return s;
  }
  /* a green down the fairway: its collar, the fine-mown middle, the cup, the pin and a ball */
  function farGreen(sx, sy, k, o){
    var g = o.snow ? ["#DCE8F2", "#F7FBFF"] : o.night ? ["#4E8E54", "#74B870"] : ["#6DB964", "#B9EBA0"];
    return ell(sx, sy, 20 * k, 7.4 * k, g[0], 0) + ell(sx, sy - .3, 16 * k, 5.6 * k, g[1], .9) + ell(sx - 3 * k, sy - .8 * k, 2.3 * k, 1.1 * k, "#2B2230", 0) + pin(sx - 3 * k, sy - .9 * k, 24 * k, k) + ell(sx + 5.4 * k, sy + 2.2 * k, 2 * k, .8 * k, "#1B2A3A", 0, .2) + ball(sx + 5 * k, sy + 1.2 * k, 1.5 * k, .7);
  }
  var scenes = {
    "rolling-fairways": T.hillScene({ farLift: 0,
      note: "Cross-mown fairways rolling down to a blue sea: a far green with its red flag, bunkers, a pond, round trees and a windbreak of pines",
      path: "dirt", treeKind: "round", lamp: "post", grade: ["#FFE7B0", .04],
      ground: function(o){ return o.snow ? ["#F7FBFF", "#E8F0F8", "#D6E4F1", "#BCD2E6"] : o.night ? ["#57965E", "#4E8A56", "#447C4C", "#35663E"] : ["#94D284", "#84C675", "#72B865", "#559C4E"]; },
      landExtra: function(o){ return mown(o); },
      sky: function(o){
        if (o.night) return T.bands(["#131B40", "#19244E", "#212E5E", "#2A3A6E"], 0, 300) + T.starField(31, 18, 74) + T.moon(120, 32);
        return T.bands(["#A6DAF6", "#B9E4F9", "#CCEDFB", "#E0F5FD"], 0, 300) + T.sun(120, 30) + T.cloud(298, 30, .8) + T.cloud(232, 17, .5) +
          G("tp-gull", L("M262 50 q3.6 -3.6 7.2 0 q3.6 -3.6 7.2 0 M284 62 q2.8 -2.8 5.6 0 q2.8 -2.8 5.6 0 M74 48 q2.8 -2.8 5.6 0 q2.8 -2.8 5.6 0", 1.3, INK, .8));
      },
      far: function(o){
        var n = o.night, sn = o.snow, s = "";
        var sea = n ? ["#27457C", "#223D70", "#1D3564"] : ["#86CEF0", "#70C2EC", "#5EB6E6"];
        var land = sn ? ["#EEF4FA", "#DCE8F2", "#F7FBFF"] : n ? ["#4A8A5A", "#3F7A4E", "#5E9E68"] : ["#A2DC98", "#8CCB84", "#C6F0B4"], sand = sn ? "#F7FBFF" : n ? "#B5A780" : "#F4E3B4";
        /* the sea to the horizon, a bright line where it meets the sky, a few waves, the moon's path at night */
        s += T.bands(sea, 82, 154) + F("M0 82 H400 V84.6 H0 Z", n ? "#3C5C94" : "#C9ECFA", .8) + L("M0 82 H400", 1.2, INK, .5);
        s += G("tp-wave", L("M52 100 h9 M92 97 h7 M60 112 h12 M300 98 h8 M318 108 h12 M340 102 h9", 1.3, "#FFFFFF", .75));
        if (n) s += L("M112 87 h14 M108 91 h10 M114 95 h8", 1.2, "#FFF3C4", .5);
        /* the left headland: a fairway out to a far green on the point, its flag, two bunkers, trees at the back */
        var hl = "M20 106 L20 70 Q40 60 66 63 Q94 66 114 76 Q124 81 130 84 Q116 92 96 93 Q62 94 20 106 Z", shore = "M130 84 Q116 92 96 93 Q62 94 20 106";
        s += FO(hl, land[0], 1.3) + L("M54 66 L48 92 M76 68 L72 90 M98 73 L96 89", 5, land[2], .5) + L(shore, 3, sand) + L("M129 85.6 Q116 93.6 96 94.6 Q62 95.6 20 107.6", .8, INK, .5);
        s += T.canopy(49, 58, 6.4, leaf(o), 7) + T.canopy(58, 60.5, 4.6, leaf(o), 9);
        s += ell(63, 81, 6.4, 2.2, sand, .8) + ell(107, 83, 4.6, 1.7, sand, .8) + ell(88, 76.4, 13.4, 3.8, land[2], .8) + ell(90, 76, 1.5, .7, "#2B2230", 0) + pin(90, 76, 16, .72);
        /* the right headland: dunes and a windbreak of pines along the top */
        var hr = "M380 102 L380 72 Q356 64 336 70 Q316 75 300 81 L292 84 Q306 90 328 91 Q352 92 380 102 Z", shore2 = "M292 84 Q306 90 328 91 Q352 92 380 102";
        s += FO(hr, land[1], 1.3) + L("M318 78 L322 88 M338 72 L342 89", 5, land[0], .5) + L(shore2, 3, sand) + L("M293 85.6 Q306 91.6 328 92.6 Q352 93.6 380 103.6", .8, INK, .5);
        [[324, 77, 12], [334, 74, 15], [344.6, 72, 14], [354, 71, 16]].forEach(function(t){ s += T.pine(t[0], t[1], t[2], pineC(o), sn).replace(/stroke-width="1.6"/g, 'stroke-width="1"'); });
        s += ell(312, 84.4, 5.4, 1.8, sand, .8);
        /* a little sailboat out on the water */
        s += FO("M66 108 h13 l-2.6 3.2 h-7.8 z", n ? "#C9C4D0" : WHT, .9) + L("M73 108 V96", 1) + FO("M73.8 106.6 V96.6 L80 105.6 Z", n ? "#C9C4D0" : "#FFFFFF", .8) + FO("M72.2 106.6 V99 L68 105.8 Z", n ? "#A8726A" : RED[0], .8);
        return s;
      },
      flat: function(o, on){
        if (o.snow) return "";
        var tc = o.night ? "#3A6E42" : "#4F9A52";
        return T.scatter(181, 26, on, function(sx, sy){ return T.tuft(sx, sy, tc, .7); }).join("") +
          T.scatter(182, 7, on, function(sx, sy, i){ return i % 3 === 0 ? L("M" + m(sx, sy) + " v-3.4", 2.4) + L("M" + m(sx, sy) + " v-3.4", 1, RED[0]) + ball(sx, sy - 4.6, 1.7, .7) : ell(sx + .6, sy + .2, 2, .8, "#1B2A3A", 0, .18) + ball(sx, sy - 1.2, 1.6, .7); }).join("");
      },
      props: function(o, on){
        /* set by hand round the yard: [x, y on the plot, what, size] */
        var out = [];
        [[-3.1, 8.5, "tree", 1], [-2.2, 12.6, "bunker", .9], [12.6, -2.1, "pines", 1], [17.2, 2.4, "tree", .9], [18.6, 7.4, "green", 1], [16.8, 15.9, "rake", 1], [9, 19.5, "pond", 1], [3.3, 17.6, "tree", .8],
          [20.6, 12.2, "pines", .9], [13.2, 19.3, "bunker", .7]].forEach(function(q, i){
          var a = P(q[0], q[1], 0), sx = a[0], sy = a[1], k = q[3], s;
          if (!on(sx, sy, q[0], q[1])) return;
          if (q[2] === "tree") s = roundTree(sx, sy, k, o, 50 + i);
          else if (q[2] === "pines") s = ell(sx + 3, sy + .6, 16 * k, 3.6 * k, "#1B2A3A", 0, .12) + T.pine(sx - 8 * k, sy - 1.6, 26 * k, pineC(o), o.snow) + T.pine(sx + 9 * k, sy - 1, 24 * k, pineC(o), o.snow) + T.pine(sx, sy + 1.4, 32 * k, pineC(o), o.snow);
          else if (q[2] === "bunker") s = bunker(sx, sy, k, o);
          else if (q[2] === "rake") s = bunker(sx, sy, k, o, true);
          else if (q[2] === "pond") s = pond(sx, sy, k, o);
          else s = farGreen(sx, sy, k, o);
          out.push({ x: q[0], y: q[1], s: s });
        });
        return out;
      }
    })
  };

  /* ------------------------------------------------------------------ the yard -------------------------------------- */
  /* the golf bag: where it stands and where its pail of balls is */
  var BG = { x: 1.42, y: 1.55, W: 8.8, H: 32, px: 2.55, py: 2.4 };
  /* the putting green: a kidney on the ground, round (1.72, 1.75), its dent toward the bunker */
  function kidney(k, dx, dy){
    var out = [];
    for (var i = 0; i < 40; i++){
      var th = i / 40 * Math.PI * 2, dd = Math.atan2(Math.sin(th - .5), Math.cos(th - .5)), r = 1.42 * k * (1 - .46 * Math.exp(-dd * dd / .2));
      out.push([1.72 + (dx || 0) + Math.cos(th) * r * 1.12, 1.75 + (dy || 0) + Math.sin(th) * r, 0]);
    }
    return out;
  }
  function blob(cx, cy, rx, ry, n){ var out = []; for (var i = 0; i < (n || 20); i++){ var th = i / (n || 20) * Math.PI * 2; out.push([cx + Math.cos(th) * rx * (1 + .12 * Math.sin(th * 3 + 1)), cy + Math.sin(th) * ry * (1 + .1 * Math.cos(th * 2)), 0]); } return out; }
  var PG = { cup: [1.0, 1.42], ball: [1.55, 2.1], bk: [3.0, 2.56] };
  function greens(o){ return o.snow ? ["#9CC6A0", "#C9E6C4", "#7FAE86"] : o.night ? ["#4E8E54", "#74B870", "#3C7446"] : ["#62B25C", "#B4E89C", "#4A9652"]; }
  /* the golf cart: its body, its roof and its wheels */
  var GC = { x0: .62, x1: 3.0, y0: 1.1, y1: 2.4, zb: .36, zt: .94, zr: 2.6, wr: .3, ax: [1.05, 2.52], cx0: 2.48, zc: 1.16, zn: .9 };
  /* drawn a fifth bigger than its measures, about the middle of its patch of ground */
  function cartT(s){ var c = P(1.8, 1.72, 0); return '<g transform="translate(' + m(c[0], c[1]) + ") scale(1.2) translate(" + m(-c[0], -c[1]) + ')">' + s + "</g>"; }
  function cartLamps(){ return [P(GC.x1 + .02, GC.y0 + .28, .68), P(GC.x1 + .02, GC.y1 - .28, .68)]; }
  function cartWheel(x, y, far){
    var C = GC, s = FO(D(ring("y", y - .18, x, C.wr, C.wr, 20)), "#2B2630", 1.2) + FO(D(ring("y", y, x, C.wr, C.wr, 20)), "#3B3644", 1.4);
    if (far) return s;
    var hub = '<circle cx="0" cy="0" r="1" fill="' + CREAM[0] + '" stroke="' + INK + '" stroke-width="1"/><path d="M-1 0 H1 M0 -1 V1" stroke="' + STEEL[2] + '" stroke-width="1" fill="none"/><circle cx="0" cy="0" r=".34" fill="' + GREEN.c + '" stroke="' + INK + '" stroke-width=".6"/>';
    return s + T.spinner([x, y + .01, C.wr], [C.wr * .58, 0, 0], [0, 0, C.wr * .58], hub);
  }
  /* a bag strapped on the cart's back, leaning away from the seat: a tube from its foot to its mouth, club heads out the top */
  function cartBag(y, col, heads){
    var a = P(.92, y, GC.zt + .06), b = P(.52, y, 2.04), d = "M" + m(a[0], a[1]) + " L" + m(b[0], b[1]), s = "";
    heads.forEach(function(h){ var t = [b[0] + h[0], b[1] + h[1]]; s += rod("M" + m(b[0] + h[0] * .2, b[1]) + " L" + m(t[0], t[1]), .8, STEEL[0]) + clubHead(t[0], t[1], h[2], .62, h[3]); });
    s += L(d, 8) + L(d, 5.8, col[0]) + L("M" + m(a[0] + 1.5, a[1] - .4) + " L" + m(b[0] + 1.5, b[1] - .2), 1.8, col[1], .9);
    var mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    s += L("M" + m(mid[0] - 3.4, mid[1] + 1.6) + " q3.4 1.8 6.8 -.8", 2.6) + L("M" + m(mid[0] - 3.4, mid[1] + 1.6) + " q3.4 1.8 6.8 -.8", 1.2, CREAM[0]);
    s += L("M" + m(a[0] - 1.4, a[1] - 3.6) + " L" + m(a[0] - 2, a[1] - 8), 2.2, col[1]);
    return s + ell(b[0], b[1] - .6, 3.5, 1.9, "#2B2630", 1) + L("M" + m(b[0] - 3.4, b[1] - .2) + " a3.5 1.9 0 0 0 6.8 0", 1.4, CREAM[0]);
  }
  var yard = {
    "golf-bag": {
      note: "A red golf bag standing on the grass: woods and irons, a knit cover on one, a towel on its ring and a pail of balls", spot: [3.3, 3.45],
      egg: { n: "The golf bag", does: "balls hop out of the pail", say: "Fore! Fourteen clubs in the bag, thirty-two teeth in my class. I count both before I leave." }, anim: "tp-jump 1.8s",
      draw: function(o){
        var B = BG, sn = o.snow, b = P(B.x, B.y, 0), x = b[0], y = b[1], W = B.W, top = y - B.H, s = ell.apply(null, P(1.85, 1.9, 0).concat([29, 10, "#1B2A3A", 0, .1])), i, q;
        /* the bag: a tall tube, its right side in shade, a dark foot and a cream collar */
        var body = "M" + m(x - W, top) + " L" + m(x - W * .88, y - 2.6) + " A" + m(W * .88, W * .4) + " 0 0 0 " + m(x + W * .88, y - 2.6) + " L" + m(x + W, top) + " A" + m(W, W * .42) + " 0 0 1 " + m(x - W, top) + " Z";
        s += F(body, RED[0]) + F("M" + m(x + W * .36, top + W * .39) + " L" + m(x + W * .32, y - 2.6 + W * .37) + " A" + m(W * .88, W * .4) + " 0 0 0 " + m(x + W * .88, y - 2.6) + " L" + m(x + W, top) + " A" + m(W, W * .42) + " 0 0 1 " + m(x + W * .36, top + W * .39) + " Z", RED[1]);
        s += F("M" + m(x - W * .9, y - 7) + " L" + m(x - W * .88, y - 2.6) + " A" + m(W * .88, W * .4) + " 0 0 0 " + m(x + W * .88, y - 2.6) + " L" + m(x + W * .9, y - 7) + " A" + m(W * .9, W * .4) + " 0 0 1 " + m(x - W * .9, y - 7) + " Z", "#3B3540");
        s += F("M" + m(x - W, top) + " L" + m(x - W * .99, top + 4.4) + " A" + m(W * .99, W * .42) + " 0 0 0 " + m(x + W * .99, top + 4.4) + " L" + m(x + W, top) + " A" + m(W, W * .42) + " 0 0 1 " + m(x - W, top) + " Z", CREAM[0]);
        s += L("M" + m(x - W * .99, top + 4.4) + " A" + m(W * .99, W * .42) + " 0 0 0 " + m(x + W * .99, top + 4.4) + " M" + m(x - W * .9, y - 7) + " A" + m(W * .9, W * .4) + " 0 0 0 " + m(x + W * .9, y - 7), 1) + O(body, 1.8);
        /* the big pocket with its zip and a tooth patch, the ball pocket above it, the sling */
        s += FO("M" + m(x - W * .84, y - 20) + " Q" + m(x - 2, y - 17.4) + " " + m(x + 3, y - 18.2) + " L" + m(x + 2.8, y - 7.4) + " Q" + m(x - 3, y - 5) + " " + m(x - W * .82, y - 8.6) + " Z", CREAM[0], 1.1);
        s += L("M" + m(x - W * .7, y - 17.4) + " Q" + m(x - 2, y - 15) + " " + m(x + 2, y - 15.6), .9, GOLD[1]) + circ(x - 2.6, y - 10.6, 3, GREEN.c, .8) + T.tinyTooth(x - 2.6, y - 10.4, .4, "#FFFFFF");
        s += FO("M" + m(x + 3.8, y - 26) + " L" + m(x + W - 1, y - 25) + " L" + m(x + W - 1.2, y - 19) + " L" + m(x + 3.8, y - 20.4) + " Z", RED[1], 1) + L("M" + m(x + 4.4, y - 24.2) + " L" + m(x + W - 1.6, y - 23.2), .8, GOLD[0]);
        var sl = "M" + m(x + W - .4, top + 5.4) + " C" + m(x + W + 8, top + 8) + " " + m(x + W + 8, y - 15) + " " + m(x + W - .8, y - 10.4);
        s += L(sl, 3.6) + L(sl, 2, NAVY[0]);
        /* the mouth and the clubs in it: a wood in its knit cover, a bare wood, three irons */
        s += ell(x, top, W, W * .42, "#3B3540", 1.5) + L("M" + m(x - W * .2, top - W * .4) + " L" + m(x - W * .1, top + W * .4) + " M" + m(x + W * .35, top - W * .38) + " L" + m(x + W * .42, top + W * .36), .8, "#59526A");
        [[-5.4, .6, -14, -10, "i", true], [5.6, .4, 12, -11.6, "i"], [-3, -1, -8.6, -17, "c", true], [2.6, -1, 5.4, -18, "i"], [-.2, -.2, -1, -21, "w", true]].forEach(function(c){
          s += rod("M" + m(x + c[0], top + c[1]) + " L" + m(x + c[2], top + c[3]), 1, STEEL[0]) + clubHead(x + c[2], top + c[3], c[4], 1, c[5]);
        });
        s += L("M" + m(x - W, top) + " A" + m(W, W * .42) + " 0 0 0 " + m(x + W, top), 3.4) + L("M" + m(x - W + .6, top + .2) + " A" + m(W - .6, W * .42) + " 0 0 0 " + m(x + W - .6, top + .2), 1.6, CREAM[1]);
        /* the towel on its ring: white, two green stripes */
        var tx = x - W - 1.6, ty = top + 6;
        s += circ(tx + 1.4, ty - .6, 1.8, "none", 0).replace('fill="none"', 'fill="none" stroke="' + INK + '" stroke-width="2.2"') + circ(tx + 1.4, ty - .6, 1.8, "none", 0).replace('fill="none"', 'fill="none" stroke="' + GOLD[0] + '" stroke-width="1"');
        s += FO("M" + m(tx - 3.2, ty) + " L" + m(tx + 3.4, ty + .8) + " L" + m(tx + 4, ty + 14) + " Q" + m(tx + .4, ty + 15.8) + " " + m(tx - 3.8, ty + 13.2) + " Z", "#FFFFFF", 1.1) + L("M" + m(tx - 3.6, ty + 9.6) + " L" + m(tx + 3.8, ty + 10.6) + " M" + m(tx - 3.7, ty + 11.8) + " L" + m(tx + 3.9, ty + 12.6), 1.2, GREEN.c) + L("M" + m(tx, ty + 1.2) + " L" + m(tx + .4, ty + 8), .7, INK, .3);
        if (sn) s += ell(x - 6.6, top - 27.6, 3.6, 1.4, "#FFFFFF", .6);
        /* the pail of range balls, a couple spilled, a tee in the grass */
        s += cyl(B.px, B.py, 0, .33, .66, .45, STEEL[0], STEEL[1], "#59647A", { sw: 1.5, si: 1 });
        q = P(B.px, B.py, .34); s += L("M" + m(q[0] - T.RX(.39), q[1]) + " a" + m(T.RX(.39), T.RY(.39)) + " 0 0 0 " + m(T.RX(.39) * 2, 0), 2, RED[0]);
        q = P(B.px, B.py, .66);
        s += L("M" + m(q[0] - T.RX(.45), q[1]) + " Q" + m(q[0], q[1] - 15) + " " + m(q[0] + T.RX(.45), q[1]), 2.4) + L("M" + m(q[0] - T.RX(.45), q[1]) + " Q" + m(q[0], q[1] - 15) + " " + m(q[0] + T.RX(.45), q[1]), 1, STEEL[1]);
        [[-3, -.6], [.6, -1.4], [3.4, -.2], [-1.2, 1], [2, 1.4], [-.4, -3.4], [1.6, -3]].forEach(function(t){ s += ball(q[0] + t[0], q[1] + t[1], 2.1, .7); });
        s += L("M" + m(q[0] - T.RX(.45), q[1]) + " a" + m(T.RX(.45), T.RY(.45)) + " 0 0 0 " + m(T.RX(.45) * 2, 0), 1.4);
        [[1.0, 2.75], [1.45, 3.05]].forEach(function(t){ q = P(t[0], t[1], 0); s += ell(q[0] + .6, q[1] + .4, 2.6, 1, "#1B2A3A", 0, .18) + ball(q[0], q[1] - 1.6, 2.1, .7); });
        q = P(.75, 2.3, 0); s += L("M" + m(q[0], q[1]) + " l1 -4", 2.6) + L("M" + m(q[0], q[1]) + " l1 -4", 1.1, RED[0]) + ell(q[0] + 1.1, q[1] - 4.4, 1.7, .8, RED[0], .7);
        return s;
      },
      bits: function(){
        var q = P(BG.px, BG.py, .66), s = "";
        [[-8, -14], [2, -22], [11, -12]].forEach(function(t){ s += ball(q[0] + t[0], q[1] + t[1], 2.3, .8); });
        return s + L("M" + m(q[0] - 6, q[1] - 7) + " q-1 -3 -1.6 -5 M" + m(q[0] + 1.6, q[1] - 12) + " v-6 M" + m(q[0] + 8, q[1] - 6) + " q1.4 -2 2.2 -4 M" + m(q[0] - 13, q[1] - 18) + " l-2.4 -1.4 M" + m(q[0] + 16, q[1] - 16) + " l2.4 -1.2", 1.1, "#FFFFFF", .9);
      }
    },
    "putting-green": {
      note: "A kidney-shaped putting green: its cup and a pin with a plain red pennant, a ball by the hole, a little bunker and its rake", spot: [3.35, 3.45],
      egg: { n: "The putting green", does: "the putt drops and a little birdie pops out of the cup", say: "Birdie! One under par. My other goal is zero: zero cavities." }, anim: "tp-pop 2.6s",
      draw: function(o){
        var g = greens(o), sn = o.snow, c = sn ? ["#F7FBFF", "#DCE8F2", "#B9CCDD"] : o.night ? ["#BCAC84", "#9A8A66", "#7E704E"] : SAND, s = "", q, i;
        /* the collar of longer grass, then the green itself, a few mower lines on it */
        s += FO(D(kidney(1.12)), g[0], 1.5) + FO(D(kidney(.9)), g[1], .8);
        s += L(D([[.5, 1.15, 0], [1.5, .75, 0]], true) + D([[.42, 1.75, 0], [2.3, 1, 0]], true) + D([[.6, 2.35, 0], [1.9, 1.84, 0]], true) + D([[1.2, 2.72, 0], [2.3, 2.3, 0]], true), 2.4, g[0], .28);
        /* the bunker tucked into the dent: sand, its far lip in shade, rake lines, the rake on its edge */
        s += FO(D(blob(PG.bk[0], PG.bk[1], .56, .46)), c[1], 1.4) + F(D(blob(PG.bk[0] + .07, PG.bk[1] + .07, .46, .37)), c[0]);
        q = P(PG.bk[0] + .08, PG.bk[1] + .1, 0); s += L("M" + m(q[0] - 5, q[1]) + " q2.4 -1.4 4.8 0 q2.4 1.4 4.8 0 M" + m(q[0] - 2.4, q[1] + 2.4) + " q2.2 -1.2 4.4 0", .8, c[2], .8);
        var ra = P(3.3, 3.05, .04), rb = P(2.2, 3.42, .04), hd = "M" + m(ra[0] - 1.2, ra[1] - 3) + " L" + m(ra[0] + 1.4, ra[1] + 2.6);
        s += rod("M" + m(ra[0], ra[1]) + " L" + m(rb[0], rb[1]), 1.1, TAN[1]) + L(hd, 2.8) + L(hd, 1.3, STEEL[1]) + L("M" + m(ra[0] - 1, ra[1] - 2.4) + " l1.8 -.8 M" + m(ra[0] - .2, ra[1] - .6) + " l1.8 -.8 M" + m(ra[0] + .8, ra[1] + 1.4) + " l1.8 -.8", .9);
        /* the cup, the pin and its pennant */
        q = P(PG.cup[0], PG.cup[1], 0);
        s += ell(q[0], q[1], 3.6, 1.8, "#FFFFFF", 0) + ell(q[0], q[1] + .3, 3, 1.4, "#2B2230", 0) + pin(q[0], q[1] + .2, 31, 1.15);
        if (sn) s += ell(q[0], q[1] - 33.6, 2.2, 1, "#FFFFFF", .5);
        /* a ball a short putt away, another out on the collar */
        q = P(PG.ball[0], PG.ball[1], 0); s += ell(q[0] + .7, q[1] + .4, 2.6, 1, "#1B2A3A", 0, .2) + ball(q[0], q[1] - 1.5, 2.1, .8);
        q = P(.62, 2.72, 0); s += ell(q[0] + .7, q[1] + .4, 2.4, .9, "#1B2A3A", 0, .2) + ball(q[0], q[1] - 1.4, 1.9, .8);
        /* tufts round the collar */
        [[.12, 2.3], [1.3, 3.46], [2.2, .2], [3.44, 1.2]].forEach(function(t){ q = P(t[0], t[1], 0); s += T.tuft(q[0], q[1], g[2], .7); });
        return s;
      },
      bits: function(o){
        var g = greens(o || {}), c = P(PG.cup[0], PG.cup[1], 0), b = P(PG.ball[0], PG.ball[1], 0), s = "";
        /* the ball is gone from where it lay: its track runs to the cup, and it sits in the hole */
        s += ell(b[0] + .2, b[1] - 1.1, 3.9, 3.3, g[1], 0);
        s += L("M" + m(b[0], b[1] - .6) + " L" + m(c[0] + 4, c[1] + 1), 1.2, "#FFFFFF", .9).replace("/>", ' stroke-dasharray="1.6 2.6"/>');
        s += ball(c[0] + .6, c[1] + .5, 1.6, .7);
        /* the birdie: a little yellow bird up out of the cup, singing */
        var x = c[0] - 9, y = c[1] - 8;
        s += FO("M" + m(x - 6.4, y + 1) + " l-4.6 -2.4 l1 4.4 z", "#E8A33D", 1) + FO("M" + m(x - 6, y) + " C" + m(x - 6, y - 6) + " " + m(x + 1, y - 8) + " " + m(x + 4, y - 4) + " C" + m(x + 6, y - .6) + " " + m(x + 3, y + 5) + " " + m(x - 2, y + 4.4) + " C" + m(x - 4.6, y + 4) + " " + m(x - 6, y + 2.4) + " " + m(x - 6, y) + " Z", "#FFD84A", 1.2);
        s += FO("M" + m(x - 3.4, y - .4) + " q2.6 -2.6 5 .6 q-2.6 2.6 -5 -.6 z", "#E8A33D", .8) + FO("M" + m(x + 4.4, y - 3.4) + " l4 .6 l-3.6 1.8 z", "#F28C28", .8) + circ(x + 2.2, y - 4.2, .9, INK) + L("M" + m(x - 1, y + 4.4) + " v2.6 M" + m(x + 1.2, y + 4.2) + " v2.6", 1);
        s += L("M" + m(x + 10, y - 7) + " l2.6 -2 M" + m(x + 11, y - 3.4) + " l3.2 -.4 M" + m(x + 7, y - 9.6) + " l1 -3", 1.1, "#FFFFFF", .95);
        return s;
      }
    },
    "golf-cart": {
      note: "A cream golf cart with a green-and-white canopy on posts, a bench seat, a steering wheel, and two bags strapped on the back", spot: [3.35, 3.45],
      egg: { n: "The golf cart", does: "it beeps and rolls out for a spin, wheels turning and lamps blinking", say: "Beep beep! Next stop, the driving range. That's the only drill I enjoy." }, anim: "tp-pop 2.4s",
      move: { "": "tp-rove 2.4s ease-in-out", ".tp-spin": "tp-spin .8s linear 3", ".tp-hlite": "tp-tw .5s ease-in-out 4" },
      draw: function(o){
        var C = GC, n = o.night, sn = o.snow, s = ell.apply(null, P(1.85, 1.95, 0).concat([33, 11, "#1B2A3A", 0, .12])), i, q;
        var bd = { top: WHT, left: CREAM[0], right: CREAM[1] }, seat = { top: TAN[0], left: TAN[1], right: TAN[2] }, wd = C.y1 - C.y0;
        var post = function(x, y, z0, z1){ var d = D([[x, y, z0], [x, y, z1]], true); return L(d, 3.4) + L(d, 1.6, WHT); };
        /* the far wheels */
        C.ax.forEach(function(x){ s += cartWheel(x, C.y0 + .18, true); });
        /* the body: the box under the seat and the bag deck, the low floor, the nose */
        s += box(C.x0, C.y0, C.zb, 1.2, wd, C.zt - C.zb, bd, { sw: 1.6, si: 1 });
        s += F(D([[C.x0 + .06, C.y0 + .08, C.zt], [1.1, C.y0 + .08, C.zt], [1.1, C.y1 - .08, C.zt], [C.x0 + .06, C.y1 - .08, C.zt]]), "#B9AE96");
        s += box(1.82, C.y0, C.zb, C.cx0 - 1.82, wd, .16, { top: "#6E7A88", left: CREAM[0], right: CREAM[1] }, { sw: 1.6, si: 1 });
        var nx = C.x1 - .14, zs = C.zc - .1;
        s += F(D([[C.cx0, C.y0, C.zc], [nx, C.y0, zs], [nx, C.y1, zs], [C.cx0, C.y1, C.zc]]), WHT) + F(D([[nx, C.y0, zs], [C.x1, C.y0, C.zn], [C.x1, C.y1, C.zn], [nx, C.y1, zs]]), CREAM[0]);
        s += F(D([[C.x1, C.y0, C.zb], [C.x1, C.y1, C.zb], [C.x1, C.y1, C.zn], [C.x1, C.y0, C.zn]]), CREAM[1]) + F(D([[C.cx0, C.y1, C.zb], [C.x1, C.y1, C.zb], [C.x1, C.y1, C.zn], [nx, C.y1, zs], [C.cx0, C.y1, C.zc]]), CREAM[0]);
        s += O(D([[C.cx0, C.y0, C.zc], [nx, C.y0, zs], [C.x1, C.y0, C.zn], [C.x1, C.y0, C.zb], [C.x1, C.y1, C.zb], [C.cx0, C.y1, C.zb], [C.cx0, C.y1, C.zc]]), 1.6);
        s += L(D([[C.cx0, C.y1, C.zc], [nx, C.y1, zs], [C.x1, C.y1, C.zn], [C.x1, C.y1, C.zb]], true) + D([[nx, C.y0, zs], [nx, C.y1, zs]], true) + D([[C.x1, C.y0, C.zn], [C.x1, C.y1, C.zn]], true), 1);
        /* the far posts of the canopy */
        s += post(1.12, C.y0 + .05, C.zt, C.zr) + post(2.54, C.y0 + .05, C.zc, C.zr);
        /* the two bags on the back, a rail behind them */
        s += rod(D([[C.x0 + .02, C.y0 + .1, 1.36], [C.x0 + .02, C.y1 - .1, 1.36]], true) + D([[C.x0 + .02, C.y0 + .1, C.zt], [C.x0 + .02, C.y0 + .1, 1.36]], true) + D([[C.x0 + .02, C.y1 - .1, C.zt], [C.x0 + .02, C.y1 - .1, 1.36]], true), 1.1, STEEL[1]);
        s += cartBag(1.36, ["#4F86C6", "#3A6AA4"], [[-4.6, -6.4, "i", true], [.4, -9, "w", true], [4.4, -6, "i"]]) + cartBag(2.14, RED, [[-4.4, -7, "c", true], [.8, -9.6, "i"], [4.8, -5.6, "i"]]);
        /* the bench: its back, then the cushion, a seam down the middle of each */
        s += box(1.12, C.y0 + .06, C.zt, .16, wd - .12, .8, seat, { sw: 1.3, si: .8 }) + box(1.26, C.y0 + .06, C.zt, .56, wd - .12, .17, seat, { sw: 1.3, si: .8 });
        s += L(D([[1.28, C.y0 + wd / 2, C.zt + .17], [1.82, C.y0 + wd / 2, C.zt + .17]], true) + D([[1.28, C.y0 + wd / 2, C.zt + .17], [1.28, C.y0 + wd / 2, C.zt + .8]], true), .8, TAN[2]);
        /* the steering column and its wheel */
        var sa = P(2.46, 2.02, C.zc - .04), sb = P(2.18, 2.02, 1.56);
        s += L(T.seg(sa, sb), 2.6) + L(T.seg(sa, sb), 1.1, STEEL[2]);
        s += '<ellipse cx="' + f(sb[0]) + '" cy="' + f(sb[1]) + '" rx="4.4" ry="2.7" transform="rotate(-24 ' + m(sb[0], sb[1]) + ')" fill="none" stroke="' + INK + '" stroke-width="3"/><ellipse cx="' + f(sb[0]) + '" cy="' + f(sb[1]) + '" rx="4.4" ry="2.7" transform="rotate(-24 ' + m(sb[0], sb[1]) + ')" fill="none" stroke="#59526A" stroke-width="1.4"/>' + circ(sb[0], sb[1], 1, STEEL[0], .6);
        /* the windshield between the front posts */
        var ws = D(onX(2.54, rectUV(C.y0 + .1, C.y1 - .1, C.zc + .02, C.zr)));
        s += F(ws, n ? "#8FB0D0" : K.glass, .4) + O(ws, 1.3) + L(D(onX(2.54, [[C.y0 + .34, C.zr - .3], [C.y0 + .62, C.zr - .82]]), true), 1.3, "#FFFFFF", .8);
        /* the near posts, then the canopy: a green and white striped top with a cream edge */
        s += post(1.12, C.y1 - .05, C.zt, C.zr) + post(2.54, C.y1 - .05, C.zc, C.zr);
        var r0 = 1.0, r1 = 2.86, ry0 = C.y0 - .12, ry1 = C.y1 + .12, zt = C.zr + .13;
        s += box(r0, ry0, C.zr, r1 - r0, ry1 - ry0, .13, { top: sn ? "#FFFFFF" : GREEN.c, left: CREAM[0], right: CREAM[1] }, { sw: 1.6, si: 1 });
        if (!sn){ var nb = 7, bw = (r1 - r0) / nb, st = ""; for (i = 1; i < nb; i += 2) st += D([[r0 + i * bw, ry0, zt], [r0 + (i + 1) * bw, ry0, zt], [r0 + (i + 1) * bw, ry1, zt], [r0 + i * bw, ry1, zt]]); s += F(st, WHT) + O(D([[r0, ry0, zt], [r1, ry0, zt], [r1, ry1, zt], [r0, ry1, zt]]), 1.3); }
        /* the near side: a green stripe, a tooth badge, the lamps and the bumper, then the wheels under their fenders */
        s += L(D([[C.x0, C.y1, C.zt - .16], [1.82, C.y1, C.zt - .16]], true) + D([[C.cx0, C.y1, C.zn - .12], [C.x1, C.y1, C.zn - .12]], true), 1.6, GREEN.c);
        q = P(1.5, C.y1, .6); s += circ(q[0], q[1], 3.2, GREEN.c, .8) + T.tinyTooth(q[0], q[1] + .2, .42, "#FFFFFF");
        cartLamps().forEach(function(h){ s += circ(h[0], h[1], 2.5, STEEL[0], 1) + circ(h[0], h[1], 1.5, n ? K.litHot : "#FFF3C4", .7); });
        s += box(C.x1, C.y0 + .08, C.zb - .04, .1, wd - .16, .14, { top: "#6E7A88", left: "#59647A", right: "#3B3540" }, { sw: 1.2, si: .6 });
        C.ax.forEach(function(x){
          var fd = ring("y", C.y1 + .03, x, C.wr, C.wr + .11, 10, 0, 180);
          s += cartWheel(x, C.y1 + .2) + L(D(fd, true), 4.4) + L(D(fd, true), 2.4, CREAM[1]);
        });
        return cartT(s);
      },
      lights: function(){ return cartT(cartLamps().map(function(h){ return T.glowAt(h[0], h[1], 8); }).join("")); },
      bits: function(){
        var C = GC, s = "", h = P(C.x1 + .15, C.y1 + .2, 1.5);
        [C.y0 + .28, C.y1 - .28].forEach(function(y){ var a = P(C.x1 + .05, y, .68), b = P(C.x1 + 1.4, y - .42, 0), c = P(C.x1 + 1.4, y + .42, 0); s += F("M" + m(a[0], a[1]) + " L" + m(b[0], b[1]) + " L" + m(c[0], c[1]) + " Z", "#FFF3C4", .55) + circ(a[0], a[1], 3.2, "#FFFBE0", .8); });
        return cartT(G("tp-hlite", s) + L("M" + m(h[0], h[1]) + " l4 -3 M" + m(h[0] + 1.6, h[1] + 3.4) + " l5 -.8 M" + m(h[0] - 2.4, h[1] - 3) + " l2 -4.4", 1.3, "#FFFFFF", .95));
      }
    }
  };

  /* ------------------------------------------------------------------ the outfits ----------------------------------- */
  var RJ = ' stroke-linejoin="round" stroke-linecap="round"';
  function pr(d, fill, w){ return '<path d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (w || 3) + '"' + RJ + "/>"; }
  function ln(d, col, w, opq, dash){ return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : RJ) + (opq ? ' opacity="' + opq + '"' : "") + "/>"; }
  function fl(d, fill, opq){ return '<path d="' + d + '" fill="' + fill + '"' + (opq ? ' opacity="' + opq + '"' : "") + "/>"; }
  var HEM = "Q149.6 121 146.6 131 Q140 132 135 143 Q120 156 100 157 Q80 156 65 143 Q60 132 53.4 131 Q50.4 121 50.6 110";
  /* the hem and the neckline of anything worn on his body, as heights at x */
  var hemY = function(x){
    var pts = [[50.6, 110], [53.4, 131], [65, 143], [80, 152.6], [100, 157], [120, 152.6], [135, 143], [146.6, 131], [149.4, 110]], i;
    for (i = 0; i < pts.length - 1; i++) if (x >= pts[i][0] && x <= pts[i + 1][0]){ var t = (x - pts[i][0]) / (pts[i + 1][0] - pts[i][0]); return pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t; }
    return 110;
  };
  var neckY = function(x){ var t = (x - 50.6) / 98.8; return 110 + 28 * t * (1 - t); };
  /* the vest's top edge: the neckline, cut by a V down to 100 138 */
  var vTop = function(x){ return Math.max(neckY(x), 138 - Math.abs(x - 100) * 1.062); };
  /* a diamond kept inside the vest: at each x, the part of it between the top edge and the hem */
  function diamond(cx, cy, a, b, mg){
    var up = [], dn = [];
    for (var x = Math.max(cx - a, 52); x <= Math.min(cx + a, 148) + .01; x += 1){
      var h = b * (1 - Math.abs(x - cx) / a), lo = Math.max(cy - h, vTop(x) + mg), hi = Math.min(cy + h, hemY(x) - mg - 5);
      if (hi > lo + .2){ up.push(f(x) + " " + f(lo)); dn.unshift(f(x) + " " + f(hi)); }
    }
    return up.length > 1 ? "M" + up.concat(dn).join(" L") + " Z" : "";
  }
  /* a slanted stitch line through (cx, 138), kept inside the vest */
  function raker(cx, dir){
    var d = "", on = false;
    for (var x = 52; x <= 148; x += 1){
      var y = 138 + dir * (x - cx) * 13 / 11, ok = y > vTop(x) + 2.4 && y < hemY(x) - 7.4;
      if (ok){ d += (on ? " L" : " M") + f(x) + " " + f(y); on = true; } else on = false;
    }
    return d;
  }
  var VEST = (function(){
    var xs = [50.6, 79, 100, 121, 149.4], x, top;
    for (x = 53; x < 148; x += 2.5) xs.push(x);
    xs.sort(function(a, b){ return a - b; });
    top = xs.map(function(v){ return f(v) + " " + f(vTop(v)); });
    return "M" + top.join(" L") + " " + HEM + " Z";
  })();
  var VG = ["#35855A", "#27683F"], TW = ["#D2AE62", "#B48E44", "#8E6C2E"];
  /* the plus-fours' check: lines down and across, kept inside the trousers */
  var pfTop = function(x){ var t = (x - 51) / 98; return 127 + 24 * t * (1 - t) + 2.6; };
  var pfBot = function(x){ var l = x < 100, u = l ? (x - 52) / 45 : (148 - x) / 45; u = Math.max(0, Math.min(1, u)); return (1 - u) * (1 - u) * 165 + 2 * u * (1 - u) * 177 + u * u * 162 - 2.2; };
  var check = (function(){
    var d = "", x;
    [58, 70, 82, 93, 107, 118, 130, 142].forEach(function(v){ d += "M" + v + " " + f(pfTop(v)) + " V" + f(pfBot(v)) + " "; });
    return d + "M43 143 Q100 153 157 143 M45.6 156 Q72 165 96 160 M104 160 Q128 165 154.4 156";
  })();
  /* a sock, a cuff and a saddle shoe: the left leg; mirrored for the right */
  function leg(mr){
    var X = function(v){ return f(mr ? 200 - v : v); }, q = function(a, b){ return X(a) + " " + b; }, s = "";
    /* the shoe: white, a brown saddle, a dark sole, the toe turned out */
    s += pr("M" + q(89, 192) + " L" + q(89, 203) + " Q" + q(89, 206.4) + " " + q(85, 206.4) + " L" + q(60, 206.4) + " Q" + q(53, 206) + " " + q(54.4, 200.6) + " Q" + q(57, 194.6) + " " + q(68, 193) + " Z", WHT, 2.6);
    s += fl("M" + q(70.6, 193) + " L" + q(81, 192.6) + " L" + q(83, 203) + " L" + q(69, 203) + " Z", "#8A5A3A") + ln("M" + q(56, 204.4) + " L" + q(88, 204.4), "#5E3A2A", 2.6) + ln("M" + q(73, 196.4) + " L" + q(79, 196.2) + " M" + q(73.4, 199.4) + " L" + q(79.6, 199.2), WHT, 1.1);
    /* the sock: cream, red diamonds, green stitch lines, a turned-over top */
    s += pr("M" + q(67.4, 172) + " L" + q(89.6, 172) + " L" + q(88, 194) + " L" + q(70, 194) + " Z", CREAM[0], 2.6);
    s += fl("M" + q(78.6, 177) + " L" + q(84, 183.4) + " L" + q(78.6, 189.8) + " L" + q(73.2, 183.4) + " Z", RED[0]) + fl("M" + q(68.4, 177.4) + " L" + q(72.4, 183.4) + " L" + q(69.6, 189.6) + " Z", GREEN.c) + fl("M" + q(89, 177.4) + " L" + q(85, 183.4) + " L" + q(88.2, 189.6) + " Z", GREEN.c);
    s += ln("M" + q(73.4, 177.2) + " L" + q(84, 189.8) + " M" + q(84, 177.2) + " L" + q(73.4, 189.8), NAVY[0], .9, 0, "1.6 1.4");
    /* the cuff that gathers the trouser below the knee, a button on it */
    s += pr("M" + q(65.6, 165) + " L" + q(91.2, 164) + " L" + q(91, 175.4) + " Q" + q(78, 178.6) + " " + q(66, 175.4) + " Z", TW[1], 2.6) + '<circle cx="' + X(70.6) + '" cy="171.6" r="1.8" fill="' + GOLD[0] + '" stroke="' + INK + '" stroke-width="1"/>';
    return s;
  }
  var outfits = {
    "golf-visor": {
      note: "A white sun visor with a green band and a little tooth badge, his crown showing over the top",
      top: /* the band round his head, a green stripe on it, then the bill out over his eyes and the green under it */
        pr("M45.5 50 Q100 37.6 154.5 50 L155 61 Q100 49 45 61 Z", "#FFFFFF", 3.4) + ln("M46 56.2 Q100 44 154 56.2", GREEN.c, 4) +
        pr("M45 58.6 Q100 46.6 155 58.6 Q171 63 165 69 Q100 82 35 69 Q29 63 45 58.6 Z", "#FFFFFF", 3.4) +
        '<path d="M35 69 Q100 82 165 69 Q163 73.4 156 73.4 Q100 84.6 44 73.4 Q37 73.4 35 69 Z" fill="' + GREEN.s + '" stroke="' + INK + '" stroke-width="2.2"' + RJ + "/>" +
        ln("M50 63.6 Q100 53 150 63.6", "#C9D1D9", 1.2, .9, "3 3") + fl("M124 55.4 Q142 58 155 58.6 Q171 63 165 69 Q146 73 126 75 Q132 66 124 55.4 Z", "#1B2A3A", .08) +
        '<circle cx="100" cy="49.6" r="6.4" fill="' + GREEN.c + '" stroke="' + INK + '" stroke-width="2"/>' + T.tinyTooth(100, 49.9, .72, "#FFFFFF") +
        ln("M52 53 Q64 49.6 76 47.6", "#FFFFFF", 1.6, .6),
      say: ["Visor down, eye on the ball. Same focus I bring to flashcards.", "A visor shades my face. Enamel is tough, but it isn't sunscreen.", "Fore! That's golf for heads up. Mine is open wide."]
    },
    "argyle-vest": {
      note: "A green sweater vest in cream and gold argyle, ribbed at the neck and the waist, a white collar out over the V",
      face: pr(VEST, VG[0], 3) +
        /* the argyle: a row of diamonds, half ones under the shoulders, stitch lines through their middles */
        fl(diamond(67, 138, 11, 13, 1.6), GOLD[0]) + fl(diamond(89, 138, 11, 13, 1.6), CREAM[0]) + fl(diamond(111, 138, 11, 13, 1.6), CREAM[0]) + fl(diamond(133, 138, 11, 13, 1.6), GOLD[0]) +
        fl(diamond(67, 112, 11, 13, 1.6), CREAM[0]) + fl(diamond(133, 112, 11, 13, 1.6), CREAM[0]) +
        ln([45, 67, 89, 111, 133, 155].map(function(c){ return raker(c, 1) + raker(c, -1); }).join(""), NAVY[1], .9, .85, "2.2 2") +
        fl("M118 120 Q134 118 149.4 110 Q149.6 121 146.6 131 Q140 132 135 143 Q126 151 116 155 Z", "#1B2A3A", .14) +
        /* the ribbed waistband, the shirt in the V, the V's ribbing, the collar's two wings and a button */
        ln("M56.4 133 Q61.4 134.6 66.6 141.4 Q81 152.4 100 153.6 Q119 152.4 133.4 141.4 Q138.6 134.6 143.6 133", VG[1], 5.6) + ln("M56.4 133 Q61.4 134.6 66.6 141.4 Q81 152.4 100 153.6 Q119 152.4 133.4 141.4 Q138.6 134.6 143.6 133", VG[0], 5, 0, "1.3 3") +
        pr("M80 116 Q100 121.6 120 116 L100 137 Z", "#FFFFFF", 2.2) + ln("M79 115.7 L100 138 L121 115.7", INK, 7.2) + ln("M79 115.7 L100 138 L121 115.7", VG[1], 4.4) +
        pr("M67.6 113.4 Q83 117.6 98.8 118.4 L91.4 130.6 Q78 126.4 66.6 119.6 Z", "#FFFFFF", 2.2) + pr("M132.4 113.4 Q117 117.6 101.2 118.4 L108.6 130.6 Q122 126.4 133.4 119.6 Z", "#F1ECE0", 2.2) +
        '<path d="' + VEST + '" fill="none" stroke="' + INK + '" stroke-width="3"' + RJ + "/>" + '<circle cx="100" cy="126.4" r="1.5" fill="#FFFFFF" stroke="' + INK + '" stroke-width="1"/>',
      say: ["Argyle: diamonds all the way down. Enamel is still the hardest thing I wear.", "A sweater vest and a tidy collar. Dressed for eighteen holes and zero cavities.", "Par for the course: two minutes, twice a day."]
    },
    "plus-fours": {
      note: "Old-time golf dress: checked plus-fours on red braces, argyle socks and saddle shoes, a bow tie, a red tam with a pom-pom and a hickory putter",
      face: /* the legs first, then the baggy trousers that hang over their cuffs */
        leg(false) + leg(true) +
        pr("M51 126 Q100 138 149 126 C161 134 164 156 148 165 Q124 177 103 162 L100 156 L97 162 Q76 177 52 165 C36 156 39 134 51 126 Z", TW[0], 3) +
        fl("M104 137 Q128 134 149 126 C161 134 164 156 148 165 Q124 177 103 162 L100 156 Z", "#1B2A3A", .1) +
        ln(check, TW[2], 1.2, .75) + ln("M64 131.4 V164 M88 135.4 V165 M112 135.4 V165 M136 131.4 V164", RED[1], .8, .55) +
        ln("M100 138 V156 M60 134 Q57 146 61 158 M140 134 Q143 146 139 158", INK, 1.6, .5) +
        '<path d="M51 126 Q100 138 149 126 C161 134 164 156 148 165 Q124 177 103 162 L100 156 L97 162 Q76 177 52 165 C36 156 39 134 51 126 Z" fill="none" stroke="' + INK + '" stroke-width="3"' + RJ + "/>" +
        /* the braces, the waistband and its buttons, the bow tie */
        pr("M50.9 108.6 L51.6 100.6 L78 130.6 L69.6 130 Z", RED[0], 2.4) + pr("M149.1 108.6 L148.4 100.6 L122 130.6 L130.4 130 Z", RED[1], 2.4) +
        ln("M51.4 127.6 Q100 139.6 148.6 127.6", INK, 8) + ln("M51.6 127.6 Q100 139.6 148.4 127.6", TW[1], 5) +
        '<circle cx="74" cy="131.4" r="2.6" fill="' + GOLD[0] + '" stroke="' + INK + '" stroke-width="1.2"/><circle cx="126" cy="131.4" r="2.6" fill="' + GOLD[0] + '" stroke="' + INK + '" stroke-width="1.2"/>' +
        pr("M100 120.6 L87.4 114.6 Q85.4 121 87.4 127.4 Z", NAVY[0], 2.2) + pr("M100 120.6 L112.6 114.6 Q114.6 121 112.6 127.4 Z", NAVY[1], 2.2) + '<circle cx="100" cy="120.8" r="3.2" fill="' + NAVY[0] + '" stroke="' + INK + '" stroke-width="2"/>' +
        /* the putter in his right hand: a hickory shaft, a leather grip, a brass blade on the ground */
        ln("M162.4 96 L184.6 211", INK, 4.8) + ln("M162.4 96 L184.6 211", "#C08A4E", 2.4) + ln("M162.4 96 L168 125", INK, 7) + ln("M162.4 96 L168 125", "#4A3A30", 4.6) + ln("M161 101.4 L165.6 100.4 M162.2 107.4 L166.8 106.4 M163.4 113.4 L168 112.4", "#8A6A52", 1) +
        pr("M181.6 208.4 L197.6 206.4 Q201 206.4 201 209.6 L201 213.6 Q201 216.6 197.6 216.6 L184 216.6 Q180.4 216.6 181.6 208.4 Z", GOLD[0], 2.4) + ln("M185 213.4 H197", GOLD[1], 1.4) + ln("M186 209.6 L196 208.6", "#FFFFFF", 1.2, .8) +
        '<circle cx="166.4" cy="120.4" r="4.2" fill="#FBF7EE" stroke="' + INK + '" stroke-width="2.6"/>',
      top: /* the tam: a band round his head, a wide soft crown slouching over it, seams out from the pom-pom, a check band */
        pr("M46 51 Q100 40 154 51 L155 62 Q100 51 45 62 Z", NAVY[0], 3.2) + ln("M56 53 v6 M68 50.6 v6 M80 48.8 v6 M92 47.8 v6 M108 47.8 v6 M120 48.8 v6 M132 50.6 v6 M144 53 v6", NAVY[1], 1.4) +
        pr("M33 37 C27 15 60 -2 104 -2 C150 -2 180 20 174 42 C170 55 144 57 104 52 C68 51 39 50 33 37 Z", RED[0], 3.6) +
        fl("M174 42 C170 55 144 57 104 52 C132 51 158 46 166 28 C173 31 175 37 174 42 Z", RED[1], .85) +
        ln("M105 14 L36 34 M105 14 L52 46 M105 14 L84 50.6 M105 14 L122 52.6 M105 14 L156 51 M105 14 L172 36 M105 14 L152 9 M105 14 L62 8", RED[1], 1.5, .9) +
        '<ellipse cx="104" cy="22" rx="43" ry="14.4" fill="none" stroke="' + GREEN.s + '" stroke-width="3"/><ellipse cx="104" cy="22" rx="43" ry="14.4" fill="none" stroke="' + GOLD[0] + '" stroke-width="1" stroke-dasharray="3 3"/>' +
        ln("M48 22 Q64 8 88 3.6", "#FFFFFF", 3, .45) +
        pr(lumps(105, 5, 10, 5, 9, 1), "#FFF7E6", 3) + ln("M100 2 q2 -2.6 5 -3 M104 9 q3 1 5.6 -.6 M98.6 7 q1 -2 3 -2.6", "#D9C9A6", 1.3),
      say: ["Plus-fours: four extra inches of trouser, and room for a long putt.", "Old-time golf dress. The tam keeps my crown warm.", "I read the green, then I sink it. Reading first works for exams, too."]
    }
  };

  return { k: "golf", homes: homes, scenes: scenes, yard: yard, outfits: outfits };
}
