/* A menu over the practice is a place, not a box: a full screen of something, with what's lying on it (docs/boards/game/ART_AND_SOUND.md). The drafting desk is Build's, the cork board is the notice board's, the bookcase is the library's. This draws what they
   share: the surface, the lamp and what it lights, the props (game/menu-desk.webp: tools/pocket/bake/desk.glsl), the tabs along the top, the clipboard beside it, and the dust and sparks. In desk.js, with its styles.
     scene(page, { kind, label, title, side: 'tabs along the top' { on, list: [{ name, icon, go }] }, money, lead, main, card, back, calm, url, from: which side it slides in from })
   answers { el, q, fx: { spray, rain }, loop(f): called with the time for as long as it's open, calm } */
'use strict';
const { esc, icon } = require('./kit.js'), { frame, CSS: FRAMES } = require('./frame.js'), PROPS = require('./props.json');
const P = 3, dpr = () => Math.min(3, window.devicePixelRatio || 1), dollars = n => '$' + n.toLocaleString('en-US');
/* ---------- the props ---------- */
let sheet = null, wait = null; const art = url => wait || (wait = new Promise(f => { const i = new Image(); i.onload = () => f(sheet = i); i.onerror = () => { wait = null; f(null); }; i.src = url('menu-desk.webp'); }));
/* one of them, px points to a pixel. f: which of its frames */
const prop = (name, px = 1, f = 0, cls = '') => `<canvas class="dk-prop ${cls}" data-prop="${name}" data-f="${f}" data-px="${px}" aria-hidden="true"></canvas>`;
function paint(cv) { const [w, h, ...at] = PROPS[cv.dataset.prop], [x, y] = at[cv.dataset.f] || at[0], d = dpr(), k = Math.max(1, Math.round(d * cv.dataset.px)); if (cv.width !== w * k) { cv.width = w * k; cv.height = h * k; } cv.style.width = w * k / d + 'px'; cv.style.height = h * k / d + 'px'; if (!sheet) return; const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; g.clearRect(0, 0, cv.width, cv.height); g.drawImage(sheet, x, y, w, h, 0, 0, w * k, h * k); }
const props = (el, url) => { const l = el.querySelectorAll('canvas[data-prop]'); l.forEach(paint); if (!sheet) art(url).then(() => l.forEach(paint)); };
const turn = (cv, f) => { cv.dataset.f = f; paint(cv); };
/* ---------- what it's all lying on ---------- */
const rnd = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const SURFACE = {
  wood(g, w, h) { const C = ['#3a1f33', '#4a2838', '#5a303c', '#6b3b44'], T = 26; for (let r = 0; r * T < h; r++) { const s = rnd(r * 3.1), base = 1 + Math.floor(s * 2.2); g.fillStyle = C[base]; g.fillRect(0, r * T, w, T); for (let i = 0; i < w / 5; i++) { const x = rnd(r * 77 + i) * w, y = rnd(r * 31 + i * 7) * (T - 4) + 2, l = 8 + rnd(i * 5 + r) * 46; g.fillStyle = C[rnd(i + r * 9) < .5 ? Math.max(0, base - 1) : Math.min(3, base + 1)]; g.fillRect(x | 0, r * T + (y + Math.sin(x * .05) * 1.5) | 0, l | 0, 1); } g.fillStyle = '#26132a'; g.fillRect(0, r * T, w, 1); g.fillStyle = C[Math.min(3, base + 1)]; g.fillRect(0, r * T + 1, w, 1); for (let x = rnd(r + 40) * 120; x < w; x += 150 + rnd(x) * 90) { g.fillStyle = '#26132a'; g.fillRect(x | 0, r * T, 1, T); g.fillRect(x + 4 | 0, r * T + 5, 2, 2); g.fillRect(x - 5 | 0, r * T + 5, 2, 2); } } },
  cork(g, w, h) { g.fillStyle = '#a8683f'; g.fillRect(0, 0, w, h); const C = ['#8f5435', '#c58a55', '#7a4430', '#d9a268', '#b47547']; for (let i = 0; i < w * h / 9; i++) { g.fillStyle = C[i % 5]; const k = rnd(i * 1.7) < .2 ? 2 : 1; g.fillRect(rnd(i) * w | 0, rnd(i + .37) * h | 0, k, 1); } },
  shelf(g, w, h) { SURFACE.wood(g, w, h); g.fillStyle = 'rgba(20,8,28,.45)'; g.fillRect(0, 0, w, h); },
  steel(g, w, h) { for (let y = 0; y < h; y++) { g.fillStyle = ['#343f63', '#37436a', '#313b5d'][Math.floor(rnd(y * 1.3) * 3)]; g.fillRect(0, y, w, 1); } for (let i = 0; i < w * h / 160; i++) { g.fillStyle = rnd(i) < .5 ? '#3f4b74' : '#2c3556'; g.fillRect(rnd(i * 3) * w | 0, rnd(i * 5) * h | 0, 10 + rnd(i * 7) * 50 | 0, 1); } },
};
function surface(cv, kind) { const r = cv.parentElement, w = Math.ceil(r.clientWidth / P), h = Math.ceil(r.clientHeight / P); if (!w || cv.width === w && cv.height === h) return; cv.width = w; cv.height = h; SURFACE[kind](cv.getContext('2d'), w, h); }

