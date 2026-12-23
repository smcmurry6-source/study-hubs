/* The instruments Timmy plays, and the bag he starts with. {d} is the damage and {m} the dose, worked out as you play. */
'use strict';
const INSTRUMENTS = {
  scaler: { name: 'Scaler', cost: 1, kind: 'attack', dmg: 6, hits: 1, text: 'Deal {d}. Double against tartar.' },
  drill: { name: 'Handpiece', cost: 2, kind: 'attack', dmg: 3, hits: 5, text: 'Deal {d}, five times.' },
  dam: { name: 'Rubber dam', cost: 1, kind: 'skill', text: 'Block 8 damage this turn.' },
  lido: { name: 'Lidocaine', cost: 1, kind: 'skill', text: 'Numb it. Its next attack does half.' },
  abx: { name: 'Antibiotic', cost: 1, kind: 'skill', text: '{m} damage a turn, fading. Half through tartar.' },
  mirror: { name: 'Mouth mirror', cost: 0, kind: 'skill', text: 'Draw 2 instruments.' },
};
const BAG = ['scaler', 'scaler', 'scaler', 'dam', 'dam', 'dam', 'drill', 'drill', 'lido', 'abx', 'mirror'];
/* the tools sheet's frames, in order: instruments, then charms */
const TOOL_ART = ['scaler', 'drill', 'dam', 'lido', 'abx', 'mirror', 'light', 'loupes', 'floss'];
module.exports = { INSTRUMENTS, BAG, TOOL_ART };
