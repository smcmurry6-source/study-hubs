/* Everyone you get to know by day (docs/boards/game/WORLD.md, "The cast"): the six who can be hired, the regulars, and Mason the cat (`floss` in the code). Where each one works or likes to sit is world/plan.js's
   (`desk`, `seat`), what they say is data/talk.js's, and what the staff do by night is data/staff.js's.
     about   what it says under their name
     build   whose picture they have close up: one of `patients` in tools/pocket/bake/frames.js, or a sprite of their own
     map     its colors, and the small one's: [[what it was baked in, what it's drawn in]] (tools/pocket/bake/mats.js)
     n       the small one
   A regular starts to come by once the room they like stands (`room`), Marlo once his first night is over. Someone with a region of their own later gets their portrait there */
'use strict';
const look = (skin, hair, top, under) => [[46, skin], [47, hair], [45, top], [56, under]];
const STAFF = {
  rosa: { build: 'bun', n: 'folk1', map: look(54, 8, 3, 3) },
  kit: { build: 'short', n: 'folk0', map: look(46, 21, 10, 56) },
  amara: { build: 'curls', n: 'folk2', map: look(55, 9, 44, 56) },
  theo: { build: 'mop', n: 'folk0', map: look(55, 9, 19, 19) },
  ines: { build: 'bob', n: 'folk2', map: look(46, 9, 52, 52) },
  wes: { build: 'fade', n: 'folk0', map: look(54, 47, 5, 56) },
};
const REGULARS = {
  marlo: { name: 'Marlo', about: 'Keeps the lighthouse. Counts everything.', room: 'hygiene', thanks: 'Huh. So that’s the tooth. It’s still sore lower down, though. I’ll stay put.', later: 'It’s still sore. I’ll stay put. I’m good at waiting. I run a lighthouse.', own: 'marlo', build: 'beard', n: 'folk0', map: look(54, 8, 30, 9) },
  dot: { name: 'Dot', about: 'The baker. Has an opinion about everyone.', room: 'break', own: 'dot', build: 'bun', n: 'folk1', map: look(46, 49, 4, 21) },
  juno: { name: 'Captain Juno', about: 'Runs the ferry on no sleep at all.', room: 'op2', own: 'captain', build: 'short', n: 'folk0', map: look(55, 9, 28, 9) },
  gus: { name: 'Gus', about: 'Mends clocks. Yawns a lot.', room: 'lab', own: 'gus', build: 'balding', n: 'folk0', map: look(46, 38, 43, 20) },
  fern: { name: 'Fern', about: 'Grows impossible plants in a glasshouse.', room: 'terrarium', own: 'fern', build: 'long', n: 'folk2', map: look(54, 8, 18, 14) },
  quill: { name: 'Professor Quill', about: 'Caves by day, the radio at night.', room: 'xray', own: 'quill', build: 'perm', n: 'folk1', map: look(54, 10, 14, 43) },
  nell: { name: 'Nell', about: 'The night train’s conductor.', room: 'pharmacy', own: 'nell', build: 'curls', n: 'folk1', map: look(55, 47, 56, 9) },
  pip: { name: 'Pip', about: 'Seven. A dentist one day, or a shark.', room: 'kids', own: 'pip', build: 'mop', n: 'kid0', map: look(46, 49, 44, 21) },
};
/* who only the finale brings (docs/boards/game/FINALE.md): Dr. Linwood, from across the street, and Sweet, who got on the train. From film 4 on they come by as well, besides the three who are in today: Sweet every day, Dr. Linwood on
   Sundays and Tuesdays, and every day until film 5 (rules/talk.js neighbors()) */
const AFTER = { linwood: { name: 'Dr. Linwood', about: 'From across the street. It’s his lamp.', build: 'balding', n: 'folk0', map: look(46, 48, 18, 44) }, sweet: { name: 'Sweet', about: 'A lump of sugar, with a suitcase.', own: 'sweetd', n: 'sweetd', map: null } };
module.exports = { STAFF, REGULARS, AFTER };
