/* The rides, game/trip.js: down to a region in a lantern lift, and home again. Each is that region's own: the walls it goes down through, the place itself coming up under it (game/trip-<region>.webp, taken from the
   game by tools/pocket/bake/trip.js), its weather, and what's different there tonight. It starts and ends on the practice as it really is: the picture has nothing in it above the ground, so what's behind shows through.
   The frame round it is the loading screen's (load.js), which has to be here first. Down: the ground comes up over the practice, main.js changes the scene behind it, and it opens onto the night from his headlamp.
   Home: the lift goes up, and the ground drops away.
   trip(el, url, o): el is where it goes. o: { id, name, who: data/patients.js's, story: which of its nights, back: he's been there tonight already, home: how the night ended (rules/night.js), clear: its story's done }. Answers { covered: a promise, nothing behind shows; go(its script, its pictures), arrive, opening, drop, hurry } */
'use strict';
const onward = require('./onward.js'), { RIDES, UP } = require('./data/loading.js'), { seasonOn } = require('./data/seasons.js');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, rnd = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }, inOut = t => t < .5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2;
const WIDE = 900, HIGH = 280, GROUND = 208, TILE = 256;

/* rock: its layers, dark to light. what: what's stuck in it, in these colors. air: what floats: colors, how fast it falls, how far it's blown, how many, and whether it glows */
const LANDS = {
  gumwood: { rock: ['#230c28', '#3f1438', '#5f2048', '#7c2c50'], what: 'tooth', in: ['#b9a9a4', '#8d7c86', '#4f8a4a'], air: [['#ffd36b', '#9be06a', '#ffb347'], -7, 7, .7, 1] },
  enamel: { rock: ['#0b1534', '#15264f', '#23427a', '#3a659f'], what: 'crystal', in: ['#d8f4ff', '#7cc4ee', '#4b8fce'], air: [['#ffffff', '#cfe4ff'], 26, 11, 1.8, 0] },
  canals: { rock: ['#0b1a20', '#4b2430', '#653038', '#1b3f42'], what: 'brick', in: ['#8a4440', '#3a1c2a', '#4fae8e'], air: [['#8fe6d8', '#c9fff2'], 90, 0, .5, 0] },
  bridgeworks: { rock: ['#1b0e1c', '#38202a', '#593432', '#7a4a34'], what: 'gear', in: ['#e0a340', '#9a6230', '#ffdf8a'], air: [['#ffcf5a', '#ff8a3c', '#fff2b0'], -44, 16, .7, 1] },
  papilla: { rock: ['#200e32', '#3b1a52', '#5b2a6c', '#84407c'], what: 'cap', in: ['#7d6be0', '#c8b49a', '#ff9ac0'], air: [['#ffb6d9', '#ffe58a', '#b9a4ff'], -9, 10, 1.1, 1] },
  echo: { rock: ['#090e2a', '#141d46', '#243262', '#3a4c86'], what: 'rib', in: ['#c5d0ee', '#8394c4', '#7fd4ff'], air: [['#8fd0ff', '#dfe8ff'], 5, 4, .5, 1] },
  redline: { rock: ['#1f0518', '#420c24', '#6a152e', '#92243a'], what: 'cell', in: ['#ff6a5e', '#b52b3c', '#ffb0a0'], air: [['#ff6a5e', '#ff9a86'], 6, 150, .6, 0] },
  fair: { rock: ['#140a2c', '#24144c', '#3b2478', '#54379a'], what: 'stripe', in: ['#d9b98e', '#5a41a8', '#ffe08a'], air: [['#ff7a8a', '#6fe0c0', '#ffd166', '#a58bff'], 24, 14, 1.1, 0] },
  finale: { rock: ['#131218', '#23222a', '#36343c', '#4a474e'], what: 'tooth', in: ['#8c8890', '#66626c', '#55525c'], air: [['#c9c4cc', '#8f8a94'], 9, 5, 1.6, 0] },
};
const TOPS = { winter: ['#f4f8ff', '#b9cdf2'], spring: ['#7fcf6a', '#3f8f55'], summer: ['#8ac45a', '#4a8a48'], fall: ['#d98a3a', '#7d7a3a'] };

const make = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; };
const picture = src => new Promise(f => { const i = new Image(); i.onload = () => f(i); i.onerror = () => f(null); i.src = src; });

