/* What can be bought for the practice: ten sets of twelve, ten things to put down, a wallpaper and a floor (docs/boards/game/CLINIC.md, "Decorating").
   Nothing in the game's own script requires this. tools/build-boards.js puts it, with where each picture is, in game/decor.json, which is fetched with the
   drawings the first time they're wanted, so 120 pieces cost the game's first download nothing.

   things: [id, name, price, where, wide, deep, how many of it, and what's special]. The id is for good: it's in people's saves.
     where   f the floor; w a wall, where deep is how many rows; r a rug, which lies under furniture and in the ways through
     special back  it has a back, so it goes four ways round; the rest go two (a rug that's round or square, one)
             move  [frames, how many a second]
             lamp  [height, how far, how bright, color, halo]
   paper, floor: [id, name, price, colors, pattern]. A wallpaper's colors are the paper's and its pattern's; a floor's are the first and second tile's. Each is a
     ramp in tools/pocket/bake/mats.js, and the pattern is one of tools/pocket/bake/decorpaper.py's */
'use strict';
const warm = [1.4, 1.02, .62], gold = [1.5, 1.05, .5], fire = [1.6, .85, .4], cool = [.7, 1.05, 1.5], sea = [.6, 1.2, 1.4], pale = [1.15, 1.1, 1];
module.exports = {
  harbor: { name: 'Harbor', things: [
    ['dinghy', 'Dinghy sofa', 950, 'f', 4, 2, 2, { back: 1 }], ['crate', 'Crab crate', 120, 'f', 2, 2, 2], ['barrel', 'Rope barrel', 60, 'f', 1, 1, 3], ['buoy', 'Buoy lamp', 220, 'f', 1, 1, 2, { lamp: [18, 58, .6, fire, .16] }],
    ['anchor', 'Old anchor', 260, 'f', 2, 1, 1], ['tank', 'Fish tank', 700, 'f', 3, 1, 1, { move: [4, 2.4], lamp: [14, 46, .45, sea, .14] }], ['wheel', 'Ship’s wheel', 340, 'w', 3, 2, 1], ['oars', 'Crossed oars', 180, 'w', 2, 2, 1],
    ['net', 'Net and floats', 90, 'w', 3, 1, 2], ['ropemat', 'Rope mat', 150, 'r', 3, 3, 2]], paper: ['waves', 'Rolling waves', 240, [61, 62], 1], floor: ['deck', 'Deck boards', 280, [29, 20], 11] },
  bakery: { name: 'Bakery', things: [
    ['cakes', 'Cake case', 800, 'f', 3, 2, 1, { back: 1, lamp: [16, 44, .45, warm, .1] }], ['oven', 'Bread oven', 900, 'f', 2, 2, 1, { back: 1, move: [4, 7], lamp: [10, 60, .6, fire, .16] }], ['cafe', 'Café table', 200, 'f', 2, 2, 2], ['cafechair', 'Café chair', 70, 'f', 1, 1, 4, { back: 1 }],
    ['flour', 'Flour sacks', 60, 'f', 2, 1, 2], ['racks', 'Cooling rack', 260, 'f', 2, 1, 1, { back: 1 }], ['menu', 'Menu board', 150, 'w', 2, 2, 1], ['pans', 'Copper pans', 180, 'w', 3, 1, 1],
    ['pretzel', 'Pretzel sign', 220, 'w', 2, 2, 1], ['gingham', 'Gingham rug', 140, 'r', 3, 3, 2]], paper: ['cherries', 'Cherries', 220, [4, 21], 2], floor: ['checker', 'Checkerboard', 300, [10, 11], 12] },
  botanical: { name: 'Botanical', things: [
    ['fig', 'Fiddle-leaf fig', 240, 'f', 2, 2, 2], ['bench', 'Garden bench', 420, 'f', 4, 2, 2, { back: 1 }], ['fountain', 'Tooth fountain', 1200, 'f', 3, 3, 1, { move: [4, 5] }], ['cacti', 'Three cacti', 110, 'f', 2, 1, 2],
    ['dome', 'Glowing flower', 300, 'f', 1, 1, 1, { lamp: [15, 48, .5, gold, .18] }], ['orchid', 'Orchid stand', 180, 'f', 1, 1, 2], ['trellis', 'Ivy trellis', 200, 'w', 2, 2, 2], ['ferns', 'Hanging ferns', 120, 'w', 2, 1, 2],
    ['pressed', 'Pressed leaves', 90, 'w', 2, 1, 1], ['mossrug', 'Moss rug', 160, 'r', 3, 3, 2]], paper: ['fronds', 'Fern fronds', 240, [35, 19], 3], floor: ['terracotta', 'Terracotta', 280, [33, 43], 13] },
  clockwork: { name: 'Clockwork', things: [
    ['grandfather', 'Grandfather clock', 850, 'f', 2, 1, 1, { back: 1, move: [4, 4] }], ['geartable', 'Gear table', 380, 'f', 2, 2, 1], ['rivet', 'Riveted armchair', 520, 'f', 2, 2, 2, { back: 1 }], ['musicbox', 'Music box', 300, 'f', 1, 1, 1, { move: [4, 3] }],
    ['pipelamp', 'Pipe lamp', 260, 'f', 1, 1, 2, { lamp: [16, 58, .6, warm, .16] }], ['robot', 'Wind-up robot', 600, 'f', 1, 1, 1, { move: [4, 3] }], ['cuckoo', 'Cuckoo clock', 280, 'w', 1, 1, 1, { move: [4, 2] }], ['gears', 'Turning gears', 450, 'w', 2, 2, 1, { move: [4, 5] }],
    ['gauges', 'Pressure gauges', 160, 'w', 2, 1, 1], ['clockrug', 'Clock rug', 220, 'r', 3, 3, 1]], paper: ['cogs', 'Brass cogs', 260, [6, 7], 4], floor: ['copper', 'Copper plates', 340, [43, 33], 14] },
  observatory: { name: 'Observatory', things: [
    ['telescope', 'Telescope', 1000, 'f', 2, 2, 1, { back: 1 }], ['moon', 'Moon globe', 350, 'f', 1, 1, 1, { lamp: [13, 54, .55, pale, .2] }], ['orrery', 'Orrery', 1100, 'f', 2, 2, 1, { move: [8, 3], lamp: [15, 46, .5, gold, .16] }], ['daybed', 'Stargazer’s daybed', 640, 'f', 4, 2, 1, { back: 1 }],
    ['charts', 'Books and charts', 70, 'f', 1, 1, 3], ['starlamp', 'Star lamp', 280, 'f', 1, 1, 2, { lamp: [19, 62, .6, gold, .2] }], ['starchart', 'Star chart', 320, 'w', 3, 2, 1, { lamp: [12, 26, .25, cool, .06] }], ['comet', 'Brass comet', 190, 'w', 2, 1, 1],
    ['phases', 'Phases of the moon', 170, 'w', 3, 1, 1], ['skyrug', 'Night-sky rug', 260, 'r', 3, 3, 1]], paper: ['stars', 'Constellations', 280, [63, 30], 5], floor: ['midnight', 'Midnight boards', 320, [63, 56], 11] },
  carnival: { name: 'Carnival', things: [
    ['horse', 'Carousel horse', 1000, 'f', 2, 1, 1, { back: 1, move: [6, 4] }], ['popcorn', 'Popcorn cart', 750, 'f', 2, 2, 1, { back: 1, lamp: [18, 52, .55, gold, .16] }], ['bigtop', 'Reading tent', 880, 'f', 3, 3, 1, { back: 1, lamp: [8, 34, .4, warm, .06] }], ['drum', 'Drum stool', 90, 'f', 1, 1, 4],
    ['striker', 'High striker', 480, 'f', 1, 1, 1, { back: 1 }], ['balloons', 'Balloons', 80, 'f', 1, 1, 3, { move: [4, 1.6] }], ['masks', 'Paper masks', 120, 'w', 2, 1, 1], ['marquee', 'Marquee star', 300, 'w', 2, 2, 1, { move: [2, 2], lamp: [11, 46, .5, gold, .2] }],
    ['bunting', 'Bunting', 70, 'w', 4, 1, 4], ['bigtoprug', 'Big-top rug', 180, 'r', 3, 3, 2]], paper: ['stripes', 'Big-top stripes', 220, [10, 21], 6], floor: ['stardust', 'Sawdust and stars', 300, [37, 30], 15] },
  cabin: { name: 'Cabin', things: [
    ['stove', 'Potbelly stove', 700, 'f', 2, 2, 1, { back: 1, move: [4, 7], lamp: [7, 62, .65, fire, .18] }], ['rocker', 'Rocking chair', 360, 'f', 2, 2, 2, { back: 1 }], ['logs', 'Log pile', 50, 'f', 2, 1, 2], ['canoe', 'Canoe bookcase', 620, 'f', 2, 1, 1, { back: 1 }],
    ['stump', 'Stump table', 90, 'f', 1, 1, 2], ['bear', 'Carved bear', 540, 'f', 1, 1, 1, { back: 1 }], ['snowshoes', 'Snowshoes', 130, 'w', 2, 2, 1], ['walllamp', 'Wall lantern', 140, 'w', 1, 1, 4, { lamp: [7, 50, .55, fire, .18] }],
    ['quilt', 'Hanging quilt', 240, 'w', 3, 2, 1], ['plaid', 'Plaid rug', 190, 'r', 3, 3, 2]], paper: ['logwall', 'Log wall', 280, [5, 6], 7], floor: ['pine', 'Wide pine', 260, [33, 29], 11] },
  modern: { name: 'Clean Modern', things: [
    ['couch', 'Low couch', 900, 'f', 4, 2, 2, { back: 1 }], ['egg', 'Egg chair', 680, 'f', 2, 2, 2, { back: 1 }], ['glasstable', 'Glass table', 420, 'f', 3, 2, 1], ['arc', 'Arc lamp', 380, 'f', 2, 1, 1, { back: 1, lamp: [22, 66, .6, pale, .14] }],
    ['snake', 'Snake plant', 100, 'f', 1, 1, 3], ['records', 'Record player', 560, 'f', 2, 1, 1, { back: 1, move: [4, 4] }], ['ring', 'Ring light', 260, 'w', 2, 2, 1, { lamp: [11, 58, .55, pale, .18] }], ['abstract', 'Big abstract', 500, 'w', 3, 2, 1],
    ['ledge', 'Floating shelf', 140, 'w', 3, 1, 2], ['whiterug', 'Round white rug', 240, 'r', 3, 3, 2]], paper: ['arches', 'Soft arches', 260, [4, 33], 8], floor: ['concrete', 'Pale concrete', 320, [57, 38], 16] },
  old: { name: 'Old Practice', things: [
    ['oldchair', 'Antique dental chair', 1100, 'f', 2, 2, 1, { back: 1 }], ['cabinet', 'Instrument cabinet', 620, 'f', 2, 1, 1, { back: 1 }], ['treadle', 'Treadle drill', 440, 'f', 1, 1, 1], ['molar', 'Giant model molar', 380, 'f', 2, 2, 1],
    ['jars', 'Apothecary jars', 160, 'f', 1, 1, 2], ['banker', 'Banker’s lamp', 240, 'f', 1, 1, 2, { lamp: [15, 52, .55, [.8, 1.4, .8], .14] }], ['toothchart', 'Tooth chart', 150, 'w', 2, 2, 1], ['shopsign', 'Old shop sign', 280, 'w', 3, 1, 1],
    ['photos', 'Faded photographs', 110, 'w', 2, 1, 2], ['runner', 'Worn runner', 130, 'r', 4, 2, 3]], paper: ['damask', 'Faded damask', 240, [36, 33], 9], floor: ['hex', 'Little hexagons', 340, [38, 8], 17] },
  kids: { name: 'Kids', things: [
    ['slide', 'Little slide', 600, 'f', 3, 2, 1, { back: 1 }], ['blocks', 'Building blocks', 60, 'f', 1, 1, 3], ['teddy', 'Giant teddy', 450, 'f', 2, 2, 1, { back: 1 }], ['shark', 'Shark beanbag', 380, 'f', 2, 2, 2, { back: 1 }],
    ['train', 'Toy train', 500, 'f', 3, 3, 1, { move: [8, 5] }], ['nightlight', 'Moon night-light', 120, 'f', 1, 1, 2, { lamp: [8, 46, .5, gold, .2] }], ['mural', 'Crayon mural', 110, 'w', 3, 2, 1], ['growth', 'Growth chart', 90, 'w', 1, 2, 1],
    ['kite', 'Kite', 130, 'w', 2, 2, 1], ['hopscotch', 'Hopscotch rug', 150, 'r', 5, 2, 1]], paper: ['clouds', 'Fluffy clouds', 220, [44, 32], 10], floor: ['puzzle', 'Puzzle mat', 280, [28, 30], 18] },
};
