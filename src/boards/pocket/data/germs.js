/* The germs. Each one's moves repeat in order, so a player can learn them. */
'use strict';
module.exports = {
  gingivalis: {
    name: 'Gingivalis', hp: 160, tartar: 10, rage: 12,
    moves: [
      { id: 'bite', name: 'Bite', dmg: 10, hits: 1 },
      { id: 'spit', name: 'Acid spit', dmg: 4, hits: 3 },
      { id: 'harden', name: 'Harden', dmg: 5, hits: 1, tartar: 14 },
      { id: 'chomp', name: 'Big chomp', dmg: 20, hits: 1 },
    ],
  },
};
