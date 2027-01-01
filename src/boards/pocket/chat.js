/* The people of the practice, on the page's side: who is in today, what each of them says when they're tapped, two of them talking, their faces, and Mason the cat (`floss` in the code). The People side of Build, where
   the staff are hired, is ui/people.js's. The words are game/talk.json's (data/talk.js), which one comes up is rules/talk.js's, and where everyone is world/people.js's. main.js hands it what it has:
     { engine, page, save, sync, sound, world(), phase(), to(phase), stand(), taught() (can anyone be hired yet?), lesson(id), home(), rooms(), decor(), paper(), board() } */
'use strict';
const T = require('./rules/talk.js'), { STAFF: FACE, REGULARS: R0, AFTER } = require('./data/town.js'), REGULARS = { ...R0, ...AFTER }, STAFF = require('./data/staff.js'), GERM = require('./data/germs.js');
module.exports = function chat(g) {
  const { page, save, sound } = g; let L = null, n = 0; const W = () => g.world(), name = id => (STAFF[id] || REGULARS[id]).name, day = () => g.engine.day(0);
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
  /* ---------- their faces, and the People side of Build ---------- */
  const look = id => FACE[id] || REGULARS[id], pic = (id, on) => { const s = W().here('people') && W().sprite('patients'), k = look(id), f = on ? 3 : 2; return s ? W().still('patients', s.a[k.build][0] + f, { map: k.map, tag: ':' + id + f, amb: .36 }) : ''; };
  const face = id => { const { own } = look(id); return own && W().sprite(own) ? W().still(own, 0) : pic(id); };
  let sheet = null; const show = at => { if (!sheet) sheet = window.BoardsPocketMore.people({ ...g, people, name, face, look, pet, long, said: id => L && said(id), words: () => L }); sheet(at); };
  return { load, people, all, name, look, tap, show, face, pic, facts, germ, get words() { return L; }, visit() { fresh = true; }, night() { spoke = false; } };
};
