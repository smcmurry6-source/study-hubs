-- study-hubs-2 (project cvqlahxphvexsjrrygjm): the analytics database, a1 (2026-12-01).
--
-- Sam, 2026-12-01: "i want to make ... a second supabase like you suggested", then "Analytics only": the clicks and the
-- feature events move here from the class's database (thytmzsgymydbzcqdnix), which keeps answers, XP, crowns, the shop,
-- the study-time pings (they pay time crowns and drive "studying now") and question health (its report compares each
-- question's timings with the class's answers). Nothing a student earns or sees depends on this database: the widget
-- sends to it and never waits for it, and when it is slow or down the page just drops the analytics
-- (vault/reference/analytics-database.md; the task: vault/tasks/2026-11-22-sustainable-for-years.md, package 4).
--
-- The same tables, writers and readers as the class's database had (migration_v14, v37, v83, v95, v101), so the rows,
-- the windows and the admin page's numbers are the same:
--   ui_clicks             day x page x section x target: taps (no ids), kept
--   ui_click_reach        day x page x target x visitor: who tapped it, 30 days, then ui_click_reach_daily (people)
--   feature_events        day x page x kind x visitor: features used, 60 days, then feature_daily (people, n)
-- Writers (anon, as before): record_analytics (the widget's one call; question health, p_qh, still goes to the class's
-- database and is ignored here), record_clicks, record_events. Readers (the admin secret): get_click_summary,
-- get_feature_events, get_insights_features (the Insights tab's "features"), get_data_quality (this database's part).
-- Nightly: sh_retention_run (pg_cron 'sh-retention-nightly', 3:23 am Central, as on the class's database).
-- The class's database writes here in two ways, both with the key in admin_keys ('class-db'): link_visitor (a device
-- linked there moves its reach rows here, as redeem_link_code did, migration_v103) and import_rows (the one-time move of
-- the old rows, migration_v108 there). Only hashes of keys are stored here (sha256, hex); the secrets are not.
--
-- Run once on study-hubs-2 (no class traffic: any hour). Its schema is its migrations in order (this file, then every
-- later supabase/analytics/migration_a<N>.sql); tools/release/analytics.js builds them on a throwaway copy and tests them.
-- The keys go in by hand, as hashes only (vault/reference/analytics-database.md says how).

-- ---------- the tables ----------
create table if not exists public.ui_clicks (
  day date not null default ((now() at time zone 'America/Chicago')::date),
  hub text not null,
  section text not null default '',
  target text not null,
  clicks integer not null default 0,
  primary key (day, hub, section, target)
);
create table if not exists public.ui_click_reach (
  day date not null default ((now() at time zone 'America/Chicago')::date),
  hub text not null,
  target text not null,
  visitor_id text not null,
  primary key (day, hub, target, visitor_id)
);
create index if not exists ui_click_reach_visitor_idx on public.ui_click_reach (visitor_id);
create table if not exists public.ui_click_reach_daily (
  day date not null, hub text not null, target text not null,
  people int not null default 0,          -- visitors who tapped it that day (summed if a day is ever added twice)
  primary key (day, hub, target)
);
create table if not exists public.feature_events (
  day date not null default ((now() at time zone 'America/Chicago')::date),
  hub text not null,
  kind text not null,
  visitor_id text not null,
  n integer not null default 0,
  primary key (day, hub, kind, visitor_id)
);
create index if not exists feature_events_kind_idx on public.feature_events (kind, day);
create index if not exists feature_events_visitor_idx on public.feature_events (visitor_id);
create table if not exists public.feature_daily (
  day date not null,
  hub text not null,
  kind text not null,
  people integer not null,   -- distinct visitor ids that day (no ids kept)
  n bigint not null,          -- the events' summed counts
  primary key (day, hub, kind)
);
create table if not exists public.retention_runs (
  id bigserial primary key,
  ran_at timestamptz not null default now(),
  database_mb numeric,
  counts jsonb not null
);
-- the keys this database accepts, by name: their sha256 (hex), never the secret itself
--   admin     the admin page's secret (the same one the class's database checks)
--   class-db  the class's database (link_visitor, import_rows), a random key kept in its Vault
create table if not exists public.admin_keys (
  name text primary key,
  sha256 text not null check (sha256 ~ '^[0-9a-f]{64}$'),
  set_at timestamptz not null default now()
);
-- what the one-time move brought in, a row a batch (import_rows), so a batch sent twice is added once
create table if not exists public.import_batches (
  batch text primary key,
  tbl text not null,
  rows int not null,
  at timestamptz not null default now()
);

