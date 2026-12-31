/* What Enamel Heights’ germs look like, by id (looks.js says what each line is). In the region's own script, which puts them with the rest. */
'use strict';
const { C } = require('./kit.js'), { swap, colors, worn } = require('./looks.js');
module.exports = {
  mutans: { voice: 'mutans', sheet: 'mutans', small: 'mutling', k: .66, w: .74, map: worn('mutans'), goo: colors(['#f2a65a', '#c9713f', '#ffd98a', '#8a4632']), glow: [1.4, 1, .6], face: [-4, 34, 62], reach: 52, plates: [.7, .7], moves: { acid: 'sling', stick: 'bite', brew: 'brew' } },
  lacto: { voice: 'lacto', sheet: 'lacto', small: 'lactling', k: .8, w: .62, map: worn('lacto'), goo: colors(['#e6e0c2', '#c5b88f', '#fff8df', '#94855f']), glow: [1.2, 1.2, .9], face: [-4, 52, 58], reach: 50, plates: [.62, .9], moves: { sour: 'spit', froth: 'froth' } },
  gremlin: { voice: 'gremlin', sheet: 'gremlin', small: 'gremling', k: .66, w: .66, map: worn('gremlin'), goo: colors(['#7fb7c9', '#4c86a4', '#b6e0e6', '#2f5a7c']), glow: [.7, 1.1, 1.4], face: [-4, 36, 60], reach: 50, plates: [.62, .7], moves: { grab: 'dart', snatch: 'snatch', dash: 'dash' } },
  whitespot: { voice: 'whitespot', sheet: 'whitespot', small: 'chalkling', k: 1, w: .95, map: [[15, 105], [17, 106]], goo: C.snow, glow: [1.1, 1.2, 1.4], face: [-4, 66, 80], reach: 66, plates: [.9, .9], moves: { chalk: 'bite', dust: 'dust', fade: 'fade' } },
  cavity: { voice: 'cavity', sheet: 'cavity', small: 'cavling', k: 1.15, w: 1.3, map: [[15, 107], [17, 108]], goo: C.rock, glow: [1.5, .9, .5], face: [-14, 44, 74], reach: 96, plates: [1.2, 1], moves: { soften: 'gape', crumble: 'crumble', hollow: 'hollow', ache: 'gape' } },
  groove: { voice: 'cavity', heard: ['splat', 'crunch'], sheet: 'groove', small: 'grooveling', k: .94, w: 1.12, hides: 1, map: swap(1, 5, 6), goo: colors(['#e0a860', '#b87a3e', '#fff1cf', '#8a5230']), glow: [1.3, 1.1, .8], face: [-6, 56, 90], reach: 76, plates: [1.1, .9], moves: { munch: 'bite', crumbs: 'pelt', crunch: 'chomp' } },
};
