#!/usr/bin/env node
// The analytics database (study-hubs-2, supabase/analytics/migration_a*.sql; vault/reference/analytics-database.md) on a
// throwaway PostgreSQL, never the live one. It checks that:
//   - visitors (anon) read no table, and can call only the writers, the admin readers (which want the admin secret) and
//     the two calls from the class's database (which want its key);
//   - record_analytics writes clicks, who tapped what and feature events as the class's database did, ignores question
//     health (p_qh), and swallows bad input;
//   - the admin readers refuse a wrong secret and answer the right one, with the class database's shapes;
//   - link_visitor moves a linked device's rows to the id it was linked to (one person counts once), and refuses a wrong key;
//   - import_rows adds each table's rows as its writer would, takes a batch id once, and refuses a wrong key or table;
//   - the nightly job rolls old reach and feature rows into their daily totals, deletes test hubs, keeps the rest, logs
//     the run, and changes nothing the second time.
//   node tools/release/analytics.js      (needs PostgreSQL server binaries: initdb, pg_ctl, psql)
'use strict';
const crypto = require('crypto');
const { throwaway } = require('./pg');
const SECRET = 'analytics-test-secret', KEY = 'class-db-test-key-0123456789';
const problems = [], notes = [];
const db = throwaway(SECRET, { analytics: true }), { sql, q } = db;
const one = (text) => { const r = sql(text); return r.length ? r[0][0] : null; };
const hash = (s) => crypto.createHash('sha256').update(s, 'utf8').digest('hex');
const asAnon = (text) => sql(`set role anon; ${text}`);
const refused = (text, code) => { try { asAnon(text); return false; } catch (e) { return !code || e.code === code; } };
const check = (ok, msg) => { if (!ok) problems.push(msg); };
sql(`insert into admin_keys (name, sha256) values ('admin', ${q(hash(SECRET))}), ('class-db', ${q(hash(KEY))});`);

// ---------- 1. what a visitor may do ----------
const tables = sql(`select tablename from pg_tables where schemaname = 'public'`).map((r) => r[0]);
for (const t of tables) check(refused(`select count(*) from ${t}`, '42501'), `anon can read ${t}`);
const callable = sql(`select p.proname from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and has_function_privilege('anon', p.oid, 'execute') order by 1`).map((r) => r[0]);
const allowed = ['get_click_summary', 'get_data_quality', 'get_feature_events', 'get_insights_features', 'import_rows', 'link_visitor', 'record_analytics', 'record_clicks', 'record_events'];
check(JSON.stringify(callable) === JSON.stringify(allowed), `anon may call ${callable.join(', ')}; expected ${allowed.join(', ')}`);
notes.push(`visitors read none of ${tables.length} tables and may call ${callable.length} functions`);

// ---------- 2. the writers ----------
const V1 = 'visitor-one-0001', V2 = 'visitor-two-0002';
asAnon(`select record_analytics('rev', ${q(V1)}, 'visit-1', '[{"q":"x"}]', '[{"s":"home","t":"go","n":2},{"s":"home","t":"go"},{"s":"notes","t":"","n":3}]', '[{"k":"view"},{"k":"tts:secs","n":30},{"k":"BAD KIND!"}]');
        select record_analytics('rev', ${q(V2)}, null, null, '[{"s":"home","t":"go","n":999}]', null);
        select record_clicks(null, null, '[]'); select record_events('rev', 'short', '[{"k":"view"}]'); select record_analytics('rev', ${q(V1)}, null, '{}', '"x"', '7');`);
check(one(`select sum(clicks) from ui_clicks where hub = 'rev' and target = 'go'`) === '53', `clicks: ${one(`select sum(clicks) from ui_clicks`)} (want 2 + 1 + 50, the cap)`);
check(one(`select count(*) from ui_click_reach where hub = 'rev' and target = 'go'`) === '2', 'who tapped "go": want 2 people');
check(one(`select count(*) from ui_clicks where target = ''`) === '0', 'a click with no target was kept');
check(one(`select string_agg(kind || '=' || n, ',' order by kind) from feature_events`) === 'tts:secs=30,view=1', `feature events: ${one(`select string_agg(kind || '=' || n, ',' order by kind) from feature_events`)}`);

