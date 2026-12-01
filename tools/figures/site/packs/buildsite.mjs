/* The Building site collection of Timmy's place (tools/figures/site/sets.mjs, COLLECTIONS, lists its eight pieces; the
   shop's catalog has the same rows). One self-contained function: the build hands it the kit's tools (place.mjs, TOOLS)
   and pastes its source into the files that draw it, so it may use nothing from outside itself but T. Structure:
   packs/thanksgiving.mjs.

   A cheerful site, nearly done: nothing is broken, everything is on purpose. No letters or numbers anywhere (the site
   sign and the blueprint show shapes and lines).
   - home scaffold-house:   a brick house nearly finished: slate tiles up to a stepped edge, a blue tarp over the ridge
                            and the last rafters still open, scaffolding with two plank decks up the side, a ladder, a
                            pallet of bricks, the builder's sign (a gold tooth) and a finished front door; a little
                            topping-out fir on the peak (or the Timmy flag)
   - scene crane-skyline:   bare earth and gravel with tire tracks and a mesh fence along the crest; behind it two tower
                            cranes, a red steel frame going up with a beam on the hook, a tower half in its glass, and
                            the city pale in the haze; at night the cranes carry red lamps and the floors work lights
   - outfit hard-hat:       a yellow hard hat, a ridge down the middle, a brim and a tooth on the front
   - outfit hi-vis-vest:    an orange vest with lime-edged silver bands
   - outfit tool-belt:      a leather belt with a wrench, a tape measure and a hammer, a rolled blueprint under his arm
                            and the site manager's white hard hat with a pencil behind it
   - yard traffic-cones:    three cones and a striped sawhorse barrier with a warning lamp; egg: the lamp flashes and a
                            cone bounces
   - yard cement-mixer:     an orange drum mixer on wheels, a wheelbarrow and a sand pile with a shovel; egg: the drum
                            rattles and blobs of cement fly out
   - yard digger:           a yellow excavator on tracks: cab, jointed boom, a bucket with white teeth, a dirt pile;
                            egg: the boom dips for a bite, dirt flies and the exhaust puffs
   Never sugar (Timmy is a tooth). No ids, gradients, filters, text, images or emoji: flat fills and ink outlines. */
