/* Small helpers and the light and spark colors both places share. */
'use strict';
const PI = Math.PI, TAU = PI * 2;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
const rand = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255);
const C = {
  warm: [1.4, 1.02, .6], fire: [1.5, .85, .4], cool: [.62, .86, 1.4], teal: [.5, 1.3, 1.1], gold: hex('#ffd36b'), white: [1, 1, 1],
  goo: ['#93d469', '#5fb45e', '#c7ec85', '#35905a'].map(hex), hot: ['#f58c58', '#dd5a48', '#ffc07c', '#7c1d3f'].map(hex),
  rock: ['#c2a98a', '#a08578', '#ddcaa3', '#7a616a'].map(hex), spark: ['#fffbdb', '#ffec9c', '#fbd36b'].map(hex),
  mint: ['#d2f7dc', '#96e2bd', '#5fc7a0'].map(hex), dust: ['#f1e6c4', '#ddcaa3', '#c2a98a'].map(hex),
  snow: ['#ffffff', '#e8f1fc', '#cfdef5'].map(hex), coral: hex('#ff9c86'), blue: hex('#8fe0ff'),
};
const EASE = {
  io: k => k < .5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k), out: k => 1 - (1 - k) ** 3, in: k => k * k * k, lin: k => k,
  back: k => 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2,
  bounce: k => { const n = 7.56, d = 2.75; return k < 1 / d ? n * k * k : k < 2 / d ? n * (k -= 1.5 / d) * k + .75 : k < 2.5 / d ? n * (k -= 2.25 / d) * k + .9375 : n * (k -= 2.625 / d) * k + .984; },
};
/* a layer of a place's scenery, and the same again in the mirror past either end: a wide window, or a sheet to one side of it, sees further than it was painted */
const across = (E, V, layer) => (n, at, x, y, z, o) => {
  layer(n, at, x, y, z, o); const s = E.SPR[n], r = s && s.f[0]; if (!r) return; const left = Math.round(x) - r[4], right = left + r[2];
  if (left > 0) layer(n, at, left - r[4], y, z, { ...o, sx: -1 }); if (right < V.right) layer(n, at, right + r[2] - r[4], y, z, { ...o, sx: -1 });
};
module.exports = { PI, TAU, clamp, lerp, rand, pick, hex, C, EASE, across };
