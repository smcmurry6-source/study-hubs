/* The sides of Build, along the top of the drafting desk: rooms, decor, people, and the town once there's a harbor fund; and what was bought a moment ago, which can still be given back (save.js `lent`). What scene.js needs of them.
   to: where each goes, as main.js has them: [rooms, decor, people, town], with `town`, is there a fund yet, and `back`, to give it back */
'use strict';
const SIDES = [['Rooms', 'roll'], ['Decor', 'sofa'], ['People', 'badge'], ['Town', 'jars']];
const build = (on, save, to) => ({ title: 'Build', money: save.money, lent: save.lent, tabs: { on, label: 'What to buy', list: SIDES.slice(0, to.town() ? 4 : 3).map(([name, icon], i) => ({ name, icon, go: to[i] })) } });
/* which way it comes in from: the side that was open before it (main.js says it's this one only once it's up), or nowhere, when it's the same desk as a moment ago */
const PHASES = ['rooms', 'decor', 'people', 'fund'], slide = (page, on) => { const p = page.el.dataset.phase, was = PHASES.indexOf(p); return was < 0 ? p === 'act' || p === 'place' ? 'same' : '' : on > was ? 'right' : on < was ? 'left' : 'same'; };
const wire = (page, to) => { if (page.$('return')) page.$('return').onclick = to.back; };
const CSS = `
.dp-game .dp-lent{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 14px;padding:6px 6px 6px 12px;background:#fff3cf;font-size:15px;font-weight:700;box-shadow:inset 4px 0 0 #d99a2b}
.dp-game .dp-lent button{min-height:44px;padding:4px 14px 7px;font-size:21px}
`;
module.exports = { build, wire, slide, CSS };
