/* Crown Harbor's workshop, game/dev.js: Sam's way through the game quickly. It isn't on the About page or in anything a student reads, and nothing fetches this script until the right code goes in (ui/settings.js).

   It is a practice of its own, and nothing that happens in it counts anywhere. Three things see to that:
     its own save: store() is this device's storage under other names, so the real practice is never read after it's copied in, and never written
     its own engine: engine() records no answer, keeps its own copy of the hub's state and saves none of it
     a gate on the page's requests, for as long as it's open: the database is only ever read. Clicks, study time and question timing are answered here and dropped; anything else that would write fails, so what a real answer is still waiting to send is kept and sent later
   It's over as soon as the game is left or the page reloads. Leaving reloads the page, so nothing it counted meanwhile is sent afterwards.

   arcade.js opens it: BoardsPocketDev({ again, leave }) gives { store, engine(e), join(game, root), close() }, and main.js reads url.dev. What changes the save (a place in the story, everything unlocked) is put down for the next start and made before the save is opened: edit(). */
'use strict';
const saves = require('./save.js'), N = require('./rules/night.js'), rules = require('./rules/fight.js'), tonight = require('./rules/tonight.js'), queue = require('./learn/queue.js'), finis = require('./rules/finale.js'), memory = require('./rules/memory.js');
const { REGIONS, ACTS } = require('./data/regions.js'), ROOMS = require('./data/rooms.js'), DECOR = require('./data/decor.js'), { DEF } = require('./data/instruments.js'), STAFF = require('./data/staff.js'), { GERMS } = require('./data/germs.js'), NIGHT = require('./data/night-rooms.js');
const P = 'boards-pocket-dev:', LAST = 'finale', DAY = 864e5, copy = x => JSON.parse(JSON.stringify(x));
const store = { getItem: k => localStorage.getItem(P + k), setItem: (k, v) => localStorage.setItem(P + k, v), removeItem: k => localStorage.removeItem(P + k) };
const read = k => { try { return JSON.parse(store.getItem(k)); } catch (e) { return null; } };

/* ---------- the gate ---------- */
const COUNTS = /^(record_(activity_pings?|analytics|clicks|events|qh|mode_open|presence_ping|search)|qh_vote)$/;
const SENT = /^(question_flags|hub_suggestions)$/;      // a report or a suggestion somebody wrote is meant to go
let shut = false;
function gate() {
  if (shut) return; shut = true; const real = window.fetch, from = Date.now();
  window.fetch = function (to, o) {
    const href = String(to && to.url || to), fn = (/\.supabase\.co\/rest\/v1\/(?:rpc\/)?([a-z0-9_]+)/.exec(href) || [])[1], how = String(o && o.method || to && to.method || 'GET').toUpperCase();
    if (!fn || how === 'GET' || how === 'HEAD' || /\/rpc\/get_/.test(href) || SENT.test(fn)) return real.apply(this, arguments);
    if (!COUNTS.test(fn)) return Promise.reject(new TypeError('Dev mode sends nothing: ' + fn));
    /* study time from before it was opened may still be waiting to go */
    if (fn === 'record_activity_pings') try { const b = JSON.parse(o.body), was = b.p_items.filter(i => Date.now() - i.a * 1000 < from); if (was.length) return real.call(this, to, { ...o, body: JSON.stringify({ ...b, p_items: was }) }); } catch (e) { /* dropped with the rest */ }
    return Promise.resolve(new Response('null', { status: 200, headers: { 'Content-Type': 'application/json' } }));
  };
}

