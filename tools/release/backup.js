#!/usr/bin/env node
// The database backup (migration_v113, tools/backup/) from end to end on throwaway databases: the Google script, run here
// with a made-up Drive, reads one database through the functions as a visitor with the admin secret; tools/backup/restore.js
// puts the copy into an empty second one; every table must come back the same. Made-up rows only.
//   node tools/release/backup.js     (PostgreSQL 14+ server binaries)
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), vm = require('vm'), zlib = require('zlib');
const { throwaway } = require('./pg'), { restore } = require('../backup/restore');
const problems = []; let checks = 0;
const ok = (c, what) => { checks++; if (!c) problems.push(what); return !!c; };
const throws = (f, re, what) => { try { f(); ok(false, `${what}: nothing stopped it`); } catch (e) { ok(re.test(e.message), `${what}: ${e.message}`); } };
const SECRET = 'backup-test-secret', OUT = ['visit_secret', 'link_codes', 'link_attempts', 'admin_cache'];
const a = throwaway(SECRET), b = throwaway('another-secret'), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sh-backup-'));
process.on('exit', () => fs.rmSync(tmp, { recursive: true, force: true }));

/* ---------- a made-up Google: UrlFetchApp asks database a as anon, DriveApp is folders in memory ---------- */
let failNext = 0; const log = [];
const blob = (data, name) => ({ data: Buffer.isBuffer(data) ? data : Buffer.from(data, 'utf8'), name, setContentType(){ return this; }, getDataAsString(){ return this.data.toString('utf8'); } });
function folder(name){
  const f = { id: 'f' + (++folder.n), name, files: [], dirs: [], trashed: false, access: 'PRIVATE', viewers: [] };
  const each = l => { let i = 0; return { hasNext: () => i < l.length, next: () => l[i++] }; };
  Object.assign(f, { getId: () => f.id, getName: () => f.name, setName(n){ f.name = n; }, isTrashed: () => f.trashed, setTrashed(v){ f.trashed = v; },
    getSharingAccess: () => f.access, getEditors: () => [], getViewers: () => f.viewers,
    createFolder(n){ const d = folder(n); f.dirs.push(d); return d; }, getFolders: () => each(f.dirs.filter(d => !d.trashed)),
    createFile(x, text){ const bl = typeof x === 'string' ? blob(text, x) : x; f.files.push(bl); return bl; },
    getFilesByName: n => each(f.files.filter(x => x.name === n).map(x => ({ getBlob: () => x }))) });
  folder.all[f.id] = f; return f;
}
folder.n = 0; folder.all = {};
const props = { ADMIN_SECRET: SECRET };
const google = {
  Logger: { log: m => log.push(m) },
  PropertiesService: { getScriptProperties: () => ({ getProperty: k => props[k] || null, setProperty(k, v){ props[k] = v; } }) },
  DriveApp: { Access: { PRIVATE: 'PRIVATE' }, createFolder: folder, getFolderById: id => { if (!folder.all[id]) throw new Error('gone'); return folder.all[id]; } },
  Utilities: { sleep(){}, newBlob: (t, type, n) => blob(t, n), gzip: (x, n) => blob(zlib.gzipSync(x.data), n), ungzip: x => blob(zlib.gunzipSync(x.data), x.name) },
  UrlFetchApp: { fetch(url, o){
    if (failNext) { failNext--; return { getResponseCode: () => 503, getContentText: () => '' }; }
    const fn = url.split('/').pop(), args = JSON.parse(o.payload);
    try {
      const r = a.sql(`begin; set local role anon; set local statement_timeout = '3s'; select public.${fn}(${Object.keys(args).map(k => `${k} => ${a.q(args[k])}`).join(', ')})::text; commit;`);
      return { getResponseCode: () => 200, getContentText: () => r[0][0] };
    } catch (e) { return { getResponseCode: () => e.code === '28000' ? 403 : 400, getContentText: () => '' }; }
  } },
};
const gs = vm.createContext(google);
vm.runInContext(fs.readFileSync(path.join(__dirname, '../backup/drive-backup.gs'), 'utf8'), gs);
const home = () => folder.all[props.FOLDER_ID];

/* ---------- a full database: a few rows in every table, with the values that are easy to lose ---------- */
const tables = a.sql(`select relname from pg_class where relnamespace = 'public'::regnamespace and relkind = 'r' order by 1`).map(r => r[0]);
const words = `E'it''s "quoted" \\\\ back\\nslash, naïve 🦷'`;
let filled = 0;
a.sql('set session_replication_role = replica;');
tables.forEach(t => {
  const cols = a.sql(`select a.attname, format_type(a.atttypid, a.atttypmod), a.attnotnull, a.attgenerated <> '' from pg_attribute a where a.attrelid = 'public.${t}'::regclass and a.attnum > 0 and not a.attisdropped`);
  const val = (ty, i) => /\[\]$/.test(ty) ? `'{}'::${ty}` : /^(text|character)/.test(ty) ? `${words} || ${i}` : ty === 'bigint' ? `9007199254740993 + ${i}` : /int|numeric|double|real/.test(ty) ? `${i}` : ty === 'boolean' ? (i % 2 ? 'true' : 'false')
    : ty === 'date' ? `date '2026-12-01' + ${i}` : /^timestamp/.test(ty) ? `timestamptz '2026-12-01 01:02:03.456789+00' + interval '${i} day'` : ty === 'uuid' ? 'gen_random_uuid()' : /json/.test(ty) ? `jsonb_build_object('w', ${words}, 'n', 12345678901234567890.123)` : 'null';
  for (let i = 1; i <= 3; i++) {
    const use = cols.filter(c => c[3] !== 't');
    try { a.sql(`begin; set local session_replication_role = replica; insert into public.${t} (${use.map(c => '"' + c[0] + '"').join(', ')}) overriding system value values (${use.map(c => val(c[1], i)).join(', ')}); commit;`); filled++; } catch (e) { /* a check constraint: what the schema itself puts there, or the rows below, will do */ }
  }
});
ok(filled > tables.length, `made-up rows went into too few tables (${filled} rows, ${tables.length} tables)`);
/* one table over several pages and several files */
a.sql(`begin; set local session_replication_role = replica; insert into public.question_events_daily select * from jsonb_populate_recordset(null::public.question_events_daily, '[]'); 
  create table public.big_one (id bigint generated always as identity primary key, w text); insert into public.big_one (w) select repeat(md5(i::text), 20) from generate_series(1, 9000) i; delete from public.big_one where id % 7 = 0; commit;`);
