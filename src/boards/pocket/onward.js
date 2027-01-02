/* Between two stops of a night: he walks on through the region itself, and lights its lamps as he goes by. It's in trip.js's script and has its picture of the place (game/trip-<region>.webp), its ground and its weather,
   so no two regions' look alike, and each walk of a night starts where the last one ended. What's waiting at the next stop is there at the end of it, in the dark.
   onward(el, url, o, kit): el is where it goes. o: { id, name, say: what's next, at, of: which stop it is, out of how many, run: his frames, foe: a picture or nothing, car: he goes over it by cable car, pace, fine: this machine has kept up with finer drawing }.
   Answers { walked: he's there, and nothing behind shows; open: shows what's behind }. main.js changes the scene between the two */
'use strict';
const CSS = `
.dpw{position:absolute;inset:0;z-index:20;overflow:hidden;background:#0a0720;color:#fff3d4;font:400 25px/1 "Pocket Pixel","Courier New",monospace;text-align:center;user-select:none;-webkit-user-select:none;cursor:pointer;animation:dpw-in .26s ease-out both}
.dpw>canvas{position:absolute;left:0;top:0;width:100%;height:100%;image-rendering:pixelated}
.dpw-name{position:absolute;left:12px;right:12px;top:max(9vh,64px);margin:0;font:inherit;font-size:clamp(20px,3.4vh,30px);color:#ffe9c0;text-shadow:0 2px #241235,0 4px #241235;animation:dpw-up .5s .12s ease-out both}
.dpw-name b{display:block;margin-top:.08em;font-weight:400;font-size:min(15vw,11vh);line-height:.86;color:#fff7d6;text-shadow:0 3px #b5798d,0 6px #241235,0 0 34px #ffb45a55}
.dpw-low{position:absolute;left:16px;right:16px;bottom:max(8vh,env(safe-area-inset-bottom));animation:dpw-up .5s .2s ease-out both}
.dpw-low p{margin:0 0 14px;font-size:clamp(24px,3.6vh,32px);text-shadow:0 2px #0a0720,0 0 12px #0a0720}
.dpw-low p small{display:block;font-size:.76em;color:#ffc861;margin-bottom:4px}
.dpw-low ol{display:flex;justify-content:center;gap:clamp(6px,1.6vw,16px);margin:0;padding:0;list-style:none}
.dpw-low li{width:14px;height:20px;background:#5a4a6c;box-shadow:inset 0 0 0 3px #2b1636,0 0 0 2px #0a0720;transition:background .3s}
.dpw-low li.on{background:#ffd06a;box-shadow:inset 0 0 0 3px #8a5534,0 0 0 2px #0a0720,0 0 18px #ffb347aa}
.dpw-low li:last-child{width:22px}
.dpw.is-off{opacity:0;pointer-events:none;transition:opacity .42s ease-in}
@keyframes dpw-in{from{opacity:0}}
@keyframes dpw-up{from{opacity:0;transform:translateY(14px)}}
@media(max-height:480px){.dpw-name{top:14px}.dpw-low{bottom:14px}.dpw-low p{margin-bottom:8px}}`;
const seen = new Set();

