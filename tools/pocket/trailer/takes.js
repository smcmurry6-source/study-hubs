/* Every shot, played for real in the built game on a made-up save, and filmed a frame at a time (stage.js).
     node tools/pocket/trailer/takes.js <take>[,<take>] [--every 6]     -> out/takes/<take>/00000.png … and take.json
   --every: save only one frame in so many, to look a take over quickly. A take that's whole already is left alone unless it's asked for by name with --again. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), { open, root } = require('./stage.js'), src = path.join(root, 'src/boards/pocket/');
for (const f of fs.readdirSync(src + 'regions')) if (/^[a-z]+\.js$/.test(f)) require(src + 'regions/' + f);
const N = require(src + 'rules/night.js'), tonight = require(src + 'rules/tonight.js'), queue = require(src + 'learn/queue.js'), { LESSONS } = require(src + 'data/lessons.js'), { REGIONS } = require(src + 'data/regions.js'), GERM = require(src + 'data/germs.js');

/* ---------- made-up saves ---------- */
const told = (r, n) => Object.fromEntries([1, 2, 3].filter(k => k <= n).flatMap(k => ['before', 'after'].map(w => [`told:${r}:${k}:${w}`, 1])));
const seen = Object.fromEntries(Object.keys(LESSONS).map(k => ['seen:' + k, 1])), friends = Object.fromEntries(require(src + 'rules/friends.js').IDS.map(id => ['f:' + id, 5e5 + 1]));
const met = Object.fromEntries(Object.keys(GERM.GERMS).map(id => ['met:' + id, 1]));
const upto = n => ({ 'story:gumwood': n, 'flowers:gumwood': n * 3, ...told('gumwood', n) });
const save = ({ best = {}, night, asked = null, nights = 6, earned = 900, bought = { 'steri:1': 200 }, last = {} } = {}) => ({ v: 2, born: { t: 0 }, purse: { d: { n: 1, earned, fights: nights, wins: Math.max(1, nights - 1) } }, bought,
  best: { level: 6, ...seen, ...friends, asked: 1, ...best }, last: { ...last, ...(night ? { night: { at: 1, v: tonight.pack({ night, q: queue.start(), asked: asked && { id: asked, comeback: false, why: 'region' }, given: 0, missed: [] }) } } : {}) }, clinic: { rooms: {} } });
