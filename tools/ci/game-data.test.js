// Every entry in Deep Pocket's data is whole: its words, its picture, and everything it points at. An instrument, charm or stop
// without a picture stops the game when it's drawn, so a new one fails here first.
//   node --test tools/ci/game-data.test.js
'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const root = path.join(__dirname, '../..'), data = f => require(path.join(root, 'src/boards/pocket/data', f)), { eq, ok } = { eq: assert.deepEqual, ok: assert.ok }, keys = Object.keys;
const { INSTRUMENTS, DEF, FAMILIES, BAG, say } = data('instruments.js'), CHARMS = data('charms.js'), KITS = data('kits.js'), MOODS = data('moods.js'), TRADES = data('encounters.js'), ROOMS = data('rooms.js'), NIGHT_ROOMS = data('night-rooms.js'), DAY_ROOMS = data('day-rooms.js').DAY, WORDS = data('words.js');
/* every region has a script of its own (src/boards/pocket/regions/), which puts its people, its place, its looks and (but for Gumwood's, which are the first ones) its pictures with the rest */
/* the finale's two are loaded like one of them, and aren't regions (docs/boards/game/FINALE.md) */
const BUILT = fs.readdirSync(path.join(root, 'src/boards/pocket/regions')).filter(f => /^[a-z]+\.js$/.test(f) && !['finale.js', 'every.js'].includes(f)).map(f => require(path.join(root, 'src/boards/pocket/regions', f)).id);
const ALL = BUILT; require(path.join(root, 'src/boards/pocket/regions/finale.js')); require(path.join(root, 'src/boards/pocket/regions/every.js'));
const { GERMS, PARTS, FIRST } = data('germs.js'), { REGIONS } = data('regions.js'), { LESSONS, FOUND } = data('lessons.js'), PICTURES = data('pictures.js'), { SCENES } = data('scenes.js'), { STORY, FACES } = data('story.js'), { SHELVES } = data('milestones.js'), LOOKS = require(path.join(root, 'src/boards/pocket/world/looks.js')).LOOKS, DRAWN = Object.assign({}, ...Object.values(require(path.join(root, 'src/boards/pocket/world/atlas.js')).sheets).map(x => x.s)), pictured = new Set(PICTURES.names);
/* a new region's songs and sounds come a session after its pictures (DP-11b, DP-12b): until they do, it plays the ones of the region in its `tune` */
const SUNG = ALL.filter(r => { const { tune } = data('patients.js')[r]; ok(!tune || ALL.includes(tune), r); return !tune; });
/* a sentence a player reads: it starts with a capital, a number or a quotation, ends properly, and has nothing left to fill in */
const line = (t, where, most = 130) => { ok(typeof t === 'string' && /^[A-Z0-9“]/.test(t) && /[.?!”]$/.test(t), `${where}: ${t}`); ok(t.length <= most, `${where} is ${t.length} letters long`); ok(!/[{}<>]|undefined|NaN|\bnull\b/.test(t), `${where}: ${t}`); ok(!/'|"/.test(t), `${where} has a straight quotation mark`); };
const name = (t, where) => ok(typeof t === 'string' && t.length > 2 && t.length < 24, `${where}: ${t}`);
/* the size a WebP says it is */
function webp(file) { const b = fs.readFileSync(path.join(root, file)); eq([b.toString('latin1', 0, 4), b.toString('latin1', 8, 12)], ['RIFF', 'WEBP']); const k = b.toString('latin1', 12, 16);
  if (k === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)]; if (k === 'VP8L') { const v = b.readUInt32LE(21); return [1 + (v & 0x3fff), 1 + (v >> 14 & 0x3fff)]; } return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]; }

