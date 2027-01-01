#!/usr/bin/env node
// Puts a backup made by tools/backup/drive-backup.gs back (vault/how-to/back-up-the-database.md). The backup is student
// data: keep it outside the repo, and delete the copy when you're done. Nothing here touches the live database.
//   node tools/backup/restore.js <folder>              practice: into a throwaway PostgreSQL, every table's rows counted
//   node tools/backup/restore.js <folder> --sql <file> writes the SQL that fills a database built from supabase/schema.sql
// It prints table names and counts only, never a row.
'use strict';
const fs = require('fs'), path = require('path'), zlib = require('zlib');

/* one statement per saved answer; the text goes to PostgreSQL as it was saved, so no number loses a digit */
function statements(dir){
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'));
  if (manifest.format !== 1 || !manifest.finished) throw new Error('not a finished backup of a kind this tool knows');
  const lit = s => "'" + s.replace(/'/g, "''") + "'", names = Object.keys(manifest.tables);
  names.forEach(t => { if (!/^[a-z_][a-z0-9_]*$/.test(t)) throw new Error(`a table name that isn't one: ${JSON.stringify(t)}`); });
  const out = [
    "set session_replication_role = replica;   -- no triggers and no foreign keys while the rows go in",
    'set standard_conforming_strings = on;',
    `truncate ${names.map(t => 'public.' + t).join(', ')};`,
  ];
  names.forEach(t => manifest.tables[t].files.forEach(f => {
    if (path.basename(f) !== f) throw new Error(`a file name that isn't one: ${JSON.stringify(f)}`);
    zlib.gunzipSync(fs.readFileSync(path.join(dir, f))).toString('utf8').split('\n').filter(Boolean).forEach(line =>
      out.push(`insert into public.${t} overriding system value select * from jsonb_populate_recordset(null::public.${t}, (${lit(line)}::jsonb)->'rows');`));
  }));
  /* ids carry on after the highest one */
  out.push(`do $r$ declare c record; begin
  for c in select a.attrelid::regclass t, a.attname n, pg_get_serial_sequence(a.attrelid::regclass::text, a.attname) s
    from pg_attribute a join pg_class k on k.oid = a.attrelid
    where k.relnamespace = 'public'::regnamespace and k.relkind = 'r' and a.attnum > 0 and not a.attisdropped
      and pg_get_serial_sequence(a.attrelid::regclass::text, a.attname) is not null loop
    execute format('select setval(%L, coalesce(max(%I), 0) + 1, false) from %s', c.s, c.n, c.t);
  end loop; end $r$;`, 'set session_replication_role = default;');
  return { manifest, out };
}
/* what the saved rows hold that this schema has no column for: it would be lost without a word */
function unknown(sql, dir, manifest){
  const bad = [];
  Object.keys(manifest.tables).forEach(t => {
    const have = new Set(sql(`select column_name from information_schema.columns where table_schema = 'public' and table_name = '${t}'`).map(r => r[0]));
    if (!have.size) { bad.push(t + ' (the whole table)'); return; }
    const f = manifest.tables[t].files[0]; if (!f) return;
    const row = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(dir, f))).toString('utf8').split('\n')[0]).rows[0];
    Object.keys(row).filter(c => !have.has(c)).forEach(c => bad.push(t + '.' + c));
  });
  return bad;
}
function restore(sql, dir){
  const { manifest, out } = statements(dir), lost = unknown(sql, dir, manifest);
  if (lost.length) throw new Error('this schema has no place for: ' + lost.join(', '));
  sql('begin;\n' + out.join('\n') + '\ncommit;');
  const wrong = Object.keys(manifest.tables).filter(t => Number(sql(`select count(*) from public.${t}`)[0][0]) !== manifest.tables[t].rows);
  if (wrong.length) throw new Error('a different number of rows came back in: ' + wrong.join(', '));
  return manifest;
}
module.exports = { statements, restore };

if (require.main === module) {
  const [dir, flag, file] = process.argv.slice(2);
  if (!dir || (flag && (flag !== '--sql' || !file))) { console.error('usage: node tools/backup/restore.js <folder> [--sql <file>]'); process.exit(2); }
  const root = path.resolve(__dirname, '../..'), inside = p => !path.relative(root, path.resolve(p)).startsWith('..');
  if (inside(dir) || (file && inside(file))) { console.error('✗ keep the backup, and the SQL made from it, outside the repo: it is student data and the repo is public'); process.exit(2); }
  if (flag) { const { manifest, out } = statements(dir); fs.writeFileSync(file, out.join('\n') + '\n', { mode: 0o600 }); console.log(`✓ ${manifest.rows} rows from ${Object.keys(manifest.tables).length} tables written as SQL`); }
  else { const m = restore(require('../release/pg').throwaway('restore-practice').sql, dir); console.log(`✓ practice restore: all ${m.rows} rows of ${Object.keys(m.tables).length} tables came back (backup of ${m.started})`); process.exit(0); }
}