/* a night played up to the first stop of this kind. take: which of what's won goes in the bag on the way (0), or nothing (null) */
function at(kind, o = {}, { ok = () => true, take = null } = {}) {
  for (let seed = o.seed || 1; seed < 6000; seed++) {
    const n = N.create({ region: 'gumwood', story: 1, ...o, seed });
    for (let k = 0; k < 40 && n.stage !== 'over'; k++) {
      if (n.stage === 'path') { const w = N.ways(n), st = n.path.stops[n.at + 1]; N.go(n, w.find(i => st[i].kind === kind) ?? w[0]); if (n.path.stops[n.at][n.way].kind === kind) { if (ok(n)) return n; break; } }
      else if (n.stage === 'fight') { n.fight.over = 'win'; N.settle(n); } else if (n.stage === 'pick') N.take(n, take); else if (n.stage === 'charm') N.wear(n, take); else if (n.stage === 'camp') N.camp(n, 'rest'); else N.leave(n);
    }
  }
  throw new Error('no such night: ' + kind);
}
const foes = (...ids) => n => n.fight && n.fight.foes.map(f => f.id).join() === ids.join();
/* the order the bag is drawn in: the next ones are these, as they might have been */
const stack = (n, ids) => { const f = n.fight, got = ids.map(id => { const i = f.draw.findIndex(c => c.id === id); if (i < 0) throw new Error('not in the bag: ' + id); return f.draw.splice(i, 1)[0]; }); f.draw = draws === 'end' ? [...f.draw, ...got.reverse()] : [...got, ...f.draw]; return n; };
const draws = /draw\.pop\(/.test(fs.readFileSync(src + 'rules/fight.js', 'utf8')) ? 'end' : 'start';

/* ---------- the pictures ---------- */
const BIG = { size: [1920, 1080], dpr: 1 }, PLAY = { size: [1280, 720], dpr: 1.5, whole: '(s,fight)=>fight?8/3:Math.round(s*1.5)/1.5' };
const WINTER = { day: '2027-01-20', hour: 11 }, BARE = '.dp-game *:not(#dp-view):not(:has(#dp-view)){visibility:hidden!important}';
const passed = async s => { await s.until(() => document.querySelector('#dp-continue'), 20); await s.click('#dp-continue'); };
const carry = async s => { await passed(s); await s.until(() => document.querySelector('#dp-carry') || ['question', 'path', 'camp', 'pick'].includes(window.game.phase), 20); if (await s.p.$('#dp-carry')) await s.click('#dp-carry'); };
/* a film of the game's from one of its beats on. t: where in it, if it's held to a time of ours */
const film = async s => { await s.skip(3600); await s.until(() => window.game.intro && window.game.intro.film, 30); await s.p.evaluate(() => { const f = window.game.intro.film; Object.defineProperty(f, 'low', { set() {}, configurable: true }); }); };
const beat = (s, i, t = 0) => s.p.evaluate(([i, t]) => { const G = window.game; for (let k = 0; k < 40 && G.intro.beat < i; k++) G.intro.key('arrowright'); G.intro.film.at(i, t); }, [i, t]);
/* answered with its real key, the way somebody who knows it would: read, picked, sure */
const key = s => s.p.evaluate(() => window.game.question.answer);
const pick = async s => s.click(`#dp-panel [data-i="${await key(s)}"]`);
const card = async (s, id) => { const i = await s.p.evaluate(id => [...document.querySelectorAll('#dp-hand button')].findIndex(b => b.textContent.includes(id)), id); if (i < 0) throw new Error('not in hand: ' + id + ' / ' + await s.p.evaluate(() => document.querySelector('#dp-hand').innerText.replace(/\n/g, ' '))); await s.p.keyboard.press(String(i + 1)); };

/* all of the page is the picture's: nothing of ours is in front of it */
const ROOMY = (x = 0) => window.game.world.free({ x, y: 0, w: innerWidth, h: innerHeight });
const home = async s => { await passed(s); await s.phase('home'); await s.until(() => window.BoardsPocketMore && window.game.world.here('people') && window.game.world.here('rooms'), 40); };
const ROOMS = Object.keys(require(src + 'data/rooms.js')), rooms = l => Object.fromEntries(Object.entries(l).flatMap(([id, n]) => Array.from({ length: n }, (_, i) => [`${id}:${i + 1}`, 1])));
/* a night in Gumwood stopped just before this kind of stop, and one with these instruments picked up on the way */
const before = (kind, o = {}) => { for (let seed = o.seed || 1; seed < 6000; seed++) { const n = N.create({ region: 'gumwood', story: 1, ...o, seed }); for (let k = 0; k < 40 && n.stage !== 'over'; k++) { if (n.stage === 'path') { const st = n.path.stops[n.at + 1]; if (st[0].kind === kind) return n; N.go(n, N.ways(n)[0]); } else if (n.stage === 'fight') { n.fight.over = 'win'; N.settle(n); } else if (n.stage === 'pick') N.take(n, 0); else if (n.stage === 'charm') N.wear(n, 0); else if (n.stage === 'camp') N.camp(n, 'rest'); else N.leave(n); } } throw new Error('no way to ' + kind); };
const won = (n, ids) => { let u = Math.max(...n.bag.map(c => c.u)); ids.forEach(id => { const c = { u: ++u, id, up: 0 }; n.bag.push(c); if (n.fight) n.fight.draw.push({ ...c }); }); return n; };
const next = s => s.p.evaluate(() => window.game.question && window.game.question.id);
/* another of the bank's questions in the night it's in, asked next */
const turn = async (s, { read = 2.4, think = .7, told = 1.3, cards = [], rest = 1.1 }) => { s.mark('q:' + await next(s)); await s.roll(read); s.mark('pick'); await pick(s); await s.roll(think); s.mark('sure'); await s.click('#dp-sure'); await s.roll(told); await s.click('#dp-fight'); await s.phase('play'); s.mark('hand'); await s.roll(.9);
  for (const c of cards) { if (!await s.p.evaluate(() => window.game.phase === 'play')) break; s.mark('card:' + c); await card(s, c); await s.roll(rest * (c === 'High speed' ? 2.6 : c === 'Handpiece' ? 2 : 1.3), () => window.game.phase !== 'play' && window.game.phase !== 'act'); } };
/* what a classmates' page would be told, all of it made up: nobody's name, and nobody's score */
const TOWN = () => { window.shGame = window.shGame || {}; window.shGame.ask = async fn => ({ get_game_town: { ok: true, named: true, tonight: 6, doors: [] }, get_game_gifts: { ok: true, gifts: [] }, get_game_boss: { ok: true, boss: { month: '2026-12-01', hp: 4800, hits: 3126, mine: 82 } }, get_game_week: { ok: true, week: { week: '2027-01-18', seed: 43, kit: 'student', mood: 'fog', region: 'gumwood', n: 10, people: 24 }, stamps: 2, board: [] } })[fn] || { ok: false }; };
const LATER = { ...upto(3), ...told('enamel', 0), 'depth:gumwood:student': 5, 'season:winter': 9999, 'season:summer': 9999, 'season:spring': 9999, 'season:fall': 9999 };
const place = region => ({ ...BIG, when: { day: '2027-01-20', hour: 20 }, css: BARE, whole: '()=>4', save: () => save({ best: upto(3), night: N.create({ region, story: 1, seed: 3 }) }), async run(s, to) { await carry(s); await s.phase('path'); await s.skip(2500); to(); await s.roll(3); } });
const mood = (id, o = {}) => ({ ...BIG, when: { day: '2027-01-20', hour: 20 }, css: BARE, whole: '()=>5', save: () => save({ best: LATER, night: at('germ', { story: 0, mood: id, seed: 11, ...o }) }), async run(s, to) { await carry(s); await s.phase('question'); await s.skip(2500); await s.p.evaluate(ROOMY); await s.skip(700); to(); await s.roll(2.5); } });
const season = (day, hour) => ({ ...BIG, when: { day, hour }, css: BARE, whole: '()=>3', save: () => save({ best: LATER, nights: 30, earned: 20000, bought: { ...rooms({ steri: 2, xray: 1, pharmacy: 2, hygiene: 1, kids: 1, break: 1 }), 's:rosa': 400 } }), async run(s, to) { await home(s); await s.p.evaluate(ROOMY); await s.p.evaluate(() => { window.game.world.wide(true); window.game.world.rest(); }); await s.skip(5000); to(); await s.roll(3); } });
const ending = (i, secs, o = {}) => ({ ...BIG, when: WINTER, css: BARE, lens: '()=>5', ...o, save: () => save({ nights: 9, best: { ...upto(3), 'told:gumwood:3:after': 0, 'season:winter': 9999, open: 36 }, bought: rooms({ steri: 1, xray: 1, pharmacy: 1 }) }), async run(s, to) { await passed(s); await film(s); await beat(s, i); await s.next(2); await beat(s, i); to(); await s.roll(secs); } });

const CLOSE = { when: { ...WINTER, weather: { snow: 0 } }, lens: '()=>9', shot: '(c,b,t)=>[c[0]+7,c[1]+8,0]' }, MARLO = { near: { x: 640, y: 338, width: 640, height: 360 }, css: '#dp-tools{visibility:hidden!important}.dp-game .dp-foot{display:none!important}.dp-game .dp-talk{min-height:84px!important}' };
const reword = (s, a, b) => s.p.evaluate(([a, b]) => { const l = [...document.querySelectorAll('.dp-game *')].filter(e => e.textContent.includes(a)).at(-1); if (!l) throw new Error('not said: ' + a); l.textContent = b; }, [a, b]);
const raft = (hp, asked, ids) => { const n = won(at('boss', { story: 3 }, { take: 0 }), ids.filter(id => id !== 'mirror')), f = n.fight; f.foes.forEach((x, i) => { x.hp = hp[i]; x.tartar = 0; if (!hp[i]) x.down = true; }); Object.assign(f, { streak: 3, turn: 4, right: 4, asked: 4, hp: 38, target: hp[0] ? 0 : 1 }); stack(n, ids); return save({ best: { ...upto(2), 'told:gumwood:3:before': 1 }, night: n, asked }); };
const TODAY = ['b-pros-0165', 'b-oper-0155', 'b-endo-0159', 'b-ortho-0138', 'b-peds-0148', 'b-oper-0180', 'b-pharm-0101', 'b-pharm-0102', 'b-pharm-0103', 'b-pharm-0104', 'b-pharm-0118', 'b-pharm-0119'], DONE = TODAY.slice(0, 4);
const bank = (o, wait, to1) => ({ ...PLAY, ...o, hash: '#questions/drill', light: true, when: { day: '2027-01-20', hour: 11 }, store: { sh_drill_boards: JSON.stringify({ day: '2027-01-20', items: TODAY.map(id => ({ id, why: 'due', note: 'Due for spaced review' })), res: Object.fromEntries(DONE.map(id => [id, 1])), start: 0 }), 'boards-state-v1': JSON.stringify({ nx: { days: { '2027-01-20': { n: 4, r: 4, xp: 40 } } } }) }, async run(s, to) {
  await s.until(() => /Nance/.test(document.body.innerText), 20); await s.p.evaluate(() => { const b = [...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Got it'); if (b) b.click(); }); await s.skip(1500); if (to1) { await s.p.evaluate(() => { for (const e of document.querySelectorAll('body *')) if (getComputedStyle(e).position === 'fixed' && e.getBoundingClientRect().top > 400) e.style.display = 'none'; const q = [...document.querySelectorAll('.hx-view *')].filter(e => /^Question\s*5/.test(e.textContent.trim())).at(-1); scrollTo(0, q.getBoundingClientRect().top + scrollY - 90); }); await s.skip(300); }
  to(); s.mark('asked'); await s.roll(wait); s.mark('pick'); await s.p.evaluate(() => [...document.querySelectorAll('.hx-view button')].find(b => b.textContent.trim().replace(/^[A-E]\s*/, '') === 'Nance appliance').click()); await s.roll(4); } });
/* the headlamp comes on at 2.05 of its beat. from: where in the beat the film of it begins, and before the beat it waits */
const desk = async (s, from, secs) => { let t = from; await s.roll(secs, null, () => { t += 1 / 30; return s.p.evaluate(t => window.game.intro.film.at(15, Math.max(.02, Math.min(t, 3.55))), t); }); };
const TAKES = {
  letter: { ...BIG, when: WINTER, css: BARE, lens: '()=>6', async run(s, to) { await s.until(() => document.querySelector('#dp-new'), 20); await s.click('#dp-new'); await film(s); await beat(s, 5); await s.next(2); await beat(s, 5); to(); await s.roll(7); } },
  clock: { ...BIG, when: WINTER, css: BARE, lens: '()=>14', shot: '(c,b,t)=>[-121,103,0]', async run(s, to) { await s.until(() => document.querySelector('#dp-new'), 20); await s.click('#dp-new'); await film(s); await beat(s, 12); await s.next(2); await beat(s, 12); to(); await s.roll(3); } },
  raft: ending(3, 4.5), rosa: ending(8, 4.5, CLOSE), ours: ending(9, 3.9, CLOSE),
  /* Marlo, between nights: the candy, and the question nobody's answered */
  candy: { ...PLAY, ...MARLO, when: { day: '2027-01-20', hour: 20 }, save: () => save({ nights: 1, best: { 'season:winter': 9999 } }), async run(s, to) { await home(s); await s.skip(1200); await s.click('#dp-tonight'); await s.skip(2500); await s.click('#dp-down'); await s.phase('talk'); await s.skip(1500); await s.click('#dp-more'); await s.skip(900); to(); await s.roll(.3); s.mark('candy'); await s.click('#dp-more'); await reword(s, 'odd thing', 'Someone’s been leaving striped candy on our doorsteps at night.'); await s.roll(5); } },
  what: { ...PLAY, ...MARLO, when: { day: '2027-01-20', hour: 9 }, save: () => save({ nights: 2, best: { ...upto(1), 'told:gumwood:1:after': 0, 'season:winter': 9999 } }), async run(s, to) { await passed(s); await s.phase('talk', 'home'); await s.skip(1500); await s.click('#dp-more'); await s.skip(900); to(); await s.roll(.3); s.mark('running'); await s.click('#dp-more'); await s.roll(.3); await s.roll(3); } },
  /* down the path to the bottom, and who's there. Two turns of it */
  boss: { ...PLAY, when: { day: '2027-01-20', hour: 20 }, seed: 9, save: () => save({ best: { ...upto(2), 'told:gumwood:3:before': 1, ...met, 'met:redcomplex': 0 }, night: won(before('boss', { story: 3 }), ['ultrasonic', 'highspeed', 'diamond']) }), async run(s, to) {
    await carry(s); await s.phase('path'); await s.skip(1500); to(); s.mark('map'); await s.roll(2); s.mark('go'); await s.click('#dp-goThere'); await s.roll(9, () => window.game.phase === 'question'); await s.roll(1); } },
  /* two more turns of it, near the end: the big one falls, then the other two */
  hit: { ...PLAY, when: { day: '2027-01-20', hour: 20 }, seed: 5, save: () => raft([46, 24, 24], 'b-pros-0165', ['highspeed', 'ultrasonic', 'scaler', 'mirror']), async run(s, to) { await carry(s); await s.phase('question'); to(); await turn(s, { read: 3, cards: ['High speed'] }); await s.roll(1); } },
  sink: { ...PLAY, when: { day: '2027-01-20', hour: 20 }, seed: 5, save: () => raft([0, 24, 24], 'b-endo-0159', ['ultrasonic', 'scaler', 'scaler', 'mirror']), async run(s, to) { await carry(s); await s.phase('question'); to(); await turn(s, { read: 3, cards: ['Ultrasonic'] }); s.mark('sunk'); await s.roll(5, () => window.game.phase === 'end'); s.mark('end'); await s.roll(8); } },
  /* spending it */
  build: { ...PLAY, when: { day: '2027-07-15', hour: 9.5 }, save: () => save({ best: { ...LATER, seen: 1 }, nights: 9, earned: 900, bought: {} }), async run(s, to) { await home(s); await s.skip(2500); to(); await s.roll(.5); s.mark('build'); await s.click('#dp-build'); await s.roll(1.6); s.mark('room'); await s.click('[data-room="steri"]'); await s.roll(1.2); s.mark('buy'); await s.p.evaluate(() => [...document.querySelectorAll('.dk-side button')].find(b => /Build it/.test(b.textContent)).click()); await s.roll(5); } },
  /* weeks of it, one thing to a beat */
  grow: { ...BIG, when: { day: '2027-07-15', hour: 9.5 }, css: BARE, whole: '()=>3', save: () => save({ best: LATER, nights: 9, earned: 900, bought: {} }), async run(s, to) {
    await home(s); await s.p.evaluate(ROOMY); await s.p.evaluate(async () => { const W = window.game.world; await Promise.all([W.people(), W.rooms(), W.decor()]); W.wide(true); W.showRooms({ op: 1, wait: 1 }, { staff: [], waiting: [], friends: [] }); W.wreck({ op: [1, 2, 3, 4], wait: [1, 2, 3, 4] }); W.rest(); }); await s.skip(2500); to(); await s.roll(1);
    const add = [['op', 'wait'], ['steri', 'hygiene'], ['xray'], ['pharmacy', 'break'], ['kids', 'op2'], ['surgery', 'lab'], ['library', 'terrarium'], ['garden']], staff = ['rosa', 'ines', 'theo', 'amara', 'wes']; let l = { op: 1, wait: 1 };
    for (let k = 0; k < add.length + 2; k++) { s.mark('grow' + k); if (k < add.length) for (const id of add[k]) l[id] = 1; else for (const id in l) l[id] = k - add.length + 2; await s.p.evaluate(({ l, k, now }) => { const W = window.game.world, R = window.BoardsPocketParts('world/plan.js').ROOM; W.wreck({}); W.showRooms(l, { staff: now.staff, waiting: [{ id: 'a', n: 'folk0' }, { id: 'b', n: 'folk1' }], friends: k > 4 ? ['gingi', 'trep', 'fuso'] : [] }); for (const id of now.add) W.mended([R[id].x + 56, 14, R[id].z + 56]); }, { l, k, now: { staff: staff.slice(0, k), add: add[k] || [] } }); await s.roll(.577); } s.mark('whole'); await s.roll(3); } },
  /* the same question, in the hub's own bank: the fifth of today's twelve. Then what it says about it, as wide as half of the film, and the count going up */
  bank: bank({}, 1.6),
  card: bank({ size: [640, 720] }, 1, 'card'), count: bank({ near: { x: 768, y: 166, width: 512, height: 288 } }, .8),
  depth: { ...PLAY, near: { x: 800, y: 74, width: 480, height: 270 }, when: { day: '2027-01-20', hour: 20 }, save: () => save({ best: LATER, nights: 15, last: { pack: { at: 1, v: { kit: 'student', helper: 'gingi', depth: 1 } } } }), async run(s, to) { await home(s); await s.skip(1500); await s.click('#dp-tonight'); await s.skip(2500); await s.click('#dp-at-gumwood'); await s.skip(900); await s.click('#dp-slot-depth'); await s.skip(800); to(); await s.roll(.5); for (let k = 0; k < 4; k++) { s.mark('deeper'); await s.click('#dp-deeper').catch(() => {}); await s.roll(.5); } await s.roll(1.2); } },
  lantern: mood('lantern', { seed: 4 }), windy: mood('windy', { seed: 3 }), cleaning: mood('cleaning', { seed: 7 }),
  week: { ...PLAY, when: { day: '2027-01-20', hour: 11 }, save: () => save({ best: LATER, nights: 15 }), async run(s, to) { await home(s); await s.p.evaluate(TOWN); await s.skip(1500); await s.click('#dp-class'); await s.skip(1200); to(); await s.roll(.6); s.mark('round'); await s.click('#dp-round'); await s.roll(3); } },
  enamel: place('enamel'), canals: place('canals'), bridgeworks: place('bridgeworks'),
  snow: season('2027-01-20', 10), fall: season('2026-10-28', 10),
  title: { ...BIG, when: { day: '2027-01-20', hour: 22 }, css: '.dp-game button,.dp-game a,#dp-tools{visibility:hidden!important}', save: () => save({ best: LATER, nights: 9 }), async run(s, to) { await s.until(() => document.querySelector('#dp-continue'), 20); await s.skip(3500); to(); await s.roll(7); } },
  /* the name of it, writing itself over the harbor: the game's own loading screen */
  splash: { ...BIG, early: true, hold: 9000, when: { day: '2027-01-20', hour: 22 }, css: '.dpl-low,.dpl-back{visibility:hidden!important}', async run(s, to) { await s.until(() => document.querySelector('.dpl-name'), 20); to(); await s.roll(7.6); } },
  /* the headlamp, by itself on the desk, and somebody coming to look at it */
  lamp: { ...BIG, when: WINTER, css: BARE, lens: '()=>6', shot: '(c,b,t)=>[Math.min(168,150+t*3),62,0]', async run(s, to) {
    await s.until(() => document.querySelector('#dp-new'), 20); await s.click('#dp-new'); await film(s); await beat(s, 15, .02); await s.next(2); to(); await desk(s, -1.1, 6); } },
  flicker: { ...BIG, when: WINTER, css: BARE, lens: '()=>10', shot: '()=>[258,58,0]', async run(s, to) { await s.until(() => document.querySelector('#dp-new'), 20); await s.click('#dp-new'); await film(s); await beat(s, 15, .02); await s.next(2); to(); await desk(s, -1.4, 5); } },
  ferry: { ...BIG, when: WINTER, css: BARE, lens: '()=>6', shot: '(c,b,t)=>[c[0],c[1]+11,0]', async run(s, to) { await s.until(() => document.querySelector('#dp-new'), 20); await s.click('#dp-new'); await film(s); await beat(s, 7); await s.next(2); await beat(s, 7); to(); await s.roll(9); } },
  door: { ...BIG, when: WINTER, css: BARE, lens: '()=>5', async run(s, to) { await s.until(() => document.querySelector('#dp-new'), 20); await s.click('#dp-new'); await film(s); await beat(s, 10); await s.next(2); await beat(s, 10); to(); await s.roll(9.2); } },
  cat: { ...BIG, when: WINTER, css: BARE, lens: '()=>12', shot: '()=>[40,47,0]', async run(s, to) { await s.until(() => document.querySelector('#dp-new'), 20); await s.click('#dp-new'); await film(s); await beat(s, 14); await s.next(2); await beat(s, 14, .65); to(); await s.roll(3); } },
  /* the wreck, put right a piece at a time. Three seconds to a bar: a repair to a beat */
  fix: { ...BIG, when: WINTER, css: BARE, whole: '()=>5', async run(s, to) {
    await s.until(() => document.querySelector('#dp-new'), 20); await s.click('#dp-new'); await s.until(() => document.querySelector('#dp-skip'), 20); await s.click('#dp-skip'); await s.until(() => document.querySelector('[data-fix]'), 30);
    await s.p.evaluate(ROOMY, 350); await s.skip(2500); to(); await s.roll(2); for (const i of [0, 2, 1, 3, 4]) { s.mark('fix' + i); await s.click(`[data-fix="${i}"]`); await s.p.evaluate(ROOMY, 350); await s.roll(.75); } await s.roll(3); } },
  /* the evening: Marlo in the chair, the lamp on, and down */
  night: { ...PLAY, when: { day: '2027-01-20', hour: 20 }, save: () => save({ best: { ...upto(1), 'told:gumwood:2:before': 1, 'season:winter': 9999 } }), async run(s, to) {
    await passed(s); await s.phase('home'); await s.until(() => window.BoardsPocketMore && window.game.world.here('people'), 30); await s.skip(1500); to(); await s.roll(.5); s.mark('tonight'); await s.click('#dp-tonight'); await s.roll(3.4); if (await s.p.$('#dp-at-gumwood')) { await s.click('#dp-at-gumwood'); await s.roll(1); }
    s.mark('down'); await s.click('#dp-down'); await s.roll(12, () => window.game.phase === 'path' || window.game.phase === 'talk'); s.mark('there'); await s.roll(2.5); } },
  /* the first fight: one whole turn, the germ's answer, and the turn that wins it */
  fight: { ...PLAY, when: { day: '2027-01-20', hour: 20 }, seed: 5, save: () => save({ best: upto(1), night: stack(at('germ', { story: 1 }, { ok: foes('gingi') }), ['scaler', 'drill', 'dam', 'lido', 'mirror']), asked: 'b-peds-0148' }), async run(s, to) {
    await carry(s); await s.phase('question'); to(); s.mark('question'); await s.roll(5.7); s.mark('pick'); await pick(s); await s.roll(2.2); s.mark('sure'); await s.click('#dp-sure'); await s.roll(6); s.mark('hand'); await s.click('#dp-fight'); await s.phase('play'); await s.roll(1.6);
    s.mark('scaler'); await card(s, 'Scaler'); await s.roll(1.7); s.mark('drill'); await card(s, 'Handpiece'); await s.roll(2.6); s.mark('end'); if (await s.p.evaluate(() => window.game.phase === 'play')) await s.click('#dp-end'); await s.roll(4, () => window.game.phase === 'question'); s.mark('again'); await s.roll(2.5);
    s.mark('pick2'); await pick(s); await s.roll(.8); await s.click('#dp-sure'); await s.roll(1.6); s.mark('hand2'); await s.click('#dp-fight'); await s.phase('play'); await s.roll(1.2);
    for (let k = 0; k < 4 && await s.p.evaluate(() => window.game.phase === 'play'); k++) { const i = await s.p.evaluate(() => [...document.querySelectorAll('#dp-hand button:not([disabled])')].map(b => b.textContent).findIndex(t => /Deal/.test(t))); if (i < 0) break; s.mark('hit' + k); await s.p.keyboard.press(String(i + 1)); await s.roll(1.4, () => window.game.phase !== 'play'); }
    s.mark('won'); await s.roll(5, () => window.game.phase === 'pick'); s.mark('offer'); await s.roll(3.5); s.mark('take'); await s.click('#dp-panel [data-take="1"], #dp-panel [data-k="1"], .dp-card:nth-child(2)').catch(e => console.error(e.message)); await s.roll(2.5); } },
};

async function shoot(name, every) {
  const t = TAKES[name]; if (!t) throw new Error('no take called ' + name); const dir = path.join(__dirname, 'out/takes', name); fs.rmSync(dir, { recursive: true, force: true });
  const began = Date.now(), s = await open({ ...t, save: t.save && t.save(), every }); try { if (!t.early) await s.go(); await t.run(s, () => s.to(dir)); await s.done(); console.log(name, s.frame, 'frames', Math.round((Date.now() - began) / 1000) + ' s', JSON.stringify(s.marks)); }
  catch (e) { fs.mkdirSync(dir, { recursive: true }); await s.still(path.join(dir, 'stuck.png')).catch(() => {}); throw new Error(`${name}: ${e.message} (${await s.p.evaluate(() => window.game && window.game.phase).catch(() => '?')})`); } finally { await s.close(); }
}
module.exports = { TAKES };
if (require.main === module) (async () => {
  const a = process.argv.slice(2), i = a.indexOf('--every'), every = i < 0 ? 1 : +a.splice(i, 2)[1], again = a.includes('--again'); let bad = 0;
  for (const name of a.filter(x => !x.startsWith('--')).flatMap(x => x.split(','))) { if (!again && every === 1 && fs.existsSync(path.join(__dirname, 'out/takes', name, 'take.json')) && !fs.existsSync(path.join(__dirname, 'out/takes', name, 'rough'))) { console.log(name, 'is here already'); continue; } try { await shoot(name, every); if (every > 1) fs.writeFileSync(path.join(__dirname, 'out/takes', name, 'rough'), ''); } catch (e) { bad = 1; console.error(e.message); } }
  process.exitCode = bad;
})();