test('every instrument, charm, trade and stop has its picture, and the sheet of them is whole', () => {
  eq(new Set(PICTURES.names).size, PICTURES.names.length); const want = [...keys(DEF), ...keys(CHARMS), ...Object.values(TRADES).map(t => t.pic), 'germ', 'tough', 'camp', 'peddler', 'encounter', 'boss']; eq(want.filter(id => !pictured.has(id)), []); eq(PICTURES.names.filter(id => !want.includes(id)), []);
  const [w, h] = webp('hubs/boards/game/icons.webp'); eq([w % PICTURES.cols, h % PICTURES.rows, w / PICTURES.cols], [0, 0, h / PICTURES.rows]); ok(PICTURES.names.length <= PICTURES.cols * PICTURES.rows);
});
test('every instrument reads properly on a card, on a sheet and upgraded', () => {
  for (const id in DEF) DEF[id].forEach((d, up) => { name(d.name, id); ok(FAMILIES[d.family], id); ok(Number.isInteger(d.cost) && d.cost >= 0 && d.cost <= 3, id); ok(d.fx.length, id); line(say(id, up), `${id}${up ? '+' : ''}`); });
  for (const id in INSTRUMENTS) ok(JSON.stringify({ ...DEF[id][0], name: 0 }) !== JSON.stringify({ ...DEF[id][1], name: 0 }), `${id}: the upgrade changes something`);
});
test('the instruments there from the start and the ones found later are all of them, once each', () => {
  eq([...keys(DEF).filter(id => DEF[id][0].first), ...FOUND, ...SHELVES.flatMap(s => s.tools || [])].sort(), keys(DEF).sort()); [...BAG, ...Object.values(KITS).flatMap(k => k.bag)].forEach(id => ok(DEF[id], id)); BAG.concat(KITS.student.bag, KITS.hygienist.bag).forEach(id => ok(DEF[id][0].first, `${id} is there from the start`));
});
test('charms, moods, kits, trades, rooms and words say what they do', () => {
  for (const [what, all] of Object.entries({ CHARMS, MOODS, TRADES, ROOMS })) for (const id in all) { name(all[id].name, `${what} ${id}`); [].concat(all[id].text).forEach(t => line(t, `${what} ${id}`)); }
  for (const id in KITS) { const k = KITS[id]; name(k.name, id); line(k.text, id); eq(k.bag.length, 10, id); ok(!k.region || REGIONS.some(r => r.id === k.region), id); }
  for (const id in TRADES) ok(!TRADES[id].after || LESSONS[TRADES[id].after], id); 
  for (const id in ROOMS) { const r = ROOMS[id]; ok(NIGHT_ROOMS[id] || DAY_ROOMS[id], id); eq([r.cost.length, r.text.length, new Set(r.text).size], [3, 3, 3], id); ok(r.cost.every((c, i) => Number.isInteger(c) && (i ? c > r.cost[i - 1] : r.own ? c === 0 : c > 0)), id); } for (const id of [...keys(NIGHT_ROOMS), ...keys(DAY_ROOMS)]) ok(ROOMS[id], id);
  const all = Object.values(ROOMS).flatMap(r => r.cost).reduce((a, b) => a + b, 0); eq([keys(ROOMS).length, keys(ROOMS).filter(id => ROOMS[id].own)], [14, ['op', 'wait']]); ok(all > 95000 && all < 110000, `all of it is $${all} (CLINIC.md)`);
  for (const w in WORDS) line(WORDS[w], w);
});
test('one new idea a night: the lessons come in order, short, and no two on the same night but the first three stops', () => {
  const at = Object.values(LESSONS).filter(l => !l.follows).map(l => l.from); eq(at, at.slice().sort((a, b) => a - b)); ok(at[0] === 2 && at.at(-1) === 10); for (let n = 4; n <= 10; n++) eq(at.filter(x => x === n).length, 1, `night ${n}`); for (const id in LESSONS) line(LESSONS[id].text, id);
});
test('the acts open one after another, and a region that has been begun stays open', () => {
  const { ACTS, opened } = data('regions.js'), at = (o, more = {}) => opened(r => ({ ...Object.fromEntries(o.map(r => [r, 3])), ...more })[r] || 0); eq(ACTS.flat(), REGIONS.map(r => r.id), 'every region is in one act');
  eq(at([]), ['gumwood']); eq(at([], { gumwood: 2 }), ['gumwood']); eq(at(['gumwood']), ['gumwood', 'enamel', 'canals']); eq(at(['gumwood', 'canals'], { enamel: 2 }), ['gumwood', 'enamel', 'canals']);
  const two = ACTS.slice(0, 2).flat(); eq(at(two), [...two, 'bridgeworks', 'papilla'], 'Echo Caverns after the other two'); eq(at([...two, 'papilla'], { bridgeworks: 2 }), [...two, 'bridgeworks', 'papilla']); eq(at([...two, 'bridgeworks', 'papilla']), ACTS.slice(0, 3).flat()); eq(at([...two, 'papilla'], { echo: 1 }), ACTS.slice(0, 3).flat(), 'begun, it stays open'); eq(at(ACTS.slice(0, 3).flat()), ACTS.slice(0, 4).flat(), 'The Red Line before The Night Fair'); eq(at(ACTS.slice(0, 4).flat()), ACTS.flat());
  eq(at(['gumwood'], { fair: 1, echo: 3 }), ['gumwood', 'enamel', 'canals', 'echo', 'fair'], 'a save from when Gumwood opened everything');
});
test('every germ is whole, and the five in each region fill its places', () => {
  const all = { ...GERMS, ...PARTS }; for (const id in all) { const g = all[id]; name(g.name, id); if (g.habit) line(g.habit, id); else ok(all[g.of], id); ok(g.hp > 0 && Number.isFinite(g.tartar) && g.moves.length > (id === 'dust' ? 0 : 1), id); g.moves.forEach(m => { ok(m.id && m.dmg >= 0 && m.hits >= 0, `${id} ${m.id}`); name(m.name, `${id} ${m.id}`); }); (g.parts || []).forEach(p => ok(PARTS[p], p)); }
  for (const r of REGIONS) { const own = Object.values(GERMS).filter(g => g.region === r.id).map(g => g.role).sort(); eq(own, ['boss', 'small', 'small', 'small', 'tough', 'tough'], r.id); } ok(GERMS[FIRST.id]);
});
/* a finished region: drawn, with its own people, and its story (docs/boards/game/ART_AND_SOUND.md, "The recipe for a region") */
test('everyone in a region with its own scenes is drawn: the germs, the ones that come with them, and whoever you meet', () => {
  const drawn = new Set(keys(DRAWN)); for (const r in SCENES) {
    for (const [id, g] of Object.entries({ ...GERMS, ...PARTS })) if ((g.region || (GERMS[g.of] || {}).region) === r) { ok(LOOKS[id], `${id} has a look`); if (LOOKS[id].sheet) ok(drawn.has(LOOKS[id].sheet), `${id}: ${LOOKS[id].sheet}`); if (g.hello) line(g.hello, id, 48); if (LOOKS[id].moves) for (const m of g.moves.concat(g.extra || [])) ok(LOOKS[id].moves[m.id] || m.tartar || m.hits, `${id} ${m.id}`); }
    ok(Object.values(GERMS).filter(g => g.region === r).every(g => g.hello), `each of the five in ${r} says hello`); SCENES[r].forEach(s => ok(drawn.has(s.sprite), s.sprite));
  }
});
test('a region that’s built is whole: its place, its patient, its germs’ ways of moving, and both its healings', () => {
  const PLACES = require(path.join(root, 'src/boards/pocket/world/places.js')), PATIENTS = data('patients.js'), { TELLS } = require(path.join(root, 'src/boards/pocket/rules/talk.js')), { REGULARS } = data('town.js'); eq(keys(PLACES).filter(r => r !== 'finale' && r !== 'every').sort(), BUILT.slice().sort()); for (const l of [PATIENTS, TELLS, SCENES, STORY]) eq(keys(l).filter(r => r !== 'finale').sort(), BUILT.slice().sort());
  for (const r of BUILT) { const p = PATIENTS[r]; ok(REGULARS[p.who], r); eq(p.nights.length, 3, r); [...p.nights, p.again, p.what].forEach(t => line(t, r)); ok(p.name && p.clear, r); if (p.rule) { name(p.rule[0], r); line(p.rule[1], r); } } for (const r of BUILT) ok(keys(LOOKS).some(id => GERMS[id] && GERMS[id].region === r), r);
});
test('five people to meet in a region, each with trades of their own words, true to what the trade does', () => {
  const ids = Object.values(SCENES).flat().map(s => s.id); eq(new Set(ids).size, ids.length);
  for (const r in SCENES) { eq(SCENES[r].length, 5, r); ok(SCENES[r].some(s => s.offers.filter(id => !TRADES[id].after).length > 1), `${r}: someone to meet on the second night`); ok(keys(TRADES).every(id => SCENES[r].some(s => s.offers.includes(id))), `${r} has every trade`);
    for (const s of SCENES[r]) {
      ok(s.name.length < 28, s.id); line(s.says, s.id, 100); eq(s.offers.length, 3, s.id); eq(keys(s.as).sort(), s.offers.slice().sort(), s.id); ok(!!s.asks === s.offers.includes('riddle'), s.id); if (s.asks) name(s.asks.slice(0, 20), s.id);
      for (const id of s.offers) { const t = TRADES[id]; ok(t, id); name(s.as[id].name, `${s.id} ${id}`); if (s.as[id].text) { line(s.as[id].text, `${s.id} ${id}`); eq(s.as[id].text.match(/\d+/g), t.text.match(/\d+/g), `${s.id} ${id}: the same numbers`); } (id === 'riddle' ? ['right', 'wrong'] : [id]).forEach(k => line(s.bye[k], `${s.id} ${k}`, 48)); }
      line(s.bye.no, s.id, 48);
    } }
});
test('whoever a patient box describes has a name, a face and something kind to say, and none of them is anyone else in the game', () => {
  const { person, reads, NAMES, BUILDS, GIFTS, SAYS } = data('people.js'), all = Object.values(NAMES).flat(2), core = require(path.join(root, 'hubs/boards/content/core.json')), S = require(path.join(root, 'src/boards/pocket/world/atlas.js')).sheets.people.s;
  eq(new Set(all).size, all.length, 'every name once'); const cast = new Set(['Timmy', ...Object.values(STORY).map(s => s.name), ...Object.values({ ...GERMS, ...PARTS }).flatMap(g => g.name.split(' ')), ...Object.values(SCENES).flat().flatMap(s => s.name.split(' '))]); eq(all.filter(n => cast.has(n)), []);
  for (const g in GIFTS) { ok(S.thanks.a[g], g); name(GIFTS[g][0], g); } for (const s of Object.values(SAYS)) for (const k in s) s[k].forEach(t => line(t, k, 100)); for (const s in BUILDS) for (let age = 0; age < 100; age++) ok(BUILDS[s].filter(([, a, z]) => age >= a && age <= z).length, `${s} ${age}`); for (const [b] of Object.values(BUILDS).flat()) eq(S.patients.a[b][1], 5, `${b}: five faces`); ok(S.kid0 && S.kid1);
  const looks = new Set(); for (const c of core.cases) { const b = reads(c.box); ok(b.sex && b.age > 0 && b.age < 110, `${c.id}: ${c.box[0][1]}`); const p = person(c.box, { seed: c.id + ':a' }), q = person(c.box, { seed: c.id + ':b' }, [p.name]); eq(person(c.box, { seed: c.id + ':a' }), p, 'the same visit has the same face'); ok(q.name !== p.name, c.id); eq(person(c.box, { seed: c.id + ':b', name: q.name }).name, q.name); eq(p.child, b.age < 13); looks.add(JSON.stringify([p.build, p.map])); }
  ok(looks.size > core.cases.length * .9, `${looks.size} faces for ${core.cases.length} cases`);
});
test('the story is told in two to six lines at a time, and nobody is more than 45 seconds from a question', () => {
  for (const r in STORY) {
    const s = STORY[r]; name(s.name, r); line(s.what, r); eq(s.nights.length, 3, r); const frames = DRAWN[s.pic || s.who].f.length;
    s.nights.forEach((n, i) => { eq(keys(n), ['before', 'after']); for (const when in n) { const l = n[when], at = `${r} ${i + 1} ${when}`; ok(l.length >= 2 && l.length <= 6, at); l.forEach(([who, face, words]) => { ok([s.who, 'you', null].includes(who), at); const F = s.faces || FACES; ok(F[face] && F[face].every(f => f < frames), `${at}: ${face}`); line(words, at); });
      ok(l.map(x => x[2]).join(' ').split(' ').length <= 110, `${at} is ${l.map(x => x[2]).join(' ').split(' ').length} words`); } });
  }
});
test('each sheet is two pictures, the shape half the size and three across, and a region is under 820 KB', () => {
  const { sheets } = require(path.join(root, 'src/boards/pocket/world/atlas.js')), at = n => `hubs/boards/game/${n}.webp`, size = n => fs.statSync(path.join(root, at(n))).size;
  for (const n in sheets) { const { w, h } = sheets[n]; eq(webp(at(n)), [w, h], n); eq(webp(at(n + '-shape')), [w / 2 * 3, h / 2], n); }
  const kb = ['burrow', 'gumwood'].reduce((a, n) => a + size(n) + size(n + '-shape'), 0) / 1024; ok(kb <= 820, `Gumwood is ${Math.round(kb)} KB`); for (const r of BUILT.filter(r => r !== 'gumwood')) { const k = (size(r) + size(r + '-shape')) / 1024; ok(k <= 820, `${r} is ${Math.round(k)} KB`); }
});
test('every sound the game plays is in the packs, every one in them is played, and every song and voice is whole', () => {
  const src = path.join(root, 'src/boards/pocket'), S = require(path.join(src, 'sound/list.json')), all = fs.readdirSync(src, { recursive: true }).filter(f => f.endsWith('.js') && !f.startsWith('sound')).map(f => fs.readFileSync(path.join(src, f), 'utf8')).join('\n');
  const cues = Object.assign({}, ...Object.values(S.cues)), voices = new Set(Object.values(LOOKS).filter(l => !l.mute).map(l => l.voice)), played = new Set([...voices].flatMap(v => [v, v + 'roar']).concat('chord', ...Object.values(LOOKS).map(l => [...l.heard || [], l.frees || []].flat())));      // the chord is the player's own: the last hit
  ok(!voices.has(undefined), 'every look has a voice, but the dust');
  for (const m of all.matchAll(/\b(?:sound\.play|play|sfx|did)\(([^;]*)/g)) for (const q of m[1].split(/=>|\)[,;]? /)[0].replace(/[!=]== '\w+'/g, '').matchAll(/'([a-z]+)'/g)) played.add(q[1]);
  Object.values(all.match(/const HIT = \{([^}]*)/)[1].matchAll(/'(\w+)'/g).toArray()).forEach(m => played.add(m[1]));
  for (const B of [data('opening.js'), ...[...ALL, 'finale', 'every'].flatMap(require(path.join(src, 'world/ending.js'))).filter(Boolean).map(e => e.beats)]) for (const b of B) (b.fx || []).forEach(f => played.add(f[1]));      // the films
  eq([...played].filter(n => !cues[n]), [], 'played, but not made'); eq(keys(cues).filter(n => n !== 'room' && !played.has(n)), [], 'made, but never played');
  for (const n in cues) { ok(cues[n].length % 2 === 1 && cues[n].length >= 3, n); let end = 0; for (let i = 1; i < cues[n].length; i += 2) { ok(cues[n][i] >= end, n); end = cues[n][i] + cues[n][i + 1]; } } eq(cues.right.length, 17, 'eight steps');
  // each section of each song has a bed (a region's, one for each night of its story), and every layer it says it has is there. What stands in for a song is one too
  for (const id in S.songs) {
    const s = S.songs[id], q = [...new Set(s.form.join(''))]; ok(s.seconds >= 10 && q.length, id); q.forEach(x => ok(s.layers.bed.includes(x), `${id} ${x}`)); if (s.layers.tune && !/_/.test(id)) q.forEach(x => ok(s.layers.tune.includes(x), `${id} ${x}`));
    for (const l in s.layers) for (const x of s.layers[l]) for (const n of l === 'bed' && s.grow ? [0, 1, 2, 3].slice(0, s.grow + 1).map(k => `bed${k}`) : [l]) ok(S.files[x === '*' ? `${id}-${n}` : `${id}-${n}-${x}`], `${id} ${n} ${x}`);
    for (const m of Object.values(s.modes || {})) ok(S.songs[m], `${id}: ${m}`); if (s.five) { ok(S.files[id + '-five'], `${id}'s five`); q.forEach(x => ok((s.five[x] || []).length > 3 && s.five[x].every(b => b >= 0 && b < 7), `${id} ${x}`)); }
  }
  // everything the table in ART_AND_SOUND.md promises of a region's songs and a boss's, and what each takes turns with
  for (const r of SUNG) { eq(S.cycles[r].length, 2, r); ok(S.airs['air-' + r], r); } for (const id of SUNG.flatMap(r => S.cycles[r])) { const s = S.songs[id]; eq(['low', 'home', 'camp', 'peddler', 'encounter'].filter(m => !s.modes[m]), [], id); ok(s.layers.fight && s.layers.spark && s.layers.build && s.five && s.grow === 3, id); } ok(S.songs.boss.modes.last && S.songs.boss.modes.low && S.songs.boss.modes.home); ok(S.songs.boss_last.seconds < S.songs.boss.seconds * .92 && S.songs.boss_last.key > S.songs.boss.key, 'faster, and higher');
  for (const t of S.day) { eq(S.cycles[t].length, 3, t); for (const id of S.cycles[t]) ok(['winter', 'spring', 'summer', 'fall'].every(c => S.songs[id].layers[c]), `${id} in every season`); } eq(keys(S.songs).filter(k => k.startsWith('radio_')).map(k => k.slice(6)).sort(), keys(data('decor.js')).sort(), 'a tune for each set');
  const moods = new Set(Object.values(STORY).flatMap(r => r.nights.flatMap(n => [...n.before, ...n.after])).map(l => l[3]).filter(Boolean)); eq([...moods].filter(m => !S.songs.story.modes[m]), [], 'a scene feels like nothing there is'); ok(moods.size === 3, 'each is used');
  for (const id of all.match(/sound\.song\([^;]*/g).flatMap(t => [...t.replace(/[!=]== '\w+'/g, '').matchAll(/'(\w+)'/g)].map(m => m[1])).concat(SUNG.flatMap(r => S.cycles[r]))) ok(S.songs[id], id); ok( S.airs['air-practice'] && S.files.fx && S.files['fx-gumwood']);
  // the end of the story: each film's song and the faces of it that its scenes ask for, and what's heard lands with its picture (fx.py says when, and so does the film)
  const films = ['finale', 'every'].flatMap(require(path.join(src, 'world/ending.js'))), fx = fs.readFileSync(path.join(root, 'tools/pocket/music/fx.py'), 'utf8'), when = n => fx.match(new RegExp(`^${n} = \\(([^)]*)\\)`, 'm'))[1].split(',').map(Number), film = f => fs.readFileSync(path.join(src, 'world', f), 'utf8'); eq(films.length, 5);
  for (const f of films) { const s = S.songs[f.song]; ok(s, f.id); eq(keys(f.heard).sort(), [...new Set(f.beats.map(b => b.s))].sort(), f.id); for (const m of Object.values(f.heard)) ok(!m || s.modes[m], `${f.id}: ${m}`); for (const b of f.beats) for (const [at, n] of b.fx || []) ok(at * 1000 < b.ms && (cues[n] === S.cues.fx[n] || S.cues['fx-gumwood'][n] || S.cues['fx-' + f.song] && S.cues['fx-' + f.song][n]), `${f.id}: ${n}`); }
  eq(when('BLINKED'), film('every-film.js').match(/BLINKED = \[([^\]]*)\]/)[1].split(',').map(Number)); eq(when('HUMMED'), [0, 1, 2, 3, 4].map(n => +(n * +film('finale-film.js').match(/t - \.6 - n \* (\.\d+)/)[1]).toFixed(2))); eq(S.songs[data('patients.js').finale.tune].grow, 3);
  // what one night may fetch: the song at its fullest, and what answers to what's going on (TECH.md, "Budgets")
  const sum = re => Object.entries(S.files).filter(([n]) => re.test(n)).reduce((a, [, f]) => a + f[1], 0) / 1024, most = { gumwood: 'bed3', gumwood2: 'bed3', enamel: 'bed3', enamel2: 'bed3', canals: 'bed3', canals2: 'bed3', bridgeworks: 'bed3', bridgeworks2: 'bed3', papilla: 'bed3', papilla2: 'bed3', echo: 'bed3', echo2: 'bed3', redline: 'bed3', redline2: 'bed3', fair: 'bed3', fair2: 'bed3', linwood: 'bed3', boss: 'bed' }; for (const id in most) { const a = sum(new RegExp(`^${id}-(${most[id]}|tune|fight)-`)), b = sum(new RegExp(`^${id}(-build|-five|_)`)); ok(a <= 1.6 * 1024, `${id} is ${Math.round(a)} KB`); ok(b <= 512, `what answers in ${id} is ${Math.round(b)} KB`); }
});
test('what is heard outside: each has its loop, birds by day and never in winter or a downpour, crickets on a warm night', () => {
  const { heard, NAMES } = data('seasons.js'), F = require(path.join(root, 'src/boards/pocket/sound/list.json')), at = (name, light, wet, day = 30) => heard({ s: { name, day }, light, wet: { rain: 0, snow: 0, fog: 0, wind: .5, ...wet } });
  for (const k in at('spring', 1)) ok(F.airs['air-' + k] && F.files['air-' + k], k);
  for (const s of NAMES) for (const l of [0, .5, 1]) for (const rain of [0, .5, 1]) for (const wind of [.3, 1]) for (const v of Object.values(at(s, l, { rain, wind }))) ok(v >= 0 && v <= 1, `${s} ${l} ${rain}`);
  ok(at('spring', 1).birds > at('summer', 1).birds && at('summer', 1).birds > at('fall', 1).birds && !at('winter', 1).birds); ok(!at('spring', 0).birds && !at('spring', 1, { rain: 1 }).birds); eq(at('spring', 1, { rain: 1 }).rain, 1);
  ok(at('summer', 0).crickets === 1 && !at('summer', 1).crickets && at('fall', 0, {}, 5).crickets && !at('fall', 0, {}, 40).crickets && !at('winter', 0).crickets && !at('spring', 0).crickets);
});
test('every day of four years: the practice is in the season the site says, it turns over a week, and the sun and weather are whole', () => {
  const S = data('seasons.js'), place = fs.readFileSync(path.join(root, 'widget/place.js'), 'utf8'), from = place.indexOf('function seasonOn('); ok(from > 0, 'widget/place.js has seasonOn');
  const site = new Function('day', place.slice(from, place.indexOf('\n', from)) + '\nreturn seasonOn(day);'), sheets = require(path.join(root, 'src/boards/pocket/world/atlas.js')).sheets; let was = null, seen = new Set(), hot = [];
  for (let t = Date.UTC(2026, 0, 1); t < Date.UTC(2030, 0, 1); t += 864e5) {
    const day = new Date(t).toISOString().slice(0, 10), s = S.season(day), noon = S.sun(day, 12.5).high; eq(S.seasonOn(day), site(day) || 'winter', day); eq(s.name, S.seasonOn(day), day); ok(sheets[s.name], s.name); seen.add(s.name);
    eq(s.was, S.NAMES[(S.NAMES.indexOf(s.name) + 3) % 4], day); ok(s.day >= 0 && s.day < s.of && s.of > 60 && s.turned > 0 && s.turned <= 1 && (s.day < 7) === (s.turned < 1), `${day}: ${JSON.stringify(s)}`);
    if (was) eq([s.day, s.name === was.name ? s.year : s.year >= was.year], s.name === was.name ? [was.day + 1, was.year] : [0, true], day); was = s;
    ok(noon > 28 && noon < 82, `${day}: noon at ${noon}`); if (s.name === 'summer' && s.day === 20) hot.push(noon); ok(S.sun(day, 23.9).high < -20 && S.sun(day, 3).high < -20, day); eq([S.part(day, 9), S.part(day, 23)], ['morning', 'night'], day); ok([12.5, 15, 17, 18, 19, 20].some(h => S.part(day, h) === 'evening'), day);
    for (let h = 0; h < 24; h += 3) { const { dir } = S.sun(day, h), w = S.weather(day, h), next = S.weather(day, h + .1); ok(Math.abs(Math.hypot(...dir) - 1) < 1e-6, day); eq(S.weather(day, h), w); for (const k in w) { ok(w[k] >= 0 && w[k] <= 1, `${day} ${h}: ${k} ${w[k]}`); ok(Math.abs(w[k] - next[k]) < .25, `${day} ${h}: ${k} jumps`); } ok(s.name === 'winter' || !w.snow, day); ok(s.name === 'spring' || !w.rain, day); }
  }
  eq(seen.size, 4); ok(Math.min(...hot) > 75, 'the sun is high in June'); eq(S.season('2027-02-01').year, 2026, 'one winter, over New Year');
});
test('every frame fits its sheet with two pixels between neighboring frames', () => {
  const pocket = path.join(root, 'src/boards/pocket');
  const sheets = { ...require(path.join(pocket, 'world/atlas.js')).sheets };
  for (const dir of ['regions', 'world']) {
    for (const f of fs.readdirSync(path.join(pocket, dir)).filter(name => name.endsWith('.json'))) {
      const sheet = require(path.join(pocket, dir, f));
      if (sheet.s) sheets[f] = sheet;
    }
  }
  for (const [name, sheet] of Object.entries(sheets)) {
    const seen = [];
    for (const [sprite, spriteData] of Object.entries(sheet.s)) for (const [x, y, w, h] of spriteData.f) {
      ok(x >= 0 && y >= 0 && w > 0 && h > 0 && x + w <= sheet.w && y + h <= sheet.h, name + ' ' + sprite);
      ok(seen.every(([a, b, c, d]) => x >= c || y >= d || x + w + 2 <= a || y + h + 2 <= b), name + ' ' + sprite);
      seen.push([x, y, x + w + 2, y + h + 2]);
    }
  }
});

