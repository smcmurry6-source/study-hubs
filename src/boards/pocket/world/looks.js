/* What each germ looks like in the burrow, by id: Gingi's, and each region's five once its own script has come (<region>-looks.js; docs/boards/game/ART_AND_SOUND.md has the recipe).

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
const LOOKS = {
  gingi: { voice: 'gingi', k: 1, w: 1, goo: C.goo, glow: [.8, 1.3, .7], face: [-3, 50, 82], reach: 66 },
};
/* a region's own three ramps, [sore, healed]: ground, moss and what grows on it. gumwood.js and the map swap them */
const HEALED = [[24, 75], [25, 76], [26, 77]];
/* The small one that rides on Timmy's head, lives in the Terrarium, naps on Mason and is made in clay: three pictures, sitting, breathing and hopping. The thin ones have their own; everybody else is a small Gingi in
   their colors. Those can turn up at home before their region's script has, so of another region's germs these are the part that is here: whose pictures it borrows, and the three ramps it wears */
const PALS = { toffee: ['palA', 49, 48, 21], ticket: ['palD', 3, 48, 50], firsttooth: ['palJ', 23, 86, 87], trep: ['palT', 64, 65, 66], fuso: ['palF', 67, 4, 14], mutans: ['palM', 99, 99, 100], lacto: ['palL', 101, 48, 102], gremlin: ['palR', 103, 65, 104], wisp: ['palW', 102, 98, 103], faecalis: ['palE', 103, 103, 104], raft: ['palO', 92, 92, 93], screw: ['palS', 8, 56, 49], overbite: ['palB', 44, 56, 52], elastic: ['palK', 87, 86, 89], candida: ['palC', 65, 10, 24], fever: ['palV', 42, 30, 9], lacework: ['palY', 52, 10, 102], echo: ['palX', 63, 13, 61], crack: ['palQ', 2, 23, 43], bats: ['palH', 53, 21, 122], platelets: ['palP', 52, 11, 53], mixup: ['palI', 21, 44, 53], highlow: ['palN', 90, 34, 53] };
const pal = id => (PALS[id] || ['palG'])[0], worn = id => swap(...PALS[id].slice(1)), ABROAD = {}; for (const id in PALS) if (!LOOKS[id]) ABROAD[id] = { ...LOOKS.gingi, map: worn(id) };
module.exports = { HEALED, pal, worn, swap, colors, of: id => LOOKS[id] || ABROAD[id] || LOOKS.gingi, RAGE, NUMB, LOOKS };
