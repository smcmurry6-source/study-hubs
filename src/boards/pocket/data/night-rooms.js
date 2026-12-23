/* What each room does for a night, by its level (docs/boards/game/CLINIC.md). Prices, pictures and what a room does by day are DP-08's. */
'use strict';
module.exports = {
  steri: { block: [4, 5, 6] },          // Block at the start of every fight
  hygiene: { scaling: [1, 1, 1], more: [0, 1, 1], polish: [0, 0, 1] },      // Scaling does 1 more; offered more often; one free upgrade
  xray: { see: ['tough', 'all', 'boss'] },                                 // whose next two moves show
  pharmacy: { dose: [1, 1, 1], free: [0, 0, 1] },                          // Dose starts higher; one free Medicine a night
  break: { health: [1, 2, 2] },
  lab: { upgrade: [1, 1, 1], starts: [0, 0, 1] },                          // upgrades before you go; choose from three starting instruments
  kids: { reroll: [1, 2, 3] },
  surgery: { charms: [1, 2, 2], carry: [0, 0, 1] },                        // more boss charms to choose from; keep one for the next night
  garden: { encounter: [1, 1, 1], rare: [0, 1, 1], pair: [0, 0, 1] },      // one more encounter on every path
};