test('no two sheets have a sprite by the same name, or the wrong one is drawn; the seasons may, since only one is ever out', () => {
  const S = require(path.join(root, 'src/boards/pocket/world/atlas.js')).sheets, seasons = ['winter', 'spring', 'summer', 'fall'], where = {}; for (const k in S) for (const n in S[k].s) (where[n] = where[n] || []).push(k);
  eq(keys(where).filter(n => where[n].length > 1 && !where[n].every(k => seasons.includes(k))), []);
});
test('every room has a place of its own, a picture for each level, and a way in from the waiting room', () => {
  const { ROOM, SIZE, HUB, way } = require(path.join(root, 'src/boards/pocket/world/plan.js')), frames = s => (DRAWN[s] || { f: [] }).f.length, inside = (id, x, z) => ok(x >= 0 && x <= SIZE && z >= 0 && z <= SIZE, `${id}: ${x}, ${z}`);
  eq(keys(ROOM).sort(), keys(ROOMS).sort()); eq(new Set(keys(ROOM).map(id => ROOM[id].cell.join())).size, 14); ok(!keys(ROOM).some(id => ROOM[id].cell.join() === '0,2'), 'the front path stays clear'); eq(frames('plot'), 4, 'four kinds of nothing much, where a room could stand');
  for (const id of keys(ROOM)) {
    const r = ROOM[id], own = ROOMS[id].own; ok(r.more ? frames(r.art) >= 1 && frames(r.more) === 2 : frames(r.art) === 3, `${id} has a picture for each level`); ok(r.cell[0] < 5 && r.cell[1] < 3);
    ok(r.lamps.length > 1 && r.lamps.every(l => l.length > 6 && l[5].length === 3 && (l[7] || 1) <= 3), `${id}'s lamps`); for (const [who, x, z, set, dir] of r.staff || []) { inside(id, x, z); ok(dir >= 0 && dir < 4 && frames(who), `${id}: ${who}`); ok(['work', 'sit', 'idle', 'wave'].includes(set), `${id}: ${set}`); }
    if (r.visit) { inside(id, r.visit.x, r.visit.z); ok(r.visit.ms[0] < r.visit.ms[1]); }
    // whatever was built first, there's a way in or nobody goes: never a point off the map, and never one through a plot
    for (const stands of [() => true, x => ROOMS[x].own || x === id, x => ROOMS[x].own || x === id || ROOM[x].cell[1] === 1]) { const w = id === 'wait' ? [] : way('wait', id, stands); if (!w) continue; for (const [x, z] of w) { const over = keys(ROOM).find(k => x >= ROOM[k].x && x < ROOM[k].x + SIZE && z >= ROOM[k].z && z < ROOM[k].z + SIZE); ok(over && stands(over), `to ${id} through ${over} at ${x}, ${z}`); } if (w.length) eq(w.at(-1), [r.x + HUB[0], r.z + HUB[1]]); }
    if (id !== 'wait') ok(way('wait', id, () => true), `a way to ${id}`);
  }
  eq(way('wait', 'garden', x => ROOMS[x].own || x === 'garden'), null);
});

