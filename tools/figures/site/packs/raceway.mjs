/* The Raceway collection of Timmy's place (tools/figures/site/sets.mjs, COLLECTIONS, lists its eight pieces; the shop's
   catalog has the same rows). One self-contained function: the build hands it the kit's tools (place.mjs, TOOLS) and
   pastes its source into tools/preview/design/place.js, so it may use nothing from outside itself but T.
   Structure: packs/thanksgiving.mjs.

   A race circuit of our own: no team's colors, no logos, no sponsor names, no letters and no numbers anywhere (a number
   plate shows a tooth or a star, a timing board shows blank tiles, the podium's steps show medals).
   - home pit-garage:        a pit-lane garage: a roll-up door half open on the side with a race car's nose out on the
                             apron, Timmy's door in the front, a checkered band and a team band round the top, a start-light
                             gantry, a checkered flag and a gold tooth sign on the flat roof, red and white curbing along
                             its base, a tool chest and a stack of tires
   - scene race-circuit:     a hairpin with red and white curbs on the far hill, a grandstand under a striped canopy by the
                             straight, little cars far off; across the foot of the hill the track itself, its curbs, the
                             start line and a start-light gantry over it
   - outfit checkered-flag:  a black and white checkered flag on a short pole in his hand, waving over his shoulder
   - outfit racing-helmet:   a blue full-face helmet with a white stripe, its visor flipped up so his eyes show
   - outfit racing-suit:     a red one-piece suit: a collar, white stripes down the arms, blank patches, a checkered
                             waist, driving gloves and a gold medal on a ribbon
   - yard tire-stack:        racing tires stacked, each with a colored sidewall band, a wheel leaning on them, a wheel gun
                             and a jack; egg: the gun whirs and a tire hops off the stack
   - yard go-kart:           a small open kart: a bucket seat, a steering wheel, bumpers, a nose plate with a tooth on it;
                             egg: it rolls forward and back, its wheels turning, puffing behind
   - yard podium:            a three-step winner's podium in front of a checkered backdrop, a big gold cup on the top step,
                             two flags; egg: confetti and streamers rain down (no champagne: Timmy is a tooth)
   No ids, gradients, filters, text, images or emoji: flat fills and ink outlines. */