// ---------- 3. the admin readers ----------
for (const f of [`get_click_summary('wrong', 14, null)`, `get_feature_events('wrong', 30, null)`, `get_insights_features('wrong')`, `get_data_quality('wrong')`])
  check(refused(`select ${f}`, '28000'), `${f} answered a wrong secret`);
const clicks = asAnon(`select hub, target, clicks, people from get_click_summary(${q(SECRET)}, 14, null)`);
check(clicks.length === 1 && clicks[0].join() === 'rev,go,53,2', `get_click_summary: ${JSON.stringify(clicks)}`);
const feats = asAnon(`select kind, people, total from get_feature_events(${q(SECRET)}, 30, 'rev') order by kind`);
check(feats.map((r) => r.join()).join(';') === 'tts:secs,1,30;view,1,1', `get_feature_events: ${JSON.stringify(feats)}`);
const ins = JSON.parse(asAnon(`select get_insights_features(${q(SECRET)})`)[0][0]);
check(ins.length === 1 && ins[0].hub === 'rev' && ins[0].viewers === 1 && ins[0].listen_people === 1, `get_insights_features: ${JSON.stringify(ins)}`);
const dq = JSON.parse(asAnon(`select get_data_quality(${q(SECRET)})`)[0][0]);
check(dq.last_write && dq.last_write.ui_clicks && dq.event_families && dq.event_families.length === 2 && 'database_mb' in dq, `get_data_quality: ${JSON.stringify(dq).slice(0, 200)}`);

// ---------- 4. a linked device ----------
check(refused(`select link_visitor('wrong-key-123', ${q(V2)}, ${q(V1)})`, '28000'), 'link_visitor took a wrong key');
asAnon(`select record_events('rev', ${q(V2)}, '[{"k":"view"}]'); select link_visitor(${q(KEY)}, ${q(V2)}, ${q(V1)});`);
check(one(`select count(*) from ui_click_reach where visitor_id = ${q(V2)}`) === '0' && one(`select count(*) from ui_click_reach where hub = 'rev' and target = 'go'`) === '1', 'link_visitor: the linked device still counts as its own person in who tapped what');
check(one(`select n from feature_events where visitor_id = ${q(V1)} and kind = 'view'`) === '2' && one(`select count(*) from feature_events where visitor_id = ${q(V2)}`) === '0', 'link_visitor: the feature rows were not merged');

// ---------- 5. the move from the class's database ----------
const rowsC = JSON.stringify([{ day: '2026-11-01', hub: 'rev', section: 'home', target: 'go', clicks: 4 }, { day: '2026-11-01', hub: 'rev', section: 'home', target: 'go', clicks: 1 }]);
check(refused(`select import_rows('wrong-key-123', 'b1', 'ui_clicks', ${q(rowsC)})`, '28000'), 'import_rows took a wrong key');
check(refused(`select import_rows(${q(KEY)}, 'b0', 'personal_answers', '[]')`), 'import_rows took a table it has no business with');
asAnon(`select import_rows(${q(KEY)}, 'b1', 'ui_clicks', ${q(rowsC)}); select import_rows(${q(KEY)}, 'b1', 'ui_clicks', ${q(rowsC)});`);
check(one(`select clicks from ui_clicks where day = '2026-11-01'`) === '5', `import_rows: a batch sent twice gave ${one(`select clicks from ui_clicks where day = '2026-11-01'`)} clicks, want 5`);
const old = '2026-09-01';
asAnon(`select import_rows(${q(KEY)}, 'b2', 'ui_click_reach', ${q(JSON.stringify([{ day: old, hub: 'rev', target: 'go', visitor_id: V1 }, { day: old, hub: 'rev', target: 'go', visitor_id: V2 }, { day: old, hub: 'zz-test', target: 'go', visitor_id: V1 }]))});
        select import_rows(${q(KEY)}, 'b3', 'feature_events', ${q(JSON.stringify([{ day: old, hub: 'rev', kind: 'view', visitor_id: V1, n: 3 }]))});
        select import_rows(${q(KEY)}, 'b4', 'feature_daily', ${q(JSON.stringify([{ day: '2026-08-01', hub: 'rev', kind: 'view', people: 7, n: 9 }]))});
        select import_rows(${q(KEY)}, 'b5', 'ui_click_reach_daily', ${q(JSON.stringify([{ day: '2026-08-01', hub: 'rev', target: 'go', people: 6 }]))});`);
