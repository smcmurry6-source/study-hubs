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
const unitsOf = id => { const r = REGIONS.find(r => r.id === id); return r ? r.units : []; };
/* the units no region has yet, and the ones two regions claim */
function gaps(units) {
  const n = {}; REGIONS.forEach(r => r.units.forEach(u => { n[u] = (n[u] || 0) + 1; }));
  return { homeless: units.filter(u => !n[u]), twice: Object.keys(n).filter(u => n[u] > 1) };
}
module.exports = { REGIONS, unitsOf, gaps };
