/* The Rainforest collection of Timmy's place (tools/figures/site/sets.mjs, COLLECTIONS, lists its eight pieces; the
   shop's catalog has the same rows). One self-contained function: the build hands it the kit's tools (place.mjs, TOOLS)
   and pastes its source into the files that draw it, so it may use nothing from outside itself but T. Structure:
   packs/thanksgiving.mjs.

   - home:    stilt-house, a bamboo house on short stilts over a lily pond: a steep hip roof thatched with palm leaves in
              shaggy courses, a veranda with two steps down to the ground, propped-open leaf shutters, a banana plant and
              monstera round it, vines down the corners and a carved tooth on the ridge.
   - scene:   rainforest-falls, a tall waterfall pouring off a mossy cliff in the backdrop with mist at its foot, layered
              canopy with tall trees standing out of it, vines, two macaws flying over; monstera, banana plants,
              heliconia and bromeliads on the hill; at night the moon, the stars and fireflies.
   - yard:    sloth-swing (Uncommon: a sloth asleep on a branch between two forked posts; it slowly waves),
              parrot-perch (Rare: a T-perch with a scarlet and a blue-and-gold macaw; they flap and squawk),
              jungle-waterfall (Epic: a little waterfall off a mossy rock into a rock pool, ferns round it; a rainbow
              shows in the spray and a fish jumps).
   - outfits: leaf-crown (Common), toucan-hat (Uncommon), frog-hood (Rare: a red-eyed tree frog hood; his face shows).
   The rainforest is drawn by its plants, water and animals. Friendly, nothing scary. It never snows there (noSnow).
   No ids, gradients, filters, text, images or emoji: flat fills and ink outlines. */