module.exports = function onward(el, url, o, { LANDS, THINGS, make, picture, clamp, lerp, rnd, WIDE, HIGH, GROUND }) {
  const id = LANDS[o.id] ? o.id : 'gumwood', { rock, what, in: tints, air: [air, falls, blown, many, glows] } = LANDS[id], box = document.createElement('div'), cv = document.createElement('canvas'), ctx = cv.getContext('2d'), esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt()};`);
  box.className = 'dpw'; box.innerHTML = `<style>${CSS}</style><p class="dpw-name">Deeper into <b>${esc(o.name)}</b></p><div class="dpw-low"><p role="status"><small>Next</small>${esc(o.say)}</p><ol aria-hidden="true">${Array.from({ length: o.of }, (_, i) => `<li${i < o.at ? ' class="on"' : ''}></li>`).join('')}</ol></div>`; box.prepend(cv); el.append(box);
  /* the first walk of a visit takes its time. A click, or a key, and he runs */
  const long = seen.has(id) ? 1.75 : 2.5; seen.add(id); let W = 0, H = 0, S = 1, M = 1, fine = !!o.fine, drawn = 0, slow = 0, t = 0, last = 0, fast = 1, img = null, gone = false, there, near = null, low = null; const walked = new Promise(f => { there = f; }); picture(url(`trip-${id}.webp`)).then(i => { img = i; });
  const FAR = 230, POSTS = [70, 160, 250], glow = (x, y, r, color, a) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, color); g.addColorStop(1, color.slice(0, 7) + '00'); ctx.globalAlpha = a; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.globalAlpha = 1; };
  /* M: how many of the canvas's pixels to one of the picture's. What goes by is put down on a whole one of those: on a whole one of the picture's, it went by in steps of three or four of the screen's */
  const snap = x => Math.round(x * M) / M;
  function size() {
    const w = box.clientWidth, h = box.clientHeight, d = Math.min(3, devicePixelRatio || 1); if (!w || !h) return false; let k = Math.max(1, Math.round(d * Math.min(h / 250, w / 165))); while (w * d / k > 560) k++; S = k / d; const a = Math.ceil(w / S), b = Math.ceil(h / S); const m = fine ? Math.max(1, Math.min(k, Math.floor(Math.sqrt(2.1e6 / (a * b))))) : 1; if (m !== M || a !== W || b !== H) { M = m; cv.width = a * m; cv.height = b * m; cv.style.imageRendering = k % m ? 'auto' : ''; } if (a === W && b === H) return true; W = a; H = b;
    /* what goes by close to us: the region's own things, big and dark, along the bottom and hanging over the top */
    const dark = tints.map((_, i) => rock[i % 2]), blades = (q, z) => { for (let j = 0; j < 9; j++) { const h = 12 + rnd(z * 9 + j) * 18, lean = (rnd(z * 5 + j) - .5) * 14; q.fillStyle = rock[j % 2]; for (let y = 0; y < h; y++) q.fillRect(4 + j * 3 + lean * (y / h) ** 2 | 0, 31 - y, y > h * .7 ? 1 : 2, 1); } }, big = (n, seed, up) => make(700, 90, g => { g.imageSmoothingEnabled = false; for (let i = 0; i < n; i++) { const one = make(34, 32, q => what === 'tooth' ? blades(q, seed + i) : THINGS[what](q, 2, 3, dark, rnd(seed + i))), s = 2 + (rnd(seed + i * 3) > .5), x = (i + rnd(seed + i * 7) * .6) * 700 / n | 0; g.save(); g.translate(x, up ? 34 * s - 40 : 90 - 32 * s + 26 + rnd(seed + i) * 14 | 0); if (up) g.scale(1, -1); g.drawImage(one, 0, 0, 34 * s, 32 * s); g.restore(); } });
    low = big(6, 31, false); near = big(5, 77, true); return true;
  }
  const strip = (pic, x, y) => { x = ((x % 700) + 700) % 700; for (let a = -x; a < W; a += 700) ctx.drawImage(pic, snap(a), Math.round(y)); };
  function draw(now) {
    /* too much for this machine: as coarse as the picture, then, rather than late */
    if (last && fine && ++drawn > 4) { slow += now - last > 26 ? 1 : slow > 0 ? -.5 : 0; if (slow > 6) fine = false; }
    if (!size()) return; const dt = last ? Math.min(.6, (now - last) / 1000) * fast * (o.pace || 1) : 0; last = now; t += dt; const q = clamp(t / long, 0, 1), k = q < .8 ? q * 1.12 : lerp(.896, 1, 1 - (1 - (q - .8) / .2) ** 2), walk = k * FAR;
    /* the picture is as wide as three walks. Each begins further along it than the one before */
    const room = Math.max(0, WIDE - W - FAR), from = room * clamp((o.at - 1) / Math.max(1, o.of - 1), 0, 1), cam = from + walk, top = H > W ? Math.round((H - HIGH) * .46) : Math.round(H * .68) - GROUND, foot = top + GROUND + 9, me = snap(W * .42 - 20 + k * 26);
    ctx.setTransform(M, 0, 0, M, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = '#0a0720'; ctx.fillRect(0, 0, W, H); if (img) ctx.drawImage(img, -snap(cam), top);
    /* above it and under it, the dark */
    for (const [a, b, up] of [[top - 1, 60, 1], [top + HIGH - 70, 71, 0]]) { const g = ctx.createLinearGradient(0, a, 0, a + b); g.addColorStop(up ? 0 : 1, '#0a0720'); g.addColorStop(up ? 1 : 0, '#0a072000'); ctx.fillStyle = g; ctx.fillRect(0, a, W, b); }
    /* night over all of it, but where there's a light */
    const lit = POSTS.map(p => { const x = p - walk + Math.round(W * .42), on = me > x - 6; return [x, on]; }), g = ctx.createRadialGradient(me + 14, foot - 34, 12, me + 14, foot - 34, 170); g.addColorStop(0, '#0a072000'); g.addColorStop(.5, '#0a072066'); g.addColorStop(1, '#0a0720b8'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const flick = o.still ? 1 : .93 + .07 * Math.sin(t * 11), bar = (c, x, y, w, h) => { ctx.fillStyle = c; ctx.fillRect(snap(x), Math.round(y), w, h); };
    /* the lamps along the way. Each comes on as he goes by */
    for (const [x, on] of lit) { bar('#160c20', x - 3, foot - 62, 6, 62); bar('#7d5636', x - 2, foot - 61, 4, 60); bar('#b98a4a', x - 2, foot - 61, 1, 60); bar('#160c20', x - 6, foot - 3, 12, 4); bar('#160c20', x - 2, foot - 64, 18, 5); bar('#b98a4a', x - 1, foot - 63, 16, 3); bar('#160c20', x + 8, foot - 58, 11, 16); bar(on ? '#e0a340' : '#5a4a5c', x + 9, foot - 57, 9, 3); bar(on ? '#ffcf5a' : '#3a2c48', x + 10, foot - 54, 7, 8); if (on) bar('#fffbe0', x + 12, foot - 52, 3, 5); bar(on ? '#e0a340' : '#5a4a5c', x + 9, foot - 46, 9, 3); if (on) { ctx.globalCompositeOperation = 'lighter'; glow(x + 13, foot - 50, 62, '#ffa94a', .5 * flick); glow(x + 13, foot - 50, 16, '#fff2c0', .5); ctx.globalCompositeOperation = 'source-over'; } }
    /* whoever's waiting, further on than his light reaches */
    if (o.foe) { const w = o.foe.width, h = o.foe.height, x = snap(W * .42 + 26 + FAR + Math.max(52, W * .2) - walk - w / 2), sway = o.still ? 0 : Math.round(Math.sin(t * 5)); ctx.fillStyle = '#0a072088'; ctx.fillRect(x + 4, foot - 1, w - 8, 3); ctx.drawImage(o.foe, x, foot - h - Math.max(0, sway)); }
    /* him: at a run, or up on the cable */
    ctx.globalCompositeOperation = 'lighter'; glow(me + 6, foot - 32, 78, '#ffb45a', .34 * flick); ctx.globalCompositeOperation = 'source-over'; const run = o.run[q === 1 || o.still ? 0 : Math.floor(t * 13) % o.run.length];
    if (run) { const y = foot + 2 - (o.car ? 62 : 0); if (o.car) { bar('#160c20', 0, y - 78, W, 3); bar('#c9b28a', 0, y - 78, W, 1); bar('#160c20', me - 1, y - 78, 3, 24); } else bar('#0a072099', me - 18, foot, 36, 3); if (!o.car && !o.still && q < 1) for (let j = 1; j < 4; j++) { const p = (t * 2.6 + j / 3) % 1; ctx.globalAlpha = (1 - p) * .5; bar('#e9d8c4', me - 16 - p * 26, foot - 2 - p * 8 - j, 3, 3); } ctx.globalAlpha = 1; ctx.drawImage(run, me - o.foot[0], y - o.foot[1]); if (o.car) { bar('#160c20', me - 33, y - 20, 66, 24); bar('#8a5534', me - 31, y - 18, 62, 20); bar('#e0a340', me - 31, y - 18, 62, 3); } }
    /* its weather, and what goes by close to us */
    const n = Math.round(W * H / 1700 * many), w = (v, m) => ((v % m) + m) % m; if (glows) ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < n; i++) { const v = .5 + rnd(i + 400) * (i % 13 ? 1 : 2), x = snap(w(rnd(i) * W + t * blown * v - walk * (.8 + v * .4), W)), y = snap(w(rnd(i + 200) * H + t * falls * v, H)), s = v > 1.7 ? 3 : v > 1 ? 2 : 1; ctx.globalAlpha = glows ? .25 + .7 * Math.abs(Math.sin(t * 1.4 + i)) : v > 1 ? .8 : .5; ctx.fillStyle = air[i % air.length]; ctx.fillRect(x, y, blown > 90 ? s * 5 : s, falls > 60 ? s * 4 : s); }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; if (H < W) { strip(low, cam * 1.9, top + HIGH - 82); strip(near, cam * 1.6 + 200, top - 10); }      // on a tall screen they'd stand on nothing
    if (q > .86) box.querySelectorAll('li')[o.at]?.classList.add('on'); if (q === 1) there();
  }
  (function tick() { if (gone || !box.isConnected) return there(); draw(performance.now()); requestAnimationFrame(tick); })();
  const hurry = () => { fast = 3.2; }, key = e => { if (/^(Enter| )$/.test(e.key)) { hurry(); e.preventDefault(); e.stopPropagation(); } }; box.addEventListener('click', hurry); addEventListener('keydown', key, true); setTimeout(there, 6000); walked.then(() => removeEventListener('keydown', key, true));
  const open = () => { if (gone) return; box.classList.add('is-off'); setTimeout(() => { gone = true; box.remove(); }, 440); };
  return { walked, open };
};
