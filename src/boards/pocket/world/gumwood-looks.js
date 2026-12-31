/* What Gumwood's germs look like, by id (looks.js says what each line is), Gingi apart: it is there from the first page. In the region's own script, which puts them with the rest. */
'use strict';
const { hex, C } = require('./kit.js'), { swap, colors, worn } = require('./looks.js');
const TREP = { voice: 'trep', sheet: 'trep', small: 'trepling', k: .8, w: .62, map: worn('trep'), goo: colors(['#a384e0', '#7a5cc4', '#c8aef2', '#54399a']), glow: [1, .8, 1.4], face: [-6, 60, 56], reach: 42, plates: [.62, .92], moves: { drill: 'spin', twist: 'spin', dart: 'dart' } };
const TANNY = { voice: 'tanny', sheet: 'tanny', small: 'tanling', k: .66, w: .62, map: swap(72, 65, 70), goo: colors(['#d0838a', '#a85a78', '#eeb0a2', '#783866']), glow: [1.3, .8, .9], face: [-8, 40, 56], reach: 48, plates: [.62, .85], moves: { poke: 'poke', spit: 'spit' }, tears: 1 };
module.exports = {
  trep: TREP,
  redtrep: { ...TREP, map: swap(71, 65, 70), goo: C.hot, glow: [1.4, .7, .7] },
  fuso: { voice: 'fuso', sheet: 'fuso', small: 'fusling', k: .8, w: .66, map: worn('fuso'), goo: colors(['#f0a03c', '#d2752f', '#fdc961', '#a24a32']), glow: [1.4, 1, .6], face: [-4, 56, 60], reach: 62, plates: [.62, .95], moves: { link: 'link', spear: 'dart', swing: 'swing' } },
  calculus: { voice: 'calculus', sheet: 'calculus', small: 'pebble', k: 1.05, w: 1.08, map: [[20, 73]], rage: [[20, 74]], numb: [[20, 62]], goo: C.rock, glow: [1.2, 1.1, .7], face: [-24, 62, 74], reach: 78, plates: [1.05, .9], moves: { slab: 'slam', grind: 'grind', fall: 'rocks' } },
  redcomplex: { voice: 'gingi', sheet: 'king', small: 'kinglet', k: 1, w: 1, map: swap(68, 69, 70), goo: C.hot, glow: [1.4, .7, .6], face: [-3, 58, 92], reach: 66, moves: { bite: 'bite', harden: 'harden', chomp: 'chomp', raft: 'rock' } },
  redtan: TANNY,
  gumboil: { voice: 'gingi', heard: ['splat', 'grow', 'grow'], sheet: 'gumboil', small: 'boilling', k: .92, w: 1.08, hides: 1, map: swap(24, 27, 21), goo: colors(['#ffe39a', '#f2b45c', '#fff6cf', '#d86a72']), glow: [1.4, 1, .8], face: [-6, 54, 88], reach: 72, plates: [1.05, .85], moves: { throb: 'bite', squirt: 'spit', gush: 'gush' } },
};