export function pack(T){
  var K = T.K, P = T.P, D = T.D, D2 = T.D2, f = T.f, F = T.F, O = T.O, L = T.L, FO = T.FO, G = T.G, circ = T.circ, ell = T.ell, box = T.box, cyl = T.cyl, INK = T.INK;
  var p = T.p, O2 = T.O2, O3 = T.O3, O4 = T.O4;
  var rad = function(a){ return a * Math.PI / 180; };
  var op = function(s, o){ return s.replace("/>", ' opacity="' + o + '"/>'); };
  var q2 = function(v){ return f(v[0]) + " " + f(v[1]); };
  function hex(c){ return [1, 3, 5].map(function(i){ return parseInt(c.substr(i, 2), 16); }); }
  function mix(a, b, t){ var x = hex(a), y = hex(b); return "#" + x.map(function(v, i){ return ("0" + Math.round(v + (y[i] - v) * t).toString(16)).slice(-2); }).join(""); }
  function lerp(a, b, t){ return a.map(function(v, i){ return v + (b[i] - v) * t; }); }
  /* a stroke with an ink edge */
  function tube(d, w, col){ return L(d, w + 2.4) + L(d, w, col); }
  /* outline-then-fill: every shape stroked in ink first, then filled on top, so a figure of overlapping parts has one
     outline round the outside (shapes: [d, fill] for areas, [d, color, width] for strokes) */
  function sil(shapes, ink, sw){
    var a = "", b = "";
    shapes.forEach(function(q){
      if (q[2]){ a += L(q[0], q[2] + sw * 2, ink); b += L(q[0], q[2], q[1]); }
      else { a += '<path d="' + q[0] + '" fill="' + ink + '" stroke="' + ink + '" stroke-width="' + f(sw * 2) + '"/>'; b += F(q[0], q[1]); }
    });
    return a + b;
  }
  function rot(x, y, a, s, flip){ return '<g transform="translate(' + f(x) + " " + f(y) + ")" + (a ? " rotate(" + f(a) + ")" : "") + (flip ? " scale(1 -1)" : "") + '">' + s + "</g>"; }

  var LEAF = ["#6CC45A", "#4FA84A", "#3A8A3E", "#2A6A32"], NLEAF = ["#3F7E5A", "#356E4E", "#2B5E42", "#214C36"], FROST = ["#C4DEC8", "#A6C9AE", "#86AE93", "#668F75"];
  var lf = function(o){ return o.snow ? FROST : o.night ? NLEAF : LEAF; };
  var THATCH = ["#E6C47A", "#CFA75A", "#B38943", "#8E682E"], BAMBOO = ["#EAD196", "#CFAF6A", "#A7863F"];
  var WATER = ["#66C6CB", "#43A5B2", "#BDEDEE"], NWATER = ["#2F6088", "#254F74", "#6A98C0"];
  var HELI = { red: "#E5484D", lip: "#F5D21E", stem: "#4F8F3E" }, NHELI = { red: "#A0505E", lip: "#B9A35A", stem: "#2F5C3C" };
  var water = function(o){ return o.night ? NWATER : WATER; };

  /* ------------------------------------------------------------------ the plants ----------------------------------- */
  /* a monstera leaf, drawn along +x from where its stalk meets it (the sinus at 0 0) to its tip at len: a heart-shaped
     blade, its margin split toward the midrib between the veins */
  function monsteraD(len){
    var W = len * .45, X = function(t){ return -len * .1 + len * 1.1 * t; }, hw = function(t){ return W * Math.pow(Math.max(0, Math.sin(Math.PI * (t * .8 + .2))), .75); };
    var slits = [.24, .42, .6, .77], up = [], k = 0, next = 0, i;
    for (i = 0; i <= 26; i++){
      var t = i / 26;
      while (k < slits.length && slits[k] - .03 <= t){ var st = slits[k++]; up.push([X(st - .03), -hw(st - .03)], [X(st - .085), -hw(st - .085) * .34], [X(st + .015), -hw(st + .015)]); next = st + .035; }
      if (t >= next) up.push([X(t), -hw(t)]);
    }
    var lo = up.map(function(q){ return [q[0], -q[1]]; }).reverse();
    var out = [[0, 0], [-len * .14, -W * .28]].concat(up, lo, [[-len * .14, W * .28]]);
    var veins = ""; [.15, .33, .51, .69, .87].forEach(function(t){ var x0 = X(t - .08); veins += "M" + f(x0) + " 0 L" + f(X(t)) + " " + f(-hw(t) * .8) + " M" + f(x0) + " 0 L" + f(X(t)) + " " + f(hw(t) * .8) + " "; });
    return { d: D2(out), lower: D2([[0, 0]].concat(lo, [[-len * .14, W * .28]])), rib: "M" + f(-len * .02) + " 0 L" + f(len * .94) + " 0", veins: veins };
  }
  function monstera(x, y, len, a, c, sw, flip){
    var m = monsteraD(len);
    return rot(x, y, a, F(m.d, c[0]) + F(m.lower, c[1]) + L(m.veins, Math.max(.5, len * .025), c[2], .85) + L(m.rib, Math.max(.6, len * .04), c[2]) + O(m.d, sw || 1), flip);
  }
  /* a clump of monstera: leaves on long stalks out of one root, the back ones first */
  function mClump(x, y, k, c, seed, list){
    var s = "", R = T.rng(seed || 3);
    (list || [[-112, 17, 0], [-62, 16, 1], [-150, 15, 0], [-28, 14, 1], [-88, 12, 0]]).forEach(function(q, i){
      var a = q[0] + (R() - .5) * 10, st = (9 + R() * 4) * k, bend = a < -90 ? -12 : 12, ex = x + Math.cos(rad(a + bend)) * st, ey = y + Math.sin(rad(a + bend)) * st;
      var stalk = "M" + f(x) + " " + f(y) + " Q" + f(x + Math.cos(rad(a + bend * 2.4)) * st * .6) + " " + f(y + Math.sin(rad(a + bend * 2.4)) * st * .6) + " " + f(ex) + " " + f(ey);
      s += L(stalk, 1.2 * k + 1.8) + L(stalk, 1.2 * k, c[2]) + monstera(ex, ey, q[1] * k, a + bend * .6, c, .9, q[2]);
    });
    return s;
  }
  /* a palm frond in screen space: its rachis starts at (x, y) heading a degrees and bends by bend; long narrow leaflets
     droop off both sides, shorter toward the tip */
  function palm(x, y, len, a, bend, w, c, sw, n){
    n = n || 9;
    var th = rad(a), db = rad(bend) / n, st = len / n, px = x, py = y, rib = [[x, y]], shapes = [];
    for (var i = 0; i < n; i++){
      px += Math.cos(th) * st; py += Math.sin(th) * st; th += db; rib.push([px, py]);
      var ll = w * (1 - .6 * i / n);
      [1, -1].forEach(function(sd){
        var la = th + sd * rad(52), ex = px + Math.cos(la) * ll, ey = py + Math.sin(la) * ll + ll * .32, nx = -Math.sin(la) * ll * .15, ny = Math.cos(la) * ll * .15, mx = (px + ex) / 2, my = (py + ey) / 2;
        shapes.push(["M" + f(px) + " " + f(py) + " Q" + f(mx + nx) + " " + f(my + ny) + " " + f(ex) + " " + f(ey) + " Q" + f(mx - nx) + " " + f(my - ny) + " " + f(px) + " " + f(py) + " Z", sd > 0 ? c[1] : c[0]]);
      });
    }
    return sil(shapes, INK, sw || .7) + L(D2(rib, true), 1.1, c[3] || c[2]);
  }
  /* a banana leaf: a long paddle along +x from its base (0 0), a few tears in its edge */
  function bananaLeaf(len, w, c, sw){
    var d = "M0 0 C" + f(len * .12) + " " + f(-w * 1.1) + " " + f(len * .8) + " " + f(-w * 1.05) + " " + f(len) + " 0 C" + f(len * .8) + " " + f(w * 1.05) + " " + f(len * .12) + " " + f(w * 1.1) + " 0 0 Z";
    var lo = "M0 0 L" + f(len) + " 0 C" + f(len * .8) + " " + f(w * 1.05) + " " + f(len * .12) + " " + f(w * 1.1) + " 0 0 Z", v = "";
    for (var i = 1; i < 7; i++){ var x = len * i / 7.4; v += "M" + f(x) + " 0 l" + f(len * .07) + " " + f(-w * .72) + " M" + f(x) + " 0 l" + f(len * .07) + " " + f(w * .72) + " "; }
    var tears = "M" + f(len * .38) + " " + f(-w * .84) + " l" + f(len * .05) + " " + f(w * .5) + " M" + f(len * .62) + " " + f(w * .8) + " l" + f(len * .05) + " " + f(-w * .46) + " M" + f(len * .5) + " " + f(w * .84) + " l" + f(len * .04) + " " + f(-w * .36);
    return F(d, c[0]) + F(lo, c[1]) + L(v, .6, c[2], .7) + L("M0 0 L" + f(len * .97) + " 0", 1.1, c[2]) + L(tears, .8) + O(d, sw || 1);
  }
  /* a banana plant: a stout pseudostem and big paddle leaves arching out of its top */
  function bananaPlant(x, y, h, k, c){
    var tx = x + 1.6 * k, ty = y - h, stem = "M" + f(x - 2.6 * k) + " " + f(y) + " Q" + f(x - 2.4 * k) + " " + f(y - h * .6) + " " + f(tx - 1.6 * k) + " " + f(ty) + " L" + f(tx + 1.6 * k) + " " + f(ty) + " Q" + f(x + 2.8 * k) + " " + f(y - h * .6) + " " + f(x + 2.6 * k) + " " + f(y) + " Z";
    var s = FO(stem, c[1], 1.1) + L("M" + f(x + 1.2 * k) + " " + f(y) + " Q" + f(x + 1.6 * k) + " " + f(y - h * .6) + " " + f(tx + .6 * k) + " " + f(ty), 1.4 * k, c[2], .8);
    [[-168, 22, -16], [-14, 21, 16], [-128, 24, -24], [-52, 24, 24], [-92, 19, 10]].forEach(function(q){ s += rot(tx, ty + 1, q[0], bananaLeaf(q[1] * k, 4.4 * k, c, .9) + "", q[2] > 0 ? 0 : 0); });
    return s;
  }
  /* heliconia: a stem with red, yellow-lipped bracts zigzagging up it */
  function heliconia(x, y, h, k, c){
    var s = tube("M" + f(x) + " " + f(y) + " Q" + f(x - 2 * k) + " " + f(y - h * .5) + " " + f(x + .6 * k) + " " + f(y - h), 1.3 * k, c.stem);
    for (var i = 0; i < 5; i++){
      var by = y - h * (.38 + i * .14), bx = x - 1 * k + (i * .32) * k, sd = i % 2 ? 1 : -1, bl = 8 * k * (1 - i * .13);
      var d = "M" + f(bx) + " " + f(by) + " Q" + f(bx + sd * bl * .25) + " " + f(by + bl * .28) + " " + f(bx + sd * bl) + " " + f(by - bl * .5) + " Q" + f(bx + sd * bl * .42) + " " + f(by - bl * .1) + " " + f(bx) + " " + f(by - bl * .3) + " Z";
      s += FO(d, c.red, .8) + L("M" + f(bx + sd * bl * .1) + " " + f(by - bl * .28) + " Q" + f(bx + sd * bl * .42) + " " + f(by - bl * .12) + " " + f(bx + sd * bl * .92) + " " + f(by - bl * .48), .9, c.lip);
    }
    return s;
  }
  /* a strap leaf: tapering from w wide at its base to a point, heading a degrees */
  function strap(x, y, len, a, w, c, sw){
    var ux = Math.cos(rad(a)), uy = Math.sin(rad(a)), nx = -uy * w / 2, ny = ux * w / 2, ex = x + ux * len, ey = y + uy * len + len * .12;
    return FO("M" + f(x + nx) + " " + f(y + ny) + " Q" + f(x + ux * len * .5 + nx * 1.2) + " " + f(y + uy * len * .5 + ny * 1.2) + " " + f(ex) + " " + f(ey) + " Q" + f(x + ux * len * .5 - nx * 1.2) + " " + f(y + uy * len * .5 - ny * 1.2) + " " + f(x - nx) + " " + f(y - ny) + " Z", c, sw || .8);
  }
  /* a bromeliad: a rosette of strap leaves round a red cup */
  function bromeliad(x, y, k, c, cup){
    var s = "";
    [[-160, 0], [-20, 0], [-135, 1], [-45, 1], [-112, 0], [-68, 0], [-90, 1]].forEach(function(q){ s += strap(x, y, 9 * k, q[0], 2.6 * k, q[1] ? c[1] : c[0], .8); });
    return s + ell(x, y - 2.4 * k, 2.6 * k, 1.6 * k, cup || "#E5484D", .8) + circ(x - .6 * k, y - 3 * k, .7 * k, "#FFE27A");
  }
  /* a little orchid: five petals and a lip */
  function orchid(x, y, r, c){
    var s = "";
    for (var i = 0; i < 5; i++){ var a = rad(-90 + i * 72); s += ell(x + Math.cos(a) * r, y + Math.sin(a) * r, r * .8, r * .8, c[0], .7); }
    return s + circ(x, y + r * .2, r * .6, c[1], .7) + circ(x, y - r * .1, r * .25, "#FFE27A");
  }
  /* a vine hanging along d, little pointed leaves at pts ([x, y, angle]) */
  function vine(d, pts, c, k){
    k = k || 1;
    var s = L(d, 1.1 * k + 1.8) + L(d, 1.1 * k, c[2]);
    pts.forEach(function(q, i){ s += rot(q[0], q[1], q[2], FO("M0 0 Q" + f(3 * k) + " " + f(-2.2 * k) + " " + f(6.4 * k) + " 0 Q" + f(3 * k) + " " + f(2.2 * k) + " 0 0 Z", i % 2 ? c[1] : c[0], .7)); });
    return s;
  }
  /* a fern frond in screen space (the yard's waterfall, the scene's floor) */
  function frond(x, y, len, a, bend, w, c, sw, n){
    n = n || 7;
    var th = rad(a), db = rad(bend) / n, st = len / n, px = x, py = y, lt = [], rt = [], rib = "M" + f(x) + " " + f(y);
    for (var i = 0; i < n; i++){
      var ux = -Math.sin(th), uy = Math.cos(th), ww = w * (1 - Math.pow((i + .5) / (n + .3), 1.5)), fx = px + Math.cos(th) * st * .9, fy = py + Math.sin(th) * st * .9;
      lt.push([px + ux * ww * .5, py + uy * ww * .5], [fx + ux * ww, fy + uy * ww]);
      rt.push([px - ux * ww * .5, py - uy * ww * .5], [fx - ux * ww, fy - uy * ww]);
      px += Math.cos(th) * st; py += Math.sin(th) * st; th += db;
      rib += " L" + f(px) + " " + f(py);
    }
    return FO(D2([[x, y]].concat(lt, [[px, py]], rt.reverse())), c[0], sw || .9) + L(rib, (sw || .9) * .8, c[1]);
  }
  function fernClump(x, y, k, c){
    var s = "";
    [[-150, -40, 1], [-30, 40, 1], [-120, -50, 0], [-60, 50, 0], [-95, -20, 0]].forEach(function(q){ s += frond(x, y, 17 * k, q[0], q[1], 4 * k, q[2] ? [c[1], c[3]] : [c[0], c[2]], .8, 6); });
    return s;
  }
  /* a macaw's long tail, tapering to a point: side a runs from the body out to the tip and side b back (each a cubic,
     four [x, y]), scaled by k; from t0 of the way out the tip feathers take the second color, and a faint shaft line
     runs down its middle between the two long central feathers */
  function cut3(p, t){ var ab = lerp(p[0], p[1], t), bc = lerp(p[1], p[2], t), cd = lerp(p[2], p[3], t), abc = lerp(ab, bc, t), bcd = lerp(bc, cd, t), m = lerp(abc, bcd, t); return [[p[0], ab, abc, m], [m, bcd, cd, p[3]]]; }
  function longTail(k, a, b, t0){
    var s = function(v){ return f(v[0] * k) + " " + f(v[1] * k); }, C = function(p){ return " C" + s(p[1]) + " " + s(p[2]) + " " + s(p[3]); };
    var ta = cut3(a, t0)[1], tb = cut3(b, 1 - t0)[0], mid = cut3([0, 1, 2, 3].map(function(i){ return lerp(a[i], b[3 - i], .5); }), .86)[0];
    return { d: "M" + s(a[0]) + C(a) + C(b) + " Z", tip: "M" + s(ta[0]) + C(ta) + C(tb) + " Z", shaft: "M" + s(mid[0]) + C(mid) };
  }
  /* a macaw perched, facing right, its feet on the perch at 0 0; col: body, wing [shoulder, band, flight], tail [base,
     tip], chest, face, beak [upper, lower] */
  function macaw(k, col){
    var q = function(a, b){ return f(a * k) + " " + f(b * k); };
    var tl = longTail(k, [[-1.4, -4], [-4.4, 4], [-7.4, 13], [-9.6, 21.8]], [[-9.6, 21.8], [-4.8, 14.6], [-.6, 6.2], [2, -1.6]], .62), tail = tl.d;
    var body = "M" + q(-3.4, -2.4) + " C" + q(-5.4, -9) + " " + q(-3.4, -16.4) + " " + q(2, -17.4) + " C" + q(6.6, -17.6) + " " + q(7.6, -9.4) + " " + q(4.4, -2.6) + " Q" + q(.4, -.6) + " " + q(-3.4, -2.4) + " Z";
    var head = "M" + q(-.6, -18) + " C" + q(-1, -23.4) + " " + q(6.4, -25.4) + " " + q(8, -20.4) + " C" + q(8.4, -17.6) + " " + q(5, -15.6) + " " + q(1.4, -15.6) + " C" + q(.4, -15.6) + " " + q(-.4, -16.6) + " " + q(-.6, -18) + " Z";
    var up = "M" + q(6.2, -22.4) + " C" + q(10, -23.2) + " " + q(12.2, -19.6) + " " + q(10.4, -15.4) + " C" + q(9.6, -17.4) + " " + q(8.2, -18.2) + " " + q(6.6, -18.2) + " Z";
    var lo = "M" + q(6.6, -18.4) + " C" + q(8.6, -18) + " " + q(9.2, -16.6) + " " + q(8.6, -15.4) + " C" + q(7.4, -15) + " " + q(6.2, -15.6) + " " + q(5.6, -16.6) + " Z";
    var wing = "M" + q(1.2, -15) + " C" + q(-4.4, -12.4) + " " + q(-5.4, -4) + " " + q(-6.6, 3.4) + " L" + q(-2.4, 1.4) + " C" + q(1, -3) + " " + q(3.4, -9.4) + " " + q(1.2, -15) + " Z";
    var s = sil([[tail, col.tail[0]], [body, col.body], [head, col.body], [up, col.beak[0]], [lo, col.beak[1]], [wing, col.wing[0]]], INK, .9 * Math.max(1, k * .9));
    s += F("M" + q(-6.6, 3.4) + " L" + q(-2.4, 1.4) + " C" + q(-.6, -1) + " " + q(.4, -3) + " " + q(1, -5.4) + " C" + q(-1.6, -5) + " " + q(-4, -3) + " " + q(-6.6, 3.4) + " Z", col.wing[2]);
    s += F("M" + q(-5.2, -4.4) + " C" + q(-3.4, -6.4) + " " + q(-.6, -7.4) + " " + q(1.4, -7.2) + " C" + q(1.2, -9.4) + " " + q(-1.8, -9.4) + " " + q(-4.6, -7.6) + " Z", col.wing[1]);
    s += F(tl.tip, col.tail[1]) + L(tl.shaft, .55 * k, INK, .25);
    if (col.chest) s += F("M" + q(4.4, -2.6) + " C" + q(7.4, -9.4) + " " + q(6.4, -15.4) + " " + q(3.6, -16.6) + " C" + q(4.6, -12) + " " + q(3.4, -6.4) + " " + q(1.4, -2) + " Z", col.chest);
    if (col.cap) s += F("M" + q(1, -21.6) + " C" + q(2.6, -23.6) + " " + q(5.4, -23.8) + " " + q(6.8, -22.2) + " C" + q(4.6, -22) + " " + q(2.6, -21.4) + " " + q(1, -21.6) + " Z", col.cap);
    s += FO("M" + q(4.2, -21.4) + " C" + q(6.2, -21.6) + " " + q(6.8, -18.6) + " " + q(6, -17) + " C" + q(4.6, -17.4) + " " + q(3.4, -19) + " " + q(4.2, -21.4) + " Z", col.face, .6 * Math.max(1, k * .8));
    s += circ(4.4 * k, -19.8 * k, .85 * k, INK) + circ(4.15 * k, -20.1 * k, .3 * k, "#FFFFFF") + L("M" + q(5, -18.6) + " l" + q(.8, .2) + " M" + q(4.8, -17.8) + " l" + q(.8, .2), .4 * k, "#9C8C8C");
    s += L("M" + q(-1.2, -.4) + " l" + q(-.8, 1.8) + " M" + q(.4, -.4) + " l" + q(.2, 1.8) + " M" + q(1.8, -.6) + " l" + q(1, 1.6), 1.1 * k, "#7E7E8A");
    return s;
  }
  var SCARLET = { body: "#E5382F", wing: ["#E5382F", "#F5C531", "#2F7FD0"], tail: ["#E5382F", "#2F7FD0"], face: "#FFFFFF", beak: ["#F4EEE4", "#3B2E3A"] };
  var BLUEGOLD = { body: "#3D8FDB", wing: ["#3D8FDB", "#5FB4EC", "#2A63B8"], tail: ["#3D8FDB", "#2A63B8"], chest: "#F5C531", cap: "#4FB45A", face: "#FFFFFF", beak: ["#3B2E3A", "#3B2E3A"] };
  /* a macaw flying, seen from below and a little to the side: wings out, a long tail */
  function macawFlying(x, y, k, col, flip){
    var q = function(a, b){ return f(a * k) + " " + f(b * k); };
    var wl = "M" + q(-2, -1) + " C" + q(-8, -9) + " " + q(-16, -11) + " " + q(-24, -8) + " C" + q(-17, -5) + " " + q(-9, -1) + " " + q(-2, 2) + " Z";
    var wr = "M" + q(2, -1) + " C" + q(7, -8) + " " + q(14, -10) + " " + q(21, -9.4) + " C" + q(15, -5) + " " + q(8, -1) + " " + q(2, 2) + " Z";
    var body = "M" + q(-4, 1) + " C" + q(-2, -2.4) + " " + q(4, -2.6) + " " + q(7, -.6) + " C" + q(5, 2) + " " + q(-1, 3) + " " + q(-4, 1) + " Z";
    var head = "M" + q(6, -2) + " C" + q(8, -4.4) + " " + q(11.4, -3) + " " + q(11.4, -.6) + " C" + q(10, .6) + " " + q(7.6, .6) + " " + q(6, -.2) + " Z";
    var beak = "M" + q(11, -2) + " Q" + q(13.6, -1.6) + " " + q(12.6, .8) + " Q" + q(12, -.4) + " " + q(10.8, -.4) + " Z";
    var tl = longTail(k, [[-3.4, -.4], [-8.6, .2], [-14.6, 2.6], [-22, 6.6]], [[-22, 6.6], [-15, 6], [-8.8, 4.4], [-2.8, 3]], .64), tail = tl.d;
    var s = sil([[tail, col.tail[0]], [wl, col.wing[0]], [wr, col.wing[0]], [body, col.body], [head, col.body], [beak, col.beak[0]]], INK, .7);
    s += F("M" + q(-14, -9.6) + " C" + q(-18, -10) + " " + q(-21, -9.2) + " " + q(-24, -8) + " C" + q(-21, -6.4) + " " + q(-18, -5) + " " + q(-15, -3.6) + " Z", col.wing[2]) + F("M" + q(-9, -8) + " C" + q(-11, -9) + " " + q(-13, -9.6) + " " + q(-14, -9.6) + " L" + q(-15, -3.6) + " C" + q(-13, -2.6) + " " + q(-11, -1.6) + " " + q(-9.6, -.8) + " Z", col.wing[1]);
    s += F("M" + q(13, -8.6) + " C" + q(16, -9.6) + " " + q(19, -9.6) + " " + q(21, -9.4) + " C" + q(18, -7) + " " + q(15.6, -5.4) + " " + q(13.4, -4.2) + " Z", col.wing[2]) + F("M" + q(9, -7.4) + " C" + q(10.4, -8) + " " + q(12, -8.6) + " " + q(13, -8.6) + " L" + q(13.4, -4.2) + " C" + q(11.6, -3.4) + " " + q(10.4, -2.6) + " " + q(9.4, -2) + " Z", col.wing[1]);
    s += F(tl.tip, col.tail[1]) + L(tl.shaft, .5, INK, .25) + circ(9.2 * k, -1.8 * k, .55 * k, INK);
    return '<g transform="translate(' + f(x) + " " + f(y) + ")" + (flip ? " scale(-1 1)" : "") + '">' + s + "</g>";
  }

  /* ------------------------------------------------------------------ the home: a stilt house ---------------------- */
  /* propped-open leaf shutter windows on a wall: the opening, dark by day and lit by night, and a woven panel hinged at
     its top, held out on a stick */
  function openWin(face, plane, u0, u1, v0, v1, o, shut){
    var at = function(u, v, out){ return face === "y" ? [u, plane + (out || 0), v] : [plane + (out || 0), u, v]; };
    var hole = D([at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)]), s = FO(D([at(u0 - .1, v0 - .1), at(u1 + .1, v0 - .1), at(u1 + .1, v1 + .08), at(u0 - .1, v1 + .08)]), BAMBOO[2], 1.3), lights = "";
    s += FO(hole, o.night ? K.lit : "#5A4038", 1.1);
    if (!o.night) s += F(D([at(u0, v0), at(u1, v0), at(u1, v0 + (v1 - v0) * .35), at(u0, v0 + (v1 - v0) * .35)]), "#7A5848", .6);
    if (o.night){ var c = P.apply(null, at((u0 + u1) / 2, (v0 + v1) / 2)); lights += T.glowAt(c[0], c[1], 10) + FO(hole, K.lit, 1.1); }
    var pan = [at(u0 - .14, v1 + .1), at(u1 + .14, v1 + .1), at(u1 + .14, v1 - .3, .62), at(u0 - .14, v1 - .3, .62)];
    s += L(D([at(u1 - .08, v0), at(u1 - .02, v1 - .3, .6)], true), 1.6, BAMBOO[2]);
    s += FO(D(pan), shut || THATCH[1], 1.3);
    for (var i = 1; i < 4; i++){ var t = i / 4; s += L(D([lerp(pan[0], pan[3], t), lerp(pan[1], pan[2], t)], true), .8, THATCH[3], .8); }
    return { s: s, lights: lights };
  }
  var homes = {
    "stilt-house": {
      note: "A bamboo house on short stilts over a lily pond: a steep palm-thatch roof, a veranda with steps down and a carved tooth on the ridge",
      ups: ["windows", "porch", "flag", "paint"],
      upn: { windows: "Another window and orchid boxes", porch: "A bamboo railing and a lantern on the veranda", flag: "A Timmy flag on the ridge", paint: "Wall color" },
      door: [5.5, 8.9], brush: [8.15, 8.55, 1.0], statue: [3.05, 10.0], spots: { door: [6.65, 10.35] }, h: 8.6,
      eaves: [[2.6, 8.0, 3.05], [8.4, 8.0, 3.05], 4], foot: [2.5, 2.8, 8.7, 8.9], base: [[2.4, 9.0], [4.7, 9.0], [6.3, 9.0], [8.8, 9.0]], block: [2.3, 2.5, 9.6, 9.85],
      draw: function(o){
        var u = o.up, n = o.night, sn = o.snow, s = "", lights = "", i, c = lf(o), wa = water(o);
        var pt = o.paint && o.paint !== "cream" && T.PAINTS[o.paint] ? T.PAINTS[o.paint] : null;
        var wall = pt ? { c: mix(pt.c, BAMBOO[0], .25), s: mix(pt.s, BAMBOO[1], .3) } : { c: BAMBOO[0], s: BAMBOO[1] };
        var DZ = 1.0, x0 = 3.1, x1 = 7.9, y0 = 3.2, y1 = 7.6, zw = DZ + 2.55, wood = { top: K.woodLight, left: K.wood, right: K.woodShade };
        /* the lily pond under the house, spilling out on its right */
        var pond = []; for (i = 0; i <= 24; i++){ var a = i / 24 * Math.PI * 2, rr = 1 + .06 * Math.sin(a * 3) + .04 * Math.cos(a * 5); pond.push([7.1 + Math.cos(a) * 2.45 * rr, 5.0 + Math.sin(a) * 3.25 * rr, 0]); }
        s += FO(D(pond), sn ? "#DCEAF6" : wa[0], 1.4);
        var inner = pond.map(function(q){ return [7.1 + (q[0] - 7.1) * .8 + .12, 5.0 + (q[1] - 5.0) * .8 + .12, 0]; });
        s += F(D(inner), sn ? "#C9DCEC" : wa[1], .55);
        if (!sn) s += G("tp-water", L(D([[8.9, 4.0, 0], [9.2, 4.6, 0]], true) + D([[9.0, 6.2, 0], [9.2, 6.7, 0]], true) + D([[8.3, 7.4, 0], [8.7, 7.7, 0]], true), 1.1, wa[2]));
        /* a banana plant behind the back corner, its leaves showing past the roof */
        var bp = P(2.0, 3.4, 0); s += bananaPlant(bp[0], bp[1], 40, 1.15, c);
        /* a monstera at the left side, half behind the house */
        var mc = P(1.35, 7.1, 0); s += mClump(mc[0], mc[1], 1.0, c, 7);
        /* the stilts, back to front, each with a ring of ripples where it stands in the pond */
        var posts = [[2.7, 3.0], [5.6, 3.0], [8.5, 3.0], [2.7, 6.0], [5.6, 6.0], [8.5, 6.0], [2.7, 8.7], [4.6, 8.7], [6.6, 8.7], [8.5, 8.7], [8.5, 4.5], [8.5, 7.4]];
        posts.sort(function(a, b){ return a[0] + a[1] - b[0] - b[1]; }).forEach(function(q){
          var wet = Math.pow((q[0] - 7.1) / 2.45, 2) + Math.pow((q[1] - 5.0) / 3.25, 2) < 1, b = P(q[0], q[1], 0);
          if (wet && !sn) s += ell(b[0], b[1], 3.4, 1.4, "none", 0).replace('fill="none"', 'fill="none" stroke="' + wa[2] + '" stroke-width="1"');
          s += cyl(q[0], q[1], 0, .17, DZ - .2, .17, K.wood, K.woodShade, K.woodShade, { sw: 1.3, si: .8 });
        });
        /* the deck: the veranda in front and down the right side */
        s += box(2.5, 2.8, DZ - .22, 6.2, 6.1, .22, wood, { sw: 1.6, si: 1 });
        for (i = 1; i < 14; i++) s += L(D([[2.5 + i * .44, y1, DZ], [2.5 + i * .44, 8.9, DZ]], true), .7, K.woodShade, .55);
        for (i = 1; i < 14; i++) s += L(D([[x1, 2.8 + i * .44, DZ], [8.7, 2.8 + i * .44, DZ]], true), .7, K.woodShade, .55);
        /* the walls: bamboo poles side by side, a bamboo rail at the floor and at the top */
        s += box(x0, y0, DZ, x1 - x0, y1 - y0, zw - DZ, { top: wall.c, left: wall.c, right: wall.s }, { sw: 1.6, si: 1 });
        for (i = 1; i < 15; i++){ var xx = x0 + i * .32; s += L(D([[xx, y1, DZ], [xx, y1, zw]], true), .8, wall.s, .9); s += L(D([[xx - .14, y1, DZ + (i % 2 ? .75 : 1.55)], [xx - .02, y1, DZ + (i % 2 ? .75 : 1.55)]], true), .8, BAMBOO[2], .8); }
        for (i = 1; i < 14; i++){ var yy = y0 + i * .32; s += L(D([[x1, yy, DZ], [x1, yy, zw]], true), .8, mix(wall.s, BAMBOO[2], .5), .9); s += L(D([[x1, yy - .14, DZ + (i % 2 ? 1.1 : 1.9)], [x1, yy - .02, DZ + (i % 2 ? 1.1 : 1.9)]], true), .8, BAMBOO[2], .8); }
        [DZ + .12, zw - .14].forEach(function(z){ s += tube(D([[x0, y1, z], [x1, y1, z], [x1, y0, z]], true), 1.6, BAMBOO[1]); });
        /* windows: one on the front, one on the side; more with the upgrade */
        var ws = [openWin("y", y1, 3.55, 4.45, DZ + .95, DZ + 1.8, o), openWin("x", x1, 4.2, 5.3, DZ + .95, DZ + 1.8, o)];
        if (u.windows) ws.push(openWin("x", x1, 6.0, 7.0, DZ + .95, DZ + 1.8, o));
        ws.forEach(function(w){ s += w.s; lights += w.lights; });
        if (u.windows){
          [[3.45, 4.55, "y"], [4.1, 5.4, "x"], [5.9, 7.1, "x"]].forEach(function(q, k){
            var bz = DZ + .6, bx = q[2] === "y" ? box(q[0], y1, bz, q[1] - q[0], .32, .32, { top: K.soilShade, left: K.wood, right: K.woodShade }, { sw: 1.2, si: .8 }) : box(x1, q[0], bz, .32, q[1] - q[0], .32, { top: K.soilShade, left: K.wood, right: K.woodShade }, { sw: 1.2, si: .8 });
            s += bx;
            for (var j = 0; j < 3; j++){ var t = q[0] + (q[1] - q[0]) * (j + .5) / 3, fp = P.apply(null, q[2] === "y" ? [t, y1 + .2, bz + .5] : [x1 + .2, t, bz + .5]); s += strap(fp[0], fp[1] + 1.6, 4.4, -150 + j * 50, 1.6, c[1], .6) + orchid(fp[0], fp[1] - 1, 1.3, j % 2 ? ["#F7A6E0", "#C2489E"] : ["#FFFFFF", "#E0559A"]); }
          });
        }
        /* the door: planks in a bamboo frame (its top tucked under the eave) */
        var dq = [[4.98, y1, DZ], [6.02, y1, DZ], [6.02, y1, DZ + 1.78], [4.98, y1, DZ + 1.78]];
        s += FO(D([[4.88, y1, DZ], [6.12, y1, DZ], [6.12, y1, DZ + 1.88], [4.88, y1, DZ + 1.88]]), BAMBOO[2], 1.4) + FO(D(dq), "#A86E40", 1.4);
        for (i = 1; i < 4; i++) s += L(D([[4.98 + i * .26, y1, DZ + .05], [4.98 + i * .26, y1, DZ + 1.74]], true), .8, "#7A4A28", .8);
        var kn = P(5.8, y1, DZ + .85); s += circ(kn[0], kn[1], 1.2, INK);
        if (n){ var dc = P(5.5, y1, DZ + 1.0); lights += T.glowAt(dc[0], dc[1] + 4, 9); }
        /* the roof: a steep hip roof thatched with palm leaves in shaggy courses. From the front corner only its two near
           faces show, the front (lit) and the right end (shaded), meeting at one hip from the ridge down to the near eave
           corner; the far faces go down first, under them (at this pitch they're hidden) */
        var ze = 3.42, zr = 7.4, ex0 = 2.6, ex1 = 8.4, ey0 = 2.7, ey1 = 8.0, rx0 = 4.75, rx1 = 6.25, ym = 5.35;
        var FQ = [[ex0, ey1, ze], [ex1, ey1, ze], [rx1, ym, zr], [rx0, ym, zr]], RT = [[ex1, ey0, ze], [ex1, ey1, ze], [rx1, ym, zr]];
        var BQ = [[ex0, ey0, ze], [ex1, ey0, ze], [rx1, ym, zr], [rx0, ym, zr]], LT = [[ex0, ey0, ze], [ex0, ey1, ze], [rx0, ym, zr]];
        /* in snow the thatch only pales (the safari lodge's frosted straw), so the white cap over it reads as snow */
        var th = sn ? ["#E9D9A6", "#C9B27A", "#A8904E", "#8A6A2E"] : THATCH;
        s += F(D(BQ), th[3]) + F(D(LT), th[3]);
        s += F(D(FQ), th[0]) + F(D(RT), th[1]);
        /* a row of leaves hanging below the line a-b: its ragged lower edge inked */
        var fringe = function(a, b, dn, seed, col, sw){
          var A = P.apply(null, a), B = P.apply(null, b), m = Math.max(4, Math.round(Math.abs(B[0] - A[0]) / 4.2)), R = T.rng(seed), top = "M" + q2(A) + " L" + q2(B);
          var pts = [];
          for (var j = 0; j <= m; j++){ var t = j / m, x = A[0] + (B[0] - A[0]) * t, y = A[1] + (B[1] - A[1]) * t; pts.push([x, y + (j % 2 ? dn * (.75 + R() * .5) : dn * .15)]); }
          return F(top + " L" + pts.slice().reverse().map(q2).join(" L") + " Z", col) + L(D2(pts, true), sw || .9, INK, .8);
        };
        /* the courses, each face's own: a level row of leaves across it at each height, the row above overlapping it */
        [.2, .38, .56, .74, .9].forEach(function(t, k){
          s += fringe(lerp(FQ[0], FQ[3], t), lerp(FQ[1], FQ[2], t), 3.6, 11 + k, k % 2 ? th[1] : mix(th[0], th[1], .4), .8);
          s += fringe(lerp(RT[0], RT[2], t), lerp(RT[1], RT[2], t), 3.4, 21 + k, k % 2 ? th[2] : mix(th[1], th[2], .4), .8);
        });
        /* straw strokes down each face, eave to ridge */
        var straw = function(e0, e1, r0p, r1p, nn){ var st = ""; for (var ii = 1; ii < nn; ii++){ var tt = ii / nn, a0 = lerp(e0, e1, tt), a1 = lerp(r0p, r1p, tt); for (var r0 = .04; r0 < .9; r0 += .18){ var pa = P.apply(null, lerp(a0, a1, r0 + (ii % 3) * .03)), pb = P.apply(null, lerp(a0, a1, r0 + .1 + (ii % 3) * .03)); st += "M" + q2(pa) + " L" + q2(pb) + " "; } } return st; };
        s += L(straw(FQ[0], FQ[1], FQ[3], FQ[2], 18), .7, th[3], .45) + L(straw(RT[0], RT[1], RT[2], RT[2], 11), .7, th[3], .45);
        /* the eaves: a long shaggy fringe hanging off the front and the side, meeting at the near corner */
        s += fringe([ex0, ey1, ze], [ex1, ey1, ze], 5.4, 31, th[2], 1.1) + fringe([ex1, ey0, ze], [ex1, ey1, ze], 5, 33, th[3], 1.1);
        /* snow: a cap over the upper half of both faces, its lower edge in soft scallops, inked (as on the safari lodge) */
        var fa = lerp(FQ[0], FQ[3], .5), fb = lerp(FQ[1], FQ[2], .5), ra = lerp(RT[0], RT[2], .5);
        if (sn){
          var drift = function(a, b, up, nn, col){
            var A = P.apply(null, a), B = P.apply(null, b), edge = "M" + q2(A);
            for (var j = 1; j <= nn; j++){ var t = j / nn, tm = t - .5 / nn; edge += " Q" + f(A[0] + (B[0] - A[0]) * tm) + " " + f(A[1] + (B[1] - A[1]) * tm + (j % 2 ? 3.4 : 2.2)) + " " + f(A[0] + (B[0] - A[0]) * t) + " " + f(A[1] + (B[1] - A[1]) * t); }
            return F(edge + up.map(function(v){ return " L" + q2(P.apply(null, v)); }).join("") + " Z", col) + L(edge, 1.1, INK, .85);
          };
          s += drift(fa, fb, [FQ[2], FQ[3]], 9, "#FFFFFF") + drift(ra, fb, [RT[2]], 5, "#EEF4FA");
        }
        /* the outline along the top (left hip, ridge, back right hip), then the caps of bundled leaves: the two outer hips,
           the near hip from the ridge down to the eave corner, and the ridge over them */
        s += O(D([FQ[0], FQ[3], FQ[2], RT[0]], true), 1.8);
        s += tube(D([FQ[0], FQ[3]], true), 2.2, th[0]) + tube(D([FQ[2], RT[0]], true), 2.2, th[2]) + tube(D([FQ[1], FQ[2]], true), 2.6, th[1]) + tube(D([FQ[3], FQ[2]], true), 3.4, th[2]);
        /* in snow the caps are white as far down as the snow lies */
        if (sn) s += L(D([fa, FQ[3]], true), 2.2, "#FFFFFF") + L(D([FQ[2], ra], true), 2.2, "#EEF4FA") + L(D([fb, FQ[2]], true), 2.6, "#FFFFFF") + L(D([FQ[3], FQ[2]], true), 3.4, "#FFFFFF");
        /* the ridge: a carved wooden tooth on a post, or the flag */
        var rp = P(5.5, ym, zr);
        if (u.flag) s += T.flagOn(5.5, ym, zr - .05, 2.3);
        else s += L("M" + q2(rp) + " v-7", 3.6) + L("M" + q2(rp) + " v-7", 1.8, K.wood) + T.tinyTooth(rp[0], rp[1] - 11.4, 1.0, "#FFFDF6");
        /* vines hanging from the eaves to the deck: at the front left corner, and at the back of the side veranda */
        var vl = P(2.75, 8.05, ze - .1), vb = P(2.75, 8.75, DZ + .1);
        s += vine("M" + q2(vl) + " Q" + f(vl[0] - 3) + " " + f((vl[1] + vb[1]) / 2) + " " + f(vb[0] + 1) + " " + f(vb[1]), [[vl[0] - 1, vl[1] + 6, 160], [vl[0] - 2.4, vl[1] + 12, 20], [vl[0] - 1.8, vl[1] + 19, 170], [vb[0], vb[1] - 4, 30]], c);
        var vt = P(8.45, 3.55, ze - .1), vd = P(8.55, 3.9, DZ + .05);
        s += vine("M" + q2(vt) + " Q" + f(vt[0] + 3) + " " + f((vt[1] + vd[1]) / 2) + " " + f(vd[0] - .5) + " " + f(vd[1]), [[vt[0] + 1.2, vt[1] + 6, 20], [vt[0] + 2.6, vt[1] + 12, 160], [vt[0] + 1.6, vt[1] + 18, 30]], c);
        /* the steps down to the ground */
        for (var k2 = 0; k2 < 2; k2++) s += box(4.95, 8.9 + k2 * .46, 0, 1.1, .46, DZ * (1 - k2 / 2.4) - .24 - k2 * .02, wood, { sw: 1.3, si: .8 });
        if (u.porch){
          var rail = function(a, b){ return L(D([a, b], true), 2.6) + L(D([a, b], true), 1.2, BAMBOO[1]); };
          var rz = DZ + .7;
          s += rail([2.5, 8.9, rz], [4.95, 8.9, rz]) + rail([6.05, 8.9, rz], [8.7, 8.9, rz]) + rail([8.7, 8.9, rz], [8.7, 2.8, rz]);
          [[2.5, 8.9], [3.3, 8.9], [4.15, 8.9], [4.95, 8.9], [6.05, 8.9], [6.95, 8.9], [7.85, 8.9], [8.7, 8.9], [8.7, 7.4], [8.7, 5.9], [8.7, 4.4], [8.7, 2.8]].forEach(function(q){ s += L(D([[q[0], q[1], DZ], [q[0], q[1], rz]], true), 2.2) + L(D([[q[0], q[1], DZ], [q[0], q[1], rz]], true), 1, BAMBOO[0]); });
          /* a lantern hanging from the eave just right of the door, clear of the window and the brush */
          var lh = P(6.75, 7.95, ze - .5), lb = "M" + f(lh[0] - 2.6) + " " + f(lh[1] + 6) + " h5.2 v6.6 h-5.2 z";
          s += L("M" + q2(lh) + " v6", .9) + FO(lb, n ? K.lit : "#FFE9A8", 1.1) + L("M" + f(lh[0] - 3.2) + " " + f(lh[1] + 6) + " h6.4 M" + f(lh[0] - 3.2) + " " + f(lh[1] + 12.6) + " h6.4", 1.4);
          if (n) lights += T.glowAt(lh[0], lh[1] + 9, 12) + FO(lb, K.litHot, 1.1);
        }
        /* lily pads and a flower on the pond, reeds and a monstera at its edge */
        if (!sn){
          [[9.25, 5.0, 3.6], [8.95, 6.9, 3], [9.15, 3.6, 2.6]].forEach(function(q, k){ var lp = P(q[0], q[1], 0); s += FO("M" + f(lp[0]) + " " + f(lp[1]) + " L" + f(lp[0] + q[2] * .9) + " " + f(lp[1] - q[2] * .3) + " A" + f(q[2]) + " " + f(q[2] * .5) + " 0 1 1 " + f(lp[0] + q[2] * .9) + " " + f(lp[1] + q[2] * .2) + " Z", n ? "#3E7A5A" : "#6FBE5A", .9); if (k === 0) s += orchid(lp[0] - .6, lp[1] - 1.2, 1.3, n ? ["#C9A8C8", "#9A6E9A"] : ["#FFC2DC", "#F07AB0"]); });
          var rd = P(9.45, 7.9, 0); s += L("M" + f(rd[0] - 2) + " " + f(rd[1]) + " q-1 -9 -3 -14 M" + f(rd[0]) + " " + f(rd[1]) + " q0 -10 1 -17 M" + f(rd[0] + 2) + " " + f(rd[1]) + " q2 -8 4 -12", 2.8) + L("M" + f(rd[0] - 2) + " " + f(rd[1]) + " q-1 -9 -3 -14 M" + f(rd[0]) + " " + f(rd[1]) + " q0 -10 1 -17 M" + f(rd[0] + 2) + " " + f(rd[1]) + " q2 -8 4 -12", 1.2, c[1]);
        }
        if (n) lights += T.firefly(132, 150, .3) + T.firefly(272, 136, 1.2) + T.firefly(246, 172, 2.1);
        return { body: s, lights: lights };
      }
    }
  };

  /* ------------------------------------------------------------------ the scene: rainforest falls --------------------- */
  /* the backdrop is drawn as if the land's edge stood near y 150 at the picture's sides (hillScene lifts it 22) */
  function crowns(y0, seed, amp, step){
    var R = T.rng(seed), d = "M0 300 L0 " + f(y0(0)), x = 0;
    while (x < 400){ var w = step * (.7 + R() * .6), x2 = Math.min(400, x + w), h = amp * (.6 + R() * .7); d += " C" + f(x) + " " + f(y0(x) - h) + " " + f(x2) + " " + f(y0(x2) - h) + " " + f(x2) + " " + f(y0(x2)); x = x2; }
    return d + " L400 300 Z";
  }
  /* a tall tree standing out of the canopy: a straight trunk, limbs spreading at its top, a broad crown of clumps */
  function emergent(x, y, h, r, c, trunk, seed){
    var t = [x + 1.5, y - h], s = "", lim = "M" + f(x) + " " + f(y) + " Q" + f(x - 1.4) + " " + f(y - h * .5) + " " + q2(t) +
      " M" + q2(t) + " Q" + f(t[0] - r * .3) + " " + f(t[1] - 1) + " " + f(t[0] - r * .66) + " " + f(t[1] - 6) +
      " M" + q2(t) + " Q" + f(t[0] + r * .3) + " " + f(t[1] - 1) + " " + f(t[0] + r * .64) + " " + f(t[1] - 5) +
      " M" + q2(t) + " L" + f(t[0] + .6) + " " + f(t[1] - r * .4);
    s += L(lim, 4.4) + L(lim, 2.6, trunk);
    var cl = [[-.68, -6, .46], [.66, -5, .44], [0, -r * .48, .56], [-.34, -r * .8, .4], [.36, -r * .74, .38]].map(function(q, i){ return [t[0] + q[0] * r, t[1] + (i < 2 ? q[1] : q[1]), q[2] * r]; });
    s += sil(cl.map(function(q, i){ return [T.lumps(q[0], q[1], q[2], seed + i, 8, .45), c[0]]; }), INK, .6);
    cl.forEach(function(q, i){ s += F(T.lumps(q[0] + q[2] * .12, q[1] + q[2] * .3, q[2] * .55, seed + 10 + i, 7, .4), c[1], .85); });
    return s;
  }
  var scenes = {
    "rainforest-falls": T.hillScene({
      note: "A tall waterfall pouring off a mossy cliff into the mist, the canopy below it, and macaws flying over",
      path: "boards", lamp: "lantern", skirt: "moss", grade: ["#2E9E6A", .05], noSnow: true,
      /* the tree spot: a rainforest tree on buttress roots, a vine hanging from its crown and a bromeliad in its fork;
         tapped, it shakes and a few leaves come down */
      tree: function(b, o){
        var n = o.night, x = b[0], y = b[1], c = lf(o), tr = n ? ["#8A7A6A", "#6A5C50"] : ["#C9B494", "#A48E6E"], s = "";
        var trunk = "M" + f(x - 12) + " " + f(y + 1) + " Q" + f(x - 5) + " " + f(y - 4) + " " + f(x - 4) + " " + f(y - 12) + " L" + f(x - 2.4) + " " + f(y - 44) + " L" + f(x + 3) + " " + f(y - 44) + " L" + f(x + 4.4) + " " + f(y - 12) + " Q" + f(x + 6) + " " + f(y - 4) + " " + f(x + 13) + " " + f(y + 2) + " Q" + f(x + 4) + " " + f(y + 3.6) + " " + f(x) + " " + f(y + 2) + " Q" + f(x - 5) + " " + f(y + 3.4) + " " + f(x - 12) + " " + f(y + 1) + " Z";
        s += FO(trunk, tr[0], 1.6) + F("M" + f(x + 1.4) + " " + f(y + 2.4) + " L" + f(x + 1.2) + " " + f(y - 44) + " L" + f(x + 3) + " " + f(y - 44) + " L" + f(x + 4.4) + " " + f(y - 12) + " Q" + f(x + 6) + " " + f(y - 4) + " " + f(x + 13) + " " + f(y + 2) + " Q" + f(x + 5) + " " + f(y + 3.4) + " " + f(x + 1.4) + " " + f(y + 2.4) + " Z", tr[1], .8);
        s += L("M" + f(x - 7) + " " + f(y) + " q3 -4 3.4 -10 M" + f(x + 8) + " " + f(y + .6) + " q-3 -4 -3.6 -10", 1, INK, .6);
        s += L("M" + f(x) + " " + f(y - 34) + " l-9 -10 M" + f(x + 1) + " " + f(y - 38) + " l9 -9", 3.6) + L("M" + f(x) + " " + f(y - 34) + " l-9 -10 M" + f(x + 1) + " " + f(y - 38) + " l9 -9", 1.8, tr[0]);
        var cc = n ? ["#3A7552", "#2C6044"] : ["#5BB65A", "#3E9446"];
        s += T.canopy(x - 13, y - 50, 14, cc, 61) + T.canopy(x + 13, y - 52, 13, cc, 62) + T.canopy(x, y - 62, 15, cc, 63);
        s += vine("M" + f(x + 10) + " " + f(y - 44) + " Q" + f(x + 15) + " " + f(y - 30) + " " + f(x + 12) + " " + f(y - 16), [[x + 13, y - 36, -20], [x + 14, y - 28, 200], [x + 13, y - 20, -30]], c);
        s += bromeliad(x + .5, y - 36, .8, [c[0], c[1]], n ? "#B0505E" : "#E5484D");
        var bits = [[-12, -40], [8, -36], [16, -46]].map(function(q, i){ return '<path d="M' + f(x + q[0]) + " " + f(y + q[1]) + ' q2.6 -3.2 5.2 0 q-2.6 3.2 -5.2 0z" fill="' + cc[i % 2] + '" stroke="' + INK + '" stroke-width=".6"/>'; }).join("");
        return { s: s, bits: G("tp-drop", bits) };
      },
      ground: function(o){ return o.night ? ["#4E8A5C", "#437C50", "#386E45", "#2C5A38"] : ["#93D272", "#82C564", "#6EB255", "#529544"]; },
      sky: function(o){
        if (o.night) return T.bands(["#13233F", "#18304C", "#1F3B58", "#284866", "#305470"], 0, 150) + T.moon(98, 38) + T.starField(29, 24, 100);
        return T.bands(["#BFE6DF", "#C9EBE1", "#D3EFE2", "#DDF2E3", "#E7F5E4"], 0, 150) + T.sun(98, 36) + T.cloud(226, 22, .6) +
          G("tp-float", macawFlying(166, 30, .95, SCARLET) + macawFlying(136, 15, .8, BLUEGOLD));
      },
      far: function(o){
        var n = o.night, s = "";
        var haze = n ? ["#24485C", "#1F4052", "#2C5466"] : ["#A9D8C0", "#93CBAE", "#B9E1CE"];
        var mid = n ? ["#2B5A4E", "#244E44"] : ["#7CC08C", "#68B07A"], near = n ? ["#2E6248", "#26553E"] : ["#5FAE62", "#4E9C53"];
        var rock = n ? ["#4A5662", "#3C4754", "#2E3844"] : ["#A6A691", "#8A8A76", "#6C6E5C"], moss = n ? "#3E7050" : "#6DB45E", mossD = n ? "#2F5C3C" : "#4E9C4A", lv = n ? NLEAF : LEAF, fall = n ? ["#8FB4D2", "#6E96BA", "#C9DDEE"] : ["#D6F2F6", "#A9DDE8", "#FFFFFF"];
        /* the far misty ridge of tree crowns */
        s += F(crowns(function(x){ return 112 + 8 * Math.cos(x / 60); }, 5, 7, 18), haze[0]) + L(crowns(function(x){ return 112 + 8 * Math.cos(x / 60); }, 5, 7, 18).replace(/^M0 300 L/, "M").replace(/ L400 300 Z$/, ""), 1.1, INK, .3);
        /* the cliff and the falls on the right: a rock face in ledges, moss and ferns on each ledge, the water pouring
           over a rounded lip and spreading as it falls, catching on the ledges, mist at its foot */
        var cliff = "M256 150 L260 126 Q255 116 263 108 L266 94 Q261 86 269 78 Q277 68 290 64 Q298 60 305 61 L331 61 Q341 56 352 60 Q364 64 368 74 Q377 80 374 90 L380 100 Q387 112 380 122 L386 150 Z";
        s += FO(cliff, rock[0], 1.4) + F("M331 61 Q341 56 352 60 Q364 64 368 74 Q377 80 374 90 L380 100 Q387 112 380 122 L386 150 L338 150 Q336 110 331 61 Z", rock[1], .9);
        /* the ledges: a shadow under each, moss along its top, ferns and a bromeliad here and there */
        var ledges = [[[263, 92], [282, 87], [301, 92]], [[262, 118], [280, 113], [300, 119]], [[259, 137], [278, 132], [298, 138]], [[338, 84], [354, 79], [371, 86]], [[339, 106], [357, 101], [378, 108]], [[340, 128], [360, 123], [382, 130]]];
        ledges.forEach(function(l, i){
          var d = "M" + q2(l[0]) + " Q" + q2(l[1]) + " " + q2(l[2]), back = " L" + f(l[2][0] - 1) + " " + f(l[2][1] + 4) + " Q" + f(l[1][0]) + " " + f(l[1][1] + 4.6) + " " + f(l[0][0] + 1) + " " + f(l[0][1] + 4) + " Z";
          s += F(d + back, rock[2], .75) + L(d, 1.1, INK, .55);
          for (var j = 0; j < 4; j++){ var t = (j + .4) / 4.2, mx = (1 - t) * (1 - t) * l[0][0] + 2 * t * (1 - t) * l[1][0] + t * t * l[2][0], my = (1 - t) * (1 - t) * l[0][1] + 2 * t * (1 - t) * l[1][1] + t * t * l[2][1]; s += F(T.lumps(mx, my - 1.2, 3.4 + (j % 2) * 1.2, 70 + i * 5 + j, 6, .5), j % 2 ? moss : mossD); }
        });
        s += L("M270 100 l2 8 M290 98 l-1 10 M276 124 l1 8 M292 126 l2 7 M346 92 l-1 9 M364 94 l2 8 M350 114 l1 9 M370 116 l-2 8", 1, rock[2], .7);
        /* a thin second fall down the left face, out from under the moss on top and foaming where it lands on the ledge */
        s += FO("M283 66 Q284 78 281.8 89.4 L287.6 89.4 Q286.8 78 287 66 Z", fall[0], .9) + G("tp-water", L("M285 70 L284.8 87", .8, fall[2]));
        /* moss over the top and down the sides: clumps hanging over the cliff's edge, so each has its own edge where it
           meets the sky */
        s += FO(T.lumps(268, 82, 7, 7, 7, .6), moss, 1) + FO(T.lumps(372, 84, 7, 8, 7, .6), moss, 1) + FO(T.lumps(290, 63, 16, 3, 9, .42), moss, 1.2) + FO(T.lumps(351, 61, 17, 4, 9, .4), moss, 1.2);
        s += sil([[T.lumps(282.6, 90.2, 3, 9, 6, .6), fall[2]], [T.lumps(286.9, 90.5, 3.2, 10, 6, .6), fall[2]]], INK, .5);
        s += frond(270, 116, 9, -150, -60, 2.4, [lv[1], lv[3]], .6, 5) + frond(372, 106, 9, -110, -20, 2.4, [lv[1], lv[3]], .6, 5) + frond(286, 136, 8, -140, -50, 2.2, [lv[0], lv[3]], .6, 5) + bromeliad(358, 124, .55, [lv[0], lv[1]], n ? "#B0505E" : "#E5484D");
        /* vines hanging off the top */
        s += vine("M276 66 Q273 78 277 90", [[275, 74, 160], [276, 84, 20]], lv, .7) + vine("M362 64 Q366 76 362 88 Q360 96 364 102", [[365, 72, 30], [363, 84, 200], [362, 96, 20]], lv, .7);
        /* the main falls */
        var wf = "M303 63 Q318 56 333 63 Q336 80 335 100 Q336 126 341 150 L297 150 Q300 126 301 100 Q302 80 303 63 Z";
        s += FO(wf, fall[0], 1.2) + F("M324 61 Q329 61 333 63 Q336 80 335 100 Q336 126 341 150 L328 150 Q326 126 326 100 Q326 80 324 61 Z", fall[1], .8);
        s += G("tp-water", L("M309 66 Q307 100 304 146 M315 64 Q314 100 313 146 M321 64 Q322 100 322 146 M329 66 Q331 100 334 146", 1.2, fall[2], .9) + L("M312 80 v8 M318 104 v10 M326 88 v8 M308 120 v10 M331 118 v9", 1.6, fall[2], .7));
        /* the lip: the water bulging over the edge, white where it breaks */
        s += F("M302.6 63.6 Q318 54.4 333.4 63.6 Q328 67.4 323 66 Q318 68.6 313 66 Q307.6 67.6 302.6 63.6 Z", fall[2]) + L("M302.6 63.6 Q318 54.4 333.4 63.6", 1.2);
        /* the canopy in front of the falls' foot, dipping there so the mist shows */
        s += F(crowns(function(x){ var dd = (x - 318) / 34; return 132 + 12 * Math.exp(-dd * dd) + 4 * Math.sin(x / 23); }, 9, 9, 16), mid[0]) + L(crowns(function(x){ var dd = (x - 318) / 34; return 132 + 12 * Math.exp(-dd * dd) + 4 * Math.sin(x / 23); }, 9, 9, 16).replace(/^M0 300 L/, "M").replace(/ L400 300 Z$/, ""), 1.1, INK, .35);
        var mist = n ? ["#B9CCE0", "#9DB4CC"] : ["#FFFFFF", "#E6F4F2"];
        s += '<g opacity=".92">' + sil([[T.lumps(304, 140, 10, 11, 8, .6), mist[0]], [T.lumps(320, 136, 12, 12, 8, .6), mist[0]], [T.lumps(338, 141, 10, 13, 8, .6), mist[0]], [T.lumps(292, 146, 7, 14, 7, .6), mist[0]]], INK, .5) +
          F(T.lumps(324, 140, 9, 15, 7, .5), mist[1], .8) + "</g>";
        /* tall trees standing out of it on the left, vines hanging from them */
        var tc = n ? ["#2F6450", "#26543F"] : ["#6DBB72", "#559F5E"], trunk = n ? "#5E5A52" : "#A89C86";
        s += emergent(58, 124, 32, 24, tc, trunk, 41) + emergent(128, 128, 28, 20, tc, trunk, 47) + emergent(244, 126, 26, 18, tc, trunk, 53);
        var vc = n ? NLEAF : LEAF;
        s += L("M44 92 q4 16 0 30 M72 86 q-3 14 2 28 M140 98 q3 12 -1 22", 1, vc[3], .9) + L("M44 92 q4 16 0 30 M72 86 q-3 14 2 28 M140 98 q3 12 -1 22", .6, vc[1]);
        /* the nearest band of crowns, low across the picture */
        s += F(crowns(function(x){ return 146 + 4 * Math.sin(x / 31); }, 13, 8, 14), near[0]) + L(crowns(function(x){ return 146 + 4 * Math.sin(x / 31); }, 13, 8, 14).replace(/^M0 300 L/, "M").replace(/ L400 300 Z$/, ""), 1.1, INK, .4);
        s += F("M0 172 Q70 160 140 166 Q230 158 300 170 Q360 162 400 168 V300 H0 Z", near[1]);
        return s;
      },
      landExtra: function(o){
        var c = o.night ? "#386E45" : "#5E9F4A", mist = o.night ? ["#B9CCE0", "#9DB4CC"] : ["#FFFFFF", "#E6F4F2"];
        /* the falls' spray rising over the back of the hill, where the water lands out of sight */
        var sp = '<g opacity=".9">' + sil([[T.lumps(306, 100, 8, 81, 8, .6), mist[0]], [T.lumps(320, 104, 10, 82, 8, .6), mist[0]], [T.lumps(334, 111, 8, 83, 8, .6), mist[0]], [T.lumps(313, 93, 6, 86, 7, .6), mist[0]], [T.lumps(327, 97, 6.4, 87, 7, .6), mist[0]]], INK, .5) + F(T.lumps(322, 106, 6.4, 85, 7, .5), mist[1], .8) + "</g>";
        return sp + L("M70 226 q6 -3 12 0 M96 248 q6 -3 12 0 M286 236 q6 -3 12 0 M312 216 q6 -3 12 0", 1.2, c, .6);
      },
      flat: function(o, on){
        var c = lf(o), n = o.night;
        var s = T.scatter(171, 26, on, function(sx, sy, i){ return i % 3 ? T.tuft(sx, sy, n ? "#2F5C3C" : "#4E9443", .8) : frond(sx, sy, 6, -120, -30, 1.6, [c[1], c[3]], .7, 4) + frond(sx, sy, 6, -60, 30, 1.6, [c[0], c[3]], .7, 4); }).join("");
        s += T.scatter(172, 12, on, function(sx, sy, i){ return i % 3 === 0 ? orchid(sx, sy - 2, 1.3, n ? ["#B89AC0", "#8A6E9A"] : ["#FFB3D9", "#E0559A"]) : F("M" + f(sx) + " " + f(sy) + " q2.4 -2.4 4.8 0 q-2.4 2.4 -4.8 0z", n ? "#2B5E42" : ["#4FA84A", "#8DBF4A", "#3A8A3E"][i % 3], .9); }).join("");
        return s;
      },
      props: function(o, on){
        var c = lf(o), n = o.night, hc = n ? NHELI : HELI;
        return T.scatter(173, 9, on, function(sx, sy, i, R, x, y){
          var s, k = .9 + R() * .3;
          if (i % 5 === 0) s = mClump(sx, sy, k, c, 80 + i);
          else if (i % 5 === 1) s = bananaPlant(sx, sy, 26 * k, .85 * k, c);
          else if (i % 5 === 2) s = heliconia(sx - 3, sy, 24 * k, k, hc) + heliconia(sx + 4, sy + 1, 19 * k, .85 * k, hc) + T.tuft(sx, sy + 1, n ? "#2F5C3C" : "#4E9443", 1.1);
          else if (i % 5 === 3) s = FO("M" + f(sx - 12) + " " + f(sy) + " q0 -5 4 -5 h16 q4 0 4 5 z", n ? "#6E5A4A" : K.wood, 1.3) + ell(sx + 12, sy - 2.5, 2.6, 2.8, n ? "#8A765E" : K.woodLight, 1.1) + F(T.lumps(sx - 2, sy - 5, 8, 90 + i, 7, .35), n ? "#3E7050" : "#6DB45E") + bromeliad(sx - 4, sy - 5, .9, [c[0], c[1]], n ? "#B0505E" : "#E5484D");
          else s = fernClump(sx, sy, k * 1.1, c);
          return { x: x, y: y, s: s };
        });
      },
      fg: function(o){
        var c = lf(o), s = vine("M52 0 Q60 26 54 52 Q50 64 56 74", [[56, 14, 30], [58, 28, 160], [56, 42, 20], [53, 56, 170], [55, 68, 40]], c, 1.1) + vine("M64 0 Q70 18 66 34", [[67, 12, 160], [68, 24, 30]], c) + monstera(46, -2, 22, 60, c, 1);
        return s + (o.night ? T.firefly(86, 196, .3) + T.firefly(312, 210, 1.1) + T.firefly(150, 236, 2) + T.firefly(272, 180, 2.8) + T.firefly(64, 150, 1.6) + T.firefly(330, 156, .8) : "");
      }
    })
  };

  /* ------------------------------------------------------------------ the yard -------------------------------------- */
  /* the sloth, hanging under the branch at (bx, by) (its middle), asleep; its near arm (the one that waves) is in its own
     group, turning at the shoulder */
  var FUR = ["#B0927A", "#8E735E", "#6E5644"], NFUR = ["#8E7E74", "#74665E", "#5A4E48"];
  function sloth(bx, by, o){
    var fu = o.night ? NFUR : FUR, s = "", face = o.night ? "#CFC2AE" : "#EFE3CC", mask = "#5E4636", claw = "#F2E6CE";
    var limb = function(a, b, col){ return tube("M" + f(bx + a[0]) + " " + f(by + a[1]) + " Q" + f(bx + (a[0] + b[0]) / 2 + 1) + " " + f(by + (a[1] + b[1]) / 2) + " " + f(bx + b[0]) + " " + f(by + b[1]), 3.8, col); };
    var hook = function(x){ return L("M" + f(bx + x - 1.6) + " " + f(by + 1.4) + " q-.4 -3.4 2.2 -3.4 q2 .2 1.8 2.4 M" + f(bx + x + .4) + " " + f(by + 1.6) + " q0 -3.2 2.4 -3 q1.6 .4 1.4 2.2", 2.2) + L("M" + f(bx + x - 1.6) + " " + f(by + 1.4) + " q-.4 -3.4 2.2 -3.4 q2 .2 1.8 2.4 M" + f(bx + x + .4) + " " + f(by + 1.6) + " q0 -3.2 2.4 -3 q1.6 .4 1.4 2.2", .9, claw); };
    /* the far arm and leg, in shade, behind the body */
    s += limb([-2, 7], [-2.6, 1], fu[1]) + hook(-3.6) + limb([11, 7], [16, 1], fu[1]) + hook(15);
    /* the body: a shaggy oval, fur strokes on it */
    var body = "M" + f(bx - 9) + " " + f(by + 9) + " C" + f(bx - 9) + " " + f(by + 3) + " " + f(bx + 6) + " " + f(by + 2.6) + " " + f(bx + 13) + " " + f(by + 6) + " C" + f(bx + 16) + " " + f(by + 8) + " " + f(bx + 15) + " " + f(by + 14) + " " + f(bx + 10) + " " + f(by + 16) + " C" + f(bx + 4) + " " + f(by + 18.4) + " " + f(bx - 6) + " " + f(by + 17) + " " + f(bx - 9) + " " + f(by + 9) + " Z";
    s += FO(body, fu[0], 1.4) + F("M" + f(bx - 6) + " " + f(by + 15) + " C" + f(bx) + " " + f(by + 18) + " " + f(bx + 8) + " " + f(by + 17) + " " + f(bx + 13) + " " + f(by + 12) + " C" + f(bx + 14) + " " + f(by + 15) + " " + f(bx + 9) + " " + f(by + 16.6) + " " + f(bx + 4) + " " + f(by + 17.4) + " C" + f(bx) + " " + f(by + 17.8) + " " + f(bx - 4) + " " + f(by + 17) + " " + f(bx - 6) + " " + f(by + 15) + " Z", fu[1], .8);
    s += L("M" + f(bx - 3) + " " + f(by + 8) + " l1.4 2.4 M" + f(bx + 2) + " " + f(by + 7) + " l1.2 2.6 M" + f(bx + 7) + " " + f(by + 8) + " l1 2.4 M" + f(bx + 4) + " " + f(by + 12) + " l1.2 2.2 M" + f(bx - 1) + " " + f(by + 12.6) + " l1.2 2", .9, fu[2], .8);
    /* the near leg */
    s += limb([8, 8], [10.4, 1], fu[0]) + hook(9.6);
    /* the head, turned to you: a round face, the dark stripes through its eyes, asleep, a little smile */
    var hx = bx - 10.6, hy = by + 12.6;
    s += circ(hx, hy, 6.8, fu[0], 1.4) + ell(hx + .2, hy + .8, 5.4, 4.4, face, 0);
    s += F("M" + f(hx - 5) + " " + f(hy - 1.6) + " q2 -1.4 3.6 0 q.6 2.6 -1.4 4 q-2.4 .2 -2.2 -4 z M" + f(hx + 5.4) + " " + f(hy - 1.6) + " q-2 -1.4 -3.6 0 q-.6 2.6 1.4 4 q2.4 .2 2.2 -4 z", mask);
    s += L("M" + f(hx - 3.8) + " " + f(hy - .4) + " q1 .8 2 0 M" + f(hx + 1.8) + " " + f(hy - .4) + " q1 .8 2 0", .8, "#EFE3CC");
    s += ell(hx + .2, hy + 1.4, 1.5, 1, "#3B2E3A", 0) + L("M" + f(hx - 1.4) + " " + f(hy + 3.2) + " q1.6 1.2 3.2 0", .8);
    s += F(T.lumps(hx + .4, hy - 5.4, 4.6, 5, 6, .5), fu[1]);
    /* the near arm: up to the branch, in its own group for the wave */
    var sh = [bx - 5.4, by + 7.4];
    s += '<g class="tp-swave" style="transform-origin:' + f(sh[0]) + "px " + f(sh[1]) + 'px">' + limb([-5.4, 7.4], [-8.4, 1], fu[0]) + hook(-9.4) + "</g>";
    return s;
  }
  function stick(a, b, w, col){ return tube("M" + q2(a) + " L" + q2(b), w, col); }
  var yard = {
    "sloth-swing": {
      note: "A sleepy sloth hanging from a branch between two forked posts, ferns at their feet", spot: [3.3, 3.4],
      egg: { n: "The sleepy sloth", does: "it slowly, slowly waves", say: "Hiiii. A sloth's teeth have no enamel at all. Lucky me, I'm mostly enamel." }, anim: "tp-pop 3.2s",
      move: { ".tp-swave": "tp-turn 3.2s ease-in-out" },
      draw: function(o){
        var c = lf(o), wd = o.night ? ["#9C8064", "#7A6250"] : [K.wood, K.woodShade], s = ell.apply(null, P(1.75, 1.75, 0).concat([30, 11, "#1B2A3A", 0, .1]));
        var a0 = P(.6, 2.6, 0), a1 = P(.6, 2.6, 2.55), b0 = P(2.85, .35, 0), b1 = P(2.85, .35, 2.55);
        /* the far post, the branch across, the near post */
        s += stick(b0, b1, 2.8, wd[1]) + stick(b1, [b1[0] + 4, b1[1] - 5], 1.8, wd[1]);
        var br = "M" + f(a1[0] - 5) + " " + f(a1[1] - 1) + " Q" + f((a1[0] + b1[0]) / 2) + " " + f(a1[1] + 2.4) + " " + f(b1[0] + 6) + " " + f(b1[1] - 1);
        s += tube(br, 3.4, wd[0]) + L("M" + f(a1[0] + 6) + " " + f(a1[1]) + " l4 .4 M" + f(b1[0] - 12) + " " + f(b1[1] + 1) + " l4 -.2", .8, wd[1]);
        s += palm(b1[0] + 6, b1[1] - 1, 12, -30, 30, 5, [c[0], c[1], c[2], c[3]], .6, 6) + palm(a1[0] - 5, a1[1] - 1, 11, -160, -30, 4.6, [c[0], c[1], c[2], c[3]], .6, 6);
        s += vine("M" + f(a1[0] + 3) + " " + f(a1[1] + .6) + " Q" + f(a1[0] + 5) + " " + f(a1[1] + 10) + " " + f(a1[0] + 2) + " " + f(a1[1] + 16), [[a1[0] + 5, a1[1] + 6, -20], [a1[0] + 4, a1[1] + 12, 200]], c);
        var mid = [(a1[0] + b1[0]) / 2, (a1[1] + b1[1]) / 2 + 1.2];
        s += sloth(mid[0], mid[1], o);
        s += stick(a0, a1, 2.8, wd[0]) + stick(a1, [a1[0] - 4, a1[1] - 5], 1.8, wd[0]);
        s += fernClump(a0[0], a0[1] + 1, .7, c) + fernClump(b0[0] + 2, b0[1] + 1, .6, c);
        return s;
      },
      bits: function(o){
        var a1 = P(.6, 2.6, 2.55), b1 = P(2.85, .35, 2.55), bx = (a1[0] + b1[0]) / 2, by = (a1[1] + b1[1]) / 2 + 1.2, hx = bx - 10.6, hy = by + 12.6;
        /* its eyes open, sleepily, and little lines by the waving hand */
        return circ(hx - 2.8, hy - .2, 1.3, INK) + circ(hx + 2.8, hy - .2, 1.3, INK) + circ(hx - 2.4, hy - .7, .45, "#FFFFFF") + circ(hx + 3.2, hy - .7, .45, "#FFFFFF") +
          L("M" + f(bx - 16) + " " + f(by - 6) + " q-2 3 0 6 M" + f(bx - 19) + " " + f(by - 8) + " q-3 5 0 10", 1, INK, .6);
      }
    },
    "parrot-perch": {
      note: "A wooden T-perch on a stand, a scarlet macaw and a blue-and-gold one side by side on it", spot: [3.35, 3.45],
      egg: { n: "The parrot perch", does: "the macaws flap and squawk", say: "Squawk! A macaw's beak can crack a nut. Please don't try that with your molars." }, anim: "tp-pop 2.4s",
      move: { ".tp-flap": "tp-flutter .36s ease-in-out 6" },
      draw: function(o){ return perch(o, false); },
      bits: function(o){ return perch(o || {}, true); }
    },
    "jungle-waterfall": {
      note: "A little waterfall spilling off a mossy rock into a rock pool, ferns, a monstera and a bromeliad round it", spot: [3.4, 3.4],
      egg: { n: "The waterfall", does: "a rainbow shows in the spray and a fish jumps", say: "A rainbow in the spray! Water is the best drink for your teeth, too." }, anim: "tp-pop 2.8s",
      draw: function(o){ return falls(o, false); },
      bits: function(o){ return falls(o || {}, true); }
    }
  };
  /* the parrot perch, at rest (bits false) or flapping (bits true: their wings up, and squawks) */
  function perch(o, flap){
    var c = lf(o), wd = o.night ? { top: "#B09478", left: "#9C8064", right: "#7A6250" } : { top: K.woodLight, left: K.wood, right: K.woodShade }, s = "";
    var MK = .85, bA = P(.6, 3.0, 2.4), bB = P(3.0, .6, 2.4), L1 = [bA[0] + (bB[0] - bA[0]) * .2, bA[1] + (bB[1] - bA[1]) * .2], L2 = [bA[0] + (bB[0] - bA[0]) * .8, bA[1] + (bB[1] - bA[1]) * .8];
    if (flap){
      /* both macaws' near wings raised, flapping at the shoulder; squawk marks by their beaks */
      var wing = function(x, y, dir, col){
        var q = function(a, b){ return f(x + a * dir * MK) + " " + f(y + b * MK); };
        var d = "M" + q(0, -14) + " C" + q(-6, -20) + " " + q(-13, -26) + " " + q(-20, -26) + " C" + q(-17, -22) + " " + q(-15, -18) + " " + q(-14, -14) + " C" + q(-10, -12) + " " + q(-5, -10) + " " + q(0, -9) + " Z";
        var band = "M" + q(-12, -24) + " C" + q(-15, -25.4) + " " + q(-18, -26) + " " + q(-20, -26) + " C" + q(-17, -22) + " " + q(-15, -18) + " " + q(-14, -14) + " C" + q(-13.4, -17) + " " + q(-12.6, -21) + " " + q(-12, -24) + " Z";
        return '<g class="tp-flap" style="transform-origin:' + f(x) + "px " + f(y - 12 * MK) + 'px">' + FO(d, col.wing[0], 1) + F(band, col.wing[2]) + F("M" + q(-7, -20) + " C" + q(-9, -21.6) + " " + q(-11, -23) + " " + q(-12, -24) + " C" + q(-12.6, -21) + " " + q(-13.4, -17) + " " + q(-14, -14) + " C" + q(-11, -13) + " " + q(-9, -12.4) + " " + q(-7.6, -12) + " Z", col.wing[1]) + "</g>";
      };
      s += wing(L1[0] + 1, L1[1], 1, SCARLET) + wing(L2[0] - 1, L2[1], -1, BLUEGOLD);
      [[L1, 1], [L2, -1]].forEach(function(q){ var hx = q[0][0] + 4 * MK * q[1], hy = q[0][1] - 25 * MK; s += L("M" + f(hx - 4.4) + " " + f(hy) + " l-2 -3.6 M" + f(hx) + " " + f(hy - 1.4) + " v-4 M" + f(hx + 4.4) + " " + f(hy) + " l2 -3.6", 1.3, INK, .8); });
      return s;
    }
    s += ell.apply(null, P(1.8, 1.8, 0).concat([26, 9.6, "#1B2A3A", 0, .1]));
    /* the stand: a round foot, a post, and the T-bar on top */
    s += cyl(1.8, 1.8, 0, .7, .22, .7, wd.left, wd.right, wd.top, { sw: 1.5, si: 1 });
    s += fernClump.apply(null, P(1.05, 2.4, .1).concat([.55, c])) + fernClump.apply(null, P(2.4, 1.0, .1).concat([.5, c]));
    s += cyl(1.8, 1.8, .22, .1, 2.4, .1, wd.left, wd.right, wd.top, { sw: 1.3, si: .8 });
    /* a cup of seeds on the post */
    var cp = P(1.8, 1.8, 1.5);
    s += FO("M" + f(cp[0] + 1) + " " + f(cp[1] - 2) + " h7 l-1 5 q-2.5 1.4 -5 0 z", "#E07A5F", 1.1) + ell(cp[0] + 4.5, cp[1] - 2, 3.5, 1.2, "#C9A066", .8) + circ(cp[0] + 3.4, cp[1] - 2.6, .7, "#8A5A3A") + circ(cp[0] + 5.6, cp[1] - 2.4, .7, "#F2C94C");
    s += vine("M" + f(cp[0] - 1) + " " + f(cp[1] + 14) + " Q" + f(cp[0] + 3) + " " + f(cp[1] + 6) + " " + f(cp[0] - 1) + " " + f(cp[1] - 2) + " Q" + f(cp[0] - 3) + " " + f(cp[1] - 8) + " " + f(cp[0] + 1) + " " + f(cp[1] - 14), [[cp[0] + 2, cp[1] + 7, -30], [cp[0] - 2, cp[1] - 4, 200], [cp[0] + 1, cp[1] - 11, -20]], c);
    s += tube("M" + q2(bA) + " L" + q2(bB), 2.8, wd.left) + circ(bA[0], bA[1], 1.9, wd.top, 1.1) + circ(bB[0], bB[1], 1.9, wd.top, 1.1);
    /* the two macaws, facing each other */
    s += '<g transform="translate(' + f(L1[0]) + " " + f(L1[1] - 1) + ')">' + macaw(MK, SCARLET) + "</g>";
    s += '<g transform="translate(' + f(L2[0]) + " " + f(L2[1] - 1) + ') scale(-1 1)">' + macaw(MK, BLUEGOLD) + "</g>";
    return s;
  }
  /* the waterfall and rock pool, quiet (bits false) or with its egg (bits true: a rainbow in the spray, a fish jumping) */
  function falls(o, egg){
    var n = o.night, c = lf(o), wa = water(o), g = P(1.9, 2.0, 0), cx = g[0], cy = g[1], s = "";
    if (egg){
      var bands = ["#E5484D", "#F59A3A", "#F5D21E", "#5DBB63", "#3FA7E0", "#9B7BE0"], rb = "";
      bands.forEach(function(col, i){ var r = 17 - i * 1.7; rb += '<path d="M' + f(cx + 3 - r) + " " + f(cy - 6) + " A" + f(r) + " " + f(r * .8) + " 0 0 1 " + f(cx + 3 + r) + " " + f(cy - 6) + '" fill="none" stroke="' + col + '" stroke-width="1.8" opacity=".85"/>'; });
      var fx = cx + 18, fy = cy - 14;
      return rb + rot(fx, fy, -40, FO("M6 0 Q2 -3.6 -3 -2 L-6.4 -4 L-5.6 0 L-6.4 4 L-3 2 Q2 3.6 6 0 Z", "#F59A3A", .9) + circ(3.4, -.6, .6, INK)) + circ(fx - 6, fy + 8, 1.2, "#EAFBFD", .6) + circ(fx - 3, fy + 12, 1.6, "#EAFBFD", .6);
    }
    var rk = n ? ["#7E8A96", "#66727E", "#525C68"] : ["#B4BDB0", "#949F90", "#7A8676"], moss = n ? ["#3E7050", "#2F5C3C"] : ["#6DB45E", "#4E9443"];
    s += ell(cx + 1, cy + 4, 32, 11, "#1B2A3A", 0, .1);
    /* ferns behind the rocks */
    s += frond(cx - 22, cy - 18, 20, -130, -40, 4.4, [c[1], c[3]], .9, 7) + frond(cx + 20, cy - 16, 18, -50, 40, 4.2, [c[1], c[3]], .9, 7);
    /* the rock outcrop: boulders stacked, lit on the left, moss on their tops */
    var rocks = [[cx - 14, cy - 22, 14, 21], [cx + 14, cy - 18, 12, 23], [cx - 4, cy - 34, 10, 25], [cx + 7.6, cy - 35.4, 7.6, 27], [cx - 20, cy - 8, 9, 29], [cx + 20, cy - 6, 9, 31]];
    rocks.forEach(function(b, i){
      var d = T.lumps(b[0], b[1], b[2], b[3], 8, .8);
      s += F(d, i % 2 ? rk[1] : rk[0]) + F(T.lumps(b[0] + b[2] * .25, b[1] + b[2] * .25, b[2] * .66, b[3] + 3, 7, .7), rk[2], .5) + O(d, 1.4);
      s += F(T.lumps(b[0] - b[2] * .1, b[1] - b[2] * .62, b[2] * .62, b[3] + 5, 7, .4), moss[0]) + L("M" + f(b[0] - b[2] * .5) + " " + f(b[1] - b[2] * .5) + " q" + f(b[2] * .4) + " " + f(-b[2] * .2) + " " + f(b[2] * .9) + " 0", .8, moss[1]);
    });
    /* the falls: from the notch between the top stones down into the pool, streaked white */
    var wf = "M" + f(cx - .6) + " " + f(cy - 40) + " L" + f(cx + 5.6) + " " + f(cy - 40) + " Q" + f(cx + 7.6) + " " + f(cy - 20) + " " + f(cx + 9.4) + " " + f(cy - 3) + " L" + f(cx - 2.4) + " " + f(cy - 3) + " Q" + f(cx - 1) + " " + f(cy - 20) + " " + f(cx - .6) + " " + f(cy - 40) + " Z";
    s += FO(wf, n ? "#9CC0DC" : "#D6F2F6", 1.2) + F("M" + f(cx + 3.4) + " " + f(cy - 40) + " L" + f(cx + 5.6) + " " + f(cy - 40) + " Q" + f(cx + 7.6) + " " + f(cy - 20) + " " + f(cx + 9.4) + " " + f(cy - 3) + " L" + f(cx + 5.6) + " " + f(cy - 3) + " Q" + f(cx + 4.6) + " " + f(cy - 20) + " " + f(cx + 3.4) + " " + f(cy - 40) + " Z", n ? "#7FA6C8" : "#A9DDE8", .85);
    s += G("tp-water", L("M" + f(cx + 1) + " " + f(cy - 37) + " Q" + f(cx + 1.6) + " " + f(cy - 20) + " " + f(cx + .8) + " " + f(cy - 6) + " M" + f(cx + 4.4) + " " + f(cy - 36) + " Q" + f(cx + 5.4) + " " + f(cy - 20) + " " + f(cx + 6.4) + " " + f(cy - 6), 1.1, "#FFFFFF", .9));
    /* the lip: white water breaking over the edge, inked only along its crest so it runs on into the falls */
    var lip = "M" + f(cx - .8) + " " + f(cy - 40) + " Q" + f(cx + 2.5) + " " + f(cy - 43.2) + " " + f(cx + 5.8) + " " + f(cy - 40);
    s += F(lip + " Q" + f(cx + 4.2) + " " + f(cy - 38.2) + " " + f(cx + 2.5) + " " + f(cy - 38.8) + " Q" + f(cx + .8) + " " + f(cy - 38.2) + " " + f(cx - .8) + " " + f(cy - 40) + " Z", n ? "#C9D6E6" : "#FFFFFF") + L(lip, 1.2);
    /* the pool: a ring of stones round still water, ripples where the falls come down */
    var pool = T.lumps(cx + 3, cy + 3, 20, 41, 10, .42);
    s += FO(T.lumps(cx + 3, cy + 3.6, 24, 43, 11, .44), rk[1], 1.4) + FO(pool, wa[0], 1.2) + F(T.lumps(cx + 5, cy + 4.6, 14, 45, 8, .4), wa[1], .5);
    s += G("tp-foam", L("M" + f(cx - 5) + " " + f(cy - 2) + " q6.4 3.4 13 0 M" + f(cx - 8) + " " + f(cy + 1.6) + " q9.4 4 19 0", 1.1, wa[2], .9));
    [[-18, 4, 3.4], [-10, 9, 3], [6, 11, 3.6], [18, 9, 3], [24, 3, 3.2], [-20, -1, 2.6]].forEach(function(q, i){ s += FO(T.lumps(cx + 3 + q[0], cy + 3 + q[1] * .9, q[2], 50 + i, 6, .7), i % 2 ? rk[0] : rk[1], 1); });
    /* the spray where the falls land */
    var mist = n ? "#C9D6E6" : "#FFFFFF";
    s += sil([[T.lumps(cx + 1, cy - 4, 4.6, 61, 7, .7), mist], [T.lumps(cx + 7, cy - 5, 4.2, 62, 7, .7), mist], [T.lumps(cx + 4, cy - 8, 3.6, 63, 7, .7), mist]], INK, .45);
    /* a monstera on the right, a bromeliad on the ledge, a fern in front */
    s += monstera(cx + 22, cy + 4, 15, -40, c, .9, 1) + L("M" + f(cx + 26) + " " + f(cy + 8) + " q-2 -2 -4 -4", 1.6, c[2]);
    s += bromeliad(cx - 14, cy - 34, .9, [c[0], c[1]], n ? "#B0505E" : "#E5484D");
    s += frond(cx - 20, cy + 8, 13, -150, -30, 3.2, [c[0], c[2]], .8, 6) + frond(cx - 18, cy + 9, 12, -100, 20, 3, [c[1], c[2]], .8, 6);
    if (o.snow) s += ell(cx - 14, cy - 34, 6, 1.6, "#FFFFFF", 0) + ell(cx + 14, cy - 28, 5, 1.4, "#FFFFFF", 0);
    return s;
  }

  /* ------------------------------------------------------------------ the outfits ----------------------------------- */
  var outfits = {
    "leaf-crown": {
      note: "A crown of big monstera and palm leaves on a twist of vine, an orchid tucked in at the side",
      top: (function(){
        var c = LEAF, s = "";
        /* the palm fronds fanning up at the back */
        [[-118, -14, 46], [-90, 8, 50], [-62, 14, 46]].forEach(function(q){ s += palm(100 + (q[0] + 90) * .2, 44, q[2], q[0], q[1], 13, [c[0], c[1], c[2], c[3]], 1.6, 9); });
        /* two big monstera leaves either side, a small one in the middle */
        s += monstera(70, 46, 46, -150, c, 2.6, 0) + monstera(130, 46, 46, -30, c, 2.6, 1) + monstera(100, 42, 30, -90, c, 2.4, 0);
        /* the vine band round his crown, leaves along it, and the orchid */
        var band = "M48 58 C56 44 78 40 100 44 C122 40 144 44 152 58";
        s += '<path d="' + band + '" fill="none" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/><path d="' + band + '" fill="none" stroke="#3A8A3E" stroke-width="5" stroke-linecap="round"/>' +
          '<path d="M52 52 Q60 46 68 46 M86 42 Q96 44 104 43 M124 43 Q136 44 146 52" fill="none" stroke="#6CC45A" stroke-width="2" stroke-linecap="round"/>';
        [[58, 50, -60], [80, 43, -100], [116, 43, -80], [142, 50, -120]].forEach(function(q, i){ s += rot(q[0], q[1], q[2], p("M0 0 Q6 -4.6 13 0 Q6 4.6 0 0 Z", i % 2 ? "#4FA84A" : "#6CC45A", O2.replace("2.2", "1.6"))); });
        s += '<g transform="translate(134 48)">' + [0, 1, 2, 3, 4].map(function(i){ var a = rad(-90 + i * 72); return '<ellipse cx="' + f(Math.cos(a) * 6) + '" cy="' + f(Math.sin(a) * 6) + '" rx="5" ry="5" fill="#FFB3D9" ' + O2.replace("2.2", "1.6") + "/>"; }).join("") +
          '<circle cx="0" cy="1.4" r="3.6" fill="#E0559A" ' + O2.replace("2.2", "1.4") + '/><circle cx="0" cy="0" r="1.4" fill="#FFE27A"/></g>';
        /* round joins: the leaf slits, the bill and the toes would otherwise throw sharp ink spikes */
        return '<g stroke-linejoin="round">' + s + "</g>";
      })(),
      say: ["A crown of leaves. Rainforest royalty, at your service.", "Monstera leaves come with holes. My enamel doesn't. Let's keep it that way.", "Leaf me alone, I'm studying."]
    },
    "toucan-hat": {
      note: "A toucan perched on his head: black with a white bib, a blue eye and a huge orange-and-yellow bill",
      /* the tail down his back, red under its base: behind him, so it shows only above his crown */
      back: p("M80 26 C70 30 58 36 47 43 C49 46.6 51 48.6 54 50 C62 44 74 38 86 33 Z", "#2B2230", O3 + ' stroke-linejoin="round"') + p("M80 28 C76 30 73 32 70 34 L78 38 C80 36 83 34 86 33 Z", "#E5484D", O2),
      top: (function(){
        var s = "";
        /* the body, the folded wing, the white bib */
        s += p("M74 34 C66 18 72 -4 92 -10 C106 -14 120 -8 124 4 C128 18 120 34 106 40 C94 44 80 42 74 34 Z", "#2B2230") +
          '<path d="M80 6 C78 18 82 30 92 36 C86 26 86 14 92 2 Z" fill="#43384A"/><path d="M84 14 Q88 24 96 30" fill="none" stroke="#5A4E62" stroke-width="2" stroke-linecap="round"/>' +
          p("M108 -4 C120 -2 126 8 122 20 C118 30 108 34 100 34 C110 24 112 10 108 -4 Z", "#FFF6D6", O2) + '<path d="M104 30 Q112 30 118 24" fill="none" stroke="#F5C531" stroke-width="3" stroke-linecap="round"/>';
        /* its feet, holding on */
        s += '<path d="M92 42 q-2 5 -6 6 M96 42 q0 5 -2 7 M108 41 q0 5 2 7 M112 40 q2 4 6 5" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/><path d="M92 42 q-2 5 -6 6 M96 42 q0 5 -2 7 M108 41 q0 5 2 7 M112 40 q2 4 6 5" fill="none" stroke="#7F95C8" stroke-width="2.4" stroke-linecap="round"/>';
        /* the head and the big bill: yellow at the base, orange down its length, a black tip, a line between its halves */
        s += p("M98 -14 C98 -26 110 -32 120 -28 C128 -25 130 -16 128 -8 C124 -2 116 0 110 -2 C102 -4 98 -8 98 -14 Z", "#2B2230");
        s += p("M122 -22 C140 -30 172 -24 188 -8 C178 -4 156 0 126 0 C122 -6 120 -14 122 -22 Z", "#F59A3A") +
          '<path d="M122 -22 C130 -25 138 -26 144 -26 C142 -18 140 -8 140 0 L126 0 C122 -6 120 -14 122 -22 Z" fill="#F5C531"/>' +
          '<path d="M176 -15 C181 -12 185 -10 188 -8 C184 -6 180 -5 175 -4 C177 -8 177 -12 176 -15 Z" fill="#2B2230"/>' +
          '<path d="M122 -22 C140 -30 172 -24 188 -8 C178 -4 156 0 126 0 C122 -6 120 -14 122 -22 Z" fill="none" ' + O3 + "/>" +
          '<path d="M127 -9 C146 -11 166 -10 186 -8" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/><path d="M134 -22 Q152 -25 168 -19" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>';
        /* the eye: blue skin round it, a dark eye with a glint */
        s += '<circle cx="114" cy="-16" r="6.4" fill="#6FB8F0" ' + O2 + '/><circle cx="114" cy="-16" r="3.2" fill="#2B2230"/><circle cx="112.8" cy="-17.2" r="1.2" fill="#FFFFFF"/>' +
          '<path d="M100 -24 Q106 -30 114 -30" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".35"/>';
        /* round joins: the leaf slits, the bill and the toes would otherwise throw sharp ink spikes */
        return '<g stroke-linejoin="round">' + s + "</g>";
      })(),
      say: ["A toucan on my head. That bill is mostly air inside. Mine is all business.", "Toucans toss fruit up and catch it. I just rinse.", "Two can study better than one."]
    },
    "frog-hood": {
      note: "A bright green red-eyed tree frog hood: big red eyes on top, blue sides with yellow stripes, orange toes, his face showing",
      top: (function(){
        var g = ["#62C84A", "#4AAE3C", "#3A9230"], s = "";
        /* the frog's eyes: green lids rising off the top, each a big glossy red eye */
        [[70, 20, -1], [130, 20, 1]].forEach(function(q){
          s += p("M" + (q[0] - 20) + " 34 C" + (q[0] - 22) + " 12 " + (q[0] - 10) + " 0 " + q[0] + " 0 C" + (q[0] + 10) + " 0 " + (q[0] + 22) + " 12 " + (q[0] + 20) + " 34 Z", g[0]);
          s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="13.4" fill="#E53935" ' + O3 + '/><circle cx="' + q[0] + '" cy="' + q[1] + '" r="9.4" fill="none" stroke="#FF7A5C" stroke-width="2.2" opacity=".8"/>' +
            '<ellipse cx="' + (q[0] + q[2] * 1.2) + '" cy="' + (q[1] + 1) + '" rx="4.4" ry="6.6" fill="#2B2230"/><circle cx="' + (q[0] - 4) + '" cy="' + (q[1] - 5) + '" r="2.8" fill="#FFFFFF"/><circle cx="' + (q[0] + 4.6) + '" cy="' + (q[1] + 5) + '" r="1.2" fill="#FFFFFF" opacity=".8"/>';
        });
        /* the hood, round his face, its rim pale like a frog's throat */
        s += '<path d="M46 118 C36 96 34 60 46 38 C58 20 78 14 100 14 C122 14 142 20 154 38 C166 60 164 96 154 118 C140 134 120 138 100 138 C80 138 60 134 46 118 Z M56 90 C56 70 74 60 100 60 C126 60 144 70 144 90 C144 108 126 118 100 118 C74 118 56 108 56 90 Z" fill="' + g[0] + '" fill-rule="evenodd" ' + O4 + "/>";
        s += '<path d="M128 22 C144 28 154 40 158 58 C162 80 160 100 152 118 C146 124 140 128 134 130 C146 112 150 92 146 78 C142 66 132 60 122 58 C132 46 134 32 128 22 Z" fill="' + g[1] + '" opacity=".75"/>';
        /* the blue sides with their pale stripes */
        s += '<path d="M42 62 C38 80 40 100 46 116 C50 122 54 126 58 128 C54 116 52 102 52 90 C52 80 54 72 58 66 Z" fill="#2F7FD0"/><path d="M158 62 C162 80 160 100 154 116 C150 122 146 126 142 128 C146 116 148 102 148 90 C148 80 146 72 142 66 Z" fill="#2F7FD0"/>' +
          '<path d="M45 76 l8 3 M44 90 l8 2 M46 104 l8 1 M155 76 l-8 3 M156 90 l-8 2 M154 104 l-8 1" stroke="#F5E27A" stroke-width="2.8" stroke-linecap="round"/>';
        s += '<path d="M56 90 C56 70 74 60 100 60 C126 60 144 70 144 90 C144 108 126 118 100 118 C74 118 56 108 56 90 Z" fill="none" stroke="#F2F0B8" stroke-width="5"/>' +
          '<path d="M56 90 C56 70 74 60 100 60 C126 60 144 70 144 90 C144 108 126 118 100 118 C74 118 56 108 56 90 Z" fill="none" ' + O3 + "/>";
        /* nostrils, and a shine on the hood */
        s += '<circle cx="93" cy="34" r="1.8" fill="' + g[2] + '"/><circle cx="107" cy="34" r="1.8" fill="' + g[2] + '"/><path d="M58 52 Q66 40 80 36" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".5"/>';
        /* the front feet over his shoulders, long orange toes with round pads */
        [[48, 122, -1], [152, 122, 1]].forEach(function(q){
          var x = q[0], y = q[1], d = q[2];
          s += p("M" + (x - 8 * d) + " " + (y - 8) + " C" + (x - 2 * d) + " " + (y - 10) + " " + (x + 6 * d) + " " + (y - 6) + " " + (x + 6 * d) + " " + y + " C" + (x + 2 * d) + " " + (y + 4) + " " + (x - 6 * d) + " " + (y + 2) + " " + (x - 8 * d) + " " + (y - 8) + " Z", g[0], O3);
          [[-6, 14], [2, 16], [9, 11]].forEach(function(t){ var ex = x + t[0] * d, ey = y + t[1];
            s += '<path d="M' + x + " " + y + " L" + ex + " " + ey + '" stroke="' + INK + '" stroke-width="6.4" stroke-linecap="round"/><path d="M' + x + " " + y + " L" + ex + " " + ey + '" stroke="#F7922E" stroke-width="3" stroke-linecap="round"/><circle cx="' + ex + '" cy="' + ey + '" r="3.6" fill="#FFB24D" ' + O2.replace("2.2", "1.8") + "/>"; });
        });
        /* round joins: the leaf slits, the bill and the toes would otherwise throw sharp ink spikes */
        return '<g stroke-linejoin="round">' + s + "</g>";
      })(),
      say: ["Red eyes, orange toes, one happy tooth. Ribbit.", "Most frogs have tiny teeth on top and none on the bottom. Easy to floss.", "Sticky toes help tree frogs climb. Floss helps you."]
    }
  };

  return { k: "rainforest", homes: homes, scenes: scenes, yard: yard, outfits: outfits };
}
