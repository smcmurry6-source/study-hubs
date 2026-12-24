/* The sixty milestones (docs/boards/game/CLINIC.md, "Goals, without pressure"): twenty shelves of three. Each asks for a number that never changes, so something new in the game can't take one back, and one that was
   reached stays reached. How far along each shelf is, and where one waits for a region that isn't built yet, is worked out in rules/goals.js, by `of`.

     at      the three numbers. text: what to do, {n} is the number; one: the same when it's 1
     keep    a keepsake for the practice (tools/pocket/bake/clinic.glsl AWARD draws it): there from the first, copper, then silver, then gold. name: what it's called
     tools   or three instruments, one each. They're found here and nowhere else (data/lessons.js FOUND has the others)
   In the save a shelf is one number, 'a:nights': 0 to 3. A shelf's id never changes, and neither do its numbers */
'use strict';
const SHELVES = [
  { id: 'nights', of: 'wins', at: [1, 25, 100], text: 'Clear {n} nights.', one: 'Clear your first night.', keep: 'lantern', name: 'Lantern' },
  { id: 'stories', of: 'regions', at: [1, 3, 8], text: 'See {n} regions’ stories to the end.', one: 'See a region’s story to the end.', keep: 'book', name: 'Storybook' },
  { id: 'deep', of: 'depth', at: [1, 6, 12], text: 'Clear a night at Depth {n}.', one: 'Clear a night at Depth 1.', keep: 'anchor', name: 'Anchor' },
  { id: 'run', of: 'climb', at: [3, 5, 10], text: 'Clear {n} nights in a row.', keep: 'peak', name: 'Summit flag' },
  { id: 'friends', of: 'friends', at: [1, 5, 12], text: 'Make friends with {n} kinds of germ.', one: 'Make friends with a germ.', keep: 'boat', name: 'Friendship' },
  { id: 'flowers', of: 'flowers', at: [3, 25, 75], text: 'Heal {n} bleeding places on the way down.', keep: 'flower', name: 'Path flower' },
  { id: 'cases', of: 'cases', at: [1, 25, 100], text: 'See {n} patients by day.', one: 'See your first patient by day.', keep: 'chart', name: 'Clipboard' },
  { id: 'good', of: 'good', at: [5, 25, 50], text: 'Get 60% or more right with {n} patients by day.', keep: 'heart', name: 'Kind heart' },
  { id: 'rooms', of: 'rooms', at: [3, 8, 12], text: 'Build {n} rooms.', keep: 'key', name: 'House key' },
  { id: 'decor', of: 'decor', at: [5, 30, 75], text: 'Buy {n} things from the catalog.', keep: 'brush', name: 'Paintbrush' },
  { id: 'wrappers', of: 'wraps', at: [1, 4, 8], text: 'Find {n} striped candy wrappers.', one: 'Find a striped candy wrapper.', keep: 'candy', name: 'Striped candy' },
  { id: 'secrets', of: 'secrets', at: [1, 2, 3], text: 'Do {n} secret things. Nobody will say what they are.', one: 'Do a secret thing. Nobody will say what it is.', keep: 'paw', name: 'Paw print' },
  { id: 'hats', of: 'kits', at: [2, 4, 6], text: 'Clear a night with each of {n} kits.', keep: 'hat', name: 'Top hat' },
  { id: 'cured', of: 'cured', at: [3, 10, 25], text: 'Settle {n} kinds of germ.', keep: 'glass', name: 'Magnifying glass' },
  { id: 'jobs', of: 'jobs', at: [3, 15, 50], text: 'Finish {n} jobs from the notice board.', keep: 'pin', name: 'Board pin' },
  { id: 'boards', of: 'boards', at: [1, 2, 3], text: 'Do {n} of these: finish the full-length INBDE, have a Solid unit in all four groups of the hub, finish 10 weekly challenges.', one: 'Finish the full-length INBDE, or have a Solid unit in all four groups of the hub, or finish 10 weekly challenges.', keep: 'cap', name: 'Mortarboard' },
  { id: 'ideas', of: 'ideas', at: [100, 300, 600], text: 'Meet {n} of the hub’s ideas, here or in the Question Bank.', tools: ['opinion', 'impression', 'rehab'] },
  { id: 'staff', of: 'staff', at: [1, 3, 6], text: 'Hire {n} people.', one: 'Hire somebody.', tools: ['homecare', 'nitrous', 'implant'] },
  { id: 'back', of: 'back', at: [5, 20, 50], text: 'Get {n} comebacks: an idea you missed, right later the same night.', tools: ['recall', 'veneer', 'bridge'] },
  { id: 'honest', of: 'honest', at: [20, 80, 200], text: 'Say “I’m sure” {n} times, and be right 85% of them.', tools: ['steady', 'quick', 'highspeed'] },
];
/* which ramp the metal is drawn in, by how many are reached: [baked in, drawn in]. The third is the gold it's baked in */
const METAL = [null, [[7, 14]], [[7, 8]], null], METALS = ['', 'copper', 'silver', 'gold'];
/* an instrument that was found some other way before its milestone: what it pays then */
const HAD = 100;
module.exports = { SHELVES, METAL, METALS, HAD };
