/* Where the lamp's page (tonight.js) and the end of a night (pay.js) happen: the place itself behind everything (the ride's own picture of it, game/trip-<region>.webp), its lanterns on their ropes
   (game/lamps.webp, tools/pocket/bake/lamps.py), and Timmy under them in what's been picked, with whoever comes along. One canvas in big pixels, behind the page's own buttons: a lantern hangs over
   its button, and he stands on the bottom of .dp-stand, wherever the page puts those. While it's up the practice behind it isn't drawn. In more.js.

     eve: it goes dark, a lantern comes down in the middle, it's struck twice and catches, and its light finds the place; it goes up to its own hook, the rest come down round it, and he lands
     end: the same, with the lantern that was won; then he cheers, his bag comes down and opens (onBag: pay.js throws what's in it), or, when he didn't make it, he sleeps
   Anywhere clicked while that plays, it's over. With reduced motion there's none of it: one still picture, drawn again when something changes. */
'use strict';
const WEAR = require('../world/wear.js'), LOOK = require('../world/looks.js'), HEADS = require('../world/heads.js'), { REGIONS } = require('../data/regions.js');
const PI2 = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), span = (t, a, b) => clamp((t - a) / (b - a)), out = t => 1 - (1 - t) ** 3, inOut = t => t < .5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2, rnd = (a, b) => a + Math.random() * (b - a);
const LW = 60, LH = 84, HOOK = [29, 4], GLASS = 50, LINE = 210;      // a lantern's picture, its ring, the middle of its glass; and where in the ride's picture you stand
/* where in its picture he stands, what's in the air (colors, how fast it falls) and the color of its night */
const PLACE = { gumwood: [300, ['#ffd36b', '#9be06a', '#ffb347'], -9, '#4b3f86'], enamel: [560, ['#ffffff', '#cfe4ff'], 22, '#4a56a0'], canals: [470, ['#8fe6d8', '#c9fff2'], 60, '#46508e'], bridgeworks: [420, ['#ffcf5a', '#ff8a3c'], -34, '#57427c'], papilla: [400, ['#ffb6d9', '#ffe58a', '#b9a4ff'], -9, '#54428c'], echo: [360, ['#8fd0ff', '#dfe8ff'], 6, '#48549c'], redline: [420, ['#ff6a5e', '#ff9a86'], 8, '#5a3c78'], fair: [450, ['#ff7a8a', '#6fe0c0', '#ffd166', '#a58bff'], 20, '#4f4490'], finale: [450, ['#c9c4cc', '#8f8a94'], 9, '#565064'] };
const col = id => { const i = REGIONS.findIndex(r => r.id === id); return i < 0 ? REGIONS.length : i; };
const make = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
const kept = {}, picture = src => kept[src] || (kept[src] = new Promise(f => { const i = new Image(); i.onload = () => f(i); i.onerror = () => { delete kept[src]; f(null); }; i.src = src; }));

