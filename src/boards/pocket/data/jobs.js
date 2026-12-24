/* The notice board's jobs (docs/boards/game/CLINIC.md, "Goals, without pressure"): three at a time, no time limit, and one can be swapped a day. In more.js.

     what    'night': something to do on the way down; 'day': by day; 'learn': either. There's one of each on the board whenever there can be
     each    what it can be about, worked out in rules/goals.js: an instrument that's been found, a unit... {x} in the text is its name. The id is then 'use:bridge'
     n       how many; {n} in the text. pay: dollars
     of      it's counted from the save, from where that stood when the job went up (rules/goals.js COUNT). Without it, rules/goals.js NIGHT or DAY says when it happened
     from    the first night it can turn up (data/lessons.js: never something nobody has explained yet)
     says    who pinned it up, for the look of it
   An id never changes: a board in somebody's save has it. One that's gone is taken down and another goes up */
'use strict';
module.exports = {
  use: { what: 'night', each: 'tools', n: 1, pay: 60, text: 'Clear a night using {x} twice.', says: 'Wes' },
  family: { what: 'night', each: 'families', n: 1, pay: 60, text: 'Clear a night playing 8 {x} instruments.', says: 'Theo' },
  kit: { what: 'night', each: 'kits', n: 1, pay: 70, text: 'Clear a night with the {x}’s kit.', says: 'Somebody’s aunt', from: 9 },
  charms: { what: 'night', n: 1, pay: 60, text: 'Clear a night carrying 3 charms.', says: 'The peddler', from: 5 },
  healthy: { what: 'night', n: 1, pay: 60, text: 'Clear a night with at least half your health left.', says: 'Ines' },
  tough: { what: 'night', n: 1, pay: 60, text: 'Take the way past a tough germ, and beat it.', says: 'A worried gum', from: 5 },
  meet: { what: 'night', n: 1, pay: 50, text: 'Stop for somebody on the way down.', says: 'Nobody, it says', from: 3 },
  buy: { what: 'night', n: 1, pay: 50, text: 'Buy something from the peddler.', says: 'The peddler', from: 7 },
  pal: { what: 'night', each: 'pals', n: 1, pay: 60, text: 'Clear a night with {x} along.', says: 'Something very small', from: 6 },
  befriend: { what: 'night', n: 1, pay: 70, text: 'Make friends with a germ.', says: 'Something very small', from: 6 },
  deep: { what: 'night', n: 1, pay: 90, text: 'Clear a night at Depth 1 or deeper.', says: 'An old diver', from: 11 },
  read: { what: 'night', n: 1, pay: 60, text: 'Read in the library, then clear a night.', says: 'The library' },
  see: { what: 'day', each: 'waiting', n: 1, pay: 60, text: 'See a patient for {x}.', says: 'Rosa' },
  seen: { what: 'day', n: 3, pay: 70, text: 'See 3 patients.', of: 'cases', says: 'Rosa' },
  well: { what: 'day', n: 2, pay: 70, text: 'Get 60% or more right with 2 patients.', of: 'good', says: 'Amara' },
  whole: { what: 'day', n: 1, pay: 80, text: 'Get every question right for one patient.', says: 'A proud mother' },
  pet: { what: 'day', n: 3, pay: 40, text: 'Pet Floss 3 times. It’s for science.', of: 'pets', says: 'Unsigned. There’s a paw print' },
  right: { what: 'learn', each: 'units', n: 8, pay: 70, text: 'Get 8 questions right in {x}, by night or by day.', says: 'The Harbor Molar' },
  streak: { what: 'learn', n: 1, pay: 60, text: 'Get 5 right in a row in one night.', says: 'The lighthouse' },
  back: { what: 'learn', n: 2, pay: 70, text: 'Get 2 comebacks: an idea you missed, right later the same night.', of: 'back', says: 'A teacher, retired' },
  bloom: { what: 'learn', n: 2, pay: 60, text: 'Heal 2 bleeding places on the way down.', of: 'flowers', says: 'The garden club' },
  nights: { what: 'learn', n: 3, pay: 80, text: 'Clear 3 nights.', of: 'wins', says: 'The town council' },
};
