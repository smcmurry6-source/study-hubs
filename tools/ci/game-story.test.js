// The story's bones (docs/boards/game/LORE.md, OUTLINE.md), with no page: what the town remembers of you (rules/memory.js, data/callbacks.js), The Harbor Molar (data/molar.js) and what answers
// a tap on the way down (data/notice.js). Every line is played into being on a real save with the game's own functions, and none may speak of what hasn't happened.
//      node --test tools/ci/game-story.test.js
'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), eq = assert.deepEqual, ok = assert.ok;
require('../../src/boards/pocket/regions/gumwood.js'); require('../../src/boards/pocket/regions/enamel.js'); require('../../src/boards/pocket/regions/canals.js'); require('../../src/boards/pocket/regions/bridgeworks.js'); require('../../src/boards/pocket/regions/papilla.js'); require('../../src/boards/pocket/regions/echo.js'); require('../../src/boards/pocket/regions/redline.js'); require('../../src/boards/pocket/regions/fair.js'); require('../../src/boards/pocket/regions/finale.js'); require('../../src/boards/pocket/regions/every.js');
const src = '../../src/boards/pocket/', data = f => require(src + 'data/' + f), BACK = data('callbacks.js'), MOLAR = data('molar.js'), NOTICE = data('notice.js'), { STAFF, REGULARS, AFTER } = data('town.js'), FINIS = require('../../src/boards/pocket/rules/finale.js'), FRIENDS = require('../../src/boards/pocket/rules/friends.js'), PAY = data('staff.js'), ROOMS = data('rooms.js'), GERM = data('germs.js'), THINGS = data('things.js'), { scene } = data('scenes.js'), KITS = data('kits.js');
const T = require(src + 'rules/talk.js'), M = require(src + 'rules/memory.js'), P = require(src + 'rules/molar.js'), N = require(src + 'rules/night.js'), saves = require(src + 'save.js'), { WRAPS } = require(src + 'ui/notice.js');
const DAY = 864e5, NOW = Date.UTC(2027, 3, 20, 15), HOUR = 36e5, clone = x => JSON.parse(JSON.stringify(x)), keys = Object.keys;
const SEASONS = ['winter', 'spring', 'summer', 'fall'], PARTS = ['morning', 'evening', 'night'], WET = ['snow', 'rain', 'fog'];