/* ---------- things that can be put anywhere (rules/place.js) ---------- */
const P = require(path.join(root, 'src/boards/pocket/rules/place.js')), THINGS = require(path.join(root, 'src/boards/pocket/data/things.js')), FREE = require(path.join(root, 'src/boards/pocket/world/free.js')), PLAN = require(path.join(root, 'src/boards/pocket/world/plan.js')), PLAN_YARD = require(path.join(root, 'src/boards/pocket/world/lawn.js')).YARD;
const two = { op: 1, wait: 1 }, every = l => Object.fromEntries(keys(ROOMS).map(id => [id, l])), full = Object.fromEntries(keys(THINGS).map(k => [k, 99])), roll = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
/* no square twice, and nothing on a square that isn't free at this level */
const sound = (list, levels, why) => { const b = P.board(levels); for (const t of list) if (t.spot) { ok(b.fits(t.spot, t.kind, true), `${why}: ${t.id} at ${P.pack(t.spot)}`); b.put(t.spot, t.kind); } };
const spread = (rnd, levels, n = 20) => { const lines = {}; let list = P.settle(full, levels, {}); for (let i = 0; i < n; i++) { const t = list[rnd() * list.length | 0], open = P.open(list, t.id, levels, rnd() * THINGS[t.kind].turns | 0); if (!open.length) continue; lines[t.id] = { at: 100 + i, v: P.pack(open[rnd() * open.length | 0]) }; for (const o of list) if (!o.own && o.spot && o.id !== t.id) lines[o.id] = { at: 1, v: P.pack(o.spot) }; list = P.settle(full, levels, lines); } return { lines, list }; };
test('the baker has looked at every room at every level, there is room to put things in each, and nothing goes where people walk', () => {
  eq(keys(FREE).sort(), keys(PLAN.ROOM).sort(), 'run node tools/pocket/bake/grid.js'); for (const id in FREE) { eq(FREE[id].length, 3, id); for (const l of FREE[id]) { eq(l.map(s => s.length), [64, 8, 8, 8, 8], id); for (const i of [1, 2]) [...l[i]].forEach((h, j) => eq(parseInt(l[i + 2][j], 16) & ~parseInt(h, 16), 0, `${id}: bare walls have less on them`)); } }
  for (const l of [1, 2, 3]) {
    const levels = every(l), list = P.settle({ plant: 1, drawing: 1 }, levels, {}), at = P.open(list, 'plant:1', levels, 0), feet = at.map(s => P.at(s, 'plant')), clear = ([x, z], why) => ok(!feet.some(([a, , b]) => Math.hypot(a - x, b - z) < 6), `${why} at level ${l}`);
    for (const id of [...keys(PLAN.ROOM), 'yard']) ok(at.filter(s => s.room === id).length > 20, `${id} has ${at.filter(s => s.room === id).length} squares left at level ${l}`);
    for (const id in PLAN.ROOM) { const r = PLAN.ROOM[id]; for (let k = 80; k < 112; k += 4) clear([r.x + PLAN.HUB[0], r.z + k], `${id}'s way in`); for (const [, x, z] of r.staff || []) clear([r.x + x, r.z + z], `who works in ${id}`); if (r.visit) clear([r.x + r.visit.x, r.z + r.visit.z], `where a patient goes in ${id}`); } for (let z = 230; z < 350; z += 5) clear([PLAN.HUB[0], z], 'the front path');
    ok(P.open(list, 'drawing:1', levels, 0).length > 12, `walls to hang things on at level ${l}`);
  }
});
test('what patients leave finds its own place at first, and the first few are never left in the box', () => {
  for (const k in require(path.join(root, 'src/boards/pocket/data/people.js')).GIFTS) ok(THINGS[k], `a ${k} can be put somewhere`);
  for (const k in THINGS) { const t = THINGS[k]; ok(t.start.length <= t.most && t.turns > 0, k); eq(DRAWN[t.art[0]].a[t.art[1]] !== undefined, true, `${k} has a picture`); for (const s of t.start) ok(P.unpack(s, k), s); }
  for (const levels of [two, ...[1, 2, 3].map(every)]) { const list = P.settle(full, levels, {}); sound(list, levels, 'at first'); eq(list.length, keys(THINGS).reduce((n, k) => n + THINGS[k].most, 0)); for (const t of list) eq(!!t.spot, t.n <= THINGS[t.kind].start.length, `${t.id}: ${P.pack(t.spot)}`); }
  eq(P.settle({}, two, {}), []); eq(P.settle({ plant: 1 }, two, {}).length, 1);
});
test('the same things in the same places whichever order they are heard of in, and nothing is lost when a room is made better', () => {
  for (let seed = 1; seed < 25; seed++) {
    const rnd = roll(seed * 77), { lines, list } = spread(rnd, every(1)); sound(list, every(1), 'put down'); for (const id in lines) eq(P.pack(list.find(t => t.id === id).spot), lines[id].v, 'where it was put');
    const mixed = Object.fromEntries(Object.entries(lines).sort(() => rnd() - .5)); eq(P.settle(full, every(1), mixed), list);
    for (const l of [2, 3]) { const now = P.settle(full, every(l), lines); sound(now, every(l), `level ${l}`); for (const id in lines) { const t = now.find(t => t.id === id); ok(t.spot, `${id} from ${lines[id].v} is nowhere at level ${l}`); if (t.kind === 'plant') eq(t.spot.room, lines[id].v.split(' ')[0], 'still in its room'); } }
    eq(P.settle(full, every(1), lines), list, 'and back');
  }
  // two put down on one square, on two devices: the first keeps it, the other is right beside it
  const both = P.settle(full, two, { 'plant:5': { at: 9, v: 'yard f 24 6 0' }, 'plant:6': { at: 8, v: 'yard f 24 6 1' } }), [a, b] = [5, 6].map(n => both.find(t => t.id === `plant:${n}`).spot); eq(P.pack(b), 'yard f 24 6 1'); eq(Math.abs(a.c - 24) + Math.abs(a.r - 6), 1);
  // what isn't a place is as if nobody had touched it; a room that isn't there yet keeps its line for later
  for (const v of ['', 'attic f 1 1 0', 'op x 1 1 0', 'op f a 1 0', 'op f -1 1 0', 7, null, {}, 'constructor f 1 1 0']) eq(P.settle({ plant: 1 }, two, { 'plant:1': { at: 5, v } })[0].spot, P.settle({ plant: 1 }, two, {})[0].spot, String(v)); eq(P.settle({ plant: 1 }, two, { 'plant:1': { at: 5, v: 'box' } })[0].spot, null);
});
/* ---------- the catalog (data/decor.js, game/decor.json) ---------- after the tests of what's always there: from here on THINGS has them all */
const DECOR = data('decor.js'), SHEET = JSON.parse(fs.readFileSync(path.join(root, 'src/boards/pocket/world/decor.json'))), goods = Object.values(DECOR).flatMap(s => s.things);
test('ten sets of twelve: each piece has a name, a fair price, a picture of every side and frame, and a name of its own', () => {
  eq(keys(DECOR).length, 10); const ids = Object.values(DECOR).flatMap(s => [...s.things, s.paper, s.floor].map(t => t[0])), others = require(path.join(root, 'src/boards/pocket/world/atlas.js')).sheets; eq([ids.length, new Set(ids).size], [120, 120]); eq(keys(SHEET.s).sort(), ids.map(i => 'd_' + i).sort(), 'python3 tools/pocket/bake/pack.py decor'); ok(!ids.some(i => THINGS[i] || ROOMS[i]), 'a kind that is always there'); for (const k in others) for (const i of ids) ok(!others[k].s['d_' + i], i);
  eq(webp('hubs/boards/game/decor.webp'), [SHEET.w, SHEET.h]); eq(webp('hubs/boards/game/decor-shape.webp'), [SHEET.w / 2 * 3, SHEET.h / 2]); ok(SHEET.h <= 512 && SHEET.w <= 1024, 'a wallpaper is found by nine bits across and eight down (world/engine.js tile)'); ok(goods.every(t => t[0].length <= 12), 'an id is in the save, for each one');
  for (const s of Object.values(DECOR)) { name(s.name, 'a set'); eq(s.things.length, 10); for (const [id, n, price, on, w, d, most, { back, move, lamp } = {}] of s.things) { name(n, id); ok(price >= 50 && price <= 1200 && 'fwr'.includes(on) && w > 0 && w < 6 && d > 0 && d < 4 && most > 0 && most < 5, id); eq(SHEET.s['d_' + id].f.length, (move ? move[0] : 1) * (back ? 2 : 1), id); if (lamp) ok(lamp.length === 5 && lamp[3].length === 3 && lamp[2] < .8, id); if (on === 'w') ok(d < 3 && !back, id); }
    for (const [part, size] of [['paper', [80, 25]], ['floor', [160, 80]]]) { const [id, n, price] = s[part], f = SHEET.s['d_' + id].f; name(n, id); ok(price >= 50 && price <= 400, id); eq(f.length, 1); const [x, y, w, h] = f[0]; ok(w >= size[0] - 2 && w <= size[0] && h >= size[1] - 2 && h <= size[1] && !(x % 2) && !(y % 2), `${id}: ${f[0]}`); } }
  const sold = JSON.parse(fs.readFileSync(path.join(root, 'hubs/boards/game/decor.json'))); eq(sold, { sheet: SHEET, sets: JSON.parse(JSON.stringify(DECOR)) }, 'node tools/build-boards.js');
});
test('a wallpaper and a floor only go where the baker used that material, and every room indoors takes a floor', () => {
  const mat = require(path.join(root, 'src/boards/pocket/world/atlas.js')).mat; for (const id in PLAN.ROOM) { const s = PLAN.ROOM[id].skin; if (['garden', 'terrarium'].includes(id)) { ok(!s, id); continue; } ok(mat[s[1]], id); ok(!s[0] || mat[s[0]], id); } eq(keys(PLAN.ROOM).filter(id => P.skin(id)[0]), ['op', 'wait', 'steri', 'xray', 'surgery', 'library']);
});
test('there is somewhere for every piece from the first day, whichever way round; a rug goes under things and in the ways through; nothing overlaps', () => {
  P.stock(DECOR); for (const [id] of goods) { const t = THINGS[id], b = P.board(two); for (let turn = 0; turn < t.turns; turn++) ok(P.open(P.settle({ [id]: 1 }, two, {}), `${id}:1`, two, turn).length > 3, `${id}, turned ${turn}`); eq(P.settle({ [id]: 1 }, two, {})[0].spot, null, 'it waits in the box'); ok(P.open(P.settle({ [id]: 1 }, every(3), {}), `${id}:1`, every(3), 0).length > 3, `${id}, with every room finished`); eq(t.turns, t.on === 'wall' || t.on === 'rug' && t.w === t.d ? 1 : t.back ? 4 : 2, id); ok(!b.fits({ room: 'op', side: t.on === 'wall' ? 'f' : 'l', c: 9, r: 0, turn: 0 }, id)); }
  // the way in from the street: a rug may lie there, and a sofa may not. Under a sofa too, and neither moves the other
  const b = P.board(two), way = { room: 'wait', side: 'r', c: 8, r: 11, turn: 0 }; ok(b.fits(way, 'ropemat')); ok(!b.fits({ ...way, side: 'f' }, 'crate')); const list = P.settle({ couch: 1, ropemat: 1 }, two, { 'couch:1': { at: 5, v: 'yard f 18 9 1' }, 'ropemat:1': { at: 6, v: 'yard r 17 9 0' } }); eq(list.map(t => P.pack(t.spot)), ['yard r 17 9 0', 'yard f 18 9 1']); eq(P.at({ room: 'yard', side: 'f', c: 18, r: 9, turn: 1 }, 'couch'), [PLAN_YARD.x + 19 * 7, 0, PLAN_YARD.z + 11 * 7], 'turned, it is two wide and four deep');
  // what was bought may hang over a picture that came with the room; a letter may not
  { const a = P.board(every(3)), spots = k => { let n = 0; for (const side of ['l', 'b']) for (let r = 0; r < 2; r++) for (let c = 0; c < 16; c++) n += a.fits({ room: 'op', side, c, r, turn: 0 }, k); return n; }; THINGS.small = { ...THINGS.wheel, w: 1, d: 1 }; THINGS.note = { ...THINGS.small, set: undefined }; ok(spots('small') > spots('note') + 5); delete THINGS.small; delete THINGS.note; }
  // anything anywhere, over and over: no square twice. A rug and what stands on it are on layers of their own
  const all = Object.fromEntries(keys(THINGS).map(k => [k, 99])); for (let seed = 1; seed < 7; seed++) { const rnd = roll(seed * 31), levels = every(1 + seed % 3), lines = {}; let l = P.settle(all, levels, {}); for (let i = 0; i < 60; i++) { const t = l[rnd() * l.length | 0], open = P.open(l, t.id, levels, rnd() * THINGS[t.kind].turns | 0); if (!open.length) continue; lines[t.id] = { at: 100 + i, v: P.pack(open[rnd() * open.length | 0]) }; l = P.settle(all, levels, lines); } sound(l, levels, `seed ${seed}`); for (const id in lines) ok(l.find(t => t.id === id).spot, id); }
});
test('the arrow keys reach everywhere there is room, and never leave it', () => {
  // with one of everything there is up in two rooms, the last place wide enough for the quilt is the clock's
  for (const [levels, id] of [[two, 'couch:1'], [two, 'quilt:1'], [two, 'runner:1'], [two, 'plant:1'], [every(3), 'plant:1'], [two, 'drawing:1'], [every(3), 'drawing:1']]) {
    const list = P.settle({ ...full, 'k-clock': id === 'quilt:1' ? 0 : 1, [id.split(':')[0]]: 1 }, levels, {}), me = list.find(t => t.id === id), all = P.open(list, id, levels, 0);me.spot = me.spot || all[0]; const seen = new Set([P.pack(me.spot)]), line = [me.spot]; ok(all.some(s => P.same(s, me.spot)));
    while (line.length) { const s = line.shift(); for (const d of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = P.step(all, s, me.kind, d), k = P.pack(n); if (!seen.has(k)) { seen.add(k); line.push(n); } } }
    eq(all.filter(s => !seen.has(P.pack(s))).map(P.pack), [], `${id} can't get there`);
  }
});
test('what he takes down: every kit has its color and hat, every friend its words, every mood its air, and each picture of him a place for them', () => {
  const at = f => require(path.join(root, 'src/boards/pocket', f)), P = at('ui/pack.js'), { PALS, EVERYONE } = data('pals.js'), W = at('world/wear.js'), AIR = at('world/weather.js').LOOKS, looks = at('world/looks.js'), HEADS = at('world/heads.js'), S = Object.assign({}, ...Object.values(at('world/atlas.js').sheets).map(x => x.s)), small = keys(GERMS).filter(id => GERMS[id].role === 'small');
  eq(keys(W.KITS).sort(), keys(KITS).sort()); eq(new Set(keys(KITS).map(k => W.KITS[k] && W.KITS[k].ramp)).size, 6); eq(keys(KITS).filter(k => W.KITS[k] && !S.hats.f[W.KITS[k].hat]), []); eq(keys(AIR).sort(), keys(MOODS).sort());
  for (const k of ['timA', 'timB', 'timC']) for (const n in S[k].a) eq((HEADS[n] || []).length, S[k].a[n][1], `${n}: a place for each picture`);
  for (const id of small) { eq(S[looks.pal(id)].f.length, 3, id); for (const n of [0, 2, 3, 9, 10, 24, 25, 90]) { line(P.does(id, n).replace(/^\$/, ''), id); const more = P.until(id, n); ok(more >= 0 && (n < 25 || !more), id); if (more) ok(P.does(id, n) !== P.does(id, n + more) && P.does(id, n) === P.does(id, n + more - 1), `${id} after ${n}`); ok(P.since(id, n).length < 90); } if (GERMS[id].hello) eq((PALS[id] || []).length, 4, `${id} has something to say by the fire`); }
  for (const l of [...Object.values(PALS), EVERYONE]) { eq(l.length, 4); l.forEach(t => line(t, 'by the fire', 110)); } const says = n => new Set(Array.from({ length: 30 }, (_, seed) => P.fireside({ seed, helper: { id: 'trep', nights: n } }))); eq([says(0).size, says(0).has(PALS.trep[3]), says(12).has(PALS.trep[3])], [3, false, true]);
});
test('past Depth 6, every region has a picture on its own sheet, and says what it is of', () => {
  const S = require(path.join(root, 'src/boards/pocket/world/atlas.js')).sheets, dir = path.join(root, 'src/boards/pocket/regions'); eq(fs.readdirSync(dir).filter(f => /-quiet\.js$/.test(f)).length, REGIONS.length);
  for (const { id } of REGIONS) { const Q = require(path.join(dir, id + '-quiet.js')), sheet = id === 'gumwood' ? S.gumwood : require(path.join(dir, id + '.json')), s = sheet.s[Q.key]; ok(s, `${id}: ${Q.key} is on its sheet`); (Q.order || []).forEach(k => ok(k < s.f.length, `${id}: frame ${k}`)); for (const t of Q.say.match(/[^.]+\./g)) line(t.trim(), `${id}'s picture`, 140); ok(!/Linwood|Sweet\b|Timmy/.test(Q.say), `${id}: no names, since the picture gives none`); }
});
test('the harbor fund: everything has somewhere to stand, a picture, and words from whoever asked for it', () => {
  const { TOWN } = data('fund.js'), { WORDS, MENDS } = data('fund-words.js'), { REGULARS, STAFF } = data('town.js'), here = require(path.join(root, 'src/boards/pocket/world/atlas.js')).sheets, decor = require(path.join(root, 'src/boards/pocket/world/decor.json')), sprites = new Set([...Object.values(here).flatMap(s => Object.keys(s.s)), ...Object.keys(decor.s || {})]), things = data('decor.js');
  eq(keys(TOWN), keys(WORDS)); const costs = Object.values(TOWN).map(t => t.cost); eq(costs, costs.slice().sort((a, b) => a - b), 'the cheapest first'); const sets = Object.values(things.SETS || things).flatMap(s => s.things || []).map(t => 'd_' + t[0]);
  for (const k in TOWN) { const [name, who, ask, thanks] = WORDS[k], t = TOWN[k]; ok(/^[A-Z]/.test(name) && name.length <= 30, name); ok(who === 'rosa' || REGULARS[who] || (STAFF || {})[who], who); line(ask, k, 90); line(thanks, k, 90); ok(t.at.length === 3 && t.put.length, k); for (const [n, x, z] of t.put) { ok(['tree', 'bush'].includes(n) || sprites.has(n) || sets.includes(n), `${k}: ${n}`); ok(x > -300 && x < 900 && z > 40 && z < 600, `${k}: ${n} is in the picture`); } }
  ok(MENDS.length >= 12 && new Set(MENDS).size === MENDS.length); MENDS.forEach(t => line(t, 'a repair', 80));
});
test('a friend always has something to say by the fire, whatever the night\u2019s seed: it goes below zero about half the time', () => {
  const { fireside } = require(path.join(root, 'src/boards/pocket/ui/pack.js')); for (const id of ['gingi', 'nobody']) for (let seed = -40; seed < 40; seed++) for (let nights = 0; nights < 13; nights++) assert.ok(fireside({ seed, helper: { id, nights } }).length > 3, `${id}, night ${nights}, seed ${seed}`);
});
test('every region, and the last night, has a ride of its own: its walls, its words and its picture', () => {
  const { LANDS } = require(path.join(root, 'src/boards/pocket/trip.js')), { RIDES, UP } = data('loading.js'), ids = [...REGIONS.map(r => r.id), 'finale'];
  eq(keys(LANDS).sort(), [...ids].sort()); eq(keys(RIDES).sort(), [...ids].sort());
  for (const id of ids) { eq(RIDES[id].length, 4); RIDES[id].forEach(t => ok(t.length > 5 && t.length < 30, t)); ok(fs.statSync(path.join(root, `hubs/boards/game/trip-${id}.webp`)).size < 120e3, id); }
  for (const k of [2, 3]) eq(new Set(ids.map(id => RIDES[id][k])).size, ids.length); for (const l of Object.values(UP)) eq(l.length, 2);
});

