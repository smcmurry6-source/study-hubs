/* The catalog: ten sets of things to put in the practice, each with a wallpaper and a floor. None of it helps by night; it's for looks.
     sets: game/decor.json's, or null while it's on its way (lost: it isn't coming). o: { save, still(name), text, at (which set is open), to (the thing to go back to), onSet(set), onBuy(set, id, part), onRooms, onBack }
   part is 'things', 'paper' or 'floor' */
'use strict';
const { esc } = require('./kit.js');
/* the three sides of Build, on top of both */
const tabs = on => `<div class="dp-tabs" role="group" aria-label="What to buy">${['Rooms', 'Decor', 'People'].map((t, i) => `<button type="button" id="dp-side${i}" aria-pressed="${i === on}">${t}</button>`).join('')}</div>`;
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
module.exports = { shop, tabs };
