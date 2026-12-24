/* The practice's fourteen rooms, in the order the Build page lists them (docs/boards/game/CLINIC.md, "Rooms"). `cost` and `text` are for the
   first, second and third level: `text` is what's true once that level stands, all of it. The two you start with have their first level already
   (`own`), so it costs nothing. What a level does is in night-rooms.js (at night) and day-rooms.js (by day), by the same ids; what it looks like
   and where it stands are world/plan.js's.
   A new room needs a line here, its numbers in one of those two, a place in plan.js and its drawing (tools/pocket/bake/rooms.glsl). */
'use strict';
const at = first => [first, first * 2, first * 3.5];
module.exports = {
  op: { name: 'Your operatory', own: 1, cost: [0, 1200, 2450], text: ['One chair, and it’s yours.', 'Right answers in the chair pay $5 more.', 'Right answers in the chair pay $10 more.'] },
  wait: { name: 'Waiting room', own: 1, cost: [0, 700, 1400], text: ['Two patients come in every day.', 'One more patient comes in every day.', 'Two more patients come in every day.'] },
  steri: { name: 'Sterilization room', cost: at(200), text: ['Start every fight with Block 3.', 'Start every fight with Block 4.', 'Start every fight with Block 5.'] },
  hygiene: { name: 'Hygiene bay', cost: at(300), text: ['Scaling does 1 more on every hit.', 'Scaling does 1 more on every hit, and turns up more often.', 'Scaling does 1 more and turns up more often. Once a night, polish an instrument for free.'] },
  xray: { name: 'X-ray room', cost: at(450), text: ['See a tough germ’s next two moves, not just one.', 'See every germ’s next two moves, but not the boss’s.', 'See everyone’s next two moves, the boss’s too.'] },
  pharmacy: { name: 'Pharmacy', cost: at(600), text: ['Your medicine starts 1 stronger on every germ.', 'Your medicine starts 1 stronger, and your first one each night is free.', 'Your medicine starts 2 stronger, and your first one each night is free.'] },
  break: { name: 'Break room', cost: at(800), text: ['Timmy sets out with 1 more health.', 'Timmy sets out with 2 more health.', 'Timmy sets out with 3 more health.'] },
  op2: { name: 'Second operatory', cost: at(1000), text: ['One more patient comes in every day.', 'Two more patients come in every day.', 'Two more patients come in every day, and every visit pays 25% more.'] },
  library: { name: 'Library', cost: at(1250), text: ['Read a section of your notes before a night, and its unit’s right answers pay $5 more.', 'Read a section before a night, and its unit’s right answers pay $8 more.', 'Read two sections before a night, and both units’ right answers pay $8 more.'] },
  lab: { name: 'Dental lab', cost: at(1500), text: ['Choose one more instrument, of three, before you go down.', 'Choose one more instrument, of three. One you carry sets out polished.', 'Choose one more instrument, of five. One you carry sets out polished.'] },
  terrarium: { name: 'Terrarium', cost: at(1800), text: ['A home for two friends. They get better at helping even on the nights they stay in.', 'Room for four friends, and a waterfall.', 'Room for six friends, mushrooms that glow, and a house in a tree.'] },
  kids: { name: 'Kids’ corner', cost: at(2100), text: ['Once a night, see other instruments to choose from.', 'Twice a night, see other instruments to choose from.', 'Three times a night, see other instruments to choose from.'] },
  surgery: { name: 'Surgery suite', cost: at(2500), text: ['Tough germs drop three charms to choose from, not two.', 'Tough germs drop four charms to choose from.', 'Tough germs drop four charms to choose from. Win, and keep one for the next night.'] },
  garden: { name: 'Garden', cost: at(3000), text: ['One more person to meet on every path.', 'One more person to meet, and everyone has something rare to offer.', 'One more person to meet, with something rare, and three offers each, not two.'] },
};
