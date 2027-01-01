/* The way down, alive (docs/boards/game/ART_AND_SOUND.md, "The map"): one trail through the region's own picture, in the dark, and Timmy lights it as he goes.
   Everything on it is a sprite the game already has, and it's all worked out from the clock, so nothing here is saved. The stops are buttons over it (screens.js). In more.js.

     trail(box, n, o)   box: .dp-map. o: { W, sound, boss: a germ's id, tough(i): the one at that stop, small, bent(stop, i), fresh: the first look since something changed }
                        gives walk(k), done when he's there: 0 along the trail, 1 by cable car over the next stop */
'use strict';
const nights = require('../rules/night.js'), { scene } = require('../data/scenes.js');
const NIGHT = '#6d62a6', PI = Math.PI, TOP = 58, ROW = 50, END = 88, FOOT = 14, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k, ease = k => k * k * (3 - 2 * k);
/* the dark, a stone of the trail and its light, and what's in the air: its colors, how it drifts, how big */
const LOOK = {
  gumwood: ['#1d0b26', '#c9a184', ['#ffe08a', '#b8f29a'], -3, -5, 1.4], enamel: ['#0c1440', '#c4d6ee', ['#ffffff', '#cfe6ff'], -5, 16, 1.6], canals: ['#07121f', '#a9b5c4', ['#8fe0e8', '#d9f4f2'], 1, -11, 1.5], bridgeworks: ['#1b1024', '#c7ad8e', ['#ffb050', '#ffe98a'], 5, -15, 1.2],
  papilla: ['#200a2c', '#cda3c0', ['#ffc2e4', '#d9b8ff'], 3, -7, 1.8], echo: ['#060817', '#8f9cc4', ['#7fa8ff', '#b8a2ff'], 0, 4, 1.3], redline: ['#160a14', '#c0a59a', ['#ffd0a0', '#d8c8d0'], -20, -4, 1.4], fair: ['#150a2e', '#d6b48a', ['#ff8fc0', '#ffe07a', '#8fe8ff'], 3, 10, 1.8],
};
/* how high the trail is, in its own dots: the page asks before it's drawn */
const high = rows => TOP + ROW * (rows - 2) + END + FOOT;

