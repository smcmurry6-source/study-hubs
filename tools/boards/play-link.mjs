// Crown Harbor's own artifact (docs/boards/game/README.md): the game as it is on the site, and nothing else (Sam, 2027-01-02: "make it just Crown Harbor
// but in the artifact"). No hub is seen: play-only.js opens the game on its start screen, over the hub's engine, which its questions need. What makes playing through it
// quick is the game's own dev mode (src/boards/pocket/dev.js), as on the site.
// Nothing in it can reach the class's data: both database addresses are taken out of every script, and the page answers any outside request itself with
// nothing. Answers and the practice stay in the browser it's opened in, and classmates can't be reached.
// Its sound is beside its files, since the page can't reach the audio site: node tools/pocket/sounds.mjs first.
//   node tools/boards/play-link.mjs <empty dir>
import fs from 'node:fs'; import { createHash } from 'node:crypto'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), out = process.argv[2] && path.resolve(process.argv[2]);
if (!out || out.startsWith(root + path.sep) || (fs.existsSync(out) && fs.readdirSync(out).length)) { console.error('Give an empty folder outside the repo.'); process.exit(1); }

const DB = /[a-z0-9]{20}\.supabase\.co/g, KEY = /sb_publishable_[\w-]+/g; let n = 0;
/* words that are only true inside the hub */
const SAY = { 'game/desk.js': [['Crown Harbor is the INBDE Hub’s game. Every question in it is one of the hub’s own, and every answer counts there too: your reviews, your stats and your streak.', 'Every question is a board-style one for the INBDE, with its explanation, and the ones you miss come back.'], [', and it follows you to your other devices once they’re linked. Something wrong? Leave the game and use Report in the hub.', '.']],
  'game/pocket.js': [['Back to the hub', 'Back to the start']], 'content/arcade.js': [['Back to Crown Harbor', 'Try again']] }, said = new Set();
const put = (to, data) => { const f = path.join(out, to); fs.mkdirSync(path.dirname(f), { recursive: true }); if (/\.(js|css|json|html)$/.test(to)) data = String(data).replace(DB, 'play.invalid').replace(KEY, 'none'); for (const [was, now] of SAY[to] || []) { if (data.split(was).length !== 2) { console.error(`${to}: “${was.slice(0, 40)}…” isn't there once any more: see SAY`); process.exit(1); } data = data.replace(was, () => now); said.add(to); } fs.writeFileSync(f, data); n++; };
const copy = (from, to, keep = () => true) => { for (const e of fs.readdirSync(path.join(root, from), { withFileTypes: true })) { const f = `${from}/${e.name}`, t = `${to}/${e.name}`; if (e.isDirectory()) copy(f, t, keep); else if (keep(f)) put(t, fs.readFileSync(path.join(root, f))); } };

// one version of an artifact holds 512 files at most, so what nothing here opens stays out: the spare pictures (no question shows them yet), the game's list for the audio site, a font and the plain hub's art
for (const d of ['content', 'game']) copy('hubs/boards/' + d, d, f => !/content\/(audio|game)\.json$/.test(f));
const asked = fs.readdirSync(path.join(out, 'content')).filter(f => /\.js(on)?$/.test(f)).map(f => fs.readFileSync(path.join(out, 'content', f), 'utf8')).join('');
copy('hubs/boards/img', 'img', f => asked.includes(path.basename(f)));
// the notes' recordings are on the audio site, which this page can't reach: with none named, Listen reads in the device's voice
{ const f = path.join(out, 'content/notes.json'), notes = JSON.parse(fs.readFileSync(f, 'utf8')); notes.rec = {}; fs.writeFileSync(f, JSON.stringify(notes)); }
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
copy('widget', 'widget', f => !held.has(f.slice(7)) && !/\/(sfx|vid|place|outfits)\/|\/vendor\/supabase-\d|dash|\.md$|LICENSE|\/(cram-sheet|video|guide|recap|podcast|archive|(bowling|case-sets|journeys|mock-exam|rankup|sheet|shop|study-modes|tour|trophies|place)\.|hub-art\/)/.test(f));

