/* When each part of the end of the story comes (docs/boards/game/FINALE.md, "How it runs, evening by evening"). It starts when all eight regions have been healed and told, in whatever order that was.
     home1  film 1, Across the street: the first evening after that              mat   the talk with who's on the mat: by day, the day after, or once a night's been played
     home2  film 2, The mail: an evening after that, with a night in between     seat  the talk in the chair, right after it
   Each is one short key in the save's `best`, the day it was first seen (rules/memory.js), but for `wait1`: how many nights there had been by film 1. What comes after `seat` is DP-18b's: until then the nights go on as they were.
   Pure. when: 'day', at the practice, or 'evening', on the way down */
'use strict';
const { TELLS } = require('./talk.js'), M = require('./memory.js'), STEPS = ['home1', 'mat', 'home2', 'seat'];
const told = save => Object.keys(TELLS).every(r => save.has(`told:${r}:3:after`));
function due(save, when, now) {
  if (!told(save)) return null; const k = STEPS.find(s => !save.has(s)), night = save.fights > save.far('wait1'), day = when === 'day';
  if (k === 'home1' || k === 'seat') return day ? null : k; if (k === 'mat') return day && (night || M.ago(save.far('home1'), now) > 0) ? k : null; return k && !day && night ? k : null;
}
const mark = (save, k, now) => { if (k === 'home1') save.mark('wait1', save.fights); save.mark(k, M.first(now)); };
/* what the button down says when the evening has something else in it first */
const HINT = { home1: 'Rosa has her coat on', home2: 'There’s a light on across the street', seat: 'Dr. Linwood is in the chair' };
module.exports = { STEPS, HINT, told, due, mark };
