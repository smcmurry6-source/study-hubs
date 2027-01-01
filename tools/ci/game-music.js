// Deep Pocket's music, listening (docs/boards/game/ART_AND_SOUND.md, "Fresh, and listening to you"): the game's own player in a page of its own, on songs with four-second
// sections made of plain tones, one pitch for each layer, through a scripted night that goes down every row of the table. What the player says it did (its log)
// is held against what is really heard (an analyser on the tones) and against each song's own bars: every change lands on one and holds for four (a loss doesn't wait), and while there is something to
// read nothing comes in or gets louder. Then a day in the practice: which songs come round, and the radio's. Run by game-play.js, or by itself:
//   node tools/ci/game-music.js
'use strict';
const path = require('node:path'), fs = require('node:fs'), assert = require('node:assert/strict'), { bundle } = require('../boards/bundle.cjs');
const root = path.resolve(__dirname, '../..'), LIST = JSON.parse(fs.readFileSync(path.join(root, 'src/boards/pocket/sound/list.json'), 'utf8')), guard = require('./no-leaks.js');

/* the songs as they are, at a pace a test can wait for. The practice's are one section each */
const SECS = 4, list = JSON.parse(JSON.stringify(LIST)); list.rest = .6;
for (const [id, s] of Object.entries(list.songs)) { const k = SECS / LIST.songs.gumwood.seconds; s.seconds = +(s.seconds * k).toFixed(4); if (LIST.day.some(d => LIST.cycles[d].includes(id)) || id.startsWith('radio_')) { s.seconds = 1.2; s.form = ['a']; } }
const LAYERS = ['bed', 'tune', 'fight', 'spark', 'build', 'five', 'winter', 'spring', 'summer', 'fall'], KINDS = ['', 'low', 'last', 'home', 'camp', 'peddler', 'encounter'];
/* a tone's pitch: the layer's, higher for a song that stands in for another. The same in every section, so only what changes is heard to */
const pitch = name => { const [song, layer] = name.split('-'), mode = Math.max(0, KINDS.indexOf(song.split('_')[1])); return 300 + 64 * LAYERS.indexOf(layer.replace(/\d$/, '')) + 700 * [0, 1, 2, 3, 1, 2, 3][mode] + (mode > 3 ? 32 : 0); };
/* it comes in as the one before goes out, in step with it, so a section after another is one steady tone */
function wav(seconds, f, click) {
  const R = 8000, n = Math.round(seconds * R), lap = list.lead * R, b = Buffer.alloc(44 + n * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(R, 24); b.writeUInt32LE(R * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE(f ? Math.round(2600 * Math.sin(2 * Math.PI * f * i / R) * Math.min(1, i / lap, (n - i) / lap)) : 0, 44 + i * 2); if (click) b.writeInt16LE(30000, 44 + Math.round(click * R) * 2); return b;
}
async function page(browser) {
  const ctx = await browser.newContext({ serviceWorkers: 'block' }), asked = []; await guard(ctx); const player = bundle(path.join(root, 'src/boards/pocket/sound/player.js'), 'MakePlayer', { has: new Set() });
  await ctx.route('**/*', route => {
    const u = new URL(route.request().url()); if (u.pathname.startsWith('/sounds/')) { const name = u.pathname.slice(8).split('.')[0]; assert.ok(LIST.files[name], name); asked.push(name); const s = list.songs[name.split('-')[0]];
      return route.fulfill({ contentType: 'audio/wav', body: s ? wav(list.lead + (name.endsWith('-five') ? s.seconds / 4 : s.seconds), Math.round(pitch(name) * s.seconds) / s.seconds) : wav(list.airs[name] ? 3 : Math.max(...Object.values(list.cues[name]).map(c => c.at(-2) + c.at(-1))) + .2, 0, list.click) }); }
    return route.fulfill({ contentType: 'text/html', body: '<!doctype html><button>on</button>' });
  });
  const p = await ctx.newPage(), errors = []; p.on('pageerror', e => errors.push(e.message)); p.setDefaultTimeout(20000); await p.goto('http://127.0.0.1/music'); await p.evaluate(() => { window.DP_SOUND = '/sounds/'; }); await p.addScriptTag({ content: player });
  await p.evaluate(list => {
    const s = window.s = window.MakePlayer({ list: async () => list }); document.querySelector('button').onclick = () => s.start(); window.heard = []; window.grid = []; window.waits = 0; let an = null, d;
    window.at = () => s.state.ac.currentTime; const sleep = window.sleep = ms => new Promise(r => setTimeout(r, ms));
    // what is heard, and where each section began, forty times a second
    setInterval(() => { const { ac, node, now } = s.state; if (!ac) return; if (!an) { an = ac.createAnalyser(); an.fftSize = 4096; an.smoothingTimeConstant = 0; node.connect(an); d = new Float32Array(4096); } an.getFloatTimeDomainData(d); window.heard.push([ac.currentTime, d.slice()]); if (window.heard.length > 6) window.heard.shift(); const t = ac.currentTime; const l = {}; for (const f of window.tones) { const w = 2 * Math.PI * f / ac.sampleRate; let a = 0, b = 0; for (let i = 0; i < 4096; i++) { const h = d[i] * (.5 - .5 * Math.cos(2 * Math.PI * i / 4096)); a += h * Math.cos(w * i); b += h * Math.sin(w * i); } l[f] = Math.hypot(a, b) / 1024; } window.levels.push([t, l]);
      if (now) { const from = t - now.at, g = window.grid.at(-1); if (!g || g.id !== now.id || Math.abs(g.from - from) > .05) window.grid.push({ id: now.id, q: now.q, from }); } }, 25); window.levels = []; window.tones = [];
    /* until something it says it did, after a moment */
    window.did = async (what, from = 0, ms = 9000) => { for (const end = performance.now() + ms; performance.now() < end; await sleep(20)) { const l = s.state.log.filter(e => e.at >= from - .001 && (what === e.what)); if (l.length && l[0].at <= window.at()) return l[0]; } throw new Error(`no ${what}: ${JSON.stringify({ ...s.state, node: 0, ac: 0 })}`); };
  }, list);
  return { ctx, p, errors, asked };
}
/* R: which region's song. The boss is everybody's, and so is the way home from it */
async function night(browser, R = 'gumwood') {
  const { ctx, p, errors, asked } = await page(browser);
  try {
    const tones = [...new Set([R, 'boss'].flatMap(id => Object.keys(LIST.files).filter(n => (n.startsWith(id + '-') || n.startsWith(id + '_')) && LAYERS.includes(n.split('-')[1].replace(/\d$/, ''))).map(pitch)))]; await p.evaluate(t => { window.tones = t; }, tones);
    await p.click('button'); const r = await p.evaluate(async R => {
      const { s, did, at, sleep } = window, out = {}, mark = k => { out[k] = at(); }, read = async f => { const a = at(); s.asking(true); out.reads.push([a]); await sleep(300); f(); await sleep(2600); out.reads.at(-1)[1] = at(); s.asking(false); return at(); }; out.reads = [];
      // down there, and a fight starts
      s.grown(2); s.song(R, 0); for (let i = 0; i < 400 && !s.state.now; i++) await sleep(20); let t = at(); s.heat(1); out.fight = await did('fight', t); await sleep(1200);
      // a question: the tune steps out. Four in a row are asked for while he reads, and wait for him
      t = await read(() => s.streak(4)); out.run = await did('run', t); await sleep(300);
      t = await read(() => s.streak(8)); out.five = await did('five', t); await sleep(2200);
      // hurt; then well again
      t = at(); s.feel(true, false, false); out.low = await did('low', t); t = at(); s.streak(0); s.feel(false, false, false); out.well = await did('fight', t); out.wellAsked = t;
      // the last one is nearly down, which is also asked for in a question
      t = await read(() => s.feel(false, true, false)); out.build = await did('build', t); await sleep(1500); t = at(); s.end(true); out.win = await did('win', t); out.winAsked = t; s.play('cleared', 0, .9); s.heat(0);
      // by the fire, at the snail's, with a stranger, and each of those asks something
      for (let i = 0; i < 500 && !s.state.now; i++) await sleep(20); for (const k of ['camp', 'peddler', 'encounter']) { t = at(); s.place(k); out[k] = await did(k, t); } await read(() => {}); t = at(); s.place('fight'); out.calm = await did('calm', t);
      // the boss: it loses its temper, and then its last quarter, which settles under a question and comes back after it
      t = at(); s.song('boss'); s.heat(1); await did('begin', t); await sleep(900); t = at(); s.heat(2); out.grumpy = await did('grumpy', t); t = at(); s.feel(false, false, true); out.last = await did('last', t); await sleep(1000); t = at(); s.asking(true); out.reads.push([t]); out.settle = await did('grumpy', t); await sleep(1500); out.reads.at(-1)[1] = t = at(); s.asking(false); out.again = await did('last', t);
      // and this time he loses
      t = at(); s.end(false); s.heat(0); out.home = await did('home', t); s.song('night'); await sleep(1500); out.stays = s.state.now && s.state.now.id; out.log = s.state.log; out.grid = window.grid; out.levels = window.levels; out.most = s.state.most; return out;
    }, R);
    const bar = id => list.songs[id].seconds / 8, near = r.log.filter(e => !e.hush && !['begin', 'win', 'color', 'back'].includes(e.what));
    // every change is on a bar of what was playing, by when its sections really began
    const on = (at, id) => { const g = r.grid.filter(g => g.id === id && g.from <= at + .05).at(-1); assert.ok(g, `${id} at ${at}`); const n = (at - g.from) / bar(id); return Math.abs(n - Math.round(n)) * bar(id); }; let was = r.log.find(e => e.what === 'begin').song, held = 0, seen = [];
    for (const e of r.log) {
      if (e.what === 'begin') { was = e.song; held = 0; continue; } if (e.what === 'win' || e.hush || e.what === 'color') continue; assert.ok(on(e.at, was) < .03, `${e.what} is ${on(e.at, was).toFixed(3)} s off a bar of ${was}`); if (e.what === 'back' || e.what === 'five') continue;
      if (!e.settles && e.what !== 'home') assert.ok(!held || e.at - held >= 4 * bar(was) - .03, `${e.what} came ${(e.at - held).toFixed(2)} s after the one before`); held = e.at; was = e.song; seen.push(e.what);
    }
    // nothing lands while he reads but what settles, and nothing that's heard gets louder
    for (const [a, b] of r.reads) {
      for (const e of near) if (e.at > a + .001 && e.at < b - .001) assert.ok(e.settles, `${e.what} while he reads`); const l = r.levels.filter(([t]) => t > a + .15 && t < b - .02), settles = near.some(e => e.settles && e.at > a && e.at < b); assert.ok(l.length > 15, `${l.length} looks`);
      if (!settles) for (const f of tones) { let low = Infinity; for (const [, x] of l) { low = Math.min(low, x[f]); assert.ok(x[f] < low + .006, `${f} Hz came up while he reads, ${low.toFixed(3)} to ${x[f].toFixed(3)}`); } }
    }
    // what each of them sounds like
    const level = (e, song, layer, after = .45) => { const f = pitch(`${song}-${layer}`), later = r.levels.filter(([t]) => t > e.at + after && t < e.at + after + .75), l = later.filter(([t], i) => i < 3 || t < e.at + after + .25); /* a busy runner reads late: wait for three (BUG-235) */ assert.ok(l.length > 2, `${l.length} readings`); return l.reduce((a, [, x]) => a + x[f], 0) / l.length; }, is = (e, song, layer) => assert.ok(level(e, song, layer) > .012, `${e.what}: no ${layer} in ${song} (${level(e, song, layer)})`), isnt = (e, song, layer, after) => assert.ok(level(e, song, layer, after) < .008, `${e.what}: ${layer} in ${song} (${level(e, song, layer, after)})`);
    is(r.fight, R, 'bed'); is(r.fight, R, 'tune'); is(r.fight, R, 'fight'); isnt(r.fight, R, 'spark'); is(r.run, R, 'spark'); is(r.five, R, 'five'); is(r.low, R + '_low', 'bed'); isnt(r.low, R, 'bed'); isnt(r.low, R, 'fight'); is(r.well, R, 'fight'); isnt(r.well, R + '_low', 'bed'); is(r.build, R, 'build'); isnt(r.win, R, 'bed', .3);
    for (const k of ['camp', 'peddler', 'encounter']) { is(r[k], `${R}_${k}`, 'bed'); isnt(r[k], R, 'bed'); } is(r.last, 'boss_last', 'bed'); isnt(r.last, 'boss', 'bed'); is(r.settle, 'boss', 'bed'); isnt(r.settle, 'boss_last', 'bed'); is(r.home, 'gumwood_home', 'bed'); assert.equal(r.stays, 'gumwood_home', 'he is played home before the night’s song');
    assert.ok(r.win.at - r.winAsked < .05, 'the last hit is the downbeat'); assert.ok(r.five.at < r.reads[1][1] + 8 * bar(R), 'soon'); assert.equal(r.log.filter(e => e.what === 'five').length, 1, 'once'); for (const k of ['fight', 'run', 'low', 'build', 'camp', 'peddler', 'encounter', 'calm', 'grumpy', 'last', 'home']) assert.ok(seen.includes(k), k);
    assert.ok(asked.includes(R + '-bed2-a') && !asked.some(n => n.startsWith(R + '-bed') && !n.startsWith(R + '-bed2')), 'as healed as the place is, and only that'); assert.ok(!asked.some(n => /gumwood2|enamel2|canals2|bridgeworks2|papilla2|echo2|redline2|fair2|radio|story|opening|morning/.test(n)), 'nothing that isn’t wanted'); assert.deepEqual(errors, []);
    console.log(`music: ${seen.length} changes in a night (${R}), each on a bar and none over a question (${seen.join(', ')}, and five notes)`);
  } finally { await ctx.close(); }
}
async function day(browser) {
  const { ctx, p, errors, asked } = await page(browser);
  try {
    await p.click('button'); const r = await p.evaluate(async () => {
      const { s, at, sleep, did } = window, begun = n => s.state.log.filter(e => e.what === 'begin').length >= n, wait = async f => { for (let i = 0; i < 2500 && !f(); i++) await sleep(20); if (!f()) throw new Error(JSON.stringify(s.state.log)); }; let sky = { color: 'winter' }; s.air(null, () => sky);
      s.song('morning'); await wait(() => begun(5)); const plain = s.state.log.filter(e => e.what === 'begin'); await wait(() => s.state.now); sky = { color: null }; await sleep(1100); await wait(() => s.state.log.at(-1).what === 'begin' && s.state.now); const colors = s.state.log.filter(e => e.what === 'color');
      // a set is finished: its tune is next, and then it takes its turn
      const n = s.state.log.filter(e => e.what === 'begin').length; s.radio(['radio_harbor'], 'radio_harbor'); await wait(() => begun(n + 5)); const radio = s.state.log.filter(e => e.what === 'begin').slice(n); return { plain, colors, radio };
    });
    const twice = l => l.some((e, i) => i && l[i - 1].song === e.song); assert.ok(!twice(r.plain) && !twice(r.radio), 'never the same one twice running'); assert.deepEqual(new Set(r.plain.slice(0, 3).map(e => e.song)), new Set(LIST.cycles.morning), 'all three before any again'); for (let i = 1; i < r.plain.length; i++) { const gap = r.plain[i].at - r.plain[i - 1].at - 2.4; assert.ok(gap > .5 && gap < 4.5, `a quiet gap of ${gap.toFixed(2)} s`); }
    assert.equal(r.radio[0].song, 'radio_harbor', 'the new one first'); assert.ok(r.radio.slice(1).some(e => e.song === 'radio_harbor') && r.radio.some(e => e.song === 'morning2'), 'then with the others'); assert.equal(r.colors[0].color, 'winter'); assert.ok(asked.includes('morning-winter-a') || asked.includes('morning2-winter-a') || asked.includes('morning3-winter-a')); assert.ok(!asked.some(n => /-(spring|summer|fall)/.test(n)));
    assert.deepEqual(errors, []); console.log('music: three songs and the radio’s take turns at the practice, never the same twice; a scene has its mood');
  } finally { await ctx.close(); }
}
/* a story: warm, then uneasy. And the opening, cut with the picture */
async function scenes(browser) { const { ctx, p, errors, asked } = await page(browser); try { await p.click('button'); const r = await p.evaluate(async () => { const { s, at, sleep, did } = window, wait = async f => { for (let i = 0; i < 1000 && !f(); i++) await sleep(20); };
      s.air(null); s.song('story'); await wait(() => s.state.now); let t = at(); s.mood('uneasy'); const uneasy = await did('uneasy', t); await wait(() => s.state.now && s.state.now.id === 'story_uneasy'); s.song('opening'); await wait(() => s.state.now); await sleep(500); t = at(); s.mood('mail'); const mail = await did('mail', t); const out = { uneasy, mail, cut: mail.at - t }, cut = async m => { t = at(); s.mood(m); const e = await did(m || 'calm', t); await wait(() => s.state.now && s.state.now.id === e.song); await sleep(300); return { song: e.song, after: e.at - t, q: s.state.now.q }; };
      // the end of it: its films' song brings their sounds, the street is always from the top, and the last night has more playing the more of it is clean
      s.mood('quiet'); s.song('homeward'); s.mood('quiet'); await wait(() => s.state.now); out.first = s.state.now.id; out.end = [await cut('again'), await cut('story'), await cut(null)]; await wait(() => s.state.now.q === 'b'); await cut('again'); out.end.push(await cut(null)); await wait(() => s.state.packs.includes('fx-homeward')); out.packs = s.state.packs;
      s.grown(1); s.song('linwood'); s.heat(1); await wait(() => s.state.now); s.grown(3); await wait(() => s.state.now && !'ab'.includes(s.state.now.q)); return out;
    }); assert.deepEqual(errors, []); assert.equal(r.mail.song, 'opening_mail'); assert.ok(r.cut < 1.2, `the picture was cut ${r.cut.toFixed(2)} s before`); assert.equal(r.uneasy.song, 'story_uneasy');
    assert.equal(r.first, 'homeward_quiet'); assert.deepEqual(r.end.map(e => e.song), ['homeward_again', 'story', 'homeward', 'homeward']); assert.equal(r.end[3].q, 'a', 'from the top'); for (const e of r.end) assert.ok(e.after < 1.2, `${e.song} came ${e.after.toFixed(2)} s after its picture`); assert.ok(r.packs.includes('fx-homeward'));
    assert.ok(asked.includes('linwood-bed1-a') && asked.some(n => n.startsWith('linwood-bed3-')) && asked.includes('linwood-fight-a') && !asked.some(n => /^linwood-bed[02]/.test(n)), `${asked.filter(n => /^linwood/.test(n))}`); } finally { await ctx.close(); } }
module.exports = async browser => { await Promise.all([night(browser), night(browser, 'enamel'), night(browser, 'canals'), night(browser, 'bridgeworks'), night(browser, 'papilla'), night(browser, 'echo'), night(browser, 'redline'), night(browser, 'fair'), day(browser), scenes(browser)]); };
if (require.main === module) (async () => {
  const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright'), browser = await guard.launch(chromium, { executablePath: process.env.CHROMIUM_PATH, args: ['--autoplay-policy=no-user-gesture-required'] });
  try { await module.exports(browser); } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