const seal = `<script>
/* the sealed copy (tools/boards/play-link.mjs): no database, no outside requests, and only the game on it */
{ const own = u => new URL(u, document.baseURI).origin === new URL(document.baseURI).origin, real = window.fetch.bind(window), none = () => new Response('[]', { headers: { 'content-type': 'application/json' } });
  const CUT = ${JSON.stringify(cut)}, packs = {}, pack = k => packs[k] = packs[k] || real('./sound/' + k).then(r => r.ok ? r.arrayBuffer() : Promise.reject(new Error(k + ': ' + r.status))).catch(e => { delete packs[k]; throw e; });
  const sound = u => { const c = /\\/sound\\//.test(u) && CUT[String(u).split('/').pop()]; return c && pack(c[0]).then(b => new Response(b.slice(c[1], c[2]), { headers: { 'content-type': 'audio/mpeg' } })); };
  window.fetch = (u, o) => own(u && u.url || u) ? sound(u && u.url || u) || real(u, o) : Promise.resolve(none());
  navigator.sendBeacon = () => true; window.WebSocket = class extends EventTarget { constructor() { super(); this.readyState = 3; } send() {} close() {} };
  window.DP_SOUND = new URL('./sound/', document.baseURI).href;
  document.documentElement.classList.add('only'); }
</script>
`;
const hub = fs.readFileSync(path.join(root, 'hubs/boards/index.html'), 'utf8').match(/^window\.SH_HUB = \{[\s\S]*?^\};$/m); if (!hub) { console.error('the hub’s settings are not where they were in its page'); process.exit(1); }
// everything the engine draws is there and unseen, so nothing of it can be tabbed to or tapped; the game is seen, and a question's photo opened large
const css = `html.only,html.only body{margin:0;background:#1f1130}html.only body{visibility:hidden}#panel-arcade,dialog.hx-photo,.hx-figzoom{visibility:visible}
.only-wait{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:16px;padding:20px;background:#0a0720;color:#ffc861;text-align:center;font:700 18px/1.4 Nunito,system-ui,sans-serif}.only-wait button{min-height:48px;padding:8px 22px;border:0;background:#ffc861;color:#2e1a36;font:inherit}
.dp-game[data-phase=opening] #dp-exit,.dpl-back,#panel-arcade :is(.sh-qflag,.sh-qpin,.qc-after){display:none!important}`;
put('only.js', fs.readFileSync(path.join(root, 'tools/boards/play-only.js')));
put('index.html', `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Crown Harbor</title>
<meta name="claude:search" content="Crown Harbor, a cozy pixel-art role-playing game for dental boards. Run a small harbor-town dental practice by day, then take Timmy, a tooth, under the gums at night to clear out grumpy germs: answer a board-style question each turn, play dental instruments, and spend the pay fixing up the practice. It has a story, eight places, music, and seasons that follow the real ones.">
<meta name="theme-color" content="#1f1130">
<link rel="stylesheet" href="./widget/site.bundle.css">
<style>
${css}
</style>
${seal}<script>
${hub[0].replaceAll('../../about/', '#home').replaceAll('../../', './')}
</script>
<script src="only.js" defer></script>
<script src="./widget/hub.bundle.js" defer></script>
</head>
<body>
<noscript><p style="visibility:visible;color:#fff1d6;font:16px/1.5 system-ui;padding:24px">Crown Harbor needs JavaScript. Turn it on and reload.</p></noscript>
</body>
</html>
`);
const left = fs.readdirSync(out, { recursive: true }).filter(f => /\.(js|html|json|css)$/.test(f) && /supabase\.co\b/.test(fs.readFileSync(path.join(out, f), 'utf8').replace(/https:\/\/supabase\.com\S*/g, '')));
if (left.length) { console.error('still names the database: ' + left.join(', ')); process.exit(1); }
if (said.size !== Object.keys(SAY).length) { console.error('a file with words to change is not in the copy (SAY)'); process.exit(1); }
if (n > 512) { console.error(`${n} files: one version of an artifact holds 512 at most. Put more of the sound in one pack (kind, above)`); process.exit(1); }
console.log(`✓ ${n} files in ${out}`);