/* one thing in the wall, about 20 pixels of it */
const THINGS = {
  tooth(c, x, y, [a, b, moss], k) { c.fillStyle = b; c.fillRect(x + 1, y + 2, 21, 13); c.fillRect(x + 3, y + 14, 7, 12); c.fillRect(x + 13, y + 14, 7, 10); c.fillRect(x + 5, y + 25, 3, 5); c.fillRect(x + 15, y + 23, 3, 5); c.fillStyle = a; c.fillRect(x + 2, y, 8, 3); c.fillRect(x + 12, y, 8, 3); c.fillRect(x + 1, y + 3, 17, 9); c.fillRect(x + 4, y + 12, 4, 10); if (k > .5) { c.fillStyle = moss; c.fillRect(x, y - 1, 12, 3); c.fillRect(x + 2, y + 2, 3, 5); c.fillRect(x + 8, y + 2, 2, 3); } },
  crystal(c, x, y, [a, b, d], k) { for (const [q, h] of [[0, 14], [6, 24], [13, 17]]) for (let j = 0; j < h; j++) { const w = Math.min(6, 1 + j * .7) | 0, s = x + q + 3 - (w >> 1) + (k > .5 ? j * .3 : -j * .3) | 0; c.fillStyle = d; c.fillRect(s, y + 26 - h + j, w, 1); c.fillStyle = b; c.fillRect(s, y + 26 - h + j, w >> 1, 1); c.fillStyle = a; c.fillRect(s, y + 26 - h + j, 1, 1); } },
  brick(c, x, y, [a, b, moss], k) { for (let r = 0; r < 5; r++) for (let i = 0; i < 3; i++) if (rnd(x + y * 3 + r * 7 + i) > .2) { c.fillStyle = b; c.fillRect(x + i * 11 + (r % 2) * 5, y + r * 6, 10, 5); c.fillStyle = a; c.fillRect(x + i * 11 + (r % 2) * 5, y + r * 6, 9, 3); } if (k > .6) { c.fillStyle = moss; c.fillRect(x + 4, y - 1, 14, 2); c.fillRect(x + 8, y, 2, 7); c.fillRect(x + 14, y, 1, 11); } },
  gear(c, x, y, [a, b, hi], k) { const R = 8 + k * 6; for (let i = -R - 2; i <= R + 2; i++) for (let j = -R - 2; j <= R + 2; j++) { const d = Math.hypot(i, j), t = Math.cos(Math.atan2(j, i) * 8) > 0 ? 2 : 0; if (d < R + t && d > R * .32) { c.fillStyle = d > R - 1 || i + j > R * .5 ? b : i + j < -R * .7 ? hi : a; c.fillRect(x + 12 + i | 0, y + 12 + j | 0, 1, 1); } } },
  cap(c, x, y, [a, b, dot], k) { c.fillStyle = b; c.fillRect(x + 9, y + 10, 5, 14); for (let j = 0; j < 10; j++) { const s = Math.sqrt(1 - ((9 - j) / 10) ** 2) * 12 | 0; c.fillStyle = a; c.fillRect(x + 11 - s, y + j, s * 2, 1); } c.fillStyle = dot; for (const [q, r] of [[4, 5], [11, 2], [16, 6]]) c.fillRect(x + q, y + r, k > .5 ? 3 : 2, 2); },
  rib(c, x, y, [a, b], k) { for (let i = 0; i < 4; i++) for (let j = 0; j < 26; j++) { c.fillStyle = j % 26 < 3 ? a : b; const v = Math.sin(j / 26 * Math.PI) * 8; c.fillRect((k > .5 ? x + j : x + 26 - j) | 0, y + i * 7 + v * .6 | 0, 2, 3); c.fillStyle = a; c.fillRect((k > .5 ? x + j : x + 26 - j) | 0, y + i * 7 + v * .6 | 0, 2, 1); } },
  cell(c, x, y, [a, b, hi], k) { for (const [q, r, R] of [[8, 7, 7], [19, 17, 5], [5, 20, 4]]) for (let j = -R; j <= R; j++) { const s = Math.sqrt(R * R - j * j) * 1.25 | 0; c.fillStyle = b; c.fillRect(x + q - s, y + r + j, s * 2, 1); if (j > -R && j < R - 1) { c.fillStyle = a; c.fillRect(x + q - s + 1, y + r + j, s * 2 - 3, 1); } if (Math.abs(j) < R * .4) { c.fillStyle = b; c.fillRect(x + q - (s >> 1), y + r + j, s, 1); } if (j === (-R * .6 | 0)) { c.fillStyle = hi; c.fillRect(x + q - (s >> 1), y + r + j, 3, 1); } } },
  stripe(c, x, y, [a, b, bulb], k) { for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? a : b; c.fillRect(x + i * 7, y, 7, 20); c.fillRect(x + i * 7 + 1, y + 20, 5, 2); c.fillRect(x + i * 7 + 2, y + 22, 3, 2); } c.fillStyle = bulb; for (let i = 0; i < 5; i++) c.fillRect(x + i * 7 - 1, y - 2, 2, 2); },
};

