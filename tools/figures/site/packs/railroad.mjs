/* The Railroad collection of Timmy's place (tools/figures/site/sets.mjs COLLECTIONS lists its eight pieces; the shop's
   catalog has the same rows). One self-contained function: the build hands it the kit's tools (place.mjs, TOOLS) and
   pastes its source into the files that draw it, so it may use nothing from outside itself but T. Structure:
   packs/thanksgiving.mjs.

   - home:    train-depot, a little wooden depot: board-and-batten siding over a wainscot, a low hipped roof on deep
              eaves held up by carved knee brackets, a platform along the front and the side with a yellow edge, the
              ticket office's bay window, a front gable over the door with the station clock in it (ticks, no
              numerals) and a gold tooth on its peak, a sign board (shapes only) over the freight door, a baggage cart,
              a platform lamp and a brick chimney for the waiting room's stove.
   - scene:   mountain-railway, snowy peaks behind a pine ridge, a stone-arch viaduct across the valley with a little
              train on it puffing steam, a stretch of track across the foot of the hill and a semaphore signal; at
              night the coaches' windows glow and the engine's headlamp shines.
   - yard:    crossing-signal (Uncommon), handcar (Rare), steam-engine (Epic), each on its own short piece of track.
   - outfits: conductor-cap (Common), engineer-overalls (Uncommon: hickory-striped overalls, the striped cap, a red
              kerchief and an oil can), conductor-coat (Rare: a navy double-breasted coat and a pocket watch on a chain).
   Never sugar (Timmy is a tooth). No ids, gradients, filters, text, images or emoji: flat fills and ink outlines. */