/* ---------- a player ---------- */
function player(at = NOW) {
  const p = { at, sky: { s: { name: 'spring' }, part: 'morning', wet: { snow: 0, rain: 0, fog: 0 } } }, m = {}; p.save = saves.open({ getItem: k => k in m ? m[k] : null, setItem: (k, v) => { m[k] = String(v); } }, () => p.at);
  p.facts = (who = []) => T.facts(p.save, p.sky, who, p.at);
  /* a night as main.js settle() leaves it: the germs met, then how it ended */
  p.night = ({ won = true, foes = ['gingi'], friends = [], hp = 40, kit = 'student', hour = 21, season = p.sky.s.name, flowers = 0, story = 0, region = 'gumwood' } = {}) => {
    const { save } = p, n = Object.assign(N.create({ seed: 5, kit }), { won, hp, friends, flowers }), eve = save.eve, who = story ? 'story' + story : 'patient' + save.level; save.began(); M.fought(save, { over: won ? 'win' : 'lose', foes: foes.map(id => ({ id })) }, p.at); if (won) save.won();
    if (story && won) save.mark('story:' + region, story); if (flowers) save.mark('flowers:gumwood', save.far('flowers:gumwood') + flowers); friends.forEach(id => save.mark('friend:' + id, save.far('friend:' + id) + 1)); const run = M.slept(save, n, { eve, season, hour, now: p.at });
    save.setEve({ won, run, r: region, who, friends, bloom: !!flowers, again: !!(won && eve && !eve.won && eve.who === who) }); return p;
  };
  p.visit = (gift = '', name = 'Virgil') => { p.save.visited({ chair: { case: 'c', who: { name }, end: { well: true } }, day: {}, pay: 5, gift }); return p; };
  p.room = r => { while (!p.save.levels[r]) { p.save.earn(9000); ok(p.save.buy(r), r); } }; p.hire = id => { p.room(PAY[id].room); p.save.earn(PAY[id].cost); p.save.hire(id); return p; };
  return p;
}
/* how each thing that can be true comes true. n: how many */
const times = (n, f) => { for (let i = 0; i < n; i++) f(i); }, tough = id => GERM.GERMS[id] && ['tough', 'boss'].includes(GERM.GERMS[id].role);
const HOW = {
  did: (p, who, what) => { ok(scene(who).keep.includes(what), `${who} ${what} is kept`); ok(scene(who).offers.includes(what)); M.chose(p.save, who, what, p.at); }, lost: (p, id) => p.night({ won: false, foes: id ? [id] : undefined }), beat: (p, id) => p.night({ foes: [id] }), got: (p, id) => { p.night({ won: false, foes: [id] }); p.at += DAY; p.night({ foes: [id] }); },
  pal: (p, id) => p.night({ friends: [id] }), close: p => p.night({ hp: 3 }), late: p => p.night({ hour: 1 }), kit: (p, id) => { ok(KITS[id], id); p.night({ kit: id }); }, won: (p, s) => p.night({ season: s }), again: p => { p.night({ won: false }); p.night(); }, made: p => p.night({ friends: ['trep'] }), bloom: p => p.night({ flowers: 1 }),
  climb: (p, n) => times(+n, () => p.night()), run: (p, n) => times(+n, () => p.night()), wins: (p, n) => times(+n, i => p.night({ won: true })), nights: (p, n) => times(+n, () => p.night({ won: false })), flowers: (p, n) => times(+n, () => p.night({ flowers: 1 })), friend: (p, id, n) => times(+n, () => p.night({ friends: [id] })), friends: p => p.night({ friends: ['trep'] }),
  cases: (p, n = 1) => times(+n, () => p.visit()), gifts: (p, n = 1) => times(+n, () => p.visit('plant')), gave: (p, id) => { ok(THINGS[id].start && THINGS[id].art[0] === 'thanks', id); p.visit(id); }, first: p => p.visit(), pets: (p, n = 1) => p.save.tally({ pets: +n }), decor: p => { p.save.earn(9000); ok(p.save.shop('crate', 10, 9)); },
  put: (p, id, room) => { ok(THINGS[id], id); if (!ROOMS[room].own) p.room(room); p.save.place(id + ':1', room + ' l 4 1'); }, wrap: (p, r) => { ok(WRAPS[r], r); p.save.mark('wrap:' + r, M.first(p.at)); }, room: (p, r) => { if (!ROOMS[r].own) p.room(r); }, staff: (p, id) => p.hire(id),
  told1: p => { p.night({ story: 1 }); p.save.mark('told:gumwood:1:after', M.first(p.at)); }, told2: p => { HOW.told1(p); p.night({ story: 2, foes: ['calculus'] }); p.save.mark('told:gumwood:2:after', M.first(p.at)); }, told3: p => { HOW.told2(p); p.night({ story: 3, foes: ['redcomplex'] }); p.save.mark('told:gumwood:3:after', M.first(p.at)); },
  dot1: p => { HOW.told3(p); p.night({ story: 1, region: 'enamel', foes: ['lacto'] }); p.save.mark('told:enamel:1:after', M.first(p.at)); }, dot2: p => { HOW.dot1(p); p.night({ story: 2, region: 'enamel', foes: ['whitespot'] }); p.save.mark('told:enamel:2:after', M.first(p.at)); }, dot3: p => { HOW.dot2(p); p.night({ story: 3, region: 'enamel', foes: ['cavity'] }); p.save.mark('told:enamel:3:after', M.first(p.at)); },
  juno1: p => { HOW.dot3(p); p.night({ story: 1, region: 'canals', foes: ['wisp'] }); p.save.mark('told:canals:1:after', M.first(p.at)); }, juno2: p => { HOW.juno1(p); p.night({ story: 2, region: 'canals', foes: ['fourthcanal'] }); p.save.mark('told:canals:2:after', M.first(p.at)); }, juno3: p => { HOW.juno2(p); p.night({ story: 3, region: 'canals', foes: ['lodger'] }); p.save.mark('told:canals:3:after', M.first(p.at)); },
  gus1: p => { HOW.juno3(p); p.night({ story: 1, region: 'bridgeworks', foes: ['screw'] }); p.save.mark('told:bridgeworks:1:after', M.first(p.at)); }, gus2: p => { HOW.gus1(p); p.night({ story: 2, region: 'bridgeworks', foes: ['dentures'] }); p.save.mark('told:bridgeworks:2:after', M.first(p.at)); }, gus3: p => { HOW.gus2(p); p.night({ story: 3, region: 'bridgeworks', foes: ['bruxa'] }); p.save.mark('told:bridgeworks:3:after', M.first(p.at)); },
  fern1: p => { HOW.gus3(p); p.night({ story: 1, region: 'papilla', foes: ['candida'] }); p.save.mark('told:papilla:1:after', M.first(p.at)); }, fern2: p => { HOW.fern1(p); p.night({ story: 2, region: 'papilla', foes: ['crater'] }); p.save.mark('told:papilla:2:after', M.first(p.at)); }, fern3: p => { HOW.fern2(p); p.night({ story: 3, region: 'papilla', foes: ['shaggy'] }); p.save.mark('told:papilla:3:after', M.first(p.at)); }, quill1: p => { HOW.fern3(p); p.night({ story: 1, region: 'echo', foes: ['echo'] }); p.save.mark('told:echo:1:after', M.first(p.at)); }, quill2: p => { HOW.quill1(p); p.night({ story: 2, region: 'echo', foes: ['nerve'] }); p.save.mark('told:echo:2:after', M.first(p.at)); }, quill3: p => { HOW.quill2(p); p.night({ story: 3, region: 'echo', foes: ['wisdom'] }); p.save.mark('told:echo:3:after', M.first(p.at)); }, nell1: p => { HOW.quill3(p); p.night({ story: 1, region: 'redline', foes: ['platelets'] }); p.save.mark('told:redline:1:after', M.first(p.at)); }, nell2: p => { HOW.nell1(p); p.night({ story: 2, region: 'redline', foes: ['gauge'] }); p.save.mark('told:redline:2:after', M.first(p.at)); }, nell3: p => { HOW.nell2(p); p.night({ story: 3, region: 'redline', foes: ['storm'] }); p.save.mark('told:redline:3:after', M.first(p.at)); }, pip1: p => { HOW.nell3(p); p.night({ story: 1, region: 'fair', foes: ['toffee'] }); p.save.mark('told:fair:1:after', M.first(p.at)); }, pip2: p => { HOW.pip1(p); p.night({ story: 2, region: 'fair', foes: ['mirrormaze'] }); p.save.mark('told:fair:2:after', M.first(p.at)); }, pip3: p => { HOW.pip2(p); p.night({ story: 3, region: 'fair', foes: ['ringmaster'] }); p.save.mark('told:fair:3:after', M.first(p.at)); }, at: (p, r) => p.night({ region: r }),
  away: (p, n = 8) => { p.at -= n * DAY; M.back(p.save, p.at); p.at += n * DAY; M.back(p.save, p.at); },
};
/* the end of the story, a part at a time and in its order, once all eight are told: each has the ones before it behind it. weeks: so long since the clock went again. short: with no wrapper found */
const ENDS_IN = [...FINIS.STEPS, 'last', 'home3', ...keys(FINIS.LATER)], ended = new RegExp(`(^|[ :])(${ENDS_IN.join('|')}|weeks:\\d|short)( |$)`);
ENDS_IN.forEach((k, i) => { HOW[k] = p => { if (!p.save.has('told:fair:3:after')) HOW.pip3(p); ENDS_IN.slice(0, i + 1).forEach(x => { if (!p.save.has(x)) FINIS.mark(p.save, x, p.at); }); }; });
HOW.weeks = (p, n) => { const at = p.at; p.at -= n * 7 * DAY; HOW.home4(p); p.at = at; }; HOW.short = p => HOW.home4(p);
/* somebody's friendship scene, that many of theirs: a fifth is after the whole of it */
HOW.f = (p, id, n) => { ok(FRIENDS.IDS.includes(id) && n > 0 && n < 6, id); if (+n === 5) HOW.home5(p); FRIENDS.mark(p.save, { id, n: +n }, p.at); };
/* a player for whom all of it is true, and nothing it says isn't. What's `old:` was ten days ago, last night was last night */
const LAST = ['won', 'lost', 'again', 'made', 'bloom', 'run', 'at'];
function life(need) {
  const p = player(), want = need.split(' ').filter(w => w && w[0] !== '!'), sky = w => { if (SEASONS.includes(w)) p.sky.s.name = w; else if (PARTS.includes(w)) p.sky.part = w; else if (WET.includes(w)) p.sky.wet[w] = 1; else return false; return true; }, how = w => { const [k, ...a] = w.split(':'); ok(HOW[k], `nothing in the game makes "${w}" true`); HOW[k](p, ...a); };
  if (need.includes('!spring')) p.sky.s.name = 'summer'; const rest = want.filter(w => !sky(w)), old = rest.filter(w => w.startsWith('old:')), last = rest.filter(w => LAST.includes(w.split(':')[0]) && !/^(won|lost):/.test(w)), then = rest.filter(w => !old.includes(w) && !last.includes(w)); const deep = then.filter(w => !/^(told|dot|juno|gus|fern|quill|nell|pip)\d/.test(w)), told = then.filter(w => /^(told|dot|juno|gus|fern|quill|nell|pip)\d/.test(w));
  p.at = NOW - 14 * DAY; told.forEach(how); p.at = NOW - 10 * DAY; old.forEach(w => how(w.slice(4))); p.at = NOW - 3 * DAY; deep.filter(w => !w.startsWith('away')).forEach(how); p.at = NOW; deep.filter(w => w.startsWith('away')).forEach(how);
  /* one night that is all of it at once */
  p.at = NOW - 6 * HOUR; if (last.length) { const has = k => last.some(w => w.split(':')[0] === k), run = last.find(w => w.startsWith('run:')); if (has('lost')) p.night({ won: false }); else { if (has('again')) p.night({ won: false }); if (run) times(+run.split(':')[1] - 1, () => p.night()); p.night({ friends: has('made') ? ['trep'] : [], flowers: has('bloom') ? 1 : 0, region: (last.find(w => w.startsWith('at:')) || 'at:gumwood').slice(3) }); } } p.at = NOW; return p;
}
const holds = (need, why) => { const p = life(need), t = p.facts(); ok(T.fits(need, t), `${why}: "${need}" can't all be true. It has: ${[...t].join(' ')}`); return p; };

