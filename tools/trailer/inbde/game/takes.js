/* Crown Harbor as the trailer shows it: each take is played for real in the built game on a made-up save, and filmed a frame at a time (stage.js).
     node tools/trailer/inbde/game/takes.js [<take>,<take>] [--every 15]     -> out/inbde/game/<take>/00000.png … and take.json
   It is one player's first day, in order: the game's own opening film, the repairs, the first night, and the day after. Nothing here changes the game's
   words or what it does. --every: save only one frame in so many, to look a take over quickly. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), { open, root } = require('./stage.js'), src = path.join(root, 'src/boards/pocket/'), OUT = path.join(root, 'tools/trailer/out/inbde/game');
for (const f of fs.readdirSync(src + 'regions')) if (/^[a-z]+\.js$/.test(f)) require(src + 'regions/' + f);
const N = require(src + 'rules/night.js'), tonight = require(src + 'rules/tonight.js'), queue = require(src + 'learn/queue.js'), { LESSONS } = require(src + 'data/lessons.js');

/* ---------- made-up saves ---------- */
const seen = Object.fromEntries(Object.keys(LESSONS).map(k => ['seen:' + k, 1])), friends = Object.fromEntries(require(src + 'rules/friends.js').IDS.map(id => ['f:' + id, 5e5 + 1]));
const save = ({ best = {}, night, asked = null, nights = 1, earned = 300, bought = {} } = {}) => ({ v: 2, born: { t: 0 }, purse: { d: { n: 1, earned, fights: nights, wins: nights } }, bought,
  best: { level: 2, open: 36, ...seen, ...friends, asked: 1, ...best }, last: night ? { night: { at: 1, v: tonight.pack({ night, q: queue.start(), asked: asked && { id: asked, comeback: false, why: 'region' }, given: 0, missed: [] }) } } : {}, clinic: { rooms: {} } });
