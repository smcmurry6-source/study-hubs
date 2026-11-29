/* The Toyland collection of Timmy's place (tools/figures/site/sets.mjs COLLECTIONS lists its eight pieces; the shop's
   catalog has the same rows). One self-contained function: the build hands it the kit's tools (place.mjs, TOOLS) and
   pastes its source into the files that draw it, so it may use nothing from outside itself but T. Structure:
   packs/thanksgiving.mjs.

   - home:    block-house, a house stacked from giant painted wooden blocks: red, yellow, blue and green cubes with raised
              shapes on their faces (a star, a heart, a circle, a triangle, a little tooth), two windows set in blocks, an
              arch block for the door, a natural plank on top, a big triangular block for the roof with a round window in
              it, a cylinder block for the chimney and a wooden tooth on a peg at the top.
   - scene:   toy-town, a playroom world at toy scale: far hills sewn from quilt patches, a giant stacking-ring tower and
              towers of building blocks on the skyline, a kite and cotton-ball clouds by day; at night a star-and-moon
              mobile hangs from the top of the sky and glow-in-the-dark star stickers come out. Wooden toy trees, tumbled
              blocks and toy balls on the felt-green ground, and a path of foam puzzle pieces in the toy colors.
   - yard:    spinning-top (Uncommon), jack-in-the-box (Rare), rocking-horse (Epic).
   - outfits: propeller-beanie (Common), windup-key (Uncommon), teddy-hood (Rare).
   No letters or numbers on any block (shapes only), no toy trains (that's the railroad's), nothing scary, never sugar
   (Timmy is a tooth). No ids, gradients, filters, text, images or emoji: flat fills and ink outlines. */
