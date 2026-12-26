/* A second, isolated night. The server owns the list, first tries and score. Only the route in progress
   and the confidence matches need a bookmark. One device-local slot, replaced on the next start.
   Index by ID, not position: the server can retire a question partway through the week. */
'use strict';
const tonight = require('./tonight.js'), key = 'boards-pocket-v1:week';
module.exports = function weekly({ you }, store, bank) {
  const ids = you.ids, stamp = you.started, all = ids.map(id => bank.byId.get(id));
  if (!ids.length || all.some(q => !q)) return null;
  let old;
  try { old = JSON.parse(store.getItem(key)); } catch (e) { /* first visit */ }
  if (!old || old.stamp !== stamp) old = {};
  const marks = new Map(Array.isArray(old.marks) ? old.marks.filter(a => Array.isArray(a) && ids.includes(a[0])) : []);
  // If a write was lost and the server still needs answers, replay without changing the tiebreak.
  const first = new Map(Array.isArray(old.first) ? old.first.filter(a => Array.isArray(a) && ids.includes(a[0])) : marks);
  const save = run => {
    try { store.setItem(key, JSON.stringify({ stamp, marks: [...marks], first: [...first], run })); } catch (e) { /* the score still lives on the server */ }
  };
  return {
    was: tonight.unpack(old.run), clinic: old.run === false, save,
    next: () => all.find(q => !marks.has(q.id)),
    line: () => `Weekly challenge · ${marks.size + 1} of ${ids.length}`,
    answer(id, sure, ok) { if (!first.has(id)) first.set(id, sure === ok); marks.set(id, first.get(id)); save(false); },
    score: () => Math.round(100 * [...marks.values()].filter(Boolean).length / ids.length),
    reset() { marks.clear(); save(false); },
  };
};