/* the first night of all (data/lessons.js, the first lesson), at its one germ, with so much health left */
function first(hp) {
  const n = N.create({ region: 'gumwood', story: 1, teach: 1, seed: 3 });
  for (let k = 0; k < 12 && !n.fight; k++) N.go(n, N.ways(n)[0]);
  if (n.fight.foes.map(f => f.name || f.id).join() !== 'Gingivalis') throw new Error('not the first germ: ' + JSON.stringify(n.fight.foes)); if (hp) Object.assign(n.fight.foes[0], { hp, tartar: 0 }); return n;
}
/* the instruments drawn next, as they might have been */
const stack = (n, ids) => { const f = n.fight, end = /draw\.pop\(/.test(fs.readFileSync(src + 'rules/fight.js', 'utf8')), got = ids.map(id => { const i = f.draw.findIndex(c => c.id === id); if (i < 0) throw new Error('not in the bag: ' + id + ' / ' + f.draw.map(c => c.id)); return f.draw.splice(i, 1)[0]; }); f.draw = end ? [...f.draw, ...got.reverse()] : [...got, ...f.draw]; return n; };

/* ---------- how it's filmed ---------- */
const PLAY = { size: [960, 540], dpr: 2, whole: '(s,fight)=>fight?2:Math.ceil(s*2-.1)/2', lens: 's=>Math.max(1,Math.round(s*2))/2' };
/* a little further back, where a question and its four choices have to fit: 1056 x 594, at 20 / 11 */
const WIDER = { ...PLAY, size: [1056, 594], dpr: 20 / 11, whole: '(s,fight)=>(fight?4:Math.ceil(s*20/11-.1))*11/20' };
const WINTER = { day: '2027-01-20', hour: 11 }, EVE = { day: '2027-01-20', hour: 20 };
const TIDY = '#dp-skip,#dp-on,#dp-tools{visibility:hidden!important}';      // the film's own buttons, and the gear and speaker
const passed = async s => { await s.until(() => document.querySelector('#dp-continue'), 30); await s.click('#dp-continue'); };
const carry = async s => { await passed(s); await s.until(() => document.querySelector('#dp-carry') || window.game.phase === 'question', 30); if (await s.p.$('#dp-carry')) await s.click('#dp-carry'); };
const home = async s => { await passed(s); await s.phase('home'); await s.until(() => window.BoardsPocketMore && window.game.world.here('people') && window.game.world.here('rooms'), 40); };
const card = async (s, id) => { const i = await s.p.evaluate(id => [...document.querySelectorAll('#dp-hand button')].findIndex(b => b.textContent.includes(id)), id); if (i < 0) throw new Error('not in hand: ' + id + ' / ' + await s.p.evaluate(() => document.querySelector('#dp-hand').innerText.replace(/\n/g, ' '))); s.taps.push([s.frame, ...await s.point(`#dp-hand button:nth-of-type(${i + 1})`)]); await s.p.keyboard.press(String(i + 1)); };
/* the film's beats (data/opening.js), and how long each is given here: 0 passes it over, as a tap does */
const BEATS = [.7, 4.3, 2.9, 2.3, 3.6, 5.6, 2.2, 3.0, 0, 0, 3.3, 4.0, 2.2, 1.9, 2.5, 3.3];

const TAKES = {
  title: { ...PLAY, when: EVE, css: TIDY, async run(s, to) { await s.until(() => document.querySelector('#dp-new'), 30); await s.skip(1500); to(); await s.roll(12); } },
  film: { ...PLAY, when: WINTER, css: TIDY, async run(s, to) {
    await s.until(() => document.querySelector('#dp-new'), 30); await s.skip(1500); to(); await s.roll(1.5); s.mark('new'); await s.click('#dp-new'); await s.roll(12, () => window.game.intro && window.game.intro.film && window.game.intro.beat === 0);
    for (let i = 0; i < BEATS.length; i++) { s.mark('beat' + i); if (BEATS[i]) await s.roll(BEATS[i], `window.game.intro.beat>${i}`); await s.p.evaluate(i => { const g = window.game.intro; for (let k = 0; k < 4 && g.beat <= i; k++) g.key('arrowright'); }, i); } } },
  /* the wreck put right, a repair at a time, the list scrolled down as a player would to reach the last two */
  fix: { ...PLAY, when: WINTER, css: TIDY, async run(s, to) {
    await s.until(() => document.querySelector('#dp-new'), 30); await s.click('#dp-new'); await s.until(() => document.querySelector('#dp-skip'), 30); await s.click('#dp-skip'); await s.until(() => document.querySelector('[data-fix]'), 40);
    await s.skip(2500); to(); await s.roll(2); for (const i of [0, 1, 2, 3, 4]) {
      const go = i < 2 ? null : await s.p.evaluate(i => { const b = document.querySelector(`[data-fix="${i}"]`); let l = b; while (l && !(l.scrollHeight > l.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(l).overflowY))) l = l.parentElement; window.list = l; const o = l.getBoundingClientRect(), r = b.getBoundingClientRect(); return [l.scrollTop, Math.min(l.scrollHeight - l.clientHeight, l.scrollTop + Math.max(0, r.bottom - o.bottom + 8))]; }, i);
      if (go) for (let k = 1; k <= 8; k++) { await s.p.evaluate(y => { window.list.scrollTop = y; }, go[0] + (go[1] - go[0]) * (1 - (1 - k / 8) ** 2)); await s.roll(1 / 30); }
      s.mark('fix' + i); await s.click(`[data-fix="${i}"]`); await s.roll(go ? .95 : 1.15); } s.mark('fixed'); await s.roll(3); } },
  /* the evening: the first night's sheet, the headlamp, down the shaft, and who's in the pocket */
  night: { ...WIDER, when: EVE, css: TIDY, save: () => save({ nights: 0, earned: 85, best: { 'season:winter': 9999 } }), async run(s, to) {
    await home(s); await s.skip(2500); to(); await s.roll(1.4); s.mark('tonight'); await s.click('#dp-tonight'); await s.roll(4.4); s.mark('down'); await s.click('#dp-down'); await s.roll(16, () => window.game.phase === 'question'); s.mark('asked'); await s.roll(.6); } },
  /* one turn of it: the question, how sure, why, and two instruments */
  fight: { ...WIDER, when: EVE, css: TIDY, seed: 5, save: () => save({ nights: 0, earned: 85, night: stack(first(), ['scaler', 'drill', 'dam', 'mirror']), asked: 'b-infect-0110' }), async run(s, to) {
    await carry(s); await s.phase('question'); await s.skip(700); to(); s.mark('question'); await s.roll(6.2);
    const key = await s.p.evaluate(() => window.game.question.answer); s.mark('pick'); await s.click(`#dp-panel [data-i="${key}"]`); await s.roll(1.3); s.mark('sure'); await s.click('#dp-sure'); await s.roll(4.6); s.mark('hand'); await s.click('#dp-fight'); await s.phase('play'); await s.roll(1.5);
    s.mark('scaler'); await card(s, 'Scaler'); await s.roll(2); s.mark('drill'); await card(s, 'Handpiece'); await s.roll(3.2); } },
  /* the last of it, some questions later */
  win: { ...WIDER, when: EVE, css: TIDY, seed: 5, save: () => save({ nights: 0, earned: 85, night: stack(first(8), ['drill', 'scaler', 'dam', 'mirror']), asked: 'b-perio-0189' }), async run(s, to) {
    await carry(s); await s.phase('question'); await s.skip(700); const key = await s.p.evaluate(() => window.game.question.answer); await s.click(`#dp-panel [data-i="${key}"]`); await s.skip(300); await s.click('#dp-sure'); await s.skip(1200); await s.click('#dp-fight'); await s.phase('play'); await s.skip(600); to(); await s.roll(.9);
    s.mark('drill'); await card(s, 'Handpiece'); await s.roll(9, () => !['play', 'act'].includes(window.game.phase)); s.mark('won'); await s.roll(6); } },
  /* what's on his computer when he's caught: another question, and it's right */
  caught: { ...WIDER, when: EVE, css: TIDY, seed: 5, save: () => save({ nights: 0, earned: 85, night: stack(first(), ['scaler', 'drill', 'dam', 'mirror']), asked: 'b-perio-0189' }), async run(s, to) {
    await carry(s); await s.phase('question'); await s.skip(700); to(); await s.roll(2.6); const key = await s.p.evaluate(() => window.game.question.answer); s.mark('pick'); await s.click(`#dp-panel [data-i="${key}"]`); await s.roll(1); s.mark('sure'); await s.click('#dp-sure'); await s.roll(6.5); } },
  /* the morning after, and what Marlo and Timmy make of it */
  after: { ...PLAY, when: { ...WINTER, hour: 9 }, css: TIDY, save: () => save({ nights: 1, best: { 'story:gumwood': 1, 'flowers:gumwood': 3, 'told:gumwood:1:before': 1, 'season:winter': 9999 } }), async run(s, to) { await passed(s); await s.phase('talk', 'home'); await s.skip(1500); to(); await s.roll(4); for (let i = 1; i < 3; i++) { await s.click('#dp-more'); s.mark('after' + i); await s.roll(5); } } },
};

async function shoot(name, every) {
  const t = TAKES[name]; if (!t) throw new Error('no take called ' + name); const dir = path.join(OUT, name); fs.rmSync(dir, { recursive: true, force: true });
  const began = Date.now(), s = await open({ ...t, save: t.save && t.save(), every }); try { await s.go(); await t.run(s, () => s.to(dir)); await s.done(); console.log(name, s.frame, 'frames', Math.round((Date.now() - began) / 1000) + ' s', JSON.stringify(s.marks)); }
  catch (e) { fs.mkdirSync(dir, { recursive: true }); await s.still(path.join(dir, 'stuck.png')).catch(() => {}); throw new Error(`${name}: ${e.message} (${await s.p.evaluate(() => window.game && window.game.phase).catch(() => '?')})`); } finally { await s.close(); }
}
module.exports = { TAKES };
if (require.main === module) (async () => {
  const a = process.argv.slice(2), i = a.indexOf('--every'), every = i < 0 ? 1 : +a.splice(i, 2)[1]; let bad = 0;
  for (const name of a.length ? a.flatMap(x => x.split(',')) : Object.keys(TAKES)) try { await shoot(name, every); } catch (e) { bad = 1; console.error(e.message); }
  process.exitCode = bad;
})();