function trail(box, n, { W, sound, boss, tough, small, bent, fresh, again }) {
  const stops = n.path.stops.map(s => s[0]), H = stops.length, tall = high(H), z = box.clientHeight / tall, wide = Math.max(200, Math.round(box.clientWidth / z)), [DARK, STONE, AIR, vx, vy, size] = LOOK[n.region] || LOOK.gumwood, calm = W.calm;
  const seed = [...stops.map(s => s.kind).sort().join('') + n.region + n.kit].reduce((a, x) => (a * 31 + x.charCodeAt()) % 9973, 7);      // the same bends all night
  const chance = k => { const x = Math.sin(seed + k * 78.233) * 43758.5; return x - Math.floor(x); }, first = chance(3) < .5 ? -1 : 1, side = i => i % 2 ? -first : first, last = i => i === H - 1, swing = Math.min(wide * .2, 62);
  const X = i => wide / 2 + (last(i) ? -14 : swing * (.78 + chance(i) * .3)) * side(i), Y = i => i < 0 ? 4 : TOP + ROW * Math.min(i, H - 2) + (last(i) ? END : 0);
  const at = u => { const i = Math.floor(u), k = u - i; if (i >= H - 1) return [X(H - 1), Y(H - 1)]; return [lerp(i < 0 ? wide / 2 - side(0) * 20 : X(i), X(i + 1), ease(k)), lerp(Y(i), Y(i + 1), k)]; };
  /* where the thing at a stop stands: out from the trail, away from the middle */
  const place = i => [X(i) + side(i) * (last(i) ? 46 : 34), Y(i) + (last(i) ? 2 : 4)];
  const c = document.createElement('canvas'), dark = document.createElement('canvas'), K = Math.max(1, Math.min(3, Math.ceil(z * Math.min(2, devicePixelRatio || 1)))), g = c.getContext('2d'), d = dark.getContext('2d'); c.width = wide * K; c.height = tall * K; dark.width = wide; dark.height = tall; c.setAttribute('aria-hidden', 'true'); box.prepend(c);

  /* ---------- sprites: one frame, kept. how: 'dim' for further on, 'who' for somebody nobody has met yet ---------- */
  const kept = {};
  function frame(name, f, how, map) {
    const k = name + f + (how || ''); if (k in kept) return kept[k]; const s = W.sprite(name), r = s && s.f[f % s.f.length], src = r && W.still(name, f % s.f.length, { map, canvas: true, tag: 'way' + (map || '') }); if (!src) return kept[k] = null; if (!how) return kept[k] = [src, r[4], r[5]];
    const t = document.createElement('canvas'), q = t.getContext('2d'); t.width = src.width; t.height = src.height; q.drawImage(src, 0, 0); q.globalCompositeOperation = 'source-atop'; q.globalAlpha = how === 'who' ? .86 : .4; q.fillStyle = DARK; q.fillRect(0, 0, t.width, t.height); return kept[k] = [t, r[4], r[5]];
  }
  function put(name, f, x, y, k, { how, map, flip, sy = 1 } = {}) { const p = frame(name, f, how, map); if (!p) return; const [src, ox, oy] = p; g.save(); g.translate(Math.round(x * K) / K, Math.round(y * K) / K); g.scale(flip ? -k : k, k * sy); g.drawImage(src, -ox, -oy); g.restore(); }
  const looks = id => { const L = W.look(id); return { baby: L.small || 'baby', map: L.map, big: L.sheet || 'gerS' }; }, idle = name => { const s = W.sprite(name); return s && s.a.gidle || [0, 1]; };
  const dot = (x, y, w, h, color, a = 1) => { g.globalAlpha = a; g.fillStyle = color; g.fillRect(Math.round(x), Math.round(y), w, h); g.globalAlpha = 1; };
  /* light: three rings, so it's drawn like everything else. The night is multiplied over the picture, and light takes it away */
  const pic = box.querySelector('img'), hole = (x, y, r, a) => { for (const k of [1, .76, .5]) { d.globalAlpha = a * .46; d.beginPath(); d.arc(x, y, r * k, 0, PI * 2); d.fill(); } };
  const glow = (x, y, r, color, a) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, color); q.addColorStop(1, 'transparent'); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; };

  /* who's at a place where there's someone to meet. The ones he's met are written down; the next is whoever the night is about to bring, which is the same however often it's asked; further on, nobody knows yet */
  const folk = {}; { const met = n.met || [], before = i => stops.slice(0, i).filter(s => s.kind === 'encounter').length; let next = null; if (stops[n.at + 1] && stops[n.at + 1].kind === 'encounter') try { next = nights.go(JSON.parse(JSON.stringify(n)), 0).meeting.scene; } catch (e) { /* just a light, then */ } stops.forEach((s, i) => { if (s.kind === 'encounter') { const id = i <= n.at ? met[before(i)] : i === n.at + 1 ? next : null, q = id && scene(id).sprite; if (q && W.sprite(q)) folk[i] = q; } }); }
  /* ---------- the stones, a step apart ---------- */
  const stones = []; { let [px, py] = at(-1), left = 0; for (let u = -1; u < H - 1; u += .01) { const [x, y] = at(u); left += Math.hypot(x - px, y - py); px = x; py = y; if (left > 7.5) { left = 0; stones.push([x + (chance(stones.length + 20) - .5) * 2.4, y, u]); } } }
  const t0 = performance.now(), start = n.at < 0 ? -.42 : n.at, intro = fresh && n.at < 0 && !calm ? 1500 : 0; let u = start, car = null, arrived = 0, moving = 0, popped = 0;
  const lampAt = i => { const [x, y] = at(i + .5); return [x + side(i) * 13, y + 3]; };

  function draw(now) {
    const t = calm ? 1 : (now - t0) / 1000, seen = intro ? clamp((now - t0) / intro, 0, 1) * H : H, next = n0 + 1, me = car ? [lerp(car[0], car[2], car[4]), lerp(car[1], car[3], car[4])] : at(u), flare = fresh && n0 >= 0 ? Math.max(0, 1 - t * 1.1) : 0; if (Math.floor(seen) > popped && intro) { popped = Math.floor(seen); sound.play(popped === H ? 'set' : 'tap'); }
    const flick = i => calm ? 0 : Math.sin(t * 7 + i * 2.1) * .5 + Math.sin(t * 13.7 + i) * .3;
    /* the dark, and what's lit in it */
    d.globalAlpha = 1; d.fillStyle = NIGHT; d.fillRect(0, 0, wide, tall); d.fillStyle = '#fff4e2'; hole(me[0], me[1] - 12, 46 + flick(0), .9);
    for (let i = -1; i < H - 1; i++) if (i + .5 < u) hole(...lampAt(i), 28 + flick(i), .7);
    stops.forEach((s, i) => { if (seen < i + .6) return; const [x, y] = place(i); if (i <= n0) hole(X(i), y - 8, 34 + flare * (i === n0 ? 26 : 0), .7); else hole(x, y - (last(i) ? 34 : 14), last(i) ? 54 + flick(i) * 2 : i === next ? 36 + flick(i) : 22, i === next ? .85 : last(i) ? .6 : .42); });
    g.setTransform(K, 0, 0, K, 0, 0); g.imageSmoothingEnabled = false; g.clearRect(0, 0, wide, tall);
    if (pic && pic.naturalWidth) { const q = Math.max(wide / pic.naturalWidth, tall / pic.naturalHeight), w = pic.naturalWidth * q, h = pic.naturalHeight * q; g.drawImage(pic, (wide - w) / 2, (tall - h) / 2, w, h); } g.globalCompositeOperation = 'multiply'; g.drawImage(dark, 0, 0); g.globalCompositeOperation = 'source-over';
    /* the trail. What's behind him glows; on what's next, the light runs ahead */
    for (const [x, y, v] of stones) { if (v > seen - 1) continue; const lit = v <= u, on = v > n0 && v < next, run = !calm && on && !lit ? Math.max(0, 1 - Math.abs((t * .9 % 1.4) - (v - n0)) * 6) : 0; dot(x - 3, y + 1, 6, 3, '#120816', .55); dot(x - 3, y - 1, 6, 3, lit ? '#ffd27a' : STONE, lit ? 1 : on ? .85 : .5); dot(x - 2, y - 1, 4, 1, lit || run ? '#fff6d0' : '#fff', lit ? 1 : on ? .35 + run * .65 : .2); if (run > .2) dot(x - 3, y - 1, 6, 3, '#ffd27a', run); }
    /* the lamps between the stops: he lights each as he goes by */
    for (let i = -1; i < H - 1; i++) { if (seen < i + 1.4) continue; const [x, y] = lampAt(i), on = i + .5 < u; dot(x, y - 14, 1, 15, '#2a1a22'); dot(x - 2, y - 19, 5, 6, '#2a1a22'); dot(x - 1, y - 18, 3, 4, on ? '#fff0b0' : '#5a4a5c'); if (on) glow(x + .5, y - 16, 15 + flick(i) * 2, '#ffb84d', .55); }
    if (car) { const [a, b, e, f] = car; g.strokeStyle = '#d4f6ff'; g.lineWidth = 1; g.beginPath(); g.moveTo(a, b - 40); g.quadraticCurveTo((a + e) / 2, (b + f) / 2 - 34, e, f - 40); g.stroke(); }
    const bits = []; stops.forEach((s, i) => bits.push([place(i)[1] - 3, () => stop(s, i, t, seen, next, flare)])); bits.push([me[1], () => timmy(me, t)]); bits.sort((a, b) => a[0] - b[0]).forEach(b => b[1]());
    /* what's in the air */
    if (!calm) for (let i = 0; i < 26; i++) { const a = chance(i + 40), b = chance(i + 90), q = 1 + chance(i + 7), x = ((a * wide + vx * t * q + Math.sin(t * q + i) * 5) % wide + wide) % wide, y = ((b * tall + vy * t * q) % tall + tall) % tall, e = size * q * .6; dot(x, y, e, e, AIR[i % AIR.length], .25 + .5 * Math.abs(Math.sin(t * q * 1.3 + i))); }
    if (arrived) { const k = (now - arrived) / 340; if (k < 1) { g.strokeStyle = '#fff3cf'; g.lineWidth = 5 * (1 - k); g.globalAlpha = 1 - k; g.beginPath(); g.arc(me[0], me[1] - 10, 8 + k * 60, 0, PI * 2); g.stroke(); g.globalAlpha = 1; } }
  }
  const n0 = n.at;
  function stop(s, i, t, seen, next, flare) {
    const born = clamp((seen - i - .3) * 1.6, 0, 1); if (!born) return; const pop = intro && born < 1 ? 1 + Math.sin(born * PI) * .25 : 1, been = i <= n0, [x, y] = place(i), how = been || i === next || last(i) ? '' : 'dim', out = side(i) > 0, beat = k => calm ? 0 : Math.floor(t * k + i), k = born * pop;
    if (s.side) for (let j = 0; j < 2; j++) { const q = calm ? .4 + j * .4 : (t * .45 + j / 2) % 1; g.strokeStyle = '#d4f6ff'; g.globalAlpha = 1 - q; g.lineWidth = 1.5; g.beginPath(); g.ellipse(x, y - 1, 12 + q * 34, 5 + q * 13, 0, 0, PI * 2); g.stroke(); g.globalAlpha = 1; }
    if (bent(s, i)) return fog(x, y - 12, t, i);
    g.fillStyle = 'rgba(10,4,14,.5)'; g.beginPath(); g.ellipse(x, y, (last(i) ? 42 : 25) * k, last(i) ? 8 : 5, 0, 0, PI * 2); g.fill();
    if (s.kind === 'boss' || s.kind === 'tough' && !been) {
      const L = looks(s.kind === 'boss' ? boss : tough(i)), [a, m] = idle(L.big), f = a + beat(6) % m, size = W.sprite(L.big), big = s.kind === 'boss' ? 88 : 50, fit = size ? big / Math.max(size.f[0][3], size.f[0][2] * .92) : .5, stir = i === next && !calm ? Math.sin(t * 3) * .03 : 0;
      if (s.kind === 'boss') glow(x, y - 34, 62, '#ff3b4e', .2 + (calm ? 0 : .1 * Math.sin(t * 2.2)) + (i === next ? .12 : 0)); put(L.big, f, x, y, fit * k, { map: L.map, how, flip: !out, sy: 1 + stir });
    } else if (s.kind === 'camp') { put('camp', beat(7) % 4, x + 2, y, .56 * k, { how }); glow(x - 3, y - 7, 24, '#ff9a3c', how ? .25 : .5); }
    else if (s.kind === 'peddler') { put('snail', been ? 0 : beat(3) % 4, x, y, .58 * k, { how, flip: !out }); if (!how) glow(x + 5, y - 14, 20, '#ffd27a', .3); }
    else if (s.kind === 'encounter') { const who = folk[i], f = who && W.sprite(who).f, fit = who ? Math.min(.66, 44 / Math.max(f[0][3], f[0][2])) : 0; if (who) { put(who, been ? 0 : beat(3) % Math.min(4, f.length), x, y, fit * k); glow(x + 12, y - 12, 18, '#ffd27a', .5); } else { dot(x, y - 25, 1, 26, '#2a1a22'); dot(x - 7, y - 25, 8, 1, '#2a1a22'); dot(x - 10, y - 23, 7, 9, '#2a1a22'); dot(x - 9, y - 21, 5, 6, '#fff0b0'); glow(x - 6, y - 18, 22, '#ffd27a', .7); } }
    else if (!been) (s.who || [small]).forEach((id, j, l) => { const L = looks(id), w = l.length > 1 ? 20 : 0, jump = i === next && !calm ? Math.abs(Math.sin(t * 5 + j * 1.3)) * 3 : 0; put(L.baby, (beat(5) + j) % 4, x + (j - (l.length - 1) / 2) * w, y - jump + (j % 2) * 3, (l.length > 1 ? .8 : 1.05) * k, { map: L.map, how, flip: !out }); });
    if (been && ['germ', 'tough'].includes(s.kind)) for (let j = 0; j < 7; j++) { const fx = x + (chance(i * 9 + j) - .5) * 44, fy = y + (chance(i * 5 + j + 3) - .5) * 9, up = i === n0 ? clamp(1.6 - flare * 2 - j * .06, 0, 1) : 1, h = Math.round(7 * up); dot(fx, fy - h, 1, h, '#4fae6a'); if (up > .5) { dot(fx - 1, fy - h - 2, 3, 3, ['#ffe08a', '#ff9ac0', '#fff6e6'][j % 3]); dot(fx, fy - h - 1, 1, 1, '#e08a3a'); } }      // cleared: it's a garden now
    if (s.bleeding && !been) { const q = calm ? 1 : .75 + .25 * Math.sin(t * 4); glow(X(i), y - 2, 17, '#ff2a40', .8 * q); for (let j = 0; j < 3; j++) dot(X(i) - 6 + j * 5, y - 6 + (j % 2) * 3, 3, 4, j % 2 ? '#ff9a9a' : '#e4344a', q); }
    if (i === next && !moving && !arrived) { const top = y - (last(i) ? 98 : s.kind === 'tough' ? 60 : 46) + (calm ? 0 : Math.round(Math.sin(t * 5) * 2.4)); for (let j = 0; j < 5; j++) { dot(x - 5 + j, top - 1 + j, 12 - j * 2, 1, '#241430'); dot(x - 4 + j, top - 2 + j, 10 - j * 2, 1, '#ffc24a'); } }
  }
  function fog(x, y, t, i) { for (let j = 0; j < 7; j++) { const a = j * .9 + i, r = 11 + (j % 3) * 3; g.globalAlpha = .5; g.fillStyle = j % 2 ? '#6f7a9c' : '#4b5478'; g.beginPath(); g.arc(Math.round(x + Math.cos(a) * 16 + (calm ? 0 : Math.sin(t * .8 + j) * 3)), Math.round(y + Math.sin(a) * 6), r, 0, PI * 2); g.fill(); } g.globalAlpha = 1; g.fillStyle = '#e6ebff'; g.font = '30px ' + getComputedStyle(box).getPropertyValue('--pix'); g.textAlign = 'center'; g.fillText('?', x, y + 8); }
  function timmy([x, y], t) {
    if (car) { put('cablecar', calm ? 0 : Math.floor(t * 5) % 4, x, y - 36, .7); put('tims', 14 + Math.floor(t * 4) % 2, x, y - 3, .8); return; }
    const hop = moving ? Math.abs(Math.sin(t * 13)) * 2.5 : 0, right = moving && at(u + .05)[0] > x; g.fillStyle = 'rgba(10,4,14,.5)'; g.beginPath(); g.ellipse(x, y + 2, 11, 4, 0, 0, PI * 2); g.fill(); glow(x, y - 14, 34, '#ffe2a0', .34);
    put('tims', moving ? Math.floor(t * 13) % 6 : calm || t % 5 < 4 ? 12 + (calm ? 0 : Math.floor(t * 2) % 2) : 14 + Math.floor(t * 6) % 2, x, y + 2 - hop, 1.05, { flip: right });
    if (moving) for (let j = 1; j < 5; j++) { const [px, py] = at(Math.max(start, u - j * .05)); dot(px + Math.sin(j * 9 + t * 20) * 3, py - j * 1.4, 3, 3, '#ffe9bd', .5 - j * .1); }
  }
  let seenAt = -99; (function tick(now) { if (!c.isConnected) return; if (now - seenAt > 30 || calm) { seenAt = now; draw(now); } if (!calm) requestAnimationFrame(tick); })(performance.now()); if (calm && pic && !pic.complete) pic.onload = () => draw(0);

  /* the phone was turned: laid out again */
  const was0 = box.clientWidth + ' ' + box.clientHeight, turned = new ResizeObserver(() => { if (!c.isConnected) return turned.disconnect(); if (box.clientWidth && was0 !== box.clientWidth + ' ' + box.clientHeight && !moving && !car && !arrived) { turned.disconnect(); again(); } }); turned.observe(box);

  /* he goes. The body of the sheet follows him when the map is taller than it */
  const walk = k => new Promise(done => {
    if (calm) return done(); const body = box.parentNode, to = n0 + 1 + k, long = k ? 1500 : 1050, [a, b] = at(n0 < 0 ? start : n0), [e, f] = at(to); let gone = 0, was = performance.now(); if (k) car = [a, b, e, f, 0]; else moving = 1;
    const follow = body.scrollHeight > body.clientHeight + 4, from = body.scrollTop, want = box.offsetTop + Y(to) * z - body.clientHeight * .55;
    (function go(now) { if (!c.isConnected) return done(); gone = Math.min(1, gone + Math.min(80, now - was) * W.pace / long); was = now; const q = ease(gone); if (car) car[4] = q; else u = lerp(start, to, q); if (follow) body.scrollTop = lerp(from, want, q); if (gone < 1) return requestAnimationFrame(go); moving = 0; arrived = now; if (car) { car = null; u = to; } W.later(done, 260 / W.pace); })(was);
  });
  return { walk, spots: stops.map((_, i) => { const [x, y] = place(i), w = last(i) ? 100 : 76, h = last(i) ? 92 : ROW - 4; return [x / wide, (y - h / 2 + 4) / tall, w / wide, h / tall].map(v => v * 100); }) };
}
module.exports = { trail, high };