export function pack(T){
  var K = T.K, P = T.P, D = T.D, D2 = T.D2, f = T.f, F = T.F, O = T.O, L = T.L, FO = T.FO, G = T.G, circ = T.circ, ell = T.ell, box = T.box, INK = T.INK;
  var p = T.p, O2 = T.O2, O3 = T.O3, O4 = T.O4, onY = T.onY, onX = T.onX, rectUV = T.rectUV;
  /* painted block colors: the top, the face turned left (lit), the face turned right (in shade), a light tint */
  var BL = {
    red:    { top: "#F58A8D", left: "#E5484D", right: "#B8323A", hi: "#FFC7C9" },
    yellow: { top: "#FFE48A", left: "#F5C842", right: "#CC9A1E", hi: "#FFF2BF" },
    blue:   { top: "#8CCDF2", left: "#3FA2E0", right: "#2675B0", hi: "#CBEBFB" },
    green:  { top: "#9ADF8E", left: "#52BF5C", right: "#2F8F44", hi: "#D2F3CB" },
    wood:   { top: "#F4D7AC", left: "#E6BD8A", right: "#B98A57", hi: "#FBEBD2" },
    purple: { top: "#C9B3F2", left: "#9B7BE0", right: "#6E50B8", hi: "#E6DCFA" },
    orange: { top: "#FFC08A", left: "#F59A4E", right: "#C96A2A", hi: "#FFE0C4" }
  };

  /* ------------------------------------------------------------------ shapes ----------------------------------------- */
  /* the raised shapes, drawn round 0 0 at size r (screen pixels) */
  var SHAPES = {
    star: function(r){ var d = ""; for (var i = 0; i < 10; i++){ var a = Math.PI / 5 * i - Math.PI / 2, q = i % 2 ? r * .45 : r; d += (i ? " L" : "M") + f(q * Math.cos(a)) + " " + f(q * Math.sin(a) + r * .1); } return d + " Z"; },
    tri: function(r){ return "M0 " + f(-r) + " L" + f(r * .98) + " " + f(r * .72) + " L" + f(-r * .98) + " " + f(r * .72) + " Z"; },
    heart: function(r){ return "M0 " + f(r * .9) + " C" + f(-r * 1.3) + " " + f(-r * .1) + " " + f(-r * .72) + " " + f(-r * 1.1) + " 0 " + f(-r * .42) + " C" + f(r * .72) + " " + f(-r * 1.1) + " " + f(r * 1.3) + " " + f(-r * .1) + " 0 " + f(r * .9) + " Z"; },
    circle: function(r){ return "M" + f(-r) + " 0 A" + f(r) + " " + f(r) + " 0 1 0 " + f(r) + " 0 A" + f(r) + " " + f(r) + " 0 1 0 " + f(-r) + " 0 Z"; },
    tooth: function(r){
      var k = r / 5.4, q = function(a, b){ return f(a * k) + " " + f((b + .45) * k); };
      return "M" + q(-4, -3.1) + " C" + q(-4, -5.7) + " " + q(-1.3, -6) + " " + q(0, -4.7) + " C" + q(1.3, -6) + " " + q(4, -5.7) + " " + q(4, -3.1) + " C" + q(4, -.5) + " " + q(3, .7) + " " + q(2.75, 3.7) +
        " C" + q(2.6, 5.1) + " " + q(1.2, 5.1) + " " + q(1.05, 3.7) + " L" + q(.8, 2) + " C" + q(.6, 1.2) + " " + q(-.6, 1.2) + " " + q(-.8, 2) + " L" + q(-1.05, 3.7) + " C" + q(-1.2, 5.1) + " " + q(-2.6, 5.1) + " " + q(-2.75, 3.7) + " C" + q(-3, .7) + " " + q(-4, -.5) + " " + q(-4, -3.1) + " Z";
    }
  };
  /* a flat drawing laid on a face: (u, v) is its middle (u along the face, v up), drawn round 0 0 as if the face were
     square to us; on the face turned left (y = plane, u = x) or turned right (x = plane, u = y, read left to right) */
  function onFace(kind, plane, u, v, s){
    var q = kind === "y" ? P(u, plane, v) : P(plane, u, v);
    return '<g transform="matrix(' + (kind === "y" ? ".866 .5" : ".866 -.5") + " 0 1 " + f(q[0]) + " " + f(q[1]) + ')">' + s + "</g>";
  }
  /* a shape raised off a block's face: its side shows under it, toward the face's own shade */
  function raised(kind, plane, u, v, shape, r, col, side){
    var d = SHAPES[shape](r), dx = kind === "y" ? -1.1 : 1.1;
    return onFace(kind, plane, u, v, '<path d="' + d + '" transform="translate(' + dx + ' 1.1)" fill="' + side + '" stroke="' + INK + '" stroke-width="1"/><path d="' + d + '" fill="' + col + '" stroke="' + INK + '" stroke-width="1.1"/>');
  }
  /* a painted wooden block: the box, and a bevel line just inside the edges of the faces you see */
  function block(x, y, z, w, d, h, c, o){
    o = o || {};
    var e = Math.min(.1, w * .08, d * .08, h * .08), s = box(x, y, z, w, d, h, c, { sw: o.sw || 1.6, si: o.si || 1 });
    s += L(D(onY(y + d, rectUV(x + e, x + w - e, z + e, z + h - e))), .8, c.hi, .8) + L(D(onX(x + w, rectUV(y + e, y + d - e, z + e, z + h - e))), .8, c.left, .8);
    if (!o.noTop) s += L(D([[x + e, y + e, z + h], [x + w - e, y + e, z + h], [x + w - e, y + d - e, z + h], [x + e, y + d - e, z + h]]), .8, "#FFFFFF", .5);
    return s;
  }
  /* an isometric cube in screen space, its base's front corner at (x, y), size s px: for the backdrop and the props */
  function cube(x, y, s, c, deco){
    var a = s * .866, b = s * .5, top = [[x, y - s - 2 * b], [x + a, y - s - b], [x, y - s], [x - a, y - s - b]];
    var out = F(D2([[x - a, y - b], [x, y], [x, y - s], [x - a, y - s - b]]), c.left) + F(D2([[x, y], [x + a, y - b], [x + a, y - s - b], [x, y - s]]), c.right) + F(D2(top), c.top);
    out += O(D2([[x - a, y - b], [x, y], [x + a, y - b], [x + a, y - s - b], [x, y - s - 2 * b], [x - a, y - s - b]]), 1.3) + L("M" + f(x - a) + " " + f(y - s - b) + " L" + f(x) + " " + f(y - s) + " L" + f(x + a) + " " + f(y - s - b) + " M" + f(x) + " " + f(y - s) + " V" + f(y), .9);
    if (deco){
      var d = SHAPES[deco[0]](s * .26);
      out += '<g transform="matrix(.866 .5 0 1 ' + f(x - a / 2) + " " + f(y - b / 2 - s / 2) + ')"><path d="' + d + '" fill="' + deco[1] + '" stroke="' + INK + '" stroke-width=".8"/></g>';
    }
    return out;
  }

  /* ------------------------------------------------------------------ the home: a toy block house --------------------- */
  /* a cylinder block standing in a roof's slope: its foot follows the slope (zAt(x)), its top at z1 */
  function slopeCyl(cx, cy, r, z1, zAt, c){
    var foot = [], i, a, t = P(cx, cy, z1), ax = T.RX(r), ay = T.RY(r);
    for (i = 0; i <= 12; i++){ a = (135 - i * 15) * Math.PI / 180; var x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; foot.push(P(x, y, zAt(x))); }
    var pts = function(l){ return l.map(function(q){ return f(q[0]) + " " + f(q[1]); }).join(" L"); };
    var body = "M" + f(t[0] - ax) + " " + f(t[1]) + " L" + pts(foot) + " L" + f(t[0] + ax) + " " + f(t[1]) + " A" + f(ax) + " " + f(ay) + " 0 0 1 " + f(t[0] - ax) + " " + f(t[1]) + " Z";
    var sh = [], top = [];
    for (i = 0; i <= 5; i++){ a = (10 - i * 11) * Math.PI / 180; var x2 = cx + Math.cos(a) * r, y2 = cy + Math.sin(a) * r; sh.push(P(x2, y2, zAt(x2))); top.push(P(x2, y2, z1)); }
    var shade = "M" + pts(sh) + " L" + pts(top.reverse()) + " Z";
    return F(body, c.left) + F(shade, c.right) + O(body, 1.6) + ell(t[0], t[1], ax, ay, c.top, 1.2);
  }
  var homes = {
    "block-house": {
      note: "A house stacked from giant painted building blocks: raised shapes on every cube, an arch block over the door, a triangle block for a roof and a cylinder block for a chimney",
      ups: ["flag", "paint"], upn: { flag: "A Timmy flag on the roof block", paint: "Roof block paint" },
      door: [5.5, 8.75], brush: [7.6, 9.2], statue: [3.15, 9.6], spots: { door: [6.5, 10.3] }, h: 8.4,
      eaves: [[2.45, 8.9, 3.0], [8.55, 8.9, 3.0]], foot: [2.6, 3.0, 8.4, 8.75], base: [[2.6, 8.6], [8.4, 8.6], [8.4, 3.0]], block: [2.4, 2.7, 8.8, 9.0],
      draw: function(o){
        var u = o.up || {}, n = o.night, s = "", lights = "", w;
        var rf = (o.paint && o.paint !== "cream" && T.BOLD[o.paint]) || { c: "#E5484D", s: "#B8323A" };
        var roofC = { top: rf.c, left: rf.c, right: rf.s }, snow = o.snow;
        var x1 = 8.4, y1 = 8.6, yA = 8.75;
        /* the side wall, back to front: three blocks a row, two rows */
        var side = [[3.0, "blue", ["star", "yellow"]], [4.385, "yellow", "win"], [5.77, "red", ["circle", "blue"]]], side2 = [[3.0, "green", ["heart", "red"]], [4.385, "red", ["tooth", "white"]], [5.77, "blue", "win"]];
        var deco = function(kind, plane, uc, vc, dc){
          if (dc === "win"){ var u0 = kind === "y" ? uc - .42 : uc - .42; w = T.win(kind, plane, u0, u0 + .84, vc - .45, vc + .45, { night: n }); lights += w.lights; return FO(D((kind === "y" ? onY : onX)(plane, rectUV(u0 - .1, u0 + .94, vc - .55, vc + .55))), "#FFFDF6", 1.3) + w.s; }
          var c = dc[1] === "white" ? { left: "#FFFDF6", hi: "#D9D2C4" } : BL[dc[1]];
          return raised(kind, plane, uc, vc, dc[0], 4.4, kind === "y" ? c.left : c.left, kind === "y" ? c.right || c.hi : c.right || c.hi);
        };
        [[side, 0], [side2, 1.5]].forEach(function(row){
          row[0].forEach(function(b){
            s += block(7.0, b[0], row[1], 1.4, 1.385, 1.5, BL[b[1]], { noTop: true });
            s += deco("x", x1, b[0] + .69, row[1] + .75, b[2]);
          });
        });
        /* the front: a column of two cubes each side of the arch */
        [[2.6, "red", ["heart", "yellow"], "green", "win"], [6.95, "yellow", ["tri", "red"], "red", ["star", "yellow"]]].forEach(function(cl){
          s += block(cl[0], 7.15, 0, 1.45, 1.45, 1.5, BL[cl[1]], { noTop: true }) + deco("y", y1, cl[0] + .725, .75, cl[2]);
          s += block(cl[0], 7.15, 1.5, 1.45, 1.45, 1.5, BL[cl[3]], { noTop: true }) + deco("y", y1, cl[0] + .725, 2.25, cl[4]);
        });
        /* the arch block, standing a little proud of the wall: the tunnel through it, the door set back in it, its face over them */
        var ab = BL.blue, ax0 = 4.05, ax1 = 6.95, az = 2.6, du0 = 4.68, du1 = 6.32, dz = 2.35;
        s += box(ax0, 7.15, 0, ax1 - ax0, yA - 7.15, az, ab, { sw: 1.6, si: 1 });
        var hole = D(onY(yA, T.archUV(du0, du1, 0, dz, 12)));
        s += F(hole, "#3B3150");
        var dr = D(onY(yA - .3, T.archUV(du0, du1, 0, dz, 12)));
        s += FO(dr, K.woodLight, 1.3) + L(D(onY(yA - .3, [[5.05, .05], [5.05, dz - .35]]), true) + D(onY(yA - .3, [[5.5, .05], [5.5, dz - .1]]), true) + D(onY(yA - .3, [[5.95, .05], [5.95, dz - .35]]), true), .9, K.woodShade);
        var kn = P(6.02, yA - .3, 1.05); s += circ(kn[0], kn[1], 1.5, "#F5C842", 1);
        var pw = T.porthole("y", yA - .3, 5.5, 1.72, .26, { night: n }); s += pw.s; lights += pw.lights;
        s += '<path d="' + D(onY(yA, rectUV(ax0, ax1, 0, az))) + " " + hole + '" fill="' + ab.left + '" fill-rule="evenodd" stroke="' + INK + '" stroke-width="1.6"/>';
        s += L(D(onY(yA, rectUV(ax0 + .1, ax1 - .1, .1, az - .1))), .8, ab.hi, .8) + L(D(onY(yA, T.archUV(du0 - .12, du1 + .12, 0, dz + .12, 12)), true).replace(/ Z$/, ""), .8, ab.hi, .8);
        s += raised("y", yA, 4.36, 2.18, "circle", 2.4, BL.yellow.left, BL.yellow.right) + raised("y", yA, 6.64, 2.18, "circle", 2.4, BL.yellow.left, BL.yellow.right);
        /* the plank over the arch */
        s += block(ax0, 7.15, az, ax1 - ax0, 1.45, 3.0 - az, BL.wood, { noTop: true, sw: 1.4 });
        /* the roof: a natural plank laid over the walls, then the big triangle block on it */
        var zb = 3.0, zs = 3.36, py0 = 3.0, py1 = 8.76, rx0 = 2.55, rx1 = 8.45, xm = 5.5, zr = zs + 3.15;
        s += block(2.45, 2.85, zb, 6.1, 6.05, zs - zb, BL.wood, { noTop: true, sw: 1.5 });
        if (snow) s += F(D([[2.45, 8.9, zs], [8.55, 8.9, zs], [8.55, 2.85, zs], [8.45, 2.85, zs], [8.45, 8.76, zs], [2.45, 8.76, zs]]), "#FFFFFF");
        /* three triangle blocks in a row, back to front: their slopes, the seams between them, the front one's face */
        var bc = { sky: 1, slate: 1, teal: 1 }[o.paint] ? BL.green : BL.blue, mc = { butter: 1, sand: 1, peach: 1 }[o.paint] ? BL.green : BL.yellow;
        var cuts = [py0, py0 + (py1 - py0) / 3, py0 + (py1 - py0) * 2 / 3, py1], cols = [{ c: bc.left, s: bc.right }, { c: mc.left, s: mc.right }, rf];
        cols.forEach(function(c, i){
          var a = cuts[i] + (i ? .02 : 0), b2 = cuts[i + 1] - .02;
          s += FO(D([[xm, a, zr], [xm, b2, zr], [rx1, b2, zs], [rx1, a, zs]]), c.s, 1.6);
          s += L(D([[xm + .14, a + .1, zr - .16], [xm + .14, b2 - .1, zr - .16]], true), 1, "#FFFFFF", .35) + L(D([[rx1 - .1, a + .12, zs + .12], [xm + .1, a + .12, zr - .1], [xm + .1, b2 - .12, zr - .1]], true), .8, c.c, .9);
        });
        var gable = [[rx0, py1, zs], [rx1, py1, zs], [xm, py1, zr]];
        s += FO(D(gable), rf.c, 1.8);
        s += L(D(onY(py1, [[rx0 + .42, zs + .12], [rx1 - .42, zs + .12], [xm, zr - .32]])), .9, "#FFFFFF", .45);
        /* the round window in the triangle, a raised star each side of it */
        pw = T.porthole("y", py1, xm, 4.55, .52, { night: n }); s += pw.s; lights += pw.lights;
        s += raised("y", py1, 4.36, 3.84, "star", 3.6, BL.yellow.left, BL.yellow.right) + raised("y", py1, 6.64, 3.84, "star", 3.6, BL.yellow.left, BL.yellow.right);
        if (snow){
          s += FO(D(onY(py1 + .01, [[xm, zr + .04], [xm - 1.05, zr - 1.08], [xm - .78, zr - .9], [xm - .52, zr - 1.02], [xm - .26, zr - .7], [xm, zr - .82], [xm + .26, zr - .7], [xm + .52, zr - 1.02], [xm + .78, zr - .9], [xm + 1.05, zr - 1.08]])), "#FFFFFF", 1.1);
          var cap = [[xm, py0, zr + .03], [xm, py1, zr + .03]], k2;
          for (k2 = 0; k2 <= 6; k2++){ var yy = py1 - (py1 - py0) * k2 / 6, dd = k2 % 2 ? .95 : .7; cap.push([xm + dd, yy, zr - dd * 1.07]); }
          s += FO(D(cap), "#FFFFFF", 1.1);
        }
        /* the chimney: a green cylinder block stood in the slope, smoking */
        var zAt = function(x){ return zr - (x - xm) * (zr - zs) / (rx1 - xm); };
        s += slopeCyl(7.15, 4.3, .44, zr + .05, zAt, BL.green);
        var ct = P(7.15, 4.3, zr + .05);
        s += ell(ct[0], ct[1], T.RX(.24), T.RY(.24), "#3B3150", 1) + (snow ? ell(ct[0] - 1.6, ct[1] - 1.4, 3.6, 1.4, "#FFFFFF", 0) : "") + T.smoke(ct[0] + 1, ct[1] - 7);
        var cq = P(7.38, 4.65, zr - 1.0); s += circ(cq[0], cq[1], 2.2, BL.yellow.left, 1);
        /* the top: a wooden tooth on a peg at the ridge's front end, a Timmy flag at its back */
        if (u.flag) s += T.flagOn(xm, py0 + .45, zr - .05, 2.0);
        s += T.cyl(xm, py1 - .42, zr - .25, .26, zr + .32, .26, BL.yellow.left, BL.yellow.right, BL.yellow.top, { sw: 1.4, si: .9 });
        var tt = P(xm, py1 - .42, zr + .32);
        s += T.tinyTooth(tt[0], tt[1] - 6.6, 1.35, "#FFFDF6") + T.HI("M" + f(tt[0] - 3.4) + " " + f(tt[1] - 10.4) + " q.4 -2 2.2 -2.4", 1.1);
        if (snow) s += ell(tt[0] - .4, tt[1] - 13.6, 4, 1.4, "#FFFFFF", 0);
        if (n) lights += T.glowAt.apply(null, P(5.5, yA + .3, 1.6).concat([12]));
        return { body: s, lights: lights };
      }
    }
  };

  /* ------------------------------------------------------------------ the scene: toy town -------------------------- */
  /* the far hills: quilt patches sewn in rows along the hill's line, stitched at every seam */
  function quilt(top, cols, stitch, x0, x1){
    var s = "", cw = 26, rh = 12, ci, r;
    for (ci = 0; x0 + ci * cw < x1; ci++){
      var xa = x0 + ci * cw, xb = Math.min(x1, xa + cw);
      for (r = 0; r < 7; r++){
        var up = [], dn = [];
        for (var t = 0; t <= 4; t++){ var x = xa + (xb - xa) * t / 4; up.push([x, top(x) + r * rh]); dn.push([x, top(x) + (r + 1) * rh]); }
        s += F(D2(up.concat(dn.reverse())), cols[(ci * 3 + r * 2 + (ci % 2) * r) % cols.length]);
      }
    }
    var st = "";
    for (r = 1; r < 7; r++){ var line = []; for (var x2 = x0; x2 <= x1; x2 += 6) line.push(f(x2) + " " + f(top(x2) + r * rh - 1.6)); st += "M" + line.join(" L") + " "; }
    for (ci = 1; x0 + ci * cw < x1; ci++){ var xs = x0 + ci * cw - 1.6; st += "M" + f(xs) + " " + f(top(xs) + 1.6) + " V" + f(top(xs) + 7 * rh) + " "; }
    return s + '<path d="' + st + '" fill="none" stroke="' + stitch + '" stroke-width="1.1" stroke-dasharray="2.4 2.4" opacity=".8"/>';
  }
  /* the stacking-ring tower: fat rings from big at the bottom to small at the top, on a peg with a ball on top */
  function rings(x, y, k, cols, ball, wood, snow){
    var s = "", h = 7.4 * k, i, w;
    s += L("M" + f(x) + " " + f(y) + " V" + f(y - h * cols.length - 6 * k), 3.6 * k + 2) + L("M" + f(x) + " " + f(y) + " V" + f(y - h * cols.length - 6 * k), 3.6 * k, wood);
    for (i = 0; i < cols.length; i++){
      w = (17 - i * 2.1) * k;
      var yb = y - i * h, yt = yb - h, r = h / 2, c = cols[i];
      var d = "M" + f(x - w + r) + " " + f(yt) + " H" + f(x + w - r) + " A" + f(r) + " " + f(r) + " 0 0 1 " + f(x + w - r) + " " + f(yb) + " Q" + f(x) + " " + f(yb + 2.6 * k) + " " + f(x - w + r) + " " + f(yb) + " A" + f(r) + " " + f(r) + " 0 0 1 " + f(x - w + r) + " " + f(yt) + " Z";
      s += F(d, c[0]) + F("M" + f(x + w * .45) + " " + f(yt + .6) + " H" + f(x + w - r) + " A" + f(r) + " " + f(r) + " 0 0 1 " + f(x + w - r) + " " + f(yb) + " Q" + f(x + w * .6) + " " + f(yb + 1.6 * k) + " " + f(x + w * .3) + " " + f(yb + 1.4 * k) + " Q" + f(x + w * .55) + " " + f(yb - h * .4) + " " + f(x + w * .45) + " " + f(yt + .6) + " Z", c[1], .9) + O(d, 1.2);
      s += L("M" + f(x - w + r * .9) + " " + f(yt + r * .7) + " Q" + f(x - w * .55) + " " + f(yt + r * .2) + " " + f(x - w * .2) + " " + f(yt + r * .4), 1.3, "#FFFFFF", .6);
    }
    var bt = y - h * cols.length - 5 * k;
    s += circ(x, bt, 6.4 * k, ball[0], 1.3) + F("M" + f(x + 1.6 * k) + " " + f(bt - 6.2 * k) + " A" + f(6.4 * k) + " " + f(6.4 * k) + " 0 0 1 " + f(x + 1.6 * k) + " " + f(bt + 6.2 * k) + " Q" + f(x + 4.6 * k) + " " + f(bt) + " " + f(x + 1.6 * k) + " " + f(bt - 6.2 * k) + " Z", ball[1], .8) + circ(x - 2.2 * k, bt - 2.4 * k, 1.6 * k, "#FFFFFF", 0).replace("/>", ' opacity=".7"/>');
    if (snow) s += FO("M" + f(x - 5.4 * k) + " " + f(bt - 3 * k) + " A" + f(6.4 * k) + " " + f(6.4 * k) + " 0 0 1 " + f(x + 5.4 * k) + " " + f(bt - 3 * k) + " Q" + f(x + 2.6 * k) + " " + f(bt - 1.4 * k) + " " + f(x) + " " + f(bt - 2.6 * k) + " Q" + f(x - 2.6 * k) + " " + f(bt - 1.2 * k) + " " + f(x - 5.4 * k) + " " + f(bt - 3 * k) + " Z", "#FFFFFF", .9);
    return s;
  }
  /* a diamond kite with a bow tail and its string */
  function kite(x, y, k){
    var q = function(a, b){ return f(x + a * k) + " " + f(y + b * k); };
    var s = L("M" + q(1, 15) + " Q" + q(30, 50) + " " + q(52, 104), .9, INK, .7);
    s += L("M" + q(0, 14) + " Q" + q(-8, 26) + " " + q(-2, 36) + " Q" + q(4, 46) + " " + q(-6, 56), 1, INK, .8);
    [[-6, 25, "#F5C842"], [-2, 36, "#3FA2E0"], [-1, 47, "#52BF5C"]].forEach(function(b){ s += FO("M" + q(b[0], b[1]) + " l" + f(-3.4 * k) + " " + f(-2.2 * k) + " v" + f(4.4 * k) + " z M" + q(b[0], b[1]) + " l" + f(3.4 * k) + " " + f(-2.2 * k) + " v" + f(4.4 * k) + " z", b[2], .8); });
    s += FO("M" + q(0, -16) + " L" + q(11, -1) + " L" + q(0, 14) + " L" + q(-11, -1) + " Z", "#E5484D", 1.4) + F("M" + q(0, -16) + " L" + q(11, -1) + " L" + q(0, -1) + " Z", "#F5C842") + F("M" + q(0, -1) + " L" + q(-11, -1) + " L" + q(0, 14) + " Z", "#3FA2E0") + O("M" + q(0, -16) + " L" + q(11, -1) + " L" + q(0, 14) + " L" + q(-11, -1) + " Z", 1.4);
    s += L("M" + q(0, -16) + " L" + q(0, 14) + " M" + q(-11, -1) + " L" + q(11, -1), .9);
    return G("tp-float", s);
  }
  /* a cotton-ball cloud: round puffs, a few fibers teased out at the edge */
  function cotton(x, y, k, c){
    var puffs = [[-12, 2, 7], [-4, -3, 9], [7, -2, 8], [14, 3, 6], [2, 4, 7.4]], s = "", ink = "", fib = "";
    puffs.forEach(function(q){ ink += circ(x + q[0] * k, y + q[1] * k, q[2] * k + 1.3, INK); });
    puffs.forEach(function(q){ s += circ(x + q[0] * k, y + q[1] * k, q[2] * k, c[0]); });
    s += F("M" + f(x - 14 * k) + " " + f(y + 6 * k) + " Q" + f(x) + " " + f(y + 12 * k) + " " + f(x + 16 * k) + " " + f(y + 6 * k) + " Q" + f(x + 4 * k) + " " + f(y + 8 * k) + " " + f(x - 14 * k) + " " + f(y + 6 * k) + " Z", c[1]);
    /* the fibers: soft wisps in the cloud's own shade off its two ends (ink ticks read as stray marks) */
    [[-18.4, 2.6, -5, -.6, -7.4, 1.2], [19.4, 3.4, 4.6, -.8, 7, .6]].forEach(function(q){ fib += "M" + f(x + q[0] * k) + " " + f(y + q[1] * k) + " q" + f(q[2] * k) + " " + f(q[3] * k) + " " + f(q[4] * k) + " " + f(q[5] * k) + " "; });
    return G("tp-cloud", ink + s + '<path d="' + fib + '" fill="none" stroke="' + c[1] + '" stroke-width="' + f(2.6 * k + .6) + '" stroke-linecap="round"/>');
  }
  /* the mobile: a wooden bar on a string from the top of the sky, a star, the moon and a cloud hanging from it */
  function mobile(o){
    var s = "", bar = [[262, 16], [344, 12]], c = [303, 14];
    s += L("M" + c[0] + " -4 V" + c[1], 1, "#D9D4EF", .9) + L("M" + bar[0].join(" ") + " L" + bar[1].join(" "), 3.6) + L("M" + bar[0].join(" ") + " L" + bar[1].join(" "), 2, K.woodLight) + circ(c[0], c[1], 2, "#F5C842", .9);
    s += L("M262 16 V32 M344 12 V27", 1, "#D9D4EF", .9);
    s += '<g class="tp-float">' + T.star5(262, 39, 7, "#FFE27A") + "</g>" + '<g class="tp-float">' + cotton(344, 33, .5, ["#F4F1FF", "#D9D4EF"]) + "</g>";
    s += L("M303 14 V24", 1, "#D9D4EF", .9) + T.moon(303, 36);
    return s;
  }
  /* a glow-in-the-dark star sticker */
  function glowStar(x, y, r){ return '<g class="tp-twinkle">' + T.star5(x, y, r, "#EEFFB0").replace('stroke="' + INK + '"', 'stroke="#B8D86A"').replace('stroke-width="1.2"', 'stroke-width=".8"') + "</g>"; }
  /* a wooden toy tree: a round base, a peg trunk and a cone of green with a rounded tip */
  function toyTree(x, y, k, c, wood){
    var s = ell(x, y, 8 * k, 3 * k, wood[1], 1.1) + ell(x, y - 1.4 * k, 8 * k, 3 * k, wood[0], 1.1);
    s += FO("M" + f(x - 2 * k) + " " + f(y - 1.4 * k) + " v" + f(-7 * k) + " h" + f(4 * k) + " v" + f(7 * k) + " q" + f(-2 * k) + " " + f(1.2 * k) + " " + f(-4 * k) + " 0 z", wood[0], 1.1);
    var d = "M" + f(x - 10 * k) + " " + f(y - 8 * k) + " Q" + f(x - 4 * k) + " " + f(y - 30 * k) + " " + f(x) + " " + f(y - 34 * k) + " Q" + f(x + 4 * k) + " " + f(y - 30 * k) + " " + f(x + 10 * k) + " " + f(y - 8 * k) + " Q" + f(x) + " " + f(y - 4.6 * k) + " " + f(x - 10 * k) + " " + f(y - 8 * k) + " Z";
    s += F(d, c[0]) + F("M" + f(x + 1.6 * k) + " " + f(y - 33 * k) + " Q" + f(x + 4 * k) + " " + f(y - 30 * k) + " " + f(x + 10 * k) + " " + f(y - 8 * k) + " Q" + f(x + 6 * k) + " " + f(y - 6 * k) + " " + f(x + 3 * k) + " " + f(y - 5.6 * k) + " Q" + f(x + 4.6 * k) + " " + f(y - 20 * k) + " " + f(x + 1.6 * k) + " " + f(y - 33 * k) + " Z", c[1], .9) + O(d, 1.3);
    return s + L("M" + f(x - 5 * k) + " " + f(y - 12 * k) + " Q" + f(x - 4 * k) + " " + f(y - 22 * k) + " " + f(x - 1.4 * k) + " " + f(y - 28 * k), 1.3, "#FFFFFF", .5);
  }
  /* a toy ball in three painted segments */
  function ball(x, y, r, cols){
    var s = ell(x + r * .2, y + r * .9, r * .9, r * .3, "#000", 0, .12) + circ(x, y, r, cols[0], 1.2);
    s += F("M" + f(x - r * .3) + " " + f(y - r * .95) + " Q" + f(x + r * .5) + " " + f(y) + " " + f(x - r * .3) + " " + f(y + r * .95) + " A" + f(r) + " " + f(r) + " 0 0 1 " + f(x - r * .3) + " " + f(y - r * .95) + " Z", cols[1]);
    s += F("M" + f(x + r * .3) + " " + f(y - r * .95) + " Q" + f(x + r * 1.0) + " " + f(y) + " " + f(x + r * .3) + " " + f(y + r * .95) + " A" + f(r) + " " + f(r) + " 0 0 0 " + f(x + r * .3) + " " + f(y - r * .95) + " Z", cols[2]);
    return s + O("M" + f(x) + " " + f(y) + " m" + f(-r) + " 0 a" + f(r) + " " + f(r) + " 0 1 0 " + f(2 * r) + " 0 a" + f(r) + " " + f(r) + " 0 1 0 " + f(-2 * r) + " 0", 1.2) + L("M" + f(x - r * .3) + " " + f(y - r * .95) + " Q" + f(x + r * .5) + " " + f(y) + " " + f(x - r * .3) + " " + f(y + r * .95) + " M" + f(x + r * .3) + " " + f(y - r * .95) + " Q" + f(x + r * 1.0) + " " + f(y) + " " + f(x + r * .3) + " " + f(y + r * .95), .9) + circ(x - r * .45, y - r * .4, r * .2, "#FFFFFF", 0).replace("/>", ' opacity=".7"/>');
  }
  /* the path: foam puzzle pieces fitted end to end, in the toy colors, each one's knob in the next one's socket. The kit
     lays its stepping stones (the scene's path: "stones") from whatever home's door; these lie over them, drawn first of
     everything standing (so every home, lamp, toy and Timmy stands on them), from behind the furthest-back door to where
     the ground runs out, so they cover the stones whichever home is up. */
  var PZ = { x0: 4.8, x1: 6.2, y: 7.3, len: 1.4, end: 27.6 };
  function pzEdge(a, b, n, sig){
    var Lg = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / Lg, uy = (b[1] - a[1]) / Lg;
    var at = function(t, s){ return [a[0] + ux * t + n[0] * s, a[1] + uy * t + n[1] * s, 0]; };
    if (!sig) return [at(0, 0)];
    var pts = [at(0, 0), at(.36 * Lg, 0)];
    for (var k = 0; k <= 12; k++){ var th = (225 - k * 22.5) * Math.PI / 180; pts.push(at(.5 * Lg + Math.cos(th) * .19, sig * (.2 + Math.sin(th) * .19))); }
    return pts.concat([at(.64 * Lg, 0)]);
  }
  function toyPath(o){
    var n = o.night, sn = o.snow, cols = [BL.red, BL.yellow, BL.blue, BL.green, BL.purple], sides = "", tops = "";
    for (var i = 0, y = PZ.y; y < PZ.end; i++, y += PZ.len){
      var x0 = PZ.x0, x1 = PZ.x1, y1 = y + PZ.len, c = cols[i % cols.length];
      var pts = [].concat(
        pzEdge([x0, y], [x1, y], [0, -1], i ? -1 : 0),
        pzEdge([x1, y], [x1, y1], [1, 0], i % 2 ? 1 : 0),
        pzEdge([x1, y1], [x0, y1], [0, 1], 1),
        pzEdge([x0, y1], [x0, y], [-1, 0], i % 2 ? 0 : 1));
      var d = D(pts), m = P(5.5, y + PZ.len / 2, 0);
      sides += '<path d="' + d + '" transform="translate(0 2.2)" fill="' + c.right + '" stroke="' + INK + '" stroke-width="1.2"/>';
      tops += FO(d, sn ? c.left : n ? c.left : c.top, 1.2);
      if (sn) tops += ell(m[0] - .6, m[1] - .2, 8.6, 3.8, "#FFFFFF", 0) + ell(m[0] + 2.6, m[1] + .8, 3, 1.2, "#DDE8F2", 0);
      else tops += T.HI(D([[x0 + .22, y + .3, 0], [x0 + .22, y + .85, 0]], true), 1.3);
    }
    return '<g class="tp-pz">' + sides + tops + "</g>";
  }
  var QTOP = function(x){ return 112 - 10 * Math.sin(x / 58 + .3) - 4 * Math.sin(x / 21 + 1.1); };
  var scenes = {
    "toy-town": T.hillScene({
      note: "A playroom world at toy scale: quilt-patch hills, a giant stacking-ring tower and block towers on the skyline, a kite and cotton-ball clouds, a path of puzzle pieces",
      path: "stones", lamp: "post", skirt: "grass", grade: ["#FFE0C2", .05],
      tree: function(b, o){
        var n = o.night, c = o.snow ? ["#F4F8FB", "#C9D9E6"] : n ? ["#3F7A55", "#2F6044"] : ["#5CC46A", "#3E9A52"], wood = n ? ["#A0825E", "#7A6248"] : [K.woodLight, K.wood];
        var s = toyTree(b[0], b[1], 1.45, c, wood);
        if (o.snow) s += F("M" + f(b[0] - 5) + " " + f(b[1] - 39) + " Q" + f(b[0]) + " " + f(b[1] - 52) + " " + f(b[0] + 5) + " " + f(b[1] - 39) + " q-2.6 2 -5 0 q-2.6 2 -5 0 z", "#FFFFFF");
        return { s: s, bits: G("tp-drop", circ(b[0] + 6, b[1] - 24, 2.8, "#E5484D", .9) + L("M" + f(b[0] + 6) + " " + f(b[1] - 26.6) + " l.6 -1.8", .9)) };
      },
      ground: function(o){ return o.snow ? ["#F7FBFF", "#E8F0F8", "#D6E4F1", "#BCD2E6"] : o.night ? ["#5A9A6E", "#4E8C62", "#427D56", "#346846"] : ["#A6DC8E", "#95D07E", "#7FC16C", "#5EA455"]; },
      sky: function(o){
        if (o.night) return T.bands(["#1A1F52", "#222A62", "#2B3570", "#35407C", "#404B86"], 0, 150) + T.starField(41, 18, 110) +
          glowStar(70, 26, 4.4) + glowStar(118, 60, 3.4) + glowStar(196, 22, 3.8) + glowStar(232, 58, 3) + glowStar(150, 36, 2.6) + mobile(o);
        return T.bands(["#BFE4F8", "#CAE9F7", "#D5EEF6", "#E0F2F3", "#EBF5EE"], 0, 150) + T.sun(80, 40) + T.cloud(196, 22, .6) + cotton(150, 58, .62, ["#FFFFFF", "#E6EEF6"]) + kite(302, 30, 1);
      },
      far: function(o){
        var n = o.night, sn = o.snow, s = "";
        var qc = sn ? ["#FFFFFF", "#EEF4FA", "#E3ECF5", "#F6F9FC", "#DCE7F2"] : n ? ["#4E6E7E", "#5B5F86", "#4B7A68", "#66597E", "#5A7590", "#4F6A5C"] : ["#B2DD98", "#F6CF86", "#98D0EC", "#F4B2B0", "#CDBBEE", "#C2E6A8", "#FCE6A0"];
        /* the quilt hills, with a scalloped binding along their top */
        s += quilt(QTOP, qc, sn ? "#B9CCDD" : n ? "#9AA6C8" : "#FFFFFF", -6, 410);
        s += L("M" + T.trace(QTOP, -6, 410, 6).map(function(q){ return f(q[0]) + " " + f(q[1]); }).join(" L"), 1.4, INK, .5);
        /* the stacking-ring tower on the left, the block towers on the right, their feet behind the hill */
        var rc = n ? [["#8A4A64", "#6E3A50"], ["#9A6A48", "#7A5238"], ["#9A8A4E", "#7A6C3C"], ["#4E7E5A", "#3C6446"], ["#4A6A9A", "#3A5480"]]
          : [["#E5484D", "#B8323A"], ["#F59A4E", "#C96A2A"], ["#F5C842", "#CC9A1E"], ["#52BF5C", "#2F8F44"], ["#3FA2E0", "#2675B0"]];
        /* (opaque: at any less, the kite's tail and string and the stars behind them show through as ghost lines) */
        s += "<g>" + rings(122, 118, .95, rc, n ? ["#7A5A9A", "#5E4480"] : ["#9B7BE0", "#6E50B8"], n ? "#8A7458" : K.woodLight, sn);
        /* the block towers on the right, a little snow on their tops when it snows */
        var tc = function(c){ return n ? { top: "#6E78A0", left: "#5C6690", right: "#46507A" } : sn ? { top: "#FFFFFF", left: c.left, right: c.right } : c; }, dk = n ? "#8E98C0" : "";
        s += cube(296, 138, 17, tc(BL.yellow), ["star", dk || "#E5484D"]) + cube(298, 121, 17, tc(BL.blue), ["circle", dk || "#FFFDF6"]) + cube(294, 104, 17, tc(BL.red), ["heart", dk || "#F5C842"]);
        s += cube(332, 144, 15, tc(BL.green), ["tri", dk || "#F5C842"]) + cube(334, 129, 15, tc(BL.purple), ["tooth", dk || "#FFFDF6"]);
        return s + "</g>";
      },
      landExtra: function(o){
        var c = o.snow ? "#C9D9E6" : o.night ? "#7FB894" : "#D6F0C4";
        return '<path d="M44 236 Q120 218 200 232 Q280 246 356 226 M70 262 Q150 250 230 262" fill="none" stroke="' + c + '" stroke-width="1.2" stroke-dasharray="3 3" opacity=".9"/>';
      },
      flat: function(o, on){
        if (o.snow) return T.scatter(171, 8, on, function(sx, sy, i){ return circ(sx, sy - 1.6, 1.9, ["#E5484D", "#3FA2E0", "#F5C842"][i % 3], .8); }).join("");
        var n = o.night;
        var s = T.scatter(172, 20, on, function(sx, sy){ return T.tuft(sx, sy, n ? "#3E7A50" : "#6CB060", .8); }).join("");
        /* marbles in the grass, a swirl of color in each */
        s += T.scatter(173, 10, on, function(sx, sy, i){ var c = n ? ["#8E98C0", "#9A7AB8", "#6EA8A0"][i % 3] : ["#7FC8F0", "#F59A9C", "#A9E08E", "#FFD86B"][i % 4]; return circ(sx, sy - 1.8, 2.2, c, .8) + L("M" + f(sx - 1.2) + " " + f(sy - 2.4) + " q1.2 -1.2 2.2 .2", .8, "#FFFFFF", .8); }).join("");
        return s;
      },
      props: function(o, on){
        var n = o.night, sn = o.snow;
        var cc = function(c){ return sn ? { top: "#FFFFFF", left: c.left, right: c.right } : n ? { top: c.right, left: c.left, right: c.right } : c; };
        return T.scatter(174, 10, on, function(sx, sy, i, Rr, x, y){
          var s, k = i % 5;
          if (k === 0) s = toyTree(sx, sy, 1, sn ? ["#F4F8FB", "#C9D9E6"] : n ? ["#3F7A55", "#2F6044"] : ["#5CC46A", "#3E9A52"], n ? ["#A0825E", "#7A6248"] : [K.woodLight, K.wood]) + T.tuft(sx + 8, sy + 1, n ? "#3E7A50" : "#6CB060", .9);
          else if (k === 1) s = ell(sx, sy, 15, 4, "#000", 0, .12) + cube(sx - 5, sy + 1, 10, cc(BL.red), ["star", "#F5C842"]) + cube(sx + 6, sy + 2, 10, cc(BL.blue), ["circle", "#FFFDF6"]) + cube(sx, sy - 9, 10, cc(BL.yellow), ["heart", "#E5484D"]);
          else if (k === 2) s = ball(sx, sy - 6, 6.4, n ? ["#8E5A6E", "#C9B48A", "#5A7AA0"] : ["#E5484D", "#FFFDF6", "#3FA2E0"]) + (sn ? ell(sx - 1, sy - 12, 4, 1.4, "#FFFFFF", 0) : "");
          else if (k === 3) s = ell(sx + 1, sy, 9, 2.6, "#000", 0, .12) + cube(sx, sy + 1, 9, cc(BL.green), ["tri", "#FFFDF6"]) + T.tuft(sx - 7, sy + 1, n ? "#3E7A50" : "#6CB060", .9);
          else s = ell(sx, sy, 10, 3, "#000", 0, .12) + rings(sx, sy, .42, n ? [["#8A4A64", "#6E3A50"], ["#9A8A4E", "#7A6C3C"], ["#4E7E5A", "#3C6446"], ["#4A6A9A", "#3A5480"]] : [["#E5484D", "#B8323A"], ["#F5C842", "#CC9A1E"], ["#52BF5C", "#2F8F44"], ["#3FA2E0", "#2675B0"]], n ? ["#7A5A9A", "#5E4480"] : ["#9B7BE0", "#6E50B8"], n ? "#8A7458" : K.woodLight) + (sn ? ell(sx, sy - 17, 3, 1.1, "#FFFFFF", 0) : "");
          return { x: x, y: y, s: s };
        }).concat([{ x: -60, y: -60, s: toyPath(o) }]);
      },
      fg: function(o){ return o.night ? T.firefly(90, 200, .4) + T.firefly(316, 214, 1.5) + T.firefly(262, 178, 2.6) : ""; }
    })
  };

  /* ------------------------------------------------------------------ the yard -------------------------------------- */
  /* the spinning top: a striped wooden top on its point, its flat crown painted in wedges (it turns while the egg plays) */
  var TOP = { x: 1.8, y: 1.8, zr: 1.8, r: .92 };
  function spinTop(o){
    var x = TOP.x, y = TOP.y, s = "", b = P(x, y, 0), c = P(x, y, TOP.zr), ax = T.RX(TOP.r), ay = T.RY(TOP.r), i;
    var wood = o.night ? ["#C9A47A", "#9C7A54"] : ["#E9C493", "#B98A57"];
    /* the body: a full cone curving down to the point, its stripes, its shade */
    var body = "M" + f(c[0] - ax) + " " + f(c[1]) + " C" + f(c[0] - ax) + " " + f(c[1] + 6) + " " + f(b[0] - 3) + " " + f(b[1] - 3.4) + " " + f(b[0]) + " " + f(b[1]) +
      " C" + f(b[0] + 3) + " " + f(b[1] - 3.4) + " " + f(c[0] + ax) + " " + f(c[1] + 6) + " " + f(c[0] + ax) + " " + f(c[1]) + " A" + f(ax) + " " + f(ay) + " 0 0 1 " + f(c[0] - ax) + " " + f(c[1]) + " Z";
    s += F(body, wood[0]);
    var band = function(t0, t1, col){
      var w0 = ax * (1 - t0 * .82), w1 = ax * (1 - t1 * .82), y0 = c[1] + t0 * (b[1] - c[1]) * .92, y1 = c[1] + t1 * (b[1] - c[1]) * .92, h0 = ay * (1 - t0 * .82), h1 = ay * (1 - t1 * .82);
      return F("M" + f(c[0] - w0) + " " + f(y0) + " A" + f(w0) + " " + f(h0) + " 0 0 0 " + f(c[0] + w0) + " " + f(y0) + " L" + f(c[0] + w1) + " " + f(y1) + " A" + f(w1) + " " + f(h1) + " 0 0 1 " + f(c[0] - w1) + " " + f(y1) + " Z", col);
    };
    s += band(.08, .26, "#E5484D") + band(.36, .52, "#3FA2E0") + band(.6, .72, "#F5C842");
    s += F("M" + f(c[0] + ax * .3) + " " + f(c[1] + ay * .95) + " C" + f(c[0] + ax * .4) + " " + f(c[1] + 10) + " " + f(b[0] + 1.6) + " " + f(b[1] - 6) + " " + f(b[0]) + " " + f(b[1]) + " C" + f(b[0] + 3) + " " + f(b[1] - 3.4) + " " + f(c[0] + ax) + " " + f(c[1] + 6) + " " + f(c[0] + ax) + " " + f(c[1]) + " Z", INK, .16);
    s += O(body, 1.6) + T.HI("M" + f(c[0] - ax * .8) + " " + f(c[1] + 4) + " Q" + f(c[0] - ax * .55) + " " + f(c[1] + 9) + " " + f(c[0] - ax * .2) + " " + f(c[1] + 12), 1.4);
    /* the crown: its rim, then the painted wedges, turning */
    s += ell(c[0], c[1] + 1.2, ax, ay, wood[1], 1.3);
    var wedges = "", cols = ["#E5484D", "#FFFDF6", "#3FA2E0", "#FFFDF6", "#F5C842", "#FFFDF6", "#52BF5C", "#FFFDF6"];
    for (i = 0; i < 8; i++){ var a0 = i * Math.PI / 4, a1 = (i + 1) * Math.PI / 4, R0 = TOP.r * .92;
      wedges += '<path d="M0 0 L' + f(Math.cos(a0) * R0 * 100) / 100 + " " + f(Math.sin(a0) * R0 * 100) / 100 + " A" + R0 + " " + R0 + " 0 0 1 " + f(Math.cos(a1) * R0 * 100) / 100 + " " + f(Math.sin(a1) * R0 * 100) / 100 + ' Z" fill="' + cols[i] + '" stroke="' + INK + '" stroke-width=".7"/>'; }
    s += ell(c[0], c[1], ax, ay, wood[0], 1.3) + T.spinner([x, y, TOP.zr], [1, 0, 0], [0, 1, 0], wedges + '<circle cx="0" cy="0" r="' + (TOP.r * .92) + '" fill="none" stroke="' + INK + '" stroke-width="1"/>');
    /* the handle: a short peg with a round knob */
    s += T.cyl(x, y, TOP.zr, .13, TOP.zr + .62, .1, wood[0], wood[1], wood[0], { sw: 1.2, si: .8 });
    var kn = P(x, y, TOP.zr + .72); s += circ(kn[0], kn[1], 3, "#E5484D", 1.2) + circ(kn[0] - 1, kn[1] - 1, .9, "#FFFFFF");
    if (o.snow) s += ell(c[0] - 3, c[1] - 1, 6, 1.8, "#FFFFFF", 0, .9);
    return s;
  }
  /* the jack-in-the-box: where its parts sit */
  var JB = { x0: .95, y0: .95, w: 1.6, h: 1.55, lid: .14, cx: 1.75, cy: 1.75 };
  function jackTooth(x, y){
    var s = T.tinyTooth(x, y, 2.3, "#FFFDF6");
    s += circ(x - 3.2, y - 4.2, 1.5, INK) + circ(x + 3.2, y - 4.2, 1.5, INK) + circ(x - 2.7, y - 4.8, .5, "#FFFFFF") + circ(x + 3.7, y - 4.8, .5, "#FFFFFF");
    s += F("M" + f(x - 2.6) + " " + f(y - 1.6) + " Q" + f(x) + " " + f(y + 2.4) + " " + f(x + 2.6) + " " + f(y - 1.6) + " Z", "#6B2B3A") + O("M" + f(x - 2.6) + " " + f(y - 1.6) + " Q" + f(x) + " " + f(y + 2.4) + " " + f(x + 2.6) + " " + f(y - 1.6) + " Z", .9);
    s += ell(x - 6, y - 1.8, 1.8, 1, "#FF8FA3", 0, .8) + ell(x + 6, y - 1.8, 1.8, 1, "#FF8FA3", 0, .8);
    /* a polka-dot bow tie */
    s += FO("M" + f(x) + " " + f(y + 4.6) + " l-5 -2.6 v5.2 z M" + f(x) + " " + f(y + 4.6) + " l5 -2.6 v5.2 z", "#E5484D", .9) + circ(x, y + 4.6, 1.3, "#C9363B", .8) + circ(x - 3.2, y + 4, .6, "#FFFDF6") + circ(x + 3.4, y + 5.4, .6, "#FFFDF6");
    return s;
  }
  /* the spring, a stack of coils */
  function coil(x, y0, y1, n){
    var s = "", i, h = (y0 - y1) / n;
    var d = "M" + f(x) + " " + f(y0);
    for (i = 0; i < n; i++){ var yy = y0 - i * h; d += " C" + f(x + 7.4) + " " + f(yy - h * .1) + " " + f(x + 7.4) + " " + f(yy - h * .55) + " " + f(x) + " " + f(yy - h * .55) + " C" + f(x - 7.4) + " " + f(yy - h * .55) + " " + f(x - 7.4) + " " + f(yy - h) + " " + f(x) + " " + f(yy - h); }
    s += L(d, 3.6) + L(d, 1.8, "#D9DFE5") + L(d, .6, "#FFFFFF", .7);
    return s;
  }
  /* the rocking horse: drawn in its side's plane (its own pixels, x toward its head, y down), on rockers either side */
  var RH = { x: 1.75, yN: 2.12, yF: 1.6, rN: 2.5, rF: 1.22 };
  function onSide(Y, s){ var q = P(RH.x, Y, 0); return '<g transform="matrix(.866 .5 0 1 ' + f(q[0]) + " " + f(q[1]) + ')">' + s + "</g>"; }
  function rocker(Y, c){
    var d = "M-19.4 -9.4 Q-21.4 -6.2 -18.6 -5.2 Q0 7 18.6 -5.2 Q21.4 -6.2 19.4 -9.4 Q0 2.6 -19.4 -9.4 Z";
    return onSide(Y, '<path d="' + d + '" fill="' + c[0] + '" stroke="' + INK + '" stroke-width="1.6"/><path d="M-17 -6.4 Q0 4 17 -6.4" fill="none" stroke="' + c[1] + '" stroke-width="1"/>');
  }
  /* the body (a barrel) and the neck and head, as one silhouette: their ink first, then their fills, so the seam between
     them doesn't show; off is how far the far side sits behind the near one (its own pixels) */
  var BARREL = "M-13 -19.6 C-13.6 -24.4 -9 -26.6 -4 -26.2 L6 -26 C10 -26 13.6 -24 13.6 -20.4 C13.4 -16 7 -14.4 0 -14.4 C-7.4 -14.4 -12.6 -15.4 -13 -19.6 Z";
  /* the neck up to the poll, a pointed ear, the forehead rounding into the face, a tapered muzzle with a round nose, the
     chin, the jaw back to a rounded jowl, the throat down to the chest */
  var NECK = "M3.6 -23.6 C7 -30 11 -38 15.2 -41.2 C14.8 -43.4 14.8 -45.8 15.6 -47.2 C16.8 -46.2 17.8 -44.6 18 -42.6 C20.6 -41.8 22.8 -39.6 24 -37.2 C25 -35.4 26 -34.4 26 -32.8 C26 -31 24.4 -30.4 22.8 -30.8 C20.6 -31 18.6 -30.2 17.2 -30.6 C16 -30.9 15.4 -29.4 15 -27.6 C14.6 -25.4 14.2 -23 14 -20.6 Z";
  var SADDLE = "M-7.6 -26 C-8 -29.2 -6 -29.6 -4.6 -27.6 C-2.6 -26.8 .6 -26.8 2.2 -27.8 C3.6 -30 5.4 -29 4.8 -26 C3 -24 -5.6 -24 -7.6 -26 Z";
  function horseSil(fill, off){
    var tr = function(d, k){ return k ? ' transform="translate(' + f(off * k) + " " + f(-off * k) + ')"' : ""; };
    return '<path d="' + BARREL + '"' + tr(BARREL, 1) + ' fill="' + INK + '" stroke="' + INK + '" stroke-width="3"/><path d="' + NECK + '"' + tr(NECK, .3) + ' fill="' + INK + '" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="' + BARREL + '"' + tr(BARREL, 1) + ' fill="' + fill + '"/><path d="' + NECK + '"' + tr(NECK, .3) + ' fill="' + fill + '"/>';
  }
  function horseBody(c, near){
    if (!near) return horseSil(c[0], 5) + '<path d="' + SADDLE + '" transform="translate(5 -5)" fill="#B8323A" stroke="' + INK + '" stroke-width="1.3"/>';
    var s = horseSil(c[0], 0);
    s += '<path d="M-12 -17.4 C-6 -15 6 -15 12.8 -18 C11.4 -15.6 6.6 -14.4 0 -14.4 C-7 -14.4 -11.4 -15.2 -12 -17.4 Z" fill="' + c[1] + '" opacity=".85"/><path d="M14 -20.6 C14.2 -23 14.6 -25.4 15 -27.6 C15.4 -29.4 16 -30.9 17.2 -30.6 C15.6 -30.4 14.4 -29 13.9 -27.4 C13.5 -25.6 13.2 -23.2 13 -21 Z" fill="' + c[1] + '" opacity=".8"/>';
    [[-8.6, -21, 1.7], [-4, -18.4, 1.4], [2.4, -18.2, 1.6], [7.6, -20.4, 1.3], [-1.4, -22.2, 1.1], [-10.6, -17.8, 1], [5, -23, 1], [10.2, -27.6, 1.2], [13, -33, 1]].forEach(function(q){ s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" fill="' + c[2] + '"/>'; });
    /* the muzzle, the eye, the nostril; the round end of the wooden handle through its head */
    s += '<path d="M22.7 -39.2 C23.3 -38.4 23.7 -37.8 24 -37.2 C25 -35.4 26 -34.4 26 -32.8 C26 -31 24.4 -30.4 22.8 -30.8 C22.4 -30.9 22 -30.9 21.6 -30.95 Q22.2 -35 22.7 -39.2 Z" fill="' + c[3] + '"/>';
    s += '<circle cx="19.9" cy="-38.3" r="1.25" fill="' + INK + '"/><circle cx="20.3" cy="-38.7" r=".42" fill="#FFFFFF"/><path d="M24.5 -34.1 l1 .35 M25.1 -31.5 q-.9 .3 -1.7 -.1" fill="none" stroke="' + INK + '" stroke-width="1" stroke-linecap="round"/>';
    /* the handle: a wooden peg through the head, its end sticking out toward you */
    s += '<path d="M15.8 -37 L14.4 -35.6" stroke="' + INK + '" stroke-width="4.6" stroke-linecap="round"/><path d="M15.8 -37 L14.4 -35.6" stroke="#B98A57" stroke-width="2.4" stroke-linecap="round"/>' +
      '<ellipse cx="14.3" cy="-35.5" rx="1.25" ry="1.5" transform="rotate(-45 14.3 -35.5)" fill="#E6BD8A" stroke="' + INK + '" stroke-width="1"/>';
    /* the bridle: a noseband where the muzzle starts, a cheek strap from the ring at the mouth up behind the eye to the poll,
       and the reins back to the saddle */
    var brd = "M22.5 -39.1 L21.6 -31.1 M21.7 -32 L15.6 -41";
    s += '<path d="' + brd + '" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/><path d="' + brd + '" fill="none" stroke="#E5484D" stroke-width="1.05" stroke-linecap="round"/>';
    s += '<path d="M21.4 -32 Q11.4 -27.4 3.6 -26.4" fill="none" stroke="#B8323A" stroke-width="1"/><circle cx="21.7" cy="-32" r=".9" fill="#F2C94C" stroke="' + INK + '" stroke-width=".6"/>';
    /* the saddle on its blanket, a stirrup hanging */
    s += '<path d="M-8.6 -25.6 L4.4 -25.8 L4 -19.4 L-8.2 -19.4 Z" fill="#3FA2E0" stroke="' + INK + '" stroke-width="1.2"/><path d="M-8 -21 h11.6" stroke="#FFFDF6" stroke-width="1" stroke-dasharray="1.6 1.6"/>';
    s += '<path d="' + SADDLE + '" fill="#E5484D" stroke="' + INK + '" stroke-width="1.3"/>';
    s += '<path d="M-1.4 -24.6 V-17" stroke="' + INK + '" stroke-width="1.1"/><path d="M-3.4 -17 h4 l-.6 2 h-2.8 z" fill="#F2C94C" stroke="' + INK + '" stroke-width="1"/>';
    s += '<path d="M-6 -24.4 Q-1 -23.2 3.6 -24.6" fill="none" stroke="#FFFFFF" stroke-width="1.1" opacity=".6"/><path d="M-10.6 -21.4 Q-10.4 -24 -7 -25.4" fill="none" stroke="#FFFFFF" stroke-width="1.3" opacity=".6"/>';
    return s;
  }
  /* the yarn mane, a row of loops along the back of the neck, a forelock between the ears, and the tail */
  function yarn(c){
    var B = function(t){ var u = 1 - t; return [u * u * u * 3.6 + 3 * u * u * t * 7 + 3 * u * t * t * 11 + t * t * t * 15.2, u * u * u * -23.6 + 3 * u * u * t * -30 + 3 * u * t * t * -38 + t * t * t * -41.2]; };
    var mane = "", i, a = B(1);
    mane = "M" + f(a[0]) + " " + f(a[1]);
    for (i = 1; i <= 7; i++){ var t = 1 - i * .11, b = B(t), vx = b[0] - a[0], vy = b[1] - a[1], l = Math.sqrt(vx * vx + vy * vy) || 1, nx = -vy / l, ny = vx / l;
      mane += " Q" + f((a[0] + b[0]) / 2 + nx * 3.6) + " " + f((a[1] + b[1]) / 2 + ny * 3.6) + " " + f(b[0]) + " " + f(b[1]); a = b; }
    mane += " M16.2 -42.6 q2.4 -.8 3.4 1.2 q-1.2 .1 -1.6 1.2";
    var tail = "M-12.6 -22 q-4 -1 -5.4 2.4 q-1.6 3.6 -.4 6.8 M-12.8 -20.6 q-3 1 -3.4 4.4 q-.2 3 1 5 M-12.4 -19 q-1.6 2 -1.2 5";
    var st = function(d, w){ return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (w + 2.2) + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + c[0] + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + c[1] + '" stroke-width=".7" stroke-linecap="round" opacity=".85"/>'; };
    return st(mane, 2.2) + st(tail, 2);
  }
  /* a leg from the body's side (x, yB, zT) down to its rocker (x2, yR, zR), with a hoof */
  function leg(x, yB, zT, x2, yR, zR, col){
    var a = P(RH.x + x, yB, zT), b = P(RH.x + x2, yR, zR);
    return L(T.seg(a, b), 4.6) + L(T.seg(a, b), 2.6, col) + FO("M" + f(b[0] - 2) + " " + f(b[1] + .6) + " l.4 -2.6 h3.2 l.4 2.6 z", "#5E5568", .9);
  }

  var yard = {
    "spinning-top": {
      note: "A striped wooden top balanced on its point, its crown painted in bright wedges", spot: [3.3, 3.4],
      egg: { n: "The spinning top", does: "it spins and wobbles", say: "Wheee! Little circles, nice and gentle. That's how you brush, too." }, anim: "tp-pop 1.6s",
      move: { "": "tp-wiggle 1.6s ease-in-out", ".tp-spin": "tp-spin .3s linear 5" },
      draw: function(o){ var c = P(1.8, 1.8, 0); return ell(c[0] + 2, c[1] + .5, 15, 5, "#1B2A3A", 0, .12) + spinTop(o); },
      bits: function(){
        var c = P(1.8, 1.8, 0), k = P(1.8, 1.8, TOP.zr), s = "";
        /* whirl lines round it and a puff of dust at its point */
        s += L("M" + f(k[0] - 18) + " " + f(k[1] - 2) + " Q" + f(k[0] - 22) + " " + f(k[1] + 6) + " " + f(k[0] - 14) + " " + f(k[1] + 12) + " M" + f(k[0] + 18) + " " + f(k[1] + 1) + " Q" + f(k[0] + 22) + " " + f(k[1] - 7) + " " + f(k[0] + 14) + " " + f(k[1] - 12), 1.6, "#FFFFFF", .95);
        s += L("M" + f(k[0] - 18) + " " + f(k[1] - 2) + " Q" + f(k[0] - 22) + " " + f(k[1] + 6) + " " + f(k[0] - 14) + " " + f(k[1] + 12) + " M" + f(k[0] + 18) + " " + f(k[1] + 1) + " Q" + f(k[0] + 22) + " " + f(k[1] - 7) + " " + f(k[0] + 14) + " " + f(k[1] - 12), .8, INK, .5);
        s += circ(c[0] - 6, c[1] - 1, 2.6, "#E7DCC8", 0) + circ(c[0] + 6, c[1] - .6, 2.2, "#E7DCC8", 0) + circ(c[0] - 9.6, c[1] - 3, 1.5, "#EFE6D6", 0) + circ(c[0] + 9.6, c[1] - 2.6, 1.3, "#EFE6D6", 0);
        return s;
      }
    },
    "jack-in-the-box": {
      note: "A painted toy box with raised shapes, a crank on its side and a latch on its lid. Something springy is waiting inside", spot: [3.35, 3.45],
      egg: { n: "The jack-in-the-box", does: "the lid pops open and a springy tooth bounces out", say: "Boing! Pop goes the molar. Bouncy, cheerful and plaque-free." }, anim: "tp-pop 2.6s",
      move: { ".tp-jib": "tp-boing .7s ease-in-out .3s 3" },
      draw: function(o){
        var x0 = JB.x0, y0 = JB.y0, w = JB.w, h = JB.h, x1 = x0 + w, y1 = y0 + w, s = ell.apply(null, P(1.8, 1.85, 0).concat([25, 9, "#1B2A3A", 0, .12]));
        /* the box: a red face with a raised star, a blue face with a raised heart and the crank, a yellow lid with a latch */
        s += block(x0, y0, 0, w, w, h, { top: BL.yellow.top, left: BL.red.left, right: BL.blue.right, hi: BL.red.hi });
        s += F(D(onX(x1, rectUV(y0, y1, 0, h))), BL.blue.left) + L(D(onX(x1, rectUV(y0 + .1, y1 - .1, .1, h - .1))), .8, BL.blue.hi, .8) + O(D(onX(x1, rectUV(y0, y1, 0, h))), 1.6);
        s += raised("y", y1, x0 + w / 2, h * .5, "star", 6.4, BL.yellow.left, BL.yellow.right) + raised("x", x1, y0 + .55, h * .52, "heart", 4.4, BL.red.left, BL.red.right);
        s += block(x0 - .04, y0 - .04, h, w + .08, w + .08, JB.lid, BL.yellow, { sw: 1.4, si: .9 });
        s += FO(D(onY(y1 + .04, rectUV(x0 + w / 2 - .16, x0 + w / 2 + .16, h - .2, h + .1))), "#D9DFE5", 1);
        if (o.snow) s += F(D([[x0 + .1, y0 + .1, h + JB.lid], [x1 - .1, y0 + .1, h + JB.lid], [x1 - .1, y1 - .1, h + JB.lid], [x0 + .1, y1 - .1, h + JB.lid]]), "#FFFFFF", .95);
        /* the crank: an axle out of the side, an arm, a red knob */
        var a0 = P(x1, y0 + 1.1, .85), a1 = P(x1 + .3, y0 + 1.1, .85), a2 = P(x1 + .3, y0 + 1.42, .38), a3 = P(x1 + .55, y0 + 1.42, .38);
        s += ell(a0[0], a0[1], 2.4, 2.8, "#A9B3BE", 1);
        s += L(T.seg(a0, a1) + " " + T.seg(a1, a2), 3.8) + L(T.seg(a0, a1) + " " + T.seg(a1, a2), 2, "#D9DFE5") + L(T.seg(a2, a3), 4.4) + L(T.seg(a2, a3), 2.6, "#E5484D") + circ(a3[0], a3[1], 2.4, "#E5484D", 1.1);
        return s;
      },
      bits: function(){
        var x0 = JB.x0, y0 = JB.y0, w = JB.w, zt = JB.h + JB.lid, s = "";
        /* the lid, flipped up at the back; the box's dark inside; the spring; the tooth on it, bouncing */
        s += box(x0 - .04, y0 - .2, zt - .04, w + .08, .14, w + .04, BL.yellow, { sw: 1.4, si: .9 });
        s += raised("y", y0 - .06, x0 + w / 2, zt + w / 2, "circle", 3.6, BL.red.left, BL.red.right);
        s += FO(D([[x0 + .1, y0 + .08, zt], [x0 + w - .1, y0 + .08, zt], [x0 + w - .1, y0 + w - .1, zt], [x0 + .1, y0 + w - .1, zt]]), "#3B3150", 1.1);
        var b = P(JB.cx, JB.cy, zt - .1), top = b[1] - 22;
        s += '<g class="tp-jib" style="transform-origin:' + f(b[0]) + "px " + f(b[1]) + 'px">' + coil(b[0], b[1], top, 5) + jackTooth(b[0], top - 6) + "</g>";
        s += T.dmStar(b[0] + 16, top - 8, 3.2, "#FFF3C4", "") + T.dmStar(b[0] - 15, top + 2, 2.4, "#FFFFFF", "");
        return s;
      }
    },
    "rocking-horse": {
      note: "A dapple-gray rocking horse on curved wooden rockers, with a red saddle, a blue blanket and a yarn mane", spot: [3.4, 3.45],
      egg: { n: "The rocking horse", does: "it rocks back and forth", say: "Giddy-up! A horse's teeth keep erupting its whole life. Mine are staying put." }, anim: "tp-pop 1.9s",
      move: { ".tp-rock": "tp-wiggle 1.9s ease-in-out" },
      draw: function(o){
        var n = o.night, s = ell.apply(null, P(1.75, 1.86, 0).concat([27, 9, "#1B2A3A", 0, .12])), wood = [K.woodLight, K.wood];
        var gray = n ? ["#C9CED8", "#A9B0BE", "#9AA2B2", "#8E96A6"] : ["#E3E7EC", "#BFC7D0", "#A9B3BE", "#B9C1CB"], back = n ? "#A9B0BE" : "#C4CBD3", legC = n ? "#BFC5D0" : "#D7DCE2", mane = ["#6A5A66", "#A8969F"];
        var g = "";
        /* the far rocker and the stretchers that join the two */
        g += rocker(RH.rF, [K.wood, K.woodShade]);
        [[-1.75, .9], [1.75, .9]].forEach(function(q){ var a = P(RH.x + q[0], RH.rF, .62), b2 = P(RH.x + q[0], RH.rN, .62); g += L(T.seg(a, b2), 4.4) + L(T.seg(a, b2), 2.6, K.woodLight); });
        /* the far legs, the body seen from above its far side, the near side over it, its yarn */
        g += leg(-.85, RH.yF, 1.5, -1.25, RH.rF, .42, back) + leg(.85, RH.yF, 1.5, 1.25, RH.rF, .42, back);
        g += onSide(RH.yN, horseBody([back], false));
        g += onSide(RH.yN, horseBody(gray, true) + yarn(mane));
        g += leg(-.85, RH.yN, 1.5, -1.25, RH.rN, .42, legC) + leg(.85, RH.yN, 1.5, 1.25, RH.rN, .42, legC);
        g += rocker(RH.rN, wood);
        if (o.snow) g += onSide(RH.yN, '<path d="M-7 -28.6 Q-1.6 -30 3.6 -28.6" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>');
        var pv = P(RH.x, (RH.rF + RH.rN) / 2, 3.6);
        return s + '<g class="tp-rock" style="transform-origin:' + f(pv[0]) + "px " + f(pv[1]) + 'px">' + g + "</g>";
      },
      bits: function(){
        var a = P(RH.x - 2.1, RH.rN, .5), b = P(RH.x + 2.1, RH.rN, .5), s = "";
        s += L("M" + f(a[0] - 3) + " " + f(a[1] - 8) + " q-3 4 0 8 M" + f(a[0] - 7) + " " + f(a[1] - 10) + " q-4 6 0 12 M" + f(b[0] + 3) + " " + f(b[1] - 8) + " q3 4 0 8 M" + f(b[0] + 7) + " " + f(b[1] - 10) + " q4 6 0 12", 1.6, "#FFFFFF", .95);
        return s + L("M" + f(a[0] - 3) + " " + f(a[1] - 8) + " q-3 4 0 8 M" + f(a[0] - 7) + " " + f(a[1] - 10) + " q-4 6 0 12 M" + f(b[0] + 3) + " " + f(b[1] - 8) + " q3 4 0 8 M" + f(b[0] + 7) + " " + f(b[1] - 10) + " q4 6 0 12", .7, INK, .5);
      }
    }
  };

  /* ------------------------------------------------------------------ the outfits ----------------------------------- */
  var BEAR = ["#B57B4C", "#97633A", "#E8C9A0", "#7A4E2E"];
  var outfits = {
    "propeller-beanie": {
      note: "A beanie sewn from red, yellow, blue and green panels, a short visor and a little propeller on top",
      top: /* the propeller first, behind its button; then the panels, the band and the visor */
        '<path d="M100 -6 V-15" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/><path d="M100 -6 V-15" stroke="#D9DFE5" stroke-width="2.4" stroke-linecap="round"/>' +
        p("M100 -17 C88 -25 70 -24 62 -18 C66 -14 82 -12 100 -17 Z", "#3FA2E0", O2) + p("M100 -17 C112 -10 130 -10 138 -15 C134 -21 116 -23 100 -17 Z", "#E5484D", O2) +
        '<path d="M70 -19 Q84 -21 96 -18 M108 -16 Q122 -14 132 -15" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity=".6"/>' +
        p("M95.4 -17 a4.6 3.4 0 1 0 9.2 0 a4.6 3.4 0 1 0 -9.2 0 Z", "#F5C842", O2) +
        p("M60 52 C56 22 72 2 100 0 C82 6 74 26 78 56 Q68 55 60 52 Z", "#E5484D") + p("M78 56 C74 26 82 6 100 0 C96 16 96 38 100 58 Q88 58 78 56 Z", "#F5C842") +
        p("M100 58 C104 38 104 16 100 0 C118 6 126 26 122 56 Q112 58 100 58 Z", "#3FA2E0") + p("M122 56 C126 26 118 6 100 0 C128 2 144 22 140 52 Q132 55 122 56 Z", "#52BF5C") +
        '<path d="M100 0 C82 6 74 26 78 56 M100 0 C96 16 96 38 100 58 M100 0 C104 16 104 38 100 58 M100 0 C118 6 126 26 122 56" fill="none" stroke="#FFFFFF" stroke-width="1.1" stroke-dasharray="2 2" opacity=".75"/>' +
        '<path d="M126 52 C138 46 140 30 132 18 C138 30 136 44 126 52 Z" fill="#2F8F44" opacity=".7"/>' +
        p("M58 46 Q100 60 142 46 L142 53 Q100 67 58 53 Z", "#9B7BE0") + '<path d="M60 49.6 Q100 63.6 140 49.6" fill="none" stroke="#E6DCFA" stroke-width="1.2" stroke-dasharray="2 2"/>' +
        p("M72 58 Q100 66 128 58 Q124 70 100 71 Q76 70 72 58 Z", "#E5484D") + '<path d="M78 62 Q100 68 122 62" fill="none" stroke="#FFC7C9" stroke-width="1.4" opacity=".8"/>' +
        '<path d="M68 26 Q74 12 88 6" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".55"/>' + T.tinyTooth(110, 30, 1.3, "#FFFDF6"),
      say: ["Propeller up! Ready for takeoff to brushing time.", "It spins like an electric toothbrush. Whirrrr.", "Up, up and away... straight to my six-month checkup."]
    },
    "windup-key": {
      note: "A big brass wind-up key sticking out of his back, turning",
      back: /* the shaft out of his back, a collar, the bow: two round wings with a hole in each */
        '<g transform="translate(156 76) rotate(-14) scale(.88)">' +
        '<path d="M-28 0 H16" stroke="' + INK + '" stroke-width="10.4" stroke-linecap="round"/><path d="M-28 0 H16" stroke="#E2B13C" stroke-width="6.2" stroke-linecap="round"/><path d="M-28 -1.6 H15" stroke="#FFF0B3" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>' +
        p("M12 -8.6 h7 v17.2 h-7 z", "#C9971C", O2) + '<path d="M13.6 -6 v12" stroke="#E8BE45" stroke-width="1.6"/>' +
        p("M20 -4 C20 -20 26 -29 35 -29 C44 -29 49 -21 46 -12 C44 -6 40 -4 38 0 C40 4 44 6 46 12 C49 21 44 29 35 29 C26 29 20 20 20 4 Z", "#F2C94C", O3) +
        '<path d="M34 1 C40 4 44 6 46 12 C49 21 44 29 35 29 C30 29 26 26 23.6 22 C30 22 36 16 34 1 Z" fill="#D9A82E"/>' +
        '<path d="M20 -4 C20 -20 26 -29 35 -29 C44 -29 49 -21 46 -12 C44 -6 40 -4 38 0 C40 4 44 6 46 12 C49 21 44 29 35 29 C26 29 20 20 20 4 Z" fill="none" ' + O3 + "/>" +
        '<circle cx="35" cy="-15.6" r="5" fill="#B5861A" ' + O2 + '/><circle cx="35" cy="15.6" r="5" fill="#9E7414" ' + O2 + "/>" +
        '<circle cx="23" cy="0" r="4.2" fill="#E8BE45" ' + O2 + "/>" +
        '<path d="M26.4 -22.6 Q31 -26.6 38 -25.6" fill="none" stroke="#FFF0B3" stroke-width="2.2" stroke-linecap="round" opacity=".9"/>' +
        "</g>",
      say: ["Wind me up and I brush for two whole minutes.", "Click, click, click... fully wound. Floss time!", "Every morning: one turn of the key, two minutes of brushing."]
    },
    "teddy-hood": {
      note: "A brown teddy bear hood: round ears, button eyes and a stitched snout on top, his own face peeking out",
      top: /* the ears behind; the hood with its face opening; the bear's face on top */
        '<circle cx="54" cy="22" r="17" fill="' + BEAR[0] + '" ' + O4 + '/><circle cx="54" cy="22" r="9.4" fill="' + BEAR[2] + '"/><circle cx="146" cy="22" r="17" fill="' + BEAR[0] + '" ' + O4 + '/><circle cx="146" cy="22" r="9.4" fill="' + BEAR[2] + '"/>' +
        '<path d="M147 14 Q152 18 151 26" fill="none" stroke="' + BEAR[1] + '" stroke-width="2.4" opacity=".7"/>' +
        '<path d="M46 118 C36 96 34 60 46 38 C58 14 78 6 100 6 C122 6 142 14 154 38 C166 60 164 96 154 118 C140 134 120 138 100 138 C80 138 60 134 46 118 Z M57 91 C57 72 75 62 100 62 C125 62 143 72 143 91 C143 108 125 118 100 118 C75 118 57 108 57 91 Z" fill="' + BEAR[0] + '" fill-rule="evenodd" ' + O4 + "/>" +
        '<path d="M126 12 C142 18 152 32 158 56 C162 78 160 100 152 118 C146 124 140 128 134 130 C146 112 150 92 144 78 C138 66 130 62 120 60 C132 46 134 26 126 12 Z" fill="' + BEAR[1] + '" opacity=".7"/>' +
        '<path d="M57 91 C57 72 75 62 100 62 C125 62 143 72 143 91 C143 108 125 118 100 118 C75 118 57 108 57 91 Z" fill="none" stroke="' + BEAR[2] + '" stroke-width="5"/>' +
        '<path d="M57 91 C57 72 75 62 100 62 C125 62 143 72 143 91 C143 108 125 118 100 118 C75 118 57 108 57 91 Z" fill="none" ' + O3 + "/>" +
        '<path d="M100 8 V20 M48 110 Q44 92 46 70" fill="none" stroke="' + BEAR[3] + '" stroke-width="1.6" stroke-dasharray="3 3" stroke-linecap="round"/>' +
        /* a patch on the side, cross-stitched */
        p("M136 92 l12 -2 2 12 -12 2 z", "#8FC0E0", O2) + '<path d="M139 93 l8 8 M147 92 l-7 9" stroke="' + INK + '" stroke-width="1.3" stroke-linecap="round"/>' +
        /* the bear's face: button eyes, the snout, its nose and stitched smile */
        '<circle cx="80" cy="32" r="5.2" fill="' + INK + '"/><circle cx="120" cy="32" r="5.2" fill="' + INK + '"/><circle cx="81.6" cy="30.4" r="1.6" fill="#FFFFFF"/><circle cx="121.6" cy="30.4" r="1.6" fill="#FFFFFF"/>' +
        '<path d="M78 32 h4 M80 30 v4 M118 32 h4 M120 30 v4" stroke="#5E4A4A" stroke-width=".9" opacity=".6"/>' +
        '<ellipse cx="100" cy="45" rx="15" ry="10.4" fill="' + BEAR[2] + '" ' + O3 + "/>" +
        p("M93.6 40 Q100 36.6 106.4 40 Q104 45 100 46 Q96 45 93.6 40 Z", "#4A3440", O2) + '<path d="M97 39.4 q2 -1 4 0" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>' +
        '<path d="M100 46 V49.6 M93.6 49 Q97 52.4 100 49.6 Q103 52.4 106.4 49" fill="none" stroke="#4A3440" stroke-width="1.6" stroke-linecap="round"/>' +
        '<path d="M88.6 44 Q87.6 40 90 37.4" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>' +
        '<path d="M62 30 Q72 16 92 12" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".4"/>',
      say: ["Teddy Timmy, ready for bed. Brushed, flossed, snuggled.", "Bears brush before bedtime too. It's the law of the toy box.", "A bear hug for every tooth. That's thirty-two hugs."]
    }
  };

  return { k: "toyland", homes: homes, scenes: scenes, yard: yard, outfits: outfits };
}
