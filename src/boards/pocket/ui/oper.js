/* Where going down starts (tonight.js): an operatory at night. Whoever Timmy is going to see is in the chair, he's on the tray in what's been picked with whoever comes along, and every place is an X-ray film on the light box under them,
   lit when it's open. One canvas in big pixels behind the page's own buttons: he stands on the bottom of .dp-stand, and a film is on its button in .dp-rope, wherever the page puts those. While it's up the practice behind it isn't
   drawn. Its pictures: tools/pocket/bake/oper.js and films.py. In more.js.

     opening   dark; the light over the chair swings in and is switched on, the films come on one after another, he drops onto the tray
     place     the chair spins round, and somebody else is in it
     go        he finds the switch of the magic headlamp. Its light makes him very, very small (docs/boards/game/OUTLINE.md). He jumps, a spark by now, and he's gone in at the patient's smile; the picture closes on it, and there's only his light, going down.
               Nobody's mouth opens: Sam, 2026-12-30, "Lets just have their faces look normal"
   A tap or a key and either is over. With reduced motion there's none of it: one still picture, drawn again when something changes. */
'use strict';
const WEAR = require('../world/wear.js'), LOOK = require('../world/looks.js'), HEADS = require('../world/heads.js'), { REGIONS } = require('../data/regions.js');
const PI2 = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), span = (t, a, b) => clamp((t - a) / (b - a)), out = t => 1 - (1 - t) ** 3, inOut = t => t < .5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2, mix = (a, b, t) => a + (b - a) * t, rnd = (a, b) => a + Math.random() * (b - a);
/* where things are in their pictures. ROOM: under the middle of the window wall, level with the tray's top. The lamp's seven: straight, lit, and where it hangs on its way in */
const ROOM = [320, 280], CHAIR = [152, 140, 76, 78, 47], LAMP = [176, 150, 82, 116], TRAY = [0, 150, 256, 62, 128, 30], TIM = [100, 84, 56, 76], FILM = [56, 42], SCREEN = [92, 116], LIP = 22, MOUTH = { gumwood: 8, enamel: 6, canals: 6, bridgeworks: 7, papilla: 6, redline: 6, fair: 12, finale: 8 }, DRAWERS = [480, 240, 50, 58];
/* his scarf's color as it's baked, and in each kit (mats.js, by ramp) */
const RAMP = { 3: '0d2a3a12424d176160218474 36a7895fc7a096e2bdd2f7dc', 44: '142a581f4a882f74b84fa3dc7fcaf0b3e6fae0f8ffffffff', 52: '2d235848397c68559f8c78bdb19fd5d2c5e8ece5f6ffffff', 21: '40133374203fa83547d5534ff07a62ffa381ffc9a6ffecd2', 19: '0f3035175043257549449a4c76bd54acdb69d9f08ff7ffcc', 88: '45183a772d3cad4b39db7038f59a48ffc168ffe296fff7cc' };
const shades = k => RAMP[k].replace(' ', '').match(/.{6}/g).map(c => parseInt(c, 16)), GOLD = ['#fff3cf', '#ffc861', '#ff9a3c'], MAGIC = ['#ffffff', '#bff4ff', '#ffe58a', '#8fe6ff'];
const col = id => { const i = REGIONS.findIndex(r => r.id === id); return i < 0 ? REGIONS.length : i; };
const make = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
const kept = {}, picture = src => kept[src] || (kept[src] = new Promise(f => { const i = new Image(); i.onload = () => f(i); i.onerror = () => { delete kept[src]; f(null); }; i.src = src; }));

