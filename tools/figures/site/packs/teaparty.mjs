/* The Tea party collection of Timmy's place (tools/figures/site/sets.mjs COLLECTIONS lists its eight pieces; the shop's
   catalog has the same rows). One self-contained function: the build hands it the kit's tools (place.mjs, TOOLS) and
   pastes its source into the files that draw it, so it may use nothing from outside itself but T. Structure:
   packs/thanksgiving.mjs.

   - home:    teapot-house, a giant round porcelain teapot: a painted band of daisies round its shoulder, the lid for a
              roof with a gold knob on top, the spout for a chimney (it steams), the handle on the other side, a round
              door and two round windows in the belly, a saucer for a doorstep.
   - scene:   tea-terraces, terraced tea hills stepping up out of the morning mist, shade trees and a picker's hut on
              them, a little pavilion on the far hill; on the ground, curved rows of clipped tea bushes step down round
              the hilltop, with shade trees and baskets of picked leaves.
   - yard:    teacup-stack (Uncommon), tea-table (Rare), teacup-ride (Epic).
   - outfits: teacup-hat (Common), tea-cozy (Uncommon), hatter-hat (Rare).
   Never sugar (Timmy is a tooth): no sugar bowl, cubes, cake, cookies or jam anywhere; the tiered stand holds sandwiches,
   fruit and cheese. Tags and cards are blank. Nothing from any film's tea party. No ids, gradients, filters, text,
   images or emoji: flat fills and ink outlines. */
