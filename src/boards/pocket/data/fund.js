/* What the harbor fund can do for the town, once there's no more to build or the story is over (docs/boards/game/CLINIC.md, "The harbor fund"). Each is done once, for `cost`, and can be seen from the practice from then on. Their words are data/fund-words.js's, in the second script.
     at    where the picture goes when it's done
     put   what stands there then, [sprite, x, z, its mirror, how much lower than the ground]: world/town.js draws them. `tree` and `bush` are the season's; the d_ ones are the catalog's own, so its sheet is fetched for them */
'use strict';
const TOWN = {
  lamps: { cost: 1500, at: [330, 0, 430], put: [-70, 60, 172, 300, 400, 500].map(x => ['lamp2', x, 432]) },
  boats: { cost: 2000, at: [200, 0, 470], put: [['boat', 158, 468, 0, 17], ['boat', 332, 486, 1, 17], ['d_crate', 262, 431], ['d_barrel', 276, 434]] },
  stall: { cost: 2500, at: [120, 0, 430], put: [['d_cakes', 116, 428], ['d_flour', 92, 431], ['d_cafe', 142, 431], ['d_cafechair', 154, 429, 1], ['d_cafechair', 132, 435]] },
  trees: { cost: 3000, at: [710, 0, 170], put: [['tree', 652, 84, 0], ['tree', 716, 52, 2], ['tree', 790, 84, 1], ['tree', 842, 146, 0], ['tree', 640, 292, 2], ['tree', 706, 346, 1], ['bush', 690, 74], ['bush', 756, 72], ['bush', 822, 118], ['bush', 668, 306]] },      // behind and to the sides: a tree in front would hide the rest
  benches: { cost: 3500, at: [690, 0, 180], put: [['d_bench', 690, 130], ['d_bench', 646, 178, 1], ['d_bench', 690, 236]] },
  telescope: { cost: 4000, at: [234, 0, 500], put: [['d_telescope', 234, 502, 0, 1]] },
  play: { cost: 5000, at: [750, 0, 185], put: [['d_bigtop', 752, 136], ['d_slide', 754, 184], ['d_horse', 750, 230], ['d_balloons', 730, 124]] },
  lens: { cost: 6000, at: [-20, 40, 554], put: [['d_buoy', 60, 540, 0, 17], ['d_buoy', 130, 570, 0, 17], ['d_buoy', -100, 520, 0, 17]] },
  fountain: { cost: 8000, at: [690, 0, 180], put: [['d_fountain', 690, 182]] },
};
module.exports = { TOWN };
