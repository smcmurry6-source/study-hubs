/* The Town side of Build, the harbor fund: what it could do for the town, what it has, and a repair for whoever's next, as often as there's money for one. None of it helps at night.
     o: { save, pic(id): what it looks like, name(id): who asked, to: Build's sides (tabs.js), at: the one to come back to, onFund(id), onGive, onBack } */
'use strict';
const { esc } = require('./kit.js'), { tabs, wire } = require('./tabs.js'), { TOWN } = require('../data/fund.js'), { WORDS, MENDS } = require('../data/fund-words.js'), { GIFT } = require('../save.js');
const dollars = n => '$' + n.toLocaleString('en-US');
function fund(page, { save, pic, name, to, at, onFund, onGive, onBack }) {
  const has = save.town, ids = Object.keys(TOWN), left = ids.filter(k => !has.includes(k)), done = ids.filter(k => has.includes(k)), n = save.far('jar');
  const card = (k, ok, title, who, text, price, cls = '') => `<button type="button" class="dp-big ${cls}" data-fund="${k}" ${ok ? '' : 'disabled'}><div class="dp-pic dp-room dp-shows">${pic(k) ? `<img src="${pic(k)}" alt="">` : ''}</div><div><b>${esc(title)}</b>${who ? `<em>${esc(who)}</em>` : ''}<span>${esc(text)}</span></div><div class="dp-price">${price}</div></button>`;
  const part = (t, l, f) => l.length ? `<h3>${t}</h3><div class="dp-cards3">${l.map(f).join('')}</div>` : '', poor = c => save.money < c ? 'dp-poor' : '';
  const p = page.sheet(`<div class="dp-body"><div class="dp-money"><h2>Build</h2><strong>${dollars(save.money)}</strong></div>${tabs(3, save, to)}<p class="dp-lead">The harbor fund. It’s a jar on Rosa’s desk, and it’s for the town. None of it helps at night.</p>
    ${part('What the town could use', left, k => card(k, save.money >= TOWN[k].cost, WORDS[k][0], name(WORDS[k][1]), `“${WORDS[k][2]}”`, dollars(TOWN[k].cost), poor(TOWN[k].cost)))}
    <h3>Whoever’s next</h3><p class="dp-lead" id="dp-mends">${n ? `${n === 1 ? 'One repair' : n.toLocaleString('en-US') + ' repairs'} so far. The last one: ${esc(MENDS[(n - 1) % MENDS.length])}` : 'Small repairs, as they come up. There’s always another one.'}</p><div class="dp-cards3">${card('gift', save.money >= GIFT, 'One more repair', '', MENDS[n % MENDS.length], dollars(GIFT), poor(GIFT))}</div>
    ${part('Done', done, k => card(k, false, WORDS[k][0], name(WORDS[k][1]), `“${WORDS[k][3]}”`, 'Done', 'dp-built'))}</div>
    <div class="dp-foot"><button type="button" class="dp-plain" id="dp-toPrac">Back to the practice</button></div>`, 'The harbor fund');
  wire(page, 3, to); page.$('toPrac').onclick = onBack; p.querySelectorAll('[data-fund]').forEach(b => { b.onclick = () => b.dataset.fund === 'gift' ? onGive() : onFund(b.dataset.fund); });
  const b = at && p.querySelector(`[data-fund="${at}"]`); if (b) { b.scrollIntoView({ block: 'center' }); if (!b.disabled) b.focus({ preventScroll: true }); } if (at === 'gift') page.say(page.$('mends').textContent);
}
const CSS = `
.dp-game .dp-big .dp-pic.dp-room.dp-shows{position:relative}.dp-game .dp-big .dp-pic.dp-room.dp-shows img{position:absolute;inset:4px;width:calc(100% - 8px);height:calc(100% - 8px);object-fit:contain}
@media(max-width:379px){.dp-game .dp-tabs:has(#dp-side3){gap:9px}.dp-game .dp-tabs:has(#dp-side3) button{padding:5px 0 7px;font-size:20px}}
`;
module.exports = { fund, CSS };
