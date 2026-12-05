/* The Ballpark collection of Timmy's place (tools/figures/site/sets.mjs, COLLECTIONS, lists its eight pieces; the shop's
   catalog has the same rows). One self-contained function: the build hands it the kit's tools (place.mjs, TOOLS) and
   pastes its source into tools/preview/design/place.js, so it may use nothing from outside itself but T.
   Structure: packs/thanksgiving.mjs.

   An old-time ballpark, our own: no team's colors and logo, no letters and no numbers anywhere (the scoreboard's panels
   are blank tiles and rows of bulbs, the pennants are plain).
   - home clubhouse:          a red-brick clubhouse with arched windows, green trim, pennants on poles along the roofline,
                              a ticket window under a striped awning by the door and a gold tooth on its arched parapet
   - scene ballpark-lights:   a mowed outfield in stripes, a warning track and the green outfield wall along the far edge,
                              the bleachers behind it and two tall light towers that blaze at night; a foul pole stands
                              where the tree would
   - outfit baseball-cap:     a red cap with a button on top and a little tooth on the front
   - outfit catchers-mitt:    a big round leather catcher's mitt on his hand, a ball in the pocket
   - outfit pinstripes:       a white pinstripe jersey with a tooth patch, a navy cap and a bat on his shoulder
   - yard popcorn-cart:       a red-and-white striped popcorn wagon, a glass case of popcorn and a kettle, spoked wheels;
                              egg: kernels pop up out of the top
   - yard batting-cage:       a netted cage with home plate and a little pitching machine; egg: the machine's wheel spins,
                              a ball shoots out and is hit away over the net
   - yard scoreboard:         an old green scoreboard on short legs, blank inning tiles, rows of bulbs, a clock on top;
                              egg: its bulbs light up a tooth and little fireworks go up for a home run
   Plain popcorn only (no caramel corn, candy or soda): Timmy is a tooth. No ids, gradients, filters, text, images or
   emoji: flat fills and ink outlines. */