test('the guide: every tip has a place to come up, points at something, and says it shortly (ui/coach.js)', () => {
  const { TIPS, HELP, TOPICS } = data('guide.js'), { place } = require(path.join(root, 'src/boards/pocket/ui/spot.js')), main = fs.readFileSync(path.join(root, 'src/boards/pocket/main.js'), 'utf8') + ['day.js', 'chat.js', 'ui/place.js', 'ui/board.js', 'ui/classmates.js'].map(f => fs.readFileSync(path.join(root, 'src/boards/pocket', f), 'utf8')).join('');
  eq(new Set(TIPS.map(t => t.id)).size, TIPS.length);
  // a tip that's been seen is a bit by its place in the list, so the list only grows at the end: these never move
  eq(TIPS.slice(0, 53).map(t => t.id).join(' '), 'turn sure energy health exposed charged tartar block dose numb loose set streak angry late boss about aim friend path tough bag bleeding ripples cable stalls freePolish trim pick charm camp peddler encounter pay places mood kit helper depth look goals things class waiting patient room decor staff fund place library board town');
  const said = (t, where, most) => { ok(typeof t === 'string' && t.length <= most, `${where}: ${t.length} letters`); ok(!/\btap(s|ped|ping)?\b/i.test(t), `${where} says click or pick`); ok(!/['"]|--|—/.test(t), where); };
  for (const t of TIPS) {
    ok(t.at.length && t.show.length && t.show.length < 4, t.id); for (const p of t.at) ok(new RegExp(`['"]${p}['"]`).test(main), `${t.id}: there’s no ${p}`);
    for (const [sel, h, w] of t.show) { ok([].concat(sel).every(s => /^[#.[]/.test(s)), t.id); said(h, t.id, 34); said(w, t.id, 165); ok(/[.?!]$/.test(w), t.id); }
  }
  // what main.js hands over, one tip each says; the rest of data/lessons.js's lines are said on their sheets
  eq(TIPS.filter(t => t.lesson).map(t => t.lesson).sort(), keys(LESSONS).sort());
  for (const [k, [h, w]] of Object.entries(HELP)) { said(h, k, 26); said(w, k, 120); }
  eq(new Set(TOPICS.flatMap(t => t[1].map(x => x[0]))).size, TOPICS.reduce((n, t) => n + t[1].length, 0)); for (const [, l] of TOPICS) for (const [h, w, met] of l) { said(h, h, 34); said(w, h, 330); ok(!met || typeof met === 'function', h); }
  // the card: always whole, and off what it's about whenever there's room on any side
  for (const [w, h] of [[1366, 768], [844, 390], [390, 844], [320, 568]]) for (const s of [{ w: Math.min(390, w - 20), h: 170 }, { w: 200, h: 90 }]) for (let x = 0; x < w - 40; x += 37) for (let y = 0; y < h - 40; y += 29) for (const t of [{ x, y, w: 40, h: 40 }, { x, y, w: Math.min(260, w - x), h: 44 }]) {
    const p = place(t, s, { w, h }), on = p.x < t.x + t.w && t.x < p.x + s.w && p.y < t.y + t.h && t.y < p.y + s.h, room = t.y > s.h + 26 || h - t.y - t.h > s.h + 26;
    ok(p.x >= 0 && p.y >= 0 && p.x + s.w <= w && p.y + s.h <= h, `${w}: ${JSON.stringify(t)}`); if (room) ok(!on, `${w}: on ${JSON.stringify(t)}`); if (p.side !== 'none') ok(!on && p.nib > 0);
  }
  const mid = place(null, { w: 200, h: 100 }, { w: 400, h: 300 }); eq([mid.x, mid.y, mid.side], [100, 100, 'none']);
});
