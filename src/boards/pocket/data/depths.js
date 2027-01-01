/* Twelve steps harder. Depth 5 is the first five lines together. `n` is what the simulator tunes. */
'use strict';
module.exports = [
  { id: 'health', n: .25, text: 'Germs have 25% more health.' },
  { id: 'tough', n: .33, text: 'Tough germs hit a third harder.' },
  { id: 'start', n: 45, text: 'Start with 15 less health.' },
  { id: 'longer', text: 'One more fight on the path.' },
  { id: 'newmove', text: 'Bosses have a new move.' },
  { id: 'camps', n: .15, text: 'Camps heal 15%.' },
  { id: 'crust', n: 6, text: 'Germs start with 6 more tartar.' },
  { id: 'open', text: 'Exposed lasts two turns.' },
  { id: 'prices', n: .25, text: 'The peddler charges a quarter more.' },
  { id: 'angry', text: 'Bosses start angry.' },
  { id: 'second', text: 'A second tough germ on the path.' },
  { id: 'friend', text: 'The boss brings a friend.' },
];