/* the clipboard: what's been picked. pic: html; facts: html; act: the button(s) */
const card = ({ pic, tag = '', title, html, act }) => `<div class="dk-pic">${pic}${tag ? `<em>${tag}</em>` : ''}</div><div class="dk-says"><h3 tabindex="-1">${esc(title)}</h3>${html}</div><div class="dk-act">${act}</div>`;
/* the button that does it: what it costs, and what's missing when there isn't enough */
const button = (id, words, icon, cost, money, more = '') => cost > money ? `<p class="dk-short">${dollars(cost - money)} to go</p><button type="button" class="dk-do" id="dp-${id}" disabled>${prop(icon, 1)}<span>${words}<b>${dollars(cost)}</b></span></button>` : `<button type="button" class="dk-do" id="dp-${id}" ${more}>${prop(icon, 1)}<span>${words}${cost ? `<b>${dollars(cost)}</b>` : ''}</span></button>`;

function scene(page, { kind = 'wood', cls = '', label, title, tabs, money, lent, lead = '', main, aside = true, back = 'Back to the practice', exit = 'toPrac', calm, url, from = '' }) {
  const p = page.sheet(`<div class="dk dk-${kind} ${cls} ${from ? 'dk-' + from : 'dk-open'} ${aside ? '' : 'dk-solo'}"><canvas class="dk-top0" aria-hidden="true"></canvas><i class="dk-glow"></i>${kind === 'wood' ? prop('trim', 1, 0, 'dk-lamp') : ''}
    <header class="dk-head"><h2>${esc(title)}</h2>${tabs ? `<div class="dp-tabs dk-tabs" role="group" aria-label="${esc(tabs.label)}">${tabs.list.map((t, i) => `<button type="button" id="dp-${tabs.id || 'side'}${i}" aria-pressed="${i === tabs.on}">${prop(t.icon, .5)}<span>${esc(t.name)}</span>${t.n ? `<i>${t.n}</i>` : ''}</button>`).join('')}</div>` : ''}${money === undefined ? '' : `<strong class="dk-purse" id="dp-purse">${dollars(money)}</strong>`}</header>
    <div class="dk-main">${main}</div>
    ${aside ? '<aside class="dk-side"><div class="dk-card" aria-live="polite"></div></aside>' : ''}
    <footer class="dk-foot">${lead ? `<p class="dk-lead">${lead}</p>` : ''}${lent ? `<p class="dp-lent"><span>Just bought: <b>${esc(lent.name)}</b></span><button type="button" class="dp-plain" id="dp-return">Give it back for ${dollars(lent.cost)}</button></p>` : ''}<button type="button" class="dp-plain dk-exit" id="dp-${exit}">${esc(back)}</button></footer>
    <canvas class="dk-fx" aria-hidden="true"></canvas></div>`, label);
  if (exit !== 'toPrac') { const x = Object.assign(document.createElement('button'), { type: 'button', id: 'dp-shut', innerHTML: icon('close'), title: 'Close' }); x.setAttribute('aria-label', 'Close this menu'); x.onclick = () => page.$(exit)?.click(); p.querySelector('.dk').before(x); }
  const el = p.querySelector('.dk'), q = s => el.querySelector(s), cv = q('.dk-fx'), ctx = cv.getContext('2d'), top = q('.dk-top0'), box = q('.dk-card'), jobs = []; let bits = [], last = 0, soft = 0, W = 0, H = 0, motes = 0;
  surface(top, kind); new ResizeObserver(() => surface(top, kind)).observe(el); props(el, url); if (box) frame(box.parentElement, url('menu-chart.webp'));
  if (tabs) tabs.list.forEach((t, i) => { const b = page.$((tabs.id || 'side') + i); if (i !== tabs.on) b.onclick = t.go; });
  /* sparks at a place on the screen; and coins, falling to one */
  const spray = (x, y, many, fast, tints, o = {}) => { if (calm) return; for (let i = 0; i < many; i++) { const a = o.up ? -Math.PI / 2 + (Math.random() - .5) * o.up : Math.random() * 6.283, v = fast * (.35 + Math.random() * .8); bits.push({ x, y, u: Math.cos(a) * v, v: Math.sin(a) * v, g: o.g ?? 260, t: 0, end: (o.end || .7) * (.6 + Math.random() * .6), r: Math.random() < .3 ? 2 : 1, c: tints[i % tints.length] }); } };
  const at = e => { const r = e.getBoundingClientRect(), b = el.getBoundingClientRect(); return [r.left - b.left + r.width / 2, r.top - b.top + r.height / 2]; };
  function tick(t) {
    if (!el.isConnected) return; requestAnimationFrame(tick); let dt = Math.min(.05, (t - last) / 1000); if (dt < .012 || !el.clientWidth) return; last = t; for (const f of jobs) f(t, dt);
    const w = Math.ceil(el.clientWidth / P), h = Math.ceil(el.clientHeight / P); if (w !== W || h !== H) { W = cv.width = w; H = cv.height = h; } if (!bits.length && !motes) return; if ((soft += dt) < .03 && bits.length === motes) return; /* dust alone is drawn at half the rate */ dt = Math.min(.05, soft); soft = 0; ctx.clearRect(0, 0, W, H);
    if (!calm && motes < 22 && Math.random() < dt * 5) { motes++; bits.push({ mote: 1, x: el.clientWidth * (.05 + Math.random() * .6), y: el.clientHeight * Math.random() * .7, u: 4 + Math.random() * 7, v: 3 + Math.random() * 5, g: 0, t: 0, end: 5 + Math.random() * 4, r: 1, c: '#ffe9a8' }); }
    bits = bits.filter(b => { if ((b.t += dt) < b.end) return true; if (b.mote) motes--; return false; }); for (const b of bits) { b.v += b.g * dt; b.x += b.u * dt; b.y += b.v * dt; ctx.globalAlpha = b.mote ? .55 * Math.sin(Math.PI * b.t / b.end) : Math.min(1, (1 - b.t / b.end) * 1.6); ctx.fillStyle = b.c; ctx.fillRect(b.x / P | 0, b.y / P | 0, b.r, b.r); }
  }
  if (!calm) bits.push({ mote: 1, x: 200, y: 90, u: 5, v: 4, g: 0, t: 0, end: 6, r: 1, c: '#ffe9a8' }), motes = 1; requestAnimationFrame(tick);
  /* the clipboard, turned to the next page */
  let first = true; const show = (o, quiet) => { const cv = box.parentElement; box.innerHTML = card(o); props(box, url); if (!calm && !quiet && !first) box.animate([{ transform: 'translateY(14px) rotate(.7deg)', opacity: .2 }, { transform: 'translateY(-3px)', opacity: 1, offset: .7 }, { transform: 'none' }], { duration: 210, easing: 'ease-out' }); first = false; return cv; };
  /* the arrow keys go to the nearest one that way, and it's picked as they get there */
  const walk = (list, pick) => { list().forEach(b => { b.onkeydown = e => { const way = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!way) return; e.preventDefault(); e.stopPropagation(); const [x, y] = at(b); let best = null, least = 1e9; for (const t of list()) { const [u, v] = at(t), along = (u - x) * way[0] + (v - y) * way[1], off = Math.abs((u - x) * way[1]) + Math.abs((v - y) * way[0]); if (along > 4 && along + off * 2 < least) { least = along + off * 2; best = t; } } if (best) { best.focus({ preventScroll: true }); best.scrollIntoView({ block: 'nearest', inline: 'nearest' }); pick(best); } }; }); };
  /* a nudge when the pointer comes to one, on inner (or itself). By script, not by :hover: an animation there takes the place of the one it came in with, which then plays again from nothing as the pointer leaves */
  const sway = (list, inner) => { if (!calm) list.forEach(b => { b.onpointerenter = e => { const t = inner ? b.querySelector(inner) : b; if (e.pointerType === 'mouse' && t && !t.getAnimations().length) t.animate([{ transform: 'none' }, { transform: 'rotate(1.4deg)', offset: .25 }, { transform: 'rotate(-1deg)', offset: .6 }, { transform: 'none' }], 800); }; }); };
  return { p, el, q, all: s => [...el.querySelectorAll(s)], card: box, show, spray, at, walk, sway, calm, loop: f => { jobs.push(f); }, props: () => props(el, url), gold: ['#fff6c9', '#ffc861', '#ff9d4a', '#7ff0cf'] };
}

