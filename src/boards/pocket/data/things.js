/* The things that can be put anywhere in the practice, a kind to a line. What patients leave is the first of them (docs/boards/game/CLINIC.md, "Decorating");
   a new kind needs a line here, a picture, and somewhere to count how many there are (rules/place.js owned()). The 100 that can be bought come later, from game/decor.json (rules/place.js stock()).
     on      'floor', 'wall', or 'rug': on the floor, under everything
     w, d    how many squares wide and deep; on a wall, d is how many rows
     turns   how many ways round it goes. A floor thing's second is its mirror, and one that isn't square takes d by w then; a picture hangs straight, or a little crooked either way. One with a back has four, its back at `back` frames on
     art     [sprite, which of its anims]. move: [frames, how many a second]. lamp: [height, how far, how bright, color, halo]
     most    how many of them can be out or in the box. Past that they're only counted
     start   where the first ones go by themselves, or as near to it as there's room, a kind at a time in this order. The ones after that wait in the box */
'use strict';
module.exports = {
  drawing: { name: 'Drawing', on: 'wall', w: 2, d: 1, turns: 3, art: ['thanks', 'drawing'], most: 12, start: ['wait l 7 1', 'op l 0 1', 'op b 7 1'] },
  letter: { name: 'Letter', on: 'wall', w: 2, d: 1, turns: 3, art: ['thanks', 'letter'], most: 12, start: ['wait l 4 1', 'wait l 4 0', 'op l 2 1', 'op b 0 1'] },
  plant: { name: 'Plant', on: 'floor', w: 1, d: 1, turns: 2, art: ['thanks', 'plant'], most: 12, start: ['wait f 7 7', 'op f 14 8', 'wait f 14 14', 'yard f 17 3'] },
};
