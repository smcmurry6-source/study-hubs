/* The people of the practice, on the page's side: who is in today, what each of them says when they're tapped, two of them talking, Mason the cat (`floss` in the code), and the People side of Build, where the staff are
   hired. The words are game/talk.json's (data/talk.js), which one comes up is rules/talk.js's, and where everyone is world/people.js's. main.js hands it what it has:
     { engine, page, save, sync, sound, world(), phase(), to(phase), stand(), taught() (can anyone be hired yet?), lesson(id), home(), rooms(), decor(), paper(), board() } */
'use strict';
const T = require('./rules/talk.js'), { STAFF: FACE, REGULARS: R0, AFTER } = require('./data/town.js'), REGULARS = { ...R0, ...AFTER }, STAFF = require('./data/staff.js'), GERM = require('./data/germs.js'), ROOMS = require('./data/rooms.js'), { esc, tabs } = require('./ui/kit.js');
module.exports = function chat(g) {
  const { page, save, sync, sound } = g; let L = null, n = 0; const $ = page.$, W = () => g.world(), name = id => (STAFF[id] || REGULARS[id]).name, day = () => g.engine.day(0);
  /* asked for whenever the practice is shown, until it's here. Nobody says anything without it, and nothing else waits for it */
  const load = () => { if (!L) W().lines().then(l => { L = l; }).catch(() => { /* the next time */ }); W().meet = meet; W().talk = talk; };
  const people = () => ({ staff: save.staff, regulars: [...T.neighbors(save.data.best, new Date().getDay()), ...T.today(save.levels, save.data.best, day())] }), all = () => { const p = people(); return [...p.staff, ...p.regulars]; };
  const facts = () => T.facts(save, W().sky, all()), long = t => 1500 + t.length * 48;
  /* the next thing they have to say: '' when there's nothing */
  function next(id, lines) { const got = L && lines && T.pick(lines, facts(), save.said(id), n++ + new Date().getMinutes()); if (!got) return ''; save.say(id, got.heard); return T.fill(got.text, save); }
  /* about once a visit, somebody brings up something you did (data/callbacks.js): the first of them who has something, when they're tapped or stop by to talk. By night it's a germ, once, as a fight begins */
  let fresh = true, spoke = false; const could = () => [...save.staff, ...T.known(save.levels, save.data.best), 'floss'];
  function recall(who, all) { const got = L && T.recall(L.back, who, all, facts(), save.said('back'), n++ + new Date().getMinutes()); if (!got) return null; save.say('back', got.heard); return { who: got.who, text: T.fill(got.text, save) }; }
  const back = id => { const got = fresh && recall([id], could()); if (got) fresh = false; return got ? got.text : ''; };
  /* the day before the finale, everybody has one thing to say, and says it first */
  const early = new Set(), across = id => { if (!L.across[id] || early.has(id) || !facts().has('across')) return ''; early.add(id); return L.across[id]; };
  const said = id => across(id) || back(id) || next(id, (L.staff[id] || {}).lines || L.regulars[id]);
  /* foes: the ids of who's there. { i: which of them, text }, or null */
  function germ(foes) { if (spoke || !L) return null; const small = foes.map(id => GERM.GERMS[id] && GERM.GERMS[id].role === 'small'), i = small.indexOf(true); if (i < 0) return null; const got = recall(['germ', ...foes.filter((x, k) => small[k])], ['germ', ...Object.keys(GERM.GERMS)]); if (!got) return null; spoke = true; return { i: Math.max(i, foes.indexOf(got.who)), text: got.text }; }
  /* tapped, in the practice. True if there was anyone there */
  function tap(x, y) {
    const id = W().who(x, y); if (!id) return false; if (id === 'molar') g.paper(); else if (id === 'board') g.board(); else if (id === 'floss') pet(); else if (id === 'basket') { const t = next('gone', L && L.gone); if (t) page.bubble(() => W().over(id), t, long(t)); }
    else { sound.play('pick'); W().greet(id); const t = L && said(id); if (t) page.bubble(() => W().over(id), t, long(t)); } return true;
  }
  function pet() { sound.play('cat'); W().greet('floss'); save.tally({ pets: 1 }); const t = L && back('floss') || next('floss', L && L.floss); if (t) page.bubble(() => W().over('floss'), t, long(t)); return t; }
  /* ---------- two of them ---------- */
  const told = new Set(), heard = () => save.said('pairs'), seen = id => { const p = W().over(id).page; return p.x > 0 && p.y > 0 && p.x < page.el.clientWidth && p.y < page.el.clientHeight; };
  /* a would like to see somebody: who? Only one they have something to say to, and not the same thing twice while the game is open */
  function meet(a, ids) { if (!L) return null; const t = facts(), had = heard(), can = ids.map(b => [b, T.pair(L.pairs, a, b, t, had)]).filter(x => x[1] && !told.has(x[1].at)).sort((p, q) => had.indexOf(p[1].at) - had.indexOf(q[1].at)); return can.length ? can[0][0] : null; }
  /* they stand together a moment whether or not anyone is looking; the words are for when nothing is over the practice */
  async function talk(a, b) {
    const p = L && T.pair(L.pairs, a, b, facts(), heard()), mine = p && g.phase() === 'home' && seen(a) && !page.speaking && back(a); if (mine) return page.bubble(() => W().over(a), mine, long(mine)); if (!p || g.phase() !== 'home' || !seen(a) || page.speaking) return W().wait(2500); told.add(p.at); save.say('pairs', p.heard);
    for (let i = 0; i < p.lines.length; i++) { if (g.phase() !== 'home' || i && !page.mine(a + b)) return; const id = i % 2 ? b : a; await page.bubble(() => W().over(id), p.lines[i], long(p.lines[i]), a + b); }
  }
  /* ---------- the People side of Build ---------- */
  const face = (id, k = FACE[id] || REGULARS[id]) => { if (k.own && W().sprite(k.own)) return W().still(k.own, 0); const s = W().here('people') && W().sprite('patients'); return s ? W().still('patients', s.a[k.build][0] + 2, { map: k.map, tag: ':' + id, amb: .36 }) : ''; };
  const card = (at, id, title, more, text, side = '', cls = '') => `<button type="button" class="dp-big dp-person ${cls}" ${at}><div class="dp-pic dp-room">${id && face(id) ? `<img src="${face(id)}" alt="">` : ''}</div><div><b>${esc(title)}</b>${more ? `<em>${esc(more)}</em>` : ''}<span>${esc(text)}</span></div>${side}</button>`;
  const cost = id => `<div class="dp-price">$${STAFF[id].cost.toLocaleString('en-US')}</div>`;
  /* why somebody can't be hired yet, or ''. The room first: that's where their desk is */
  const not = id => !save.levels[STAFF[id].room] ? `Needs the ${ROOMS[STAFF[id].room].name.toLowerCase().replace('x-ray', 'X-ray')} first.` : id === 'rosa' && save.far('story:gumwood') < 3 ? 'Rosa is keeping every night free for Marlo. Ask again once his pocket is clear.' : '';
  function show(at) {
    g.stand(); W().wide(false); const mine = save.staff, left = Object.keys(STAFF).filter(id => !mine.includes(id)), { regulars } = people(), open = g.taught(), new1 = open && L ? g.lesson('staff') : '';
    const p = page.sheet(`<div class="dp-body"><div class="dp-money"><h2>Build</h2><strong>$${save.money.toLocaleString('en-US')}</strong></div>${tabs(2)}${new1 ? `<p class="dp-new"><b>New</b>${esc(new1)}</p>` : ''}
      ${open ? left.length ? `<h3>Who you could hire</h3><div class="dp-cards3">${left.map(id => { const no = not(id), ok = !no && save.money >= STAFF[id].cost; return card(`data-hire="${id}" ${ok ? '' : 'disabled'}`, id, STAFF[id].name, STAFF[id].job, no || STAFF[id].text, cost(id), ok ? '' : 'dp-poor'); }).join('')}</div>` : '' : '<p class="dp-lead">A few people in town would like to work here. Give it a few more nights, and they’ll ask.</p>'}
      <h3>Here today</h3><div class="dp-cards3">${[...mine, ...regulars].map(id => card(`data-chat="${id}"`, id, name(id), STAFF[id] ? STAFF[id].job : '', STAFF[id] ? STAFF[id].text : REGULARS[id].about, '<div class="dp-hi">Say hello</div>')).join('')}${W().about.includes('floss') ? card('data-chat="floss"', '', 'Mason', '', 'The cat. Was here before you were. Timmy picked the name.', '<div class="dp-hi">Pet</div>', 'dp-floss') : ''}</div></div>
      <div class="dp-foot"><button type="button" class="dp-plain" id="dp-toPrac">Back to the practice</button></div>`, 'People'); g.to('people');
    if (W().sprite('floss') && W().here('people')) { const i = p.querySelector('.dp-floss .dp-pic'), s = W().sprite('floss'); if (i) i.innerHTML = `<img src="${W().still('floss', s.a.sit[0], { amb: .4 })}" alt="">`; }
    $('toPrac').onclick = g.home; $('side0').onclick = g.rooms; $('side1').onclick = g.decor; p.querySelectorAll('[data-hire]').forEach(b => { b.onclick = () => hire(b.dataset.hire); });
    /* what they say is written on their card: the same words as over their head */
    p.querySelectorAll('[data-chat]').forEach(b => { b.onclick = () => { if (g.phase() !== 'people') return; const id = b.dataset.chat; let t; if (id === 'floss') t = pet(); else { sound.play('pick'); W().greet(id); t = L && said(id); } page.hush(); if (!t) return; const s = b.querySelector('span'); s.textContent = id === 'floss' ? t : `“${t}”`; b.classList.add('dp-told2'); page.say((id === 'floss' ? '' : name(id) + ': ') + t); }; });
    const b = at && p.querySelector(`[data-chat="${at}"]`); if (b) { b.scrollIntoView({ block: 'center' }); b.focus({ preventScroll: true }); }
  }
  /* hired: the sheet goes, and there they are at their desk */
  async function hire(id) {
    if (g.phase() !== 'people' || not(id) || !save.hire(id)) return; sync.soon(); g.to('act'); sound.play('spend'); $('panel').hidden = true; page.layout(); g.refresh(); const at = W().desk(id); if (at) W().closer(at, 2.2);
    await W().wait(500); if (g.phase() !== 'act') return; sound.play('built'); W().greet(id); page.shout(`${name(id)} works here now!`, 'gold'); const t = L && L.staff[id].hello; if (t) await page.bubble(() => W().over(id), t, long(t)); else await W().wait(1300); if (g.phase() !== 'act') return; W().rest(); show(id);
  }
  return { load, people, tap, show, face, facts, germ, get words() { return L; }, visit() { fresh = true; }, night() { spoke = false; } };
};