/* ---------- where in the story ---------- */
const ids = REGIONS.map(r => r.id), ENDING = [['home1', 'Film 1, Across the street'], ['mat', 'The talk on the mat'], ['home2', 'Film 2, The mail'], ['seat', 'The talk in the chair'], ['last', 'The last night'], ['home3', 'Film 3, The way home'], ['home4', 'Film 4, Ten past four'], ['home5', 'Film 5, Every window'], ['after', 'After all of it']];
const EVENING = ['home1', 'home2', 'seat', 'last', 'home5'];
const line = s => Object.keys(s.purse)[0] || (s.purse.dev = { n: 1, earned: 0, fights: 0, wins: 0, cases: 0, good: 0 }, 'dev'), purse = s => s.purse[line(s)], least = (s, n) => { const p = purse(s); p.fights = Math.max(p.fights || 0, n); p.wins = Math.max(p.wins || 0, n >> 1); s.best.level = Math.max(s.best.level || 1, 1 + (n >> 1)); };
/* everything before that region is over and told, and nothing after it has begun. k: how many of its own nights are done */
function story(s, region, k) {
  const old = memory.first(Date.now() - 40 * DAY), act = ACTS.findIndex(a => a.includes(region)), before = region === LAST ? ids : ids.filter(r => { const i = ACTS.findIndex(a => a.includes(r)); return i < act || i === act && r !== region && region === 'echo'; });
  for (const r of ids) { const n = before.includes(r) ? 3 : r === region ? k : 0; for (const key of Object.keys(s.best)) if (key === 'story:' + r || key.startsWith(`told:${r}:`)) delete s.best[key]; if (n) s.best['story:' + r] = n; for (let i = 1; i <= n; i++) for (const w of ['before', 'after']) s.best[`told:${r}:${i}:${w}`] = old; }
  for (const key of ['wait1', 'last', ...finis.STEPS, ...Object.keys(finis.LATER), 'home3', ...Object.values(finis.SEASONAL)]) delete s.best[key]; delete s.last.night; least(s, 11);
}
function ending(s, part) {
  story(s, LAST, 0); const all = ['home1', 'mat', 'home2', 'seat', 'last', 'home3', ...Object.keys(finis.LATER)], upto = part === 'after' ? all.length : all.indexOf(part), old = i => memory.first(Date.now() - (90 - i) * DAY); all.slice(0, upto).forEach((k, i) => { s.best[k] = old(i); }); if (upto) s.best.wait1 = Math.max(0, total(s) - 2);
}
const total = s => Object.values(s.purse).reduce((n, p) => n + (p.fights || 0), 0);
function unlock(s) {
  for (const r in ROOMS) for (let l = ROOMS[r].own ? ROOMS[r].own + 1 : 1; l < 4; l++) if (!(`${r}:${l}` in s.bought)) s.bought[`${r}:${l}`] = 0;
  for (const id in STAFF) if (!('s:' + id in s.bought)) s.bought['s:' + id] = 0; for (const set of Object.values(DECOR)) for (const t of set.things || []) if (!(`d:${t[0]}:1` in s.bought)) s.bought[`d:${t[0]}:1`] = 0;
  for (const id in DEF) if (!DEF[id][0].first) s.best['tool:' + id] = 1; for (const id in GERMS) if (GERMS[id].help) { s.best['friend:' + id] = Math.max(5, s.best['friend:' + id] || 0); s.best['with:' + id] = Math.max(10, s.best['with:' + id] || 0); } least(s, 11);
}
/* the night goes back to the path, just before a stop. to: which one, 'next' (past the one he's at) or 'boss' */
function move(n, to) {
  const end = n.path.stops.length - 1, at = to === 'boss' ? end - 1 : to === 'next' ? Math.min(n.at, end - 1) : Math.min(to, end - 1); Object.assign(n, { fight: null, offer: null, after: null, meeting: null, shop: null, side: 0, stage: 'path', at, way: 0, hp: n.max }); return n;
}
const packed = n => tonight.pack({ night: n, q: queue.start(), asked: null, given: N.soFar(n).total, missed: [] });
function fresh(save, region, k, stop) {
  const n = N.create({ seed: Math.floor(Math.random() * 1e9), region, story: region === LAST ? 0 : k, rooms: Object.fromEntries(Object.entries(save.levels).filter(([r]) => NIGHT[r])), staff: save.staff, pool: Object.keys(DEF).filter(id => DEF[id][0].first || save.has('tool:' + id)), mode: save.mode }), end = n.path.stops.length - 1; return move(n, stop === 'boss' ? 'boss' : stop === 'half' ? Math.floor(end / 2) - 1 : -1);
}

