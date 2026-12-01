/* The Library collection of Timmy's place (tools/figures/site/sets.mjs COLLECTIONS lists its eight pieces; the shop's
   catalog has the same rows). One self-contained function: the build hands it the kit's tools (place.mjs, TOOLS) and
   pastes its source into the files that draw it, so it may use nothing from outside itself but T. Structure:
   packs/thanksgiving.mjs.

   - home:    book-house, a house built of giant hardbacks: three thick courses of books laid flat and turned crosswise, so each
              wall shows colored spines (raised bands, a blank label) in one course and page edges between their covers
              in the next; the door is a book cover with gold corners, a round window and a ribbon bookmark for a pull;
              the roof is one big book laid open, face down, its pages showing at the eaves and across the gable end,
              a gold tooth pressed into its cover, a bookmark hanging from its spine and a chimney of stacked books.
   - scene:   popup-valley, the land as a pop-up storybook: paper-cut hills in layers, each with its white cut edge and
              the shadow it throws on the sheet behind, a pop-up castle on its tab, paper trees on tabs, the sun (the
              moon at night) on a paper disc on a stick, clouds and stars on sticks, and the hill lying on the pages of
              the open book, with a pull tab at the bottom.
   - yard:    reading-chair (Uncommon), globe (Rare), book-tower (Epic).
   - outfits: reading-glasses (Common), bookworm (Uncommon), owl-hood (Rare).
   Books show blank bars and shapes, never letters. Never sugar (Timmy is a tooth; the tea has none). No ids, gradients,
   filters, text, images or emoji: flat fills and ink outlines. */
