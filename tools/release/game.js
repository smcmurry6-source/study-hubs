#!/usr/bin/env node
// Deep Pocket's server (migration_v111; docs/boards/game/TECH.md, "Server") on a throwaway PostgreSQL built from
// supabase/schema.sql and the pending migrations (tools/release/pg.js). Made-up visitors only. Checks the save and its number,
// the weekly challenge scored from recorded answers, the class boss, visits and gifts, Link my devices, the nightly sweep,
// what a visitor can't reach, and that each call takes under 20 ms.
//   node tools/release/game.js     (PostgreSQL 14+ server binaries; about 20 seconds)
'use strict';
const { throwaway } = require('./pg'), save = require('../../src/boards/pocket/save.js');
const problems = []; let checks = 0;
const ok = (c, what) => { checks++; if (!c) problems.push(what); return !!c; };
const eq = (got, want, what) => ok(save.text(got) === save.text(want), `${what}: got ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`);
const db = throwaway('game-test-secret'), { sql, q } = db;
const one = t => (sql(t)[0] || [])[0], num = t => Number(one(t)), json = t => JSON.parse(one(`select (${t})::text`));
const anon = t => { const r = sql(`begin; set local role anon; select (${t})::text; commit;`); return JSON.parse(r[0][0]); };
const refused = (t, what) => { try { sql(`begin; set local role anon; ${t}; commit;`); ok(false, `${what}: a visitor could`); } catch (e) { eq(e.code, '42501', what); } };
const put = (v, s, n) => anon(`put_game_save(${q(v)}, ${q(JSON.stringify(s))}::jsonb, ${n})`), get = v => anon(`get_game_save(${q(v)})`);
const link = (keep, other) => one(`select redeem_link_code(create_link_code(${q(keep)}), ${q(other)})`);
const name = (v, n) => sql(`insert into visitor_names (visitor_id, display_name) values (${q(v)}, ${q(n)})`);
/* a fixed clock: Monday 2030-03-04, noon Central, and s seconds */
const T = (s = 0) => `('2030-03-04 18:00:00+00'::timestamptz + make_interval(secs => ${s}))`, DAY = 86400;
let req = 0;
const answer = (v, qid, choice, at, ctx = 'arcade') => json(`sh_answer(${at}, ${q(v)}, 'boards', ${q(qid)}, ${choice}, null, null, null, ${q(ctx)}, 'game-req-${String(++req).padStart(6, '0')}', null, null)`);

