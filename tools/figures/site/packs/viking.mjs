/* The Viking fjord collection of Timmy's place (tools/figures/site/sets.mjs COLLECTIONS lists its eight pieces; the shop's
   catalog has the same rows). One self-contained function: the build hands it the kit's tools (place.mjs, TOOLS) and
   pastes its source into the files that draw it, so it may use nothing from outside itself but T. Structure:
   packs/thanksgiving.mjs.

   - home:    longhouse, a long timber hall on a stone footing under a steep turf roof (grass, daisies, a shaggy eave),
              carved dragon-head beams crossed at each gable, round painted shields hung along the walls, a heavy plank
              door on iron straps with a lantern by it, a smoke hood on the ridge, a woodpile and a water barrel.
   - scene:   misty-fjord, tall dark cliffs dropping into still water, a waterfall down the left one, pines on their
              tops, mist low on the water, a far snow peak and a little striped sail; at night the northern lights.
   - yard:    rune-stone (Uncommon), forge (Rare), longship (Epic: seen from the side on a strip of water).
   - outfits: braided-beard (Common), horned-helmet (Uncommon), fur-cloak (Rare: a fur mantle and its brooch, a painted
              round shield and a winged helmet).
   Friendly storybook Vikings: nothing sharp, nothing pointed at anyone. The carvings are knots and shapes, never
   letters. Never sugar (Timmy is a tooth). No ids, gradients, filters, text, images or emoji: flat fills and ink outlines. */
