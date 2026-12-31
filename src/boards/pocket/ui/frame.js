/* A frame round a piece of the page, and the small pictures that go with it, at whole pixels of the screen, so they're as sharp as it is. A border-image can't be: Safari smooths one whatever image-rendering says, and stretches its
   middles by part of a pixel. A frame is a picture of 260 by 208, two pixels to a unit, cut in nine 52 in (tools/pocket/bake/win.py frame()); what goes along its sides comes round every 26. In more.js. */
'use strict';
const CUT = 52, W0 = 260, H0 = 208, EACH = 26, BITS = { clip: [0, 0, 104, 52], note: [104, 0, 64, 64], probe: [168, 0, 64, 64], lamp: [232, 0, 64, 64] };
const kept = {}, picture = src => kept[src] || (kept[src] = new Promise(f => { const i = new Image(); i.onload = () => f(i); i.onerror = () => { delete kept[src]; f(null); }; i.src = src; }));
const dpr = () => Math.min(4, window.devicePixelRatio || 1), times = want => Math.max(1, Math.round(dpr() * want));
const CSS = `.dp-game .dp-framed{position:relative;isolation:isolate}.dp-game .dp-frame{position:absolute;left:0;top:0;z-index:-1;pointer-events:none;image-rendering:pixelated}.dp-game canvas[data-bit]{display:block;image-rendering:pixelated}`;
/* el: what it's round. src: the picture. Its size is the page's --fpx, in points to a pixel of it, and it says back what it came to, in points to a unit, as --sg */
function frame(el, src) {
  const cv = document.createElement('canvas'); cv.className = 'dp-frame'; cv.setAttribute('aria-hidden', 'true'); el.classList.add('dp-framed'); el.prepend(cv); let img = null, was = '';
  const draw = () => {
    const d = dpr(), k = times(parseFloat(getComputedStyle(el).getPropertyValue('--fpx')) || 1), w = Math.round(el.offsetWidth * d), h = Math.round(el.offsetHeight * d); el.style.setProperty('--sg', 2 * k / d); if (!img || !w || !h || was === w + ' ' + h + ' ' + k) return; was = w + ' ' + h + ' ' + k;
    cv.width = w; cv.height = h; cv.style.width = w / d + 'px'; cv.style.height = h / d + 'px'; const g = cv.getContext('2d'), c = CUT * k, iw = w - c * 2, ih = h - c * 2, mw = W0 - CUT * 2, mh = H0 - CUT * 2; g.imageSmoothingEnabled = false;
    /* the middle, turned over every other time so it meets itself */
    if (iw > 0 && ih > 0) { g.save(); g.beginPath(); g.rect(c, c, iw, ih); g.clip(); for (let y = 0; y * mh * k < ih; y++) for (let x = 0; x * mw * k < iw; x++) { g.setTransform(x % 2 ? -k : k, 0, 0, y % 2 ? -k : k, c + (x + x % 2) * mw * k, c + (y + y % 2) * mh * k); g.drawImage(img, CUT, CUT, mw, mh, 0, 0, mw, mh); } g.restore(); }
    /* the sides: as many whole rounds as fit, each a pixel longer or shorter when they don't quite */
    const nx = Math.max(1, Math.round(iw / (EACH * k))), ny = Math.max(1, Math.round(ih / (EACH * k))), at = (n, l, i) => c + Math.round(i * l / n);
    if (iw > 0) for (let i = 0; i < nx; i++) { const s = CUT + i % (mw / EACH) * EACH, a = at(nx, iw, i), b = at(nx, iw, i + 1); g.drawImage(img, s, 0, EACH, CUT, a, 0, b - a, c); g.drawImage(img, s, H0 - CUT, EACH, CUT, a, h - c, b - a, c); }
    if (ih > 0) for (let i = 0; i < ny; i++) { const s = CUT + i % (mh / EACH) * EACH, a = at(ny, ih, i), b = at(ny, ih, i + 1); g.drawImage(img, 0, s, CUT, EACH, 0, a, c, b - a); g.drawImage(img, W0 - CUT, s, CUT, EACH, w - c, a, c, b - a); }
    /* the corners, no more of each than there's room for */
    const cx = Math.min(CUT, Math.ceil(w / 2 / k)), cy = Math.min(CUT, Math.ceil(h / 2 / k)); for (const [sx, dx] of [[0, 0], [W0 - cx, w - cx * k]]) for (const [sy, dy] of [[0, 0], [H0 - cy, h - cy * k]]) { g.clearRect(dx, dy, cx * k, cy * k); g.drawImage(img, sx, sy, cx, cy, dx, dy, cx * k, cy * k); }
  };
  new ResizeObserver(draw).observe(el); draw(); picture(src).then(i => { img = i; draw(); });
}
/* the small ones: <canvas data-bit="note" data-px="1">, in points to a pixel */
const bit = (id, px = 1) => `<canvas data-bit="${id}" data-px="${px}" aria-hidden="true"></canvas>`;
const bits = (el, src) => el.querySelectorAll('canvas[data-bit]').forEach(cv => { const [x, y, w, h] = BITS[cv.dataset.bit], d = dpr(), k = Math.max(1, Math.floor(d * cv.dataset.px + .01)); cv.width = w * k; cv.height = h * k; cv.style.width = w * k / d + 'px'; cv.style.height = h * k / d + 'px'; picture(src).then(i => { if (!i) return; const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(i, x, y, w, h, 0, 0, w * k, h * k); }); });
module.exports = { frame, bit, bits, CSS };
