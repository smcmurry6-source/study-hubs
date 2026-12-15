// Only ids and visit metadata go into the queue. A due case question travels alone.
function schedule(set, bank){
  const visits = [], seen = new Set();
  if (!set || set.done) return visits;
  for (const {id, why} of set.items.slice(set.start || 0)) {
    if (!bank.has(id) || seen.has(id) || set.res[id] != null) continue;
    const kind = why === 'missed' ? 'Callback' : why === 'due' || why === 'sample' ? 'Recall' : 'Walk-in';
    visits.push({ kind, ids: [id] });
    seen.add(id);
  }
  return visits;
}
function outcome(rows){
  const n = rows.filter(r => r.correct).length;
  return n === rows.length ? 'Delighted' : n > rows.length / 2 ? 'Stable' : 'Complication';
}
function tally(rows){
  return rows.reduce((t, r) => ({care:t.care + r.care, right:t.right + Number(r.correct)}), {care:0, right:0});
}
if (typeof module !== 'undefined') module.exports = {schedule, outcome, tally};
