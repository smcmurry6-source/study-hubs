// Sam's private play link (docs/boards/game/README.md): a sealed copy of the boards hub that opens on Crown Harbor, for publishing as
// that artifact's files. Nothing in it can reach the class's data: both database addresses are taken out of every script,
// and the page answers any outside request itself with nothing. Answers and the practice stay in the browser it's opened in.
// It has one thing the site doesn't: a button at the practice (play-switch.js), for any season, hour and weather, and to jump to the end of the story on a copy of the practice.
// And every question the game asks is answered right there, whatever was tapped, however fast (RIGHT, below; Sam, 2026-12-29: "every question i answer is
// correct no matter what", to playtest without studying). The Question Bank around the game still marks what was picked.
// Its sound is beside its files, since the page can't reach the audio site: tools/pocket/music/render.py makes it first.
//   node tools/boards/play-link.mjs <empty dir>
import fs from 'node:fs'; import { createHash } from 'node:crypto'; import { createRequire } from 'node:module'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), out = process.argv[2] && path.resolve(process.argv[2]);
if (!out || out.startsWith(root + path.sep) || (fs.existsSync(out) && fs.readdirSync(out).length)) { console.error('Give an empty folder outside the repo.'); process.exit(1); }

const DB = /[a-z0-9]{20}\.supabase\.co/g, KEY = /sb_publishable_[\w-]+/g; let n = 0;
/* any pick is the right one, so the card, the pay and the story all agree; and no answer is too quick to charge an instrument */
/* "Defeat this germ" (play-switch.js has its button): the one pointed at goes down by the game's own rules, so its fall, the pay and the story all follow. One that gets up again is put down again; on the last night a click is a layer */
const ZAP = `window.DP_ZAP = { can: () => !closed && !weekly && !!S && !S.over && (phase === 'question' && !!cur || phase === 'play' && !S.choose), last: () => R === LAST, go() {
  if (!this.can()) return; const was = phase, at = S.foes[scene.show.at], f = at && !at.down ? at : S.foes.find(o => !o.down), ev = []; if (!f) return; f.x.swept = 0;
  for (let k = 0; k < 6 && !f.down && !f.x.swept; k++) rules.wound(S, f, 1e5, ev, { true: 1, pierce: 1 });
  rules.check(S, ev); const over = !!S.over; setPhase('act'); scene.turn(false); $('panel').hidden = $('play').hidden = true; sound.asking(false); page.quiet(); settle(); page.layout();
  scene.act(ev).then(() => { if (closed) return; if (over) fought(); else if (was === 'question') showQuestion(); else { $('play').hidden = false; setPhase('play'); scene.turn(true); hand.draw(S); } });
} };
`;
const RIGHT = { 'widget/hub.bundle.js': [['el.__picks = function(){ return picked.slice(); }', "el.__picks = function(){ return picked.length && o.ctx === 'game' && q.type === 'mcq' ? [q.answer] : picked.slice(); }"]],
  'game/pocket.js': [[/return ms ?< ?Math\.max\(2000, ?words ?\* ?1000 ?\/ ?15\);/, 'return false;'], [/const F ?= ?\{ ?create, ?answer/, 'const F = { check, create, answer'], [/return ?\{ ?close, ?get phase\(\)/, ZAP + 'return { close, get phase()']] }, righted = new Set();
const put = (to, data) => { const f = path.join(out, to); fs.mkdirSync(path.dirname(f), { recursive: true }); if (/\.(js|css|json|html)$/.test(to)) data = String(data).replace(DB, 'play.invalid').replace(KEY, 'none'); for (const [was, now] of RIGHT[to] || []) { if (data.split(was).length !== 2) { console.error(`${to}: the line that marks an answer has changed, or the end of the game’s script has: see RIGHT`); process.exit(1); } data = data.replace(was, () => now); righted.add(to); } fs.writeFileSync(f, data); n++; };
const copy = (from, to, keep = () => true) => { for (const e of fs.readdirSync(path.join(root, from), { withFileTypes: true })) { const f = `${from}/${e.name}`, t = `${to}/${e.name}`; if (e.isDirectory()) copy(f, t, keep); else if (keep(f)) put(t, fs.readFileSync(path.join(root, f))); } };

// one version of an artifact holds 512 files at most, so what nothing here opens stays out: the spare pictures (no question shows them yet), the game's list for the audio site, a font and the plain hub's art
for (const d of ['content', 'game']) copy('hubs/boards/' + d, d, f => !/content\/(audio|game)\.json$/.test(f));
const asked = fs.readdirSync(path.join(out, 'content')).filter(f => /\.js(on)?$/.test(f)).map(f => fs.readFileSync(path.join(out, 'content', f), 'utf8')).join('');
copy('hubs/boards/img', 'img', f => asked.includes(path.basename(f)));
// the notes' recordings are on the audio site, which this page can't reach: with none named, Listen reads in the device's voice
{ const f = path.join(out, 'content/notes.json'), notes = JSON.parse(fs.readFileSync(f, 'utf8')); notes.rec = {}; fs.writeFileSync(f, JSON.stringify(notes)); }
for (const f of ['boards.css', 'pages.js', 'card.js', 'card.json']) put(f, fs.readFileSync(path.join(root, 'hubs/boards', f)));
copy('assets/fonts', 'assets/fonts', f => !/fraunces/.test(f));
const { files } = JSON.parse(fs.readFileSync(path.join(root, 'src/boards/pocket/sound/list.json'), 'utf8')), packs = {}, song = n => n.replace(/-.*/, ''), heavy = {}; for (const k in files) heavy[song(k)] = (heavy[song(k)] || 0) + files[k][1];
/* a small song is one file, a big one a file for its bed (each of them) and one for the rest */
const kind = n => /^(fx|air)/.test(n) ? n : heavy[song(n)] < 1e6 ? song(n) : `${song(n)}-${(n.match(/-(bed\d?)/) || [0, 'rest'])[1]}`;
for (const [name, [hash]] of Object.entries(files)) {
  const f = path.join(root, 'tools/pocket/music/out', name + '.mp3'), b = fs.existsSync(f) && fs.readFileSync(f); if (!b || createHash('sha1').update(b).digest('hex').slice(0, 10) !== hash) { console.error(`${name}.mp3 isn't rendered, or is another take: python3 tools/pocket/music/render.py`); process.exit(1); }
  (packs[kind(name)] ||= []).push([`${name}.${hash}.mp3`, b]);
}
// they go up in packs: an artifact takes 256 files at a time, and there are more of these than that. The page cuts them out again
const cut = {}; for (const [k, l] of Object.entries(packs)) { const all = Buffer.concat(l.map(x => x[1])), to = `${k}.${createHash('sha1').update(all).digest('hex').slice(0, 10)}.mp3`; let at = 0; for (const [name, b] of l) { cut[name] = [to, at, at += b.length]; } put('sound/' + to, all); }
// what the page's bundles already hold, and what only other pages use, stays out
const held = new Set((fs.readFileSync(path.join(root, 'tools/bundle/bundles.json'), 'utf8').match(/"[\w./-]+\.(js|css)"/g) || []).map(f => f.slice(1, -1).replace(/^widget\//, '')).filter(f => !/\.bundle\./.test(f)));
copy('widget', 'widget', f => !held.has(f.slice(7)) && !/\/(sfx|vid|place|outfits)\/|\/vendor\/supabase-\d|dash|\.md$|LICENSE|\/(cram-sheet|video|guide|recap|podcast|archive|hub-art\/(generic|review|class|eveboss|board\b))/.test(f));

const seal = `<script>
/* the sealed copy (tools/boards/play-link.mjs): no database, no outside requests, and it opens on the game */
{ const own = u => new URL(u, document.baseURI).origin === new URL(document.baseURI).origin, real = window.fetch.bind(window), none = () => new Response('[]', { headers: { 'content-type': 'application/json' } });
  const CUT = ${JSON.stringify(cut)}, packs = {}, pack = k => packs[k] = packs[k] || real('./sound/' + k).then(r => r.ok ? r.arrayBuffer() : Promise.reject(new Error(k + ': ' + r.status))).catch(e => { delete packs[k]; throw e; });
  const sound = u => { const c = /\\/sound\\//.test(u) && CUT[String(u).split('/').pop()]; return c && pack(c[0]).then(b => new Response(b.slice(c[1], c[2]), { headers: { 'content-type': 'audio/mpeg' } })); };
  window.fetch = (u, o) => own(u && u.url || u) ? sound(u && u.url || u) || real(u, o) : Promise.resolve(none());
  navigator.sendBeacon = () => true; window.WebSocket = class extends EventTarget { constructor() { super(); this.readyState = 3; } send() {} close() {} };
  window.DP_SOUND = new URL('./sound/', document.baseURI).href;
  if (!location.hash) location.hash = '#harbor/play'; }
</script>
`;
const page = fs.readFileSync(path.join(root, 'hubs/boards/index.html'), 'utf8').replace(/<link rel="(icon|apple-touch-icon|manifest)".*\n/g, '').replace(/<meta (property="og|name="twitter).*\n/g, '').replaceAll('../../about/', '#home').replaceAll('../../', './')
  .replace('<title>INBDE Hub</title>', '<title>Crown Harbor</title>\n<meta name="claude:search" content="Crown Harbor, a cozy pixel-art game inside a study hub for dental boards. Answer a board-style question each turn, play dental instruments to clear a grumpy green germ out of a gum pocket, and spend the pay on rooms for a small dental practice that follows the real seasons. Notes and a question bank sit around it.">').replace('<script>', seal + '<script>');
put('index.html', page.replace(seal, seal + '<script src="./switch.js"></script>\n')); 
// the eight pictures past Depth 6: a night at Depth 7 for each, with a quiet stop next
const need = createRequire(import.meta.url), deep = need('../pocket/deep.js'), { pack } = need('../../src/boards/pocket/rules/tonight.js'), N = need('../../src/boards/pocket/rules/night.js'), queue = need('../../src/boards/pocket/learn/queue.js'), { REGIONS } = need('../../src/boards/pocket/data/regions.js');
const nights = Object.fromEntries(REGIONS.map(({ id }) => { const { night } = deep(id); return [id, pack({ night, q: queue.start(), asked: null, given: N.soFar(night).total, missed: [] })]; })), sw = fs.readFileSync(path.join(root, 'tools/boards/play-switch.js'), 'utf8');
if (!sw.includes('var DEEP = {};')) { console.error('the switch has no place for the nights past Depth 6'); process.exit(1); } put('switch.js', sw.replace('var DEEP = {};', () => `var DEEP = ${JSON.stringify(nights)};`));
if (!fs.readFileSync(path.join(out, 'index.html'), 'utf8').includes('./switch.js')) { console.error('the season switch found no place in the page'); process.exit(1); }
const left = fs.readdirSync(out, { recursive: true }).filter(f => /\.(js|html|json|css)$/.test(f) && /supabase\.co\b/.test(fs.readFileSync(path.join(out, f), 'utf8').replace(/https:\/\/supabase\.com\S*/g, '')));
if (left.length) { console.error('still names the database: ' + left.join(', ')); process.exit(1); }
if (righted.size !== Object.keys(RIGHT).length) { console.error('a file that marks answers is not in the copy (RIGHT)'); process.exit(1); }
if (n > 512) { console.error(`${n} files: one version of an artifact holds 512 at most. Put more of the sound in one pack (kind, above)`); process.exit(1); }
console.log(`✓ ${n} files in ${out}`);
