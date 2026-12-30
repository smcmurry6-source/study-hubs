/* Where each unit's questions live on the map (docs/boards/game/WORLD.md). A new unit goes in one list here. Until it
   does, its questions still turn up from the plan in every region, and the build prints a reminder. */
'use strict';
const REGIONS = [
  { id: 'gumwood', name: 'Gumwood', units: ['perio', 'infect'] },
  { id: 'enamel', name: 'Enamel Heights', units: ['oper'] },
  { id: 'canals', name: 'The Canals', units: ['endo', 'anes'] },
  { id: 'bridgeworks', name: 'The Bridgeworks', units: ['pros', 'ortho'] },
  { id: 'papilla', name: 'Papilla Meadows', units: ['opath', 'micro'] },
  { id: 'echo', name: 'Echo Caverns', units: ['rad', 'anat', 'oms'] },
  { id: 'redline', name: 'The Red Line', units: ['pharm', 'medcx', 'physio', 'gpath'] },
  { id: 'fair', name: 'The Night Fair', units: ['peds', 'prof', 'pubh'] },
];
/* the last night (rules/finale.js) is in all of them at once */
const unitsOf = id => { if (id === 'finale') return REGIONS.flatMap(r => r.units); const r = REGIONS.find(r => r.id === id); return r ? r.units : []; };
/* what opens after what (docs/boards/game/WORLD.md): the regions of an act in any order, and the next act once they're all well. The Red Line comes before The Night Fair, whose film has the last word in it,
   and Echo Caverns after the other two of its act (AFTER): Quill talks about the notes that are found in those, and the one down there is the last of them.
   far(region): how many nights of its story are won. Whatever has been begun stays open, for a save from when Gumwood opened everything */
const ACTS = [['gumwood'], ['enamel', 'canals'], ['bridgeworks', 'papilla', 'echo'], ['redline'], ['fair']];
const AFTER = { echo: ['bridgeworks', 'papilla'] };
const opened = far => { const now = ACTS.findIndex(a => a.some(r => far(r) < 3)); return ACTS.flatMap((a, i) => a.filter(r => now < 0 || far(r) > 0 || i <= now && (AFTER[r] || []).every(x => far(x) > 2))); };
/* and the ones that open next, with what opens them: { id, after: the regions it waits for, once those are all of them } */
const closing = far => { const open = opened(far), now = ACTS.findIndex(a => a.some(r => far(r) < 3)); return now < 0 ? [] : ACTS.slice(now, now + 2).flatMap((a, i) => a.filter(r => !open.includes(r)).map(id => ({ id, after: i ? ACTS[now].filter(r => far(r) < 3) : AFTER[id].filter(r => far(r) < 3) }))); };
/* the units no region has yet, and the ones two regions claim */
function gaps(units) {
  const n = {}; REGIONS.forEach(r => r.units.forEach(u => { n[u] = (n[u] || 0) + 1; }));
  return { homeless: units.filter(u => !n[u]), twice: Object.keys(n).filter(u => n[u] > 1) };
}
module.exports = { REGIONS, ACTS, AFTER, opened, closing, unitsOf, gaps };
