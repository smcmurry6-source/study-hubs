/* Crown Harbor's card on the hub's Home, moving (Sam, 2026-12-31: "way cooler and animated with things going on in the
   scene and smoothly and seamlessley changing to dofferent arenas and the practice"). One shot that never cuts: the practice
   at night, down with Timmy in the lantern lift, along through three of the game's places (each is dark till he's sent off
   the germ that's in it) by the tunnels between them, then up in another lift to the practice, and down to the next three.
   It starts with the place this player is at. Fetched by pages.js once the card is on the screen, and it draws only while it is.
   With motion off, or paused with its own button, the card is a still picture and nothing here is fetched.
   The pictures are game/card-*.webp, with where everything is in them in card.json (beside this file: the build owns the JSON in game/), photographed from the built game: tools/pocket/bake/card.js. The rock is painted
   here, in the colors of the game's own rides (src/boards/pocket/trip.js).
   shHarborCard.put(card, { at, names, fail }): the card's element (it may be a new one: Home is drawn again now and then, and
   the scene goes on where it was). shHarborCard.stop(). shHarborCard.leave(): Timmy goes off to the ferry when the game is
   opened (pages.js), and answers where he was standing */
window.shHarborCard = (function(){
  "use strict";
  var GROUND = 208, TOP = 24, LOW = 256, WIDE = 900, PITCH = 1010, UP = -330, RUN = 118, HOME = 430, IN = 250, OUT = 690, FPS = 8, INK = "#0a0720";
  var ALL = ["gumwood", "enamel", "canals", "bridgeworks", "papilla", "echo", "redline", "fair"];
  /* rock: dark to light. what's in it, in which colors. air: colors, how fast it falls, how far it's blown, how much of it, and whether it glows */
  var LANDS = {
    gumwood: { rock: ["#230c28", "#3f1438", "#5f2048", "#7c2c50"], what: "tooth", tint: ["#b9a9a4", "#8d7c86", "#4f8a4a"], air: [["#ffd36b", "#9be06a", "#ffb347"], -7, 7, 1.1, 1] },
    enamel: { rock: ["#0b1534", "#15264f", "#23427a", "#3a659f"], what: "crystal", tint: ["#d8f4ff", "#7cc4ee", "#4b8fce"], air: [["#ffffff", "#cfe4ff"], 26, 11, 1.8, 0] },
    canals: { rock: ["#0b1a20", "#4b2430", "#653038", "#1b3f42"], what: "brick", tint: ["#8a4440", "#3a1c2a", "#4fae8e"], air: [["#8fe6d8", "#c9fff2"], -6, 5, .6, 1] },
    bridgeworks: { rock: ["#1b0e1c", "#38202a", "#593432", "#7a4a34"], what: "gear", tint: ["#e0a340", "#9a6230", "#ffdf8a"], air: [["#ffcf5a", "#ff8a3c", "#fff2b0"], -44, 16, .7, 1] },
    papilla: { rock: ["#200e32", "#3b1a52", "#5b2a6c", "#84407c"], what: "cap", tint: ["#7d6be0", "#c8b49a", "#ff9ac0"], air: [["#ffb6d9", "#ffe58a", "#b9a4ff"], -9, 10, 1.3, 1] },
    echo: { rock: ["#090e2a", "#141d46", "#243262", "#3a4c86"], what: "rib", tint: ["#c5d0ee", "#8394c4"], air: [["#8fd0ff", "#dfe8ff"], 5, 4, .8, 1] },
    redline: { rock: ["#1f0518", "#420c24", "#6a152e", "#92243a"], what: "cell", tint: ["#ff6a5e", "#b52b3c", "#ffb0a0"], air: [["#ff6a5e", "#ff9a86"], 4, 40, .5, 0] },
    fair: { rock: ["#140a2c", "#24144c", "#3b2478", "#54379a"], what: "stripe", tint: ["#d9b98e", "#5a41a8", "#ffe08a"], air: [["#ff7a8a", "#6fe0c0", "#ffd166", "#a58bff"], 24, 14, 1.1, 0] }
  };
  var GOLD = ["#fff6b4", "#ffd257", "#ffb347", "#ffffff"], PETAL = ["#ffb6d9", "#ff9ac0", "#ffe0ee"];

  var clamp = function(v, a, b){ return Math.max(a, Math.min(b, v)); }, lerp = function(a, b, t){ return a + (b - a) * t; }, rnd = function(n){ var x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  var ease = function(t){ t = clamp(t, 0, 1); return t < .5 ? 4 * t * t * t : 1 - Math.pow(2 - 2 * t, 3) / 2; }, soft = function(t){ t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }, mod = function(v, m){ return ((v % m) + m) % m; }, R = Math.round, TAU = Math.PI * 2;
  var make = function(w, h, draw){ var c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); return c; };

  /* ---------- the rock ---------- */
  var THINGS = {
    tooth: function(b, k, c){ b(c[1], 1, 2, 21, 13); b(c[1], 3, 14, 7, 12); b(c[1], 13, 14, 7, 10); b(c[1], 5, 25, 3, 5); b(c[1], 15, 23, 3, 5); b(c[0], 2, 0, 8, 3); b(c[0], 12, 0, 8, 3); b(c[0], 1, 3, 17, 9); b(c[0], 4, 12, 4, 10); if (k > .5) { b(c[2], 0, -1, 12, 3); b(c[2], 2, 2, 3, 5); b(c[2], 8, 2, 2, 3); } },
    crystal: function(b, k, c){ [[0, 14], [6, 24], [13, 17]].forEach(function(q){ for (var j = 0; j < q[1]; j++) { var w = Math.min(6, 1 + j * .7) | 0, s = q[0] + 3 - (w >> 1) + (k > .5 ? j * .3 : -j * .3) | 0, y = 26 - q[1] + j; b(c[2], s, y, w, 1); b(c[1], s, y, w >> 1, 1); b(c[0], s, y, 1, 1); } }); },
    brick: function(b, k, c){ for (var r = 0; r < 5; r++) for (var i = 0; i < 3; i++) if (rnd(k * 90 + r * 7 + i) > .2) { b(c[1], i * 11 + (r % 2) * 5, r * 6, 10, 5); b(c[0], i * 11 + (r % 2) * 5, r * 6, 9, 3); } if (k > .6) { b(c[2], 4, -1, 14, 2); b(c[2], 8, 0, 2, 7); b(c[2], 14, 0, 1, 11); } },
    gear: function(b, k, c){ var Q = 8 + k * 6; for (var i = -Q - 2; i <= Q + 2; i++) for (var j = -Q - 2; j <= Q + 2; j++) { var d = Math.hypot(i, j), t = Math.cos(Math.atan2(j, i) * 8) > 0 ? 2 : 0; if (d < Q + t && d > Q * .32) b(d > Q - 1 || i + j > Q * .5 ? c[1] : i + j < -Q * .7 ? c[2] : c[0], 12 + i | 0, 12 + j | 0, 1, 1); } },
    cap: function(b, k, c){ b(c[1], 9, 10, 5, 14); for (var j = 0; j < 10; j++) { var s = Math.sqrt(1 - Math.pow((9 - j) / 10, 2)) * 12 | 0; b(c[0], 11 - s, j, s * 2, 1); } b(c[2], 4, 5, 3, 2); b(c[2], 11, 2, 3, 2); b(c[2], 16, 6, 2, 2); },
    rib: function(b, k, c){ for (var i = 0; i < 4; i++) for (var j = 0; j < 26; j++) { var v = Math.sin(j / 26 * Math.PI) * 8, x = k > .5 ? j : 26 - j; b(j < 3 ? c[0] : c[1], x, i * 7 + v * .6 | 0, 2, 3); b(c[0], x, i * 7 + v * .6 | 0, 2, 1); } },
    cell: function(b, k, c){ [[8, 7, 7], [19, 17, 5], [5, 20, 4]].forEach(function(q){ for (var j = -q[2]; j <= q[2]; j++) { var s = Math.sqrt(q[2] * q[2] - j * j) * 1.25 | 0; b(c[1], q[0] - s, q[1] + j, s * 2, 1); if (j > -q[2] && j < q[2] - 1) b(c[0], q[0] - s + 1, q[1] + j, s * 2 - 3, 1); if (Math.abs(j) < q[2] * .4) b(c[1], q[0] - (s >> 1), q[1] + j, s, 1); } b(c[2], q[0] - 3, q[1] - (q[2] * .6 | 0), 3, 1); }); },
    stripe: function(b, k, c){ for (var i = 0; i < 4; i++) { var q = c[i % 2 ? 0 : 1]; b(q, i * 7, 0, 7, 20); b(q, i * 7 + 1, 20, 5, 2); b(q, i * 7 + 2, 22, 3, 2); } for (i = 0; i < 5; i++) b(c[2], i * 7 - 1, -2, 2, 2); }
  };
  var TEX = {}, SHAFT = {}, WALL = {}, END = {}, LIP = {}, EDGE = null, BLOOM = {};
  /* a piece of one place's ground, 512 by 256, that meets itself on every side */
  function tex(id){
    return TEX[id] || (TEX[id] = make(512, 256, function(g){
      var L = LANDS[id], rock = L.rock, x, y, i;
      var im = g.createImageData(512, 256), px = new Uint32Array(im.data.buffer), ink = rock.map(function(c){ var n = parseInt(c.slice(1), 16); return (255 << 24 | (n & 255) << 16 | (n & 65280) | n >> 16) >>> 0; }), wave = [], deep = []; for (x = 0; x < 512; x++) wave[x] = Math.sin(x / 512 * TAU * 2) * 9 + Math.sin(x / 512 * TAU * 5 + 2) * 5; for (i = 0; i < 8; i++) deep[i] = rnd(i + 40) * 3 | 0;
      for (y = 0; y < 256; y++) for (x = 0; x < 512; x += 2) { var v = (y + wave[x]) / 32, q = Math.floor(v), f = v - q; px[y * 512 + x] = px[y * 512 + x + 1] = ink[Math.min(3, deep[mod(q, 8)] + (f < .12 || (f < .3 && (x + y) % 4 === 0) ? 1 : 0))]; } g.putImageData(im, 0, 0);
      for (i = 0; i < 150; i++) { g.fillStyle = rock[i % 2 ? 0 : 3]; g.fillRect(rnd(i + 5) * 508 | 0, rnd(i + 900) * 254 | 0, 2 + (i % 3), 1 + (i % 2)); }
      var kept = []; for (i = 0; i < 400; i++) { x = rnd(i * 3 + 7) * 470 + 6 | 0; y = rnd(i * 5 + 2) * 214 + 5 | 0; if (kept.some(function(k){ return Math.hypot(k[0] - x, k[1] - y) < 46; })) continue; kept.push([x, y]); THINGS[L.what](function(c, a, b, w, h){ g.fillStyle = c; g.fillRect(x + a, y + b, w, h); }, rnd(i + 200), L.tint); }
    }));
  }
  function spread(g, t, x, y, w, h, ox, oy){ g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); for (var a = x - mod(x + ox, 512); a < x + w; a += 512) for (var b = y - mod(y + oy, 256); b < y + h; b += 256) g.drawImage(t, a, b); g.restore(); }
  /* the way down, cut through it */
  function shaft(id){
    return SHAFT[id] || (SHAFT[id] = make(168, 256, function(g){ var rock = LANDS[id].rock; for (var y = 0; y < 256; y++) { var h = R(64 + Math.sin(y / 256 * TAU * 2) * 5 + Math.sin(y / 256 * TAU * 5 + 1) * 4 + (rnd((y / 5 | 0) + 3) * 6 | 0)), b = function(c, x, w){ g.fillStyle = c; g.fillRect(x, y, w, 1); }; b(rock[3], 84 - h - 3, h * 2 + 6); b(rock[0], 84 - h, h * 2); g.globalAlpha = .5; b(INK, 84 - h + 9, h * 2 - 18); g.globalAlpha = 1; if (y % 32 > 28) { b("#6b4630", 84 - h - 6, 16); b("#6b4630", 84 + h - 10, 16); } } }));
  }
  var bulge = function(y, s){ var k = (y - TOP) / (LOW - TOP); return R(24 * Math.pow(1 - k, 2) + Math.sin(y * .07 + s) * 5 + Math.sin(y * .19 + s * 2) * 3 + rnd((y / 4 | 0) + s * 9) * 4); };
  /* between two places: one's rock turning into the other's, with a way through at the foot of it */
  function wall(a, b){
    var id = a + b; return WALL[id] || (WALL[id] = make(270, LOW - TOP, function(g, W, H){
      spread(g, tex(a), 0, 0, W, H, 40, 0); var B = make(W, H, function(q){ spread(q, tex(b), 0, 0, W, H, 40, 0); for (var y = 0; y < H; y += 3) for (var x = 0; x < W; x += 3) if (rnd(x * 1.7 + y * 31.3) > soft((x - 112 - Math.sin(y * .06) * 14) / 46)) q.clearRect(x, y, 3, 3); }); g.drawImage(B, 0, 0);
      var F = GROUND - TOP, x, y, s;
      for (x = 0; x < W; x += 2) { var ra = LANDS[x < W / 2 ? a : b].rock, c = R(F - 82 - Math.sin(x / W * Math.PI) * 9 + Math.sin(x * .11) * 3 + rnd(x) * 3), n = rnd(x + 70) > .82 ? 7 + rnd(x + 3) * 9 | 0 : 0; g.fillStyle = ra[3]; g.fillRect(x, c - 2, 2, 2); g.fillStyle = ra[0]; g.globalAlpha = .62; g.fillRect(x, c, 2, F - c + 3); g.fillStyle = INK; g.globalAlpha = .5; g.fillRect(x, c + 7 + (rnd(x + 31) * 4 | 0), 2, F - c - 7); g.globalAlpha = 1; g.fillStyle = ra[1]; g.fillRect(x, c, 2, n); g.fillStyle = ra[3]; g.fillRect(x, F + 2 + (rnd(x + 9) * 2 | 0), 2, 3); }
      for (y = 0; y < H; y++) for (s = 0; s < 2; s++) { var L = LANDS[s ? b : a].rock, w = 36 - bulge(y + TOP, s + 1); if (w > 0) g.clearRect(s ? W - w : 0, y, w, 1); g.fillStyle = L[3]; g.fillRect(s ? W - w - 2 : w, y, 2, 1); g.fillStyle = L[0]; g.fillRect(s ? W - w - 6 : w + 2, y, 4, 1); }
      /* timbers at both ends and in the middle, and a lantern */
      [44, W / 2 - 34, W / 2 + 28, W - 51].forEach(function(q){ g.fillStyle = "#1c0f26"; g.fillRect(q - 1, F - 78, 9, 82); g.fillStyle = "#8a5534"; g.fillRect(q, F - 78, 7, 81); g.fillStyle = "#c98a4e"; g.fillRect(q, F - 78, 2, 81); });
      [[34, 34], [W / 2 - 42, 84], [W - 68, 34]].forEach(function(q){ g.fillStyle = "#1c0f26"; g.fillRect(q[0] - 1, F - 86, q[1] + 2, 10); g.fillStyle = "#8a5534"; g.fillRect(q[0], F - 85, q[1], 8); g.fillStyle = "#c98a4e"; g.fillRect(q[0], F - 85, q[1], 2); });
    }));
  }
  /* where the shot starts and ends there's only rock */
  function end(id, s){
    return END[id + s] || (END[id + s] = make(700, LOW - TOP, function(g, W, H){ spread(g, tex(id), 0, 0, W, H, 0, 60); var L = LANDS[id].rock; for (var y = 0; y < H; y++) { var w = 36 - bulge(y + TOP, s + 4); if (w > 0) g.clearRect(s ? 0 : W - w, y, w, 1); g.fillStyle = L[3]; g.fillRect(s ? w : W - w - 2, y, 2, 1); g.fillStyle = L[0]; g.fillRect(s ? w + 2 : W - w - 6, y, 4, 1); } }));
  }
  /* the roof of the place below: the same rock going on down, to a ragged end. x: where the lift is */
  function lip(id, x0){ return LIP[id + x0] || (LIP[id + x0] = make(1600, 64, function(g, W){ var rock = LANDS[id].rock; spread(g, tex(id), 0, 0, W, 64, x0 - 800, TOP); for (var x = 0; x < W; x += 2) { var y = 34 + Math.abs(Math.sin(x * .034)) * 13 + Math.abs(Math.sin(x * .011 + 2)) * 10 + rnd(x >> 1) * 3 | 0, o = Math.abs(x - 800) - 64; y = o < 0 ? 0 : y * Math.min(1, o / 14 + .35) | 0; g.clearRect(x, y, 2, 64 - y); if (!y) { var e = 26 + rnd(x + 9) * 12 | 0; g.fillStyle = INK; for (var k = 0; k < 4; k++) { g.globalAlpha = .4; g.fillRect(x, 0, 2, e * (4 - k) / 4 | 0); } g.globalAlpha = 1; } else { g.fillStyle = rock[3]; g.fillRect(x, y - 3, 2, 1); g.fillStyle = rock[0]; g.fillRect(x, y - 2, 2, 2); } } })); }
  function edge(){ return EDGE || (EDGE = make(1600, 44, function(g, W){ for (var x = 0; x < W; x += 2) { var y = 12 + Math.sin(x * .05) * 3 + Math.sin(x * .13 + 1) * 2 | 0, t = rnd(x) * 9 | 0; g.fillStyle = "#3a2030"; g.fillRect(x, y + 3, 2, 24 - y + Math.sin(x * .031) * 5 + Math.sin(x * .09 + 2) * 3 + rnd(x + 50) * 4 | 0); g.fillStyle = "#1f5f4a"; g.fillRect(x, y, 2, 7 + (t >> 1)); g.fillStyle = "#3f9a5c"; g.fillRect(x, y - (t > 6 ? 5 : t > 4 ? 2 : 0), 2, 4); if (t === 8) { g.fillStyle = PETAL[x % 3]; g.fillRect(x, y - 6, 2, 2); } } })); }
  /* all of it that the next three places need, a piece at a time between frames, so none of them is late */
  function paint(ids){
    var jobs = [edge]; ids.forEach(function(id, i){ jobs.push(function(){ tex(id); }, function(){ shaft(id); }); if (i) jobs.push(function(){ wall(ids[i - 1], id); }); }); jobs.push(function(){ lip(ids[0], IN); lip(ids[2], 2 * PITCH + OUT); }, function(){ end(ids[0], 0); }, function(){ end(ids[2], 1); });
    (function next(){ var f = jobs.shift(); if (!f) return; f(); setTimeout(next, 60); })();
  }
  /* a light, in rings: it's pixel art, so it doesn't fade smoothly */
  function bloom(r, c){ r = R(r / 6) * 6 || 6; var k = r + c; return BLOOM[k] || (BLOOM[k] = make(r * 2, r * 2, function(g){ var n = 6; for (var i = 0; i < n; i++) { g.globalAlpha = .035 + i * .022; g.fillStyle = c; g.beginPath(); g.arc(r, r, r * Math.pow(1 - i / n, 1.25), 0, TAU); g.fill(); } })); }

  /* ---------- the pictures ---------- */
  var DATA = null, IMG = {}, want = null, base = "game/";
  function fetchJSON(){ return fetch("card.json").then(function(r){ if (!r.ok) throw new Error("card.json " + r.status); return r.json(); }); }
  function load(n){ if (IMG[n]) return IMG[n]; var i = new Image(), o = IMG[n] = { ok: false, i: i }; i.onload = function(){ var done = function(){ o.ok = true; }; if (i.decode) i.decode().then(done, done); else done(); }; i.onerror = function(){ o.bad = true; setTimeout(function(){ if (IMG[n] === o) delete IMG[n]; }, 8000); }; i.src = base + "card-" + n + ".webp"; return o; }
  function ready(n){ var o = load(n); return o.ok; }

  /* ---------- the shot ---------- */
  var box = null, cv = null, ctx = null, cap = null, opt = {}, W = 0, H = 0, S = 1, tx = .56, raf = 0, last = 0, seen = false, watch = null, sized = null;
  var t = 0, film = 0, order = ALL, turn = 0, P = [], mode = "", u = 0, T = null, camX = 0, camY = 0, liftX = 0, liftY = 0, bits = [], shown = "", going = 0;

  function plan(){          // the next three places, and who's in them
    P = [0, 1, 2].map(function(i){
      var id = order[(turn + i) % order.length], x0 = i * PITCH, gx = x0 + (i === 0 ? 560 : i === 1 ? 480 : 400);
      return { id: id, x: x0, gx: gx, lit: -1, hit: -9, gone: false, folk: [0, 1, 2, 3, 4].map(function(k){ var x = x0 + [150, 330, 690, 790, 610][k]; return { x: x, from: x - 40, to: x + 40, k: k % 2 ? "folkB" : "folkA", d: k % 2 ? 1 : -1, f: rnd(k + i) * 4, wait: rnd(k * 3 + i) * 3 }; }), tiny: [0, 1].map(function(k){ return { x: gx + 58 + k * 26, f: k * 2, run: 0 }; }) };
    });
    turn = (turn + 3) % order.length; T = { x: IN, y: 0, set: "idle", f: 0, at: 0 }; liftX = IN; going = 0; paint(P.map(function(p){ return p.id; }));
  }
  function begin(){ plan(); mode = "home"; u = 0; film = 0; camY = high(); camX = IN - R(W * tx); }
  var foot = function(){ return R(H * .8); }, high = function(){ return UP - 362; }, grass = function(){ return UP - foot(); }, down = function(){ return GROUND - foot(); };
  function pose(s){ if (T.set !== s) { T.set = s; T.f = 0; T.at = t; } }
  function bit(x, y, vx, vy, o){ if (bits.length < 160) { var b = { x: x, y: y, vx: vx, vy: vy, g: 0, life: .6, age: 0, s: 2, c: "#fff" }; for (var k in o) b[k] = o[k]; bits.push(b); } }
  function burst(x, y, n, cols, v, o){ for (var i = 0; i < n; i++) { var a = Math.random() * TAU, q = v * (.35 + Math.random() * .75), z = { c: cols[i % cols.length], life: .35 + Math.random() * .55, s: 1 + (Math.random() * 3 | 0), g: 160 }; for (var k in o) z[k] = o[k]; bit(x, y, Math.cos(a) * q, Math.sin(a) * q - v * .25, z); } }

  function step(dt){
    t += dt; u += dt; film += dt; var i, p = P[going], sets = DATA.timmy.at;
    if (mode === "home") {
      /* over the practice, till the first place is here */
      camY = high() + R(Math.sin(t * .5) * 3); if (u > 1.9 && ready("timmy") && ready(P[0].id)) { mode = "out"; u = 0; }
    } else if (mode === "out") {
      camY = lerp(high(), grass(), soft(u / 2.8)); liftY = UP; if (u > 3.1) { mode = "down"; u = 0; }
    } else if (mode === "down") {
      var k = ease(u / 3.2); camY = lerp(grass(), down(), k); liftY = camY + foot() - Math.sin(k * Math.PI) * H * .12; if (u > 3.2) { liftY = GROUND; } if (u > 3.45) { mode = "walk"; u = 0; load(P[1].id); }
    } else if (mode === "walk") {
      camY = down(); var goal = p.gone ? (going < 2 ? 1e9 : 2 * PITCH + OUT) : p.gx - 74, stuck = p.gone && going < 2 && T.x > p.x + 800 && !ready(P[going + 1].id);
      if (T.x < goal && !stuck) { pose("run"); T.x = Math.min(goal, T.x + RUN * dt); if (Math.random() < dt * 9) bit(T.x - 14, GROUND - 1, -20 - Math.random() * 20, -14, { c: LANDS[p.id].rock[3], life: .4, s: 2, g: -10 }); } else if (stuck) pose("idle");
      else if (!p.gone) { mode = "fight"; u = 0; T.n = 0; } else { mode = "board"; u = 0; pose("cheer"); }
      if (going < 2 && T.x > p.x + PITCH - 70) { going++; load((P[going + 1] || { id: order[turn] }).id); }
    } else if (mode === "fight") {
      camY = down(); var hits = [.34, .86, 1.5], n = 0; for (i = 0; i < 3; i++) if (u > hits[i] - .24) n = i + 1; if (n > T.n) { T.n = n; T.set = ""; pose("scaler"); T.done = false; } if (n && !T.done && u > hits[n - 1]) {
        T.done = true; p.hit = t; burst(p.gx - 26, GROUND - 42, 12, GOLD, 120);
        if (n === 3) { p.gone = true; p.lit = t; burst(p.gx, GROUND - 40, 46, LANDS[p.id].air[0].concat(GOLD), 210, { g: 120 }); for (i = 0; i < 9; i++) bit(p.gx, GROUND - 40, (Math.random() - .5) * 150, -90 - Math.random() * 90, { coin: 1, c: "#ffd257", s: 4, g: 330, life: 1.5 }); }
      }
      if (T.set === "scaler" && t - T.at > .42) pose(u > 1.5 ? "cheer" : "idle"); if (u > 2.75) { mode = "walk"; u = 0; }
    } else if (mode === "board") {
      camY = down(); liftX = 2 * PITCH + OUT; if (u > .5) pose("idle"); if (u > .8) { mode = "up"; u = 0; film = -2.6; }
    } else if (mode === "up") {
      var q = ease(u / 3.1); camY = lerp(down(), grass(), q); liftY = camY + foot() - Math.sin(q * Math.PI) * H * .12; if (u > 3.1) { mode = "back"; u = 0; camY = grass(); liftY = UP; }
    } else if (mode === "back") {
      camY = lerp(grass(), high(), soft(u / 2.8)); if (u > 2.8) { var was = film; plan(); mode = "home"; u = .7; film = was; camX = IN - R(W * tx); for (i in IMG) if (i !== "home" && i !== "timmy" && !P.some(function(x){ return x.id === i; })) delete IMG[i]; bits = []; }
    }
    /* the last lift waits where he'll want it */
    if (mode === "walk" || mode === "fight") { if (going === 2) { liftX = 2 * PITCH + OUT; liftY = GROUND; } }
    if (mode !== "fight" || T.set !== "scaler") T.f = T.set === "run" ? mod((t - T.at) * 12, sets.run.length) : T.set === "cheer" ? Math.min(2, (t - T.at) * 9) : mod((t - T.at) * 6, sets.idle.length); else T.f = Math.min(sets.scaler.length - 1, (t - T.at) * 14);
    T.y = T.set === "cheer" && mode !== "board" ? Math.abs(Math.sin((t - T.at) * 7)) * 12 * clamp(1.3 - (t - T.at), 0, 1) : 0;
    var aim = T.x - W * tx + (mode === "fight" && u < 1.6 ? 26 : 0) + (T.set === "run" ? 16 : 0); camX += (aim - camX) * (1 - Math.exp(-3.2 * dt)); if (mode === "home" || mode === "out") camX = T.x - W * tx;
    P.forEach(function(p, i){ if (Math.abs(p.x + 450 - camX - W / 2) > 1000) return;
      p.folk.forEach(function(f){ if (p.gone && t - p.lit < 2.2) return; if (f.wait > 0) { f.wait -= dt; return; } f.x += f.d * dt * 9; f.f += dt * 6; if (f.x > f.to) { f.d = -1; f.wait = 1 + Math.random() * 3; } if (f.x < f.from) { f.d = 1; f.wait = 1 + Math.random() * 3; } });
      if (p.gone) p.tiny.forEach(function(s){ if (s.run < 420) s.run += dt * 150; }); if (p.id === "fair" && p.gone && Math.random() < dt * 1.3) burst(p.x + 200 + Math.random() * 520, 70 + Math.random() * 40, 26, [LANDS.fair.air[0][Math.random() * 4 | 0], "#ffffff"], 90, { g: 40, s: 2, back: 1, life: 1 });
      if (p.id === "bridgeworks" && Math.random() < dt * 5) bit(p.x + [18, 80, 822][Math.random() * 3 | 0], 98, 6, -16, { c: "#c9a6a0", s: 4, life: 1.6, g: -4, back: 1 }); });
    bits = bits.filter(function(b){ b.age += dt; b.vy += b.g * dt; b.x += b.vx * dt; b.y += b.vy * dt; if (b.coin && b.y > GROUND - 2 && b.vy > 0) { b.y = GROUND - 2; b.vy *= -.45; b.vx *= .6; } if (b.coin && b.age > .8) { b.vx = (T.x - b.x) * 9; b.vy = (GROUND - 34 - b.y) * 9; } return b.age < b.life; });
    var name = mode === "home" || mode === "out" || mode === "back" ? "The practice" : (opt.names || {})[P[going].id] || ""; if (name !== shown) { shown = name; if (cap) { cap.classList.remove("on"); clearTimeout(cap._t); cap._t = setTimeout(function(){ if (!cap) return; cap.textContent = shown; cap.classList.add("on"); }, 220); } }
  }

  /* ---------- drawing it ---------- */
  /* the Bridgeworks' cable, as its own script hangs it (src/boards/pocket/world/bridgeworks.js, cableAt) */
  var HUNG = [[-430, 130, 0], [-248, 122, 9], [-76, 131, 7], [158, 72, 9], [236, 124, 3], [430, 140, 8]];
  function CABLE(x){ var i = 1; while (i < 5 && x > HUNG[i][0]) i++; var a = HUNG[i - 1], b = HUNG[i], k = clamp((x - a[0]) / (b[0] - a[0]), 0, 1); return 204 - .95 * (lerp(a[1], b[1], k) - b[2] * 4 * k * (1 - k)); }
/* M: how many of the canvas's pixels to one of the picture's. Everything is put down on a whole one of those (Q): on a whole one of the picture's, the camera went in steps of four or five of the screen's */
  var M = 1, fine = false, tried = false, slow = 0, Q = function(v){ return Math.round(v * M) / M; };
  function one(img, q, x, y, flip){ if (!q) return; if (flip) { ctx.save(); ctx.translate(Q(x), Q(y)); ctx.scale(-1, 1); ctx.drawImage(img, q[0], q[1], q[2], q[3], -q[4], -q[5], q[2], q[3]); ctx.restore(); } else ctx.drawImage(img, q[0], q[1], q[2], q[3], Q(x) - q[4], Q(y) - q[5], q[2], q[3]); }
  function glow(x, y, r, c, a){ if (x < -r || y < -r || x > W + r || y > H + r) return; var b = bloom(r, c); ctx.globalAlpha = clamp(a, 0, 1); ctx.drawImage(b, Q(x - b.width / 2), Q(y - b.width / 2)); ctx.globalAlpha = 1; }
  var fl = function(n){ return .86 + .14 * Math.sin(t * 7 + n * 2.3) * Math.sin(t * 3.1 + n); };
  function air(land, y0, y1, dim){
    var A = land.air || land, n = R(W * H / 1500 * A[3]), g = A[4]; if (g) ctx.globalCompositeOperation = "lighter";
    for (var i = 0; i < n; i++) { var v = .5 + rnd(i + 400) * (i % 13 ? 1 : 2), x = Q(mod(rnd(i) * W + t * A[2] * v + Math.sin(t + i) * 6 - camX * (.7 + v * .3), W)), y = Q(mod(rnd(i + 200) * H + t * A[1] * v - camY * (.7 + v * .3), H)), s = v > 1.7 ? 3 : v > 1 ? 2 : 1; if (y < y0 || y > y1) continue; ctx.globalAlpha = (g ? .25 + .75 * Math.abs(Math.sin(t * 1.4 + i)) : v > 1 ? .85 : .5) * dim; ctx.fillStyle = A[0][i % A[0].length]; ctx.fillRect(x, y, s, s); if (g && s > 1) { ctx.globalAlpha *= .22; ctx.fillRect(x - 2, y - 2, s + 4, s + 4); } }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
  }
  function drawHome(X, Y){
    var o = IMG.home, d = DATA.home, w = d.size[0], h = d.size[1], x = Q(X(liftX) - HOME), y = Q(Y(UP + 12 - h)), T10 = d.tile, per = w / T10; if (!o || !o.ok || y > H || y + h < 0) return;
    ctx.drawImage(o.i, 0, 0, w, h, x, y, w, h); var f = d.film[mod(Math.floor(film * FPS), d.film.length)];
    for (var i = 0; i < f.length; i += 2) { var a = f[i] % per * T10 + x, b = Math.floor(f[i] / per) * T10 + y; if (a > -T10 && a < W && b > -T10 && b < H) ctx.drawImage(o.i, f[i + 1] % per * T10, h + Math.floor(f[i + 1] / per) * T10, T10, T10, a, b, T10, T10); }
    ctx.globalCompositeOperation = "lighter"; d.lamps.forEach(function(l, i){ glow(x + l[0], y + l[1], Math.min(54, l[2] * .7), "rgb(" + l[4] + ")", l[3] * .5 * fl(i)); }); ctx.globalCompositeOperation = "source-over";
    air([PETAL, 15, 13, 1, 0], 0, Math.min(H, Y(UP)), .9);
  }
  function drawPlace(p, i, X, Y){
    var x = X(p.x); if (x > W + 60 || x + WIDE < -60) return; var o = load(p.id); ctx.save(); ctx.beginPath(); ctx.rect(Q(x) - 60, 0, WIDE + 120, H); ctx.clip();
    if (!o.ok) { ctx.fillStyle = LANDS[p.id].rock[0]; ctx.fillRect(0, 0, W, H); ctx.restore(); return; }
    var d = DATA[p.id], a = d.at, im = o.i, off = camX + W / 2 - (p.x + 450), fx = Q(x + off * .5), y0 = Q(Y(TOP)), x0 = Q(x), on = p.lit >= 0 ? soft((t - p.lit) / .9) : 0, q, k;
    ctx.fillStyle = LANDS[p.id].rock[0]; ctx.fillRect(0, y0, W, H); for (k = -1; k < 2; k++) { q = fx + k * WIDE; if (q > W || q + WIDE < 0) continue; if (k) { ctx.save(); ctx.translate(q + WIDE, 0); ctx.scale(-1, 1); ctx.drawImage(im, 0, d.far[0], WIDE, d.far[1], 0, y0, WIDE, d.far[1]); ctx.restore(); } else ctx.drawImage(im, 0, d.far[0], WIDE, d.far[1], q, y0, WIDE, d.far[1]); }
    bits.forEach(function(b){ if (b.back) speck(b, X, Y); });
    /* the big wheel, behind the tents */
    if (a.fwheel) { var wx = x + d.props.fwheel[0][0] + off * .25, wy = Y(d.props.fwheel[0][1]), sp = t * (on ? .34 : .1); one(im, a.flegs[0], wx, wy); ctx.save(); ctx.translate(Q(wx), Q(wy)); ctx.rotate(sp); ctx.drawImage(im, a.fwheel[0][0], a.fwheel[0][1], a.fwheel[0][2], a.fwheel[0][3], -a.fwheel[0][4], -a.fwheel[0][5], a.fwheel[0][2], a.fwheel[0][3]); ctx.restore(); for (k = 0; k < 12; k++) one(im, a.fcar[k * 5 % 7], wx + Math.cos(sp + k * TAU / 12) * 59, wy + Math.sin(sp + k * TAU / 12) * 59); }
    ctx.drawImage(im, 0, d.mid[0], WIDE, d.mid[1], x0, y0, WIDE, d.mid[1]);
    if (a.gondola) one(im, a.gondola[Math.floor(t * 2) % 4], x + 558 + Math.sin(t * .3) * 34, Y(201 + Math.sin(t * .8)), Math.cos(t * .3) < 0);
    if (a.cablecar) [0, .34, .67].forEach(function(s, n){ var g = mod(s + t * .02, 1) * 860 - 430, y = CABLE(g), c = a.cablecar[Math.floor(t * 2.4 + n) % 4]; ctx.drawImage(im, c[0], c[1], c[2], c[3], Q(x + 450 + g * .8 - c[4] * .7), Q(Y(y) - c[5] * .7), R(c[2] * .7), R(c[3] * .7)); });
    if (a.garland) d.props.garland.forEach(function(g, n){ one(im, a.garland[Math.floor(t * 2.2 + n) % 4], x + g[0], Y(g[1])); });
    if (d.props.lamp) d.props.lamp.forEach(function(g, n){ var s = R(Math.sin(t * .9 + n * 1.7) * 3), lx = x0 + g[0], ly = Q(Y(g[1])); for (var r = 0; r < g[1] - TOP; r += 4) { ctx.fillStyle = r % 8 ? "#4d2933" : "#3d1f2e"; ctx.fillRect(lx + R(s * Math.max(0, 1 - r / 90)), ly - r - 4, 1, 4); } one(IMG.timmy.i, DATA.timmy.at.lamp[0], lx + s, ly); });
    if (a.cell) for (k = 0; k < 7; k++) { var cs = .7 + rnd(k) * .5, cc = a.cell[Math.floor(t * 5 + k) % 4]; one(im, cc, x + mod(rnd(k + 3) * 1000 + t * 46 * cs * (on ? 1.6 : 1), 1000) - 50, Y(82 + rnd(k + 8) * 60 + Math.sin(t * 1.4 + k) * 7), true); }
    if (a.bat) for (k = 0; k < 4; k++) one(im, a.bat[Math.floor(t * 9 + k) % 4], x + 450 + Math.sin(t * .5 + k * 1.9) * 330, Y(76 + k * 11 + Math.sin(t * 2.1 + k) * 12), Math.cos(t * .5 + k * 1.9) > 0);
    p.folk.forEach(function(f, n){ var glad = p.gone && t - p.lit < 2.2 ? Math.abs(Math.sin((t - p.lit) * 8 + n)) * 7 : 0; one(im, a[f.k][glad || f.wait > 0 ? 0 : Math.floor(f.f) % 4], x + f.x - p.x, Y(GROUND - 5 - glad), f.d > 0); });
    /* dark till it's well again: then the light goes out from where the germ was */
    if (on < 1) { ctx.globalAlpha = .56; ctx.fillStyle = "#0d0a2c"; ctx.beginPath(); ctx.rect(x0 - 60, 0, WIDE + 120, H); if (p.lit >= 0) ctx.arc(X(p.gx), Y(GROUND - 40), on * 720, 0, TAU, true); ctx.fill("evenodd"); if (p.lit >= 0) { ctx.globalAlpha = .8 * (1 - on); ctx.strokeStyle = "#ffe9a8"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(X(p.gx), Y(GROUND - 40), on * 720, 0, TAU); ctx.stroke(); } ctx.globalAlpha = 1; }
    ctx.globalCompositeOperation = "lighter"; d.lamps.forEach(function(l, n){ glow(x + l[0], Y(l[1]), Math.min(66, l[2] * .5), "rgb(" + l[4] + ")", l[3] * (.4 + on * .2) * fl(n)); }); ctx.globalCompositeOperation = "source-over";
    if (!p.gone) { var hurt = t - p.hit < .3, gq = hurt ? a.ow[Math.min(2, (t - p.hit) * 10 | 0)] : a.germ[Math.floor(t * 6) % 6]; one(im, gq, X(p.gx) + (hurt ? 7 * (1 - (t - p.hit) / .3) : 0), Y(GROUND + 3)); }
    p.tiny.forEach(function(s, n){ if (s.run < 420) one(im, a.small[Math.floor(t * (p.gone ? 14 : 5) + s.f) % 4], X(s.x + s.run), Y(GROUND + 3 - (p.gone ? Math.abs(Math.sin(t * 14 + n)) * 6 : 0)), p.gone); });
    ctx.restore();
  }
  function drawFront(p, X, Y){ var o = IMG[p.id]; if (!o || !o.ok) return; var x = X(p.x), d = DATA[p.id], off = camX + W / 2 - (p.x + 450); if (x > W + 60 || x + WIDE < -60) return; ctx.save(); ctx.beginPath(); ctx.rect(Q(x) + 20, 0, WIDE - 40, H); ctx.clip(); ctx.drawImage(o.i, 0, d.near[0], WIDE, d.near[1], Q(x - off * .3), Q(Y(206)), WIDE, d.near[1]); ctx.restore(); }
  function speck(b, X, Y){ var k = b.age / b.life, s = b.coin ? 4 : Math.max(1, R(b.s * (1 - k * .6))), x = Q(X(b.x)), y = Q(Y(b.y)); ctx.globalAlpha = k > .7 ? (1 - k) / .3 : 1; ctx.fillStyle = b.c; ctx.fillRect(x, y, s, s); if (b.coin) { ctx.fillStyle = "#fff6b4"; ctx.fillRect(x, y, 2, 2); } ctx.globalAlpha = 1; }
  function timmy(x, y){ if (gone) return; spot = [x, y]; var a = DATA.timmy.at, blink = T.set === "idle" && t % 3.4 < .13, q = blink ? a.blink[0] : a[T.set || "idle"][Math.floor(T.f)]; one(IMG.timmy.i, q, x, y); }
  function box4(x, y){ return function(c, a, b, w, h){ ctx.fillStyle = c; ctx.fillRect(x + a, y + b, w, h); }; }
  /* a winch house over the hole */
  function winch(x, y){
    var b = box4(x, y - 66), i, s; for (s = -1; s < 2; s += 2) { b("#1c0f26", s * 60 - 4, -40, 8, 116); b("#8a5534", s * 60 - 3, -40, 6, 115); b("#c98a4e", s * 60 - 3, -40, 2, 115); for (i = 0; i < 12; i++) b("#8a5534", s * (56 - i) - 1, -26 - i, 3, 3); }
    b("#1c0f26", -68, -47, 136, 10); b("#8a5534", -67, -46, 134, 8); b("#c98a4e", -67, -46, 134, 2); for (i = 0; i < 9; i++) { b("#1c0f26", -72 + i * 4, -50 - i * 3, 144 - i * 8, 4); b(i % 2 ? "#a8433f" : "#c9574a", -71 + i * 4, -50 - i * 3, 142 - i * 8, 3); } b("#1c0f26", -9, -44, 18, 14); b("#e0a340", -7, -42, 14, 10); b("#7d5636", -4, -40, 8, 6); var a = mode === "down" || mode === "up" ? t * 9 : 0; b("#fff0b0", R(Math.cos(a) * 4) - 1, -38 + R(Math.sin(a) * 3), 2, 2);
  }
  function lift(x, y, top, him){
    var moving = mode === "down" || mode === "up", b, q, s, dim = !moving && P[going].gone ? .3 : 1; x += moving ? R(Math.sin(t * 1.7) * 1.4) : 0; b = box4(x, y); for (q = -86; y + q > top; q -= 8) { b("#120a24", -3, q - 1, 6, 8); b(q % 16 ? "#b98a4a" : "#7d5636", -2, q, q % 16 ? 4 : 2, 6); }
    for (q = 0; q < 1; q += .02) for (s = -1; s < 2; s += 2) b("#c79a5a", R(s * lerp(0, 39, q)), R(lerp(-80, -2, q)), 2, 2); b("#120a24", -7, -88, 14, 11); b("#f2b84b", -5, -86, 10, 7); b("#fff0b0", -4, -85, 4, 2);
    b("#1c0f26", -46, -3, 92, 13); b("#8a5534", -44, -1, 88, 6); b("#c98a4e", -44, -1, 88, 2); for (q = -40; q < 44; q += 14) b("#5a3426", q, 1, 1, 4); b("#e0a340", -44, 5, 88, 2); b("#e0a340", -46, -3, 4, 11); b("#e0a340", 42, -3, 4, 11);
    if (him) timmy(x, y - 2);
    for (s = -1; s < 2; s += 2) { var a = s * 30 - 5; q = s * 43; b("#1c0f26", q - 3, -58, 6, 58); b("#8a5534", q - 2, -57, 4, 56); b("#c98a4e", q - 2, -57, 1, 56); b("#1c0f26", Math.min(q, s * 28) - 1, -59, 17, 5); b("#c98a4e", Math.min(q, s * 28), -58, 15, 3); b("#e0a340", s * 30 - 1, -54, 2, 8); b("#1c0f26", a, -46, 10, 16); b("#e0a340", a + 1, -45, 8, 3); b("#ffcf5a", a + 2, -42, 6, 8); b("#fffbe0", a + 4, -40, 2, 5); b("#e0a340", a + 1, -34, 8, 3); }
    ctx.globalCompositeOperation = "lighter"; for (s = -1; s < 2; s += 2) glow(x + s * 30, y - 38, 48, "#ffb04a", .8 * dim * fl(s)); glow(x, y - 46, 120, "#ff9d3f", .5 * dim); ctx.globalCompositeOperation = "source-over";
  }
  var gone = false, spot = null;
  function draw(){ spot = null;
    var cx = Q(camX), cy = Q(camY), X = function(x){ return x - cx; }, Y = function(y){ return y - cy; }, deep = mode === "down" || mode === "up", i;
    ctx.setTransform(M, 0, 0, M, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = 1; ctx.fillStyle = INK; ctx.fillRect(0, 0, W, H);
    var below = Y(TOP) < H, near = P[mode === "up" || mode === "back" || mode === "board" ? 2 : 0];
    if (Y(UP) > 0) drawHome(X, Y);
    if (below) {
      P.forEach(function(p, i){ drawPlace(p, i, X, Y); });
      var w = function(img, x){ x = Q(X(x)); if (x < W && x + img.width > 0) ctx.drawImage(img, x, Q(Y(TOP))); };
      if (X(60) > 0) w(end(P[0].id, 0), 70 - 700); if (X(2 * PITCH + 830) < W) w(end(P[2].id, 1), 2 * PITCH + 830);
      for (i = 0; i < 2; i++) { var mx = i * PITCH + 955; if (X(mx - 140) < W && X(mx + 140) > 0) { w(wall(P[i].id, P[i + 1].id), mx - 135); ctx.globalCompositeOperation = "lighter"; glow(X(mx), Y(GROUND - 58), 66, "#ffb04a", .9 * fl(i)); ctx.globalCompositeOperation = "source-over"; ctx.fillStyle = "#1c0f26"; ctx.fillRect(Q(X(mx)) - 5, Q(Y(GROUND - 72)), 10, 15); ctx.fillStyle = "#ffcf5a"; ctx.fillRect(Q(X(mx)) - 3, Q(Y(GROUND - 68)), 6, 8); ctx.fillStyle = "#fffbe0"; ctx.fillRect(Q(X(mx)) - 1, Q(Y(GROUND - 66)), 2, 5); } }
    }
    if (below && Q(Y(TOP)) > -60) ctx.drawImage(lip(near.id, liftX), Q(X(liftX)) - 800, Q(Y(TOP)));
    /* the ground over it, the way down through that, and the grass on top */
    var a = Math.max(0, Q(Y(UP + 5))), z = Math.min(H, Q(Y(TOP))), lx = Q(X(liftX)); if (z > a && a < H) {
      spread(ctx, tex(near.id), 0, a, W, z - a, cx, cy); var sh = shaft(near.id); for (var y = a - mod(a + cy, 256); y < z; y += 256) { var y0 = Math.max(a, y), y1 = Math.min(z, y + 256); if (y1 > y0) ctx.drawImage(sh, 0, y0 - y, 168, y1 - y0, lx - 84, y0, 168, y1 - y0); }
      /* it's dark in there, but for the lanterns */
      ctx.fillStyle = INK; for (i = 0; i < 5; i++) { var d0 = a + 14 + i * 13, d1 = z + (z < H ? 34 - i * 7 : 0); if (d1 <= d0) continue; ctx.save(); ctx.globalAlpha = .13; ctx.beginPath(); ctx.rect(0, d0, W, d1 - d0); ctx.clip(); ctx.beginPath(); ctx.rect(0, d0, W, d1 - d0); ctx.arc(lx, Y(liftY) - 40, 96 + i * 34, 0, TAU, true); ctx.fill("evenodd"); ctx.restore(); } ctx.globalAlpha = 1;
    }
    if (Y(UP) > -40 && Y(UP) < H + 80) { ctx.drawImage(edge(), lx - 800, Q(Y(UP)) - 12); }
    var up = Y(UP) - 104, riding = deep || mode === "home" || mode === "out" || mode === "back" || mode === "board", there = IMG.timmy && IMG.timmy.ok;
    if (there && (riding || going === 0 || going === 2) && lx > -130 && lx < W + 130 && Y(liftY || UP) < H + 100) { if (mode === "home" || mode === "out" || mode === "back") liftY = UP; lift(lx, Q(Y(liftY)), Math.max(-10, up), riding); }
    if (Y(UP) > -40 && Y(UP) < H + 150) winch(lx, Q(Y(UP)));
    if (there && !riding) {
      var hx = Q(T.x - camX), hy = Q(Y(GROUND + 2 - T.y)); ctx.globalCompositeOperation = "lighter"; glow(hx + 46, hy - 40, 72, "#ffe2a0", .75); glow(hx + 6, hy - 40, 48, "#ffd08a", .5); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .35; ctx.fillStyle = INK; ctx.fillRect(hx - 17, Q(Y(GROUND + 1)), 36, 2); ctx.fillRect(hx - 12, Q(Y(GROUND + 3)), 26, 1); ctx.globalAlpha = 1; timmy(hx, hy);
      if (T.set === "scaler" && T.f > 1 && T.f < 4) { ctx.strokeStyle = "#fff6d0"; ctx.lineWidth = 3; ctx.globalAlpha = .9; ctx.beginPath(); ctx.arc(hx + 18, hy - 36, 34, -1.3 + (T.f - 1) * .5, .1 + (T.f - 1) * .5); ctx.stroke(); ctx.globalAlpha = 1; }
    }
    bits.forEach(function(b){ if (!b.back) speck(b, X, Y); });
    if (below) { P.forEach(function(p){ drawFront(p, X, Y); }); air(LANDS[P[going].id], Math.max(0, z), H, 1); }
  }

  /* ---------- running it ---------- */
  function size(){
    var w = box.clientWidth, h = box.clientHeight, d = window.devicePixelRatio || 1; if (!w || !h) return false; var k = Math.max(1, R(h * d / 185)); while (w * d / k > 820) k++; while (h * d / k > 225) k++; var a = Math.ceil(w * d / k), b = Math.ceil(h * d / k); S = k / d; var m = fine ? Math.max(1, Math.min(k, Math.floor(Math.sqrt(2.1e6 / (a * b))))) : 1; if (a === W && b === H && m === M && cv.width === a * m) return true;
    W = a; H = b; M = m; cv.width = a * m; cv.height = b * m; cv.style.imageRendering = k % m ? "auto" : ""; cv.style.width = a * S + "px"; cv.style.height = b * S + "px"; tx = w > 560 ? .6 : .46; if (T) camX = T.x - W * tx; return true;
  }
  var still = function(){ return document.documentElement.classList.contains("hx-still"); };
  function frame(now){ raf = 0; if (!box || !box.isConnected || !seen || document.hidden) { last = 0; return; } if (still()) { stop(); return; } raf = requestAnimationFrame(frame); var dt = last ? Math.min(.05, (now - last) / 1000) : 0;
    /* as coarse as the picture to begin with. Finer once fifty frames more have come on time than late, and back for good if that's too much */
    if (last) { slow = Math.max(-50, slow + (now - last > 21 ? 1 : -1)); if (!tried && slow === -50) { fine = tried = true; slow = 0; } else if (fine && slow > 15) fine = false; } last = now; if (!DATA || !ready("home")) return; if (!size()) return; if (!P.length) begin(); if (!cv.classList.contains("on")) cv.classList.add("on"); step(dt); draw(); }
  /* Timmy leaves for the ferry (load.js): where he stood on the screen, and how big his pixels are; nothing if he wasn't in the picture. The scene waits as he left it */
  function leave(){
    var b = cv && cv.isConnected && cv.getBoundingClientRect(), s = spot; if (!b || !s || s[0] < 0 || s[0] > W || s[1] < 10 || s[1] > H + 20) return null; gone = true; draw(); if (raf) cancelAnimationFrame(raf); raf = 0; if (watch) watch.disconnect(); watch = null; seen = false; return { x: b.left + s[0] * S, y: b.top + s[1] * S, k: S };
  }
  function go(){ if (!raf && box && seen && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } }
  function put(el, o){
    gone = false; opt = o || opt; var host = el.querySelector("[data-scene]") || el; if (!cv) { cv = document.createElement("canvas"); cv.className = "hb-cv"; cv.setAttribute("aria-hidden", "true"); ctx = cv.getContext("2d", { alpha: false }); document.addEventListener("visibilitychange", go); }
    var i = ALL.indexOf(opt.at); if (!P.length && i > 0) order = ALL.slice(i).concat(ALL.slice(0, i));
    box = host; host.appendChild(cv); cap = el.querySelector("[data-place]"); if (cap && shown) { cap.textContent = shown; cap.classList.add("on"); }
    if (watch) watch.disconnect(); watch = new IntersectionObserver(function(e){ seen = e[e.length - 1].isIntersecting; go(); }, { rootMargin: "40px" }); watch.observe(host);
    if (!DATA && !want) want = fetchJSON().then(function(d){ DATA = d; load("home"); load("timmy"); }).catch(function(){ want = null; stop(); if (opt.fail) opt.fail(); });
  }
  function stop(){ if (raf) cancelAnimationFrame(raf); raf = 0; if (watch) watch.disconnect(); watch = null; if (cv && cv.parentNode) cv.parentNode.removeChild(cv); if (cv) cv.classList.remove("on"); if (cap) cap.classList.remove("on"); box = cap = null; seen = false; }
  return { put: put, stop: stop, leave: leave, get at(){ return { mode: mode, place: P[going] && P[going].id, x: T && T.x, W: W, H: H, S: S }; } };
})();
