/* Words into safe HTML, and the small pictures: every instrument, charm and stop from icons.webp, and the pixel ones the buttons use. */
'use strict';
const PICTURES = require('../data/pictures.js');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const INK = { w: '#fff7e6', s: '#a2b5c8', a: '#ffc861', c: '#e4625a', t: '#57cbaf', k: '#241430' };
const pix = rows => `<svg viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges" aria-hidden="true">${rows.map((r, y) => [...r].map((v, x) => INK[v] ? `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${INK[v]}"/>` : '').join('')).join('')}</svg>`;
const ICONS = {
  on: ['....k......', '...kk...k..', 'kkkkk.k..k.', 'kkkkk..k.k.', 'kkkkk..k.k.', 'kkkkk.k..k.', '...kk...k..', '....k......'],
  off: ['....k......', '...kk......', 'kkkkk.k..k.', 'kkkkk..kk..', 'kkkkk..kk..', 'kkkkk.k..k.', '...kk......', '....k......'],
  close: ['kk.....kk', 'kkk...kkk', '.kkk.kkk.', '..kkkkk..', '...kkk...', '..kkkkk..', '.kkk.kkk.', 'kkk...kkk', 'kk.....kk'],
  closer: ['...kkk...', '...kkk...', '...kkk...', 'kkkkkkkkk', 'kkkkkkkkk', 'kkkkkkkkk', '...kkk...', '...kkk...', '...kkk...'],
  further: ['.........', '.........', '.........', 'kkkkkkkkk', 'kkkkkkkkk', 'kkkkkkkkk', '.........', '.........', '.........'],
  house: ['....k....', '...kkk...', '..kkkkk..', '.kkkkkkk.', 'kkkkkkkkk', '.kkkkkkk.', '.kkk.kkk.', '.kkk.kkk.', '.kkk.kkk.'],
  pot: ['..kk.kk..', '.kkk.kkk.', '..kkkkk..', '....k....', '.kkkkkkk.', '.kkkkkkk.', '..kkkkk..', '..kkkkk..', '..kkkkk..'],
  bag: ['...kkk...', '..k...k..', '.kkkkkkk.', 'kkkkkkkkk', 'kkkaaakkk', 'kkkaaakkk', 'kkkkkkkkk', 'kkkkkkkkk', '.kkkkkkk.'],
};
/* one square of icons.webp; its size is the box's --s (pocket.css). Decoration: the words beside it say what it is */
const at = new Map(PICTURES.names.map((n, i) => [n, [i % PICTURES.cols, Math.floor(i / PICTURES.cols)]]));
const pic = (name, more = '') => { const [x, y] = at.get(name); return `<i class="dp-ico ${more}" style="--x:${x};--y:${y}" aria-hidden="true"></i>`; };
/* words you can count on: 1 day, 2 days */
const count = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
/* an iPhone's silent mode mutes the game too, so there the words say so. A newer iPad calls itself a Mac, one you can touch */
const nav = typeof navigator === 'undefined' ? { userAgent: '' } : navigator, apple = (/iPhone|iPod|iPad/.exec(nav.userAgent) || [/Macintosh/.test(nav.userAgent) && nav.maxTouchPoints > 1 ? 'iPad' : ''])[0];
/* the three sides of Build, on top of both */
const tabs = on => `<div class="dp-tabs" role="group" aria-label="What to buy">${['Rooms', 'Decor', 'People'].map((t, i) => `<button type="button" id="dp-side${i}" aria-pressed="${i === on}">${t}</button>`).join('')}</div>`;
module.exports = { tabs, apple, esc, pic, count, icon: k => pix(ICONS[k]), sheet: PICTURES };