export function pack(T){
  var K = T.K, P = T.P, D = T.D, D2 = T.D2, f = T.f, F = T.F, O = T.O, L = T.L, FO = T.FO, G = T.G, circ = T.circ, ell = T.ell, box = T.box, cyl = T.cyl, INK = T.INK, U = T.U, RX = T.RX, RY = T.RY;
  var p = T.p, O2 = T.O2, O3 = T.O3, O4 = T.O4, onY = T.onY, onX = T.onX;
  /* the set's colors: porcelain, teal, plum, mustard, rose, and the tea itself */
  var PORC = ["#FFFDF6", "#E6DDCD", "#FFFFFF"], TEAL = ["#4DB6AC", "#2F8F87", "#BFE9E3"], PLUM = ["#9A5B9C", "#733F78", "#DDBDE0"], MUST = ["#EDBE45", "#C4922B", "#FAE7A6"], ROSE = ["#F29CB0", "#D0708A", "#FBD3DC"], TEA = ["#C98A3C", "#A66A26"];
  function f3(n){ return Math.round(n * 1000) / 1000; }
  /* a stroke in a color with an ink edge */
  function tube(d, w, c, e){ return L(d, w + (e || 2.4)) + L(d, w, c); }

  /* ------------------------------------------------------------------ turned shapes ---------------------------------- */
  /* Everything here is thrown on a wheel: a pot, a cup, a tablecloth. S = { x, y, rf }: its axis on the yard and its
     radius at each height. lv: one level's ellipse on the picture; spt: a point on its front (deg: 0 right, 90 front,
     180 left); bandD: the front of the surface between two heights; turned: the whole solid, lit from the left. */
  function lv(S, z){ var r = S.rf(z), q = P(S.x, S.y, z); return { x: q[0], y: q[1], rx: RX(r), ry: RY(r), r: r }; }
  function spt(S, deg, z){ var l = lv(S, z), a = deg * Math.PI / 180; return [l.x + Math.cos(a) * l.rx, l.y + Math.sin(a) * l.ry]; }
  function sideOf(S, z0, z1, sg, n){ var out = []; for (var j = 0; j <= n; j++){ var l = lv(S, z0 + (z1 - z0) * j / n); out.push(f(l.x + sg * l.rx) + " " + f(l.y)); } return out.join(" L"); }
  function frontD(l){ return "M" + f(l.x - l.rx) + " " + f(l.y) + " A" + f(l.rx) + " " + f(l.ry) + " 0 0 0 " + f(l.x + l.rx) + " " + f(l.y); }
  function bandD(S, z1, z2){
    var a = lv(S, z1), c = lv(S, z2);
    return frontD(c) + " L" + sideOf(S, z2, z1, 1, 5) + " A" + f(a.rx) + " " + f(a.ry) + " 0 0 1 " + f(a.x - a.rx) + " " + f(a.y) + " L" + sideOf(S, z1, z2, -1, 5) + " Z";
  }
  function turned(S, z0, z1, c, o){
    o = o || {};
    var n = o.n || 12, b = lv(S, z0), t = lv(S, z1), k = .34, kk = Math.sqrt(1 - k * k), sh = [], i;
    var d = "M" + sideOf(S, z1, z0, -1, n) + " A" + f(b.rx) + " " + f(b.ry) + " 0 0 0 " + f(b.x + b.rx) + " " + f(b.y) + " L" + sideOf(S, z0, z1, 1, n) + " A" + f(t.rx) + " " + f(t.ry) + " 0 0 1 " + f(t.x - t.rx) + " " + f(t.y) + " Z";
    for (i = 0; i <= n; i++){ var l = lv(S, z1 + (z0 - z1) * i / n); sh.push(f(l.x + k * l.rx) + " " + f(l.y + kk * l.ry)); }
    var sd = "M" + sh.join(" L") + " A" + f(b.rx) + " " + f(b.ry) + " 0 0 0 " + f(b.x + b.rx) + " " + f(b.y) + " L" + sideOf(S, z0, z1, 1, n) + " A" + f(t.rx) + " " + f(t.ry) + " 0 0 1 " + f(t.x + k * t.rx) + " " + f(t.y + kk * t.ry) + " Z";
    var s = F(d, c[0]) + (o.mid || "") + F(sd, c[1], o.shade) + O(d, o.sw || 1.5);
    if (!o.open) s += ell(t.x, t.y, t.rx, t.ry, c[2] || c[0], o.si || 1.1);
    return s;
  }
  /* a teacup on its saucer, k times life size (life size: a saucer 2 across): c = { body, shade, rim, in, sau, sauS },
     o.h: which side the handle is on, o.deco(S, z0, z1): what is painted on it, o.tea: it is full; o.ch, rb, rr: the
     cup's height and its radius at the foot and the rim, o.sb, sr: the saucer's, o.hk: the handle's size */
  function teacup(x, y, z, k, c, o){
    o = o || {};
    var ch = o.ch || .72, rb = o.rb || .34, rr = o.rr || .84, sb = o.sb || .56, sr = o.sr || 1.04, hk = o.hk || 1;
    var zs = z + .11 * k, zr = zs + ch * k, hs = o.h || 1, px = k * U, s = "";
    var SS = { x: x, y: y, rf: function(q){ return (sb + Math.max(0, Math.min(1, (q - z) / (.11 * k))) * (sr - sb)) * k; } };
    var S = { x: x, y: y, rf: function(q){ var t = Math.max(0, Math.min(1, (q - zs) / (zr - zs))); return (rb + (rr - rb) * Math.pow(Math.sin(Math.PI / 2 * t), .7)) * k; } };
    s += turned(SS, z, zs, [c.sau || c.body, c.sauS || c.shade, c.sau || c.body], { n: 2, sw: 1.3, si: .9 });
    var w = lv(SS, zs); s += ell(w.x, w.y, w.rx * .7, w.ry * .7, c.sauS || c.shade, 0, .55);
    var m = lv(S, zs + ch * .61 * k), hx = m.x + hs * (m.rx - .08 * px), hp = px * hk;
    s += tube("M" + f(hx) + " " + f(m.y - .26 * hp) + " c" + f(hs * .62 * hp) + " " + f(-.16 * hp) + " " + f(hs * .62 * hp) + " " + f(.6 * hp) + " " + f(hs * -.04 * hp) + " " + f(.52 * hp), .17 * hp, c.body, 2.2);
    s += turned(S, zs, zr, [c.body, c.shade, c.rim || c.body], { n: 8, sw: 1.4, si: 1, mid: o.deco ? o.deco(S, zs, zr) : "" });
    var t = lv(S, zr); s += ell(t.x, t.y + .03 * px, t.rx * .84, t.ry * .84, o.tea ? TEA[0] : c.inn || c.shade, .9);
    if (o.tea) s += L("M" + f(t.x - t.rx * .5) + " " + f(t.y) + " q" + f(t.rx * .3) + " " + f(-t.ry * .5) + " " + f(t.rx * .7) + " " + f(-t.ry * .3), 1, "#FFFFFF", .6);
    return s;
  }
  /* a little teapot (the table's, and the one on top of the ride): c = [body, shade, lid, knob] */
  function miniPot(x, y, z, k, c){
    var px = k * U, h = .62 * k, s = "";
    var S = { x: x, y: y, rf: function(q){ var t = Math.max(0, Math.min(1, (q - z) / h)); return k * (.27 + .26 * Math.sin(Math.PI * t * .9 + .16)); } };
    var m = lv(S, z + h * .5), t = lv(S, z + h);
    s += tube("M" + f(m.x - m.rx + .1 * px) + " " + f(m.y - .24 * px) + " c" + f(-.56 * px) + " " + f(-.14 * px) + " " + f(-.56 * px) + " " + f(.58 * px) + " " + f(.02 * px) + " " + f(.46 * px), .15 * px, c[0], 2.2);
    s += tube("M" + f(m.x + m.rx - .16 * px) + " " + f(m.y + .14 * px) + " q" + f(.42 * px) + " " + f(.02 * px) + " " + f(.5 * px) + " " + f(-.46 * px), .2 * px, c[0], 2.2);
    s += turned(S, z, z + h, [c[0], c[1], c[0]], { n: 8, sw: 1.3, open: true });
    s += L(frontD(lv(S, z + h * .62)), .9, c[3], .9);
    s += FO("M" + f(t.x - t.rx) + " " + f(t.y) + " A" + f(t.rx) + " " + f(t.rx * .7) + " 0 0 1 " + f(t.x + t.rx) + " " + f(t.y) + " A" + f(t.rx) + " " + f(t.ry) + " 0 0 1 " + f(t.x - t.rx) + " " + f(t.y) + " Z", c[2], 1.1);
    return s + circ(t.x, t.y - t.rx * .7 - .07 * px, .1 * px + .5, c[3], .9);
  }
  /* steam: three wisps that rise in turn */
  function steam(x, y, k){
    k = k || 1; var w = function(dx, dy){ return L("M" + f(x + dx * k) + " " + f(y + dy * k) + " q" + f(-3 * k) + " " + f(-3.4 * k) + " 0 " + f(-6.8 * k) + " q" + f(3 * k) + " " + f(-3.4 * k) + " 0 " + f(-6.8 * k), 1.7 * k, "#FFFFFF", .9); };
    return G("tp-steam", w(0, 0) + w(4.4, -3) + w(-4, -5));
  }

  /* ------------------------------------------------------------------ the home: a teapot ----------------------------- */
  /* the pot's body: a foot of radius rb, the belly R at height zc, the shoulder closing to rt under the lid at zt */
  var POT = { rb: 2.45, R: 3.0, zc: 2.3, rt: 1.62, zt: 5.2 };
  var POTS = { x: 5.5, y: 5.5, rf: function(z){
    if (z <= POT.zc) return POT.rb + (POT.R - POT.rb) * Math.pow(Math.sin(Math.PI / 2 * Math.max(0, z) / POT.zc), .8);
    return POT.rt + (POT.R - POT.rt) * Math.pow(Math.cos(Math.PI / 2 * Math.min(1, (z - POT.zc) / (POT.zt - POT.zc))), .75);
  } };
  /* a flat drawing wrapped on the pot: (u, v), u along the surface to the right of the line at deg, v up */
  function potUV(deg, list){ return list.map(function(q){ var l = lv(POTS, q[1]), a = (deg - q[0] / l.r * 180 / Math.PI) * Math.PI / 180; return [l.x + Math.cos(a) * l.rx, l.y + Math.sin(a) * l.ry]; }); }
  function potRing(deg, v, r, n){ var out = []; n = n || 20; for (var i = 0; i < n; i++){ var a = i / n * Math.PI * 2; out.push([Math.cos(a) * r, v + Math.sin(a) * r]); } return potUV(deg, out); }
  function potWin(deg, v, r, night){
    var frame = FO(D2(potRing(deg, v, r + .16)), MUST[0], 1.4), glass = FO(D2(potRing(deg, v, r)), night ? K.lit : K.glass, 1.1);
    var bars = L(D2(potUV(deg, [[-r, v], [0, v], [r, v]]), true) + " " + D2(potUV(deg, [[0, v - r], [0, v + r]]), true), 1), c = potUV(deg, [[0, v]])[0];
    return { s: frame + glass + bars + (night ? "" : L(D2(potUV(deg, [[-r * .6, v + r * .2], [-r * .25, v + r * .62]]), true), 1.2, "#FFFFFF")), lights: night ? T.glowAt(c[0], c[1], 10) + glass + bars : "" };
  }
  var homes = {
    "teapot-house": {
      note: "A giant round porcelain teapot: daisies painted round its shoulder, the lid for a roof, the spout for a chimney, a round door and round windows in its belly",
      ups: ["flag", "paint"], upn: { flag: "A Timmy flag on the lid's knob", paint: "Glaze color" },
      door: [5.9, 7.95], brush: [8.7, 7.9], statue: [2.75, 9.75], spots: { door: [6.9, 9.9] }, h: 7.7,
      eaves: [[3.43, 7.57, 3.0], [7.57, 3.43, 3.0], 22], round: [5.5, 5.5, 2.5], base: T.arcPts(5.5, 5.5, 2.6, -40, 135, 14), block: [2.4, 2.6, 8.6, 8.9],
      draw: function(o){
        var u = o.up || {}, n = o.night, sn = o.snow, s = "", lights = "", w;
        var gz = (o.paint && o.paint !== "cream" && T.BOLD[o.paint]) || { c: "#3FAFA6", s: "#2B8880" };
        var c0 = P(5.5, 5.5, 0), cx = c0[0], by = c0[1], q = function(dx, dy){ return f(cx + dx) + " " + f(by + dy); };
        /* the handle, behind the body on the left: a porcelain loop with a thumb rest */
        var hd = "M" + q(-27, -47) + " C" + q(-55, -57) + " " + q(-68, -31) + " " + q(-54, -17) + " C" + q(-49, -12) + " " + q(-42, -10) + " " + q(-33, -13);
        s += L(hd, 11) + L(hd, 7.6, PORC[0]) + '<g transform="translate(1.5 1.7)">' + L(hd, 2.6, PORC[1]) + "</g>" + L("M" + q(-48, -50.4) + " q-4 -3.4 -1 -6.6", 3.6) + L("M" + q(-48, -50.4) + " q-4 -3.4 -1 -6.6", 1.6, K.gold);
        /* the spout, behind the body on the right: wide where it leaves the belly, up and out to its lip; it is the chimney */
        var sp = "M" + q(30, -7) + " C" + q(55, -3) + " " + q(61, -25) + " " + q(61.5, -42) + " C" + q(62, -47) + " " + q(64, -50.6) + " " + q(68.5, -53.6) + " L" + q(55, -60) + " C" + q(51.6, -53) + " " + q(52.4, -41) + " " + q(48, -35) + " C" + q(44, -30) + " " + q(38, -33) + " " + q(28, -35) + " Z";
        s += F(sp, PORC[0]) + F("M" + q(38, -6.6) + " C" + q(55, -3) + " " + q(61, -25) + " " + q(61.5, -42) + " C" + q(62, -47) + " " + q(64, -50.6) + " " + q(68.5, -53.6) + " L" + q(64, -55.6) + " C" + q(58.6, -50) + " " + q(57.6, -40) + " " + q(56, -30) + " C" + q(54, -18) + " " + q(48, -11.6) + " " + q(38, -6.6) + " Z", PORC[1]) + O(sp, 1.8);
        s += '<g transform="translate(' + f(cx + 61.7) + " " + f(by - 56.8) + ') rotate(25.4)">' + ell(0, 0, 7.5, 2.9, K.gold, 1.3) + ell(0, .2, 5.4, 1.7, "#5A4B5E", 0) + "</g>";
        s += sn ? "" : T.smoke(cx + 63, by - 65);
        /* the body: the daisy band round the shoulder, gold lines, the shaded side over the paint */
        var mid = F(bandD(POTS, 3.02, 3.78), gz.c);
        [16, 43, 70, 97, 124, 151].forEach(function(a){
          var c = spt(POTS, a, 3.4), sq = Math.max(.42, Math.sin(a * Math.PI / 180)), lf = spt(POTS, a + 13.5, 3.4), j;
          for (j = 0; j < 5; j++){ var b = j * Math.PI * 2 / 5 - Math.PI / 2; mid += ell(c[0] + Math.cos(b) * 2.3 * sq, c[1] + Math.sin(b) * 2.3, 1.7 * sq, 1.7, "#FFFFFF", .6); }
          mid += ell(c[0], c[1], 1.5 * sq, 1.5, MUST[0], .6);
          if (a < 150) mid += L("M" + f(lf[0] - 2.4 * sq) + " " + f(lf[1] + 1.6) + " q" + f(2.4 * sq) + " -4.2 " + f(4.8 * sq) + " 0", 1.5, "#D9F2C4");
        });
        mid += L(frontD(lv(POTS, 3.02)) + " " + frontD(lv(POTS, 3.78)), 1.3, K.gold) + L(frontD(lv(POTS, .62)), 1, gz.c, .8);
        s += turned(POTS, 0, POT.zt, [PORC[0], "#5E4A82"], { n: 30, open: true, shade: .15, sw: 2, mid: mid });
        var hiA = spt(POTS, 166, 1.5), hiB = spt(POTS, 170, 2.6), hiC = spt(POTS, 163, 4.2);
        s += T.HI("M" + f(hiA[0] + 5) + " " + f(hiA[1]) + " Q" + f(hiB[0] + 3) + " " + f(hiB[1]) + " " + f(hiC[0] + 5) + " " + f(hiC[1]), 2.4);
        /* the foot ring */
        s += cyl(5.5, 5.5, 0, 2.58, .24, 2.52, gz.c, gz.s, gz.c, { open: true, sw: 1.6 });
        /* the round windows, round the side: the toothbrush leans on the front of the belly, so none there */
        w = potWin(60, 2.05, .62, n); s += w.s; lights += w.lights;
        w = potWin(27, 2.0, .62, n); s += w.s; lights += w.lights;
        /* the round door, on a saucer for a doorstep */
        var st = P(6.05, 8.5, 0);
        s += ell(st[0], st[1] + 1.2, 12.4, 4.7, PORC[1], 1.2) + ell(st[0], st[1], 12.4, 4.7, PORC[0], 1.2) + ell(st[0], st[1], 8.2, 2.9, "none", 0).replace('fill="none"', 'fill="none" stroke="' + gz.c + '" stroke-width="1.1"');
        var dv = 1.36, dr = 1.04, planks = "";
        s += FO(D2(potRing(125, dv, dr + .2, 24)), MUST[0], 1.6) + FO(D2(potRing(125, dv, dr, 24)), PLUM[0], 1.3);
        [-.5, 0, .5].forEach(function(a){ var hh = Math.sqrt(dr * dr - a * a) - .1; planks += D2(potUV(125, [[a, dv - hh], [a, dv], [a, dv + hh]]), true) + " "; });
        s += L(planks, .9, PLUM[1]);
        var dw = D2(potRing(125, dv + .42, .3, 12)), kn = potUV(125, [[.68, dv - .12]])[0];
        s += FO(dw, n ? K.lit : K.glass, 1) + circ(kn[0], kn[1], 1.6, K.gold, .9);
        if (n){ var dc = potUV(125, [[0, dv + .42]])[0]; lights += T.glowAt(dc[0], dc[1], 7) + FO(dw, K.lit, 1); }
        /* the lid: a gold collar, the dome, its knob; snow settles on the lid only */
        var zl = POT.zt, lt = P(5.5, 5.5, zl + .16), ty = lt[1] - (1.05 * U + RY(1.56) * .2);
        s += cyl(5.5, 5.5, zl - .04, 1.72, zl + .16, 1.72, K.gold, K.goldShade, K.goldLight, { sw: 1.5, si: 1 });
        s += T.dome(5.5, 5.5, zl + .16, 1.56, 1.05, gz.c, gz.s, { sw: 1.8 });
        if (sn) s += T.snowDome(5.5, 5.5, zl + .16, 1.56, 1.05, .42);
        s += FO("M" + f(cx - 2.6) + " " + f(ty + 1.4) + " q.4 -3 1 -4.4 h3.2 q.6 1.4 1 4.4 q-2.6 1.2 -5.2 0 z", K.goldShade, 1.1) + circ(cx, ty - 6.4, 4.7, K.gold, 1.5) + circ(cx - 1.5, ty - 7.9, 1.3, K.goldLight);
        if (sn) s += FO("M" + f(cx - 4.3) + " " + f(ty - 8) + " A4.7 4.7 0 0 1 " + f(cx + 4.3) + " " + f(ty - 8) + " q-2.2 1.8 -4.3 .4 q-2.2 1.6 -4.3 -.4 z", "#FFFFFF", .9) + ell(cx + 61, by - 59.4, 6.4, 2.4, "#FFFFFF", .8) + T.smoke(cx + 63, by - 67);
        if (u.flag) s += T.flagOn(5.5, 5.5, zl + 2.38, 1.7);
        /* by the wall: tulips, and a daisy or two */
        if (!sn) [[8.75, 6.1, ROSE[0], 8], [9.05, 5.55, MUST[0], 7], [8.45, 6.6, "#FFFFFF", 6.4]].forEach(function(t, i){ s += i < 2 ? T.tulip(P(t[0], t[1], 0), t[3], t[2]) : T.daisyOn(P(t[0], t[1], 0), t[3], t[2]); });
        if (n) lights += T.firefly(cx - 52, by - 8, .3) + T.firefly(cx + 58, by - 24, 1.5);
        return { body: s, lights: lights };
      }
    }
  };

  /* ------------------------------------------------------------------ the scene: tea terraces ------------------------ */
  /* a terraced hill in the distance: bands stepping up it, each one's front edge dipping the way a ring round a hill
     does, a line of bushes along every step. (x, by): the middle of its foot; W, H: half its width, its height */
  function terrHill(x, by, W, H, n, c, lean){
    var at = function(t){ var w = W * Math.acos(2 * Math.min(1, Math.max(0, t)) - 1) / Math.PI; return { x: x + lean * t, y: by - H * t, w: w, d: w * .13 + .8 }; };
    var side = function(t0, t1, sg){ var out = []; for (var j = 0; j <= 4; j++){ var l = at(t0 + (t1 - t0) * j / 4); out.push(f(l.x + sg * l.w) + " " + f(l.y)); } return out.join(" L"); };
    var arc = function(l){ return "M" + f(l.x - l.w) + " " + f(l.y) + " A" + f(l.w) + " " + f(l.d) + " 0 0 0 " + f(l.x + l.w) + " " + f(l.y); };
    var s = "", i, lines = "", rows = "";
    for (i = 0; i < n; i++){
      var a = at(i / n), b = at((i + 1) / n);
      s += F(arc(a) + " L" + side(i / n, (i + 1) / n, 1) + (b.w > .6 ? " A" + f(b.w) + " " + f(b.d) + " 0 0 1 " + f(b.x - b.w) + " " + f(b.y) : "") + " L" + side((i + 1) / n, i / n, -1) + " Z", c[i % 2]);
      if (i) lines += arc(a) + " ";
      var m = at((i + .55) / n); if (m.w > 6) rows += "M" + f(m.x - m.w * .9) + " " + f(m.y + m.d * .2) + " A" + f(m.w) + " " + f(m.d) + " 0 0 0 " + f(m.x + m.w * .9) + " " + f(m.y + m.d * .2) + " ";
    }
    s += L(lines, 1.1, c[2], .9) + '<path d="' + rows + '" fill="none" stroke="' + c[3] + '" stroke-width="1.7" stroke-dasharray="0.1 3.4"/>';
    return s + L("M" + side(0, 1, -1) + " L" + side(1, 0, 1), 1.3, INK, .55);
  }
  /* a shade tree: a flat, spreading crown on a thin trunk */
  function shadeTree(x, y, k, c, snow){
    var s = L("M" + f(x) + " " + f(y) + " v" + f(-9 * k) + " M" + f(x) + " " + f(y - 6 * k) + " l" + f(-4 * k) + " " + f(-4 * k) + " M" + f(x) + " " + f(y - 5 * k) + " l" + f(4.4 * k) + " " + f(-4.6 * k), Math.max(1.1, 1.5 * k), c[2]);
    var d = "M" + f(x - 9 * k) + " " + f(y - 9 * k) + " Q" + f(x - 8 * k) + " " + f(y - 15 * k) + " " + f(x) + " " + f(y - 16 * k) + " Q" + f(x + 8 * k) + " " + f(y - 15 * k) + " " + f(x + 9 * k) + " " + f(y - 9 * k) + " Q" + f(x) + " " + f(y - 6.6 * k) + " " + f(x - 9 * k) + " " + f(y - 9 * k) + " Z";
    s += F(d, c[0]) + F("M" + f(x + 2 * k) + " " + f(y - 15.8 * k) + " Q" + f(x + 8 * k) + " " + f(y - 15 * k) + " " + f(x + 9 * k) + " " + f(y - 9 * k) + " Q" + f(x + 5 * k) + " " + f(y - 7.8 * k) + " " + f(x + 2 * k) + " " + f(y - 7.6 * k) + " Q" + f(x + 5 * k) + " " + f(y - 11 * k) + " " + f(x + 2 * k) + " " + f(y - 15.8 * k) + " Z", c[1]) + O(d, Math.max(.9, 1.3 * k));
    if (snow) s += F("M" + f(x - 7.4 * k) + " " + f(y - 12 * k) + " Q" + f(x - 5 * k) + " " + f(y - 15.4 * k) + " " + f(x) + " " + f(y - 16 * k) + " Q" + f(x + 5 * k) + " " + f(y - 15.4 * k) + " " + f(x + 7.4 * k) + " " + f(y - 12 * k) + " Q" + f(x) + " " + f(y - 13.6 * k) + " " + f(x - 7.4 * k) + " " + f(y - 12 * k) + " Z", "#FFFFFF");
    return s;
  }
  /* the pavilion on the far hill: four posts, a floor and a roof with turned-up eaves */
  function pavilion(x, y, o){
    var rf = o.snow ? "#F7FBFF" : o.night ? "#8A5560" : "#D9604A", wood = o.night ? "#7A6A5A" : "#B98559", s = "";
    s += FO("M" + f(x - 9) + " " + f(y) + " h18 l-1.6 -2.4 h-14.8 z", o.night ? "#8E98A3" : "#E7DCC8", 1);
    s += F("M" + f(x - 5.4) + " " + f(y - 9.6) + " h10.8 v7 h-10.8 z", o.night ? K.lit : "#FBE9C4", o.night ? 1 : .9);
    s += L("M" + f(x - 6.6) + " " + f(y - 2.4) + " v-8 M" + f(x - 2.2) + " " + f(y - 2.4) + " v-8 M" + f(x + 2.2) + " " + f(y - 2.4) + " v-8 M" + f(x + 6.6) + " " + f(y - 2.4) + " v-8", 1.5, wood);
    s += FO("M" + f(x - 12.6) + " " + f(y - 10.6) + " Q" + f(x - 6.6) + " " + f(y - 11) + " " + f(x - 2.6) + " " + f(y - 17.4) + " h5.2 Q" + f(x + 6.6) + " " + f(y - 11) + " " + f(x + 12.6) + " " + f(y - 10.6) + " Q" + f(x) + " " + f(y - 7.4) + " " + f(x - 12.6) + " " + f(y - 10.6) + " Z", rf, 1.2);
    return s + L("M" + f(x) + " " + f(y - 17.4) + " v-3", 1.2) + circ(x, y - 21, 1.3, K.gold, .7);
  }
  /* a soft bank of mist */
  function mist(x, y, w, seed, op){ return F(T.lumps(x, y, w, seed, 9, .2), "#FFFFFF", op); }
  /* a row of clipped tea bushes on a ring round the hilltop (r from the middle of the home), broken where the path runs
     through it; under it the step's bank. Dotted round strokes: each dot is one bush */
  function rowArc(r, a0, a1, dy){
    var c = P(5.5, 5.5, 0), rx = RX(r), ry = RY(r), A = a0 * Math.PI / 180, B = a1 * Math.PI / 180;
    return "M" + f(c[0] + Math.cos(A) * rx) + " " + f(c[1] + Math.sin(A) * ry + (dy || 0)) + " A" + f(rx) + " " + f(ry) + " 0 0 1 " + f(c[0] + Math.cos(B) * rx) + " " + f(c[1] + Math.sin(B) * ry + (dy || 0));
  }
  function dotted(d, w, col, gap){ return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-dasharray="0.1 ' + gap + '"/>'; }
  var ROWS = [12.9, 14.5, 16.1];
  function hedges(o){
    var c = o.snow ? ["#C9DDEE", "#FFFFFF", "#9FB6CC"] : o.night ? ["#2E6A49", "#3F8559", "#4E5E46"] : ["#4C9A50", "#7CC463", "#A98B5E"], s = "";
    ROWS.forEach(function(r, i){
      var gap = 6.4 * 12.9 / r;
      [[8, 135 - gap], [135 + gap, 172]].forEach(function(a){
        var d = rowArc(r, a[0], a[1]);
        s += L(rowArc(r, a[0], a[1], 4.8), 4.6, c[2], .85) + dotted(d, 9.8, INK, 5.8) + dotted(d, 7.6, c[0], 5.8) + dotted(rowArc(r, a[0], a[1], -1.5), 4.6, c[1], 5.8);
      });
    });
    return s;
  }
  /* a basket heaped with picked leaves */
  function basket(x, y, o){
    var wk = o.night ? ["#9A8260", "#7A6448"] : ["#D9B77A", "#B58E50"], lf = o.snow ? "#FFFFFF" : o.night ? "#3F8559" : "#6CBA5A";
    var s = ell(x, y + .6, 8, 2.6, "#000", 0, .12) + ell(x, y - 8, 7.6, 3.6, lf, 1.1) + circ(x - 3, y - 10.4, 2.6, lf, .9) + circ(x + 2.4, y - 11, 2.8, lf, .9);
    s += FO("M" + f(x - 7.6) + " " + f(y - 8) + " A7.6 3 0 0 0 " + f(x + 7.6) + " " + f(y - 8) + " L" + f(x + 5.6) + " " + f(y - .6) + " A5.6 2 0 0 1 " + f(x - 5.6) + " " + f(y - .6) + " Z", wk[0], 1.2);
    return s + L("M" + f(x - 7) + " " + f(y - 5.4) + " A7 2.8 0 0 0 " + f(x + 7) + " " + f(y - 5.4) + " M" + f(x - 6.2) + " " + f(y - 2.8) + " A6.2 2.4 0 0 0 " + f(x + 6.2) + " " + f(y - 2.8) + " M" + f(x - 2.6) + " " + f(y - 5) + " l.6 5.8 M" + f(x + 2.6) + " " + f(y - 5) + " l-.6 5.8", .9, wk[1]);
  }
  var scenes = {
    "tea-terraces": T.hillScene({
      note: "Tea terraces stepping up misty hills, shade trees and a far pavilion; rows of clipped tea bushes curve round the hilltop",
      path: "stones", treeKind: "round", lamp: "lantern", skirt: "grass", grade: ["#FFE9C4", .06],
      ground: function(o){ return o.snow ? ["#F7FBFF", "#E8F0F8", "#D6E4F1", "#BCD2E6"] : o.night ? ["#5A9866", "#4E8B5B", "#427B4F", "#356A44"] : ["#B5E08E", "#A3D47E", "#8DC66D", "#6CA956"]; },
      sky: function(o){
        if (o.night) return T.bands(["#15213F", "#1B2B4E", "#23385C", "#2D466A", "#3A5676"], 0, 170) + T.moon(300, 36) + T.starField(23, 24, 104);
        var birds = ""; [[150, 46], [162, 40], [172, 48]].forEach(function(b){ birds += L("M" + f(b[0] - 3.4) + " " + f(b[1]) + " q1.8 -2.4 3.4 0 q1.6 -2.4 3.4 0", 1.1, INK, .6); });
        return T.bands(["#C9E4F2", "#D6EBF1", "#E4F1EC", "#F2F2DF", "#FCEBCF"], 0, 170) + T.sun(296, 36) + T.cloud(118, 28, .8) + T.cloud(214, 18, .55) + birds;
      },
      far: function(o){
        var n = o.night, sn = o.snow, s = "";
        var haze = sn ? ["#EEF4FA", "#E3ECF5"] : n ? ["#2F4C62", "#365A66"] : ["#D3E8E4", "#BFDCCF"];
        var c = sn ? ["#F4F8FB", "#E3ECF5", "#B9CCDD", "#FFFFFF"] : n ? ["#3F7560", "#366853", "#294F41", "#5C9478"] : ["#A5D68C", "#8CC679", "#5E9E5C", "#CDEDB0"];
        var tr = sn ? ["#F7FBFF", "#DCEAF6", "#8E98A3"] : n ? ["#2C5A46", "#234A3A", "#3A3A44"] : ["#4F9A58", "#3C7F48", "#6A5248"];
        var mo = n ? .28 : .78;
        /* the far ranges, pale in the haze, and the mist lying in front of them */
        s += F("M0 150 Q34 104 72 118 Q104 92 142 114 Q176 100 204 112 Q244 92 282 108 Q322 90 362 108 Q386 100 400 110 V300 H0 Z", haze[0], .85);
        s += F("M0 156 Q50 122 108 132 Q160 112 214 126 Q270 110 330 126 Q370 116 400 126 V300 H0 Z", haze[1], .9);
        s += mist(204, 130, 60, 31, mo) + mist(64, 136, 44, 32, mo);
        /* the right hill, low, with the pavilion on its top; the left hill, tall, with a picker's hut and shade trees */
        s += terrHill(322, 176, 96, 62, 5, c, -8) + pavilion(314, 115.4, o);
        s += shadeTree(356, 139, .62, tr, sn) + shadeTree(282, 146, .56, tr, sn) + shadeTree(340, 126.4, .5, tr, sn);
        s += terrHill(88, 182, 112, 96, 7, c, 12);
        s += shadeTree(100, 86.6, .56, tr, sn) + shadeTree(58, 128, .66, tr, sn) + shadeTree(140, 121, .6, tr, sn) + shadeTree(118, 104, .5, tr, sn);
        s += FO("M70 113.6 h10 v-5 h-10 z", n ? "#8A7A60" : "#E9D3A4", .9) + FO("M67.6 108.8 l7.4 -5.4 l7.4 5.4 z", sn ? "#FFFFFF" : n ? "#6E5A44" : "#C9A066", .9) + F("M73.4 113.4 v-3.4 h3.2 v3.4 z", n ? K.lit : "#7A5A44");
        /* mist in the valleys at the hills' feet */
        s += mist(26, 152, 46, 33, mo) + mist(200, 150, 70, 34, mo) + mist(378, 150, 44, 35, mo) + mist(250, 138, 30, 36, mo * .8);
        return s;
      },
      landExtra: function(o){
        /* the steps' treads: a lighter band on the hilltop side of every row */
        var c = o.snow ? "#FFFFFF" : o.night ? "#68A674" : "#C6EBA2", s = "";
        ROWS.forEach(function(r){ s += L(rowArc(r - .62, 8, 172), 3.4, c, .55); });
        return s;
      },
      flat: function(o, on){
        if (o.snow) return "";
        var n = o.night, s = T.scatter(211, 26, on, function(sx, sy){ return T.tuft(sx, sy, n ? "#3D7449" : "#6CB060", .8); }).join("");
        /* tea blossom here and there: white, a yellow middle */
        return s + T.scatter(212, 12, on, function(sx, sy){ return circ(sx, sy - 1.4, 1.9, n ? "#B9C4CC" : "#FFFFFF", .7) + circ(sx, sy - 1.4, .7, "#F2C94C"); }).join("");
      },
      props: function(o, on){
        var n = o.night, sn = o.snow, tr = sn ? ["#F7FBFF", "#DCEAF6", "#8A6A5A"] : n ? ["#3A7352", "#2D5E43", "#5E4C48"] : ["#5FAE5E", "#44904E", "#8A5A3A"];
        var bush = sn ? ["#FFFFFF", "#DCEAF6"] : n ? ["#3F8559", "#2E6A49"] : ["#7CC463", "#4C9A50"];
        var list = T.scatter(213, 9, function(sx, sy, x, y){ var d = Math.hypot(x - 5.5, y - 5.5); return on(sx, sy, x, y) && d > 8.4 && (d < 11.9 || d > 17.4); }, function(sx, sy, i, R, x, y){
          var k = i % 3, s;
          if (k === 0) s = ell(sx + 1, sy + .6, 9, 3, "#000", 0, .12) + shadeTree(sx, sy, 1.5, tr, sn);
          else if (k === 1) s = basket(sx, sy, o);
          else s = ell(sx, sy + .6, 8, 2.6, "#000", 0, .12) + FO(T.lumps(sx, sy - 4.6, 6.4, 50 + i, 8, .8), bush[0], 1.2) + F(T.lumps(sx + 1.6, sy - 3.4, 4.2, 60 + i, 7, .8), bush[1], .8) + (sn ? "" : circ(sx - 2, sy - 6.4, 1.3, "#FFFFFF", .6));
          return { x: x, y: y, s: s };
        });
        /* the rows stand in front of everything in the yard */
        return list.concat([{ x: 20, y: 20, s: hedges(o) }]);
      },
      fg: function(o){ return o.night ? T.firefly(96, 206, .4) + T.firefly(310, 212, 1.6) + T.firefly(250, 180, 2.6) : ""; }
    })
  };

  /* ------------------------------------------------------------------ the yard -------------------------------------- */
  /* painted on a cup: a band round it, dots, a stripe at the rim */
  function cupBand(col, a, b){ return function(S, z0, z1){ return F(bandD(S, z0 + (z1 - z0) * a, z0 + (z1 - z0) * b), col); }; }
  function cupDots(col, r){ return function(S, z0, z1){ var s = ""; [[28, .58], [62, .34], [96, .6], [128, .36], [156, .62]].forEach(function(q){ var c = spt(S, q[0], z0 + (z1 - z0) * q[1]); s += ell(c[0], c[1], r * Math.max(.5, Math.sin(q[0] * Math.PI / 180)), r, col, 0); }); return s; }; }
  function cupBoth(a, b){ return function(S, z0, z1){ return a(S, z0, z1) + b(S, z0, z1); }; }
  /* the stack: four cups that don't match, each a little off the one under it (every cup turns with the ones below).
     In a stack a squat cup hides under the saucer above it and the pile reads as rings, so these are tall and narrow,
     on small saucers, with big handles that stick out either side in turn */
  var CUP = { ch: .98, rb: .32, rr: .72, sb: .5, sr: .93, hk: 1.4 }, RISE = 1.05;
  var STACK = [
    { k: 1.16, a: -3, dx: 0, h: 1, c: { body: TEAL[0], shade: TEAL[1], rim: TEAL[2], sau: TEAL[0], sauS: TEAL[1] }, deco: cupDots("#FFFDF6", 1.9) },
    { k: 1.06, a: 7, dx: .1, h: -1, c: { body: PORC[0], shade: PORC[1], rim: "#FFFFFF", sau: PORC[0], sauS: PORC[1] }, deco: cupBand(PLUM[0], .52, .78) },
    { k: .98, a: -8, dx: -.08, h: 1, c: { body: MUST[0], shade: MUST[1], rim: MUST[2], sau: PLUM[0], sauS: PLUM[1] }, deco: cupBand("#FFFDF6", .2, .36) },
    { k: .9, a: 7, dx: .1, h: -1, c: { body: ROSE[0], shade: ROSE[1], rim: ROSE[2], sau: PORC[0], sauS: PORC[1] }, deco: cupDots("#FFFDF6", 1.5) }
  ];
  function stackTop(){ var z = 0, x = 1.8; STACK.forEach(function(q){ z += RISE * q.k; x += q.dx; }); return P(x, 1.8, z); }
  function cupStack(o){
    var build = function(i, x, z){
      if (i >= STACK.length) return "";
      var q = STACK[i], b = P(x + q.dx, 1.8, z), last = i === STACK.length - 1;
      var s = teacup(x + q.dx, 1.8, z, q.k, q.c, { h: q.h, deco: q.deco, tea: last, ch: CUP.ch, rb: CUP.rb, rr: CUP.rr, sb: CUP.sb, sr: CUP.sr, hk: CUP.hk });
      if (last){
        var t = P(x + q.dx, 1.8, z + (CUP.ch + .11) * q.k);
        /* the spoon standing in the top cup, and its steam */
        s += L("M" + f(t[0] + 1.6) + " " + f(t[1] + 1) + " L" + f(t[0] + 8.2) + " " + f(t[1] - 13), 3.4) + L("M" + f(t[0] + 1.6) + " " + f(t[1] + 1) + " L" + f(t[0] + 8.2) + " " + f(t[1] - 13), 1.6, "#D9DFE5") + ell(t[0] + 8.8, t[1] - 14.4, 1.9, 2.5, "#D9DFE5", .9);
        s += o.snow ? ell(t[0] - 2, t[1] - .6, 4.4, 1.6, "#FFFFFF", 0) : steam(t[0] - 3, t[1] - 5, .9);
      }
      return '<g transform="rotate(' + q.a + " " + f(b[0]) + " " + f(b[1]) + ')">' + s + build(i + 1, x + q.dx, z + RISE * q.k) + "</g>";
    };
    return build(0, 1.8, 0);
  }
  /* a garden chair: a square seat on four legs, an arched back with slats on its far side (side "x": the back stands
     along x = x0; "y": along y = y0) */
  function chair(x0, y0, side, o){
    var w = .74, zs = .6, zb = 1.62, wh = o.night ? "#D9D4E0" : "#FFFDF6", sh = o.night ? "#B9B2C4" : "#E6DDCD", s = "";
    var leg = function(x, y){ var a = P(x, y, 0), b = P(x, y, zs); return L(T.seg(a, b), 3.2) + L(T.seg(a, b), 1.5, wh); };
    var on = side === "x" ? function(l){ return onX(x0, l); } : function(l){ return onY(y0, l); }, u0 = side === "x" ? y0 : x0;
    s += leg(x0 + .07, y0 + .07);
    s += FO(D(on(T.archUV(u0, u0 + w, zs, zb, 8))), side === "x" ? sh : wh, 1.4) + F(D(on(T.archUV(u0 + .12, u0 + w - .12, zs + .16, zb - .12, 8))), TEAL[2], o.night ? .5 : .9);
    var sl = ""; [.25, .5, .75].forEach(function(t){ sl += D(on([[u0 + w * t, zs + .16], [u0 + w * t, zb - (t === .5 ? .14 : .26)]]), true) + " "; });
    s += L(sl, 2.6) + L(sl, 1.2, wh) + L(D(on(T.archUV(u0 + .12, u0 + w - .12, zs + .16, zb - .12, 8))), 1);
    s += leg(x0 + w - .07, y0 + .07) + leg(x0 + .07, y0 + w - .07);
    s += box(x0, y0, zs, w, w, .12, { top: TEAL[0], left: TEAL[0], right: TEAL[1] }, { sw: 1.3, si: .8 });
    if (o.snow) s += F(D([[x0 + .1, y0 + .1, zs + .12], [x0 + w - .1, y0 + .1, zs + .12], [x0 + w - .1, y0 + w - .1, zs + .12], [x0 + .1, y0 + w - .1, zs + .12]]), "#FFFFFF", .95);
    return s + leg(x0 + w - .07, y0 + w - .07);
  }
  /* what is on the tiered stand, drawn small: a sandwich cut in a triangle, a wedge of cheese, a strawberry, grapes, an orange slice */
  function sandwich(x, y){ return FO("M" + f(x - 2.8) + " " + f(y) + " l2.8 -4 l2.8 4 z", "#FFF6DC", .7) + L("M" + f(x - 1.9) + " " + f(y - 1.2) + " h3.8", .9, "#6CBA5A") + L("M" + f(x - 1.2) + " " + f(y - 2.2) + " h2.4", .7, ROSE[0]); }
  function cheese(x, y){ return FO("M" + f(x - 2.6) + " " + f(y) + " l5.2 -1.4 v-2.2 l-5.2 1.6 z", "#F5C842", .7) + circ(x + .6, y - 1.4, .5, "#C9971C"); }
  function berry(x, y){ return FO("M" + f(x - 1.7) + " " + f(y - 2.4) + " q1.7 -1.2 3.4 0 q.2 2.6 -1.7 3.6 q-1.9 -1 -1.7 -3.6 z", "#E5484D", .6) + L("M" + f(x - 1) + " " + f(y - 2.8) + " h2", 1.1, "#4F9A52"); }
  function grapes(x, y){ return circ(x - 1.3, y - 1.4, 1.2, "#8E5BB0", .5) + circ(x + 1.1, y - 1.5, 1.2, "#8E5BB0", .5) + circ(x - .1, y - .3, 1.2, "#7A4A9C", .5); }
  function orange(x, y){ return FO("M" + f(x - 2.2) + " " + f(y) + " a2.2 2.2 0 0 1 4.4 0 z", "#F59A3A", .6) + L("M" + f(x) + " " + f(y) + " v-1.8 M" + f(x) + " " + f(y) + " l-1.3 -1.3 M" + f(x) + " " + f(y) + " l1.3 -1.3", .5, "#FFE0B0"); }
  var TB = { x: 1.9, y: 1.9, r: 1.24, z: 1.12 };
  var CLOTH = { x: TB.x, y: TB.y, rf: function(z){ return TB.r + .04 + (TB.z - z) * .12; } };
  /* the ride */
  var RD = { x: 1.8, y: 1.8, r: 1.62, zp: .34 };
  function rpt(r, deg, z){ var c = P(RD.x, RD.y, z || 0), a = deg * Math.PI / 180; return [c[0] + Math.cos(a) * RX(r), c[1] + Math.sin(a) * RY(r)]; }
  function rideCup(deg, c, hs, deco){
    var a = (deg - 45) * Math.PI / 180, x = RD.x + Math.cos(a) * .98, y = RD.y + Math.sin(a) * .98, z = RD.zp, b = P(x, y, z), s = "";
    var S = { x: x, y: y, rf: function(q){ var t = Math.max(0, Math.min(1, (q - z - .07) / .62)); return .3 + .32 * Math.pow(Math.sin(Math.PI / 2 * t), .7); } };
    s += cyl(x, y, z, .48, z + .07, .48, c[2], c[1], c[2], { sw: 1.1, si: .8 });
    var m = lv(S, z + .42), hx = m.x + hs * (m.rx - .8);
    s += tube("M" + f(hx) + " " + f(m.y - 2.8) + " c" + f(hs * 6.6) + " -1.6 " + f(hs * 6.6) + " 6.2 " + f(hs * -.2) + " 5.4", 1.9, c[0], 2.2);
    s += turned(S, z + .07, z + .69, [c[0], c[1], c[2]], { n: 8, sw: 1.4, si: 1, mid: deco ? deco(S, z + .07, z + .69) : "" });
    var t = lv(S, z + .69);
    s += ell(t.x, t.y + .5, t.rx * .82, t.ry * .82, c[3], .9);
    /* the wheel you turn it with */
    s += L("M" + f(t.x) + " " + f(t.y + 1.6) + " v-3", 2.6) + L("M" + f(t.x) + " " + f(t.y + 1.6) + " v-3", 1.1, "#D9DFE5") + ell(t.x, t.y - 1.8, 2.9, 1.6, MUST[0], .9);
    return '<g class="tp-cup" style="transform-origin:' + f(b[0]) + "px " + f(b[1]) + 'px">' + s + "</g>";
  }
  /* a string of pennants from the top of the pole (a) to a post (b) */
  function bunting(a, b, sag){
    var m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag], s = L("M" + f(a[0]) + " " + f(a[1]) + " Q" + f(m[0]) + " " + f(m[1]) + " " + f(b[0]) + " " + f(b[1]), .9, INK, .8), cols = [TEAL[0], MUST[0], ROSE[0], PLUM[0], MUST[0]];
    [.16, .33, .5, .67, .84].forEach(function(t, i){ var u = 1 - t, x = u * u * a[0] + 2 * u * t * m[0] + t * t * b[0], y = u * u * a[1] + 2 * u * t * m[1] + t * t * b[1]; s += FO("M" + f(x - 2) + " " + f(y) + " h4 l-2 4.6 z", cols[i], .7); });
    return s;
  }

  var yard = {
    "teacup-stack": {
      note: "Four teacups that don't match, stacked on their saucers and not quite straight, a spoon in the top one", spot: [3.4, 3.4],
      egg: { n: "The stack of teacups", does: "it wobbles, and a drop of tea jumps out", say: "Whoa, steady! Not a drop spilled. Okay, a few drops." }, anim: "tp-jump 1.5s",
      move: { "": "tp-wiggle 1.5s ease-in-out" },
      draw: function(o){ var c = P(1.8, 1.8, 0); return ell(c[0] + 2, c[1] + 1, 17, 6.2, "#1B2A3A", 0, .12) + cupStack(o); },
      bits: function(){
        var t = stackTop(), s = "";
        [[-7, -7, 1.1], [6, -11, .9], [-1, -15, 1.2], [11, -4, .8]].forEach(function(d){ s += FO("M" + f(t[0] + d[0]) + " " + f(t[1] + d[1] - 3.4 * d[2]) + " q" + f(2.6 * d[2]) + " " + f(3.2 * d[2]) + " 0 " + f(4.6 * d[2]) + " q" + f(-2.6 * d[2]) + " " + f(-1.4 * d[2]) + " 0 " + f(-4.6 * d[2]) + " z", TEA[0], .8); });
        return s + T.dmStar(t[0] - 15, t[1] - 4, 2.6, "#FFFFFF", "") + T.dmStar(t[0] + 16, t[1] - 13, 3, "#FFF3C4", "");
      }
    },
    "tea-table": {
      note: "A round garden table under a cloth: a teapot, two cups and a tiered stand of sandwiches, fruit and cheese, a chair either side", spot: [3.45, 3.45],
      egg: { n: "The garden tea table", does: "steam curls up and a butterfly comes for the fruit", say: "Tea for two! Cucumber sandwiches, fruit and cheese. Pull up a chair." }, anim: "tp-sparks 2.4s ease-out",
      draw: function(o){
        var n = o.night, sn = o.snow, c0 = P(TB.x, TB.y, 0), s = ell(c0[0], c0[1] + 1, 31, 11, "#1B2A3A", 0, .11), i;
        var cl = n ? ["#EDE6DA", "#CFC6B6"] : ["#FFF9EC", "#E6DCC8"];
        s += chair(.12, 2.5, "x", o) + chair(2.5, .12, "y", o);
        /* the table: a foot, a leg, the cloth hanging to a scalloped hem, a band of dots above it */
        s += cyl(TB.x, TB.y, 0, .56, .1, .5, "#FFFDF6", "#E6DDCD", "#FFFDF6", { sw: 1.3 }) + cyl(TB.x, TB.y, .1, .13, .6, .13, "#FFFDF6", "#E6DDCD", "#FFFDF6", { sw: 1.3, open: true });
        var hem = lv(CLOTH, .52), sc = "M" + f(hem.x - hem.rx) + " " + f(hem.y), m = 11;
        for (i = 1; i <= m; i++){ var a = Math.PI * (1 - i / m), am = Math.PI * (1 - (i - .5) / m); sc += " Q" + f(hem.x + Math.cos(am) * (hem.rx + .6)) + " " + f(hem.y + Math.sin(am) * hem.ry + 3.4) + " " + f(hem.x + Math.cos(a) * hem.rx) + " " + f(hem.y + Math.sin(a) * hem.ry); }
        s += FO(sc + " Z", cl[1], 1.2);
        var dots = ""; [20, 42, 64, 86, 108, 130, 152].forEach(function(a){ var q = spt(CLOTH, a, .74); dots += ell(q[0], q[1], 1.5 * Math.max(.5, Math.sin(a * Math.PI / 180)), 1.5, PLUM[0], 0); });
        s += turned(CLOTH, .52, TB.z, [cl[0], cl[1], cl[0]], { n: 4, sw: 1.5, mid: F(bandD(CLOTH, .6, .88), PLUM[2]) + dots });
        var tt = lv(CLOTH, TB.z); s += ell(tt.x, tt.y, tt.rx * .8, tt.ry * .8, "none", 0).replace('fill="none"', 'fill="none" stroke="' + TEAL[0] + '" stroke-width="1.2"');
        if (sn) s += ell(tt.x - 5, tt.y - 1.6, 8, 2.6, "#FFFFFF", 0, .95);
        /* on it: the teapot at the back, a cup by each chair, the tiered stand in front */
        s += miniPot(1.5, 1.42, TB.z, 1.08, [ROSE[0], ROSE[1], ROSE[0], K.gold]);
        s += teacup(1.08, 2.1, TB.z, .36, { body: PORC[0], shade: PORC[1], rim: "#FFFFFF", sau: TEAL[0], sauS: TEAL[1] }, { h: -1, tea: true });
        s += teacup(2.42, 1.2, TB.z, .36, { body: PORC[0], shade: PORC[1], rim: "#FFFFFF", sau: TEAL[0], sauS: TEAL[1] }, { h: 1, tea: true });
        var SX = 2.28, SY = 2.28, tiers = [[TB.z + .1, .56], [TB.z + .56, .42], [TB.z + .98, .29]], top = P(SX, SY, TB.z + 1.42);
        s += L(T.seg(P(SX, SY, TB.z), top), 2.8) + L(T.seg(P(SX, SY, TB.z), top), 1.2, K.gold);
        tiers.forEach(function(q, j){
          var c = P(SX, SY, q[0]), rx = RX(q[1]), ry = RY(q[1]);
          s += ell(c[0], c[1] + 1.1, rx, ry, K.goldShade, 1) + ell(c[0], c[1], rx, ry, "#FFFDF6", 1) + ell(c[0], c[1], rx * .72, ry * .72, "#F1E9DA", 0);
          if (j === 0) s += sandwich(c[0] - 4.4, c[1] + 1.2) + sandwich(c[0] + .4, c[1] + 2.8) + sandwich(c[0] + 4.6, c[1] + .8) + cheese(c[0] - .6, c[1] - 1.2);
          else if (j === 1) s += cheese(c[0] - 2.8, c[1] + 1.4) + grapes(c[0] + 1.6, c[1] + 2) + orange(c[0] + 3, c[1] - .4);
          else s += berry(c[0] - 1.5, c[1] + 2) + berry(c[0] + 1.7, c[1] + 1.6);
        });
        s += L("M" + f(top[0]) + " " + f(top[1]) + " m-2 -2.2 a2 2.2 0 1 0 4 0 a2 2.2 0 1 0 -4 0", 2.6) + L("M" + f(top[0]) + " " + f(top[1]) + " m-2 -2.2 a2 2.2 0 1 0 4 0 a2 2.2 0 1 0 -4 0", 1.1, K.gold);
        return s;
      },
      bits: function(){
        var a = P(1.5, 1.42, TB.z + .8), b = P(2.28, 2.28, TB.z + 1.5), s = steam(a[0] + 8, a[1] - 6, .8);
        /* the butterfly */
        s += FO("M" + f(b[0] + 9) + " " + f(b[1] - 6) + " q-6.4 -6 -7 .4 q.6 4 7 -.4 z M" + f(b[0] + 9) + " " + f(b[1] - 6) + " q6.4 -6 7 .4 q-.6 4 -7 -.4 z", MUST[0], .9) + L("M" + f(b[0] + 9) + " " + f(b[1] - 8) + " v4.4", 1.3);
        return s;
      }
    },
    "teacup-ride": {
      note: "A little fairground ride: three giant teacups on a striped turntable, a teapot on top of the pole, pennants and a gate", spot: [3.5, 3.5],
      egg: { n: "The spinning teacup ride", does: "the turntable spins and the cups whirl", say: "Round and round! I only get dizzy when I skip flossing." }, anim: "tp-pop 3.2s",
      move: { ".tp-spin": "tp-spin 1.6s linear 2", ".tp-cup": "tp-wiggle 1.6s ease-in-out 2" },
      draw: function(o){
        var n = o.night, sn = o.snow, c0 = P(RD.x, RD.y, 0), s = ell(c0[0] + 2, c0[1] + 1.4, RX(RD.r) + 5, RY(RD.r) + 2.4, "#1B2A3A", 0, .12), i;
        var cream = n ? "#EDE6DA" : "#FFF9EC";
        /* the turntable: its skirt with a mustard line, its top striped in wedges (they turn) */
        s += cyl(RD.x, RD.y, 0, RD.r, RD.zp, RD.r, PLUM[0], PLUM[1], cream, { sw: 1.8 });
        var sk = P(RD.x, RD.y, RD.zp * .5); s += L("M" + f(sk[0] - RX(RD.r)) + " " + f(sk[1]) + " A" + f(RX(RD.r)) + " " + f(RY(RD.r)) + " 0 0 0 " + f(sk[0] + RX(RD.r)) + " " + f(sk[1]), 1.4, MUST[0]);
        var wedges = "", R0 = RD.r - .1;
        for (i = 0; i < 12; i++){ var a0 = i * Math.PI / 6, a1 = (i + 1) * Math.PI / 6; wedges += '<path d="M0 0 L' + f3(Math.cos(a0) * R0) + " " + f3(Math.sin(a0) * R0) + " A" + R0 + " " + R0 + " 0 0 1 " + f3(Math.cos(a1) * R0) + " " + f3(Math.sin(a1) * R0) + ' Z" fill="' + (i % 2 ? cream : TEAL[0]) + '" stroke="' + INK + '" stroke-width=".6"/>'; }
        s += T.spinner([RD.x, RD.y, RD.zp], [1, 0, 0], [0, 1, 0], wedges + '<circle cx="0" cy="0" r="' + R0 + '" fill="none" stroke="' + INK + '" stroke-width="1"/>');
        if (sn) s += ell.apply(null, P(RD.x - .5, RD.y - .5, RD.zp).concat([9, 3.2, "#FFFFFF", 0, .95]));
        /* the two cups at the back */
        s += rideCup(214, [MUST[0], MUST[1], MUST[2], "#8A6418"], -1, cupBand("#FFFDF6", .52, .74));
        s += rideCup(326, [ROSE[0], ROSE[1], ROSE[2], "#9A4A62"], 1, cupDots("#FFFDF6", 1.5));
        /* the hub, the striped pole, the teapot on top */
        s += cyl(RD.x, RD.y, RD.zp, .44, RD.zp + .2, .36, MUST[0], MUST[1], MUST[2], { sw: 1.3 });
        s += cyl(RD.x, RD.y, RD.zp + .2, .14, 2.5, .14, cream, "#D9CDB8", cream, { sw: 1.4, open: true });
        var pb = P(RD.x, RD.y, RD.zp + .2), ptp = P(RD.x, RD.y, 2.5), st = "", yy;
        for (yy = pb[1] - 2.4; yy > ptp[1] + 2; yy -= 4.6) st += "M" + f(pb[0] - 1.9) + " " + f(yy) + " l3.8 -2.2 ";
        s += L(st, 1.7, PLUM[0]);
        s += cyl(RD.x, RD.y, 2.46, .4, 2.56, .4, MUST[0], MUST[1], MUST[2], { sw: 1.2 }) + miniPot(RD.x, RD.y, 2.56, 1.35, [TEAL[0], TEAL[1], TEAL[0], K.gold]);
        var pt = P(RD.x, RD.y, 2.56 + .62 * 1.35); if (sn) s += ell(pt[0], pt[1] - 4.6, 3.6, 1.3, "#FFFFFF", 0); else s += steam(pt[0] + 9.4, pt[1] - 3, .62);
        /* a post either side, pennants strung to them from the pole */
        [180, 0].forEach(function(dg){
          var a = rpt(1.5, dg, RD.zp), b = [a[0], a[1] - 1.5 * U];
          s += L(T.seg(a, b), 3.4) + L(T.seg(a, b), 1.6, cream) + circ(b[0], b[1] - 1.6, 2.3, n ? K.litHot : MUST[0], 1) + bunting([ptp[0], ptp[1] - 1], [b[0], b[1] + .6], 7);
        });
        /* the cup in front */
        s += rideCup(90, [TEAL[0], TEAL[1], TEAL[2], "#256E68"], 1, cupBoth(cupBand(PLUM[0], .56, .78), cupDots("#FFFDF6", 1.2)));
        /* the rail on the right, and the gate on the left under its arch, a stone step below it */
        var rail = [-6, 18, 42, 64], rd = "";
        rail.forEach(function(dg){ var a = rpt(1.52, dg, RD.zp), b = rpt(1.52, dg, RD.zp + .56); s += L(T.seg(a, b), 2.8) + L(T.seg(a, b), 1.2, cream); });
        var r0 = rpt(1.52, rail[0], RD.zp + .56), r1 = rpt(1.52, rail[3], RD.zp + .56);
        rd = "M" + f(r0[0]) + " " + f(r0[1]) + " A" + f(RX(1.52)) + " " + f(RY(1.52)) + " 0 0 1 " + f(r1[0]) + " " + f(r1[1]);
        s += tube(rd, 1.4, MUST[0], 1.8);
        var g0 = rpt(1.52, 118, RD.zp), g1 = rpt(1.52, 154, RD.zp), h0 = [g0[0], g0[1] - .78 * U], h1 = [g1[0], g1[1] - .78 * U];
        s += FO(D2([rpt(1.7, 120, 0), rpt(1.7, 152, 0), rpt(2.08, 148, 0), rpt(2.08, 124, 0)]), "#B9B2A6", 1.1) + FO(D2([rpt(1.7, 120, .13), rpt(1.7, 152, .13), rpt(2.08, 148, .13), rpt(2.08, 124, .13)]), sn ? "#FFFFFF" : "#E7DCC8", 1.1);
        var pk = ""; [.2, .4, .6, .8].forEach(function(t){ var x = g0[0] + (g1[0] - g0[0]) * t, y = g0[1] + (g1[1] - g0[1]) * t; pk += "M" + f(x) + " " + f(y - .8) + " v-5.4 "; });
        s += L(pk, 2.6) + L(pk, 1.1, cream) + tube("M" + f(g0[0]) + " " + f(g0[1] - 4.6) + " L" + f(g1[0]) + " " + f(g1[1] - 4.6), 1.1, cream, 1.6);
        s += L(T.seg(g0, h0), 3.6) + L(T.seg(g0, h0), 1.8, PLUM[0]) + L(T.seg(g1, h1), 3.6) + L(T.seg(g1, h1), 1.8, PLUM[0]);
        s += tube("M" + f(h0[0]) + " " + f(h0[1]) + " Q" + f((h0[0] + h1[0]) / 2) + " " + f((h0[1] + h1[1]) / 2 - 10) + " " + f(h1[0]) + " " + f(h1[1]), 1.8, PLUM[0], 2);
        s += T.tinyTooth((h0[0] + h1[0]) / 2, (h0[1] + h1[1]) / 2 - 7.4, .5, "#FFFDF6");
        return s;
      },
      lights: function(){ var a = rpt(1.5, 180, RD.zp), b = rpt(1.5, 0, RD.zp); return T.glowAt(a[0], a[1] - 1.5 * U - 1.6, 8) + T.glowAt(b[0], b[1] - 1.5 * U - 1.6, 8); },
      bits: function(){
        var c = P(RD.x, RD.y, 1.0), w = "M" + f(c[0] - 27) + " " + f(c[1] - 4) + " q-5 7 2 13 M" + f(c[0] - 32) + " " + f(c[1] - 8) + " q-7 11 3 20 M" + f(c[0] + 27) + " " + f(c[1] + 3) + " q5 -7 -2 -13 M" + f(c[0] + 32) + " " + f(c[1] + 7) + " q7 -11 -3 -20";
        return L(w, 1.8, "#FFFFFF", .95) + L(w, .7, INK, .5) + T.dmStar(c[0] - 20, c[1] - 24, 3, "#FFF3C4", "") + T.dmStar(c[0] + 22, c[1] - 30, 2.6, "#FFFFFF", "");
      }
    }
  };

  /* ------------------------------------------------------------------ the outfits ----------------------------------- */
  var RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  function ln(d, c, w, op){ return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" ' + RJ + (op ? ' opacity="' + op + '"' : "") + "/>"; }
  function pr(d, fill, st){ return '<path d="' + d + '" fill="' + fill + '" ' + (st || O4) + " " + RJ + "/>"; }
  /* the tea cozy: a knitted dome in stripes, pulled down over him, with a hole for his face. Worked out in its own
     flat space (x, v), then every row sags a little in the middle (the knit follows his round head). W: its half
     width at each row; H: the face hole's */
  var cozy = (function(){
    var W = function(v){ return v < 58 ? 61 * Math.sqrt(Math.max(0, 1 - Math.pow((58 - v) / 56, 2))) : 61 - 3 * Math.pow((v - 58) / 70, 2); };
    var H = function(v){ var t = (v - 86) / 30; return t * t >= 1 ? 0 : 43 * Math.sqrt(1 - t * t); };
    var sag = function(x){ var t = (x - 100) / 60; return 6 * (1 - Math.min(1, t * t)); };
    var pt = function(x, v){ return f(x) + " " + f(v + sag(x)); };
    var across = function(xa, xb, v){ var out = []; for (var i = 0; i <= 6; i++) out.push(pt(xa + (xb - xa) * i / 6, v)); return out; };
    var edge = function(fn, sg, va, vb){ var out = []; for (var i = 0; i <= 8; i++){ var v = va + (vb - va) * i / 8; out.push(pt(100 + sg * fn(v), v)); } return out; };
    var inner = function(v){ var h = H(v); return h > 0 ? h : -.5; };
    var piece = function(va, vb, sg){ return "M" + edge(W, sg, va, vb).concat(across(100 + sg * W(vb), 100 + sg * inner(vb), vb), edge(inner, sg, vb, va), across(100 + sg * inner(va), 100 + sg * W(va), va)).join(" L") + " Z"; };
    var cols = [PLUM[0], "#FFF6E3", TEAL[0], MUST[0]], lines = [PLUM[2], "#E6D8BC", TEAL[2], MUST[2]], bounds = [2, 19, 34, 49, 64, 79, 94, 108, 120], s = "", i;
    for (i = 0; i < bounds.length - 1; i++){
      var va = bounds[i], vb = bounds[i + 1], vm = (va + vb) / 2, c = cols[i % 4];
      s += '<path d="' + piece(va, vb, -1) + '" fill="' + c + '"/><path d="' + piece(va, vb, 1) + '" fill="' + c + '"/>';
      /* a row of stitches along the middle of the stripe, either side of the hole */
      [-1, 1].forEach(function(sg){ if (W(vm) - inner(vm) > 12) s += '<path d="M' + across(100 + sg * (W(vm) - 5), 100 + sg * (Math.max(0, inner(vm)) + (inner(vm) > 0 ? 8 : 0)), vm).join(" L") + '" fill="none" stroke="' + lines[i % 4] + '" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="0.1 6.4"/>'; });
    }
    /* the ribbed hem, the shaded side */
    s += '<path d="' + piece(120, 129, -1) + '" fill="#FFF6E3"/><path d="' + piece(120, 129, 1) + '" fill="#FFF6E3"/>' + '<path d="M' + across(100 - W(124.5) + 3, 100 + W(124.5) - 3, 124.5).join(" L") + '" fill="none" stroke="#D9C7A4" stroke-width="7" stroke-linecap="butt" stroke-dasharray="1.6 4.6"/>';
    s += ln("M" + across(100 - W(120), 100 + W(120), 120).join(" L"), INK, 2.2);
    var shd = []; for (i = 0; i <= 12; i++){ var v = 12 + (129 - 12) * i / 12; shd.push(pt(100 + W(v), v)); } for (i = 12; i >= 0; i--){ var v2 = 12 + (129 - 12) * i / 12; shd.push(pt(100 + W(v2) * .74, v2)); }
    s += '<path d="M' + shd.join(" L") + ' Z" fill="#4A2F5E" opacity=".17"/>';
    var out = "M" + edge(W, -1, 2, 129).concat(across(100 - W(129), 100 + W(129), 129), edge(W, 1, 129, 2)).join(" L") + " Z";
    s += '<path d="' + out + '" fill="none" ' + O4 + " " + RJ + "/>";
    /* the ribbed band round the face hole */
    var ring = []; for (i = 0; i < 40; i++){ var a = i / 40 * Math.PI * 2; ring.push(pt(100 + Math.cos(a) * 43, 86 + Math.sin(a) * 30)); }
    var rd = "M" + ring.join(" L") + " Z";
    s += ln(rd, INK, 10.4) + ln(rd, "#FFF6E3", 5.8) + '<path d="' + rd + '" fill="none" stroke="#D9C7A4" stroke-width="5.8" stroke-linecap="butt" stroke-dasharray="1.4 4.4"/>';
    s += ln("M62 30 Q70 16 88 11", "#FFFFFF", 3, .5);
    /* the pom-pom */
    var pom = pr(T.lumps(100, -6, 15.5, 7, 11, 1), MUST[0], O3) + ln("M92 -12 l-3 -4 M100 -15 v-5 M108 -12 l3 -4 M89 -4 l-5 -1 M111 -4 l5 -1 M95 2 l-2 4 M105 2 l2 4", MUST[1], 2) + ln("M93 -12 Q97 -17 104 -16", "#FFFFFF", 2.4, .6);
    return pom + s;
  })();
  var outfits = {
    "teacup-hat": {
      note: "A teal teacup and its saucer, tipped on his head like a little hat, a tea bag's blank tag hanging over the rim",
      top: '<g transform="rotate(-9 100 40)">' +
        /* the saucer, the cup's handle behind the cup, the cup, the tea in it */
        '<ellipse cx="100" cy="41" rx="52" ry="11.5" fill="' + TEAL[1] + '" ' + O4 + '/><ellipse cx="100" cy="38.6" rx="50" ry="10" fill="' + TEAL[0] + '" ' + O2 + '/><ellipse cx="100" cy="38" rx="33" ry="6" fill="' + TEAL[1] + '" opacity=".5"/>' +
        ln("M131 2 C152 -2 156 24 127 26", INK, 11) + ln("M131 2 C152 -2 156 24 127 26", TEAL[0], 5.6) +
        pr("M64 -6 C64 16 72 32 86 37 Q100 41 114 37 C128 32 136 16 136 -6 Z", TEAL[0]) +
        '<path d="M118 -6 L136 -6 C136 16 128 32 114 37 Q110 38.4 106 39 C118 30 122 12 118 -6 Z" fill="' + TEAL[1] + '"/>' +
        '<path d="M65.6 6 Q100 17 134.4 6 L133 13 Q100 24 67 13 Z" fill="' + MUST[0] + '"/>' +
        '<circle cx="80" cy="25" r="3" fill="#FFFDF6"/><circle cx="100" cy="30" r="3" fill="#FFFDF6"/><circle cx="119" cy="25" r="2.6" fill="#FFFDF6"/>' +
        '<path d="M64 -6 C64 16 72 32 86 37 Q100 41 114 37 C128 32 136 16 136 -6" fill="none" ' + O4 + " " + RJ + "/>" +
        '<ellipse cx="100" cy="-6" rx="36" ry="8.6" fill="' + TEAL[2] + '" ' + O4 + '/><ellipse cx="100" cy="-5" rx="30" ry="6" fill="' + TEA[0] + '" ' + O2 + "/>" +
        ln("M82 -6.6 Q92 -9.6 104 -9", "#FFFFFF", 2, .6) + ln("M71 4 Q72 18 80 27", "#FFFFFF", 3, .55) +
        /* the tea bag's string over the rim, and its tag: blank */
        ln("M78 -6 C70 -10 60 -6 58 6 L57 16", INK, 3.4) + ln("M78 -6 C70 -10 60 -6 58 6 L57 16", "#FFFDF6", 1.4) +
        '<g transform="rotate(8 57 26)">' + pr("M49 16 h16 v20 h-16 z", MUST[2], O3) + '<path d="M49 16 h16 v5 h-16 z" fill="' + PLUM[0] + '"/>' + pr("M49 16 h16 v20 h-16 z", "none", O3) + '<circle cx="57" cy="18.6" r="1.3" fill="' + INK + '"/></g>' +
        "</g>" +
        /* a wisp of steam */
        ln("M92 -24 q-4 -4.6 0 -9.2 q4 -4.6 0 -9.2", "#DCE8F0", 3.2, .9) + ln("M106 -22 q-3.4 -4 0 -8 q3.4 -4 0 -8", "#DCE8F0", 2.8, .9),
      say: ["One lump or two? Neither. I'm a tooth.", "A cup on my head keeps my thoughts warm.", "Pinkies up! Well. I don't have pinkies."]
    },
    "tea-cozy": {
      note: "A knitted tea cozy worn as a sweater and a hat in one: plum, cream, teal and mustard stripes, a pom-pom on top, his face through the hole",
      top: cozy,
      say: ["Snug as a pot of oolong, and just as warm.", "A cozy keeps the tea hot. I keep my enamel cool.", "Knit one, purl one, brush for two minutes."]
    },
    "hatter-hat": {
      note: "A tall, crooked teal top hat with a wide plum band and a blank card tucked in it, a big spotted bow tie and a plum coat collar",
      face: /* the coat's collar, its lapels, a button; then the bow tie over them */
        pr("M50.6 112 Q63 108 78 114 L99 143 L99 158 Q80 157 65 144 Q60 133 53.4 132 Q50.4 122 50.6 112 Z", PLUM[1], O3) + pr("M149.4 112 Q137 108 122 114 L101 143 L101 158 Q120 157 135 144 Q140 133 146.6 132 Q149.6 122 149.4 112 Z", PLUM[1], O3) +
        pr("M78 114 L66 121 L83 134 L99 145 Z", PLUM[0], O2) + pr("M122 114 L134 121 L117 134 L101 145 Z", PLUM[0], O2) +
        '<circle cx="100" cy="153" r="2.6" fill="' + MUST[0] + '" stroke="' + INK + '" stroke-width="1.2"/>' +
        pr("M96 134 C87 121 72 115 60 118 C55.6 126 55.6 142 60 150 C72 153 87 147 96 136 Z", MUST[0], O3) + pr("M104 134 C113 121 128 115 140 118 C144.4 126 144.4 142 140 150 C128 153 113 147 104 136 Z", MUST[0], O3) +
        ln("M89 129 Q82 135 89 141 M111 129 Q118 135 111 141", MUST[1], 2.2) +
        '<circle cx="66" cy="126" r="2.6" fill="' + PLUM[0] + '"/><circle cx="72" cy="140" r="2.6" fill="' + PLUM[0] + '"/><circle cx="79" cy="128" r="2.2" fill="' + PLUM[0] + '"/><circle cx="134" cy="126" r="2.6" fill="' + PLUM[0] + '"/><circle cx="128" cy="140" r="2.6" fill="' + PLUM[0] + '"/><circle cx="121" cy="128" r="2.2" fill="' + PLUM[0] + '"/>' +
        pr("M94 126 H106 Q109 126 109 129 V141 Q109 144 106 144 H94 Q91 144 91 141 V129 Q91 126 94 126 Z", PLUM[0], O3) + ln("M95.6 130 V140", PLUM[2], 2),
      top: '<g transform="rotate(-5 100 44)">' +
        /* the brim, the crooked crown flaring to its top, the crease where it leans */
        '<ellipse cx="100" cy="44" rx="64" ry="12.5" fill="' + TEAL[1] + '" ' + O4 + '/><ellipse cx="100" cy="42" rx="46" ry="7.4" fill="#236E68"/>' +
        pr("M68 42 C64 24 71 8 58 -18 Q98 -36 144 -25 C135 0 130 20 132 42 Q100 51 68 42 Z", TEAL[0]) +
        '<path d="M124 -28 Q134 -27 144 -25 C135 0 130 20 132 42 Q124 45 116 46.4 C118 26 114 2 124 -28 Z" fill="' + TEAL[1] + '" opacity=".75"/>' +
        ln("M66.4 12 Q98 21 131.6 8", TEAL[1], 2.4) +
        pr("M58 -18 Q98 -36 144 -25 Q104 -9 58 -18 Z", TEAL[2], O3) +
        /* the card tucked in the band: blank */
        '<g transform="rotate(-12 84 14)">' + pr("M75 -3 h17 v26 h-17 z", "#FFFDF6", O3) + ln("M78.4 .6 h10.2 v19 h-10.2 z", PLUM[2], 1.4) + "</g>" +
        pr("M67 21 Q100 31 131.2 19 L132 42 Q100 51 68 42 Z", PLUM[0], O3) + ln("M67.2 26.6 Q100 36.6 131.4 24.6", MUST[0], 2.6) +
        '<path d="M119 23.4 Q126 21.6 131.2 19 L132 42 Q126 44.4 119 46 Z" fill="' + PLUM[1] + '" opacity=".7"/>' +
        /* a patch, sewn on */
        pr("M104 -5 l15 -2 l2 13 l-15 2 z", MUST[0], O2) + ln("M107 -2.6 l9.6 9 M116 -4.4 l-7.6 12", INK, 1.5) +
        '<path d="M68 42 C64 24 71 8 58 -18 M144 -25 C135 0 130 20 132 42" fill="none" ' + O4 + " " + RJ + "/>" +
        ln("M40 49 Q100 67 160 49", "#236E68", 2.6) + ln("M70 -8 Q74 6 72 18", "#FFFFFF", 3, .55) +
        "</g>",
      say: ["Tea time is any time. Brushing time is twice a day, sharp.", "Mad about hats. Madder about flossing.", "The card in my hat is blank. I'm saving it for your exam score."]
    }
  };

  return { k: "teaparty", homes: homes, scenes: scenes, yard: yard, outfits: outfits };
}
