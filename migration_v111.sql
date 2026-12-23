-- v111 (2026-12-23): Deep Pocket's server (docs/boards/game/TECH.md, brief DP-03): the save, the weekly challenge, the class
-- boss, visits and gifts. Nothing is added to the answer save, and no function that exists is replaced.
--
--   1. game_saves: one save a person, with a number (n) that goes up. put_game_save writes only over the number the page last
--      read; otherwise it hands back what is there, and the page puts the two together and tries again
--      (src/boards/pocket/save.js, the only place that knows how). So two devices never overwrite each other.
--      Link my devices: the second device's save waits in `joined` until a page has put it together with the first.
--   2. game_weeks, game_week_scores: the week's patient and its 16 question ids, kept when the week opens, so a merge on
--      Wednesday changes nothing. The ids are told only once you start. Your first answer to each after starting is the one that
--      counts, read from the answers the hub already recorded; the page sends only the tiebreak.
--   3. game_bosses: a month's class boss. One right answer in the boards hub, one health. Counted from the answers already
--      stored, only the new ones each time. Its health comes from the class's own last four weeks.
--   4. game_gifts: which of twelve gifts was left on whose doorstep.
--   5. sh_game_tick, by pg_cron every 5 minutes: the boss's count, a new week, and each night the old rows (gifts after 90
--      days; a week's scores after a year, leaving how many finished and their mean).
--
-- Classmates see each other only by a chosen name (visitor_names) and the visit key Timmy's place uses, never an id.
-- What a page saves is that page's word: money and rooms in the game buy nothing outside it.
--
-- Applying it: five new tables, new functions, a trigger and a job; nothing is read or rewritten.

set local lock_timeout = '3s';

-- ====================================================================== 1. the save
create table if not exists public.game_saves (
  visitor_id text primary key,
  save jsonb not null,
  n integer not null default 1,
  joined jsonb not null default '[]'::jsonb,     -- saves from linked devices, waiting to be put together with this one
  at timestamptz not null default now()
);
alter table public.game_saves enable row level security;
revoke all on public.game_saves from public, anon, authenticated;

-- the id that remains when devices are linked; null for no id or a bad one
create or replace function public.sh_game_me(p_visitor text)
returns text language plpgsql stable security definer set search_path = public as $$
begin
  if p_visitor is null or length(p_visitor) not between 1 and 80 then return null; end if;
  return coalesce((select l.primary_id from visitor_links l where l.alias_id = p_visitor), p_visitor);
end;
$$;