export function pack(T){
  var K = T.K, P = T.P, D = T.D, f = T.f, F = T.F, O = T.O, L = T.L, FO = T.FO, G = T.G, circ = T.circ, ell = T.ell, box = T.box, cyl = T.cyl, INK = T.INK;
  var p = T.p, O2 = T.O2, O3 = T.O3, O4 = T.O4, onY = T.onY, onX = T.onX, rectUV = T.rectUV;
  function hex(c){ return [1, 3, 5].map(function(i){ return parseInt(c.substr(i, 2), 16); }); }
  function mix(a, b, t){ var x = hex(a), y = hex(b); return "#" + x.map(function(v, i){ return ("0" + Math.round(v + (y[i] - v) * t).toString(16)).slice(-2); }).join(""); }
  /* points round a circle in a wall's plane: on a wall turned left (y = Y, u along x) or turned right (x = X, u along y),
     v up; angles in degrees, 0 along u, 90 straight up */
  function ringY(Y, uc, vc, r, n, a0, a1){
    var out = []; n = n || 20; a0 = a0 == null ? 0 : a0; a1 = a1 == null ? 360 : a1;
    for (var i = 0; i <= n; i++){ var a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; out.push([uc + Math.cos(a) * r, Y, vc + Math.sin(a) * r]); }
    return out;
  }
  function ringX(X, uc, vc, r, n, a0, a1){ return ringY(0, uc, vc, r, n, a0, a1).map(function(q){ return [X, q[0], q[2]]; }); }
  function hull(pts){
    pts = pts.slice().sort(function(a, b){ return a[0] - b[0] || a[1] - b[1]; });
    var cr = function(o, a, b){ return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }, lo = [], hi = [], i;
    for (i = 0; i < pts.length; i++){ while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], pts[i]) <= 0) lo.pop(); lo.push(pts[i]); }
    for (i = pts.length - 1; i >= 0; i--){ while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], pts[i]) <= 0) hi.pop(); hi.push(pts[i]); }
    return lo.slice(0, -1).concat(hi.slice(0, -1));
  }
  /* a smooth line through points on the picture (closed: a smooth outline) */
  function curve(pts, closed){
    var n = pts.length, d = "M" + f(pts[0][0]) + " " + f(pts[0][1]);
    for (var i = 0; i < (closed ? n : n - 1); i++){
      var a = pts[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], b = pts[i % n], c = pts[(i + 1) % n], e = pts[closed ? (i + 2) % n : Math.min(n - 1, i + 2)];
      d += " C" + f(b[0] + (c[0] - a[0]) / 6) + " " + f(b[1] + (c[1] - a[1]) / 6) + " " + f(c[0] - (e[0] - b[0]) / 6) + " " + f(c[1] - (e[1] - b[1]) / 6) + " " + f(c[0]) + " " + f(c[1]);
    }
    return d + (closed ? " Z" : "");
  }
  /* a stroke in a color with an ink edge */
  function inked(d, w, c){ return L(d, w + 2.2) + L(d, w, c); }
  function raw(d, w, c, cap){ return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="' + (cap || "butt") + '"/>'; }
  var GOLD = ["#F2C94C", "#C9971C", "#FFF0B3"], IRON = ["#A9B6C2", "#7E8C9A", "#5D6976", "#D6DEE6"];
  var TIMBER = { c: "#C9925C", s: "#A87242" }, POST = ["#8A5A34", "#6B4326", "#B07A4A"], STONE = ["#D5D0C6", "#B5AFA3", "#958F84"];
  var RED = "#D9483B", CREAM = "#FFF3DC", BLUE = "#3F7FB5", GREENP = "#4E9A6B";
  /* a carved dragon head on the picture, at the end of a beam or a prow: (x, y) is where its neck starts, m = 1 looks
     right and -1 left, k its size (about 13 wide at 1). An open jaw, an eye, a little horn */
  function dragon(x, y, m, k, c, sw){
    var q = function(a, b){ return f(x + a * k * m) + " " + f(y + b * k); };
    var d = "M" + q(-1.9, .6) + " C" + q(-2.5, -3) + " " + q(-1.7, -6.5) + " " + q(.5, -8.2) + " L" + q(-.2, -11.6) + " L" + q(2.8, -9.3) +
      " C" + q(5.2, -10.2) + " " + q(8.2, -9.2) + " " + q(10.3, -6.7) + " Q" + q(11.4, -5.6) + " " + q(10.4, -4.5) + " L" + q(5.6, -4.5) + " L" + q(9.3, -2) +
      " Q" + q(6.4, -.5) + " " + q(3.8, -1.8) + " C" + q(2.7, -1.5) + " " + q(2.1, -.4) + " " + q(2.1, .6) + " Z";
    return FO(d, c[0], sw || 1.1) + L("M" + q(.2, -5.6) + " Q" + q(1.6, -3.6) + " " + q(1.2, -1), .7, c[1], .9) + circ(x + 5.4 * k * m, y - 7 * k, Math.max(.6, .85 * k), INK) +
      F("M" + q(6.6, -4.4) + " L" + q(7.5, -3.3) + " L" + q(8.3, -4.4) + " Z", "#FFFFFF");
  }
  /* a round shield hung on a wall (face "y" or "x", plane, its center u, v and radius): a wooden rim, a painted face in
     one of three patterns, an iron boss */
  function shieldOn(face, plane, u, v, r, c1, c2, kind){
    var ring = function(rr, a0, a1, n){ return face === "y" ? ringY(plane, u, v, rr, n || 18, a0, a1) : ringX(plane, u, v, rr, n || 18, a0, a1); };
    var mid = face === "y" ? [u, plane, v] : [plane, u, v], s = FO(D(ring(r)), POST[1], 1.2) + F(D(ring(r * .82)), c1);
    if (kind === 0) s += F(D([mid].concat(ring(r * .82, 0, 90, 6))), c2) + F(D([mid].concat(ring(r * .82, 180, 270, 6))), c2);
    else if (kind === 1) s += L(D(ring(r * .52)), 1.5, c2);
    else s += F(D([mid].concat(ring(r * .82, 90, 270, 10))), c2);
    var c = P.apply(null, mid);
    return s + L(D(ring(r * .82)), .7, INK, .6) + FO(D(ring(r * .26, 0, 360, 10)), IRON[3], .8) + circ(c[0] - .5, c[1] - .6, .6, "#FFFFFF");
  }

  /* ------------------------------------------------------------------ the home: a Viking longhouse ------------------- */
  var TURF = ["#93C45C", "#76AA48", "#5E9040", "#4A7A36"], SNOWR = ["#F7FBFF", "#E3EDF6", "#CCDCEA", "#B9CCDD"];
  var homes = {
    "longhouse": {
      note: "A long timber hall under a steep turf roof: dragon-head beams crossed at the gables, round shields along the walls, a heavy plank door and smoke from the roof",
      ups: ["flag", "paint"], upn: { flag: "A Timmy flag on the ridge", paint: "Shield paint" },
      door: [5.5, 8.5], brush: [7.6, 9.2], statue: [3.15, 9.6], spots: { door: [6.45, 10.3] }, h: 8.4,
      eaves: [[1.9, 8.9, 3.0], [9.3, 8.9, 3.0]], foot: [2.1, 4.3, 9.1, 8.4], base: [[2.1, 8.4], [9.1, 8.4], [9.1, 4.3]], block: [1.9, 4.0, 9.5, 8.6],
      draw: function(o){
        var u = o.up || {}, n = o.night, sn = o.snow, s = "", lights = "", i, w;
        var bp = o.paint && o.paint !== "cream" && T.BOLD[o.paint] ? T.BOLD[o.paint].c : RED;
        var x0 = 2.1, x1 = 9.1, y0 = 4.3, y1 = 8.4, ze = 3.0, zr = 5.85, ov = .5, og = .34;
        var ex0 = x0 - og, ex1 = x1 + og, ey0 = y0 - ov, ey1 = y1 + ov, ym = (y0 + y1) / 2, hf = ym - ey0, sl = (zr - ze) / hf;
        var zroof = function(y){ return zr - Math.abs(y - ym) * sl; };
        var rf = sn ? SNOWR : TURF;
        var wy = function(a, b, c, d){ return D(onY(y1, rectUV(a, b, c, d))); }, wx = function(a, b, c, d){ return D(onX(x1, rectUV(a, b, c, d))); };
        var lineY = function(list){ return D(onY(y1, list), true); }, lineX = function(list){ return D(onX(x1, list), true); };
        /* the carved beams crossed over a gable (in the plane x = X): each runs up its slope, past the peak, to a dragon head */
        var beams = function(X){
          /* the arm toward the back runs steep on the picture and the one toward the front shallow: unequal lengths in the
             model make the two heads sit level and as far from the crossing as each other */
          var ta = .34, tb = .62, a = [X, ym - ta, zr + ta * sl], b = [X, ym + tb, zr + tb * sl], pa = P.apply(null, a), pb = P.apply(null, b);
          return inked(D([[X, ym + .55, zr - .55 * sl], a], true), 1.9, POST[0]) + inked(D([[X, ym - .55, zr - .55 * sl], b], true), 1.9, POST[0]) +
            dragon(pa[0], pa[1] + 1, 1, .9, [POST[2], POST[1]]) + dragon(pb[0], pb[1] + 1, -1, .9, [POST[2], POST[1]]);
        };
        s += beams(ex0);
        /* the walls: upright planks on a stone footing; the gable end in shade */
        var zt = zroof(y1), gab = [[x1, y0, 0], [x1, y1, 0], [x1, y1, zt], [x1, ym, zr], [x1, y0, zt]];
        s += FO(wy(x0, x1, 0, zt), TIMBER.c) + FO(D(gab), TIMBER.s);
        s += F(D([[x1, y0, ze + .1], [x1, y1, ze + .1], [x1, y1, zt], [x1, ym, zr], [x1, y0, zt]]), mix(TIMBER.s, POST[1], .22));
        var pl = "", a;
        for (a = x0 + .35; a < x1 - .1; a += .35) pl += lineY([[a, .5], [a, ze]]);
        for (a = y0 + .35; a < y1 - .1; a += .35) pl += lineX([[a, .5], [a, zroof(a) - .1]]);
        s += L(pl, .7, INK, .24);
        /* the stone footing */
        s += F(wy(x0, x1, 0, .5), STONE[0]) + F(wx(y0, y1, 0, .5), STONE[1]);
        var jt = "";
        for (a = x0 + .5; a < x1 - .1; a += .62) jt += lineY([[a, 0], [a + .06, .26]]) + lineY([[a - .3, .26], [a - .26, .5]]);
        for (a = y0 + .5; a < y1 - .1; a += .62) jt += lineX([[a, 0], [a + .06, .26]]) + lineX([[a - .3, .26], [a - .26, .5]]);
        jt += lineY([[x0, .26], [x1, .26]]) + lineX([[y0, .26], [y1, .26]]);
        s += L(jt, .7, STONE[2], .9) + L(lineY([[x0, .5], [x1, .5]]) + lineX([[y0, .5], [y1, .5]]), 1, INK, .55);
        /* the gable: a tie beam, a little arched window high up, a gold tooth under the peak */
        s += inked(lineX([[y0, ze + .1], [y1, ze + .1]]), 1.5, POST[0]);
        s += FO(D(onX(x1, T.archUV(ym - .5, ym + .5, 3.42, 4.56))), POST[0], 1.2);
        w = T.win("x", x1, ym - .38, ym + .38, 3.54, 4.42, { night: n, arch: true }); s += w.s; lights += w.lights;
        var gt = P(x1, ym, 5.02); s += T.tinyTooth(gt[0], gt[1], .5, K.gold);
        /* shields along the gable wall */
        [[5.0, bp, CREAM, 0], [6.35, BLUE, GOLD[0], 1], [7.7, GOLD[0], bp, 2]].forEach(function(q){ s += shieldOn("x", x1 + .03, q[0], 1.7, .46, q[1], q[2], q[3]); });
        s += inked(D([[x1, y1, 0], [x1, y1, zt]], true), 1.8, POST[0]);
        /* the front wall: a small window each side of the door, and shields between */
        [[3.1, 3.9], [7.2, 7.98]].forEach(function(q){
          s += FO(wy(q[0] - .1, q[1] + .1, 1.28, 2.5), POST[0], 1.2);
          w = T.win("y", y1, q[0], q[1], 1.38, 2.4, { night: n }); s += w.s; lights += w.lights;
        });
        [[2.56, bp, CREAM, 2], [4.38, GREENP, CREAM, 1], [6.66, GOLD[0], BLUE, 0], [8.5, bp, CREAM, 0]].forEach(function(q){ s += shieldOn("y", y1 + .03, q[0], 1.86, .43, q[1], q[2], q[3]); });
        /* the door: heavy planks on two iron straps, a ring to pull, in a carved frame; a stone step */
        s += FO(wy(4.78, 6.22, 0, 2.84), POST[1], 1.4) + FO(wy(4.94, 6.06, 0, 2.66), "#9A6438", 1.3);
        var dp = ""; for (a = 5.22; a < 6.0; a += .28) dp += lineY([[a, .04], [a, 2.62]]);
        s += L(dp, .8, "#6B4326", .9);
        [.66, 2.0].forEach(function(z){ s += inked(lineY([[4.96, z], [5.82, z]]), 1.3, IRON[2]); var e = P(5.82, y1, z); s += circ(e[0], e[1], 1, IRON[2], .5); });
        var rg = P(5.84, y1, 1.32); s += circ(rg[0], rg[1], 1.7, "none", 0).replace('fill="none"', 'fill="none" stroke="' + INK + '" stroke-width="2.4"') + circ(rg[0], rg[1], 1.7, "none", 0).replace('fill="none"', 'fill="none" stroke="' + IRON[3] + '" stroke-width="1"');
        var lt = P(5.5, y1, 2.75); s += L("M" + f(lt[0] - 5) + " " + f(lt[1] + 2.6) + " q2.4 -2.4 4.8 0 q2.4 2.4 4.8 0", .9, GOLD[0]);
        s += box(4.8, y1, 0, 1.4, .42, .15, { top: STONE[0], left: STONE[1], right: STONE[2] }, { sw: 1.3, si: .9 });
        /* a lantern on a bracket by the door */
        var lb = P(6.52, y1 + .02, 2.5), lx = lb[0] - 2.6, ly = lb[1] + 3.2, lg = "M" + f(lx - 1.9) + " " + f(ly) + " h3.8 v5 h-3.8 z";
        s += L("M" + f(lb[0]) + " " + f(lb[1]) + " h-2.6 v3.2", 1.3) + FO(lg, n ? K.lit : "#FFE9B0", 1) + L("M" + f(lx - 2.5) + " " + f(ly) + " h5 M" + f(lx - 2.5) + " " + f(ly + 5) + " h5", 1.5, IRON[2]);
        if (n) lights += T.glowAt(lx, ly + 2.5, 12) + FO(lg, K.litHot, 1);
        /* the front corner posts */
        s += inked(D([[x0, y1, 0], [x0, y1, ze]], true), 1.6, POST[0]);
        /* a woodpile against the gable wall, and a water barrel at the front corner */
        s += FO(D([[9.14, 5.7, 0], [9.52, 5.7, 0], [9.52, 5.52, .7], [9.14, 5.52, .7]]), POST[2], 1.1) + FO(D([[9.14, 4.7, .7], [9.52, 4.7, .7], [9.52, 5.52, .7], [9.14, 5.52, .7]]), sn ? "#FFFFFF" : POST[0], 1.1);
        s += FO(D([[9.52, 4.52, 0], [9.52, 5.7, 0], [9.52, 5.52, .7], [9.52, 4.7, .7]]), POST[1], 1.1);
        [[4.76, .18], [5.11, .18], [5.46, .18], [4.94, .5], [5.29, .5]].forEach(function(q){ s += FO(D(ringX(9.53, q[0], q[1], .16, 10)), "#E8C79A", .8) + FO(D(ringX(9.53, q[0], q[1], .06, 6)), POST[0], .5); });
        s += cyl(8.72, 8.86, 0, .27, .72, .27, K.wood, K.woodShade, sn ? "#FFFFFF" : K.water, { sw: 1.3, si: .8 });
        [.2, .52].forEach(function(z){ var c = P(8.72, 8.86, z); s += L("M" + f(c[0] - T.RX(.27)) + " " + f(c[1]) + " A" + f(T.RX(.27)) + " " + f(T.RY(.27)) + " 0 0 0 " + f(c[0] + T.RX(.27)) + " " + f(c[1]), 1.2, IRON[2]); });
        /* the roof's end: the turf's edge over a carved barge board, down both slopes */
        var edge = function(ya, yb, za, zb, c){ return FO(D([[ex1, ya, za - .14], [ex1, yb, zb - .16], [ex1, yb, zb - .56], [ex1, ya, za - .5]]), c, 1.2); };
        s += edge(ey0, ym, ze, zr, POST[1]) + edge(ey1, ym, ze, zr, POST[0]);
        s += FO(D([[ex1, ey0, ze], [ex1, ym, zr], [ex1, ym, zr - .16], [ex1, ey0, ze - .14]]), rf[3], 1.1) + FO(D([[ex1, ey1, ze], [ex1, ym, zr], [ex1, ym, zr - .16], [ex1, ey1, ze - .14]]), rf[2], 1.1);
        /* the eave board under the turf, then the near slope: sod in courses, tufts and daisies, a shaggy eave */
        s += FO(D([[ex0, ey1, ze - .06], [ex1, ey1, ze - .06], [ex1, ey1, ze - .3], [ex0, ey1, ze - .3]]), POST[0], 1.1);
        var sp = function(ax, t){ return [ax, ey1 - hf * t, ze + (zr - ze) * t]; };
        s += FO(D([sp(ex0, 0), sp(ex1, 0), sp(ex1, 1), sp(ex0, 1)]), rf[0], 1.6);
        s += F(D([sp(ex0, 0), sp(ex1, 0), sp(ex1, .16), sp(ex0, .16)]), rf[1], .8);
        var cs = ""; [.36, .68].forEach(function(t){ cs += D([sp(ex0 + .1, t), sp(ex1 - .1, t)], true); });
        s += L(cs, .8, INK, .2);
        var R = T.rng(83), tf = "", fl = "";
        for (i = 0; i < 30; i++){
          var q = P.apply(null, sp(ex0 + .35 + R() * (ex1 - ex0 - .7), .08 + R() * .84));
          tf += "M" + f(q[0] - 1.6) + " " + f(q[1]) + " l.6 -2.6 M" + f(q[0]) + " " + f(q[1]) + " v-3.2 M" + f(q[0] + 1.6) + " " + f(q[1]) + " l-.6 -2.6 ";
          if (i % 5 === 2) fl += circ(q[0] + 4, q[1] - 2, 1.5, i % 2 ? "#FFFFFF" : "#FFE27A", .6) + circ(q[0] + 4, q[1] - 2, .5, i % 2 ? "#FFE27A" : "#F28C28");
        }
        s += L(tf, 1, sn ? "#B9CCDD" : rf[2], .9) + (sn ? "" : fl);
        if (!sn) s += T.HI(D([sp(ex0 + .7, .12), sp(ex0 + 1.5, .8)], true), 1.6);
        var fr = [sp(ex0, .03)], N = 26;
        for (i = 0; i <= N; i++) fr.push([ex0 + (ex1 - ex0) * i / N, ey1, ze - (i % 2 ? .3 : .08)]);
        fr.push(sp(ex1, .03));
        s += FO(D(fr), sn ? "#FFFFFF" : rf[1], 1.1);
        /* the ridge pole, and the beams crossed at the near gable */
        var rc = D([[ex0 - .05, ym, zr], [ex1 + .05, ym, zr]], true);
        s += L(rc, 3.6) + L(rc, 1.6, sn ? "#FFFFFF" : POST[2]);
        s += beams(ex1);
        /* the smoke hood on the ridge */
        s += box(6.4, ym - .34, zr - .3, .7, .62, .62, { top: "#3B2E3A", left: POST[2], right: POST[0] }, { sw: 1.4, si: .9 });
        s += FO(D([[6.3, ym + .36, zr + .3], [7.2, ym + .36, zr + .3], [7.2, ym - .02, zr + .72], [6.3, ym - .02, zr + .72]]), sn ? "#FFFFFF" : rf[1], 1.2) + FO(D([[7.2, ym - .42, zr + .3], [7.2, ym + .36, zr + .3], [7.2, ym - .02, zr + .72]]), POST[1], 1.1);
        var ct = P(6.75, ym, zr + .74); s += T.smoke(ct[0] + 2, ct[1] - 5);
        if (u.flag) s += T.flagOn(3.5, ym, zr - .05, 2.2);
        if (n) lights += T.firefly(132, 152, .4) + T.firefly(290, 140, 1.6);
        return { body: s, lights: lights };
      }
    }
  };

  /* ------------------------------------------------------------------ the scene: misty fjord ------------------------- */
  /* drawn on the picture as it stands (farLift 0): the water's far edge at y 58, the cliffs' feet behind the hill */
  function peak(cx, py, w, base, c){
    var top = " L" + f(cx - w * .12) + " " + f(py + 4) + " Q" + f(cx) + " " + f(py - 2) + " " + f(cx + w * .12) + " " + f(py + 4);
    var s = FO("M" + f(cx - w) + " " + f(base) + top + " L" + f(cx + w) + " " + f(base) + " Z", c[0], 1.2);
    s += F("M" + f(cx + 1) + " " + f(py) + " L" + f(cx + w * .12) + " " + f(py + 4) + " L" + f(cx + w) + " " + f(base) + " L" + f(cx + w * .3) + " " + f(base) + " Q" + f(cx + w * .12) + " " + f(py + (base - py) * .5) + " " + f(cx + 1) + " " + f(py) + " Z", c[1], .9);
    var h = .46, lx = cx - w * (.12 + .88 * h), rx = cx + w * (.12 + .88 * h), ly = py + 4 + (base - py - 4) * h, d = "M" + f(lx) + " " + f(ly) + top + " L" + f(rx) + " " + f(ly);
    for (var j = 1; j < 6; j++) d += " L" + f(rx + (lx - rx) * j / 6) + " " + f(ly + (j % 2 ? 3.6 : -1.6));
    return s + FO(d + " Z", c[2], 1);
  }
  function heather(x, y, c, k){
    var s = L("M" + f(x) + " " + f(y) + " q-.6 " + f(-4 * k) + " -2.2 " + f(-6.4 * k) + " M" + f(x) + " " + f(y) + " q.8 " + f(-4 * k) + " 2 " + f(-7 * k), 1, "#5E8A4A");
    [[-1.4, -4], [-2.2, -6.2], [1.2, -4.6], [2, -6.8], [.2, -2.8]].forEach(function(q){ s += circ(x + q[0] * k, y + q[1] * k, 1.05 * k, c); });
    return s;
  }
  var scenes = {
    "misty-fjord": T.hillScene({
      note: "Tall dark cliffs dropping into still water, a waterfall, mist low on the fjord, a far snow peak and a little sail; northern lights at night",
      path: "stones", treeKind: "pine", lamp: "lantern", grade: ["#BFE9E4", .06], farLift: 0,
      ground: function(o){ return o.snow ? ["#F7FBFF", "#E8F0F8", "#D6E4F1", "#BCD2E6"] : o.night ? ["#467F6C", "#3D7362", "#346657", "#285247"] : ["#A2D29C", "#92C68E", "#7DB67F", "#5E9A6A"]; },
      sky: function(o){
        if (o.night){
          /* the northern lights: two curtains, each a bright wavy hem with its glow fading up from it */
          var hem = function(a){ return 31 - 12 * Math.sin((a - 60) / 34) - (a - 60) * .05; }, top = function(a){ return hem(a) - 12 - 8 * Math.abs(Math.sin(a / 23)); }, au = "";
          var sheet = function(x0, x1, dy, k){ return T.D2(T.trace(function(v){ return hem(v) + dy; }, x0, x1, 6).concat(T.trace(function(v){ return dy + hem(v) + (top(v) - hem(v)) * k; }, x0, x1, 6).reverse())); };
          [1, .62, .3].forEach(function(k){ au += F(sheet(62, 280, 0, k), "#6FF0C0", .15); });
          au += L(T.D2(T.trace(hem, 62, 280, 6), true), 2.4, "#A6FBD6", .7);
          [.6, .3].forEach(function(k){ au += F(sheet(150, 290, 17, k), "#8FE8FF", .14); });
          au += L(T.D2(T.trace(function(v){ return hem(v) + 17; }, 150, 290, 6), true), 1.8, "#A9EEFF", .5);
          return T.bands(["#141C44", "#192452", "#1F2E60", "#25396C", "#2C4476", "#34507E"], 0, 150) + '<g class="tp-twinkle" style="animation-duration:7s">' + au + "</g>" + T.moon(302, 26) + T.starField(63, 24, 96);
        }
        return T.bands(["#A6D6E0", "#B6DFE5", "#C6E8E9", "#D6EFEC", "#E3F4EE", "#EEF8F1"], 0, 150) + T.sun(300, 23) + T.cloud(148, 20, .7) + T.cloud(240, 10, .5);
      },
      far: function(o){
        var n = o.night, sn = o.snow, s = "", HZ = 58;
        var pk = sn ? ["#E4ECF4", "#CEDBE8", "#FFFFFF"] : n ? ["#3C4C78", "#32416A", "#C6D0EA"] : ["#B4C9D8", "#9AB3C6", "#FFFFFF"];
        var wat = n ? ["#24506A", "#1C4058", "#3D6E88"] : sn ? ["#C6E0EA", "#AFD0DE", "#E6F4F8"] : ["#98CFD2", "#7BBABF", "#C4E7E6"];
        var mid = sn ? ["#D9E6EC", "#C2D3DE"] : n ? ["#35586C", "#2B4A5E"] : ["#9CBDC2", "#84A9B0"];
        var cl = sn ? ["#8AA2AC", "#70899A", "#5A7384"] : n ? ["#2B4656", "#213947", "#182C38"] : ["#5F8388", "#496B72", "#39575E"];
        var lit = mix(cl[0], "#FFFFFF", n ? .08 : .16), cap = sn ? "#FFFFFF" : n ? "#3F7566" : "#8DC48A";
        var pc = n ? ["#1F4038", "#17332C"] : sn ? ["#8FBBAA", "#76A594"] : ["#3F7F62", "#2F6A50"];
        /* the far snow peaks */
        s += peak(264, 32, 30, HZ + 2, pk) + peak(212, 14, 46, HZ + 2, pk);
        /* the still water */
        s += F("M0 " + HZ + " H400 V300 H0 Z", wat[0]) + F("M0 " + HZ + " H400 V" + (HZ + 4) + " H0 Z", wat[2], .8) + L("M0 " + HZ + " H400", 1.1, INK, .45);
        /* the far headlands, one behind the other, and what they throw on the water */
        var hl = "M118 62 L130 46 Q140 38 152 42 L166 39 Q178 43 184 52 L198 62 Z", hr = "M232 62 L244 50 Q254 44 266 46 L282 41 L302 44 V62 Z";
        s += F("M118 62 H198 Q172 71 150 68 Q130 70 118 62 Z", wat[1], .75) + F("M232 62 H302 Q276 70 256 67 Q240 68 232 62 Z", wat[1], .75);
        s += FO(hl, mid[0], 1.2) + F("M166 39 Q178 43 184 52 L198 62 H176 Q174 48 166 39 Z", mid[1]) + FO(hr, mid[0], 1.2) + F("M282 41 L302 44 V62 H290 Q290 50 282 41 Z", mid[1]);
        [[134, 44, 7], [142, 41, 9], [158, 41, 7], [250, 48, 7], [262, 46, 8], [276, 44, 7]].forEach(function(q){ s += T.pine(q[0], q[1], q[2], [mix(pc[0], mid[0], .45), mix(pc[1], mid[0], .45)], false).replace(/stroke-width="1.6"/g, 'stroke-width=".8"'); });
        /* the little sail, far off */
        s += '<g opacity="' + (n ? ".8" : "1") + '">' + L("M239 70.6 h22", 1, "#FFFFFF", .7) + FO("M243 68.6 q7 3.6 14 0 l1 -2 q-8 2.2 -16 0 z", POST[0], .8) + L("M250 67 v-9.6", 1) +
          FO("M245.4 57.8 h9.2 q1.3 3.6 0 6.8 h-9.2 q-1.3 -3.4 0 -6.8 z", CREAM, .8) + raw("M248.3 58.2 v6 M251.7 58.2 v6", 1.3, RED) + "</g>";
        /* mist lying along the far shore */
        s += G("tp-cloud", F("M112 63 q16 -5 34 -1 q22 -6 46 0 q26 -5 50 1 q22 -4 40 0 q14 -3 26 1 v5 q-100 5 -196 0 Z", "#FFFFFF", n ? .3 : .6));
        /* the cliff on the left: its top in grass, its face to the fjord in shade, the waterfall down it */
        var lc = "M-10 300 V30 L18 26 L44 29 L60 22 L82 24 L95 29 L101 42 L98 54 L106 66 L109 80 L118 88 L128 93 V300 Z";
        s += FO(lc, cl[0], 1.5) + F("M95 29 L101 42 L98 54 L106 66 L109 80 L118 88 L128 93 V300 H92 L90 84 L84 62 L88 44 Z", cl[1]);
        s += L("M30 46 q14 -3 30 1 q10 2 22 -1 M24 66 q18 -4 38 2 q10 2 18 0 M34 88 q16 -3 30 2 M40 110 q14 -2 26 2", 1, cl[2], .7);
        s += FO("M-10 30 L18 26 L44 29 L60 22 L82 24 L95 29 L97 34 L82 30 L62 28 L44 35 L18 32 L-10 36 Z", cap, 1.2);
        var fall = "M90 27 L96 29 Q102 43 100 55 Q108 68 111 82 L117 93 L107 93 Q104 76 96 58 Q98 42 90 27 Z";
        s += FO(fall, "#FFFFFF", 1) + G("tp-twinkle", L("M94 32 Q99 44 98 56 M101 62 Q106 74 108 88 M104 70 Q108 80 111 90", 1, n ? "#9CC3D8" : "#8FCBE0", .9));
        [[50, 27, 15], [66, 23, 20], [79, 25, 14], [30, 27, 13]].forEach(function(q){ s += T.pine(q[0], q[1], q[2], pc); });
        /* the nearer shoulder of the left cliff */
        s += FO("M-10 300 V66 L30 62 L52 66 L64 76 L70 94 L80 114 L92 142 V300 Z", cl[1], 1.4) + F("M52 66 L64 76 L70 94 L80 114 L92 142 V300 H70 L66 110 L58 84 Z", cl[2]) +
          FO("M-10 66 L30 62 L52 66 L56 71 L30 68 L-10 72 Z", cap, 1.1) + T.pine(40, 65, 17, pc) + L("M4 92 q14 -3 28 1 q8 2 16 0 M2 118 q16 -3 32 2", 1, cl[2], .6);
        /* the cliff on the right: its face to the fjord takes the light */
        var rcl = "M410 300 V54 L374 51 L350 55 L328 52 L308 58 L293 56 L287 65 L291 75 L282 83 L280 92 L270 99 V300 Z";
        s += FO(rcl, cl[0], 1.5) + F("M308 58 L293 56 L287 65 L291 75 L282 83 L280 92 L270 99 V300 H300 L302 96 L306 76 Z", lit);
        s += L("M312 74 q16 -3 34 1 M306 94 q18 -3 36 2 M318 114 q12 -2 22 1", 1, cl[2], .7);
        s += FO("M410 54 L374 51 L350 55 L328 52 L308 58 L293 56 L291 61 L308 63 L328 58 L350 61 L374 57 L410 60 Z", cap, 1.2);
        [[304, 57, 11], [322, 54, 14], [338, 54, 12], [354, 55, 16]].forEach(function(q){ s += T.pine(q[0], q[1], q[2], pc); });
        s += FO("M410 300 V84 L372 80 L352 86 L342 98 L336 118 L324 146 V300 Z", cl[1], 1.4) + F("M352 86 L342 98 L336 118 L324 146 V300 H346 L350 140 L356 112 Z", lit, .55) + L("M362 106 q14 -3 30 1 M356 128 q16 -3 34 2", 1, cl[2], .6) + FO("M410 84 L372 80 L352 86 L349 91 L372 86 L410 90 Z", cap, 1.1) + T.pine(366, 82, 16, pc) + T.pine(388, 82, 12, pc);
        /* mist at the cliffs' feet, where the fall lands, and the water's quiet lines */
        s += G("tp-wave", L("M190 72 h12 M214 78 h16 M176 80 h8 M262 78 h10 M146 76 h10", 1.1, "#FFFFFF", .6));
        s += G("tp-cloud", F("M98 88 q10 -8 24 -3 q14 -5 28 2 q8 3 4 7 q-30 4 -56 0 q-4 -3 0 -6 Z", "#FFFFFF", n ? .4 : .8) + F("M232 86 q14 -7 30 -2 q12 -4 22 3 q4 4 -2 6 q-28 3 -48 -1 q-6 -3 -2 -6 Z", "#FFFFFF", n ? .35 : .7));
        return s;
      },
      flat: function(o, on){
        if (o.snow) return T.scatter(211, 10, on, function(sx, sy){ return ell(sx, sy, 3, 1.2, "#DCEAF6", 0); }).join("");
        var g = o.night ? "#346657" : "#5E9A6A", hc = o.night ? ["#8A7AB0", "#A583B0"] : ["#B77BD6", "#E08AC0"];
        return T.scatter(211, 26, on, function(sx, sy){ return T.tuft(sx, sy, g, .8); }).join("") +
          T.scatter(212, 14, on, function(sx, sy, i){ return heather(sx, sy, hc[i % 2], .8); }).join("") +
          T.scatter(214, 10, on, function(sx, sy, i){ return ell(sx, sy, 2.3, 1.4, o.night ? "#8E98A3" : ["#D0CBC0", "#BDB7AB"][i % 2], .7); }).join("");
      },
      props: function(o, on){
        var pc = o.night ? ["#2C5A4C", "#22493E"] : ["#42876A", "#316F55"], hc = o.night ? ["#8A7AB0", "#A583B0"] : ["#B77BD6", "#E08AC0"];
        var st = o.night ? ["#8E98A3", "#6E7882"] : o.snow ? ["#EEF2F6", "#D3DFEB"] : ["#C9C4BA", "#A6A096"], moss = o.snow ? "#FFFFFF" : o.night ? "#3F7566" : "#7DB67F";
        return T.scatter(213, 9, on, function(sx, sy, i, R, x, y){
          var s, k = i % 4;
          if (k === 0) s = ell(sx, sy + 1, 9, 2.6, "#000", 0, .12) + T.pine(sx, sy + 1, 30 + R() * 10, pc, o.snow);
          else if (k === 1) s = FO(T.lumps(sx, sy - 5, 8.4, 60 + i, 7, .72), st[0], 1.4) + F(T.lumps(sx + 2.6, sy - 3.6, 5.4, 64 + i, 6, .7), st[1], .8) + F(T.lumps(sx - 1.6, sy - 9.4, 5, 68 + i, 6, .42), moss) + FO(T.lumps(sx + 9.4, sy - 2, 4, 72 + i, 6, .7), st[0], 1.1);
          else if (k === 2) s = ell(sx, sy + 1, 14, 3, "#000", 0, .12) + T.pine(sx - 5, sy, 25, pc, o.snow) + T.pine(sx + 6, sy + 2, 19, pc, o.snow);
          /* a cairn: flat stones stacked to mark the way */
          else if (i === 3) s = ell(sx, sy + .6, 8, 2.4, "#000", 0, .12) + ell(sx, sy - 2, 6.4, 3, st[0], 1.2) + ell(sx + .6, sy - 6, 5, 2.5, st[1], 1.1) + ell(sx - .4, sy - 9.6, 3.8, 2.1, st[0], 1.1) + ell(sx + .4, sy - 12.6, 2.4, 1.5, st[1], 1) + (o.snow ? ell(sx + .4, sy - 13.6, 2, .9, "#FFFFFF", 0) : "");
          else s = o.snow ? T.pine(sx, sy + 1, 20, pc, true) : heather(sx - 4, sy, hc[0], 1.3) + heather(sx + 1, sy + 1, hc[1], 1.5) + heather(sx + 6, sy, hc[0], 1.2) + T.tuft(sx, sy + 1, o.night ? "#346657" : "#5E9A6A", 1.1);
          return { x: x, y: y, s: s };
        });
      }
    })
  };

  /* ------------------------------------------------------------------ the yard -------------------------------------- */
  /* the rune stone's carvings, on the picture round the middle of its foot: the serpent band (its body arched round the
     stone's edge, its head and its tail curled in at the foot) and what is carved inside it. c: [band, its line, marks] */
  function carving(x, y, c){
    var band = [[-8.4, -3.4], [-9.6, -12], [-9.2, -21], [-7.4, -29], [-4.4, -34.6], [-1, -37], [2.4, -34.6], [4.6, -30], [7.6, -25], [9.2, -18], [9.8, -10], [8.8, -3.4]].map(function(q){ return [x + q[0], y + q[1]]; });
    var d = curve(band) + " Q" + f(x + 8.4) + " " + f(y - .4) + " " + f(x + 5.6) + " " + f(y - 1.6), tail = "M" + f(x - 8.4) + " " + f(y - 3.4) + " Q" + f(x - 8) + " " + f(y - .2) + " " + f(x - 5) + " " + f(y - 1) + " Q" + f(x - 3.2) + " " + f(y - 2.6) + " " + f(x - 4.8) + " " + f(y - 4);
    var s = raw(d + " " + tail, 4, c[1], "round") + raw(d + " " + tail, 2.5, c[0], "round") + '<path d="' + d + '" fill="none" stroke="' + c[1] + '" stroke-width=".9" stroke-dasharray=".2 2.8" stroke-linecap="round"/>';
    /* its head, looking in */
    s += '<ellipse cx="' + f(x + 4.2) + '" cy="' + f(y - 2) + '" rx="2.6" ry="1.8" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width=".8"/>' + circ(x + 3.8, y - 2.5, .5, c[1]) + L("M" + f(x + 1.7) + " " + f(y - 1.8) + " l-1.6 -.6 M" + f(x + 1.7) + " " + f(y - 1.8) + " l-1.6 .7", .6, c[1]);
    /* inside the band: a sun wheel, a knot of four loops, a wave and a row of dots: shapes, never letters */
    var sx = x - .6, sy = y - 27.4, rays = "";
    for (var i = 0; i < 8; i++){ var a = i * Math.PI / 4; rays += "M" + f(sx + Math.cos(a) * 2.6) + " " + f(sy + Math.sin(a) * 2.6) + " L" + f(sx + Math.cos(a) * 4.2) + " " + f(sy + Math.sin(a) * 4.2) + " "; }
    s += L(rays, .9, c[1]) + circ(sx, sy, 2.2, c[2], 0).replace("/>", ' stroke="' + c[1] + '" stroke-width=".9"/>') + circ(sx, sy, .7, c[1]);
    var kx = x + .2, ky = y - 17;
    s += L("M" + f(kx) + " " + f(ky) + " c-5.6 -5.6 -5.6 5.6 0 0 c5.6 5.6 5.6 -5.6 0 0 c-5.6 5.6 5.6 5.6 0 0 c5.6 -5.6 -5.6 -5.6 0 0", 2.2, c[1]) + L("M" + f(kx) + " " + f(ky) + " c-5.6 -5.6 -5.6 5.6 0 0 c5.6 5.6 5.6 -5.6 0 0 c-5.6 5.6 5.6 5.6 0 0 c5.6 -5.6 -5.6 -5.6 0 0", 1, c[0]);
    s += L("M" + f(x - 4.6) + " " + f(y - 9.4) + " q1.6 -2 3.2 0 q1.6 2 3.2 0 q1.6 -2 3.2 0", .9, c[1]) + circ(x - 3, y - 6.4, .6, c[1]) + circ(x + .2, y - 6.4, .6, c[1]) + circ(x + 3.4, y - 6.4, .6, c[1]);
    return s;
  }
  var SHAPE = [[-10.4, 0], [-12.6, -8], [-12.8, -18], [-11.6, -27], [-9.6, -35], [-5.6, -41], [-1.4, -43.6], [3, -41.6], [6.4, -36], [8.4, -32.6], [11, -29], [12.4, -20], [13.2, -9], [11.6, 0], [0, 1.6]];
  /* the forge's bellows: two boards hinged at the nozzle, pleated leather between, a handle; it squeezes while the egg plays */
  function bellows(){
    var cx = 2.74, cy = 1.24, r = .52, tip = [1.9, cy], zb = .55, zt = function(u){ return .8 + (u - 1.9) * .52; }, out = [], i, s = "";
    for (i = 0; i <= 16; i++){ var a = (-118 + 236 * i / 16) * Math.PI / 180; out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
    out.push(tip);
    var topP = out.map(function(q){ return [q[0], q[1], zt(q[0])]; }), botP = out.map(function(q){ return [q[0], q[1], zb]; });
    /* the leather between the boards, pleated; the lower board's edge; the upper board with its seam */
    s += inked(D([[cx + r - .06, cy, zb + .03], [cx + r + .3, cy, zb + .03]], true), 1.6, K.wood);
    s += FO(T.D2(hull(topP.concat(botP).map(function(q){ return P(q[0], q[1], q[2]); }))), "#9C4A34", 1.3);
    var front = out.slice(5, 17).concat([tip]);
    [.25, .5, .75].forEach(function(t){ s += L(D(front.map(function(q){ return [q[0], q[1], zb + (zt(q[0]) - zb) * t]; }), true), 1, "#6B2E22"); });
    s += L(D(front.map(function(q){ return [q[0], q[1], zb + .03]; }), true), 1.8, K.wood);
    s += FO(D(topP), K.woodLight, 1.3) + L(D([[tip[0] + .24, cy, zt(tip[0] + .24)], [cx + r - .14, cy, zt(cx + r - .14)]], true), .8, K.wood, .9);
    [[cx - .1, cy - .3], [cx - .1, cy + .3]].forEach(function(q){ var c = P(q[0], q[1], zt(q[0])); s += circ(c[0], c[1], .7, IRON[2]); });
    s += inked(D([[cx + r - .04, cy, zt(cx + r) - .01], [cx + r + .3, cy, zt(cx + r + .3)]], true), 1.6, K.wood);
    s += inked(D([[tip[0] + .06, cy, .7], [tip[0] - .16, cy, .74]], true), 1.8, IRON[2]);
    return '<g class="tp-bel" style="transform-box:fill-box;transform-origin:0% 100%">' + s + "</g>";
  }
  function coalsAt(){ return P(1.05, 1.38, 1.0); }
  /* the longship's oars: each swings from its port while the egg plays */
  function oar(x, y){
    var d = "M" + f(x) + " " + f(y) + " L" + f(x - 6.6) + " " + f(y + 10.4), b = "M" + f(x - 4.5) + " " + f(y + 7.1) + " L" + f(x - 6.9) + " " + f(y + 10.9);
    return '<g class="tp-oar" style="transform-box:fill-box;transform-origin:100% 0%">' + L(d, 2.3) + L(d, .9, K.woodLight) + L(b, 3.3) + L(b, 1.7, K.woodLight) + "</g>";
  }
  var yard = {
    "rune-stone": {
      note: "A tall standing stone carved with a red serpent band, a sun wheel and a knot, moss at its foot", spot: [3.3, 3.4],
      egg: { n: "The rune stone", does: "its carvings glow", say: "It says: brush twice a day. Probably. I only read knots." }, anim: "tp-pop 2.8s",
      draw: function(o){
        var n = o.night, sn = o.snow, g = P(1.8, 1.9, 0), x = g[0], y = g[1], s = ell(x + 3, y + 1, 22, 7.4, "#1B2A3A", 0, .1);
        var st = n ? ["#B4B8C2", "#8B909C", "#6E7480"] : ["#D8D5CF", "#ADA9A2", "#8C8880"], front = SHAPE.map(function(q){ return [x + q[0], y + q[1]]; }), back = front.map(function(q){ return [q[0] + 4.4, q[1] - 2.6]; });
        s += FO(T.D2(hull(front.concat(back))), st[1], 1.5) + FO(curve(front, true), st[0], 1.5);
        /* weathering: a crack, a few pits, a paler top edge */
        s += L("M" + f(x - 10) + " " + f(y - 30) + " q2 -6.4 6 -9.6", 1.6, "#FFFFFF", .5) + L("M" + f(x + 8.6) + " " + f(y - 32.4) + " l-2.4 2 .4 2.6 M" + f(x + 11.6) + " " + f(y - 12) + " l-1.8 1.6", .8, st[2], .8);
        s += carving(x, y - 2.2, ["#C2553F", st[2], st[0]]);
        /* moss and little stones at its foot, a sprig of heather */
        var moss = sn ? ["#FFFFFF", "#DCEAF6"] : n ? ["#4A8466", "#3A6E56"] : ["#7DB86A", "#5E9A52"];
        s += FO(T.lumps(x - 9.4, y + .6, 6, 31, 7, .5), moss[0], 1.1) + FO(T.lumps(x + 10, y + .2, 5, 35, 7, .5), moss[0], 1.1) + F(T.lumps(x + .6, y + 2, 5.4, 39, 7, .4), moss[1]);
        s += ell(x - 17, y + 2.4, 3.4, 2, st[1], 1) + ell(x + 18.4, y + 3, 2.6, 1.6, st[0], .9) + ell(x + 15, y + 4.6, 1.8, 1.1, st[1], .8);
        if (!sn) s += heather(x - 15.6, y + .4, "#B77BD6", 1) + heather(x + 14, y + 1, "#E08AC0", .9) + F(T.lumps(x + 8.4, y - 33.6, 3.2, 43, 6, .5), moss[0], .9) + F(T.lumps(x - 11.4, y - 14, 2.4, 47, 6, .8), moss[0], .9);
        else s += FO(T.lumps(x - 1, y - 43, 6.4, 45, 7, .34), "#FFFFFF", 1);
        return s;
      },
      bits: function(){
        var g = P(1.8, 1.9, 0), x = g[0], y = g[1];
        return ell(x, y - 21, 17, 25, "#8FF0E0", 0, .26) + carving(x, y - 2.2, ["#B9FFF0", "#3FBFB0", "#E6FFFA"]) + T.dmStar(x - 17, y - 34, 3.4, "#FFFFFF", "") + T.dmStar(x + 18, y - 24, 2.8, "#B9FFF0", "") + T.dmStar(x + 11, y - 47, 2.4, "#FFFFFF", "");
      }
    },
    "forge": {
      note: "A stone forge with glowing coals and its bellows, an anvil on a stump with a hammer on it, a quench bucket", spot: [3.35, 3.45],
      egg: { n: "The forge", does: "the bellows puff, the coals flare and sparks fly", say: "Clang, clang! Forging a crown. A gold one, for a molar." }, anim: "tp-sparks 2s ease-out",
      move: { ".tp-bel": "tp-boing .6s ease 3" },
      draw: function(o){
        var n = o.night, sn = o.snow, s = ell.apply(null, P(1.9, 1.95, 0).concat([31, 11, "#1B2A3A", 0, .1])), i;
        var SC = { top: STONE[0], left: STONE[0], right: STONE[1] }, wood = { top: K.woodLight, left: K.wood, right: K.woodShade };
        /* the back wall and its chimney, then the hearth in front of it */
        var hx1 = 1.8, hy1 = 1.9;
        s += box(.3, .46, 0, hx1 - .3, .36, 2.0, SC) + box(.72, .46, 2.0, .66, .36, .62, { top: "#3B2E3A", left: STONE[0], right: STONE[1] }, { sw: 1.5, si: .9 });
        var ch = P(1.05, .64, 2.62); s += T.smoke(ch[0], ch[1] - 5);
        if (sn) s += ell.apply(null, P(.48, .64, 2.02).concat([3.4, 1.3, "#FFFFFF", 0])) + ell.apply(null, P(1.6, .64, 2.02).concat([3.4, 1.3, "#FFFFFF", 0]));
        s += box(.3, .82, 0, hx1 - .3, hy1 - .82, 1.0, SC);
        var jt = "";
        [[1.1, .34], [1.55, .34], [.8, .68], [1.35, .68], [1.15, 1.02]].forEach(function(q){ jt += D([[q[0], hy1, q[1] - .34], [q[0], hy1, q[1]]], true); });
        jt += D([[.3, hy1, .34], [hx1, hy1, .34]], true) + D([[.3, hy1, .68], [hx1, hy1, .68]], true) + D([[hx1, .82, .34], [hx1, hy1, .34]], true) + D([[hx1, .82, .68], [hx1, hy1, .68]], true) + D([[hx1, 1.4, 0], [hx1, 1.4, .34]], true) + D([[hx1, 1.1, .34], [hx1, 1.1, .68]], true) + D([[hx1, 1.6, .68], [hx1, 1.6, 1.0]], true);
        [[.7, 1.2], [1.3, 1.62], [.6, 1.84]].forEach(function(q){ jt += D([[.3, .82, q[1]], [hx1, .82, q[1]]], true) + D([[q[0], .82, q[1] - .3], [q[0], .82, q[1]]], true); });
        s += L(jt, .8, STONE[2], .9);
        /* the fire pit: dark ash, a heap of coals, a flame or two */
        s += FO(D([[.5, 1.0, 1.0], [hx1 - .2, 1.0, 1.0], [hx1 - .2, hy1 - .16, 1.0], [.5, hy1 - .16, 1.0]]), "#4A3C44", 1.1);
        var c = coalsAt(), cx = c[0], cy = c[1];
        s += FO(T.lumps(cx, cy - .6, 7.4, 21, 8, .5), "#3B2E3A", 1) + circ(cx - 3.6, cy - .8, 2, "#E5484D", .6) + circ(cx + .4, cy - 2, 2.4, "#F28C28", .6) + circ(cx + 4, cy - .6, 1.9, "#E5484D", .6) + circ(cx - .8, cy + .6, 1.6, "#FFD23F", .5) + circ(cx + 2.4, cy + 1, 1.3, "#F28C28", .5);
        s += G("tp-twinkle", FO("M" + f(cx - 2.4) + " " + f(cy - 2.4) + " q-1.8 -3.4 1 -6.4 q.4 2 1.8 2.6 q.2 -2.6 2 -4 q2.6 3.8 .6 7.8 z", "#FFB23F", .8) + F("M" + f(cx - .4) + " " + f(cy - 2.6) + " q-.8 -2 .8 -3.6 q1.4 1.8 .2 3.6 z", "#FFE27A"));
        /* the bellows on its stand, blowing into the hearth's side */
        s += box(2.28, 1.0, 0, .16, .48, .55, wood, { sw: 1.1, si: .7 }) + box(2.9, 1.0, 0, .16, .48, .55, wood, { sw: 1.1, si: .7 }) + bellows();
        /* the quench bucket at the hearth's front corner: water, two iron hoops, a rope handle */
        s += cyl(.8, 2.86, 0, .3, .62, .37, K.wood, K.woodShade, sn ? "#EAF6FA" : K.water, { sw: 1.4, si: .9 });
        [.16, .44].forEach(function(z, k){ var b = P(.8, 2.86, z), r = .31 + k * .035; s += L("M" + f(b[0] - T.RX(r)) + " " + f(b[1]) + " A" + f(T.RX(r)) + " " + f(T.RY(r)) + " 0 0 0 " + f(b[0] + T.RX(r)) + " " + f(b[1]), 1.2, IRON[2]); });
        var bt = P(.8, 2.86, .62); s += L("M" + f(bt[0] - 4.4) + " " + f(bt[1]) + " Q" + f(bt[0]) + " " + f(bt[1] - 8.4) + " " + f(bt[0] + 4.4) + " " + f(bt[1]), 1.1) + (sn ? "" : L("M" + f(bt[0] - 1.8) + " " + f(bt[1] + .2) + " h3", .9, "#FFFFFF", .8));
        /* the anvil on its stump, out in front and clear of the hearth: the horn to the right */
        var av = "";
        av += cyl(2.5, 2.72, 0, .5, .56, .46, K.wood, K.woodShade, "#E8C79A", { sw: 1.4, si: .9 });
        var st = P(2.5, 2.72, .56); av += ell(st[0], st[1], T.RX(.26), T.RY(.26), "none", 0).replace('fill="none"', 'fill="none" stroke="' + K.wood + '" stroke-width=".8"');
        var az = .56, ya = 2.5, yb = 2.94, prof = [[2.1, 0], [2.9, 0], [2.9, .16], [2.72, .18], [2.68, .44], [2.94, .46], [3.42, .7], [2.94, .78], [1.96, .78], [1.96, .5], [2.3, .44], [2.28, .18], [2.1, .16]];
        av += FO(D([[2.9, ya, az], [2.9, yb, az], [2.9, yb, az + .16], [2.9, ya, az + .16]]), IRON[2], 1) + FO(D([[2.94, ya, az + .46], [3.42, (ya + yb) / 2, az + .7], [2.94, yb, az + .46]]), IRON[2], 1);
        av += FO(D([[1.96, ya, az + .78], [2.94, ya, az + .78], [3.42, (ya + yb) / 2, az + .7], [2.94, yb, az + .78], [1.96, yb, az + .78]]), sn ? "#FFFFFF" : IRON[3], 1.2);
        av += FO(D(prof.map(function(q){ return [q[0], yb, az + q[1]]; })), IRON[0], 1.4) + L(D([[2.04, yb, az + .68], [2.88, yb, az + .68]], true), .9, "#FFFFFF", .6) + F(D([[2.1, yb, az], [2.9, yb, az], [2.9, yb, az + .16], [2.1, yb, az + .16]]), IRON[1], .7);
        /* the hammer lying on its face, its handle out over the heel */
        av += inked(D([[1.5, 2.66, az + .86], [2.5, 2.66, az + .86]], true), 1.7, K.woodLight) + box(2.42, 2.5, az + .78, .26, .34, .26, { top: IRON[1], left: IRON[2], right: "#434B56" }, { sw: 1.3, si: .8 });
        s += T.at(.12, -.05, 0, av);
        return s;
      },
      lights: function(){ var c = coalsAt(); return T.glowAt(c[0], c[1] - 2, 13); },
      bits: function(){
        var c = coalsAt(), x = c[0], y = c[1], a = P(2.57, 2.67, 1.4), s = "";
        s += FO("M" + f(x - 5) + " " + f(y - 1) + " q-3.4 -6.4 1.6 -12 q.6 3.4 3 4.6 q.2 -5 3.6 -8 q5 7.4 1.6 15.4 z", "#FF9A3F", .9) + F("M" + f(x - 1.6) + " " + f(y - 1.6) + " q-1.6 -4 1.4 -7.4 q3 3.6 .8 7.4 z", "#FFE27A");
        [[-7, -14, "#FFD23F"], [5, -18, "#FFFFFF"], [-2, -22, "#FFB23F"], [9, -11, "#FFD23F"]].forEach(function(q){ s += T.dmStar(x + q[0], y + q[1], 2.2, q[2], ""); });
        return s + L("M" + f(a[0] + 6) + " " + f(a[1] - 8) + " l3 -3 M" + f(a[0] + 8.4) + " " + f(a[1] - 4.4) + " l4 -1 M" + f(a[0] + 2.4) + " " + f(a[1] - 10) + " l.8 -4", 1.3) + T.dmStar(a[0] + 3, a[1] - 4, 2.6, "#FFFFFF", "");
      }
    },
    "longship": {
      note: "A clinker-built longship on a strip of water: a dragon prow, a striped square sail with a tooth on it, shields along the rail and its oars out", spot: [3.4, 3.5],
      egg: { n: "The longship", does: "it rocks on the water, the oars pull and the dragon snorts a puff", say: "Heave, ho! Next port: a fresh, clean smile." }, anim: "tp-pop 2.8s",
      move: { "": "tp-shake 1.4s ease 2", ".tp-oar": "tp-aim .9s ease-in-out 3" },
      draw: function(o){
        var n = o.night, sn = o.snow, g = P(1.8, 1.95, 0), x = g[0], y = g[1] + 2, s = "", i;
        var q = function(a, b){ return f(x + a) + " " + f(y + b); };
        var wa = sn ? ["#DCEEF6", "#C4DDEA", "#FFFFFF"] : n ? ["#2E5E7E", "#254C68", "#6FA6C4"] : ["#7FCBE6", "#5FB4D6", "#D6F1FA"];
        var hw = ["#C08650", "#9A6438", "#7A4E2C", "#5E3A20"], sh = [RED, GOLD[0], BLUE, CREAM, GREENP, RED];
        /* the strip of water */
        s += FO(T.lumps(x, y + 3, 29.5, 51, 11, .3), wa[0], 1.3) + F(T.lumps(x + 2, y + 4.6, 22, 55, 9, .24), wa[1], .7);
        var rail = function(a){ return -7.2 - 5.2 * Math.pow(Math.abs(a) / 25, 2.4); };
        /* the stern post, curled like a tail, and the prow: a dragon's neck and head */
        var stern = "M" + q(-23.4, -9) + " C" + q(-30, -12) + " " + q(-32.6, -21) + " " + q(-28.4, -27.4) + " C" + q(-25.6, -31) + " " + q(-21, -29) + " " + q(-22, -25.4) + " C" + q(-22.8, -23) + " " + q(-25.6, -23.6) + " " + q(-25, -25.6);
        var neck = "M" + q(23.4, -9) + " C" + q(30.4, -12) + " " + q(33, -20) + " " + q(29.4, -27.6);
        s += L(stern, 5.4) + L(stern, 3.2, hw[1]) + L(neck, 6.2) + L(neck, 4, hw[1]);
        s += F("M" + q(31.4, -17) + " l3.2 -1.4 -2 3 z M" + q(31.6, -21.6) + " l3 -2.2 -1.4 3.2 z M" + q(26.4, -29) + " l-1.6 -3.2 3 1.6 z", hw[2]);
        s += dragon(x + 29.6, y - 27.2, 1, 1.12, [hw[0], hw[2]], 1.3);
        /* inside the far rail, with the mast stepped in it */
        s += FO("M" + q(-22, rail(-22) + .6) + " Q" + q(0, -12.6) + " " + q(22, rail(22) + .6) + " Q" + q(0, -5.4) + " " + q(-22, rail(-22) + .6) + " Z", hw[3], 1.1);
        s += L("M" + q(0, -8) + " V" + f(y - 49), 3.8) + L("M" + q(0, -8) + " V" + f(y - 49), 1.8, hw[0]);
        /* the stays, the yard and the sail: striped, a tooth on it, filling with the wind */
        s += L("M" + q(0, -48.4) + " L" + q(-26.6, -26.4) + " M" + q(0, -48.4) + " L" + q(27.4, -27), .7, INK, .7);
        var bot = function(a){ var t = (a + 14) / 28; return -17.4 + 8 * t * (1 - t); };
        var sail = "M" + q(-14.4, -43.4) + " H" + f(x + 14.4) + " Q" + q(17.2, -30) + " " + q(14, -17.4) + " Q" + q(0, -13.4) + " " + q(-14, -17.4) + " Q" + q(-17.2, -30) + " " + q(-14.4, -43.4) + " Z";
        s += F(sail, n ? "#E6DAC2" : CREAM);
        [-8.6, 0, 8.6].forEach(function(a){ s += raw("M" + q(a, -43.2) + " V" + f(y + bot(a) - .3), 4.6, n ? "#B5403A" : RED); });
        s += F("M" + q(9, -43.4) + " H" + f(x + 14.4) + " Q" + q(17.2, -30) + " " + q(14, -17.4) + " L" + q(10, -16.4) + " Q" + q(12.4, -30) + " " + q(9, -43.4) + " Z", "#3B2E3A", .13);
        s += O(sail, 1.3) + T.tinyTooth(x, y - 29.6, 1.05, "#FFFDF6");
        s += L("M" + q(-16.4, -44) + " H" + f(x + 16.4), 3.6) + L("M" + q(-16.4, -44) + " H" + f(x + 16.4), 1.6, hw[0]);
        s += L("M" + q(-14, -17.4) + " L" + q(-19.4, -10.6) + " M" + q(14, -17.4) + " L" + q(19.4, -10.6), .7, INK, .7);
        if (sn) s += L("M" + q(-15, -45.6) + " H" + f(x + 15), 1.6, "#FFFFFF");
        /* a pennant at the masthead, and a lantern hung in the stern */
        s += G("tp-flag", FO("M" + q(.8, -49) + " l9 1.8 -3.4 1.3 3.4 1.5 -9 .6 z", GOLD[0], .9));
        s += L("M" + q(-23.4, -22.6) + " v3.4", .9) + FO("M" + q(-25, -19.2) + " h3.2 v4.2 h-3.2 z", n ? K.litHot : "#FFE9B0", .9) + L("M" + q(-25.5, -19.2) + " h4.2 M" + q(-25.5, -15) + " h4.2", 1.3, IRON[2]);
        /* the hull: lapped strakes sweeping up to both ends */
        var pts = [], a;
        for (a = -25; a <= 25; a += 2.5) pts.push([x + a, y + rail(a)]);
        for (a = 25; a >= -25; a -= 2.5) pts.push([x + a, y + 3.6 - 10.4 * Math.pow(Math.abs(a) / 25, 2.6)]);
        s += FO(T.D2(pts), hw[0], 1.5);
        var strake = function(t){ var out = []; for (var b = -24; b <= 24; b += 3){ var top = rail(b), low = 3.6 - 10.4 * Math.pow(Math.abs(b) / 25, 2.6); out.push([x + b, y + top + (low - top) * t]); } return curve(out); };
        s += F(T.D2(pts.slice(0, 21).concat((function(){ var out = []; for (var b = 25; b >= -25; b -= 2.5){ var top = rail(b), low = 3.6 - 10.4 * Math.pow(Math.abs(b) / 25, 2.6); out.push([x + b, y + top + (low - top) * .3]); } return out; })())), hw[1]);
        s += L(strake(.3), .9, hw[3], .9) + L(strake(.56), .9, hw[2], .9) + L(strake(.8), .9, hw[2], .9) + O(T.D2(pts), 1.5);
        /* the water round the hull */
        var wl = "M" + q(-21, 1.2) + " q3.4 -2.2 7 0 q3.4 2 7 0 q3.4 -2.2 7 0 q3.4 2 7 0 q3.4 -2.2 7 0 q3.4 2 7 0";
        s += F(wl + " L" + q(17, 5) + " Q" + q(0, 7.4) + " " + q(-17, 5) + " Z", wa[0]) + G("tp-foam", L(wl, 1.3, wa[2]));
        s += G("tp-wave", L("M" + q(-27, 6) + " h7 M" + q(22, 7) + " h8 M" + q(-8, 9.6) + " h10", 1.1, wa[2], .9));
        /* the oars out through their ports, then the shields hung along the rail */
        [-17, -10.2, -3.4, 3.4, 10.2, 17].forEach(function(b, k){ if (k < 5) s += oar(x + b + 3.4, y + rail(b + 3.4) + 5.2); });
        [-17, -10.2, -3.4, 3.4, 10.2, 17].forEach(function(b, k){
          var cy = y + rail(b) + 2.4;
          s += circ(x + b, cy, 3.3, sh[k], 1.1) + (k % 2 ? L("M" + f(x + b - 2.3) + " " + f(cy - 2.3) + " l4.6 4.6", 1.3, k === 3 ? RED : CREAM) : circ(x + b, cy, 1.9, "none", 0).replace('fill="none"', 'fill="none" stroke="' + (k === 2 ? CREAM : INK) + '" stroke-width=".6" opacity=".7"')) + circ(x + b, cy, 1.05, IRON[3], .6);
        });
        return s;
      },
      lights: function(){ var g = P(1.8, 1.95, 0); return T.glowAt(g[0] - 23.4, g[1] - 15, 8); },
      bits: function(){
        var g = P(1.8, 1.95, 0), x = g[0], y = g[1] + 2, s = "";
        [[42, -33, 2.2], [46.4, -36.6, 3], [51.6, -41, 3.8]].forEach(function(q){ s += circ(x + q[0], y + q[1], q[2], "#FFFFFF", .8); });
        [-20, -13, -6, 1, 8].forEach(function(b){ s += L("M" + f(x + b - 3) + " " + f(y + 5.4) + " q1.6 -3.4 3.6 -.6 M" + f(x + b - 5) + " " + f(y + 7) + " q-1.6 -2 -2.6 0", 1.2, "#FFFFFF"); });
        return s + L("M" + f(x + 27) + " " + f(y + 2.6) + " q4 -2.6 7.6 0 M" + f(x + 29) + " " + f(y + 5.4) + " q3 -2 6 0", 1.2, "#FFFFFF") + T.dmStar(x - 4, y - 52, 2.6, "#FFFFFF", "");
      }
    }
  };

  /* ------------------------------------------------------------------ the outfits ----------------------------------- */
  /* Timmy's box: 200 x 262, y from -30. His crown runs from x 46 to 154 (its top at y 34), his eyes are at y 84 (74 to 94,
     their inner edges at x 87.6 and 112.4), his smile from y 100 to 116, his arms leave his sides at y 104 to 118 */
  var RJ = ' stroke-linejoin="round" stroke-linecap="round"', O3r = O3 + RJ, O4r = O4 + RJ, O2r = O2 + RJ, O14 = O2.replace("2.2", "1.4") + RJ;
  var ln = function(d, col, w, op){ return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (op ? ' opacity="' + op + '"' : "") + "/>"; };
  var BRD = ["#E9973F", "#C97628", "#F8C173", "#A85E1E"], FUR = ["#A88562", "#86684A", "#C9A882", "#EFE3CE", "#D3C2A4"];
  /* a helmet's cap: a round iron dome on his crown with a browband; c: [iron, its shade, its light, band, band's shade] */
  function cap(c){
    var dome = "M44 60 C42 22 66 3 100 3 C134 3 158 22 156 60 Q100 70 44 60 Z";
    var s = p(dome, c[0], O4r) + '<path d="M118 5.6 C142 11 158 30 156 60 Q142 63.4 128 65 C134 44 132 22 118 5.6 Z" fill="' + c[1] + '"/>' + '<path d="' + dome + '" fill="none" ' + O4r + "/>";
    s += ln("M58 36 Q62 18 80 10.6", "#FFFFFF", 4, .6);
    /* the band over the top, the browband and its rivets */
    s += p("M94.4 3.6 Q100 2.4 105.6 3.6 L106.4 56 L93.6 56 Z", c[3], O2r);
    s += p("M43.6 52 Q100 62 156.4 52 L156 62.6 Q100 72.6 44 62.6 Z", c[3], O3r) + ln("M46 60 Q100 69.6 154 60", c[4], 1.6);
    [52, 68, 84, 116, 132, 148].forEach(function(x){ var t = (x - 44) / 112, y = 57 + 20 * t * (1 - t); s += '<circle cx="' + x + '" cy="' + f(y) + '" r="2.1" fill="' + c[2] + '" ' + O14.replace("1.4", "1") + "/>"; });
    return s;
  }
  /* a horn on the helmet's side (m = 1 the left one, -1 the right one, mirrored about x 100) */
  function horn(m){
    var X = function(v){ return f(100 + (v - 100) * m); };
    var d = "M" + X(51) + " 24 C" + X(40) + " 26 " + X(27) + " 21 " + X(22) + " 7 C" + X(20.4) + " -1 " + X(21) + " -8 " + X(23.4) + " -14 C" + X(11.4) + " -4 " + X(5.4) + " 12 " + X(10.4) + " 28 C" + X(15.4) + " 43 " + X(31) + " 49 " + X(47) + " 45 Z";
    return p(d, "#FFF3DC", O4r) + '<path d="M' + X(47) + " 45 C" + X(31) + " 49 " + X(15.4) + " 43 " + X(10.4) + " 28 C" + X(8.4) + " 21 " + X(8.6) + " 13 " + X(11) + " 6 C" + X(11.4) + " 22 " + X(22) + " 36 " + X(46) + ' 37.6 Z" fill="#E3C99A"/>' +
      '<path d="' + d + '" fill="none" ' + O4r + "/>" + ln("M" + X(27.6) + " 22.6 Q" + X(31) + " 31 " + X(27) + " 44 M" + X(18.6) + " 12 Q" + X(14) + " 14 " + X(9.6) + " 20", "#C9A66E", 1.6) +
      p("M" + X(53.4) + " 21 L" + X(44.4) + " 23.4 L" + X(41) + " 46.6 L" + X(49.6) + " 47.6 Z", GOLD[0], O3r) + ln("M" + X(47.6) + " 25.6 L" + X(45) + " 44.6", GOLD[1], 1.6);
  }
  /* a wing on the helmet's side: three long feathers swept up and back */
  function wing(m){
    var X = function(v){ return f(100 + (v - 100) * m); };
    var d = "M" + X(56) + " 47 C" + X(40) + " 46 " + X(24) + " 38 " + X(14) + " 20 C" + X(21) + " 25 " + X(27) + " 26.4 " + X(32) + " 25 C" + X(25) + " 15 " + X(23) + " 3 " + X(26) + " -9 C" + X(31) + " 1 " + X(37) + " 7 " + X(43.4) + " 9.4 C" + X(41) + " 1 " + X(42.4) + " -9 " + X(47.4) + " -17 C" + X(52) + " -6 " + X(57) + " 9 " + X(59) + " 25 Z";
    return p(d, "#FFFFFF", O3r) + ln("M" + X(52) + " 40 C" + X(40) + " 38 " + X(28) + " 32 " + X(19) + " 23.6 M" + X(53) + " 33 C" + X(44) + " 27 " + X(33) + " 13 " + X(28) + " -2 M" + X(54.6) + " 26 C" + X(52) + " 13 " + X(49) + " 0 " + X(47.6) + " -11", "#B9C9DA", 1.6) +
      p("M" + X(60.4) + " 22 L" + X(52) + " 24 L" + X(49.4) + " 48 L" + X(57) + " 49.4 Z", GOLD[0], O3r);
  }
  /* a braid hanging from his beard, from (x, 150) down: three plaits, a bead to tie it and a tuft below */
  function braid(x){
    var s = "", y = 150;
    [[8.8, 12.4], [7.8, 11.4], [6.8, 10.4]].forEach(function(q, i){
      var w = q[0], h = q[1];
      s += p("M" + f(x - w) + " " + f(y + 1) + " Q" + f(x) + " " + f(y - 3.4) + " " + f(x + w) + " " + f(y + 1) + " Q" + f(x + w + .6) + " " + f(y + h * .7) + " " + f(x) + " " + f(y + h) + " Q" + f(x - w - .6) + " " + f(y + h * .7) + " " + f(x - w) + " " + f(y + 1) + " Z", BRD[0], O3r) +
        ln("M" + f(x - w + 2) + " " + f(y + 1.6) + " Q" + f(x - .6) + " " + f(y + h * .46) + " " + f(x + .4) + " " + f(y + h - 1.4), BRD[1], 1.6) + ln("M" + f(x + w - 2.4) + " " + f(y + 2.4) + " Q" + f(x + 2.4) + " " + f(y + h * .4) + " " + f(x + 1.6) + " " + f(y + h * .62), BRD[2], 1.6);
      y += h - 2.6;
    });
    s += p("M" + f(x - 2.6) + " " + f(y + 5.4) + " Q" + f(x - 6) + " " + f(y + 13) + " " + f(x) + " " + f(y + 19.4) + " Q" + f(x + 6) + " " + f(y + 13) + " " + f(x + 2.6) + " " + f(y + 5.4) + " Z", BRD[0], O3r) + ln("M" + f(x) + " " + f(y + 9) + " V" + f(y + 16), BRD[1], 1.4);
    return s + p("M" + f(x - 5.2) + " " + f(y + .4) + " h10.4 v6.4 h-10.4 z", "#3F7FB5", O3r) + ln("M" + f(x - 4.4) + " " + f(y + 3.6) + " h8.8", GOLD[0], 1.6) + ln("M" + f(x - 3.4) + " " + f(y + 1.8) + " h2.4", "#FFFFFF", 1.2, .7);
  }
  /* the fur mantle's shaggy hem: a zigzag along a curve from (x0, y0) to (x1, y1), sagging by sag */
  function shag(x0, y0, x1, y1, sag, n, out){
    var d = "";
    for (var i = 0; i <= n; i++){ var t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + sag * 4 * t * (1 - t); d += " L" + f(x) + " " + f(y + (i % 2 ? out : 0)); }
    return d;
  }
  var shield = (function(){
    var cx = 171, cy = 130, r = 25.4, s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + POST[1] + '" ' + O3r + "/>", d = "", i, a;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="21.6" fill="' + CREAM + '"/>';
    /* a pinwheel in four red blades */
    for (i = 0; i < 4; i++){
      a = i * Math.PI / 2 + .3; var b = a + Math.PI / 2, m = a + .52;
      d += "M" + cx + " " + cy + " L" + f(cx + Math.cos(a) * 21.6) + " " + f(cy + Math.sin(a) * 21.6) + " A21.6 21.6 0 0 1 " + f(cx + Math.cos(m) * 21.6) + " " + f(cy + Math.sin(m) * 21.6) + " Q" + f(cx + Math.cos(b) * 9) + " " + f(cy + Math.sin(b) * 9) + " " + cx + " " + cy + " Z ";
    }
    s += '<path d="' + d + '" fill="' + RED + '"/>' + '<path d="M176 109 A21.6 21.6 0 0 1 176 151 A30 30 0 0 0 176 109 Z" fill="#3B2E3A" opacity=".12"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="21.6" fill="none" stroke="' + INK + '" stroke-width="1.4"/>';
    for (i = 0; i < 8; i++){ a = i * Math.PI / 4 + .1; s += '<circle cx="' + f(cx + Math.cos(a) * 23.5) + '" cy="' + f(cy + Math.sin(a) * 23.5) + '" r="1.2" fill="' + IRON[3] + '"/>'; }
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="7.4" fill="' + IRON[0] + '" ' + O2r + '/><circle cx="' + cx + '" cy="' + cy + '" r="3" fill="' + IRON[3] + '" ' + O14.replace("1.4", "1") + "/>" + ln("M166.4 126.4 Q167.4 124 170 123.4", "#FFFFFF", 1.6, .8);
  })();
  var furTicks = function(list, col){ var d = ""; list.forEach(function(q){ d += "M" + q[0] + " " + q[1] + " l" + (q[2] || -1.4) + " 4.4 "; }); return ln(d, col, 1.6); };
  var outfits = {
    "braided-beard": {
      note: "A big red-blond beard under his smile, with two braids tied off in blue beads",
      face: braid(82) + braid(118) +
        p("M50.6 100 C56 109 66 112.6 77 113 C85 113.6 90 118.4 100 118.6 C110 118.4 115 113.6 123 113 C134 112.6 144 109 149.4 100 C151.4 112 149.6 124 146 133 C144.6 139.4 140 147 134.6 152.6 C130.4 151 128 148.4 126.6 146 C124 152 118 158 111.6 160 C108 157 105.6 154.4 104.4 151 C102.4 157.4 101.4 162 100 166.4 C98.6 162 97.6 157.4 95.6 151 C94.4 154.4 92 157 88.4 160 C82 158 76 152 73.4 146 C72 148.4 69.6 151 65.4 152.6 C60 147 55.4 139.4 54 133 C50.4 124 48.6 112 50.6 100 Z", BRD[0], O4r) +
        '<path d="M149.4 100 C151.4 112 149.6 124 146 133 C144.6 139.4 140 147 134.6 152.6 C130.4 151 128 148.4 126.6 146 C131 136 135 124 135.4 111.4 C141 109.6 146 106 149.4 100 Z" fill="' + BRD[1] + '" opacity=".55"/>' +
        ln("M64 119 Q65 132 71 142 M79 121 Q79.4 134 84.6 146 M121 121 Q120.6 134 115.4 146 M136 119 Q135 132 129 142 M100 126 V147", BRD[1], 2) +
        ln("M58 109 Q59 120 63 129 M72 118.6 Q72 126 74 132 M92 123 Q92 132 94 139", BRD[2], 2.2),
      say: ["A beard this grand gets brushed twice a day. Like everything else.", "Two braids, zero cavities.", "Fear not! This Viking only raids plaque."]
    },
    "horned-helmet": {
      note: "An iron cap with a bronze browband, a nose guard between his eyes and two curved horns",
      top: horn(1) + horn(-1) + cap([IRON[0], IRON[1], IRON[3], "#C9914A", "#9A6A2E"]) +
        /* the nose guard, down between his eyes */
        p("M93.6 60 L106.4 60 L105.4 88 Q100 94.4 94.6 88 Z", "#C9914A", O3r) + ln("M100 62 V86", "#9A6A2E", 1.6) + ln("M96.6 63 V80", "#FFFFFF", 1.4, .5),
      say: ["Real Vikings never wore horns. Real teeth never skip flossing.", "Horns up! Plaque, prepare to be boarded.", "Skol! That means cheers. With water, please."]
    },
    "fur-cloak": {
      note: "A shaggy fur cloak clasped with a gold brooch, a painted round shield on his arm and a winged helmet",
      back: p("M46 98 C29 108 17 132 15 158 L23 154 L29 164 L37 156 L44 166 L53 156 L62 100 Z", FUR[0], O4r) + furTicks([[30, 124], [26, 140], [38, 132], [36, 146], [46, 142]], FUR[1]) +
        p("M154 98 C171 108 183 132 185 158 L177 154 L171 164 L163 156 L156 166 L147 156 L138 100 Z", FUR[0], O4r) + furTicks([[170, 124, 1.4], [174, 140, 1.4], [162, 132, 1.4]], FUR[1]),
      face: /* the mantle over his shoulders and chest, its hem in shaggy points */
        p("M42 105 C38 112 37 122 39.4 130" + shag(39.4, 130, 160.6, 130, 23, 18, 5.4) + " C163 122 162 112 158 105 C142 114 124 119.6 100 120 C76 119.6 58 114 42 105 Z", FUR[0], O4r) +
        '<path d="M158 105 C162 112 163 122 160.6 130 L154 141 L147 140 L140 149 L133 146 C138 136 141 124 140.6 113.6 C147 111.4 153 108.6 158 105 Z" fill="' + FUR[1] + '" opacity=".6"/>' +
        furTicks([[52, 121], [61, 128], [70, 122.6], [78, 133], [88, 127], [97, 137], [108, 129], [117, 137.6], [126, 128], [136, 134], [146, 124.6], [66, 137], [84, 142]], FUR[1]) +
        furTicks([[57, 115.6, 1.2], [75, 127, 1.2], [93, 131, 1.2], [112, 124, 1.2], [130, 121, 1.2]], FUR[2]) +
        /* the pale fur collar rolled along its top */
        p("M40.6 103.4 C58 113.4 76 118.6 100 119 C124 118.6 142 113.4 159.4 103.4 L161 112.6" + shag(161, 113, 39, 113, 17.4, 16, 4.6) + " L39 112.6 Z", FUR[3], O3r) +
        furTicks([[50, 112, .8], [62, 117.4, .8], [76, 121.6, .8], [91, 124, .8], [109, 124, -.8], [124, 121.6, -.8], [138, 117.4, -.8], [150, 112, -.8]], FUR[4]) +
        /* the brooch that clasps it: a gold ring, a blue stone, its pin */
        ln("M58 113 L84 135", INK, 4.2) + ln("M58 113 L84 135", GOLD[2], 2) +
        '<circle cx="71" cy="124" r="8.4" fill="' + GOLD[0] + '" ' + O3r + '/><circle cx="71" cy="124" r="5.6" fill="none" stroke="' + GOLD[1] + '" stroke-width="1.4"/><circle cx="71" cy="124" r="3.3" fill="#3F9FD9" ' + O14 + '/><circle cx="70" cy="123" r="1" fill="#FFFFFF"/>' +
        shield,
      top: wing(1) + wing(-1) + cap([IRON[3], IRON[0], "#FFFFFF", GOLD[0], GOLD[1]]) +
        p("M100 44 L106 54 L100 64 L94 54 Z", "#3F9FD9", O2r) + ln("M97.6 52 L100 48", "#FFFFFF", 1.4, .8),
      say: ["My shield is enamel-strong. Fluoride forged it.", "A cloak for the cold, a shield for the cavities.", "To the longship! Right after we brush."]
    }
  };

  return { k: "viking", homes: homes, scenes: scenes, yard: yard, outfits: outfits };
}
