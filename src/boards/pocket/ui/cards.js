/* The places on the going-down page, each a framed picture of it over its button: a tick on one that's finished, and one that isn't open yet is a dark shape with a question mark over it. Drawn at whole pixels of the screen, so
   they're sharp on every one. The pictures: tools/pocket/bake/places.py, 240 by 176 each, three to a row. In more.js. */
'use strict';
const W = 240, H = 176, EDGE = 6, TICK = 32;
const CSS = `.dp-game .dp-rope>*{position:relative}.dp-game .dp-card1{position:absolute;left:50%;top:calc(var(--S)*1px);translate:-50% 0;isolation:isolate;pointer-events:none;transition:transform .2s cubic-bezier(.3,1.7,.5,1),filter .2s}.dp-game .dp-card1 canvas{display:block;image-rendering:pixelated}
.dp-game .dp-card1::after{content:'';position:absolute;inset:0;z-index:-1;background:rgba(10,8,32,.5);transform:translate(3px,4px)}
.dp-game .dp-rope [aria-pressed=true] .dp-card1,.dp-game .dp-rope>div:not([data-shut]) .dp-card1{transform:translateY(calc(var(--S)*-3px));filter:drop-shadow(0 0 9px rgba(255,200,97,.85))}
.dp-game .dp-rope button:not([aria-pressed=true]) .dp-card1{filter:brightness(.92)}
.dp-game .dp-card1 i{position:absolute;inset:0;display:grid;place-items:center;font:400 calc(var(--S)*32px)/1 var(--pix);color:#ffd98a;text-shadow:2px 0 #17153a,-2px 0 #17153a,0 2px #17153a,0 -2px #17153a,2px 2px #17153a,-2px 2px #17153a,2px -2px #17153a,-2px -2px #17153a,0 5px #17153a,0 0 18px rgba(255,190,90,.75);animation:dp-ask1 2.6s ease-in-out infinite}
.dp-game .dp-rope>:nth-child(even) .dp-card1 i{animation-delay:-1.3s}@keyframes dp-ask1{50%{transform:translateY(calc(var(--S)*-2px))}}
.dp-game .dp-lit1 .dp-rope>*>.dp-card1{animation:dp-hang .42s calc(.9s + var(--i)*.09s) cubic-bezier(.3,1.5,.5,1) backwards}@keyframes dp-hang{0%{transform:translateY(70%) rotate(-9deg) scale(.5);opacity:0}}
@media(hover:hover){.dp-game .dp-rope button:not([aria-pressed=true]):hover .dp-card1{transform:translateY(calc(var(--S)*-2px));filter:none}}
@media(prefers-reduced-motion:reduce){.dp-game .dp-card1,.dp-game .dp-card1 i{animation:none!important;transition:none}}`;
const card = (i, shut) => `<div class="dp-card1" style="--i:${i}" aria-hidden="true"><canvas></canvas>${shut ? '<i>?</i>' : ''}</div>`;
/* a tick on a green seal, a pixel at a time */
let seal = null;
function ticked() {
  if (seal) return seal; seal = document.createElement('canvas'); seal.width = seal.height = TICK; const g = seal.getContext('2d'), disc = (r, c) => { g.fillStyle = c; for (let y = 0; y < TICK; y++) { const v = y + .5 - TICK / 2, l = Math.round(Math.sqrt(Math.max(0, r * r - v * v))); if (l) g.fillRect(TICK / 2 - l, y, l * 2, 1); } };
  disc(16, '#17153a'); disc(14, '#c8ffe9'); disc(12.4, '#1f9f80'); g.fillStyle = '#36c79f'; for (let y = 5; y < 16; y++) { const v = y + .5 - 16, l = Math.round(Math.sqrt(Math.max(0, 153 - v * v))); g.fillRect(16 - l, y, l * 2, 1); }
  for (const [o, c] of [[2, '#0e5c4c'], [0, '#ffffff']]) { g.fillStyle = c; for (let i = 0; i < 16; i++) { const x = 8 + i, y = i < 5 ? 14 + i : 18 - (i - 5); g.fillRect(x, y + o - 1, 1, 5); } } return seal;
}
/* el: a card. n: which place. o: { S: points to a pixel of the room, on, told, shut } */
function hang(el, img, n, o) {
  const cv = el.querySelector('canvas'), d = Math.min(3, window.devicePixelRatio || 1), k = Math.round(o.S * d), w = 60 * k, h = 46 * k; let m = Math.max(1, Math.round(k / 3)); const e = () => EDGE * m; while ((w - e() * 2) / m > W || (h - e() * 2) / m > H) m++;
  const key = [w, m, n, o.on, o.told, o.shut].join(); if (cv.dataset.is === key) return; cv.dataset.is = key; cv.width = w; cv.height = h; cv.style.width = w / d + 'px'; cv.style.height = h / d + 'px'; const g = cv.getContext('2d'), box = (i, c) => { g.fillStyle = c; g.fillRect(i * m, i * m, w - i * 2 * m, h - i * 2 * m); }; g.imageSmoothingEnabled = false;
  const [hi, mid, lo] = o.on ? ['#fff3cf', '#ffc861', '#d9822b'] : o.shut ? ['#6d72b4', '#4b4f92', '#343768'] : ['#ffffff', '#e6e2ee', '#a9a3c4']; box(0, '#17153a'); box(1, mid); g.fillStyle = hi; g.fillRect(m, m, w - 2 * m, m); g.fillRect(m, m, m, h - 2 * m); g.fillStyle = lo; g.fillRect(m, h - 2 * m, w - 2 * m, m); g.fillRect(w - 2 * m, m, m, h - 2 * m); box(EDGE - 1, '#17153a');
  const a = w - e() * 2, b = h - e() * 2, fine = a / m >= 130, cw = fine ? Math.ceil(a / m) : 180, ch = fine ? Math.ceil(b / m) : Math.round(180 * b / a); g.save(); g.beginPath(); g.rect(e(), e(), a, b); g.clip(); if (!fine) { g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; } /* a small window on an old screen: there's no room for a pixel each */ g.drawImage(img, n % 3 * W + (W - cw >> 1), (n / 3 | 0) * H + (H - ch >> 1), cw, ch, e(), e(), fine ? cw * m : a, fine ? ch * m : b);
  if (o.shut) { for (const [how, c] of [['saturation', '#808080'], ['multiply', '#4a4c9a'], ['multiply', '#8d90d8']]) { g.globalCompositeOperation = how; g.fillStyle = c; g.fillRect(e(), e(), a, b); } g.globalCompositeOperation = 'source-over'; } g.restore();
  g.fillStyle = '#17153a'; for (const [x, y] of [[0, 0], [w - m, 0], [0, h - m], [w - m, h - m]]) g.clearRect(x, y, m, m); if (o.told) { const t = fine ? TICK * m : 16 * k; g.drawImage(ticked(), w - t - 3 * m, h - t - 3 * m, t, t); }
}
/* the place's picture, small, for the screen on the wall */
const small = {};
function mini(img, n, w, h) { if (small[n]) return small[n]; const c = small[n] = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, n % 3 * W, (n / 3 | 0) * H + (H - W * h / w) / 2, W, W * h / w, 0, 0, w, h); return c; }
module.exports = { card, hang, mini, CSS };