/* ---------- every line of it ---------- */
const NOTES = keys(NOTICE).flatMap(r => NOTICE[r].flatMap(o => o.says.map(l => [`${r} ${o.id}`, [o.needs || '', T.needs(l)].filter(Boolean).join(' '), T.words(l)])));
const PAPER = [...[...MOLAR.heads, ...MOLAR.leads].map(([a, b, n = '']) => ['head', n, `${a}. ${b}`]), ...['log', 'small', 'fixed', 'radio', 'letters'].flatMap(k => MOLAR[k].map(l => [k, T.needs(l), T.words(l)])), ...MOLAR.serials.flat().map(l => ['serial', '', l])], LINES = [...BACK, ...PAPER, ...NOTES];
test('every line is short enough, said once, by somebody there is', () => {
  ok(BACK.length >= 60, `${BACK.length} callbacks`); ok(BACK.filter(l => l[1].includes('old:')).length >= 12, 'and enough of them look back a while'); const printed = ['radio', 'letter'], says = new Set([...keys(STAFF), ...keys(REGULARS), 'floss', 'germ', ...printed, ...keys(GERM.GERMS).filter(id => GERM.GERMS[id].role === 'small')]);
  for (const l of BACK) { eq(l.length, 3); ok(says.has(l[0]), l[0]); ok(l[1], `"${l[2]}" remembers nothing`); ok(l[2].length <= (printed.includes(l[0]) ? 170 : 110), `${l[2].length}: ${l[2]}`); if (l[0] === 'marlo') ok(/told/.test(l[1]), l[2]); }
  for (const [id, , t] of NOTES) ok(t.length <= (id === 'practice plate' ? 160 : id === 'gumwood crates' ? 130 : 110), t); for (const s of MOLAR.serials) eq(s.length, MOLAR.serials[0].length); const all = LINES.filter(l => l[0] !== 'gumwood lit').map(l => l[2]); // the lantern, lit, says two of the old one's again
  eq(all.filter((t, i) => all.indexOf(t) !== i), []); for (const [, need, t] of LINES) { ok(!/["']/.test(t), `curly quotes: ${t}`); if (/Linwood/i.test(t)) ok(ended.test(need), `not before the end of the story: ${t}`); ok(!/\bquestions?\b|percent|\bscore|streak|\bquit/i.test(t), t); }
});
test('every line can come true, and does come up', () => {
  for (const [who, need] of LINES) holds(need, who);
  /* by day, by night and in print: whoever says it has it to say once it's true, and gets to it */
  for (const [who, need, text] of BACK) { const p = life(need); if (STAFF[who]) { if (who === 'rosa') p.save.mark('story:gumwood', 3); p.hire(who); } else if (REGULARS[who] && who !== 'marlo') p.room(REGULARS[who].room); if (STAFF[who]) ok(p.save.staff.includes(who)); if (REGULARS[who]) ok(T.known(p.save.levels, p.save.data.best).includes(who), `${who} is about`); ok(T.fits(need, p.facts()), text);
    let heard = [], got, n = 0; const seen = []; while (n < 90 && (got = T.recall(BACK, [who], [who, 'floss'], p.facts(), heard, n++)) && !seen.includes(got.text)) { heard = got.heard; seen.push(got.text); } ok(seen.includes(text), `${who} never says: ${text}`); }
});
test('for somebody new nobody has anything to bring up, and nothing that is remembered is true yet', () => {
  const t = player().facts(); for (const l of BACK) ok(!T.fits(l[1], t), l[2]); for (const l of BACK) for (const w of l[1].split(' ').filter(w => w[0] !== '!' && !SEASONS.includes(w))) ok(!t.has(w), w); eq(T.recall(BACK, [...keys(STAFF), ...keys(REGULARS)], ['floss'], t, [], 1), null);
  /* and each thing brings only itself: with any one of them missing, the line waits */
  for (const [who, need, text] of BACK) { const want = need.split(' ').filter(w => w[0] !== '!' && w !== 'told1'); if (want.length > 1) for (const w of want) { const rest = want.filter(x => x !== w).join(' '), f = life(rest).facts(); if (!f.has(w)) ok(!T.fits(need, f), `${who} without ${w}: ${text}`); } }
});
/* the words that say something happened, and what has to be true for them. A name before the : is any of its kind */
const SAYS = [[/\{friend\}/, ['made']], [/\{first\}|first patient|First name/, ['old:first']], [/\braft\b|Three (on|of them)/i, ['redcomplex', 'told3']], [/Calculus|old rock|the rock\b|Rock with/i, ['calculus', 'told2']], [/(my|One|Marlo’s) toothbrush/i, ['told2', 'beat:calculus']], [/past midnight|at this hour/i, ['late']], [/wrapper/i, ['wrap']], [/\bbox\b.*(shook|hand)|I have been shaken/i, ['did:box']], [/\bfairy\b/i, ['did:fairy', 'did:rider', 'pillow']], [/for an interview|résumé/i, ['did:hopeful']], [/basket/i, ['did:picker']],
  [/nights? (running|in a row)|in a row/i, ['climb', 'run']], [/picnic|flowers (on|where|seen)|by the flowers|grew overnight|now there’s a bee/i, ['flowers', 'bloom']], [/crossed? it out|You’re back|There you are|light on again|sleeping on your coat/i, ['away']], [/drawing up/i, ['put:drawing']], [/(up|down) in Gumwood last night|Timmy (is|was) (home|back)/i, ['won', 'lost']], [/\bsnow/i, ['snow', 'winter', 'won:winter', 'log', 'enamel']], [/watering can|gravel|blanket|glass house/i, ['pal', 'friends', 'home4', 'glass']], [/hand(shake|s with)/i, ['pal:fuso', 'friend:fuso', 'did:box']], [/lighthouse job|Marlo/, ['told', 'log', 'fixed']]];
test('nobody mentions what hasn’t happened', () => {
  for (const [who, need, text] of [...BACK, ...PAPER, ...NOTES]) { if (who === 'serial') continue; const on = [who, ...need.split(' ').filter(w => w[0] !== '!')]; for (const [says, any] of SAYS) if (says.test(text)) ok(any.some(a => on.some(w => w === a || w.startsWith(a) || w.endsWith(':' + a) || w.includes(a))), `${who}: "${text}" needs one of ${any}, and has "${need}"`);
    for (const id in STAFF) if (id !== 'rosa' && id !== who && new RegExp(`\\b${STAFF[id].name}\\b`).test(text) && !['fixed', 'log'].includes(who)) ok(need.includes('staff:' + id), `${who}: ${text}`); }
});
test('what is less than a week old isn’t old, and a run is only as long as it lasted', () => {
  const p = player(); p.night({ friends: ['trep'] }); ok(p.facts().has('pal:trep') && !p.facts().has('old:pal:trep')); p.at += 6 * DAY; ok(!p.facts().has('old:pal:trep')); p.at += DAY; ok(p.facts().has('old:pal:trep')); p.night({ friends: ['trep'] }); ok(p.facts().has('old:pal:trep'), 'the first time is the one that counts');
  p.night(); ok(p.facts().has('run:3')); p.night({ won: false }); ok(!p.facts().has('run:1')); ok(p.facts().has('climb:3')); p.night(); ok(p.facts().has('run:1') && !p.facts().has('run:3') && p.facts().has('climb:3')); const q = player(); q.night({ won: false, foes: ['calculus'] }); eq(q.facts().has('got:calculus'), false); q.at += DAY; q.night({ foes: ['calculus', 'gingi'] }); ok(q.facts().has('got:calculus')); ok(!q.facts().has('beat:gingi'), 'only the ones worth remembering');
  const r = player(); r.night({ foes: ['calculus'] }); r.at += DAY; r.night({ won: false, foes: ['calculus'] }); ok(!r.facts().has('got:calculus'), 'beaten first and lost to later isn’t coming back from it');
});
test('something is brought up once, by whoever is there, and comes round again only after all of it has', () => {
  const p = holds('old:close got:redcomplex did:fairy:rest did:picker:drawer flowers:5', 'a player'); p.room('break'); p.room('garden'); p.hire('ines'); const could = [...p.save.staff, ...T.known(p.save.levels, p.save.data.best)], can = BACK.map((l, i) => i).filter(i => could.includes(BACK[i][0]) && T.fits(BACK[i][1], p.facts())); ok(can.length > 3, `${can.length}`); let heard = []; const said = [];
  for (let n = 0; n < can.length; n++) { const got = T.recall(BACK, could, could, p.facts(), heard, n * 5 + 2); heard = got.heard; said.push(got.at); } eq([...said].sort((a, b) => a - b), can); ok(T.recall(BACK, could, could, p.facts(), heard, 1), 'then it starts over'); eq(T.recall(BACK, [BACK[can[0]][0]], [...could], p.facts(), can.slice(0, -1), 1) === null || BACK[can.at(-1)][0] === BACK[can[0]][0], true, 'somebody with nothing new waits for the others');
});

/* ---------- two players ---------- */
/* everything that's brought up to somebody, and printed, over so many days and nights from here */
function hears(p, days, how) {
  const out = new Set(), said = {}, box = { said: k => said[k] || [], say: (k, l) => { said[k] = l; } }; let heard = [], n = 0; for (let d = 0; d < days; d++) { how(d); p.at += 12 * HOUR; const t = p.facts(), who = [...p.save.staff, ...T.known(p.save.levels, p.save.data.best), 'floss'], got = T.recall(BACK, who, who, t, heard, n++), dark = T.recall(BACK, ['germ', 'gingi', 'trep', 'fuso'], ['germ', 'gingi', 'trep', 'fuso'], t, heard, n++);
    if (got) { heard = got.heard; ok(T.fits(BACK[got.at][1], t)); out.add(got.text); } if (dark) { heard = [...new Set([...heard, ...dark.heard])]; ok(T.fits(BACK[dark.at][1], t)); out.add(dark.text); } const i = P.issue(MOLAR, BACK, t, { night: p.save.fights, id: M.today(p.at) * 1000 + p.save.fights, ...box }); if (i.yours.radio) out.add(i.radio); if (i.yours.letter) out.add(i.letter); out.add(i.head[0]); p.at += 12 * HOUR; } return out;
}
test('two players with different nights hear different things', () => {
  const a = player(), b = player(); for (const p of [a, b]) { p.room('break'); p.room('garden'); p.room('lab'); p.hire('ines'); }
  const one = hears(a, 14, d => { M.chose(a.save, 'box', 'bargain', a.at); a.night({ won: d % 3 > 0, foes: d % 2 ? ['calculus'] : ['gingi'], friends: d % 4 ? [] : ['trep'], hour: d % 5 ? 21 : 1 }); a.save.tally({ pets: 2 }); });
  const two = hears(b, 14, d => { M.chose(b.save, 'fairy', 'rest', b.at); M.chose(b.save, 'picker', 'drawer', b.at); b.night({ hp: d % 4 ? 40 : 2, flowers: d % 3 ? 0 : 1 }); b.visit(d % 2 ? '' : 'plant'); });
  const both = [...one].filter(t => two.has(t)), just = [...one].filter(t => !two.has(t)).length, other = [...two].filter(t => !one.has(t)).length; console.log(`# one heard ${one.size} things, the other ${two.size}, and ${both.length} were the same`); ok(one.size > 12 && two.size > 12); ok(just > 8 && other > 8, `${just} and ${other} of their own`); ok(both.length < Math.min(one.size, two.size) / 2);
  ok([...one].some(t => /hand in the box|WHOLE HAND/.test(t)) && ![...two].some(t => /hand in the box|WHOLE HAND/.test(t))); ok([...two].some(t => /Small woman|filled his basket/.test(t)) && ![...one].some(t => /Small woman|filled his basket/.test(t)));
});
test('a night together counts, for the one who came along and those at home in the Terrarium; so do Depths, a boss beaten unhurt, and winning back what was lost', () => {
  const p = player(), { save } = p, end = (o, x = {}) => M.slept(save, Object.assign(N.create({ seed: 5, ...o }), { won: true, friends: [], hp: 40, ...x }), { eve: null, season: 'spring', hour: 21, now: p.at, ...x.more }); for (const [id, n] of [['gingi', 1], ['trep', 3], ['fuso', 2], ['calculus', 9]]) save.mark('friend:' + id, n);
  eq(M.friends(save), ['trep', 'fuso', 'gingi'], 'the ones who can help, the best of them first'); eq(M.homes(save), []); end({ helper: { id: 'gingi', nights: 0 } }, { won: false }); eq([save.far('with:gingi'), save.far('with:trep')], [1, 0], 'a lost night too');
  p.room('terrarium'); eq(M.homes(save), ['trep', 'fuso']); end({ helper: { id: 'trep', nights: 0 } }); eq(['gingi', 'trep', 'fuso'].map(id => save.far('with:' + id)), [1, 1, 1], 'once a night, however it was spent'); eq([0, 2, 3, 9, 10, 25, 400].map(M.grown), [0, 0, 1, 1, 2, 3, 3]);
  end({ kit: 'hygienist', depth: 4 }); end({ kit: 'hygienist', depth: 2 }); end({ depth: 6 }, { won: false }); eq([save.far('depth:gumwood:hygienist'), save.far('depth:gumwood:student')], [4, 0]);
  const boss = (over, lost) => M.fought(save, { over, f: { lost }, foes: [{ id: 'redcomplex' }, { id: 'redtan' }] }, p.at); boss('win', 3); boss('lose', 0); M.fought(save, { over: 'win', f: { lost: 0 }, foes: [{ id: 'calculus' }] }, p.at); eq(save.has('clean'), false); boss('win', 0); ok(save.has('clean')); end({}); eq(save.has('again'), false); end({}, { more: { again: true } }); ok(save.has('again'));
});
test('two devices agree on what happened and when', () => {
  const a = player(), b = player(); b.save.take(clone(a.save.data)); a.night({ foes: ['calculus'], friends: ['trep'] }); b.at += 3 * DAY; b.night({ foes: ['calculus'], hp: 2, hour: 1 }); a.visit('', 'Virgil'); b.visit('', 'Pearl'); const A = clone(a.save.data), B = clone(b.save.data); a.save.take(B); b.save.take(A); eq(a.save.data, b.save.data); eq(M.ago(a.save.far('beat:calculus'), NOW + 9 * DAY), 9, 'the earlier of the two'); eq(a.save.first, 'Virgil', 'and who was first'); ok(a.save.has('close') && a.save.has('late') && a.save.has('pal:trep'));
  const c = player(); M.back(c.save, c.at); c.at += 5 * DAY; M.back(c.save, c.at); eq(c.save.away, null); c.at += 40 * DAY; M.back(c.save, c.at); eq(c.save.away.v, 40); ok(c.facts().has('away:30')); M.back(c.save, c.at + 1000); eq(c.save.away.v, 40); c.at += 3 * DAY; ok(!c.facts().has('away'), 'noticed for two days');
  /* a save from before any of this: what was only ever 1 happened, and nobody claims to know when */
  const d = player(); d.save.mark('told:gumwood:1:after', 1); ok(d.facts().has('told1') && !d.facts().has('old:told1'));
});

/* ---------- The Harbor Molar ---------- */
const press = p => { const said = {}, box = { said: k => said[k] || [], say: (k, l) => { said[k] = l; } }; return (id, night = p.save.fights, t = p.facts()) => P.issue(MOLAR, BACK, t, { night, id, ...box }); };
test('everything in the paper gets printed, and only what is so', () => {
  const got = { head: new Set(), small: new Set(), fixed: new Set(), radio: new Set(), letter: new Set(), log: new Set() }, by = { small: 'small', fixed: 'fixed', radio: 'radio', letter: 'letters', log: 'log' };
  const run = need => { const p = life(need), t = p.facts(), print = press(p); for (let i = 1; i < 90; i++) { const o = print(i, 40 + i % 7, t); got.head.add(o.head[0]); if (o.brief) ok(o.brief !== o.head[0]); eq(o.ads.length, 4); eq(new Set(o.ads).size, 4); ok(o.log && o.radio && o.letter && o.fixed); o.ads.slice(2).forEach(x => got.small.add(x)); got.fixed.add(o.fixed); got.log.add(o.log); got.radio.add(o.radio); got.letter.add(o.letter); const h = [...MOLAR.heads, ...MOLAR.leads].find(x => x[0] === o.head[0]); ok(T.fits(h[2] || '', t), h[0]); } };
  for (const need of new Set(PAPER.map(l => l[1]))) run(need); for (const l of BACK.filter(l => ['radio', 'letter'].includes(l[0]))) run(l[1]);
  eq([...MOLAR.heads, ...MOLAR.leads].map(h => h[0]).filter(h => !got.head.has(h)), []); for (const k in by) eq(MOLAR[by[k]].map(T.words).filter(w => !got[k].has(w)), [], k); eq(BACK.filter(l => l[0] === 'radio' || l[0] === 'letter').filter(l => !got[l[0]].has(l[2])).map(l => l[2]), []);
});
test('the night is news while it is, the first time for each kind of night; an issue opened again is the same one', () => {
  const p = player(); let print = press(p); const quiet = print(1); ok(!/\b(won|lost)\b/.test(MOLAR.heads.find(h => h[0] === quiet.head[0])[2] || '')); p.night({ friends: ['trep'] }); const o = print(2); eq(o.head[0], 'Local germ changes sides'); eq(T.fill(o.head[1], p.save).slice(0, 4), 'Trep'); eq(print(2), o, 'as it was'); p.visit('plant'); p.save.tally({ pets: 50 }); eq({ ...print(2), log: 0 }, { ...o, log: 0 }, 'even after a busy day');
  p.at += DAY; p.night({ won: false }); ok(/\blost\b/.test(MOLAR.heads.find(h => h[0] === print(3).head[0])[2])); p.at += 3 * DAY; ok(!/\b(won|lost)\b/.test(MOLAR.heads.find(h => h[0] === print(4).head[0])[2] || ''), 'three days on it’s about the town again');
});
test('the small ads that tell a story tell it in order, to the end, and stay there', () => {
  const p = player(), print = press(p), at = MOLAR.serials.map(() => -1); for (let night = 0; night < 60; night++) print(night + 1, night).ads.slice(0, 2).forEach(ad => { const s = MOLAR.serials.findIndex(l => l.includes(ad)), k = MOLAR.serials[s].indexOf(ad); ok(k === at[s] || k === at[s] + 1, `${ad}: part ${k} after ${at[s]}`); at[s] = k; }); eq(at, MOLAR.serials.map(s => s.length - 1));
});

test('all fourteen rooms have five things each to tap, clear of each other, and something new to say in every season', () => {
  const l = NOTICE.practice.filter(o => !o.needs); eq(l.map(o => o.room).sort(), keys(data('rooms.js')).flatMap(k => Array(5).fill(k)).sort()); eq(NOTICE.practice.filter(o => o.needs).map(o => [o.id, o.needs]), [['plate', 'home4'], ['step', 'home4']]); eq(new Set([...l, ...NOTICE.gumwood].map(o => o.id)).size, l.length + NOTICE.gumwood.length, 'each remembers for itself');
  for (const o of l) { ok(o.name && o.at.every(n => n >= 0 && n <= 112), o.id); ok(o.says.filter(s => !T.needs(s)).length > 1 || o.says.length > 3, o.id); for (const s of SEASONS) { const t = player().facts(); t.delete('spring'); t.add(s); ok(T.pick(o.says, t, [], 0), `${o.id} in ${s}`); } }
  const foot = o => [o.at[0] - o.at[2], (o.at[0] + o.at[2]) / 2 - o.at[1] * 1.2]; for (const r of keys(data('rooms.js'))) for (const a of l) for (const b of l) if (a !== b && a.room === r && b.room === r) ok(Math.hypot(foot(a)[0] - foot(b)[0], foot(a)[1] - foot(b)[1]) > 6, `${a.id} and ${b.id}`);
});

/* ---------- how it starts (docs/boards/game/OPENING.md) ---------- */
test('the opening says what it has to in 110 words, a line at a time, with a picture in words for each scene, and it’s over in a minute and a quarter', () => {
  const B = data('opening.js'), said = B.filter(b => b.say), count = t => t.split(/\s+/).length, song = require('../../src/boards/pocket/sound/list.json'), made = new Set(Object.values(song.cues).flatMap(c => Object.keys(c)));
  ok(said.reduce((n, b) => n + count(b.say), 0) <= 110); ok(B.reduce((n, b) => n + b.ms, 0) <= 75000); B.forEach((b, i) => { if (!i || B[i - 1].s !== b.s) ok(b.alt, `${b.s} is told to whoever can't see it`); if (b.say) { ok(b.say.length <= 95 && !b.say.includes('—'), b.say); ok(b.ms >= 1400 + count(b.say) * 260, `time to read "${b.say}"`); } for (const [at, n] of b.fx || []) { ok(made.has(n), n); ok(at * 1000 < b.ms, `${b.s}: ${n}`); } });
  eq([...new Set(B.map(b => b.s))].length <= 9, true); ok(!/UAB|Alabama|Birmingham/i.test(JSON.stringify(B)), 'nobody’s real school');
});
/* a region whose film comes a session after its pictures: until then its end is told in words */
const WAITS = [];
test('how a region’s story ends: under a minute and 110 words, the story’s own lines in order, and every scene has a picture, a mood, its sheets and words for whoever can’t see it', () => {
  const ENDS = require(src + 'world/ending.js'), { STORY } = data('story.js'), S = require(src + 'sound/list.json'), { sheets } = require(src + 'world/atlas.js'), made = new Set(Object.values(S.cues).flatMap(c => Object.keys(c))), count = t => t.split(/\s+/).length;
  eq(Object.keys(STORY).filter(r => !ENDS(r)), WAITS, 'every region has one'); eq(Object.keys(STORY).filter(r => STORY[r].tune), WAITS, 'the almanac offers a film where there is one, which it knows by `tune`'); for (const r in STORY) if (ENDS(r)) {
    const E = ENDS(r), B = E.beats, said = B.filter(b => b.say), scenes = [...new Set(B.map(b => b.s))], pictures = E.sets({}); ok(said.reduce((n, b) => n + count(b.say), 0) <= 110, r); ok(B.reduce((n, b) => n + b.ms, 0) <= 60000, `${r}: ${B.reduce((n, b) => n + b.ms, 0)} ms`);
    B.forEach((b, i) => { if (!i || B[i - 1].s !== b.s) ok(b.alt, `${b.s} is told to whoever can't see it`); if (b.say) { ok(b.who && b.say.length <= 70 && !b.say.includes('—'), b.say); ok(b.ms >= 1400 + count(b.say) * 260, `time to read "${b.say}"`); } for (const [at, n] of b.fx || []) { ok(made.has(n), n); ok(at * 1000 < b.ms, `${b.s}: ${n}`); } });
    for (const s of scenes) { eq(typeof pictures[s], 'function', s); ok(E.heard[s] === null || S.songs[S.songs[E.song].modes[E.heard[s]]], `${s} sounds like nothing there is`); ok(E.air[s] === null || S.airs['air-' + E.air[s]], s); ok(E.turns[s].length && E.turns[s].every(n => sheets[n] || ['opening', 'decor'].includes(n)), s); }
    const spoken = STORY[r].nights[2].after.filter(l => l[0]).map(l => l[2]); eq(said.map(b => b.say).filter(t => spoken.includes(t)), spoken, 'the almanac has the same words');
  }
});
/* ---------- and how all of it ends (docs/boards/game/FINALE.md) ---------- */
const FIN = data('finale.js'), D = require(src + 'rules/finale.js'), EIGHT = keys(T.TELLS);
test('the finale’s films: each under a minute and 110 words, with pictures, sounds and words for whoever can’t see it; its talks are short, and everybody in them has the face they need', () => {
  const S = require(src + 'sound/list.json'), { sheets } = require(src + 'world/atlas.js'), made = new Set(Object.values(S.cues).flatMap(c => keys(c))), count = t => t.split(/\s+/).length, films = ['finale', 'every'].flatMap(id => require(src + 'world/ending.js')(id)), TALKS = data('every.js'), talks = { mat: FIN.mat, seat: FIN.seat, ...TALKS }; eq(films.map(f => f.id), ['home1', 'home2', 'home3', 'home4', 'home5']); eq(keys(TALKS).sort(), keys(D.LATER).filter(k => !/^home/.test(k)).concat(Object.values(D.SEASONAL)).sort());
  for (const E of films) { const B = E.beats, said = B.filter(b => b.say), pictures = E.sets({}); ok(said.reduce((n, b) => n + count(b.say), 0) <= 110, E.id); ok(B.reduce((n, b) => n + b.ms, 0) <= 60000, `${E.id}: ${B.reduce((n, b) => n + b.ms, 0)} ms`);
    B.forEach((b, i) => { if (!i || B[i - 1].s !== b.s || !b.say) ok(b.alt, `${E.id} ${i} is told to whoever can't see it`); if (b.alt) ok(!/["']/.test(b.alt), b.alt); if (b.still) ok(b.still * 1000 <= b.ms, `${E.id} ${i}`); if (b.say) { ok(b.who && b.say.length <= 70 && !/["'—]/.test(b.say), b.say); ok(b.ms >= 1400 + count(b.say) * 260, `time to read "${b.say}"`); } for (const [at, n] of b.fx || []) { ok(made.has(n), n); ok(at * 1000 < b.ms, `${b.s}: ${n}`); } });
    for (const k of new Set(B.map(b => b.s))) { eq(typeof pictures[k], 'function', k); ok(E.heard[k] === null || S.songs[S.songs[E.song].modes[E.heard[k]]], k); ok(E.air[k] === null || S.airs['air-' + E.air[k]], k); ok(E.turns[k].length && E.turns[k].every(n => sheets[n] || n === 'opening'), k); } }
  for (const k in talks) { const { names, lines } = talks[k]; ok(lines.length <= 12); for (const [who, face, t, mood] of lines) { ok(who === null || who === 'you' || names[who], who); const [one, look] = face.split(':'); ok(face === 'list' || names[one] && look, face); ok(t.length <= 130 && !/["'—]/.test(t), t); ok(!mood || S.songs.story.modes[mood], mood); } }
  /* the cat has another name, and it's said once, by the one who gave it. Whose lamp it is comes only with him */
  const all = [...films.flatMap(f => f.beats.map(b => [b.who, b.say || ''])), ...keys(talks).flatMap(k => talks[k].lines.map(l => [l[0], l[2]]))]; eq(all.filter(l => /Floss/.test(l[1])).map(l => l[0]), ['Dr. Linwood']); for (const t of Object.values(D.HINT)) ok(t.length <= 40, t);
});
test('each part of it comes in its turn: all eight told first, a night or a day in between, once each, and not twice on another device', () => {
  const p = player(), { save } = p, due = when => D.due(save, when, p.at), see = (when, k) => { eq(due(when), k); D.mark(save, k, p.at); }; for (const r of EIGHT.slice(1)) save.mark(`told:${r}:3:after`, M.first(p.at)); eq([due('day'), due('evening')], [null, null], 'one still to tell');
  save.mark(`told:${EIGHT[0]}:3:after`, M.first(p.at)); eq(due('day'), null, 'it starts in the evening'); see('evening', 'home1'); eq([due('day'), due('evening')], [null, null], 'and tonight is a night like any other');
  /* a night later. Sweet is there by day; until Timmy has seen who it is, nobody comes over */
  p.night(); eq(due('evening'), null); see('day', 'mat'); eq(due('day'), null); see('evening', 'home2'); eq(due('day'), null); see('evening', 'seat'); eq([due('day'), due('evening')], [null, null], 'and tonight he’s in the chair'); eq(D.night(save), true); p.night({ won: false }); p.at += 9 * DAY; eq([due('day'), due('evening'), D.night(save)], [null, null, true], 'it waits for however long it takes');
  /* once it’s won, the way home, as soon as there’s anywhere to show it, and then the nights are nights again */ save.mark('last', M.first(p.at)); eq(D.night(save), false); eq(due('day'), 'home3'); see('evening', 'home3'); eq([due('day'), due('evening'), D.night(save)], [null, null, false]);
  /* or a day later, with no night played: Sweet still comes, and the letter waits for a night */
  const q = player(); for (const r of EIGHT) q.save.mark(`told:${r}:3:after`, M.first(q.at)); D.mark(q.save, 'home1', q.at); eq(D.due(q.save, 'day', q.at), null); q.at += DAY; eq(D.due(q.save, 'day', q.at), 'mat'); D.mark(q.save, 'mat', q.at); eq(D.due(q.save, 'evening', q.at), null); q.night({ won: false }); eq(D.due(q.save, 'evening', q.at), 'home2', 'lost or won');
  /* what's kept of it is a few short keys */ eq(keys(save.data.best).filter(k => /^(home|mat|seat|wait|last)/.test(k)).sort(), ['home1', 'home2', 'home3', 'last', 'mat', 'seat', 'wait1']);
});
test('and after the last night, in their order: film 4 the next day, a talk a day, film 5 the evening of the third, and seven more talks with days between, the one on Sunday on a Sunday', () => {
  const p = player(), { save } = p, due = when => D.due(save, when, p.at), ORDER = keys(D.LATER), seen = []; for (const r of EIGHT) save.mark(`told:${r}:3:after`, M.first(p.at)); for (const k of [...D.STEPS, 'last', 'home3']) D.mark(save, k, p.at);
  eq([due('day'), due('evening')], [null, null], 'nothing more that day'); for (let d = 0; d < 60; d++) { p.at += DAY; let n = 0; for (const when of ['day', 'evening']) { const k = due(when); if (!k) continue; eq(due(when === 'day' ? 'evening' : 'day'), null); eq(/^home5/.test(k), when === 'evening', k); if (k === 'sunday') eq(new Date(p.at).getDay(), 0); D.mark(save, k, p.at); seen.push([k, d]); n++; } ok(n < 3); }
  eq(seen.slice(0, ORDER.length).map(s => s[0]), ORDER); const at = Object.fromEntries(seen); eq([at.home4, at.polite, at.steps, at.lamps, at.home5], [0, 1, 2, 3, 3]); ORDER.forEach((k, i) => { if (i) ok(at[k] - at[ORDER[i - 1]] >= D.LATER[k], k); }); ok(at.door < 35, `all of it by the ${at.door}th day`);
});
test('by day after film 4 Sweet is always in, and Dr. Linwood every day until film 5, and then on Sundays and Tuesdays; a lamp for every night of the week', () => {
  const who = need => [0, 1, 2, 3, 4, 5, 6].map(d => T.neighbors(life(need).save.data.best, d)); eq(who('home3').flat(), []); ok(who('home4').every(l => l.length === 2)); eq(who('home5').map(l => l.includes('linwood')), [true, false, true, false, false, false, false]); ok(who('home5').every(l => l.includes('sweet'))); for (const id of who('home4')[0]) ok(AFTER[id], id);
  const L = data('talk.js').lamps; eq(L.map(l => l.slice(0, 4)), ['SUN:', 'MON:', 'TUE:', 'WED:', 'THU:', 'FRI:', 'SAT:']); L.forEach(l => ok(l.length <= 50 && !/["']/.test(l), l));
});
test('the repairs take exactly his last five hundred dollars, whatever comes first, and every step is a line or two', () => {
  const { FIX, STEPS, SAY, ASKS } = data('firstday.js'), qs = new Map(require('../../hubs/boards/content/questions.json').map(q => [q.id, q])); eq(FIX.map(f => f.cost).reduce((a, b) => a + b), 500); eq(FIX.length, 5); for (const f of FIX) ok(f.name && f.text.length <= 45 && f.done.length <= 45 && f.at.length === 3, f.name);
  for (const k in STEPS) if (Array.isArray(STEPS[k])) ok(STEPS[k][0].length <= 24 && STEPS[k][1].length <= 150, k); ok(SAY.rosa.length <= 90); for (const can of [true, false]) SAY.day({ money: 85, next: 200, can }).forEach(l => ok(l.every(t => t && !/undefined|NaN/.test(t))));
  for (const id of ASKS) { const q = qs.get(id); ok(q, `${id} is in the bank`); ok(!q.case && !q.box && !q.img && !q.fig && q.type === 'mcq' && [q.stem, ...q.choices].join('').length < 420, `${id}: short, and it stands by itself`); }
});

/* ---------- on the way down ---------- */
test('each region that’s built has ten things to notice, each says all it has, and the wrapper waits for the first story', () => {
  const downs = keys(NOTICE).filter(r => r !== 'practice'); eq(downs, keys(data('patients.js')).filter(r => r !== 'finale')); for (const r of downs) { const l = NOTICE[r]; ok(l.length >= 10); eq(new Set(l.map(o => o.id)).size, l.length); for (const o of l) { ok(o.name && o.at.length === 3 && Math.abs(o.at[0]) < 160 && o.at[1] > -40 && o.at[1] < 140, o.id); ok(o.says.length > 1); const lit = life('home5').facts(), was = life(['told2 flowers:1', 'pip3', 'nell3', 'quill3', 'fern3', 'gus3', 'juno3', 'juno2', 'juno1', 'dot3', 'dot2', 'dot1'].find((n, i) => i && T.fits(o.needs || '', life(n).facts()) || r === 'gumwood') || 'told3').facts(), ever = new Set(); if (o.needs) ok([was, lit].some(t => T.fits(o.needs, t)));
    /* before the end of the story and after it: all it has to say then comes up, and between the two there's next to nothing nobody could hear */
    for (const t of [player().facts(), life('pip1').facts(), was, lit]) { if (!T.fits(o.needs || '', t)) continue; const can = o.says.filter(l => T.fits(T.needs(l), t)); ok(can.length, `${o.id}: something to say`); let heard = []; const said = new Set(); for (let n = 0; n < can.length; n++) { const got = T.pick(o.says, t, heard, n); heard = got.heard; said.add(got.text); ever.add(got.text); } eq(said.size, can.length, o.id); } ok(o.says.length - ever.size <= 1, `${o.id}: only what is over with goes unsaid`); if (T.fits(o.needs || '', player().facts())) ok(T.pick(o.says, player().facts(), [], 0), 'something for somebody new'); } }
  eq(keys(WRAPS), downs); for (const r in WRAPS) { ok(!T.fits(WRAPS[r].needs, player().facts())); ok(T.fits(WRAPS[r].needs, life({ gumwood: 'told1', enamel: 'dot1', canals: 'juno1', bridgeworks: 'gus1', papilla: 'fern1', echo: 'quill1', redline: 'nell1', fair: 'pip1' }[r]).facts())); ok(/^([a-z]+|I)$/.test(WRAPS[r].word)); }
});

test('the Canals and Bridgeworks put Rosa at the front desk on every desk beat', () => {
  const ending = require(src + 'world/ending.js'), { STAFF } = data('town.js');
  for (const id of ['canals', 'bridgeworks']) {
    const film = ending(id), beats = film.beats.flatMap((b, i) => b.s === 'desk' ? [i] : []);
    ok(beats.length, id);
    const same = x => x;
    const scene = film.sets({ w: { practice: (_, cast) => cast }, E: { fx() {} }, light() {}, X: same, Y: same, ease: () => 0 });
    for (const i of beats) {
      const { folk } = scene.desk(1, i).env;
      ok(folk.some(f => f.n === STAFF.rosa.n && Number.isFinite(f.x) && Number.isFinite(f.z)), id);
    }
  }
});

test('after the door, each season brings one day scene even across visits and years', () => {
  const p = player(), { save } = p;
  for (const r of EIGHT) save.mark(`told:${r}:3:after`, M.first(p.at));
  for (const k of [...D.STEPS, 'last', 'home3', ...keys(D.LATER)]) D.mark(save, k, p.at);
  eq(D.due(save, 'day', p.at), null);
  for (const [month, id] of [[0, 'tracks'], [3, 'bud'], [6, 'shade'], [9, 'drift']]) {
    const at = Date.UTC(new Date(p.at).getFullYear() + 1, month, 15);
    eq(D.due(save, 'evening', at), null);
    eq(D.due(save, 'day', at), id);
    D.mark(save, id, at);
    eq(D.due(save, 'day', at + DAY), null);
    eq(D.due(save, 'day', at + 365 * DAY), null);
  }
});
