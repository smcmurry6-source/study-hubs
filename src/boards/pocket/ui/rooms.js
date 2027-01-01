/* Build's first side: the plans. The whole practice on a blueprint, every room where it really stands: the ones you have in their own colors, the ones you don't as the lines they'd be built from. Click one and the clipboard says what it does now, what the next level does, and what it costs; the hammer builds it.
   The other sides are ui/decorate.js, ui/people.js and ui/fund.js (docs/boards/game/CLINIC.md) */
'use strict';
const { esc } = require('./kit.js'), { scene, button, prop, dollars, dpr } = require('./scene.js'), { build, wire, slide } = require('./tabs.js'), { lesson } = require('./screens.js'), ROOMS = require('../data/rooms.js'), { ROOM, SIZE } = require('../world/plan.js');
const R2 = Math.SQRT1_2, IDS = Object.keys(ROOMS).sort((a, b) => ROOM[a].cell[0] + ROOM[a].cell[1] - ROOM[b].cell[0] - ROOM[b].cell[1]), HALF = SIZE * R2, iso = id => [(ROOM[id].x - ROOM[id].z) * R2, (ROOM[id].x + ROOM[id].z) * R2 / 2];
/* the plan's edges, in the practice's own pixels: the back corner's at 0, 0 */
const WIDE = [-258, 412, -62, 342];
/* ---------- a room's picture, and the same room as an architect draws it ---------- */
const kept = new Map();
function pair(W, id, l) {
  const r = ROOM[id], [n, f] = r.more && l > 1 ? [r.more, l - 2] : [r.art, l - 1]; const k = id + l, s = W.sprite(n); if (!s || !s.f || !s.f[f]) return null; if (kept.has(k)) return kept.get(k);
  let c; try { c = W.still(n, f, { canvas: true, amb: .22, key: .64 }); } catch (e) { return null; } const w = c.width, h = c.height, g = c.getContext('2d'), d = g.getImageData(0, 0, w, h).data, line = document.createElement('canvas'); line.width = w; line.height = h; const lg = line.getContext('2d'), out = lg.createImageData(w, h), L = (x, y) => { if (x < 0 || y < 0 || x >= w || y >= h) return -60; const i = (y * w + x) * 4; return d[i + 3] ? d[i] * .3 + d[i + 1] * .55 + d[i + 2] * .15 : -60; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const a = L(x, y); if (a < 0) continue; const e = Math.max(Math.abs(a - L(x + 1, y)), Math.abs(a - L(x, y + 1))), i = (y * w + x) * 4, on = e > 46; out.data[i] = on ? 214 : 60; out.data[i + 1] = on ? 240 : 128; out.data[i + 2] = 255; out.data[i + 3] = on ? Math.min(255, 110 + e) : 26; }
  lg.putImageData(out, 0, 0); const big = c => { const b = document.createElement('canvas'); b.width = w * 3; b.height = h * 3; const g = b.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0, w * 3, h * 3); return b; }, o = { color: big(c), line: big(line), w, h, ox: s.f[f][4], oy: s.f[f][5] }; kept.set(k, o); return o;
}
let was = null;      // which one was on the clipboard, and the room that has just gone up
function rooms(page, W, save, { text, at, built, to, url, calm, sound, onBuild, onBack }) {
  const on = save.levels, ids = Object.keys(ROOMS), fresh = ids.filter(k => !on[k]), more = ids.filter(k => on[k] && on[k] < 3), able = k => { const n = save.next(k); return n && save.money >= n.cost; }, can = [...fresh, ...more].filter(able), price = k => save.next(k).cost;
  const lead = !fresh.length && !more.length ? 'Every room, as good as it gets. People come from three towns over.' : !fresh.length ? 'Every room is open. They could all be better.' : save.rooms.length ? 'Word is getting around. What’s next?' : can.length ? 'One chair, one cat, and room on the lawn for twelve more. You can afford your first one.' : 'One chair, one cat, and room on the lawn for twelve more. Clear a pocket to afford your first one.';
  const from = slide(page, 0), S = scene(page, { ...build(0, save, to), label: 'Build', lead, from, calm, url, cls: 'dk-plans', main: `<div class="dk-sheet"><canvas class="dk-plan" aria-hidden="true"></canvas><div class="dk-spots" role="group" aria-label="The plans: pick a room">${IDS.map(k => { const n = save.next(k), l = on[k] || 0; return `<button type="button" data-room="${k}" class="${!n ? 'dk-full' : able(k) ? 'dk-can' : ''} ${l ? '' : 'dk-none'}" aria-pressed="false" aria-label="${esc(`${ROOMS[k].name}: ${l ? `level ${l} of 3` : 'not built yet'}${n ? `. ${l ? 'Level ' + n.to : 'Build it'} for ${dollars(n.cost)}` : ', finished'}`)}"><span>${l ? `<i class="dk-pips">${[1, 2, 3].map(i => `<u class="${i <= l ? 'is-on' : ''}"></u>`).join('')}</i>` : ''}${n ? `<b>${dollars(n.cost)}</b>` : ''}</span></button>`; }).join('')}</div>${prop('pencil', 1, 0, 'dk-pencil')}${prop('weight', 1, 0, 'dk-weight')}</div>${prop('mug', 1, 0, 'dk-mug')}${prop('tri', 1, 0, 'dk-tri')}` });
  const { el, q, all } = S, cv = q('.dk-plan'), g = cv.getContext('2d'), sheet = q('.dk-sheet'), spots = all('[data-room]');
  let k = 1, ox = 0, oy = 0, w = 0, h = 0, hover = null, t0 = performance.now(), ready = false, dirty = 1, shown = 0;
  let pick = at && ROOMS[at] ? at : was && ROOMS[was] && save.next(was) ? was : (can.filter(k => !on[k]).sort((a, b) => price(a) - price(b))[0] || can.sort((a, b) => price(a) - price(b))[0] || fresh.sort((a, b) => price(a) - price(b))[0] || ids[0]);

  /* ---------- the sheet of paper ---------- */
  const paper = document.createElement('canvas');
  function draw0() {
    const d = dpr(); w = sheet.clientWidth; h = sheet.clientHeight; if (!w || !h) return; cv.width = paper.width = Math.round(w * d); cv.height = paper.height = Math.round(h * d); const all = IDS.map(iso), xs = all.map(p => p[0]), [X0, X1, Y0, Y1] = w > h * 1.25 && h > 300 ? WIDE : [Math.min(...xs) - HALF, Math.max(...xs) + HALF, -52, Math.max(...all.map(p => p[1])) + HALF + 6]; k = Math.min((w - 20) / (X1 - X0), (h - 14) / (Y1 - Y0)); ox = w / 2 - (X0 + X1) / 2 * k; oy = h / 2 - (Y0 + Y1) / 2 * k;
    for (const b of spots) { const [x, y] = iso(b.dataset.room); Object.assign(b.style, { left: ox + (x - HALF) * k + 'px', top: oy + y * k + 'px', width: HALF * 2 * k + 'px', height: HALF * k + 'px' }); } el.style.setProperty('--k', k);
    const c = paper.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); const r = c.createRadialGradient(w * .34, h * .25, 20, w * .45, h * .45, w * .8); r.addColorStop(0, '#2f6db0'); r.addColorStop(.5, '#1f5292'); r.addColorStop(1, '#143a70'); c.fillStyle = r; c.fillRect(0, 0, w, h);
    c.lineWidth = 1; for (let i = 0, s = 14; i * s < Math.max(w, h); i++) { c.strokeStyle = i % 5 ? 'rgba(160,210,255,.09)' : 'rgba(170,220,255,.2)'; c.beginPath(); c.moveTo(i * s + .5, 0); c.lineTo(i * s + .5, h); c.moveTo(0, i * s + .5); c.lineTo(w, i * s + .5); c.stroke(); }
    c.strokeStyle = 'rgba(214,240,255,.75)'; c.lineWidth = 2; c.strokeRect(9, 9, w - 18, h - 18); c.strokeStyle = 'rgba(214,240,255,.35)'; c.lineWidth = 1; c.strokeRect(14.5, 14.5, w - 29, h - 29);
    /* the yard, the path and the street, lightly */
    c.strokeStyle = 'rgba(190,228,255,.34)'; c.setLineDash([5, 5]); const P = (x, z) => [ox + (x - z) * R2 * k, oy + (x + z) * R2 / 2 * k], path = l => { c.beginPath(); l.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](...P(...p))); c.stroke(); }; path([[-84, 224], [-84, 350], [53, 350]]); path([[83, 350], [560, 350], [560, 336]]); path([[53, 224], [53, 372]]); path([[83, 224], [83, 372]]); c.setLineDash([]);
    /* who drew it */
    if (w > 560) { const a = Math.min(218, w * .3), x = w - 15 - a, y = h - 15 - 74; c.fillStyle = 'rgba(16,46,92,.8)'; c.fillRect(x, y, a, 74); c.strokeStyle = 'rgba(214,240,255,.6)'; c.strokeRect(x + .5, y + .5, a - 1, 73); c.beginPath(); c.moveTo(x, y + 40.5); c.lineTo(x + a, y + 40.5); c.moveTo(x + a * .56, y + 40.5); c.lineTo(x + a * .56, y + 74); c.stroke(); const pix = getComputedStyle(el).getPropertyValue('--pix'); c.fillStyle = '#dff2ff'; c.font = `24px ${pix}`; c.fillText('Crown Harbor', x + 10, y + 27); c.font = `17px ${pix}`; c.fillText('Drawn: T. Tooth', x + 10, y + 62); c.fillText(`${Object.keys(on).length} of ${ids.length}`, x + a * .56 + 10, y + 62); }
    dirty = 1;
  }
  /* now: how long it's been open. Each room's lines go down in turn, and then the ones that stand are colored in */
  function draw(now) {
    const d = dpr(), t = calm ? 9e9 : (now - t0) / 1000 - (from ? .1 : .55); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(paper, 0, 0); g.setTransform(d * k, 0, 0, d * k, d * ox, d * oy); g.imageSmoothingEnabled = true; let busy = t < 2.4;
    const diamond = id => { const [x, y] = iso(id); g.beginPath(); g.moveTo(x, y); g.lineTo(x + HALF, y + HALF / 2); g.lineTo(x, y + HALF); g.lineTo(x - HALF, y + HALF / 2); g.closePath(); };
    IDS.forEach((id, i) => {
      const l = on[id] || 0, n = save.next(id), me = id === pick, hot = id === hover, [x, y] = iso(id), a = pair(W, id, l || 1), s = Math.max(0, Math.min(1, (t - i * .045) / .3)), c = l ? Math.max(0, Math.min(1, (t - .35 - i * .05) / .25)) : 0; if (!a) { diamond(id); g.strokeStyle = 'rgba(200,232,255,.6)'; g.lineWidth = 1.2; g.stroke(); return; }
      if (!l) { diamond(id); g.fillStyle = me ? 'rgba(255,214,120,.2)' : hot ? 'rgba(160,215,255,.24)' : 'rgba(12,38,82,.32)'; g.fill(); g.setLineDash([4, 3]); g.lineWidth = 1; g.strokeStyle = me ? '#ffd977' : 'rgba(205,235,255,.7)'; g.stroke(); g.setLineDash([]); }
      if (s > 0 && c < 1) { g.globalAlpha = (l ? 1 - c * .8 : me || hot ? 1 : able(id) ? .68 : .4); const hh = a.h * s; g.drawImage(a.line, 0, 0, a.w * 3, hh * 3, x - a.ox, y - a.oy, a.w, hh); if (s < 1) { g.globalAlpha = 1; g.fillStyle = '#eaffff'; g.fillRect(x - a.ox, y - a.oy + hh - 1, a.w, 1); } }
      if (c > 0) { g.globalAlpha = c; g.filter = me ? 'brightness(1.16)' : hot ? 'brightness(1.1)' : 'none'; g.drawImage(a.color, x - a.ox, y - a.oy, a.w, a.h); g.filter = 'none'; if (c < 1) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = (1 - c) * .8; g.drawImage(a.color, x - a.ox, y - a.oy, a.w, a.h); g.globalCompositeOperation = 'source-over'; } }
      /* picked, and it isn't there yet: its colors come and go in the lines, which is what you'd be buying */
      if (!l && me && t > .8) { const p = calm ? .5 : .42 + .28 * Math.sin(now / 420); g.globalAlpha = p; g.drawImage(a.color, x - a.ox, y - a.oy, a.w, a.h); busy = true; } g.globalAlpha = 1;
    });
    if (t > .4) for (const id of [hover, pick]) if (id) { diamond(id); g.lineJoin = 'round'; g.lineWidth = 5 / k; g.strokeStyle = '#17153a'; g.stroke(); g.lineWidth = 2.4 / k; g.strokeStyle = id === pick ? '#ffd35e' : '#eaf7ff'; g.stroke(); }
    return busy;
  }

  /* ---------- the clipboard ---------- */
  function show(quiet) {
    const n = save.next(pick), l = on[pick] || 0, r = ROOMS[pick]; was = pick; spots.forEach(b => b.setAttribute('aria-pressed', b.dataset.room === pick)); requestAnimationFrame(() => { const M = sheet.parentNode, me = spots.find(b => b.dataset.room === pick); if (M.scrollWidth > M.clientWidth + 2 || M.scrollHeight > M.clientHeight + 2) M.scrollTo({ left: me.offsetLeft + me.offsetWidth / 2 - M.clientWidth / 2, top: me.offsetTop + me.offsetHeight / 2 - M.clientHeight / 2, behavior: calm ? 'auto' : 'smooth' }); });
    S.show({ title: r.name, tag: n ? l ? `Level ${n.to}` : 'New room' : 'Finished', pic: '<canvas class="dk-shot"></canvas>', html: `${quiet === 1 ? lesson(text) : ''}<div class="dk-level" role="img" aria-label="Level ${l} of 3">${[1, 2, 3].map(i => `<i class="${i <= l ? 'is-on' : n && i === n.to ? 'is-next' : ''}"></i>`).join('')}<span>${l ? `Level ${l} of 3` : 'Not built yet'}</span></div>${l ? `<p class="dk-now"><b>${n ? 'Now' : 'As good as it gets'}</b>${esc(r.text[l - 1])}</p>` : ''}${n ? `<p class="dk-next"><b>${l ? 'Next' : 'What it does'}</b>${esc(r.text[n.to - 1])}</p>` : ''}`,
      act: n ? button('doBuild', l ? 'Make it better' : 'Build it', 'hammer', n.cost, save.money) : '<p class="dk-done">Nothing left to do here but enjoy it.</p>' }, quiet);
    const b = page.$('doBuild'); if (b && !b.disabled) b.onclick = () => { const [x, y] = S.at(b); S.spray(x, y, 24, 260, S.gold, { up: 2.6 }); onBuild(pick, n.to); };
    shown = performance.now(); dirty = 1; shot(shown);
  }
  /* the picture on it: the next level's lines, then its colors washing down over them */
  function shot(now) {
    const c = q('.dk-shot'); if (!c) return false; const n = save.next(pick), a = pair(W, pick, n ? n.to : 3), d = dpr(), w = Math.round(c.clientWidth * d), h = Math.round(c.clientHeight * d); if (!w) return true; if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } const g = c.getContext('2d'); g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(170,220,255,.17)'; g.lineWidth = 1; for (let i = 0; i < w; i += 13 * d) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } if (!a) return true;
    const k = Math.min(w / (a.w + 8), h / (a.h + 8)), x = (w - a.w * k) / 2, y = (h - a.h * k) / 2, t = calm ? 1 : Math.min(1, Math.max(0, (now - shown - 180) / 420)); g.globalAlpha = 1 - t * .6; g.drawImage(a.line, x, y, a.w * k, a.h * k); g.globalAlpha = 1; if (t) { g.drawImage(a.color, 0, 0, a.w * 3, a.h * 3 * t, x, y, a.w * k, a.h * k * t); if (t < 1) { g.fillStyle = '#eaffff'; g.fillRect(x, y + a.h * k * t - 2 * d, a.w * k, 2 * d); } } return t < 1;
  }
  const choose = (id, go) => { if (id === pick) { if (go) { const b = page.$('doBuild'); if (b && !b.disabled) b.focus({ preventScroll: true }); } return; } pick = id; sound.play('card'); show(); };
  spots.forEach(b => { b.onclick = () => choose(b.dataset.room, true); b.onpointerenter = b.onfocus = () => { hover = b.dataset.room; dirty = 1; }; b.onpointerleave = b.onblur = () => { if (hover === b.dataset.room) hover = null; dirty = 1; }; }); S.walk(() => spots, b => choose(b.dataset.room));
  page.$('toPrac').onclick = onBack; wire(page, to); draw0(); show(1); new ResizeObserver(() => { draw0(); if (el.isConnected) shot(performance.now()); draw(performance.now()); }).observe(sheet);
  let still = true; S.loop(now => { if (!ready && W.here('rooms')) { ready = true; dirty = 1; if (!calm && !from) t0 = Math.max(t0, now - 500); shown = now; still = true; } if (dirty || draw.busy) { draw.busy = draw(now); dirty = 0; } if (still || now - shown < 700) still = shot(now); });
  if (!W.here('rooms')) W.rooms().catch(() => { /* the plans stay bare outlines, and still work */ });
  const me = spots.find(b => b.dataset.room === pick); if (at || built) me.focus({ preventScroll: true });
  if (built && !calm) setTimeout(() => { if (!el.isConnected) return; const [x, y] = S.at(me); S.spray(x, y, 46, 300, S.gold, { up: 3, g: 420, end: 1 }); sound.play('pick'); }, 260);
}
const CSS = `
.dp-game .dk-sheet{position:absolute;inset:6px 4px 10px;box-shadow:0 0 0 2px #0d2850,0 13px 0 rgba(16,5,24,.42),0 16px 26px rgba(16,5,24,.5)}
@media(max-aspect-ratio:1/1) and (max-height:640px){.dp-game .dk-plans .dk-main{overflow:auto;scrollbar-width:none}.dp-game .dk-sheet{inset:6px auto auto 4px;width:344px;height:max(100% - 16px,246px)}}      /* a small phone: a room is still big enough to touch, and the sheet slides */
.dp-game .dk-sheet::before,.dp-game .dk-sheet::after{content:"";position:absolute;z-index:2;top:-5px;bottom:-5px;width:15px;background:linear-gradient(90deg,#0f2f5e,#4d8cc9 38%,#9fd0f2 52%,#2c67a8 74%,#0c2850);box-shadow:0 0 0 2px #0a1f40,5px 8px 0 rgba(10,20,50,.35)}
.dp-game .dk-sheet::before{left:-8px}.dp-game .dk-sheet::after{right:-8px}
.dp-game .dk-plan{position:absolute;inset:0;width:100%;height:100%}
.dp-game .dk-open .dk-sheet{animation:dk-unroll .58s .12s cubic-bezier(.5,0,.2,1) backwards}@keyframes dk-unroll{0%{clip-path:inset(-20px 97% -40px -20px)}100%{clip-path:inset(-20px -20px -40px -20px)}}
.dp-game .dk-spots button{position:absolute;padding:0;border:0;background:none;color:#fff;cursor:pointer;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);display:grid;place-items:center;outline:0!important}
.dp-game .dk-spots span{display:grid;justify-items:center;gap:4px;pointer-events:none}
.dp-game .dk-spots b{padding:1px 8px 4px;background:#12305cd9;color:#a9cdec;font:400 clamp(17px,calc(17px*var(--k,1)),30px)/1 var(--pix);box-shadow:0 0 0 2px #0a1f40}
.dp-game .dk-spots .dk-can b{background:var(--amber);color:#2e1a36;box-shadow:0 0 0 2px #2e1a36,inset 0 2px #fff0b8}
.dp-game .dk-spots .dk-pips{display:flex;gap:3px;padding:3px 4px;background:#1c0d26d9}.dp-game .dk-pips u{width:clamp(6px,calc(7px*var(--k,1)),13px);height:clamp(6px,calc(7px*var(--k,1)),13px);background:#57406a}.dp-game .dk-pips .is-on{background:#ffd35e;box-shadow:inset 0 2px #fff4c4}.dp-game .dk-full .dk-pips .is-on{background:#6fe0c2;box-shadow:inset 0 2px #d9fff2}
.dp-game .dk-spots .dk-none.dk-can b{animation:dk-beat 1.7s ease-in-out infinite}@keyframes dk-beat{50%{filter:brightness(1.22)}}
.dp-game .dk-pencil{position:absolute;z-index:3;left:34px;bottom:-18px;rotate:-5deg;filter:drop-shadow(3px 7px 0 rgba(8,18,46,.45))}.dp-game .dk-weight{position:absolute;z-index:3;right:-4px;top:-12px;filter:drop-shadow(2px 8px 0 rgba(8,18,46,.45))}
.dp-game .dk-mug{position:absolute;z-index:3;left:2px;bottom:54px;filter:drop-shadow(4px 9px 0 rgba(8,18,46,.45))}.dp-game .dk-tri{position:absolute;z-index:3;left:26px;top:28px;opacity:.9;rotate:8deg;filter:drop-shadow(2px 5px 0 rgba(8,18,46,.4))}
.dp-game .dk-level{display:flex;align-items:center;gap:5px;margin-top:8px;font:400 21px/1 var(--pix);color:var(--soft)}.dp-game .dk-level i{width:26px;height:13px;background:#d8cadb;box-shadow:inset 0 0 0 2px #a593b3}.dp-game .dk-level .is-on{background:#2f9c7e;box-shadow:inset 0 0 0 2px #12594c,inset 0 5px #7fe0bd}.dp-game .dk-level .is-next{background:#ffe3a0;box-shadow:inset 0 0 0 2px #d9822b;animation:dk-beat 1.3s infinite}.dp-game .dk-level span{margin-left:6px}
.dp-game .dk-says :is(.dk-now,.dk-next){padding:7px 11px 9px;background:#efe6ee}.dp-game .dk-says .dk-next{background:#fff0cd;box-shadow:inset 4px 0 #e9a13b}.dp-game .dk-says :is(.dk-now,.dk-next) b{display:block;font:400 21px/1.1 var(--pix);color:var(--plum)}
.dp-game .dk-done{margin:0;padding:10px;text-align:center;font:400 22px/1.1 var(--pix);color:var(--teal)}
@media(max-width:900px),(max-height:560px){.dp-game :is(.dk-mug,.dk-tri,.dk-weight,.dk-pencil){display:none}}
@media(max-aspect-ratio:1/1){.dp-game .dk-sheet{inset:4px 2px 8px}.dp-game .dk-spots b{padding:0 4px 3px;font-size:16px}.dp-game .dk-says :is(.dk-now,.dk-next){padding:4px 8px 6px}}
`;
module.exports = { rooms, CSS, pair };
