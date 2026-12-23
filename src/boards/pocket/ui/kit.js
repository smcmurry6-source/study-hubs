/* Words into safe HTML, and the little pixel pictures the buttons use. */
'use strict';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const INK = { w: '#fff7e6', s: '#a2b5c8', a: '#ffc861', c: '#e4625a', t: '#57cbaf', k: '#241430' };
const pix = rows => `<svg viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges" aria-hidden="true">${rows.map((r, y) => [...r].map((v, x) => INK[v] ? `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${INK[v]}"/>` : '').join('')).join('')}</svg>`;
const ICONS = {
  on: ['....k......', '...kk...k..', 'kkkkk.k..k.', 'kkkkk..k.k.', 'kkkkk..k.k.', 'kkkkk.k..k.', '...kk...k..', '....k......'],
  off: ['....k......', '...kk......', 'kkkkk.k..k.', 'kkkkk..kk..', 'kkkkk..kk..', 'kkkkk.k..k.', '...kk......', '....k......'],
  close: ['kk.....kk', 'kkk...kkk', '.kkk.kkk.', '..kkkkk..', '...kkk...', '..kkkkk..', '.kkk.kkk.', 'kkk...kkk', 'kk.....kk'],
};
module.exports = { esc, icon: k => pix(ICONS[k]) };