try {
  // Ordinary nights use the daily arcade bonus, without submitting a public score.
  const beginNight = t => one(`select sh_session_start(${T(t)}, 'night-test', 'boards', 'arcade', 'deep-pocket')`);
  const finishNight = (id, t) => json(`sh_session_finish(${T(t)}, 'night-test', ${q(id)}, null, null)`);
  const balance = num("select sh_crowns('night-test')"), session = beginNight(0), paid = finishNight(session, 20);
  eq([paid.xp, paid.game, paid.crowns - balance], [50, 100, 125], 'first qualifying night pays the arcade and first game bonuses');
  eq(finishNight(session, 21).repeat, true, 'retrying a finish pays nothing');
  const later = finishNight(beginNight(60), 90);
  eq([later.xp, later.game, later.crowns], [0, 0, paid.crowns], 'another night today pays no extra bonus');
  eq(num("select count(*) from arcade_scores where visitor_id='night-test'"), 0, 'ordinary nights are private');
  // 19 units of 5 questions, the right choice always 1; one unit's are retired and one question isn't a one-choice question
  sql(`insert into question_keys (hub, qid, v, kind, answer) select 'boards', 'b-u' || lpad(u::text, 2, '0') || '-' || lpad(k::text, 4, '0'), 'v1', 'one', '{1}' from generate_series(1, 19) u, generate_series(1, 5) k;
       update question_keys set retired = true where qid like 'b-u19-%'; update question_keys set kind = 'all' where qid = 'b-u01-0001';
       insert into question_keys (hub, qid, v, kind, answer) values ('other', 'o1', 'v1', 'one', '{1}');`);

  /* ---------- the save ---------- */
  eq(get('ga'), { n: 0, ok: true, save: null, joined: [] }, 'nobody has a save to start with');
  eq(put('ga', { v: 1 }, 0).error, 'new', 'someone who never answered anything can’t fill the table');
  for (const v of ['ga', 'gb', 'gc', 'gd', 'ge']) answer(v, 'b-u02-0001', 1, `now() - interval '40 minutes'`);
  eq([put('ga', { v: 1, a: 1 }, 0), get('ga').save, get('ga').n], [{ n: 1, ok: true }, { a: 1, v: 1 }, 1], 'the first save');
  eq(put('ga', { v: 1, a: 2 }, 1), { n: 2, ok: true }, 'the next one, over the number it read');
  const late = put('ga', { v: 1, a: 9 }, 1); eq([late.ok, late.error, late.n, late.save.a], [false, 'behind', 2, 2], 'a device that is behind gets what is there, and writes nothing');
  eq(put('ga', { v: 1 }, 0).error, 'behind', 'a second first save too');
  eq([['x', 0], [[1], 2], [{}, 2], [{ v: 'x' }, 2], [null, 2]].map(([s, n]) => put('ga', s, n).error), Array(5).fill('bad'), 'what isn’t a save is refused');
  eq(put('ga', { v: 1, a: 'x'.repeat(33000) }, 2).error, 'big', 'and one too big'); eq(anon(`get_game_save('')`).error, 'bad', 'no id');
  // the page's own save, whole, comes back as it went
  const mem = () => { const m = {}; return { getItem: k => k in m ? m[k] : null, setItem: (k, v) => { m[k] = v; } }; };
  const box = save.open(mem()); box.earn(500); box.buy('steri'); box.night({ v: 1, fight: { hp: 3 }, q: { asked: ['b-u02-0001'] } });
  eq(put('gb', box.data, 0).ok, true, 'a real save'); eq(save.merge(save.read(null), save.read(get('gb').save)), save.read(box.data), 'comes back whole');

  /* ---------- Link my devices ---------- */
  link('ga', 'gb'); let g = get('ga'); eq([g.n, g.save.a, g.joined.length, save.money(g.joined[0])], [3, 2, 1, 300], 'linked: the second save waits beside the first');
  eq([get('gb').n, num(`select count(*) from game_saves where visitor_id = 'gb'`)], [3, 0], 'and the second device reads the same row');
  eq(put('gb', { v: 1, a: 5 }, 1).error, 'behind', 'a page that hasn’t seen the join is behind'); eq(put('gb', { v: 1, a: 5 }, 3).ok, true, 'one that has, saves'); eq(get('ga').joined, [], 'and the join is done');
  put('gd', { v: 1, d: 1 }, 0); link('gc', 'gd'); eq([get('gc').save.d, get('gc').joined], [1, []], 'linked with nothing on the first: it moves');

  /* ---------- the week ---------- */
  const week = v => json(`sh_game_week_json(${T(60)}, ${q(v)})`), start = (v, at = T(60)) => json(`sh_game_week_start(${at}, ${q(v)})`), finish = (v, at, sure = 50, w = '2030-03-04') => json(`sh_game_week_finish(${at}, ${q(v)}, '${w}', ${sure})`);
  let w = week('ga'); eq([w.week.week, w.week.n, w.you, 'ids' in w.week, w.board], ['2030-03-04', 16, null, false, []], 'the week opens on Monday, and doesn’t tell its questions');
  const row = json(`(select to_jsonb(x) from game_weeks x where week = '2030-03-04')`); eq([new Set(row.qids.map(i => i.slice(0, 5))).size, row.qids.some(i => i.startsWith('b-u19') || i === 'b-u01-0001')], [16, false], '16 units, none retired, one-choice questions only');
  const D = '../../src/boards/pocket/data/', src = require('fs').readFileSync(__dirname + '/../../migration_v111.sql', 'utf8'), list = k => src.match(new RegExp(`${k} text\\[\\] := array\\[(.*?)\\]`))[1].split(', ').map(x => x.slice(1, -1));
  eq([list('regions'), list('kits'), list('moods')], [require(D + 'regions.js').REGIONS.map(r => r.id || r), Object.keys(require(D + 'kits.js')), Object.keys(require(D + 'moods.js'))], 'its regions, kits and moods are the game’s');
  eq(start('nobody').error, 'new', 'starting needs a player'); answer('ga', row.qids[0], 1, T(30)); const ids = start('ga').you.ids; eq(ids, row.qids, 'starting tells the questions');
  eq([start('ga', T(900)).you.started, finish('ga', T(100)), finish('gc', T(100)).error], [week('ga').you.started, { ok: false, left: 16, error: 'left' }, 'none'], 'starting twice changes nothing; an answer from before the start doesn’t count');
  ids.forEach((id, i) => answer('ga', id, i < 12 ? 1 : 0, T(200 + i * 20))); answer('ga', ids[15], 1, T(900));      // a second try, right this time
  eq(finish('ga', T(1000), 80), { ok: true, of: 16, pct: 75, week: '2030-03-04', right: 12 }, 'the first answer to each is the score'); eq(finish('ga', T(2000), 100).right, 12, 'finishing again changes nothing');
  eq([week('ga').board, week('ga').stamps, week('ga').week.people], [[], 1, 1], 'no name chosen, not on the board; the stamp is yours'); name('ga', 'Molar Mia'); w = week('ga'); eq([w.board.length, w.board[0].name, w.board[0].pct, w.board[0].me, /^[0-9a-f]{24}$/.test(w.board[0].visit)], [1, 'Molar Mia', 75, true, true], 'with one, on it');
  // retired midweek: left out for everyone still to finish
  sql(`update question_keys set retired = true where qid = ${q(ids[3])}`); start('gc'); ids.forEach((id, i) => { if (i !== 3) answer('gc', id, 1, T(3000 + i * 20)); }); eq([week('gc').week.n, finish('gc', T(4000)).of], [15, 15], 'a retired question is left out'); name('gc', 'Canine Cal');
  eq(week('ga').board.map(b => [b.rank, b.name, b.pct, b.me]), [[1, 'Canine Cal', 100, false], [2, 'Molar Mia', 75, true]], 'the board, by percent'); ok(!/"g[a-e]"/.test(JSON.stringify(week('ge'))), 'no id in it');
  start('ge'); ids.forEach((id, i) => answer('ge', id, 1, T(7 * DAY - 6 * 3600 - 15 * 60 + i * 60))); eq([finish('ge', T(7 * DAY)).error, finish('ge', T(15 * DAY)).error], ['left', 'closed'], 'answers after Sunday night don’t count, and a try closes');
  const next = json(`to_jsonb(sh_game_week(${T(7 * DAY)}))`); eq([next.week, next.qids.some(i => ids.includes(i))], ['2030-03-11', false], 'next week’s are new ones');
  // linked: the finished try stays
  start('gf0'); answer('gf', 'b-u02-0001', 1, T(5000)); answer('gg', 'b-u02-0001', 1, T(5001)); start('gf', T(6000)); start('gg', T(6100)); ids.forEach((id, i) => { if (i !== 3) answer('gg', id, 1, T(6200 + i * 20)); }); finish('gg', T(7000)); link('gf', 'gg');
  eq([week('gf').you.right, num(`select count(*) from game_week_scores where visitor_id in ('gf', 'gg')`)], [15, 1], 'linked: the finished try is the one kept');

  /* ---------- the boss ---------- */
  sql(`delete from personal_answers; delete from game_week_scores;
       insert into personal_answers (visitor_id, hub, qid, correct, answered_at)
         select 'bz', case when g % 4 = 0 then 'other' else 'boards' end, 'old' || g, g % 5 <> 0, '2030-03-10 15:00:00+00'::timestamptz + make_interval(mins => g * 10) from generate_series(1, 1000) g;
       insert into xp_daily (visitor_id, hub, d, n, c) values ('bz', 'boards', '2030-03-05', 90, 80), ('bz', 'boards', '2030-02-01', 90, 80);`);
  const A = s => `('2030-04-02 18:00:00+00'::timestamptz + make_interval(secs => ${s}))`, boss = (v, at) => json(`sh_game_boss_json(${at}, ${q(v)})`);
  let b = boss('b1', A(0)); eq([b.boss.month, b.boss.hp, b.boss.hits, b.last], ['2030-04-01', Math.round(680 * .9 * 30 / 28), 0, null], 'its health is from the class’s last four weeks, folded days too');
  sql(`update game_bosses set hp = 10 where month = '2030-04-01'`);
  const say = (v, s, right = true, hub = 'boards') => sql(`insert into personal_answers (visitor_id, hub, qid, correct, answered_at) values (${q(v)}, ${q(hub)}, 'q${++req}', ${right}, ${A(s)})`), count = s => sql(`select sh_game_boss_count(${A(s)}, '2030-04-01', true)`), hits = () => num(`select hits from game_bosses where month = '2030-04-01'`);
  for (let i = 0; i < 6; i++) say(i % 2 ? 'b1' : 'b2', 10 + i); say('b1', 20, false); say('b1', 21, true, 'other'); count(40); eq(hits(), 0, 'the last half minute waits'); count(60); eq(hits(), 6, 'right answers in the hub, once'); count(61); count(200); eq(hits(), 6, 'and never twice');
  for (let i = 0; i < 6; i++) say('b1', 300 + i); say('b3', 310); eq([boss('b1', A(320)).boss.hits, boss('b1', A(900)).boss.hits], [6, 10], 'a page counts again only after five minutes'); b = boss('b1', A(1000)).boss;
  eq([b.mine, b.statue, new Date(b.fell_at).toISOString(), boss('b3', A(1000)).boss.statue, boss('b2', A(1000)).boss.mine], [7, true, '2030-04-02T18:05:03.000Z', false, 3], 'it falls on the tenth: who helped gets the statue, who came after doesn’t');
  b = boss('b1', `'2030-05-03 12:00:00+00'::timestamptz`); eq([b.last.statue, b.last.mine, b.boss.month, b.boss.hp], [true, 7, '2030-05-01', 300], 'next month: the statue is still there, and a new one, never under 300');
  sql(`select sh_xp_rebuild(array['b1'])`); sql(`delete from personal_answers where visitor_id = 'b1' and answered_at < '2030-04-20' and hub = 'boards'; insert into xp_daily (visitor_id, hub, d, n, c) values ('b1', 'boards', '2030-04-02', 10, 9)`);
  eq(boss('b1', `'2030-05-04 12:00:00+00'::timestamptz`).last.statue, true, 'also once its answers are folded away');

  /* ---------- visits and gifts ---------- */
  sql(`insert into game_saves (visitor_id, save) values ('gc', '{"v": 1}') on conflict (visitor_id) do nothing; update game_saves set save = '{"v": 1, "clinic": {"rooms": {"steri": 2}}, "night": {"secret": 1}}', at = now() - interval '1 hour' where visitor_id = 'gc'`);
  const key = v => one(`select sh_visit_key(${q(v)})`), give = (v, k, n) => anon(`leave_game_gift(${q(v)}, ${q(k)}, ${n})`);
  eq(anon(`get_game_clinic(${q(key('gc'))})`), { ok: true, name: 'Canine Cal', clinic: { rooms: { steri: 2 } } }, 'a visit shows the clinic and the name, nothing else'); eq([anon(`get_game_clinic(${q(key('ge'))})`).error, anon(`get_game_clinic('gc')`).error], ['unknown', 'unknown'], 'nobody without a name, and no ids');
  eq([give('ga', key('gc'), 3), give('ga', key('gc'), 4), give('gb', key('gc'), 5).left], [{ ok: true, left: true }, { ok: true, left: false }, false], 'one gift to a person a day, a linked device’s counted');
  eq([give('ge', key('gc'), 3).error, give('gc', key('gc'), 3).error, give('ga', key('gc'), 13).error, give('ga', 'nope', 3).error], ['name', 'self', 'bad', 'unknown'], 'no name, yourself, no such gift, nobody');
  const mine = anon(`get_game_gifts('gc')`).gifts; eq(mine.map(x => [x.gift, x.name, x.visit === key('ga')]), [[3, 'Molar Mia', true]], 'on the doorstep'); eq(anon(`get_game_gifts('gc', ${mine[0].id})`).gifts, [], 'only the new ones');
  let t = anon(`get_game_town('ga')`); eq([t.doors.map(d => d.name), t.named, t.tonight], [['Canine Cal'], true, 0], 'the street'); eq([anon(`get_game_town('ge')`).doors, anon(`get_game_town('gc')`).tonight], [[], 1], 'closed until you choose a name; how many are playing');
  sql(`insert into game_gifts (to_id, from_id, gift) values ('gd', 'ge', 1), ('ge', 'ga', 2), ('ge', 'gz', 5), ('gz', 'ge', 6)`); link('ga', 'ge'); eq(sql(`select to_id, from_id, gift from game_gifts order by gift`), [['gd', 'ga', '1'], ['gc', 'ga', '3'], ['ga', 'gz', '5'], ['gz', 'ga', '6']], 'linked: gifts move, and one to yourself goes');

  /* ---------- the sweep and the job ---------- */
  sql(`update game_gifts set d = d - 91 where gift = 3; insert into game_week_scores (week, visitor_id, done_at, right_n, total_n) values ('2030-03-04', 'ga', now(), 12, 16), ('2030-03-04', 'gz', now(), 8, 16), ('2030-03-04', 'gy', null, null, null)`);
  eq([json(`sh_game_sweep(now())`).gifts, json(`sh_game_sweep('2031-02-01')`).scores, json(`sh_game_sweep('2031-03-06')`).scores], [1, 0, 3], 'gifts after 90 days, scores after a year'); eq(sql(`select people, mean from game_weeks where week = '2030-03-04'`), [['2', '62.5']], 'leaving how many finished and their mean');
  sql('select sh_game_tick(); select sh_game_tick()'); eq(num(`select count(*) from game_bosses where month = date_trunc('month', now() at time zone 'America/Chicago')::date`), 1, 'the job makes this month’s boss');

  /* ---------- what a visitor can't reach ---------- */
  for (const x of ['game_saves', 'game_weeks', 'game_week_scores', 'game_bosses', 'game_gifts']) { refused(`select count(*) from ${x}`, `reading ${x}`); eq(one(`select relrowsecurity from pg_class where oid = 'public.${x}'::regclass`), 't', `${x} has row-level security`); }
  const open = sql(`select p.proname from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.proname ~ 'game_(save|week|boss|clinic|town|gift|me|mon|mid|door|on_link|sweep|tick)' and has_function_privilege('anon', p.oid, 'execute') order by 1`).map(r => r[0]);
  eq(open, ['finish_game_week', 'get_game_boss', 'get_game_clinic', 'get_game_gifts', 'get_game_save', 'get_game_town', 'get_game_week', 'leave_game_gift', 'put_game_save', 'start_game_week'], 'the calls a page may make');
  eq(sql(`select p.proname from pg_proc p join pg_language l on l.oid = p.prolang where p.proname ~ '^(sh_|get_|put_|start_|finish_|leave_).*game' and p.proname not in ('sh_game_dummy') and l.lanname <> 'plpgsql'`), [], 'all PL/pgSQL');

  /* ---------- a class of 200, 20,000 answers: under 20 ms a call ---------- */
  sql(`insert into visitor_names (visitor_id, display_name) select 's' || g, 'Student ' || g from generate_series(1, 200) g;
       insert into game_saves (visitor_id, save) select 's' || g, jsonb_build_object('v', 1, 'clinic', '{}'::jsonb, 'x', repeat(md5(g::text), 600)) from generate_series(1, 200) g;
       insert into game_week_scores (week, visitor_id, done_at, right_n, total_n) select sh_game_monday(now()), 's' || g, now(), g % 17, 16 from generate_series(1, 200) g;
       alter table personal_answers disable trigger user;
       insert into personal_answers (visitor_id, hub, qid, correct, answered_at) select 's' || (1 + g % 200), 'boards', 'x' || g % 1200, g % 3 > 0, now() - make_interval(secs => 20000 - g) from generate_series(1, 20000) g;
       alter table personal_answers enable trigger user; analyze;`);
  const k = key('s7'), slow = {}; for (const c of [`get_game_save('s7')`, `put_game_save('s7', (select save from game_saves where visitor_id = 's8'), 1)`, `get_game_week('s7')`, `get_game_boss('s7')`, `get_game_clinic('${k}')`, `get_game_town('s7')`, `leave_game_gift('s8', '${k}', 2)`, `get_game_gifts('s7')`]) {
    const took = sql(`select ${c}; ` + Array(5).fill(`explain (analyze, timing off, summary on) select ${c}`).join('; ')).map(r => (/^Execution Time: ([\d.]+)/.exec(r[0]) || [])[1]).filter(Boolean).map(Number).sort((a, b) => a - b)[2]; slow[c.split('(')[0]] = +took.toFixed(1); ok(took < 20, `${c.split('(')[0]} took ${took} ms`);
  }
  console.log('  ms a call:', JSON.stringify(slow)); const mb = num(`select pg_total_relation_size('game_saves')`) / 200 / 1024; ok(mb < 32, `a save takes ${mb.toFixed(0)} KB on disk`);
} catch (e) { problems.push('stopped: ' + e.message.split('\n').slice(0, 4).join(' | ') + ' ' + (e.stack.match(/game\.js:\d+/g) || []).slice(0, 4).join(' < ')); }
db.stop();
console.log(`  ${checks} checks`);
if (problems.length) { console.error(`\n✗ Deep Pocket's server: ${problems.length} problem(s):\n` + problems.map(p => '  - ' + p).join('\n')); process.exit(1); }
console.log('\n✓ Deep Pocket\'s server passed');
