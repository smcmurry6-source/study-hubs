/* What each room does for a night, by its level (docs/boards/game/CLINIC.md). Names, prices and words are rooms.js's; what one does by day is day-rooms.js's. */
'use strict';
module.exports = {
  steri: { block: [3, 4, 5] },          // Block at the start of every fight
  hygiene: { scaling: [1, 1, 1], more: [0, 1, 1], polish: [0, 0, 1] },      // Scaling does 1 more; offered more often; one free upgrade
  xray: { see: ['tough', 'all', 'boss'] },                                 // whose next two moves show
  pharmacy: { dose: [1, 1, 2], free: [0, 1, 1] },                          // Dose starts higher; one free Medicine a night
  break: { health: [1, 2, 3] },
  lab: { upgrade: [0, 1, 1], starts: [3, 3, 5] },                          // an upgrade before you go; how many to choose one more starting instrument from
  kids: { reroll: [1, 2, 3] },
  surgery: { charms: [1, 2, 2], carry: [0, 0, 1] },                        // more of a tough germ's charms to choose from; keep one for the next night
  garden: { encounter: [1, 1, 1], rare: [0, 1, 1], pair: [0, 0, 1] },      // one more encounter on every path; each has a charm or a better instrument to offer; three offers, not two
};
