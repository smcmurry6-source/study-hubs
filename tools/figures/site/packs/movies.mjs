/* The Movie night collection of Timmy's place (tools/figures/site/sets.mjs, COLLECTIONS, lists its eight pieces; the shop's
   catalog has the same rows). One self-contained function: the build hands it the kit's tools (place.mjs, TOOLS) and
   pastes its source into the files that draw it, so it may use nothing from outside itself but T.
   Structure: packs/thanksgiving.mjs.

   A picture palace of our own: no studio, no film, no character, and no letters or numbers anywhere (the marquee and the
   blade sign show blank light bars, the posters and the screen show simple pictures, the clapper's slate blank lines).
   - home movie-palace:          an art deco cinema: a stepped front, a marquee over the doors edged with bulbs, a tall blade
                                 sign of blank light panels with a gold tooth on top, a ticket window, poster cases, round
                                 windows, a searchlight on the roof and a red carpet at the door
   - scene premiere-night:       dusk hills with crossing searchlight beams, a row of blank white sign panels on the far
                                 hill, palms, and a red carpet down the hill between brass posts and velvet ropes
   - outfit three-d-glasses:     paper glasses, one red lens and one cyan (his eyes show through them)
   - outfit directors-megaphone: a tweed flat cap worn backward and a megaphone in his hand
   - outfit usher-uniform:       a red pillbox hat with a chin strap, a red jacket with gold braid, a flashlight and its beam
   - yard directors-chair:       a folding canvas chair, a clapperboard leaning on it; egg: the clapper claps
   - yard movie-camera:          an old film camera with two reels on a wooden tripod, a film can; egg: the reels turn
   - yard drive-in-screen:       a big white screen on a steel frame showing a sunset and a tooth hero, speaker posts and
                                 one small car; egg: the feature starts and the hero flies across the screen
   Never sugar (Timmy is a tooth). No ids, gradients, filters, text, images or emoji: flat fills and ink outlines. */
