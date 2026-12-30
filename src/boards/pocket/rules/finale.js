/* When each part of the end of the story comes (docs/boards/game/FINALE.md, "How it runs, evening by evening"). It starts when all eight regions have been healed and told, in whatever order that was.
     home1  film 1, Across the street: the first evening after that              mat   the talk with who's on the mat: by day, the day after, or once a night's been played
     home2  film 2, The mail: an evening after that, with a night in between     seat  the talk in the chair, right after it
   Each is one short key in the save's `best`, the day it was first seen (rules/memory.js), but for `wait1`: how many nights there had been by film 1. 
     last   the last night, which every evening from `seat` on is until it's won (night())        home3   film 3, The way home, as soon as it is, or whenever there's next a film to show
   And then, in the order of LATER, each so many days after the one before (their words and films are the second script's, regions/every.js):
     home4  film 4, Ten past four, the next day      polite, steps, lamps   a talk a day      home5   film 5, Every window, the evening of the third      and seven talks, one every few days
   Pure. when: 'day', at the practice, or 'evening', on the way down */
'use strict';
const { TELLS } = require('./talk.js'), M = require('./memory.js'), STEPS = ['home1', 'mat', 'home2', 'seat'];
const calendar = require('../data/seasons.js'), SEASONAL = { spring: 'bud', summer: 'shade', fall: 'drift', winter: 'tracks' };
const LATER = { home4: 1, polite: 1, steps: 1, lamps: 1, home5: 0, pillow: 3, soup: 3, wound: 3, job: 3, sunday: 1, glass: 3, door: 3 }, ORDER = Object.keys(LATER);
const told = save => Object.keys(TELLS).every(r => save.has(`told:${r}:3:after`));
/* the first of LATER that hasn't been: `sunday` waits for one, by the player's own calendar */
function after(save, day, now) {
  const i = ORDER.findIndex(k => !save.has(k)), k = ORDER[i];
  // Each coda comes once, in the same Central season as the yard. Leave a day after the last talk.
  if (!k && day && M.ago(save.far('door'), now) >= 1) {
    const scene = SEASONAL[calendar.seasonOn(calendar.now(new Date(now)).day)];
    return save.has(scene) ? null : scene;
  }
  return k && day === (k !== 'home5') && (k !== 'sunday' || !new Date(now).getDay()) && M.ago(save.far(ORDER[i - 1] || 'home3'), now) >= LATER[k] ? k : null; }
function due(save, when, now) {
  const day = when === 'day'; if (!told(save)) return null; if (save.has('last')) return save.has('home3') ? after(save, day, now) : 'home3'; const k = STEPS.find(s => !save.has(s)), night = save.fights > save.far('wait1');
  if (k === 'home1' || k === 'seat') return day ? null : k; if (k === 'mat') return day && (night || M.ago(save.far('home1'), now) > 0) ? k : null; return k && !day && night ? k : null;
}
/* is tonight the last one? */
const night = save => save.has('seat') && !save.has('last') && told(save);
const mark = (save, k, now) => { if (k === 'home1') save.mark('wait1', save.fights); save.mark(k, M.first(now)); };
/* what the button down says when the evening has something else in it first */
const HINT = { home1: 'Rosa has her coat on', home2: 'There’s a light on across the street', seat: 'Dr. Linwood is in the chair', home5: 'Somebody’s been at the headlamp' };
/* and when nothing's due this minute, what it's waiting for: on the way to the last night, for that same button; after it, for the notice board. '' when it's now, or there's no more */
const WAIT = { mat: 'Play a night, and see who comes by', home2: 'The mail comes after tonight' };
function next(save, now) {
  if (due(save, 'evening', now) || due(save, 'day', now)) return ''; if (!save.has('home3')) return !told(save) || save.has('last') ? '' : WAIT[STEPS.find(s => !save.has(s))] || '';
  const i = ORDER.findIndex(k => !save.has(k)), k = ORDER[i], days = (k ? LATER[k] : 1) - M.ago(save.far(ORDER[i - 1] || (k ? 'home3' : 'door')), now);
  return k === 'sunday' && days < 2 ? 'More story on Sunday' : days > 1 ? `More story in ${days} days` : days === 1 ? 'More story tomorrow' : k || Object.values(SEASONAL).every(s => save.has(s)) ? '' : 'More story next season';
}
module.exports = { STEPS, LATER, SEASONAL, HINT, told, due, next, night, mark };
