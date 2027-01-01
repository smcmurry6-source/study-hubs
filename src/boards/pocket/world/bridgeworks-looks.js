/* What the Bridgeworks' germs look like, by id (looks.js says what each line is). In the region's own script, which puts them with the rest. */
'use strict';
const { swap, colors, worn } = require('./looks.js');
module.exports = {
  screw: { voice: 'screw', sheet: 'screw', small: 'screwling', k: .8, w: .62, map: worn('screw'), goo: colors(['#c9d2dc', '#8d9bb0', '#f2f6fa', '#d9a441']), glow: [1.1, 1.1, 1.3], face: [-6, 50, 60], reach: 44, plates: [.62, .8], moves: { rattle: 'rattleoff', spin: 'spin', strip: 'strip' } },
  overbite: { voice: 'overbite', sheet: 'overbite', small: 'bitling', k: .9, w: .9, map: worn('overbite'), goo: colors(['#6fb7a6', '#3f8a80', '#b5e3d2', '#f4ecd8']), glow: [.8, 1.3, 1.1], face: [-10, 44, 72], reach: 58, plates: [.9, .8], moves: { gape: 'gape', chomp: 'hugebite' } },
  elastic: { voice: 'elastic', sheet: 'elastic', small: 'elastling', k: .74, w: .66, map: worn('elastic'), goo: colors(['#ff8fb4', '#d65a8c', '#ffd0e0', '#8f3a6a']), glow: [1.4, .8, 1.1], face: [-4, 42, 58], reach: 46, plates: [.64, .75], moves: { stretch: 'stretch', snap: 'snap' } },
  dentures: { voice: 'dentures', sheet: 'dentures', small: 'dentling', k: 1.05, w: 1.05, map: swap(11, 1, 21), goo: colors(['#f29aa0', '#d06a78', '#fff6e6', '#a84a60']), glow: [1.3, .9, .9], face: [-10, 58, 88], reach: 66, plates: [1, .9], moves: { chatter: 'chatter', clack: 'clack', bite: 'fullset' } },
  bruxa: { voice: 'bruxa', sheet: 'bruxa', small: 'bruxling', k: 1.15, w: 1.2, map: swap(121, 121, 122), goo: colors(['#8d86c9', '#5f579e', '#c9c4ee', '#f4ecd8']), glow: [1.1, .95, 1.5], face: [-12, 68, 90], reach: 84, plates: [1.15, 1.05], moves: { grind: 'gnashing', clench: 'clench', gnaw: 'gnaw', gnash: 'gnashing' } },
  highspot: { voice: 'overbite', heard: ['rattle', 'grow', 'grow'], sheet: 'highspot', small: 'spotling', k: 1.04, w: 1.06, hides: 1, map: swap(7, 57, 110), goo: colors(['#ffd977', '#e0a441', '#fff4cc', '#5f8fd0']), glow: [1.3, 1.15, .8], face: [-6, 60, 92], reach: 72, plates: [1, .9], moves: { tap: 'bite', rock: 'bite', topple: 'topple' } },
};