let up = null;      // the one there is
/* o: { W, url, sound, key } */
function stage(o) {
  const { W, url, sound } = o, calm = W.calm, cv = make(1, 1), top = cv.getContext('2d'), scene = make(1, 1), g = scene.getContext('2d'), night = make(1, 1), ng = night.getContext('2d'), play = (...a) => sound && sound.play(...a);
  cv.className = 'dp-stage'; cv.setAttribute('aria-hidden', 'true');
  let host = null, floor = null, rope = null, films = [], S = 1, w = 0, h = 0, last = 0, now = 0, T = -1, raf = 0, dead = false, here = null, next = null, bits = [], kit = 'student', pal = null, hop = 0, L = -1, then = null, away = 0, ears = null, done = {}, since = 0, dirty = 2, glad = 0, wink = 2, tray = 0, trayv = 0, quake = 0;
  const art = {}, figures = {}, once = (k, when, f) => { if (!done[k] && (L < 0 ? T : L) >= when) { done[k] = 1; f(); } };
  for (const [k, n] of [['room', 'oper'], ['bits', 'oper-bits'], ['tim', 'oper-tim'], ['films', 'films']]) picture(url(n + '.webp')).then(i => { art[k] = i; dirty = 3; });

  /* ---------- who's standing there ---------- */
  function hat(q, x, y, a) { const K = WEAR.KITS[kit]; if (!K) return; const z = W.sprite('hats').f[K.hat]; q.save(); q.translate(x, y); q.rotate(a); q.drawImage(W.still('hats', K.hat, { canvas: true, amb: .4, tag: 'st' }), -z[4], -z[5]); q.restore(); }
  function him(i) {
    const k = kit + i; if (figures[k]) return figures[k]; const s = W.sprite('timA'), K = WEAR.KITS[kit]; if (!s) return null; const f = s.a.idle[0] + i % s.a.idle[1], r = s.f[f], c = make(r[2] + 40, r[3] + 40), q = c.getContext('2d'), head = HEADS.idle[i % s.a.idle[1]];
    q.drawImage(W.still('timA', f, { canvas: true, map: K ? [[3, K.ramp]] : null, amb: .36, tag: 'st' + kit }), 20, 40); hat(q, 20 + r[4] + head[0], 40 + r[5] - head[1], 0); return figures[k] = { c, x: 20 + r[4], y: 40 + r[5] };
  }
  /* him and the switch: a hand up, on it, the click, how it feels, and holding on to himself */
  function lit(i) {
    const k = kit + 'L' + i; if (figures[k]) return figures[k]; if (!art.tim) return him(0); const [fw, fh, x, y] = TIM, c = make(fw, fh + 24), q = c.getContext('2d'), K = WEAR.KITS[kit]; q.drawImage(art.tim, i * fw, 0, fw, fh, 0, 24, fw, fh);
    if (K) { const from = shades(3), to = shades(K.ramp), d = q.getImageData(0, 0, fw, fh + 24), a = d.data; for (let j = 0; j < a.length; j += 4) { const n = a[j + 3] ? from.indexOf(a[j] << 16 | a[j + 1] << 8 | a[j + 2]) : -1; if (n >= 0) { a[j] = to[n] >> 16; a[j + 1] = to[n] >> 8 & 255; a[j + 2] = to[n] & 255; } } q.putImageData(d, 0, 0); }
    hat(q, x + 4, 24 + y - [48, 48, 45, 53, 44][i], 0); return figures[k] = { c, x, y: 24 + y };
  }
  function friend(i) { const n = WEAR.sheet(pal), s = n && W.sprite(n); if (!s) return null; const r = s.f[i % s.f.length]; return { c: W.still(n, i % s.f.length, { canvas: true, map: LOOK.of(pal).map, amb: .36, tag: 'st' + pal }), x: r[4], y: r[5] }; }
  function put(c, f, x, y, sx = 1, sy = 1) { if (!f) return; c.save(); c.translate(Math.round(x), Math.round(y)); c.scale(sx, sy); c.drawImage(f.c, -f.x, -f.y); c.restore(); }

  /* ---------- light and sparks ---------- */
  function burst(x, y, n, colors = GOLD, fast = 90, more = {}) { if (calm) return; for (let i = 0; i < n; i++) { const a = rnd(0, PI2), v = rnd(.25, 1) * fast; bits.push({ x, y, u: Math.cos(a) * v, v: Math.sin(a) * v - fast * .2, t: 0, d: rnd(.5, 1.2), c: colors[i % colors.length], s: Math.random() < .3 ? 2 : 1, g: 70, ...more }); } }
  function glow(c, x, y, r, color, a) { if (r <= 0 || a <= 0) return; const q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, color); q.addColorStop(1, color.slice(0, 7) + '00'); c.globalAlpha = Math.min(1, a); c.fillStyle = q; c.fillRect(x - r, y - r, r * 2, r * 2); c.globalAlpha = 1; }
  function ring(c, x, y, r, a, l, color) { if (r <= 0 || a <= 0) return; c.globalAlpha = Math.min(1, a); c.strokeStyle = color; c.lineWidth = l; c.beginPath(); c.arc(x, y, r, 0, PI2); c.stroke(); c.globalAlpha = 1; }
  const add = (c, f) => { c.globalCompositeOperation = 'lighter'; f(); c.globalCompositeOperation = 'source-over'; };

  function size() {
    const a = host.clientWidth, b = host.clientHeight, d = Math.min(3, devicePixelRatio || 1); if (!a || !b) return false; let k = Math.max(1, Math.round(b * d / (a > b ? 300 : 405))); while (a * d / k > 880) k++; S = k / d; const x = Math.ceil(a / S), y = Math.ceil(b / S);
    if (x !== w || y !== h) { for (const c of [cv, scene, night]) { c.width = x; c.height = y; } w = x; h = y; cv.style.width = w * S + 'px'; cv.style.height = h * S + 'px'; host.style.setProperty('--S', S); dirty = 3; } return true;
  }
  /* where something on the page is, in the picture's own pixels */
  const spot = (el, fx = .5, fy = .5) => { const r = el.getBoundingClientRect(), p = host.getBoundingClientRect(); return [(r.left - p.left + r.width * fx) / S, (r.top - p.top + r.height * fy) / S]; };
  /* where it all stands: the patient's middle, the tray's top, his feet and where they'd jump to */
  function set() { const [cx, by] = floor ? spot(floor, .5, 1) : [w / 2, h * .5], px = Math.round(cx + 15), y = Math.round(by - LIP); return { px, y, him: px - 70, pal: px + 62, lamp: Math.max(y - 141, 4), mouth: [px + 3, y - CHAIR[4] + (MOUTH[here && here.id] || 5)] }; }

  /* ---------- the room ---------- */
  const SWING = [0, 0, -.5, -.25, .25, .5, .8];
  function room(P, dt) {
    const opening = T >= 0, on = opening ? T > .78 && !(T > .86 && T < .9) : 1, x0 = P.px - 22 - ROOM[0], y0 = P.y - ROOM[1], a = opening && T < 2 ? 1.05 * Math.cos((T - .2) * 5.2) * Math.exp(-(T - .2) * 2.6) : 0, lampX = P.px + (opening ? (1 - out(span(T, .16, .62))) * 150 : 0);
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.imageSmoothingEnabled = false; g.fillStyle = '#2c2e63'; g.fillRect(0, 0, w, h);
    if (art.room) { const i = art.room; if (y0 > 0) g.drawImage(i, 0, 0, 640, 60, x0, y0 - 60, 640, 60); if (y0 > 60) g.drawImage(i, 0, 0, 640, 60, x0, y0 - 120, 640, 60); if (x0 > 0) g.drawImage(i, 300, 0, 30, 340, 0, y0, x0 + 1, 340); g.drawImage(i, x0, y0); }
    /* on the screen: the film that's picked, and a line going across it */
    { const [sx, sy] = [P.px - 22 + SCREEN[0], P.y - SCREEN[1]], Q = here && films.find(f => f.id === here.id); if (art.films && here) { g.save(); g.beginPath(); g.rect(sx - 30, sy - 23, 60, 42); g.clip(); g.drawImage(art.films, col(here.id) * 56, Q && Q.told ? 42 : 0, 56, 42, sx - 28, sy - 23, 56, 42); const u = calm ? 40 : now * 26 % 74; add(g, () => { g.fillStyle = '#8ff5dc'; g.globalAlpha = .28; g.fillRect(sx - 34 + u | 0, sy - 23, 2, 42); g.globalAlpha = 1; }); g.restore(); } }
    /* the night in it, and what the lights make of that */
    ng.globalCompositeOperation = 'source-over'; ng.globalAlpha = 1; ng.fillStyle = on ? '#8d86cf' : '#252357'; ng.fillRect(0, 0, w, h); ng.globalCompositeOperation = 'lighter'; const beat = calm ? 1 : .97 + .03 * Math.sin(now * 5.3);
    if (on) { glow(ng, P.px, P.y - 44, 150 * beat, '#ffdf9e', .95); glow(ng, P.him, P.y - 24, 74, '#ffd9a0', .5); } glow(ng, P.px - 22 + SCREEN[0], P.y - SCREEN[1], 60, '#8fd8ff', .5); if (floor) glow(ng, spot(floor)[0], P.y + 34, 130, '#cfe6ff', .55 * films.reduce((n, f) => n + f.on2, 0) / Math.max(1, films.length)); if (L >= 0) glow(ng, ...lampAt(P), 200 * span(L, .5, .62), '#cfeeff', .8);
    g.globalCompositeOperation = 'multiply'; g.drawImage(night, 0, 0); g.globalCompositeOperation = 'source-over';
    beam(P, lampX, on, .6, beat); chair(P, on, dt); beam(P, lampX, on, .13, beat);
    /* the light over it */
    if (art.bits) {
      const near = i => Math.abs(SWING[i] - a), f = Math.abs(a) < .12 ? on ? 1 : 0 : [2, 3, 4, 5, 6].reduce((m, i) => near(i) < near(m) ? i : m, 4), [lw, lh, lx, ly] = LAMP; let yy = P.lamp; if (L >= 0) yy -= inOut(span(L, 1, 1.5)) * 70; const top0 = Math.round(yy - ly);
      if (top0 > 0) g.drawImage(art.bits, f * lw, 0, lw, 1, Math.round(lampX - lx), 0, lw, top0); g.drawImage(art.bits, f * lw, 0, lw, lh, Math.round(lampX - lx), top0, lw, lh);
    }
  }
  /* what comes out of it: most of it behind them, and a little on them */
  function beam(P, x, on, k, beat) {
    if (!on || L >= .9) return; const y = P.lamp, opening = T >= 0; if (opening) k *= 1 + 1.6 * Math.exp(-(T - .78) * 6); k *= beat;
    add(g, () => { const q = g.createLinearGradient(0, y + 6, 0, P.y + 6); q.addColorStop(0, 'rgba(255,236,190,.42)'); q.addColorStop(1, 'rgba(255,214,140,.03)'); g.fillStyle = q; for (const s of [0, 9]) { g.globalAlpha = Math.min(1, s ? k * .5 : k); g.beginPath(); g.moveTo(x - 34 + s, y + 8); g.lineTo(x + 34 - s, y + 8); g.lineTo(P.px + 78 - s * 2, P.y + 6); g.lineTo(P.px - 78 + s * 2, P.y + 6); g.fill(); } g.globalAlpha = 1; if (k < .3) return; glow(g, x, y + 6, 56, '#fff1c8', .4 * k); if (!calm) for (let i = 0; i < 14; i++) { const u = (i * .137 + now * .02 * (1 + i % 3)) % 1, a = P.px + Math.sin(i * 9.1 + now * .3) * (30 + u * 36); g.globalAlpha = .5 * Math.sin(u * Math.PI); g.fillStyle = '#fff3cf'; g.fillRect(a | 0, y + 12 + u * (P.y - y) | 0, 1, 1); } g.globalAlpha = 1; });
  }
  /* the chair, and whoever is in it. Another place is a turn of it: gone thin, and round again with somebody else */
  function chair(P, on, dt) {
    let who = here, sx = 1; if (next && next.img) { next.t += calm ? 9 : dt / .46; const t = clamp(next.t); if (t >= .5 && !next.said) { next.said = 1; play('land'); burst(P.px, P.y - 40, 16, GOLD, 100); } if (t >= .5) { who = next; } sx = Math.max(.06, Math.abs(Math.cos(inOut(t) * Math.PI))); if (t > .5) sx *= 1 + Math.sin(span(t, .5, 1) * Math.PI) * .1; if (next.t >= 1) { here = next; next = null; glad = .9; } }
    if (!who || !who.img) return; const [cw, ch, cx, cy, lift] = CHAIR, rise = T >= 0 ? (1 - out(span(T, .95, 1.5))) * 16 : 0; wink -= dt; if (wink < -.14) wink = rnd(1.8, 4.6); glad = Math.max(0, glad - dt);
    const f = L >= 0 ? L > JUMP ? 2 : L > CLICK ? 3 : 0 : glad ? 2 : wink < 0 && !calm ? 1 : 0, breath = calm || L >= 0 ? 0 : Math.round(Math.sin(now * 1.7) * .7);
    const x = P.px, y = P.y - lift + Math.round(rise) + breath; g.save(); g.translate(x, y); g.scale(sx, 1); if (!on) g.filter = 'brightness(.3) saturate(.7)'; g.drawImage(who.img, f * cw, 0, cw, ch, -cx, -cy, cw, ch); g.restore();
  }
  function table(P) {
    if (!art.bits) return; const [x, y, tw, th, tx, ty] = TRAY, dark = T >= 0 && T < .78; g.save(); if (dark) g.filter = 'brightness(.3)'; g.fillStyle = 'rgba(16,12,44,.42)'; g.fillRect(P.px - 118, P.y + 14 + tray, 236, 9); g.drawImage(art.bits, x, y, tw, th, P.px - tx, Math.round(P.y - ty + tray + 8), tw, th); g.restore();
  }
  /* the light box, as wide as the page has it, and its films */
  function box(dt) {
    if (!rope || !films.length) return; const [x0, y0] = spot(rope, 0, 0), [x1, y1] = spot(rope, 1, 1), X = Math.round(x0), W1 = Math.round(x1 - x0), Y = Math.round(y0), H = Math.max(10, Math.round(y1 - y0)), fh = FILM[1];
    const plate = (x, y, a, b, c) => { g.fillStyle = c; g.fillRect(x, y, a, b); };
    plate(X, Y - 6, W1, H + 12, '#141036'); plate(X, Y - 5, W1, 2, '#c9d4ea'); plate(X, Y - 3, W1, 3, '#8b97bd'); plate(X, Y, W1, fh + 7, '#1b1a44'); plate(X, Y + fh + 7, W1, 2, '#6f7aa6'); plate(X, Y + fh + 9, W1, H, '#262453'); plate(X, Y + fh + 9, W1, 1, '#141036'); if ((L >= 0 || T >= 0) && art.room) { const [dx, dy, dw, dh] = DRAWERS; for (let v = Y + H; v < h; v += dh) for (let u = X - 8; u < x1; u += dw) g.drawImage(art.room, dx, dy, dw, dh, u, v, dw, dh); }
    for (const F of films) {
      if (!F.el.isConnected) continue; const r = F.el.getBoundingClientRect(), p = host.getBoundingClientRect(), a = Math.round((r.left - p.left) / S), b = Math.round((r.right - p.left) / S), x = Math.round((a + b) / 2 - 28); if (b < X - 8 || a > x1 + 8) continue;
      const want = F.shut ? 0 : 1; F.on2 = calm || T < 0 ? want : want * span(T, F.at, F.at + .05) * (T > F.at + .09 && T < F.at + .13 ? .25 : 1); F.pop += ((F.on ? 1 : 0) - F.pop) * (calm ? 1 : Math.min(1, dt * 12)); F.shake = Math.max(0, F.shake - dt * 2.4);
      const y = Math.round(Y + 4 - F.pop * 3), sh = Math.round(Math.sin(F.shake * 26) * F.shake * 5), v = F.on2;
      plate(a + 1, Y + 1, b - a - 2, fh + 5, '#23224f'); if (v > 0) { g.globalAlpha = v; plate(a + 1, Y + 1, b - a - 2, fh + 5, F.on ? '#fff6dc' : '#c4dcf5'); plate(a + 1, Y + 1, b - a - 2, 1, '#ffffff'); g.globalAlpha = 1; }
      if (art.films) { plate(x + sh + 1, y + 2, 56, fh, 'rgba(20,16,54,.45)'); g.globalAlpha = v > .5 ? 1 : .32; g.drawImage(art.films, col(F.id) * 56, F.told ? 42 : 0, 56, 42, x + sh, y, 56, 42); g.globalAlpha = 1; }
      plate(x + 22 + sh, y - 3, 12, 5, '#141036'); plate(x + 23 + sh, y - 2, 10, 3, '#dfe6f5');
      if (F.on) { const u = calm ? 1 : .8 + .2 * Math.sin(now * 5); g.globalAlpha = u; for (const [i, c] of [[2, '#141036'], [1, '#ffc861'], [0, '#ffe9b0']]) { g.strokeStyle = c; g.lineWidth = 1; g.strokeRect(x - i - .5, y - i - .5, 57 + i * 2, 43 + i * 2); } g.globalAlpha = 1; }
      if (F.told) { const cx = x + 47, cy = y + 33; g.fillStyle = '#141036'; g.beginPath(); g.arc(cx, cy, 8, 0, PI2); g.fill(); g.fillStyle = '#36c79f'; g.beginPath(); g.arc(cx, cy, 6.6, 0, PI2); g.fill(); g.fillStyle = '#ffffff'; for (const [i, j] of [[-4, 0], [-3, 1], [-2, 2], [-1, 1], [0, 0], [1, -1], [2, -2], [3, -3]]) g.fillRect(cx + i | 0, cy + j | 0, 1, 3); }
      if (F.shut) { const cx = x + 28 + sh, cy = y + 21; plate(cx - 8, cy - 2, 16, 13, '#141036'); plate(cx - 7, cy - 1, 14, 11, '#d9a441'); plate(cx - 7, cy - 1, 14, 2, '#ffd98a'); plate(cx - 1, cy + 2, 2, 5, '#4a2c14'); g.strokeStyle = '#141036'; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy - 2, 5, Math.PI, 0); g.stroke(); g.strokeStyle = '#c9d4ea'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy - 2, 5, Math.PI, 0); g.stroke(); }
      if (v > .5) add(g, () => glow(g, x + 28, y + 21, F.on ? 58 : 44, F.on ? '#ffe3a0' : '#9cc8ff', F.on ? .3 : .12));
    }
  }

  /* ---------- him, and the way in ---------- */
  const FEET = 1.5, END = 2.2, CLICK = .5, JUMP = 1.62, IN = 2.16, GONE = 3.05;
  const lampAt = P => [P.him + 9, P.y - 38];
  const small = () => { let k = 1; for (const [t, v] of [[.72, .74], [.96, .52], [1.2, .34]]) { const q = span(L, t, t + .16); k = mix(k, v, q) * (1 + Math.sin(q * Math.PI) * .22); } return k; };
  function people(P, c) {
    const opening = T >= 0, t = opening ? span(T, FEET - .28, FEET) : 1, age = now - since, sq = t < 1 || calm ? 0 : Math.sin(clamp(age / .22) * Math.PI) * (since ? 1 : 0), base = P.y + tray; if (t <= 0) return; const j = Math.sin(clamp(hop) * Math.PI) * 15;
    const shade = (x, r, a) => { c.globalAlpha = a; c.fillStyle = '#0c0820'; c.beginPath(); c.ellipse(x, base + 1, r, 3.4, 0, 0, PI2); c.fill(); c.globalAlpha = 1; };
    if (pal) { const p = opening ? span(T, FEET + .05, FEET + .35) : 1; if (p > 0) { const x = P.pal + (1 - p) * 50, b = (p < 1 ? Math.sin(p * Math.PI) * 26 : 0) + j * .8 + (L > .5 && L < JUMP ? Math.abs(Math.sin(L * 11)) * 8 : 0); shade(x, 13, .4); put(c, friend(calm ? 0 : b > 3 ? 2 : (now * 1.8 | 0) % 2), x, base - b); } }
    if (L < 0) { shade(P.him, 23 - j * .5, .5 * t); return put(c, him(calm ? 0 : now * 7 | 0), P.him, base - (1 - t * t) * (P.y + 80) - j, 1 + sq * .14, 1 - sq * .17); }
    if (L >= JUMP) return; const k = small(), f = L < .26 ? 0 : L < CLICK ? 1 : L < .68 ? 2 : (L * 8 | 0) % 3 ? 3 : 4; shade(P.him, 23 * k, .5); if (L > CLICK && L < .62) { c.save(); c.filter = 'brightness(1.8)'; }
    put(c, lit(f), P.him + (L > .68 ? Math.sin(L * 60) * k : 0), base, k * (L > CLICK && L < .62 ? 1.08 : 1), k * (L > CLICK && L < .62 ? .94 : 1)); if (L > CLICK && L < .62) c.restore();
  }
  /* the light of it: rings going in, not out, because it's him that's getting smaller */
  function magic(P, c) {
    if (L < CLICK) return; const k = L < JUMP ? small() : .2, x = P.him + 9 * k, y = P.y - 38 * k; if (L >= JUMP) return;
    add(c, () => {
      const a = L - CLICK; glow(c, x, y, 30 + 120 * Math.exp(-a * 7), '#d8f6ff', .8 * Math.exp(-a * 7) + .3); c.save(); c.translate(x, y); c.rotate(a * 1.3); c.fillStyle = '#dff8ff'; for (let i = 0; i < 10; i++) { c.rotate(PI2 / 10); c.globalAlpha = .13 * (1 - span(L, 1.3, JUMP)) * (i % 2 ? 1 : .6); c.beginPath(); c.moveTo(0, 0); c.lineTo(-9, -190); c.lineTo(9, -190); c.fill(); } c.restore(); c.globalAlpha = 1;
      for (let i = 0; i < 6; i++) { const q = span(L, .6 + i * .14, 1.05 + i * .14); if (q > 0 && q < 1) ring(c, P.him, P.y - 24 * k, (1 - inOut(q)) * 92 + 7 * k, Math.sin(q * Math.PI) * .85, i % 2 ? 1 : 2, MAGIC[1 + i % 3]); }
    });
    /* where he was, a moment ago */
    for (const [t, v] of [[.72, 1], [.96, .74], [1.2, .52]]) { const q = span(L, t, t + .34); if (q > 0 && q < 1) { c.globalAlpha = .4 * (1 - q); c.save(); c.filter = 'brightness(2.4) saturate(.3)'; put(c, lit(3), P.him, P.y + tray, v, v); c.restore(); c.globalAlpha = 1; } }
  }
  function flare(P, c) { if (L < CLICK || L >= JUMP) return; const k = small(), x = P.him + 9 * k, y = P.y + tray - 38 * k, a = L - CLICK; add(c, () => { glow(c, x, y, 12 * k + 8, '#ffe9a8', .8); c.fillStyle = '#ffffff'; const n = Math.round((26 * Math.exp(-a * 3) + 6) * (.8 + .2 * Math.sin(L * 40))); c.globalAlpha = .85; c.fillRect(Math.round(x) - n, Math.round(y), n * 2 + 1, 1); c.fillRect(Math.round(x), Math.round(y) - n, 1, n * 2 + 1); c.globalAlpha = 1; }); }
  function script(P) {
    const boom = i => { play('pick', i); quake = 2; burst(P.him, P.y - 20, 16, MAGIC, 90, { g: -30 }); };
    if (T >= 0) {
      once('creak', .16, () => play('door')); once('lamp', .78, () => { play('light'); burst(P.px, P.lamp + 10, 18, GOLD, 90); glad = 0; });
      films.forEach((F, i) => once('f' + i, F.at, () => { if (!F.shut) play('deal', 0, 0, i / films.length * 1.4 - .7); }));
      once('him', FEET, () => { play('land'); trayv = 70; since = now; glad = .8; for (let i = 0; i < 12; i++) bits.push({ x: P.him + rnd(-12, 12), y: P.y - 1, u: rnd(-46, 46), v: rnd(-20, -4), t: 0, d: rnd(.3, .6), c: '#dfe6ff', s: 2, g: 10 }); }); once('pal', FEET + .32, () => { if (pal) { trayv = 40; play('friend'); } }); if (T > END) over();
    }
    if (L >= 0) {
      once('up', .02, () => play('tap')); once('click', CLICK, () => { play('light'); play('pick'); quake = 5; burst(...lampAt(P), 46, MAGIC, 190, { g: 10 }); }); once('s1', .74, () => boom(1)); once('s2', .98, () => boom(3)); once('s3', 1.22, () => boom(5));
      once('jump', JUMP, () => { play('throw'); trayv = 24; burst(P.him, P.y, 14, MAGIC, 70); }); once('in', IN, () => { play('friend'); quake = 3; }); if (L > GONE && then) { const f = then; then = null; f(); }
    }
  }
  /* all of us after him: how near we are, and what's in the middle. First to the two of them, then to the smile, and the picture closes on that */
  function follow(P) {
    if (L < 0) return top.drawImage(scene, 0, 0); const [mx, my] = P.mouth, sw = floor ? spot(floor)[0] * 2 : w, a = inOut(span(L, .1, 1)), near = Math.min(1.5, sw / 142), e = inOut(span(L, 1.6, 2.3)), Z = mix(1, near, a) * mix(1, 1.45, e);
    const fx = mix(mix(w / 2, P.px - 33, a), mx, e), fy = mix(mix(h / 2, P.y - 44, a), my, e), tx = clamp(mix(mix(w / 2, sw / 2, a), w / 2, e * a), w - (w - fx) * Z, fx * Z), ty = clamp(mix(h / 2, h * .44, a), h - (h - fy) * Z, fy * Z), X = x => tx + (x - fx) * Z, Y = y => ty + (y - fy) * Z, cx = X(mx), cy = Y(my);
    top.save(); top.translate(tx, ty); top.scale(Z, Z); top.drawImage(scene, -fx, -fy); top.restore(); if (L < JUMP) return;
    const spark = (x, y, r, k, turn, soft = 1) => { add(top, () => { glow(top, x, y - 8 * k, 54 * k, '#9fdcff', .5 * soft); glow(top, x, y - 8 * k, 24 * k, '#ffe9a8', .7 * soft); }); top.save(); top.translate(x, y - 10 * r); top.rotate(turn); put(top, lit(4), 0, 22 * r, r, r); top.restore(); add(top, () => glow(top, x + 3 * k, y - 14 * r, 8 * k, '#ffffff', .7 * soft)); for (let i = 0; i < 2; i++) bits.push({ x: x + rnd(-3, 3), y: y - 6 + rnd(-3, 3), u: rnd(-14, 14), v: rnd(-14, 14), t: 0, d: rnd(.25, .7), c: MAGIC[Math.random() * 4 | 0], s: Math.random() < .3 ? 2 : 1, g: 12 }); };
    /* a spark with a scarf on, over in one jump, smaller all the way */
    if (L < IN) { const j = span(L, JUMP, IN), q = j * j * (3 - 2 * j); return spark(mix(X(P.him), cx, q), mix(Y(P.y), cy + 3, q) - Math.sin(j * Math.PI) * 46 * Math.sqrt(Z), .34 * Z * (1 - j * .85), 1 - j * .6, j * PI2); }
    once('smile', IN, () => burst(cx, cy, 34, MAGIC, 120, { g: 0 })); const p = span(L, IN, IN + .5); add(top, () => { glow(top, cx, cy, 60 + 30 * p, '#dff8ff', 1 - p); ring(top, cx, cy, 6 + 64 * out(p), 1 - p, 2, MAGIC[1]); ring(top, cx, cy, 4 + 38 * out(p), 1 - p, 1, MAGIC[2]); });
    /* the picture closes on it, with a bright edge */
    const shut = span(L, IN + .12, IN + .52), R = Math.hypot(w, h) * .75 * (1 - inOut(shut)); if (shut > 0) { top.fillStyle = '#070514'; top.beginPath(); top.rect(0, 0, w, h); top.arc(cx, cy, Math.max(0, R), 0, PI2, true); top.fill(); if (R > 1) add(top, () => { ring(top, cx, cy, R, .8, 2, '#bff4ff'); ring(top, cx, cy, R + 3, .35, 3, '#8fe6ff'); }); }
    /* and then the only light there is, going down */
    if (shut >= 1) { const k = out(span(L, IN + .5, IN + .72)), T = L - IN - .5, x = cx + Math.sin(L * 5) * 5, y = cy - 20 + 60 * T;
      add(top, () => { for (let i = 0; i < 16; i++) { const v = 260 + i * 53 % 190, u = i * .618 % 1 * w, l = 14 + i * 7 % 22, q = (h + 60) - ((T * v + i * 71) % (h + 120)); top.globalAlpha = k * (.12 + (i % 4) * .07); top.fillStyle = i % 5 ? '#8fcfff' : '#ffe2a0'; top.fillRect(Math.round(u), Math.round(q), 1, l); } top.globalAlpha = 1; });
      spark(x, y, .62 * k, k, Math.sin(L * 4) * .5, .55); }
  }

  function frame() {
    if (dead) return; const ms = performance.now(); if (!cv.isConnected) return stop(); raf = requestAnimationFrame(frame); const seen = cv.offsetWidth > 0; W.veil(seen && (T < 0 || T > .3)); if (!seen) { if ((away += 1) > 240) stop(); return; } away = 0; const dt = clamp((ms - last) / 1000, 0, .1); last = ms; if (calm && !dirty && !(next && next.img)) return; if (!size()) return; if (dirty) dirty--;
    now += dt; if (T >= 0) T += dt; if (L >= 0) L += dt; const P = set(); trayv += (-tray * 420 - trayv * 13) * dt; tray = calm ? 0 : tray + trayv * dt; if (Math.abs(tray) < .3 && Math.abs(trayv) < 3) tray = trayv = 0; quake = Math.max(0, quake - dt * 16); hop = Math.max(0, hop - dt * 1.7); script(P); if (dead) return;
    top.globalAlpha = 1; top.imageSmoothingEnabled = false; top.fillStyle = '#070514'; if (T >= 0 && T < .3) { top.clearRect(0, 0, w, h); top.globalAlpha = span(T, 0, .22); top.fillRect(0, 0, w, h); top.globalAlpha = 1; if (T < .24) return; } else top.fillRect(0, 0, w, h);
    room(P, dt); table(P); magic(P, g); people(P, g); flare(P, g); if (L < IN + .52) box(dt); top.save(); if (quake) top.translate(rnd(-quake, quake) | 0, rnd(-quake, quake) | 0); if (T >= 0 && T < .5) top.globalAlpha = span(T, .24, .5); follow(P); top.restore();
    bits = bits.filter(b => (b.t += dt) < b.d); for (const b of bits) { b.v += b.g * dt; b.u *= 1 - dt * 1.6; b.x += b.u * dt; b.y += b.v * dt; top.globalAlpha = clamp((1 - b.t / b.d) * 1.6); top.fillStyle = b.c; top.fillRect(b.x | 0, b.y | 0, b.s, b.s); } top.globalAlpha = 1;
  }
  function over() { if (T < 0) return; ears.abort(); T = -1; dirty = 3; since = since || now; if (host) host.classList.remove('dp-lit1'); }
  function stop() { if (dead) return; dead = true; if (ears) ears.abort(); cancelAnimationFrame(raf); W.veil(false); if (up === api) up = null; }
  const api = {
    /* a new page over the same room. first: this is it opening */
    mount(p, first) { host = p.querySelector('.dp-sheet'); host.prepend(cv); floor = p.querySelector('.dp-stand'); rope = p.querySelector('.dp-rope'); host.style.setProperty('--S', S); size(); if (first && !calm) { T = 0; host.classList.add('dp-lit1'); ears = new AbortController(); for (const k of ['pointerdown', 'keydown']) p.addEventListener(k, over, { capture: true, signal: ears.signal }); } else if (T >= 0) host.classList.add('dp-lit1'); if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } dirty = 3; },
    /* list: [{ el, id: the region, on, told, shut }] */
    hang(list) { films = list.map((l, i) => { const was = films.find(q => q.id === l.id) || { pop: 0, shake: 0, on2: 0 }; return Object.assign(was, { on: false, told: false, shut: false }, l, { at: .92 + i * .08 }); }); dirty = 3; },
    rattle(el) { const F = films.find(f => f.el === el); if (F) F.shake = 1; dirty = 3; },
    place(id) { if ((next || here || {}).id === id) return Promise.resolve(); const P = { id, img: null, t: 0 }; if (!here) here = P; else next = P; return picture(url(`chair-${id}.webp`)).then(i => { P.img = i || make(CHAIR[0] * 4, CHAIR[1]); dirty = 4; }); },
    dress(k, p, quiet) { if (k === kit && p === pal) return; kit = k; pal = p; dirty = 3; if (quiet || calm) return; hop = 1; glad = .9; const P = set(); burst(P.him, P.y - 34, 18, ['#fff3cf', '#c5a8ff', '#6fe0c2'], 70); },
    /* the headlamp, and in. A tap from here on and it's done at once */
    go(f) { over(); if (calm || L >= 0) { if (L < 0) f(); return; } if (next) { here = next.img ? next : here; next = null; } L = 0; done = {}; then = f; const end = () => { if (then) { const k = then; then = null; k(); } }; host.classList.add('dp-shrink'); ears = new AbortController(); setTimeout(() => { if (host) for (const k of ['pointerdown', 'keydown']) host.parentNode.addEventListener(k, end, { capture: true, signal: ears.signal }); }, 350); setTimeout(end, 5200); },
    get opening() { return T >= 0; }, get gone() { return dead; }, key: o.key, calm, stop,
  };
  return up = api;
}
module.exports = { stage, current: () => up };