b.sql('create table public.big_one (id bigint generated always as identity primary key, w text)');

/* ---------- who may read it ---------- */
const anon = t => a.sql(`begin; set local role anon; select (${t})::text; commit;`);
throws(() => anon(`backup_tables('wrong')`), /unauthorized/, 'the table list with a wrong secret');
throws(() => anon(`backup_tables(null)`), /unauthorized/, 'the table list with no secret');
throws(() => anon(`backup_page('wrong', 'changelog', 0, 10)`), /unauthorized/, 'rows with a wrong secret');
OUT.concat('pg_class', 'changelog; drop table changelog', 'nothing').forEach(t => throws(() => anon(`backup_page(${a.q(SECRET)}, ${a.q(t)}, 0, 10)`), /bad request/, `rows of ${t}`));
throws(() => anon(`backup_page(${a.q(SECRET)}, 'changelog', 0, 100000)`), /bad request/, 'too many pages at once');

/* ---------- back up, restore, compare ---------- */
gs.FILE_CHARS = 2e6; failNext = 2;
gs.backup();
const made = home().dirs.filter(d => !d.trashed);
ok(made.length === 1 && /^backup /.test(made[0].name), 'one finished backup folder');
made[0].files.forEach(f => fs.writeFileSync(path.join(tmp, f.name), f.data));
const manifest = JSON.parse(fs.readFileSync(path.join(tmp, 'manifest.json'), 'utf8'));
ok(manifest.tables.big_one.files.length > 1, 'a large table is cut into several files');
ok(JSON.stringify(Object.keys(manifest.tables)) === JSON.stringify(tables.concat('big_one').filter(t => !OUT.includes(t)).sort()), 'every table but the four left out is in the backup');
ok(!made[0].files.concat(log.map(l => blob(l, 'log'))).some(f => { const t = /gz$/.test(f.name) ? zlib.gunzipSync(f.data) : f.data; return t.includes(SECRET); }), 'the admin secret is in no file and no log line');
restore(b.sql, tmp);
const sum = t => `select count(*) || ' ' || coalesce(md5(string_agg(x, '|' order by x)), '') from (select to_jsonb(r)::text x from public.${t} r) q`;
Object.keys(manifest.tables).forEach(t => ok(a.sql(sum(t))[0][0] === b.sql(sum(t))[0][0], `${t} came back different`));
const last = Number(b.sql('select max(id) from public.big_one')[0][0]);
ok(Number(b.sql(`insert into public.big_one (w) values ('next') returning id`)[0][0]) === last + 1, 'the next id carries on after the highest one');
ok(b.sql('show session_replication_role')[0][0] === 'origin', 'triggers are back on');

/* ---------- what stops it, and what it clears away ---------- */
home().viewers = ['someone']; throws(() => gs.backup(), /is shared/, 'a folder someone else can open'); home().viewers = [];
home().access = 'ANYONE_WITH_LINK'; throws(() => gs.backup(), /is shared/, 'a folder open by link'); home().access = 'PRIVATE';
props.ADMIN_SECRET = 'wrong'; throws(() => gs.backup(), /403.*ADMIN_SECRET/, 'a wrong secret'); delete props.ADMIN_SECRET; throws(() => gs.backup(), /Add the script property/, 'no secret'); props.ADMIN_SECRET = SECRET;
home().dirs.forEach(d => { d.trashed = true; });
for (let i = 1; i <= 9; i++) home().createFolder(`backup 2020-01-0${i} 03.00`);
const mine = home().createFolder('holiday photos'), half = home().createFolder('unfinished 2020-01-01 03.00');
gs.backup();
const left = home().dirs.filter(d => !d.trashed && /^backup /.test(d.name)).map(d => d.name).sort();
ok(left.length === 8 && left[0] === 'backup 2020-01-03 03.00', `the newest 8 are kept (${left.length}, from ${left[0]})`);
ok(half.trashed && !mine.trashed, 'an unfinished copy goes, and a folder this script did not make stays');

if (problems.length) { console.error(`✗ ${problems.length} of ${checks} backup checks failed:\n  - ` + problems.join('\n  - ')); process.exit(1); }
console.log(`✓ the backup: ${checks} checks; ${manifest.rows} made-up rows of ${Object.keys(manifest.tables).length} tables saved, restored and compared`);
process.exit(0);