export function pack(T){
  var K = T.K, P = T.P, D = T.D, D2 = T.D2, f = T.f, F = T.F, O = T.O, L = T.L, FO = T.FO, G = T.G, circ = T.circ, ell = T.ell, box = T.box, cyl = T.cyl, INK = T.INK;
  var p = T.p, O2 = T.O2, O3 = T.O3, O4 = T.O4, onY = T.onY, onX = T.onX, rectUV = T.rectUV;
  var RED = { c: "#D9483B", s: "#B5382E" }, GOLD = ["#F2C94C", "#C9971C", "#FFF0B3"], WALL = { c: "#F9ECD2", s: "#E2CFAA" }, NAVY = ["#3F4A63", "#2F3850"], TEAL = ["#2FA8A8", "#1F7F80"];
  var DARK = "#2B2630", CARPET = ["#CC3A31", "#A82E2A"], STEEL = ["#D9DFE5", "#A9B3BE", "#6E7A88"];
  function m(x, y){ return f(x) + " " + f(y); }
  /* a rectangle in screen (or local) units */
  function R(x, y, w, h, c, op){ return F("M" + m(x, y) + " h" + f(w) + " v" + f(h) + " h" + f(-w) + " z", c, op); }
  /* a drawing made in screen units laid flat on a wall: face "y" (the wall turned left, y = pl) or "x" (turned right,
     x = pl). Its origin is (u, v) on that wall; its x runs to the right along the wall and its y down it, 10.5 to a
     yard unit. On a wall turned right the origin is the end with the larger u. */
  function onWall(face, pl, u, v, svg){
    var c = face === "y" ? P(u, pl, v) : P(pl, u, v);
    return '<g transform="matrix(' + (face === "y" ? ".866 .5" : ".866 -.5") + " 0 1 " + m(c[0], c[1]) + ')">' + svg + "</g>";
  }
  /* points round a circle on a wall plane (face "y": y = pl, u along x; face "x": x = pl, u along y), degrees */
  function ring(face, pl, uc, vc, r, n, a0, a1){
    var out = [], k = n || 20, s0 = a0 == null ? 0 : a0, s1 = a1 == null ? 360 : a1;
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
  /* a row of bulbs at screen points: plain by day, lit and chasing at night */
  function bulbs(list, lit){
    var s = "";
    list.forEach(function(q, i){ s += lit ? '<circle class="tp-twinkle" cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="1.05" fill="#FFF8DA" style="animation-delay:' + f(-(i % 4) * .7) + 's"/>' : circ(q[0], q[1], .85, "#FFE08A", .4); });
    return s;
  }
  /* a ticket in screen units round 0 0: notched ends and a perforation */
  function ticket(w, h, col){
    var a = w / 2, b = h / 2, r = h * .22;
    return FO("M" + m(-a, -b) + " H" + f(a) + " V" + f(-r) + " A" + m(r, r) + " 0 0 0 " + m(a, r) + " V" + f(b) + " H" + f(-a) + " V" + f(r) + " A" + m(r, r) + " 0 0 0 " + m(-a, -r) + " Z", col, .7) +
      L("M" + m(a * .4, -b + .5) + " V" + f(b - .5), .5, "#FFFFFF", .9);
  }
  /* a poster's picture, w by h, from its top left corner: bold shapes only */
  function picture(kind, w, h){
    var cx = w / 2, s = "";
    if (kind === "hero"){
      s += R(0, 0, w, h, "#3F7FD0") + circ(cx, h * .44, w * .4, "#FFD23F");
      s += F("M" + m(cx - 1.4, h * .36) + " L" + m(cx + w * .44, h * .78) + " L" + m(cx - w * .16, h * .7) + " Z", "#D9483B");
      s += T.tinyTooth(cx - .6, h * .46, w * .072, "#FFFFFF") + R(0, h * .84, w, h * .16, "#27336B");
    } else if (kind === "sunset"){
      s += R(0, 0, w, h * .36, "#F2735E") + R(0, h * .34, w, h * .3, "#F9A65A") + R(0, h * .62, w, h * .38, "#FFD23F");
      s += circ(cx, h * .66, w * .3, "#FFF3C4");
      s += F("M0 " + f(h * .74) + " Q" + m(w * .3, h * .56) + " " + m(w * .56, h * .74) + " Q" + m(w * .8, h * .6) + " " + m(w, h * .7) + " V" + f(h) + " H0 Z", "#5B3F8A");
    } else if (kind === "space"){
      s += R(0, 0, w, h, "#27295C") + circ(cx + .6, h * .58, w * .27, "#F59A6E") + L("M" + m(cx - w * .4, h * .65) + " Q" + m(cx + .6, h * .5) + " " + m(cx + w * .44, h * .51), .9, "#FFE27A");
      [[.2, .14], [.74, .2], [.5, .3], [.16, .84], [.8, .86]].forEach(function(q){ s += circ(w * q[0], h * q[1], .6, "#FFFFFF"); });
    } else {
      /* a comedy: a great big grin under two stars */
      s += R(0, 0, w, h, "#2FA8A8");
      s += FO("M" + m(w * .12, h * .5) + " Q" + m(cx, h * 1.04) + " " + m(w * .88, h * .5) + " Z", "#FFFFFF", .8) + L("M" + m(cx, h * .51) + " V" + f(h * .75) + " M" + m(w * .32, h * .51) + " V" + f(h * .65) + " M" + m(w * .68, h * .51) + " V" + f(h * .65), .5, INK, .6);
      s += circ(w * .3, h * .26, w * .13, "#FFD23F") + circ(w * .7, h * .26, w * .13, "#FFD23F");
    }
    return s;
  }
  /* a poster in its brass case on a wall, a picture light over it */
  function poster(face, pl, u0, u1, v0, v1, kind){
    var on = face === "y" ? onY : onX, w = (u1 - u0) * 10.5, h = (v1 - v0) * 10.5, um = (u0 + u1) / 2;
    var g = FO(D(on(pl, rectUV(u0 - .1, u1 + .1, v0 - .1, v1 + .1))), GOLD[0], 1.1);
    g += onWall(face, pl, face === "y" ? u0 : u1, v1, picture(kind, w, h));
    g += O(D(on(pl, rectUV(u0, u1, v0, v1))), .8);
    return g + rod(D(on(pl, [[um - .3, v1 + .27], [um + .3, v1 + .27]]), true), 1.1, GOLD[2]);
  }
  /* a brass post on a round foot (a yard point), and the velvet rope between two of them */
  function stanchion(x, y){
    var b = P(x, y, 0), t = P(x, y, .82);
    return ell(b[0], b[1] + .4, 4, 1.5, "#1B2A3A", 0, .14) + ell(b[0], b[1], 2.6, 1.2, GOLD[1], .8) + rod(T.seg(b, t), 1.3, GOLD[0]) + circ(t[0], t[1] - .8, 1.6, GOLD[0], .8) + circ(t[0] - .5, t[1] - 1.3, .5, "#FFFFFF");
  }
  function rope(a, b){
    var A = P(a[0], a[1], .74), B = P(b[0], b[1], .74), d = "M" + m(A[0], A[1]) + " Q" + m((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 4.4) + " " + m(B[0], B[1]);
    return L(d, 2.8) + L(d, 1.4, CARPET[0]);
  }
  /* a searchlight on its stand (screen units: x, y its foot), turned up and to the right; at night its beam */
  function klieg(x, y, o, k){
    var n = o.night, st = n ? "#6A7690" : "#8E98A3", s = "";
    k = k || 1;
    s += rod("M" + m(x - 5 * k, y + 1) + " L" + m(x, y - 8 * k) + " L" + m(x + 5 * k, y + 1.6) + " M" + m(x, y - 8 * k) + " L" + m(x + .6, y - 1.2), 1, st);
    s += rod("M" + m(x - 4.4 * k, y - 8 * k) + " V" + f(y - 12.4 * k) + " M" + m(x + 4.4 * k, y - 8 * k) + " V" + f(y - 12.4 * k) + " M" + m(x - 4.4 * k, y - 8 * k) + " H" + f(x + 4.4 * k), .9, st);
    if (n) s += F("M" + m(x + 2 * k, y - 18 * k) + " L" + m(x + 22 * k, y - 62 * k) + " L" + m(x + 46 * k, y - 50 * k) + " L" + m(x + 7 * k, y - 11 * k) + " Z", "#FFF3C4", .16);
    s += '<g transform="translate(' + m(x, y - 12.6 * k) + ") rotate(-50) scale(" + k + ')">' + FO("M-5.4 -4.6 H4 Q6.6 -4.6 6.6 -2 V2 Q6.6 4.6 4 4.6 H-5.4 Q-7.2 0 -5.4 -4.6 Z", "#3F4A63", 1.1) + L("M-2.6 -4.6 V4.6", .8, "#6A7690") +
      ell(5.8, 0, 1.9, 4.6, n ? "#FFF3C4" : "#E9F3F8", .9) + (o.snow ? L("M-4.6 -4.8 H3.6", 1.6, "#FFFFFF") : "") + "</g>";
    return s;
  }

  /* ------------------------------------------------------------------ the home: a picture palace -------------------- */
  var homes = {
    "movie-palace": {
      note: "An art deco picture palace: a stepped front, a marquee over the doors edged with bulbs, a tall blade sign with a gold tooth on top, a ticket window, posters and a red carpet",
      ups: ["flag", "paint"], upn: { flag: "A Timmy flag on the roof", paint: "Marquee paint: the marquee, the blade sign, the doors and the cornice" },
      door: [5.5, 8.6], brush: [7.55, 9.15], statue: [3.15, 9.55], spots: { door: [6.45, 10.25] }, h: 8.9,
      eaves: [[3.7, 9.62, 3.36], [7.3, 9.62, 3.36], 3], foot: [2.6, 3.0, 8.4, 8.6], base: [[2.6, 8.6], [8.4, 8.6], [8.4, 3.0]], block: [2.4, 2.7, 8.8, 9.0],
      draw: function(o){
        var u = o.up || {}, n = o.night, sn = o.snow, s = "", lights = "", i, q, v;
        var tr = (o.paint && o.paint !== "cream" && T.BOLD[o.paint]) || RED;
        var x0 = 2.6, x1 = 8.4, y0 = 3.0, y1 = 8.6, zw = 5.1, cap = sn ? "#FFFFFF" : "#FCF4E2";
        var wy = function(a, b, c, d){ return D(onY(y1, rectUV(a, b, c, d))); }, wx = function(a, b, c, d){ return D(onX(x1, rectUV(a, b, c, d))); };
        var ly = function(list){ return D(onY(y1, list), true); }, lx = function(list){ return D(onX(x1, list), true); };
        /* the walls and the flat roof, a navy tile plinth with a gold line, speed lines under the cornice */
        s += box(x0, y0, 0, x1 - x0, y1 - y0, zw, { top: sn ? "#F4F8FC" : "#666C80", left: WALL.c, right: WALL.s });
        s += F(wy(x0, x1, 0, .5), NAVY[0]) + F(wx(y0, y1, 0, .5), NAVY[1]) + L(ly([[x0, .5], [x1, .5]]) + lx([[y0, .5], [y1, .5]]), 1.2, GOLD[0]);
        [4.42, 4.6, 4.78].forEach(function(z){ s += L(ly([[x0 + .06, z], [x1 - .06, z]]), 1.2, TEAL[0]) + L(lx([[y0 + .06, z], [y1 - .06, z]]), 1.2, TEAL[1]); });
        /* the side wall: fluted pilasters, three poster cases, a round window over each */
        [3.2, 4.94, 6.63, 8.3].forEach(function(c){ s += FO(wx(c - .1, c + .1, .5, 4.2), "#EDDDBB", .8) + L(lx([[c, .62], [c, 4.1]]), .6, INK, .35) + FO(wx(c - .15, c + .15, 4.2, 4.31), GOLD[0], .7); });
        [[3.5, 4.64, "sunset"], [5.24, 6.34, "hero"], [6.93, 8.0, "space"]].forEach(function(t){
          var ps = poster("x", x1, t[0], t[1], .95, 2.75, t[2]), ph = T.porthole("x", x1, (t[0] + t[1]) / 2, 3.62, .28, { night: n });
          s += ps + ph.s; lights += ph.lights;
          if (n){ q = P(x1, (t[0] + t[1]) / 2, 2.7); lights += T.glowAt(q[0], q[1], 8) + ps; }
        });
        /* the front: the ticket window, with its brass grille, its counter and a ticket waiting */
        var tw = wy(3.05, 4.15, .96, 2.06), gr = "";
        for (i = 1; i < 6; i++) gr += ly([[3.05 + i * .183, 1.4], [3.05 + i * .183, 2.06]]);
        gr += ly([[3.05, 1.4], [4.15, 1.4]]);
        var hole = FO(D(ring("y", y1, 3.6, 1.4, .2, 10, 0, 180)), n ? K.litHot : DARK, .8);
        s += FO(wy(2.95, 4.25, .86, 2.16), tr.c, 1.2) + FO(tw, n ? K.lit : "#40394C", 1);
        if (!n) s += F(wy(3.05, 4.15, .96, 1.26), "#5A5068");
        s += L(gr, .9, GOLD[1]) + hole;
        s += box(2.88, y1, .78, 1.44, .24, .08, { top: cap, left: "#FBF1DC", right: "#E3D3B0" }, { sw: 1.1, si: .7 });
        q = P(3.9, y1 + .12, .86); s += '<g transform="translate(' + m(q[0], q[1] - 1.1) + ') rotate(-22)">' + ticket(4.4, 2.3, GOLD[0]) + "</g>";
        /* (its light and the doors' stay in the picture, not in the lights drawn over everything: Timmy stands in front of them) */
        if (n){ q = P(3.35, y1, 1.7); lights += T.glowAt(q[0], q[1], 7); }
        /* the doors: a cream surround, two leaves with a round window each, brass push bars and kick plates */
        s += FO(wy(4.6, 6.4, 0, 2.62), "#FBF1DC", 1.3) + FO(wy(4.72, 6.28, 0, 2.5), tr.c, 1.2) + L(ly([[5.5, .02], [5.5, 2.5]]), 1.1);
        var dw = "";
        [5.11, 5.89].forEach(function(c){ dw += FO(D(ring("y", y1 + .005, c, 1.74, .25, 14)), GOLD[0], .9) + FO(D(ring("y", y1 + .01, c, 1.74, .17, 12)), n ? K.lit : K.glassDay, .7); });
        s += dw + F(wy(4.77, 5.45, .05, .32), GOLD[1]) + F(wy(5.55, 6.23, .05, .32), GOLD[1]) + rod(ly([[5.36, .78], [5.36, 1.3]]) + ly([[5.64, .78], [5.64, 1.3]]), .9, GOLD[0]);
        s += L(ly([[4.72, 2.28], [5.5, 2.42], [6.28, 2.28]]) + ly([[4.72, 2.08], [5.5, 2.22], [6.28, 2.08]]), .8, GOLD[2], .9);
        if (n){ q = P(4.9, 9.3, 3.0); lights += T.glowAt(q[0], q[1], 9); }
        /* a fan sconce and a poster right of the doors */
        var sc = function(lit){ return onWall("y", y1, 6.78, 1.95, FO("M-2.4 1.6 Q0 3 2.4 1.6 L3.6 -3.2 Q0 -5.2 -3.6 -3.2 Z", lit ? K.litHot : "#FFE9A8", .8) + L("M0 2 V-4 M-1.2 1.9 L-2 -3.6 M1.2 1.9 L2 -3.6", .5, GOLD[1])); };
        s += sc(n);
        var fp = poster("y", y1, 7.36, 8.14, .92, 2.3, "smile"); s += fp;
        if (n){ q = P(6.78, y1, 2.2); lights += T.glowAt(q[0], q[1], 8) + sc(true) + fp; }
        /* the roof: the back parapets, a searchlight (its beam sweeps at night), the flag */
        var par = { top: cap, left: WALL.c, right: WALL.s }, po = { sw: 1.3, si: .8 };
        s += box(x0, y0, zw, .28, y1 - y0, .35, par, po) + box(x0, y0, zw, x1 - x0, .28, .35, par, po);
        if (!sn) s += L(D([[x0 + .7, y0 + .7, zw], [x1 - .7, y0 + .7, zw], [x1 - .7, y1 - .8, zw], [x0 + .7, y1 - .8, zw]]), .8, "#8A90A4", .7);
        s += box(4.3, 4.3, zw, 1.1, .9, .22, { top: sn ? "#FFFFFF" : "#8FD0CC", left: "#9AA1B4", right: "#7C8398" }, { sw: 1.2, si: .8 }) + L(D([[4.85, 4.3, zw + .22], [4.85, 5.2, zw + .22]], true) + D([[4.3, 4.75, zw + .22], [5.4, 4.75, zw + .22]], true), .7, INK, .5);
        if (sn) s += ell.apply(null, P(5.6, 6.6, zw).concat([13, 3.6, "#FFFFFF", 0]));
        q = P(7.2, 4.4, zw); s += klieg(q[0], q[1], { night: false, snow: sn }, .9);
        if (n) lights += G("tp-fronds", F("M" + m(q[0] + 1.6, q[1] - 15) + " L" + m(q[0] + 20, q[1] - 74) + " L" + m(q[0] + 50, q[1] - 62) + " L" + m(q[0] + 6.4, q[1] - 10) + " Z", "#FFF3C4", .2)) + circ(q[0] + 4, q[1] - 14.6, 3.2, "#FFF3C4", 0);
        if (u.flag) s += T.flagOn(3.4, 3.5, zw, 2.6);
        /* the side parapet and the stepped front, fluted, with gold copings */
        s += box(x1 - .28, y0, zw, .28, y1 - y0 - .3, .35, par, po);
        [[x0, .9, .35], [3.5, 1.0, .82], [4.5, 2.0, 1.4], [6.5, 1.0, .82], [7.5, .9, .35]].forEach(function(t){
          s += box(t[0], y1 - .3, zw, t[1], .3, t[2], par, { sw: 1.4, si: .9 });
          var fl = ""; [.25, .5, .75].forEach(function(k){ fl += ly([[t[0] + t[1] * k, zw + .1], [t[0] + t[1] * k, zw + t[2] - .14]]); });
          s += L(fl, .7, INK, .28) + L(ly([[t[0] + .05, zw + t[2] - .07], [t[0] + t[1] - .05, zw + t[2] - .07]]), 1.1, GOLD[0]);
        });
        /* the cornice */
        s += FO(wy(x0, x1, zw - .2, zw + .02), tr.c, 1.1) + FO(wx(y0, y1, zw - .2, zw + .02), tr.s, 1.1) + L(ly([[x0, zw - .09], [x1, zw - .09]]) + lx([[y0, zw - .09], [y1, zw - .09]]), .6, "#FFFFFF", .45);
        /* the marquee over the doors: a white reader board with blank bars, bulbs along its edges */
        var mx0 = 3.7, mx1 = 7.3, my1 = 9.6, mz0 = 3.4, mz1 = 4.3;
        s += box(mx0, y1, mz0, mx1 - mx0, my1 - y1, mz1 - mz0, { top: sn ? "#FFFFFF" : "#EADFC8", left: tr.c, right: tr.s });
        var pf = D(onY(my1, rectUV(mx0 + .2, mx1 - .2, mz0 + .22, mz1 - .22))), psd = D(onX(mx1, rectUV(y1 + .16, my1 - .16, mz0 + .22, mz1 - .22))), bars = "";
        [[4.15, 4.6, .56], [4.72, 5.5, .56], [5.62, 5.9, .56], [6.02, 6.85, .56], [4.5, 5.25, .35], [5.37, 5.7, .35], [5.82, 6.5, .35]].forEach(function(t){ bars += D(onY(my1 + .01, [[t[0], mz0 + t[2]], [t[1], mz0 + t[2]]]), true); });
        var board = function(lit){ return FO(pf, lit ? K.litHot : "#FFFDF6", .9) + FO(psd, lit ? K.lit : "#EFE8D8", .9) + L(bars, 1.3, "#3B3442") + L(D(onX(mx1 + .01, [[y1 + .34, mz0 + .46], [my1 - .34, mz0 + .46]]), true), 1.2, "#3B3442"); };
        s += board(n);
        var mb = [], uu;
        for (uu = mx0 + .15; uu < mx1; uu += .3) mb.push(P(uu, my1, mz0 + .11), P(uu, my1, mz1 - .11));
        for (uu = y1 + .2; uu < my1 - .05; uu += .3) mb.push(P(mx1, uu, mz0 + .11), P(mx1, uu, mz1 - .11));
        s += bulbs(mb, false);
        /* a stepped tier on the marquee, and the blade sign rising from it against the front: blank light panels up its face,
           bulbs up its edges and its side, a stepped cap and a gold tooth on top */
        s += box(4.35, y1, mz1, 2.3, .66, .24, { top: sn ? "#FFFFFF" : "#F4E9D2", left: WALL.c, right: WALL.s }, { sw: 1.3, si: .8 }) + L(D(onY(y1 + .66, [[4.4, mz1 + .12], [6.6, mz1 + .12]]), true), 1.1, TEAL[0]);
        var bx0 = 4.88, bx1 = 6.12, by1 = y1 + .36, bz0 = mz1 + .24, bz1 = 8.3, cells = "", nb = 4, ch = (bz1 - bz0 - .44) / nb, bb = [];
        s += box(bx0, y1, bz0, bx1 - bx0, by1 - y1, bz1 - bz0, { top: tr.c, left: tr.c, right: tr.s });
        for (i = 0; i < nb; i++){ v = bz0 + .22 + i * ch; cells += D(onY(by1, rectUV(bx0 + .27, bx1 - .27, v + .1, v + ch - .1))); }
        s += FO(cells, n ? K.lit : "#FFF6DC", .8);
        for (v = bz0 + .18; v < bz1 - .06; v += .3) bb.push(P(bx0 + .12, by1, v), P(bx1 - .12, by1, v));
        for (v = bz0 + .26; v < bz1 - .06; v += .36) bb.push(P(bx1, y1 + .18, v));
        s += bulbs(bb, false);
        s += box(bx0 + .16, y1, bz1, bx1 - bx0 - .32, by1 - y1, .26, { top: tr.c, left: tr.c, right: tr.s }, { sw: 1.3, si: .8 });
        s += box(bx0 + .36, y1 + .02, bz1 + .26, bx1 - bx0 - .72, by1 - y1 - .04, .22, { top: sn ? "#FFFFFF" : GOLD[2], left: GOLD[0], right: GOLD[1] }, { sw: 1.2, si: .8 });
        q = P(5.5, y1 + .18, bz1 + .48);
        s += rod("M" + m(q[0], q[1]) + " v-3.4", 1.2, GOLD[1]) + T.tinyTooth(q[0], q[1] - 3 - 5.1 * 1.3, 1.3, GOLD[0]) + L("M" + m(q[0] - 3.2, q[1] - 12.4) + " q.6 -1.8 2.2 -2", 1, "#FFFFFF", .85);
        if (n){
          var mq = P(5.5, my1, 3.85);
          lights += T.glowAt(mq[0], mq[1], 17) + board(true) + bulbs(mb, true) + FO(cells, K.lit, .8) + bulbs(bb, true) + T.glowAt(q[0], q[1] - 9, 8);
          mq = P(5.5, by1, 6.4); lights += circ(mq[0], mq[1], 13, K.glow, 0).replace("/>", ' opacity=".16"/>');
        }
        /* the red carpet at the door, between brass posts and velvet ropes */
        s += FO(D([[4.8, y1, 0], [6.2, y1, 0], [6.2, 10.05, 0], [4.8, 10.05, 0]]), CARPET[0], 1.1) + L(D([[4.93, y1, 0], [4.93, 10.05, 0]], true) + D([[6.07, y1, 0], [6.07, 10.05, 0]], true), .9, GOLD[0]);
        s += rope([4.58, 8.92], [4.58, 9.86]) + stanchion(4.58, 8.92) + stanchion(4.58, 9.86) + rope([6.42, 8.92], [6.42, 9.86]) + stanchion(6.42, 8.92) + stanchion(6.42, 9.86);
        if (n) lights += T.firefly(128, 152, .3) + T.firefly(282, 134, 1.4);
        return { body: s, lights: lights };
      }
    }
  };

  /* ------------------------------------------------------------------ the scene: premiere night -------------------- */
  var HT = T.HILL_TOP;
  /* the backdrop is drawn as if the land's edge stood 22 lower than it does (hillScene lifts it 22): the far range, and a
     nearer one that keeps a little above the hill's own crest so it shows all the way across */
  function r1(x){ return 99 + 6 * Math.sin(x / 36 + 2.2) + 3 * Math.sin(x / 15 + .5); }
  function r2(x){ return HT(x) + 22 - 7 - 4 * Math.sin(x / 19 + 1) - 3 * Math.sin(x / 8); }
  /* a searchlight's beam: a wedge from (x, y) to (tx, ty), w0 wide at its foot and w1 at its end */
  function beam(x, y, tx, ty, w0, w1, col, op){
    var dx = tx - x, dy = ty - y, l = Math.sqrt(dx * dx + dy * dy), nx = -dy / l, ny = dx / l;
    return F("M" + m(x + nx * w0, y + ny * w0) + " L" + m(tx + nx * w1, ty + ny * w1) + " L" + m(tx - nx * w1, ty - ny * w1) + " L" + m(x - nx * w0, y - ny * w0) + " Z", col, op);
  }
  /* a palm in screen space: (x, y) its foot, h its height */
  function palm(x, y, h, o, flat){
    var n = o.night, sn = o.snow, tk = n ? "#6E5440" : "#B98A5E", lf = flat ? [flat, flat] : sn ? ["#F4F8FC", "#DCE8F2"] : n ? ["#2F6650", "#255442"] : ["#58A85C", "#3F8A48"];
    var tx = x + h * .14, ty = y - h, r = h * .46, d = "M" + m(x, y) + " Q" + m(x - h * .08, y - h * .55) + " " + m(tx, ty), s = "", sw = flat ? 0 : Math.min(1.2, h / 24);
    s += flat ? L(d, Math.max(1, h * .09), flat) : L(d, h * .11 + 1.6) + L(d, h * .11, tk);
    [[-1, .3], [-.86, -.4], [-.2, -.86], [.56, -.64], [1, .12], [.5, .62], [-.46, .66]].forEach(function(q, i){
      var ex = tx + q[0] * r, ey = ty + q[1] * r, mx = tx + q[0] * r * .5, my = ty + q[1] * r * .5;
      var dd = "M" + m(tx, ty) + " Q" + m(mx, my - r * .42) + " " + m(ex, ey) + " Q" + m(mx, my - r * .02) + " " + m(tx, ty) + " Z";
      s += sw ? FO(dd, lf[i % 2], sw) : F(dd, lf[i % 2]);
    });
    return s;
  }
  /* the red carpet down the hill, laid over the path from the door */
  function carpet(o){
    var a = 4.8, b = 6.2, ya = 7.6, yb = 23.8, s = "";
    s += FO(D([[a, ya, 0], [b, ya, 0], [b, yb, 0], [a, yb, 0]]), o.night ? CARPET[1] : CARPET[0], 1.1);
    s += L(D([[a + .13, ya, 0], [a + .13, yb, 0]], true) + D([[b - .13, ya, 0], [b - .13, yb, 0]], true), .9, o.night ? "#B9963E" : GOLD[0]);
    if (o.snow) for (var y = 10.4; y < yb; y += 2.3) s += ell.apply(null, P(5.5 + (y % 2 > 1 ? .22 : -.22), y, 0).concat([6, 1.8, "#FFFFFF", 0, .85]));
    return s;
  }
  var scenes = {
    "premiere-night": T.hillScene({
      note: "Dusk over the hills: searchlight beams crossing in the sky, a row of blank white sign panels on the far hill, palms, and a red carpet down the hill",
      path: "stones", treeKind: "palm", lamp: "gold", grade: ["#FFB36B", .07],
      ground: function(o){ return o.snow ? ["#F7FBFF", "#E8F0F8", "#D6E4F1", "#BCD2E6"] : o.night ? ["#4F8A62", "#457E57", "#3B714D", "#2E5C3E"] : ["#AAD68A", "#9ACB7A", "#86BC6A", "#689E54"]; },
      sky: function(o){
        if (o.night) return T.bands(["#17183F", "#1E1C4C", "#272259", "#322966", "#3E3072", "#4B387C"], 0, 150) + T.starField(31, 26, 104) + T.moon(74, 38);
        return T.bands(["#E9A9B6", "#F0B2A8", "#F5BF9E", "#F9CD9C", "#FCDAA6", "#FEE6BA"], 0, 150) + T.sun(72, 40) + T.cloud(118, 22, .6);
      },
      far: function(o){
        var n = o.night, sn = o.snow, s = "", i, x, Rn = T.rng(77);
        var c1 = sn ? "#E6EDF5" : n ? "#3B3768" : "#D7A58E", c2 = sn ? "#D5E0EC" : n ? "#2F2B58" : "#BF8A7A", pc = sn ? "#B9C8D8" : n ? "#1F1C40" : "#8E5E5A";
        /* the beams, from behind the hills: faint by day, bright at night, two of them crossing */
        var op = n ? .26 : .13, bc = n ? "#FFF3C4" : "#FFFFFF";
        s += G("tp-fronds", beam(132, 146, 196, -24, 2.5, 13, bc, op));
        s += '<g transform="translate(580 0) scale(-1 1)">' + G("tp-fronds", beam(250, 146, 330, -24, 2.5, 13, bc, op)) + "</g>";
        s += G("tp-fronds", beam(240, 150, 316, -24, 2.5, 13, bc, op));
        /* the far range, and the blank white panels of the sign standing along its side */
        var a = T.trace(r1, 0, 400, 8);
        s += F(D2(a.concat([[400, 300], [0, 300]])), c1) + L(D2(a, true), 1.3, INK, .45);
        var legs = "", sg = "", hs = [0, 1.2, -.5, .8, .1, 1.3, -.3, .9];
        for (i = 0; i < 8; i++){
          x = 286 + i * 7.3; var base = r1(x + 3) + 10.6 + (i % 2 ? .7 : -.3), hg = 8.8 + hs[i];
          legs += "M" + m(x + 1.2, base - 1) + " v3.6 M" + m(x + 4.9, base - 1) + " v3.6 M" + m(x + 1.2, base + 2.6) + " l3.7 -2.4";
          sg += FO("M" + m(x, base) + " h6.1 v" + f(-hg) + " h-6.1 z", n ? "#DAD7EC" : "#FFFDF6", .8) + (sn ? R(x - .2, base - hg - .9, 6.5, 1.5, "#FFFFFF") : "");
        }
        s += L(legs, .7, INK, .7) + sg;
        /* the nearer range, its palms, and at night the town's lights along its foot */
        var b = T.trace(r2, 0, 400, 6);
        [54, 70, 94, 264, 349].forEach(function(px, k){ s += palm(px, r2(px) + 1.5, 13 + (k % 3) * 2.4, o, pc); });
        s += F(D2(b.concat([[400, 300], [0, 300]])), c2) + L(D2(b, true), 1.2, INK, .4);
        if (n) for (i = 0; i < 30; i++){ x = 34 + Rn() * 332; var gap = r2(x) - r1(x); if (gap > 9) s += '<circle class="tp-twinkle" cx="' + f(x) + '" cy="' + f(r1(x) + 5 + Rn() * (gap - 7)) + '" r=".9" fill="' + (i % 3 ? "#FFE9A8" : "#FFFFFF") + '" style="animation-delay:' + f(i * .37 % 2.8) + 's"/>'; }
        return s;
      },
      flat: function(o, on){
        if (o.snow) return "";
        var tc = o.night ? "#3B714D" : "#6FA858";
        return T.scatter(205, 30, on, function(sx, sy){ return T.tuft(sx, sy, tc, .75); }).join("") +
          T.scatter(206, 12, on, function(sx, sy, i){ return circ(sx, sy, 1.7, o.night ? "#A99AB8" : ["#FFD23F", "#FFFFFF", "#FF9E8A"][i % 3], .6); }).join("");
      },
      props: function(o, on){
        var n = o.night, sn = o.snow, list = [{ x: -60, y: -60, s: carpet(o) }], ys = [11.3, 13.1, 16.4, 18.2, 20.0];
        /* the posts along the carpet: a rope hangs with the post that stands in front of it, so Timmy walks between them */
        ys.forEach(function(y, i){
          var nx = ys[i + 1], pv = ys[i - 1];
          list.push({ x: 4.58, y: y, s: (nx && nx - y < 2 ? rope([4.58, y], [4.58, nx]) : "") + stanchion(4.58, y) });
          list.push({ x: 6.42, y: y, s: (pv && y - pv < 2 ? rope([6.42, pv], [6.42, y]) : "") + stanchion(6.42, y) });
        });
        return list.concat(T.scatter(207, 8, function(sx, sy, x, y){ return on(sx, sy, x, y) && !(x > 3.4 && x < 7.6); }, function(sx, sy, i, Rr, x, y){
          var k = i % 3, s = ell(sx, sy + .6, 8, 2.4, "#1B2A3A", 0, .12);
          if (k === 0) s += palm(sx, sy, 24 + Rr() * 8, o);
          else if (k === 1) s += klieg(sx, sy, o, 1);
          else {
            /* a star set in a dark slab, as on a walk of fame */
            var q = function(dx, dy){ return m(sx + dx, sy + dy); }, st = "";
            for (var j = 0; j < 10; j++){ var t = Math.PI / 5 * j - Math.PI / 2, rr = j % 2 ? 2.5 : 6; st += (j ? " L" : "M") + q(Math.cos(t) * rr * 1.25, Math.sin(t) * rr * .62 - .4); }
            s = FO("M" + q(-11, -.4) + " L" + q(0, -6.2) + " L" + q(11, -.4) + " L" + q(0, 5.4) + " Z", sn ? "#E3ECF4" : n ? "#3B3850" : "#5A5468", 1.1) + FO(st + " Z", sn ? "#FFFFFF" : n ? "#C9837A" : "#F2917F", .8) + circ(sx, sy - .4, 1.1, GOLD[0], .5);
          }
          return { x: x, y: y, s: s };
        }));
      }
    })
  };

  /* ------------------------------------------------------------------ the yard -------------------------------------- */
  /* the clapperboard: it stands in the plane y = CL.y; its top stick is hinged at its left end */
  var CL = { a: .62, b: 1.94, y: 2.9, z: .9, lean: .2 };
  /* points on the board: it leans back, its foot at y = CL.y */
  function cw(d, list){ return list.map(function(q){ return [q[0], CL.y + d - q[1] * CL.lean, q[1]]; }); }
  function clapStick(open){
    var h = [CL.a, CL.z + .2], c = Math.cos(open * Math.PI / 180), sn = Math.sin(open * Math.PI / 180), w = CL.b - CL.a, s = "";
    var q = function(du, dv){ return [h[0] + du * c - dv * sn, h[1] + du * sn + dv * c]; };
    s += FO(D(cw(.01, [q(0, 0), q(w, 0), q(w, .2), q(0, .2)])), "#FFFFFF", 1.1);
    for (var i = 0; i < 4; i++){ var a = .08 + i * .33; s += F(D(cw(.02, [q(a, .02), q(a + .16, .02), q(a + .3, .18), q(a + .14, .18)])), DARK); }
    return s;
  }
  /* a film reel standing in the plane x = xc, th thick: the wound film at its rim, a flange whose holes turn, a hub */
  function reel(xc, th, yc, zc, r, sn){
    var back = ring("x", xc - th / 2, yc, zc, r, 20), front = ring("x", xc + th / 2, yc, zc, r, 20), s, holes = "";
    s = FO(D2(hull(back.concat(front).map(function(q){ return P(q[0], q[1], q[2]); }))), "#3B3644", 1.3) + FO(D(front), STEEL[0], 1.1);
    for (var i = 0; i < 5; i++){ var a = i / 5 * Math.PI * 2; holes += '<circle cx="' + f(Math.cos(a) * 5.6) / 10 + '" cy="' + f(Math.sin(a) * 5.6) / 10 + '" r=".23" fill="#59647A" stroke="' + INK + '" stroke-width=".6"/>'; }
    s += T.spinner([xc + th / 2 + .01, yc, zc], [0, r, 0], [0, 0, r], holes);
    var c = P(xc + th / 2 + .02, yc, zc);
    s += circ(c[0], c[1], 1.3, GOLD[0], .7);
    if (sn) s += L(D(ring("x", xc, yc, zc, r + .02, 6, 50, 130), true), 2, "#FFFFFF");
    return s;
  }
  /* the drive-in's screen (a board in the plane y = DS.y) and its picture: a sunset over the hills, the tooth hero on one */
  var DS = { a: .1, b: 3.5, y: 1.0, z0: 1.15, z1: 3.5, pad: .24 };
  function feature(w, h){
    var s = R(0, 0, w, h * .3, "#F2735E") + R(0, h * .28, w, h * .24, "#F7935A") + R(0, h * .5, w, h * .22, "#FDBA58") + R(0, h * .7, w, h * .3, "#FFE08A");
    s += circ(w * .3, h * .76, h * .27, "#FFF6CF");
    s += F("M0 " + f(h * .8) + " Q" + m(w * .22, h * .62) + " " + m(w * .46, h * .8) + " Q" + m(w * .66, h * .66) + " " + m(w, h * .76) + " V" + f(h) + " H0 Z", "#8A56A8");
    s += F("M" + m(w * .4, h) + " Q" + m(w * .7, h * .5) + " " + m(w, h * .66) + " V" + f(h) + " Z", "#55367E");
    return s;
  }
  function heroOn(x, y, k, fly){
    return F("M" + m(x - 1.2 * k, y - 2.4 * k) + (fly ? " L" + m(x - 9 * k, y - 1 * k) + " L" + m(x - 7.4 * k, y + 3.6 * k) : " L" + m(x - 6.4 * k, y + 5 * k) + " L" + m(x - 1.6 * k, y + 3.4 * k)) + " Z", "#D9483B") + T.tinyTooth(x, y, k * .78, "#FFFFFF");
  }
  function screenArt(lit){
    var B = DS, w = (B.b - B.a - 2 * B.pad) * 10.5, h = (B.z1 - B.z0 - 2 * B.pad) * 10.5;
    return onWall("y", B.y + .005, B.a + B.pad, B.z1 - B.pad, feature(w, h) + heroOn(w * .76, h * .46, 1.25, false) + (lit ? "" : R(0, 0, w, h, "#FFFFFF", .22))) +
      O(D(onY(B.y + .005, rectUV(B.a + B.pad, B.b - B.pad, B.z0 + B.pad, B.z1 - B.pad))), .9);
  }
  var CAR = { a: 1.15, b: 2.35, c: 2.1, d: 3.5 };
  var yard = {
    "directors-chair": {
      note: "A folding canvas director's chair with a tooth on its back, and a clapperboard leaning on it", spot: [3.3, 3.45],
      egg: { n: "The director's chair", does: "the clapperboard claps", say: "And... action! Scene one, take two minutes: Timmy brushes his teeth." }, anim: "tp-pop 1.7s",
      move: { ".tp-clap": "tp-wiggle .5s ease-in-out 3" },
      draw: function(o){
        var sn = o.snow, s = ell.apply(null, P(1.9, 1.9, 0).concat([26, 10, "#1B2A3A", 0, .1])), W = [K.woodLight, K.wood, K.woodShade], q;
        var xa = 1.3, xb = 2.9, ya = .85, yb = 2.05, zs = 1.35, za = 2.05, zt = 3.1, CAN = RED;
        /* the back cross and the far side: its two posts and its foot rail */
        s += rod(D([[xa, ya, .08], [xb, ya, zs]], true) + D([[xb, ya, .08], [xa, ya, zs]], true), 1.5, W[1]);
        s += rod(D([[xa, ya, 0], [xa, ya, zt]], true) + D([[xa, yb, 0], [xa, yb, za]], true) + D([[xa, ya, .08], [xa, yb, .08]], true), 1.7, W[0]);
        s += box(xa - .1, ya - .06, za, .2, yb - ya + .2, .08, { top: W[0], left: W[1], right: W[2] }, { sw: 1.1, si: .7 });
        /* the canvas back between the posts, a tooth on it; the canvas seat */
        s += FO(D(onY(ya + .02, [[xa, 2.3], [xb, 2.3], [xb, 3.02], [xa, 3.02]])), CAN.c, 1.3) + L(D(onY(ya + .03, [[xa + .1, 2.4], [xb - .1, 2.4]]), true), .7, "#FFFFFF", .5);
        q = P((xa + xb) / 2, ya + .03, 2.66); s += T.tinyTooth(q[0], q[1] + .4, .56, "#FFFFFF");
        s += FO(D([[xa, ya, zs], [xb, ya, zs], [xb, yb, zs], [xa, yb, zs]]), CAN.c, 1.3) + F(D([[xb - .5, ya, zs], [xb, ya, zs], [xb, yb, zs], [xb - .5, yb, zs]]), CAN.s, .7) + FO(D(onY(yb, rectUV(xa, xb, zs - .12, zs))), CAN.s, 1);
        if (sn) s += ell.apply(null, P((xa + xb) / 2 - .1, (ya + yb) / 2, zs).concat([8, 3, "#FFFFFF", 0])) + L(D(onY(ya + .03, [[xa + .05, 3.04], [xb - .05, 3.04]]), true), 1.8, "#FFFFFF");
        /* the near back post, the front cross, the near side and its armrest */
        s += rod(D([[xb, ya, 0], [xb, ya, zt]], true), 1.7, W[0]);
        s += rod(D([[xa, yb, .08], [xb, yb, zs - .12]], true) + D([[xb, yb, .08], [xa, yb, zs - .12]], true), 1.5, W[1]);
        q = P((xa + xb) / 2, yb, (zs - .04) / 2); s += circ(q[0], q[1], 1.1, GOLD[0], .6);
        s += rod(D([[xb, yb, 0], [xb, yb, za]], true) + D([[xb, ya, .08], [xb, yb, .08]], true), 1.7, W[0]);
        s += box(xb - .1, ya - .06, za, .2, yb - ya + .2, .08, { top: W[0], left: W[1], right: W[2] }, { sw: 1.1, si: .7 });
        [P(xa, ya, zt), P(xb, ya, zt)].forEach(function(t){ s += circ(t[0], t[1] - .6, 1.3, GOLD[0], .7); });
        /* the clapperboard: the slate with its blank lines, the striped sticks, the top one lifted */
        var C = CL, cy = C.y;
        s += FO(D(cw(0, rectUV(C.a, C.b, .04, C.z))), DARK, 1.3);
        s += L(D(cw(.01, [[C.a + .1, .62], [C.b - .1, .62]]), true) + D(cw(.01, [[C.a + .1, .34], [C.b - .1, .34]]), true) + D(cw(.01, [[C.a + .56, .34], [C.a + .56, .62]]), true) + D(cw(.01, [[C.a + .96, .08], [C.a + .96, .62]]), true), .7, "#FFFFFF", .85);
        s += L(D(cw(.01, [[C.a + .16, .76], [C.a + .7, .76]]), true) + D(cw(.01, [[C.a + .9, .76], [C.b - .16, .76]]), true) + D(cw(.01, [[C.a + .14, .2], [C.a + .8, .2]]), true), 1.1, "#FFFFFF", .7);
        s += FO(D(cw(0, rectUV(C.a, C.b, C.z, C.z + .2))), "#FFFFFF", 1.1);
        for (var i = 0; i < 4; i++){ var a = C.a + .1 + i * .33; s += F(D(cw(.01, [[a + .14, C.z + .02], [a + .3, C.z + .02], [a + .16, C.z + .18], [a, C.z + .18]])), DARK); }
        var hg = P(C.a, cy - (C.z + .2) * C.lean, C.z + .2);
        s += '<g class="tp-clap" style="transform-origin:' + f(hg[0]) + "px " + f(hg[1]) + 'px">' + clapStick(17) + "</g>" + circ(hg[0] + .6, hg[1] + .2, 1.2, STEEL[1], .7);
        return s;
      },
      bits: function(){
        var q = P(CL.b, CL.y, CL.z + .55), x = q[0], y = q[1];
        return L("M" + m(x + 1, y - 3) + " l3.4 -3.4 M" + m(x + 2.4, y) + " h4.6 M" + m(x + 1.4, y + 3) + " l3.2 2.4 M" + m(x - 4, y - 5.4) + " l-.6 -4.4", 1.3) + T.dmStar(x + 7, y - 9, 4, "#FFE27A", "") + T.dmStar(x - 8, y - 13, 2.8, "#FFFFFF", "");
      }
    },
    "movie-camera": {
      note: "An old film camera with two reels on a wooden tripod, a crank on its side, and a film can with a curl of film", spot: [3.3, 3.45],
      egg: { n: "The movie camera", does: "its reels turn and the film rolls", say: "We're rolling! Big smile. This is what all that brushing was for." }, anim: "tp-pop 2.4s",
      move: { ".tp-spin": "tp-spin .8s linear 3" },
      draw: function(o){
        var n = o.night, sn = o.snow, s = ell.apply(null, P(1.75, 1.85, 0).concat([26, 10, "#1B2A3A", 0, .1])), W = [K.woodLight, K.wood, K.woodShade], q, i;
        var hd = [1.75, 1.75, 1.72], BODY = { top: sn ? "#FFFFFF" : "#5F6A82", left: "#4C566C", right: "#3A4358" };
        /* the tripod: three wooden legs with brass feet and collars */
        [[1.75, .6], [.7, 2.3], [2.8, 2.25]].forEach(function(t){
          var a = P(t[0], t[1], 0), b = P(hd[0], hd[1], hd[2]), mid = [a[0] + (b[0] - a[0]) * .52, a[1] + (b[1] - a[1]) * .52];
          s += rod(T.seg(a, b), 2, W[0]) + L(T.seg([a[0] + .7, a[1]], [b[0] + .7, b[1]]), .7, W[2], .7) + circ(mid[0], mid[1], 1.5, GOLD[0], .7) + ell(a[0], a[1], 2, 1.1, GOLD[1], .8);
        });
        s += cyl(hd[0], hd[1], hd[2] - .1, .3, hd[2] + .14, .3, STEEL[0], STEEL[1], "#EEF2F6", { sw: 1.3, si: .8 });
        /* the body, its lens out the front, a door and a crank on its side */
        var bx = 1.2, by = 1.1, bz = 1.86, bw = 1.1, bd = 1.3, bh = .95;
        s += box(bx, by, bz, bw, bd, bh, BODY);
        s += L(D(onX(bx + bw, rectUV(by + .12, by + bd - .12, bz + .1, bz + bh - .1))), .8, "#8E98AC", .8) + L(D(onY(by + bd, rectUV(bx + .08, bx + bw - .08, bz + .08, bz + bh - .08))), .8, "#8E98AC", .8);
        var lc = [bx + bw / 2, bz + bh / 2 - .02], l0 = ring("y", by + bd, lc[0], lc[1], .26, 16), l1 = ring("y", by + bd + .42, lc[0], lc[1], .3, 16);
        s += FO(D2(hull(l0.concat(l1).map(function(t){ return P(t[0], t[1], t[2]); }))), "#2E3442", 1.2) + FO(D(l1), GOLD[0], 1) + FO(D(ring("y", by + bd + .43, lc[0], lc[1], .2, 14)), "#253050", .8);
        q = P(lc[0] - .08, by + bd + .44, lc[1] + .08); s += circ(q[0], q[1], .8, "#BFE7FA");
        q = P(bx + bw, by + .48, bz + .4);
        s += circ(q[0], q[1], 1.4, STEEL[1], .7) + rod("M" + m(q[0], q[1]) + " l3.4 3 M" + m(q[0] + 3.4, q[1] + 3) + " l2.6 -1.2", .9, STEEL[0]) + circ(q[0] + 6.2, q[1] + 1.6, 1.3, RED.c, .7);
        q = P(bx + bw, by + bd - .22, bz + bh - .16); s += circ(q[0], q[1], .9, n ? "#FF6A5E" : "#B5382E", .5);
        /* the two reels on top, the film running between them */
        var rx = bx + bw / 2, rz = bz + bh + .46;
        s += rod(D([[rx + .15, by + .25, rz - .42], [rx + .15, by + bd - .25, rz - .42]], true), 1.2, DARK);
        s += reel(rx, .3, by + .22, rz, .46, sn) + reel(rx, .3, by + bd - .22, rz, .46, sn);
        /* a film can on the grass, its lid off, a curl of film out of it */
        s += cyl(.72, 3.08, 0, .44, .15, .44, STEEL[0], STEEL[1], sn ? "#FFFFFF" : "#EEF2F6", { sw: 1.3, si: .8 });
        q = P(.72, 3.08, .15); s += ell(q[0], q[1], 3.4, 1.9, "#3B3644", .8) + circ(q[0], q[1], .9, GOLD[0], .5);
        var fd = "M" + m(q[0] + 3, q[1]) + " q5 -5.4 9 -1.6 q3.4 3.6 7.4 -.4";
        s += L(fd, 3.6) + L(fd, 2.2, "#4A4458") + L(fd, .7, "#FFFFFF", .8).replace("/>", ' stroke-dasharray="1 1.5"/>');
        return s;
      },
      lights: function(){ var q = P(2.3, 2.18, 2.65); return T.glowAt(q[0], q[1], 5); },
      bits: function(){
        var q = P(1.75, 2.86, 2.3), x = q[0], y = q[1], s = "", t = P(1.75, 1.76, 3.85);
        s += T.dmStar(x - 4, y + 1, 6.4, "#FFF6CF", "") + T.dmStar(x - 11, y - 6, 3, "#FFFFFF", "") + T.dmStar(x - 10, y + 8, 2.6, "#FFE27A", "");
        /* frames of film flying off the reels */
        [[-9, -6, -14], [1, -12, 8], [11, -5, 22]].forEach(function(a){
          s += '<g transform="translate(' + m(t[0] + a[0], t[1] + a[1]) + ") rotate(" + a[2] + ')">' + FO("M-3.4 -2.6 h6.8 v5.2 h-6.8 z", "#4A4458", .8) + R(-2, -1.5, 4, 3, "#FFF6CF") + L("M-2.8 -2 h5.6 M-2.8 2 h5.6", .5, "#FFFFFF", .9).replace("/>", ' stroke-dasharray=".8 .9"/>') + "</g>";
        });
        return s;
      }
    },
    "drive-in-screen": {
      note: "A drive-in: a big white screen on its steel frame showing a sunset and a tooth hero, speaker posts, and one small car parked for the show", spot: [3.35, 3.5],
      egg: { n: "The drive-in screen", does: "the feature starts and the tooth hero flies across the screen", say: "Shh, it's starting! The hero always brushes before the big finish." }, anim: "tp-pop 2.8s",
      move: { ".tp-hlite": "tp-tw .5s ease-in-out 5" },
      draw: function(o){
        var n = o.night, sn = o.snow, B = DS, C = CAR, s = ell.apply(null, P(1.85, 1.9, 0).concat([32, 12, "#1B2A3A", 0, .1])), i, q;
        var st = n ? ["#A9B3C4", "#7C8698", "#59647A"] : STEEL, yb = B.y - .12, posts = [.4, 1.33, 2.27, 3.2];
        /* the frame: struts down the back, the posts and their braces under the board */
        [.4, 3.2].forEach(function(x){ s += rod(D([[x, yb, 2.5], [x, yb - .55, 0]], true), 1.2, st[1]); });
        posts.forEach(function(x){ s += box(x - .1, yb - .16, 0, .2, .2, .1, { top: "#E6E1EA", left: K.stone, right: K.stoneShade }, { sw: 1, si: .6 }) + rod(D([[x, yb - .06, .1], [x, yb - .06, B.z0]], true), 1.5, st[0]); });
        var br = ""; for (i = 0; i < 3; i++) br += D([[posts[i], yb - .05, .14], [posts[i + 1], yb - .05, B.z0 - .06]], true) + D([[posts[i + 1], yb - .05, .14], [posts[i], yb - .05, B.z0 - .06]], true);
        s += L(br, 1, st[2]) + rod(D([[.4, yb - .05, .62], [3.2, yb - .05, .62]], true), 1, st[1]);
        /* the board and the picture on it */
        s += box(B.a, yb, B.z0, B.b - B.a, .12, B.z1 - B.z0, { top: sn ? "#FFFFFF" : "#E3E7EB", left: "#FBF9F2", right: "#C9CFD6" });
        s += screenArt(n);
        /* the gravel where the cars park, a speaker post on each side */
        if (!sn) s += ell.apply(null, P(1.8, 2.8, 0).concat([16, 7, n ? "#8E8778" : "#D9CFBA", 0, .85]));
        var spk = function(x, y){
          var t = P(x, y, 1.0), g = rod(T.seg(P(x, y, 0), t), 1.3, st[0]) + ell.apply(null, P(x, y, 0).concat([2.4, 1.1, st[2], .7]));
          return g + box(x - .13, y - .1, .92, .26, .2, .34, { top: "#C9D1D9", left: "#8E98A3", right: "#6E7A88" }, { sw: 1.1, si: .7 }) + L(D(onY(y + .1, [[x - .07, 1.0], [x + .07, 1.0]]), true) + D(onY(y + .1, [[x - .07, 1.1], [x + .07, 1.1]]), true) + D(onY(y + .1, [[x - .07, 1.2], [x + .07, 1.2]]), true), .6, DARK);
        };
        s += spk(.6, 2.5);
        /* the car, its back to us: the body, the cabin and its cream roof, windows, fins, tail lights, a chrome bumper */
        var cb = n ? ["#3E9E98", "#2F8882", "#226C68"] : ["#5CCBC2", "#3DB0A8", "#2A8C86"], gl = n ? "#FFE9A8" : K.glassDay;
        s += F(D(onY(C.d - .04, rectUV(C.a + .08, C.a + .32, 0, .24))), DARK);
        s += box(C.a, C.c, .2, C.b - C.a, C.d - C.c, .5, { top: cb[0], left: cb[1], right: cb[2] });
        s += FO(D([[C.a, C.d - .56, .7], [C.a, C.d, .7], [C.a, C.d, .92]]), cb[1], 1) + FO(D([[C.b, C.d - .56, .7], [C.b, C.d, .7], [C.b, C.d, .92]]), cb[2], 1);
        [C.c + .36, C.d - .36].forEach(function(y){ s += FO(D(ring("x", C.b + .02, y, .25, .27, 14)), DARK, 1.1) + FO(D(ring("x", C.b + .03, y, .25, .11, 10)), STEEL[0], .6); });
        var k0 = C.c + .36, k1 = C.d - .3;
        s += box(C.a + .1, k0, .7, C.b - C.a - .2, k1 - k0, .42, { top: sn ? "#FFFFFF" : "#FBF1DC", left: cb[1], right: cb[2] }, { sw: 1.5, si: .9 });
        s += FO(D(onY(k1, rectUV(C.a + .2, C.b - .2, .77, 1.04))), gl, .8) + FO(D(onX(C.b - .1, rectUV(k0 + .08, k0 + .38, .77, 1.04))), gl, .8) + FO(D(onX(C.b - .1, rectUV(k0 + .46, k1 - .08, .77, 1.04))), gl, .8);
        s += rod(D(onY(C.d + .01, [[C.a + .02, .3], [C.b - .02, .3]]), true), 1.1, STEEL[0]) + FO(D(onY(C.d + .01, rectUV((C.a + C.b) / 2 - .16, (C.a + C.b) / 2 + .16, .4, .56))), "#FFFDF6", .6);
        s += G("tp-hlite", FO(D(onY(C.d + .01, rectUV(C.a + .07, C.a + .29, .42, .58))), n ? "#FF6A5E" : "#D9483B", .7) + FO(D(onY(C.d + .01, rectUV(C.b - .29, C.b - .07, .42, .58))), n ? "#FF6A5E" : "#D9483B", .7));
        s += L(D([[C.a + .2, C.c + .1, .71], [C.a + .2, k0 - .06, .71]], true), 1, "#FFFFFF", .5);
        s += spk(2.95, 2.5);
        q = P(2.95, 2.6, 1.02); var cp = P(C.b - .1, k0 + .24, .9);
        s += L("M" + m(q[0], q[1]) + " Q" + m((q[0] + cp[0]) / 2 + 1, q[1] + 5) + " " + m(cp[0], cp[1]), .8, DARK, .8);
        return s;
      },
      lights: function(o){
        var B = DS, c = P((B.a + B.b) / 2, B.y, (B.z0 + B.z1) / 2), t = P((CAR.a + CAR.b) / 2, CAR.d, .5);
        return circ(c[0], c[1], 26, "#FFE9A8", 0).replace("/>", ' opacity=".2"/>') + screenArt(true) + T.glowAt(t[0], t[1], 6);
      },
      bits: function(){
        var B = DS, w = (B.b - B.a - 2 * B.pad) * 10.5, h = (B.z1 - B.z0 - 2 * B.pad) * 10.5, s = "";
        /* the feature: the hero has left the hill and flies across the sky, a trail behind */
        var fly = feature(w, h) + L("M" + m(w * .1, h * .62) + " Q" + m(w * .3, h * .2) + " " + m(w * .52, h * .3), 1.4, "#FFFFFF", .9).replace("/>", ' stroke-dasharray="2.2 1.8"/>') +
          heroOn(w * .62, h * .3, 1.5, true) + T.dmStar(w * .84, h * .18, 2.6, "#FFFFFF", "") + T.dmStar(w * .2, h * .16, 2, "#FFF6CF", "");
        s += onWall("y", B.y + .01, B.a + B.pad, B.z1 - B.pad, fly) + O(D(onY(B.y + .01, rectUV(B.a + B.pad, B.b - B.pad, B.z0 + B.pad, B.z1 - B.pad))), .9);
        var a = P(B.a, B.y, B.z1), b = P(B.b, B.y, B.z1), sp = P(2.95, 2.6, 1.2);
        s += T.dmStar(a[0] - 3, a[1] - 5, 3.6, "#FFE27A", "") + T.dmStar(b[0] + 2, b[1] - 6, 3, "#FFFFFF", "");
        s += L("M" + m(sp[0] + 3, sp[1] - 3) + " q2.4 2.4 0 5 M" + m(sp[0] + 5.6, sp[1] - 5) + " q4 4.4 0 9", 1.2);
        return s;
      }
    }
  };

  /* ------------------------------------------------------------------ the outfits ----------------------------------- */
  /* Timmy's box: 200 x 262, y from -30; his eyes at 80, 84 and 120, 84, his smile from 101 to 116, his body's edge at 110
     runs from x 50.6 to 149.4 and its hem (HEM) round the bottom of the crown to 157 */
  var HEM = "Q149.6 121 146.6 131 Q140 132 135 143 Q120 156 100 157 Q80 156 65 143 Q60 132 53.4 131 Q50.4 121 50.6 110";
  var ln = function(d, col, w, op){ return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (op ? ' opacity="' + op + '"' : "") + "/>"; };
  var RJ = ' stroke-linejoin="round"', O14 = O2.replace("2.2", "1.4"), O3r = O3 + RJ, O4r = O4 + RJ, O2r = O2 + RJ;
  var TW = ["#B08A5E", "#8E6A42", "#6E4F30", "#C9A678"], UR = ["#D9382E", "#B32A20", "#F06A5E"];
  var outfits = {
    "three-d-glasses": {
      note: "Paper 3D glasses: a white card frame, one red lens and one cyan, his eyes showing through", noLoupes: true,
      face: (function(){
        var frame = "M52 66 L148 66 Q152 66 152 70 L152 91 Q152 98 145 98 L113 98 Q107 98 105 92 Q100 85 95 92 Q93 98 87 98 L55 98 Q48 98 48 91 L48 70 Q48 66 52 66 Z";
        var lens = function(a, b){ return "M" + (a + 2) + " 72 L" + (b - 2) + " 72 Q" + b + " 72 " + b + " 74 L" + b + " 90 Q" + b + " 92 " + (b - 2) + " 92 L" + (a + 2) + " 92 Q" + a + " 92 " + a + " 90 L" + a + " 74 Q" + a + " 72 " + (a + 2) + " 72 Z"; };
        var lL = lens(57, 94), lR = lens(106, 143);
        return p("M49 72 L40 68 L40 80 L49 86 Z", "#EFEADC", O2r) + p("M151 72 L160 68 L160 80 L151 86 Z", "#DCD6C6", O2r) +
          '<path d="' + lL + '" fill="#E5484D" fill-opacity=".58"/><path d="' + lR + '" fill="#22B8DC" fill-opacity=".58"/>' +
          '<path fill-rule="evenodd" d="' + frame + " " + lL + " " + lR + '" fill="#FFFDF6" ' + O3r + "/>" +
          ln("M62 77 l7 -3.4 M111 77 l7 -3.4", "#FFFFFF", 2.6, .85) + ln("M49 72 V86 M151 72 V86", INK, 1.2, .5) + T.tinyTooth(100, 73.4, .62, "#FFFFFF");
      })(),
      say: ["Whoa! It's all coming right at me. Good thing it's only plain popcorn.", "Red lens, blue lens, and not one cavity in any dimension.", "Everything pops in 3D. Even my cusps."]
    },
    "directors-megaphone": {
      note: "A tweed flat cap worn backward and a megaphone in his hand",
      face: /* the megaphone: a cone with red bands, a grip under it, held up and out */
        '<g transform="translate(155 130) rotate(-58) scale(1.4)">' +
        ln("M9 5 Q11 17 22 11", INK, 6) + ln("M9 5 Q11 17 22 11", "#3B3442", 2.8) +
        p("M0 -4.4 L37 -14 Q41 0 37 14 L0 4.4 Q-2.6 0 0 -4.4 Z", "#F4ECD8", O3r) + '<path d="M0 1 L37 6 Q39 10 37 14 L0 4.4 Q-1.6 2.6 0 1 Z" fill="#DCD0B4"/>' +
        '<path d="M26.6 -11.3 L32.4 -12.8 Q35.6 0 32.4 12.8 L26.6 11.3 Q29.4 0 26.6 -11.3 Z" fill="' + RED.c + '"/><path d="M5 -5.7 L9 -6.7 Q10.6 0 9 6.7 L5 5.7 Q6.2 0 5 -5.7 Z" fill="' + RED.c + '"/>' +
        '<path d="M0 -4.4 L37 -14 Q41 0 37 14 L0 4.4 Q-2.6 0 0 -4.4 Z" fill="none" ' + O3r + "/>" +
        '<ellipse cx="37.4" cy="0" rx="4.6" ry="14" fill="#8E3A30" ' + O2 + '/><ellipse cx="38.4" cy="0" rx="2.4" ry="9.6" fill="#5E241E"/>' +
        p("M-4.4 -3.6 Q-7.4 0 -4.4 3.6 L0 4.4 Q-2.6 0 0 -4.4 Z", RED.s, O2r) + ln("M8 -8.4 L24 -12.4", "#FFFFFF", 2.2, .7) + "</g>",
      top: '<g transform="rotate(-6 100 44)">' +
        /* the bill, pointing back, shows past the crown; then the low wide crown in eight panels, its band and its button */
        p("M130 27 C146 13 164 15 172 27 C162 29 152 34 146 43 Z", TW[1], O3r) + ln("M142 24 Q154 18 164 22", TW[3], 2, .7) +
        p("M44 54 C36 32 58 10 100 8 C142 10 164 32 156 54 Q100 42 44 54 Z", TW[0]) +
        '<path d="M100 8 C142 10 164 32 156 54 Q134 49 118 47.4 C124 32 118 16 100 8 Z" fill="' + TW[1] + '"/>' +
        ln("M100 9 C86 20 80 34 82 47 M100 9 C114 20 120 34 118 47 M100 9 C74 14 58 30 54 51 M100 9 C126 14 142 30 146 51", INK, 1.6, .55) +
        ln("M62 34 l4 -4 4 4 M76 24 l4 -4 4 4 M92 34 l4 -4 4 4 M110 26 l4 -4 4 4 M126 36 l4 -4 4 4 M136 24 l3 -3 3 3 M70 44 l3 -3 3 3", TW[2], 1.5, .8) +
        '<path d="M44 54 C36 32 58 10 100 8 C142 10 164 32 156 54 Q100 42 44 54 Z" fill="none" ' + O4r + "/>" +
        p("M44 54 Q100 42 156 54 L155 62 Q100 50 45 62 Z", TW[2], O3r) + ln("M88 50.6 Q100 49 112 50.6", TW[3], 2.4, .8) +
        '<circle cx="100" cy="8" r="4.4" fill="' + TW[1] + '" ' + O2 + "/>" + ln("M58 36 C62 24 74 16 88 12.6", "#FFFFFF", 3, .4) + "</g>",
      say: ["Quiet on the set! And... brush!", "Cut! That take was perfect. So is that smile.", "Places, everyone. Molars in the back, incisors up front."]
    },
    "usher-uniform": {
      note: "A red pillbox hat with a chin strap, a red jacket with gold buttons and braid, and a flashlight lighting the way",
      face: /* the flashlight's beam on the floor, the sleeves and their gold cuffs, the jacket, its collar, braid and buttons, the flashlight */
        '<path d="M27 133 L39 135 L43 212 L1 212 Z" fill="#FFF2A8" opacity=".5"/><ellipse cx="22" cy="213" rx="21" ry="5.4" fill="#FFF8D2" opacity=".8"/>' +
        ln("M27 133 L1 212 M39 135 L43 212", "#E8C95A", 1.2, .6) +
        p("M57 103.4 C44 100 32.4 105.4 28.4 114.6 C25.2 122.4 31 129 38.4 125.8 C43.4 122.6 48.4 118.8 57 118.8 Z", UR[0], O3r) + p("M143 103.4 C156 100 167.6 105.4 171.6 114.6 C174.8 122.4 169 129 161.6 125.8 C156.6 122.6 151.6 118.8 143 118.8 Z", UR[1], O3r) +
        ln("M38.8 106 Q34.4 115.4 37.6 124.4 M42.4 104.8 Q38.4 113.6 41.8 122.4", GOLD[0], 1.6) + ln("M161.2 106 Q165.6 115.4 162.4 124.4 M157.6 104.8 Q161.6 113.6 158.2 122.4", GOLD[0], 1.6) +
        p("M50.6 110 Q100 126 149.4 110 " + HEM + " Z", UR[0], O3r) + '<path d="M118 121 Q134 118 149.4 110 Q149.6 121 146.6 131 Q140 132 135 143 Q126 151 116 155 Q121 138 118 121 Z" fill="' + UR[1] + '"/>' +
        '<path d="M50.6 110 Q100 126 149.4 110 ' + HEM + ' Z" fill="none" ' + O3r + "/>" +
        p("M66 113.2 Q100 126 134 113.2 L132.6 120.4 Q100 133 67.4 120.4 Z", UR[1], O2r) + ln("M67 119 Q100 131.6 133 119", GOLD[0], 1.6) +
        p("M50.4 108 Q58 101.6 69 105.4 L67.4 113 Q59 110 53 115.4 Z", GOLD[0], O2r) + p("M149.6 108 Q142 101.6 131 105.4 L132.6 113 Q141 110 147 115.4 Z", GOLD[0], O2r) +
        ln("M54 112 v4 M58.4 110.6 v4 M62.8 110.6 v4 M146 112 v4 M141.6 110.6 v4 M137.2 110.6 v4", GOLD[1], 1.8) +
        (function(){
          var s = "";
          [[135.4, 17], [143.6, 15], [151, 11]].forEach(function(q){
            var y = q[0], w = q[1], d = "M" + (100 - w) + " " + y + " Q100 " + (y + 3) + " " + (100 + w) + " " + y;
            s += ln(d, INK, 3.6) + ln(d, GOLD[0], 1.8) + '<circle cx="' + (100 - w) + '" cy="' + y + '" r="2.7" fill="' + GOLD[0] + '" ' + O14.replace("1.4", "1.2") + '/><circle cx="' + (100 + w) + '" cy="' + y + '" r="2.7" fill="' + GOLD[0] + '" ' + O14.replace("1.4", "1.2") + "/>";
          });
          return s;
        })() +
        '<g transform="translate(34.6 121) rotate(99)">' + p("M-15 -3.8 H5 L8.4 -6.8 H13.6 V6.8 H8.4 L5 3.8 H-15 Q-17.4 0 -15 -3.8 Z", "#4A5368", O3r) + '<path d="M-14 1 H5.4 L8.6 3.4 V6 L5 3.8 H-15 Q-16 2.4 -14 1 Z" fill="#363E52"/>' +
        '<ellipse cx="13.8" cy="0" rx="2.4" ry="6.8" fill="#FFF3B0" ' + O2 + "/>" + p("M-6 -5.6 h6 v2.4 h-6 z", UR[0], O14) + ln("M-11 -1.6 H2", "#8E98AC", 1.6, .8) + "</g>",
      top: /* the chin strap first, then the pillbox: its flat top, its gold band, a loop of braid and a button on top */
        ln("M66 46 C57 80 69 109 100 121 C131 109 143 80 134 46", INK, 4) + ln("M66 46 C57 80 69 109 100 121 C131 109 143 80 134 46", GOLD[0], 1.8) +
        '<g transform="rotate(-7 100 40)">' +
        p("M64 48 L67 15 Q100 6 133 15 L136 48 Q100 58 64 48 Z", UR[0]) + '<path d="M118 9.6 Q127 11.6 133 15 L136 48 Q128 52 120 53.6 Q124 30 118 9.6 Z" fill="' + UR[1] + '"/>' +
        '<path d="M64 48 L67 15 Q100 6 133 15 L136 48 Q100 58 64 48 Z" fill="none" ' + O4r + "/>" +
        p("M67 15 Q100 5 133 15 Q100 26 67 15 Z", UR[2], O3r) +
        p("M64.8 38 Q100 48 135.2 38 L136 48 Q100 58 64 48 Z", GOLD[0], O3r) + ln("M65.4 43 Q100 53 134.6 43", GOLD[1], 1.5) +
        T.tinyTooth(100, 30.4, 1.25, "#FFFFFF") +
        '<circle cx="100" cy="14.6" r="4" fill="' + GOLD[0] + '" ' + O2 + "/>" + ln("M72 32 Q72 22 76 18", "#FFFFFF", 2.6, .45) + "</g>",
      say: ["Right this way. Watch your step, and mind your molars.", "Shh! The feature is starting. No talking, only flossing.", "Row F, on the aisle. I'll light the way."]
    }
  };

  return { k: "movies", homes: homes, scenes: scenes, yard: yard, outfits: outfits };
}