check(one(`select count(*) from import_batches`) === '5', 'import_rows: want one row a batch');

// ---------- 6. the nightly job ----------
const before = one(`select count(*) from ui_click_reach`) + '/' + one(`select count(*) from feature_events`);
const dry = JSON.parse(one(`select sh_retention_run(false)`));
check(one(`select count(*) from ui_click_reach`) + '/' + one(`select count(*) from feature_events`) === before, 'sh_retention_run(false) changed rows');
const ran = JSON.parse(one(`select sh_retention_run(true)`));
check(ran.counts.ui_click_reach === 3 && dry.counts.ui_click_reach === 3, `the nightly job: ${JSON.stringify(ran.counts)} (want 3 old reach rows, the test hub's among them)`);
check(one(`select people from ui_click_reach_daily where day = ${q(old)} and hub = 'rev'`) === '2', 'old reach rows: want 2 people in the daily total');
check(one(`select count(*) from ui_click_reach_daily where hub = 'zz-test'`) === '0', 'a test hub was rolled up');
check(one(`select people || '/' || n from feature_daily where day = ${q(old)}`) === '1/3' && one(`select count(*) from feature_events where day = ${q(old)}`) === '0', 'old feature events: want 1 person, 3 events in feature_daily');
check(one(`select people from ui_click_reach_daily where day = '2026-08-01'`) === '6' && one(`select n from feature_daily where day = '2026-08-01'`) === '9', 'the nightly job changed imported daily totals');
check(one(`select count(*) from ui_click_reach where hub = 'rev' and target = 'go'`) === '1', 'the nightly job removed a recent reach row');
check(one(`select count(*) from retention_runs`) === '1', 'the nightly job was not logged');
const again = JSON.parse(one(`select sh_retention_run(true)`));
check(again.counts.ui_click_reach === 0 && again.counts.feature_events === 0, `a second run removed ${JSON.stringify(again.counts)}`);
check(refused(`select sh_retention_run(true)`), 'anon can run the nightly job');
const job = one(`select count(*) from pg_available_extensions where name = 'pg_cron'`) === '1' ? one(`select count(*) from cron.job where jobname = 'sh-retention-nightly'`) : null;
notes.push(job === null ? 'pg_cron isn\'t installed here: the nightly schedule is checked on the live database' : `the nightly job is scheduled (${job})`);

