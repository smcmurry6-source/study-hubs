// Every entry in Deep Pocket's data is whole: its words, its picture, and everything it points at. An instrument, charm or stop
// without a picture stops the game when it's drawn, so a new one fails here first.
//   node --test tools/ci/game-data.test.js
'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const root = path.join(__dirname, '../..'), data = f => require(path.join(root, 'src/boards/pocket/data', f)), { eq, ok } = { eq: assert.deepEqual, ok: assert.ok }, keys = Object.keys;
const { INSTRUMENTS, DEF, FAMILIES, BAG, say } = data('instruments.js'), CHARMS = data('charms.js'), KITS = data('kits.js'), MOODS = data('moods.js'), TRADES = data('encounters.js'), ROOMS = data('rooms.js'), NIGHT_ROOMS = data('night-rooms.js'), WORDS = data('words.js');
const { GERMS, PARTS, FIRST } = data('germs.js'), { REGIONS } = data('regions.js'), { LESSONS, FOUND } = data('lessons.js'), PICTURES = data('pictures.js'), pictured = new Set(PICTURES.names);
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
  eq([...keys(DEF).filter(id => DEF[id][0].first), ...FOUND].sort(), keys(DEF).sort()); [...BAG, ...Object.values(KITS).flatMap(k => k.bag)].forEach(id => ok(DEF[id], id)); BAG.concat(KITS.student.bag, KITS.hygienist.bag).forEach(id => ok(DEF[id][0].first, `${id} is there from the start`));
});
test('charms, moods, kits, trades, rooms and words say what they do', () => {
  for (const [what, all] of Object.entries({ CHARMS, MOODS, TRADES, ROOMS })) for (const id in all) { name(all[id].name, `${what} ${id}`); line(all[id].text, `${what} ${id}`); }
  for (const id in KITS) { const k = KITS[id]; name(k.name, id); line(k.text, id); eq(k.bag.length, 10, id); ok(!k.region || REGIONS.some(r => r.id === k.region), id); }
  for (const id in TRADES) ok(!TRADES[id].after || LESSONS[TRADES[id].after], id); for (const id in ROOMS) ok(NIGHT_ROOMS[id] && ROOMS[id].cost > 0, id); for (const w in WORDS) line(WORDS[w], w);
});
test('one new idea a night: the lessons come in order, short, and no two on the same night but the first three stops', () => {
  const at = Object.values(LESSONS).map(l => l.from); eq(at, at.slice().sort((a, b) => a - b)); ok(at[0] === 2 && at.at(-1) === 10); for (let n = 4; n <= 10; n++) eq(at.filter(x => x === n).length, 1, `night ${n}`); for (const id in LESSONS) line(LESSONS[id].text, id);
});
test('every germ is whole, and the five in each region fill its places', () => {
  const all = { ...GERMS, ...PARTS }; for (const id in all) { const g = all[id]; name(g.name, id); if (g.habit) line(g.habit, id); else ok(all[g.of], id); ok(g.hp > 0 && Number.isFinite(g.tartar) && g.moves.length > 1, id); g.moves.forEach(m => { ok(m.id && m.dmg >= 0 && m.hits >= 0, `${id} ${m.id}`); name(m.name, `${id} ${m.id}`); }); (g.parts || []).forEach(p => ok(PARTS[p], p)); }
  for (const r of REGIONS) { const own = Object.values(GERMS).filter(g => g.region === r.id).map(g => g.role).sort(); eq(own, ['boss', 'small', 'small', 'small', 'tough'], r.id); } ok(GERMS[FIRST.id]);
});