export function pack(T){
  var K = T.K, P = T.P, D = T.D, D2 = T.D2, f = T.f, F = T.F, O = T.O, L = T.L, FO = T.FO, G = T.G, circ = T.circ, ell = T.ell, box = T.box, cyl = T.cyl, INK = T.INK, U = T.U;
  var p = T.p, O2 = T.O2, O3 = T.O3, O4 = T.O4, onY = T.onY, onX = T.onX, rectUV = T.rectUV, RX = T.RX, RY = T.RY;
  /* book cloth: the cover seen from above, the side turned left (lit), the side turned right (in shade) */
  var BK = {
    red:     { t: "#EE8683", c: "#D8504D", s: "#A9383B" },
    blue:    { t: "#7FAEE2", c: "#3F7FC4", s: "#2C5C96" },
    green:   { t: "#86CC9C", c: "#4FA36A", s: "#357A4C" },
    mustard: { t: "#F6D67C", c: "#E5B13A", s: "#B9861E" },
    purple:  { t: "#B6A0E4", c: "#8A6CC8", s: "#63489C" },
    teal:    { t: "#7FD0CE", c: "#3AA6A6", s: "#257A7C" },
    orange:  { t: "#F8B98A", c: "#EE8A45", s: "#C0622A" },
    pink:    { t: "#F2ABC4", c: "#E07A9E", s: "#B55478" }
  };
  var PG = { c: "#FFF8E7", s: "#EADFC6", l: "#CDBE9C" }, GOLD = "#F2C94C", GOLDS = "#C9971C";
  function mix(a, b, t){ var o = "#"; for (var i = 1; i < 7; i += 2){ var x = parseInt(a.substr(i, 2), 16), y = parseInt(b.substr(i, 2), 16), v = Math.round(x + (y - x) * t).toString(16); o += v.length < 2 ? "0" + v : v; } return o; }
  function m3(n){ return Math.round(n * 1000) / 1000; }
  /* a drawing laid on any plane: inner is drawn in pixels round 0 0, c is that point on the yard, u points to its right
     and v down it (unit vectors) */
  function flat(c, u, v, inner){
    var o = P(c[0], c[1], c[2]), a = P(c[0] + u[0] / U, c[1] + u[1] / U, c[2] + u[2] / U), b = P(c[0] + v[0] / U, c[1] + v[1] / U, c[2] + v[2] / U);
    return '<g transform="matrix(' + [a[0] - o[0], a[1] - o[1], b[0] - o[0], b[1] - o[1], o[0], o[1]].map(m3).join(" ") + ')">' + inner + "</g>";
  }
  /* a little molar, drawn round 0 0, about 2r tall */
  function toothD(r){
    var k = r / 5.4, q = function(a, b){ return f(a * k) + " " + f((b + .45) * k); };
    return "M" + q(-4, -3.1) + " C" + q(-4, -5.7) + " " + q(-1.3, -6) + " " + q(0, -4.7) + " C" + q(1.3, -6) + " " + q(4, -5.7) + " " + q(4, -3.1) + " C" + q(4, -.5) + " " + q(3, .7) + " " + q(2.75, 3.7) +
      " C" + q(2.6, 5.1) + " " + q(1.2, 5.1) + " " + q(1.05, 3.7) + " L" + q(.8, 2) + " C" + q(.6, 1.2) + " " + q(-.6, 1.2) + " " + q(-.8, 2) + " L" + q(-1.05, 3.7) + " C" + q(-1.2, 5.1) + " " + q(-2.6, 5.1) + " " + q(-2.75, 3.7) + " C" + q(-3, .7) + " " + q(-4, -.5) + " " + q(-4, -3.1) + " Z";
  }

  /* ------------------------------------------------------------------ books ------------------------------------------ */
  /* on a wall turned left (face "y": y = plane, u = x) or right (face "x": x = plane, u = y) */
  function fq(face, plane, u0, u1, v0, v1){ return D((face === "y" ? onY : onX)(plane, rectUV(u0, u1, v0, v1))); }
  function fl(face, plane, pts, closed){ return D((face === "y" ? onY : onX)(plane, pts), !closed); }
  /* a book's spine: its cloth, raised bands near both ends, and a blank label, a diamond or two bars in the middle */
  function spineFace(face, plane, u0, u1, v0, v1, col, kind){
    var c = face === "y" ? col.c : col.s, w = u1 - u0, h = v1 - v0, um = (u0 + u1) / 2, e = Math.min(.42, w * .13), lw = Math.min(.5, w * .2);
    var s = FO(fq(face, plane, u0, u1, v0, v1), c, 1.3), bands = w > 1.3 ? [u0 + e, u0 + e + .13, u1 - e, u1 - e - .13] : [u0 + e, u1 - e];
    bands.forEach(function(u){ s += L(fl(face, plane, [[u, v0 + .04], [u, v1 - .04]]), 1.1, GOLD); });
    if (kind === 1) s += FO(fq(face, plane, um - lw, um + lw, v0 + h * .24, v1 - h * .24), PG.c, .8) + L(fl(face, plane, [[um - lw * .62, v0 + h * .5], [um + lw * .62, v0 + h * .5]]), 1.2, col.s);
    else if (kind === 2) s += FO(fl(face, plane, [[um - lw * .5, v0 + h * .5], [um, v1 - h * .2], [um + lw * .5, v0 + h * .5], [um, v0 + h * .2]], true), GOLD, .8);
    else if (kind === 3) s += L(fl(face, plane, [[um - lw, v0 + h * .64], [um + lw, v0 + h * .64]]) + fl(face, plane, [[um - lw * .6, v0 + h * .38], [um + lw * .6, v0 + h * .38]]), 1.3, GOLD);
    return s + L(fl(face, plane, [[u0 + .07, v1 - .07], [u1 - .07, v1 - .07]]), .8, "#FFFFFF", .35);
  }
  /* the page edges between a book's two covers; spineAt: which end of the face the spine's own thickness shows at */
  function pagesFace(face, plane, u0, u1, v0, v1, col, spineAt){
    var lit = face === "y", c = lit ? col.c : col.s, h = v1 - v0, ct = Math.min(.14, h * .16), s = F(fq(face, plane, u0, u1, v0, v1), lit ? PG.c : PG.s), i;
    for (i = 1; i <= 3; i++) s += L(fl(face, plane, [[u0 + .04, v0 + ct + (h - 2 * ct) * i / 4], [u1 - .04, v0 + ct + (h - 2 * ct) * i / 4]]), .7, PG.l, .9);
    s += F(fq(face, plane, u0, u1, v0, v0 + ct), c) + F(fq(face, plane, u0, u1, v1 - ct, v1), c);
    if (spineAt === "hi") s += F(fq(face, plane, u1 - Math.min(.16, (u1 - u0) * .2), u1, v0, v1), c);
    if (spineAt === "lo") s += F(fq(face, plane, u0, u0 + Math.min(.16, (u1 - u0) * .2), v0, v1), c);
    return s + O(fq(face, plane, u0, u1, v0, v1), 1.3);
  }
  /* a book lying flat, square to the yard: sp says which wall its spine is on ("y": the one turned left) */
  function abook(x, y, z, w, d, h, col, sp, kind){
    var s = FO(D([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]]), col.t, 1.3);
    if (sp === "y") s += pagesFace("x", x + w, y, y + d, z, z + h, col, "hi") + spineFace("y", y + d, x, x + w, z, z + h, col, kind);
    else s += pagesFace("y", y + d, x, x + w, z, z + h, col, "hi") + spineFace("x", x + w, y, y + d, z, z + h, col, kind);
    return s;
  }
  /* a book lying flat, turned by ang: its two walls you see are shaded by how far each turns from the light; its spine
     is on whichever long side shows (pagesOut: its fore-edge there instead) */
  function rbook(cx, cy, z, w, d, h, ang, col, kind, pagesOut, topDeco){
    var ca = Math.cos(ang), sa = Math.sin(ang), hw = w / 2, hd = d / 2, i, s = "";
    var c = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]].map(function(q){ return [cx + q[0] * ca - q[1] * sa, cy + q[0] * sa + q[1] * ca]; });
    var nrm = function(k){ var a = c[k], b = c[(k + 1) % 4], ex = b[0] - a[0], ey = b[1] - a[1], l = Math.sqrt(ex * ex + ey * ey); return [ey / l, -ex / l]; };
    var n0 = nrm(0), spine = n0[0] + n0[1] > 0 ? 0 : 2;
    for (i = 0; i < 4; i++){
      var n = nrm(i); if (n[0] + n[1] <= .14) continue;
      var a = c[i], b = c[(i + 1) % 4], t = Math.max(0, Math.min(1, .5 + (n[0] - n[1]) * .5)), cc = mix(col.c, col.s, t);
      var pt = function(q, v){ return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, z + h * v]; }, quad = function(q0, q1, v0, v1){ return D([pt(q0, v0), pt(q1, v0), pt(q1, v1), pt(q0, v1)]); };
      if (i === spine && !pagesOut){
        s += FO(quad(0, 1, 0, 1), cc, 1.3);
        [.09, .15, .85, .91].forEach(function(q){ s += L(D([pt(q, .08), pt(q, .92)], true), 1.1, GOLD); });
        if (kind === 1) s += FO(quad(.36, .64, .24, .76), mix(PG.c, PG.s, t), .8) + L(D([pt(.42, .5), pt(.58, .5)], true), 1.2, cc);
        else if (kind === 2) s += FO(D([pt(.44, .5), pt(.5, .82), pt(.56, .5), pt(.5, .18)]), GOLD, .8);
        else if (kind === 3) s += L(D([pt(.36, .64), pt(.64, .64)], true) + D([pt(.42, .36), pt(.58, .36)], true), 1.3, GOLD);
        s += L(D([pt(.04, .9), pt(.96, .9)], true), .8, "#FFFFFF", .35);
      } else {
        s += F(quad(0, 1, 0, 1), mix(PG.c, PG.s, t));
        [.32, .5, .68].forEach(function(v){ s += L(D([pt(.03, v), pt(.97, v)], true), .7, PG.l, .9); });
        s += F(quad(0, 1, 0, .15), cc) + F(quad(0, 1, .85, 1), cc);
        if (i % 2 && !pagesOut){ var near = (i + 1) % 4 === spine ? 1 : 0; s += F(quad(near ? .9 : 0, near ? 1 : .1, 0, 1), cc); }
        s += O(quad(0, 1, 0, 1), 1.3);
      }
    }
    var top = c.map(function(q){ return [q[0], q[1], z + h]; });
    s += FO(D(top), col.t, 1.3);
    if (topDeco){
      var ins = function(a, b){ return [cx + a * hw * ca - b * hd * sa, cy + a * hw * sa + b * hd * ca, z + h]; };
      s += L(D([ins(-.8, -.74), ins(.8, -.74), ins(.8, .74), ins(-.8, .74)]), .9, GOLD) + FO(D([ins(-.4, -.3), ins(.4, -.3), ins(.4, .1), ins(-.4, .1)]), PG.c, .8) + L(D([ins(-.24, -.1), ins(.24, -.1)], true), 1.1, col.s);
    }
    return s;
  }

  /* ------------------------------------------------------------------ the home: a house of books ---------------------- */
  var homes = {
    "book-house": {
      note: "A house built of giant hardbacks laid crosswise, spines and page edges turn about, with one big book laid open and face down for a roof, a book-cover door and a chimney of stacked books",
      ups: ["flag", "paint"], upn: { flag: "A Timmy flag at the back of the roof's spine", paint: "The roof book's cover" },
      door: [5.5, 8.6], brush: [7.55, 9.15], statue: [3.15, 9.55], spots: { door: [6.45, 10.25] }, h: 8.6,
      eaves: [[2.3, 8.9, 3.5], [8.7, 8.9, 3.5]], foot: [2.6, 3.0, 8.4, 8.6], base: [[2.6, 8.6], [8.4, 8.6], [8.4, 3.0]], block: [2.4, 2.7, 8.8, 9.0],
      draw: function(o){
        var u = o.up || {}, n = o.night, snow = o.snow, s = "", lights = "", w, i;
        var rf = (o.paint && o.paint !== "cream" && T.BOLD[o.paint]) || { c: "#C9463F", s: "#9E3232" };
        var x0 = 2.6, x1 = 8.4, y0 = 3.0, y1 = 8.6, zw = 3.2, ch = zw / 3, xm = 5.5, ov = .3, xe = x1 + ov, xl = x0 - ov, ze = 3.6, run = xe - xm, rise = 3.3, zr = ze + rise, ry0 = y0 - ov, ry1 = y1 + ov, pt = .72;
        var sl = function(y, t){ return [xm + t * run, y, zr - t * rise]; };
        /* the chimney: four books stacked behind the roof's spine, the top one smoking */
        var cz = zr - 1.65, chim = [[3.95, 4.25, .95, BK.blue, "y", 0], [3.9, 4.2, 1.05, BK.mustard, "x", 0], [3.98, 4.28, .9, BK.green, "y", 2], [3.92, 4.22, 1.0, BK.purple, "x", 0]];
        chim.forEach(function(b, k){ s += abook(b[0], b[1], cz + k * .6, b[2], b[2], .6, b[3], b[4], b[5]); });
        var ct = P(4.42, 4.72, cz + 2.4);
        s += ell(ct[0], ct[1], RX(.25), RY(.25), "#3B3150", 1) + (snow ? ell(ct[0] - 2.4, ct[1] - 1.6, 4.4, 1.6, "#FFFFFF", 0) : "") + T.smoke(ct[0] + 1, ct[1] - 7);
        /* the walls: three courses of thick books, turned crosswise course by course. A course with its spines on the
           side wall shows the last book's page edges on the front, and the other way round */
        var courses = [
          { sp: "x", b: [[y0, 5.9, BK.blue, 1], [5.9, y1, BK.green, 3]] },
          { sp: "y", b: [[x0, 4.2, BK.mustard, 2], [4.2, 6.8, BK.purple, 0], [6.8, x1, BK.red, 3]] },
          { sp: "x", b: [[y0, 4.7, BK.orange, 2], [4.7, y1, BK.purple, 1]] }
        ];
        courses.forEach(function(c, k){
          var z = k * ch, last = c.b[c.b.length - 1];
          if (c.sp === "y"){
            s += pagesFace("x", x1, y0, y1, z, z + ch, last[2], "hi");
            c.b.forEach(function(b){ s += spineFace("y", y1, b[0], b[1], z, z + ch, b[2], b[3]); });
          } else {
            c.b.forEach(function(b){ s += spineFace("x", x1, b[0], b[1], z, z + ch, b[2], b[3]); });
            s += pagesFace("y", y1, x0, x1, z, z + ch, last[2], "hi");
          }
        });
        /* the window in the side wall, in a cream frame */
        s += FO(fq("x", x1, 4.48, 5.92, .92, 2.28), BK.teal.c, 1.3);
        w = T.win("x", x1, 4.62, 5.78, 1.02, 2.18, { night: n }); s += w.s; lights += w.lights;
        /* the door: a book cover in its frame, gold corners, a round window, its spine down the hinge side and a ribbon
           bookmark for a pull */
        var dc = "#3B6EA8", du0 = 4.87, du1 = 6.13, dz = 2.35;
        s += FO(fq("y", y1, du0 - .13, du1 + .13, 0, dz + .13), PG.c, 1.5) + FO(fq("y", y1, du0, du1, 0, dz), dc, 1.4) + F(fq("y", y1, du0, du0 + .17, 0, dz), "#2C5586");
        [.5, .62, 1.75, 1.87].forEach(function(v){ s += L(fl("y", y1, [[du0 + .01, v], [du0 + .17, v]]), 1, GOLD); });
        s += L(fl("y", y1, [[du0 + .3, .14], [du1 - .12, .14], [du1 - .12, dz - .14], [du0 + .3, dz - .14]], true), 1, GOLD);
        [[du1, 0, -1, 1], [du1, dz, -1, -1], [du0 + .17, dz, 1, -1], [du0 + .17, 0, 1, 1]].forEach(function(q){ s += FO(fl("y", y1, [[q[0], q[1]], [q[0] + q[2] * .3, q[1]], [q[0], q[1] + q[3] * .3]], true), GOLD, .8); });
        w = T.porthole("y", y1, 5.58, 1.66, .27, { night: n }); s += w.s; lights += w.lights;
        s += FO(fl("y", y1 + .02, [[5.9, 1.08], [6.02, 1.08], [6.02, .48], [5.96, .58], [5.9, .48]], true), "#E5484D", .9);
        var kn = P(5.96, y1 + .02, 1.1); s += circ(kn[0], kn[1], 1.7, GOLD, 1);
        /* the gable under the roof: a cloth cover with a gold line and a round window */
        var zg = zw + .4 + (x1 - xm) * rise / run, gc = BK.teal;
        s += FO(fl("y", y1, [[x0, zw], [x1, zw], [x1, zw + .4], [xm, zg], [x0, zw + .4]], true), gc.c, 1.4);
        s += L(fl("y", y1, [[x0 + 1.0, zw + .34], [x1 - 1.0, zw + .34], [xm, zg - 1.15]], true), 1, GOLD);
        w = T.porthole("y", y1, xm, 4.42, .5, { night: n }); s += w.s; lights += w.lights;
        /* the roof: the near cover of the open book, its spine along the ridge */
        s += FO(D([sl(ry0, 0), sl(ry1, 0), sl(ry1, 1), sl(ry0, 1)]), rf.s, 1.6);
        s += F(D([sl(ry0, 0), sl(ry1, 0), sl(ry1, .1), sl(ry0, .1)]), mix(rf.s, "#1B1030", .22)) + L(D([sl(ry0, .1), sl(ry1, .1)], true), .9, INK, .5);
        for (i = 0; i < 6; i++){ var yb = ry0 + .5 + i * (ry1 - ry0 - 1) / 5; s += L(D([sl(yb, .005), sl(yb, .1)], true), 1.5, GOLD); }
        s += L(D([sl(ry0 + .45, .22), sl(ry1 - .45, .22), sl(ry1 - .45, .9), sl(ry0 + .45, .9)]), 1.1, GOLD);
        [[ry1, -1], [ry0, 1]].forEach(function(q){ s += FO(D([sl(q[0], 1), sl(q[0] + q[1] * .62, 1), sl(q[0], .82)]), GOLD, .8); });
        /* a gold tooth pressed into the cover */
        var len = Math.sqrt(run * run + rise * rise);
        s += flat(sl((ry0 + ry1) / 2, .56), [0, -1, 0], [run / len, 0, -rise / len], '<path d="' + toothD(8.6) + '" fill="' + (snow ? "#E8C96A" : GOLD) + '" stroke="' + INK + '" stroke-width="1"/><path d="M-3.6 -5.4 q.6 -2 2.6 -2.2" fill="none" stroke="#FFFFFF" stroke-width="1" opacity=".8"/>');
        /* the pages under the cover, along the eave */
        var ev = [[xe, ry0, ze], [xe, ry1, ze], [xe - .08, ry1, ze - pt], [xe - .08, ry0, ze - pt]];
        s += F(D(ev), PG.s);
        [.26, .46, .66, .84].forEach(function(t){ s += L(D([[xe - .08 * t, ry0, ze - pt * t], [xe - .08 * t, ry1, ze - pt * t]], true), .7, PG.l); });
        s += O(D(ev), 1.3);
        if (snow){
          var cap = [[xm, ry0, zr + .03], [xm, ry1, zr + .03]];
          for (i = 0; i <= 6; i++){ var yy = ry1 - (ry1 - ry0) * i / 6, dd = i % 2 ? .34 : .25; cap.push(sl(yy, dd)); }
          s += FO(D(cap), "#FFFFFF", 1.1);
        }
        /* the gable end of the roof: both covers and the pages under them, cut across */
        var vee = function(d0, d1){ return fl("y", ry1, [[xl, ze - d0], [xm, zr - d0], [xe, ze - d0], [xe, ze - d1], [xm, zr - d1], [xl, ze - d1]], true); };
        s += F(vee(0, pt), PG.c);
        [.26, .41, .56].forEach(function(d){ s += L(fl("y", ry1, [[xl, ze - d], [xm, zr - d], [xe, ze - d]]), .7, PG.l); });
        s += FO(vee(0, .1), snow ? "#FFFFFF" : rf.c, .9) + O(vee(0, pt), 1.5);
        var ap = P(xm, ry1, zr - .06); s += circ(ap[0], ap[1], 2.7, mix(rf.c, "#1B1030", .25), 1.1);
        /* a ribbon bookmark hanging from the spine */
        s += FO(fl("y", ry1 + .03, [[xm - .15, zr - .2], [xm + .15, zr - .2], [xm + .15, zr - 1.42], [xm, zr - 1.24], [xm - .15, zr - 1.42]], true), GOLD, 1) + L(fl("y", ry1 + .03, [[xm - .05, zr - .32], [xm - .05, zr - 1.2]]), .8, "#FFF0B3", .9);
        if (u.flag) s += T.flagOn(xm, ry0 + .5, zr - .05, 2.0);
        if (n) lights += T.glowAt.apply(null, P(5.5, y1 + .3, 1.6).concat([12]));
        return { body: s, lights: lights };
      }
    }
  };

  /* ------------------------------------------------------------------ the scene: a pop-up book valley ---------------- */
  /* anything cut from paper: its ink edge, then the white of the cut edge inside it */
  function paper(d, fill, rim, k){ return '<path d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (k ? 3 : 3.8) + '"/><path d="' + d + '" fill="' + fill + '" stroke="' + (rim || "#FFFFFF") + '" stroke-width="' + (k ? 1.4 : 2) + '"/>'; }
  function disc(x, y, r){ return "M" + f(x - r) + " " + f(y) + " a" + f(r) + " " + f(r) + " 0 1 0 " + f(2 * r) + " 0 a" + f(r) + " " + f(r) + " 0 1 0 " + f(-2 * r) + " 0 Z"; }
  /* the stick a paper sun, moon, cloud or star stands on */
  function stick(x, y0, y1, n){ return L("M" + f(x) + " " + f(y0) + " V" + f(y1), 3) + L("M" + f(x) + " " + f(y0) + " V" + f(y1), 1.5, n ? "#A99C86" : "#EAD9B4"); }
  /* a sheet of paper-cut hills: the shadow it throws on the sheet behind, the sheet, its white cut edge */
  function sheet(fn, col, rim, step){
    var top = D2(T.trace(fn, -6, 406, step || 4), true);
    return '<path d="' + top + '" transform="translate(0 -2.6)" fill="none" stroke="#2B2A4A" stroke-width="5" opacity=".13"/>' + F(top + " L406 300 L-6 300 Z", col) +
      '<path d="' + top + '" transform="translate(0 1.6)" fill="none" stroke="' + rim + '" stroke-width="2.4"/>' + L(top, 1.2, INK, .6);
  }
  function tri(t){ t = t - Math.floor(t); return 1 - Math.abs(2 * t - 1); }
  var FAR_A = function(x){ return 124 - 24 * tri((x + 36) / 96) - 9 * tri((x + 8) / 43); };
  var FAR_B = function(x){ return 124 - 8 * Math.sin(x / 37 + 1) - 4 * Math.sin(x / 17 + .4); };
  var FAR_C = function(x){ return 139 - 6 * Math.sin(x / 45 + 2.2) - 3 * Math.sin(x / 19); };
  /* the tab a paper thing stands on */
  function tab(x, y, w, rim){ return FO("M" + f(x - w) + " " + f(y + 2.2) + " l" + f(w * .3) + " -3.4 h" + f(w * 1.4) + " l" + f(w * .3) + " 3.4 z", rim, .9); }
  /* a paper tree on its tab: a round one (two cut circles) or a pine (three cut triangles) */
  function ptree(x, y, k, kind, c, rim, wood){
    var s = tab(x, y, 4.4 * k, rim) + L("M" + f(x) + " " + f(y) + " v" + f(-10 * k), 2.2 * k + 1.6) + L("M" + f(x) + " " + f(y) + " v" + f(-10 * k), 2.2 * k, wood);
    if (kind === "pine"){
      [[9, -4, 12], [7.4, -11, 11], [5.6, -18, 10]].forEach(function(q, i){ s += paper("M" + f(x - q[0] * k) + " " + f(y + q[1] * k) + " L" + f(x) + " " + f(y + (q[1] - q[2]) * k) + " L" + f(x + q[0] * k) + " " + f(y + q[1] * k) + " Z", i === 1 ? c[1] : c[0], rim, 1); });
    } else s += paper(disc(x, y - 15 * k, 8.4 * k), c[0], rim, 1) + paper(disc(x - 2 * k, y - 17.4 * k, 4.6 * k), c[1], rim, 1);
    return s;
  }
  /* the pop-up castle, cut from one sheet, on its tab */
  function castle(x, y, o){
    var n = o.night, wall = o.snow ? "#F7F1F4" : n ? "#8D88B8" : "#FBE0CC", wall2 = o.snow ? "#E9E3EC" : n ? "#7C77A8" : "#F4CDB6", roof = o.snow ? "#FFFFFF" : n ? "#6E5E9E" : "#F08C7C", roof2 = o.snow ? "#EAF1F8" : n ? "#5C6AA6" : "#8FB6E8", rim = n ? "#C9CFE6" : "#FFFFFF", win = n ? K.lit : "#9A7E9E";
    var s = tab(0, 0, 21, rim);
    /* the tall tower behind, the two side towers, the keep in front */
    s += paper("M-5 -14 V-38 H5 V-14 Z", wall2, rim, 1) + paper("M-8.4 -37 L0 -53 L8.4 -37 Z", roof, rim, 1);
    s += L("M0 -53 V-61", 1.4) + FO("M0 -61 l8 2.6 -8 2.6 z", n ? "#C9A0C0" : "#F5B93A", .9);
    s += paper("M-24 1 V-22 H-12 V1 Z", wall, rim, 1) + paper("M-27 -21 L-18 -38 L-9 -21 Z", roof2, rim, 1);
    s += paper("M12 1 V-18 H24 V1 Z", wall, rim, 1) + paper("M9 -17 L18 -33 L27 -17 Z", roof2, rim, 1);
    s += paper("M-13 1 V-17 h5 v3.6 h4 v-3.6 h8 v3.6 h4 v-3.6 h5 V1 Z", wall, rim, 1);
    s += F("M-3.6 1 V-5.4 a3.6 3.6 0 0 1 7.2 0 V1 Z", win) + F("M-19.6 -15 h3.2 v5 h-3.2 z M16.4 -12 h3.2 v5 h-3.2 z M-1.6 -31 h3.2 v5.4 h-3.2 z", win);
    return '<g transform="translate(' + f(x) + " " + f(y) + ') scale(.82)">' + s + "</g>";
  }
  /* a paper cloud on its stick, drifting with it: the kit's cloud (its egg rains), and the shadow it throws */
  function pcloud(x, y, n){
    var d = "M" + f(x - 18) + " " + f(y + 5) + " q-1 -9 9 -9 q3 -9 13 -7 q8 -4 13 4 q9 0 8 8 q0 4 -4 4 z";
    return G("tp-cloud", stick(x + 1, y + 6, 156, n) + '<path d="' + d + '" transform="translate(1.6 2.8)" fill="' + (n ? "#141A40" : "#9DB7D9") + '" opacity=".45"/>') + T.cloud(x, y);
  }
  /* the front edge of the hill, where the land ends and the pages under it begin (hillScene's own curve) */
  function frontY(x){
    var q = x < 200 ? [30, 266, 112, 246, 200, 262] : [200, 262, 290, 276, 370, 252], lo = 0, hi = 1, t = .5, k;
    for (k = 0; k < 18; k++){ t = (lo + hi) / 2; var xx = (1 - t) * (1 - t) * q[0] + 2 * (1 - t) * t * q[2] + t * t * q[4]; if (xx < x) lo = t; else hi = t; }
    return (1 - t) * (1 - t) * q[1] + 2 * (1 - t) * t * q[3] + t * t * q[5];
  }
  function frontD(dy){ return "M30 " + f(266 + dy) + " Q112 " + f(246 + dy) + " 200 " + f(262 + dy) + " Q290 " + f(276 + dy) + " 370 " + f(252 + dy); }
  var GREEN = function(o){ return o.snow ? ["#F4F8FB", "#D3E0EC"] : o.night ? ["#4E9A72", "#3C8060"] : ["#7CCB7E", "#A9E08E"]; };
  var scenes = {
    "popup-valley": T.hillScene({
      note: "The land as a pop-up storybook: paper-cut hills in layers, a castle and trees on their tabs, the sun and the clouds on sticks, and the pages of the book under it all",
      path: "stones", lamp: "lantern", skirt: "grass", grade: ["#FFE9CC", .05],
      tree: function(b, o){
        var n = o.night, rim = n ? "#C9CFE6" : "#FFFFFF", c = GREEN(o), x = b[0], y = b[1];
        var s = tab(x, y, 8, rim) + paper("M" + f(x - 2.6) + " " + f(y) + " L" + f(x - 1.8) + " " + f(y - 24) + " h3.6 L" + f(x + 2.6) + " " + f(y) + " Z", n ? "#8A7458" : "#C99A6A", rim, 1);
        s += paper(disc(x - 9, y - 30, 11), c[0], rim) + paper(disc(x + 9, y - 28, 10), c[0], rim) + paper(disc(x, y - 40, 12.5), mix(c[0], c[1], .5), rim) + paper(disc(x - 3, y - 43, 6), c[1], rim, 1);
        return { s: s, bits: G("tp-drop", paper("M" + f(x + 8) + " " + f(y - 26) + " q5 -4 8 1 q-5 4 -8 -1 z", c[1], rim, 1)) };
      },
      ground: function(o){ return o.snow ? ["#F7FBFF", "#E8F0F8", "#D6E4F1", "#BCD2E6"] : o.night ? ["#5E9C7A", "#538E6E", "#477E62", "#386A52"] : ["#BCE5A2", "#ACDB94", "#99CF86", "#74B26A"]; },
      sky: function(o){
        var n = o.night, s;
        if (n){
          s = T.bands(["#1E2152", "#272B62", "#313672", "#3C4282", "#474E90"], 0, 150) + T.starField(53, 18, 96);
          [[156, 30, 6.4], [238, 50, 5], [300, 26, 5.6]].forEach(function(q){ s += stick(q[0], q[1], 156, true) + G("tp-twinkle", T.star5(q[0], q[1], q[2], "#FFE9A0")); });
          return s + stick(92, 44, 156, true) + paper(disc(92, 42, 19.5), "#2A3070", "#C9CFE6") + T.moon(90, 42);
        }
        s = T.bands(["#CDE6F8", "#D8ECF6", "#E4F1F3", "#F0F4EA", "#FAF3DE"], 0, 150);
        s += stick(80, 44, 156) + paper(disc(80, 40, 23.5), "#FFF5D2") + T.sun(80, 40);
        return s + pcloud(286, 26) + pcloud(176, 20);
      },
      far: function(o){
        var n = o.night, sn = o.snow, rim = n ? "#C9CFE6" : "#FFFFFF", wood = n ? "#8A7458" : "#C99A6A", s = "";
        var cA = sn ? "#E4ECF6" : n ? "#474E8C" : "#C2C6F0", cB = sn ? "#F0F5FA" : n ? "#3C7682" : "#A9E0CC", cC = sn ? "#FFFFFF" : n ? "#3E7E68" : "#A2D99C";
        var tc = GREEN(o), pc = sn ? ["#EEF4FA", "#D3E0EC"] : n ? ["#3F8A78", "#33756A"] : ["#5DBFA0", "#88D6B4"];
        /* the far peaks, cut in zigzags */
        s += sheet(FAR_A, cA, rim, 2);
        /* the castle and the far trees stand on the second sheet, their tabs showing */
        s += sheet(FAR_B, cB, rim);
        s += castle(320, FAR_B(320) + 3, o);
        s += ptree(62, FAR_B(62) + 3, .82, "round", tc, rim, wood) + ptree(88, FAR_B(88) + 4, .9, "pine", pc, rim, wood) + ptree(112, FAR_B(112) + 3, .7, "round", tc, rim, wood) + ptree(276, FAR_B(276) + 4, .74, "pine", pc, rim, wood);
        /* the near sheet, a tree on each end of it */
        s += sheet(FAR_C, cC, rim);
        s += ptree(46, FAR_C(46) + 3, .9, "pine", pc, rim, wood) + ptree(358, FAR_C(358) + 3, .86, "round", tc, rim, wood);
        return s;
      },
      landExtra: function(o){
        var n = o.night, sn = o.snow, rim = n ? "#C9CFE6" : "#FFFFFF", pg = n ? ["#B9B4A6", "#8E897C"] : sn ? ["#FFFFFF", "#C9D6E2"] : [PG.c, PG.l], s = "";
        /* the hill's own cut edge */
        s += '<path d="' + D2(T.trace(T.HILL_TOP, 30, 370), true) + '" transform="translate(0 2.3)" fill="none" stroke="' + rim + '" stroke-width="2.2" opacity=".95"/>';
        /* under the land's front edge, the pages of the book it stands on */
        s += F(frontD(0) + " V300 H30 Z", pg[0]);
        [5, 10, 15, 20, 25].forEach(function(d){ s += L(frontD(d), .8, pg[1]); });
        s += '<path d="' + frontD(-1.4) + '" fill="none" stroke="' + rim + '" stroke-width="2.4"/>' + L(frontD(0), 1.3);
        /* a pull tab in its slot, an arrow on it */
        s += L("M296 250 l26 -6.4", 2.6, INK, .75) + FO("M300 250.6 l18 -4.4 l2.4 9.6 q-8 5.4 -17 3.2 z", rim, 1.1) + F("M306 254.4 l7 -1.7 -2.4 -2 M313 252.7 l-1.2 3", "none") + L("M305.6 254.6 l7.4 -1.8 M310.4 250.6 l2.6 2.2 l-1.3 3.1", 1.3, "#E5484D");
        return s;
      },
      flat: function(o, on){
        if (o.snow) return "";
        var n = o.night, rim = n ? "#C9CFE6" : "#FFFFFF", ok = function(sx, sy, x, y){ return on(sx, sy, x, y) && sy < frontY(sx) - 5; };
        var s = T.scatter(181, 22, ok, function(sx, sy){ return T.tuft(sx, sy, n ? "#3F7A58" : "#7FBE6E", .8); }).join("");
        /* paper flowers pressed flat, and folds in the sheet */
        s += T.scatter(182, 12, ok, function(sx, sy, i){ return circ(sx, sy - 1.6, 2.6, rim, .8) + circ(sx, sy - 1.6, 1.3, n ? ["#9A8FC0", "#C9A0B0", "#C9B98A"][i % 3] : ["#F58FB0", "#F5B93A", "#9B8CE8"][i % 3]); }).join("");
        return s + '<path d="M60 212 l34 -9 M286 226 l40 -7 M120 252 l30 -6" fill="none" stroke="' + rim + '" stroke-width="1.2" stroke-dasharray="3 3" opacity=".8"/>';
      },
      props: function(o, on){
        var n = o.night, sn = o.snow, rim = n ? "#C9CFE6" : "#FFFFFF", wood = n ? "#8A7458" : "#C99A6A", tc = GREEN(o), pc = sn ? ["#EEF4FA", "#D3E0EC"] : n ? ["#3F8A78", "#33756A"] : ["#5DBFA0", "#88D6B4"];
        return T.scatter(183, 11, on, function(sx, sy, i, R, x, y){
          var s = "", k = i % 5;
          if (sy > frontY(sx) - 7) return { x: x, y: y, s: "" };
          if (k === 0) s = ptree(sx, sy, 1.15, "pine", pc, rim, wood);
          else if (k === 1) s = ptree(sx, sy, 1, "round", tc, rim, wood);
          else if (k === 2){
            /* three paper flowers on one tab */
            s = tab(sx, sy, 6, rim);
            [[-5, 9, "#F58FB0"], [0, 13, "#F5B93A"], [5, 8, "#9B8CE8"]].forEach(function(q){ s += L("M" + f(sx + q[0]) + " " + f(sy) + " v" + f(-q[1]), 1.4, n ? "#3F7A58" : "#5DA45A") + paper(disc(sx + q[0], sy - q[1], 3.2), sn ? "#FFFFFF" : n ? "#9A8FC0" : q[2], rim, 1) + circ(sx + q[0], sy - q[1], 1.1, n ? "#C9B98A" : "#FFF3C4"); });
          } else if (k === 3){
            /* a paper bush, scalloped */
            s = tab(sx, sy, 7, rim) + paper("M" + f(sx - 9) + " " + f(sy) + " q-2 -7 4 -8 q1 -6 7 -4 q5 -3 7 3 q5 2 2 9 z", tc[0], rim, 1) + L("M" + f(sx - 3) + " " + f(sy - 6) + " q2 -2 4 0 M" + f(sx + 2) + " " + f(sy - 3) + " q2 -2 4 0", 1, tc[1]);
          } else {
            /* a paper rabbit on its tab */
            var c = n ? "#B9B4C6" : "#FFF4E2";
            s = tab(sx, sy, 6, rim) + paper("M" + f(sx - 6) + " " + f(sy) + " q-1 -7 4 -8 q-1 -3 0 -5 q-2 -6 0 -8 q3 1 2.6 7 q1.4 -6 4 -6.6 q2 3 -1.4 8 q4 2 3 6 q-1.4 2 -4 2 q2 3 .4 4.6 z", c, rim, 1) + circ(sx + 3.6, sy - 12.4, .8, INK) + circ(sx - 5.4, sy - 2.4, 1.7, rim, .7);
          }
          return { x: x, y: y, s: s };
        });
      },
      fg: function(o){ return o.night ? T.firefly(96, 204, .4) + T.firefly(310, 216, 1.5) + T.firefly(258, 180, 2.6) : ""; }
    })
  };

  /* ------------------------------------------------------------------ the yard -------------------------------------- */
  /* the reading nook: where its parts sit */
  var CH = { x: .6, y: .7, w: 1.9, zs: .14, lamp: [3.02, .82], lz: [2.72, 3.32], stack: [.32, 2.62], seat: .86 };
  function lampShade(night){
    var q = CH.lamp;
    return cyl(q[0], q[1], CH.lz[0], .54, CH.lz[1], .32, night ? K.lit : "#FFE7AE", night ? "#FFD05A" : "#EFC876", night ? K.litHot : "#FFF3D2", { sw: 1.5, si: 1 });
  }
  /* the globe: its middle on the picture, its radius, its tilt */
  var GL = { z: 2.32, r: 15.5, tilt: 23.5 };
  /* the tower of books, bottom to top: length, depth, height, cloth, what's on the spine, fore-edge out */
  var TW = [[2.5, 1.75, .5, "red", 1], [2.35, 1.7, .42, "mustard", 2], [2.3, 1.6, .46, "blue", 3], [2.15, 1.6, .4, "green", 1], [2.1, 1.5, .46, "purple", 2, 1],
    [2.0, 1.5, .38, "orange", 3], [1.9, 1.4, .42, "teal", 1], [1.8, 1.35, .4, "pink", 2], [1.7, 1.3, .42, "blue", 1], [1.55, 1.2, .38, "mustard", 3]];
  var TWA = [-30, -16, -2, 12, 25, 36, 55, 67, 80, 93];
  function towerAt(i){ var z = 0; for (var k = 0; k < i; k++) z += TW[k][2]; return { x: 1.62 + .05 * i + Math.sin(i * 2.1) * .03, y: 1.85 - .05 * i + Math.cos(i * 1.7) * .03, z: z, a: TWA[i] * Math.PI / 180 }; }
  function owl(x, y, night, snow){
    var b = ["#A9764A", "#855A36", "#F5E6C8"], s = "";
    s += L("M" + f(x - 3) + " " + f(y) + " v2 M" + f(x + 3) + " " + f(y) + " v2", 1.6, "#F59A3E");
    s += FO("M" + f(x - 7) + " " + f(y - 12.6) + " l-1.4 -5.4 l4.6 2.4 z M" + f(x + 7) + " " + f(y - 12.6) + " l1.4 -5.4 l-4.6 2.4 z", b[1], 1.1);
    s += FO("M" + f(x - 7.4) + " " + f(y - 6) + " C" + f(x - 8.4) + " " + f(y - 13) + " " + f(x - 4.6) + " " + f(y - 16.4) + " " + f(x) + " " + f(y - 16.4) + " C" + f(x + 4.6) + " " + f(y - 16.4) + " " + f(x + 8.4) + " " + f(y - 13) + " " + f(x + 7.4) + " " + f(y - 6) + " C" + f(x + 7) + " " + f(y - 1) + " " + f(x + 3.6) + " " + f(y + .6) + " " + f(x) + " " + f(y + .6) + " C" + f(x - 3.6) + " " + f(y + .6) + " " + f(x - 7) + " " + f(y - 1) + " " + f(x - 7.4) + " " + f(y - 6) + " Z", b[0], 1.4);
    s += F("M" + f(x - 4.2) + " " + f(y - 5.6) + " q4.2 -3 8.4 0 q.4 4.6 -4.2 5.4 q-4.6 -.8 -4.2 -5.4 z", b[2]) + L("M" + f(x - 2) + " " + f(y - 3.4) + " l1 1 1 -1 M" + f(x) + " " + f(y - 1.6) + " l1 1 1 -1", .8, b[1]);
    s += F("M" + f(x + 4.6) + " " + f(y - 15) + " C" + f(x + 8) + " " + f(y - 12.6) + " " + f(x + 8) + " " + f(y - 4) + " " + f(x + 5) + " " + f(y - .4) + " C" + f(x + 6) + " " + f(y - 5) + " " + f(x + 6) + " " + f(y - 10) + " " + f(x + 4.6) + " " + f(y - 15) + " Z", b[1], .7);
    s += circ(x - 3.3, y - 10.4, 3.5, "#FFFDF6", 1.1) + circ(x + 3.3, y - 10.4, 3.5, "#FFFDF6", 1.1) + circ(x - 3.1, y - 10.2, 1.9, night ? K.litHot : "#F5B93A", .6) + circ(x + 3.1, y - 10.2, 1.9, night ? K.litHot : "#F5B93A", .6) + circ(x - 3, y - 10.1, 1, INK) + circ(x + 3.2, y - 10.1, 1, INK);
    s += FO("M" + f(x - 1.3) + " " + f(y - 8.6) + " h2.6 l-1.3 2.6 z", "#F59A3E", .7);
    /* a mortarboard: this owl has graduated */
    s += FO("M" + f(x - 8.6) + " " + f(y - 17.4) + " L" + f(x) + " " + f(y - 20.6) + " L" + f(x + 8.6) + " " + f(y - 17.4) + " L" + f(x) + " " + f(y - 14.4) + " Z", snow ? "#FFFFFF" : "#2E3350", 1.1) + L("M" + f(x) + " " + f(y - 17.4) + " L" + f(x + 7) + " " + f(y - 16.4) + " v3.6", 1, GOLD) + circ(x + 7, y - 12.4, 1.1, GOLD, .6);
    return s;
  }
  var yard = {
    "reading-chair": {
      note: "A plump red wingback armchair with a book left open on its seat, a floor lamp with a warm shade, a stack of books and a mug of tea, no sugar", spot: [3.35, 3.4],
      egg: { n: "The reading nook", does: "the lamp clicks on and a page turns", say: "One more chapter, then bed. I said that three chapters ago." }, anim: "tp-pop 2.6s",
      draw: function(o){
        var n = o.night, x = CH.x, y = CH.y, w = CH.w, zs = CH.zs, s = ell.apply(null, P(1.8, 1.95, 0).concat([31, 11, "#1B2A3A", 0, .12]));
        var c = { top: "#EE8E86", left: "#D8504D", right: "#A9383B" }, cu = { top: "#F6ADA4", left: "#E46E66", right: "#B8443F" }, ft = { top: "#8A5A3A", left: "#8A5A3A", right: "#6B4128" }, bo = { sw: 1.5, si: 1 };
        /* its four feet */
        [[x + .06, y + .06], [x + w - .26, y + .06], [x + .06, 2.06], [x + w - .26, 2.06]].forEach(function(q){ s += box(q[0], q[1], 0, .2, .2, zs, ft, { sw: 1.2, si: .8 }); });
        /* the back, arched on top: its side, the arch seen from behind it (its top), its buttoned front */
        var xc = x + w / 2, arch = function(){ var a = [[x, zs], [x + w, zs], [x + w, 2.0]], i; for (i = 1; i < 12; i++){ var t = Math.PI * i / 12; a.push([xc + Math.cos(t) * w / 2, 2.0 + Math.sin(t) * .56]); } a.push([x, 2.0]); return a; }();
        s += FO(fq("x", x + w, y, y + .36, zs, 2.0), c.right, 1.5) + FO(D(onY(y, arch)), c.top, 1.5) + FO(D(onY(y + .36, arch)), c.left, 1.5);
        s += L(D(onY(y + .36, arch.slice(2).map(function(q){ return [xc + (q[0] - xc) * .82, q[1] > 2.0 ? 2.0 + (q[1] - 2.0) * .72 : 1.02]; })), true), 1, c.right, .9);
        [[xc - .46, 1.5], [xc + .46, 1.5], [xc, 1.95], [xc - .46, 2.2], [xc + .46, 2.2]].forEach(function(q){ var b = P(q[0], y + .36, q[1]); s += circ(b[0], b[1], 1.3, c.right, .7); });
        /* the left arm and its wing, the seat and its cushion, the right arm and its wing */
        var arm = function(ax){
          var r = box(ax, y + .36, zs, .38, 1.3, .9, c, bo), q = P(ax + .19, y + 1.66, zs + .86);
          return r + circ(q[0], q[1], 3.3, c.top, 1.3) + L("M" + f(q[0] - 1.2) + " " + f(q[1]) + " a1.2 1.2 0 1 1 1.2 1.2", .9, c.right);
        };
        var wing = function(ax){ return box(ax, y + .36, zs + .9, .2, .46, 1.0, c, { sw: 1.4, si: .9 }) + FO(D([[ax, y + .82, zs + .9], [ax + .2, y + .82, zs + .9], [ax + .2, y + .82, zs + 1.9], [ax, y + .82, zs + 1.9]]), c.left, 1.2); };
        s += arm(x) + wing(x);
        s += box(x + .38, y + .36, zs, w - .76, 1.3, .5, c, bo) + box(x + .4, y + .4, zs + .5, w - .8, 1.34, .22, cu, bo);
        /* the book left open on the cushion */
        var z = CH.seat, bk = function(a, b){ return [a, b, z]; };
        s += FO(D([bk(1.02, 1.5), bk(2.08, 1.5), bk(2.08, 2.12), bk(1.02, 2.12)]), BK.blue.c, 1) + FO(D([bk(1.07, 1.53), bk(2.03, 1.53), bk(2.03, 2.07), bk(1.07, 2.07)]), PG.c, .8);
        s += L(D([bk(1.55, 1.53), bk(1.55, 2.07)], true), 1) + L(D([bk(1.16, 1.68), bk(1.46, 1.68)], true) + D([bk(1.16, 1.84), bk(1.46, 1.84)], true) + D([bk(1.64, 1.68), bk(1.94, 1.68)], true) + D([bk(1.64, 1.84), bk(1.94, 1.84)], true) + D([bk(1.64, 1.98), bk(1.84, 1.98)], true), .9, PG.l);
        s += arm(x + w - .38) + wing(x + w - .2);
        if (o.snow){ var st = P(xc, y + .18, 2.58); s += ell(st[0], st[1], 9, 2.4, "#FFFFFF", 0); }
        /* the floor lamp: a brass foot and stem, the shade, a pull chain */
        var lq = CH.lamp, l0 = P(lq[0], lq[1], .1), l1 = P(lq[0], lq[1], CH.lz[0] + .1), sh = P(lq[0], lq[1], CH.lz[0]);
        s += cyl(lq[0], lq[1], 0, .34, .1, .3, GOLD, GOLDS, "#FFE9A0", { sw: 1.4, si: .9 }) + L(T.seg(l0, l1), 3.6) + L(T.seg(l0, l1), 1.9, GOLD) + lampShade(n);
        s += L("M" + f(sh[0] - RX(.54) + 1) + " " + f(sh[1] + 2.6) + " q" + f(RX(.54) - 1) + " 4.4 " + f(2 * RX(.54) - 2) + " 0", 1.2, GOLDS) + L("M" + f(sh[0] + 3) + " " + f(sh[1] + 4) + " v5.4", 1, INK, .8) + circ(sh[0] + 3, sh[1] + 10, 1.2, GOLD, .7);
        if (o.snow){ var lt = P(lq[0], lq[1], CH.lz[1]); s += ell(lt[0], lt[1] - .6, RX(.3), RY(.3), "#FFFFFF", 0); }
        /* a stack of books by the arm, and the tea on top of it */
        var sx = CH.stack[0], sy = CH.stack[1];
        s += abook(sx, sy, 0, .95, .68, .2, BK.green, "y", 0) + abook(sx + .08, sy + .04, .2, .84, .62, .18, BK.mustard, "y", 0) + abook(sx + .02, sy + .02, .38, .78, .6, .2, BK.purple, "x", 0);
        var mq = [sx + .42, sy + .32], m0 = P(mq[0], mq[1], .58), m1 = P(mq[0], mq[1], .86);
        s += L("M" + f(m0[0] + 2) + " " + f(m0[1] - 2.4) + " q3.4 0 3.2 2.2 q-.2 1.8 -3 1.6", 2.6) + L("M" + f(m0[0] + 2) + " " + f(m0[1] - 2.4) + " q3.4 0 3.2 2.2 q-.2 1.8 -3 1.6", 1.1, "#FFFDF6");
        s += cyl(mq[0], mq[1], .58, .15, .86, .16, "#FFFDF6", "#DDD6C8", "#FFFDF6", { sw: 1.3, si: .9 }) + ell(m1[0], m1[1], RX(.115), RY(.115), "#C98A4A", .7) + L("M" + f(m0[0] - 1.9) + " " + f(m0[1] - 1.2) + " q1.8 1.3 3.8 0", 1.1, BK.teal.c);
        if (!o.snow) s += G("tp-steam", L("M" + f(m1[0] - 1) + " " + f(m1[1] - 2) + " q-1.6 -2.4 0 -4.6 q1.6 -2.2 0 -4.4", 1.2, "#FFFFFF", .9) + L("M" + f(m1[0] + 1.4) + " " + f(m1[1] - 3) + " q1.4 -2 0 -4 q-1.4 -2 0 -3.6", 1.1, "#FFFFFF", .8));
        return s;
      },
      lights: function(){
        var q = CH.lamp, a = P(q[0], q[1], (CH.lz[0] + CH.lz[1]) / 2), b = P(1.7, 1.8, CH.seat);
        return T.glowAt(a[0], a[1], 15) + ell(b[0], b[1], 21, 9, K.glow, 0, .2) + lampShade(true);
      },
      bits: function(){
        var q = CH.lamp, a = P(q[0], q[1], CH.lz[0]), b = P(1.55, 1.8, CH.seat), s = "";
        /* the lamp's light falls on the chair, and a page lifts and turns */
        s += F("M" + f(a[0] - RX(.5)) + " " + f(a[1]) + " L" + f(b[0] - 18) + " " + f(b[1] + 3) + " Q" + f(b[0]) + " " + f(b[1] + 11) + " " + f(b[0] + 16) + " " + f(b[1] - 3) + " L" + f(a[0] + RX(.5)) + " " + f(a[1]) + " Z", "#FFE9A0", .34);
        s += FO("M" + f(b[0]) + " " + f(b[1]) + " q-2 -9 5 -12 q4.6 5 2.4 11.6 z", PG.c, .9) + L("M" + f(b[0] + 2) + " " + f(b[1] - 3) + " q.6 -3.6 3 -5.6", .8, PG.l);
        return s + T.dmStar(a[0] - 13, a[1] + 1, 3.2, "#FFF3C4", "") + T.dmStar(a[0] + 12, a[1] - 9, 2.6, "#FFFFFF", "") + T.dmStar(b[0] - 12, b[1] - 15, 2.4, "#FFF3C4", "");
      }
    },
    "globe": {
      note: "A big desk globe leaning on its axis in a brass meridian ring, green and sandy lands on a blue sea, standing on a round rug", spot: [3.35, 3.4],
      egg: { n: "The globe", does: "it spins", say: "Round and round. Wherever it stops, somebody there is studying too." }, anim: "tp-pop 2s",
      move: { ".tp-spin": "tp-spin .5s linear 4" },
      draw: function(o){
        var n = o.night, g = P(1.8, 1.8, 0), cx = g[0], gy = g[1], c = P(1.8, 1.8, GL.z), cy = c[1], R = GL.r, Rr = R + 3.4, a = GL.tilt * Math.PI / 180, sa = Math.sin(a), ca = Math.cos(a), s = "", i;
        /* the rug: a red field in a cream band, a ring of diamonds, fringe at both ends */
        for (i = -5; i <= 5; i++){ var fy = i * 1.9; s += L("M" + f(cx - RX(1.66) * Math.sqrt(1 - Math.pow(fy / RY(1.66) / 1.05, 2)) + 1) + " " + f(gy + fy) + " h-4.4 M" + f(cx + RX(1.66) * Math.sqrt(1 - Math.pow(fy / RY(1.66) / 1.05, 2)) - 1) + " " + f(gy + fy) + " h4.4", 1.1, "#EAD9B4"); }
        s += ell(cx, gy, RX(1.66), RY(1.66), "#A9383B", 1.5) + ell(cx, gy, RX(1.44), RY(1.44), "#F3E3C0", .8) + ell(cx, gy, RX(1.3), RY(1.3), "#D8504D", .8) + ell(cx, gy, RX(.86), RY(.86), "#3F7FC4", .8) + ell(cx, gy, RX(.74), RY(.74), "#D8504D", 0);
        for (i = 0; i < 10; i++){ var t = i / 10 * Math.PI * 2, dx = cx + Math.cos(t) * RX(1.08), dy = gy + Math.sin(t) * RY(1.08); s += F("M" + f(dx - 2.4) + " " + f(dy) + " l2.4 -1.5 2.4 1.5 -2.4 1.5 z", i % 2 ? GOLD : "#F3E3C0"); }
        if (o.snow) s += ell(cx - 8, gy - 3, 7, 2.4, "#FFFFFF", 0) + ell(cx + 10, gy + 4, 6, 2, "#FFFFFF", 0);
        s += ell(cx + 2, gy + 1, 12, 4.4, "#1B2A3A", 0, .2);
        /* the brass stand: a stepped foot and a turned stem */
        s += cyl(1.8, 1.8, 0, .7, .13, .64, GOLD, GOLDS, "#FFE9A0", { sw: 1.5, si: 1 }) + cyl(1.8, 1.8, .13, .36, .26, .22, GOLD, GOLDS, "#FFE9A0", { sw: 1.4, si: .9 });
        s += cyl(1.8, 1.8, .26, .1, .5, .14, GOLD, GOLDS, GOLD, { sw: 1.3, si: .9, open: true }) + cyl(1.8, 1.8, .5, .14, GL.z - Rr / U + .1, .08, GOLD, GOLDS, GOLD, { sw: 1.3, si: .9, open: true });
        /* the meridian ring: half a circle from pole to pole, round the low side, held where it meets the stem */
        var np = [cx + sa * Rr, cy - ca * Rr], sp = [cx - sa * Rr, cy + ca * Rr], ring = "M" + f(np[0]) + " " + f(np[1]) + " A" + f(Rr) + " " + f(Rr) + " 0 0 1 " + f(sp[0]) + " " + f(sp[1]);
        s += L(ring, 5.4) + L(ring, 3, GOLD) + L("M" + f(cx + Rr * .92) + " " + f(cy - Rr * .36) + " A" + f(Rr) + " " + f(Rr) + " 0 0 1 " + f(cx + Rr * .7) + " " + f(cy + Rr * .7), 1, "#FFF0B3", .9);
        s += circ(cx, cy + Rr, 3, GOLD, 1.2);
        /* the globe: the sea and its lands turn together; the shine and the shade stay put */
        var land = n ? "#6FB08A" : "#7CC46A", sand = n ? "#C9B77E" : "#EAD48A", sea = n ? "#4E9CCB" : "#6CC4EE";
        var lands = '<circle cx="0" cy="0" r="' + R + '" fill="' + sea + '"/>' +
          '<path d="M-10.4 -7.4 q2.4 -3.6 6.4 -3 q2.6 1.2 1 3.8 q-2 1.6 -1.4 3.6 q2.6 2.4 1.8 5.6 q-1 3.6 -3.4 5.2 q-1.6 -2 -1.6 -4.6 q-2.6 -2.2 -2.8 -5 q-1.6 -3 0 -5.6 z" fill="' + land + '" stroke="' + INK + '" stroke-width=".9"/>' +
          '<path d="M2.2 -9.6 q3.6 -2.2 7 .2 q2.4 2.6 .6 5 q-2.4 .8 -2.2 3.4 q1.4 3.6 -.6 6.6 q-2.2 1.6 -3.2 -1.4 q-.2 -3 -2.6 -4.6 q-2 -2.6 -.8 -5.6 q.4 -2.4 1.8 -3.6 z" fill="' + sand + '" stroke="' + INK + '" stroke-width=".9"/>' +
          '<path d="M8.6 6.4 q2.6 -1 3.4 1.2 q-.6 2.4 -3 2 q-1.6 -1.4 -.4 -3.2 z" fill="' + land + '" stroke="' + INK + '" stroke-width=".8"/>' +
          '<path d="M-5 -13.6 q5 -1.8 10 0 q-5 1.6 -10 0 z" fill="#FFFFFF" stroke="' + INK + '" stroke-width=".7"/><path d="M-3.6 13.8 q3.6 1.2 7.2 0 q-3.6 -1.4 -7.2 0 z" fill="#FFFFFF" stroke="' + INK + '" stroke-width=".7"/>';
        s += '<g transform="translate(' + f(cx) + " " + f(cy) + ") rotate(" + GL.tilt + ')"><g class="tp-spin">' + lands + "</g>" +
          '<path d="M' + (-R) + " 0 A" + R + " " + f(R * .3) + " 0 0 0 " + R + " 0 M" + f(-R * .86) + " " + f(-R * .5) + " A" + f(R * .86) + " " + f(R * .24) + " 0 0 0 " + f(R * .86) + " " + f(-R * .5) + " M" + f(-R * .86) + " " + f(R * .5) + " A" + f(R * .86) + " " + f(R * .24) + " 0 0 0 " + f(R * .86) + " " + f(R * .5) + '" fill="none" stroke="#FFFFFF" stroke-width=".8" opacity=".5"/></g>';
        s += F("M" + f(cx + R * .34) + " " + f(cy - R * .94) + " A" + R + " " + R + " 0 0 1 " + f(cx - R * .5) + " " + f(cy + R * .866) + " A" + f(R * 1.25) + " " + f(R * 1.25) + " 0 0 0 " + f(cx + R * .34) + " " + f(cy - R * .94) + " Z", "#1B2A3A", .17);
        s += O(disc(cx, cy, R), 1.6) + T.HI("M" + f(cx - R * .72) + " " + f(cy - R * .3) + " A" + f(R * .8) + " " + f(R * .8) + " 0 0 1 " + f(cx - R * .28) + " " + f(cy - R * .74), 2);
        /* the pins it turns on, a finial on the top one */
        s += circ(cx - sa * (R + 1.6), cy + ca * (R + 1.6), 1.9, GOLD, 1) + circ(cx + sa * (R + 1.6), cy - ca * (R + 1.6), 1.9, GOLD, 1) + circ(cx + sa * (Rr + 3.4), cy - ca * (Rr + 3.4), 2.5, GOLD, 1.1);
        if (o.snow) s += F("M" + f(cx - R * .62) + " " + f(cy - R * .78) + " A" + R + " " + R + " 0 0 1 " + f(cx + R * .34) + " " + f(cy - R * .94) + " q-1 3.4 -4.4 2 q-2 3 -5 .6 q-3 2.4 -5.2 0 z", "#FFFFFF");
        return s;
      },
      bits: function(){
        var c = P(1.8, 1.8, GL.z), x = c[0], y = c[1], R = GL.r, d = "M" + f(x - R - 6) + " " + f(y - 7) + " q-5 8 1 16 M" + f(x - R - 11) + " " + f(y - 3) + " q-3 5 0 10 M" + f(x + R + 8) + " " + f(y + 7) + " q5 -8 -1 -16 M" + f(x + R + 13) + " " + f(y + 3) + " q3 -5 0 -10";
        return L(d, 1.8, "#FFFFFF", .95) + L(d, .8, INK, .5) + T.dmStar(x - R - 4, y - 17, 3, "#FFF3C4", "") + T.dmStar(x + R + 3, y - 20, 2.4, "#FFFFFF", "");
      }
    },
    "book-tower": {
      note: "Ten giant books stacked in a leaning spiral, a ladder against them, a ribbon bookmark hanging out of one and an owl in a mortarboard on top", spot: [3.4, 3.45],
      egg: { n: "The tower of books", does: "it sways, and loose pages flutter down", say: "Careful! The one I need is always the one at the bottom." }, anim: "tp-pop 2.4s",
      move: { "": "tp-shake 1.1s ease" },
      draw: function(o){
        var n = o.night, s = ell.apply(null, P(1.85, 1.95, 0).concat([30, 11, "#1B2A3A", 0, .14])), i, q;
        /* two books that never made it onto the pile */
        s += abook(.1, 2.5, 0, .9, .64, .22, BK.teal, "y", 0) + abook(.16, 2.54, .22, .78, .58, .2, BK.orange, "x", 0);
        for (i = 0; i < TW.length; i++){ q = towerAt(i); s += rbook(q.x, q.y, q.z, TW[i][0], TW[i][1], TW[i][2], q.a, BK[TW[i][3]], TW[i][4], TW[i][5], i === TW.length - 1); }
        /* the ribbon bookmark out of the pages of the eighth, on the end turned left */
        q = towerAt(7); var rb = P(q.x + TW[7][0] / 2 * Math.cos(q.a) + .02, q.y + TW[7][0] / 2 * Math.sin(q.a) + .02, q.z + TW[7][2] * .55);
        s += FO("M" + f(rb[0] - 1.9) + " " + f(rb[1]) + " h3.8 v13 l-1.9 -2.4 l-1.9 2.4 z", "#E5484D", .9) + L("M" + f(rb[0] - .6) + " " + f(rb[1] + 1) + " v8.6", .7, "#FFB3B5", .9);
        /* the ladder leans on its right flank, so the spiral shows whole */
        var top = towerAt(8), la = [[3.5, 1.92, 0], [top.x + .7, top.y + .32, top.z + .2]], lb = [[3.5, 1.32, 0], [top.x + .62, top.y - .28, top.z + .2]];
        var at = function(l, t){ return P(l[0][0] + (l[1][0] - l[0][0]) * t, l[0][1] + (l[1][1] - l[0][1]) * t, l[0][2] + (l[1][2] - l[0][2]) * t); };
        var rails = T.seg(at(la, 0), at(la, 1.06)) + " " + T.seg(at(lb, 0), at(lb, 1.06)), rungs = "";
        for (i = 1; i <= 8; i++) rungs += T.seg(at(la, i / 8.6), at(lb, i / 8.6)) + " ";
        s += L(rungs, 3) + L(rungs, 1.5, K.woodLight) + L(rails, 3.8) + L(rails, 2, n ? "#B08A5E" : K.wood);
        /* the owl on the top book */
        q = towerAt(TW.length - 1); var ob = P(q.x - .1, q.y + .1, q.z + TW[TW.length - 1][2]);
        if (o.snow) s += ell(ob[0] + 6, ob[1] + 1, 6, 2, "#FFFFFF", 0);
        return s + owl(ob[0], ob[1], n, o.snow);
      },
      lights: function(){ var q = towerAt(TW.length - 1), ob = P(q.x - .1, q.y + .1, q.z + TW[TW.length - 1][2]); return circ(ob[0] - 3.1, ob[1] - 10.2, 3, K.glow, 0).replace("/>", ' opacity=".5"/>') + circ(ob[0] + 3.1, ob[1] - 10.2, 3, K.glow, 0).replace("/>", ' opacity=".5"/>') + circ(ob[0] - 3.1, ob[1] - 10.2, 1.9, K.litHot, 0) + circ(ob[0] + 3.1, ob[1] - 10.2, 1.9, K.litHot, 0) + circ(ob[0] - 3, ob[1] - 10.1, 1, INK) + circ(ob[0] + 3.2, ob[1] - 10.1, 1, INK); },
      bits: function(){
        var q = towerAt(7), a = P(q.x, q.y, q.z), s = "";
        [[-27, -6, -24], [25, -22, 18], [-22, -34, 32], [28, 8, -12]].forEach(function(t){
          s += '<g transform="translate(' + f(a[0] + t[0]) + " " + f(a[1] + t[1]) + ") rotate(" + t[2] + ')">' + FO("M-4 -5 h8 v10 h-8 z", PG.c, .9) + L("M-2 -2 h4 M-2 .6 h4 M-2 3 h2.4", .8, PG.l) + "</g>";
        });
        return s + T.dmStar(a[0] - 16, a[1] - 46, 3, "#FFF3C4", "") + T.dmStar(a[0] + 20, a[1] - 40, 2.4, "#FFFFFF", "");
      }
    }
  };

  /* ------------------------------------------------------------------ the outfits ----------------------------------- */
  var RJ = ' stroke-linejoin="round" stroke-linecap="round"';
  /* the bead chain of the reading glasses: beads strung along three curves, from one temple round under his smile to the other */
  var chain = (function(){
    var pts = [], i, t, u, s = "";
    var cub = function(a, b, c, d){ for (i = 0; i < 20; i++){ t = i / 20; u = 1 - t; pts.push([u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]]); } };
    cub([49, 82], [43, 104], [50, 132], [74, 142]); cub([74, 142], [90, 148], [110, 148], [126, 142]); cub([126, 142], [150, 132], [157, 104], [151, 82]); pts.push([151, 82]);
    var acc = 0, next = 3, k = 0;
    for (i = 1; i < pts.length; i++){
      var dx = pts[i][0] - pts[i - 1][0], dy = pts[i][1] - pts[i - 1][1], l = Math.sqrt(dx * dx + dy * dy);
      while (acc + l >= next){ var r = (next - acc) / l; s += '<circle cx="' + f(pts[i - 1][0] + dx * r) + '" cy="' + f(pts[i - 1][1] + dy * r) + '" r="' + (k % 4 === 0 ? 3 : 2.2) + '" fill="' + ["#F2C94C", "#3AA6A6", "#F2C94C", "#E07A9E"][k % 4] + '" stroke="' + INK + '" stroke-width="1.3"/>'; next += 6.6; k++; }
      acc += l;
    }
    return '<path d="M49 82 C43 104 50 132 74 142 C90 148 110 148 126 142 C150 132 157 104 151 82" fill="none" stroke="' + INK + '" stroke-width="1.4" opacity=".6"/>' + s;
  })();
  var OW = ["#A9764A", "#855A36", "#F5E6C8", "#6B4426"];
  var wingL = p("M58 100 C46 96 33 101 27 112 C23 120 23 131 26 140 L33 132 L37 142 L44 133 L49 141 L57 124 Z", OW[0], O3 + RJ) +
    '<path d="M36 110 Q34 120 37 128 M45 107 Q43 118 46 127 M53 106 Q52 114 54 121" fill="none" stroke="' + OW[1] + '" stroke-width="2" stroke-linecap="round"/>';
  var feathers = (function(){
    var s = "", rows = [[44, 70, 3], [42, 82, 3], [42, 94, 3], [44, 106, 3], [50, 117, 2]];
    rows.forEach(function(r, k){ for (var i = 0; i < r[2]; i++){ var x = r[0] + i * 6 - (k % 2 ? 2 : 0); if (x > 57 - (k === 4 ? -6 : 0) + (k > 3 ? 10 : 0)) continue; s += "M" + x + " " + r[1] + " q3 4.4 6 0 "; } });
    return s;
  })();
  var outfits = {
    "reading-glasses": {
      note: "Round wire reading glasses worn low, on a bead chain that loops under his smile", noLoupes: true,
      face: chain +
        /* the temples, the wire rims (ink under gold), the bridge; the lenses are clear, so his eyes show */
        '<path d="M66.4 85 L49 81.6 M133.6 85 L151 81.6" fill="none" stroke="' + INK + '" stroke-width="4.6"' + RJ + '/><path d="M66.4 85 L49 81.6 M133.6 85 L151 81.6" fill="none" stroke="#E2B13C" stroke-width="2.2"' + RJ + "/>" +
        '<circle cx="79" cy="88" r="13" fill="#DDF2FB" opacity=".3"/><circle cx="121" cy="88" r="13" fill="#DDF2FB" opacity=".3"/>' +
        '<path d="M92 86 Q100 79 108 86" fill="none" stroke="' + INK + '" stroke-width="5"' + RJ + '/><circle cx="79" cy="88" r="13" fill="none" stroke="' + INK + '" stroke-width="5"/><circle cx="121" cy="88" r="13" fill="none" stroke="' + INK + '" stroke-width="5"/>' +
        '<path d="M92 86 Q100 79 108 86" fill="none" stroke="#F2C94C" stroke-width="2.4"' + RJ + '/><circle cx="79" cy="88" r="13" fill="none" stroke="#F2C94C" stroke-width="2.4"/><circle cx="121" cy="88" r="13" fill="none" stroke="#F2C94C" stroke-width="2.4"/>' +
        '<path d="M70 82 Q72 78 76 77 M112 82 Q114 78 118 77" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity=".9"/>' +
        '<circle cx="49" cy="81.6" r="2.6" fill="#F2C94C" stroke="' + INK + '" stroke-width="1.3"/><circle cx="151" cy="81.6" r="2.6" fill="#F2C94C" stroke="' + INK + '" stroke-width="1.3"/>',
      say: ["Now I can read the fine print. It says 'floss'.", "These are for reading. And for looking wise over the top of.", "Chapter nine and I can still see straight. Good glasses."]
    },
    "bookworm": {
      note: "A small book worn open on his head like a tent, a ribbon hanging from it, and a friendly green worm in tiny glasses poking out of the cover",
      back: '<path d="M100 12 L50 56 L150 56 Z" fill="#B9A886"/><path d="M100 20 L62 54 M100 20 L138 54 M100 29 L72 54 M100 29 L128 54" fill="none" stroke="#9C8B6A" stroke-width="1.6"/>',
      top: /* the worm first, out of its hole in the far side of the cover; then the two covers, the pages under them, the spine */
        '<ellipse cx="127" cy="19" rx="8" ry="5" fill="#2B2230" transform="rotate(38 127 19)"/>' +
        '<path d="M127 20 C133 6 124 -4 136 -13" fill="none" stroke="' + INK + '" stroke-width="15"' + RJ + '/><path d="M127 20 C133 6 124 -4 136 -13" fill="none" stroke="#7BC65A" stroke-width="11"' + RJ + "/>" +
        '<path d="M124 9 q5.6 2.6 10.6 0 M124 0 q5 2.4 10 -.6 M127.6 -8 q4.6 1.6 8.6 -2" fill="none" stroke="#5AA243" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M124.4 14 C127 6 122 -1 127 -8" fill="none" stroke="#B4E68E" stroke-width="2.2" stroke-linecap="round" opacity=".9"/>' +
        '<circle cx="139" cy="-17" r="10" fill="#7BC65A" ' + O3 + '/><path d="M144 -24.6 Q149.4 -19 146.4 -11 Q144.4 -8.6 141 -7.4 Q146 -13 144 -24.6 Z" fill="#5AA243"/>' +
        '<circle cx="135.2" cy="-18.4" r="3.9" fill="#FFFFFF" stroke="' + INK + '" stroke-width="1.5"/><circle cx="143.6" cy="-18.4" r="3.9" fill="#FFFFFF" stroke="' + INK + '" stroke-width="1.5"/>' +
        '<circle cx="135.8" cy="-18" r="1.5" fill="#2B2230"/><circle cx="143" cy="-18" r="1.5" fill="#2B2230"/><path d="M139.1 -18.8 h.6 M131.4 -19 l-2.2 -1 M147.4 -19 l1.8 -1" fill="none" stroke="' + INK + '" stroke-width="1.4" stroke-linecap="round"/>' +
        '<path d="M135.6 -11.6 Q139.4 -8.8 143 -11.8" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="132" cy="-13" rx="1.8" ry="1.1" fill="#FF8FA3" opacity=".8"/><ellipse cx="146.4" cy="-13" rx="1.8" ry="1.1" fill="#FF8FA3" opacity=".8"/>' +
        p("M100 4 L44 48 L52 32 L100 -8 Z", "#3F7FC4", O3 + RJ) + p("M100 4 L156 48 L148 32 L100 -8 Z", "#2C5C96", O3 + RJ) +
        '<path d="M58 30.6 L96 -1 M142 30.6 L104 -1" fill="none" stroke="#F2C94C" stroke-width="1.6" stroke-linecap="round"/>' +
        '<ellipse cx="126" cy="15" rx="6.4" ry="3.6" fill="#1B2A44" transform="rotate(39 126 15)"/>' +
        p("M44 48 L100 4 L156 48 L153 60 L100 18 L47 60 Z", "#FFF8E7", O3 + RJ) +
        '<path d="M45.4 52 L100 8.8 L154.6 52 M46.4 56 L100 13.4 L153.6 56" fill="none" stroke="#CDBE9C" stroke-width="1.3" stroke-linejoin="round"/>' +
        '<path d="M44 48 L100 4 L156 48" fill="none" stroke="' + INK + '" stroke-width="6.4"' + RJ + '/><path d="M44 48 L100 4" fill="none" stroke="#3F7FC4" stroke-width="3"' + RJ + '/><path d="M100 4 L156 48" fill="none" stroke="#2C5C96" stroke-width="3"' + RJ + "/>" +
        p("M95.6 5.4 Q100 .4 104.4 5.4 L104.4 -7.6 Q100 -12 95.6 -7.6 Z", "#24497A", O2 + RJ) + '<path d="M96.4 -3.6 h7.2 M96.4 1 h7.2" stroke="#F2C94C" stroke-width="1.5"/>' +
        /* the ribbon bookmark */
        p("M57 51 L64.4 45.4 L64.4 72 L60.7 67.4 L57 72 Z", "#E5484D", O2 + RJ) + '<path d="M59.6 52 V64" stroke="#FFB3B5" stroke-width="1.2" stroke-linecap="round"/>',
      say: ["I'm a bookworm. He's also a bookworm. We take turns reading.", "He reads a chapter, I floss a tooth. Teamwork.", "The worm says this chapter is delicious. I just read mine."]
    },
    "owl-hood": {
      note: "A brown owl hood: two ear tufts, big amber eyes and a small beak above his own face, a cream bib of feathers and a wing over each arm",
      face: wingL + '<g transform="matrix(-1 0 0 1 200 0)">' + wingL + "</g>",
      top: /* the ear tufts behind; the hood with its face opening; the owl's face on top */
        p("M50 32 C43 18 39 4 38 -10 C52 -3 66 5 78 15 Z", OW[1], O4 + RJ) + p("M150 32 C157 18 161 4 162 -10 C148 -3 134 5 122 15 Z", OW[1], O4 + RJ) +
        '<path d="M52 20 C48 12 46 5 45.6 -1 C53 3 60 8 66 13 Z M148 20 C152 12 154 5 154.4 -1 C147 3 140 8 134 13 Z" fill="' + OW[0] + '"/>' +
        '<path d="M46 118 C36 96 34 60 46 38 C58 14 78 6 100 6 C122 6 142 14 154 38 C166 60 164 96 154 118 C140 134 120 138 100 138 C80 138 60 134 46 118 Z M57 91 C57 72 75 64 100 64 C125 64 143 72 143 91 C143 108 125 118 100 118 C75 118 57 108 57 91 Z" fill="' + OW[0] + '" fill-rule="evenodd" ' + O4 + "/>" +
        '<path d="M126 12 C142 18 152 32 158 56 C162 78 160 100 152 118 C146 124 140 128 134 130 C146 112 150 92 144 78 C138 66 130 62 120 60 C132 46 134 26 126 12 Z" fill="' + OW[1] + '" opacity=".6"/>' +
        /* feathers down both sides, and the cream bib under his chin */
        '<path d="' + feathers + '" fill="none" stroke="' + OW[1] + '" stroke-width="2" stroke-linecap="round"/><g transform="matrix(-1 0 0 1 200 0)"><path d="' + feathers + '" fill="none" stroke="' + OW[3] + '" stroke-width="2" stroke-linecap="round"/></g>' +
        p("M66 119 Q100 131 134 119 Q128 136 100 137.4 Q72 136 66 119 Z", OW[2], O2 + RJ) + '<path d="M80 127.6 l3 3 3 -3 M97 130 l3 3 3 -3 M114 127.6 l3 3 3 -3" fill="none" stroke="' + OW[1] + '" stroke-width="1.8"' + RJ + "/>" +
        '<path d="M57 91 C57 72 75 64 100 64 C125 64 143 72 143 91 C143 108 125 118 100 118 C75 118 57 108 57 91 Z" fill="none" stroke="' + OW[2] + '" stroke-width="5"/>' +
        '<path d="M57 91 C57 72 75 64 100 64 C125 64 143 72 143 91 C143 108 125 118 100 118 C75 118 57 108 57 91 Z" fill="none" ' + O3 + "/>" +
        /* the owl's face: the cream disc, two big eyes, a brow, the beak */
        p("M100 21 C88 8 60 11 56 33 C54 50 74 58 100 54 C126 58 146 50 144 33 C140 11 112 8 100 21 Z", OW[2], O3 + RJ) +
        '<circle cx="78" cy="34" r="14.4" fill="#FFFDF6" ' + O3 + '/><circle cx="122" cy="34" r="14.4" fill="#FFFDF6" ' + O3 + "/>" +
        '<circle cx="79" cy="35" r="9.4" fill="#F5B93A" stroke="' + INK + '" stroke-width="1.8"/><circle cx="121" cy="35" r="9.4" fill="#F5B93A" stroke="' + INK + '" stroke-width="1.8"/>' +
        '<circle cx="79.6" cy="35.6" r="5.2" fill="#2B2230"/><circle cx="120.4" cy="35.6" r="5.2" fill="#2B2230"/><circle cx="82" cy="32.6" r="2" fill="#FFFFFF"/><circle cx="122.8" cy="32.6" r="2" fill="#FFFFFF"/>' +
        '<path d="M60 22 Q74 13 93 21 M140 22 Q126 13 107 21" fill="none" stroke="' + OW[1] + '" stroke-width="3.4" stroke-linecap="round"/>' +
        p("M93.6 45 Q100 40.6 106.4 45 L100 58.6 Z", "#F59A3E", O2 + RJ) + '<path d="M97 45.4 q3 -1.6 6 0" fill="none" stroke="#FFD9A0" stroke-width="1.4" stroke-linecap="round"/>' +
        '<path d="M62 62 Q54 78 55 96" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".3"/>',
      say: ["Whooo studied tonight? Me. I did.", "Wise owl mode: on. Ask me anything about enamel.", "Owls swallow dinner whole. No teeth. I checked twice."]
    }
  };

  return { k: "library", homes: homes, scenes: scenes, yard: yard, outfits: outfits };
}