export function pack(T){
  var K = T.K, P = T.P, D = T.D, D2 = T.D2, f = T.f, F = T.F, O = T.O, L = T.L, FO = T.FO, G = T.G, circ = T.circ, ell = T.ell, box = T.box, cyl = T.cyl, INK = T.INK;
  var p = T.p, O2 = T.O2, O3 = T.O3, onY = T.onY, onX = T.onX, rectUV = T.rectUV, archUV = T.archUV;
  var BRICK = ["#C4533F", "#9E3F31"], BRICKL = ["#D9735C", "#B85A47"], TRIM = { c: "#2E7D4F", s: "#225E3B" }, CREAM = ["#F4ECD8", "#DCD1B8"];
  var RED = ["#D9483B", "#B5382E"], NAVY = ["#2B3A67", "#1F2A4D"], GOLD = ["#F2C94C", "#C9971C"], WHT = "#FFFDF6", LEATHER = ["#B06A33", "#8A4E22", "#D9965A"];
  var WALLG = ["#2F6B47", "#245539"], STEEL = ["#B9C3CC", "#8E98A3", "#5E6A78"];
  function m(x, y){ return f(x) + " " + f(y); }
  /* a drawing made in screen units laid flat on a wall: face "y" (the wall turned left, y = pl) or "x" (turned right,
     x = pl), its origin at (u, v) on that wall, its x along the wall and its y down it */
  function onWall(face, pl, u, v, svg, k){
    var c = face === "y" ? P(u, pl, v) : P(pl, u, v);
    return '<g transform="matrix(' + (face === "y" ? ".866 .5" : ".866 -.5") + " 0 1 " + m(c[0], c[1]) + ')">' + (k ? '<g transform="scale(' + k + ')">' + svg + "</g>" : svg) + "</g>";
  }
  /* points round a circle on a wall plane (face "y": the plane y = pl, u along x; face "x": x = pl, u along y) */
  function ring(face, pl, uc, vc, r, n, a0, a1){
    var out = [], k = n || 24, s0 = a0 == null ? 0 : a0, s1 = a1 == null ? 360 : a1;
    for (var i = 0; i <= k; i++){ if (i === k && s1 - s0 >= 360) break; var t = (s0 + (s1 - s0) * i / k) * Math.PI / 180, uu = uc + Math.cos(t) * r, vv = vc + Math.sin(t) * r; out.push(face === "y" ? [uu, pl, vv] : [pl, uu, vv]); }
    return out;
  }
  /* a line in two strokes, ink under color */
  function rod(d, w, col){ return L(d, w + 1.6) + L(d, w, col); }
  /* a baseball in screen space: white, two red seams with their stitches */
  function ball(x, y, r, sw){
    var k = r / 5, st = "";
    [-1, 1].forEach(function(sd){ for (var i = -2; i <= 2; i++){ var yy = y + i * 1.5 * k, xx = x + sd * (2.9 - Math.abs(i) * .38) * k; st += "M" + m(xx - 1 * k, yy - .5 * k) + " l" + m(2 * k, 1 * k); } });
    return circ(x, y, r, "#FFFFFF", sw == null ? 1 : sw) + L("M" + m(x - 2.6 * k, y - 4.2 * k) + " q" + m(1.9 * k, 4.2 * k) + " 0 " + f(8.4 * k) + " M" + m(x + 2.6 * k, y - 4.2 * k) + " q" + m(-1.9 * k, 4.2 * k) + " 0 " + f(8.4 * k), Math.max(.6, .9 * k), "#D9483B") +
      (r > 3.4 ? L(st, Math.max(.4, .55 * k), "#D9483B") : "");
  }
  /* a plain pennant on a short pole, flying to the right (screen units, b: the pole's foot) */
  function pennant(b, col, band, h){
    h = h || 10;
    var x = b[0], y = b[1], t = y - h;
    return L("M" + m(x, y) + " V" + f(t - .6), 2.6) + L("M" + m(x, y) + " V" + f(t - .6), 1.1, "#D5DBE1") + circ(x, t - 1.2, 1.25, GOLD[0], .7) +
      FO("M" + m(x + .6, t) + " Q" + m(x + 5.4, t + 1.2) + " " + m(x + 10.6, t + 3.1) + " Q" + m(x + 5.4, t + 4.6) + " " + m(x + .6, t + 6.2) + " Z", col, .9) +
      F("M" + m(x + .6, t + .1) + " L" + m(x + 2.5, t + .5) + " L" + m(x + 2.5, t + 5.7) + " L" + m(x + .6, t + 6.1) + " Z", band);
  }
  /* a ticket in screen units round 0 0: notched ends and a perforation */
  function ticket(w, h, col){
    var a = w / 2, b = h / 2, r = h * .22;
    return FO("M" + m(-a, -b) + " H" + f(a) + " V" + f(-r) + " A" + m(r, r) + " 0 0 0 " + m(a, r) + " V" + f(b) + " H" + f(-a) + " V" + f(r) + " A" + m(r, r) + " 0 0 0 " + m(-a, -r) + " Z", col, .7) +
      L("M" + m(a * .42, -b + .5) + " V" + f(b - .5), .6, "#FFFFFF", .9);
  }

  /* ------------------------------------------------------------------ the home: a brick clubhouse ------------------ */
  var homes = {
    "clubhouse": {
      note: "A red-brick ballpark clubhouse: arched windows, green trim, pennants along the roofline, a ticket window by the door and a gold tooth on top",
      ups: ["flag", "paint"], upn: { flag: "A Timmy flag on the roof", paint: "Trim paint: the cornice, the window frames, the doors and the awning" },
      door: [5.5, 8.6], brush: [7.55, 9.15], statue: [3.15, 9.55], spots: { door: [6.45, 10.25] }, h: 8.2,
      eaves: [[2.42, 8.78, 5.2], [8.58, 8.78, 5.2]], foot: [2.6, 3.0, 8.4, 8.6], base: [[2.6, 8.6], [8.4, 8.6], [8.4, 3.0]], block: [2.4, 2.7, 8.8, 9.0],
      draw: function(o){
        var u = o.up || {}, n = o.night, sn = o.snow, s = "", lights = "", i, q, z;
        var tr = (o.paint && o.paint !== "cream" && T.BOLD[o.paint]) || TRIM;
        var x0 = 2.6, x1 = 8.4, y0 = 3.0, y1 = 8.6, zw = 5.2, zp = zw + .5, R = T.rng(41);
        var wy = function(a, b, c, d){ return D(onY(y1, rectUV(a, b, c, d))); }, wx = function(a, b, c, d){ return D(onX(x1, rectUV(a, b, c, d))); };
        /* the walls and the flat roof */
        s += box(x0, y0, 0, x1 - x0, y1 - y0, zw, { top: sn ? "#F4F8FC" : "#6C6670", left: BRICK[0], right: BRICK[1] });
        /* brick courses, a few bricks a shade off, the stone footing */
        var cy = "", cx = "", odd = "", odd2 = "";
        for (z = .7; z < zw - .45; z += .3){ cy += D(onY(y1, [[x0 + .04, z], [x1 - .04, z]]), true); cx += D(onX(x1, [[y0 + .04, z], [y1 - .04, z]]), true); }
        for (i = 0; i < 34; i++){
          var bu = R(), bv = .7 + Math.floor(R() * 14) * .3, side = i % 2;
          if (side) odd2 += wx(y0 + .1 + bu * (y1 - y0 - .5), y0 + .4 + bu * (y1 - y0 - .5), bv, bv + .3);
          else odd += wy(x0 + .1 + bu * (x1 - x0 - .5), x0 + .4 + bu * (x1 - x0 - .5), bv, bv + .3);
        }
        s += F(odd, i % 3 ? "#D06650" : "#B04634", .55) + F(odd2, "#87362A", .5) + L(cy, .6, INK, .14) + L(cx, .6, INK, .16);
        s += F(wy(x0, x1, 0, .42), "#D8D0C0") + F(wx(y0, y1, 0, .42), "#B5AC9C") + L(D(onY(y1, [[x0, .42], [x1, .42]]), true) + D(onX(x1, [[y0, .42], [y1, .42]]), true), 1);
        /* the string course between the floors */
        s += F(wy(x0, x1, 2.98, 3.16), CREAM[0]) + F(wx(y0, y1, 2.98, 3.16), CREAM[1]) + L(D(onY(y1, [[x0, 2.98], [x1, 2.98]]), true) + D(onX(x1, [[y0, 2.98], [y1, 2.98]]), true) + D(onY(y1, [[x0, 3.16], [x1, 3.16]]), true) + D(onX(x1, [[y0, 3.16], [y1, 3.16]]), true), .8);
        /* an arched window in a green frame, a ring of lighter brick round its arch, a keystone and a sill */
        var arch = function(face, pl, a, b, v0, v1){
          var on = face === "y" ? onY : onX, g = "", r = (b - a) / 2, c = (a + b) / 2, vs = v1 - r, k;
          var outer = [], inner = [];
          for (k = 0; k <= 10; k++){ var t = Math.PI * k / 10; outer.push([c + Math.cos(t) * (r + .2), vs + Math.sin(t) * (r + .2)]); inner.unshift([c + Math.cos(t) * (r + .06), vs + Math.sin(t) * (r + .06)]); }
          g += FO(D(on(pl, outer.concat(inner))), face === "y" ? BRICKL[0] : BRICKL[1], .9);
          for (k = 2; k < 10; k += 2){ var t2 = Math.PI * k / 10; g += L(D(on(pl, [[c + Math.cos(t2) * (r + .06), vs + Math.sin(t2) * (r + .06)], [c + Math.cos(t2) * (r + .2), vs + Math.sin(t2) * (r + .2)]]), true), .6, INK, .55); }
          g += FO(D(on(pl, archUV(a - .07, b + .07, v0 - .05, v1 + .07))), face === "y" ? tr.c : tr.s, 1.1);
          var w = T.win(face, pl, a, b, v0, v1, { night: n, arch: true }); g += w.s; lights += w.lights;
          g += FO(D(on(pl, [[c - .08, v1 + .04], [c + .08, v1 + .04], [c + .11, v1 + .24], [c - .11, v1 + .24]])), face === "y" ? CREAM[0] : CREAM[1], .8);
          g += FO(D(on(pl, rectUV(a - .13, b + .13, v0 - .16, v0 - .04))), face === "y" ? CREAM[0] : CREAM[1], .8);
          if (sn) g += F(D(on(pl, rectUV(a - .13, b + .13, v0 - .06, v0 - .02))), "#FFFFFF");
          return g;
        };
        /* the side wall: two floors of arched windows */
        [[3.55, 4.45], [5.2, 6.1], [6.85, 7.75]].forEach(function(t){ s += arch("x", x1, t[0], t[1], .85, 2.55) + arch("x", x1, t[0] + .08, t[1] - .08, 3.42, 4.62); });
        /* the front, upstairs: three arched windows */
        [[2.98, 3.82], [5.08, 5.92], [7.18, 8.02]].forEach(function(t){ s += arch("y", y1, t[0], t[1], 3.42, 4.62); });
        /* downstairs right of the door: a big arched window */
        s += arch("y", y1, 6.82, 7.98, .85, 2.6);
        /* the ticket window left of the door: a brass grille, a counter, a ticket waiting, a striped awning, a ticket sign */
        s += FO(wy(3.16, 4.46, .86, 2.18), tr.c, 1.3) + FO(wy(3.26, 4.36, .96, 2.08), n ? K.lit : "#3B3040", 1);
        if (!n) s += F(wy(3.26, 4.36, .96, 1.24), "#574A5C");
        var gr = ""; for (i = 1; i < 6; i++) gr += D(onY(y1, [[3.26 + i * .183, 1.38], [3.26 + i * .183, 2.08]]), true);
        s += L(gr + D(onY(y1, [[3.26, 1.38], [4.36, 1.38]]), true), 1, "#C9A44A");
        s += box(3.14, y1, .8, 1.34, .26, .08, { top: CREAM[0], left: CREAM[0], right: CREAM[1] }, { sw: 1.1, si: .7 });
        q = P(3.95, y1 + .13, .88); s += '<g transform="translate(' + m(q[0], q[1] - 1.2) + ') rotate(-24)">' + ticket(4.6, 2.4, "#E5484D") + "</g>";
        if (n){ q = P(3.81, y1, 1.5); lights += T.glowAt(q[0], q[1], 8) + FO(wy(3.26, 4.36, .96, 2.08), K.lit, 1) + L(gr + D(onY(y1, [[3.26, 1.38], [4.36, 1.38]]), true), 1, "#C9A44A"); }
        var awn = function(a, b){
          var zt = 2.5, zb = 2.24, yo = y1 + .48, nn = 5, ww = (b - a) / nn, g = "", k;
          for (k = 0; k < nn; k++) g += F(D([[a + k * ww, y1, zt], [a + (k + 1) * ww, y1, zt], [a + (k + 1) * ww, yo, zb], [a + k * ww, yo, zb]]), k % 2 ? WHT : tr.c);
          if (sn) g += F(D([[a, y1, zt], [b, y1, zt], [b, y1 + .3, zt - .16], [a, y1 + .3, zt - .16]]), "#FFFFFF");
          g += O(D([[a, y1, zt], [b, y1, zt], [b, yo, zb], [a, yo, zb]]), 1.3) + FO(D([[b, y1, zt], [b, yo, zb], [b, yo, zb - .22], [b, y1, zb - .04]]), tr.s, 1.1);
          for (k = 0; k < nn; k++){ var A = P(a + k * ww, yo, zb), B = P(a + (k + 1) * ww, yo, zb); g += FO("M" + m(A[0], A[1]) + " L" + m(B[0], B[1]) + " L" + m(B[0], B[1] + 2) + " Q" + m((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 4.8) + " " + m(A[0], A[1] + 2) + " Z", k % 2 ? WHT : tr.c, .9); }
          return g;
        };
        s += awn(3.06, 4.56);
        s += FO(wy(3.4, 4.22, 2.6, 2.9), CREAM[0], .9) + onWall("y", y1, 3.81, 2.75, ticket(6.2, 2.6, "#E5484D"));
        /* the door: a stone surround, green double doors with windows, a fanlight, a step */
        s += FO(D(onY(y1, archUV(4.7, 6.3, 0, 2.98))), CREAM[0], 1.4) + FO(D(onY(y1, archUV(4.84, 6.16, 0, 2.84))), tr.c, 1.4);
        s += FO(D(onY(y1, archUV(4.94, 6.06, 2.2, 2.76))), n ? K.lit : K.glassDay, 1);
        var fan = ""; [45, 90, 135].forEach(function(a){ var t = a * Math.PI / 180; fan += D(onY(y1, [[5.5, 2.2], [5.5 + Math.cos(t) * .56, 2.2 + Math.sin(t) * .56]]), true); });
        s += L(fan, .8) + L(D(onY(y1, [[4.84, 2.18], [6.16, 2.18]]), true), 1.4) + L(D(onY(y1, [[5.5, .05], [5.5, 2.18]]), true), 1.1);
        s += FO(wy(4.98, 5.38, 1.32, 1.96), n ? K.lit : K.glassDay, .9) + FO(wy(5.62, 6.02, 1.32, 1.96), n ? K.lit : K.glassDay, .9);
        s += L(wy(4.98, 5.38, .3, 1.06) + wy(5.62, 6.02, .3, 1.06), .7, INK, .5);
        [5.4, 5.6].forEach(function(t){ q = P(t, y1, 1.16); s += circ(q[0], q[1], .9, GOLD[0], .6); });
        s += FO(D(onY(y1, [[5.42, 2.86], [5.58, 2.86], [5.62, 3.04], [5.38, 3.04]])), CREAM[0], .8);
        if (n){ q = P(5.5, y1, 2.4); lights += T.glowAt(q[0], q[1], 7) + FO(D(onY(y1, archUV(4.94, 6.06, 2.2, 2.76))), K.lit, 1) + L(fan, .8); }
        s += box(4.72, y1, 0, 1.56, .42, .15, { top: sn ? "#FFFFFF" : "#E6E1EA", left: K.stone, right: K.stoneShade }, { sw: 1.3, si: .8 });
        /* the cornice: a green band, cream dentils under it */
        var dn = "", dn2 = "";
        for (i = 0; i < 19; i++){ var du = x0 + .14 + i * .305; dn += wy(du, du + .14, zw - .54, zw - .4); }
        for (i = 0; i < 18; i++){ var dv = y0 + .14 + i * .305; dn2 += wx(dv, dv + .14, zw - .54, zw - .4); }
        s += F(dn, CREAM[0]) + F(dn2, CREAM[1]) + L(dn + dn2, .5, INK, .6);
        s += FO(wy(x0, x1, zw - .36, zw), tr.c, 1.1) + FO(wx(y0, y1, zw - .36, zw), tr.s, 1.1) + L(D(onY(y1, [[x0, zw - .2], [x1, zw - .2]]), true) + D(onX(x1, [[y0, zw - .2], [y1, zw - .2]]), true), .6, "#FFFFFF", .4);
        /* the roof: the back parapets, a vent, the flag */
        var par = { top: sn ? "#FFFFFF" : CREAM[0], left: BRICK[0], right: BRICK[1] };
        s += box(x0, y0, zw, .16, y1 - y0, .5, par, { sw: 1.3, si: .8 }) + box(x0, y0, zw, x1 - x0, .16, .5, par, { sw: 1.3, si: .8 });
        /* rooftop bleachers at the back, three steps of green seats facing the front */
        var bc = { top: sn ? "#FFFFFF" : "#C9D1D9", left: "#E3E7EB", right: STEEL[1] };
        [[1.62, 0], [1.08, .3], [.54, .6]].forEach(function(t){
          var yf = 3.18 + t[0], zt = zw + t[1] + .3;
          s += box(3.0, 3.18, zw + t[1], 4.55, t[0], .3, bc, { sw: 1.3, si: .8 });
          if (!sn) s += FO(D([[3.08, yf - .3, zt], [7.47, yf - .3, zt], [7.47, yf - .1, zt], [3.08, yf - .1, zt]]), n ? "#2F5A48" : "#3F8A5A", .7);
        });
        if (sn) s += ell.apply(null, P(5.6, 6.6, zw).concat([12, 3, "#FFFFFF", 0]));
        if (u.flag) s += T.flagOn(7.9, 3.45, zw, 2.5);
        /* the front parapets */
        s += box(x1 - .16, y0, zw, .16, y1 - y0, .5, par, { sw: 1.3, si: .8 }) + box(x0, y1 - .16, zw, x1 - x0, .16, .5, par, { sw: 1.3, si: .8 });
        /* the arched parapet over the door: its coping, a green roundel with a baseball in it, the gold tooth on top */
        var outerA = ring("y", y1, 5.5, zw + .8, 1.03, 14, 0, 180), backA = ring("y", y1 - .16, 5.5, zw + .8, 1.03, 14, 0, 180).reverse();
        s += FO(D(outerA.concat(backA)), sn ? "#FFFFFF" : CREAM[1], 1.1);
        s += FO(D(onY(y1, archUV(4.47, 6.53, zp - .02, zw + 1.83, 14))), sn ? "#FFFFFF" : CREAM[0], 1.3) + FO(D(onY(y1, archUV(4.6, 6.4, zp - .02, zw + 1.7, 14))), BRICK[0], 1.1);
        var pb = ""; for (z = zp + .22; z < zw + 1.6; z += .28) pb += D(onY(y1, [[4.62, z], [6.38, z]]), true);
        s += L(pb, .5, INK, .12);
        s += onWall("y", y1 + .01, 5.5, zw + .95, circ(0, 0, 6.6, tr.c, 1.1) + ball(0, 0, 4.6, 1));
        if (n){ var bl = ""; for (i = 0; i < 10; i++){ var ba = i / 10 * Math.PI * 2; bl += circ(Math.cos(ba) * 8.4, Math.sin(ba) * 8.4, 1, "#FFF3C4", .5); } lights += onWall("y", y1 + .01, 5.5, zw + .95, bl); q = P(5.5, y1, zw + .95); lights += T.glowAt(q[0], q[1], 9); }
        q = P(5.5, y1 - .08, zw + 1.83);
        s += ell(q[0], q[1] - .6, 3, 1.3, CREAM[1], 1) + T.tinyTooth(q[0], q[1] - 2 - 5.1 * 1.25, 1.25, GOLD[0]) + L("M" + m(q[0] - 3, q[1] - 13.6) + " q.6 -1.6 2 -1.8", 1, "#FFFFFF", .85);
        if (n) lights += T.glowAt(q[0], q[1] - 8, 7);
        /* pennants along the roofline, back to front */
        var cols = [[RED[0], WHT], [NAVY[0], GOLD[0]], [GOLD[0], RED[0]], [TRIM.c, WHT], [WHT, NAVY[0]]], pn = [];
        [4.35, 5.35, 6.4, 7.45].forEach(function(y){ pn.push([x1 - .08, y]); });
        [2.85, 3.62, 7.3, 8.08].forEach(function(x){ pn.push([x, y1 - .08]); });
        pn.sort(function(a, b){ return a[0] + a[1] - b[0] - b[1]; }).forEach(function(t, k){ var c = cols[k % cols.length]; s += pennant(P(t[0], t[1], zp), c[0], c[1]); });
        if (n) lights += T.firefly(128, 150, .3) + T.firefly(280, 132, 1.4);
        return { body: s, lights: lights };
      }
    }
  };

  /* ------------------------------------------------------------------ the scene: the ballpark under the lights ----- */
  var HT = T.HILL_TOP;
  /* a light tower: a lattice mast and a bank of lamps on top (screen units: x its middle, y the bank's top) */
  function tower(x, y, o){
    var n = o.night, st = n ? ["#55617A", "#414B60", "#323A4C"] : STEEL, s = "", foot = 120, top = y + 18, i;
    var lx = function(t){ return x - 3.4 + 1.9 * t; }, rx = function(t){ return x + 3.4 - 1.9 * t; };
    var zz = "";
    for (i = 0; i < 12; i++){ var t0 = i / 12, t1 = (i + 1) / 12, ya = foot + (top - foot) * t0, yb = foot + (top - foot) * t1; zz += "M" + m(lx(t0), ya) + " L" + m(rx(t1), yb) + " M" + m(rx(t0), ya) + " L" + m(lx(t1), yb); }
    s += L("M" + m(lx(0), foot) + " L" + m(lx(1), top) + " M" + m(rx(0), foot) + " L" + m(rx(1), top), 2.6) + L("M" + m(lx(0), foot) + " L" + m(lx(1), top) + " M" + m(rx(0), foot) + " L" + m(rx(1), top), 1.1, st[0]);
    s += L(zz, .5, INK, .75);
    /* the catwalk and the bank */
    s += L("M" + m(x - 13, top + .8) + " H" + f(x + 13), 2.4) + L("M" + m(x - 13, top + .8) + " H" + f(x + 13), 1, st[0]);
    s += FO("M" + m(x - 14, y) + " H" + f(x + 14) + " L" + m(x + 12.6, top - 1) + " H" + f(x - 12.6) + " Z", st[2], 1.4);
    for (var r = 0; r < 3; r++) for (var c = 0; c < 5; c++){
      var bx = x - 10.4 + c * 5.2, by = y + 3.6 + r * 4.8;
      s += circ(bx, by, 2.1, n ? "#FFF6CF" : "#ECE8DA", .6) + (n ? "" : circ(bx - .6, by - .6, .6, "#FFFFFF"));
    }
    return s;
  }
  function towerGlow(x, y){
    var c = y + 8;
    return circ(x, c, 30, "#FFE9A8", 0).replace("/>", ' opacity=".14"/>') + circ(x, c, 20, "#FFF0B8", 0).replace("/>", ' opacity=".2"/>') + circ(x, c, 12, "#FFF8DA", 0).replace("/>", ' opacity=".32"/>');
  }
  /* the bleachers behind the wall: their top edge, rows of green seats, the crowd in them, aisles and a roof */
  function standsTop(x){ return HT(x) - 9 - (13 + .15 * Math.abs(x - 200)); }
  function stands(o){
    var n = o.night, sn = o.snow, s = "", x, i, R = T.rng(52);
    var top = T.trace(standsTop, 30, 370, 6), bot = T.trace(function(x){ return HT(x) + 2; }, 30, 370, 6).reverse();
    s += F(D2(top.concat(bot)), n ? "#3A4560" : sn ? "#DCE6EF" : "#C3CCD4");
    /* seat rows: bands that follow the top edge down to the wall */
    for (var row = 0; row < 7; row++){
      var a = 3.2 + row * 4.4, b = a + 3;
      var ra = T.trace(function(x){ return Math.min(standsTop(x) + a, HT(x) - 8); }, 30, 370, 6), rb = T.trace(function(x){ return Math.min(standsTop(x) + b, HT(x) - 8); }, 30, 370, 6).reverse();
      s += F(D2(ra.concat(rb)), n ? "#2F5A48" : sn ? "#F4F8FC" : "#3F8A5A");
    }
    /* the crowd */
    var cc = n ? ["#B9A0D8", "#8FC9C6", "#D9A0B8", "#C9C08E", "#E6E0EA"] : ["#F2735E", "#FFD23F", "#FFFFFF", "#7FB7E8", "#F7A3BA", "#B08CFF"];
    if (!sn) for (x = 34; x < 368; x += 2.6){
      for (var k = 0; k < 6; k++){
        var yy = standsTop(x) + 4.2 + k * 4.4 + R() * 1.2;
        if (yy > HT(x) - 9.5 || R() < .35) continue;
        s += circ(x + R() * 1.2, yy, 1.05, cc[Math.floor(R() * cc.length)], 0);
      }
    }
    /* aisles, the rail along the top and a roof over the outer sections on thin posts */
    var ai = ""; for (x = 52; x < 360; x += 34) ai += "M" + m(x, standsTop(x) + 1) + " L" + m(x + (x < 200 ? 2 : -2), HT(x) - 9);
    s += L(ai, 1.4, n ? "#4E5A78" : sn ? "#FFFFFF" : "#D9E0E6");
    s += L(D2(top, true), 1.2, INK, .7);
    [[44, RED[0]], [86, GOLD[0]], [128, NAVY[0]], [272, TRIM.c], [314, RED[0]], [354, GOLD[0]]].forEach(function(t){
      var x = t[0], y = standsTop(x) + 1;
      s += L("M" + m(x, y) + " V" + f(y - 10), 1.8) + L("M" + m(x, y) + " V" + f(y - 10), .7, "#D9DFE5") + FO("M" + m(x + .4, y - 10) + " L" + m(x + 7.4, y - 8) + " L" + m(x + .4, y - 6) + " Z", n ? "#6E6A8A" : t[1], .7);
    });
    if (n){ for (i = 0; i < 14; i++){ var fx = 40 + R() * 320, fy = standsTop(fx) + 6 + R() * 18; if (fy < HT(fx) - 10) s += '<circle class="tp-twinkle" cx="' + f(fx) + '" cy="' + f(fy) + '" r="1" fill="#FFFFFF" style="animation-delay:' + f(i * .37 % 2.8) + 's"/>'; } }
    return s;
  }
  /* the outfield wall: padded green panels along the crest, a yellow line on top */
  function wall(o){
    var n = o.night, sn = o.snow, s = "", x;
    var top = T.trace(function(x){ return HT(x) - 9; }, 30, 370, 5), bot = T.trace(function(x){ return HT(x) + 3; }, 30, 370, 5).reverse();
    s += F(D2(top.concat(bot)), n ? "#23503A" : WALLG[0]);
    var sm = ""; for (x = 40; x < 370; x += 15) sm += "M" + m(x, HT(x) - 8.4) + " V" + f(HT(x));
    s += L(sm, .8, n ? "#183A2A" : WALLG[1]);
    s += L(D2(top, true), 3.6) + L(D2(top, true), 1.6, sn ? "#FFFFFF" : n ? "#C9A93E" : "#F2C230");
    return s;
  }
  /* the foul pole where the tree would stand: a tall yellow pole with its mesh wing (tap: it shakes and a ball drops) */
  function foulPole(b, o){
    var x = b[0], y = b[1], n = o.night, Y = n ? ["#D9B444", "#A88A2E"] : ["#F7CC33", "#CC9F1C"], s = "", top = y - 66, i;
    s += ell(x, y, 5.4, 2.2, K.stoneShade, 1.1) + ell(x, y - .6, 4.2, 1.5, K.stone, 0);
    /* the wing: a mesh screen on a frame, on the pole's right */
    var wx0 = x + 1.6, wx1 = x + 8.4, w0 = top + 4, w1 = y - 22, mesh = "";
    for (i = 1; i < 4; i++) mesh += "M" + m(wx0 + (wx1 - wx0) * i / 4, w0) + " V" + f(w1 + (i / 4) * 0);
    for (var yy = w0 + 3.4; yy < w1; yy += 3.4) mesh += "M" + m(wx0, yy) + " H" + f(wx1);
    s += F("M" + m(wx0, w0) + " H" + f(wx1) + " V" + f(w1) + " H" + f(wx0) + " Z", Y[0], .32) + L(mesh, .8, Y[1], .9);
    s += L("M" + m(wx0, w0) + " H" + f(wx1) + " V" + f(w1) + " H" + f(wx0), 2.6) + L("M" + m(wx0, w0) + " H" + f(wx1) + " V" + f(w1) + " H" + f(wx0), 1.2, Y[0]);
    /* the pole, its cap */
    s += FO("M" + m(x - 2, y - .6) + " L" + m(x - 1.4, top) + " H" + f(x + 1.4) + " L" + m(x + 2, y - .6) + " Z", Y[0], 1.4) + F("M" + m(x + .4, y - .8) + " L" + m(x + .3, top + .6) + " H" + f(x + 1.3) + " L" + m(x + 1.9, y - .8) + " Z", Y[1]);
    s += circ(x, top - 1, 2.4, Y[0], 1.2) + L("M" + m(x - 1.2, top - 1.8) + " q.6 -1 1.6 -.8", .9, "#FFFFFF", .8);
    if (o.snow) s += ell(x, top - 2.6, 2.6, 1.1, "#FFFFFF", .6) + L("M" + m(wx0, w0 - .8) + " H" + f(wx1), 1.8, "#FFFFFF");
    return { s: s, bits: G("tp-drop", ball(wx1 + 2.6, w0 + 6, 2.6, .8)) };
  }
  /* the mowed stripes: alternate bands across the field (lines of the yard's constant x), a little lighter */
  function mowed(o){
    if (o.snow) return "";
    var s = "", col = o.night ? "#86C77E" : "#C9EEAB", op = o.night ? .26 : .42;
    var cross = function(a){ var lo = -60, hi = 60; for (var k = 0; k < 44; k++){ var mid = (lo + hi) / 2, q = P(a, mid, 0); if (q[1] > HT(q[0]) + 1.6) hi = mid; else lo = mid; } return hi; };
    for (var a = -16; a < 32; a += 3){
      var b = a + 1.5, A = P(a, cross(a), 0), B = P(b, cross(b), 0), pts = [A];
      for (var x = A[0] + 3; x < B[0]; x += 3) pts.push([x, HT(x) + 1.6]);
      pts.push(B, P(b, 44 - b, 0), P(a, 44 - a, 0));
      s += F(D2(pts), col, op);
    }
    return s;
  }
  /* the warning track: a band of dirt along the foot of the wall */
  function track(o){
    if (o.snow) return "";
    var a = T.trace(function(x){ return HT(x) + 1.2; }, 30, 370, 5), b = T.trace(function(x){ return HT(x) + 7.4; }, 30, 370, 5);
    return F(D2(a.concat(b.slice().reverse())), o.night ? "#8E6E50" : "#D2A06A") + L(D2(b, true), 1, INK, .35) +
      L(D2(T.trace(function(x){ return HT(x) + 4.2; }, 30, 370, 5), true), .6, o.night ? "#7A5C42" : "#BF8C58", .7);
  }
  var scenes = {
    "ballpark-lights": T.hillScene({ farLift: 0,
      note: "A mowed outfield, the green wall and the bleachers, two tall light towers that blaze at night, and a foul pole",
      path: "dirt", treeKind: "round", lamp: "iron", grade: ["#FFE7B0", .04], tree: foulPole,
      ground: function(o){ return o.snow ? ["#F7FBFF", "#E8F0F8", "#D6E4F1", "#BCD2E6"] : o.night ? ["#5C9C60", "#539055", "#47814B", "#386A3C"] : ["#9AD47C", "#89C86C", "#76B95B", "#589D46"]; },
      landExtra: function(o){ return mowed(o) + track(o); },
      sky: function(o){
        if (o.night){
          var s = T.bands(["#121A3C", "#18224C", "#202C5C", "#2A386C"], 0, 300) + T.starField(23, 16, 70) + T.moon(64, 36);
          /* the lights' haze over the park */
          return s + F("M0 140 Q200 40 400 140 V300 H0 Z", "#FFE9A8", .07);
        }
        return T.bands(["#A9D8F5", "#BCE2F8", "#D0EBFA", "#E4F4FC"], 0, 300) + T.sun(64, 38) + T.cloud(150, 26, .6) + T.cloud(236, 22, .6);
      },
      far: function(o){
        var n = o.night, s = "";
        s += tower(112, 22, o) + tower(300, 26, o);
        s += stands(o) + wall(o);
        if (n){
          s += towerGlow(112, 22) + towerGlow(300, 26);
          s += F("M" + m(100, 39) + " L" + m(124, 39) + " L" + m(196, HT(196) + 2) + " L" + m(132, HT(132) + 2) + " Z", "#FFF3C4", .18) + F("M" + m(288, 43) + " L" + m(312, 43) + " L" + m(272, HT(272) + 2) + " L" + m(206, HT(206) + 2) + " Z", "#FFF3C4", .18);
        }
        return s;
      },
      flat: function(o, on){
        if (o.snow) return "";
        var tc = o.night ? "#3E7446" : "#5E9E48";
        return T.scatter(171, 30, on, function(sx, sy){ return T.tuft(sx, sy, tc, .7); }).join("") +
          T.scatter(172, 12, on, function(sx, sy){ return circ(sx - 1.2, sy, 1.1, o.night ? "#B9C9B0" : "#FFFFFF", .4) + circ(sx + 1.2, sy, 1.1, o.night ? "#B9C9B0" : "#FFFFFF", .4) + circ(sx, sy - 1.4, 1.1, o.night ? "#B9C9B0" : "#FFFFFF", .4); }).join("");
      },
      props: function(o, on){
        var n = o.night, sn = o.snow;
        return T.scatter(173, 8, on, function(sx, sy, i, R, x, y){
          var k = i % 3, s = ell(sx, sy + .6, 8, 2.4, "#1B2A3A", 0, .12);
          if (k === 0){
            /* a batting helmet left on the grass: its shell, the brim, the ear flap and its hole */
            var hc = n ? ["#2A3456", "#1C2440"] : NAVY;
            s += FO("M" + m(sx - 6.2, sy + .4) + " C" + m(sx - 7, sy - 7) + " " + m(sx - 2, sy - 10.6) + " " + m(sx + 2.6, sy - 10) + " C" + m(sx + 6.4, sy - 9.4) + " " + m(sx + 7, sy - 5) + " " + m(sx + 6.6, sy - 2.4) + " L" + m(sx + 10, sy - 1.2) + " Q" + m(sx + 9.6, sy + .6) + " " + m(sx + 6, sy + .4) + " Z", hc[0], 1.2) +
              F("M" + m(sx + 6.6, sy - 2.4) + " L" + m(sx + 10, sy - 1.2) + " Q" + m(sx + 9.6, sy + .6) + " " + m(sx + 6, sy + .4) + " Z", hc[1]) +
              FO("M" + m(sx - 6.2, sy + .4) + " Q" + m(sx - 6.6, sy - 4.6) + " " + m(sx - 2.4, sy - 5.6) + " Q" + m(sx + .4, sy - 3) + " " + m(sx - .6, sy + .4) + " Z", hc[0], 1) + ell(sx - 3, sy - 2.4, 1.3, 1.1, "#141C36", 0) +
              (sn ? ell(sx + 1, sy - 9.6, 4.4, 1.6, "#FFFFFF", .7) : L("M" + m(sx - 3.6, sy - 7.4) + " Q" + m(sx - 1, sy - 9.6) + " " + m(sx + 2.4, sy - 9.2), 1.2, "#FFFFFF", .6) + T.tinyTooth(sx + 2.6, sy - 5.2, .42, "#FFFFFF"));
          } else if (k === 1){
            /* a base on its patch of dirt */
            s += ell(sx, sy, 10, 4.4, n ? "#8E6E50" : "#D2A06A", 0) + FO("M" + m(sx - 6, sy - 1.4) + " L" + m(sx, sy - 4.8) + " L" + m(sx + 6, sy - 1.4) + " L" + m(sx, sy + 2) + " Z", sn ? "#F4F8FC" : "#FFFFFF", 1.1) +
              FO("M" + m(sx - 6, sy - 1.4) + " L" + m(sx, sy + 2) + " L" + m(sx + 6, sy - 1.4) + " L" + m(sx + 6, sy - .2) + " L" + m(sx, sy + 3.2) + " L" + m(sx - 6, sy - .2) + " Z", "#D9DFE5", .9);
          } else {
            /* a bat left on the grass, and its ball */
            s += rod("M" + m(sx - 10, sy + 1.6) + " L" + m(sx + 1, sy - 1.4), 1.3, K.woodLight) + FO("M" + m(sx, sy - 2) + " L" + m(sx + 9.6, sy - 5.6) + " Q" + m(sx + 11.6, sy - 5.4) + " " + m(sx + 11, sy - 3.4) + " L" + m(sx + 1, sy - .4) + " Z", K.woodLight, 1.2) +
              circ(sx - 10.4, sy + 1.8, 1.5, K.woodLight, .9) + L("M" + m(sx + 3, sy - 2.2) + " L" + m(sx + 9, sy - 4.4), .8, "#FFFFFF", .5) + (sn ? "" : ball(sx + 3.4, sy + 3.4, 2.5, .8));
          }
          return { x: x, y: y, s: s };
        });
      }
    })
  };

  /* ------------------------------------------------------------------ the yard -------------------------------------- */
  /* a spoked wheel in the plane y = pl, its hub at (u, v), radius r */
  function wheel(pl, uc, vc, r, rim, back){
    var s = FO(D(ring("y", pl, uc, vc, r, 24)), "#3B3644", 1.4) + FO(D(ring("y", pl + .02, uc, vc, r * .8, 24)), back ? "#6B5A5E" : rim, 1), sp = "";
    if (!back){ for (var i = 0; i < 8; i++){ var t = i * Math.PI / 4; sp += D([[uc, pl + .03, vc], [uc + Math.cos(t) * r * .78, pl + .03, vc + Math.sin(t) * r * .78]], true); } s += L(sp, 1.1, GOLD[1]) + FO(D(ring("y", pl + .04, uc, vc, r * .2, 12)), GOLD[0], .9); }
    return s;
  }
  /* a pile of popped corn in screen space, inside the case's front, from (x0, y0) to (x1, y1) along its bottom edge */
  /* popcorn: each kernel a little cluster of three puffs; a heap of them shares one outline (all their ink first, then all
     their fills), so it reads as one fluffy pile, not a heap of rings; a few hulls show yellow, a crease here and there */
  function cornPile(list){
    var ink = "", fill = "", top = "";
    list.forEach(function(q, i){
      var x = q[0], y = q[1];
      [[x, y, 1.5], [x + 1.25, y - .7, 1.15], [x - .85, y - .95, 1.05]].forEach(function(c){ ink += circ(c[0], c[1], c[2] + .75, INK); fill += circ(c[0], c[1], c[2], "#FFF4D2"); });
      top += circ(x + 1, y - 1.1, .55, "#FFFDF2");
      if (i % 3 === 0) top += circ(x - .4, y + .5, .5, "#E9B84A");
      if (i % 2 === 1) top += L("M" + f(x - 1.3) + " " + f(y + .2) + " q.7 .9 1.8 .5", .5, INK, .35);
    });
    return ink + fill + top;
  }
  function corn(x, y){ return cornPile([[x, y]]); }
  /* the batting cage's frame and the scoreboard's legs: one green */
  var CAGE = { a: .25, b: 3.25, c: .55, d: 2.6, h: 2.3 };
  function cageNet(face, pl, u0, u1, v0, v1, op, step){
    var on = face === "y" ? onY : face === "x" ? onX : null, d = "", t;
    if (face === "z"){
      for (t = u0 + step; t < u1 - .01; t += step) d += D([[t, v0, pl], [t, v1, pl]], true);
      for (t = v0 + step; t < v1 - .01; t += step) d += D([[u0, t, pl], [u1, t, pl]], true);
      return F(D([[u0, v0, pl], [u1, v0, pl], [u1, v1, pl], [u0, v1, pl]]), "#1B2A3A", .05) + L(d, .55, "#2B3A33", op);
    }
    for (t = u0 + step; t < u1 - .01; t += step) d += D(on(pl, [[t, v0], [t, v1]]), true);
    for (t = v0 + step; t < v1 - .01; t += step) d += D(on(pl, [[u0, t], [u1, t]]), true);
    return F(D(on(pl, rectUV(u0, u1, v0, v1))), "#1B2A3A", .05) + L(d, .55, "#2B3A33", op);
  }
  /* the pitching machine's wheel and its hub, a spinner: it turns while the egg plays */
  var PM = { x: .78, y: 1.58, z: 1.02 };
  function machineWheel(){
    var inner = '<circle cx="0" cy="0" r="1" fill="#2B2630" stroke="' + INK + '" stroke-width="1.4"/><circle cx="0" cy="0" r=".62" fill="#59647A" stroke="' + INK + '" stroke-width=".8"/>' +
      '<path d="M-.6 0 H.6 M0 -.6 V.6" stroke="#C9D3DC" stroke-width="1.2"/><circle cx="0" cy="0" r=".18" fill="' + GOLD[0] + '" stroke="' + INK + '" stroke-width=".7"/>';
    return T.spinner([PM.x + .02, PM.y + .31, PM.z - .02], [.22, 0, 0], [0, 0, .22], inner);
  }
  /* the scoreboard: its board and where the bulbs are */
  var SB = { a: .15, b: 3.45, y: 1.95, d: .3, z0: .58, z1: 2.18 };
  function sbBulbs(){
    var out = [], i, j;
    for (i = 0; i < 9; i++) out.push([.42 + i * .26, 1.98, 1]);
    for (i = 0; i < 7; i++) out.push([.42 + i * .17 + (i > 2 ? .14 : 0) + (i > 4 ? .14 : 0), .82, i < 3 ? 2 : i < 5 ? 3 : 4]);
    for (j = 0; j < 7; j++) for (i = 0; i < 6; i++) out.push([2.52 + i * .155, .78 + j * .145, 0, i, j]);
    return out;
  }
  /* a tooth in the bulb matrix, 6 wide and 7 tall (rows from the top) */
  var SB_TOOTH = [".#..#.", "######", "######", "######", ".####.", ".#..#.", ".#..#."];
  var yard = {
    "popcorn-cart": {
      note: "A red-and-white striped popcorn wagon: a glass case of popcorn with its kettle, a red roof and spoked wheels", spot: [3.3, 3.45],
      egg: { n: "The popcorn cart", does: "kernels pop up out of the top", say: "Pop, pop! Plain popcorn's a fine snack. Then floss out the hulls by your gums." }, anim: "tp-sparks 2.2s ease-out",
      draw: function(o){
        var n = o.night, sn = o.snow, s = ell.apply(null, P(1.85, 1.75, 0).concat([25, 9, "#1B2A3A", 0, .1])), i, q;
        var X0 = .75, X1 = 2.85, Y0 = .95, Y1 = 2.3, Z0 = .66, Z1 = 1.5;
        /* the legs at the far end, the back wheel */
        [[X1 - .14, Y0 + .16], [X1 - .14, Y1 - .16]].forEach(function(t){ s += rod(D([[t[0], t[1], 0], [t[0], t[1], Z0]], true), 1.2, "#5E5566"); });
        s += wheel(Y0 - .06, 1.55, .6, .6, RED[0], true);
        /* the body: red and white stripes round it, gold trim top and bottom */
        s += box(X0, Y0, Z0, X1 - X0, Y1 - Y0, Z1 - Z0, { top: CREAM[0], left: WHT, right: "#E3DCCB" });
        var nf = 7, ns = 5, wf = (X1 - X0) / nf, ws = (Y1 - Y0) / ns;
        for (i = 0; i < nf; i += 2) s += F(D(onY(Y1, rectUV(X0 + i * wf, X0 + (i + 1) * wf, Z0, Z1))), RED[0]);
        for (i = 0; i < ns; i += 2) s += F(D(onX(X1, rectUV(Y0 + i * ws, Y0 + (i + 1) * ws, Z0, Z1))), RED[1]);
        s += O(D([[X0, Y1, Z0], [X1, Y1, Z0], [X1, Y0, Z0], [X1, Y0, Z1], [X0, Y0, Z1], [X0, Y1, Z1]]), 1.8) + L(D([[X0, Y1, Z1], [X1, Y1, Z1], [X1, Y0, Z1]], true) + D([[X1, Y1, Z1], [X1, Y1, Z0]], true), 1.2);
        s += L(D([[X0, Y1, Z1 - .1], [X1, Y1, Z1 - .1], [X1, Y0, Z1 - .1]], true), 1.6, GOLD[0]) + L(D([[X0, Y1, Z0 + .08], [X1, Y1, Z0 + .08], [X1, Y0, Z0 + .08]], true), 1.6, GOLD[0]);
        /* the handle out of the near end */
        s += rod(D([[X0, Y0 + .3, 1.12], [X0 - .55, Y0 + .3, 1.12], [X0 - .55, Y1 - .3, 1.12], [X0, Y1 - .3, 1.12]], true), 1.2, "#D9DFE5");
        /* the glass case: its back panes, the popcorn piled in it, the kettle hanging up top, the front panes and the frame */
        var a = .92, b = 2.68, c = 1.1, d = 2.15, zb = Z1, zt = 2.62;
        s += F(D([[a, c, zb], [b, c, zb], [b, c, zt], [a, c, zt]]), n ? "#E8946A" : "#E8735E") + F(D([[a, c, zb], [a, d, zb], [a, d, zt], [a, c, zt]]), n ? "#D9845E" : "#D45E4C");
        s += L(D([[a, c, zb + .55], [b, c, zb + .55]], true) + D([[a, c, zb + .55], [a, d, zb + .55]], true), 1, GOLD[0], .8);
        var R = T.rng(17), pile = [];
        for (var xx = a + .1; xx < b - .05; xx += .17) for (var yy = c + .1; yy < d - .05; yy += .19){ var hh = .12 + .14 * Math.sin((xx - a) / (b - a) * Math.PI) + R() * .06; pile.push([xx + (R() - .5) * .06, yy + (R() - .5) * .06, zb + hh * R()]); pile.push([xx, yy, zb + hh]); }
        s += cornPile(pile.sort(function(m1, m2){ return m1[0] + m1[1] + m1[2] * .5 - (m2[0] + m2[1] + m2[2] * .5); }).map(function(t){ return P(t[0], t[1], t[2]); }));
        /* the kettle on its rod, tipped a little, popcorn spilling */
        var kt = P(1.8, 1.62, 2.36);
        s += L("M" + m(kt[0] - 7, kt[1] - 7.4) + " L" + m(kt[0] + 7, kt[1] - 3.4), 1.4, "#8E98A3");
        s += '<g transform="translate(' + m(kt[0], kt[1]) + ') rotate(18)">' + FO("M-5 -3.6 L-4.2 3 Q0 5 4.2 3 L5 -3.6 Z", "#D9DFE5", 1.2) + ell(0, -3.6, 5, 1.6, "#A9B3BE", 1) + F("M2 -3 L4.2 3 Q3 4 2 4.2 Z", "#A9B3BE") + L("M-5 -2.4 h-2.2", 1.4) + "</g>";
        s += cornPile([[kt[0] + 6, kt[1] + 2], [kt[0] + 7.4, kt[1] + 5.4]]);
        s += F(D([[a, d, zb], [b, d, zb], [b, d, zt], [a, d, zt]]), "#DDF3FF", .2) + F(D([[b, c, zb], [b, d, zb], [b, d, zt], [b, c, zt]]), "#DDF3FF", .26);
        if (!n) s += L(D([[a + .18, d, zb + .55], [a + .42, d, zb + .95]], true) + D([[b, c + .2, zb + .5], [b, c + .38, zb + .85]], true), 1.2, "#FFFFFF", .75);
        [[a, d], [b, d], [b, c]].forEach(function(t){ s += rod(D([[t[0], t[1], zb], [t[0], t[1], zt]], true), 1.1, RED[0]); });
        s += L(D([[a, d, zt], [b, d, zt], [b, c, zt]], true), 1.6);
        /* the roof: a red slab, a scalloped valance, a gold finial */
        s += box(a - .1, c - .1, zt, b - a + .2, d - c + .2, .14, { top: sn ? "#FFFFFF" : RED[0], left: RED[0], right: RED[1] }, { sw: 1.5, si: .9 });
        for (i = 0; i < 6; i++){ var A = P(a - .1 + i * (b - a + .2) / 6, d + .1, zt), B = P(a - .1 + (i + 1) * (b - a + .2) / 6, d + .1, zt); s += FO("M" + m(A[0], A[1]) + " L" + m(B[0], B[1]) + " Q" + m((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 4) + " " + m(A[0], A[1]) + " Z", i % 2 ? WHT : RED[0], .8); }
        for (i = 0; i < 4; i++){ var A2 = P(b + .1, c - .1 + i * (d - c + .2) / 4, zt), B2 = P(b + .1, c - .1 + (i + 1) * (d - c + .2) / 4, zt); s += FO("M" + m(A2[0], A2[1]) + " L" + m(B2[0], B2[1]) + " Q" + m((A2[0] + B2[0]) / 2, (A2[1] + B2[1]) / 2 + 4) + " " + m(A2[0], A2[1]) + " Z", i % 2 ? "#E3DCCB" : RED[1], .8); }
        q = P((a + b) / 2, (c + d) / 2, zt + .14); s += L("M" + m(q[0], q[1]) + " v-4", 1.6) + circ(q[0], q[1] - 5.4, 2.2, GOLD[0], 1) + circ(q[0] - .7, q[1] - 6.1, .6, "#FFFFFF");
        /* the front wheel last */
        s += wheel(Y1 + .08, 1.55, .6, .6, RED[0]);
        return s;
      },
      lights: function(){ var q = P(1.8, 1.62, 2.0); return T.glowAt(q[0], q[1], 12); },
      bits: function(){
        var top = P(1.8, 1.62, 3.0), s = "";
        [[-12, -6], [-6, -14], [0, -20], [7, -12], [13, -4], [-15, -16], [4, -26], [11, -22], [-3, -8]].forEach(function(t, i){ s += corn(top[0] + t[0], top[1] + t[1]); });
        s += L("M" + m(top[0] - 9, top[1] - 24) + " l-2 -2 M" + m(top[0] + 15, top[1] - 14) + " l2.4 -1.2 M" + m(top[0] - 18, top[1] - 6) + " l-2.6 .4", 1.2);
        return s;
      }
    },
    "batting-cage": {
      note: "A netted batting cage: home plate and the batter's boxes at one end, a little pitching machine at the other", spot: [3.35, 3.45],
      egg: { n: "The batting cage", does: "the machine's wheel spins, a ball shoots out and is hit away over the net", say: "Crack! That one's gone. Good swing. Now a good brush: two minutes, all the way round." }, anim: "tp-pop 2.4s",
      move: { ".tp-spin": "tp-spin .45s linear 4" },
      draw: function(o){
        var n = o.night, sn = o.snow, C = CAGE, s = ell.apply(null, P(1.75, 1.6, 0).concat([30, 11, "#1B2A3A", 0, .1])), i, q;
        var frame = n ? "#2E5546" : "#2F6B47";
        /* the back nets, seen through the near ones */
        s += cageNet("y", C.c, C.a, C.b, 0, C.h, .55, .2) + cageNet("x", C.a, C.c, C.d, 0, C.h, .55, .2);
        s += rod(D([[C.a, C.c, 0], [C.a, C.c, C.h]], true), 1.2, frame);
        /* the floor: a turf mat and a dirt box at the batter's end, home plate, the boxes in chalk */
        s += F(D([[C.a, C.c, 0], [C.b, C.c, 0], [C.b, C.d, 0], [C.a, C.d, 0]]), sn ? "#E8F0F8" : n ? "#3E7446" : "#5FA650");
        if (!sn) s += F(D([[2.2, C.c, 0], [C.b, C.c, 0], [C.b, C.d, 0], [2.2, C.d, 0]]), n ? "#8E6E50" : "#D2A06A") + L(D([[1.2, 1.58, 0], [2.2, 1.58, 0]], true), 3, n ? "#4A8452" : "#77BC63", .8);
        var pl = [[2.56, 1.36, 0], [2.56, 1.8, 0], [2.78, 1.8, 0], [3.0, 1.58, 0], [2.78, 1.36, 0]];
        s += FO(D(pl.map(function(t){ return [t[0], t[1], -.06]; })), "#C9CFD6", .8) + FO(D(pl), "#FFFFFF", 1);
        s += L(D([[2.38, .98, 0], [3.08, .98, 0], [3.08, 1.24, 0], [2.38, 1.24, 0]]) + D([[2.38, 1.92, 0], [3.08, 1.92, 0], [3.08, 2.18, 0], [2.38, 2.18, 0]]), .9, "#FFFFFF", .85);
        /* the pitching machine: a tripod, the head, its big wheel, a hopper of balls, the chute */
        var ft = P(PM.x, PM.y, 0), hd = P(PM.x, PM.y, PM.z - .2);
        var tri = "M" + m(ft[0] - 6, ft[1] + 1.4) + " L" + m(hd[0], hd[1]) + " L" + m(ft[0] + 5, ft[1] + 2.6) + " M" + m(hd[0], hd[1]) + " L" + m(ft[0] + .6, ft[1] - 2.4);
        s += L(tri, 2.6) + L(tri, 1.1, "#A9B3BE");
        s += box(PM.x - .25, PM.y - .2, PM.z - .2, .5, .5, .42, { top: "#F27A5E", left: RED[0], right: RED[1] }, { sw: 1.3, si: .8 });
        s += machineWheel();
        s += rod(D([[PM.x + .25, PM.y + .05, PM.z + .04], [PM.x + .62, PM.y + .05, PM.z]], true), 1.6, "#8E98A3");
        s += cyl(PM.x, PM.y, PM.z + .22, .2, PM.z + .62, .3, "#E3E7EB", STEEL[0], "#3B3644", { sw: 1.2, si: .8 });
        q = P(PM.x, PM.y, PM.z + .62); s += ball(q[0] - 1.4, q[1] - .4, 1.5, .6) + ball(q[0] + 1.6, q[1] - .2, 1.5, .6);
        /* a bat leaning in the far corner by the plate */
        var b0 = P(C.b - .12, C.c + .18, 0), b1 = P(C.b - .12, C.c + .18, 1.5);
        s += rod("M" + m(b0[0], b0[1]) + " L" + m(b1[0] - 2, b1[1]), 1.2, K.woodLight) + rod("M" + m(b0[0] - 1, b0[1] - 9) + " L" + m(b1[0] - 2, b1[1]), 2.6, K.woodLight);
        /* the roof net, the near nets, and the frame */
        s += cageNet("z", C.h, C.a, C.b, C.c, C.d, .32, .3);
        s += cageNet("y", C.d, C.a, C.b, 0, C.h, .24, .3) + cageNet("x", C.b, C.c, C.d, 0, C.h, .26, .3);
        [[C.a, C.d], [C.b, C.c], [1.75, C.c], [1.75, C.d], [C.b, C.d]].forEach(function(t){ s += rod(D([[t[0], t[1], 0], [t[0], t[1], C.h]], true), 1.2, frame); });
        s += rod(D([[C.a, C.c, C.h], [C.b, C.c, C.h], [C.b, C.d, C.h], [C.a, C.d, C.h], [C.a, C.c, C.h]], true) + D([[1.75, C.c, C.h], [1.75, C.d, C.h]], true), 1.2, frame);
        if (sn) s += L(D([[C.a, C.d, C.h + .04], [C.b, C.d, C.h + .04], [C.b, C.c, C.h + .04]], true), 2, "#FFFFFF");
        /* a lamp on the far corner post */
        q = P(C.b, C.c, C.h); s += L("M" + m(q[0], q[1]) + " v-6 h-4", 1.4) + FO("M" + m(q[0] - 7, q[1] - 6) + " h6 l-1 3 h-4 z", n ? K.lit : "#FFE9A8", .9);
        return s;
      },
      lights: function(){ var q = P(CAGE.b, CAGE.c, CAGE.h); return T.glowAt(q[0] - 4, q[1] - 3, 9) + T.glowAt.apply(null, P(2.7, 1.6, .2).concat([10])); },
      bits: function(){
        var m0 = P(PM.x + .62, PM.y + .05, PM.z), pt = P(2.6, 1.58, .9), s = "";
        /* the pitch: speed lines from the machine to the plate */
        s += L("M" + m(m0[0] + 2, m0[1] + 1) + " L" + m(pt[0] - 4, pt[1] - .6), 1.2, "#FFFFFF", .9) + L("M" + m(m0[0] + 4, m0[1] + 3) + " L" + m(pt[0] - 8, pt[1] + 1.4), .9, "#FFFFFF", .7);
        /* the swing: a bat at the plate and its arc */
        s += '<g transform="translate(' + m(pt[0] + 3, pt[1] + 3) + ') rotate(-62)">' + FO("M0 -1.2 L10 -1.4 Q16 -2.8 20 -2.4 Q21.6 0 20 2.4 Q16 2.8 10 1.4 L0 1.2 Z", K.woodLight, 1.1) + circ(-.6, 0, 1.4, K.woodLight, .8) + "</g>";
        s += L("M" + m(pt[0] - 6, pt[1] + 6) + " Q" + m(pt[0] - 10, pt[1] - 10) + " " + m(pt[0] + 8, pt[1] - 18), 1.6, "#FFFFFF", .8);
        /* the crack, and the ball sailing off over the net */
        s += T.dmStar(pt[0] - 3, pt[1] - 4, 5, "#FFE27A", "");
        var out = [pt[0] + 2, pt[1] - 10];
        s += L("M" + m(out[0], out[1]) + " Q" + m(out[0] + 14, out[1] - 26) + " " + m(out[0] + 34, out[1] - 30), 1.4, "#FFFFFF", .9).replace("/>", ' stroke-dasharray="2.4 2.4"/>');
        return s + ball(out[0] + 36, out[1] - 30, 2.6, .8) + L("M" + m(out[0] + 40, out[1] - 34) + " l3 -2 M" + m(out[0] + 41, out[1] - 29) + " l3.6 .4", 1.1);
      }
    },
    "scoreboard": {
      note: "An old green scoreboard on short legs: blank inning tiles, rows of bulbs, a bulb panel, a clock and two pennants on top", spot: [3.3, 3.45],
      egg: { n: "The old scoreboard", does: "its bulbs light up a tooth and little fireworks go up", say: "Home run! The whole board lit up for it. A grand slam for your gums is two minutes, twice a day." }, anim: "tp-pop 2.8s",
      draw: function(o){
        var n = o.night, sn = o.snow, B = SB, s = ell.apply(null, P(1.85, 1.9, 0).concat([30, 9, "#1B2A3A", 0, .1])), i, q;
        var gr = n ? ["#285A3E", "#1F4630", "#17351F"] : [WALLG[0], WALLG[1], "#1E4630"];
        /* the legs and their braces, back ones first */
        var legs = [.45, 1.8, 3.15], ly = B.y - B.d / 2;
        legs.forEach(function(x){ s += box(x - .1, ly - .1, 0, .2, .2, .12, { top: "#D9DFE5", left: K.stone, right: K.stoneShade }, { sw: 1, si: .6 }) + rod(D([[x, ly, .1], [x, ly, B.z0]], true), 1.4, gr[1]); });
        for (i = 0; i < 2; i++){ var xa = legs[i], xb = legs[i + 1]; s += L(D([[xa, ly + .05, .12], [xb, ly + .05, B.z0 - .04]], true) + D([[xb, ly + .05, .12], [xa, ly + .05, B.z0 - .04]], true), 1.1, gr[2]); }
        /* the board */
        s += box(B.a, B.y - B.d, B.z0, B.b - B.a, B.d, B.z1 - B.z0, { top: sn ? "#FFFFFF" : gr[1], left: gr[0], right: gr[2] });
        var fy = function(a, b, c, d){ return D(onY(B.y, rectUV(a, b, c, d))); };
        s += L(fy(B.a + .08, B.b - .08, B.z0 + .08, B.z1 - .08), 1, "#F4ECD8", .9);
        /* the line score: two rows of blank tiles, a colored chip for each side */
        var tiles = "";
        for (var r = 0; r < 2; r++){
          var v1 = 1.84 - r * .3, v0 = v1 - .23;
          s += FO(fy(.32, .48, v0 + .04, v1 - .04), r ? NAVY[0] : RED[0], .7);
          for (i = 0; i < 8; i++) tiles += fy(.58 + i * .21, .58 + i * .21 + .17, v0, v1);
        }
        s += F(tiles, n ? "#10261A" : "#173A26") + L(tiles, .55, "#F4ECD8", .7);
        /* the bulbs: a marquee row along the top, the count's three groups, the panel on the right */
        sbBulbs().forEach(function(t){ q = P(t[0], B.y + .01, t[1]); s += circ(q[0], q[1], t[2] === 0 ? .85 : 1.05, ["#3E4A3A", "#E8DFA8", "#6E9E6A", "#B5A15A", "#B0645A"][t[2]], .45); });
        s += L(fy(2.42, 3.34, .7, 1.79), .8, "#F4ECD8", .8);
        /* the cornice, two pennants, the clock */
        s += box(B.a - .08, B.y - B.d - .06, B.z1, B.b - B.a + .16, B.d + .12, .14, { top: sn ? "#FFFFFF" : CREAM[0], left: CREAM[0], right: CREAM[1] }, { sw: 1.3, si: .8 });
        s += pennant(P(B.a + .12, B.y - .1, B.z1 + .14), RED[0], WHT, 9) + pennant(P(B.b - .3, B.y - .1, B.z1 + .14), NAVY[0], GOLD[0], 9);
        var ck = [1.8, B.y + .02, B.z1 + .5];
        s += FO(D(ring("y", B.y - .12, ck[0], ck[2], .42, 20, 180, 360).concat(ring("y", B.y - .12, ck[0], ck[2] - .2, .42, 2, 0, 0))), CREAM[1], 1) ;
        s += FO(D(ring("y", ck[1], ck[0], ck[2], .36, 24)), gr[0], 1.3) + FO(D(ring("y", ck[1] + .01, ck[0], ck[2], .28, 24)), "#FFFDF6", .9);
        var tk = ""; for (i = 0; i < 12; i++){ var ta = i / 12 * Math.PI * 2, r1 = i % 3 ? .24 : .2; tk += D([[ck[0] + Math.cos(ta) * r1, ck[1] + .02, ck[2] + Math.sin(ta) * r1], [ck[0] + Math.cos(ta) * .26, ck[1] + .02, ck[2] + Math.sin(ta) * .26]], true); }
        s += L(tk, .6) + L(D([[ck[0], ck[1] + .02, ck[2]], [ck[0], ck[1] + .02, ck[2] + .18]], true) + D([[ck[0], ck[1] + .02, ck[2]], [ck[0] + .13, ck[1] + .02, ck[2] - .04]], true), 1.1);
        if (sn) s += F(D(ring("y", ck[1], ck[0], ck[2], .38, 10, 30, 150).concat(ring("y", ck[1], ck[0], ck[2], .3, 10, 150, 30))), "#FFFFFF");
        return s;
      },
      lights: function(){ var q = P(2.88, SB.y, 1.25), r = P(1.4, SB.y, 1.98); return T.glowAt(q[0], q[1], 9) + T.glowAt(r[0], r[1], 9); },
      bits: function(){
        var s = "", B = SB, q;
        /* every bulb on, and the panel lights up a tooth */
        sbBulbs().forEach(function(t, k){
          if (t[2] === 0 && SB_TOOTH[t[4] < 7 ? 6 - t[4] : 0].charAt(t[3]) !== "#") return;
          q = P(t[0], B.y + .01, t[1]);
          s += '<circle class="tp-twinkle" cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + (t[2] === 0 ? "1.05" : "1.25") + '" fill="' + (t[2] === 0 ? "#FFFFFF" : ["", "#FFF3B0", "#9DF08A", "#FFD23F", "#FF8A7A"][t[2]]) + '" stroke="' + INK + '" stroke-width=".4" style="animation-duration:.5s;animation-delay:' + f(-(k % 3) * .17) + 's"/>';
        });
        /* fireworks over the board */
        var c0 = P(1.8, B.y, B.z1 + 1.2);
        [[-20, -10, "#FF8A7A", 7], [2, -22, "#FFE27A", 8.4], [22, -8, "#8FD3F5", 6.4]].forEach(function(t, k){
          var cx = c0[0] + t[0], cy = c0[1] + t[1], d = "";
          for (var i = 0; i < 10; i++){ var a = i / 10 * Math.PI * 2; d += "M" + m(cx + Math.cos(a) * t[3] * .35, cy + Math.sin(a) * t[3] * .35) + " L" + m(cx + Math.cos(a) * t[3], cy + Math.sin(a) * t[3]); }
          s += L("M" + m(cx - t[0] * .2, c0[1] + 8) + " Q" + m(cx - t[0] * .1, cy + 10) + " " + m(cx, cy + 2), 1, "#FFFFFF", .7);
          s += '<g class="tp-twinkle" style="animation-duration:.7s;animation-delay:' + f(-k * .23) + 's">' + L(d, 1.6, t[2]) + circ(cx, cy, 1.3, "#FFFFFF", .5) + "</g>";
        });
        return s;
      }
    }
  };

  /* ------------------------------------------------------------------ the outfits ----------------------------------- */
  var ln = function(d, col, w, op){ return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (op ? ' opacity="' + op + '"' : "") + "/>"; };
  var HEM = "Q149.6 121 146.6 131 Q140 132 135 143 Q120 156 100 157 Q80 156 65 143 Q60 132 53.4 131 Q50.4 121 50.6 110";
  /* a ball cap, front on: its crown in six panels, a button on top, the bill toward us; logo goes on the front panel */
  function cap(c, logo){
    return p("M54 54 C48 24 70 6 100 6 C130 6 152 24 146 54 Q100 44 54 54 Z", c.c) +
      '<path d="M100 6 C112 6 126 10 136 20 C146 30 148 42 146 54 Q124 48 112 47 C116 34 114 18 100 6 Z" fill="' + c.s + '"/>' +
      ln("M100 7 C88 18 84 32 86 46 M100 7 C112 18 116 32 114 46 M100 7 C76 12 62 28 60 52 M100 7 C124 12 138 28 140 52", INK, 1.6, .7) +
      p("M54 54 C48 24 70 6 100 6 C130 6 152 24 146 54 Q100 44 54 54 Z", "none") +
      '<circle cx="72" cy="30" r="1.6" fill="' + c.s + '" stroke="' + INK + '" stroke-width="1"/><circle cx="128" cy="30" r="1.6" fill="' + c.s + '" stroke="' + INK + '" stroke-width="1"/>' +
      (logo || "") +
      /* the bill: its top, its rim, the shade under it */
      p("M50 56 Q100 44 150 56 Q156 60 152 64 Q100 78 48 64 Q44 60 50 56 Z", c.c) + '<path d="M48 64 Q100 78 152 64 Q150 68 146 68 Q100 80 54 68 Q50 68 48 64 Z" fill="' + c.u + '" ' + O2 + "/>" +
      ln("M56 59 Q100 49 144 59", c.p || INK, c.p ? 1.8 : 1, c.p ? 0 : .45) +
      '<circle cx="100" cy="5.4" r="4.6" fill="' + c.b + '" ' + O2 + "/>" +
      ln("M64 40 C64 26 76 14 92 11", "#FFFFFF", 3.2, .55) + ln("M60 58 Q76 53 92 51.6", "#FFFFFF", 1.8, .5);
  }
  var sleeves = function(col){ return p("M57 101 C50 99 43 100 38.6 105 L43.6 123 C48 120 52 118 57 118 Z", col, O3) + p("M143 101 C150 99 157 100 161.4 105 L156.4 123 C152 120 148 118 143 118 Z", col, O3); };
  /* the jersey's pinstripes, kept inside its outline: each runs from the neckline to the hem at its x */
  var hemY = function(x){
    var pts = [[50.6, 110], [53.4, 131], [65, 143], [80, 152.6], [100, 157], [120, 152.6], [135, 143], [146.6, 131], [149.4, 110]], i;
    for (i = 0; i < pts.length - 1; i++) if (x >= pts[i][0] && x <= pts[i + 1][0]){ var t = (x - pts[i][0]) / (pts[i + 1][0] - pts[i][0]); return pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t; }
    return 110;
  };
  var neckY = function(x){ var t = (x - 50.6) / 98.8; return 110 + 28 * t * (1 - t); };
  var stripes = function(){ var d = ""; for (var x = 56; x < 146; x += 7) if (Math.abs(x - 100) > 2.4) d += "M" + f(x) + " " + f(neckY(x) + 2.2) + " V" + f(hemY(x) - 2.2); return ln(d, NAVY[0], 1.1, .8); };
  var outfits = {
    "baseball-cap": {
      note: "A red ball cap with a button on top and a little white tooth on the front",
      top: cap({ c: RED[0], s: RED[1], u: "#8E2A24", b: RED[0] }, T.tinyTooth(100, 32, 1.45, "#FFFFFF")),
      say: ["Cap on. Batter up, plaque down.", "Root, root, root for the home team. Roots matter to a tooth.", "Two minutes of brushing: that's my warm-up swing."]
    },
    "catchers-mitt": {
      note: "A big round leather catcher's mitt on his hand, a ball in the pocket",
      face: /* the cuff round his wrist, the mitt's thick round pad and its thumb, the laces round the rim, the web, the pocket */
        '<g transform="translate(171 105) scale(.9) translate(-176 -106)">' +
        p("M146 112 C148 104 156 102 160 106 L162 124 C156 128 148 124 146 118 Z", LEATHER[1], O3) +
        p("M158 128 C144 120 142 96 156 84 C170 72 194 76 200 96 C206 116 194 136 176 138 C168 139 162 134 158 128 Z", LEATHER[0], O3) +
        '<path d="M176 138 C194 136 206 116 200 96 C198 90 195 86 191 83 C198 96 198 116 188 128 C184 133 180 136 176 138 Z" fill="' + LEATHER[1] + '"/>' +
        p("M158 128 C150 122 146 110 150 100 C154 106 160 110 166 112 C164 118 162 124 158 128 Z", LEATHER[1], O2) +
        ln("M152 98 L160 92 M151 104 L161 97 M153 109 L163 103 M154 93 L162 101 M151 99 L160 107", LEATHER[2], 1.4, .95) +
        ln("M154 92 C162 80 180 76 192 86 M198 100 C200 112 196 124 186 132", LEATHER[2], 2.2, .9) +
        ln("M157 88 l-2 -2.4 M164 82 l-1 -2.8 M172 79 l0 -2.8 M180 79 l1 -2.8 M188 82 l2 -2.4 M196 106 l2.8 0 M196 116 l2.6 1 M192 125 l2.2 1.8", INK, 1.2, .8) +
        '<ellipse cx="179" cy="106" rx="14" ry="13" fill="' + LEATHER[2] + '" ' + O2 + "/>" +
        '<path d="M167 100 Q179 90 191 100" fill="none" stroke="' + LEATHER[1] + '" stroke-width="1.6" opacity=".8"/>' +
        ball(179, 107, 8.6, 2) + ln("M158 92 C160 87 164 83 169 81", "#FFFFFF", 2.4, .5) +
        '<circle cx="152" cy="116" r="4" fill="' + LEATHER[2] + '" stroke="' + INK + '" stroke-width="1.2"/>' + T.tinyTooth(152, 116.4, .6, "#FFFFFF") + "</g>",
      say: ["Pop! Right in the pocket.", "I catch fastballs, never with my teeth. Mouthguards on, everyone.", "Good catch! Like catching a cavity early."]
    },
    "pinstripes": {
      note: "A white pinstripe jersey with a tooth patch, a navy cap and a bat on his shoulder",
      back: '<g transform="translate(167 127) rotate(17)">' + p("M-1.7 0 L-2 -40 Q-4.8 -64 -5 -84 Q-5 -91 0 -91 Q5 -91 5 -84 Q4.8 -64 2 -40 L1.7 0 Z", "#E2B887", O3) +
        '<path d="M2 -42 Q4.4 -64 4.6 -84 Q4.4 -89 1.6 -90 Q2.6 -64 .6 -42 Z" fill="#C49364"/>' + ln("M-2.6 -60 Q-3.4 -72 -3.2 -82", "#FFFFFF", 1.6, .6) +
        '<ellipse cx="0" cy="1" rx="4" ry="2.4" fill="#C49364" ' + O2 + '/><path d="M-1.9 -4 H1.9 M-1.9 -8 H1.9 M-2 -12 H2" stroke="' + INK + '" stroke-width="1.1" opacity=".55"/></g>',
      face: sleeves(WHT) + ln("M45 105 L48 120 M50 103 L52 119 M155 105 L152 120 M150 103 L148 119", NAVY[0], 1, .7) + ln("M41.6 108.6 L45.6 121.4 M158.4 108.6 L154.4 121.4", NAVY[0], 2.2) +
        p("M50.6 110 Q100 124 149.4 110 " + HEM + " Z", WHT, O3) + '<path d="M118 120 Q134 118 149.4 110 Q149.6 121 146.6 131 Q140 132 135 143 Q126 151 116 155 Z" fill="#E9E4DA"/>' +
        '<path d="M50.6 110 Q100 124 149.4 110 ' + HEM + ' Z" fill="none" ' + O3 + "/>" + stripes() +
        ln("M53 111.4 Q100 126.4 147 111.4", NAVY[0], 2.4) + ln("M100 118 V156", NAVY[0], 2) +
        [125, 134, 143, 151].map(function(y){ return '<circle cx="103.4" cy="' + y + '" r="1.5" fill="#FFFFFF" stroke="' + INK + '" stroke-width=".9"/>'; }).join("") +
        '<circle cx="76" cy="132" r="8" fill="' + NAVY[0] + '" ' + O2 + "/>" + T.tinyTooth(76, 132.4, 1.15, "#FFFFFF"),
      top: cap({ c: NAVY[0], s: NAVY[1], u: "#141C36", b: RED[0], p: "#FFFFFF" }, T.tinyTooth(100, 32, 1.3, "#FFFFFF")),
      say: ["Pinstripes on. Batting cleanup, and cleanup is my favorite.", "Swing, then rinse. Every pitch.", "Step up to the plate, and keep the plaque off yours."]
    }
  };

  return { k: "ballpark", homes: homes, scenes: scenes, yard: yard, outfits: outfits };
}