let up = null;      // the one there is
/* o: { W, url, sound, mode: 'eve' or 'end', won } */
function stage(o) {
  const { W, url, sound } = o, calm = W.calm, cv = make(1, 1), g = cv.getContext('2d'), night = make(1, 1), ng = night.getContext('2d'), play = (...a) => sound && sound.play(...a);
  cv.className = 'dp-stage'; cv.setAttribute('aria-hidden', 'true');
  let host = null, floor = null, lamps = [], S = 1, w = 0, h = 0, last = 0, now = 0, T = -1, raf = 0, dead = false, here = null, next = null, sheet = null, bagPic = null, bits = [], air = [], kit = 'student', pal = null, hop = 0, puff = 0, leave = 0, BW = 168, then = null, away = 0, ears = null, done = {}, act = 'idle', since = 0, bag = -1, dirty = 2;
  const figures = {}, at = n => T >= n, once = (k, when, f) => { if (!done[k] && T >= when) { done[k] = 1; f(); } };
  picture(url('lamps.webp')).then(i => { sheet = i; dirty = 2; }); 

  /* ---------- who's standing there ---------- */
  function him(set, i) {
    const k = kit + set + i; if (figures[k]) return figures[k]; const name = set === 'cheer' || set === 'nap' ? 'timC' : 'timA', s = W.sprite(name), K = WEAR.KITS[kit]; if (!s) return null; const [from, n] = s.a[set] || s.a.idle, f = from + i % n, r = s.f[f], c = make(r[2] + 40, r[3] + 40), q = c.getContext('2d'), head = (HEADS[set] || HEADS.idle)[i % n];
    q.drawImage(W.still(name, f, { canvas: true, map: K ? [[3, K.ramp]] : null, amb: .36, tag: 'st' + kit }), 20, 40); if (K) { const H = W.sprite('hats'), z = H.f[K.hat]; q.save(); q.translate(20 + r[4] + head[0], 40 + r[5] - head[1]); q.rotate(-head[5] / 100); q.drawImage(W.still('hats', K.hat, { canvas: true, amb: .4, tag: 'st' }), -z[4], -z[5]); q.restore(); }
    return figures[k] = { c, x: 20 + r[4], y: 40 + r[5] };
  }
  function friend(i) { const n = WEAR.sheet(pal), s = n && W.sprite(n); if (!s) return null; const r = s.f[i % s.f.length]; return { c: W.still(n, i % s.f.length, { canvas: true, map: LOOK.of(pal).map, amb: .36, tag: 'st' + pal }), x: r[4], y: r[5] }; }
  function put(f, x, y, sx = 1, sy = 1, flip) { if (!f) return; g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(flip ? -sx : sx, sy); g.drawImage(f.c, -f.x, -f.y); g.restore(); }

  /* ---------- sparks ---------- */
  function burst(x, y, n, colors = ['#fff3cf', '#ffc861', '#ff9a3c'], fast = 90, more = {}) { if (calm) return; for (let i = 0; i < n; i++) { const a = rnd(0, PI2), v = rnd(.25, 1) * fast; bits.push({ x, y, u: Math.cos(a) * v, v: Math.sin(a) * v - fast * .2, t: 0, d: rnd(.5, 1.2), c: colors[i % colors.length], s: Math.random() < .3 ? 2 : 1, g: 70, ...more }); } }
  const dust = (x, y) => { for (let i = 0; i < 12 && !calm; i++) bits.push({ x: x + rnd(-12, 12), y: y - 1, u: rnd(-46, 46), v: rnd(-20, -4), t: 0, d: rnd(.3, .6), c: '#cfc0e6', s: 2, g: 10 }); };
  function glow(c, x, y, r, color, a) { const q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, color); q.addColorStop(1, color.slice(0, 7) + '00'); c.globalAlpha = a; c.fillStyle = q; c.fillRect(x - r, y - r, r * 2, r * 2); c.globalAlpha = 1; }

  function size() {
    const a = host.clientWidth, b = host.clientHeight, d = Math.min(3, devicePixelRatio || 1); if (!a || !b) return false; let k = Math.max(1, Math.round(b * d / 405)); while (a * d / k > 880) k++; S = k / d; const x = Math.ceil(a / S), y = Math.ceil(b / S);
    if (x !== w || y !== h) { w = cv.width = night.width = x; h = cv.height = night.height = y; cv.style.width = w * S + 'px'; cv.style.height = h * S + 'px'; host.style.setProperty('--S', S); if (o.mode === 'end' && o.won) { const f = w < 330 || h < 330 ? 'bag-small.webp' : 'bag.webp'; picture(url(f)).then(i => { bagPic = i; BW = i ? i.width / 8 : 168; }); } air = Array.from({ length: Math.min(70, w * h / 1900) | 0 }, () => ({ x: rnd(0, w), y: rnd(0, h), k: rnd(.4, 1), p: rnd(0, PI2) })); dirty = 2; } return true;
  }
  /* where something on the page is, in the picture's own pixels */
  const spot = (el, fx = .5, fy = .5) => { const r = el.getBoundingClientRect(), p = host.getBoundingClientRect(); return [(r.left - p.left + r.width * fx) / S, (r.top - p.top + r.height * fy) / S]; };

  function land(P, fy, a = 1) {
    if (!P) return; const [cx, , , ] = PLACE[P.id] || PLACE.gumwood, fx = floor ? spot(floor)[0] : w / 2, drift = calm ? 0 : Math.sin(now * .11) * 7, x = Math.round(clamp(fx - cx - drift, w - 900, 0)), y = Math.round(fy - LINE); g.fillStyle = '#0d0a24'; g.fillRect(0, 0, w, h);
    if (P.img) { if (y > 0) { g.drawImage(P.img, 0, 0, 900, 2, x, 0, 900, y); const q = g.createLinearGradient(0, 0, 0, y + 6); q.addColorStop(0, 'rgba(13,10,36,.9)'); q.addColorStop(1, 'rgba(13,10,36,0)'); g.fillStyle = q; g.fillRect(0, 0, w, y + 6); } g.drawImage(P.img, x, y); }
    const f = g.createLinearGradient(0, fy + 8, 0, fy + 66); f.addColorStop(0, 'rgba(17,13,44,0)'); f.addColorStop(1, 'rgba(17,13,44,.96)'); g.fillStyle = f; g.fillRect(0, fy + 8, w, h - fy);
  }
  /* one lantern on its rope: x, y is its ring. k: how big */
  function hang(L, x, y, k, row, a, shine) {
    const top = Math.min(-20, y - 90), sn = Math.sin(a), cs = Math.cos(a), len = y - top, hx = x + sn * len, hy = top + cs * len;
    g.strokeStyle = '#20142e'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, top); g.lineTo(hx, hy); g.stroke(); g.strokeStyle = '#a9835c'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, top); g.lineTo(hx, hy); g.stroke();
    g.save(); g.translate(Math.round(hx), Math.round(hy)); g.rotate(-a); g.scale(k, k); g.drawImage(sheet, L.col * LW, row * LH, LW, LH, -HOOK[0], -HOOK[1], LW, LH); g.restore();
    const gx = hx + sn * GLASS * k, gy = hy + cs * GLASS * k; if (shine > 0) { g.globalCompositeOperation = 'lighter'; glow(g, gx, gy, 66 * k, '#ff9d3c', .24 * shine); glow(g, gx, gy + 12 * k, 20 * k, '#ffd98a', .22 * shine); g.globalCompositeOperation = 'source-over'; } return [gx, gy];
  }

  function frame() {
    if (dead) return; const ms = performance.now(); if (!cv.isConnected) return stop(); raf = requestAnimationFrame(frame); const seen = cv.offsetWidth > 0; W.veil(seen && (T < 0 || T > .3)); if (!seen) { if ((away += 1) > 240) stop(); return; } away = 0; const dt = clamp((ms - last) / 1000, 0, .1); last = ms; if (calm && !dirty && !(next && next.img)) return; if (!size()) return; if (dirty) dirty--;
    now += dt; if (T >= 0) T += dt; script(); draw(dt);
  }
  const END = o.mode === 'end' ? 3.2 : 2.5, SPARK = .84, FIND = 1, HOME = 1.3;
  const chosen = () => lamps.find(L => L.on) || lamps[0];
  function script() {
    if (T < 0) return; const c = [w / 2, h * .4];
    once('creak', .2, () => play('door')); once('a', .52, () => { play('pick'); burst(c[0], c[1] + 66, 12, undefined, 60); }); once('b', .68, () => { play('pick'); burst(c[0], c[1] + 66, 16, undefined, 70); });
    once('catch', SPARK, () => { play('light'); burst(c[0], c[1] + 50, 26, undefined, 110); }); once('find', FIND, () => { burst(c[0], c[1] + 50, 54, undefined, 210, { g: 30 }); });
    lamps.forEach((L, i) => once('l' + i, dropAt(L) + .24, () => { if (L === chosen()) return; play('deal', 0, 0, i / lamps.length * 1.4 - .7); L.v += (i % 2 ? 1 : -1) * .9; if (L.lit) burst(...L.g, 9, undefined, 60); }));
    once('him', FEET, () => { const [x, y] = feet(); play('land'); dust(x, y); since = now; }); once('pal', FEET + .3, () => { if (pal) { const [x, y] = feet(); dust(x - 48, y); play('friend'); } });
    if (o.mode === 'end') { once('cheer', FEET + .1, () => { act = o.won ? 'cheer' : 'nap'; since = now; if (o.won) { const [x, y] = feet(); for (const s of [-1, 1]) burst(x + s * 60, y - 60, 40, ['#ffd166', '#ff8f8a', '#6fe0c2', '#b9a4ff', '#fff3cf'], 150, { g: 60, d: 1.6, s: 2 }); } }); if (o.won) { once('bag', FEET + .55, () => { bag = 0; }); once('open', FEET + .95, () => { play('built'); }); once('out', FEET + 1.2, () => { if (o.onBag) o.onBag(bagAt()); }); } }
    if (T > END) over();
  }
  const FEET = 1.62, dropAt = L => { const c = chosen(), i = lamps.indexOf(L), j = lamps.indexOf(c); return HOME + .05 + Math.abs(i - j) * .1; };
  const feet = () => { const [x, y] = floor ? spot(floor, .5, 1) : [w / 2, h * .6]; return [x + (o.mode === 'end' && o.won ? -(BW < 168 ? 24 : 34) : pal ? 14 : 0), y]; };
  const bagAt = () => { const [x, y] = feet(); return [(x + BW * .5) * S, (y - BW * .3) * S]; };

  function draw(dt) {
    const intro = T >= 0, [fx, fy] = feet(), found = intro ? out(span(T, FIND, FIND + .62)) : 1, C = [w / 2, h * .4 + 50]; g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.imageSmoothingEnabled = false; g.clearRect(0, 0, w, h);
    if (intro && T < .3) { g.globalAlpha = span(T, 0, .24); g.fillStyle = '#070514'; g.fillRect(0, 0, w, h); g.globalAlpha = 1; }
    if (found > 0) {
      land(here, fy); let wipe = 0; const sel = chosen();
      if (next && next.img) { if (!next.t) { next.t = 1e-3; if (sel && sel.g) burst(...sel.g, 34, undefined, 150, { g: 40 }); } next.t += calm ? 9 : dt / .7; wipe = inOut(clamp(next.t)); const c = sel && sel.g || [w / 2, 60], R = wipe * Math.hypot(w, h); g.save(); g.beginPath(); g.arc(c[0], c[1], R, 0, PI2); g.clip(); land(next, fy); g.restore(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#ffcf7a'; for (const [r, a, l] of [[R, .5, 2], [R - 5, .28, 5], [R - 13, .12, 9]]) if (r > 0 && wipe < 1) { g.globalAlpha = a * (1 - wipe); g.lineWidth = l; g.beginPath(); g.arc(c[0], c[1], r, 0, PI2); g.stroke(); } g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; if (next.t >= 1) { here = next; next = null; } }
      const P = PLACE[(next || here || {}).id] || PLACE.gumwood;
      if (o.mode === 'end' && o.won && !calm && at0(FEET)) { g.save(); g.globalCompositeOperation = 'lighter'; g.translate(fx + 26, fy - 40); g.rotate(now * .09); g.fillStyle = '#ffd98a'; g.globalAlpha = .11; for (let i = 0; i < 12; i++) { g.rotate(PI2 / 12); g.beginPath(); g.moveTo(0, 0); g.lineTo(-26, -h); g.lineTo(26, -h); g.fill(); } g.restore(); }
      /* the night over it, and the holes the lights make in that */
      ng.globalCompositeOperation = 'source-over'; ng.globalAlpha = 1; ng.fillStyle = o.mode !== 'end' ? P[3] : o.won ? '#8278b8' : '#3a4a8e'; ng.fillRect(0, 0, w, h); ng.globalCompositeOperation = 'lighter'; const beat = calm ? 1 : .94 + .06 * Math.sin(now * 9) * Math.sin(now * 3.7); for (const L of lamps) if (L.lit && L.g) glow(ng, ...L.g, (L.on ? 150 : 84) * beat, '#ffc27a', L.on ? .95 : .5); glow(ng, fx, fy - 30, 104, '#ffd9a0', .72); g.globalCompositeOperation = 'multiply'; g.drawImage(night, 0, 0); g.globalCompositeOperation = 'source-over';
      if (!calm) for (const a of air) { a.y += P[2] * a.k * dt; a.x += Math.sin(now * .8 + a.p) * 5 * dt; if (a.y > h) a.y = 0; if (a.y < 0) a.y = h; g.globalAlpha = .25 + .5 * a.k * (.6 + .4 * Math.sin(now * 2 + a.p)); g.fillStyle = P[1][a.p * 9 % P[1].length | 0]; g.fillRect(a.x | 0, a.y | 0, a.k > .8 ? 2 : 1, a.k > .8 ? 2 : 1); } g.globalAlpha = 1;
      /* the lanterns that aren't the one that was struck */
      if (sheet) for (const L of lamps) { if (!L.el.isConnected) continue; const [x, y] = spot(L.el, .5, 0), hero = intro && L === sel && !at0(HOME + .42), t = intro ? T - dropAt(L) : 9; if (hero) { L.g = L.g || [x, y + GLASS]; continue; } const fall = t < 0 ? -h : t < .24 ? -(1 - (t / .24) ** 2) * (y + 150) : -Math.abs(Math.sin((t - .24) * 11)) * 9 * Math.exp(-(t - .24) * 6);
        L.v += (-(L.a) * 15 - L.v * 1.9) * dt + (calm ? 0 : Math.sin(now * .9 + x) * .018 * dt * 9); L.a = calm ? 0 : L.a + L.v * dt * .35; L.low += ((L.on ? 9 : 0) - L.low) * (calm ? 1 : Math.min(1, dt * 9)); L.g = hang(L, x, y + fall + L.low + 4, 1, L.lit ? 0 : L.shut ? 2 : 1, L.a, L.lit ? beat * (L.on ? 1.1 : .4) : 0); }
      figuresNow(fx, fy);
    }
    /* the dark, and the light finding its way out of it */
    if (intro && found < 1 && T >= .24) { const R = found * Math.hypot(w, h); for (const [r, a] of [[0, 1], [7, .5], [15, .3]]) { g.globalAlpha = a; g.fillStyle = '#070514'; g.beginPath(); g.rect(0, 0, w, h); g.arc(C[0], C[1], Math.max(0, found ? R - r + 15 : 0), 0, PI2, true); g.fill('evenodd'); } g.globalAlpha = 1; if (found > 0) { g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#ffcf7a'; for (const [r, a, l] of [[R, .55, 3], [R - 7, .25, 7]]) if (r > 0) { g.globalAlpha = a * (1 - found); g.lineWidth = l; g.beginPath(); g.arc(C[0], C[1], r, 0, PI2); g.stroke(); } g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; } }
    /* the one that's struck, near to, and on its way to its own hook */
    const L = chosen(); if (intro && L && sheet && T > .22 && !at0(HOME + .42)) { const k = inOut(span(T, HOME, HOME + .42)), d = span(T, .22, .46), [ex, ey] = spot(L.el, .5, 0), y0 = h * .4 - 44, fall = d < 1 ? -(1 - d * d) * (y0 + 190) : -Math.abs(Math.sin((T - .46) * 12)) * 10 * Math.exp(-(T - .46) * 7), lit = L.lit !== false && T > SPARK, a = Math.sin((T - .3) * 7) * .1 * Math.exp(-(T - .3) * 1.7), x = C[0] + (ex - C[0]) * k, y = y0 + fall + (ey + 13 - y0 - fall) * k - Math.sin(k * Math.PI) * 26;
      if (!lit) glow(g, x, y + 60, 90, '#6d6ac8', .3 * d); L.g = hang(L, x, y, 2 - k, lit ? 0 : 1, a, lit ? .5 + 1.2 * Math.exp(-(T - SPARK) * 3) : done.a && T < .6 || done.b && T < .76 ? .7 : 0); L.a = a; L.v = k * -1.4; }
    /* sparks go over all of it */
    bits = bits.filter(b => (b.t += dt) < b.d); for (const b of bits) { b.v += b.g * dt; b.u *= 1 - dt * 1.6; b.x += b.u * dt; b.y += b.v * dt; g.globalAlpha = clamp((1 - b.t / b.d) * 1.6); g.fillStyle = b.c; g.fillRect(b.x | 0, b.y | 0, b.s, b.s); } g.globalAlpha = 1;
    if (leave) { leave += dt; const k = span(leave, .02, .5), c = L && L.g || [fx, fy - 40], R = (1 - inOut(k)) * Math.hypot(w, h); g.fillStyle = '#070514'; g.beginPath(); g.rect(0, 0, w, h); g.arc(c[0], c[1], Math.max(0, R), 0, PI2, true); g.fill('evenodd'); if (L && sheet && L.lit) { const [x, y] = spot(L.el, .5, 0); hang(L, x, y + 13, 1, 0, L.a, 1.2 + k); } if (k >= 1 && then) { const f = then; then = null; f(); } }
  }
  const at0 = n => T < 0 || T >= n;
  function figuresNow(x, y) {
    const intro = T >= 0, t = intro ? span(T, FEET - .3, FEET) : 1, age = now - since, sq = t < 1 || calm ? 0 : Math.sin(clamp(age / .22) * Math.PI) * (since ? 1 : 0); if (t <= 0) return; hop = Math.max(0, hop - (hop ? .028 : 0)); const j = Math.sin(clamp(hop) * Math.PI) * 15;
    const shade = (sx, r, a) => { g.globalAlpha = a; g.fillStyle = '#0c0820'; g.beginPath(); g.ellipse(sx, y + 1, r, 4, 0, 0, PI2); g.fill(); g.globalAlpha = 1; }; shade(x, 24 - j * .5, .5 * t);
    const cheer = act === 'cheer', n = calm ? 0 : act === 'nap' ? now * 1.6 | 0 : cheer ? [0, 1, 1, 2, 2, 0][(age * 7 | 0) % 6] : now * 7 | 0, lift = cheer && !calm ? [0, 9, 13, 8, 2, 0][(age * 7 | 0) % 6] : 0;
    if (pal) { const p = intro ? span(T, FEET, FEET + .3) : 1; if (p > 0) { const px = x - 48 - (1 - p) * 60, b = (p < 1 ? Math.sin(p * Math.PI) * 26 : 0) + (cheer && !calm ? Math.abs(Math.sin(age * 5 + 1)) * 12 : j * .8); shade(px, 13, .45); put(friend(calm ? 0 : b > 3 ? 2 : (now * 1.8 | 0) % 2), px, y - b); } }
    put(him(act, n), x, y - (1 - t * t) * (y + 80) - j - lift, 1 + sq * .14, 1 - sq * .17);
    if (act === 'nap' && !calm) { g.fillStyle = '#dfe6ff'; for (let i = 0; i < 3; i++) { const q = (now * .3 + i / 3) % 1, zx = x + 22 + q * 16 | 0, zy = y - 44 - q * 34 | 0, s = 3 + q * 3 | 0; g.globalAlpha = Math.sin(q * Math.PI); g.fillRect(zx, zy, s + 1, 1); g.fillRect(zx, zy + s, s + 1, 1); for (let k = 1; k < s; k++) g.fillRect(zx + s - k, zy + k, 1, 1); } g.globalAlpha = 1; }
    if (o.mode === 'end' && o.won && bagPic && (bag >= 0 || !intro)) { bag = intro ? bag + 1 / 60 : 9; const [bx, by] = [x + BW * .5 + (BW < 168 ? 10 : 0), y + 4], d = clamp(bag / .22), f = bag < .22 ? 0 : bag < .32 ? 1 : bag < .4 ? 2 : Math.min(7, 3 + ((bag - .4) / .07 | 0)); g.globalAlpha = .5 * d; g.fillStyle = '#0c0820'; g.beginPath(); g.ellipse(bx, by, BW * .31, 7 * BW / 168, 0, 0, PI2); g.fill(); g.globalAlpha = 1; g.drawImage(bagPic, f * BW, 0, BW, bagPic.height, Math.round(bx - BW / 2), Math.round(by - BW - (1 - d * d) * (y + 60)), BW, bagPic.height); if (f > 4 && !calm) { g.globalCompositeOperation = 'lighter'; glow(g, bx, by - BW * .57, BW * .38, '#ffd98a', .5); g.globalCompositeOperation = 'source-over'; } }
  }
  function over() { if (T < 0) return; ears.abort(); if (o.mode === 'end') { act = o.won ? 'cheer' : 'nap'; if (o.won && !done.out && o.onBag) { done.out = 1; o.onBag(null); } } T = -1; dirty = 2; since = since || now; if (host) host.classList.remove('dp-lit1'); }
  function stop() { if (dead) return; dead = true; if (ears) ears.abort(); cancelAnimationFrame(raf); W.veil(false); if (up === api) up = null; }
  const api = {
    /* a new page over the same place. first: this is it opening */
    mount(p, first) { host = p.querySelector('.dp-sheet'); host.prepend(cv); floor = p.querySelector('.dp-stand'); host.style.setProperty('--S', S); size(); if (first && !calm) { T = 0; host.classList.add('dp-lit1'); ears = new AbortController(); for (const k of ['pointerdown', 'keydown']) p.addEventListener(k, over, { capture: true, signal: ears.signal }); } else if (T >= 0) host.classList.add('dp-lit1'); if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } dirty = 3; },
    /* list: [{ el, id: the region, lit, on, shut }] */
    hang(list) { lamps = list.map(l => { const was = lamps.find(q => q.id === l.id && q.key === l.key) || { a: 0, v: 0, low: 0 }; if (l.on && !was.on && was.g) was.v += 1.2; return Object.assign(was, { shut: false }, l, { col: col(l.id) }); }); dirty = 3; },
    rattle(el) { const L = lamps.find(l => l.el === el); if (L) L.v += L.v > 0 ? -5 : 5; dirty = 3; },
    place(id) { if ((next || here || {}).id === id) return; const P = { id, img: null }; if (!here) here = P; else next = P; picture(url(`trip-${id}.webp`)).then(i => { P.img = i || make(900, 280); dirty = 3; }); },
    dress(k, p, quiet) { if (k === kit && p === pal) return; kit = k; pal = p; dirty = 3; if (quiet || calm) return; hop = 1; const [x, y] = feet(); burst(x, y - 34, 18, ['#fff3cf', '#c5a8ff', '#6fe0c2'], 70); },
    /* it closes down to the lantern, and then it's done */
    go(f) { over(); if (calm || leave) { if (!leave) f(); return; } leave = 1e-3; then = f; play('light'); hop = 1; setTimeout(() => { if (then) { then = null; f(); } }, 1400); },
    get opening() { return T >= 0; }, get gone() { return dead; }, mode: o.mode, key: o.key, calm, stop,
  };
  return up = api;
}
module.exports = { stage, current: () => up };