/* ---------- what's switched on, and what's put down for the next start ---------- */
const SWITCHES = [['right', 'Every answer is right', 'Pick anything, then lock it in'], ['auto', 'Answer for me', 'Questions and verdicts go by on their own'], ['win', 'Win every fight', 'As soon as it’s your turn'], ['safe', 'Can’t lose', '999 health, filled up all the time'], ['energy', 'Endless energy', 'Play the whole hand, every turn']];
const on = { right: true, speed: 1, ...read('tools') }, keepTools = () => { try { store.setItem('tools', JSON.stringify(on)); } catch (e) { /* until it's closed */ } };
let edits = [], errand = null;      // errand: what the next start does by itself: 'down' (to the night that's saved), 'win' (and wins it), 'evening' (as far as setting off, which is when some of the story is told)
const DAYS = { '': 'Today', '2027-04-20': 'Spring', '2027-07-10': 'Summer', '2027-10-20': 'Fall', '2027-01-15': 'Winter' }, HOURS = { '': 'The real time', 8: 'Morning, 8', 13: 'Afternoon, 1', 18.5: 'Evening, 6:30', 23: 'Night, 11', 3: 'Small hours, 3' };
let when = {};

module.exports = function workshop({ again, leave }) {
  gate(); if (window.shAnalytics) try { window.shAnalytics.flush(); } catch (e) { /* nothing was waiting */ }
  /* the first time, it starts as a copy of the real practice */
  if (!store.getItem(saves.KEY)) mirror(); if (edits.length) { const s = saves.parse(read(saves.KEY)) || saves.fresh(); const todo = edits; edits = []; todo.forEach(f => f(s)); store.setItem(saves.KEY, JSON.stringify(s)); }
  window.DP_WHEN = { ...(when.day && { day: when.day }), ...(when.hour && { hour: +when.hour }) };
  let game = null, root = null, el = null, box = null, timer = 0, busy = 0, place = ids[0], night = '1', stop = 'home', note = '';
  function mirror() { const s = localStorage.getItem(saves.KEY); if (s) store.setItem(saves.KEY, s); else store.removeItem(saves.KEY); }
  const restart = () => { if (box && box.open) box.close(); again(); }, edit = (f, then = null) => { edits.push(f); errand = then; restart(); };

  const engine = e => ({ ...e, state: copy(e.state), save() {}, record() {},
    card(q, o) { const c = e.card(q, o), was = c.__picks; if (was && !(o && o.review)) c.__picks = () => { const p = was.call(c); return on.right && p.length ? [q.answer] : p; }; return c; } });

  /* ---------- in a fight ---------- */
  const fighting = () => game.fight && !game.fight.over && ['play', 'question'].includes(game.phase);
  function defeat() {
    if (!fighting()) return false; const S = game.fight, ev = []; root.querySelector('#dp-panel').hidden = true;
    for (let i = 0; i < 12 && rules.alive(S).length; i++) for (const f of rules.alive(S)) { f.tartar = 0; f.x.swept = 0; rules.wound(S, f, 9999, ev, { true: 1, pierce: 1 }); }
    for (const f of rules.alive(S)) { f.hp = 0; f.down = true; ev.push({ k: 'down', foe: S.foes.indexOf(f) }); }      // one that won't fall by the rules
    S.choose = null; S.hp = Math.max(1, S.hp); S.over = 'win'; ev.push({ k: 'win' }); game.dev.act(ev); return true;
  }
  function health() { const S = game.fight, n = game.night; if (!S || S.over) return; if (on.safe) { S.max = 999; if (S.hp < 999) { S.hp = 999; if (fighting()) game.dev.draw(); } } else if (S.max === 999) { S.max = n.max; S.hp = Math.min(S.hp, n.max); if (fighting()) game.dev.draw(); } }

  /* ---------- by itself ---------- */
  const click = s => { const b = [...root.querySelectorAll(s)].find(b => !b.disabled && b.getClientRects().length); if (b) b.click(); return !!b; };
  function tick() {
    if (!game || !el) return; const p = game.phase, W = game.world, S = game.fight; if (!el.isConnected) return;
    if (W && on.speed > 1) { if (W.pace < on.speed) W.setSpeed(on.speed); for (const a of root.getAnimations ? root.getAnimations({ subtree: true }) : []) if (a.playbackRate !== on.speed) a.playbackRate = on.speed; }
    el.classList.toggle('is-fight', fighting()); if (root.querySelector('dialog[open]')) return; health();
    if (on.energy && p === 'play' && S && !S.over && S.energy < 50) { S.energy = 99; game.dev.draw(); }
    if (busy-- > 0) return; busy = 0; const wait = n => { busy = n; };
    if (errand) {
      if (p === 'opening') { if (click('#dp-continue')) wait(3); return; } if (p === 'talk') { click('#dp-skipTalk'); return wait(3); } if (p === 'home') { if (click('#dp-tonight')) { if (errand === 'evening') errand = null; wait(3); } return; } if (p === 'title') { if (click('#dp-carry')) wait(3); return; }
      if (['path', 'fight', 'play', 'question'].includes(p) && errand === 'down') errand = null; else if (errand === 'win') { if (p === 'path' && click('#dp-panel .dp-go')) return wait(3); if (fighting()) { errand = null; defeat(); return; } if (p === 'end') errand = null; }
    }
    if (on.win && fighting()) { defeat(); return wait(4); }
    if (on.auto && (p === 'question' || p === 'chart')) { if (click('#dp-panel .qc-choices [data-i]')) setTimeout(() => click('#dp-sure') || click('#dp-unsure'), 60); return wait(4); }
    if (on.auto && p === 'verdict' && click('#dp-fight')) wait(3);
  }

  /* ---------- the bench ---------- */
  const opts = (o, at) => Object.entries(o).map(([v, t]) => `<option value="${v}" ${String(v) === String(at) ? 'selected' : ''}>${t}</option>`).join(''), pick = (id, name, o, at) => `<label><span>${name}</span><select id="dv-${id}">${opts(o, at)}</select></label>`, act = (id, name, cls = '') => `<button type="button" data-do="${id}" class="${cls}">${name}</button>`;
  function state() {
    const n = game.night, S = game.fight, s = game.save, W = game.world; return [['Screen', game.phase], ['Money', '$' + s.money.toLocaleString('en-US')], ['Nights', s.fights + ', won ' + s.wins], ['Night', n && game.phase !== 'home' ? `${n.region}${n.story ? ', story ' + n.story : ''}, stop ${n.at + 1} of ${n.path.stops.length}` : 'none'], ['Germs', S ? S.foes.map(f => `${f.name || f.id} ${Math.max(0, f.hp)}/${f.max}`).join(', ') : 'none'], ['Sky', W && W.sky ? `${W.sky.s.name}, ${W.sky.part}` : '']].map(([k, v]) => `<div><dt>${k}</dt><dd>${String(v).replace(/[<&]/g, '')}</dd></div>`).join('');
  }
  function draw() {
    const end = place === 'ending', some = !end && place !== LAST, inNight = game.night && game.save.tonight, places = { ...Object.fromEntries(REGIONS.map(r => [r.id, r.name])), ending: 'The end of the story' };
    box.innerHTML = `<div class="dv-in"><header><b>Dev mode</b><p>A practice of its own. Nothing here counts: no answers, no stats, no XP, and your real practice stays as it was.</p><button type="button" data-do="close" aria-label="Close">×</button></header>
      <div class="dv-cols"><section><h3>Always on</h3>${SWITCHES.map(([k, name, text]) => `<button type="button" role="switch" aria-checked="${!!on[k]}" data-on="${k}"><i></i><span><b>${name}</b><small>${text}</small></span></button>`).join('')}
        <h3>Speed</h3><div class="dv-row" role="group" aria-label="Speed">${[1, 2, 4, 8].map(x => `<button type="button" data-speed="${x}" aria-pressed="${on.speed === x}">${x}×</button>`).join('')}</div></section>
      <section><h3>Right now</h3><div class="dv-row">${act('defeat', 'Defeat them all', 'hot')}${act('next', 'Skip this stop')}${act('boss', 'Go to the boss')}${act('winNight', 'Win the night')}${act('skip', 'Skip the scene')}</div>
        <h3>Money</h3><div class="dv-row">${act('m1000', '+$1,000')}${act('m10000', '+$10,000')}${act('m100000', '+$100,000')}</div>
        <h3>The practice</h3><div class="dv-row">${act('unlock', 'Unlock everything')}${act('patients', 'New patients')}${act('tips', 'Tips again')}${act('fresh', 'Empty practice')}${act('copy', 'Copy my real one')}</div></section>
      <section><h3>Go to</h3><div class="dv-picks">${pick('place', 'Place', places, place)}${end ? pick('night', 'Part', Object.fromEntries(ENDING), night) : pick('night', 'Night', { 1: 'Story, night 1', 2: 'Story, night 2', 3: 'Story, night 3', 0: 'After the story' }, night)}${some ? pick('stop', 'Start at', { home: 'The practice, scene first', first: 'The first stop', half: 'Halfway down', boss: 'Just before the boss' }, stop) : ''}${act('go', 'Go', 'hot')}</div>
        <h3>The sky</h3><div class="dv-picks">${pick('day', 'Season', DAYS, when.day || '')}${pick('hour', 'Time', HOURS, when.hour || '')}${act('sky', 'Set it')}</div>
        <h3>Now</h3><dl>${state()}</dl></section></div>
      <footer><span role="status">${note}</span>${act('leave', 'Leave dev mode')}</footer></div>`; note = '';
    for (const k of ['defeat']) box.querySelector(`[data-do=${k}]`).disabled = !fighting(); for (const k of ['next', 'boss', 'winNight']) box.querySelector(`[data-do=${k}]`).disabled = !inNight;
    box.querySelector('[data-do=skip]').disabled = !['talk', 'opening'].includes(game.phase);
  }
  const tell = t => { note = t; draw(); }, sendNight = (n, then) => { const v = packed(n); edit(s => { s.last.night = { at: Date.now(), v }; }, then); };
  const DO = {
    close: () => box.close(), leave: () => { box.close(); leave(); }, defeat: () => { box.close(); defeat(); },
    next: () => sendNight(move(copy(game.night), 'next'), 'down'), boss: () => sendNight(move(copy(game.night), 'boss'), 'down'), winNight: () => sendNight(move(copy(game.night), 'boss'), 'win'),
    skip: () => { box.close(); if (game.phase === 'talk') click('#dp-skipTalk'); else if (game.intro) game.intro.skip(); },
    unlock: () => edit(unlock), patients: () => edit(s => { delete s.last.day; delete s.last.chair; }), fresh: () => { edit(s => { const b = saves.fresh(); for (const k in s) delete s[k]; Object.assign(s, b); }); }, copy: () => { mirrored = true; edit(() => {}); },
    tips: () => { if (!game.tips) return tell('The guide isn’t here yet. Try again in a moment.'); game.tips.again(); tell('Every tip comes up again.'); },
    go: () => { if (place === 'ending') { const part = night; return edit(s => ending(s, part), EVENING.includes(part) ? 'evening' : null); } const k = +night || 4, at = stop, r = place; if (at === 'home') return edit(s => story(s, r, k - 1)); const v = packed(fresh(game.save, r, k < 4 ? k : 0, at)); edit(s => { story(s, r, k - 1); if (k < 4) s.best[`told:${r}:${k}:before`] = memory.first(Date.now()); s.last.night = { at: Date.now(), v }; }, 'down'); },
    sky: () => { when = { day: box.querySelector('#dv-day').value, hour: box.querySelector('#dv-hour').value }; restart(); },
  };
  let mirrored = false;
  for (const m of [1000, 10000, 100000]) DO['m' + m] = () => { game.save.earn(m); if (game.night && game.save.tonight) { game.night.earned.tips += m; } game.dev.refresh(); tell(`$${m.toLocaleString('en-US')} more.`); };
  function open() { if (!game || !box || box.open) return; draw(); box.showModal(); }
  const keys = ev => { if (ev.key !== '`' || ev.metaKey || ev.ctrlKey || ev.altKey) return; ev.preventDefault(); ev.stopPropagation(); if (box.open) box.close(); else open(); };

  function join(g, r) {
    game = g; root = r.querySelector('.dp-game') || r; if (!document.getElementById('dv-css')) { const s = document.createElement('style'); s.id = 'dv-css'; s.textContent = CSS; document.head.append(s); }
    el = document.createElement('div'); el.id = 'dv-tag'; el.innerHTML = '<button type="button" data-tag="open" aria-label="Dev mode" title="Dev mode (the ` key)">DEV</button><button type="button" data-tag="ko" aria-label="Defeat them all" title="Defeat them all">KO</button>'; root.append(el);
    box = document.createElement('dialog'); box.id = 'dv-box'; box.setAttribute('aria-label', 'Dev mode'); root.append(box);
    el.onclick = e => { const b = e.target.closest('[data-tag]'); if (!b) return; e.stopPropagation(); if (b.dataset.tag === 'ko') defeat(); else open(); };
    box.onclick = e => { const b = e.target.closest('button'); if (e.target === box) return box.close(); if (!b || b.disabled) return; if (b.dataset.on) { on[b.dataset.on] = !on[b.dataset.on]; keepTools(); b.setAttribute('aria-checked', on[b.dataset.on]); } else if (b.dataset.speed) { on.speed = +b.dataset.speed; keepTools(); game.dev.pace(); box.querySelectorAll('[data-speed]').forEach(x => x.setAttribute('aria-pressed', x === b)); if (on.speed === 1) root.getAnimations({ subtree: true }).forEach(a => { a.playbackRate = 1; }); } else if (b.dataset.do) DO[b.dataset.do](); };
    box.onchange = e => { const k = e.target.id; if (k === 'dv-place') { place = e.target.value; night = place === 'ending' ? 'home1' : '1'; draw(); } else if (k === 'dv-night') night = e.target.value; else if (k === 'dv-stop') stop = e.target.value; };
    document.addEventListener('keydown', keys, true); timer = setInterval(tick, 150);
  }
  function close() { clearInterval(timer); document.removeEventListener('keydown', keys, true); game = null; if (mirrored) { mirror(); mirrored = false; } }
  return { store, engine, join, close };
};
const CSS = `
.dp-game #dv-tag{position:absolute;left:0;top:44%;z-index:60;display:grid;gap:4px}
.dp-game #dv-tag button{min-width:46px;height:44px;padding:0 7px;border:0;font:400 20px/1 var(--pix,monospace);letter-spacing:1px;color:#10131f;background:#ffd23f;box-shadow:inset 0 -4px #c9931a,0 0 0 3px #10131f;cursor:pointer}
.dp-game #dv-tag button:hover{filter:brightness(1.15)}.dp-game #dv-tag [data-tag=ko]{display:none;color:#fff;background:#d8324a;box-shadow:inset 0 -4px #8d1730,0 0 0 3px #10131f}.dp-game #dv-tag.is-fight [data-tag=ko]{display:block}
.dp-game #dv-box{position:fixed;inset:0;width:min(1120px,calc(100vw - 20px));max-width:none;height:fit-content;max-height:calc(100dvh - 20px);margin:auto;padding:0;border:0;border-image:none;overflow:auto;overscroll-behavior:contain;color:#dff7e8;background:#0d1620;box-shadow:0 0 0 4px #10131f,0 0 0 8px #ffd23f,0 0 0 12px #10131f;filter:none}
.dp-game #dv-box::backdrop{background:rgba(4,8,18,.66)}
.dp-game #dv-box .dv-in{padding:0 20px 16px;background:repeating-linear-gradient(0deg,transparent 0 31px,rgba(98,232,184,.07) 31px 32px),repeating-linear-gradient(90deg,transparent 0 31px,rgba(98,232,184,.07) 31px 32px)}
.dp-game #dv-box header{display:grid;grid-template-columns:auto 1fr auto;gap:4px 18px;align-items:center;margin:0 -20px 14px;padding:20px 20px 10px;background:repeating-linear-gradient(115deg,#ffd23f 0 16px,#10131f 16px 32px) top/100% 10px no-repeat,#142230}
.dp-game #dv-box header b{font:400 32px/1 var(--pix,monospace);color:#ffd23f}.dp-game #dv-box header p{margin:0;font-size:15px;line-height:1.35;color:#b9d2c9}
.dp-game #dv-box h3{margin:16px 0 8px;font:400 22px/1 var(--pix,monospace);color:#62e8b8}.dp-game #dv-box section>h3:first-child{margin-top:0}
.dp-game #dv-box .dv-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px 26px}
.dp-game #dv-box button{min-width:46px;min-height:46px;padding:6px 12px;border:0;font:700 15px/1.2 var(--read,system-ui);color:#e9fff6;background:#24414c;box-shadow:inset 0 -4px #16292f;cursor:pointer;text-align:left}
.dp-game #dv-box button:hover:not(:disabled){filter:brightness(1.25)}.dp-game #dv-box button:focus-visible,.dp-game #dv-box select:focus-visible{outline:3px solid #fff;outline-offset:2px}.dp-game #dv-box button:disabled{opacity:.4;cursor:default}
.dp-game #dv-box .hot{color:#10131f;background:#ffd23f;box-shadow:inset 0 -4px #c9931a}.dp-game #dv-box [data-do=close]{min-width:46px;font-size:24px;line-height:1;text-align:center}
.dp-game #dv-box .dv-row{display:flex;flex-wrap:wrap;gap:8px}
.dp-game #dv-box [role=switch]{display:flex;gap:12px;align-items:center;width:100%;margin-bottom:6px}.dp-game #dv-box [role=switch] span{display:grid}.dp-game #dv-box small{font-weight:400;font-size:13px;color:#b9d2c9}
.dp-game #dv-box [role=switch] i{flex:none;position:relative;width:38px;height:20px;background:#0a1218}.dp-game #dv-box [role=switch] i::after{content:"";position:absolute;left:3px;top:3px;width:14px;height:14px;background:#6c8791}.dp-game #dv-box [aria-checked=true] i{background:#1f7a5c}.dp-game #dv-box [aria-checked=true] i::after{left:21px;background:#8dffd6}
.dp-game #dv-box [data-speed][aria-pressed=true]{color:#10131f;background:#62e8b8;box-shadow:inset 0 -4px #2f9a77}
.dp-game #dv-box .dv-picks{display:grid;gap:8px}.dp-game #dv-box label{display:grid;grid-template-columns:76px minmax(0,1fr);align-items:center;font-size:15px}.dp-game #dv-box select{min-height:46px;width:100%;padding:0 8px;border:0;font:700 16px/1 var(--read,system-ui);color:#e9fff6;background:#1a2e37;box-shadow:inset 0 0 0 2px #3c6470}
.dp-game #dv-box .dv-picks [data-do]{justify-self:start;min-width:90px;text-align:center}
.dp-game #dv-box dl{margin:0;font-size:14px;line-height:1.5}.dp-game #dv-box dl div{display:grid;grid-template-columns:64px minmax(0,1fr);gap:8px}.dp-game #dv-box dt{color:#62e8b8}.dp-game #dv-box dd{margin:0;overflow-wrap:anywhere}
.dp-game #dv-box footer{display:flex;gap:16px;justify-content:space-between;align-items:center;margin-top:14px;padding-top:12px;border-top:2px solid #24414c}.dp-game #dv-box footer span{color:#ffd23f}
@media(max-aspect-ratio:1/1){.dp-game #dv-tag{top:26%}}@media(max-width:860px){.dp-game #dv-box .dv-cols{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){.dp-game #dv-box .dv-cols{grid-template-columns:minmax(0,1fr)}.dp-game #dv-box header{grid-template-columns:1fr auto}.dp-game #dv-box header p{grid-area:2/1/auto/-1}.dp-game #dv-box .dv-in{padding:0 14px 14px}.dp-game #dv-box header{margin:0 -14px 12px;padding:20px 14px 10px}}
`;
