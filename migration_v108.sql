-- migration_v108 (2026-12-01): clicks and feature events move to the analytics database, study-hubs-2
-- (cvqlahxphvexsjrrygjm; its schema is supabase/analytics/, how it fits: vault/reference/analytics-database.md). Sam,
-- 2026-12-01: "a second supabase like you suggested", analytics only (the sustainability task's package 4). The class's
-- database keeps everything a page needs to work (answers, XP, crowns, pings, question health); the rows only the admin
-- page and the lessons audit read (ui_clicks, ui_click_reach and its daily totals, feature_events and feature_daily,
-- about 50 MB on 2026-12-01) go to a second free database with room for years.
--
-- What it does:
--   1. pg_net (requests from the database that don't make the caller wait) and the class database's key for study-hubs-2,
--      made here in Vault (analytics_class_db_key) and never read out: its sha256 goes into study-hubs-2's admin_keys as
--      'class-db', by hand (the reference note says how);
--   2. record_clicks and record_events send what a page gives them on to study-hubs-2 and keep nothing here. A page that is
--      new sends them there itself (widget/v3.js, widget/dash.js); these are for a page still cached from before. Question
--      health (record_qh, and record_analytics's p_qh) stays here: its report reads the answers. Without pg_net (the throwaway
--      copies the database suites build) they write here as before;
--   3. a device linked here (visitor_links) is linked there too (link_visitor), so one person counts once there;
--   4. the old rows move by themselves: sh_analytics_move, every minute (the sh-analytics-move pg_cron job), sends them a
--      (table, day, hub) at a time to study-hubs-2's import_rows, only between 1:00 and 3:05 am Central (the retention job
--      runs at 3:23 and rolls old rows into the daily tables), and deletes a batch here only once study-hubs-2 has answered
--      200 (import_rows takes a batch id once, so one sent twice counts once). When nothing is left it truncates the five
--      tables (each checked empty first: that gives their space back) and takes its own job off. analytics_moves logs every
--      batch: `select tbl, count(*), count(done_at), sum(rows) from analytics_moves group by 1`.
-- The readers here (get_click_summary, get_feature_events, sh_insights' features, sh_data_quality's parts, sh_admin_cache's
-- clicks and features, sh_retention_run's steps) stay and read the empty tables: the admin page reads study-hubs-2 for them.
--
-- Apply it any time (nothing here rewrites a table; the move waits for the night by itself), then put the key's hash on
-- study-hubs-2 before 1 am. A batch study-hubs-2 refused is tried again, up to 6 times; after a fix,
-- `update analytics_moves set tries = 0 where done_at is null` sends them again.

-- ====================================================================== 1. pg_net and the key
do $net$
begin
  if exists (select 1 from pg_available_extensions where name = 'pg_net') then
    create extension if not exists pg_net;
  end if;
  if to_regnamespace('vault') is not null then  -- its own step: a query naming vault.secrets is planned whole, even after a false test
    if not exists (select 1 from vault.secrets where name = 'analytics_class_db_key') then
      perform vault.create_secret(replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''), 'analytics_class_db_key',
        'The class database''s key for study-hubs-2 (link_visitor, import_rows): migration_v108. Only its sha256 is ever copied out.');
    end if;
  end if;
end;
$net$;

-- study-hubs-2's address and its publishable key (public, like this database's: the widget carries the same one). A call
-- goes out through pg_net, so the caller never waits on it; true when it went (or was lost: analytics never errors, and
-- once pg_net is in nothing is kept here), false when there is no pg_net (the caller keeps the rows here, as before).
create or replace function public.sh_analytics_post(p_fn text, p_body jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if to_regnamespace('net') is null then return false; end if;
  perform net.http_post(url := 'https://cvqlahxphvexsjrrygjm.supabase.co/rest/v1/rpc/' || p_fn, body := p_body,
    headers := jsonb_build_object('apikey', 'sb_publishable_R_TUtbycqGxrzI8XG2zu2g_JHkbd85F', 'Content-Type', 'application/json'),
    timeout_milliseconds := 10000);
  return true;
exception when others then return true;
end;
$$;
revoke all on function public.sh_analytics_post(text, jsonb) from public, anon, authenticated;

-- ====================================================================== 2. the writers (migration_v14's, v37's)
-- what goes on is what the old bodies would have taken (80 clicks, 40 events, each field cut to its length), so a call
-- can't queue a large request
create or replace function public.record_clicks(p_hub text, p_visitor text, p_items jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare it jsonb; s text; t text; n int; k int := 0;
begin
  if p_hub is null or length(p_hub) > 40 or jsonb_typeof(p_items) is distinct from 'array' then return; end if;
  if sh_analytics_post('record_clicks', jsonb_build_object('p_hub', p_hub,
       'p_visitor', case when length(p_visitor) between 1 and 80 then p_visitor end,
       'p_items', (select coalesce(jsonb_agg(jsonb_build_object('s', left(coalesce(e->>'s', ''), 80), 't', left(coalesce(e->>'t', ''), 80),
                     'n', left(coalesce(e->>'n', '1'), 12)) order by i), '[]'::jsonb)
                   from jsonb_array_elements(p_items) with ordinality a(e, i) where i <= 80 and jsonb_typeof(e) = 'object'))) then
    return;
  end if;
  for it in select * from jsonb_array_elements(p_items) loop
    k := k + 1; exit when k > 80;
    s := left(coalesce(it->>'s', ''), 80);
    t := left(coalesce(it->>'t', ''), 80);
    n := least(greatest(coalesce((it->>'n')::int, 1), 1), 50);
    continue when t = '';
    insert into ui_clicks (hub, section, target, clicks) values (p_hub, s, t, n)
      on conflict (day, hub, section, target) do update set clicks = ui_clicks.clicks + excluded.clicks;
    if p_visitor is not null and length(p_visitor) between 1 and 80 then
      insert into ui_click_reach (hub, target, visitor_id) values (p_hub, t, p_visitor) on conflict do nothing;
    end if;
  end loop;
exception when others then return;  -- analytics must never surface an error to a student
end;
$$;

create or replace function public.record_events(p_hub text, p_visitor text, p_items jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare it jsonb; k text; n int; c int := 0;
begin
  if p_hub is null or p_hub !~ '^[a-z0-9-]{1,40}$' or p_visitor is null or length(p_visitor) not between 8 and 80
     or jsonb_typeof(p_items) is distinct from 'array' then return; end if;
  if sh_analytics_post('record_events', jsonb_build_object('p_hub', p_hub, 'p_visitor', p_visitor,
       'p_items', (select coalesce(jsonb_agg(jsonb_build_object('k', left(coalesce(e->>'k', ''), 64), 'n', left(coalesce(e->>'n', '1'), 12)) order by i), '[]'::jsonb)
                   from jsonb_array_elements(p_items) with ordinality a(e, i) where i <= 40 and jsonb_typeof(e) = 'object'))) then
    return;
  end if;
  for it in select * from jsonb_array_elements(p_items) loop
    c := c + 1; exit when c > 40;
    k := lower(coalesce(it->>'k', ''));
    continue when k !~ '^[a-z0-9][a-z0-9:=_.+-]{0,63}$';
    n := least(greatest(coalesce((it->>'n')::numeric, 1), 1), 3600)::int;  -- seconds of listening come in chunks
    insert into feature_events (hub, kind, visitor_id, n) values (p_hub, k, p_visitor, n)
      on conflict (day, hub, kind, visitor_id) do update set n = least(feature_events.n + excluded.n, 1000000);
  end loop;
exception when others then return;  -- analytics must never surface an error to a student
end;
$$;
grant execute on function public.record_clicks(text, text, jsonb), public.record_events(text, text, jsonb) to anon, authenticated;

-- ====================================================================== 3. Link my devices
create or replace function public.sh_analytics_on_link()
returns trigger language plpgsql security definer set search_path = public as $$
declare k text;
begin
  if new.alias_id is distinct from new.primary_id and to_regnamespace('net') is not null and to_regnamespace('vault') is not null then
    select s.decrypted_secret into k from vault.decrypted_secrets s where s.name = 'analytics_class_db_key';
    if k is not null then perform sh_analytics_post('link_visitor', jsonb_build_object('p_key', k, 'p_alias', new.alias_id, 'p_primary', new.primary_id)); end if;
  end if;
  return null;
exception when others then return null;  -- a link never fails because of analytics
end;
$$;
revoke all on function public.sh_analytics_on_link() from public, anon, authenticated;
drop trigger if exists visitor_links_analytics on public.visitor_links;
create trigger visitor_links_analytics after insert or update of primary_id on public.visitor_links
  for each row execute function public.sh_analytics_on_link();

-- ====================================================================== 4. the move
-- one row a batch: a (table, day, hub), cut into k parts by a hash of each row's key when it has more than 2,000 rows
create table if not exists public.analytics_moves (
  id bigserial primary key,
  tbl text not null,
  day date not null,
  hub text not null,
  k int not null,
  i int not null,
  rows int,
  request_id bigint,
  sent_at timestamptz,
  done_at timestamptz,
  tries int not null default 0,
  last_error text,
  created_at timestamptz not null default now()
);
create index if not exists analytics_moves_open on public.analytics_moves (tbl, day, hub) where done_at is null;
alter table public.analytics_moves enable row level security;
revoke all on public.analytics_moves from public, anon, authenticated;

-- the text each table's rows are cut into parts by (the rest of its primary key)
create or replace function public.sh_analytics_key(p_tbl text)
returns text language sql immutable set search_path = public as $$
  select case p_tbl when 'ui_clicks' then 'section || ''|'' || target' when 'ui_click_reach' then 'target || ''|'' || visitor_id'
    when 'ui_click_reach_daily' then 'target' when 'feature_events' then 'kind || ''|'' || visitor_id' when 'feature_daily' then 'kind' end
$$;
revoke all on function public.sh_analytics_key(text) from public, anon, authenticated;

-- p_max batches sent a run; p_force sends at any hour (the test, tools/release/analytics.js)
create or replace function public.sh_analytics_move(p_max integer default 12, p_force boolean default false)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  m record; g record; resp record; t text; body jsonb; n int; rid bigint; ck text; left_rows bigint;
  sent int := 0; done int := 0; failed int := 0; queued int := 0;
  open_window boolean := p_force or ((now() at time zone 'America/Chicago')::time >= '01:00' and (now() at time zone 'America/Chicago')::time < '03:05');
  tbls text[] := array['ui_click_reach_daily', 'feature_daily', 'ui_clicks', 'ui_click_reach', 'feature_events'];
  part text := ' where day = $1 and hub = $2 and ((hashtext(%s)::bigint & 2147483647) %% $3) = $4';
begin
  if to_regnamespace('net') is null or to_regnamespace('vault') is null then return jsonb_build_object('skipped', 'no pg_net or Vault here'); end if;
  if not pg_try_advisory_xact_lock(108108) then return jsonb_build_object('skipped', 'already running'); end if;
  select s.decrypted_secret into ck from vault.decrypted_secrets s where s.name = 'analytics_class_db_key';
  if ck is null then return jsonb_build_object('skipped', 'no analytics_class_db_key in Vault'); end if;

  -- 1. study-hubs-2's answers: a 200 deletes the batch here, anything else sends it again
  for m in select * from analytics_moves where request_id is not null and done_at is null order by id loop
    select r.status_code, r.error_msg into resp from net._http_response r where r.id = m.request_id;
    if not found then
      if m.sent_at < now() - interval '15 minutes' then update analytics_moves set request_id = null, last_error = 'no answer' where id = m.id; failed := failed + 1; end if;
      continue;
    end if;
    if resp.status_code = 200 then
      execute format('delete from %I' || part, m.tbl, sh_analytics_key(m.tbl)) using m.day, m.hub, m.k, m.i;
      update analytics_moves set done_at = now() where id = m.id;
      done := done + 1;
    else
      update analytics_moves set request_id = null, last_error = left(coalesce(resp.status_code::text, 'no status') || ' ' || coalesce(resp.error_msg, ''), 300) where id = m.id;
      failed := failed + 1;
    end if;
  end loop;

  if open_window then
    -- 2. what is still here and in no open batch (rows the retention job put in a daily table after its day went are a new batch)
    foreach t in array tbls loop
      for g in execute format('select day, hub, count(*)::int as n from %I x where not exists (select 1 from analytics_moves m
          where m.tbl = %L and m.day = x.day and m.hub = x.hub and m.done_at is null) group by 1, 2 order by 1, 2', t, t) loop
        insert into analytics_moves (tbl, day, hub, k, i)
          select t, g.day, g.hub, ceil(g.n / 2000.0)::int, s from generate_series(0, ceil(g.n / 2000.0)::int - 1) s;
        queued := queued + 1;
      end loop;
    end loop;

    -- 3. send, oldest first, at most 40 waiting for an answer
    for m in select * from analytics_moves where request_id is null and done_at is null and tries < 6 order by id
        limit greatest(0, least(p_max, 40 - (select count(*) from analytics_moves where request_id is not null and done_at is null))) loop
      execute format('select coalesce(jsonb_agg(to_jsonb(x)), ''[]''::jsonb), count(*)::int from %I x' || part, m.tbl, sh_analytics_key(m.tbl))
        into body, n using m.day, m.hub, m.k, m.i;
      if n = 0 then update analytics_moves set done_at = now(), rows = 0 where id = m.id; continue; end if;
      rid := net.http_post(url := 'https://cvqlahxphvexsjrrygjm.supabase.co/rest/v1/rpc/import_rows',
        body := jsonb_build_object('p_key', ck, 'p_batch', 'mv-' || m.id, 'p_table', m.tbl, 'p_rows', body),
        headers := jsonb_build_object('apikey', 'sb_publishable_R_TUtbycqGxrzI8XG2zu2g_JHkbd85F', 'Content-Type', 'application/json'),
        timeout_milliseconds := 30000);
      update analytics_moves set request_id = rid, sent_at = now(), rows = n, tries = tries + 1 where id = m.id;
      sent := sent + 1;
    end loop;

    -- 4. nothing left: give the space back and stop
    if not exists (select 1 from analytics_moves where done_at is null) then
      begin  -- its own step: a lock it can't get waits for the next run without undoing this one's deletes
        perform set_config('lock_timeout', '3000', true);
        lock table ui_clicks, ui_click_reach, ui_click_reach_daily, feature_events, feature_daily in access exclusive mode;
        select (select count(*) from ui_clicks) + (select count(*) from ui_click_reach) + (select count(*) from ui_click_reach_daily)
          + (select count(*) from feature_events) + (select count(*) from feature_daily) into left_rows;
        if left_rows = 0 then
          truncate ui_clicks, ui_click_reach, ui_click_reach_daily, feature_events, feature_daily;
          if to_regnamespace('cron') is not null then perform cron.unschedule(jobid) from cron.job where jobname = 'sh-analytics-move'; end if;
          return jsonb_build_object('finished', true, 'batches', (select count(*) from analytics_moves), 'rows', (select coalesce(sum(rows), 0) from analytics_moves));
        end if;
      exception when lock_not_available then null;
      end;
    end if;
  end if;
  return jsonb_build_object('window', open_window, 'answered', done, 'failed', failed, 'queued', queued, 'sent', sent,
    'open', (select count(*) from analytics_moves where done_at is null));
end;
$$;
revoke all on function public.sh_analytics_move(integer, boolean) from public, anon, authenticated;

do $cron$
begin
  if exists (select 1 from pg_available_extensions where name = 'pg_cron') and to_regnamespace('net') is not null then
    create extension if not exists pg_cron;
    perform cron.unschedule(jobid) from cron.job where jobname = 'sh-analytics-move';
    perform cron.schedule('sh-analytics-move', '* * * * *', 'set statement_timeout = ''60s''; select public.sh_analytics_move()');
  end if;
end;
$cron$;
