/* Striped candy, with a word in it: every region has one (ui/notice.js WRAPS says where). candy(w) gives what draws it, at x, y, z, so big, turned so far. */
'use strict';
const { hex } = require('./kit.js');
const STRIPE = ['#fff3dc', '#ee8f8a'].map(hex), candy = w => (x, y, z, k, r) => { const E = w.E, c = Math.cos(r), s = Math.sin(r), q = (dx, dy, a, b, turn, col) => E.fx(0, x + (dx * c - dy * s) * k, y + (dx * s + dy * c) * k, z + 1, a * k, b * k, r + turn, 0, STRIPE[col], 1, false); q(-5, 0, 1.7, 1.7, .78, 0); q(5, 0, 1.7, 1.7, .78, 1); q(0, 0, 3.6, 2.2, 0, 0); q(-1.7, 0, .7, 2.2, 0, 1); q(1.5, 0, .7, 2.2, 0, 1); };
module.exports = { candy };
