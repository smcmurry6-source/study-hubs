/* the three sides of Build, on top of both */
'use strict';
const tabs = on => `<div class="dp-tabs" role="group" aria-label="What to buy">${['Rooms', 'Decor', 'People'].map((t, i) => `<button type="button" id="dp-side${i}" aria-pressed="${i === on}">${t}</button>`).join('')}</div>`;
const CSS = `
.dp-game .dp-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:12px 3px 4px}
`;
module.exports = { tabs, CSS };
