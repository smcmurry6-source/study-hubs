/* The hub's bank, as the game sees it. It is read from the engine each time the game opens and nothing in it is copied
   into a save, so added, edited and retired questions need no work here (docs/boards/game/LEARNING.md). */
'use strict';
/* what the sheet can ask: multiple choice with 3 to 5 choices. Anything else stays in the Question Bank */
function usable(q) {
  return !!q && !!q.id && !!q.lec && q.type === 'mcq' && Array.isArray(q.choices) && q.choices.length >= 3 && q.choices.length <= 5 &&
    q.choices.every(c => typeof c === 'string' && c) && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.choices.length && !!q.stem;
}
/* pictures: false when the hub's figures couldn't be fetched */
function make(questions, pictures = true) {
  const list = (questions || []).filter(q => usable(q) && (pictures || !(q.img || q.fig))), byId = new Map(), byConcept = new Map();
  for (const q of list) { byId.set(q.id, q); if (q.concept) { if (!byConcept.has(q.concept)) byConcept.set(q.concept, []); byConcept.get(q.concept).push(q); } }
  return { list, byId, byConcept, units: [...new Set(list.map(q => q.lec))] };
}
/* locked in faster than anyone can read it: the answer counts, but it doesn't Charge */
function rushed(q, ms) {
  const words = [q.stem, ...q.choices].join(' ').trim().split(/\s+/).length;
  return ms < Math.max(2000, words * 1000 / 15);
}
module.exports = { make, usable, rushed };
