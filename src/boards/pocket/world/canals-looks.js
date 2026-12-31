/* What the Canals’ germs look like, by id (looks.js says what each line is). In the region's own script, which puts them with the rest. */
'use strict';
const { swap, colors, worn } = require('./looks.js');
/* a Raft is four of these, in a boat (crew) */
const RAFT = { voice: 'rafter', sheet: 'rafter', small: 'rowling', k: .46, w: .42, map: worn('raft'), goo: colors(['#ff9f6b', '#d86a4a', '#ffd0a0', '#97403f']), glow: [1.4, 1, .7], face: [-6, 24, 44], reach: 40, plates: [.42, .5], crew: 1, moves: { row: 'row', splash: 'splash' } };
module.exports = {
  wisp: { voice: 'wisp', sheet: 'wisp', small: 'wispling', k: .7, w: .62, map: worn('wisp'), goo: colors(['#ffd97a', '#f2a65a', '#fff6cf', '#c96f4a']), glow: [1.5, 1.2, .7], face: [-6, 46, 60], reach: 50, plates: [.6, .75], moves: { spark: 'zap', jolt: 'zap', shoot: 'shoot' } },
  faecalis: { voice: 'faecalis', sheet: 'faecalis', small: 'faecling', k: .62, w: .72, map: worn('faecalis'), goo: colors(['#7fb7c9', '#4c86a4', '#b6e0e6', '#2f5a7c']), glow: [.8, 1.1, 1.4], face: [-6, 32, 62], reach: 52, plates: [.7, .62], moves: { nudge: 'bite', lunge: 'lunge' } },
  raft: RAFT, rafter: RAFT,
  /* hides: it's shut until it has been found, and its second set of pictures is it with the door open */
  fourthcanal: { voice: 'fourthcanal', sheet: 'fourthcanal', small: 'canalling', k: 1.05, w: .95, map: swap(94, 94, 95), goo: colors(['#8fa66b', '#6f8a5e', '#c7d79a', '#4a6350']), glow: [.9, 1.3, 1], face: [0, 60, 88], reach: 66, plates: [.9, .95], hides: 1, moves: { seep: 'seep', swell: 'swell', flare: 'flare' } },
  lodger: { voice: 'lodger', sheet: 'lodger', small: 'lodgling', k: 1.15, w: 1.2, map: swap(112, 112, 113), goo: colors(['#a08fc4', '#74649c', '#cfc2ea', '#4c3f70']), glow: [1.1, .95, 1.5], face: [-10, 70, 84], reach: 84, plates: [1.15, 1.05], moves: { mutter: 'mutter', rattle: 'rattle', slam: 'slam' } },
  brokenfile: { voice: 'faecalis', sheet: 'brokenfile', small: 'fileling', k: 1.2, w: 1, map: swap(15, 7, 45), goo: colors(['#dfe6ee', '#9fb0c4', '#ffffff', '#6c7f98']), glow: [.9, 1.1, 1.4], face: [-4, 84, 96], reach: 74, plates: [.95, 1.15], moves: { poke: 'dart', twist: 'spin', fling: 'fling' } },
};
