/* the sides of Build, on top of each: rooms, decor, people, and the town once there's a harbor fund. Under them, what was bought a moment ago, which can still be given back (save.js `lent`).
   to: where each goes, as main.js has them: [rooms, decor, people, town], with `town`, is there a fund yet, and `back`, to give it back */
'use strict';
const { esc } = require('./kit.js');
const tabs = (on, save, to) => `<div class="dp-tabs" role="group" aria-label="What to buy">${['Rooms', 'Decor', 'People', 'Town'].slice(0, to.town() ? 4 : 3).map((t, i) => `<button type="button" id="dp-side${i}" aria-pressed="${i === on}">${t}</button>`).join('')}</div>${save.lent ? `<p class="dp-lent"><span>Just bought: <b>${esc(save.lent.name)}</b></span><button type="button" class="dp-plain" id="dp-return">Give it back for $${save.lent.cost.toLocaleString('en-US')}</button></p>` : ''}`;
const wire = (page, on, to) => { to.forEach((f, i) => { const b = page.$('side' + i); if (b && i !== on) b.onclick = f; }); if (page.$('return')) page.$('return').onclick = to.back; };
const CSS = `
.dp-game .dp-tabs{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:12px;margin:12px 3px 4px}
.dp-game .dp-lent{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 14px;margin-top:12px;padding:6px 6px 6px 12px;background:#fff3cf;font-size:15px;font-weight:700;box-shadow:inset 4px 0 0 #d99a2b}
.dp-game .dp-lent button{min-height:44px;padding:4px 14px 7px;font-size:21px}
`;
module.exports = { tabs, wire, CSS };
