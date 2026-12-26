/* The People side of Build: who could be hired and what each is for, and who's here today, to say hello to. It's in the second script; everything the people do and say is chat.js's, which hands it what main.js handed that, and
     { people(), name(id), face(id), look(id): { about, build... }, said(id): what they say now, pet(): Mason, words(), long(text): how long that's up } */
'use strict';
const STAFF = require('../data/staff.js'), ROOMS = require('../data/rooms.js'), { esc } = require('./kit.js'), { tabs } = require('./tabs.js');
const CSS = `
.dp-game .dp-floss .dp-pic.dp-room img{object-fit:contain;object-position:50% 80%}
.dp-game .dp-hi{align-self:center;padding:4px 9px 6px;background:var(--plum);color:#fff7e6;font:400 20px/1 var(--pix);white-space:nowrap}
@media(max-width:350px){.dp-game .dp-hi{white-space:normal;width:48px;box-sizing:border-box;line-height:.9}}
.dp-game .dp-told2 span{color:var(--ink);font-weight:700}
`;
module.exports = function people(g) {
  const { page, save, sync, sound, name, face, long } = g, $ = page.$, W = () => g.world();
  const card = (at, id, title, more, text, side = '', cls = '') => `<button type="button" class="dp-big dp-person ${cls}" ${at}><div class="dp-pic dp-room">${id && face(id) ? `<img src="${face(id)}" alt="">` : ''}</div><div><b>${esc(title)}</b>${more ? `<em>${esc(more)}</em>` : ''}<span>${esc(text)}</span></div>${side}</button>`;
  const cost = id => `<div class="dp-price">$${STAFF[id].cost.toLocaleString('en-US')}</div>`;
  /* why somebody can't be hired yet, or ''. The room first: that's where their desk is */
  const not = id => !save.levels[STAFF[id].room] ? `Needs the ${ROOMS[STAFF[id].room].name.toLowerCase().replace('x-ray', 'X-ray')} first.` : id === 'rosa' && save.far('story:gumwood') < 3 ? 'Rosa is keeping every night free for Marlo. Ask again once his pocket is clear.' : '';
  function show(at) {
    g.stand(); W().wide(false); const mine = save.staff, left = Object.keys(STAFF).filter(id => !mine.includes(id)), { regulars } = g.people(), open = g.taught(), new1 = open && g.words() ? g.lesson('staff') : '';
    const p = page.sheet(`<div class="dp-body"><div class="dp-money"><h2>Build</h2><strong>$${save.money.toLocaleString('en-US')}</strong></div>${tabs(2)}${new1 ? `<p class="dp-new"><b>New</b>${esc(new1)}</p>` : ''}
      ${open ? left.length ? `<h3>Who you could hire</h3><div class="dp-cards3">${left.map(id => { const no = not(id), ok = !no && save.money >= STAFF[id].cost; return card(`data-hire="${id}" ${ok ? '' : 'disabled'}`, id, STAFF[id].name, STAFF[id].job, no || STAFF[id].text, cost(id), ok ? '' : 'dp-poor'); }).join('')}</div>` : '' : '<p class="dp-lead">A few people in town would like to work here. Give it a few more nights, and they’ll ask.</p>'}
      <h3>Here today</h3><div class="dp-cards3">${[...mine, ...regulars].map(id => card(`data-chat="${id}"`, id, name(id), STAFF[id] ? STAFF[id].job : '', STAFF[id] ? STAFF[id].text : g.look(id).about, '<div class="dp-hi">Say hello</div>')).join('')}${W().about.includes('floss') ? card('data-chat="floss"', '', 'Mason', '', 'The cat. Was here before you were. Timmy picked the name.', '<div class="dp-hi">Pet</div>', 'dp-floss') : ''}</div></div>
      <div class="dp-foot"><button type="button" class="dp-plain" id="dp-toPrac">Back to the practice</button></div>`, 'People'); g.to('people');
    if (W().sprite('floss') && W().here('people')) { const i = p.querySelector('.dp-floss .dp-pic'), s = W().sprite('floss'); if (i) i.innerHTML = `<img src="${W().still('floss', s.a.sit[0], { amb: .4 })}" alt="">`; }
    $('toPrac').onclick = g.home; $('side0').onclick = g.rooms; $('side1').onclick = g.decor; p.querySelectorAll('[data-hire]').forEach(b => { b.onclick = () => hire(b.dataset.hire); });
    /* what they say is written on their card: the same words as over their head */
    p.querySelectorAll('[data-chat]').forEach(b => { b.onclick = () => { if (g.phase() !== 'people') return; const id = b.dataset.chat; let t; if (id === 'floss') t = g.pet(); else { sound.play('pick'); W().greet(id); t = g.said(id); } page.hush(); if (!t) return; const s = b.querySelector('span'); s.textContent = id === 'floss' ? t : `“${t}”`; b.classList.add('dp-told2'); page.say((id === 'floss' ? '' : name(id) + ': ') + t); }; });
    const b = at && p.querySelector(`[data-chat="${at}"]`); if (b) { b.scrollIntoView({ block: 'center' }); b.focus({ preventScroll: true }); }
  }
  /* hired: the sheet goes, and there they are at their desk */
  async function hire(id) {
    if (g.phase() !== 'people' || not(id) || !save.hire(id)) return; sync.soon(); g.to('act'); sound.play('spend'); $('panel').hidden = true; page.layout(); g.refresh(); const at = W().desk(id); if (at) W().closer(at, 2.2);
    await W().wait(500); if (g.phase() !== 'act') return; sound.play('built'); W().greet(id); page.shout(`${name(id)} works here now!`, 'gold'); const L = g.words(), t = L && L.staff[id].hello; if (t) await page.bubble(() => W().over(id), t, long(t)); else await W().wait(1300); if (g.phase() !== 'act') return; W().rest(); show(id);
  }
  return show;
};
module.exports.CSS = CSS;