create or replace function public.get_game_save(p_visitor text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare me text := sh_game_me(p_visitor); g public.game_saves;
begin
  if me is null then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
  select * into g from game_saves where visitor_id = me;
  if not found then return jsonb_build_object('ok', true, 'n', 0, 'save', null, 'joined', '[]'::jsonb); end if;
  return jsonb_build_object('ok', true, 'n', g.n, 'save', g.save, 'joined', g.joined);
end;
$$;

-- p_n: the number the page last read (0: there was none). Errors: bad, big, new (nobody who has never answered a question
-- has anything to save), and behind, which comes with what is there now.
create or replace function public.put_game_save(p_visitor text, p_save jsonb, p_n integer)
returns jsonb language plpgsql security definer set search_path = public as $$
declare me text := sh_game_me(p_visitor); got integer;
begin
  if me is null or p_n is null or p_save is null or jsonb_typeof(p_save) <> 'object' or coalesce(jsonb_typeof(p_save->'v'), '') <> 'number' then
    return jsonb_build_object('ok', false, 'error', 'bad'); end if;
  -- the game keeps itself under 24 KB (tools/ci/game-save.test.js); written out here it is a little longer
  if octet_length(p_save::text) > 32768 then return jsonb_build_object('ok', false, 'error', 'big'); end if;
  if p_n = 0 then
    if not exists (select 1 from xp_visitors x where x.visitor_id = me) then return jsonb_build_object('ok', false, 'error', 'new'); end if;
    insert into game_saves (visitor_id, save) values (me, p_save) on conflict (visitor_id) do nothing returning n into got;
  else
    update game_saves set save = p_save, n = n + 1, joined = '[]'::jsonb, at = now() where visitor_id = me and n = p_n returning n into got;
  end if;
  if got is null then return get_game_save(me) || jsonb_build_object('ok', false, 'error', 'behind'); end if;
  return jsonb_build_object('ok', true, 'n', got);
end;
$$;

-- ====================================================================== 2. the weekly challenge
create table if not exists public.game_weeks (
  week date primary key,                         -- its Monday (Central)
  seed integer not null,
  region text not null,
  kit text not null,
  mood text not null,
  qids text[] not null,
  people integer,                                -- after a year: how many finished, and their mean percent
  mean numeric
);
create table if not exists public.game_week_scores (
  week date not null references public.game_weeks (week),
  visitor_id text not null,
  started_at timestamptz not null default now(),
  done_at timestamptz,
  right_n integer,
  total_n integer,
  sure integer check (sure between 0 and 100),   -- how well "I'm sure" matched, from the page; only a tiebreak
  primary key (week, visitor_id)
);
create index if not exists game_week_scores_visitor on public.game_week_scores (visitor_id);
alter table public.game_weeks enable row level security;
alter table public.game_week_scores enable row level security;
revoke all on public.game_weeks, public.game_week_scores from public, anon, authenticated;

create or replace function public.sh_game_monday(p_at timestamptz)
returns date language plpgsql stable set search_path = public as $$
begin
  return date_trunc('week', p_at at time zone 'America/Chicago')::date;
end;
$$;

-- this week, made the first time anyone or the job asks: 16 questions from 16 units where there are that many, none from
-- the last eight weeks while the bank allows. Null when the bank has fewer than 16.
-- The lists are the ids in src/boards/pocket/data/ (tools/release/game.js checks they match).
create or replace function public.sh_game_week(p_at timestamptz)
returns public.game_weeks language plpgsql security definer set search_path = public as $$
declare
  w date := sh_game_monday(p_at); g public.game_weeks; ids text[]; used text[];
  regions text[] := array['gumwood', 'enamel', 'canals', 'bridgeworks', 'papilla', 'echo', 'redline', 'fair'];
  kits text[] := array['student', 'hygienist', 'prosthodontist', 'pharmacist', 'surgeon', 'guardian'];
  moods text[] := array['fog', 'payday', 'sugar', 'lowtide', 'fullmoon', 'tangled', 'echo', 'dry', 'visitors', 'cleaning', 'lantern', 'sleepy', 'windy', 'friends', 'family', 'tartar'];
begin
  select * into g from game_weeks where week = w;
  if found then return g; end if;
  used := array(select unnest(o.qids) from game_weeks o where o.week >= w - 56);
  ids := array(
    select z.qid from (
      select k.qid, k.qid = any(used) as was, row_number() over (partition by k.qid = any(used), split_part(k.qid, '-', 2) order by random()) as rn
      from question_keys k where k.hub = 'boards' and k.is_current and not k.retired and k.counted and k.kind = 'one'
    ) z order by z.was, z.rn, random() limit 16);
  if cardinality(ids) < 16 then return null; end if;
  insert into game_weeks (week, seed, region, kit, mood, qids)
    values (w, 1 + floor(random() * 2000000000)::integer, regions[1 + floor(random() * cardinality(regions))::integer],
      kits[1 + floor(random() * cardinality(kits))::integer], moods[1 + floor(random() * cardinality(moods))::integer], ids)
    on conflict (week) do nothing;
  select * into g from game_weeks where week = w;
  return g;
end;
$$;

-- its questions that are still in the bank
create or replace function public.sh_game_week_ids(p_qids text[])
returns text[] language plpgsql stable security definer set search_path = public as $$
begin
  return array(select z.q from unnest(p_qids) with ordinality z(q, i)
    where exists (select 1 from question_keys k where k.hub = 'boards' and k.qid = z.q and k.is_current and not k.retired) order by z.i);
end;
$$;

-- the week as the page shows it: the setup, you (with the ids once you've started), and the board of people who chose a name
create or replace function public.sh_game_week_json(p_at timestamptz, p_visitor text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare me text := sh_game_me(p_visitor); g public.game_weeks; s public.game_week_scores; ids text[]; board jsonb; ppl integer;
begin
  if me is null then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
  g := sh_game_week(p_at);
  if g.week is null then return jsonb_build_object('ok', true, 'week', null); end if;
  ids := sh_game_week_ids(g.qids);
  select * into s from game_week_scores where week = g.week and visitor_id = me;
  select count(*)::integer into ppl from game_week_scores where week = g.week and done_at is not null;
  select coalesce(jsonb_agg(jsonb_build_object('rank', b.rk, 'name', b.name, 'pct', b.pct, 'me', b.who = me, 'visit', sh_visit_key(b.who)) order by b.rk, b.name, b.who), '[]'::jsonb) into board
    from (select t.visitor_id as who, vn.display_name as name, round(100.0 * t.right_n / t.total_n)::integer as pct,
                 rank() over (order by t.right_n::numeric / t.total_n desc, coalesce(t.sure, 0) desc) as rk
          from game_week_scores t join visitor_names vn on vn.visitor_id = t.visitor_id
          where t.week = g.week and t.done_at is not null
          order by rk, vn.display_name, t.visitor_id limit 50) b;
  return jsonb_build_object('ok', true,
    'week', jsonb_build_object('week', g.week, 'ends', (g.week + 7)::timestamp at time zone 'America/Chicago', 'seed', g.seed,
      'region', g.region, 'kit', g.kit, 'mood', g.mood, 'n', cardinality(ids), 'people', ppl),
    'you', case when s.visitor_id is null then null else jsonb_build_object('started', s.started_at, 'ids', to_jsonb(ids), 'done', s.done_at is not null,
      'pct', round(100.0 * s.right_n / s.total_n)::integer, 'right', s.right_n, 'of', s.total_n) end,
    'stamps', (select count(*) from game_week_scores t where t.visitor_id = me and t.done_at is not null),
    'board', board);
end;
$$;

create or replace function public.sh_game_week_start(p_at timestamptz, p_visitor text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare me text := sh_game_me(p_visitor); g public.game_weeks;
begin
  if me is null then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
  if not exists (select 1 from xp_visitors x where x.visitor_id = me) then return jsonb_build_object('ok', false, 'error', 'new'); end if;
  g := sh_game_week(p_at);
  if g.week is not null then
    insert into game_week_scores (week, visitor_id, started_at) values (g.week, me, p_at) on conflict (week, visitor_id) do nothing;
  end if;
  return sh_game_week_json(p_at, p_visitor);
end;
$$;

-- the score, from the answers: the first one to each question since you started, in the week. Nothing changes a finished
-- score. Errors: none (never started), left (how many are unanswered or still on their way), closed (over a week late).
create or replace function public.sh_game_week_finish(p_at timestamptz, p_visitor text, p_week date, p_sure integer)
returns jsonb language plpgsql security definer set search_path = public as $$
declare me text := sh_game_me(p_visitor); g public.game_weeks; s public.game_week_scores; ids text[]; got integer; ok_n integer;
begin
  if me is null or p_week is null then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
  select * into s from game_week_scores where week = p_week and visitor_id = me for update;
  if not found then return jsonb_build_object('ok', false, 'error', 'none'); end if;
  if s.done_at is null then
    if p_at > (p_week + 14)::timestamp at time zone 'America/Chicago' then return jsonb_build_object('ok', false, 'error', 'closed'); end if;
    select * into g from game_weeks where week = p_week;
    ids := sh_game_week_ids(g.qids);
    select count(*)::integer, (count(*) filter (where f.correct))::integer into got, ok_n from (
      select distinct on (a.qid) a.qid, a.correct from personal_answers a join answer_xp x on x.answer_id = a.id and x.kind = 'one'
      where a.visitor_id = any(array(select me union select l.alias_id from visitor_links l where l.primary_id = me))
        and a.answered_at >= s.started_at and a.answered_at < (p_week + 7)::timestamp at time zone 'America/Chicago'
        and a.hub = 'boards' and a.qid = any(ids)
      order by a.qid, a.answered_at, a.id) f;
    if got < cardinality(ids) or got = 0 then return jsonb_build_object('ok', false, 'error', 'left', 'left', cardinality(ids) - got); end if;
    update game_week_scores set done_at = p_at, right_n = ok_n, total_n = got, sure = least(100, greatest(0, p_sure))
      where week = p_week and visitor_id = me returning * into s;
  end if;
  return jsonb_build_object('ok', true, 'week', p_week, 'right', s.right_n, 'of', s.total_n, 'pct', round(100.0 * s.right_n / s.total_n)::integer);
end;
$$;

create or replace function public.get_game_week(p_visitor text)
returns jsonb language plpgsql security definer set search_path = public as $$
begin return sh_game_week_json(clock_timestamp(), p_visitor); end;
$$;
create or replace function public.start_game_week(p_visitor text)
returns jsonb language plpgsql security definer set search_path = public as $$
begin return sh_game_week_start(clock_timestamp(), p_visitor); end;
$$;
create or replace function public.finish_game_week(p_visitor text, p_week date, p_sure integer default null)
returns jsonb language plpgsql security definer set search_path = public as $$
begin return sh_game_week_finish(clock_timestamp(), p_visitor, p_week, p_sure); end;
$$;

-- ====================================================================== 3. the class boss
create table if not exists public.game_bosses (
  month date primary key,                        -- its first day (Central)
  hp integer not null check (hp > 0),
  hits integer not null default 0,
  next_id bigint not null,                       -- the first answer not counted yet
  counted_at timestamptz,
  fell_at timestamptz                            -- when the answer that finished it was given
);
alter table public.game_bosses enable row level security;
revoke all on public.game_bosses from public, anon, authenticated;

create or replace function public.sh_game_midnight(p_day date)
returns timestamptz language plpgsql stable set search_path = public as $$
begin return p_day::timestamp at time zone 'America/Chicago'; end;
$$;

-- this month's boss: nine tenths of the right answers a month like the last four weeks would bring, never under 300
create or replace function public.sh_game_boss_make(p_at timestamptz)
returns date language plpgsql security definer set search_path = public as $$
declare m date := date_trunc('month', p_at at time zone 'America/Chicago')::date; a0 bigint; a1 bigint; was bigint; days integer;
begin
  if exists (select 1 from game_bosses b where b.month = m) then return m; end if;
  if not exists (select 1 from question_keys k where k.hub = 'boards') then return null; end if;
  days := (m + interval '1 month')::date - m;
  a0 := sh_answer_id_at(sh_game_midnight(m - 28)); a1 := sh_answer_id_at(sh_game_midnight(m));
  -- a range of ids first, then the hub (as sh_eve_count reads it); answers already folded away are in xp_daily
  with r as materialized (select a.hub, a.correct from personal_answers a where a.id >= a0 and a.id < a1)
    select count(*) into was from r where r.hub = 'boards' and r.correct;
  was := was + (select coalesce(sum(x.c), 0) from xp_daily x where x.hub = 'boards' and x.d >= m - 28 and x.d < m);
  insert into game_bosses (month, hp, next_id) values (m, greatest(300, round(was * .9 * days / 28.0)::integer), a1) on conflict (month) do nothing;
  return m;
end;
$$;

-- the answers saved since the last count, one call at a time, at most every 5 minutes unless p_force. The last half minute is left for the
-- next count: an answer takes its number a moment before it can be seen, and one passed over would never be counted.
create or replace function public.sh_game_boss_count(p_at timestamptz, p_month date, p_force boolean)
returns void language plpgsql security definer set search_path = public as $$
declare b public.game_bosses; upto bigint; t0 timestamptz := sh_game_midnight(p_month); t1 timestamptz := sh_game_midnight((p_month + interval '1 month')::date); got integer; fell timestamptz;
begin
  select * into b from game_bosses where month = p_month;
  if not found or b.fell_at is not null or b.counted_at > t1 + interval '1 minute' then return; end if;
  if not p_force and b.counted_at > p_at - interval '5 minutes' then return; end if;
  if not pg_try_advisory_xact_lock(hashtext('game-boss')) then return; end if;
  select * into b from game_bosses where month = p_month;
  if b.fell_at is not null or (not p_force and b.counted_at > p_at - interval '5 minutes') then return; end if;
  upto := sh_answer_id_at(p_at - interval '30 seconds');
  select max(a.id) + 1 into upto from personal_answers a where a.id < upto;
  if upto > b.next_id then
    with r as materialized (select a.id, a.hub, a.correct, a.answered_at from personal_answers a where a.id >= b.next_id and a.id < upto),
         h as (select r.answered_at, row_number() over (order by r.id) as i from r where r.hub = 'boards' and r.correct and r.answered_at >= t0 and r.answered_at < t1)
      select count(*)::integer, max(h.answered_at) filter (where h.i = b.hp - b.hits) into got, fell from h;
  else got := 0; upto := b.next_id; end if;
  update game_bosses set hits = least(hp, hits + got), next_id = upto, counted_at = p_at, fell_at = fell where month = p_month;
end;
$$;

-- a person's own right answers in a boss's month, up to its fall. A day folded away counts whole.
create or replace function public.sh_game_boss_mine(p_me text, p_month date, p_fell timestamptz)
returns integer language plpgsql stable security definer set search_path = public as $$
declare who text[] := array(select p_me union select l.alias_id from visitor_links l where l.primary_id = p_me);
  d1 date := (p_month + interval '1 month')::date; t1 timestamptz := least(sh_game_midnight(d1), p_fell + interval '1 microsecond');
begin
  return (select count(*) from personal_answers a where a.visitor_id = any(who) and a.answered_at >= sh_game_midnight(p_month) and a.answered_at < t1 and a.hub = 'boards' and a.correct)
       + (select coalesce(sum(x.c), 0) from xp_daily x where x.visitor_id = any(who) and x.hub = 'boards' and x.d >= p_month and x.d < d1
            and x.d <= (t1 at time zone 'America/Chicago')::date);
end;
$$;

-- this month's and last month's: health, the class's hits, and yours. `statue`: it fell, and you helped
create or replace function public.sh_game_boss_json(p_at timestamptz, p_visitor text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare me text := sh_game_me(p_visitor); m date; b public.game_bosses; mine integer; res jsonb := '[]'::jsonb;
begin
  if me is null then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
  m := sh_game_boss_make(p_at);
  if m is null then return jsonb_build_object('ok', true, 'boss', null, 'last', null); end if;
  perform sh_game_boss_count(p_at, (m - interval '1 month')::date, false);
  perform sh_game_boss_count(p_at, m, false);
  foreach m in array array[m, (m - interval '1 month')::date] loop
    select * into b from game_bosses where month = m;
    if not found then res := res || 'null'::jsonb; continue; end if;
    mine := sh_game_boss_mine(me, m, b.fell_at);
    res := res || jsonb_build_array(jsonb_build_object('month', m, 'ends', sh_game_midnight((m + interval '1 month')::date), 'hp', b.hp, 'hits', b.hits,
      'fell_at', b.fell_at, 'mine', mine, 'statue', b.fell_at is not null and mine > 0));
  end loop;
  return jsonb_build_object('ok', true, 'boss', res->0, 'last', res->1);
end;
$$;
create or replace function public.get_game_boss(p_visitor text)
returns jsonb language plpgsql security definer set search_path = public as $$
begin return sh_game_boss_json(clock_timestamp(), p_visitor); end;
$$;

-- ====================================================================== 4. visits and gifts
create table if not exists public.game_gifts (
  id bigint generated always as identity primary key,
  to_id text not null,
  from_id text not null,
  gift smallint not null check (gift between 1 and 12),
  d date not null default ((now() at time zone 'America/Chicago')::date),
  at timestamptz not null default now(),
  unique (to_id, from_id, d)
);
create index if not exists game_gifts_from on public.game_gifts (from_id);
alter table public.game_gifts enable row level security;
revoke all on public.game_gifts from public, anon, authenticated;

-- whose clinic a visit key opens: someone with a save who chose a name
create or replace function public.sh_game_door(p_key text)
returns text language plpgsql stable security definer set search_path = public as $$
begin
  if p_key is null or p_key !~ '^[0-9a-f]{24}$' then return null; end if;
  return (select g.visitor_id from game_saves g join visitor_names vn on vn.visitor_id = g.visitor_id where sh_visit_key(g.visitor_id) = p_key limit 1);
end;
$$;

-- the clinic's look and the name on the door, and nothing else of the save. The look is whatever that person's page saved: a
-- page draws only the ids it knows.
create or replace function public.get_game_clinic(p_key text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare who text := sh_game_door(p_key);
begin
  if who is null then return jsonb_build_object('ok', false, 'error', 'unknown'); end if;
  return (select jsonb_build_object('ok', true, 'name', vn.display_name, 'clinic', coalesce(g.save->'clinic', '{}'::jsonb))
          from game_saves g join visitor_names vn on vn.visitor_id = g.visitor_id where g.visitor_id = who);
end;
$$;

-- the street: up to 30 doors, and how many others are playing now (a number, never who). No name chosen, no street.
create or replace function public.get_game_town(p_visitor text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare me text := sh_game_me(p_visitor); named boolean; doors jsonb := '[]'::jsonb;
begin
  if me is null then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
  named := exists (select 1 from visitor_names vn where vn.visitor_id = me);
  if named then
    select coalesce(jsonb_agg(jsonb_build_object('name', z.display_name, 'visit', sh_visit_key(z.visitor_id))), '[]'::jsonb) into doors
      from (select g.visitor_id, vn.display_name from game_saves g join visitor_names vn on vn.visitor_id = g.visitor_id where g.visitor_id <> me order by random() limit 30) z;
  end if;
  return jsonb_build_object('ok', true, 'named', named, 'doors', doors,
    'tonight', (select count(*) from game_saves g where g.visitor_id <> me and g.at > now() - interval '15 minutes'));
end;
$$;

-- one gift to a person a day; a second one that day changes nothing
create or replace function public.leave_game_gift(p_visitor text, p_key text, p_gift integer)
returns jsonb language plpgsql security definer set search_path = public as $$
declare me text := sh_game_me(p_visitor); who text := sh_game_door(p_key); got bigint;
begin
  if me is null or p_gift is null or p_gift not between 1 and 12 then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
  if who is null then return jsonb_build_object('ok', false, 'error', 'unknown'); end if;
  if who = me then return jsonb_build_object('ok', false, 'error', 'self'); end if;
  if not exists (select 1 from visitor_names vn where vn.visitor_id = me) then return jsonb_build_object('ok', false, 'error', 'name'); end if;
  insert into game_gifts (to_id, from_id, gift) values (who, me, p_gift) on conflict (to_id, from_id, d) do nothing returning id into got;
  return jsonb_build_object('ok', true, 'left', got is not null);
end;
$$;

-- what's on your doorstep, newest first. p_after: the last gift this page has shown
create or replace function public.get_game_gifts(p_visitor text, p_after bigint default 0)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare me text := sh_game_me(p_visitor);
begin
  if me is null then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
  return jsonb_build_object('ok', true, 'gifts', (select coalesce(jsonb_agg(jsonb_build_object('id', z.id, 'gift', z.gift, 'd', z.d, 'name', z.display_name, 'visit', sh_visit_key(z.from_id)) order by z.id desc), '[]'::jsonb)
    from (select g.id, g.gift, g.d, g.from_id, vn.display_name from game_gifts g join visitor_names vn on vn.visitor_id = g.from_id
          where g.to_id = me and g.id > coalesce(p_after, 0) order by g.id desc limit 60) z));
end;
$$;

-- ====================================================================== 5. Link my devices, and the job
create or replace function public.sh_game_on_link()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.alias_id = new.primary_id then return null; end if;
  insert into game_saves as t (visitor_id, save, n, joined, at)
    select new.primary_id, s.save, s.n, s.joined, s.at from game_saves s where s.visitor_id = new.alias_id
    on conflict (visitor_id) do update set joined = t.joined || jsonb_build_array(excluded.save) || excluded.joined, n = greatest(t.n, excluded.n) + 1, at = greatest(t.at, excluded.at);
  delete from game_saves where visitor_id = new.alias_id;
  -- a week both devices tried: the first one finished; with none finished, the earlier start
  insert into game_week_scores as t (week, visitor_id, started_at, done_at, right_n, total_n, sure)
    select s.week, new.primary_id, s.started_at, s.done_at, s.right_n, s.total_n, s.sure from game_week_scores s where s.visitor_id = new.alias_id
    on conflict (week, visitor_id) do update set started_at = excluded.started_at, done_at = excluded.done_at, right_n = excluded.right_n, total_n = excluded.total_n, sure = excluded.sure
      where (coalesce(excluded.done_at, 'infinity'), excluded.started_at) < (coalesce(t.done_at, 'infinity'), t.started_at);
  delete from game_week_scores where visitor_id = new.alias_id;
  insert into game_gifts (to_id, from_id, gift, d, at)
    select case when s.to_id = new.alias_id then new.primary_id else s.to_id end, case when s.from_id = new.alias_id then new.primary_id else s.from_id end, s.gift, s.d, s.at
    from game_gifts s where (s.to_id = new.alias_id or s.from_id = new.alias_id) and not (s.to_id in (new.alias_id, new.primary_id) and s.from_id in (new.alias_id, new.primary_id))
    order by s.id on conflict (to_id, from_id, d) do nothing;
  delete from game_gifts where to_id = new.alias_id or from_id = new.alias_id;
  return null;
end;
$$;
drop trigger if exists visitor_links_game on public.visitor_links;
create trigger visitor_links_game after insert or update of primary_id on public.visitor_links
  for each row execute function public.sh_game_on_link();

create or replace function public.sh_game_sweep(p_at timestamptz)
returns jsonb language plpgsql security definer set search_path = public as $$
declare dd date := (p_at at time zone 'America/Chicago')::date; n_g integer; n_s integer;
begin
  delete from game_gifts where d < dd - 90; get diagnostics n_g = row_count;
  update game_weeks w set people = z.n, mean = z.mean
    from (select s.week, count(*) filter (where s.done_at is not null)::integer as n, round(avg(100.0 * s.right_n / s.total_n), 1) as mean
          from game_week_scores s where s.week < dd - 365 group by s.week) z where z.week = w.week;
  delete from game_week_scores where week < dd - 365; get diagnostics n_s = row_count;
  return jsonb_build_object('gifts', n_g, 'scores', n_s);
end;
$$;

create or replace function public.sh_game_tick()
returns void language plpgsql security definer set search_path = public as $$
declare t timestamptz := clock_timestamp(); m date := sh_game_boss_make(t);
begin
  if m is not null then perform sh_game_boss_count(t, (m - interval '1 month')::date, true); perform sh_game_boss_count(t, m, true); end if;
  perform sh_game_week(t);
  if extract(hour from t at time zone 'UTC') = 9 and extract(minute from t) < 5 then
    perform sh_game_sweep(t);
    if to_regclass('cron.job_run_details') is not null then
      begin
        execute $q$delete from cron.job_run_details where end_time < now() - interval '2 days' and jobid in (select jobid from cron.job where jobname = 'sh-game')$q$;
      exception when others then null;
      end;
    end if;
  end if;
end;
$$;

do $do$
declare f text;
begin
  -- a page may call the second list; the rest are private
  foreach f in array array['sh_game_me(text)', 'sh_game_monday(timestamptz)', 'sh_game_week(timestamptz)', 'sh_game_week_ids(text[])', 'sh_game_week_json(timestamptz, text)',
    'sh_game_week_start(timestamptz, text)', 'sh_game_week_finish(timestamptz, text, date, integer)', 'sh_game_midnight(date)', 'sh_game_boss_make(timestamptz)',
    'sh_game_boss_count(timestamptz, date, boolean)', 'sh_game_boss_mine(text, date, timestamptz)', 'sh_game_boss_json(timestamptz, text)', 'sh_game_door(text)',
    'sh_game_on_link()', 'sh_game_sweep(timestamptz)', 'sh_game_tick()'] loop
    execute format('revoke all on function public.%s from public, anon, authenticated', f);
  end loop;
  foreach f in array array['get_game_save(text)', 'put_game_save(text, jsonb, integer)', 'get_game_week(text)', 'start_game_week(text)', 'finish_game_week(text, date, integer)',
    'get_game_boss(text)', 'get_game_clinic(text)', 'get_game_town(text)', 'leave_game_gift(text, text, integer)', 'get_game_gifts(text, bigint)'] loop
    execute format('revoke all on function public.%s from public', f);
    execute format('grant execute on function public.%s to anon, authenticated', f);
  end loop;
  if exists (select 1 from pg_available_extensions where name = 'pg_cron') then
    begin
      create extension if not exists pg_cron;
      perform cron.unschedule(jobid) from cron.job where jobname = 'sh-game';
      perform cron.schedule('sh-game', '*/5 * * * *', $c$set statement_timeout = '20s'; select public.sh_game_tick()$c$);
    exception when others then
      raise notice 'pg_cron not set up (%): the boss and the week move when a page asks', sqlerrm;
    end;
  end if;
end $do$;
