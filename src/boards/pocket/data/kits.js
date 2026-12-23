/* Six ways to start: an outfit, ten instruments and one rule of its own (rules/ knows it by its name here). */
'use strict';
const of = o => Object.entries(o).flatMap(([id, n]) => Array(n).fill(id));
module.exports = {
  student: { name: 'Student', family: null, health: 60, text: 'The first miss each fight still gives 2 energy.', bag: of({ scaler: 3, dam: 3, drill: 1, lido: 1, abx: 1, mirror: 1 }) },
  hygienist: { name: 'Hygienist', region: 'gumwood', family: 'scaling', health: 60, text: 'The fifth instrument each turn is free.', bag: of({ scaler: 3, curette: 2, dam: 3, probe: 1, mirror: 1 }) },
  prosthodontist: { name: 'Prosthodontist', region: 'bridgeworks', family: 'restoration', health: 60, text: 'Start each fight with a random Set instrument in hand, free on the first turn.', bag: of({ scaler: 2, light: 2, dam: 2, bond: 2, composite: 1, mirror: 1 }) },
  pharmacist: { name: 'Pharmacist', region: 'redline', family: 'medicine', health: 60, text: 'When a dosed germ falls, its Dose jumps to the next.', bag: of({ scaler: 2, abx: 2, rinse: 1, lido: 1, dam: 3, mirror: 1 }) },
  surgeon: { name: 'Surgeon', region: 'echo', family: 'handpiece', health: 45, text: '“I’m sure” and right: Charged does 2.5 times.', n: 2.5, bag: of({ drill: 2, roundbur: 2, scaler: 1, dam: 3, lido: 1, mirror: 1 }) },
  guardian: { name: 'Guardian', region: 'fair', family: 'prevention', health: 60, text: 'Half the Block you have left stays.', bag: of({ dam: 3, biteblock: 1, floss: 2, scaler: 3, mirror: 1 }) },
};