export function pack(T){
  var K = T.K, P = T.P, D = T.D, f = T.f, F = T.F, O = T.O, L = T.L, FO = T.FO, G = T.G, circ = T.circ, ell = T.ell, box = T.box, cyl = T.cyl, INK = T.INK;
  var p = T.p, O2 = T.O2, O3 = T.O3, O4 = T.O4, onY = T.onY, onX = T.onX, rectUV = T.rectUV;
  function hex(c){ return [1, 3, 5].map(function(i){ return parseInt(c.substr(i, 2), 16); }); }
  function mix(a, b, t){ var x = hex(a), y = hex(b); return "#" + x.map(function(v, i){ return ("0" + Math.round(v + (y[i] - v) * t).toString(16)).slice(-2); }).join(""); }
  function f2(n){ return Math.round(n * 100) / 100; }
  function lerp2(a, b, t){ return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
  function lerp3(a, b, t){ return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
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
  /* a stroke in a color with an ink edge */
  function inked(d, w, c){ return L(d, w + 2.2) + L(d, w, c); }
  /* outline-then-fill: every shape stroked in ink first, then filled on top, so overlapping parts share one outline */
  function sil(shapes, ink, sw){
    var a = "", b = "";
    shapes.forEach(function(q){ a += '<path d="' + q[0] + '" fill="' + ink + '" stroke="' + ink + '" stroke-width="' + f(sw * 2) + '"/>'; b += F(q[0], q[1]); });
    return a + b;
  }
  var GOLD = ["#F2C94C", "#C9971C", "#FFF0B3"];

  /* ------------------------------------------------------------------ the home: a train depot ------------------------ */
  var SIDING = { c: "#F4D88E", s: "#D9B767" }, TRIM = ["#9A5E38", "#77442A", "#C08452"], DOORC = "#3E7058";
  var ROOF = ["#7D978A", "#66806F", "#536B5F"], SNOWR = ["#F7FBFF", "#E3EDF6", "#CCDCEA"];
  /* a carved knee bracket under the eaves: a post on the wall with a drop at its foot, a curved brace out to the eave.
     face "y": on the front wall, at x = a, from the wall (y = wall) out to y = out; face "x": on the side, at y = a */
  function bracket(face, a, wall, out, z0, z1){
    var q = face === "y" ? function(t, z){ return P(a, wall + (out - wall) * t, z); } : function(t, z){ return P(wall + (out - wall) * t, a, z); };
    var b0 = q(.05, z0), b1 = q(.05, z1), s0 = q(.05, z0 + .32), c0 = q(.32, z1 - .5), e = q(.96, z1 - .08);
    return inked(T.seg(b0, b1), 1.9, TRIM[0]) + inked("M" + f(s0[0]) + " " + f(s0[1]) + " Q" + f(c0[0]) + " " + f(c0[1]) + " " + f(e[0]) + " " + f(e[1]), 1.7, TRIM[0]) + circ(b0[0], b0[1] + 1.2, 1.5, TRIM[2], .8);
  }
  var homes = {
    "train-depot": {
      note: "A little wooden depot: deep eaves on carved brackets, a platform along the front and side, the ticket office's bay window, a station clock in the gable and a gold tooth on its peak",
      ups: ["flag", "paint"], upn: { flag: "A Timmy flag on the ridge", paint: "Siding paint" },
      door: [5.5, 8.5], brush: [7.6, 9.2], statue: [3.15, 9.6], spots: { door: [6.45, 10.3] }, h: 8.0,
      eaves: [[1.75, 8.85, 3.5], [9.25, 8.85, 3.5]], foot: [2.2, 3.3, 9.4, 9.0], base: [[2.2, 9.0], [9.4, 9.0], [9.4, 3.3]], block: [2.0, 3.0, 9.6, 9.2],
      draw: function(o){
        var u = o.up || {}, n = o.night, sn = o.snow, pt = o.paint && o.paint !== "cream" && T.PAINTS[o.paint], sd = pt ? { c: pt.c, s: pt.s } : SIDING, s = "", lights = "", i, w;
        var x0 = 2.4, x1 = 8.6, y0 = 3.6, y1 = 8.2, zw = 3.75, zp = .3, ov = .65, ze = 3.6, zr = 5.9;
        var ex0 = x0 - ov, ex1 = x1 + ov, ey0 = y0 - ov, ey1 = y1 + ov, ym = (ey0 + ey1) / 2, hf = (ey1 - ey0) / 2, rx0 = ex0 + hf, rx1 = ex1 - hf, sl = (zr - ze) / hf;
        var rf = sn ? SNOWR : ROOF, low = mix(sd.c, sd.s, .5), lowS = mix(sd.s, "#7A5A34", .22), mid = mix(sd.c, sd.s, .5);
        var wy = function(a, b, c, d){ return D(onY(y1, rectUV(a, b, c, d))); }, wx = function(a, b, c, d){ return D(onX(x1, rectUV(a, b, c, d))); };
        var lineY = function(list){ return D(onY(y1, list), true); }, lineX = function(list){ return D(onX(x1, list), true); };
        /* the walls: board and batten over a rail, plain boards below it */
        s += FO(wy(x0, x1, 0, zw), sd.c) + FO(wx(y0, y1, 0, zw), sd.s);
        s += F(wy(x0, x1, 0, 1.05), low) + F(wx(y0, y1, 0, 1.05), lowS);
        var bt = "", bx, by;
        for (bx = x0 + .31; bx < x1 - .1; bx += .31) bt += lineY([[bx, 1.12], [bx, zw]]);
        for (by = y0 + .31; by < y1 - .1; by += .31) bt += lineX([[by, 1.12], [by, zw]]);
        bt += lineY([[x0, .55], [x1, .55]]) + lineY([[x0, .8], [x1, .8]]) + lineX([[y0, .55], [y1, .55]]) + lineX([[y0, .8], [y1, .8]]);
        s += L(bt, .7, INK, .22);
        s += FO(wy(x0, x1, .98, 1.12), TRIM[2], 1) + FO(wx(y0, y1, .98, 1.12), TRIM[0], 1);
        /* the waiting room's window, left of the door */
        s += FO(wy(2.92, 4.18, 1.26, 2.58), TRIM[0], 1.3);
        w = T.win("y", y1, 3.04, 4.06, 1.36, 2.48, { night: n }); s += w.s; lights += w.lights;
        /* the door: green, glass in its upper half, in a brown frame */
        s += FO(wy(4.86, 6.14, zp, 2.62), TRIM[0], 1.4) + FO(wy(5.0, 6.0, zp, 2.5), DOORC, 1.3);
        var dg = wy(5.14, 5.86, 1.5, 2.36);
        s += FO(dg, n ? K.lit : K.glassDay, 1.1) + L(lineY([[5.5, 1.5], [5.5, 2.36]]), .9) + L(wy(5.14, 5.86, .5, 1.32), .9, INK, .45);
        var kn = P(5.86, y1, 1.3); s += circ(kn[0], kn[1], 1.1, K.gold, .7);
        if (n){ var dc = P(5.5, y1, 1.9); lights += T.glowAt(dc[0], dc[1], 9) + FO(dg, K.lit, 1.1); }
        /* the side: a freight door on its rail, the station's sign board over it (a tooth between two wheels), a window */
        s += FO(wx(3.98, 5.92, zp, 2.18), TRIM[1], 1.4) + FO(wx(4.1, 5.8, zp, 2.08), TRIM[0], 1.2);
        var pl = ""; for (var py = 4.38; py < 5.8; py += .28) pl += lineX([[py, zp + .05], [py, 2.03]]);
        s += L(pl, .7, INK, .3) + inked(lineX([[4.16, .42], [5.74, 2.0]]) + lineX([[4.16, 2.0], [5.74, .42]]), 1.2, K.woodLight) + inked(lineX([[3.85, 2.26], [6.3, 2.26]]), 1.1, "#5A5560");
        s += FO(wx(4.0, 5.9, 2.36, 2.74), "#FFF3D6", 1.2) + L(wx(4.08, 5.82, 2.42, 2.68), .8, TRIM[1]);
        var sg = P(x1, 4.95, 2.55); s += T.tinyTooth(sg[0], sg[1] + .4, .5, "#FFFFFF");
        [4.42, 5.48].forEach(function(yy){ s += FO(D(ringX(x1, yy, 2.55, .11, 12)), TRIM[1], .8); });
        s += FO(wx(6.5, 7.7, 1.26, 2.58), TRIM[1], 1.3);
        w = T.win("x", x1, 6.62, 7.58, 1.36, 2.48, { night: n }); s += w.s; lights += w.lights;
        s += inked(D([[x1, y1, 0], [x1, y1, zw]], true), 1.8, TRIM[0]);
        /* the platform along the front and the side: its boards, a yellow edge, a step at the door */
        var wood = sn ? ["#EEF3F8", "#C9B49A", "#A08C72"] : [K.woodLight, K.wood, K.woodShade];
        s += FO(D(onY(9.0, rectUV(2.2, 9.4, 0, zp))), wood[1], 1.3) + FO(D(onX(9.4, rectUV(3.3, 9.0, 0, zp))), wood[2], 1.3);
        s += FO(D([[2.2, y1, zp], [2.2, 9.0, zp], [9.4, 9.0, zp], [9.4, 3.3, zp], [x1, 3.3, zp], [x1, y1, zp]]), wood[0], 1.4);
        var bd = "", dd;
        for (dd = 2.55; dd < 9.3; dd += .42) bd += D([[dd, y1, zp], [dd, 9.0, zp]], true);
        for (dd = 3.65; dd < y1; dd += .42) bd += D([[x1, dd, zp], [9.4, dd, zp]], true);
        s += L(bd, .7, INK, .3) + L(D([[2.2, 8.9, zp], [9.3, 8.9, zp], [9.3, 3.3, zp]], true), 1.3, sn ? "#C9D9E6" : "#F2C94C");
        s += box(4.85, 9.0, 0, 1.3, .36, .16, { top: wood[0], left: wood[1], right: wood[2] }, { sw: 1.3, si: .9 });
        /* the ticket office's bay window, right of the door (clear of the toothbrush in front of it) */
        var bay = [[6.75, y1], [7.25, 8.58], [7.95, 8.58], [8.45, y1]], bz = 2.52;
        var bq = function(a, b, z0, z1){ return D([[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]]); };
        for (i = 0; i < 3; i++){
          var a = bay[i], b = bay[i + 1], sh = i === 2, g0 = lerp2(a, b, .15), g1 = lerp2(a, b, .85), gm = lerp2(a, b, .5), gl = bq(g0, g1, 1.34, 2.34);
          var bars = D([[gm[0], gm[1], 1.34], [gm[0], gm[1], 2.34]], true) + D([[g0[0], g0[1], 1.84], [g1[0], g1[1], 1.84]], true);
          s += FO(bq(a, b, zp, bz), sh ? mid : sd.c, 1.3) + F(bq(a, b, zp, 1.05), sh ? lowS : low) + FO(bq(a, b, .98, 1.12), sh ? TRIM[0] : TRIM[2], .9);
          s += FO(bq(lerp2(a, b, .07), lerp2(a, b, .93), 1.26, 2.42), sh ? TRIM[1] : TRIM[0], 1) + FO(gl, n ? K.lit : sh ? K.glass : K.glassDay, 1) + L(bars, .9);
          if (!n && !sh) s += T.HI(D([lerp3([g0[0], g0[1], 2.2], [g1[0], g1[1], 2.2], .1), lerp3([g0[0], g0[1], 1.9], [g1[0], g1[1], 1.9], .3)], true), 1.2);
          if (n) lights += FO(gl, K.lit, 1) + L(bars, .9);
        }
        if (n){ var bc = P(7.6, 8.58, 1.8); lights = T.glowAt(bc[0], bc[1], 13) + lights; }
        var cap = [[6.66, y1], [7.22, 8.66], [7.98, 8.66], [8.54, y1]];
        for (i = 0; i < 3; i++) s += FO(bq(cap[i], cap[i + 1], bz, bz + .14), i === 2 ? TRIM[1] : TRIM[0], 1.1);
        s += FO(D(cap.map(function(q){ return [q[0], q[1], bz + .14]; })), sn ? "#FFFFFF" : TRIM[2], 1.1);
        /* the brackets under the eaves */
        [2.62, 4.5, 6.45, 8.5].forEach(function(xx){ s += bracket("y", xx, y1, ey1, 2.45, ze); });
        [3.82, 6.22, 7.98].forEach(function(yy){ s += bracket("x", yy, x1, ex1, 2.45, ze); });
        /* a baggage cart on the side platform: a trunk and a suitcase */
        s += FO(D(ringX(9.36, 6.86, .46, .15, 12)), "#3B3A46", 1) + FO(D(ringX(9.36, 7.62, .46, .15, 12)), "#3B3A46", 1);
        s += inked(D([[9.08, 6.62, .66], [9.08, 6.2, 1.3]], true), 1.1, K.wood);
        s += box(8.8, 6.62, .58, .56, 1.2, .08, { top: K.woodLight, left: K.wood, right: K.woodShade }, { sw: 1.2, si: .7 });
        s += box(8.86, 6.68, .66, .44, .64, .44, { top: "#B98252", left: "#9C6A3E", right: "#7E5230" }, { sw: 1.3, si: .8 });
        s += L(D([[9.3, 6.86, .66], [9.3, 6.86, 1.1], [8.86, 6.86, 1.1]], true) + D([[9.3, 7.14, .66], [9.3, 7.14, 1.1], [8.86, 7.14, 1.1]], true), 1.1, K.gold);
        s += box(8.9, 7.4, .66, .38, .38, .3, { top: "#8FC0E6", left: "#6A9FCC", right: "#4D7FAE" }, { sw: 1.2, si: .7 });
        if (sn) s += ell.apply(null, P(9.08, 7.0, 1.12).concat([4, 1.4, "#FFFFFF", 0]));
        /* the platform lamp at the far end */
        var lb = P(9.05, 3.66, zp), lt = P(9.05, 3.66, 2.4), lx = lt[0], ly = lt[1], lg = "M" + f(lx - 2.6) + " " + f(ly) + " h5.2 l1 -6.2 h-7.2 z";
        s += inked(T.seg(lb, lt), 1.8, "#3E5B4E") + ell(lb[0], lb[1], 2.4, 1.2, "#3E5B4E", .9);
        s += FO(lg, n ? K.lit : "#FFF3C4", 1.1) + L("M" + f(lx) + " " + f(ly) + " v-6.2", .8, INK, .6) + FO("M" + f(lx - 4.4) + " " + f(ly - 6.2) + " h8.8 l-4.4 -3.2 z", "#3E5B4E", 1.1) + circ(lx, ly - 10.2, 1.1, "#3E5B4E", .8);
        if (n) lights += T.glowAt(lx, ly - 3, 13) + FO(lg, K.litHot, 1.1);
        /* the hipped roof: the far slopes show past the ridge, as a roof lower than 45 degrees does */
        s += FO(D([[ex0, ey0, ze], [ex1, ey0, ze], [rx1, ym, zr], [rx0, ym, zr]]), rf[1], 1.6) + FO(D([[ex0, ey0, ze], [rx0, ym, zr], [ex0, ey1, ze]]), rf[1], 1.6);
        /* the brick chimney for the waiting room's stove, on the far slope */
        s += box(5.5, 4.05, 4.1, .5, .5, 2.3, { top: "#8E4A3A", left: "#C4614A", right: "#A04E3C" });
        var bk = ""; [4.7, 5.1, 5.5, 5.9].forEach(function(zz, k){ bk += D([[5.5, 4.55, zz], [6.0, 4.55, zz]], true) + D([[5.75 + (k % 2 ? .12 : -.1), 4.55, zz], [5.75 + (k % 2 ? .12 : -.1), 4.55, zz + .4]], true) + D([[6.0, 4.05, zz], [6.0, 4.55, zz]], true); });
        s += L(bk, .8, "#7E3A2E", .8);
        s += box(5.42, 3.97, 6.4, .66, .66, .14, { top: sn ? "#FFFFFF" : "#59647A", left: "#8E98A3", right: "#6E7884" }, { sw: 1.4, si: .9 });
        var ct = P(5.75, 4.3, 6.54); s += T.smoke(ct[0], ct[1] - 5);
        /* the near slopes, coursed; the ridge and the hips capped; the fascia */
        var crs = "", tt, zz, aa;
        s += FO(D([[ex0, ey1, ze], [ex1, ey1, ze], [rx1, ym, zr], [rx0, ym, zr]]), rf[0], 1.6) + FO(D([[ex1, ey0, ze], [ex1, ey1, ze], [rx1, ym, zr]]), rf[2], 1.6);
        for (i = 1; i < 5; i++){ tt = i / 5; zz = ze + (zr - ze) * tt; aa = hf * tt; crs += D([[ex0 + aa, ey1 - aa, zz], [ex1 - aa, ey1 - aa, zz]], true) + D([[ex1 - aa, ey0 + aa, zz], [ex1 - aa, ey1 - aa, zz]], true); }
        s += L(crs, .8, INK, .3);
        if (!sn) s += T.HI(D([[ex0 + 1.0, ey1 - .2, ze + .16], [rx0 - .2, ym + .9, zr - .6]], true), 1.6);
        var rc = D([[ex0, ey1, ze], [rx0, ym, zr], [rx1, ym, zr], [ex1, ey1, ze]], true) + D([[rx1, ym, zr], [ex1, ey0, ze]], true);
        s += L(rc, 3.4) + L(rc, 1.5, sn ? "#FFFFFF" : TRIM[2]);
        s += FO(D([[ex0, ey1, ze], [ex1, ey1, ze], [ex1, ey1, ze - .18], [ex0, ey1, ze - .18]]), TRIM[0], 1.2) + FO(D([[ex1, ey0, ze], [ex1, ey1, ze], [ex1, ey1, ze - .18], [ex1, ey0, ze - .18]]), TRIM[1], 1.2);
        /* the front gable over the door: the station clock in it (ticks, no numerals), a gold tooth on its peak */
        /* a cross gable, a little steeper than 45 degrees so its far slope stays hidden: its near slope runs back from the
           gable to where its ridge meets the main roof, and the valley between them is a plain line (only ridges are capped) */
        var Y = ey1 + .02, gx0 = 4.0, gx1 = 7.0, zg = 5.2, gy = Y + .12, gt = zg + .14, ge = ze - .1;
        var gs = (gt - ge) / (gx1 + .15 - 5.5), vx = 5.5 + (gt - ze) / gs, gb = ey1 - (gt - ze) / sl;
        var gsl = [[5.5, gy, gt], [gx1 + .15, gy, ge], [vx, ey1, ze], [5.5, gb, gt]];
        s += F(D(gsl), rf[2]);
        var gc = "";
        [.3, .55, .8].forEach(function(t){ var xx = gx1 + .15 + (5.5 - gx1 - .15) * t, z2 = ge + (gt - ge) * t; gc += D([[xx, gy, z2], [xx, Math.min(gy, ey1 - (z2 - ze) / sl), z2]], true); });
        s += L(gc, .8, INK, .3) + O(D(gsl), 1.5);
        var gr = D([[5.5, gy, gt], [5.5, gb, gt]], true);
        s += L(gr, 3.4) + L(gr, 1.5, sn ? "#FFFFFF" : TRIM[2]);
        s += FO(D([[gx0, Y, ze], [gx1, Y, ze], [5.5, Y, zg]]), "#FFF1D0", 1.4);
        var cz = 4.16, ck = function(r){ return D(ringY(Y + .01, 5.5, cz, r, 24)); }, tk = "", hd;
        for (i = 0; i < 12; i++){ var th = i * Math.PI / 6, r0 = i % 3 ? .28 : .22; tk += D([[5.5 + Math.sin(th) * r0, Y + .01, cz + Math.cos(th) * r0], [5.5 + Math.sin(th) * .33, Y + .01, cz + Math.cos(th) * .33]], true); }
        hd = D([[5.5, Y + .01, cz], [5.5 + Math.sin(-Math.PI / 3) * .18, Y + .01, cz + Math.cos(-Math.PI / 3) * .18]], true) + D([[5.5, Y + .01, cz], [5.5 + Math.sin(Math.PI / 3) * .27, Y + .01, cz + Math.cos(Math.PI / 3) * .27]], true);
        var face = FO(ck(.38), n ? K.litHot : "#FFFDF6", 1) + L(tk, .8) + L(hd, 1.3), cc = P(5.5, Y, cz);
        s += FO(ck(.47), TRIM[1], 1.3) + face + circ(cc[0], cc[1], .9, INK);
        if (n) lights += T.glowAt(cc[0], cc[1], 9) + face + circ(cc[0], cc[1], .9, INK);
        s += FO(D([[gx0 - .15, gy, ge], [5.5, gy, gt], [gx1 + .15, gy, ge], [gx1 + .15, gy, ge - .24], [5.5, gy, gt - .26], [gx0 - .15, gy, ge - .24]]), TRIM[0], 1.3);
        if (sn) s += L(D([[gx0 - .1, gy, ge + .04], [5.5, gy, gt + .06], [gx1 + .1, gy, ge + .04]], true), 1.6, "#FFFFFF");
        var fi = P(5.5, gy, gt); s += inked("M" + f(fi[0]) + " " + f(fi[1]) + " v-5", 1.1, GOLD[1]) + T.tinyTooth(fi[0], fi[1] - 9.2, .62, K.gold);
        /* the ridge's ends: the flag on the left one, a gold finial on each */
        var r0p = P(rx0, ym, zr), r1p = P(rx1, ym, zr);
        s += inked("M" + f(r1p[0]) + " " + f(r1p[1]) + " v-5", 1.1, GOLD[1]) + circ(r1p[0], r1p[1] - 5.8, 1.5, K.gold, .9);
        if (u.flag) s += T.flagOn(rx0, ym, zr - .05, 2.2);
        else s += inked("M" + f(r0p[0]) + " " + f(r0p[1]) + " v-5", 1.1, GOLD[1]) + circ(r0p[0], r0p[1] - 5.8, 1.5, K.gold, .9);
        return { body: s, lights: lights };
      }
    }
  };

  /* ------------------------------------------------------------------ the scene: mountain railway -------------------- */
  /* the backdrop is drawn as if the land's edge stood near y 150 at the picture's sides (hillScene lifts it 22) */
  function mountain(cx, py, w, base, c){
    var lp = [cx - w * .13, py + 4.5], rp = [cx + w * .13, py + 4.5], lf = [cx - w, base], rt = [cx + w, base];
    var top = " Q" + f(cx) + " " + f(py - 2.4) + " " + f(rp[0]) + " " + f(rp[1]);
    var s = FO("M" + f(lf[0]) + " " + f(lf[1]) + " L" + f(lp[0]) + " " + f(lp[1]) + top + " L" + f(rt[0]) + " " + f(rt[1]) + " Z", c[0], 1.3);
    s += F("M" + f(cx + 1) + " " + f(py - .2) + " L" + f(rp[0]) + " " + f(rp[1]) + " L" + f(rt[0]) + " " + f(rt[1]) + " L" + f(cx + w * .3) + " " + f(base) + " Q" + f(cx + w * .14) + " " + f(py + (base - py) * .45) + " " + f(cx + 1) + " " + f(py - .2) + " Z", c[1], .9);
    var hl = lerp2(lp, lf, .34), hr = lerp2(rp, rt, .34), d = "M" + f(hl[0]) + " " + f(hl[1]) + " L" + f(lp[0]) + " " + f(lp[1]) + top + " L" + f(hr[0]) + " " + f(hr[1]), zig = [];
    for (var j = 1; j < 6; j++){ var q = lerp2(hr, hl, j / 6); zig.push([q[0], q[1] + (j % 2 ? 4 : -1)]); }
    d += zig.map(function(q){ return " L" + f(q[0]) + " " + f(q[1]); }).join("") + " Z";
    var shd = "M" + f(cx + 1) + " " + f(py - .2) + " L" + f(rp[0]) + " " + f(rp[1]) + " L" + f(hr[0]) + " " + f(hr[1]) + " L" + f(zig[0][0]) + " " + f(zig[0][1]) + " L" + f(zig[1][0]) + " " + f(zig[1][1]) + " Z";
    return s + FO(d, c[2], 1.1) + F(shd, c[3], .9);
  }
  /* a stone viaduct seen from the side: a deck on round arches, from x0 to x1, its rails at y top */
  function viaduct(o, x0, x1, top){
    var n = o.night, st = n ? ["#A7A1B8", "#8A8499", "#6B6680"] : ["#E2D4BC", "#C8B597", "#A99475"], s = "", holes = "", ticks = "", pier = "", course = "", cx;
    var r = 9, spring = top + 21, foot = 190;
    for (cx = x0 + 18; cx - r < x1; cx += 24){
      holes += " M" + f(cx - r) + " " + foot + " V" + f(spring) + " A" + r + " " + r + " 0 0 1 " + f(cx + r) + " " + f(spring) + " V" + foot + " Z";
      for (var a = 200; a <= 340; a += 35){ var t = a * Math.PI / 180; ticks += "M" + f(cx + Math.cos(t) * r) + " " + f(spring + Math.sin(t) * r) + " L" + f(cx + Math.cos(t) * (r + 3.2)) + " " + f(spring + Math.sin(t) * (r + 3.2)) + " "; }
      pier += "M" + f(cx + 24 - r - 2.6) + " " + f(spring - 2) + " h2.6 V" + foot + " h-2.6 Z";
      for (var zc = spring + 7; zc < foot; zc += 8) course += "M" + f(cx + r) + " " + f(zc) + " h" + (24 - 2 * r) + " ";
    }
    var body = "M" + x0 + " " + (top + 5) + " H" + x1 + " V" + foot + " H" + x0 + " Z" + holes;
    s += '<path d="' + body + '" fill="' + st[0] + '" fill-rule="evenodd"/>' + F(pier, st[1], .9) + L(ticks, .9, st[2]) + L(course, .7, st[2], .7);
    s += F("M" + x0 + " " + (top + 5) + " H" + x1 + " V" + (top + 7) + " H" + x0 + " Z", st[1], .8);
    s += '<path d="' + body + '" fill="none" stroke="' + INK + '" stroke-width="1.3"/>';
    s += FO("M" + x0 + " " + top + " H" + x1 + " V" + (top + 5) + " H" + x0 + " Z", st[0], 1.2) + L("M" + x0 + " " + (top + 2.4) + " H" + x1, .7, st[2]);
    s += L("M" + x0 + " " + f(top - .6) + " H" + x1, 1.2, "#5A5560");
    if (o.snow) s += F("M" + x0 + " " + f(top - 1.4) + " H" + x1 + " V" + f(top + .9) + " H" + x0 + " Z", "#FFFFFF");
    return s;
  }
  /* the little train on the viaduct, running left: an engine and its tender, two coaches. x: its nose; y: the rails */
  function train(x, y, o){
    var n = o.night, s = "", g = n ? "#2E5E4A" : "#3E8A62", ch = n ? "#25242E" : "#33323C", red = n ? "#8E3A34" : "#C9483B", mar = n ? "#6E3A44" : "#9E4A44", ws = n ? K.lit : "#D6F0FB", gold = n ? "#B99A4A" : GOLD[0];
    var R = function(a, b, c, d, fill, sw){ return (sw ? FO : F)("M" + f(x + a) + " " + f(y + b) + " H" + f(x + c) + " V" + f(y + d) + " H" + f(x + a) + " Z", fill, sw); };
    var wheel = function(a, r){ return circ(x + a, y - r + .2, r, red, .7) + circ(x + a, y - r + .2, .5, INK); };
    var lit = "";
    /* the engine */
    s += FO("M" + f(x) + " " + f(y) + " l4 -4.4 v4.4 z", red, .8) + R(3.5, -3.6, 26, -2.2, ch, .8);
    s += wheel(8, 2.1) + wheel(13.2, 2.1) + wheel(20.4, 1.7);
    s += FO("M" + f(x + 4) + " " + f(y - 3.6) + " V" + f(y - 9.4) + " Q" + f(x + 4) + " " + f(y - 10.8) + " " + f(x + 5.4) + " " + f(y - 10.8) + " H" + f(x + 17.5) + " V" + f(y - 3.6) + " Z", g, .9);
    s += R(4.2, -10.6, 6.8, -3.8, ch) + L("M" + f(x + 10) + " " + f(y - 10.6) + " v6.8 M" + f(x + 14) + " " + f(y - 10.6) + " v6.8", .9, gold);
    s += FO("M" + f(x + 5.2) + " " + f(y - 10.8) + " V" + f(y - 16) + " H" + f(x + 4.4) + " V" + f(y - 17.4) + " H" + f(x + 8.6) + " V" + f(y - 16) + " H" + f(x + 7.8) + " V" + f(y - 10.8) + " Z", ch, .8);
    s += FO("M" + f(x + 11) + " " + f(y - 10.8) + " Q" + f(x + 11) + " " + f(y - 13.2) + " " + f(x + 12.8) + " " + f(y - 13.2) + " Q" + f(x + 14.6) + " " + f(y - 13.2) + " " + f(x + 14.6) + " " + f(y - 10.8) + " Z", gold, .7);
    s += R(17.5, -15, 24.6, -3.6, g, .9) + FO("M" + f(x + 16.6) + " " + f(y - 15) + " H" + f(x + 25.4) + " V" + f(y - 16.4) + " Q" + f(x + 21) + " " + f(y - 18) + " " + f(x + 16.6) + " " + f(y - 16.4) + " Z", ch, .8);
    s += R(19, -13.4, 22.8, -9.6, ws, .7);
    s += circ(x + 5.4, y - 12, 1.3, n ? K.litHot : "#FFF3C4", .6);
    /* the tender */
    s += R(26, -9.6, 34, -2.2, g, .9) + F("M" + f(x + 26.6) + " " + f(y - 9.6) + " q1.4 -2.4 3.4 -1.4 q2 -1.6 3.4 .2 z", ch) + wheel(28.4, 1.6) + wheel(32, 1.6);
    /* two coaches */
    for (var k = 0; k < 2; k++){
      var c0 = 36 + k * 22;
      s += L("M" + f(x + c0 - 2) + " " + f(y - 4.4) + " h2", 1.2, ch);
      s += R(c0, -12, c0 + 20, -2.6, mar, .9) + FO("M" + f(x + c0 - .6) + " " + f(y - 12) + " Q" + f(x + c0 + 10) + " " + f(y - 15.4) + " " + f(x + c0 + 20.6) + " " + f(y - 12) + " Z", ch, .8);
      s += L("M" + f(x + c0 + .6) + " " + f(y - 5.2) + " h18.8", .8, gold);
      for (var j = 0; j < 4; j++){ var wn = R(c0 + 2 + j * 4.4, -10.2, c0 + 4.8 + j * 4.4, -6.6, ws, .6); s += wn; if (n) lit += wn; }
      s += wheel(c0 + 4, 1.6) + wheel(c0 + 16, 1.6);
    }
    if (n){
      s += F("M" + f(x + 4.4) + " " + f(y - 12) + " L" + f(x - 24) + " " + f(y - 18) + " L" + f(x - 24) + " " + f(y - 6) + " Z", "#FFF3C4", .22) + circ(x + 5.4, y - 12, 4, "#FFE08A", 0).replace("/>", ' opacity=".4"/>');
      for (var c2 = 0; c2 < 2; c2++) s += F("M" + f(x + 37 + c2 * 22) + " " + f(y - 11.4) + " H" + f(x + 55 + c2 * 22) + " V" + f(y - 5.4) + " H" + f(x + 37 + c2 * 22) + " Z", K.glow, .22);
      s += lit;
    }
    /* the steam, drifting back over the coaches */
    var puff = n ? ["#B9B4CF", "#9C96B6"] : o.snow ? ["#FFFFFF", "#E3ECF4"] : ["#FFFFFF", "#E6E6EE"], pf = [[x + 7, y - 21, 3.4, 5], [x + 11.4, y - 27, 4.4, 7], [x + 18.6, y - 31.6, 5.4, 9], [x + 28.6, y - 34.4, 6.2, 11]];
    s += G("tp-cloud", sil(pf.map(function(q){ return [T.lumps(q[0], q[1], q[2], q[3], 8), puff[0]]; }), INK, .6) +
      pf.map(function(q){ return F(T.lumps(q[0] + q[2] * .2, q[1] + q[2] * .28, q[2] * .62, q[3] + 2, 7, .7), puff[1], .8); }).join(""), ' opacity=".96"');
    return s;
  }
  /* the stretch of track across the foot of the hill, outside the yard: along x = 18 */
  function footTrack(o){
    var n = o.night, sn = o.snow, s = "", ya = .2, yb = 17.8, y, R = T.rng(57), dots = "";
    var bal = sn ? ["#E6EEF6", "#C9D9E6"] : n ? ["#6E7882", "#58606A"] : ["#CFC6B6", "#AFA591"], tie = n ? "#6E5A44" : sn ? "#9C8466" : "#8A6A4A";
    s += F(D([[16.95, ya, 0], [19.05, ya, 0], [19.05, yb, 0], [16.95, yb, 0]]), bal[0]) + L(D([[16.95, ya, 0], [16.95, yb, 0]], true) + D([[19.05, ya, 0], [19.05, yb, 0]], true), 1.1, bal[1]);
    for (var i = 0; i < 70; i++){ var q = P(17 + R() * 2, ya + R() * (yb - ya), 0); dots += "M" + f(q[0] - .6) + " " + f(q[1]) + " h1.2 "; }
    s += L(dots, 1, bal[1]);
    for (y = ya + .3; y < yb; y += .55) s += FO(D([[17.15, y - .1, .02], [18.85, y - .1, .02], [18.85, y + .1, .02], [17.15, y + .1, .02]]), tie, .8);
    [17.55, 18.45].forEach(function(x){ var d = D([[x, ya, .08], [x, yb, .08]], true); s += L(d, 2.6) + L(d, 1.1, n ? "#B9C2CC" : "#E3E8EC"); });
    if (sn) for (y = ya + .6; y < yb; y += 1.65) s += ell.apply(null, P(18, y, .1).concat([5, 1.6, "#FFFFFF", 0]));
    return s;
  }
  /* a semaphore signal: a post with a ladder, its arm raised (the line is clear) */
  function semaphore(x, y, o){
    var n = o.night, s = ell(x, y + .6, 7, 2.2, "#000", 0, .12), a = y - 31;
    s += FO("M" + f(x - 3.4) + " " + f(y + .6) + " h6.8 v-2.8 h-6.8 z", n ? "#7E8790" : "#B9BFC7", 1);
    s += L("M" + f(x + 2.6) + " " + f(y - 2) + " V" + f(y - 26) + " M" + f(x + 4.6) + " " + f(y - 2) + " V" + f(y - 26), .8, INK, .8) + L("M" + f(x + 2.6) + " " + f(y - 6) + " h2 M" + f(x + 2.6) + " " + f(y - 10) + " h2 M" + f(x + 2.6) + " " + f(y - 14) + " h2 M" + f(x + 2.6) + " " + f(y - 18) + " h2 M" + f(x + 2.6) + " " + f(y - 22) + " h2", .8, INK, .8);
    s += inked("M" + f(x) + " " + f(y - 2) + " V" + f(y - 36), 1.8, n ? "#C9CED6" : "#EEF2F6");
    s += '<g transform="rotate(32 ' + f(x) + " " + f(a) + ')">' + FO("M" + f(x - 1) + " " + f(a - 1.6) + " h-15 v3.2 h15 z", K.red, 1) + F("M" + f(x - 12.4) + " " + f(a - 1.6) + " h2.4 v3.2 h-2.4 z", "#FFFFFF") +
      FO("M" + f(x + 1) + " " + f(a - 2.4) + " h4.6 v4.8 h-4.6 z", "#3B3442", .9) + circ(x + 2.4, a - .6, 1, "#5FD08A", .5) + circ(x + 4.2, a + .8, 1, "#E5484D", .5) + "</g>";
    s += circ(x, a, 1.2, "#59647A", .8) + FO("M" + f(x - 2.4) + " " + f(y - 36) + " h4.8 v3.6 h-4.8 z", "#3B3442", .9) + circ(x - 2.4, y - 34.2, 1.1, n ? K.lit : "#FFF3C4", .6) + circ(x, y - 37.4, 1.2, "#3B3442", .8);
    return s;
  }
  function lupine(x, y, c, k){
    var s = L("M" + f(x) + " " + f(y) + " v" + f(-8 * k), 1.1, "#4F8F3E");
    for (var j = 0; j < 4; j++) s += ell(x, y - 3.6 * k - j * 1.5 * k, (1.6 - j * .25) * k, 1.1 * k, c, .5);
    return s + F("M" + f(x) + " " + f(y - 1.6) + " q-3 -1 -3.4 -3.4 q2.4 .4 3.4 3.4 z M" + f(x) + " " + f(y - 1.6) + " q3 -1 3.4 -3.4 q-2.4 .4 -3.4 3.4 z", "#5E9E4C");
  }
  var scenes = {
    "mountain-railway": T.hillScene({
      note: "Snowy peaks behind a pine ridge, a stone viaduct across the valley with a little train puffing over it; at night its windows glow",
      path: "boards", treeKind: "pine", lamp: "lantern", grade: ["#FFE9C0", .05],
      ground: function(o){ return o.snow ? ["#F7FBFF", "#E8F0F8", "#D6E4F1", "#BCD2E6"] : o.night ? ["#4F8A62", "#457E57", "#3B714D", "#2E5C3E"] : ["#A6D684", "#96CB74", "#82BC64", "#62A04E"]; },
      sky: function(o){
        if (o.night) return T.bands(["#1A2152", "#212B62", "#2A3670", "#34417D", "#3F4C88", "#4A5792"], 0, 150) + T.moon(80, 40) + T.starField(41, 26, 100);
        return T.bands(["#9ED3F2", "#AEDAF2", "#BFE2F2", "#CFE9F1", "#DEEFEE", "#ECF4E8"], 0, 150) + T.sun(74, 36) + T.cloud(176, 20, .7) + T.cloud(338, 34, .6);
      },
      far: function(o){
        var n = o.night, sn = o.snow, s = "";
        var mt = sn ? ["#E9F0F7", "#D2DEEA", "#FFFFFF", "#E1EAF3"] : n ? ["#3F4778", "#343C68", "#CDD5EC", "#AAB4D8"] : ["#AFC1DA", "#93A8C6", "#FFFFFF", "#DDE6F1"];
        [[236, 66, 64], [160, 50, 72], [354, 82, 58], [102, 78, 58], [40, 94, 48], [300, 92, 52]].forEach(function(m){ s += mountain(m[0], m[1], m[2], 156, mt); });
        var rg = sn ? ["#EEF5FB", "#DCEAF6"] : n ? ["#2E5A4C", "#27503F"] : ["#93C48C", "#7DB47A"];
        var pc = sn ? ["#F7FBFF", "#DCEAF6"] : n ? ["#22453B", "#1A3830"] : ["#4F9068", "#3D7A56"];
        /* the pine ridge on the left, rising to the viaduct's end */
        var rl = "M0 116 Q46 98 98 104 Q152 92 204 96 Q232 90 252 88";
        s += F(rl + " L260 96 Q264 130 266 190 H0 Z", rg[0]) + L(rl + " L260 96", 1.3, INK, .45);
        [[58, 104, 18], [70, 102, 20], [84, 104, 16], [136, 96, 18], [148, 94, 22], [212, 94, 16], [226, 91, 20]].forEach(function(q){ s += T.pine(q[0], q[1], q[2], pc, sn); });
        /* the viaduct and the train on it */
        s += viaduct(o, 250, 410, 90) + train(262, 90, o);
        s += T.pine(244, 92, 18, pc, sn) + T.pine(254, 96, 13, pc, sn);
        /* the valley's far side, under the viaduct's right end */
        s += F("M262 190 Q300 150 340 136 Q372 128 410 132 V300 H262 Z", rg[1]) + L("M300 150 Q320 140 340 136 Q372 128 410 132", 1.2, INK, .4);
        [[338, 138, 16], [352, 134, 20], [368, 132, 14]].forEach(function(q){ s += T.pine(q[0], q[1], q[2], pc, sn); });
        return s;
      },
      landExtra: function(o){ return footTrack(o); },
      flat: function(o, on){
        var ok = function(sx, sy, x, y){ return on(sx, sy, x, y) && !(x > 16.2 && x < 19.8); };
        if (o.snow) return T.scatter(171, 10, ok, function(sx, sy){ return ell(sx, sy, 3, 1.2, "#DCEAF6", 0); }).join("");
        var g = o.night ? "#3B714D" : "#5E9E4C", lp = o.night ? ["#7A78B8", "#9C8AB8", "#B98AB0"] : ["#8C7BE6", "#B58AE6", "#E68ABF"];
        return T.scatter(171, 26, ok, function(sx, sy){ return T.tuft(sx, sy, g, .8); }).join("") +
          T.scatter(172, 12, ok, function(sx, sy, i){ return lupine(sx, sy, lp[i % 3], .9); }).join("") +
          T.scatter(174, 10, ok, function(sx, sy, i){ return ell(sx, sy, 2.2, 1.4, o.night ? "#8E98A3" : ["#D6CCBC", "#C4B8A6"][i % 2], .7); }).join("");
      },
      props: function(o, on){
        var ok = function(sx, sy, x, y){ return on(sx, sy, x, y) && !(x > 16.0 && x < 20.0); }, made = false;
        var pc = o.night ? ["#2F5A4A", "#244A3D"] : ["#4A9164", "#357A50"], lp = o.night ? ["#7A78B8", "#9C8AB8"] : ["#8C7BE6", "#E68ABF"];
        return T.scatter(173, 9, ok, function(sx, sy, i, R, x, y){
          var s, k = i % 4;
          if (k === 0) s = ell(sx, sy + 1, 9, 2.6, "#000", 0, .12) + T.pine(sx, sy + 1, 32 + R() * 10, pc, o.snow);
          else if (k === 1) s = ell(sx, sy + 1, 14, 3, "#000", 0, .12) + T.pine(sx - 5, sy, 26, pc, o.snow) + T.pine(sx + 6, sy + 2, 20, pc, o.snow);
          else if (k === 2) s = FO(T.lumps(sx, sy - 5, 8, 70 + i, 7, .7), o.night ? "#8E98A3" : o.snow ? "#EEF2F6" : "#C9C1B4", 1.4) + F(T.lumps(sx + 2.4, sy - 3.6, 5.4, 74 + i, 6, .7), o.night ? "#6E7882" : o.snow ? "#D3DFEB" : "#A39A8C", .8) + FO(T.lumps(sx + 9, sy - 2, 4, 80 + i, 6, .7), o.night ? "#7E8790" : "#BDB4A6", 1.1);
          else if (!made){ made = true; s = semaphore(sx, sy, o); }
          else s = o.snow ? T.pine(sx, sy + 1, 22, pc, true) : lupine(sx - 3, sy, lp[0], 1.2) + lupine(sx + 1, sy + 1, lp[1], 1.4) + lupine(sx + 5, sy, lp[0], 1.1) + T.tuft(sx, sy + 1, o.night ? "#3B714D" : "#5E9E4C", 1.1);
          return { x: x, y: y, s: s };
        });
      }
    })
  };

  /* ------------------------------------------------------------------ the yard -------------------------------------- */
  /* a short piece of track along x: the ballast, the ties, the two rails (at y = yc - g / 2 and yc + g / 2) */
  function trackX(x0, x1, yc, g, o){
    var n = o.night, sn = o.snow, s = "", ya = yc - g / 2 - .32, yb = yc + g / 2 + .32, x, R = T.rng(Math.round(yc * 70) + 11), dots = "";
    var bal = sn ? ["#EEF3F8", "#C9D9E6"] : n ? ["#A39C92", "#857E74"] : ["#D3CABB", "#B2A795"], tie = n ? ["#8A6E52", "#6E563E"] : ["#9C7650", "#7A5A3A"];
    s += FO(D([[x0, ya - .18, 0], [x1, ya - .18, 0], [x1, yb + .18, 0], [x0, yb + .18, 0]]), bal[0], 1);
    for (var i = 0; i < 26; i++){ var q = P(x0 + R() * (x1 - x0), ya - .1 + R() * (yb - ya + .2), 0); dots += "M" + f(q[0] - .6) + " " + f(q[1]) + " h1.2 "; }
    s += L(dots, 1, bal[1]);
    for (x = x0 + .22; x < x1 - .1; x += .42) s += F(D([[x - .1, yb, 0], [x + .1, yb, 0], [x + .1, yb, .06], [x - .1, yb, .06]]), tie[1]) + FO(D([[x - .1, ya, .06], [x + .1, ya, .06], [x + .1, yb, .06], [x - .1, yb, .06]]), tie[0], .8);
    [yc - g / 2, yc + g / 2].forEach(function(y){ var d = D([[x0, y, .13], [x1, y, .13]], true); s += L(d, 2.8) + L(d, 1.2, n ? "#B9C2CC" : "#E3E8EC"); });
    if (sn) s += ell.apply(null, P((x0 + x1) / 2 - .6, ya + .1, .1).concat([7, 1.8, "#FFFFFF", 0])) + ell.apply(null, P((x0 + x1) / 2 + .9, yb - .05, .1).concat([6, 1.6, "#FFFFFF", 0]));
    return s;
  }
  /* a wheel standing in a plane y = Y: its tire, its face, spokes that turn while the egg plays (T.spinner), its hub */
  function wheelY(x, Y, zc, r, c, nsp){
    var s = FO(D(ringY(Y, x, zc, r, 20)), c[0], 1.2) + FO(D(ringY(Y, x, zc, r * .74, 16)), c[1], .8), sp = "";
    for (var i = 0; i < nsp; i++){ var a = i * 2 * Math.PI / nsp; sp += "M" + f2(Math.cos(a) * r * .16) + " " + f2(Math.sin(a) * r * .16) + " L" + f2(Math.cos(a) * r * .7) + " " + f2(Math.sin(a) * r * .7) + " "; }
    s += T.spinner([x, Y, zc], [1, 0, 0], [0, 0, 1], L(sp, 1, c[2]));
    var h = P(x, Y, zc);
    return s + circ(h[0], h[1], Math.max(.9, r * 3.4), c[3], .7);
  }
  /* a cylinder lying along x (a boiler, a smokebox), from x0 to x1 round the axis (yc, zc): its body, a shade along its
     underside and a glint along its top, then its front end */
  function xCyl(x0, x1, yc, zc, r, c, sw){
    var back = ringX(x0, yc, zc, r, 24), front = ringX(x1, yc, zc, r, 24), s;
    s = FO(T.D2(hull(back.concat(front).map(function(q){ return P(q[0], q[1], q[2]); }))), c[0], sw || 1.5);
    s += F(D(ringX(x0, yc, zc, r, 6, -45, 8).concat(ringX(x1, yc, zc, r, 6, 8, -45))), c[1], .9);
    s += L(D([[x0 + .08, yc + r * .26, zc + r * .96], [x1 - .08, yc + r * .26, zc + r * .96]], true), 1.4, "#FFFFFF", .45);
    return s + FO(D(front), c[2], 1.2);
  }
  /* a brass band round a lying cylinder, the half you can see */
  function band(x, yc, zc, r){ var d = D(ringX(x, yc, zc, r + .01, 12, -45, 135), true); return L(d, 2.8) + L(d, 1.3, GOLD[0]); }
  var STEEL = { top: "#EEF2F6", left: "#D9DFE5", right: "#A9B3BE" }, CONC = { top: "#E8E5DE", left: "#CFCBC2", right: "#ADA89E" };
  var GRN = { top: "#62BC8C", left: "#45A274", right: "#2F7D57" }, CHR = { top: "#55535F", left: "#3E3D49", right: "#2D2C36" }, RED = { top: "#F06A5E", left: "#D9483B", right: "#B5382E" };
  var WHEEL = ["#2D2C36", "#D9483B", "#7E2620", "#F2C94C"];
  /* the crossing's lamp: a black backplate, a red lens (lit while the egg plays), a hood over it */
  function xLamp(ux, Y, z, lit){
    var c = P(ux, Y + .02, z);
    return FO(D(ringY(Y, ux, z, .32, 18)), "#2B2732", 1.2) + FO(D(ringY(Y + .02, ux, z, .19, 14)), lit ? "#FF5A4E" : "#C2403E", .9) + (lit ? "" : circ(c[0] - .9, c[1] - 1.1, .7, "#FFFFFF")) + L(D(ringY(Y + .06, ux, z, .25, 8, 18, 162), true), 2.4, "#2B2732");
  }
  /* the crossbuck: two white boards crossed, on a plane y = Y */
  function crossbuck(xc, Y, zc){
    var s = "";
    [-34, 34].forEach(function(dg){
      var a = dg * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a), Lh = 1.0, W = .14;
      var q = function(l, w){ return [xc + c * l - sn * w, zc + sn * l + c * w]; };
      s += FO(D(onY(Y, [q(-Lh, -W), q(Lh, -W), q(Lh, W), q(-Lh, W)])), "#FFFFFF", 1.2) + L(D(onY(Y + .01, [q(-Lh + .07, -W + .045), q(Lh - .07, -W + .045), q(Lh - .07, W - .045), q(-Lh + .07, W - .045)])), .6, "#2B2230", .55);
    });
    var c0 = P(xc, Y, zc);
    return s + circ(c0[0], c0[1], 1.1, "#8E98A3", .7);
  }
  function bellAt(){ var b = P(1.7, 2.0, 3.9); return b; }
  /* the handcar's handle: a see-saw beam with a bar at each end, rocking on the A-frame's top while the egg plays */
  function pumpBeam(){
    /* at rest it leans, the far end up, as a handcar's handle does */
    var t = .3, z0 = 1.7 + t, z1 = 1.7 - t, pv = P(1.8, 1.8, 1.7), e0 = P(.8, 1.8, z0), e1 = P(2.8, 1.8, z1);
    var bar = function(x, z){ return D([[x, 1.22, z], [x, 2.38, z]], true); };
    var grip = function(x, z){ return D([[x, 1.22, z], [x, 1.42, z]], true) + D([[x, 2.18, z], [x, 2.38, z]], true); };
    var s = inked(T.seg(e0, e1), 2.8, K.wood) + L(T.seg(lerp2(e0, e1, .06), lerp2(e0, e1, .94)), .9, K.woodLight) + inked(bar(.8, z0) + bar(2.8, z1), 1.8, K.woodLight) + L(grip(.8, z0) + grip(2.8, z1), 2.4, "#3B3442") + circ(pv[0], pv[1], 1.8, "#8E98A3", .9);
    return '<g class="tp-pump" style="transform-box:fill-box;transform-origin:50% 50%">' + s + "</g>";
  }
  var yard = {
    "crossing-signal": {
      note: "A crossing signal by a stretch of track: the white X of the crossbuck, two red lamps under it, a bell on top and its relay case", spot: [3.3, 3.4],
      egg: { n: "The crossing signal", does: "its lamps flash in turn and the bell rings", say: "Ding, ding, ding! Stop, look and listen. Then brush." }, anim: "tp-pop 2.8s",
      move: { ".tp-bell": "tp-wiggle .32s ease-in-out 7" },
      draw: function(o){
        var n = o.night, sn = o.snow, s = ell.apply(null, P(1.85, 1.95, 0).concat([26, 10, "#1B2A3A", 0, .1]));
        s += trackX(.05, 3.55, .82, .66, o);
        /* the mast on its footing */
        s += box(1.42, 1.72, 0, .56, .56, .2, CONC, { sw: 1.3, si: .8 });
        var mb = P(1.7, 2.0, .2), mt = P(1.7, 2.0, 3.9);
        s += inked(T.seg(mb, mt), 2.2, n ? "#C9CED6" : "#E3E8EC") + L("M" + f(mb[0] + .7) + " " + f(mb[1] - 2) + " V" + f(mt[1] + 2), .8, "#A9B3BE");
        /* the relay case on its pad, off to the side */
        s += box(2.62, 1.86, 0, .62, .5, .12, CONC, { sw: 1.2, si: .7 }) + box(2.68, 1.91, .12, .5, .4, .8, STEEL, { sw: 1.4, si: .9 });
        s += L(D(onY(2.31, rectUV(2.78, 3.08, .22, .82))), .9, INK, .6);
        var hk = P(3.04, 2.31, .5); s += circ(hk[0], hk[1], .8, "#59647A", .5);
        s += box(2.64, 1.87, .92, .58, .48, .08, { top: sn ? "#FFFFFF" : "#8E98A3", left: "#C9D2DA", right: "#8E98A3" }, { sw: 1.1, si: .7 });
        /* the lamps on their crossarm */
        s += inked(D([[.98, 2.1, 2.12], [2.42, 2.1, 2.12]], true), 1.6, "#3B3442") + xLamp(1.1, 2.14, 2.12, false) + xLamp(2.3, 2.14, 2.12, false);
        /* the crossbuck */
        s += crossbuck(1.7, 2.18, 3.25);
        if (sn) s += L(D([[.92, 2.19, 3.82], [1.26, 2.19, 3.6]], true) + D([[2.14, 2.19, 3.6], [2.48, 2.19, 3.82]], true), 1.4, "#DCEAF6");
        /* the bell on top: it swings while it rings */
        var b = bellAt(), bx = b[0], by = b[1];
        var bell = inked("M" + f(bx) + " " + f(by) + " v-2.6", 1.3, "#59647A") + FO("M" + f(bx - 5.2) + " " + f(by - 2.6) + " Q" + f(bx - 5) + " " + f(by - 9.6) + " " + f(bx) + " " + f(by - 9.8) + " Q" + f(bx + 5) + " " + f(by - 9.6) + " " + f(bx + 5.2) + " " + f(by - 2.6) + " Z", GOLD[0], 1.3) +
          ell(bx, by - 2.6, 5.2, 1.4, GOLD[1], 1.1) + T.HI("M" + f(bx - 3.2) + " " + f(by - 4) + " Q" + f(bx - 3) + " " + f(by - 7.6) + " " + f(bx - .6) + " " + f(by - 8.4), 1.2) + circ(bx, by - 10.6, 1.2, GOLD[1], .8) + (sn ? ell(bx, by - 9.4, 3.4, 1.2, "#FFFFFF", 0) : "");
        s += '<g class="tp-bell" style="transform-origin:' + f(bx) + "px " + f(by) + 'px">' + bell + "</g>";
        return s;
      },
      bits: function(){
        var s = "";
        [[1.1, "0s"], [2.3, "-.45s"]].forEach(function(q){
          var c = P(q[0], 2.16, 2.12);
          s += '<g class="tp-twinkle" style="animation-duration:.9s;animation-timing-function:steps(1,end);animation-delay:' + q[1] + '">' + circ(c[0], c[1], 8, "#FF5A4E", 0).replace("/>", ' opacity=".32"/>') + xLamp(q[0], 2.14, 2.12, true) + circ(c[0] - .8, c[1] - 1, .8, "#FFFFFF") + "</g>";
        });
        var b = bellAt(), x = b[0], y = b[1] - 6;
        s += '<g class="tp-twinkle" style="animation-duration:.45s">' + L("M" + f(x - 8) + " " + f(y - 3) + " q-2.4 3 0 6 M" + f(x - 11) + " " + f(y - 5) + " q-3.4 5 0 10 M" + f(x + 8) + " " + f(y - 3) + " q2.4 3 0 6 M" + f(x + 11) + " " + f(y - 5) + " q3.4 5 0 10", 1.3) + "</g>";
        return s;
      }
    },
    "handcar": {
      note: "A pump handcar on a short piece of track: a wooden deck on four little wheels, an A-frame and a see-saw handle with a bar at each end", spot: [3.35, 3.4],
      egg: { n: "The handcar", does: "the handle pumps up and down and the wheels turn", say: "Pump, pump! Nice and steady. Gentle strokes, like brushing." }, anim: "tp-pop 2.8s",
      move: { ".tp-pump": "tp-aim .7s ease-in-out 4", ".tp-spin": "tp-spin .7s linear 4" },
      draw: function(o){
        var n = o.night, sn = o.snow, s = ell.apply(null, P(1.8, 1.85, 0).concat([28, 10, "#1B2A3A", 0, .1]));
        s += trackX(.05, 3.55, 1.8, .8, o);
        /* the wheel stop at the track's far end */
        s += box(.12, 1.22, .13, .2, 1.16, .24, RED, { sw: 1.2, si: .8 }) + F(D(onX(.32, rectUV(1.62, 1.98, .13, .37))), "#FFFFFF");
        [[1.05, 1.4], [2.55, 1.4], [1.05, 2.2], [2.55, 2.2]].forEach(function(q){ s += wheelY(q[0], q[1], .38, .25, WHEEL, 6); });
        /* the deck */
        s += box(.7, 1.15, .58, 2.2, 1.3, .13, { top: sn ? "#F4F8FC" : K.woodLight, left: K.wood, right: K.woodShade });
        var pk = ""; for (var x = .975; x < 2.85; x += .275) pk += D([[x, 1.15, .71], [x, 2.45, .71]], true);
        s += L(pk, .7, INK, .35);
        /* the A-frame the handle rocks on: two legs and a brace, with an iron cap at the top */
        var fr = D([[1.28, 1.8, .71], [1.8, 1.8, 1.62], [2.32, 1.8, .71]], true);
        s += L(fr, 4.8) + L(fr, 2.6, K.woodShade) + L(fr, 1, K.woodLight, .7) + inked(D([[1.52, 1.8, 1.12], [2.08, 1.8, 1.12]], true), 1.4, K.wood);
        s += box(1.68, 1.7, .71, .24, .2, .1, { top: "#8E98A3", left: "#6E7884", right: "#59647A" }, { sw: 1.1, si: .7 }) + box(1.7, 1.72, 1.56, .2, .16, .1, { top: "#8E98A3", left: "#6E7884", right: "#59647A" }, { sw: 1.1, si: .7 });
        s += pumpBeam();
        /* a red lantern on a short post at the front corner */
        var lb = P(2.8, 2.36, .71), lq = P(2.8, 2.36, 1.02), lx = lq[0], ly = lq[1];
        s += inked(T.seg(lb, lq), 1, "#3B3442") + FO("M" + f(lx - 1.7) + " " + f(ly) + " h3.4 v-3.8 h-3.4 z", n ? K.lit : "#FFD9A8", .9) + L("M" + f(lx - 2.1) + " " + f(ly - 3.8) + " h4.2 M" + f(lx - 2.1) + " " + f(ly) + " h4.2", 1.5, K.red) + L("M" + f(lx - 1.3) + " " + f(ly - 3.8) + " q1.3 -2.2 2.6 0", .8);
        if (sn) s += ell.apply(null, P(1.2, 1.8, .72).concat([6, 1.8, "#FFFFFF", 0]));
        return s;
      },
      lights: function(){ var lq = P(2.8, 2.36, 1.02); return T.glowAt(lq[0], lq[1] - 2, 7); },
      bits: function(){
        var s = "", sp = "";
        [[.95, -.1], [1.3, .1], [1.62, -.05]].forEach(function(q){ var a = P(.5, 2.5, q[0]), b = P(-.25 + q[1], 2.5, q[0]); sp += T.seg(a, b) + " "; });
        s += L(sp, 1.3, INK, .7);
        [[1.05, 2.45], [2.55, 2.45], [.4, 2.5]].forEach(function(q, i){ var c = P(q[0], q[1], .1); s += circ(c[0] - 3, c[1] - 1, 2 + i * .4, "#EDE6DA", .7) + circ(c[0] - 6, c[1] - 2.4, 1.4 + i * .3, "#EDE6DA", .6); });
        var e0 = P(.8, 1.3, 2.3), e1 = P(2.8, 2.3, 1.7);
        return s + T.dmStar(e0[0] - 2, e0[1] - 6, 3, "#FFFFFF", "") + T.dmStar(e1[0] + 4, e1[1] - 8, 2.6, "#FFF3C4", "");
      }
    },
    "steam-engine": {
      note: "A little green tank engine on its own stretch of track: a tall stack, a brass dome, a cab with round windows, red wheels and a cowcatcher", spot: [3.4, 3.45],
      egg: { n: "The little steam engine", does: "it puffs a big cloud of steam, toots its whistle and spins its wheels", say: "Toot toot! Full steam ahead to a cavity-free smile." }, anim: "tp-sparks 2.4s ease-out",
      move: { ".tp-spin": "tp-spin .55s linear 4" },
      draw: function(o){
        var n = o.night, sn = o.snow, s = ell.apply(null, P(1.85, 1.85, 0).concat([30, 11, "#1B2A3A", 0, .1])), i;
        s += trackX(.05, 3.55, 1.8, .8, o);
        var drv = [1.0, 1.65, 2.3];
        drv.forEach(function(x){ s += wheelY(x, 1.42, .43, .3, WHEEL, 8); });
        /* the frame and footplate */
        s += box(.42, 1.22, .74, 2.83, 1.16, .1, CHR, { sw: 1.4, si: .8 });
        drv.forEach(function(x){ s += wheelY(x, 2.26, .43, .3, WHEEL, 8); });
        /* the cylinder, its piston rod and the coupling rod on the crankpins */
        var crank = function(x){ return P(x + .13, 2.33, .38); };
        s += xCyl(2.6, 3.06, 2.3, .55, .17, [GRN.left, GRN.right, GRN.right], 1.2);
        s += inked(T.seg(P(2.6, 2.34, .55), crank(2.3)), .9, "#C9D2DA") + inked(T.seg(crank(1.0), crank(2.3)), 1.2, "#C9D2DA");
        drv.forEach(function(x){ var c = crank(x); s += circ(c[0], c[1], 1, "#8E98A3", .6); });
        /* the cab, behind the boiler: a window in its side, round windows in its front, a little roof */
        s += box(.42, 1.22, .84, .88, 1.16, 1.3, GRN);
        var cw = D(onY(2.38, T.archUV(.58, 1.14, 1.38, 1.96)));
        s += FO(cw, n ? K.lit : "#2B2A34", 1.1) + L(D(onY(2.38, rectUV(.5, 1.22, .92, 2.06))), .8, GOLD[0]);
        [1.5, 2.1].forEach(function(y){ s += FO(D(ringX(1.3, y, 1.98, .13, 14)), GOLD[0], .9) + FO(D(ringX(1.3, y, 1.98, .085, 12)), n ? K.lit : K.glass, .7); });
        s += box(.34, 1.12, 2.14, 1.04, 1.36, .1, { top: sn ? "#FFFFFF" : "#6E6C7C", left: CHR.left, right: CHR.right }, { sw: 1.4, si: .8 });
        /* the far side tank, the boiler with its bands, the saddle and the smokebox, then the near tank */
        s += box(1.3, 1.22, .84, 1.2, .38, .44, GRN, { sw: 1.4, si: .9 });
        s += xCyl(1.3, 2.66, 1.8, 1.34, .44, [GRN.left, GRN.right, GRN.right]) + band(1.8, 1.8, 1.34, .44) + band(2.32, 1.8, 1.34, .44);
        s += box(2.66, 1.42, .84, .44, .76, .42, CHR, { sw: 1.3, si: .8 });
        s += xCyl(2.66, 3.12, 1.8, 1.34, .47, [CHR.left, CHR.right, CHR.right]);
        s += FO(D(ringX(3.12, 1.8, 1.32, .31, 20)), "#26252E", 1.1) + L(D([[3.12, 1.54, 1.42], [3.12, 2.06, 1.42]], true) + D([[3.12, 1.54, 1.22], [3.12, 2.06, 1.22]], true), .9, "#59647A");
        var sm = P(3.12, 1.8, 1.32); s += T.tinyTooth(sm[0], sm[1] + .4, .62, GOLD[0]);
        s += box(1.3, 2.0, .84, 1.2, .38, .44, GRN, { sw: 1.4, si: .9 });
        s += L(D(onY(2.38, rectUV(1.4, 2.4, .93, 1.2))), .9, GOLD[0]);
        var tm = P(1.9, 2.38, 1.06); s += T.tinyTooth(tm[0], tm[1] + .3, .5, GOLD[0]);
        /* the whistle, the dome, the stack, the headlamp */
        var wb = P(1.46, 1.8, 1.74), wt = P(1.46, 1.8, 2.04);
        s += inked(T.seg(wb, wt), 1.4, GOLD[0]) + FO("M" + f(wt[0] - 1.6) + " " + f(wt[1]) + " h3.2 l-.6 -3 h-2 z", GOLD[0], .8);
        s += cyl(2.06, 1.8, 1.62, .17, 1.92, .17, GOLD[0], GOLD[1], GOLD[0], { sw: 1.3, si: .8 }) + T.dome(2.06, 1.8, 1.92, .17, .14, GOLD[0], GOLD[1], { sw: 1.3 });
        s += cyl(2.92, 1.8, 1.7, .12, 2.36, .16, CHR.left, CHR.right, "#1E1D26", { sw: 1.4, si: .8 }) + cyl(2.92, 1.8, 2.36, .21, 2.48, .21, CHR.left, CHR.right, "#1E1D26", { sw: 1.4, si: .8 });
        var stk = P(2.92, 1.8, 2.48); s += T.smoke(stk[0] + 1, stk[1] - 5);
        s += box(3.0, 1.68, 1.79, .18, .24, .22, STEEL, { sw: 1.1, si: .7 }) + FO(D(ringX(3.18, 1.8, 1.9, .075, 12)), n ? K.litHot : "#FFF3C4", .8);
        if (sn) s += ell.apply(null, P(2.0, 1.8, 1.8).concat([7, 1.8, "#FFFFFF", 0]));
        /* the buffer beam and the cowcatcher */
        s += box(3.12, 1.16, .5, .12, 1.28, .3, RED, { sw: 1.3, si: .8 });
        var A = [3.24, 1.24, .5], B = [3.24, 2.36, .5], A0 = [3.24, 1.24, .08], B0 = [3.24, 2.36, .08], Tp = [3.58, 1.8, .06], bars = "";
        s += FO(D([A, Tp, A0]), RED.right, 1.1) + FO(D([B, B0, Tp]), RED.left, 1.1) + FO(D([A, B, Tp]), RED.top, 1.2);
        for (i = 1; i < 5; i++) bars += D([lerp3(A, B, i / 5), Tp], true);
        s += L(bars, .8, INK, .6);
        return s;
      },
      lights: function(){
        var h = P(3.18, 1.8, 1.9), c = P(.86, 2.38, 1.67), a = P(5.2, 1.2, 1.3), b = P(5.2, 2.4, 2.5);
        return F("M" + f(h[0]) + " " + f(h[1]) + " L" + f(a[0]) + " " + f(a[1]) + " L" + f(b[0]) + " " + f(b[1]) + " Z", "#FFF3C4", .2) + T.glowAt(h[0], h[1], 9) + T.glowAt(c[0], c[1], 8);
      },
      bits: function(){
        var st = P(2.92, 1.8, 2.48), w = P(1.46, 1.8, 2.34), pf = [[1, -8, 5.4, 31], [-4, -15, 6.6, 33], [5, -21, 7.6, 35], [-2, -29, 8.4, 37]], wp = [[-3, -3, 2.6, 41], [-6.4, -7, 3.4, 43]];
        var all = pf.map(function(q){ return [T.lumps(st[0] + q[0], st[1] + q[1], q[2], q[3], 8), "#FFFFFF"]; }).concat(wp.map(function(q){ return [T.lumps(w[0] + q[0], w[1] + q[1], q[2], q[3], 7), "#FFFFFF"]; }));
        var s = sil(all, INK, .6) + pf.map(function(q){ return F(T.lumps(st[0] + q[0] + q[2] * .22, st[1] + q[1] + q[2] * .3, q[2] * .6, q[3] + 1, 7, .7), "#E6E6EE", .8); }).join("");
        return s + L("M" + f(w[0] - 12) + " " + f(w[1] - 2) + " q-2.4 3 0 6 M" + f(w[0] - 15.4) + " " + f(w[1] - 4) + " q-3.4 5 0 10", 1.3);
      }
    }
  };

  /* ------------------------------------------------------------------ the outfits ----------------------------------- */
  /* Timmy's box: 200 x 262, y from -30; his eyes at y 84, his smile from 101 to 116, his body's edge at 110 runs from
     x 50.6 to 149.4 and its hem (HEM) round the bottom of the crown to 157 */
  var HEM = "Q149.6 121 146.6 131 Q140 132 135 143 Q120 156 100 157 Q80 156 65 143 Q60 132 53.4 131 Q50.4 121 50.6 110";
  var NV = ["#2E3D6B", "#24325A", "#3D4E82"], HK = ["#EAF0F9", "#3D64B2"];
  var ln = function(d, col, w, op){ return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (op ? ' opacity="' + op + '"' : "") + "/>"; };
  var O14 = O2.replace("2.2", "1.4"), RJ = ' stroke-linejoin="round"', O3r = O3 + RJ, O4r = O4 + RJ;
  function polyD(pts){ return "M" + pts.map(function(q){ return f(q[0]) + " " + f(q[1]); }).join(" L") + " Z"; }
  /* a striped panel between a top edge and a bottom edge (functions of x), from x0 to x1: its base, its stripes inside
     it (straight, so they never leave it), its outline */
  function striped(top, bot, x0, x1, step, sw, st){
    var pts = [], x, i, N = 26, s = "";
    for (i = 0; i <= N; i++){ x = x0 + (x1 - x0) * i / N; pts.push([x, top(x)]); }
    for (i = N; i >= 0; i--){ x = x0 + (x1 - x0) * i / N; pts.push([x, bot(x)]); }
    var d = polyD(pts), lines = "";
    for (x = x0 + step / 2; x < x1; x += step){ var a = top(x) + .9, b = bot(x) - .9; if (b > a + .4) lines += "M" + f(x) + " " + f(a) + " V" + f(b) + " "; }
    s += '<path d="' + d + '" fill="' + HK[0] + '"/>' + ln(lines, HK[1], sw) + '<path d="' + d + '" fill="none" ' + (st || O3) + RJ + "/>";
    return s;
  }
  /* the engineer's cap's crown: a round top over a band that dips at the front */
  var capTop = function(x){ var u = (x - 100) / 48; return 50 - 45 * Math.sqrt(Math.max(0, 1 - u * u)); };
  var capBot = function(x){ var u = (x - 100) / 48; return 50 + 9 * (1 - u * u); };
  var range = function(a, b, n){ var out = []; for (var i = 0; i <= n; i++) out.push(a + (b - a) * i / n); return out; };
  var hemY = function(x){ return 157 - .0114 * (x - 100) * (x - 100); };
  /* the winged wheel on the conductor's cap */
  var wing = function(m){ var x = function(v){ return f(100 + v * m); }; return p("M" + x(7) + " 27 Q" + x(14) + " 17.6 " + x(30) + " 18.6 Q" + x(24) + " 22 " + x(25.4) + " 24 Q" + x(19) + " 25 " + x(20) + " 28.4 Q" + x(14) + " 29.6 " + x(8) + " 31.4 Z", GOLD[0], O14) + ln("M" + x(12) + " 25 Q" + x(18) + " 22 " + x(24) + " 21.6", GOLD[1], 1); };
  var wheelBadge = (function(){ var s = wing(-1) + wing(1) + '<circle cx="100" cy="27" r="7.6" fill="' + GOLD[0] + '" ' + O2.replace("2.2", "1.6") + '/><circle cx="100" cy="27" r="4.8" fill="' + NV[0] + '"/>', d = ""; for (var i = 0; i < 6; i++){ var a = i * Math.PI / 3; d += "M100 27 L" + f(100 + Math.cos(a) * 4.8) + " " + f(27 + Math.sin(a) * 4.8) + " "; } return s + ln(d, GOLD[0], 1.2) + '<circle cx="100" cy="27" r="1.6" fill="' + GOLD[0] + '"/>'; })();
  /* the pocket watch, in his right hand: a gold case, a face with ticks, its hands at ten past ten */
  var watch = (function(){
    var cx = 172, cy = 121, s = '<circle cx="172" cy="109.4" r="2.4" fill="none" stroke="' + INK + '" stroke-width="3.2"/><circle cx="172" cy="109.4" r="2.4" fill="none" stroke="' + GOLD[0] + '" stroke-width="1.4"/>' +
      p("M170 113.6 v-2.8 h4 v2.8 z", GOLD[0], O14) + '<circle cx="172" cy="121" r="8.6" fill="' + GOLD[0] + '" ' + O2 + '/><circle cx="172" cy="121" r="6.4" fill="#FFFDF6" stroke="' + GOLD[1] + '" stroke-width="1"/>', d = "";
    for (var i = 0; i < 12; i++){ var a = i * Math.PI / 6, r0 = i % 3 ? 4.9 : 4.2; d += "M" + f(cx + Math.sin(a) * r0) + " " + f(cy - Math.cos(a) * r0) + " L" + f(cx + Math.sin(a) * 5.7) + " " + f(cy - Math.cos(a) * 5.7) + " "; }
    return s + ln(d, INK, .8) + ln("M172 121 L" + f(cx - Math.sin(Math.PI / 3) * 3) + " " + f(cy - Math.cos(Math.PI / 3) * 3) + " M172 121 L" + f(cx + Math.sin(Math.PI / 3) * 4.4) + " " + f(cy - Math.cos(Math.PI / 3) * 4.4), INK, 1.3) + '<circle cx="172" cy="121" r="1" fill="' + INK + '"/>' +
      ln("M166.6 116.6 Q168.6 114.6 171 114.2", "#FFFFFF", 1.4, .8);
  })();
  var outfits = {
    "conductor-cap": {
      note: "A navy conductor's cap: a stiff crown, a gold band and cord, a glossy black visor and a gold winged-wheel badge",
      top: p("M58 50 L61 14 Q100 3 139 14 L142 50 Q100 60 58 50 Z", NV[0]) + '<path d="M120 8.6 Q132 10.6 139 14 L142 50 Q134 54 124 56 Q129 30 120 8.6 Z" fill="' + NV[1] + '"/>' + '<path d="M58 50 L61 14 Q100 3 139 14 L142 50 Q100 60 58 50 Z" fill="none" ' + O4 + "/>" +
        p("M61 14 Q100 3 139 14 Q100 25 61 14 Z", NV[2], O3r) + ln("M70 15 Q84 10 98 9.6", "#FFFFFF", 2.2, .4) +
        p("M59 39 Q100 49 141 39 L142 50 Q100 60 58 50 Z", GOLD[0], O3r) + ln("M59.6 44.4 Q100 54.4 141.4 44.4", GOLD[1], 1.6) +
        p("M62 49 Q100 62 138 49 Q136 62 100 65 Q64 62 62 49 Z", "#1E2230", O3r) + ln("M74 57 Q100 63 126 57", "#FFFFFF", 2.2, .4) +
        '<circle cx="62" cy="48" r="3.2" fill="' + GOLD[0] + '" ' + O14 + '/><circle cx="138" cy="48" r="3.2" fill="' + GOLD[0] + '" ' + O14 + "/>" + wheelBadge,
      say: ["All aboard! Next stop: a sparkling smile.", "Tickets, please. Plaque doesn't get a seat on this train.", "Conductor Timmy, right on schedule. Like your next checkup."]
    },
    "engineer-overalls": {
      note: "Blue-and-white hickory-striped overalls and the striped engineer's cap, a red kerchief and an oil can",
      face: /* the straps, the pants, the bib, brass buttons, the kerchief knotted at the side, the oil can in his right hand */
        p("M50.8 109.4 L51.4 100.8 L84.4 127 L76.4 128.4 Z", HK[0], O3r) + ln("M52.6 105.4 L80.4 127.6", HK[1], 2) +
        p("M149.2 109.4 L148.6 100.8 L115.6 127 L123.6 128.4 Z", HK[0], O3r) + ln("M147.4 105.4 L119.6 127.6", HK[1], 2) +
        striped(function(){ return 132; }, hemY, 53.6, 146.4, 6, 2.2) +
        '<path d="M120 132 H146.4 Q140.4 140 135 143 Q126 151 116 154 Q122 144 120 132 Z" fill="#1E3A7A" opacity=".14"/>' +
        striped(function(){ return 121; }, function(){ return 134; }, 75, 125, 6, 2.2) +
        p("M90 126.4 h20 v6.4 h-20 z", HK[0], O2.replace("2.2", "1.6")) + ln("M90.8 128.2 h18.4", HK[1], .9, .8) + ln("M94 127 l-1.4 -6", INK, 3.4) + ln("M94 127 l-1.4 -6", "#F2C94C", 1.6) +
        '<circle cx="79.4" cy="126.6" r="3.2" fill="' + GOLD[0] + '" ' + O14 + '/><circle cx="120.6" cy="126.6" r="3.2" fill="' + GOLD[0] + '" ' + O14 + "/>" +
        p("M50 109 Q100 126 150 109 L149 116 Q100 133 51 116 Z", "#D9483B", O3) +
        (function(){ var s = ""; for (var i = 0; i < 8; i++){ var x = 58 + i * 12, t = (x - 50) / 100, y = 112.5 + 34 * t * (1 - t) + (i % 2 ? 1.4 : -1.4); s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="1.3" fill="#FFFFFF"/>'; } return s; })() +
        p("M143 111 Q155 103 162 109.6 Q155 112 150.6 117.6 Z", "#D9483B", O2) + p("M144.4 116 Q155 121 154.4 131 Q149 125.6 142.4 120.4 Z", "#C2392E", O2) + '<circle cx="145" cy="114.4" r="4.2" fill="#D9483B" ' + O2 + "/>" +
        ln("M176 116 L193 96", INK, 4.4) + ln("M176 116 L193 96", "#A9B3BE", 2) +
        p("M164 133 Q163 122 168 119 L180 119 Q185 122 184 133 Q174 136 164 133 Z", "#E2B44A", O3) + ln("M179 121 Q182.4 124 182 132", "#C4932E", 2.6) +
        p("M169 119 L171 114.4 H177 L179 119 Z", "#C4932E", O2) + ln("M164.6 123.4 Q157.4 124.6 158.4 130 Q160.4 133.4 165 131", INK, 2.6) + ln("M168 124 Q168 128 169.4 131", "#FFFFFF", 1.6, .6),
      top: /* the striped engineer's cap: a soft round crown in straight stripes, gathered to a button, a short brim */
        striped(capTop, capBot, 52.2, 147.8, 6.2, 2.3, O4) +
        F(polyD(range(124, 147.8, 12).map(function(x){ return [x, capTop(x)]; }).concat(range(147.8, 128, 8).map(function(x){ return [x, capBot(x)]; }))), "#1E3A7A", .16) +
        ln("M56.4 44.6 Q100 54 143.6 44.6", INK, 1.4, .5) +
        striped(function(x){ var t = (x - 62) / 76; return 49 + 22 * t * (1 - t); }, function(x){ var t = (x - 62) / 76; return 49 + 60 * t * (1 - t); }, 62, 138, 5.6, 2) +
        '<circle cx="100" cy="6.4" r="3.6" fill="' + HK[1] + '" ' + O2.replace("2.2", "1.6") + "/>" + ln("M64 26 Q71 14 86 9.4", "#FFFFFF", 2.6, .55),
      say: ["Full steam ahead! Two minutes of brushing, right on time.", "An engineer keeps every part clean and oiled. I keep my enamel shining.", "Oil can for the wheels, floss for the gaps."]
    },
    "conductor-coat": {
      note: "A navy double-breasted conductor's coat with brass buttons and gold cuff rings, and a pocket watch on a gold chain",
      face: /* the sleeves down his arms, gold rings on the cuffs */
        p("M57 103.4 C44 100 32.4 105.4 28.4 114.6 C25.2 122.4 31 129 38.4 125.8 C43.4 122.6 48.4 118.8 57 118.8 Z", NV[0], O3r) + p("M143 103.4 C156 100 167.6 105.4 171.6 114.6 C174.8 122.4 169 129 161.6 125.8 C156.6 122.6 151.6 118.8 143 118.8 Z", NV[1], O3r) +
        ln("M38.8 106 Q34.4 115.4 37.6 124.4 M42.4 104.8 Q38.4 113.6 41.8 122.4", GOLD[0], 1.5) + ln("M161.2 106 Q165.6 115.4 162.4 124.4 M157.6 104.8 Q161.6 113.6 158.2 122.4", GOLD[0], 1.5) + ln("M44.6 105.6 Q49 103.4 54 103.6", "#FFFFFF", 2.2, .4) +
        /* the coat, the right half in shade */
        p("M50.6 110 Q100 126 149.4 110 " + HEM + " Z", NV[0], O3r) + '<path d="M101 122 Q126 118 149.4 110 Q149.6 121 146.6 131 Q140 132 135 143 Q120 156 98 157 Q101 140 101 122 Z" fill="' + NV[1] + '"/>' +
        '<path d="M50.6 110 Q100 126 149.4 110 ' + HEM + ' Z" fill="none" ' + O3r + "/>" +
        /* the shirt and tie in the V, the lapels, the edge where the fronts overlap */
        p("M81 113.6 Q100 122 119 113.6 L100 135 Z", "#FFFFFF", O2) + p("M97.4 118.6 h5.2 l-.8 3 1.6 9.4 -3.4 3.6 -3.4 -3.6 1.6 -9.4 z", "#B8323A", O14) +
        p("M79 112 L100 135 L92.6 137.6 L70 120.4 L74.4 116.4 Z", NV[2], O2) + p("M121 112 L100 135 L107.4 137.6 L130 120.4 L125.6 116.4 Z", NV[2], O2) +
        ln("M100 135 Q98.6 146 96.6 156.4", INK, 1.8) +
        /* two rows of brass buttons, pocket flaps, a gold badge on his chest */
        (function(){ var s = ""; [[89, 142], [111, 142], [90, 150.6], [110, 150.6]].forEach(function(q){ s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="2.8" fill="' + GOLD[0] + '" ' + O14.replace("1.4", "1.2") + '/><circle cx="' + (q[0] - .8) + '" cy="' + (q[1] - .9) + '" r=".8" fill="#FFFFFF"/>'; }); return s; })() +
        p("M59.4 135.6 L77.6 137.8 L77 141.6 L59.6 139.6 Z", NV[2], O14) + p("M140.6 135.6 L122.4 137.8 L123 141.6 L140.4 139.6 Z", NV[2], O14) + ln("M60.4 139 L76.8 141", GOLD[0], 1, .8) + ln("M139.6 139 L123.2 141", GOLD[0], 1, .8) +
        p("M61.6 121.4 h11 v6 q-5.5 2.8 -11 0 z", GOLD[0], O14) + T.tinyTooth(67.1, 124.2, .46, "#FFFDF6") +
        /* the watch chain from a button to the watch in his right hand */
        '<path d="M111.6 141 Q146 150 170.6 111" fill="none" stroke="' + INK + '" stroke-width="3"/><path d="M111.6 141 Q146 150 170.6 111" fill="none" stroke="' + GOLD[0] + '" stroke-width="1.6" stroke-dasharray="2.2 1.4"/>' + watch,
      say: ["Right on time. Your next checkup is right on schedule.", "Two minutes, twice a day. I time it on my pocket watch.", "Tickets, please! And a smile. Ah, perfect."]
    }
  };

  return { k: "railroad", homes: homes, scenes: scenes, yard: yard, outfits: outfits };
}
