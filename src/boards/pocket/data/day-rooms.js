/* What each room does by day, by its level (docs/boards/game/CLINIC.md). night-rooms.js has the ones that change a night. */
'use strict';
const DAY = {
  op: { right: [0, 5, 10] },                               // more for each right answer in the chair
  wait: { patients: [0, 1, 2] },                           // more who come in each day
  op2: { patients: [1, 2, 2], more: [0, 0, .25] },         // and a share more for every visit
  library: { pay: [5, 8, 8], sections: [1, 1, 2] },        // for a right answer from a unit you've read a section of tonight; how many sections
  terrarium: { friends: [2, 4, 6] },                       // how many live there: each night they have together counts, as it does for the one who comes along
};
/* levels: { id: 1 to 3 } (save.js `levels`). 0: it isn't built */
const day = (levels, id, what) => levels[id] ? DAY[id][what][Math.min(3, levels[id]) - 1] : 0;
module.exports = { DAY, day };
