/* The six who can be hired, once each (docs/boards/game/CLINIC.md, "People"): their job, the room their desk is in, what hiring them costs, and the one thing each does by night, in words.
   What it does is rules/night.js's and rules/fight.js's; where each one's desk is world/plan.js's, what they do all day is world/people.js's; what they say is data/talk.js's.
     n   the perk's number, where it has one */
'use strict';
module.exports = {
  rosa: { name: 'Rosa', job: 'Front desk', room: 'wait', cost: 400, text: 'Books a second patient when you go back to a place that’s healed. You pick which one to see.' },
  kit: { name: 'Kit', job: 'Pharmacist', room: 'pharmacy', cost: 500, tool: 'gel', text: 'Puts a Topical gel in Timmy’s bag every night.' },
  amara: { name: 'Amara', job: 'Imaging', room: 'xray', cost: 600, text: 'Shows which germs are waiting at every stop on the way down.' },
  theo: { name: 'Theo', job: 'Hygienist', room: 'hygiene', cost: 900, n: 1, text: 'Leaves one instrument at home, so the good ones turn up more often. You pick which.' },
  ines: { name: 'Ines', job: 'Assistant', room: 'op', cost: 1200, n: 1, text: 'Hands you 6 instruments on the first turn of every fight, not 5.' },
  wes: { name: 'Wes', job: 'Lab technician', room: 'lab', cost: 1500, n: 1, text: 'Makes your first Set instrument in every fight free.' },
};