function scene(cv, calm, land, home, img, tim, state) {
  if (img && img.then) { const coming = img; img = undefined; coming.then(i => { img = i; }); }
  const ctx = cv.getContext('2d'), { rock, what, in: tints, air: [air, falls, blown, many, glows] } = LANDS[land], top = TOPS[seasonOn(new Date(Date.now() - 6 * 3600e3).toISOString().slice(0, 10))], snowy = top === TOPS.winter;
  let W = 0, H = 0, S = 1, wall = null, edge = null, lip = null, t = 0, last = 0, fast = 1, way = 0, lamp = [0, 0], c = 0, deep = 0, leg = 0, at = 0, from = 0, liftY = 0, landed = 0, may = !home;
  const glow = (x, y, r, color, a) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, color); g.addColorStop(1, color.slice(0, 7) + '00'); ctx.globalAlpha = a; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.globalAlpha = 1; };
  function size() {
    const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(3, devicePixelRatio || 1); if (!w || !h) return false; let k = Math.max(1, Math.floor(d * Math.min(h / 270, w / 210) + .3)); while (w * d / k > WIDE - 24) k++; S = k / d; const a = Math.ceil(w / S), b = Math.ceil(h / S); if (a === W && b === H) return true; const was = H; W = cv.width = a; H = cv.height = b;
    /* the wall: layers that wave and meet again at the foot of the tile, and the way down cut through the middle of it */
    const mid = W / 2, half = y => 66 + Math.sin(y / TILE * 6.283 * 2) * 5 + Math.sin(y / TILE * 6.283 * 5 + 1) * 4 + (rnd((y / 5 | 0) + 3) * 6 | 0);
    wall = make(W, TILE, g => {
      for (let y = 0; y < TILE; y++) for (let x = 0; x < W; x += 2) { const v = (y + Math.sin(x * .021) * 9 + Math.sin(x * .057 + 2) * 5) / 32, i = Math.floor(v), f = v - i, n = (rnd(((i % 8) + 8) % 8 + 40) * 3 | 0); g.fillStyle = rock[Math.min(3, n + (f < .12 || (f < .3 && (x + y) % 4 === 0) ? 1 : 0))]; g.fillRect(x, y, 2, 1); }
      for (let i = 0; i < W * TILE / 900; i++) { g.fillStyle = rock[i % 2 ? 0 : 3]; g.fillRect(rnd(i + 5) * W | 0, rnd(i + 900) * TILE | 0, 2 + (i % 3), 1 + (i % 2)); }
      const kept = []; for (let i = 0; i < W * 1.2; i++) { const side = i % 2 ? 1 : -1, x = 94 + rnd(i * 3 + 7) * (mid - 84), y = rnd(i * 5 + 2) * (TILE - 40) + 4; if (kept.some(k => k[2] === side && Math.hypot(k[0] - x, k[1] - y) < 40 + rnd(i) * 26)) continue; kept.push([x, y, side]); THINGS[what](g, Math.round(mid + side * x) - 12, Math.round(y), tints, rnd(i + 200)); }
      for (let y = 0; y < TILE; y++) { const h2 = Math.round(half(y)); g.fillStyle = rock[3]; g.fillRect(mid - h2 - 3, y, h2 * 2 + 6, 1); g.fillStyle = rock[0]; g.fillRect(mid - h2, y, h2 * 2, 1); g.fillStyle = '#0a0720'; g.globalAlpha = .5; g.fillRect(mid - h2 + 9, y, h2 * 2 - 18, 1); g.globalAlpha = 1; if (y % 32 > 28) { g.fillStyle = '#6b4630'; g.fillRect(mid - h2 - 6, y, 16, 1); g.fillRect(mid + h2 - 10, y, 16, 1); } }
    });
    /* the top of the ground, and the roof of the place below: both ragged */
    edge = make(W, 26, g => { for (let x = 0; x < W; x += 2) { const y = 12 + Math.sin(x * .05) * 3 + Math.sin(x * .13 + 1) * 2 | 0, tuft = rnd(x) * 9 | 0; g.fillStyle = rock[1]; g.fillRect(x, y + 3, 2, 26); g.fillStyle = top[1]; g.fillRect(x, y, 2, 6 + (tuft >> 1)); g.fillStyle = top[0]; g.fillRect(x, y - (tuft > 6 ? 4 : 0), 2, 3); } });
    lip = make(W, 74, g => { for (let x = 0; x < W; x += 2) { const y = 38 + Math.abs(Math.sin(x * .034)) * 14 + Math.abs(Math.sin(x * .011 + 2)) * 12 + rnd(x >> 1) * 3 | 0, up = 12 + Math.sin(x * .041) * 7 + Math.sin(x * .1 + 2) * 4 | 0, off = Math.abs(x - mid) - 66, cut = off < 0 ? 0 : Math.min(1, off / 14 + .35); if (!cut) continue; const y1 = up + (y - up) * cut | 0; g.fillStyle = rock[2]; g.fillRect(x, up, 2, y1 - up); g.fillStyle = rock[1]; g.fillRect(x, up + 3, 2, Math.max(0, y1 - up - 8)); g.fillStyle = rock[0]; g.fillRect(x, y1 - 1, 2, 2); } const f = g.createLinearGradient(0, 30, 0, 74); f.addColorStop(0, '#0a0720'); f.addColorStop(1, '#0a072000'); g.fillStyle = f; g.globalCompositeOperation = 'destination-over'; g.fillRect(mid - 74, 31, 148, 43); });
    if (!was) { if (home) { deep = 900; c = goal(); liftY = foot(); } else { c = -H - 26; liftY = -70; } } else if (leg > 2 || home && !leg) c = goal();
    return true;
  }
  /* how high he hangs, under the name, and where he lands */
  const hung = () => Math.round(H * (W > H ? .6 : .43)), foot = () => Math.round(H * (W > H ? H * S < 480 ? .665 : .72 : H * S < 620 ? .56 : .63)), goal = () => Math.round(deep + GROUND - foot());

  /* where the camera and the lift are. p: how much has come in, 0 to 1 */
  function move(dt, p) {
    t += dt; const rest = hung(), end = foot(), k = s => clamp((t - at) / s, 0, 1), next = () => { leg++; at = t; from = c; };
    if (!home) {
      if (leg === 0) { c = lerp(-H - 26, 90, inOut(k(.95))); if (t > .35) liftY += (rest - liftY) * Math.min(1, dt * 5); if (k(.95) === 1) next(); }
      else if (leg === 1) { c += 430 * dt; liftY += (rest - liftY) * Math.min(1, dt * 5); if (img !== undefined && p > .1) { deep = Math.round(c + H + 20); next(); } }
      else if (leg === 2) { const q = k(1.35); c = lerp(from, goal(), 1 - (1 - q) ** 2.2); liftY += (lerp(rest, end, .15) - liftY) * Math.min(1, dt * 3); if (q === 1) { c = goal(); next(); } }
      else { const y = lerp(rest, end, p > .99 ? 1 : p * .8), d = y - liftY; liftY += Math.min(d, Math.max(d * 5, 45) * dt); if (p > .99 && d < 1.5) { liftY = end; landed = landed || t; } }
      way = Math.max(way, [k(.95) * .3, .34, .36 + k(1.35) * .4, 1][Math.min(3, leg)]); return;
    }
    if (leg === 0) { const q = clamp((t - .4) / .75, 0, 1); liftY = lerp(end, rest, q * q * (3 - 2 * q)); if (q === 1) next(); }
    else if (leg === 1) { const q = k(1.05); c = from - (from - (deep - H - 60)) * q ** 1.9; if (q === 1) next(); }
    else if (leg === 2) { c -= 620 * dt; if (may) { from = c; deep -= Math.round((c - 80) / TILE) * TILE; c = from = c - Math.round((c - 80) / TILE) * TILE; next(); } }
    else { const q = k(.95); c = lerp(from, -H - 30, inOut(q)); liftY = Math.max(rest, -c + 2); if (q === 1) { c = -H - 40; landed = landed || t; } }
    way = Math.max(way, [.1 + clamp(t / 1.1, 0, 1) * .15, .25 + k(1.05) * .5, .8, 1][Math.min(3, leg)]);
  }

  /* where the rope comes from: a little winch house over the hole. The rope goes no higher than its wheel, so there's none left hanging over the practice */
  function head(x, y) {
    y -= 66; const box = (color, a, b, w, h) => { ctx.fillStyle = color; ctx.fillRect(x + a, y + b, w, h); }; for (const s of [-1, 1]) { box('#1c0f26', s * 60 - 4, -40, 8, 124); box('#8a5534', s * 60 - 3, -40, 6, 123); box('#c98a4e', s * 60 - 3, -40, 2, 123); for (let i = 0; i < 12; i++) box('#8a5534', s * (56 - i) - 1, -38 + 12 - i, 3, 3); }
    box('#1c0f26', -68, -47, 136, 10); box('#8a5534', -67, -46, 134, 8); box('#c98a4e', -67, -46, 134, 2); for (let i = 0; i < 9; i++) { box('#1c0f26', -72 + i * 4, -50 - i * 3, 144 - i * 8, 4); box(i % 2 ? '#a8433f' : '#c9574a', -71 + i * 4, -50 - i * 3, 142 - i * 8, 3); } if (snowy) { box('#e9eefc', -36, -77, 72, 4); box('#b9c6ea', -34, -73, 68, 1); for (let i = 0; i < 7; i++) box('#e9eefc', -34 + i * 10, -73, 5, 1 + i % 3); }
    box('#1c0f26', -9, -44, 18, 14); box('#e0a340', -7, -42, 14, 10); box('#7d5636', -4, -40, 8, 6); const a = calm ? 0 : t * 6; box('#fff0b0', Math.round(Math.cos(a) * 4) - 1, -38 + Math.round(Math.sin(a) * 3), 2, 2);
  }
  function lift(x, y) {
    const sway = calm ? 0 : Math.round(Math.sin(t * 1.5) * 1.4); ctx.save(); ctx.translate(Math.round(x) + sway, Math.round(y)); ctx.rotate(0); const box = (color, a, b, w, h) => { ctx.fillStyle = color; ctx.fillRect(a, b, w, h); };
    for (let q = -86; q > -y - 40; q -= 8) { box('#120a24', -3, q - 1, 6, 8); box(q % 16 ? '#b98a4a' : '#7d5636', -2, q, q % 16 ? 4 : 2, 6); }
    for (let q = 0; q < 1; q += .02) for (const s of [-1, 1]) box('#c79a5a', Math.round(s * lerp(0, 39, q)), Math.round(lerp(-80, -2, q)), 2, 2); box('#120a24', -7, -88, 14, 11); box('#f2b84b', -5, -86, 10, 7); box('#fff0b0', -4, -85, 4, 2);
    box('#1c0f26', -46, -3, 92, 13); box('#8a5534', -44, -1, 88, 6); box('#c98a4e', -44, -1, 88, 2); for (let q = -40; q < 44; q += 14) box('#5a3426', q, 1, 1, 4); box('#e0a340', -44, 5, 88, 2); box('#e0a340', -46, -3, 4, 11); box('#e0a340', 42, -3, 4, 11);
    if (tim) { const f = calm ? 0 : t % 3.6 < .13 ? 4 : Math.floor(t * 5) % 4, w = tim.width / 5, hop = landed && !home && !calm ? Math.abs(Math.sin((t - landed) * 9)) * 7 : 0; ctx.drawImage(tim, f * w, 0, w, tim.height, -46, -tim.height + 1 - hop | 0, w, tim.height); }
    /* a lantern at each end, on a hook of a post that stands on the boards */
    for (const s of [-1, 1]) { const a = s * 30 - 5, q = s * 43; box('#1c0f26', q - 3, -58, 6, 58); box('#8a5534', q - 2, -57, 4, 56); box('#c98a4e', q - 2, -57, 1, 56); box('#1c0f26', Math.min(q, s * 28) - 1, -59, 17, 5); box('#c98a4e', Math.min(q, s * 28), -58, 15, 3); box('#e0a340', s * 30 - 1, -54, 2, 8); box('#1c0f26', a, -46, 10, 16); box('#e0a340', a + 1, -45, 8, 3); box('#ffcf5a', a + 2, -42, 6, 8); box('#fffbe0', a + 4, -40, 2, 5); box('#e0a340', a + 1, -34, 8, 3); }
    ctx.globalCompositeOperation = 'lighter'; const f = calm ? 1 : .93 + .07 * Math.sin(t * 11); for (const s of [-1, 1]) glow(s * 30, -38, 40, '#ffb04a', .42 * f); glow(12, -46, 130, '#ff9d3f', .16 * f); glow(12, -47, 15, '#fff2c0', .5); ctx.restore(); ctx.globalCompositeOperation = 'source-over'; lamp = [(x + 12) * S, (y - 46) * S];
  }

  function draw(_, p) {
    if (!size()) return; const now = performance.now(), dt = last ? Math.min(.6, (now - last) / 1000) * fast : 0; last = now; if (calm) { if (!home) deep = deep || 900; c = goal(); liftY = foot(); way = 1; } else for (let k = dt; k > 0; k -= .05) move(Math.min(k, .05), p);
    ctx.imageSmoothingEnabled = false; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, W, H); const top0 = Math.round(-c), at0 = Math.round(deep - c), mid = W / 2 | 0; state(top0 <= -14, way, home && leg > 2);
    /* the wall, from the grass down to the roof of the place, and under its floor */
    const tile = (a, b) => { a = Math.max(0, a); b = Math.min(H, b); if (b <= a) return; let y = a, v = (((a + c) % TILE) + TILE) % TILE | 0; while (y < b) { const h = Math.min(TILE - v, b - y); ctx.drawImage(wall, 0, v, W, h, 0, y, W, h); y += h; v = 0; } };
    const has = deep && img && at0 < H; tile(top0 + 14, has ? at0 : H); if (top0 > -30) ctx.drawImage(edge, 0, top0);
    if (has) {
      const pan = calm ? 0 : Math.sin(t * .16 - .4) * Math.min(40, (WIDE - W) / 2 - 4); ctx.fillStyle = rock[0]; ctx.fillRect(0, at0, W, H); ctx.drawImage(img, Math.round(-(WIDE - W) / 2 - pan), at0);
      const under = at0 + HIGH; if (under < H) { const g = ctx.createLinearGradient(0, under - 40, 0, under); g.addColorStop(0, '#0a072000'); g.addColorStop(1, '#0a0720'); ctx.fillStyle = g; ctx.fillRect(0, under - 40, W, H); } ctx.drawImage(lip, 0, at0 - 32);
    }
    /* it's dark in there but for the lanterns */
    const y = liftY, dark = has ? clamp(at0 / H + .1, 0, 1) : top0 > 0 ? clamp(1 - top0 / H, 0, 1) : 1; if (dark > .02) { const g = ctx.createRadialGradient(mid, y - 40, 20, mid, y - 40, Math.max(190, W * .62)); g.addColorStop(0, '#0a072000'); g.addColorStop(.55, '#0a072030'); g.addColorStop(1, '#0a0720a0'); ctx.globalAlpha = dark; ctx.fillStyle = g; ctx.fillRect(0, Math.max(0, top0 + 14), W, (has ? at0 : H) - Math.max(0, top0 + 14)); ctx.globalAlpha = 1; }
    if (y > -90 && top0 < H) { ctx.save(); if (top0 > 0) { ctx.beginPath(); ctx.rect(0, top0 - 98, W, H); ctx.clip(); } lift(mid, y); ctx.restore(); if (top0 > -40) head(mid, top0); }
    /* the region's own weather. It goes by as he does */
    const from0 = Math.max(0, top0 + 20), n = calm ? 40 : Math.round(W * H / 1500 * many), w = (v, m) => ((v % m) + m) % m; if (glows) ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < n; i++) { const v = .5 + rnd(i + 400) * (i % 13 ? 1 : 2), x = w(rnd(i) * W + t * blown * v + (blown > 90 ? 0 : Math.sin(t + i) * 6), W) | 0, q = w(rnd(i + 200) * H + t * falls * v - c * (.7 + v * .3), H) | 0; if (q < from0) continue; const s = v > 1.7 ? 3 : v > 1 ? 2 : 1; ctx.globalAlpha = glows ? .25 + .75 * Math.abs(Math.sin(t * 1.4 + i)) : v > 1 ? .85 : .5; ctx.fillStyle = air[i % air.length]; ctx.fillRect(x, q, blown > 90 ? s * 5 : s, falls > 60 ? s * 4 : s); if (glows && s > 1) { ctx.globalAlpha *= .22; ctx.fillRect(x - 2, q - 2, s + 4, s + 4); } } ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  }
  return { draw, lean() {}, land() { may = true; }, hurry(k = 3) { fast = Math.max(fast, k); }, way: () => way, done: () => !!landed, get lamp() { return lamp; } };
}

