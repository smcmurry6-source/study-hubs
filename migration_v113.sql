-- v113: the class database's backup (Sam, 2027-01-01: in a private Google Drive folder). Read-only: two functions that
-- hand the rows out a few pages at a time, only with the admin secret. tools/backup/drive-backup.gs, which runs in Sam's
-- own Google account, calls them; tools/backup/restore.js puts a copy back. No table or other function changes.
-- On a throwaway database: node tools/release/backup.js and node tools/release/rls.js.
set local lock_timeout = '3s';

-- The tables a backup holds, each with its size in 8 kB pages. Left out: secrets and codes that expire (visit_secret,
-- link_codes, link_attempts), and admin_cache, which the server works out again.
create or replace function public.backup_tables(p_secret text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not coalesce(sh_admin_ok(p_secret), false) then raise exception 'unauthorized' using errcode = '28000'; end if;
  return (select jsonb_agg(jsonb_build_object('t', c.relname, 'pages', pg_relation_size(c.oid) / 8192) order by c.relname)
    from pg_class c where c.relnamespace = 'public'::regnamespace and c.relkind = 'r'
      and c.relname not in ('visit_secret', 'link_codes', 'link_attempts', 'admin_cache'));
end;
$$;

-- The rows on pages p_from to p_from + p_pages - 1 of one table, read straight off those pages (no sort, no index).
create or replace function public.backup_page(p_secret text, p_table text, p_from integer, p_pages integer) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare r jsonb;
begin
  if not coalesce(sh_admin_ok(p_secret), false) then raise exception 'unauthorized' using errcode = '28000'; end if;
  if p_from < 0 or p_pages not between 1 and 500
    or not exists (select 1 from jsonb_array_elements(backup_tables(p_secret)) x where x->>'t' = p_table) then
    raise exception 'bad request' using errcode = '22023';
  end if;
  execute format('select jsonb_build_object(''n'', count(*), ''rows'', coalesce(jsonb_agg(to_jsonb(row_)), ''[]'')) from public.%I row_
    where row_.ctid >= %L::tid and row_.ctid < %L::tid', p_table, format('(%s,0)', p_from), format('(%s,0)', p_from + p_pages)) into r;
  return r;
end;
$$;

revoke all on function public.backup_tables(text), public.backup_page(text, text, integer, integer) from public, anon, authenticated;
grant execute on function public.backup_tables(text), public.backup_page(text, text, integer, integer) to anon;
