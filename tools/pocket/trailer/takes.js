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

const TAKES = {
  /* the name of it, writing itself over the harbor: the game's own loading screen */
  splash: { ...BIG, early: true, when: { day: '2027-01-20', hour: 22 }, css: null, async run(s, to) { await s.until(() => document.querySelector('.dp-game'), 20); to(); await s.roll(7); } },
  /* the headlamp, by itself on the desk, and somebody coming to look at it */
  lamp: { ...BIG, when: WINTER, css: BARE, lens: '()=>6', shot: '(c,b,t)=>[Math.min(168,150+t*3),62,0]', async run(s, to) {
    await s.until(() => document.querySelector('#dp-new'), 20); await s.click('#dp-new'); await film(s); await beat(s, 15, -1.2); await s.next(2); to(); let t = -1.2; await s.roll(6.4, null, () => { t += 1 / 30; return s.p.evaluate(t => window.game.intro.film.at(15, Math.min(t, 3.6)), t); }); } },
  ferry: { ...BIG, when: WINTER, css: BARE, lens: '()=>5', async run(s, to) { await s.until(() => document.querySelector('#dp-new'), 20); await s.click('#dp-new'); await film(s); await beat(s, 7); await s.next(2); await beat(s, 7); to(); await s.roll(9); } },
  door: { ...BIG, when: WINTER, css: BARE, lens: '()=>5', async run(s, to) { await s.until(() => document.querySelector('#dp-new'), 20); await s.click('#dp-new'); await film(s); await beat(s, 10); await s.next(2); await beat(s, 10); to(); await s.roll(9.2); } },
  cat: { ...BIG, when: WINTER, css: BARE, lens: '()=>6', shot: '()=>[32,52,0]', async run(s, to) { await s.until(() => document.querySelector('#dp-new'), 20); await s.click('#dp-new'); await film(s); await beat(s, 13); await s.next(2); await beat(s, 13, .4); to(); await s.roll(3.4); } },
  /* the wreck, put right a piece at a time. Three seconds to a bar: a repair to a beat */
  fix: { ...BIG, when: WINTER, css: BARE, whole: '()=>4', async run(s, to) {
    await s.until(() => document.querySelector('#dp-new'), 20); await s.click('#dp-new'); await s.until(() => document.querySelector('#dp-skip'), 20); await s.click('#dp-skip'); await s.until(() => document.querySelector('[data-fix]'), 30);
    await s.p.evaluate(() => window.game.world.free({ x: 0, y: 0, w: innerWidth, h: innerHeight })); await s.skip(2500); to(); await s.roll(2); for (const i of [0, 2, 1, 3, 4]) { s.mark('fix' + i); await s.click(`[data-fix="${i}"]`); await s.p.evaluate(() => window.game.world.free({ x: 0, y: 0, w: innerWidth, h: innerHeight })); await s.roll(.75); } await s.roll(3); } },
  /* the evening: Marlo in the chair, the lamp on, and down */
  night: { ...PLAY, when: { day: '2027-01-20', hour: 20 }, save: () => save({ best: { ...upto(1), 'season:winter': 9999 } }), async run(s, to) {
    await passed(s); await s.phase('home'); await s.until(() => window.BoardsPocketMore && window.game.world.here('people'), 30); await s.skip(1500); to(); await s.roll(.5); s.mark('tonight'); await s.click('#dp-tonight'); await s.roll(3.4); if (await s.p.$('#dp-at-gumwood')) { await s.click('#dp-at-gumwood'); await s.roll(1); }
    s.mark('down'); await s.click('#dp-down'); await s.roll(12, () => window.game.phase === 'path' || window.game.phase === 'talk'); s.mark('there'); await s.roll(2.5); } },
  /* the first fight: one whole turn, the germ's answer, and the turn that wins it */
  fight: { ...PLAY, when: { day: '2027-01-20', hour: 20 }, seed: 5, save: () => save({ best: upto(1), night: stack(at('germ', { story: 1 }, { ok: foes('gingi') }), ['scaler', 'drill', 'dam', 'lido', 'mirror']), asked: 'b-peds-0148' }), async run(s, to) {
    await carry(s); await s.phase('question'); to(); s.mark('question'); await s.roll(6); s.mark('pick'); await pick(s); await s.roll(1.2); s.mark('sure'); await s.click('#dp-sure'); await s.roll(4); s.mark('hand'); await s.click('#dp-fight'); await s.phase('play'); await s.roll(1.6);
    s.mark('scaler'); await card(s, 'Scaler'); await s.roll(1.7); s.mark('drill'); await card(s, 'Handpiece'); await s.roll(2.6); s.mark('end'); if (await s.p.evaluate(() => window.game.phase === 'play')) await s.click('#dp-end'); await s.roll(4, () => window.game.phase === 'question'); s.mark('again'); await s.roll(2.5);
    s.mark('pick2'); await pick(s); await s.roll(.8); await s.click('#dp-sure'); await s.roll(1.6); s.mark('hand2'); await s.click('#dp-fight'); await s.phase('play'); await s.roll(1.2);
    for (let k = 0; k < 4 && await s.p.evaluate(() => window.game.phase === 'play'); k++) { const i = await s.p.evaluate(() => [...document.querySelectorAll('#dp-hand button:not([disabled])')].map(b => b.textContent).findIndex(t => /Deal/.test(t))); if (i < 0) break; s.mark('hit' + k); await s.p.keyboard.press(String(i + 1)); await s.roll(1.4, () => window.game.phase !== 'play'); }
    s.mark('won'); await s.roll(5, () => window.game.phase === 'pick'); s.mark('offer'); await s.roll(3.5); s.mark('take'); await s.click('#dp-panel [data-take="1"], #dp-panel [data-k="1"], .dp-card:nth-child(2)').catch(e => console.error(e.message)); await s.roll(2.5); } },
};

async function shoot(name, every) {
  const t = TAKES[name]; if (!t) throw new Error('no take called ' + name); const dir = path.join(__dirname, 'out/takes', name); fs.rmSync(dir, { recursive: true, force: true });
  const began = Date.now(), s = await open({ ...t, save: t.save && t.save(), every }); try { if (!t.early) await s.go(); await t.run(s, () => s.to(dir)); await s.done(); console.log(name, s.frame, 'frames', Math.round((Date.now() - began) / 1000) + ' s', JSON.stringify(s.marks)); }
  catch (e) { if (s.dir) await s.still(path.join(s.dir, 'stuck.png')).catch(() => {}); throw new Error(`${name}: ${e.message} (${await s.p.evaluate(() => window.game && window.game.phase).catch(() => '?')})`); } finally { await s.close(); }
}
module.exports = { TAKES };
if (require.main === module) (async () => {
  const a = process.argv.slice(2), i = a.indexOf('--every'), every = i < 0 ? 1 : +a.splice(i, 2)[1], again = a.includes('--again'); let bad = 0;
  for (const name of a.filter(x => !x.startsWith('--')).flatMap(x => x.split(','))) { if (!again && every === 1 && fs.existsSync(path.join(__dirname, 'out/takes', name, 'take.json')) && !fs.existsSync(path.join(__dirname, 'out/takes', name, 'rough'))) { console.log(name, 'is here already'); continue; } try { await shoot(name, every); if (every > 1) fs.writeFileSync(path.join(__dirname, 'out/takes', name, 'rough'), ''); } catch (e) { bad = 1; console.error(e.message); } }
  process.exitCode = bad;
})();
