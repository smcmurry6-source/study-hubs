/* What the Red Line's germs look like, by id (looks.js says what each line is). In the region's own script, which puts them with the rest.
   hides: how it looks isn't how much of it is left, but what the rules say of it (rules/habits.js wear): whether Highs and Lows is up or down, how far round the Gauge's needle has gone.
   frees: what's heard when it's beaten, if it isn't a puff: a car is let go.   train: The Storm and its cars come in together, along the platform (burrow.js aboard) */
'use strict';
const { swap, colors, worn } = require('./looks.js'), IRON = { map: swap(127, 58, 45), goo: colors(['#cfdef5', '#8f9bc0', '#fff6b4', '#5a5f8c']), glow: [1, 1, 1.5], chips: colors(['#8f9bc0', '#5a5f8c', '#cfdef5']) };
module.exports = {
  platelets: { voice: 'platelets', sheet: 'platelets', small: 'plateling', k: .84, w: .72, map: worn('platelets'), goo: colors(['#b48be0', '#7d5bb8', '#ead9ff', '#ffbb4d']), glow: [1.1, .8, 1.4], face: [-2, 50, 78], reach: 54, plates: [.7, .8], moves: { stack: 'stacking', shove: 'shoving', plug: 'plugging' } },
  mixup: { voice: 'mixup', sheet: 'mixup', small: 'mixling', k: .84, w: .74, map: worn('mixup'), goo: colors(['#ffd977', '#ff9c86', '#ffffff', '#94e2f8']), glow: [1.3, 1, .8], face: [-2, 48, 76], reach: 56, plates: [.72, .8], moves: { swap: 'swapping', scatter: 'scattering', spill: 'spilling' } },
  highlow: { voice: 'highlow', heard: ['slumped', 'hyped'], sheet: 'highlow', small: 'hiloling', k: .8, w: .6, hides: 1, map: worn('highlow'), goo: colors(['#ffe883', '#f7cf5c', '#ffffff', '#cfdef5']), glow: [1.4, 1.2, .8], face: [0, 40, 66], reach: 48, plates: [.6, .75], moves: { high: 'highing', low: 'lowing' } },
  gauge: { voice: 'gauge', heard: ['settled', 'risen', 'risen'], sheet: 'gauge', small: 'gaugeling', k: 1.1, w: 1.02, hides: 1, map: swap(9, 10, 45), goo: colors(['#f58c58', '#dd5a48', '#fff6b4', '#c9ced8']), glow: [1.5, .8, .6], face: [-6, 78, 96], reach: 80, plates: [.95, 1], moves: { hiss: 'hissing', pound: 'pounding', rise: 'rising' } },
  storm: { ...IRON, voice: 'storm', sheet: 'storm', small: 'stormling', k: 1.24, w: .92, face: [22, 72, 120], reach: 66, train: 1, plates: [1, 1.15], moves: { steam: 'steaming', pistons: 'pistoning', ram: 'ramming', whistle: 'whistling' } },
  car: { ...IRON, voice: 'car', frees: 'uncoupled', sheet: 'car', small: 'stormling', k: .5, w: .46, face: [6, 24, 58], reach: 40, train: 1, plates: [.4, .4], moves: { rattle: 'rattling', sway: 'swaying' } },
  clot: { voice: 'platelets', sheet: 'clot', small: 'clotling', k: 1, w: 1.16, map: swap(68, 73, 126), goo: colors(['#d8465a', '#96283e', '#ffb0b4', '#5e1830']), glow: [1.5, .7, .8], face: [-6, 60, 94], reach: 76, plates: [1.1, .95], moves: { jam: 'bite', halt: 'halt', plug: 'chomp' } },
};
