/* The things that can be put anywhere in the practice, a kind to a line. What patients leave is the first of them (docs/boards/game/CLINIC.md, "Decorating");
   a new kind needs a line here, a picture, and somewhere to count how many there are (rules/place.js owned()). The 100 that can be bought come later, from game/decor.json (rules/place.js stock()).
     on      'floor', 'wall', or 'rug': on the floor, under everything
     w, d    how many squares wide and deep; on a wall, d is how many rows
     turns   how many ways round it goes. A floor thing's second is its mirror, and one that isn't square takes d by w then; a picture hangs straight, or a little crooked either way. One with a back has four, its back at `back` frames on
     art     [sprite, which of its anims]. move: [frames, how many a second]. lamp: [height, how far, how bright, color, halo]
     clock   it tells the time: its hands are drawn over it (world/clinic.js)
     needs   it can't be bought: what in the save's `best` it's for, and how far that has to be (save.js). There's one of it, from then on; a new boss, friend or season needs only its line
     pal     the germ it was made to look like (world/looks.js has its colors)
     most    how many of them can be out or in the box. Past that they're only counted
     start   where the first ones go by themselves, or as near to it as there's room, a kind at a time in this order. The ones after that wait in the box */
'use strict';
const { GERMS } = require('./germs.js'), { SHELVES } = require('./milestones.js');
/* something from everyone and everything that mattered: the boss at the end of a region's story, a night cleared in each season, and each kind of germ that has made friends */
/* only the first of them hang themselves: two rooms' walls are nearly full with those. The rest wait in the box */
const kept = (name, art, needs, start, more) => ({ name, on: 'wall', w: 2, d: 1, turns: 3, art: ['keep', art], most: 1, needs, start: start ? [start] : [], ...more }), STARTS = { gingi: 'op l 2 0' };
/* and one for each shelf of milestones that has one: copper from the first, then silver, then gold (rules/place.js metal()) */
const awards = Object.fromEntries(SHELVES.filter(s => s.keep).map(s => ['a-' + s.id, kept(s.name, s.keep, ['a:' + s.id, 1], null, { art: ['award', s.keep] })]));
module.exports = {
  // everybody talks about it from the start, so it's there from the start, and first to the only bit of that wall that's free at every level. It has stopped at ten past four until film 4 (world/clinic.js hands())
  'k-clock': kept('The waiting-room clock', 'clock', ['open', 32], 'wait l 7 1', { move: [4, 3], clock: true }),
  drawing: { name: 'Drawing', on: 'wall', w: 2, d: 1, turns: 3, art: ['thanks', 'drawing'], most: 12, start: ['wait l 7 1', 'op l 0 1', 'op b 7 1'] },
  letter: { name: 'Letter', on: 'wall', w: 2, d: 1, turns: 3, art: ['thanks', 'letter'], most: 12, start: ['wait l 4 1', 'wait l 4 0', 'op l 2 1', 'op b 0 1'] },
  plant: { name: 'Plant', on: 'floor', w: 1, d: 1, turns: 2, art: ['thanks', 'plant'], most: 12, start: ['wait f 7 7', 'op f 14 8', 'wait f 14 14', 'yard f 17 3'] },
  'k-gumwood': kept('The Red Complex’s flag', 'flag', ['story:gumwood', 3], 'op b 9 1'), 'k-enamel': kept('Sugar from the old mine', 'crystal', ['story:enamel', 3]), 'k-canals': kept('The ferry’s spare lifebuoy', 'buoy', ['story:canals', 3]), 'k-bridgeworks': kept('A cable car on its tower', 'car', ['story:bridgeworks', 3]), 'k-papilla': kept('A cutting off the one that hums', 'hum', ['story:papilla', 3]), 'k-echo': kept('An echo, in a shell', 'answer', ['story:echo', 3]), 'k-redline': kept('A bell pull, off the night train', 'bell', ['story:redline', 3]), 'k-fair': kept('A very small carousel', 'carousel', ['story:fair', 3]),
  'k-winter': kept('Snow globe', 'winter', ['won:winter', 1], 'op l 8 1'), 'k-spring': kept('Pressed blossom', 'spring', ['won:spring', 1], 'op l 14 1'), 'k-summer': kept('Jar of summer', 'summer', ['won:summer', 1], 'op l 14 0'), 'k-fall': kept('Pressed leaf', 'fall', ['won:fall', 1], 'op l 9 0'),
  'k-diploma': kept('Your diploma', 'diploma', ['open', 32], 'op b 9 1'), 'k-jar': kept('The savings jar', 'jar', ['open', 32], 'wait l 14 0'),
  ...Object.fromEntries(Object.keys(GERMS).filter(id => GERMS[id].role === 'small').map(id => ['pal-' + id, kept(`${GERMS[id].name}, in clay`, 'pal', ['friend:' + id, 1], STARTS[id], { pal: id })])),
  ...awards,
};