export function pack(T){
  var K = T.K, P = T.P, D = T.D, D2 = T.D2, f = T.f, F = T.F, O = T.O, L = T.L, FO = T.FO, G = T.G, circ = T.circ, ell = T.ell, box = T.box, cyl = T.cyl, INK = T.INK;
  var p = T.p, O2 = T.O2, O3 = T.O3, O4 = T.O4, onY = T.onY, onX = T.onX, rectUV = T.rectUV;
  function m(x, y){ return f(x) + " " + f(y); }
  function lerp2(a, b, t){ return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
  function q3(a){ return P(a[0], a[1], a[2]); }
  function seg3(a, b){ return T.seg(q3(a), q3(b)); }
  /* a stroke in a color with an ink edge */
  function inked(d, w, c){ return L(d, w + 2) + L(d, w, c); }
  /* points round a circle in a wall's plane: on a wall turned left (y = Y, u along x) or turned right (x = X, u along y) */
  function ringY(Y, uc, vc, r, n, a0, a1){
    var out = []; n = n || 18; a0 = a0 == null ? 0 : a0; a1 = a1 == null ? 360 : a1;
    for (var i = 0; i <= n; i++){ var a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; out.push([uc + Math.cos(a) * r, Y, vc + Math.sin(a) * r]); }
    return out;
  }
  function ringX(X, uc, vc, r, n, a0, a1){ return ringY(0, uc, vc, r, n, a0, a1).map(function(q){ return [X, q[0], q[2]]; }); }
  /* a profile in the plane of a wall turned left (points [x, z]), given a thickness from y = ya back to y = yb in front:
     the faces you can see (its top edges and the ones turned right), then its front. c: { face, top, side } */
  function slabY(pts, ya, yb, c, sw){
    var n = pts.length, A = 0, i, a, b, s = "", ed = "", vis = [], kind = [];
    sw = sw || 1.4;
    for (i = 0; i < n; i++){ a = pts[i]; b = pts[(i + 1) % n]; A += a[0] * b[1] - b[0] * a[1]; }
    var sg = A > 0 ? 1 : -1;
    for (i = 0; i < n; i++){ a = pts[i]; b = pts[(i + 1) % n]; var nu = (b[1] - a[1]) * sg, nv = -(b[0] - a[0]) * sg; vis[i] = nu + nv > .001; kind[i] = nv >= nu ? "top" : "side"; }
    for (i = 0; i < n; i++){
      if (!vis[i]) continue;
      a = pts[i]; b = pts[(i + 1) % n];
      var qd = D([[a[0], ya, a[1]], [b[0], ya, b[1]], [b[0], yb, b[1]], [a[0], yb, a[1]]]), pv = (i - 1 + n) % n, nx = (i + 1) % n;
      s += '<path d="' + qd + '" fill="' + c[kind[i]] + '" stroke="' + c[kind[i]] + '" stroke-width=".5"/>';
      ed += D([[a[0], ya, a[1]], [b[0], ya, b[1]]], true);
      if (!vis[pv] || kind[pv] !== kind[i]) ed += D([[a[0], ya, a[1]], [a[0], yb, a[1]]], true);
      if (!vis[nx]) ed += D([[b[0], ya, b[1]], [b[0], yb, b[1]]], true);
    }
    return s + L(ed, sw * .75) + FO(D(onY(yb, pts)), c.face, sw);
  }
  /* a stadium (a track's outline) in [x, z] */
  function stadium(u0, u1, v0, v1, n){
    var r = (v1 - v0) / 2, vc = v0 + r, out = [], i, a; n = n || 6;
    for (i = 0; i <= n; i++){ a = -Math.PI / 2 + Math.PI * i / n; out.push([u1 - r + Math.cos(a) * r, vc + Math.sin(a) * r]); }
    for (i = 0; i <= n; i++){ a = Math.PI / 2 + Math.PI * i / n; out.push([u0 + r + Math.cos(a) * r, vc + Math.sin(a) * r]); }
    return out;
  }
  var BR = { c: "#DB7F5C", s: "#B96043" }, BRL = ["#EBA083", "#C56C4E", "#9E4C36"], CREAM = ["#FFF6E4", "#E6D9BF"], CONC = { top: "#ECE8E0", left: "#D8D2C6", right: "#B5AD9E" };
  var WOOD = ["#F2D29A", "#D9AE6E", "#B98A4E"], STEEL = "#D3DAE1", TARP = ["#3FA7E0", "#2B86C0", "#9ADAF7"], ROOF = ["#77697D", "#5E5064", "#4B3F50"], SNOWR = ["#F7FBFF", "#E3EDF6", "#CCDCEA"];
  var DOOR = { c: "#2F9E9E", s: "#1F7A7A" }, ORG = { top: "#FF9A3D", left: "#F57A1A", right: "#CC5A0C" };
  var YEL = { face: "#FFD23F", top: "#FFE27A", side: "#E0A91C" }, YBOX = { top: "#FFE27A", left: "#FFD23F", right: "#E0A91C" }, DRK = { face: "#4A4754", top: "#625E6E", side: "#35323E" }, DBOX = { top: "#625E6E", left: "#4A4754", right: "#35323E" };
  /* a neat stack of bricks: its courses on both faces, the bricks' ends on top */
  function brickStack(x, y, z, w, d, h, sn){
    var s = box(x, y, z, w, d, h, { top: sn ? "#F4F8FC" : BRL[0], left: BR.c, right: BR.s }, { sw: 1.2, si: .8 }), ln = "", v;
    for (v = z + .13; v < z + h - .04; v += .13) ln += D([[x, y + d, v], [x + w, y + d, v]], true) + D([[x + w, y, v], [x + w, y + d, v]], true);
    for (v = .2; v < w - .05; v += .2) ln += D([[x + v, y + d, z], [x + v, y + d, z + h]], true);
    return s + L(ln, .5, INK, .4);
  }
  /* a traffic cone standing at (cx, cy), k its size: a square foot, the cone, two white bands */
  function trafficCone(cx, cy, k, sn){
    var h0 = .07, h1 = 1.02 * k, r0 = .27 * k, r1 = .055 * k, s = "";
    var rAt = function(z){ return r0 + (r1 - r0) * (z - h0) / (h1 - h0); };
    s += box(cx - .36 * k, cy - .36 * k, 0, .72 * k, .72 * k, h0, { top: sn ? "#FFFFFF" : "#FF9A3D", left: "#F26A12", right: "#C9500A" }, { sw: 1.2, si: .8 });
    s += cyl(cx, cy, h0, r0, h1, r1, "#FF8A2A", "#E0600E", "#FFB673", { sw: 1.4, si: .8 });
    [[.34, .54], [.68, .8]].forEach(function(bd){
      var za = h0 + (h1 - h0) * bd[0], zb = h0 + (h1 - h0) * bd[1], a = P(cx, cy, za), b = P(cx, cy, zb), ra = rAt(za), rb = rAt(zb);
      s += FO("M" + m(a[0] - T.RX(ra), a[1]) + " A" + m(T.RX(ra), T.RY(ra)) + " 0 0 0 " + m(a[0] + T.RX(ra), a[1]) + " L" + m(b[0] + T.RX(rb), b[1]) + " A" + m(T.RX(rb), T.RY(rb)) + " 0 0 1 " + m(b[0] - T.RX(rb), b[1]) + " Z", "#FFFFFF", .9);
    });
    return s;
  }

  /* ------------------------------------------------------------------ the home: a house under construction ---------- */
  var homes = {
    "scaffold-house": {
      note: "A brick house nearly finished: slate tiles up to a stepped edge, a blue tarp over the ridge and the last rafters still open, scaffolding with plank decks up the side, a ladder, a pallet of bricks and a finished front door",
      ups: ["flag", "paint"], upn: { flag: "A Timmy flag for the topping-out", paint: "Front door and shutter paint" },
      door: [5.5, 8.5], brush: [7.6, 9.2], statue: [3.15, 9.6], spots: { door: [6.45, 10.3] }, h: 7.4,
      eaves: [[2.54, 8.8, 3.26], [8.26, 8.8, 3.26]], foot: [2.7, 3.5, 9.1, 8.5], base: [[2.7, 8.5], [8.1, 8.5]], block: [2.4, 3.2, 9.5, 9.25],
      draw: function(o){
        var u = o.up || {}, n = o.night, sn = o.snow, s = "", lights = "", i, q, z, a, b;
        var tr = (o.paint && o.paint !== "cream" && T.BOLD[o.paint]) || DOOR;
        var x0 = 2.7, x1 = 8.1, y0 = 3.5, y1 = 8.5, ov = .3, rk = .16, ym = 6.0, ze = 3.26, zr = 6.2;
        var ey1 = y1 + ov, ey0 = y0 - ov, ex0 = x0 - rk, ex1 = x1 + rk, sl = (zr - ze) / (ey1 - ym), rf = sn ? SNOWR : ROOF;
        /* a point on the near slope: x along the ridge, t up the slope from the eave (0) to the ridge (1) */
        var sp = function(x, t){ return [x, ey1 + (ym - ey1) * t, ze + (zr - ze) * t]; };
        var zAt = function(y){ return ze + Math.min(ey1 - y, y - ey0) * sl; }, zf = zAt(y1);
        var wy = function(a, b, c, d){ return D(onY(y1, rectUV(a, b, c, d))); }, wx = function(a, b, c, d){ return D(onX(x1, rectUV(a, b, c, d))); };
        /* the brick walls: the front, and the gable end the scaffold stands against */
        s += FO(wy(x0, x1, 0, zf), BR.c) + FO(D(onX(x1, [[y0, 0], [y1, 0], [y1, zf], [ym, zr - .04], [y0, zf]])), BR.s);
        var cy = "", cx = "", jy = "", jx = "", odd = "", odd2 = "", R = T.rng(23), row = 0;
        for (z = .56; z < zr - .3; z += .26, row++){
          if (z < zf) cy += D(onY(y1, [[x0 + .03, z], [x1 - .03, z]]), true);
          a = z <= zf ? y1 : ey1 - (z - ze) / sl; b = z <= zf ? y0 : ey0 + (z - ze) / sl;
          cx += D(onX(x1, [[b + .03, z], [a - .03, z]]), true);
          for (i = 0; i < 4; i++){ var ju = x0 + .2 + R() * (x1 - x0 - .4), jv = y0 + .2 + R() * (y1 - y0 - .4); if (z < zf - .26) jy += D(onY(y1, [[ju, z], [ju, z + .26]]), true); if (z < zf - .26 && i < 2) jx += D(onX(x1, [[jv, z], [jv, z + .26]]), true); }
        }
        for (i = 0; i < 22; i++){ var bu = R(), bv = .56 + Math.floor(R() * 10) * .26; if (i % 2) odd2 += wx(y0 + .1 + bu * (y1 - y0 - .7), y0 + .62 + bu * (y1 - y0 - .7), bv, bv + .26); else odd += wy(x0 + .1 + bu * (x1 - x0 - .7), x0 + .62 + bu * (x1 - x0 - .7), bv, bv + .26); }
        s += F(odd, BRL[0], .6) + F(odd2, BRL[2], .5) + L(cy + jy, .6, INK, .16) + L(cx + jx, .6, INK, .18);
        s += F(wy(x0, x1, 0, .3), CONC.left) + F(wx(y0, y1, 0, .3), CONC.right) + L(D(onY(y1, [[x0, .3], [x1, .3]]), true) + D(onX(x1, [[y0, .3], [y1, .3]]), true), 1);
        /* the windows: the left one finished, with shutters; the right one new in its bare wood frame, the maker's label
           still on the glass */
        var winF = function(wa, wb, frame, shut){
          var g = FO(wy(wa - .12, wb + .12, 2.52, 2.7), CREAM[0], 1) + FO(wy(wa - .08, wb + .08, 1.18, 2.52), frame, 1.2);
          var ww = T.win("y", y1, wa, wb, 1.26, 2.44, { night: n, shutters: shut }); lights += ww.lights;
          return g + ww.s + box(wa - .14, y1, 1.08, wb - wa + .28, .1, .1, { top: sn ? "#FFFFFF" : CREAM[0], left: CREAM[0], right: CREAM[1] }, { sw: 1, si: .7 });
        };
        s += winF(3.35, 4.25, "#FFFDF6", tr.c) + winF(6.75, 7.65, WOOD[0], null);
        if (!n) s += FO(wy(6.81, 7.07, 1.32, 1.56), "#FFFFFF", .6) + L(D(onY(y1, [[6.86, 1.48], [7.02, 1.48]]), true), .8, "#3FA7E0");
        /* the front door, finished: a white frame, two panels, an arched light, a gold tooth for a knocker, a lamp */
        s += FO(wy(4.76, 6.24, 2.62, 2.8), CREAM[0], 1) + FO(wy(4.84, 6.16, 0, 2.62), "#FFFDF6", 1.4) + FO(wy(4.98, 6.02, .14, 2.48), tr.c, 1.3);
        var dg = D(onY(y1, T.archUV(5.16, 5.84, 1.62, 2.34)));
        s += FO(dg, n ? K.lit : K.glassDay, 1.1) + L(D(onY(y1, [[5.5, 1.62], [5.5, 2.34]]), true), .9) + L(wy(5.12, 5.88, .3, .86), .9, tr.s) + L(wy(5.12, 5.88, 1.0, 1.48), .9, tr.s);
        q = P(5.9, y1, 1.24); s += circ(q[0], q[1], 1.1, K.gold, .7);
        q = P(5.5, y1, 1.24); s += T.tinyTooth(q[0], q[1], .42, K.gold);
        if (n){ q = P(5.5, y1, 1.95); lights += T.glowAt(q[0], q[1], 8) + FO(dg, K.lit, 1.1); }
        s += box(4.78, y1, 0, 1.44, .42, .14, { top: sn ? "#FFFFFF" : CONC.top, left: CONC.left, right: CONC.right }, { sw: 1.3, si: .8 });
        var pl = P(6.42, y1 + .06, 2.3), plb = "M" + m(pl[0] - 1.6, pl[1] + 3.4) + " h3.2 l.8 -4 h-4.8 z";
        s += L("M" + m(pl[0], pl[1] - .6) + " v-1.6", 1.6) + FO(plb, n ? K.lit : "#FFF3C4", .9) + FO("M" + m(pl[0] - 3, pl[1] - .6) + " h6 l-3 -2.2 z", "#59647A", .9);
        if (n) lights += T.glowAt(pl[0], pl[1] + 1.6, 9) + FO(plb, K.litHot, .9);
        /* the side wall: a window between the decks, a round vent in the gable */
        s += FO(wx(5.44, 6.56, 2.28, 2.42), CREAM[1], .9) + FO(wx(5.5, 6.5, 1.5, 2.28), "#FFFDF6", 1);
        var sw2 = T.win("x", x1, 5.58, 6.42, 1.58, 2.2, { night: n }); s += sw2.s; lights += sw2.lights;
        s += FO(D(ringX(x1, ym, 4.72, .42, 16)), CREAM[1], 1.1) + FO(D(ringX(x1, ym, 4.72, .3, 14)), "#4A3550", .9) + L(D(onX(x1, [[ym - .26, 4.62], [ym + .26, 4.62]]), true) + D(onX(x1, [[ym - .28, 4.78], [ym + .28, 4.78]]), true), .8, CREAM[1]);
        /* the chimney, on the far side of the ridge */
        s += box(3.45, 4.75, 4.8, .6, .6, 2.1, { top: "#8E4A3A", left: BRL[1], right: BRL[2] });
        var ck = ""; [5.75, 6.05, 6.35, 6.65].forEach(function(zz, k){ ck += D([[3.45, 5.35, zz], [4.05, 5.35, zz]], true) + D([[4.05, 4.75, zz], [4.05, 5.35, zz]], true) + D([[3.75 + (k % 2 ? .14 : -.12), 5.35, zz], [3.75 + (k % 2 ? .14 : -.12), 5.35, zz + .3]], true); });
        s += L(ck, .7, "#7E3A2E", .8) + box(3.37, 4.67, 6.9, .76, .76, .14, { top: sn ? "#FFFFFF" : CONC.top, left: CONC.left, right: CONC.right }, { sw: 1.3, si: .8 });
        /* the roof. Where it is still open you look in at the loft */
        var xo = 4.5, NC = 6, xe = function(k){ return 5.5 - k * .15; };
        s += F(D([sp(xo, 0), sp(ex1, 0), sp(ex1, 1), sp(xo, 1)]), n ? "#4E4350" : "#86705F");
        var jo = ""; [.22, .44, .66, .86].forEach(function(t){ jo += D([sp(xe(Math.min(NC - 1, Math.floor(t * NC))) + .1, t), sp(ex1 - .05, t)], true); });
        s += L(jo, 1, n ? "#3B323E" : "#6B5648", .9);
        /* the slate tiles, laid from the left: each course stops a little short of the one below */
        var tl = [sp(ex0, 0)];
        for (i = 0; i < NC; i++) tl.push(sp(xe(i), i / NC), sp(xe(i), (i + 1) / NC));
        tl.push(sp(ex0, 1));
        s += FO(D(tl), rf[0], 1.6);
        var crs = "", tk = "";
        for (i = 0; i < NC; i++){
          if (i) crs += D([sp(ex0, i / NC), sp(xe(i - 1), i / NC)], true);
          for (a = ex0 + .3 + (i % 2) * .21; a < xe(i) - .12; a += .42) tk += D([sp(a, i / NC), sp(a, (i + 1) / NC)], true);
        }
        s += L(crs, .9, INK, .4) + L(tk, .6, INK, .22);
        if (!sn) s += T.HI(D([sp(ex0 + .5, .12), sp(ex0 + .5, .7)], true), 1.5);
        /* the rafters and the battens across them, the ridge board, the last pair over the gable */
        var wr = sn ? "#FFFFFF" : WOOD[0];
        s += inked(D([[ex1, ym, zr], [ex1, ey0, ze]], true), 1.5, WOOD[1]);
        [1 / 3, 2 / 3].forEach(function(t){ s += inked(D([sp(xe(Math.round(t * NC)) - .02, t), sp(ex1, t)], true), .9, WOOD[1]); });
        [5.95, 6.5, 7.05, 7.6].forEach(function(x){ s += inked(D([sp(x, 0), sp(x, 1)], true), 1.5, WOOD[0]); });
        s += inked(D([sp(ex1, 0), sp(ex1, 1)], true), 1.9, wr);
        s += inked(D([sp(xe(NC - 1) - .1, 1), sp(ex1, 1)], true), 1.9, wr) + inked(D([sp(ex0, 1), sp(xe(NC - 1), 1)], true), 1.7, sn ? "#FFFFFF" : rf[2]);
        /* the blue tarp over the ridge, roped down to the eave */
        var ta = 5.18, tb = 6.72, tt = .4, A = q3(sp(ta, 1)), B = q3(sp(tb, 1)), C = q3(sp(tb + .08, tt)), E = q3(sp(ta - .08, tt + .03));
        var td = "M" + m(A[0], A[1]) + " Q" + m((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 - 3.6) + " " + m(B[0], B[1]) + " L" + m(C[0], C[1]);
        for (i = 1; i <= 3; i++){ var e1 = lerp2(C, E, i / 3), md = lerp2(C, E, (i - .5) / 3); td += " Q" + m(md[0], md[1] + 3.4) + " " + m(e1[0], e1[1]); }
        td += " Z";
        var rope = ""; [[C, tb + .3], [lerp2(C, E, 1 / 3), tb - .42], [lerp2(C, E, 2 / 3), ta + .5], [E, ta - .3]].forEach(function(r){ rope += T.seg(r[0], q3(sp(r[1], 0))); });
        s += L(rope, .9, INK, .8) + FO(td, TARP[0], 1.5);
        s += F("M" + m(B[0], B[1]) + " L" + m(C[0], C[1]) + " L" + m(lerp2(C, E, .3)[0], lerp2(C, E, .3)[1] + 1.4) + " L" + m(lerp2(A, B, .72)[0], lerp2(A, B, .72)[1] - 1) + " Z", TARP[1], .75);
        s += L(T.seg(lerp2(A, B, .34), lerp2(E, C, .3)) + " " + T.seg(lerp2(A, B, .56), lerp2(E, C, .55)), 1.1, TARP[2], .9);
        [C, E, lerp2(C, E, 1 / 3), lerp2(C, E, 2 / 3)].forEach(function(g){ s += circ(g[0], g[1] - .6, .8, "#FFFFFF", .5); });
        if (sn) s += F("M" + m(A[0], A[1]) + " Q" + m((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 - 3.6) + " " + m(B[0], B[1]) + " l" + m(-1.6, 3.4) + " q-4 2.4 -8 -.4 q-4 2.6 -8 -.6 z", "#FFFFFF");
        /* the fascia along the eave */
        s += FO(D([[ex0, ey1, ze], [ex1, ey1, ze], [ex1, ey1, ze - .2], [ex0, ey1, ze - .2]]), sn ? "#FFFFFF" : CREAM[0], 1.2);
        /* the scaffold up the side: steel tubes, two plank decks, guard rails, braces, orange couplers */
        var si = 8.36, so = 9.14, sy = [3.85, 5.35, 6.85, 8.3], zd = [1.7, 3.35], zt = 4.4, PL = { top: sn ? "#F4F8FC" : WOOD[0], left: WOOD[1], right: WOOD[2] };
        var tube = function(p0, p1, w){ return inked(seg3(p0, p1), w || 1.2, n ? "#AEB8C6" : STEEL); };
        var deck = function(dz){
          var g = box(si - .06, sy[0] - .12, dz, so - si + .12, sy[3] - sy[0] + .24, .09, PL, { sw: 1.3, si: .8 }), pk = "";
          [.3, .6].forEach(function(dx){ pk += D([[si - .06 + dx, sy[0] - .12, dz + .09], [si - .06 + dx, sy[3] + .12, dz + .09]], true); });
          return g + L(pk, .6, INK, .4);
        };
        sy.forEach(function(y){ [si, so].forEach(function(x){ var bp = P(x, y, 0); s += ell(bp[0], bp[1], 2.3, 1, "#8E98A3", .7); }); });
        s += box(8.42, 5.62, 0, .64, .96, .1, { top: WOOD[0], left: WOOD[1], right: WOOD[2] }, { sw: 1, si: .7 }) + brickStack(8.46, 5.68, .1, .56, .84, .52, sn);
        sy.forEach(function(y){ s += tube([si, y, 0], [si, y, zd[0]]); });
        s += tube([si, sy[0], zd[0] + .95], [so, sy[0], zd[0] + .95], 1) + deck(zd[0]);
        sy.forEach(function(y){ s += tube([si, y, zd[0] + .09], [si, y, zd[1]]); });
        s += tube([si, sy[0], zd[1] + .95], [so, sy[0], zd[1] + .95], 1) + deck(zd[1]);
        s += brickStack(si + .06, 4.25, zd[1] + .09, .46, .62, .28, sn) + cyl(si + .34, 5.5, zd[1] + .09, .13, zd[1] + .36, .16, "#5FB6E0", "#3F8FC0", "#8E98A3", { sw: 1.1, si: .7 });
        sy.forEach(function(y){ s += tube([si, y, zd[1] + .09], [si, y, zt]); });
        zd.forEach(function(dz){ s += tube([si, sy[3], dz + .95], [so, sy[3], dz + .95], 1); });
        zd.forEach(function(dz){ s += tube([so, sy[0], dz - .06], [so, sy[3], dz - .06], 1.1) + tube([so, sy[0], dz + .95], [so, sy[3], dz + .95], 1.1); });
        s += tube([so, sy[0], .12], [so, sy[1], zd[0] - .12], .9) + tube([so, sy[2], zd[0] - .12], [so, sy[3], .12], .9) + tube([so, sy[1], zd[0] + .12], [so, sy[2], zd[1] - .12], .9);
        sy.forEach(function(y){ s += tube([so, y, 0], [so, y, zt], 1.4); });
        sy.forEach(function(y){ [zd[0] - .06, zd[0] + .95, zd[1] - .06, zd[1] + .95].forEach(function(cz){ var c = P(so, y, cz); s += circ(c[0], c[1], 1.15, K.orange, .6); }); });
        if (sn) zd.forEach(function(dz){ s += L(D([[so, sy[0], dz + .99], [so, sy[3], dz + .99]], true), 1, "#FFFFFF"); });
        /* the builder's sign on the rail: a gold tooth and two lines, no words */
        var sgz = zd[0] + .12;
        s += FO(D(onX(so + .04, rectUV(5.58, 6.62, sgz, sgz + .82))), "#FFFDF6", 1.1) + F(D(onX(so + .04, rectUV(5.58, 6.62, sgz + .64, sgz + .82))), tr.c) + L(D(onX(so + .04, rectUV(5.58, 6.62, sgz, sgz + .82))), 1.1);
        q = P(so + .04, 6.3, sgz + .33); s += T.tinyTooth(q[0], q[1], .5, K.gold);
        s += L(D(onX(so + .04, [[5.7, sgz + .42], [6.02, sgz + .42]]), true) + D(onX(so + .04, [[5.7, sgz + .24], [5.94, sgz + .24]]), true), 1, "#8E98A3");
        /* a string of work lamps under the top rail */
        [4.6, 6.1, 7.6].forEach(function(y){
          var c = P(so + .02, y, zd[1] + .78);
          s += L("M" + m(c[0], c[1] - 1.8) + " v1", .8) + circ(c[0], c[1], 1.3, n ? K.litHot : "#FFF3C4", .7);
          if (n) lights += T.glowAt(c[0], c[1], 8) + circ(c[0], c[1], 1.3, K.litHot, .7);
        });
        /* the ladder up to the first deck */
        var lf = function(x, t){ return [x, 9.04 - .6 * t, 2.55 * t]; }, rg = "";
        for (i = 1; i < 8; i++) rg += seg3(lf(8.5, i / 8), lf(8.94, i / 8)) + " ";
        s += inked(rg, .8, WOOD[1]) + inked(seg3(lf(8.5, 0), lf(8.5, 1)) + " " + seg3(lf(8.94, 0), lf(8.94, 1)), 1.3, WOOD[0]);
        /* the topping-out: a little fir with a red ribbon on the peak, or the Timmy flag */
        q = P(ex1, ym, zr);
        if (u.flag) s += T.flagOn(ex1 - .04, ym, zr - .05, 2.1);
        else s += L("M" + m(q[0], q[1]) + " v-4", 1.6) + T.pine(q[0], q[1] - 2.4, 13, ["#4F9A66", "#3A7F52"], sn) + G("tp-flag", L("M" + m(q[0], q[1] - 9.4) + " q4.4 .6 6.4 4.2", 2.8) + L("M" + m(q[0], q[1] - 9.4) + " q4.4 .6 6.4 4.2", 1.4, K.red));
        if (n) lights += T.firefly(128, 150, .3) + T.firefly(286, 138, 1.4);
        return { body: s, lights: lights };
      }
    }
  };

  /* ------------------------------------------------------------------ the scene: cranes on the skyline -------------- */
  /* the backdrop is drawn as if the land's edge stood near y 150 at the picture's sides (hillScene lifts it 22) */
  var HT = T.HILL_TOP;
  /* a tower crane. x: its mast; base, top: the mast's foot and the jib's height; dir: which way the jib points (1 right);
     jib, cj: the lengths of the jib and the counter-jib; tro: where the trolley rides; hook: how far its line hangs */
  function crane(x, base, top, dir, jib, cj, tro, hook, o, pale){
    var n = o.night, yl = pale ? (n ? "#3D4A80" : o.snow ? "#D9E3EE" : "#B9CADB") : n ? "#C9A63C" : "#F5C62E", yd = pale ? yl : n ? "#8E7426" : "#B98A12", ik = pale ? (n ? "#2F3A6E" : "#93A9C0") : INK, s = "", i, zz = "";
    var rail = function(d, w){ return L(d, w + 1.5, ik) + L(d, w, yl); };
    /* the mast: two rails and its lacing */
    var hgt = base - top, nn = Math.max(3, Math.round(hgt / 7));
    for (i = 0; i < nn; i++){ var ya = base - hgt * i / nn, yb = base - hgt * (i + 1) / nn; zz += "M" + m(x - 2.6, ya) + " L" + m(x + 2.6, yb) + " M" + m(x + 2.6, ya) + " L" + m(x - 2.6, yb) + " "; }
    s += L(zz, .7, pale ? ik : yd) + rail("M" + m(x - 2.6, base) + " V" + f(top) + " M" + m(x + 2.6, base) + " V" + f(top), 1.2);
    /* the jib: a flat bottom chord, a top chord falling to its tip, laced; the counter-jib and its weights */
    var tip = x + dir * jib, ct = x - dir * cj, jz = "", steps = Math.max(4, Math.round(jib / 6));
    for (i = 0; i < steps; i++){ var xa = x + dir * jib * i / steps, xb = x + dir * jib * (i + 1) / steps, ha = 4.2 * (1 - .7 * i / steps), hb = 4.2 * (1 - .7 * (i + 1) / steps); jz += "M" + m(xa, top) + " L" + m((xa + xb) / 2, top - (ha + hb) / 2) + " L" + m(xb, top) + " "; }
    s += L("M" + m(x, top - 13) + " L" + m(x + dir * jib * .62, top - 2.4) + " M" + m(x, top - 13) + " L" + m(ct + dir * 2, top), .7, ik);
    s += L(jz, .7, pale ? ik : yd) + rail("M" + m(x, top - 4.2) + " L" + m(tip, top - 1.3) + " M" + m(x, top) + " H" + f(tip), 1) + rail("M" + m(x, top) + " H" + f(ct), 1.6);
    s += FO("M" + m(ct, top + .8) + " h" + f(dir * 7) + " v6.4 h" + f(-dir * 7) + " z", pale ? yl : n ? "#6E7884" : "#A9B3BE", pale ? 0 : .9) + (pale ? "" : L("M" + m(ct + dir * 2.4, top + .8) + " v6.4 M" + m(ct + dir * 4.7, top + .8) + " v6.4", .6, INK, .6));
    /* the tower head, the slewing ring and the cab */
    s += rail("M" + m(x - 2.6, top) + " L" + m(x, top - 13) + " L" + m(x + 2.6, top), 1);
    if (!pale){
      s += FO("M" + m(x - 4, top) + " h8 v3.4 h-8 z", n ? "#6E7884" : "#8E98A3", .9);
      var cb = "M" + m(x + dir * 3.2, top + 3.4) + " h" + f(dir * 7) + " v6.4 h" + f(-dir * 5.4) + " z", gw = "M" + m(x + dir * 5.4, top + 4.6) + " h" + f(dir * 3.8) + " v3 h" + f(-dir * 3) + " z";
      s += FO(cb, yl, .9) + FO(gw, n ? K.lit : "#CFEFFC", .6);
      if (n) s += circ(x + dir * 7, top + 6, 5, K.glow, 0).replace("/>", ' opacity=".3"/>') + FO(gw, K.litHot, .6);
    }
    /* the trolley, its line and the hook block */
    if (tro){
      var tx = x + dir * tro;
      s += L("M" + m(tx, top + 1.6) + " V" + f(top + hook), .7, ik) + FO("M" + m(tx - 2.4, top + .4) + " h4.8 v2 h-4.8 z", pale ? yl : "#59647A", pale ? 0 : .7);
      if (!pale) s += FO("M" + m(tx - 1.5, top + hook) + " h3 v2.6 h-3 z", "#E5484D", .7);
    }
    /* red lamps at night, on the head and the jib's tip */
    if (n && !pale) [[x, top - 13.6], [tip, top - 2]].forEach(function(r){ s += circ(r[0], r[1], 4.4, "#FF5A4E", 0).replace("/>", ' opacity=".3"/>') + circ(r[0], r[1], 1.4, "#FF6A5E", .5); });
    if (o.snow && !pale) s += L("M" + m(x, top - 4.9) + " L" + m(tip, top - 2) + " M" + m(x, top - .6) + " H" + f(ct), 1, "#FFFFFF");
    return s;
  }
  /* a steel frame going up: red columns and beams, slabs on its lower floors, the first glass in two bays, a cross brace */
  function frame(o){
    var n = o.night, st = n ? "#8E4A52" : "#D2553F", s = "", xs = [48, 60, 72, 84, 96], fl = [138, 126, 114, 102, 90], d = "", i;
    var gl = n ? "#3F5C8A" : "#A9DCF0", cc = n ? "#5A6276" : "#D9D4C8";
    s += F("M48 126 H72 V152 H48 Z", gl) + L("M54 126 V152 M66 126 V152 M48 132 H72 M48 144 H72", .6, INK, .4);
    if (n) s += F("M49 127 h4.4 v4.4 h-4.4 z M61 139 h4.4 v4.4 h-4.4 z M67 127 h4.4 v4.4 h-4.4 z", K.lit, .9);
    fl.slice(0, 3).forEach(function(y){ s += F("M47 " + y + " H97 V" + (y + 2.6) + " H47 Z", cc); });
    fl.forEach(function(y){ d += "M48 " + y + " H96 "; });
    d += "M48 78 H72 ";
    xs.forEach(function(x, k){ d += "M" + x + " 152 V" + (k < 3 ? 78 : 90) + " "; });
    d += "M84 114 L96 102 M96 114 L84 102 M72 102 L84 90 M84 102 L72 90";
    s += L(d, 2.6) + L(d, 1.2, st);
    if (o.snow) s += L("M48 76.8 H72 M72 88.8 H96", 1.2, "#FFFFFF");
    if (n) [[54, 119], [78, 107], [66, 95], [90, 119], [60, 83]].forEach(function(b){ s += circ(b[0], b[1], 4.2, K.glow, 0).replace("/>", ' opacity=".3"/>') + circ(b[0], b[1], 1.1, K.litHot, .4); });
    return s;
  }
  /* a tower half in its glass: a concrete core, clad floors below, open slabs and columns above, rebar on top */
  function tower(o){
    var n = o.night, s = "", cc = n ? ["#6A7288", "#565E74"] : o.snow ? ["#EEF2F6", "#D3DCE6"] : ["#E3DED2", "#C4BDAE"], gl = n ? ["#3F5C8A", "#34507C"] : ["#9FD6EA", "#7FC2DC"], y, x, d = "", lit = "";
    s += FO("M316 152 V74 H330 V152 Z", cc[1], 1.1) + L("M319 74 v-6 M323 74 v-7.4 M327 74 v-6", .9);
    /* the open floors */
    for (y = 84; y <= 117; y += 11) d += "M300 " + y + " H344 V" + (y + 2.4) + " H300 Z ";
    s += L("M301.5 86 V128 M312 86 V128 M334 86 V128 M342.5 86 V128", 1.6, n ? "#7A8298" : "#B5AD9E") + FO(d, cc[0], .9);
    /* the glass: three floors, and a start on the fourth */
    s += FO("M300 128 H344 V152 H300 Z", gl[0], 1.1) + F("M322 128 H344 V152 H322 Z", gl[1], .7) + FO("M300 117 H322 V128 H300 Z", gl[0], 1.1);
    for (x = 305.5; x < 344; x += 5.5) d = (x === 305.5 ? "" : d) + "M" + f(x) + " " + (x < 322 ? 117 : 128) + " V152 ";
    s += L(d + "M300 128 H344 M300 139 H344", .6, INK, .45);
    if (!n) s += L("M303 148 L311 131 M326 150 L331 140", 1.4, "#FFFFFF", .5);
    if (n){ [[301, 130], [312, 141], [317.5, 119], [328.5, 130], [334, 141], [306.5, 141], [339.5, 130]].forEach(function(w){ lit += "M" + w[0] + " " + w[1] + " h3.6 v7 h-3.6 z "; }); s += F(lit, K.lit, .9); [[307, 112], [338, 101], [306, 90]].forEach(function(b){ s += circ(b[0], b[1], 4.2, K.glow, 0).replace("/>", ' opacity=".3"/>') + circ(b[0], b[1], 1.1, K.litHot, .4); }); }
    if (o.snow) s += L("M300 83 H316 M330 83 H344", 1.2, "#FFFFFF");
    return s;
  }
  /* a mesh site fence along the crest of the land, from xa to xb */
  function fence(o, xa, xb){
    var s = "", x, top = "", post = "", hatch = "", n = o.night, h = 9.4, mesh = [];
    for (x = xa; x <= xb + .1; x += 3) mesh.push([x, HT(x) - h]);
    for (x = xb; x >= xa - .1; x -= 3) mesh.push([x, HT(x) + 1.4]);
    s += F(D2(mesh), n ? "#C9D2E6" : "#FFFFFF", n ? .14 : .3);
    for (x = xa; x <= xb + .1; x += 3.5) hatch += "M" + m(x, HT(x) + 1.2) + " L" + m(x + 3.5, HT(x + 3.5) - h + .8) + " ";
    for (x = xa; x <= xb + .1; x += 14){ post += "M" + m(x, HT(x) + 3) + " V" + f(HT(x) - h - 1.4) + " "; if (x + 14 <= xb + .1) top += "M" + m(x, HT(x) - h) + " L" + m(x + 14, HT(x + 14) - h) + " M" + m(x, HT(x) - .4) + " L" + m(x + 14, HT(x + 14) - .4) + " "; }
    s += L(hatch, .5, INK, .3) + L(top, 1, n ? "#8E98A8" : "#8E98A3") + L(post, 2.6) + L(post, 1.2, n ? "#AEB8C6" : "#D3DAE1");
    for (x = xa; x <= xb + .1; x += 14) s += FO("M" + m(x - 2.6, HT(x) + 4.4) + " h5.2 v-2 h-5.2 z", n ? "#8A8478" : "#C9C1B4", .8);
    if (o.snow) s += L(top.replace(/ M[^M]*$/, ""), .9, "#FFFFFF", .9);
    return s;
  }
  /* a cone in screen space, for the props */
  function cone2(x, y, k, o){
    var c = o.night ? ["#C96A2A", "#A8521C"] : ["#FF8A2A", "#E0600E"];
    return FO("M" + m(x - 4.6 * k, y) + " l" + m(4.6 * k, 2.2 * k) + " " + m(4.6 * k, -2.2 * k) + " " + m(-4.6 * k, -2.2 * k) + " z", c[1], 1) +
      FO("M" + m(x - 3 * k, y - .2 * k) + " L" + m(x - .7 * k, y - 11 * k) + " h" + f(1.4 * k) + " L" + m(x + 3 * k, y - .2 * k) + " Q" + m(x, y + 1.6 * k) + " " + m(x - 3 * k, y - .2 * k) + " Z", c[0], 1.1) +
      F("M" + m(x - 2.1 * k, y - 4 * k) + " L" + m(x - 1.5 * k, y - 6.8 * k) + " h" + f(3 * k) + " L" + m(x + 2.1 * k, y - 4 * k) + " Q" + m(x, y - 3 * k) + " " + m(x - 2.1 * k, y - 4 * k) + " Z", o.night ? "#D9DDE6" : "#FFFFFF") + (o.snow ? ell(x, y - 10.8 * k, 1.4 * k, .8 * k, "#FFFFFF", 0) : "");
  }
  function tread(d, col, op){ return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="3.4" stroke-dasharray="1.5 2.3" stroke-linecap="butt" opacity="' + op + '"/>'; }
  var scenes = {
    "crane-skyline": T.hillScene({
      note: "Bare earth and gravel with tire tracks and a site fence; behind it tower cranes, a steel frame going up and a tower half in its glass, the city pale in the late light. At night the cranes carry red lamps",
      path: "stones", treeKind: "round", lamp: "post", skirt: "sand", grade: ["#FFD9A0", .07],
      ground: function(o){ return o.snow ? ["#F7FBFF", "#E8F0F8", "#D6E4F1", "#BCD2E6"] : o.night ? ["#9A8C74", "#8C7E67", "#7C6F5A", "#5E5344"] : ["#EAD4A6", "#DEC491", "#CCAE7B", "#A5875A"]; },
      sky: function(o){
        if (o.night) return T.bands(["#131A48", "#1A2456", "#232F66", "#2D3B76", "#394886", "#4A5796"], 0, 150) + T.moon(176, 30) + T.starField(63, 26, 104);
        return T.bands(["#8CC9EE", "#A3D5F0", "#BEE0EE", "#DDE9DE", "#F7E6C4", "#FCD9A8"], 0, 150) + T.sun(176, 30) + T.cloud(226, 15, .55);
      },
      far: function(o){
        var n = o.night, sn = o.snow, s = "", hz = n ? ["#2A356C", "#323E78"] : sn ? ["#E6EDF5", "#D6E0EB"] : ["#CFE0EA", "#BBD0DF"], d = "M0 190", lit = "";
        /* the city, pale in the haze */
        [[0, 20, 122], [20, 14, 108], [34, 12, 128], [46, 10, 116], [108, 14, 118], [122, 16, 100], [138, 12, 122], [150, 18, 110], [168, 14, 126], [182, 20, 104], [202, 16, 120], [218, 18, 96], [236, 14, 116], [250, 16, 106], [266, 12, 124], [278, 18, 112], [340, 14, 118], [354, 20, 102], [374, 26, 122]].forEach(function(b, k){
          d += " V" + b[2] + " H" + (b[0] + b[1]);
          if (n) for (var wy = b[2] + 5; wy < 140; wy += 7) if ((k + wy) % 3 === 0) lit += "M" + (b[0] + 3 + (wy % 2) * 4) + " " + wy + " h2 v2.6 h-2 z ";
        });
        s += F(d + " V190 Z", hz[0]) + L(d.replace("M0 190", "M0 122"), .9, INK, .22) + (n ? F(lit, "#FFE08A", .7) : "");
        s += F("M0 150 Q60 132 130 142 Q200 128 270 140 Q340 130 400 146 V200 H0 Z", hz[1]);
        /* a far crane in the haze, then the two sites */
        s += crane(262, 152, 86, 1, 22, 9, 13, 9, o, true);
        s += frame(o) + crane(104, 152, 48, -1, 58, 22, 34, 18, o) + L("M70 68.6 L62 73.6 M70 68.6 L78 73.6", .7) + inked("M59 74.4 H81", 1.4, n ? "#8E4A52" : "#D2553F");
        s += tower(o) + crane(288, 152, 60, 1, 68, 22, 35, 9, o) + FO("M319.4 71.6 h7.2 l-1.4 5 h-4.4 z", n ? "#6E7884" : "#A9B3BE", .8);
        return s;
      },
      landExtra: function(o){
        var c = o.snow ? "#9FB6CC" : o.night ? "#4E4538" : "#8E7450", s = "";
        s += tread("M44 216 Q92 212 124 244 Q142 262 150 282", c, .5) + tread("M44 227 Q86 225 113 250 Q129 266 135 282", c, .5);
        s += tread("M356 212 Q318 220 296 247 Q282 264 278 282", c, .45) + tread("M356 224 Q326 231 309 253 Q297 268 293 282", c, .45);
        return s + fence(o, 44, 128) + fence(o, 272, 356);
      },
      flat: function(o, on){
        if (o.snow) return T.scatter(211, 12, on, function(sx, sy){ return ell(sx, sy, 3, 1.2, "#DCEAF6", 0); }).join("");
        var st = o.night ? ["#B0A690", "#8A806C"] : ["#F4E8CC", "#BFA57A", "#D9D2C4"];
        return T.scatter(211, 44, on, function(sx, sy, i){ return ell(sx, sy, 1 + (i % 3) * .5, .7 + (i % 2) * .3, st[i % st.length], i % 4 ? 0 : .5); }).join("") +
          T.scatter(212, 9, on, function(sx, sy){ return L("M" + m(sx - 4, sy) + " q4 -1.6 8 0", 1, o.night ? "#5E5344" : "#B99A6C", .8); }).join("") +
          T.scatter(213, 7, on, function(sx, sy){ return T.tuft(sx, sy, o.night ? "#5E7A54" : "#9DBB6A", .7); }).join("");
      },
      props: function(o, on){
        var n = o.night;
        return T.scatter(214, 9, on, function(sx, sy, i, R, x, y){
          var s, k = i % 4;
          if (k === 0) s = ell(sx + 3, sy + 1, 11, 3, "#000", 0, .12) + cone2(sx - 4, sy, 1, o) + cone2(sx + 6, sy + 2, .85, o);
          else if (k === 1){
            /* a heap of gravel */
            var g = o.snow ? ["#F4F8FC", "#D6E2EE"] : n ? ["#8E8A86", "#6E6A68"] : ["#CFC8BC", "#A8A092"];
            s = ell(sx, sy + 1, 13, 3.4, "#000", 0, .12) + FO("M" + m(sx - 12, sy + 1) + " Q" + m(sx - 6, sy - 10) + " " + m(sx - 1, sy - 11) + " Q" + m(sx + 6, sy - 10) + " " + m(sx + 12, sy + 1) + " Q" + m(sx, sy + 5) + " " + m(sx - 12, sy + 1) + " Z", g[0], 1.3) +
              F("M" + m(sx, sy - 11) + " Q" + m(sx + 6, sy - 10) + " " + m(sx + 12, sy + 1) + " Q" + m(sx + 6, sy + 3) + " " + m(sx + 3, sy + 3.2) + " Q" + m(sx + 4, sy - 5) + " " + m(sx, sy - 11) + " Z", g[1], .8) + L("M" + m(sx - 6, sy - 3) + " h1.4 M" + m(sx - 2, sy - 6) + " h1.4 M" + m(sx - 4, sy + 1) + " h1.4 M" + m(sx + 1, sy - 1) + " h1.4", 1.2, g[1]);
          } else if (k === 2){
            /* three concrete pipes, stacked */
            var pc = n ? ["#9A968E", "#5E5A60"] : ["#DCD7CC", "#7E7884"];
            s = ell(sx, sy + 1, 12, 3, "#000", 0, .12);
            [[-5, -4], [5, -4], [0, -11.4]].forEach(function(c){ s += circ(sx + c[0], sy + c[1], 4.9, pc[0], 1.2) + circ(sx + c[0], sy + c[1], 2.9, pc[1], .8); });
            if (o.snow) s += ell(sx, sy - 16, 4, 1.4, "#FFFFFF", 0);
          } else {
            /* survey stakes with a flutter of tape */
            s = L("M" + m(sx - 7, sy) + " v-9 M" + m(sx + 1, sy + 2) + " v-9 M" + m(sx + 9, sy) + " v-9", 2.8) + L("M" + m(sx - 7, sy) + " v-9 M" + m(sx + 1, sy + 2) + " v-9 M" + m(sx + 9, sy) + " v-9", 1.3, n ? "#B99A6C" : WOOD[0]) +
              L("M" + m(sx - 7, sy - 7.6) + " L" + m(sx + 1, sy - 5.6) + " L" + m(sx + 9, sy - 7.6), 2.6) + L("M" + m(sx - 7, sy - 7.6) + " L" + m(sx + 1, sy - 5.6) + " L" + m(sx + 9, sy - 7.6), 1.4, n ? "#C96A2A" : "#FF8A2A");
          }
          return { x: x, y: y, s: s };
        });
      }
    })
  };

  /* ------------------------------------------------------------------ the yard -------------------------------------- */
  var LAMP = [2.86, 1.3, 1.34], DRUM = [2.27, .9, 1.5], PIV = [1.98, 1.16, 1.2];
  /* the mixer's drum, in screen units round its middle, its mouth up and to the left */
  function drumArt(o){
    var s = "", c = ["#FF9A3D", "#E06A12", "#FFC08A"];
    s += FO("M-6.2 -10 C-9.6 -5 -10.4 3 -7 8.4 Q0 13.4 7 8.4 C10.4 3 9.6 -5 6.2 -10 Z", c[0], 1.5);
    s += F("M2 -10 H6.2 C9.6 -5 10.4 3 7 8.4 Q4.4 10.6 1.4 11 C5 5 5.4 -3 2 -10 Z", c[1], .8);
    s += L("M-9.8 .2 Q0 5.4 9.8 .2 M-9.6 2.6 Q0 7.8 9.6 2.6", 1, INK, .7) + L("M-6 1.9 l-.3 2.3 M-2.6 3.3 l-.1 2.3 M1 3.6 l.1 2.3 M4.6 2.9 l.3 2.3", .8, INK, .7);
    s += L("M-5.4 -8 Q-7.6 -4 -7.4 -.6", 1.5, "#FFFFFF", .6);
    s += ell(0, -10, 6.2, 2.7, c[2], 1.3) + ell(0, -9.8, 4.6, 1.8, "#3B3442", 0) + F("M-4.3 -9.4 Q0 -7 4.3 -9.4 Q2 -8 0 -8 Q-2 -8 -4.3 -9.4 Z", "#B9BEC6");
    if (o.snow) s += F("M-5.6 -11.4 Q0 -14 5.6 -11.4 Q0 -12.4 -5.6 -11.4 Z", "#FFFFFF");
    return s;
  }
  /* the digger's boom, stick and bucket, in the plane of the boom (ya to yb), with its rams */
  function boomArt(o){
    var s = "", ya = 1.0, yb = 1.3, ba = .8, bb = 1.52, sv = o.night ? "#AEB8C6" : "#DCE2E8", i;
    var ram = function(p0, p1, y){ var a = P(p0[0], y, p0[1]), b = P(p1[0], y, p1[1]), md = lerp2(a, b, .56); return inked(T.seg(a, b), .8, sv) + inked(T.seg(a, md), 1.5, o.night ? "#6E7884" : "#8E98A3"); };
    /* the boom's ram, behind it; the boom; the stick's ram on its back */
    s += ram([2.28, .96], [2.5, 1.98], yb - .34);
    s += slabY([[1.84, 1.12], [2.16, 1.0], [2.6, 2.34], [3.02, 2.72], [2.92, 2.98], [2.26, 2.62]], ya, yb, YEL, 1.5);
    s += ram([2.36, 2.82], [2.82, 3.14], yb - .1);
    /* the stick, reaching forward and down */
    s += slabY([[2.72, 3.18], [2.98, 3.06], [3.52, 1.56], [3.3, 1.48]], ya + .03, yb - .03, YEL, 1.5);
    s += ram([3.14, 2.86], [3.52, 1.84], yb - .02);
    /* the bucket, open to the front: its shell, the dark inside, four white teeth on its lip */
    var bk = [[3.68, 1.36], [3.2, 1.56], [3.0, 1.18], [3.08, .8], [3.52, .58]];
    s += slabY(bk, ba, bb, YEL, 1.5);
    s += FO(D([[3.67, ba + .06, 1.3], [3.67, bb - .06, 1.3], [3.525, bb - .06, .64], [3.525, ba + .06, .64]]), "#3B3442", 1);
    for (i = 0; i < 4; i++){ var ty = ba + .1 + (bb - ba - .2) * (i + .5) / 4; s += FO(D([[3.52, ty - .075, .6], [3.52, ty + .075, .6], [3.76, ty, .36]]), "#FFFFFF", .9); }
    /* the pins */
    [[2.0, 1.16, yb], [2.9, 2.88, yb], [3.38, 1.52, bb]].forEach(function(pn){ var c = P(pn[0], pn[2], pn[1]); s += circ(c[0], c[1], 1.3, "#59647A", .7); });
    if (o.snow) s += L(D([[2.3, ya + .1, 2.66], [2.9, ya + .1, 2.99]], true), 1.4, "#FFFFFF");
    return s;
  }
  var yard = {
    "traffic-cones": {
      note: "Three orange cones with white bands in front of a striped sawhorse barrier, an amber warning lamp on its end", spot: [3.3, 3.45],
      egg: { n: "The traffic cones", does: "the warning lamp flashes and the middle cone bounces", say: "Careful, wet cement! Kidding. It's only toothpaste." }, anim: "tp-pop 2.6s",
      move: { ".tp-hop": "tp-boing .52s ease-in-out 4" },
      draw: function(o){
        var n = o.night, sn = o.snow, s = ell.apply(null, P(1.85, 1.9, 0).concat([30, 11, "#1B2A3A", 0, .1])), wh = n ? "#D9DDE6" : "#FFFDF6", st = "", u;
        var leg = function(x, ys){ return inked(seg3([x, 1.3, 1.2], [x, ys, 0]), 1.6, wh); };
        /* the sawhorse: its far legs, the striped board and the rail under it, its near legs */
        s += leg(.72, .9) + leg(2.86, .9);
        s += box(.5, 1.24, .74, 2.6, .1, .46, { top: sn ? "#FFFFFF" : "#FFFDF6", left: wh, right: "#C9CED6" }, { sw: 1.4, si: .8 });
        for (u = .56; u < 2.7; u += .52) st += D(onY(1.345, [[u, .76], [u + .24, .76], [u + .5, 1.18], [u + .26, 1.18]]));
        s += F(st, n ? "#D9742A" : "#FF8A2A") + L(D(onY(1.345, rectUV(.5, 3.1, .74, 1.2))), 1.2);
        s += box(.62, 1.26, .3, 2.36, .07, .16, { top: "#FFB673", left: n ? "#D9742A" : "#FF8A2A", right: "#C9500A" }, { sw: 1.2, si: .7 });
        s += leg(.72, 1.72) + leg(2.86, 1.72);
        /* the warning lamp on the barrier's end */
        var lp = q3(LAMP);
        s += cyl(LAMP[0], LAMP[1], 1.2, .13, LAMP[2], .13, "#59647A", "#3E4756", "#6E7884", { sw: 1.1, si: .7 }) + T.dome(LAMP[0], LAMP[1], LAMP[2], .17, .2, n ? K.litHot : "#FFC23A", n ? K.lit : "#E89A12", { sw: 1.2 });
        if (sn) s += ell(lp[0], lp[1] - 3.4, 2, .9, "#FFFFFF", 0);
        /* the cones: one by the far end, two in front, the middle one a hopper */
        s += trafficCone(.62, 2.5, .92, sn);
        s += '<g class="tp-hop" style="transform-box:fill-box;transform-origin:50% 100%">' + trafficCone(1.72, 2.86, 1.08, sn) + "</g>";
        s += trafficCone(2.86, 2.36, .96, sn);
        return s;
      },
      lights: function(){ var lp = q3(LAMP); return T.glowAt(lp[0], lp[1] - 1.6, 10); },
      bits: function(){
        var lp = q3(LAMP), x = lp[0], y = lp[1] - 1.8, hop = P(1.72, 2.86, 1.2), s = "";
        s += '<g class="tp-twinkle" style="animation-duration:.6s;animation-timing-function:steps(1,end)">' + circ(x, y, 9, "#FFB020", 0).replace("/>", ' opacity=".34"/>') + circ(x, y, 3.2, "#FFF3C4", .6) +
          L("M" + m(x - 8, y - 4) + " l-3.4 -1.8 M" + m(x, y - 9) + " v-3.8 M" + m(x + 8, y - 4) + " l3.4 -1.8 M" + m(x - 10, y + 2) + " h-3.6 M" + m(x + 10, y + 2) + " h3.6", 1.5, "#FFB020") + "</g>";
        return s + L("M" + m(hop[0] - 7, hop[1] - 2) + " q-2.4 3 0 6 M" + m(hop[0] + 7, hop[1] - 2) + " q2.4 3 0 6", 1.2, INK, .7);
      }
    },
    "cement-mixer": {
      note: "A little orange drum mixer on wheels, a green wheelbarrow of fresh mix and a sand pile with a shovel in it", spot: [3.35, 3.45],
      egg: { n: "The cement mixer", does: "the drum rattles round and blobs of cement fly out", say: "Round and round for two minutes. Sounds like brushing to me." }, anim: "tp-sparks 2.2s ease-out",
      move: { ".tp-drum": "tp-shake .28s linear 8" },
      draw: function(o){
        var n = o.night, sn = o.snow, s = ell.apply(null, P(1.85, 1.95, 0).concat([31, 11, "#1B2A3A", 0, .1])), tire = ["#3B3442", "#59647A"], gy = n ? "#AEB8C6" : STEEL, c, mx = .55, my = -.35;
        var wheel = function(x, Y, zc, r, hub){ var h = P(x, Y, zc); return FO(D(ringY(Y, x, zc, r, 18)), tire[0], 1.2) + FO(D(ringY(Y, x, zc, r * .52, 12)), hub, .8) + circ(h[0], h[1], .9, INK); };
        var M = function(x, y, z){ return [x + mx, y + my, z]; };
        /* the mixer, at the back: its far wheel, the frame and the stand, the motor box, the yoke, the drum, the hand wheel
           that tips it */
        s += wheel(.92 + mx, .82 + my, .3, .3, ORG.left);
        s += inked(seg3(M(2.46, .98, .38), M(2.6, .9, 0)) + " " + seg3(M(2.46, 1.52, .38), M(2.6, 1.6, 0)), 1.6, gy);
        s += box(1.2 + mx, 1.06 + my, .3, 1.3, .38, .12, { top: "#6E7884", left: "#59647A", right: "#3E4756" }, { sw: 1.2, si: .7 });
        s += inked(seg3(M(1.72, .78, .4), M(1.72, .78, 1.42)), 1.8, gy);
        s += box(.62 + mx, .92 + my, .34, .66, .66, .66, ORG, { sw: 1.4, si: .9 }) + L(D(onY(1.58 + my, [[.72 + mx, .5], [1.18 + mx, .5]]), true) + D(onY(1.58 + my, [[.72 + mx, .64], [1.18 + mx, .64]]), true) + D(onY(1.58 + my, [[.72 + mx, .78], [1.18 + mx, .78]]), true), .9, INK, .55);
        s += wheel(.92 + mx, 1.7 + my, .3, .3, ORG.left);
        c = q3(DRUM);
        s += '<g class="tp-drum" style="transform-origin:' + f(c[0]) + "px " + f(c[1]) + 'px"><g transform="translate(' + m(c[0], c[1]) + ') rotate(-34)">' + drumArt(o) + "</g></g>";
        s += inked(seg3(M(1.72, 1.74, .4), M(1.72, 1.74, 1.42)), 1.8, gy);
        var hr = D(ringY(1.8 + my, 1.72 + mx, 1.42, .25, 14)), hw = P(1.72 + mx, 1.8 + my, 1.42);
        s += L(hr, 2.8) + L(hr, 1.2, gy) + L(seg3(M(1.47, 1.8, 1.42), M(1.97, 1.8, 1.42)) + " " + seg3(M(1.72, 1.8, 1.17), M(1.72, 1.8, 1.67)), .8, INK, .8) + circ(hw[0], hw[1], 1.2, "#59647A", .7);
        /* the sand pile, a shovel standing in it */
        var sd = sn ? ["#F7FBFF", "#DCEAF6"] : n ? ["#C9B88E", "#A8966C"] : ["#F3DDA6", "#D9BC7C"], sp = P(.7, 2.75, 0), x = sp[0], y = sp[1];
        s += FO("M" + m(x - 11, y + .6) + " Q" + m(x - 6, y - 9) + " " + m(x - .6, y - 10.4) + " Q" + m(x + 6, y - 9) + " " + m(x + 11, y + .6) + " Q" + m(x, y + 5) + " " + m(x - 11, y + .6) + " Z", sd[0], 1.4);
        s += F("M" + m(x - .6, y - 10.4) + " Q" + m(x + 6, y - 9) + " " + m(x + 11, y + .6) + " Q" + m(x + 6, y + 2.6) + " " + m(x + 3, y + 3) + " Q" + m(x + 4, y - 5) + " " + m(x - .6, y - 10.4) + " Z", sd[1], .8);
        s += L("M" + m(x - 6, y - 2) + " h1.2 M" + m(x - 3, y - 6) + " h1.2 M" + m(x - 4, y + 1.4) + " h1.2 M" + m(x + 1, y - 1.6) + " h1.2", 1.1, sd[1]);
        s += inked("M" + m(x - 3.4, y - 7.4) + " L" + m(x - 8.6, y - 22.6), 1.5, WOOD[1]) + inked("M" + m(x - 11.4, y - 23.2) + " l5 -1.8", 1.5, WOOD[1]) + FO("M" + m(x - 5.6, y - 9.2) + " l4.6 -1.6 l1 5 q-2.2 2 -4.4 1.4 z", n ? "#8E98A8" : "#B9C2CC", 1);
        /* the wheelbarrow, side on: a deep green tray of gray mix, its wheel out in front, two legs under the back and two
           wooden handles with dark grips */
        var gn = { top: "#8FD6A6", left: "#4FA36A", right: "#35804E" }, tx0 = 1.8, tx1 = 3.05, ty0 = 2.2, ty1 = 2.96, zt = 1.02, zb = .44, bx0 = 2.1, bx1 = 2.8, by0 = 2.35, by1 = 2.81, HND = "#C98A4B", wy = (ty0 + ty1) / 2;
        s += inked(seg3([bx0 + .06, by0, zb], [bx0 - .06, by0 - .05, 0]), 1.4, gy);
        s += inked(seg3([tx0 + .08, ty0 + .05, zt - .08], [1.22, ty0 + .02, 1.1]), 1.6, HND);
        s += FO(D([[tx1, ty0, zt], [tx1, ty1, zt], [bx1, by1, zb], [bx1, by0, zb]]), gn.right, 1.3) + FO(D([[tx0, ty1, zt], [tx1, ty1, zt], [bx1, by1, zb], [bx0, by1, zb]]), gn.left, 1.3);
        s += inked(seg3([bx1 - .04, wy, zb], [3.22, wy, .35]), 1.5, gy) + wheel(3.22, wy, .35, .35, "#EEF2F6");
        s += FO(D([[tx0, ty0, zt], [tx1, ty0, zt], [tx1, ty1, zt], [tx0, ty1, zt]]), gn.top, 1.3);
        var ml = P(tx0 + .13, ty1 - .09, zt), mr = P(tx1 - .13, ty0 + .09, zt), mn = P(tx1 - .1, ty1 - .07, zt), mc = P((tx0 + tx1) / 2, wy, zt);
        s += FO("M" + m(ml[0], ml[1]) + " Q" + m(mc[0] - .6, mc[1] - 8.6) + " " + m(mr[0], mr[1]) + " Q" + m(mn[0], mn[1]) + " " + m(ml[0], ml[1]) + " Z", sn ? "#F4F8FC" : n ? "#9A9FA8" : "#B9BEC6", 1.1) + L("M" + m(mc[0] - 3.2, mc[1] - 2.4) + " q2.2 -1.8 4.6 -.6", .9, "#FFFFFF", .8);
        s += inked(seg3([bx0 + .06, by1, zb], [bx0 - .06, by1 + .05, 0]), 1.4, gy);
        s += inked(seg3([tx0 + .08, ty1 - .05, zt - .08], [1.22, ty1 - .02, 1.1]), 1.6, HND) + L(seg3([1.3, ty1 - .02, 1.085], [1.22, ty1 - .02, 1.1]) + " " + seg3([1.3, ty0 + .02, 1.085], [1.22, ty0 + .02, 1.1]), 3.2, "#3B3442");
        return s;
      },
      bits: function(){
        var c = q3(DRUM), x = c[0] - 6.4, y = c[1] - 9.6, s = "";
        [[-7, -6, 2.2], [-12, -1, 1.7], [-2, -11, 1.9], [-15, -9, 1.4], [4, -8, 1.5], [-8, -15, 1.3]].forEach(function(b){ s += circ(x + b[0], y + b[1], b[2], "#B9BEC6", .7); });
        return s + L("M" + m(c[0] + 11, c[1] - 9) + " q4 5 1 11 M" + m(c[0] - 13, c[1] + 6) + " q-3 -5 0 -10", 1.3, INK, .7);
      }
    },
    "digger": {
      note: "A yellow excavator on tracks: a cab with big windows, an amber beacon, a jointed boom and a bucket with four white teeth, over a pile of dirt", spot: [3.3, 3.5],
      egg: { n: "The yellow digger", does: "the boom dips for a bite, dirt flies and the exhaust puffs", say: "Dig in! My bucket has teeth too. I checked: no cavities." }, anim: "tp-sparks 2.2s ease-out",
      move: { ".tp-boom": "tp-aim .9s ease-in-out 3" },
      draw: function(o){
        var n = o.night, sn = o.snow, s = ell.apply(null, P(1.75, 1.75, 0).concat([33, 12, "#1B2A3A", 0, .1])), i, c, tk = stadium(.2, 2.42, .02, .64, 6);
        var dirt = sn ? ["#F4F8FC", "#D6E2EE", "#B9CCDD"] : n ? ["#8A6A50", "#6E5340", "#57402F"] : ["#B98559", "#96683F", "#7A5232"];
        var track = function(ya, yb){
          var g = slabY(tk, ya, yb, DRK, 1.5), tr = "", x;
          for (x = .62; x < 2.2; x += .2) tr += D([[x, ya, .64], [x, yb, .64]], true);
          [-60, -25, 10, 45].forEach(function(dg){ var a = dg * Math.PI / 180; tr += D([[2.11 + Math.cos(a) * .31, ya, .33 + Math.sin(a) * .31], [2.11 + Math.cos(a) * .31, yb, .33 + Math.sin(a) * .31]], true); });
          g += L(tr, .8, "#1E1D26", .8) + L(D(onY(yb, stadium(.3, 2.32, .12, .54, 6))), .9, "#1E1D26", .7);
          [[.51, .2], [2.11, .2]].forEach(function(w){ g += FO(D(ringY(yb, w[0], .33, w[1], 14)), "#8E98A3", .9) + FO(D(ringY(yb, w[0], .33, .08, 8)), "#3B3442", .5); });
          [.92, 1.31, 1.7].forEach(function(wx){ g += FO(D(ringY(yb, wx, .21, .12, 10)), "#6E7884", .8); });
          if (sn) g += L(D([[.7, (ya + yb) / 2, .65], [2.0, (ya + yb) / 2, .65]], true), 1.6, "#FFFFFF");
          return g;
        };
        /* a little dirt where the bucket will bite */
        c = P(3.36, 1.2, 0); s += FO(T.lumps(c[0], c[1], 8, 7, 7, .5), dirt[1], 1.1);
        /* the undercarriage: the far track, the turntable, the near track */
        s += track(.68, 1.04) + box(.8, 1.04, .2, 1.1, .9, .3, DBOX, { sw: 1.3, si: .8 }) + cyl(1.36, 1.48, .5, .44, .72, .44, "#6E7884", "#59647A", "#8E98A3", { sw: 1.3, si: .8 }) + track(1.94, 2.3);
        /* the house: the engine cover and counterweight behind, the deck the boom stands on */
        s += box(.22, .8, .72, 1.08, 1.4, .82, YBOX);
        s += FO(D(onY(2.2, rectUV(.3, 1.22, .84, 1.04))), "#3B3442", .9) + L(D(onY(2.2, [[.36, 1.24], [1.14, 1.24]]), true) + D(onY(2.2, [[.36, 1.36], [1.14, 1.36]]), true), .9, INK, .5);
        c = P(.76, 2.2, .94); s += T.tinyTooth(c[0], c[1] - .1, .34, "#FFFFFF");
        s += L(D([[.3, .8, 1.54], [1.3, .8, 1.54]], true), 1, INK, .35);
        s += cyl(.56, 1.14, 1.54, .075, 2.0, .075, "#59647A", "#3E4756", "#26252E", { sw: 1.2, si: .7 }) + cyl(.56, 1.14, 2.0, .11, 2.07, .11, "#59647A", "#3E4756", "#26252E", { sw: 1.1, si: .7 });
        s += box(1.3, .8, .72, 1.02, .74, .46, YBOX);
        /* the boom, the stick and the bucket: they dip while the egg plays */
        c = q3(PIV);
        s += '<g class="tp-boom" style="transform-origin:' + f(c[0]) + "px " + f(c[1]) + 'px">' + boomArt(o) + "</g>";
        /* the cab: yellow posts round big windows, a dark roof and an amber beacon */
        var cx0 = 1.36, cx1 = 2.32, cy0 = 1.5, cy1 = 2.2, cz0 = .72, cz1 = 1.98, gls = n ? K.lit : "#CFEFFC";
        s += box(cx0, cy0, cz0, cx1 - cx0, cy1 - cy0, cz1 - cz0, YBOX);
        var wl = D(onY(cy1, [[cx0 + .1, 1.2], [cx1 - .1, 1.2], [cx1 - .1, cz1 - .12], [cx0 + .26, cz1 - .12], [cx0 + .1, cz1 - .3]])), wr = D(onX(cx1, rectUV(cy0 + .1, cy1 - .1, 1.06, cz1 - .12)));
        s += FO(wl, gls, 1.1) + FO(wr, n ? K.lit : "#BFE7FA", 1.1) + L(D(onY(cy1, [[1.84, 1.2], [1.84, cz1 - .12]]), true), 1) + L(D(onY(cy1, [[cx0 + .1, .84], [cx1 - .1, .84], [cx1 - .1, 1.12], [cx0 + .1, 1.12]])), .8, INK, .45);
        if (!n) s += T.HI(D(onY(cy1, [[1.52, 1.72], [1.7, 1.4]]), true), 1.4) + L(D(onY(cy1, [[2.0, 1.2], [2.1, 1.52]]), true), 1.4, "#3B3442");
        c = P(1.78, cy1, .98); s += circ(c[0], c[1], .8, "#3B3442");
        s += box(cx0 - .06, cy0 - .06, cz1, cx1 - cx0 + .12, cy1 - cy0 + .12, .09, { top: sn ? "#FFFFFF" : "#625E6E", left: "#4A4754", right: "#35323E" }, { sw: 1.3, si: .8 });
        s += cyl(1.62, 1.8, cz1 + .09, .09, cz1 + .14, .09, "#59647A", "#3E4756", "#6E7884", { sw: 1, si: .6 }) + T.dome(1.62, 1.8, cz1 + .14, .11, .14, n ? K.litHot : "#FFC23A", n ? K.lit : "#E89A12", { sw: 1.1 });
        /* the dirt pile it has dug so far */
        c = P(2.98, 2.5, 0);
        s += FO("M" + m(c[0] - 12, c[1] + .8) + " Q" + m(c[0] - 7, c[1] - 8) + " " + m(c[0] - 2, c[1] - 9.6) + " Q" + m(c[0] + .6, c[1] - 11.4) + " " + m(c[0] + 3, c[1] - 9.2) + " Q" + m(c[0] + 8, c[1] - 7) + " " + m(c[0] + 12, c[1] + .8) + " Q" + m(c[0], c[1] + 5.6) + " " + m(c[0] - 12, c[1] + .8) + " Z", dirt[0], 1.4);
        s += F("M" + m(c[0] + .6, c[1] - 11) + " Q" + m(c[0] + 8, c[1] - 7) + " " + m(c[0] + 12, c[1] + .8) + " Q" + m(c[0] + 7, c[1] + 3) + " " + m(c[0] + 4, c[1] + 3.6) + " Q" + m(c[0] + 5, c[1] - 4) + " " + m(c[0] + .6, c[1] - 11) + " Z", dirt[1], .85);
        s += L("M" + m(c[0] - 6, c[1] - 2) + " h1.4 M" + m(c[0] - 2, c[1] - 6) + " h1.4 M" + m(c[0] - 4, c[1] + 1.6) + " h1.4 M" + m(c[0] + 1, c[1] - 1.4) + " h1.4", 1.2, dirt[2]);
        s += ell(c[0] - 15, c[1] + 2.4, 2.2, 1.4, dirt[0], .8) + ell(c[0] + 14, c[1] + 4, 1.8, 1.2, dirt[1], .8);
        return s;
      },
      lights: function(){
        var w = P(1.84, 2.2, 1.5), b = P(1.62, 1.8, 2.26);
        return T.glowAt(w[0], w[1], 10) + T.glowAt(b[0], b[1], 6);
      },
      bits: function(){
        var bk = P(3.62, 1.16, .5), ex = P(.56, 1.14, 2.1), bc = P(1.62, 1.8, 2.26), s = "";
        [[2, 3, 2], [7, -2, 1.6], [-4, 5, 1.5], [10, 4, 1.3], [4, -7, 1.3], [-8, 0, 1.2]].forEach(function(d){ s += circ(bk[0] + d[0], bk[1] + d[1], d[2], "#96683F", .7); });
        s += FO(T.lumps(ex[0] - 1, ex[1] - 6, 3.6, 21, 7), "#FFFFFF", .9) + FO(T.lumps(ex[0] - 4, ex[1] - 13, 4.6, 23, 7), "#FFFFFF", .9) + FO(T.lumps(ex[0] + 1, ex[1] - 21, 5.4, 25, 8), "#FFFFFF", .9);
        return s + '<g class="tp-twinkle" style="animation-duration:.5s;animation-timing-function:steps(1,end)">' + circ(bc[0], bc[1], 6.4, "#FFB020", 0).replace("/>", ' opacity=".4"/>') + "</g>";
      }
    }
  };

  /* ------------------------------------------------------------------ the outfits ----------------------------------- */
  /* Timmy's box: 200 x 262, y from -30; his eyes at y 84, his smile from 101 to 116, his body's edge at 110 runs from
     x 50.6 to 149.4 and its hem (HEM) round the bottom of the crown to 157 */
  var HEM = "Q149.6 121 146.6 131 Q140 132 135 143 Q120 156 100 157 Q80 156 65 143 Q60 132 53.4 131 Q50.4 121 50.6 110";
  var RJ = ' stroke-linejoin="round"', O4r = O4 + RJ, O3r = O3 + RJ, O2r = O2 + RJ, O14 = O2.replace("2.2", "1.4") + RJ;
  var ln = function(d, col, w, op){ return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (op ? ' opacity="' + op + '"' : "") + "/>"; };
  var tool = function(d, col, w){ return ln(d, INK, w + 3.2) + ln(d, col, w); };
  /* a hard hat: the brim, the shell, the ridge down its middle and a rib each side. c: [shell, shade, ridge] */
  function hardHat(c, extra){
    return p("M41 51 Q100 39 159 51 Q162 60 150 63.4 Q100 76 50 63.4 Q38 60 41 51 Z", c[1], O4r) +
      p("M52 55 C45 20 68 -3 100 -3 C132 -3 155 20 148 55 Q100 67 52 55 Z", c[0], O4r) +
      '<path d="M127 3.6 C146 13 153 34 148 55 Q138 58.4 127 60.4 C134 41 134 21 127 3.6 Z" fill="' + c[1] + '" opacity=".6"/>' +
      p("M90.6 -2 Q100 -6.4 109.4 -2 L111.4 58 Q100 61 88.6 58 Z", c[2], O3r) +
      ln("M72 5.4 Q62.6 28 64 56.6 M128 5.4 Q137.4 28 136 56.6", INK, 2.2, .5) + ln("M60.6 34 Q63.4 16 78 7", "#FFFFFF", 3.2, .75) + ln("M54 58.6 Q100 71 146 58.6", INK, 1.6, .45) + (extra || "");
  }
  var hemY = function(x){ return 157 - .0114 * (x - 100) * (x - 100); };
  var outfits = {
    "hard-hat": {
      note: "A yellow hard hat: a ridge down the middle, a brim and a little tooth on the front",
      top: hardHat(["#FFD23F", "#E8AE1C", "#FFE27A"], T.tinyTooth(100, 34, 1.5, "#FFFFFF")),
      say: ["Hard hat on. Enamel is the hardest thing in the body, but why risk it?", "Safety first. Then flossing. Then more safety.", "This is a hard hat area. And a hard tooth area."]
    },
    "hi-vis-vest": {
      note: "An orange high-visibility vest with lime-edged silver bands: one round the middle, one over each shoulder",
      face: (function(){
        var s = p("M50.6 110 Q66 116.4 81 116 L100 131 L119 116 Q134 116.4 149.4 110 " + HEM + " Z", "#FF8A1F", O3r);
        s += '<path d="M119 116 Q134 116.4 149.4 110 Q149.6 121 146.6 131 Q140 132 135 143 Q126 151.4 114 155 Q121 136 119 116 Z" fill="#E0680C" opacity=".7"/>';
        /* the band round the middle, then the two down the front */
        s += p("M53 124.6 Q100 141 147 124.6 L146.6 134 Q100 151 53.4 134 Z", "#D8F23C", O2r) + ln("M54.6 129.4 Q100 146 145.4 129.4", "#EEF2F6", 3.6) + ln("M54.6 129.4 Q100 146 145.4 129.4", "#AEB8C3", .8, .7);
        [1, -1].forEach(function(k){
          var X = function(v){ return f(100 + k * v); };
          s += p("M" + X(36.6) + " 114.4 L" + X(25.4) + " 116 L" + X(24.6) + " " + f(hemY(124.6) - .4) + " L" + X(34.6) + " " + f(hemY(134.6) - .4) + " Z", "#D8F23C", O2r) + ln("M" + X(31) + " 116.6 L" + X(29.8) + " " + f(hemY(129.8) - 2.4), "#EEF2F6", 3.6) + ln("M" + X(31) + " 116.6 L" + X(29.8) + " " + f(hemY(129.8) - 2.4), "#AEB8C3", .8, .7);
        });
        /* the zip, and the vest's edge again over the bands */
        s += ln("M100 131 V156.4", INK, 1.8) + p("M97.6 132.6 h4.8 v5 h-4.8 z", "#AEB8C3", O14);
        return s + '<path d="M50.6 110 Q66 116.4 81 116 L100 131 L119 116 Q134 116.4 149.4 110 ' + HEM + ' Z" fill="none" ' + O3r + "/>";
      })(),
      say: ["High visibility. Low cavities.", "You can see this vest from across the site. Plaque you have to look for.", "Bright vest, bright smile. It's the uniform."]
    },
    "tool-belt": {
      note: "A leather tool belt with a wrench, a tape measure and a hammer in its loops, a rolled blueprint under his arm, and the site manager's white hard hat with a pencil tucked behind it",
      /* the blueprint, rolled, under his arm: a few white lines of a plan show on the outside */
      back: '<g transform="translate(34 122) rotate(40)">' + p("M-32 -7.4 H30 V7.4 H-32 Z", "#3F7FD0", O3r) + '<path d="M-32 2.4 H30 V7.4 H-32 Z" fill="#2B5FA8" opacity=".7"/>' +
        ln("M-18 -3.6 h10 v5 h-10 z M-8 -1 h6 M2 -4 v7 M2 -.6 h8", "#FFFFFF", 1.1, .85) + ln("M-25 -7 V7", "#E8C98F", 2.4) +
        '<ellipse cx="-32" cy="0" rx="3.6" ry="7.4" fill="#FFFDF6" ' + O2 + "/>" + ln("M-32 -4 q2 4 0 8 M-33.4 -1.6 q1 1.6 0 3.2", "#3F7FD0", 1.1) + "</g>",
      face: (function(){
        var LE = ["#B9743A", "#8E5226", "#D9995E"], s = "";
        /* the wrench, standing in the left pouch */
        s += tool("M71 138 L68.6 117", "#C9D2DA", 3.4) + p("M62.4 117.4 Q61 108.4 67 106.6 L67.6 111.6 L71.4 111.2 L70.8 106.2 Q76.6 107 76 116 Q69 119.4 62.4 117.4 Z", "#C9D2DA", O2r);
        /* the hammer through its loop on the right: the head above the belt, the handle hanging down */
        s += tool("M137.4 124 L140.6 151", "#D9AE6E", 3.6) + p("M127 117.6 Q125.4 112 131 111.4 L146 110 L147.4 119.4 L140 120.2 L139.6 117 L134 117.6 Q133 121.6 128.6 121 Z", "#8E98A3", O2r) + ln("M130 114 L144 112.6", "#FFFFFF", 1.2, .6);
        /* the belt, a pouch each side of the buckle */
        s += p("M52 121.6 Q100 138.6 148 121.6 L147.6 130.6 Q100 148 52.4 130.6 Z", LE[0], O3r) + ln("M54.6 124.4 Q100 141 145.4 124.4", LE[2], 1, .9);
        s += p("M61 131.4 L84 138.6 L82.6 153 Q73 152 66.4 144.6 Q62 139 61 131.4 Z", LE[1], O2r) + p("M60.4 130.6 L84.6 138 L84 143.4 L61.6 136.4 Z", LE[0], O14) + '<circle cx="72.6" cy="138.4" r="1.5" fill="#F2C94C" ' + O14.replace("1.4", "1") + "/>";
        s += p("M92.6 134.4 h14.8 v10.4 h-14.8 z", "#F2C94C", O2r) + p("M96.4 137.2 h7.2 v4.8 h-7.2 z", LE[0], O14.replace("1.4", "1"));
        /* the tape measure, clipped on: yellow, its tab out */
        s += p("M111.4 136.6 L125.4 133 Q127.6 132.6 128 134.8 L129.6 146 Q129.8 148.2 127.6 148.8 L115.4 152 Q113.2 152.4 112.8 150.2 Z", "#FFD23F", O2r) + '<circle cx="120.4" cy="142.4" r="3.6" fill="#3B3442"/><circle cx="120.4" cy="142.4" r="1.3" fill="#FFD23F"/>' + p("M128.8 144.6 l5.4 -1 .6 3.4 -5.4 1 z", "#EEF2F6", O14.replace("1.4", "1")) + ln("M114.4 138.6 L122 136.6", "#FFFFFF", 1.4, .7);
        /* the hammer's loop, over the handle */
        return s + ln("M133.6 128.4 Q139 132.4 143.4 126.6", INK, 4.2) + ln("M133.6 128.4 Q139 132.4 143.4 126.6", LE[1], 2);
      })(),
      top: tool("M139 52 L168 33", "#FFD23F", 4) + p("M166.4 30.2 L174.6 28.6 L170 36 Z", "#F2D29A", O14) + ln("M172.6 29.8 l2 -.4", INK, 2) + ln("M143 49.4 L147 46.8", "#E07090", 4) +
        hardHat(["#FFFDF6", "#D3DAE1", "#FFFFFF"], ln("M53.4 49 Q100 61.4 146.6 49", "#3F7FD0", 3.4) + T.tinyTooth(100, 30, 1.5, "#F2C94C")),
      say: ["Measure twice, brush twice. Every day.", "Hammer, wrench, tape measure. The floss is in the other pocket.", "The plan calls for thirty-two teeth. Build them to last."]
    }
  };

  return { k: "buildsite", homes: homes, scenes: scenes, yard: yard, outfits: outfits };
}
