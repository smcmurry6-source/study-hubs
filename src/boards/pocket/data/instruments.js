/* The sixty instruments, five families of twelve (docs/boards/game/RULES.md). An entry is words and numbers; `fx` lists what it
   does, in order, in the verbs of rules/verbs.js. `up` is what changes when it's upgraded. In the text {d} is the damage and {m} the
   dose, worked out as you play. `first`: there from the first night. The rest arrive by `unlock`, a few at a time. */
'use strict';
const SET = 'set', HIT = 'attack', AID = 'skill';
const I = {
  // Scaling: many cheap ones in a turn, and tartar breaks
  scaler: { name: 'Scaler', family: 'scaling', cost: 1, kind: HIT, first: 1, text: 'Deal {d}. Double against tartar.', fx: [['hit', 6, 1, { tar: 2 }]], up: { fx: [['hit', 9, 1, { tar: 2 }]] } },
  curette: { name: 'Curette', family: 'scaling', cost: 1, kind: HIT, first: 1, text: 'Deal {d}. Draw 1.', fx: [['hit', 7, 1], ['draw', 1]], up: { fx: [['hit', 10, 1], ['draw', 1]] } },
  sickle: { name: 'Sickle', family: 'scaling', cost: 1, kind: HIT, first: 1, text: 'Deal {d}. 6 more if you broke tartar this turn.', fx: [['hit', 8, 1, { broke: 6 }]], up: { text: 'Deal {d}. 8 more if you broke tartar this turn.', fx: [['hit', 11, 1, { broke: 8 }]] } },
  ultrasonic: { name: 'Ultrasonic', family: 'scaling', cost: 2, kind: HIT, first: 1, text: 'Deal {d} to every germ, three times.', fx: [['hit', 4, 3, { all: 1 }]], up: { fx: [['hit', 6, 3, { all: 1 }]] } },
  explorer: { name: 'Explorer', family: 'scaling', cost: 0, kind: AID, first: 1, text: 'Look at your next 3 instruments. Take 1.', fx: [['look', 3]], up: { text: 'Look at your next 5 instruments. Take 1.', fx: [['look', 5]] } },
  probe: { name: 'Perio probe', family: 'scaling', cost: 0, kind: AID, first: 1, text: 'Make it Loose.', fx: [['loose']], up: { text: 'Make it Loose. Draw 1.', fx: [['loose'], ['draw', 1]] } },
  planing: { name: 'Root planing', family: 'scaling', cost: 2, kind: HIT, text: 'Deal {d}, then break all its tartar. Half of that as damage.', fx: [['hit', 6, 1, { pierce: 1 }], ['strip', .5]], up: { text: 'Deal {d}, then break all its tartar. All of that as damage.', fx: [['hit', 9, 1, { pierce: 1 }], ['strip', 1]] } },
  gracey: { name: 'Gracey set', family: 'scaling', cost: 1, kind: AID, text: 'Add two free Curettes to your hand for this turn.', fx: [['add', 'curette', 2]], up: { text: 'Add two free upgraded Curettes to your hand for this turn.', fx: [['add', 'curette', 2, 1]] } },
  polisher: { name: 'Air polisher', family: 'scaling', cost: 1, kind: HIT, text: 'Deal {d}: 3 for each instrument you’ve played this turn.', fx: [['hit', 3, 1, { by: 'played' }]], up: { text: 'Deal {d}: 4 for each instrument you’ve played this turn.', fx: [['hit', 4, 1, { by: 'played' }]] } },
  quick: { name: 'Quick hands', family: 'scaling', cost: 1, kind: SET, text: 'Set. Every third instrument each turn does 8 damage.', fx: [['set']], n: 8, up: { text: 'Set. Every third instrument each turn does 12 damage.', n: 12 } },
  hoe: { name: 'Hoe', family: 'scaling', cost: 1, kind: HIT, text: 'Deal {d}. Next turn, draw 1 more.', fx: [['hit', 6, 1], ['next', 'draw', 1]], up: { fx: [['hit', 9, 1], ['next', 'draw', 1]] } },
  debridement: { name: 'Debridement', family: 'scaling', cost: 3, kind: HIT, text: 'Deal {d}: 7 for each instrument in your hand. Then discard them.', fx: [['hit', 7, 1, { by: 'hand' }], ['toss']], up: { cost: 2 } },
  // Handpiece: many hits, and long runs of right answers
  drill: { name: 'Handpiece', family: 'handpiece', cost: 2, kind: HIT, first: 1, text: 'Deal {d}, five times.', fx: [['hit', 3, 5]], up: { fx: [['hit', 4, 5]] } },
  roundbur: { name: 'Round bur', family: 'handpiece', cost: 1, kind: HIT, first: 1, text: 'Deal {d}, twice.', fx: [['hit', 4, 2]], up: { fx: [['hit', 6, 2]] } },
  diamond: { name: 'Diamond bur', family: 'handpiece', cost: 2, kind: HIT, first: 1, text: 'Deal {d}. Counts your run of right answers twice.', fx: [['hit', 18, 1, { run: 2 }]], up: { fx: [['hit', 25, 1, { run: 2 }]] } },
  finishing: { name: 'Finishing bur', family: 'handpiece', cost: 1, kind: HIT, text: 'Deal {d}, three times. 1 more each time you play it tonight.', fx: [['hit', 2, 3, { tonight: 1 }]], up: { fx: [['hit', 3, 3, { tonight: 1 }]] } },
  spray: { name: 'Water spray', family: 'handpiece', cost: 1, kind: AID, text: 'Your next handpiece hits 2 more times. Draw 1.', fx: [['keep', 'spray', 2], ['draw', 1]], up: { text: 'Your next handpiece hits 3 more times. Draw 1.', fx: [['keep', 'spray', 3], ['draw', 1]] } },
  highspeed: { name: 'High speed', family: 'handpiece', cost: 3, kind: HIT, text: 'Deal {d}, seven times.', fx: [['hit', 4, 7]], up: { cost: 2 } },
  handfile: { name: 'Hand file', family: 'handpiece', cost: 1, kind: HIT, first: 1, text: 'Deal {d}. 3 more each time you play it this fight.', fx: [['hit', 7, 1, { fight: 3 }]], up: { text: 'Deal {d}. 4 more each time you play it this fight.', fx: [['hit', 9, 1, { fight: 4 }]] } },
  rotary: { name: 'Rotary files', family: 'handpiece', cost: 2, kind: HIT, text: 'Deal {d}: 8, and 4 for each right answer in a row, up to 8.', fx: [['hit', 4, 1, { by: 'run', plus: 8 }]], up: { text: 'Deal {d}: 11, and 6 for each right answer in a row, up to 8.', fx: [['hit', 6, 1, { by: 'run', plus: 11 }]] } },
  steady: { name: 'Steady hand', family: 'handpiece', cost: 1, kind: SET, text: 'Set. Your first handpiece each turn costs 1 less.', fx: [['set']], up: { cost: 0 } },
  implant: { name: 'Implant motor', family: 'handpiece', cost: 3, kind: HIT, text: 'Deal {d}. If it finishes a germ, 2 more health for good tonight.', fx: [['hit', 26, 1, { grow: 2 }]], up: { fx: [['hit', 36, 1, { grow: 2 }]] } },
  slow: { name: 'Slow speed', family: 'handpiece', cost: 1, kind: HIT, text: 'Deal {d}, twice. Charged doesn’t run out on this one.', fx: [['hit', 3, 2, { hold: 1 }]], up: { fx: [['hit', 5, 2, { hold: 1 }]] } },
  carbide: { name: 'Carbide', family: 'handpiece', cost: 2, kind: HIT, text: 'Deal {d}, three times. Ignores tartar.', fx: [['hit', 5, 3, { pierce: 1 }]], up: { fx: [['hit', 7, 3, { pierce: 1 }]] } },
  // Medicine: slow, sure damage, and weaker attacks
  lido: { name: 'Lidocaine', family: 'medicine', cost: 1, kind: AID, first: 1, text: 'Numb it. Its next attack does half.', fx: [['numb', 1]], up: { cost: 0 } },
  abx: { name: 'Antibiotic', family: 'medicine', cost: 1, kind: AID, first: 1, text: 'Dose {m}. From the third one in a fight, only 3.', fx: [['dose', 6, { resist: 3 }]], up: { fx: [['dose', 9, { resist: 3 }]] } },
  rinse: { name: 'Rinse', family: 'medicine', cost: 1, kind: AID, first: 1, text: 'Dose {m} to every germ.', fx: [['dose', 5, { all: 1 }]], up: { fx: [['dose', 7, { all: 1 }]] } },
  articaine: { name: 'Articaine', family: 'medicine', cost: 2, kind: AID, text: 'Numb it for two turns. Draw 1.', fx: [['numb', 2], ['draw', 1]], up: { cost: 1 } },
  epi: { name: 'Epinephrine', family: 'medicine', cost: 1, kind: AID, first: 1, text: '2 more energy next turn.', fx: [['next', 'energy', 2]], up: { text: '3 more energy next turn.', fx: [['next', 'energy', 3]] } },
  ibuprofen: { name: 'Ibuprofen', family: 'medicine', cost: 1, kind: AID, first: 1, once: 1, text: 'Heal 6. Once a fight.', fx: [['heal', 6]], up: { text: 'Heal 9. Once a fight.', fx: [['heal', 9]] } },
  loading: { name: 'Loading dose', family: 'medicine', cost: 2, kind: AID, text: 'Dose {m}, then double its Dose.', fx: [['dose', 3], ['double']], up: { cost: 1 } },
  gel: { name: 'Topical gel', family: 'medicine', cost: 0, kind: AID, text: 'Dose {m}. Draw 1.', fx: [['dose', 2], ['draw', 1]], up: { fx: [['dose', 3], ['draw', 1]] } },
  drip: { name: 'Drip line', family: 'medicine', cost: 1, kind: SET, text: 'Set. Dose 2 at the start of each turn.', fx: [['set']], n: 2, up: { text: 'Set. Dose 3 at the start of each turn.', n: 3 } },
  opinion: { name: 'Second opinion', family: 'medicine', cost: 1, kind: HIT, text: 'Deal 4. If it’s Numb, deal its Dose as well: {d}.', fx: [['hit', 4, 1, { dose: 1 }]], up: { text: 'Deal 8. If it’s Numb, deal its Dose as well: {d}.', fx: [['hit', 8, 1, { dose: 1 }]] } },
  nitrous: { name: 'Nitrous', family: 'medicine', cost: 2, kind: AID, text: 'Numb every germ. You draw 1 less next turn.', fx: [['numb', 1, { all: 1 }], ['next', 'draw', -1]], up: { cost: 1 } },
  antifungal: { name: 'Antifungal', family: 'medicine', cost: 1, kind: AID, text: 'Dose 5. Dose 10 if it has no tartar. Now: {m}.', fx: [['dose', 5, { bare: 10 }]], up: { text: 'Dose 7. Dose 14 if it has no tartar. Now: {m}.', fx: [['dose', 7, { bare: 14 }]] } },
  // Prevention: Block, and turning Block into something
  dam: { name: 'Rubber dam', family: 'prevention', cost: 1, kind: AID, first: 1, text: 'Block 8.', fx: [['block', 8]], up: { text: 'Block 11.', fx: [['block', 11]] } },
  varnish: { name: 'Fluoride varnish', family: 'prevention', cost: 1, kind: AID, first: 1, text: 'Block 6. Block you don’t use stays for one more turn.', fx: [['block', 6], ['keep', 'linger', 1]], up: { text: 'Block 9. Block you don’t use stays for one more turn.', fx: [['block', 9], ['keep', 'linger', 1]] } },
  sealant: { name: 'Sealant', family: 'prevention', cost: 2, kind: SET, text: 'Set. Block 4 now, and 4 at the start of each turn.', fx: [['set'], ['block', 4]], n: 4, up: { text: 'Set. Block 6 now, and 6 at the start of each turn.', fx: [['set'], ['block', 6]], n: 6 } },
  floss: { name: 'Floss', family: 'prevention', cost: 1, kind: HIT, first: 1, text: 'Deal {d} to every germ. Block 4.', fx: [['hit', 4, 1, { all: 1 }], ['block', 4]], up: { text: 'Deal {d} to every germ. Block 6.', fx: [['hit', 6, 1, { all: 1 }], ['block', 6]] } },
  mouthguard: { name: 'Mouthguard', family: 'prevention', cost: 2, kind: AID, first: 1, text: 'Block 16. Draw 1.', fx: [['block', 16], ['draw', 1]], up: { text: 'Block 22. Draw 1.', fx: [['block', 22], ['draw', 1]] } },
  biteblock: { name: 'Bite block', family: 'prevention', cost: 1, kind: AID, first: 1, text: 'Block 6. What it blocks hits back.', fx: [['block', 6], ['keep', 'thorns', 6]], up: { text: 'Block 9. What it blocks hits back.', fx: [['block', 9], ['keep', 'thorns', 9]] } },
  toothbrush: { name: 'Toothbrush', family: 'prevention', cost: 0, kind: AID, first: 1, text: 'Block 3. Draw 1 if you have 3 right in a row.', fx: [['block', 3], ['draw', 1, { run: 3 }]], up: { text: 'Block 5. Draw 1 if you have 3 right in a row.', fx: [['block', 5], ['draw', 1, { run: 3 }]] } },
  recall: { name: 'Recall card', family: 'prevention', cost: 1, kind: AID, text: 'Block 6. Comes back to your hand next turn.', back: 1, fx: [['block', 6]], up: { text: 'Block 9. Comes back to your hand next turn.', fx: [['block', 9]] } },
  enamel: { name: 'Strong enamel', family: 'prevention', cost: 1, kind: HIT, text: 'Block 3. Then deal your Block: {d}.', fx: [['block', 3], ['hit', 1, 1, { by: 'block' }]], up: { cost: 0 } },
  homecare: { name: 'Home care', family: 'prevention', cost: 1, kind: SET, text: 'Set. At the end of a turn, Block 2, and 3 more for each energy you didn’t spend.', fx: [['set']], n: 3, up: { cost: 0 } },
  nightguard: { name: 'Night guard', family: 'prevention', cost: 2, kind: AID, text: 'Block 11. The front germ’s next attack does half if it’s 14 or more.', fx: [['block', 11], ['keep', 'guard', 1]], up: { text: 'Block 15. The front germ’s next attack does half if it’s 14 or more.', fx: [['block', 15], ['keep', 'guard', 1]] } },
  checkup: { name: 'Checkup', family: 'prevention', cost: 1, kind: AID, text: 'You’re no longer Exposed. Block 6.', fx: [['calm'], ['block', 6]], up: { text: 'You’re no longer Exposed. Block 9.', fx: [['calm'], ['block', 9]] } },
  // Restoration: ones that stay, and tricks with your hand
  mirror: { name: 'Mouth mirror', family: 'restoration', cost: 0, kind: AID, first: 1, text: 'Draw 2 instruments.', fx: [['draw', 2]], up: { text: 'Draw 3 instruments.', fx: [['draw', 3]] } },
  light: { name: 'Curing light', family: 'restoration', cost: 1, kind: HIT, first: 1, text: 'Deal {d} straight through tartar.', fx: [['hit', 9, 1, { pierce: 1 }]], up: { fx: [['hit', 13, 1, { pierce: 1 }]] } },
  etch: { name: 'Etch', family: 'restoration', cost: 0, kind: AID, text: 'Your next Set instrument is free. Draw 1.', fx: [['keep', 'etch', 1], ['draw', 1]], up: { text: 'Your next Set instrument is free. Draw 2.', fx: [['keep', 'etch', 1], ['draw', 2]] } },
  bond: { name: 'Bond', family: 'restoration', cost: 1, kind: AID, first: 1, text: 'Block 5. Your next attack does 6 more on every hit.', fx: [['block', 5], ['keep', 'bond', 6]], up: { text: 'Block 7. Your next attack does 9 more on every hit.', fx: [['block', 7], ['keep', 'bond', 9]] } },
  composite: { name: 'Composite', family: 'restoration', cost: 1, kind: SET, first: 1, text: 'Set. 2 more damage on every hit.', fx: [['set']], n: 2, up: { cost: 0 } },
  crown: { name: 'Crown', family: 'restoration', cost: 2, kind: SET, text: 'Set. The first hit against you each turn does half.', fx: [['set']], up: { cost: 1 } },
  bridge: { name: 'Bridge', family: 'restoration', cost: 2, kind: AID, text: 'Play your last instrument again. Not a Set one.', fx: [['again']], up: { cost: 1 } },
  veneer: { name: 'Veneer', family: 'restoration', cost: 1, kind: AID, text: 'Copy an instrument in your hand for this turn. The copy is free.', fx: [['copy']], up: { cost: 0 } },
  matrix: { name: 'Matrix band', family: 'restoration', cost: 1, kind: AID, text: 'Block 5. Keep up to 2 instruments for next turn.', fx: [['block', 5], ['keep', 'hold', 2]], up: { text: 'Block 8. Keep up to 3 instruments for next turn.', fx: [['block', 8], ['keep', 'hold', 3]] } },
  rehab: { name: 'Full rehab', family: 'restoration', cost: 3, kind: SET, text: 'Set. 1 more energy each turn.', fx: [['set']], n: 1, up: { cost: 2 } },
  impression: { name: 'Impression', family: 'restoration', cost: 1, kind: AID, text: 'Choose 1 of 3 instruments from any family for this fight. It’s free this turn.', once: 1, fx: [['cast', 3]], up: { cost: 0 } },
  postcore: { name: 'Post and core', family: 'restoration', cost: 2, kind: SET, text: 'Set. When a Set instrument lands, this one too, deal 8 to every germ.', fx: [['set']], n: 8, up: { text: 'Set. When a Set instrument lands, this one too, deal 12 to every germ.', n: 12 } },
};
const FAMILIES = { scaling: 'Scaling', handpiece: 'Handpiece', medicine: 'Medicine', prevention: 'Prevention', restoration: 'Restoration' };
/* each as it is played: DEF[id][0], or [1] upgraded */
const DEF = {}; for (const id in I) { const { up, ...base } = I[id]; DEF[id] = [{ id, ...base }, { id, ...base, ...up, name: base.name + '+' }]; }
const BAG = ['scaler', 'scaler', 'scaler', 'dam', 'dam', 'dam', 'drill', 'drill', 'lido', 'abx', 'mirror'];      // the first fight's
/* its words away from a fight, with the numbers it starts from */
function say(id, up = 0) {
  const d = DEF[id][up ? 1 : 0], n = k => (d.fx.find(x => x[0] === k) || [])[1];
  return d.text.replace(/Deal \{d\}: /, 'Deal ').replace(/: \{d\}\./, '.').replace(/ Now: \{m\}\./, '').replace('{d}', n('hit')).replace('{m}', n('dose'));
}
module.exports = { INSTRUMENTS: I, DEF, FAMILIES, BAG, say };
