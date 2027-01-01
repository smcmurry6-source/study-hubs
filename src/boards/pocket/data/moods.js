/* Tonight's mood, from the second visit to a region on. Sixteen. `n` is the mood's number, where it has one. */
'use strict';
module.exports = {
  fog: { name: 'Fog', text: 'Their moves are hidden on the first turn of a fight.' },
  payday: { name: 'Payday', pay: .5, n: 1.15, text: 'Half again as much money. Germs hit 15% harder.' },
  sugar: { name: 'Sugar rush', n: 1, text: 'You have 1 more energy each turn. Germs hit a third harder.' },
  lowtide: { name: 'Low tide', text: 'No peddler, and at least two camps.' },
  fullmoon: { name: 'Full moon', text: 'Tough germs everywhere, with two charms each.' },
  tangled: { name: 'Tangled roots', text: 'The long way round: one more fight, and one more camp.' },
  echo: { name: 'Echo', text: 'In each fight, the first instrument that isn’t Set plays twice.' },
  dry: { name: 'Dry mouth', n: 4, text: 'Camps heal a third less. Start each fight with Block 4.' },
  visitors: { name: 'Visitors', text: 'Germs come in pairs, each one smaller.' },
  cleaning: { name: 'Spring cleaning', text: 'Take one instrument out of your bag for free at each camp.' },
  lantern: { name: 'Lantern festival', n: 30, text: 'Every encounter pays $30.' },
  sleepy: { name: 'Sleepy', text: 'Germs don’t act on the first turn of a fight.' },
  windy: { name: 'Windy', text: 'Draw 6 each turn, and lose one of them.' },
  friends: { name: 'Old friends', text: 'Helpers do double.' },
  family: { name: 'Family night', text: 'One family of instruments turns up twice as often.' },
  tartar: { name: 'Heavy tartar', n: 8, text: 'Tartar on every germ. Breaking it heals 3.' },
};
