/* The town on the boards hub: a house for each unit, a window for each section of its notes. window.SH_TOWN draws it on a
   small canvas the page shows at twice its size (hubs/boards/pages.js; the look is Crown Harbor's, the hub's game).
   A window is 0 dark (not started), 1 a candle (started) or 2 lit (the section is down). Nothing here knows about questions.

   SH_TOWN.plan(units, width)  where every house stands: { w, h, houses: [{ id, x, y, w, h, wins }], blocks, light }
   SH_TOWN.scene(canvas, plan, state, o)  the whole waterfront; returns { stop, set }
   SH_TOWN.house(canvas, unit, wins)      one house on its own, for a unit's page
   A unit is { id, n: its sections, g: its district's place, 0 to 3 }. */
(function(){
  "use strict";
  var INK = "#24132f", LIT = "#ffe794", LOW = "#ffb84d", GLOW = "255,190,90";
  /* walls: [face, its shaded side, its light edge]; roofs: a color for each district, the same order as the groups */
  var WALL = { cream: ["#ecd2a8", "#c79f7d", "#fff0cf"], brick: ["#b9524a", "#8c3645", "#d9775f"], ochre: ["#dd9a45", "#b06d3a", "#f5c06d"], sage: ["#7fa07a", "#587a68", "#a9c491"],
    slate: ["#6f82ab", "#4d5b88", "#98aecb"], rose: ["#d98a86", "#ad6076", "#f3b3a2"], plum: ["#8a5a86", "#653f6d", "#b27fa3"], white: ["#e6e2e6", "#b3adc4", "#ffffff"], teal: ["#4d9490", "#336d75", "#7fbcae"] };
  var ROOF = [["#3f66b8", "#2a4588", "#6f97dd"], ["#d2662f", "#963f30", "#f39a55"], ["#2f8079", "#1f5862", "#5fb3a0"], ["#b03a72", "#7a2658", "#dc6f98"]];
  var DOOR = ["#7a2f3e", "#2f5d62", "#3f4a86", "#6d4a2c"];
  /* each house's own: its wall, the shape of its top, and what stands on it */
  var LOOK = {
    anat: ["cream", "gable", "vane"], physio: ["brick", "step", ""], micro: ["sage", "gable", "dome"], gpath: ["plum", "flat", "pots"],
    opath: ["rose", "step", ""], rad: ["slate", "flat", "mast"], medcx: ["white", "gable", "cross"],
    perio: ["ochre", "gable", ""], endo: ["slate", "step", "vane"], oper: ["cream", "flat", "pots"], pros: ["brick", "gable", "flag"], ortho: ["white", "step", ""], peds: ["rose", "gable", "kite"], oms: ["teal", "flat", "pots"], anes: ["cream", "gable", ""], pharm: ["plum", "step", "flag"],
    infect: ["white", "flat", "tank"], prof: ["ochre", "step", "clock"], pubh: ["brick", "gable", "flag"]
  };
  var W = 25, FLOOR = 10, GROUND = 12, COLS = 3;
  function rnd(n){ var x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }
  function seed(id){ var n = 7; for (var i = 0; i < id.length; i++) n = n * 31 + id.charCodeAt(i) & 0xffff; return n; }
  function box(c, x, y, w, h, f){ c.fillStyle = f; c.fillRect(x, y, w, h); }

  /* where a house's windows are, from its top left: full floors of three from the bottom up, and one or two left over in the roof.
     In the notes' order, top to bottom */
  function shape(n){
    var over = n % COLS, floors = (n - over) / COLS, roof = over === 2 ? 15 : 14, h = roof + floors * FLOOR + GROUND, wins = [], i, k;
    if (over === 1) wins.push([10, roof - 8]);
    if (over === 2) { wins.push([6, roof - 8]); wins.push([14, roof - 8]); }
    for (k = 0; k < floors; k++) for (i = 0; i < COLS; i++) wins.push([3 + i * 7, roof + 2 + k * FLOOR]);
    return { w: W, h: h, roof: roof, floors: floors, wins: wins };
  }
  function paneAt(c, x, y, s){
    box(c, x - 1, y - 1, 7, 8, INK);
    if (s === 2) { box(c, x, y, 5, 6, LIT); box(c, x, y + 4, 5, 2, LOW); box(c, x + 1, y, 1, 2, "#fffbe0"); box(c, x + 2, y, 1, 6, "#b8693a"); box(c, x, y + 2, 5, 1, "#b8693a"); }
    else if (s === 1) { box(c, x, y, 5, 6, "#4a3357"); box(c, x + 1, y + 2, 3, 4, "#8a4d49"); box(c, x + 2, y + 2, 1, 3, "#ffd166"); box(c, x + 2, y + 1, 1, 1, "#ff9d3f"); }
    else { box(c, x, y, 5, 6, "#2f2a55"); box(c, x, y, 2, 2, "#4a4a80"); box(c, x + 2, y, 1, 6, "#211b40"); box(c, x, y + 2, 5, 1, "#211b40"); }
  }
  function drawHouse(c, id, g, n, x, y, wins){
    var S = shape(n), L = LOOK[id] || ["cream", "gable", ""], w = WALL[L[0]], r = ROOF[g % 4], sd = seed(id), top = y + S.roof, bot = y + S.h, i, k, j;
    var cx = x + 12;
    /* what stands on the roof goes behind it */
    var on = L[2];
    if (L[1] !== "flat" && on !== "vane" && on !== "flag" && on !== "dome") { box(c, x + 17, y + 1, 5, 9, INK); box(c, x + 18, y + 2, 3, 8, "#a5524c"); box(c, x + 20, y + 2, 1, 8, "#7a3345"); box(c, x + 17, y, 5, 2, INK); box(c, x + 18, y, 3, 1, "#d98b74"); }
    if (on === "vane" || on === "flag" || on === "cross") { box(c, cx, y - 9, 1, 10, INK); if (on === "vane") { box(c, cx - 3, y - 7, 7, 1, "#d9a441"); box(c, cx + 3, y - 8, 1, 3, "#d9a441"); box(c, cx - 1, y - 10, 3, 2, "#d9a441"); } if (on === "flag") { box(c, cx + 1, y - 9, 7, 4, INK); box(c, cx + 1, y - 8, 6, 2, r[2]); } if (on === "cross") { box(c, cx - 3, y - 10, 7, 7, INK); box(c, cx - 2, y - 9, 5, 5, "#fff"); box(c, cx, y - 9, 1, 5, "#c43b4d"); box(c, cx - 2, y - 7, 5, 1, "#c43b4d"); } }
    if (on === "dome") { box(c, cx - 5, y - 1, 11, 4, INK); box(c, cx - 3, y - 4, 7, 4, INK); box(c, cx - 4, y, 9, 2, "#8fd3c4"); box(c, cx - 2, y - 3, 5, 3, "#8fd3c4"); box(c, cx - 2, y - 3, 2, 2, "#d9fff0"); }
    if (on === "kite") { box(c, x + 3, y - 10, 5, 5, INK); box(c, x + 4, y - 9, 3, 3, "#ffc861"); box(c, x + 6, y - 5, 1, 2, INK); box(c, x + 7, y - 3, 1, 2, INK); box(c, x + 8, y - 1, 1, 4, INK); }
    /* the body */
    box(c, x, top, W, bot - top, INK); box(c, x + 1, top, W - 2, bot - top - 1, w[0]); box(c, x + W - 4, top, 3, bot - top - 1, w[1]); box(c, x + 1, top, 1, bot - top - 1, w[2]);
    for (i = 0; i < 26; i++) { var px = x + 2 + Math.floor(rnd(sd + i) * (W - 7)), py = top + 1 + Math.floor(rnd(sd + i + 50) * (bot - top - 4)); box(c, px, py, 2, 1, i % 3 ? w[1] : w[2]); }
    /* the top: a gable, a stepped gable or a mansard */
    if (L[1] === "gable") for (k = 0; k < S.roof; k++) { var hw = Math.min(12, 2 + Math.round(k * .85)); box(c, cx - hw, y + k, hw * 2 + 1, 1, INK); if (hw > 1 && k) { box(c, cx - hw + 1, y + k, hw * 2 - 1, 1, r[k % 3 === 2 ? 1 : 0]); if (k % 3 === 1) for (j = cx - hw + 2; j < cx + hw - 1; j += 4) box(c, j, y + k, 2, 1, r[2]); box(c, cx + hw - 2, y + k, 1, 1, r[1]); } }
    else if (L[1] === "step") { [[4, 0], [7, 4], [10, 8], [12, 12]].forEach(function(q){ box(c, cx - q[0], y + q[1], q[0] * 2 + 1, S.roof - q[1], INK); }); [[3, 1], [6, 5], [9, 9], [11, 13]].forEach(function(q){ box(c, cx - q[0], y + q[1], q[0] * 2 + 1, S.roof - q[1], w[0]); box(c, cx + q[0] - 1, y + q[1], 2, S.roof - q[1], w[1]); }); [[4, 0], [7, 4], [10, 8], [12, 12]].forEach(function(q, m){ box(c, cx - q[0], y + q[1], m ? 4 : 9, 2, r[0]); if (m) box(c, cx + q[0] - 3, y + q[1], 4, 2, r[1]); box(c, cx - q[0], y + q[1] - 1, m ? 4 : 9, 1, INK); if (m) box(c, cx + q[0] - 3, y + q[1] - 1, 4, 1, INK); }); }
    else { box(c, x + 1, y + 2, W - 2, S.roof - 2, INK); box(c, x + 2, y + 3, W - 4, S.roof - 4, r[0]); for (k = 5; k < S.roof - 2; k += 3) { box(c, x + 2, y + k, W - 4, 1, r[1]); for (j = x + 3 + k % 2 * 2; j < x + W - 4; j += 4) box(c, j, y + k - 1, 2, 1, r[2]); } box(c, x + W - 4, y + 3, 2, S.roof - 4, r[1]); box(c, x, y + 1, W, 2, INK); box(c, x + 1, y + 1, W - 2, 1, r[2]); }
    if (on === "pots") { box(c, x + 3, y - 3, 4, 4, INK); box(c, x + 4, y - 2, 2, 3, "#c96f4a"); box(c, x + 16, y - 5, 5, 6, INK); box(c, x + 17, y - 4, 3, 5, "#a5524c"); }
    if (on === "mast") { box(c, x + 6, y - 12, 1, 14, INK); box(c, x + 3, y - 10, 7, 1, INK); box(c, x + 4, y - 7, 5, 1, INK); box(c, x + 6, y - 13, 1, 1, "#ff6b5e"); box(c, x + 15, y - 5, 6, 6, INK); box(c, x + 16, y - 4, 4, 4, "#d8dcee"); box(c, x + 18, y - 3, 2, 2, "#8f95bd"); }
    if (on === "tank") { box(c, x + 5, y - 9, 11, 9, INK); box(c, x + 6, y - 8, 9, 6, "#b98352"); box(c, x + 12, y - 8, 3, 6, "#8a5a43"); box(c, x + 7, y - 10, 7, 2, INK); box(c, x + 6, y - 6, 9, 1, "#8a5a43"); }
    if (on === "clock") { box(c, cx - 3, y + 1, 7, 7, INK); box(c, cx - 2, y + 2, 5, 5, "#fff3cf"); box(c, cx, y + 3, 1, 2, INK); box(c, cx, y + 4, 2, 1, INK); }
    /* a cornice between the roof and the floors, then the ground floor: a door, a shop window under its awning */
    box(c, x, top - 1, W, 2, INK); box(c, x + 1, top - 1, W - 2, 1, w[2]);
    var gy = bot - GROUND, left = sd % 2, dx = left ? x + 3 : x + 15, sx = left ? x + 11 : x + 3;
    box(c, x + 1, gy, W - 2, 1, w[1]);
    box(c, dx - 1, gy + 2, 7, 10, INK); box(c, dx, gy + 3, 5, 8, DOOR[sd % 4]); box(c, dx + 1, gy + 4, 3, 2, "#ffcf7a"); box(c, dx + 3, gy + 8, 1, 1, "#ffe794");
    box(c, sx - 1, gy + 3, 12, 7, INK); box(c, sx, gy + 5, 10, 4, "#3a2f5e"); box(c, sx + 1, gy + 6, 2, 2, "#5f5a92"); box(c, sx + 6, gy + 6, 3, 3, "#4b4479");
    for (i = 0; i < 5; i++) box(c, sx + i * 2, gy + 3, 2, 2, i % 2 ? "#fff0d6" : r[0]);
    S.wins.forEach(function(q, m){ paneAt(c, x + q[0] + 1, y + q[1], wins[m] || 0); });
    /* a flower box under every other window of the first floor */
    if (S.floors > 1 && sd % 3) S.wins.slice(-3).forEach(function(q, m){ if ((m + sd) % 2) { box(c, x + q[0], y + q[1] + 7, 7, 1, "#5d3a2e"); box(c, x + q[0] + 1, y + q[1] + 6, 5, 1, "#5f9a55"); box(c, x + q[0] + 2, y + q[1] + 6, 1, 1, "#ff8fa3"); box(c, x + q[0] + 4, y + q[1] + 6, 1, 1, "#ffd166"); } });
    return S;
  }
  function halo(c, x, y, r, a){ for (var k = r; k > 0; k -= 2) { c.fillStyle = "rgba(" + GLOW + "," + a + ")"; c.fillRect(x - k, y - Math.round(k * .7), k * 2 + 1, Math.round(k * 1.4) + 1); c.fillRect(x - Math.round(k * .7), y - k, Math.round(k * 1.4) + 1, k * 2 + 1); } }

  var SKY = 54, QUAY = 8, SEA = 34, LEAD = 12, STREET = 10, POINT = 62, TALL = shape(14).h;
  function plan(units, want){
    var x = LEAD, last = null, houses = [], blocks = [], floor = SKY + TALL, need = LEAD + units.length * (W - 1) + 3 * STREET + POINT, w = Math.max(need, Math.floor(want || 0)), pad = Math.floor((w - need) / 4);
    x += Math.min(14, pad);
    units.forEach(function(u){
      if (last !== null && u.g !== last) { blocks[blocks.length - 1].x2 = x; x += STREET + pad; }
      if (u.g !== last) blocks.push({ g: u.g, x: x });
      var S = shape(u.n); houses.push({ id: u.id, g: u.g, n: u.n, x: x, y: floor - S.h, w: W, h: S.h, wins: S.wins }); x += W - 1; last = u.g;
    });
    if (blocks.length) blocks[blocks.length - 1].x2 = x + 1;
    return { w: w, h: floor + QUAY + SEA, floor: floor, houses: houses, blocks: blocks, light: { x: w - 36, y: floor - 78 } };
  }
  var DUSK = { sky: ["#2b2458", "#3f2f6d", "#5f3f80", "#8b4f86", "#bd6480", "#e58a72", "#f7b678"], hill: "#4a3270", hill2: "#372659", sea: ["#3a2f6b", "#2c2559"], glint: ["#e58a72", "#8b5f95"], star: .5, moon: false },
    NIGHT = { sky: ["#0d0a26", "#120e31", "#19133f", "#21194c", "#2b205a", "#352766"], hill: "#231a49", hill2: "#1a1339", sea: ["#17123a", "#110d2c"], glint: ["#3e3a7d", "#2b2660"], star: 1, moon: true };
  function backdrop(c, P, pal){
    var w = P.w, hz = P.floor - 6, n = pal.sky.length, i, x, y;
    pal.sky.forEach(function(f, k){ var a = Math.round(hz * k / n), b = Math.round(hz * (k + 1) / n); box(c, 0, a, w, b - a + 1, f); if (k) { c.fillStyle = f; for (y = 0; y < 3; y++) for (x = (y % 2) * 2; x < w; x += y === 0 ? 2 : 4) c.fillRect(x + (y === 0 ? 0 : 1), a - 1 - y, 1, 1); } });
    for (i = 0; i < w / 7; i++) { c.globalAlpha = pal.star * (.35 + rnd(i + 3) * .65); box(c, Math.floor(rnd(i) * w), Math.floor(rnd(i + 400) * hz * .55), 1, 1, i % 5 ? "#fff3d4" : "#bcd0ff"); } c.globalAlpha = 1;
    if (pal.moon) { x = Math.round(w * .6); y = 20; for (i = -8; i <= 8; i++) { var hw = Math.round(Math.sqrt(72 - i * i)); if (hw > 0) box(c, x - hw, y + i, hw * 2, 1, "#fff0c4"); } box(c, x - 4, y - 3, 3, 3, "#e8cfa4"); box(c, x + 2, y + 2, 4, 2, "#e8cfa4"); box(c, x, y - 6, 2, 1, "#e8cfa4"); }
    /* clouds, flat and long; then two lines of hills behind the roofs */
    for (i = 0; i < w / 90; i++) { x = Math.floor(rnd(i + 70) * w); y = 14 + Math.floor(rnd(i + 90) * 34); c.globalAlpha = pal.moon ? .16 : .3; box(c, x, y, 34, 2, "#fbd0b0"); box(c, x + 6, y - 2, 18, 2, "#fbd0b0"); box(c, x - 8, y + 2, 30, 1, "#fbd0b0"); } c.globalAlpha = 1;
    for (x = 0; x < w; x++) { var h1 = 30 + Math.round(Math.sin(x * .021) * 9 + Math.sin(x * .057 + 2) * 5), h2 = 17 + Math.round(Math.sin(x * .034 + 1) * 6 + Math.sin(x * .09) * 2); box(c, x, P.floor - h1, 1, h1, pal.hill); box(c, x, P.floor - h2, 1, h2, pal.hill2); }
  }
  function tree(c, x, y, h){ box(c, x + 3, y - 5, 2, 5, "#5d3a2e"); box(c, x, y - h + 3, 8, h - 7, INK); box(c, x + 1, y - h + 1, 6, h - 4, INK); box(c, x + 1, y - h + 3, 6, h - 8, "#2f6b5a"); box(c, x + 2, y - h + 2, 3, h - 9, "#4f9468"); box(c, x + 2, y - h + 4, 1, 2, "#7fbf7a"); }
  function lamp(c, x, y){ box(c, x, y - 15, 1, 15, INK); box(c, x - 1, y - 1, 3, 1, INK); box(c, x - 2, y - 20, 5, 6, INK); box(c, x - 1, y - 19, 3, 4, LIT); halo(c, x, y - 17, 9, .07); }
  function lighthouse(c, P, on){
    var x = P.light.x, y = P.light.y, b = P.floor + 3, i, k;
    for (i = 0; i < 6; i++) { var rw = 38 - i * 5, rx = x - 15 + i * 2 + i % 2; box(c, rx, b - 3 - i * 3, rw, 4, INK); box(c, rx + 1, b - 2 - i * 3, rw - 2, 3, i % 2 ? "#7a6a86" : "#685a78"); box(c, rx + 2, b - 2 - i * 3, rw >> 1, 1, "#a294a8"); }
    for (k = 0; k < 52; k++) { var hw = 5 + Math.floor(k / 17), yy = y + 14 + k, red = Math.floor(k / 9) % 2; box(c, x - hw, yy, hw * 2 + 1, 1, INK); box(c, x - hw + 1, yy, hw * 2 - 1, 1, red ? "#d9433f" : "#fff0dc"); box(c, x + hw - 3, yy, 3, 1, red ? "#9c2b40" : "#c9b2b4"); }
    box(c, x - 1, y + 30, 3, 5, INK); box(c, x, y + 31, 1, 3, on ? LIT : "#4a4a80"); box(c, x - 2, y + 57, 5, 9, INK); box(c, x - 1, y + 58, 3, 8, "#6d4a2c");
    box(c, x - 7, y + 12, 15, 3, INK); box(c, x - 6, y + 12, 13, 1, "#d9a441"); for (i = -6; i < 8; i += 3) box(c, x + i, y + 9, 1, 3, INK);
    box(c, x - 4, y + 3, 9, 9, INK); box(c, x - 3, y + 4, 7, 7, on ? LIT : "#3a3563"); if (on) box(c, x - 1, y + 5, 3, 5, "#fffbe0"); else box(c, x - 2, y + 5, 2, 2, "#5f5a92"); box(c, x, y + 4, 1, 7, on ? "#e0913f" : INK);
    box(c, x - 5, y + 1, 11, 2, INK); box(c, x - 3, y - 1, 7, 2, INK); box(c, x - 4, y + 1, 9, 1, "#d9433f"); box(c, x - 2, y - 1, 5, 1, "#f0756a"); box(c, x, y - 4, 1, 3, INK);
    if (on) halo(c, x, y + 7, 17, .07);
  }
  function quay(c, P){
    var y = P.floor, w = P.w, x;
    box(c, 0, y, w, QUAY, INK); box(c, 0, y, w, 2, "#b79a86"); box(c, 0, y + 2, w, QUAY - 3, "#6f5a70");
    for (x = 0; x < w; x += 9) { box(c, x, y, 1, 2, "#8f7675"); box(c, x + (x % 2 ? 4 : 0), y + 3, 1, 2, "#4c3b58"); box(c, x + 4, y + 5, 1, 2, "#4c3b58"); box(c, x + 1, y + 3, 5, 1, "#8a7384"); }
  }
  /* the harbor under the quay: the lit windows' long reflections, then bands of small waves that move */
  function sea(c, P, pal, wins, t, lightOn){
    var y0 = P.floor + QUAY, w = P.w, i, y, x;
    box(c, 0, y0, w, SEA, pal.sea[0]); box(c, 0, y0 + 14, w, SEA - 14, pal.sea[1]);
    P.houses.forEach(function(h){ var lit = (wins[h.id] || []).filter(function(s){ return s === 2; }).length, some = (wins[h.id] || []).some(Boolean); if (!some) return;
      var len = Math.min(26, 4 + lit * 3), wide = Math.min(17, 3 + lit * 2); for (y = 0; y < len; y += 2) { var sw = Math.round(Math.sin(t * 2.1 + y * .7 + h.x) * 1.6), ww = Math.max(2, Math.round(wide * (1 - y / len * .6) - (y % 4 ? 3 : 0))); c.globalAlpha = .5 * (1 - y / (len + 6)); box(c, h.x + 12 - (ww >> 1) + sw, y0 + 1 + y, ww, 1, LOW); } });
    if (lightOn) for (y = 0; y < 28; y += 2) { c.globalAlpha = .55 * (1 - y / 32); box(c, P.light.x - 3 + Math.round(Math.sin(t * 2 + y) * 2), y0 + 1 + y, 8 - (y % 4), 1, LIT); }
    c.globalAlpha = 1;
    for (i = 0; i < w / 5; i++) { y = Math.floor(rnd(i + 900) * (SEA - 3)) + 2; x = Math.floor(rnd(i + 200) * (w + 30) + t * (2 + y * .12)) % (w + 30) - 15; if (Math.sin(t * 1.4 + i) > -.2) box(c, x, y0 + y, 3 + (i % 4) * 2, 1, pal.glint[i % 2]); }
  }
  /* the tug that brings you to town, with a tooth at the rail */
  function boat(c, x, y){
    box(c, x + 9, y - 21, 7, 9, INK); box(c, x + 10, y - 20, 5, 8, "#d9433f"); box(c, x + 10, y - 18, 5, 2, "#fff0dc"); box(c, x + 14, y - 20, 1, 8, "#9c2b40");
    box(c, x + 4, y - 14, 19, 11, INK); box(c, x + 5, y - 13, 17, 9, "#f3e9ee"); box(c, x + 19, y - 13, 3, 9, "#c2b4cc"); box(c, x + 3, y - 15, 21, 2, INK); box(c, x + 4, y - 15, 19, 1, "#d9433f");
    [7, 12, 17].forEach(function(k){ box(c, x + k - 1, y - 11, 5, 5, INK); box(c, x + k, y - 10, 3, 3, LIT); });
    box(c, x, y - 4, 44, 2, INK); box(c, x + 1, y - 4, 42, 1, "#b98352");
    for (var k = 0; k < 7; k++) { box(c, x + Math.floor(k / 2), y - 2 + k, 43 - k - Math.floor(k / 2), 1, INK); box(c, x + 1 + Math.floor(k / 2), y - 2 + k, 41 - k - Math.floor(k / 2), 1, k < 3 ? "#1f6f63" : "#a33344"); }
    box(c, x + 2, y - 2, 36, 1, "#3f9a83");
    [10, 18, 26].forEach(function(q){ box(c, x + q, y, 2, 1, LIT); });
    box(c, x + 28, y - 12, 9, 8, INK); box(c, x + 29, y - 11, 3, 6, "#fff"); box(c, x + 33, y - 11, 3, 6, "#fff"); box(c, x + 29, y - 10, 7, 4, "#fff"); box(c, x + 35, y - 10, 1, 5, "#d3cbe0"); box(c, x + 30, y - 9, 1, 2, INK); box(c, x + 34, y - 9, 1, 2, INK); box(c, x + 28, y - 6, 9, 2, "#3f9a83");
    box(c, x + 40, y - 9, 1, 6, INK); box(c, x + 23, y - 8, 5, 1, "#f3e9ee");
  }
  function pal(o){ return o && o.night ? NIGHT : DUSK; }
  function scene(cv, P, state, o){
    o = o || {}; cv.width = P.w; cv.height = P.h;
    var c = cv.getContext("2d"), still = document.createElement("canvas"), p = pal(o), wins = {}, timer = 0, t0 = Date.now(), seen = true;
    still.width = P.w; still.height = P.floor + QUAY;
    Object.keys(state.wins).forEach(function(k){ wins[k] = state.wins[k].slice(); });
    function paint(){
      var s = still.getContext("2d"); backdrop(s, P, p);
      var ends = P.blocks.map(function(b, i){ return [b.x2, i + 1 < P.blocks.length ? P.blocks[i + 1].x : 0]; });
      ends.forEach(function(e){ if (!e[1]) return; if (e[1] - e[0] > 22) { tree(s, e[0] + 1, P.floor, 22); tree(s, e[1] - 10, P.floor, 17); } });
      if (P.houses.length && P.houses[0].x > 14) tree(s, P.houses[0].x - 11, P.floor, 19);
      P.houses.forEach(function(h){ drawHouse(s, h.id, h.g, h.n, h.x, h.y, wins[h.id] || []); });
      P.houses.forEach(function(h){ (wins[h.id] || []).forEach(function(v, i){ var q = h.wins[i]; if (q && v === 2) halo(s, h.x + q[0] + 3, h.y + q[1] + 3, 7, .055); }); });
      quay(s, P); lighthouse(s, P, state.light);
      ends.forEach(function(e){ lamp(s, e[1] ? Math.round((e[0] + e[1]) / 2) : e[0] + 8, P.floor + 1); });
      P.blocks.forEach(function(b){ for (var x = b.x + 6; x < b.x2; x += 48) { box(s, x, P.floor - 1, 4, 4, INK); box(s, x + 1, P.floor - 1, 2, 2, "#8a7384"); } });
    }
    function frame(){
      var t = o.still ? 1.2 : (Date.now() - t0) / 1000;
      c.drawImage(still, 0, 0); sea(c, P, p, wins, t, state.light);
      var bx = o.boat === undefined ? P.w - 53 : o.boat; if (bx !== null) boat(c, bx, P.floor + QUAY + 13 + (o.still ? 0 : Math.round(Math.sin(t * 1.3) * 1.2)));
      if (state.light && !o.still) { var a = t * .5 % 6.283, lx = P.light.x, ly = P.light.y + 7, k = Math.cos(a); c.globalAlpha = .1 * Math.abs(k) + .03; c.fillStyle = LIT; for (var d = 6; d < 120; d += 2) { var hh = Math.round(d * .13); c.fillRect(Math.round(lx + (k < 0 ? -d : d) * Math.abs(k)), ly - hh, 2, hh * 2 + 1); } c.globalAlpha = 1; }
    }
    function loop(){ clearTimeout(timer); if (o.still || !cv.isConnected) return; timer = setTimeout(function(){ if (seen && document.visibilityState === "visible") frame(); loop(); }, 140); }
    paint(); frame(); loop();
    var io = "IntersectionObserver" in window ? new IntersectionObserver(function(es){ seen = es[0].isIntersecting; }) : null; if (io) io.observe(cv);
    return {
      stop: function(){ clearTimeout(timer); if (io) io.disconnect(); },
      set: function(id, i, v){ (wins[id] = wins[id] || [])[i] = v; paint(); frame(); },
      dress: function(k){ if (k !== !!o.night) { o.night = k; p = pal(o); paint(); frame(); } }
    };
  }
  /* one house, with a strip of quay under it */
  function house(cv, u, wins){
    var S = shape(u.n); cv.width = W + 4; cv.height = S.h + 15;
    var c = cv.getContext("2d"); c.clearRect(0, 0, cv.width, cv.height);
    drawHouse(c, u.id, u.g, u.n, 2, 13, wins);
    box(c, 0, S.h + 12, W + 4, 3, INK); box(c, 0, S.h + 13, W + 4, 1, "#b79a86");
    return { w: cv.width, h: cv.height };
  }
  window.SH_TOWN = { plan: plan, scene: scene, house: house };
})();