const CSS = `${FRAMES}
.dp-game:has(.dk) #dp-panel#dp-panel{inset:0;width:100%;height:100%;max-height:none!important;animation:none;z-index:5}
.dp-game:has(#dp-panel:not([hidden]) .dk) :is(#dp-look,#dp-class,#dp-tools,#dp-hots){visibility:hidden}
.dp-game .dp-sheet.dp-sheet:has(>.dk){height:100%;max-height:none;padding:0;border:0;border-image:none;background:none;box-shadow:none;filter:none;overflow:hidden;overflow:clip}
.dp-game .dk{--ink:#fff1d6;--soft:#d9c3c4;--plum:#ffd98a;--line:#8a5a58;position:absolute;inset:0;display:grid;grid-template:auto minmax(0,1fr) auto/minmax(0,1fr) clamp(330px,29vw,500px);grid-template-areas:"head head" "main side" "foot foot";gap:10px 26px;padding:16px max(22px,1.8vw) 16px;color:var(--ink);background:#2a1530;isolation:isolate}
.dp-game .dk-solo{grid-template-columns:minmax(0,1fr);grid-template-areas:"head" "main" "foot"}
.dp-game .dk-prop{display:block;image-rendering:pixelated;pointer-events:none;flex:none}
.dp-game .dk-top0{position:absolute;inset:0;z-index:-3;width:100%;height:100%;image-rendering:pixelated}
.dp-game .dk-glow{position:absolute;inset:0;z-index:-2;pointer-events:none;background:radial-gradient(70% 90% at 36% 30%,rgba(255,205,120,.34),rgba(255,160,90,.1) 46%,transparent 64%),radial-gradient(120% 120% at 42% 40%,transparent 42%,rgba(14,5,24,.78))}
.dp-game .dk-steel .dk-glow{background:radial-gradient(80% 90% at 50% 20%,rgba(140,190,255,.16),transparent 60%),radial-gradient(120% 120% at 50% 40%,transparent 40%,rgba(10,8,30,.8))}
.dp-game .dk-fx{position:absolute;inset:0;z-index:6;width:100%;height:100%;image-rendering:pixelated;pointer-events:none}
.dp-game .dk-lamp{position:absolute;z-index:4;left:-22px;top:-74px;transform-origin:20% 0;filter:drop-shadow(0 14px 0 rgba(20,6,26,.35))}
.dp-game .dk-head{grid-area:head;display:flex;align-items:center;gap:16px 26px;min-height:58px;padding-right:66px}
.dp-game .dp-sheet .dk-head h2{margin:0;font:400 clamp(44px,6.6vh,64px)/.85 var(--pix);color:#fff7d6;text-shadow:0 3px #e0a24e,0 6px #7c2f45,0 9px #160a26;white-space:nowrap}
.dp-game .dk:has(.dk-lamp) .dk-head{padding-left:134px}
.dp-game .dk-purse{margin-left:auto;padding:5px 14px 8px;background:#1c0d26;color:#ffd166;box-shadow:inset 0 0 0 3px #b9812f,0 0 0 3px #160a26,0 5px 0 3px #0b041666;font:400 32px/1 var(--pix);white-space:nowrap}
.dp-game .dk-tabs{display:flex;gap:10px;margin:0}
.dp-game .dk .dk-tabs button{--c:#1c0d26;position:relative;display:flex;align-items:center;gap:7px;min-height:48px;padding:4px 15px 7px 9px;background:#5a3440;color:#f4dcc0;font:400 25px/1 var(--pix);box-shadow:inset 0 3px #ffffff1f,inset 0 -4px #0003,0 0 0 3px var(--c)}
.dp-game .dk .dk-tabs button i{min-width:22px;padding:1px 5px 3px;background:var(--coral);color:#fff;font:400 20px/1 var(--pix);text-align:center}
.dp-game .dk .dk-tabs [aria-pressed=true]{background:#fff1d6;color:#2e1a36;box-shadow:inset 0 -5px var(--amber),0 0 0 3px #1c0d26,0 0 0 6px #ffd98a}
@media(hover:hover){.dp-game .dk .dk-tabs button:not([aria-pressed=true]):hover{background:#7a4650;color:#fff}.dp-game .dk-tabs button:hover .dk-prop{filter:brightness(1.18)}}
.dp-game .dk-main{grid-area:main;position:relative;min-width:0;min-height:0}
.dp-game .dk-side{grid-area:side;position:relative;min-height:0;align-self:stretch;display:flex;filter:drop-shadow(0 14px 0 rgba(16,5,24,.4))}
.dp-game .dk-card{--ink:#2b2350;--soft:#5c5378;--plum:#8c2f4c;--line:#b9a7c9;--teal:#12695a;flex:1;min-width:0;display:flex;flex-direction:column;gap:10px;margin:calc(11px*var(--sg,1)) calc(12px*var(--sg,1));color:var(--ink);overflow:hidden}
.dp-game .dk-pic{position:relative;flex:1 1 200px;min-height:96px;max-height:min(58%,480px);overflow:hidden;background:#173f74;box-shadow:inset 0 0 0 3px #0d2850,0 0 0 3px #fff,0 0 0 5px #c9b9cf;margin:5px}
.dp-game .dk-pic>:is(img,canvas:not(.dk-prop)){position:absolute;inset:0;width:100%;height:100%;object-fit:contain;image-rendering:pixelated}
.dp-game .dk-pic em{position:absolute;right:0;top:0;padding:3px 10px 5px;background:var(--plum);color:#fff7e6;font:400 21px/1 var(--pix)}
.dp-game .dk-says{flex:0 1 auto;min-height:60px;overflow:auto;scrollbar-width:thin;font-size:16px;line-height:1.4;padding:0 6px}
.dp-game .dk-says h3{margin:0;outline:0;font:400 34px/1 var(--pix);color:var(--plum)}.dp-game .dk-says p{margin:8px 0 0}
.dp-game .dk-act{flex:none;margin-top:auto;padding:0 6px 5px;display:grid;gap:8px}
.dp-game .dk-do{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:64px;padding:4px 14px 8px;border:0;background:linear-gradient(#ffe08a,#ffc04a);color:#2e1a36;box-shadow:inset 0 3px #fff3bf,inset 0 -6px #d98a35,0 0 0 3px #17153a;font:400 29px/1 var(--pix);cursor:pointer}
.dp-game .dk-do .dk-prop{margin:-12px 0 -8px -6px}.dp-game .dk-do b{margin-left:9px;color:#7f2740;font-weight:400}
@media(hover:hover){.dp-game .dk-do:not(:disabled):hover{background:linear-gradient(#ffeeb0,#ffd070)}}
.dp-game .dk-do:active:not(:disabled){box-shadow:inset 0 4px #d98a35,0 0 0 3px #17153a}.dp-game .dk-do:disabled{background:#d9cfd8;color:#6b6078;box-shadow:inset 0 -6px #b9acbd,0 0 0 3px #6b6078;cursor:default}.dp-game .dk-do:disabled b{color:inherit}.dp-game .dk-do:disabled .dk-prop{filter:grayscale(1) opacity(.5)}
.dp-game .dk-short{margin:0;text-align:center;font:400 22px/1 var(--pix);color:#a3352f}
.dp-game .dk-foot{grid-area:foot;display:flex;align-items:center;gap:10px 20px;min-height:44px}
.dp-game .dk-lead{margin:0 auto 0 0;font-size:16px;font-weight:700;color:#ffe9c4;text-shadow:0 2px #160a26}
.dp-game .dk-foot .dp-lent{margin:0;color:#2e1a36;padding:3px 4px 3px 12px;gap:4px 12px}.dp-game .dk-foot .dp-lent button{width:auto;margin:0;color:#2e1a36;min-height:44px;padding:4px 14px 7px;background:#ffc861;box-shadow:0 0 0 3px #1c0d26,inset 0 2px #fff0b8,inset 0 -4px #d08a35;font:400 22px/1 var(--pix);text-decoration:none}
.dp-game .dk-foot .dk-exit{flex:none;width:auto;min-height:44px;margin:0 0 0 auto;padding:5px 18px 8px;background:#3a1d38;color:#fff1d6;font:400 23px/1 var(--pix);text-decoration:none;box-shadow:inset 0 3px #ffffff1c,0 0 0 3px #1c0d26}.dp-game .dk-foot .dk-lead~.dk-exit,.dp-game .dk-foot .dp-lent~.dk-exit{margin-left:0}
@media(hover:hover){.dp-game .dk-foot .dk-exit:hover{background:#5d2f55}}
.dp-game .dk-says .dp-new,.dp-game .dk-new{margin:0 0 9px;padding:8px 10px;background:#d5f2e8;color:#133f45}
.dp-game #dp-shut:has(~.dk){top:calc(20px + env(safe-area-inset-top));right:max(22px,1.8vw);z-index:7}
.dp-game .dk button:focus-visible{outline:3px solid #fff;outline-offset:3px}
@keyframes dk-drop{0%{transform:translateY(-70px) rotate(-14deg)}45%{transform:translateY(7px) rotate(7deg)}70%{transform:rotate(-3deg)}}@keyframes dk-in{0%{transform:translateX(70px) rotate(2deg);opacity:0}70%{transform:translateX(-6px)}}@keyframes dk-rise{0%{transform:translateY(60px);opacity:0}70%{transform:translateY(-5px)}}@keyframes dk-slam{0%{opacity:0;transform:scale(1.9)}60%{opacity:1;transform:scale(.95)}}@keyframes dk-on{0%{opacity:0}30%{opacity:.9}42%{opacity:.25}60%{opacity:1}}@keyframes dk-r{0%{transform:translateX(12vw);opacity:0}}@keyframes dk-l{0%{transform:translateX(-12vw);opacity:0}}@keyframes dk-slide{0%{transform:translateX(8vw)}}
.dp-game .dk-open .dk-lamp{animation:dk-drop .62s ease-out backwards}.dp-game .dk-open .dk-glow{animation:dk-on .5s .22s backwards}.dp-game .dk-open .dk-head h2{transform-origin:0 50%;animation:dk-slam .3s .3s backwards}.dp-game .dk-open .dk-tabs button{animation:dk-rise .3s calc(.36s + var(--i,0)*.06s) backwards}.dp-game .dk-open .dk-side{animation:dk-in .42s .34s cubic-bezier(.2,1,.4,1) backwards}
.dp-game .dk-right .dk-main{animation:dk-r .3s cubic-bezier(.2,.9,.3,1)}.dp-game .dk-left .dk-main{animation:dk-l .3s cubic-bezier(.2,.9,.3,1)}.dp-game :is(.dk-right,.dk-left) .dk-side{animation:dk-in .3s cubic-bezier(.2,.9,.3,1)}
.dp-game .dk-tabs button:nth-child(2){--i:1}.dp-game .dk-tabs button:nth-child(3){--i:2}.dp-game .dk-tabs button:nth-child(4){--i:3}.dp-game .dk-tabs button:nth-child(5){--i:4}
@media(prefers-reduced-motion:reduce){.dp-game .dk *{animation:none!important}}
@media(max-width:1180px){.dp-game .dk-lamp{display:none}.dp-game .dk:has(.dk-lamp) .dk-head{padding-left:0}}
@media(max-aspect-ratio:1/1){
  .dp-game .dk{grid-template:auto minmax(0,1fr) auto auto/minmax(0,1fr);grid-template-areas:"head" "main" "side" "foot";gap:9px;padding:calc(10px + env(safe-area-inset-top)) 11px calc(10px + env(safe-area-inset-bottom))}.dp-game .dk-solo{grid-template:auto minmax(0,1fr) auto/minmax(0,1fr);grid-template-areas:"head" "main" "foot"}
  .dp-game .dk-head{flex-wrap:wrap;gap:8px 12px;min-height:0;padding-right:56px}.dp-game .dp-sheet .dk-head h2{font-size:40px}.dp-game .dk-purse{font-size:26px;padding:3px 10px 6px}.dp-game .dk-tabs{order:3;flex:1 0 calc(100% + 56px);margin-right:-56px;gap:8px}
  .dp-game .dk .dk-tabs button{flex:1;justify-content:center;flex-direction:column;min-width:0;min-height:58px;padding:4px 2px 6px;gap:2px;font-size:20px}.dp-game .dk .dk-tabs .dk-prop{width:32px!important;height:32px!important}.dp-game .dk .dk-tabs button i{position:absolute;top:3px;right:3px}
  .dp-game .dk-side{max-height:42vh}.dp-game .dk-card{display:grid;grid-template:minmax(0,1fr) auto/112px minmax(0,1fr);gap:7px 9px;margin:10px 11px}.dp-game .dk-pic{min-height:84px;align-self:start;height:112px;max-height:none}.dp-game .dk-says{font-size:14.5px;line-height:1.3;padding:0 4px}.dp-game .dk-says h3{font-size:26px}.dp-game .dk-says p{margin-top:4px}.dp-game .dk-act{grid-column:1/-1;padding:0 3px 3px;gap:5px}.dp-game .dk-do{min-height:50px;font-size:25px}.dp-game .dk-pic em{font-size:18px;padding:2px 6px 4px}
  .dp-game .dk-foot{flex-wrap:wrap;min-height:0;gap:7px 12px}.dp-game .dk-lead{display:none}.dp-game .dk-foot .dk-exit{flex:1;font-size:21px}.dp-game .dk-foot .dp-lent{flex:1.15;min-width:0;padding:0;background:none;box-shadow:none}.dp-game .dk-foot .dp-lent span{display:none}.dp-game .dk-foot .dp-lent button{width:100%;margin:0;padding:4px 6px 7px;background:#fff3cf;box-shadow:0 0 0 3px #1c0d26,inset 0 -4px #e0bb7c;font:400 19px/1 var(--pix);text-decoration:none}.dp-game #dp-shut:has(~.dk){top:calc(10px + env(safe-area-inset-top));right:11px}
}
@media(max-width:350px){.dp-game .dk .dk-tabs .dk-prop{display:none}.dp-game .dk-card{grid-template-columns:84px minmax(0,1fr)}.dp-game .dk-pic{height:84px;min-height:70px}}
@media(min-aspect-ratio:1/1) and (max-height:520px){.dp-game .dk{gap:6px 14px;padding:8px max(12px,env(safe-area-inset-left));grid-template-columns:minmax(0,1fr) minmax(270px,38vw)}.dp-game .dk-solo{grid-template-columns:minmax(0,1fr)}.dp-game .dk-head{min-height:44px;gap:12px}.dp-game .dp-sheet .dk-head h2{font-size:34px}.dp-game .dk .dk-tabs button{min-height:44px;font-size:20px;padding:3px 9px 6px 5px}.dp-game .dk-tabs{gap:7px}.dp-game .dk-purse{font-size:24px;padding:3px 9px 5px}
  .dp-game .dk-foot .dp-lent{padding-block:0}.dp-game .dk-card{display:grid;grid-template:minmax(0,1fr) auto/84px minmax(0,1fr);gap:6px 8px;margin:9px 11px}.dp-game .dk-act{grid-column:1/-1}.dp-game .dk-pic{align-self:start;height:88px;min-height:56px;max-height:none}.dp-game .dk-pic em{font-size:16px;padding:1px 5px 3px}.dp-game .dk-says{font-size:14px;line-height:1.3}.dp-game .dk-says h3{font-size:25px}.dp-game .dk-says p{margin-top:4px}.dp-game .dk-do{min-height:44px;font-size:23px;padding-block:2px 6px}.dp-game .dk-lead{display:none}.dp-game .dk-foot .dk-exit{font-size:20px}.dp-game #dp-shut:has(~.dk){top:8px;right:max(12px,env(safe-area-inset-right))}}
@media(max-aspect-ratio:1/1) and (max-height:640px){.dp-game .dk{gap:7px}.dp-game .dk .dk-tabs button{min-height:44px}.dp-game .dk-card{grid-template-columns:78px minmax(0,1fr);margin:8px 9px;gap:5px 8px}.dp-game .dk-pic{height:78px;min-height:0}.dp-game .dk-pic em{font-size:15px;padding:1px 4px 3px}.dp-game .dk-do{min-height:46px;font-size:22px;padding-block:3px 7px}.dp-game .dk-do .dk-prop{margin-block:-20px}.dp-game .dk-foot .dk-exit,.dp-game .dk-foot .dp-lent button{font-size:18px;padding-inline:4px}}
@media(min-height:1000px) and (min-width:1600px){.dp-game .dk{gap:14px 34px;padding:22px 34px}.dp-game .dk-says{font-size:18.5px}.dp-game .dk-says h3{font-size:42px}.dp-game .dk-do{min-height:76px;font-size:36px}.dp-game .dk .dk-tabs button{min-height:56px;font-size:30px;padding-inline:12px 20px}.dp-game .dk-purse{font-size:38px}.dp-game .dk-lead{font-size:18px}.dp-game .dk-foot .dk-exit{font-size:27px;min-height:50px}}
`;
/* the colors of a book's tabs, and a page of it being turned, forward or back */
const HUES = ['#2f74b8', '#b2303f', '#2f7a53', '#b5651d', '#6c4aa6', '#1a7f76', '#a84664', '#8a5a2a', '#3c5aa0', '#7b3b6e'];
const flip = (el, way, calm) => { if (!calm) el.animate([{ transform: `perspective(1600px) rotateY(${way > 0 ? -62 : 34}deg)`, filter: 'brightness(.6)' }, { transform: 'perspective(1600px) rotateY(3deg)', filter: 'brightness(1.05)', offset: .75 }, { transform: 'none', filter: 'none' }], { duration: 330, easing: 'ease-out' }); };
module.exports = { HUES, flip, scene, prop, props, turn, paint, button, dollars, rnd, dpr, CSS };
