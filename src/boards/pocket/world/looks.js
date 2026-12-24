/* What each germ looks like in the burrow, by id: a new region adds its five here (docs/boards/game/ART_AND_SOUND.md has the recipe).

     sheet    its sprites, and small: the one it turns into when it's beaten or makes friends
     k        how tall it is beside Gingi, w how wide: where hits, plates and numbers land, and how close Timmy stands
     map      the ramps it wears, [baked in, drawn in]; rage and numb are what it wears angry and numb (Gingi's, if it doesn't say)
     goo      what flies off it, glow the light it gives
     face     its portrait: how far from its feet the middle is, and how wide a piece to cut
     moves    how it does each of its moves, by the move's id: one of the ways in burrow.js, or its region's own (enamel.js ways). One that isn't here goes by the move's numbers
     voice    what it grumbles with (sound/list.json); with 'roar' after it, what it's like when it's cross
     reach    how near Timmy it comes for a hit; plates: how wide and high its tartar sits on it
   Gingi has none of this: its three sheets are the first ones, and it comes in two sizes. */
'use strict';
const { hex, C } = require('./kit.js');
const swap = (slime, belly, spot) => [[15, slime], [16, belly], [17, spot]], colors = a => a.map(hex);
const RAGE = swap(58, 59, 60), NUMB = swap(61, 62, 63);
const TREP = { voice: 'trep', sheet: 'trep', small: 'trepling', k: .8, w: .62, map: swap(64, 65, 66), goo: colors(['#a384e0', '#7a5cc4', '#c8aef2', '#54399a']), glow: [1, .8, 1.4], face: [-6, 60, 56], reach: 42, plates: [.62, .92], moves: { drill: 'spin', twist: 'spin', dart: 'dart' } };
const TANNY = { voice: 'tanny', sheet: 'tanny', small: 'tanling', k: .66, w: .62, map: swap(72, 65, 70), goo: colors(['#d0838a', '#a85a78', '#eeb0a2', '#783866']), glow: [1.3, .8, .9], face: [-8, 40, 56], reach: 48, plates: [.62, .85], moves: { poke: 'poke', spit: 'spit' }, tears: 1 };
/* a Raft is four of these, in a boat (crew) */
const RAFT = { voice: 'rafter', sheet: 'rafter', small: 'rowling', k: .46, w: .42, map: swap(92, 92, 93), goo: colors(['#ff9f6b', '#d86a4a', '#ffd0a0', '#97403f']), glow: [1.4, 1, .7], face: [-6, 24, 44], reach: 40, plates: [.42, .5], crew: 1, moves: { row: 'row', splash: 'splash' } };
const LOOKS = {
  gingi: { voice: 'gingi', k: 1, w: 1, goo: C.goo, glow: [.8, 1.3, .7], face: [-3, 50, 82], reach: 66 },
  trep: TREP,
  redtrep: { ...TREP, map: swap(71, 65, 70), goo: C.hot, glow: [1.4, .7, .7] },
  fuso: { voice: 'fuso', sheet: 'fuso', small: 'fusling', k: .8, w: .66, map: swap(67, 4, 14), goo: colors(['#f0a03c', '#d2752f', '#fdc961', '#a24a32']), glow: [1.4, 1, .6], face: [-4, 56, 60], reach: 62, plates: [.62, .95], moves: { link: 'link', spear: 'dart', swing: 'swing' } },
  calculus: { voice: 'calculus', sheet: 'calculus', small: 'pebble', k: 1.05, w: 1.08, map: [[20, 73]], rage: [[20, 74]], numb: [[20, 62]], goo: C.rock, glow: [1.2, 1.1, .7], face: [-24, 62, 74], reach: 78, plates: [1.05, .9], moves: { slab: 'slam', grind: 'grind', fall: 'rocks' } },
  redcomplex: { voice: 'gingi', sheet: 'king', small: 'kinglet', k: 1, w: 1, map: swap(68, 69, 70), goo: C.hot, glow: [1.4, .7, .6], face: [-3, 58, 92], reach: 66, moves: { bite: 'bite', harden: 'harden', chomp: 'chomp', raft: 'rock' } },
  redtan: TANNY,
  mutans: { voice: 'mutans', sheet: 'mutans', small: 'mutling', k: .66, w: .74, map: swap(99, 99, 100), goo: colors(['#f2a65a', '#c9713f', '#ffd98a', '#8a4632']), glow: [1.4, 1, .6], face: [-4, 34, 62], reach: 52, plates: [.7, .7], moves: { acid: 'sling', stick: 'bite', brew: 'brew' } },
  lacto: { voice: 'lacto', sheet: 'lacto', small: 'lactling', k: .8, w: .62, map: swap(101, 48, 102), goo: colors(['#e6e0c2', '#c5b88f', '#fff8df', '#94855f']), glow: [1.2, 1.2, .9], face: [-4, 52, 58], reach: 50, plates: [.62, .9], moves: { sour: 'spit', froth: 'froth' } },
  gremlin: { voice: 'gremlin', sheet: 'gremlin', small: 'gremling', k: .66, w: .66, map: swap(103, 65, 104), goo: colors(['#7fb7c9', '#4c86a4', '#b6e0e6', '#2f5a7c']), glow: [.7, 1.1, 1.4], face: [-4, 36, 60], reach: 50, plates: [.62, .7], moves: { grab: 'dart', snatch: 'snatch', dash: 'dash' } },
  whitespot: { voice: 'whitespot', sheet: 'whitespot', small: 'chalkling', k: 1, w: .95, map: [[15, 105], [17, 106]], goo: C.snow, glow: [1.1, 1.2, 1.4], face: [-4, 66, 80], reach: 66, plates: [.9, .9], moves: { chalk: 'bite', dust: 'dust', fade: 'fade' } },
  cavity: { voice: 'cavity', sheet: 'cavity', small: 'cavling', k: 1.15, w: 1.3, map: [[15, 107], [17, 108]], goo: C.rock, glow: [1.5, .9, .5], face: [-14, 44, 74], reach: 96, plates: [1.2, 1], moves: { soften: 'gape', crumble: 'crumble', hollow: 'hollow', ache: 'gape' } },
  wisp: { voice: 'wisp', sheet: 'wisp', small: 'wispling', k: .7, w: .62, map: swap(102, 98, 103), goo: colors(['#ffd97a', '#f2a65a', '#fff6cf', '#c96f4a']), glow: [1.5, 1.2, .7], face: [-6, 46, 60], reach: 50, plates: [.6, .75], moves: { spark: 'zap', jolt: 'zap', shoot: 'shoot' } },
  faecalis: { voice: 'faecalis', sheet: 'faecalis', small: 'faecling', k: .62, w: .72, map: swap(103, 103, 104), goo: colors(['#7fb7c9', '#4c86a4', '#b6e0e6', '#2f5a7c']), glow: [.8, 1.1, 1.4], face: [-6, 32, 62], reach: 52, plates: [.7, .62], moves: { nudge: 'bite', lunge: 'lunge' } },
  raft: RAFT, rafter: RAFT,
  /* hides: it's shut until it has been found, and its second set of pictures is it with the door open */
  fourthcanal: { voice: 'fourthcanal', sheet: 'fourthcanal', small: 'canalling', k: 1.05, w: .95, map: swap(94, 94, 95), goo: colors(['#8fa66b', '#6f8a5e', '#c7d79a', '#4a6350']), glow: [.9, 1.3, 1], face: [0, 60, 88], reach: 66, plates: [.9, .95], hides: 1, moves: { seep: 'seep', swell: 'swell', flare: 'flare' } },
  lodger: { voice: 'lodger', sheet: 'lodger', small: 'lodgling', k: 1.15, w: 1.2, map: swap(112, 112, 113), goo: colors(['#a08fc4', '#74649c', '#cfc2ea', '#4c3f70']), glow: [1.1, .95, 1.5], face: [-10, 70, 84], reach: 84, plates: [1.15, 1.05], moves: { mutter: 'mutter', rattle: 'rattle', slam: 'slam' } },
};
/* a region's own three ramps, [sore, healed]: ground, moss and what grows on it. gumwood.js and the map swap them */
const HEALED = [[24, 75], [25, 76], [26, 77]];
/* the small one that rides on Timmy's head, lives in the Terrarium and naps on Floss: three pictures, sitting, breathing and hopping. The thin ones have their own; everybody else is a small Gingi in their colors */
const pal = id => ({ trep: 'palT', fuso: 'palF', mutans: 'palM', lacto: 'palL', gremlin: 'palR', wisp: 'palW', faecalis: 'palE', rafter: 'palO' })[(LOOKS[id] || LOOKS.gingi).sheet] || 'palG';
module.exports = { HEALED, pal, of: id => LOOKS[id] || LOOKS.gingi, RAGE, NUMB, LOOKS };