// ---------- 7. the class's database's side (migration_v108): its writers, Link my devices and the move, end to end ----------
// A throwaway copy of the class's database (supabase/schema.sql and the pending migrations, v108 among them until it is
// applied) with a stand-in for pg_net (net.http_post keeps each request in a table) and for Vault; each request is then
// made by hand against the analytics copy above, and its answer written where pg_net would write it.
const main = throwaway(SECRET);
const ms = main.sql, mone = (text) => { const r = ms(text); return r.length ? r[0][0] : null; };
const hasMove = mone(`select count(*) from pg_proc where proname = 'sh_analytics_move'`) === '1';
if (!hasMove) notes.push('the class database has no sh_analytics_move (migration_v108 not pending or applied): its side is not tested');
else {
  // without pg_net, the writers keep the rows here, as before v108 (the throwaway copies of the other suites)
  ms(`set role anon; select record_clicks('rev', ${q(V1)}, '[{"s":"home","t":"here"}]'); select record_events('rev', ${q(V1)}, '[{"k":"here"}]');`);
  check(mone(`select count(*) from ui_clicks where target = 'here'`) === '1' && mone(`select count(*) from feature_events where kind = 'here'`) === '1', 'without pg_net, the class database\'s writers kept nothing');
  ms(`delete from ui_clicks; delete from ui_click_reach; delete from ui_click_reach_daily; delete from feature_events; delete from feature_daily;
      create schema net;
      create table net.requests (id bigserial primary key, url text, body jsonb, headers jsonb);
      create table net._http_response (id bigint primary key, status_code int, content text, error_msg text, timed_out boolean, created timestamptz default now());
      create function net.http_post(url text, body jsonb default '{}', params jsonb default '{}', headers jsonb default '{}', timeout_milliseconds int default 5000)
        returns bigint language sql as $$ insert into net.requests (url, body, headers) values (url, body, headers) returning id $$;
      create schema vault; create table vault.decrypted_secrets (name text, decrypted_secret text);
      insert into vault.decrypted_secrets values ('analytics_class_db_key', ${q(KEY)});`);
  // made-up rows from before the switch: three days of two hubs, and one day with 4,500 people tapping (cut into 3 parts)
  ms(`insert into ui_clicks (day, hub, section, target, clicks) select d, h, 'home', 't' || i, i from generate_series('2026-11-20'::date, '2026-11-22', '1 day') d, unnest(array['rev', 'dashboard']) h, generate_series(1, 30) i;
      insert into ui_click_reach (day, hub, target, visitor_id) select '2026-11-21', 'dashboard', 'go', 'mv-visitor-' || i from generate_series(1, 4500) i;
      insert into ui_click_reach (day, hub, target, visitor_id) select '2026-11-22', 'rev', 't' || (i % 7), 'mv-visitor-' || i from generate_series(1, 300) i;
      insert into feature_events (day, hub, kind, visitor_id, n) select '2026-11-22', 'rev', 'view', 'mv-visitor-' || i, i % 5 + 1 from generate_series(1, 500) i;
      insert into ui_click_reach_daily (day, hub, target, people) values ('2026-10-01', 'rev', 'go', 12), ('2026-10-02', 'rev', 'go', 9);
      insert into feature_daily (day, hub, kind, people, n) values ('2026-09-01', 'rev', 'view', 40, 77);`);
  const sums = (s1) => s1(`select (select coalesce(sum(clicks), 0) from ui_clicks) || '/' || (select count(*) from ui_click_reach) || '/' || (select coalesce(sum(people), 0) from ui_click_reach_daily)
                             || '/' || (select count(*) || ':' || coalesce(sum(n), 0) from feature_events) || '/' || (select coalesce(sum(people), 0) || ':' || coalesce(sum(n), 0) from feature_daily)`)[0][0];
  const want = sums(ms);
  // made by hand: each request the class's database queued, against the analytics copy; answers as pg_net would write them
  let seen = 0;
  const deliver = (fail) => {
    const reqs = ms(`select id, url, body::text from net.requests where id > ${seen} order by id`);
    for (const [id, url, body] of reqs) {
      seen = Math.max(seen, Number(id));
      const fn = url.replace(/^.*\/rpc\//, ''), b = JSON.parse(body);
      const args = { record_clicks: ['p_hub', 'p_visitor', 'p_items'], record_events: ['p_hub', 'p_visitor', 'p_items'], link_visitor: ['p_key', 'p_alias', 'p_primary'], import_rows: ['p_key', 'p_batch', 'p_table', 'p_rows'] }[fn];
      if (!args) { problems.push(`the class database called ${fn} on study-hubs-2`); continue; }
      let status = 200;
      if (fail && fail(fn, b)) status = 503;
      else try { asAnon(`select ${fn}(${args.map((a) => b[a] === null || b[a] === undefined ? 'null' : typeof b[a] === 'object' ? q(JSON.stringify(b[a])) + '::jsonb' : q(String(b[a]))).join(', ')})`); } catch (e) { status = e.code === '28000' ? 403 : 400; }
      ms(`insert into net._http_response (id, status_code) values (${id}, ${status})`);
    }
    return reqs.length;
  };
  // the writers: what an old cached page sends goes on, nothing stays here
  ms(`set role anon; select record_clicks('rev', ${q(V1)}, '[{"s":"home","t":"fwd","n":3},{"s":"x","t":"${'y'.repeat(200)}"}]'); select record_events('rev', ${q(V1)}, '[{"k":"fwd"},{"k":"tts:secs","n":"12"}]');
      select record_analytics('rev', ${q(V1)}, null, null, '[{"s":"home","t":"fwd"}]', '[{"k":"fwd"}]');`);
  check(mone(`select count(*) from ui_clicks where target = 'fwd'`) === '0' && mone(`select count(*) from feature_events where kind = 'fwd'`) === '0', 'with pg_net, the class database kept clicks or events');
  check(mone(`select count(*) from net.requests`) === '4' && Number(mone(`select max(length(body::text)) from net.requests`)) < 400, `the writers sent ${mone(`select count(*) from net.requests`)} requests (want 4, each small)`);
  deliver();
  check(one(`select sum(clicks) from ui_clicks where target = 'fwd'`) === '4' && one(`select n from feature_events where kind = 'fwd'`) === '2', 'the forwarded clicks and events did not arrive');
  sql(`delete from ui_clicks where target = 'fwd' or length(target) = 80; delete from ui_click_reach where target = 'fwd' or length(target) = 80; delete from feature_events where kind in ('fwd', 'tts:secs') and visitor_id = ${q(V1)} and day = current_date;`);
  const base2 = sums(sql);
  // a device linked there: its rows move there too
  asAnon(`select record_events('rev', 'mv-alias-0001', '[{"k":"linked"}]')`);
  ms(`insert into visitor_links (alias_id, primary_id) values ('mv-alias-0001', 'mv-primary-001')`);
  deliver();
  check(one(`select visitor_id from feature_events where kind = 'linked'`) === 'mv-primary-001', 'a device linked on the class database was not linked on study-hubs-2');
  sql(`delete from feature_events where kind = 'linked'`);
  // the move: outside its hours it sends nothing; then, forced, run by run, with the first answer for the big day a 503
  const night = JSON.parse(mone(`select sh_analytics_move()`));
  check(night.window || night.sent === 0, `outside 1-3 am the move sent ${night.sent}`);
  let failedOnce = false, last = null;
  for (let run = 0; run < 40; run++) {
    last = JSON.parse(mone(`select sh_analytics_move(12, true)`));
    if (last.finished) break;
    deliver((fn, b) => { if (fn === 'import_rows' && b.p_table === 'ui_click_reach' && b.p_rows.length > 1000 && !failedOnce) { failedOnce = true; return true; } return false; });
  }
  check(last && last.finished, `the move did not finish: ${JSON.stringify(last)}`);
  check(failedOnce && mone(`select count(*) from analytics_moves where tries > 1`) === '1', 'a batch study-hubs-2 refused was not sent again');
  check(mone(`select count(*) from analytics_moves where tbl = 'ui_click_reach' and day = '2026-11-21'`) === '3', 'the day with 4,500 rows was not cut into 3 parts');
  check(sums(ms) === '0/0/0/0:0/0:0', `the class database still holds ${sums(ms)}`);
  const add = (a, b) => a.split('/').map((x, i) => x.split(':').map((y, j) => Number(y) + Number(b.split('/')[i].split(':')[j])).join(':')).join('/');
  check(sums(sql) === add(want, base2), `study-hubs-2 holds ${sums(sql)} after the move, want ${add(want, base2)} (it held ${base2}, the class database ${want})`);
  notes.push(`the class database's side: old pages' clicks and events go on, a linked device follows, and the move sent ${last.batches} batches (${last.rows} rows) and emptied the five tables`);
}
main.stop();

db.stop();
notes.forEach((n) => console.log('  ' + n));
if (problems.length) { console.error(`✗ analytics database: ${problems.length} problem(s)\n` + problems.map((p) => '  - ' + p).join('\n')); process.exit(1); }
console.log('✓ analytics database: writers, admin readers, linked devices, the move from the class database and the nightly job');