/* the lines under the picture. Down: what's different there, where in it he's going tonight, and whose it is. Home: how it is down there now, and what the night was worth */
const news = ({ who, story }) => [who.rule, story && who.nights[story - 1] && ['Tonight', who.nights[story - 1]], [who.name, who.what]].filter(Boolean);
const back = ({ who, name, clear, home: e }) => [[name, clear && who.clear || (!e.won ? 'They’re still down there. They’ll keep.' : who.better ? who.better + '.' : 'It’s quieter down there tonight.')], ['Tonight', `You earned $${e.pay.total}${e.won ? '.' : ' for trying, and it’s yours to keep.'}`]];

/* a way he's been since the game was opened goes by quicker */
const been = new Set();

module.exports = function trip(el, url, o) {
  /* said: which of its lines is up, by how far he is */
  let said = 0, hidden; const covered = new Promise(f => { hidden = f; }), box = document.createElement('div'), way1 = o.id + !!o.home, there = o.name.replace(/^The /, 'the '), id = LANDS[o.id] ? o.id : 'gumwood', [wave, light] = UP[o.home && o.home.won ? 'won' : 'lost'], lines = o.home ? [wave, RIDES[id][3], light] : RIDES[id]; el.append(box);
  const words = { STEPS: { start: [.05, lines[0]], script: [.3], in: [.9] }, HERE: o.home ? 'Home' : 'Here we are', TIPS: (o.home ? back : news)(o) };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, t = window.BoardsPocketLoad(box, url, { cls: `is-trip ${o.home ? 'is-home' : ''}`, name: (o.home ? 'The Practice' : o.name).split(' '), over: o.home ? `Home from ${there}` : o.back ? 'Back down to' : 'Down to', say: o.home ? `Going home from ${there}` : `Going down to ${there}`, words, fade: o.home,
    scene: async cv => { const place = picture(url(`trip-${id}.webp`)), tim = await picture(url('trip.webp')), img = o.home || calm ? await place : place; let once = 0; const s = scene(cv, calm, id, !!o.home, img, tim, (now, way, up) => {
      if ((now || calm) && !once) once = setTimeout(hidden, o.home ? 320 : 0); if (up) box.classList.add('is-up'); const k = way > .55 ? 2 : way > .3 ? 1 : 0; if (k > said) t.says(lines[said = k]);
    }); if (been.has(way1)) s.hurry(1.5); been.add(way1); return s; } });
  /* nothing behind it can be reached from the keyboard till it opens */
  const behind = [...el.children].filter(q => q !== box && !q.inert && q.tagName !== 'CANVAS'); behind.forEach(q => { q.inert = true; }); t.opening.then(() => behind.forEach(q => { q.inert = false; }));
  setTimeout(hidden, 4000); /* there's a way out, if it's slow */ setTimeout(() => { box.classList.add('is-long'); }, 7000); box.addEventListener('click', e => { if (!e.target.closest('.dpl-tip')) t.hurry(); }); const key = e => { if (/^(Enter| )$/.test(e.key)) { t.hurry(); e.preventDefault(); e.stopPropagation(); } }; addEventListener('keydown', key, true); /* once it opens, a key is the game's again */ t.opening.then(() => removeEventListener('keydown', key, true));
  /* what has to come in, one after the other, once nothing behind shows */
  const go = (...jobs) => Promise.race([(async () => { await covered; const [first, then] = jobs; await first(); t.step('script'); if (then) await then(); t.step('in'); })(), new Promise((_, no) => setTimeout(() => no(new Error('It took too long')), 90000))]);
  return { ...t, covered, go, home: !!o.home };
};
module.exports.LANDS = LANDS;
/* and the walk from one stop to the next */
module.exports.onward = (el, url, o) => onward(el, url, o, { LANDS, THINGS, make, picture, clamp, lerp, rnd, WIDE, HIGH, GROUND });