alter table public.ui_clicks enable row level security;
alter table public.ui_click_reach enable row level security;
alter table public.ui_click_reach_daily enable row level security;
alter table public.feature_events enable row level security;
alter table public.feature_daily enable row level security;
alter table public.retention_runs enable row level security;
alter table public.admin_keys enable row level security;
alter table public.import_batches enable row level security;
revoke all on public.ui_clicks, public.ui_click_reach, public.ui_click_reach_daily, public.feature_events,
  public.feature_daily, public.retention_runs, public.admin_keys, public.import_batches from public, anon, authenticated;

-- ---------- keys ----------
create or replace function public.sh_key_ok(p_name text, p_key text)
returns boolean language sql stable security definer set search_path = public as $$
  select p_key is not null and length(p_key) between 8 and 200
     and exists (select 1 from admin_keys k where k.name = p_name and k.sha256 = encode(sha256(convert_to(p_key, 'UTF8')), 'hex'));
$$;
create or replace function public.sh_admin_ok(p_secret text)
returns boolean language sql stable security definer set search_path = public as $$ select sh_key_ok('admin', p_secret); $$;
revoke all on function public.sh_key_ok(text, text), public.sh_admin_ok(text) from public, anon, authenticated;

-- ---------- the writers (migration_v14's record_clicks, v37's record_events, v82's one call) ----------
create or replace function public.record_clicks(p_hub text, p_visitor text, p_items jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare it jsonb; s text; t text; n int; k int := 0;
begin
  if p_hub is null or length(p_hub) > 40 or jsonb_typeof(p_items) is distinct from 'array' then return; end if;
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
-- the widget's one call (widget/v3.js, shAnalytics): the same arguments as on the class's database; question health
-- (p_qh) is the class's database's and is ignored here
create or replace function public.record_analytics(p_hub text, p_visitor text, p_visit text default null,
  p_qh jsonb default null, p_clicks jsonb default null, p_events jsonb default null)
returns void language plpgsql security definer set search_path = public as $$
begin
  if jsonb_typeof(p_clicks) = 'array' and jsonb_array_length(p_clicks) > 0 then perform record_clicks(p_hub, p_visitor, p_clicks); end if;
  if jsonb_typeof(p_events) = 'array' and jsonb_array_length(p_events) > 0 then perform record_events(p_hub, p_visitor, p_events); end if;
end;
$$;
revoke all on function public.record_clicks(text, text, jsonb), public.record_events(text, text, jsonb),
  public.record_analytics(text, text, text, jsonb, jsonb, jsonb) from public;
grant execute on function public.record_clicks(text, text, jsonb), public.record_events(text, text, jsonb),
  public.record_analytics(text, text, text, jsonb, jsonb, jsonb) to anon, authenticated;

-- ---------- from the class's database ----------
-- a device linked there (visitor_links, redeem_link_code): its reach and feature rows move to the id it was linked to,
-- so one person counts once (as v103 did for ui_click_reach); called by a trigger on the class's database (v108)
create or replace function public.link_visitor(p_key text, p_alias text, p_primary text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not sh_key_ok('class-db', p_key) then raise exception 'unauthorized' using errcode = '28000'; end if;
  if p_alias is null or p_primary is null or p_alias = p_primary or length(p_alias) > 80 or length(p_primary) > 80 then return; end if;
  insert into ui_click_reach (day, hub, target, visitor_id) select day, hub, target, p_primary from ui_click_reach where visitor_id = p_alias on conflict do nothing;
  delete from ui_click_reach where visitor_id = p_alias;
  insert into feature_events (day, hub, kind, visitor_id, n) select day, hub, kind, p_primary, n from feature_events where visitor_id = p_alias
    on conflict (day, hub, kind, visitor_id) do update set n = least(feature_events.n + excluded.n, 1000000);
  delete from feature_events where visitor_id = p_alias;
end;
$$;
-- the one-time move of the old rows (v108 on the class's database sends them a batch at a time with pg_net): each table's
-- rows are added the way its writer adds them (counts summed, a person's row once), and a batch id is taken once, so a
-- batch sent twice is not counted twice. The class's database deletes what it sent only after this answered.
create or replace function public.import_rows(p_key text, p_batch text, p_table text, p_rows jsonb)
returns int language plpgsql security definer set search_path = public as $$
declare n int := 0;
begin
  if not sh_key_ok('class-db', p_key) then raise exception 'unauthorized' using errcode = '28000'; end if;
  if p_batch is null or length(p_batch) > 80 or jsonb_typeof(p_rows) is distinct from 'array' then raise exception 'bad batch'; end if;
  if exists (select 1 from import_batches where batch = p_batch) then return (select rows from import_batches where batch = p_batch); end if;
  if p_table = 'ui_clicks' then
    insert into ui_clicks (day, hub, section, target, clicks)
      select r.day, r.hub, coalesce(r.section, ''), r.target, sum(r.clicks) from jsonb_to_recordset(p_rows) as r(day date, hub text, section text, target text, clicks int)
      group by 1, 2, 3, 4
      on conflict (day, hub, section, target) do update set clicks = ui_clicks.clicks + excluded.clicks;
  elsif p_table = 'ui_click_reach' then
    insert into ui_click_reach (day, hub, target, visitor_id)
      select r.day, r.hub, r.target, r.visitor_id from jsonb_to_recordset(p_rows) as r(day date, hub text, target text, visitor_id text)
      on conflict do nothing;
  elsif p_table = 'ui_click_reach_daily' then
    insert into ui_click_reach_daily (day, hub, target, people)
      select r.day, r.hub, r.target, sum(r.people) from jsonb_to_recordset(p_rows) as r(day date, hub text, target text, people int) group by 1, 2, 3
      on conflict (day, hub, target) do update set people = ui_click_reach_daily.people + excluded.people;
  elsif p_table = 'feature_events' then
    insert into feature_events (day, hub, kind, visitor_id, n)
      select r.day, r.hub, r.kind, r.visitor_id, sum(r.n) from jsonb_to_recordset(p_rows) as r(day date, hub text, kind text, visitor_id text, n int) group by 1, 2, 3, 4
      on conflict (day, hub, kind, visitor_id) do update set n = least(feature_events.n + excluded.n, 1000000);
  elsif p_table = 'feature_daily' then
    insert into feature_daily (day, hub, kind, people, n)
      select r.day, r.hub, r.kind, sum(r.people), sum(r.n) from jsonb_to_recordset(p_rows) as r(day date, hub text, kind text, people int, n bigint) group by 1, 2, 3
      on conflict (day, hub, kind) do update set people = feature_daily.people + excluded.people, n = feature_daily.n + excluded.n;
  else raise exception 'unknown table %', p_table;
  end if;
  n := jsonb_array_length(p_rows);
  insert into import_batches (batch, tbl, rows) values (p_batch, p_table, n);
  return n;
end;
$$;
revoke all on function public.link_visitor(text, text, text), public.import_rows(text, text, text, jsonb) from public;
grant execute on function public.link_visitor(text, text, text), public.import_rows(text, text, text, jsonb) to anon, authenticated;

-- ---------- the readers (migration_v83's, without the class database's cache: nothing else runs here) ----------
create or replace function public.sh_admin_days(p_days integer, p_default integer)
returns integer language sql immutable set search_path = public as $$ select greatest(1, least(coalesce(p_days, p_default), 365)) $$;
create or replace function public.sh_click_summary(p_days integer, p_hub text)
returns jsonb language plpgsql stable set search_path = public as $$
begin
  return (select coalesce(jsonb_agg(to_jsonb(x) order by x.clicks desc), '[]'::jsonb) from (
    with c as (
      select c.hub, c.section, c.target, sum(c.clicks)::bigint as clicks from ui_clicks c
      where c.day > (now() at time zone 'America/Chicago')::date - p_days
        and (p_hub is null or c.hub = p_hub)
      group by 1, 2, 3
    ), r as (
      select r.hub, r.target, count(distinct r.visitor_id)::bigint as people from ui_click_reach r
      where r.day > (now() at time zone 'America/Chicago')::date - p_days
        and (p_hub is null or r.hub = p_hub)
      group by 1, 2
    )
    select c.hub, c.section, c.target, c.clicks, coalesce(r.people, 0) as people from c left join r on r.hub = c.hub and r.target = c.target
    order by c.clicks desc limit 1000) x);
end;
$$;
create or replace function public.sh_feature_events(p_days integer, p_hub text)
returns jsonb language plpgsql stable set search_path = public as $$
begin
  return (select coalesce(jsonb_agg(to_jsonb(x) order by x.people desc, x.total desc), '[]'::jsonb) from (
    select e.hub, e.kind, count(distinct e.visitor_id)::bigint as people, sum(e.n)::bigint as total,
      count(distinct e.day)::bigint as days, max(e.day) as last_day
    from feature_events e
    where e.day > (now() at time zone 'America/Chicago')::date - p_days
      and (p_hub is null or e.hub = p_hub)
    group by e.hub, e.kind order by 3 desc, 4 desc limit 2000) x);
end;
$$;
create or replace function public.get_click_summary(p_secret text, p_days integer default 14, p_hub text default null)
returns table(hub text, section text, target text, clicks bigint, people bigint)
language plpgsql security definer set search_path = public as $$
begin
  if not sh_admin_ok(p_secret) then raise exception 'unauthorized' using errcode = '28000'; end if;
  return query select x.hub, x.section, x.target, x.clicks, x.people
    from jsonb_to_recordset(sh_click_summary(sh_admin_days(p_days, 14), p_hub)) as x(hub text, section text, target text, clicks bigint, people bigint);
end;
$$;
create or replace function public.get_feature_events(p_secret text, p_days integer default 30, p_hub text default null)
returns table(hub text, kind text, people bigint, total bigint, days bigint, last_day date)
language plpgsql security definer set search_path = public as $$
begin
  if not sh_admin_ok(p_secret) then raise exception 'unauthorized' using errcode = '28000'; end if;
  return query select x.hub, x.kind, x.people, x.total, x.days, x.last_day
    from jsonb_to_recordset(sh_feature_events(sh_admin_days(p_days, 30), p_hub)) as x(hub text, kind text, people bigint, total bigint, days bigint, last_day date);
end;
$$;
-- the Insights tab's "features" (sh_insights' features part, migration_v101, word for word): per hub, how many people used
-- each feature in the raw rows (the last 60 days)
create or replace function public.get_insights_features(p_secret text)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not sh_admin_ok(p_secret) then raise exception 'unauthorized' using errcode = '28000'; end if;
  return coalesce((select jsonb_agg(to_jsonb(x) order by x.hub) from (
    select hub, min(day) as since,
      count(distinct visitor_id) filter (where kind = 'view') as viewers,
      count(distinct visitor_id) filter (where kind like 'fig-seen:%') as fig_seen,
      count(distinct visitor_id) filter (where kind like 'fig:%' or kind like 'fig-part:%') as fig_used,
      count(distinct visitor_id) filter (where kind ~ '^pod:[^:]+:play$') as pod_play,
      count(distinct visitor_id) filter (where kind ~ '^pod:[^:]+:q2$') as pod_half,
      count(distinct visitor_id) filter (where kind ~ '^pod:[^:]+:q4$') as pod_end,
      count(distinct visitor_id) filter (where kind = 'tts:secs') as listen_people,
      coalesce(sum(n) filter (where kind = 'tts:secs'), 0) / 60 as listen_mins,
      count(distinct visitor_id) filter (where kind = 'pin:add') as pinners,
      count(distinct visitor_id) filter (where kind like 'hl:%') as highlighters,
      count(distinct visitor_id) filter (where kind = 'mmap:open') as mind_maps,
      count(distinct visitor_id) filter (where kind = 'notes-jump:shown') as find_in_notes,
      count(distinct visitor_id) filter (where kind ~ '^tour(-hub)?:prompt$') as tour_prompted,
      count(distinct visitor_id) filter (where kind ~ '^tour(-hub)?:start$') as tour_started,
      count(distinct visitor_id) filter (where kind ~ '^tour(-hub)?:done$') as tour_done,
      count(distinct visitor_id) filter (where kind ~ '^tour(-hub)?:decline$') as tour_declined,
      count(distinct visitor_id) filter (where kind like 'state:%') as settings_people,
      count(distinct visitor_id) filter (where kind in ('state:pet=off', 'state:pet=dash')) as pet_off,
      count(distinct visitor_id) filter (where kind = 'state:fx=off') as fx_off,
      count(distinct visitor_id) filter (where kind = 'state:eggs=off') as eggs_off
    from feature_events where hub <> '' and hub !~ '^zz-' group by hub) x), '[]'::jsonb);
end;
$$;
-- the Insights tab's data-quality parts that read these tables (sh_data_quality, migration_v96), and this database's
-- own size and nightly run; the admin page puts them in place of the class database's (now empty) ones
create or replace function public.get_data_quality(p_secret text)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not sh_admin_ok(p_secret) then raise exception 'unauthorized' using errcode = '28000'; end if;
  return jsonb_build_object(
    'generated_at', now(),
    'last_write', jsonb_build_object(
      'ui_clicks', (select max(day) from ui_clicks),
      'feature_events', (select max(day) from feature_events where hub !~ '^zz-')),
    'test_rows', jsonb_build_object(
      'feature_events', (select count(*) from feature_events where hub = '' or hub ~ '^zz-'),
      'ui_clicks', (select count(*) from ui_clicks where hub = '' or hub ~ '^zz-')),
    'event_families', coalesce((select jsonb_agg(jsonb_build_object('family', x.f, 'first_day', x.first_day,
        'last_day', x.last_day, 'people', x.people, 'kinds', x.kinds) order by x.first_day desc, x.f) from (
      select split_part(split_part(kind, ':', 1), '=', 1) as f, min(day) as first_day, max(day) as last_day,
        count(distinct visitor_id) as people, count(distinct kind) as kinds
      from feature_events where hub <> '' and hub !~ '^zz-' group by 1) x), '[]'::jsonb),
    'database_mb', round(pg_database_size(current_database()) / 1048576.0, 1),
    'retention', (select jsonb_build_object('ran_at', r.ran_at, 'counts', r.counts) from retention_runs r order by r.id desc limit 1));
end;
$$;
revoke all on function public.sh_admin_days(integer, integer), public.sh_click_summary(integer, text), public.sh_feature_events(integer, text) from public, anon, authenticated;
revoke all on function public.get_click_summary(text, integer, text), public.get_feature_events(text, integer, text),
  public.get_insights_features(text), public.get_data_quality(text) from public;
grant execute on function public.get_click_summary(text, integer, text), public.get_feature_events(text, integer, text),
  public.get_insights_features(text), public.get_data_quality(text) to anon, authenticated;

-- ---------- the nightly job (sh_retention_run's click and event parts, migration_v95/v101: the same windows) ----------
create or replace function public.sh_retention_run(p_apply boolean default false)
returns jsonb language plpgsql set search_path = public as $$
declare
  c jsonb := '{}'::jsonb;
  k bigint;
  cut_reach date := current_date - 30;                  -- v95: 30 days (Sam, 2026-11-22), was 90
  cut_events date := current_date - 60;                 -- v95: 60 days (Sam, 2026-11-22), was 180
begin
  -- who tapped what, older than 30 days: day x page x target with people counts, then the per-person rows go
  -- (ui_clicks keeps the counts, with no ids)
  if p_apply then
    insert into ui_click_reach_daily (day, hub, target, people)
      select day, hub, target, count(*) from ui_click_reach          -- one row per visitor (the primary key)
      where day < cut_reach and hub <> '' and hub !~ '^zz-' group by 1, 2, 3
      on conflict (day, hub, target) do update set people = ui_click_reach_daily.people + excluded.people;
    delete from ui_click_reach where day < cut_reach or hub = '' or hub ~ '^zz-'; get diagnostics k = row_count;
  else select count(*) into k from ui_click_reach where day < cut_reach or hub = '' or hub ~ '^zz-'; end if;
  c := c || jsonb_build_object('ui_click_reach', k);

  -- feature events older than 60 days: day x page x kind with people counts, then the per-person rows go
  if p_apply then
    insert into feature_daily (day, hub, kind, people, n)
      select day, hub, kind, count(distinct visitor_id), sum(n) from feature_events
      where day < cut_events and hub <> '' and hub !~ '^zz-' group by 1, 2, 3
      on conflict (day, hub, kind) do update set people = feature_daily.people + excluded.people, n = feature_daily.n + excluded.n;
    delete from feature_events where day < cut_events or hub = '' or hub ~ '^zz-'; get diagnostics k = row_count;
  else select count(*) into k from feature_events where day < cut_events or hub = '' or hub ~ '^zz-'; end if;
  c := c || jsonb_build_object('feature_events', k);

  -- test hubs and blank hubs
  if p_apply then delete from ui_clicks where hub = '' or hub ~ '^zz-'; get diagnostics k = row_count; c := c || jsonb_build_object('ui_clicks_test', k);
  else c := c || jsonb_build_object('ui_clicks_test', (select count(*) from ui_clicks where hub = '' or hub ~ '^zz-')); end if;

  -- the move's batch ids, once the move is long done
  if p_apply then delete from import_batches where at < now() - interval '90 days'; end if;

  if p_apply then
    insert into retention_runs (database_mb, counts) values (round(pg_database_size(current_database()) / 1048576.0, 1), c);
    delete from retention_runs where ran_at < now() - interval '400 days';
  end if;
  return jsonb_build_object('applied', p_apply, 'counts', c, 'cutoffs', jsonb_build_object('ui_click_reach', cut_reach, 'feature_events', cut_events));
end;
$$;
revoke all on function public.sh_retention_run(boolean) from public, anon, authenticated;

do $cron$
begin
  if exists (select 1 from pg_available_extensions where name = 'pg_cron') then
    create extension if not exists pg_cron;
    perform cron.unschedule(jobid) from cron.job where jobname = 'sh-retention-nightly';
    perform cron.schedule('sh-retention-nightly', '23 9 * * *', 'select public.sh_retention_run(true)');
  end if;
end;
$cron$;