export function pack(T){
  var K = T.K, P = T.P, D = T.D, D2 = T.D2, f = T.f, F = T.F, O = T.O, L = T.L, FO = T.FO, G = T.G, circ = T.circ, ell = T.ell, box = T.box, cyl = T.cyl, INK = T.INK;
  var p = T.p, O2 = T.O2, O3 = T.O3, O4 = T.O4, onY = T.onY, onX = T.onX, rectUV = T.rectUV, archUV = T.archUV;
  var RED = ["#E5484D", "#B8323A", "#F27A7E"], WHT = "#FFFDF6", GOLD = ["#F2C94C", "#C9971C", "#FFF0B3"], YEL = "#FFD23F";
  var TEAM = { c: "#2F7FD0", s: "#2362A8" }, NAVY = ["#2B3A67", "#1F2A4D"], STEEL = ["#D5DBE1", "#A9B3BE", "#7C8794"];
  var ASPH = ["#6B7280", "#565C69", "#444A56"], TIRE = ["#3A3540", "#25212B", "#4C4654"], DARK = "#2B2630", WALL = ["#F1F3F5", "#CBD2DA"];
  function m(x, y){ return f(x) + " " + f(y); }
  function P3(q){ return P(q[0], q[1], q[2]); }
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
  function hull(pts){
    pts = pts.slice().sort(function(a, b){ return a[0] - b[0] || a[1] - b[1]; });
    var cr = function(o, a, b){ return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }, lo = [], hi = [], i;
    for (i = 0; i < pts.length; i++){ while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], pts[i]) <= 0) lo.pop(); lo.push(pts[i]); }
    for (i = pts.length - 1; i >= 0; i--){ while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], pts[i]) <= 0) hi.pop(); hi.push(pts[i]); }
    return lo.slice(0, -1).concat(hi.slice(0, -1));
  }
  /* a line in two strokes, ink under color */
  function rod(d, w, col){ return L(d, w + 1.6) + L(d, w, col); }
  /* the black squares of a checkered panel on a wall: cols x rows of them between (u0, v0) and (u1, v1) */
  function checks(on, pl, u0, u1, v0, v1, cols, rows){
    var d = "", w = (u1 - u0) / cols, h = (v1 - v0) / rows;
    for (var a = 0; a < cols; a++) for (var b = 0; b < rows; b++) if ((a + b) % 2 === 0) d += D(on(pl, rectUV(u0 + a * w, u0 + (a + 1) * w, v0 + b * h, v0 + (b + 1) * h)));
    return d;
  }
  /* a racing tire lying flat: its tread, a colored band on the sidewall, the hole in the middle */
  function tireFlat(cx, cy, z, r, h, band, sn){
    var s = cyl(cx, cy, z, r, z + h, r, TIRE[0], TIRE[1], TIRE[2], { sw: 1.5, si: .9 }), t = P(cx, cy, z + h), b = P(cx, cy, z + h * .7), ax = T.RX(r), ay = T.RY(r);
    s += L("M" + m(b[0] - ax, b[1]) + " A" + m(ax, ay) + " 0 0 0 " + m(b[0] + ax, b[1]), 1.3, band);
    s += '<ellipse cx="' + f(t[0]) + '" cy="' + f(t[1]) + '" rx="' + f(ax * .78) + '" ry="' + f(ay * .78) + '" fill="none" stroke="' + (sn ? "#FFFFFF" : band) + '" stroke-width="1.5"/>';
    return s + ell(t[0], t[1], ax * .5, ay * .5, "#17141B", .9);
  }
  /* a wheel standing up, its axle along y: the near face on the plane y = pl, w wide, hub at (uc, vc), radius r */
  function wheelY(pl, w, uc, vc, r, band, rim, bare){
    var back = ring("y", pl - w, uc, vc, r, 20).map(P3), front = ring("y", pl, uc, vc, r, 20).map(P3);
    var s = FO(D2(hull(back.concat(front))), TIRE[1], 1.5);
    if (bare) return s;
    s += FO(D(ring("y", pl, uc, vc, r, 24)), TIRE[0], 1) + L(D(ring("y", pl, uc, vc, r * .8, 20)), 1.1, band);
    s += FO(D(ring("y", pl, uc, vc, r * .56, 16)), rim || STEEL[0], .9);
    var c = P(uc, pl, vc); return s + circ(c[0], c[1], Math.max(.8, r * 2.2), GOLD[0], .6);
  }
  /* the same wheel's near face as a spinner (it turns while an egg plays) */
  function wheelSpin(pl, uc, vc, r, band, rim){
    var inner = '<circle cx="0" cy="0" r="1" fill="' + TIRE[0] + '" stroke="' + INK + '" stroke-width="1.1"/><circle cx="0" cy="0" r=".8" fill="none" stroke="' + band + '" stroke-width="1.1"/>' +
      '<circle cx="0" cy="0" r=".56" fill="' + (rim || STEEL[0]) + '" stroke="' + INK + '" stroke-width=".9"/><path d="M-.5 0 H.5 M0 -.5 V.5" stroke="' + STEEL[2] + '" stroke-width="1.1"/><circle cx="0" cy="0" r=".2" fill="' + GOLD[0] + '" stroke="' + INK + '" stroke-width=".6"/>';
    return T.spinner([uc, pl + .01, vc], [r, 0, 0], [0, 0, r], inner);
  }
  /* a little checkered flag on a pole, flying to the right (screen units, b: the pole's foot) */
  function checkFlag(b, h, k){
    k = k || 1;
    var x = b[0], y = b[1], t = y - h, w = 3.2 * k, hh = 3 * k, d = "", i, j;
    for (i = 0; i < 5; i++) for (j = 0; j < 3; j++) if ((i + j) % 2 === 0) d += "M" + m(x + .8 + i * w, t + j * hh + i * .3) + " h" + f(w) + " v" + f(hh) + " h" + f(-w) + " Z";
    var out = "M" + m(x + .8, t) + " L" + m(x + .8 + 5 * w, t + 1.5) + " V" + f(t + 1.5 + 3 * hh) + " L" + m(x + .8, t + 3 * hh) + " Z";
    return L("M" + m(x, y) + " V" + f(t - 1), 2.8) + L("M" + m(x, y) + " V" + f(t - 1), 1.2, STEEL[0]) + circ(x, t - 1.6, 1.4, GOLD[0], .8) + G("tp-flag", F(out, "#FFFFFF") + F(d, DARK) + O(out, 1.1));
  }
  /* a plain two-color flag on a pole, flying to the right */
  function plainFlag(b, h, col, band){
    var x = b[0], y = b[1], t = y - h;
    return L("M" + m(x, y) + " V" + f(t - 1), 2.8) + L("M" + m(x, y) + " V" + f(t - 1), 1.2, STEEL[0]) + circ(x, t - 1.6, 1.4, GOLD[0], .8) +
      G("tp-flag", FO("M" + m(x + .8, t) + " Q" + m(x + 8, t - 2) + " " + m(x + 15, t + 1.4) + " L" + m(x + 11.6, t + 5.4) + " L" + m(x + 15, t + 9.6) + " Q" + m(x + 8, t + 7) + " " + m(x + .8, t + 9.4) + " Z", col, 1.1) +
        F("M" + m(x + .8, t + 3.4) + " Q" + m(x + 7, t + 1.8) + " " + m(x + 12.6, t + 4.2) + " L" + m(x + 11.6, t + 5.4) + " L" + m(x + 12.4, t + 6.4) + " Q" + m(x + 7, t + 4.6) + " " + m(x + .8, t + 6.2) + " Z", band));
  }

  /* ------------------------------------------------------------------ the home: a pit-lane garage ------------------- */
  var homes = {
    "pit-garage": {
      note: "A pit-lane garage: a roll-up door half open with a race car's nose out on the apron, a checkered band round the top, a start-light gantry, a checkered flag and a gold tooth sign on the roof, curbing, a tool chest and a stack of tires",
      ups: ["flag", "paint"], upn: { flag: "A Timmy flag on the roof", paint: "Team paint: the band round the top, the door and the sign" },
      door: [5.5, 8.6], brush: [7.55, 9.25], statue: [3.15, 9.65], spots: { door: [6.45, 10.35] }, h: 6.4,
      eaves: [[2.42, 8.78, 3.95], [8.58, 8.78, 3.95]], foot: [2.6, 3.0, 8.4, 8.6], base: [[2.6, 8.6], [8.4, 8.6], [8.4, 3.0]], gap: [[0, 0, 14, 14]], block: [2.4, 2.7, 9.95, 9.05],
      draw: function(o){
        var u = o.up || {}, n = o.night, sn = o.snow, s = "", lights = "", i, q, w;
        var tr = (o.paint && o.paint !== "cream" && T.BOLD[o.paint]) || TEAM;
        var x0 = 2.6, x1 = 8.4, y0 = 3.0, y1 = 8.6, zw = 3.7, zc0 = 2.52, zc1 = 3.3;
        var wy = function(a, b, c, d){ return D(onY(y1, rectUV(a, b, c, d))); }, wx = function(a, b, c, d){ return D(onX(x1, rectUV(a, b, c, d))); };
        var lineY = function(list){ return D(onY(y1, list), true); }, lineX = function(list){ return D(onX(x1, list), true); };
        var dy0 = 3.85, dy1 = 7.15, dz = 2.28, sh = 1.36, cy = 5.5;
        /* the apron in front of the roll-up door: asphalt, a painted red and white edge, a yellow pit line */
        s += FO(D([[x1, dy0 - .3, 0], [9.9, dy0 - .3, 0], [9.9, dy1 + .3, 0], [x1, dy1 + .3, 0]]), sn ? "#C9D3DC" : n ? "#4E5462" : ASPH[0], 1.1);
        for (i = 0; i < 9; i++){ var a0 = dy0 - .3 + i * (dy1 - dy0 + .6) / 9, a1 = a0 + (dy1 - dy0 + .6) / 9; s += F(D([[9.66, a0, 0], [9.9, a0, 0], [9.9, a1, 0], [9.66, a1, 0]]), i % 2 ? WHT : RED[0]); }
        s += L(D([[9.66, dy0 - .3, 0], [9.66, dy1 + .3, 0]], true), .8) + L(D([[9.36, dy0 - .1, 0], [9.36, dy1 + .1, 0]], true), 1.1, YEL, .9);
        /* the walls and the flat roof */
        s += box(x0, y0, 0, x1 - x0, y1 - y0, zw, { top: sn ? "#F4F8FC" : "#6C6670", left: WALL[0], right: WALL[1] });
        var seam = ""; for (i = 1; i < 6; i++) seam += lineY([[x0 + i * .967, .34], [x0 + i * .967, zc0]]) + lineX([[y0 + i * .933, .34], [y0 + i * .933, zc0]]);
        s += L(seam, .7, INK, .16);
        s += F(wy(x0, x1, 0, .3), "#B4BCC6") + F(wx(y0, y1, 0, .3), "#959FAB") + L(lineY([[x0, .3], [x1, .3]]) + lineX([[y0, .3], [y1, .3]]), .8, INK, .5);
        /* round the top: a checkered band, the team's band over it */
        s += F(wy(x0, x1, zc0, zc1), "#FFFFFF") + F(wx(y0, y1, zc0, zc1), "#DDE2E8") + F(checks(onY, y1, x0, x1, zc0, zc1, 15, 2), DARK) + F(checks(onX, x1, y0, y1, zc0, zc1, 14, 2), "#1E1A22");
        s += L(lineY([[x0, zc0], [x1, zc0]]) + lineX([[y0, zc0], [y1, zc0]]), 1);
        s += FO(wy(x0, x1, zc1, zw), tr.c, 1.1) + FO(wx(y0, y1, zc1, zw), tr.s, 1.1) + L(lineY([[x0, zw - .16], [x1, zw - .16]]) + lineX([[y0, zw - .16], [y1, zw - .16]]), .7, "#FFFFFF", .5);
        /* the front: the office window, Timmy's door, a timing board of blank tiles */
        s += FO(wy(2.95, 4.35, 1.0, 2.2), STEEL[2], 1.2);
        w = T.win("y", y1, 3.05, 4.25, 1.1, 2.1, { night: n }); s += w.s; lights += w.lights;
        s += FO(wy(4.9, 6.1, 0, 2.32), STEEL[2], 1.3) + FO(wy(5.02, 5.98, 0, 2.2), tr.c, 1.2);
        var dg = wy(5.18, 5.82, 1.25, 2.02);
        s += FO(dg, n ? K.lit : K.glassDay, 1) + L(wy(5.18, 5.82, .3, 1.02), .8, INK, .45);
        q = P(5.84, y1, 1.12); s += circ(q[0], q[1], 1, GOLD[0], .6);
        if (n){ q = P(5.5, y1, 1.6); lights += T.glowAt(q[0], q[1], 8) + FO(dg, K.lit, 1); }
        s += FO(wy(6.6, 8.02, .98, 2.22), DARK, 1.2);
        [[YEL, 1.5], [WHT, 1.1], [RED[0], 1.3], ["#5FD08A", .9]].forEach(function(t, k){
          var v = 1.94 - k * .27;
          s += F(wy(6.72, 6.92, v, v + .17), t[0]) + F(wy(7.0, 7.0 + t[1] * .56, v, v + .17), n ? "#FFF3C4" : "#E6E9EE", .9);
        });
        /* a lamp over Timmy's door */
        q = P(5.5, y1 + .1, 2.44); s += FO("M" + m(q[0] - 3, q[1]) + " h6 l-1.2 2.6 h-3.6 z", n ? K.litHot : "#FFF3C4", .9) + L("M" + m(q[0] - 3.6, q[1]) + " h7.2", 1.6);
        if (n) lights += T.glowAt(q[0], q[1] + 3, 7);
        /* the side: the roll-up door, half open, the garage inside */
        s += FO(wx(dy0 - .12, dy1 + .12, 0, dz + .26), STEEL[2], 1.3);
        s += FO(wx(dy0, dy1, 0, dz), n ? "#8A6E3E" : "#2E2A36", 1.1) + F(wx(dy0, dy1, 0, .62), n ? "#A88A52" : "#474250");
        s += L(lineX([[dy0, .62], [dy1, .62]]), .7, INK, .5) + L(lineX([[dy0 + .5, .9], [dy0 + .5, sh]]) + lineX([[dy1 - .5, .9], [dy1 - .5, sh]]), 1.2, n ? "#C9A866" : "#5A5464", .8);
        s += FO(wx(dy0, dy1, sh, dz), STEEL[1], 1.1);
        var slat = ""; for (var z = sh + .26; z < dz - .05; z += .15) slat += lineX([[dy0, z], [dy1, z]]);
        s += L(slat, .6, INK, .4) + FO(wx(dy0, dy1, sh, sh + .13), YEL, .9);
        if (n){ q = P(x1, cy, .7); lights += T.glowAt(q[0], q[1], 15); }
        /* the race car, its nose out on the apron: the far wheel, the front wing, the nose, the near wheel */
        s += wheelY(cy - .62, .34, 8.98, .33, .33, YEL);
        s += rod(D([[8.6, cy - .36, .44], [8.98, cy - .7, .36]], true) + D([[8.6, cy + .36, .44], [8.98, cy + .64, .36]], true), .7, STEEL[1]);
        var wg = { top: "#FFFFFF", left: "#E6E9EE", right: "#C3CAD3" }, ep = { top: tr.c, left: tr.c, right: tr.s };
        s += box(9.4, cy - 1.04, .08, .46, .08, .3, ep, { sw: 1, si: .6 }) + box(9.46, cy - .98, .12, .36, 1.96, .07, wg, { sw: 1.1, si: .7 });
        s += FO(D(onX(x1 + .01, [[cy - .3, .66], [cy + .3, .66], [cy + .2, 1.02], [cy - .2, 1.02]])), "#1E1A22", 1) + F(D(onX(x1 + .02, [[cy - .2, .72], [cy + .2, .72], [cy + .13, .94], [cy - .13, .94]])), n ? "#7FB6CC" : "#9FD8F0", .9);
        s += FO(D([[x1, cy + .42, .2], [9.74, cy + .16, .2], [9.74, cy + .16, .38], [x1, cy + .42, .68]]), RED[0], 1.2);
        s += FO(D([[9.74, cy - .16, .2], [9.74, cy + .16, .2], [9.74, cy + .16, .38], [9.74, cy - .16, .38]]), RED[1], 1.2);
        s += FO(D([[x1, cy - .42, .68], [x1, cy + .42, .68], [9.74, cy + .16, .38], [9.74, cy - .16, .38]]), RED[2], 1.2);
        s += F(D([[x1, cy - .12, .68], [x1, cy + .12, .68], [9.74, cy + .05, .38], [9.74, cy - .05, .38]]), "#FFFFFF");
        q = P(8.86, cy, .58); s += ell(q[0], q[1], 2.6, 1.5, "#FFFFFF", .7) + T.tinyTooth(q[0], q[1] + .1, .26, GOLD[0]);
        s += box(9.4, cy + .96, .08, .46, .08, .3, ep, { sw: 1, si: .6 });
        s += wheelY(cy + .98, .34, 8.98, .33, .33, YEL);
        /* a stack of tires at the far end of the side wall, a tool chest by the near corner */
        [RED[0], YEL, "#FFFFFF"].forEach(function(c, k){ s += tireFlat(8.92, 3.32, k * .27, .36, .27, c, sn && k === 2); });
        s += box(x1, 7.42, 0, .52, .92, 1.1, { top: "#3B3644", left: RED[0], right: RED[1] }, { sw: 1.4, si: .9 });
        var dr = ""; [.3, .56, .82].forEach(function(z){ dr += D(onX(8.92, [[7.42, z], [8.34, z]]), true); });
        s += L(dr, .8, INK, .6);
        [.16, .43, .69, .95].forEach(function(z){ s += L(D(onX(8.93, [[7.72, z], [8.04, z]]), true), 1.3, STEEL[0]); });
        s += box(8.5, 7.56, 1.1, .24, .3, .14, { top: TEAM.c, left: TEAM.c, right: TEAM.s }, { sw: 1, si: .6 }) + (sn ? ell.apply(null, P(8.66, 7.95, 1.12).concat([3.4, 1.3, "#FFFFFF", 0])) : "");
        /* red and white curbing along the base, a step at Timmy's door */
        var cb = function(x, y, wd, dp, k){ return box(x, y, 0, wd, dp, .13, k % 2 ? { top: sn ? "#FFFFFF" : WHT, left: "#EDE8DC", right: "#D5CEC0" } : { top: sn ? "#FFFFFF" : RED[2], left: RED[0], right: RED[1] }, { sw: 1, si: .6 }); };
        for (i = 0; i < 5; i++) s += cb(x0 + i * .45, y1, .45, .28, i);
        for (i = 0; i < 5; i++) s += cb(6.15 + i * .45, y1, .45, .28, i + 1);
        s += cb(x1, 8.36, .28, .52, 0);
        s += box(4.85, y1, 0, 1.3, .44, .14, { top: sn ? "#FFFFFF" : "#E6E1EA", left: K.stone, right: K.stoneShade }, { sw: 1.3, si: .8 });
        /* the roof: the back parapets, the flags, the start-light gantry, the front parapets, the sign */
        var par = { top: sn ? "#FFFFFF" : "#F4F6F8", left: "#E3E7EB", right: "#B9C2CC" }, thin = { sw: 1.2, si: .8 };
        s += box(x0, y0, zw, .14, y1 - y0, .26, par, thin) + box(x0, y0, zw, x1 - x0, .14, .26, par, thin);
        /* two racing stripes painted down the roof */
        if (!sn) s += F(D([[5.08, y0 + .14, zw], [5.36, y0 + .14, zw], [5.36, y1 - .14, zw], [5.08, y1 - .14, zw]]) + D([[5.64, y0 + .14, zw], [5.92, y0 + .14, zw], [5.92, y1 - .14, zw], [5.64, y1 - .14, zw]]), "#FFFFFF", n ? .5 : .82);
        if (sn) s += ell.apply(null, P(5.2, 6.2, zw).concat([14, 3.4, "#FFFFFF", 0]));
        s += checkFlag(P(3.25, 3.55, zw), 22, 1.15);
        if (u.flag) s += T.flagOn(5.9, 3.5, zw, 2.5);
        /* a vent on the roof */
        s += box(3.5, 5.3, zw, .8, .6, .3, { top: sn ? "#FFFFFF" : STEEL[0], left: STEEL[0], right: STEEL[1] }, thin);
        var gx = 8.02, gz = zw + .96;
        s += rod(D([[gx + .08, 4.25, zw], [gx + .08, 4.25, gz]], true) + D([[gx + .08, 6.75, zw], [gx + .08, 6.75, gz]], true), 1.5, STEEL[1]);
        s += box(gx, 3.95, gz, .2, 3.1, .44, { top: sn ? "#FFFFFF" : "#4C4654", left: "#3B3644", right: DARK }, { sw: 1.3, si: .8 });
        var lamps = "";
        for (i = 0; i < 5; i++){
          var ly = 4.4 + i * .55;
          s += FO(D(ring("x", gx + .21, ly, gz + .22, .15, 14)), n ? "#FF5A4A" : "#C2392E", .8);
          q = P(gx + .21, ly, gz + .22); s += circ(q[0] - .5, q[1] - .6, .5, "#FFFFFF");
          if (n) lamps += T.glowAt(q[0], q[1], 4.6) + FO(D(ring("x", gx + .21, ly, gz + .22, .15, 14)), "#FF6A55", .8);
        }
        lights += lamps;
        s += box(x1 - .14, y0, zw, .14, y1 - y0, .26, par, thin) + box(x0, y1 - .14, zw, x1 - x0, .14, .26, par, thin);
        /* the sign over Timmy's door: a gold tooth */
        s += FO(D(onY(y1 - .2, archUV(4.72, 6.28, zw + .02, zw + 1.5, 10))), sn ? "#FFFFFF" : "#B9C2CC", 1.1);
        s += FO(D(onY(y1 - .06, archUV(4.72, 6.28, zw + .02, zw + 1.5, 10))), "#FFFFFF", 1.3) + L(D(onY(y1 - .06, archUV(4.86, 6.14, zw + .16, zw + 1.36, 10))), 1.7, tr.c);
        q = P(5.5, y1 - .06, zw + .7); s += T.tinyTooth(q[0], q[1], 1.05, GOLD[0]) + L("M" + m(q[0] - 2.6, q[1] - 3.8) + " q.5 -1.4 1.7 -1.6", .9, "#FFFFFF", .85);
        if (n) lights += T.glowAt(q[0], q[1], 9);
        if (n) lights += T.firefly(128, 150, .3) + T.firefly(286, 136, 1.4);
        return { body: s, lights: lights };
      }
    }
  };

  /* ------------------------------------------------------------------ the scene: race day at the circuit ------------ */
  var HT = T.HILL_TOP;
  /* a stretch of track in the backdrop: ink, a white edge (red and white where it is curbed), the asphalt */
  function ribbon(d, w, o, curb){
    var as = o.snow ? "#8A93A0" : o.night ? "#3E4452" : ASPH[0], s = L(d, w + 2.6) + L(d, w + 1.2, o.night ? "#C9CED6" : "#FFFFFF");
    if (curb) s += L(d, w + 1.2, o.night ? "#B8444A" : RED[0]).replace("/>", ' stroke-dasharray="3 3" stroke-linecap="butt"/>');
    return s + L(d, w - 1.6, as);
  }
  /* a little open-wheel race car from the side (x: its middle, y: the road, dir: 1 heading right) */
  function carSide(x, y, k, dir, col, o){
    var X = function(a){ return f(x + a * k * dir); }, Y = function(b){ return f(y - b * k); }, s = "";
    s += FO("M" + X(-7.4) + " " + Y(5) + " L" + X(-4.6) + " " + Y(5) + " L" + X(-4.6) + " " + Y(3.8) + " L" + X(-7.4) + " " + Y(3.8) + " Z", o.night ? "#C9CED6" : "#FFFFFF", .6) + L("M" + X(-5.8) + " " + Y(3.8) + " L" + X(-5.2) + " " + Y(2.2), .8);
    s += FO("M" + X(-6.4) + " " + Y(.8) + " L" + X(-5.6) + " " + Y(2.7) + " L" + X(-1.4) + " " + Y(3.2) + " L" + X(1.2) + " " + Y(2.1) + " L" + X(7.4) + " " + Y(1.2) + " L" + X(7.4) + " " + Y(.6) + " Z", col, .7);
    s += circ(x - .4 * k * dir, y - 3.4 * k, 1.2 * k, YEL, .5) + L("M" + X(5.8) + " " + Y(.4) + " L" + X(8.4) + " " + Y(.4), 1.2);
    s += circ(x - 4.2 * k * dir, y - 1.4 * k, 1.6 * k, DARK, .5) + circ(x + 4.6 * k * dir, y - 1.3 * k, 1.5 * k, DARK, .5) + circ(x - 4.2 * k * dir, y - 1.4 * k, .5 * k, STEEL[0]) + circ(x + 4.6 * k * dir, y - 1.3 * k, .5 * k, STEEL[0]);
    if (o.night) s += F("M" + X(7.4) + " " + Y(1.4) + " L" + X(17) + " " + Y(3) + " L" + X(17) + " " + Y(-.4) + " Z", "#FFF3C4", .3);
    return s;
  }
  /* the grandstand by the straight: rows of seats and the crowd in them, a red and white striped canopy on thin posts,
     pennants along its roof (screen units: x0 to x1, its foot at gy) */
  function grandstand(o, x0, x1, gy){
    var n = o.night, sn = o.snow, s = "", i, x, top = gy - 27, R = T.rng(61);
    s += FO("M" + m(x0, gy) + " V" + f(top) + " H" + f(x1) + " V" + f(gy) + " Z", n ? "#3A4560" : sn ? "#DCE6EF" : "#C3CCD4", 1.1);
    var cc = n ? ["#B9A0D8", "#8FC9C6", "#D9A0B8", "#C9C08E", "#E6E0EA"] : ["#F2735E", "#FFD23F", "#FFFFFF", "#7FB7E8", "#F7A3BA", "#B08CFF"];
    for (i = 0; i < 6; i++){
      var y = top + 2.2 + i * 4.2;
      s += F("M" + m(x0 + 1.2, y) + " H" + f(x1 - 1.2) + " v2.6 H" + f(x0 + 1.2) + " Z", n ? "#2A4A7A" : sn ? "#F4F8FC" : "#3F6FB0");
      if (!sn) for (x = x0 + 2.6; x < x1 - 2; x += 2.5) if (R() > .3) s += circ(x + R(), y - .3 + R() * .8, 1.05, cc[Math.floor(R() * cc.length)], 0);
    }
    var mid = (x0 + x1) / 2, ai = "M" + m(mid - 11, top + 1) + " V" + f(gy) + " M" + m(mid + 11, top + 1) + " V" + f(gy);
    s += L(ai, 1.4, n ? "#4E5A78" : sn ? "#FFFFFF" : "#E3E8EC");
    /* the canopy: its posts, the striped roof seen from a little below, its valance */
    var ry0 = top - 13, ry1 = top - 4, sk = 4, ns = 10, sw = (x1 - x0 + 8) / ns, post = "";
    [x0 + 1, mid - 11, mid + 11, x1 - 1].forEach(function(px){ post += "M" + m(px, ry1) + " V" + f(top + 1.6); });
    s += L(post, 1.3, INK, .85);
    for (i = 0; i < ns; i++){
      var a = x0 - 4 + i * sw, b = a + sw;
      s += F("M" + m(a + sk, ry0) + " L" + m(b + sk, ry0) + " L" + m(b, ry1) + " L" + m(a, ry1) + " Z", sn ? "#FFFFFF" : i % 2 ? (n ? "#D9D6CC" : WHT) : (n ? "#B8444A" : RED[0]));
    }
    s += O("M" + m(x0 - 4 + sk, ry0) + " L" + m(x1 + 4 + sk, ry0) + " L" + m(x1 + 4, ry1) + " L" + m(x0 - 4, ry1) + " Z", 1.2);
    s += FO("M" + m(x0 - 4, ry1) + " H" + f(x1 + 4) + " v2.4 H" + f(x0 - 4) + " Z", n ? "#27508A" : TEAM.c, .9);
    [[x0 + 8, RED[0]], [mid + 2, YEL], [x1 - 4, TEAM.c]].forEach(function(t){
      s += L("M" + m(t[0], ry0) + " V" + f(ry0 - 9), 1.8) + L("M" + m(t[0], ry0) + " V" + f(ry0 - 9), .7, "#D9DFE5") + FO("M" + m(t[0] + .4, ry0 - 9) + " L" + m(t[0] + 7.4, ry0 - 7) + " L" + m(t[0] + .4, ry0 - 5) + " Z", n ? "#8A86A8" : t[1], .7);
    });
    if (n) for (i = 0; i < 9; i++){ var fx = x0 + 4 + R() * (x1 - x0 - 8), fy = top + 3 + R() * 22; s += '<circle class="tp-twinkle" cx="' + f(fx) + '" cy="' + f(fy) + '" r="1" fill="#FFFFFF" style="animation-delay:' + f(i * .37 % 2.8) + 's"/>'; }
    return s;
  }
  /* a floodlight mast by the grandstand */
  function mast(x, y0, y1, o){
    var n = o.night, s = L("M" + m(x, y0) + " V" + f(y1 + 6), 2.6) + L("M" + m(x, y0) + " V" + f(y1 + 6), 1.1, n ? "#55617A" : STEEL[1]);
    s += FO("M" + m(x - 7, y1) + " h14 l-1 7 h-12 z", n ? "#323A4C" : STEEL[2], 1.2);
    for (var c = 0; c < 3; c++) s += circ(x - 4 + c * 4, y1 + 3.4, 1.5, n ? "#FFF6CF" : "#ECE8DA", .5);
    if (n) s += circ(x, y1 + 3.4, 22, "#FFE9A8", 0).replace("/>", ' opacity=".14"/>') + circ(x, y1 + 3.4, 12, "#FFF0B8", 0).replace("/>", ' opacity=".22"/>');
    return s;
  }
  /* the track across the foot of the hill, outside the yard, along x = 18: asphalt between red and white curbs, the
     checkered start line, the grid's slots behind it */
  var TRK = { a: 17.0, b: 19.3, ya: -1, yb: 18.4, line: 6.4 };
  function footTrack(o){
    var n = o.night, sn = o.snow, s = "", y, i, as = sn ? "#98A2AE" : n ? "#4A505E" : ASPH[0];
    s += F(D([[TRK.a - .3, TRK.ya, 0], [TRK.b + .3, TRK.ya, 0], [TRK.b + .3, TRK.yb, 0], [TRK.a - .3, TRK.yb, 0]]), n ? "#C9CED6" : "#FFFFFF");
    for (i = 0, y = TRK.ya; y < TRK.yb; y += .62, i++){
      if (i % 2) continue;
      var c = n ? "#B8444A" : RED[0];
      s += F(D([[TRK.a - .3, y, 0], [TRK.a, y, 0], [TRK.a, y + .62, 0], [TRK.a - .3, y + .62, 0]]), c) + F(D([[TRK.b, y, 0], [TRK.b + .3, y, 0], [TRK.b + .3, y + .62, 0], [TRK.b, y + .62, 0]]), c);
    }
    s += F(D([[TRK.a, TRK.ya, 0], [TRK.b, TRK.ya, 0], [TRK.b, TRK.yb, 0], [TRK.a, TRK.yb, 0]]), as);
    s += L(D([[TRK.a - .3, TRK.ya, 0], [TRK.a - .3, TRK.yb, 0]], true) + D([[TRK.b + .3, TRK.ya, 0], [TRK.b + .3, TRK.yb, 0]], true), 1.2) + L(D([[TRK.a, TRK.ya, 0], [TRK.a, TRK.yb, 0]], true) + D([[TRK.b, TRK.ya, 0], [TRK.b, TRK.yb, 0]], true), .7, INK, .5);
    /* tire marks, the start line, the grid */
    s += L(D([[17.5, 1.2, 0], [17.62, 3.0, 0], [17.5, 5.4, 0]], true) + D([[18.7, 9.6, 0], [18.84, 11.4, 0], [18.74, 13.6, 0]], true), 1.4, "#2B2630", .22);
    var cw = (TRK.b - TRK.a) / 8, sq = "";
    s += F(D([[TRK.a, TRK.line, 0], [TRK.b, TRK.line, 0], [TRK.b, TRK.line + .56, 0], [TRK.a, TRK.line + .56, 0]]), "#FFFFFF");
    for (i = 0; i < 8; i++) for (var j = 0; j < 2; j++) if ((i + j) % 2 === 0) sq += D([[TRK.a + i * cw, TRK.line + j * .28, 0], [TRK.a + (i + 1) * cw, TRK.line + j * .28, 0], [TRK.a + (i + 1) * cw, TRK.line + (j + 1) * .28, 0], [TRK.a + i * cw, TRK.line + (j + 1) * .28, 0]]);
    s += F(sq, DARK);
    var slot = ""; [[17.2, 8.2], [18.3, 9.4], [17.2, 10.6], [18.3, 11.8], [17.2, 13.0], [18.3, 14.2]].forEach(function(t){ slot += D([[t[0], t[1] + .5, 0], [t[0], t[1], 0], [t[0] + .8, t[1], 0], [t[0] + .8, t[1] + .5, 0]], true); });
    s += L(slot, 1.1, n ? "#C9CED6" : "#FFFFFF", .9);
    if (sn) for (y = TRK.ya + .8; y < TRK.yb; y += 1.9) s += ell.apply(null, P(18.1 + (y % 2 ? .5 : -.5), y, 0).concat([5, 1.6, "#FFFFFF", 0, .7]));
    return s;
  }
  /* the start-light gantry over the track: two posts, a beam, five lamps in a row (red by day, lit at night) */
  function startGantry(o){
    var n = o.night, y = TRK.line - .15, xa = TRK.a - .55, xb = TRK.b + .55, zt = 3.1, s = "", i, q;
    q = P(xa, y, 0); s += ell(q[0], q[1] + .6, 5, 1.8, "#1B2A3A", 0, .14); q = P(xb, y, 0); s += ell(q[0], q[1] + .6, 5, 1.8, "#1B2A3A", 0, .14);
    s += rod(D([[xa, y, 0], [xa, y, zt]], true), 1.8, n ? "#8E98A3" : STEEL[0]);
    s += box(xa - .12, y - .1, zt - .2, xb - xa + .24, .2, .62, { top: o.snow ? "#FFFFFF" : "#4C4654", left: "#3B3644", right: DARK }, { sw: 1.4, si: .9 });
    for (i = 0; i < 5; i++){
      var lx = xa + .5 + i * (xb - xa - 1) / 4;
      s += FO(D(ring("y", y + .11, lx, zt + .11, .19, 14)), n ? "#FF5A4A" : "#C2392E", .8);
      q = P(lx, y + .11, zt + .11); s += circ(q[0] - .6, q[1] - .7, .55, "#FFFFFF") + (n ? circ(q[0], q[1], 5, "#FF6A55", 0).replace("/>", ' opacity=".3"/>') : "");
    }
    s += rod(D([[xb, y, 0], [xb, y, zt - .2]], true), 1.8, n ? "#8E98A3" : STEEL[0]);
    s += checkFlag(P(xa, y, zt + .42), 12, .8);
    return s;
  }
  /* by the track: a wall of painted tires, cones, a marshal's flag, a braking board of plain bars */
  function tireWall(sx, sy, o){
    var s = ell(sx + 6, sy + 4, 14, 3, "#1B2A3A", 0, .12);
    for (var j = 0; j < 3; j++){
      var cx = sx - 5 + j * 6.4, cy = sy + j * 3.7, col = o.snow ? "#F4F8FC" : j % 2 ? (o.night ? "#C9CED6" : "#FFFFFF") : (o.night ? "#B8444A" : RED[0]);
      s += FO("M" + m(cx - 3.8, cy - 8.4) + " V" + f(cy) + " a3.8 1.9 0 0 0 7.6 0 V" + f(cy - 8.4) + " Z", col, 1.1) + L("M" + m(cx - 3.8, cy - 4.2) + " a3.8 1.9 0 0 0 7.6 0", .8, INK, .6) + ell(cx, cy - 8.4, 3.8, 1.9, col, 1) + ell(cx, cy - 8.4, 1.8, .9, DARK, 0);
    }
    return s;
  }
  function cone(sx, sy, o){
    var c = o.night ? "#C9742A" : "#F28C28";
    return ell(sx, sy, 4.4, 1.7, c, .9) + FO("M" + m(sx - 3, sy - .4) + " L" + m(sx - .9, sy - 9) + " h1.8 L" + m(sx + 3, sy - .4) + " Q" + m(sx, sy + 1.2) + " " + m(sx - 3, sy - .4) + " Z", c, 1) +
      F("M" + m(sx - 2, sy - 4.4) + " L" + m(sx - 1.4, sy - 6.8) + " h2.8 L" + m(sx + 2, sy - 4.4) + " Z", o.snow ? "#FFFFFF" : "#FFFDF6") + (o.snow ? circ(sx, sy - 9, 1.3, "#FFFFFF", 0) : "");
  }
  function marshal(sx, sy, o, col){
    var s = ell(sx, sy + .6, 6, 2, "#1B2A3A", 0, .12) + FO("M" + m(sx - 4.4, sy) + " v-6 h8.8 v6 z", o.night ? "#B9A66A" : "#F2D377", 1) + L("M" + m(sx - 4.4, sy - 3) + " h8.8", .8, "#B98F2E");
    if (o.snow) s += ell(sx, sy - 6, 4.6, 1.3, "#FFFFFF", 0);
    return s + plainFlag([sx + 6.4, sy + .6], 15, col, "#FFFFFF");
  }
  function brakeBoard(x, y, bars, o){
    var b = P(x, y, 0), t = P(x, y, 1.15), s = L(T.seg(b, t), 2.4) + L(T.seg(b, t), 1, STEEL[0]), d = "";
    s += FO(D(onY(y + .02, rectUV(x - .42, x + .42, .7, 1.5))), o.night ? "#D9D6CC" : "#FFFFFF", 1);
    for (var i = 0; i < bars; i++){ var u = x - .26 + (i + (3 - bars) / 2) * .26; d += D(onY(y + .03, [[u - .06, .82], [u + .06, 1.38]]), true); }
    return s + L(d, 1.7, o.night ? "#B8444A" : RED[0]);
  }
  var scenes = {
    "race-circuit": T.hillScene({ farLift: 0,
      note: "Race day: a hairpin with red and white curbs on the far hill, a grandstand under a striped canopy, little cars far off, and the track itself across the foot of the hill, under its start lights",
      path: "stones", treeKind: "round", lamp: "iron", grade: ["#FFE9B8", .04],
      ground: function(o){ return o.snow ? ["#F7FBFF", "#E8F0F8", "#D6E4F1", "#BCD2E6"] : o.night ? ["#4F8E5E", "#458253", "#3B7549", "#2E5F3B"] : ["#A6DC88", "#95D078", "#80C267", "#5FA650"]; },
      landExtra: function(o){ return footTrack(o); },
      sky: function(o){
        if (o.night) return T.bands(["#141C42", "#1A2550", "#22305F", "#2B3C6E"], 0, 300) + T.starField(29, 20, 80) + T.moon(66, 34);
        return T.bands(["#8FD0F6", "#A6DAF8", "#BDE4FA", "#D6EFFC"], 0, 300) + T.sun(68, 32) + T.cloud(172, 22, .6) + T.cloud(318, 30, .75);
      },
      far: function(o){
        var n = o.night, sn = o.snow, s = "";
        var hc = sn ? ["#EEF5FB", "#E2EDF6", "#D3E2EF"] : n ? ["#3F7458", "#37694F", "#2F5C45"] : ["#C6EBB0", "#B0DE98", "#9BD084"];
        var tc = sn ? ["#F7FBFF", "#DCEAF6"] : n ? ["#2F5E48", "#254E3B"] : ["#6DB862", "#4F9A52"];
        /* the far ridge and its trees */
        var rd = "M0 94 Q46 78 104 82 Q160 62 222 72 Q282 56 336 70 Q372 64 400 74";
        s += F(rd + " V300 H0 Z", hc[0]) + L(rd, 1.2, INK, .45);
        [[150, 66, 6], [162, 63, 7.4], [174, 66, 5.6], [226, 68, 6], [238, 65, 7], [296, 61, 6.4], [308, 63, 5.4]].forEach(function(q, k){ s += T.canopy(q[0], q[1], q[2], tc, 30 + k); });
        /* the hairpin's hill on the left: the track climbs it, turns round and dives behind Timmy's hill */
        var hd = "M180 98 Q112 58 20 72";
        s += F(hd + " V300 H180 Z", hc[1]) + L(hd, 1.2, INK, .45);
        [[60, 62, 7], [72, 60, 6], [134, 70, 6]].forEach(function(q, k){ s += T.canopy(q[0], q[1], q[2], tc, 50 + k); });
        var bend = "M166 82 C138 77 104 74 82 74 C61 74 51 80 52 87 C53 94 63 96.4 75 97.4 C88 98.4 102 101 118 107";
        s += ribbon(bend, 6.6, o, false);
        s += ribbon("M96 74.4 C90 74.1 86 74 82 74 C61 74 51 80 52 87 C53 94 63 96.4 75 97.4 C80 97.8 84 98.4 88 99", 6.6, o, true);
        s += carSide(124, 77.6, .78, -1, n ? "#3F6FB0" : TEAM.c, o) + carSide(84, 100.2, .92, 1, n ? "#B8444A" : RED[0], o);
        /* a marshal's post at the apex */
        s += FO("M66 86 h7 v-5 h-7 z", n ? "#B9A66A" : "#F2D377", .8) + L("M74 86 V75", 1.6) + L("M74 86 V75", .7, "#D9DFE5") + FO("M74.4 75 l6 1.8 -6 2 z", n ? "#C9B13E" : YEL, .7);
        /* the straight on the right: the grandstand behind it, a floodlight mast, a car going by */
        s += F("M236 104 H400 V300 H236 Z", hc[1]);
        s += mast(274, 100, 44, o) + grandstand(o, 286, 352, 101);
        s += ribbon("M240 104.4 H404", 6.6, o, false);
        s += carSide(330, 106.4, .92, -1, n ? "#C9B13E" : YEL, o);
        s += F("M236 109 H400 V300 H236 Z", hc[2]) + L("M236 109 H400", .9, INK, .4);
        return s;
      },
      flat: function(o, on){
        var ok = function(sx, sy, x, y){ return on(sx, sy, x, y) && !(x > 16.2 && x < 20.1); };
        if (o.snow) return T.scatter(181, 10, ok, function(sx, sy){ return ell(sx, sy, 3, 1.2, "#DCEAF6", 0); }).join("");
        var tcol = o.night ? "#3B7549" : "#5FA650";
        return T.scatter(181, 30, ok, function(sx, sy){ return T.tuft(sx, sy, tcol, .75); }).join("") +
          T.scatter(182, 12, ok, function(sx, sy){ var c = o.night ? "#B9C9B0" : "#FFFFFF"; return circ(sx - 1.2, sy, 1.1, c, .4) + circ(sx + 1.2, sy, 1.1, c, .4) + circ(sx, sy - 1.4, 1.1, c, .4) + circ(sx, sy - .4, .6, "#FFE27A"); }).join("");
      },
      props: function(o, on){
        var ok = function(sx, sy, x, y){ return on(sx, sy, x, y) && !(x > 15.6 && x < 20.4); };
        var tc = o.snow ? ["#F7FBFF", "#DCEAF6"] : o.night ? ["#3F7550", "#336244"] : ["#7CC46A", "#4F9A52"];
        var out = T.scatter(183, 8, ok, function(sx, sy, i, R, x, y){
          var k = i % 4, s;
          if (k === 0) s = tireWall(sx, sy, o);
          else if (k === 1) s = ell(sx + 3, sy + .8, 9, 2.4, "#1B2A3A", 0, .12) + cone(sx - 3, sy, o) + cone(sx + 5, sy + 2.4, o);
          else if (k === 2) s = marshal(sx, sy, o, i % 8 === 2 ? (o.night ? "#C9B13E" : YEL) : (o.night ? "#4FA872" : "#5FD08A"));
          else s = T.canopy(sx, sy - 7, 8 + R() * 3, tc, 44 + i);
          return { x: x, y: y, s: s };
        });
        /* the start-light gantry, and the braking boards before the line: three bars, two, one */
        out.push({ x: TRK.b + .55, y: TRK.line, s: startGantry(o) });
        [[11.6, 3], [9.9, 2], [8.2, 1]].forEach(function(t){ out.push({ x: 16.25, y: t[0], s: brakeBoard(16.25, t[0], t[1], o) }); });
        return out;
      }
    })
  };

  /* ------------------------------------------------------------------ the yard -------------------------------------- */
  /* the tire stack: where its top tire sits, and the wheel gun */
  var TS = { x: 1.3, y: 1.4, r: .6, h: .4, n: 4 };
  function wheelGun(x, y){
    /* a pistol-grip impact wrench, its socket to the right, and its air hose */
    return L("M" + m(x - 6, y - 1) + " q-5 2.4 -6.6 8 q-1 4 2.4 6", 2.6) + L("M" + m(x - 6, y - 1) + " q-5 2.4 -6.6 8 q-1 4 2.4 6", 1.2, YEL) +
      FO("M" + m(x - 4.4, y - .4) + " l-1.6 6.4 h3.6 l1.2 -6 z", DARK, .9) +
      FO("M" + m(x - 6.4, y - 4.4) + " h9 q1.6 0 1.6 1.6 v1.6 q0 1.6 -1.6 1.6 h-9 q-1.6 0 -1.6 -1.6 v-1.6 q0 -1.6 1.6 -1.6 z", TEAM.c, 1) + F("M" + m(x - 6.4, y - 1.6) + " h9 q1.2 0 1.5 -1 v.6 q0 1.6 -1.6 1.6 h-9 q-1.4 0 -1.6 -1.6 q.4 .4 1.7 .4 z", TEAM.s) +
      FO("M" + m(x + 4.2, y - 3.6) + " h3.4 v3.2 h-3.4 z", STEEL[0], .8) + FO("M" + m(x + 7.6, y - 3) + " h2 v2 h-2 z", STEEL[2], .7) + L("M" + m(x - 5, y - 3.2) + " h5", .9, "#FFFFFF", .7);
  }
  /* the kart: its wheels (hub x, hub z, radius), far side then near side */
  var KW = { rear: [.85, .34, .34], front: [2.58, .29, .29], far: 1.14, near: 2.76, w: .3 };
  /* the podium: its three steps (x0, x1, height, the medal on its front) */
  var PD = { y0: 1.55, y1: 2.6, steps: [[.42, 1.4, .72, ["#D5DBE1", "#8E98A3"]], [1.4, 2.4, 1.12, [GOLD[0], GOLD[1]]], [2.4, 3.38, .48, ["#D89A5E", "#A46A34"]]] };
  /* a trophy cup in screen units: its foot at (x, y), k its size */
  function cup(x, y, k){
    var q = function(a, b){ return m(x + a * k, y - b * k); }, s = "";
    s += FO("M" + q(-5, 0) + " L" + q(-5, 2.6) + " L" + q(5, 2.6) + " L" + q(5, 0) + " Z", "#4A3550", 1.2) + F("M" + q(-2.6, .7) + " L" + q(-2.6, 1.9) + " L" + q(2.6, 1.9) + " L" + q(2.6, .7) + " Z", GOLD[0]);
    /* the handles */
    s += L("M" + q(-5.6, 14.6) + " C" + q(-11.4, 15.4) + " " + q(-10.6, 8.4) + " " + q(-4.2, 8.2), 3.6) + L("M" + q(-5.6, 14.6) + " C" + q(-11.4, 15.4) + " " + q(-10.6, 8.4) + " " + q(-4.2, 8.2), 1.6, GOLD[1]);
    s += L("M" + q(5.6, 14.6) + " C" + q(11.4, 15.4) + " " + q(10.6, 8.4) + " " + q(4.2, 8.2), 3.6) + L("M" + q(5.6, 14.6) + " C" + q(11.4, 15.4) + " " + q(10.6, 8.4) + " " + q(4.2, 8.2), 1.6, GOLD[1]);
    /* the stem and the bowl */
    s += FO("M" + q(-3.4, 2.6) + " L" + q(-1.2, 4.4) + " L" + q(-1.2, 6.4) + " L" + q(1.2, 6.4) + " L" + q(1.2, 4.4) + " L" + q(3.4, 2.6) + " Z", GOLD[1], 1.1);
    var bowl = "M" + q(-6.6, 17) + " C" + q(-6.6, 9.6) + " " + q(-4, 6.2) + " " + q(0, 6.2) + " C" + q(4, 6.2) + " " + q(6.6, 9.6) + " " + q(6.6, 17) + " Z";
    s += F(bowl, GOLD[0]) + F("M" + q(2.4, 17) + " C" + q(2.6, 11) + " " + q(1.6, 7.6) + " " + q(0, 6.2) + " C" + q(4, 6.2) + " " + q(6.6, 9.6) + " " + q(6.6, 17) + " Z", GOLD[1]) + O(bowl, 1.4);
    s += '<ellipse cx="' + f(x) + '" cy="' + f(y - 17 * k) + '" rx="' + f(6.6 * k) + '" ry="' + f(1.7 * k) + '" fill="' + GOLD[2] + '" stroke="' + INK + '" stroke-width="1.2"/>';
    s += L("M" + q(-4.6, 15) + " C" + q(-4.6, 11.6) + " " + q(-3.8, 9.4) + " " + q(-2.4, 8), 1.5, "#FFFFFF", .85);
    return s + T.tinyTooth(x + .4 * k, y - 11.6 * k, .46 * k, "#FFFDF6");
  }
  /* a medal on a step's front: a disc with a rim and a tooth, a short ribbon over it */
  function medal(c){
    return FO("M-2.6 -7.4 h5.2 v4 h-5.2 z", RED[0], .7) + F("M-.7 -7.4 h1.4 v4 h-1.4 z", "#FFFFFF") + circ(0, 0, 4.3, c[0], 1) + circ(0, 0, 2.9, c[1], 0) + T.tinyTooth(0, .1, .42, "#FFFDF6");
  }
  var CONF = [RED[0], YEL, TEAM.c, "#5FD08A", "#B08CFF", "#FF8FB1", "#FFFFFF"];
  var yard = {
    "tire-stack": {
      note: "Racing tires stacked, each with a colored band on its sidewall, a wheel leaning on them, a wheel gun and a jack beside them", spot: [3.35, 3.45],
      egg: { n: "The tire stack", does: "the wheel gun whirs and a tire hops off the stack", say: "Zzzip! Four tires in two seconds. Brushing takes two minutes, and there's no pit crew for that." }, anim: "tp-jump 1.7s",
      draw: function(o){
        var sn = o.snow, s = ell.apply(null, P(1.9, 1.95, 0).concat([28, 10, "#1B2A3A", 0, .1])), i, q;
        var bands = [RED[0], YEL, "#FFFFFF", "#5FD08A"];
        /* the short stack behind, the tall stack */
        for (i = 0; i < 2; i++) s += tireFlat(2.65, 1.0, i * .4, .58, .4, bands[(i + 2) % 4], sn && i === 1);
        for (i = 0; i < TS.n; i++) s += tireFlat(TS.x, TS.y, i * TS.h, TS.r, TS.h, bands[i], sn && i === TS.n - 1);
        if (sn) s += ell.apply(null, P(TS.x - .1, TS.y - .1, TS.n * TS.h).concat([5, 1.8, "#FFFFFF", 0]));
        /* the wheel gun lying on the short stack, its hose down the side */
        q = P(2.7, 1.05, .8); s += wheelGun(q[0] + 1, q[1] - .6);
        /* a wheel standing against the tall stack, its rim and its one big nut showing */
        s += wheelY(2.72, .34, 1.05, .6, .6, RED[0], STEEL[0]);
        var spk = ""; for (i = 0; i < 5; i++){ var a = (i * 72 + 18) * Math.PI / 180; spk += D([[1.05, 2.73, .6], [1.05 + Math.cos(a) * .32, 2.73, .6 + Math.sin(a) * .32]], true); }
        s += L(spk, 1, STEEL[2]);
        q = P(1.05, 2.73, .6); s += circ(q[0], q[1], 1.5, GOLD[0], .7);
        /* the jack: a low red frame on little wheels, a yellow lifting pad, a long handle with a grip */
        s += box(2.15, 2.45, .1, 1.15, .5, .15, { top: RED[2], left: RED[0], right: RED[1] }, { sw: 1.3, si: .8 });
        [[2.32, 2.96], [3.12, 2.96]].forEach(function(t){ s += FO(D(ring("y", t[1], t[0], .11, .11, 10)), DARK, .8); });
        s += box(2.22, 2.53, .25, .36, .34, .12, { top: YEL, left: YEL, right: "#D9A91E" }, { sw: 1.1, si: .7 });
        var h0 = P(2.95, 2.7, .25), h1 = P(3.36, 2.7, 1.5);
        s += rod(T.seg(h0, h1), 1.5, STEEL[0]) + rod(D([[3.36, 2.42, 1.5], [3.36, 2.98, 1.5]], true), 2, DARK);
        return s;
      },
      bits: function(){
        var t = P(TS.x, TS.y, TS.n * TS.h + .5), ax = T.RX(TS.r), ay = T.RY(TS.r), s = "", q = P(2.7, 1.05, .8);
        /* the tire in the air, and the gun's whir */
        s += '<g transform="rotate(-10 ' + m(t[0], t[1]) + ')">' + ell(t[0], t[1] + 3.6, ax, ay, TIRE[1], 1.4) + F("M" + m(t[0] - ax, t[1]) + " v3.6 h" + f(ax * 2) + " v-3.6 z", TIRE[1]) + ell(t[0], t[1], ax, ay, TIRE[2], 1.4) +
          '<ellipse cx="' + f(t[0]) + '" cy="' + f(t[1]) + '" rx="' + f(ax * .78) + '" ry="' + f(ay * .78) + '" fill="none" stroke="#5FD08A" stroke-width="1.5"/>' + ell(t[0], t[1], ax * .5, ay * .5, "#17141B", .9) + "</g>";
        s += L("M" + m(t[0] - 9, t[1] + 12) + " v5 M" + m(t[0], t[1] + 14) + " v5 M" + m(t[0] + 9, t[1] + 12) + " v5", 1.3, "#FFFFFF", .9);
        s += L("M" + m(q[0] + 13, q[1] - 5) + " l3.4 -2 M" + m(q[0] + 13.6, q[1] - 2) + " l4 0 M" + m(q[0] + 13, q[1] + 1) + " l3.4 2", 1.3) + T.dmStar(q[0] + 11, q[1] - 2.4, 3.4, "#FFE27A", "");
        return s;
      }
    },
    "go-kart": {
      note: "A small open go-kart: a bucket seat, a steering wheel, bumpers front and back and a nose plate with a tooth on it", spot: [3.35, 3.5],
      egg: { n: "The go-kart", does: "it rolls forward and back, its wheels turning, puffing behind", say: "Vroom! I lap the yard in six seconds. I brush for a hundred and twenty." }, anim: "tp-pop 2.4s",
      move: { "": "tp-rove 2.4s ease-in-out", ".tp-spin": "tp-spin .6s linear 4" },
      draw: function(o){
        var sn = o.snow, n = o.night, s = ell.apply(null, P(1.85, 1.95, 0).concat([27, 10, "#1B2A3A", 0, .12])), q, i, c0 = P(1.85, 1.95, 0);
        var red = { top: RED[2], left: RED[0], right: RED[1] }, dk = { top: "#4C4654", left: "#3B3644", right: DARK }, thin = { sw: 1.2, si: .8 };
        /* the far wheels, the axles, the back bumper */
        s += wheelY(KW.far, KW.w, KW.rear[0], KW.rear[1], KW.rear[2], YEL) + wheelY(KW.far, KW.w, KW.front[0], KW.front[1], KW.front[2], YEL);
        s += rod(D([[KW.rear[0], KW.far, KW.rear[1]], [KW.rear[0], KW.near - KW.w, KW.rear[1]]], true) + D([[KW.front[0], KW.far, KW.front[1]], [KW.front[0], KW.near - KW.w, KW.front[1]]], true), 1.1, STEEL[1]);
        s += rod(D([[.7, 1.5, .3], [.38, 1.5, .34], [.38, 2.3, .34], [.7, 2.3, .3]], true), 1.5, STEEL[0]);
        /* the floor pan, the far side pod, the engine behind the seat */
        s += box(.7, 1.36, .2, 2.0, 1.1, .1, { top: STEEL[0], left: STEEL[1], right: STEEL[2] }, thin);
        s += box(1.32, 1.24, .22, .86, .2, .3, red, thin);
        s += box(.5, 1.46, .3, .38, .5, .44, { top: STEEL[0], left: STEEL[0], right: STEEL[1] }, thin) + L(D([[.88, 1.56, .4], [.88, 1.86, .4]], true) + D([[.88, 1.56, .54], [.88, 1.86, .54]], true), .8, INK, .6);
        q = P(.68, 1.72, .74); s += ell(q[0], q[1] - 1.2, 3, 2.2, DARK, 1) + ell(q[0], q[1] - 1.6, 1.6, 1.1, STEEL[1], 0);
        /* the bucket seat: its tall back, the bolsters, the cushion */
        s += box(.92, 1.58, .3, .16, .68, 1.0, { top: RED[2], left: RED[0], right: "#3B3644" }, { sw: 1.4, si: .9 });
        s += box(1.08, 1.58, .3, .56, .1, .46, red, thin) + box(1.08, 1.68, .3, .56, .48, .16, dk, thin) + box(1.08, 2.16, .3, .56, .1, .46, red, thin);
        q = P(1.09, 1.92, .98); s += L(D([[1.09, 1.74, .74], [1.09, 1.74, 1.2]], true) + D([[1.09, 2.1, .74], [1.09, 2.1, 1.2]], true), .8, "#6B6472");
        if (sn) s += ell.apply(null, P(1.36, 1.92, .47).concat([4.4, 1.6, "#FFFFFF", 0]));
        /* the steering column and the wheel */
        s += rod(D([[2.28, 1.92, .5], [1.9, 1.92, .98]], true), 1.2, STEEL[1]);
        var sw = D(ring("x", 1.9, 1.92, 1.02, .3, 18));
        s += L(sw, 3.4) + L(sw, 1.7, "#4C4654") + L(D([[1.9, 1.64, 1.02], [1.9, 2.2, 1.02]], true) + D([[1.9, 1.92, 1.02], [1.9, 1.92, .74]], true), 1.2);
        q = P(1.9, 1.92, 1.02); s += circ(q[0], q[1], 1.3, RED[0], .7);
        /* the nose: a red fairing, the yellow number plate on it with a tooth where a number would be */
        s += FO(D([[2.2, 2.3, .22], [3.0, 2.2, .22], [3.0, 2.2, .34], [2.2, 2.3, .66]]), RED[0], 1.2) + FO(D([[3.0, 1.64, .22], [3.0, 2.2, .22], [3.0, 2.2, .34], [3.0, 1.64, .34]]), RED[1], 1.2);
        s += FO(D([[2.2, 1.54, .66], [2.2, 2.3, .66], [3.0, 2.2, .34], [3.0, 1.64, .34]]), RED[2], 1.2);
        s += FO(D(onX(2.34, [[1.58, .64], [2.26, .64], [2.26, 1.14], [2.18, 1.22], [1.66, 1.22], [1.58, 1.14]])), YEL, 1.2);
        s += onWall("x", 2.35, 1.92, .92, T.tinyTooth(0, 0, .5, "#FFFDF6"));
        /* the near side pod, with a star on its plate */
        s += box(1.32, 2.5, .22, .86, .2, .3, red, thin);
        s += onWall("y", 2.71, 1.75, .37, ell(0, 0, 3.2, 2.2, "#FFFFFF", .7) + T.star5(0, .1, 1.7, YEL));
        /* the front bumper */
        s += rod(D([[2.9, 1.5, .28], [3.14, 1.5, .28], [3.14, 2.34, .28], [2.9, 2.34, .28]], true), 1.5, STEEL[0]);
        /* the near wheels: they turn */
        s += wheelY(KW.near, KW.w, KW.rear[0], KW.rear[1], KW.rear[2], YEL, null, true) + wheelSpin(KW.near, KW.rear[0], KW.rear[1], KW.rear[2], YEL);
        s += wheelY(KW.near, KW.w, KW.front[0], KW.front[1], KW.front[2], YEL, null, true) + wheelSpin(KW.near, KW.front[0], KW.front[1], KW.front[2], YEL);
        if (n){ q = P(3.14, 1.92, .3); s += circ(q[0], q[1], 1.2, K.litHot, .5); }
        /* drawn a little larger than it was laid out */
        return '<g transform="translate(' + m(c0[0], c0[1]) + ") scale(1.16) translate(" + m(-c0[0], -c0[1]) + ')">' + s + "</g>";
      },
      lights: function(){ var q = P(3.3, 1.92, .3); return T.glowAt(q[0], q[1], 6); },
      bits: function(){
        var q = P(.2, 1.9, .5), s = "";
        [[0, 0, 3.4], [-5, -3, 4.4], [-11, -5, 5.2]].forEach(function(t){ s += circ(q[0] + t[0], q[1] + t[1], t[2], "#FFFFFF", .9); });
        s += L("M" + m(q[0] - 2, q[1] + 8) + " h-9 M" + m(q[0] + 3, q[1] + 12) + " h-11 M" + m(q[0] + 8, q[1] + 16) + " h-9", 1.3, "#FFFFFF", .9);
        return s;
      }
    },
    "podium": {
      note: "A three-step winner's podium in front of a checkered backdrop: a big gold cup on the top step, medals on the steps, two flags, confetti and streamers", spot: [3.3, 3.5],
      egg: { n: "The winner's podium", does: "confetti and streamers rain down and the cup gleams", say: "First place! I'd like to thank my toothbrush, my floss and two minutes, twice a day." }, anim: "tp-pop 3s",
      draw: function(o){
        var n = o.night, sn = o.snow, s = ell.apply(null, P(1.9, 2.0, 0).concat([31, 11, "#1B2A3A", 0, .1])), i, q;
        var by = 1.18, bx0 = .2, bx1 = 3.4, bz0 = .3, bz1 = 2.22, bzt = 2.72;
        /* the backdrop: two posts, a checkered board, a blue header with a gold tooth between two stars */
        s += rod(D([[bx0 + .2, by - .07, 0], [bx0 + .2, by - .07, bz0]], true) + D([[bx1 - .2, by - .07, 0], [bx1 - .2, by - .07, bz0]], true), 1.6, STEEL[1]);
        s += box(bx0, by - .14, bz0, bx1 - bx0, .14, bzt - bz0, { top: sn ? "#FFFFFF" : STEEL[0], left: "#FFFFFF", right: STEEL[1] });
        s += F(checks(onY, by, bx0, bx1, bz0, bz1, 10, 6), DARK) + L(D(onY(by, [[bx0, bz1], [bx1, bz1]]), true), 1);
        s += F(D(onY(by, rectUV(bx0 + .03, bx1 - .03, bz1 + .02, bzt - .03))), RED[0]) + L(D(onY(by, [[bx0 + .12, bzt - .12], [bx1 - .12, bzt - .12]]), true), .8, "#FFFFFF", .6);
        s += onWall("y", by + .01, 1.8, 2.47, T.tinyTooth(0, 0, .42, GOLD[0])) + onWall("y", by + .01, 1.0, 2.47, T.star5(0, 0, 2.2, GOLD[0])) + onWall("y", by + .01, 2.6, 2.47, T.star5(0, 0, 2.2, GOLD[0]));
        /* the flags at its ends */
        s += plainFlag(P(bx0 + .06, by - .07, bzt), 13, RED[0], "#FFFFFF") + plainFlag(P(bx1 - .06, by - .07, bzt), 13, YEL, TEAM.c);
        /* a red carpet up to the top step */
        s += FO(D([[1.5, PD.y1, 0], [2.3, PD.y1, 0], [2.3, 3.5, 0], [1.5, 3.5, 0]]), sn ? "#F4F8FC" : RED[0], 1.1) + L(D([[1.58, PD.y1, 0], [1.58, 3.5, 0]], true) + D([[2.22, PD.y1, 0], [2.22, 3.5, 0]], true), .8, GOLD[0]);
        /* the three steps: white, a red band round the top of each, its medal on the front */
        PD.steps.forEach(function(t){
          s += box(t[0], PD.y0, 0, t[1] - t[0], PD.y1 - PD.y0, t[2], { top: "#FFFFFF", left: TEAM.c, right: TEAM.s });
          s += F(D(onY(PD.y1, rectUV(t[0], t[1], t[2] - .15, t[2]))), "#FFFFFF") + F(D(onX(t[1], rectUV(PD.y0, PD.y1, t[2] - .15, t[2]))), "#DDE2E8");
          s += L(D(onY(PD.y1, [[t[0], t[2] - .15], [t[1], t[2] - .15]]), true) + D(onX(t[1], [[PD.y0, t[2] - .15], [PD.y1, t[2] - .15]]), true), .8);
          s += O(D([[t[0], PD.y1, 0], [t[1], PD.y1, 0], [t[1], PD.y0, 0], [t[1], PD.y0, t[2]], [t[0], PD.y0, t[2]], [t[0], PD.y1, t[2]]]), 2) + L(D([[t[0], PD.y1, t[2]], [t[1], PD.y1, t[2]], [t[1], PD.y0, t[2]]], true) + D([[t[1], PD.y1, t[2]], [t[1], PD.y1, 0]], true), 1.3);
          s += onWall("y", PD.y1 + .01, (t[0] + t[1]) / 2, t[2] * .5 - .04, medal(t[3]), t[2] > 1 ? 1.15 : t[2] > .6 ? .95 : .72);
          if (sn) s += ell.apply(null, P((t[0] + t[1]) / 2, 2.05, t[2]).concat([6, 2, "#F4F8FC", 0]));
        });
        /* the cup on the top step */
        q = P(1.9, 2.08, 1.12); s += ell(q[0], q[1] + .4, 7, 2.4, "#1B2A3A", 0, .16) + cup(q[0], q[1], 1.12);
        /* confetti where it fell */
        [[.8, 2.1, .72, 0], [2.9, 2.0, .48, 1], [.6, 3.0, 0, 1], [1.2, 3.25, 0, 5], [2.7, 3.1, 0, 2], [3.2, 2.85, 0, 0], [2.0, 3.2, 0, 6], [.25, 2.3, 0, 3]].forEach(function(t, k){
          q = P(t[0], t[1], t[2]);
          s += '<path d="M' + m(q[0], q[1]) + ' l2.4 .8 -.8 2 -2.4 -.8 z" fill="' + CONF[t[3]] + '" stroke="' + INK + '" stroke-width=".5" transform="rotate(' + (k * 47 % 90) + " " + m(q[0], q[1]) + ')"/>';
        });
        return s;
      },
      lights: function(){ var q = P(1.9, 2.08, 1.9); return T.glowAt(q[0], q[1], 13); },
      bits: function(){
        var c = P(1.9, 2.0, 3.4), s = "", R = T.rng(88), i;
        /* confetti falling over the whole podium */
        for (i = 0; i < 26; i++){
          var x = c[0] - 30 + R() * 60, y = c[1] - 6 + R() * 30;
          s += '<path class="tp-leaf" d="M' + m(x, y) + ' l2.8 .9 -.9 2.4 -2.8 -.9 z" fill="' + CONF[i % CONF.length] + '" stroke="' + INK + '" stroke-width=".4" style="animation-duration:2.6s;animation-delay:' + f(-R() * 2.6) + 's"/>';
        }
        /* two streamers, and the cup's gleam */
        [[-20, "#FF8FB1", 1], [18, "#5FD08A", -1]].forEach(function(t){
          var sx = c[0] + t[0], d = "M" + m(sx, c[1] + 2) + " q" + f(5 * t[2]) + " 4 0 9 q" + f(-5 * t[2]) + " 5 0 10 q" + f(5 * t[2]) + " 5 0 10";
          s += L(d, 2.6) + L(d, 1.2, t[1]);
        });
        var q = P(1.9, 2.08, 1.12);
        return s + T.dmStar(q[0] - 7, q[1] - 21, 4.4, "#FFFFFF", "") + T.dmStar(q[0] + 8, q[1] - 14, 3.2, "#FFF3B0", "", .4);
      }
    }
  };

  /* ------------------------------------------------------------------ the outfits ----------------------------------- */
  /* Timmy's box: 200 x 262, y from -30; his eyes at y 84, his smile from 101 to 116, his hands at 33 120 and 167 120,
     his body's edge at 110 from x 50.6 to 149.4 and its hem (HEM) round the bottom of the crown to 157 */
  var HEM = "Q149.6 121 146.6 131 Q140 132 135 143 Q120 156 100 157 Q80 156 65 143 Q60 132 53.4 131 Q50.4 121 50.6 110";
  var RJ = ' stroke-linejoin="round" stroke-linecap="round"', O2r = O2 + RJ, O3r = O3 + RJ, O4r = O4 + RJ, O14 = O2.replace("2.2", "1.4") + RJ;
  var ln = function(d, col, w, op){ return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (op ? ' opacity="' + op + '"' : "") + "/>"; };
  function polyD(pts){ return "M" + pts.map(function(q){ return f(q[0]) + " " + f(q[1]); }).join(" L") + " Z"; }
  var hemY = function(x){ return 157 - .0114 * (x - 100) * (x - 100); };
  /* the checkered flag: a pole up from his left hand, the flag flying to the right over his shoulder, a wave in it */
  var flag = (function(){
    var top = [10.6, -18], d = [.158, .988], cols = 7, rows = 5, len = 66, i, j, cells = "", edge = [], N = 14;
    function pt(u, v){
      var a = 4 + 40 * v;
      return [top[0] + d[0] * a + u * len, top[1] + d[1] * a + u * u * 7 - u * 2 + Math.sin(u * Math.PI * 2.2) * 4.2 * Math.min(1, u * 2.5)];
    }
    for (i = 0; i < cols; i++) for (j = 0; j < rows; j++) if ((i + j) % 2 === 0)
      cells += polyD([pt(i / cols, j / rows), pt((i + .5) / cols, j / rows), pt((i + 1) / cols, j / rows), pt((i + 1) / cols, (j + 1) / rows), pt((i + .5) / cols, (j + 1) / rows), pt(i / cols, (j + 1) / rows)]);
    for (i = 0; i <= N; i++) edge.push(pt(i / N, 0));
    for (i = N; i >= 0; i--) edge.push(pt(i / N, 1));
    var out = polyD(edge), fold = polyD([pt(.3, 0), pt(.4, 0), pt(.5, 0), pt(.5, 1), pt(.4, 1), pt(.3, 1)]);
    return ln("M36 140 L10.2 -21", INK, 7) + ln("M36 140 L10.2 -21", "#E2B887", 3.2) + ln("M33 128 L13 4", "#FFFFFF", 1, .5) +
      '<circle cx="10" cy="-23" r="4.2" fill="' + GOLD[0] + '" ' + O2 + "/>" +
      '<path d="' + out + '" fill="#FFFFFF" ' + O3r + '/><path d="' + cells + '" fill="' + DARK + '"/><path d="' + fold + '" fill="#1B2A3A" opacity=".14"/><path d="' + out + '" fill="none" ' + O3r + "/>";
  })();
  /* the helmet: its shell and the opening for his face, the visor flipped up over it */
  var SHELL = "M46 124 C39 100 33 62 44 36 C56 8 80 -3 100 -3 C120 -3 144 8 156 36 C167 62 161 100 154 124 Q128 141 100 141 Q72 141 46 124 Z";
  var PORT = "M61 71 Q100 61 139 71 C146 85 146 104 138 116 Q100 127 62 116 C54 104 54 85 61 71 Z";
  var VISOR = "M42 70 C43 42 68 19 100 19 C132 19 157 42 158 70 L147 67 C144 52 126 41 100 41 C74 41 56 52 53 67 Z";
  /* the suit's checkered waist: two rows of squares that follow his hem */
  var waist = (function(){
    var d = "", x0 = 58, x1 = 142, n = 14, w = (x1 - x0) / n, i, j;
    for (i = 0; i < n; i++) for (j = 0; j < 2; j++) if ((i + j) % 2 === 0){
      var a = x0 + i * w, b = a + w, o0 = 11.4 - j * 4.2, o1 = o0 - 4.2;
      d += polyD([[a, hemY(a) - o0], [b, hemY(b) - o0], [b, hemY(b) - o1], [a, hemY(a) - o1]]);
    }
    var top = [], bot = [];
    for (i = 0; i <= n; i++){ var x = x0 + i * w; top.push([x, hemY(x) - 11.4]); bot.unshift([x, hemY(x) - 3]); }
    return '<path d="' + polyD(top.concat(bot)) + '" fill="#FFFFFF"/><path d="' + d + '" fill="' + DARK + '"/><path d="' + polyD(top.concat(bot)) + '" fill="none" ' + O14 + "/>";
  })();
  var outfits = {
    "checkered-flag": {
      note: "A black and white checkered flag on a short pole in his hand, waving over his shoulder",
      back: flag,
      say: ["And that's the checkered flag! Two minutes of brushing, done.", "I wave this for anyone who flosses. You'd be surprised how short the race is.", "Final lap! Don't skip the back molars."]
    },
    "racing-helmet": {
      note: "A blue full-face racing helmet with a white stripe and a tooth on it, the visor flipped up so his eyes show", noLoupes: true,
      top: '<path fill-rule="evenodd" d="' + SHELL + " " + PORT + '" fill="' + TEAM.c + '"/>' +
        '<path d="M134 11 C146 19 152 28 156 36 C167 62 161 100 154 124 Q146 130 137 134 C151 100 153 50 134 11 Z" fill="' + TEAM.s + '"/>' +
        /* the stripe over the top and down the chin bar */
        p("M89 -2.2 Q100 -4 111 -2.2 L112 64.4 Q100 62.4 88 64.4 Z", "#FFFFFF", O2r) + ln("M92.4 -1.4 L91.8 62.4 M107.6 -1.4 L108.2 62.4", RED[0], 2) +
        p("M90 124.4 Q100 125.6 110 124.4 L110.6 140 Q100 141.2 89.4 140 Z", "#FFFFFF", O2r) + ln("M93 125.6 L92.6 139.4 M107 125.6 L107.4 139.4", RED[0], 2) +
        T.tinyTooth(100, 53, .9, GOLD[0]) +
        ln("M68 127.6 l9 2.6 M66.4 133 l9 2.6 M132 127.6 l-9 2.6 M133.6 133 l-9 2.6", INK, 2.4, .7) +
        /* the padding round the opening, the shell's outline */
        ln(PORT, INK, 10) + ln(PORT, "#4A4452", 5.6) +
        '<path d="' + SHELL + '" fill="none" ' + O4r + "/>" + ln("M51 36 C59 19 73 8 87 4", "#FFFFFF", 3.4, .5) +
        /* the visor, up, and its pivots */
        '<path d="' + VISOR + '" fill="#A9E4F5" opacity=".9"/><path d="M124 23 C142 30 156 48 158 70 L147 67 C145 54 136 44 122 41 Z" fill="#6FC4E0" opacity=".7"/>' +
        '<path d="' + VISOR + '" fill="none" ' + O3r + "/>" + ln("M57 51 C65 38 79 30 94 27", "#FFFFFF", 3.2, .85) +
        '<circle cx="47.6" cy="69" r="5.2" fill="' + GOLD[0] + '" ' + O2 + '/><circle cx="152.4" cy="69" r="5.2" fill="' + GOLD[1] + '" ' + O2 + '/><circle cx="46.4" cy="67.6" r="1.4" fill="#FFFFFF"/>',
      say: ["Helmet on, visor up. Safety first, then speed.", "It protects my whole crown. I'm mostly crown.", "Lights out and away we go! To the sink. To brush."]
    },
    "racing-suit": {
      note: "A red one-piece racing suit: a navy collar, white stripes down the arms, blank patches, a checkered waist, driving gloves and a gold medal on a ribbon",
      face: /* the sleeves down his arms, two white stripes on each, the gloves and their yellow cuffs */
        p("M57 103.4 C44 100 32.4 105.4 28.4 114.6 C25.2 122.4 31 129 38.4 125.8 C43.4 122.6 48.4 118.8 57 118.8 Z", RED[0], O3r) + p("M143 103.4 C156 100 167.6 105.4 171.6 114.6 C174.8 122.4 169 129 161.6 125.8 C156.6 122.6 151.6 118.8 143 118.8 Z", RED[1], O3r) +
        ln("M56 107 C50.6 104.6 45.4 104.8 40.4 106.6 M56 112.6 C51 111.8 46 112.8 42 115", "#FFFFFF", 2.2) + ln("M144 107 C149.4 104.6 154.6 104.8 159.6 106.6 M144 112.6 C149 111.8 154 112.8 158 115", "#FFFFFF", 2.2) +
        p("M37.4 105 C33 106.8 30 110.4 28.4 114.6 C25.2 122.4 31 129 38.4 125.8 C39.4 125.3 40.3 124.7 41.2 124.1 Z", NAVY[0], O3r) + p("M162.6 105 C167 106.8 170 110.4 171.6 114.6 C174.8 122.4 169 129 161.6 125.8 C160.6 125.3 159.7 124.7 158.8 124.1 Z", NAVY[1], O3r) +
        ln("M38 106 L41 123", YEL, 2.4) + ln("M162 106 L159 123", YEL, 2.4) +
        /* the suit, its right half in shade, white side panels */
        p("M50.6 110 Q100 126 149.4 110 " + HEM + " Z", RED[0], O3r) + '<path d="M101 122 Q126 118 149.4 110 Q149.6 121 146.6 131 Q140 132 135 143 Q120 156 99 157 Q101 140 101 122 Z" fill="' + RED[1] + '"/>' +
        '<path d="M50.6 110 Q56 112.6 61.4 114.4 L66.4 143.8 Q60 132 53.4 131 Q50.4 121 50.6 110 Z" fill="#FFFFFF"/><path d="M149.4 110 Q144 112.6 138.6 114.4 L133.6 143.8 Q140 132 146.6 131 Q149.6 121 149.4 110 Z" fill="#E6E1D8"/>' +
        ln("M61.4 114.4 L66.4 143.8 M138.6 114.4 L133.6 143.8", INK, 1.4, .7) +
        /* the checkered waist, the zip */
        waist + ln("M100 124 V146", INK, 1.6, .8) +
        '<path d="M50.6 110 Q100 126 149.4 110 ' + HEM + ' Z" fill="none" ' + O3r + "/>" +
        /* blank patches: shapes where a sponsor's name would go */
        p("M66 123 h12.4 v7.4 h-12.4 z", "#FFFFFF", O14) + '<circle cx="69.8" cy="126.7" r="2.2" fill="' + TEAM.c + '"/>' + ln("M73.4 125.4 h3.4 M73.4 128 h2.4", TEAM.c, 1.2) +
        '<ellipse cx="127.6" cy="126.8" rx="6.6" ry="4" fill="' + YEL + '" ' + O14 + "/>" + p("M127.6 124 l2.6 2.8 -2.6 2.8 -2.6 -2.8 z", RED[0], O14.replace("1.4", ".8")) +
        /* the collar */
        p("M50.2 108.8 Q100 125.4 149.8 108.8 L149.4 114.2 Q100 130.8 50.6 114.2 Z", NAVY[0], O2r) + ln("M100 117.6 V122.6", INK, 1.6) + ln("M57 112.2 Q78 119.4 95 120.6", "#FFFFFF", 1.1, .5) +
        '' +
        /* the winner's medal on its ribbon */
        p("M85 121.4 L93 123 L102.4 134 L97 136.4 Z", TEAM.c, O14) + p("M115 121.4 L107 123 L97.6 134 L103 136.4 Z", TEAM.s, O14) + ln("M89.6 123 L99.4 134.6", "#FFFFFF", 1.2, .8) +
        '<circle cx="100" cy="138.6" r="7.4" fill="' + GOLD[0] + '" ' + O2 + '/><circle cx="100" cy="138.6" r="5.2" fill="' + GOLD[1] + '"/>' + T.tinyTooth(100, 138.9, .72, "#FFFDF6") + ln("M94.8 136 Q96 133.6 98.6 132.8", "#FFFFFF", 1.4, .8),
      say: ["Fastest lap of the day! Slowest brush, though: two full minutes.", "My pit crew is a toothbrush and some floss.", "Gloves on, medal on. The patches are blank: I only race for clean teeth."]
    }
  };

  return { k: "raceway", homes: homes, scenes: scenes, yard: yard, outfits: outfits };
}
