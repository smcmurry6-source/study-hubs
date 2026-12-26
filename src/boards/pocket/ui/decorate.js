/* The catalog: ten sets of things to put in the practice, each with a wallpaper and a floor. None of it helps by night; it's for looks.
     sets: game/decor.json's, or null while it's on its way (lost: it isn't coming). o: { save, still(name), text, at (which set is open), to (the thing to go back to), onSet(set), onBuy(set, id, part), onRooms, onBack }
   part is 'things', 'paper' or 'floor' */
'use strict';
const { esc } = require('./kit.js'), { tabs } = require('./tabs.js');
const CSS = `
.dp-game #dp-setName{margin:18px 0 0;outline:0}
.dp-game #dp-catalog svg{height:30px}@media(max-width:680px),(max-height:500px){.dp-game #dp-setName{margin-top:10px}}
.dp-game .dp-goods{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:14px;margin:12px 3px 8px}
.dp-game .dp-goods button{display:grid;align-content:start;justify-items:center;gap:2px;padding:6px 6px 9px;border:0;background:#fffaf0;color:var(--ink);text-align:center;cursor:pointer;--c:var(--line);box-shadow:-3px 0 0 var(--c),3px 0 0 var(--c),0 -3px 0 var(--c),0 3px 0 var(--c)}
@media(hover:hover){.dp-game .dp-goods button:not(:disabled):hover{--c:var(--dark);background:#fff}}
.dp-game .dp-goods :disabled{cursor:default}.dp-game .dp-goods .dp-got{--c:var(--teal);background:#d8f5e4}
.dp-game .dp-shot{width:100%;height:92px;margin-bottom:5px;display:grid;place-items:center;overflow:hidden;background:linear-gradient(#8f6f74 0 62%,#6e4d56 62%);box-shadow:inset 0 0 0 3px rgba(255,225,170,.28)}
.dp-game .dp-shot img{zoom:2;image-rendering:pixelated;display:block}.dp-game .dp-shot:is(.dp-paper,.dp-floor) img{zoom:1;width:100%;height:92px;object-fit:cover}.dp-game .dp-shot.dp-floor img{object-fit:contain}
.dp-game .dp-goods b{font:400 22px/1 var(--pix);color:var(--plum)}.dp-game .dp-goods small{font:700 14px/1.2 var(--read);color:var(--soft)}.dp-game .dp-goods em{font:400 26px/1 var(--pix);color:var(--teal)}.dp-game .dp-goods .dp-poor em{color:#80604f}
`;
const dollars = n => '$' + n.toLocaleString('en-US');
/* what's in a set, the same for all three kinds: { id, name, price, most, part } */
const inside = s => [...s.things.map(([id, name, price, , , , most]) => ({ id, name, price, most, part: 'things' })), ...['paper', 'floor'].map(part => ({ id: s[part][0], name: s[part][1], price: s[part][2], most: 1, part }))];
function shop(page, sets, { save, still, lost, text, at, to, onSet, onBuy, onRooms, onPeople, onBack }) {
  const p = page.sheet(`<div class="dp-body"><div class="dp-money"><h2>Build</h2><strong id="dp-purse"></strong></div>${tabs(1)}${text ? `<p class="dp-new"><b>New</b>${esc(text)}</p>` : '<p class="dp-lead">Just for looks. Put it anywhere, and move it whenever you like.</p>'}
    ${sets ? `<div class="dp-sets" role="group" aria-label="Sets">${Object.keys(sets).map(k => `<button type="button" data-set="${k}">${esc(sets[k].name)}</button>`).join('')}</div><h3 id="dp-setName" tabindex="-1"></h3><div class="dp-goods"></div>` : `<p class="dp-lead" role="status">${lost ? 'The catalog didn’t arrive. Check your connection and open this again.' : 'Getting the catalog…'}</p>`}</div>
    <div class="dp-foot"><button type="button" class="dp-plain" id="dp-toPrac">Back to the practice</button></div>`, 'Decorations');
  page.$('toPrac').onclick = onBack; page.$('side0').onclick = onRooms; page.$('side2').onclick = onPeople; page.$('purse').textContent = dollars(save.money); if (!sets) return;
  const goods = save.goods, set = p.querySelector('.dp-goods');
  function show(k) {
    const l = inside(sets[k]), got = l.filter(t => goods[t.id]).length; p.querySelectorAll('[data-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === k)); page.$('setName').textContent = `${sets[k].name}: ${got === l.length ? 'all 12' : `${got} of ${l.length}`}`;
    set.innerHTML = l.map(t => { const n = goods[t.id] || 0, all = n >= t.most, roll = t.part !== 'things', ok = roll && all || !all && save.money >= t.price;
      return `<button type="button" class="${all ? 'dp-got' : ok ? '' : 'dp-poor'}" data-good="${t.id}" ${ok ? '' : 'disabled'}><span class="dp-shot dp-${t.part}"><img src="${still('d_' + t.id)}" alt=""></span><b>${esc(t.name)}</b><small>${roll ? all ? 'Yours. Pick rooms' : t.part === 'paper' ? 'Wallpaper' : 'Floor' : n ? `${n} of ${t.most} yours` : t.most > 1 ? `Up to ${t.most}` : 'One of a kind'}</small>${all ? '' : `<em>${dollars(t.price)}</em>`}</button>`; }).join('');
    set.querySelectorAll('[data-good]').forEach((b, i) => { b.onclick = () => onBuy(k, l[i]); });
  }
  p.querySelectorAll('[data-set]').forEach(b => { b.onclick = () => { onSet(b.dataset.set); show(b.dataset.set); b.scrollIntoView({ block: 'nearest', inline: 'center' }); }; }); show(at);
  const b = to && p.querySelector(`[data-good="${to}"]`); if (b) { b.scrollIntoView({ block: 'center' }); if (!b.disabled) b.focus({ preventScroll: true }); }
  p.querySelector(`[data-set="${at}"]`).scrollIntoView({ block: 'nearest', inline: 'center' });
}
module.exports = { shop, CSS };
