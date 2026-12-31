/* The patients who come by day: a name, a face and a few kind words for whoever the patient box describes (learn/cases.js). The box gives the
   age and the sex; the rest is made up here from the visit's seed, so the same visit has the same face on every device, and the same
   case has a new one when it comes back months later. What they say is never about what they have: nobody here knows how that turns out. */
'use strict';
const { hash } = require('../learn/cases.js');
/* first names, none of them anybody else's in the game: under 20, 20 to 49, 50 and up */
const NAMES = {
  f: [['Maya', 'Lily', 'Zoe', 'Aria', 'Nora', 'Ivy', 'Ruby', 'Camila', 'Priya', 'Imani', 'Hazel', 'Mei'], ['Elena', 'Jasmine', 'Tasha', 'Grace', 'Renee', 'Leila', 'Hannah', 'Monique', 'Sofia', 'Anjali', 'Bridget', 'Kiara', 'Lucia', 'Holly', 'Yuna', 'Naomi'], ['Dolores', 'Ruth', 'Gloria', 'Patrice', 'Lorraine', 'Carmen', 'Winnie', 'Bernice', 'Estelle', 'Marguerite', 'Irene', 'Odette', 'Pearl', 'Joyce', 'Shirley', 'Vivian']],
  m: [['Leo', 'Mateo', 'Eli', 'Owen', 'Jamal', 'Felix', 'Noah', 'Ravi', 'Caleb', 'Hugo', 'Theron', 'Kenji'], ['Marcus', 'Diego', 'Trevor', 'Andre', 'Colin', 'Hassan', 'Peter', 'Malik', 'Victor', 'Sean', 'Rohan', 'Luca', 'Jerome', 'Nate', 'Tomas', 'Darnell'], ['Walter', 'Otis', 'Raymond', 'Earl', 'Hector', 'Stanley', 'Clarence', 'Amos', 'Harold', 'Virgil', 'Roland', 'Ernesto', 'Percy', 'Leonard', 'Cyrus', 'Alvin']],
};
/* which pictures (`patients` in tools/pocket/bake/frames.js) suit whom: [from, to] in years */
const BUILDS = { f: [['pigtails', 0, 11], ['long', 9, 49], ['curls', 12, 99], ['bob', 16, 74], ['bun', 24, 99], ['perm', 58, 99]], m: [['mop', 0, 17], ['short', 13, 69], ['fade', 12, 99], ['beard', 26, 99], ['balding', 52, 99]] };
/* the numbers are ramps in tools/pocket/bake/mats.js: the first is what the picture is baked in, the second what it's drawn in */
const SKIN = [46, 46, 54, 54, 37, 55], HAIR = [47, 47, 9, 5, 41, 49, 21], GRAY = [38, 38, 8, 10], TOPS = [45, 56, 3, 51, 52, 44, 7, 50, 19, 28, 43, 40], TROUSERS = [56, 47, 9, 14, 20, 43];
/* what they leave when it went well, and where it goes is world/clinic.js's */
const GIFTS = { letter: ['a letter', 'A thank-you letter to hang on your wall'], plant: ['a plant', 'A plant for the waiting room'], drawing: ['a drawing', 'A drawing to hang on your wall'] };
/* hello: what's under their name while they wait on the first page. thanks and later: the last page, when it went well and when it didn't */
const SAYS = {
  adult: { thanks: ['Thank you for taking your time with me. This is for your wall.', 'You explained every bit of it. I wrote you something.', 'Nobody has ever gone through it that carefully. Here, it’s not much.', 'I was nervous all week. I didn’t need to be. This is for you.'], later: ['Thank you for being straight with me. I’ll see them, and then I’ll come back.', 'A second pair of eyes sounds right to me. See you again soon.', 'I’m glad you told me. I’ll be back in a few days.'] },
  child: { thanks: ['I drew Timmy! He’s the big one.', 'This is for you. I made it in the waiting room.', 'Can Timmy put this on the wall? Really high up?'], later: ['Okay. Can I say bye to Timmy first?', 'Will Timmy be here next time? Then I’ll come back.'] },
};
const from = (list, seed, what) => list[hash(seed + what) % list.length];
/* the first line of a patient box: 'Female, 58 years old, 82 kg' */
function reads(box) {
  const s = String((((box || [])[0] || [])[1]) || ''), age = /(\d+)\s*(year|month|week)/i.exec(s); return { sex: /\b(female|woman|girl)\b/i.test(s) ? 'f' : /\b(male|man|boy)\b/i.test(s) ? 'm' : null, age: !age ? 40 : /year/i.test(age[2]) ? +age[1] : 1, dark: /\bBlack\b/.test(s) };
}
/* somebody: { name, sex, age, child, build, map: the picture's colors, look: the small one's, thanks, later, gift }. taken: names in use in the waiting room */
function person(box, { seed, name = '' }, taken = []) {
  const b = reads(box), sex = b.sex || from(['f', 'm'], seed, 'sex'), { age } = b, child = age < 13, names = NAMES[sex][age < 20 ? 0 : age < 50 ? 1 : 2], free = names.filter(n => !taken.includes(n));
  const fits = BUILDS[sex].filter(([, a, z]) => age >= a && age <= z).map(x => x[0]), old = age > 62 || (age > 48 && hash(seed + 'gray') % 3 === 0), skin = b.dark ? 55 : from(SKIN, seed, 'skin'), hair = old ? from(GRAY, seed, 'hair') : skin === 55 || skin === 37 ? from([47, 9, 9], seed, 'hair') : from(HAIR, seed, 'hair'), top = from(TOPS, seed, 'top');
  const says = SAYS[child ? 'child' : 'adult'], under = from(TROUSERS.filter(c => c !== top), seed, 'under');
  return { name: name || from(free.length ? free : names, seed, 'name'), sex, age, child, build: from(fits.length ? fits : ['curls'], seed, 'build'), map: [[46, skin], [47, hair], [45, top], [56, under]], look: [[45, top], [56, under], [47, hair], [46, skin]], thanks: from(says.thanks, seed, 'thanks'), later: from(says.later, seed, 'later'), gift: child ? 'drawing' : from(['letter', 'letter', 'plant'], seed, 'gift') };
}
module.exports = { person, reads, NAMES, BUILDS, GIFTS, SAYS };
