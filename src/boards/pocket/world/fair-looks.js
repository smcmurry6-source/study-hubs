/* What the Night Fair's germs look like, by id (looks.js says what each line is). In the region's own script, which puts them with the rest.
   hides: how it looks isn't how much of it is left, but what the rules say of it (rules/habits.js wear): whether the Ticket Taker's curtain is open, and which act the Ringmaster is on (the mask slips a little with each).
   Until its own sounds come (DP-17b), everybody here grumbles with Gumwood's */
'use strict';
const { swap, colors, worn } = require('./looks.js');
module.exports = {
  toffee: { voice: 'gingi', sheet: 'toffee', small: 'toffling', k: .84, w: .84, map: worn('toffee'), goo: colors(['#f5b05c', '#da8745', '#ffebb4', '#af5e3a']), glow: [1.4, 1, .6], face: [-2, 42, 80], reach: 58, plates: [.8, .8], moves: { stretch: 'oozing', pull: 'tugging', snap: 'twanging' } },
  ticket: { voice: 'trep', heard: ['card', 'light'], sheet: 'ticket', small: 'tickling', k: .86, w: .76, hides: 1, map: worn('ticket'), goo: colors(['#df7676', '#f6f1e2', '#ffd36b', '#93365a']), glow: [1.4, 1, .8], face: [-2, 52, 80], reach: 56, plates: [.76, .85], moves: { stub: 'stubbing', shuffle: 'dealing', reveal: 'revealing' } },
  firsttooth: { voice: 'tanny', sheet: 'firsttooth', small: 'toothling', k: .7, w: .62, map: worn('firsttooth'), goo: colors(['#fff4d6', '#e4c7a3', '#8fe0ff', '#ffffff']), glow: [1.2, 1.1, 1], face: [0, 36, 66], reach: 50, plates: [.62, .7], moves: { wobble: 'teetering', cry: 'bawling', kick: 'kicking' } },
  mirrormaze: { voice: 'calculus', sheet: 'mirrormaze', small: 'mirrling', k: 1.24, w: 1.06, map: swap(110, 102, 30), goo: colors(['#94e2f8', '#ecfdff', '#ffd977', '#3f95d8']), glow: [.8, 1.2, 1.5], chips: colors(['#c4f4fc', '#94e2f8', '#ffffff']), face: [-2, 74, 108], reach: 80, plates: [1, 1.1], moves: { glint: 'glinting', double: 'doubling', shatter: 'shattering' } },
  ringmaster: { voice: 'fuso', heard: ['poof', 'clang', 'grow'], sheet: 'ringmaster', small: 'sweetling', k: 1.36, w: .8, hides: 1, map: swap(27, 90, 52), goo: colors(['#f27557', '#ffd36b', '#ffffff', '#a62c42']), glow: [1.6, 1.1, .8], face: [-9, 90, 72], reach: 56, plates: [.66, 1.1], moves: { whip: 'whipping', juggle: 'juggling', finale: 'finishing', encore: 'encoring' } },
};
