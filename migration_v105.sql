-- v105 (2026-11-30): the rolling answer store. Package 3 of vault/tasks/2026-11-22-sustainable-for-years.md (Sam's E, 2026-11-22:
-- "boards' storage grows with people × items, not time") and the boards build's brief T-13 (docs/boards/tasks/T-13.md and
-- ENGINE_PLAN.md section 5 on claude/boards-hub; Sam approved the plan 2026-11-22: "Sounds good except for getting rid of
-- chairside. I want to keep it."). That is Sam's OK for these deletes of student rows (vault/rules/learner-data-privacy.md):
-- a rolling hub's answers over 30 days old, folded first; nothing else is deleted.
--
-- The boards hub (the INBDE) stays live until about August 2028, with about 1,200 items and a long spaced review. Every
-- answer keeps about 1.3 KB for good (personal_answers, answer_xp, its xp_awards row, xp_seen), so its rows would grow with
-- time. One answer path stays (record_answer_v2, sh_answer: one place grades, pays and guards); for the hubs on a list,
-- rolling_hubs (one row, boards), the nightly job folds each person's answers on Central days more than 30 days ago into
--   - item_state (visitor, hub, qid): the folded answers, right, the first try right, the latest folded try (right or
--     wrong, when), and spaced review's state after them: right answers in a row (a day's first right one moves it, a wrong
--     one starts it over, as widget/v3.js counts them) and the day of the latest. About 150 people × 1,200 items;
--   - xp_daily (visitor, hub, day): each folded day's answers, right, the capped XP share of answers from before the release
--     (none for boards), what the day's answer awards paid (base and XP; crowns are base / 2) and its first answer;
-- and one award row a person (xp_awards key 'roll:<hub>:<the id it was folded under>', src 'answer', the same base and XP),
-- then deletes the per-answer rows (answer_xp goes with its answer). xp_seen (a row per question and outcome, bounded by
-- the items already) is kept. The last 30 days stay whole: question health, a question's first three a day, the speed limit,
-- a double tap and a replayed call read only those. So a rolling hub keeps about people × items rows, plus a row a person
-- a day studied, plus 30 days of answers.
--
-- What reads the answers, and what keeps each number the same (every reader adds the folded part to the rows left):
--   - XP, days studied, answers, right, the best run (xp_visitors) are stored and don't move. A rebuild (Link my devices, an
--     answer corrected) adds each folded day to xp_days, counts the folded right answers before a question's first right
--     one in the replay (10 XP once), keeps the 'roll:' award rows and the 20th-answer award of every folded day, and puts
--     the folded questions back into xp_seen.
--   - The answer save (sh_answer): a first right answer pays 10 once, folded ones counted (item_state.correct); a medal is
--     looked for when the question's latest answer, folded or not, wasn't right.
--   - Mastery and the medals (get_hub_mastery, sh_medal_check): a question's latest answer, else its latest folded one.
--   - The class name's order (first_seen): the folded days' first answer. Class stats' own numbers (get_personal_stats), the
--     admin page's Insights, check-ins and drift check: the folded days. Ask Timmy's "answered": a folded question too.
--   - The device's history (sh_answers_since, in the v2 bootstrap and get_my_answers_since): the folded answers count in
--     its total, so the fold doesn't make a device read its whole history again; a whole read also hands over item_state
--     (each question's counts and spaced-review state) and the folded days, which widget/v3.js adds under the answers, so a
--     new phone keeps the review schedule (the later day wins over what the phone holds).
--   - Linking devices moves both tables (a trigger on visitor_links, which redeem_link_code inserts into before its one
--     rebuild): counts added, the later answer and the later day's schedule kept (on the same day, the linked device's:
--     >=, not >, so a same-day change isn't dropped; #97's bug). Its 'roll:' award rows move with the other awards (distinct
--     keys). A question both devices first got right in their folded answers pays its 10 once, as a link before the fold
--     replays it: the later first right answer is paid again as a repeat (2 for 10, with its boost), taken off a 'roll:' row
--     (item_state keeps each question's first right try: when, its base and its XP).
--   - Not added (they read the last 30 days of a rolling hub, which is what they're for): question health (qh_report,
--     question_events), the retries report (sh_insight_retries), yesterday's misses, the eve boss, the ring, a mock's finish.
--     get_my_answers (the dashboard's ring, Ask Timmy's page) is the last 30 days too: a to-do in vault/tasks/inbox.md.
--     The end-of-hub recap and the down-hub pack never run on a rolling hub (sh_pack_answers refuses one, the nightly pack
--     skips it): when boards' page comes down, its folded state is packed by hand first (the inbox line says how).
--   - Rows that cross the fold's line (midnight 30 days back): the replay's 2-second rule and 30-a-minute count see only
--     the answers left, so a rebuild could pay a wrong answer sent within 2 seconds after midnight that the live call didn't;
--     a page answers one question at a time, and nothing else crosses a day.
--   - Link my devices after the fold, on a day both devices studied the hub more than 30 days back: a link before the fold
--     replays the two devices' answers together, so a day on which neither reached 20 answers but both together did pays
--     its 20th-answer award, and two answers from different devices within 2 seconds of each other count as fast. After the
--     fold the folded days keep what each device's answers paid (as a packed hub's do, migration_v96).
--
--   1. rolling_hubs, item_state, xp_daily (admin-only, no policies, like every per-person table).
--   2. sh_roll_due(hub, before day) and sh_roll_fold(hub, before day, max, apply): folds the hub's answers on Central days
--      before the day, a person at a time (the answer save's lock), whole people until at least `max` answers; never a day
--      inside the last 30; refuses a hub not in rolling_hubs. With apply false it only counts. The delete runs with
--      sh.packing on, so the delete trigger doesn't rebuild anyone's XP (migration_v96).
--   3. sh_link_rolling and the visitor_links_rolling trigger.
--   4. supabase/schema.sql's newest copies, with the folded part added: sh_answer, sh_medal_check, get_hub_mastery,
--      sh_xp_rebuild, sh_xp_replay, first_seen, get_personal_stats, sh_answers_since, sh_insights, sh_exam_debriefs,
--      sh_data_quality, timmy_begin, sh_pack_answers (refuses a rolling hub), sh_retention_run (the fold step, every night,
--      after the pack, at most about 30,000 answers; the pack skips a rolling hub).
-- For every other hub each replaced function answers as before (item_state and xp_daily hold none of its rows).
--
-- Size, at most: item_state about 150 people × 1,200 items × ~190 bytes with its index ≈ 35 MB; xp_daily a row a person a
-- day studied, ~100 bytes ≈ 10 MB for 150 people over two years; plus 30 days of answers (about 1.3 KB each).
--
-- Applying it: three tables, three new functions, a trigger and fourteen replacements; nothing is read or rewritten, so any
-- quiet hour, one call (1-5 am Central: vault/how-to/run-sql-on-the-live-database.md). No hub on the site is rolling yet
-- (boards isn't on main), so the first fold has nothing to do; the nightly job folds from then on.

set local lock_timeout = '3s';

-- ====================================================================== 1. the list and the two tables
create table if not exists public.rolling_hubs (
  hub text primary key,
  since date not null default ((now() at time zone 'America/Chicago')::date),
  note text
);
alter table public.rolling_hubs enable row level security;
revoke all on public.rolling_hubs from anon, authenticated;
insert into public.rolling_hubs (hub, note) values
  ('boards', 'The INBDE hub, live until about August 2028 (Sam, 2026-11-22: package 3 of the plan for years)')
  on conflict (hub) do nothing;

create table if not exists public.item_state (
  visitor_id text not null,
  hub text not null,
  qid text not null,
  answers int not null default 0,      -- the folded answers (each over 30 days old when it was folded)
  correct int not null default 0,      -- of them right
  first_ok boolean,                    -- the question's first try right (after Link my devices: the kept id's)
  last_ok boolean,                     -- the latest folded try right
  last_at timestamptz,                 -- the latest folded try
  streak int not null default 0,       -- spaced review: right in a row, a day's first right one counted (widget/v3.js caps it)
  sday date,                           -- spaced review: the Central day of the latest folded try
  ok_at timestamptz,                   -- the first folded try that was right: when, its base and the XP it paid, so Link my
  ok_base int,                         -- devices can pay a question two devices first got right once (sh_link_rolling)
  ok_xp int,
  primary key (visitor_id, hub, qid)
);
alter table public.item_state enable row level security;
revoke all on public.item_state from anon, authenticated;

create table if not exists public.xp_daily (
  visitor_id text not null,
  hub text not null,
  d date not null,                     -- a Central day
  n int not null default 0,            -- answers folded from that day
  c int not null default 0,            -- of them right
  raw int not null default 0,          -- the capped XP share of answers from before the release (xp_days.raw's part)
  base int not null default 0,         -- what their answer awards paid, before boosts (crowns: base / 2)
  xp int not null default 0,           -- and with boosts
  first_at timestamptz,                -- the day's first answer (first_seen)
  primary key (visitor_id, hub, d)
);
alter table public.xp_daily enable row level security;
revoke all on public.xp_daily from anon, authenticated;

-- ====================================================================== 2. folding a rolling hub's old answers
-- who is due: everyone with an answer on the hub before the cutoff day (Central)
create or replace function public.sh_roll_due(p_hub text, p_before date)
returns table(visitor_id text, n bigint) language plpgsql stable security definer set search_path = public as $$
begin
  return query select a.visitor_id, count(*) from personal_answers a
    where a.hub = p_hub and a.answered_at < (p_before::timestamp at time zone 'America/Chicago') group by a.visitor_id;
end;
$$;
revoke all on function public.sh_roll_due(text, date) from public, anon, authenticated;

create or replace function public.sh_roll_fold(p_hub text, p_before date, p_max integer default 30000, p_apply boolean default false)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v text; n_people int := 0; n_ans bigint := 0; n_aw bigint := 0; k bigint; t0 timestamptz;
  t_xp int; t_base int; t_at timestamptz; t_d date; t_n int;
begin
  if not exists (select 1 from rolling_hubs r where r.hub = p_hub) then
    raise exception 'sh_roll_fold: % is not in rolling_hubs', p_hub;
  end if;
  if p_before is null then raise exception 'sh_roll_fold: no cutoff'; end if;   -- the nightly job passes today - 30 (Central)
  -- the last 30 days stay whole: question health, a question's first three a day, the speed limit and a replayed call
  if p_before > (now() at time zone 'America/Chicago')::date - 30 then
    raise exception 'sh_roll_fold: % is inside the last 30 days', p_before;
  end if;
  t0 := p_before::timestamp at time zone 'America/Chicago';
  if not p_apply then
    select coalesce(sum(r.n), 0), count(*) into n_ans, n_people from sh_roll_due(p_hub, p_before) r;
    return jsonb_build_object('hub', p_hub, 'applied', false, 'before', p_before, 'people', n_people, 'answers', n_ans);
  end if;
  perform set_config('sh.packing', 'on', true);   -- the delete trigger doesn't rebuild (migration_v96)
  for v in select r.visitor_id from sh_roll_due(p_hub, p_before) r order by 1 loop
    exit when n_ans >= coalesce(p_max, 30000);
    perform pg_advisory_xact_lock(hashtext('xp|' || v));   -- the same lock as an answer save and a rebuild
    create temp table if not exists sh_roll_rows (id bigint primary key, qid text, correct boolean, t timestamptz, d date,
      v2 boolean, base int, xp int) on commit drop;
    truncate sh_roll_rows;
    insert into sh_roll_rows
      select a.id, a.qid, a.correct, a.answered_at, (a.answered_at at time zone 'America/Chicago')::date,
        exists (select 1 from answer_xp x where x.answer_id = a.id), w.base, w.xp
      from personal_answers a
      left join xp_awards w on w.visitor_id = v and w.key = 'a:' || a.id and w.src = 'answer'
      where a.visitor_id = v and a.hub = p_hub and a.answered_at < t0;

    -- each day (before item_state takes these answers: an answer from before the release was its question's first right
    -- one only if no folded answer was right, as sh_xp_rebuild counts it)
    insert into xp_daily as x (visitor_id, hub, d, n, c, raw, base, xp, first_at)
      select v, p_hub, r.d, count(*)::int, (count(*) filter (where r.correct))::int,
        coalesce(sum(case when r.v2 then 0 when r.correct and r.rn = 1 and r.ever0 = 0 then 10 when r.correct then 2 else 1 end), 0)::int,
        coalesce(sum(r.base), 0)::int, coalesce(sum(r.xp), 0)::int, min(r.t)
      from (select p.*, row_number() over (partition by p.qid, p.correct order by p.t, p.id) as rn,
                   coalesce((select i.correct from item_state i where i.visitor_id = v and i.hub = p_hub and i.qid = p.qid), 0) as ever0
            from sh_roll_rows p) r
      group by r.d
      on conflict (visitor_id, hub, d) do update set n = x.n + excluded.n, c = x.c + excluded.c, raw = x.raw + excluded.raw,
        base = x.base + excluded.base, xp = x.xp + excluded.xp, first_at = least(x.first_at, excluded.first_at);

    -- each question, carried on from what was folded before. Spaced review as widget/v3.js replays it: a right answer moves
    -- the count up unless the count is above 0 and it is the same day; a wrong one starts it over; the day is the latest
    -- answer's. So after a wrong answer it is the days with a right one after the last wrong; with none, what it was plus
    -- the days with a right one (but the day it was on, if it was above 0).
    insert into item_state as s (visitor_id, hub, qid, answers, correct, first_ok, last_ok, last_at, streak, sday, ok_at, ok_base, ok_xp)
      with r as (
        select p.qid, p.correct, p.t, p.id, p.d, p.base, p.xp,
          row_number() over (partition by p.qid, p.correct order by p.t, p.id) as kc,
          row_number() over (partition by p.qid order by p.t, p.id) as k1,
          row_number() over (partition by p.qid order by p.t desc, p.id desc) as kl
        from sh_roll_rows p
      ), lw as (
        select r.qid, coalesce(max(r.k1) filter (where not r.correct), 0) as lw from r group by r.qid
      )
      select v, p_hub, r.qid, coalesce(e.answers, 0) + count(*)::int, coalesce(e.correct, 0) + (count(*) filter (where r.correct))::int,
        case when coalesce(e.answers, 0) > 0 then e.first_ok else bool_or(r.correct) filter (where r.k1 = 1) end,
        case when e.last_at > max(r.t) then e.last_ok else bool_or(r.correct) filter (where r.kl = 1) end,
        greatest(e.last_at, max(r.t)),
        case when l.lw > 0 then (count(distinct r.d) filter (where r.correct and r.k1 > l.lw))::int
             else coalesce(e.streak, 0) + (count(distinct r.d) filter (where r.correct and not (coalesce(e.streak, 0) > 0 and r.d = e.sday)))::int end,
        greatest(e.sday, max(r.d)),
        -- the first right try: the one already folded, or this batch's first
        case when coalesce(e.correct, 0) > 0 then e.ok_at else min(r.t) filter (where r.correct) end,
        case when coalesce(e.correct, 0) > 0 then e.ok_base else max(r.base) filter (where r.correct and r.kc = 1) end,
        case when coalesce(e.correct, 0) > 0 then e.ok_xp else max(r.xp) filter (where r.correct and r.kc = 1) end
      from r join lw l on l.qid = r.qid
      left join item_state e on e.visitor_id = v and e.hub = p_hub and e.qid = r.qid
      group by r.qid, l.lw, e.answers, e.correct, e.first_ok, e.last_ok, e.last_at, e.streak, e.sday, e.ok_at, e.ok_base, e.ok_xp
      on conflict (visitor_id, hub, qid) do update set answers = excluded.answers, correct = excluded.correct,
        first_ok = excluded.first_ok, last_ok = excluded.last_ok, last_at = excluded.last_at, streak = excluded.streak, sday = excluded.sday,
        ok_at = excluded.ok_at, ok_base = excluded.ok_base, ok_xp = excluded.ok_xp;

    -- the answers' awards: one row a person with the same base and paid XP (xp_award_totals moves by none in XP or base)
    select coalesce(sum(p.xp), 0)::int, coalesce(sum(p.base), 0)::int, max(p.t) filter (where p.base is not null),
           max(p.d) filter (where p.base is not null), count(p.base)::int
      into t_xp, t_base, t_at, t_d, t_n from sh_roll_rows p;
    if t_n > 0 then
      insert into xp_awards as w (visitor_id, key, src, hub, base, xp, at, d)
        values (v, 'roll:' || p_hub || ':' || v, 'answer', p_hub, t_base, t_xp, t_at, t_d)
        on conflict (visitor_id, key) do update set base = w.base + excluded.base, xp = w.xp + excluded.xp,
          at = greatest(w.at, excluded.at), d = greatest(w.d, excluded.d);
      delete from xp_awards w using sh_roll_rows p where w.visitor_id = v and w.src = 'answer' and w.key = 'a:' || p.id;
      get diagnostics k = row_count; n_aw := n_aw + k;
    end if;
    delete from personal_answers a using sh_roll_rows p where a.id = p.id;   -- answer_xp goes with it (on delete cascade)
    get diagnostics k = row_count; n_ans := n_ans + k;
    n_people := n_people + 1;
  end loop;
  perform set_config('sh.packing', 'off', true);
  return jsonb_build_object('hub', p_hub, 'applied', true, 'before', p_before, 'people', n_people, 'answers', n_ans, 'awards', n_aw,
    'left', (select coalesce(sum(r.n), 0) from sh_roll_due(p_hub, p_before) r));
end;
$$;
revoke all on function public.sh_roll_fold(text, date, integer, boolean) from public, anon, authenticated;

-- ====================================================================== 3. linking devices moves both tables
create or replace function public.sh_link_rolling()
returns trigger language plpgsql security definer set search_path = public as $$
declare h text; vid text; d_b int; d_x int;
begin
  if new.alias_id = new.primary_id then return null; end if;
  -- a question both devices first got right in their folded answers pays its first-right 10 once, as linking before the
  -- fold replays it (sh_xp_rebuild): the later of the two first right answers is paid again as a repeat (2 for its 10,
  -- with the same boost: XP is base × boost), taken off a folded award row of that hub (redeem_link_code has moved the
  -- alias's awards to the kept id by now)
  for h, vid, d_b, d_x in
    select l.hub, l.vid, (-8 * count(*))::int, (-sum(l.ok_xp - l.ok_xp / 5))::int
    from (select a.hub, case when a.ok_at >= m.ok_at then a.visitor_id else m.visitor_id end as vid,
                 case when a.ok_at >= m.ok_at then a.ok_base else m.ok_base end as ok_base,
                 case when a.ok_at >= m.ok_at then a.ok_xp else m.ok_xp end as ok_xp
          from item_state a join item_state m on m.visitor_id = new.primary_id and m.hub = a.hub and m.qid = a.qid
          where a.visitor_id = new.alias_id and a.correct > 0 and m.correct > 0 and a.ok_at is not null and m.ok_at is not null) l
    where l.ok_base = 10 and l.ok_xp > 0
    group by l.hub, l.vid
  loop
    update xp_awards w set base = w.base + d_b, xp = w.xp + d_x
      where (w.visitor_id, w.key) = (select x.visitor_id, x.key from xp_awards x
        where x.visitor_id in (new.primary_id, new.alias_id) and x.src = 'answer' and starts_with(x.key, 'roll:' || h || ':')
        order by x.key = 'roll:' || h || ':' || vid desc, x.key limit 1);
  end loop;
  insert into item_state as t (visitor_id, hub, qid, answers, correct, first_ok, last_ok, last_at, streak, sday, ok_at, ok_base, ok_xp)
    select new.primary_id, s.hub, s.qid, s.answers, s.correct, s.first_ok, s.last_ok, s.last_at, s.streak, s.sday, s.ok_at, s.ok_base, s.ok_xp
    from item_state s where s.visitor_id = new.alias_id
    on conflict (visitor_id, hub, qid) do update set
      answers = t.answers + excluded.answers, correct = t.correct + excluded.correct,
      first_ok = case when t.answers > 0 then t.first_ok else excluded.first_ok end,
      last_ok = case when t.last_at is null or excluded.last_at >= t.last_at then excluded.last_ok else t.last_ok end,
      last_at = greatest(t.last_at, excluded.last_at),
      -- spaced review: the later day's wins; on the same day the linked device's (>=: #97's bug dropped same-day changes)
      streak = case when t.sday is null or excluded.sday >= t.sday then excluded.streak else t.streak end,
      sday = greatest(t.sday, excluded.sday),
      -- the first right try is the earlier device's
      ok_at = case when t.ok_at is null or excluded.ok_at < t.ok_at then excluded.ok_at else t.ok_at end,
      ok_base = case when t.ok_at is null or excluded.ok_at < t.ok_at then excluded.ok_base else t.ok_base end,
      ok_xp = case when t.ok_at is null or excluded.ok_at < t.ok_at then excluded.ok_xp else t.ok_xp end;
  delete from item_state where visitor_id = new.alias_id;
  insert into xp_daily as x (visitor_id, hub, d, n, c, raw, base, xp, first_at)
    select new.primary_id, s.hub, s.d, s.n, s.c, s.raw, s.base, s.xp, s.first_at from xp_daily s where s.visitor_id = new.alias_id
    on conflict (visitor_id, hub, d) do update set n = x.n + excluded.n, c = x.c + excluded.c, raw = x.raw + excluded.raw,
      base = x.base + excluded.base, xp = x.xp + excluded.xp, first_at = least(x.first_at, excluded.first_at);
  delete from xp_daily where visitor_id = new.alias_id;
  return null;
end;
$$;
revoke all on function public.sh_link_rolling() from public, anon, authenticated;
drop trigger if exists visitor_links_rolling on public.visitor_links;
create trigger visitor_links_rolling after insert or update of primary_id on public.visitor_links
  for each row execute function public.sh_link_rolling();

-- ====================================================================== 4. the readers
-- ---------------------------------------------------------------- the answer save: a rolling hub's folded answers count (supabase/schema.sql's newest, migration_v102)
CREATE OR REPLACE FUNCTION public.sh_answer(p_at timestamp with time zone, p_visitor text, p_hub text, p_qid text, p_choice integer, p_picks integer[], p_self boolean, p_v text, p_ctx text, p_request text, p_session uuid, p_claim boolean)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  k public.question_keys; v_kind text; v_ctx text; v_ok boolean; v_correct boolean; v_at timestamptz;
  s public.xp_sessions; s_ok boolean := false; s_n int := 0; s_dup boolean := false;
  aid bigint; dd date; prev_t timestamptz; n60 int; rn_same int; rn_all int; rn_ever int := 0; pos_day int;
  speed_ok boolean := false; right_ok boolean := false; v_base int := 0; v_mult int := 1; paid int := 0; v_n int; why text; bonus jsonb := '[]'::jsonb;
  medal jsonb; v_resp jsonb; prev record; day_n int; tap boolean := false; was_right boolean;
  v_roll boolean;   -- v105: a hub in rolling_hubs (boards)
begin
  if p_visitor is null or length(p_visitor) not between 1 and 80 or p_hub is null or p_hub !~ '^[a-z0-9][a-z0-9-]{0,39}$'
     or p_qid is null or length(p_qid) not between 1 and 80
     or (p_request is not null and p_request !~ '^[A-Za-z0-9_-]{8,64}$')
     or (p_picks is not null and (cardinality(p_picks) > 20 or exists (select 1 from unnest(p_picks) z where z is null or z not between 0 and 19)))
     or (p_choice is not null and p_choice not between 0 and 19) then
    return jsonb_build_object('ok', false, 'error', 'bad');
  end if;
  -- v102: 'typed', Learn's typed answer
  v_ctx := case when p_ctx in ('bank', 'drill', 'weak', 'misses', 'mock', 'arcade', 'check', 'review', 'case', 'learn', 'typed') then p_ctx else 'other' end;
  perform pg_advisory_xact_lock(hashtext('xp|' || p_visitor));
  v_at := coalesce(p_at, clock_timestamp());

  -- the same answer again (a retry, a reload, a replayed call): what it got the first time, nothing new
  if p_request is not null then
    select x.resp, a.visitor_id into prev from answer_xp x join personal_answers a on a.id = x.answer_id where x.request_id = p_request;
    if found then
      if prev.visitor_id = p_visitor then return coalesce(prev.resp, '{}'::jsonb) || jsonb_build_object('repeat', true); end if;
      return jsonb_build_object('ok', false, 'error', 'dup');
    end if;
  end if;

  -- right or wrong, from the key
  select * into k from sh_key(p_hub, p_qid, p_v);
  -- v66: a retired question that still has its key is graded from it (Sam: "Every right answer should give xp")
  v_kind := case when k.qid is null then 'unknown'
                 when k.retired and k.kind <> 'self' and coalesce(cardinality(k.answer), 0) = 0 then 'retired' else k.kind end;
  -- v102: Learn's typed answer to a one-choice question. With a choice (the right one, which the page's forgiving match
  -- found in what was typed) it is graded from the key and paid as an answer, below. With none, the student said whether
  -- they had it ("I had it" / "I missed it"): their word, recorded and paid as a self-graded card (a flat 2).
  if v_kind = 'one' and v_ctx = 'typed' and p_choice is null and coalesce(cardinality(p_picks), 0) = 0 then
    v_kind := 'self';
    v_correct := coalesce(p_self, p_claim, false);
  elsif v_kind = 'one' then
    if p_choice is null and coalesce(cardinality(p_picks), 0) <> 1 then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
    v_correct := coalesce(p_choice, p_picks[1]) = k.answer[1];
  elsif v_kind = 'all' then
    if p_picks is null then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
    v_correct := (select coalesce(array_agg(distinct z order by z), '{}') from unnest(p_picks) z)
               = (select array_agg(distinct z::int order by z::int) from unnest(k.answer) z);
  elsif v_kind = 'order' and p_picks is null then
    -- (v64, matching items) no order sent: a page cached before matching items were graded as an order. The student's word,
    -- paid as self. (v67: put back; migration_v66 had left it out.)
    v_kind := 'self';
    v_correct := coalesce(p_self, p_claim, false);
  elsif v_kind = 'order' then
    v_correct := p_picks = k.answer::integer[];
  elsif v_kind = 'self' then
    v_correct := coalesce(p_self, p_claim, false);
  else
    v_correct := coalesce(p_claim, false);
  end if;

  -- the mock or arcade game it belongs to: this visitor's, this hub's, started within 6 hours, not finished long ago
  if p_session is not null then
    select * into s from xp_sessions where id = p_session and visitor_id = p_visitor and hub = p_hub
      and started_at <= v_at and started_at > v_at - interval '6 hours'
      and (finished_at is null or finished_at > v_at - interval '10 minutes');
    if found then
      s_ok := true;
      select count(*), coalesce(bool_or(a.qid = p_qid), false) into s_n, s_dup
        from answer_xp x join personal_answers a on a.id = x.answer_id where x.session_id = p_session;
    end if;
  end if;

  -- record it as the four calls a page makes today do: class stats, the class's picks, the right-in-a-row streak, your answers
  -- v102: a typed answer is yours only: it never reaches the class's stats or the % beside each choice (nobody saw the
  -- choices, and a self-graded one is the student's word)
  if v_ctx <> 'typed' then
    perform record_answer(p_hub, p_qid, v_correct);
    if p_choice is not null then perform record_choice(p_hub, p_qid, p_choice);
    elsif p_picks is not null and v_kind <> 'order' then
      if cardinality(p_picks) = 1 and v_kind <> 'all' then perform record_choice(p_hub, p_qid, p_picks[1]);
      else perform record_choices(p_hub, p_qid, p_picks); end if;
    end if;
  end if;
  perform record_correct_streak(p_visitor, v_correct);
  perform set_config('sh.xp_v2', 'on', true);
  insert into personal_answers (visitor_id, hub, qid, correct, answered_at) values (p_visitor, p_hub, p_qid, v_correct, v_at)
    returning id into aid;
  perform set_config('sh.xp_v2', 'off', true);
  -- v80: answer_xp's row is written once, at the end, with the reply (it was inserted here and updated at the end)
  dd := (v_at at time zone 'America/Chicago')::date;
  v_roll := exists (select 1 from rolling_hubs r where r.hub = p_hub);

  -- the guardrails: no key, no XP; then the speed limit
  if v_kind in ('one', 'all', 'order', 'self') then
    if s_ok and s.kind = 'mock' then
      speed_ok := not s_dup and s_n + 1 <= 300 and v_at - s.started_at >= (s_n + 1) * interval '2 seconds';
    else
      select max(a.answered_at) into prev_t from personal_answers a where a.visitor_id = p_visitor and a.id <> aid and a.answered_at <= v_at;
      select count(*) into n60 from personal_answers a
        left join answer_xp x on x.answer_id = a.id left join xp_sessions ss on ss.id = x.session_id
        where a.visitor_id = p_visitor and a.answered_at >= v_at - interval '60 seconds' and a.answered_at <= v_at
          and coalesce(ss.kind, '') <> 'mock';
      speed_ok := (prev_t is null or v_at - prev_t >= interval '2 seconds') and n60 <= 30;
    end if;
    -- v66 (Sam, 2026-11-17: "Every right answer should give xp"): a right answer always pays, however fast and however
    -- often that day; only the same question twice in one mock (one answer sent twice) doesn't. The speed limit and the
    -- three a day still hold for misses, and for the runs of right answers in a row (the nuke's 100 among them).
    -- a double tap: the same question again within 2 seconds of answering it is one answer sent twice
    select a.hub = p_hub and a.qid = p_qid and v_at - a.answered_at < interval '2 seconds' into tap
      from personal_answers a where a.visitor_id = p_visitor and a.id <> aid and a.answered_at <= v_at
      order by a.answered_at desc, a.id desc limit 1;
    right_ok := v_correct and not coalesce(tap, false) and not (s_ok and s.kind = 'mock' and s_dup);
    if not speed_ok and not right_ok then why := 'fast'; end if;
  else
    why := v_kind;
  end if;

  select count(*) filter (where a.correct = v_correct), count(*), count(*) filter (where a.correct)
    into rn_same, rn_all, v_n
    from personal_answers a where a.visitor_id = p_visitor and a.hub = p_hub and a.qid = p_qid
      and (a.answered_at at time zone 'America/Chicago')::date = dd;
  if speed_ok or right_ok then
    if v_correct then select count(*) into rn_ever from personal_answers a where a.visitor_id = p_visitor and a.hub = p_hub and a.qid = p_qid and a.correct;
      -- v105: a rolling hub's right answers folded away (over 30 days old) count too, so a first right answer pays 10 once
      if v_roll then
        rn_ever := rn_ever + coalesce((select i.correct from item_state i where i.visitor_id = p_visitor and i.hub = p_hub and i.qid = p_qid), 0);
      end if;
    end if;
    v_base := case when right_ok then case when v_kind = 'self' or rn_ever > 1 then 2 else 10 end
                   when v_kind = 'self' then case when rn_all <= 3 then 2 else 0 end
                   else case when rn_same <= 3 then 1 else 0 end end;
    if v_base = 0 then why := 'repeat'; end if;
    v_mult := sh_xp_mult(p_visitor, v_at);
    paid := sh_award(p_visitor, 'a:' || aid, 'answer', p_hub, v_base, v_mult, v_at);
    -- the day's 20th answer
    select n into pos_day from xp_days where visitor_id = p_visitor and d = dd;
    if coalesce(pos_day, 0) >= 20 then
      v_n := sh_award(p_visitor, 'g20:' || dd, 'goal20', p_hub, 30, v_mult, v_at);
      if v_n > 0 then bonus := bonus || jsonb_build_object('src', 'goal20', 'xp', v_n); end if;
    end if;
    -- v78: no "A miss fixed" bonus any more (Sam, 2026-11-19)
    -- v66: the run of right answers in a row (graded from a key), with its prizes. Only within the speed limit and a
    -- question's first three right answers of the day: a 4th, or one under 2 seconds, pays but neither adds nor breaks it
    if speed_ok and v_kind in ('one', 'all', 'order') and (rn_same <= 3 or not v_correct) then
      bonus := bonus || sh_run_step(p_visitor, p_hub, aid, v_correct, v_at);
    end if;
  end if;
  -- v66: the day's first answer moves the streak of days studied
  select n into day_n from xp_days where visitor_id = p_visitor and d = dd;
  if coalesce(day_n, 0) = 1 then bonus := bonus || sh_streak_step(p_visitor, p_hub, dd, v_at); end if;
  -- v72: a new medal needs one more question whose latest answer is right, so only a right answer to a question whose
  -- answer before it wasn't right (or that had none) can reach one; every other answer skips the count of the whole hub
  if v_kind in ('one', 'all', 'order', 'self') and v_correct then
    select a.correct into was_right from personal_answers a
      where a.visitor_id = p_visitor and a.hub = p_hub and a.qid = p_qid and a.id <> aid
      order by a.answered_at desc, a.id desc limit 1;
    -- v105: on a rolling hub, a question with no answer in the last 30 days: its latest folded answer
    if not found and v_roll then
      select i.last_ok into was_right from item_state i where i.visitor_id = p_visitor and i.hub = p_hub and i.qid = p_qid;
    end if;
    if not coalesce(was_right, false) then medal := sh_medal_check(p_visitor, p_hub, v_at); end if;
  end if;

  v_resp := jsonb_build_object('ok', true, 'correct', v_correct, 'kind', v_kind, 'xp', paid, 'base', v_base, 'mult', v_mult,
    'first', v_correct and rn_ever = 1 and paid > 0, 'why', why, 'bonus', bonus, 'medal', medal,
    'boost', sh_boost_json(p_visitor, v_at), 'total', (select xv.xp from xp_visitors xv where xv.visitor_id = p_visitor),
    'crowns', sh_crowns(p_visitor));
  insert into answer_xp (answer_id, request_id, session_id, ctx, kind, resp)
    values (aid, p_request, case when s_ok then p_session end, v_ctx, v_kind, v_resp);
  return v_resp;
end;
$function$;

-- ---------------------------------------------------------------- the medal check: a rolling hub's latest answer may be a folded one (migration_v76's, unchanged otherwise)
CREATE OR REPLACE FUNCTION public.sh_medal_check(p_visitor text, p_hub text, p_at timestamp with time zone)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare bank int; got int; lvl int := 0; i int; kinds text[] := array['mastery-bronze', 'mastery-silver', 'mastery-gold', 'mastery-crown'];
  pays int[] := array[250, 500, 750, 1000]; c timestamptz; paid int; total int := 0; newest int := 0; b_end timestamptz;
begin
  select count(*) into bank from question_keys k where k.hub = p_hub and k.is_current and not k.retired and k.counted;
  if bank = 0 then return null; end if;
  -- v76: under half the bank ever answered right, so under half right now: no medal, nothing to count
  if (select count(*) from xp_seen s where s.visitor_id = p_visitor and s.hub = p_hub and s.correct) * 2 < bank then return null; end if;
  -- v72: the latest answer to each counted question, one index lookup a question (personal_answers_visitor_q, v71), in place
  -- of reading every answer the student ever gave in the hub (thousands for the most active); the same count
  if exists (select 1 from rolling_hubs r where r.hub = p_hub) then
    -- v105: a rolling hub: the latest answer in the last 30 days, else the latest folded one (item_state)
    select count(*) filter (where l.correct) into got
      from question_keys k
      cross join lateral (select coalesce((select a.correct from personal_answers a
                                           where a.visitor_id = p_visitor and a.hub = p_hub and a.qid = k.qid
                                           order by a.answered_at desc, a.id desc limit 1),
                                          (select i.last_ok from item_state i
                                           where i.visitor_id = p_visitor and i.hub = p_hub and i.qid = k.qid)) as correct) l
      where k.hub = p_hub and k.is_current and not k.retired and k.counted;
  else
  select count(*) filter (where l.correct) into got
    from question_keys k
    cross join lateral (select a.correct from personal_answers a
                        where a.visitor_id = p_visitor and a.hub = p_hub and a.qid = k.qid
                        order by a.answered_at desc, a.id desc limit 1) l
    where k.hub = p_hub and k.is_current and not k.retired and k.counted;
  end if;
  lvl := case when got >= bank then 4 when got * 10 >= bank * 9 then 3 when got * 4 >= bank * 3 then 2 when got * 2 >= bank then 1 else 0 end;
  for i in 1..lvl loop
    c := null;
    select a.created_at into c from achievements a where a.visitor_id = p_visitor and a.kind = kinds[i] and a.hub = p_hub;
    if c is not null and c < sh_v2_at() then continue; end if;
    if c is null then
      insert into achievements (visitor_id, kind, hub, created_at) values (p_visitor, kinds[i], p_hub, p_at) on conflict do nothing;
    end if;
    paid := sh_award(p_visitor, 'medal:' || p_hub || ':' || i, 'medal', p_hub, pays[i], 1, p_at);
    if paid > 0 then
      insert into xp_boosts (visitor_id, key, src, mult, starts_at, ends_at)
        values (p_visitor, 'mb:' || p_hub || ':' || i, 'medal', 2, p_at, p_at + interval '24 hours')
        on conflict (visitor_id, key) do nothing;
      total := total + paid; newest := i;
    end if;
  end loop;
  if newest = 0 then return null; end if;
  b_end := sh_boost_bump(p_visitor, p_at);   -- v63: bought double XP moves after the medal's 24 hours
  return jsonb_build_object('kind', kinds[newest], 'level', newest, 'xp', total,
    'boost_until', greatest(p_at + interval '24 hours', b_end));
end;
$function$;

-- ---------------------------------------------------------------- a hub's mastery: a rolling hub's latest answer may be a folded one
CREATE OR REPLACE FUNCTION public.get_hub_mastery(p_visitor text)
 RETURNS TABLE(hub text, latest_correct integer, seen integer)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
#variable_conflict use_column
begin
  return query
    select z.hub, sum(z.lc)::int, sum(z.sn)::int from (
      select q.hub, count(*) filter (where l.correct) as lc, count(*) as sn
      from (select s.hub, s.qid from xp_seen s where s.visitor_id = p_visitor group by s.hub, s.qid) q
      -- v105: the latest answer, else (a rolling hub's question with none in the last 30 days) the latest folded one; a
      -- question with neither is left out, as before
      cross join lateral (select coalesce((select a.correct from personal_answers a
                                           where a.visitor_id = p_visitor and a.hub = q.hub and a.qid = q.qid
                                           order by a.answered_at desc, a.id desc limit 1),
                                          (select i.last_ok from item_state i
                                           where i.visitor_id = p_visitor and i.hub = q.hub and i.qid = q.qid)) as correct) l
      where l.correct is not null
      group by q.hub
      -- v96: a packed hub's numbers, as they were when it was packed
      union all
      -- (a hub brought back starts over: once there are answers there again, its packed numbers no longer count)
      select p.hub, p.latest_correct, p.questions from answers_packed p where p.visitor_id = p_visitor
        and not exists (select 1 from xp_seen s where s.visitor_id = p_visitor and s.hub = p.hub)
    ) z group by z.hub;
end;
$function$;

-- ---------------------------------------------------------------- the rebuild: a rolling hub's folded answers, days and awards (migration_v96's, with them added)
CREATE OR REPLACE FUNCTION public.sh_xp_rebuild(p_ids text[])
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if coalesce(cardinality(p_ids), 0) = 0 then return; end if;
  perform pg_advisory_xact_lock(hashtext('xp|' || x.visitor_id))
  from (select distinct unnest(p_ids) as visitor_id order by 1) x
  where x.visitor_id is not null;
  delete from xp_seen where visitor_id = any(p_ids);
  delete from xp_days where visitor_id = any(p_ids);
  delete from xp_visitors where visitor_id = any(p_ids);

  insert into xp_seen (visitor_id, hub, qid, correct)
    select distinct visitor_id, hub, qid, correct
    from personal_answers where visitor_id = any(p_ids)
    -- v105: a rolling hub's folded answers (item_state): a question answered right, and one answered wrong
    union select i.visitor_id, i.hub, i.qid, true from item_state i where i.visitor_id = any(p_ids) and i.correct > 0
    union select i.visitor_id, i.hub, i.qid, false from item_state i where i.visitor_id = any(p_ids) and i.answers > i.correct;

  insert into xp_days (visitor_id, d, n, c, raw)
    with pa as (
      select a.visitor_id, a.correct, (a.answered_at at time zone 'America/Chicago')::date as d,
        row_number() over (partition by a.visitor_id, a.hub, a.qid, a.correct order by a.answered_at) as rn,
        exists (select 1 from answer_xp x where x.answer_id = a.id) as v2,
        -- v105: a rolling hub's right answers folded away: an answer from before the release isn't its question's first right
        coalesce((select i.correct from item_state i where i.visitor_id = a.visitor_id and i.hub = a.hub and i.qid = a.qid), 0) as ever0
      from personal_answers a where a.visitor_id = any(p_ids)
    )
    , pd as (
      select visitor_id, d, count(*)::integer as n, (count(*) filter (where correct))::integer as c,
        coalesce(sum(case when v2 then 0 when correct and rn = 1 and ever0 = 0 then 10 when correct then 2 else 1 end), 0)::integer as raw
      from pa group by 1, 2
      -- v96: each packed hub's share of the day (answers_packed.day_rows), added before the day's cap
      union all
      select p.visitor_id, e.key::date, (e.value->>0)::integer, (e.value->>1)::integer, (e.value->>2)::integer
      from answers_packed p cross join lateral jsonb_each(p.day_rows) e where p.visitor_id = any(p_ids)
      -- v105: and each rolling hub's folded days (xp_daily)
      union all
      select x.visitor_id, x.d, x.n, x.c, x.raw from xp_daily x where x.visitor_id = any(p_ids)
    )
    select visitor_id, d, sum(n)::integer, sum(c)::integer, sum(raw)::integer from pd group by 1, 2;

  -- v78: the "A miss fixed" awards already paid stay as they were (the replay makes no new ones)
  -- v96: and so do a packed hub's: its answers' award row ('pack:...') and the 20th-answer award of every day it had answers
  -- (any of the ids': Link my devices moves the awards before the summary, and the answers' move rebuilds in between)
  -- v105: and a rolling hub's: its folded answers' award rows ('roll:...') and the 20th-answer award of every folded day
  delete from xp_awards w where w.visitor_id = any(p_ids) and w.src in ('answer', 'goal20') and w.key not like 'pack:%' and w.key not like 'roll:%'
    and not (w.src = 'goal20' and exists (select 1 from answers_packed p where p.visitor_id = any(p_ids) and p.day_rows ? w.d::text))
    and not (w.src = 'goal20' and exists (select 1 from xp_daily x where x.visitor_id = any(p_ids) and x.d = w.d));
  insert into xp_awards (visitor_id, key, src, hub, base, xp, at, d)
    select r.visitor_id, r.key, r.src, r.hub, r.base, r.xp, r.at, r.d from sh_xp_replay(p_ids) r
    on conflict (visitor_id, key) do nothing;

  insert into xp_visitors (visitor_id, xp, days, answers, correct, best_days)
    with totals as (
      select visitor_id, sum(least(raw, 600) + 20)::integer as xp, count(*)::integer as days,
        sum(n)::integer as answers, sum(c)::integer as correct
      from xp_days where visitor_id = any(p_ids) group by visitor_id
    ), aw as (
      select visitor_id, sum(xp)::integer as xp from xp_awards where visitor_id = any(p_ids) group by visitor_id
    ), ids as (
      select visitor_id from totals union select visitor_id from aw
    ), islands as (
      select visitor_id, d, d - row_number() over (partition by visitor_id order by d)::integer as grp
      from xp_days where visitor_id = any(p_ids)
    ), best as (
      select visitor_id, max(len)::integer as best_days
      from (select visitor_id, grp, count(*)::integer as len from islands group by 1, 2) runs
      group by visitor_id
    )
    select i.visitor_id, coalesce(t.xp, 0) + coalesce(a.xp, 0), coalesce(t.days, 0), coalesce(t.answers, 0),
      coalesce(t.correct, 0), coalesce(b.best_days, 0)
    from ids i left join totals t using (visitor_id) left join aw a using (visitor_id) left join best b using (visitor_id);
end;
$function$;

-- ---------------------------------------------------------------- the replay: a rolling hub's folded right answers count before a question's first right one (migration_v103's)
CREATE OR REPLACE FUNCTION public.sh_xp_replay(p_ids text[])
 RETURNS TABLE(visitor_id text, key text, src text, hub text, base integer, xp integer, at timestamp with time zone, d date)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with pa as (
    select a.id, a.visitor_id, a.hub, a.qid, a.correct, a.answered_at as t,
      (a.answered_at at time zone 'America/Chicago')::date as d,
      x.answer_id is not null as v2, x.kind, x.session_id, s.kind as s_kind, s.started_at as s_start,
      -- v105: a rolling hub's right answers folded away (item_state), so its first right answer paid 10 once
      coalesce(i.correct, 0) as ever0
    from personal_answers a
    left join answer_xp x on x.answer_id = a.id
    left join xp_sessions s on s.id = x.session_id
    left join item_state i on i.visitor_id = a.visitor_id and i.hub = a.hub and i.qid = a.qid
    where a.visitor_id = any(p_ids)
  ), w as (
    select pa.*,
      lag(pa.t) over (partition by pa.visitor_id order by pa.t, pa.id) as prev_t,
      lag(pa.hub || '|' || pa.qid) over (partition by pa.visitor_id order by pa.t, pa.id) as prev_hq,
      count(*) filter (where coalesce(pa.s_kind, '') <> 'mock')
        over (partition by pa.visitor_id order by pa.t range between interval '60 seconds' preceding and current row) as n60,
      row_number() over (partition by pa.session_id order by pa.t, pa.id) as s_rank,
      row_number() over (partition by pa.session_id, pa.qid order by pa.t, pa.id) as s_qrank,
      row_number() over (partition by pa.visitor_id, pa.hub, pa.qid, pa.d, pa.correct order by pa.t, pa.id) as rn_same,
      row_number() over (partition by pa.visitor_id, pa.hub, pa.qid, pa.d order by pa.t, pa.id) as rn_all,
      row_number() over (partition by pa.visitor_id, pa.hub, pa.qid, pa.correct order by pa.t, pa.id) as rn_ever,
      row_number() over (partition by pa.visitor_id, pa.d order by pa.t, pa.id) as pos_day
    from pa
  ), e0 as (
    select w.*,
      coalesce(w.v2 and w.kind in ('one', 'all', 'order', 'self') and case
        when w.s_kind = 'mock' then w.s_qrank = 1 and w.s_rank <= 300 and w.t - w.s_start >= w.s_rank * interval '2 seconds'
        else (w.prev_t is null or w.t - w.prev_t >= interval '2 seconds') and w.n60 <= 30 end, false) as g_ok,
      coalesce(w.v2 and w.kind in ('one', 'all', 'order', 'self') and w.correct
        and not coalesce(w.prev_hq = w.hub || '|' || w.qid and w.t - w.prev_t < interval '2 seconds', false)
        and (w.s_kind is distinct from 'mock' or w.s_qrank = 1), false) as r_ok
    from w
  ), e as (
    select e0.*, e0.g_ok or e0.r_ok as ok from e0
  ), b as (
    select e.*,
      case when e.r_ok then case when e.kind = 'self' or e.rn_ever + e.ever0 > 1 then 2 else 10 end
        when not e.g_ok then 0
        when e.kind = 'self' then case when e.rn_all <= 3 then 2 else 0 end
        else case when e.rn_same <= 3 then 1 else 0 end end as base_xp,
      -- v103: sh_xp_mult's query inline, not a PL/pgSQL call per answer
      (select least(2, coalesce(max(bo.mult), 1))::integer from xp_boosts bo
        where bo.visitor_id = e.visitor_id and bo.starts_at < e.t and bo.ends_at > e.t) as mult
    from e
  )
  select b.visitor_id, 'a:' || b.id, 'answer'::text, b.hub, b.base_xp, b.base_xp * b.mult, b.t, b.d from b where b.base_xp > 0
  union all
  select g.visitor_id, 'g20:' || g.d, 'goal20'::text, g.hub, 30, 30 * g.mult, g.t, g.d from (
    select distinct on (b.visitor_id, b.d) b.visitor_id, b.d, b.hub, b.mult, b.t from b
    where b.ok and b.pos_day >= 20 order by b.visitor_id, b.d, b.t, b.id) g;
$function$;

-- ---------------------------------------------------------------- the first answer: a rolling hub's folded days too
CREATE OR REPLACE FUNCTION public.first_seen(p_visitor_id text)
 RETURNS timestamp with time zone
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  -- v96: a packed hub's first answer too (anon_name orders two people with one name by it)
  select min(t) from (select min(answered_at) as t from personal_answers where visitor_id = p_visitor_id
                     union all select min(first_at) from answers_packed where visitor_id = p_visitor_id
                     -- v105: a rolling hub's folded days (the first answer of each)
                     union all select min(first_at) from xp_daily where visitor_id = p_visitor_id) x;
$function$;

-- ---------------------------------------------------------------- Class stats' "Your answers": a rolling hub's folded days too
CREATE OR REPLACE FUNCTION public.get_personal_stats(p_visitor text, p_hub text)
 RETURNS TABLE(answer_date date, attempts integer, correct integer)
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select z.answer_date, sum(z.attempts)::int as attempts, sum(z.correct)::int as correct from (
    select (answered_at at time zone 'America/Chicago')::date as answer_date,
           count(*)::int as attempts,
           sum(case when correct then 1 else 0 end)::int as correct
    from personal_answers
    where visitor_id = p_visitor and hub = p_hub
    group by (answered_at at time zone 'America/Chicago')::date
    -- v105: a rolling hub's folded days (xp_daily)
    union all
    select x.d, x.n, x.c from xp_daily x where x.visitor_id = p_visitor and x.hub = p_hub
  ) z group by z.answer_date
  order by z.answer_date;
$function$;

-- ---------------------------------------------------------------- the device's history: a rolling hub's folded answers in its count, and their state on a whole read
CREATE OR REPLACE FUNCTION public.sh_answers_since(p_visitor text, p_hub text, p_after bigint, p_n bigint)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare total bigint; top bigint; k bigint; rows jsonb; roll boolean;
begin
  if p_visitor is null or length(p_visitor) not between 1 and 80 or length(coalesce(p_hub, '')) not between 1 and 40 then
    return jsonb_build_object('answers', '[]'::jsonb, 'answers_id', 0, 'answers_n', 0, 'answers_part', false);
  end if;
  select count(*), coalesce(max(a.id), 0), count(*) filter (where a.id > p_after) into total, top, k
  from personal_answers a where a.visitor_id = p_visitor and a.hub = p_hub;
  -- v105: a rolling hub's folded answers count in the total, so the nightly fold (which moves rows from personal_answers
  -- into item_state) leaves a device's count right and it goes on reading only what is new
  roll := exists (select 1 from rolling_hubs r where r.hub = p_hub);
  if roll then
    total := total + coalesce((select sum(i.answers) from item_state i where i.visitor_id = p_visitor and i.hub = p_hub), 0);
  end if;
  if p_after is not null and p_n is not null and p_after >= 0 and p_n >= 0 and p_after <= top then
    if p_n + k = total and k < 5000 then
      select coalesce(('[' || string_agg('[' || to_json(x.qid)::text || ',' || x.t || ',' || x.c || ']', ',' order by x.t, x.id) || ']')::jsonb, '[]'::jsonb)
      into rows
      from (
        select a.id, a.qid, floor(date_part('epoch', a.answered_at))::bigint as t, case when a.correct then 1 else 0 end as c
        from personal_answers a
        where a.visitor_id = p_visitor and a.hub = p_hub and a.id > p_after
      ) x;
      return jsonb_build_object('answers', rows, 'answers_id', top, 'answers_n', total, 'answers_part', true);
    end if;
  end if;
  -- v105: a whole read of a rolling hub also hands over what the answers over 30 days old left (item_state): each
  -- question's [qid, answers, right, latest right (1/0), latest (seconds), spaced review's right in a row, its day], and
  -- the days they were on (xp_daily), which widget/v3.js adds under the answers (so a new phone keeps the schedule)
  return jsonb_build_object('answers', get_my_answers(p_visitor, p_hub), 'answers_id', top, 'answers_n', total,
    'answers_part', false)
    || case when roll then jsonb_build_object(
      'items', coalesce((select jsonb_agg(jsonb_build_array(i.qid, i.answers, i.correct, case when i.last_ok then 1 else 0 end,
                  floor(date_part('epoch', i.last_at))::bigint, i.streak, i.sday::text) order by i.qid)
                from item_state i where i.visitor_id = p_visitor and i.hub = p_hub and i.answers > 0), '[]'::jsonb),
      'item_days', coalesce((select jsonb_agg(x.d::text order by x.d) from xp_daily x where x.visitor_id = p_visitor and x.hub = p_hub), '[]'::jsonb))
    else '{}'::jsonb end;
end;
$function$;

-- ---------------------------------------------------------------- the Insights tab: a rolling hub's folded answers (migration_v101's)
CREATE OR REPLACE FUNCTION public.sh_insights(p_exams jsonb DEFAULT '{}'::jsonb)
 RETURNS jsonb
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
with
ex as (
  select e.key as hub, (e.value #>> '{}')::date as exam
  from jsonb_each(case when jsonb_typeof(p_exams) = 'object' then p_exams else '{}'::jsonb end) e
  where jsonb_typeof(e.value) = 'string' and (e.value #>> '{}') ~ '^\d{4}-\d{2}-\d{2}$'),
-- map each distinct section once (sh_surface per row costs ~30 us x every hourly row); materialized (v83), or PostgreSQL
-- folds this into the join below and calls sh_surface once per hourly row after all (0.7 s of 1.1 on a copy).
-- v101: the daily totals' sections too
secmap as materialized (select s.section, sh_surface(s.section) as surf from
  (select section from activity_hourly union select section from activity_daily) s),
h as (
  select a.hub, a.visitor_id, (a.h at time zone 'America/Chicago')::date as d, m.surf, a.n
  from activity_hourly a join secmap m on m.section = a.section where a.hub <> '' and a.hub !~ '^zz-'),
-- v101: the days past the school year, from their daily totals (activity_daily: no ids, migration_v93)
o as (
  select a.hub, a.day as d, m.surf, a.n
  from activity_daily a join secmap m on m.section = a.section where a.hub <> '' and a.hub !~ '^zz-'),
-- v101: a hub's per-person numbers as the nightly job kept them the night its first day was collapsed (sh_retention_run)
kept as (select hub, kept_on, card, surfaces, checkins from insight_cards_kept),
v as (
  select h.hub, h.visitor_id, count(distinct h.d) as days, sum(h.n) * 25 / 60.0 as mins
  from h group by h.hub, h.visitor_id),
-- v96: with each packed hub's answers from its summary
pa as (select hub, visitor_id, sum(n) as n from (
         select hub, visitor_id, count(*) as n from personal_answers group by hub, visitor_id
         union all select hub, visitor_id, answers from answers_packed
         -- v105: and each rolling hub's folded days
         union all select hub, visitor_id, n from xp_daily) z group by hub, visitor_id),
-- v101: a hub's days and time from the kept hours and the daily totals, from pings (a day gives the same before and after
-- it is collapsed)
t as (
  select x.hub, min(x.d) as first_day, max(x.d) as last_day, max(x.d) filter (where x.old) as collapsed_through,
    round(sum(x.n) * 25 / 60.0) as total_mins,
    round(100.0 * sum(x.n) filter (where x.d between ex.exam - 2 and ex.exam)
          / nullif(sum(x.n) filter (where x.d <= ex.exam), 0)) as last3_pct
  from (select hub, d, n, false as old from h union all select hub, d, n, true from o) x
  left join ex on ex.hub = x.hub group by x.hub),
qs as (select hub, sum(attempts) as attempts, sum(correct) as correct, count(*) as questions from question_stats group by hub),
mk as (select hub, count(*) as mocks, count(distinct visitor_id) as people, round(avg(100.0 * correct / nullif(total, 0))) as avg_pct
       from mock_scores group by hub),
pp as (
  select v.hub, jsonb_build_object(
    'people', count(*),
    'answerers', count(*) filter (where coalesce(pa.n, 0) > 0),
    'answered_50', count(*) filter (where coalesce(pa.n, 0) >= 50),
    'one_day', count(*) filter (where v.days = 1),
    'three_days', count(*) filter (where v.days >= 3),
    'under_5', count(*) filter (where v.mins < 5),
    'median_mins', round(percentile_cont(0.5) within group (order by v.mins)::numeric),
    'p90_mins', round(percentile_cont(0.9) within group (order by v.mins)::numeric),
    'median_answers', round(percentile_cont(0.5) within group (order by coalesce(pa.n, 0))::numeric)) as j
  from v left join pa on pa.hub = v.hub and pa.visitor_id = v.visitor_id group by v.hub),
-- v101: a hub with a kept card reads its per-person numbers there (every person up to the night it was kept); one with
-- neither kept hours nor a card has none
card as (
  select t.hub, k.kept_on, coalesce(k.card, pp.j, jsonb_build_object('people', null, 'answerers', null, 'answered_50', null,
    'one_day', null, 'three_days', null, 'under_5', null, 'median_mins', null, 'p90_mins', null, 'median_answers', null)) as j
  from t left join kept k on k.hub = t.hub left join pp on pp.hub = t.hub),
hubs as (
  select jsonb_agg(c.j || jsonb_build_object(
    'hub', c.hub, 'exam', ex.exam, 'first_day', t.first_day, 'last_day', t.last_day, 'total_mins', t.total_mins,
    'last3_pct', case when ex.exam <= (now() at time zone 'America/Chicago')::date then t.last3_pct end,
    'attempts', coalesce(qs.attempts, 0), 'correct', coalesce(qs.correct, 0), 'questions_seen', coalesce(qs.questions, 0),
    'mocks', coalesce(mk.mocks, 0), 'mock_people', coalesce(mk.people, 0), 'mock_avg_pct', mk.avg_pct,
    'collapsed_through', t.collapsed_through, 'per_person_kept_on', c.kept_on
  ) order by t.total_mins desc) as j
  from card c join t on t.hub = c.hub left join ex on ex.hub = c.hub
  left join qs on qs.hub = c.hub left join mk on mk.hub = c.hub),
surfaces as (
  select jsonb_agg(jsonb_build_object('hub', x.hub, 'surface', x.surf, 'mins', x.mins,
           'people', coalesce((k.surfaces ->> x.surf)::bigint, x.people)) order by x.hub, x.mins desc) as j
  from (select y.hub, y.surf, round(sum(y.n) * 25 / 60.0) as mins, count(distinct y.visitor_id) as people
        from (select hub, surf, n, visitor_id from h union all select hub, surf, n, null from o) y group by y.hub, y.surf) x
  left join kept k on k.hub = x.hub),
features as (
  select jsonb_agg(to_jsonb(x) order by x.hub) as j from (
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
    from feature_events where hub <> '' and hub !~ '^zz-' group by hub) x),
rep as (
  select hub, created_at, resolved, resolved_at, reply from question_flags
  union all select coalesce(hub, ''), created_at, resolved, resolved_at, reply from hub_suggestions),
voice as (
  select jsonb_agg(to_jsonb(x) order by x.reports desc) as j from (
    select hub, count(*) as reports, count(*) filter (where not resolved) as open,
      count(*) filter (where reply is not null) as replied,
      round((percentile_cont(0.5) within group (order by extract(epoch from resolved_at - created_at) / 3600)
        filter (where resolved_at is not null))::numeric, 1) as median_hours_to_resolve,
      max(created_at)::date as last_report
    from rep group by hub) x),
db as (
  select distinct on (hub, exam, visitor_id) hub, exam, visitor_id, answers
  from exam_debriefs where hub !~ '^zz-' order by hub, exam, visitor_id, created_at desc),
checkins as (
  select jsonb_agg(to_jsonb(x) order by x.exam) as j from (
    select db.hub, db.exam, count(*) as people,
      -- v101: a hub with a kept card: the median as it was kept (a person's minutes are only partly kept after it)
      coalesce((select (k.checkins ->> db.exam)::numeric from kept k where k.hub = db.hub),
               round(percentile_cont(0.5) within group (order by coalesce(v.mins, 0))::numeric)) as their_median_mins,
      (select (c.j ->> 'median_mins')::numeric from card c where c.hub = db.hub) as hub_median_mins,
      (select (c.j ->> 'people')::bigint from card c where c.hub = db.hub) as hub_people,
      round(avg((db.answers->>'ready')::numeric) filter (where db.answers->>'ready' ~ '^[1-5]$'), 1) as avg_ready,
      (select jsonb_object_agg(m.k, m.n) from (
         select d2.answers->>'match' as k, count(*) as n from db d2
         where d2.hub = db.hub and d2.exam = db.exam and coalesce(d2.answers->>'match', '') <> '' group by 1) m) as match
    from db left join v on v.hub = db.hub and v.visitor_id = db.visitor_id group by db.hub, db.exam) x),
surveys as (
  select jsonb_build_object('responses', count(*), 'declined', count(*) filter (where answers is null)) as j from survey_responses)
select jsonb_build_object(
  'generated_at', now(),
  'hubs', coalesce((select j from hubs), '[]'::jsonb),
  'surfaces', coalesce((select j from surfaces), '[]'::jsonb),
  'features', coalesce((select j from features), '[]'::jsonb),
  'voice', coalesce((select j from voice), '[]'::jsonb),
  'checkins', coalesce((select j from checkins), '[]'::jsonb),
  'surveys', (select j from surveys))
$function$;

-- ---------------------------------------------------------------- the check-ins against each person's answers: a rolling hub's folded ones
CREATE OR REPLACE FUNCTION public.sh_exam_debriefs()
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE
 SET search_path TO 'public'
AS $function$
begin
  return (
    with d as (select * from exam_debriefs e order by e.created_at desc, e.id desc limit 2000),
    who as (select distinct d.hub, d.visitor_id from d),
    t as (select w.hub, w.visitor_id, coalesce(sum(h.n), 0) * 25 / 60 as minutes
          from who w left join activity_hourly h on h.visitor_id = w.visitor_id and h.hub = w.hub
          group by w.hub, w.visitor_id),
    a0 as (select w.hub, w.visitor_id, count(pa.id) as n, count(pa.id) filter (where pa.correct) as c
          from who w left join personal_answers pa on pa.visitor_id = w.visitor_id and pa.hub = w.hub
          group by w.hub, w.visitor_id),
    -- v96: a packed hub's answers from its summary (the same answered and accuracy)
    -- v105: and a rolling hub's folded days (xp_daily)
    r as (select w.hub, w.visitor_id, coalesce(sum(x.n), 0) as n, coalesce(sum(x.c), 0) as c
          from who w left join xp_daily x on x.visitor_id = w.visitor_id and x.hub = w.hub group by w.hub, w.visitor_id),
    a as (select a0.hub, a0.visitor_id, a0.n + coalesce(p.answers, 0) + r.n as answered,
                 round(100.0 * (a0.c + coalesce(p.correct, 0) + r.c) / nullif(a0.n + coalesce(p.answers, 0) + r.n, 0), 0) as accuracy
          from a0 left join answers_packed p on p.visitor_id = a0.visitor_id and p.hub = a0.hub
          join r on r.hub = a0.hub and r.visitor_id = a0.visitor_id)
    select coalesce(jsonb_agg(jsonb_build_object('hub', d.hub, 'exam', d.exam, 'visitor_id', d.visitor_id, 'answers', d.answers,
        'created_at', d.created_at, 'minutes', t.minutes::bigint, 'answered', a.answered::bigint, 'accuracy', a.accuracy)
      order by d.created_at desc, d.id desc), '[]'::jsonb)
    from d
    join t on t.hub = d.hub and t.visitor_id = d.visitor_id
    join a on a.hub = d.hub and a.visitor_id = d.visitor_id);
end;
$function$;

-- ---------------------------------------------------------------- the drift check: a rolling hub's folded answers
CREATE OR REPLACE FUNCTION public.sh_data_quality()
 RETURNS jsonb
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
select jsonb_build_object(
  'generated_at', now(),
  -- when each source last wrote: a source that stops while pings keep coming is broken tracking, not quiet students
  'last_write', jsonb_build_object(
    'activity_pings', (select max(pinged_at) from activity_pings),
    'personal_answers', (select max(answered_at) from personal_answers),
    'ui_clicks', (select max(day) from ui_clicks),
    'feature_events', (select max(day) from feature_events where hub !~ '^zz-'),
    'search_terms', (select max(day) from search_terms),
    'mock_scores', (select max(created_at) from mock_scores),
    'exam_debriefs', (select max(created_at) from exam_debriefs),
    'survey_responses', (select max(created_at) from survey_responses),
    'question_flags', (select max(created_at) from question_flags)),
  -- rows from test hubs ('zz-...') or with no hub: exclude them, or delete them (vault/tasks retention note)
  'test_rows', jsonb_build_object(
    'feature_events', (select count(*) from feature_events where hub = '' or hub ~ '^zz-'),
    'ui_clicks', (select count(*) from ui_clicks where hub = '' or hub ~ '^zz-'),
    'activity_hourly', (select count(*) from activity_hourly where hub = '' or hub ~ '^zz-'),
    'personal_answers', (select count(*) from personal_answers where hub = '' or hub ~ '^zz-')),
  -- sections sh_surface() can't place: a new mode or sub-view to add to it, or no section at all (`offset 0`, v83: without it
  -- PostgreSQL tests sh_surface on every hourly row before the distinct, 0.7 s of 1.0 on a copy)
  'unmapped_sections', coalesce((select jsonb_agg(jsonb_build_object('hub', x.hub, 'section', x.section, 'pings', x.n,
      'last_day', x.last_day) order by x.n desc) from (
    select a.hub, a.section, sum(a.n) as n, max((a.h at time zone 'America/Chicago')::date) as last_day from activity_hourly a
    join (select s.section from (select distinct section from activity_hourly offset 0) s where sh_surface(s.section) in ('other', 'unknown')) u
      on u.section = a.section
    where a.hub <> '' and a.hub !~ '^zz-' group by 1, 2) x), '[]'::jsonb),
  -- every feature-event family, when it first and last fired: new ones need a row in vault/reference/event-taxonomy.md,
  -- and one that stopped firing while its feature is still up is broken tracking
  'event_families', coalesce((select jsonb_agg(jsonb_build_object('family', x.f, 'first_day', x.first_day,
      'last_day', x.last_day, 'people', x.people, 'kinds', x.kinds) order by x.first_day desc, x.f) from (
    select split_part(split_part(kind, ':', 1), '=', 1) as f, min(day) as first_day, max(day) as last_day,
      count(distinct visitor_id) as people, count(distinct kind) as kinds
    from feature_events where hub <> '' and hub !~ '^zz-' group by 1) x), '[]'::jsonb),
  -- active time counted twice: more than 144 pings (60 min) from one visitor in one hour, e.g. two hubs visible side by side
  'overcount', (select jsonb_build_object('visitor_hours', count(*), 'excess_minutes', coalesce(round(sum(x.t - 144) * 25 / 60.0), 0))
    from (select visitor_id, h, sum(n) as t from activity_hourly group by 1, 2 having sum(n) > 144) x),
  -- writes from a device id after it was linked to another (an old tab still open); they count as an extra person
  -- (one index probe per linked id: a join would scan all of activity_pings, ~2 s)
  'alias_writes', jsonb_build_object(
    'activity_pings', (select coalesce(sum((select count(*) from activity_pings p
                         where p.visitor_id = l.alias_id and p.pinged_at > l.linked_at + interval '1 minute')), 0) from visitor_links l),
    'personal_answers', (select coalesce(sum((select count(*) from personal_answers a
                           where a.visitor_id = l.alias_id and a.answered_at > l.linked_at + interval '1 minute')), 0) from visitor_links l)),
  'identity', jsonb_build_object(
    'visitor_ids', (select count(distinct visitor_id) from activity_visits),
    'linked_aliases', (select count(*) from visitor_links)),
  -- questions answered 20+ times with no picks in question_choices: "most popular wrong answer" can't be read for them
  'choices_missing', coalesce((select jsonb_agg(jsonb_build_object('hub', x.hub, 'answered_20', x.q20, 'no_choices', x.nc)
      order by x.nc desc) from (
    select s.hub, count(*) filter (where s.attempts >= 20) as q20,
      count(*) filter (where s.attempts >= 20 and not exists (select 1 from question_choices c where c.hub = s.hub and c.qid = s.qid)) as nc
    from question_stats s where s.hub <> '' and s.hub !~ '^zz-' group by s.hub) x where x.nc > 0), '[]'::jsonb),
  -- class-wide counters vs each person's rows: they are written by two separate calls and should agree within a few
  'stats_drift', coalesce((select jsonb_agg(jsonb_build_object('hub', q.hub, 'question_stats', q.att, 'personal_answers', coalesce(p.n, 0))
      order by abs(q.att - coalesce(p.n, 0)) desc) from (select hub, sum(attempts) as att from question_stats group by hub) q
    -- v96: with the packed hubs' answers from their summaries
    left join (select hub, sum(n) as n from (select hub, count(*) as n from personal_answers group by hub
                                             union all select hub, answers from answers_packed
                                             -- v105: and each rolling hub's folded days
                                             union all select hub, n from xp_daily) z group by hub) p on p.hub = q.hub
    where abs(q.att - coalesce(p.n, 0)) > 5), '[]'::jsonb),
  'storage', jsonb_build_object(
    'database_mb', round(pg_database_size(current_database()) / 1048576.0),
    'pings_last_7_days', (select count(*) from activity_pings where pinged_at > now() - interval '7 days'),
    'answers_last_7_days', (select count(*) from personal_answers where answered_at > now() - interval '7 days'),
    'tables', (select jsonb_agg(jsonb_build_object('table', c.relname, 'mb', round(pg_total_relation_size(c.oid) / 1048576.0, 1),
        'rows', greatest(c.reltuples, 0)::bigint) order by pg_total_relation_size(c.oid) desc)
      from pg_class c join pg_namespace n on n.oid = c.relnamespace
      where n.nspname = 'public' and c.relkind = 'r' and pg_total_relation_size(c.oid) > 1048576)))
$function$;

-- ---------------------------------------------------------------- Ask Timmy: "answered" counts a rolling hub's folded answers
CREATE OR REPLACE FUNCTION public.timmy_begin(p_visitor text, p_hub text, p_chat uuid, p_text text, p_context jsonb, p_request text DEFAULT NULL::text, p_qid text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare cfg record; t text := btrim(coalesce(p_text, '')); today date := (now() at time zone 'America/Chicago')::date;
  prev record; n int; spent numeric; ch uuid; mid bigint; hist jsonb; ans boolean := false; rep record;
begin
  if p_visitor is null or length(p_visitor) not between 1 and 80 or p_hub is null or p_hub !~ '^[a-z0-9][a-z0-9-]{0,39}$'
     or length(t) not between 1 and 1000
     or (p_context is not null and (jsonb_typeof(p_context) <> 'object' or length(p_context::text) > 6000))
     or (p_request is not null and p_request !~ '^[A-Za-z0-9_-]{8,64}$')
     or (p_qid is not null and length(p_qid) not between 1 and 80) then
    return jsonb_build_object('ok', false, 'error', 'bad');
  end if;
  select * into cfg from timmy_config where id;
  if not found or not cfg.enabled then return jsonb_build_object('ok', false, 'error', 'off'); end if;
  perform pg_advisory_xact_lock(hashtext('timmy|' || p_visitor));

  -- a retried send: the same answer again, or wait for the one in flight
  if p_request is not null then
    select m.id, m.chat_id, m.created_at, c.visitor_id into prev from timmy_messages m join timmy_chats c on c.id = m.chat_id where m.request_id = p_request;
    if found then
      if prev.visitor_id <> p_visitor then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
      select id, reply into rep from timmy_messages where reply_to = prev.id;
      if found and rep.reply is not null then
        return jsonb_build_object('ok', true, 'repeat', true, 'chat', prev.chat_id, 'message', rep.id, 'reply', rep.reply);
      end if;
      if prev.created_at > now() - interval '2 minutes' then return jsonb_build_object('ok', false, 'error', 'busy'); end if;
      -- asked over 2 minutes ago and never answered (the function stopped): ask again as a new message
      delete from timmy_messages where id = prev.id;
      update timmy_chats set messages = greatest(0, messages - 1) where id = prev.chat_id;
    end if;
  end if;

  -- one question at a time
  if exists (select 1 from timmy_messages m join timmy_chats c on c.id = m.chat_id
             where c.visitor_id = p_visitor and m.who = 'student' and m.created_at > now() - interval '2 minutes'
               and not exists (select 1 from timmy_messages r where r.reply_to = m.id)) then
    return jsonb_build_object('ok', false, 'error', 'busy');
  end if;

  -- this person's messages today (an answer that failed doesn't count)
  select count(*) into n from timmy_messages m join timmy_chats c on c.id = m.chat_id
    where c.visitor_id = p_visitor and m.who = 'student' and m.day = today
      and not exists (select 1 from timmy_messages r where r.reply_to = m.id and r.kind = 'error');
  if n >= cfg.per_visitor_day then return jsonb_build_object('ok', false, 'error', 'limit'); end if;

  -- the site's spend today: what answers cost, plus what questions in flight hold
  perform pg_advisory_xact_lock(hashtext('timmy-spend'));
  select coalesce(sum(cost_usd), 0) + coalesce(sum(reserve_usd) filter (where created_at > now() - interval '5 minutes'), 0)
    into spent from timmy_messages where day = today;
  if spent + cfg.reserve_usd > cfg.day_cap_usd then return jsonb_build_object('ok', false, 'error', 'cap'); end if;

  -- the chat
  if p_chat is not null then select id into ch from timmy_chats where id = p_chat and visitor_id = p_visitor and hub = p_hub; end if;
  if ch is null then insert into timmy_chats (visitor_id, hub) values (p_visitor, p_hub) returning id into ch; end if;
  select coalesce(jsonb_agg(jsonb_build_object('who', h.who, 'text', h.text, 'kind', h.kind, 'sent', h.sent, 'raw', h.raw) order by h.id), '[]'::jsonb)
    into hist from (select * from timmy_messages where chat_id = ch order by id desc limit 10) h;
  insert into timmy_messages (chat_id, who, text, context, request_id, reserve_usd)
    values (ch, 'student', t, p_context, p_request, cfg.reserve_usd) returning id into mid;
  update timmy_chats set last_at = now(), messages = messages + 1 where id = ch;

  if p_qid is not null and p_hub <> 'dashboard' then
    ans := exists (select 1 from personal_answers where visitor_id = p_visitor and hub = p_hub and qid = p_qid)
      -- v105: or folded on a rolling hub (over 30 days old)
      or exists (select 1 from item_state i where i.visitor_id = p_visitor and i.hub = p_hub and i.qid = p_qid);
  end if;
  return jsonb_build_object('ok', true, 'chat', ch, 'message', mid, 'history', hist, 'answered', ans,
    'spent', round(spent, 4), 'cap', cfg.day_cap_usd);
end;
$function$;

-- ---------------------------------------------------------------- packing a down hub: never a rolling one (migration_v96's)
CREATE OR REPLACE FUNCTION public.sh_pack_answers(p_hub text, p_before timestamp with time zone, p_max integer DEFAULT 20000, p_apply boolean DEFAULT false)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v text; n_people int := 0; n_ans bigint := 0; n_aw bigint := 0; k bigint; s record;
  t_xp int; t_base int; t_at timestamptz; t_d date; t_n int;
begin
  if not exists (select 1 from hubs_down d where d.hub = p_hub) then
    raise exception 'sh_pack_answers: % is not in hubs_down (its page is up)', p_hub;
  end if;
  if p_before is null then raise exception 'sh_pack_answers: no cutoff'; end if;
  -- v105: a rolling hub keeps part of its answers in item_state and xp_daily, which the summary doesn't read; it is taken
  -- off rolling_hubs by hand, after folding its answers into a summary, when its page comes down (vault/tasks/inbox.md)
  if exists (select 1 from rolling_hubs r where r.hub = p_hub) then
    raise exception 'sh_pack_answers: % is a rolling hub (rolling_hubs)', p_hub;
  end if;   -- the nightly job passes now() - 30 days
  if not p_apply then
    select coalesce(sum(r.n), 0), count(*) into n_ans, n_people from sh_pack_due(p_hub, p_before) r;
    return jsonb_build_object('hub', p_hub, 'applied', false, 'people', n_people, 'answers', n_ans,
      'awards', (select count(*) from sh_pack_due(p_hub, p_before) r join personal_answers a on a.visitor_id = r.visitor_id and a.hub = p_hub
                 join xp_awards w on w.visitor_id = a.visitor_id and w.key = 'a:' || a.id));
  end if;
  perform set_config('sh.packing', 'on', true);
  for v in select r.visitor_id from sh_pack_due(p_hub, p_before) r order by 1 loop
    exit when n_ans >= coalesce(p_max, 20000);
    perform pg_advisory_xact_lock(hashtext('xp|' || v));   -- the same lock as an answer save and a rebuild
    create temp table if not exists sh_pack_rows (id bigint primary key, qid text, correct boolean, t timestamptz, v2 boolean) on commit drop;
    truncate sh_pack_rows;
    insert into sh_pack_rows
      select a.id, a.qid, a.correct, a.answered_at, exists (select 1 from answer_xp x where x.answer_id = a.id)
      from personal_answers a where a.visitor_id = v and a.hub = p_hub;
    -- each number as the readers work it out from the rows: sh_xp_rebuild's xp_days (rn per question and outcome, the
    -- release's answers paying nothing there), get_hub_mastery's latest try (the later id on a tie), sh_insight_retries
    with r as (
      select p.*, (p.t at time zone 'America/Chicago')::date as d,
        row_number() over (partition by p.qid, p.correct order by p.t) as rn,
        row_number() over (partition by p.qid order by p.t, p.id) as k1,
        row_number() over (partition by p.qid order by p.t desc, p.id desc) as kl,
        lag(p.correct) over (partition by p.qid order by p.t, p.id) as prev_ok,
        p.t - lag(p.t) over (partition by p.qid order by p.t, p.id) as gap,
        row_number() over (partition by p.qid order by p.t, p.id) as kr
      from sh_pack_rows p
    ), dd as (
      select r.d, count(*)::int as n, (count(*) filter (where r.correct))::int as c,
        coalesce(sum(case when r.v2 then 0 when r.correct and r.rn = 1 then 10 when r.correct then 2 else 1 end), 0)::int as raw
      from r group by r.d
    ), gg as (
      select case when gap < interval '10 minutes' then 1 when gap < interval '1 day' then 2 when gap < interval '3 days' then 3 else 4 end as ord,
        prev_ok, count(*) as n, sum(correct::int) as ok
      from r where kr > 1 group by 1, 2
    )
    select count(*)::int as answers, (count(*) filter (where r.correct))::int as correct, count(distinct r.qid)::int as questions,
      (count(*) filter (where r.k1 = 1 and r.correct))::int as firsts_correct, (count(*) filter (where r.kl = 1 and r.correct))::int as latest_correct,
      min(r.t) as first_at, max(r.t) as last_at,
      (select jsonb_object_agg(dd.d::text, jsonb_build_array(dd.n, dd.c, dd.raw)) from dd) as day_rows,
      jsonb_build_object(
        'first_tries', count(*) filter (where r.kr = 1), 'first_ok', count(*) filter (where r.kr = 1 and r.correct),
        'retries', count(*) filter (where r.kr > 1), 'retries_of_right', count(*) filter (where r.kr > 1 and r.prev_ok),
        'quick_retries_of_missed', count(*) filter (where r.kr > 1 and not r.prev_ok and r.gap < interval '10 minutes'),
        -- (the report sums these, so a hub with no such retry reads null there: kept as null here too)
        'quick_retries_of_missed_ok', nullif(count(*) filter (where r.kr > 1 and not r.prev_ok and r.gap < interval '10 minutes'), 0)
          * 0 + count(*) filter (where r.kr > 1 and not r.prev_ok and r.gap < interval '10 minutes' and r.correct),
        'late_retries_of_missed', count(*) filter (where r.kr > 1 and not r.prev_ok and r.gap >= interval '1 day'),
        'late_retries_of_missed_ok', nullif(count(*) filter (where r.kr > 1 and not r.prev_ok and r.gap >= interval '1 day'), 0)
          * 0 + count(*) filter (where r.kr > 1 and not r.prev_ok and r.gap >= interval '1 day' and r.correct))
      || coalesce((select jsonb_object_agg('gap' || gg.ord || case when gg.prev_ok then 'r' else 'm' end, jsonb_build_array(gg.n, gg.ok)) from gg), '{}'::jsonb)
        as retries
      into s from r;
    select coalesce(sum(w.xp), 0)::int, coalesce(sum(w.base), 0)::int, max(w.at), max(w.d), count(*)::int
      into t_xp, t_base, t_at, t_d, t_n
      from xp_awards w join sh_pack_rows p on w.key = 'a:' || p.id where w.visitor_id = v and w.src = 'answer';
    insert into answers_packed as t (visitor_id, hub, answers, correct, questions, firsts_correct, latest_correct, days, first_at, last_at,
                                     medal, xp, base, crowns, day_rows, retries)
      values (v, p_hub, s.answers, s.correct, s.questions, s.firsts_correct, s.latest_correct,
              (select count(*) from jsonb_object_keys(s.day_rows)), s.first_at, s.last_at,
              coalesce((select max(case a.kind when 'mastery-bronze' then 1 when 'mastery-silver' then 2 when 'mastery-gold' then 3 when 'mastery-crown' then 4 end)
                        from achievements a where a.visitor_id = v and a.hub = p_hub and a.kind like 'mastery-%'), 0),
              t_xp, t_base, t_base / 2, s.day_rows, s.retries)
      on conflict (visitor_id, hub) do update set
        answers = t.answers + excluded.answers, correct = t.correct + excluded.correct, questions = t.questions + excluded.questions,
        firsts_correct = t.firsts_correct + excluded.firsts_correct, latest_correct = t.latest_correct + excluded.latest_correct,
        day_rows = sh_pack_merge(t.day_rows, excluded.day_rows),
        days = (select count(*) from jsonb_object_keys(sh_pack_merge(t.day_rows, excluded.day_rows))),
        first_at = least(t.first_at, excluded.first_at), last_at = greatest(t.last_at, excluded.last_at),
        medal = greatest(t.medal, excluded.medal), xp = t.xp + excluded.xp, base = t.base + excluded.base,
        crowns = (t.base + excluded.base) / 2, retries = sh_pack_merge(t.retries, excluded.retries), packed_at = now();
    -- the answers' awards: one row with the same base and paid XP (xp_award_totals moves by the difference: none in XP)
    if t_n > 0 and t_base > 0 then
      insert into xp_awards as w (visitor_id, key, src, hub, base, xp, at, d)
        values (v, 'pack:' || p_hub || ':' || v, 'answer', p_hub, t_base, t_xp, t_at, t_d)
        on conflict (visitor_id, key) do update set base = w.base + excluded.base, xp = w.xp + excluded.xp,
          at = greatest(w.at, excluded.at), d = greatest(w.d, excluded.d);
    end if;
    delete from xp_awards w using sh_pack_rows p where w.visitor_id = v and w.src = 'answer' and w.key = 'a:' || p.id;
    get diagnostics k = row_count; n_aw := n_aw + k;
    delete from personal_answers a using sh_pack_rows p where a.id = p.id;   -- answer_xp goes with it (on delete cascade)
    get diagnostics k = row_count; n_ans := n_ans + k;
    delete from xp_seen x where x.visitor_id = v and x.hub = p_hub;
    n_people := n_people + 1;
  end loop;
  perform set_config('sh.packing', 'off', true);
  return jsonb_build_object('hub', p_hub, 'applied', true, 'people', n_people, 'answers', n_ans, 'awards', n_aw,
    'left', (select count(*) from sh_pack_due(p_hub, p_before)));
end;
$function$;

-- ---------------------------------------------------------------- the nightly job: a rolling hub's answers folded at 30 days (migration_v101's, with the fold step)
CREATE OR REPLACE FUNCTION public.sh_retention_run(p_apply boolean DEFAULT false)
 RETURNS jsonb
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
declare
  c jsonb := '{}'::jsonb;
  k bigint;
  hd text;
  cut_pings timestamptz := now() - interval '3 days';   -- v74: 3 days (Sam, 2026-11-18), was 30
  cut_reach date := current_date - 30;                  -- v95: 30 days (Sam, 2026-11-22), was 90
  cut_events date := current_date - 60;                 -- v95: 60 days (Sam, 2026-11-22), was 180
  -- v93: the school year. Per-person time and question-health rows are kept 365 days, counted in whole Central days, so a
  -- day is collapsed all at once on the night it turns a year old (and an hour never splits across two runs).
  cut_year timestamptz := (((now() at time zone 'America/Chicago')::date - 365)::timestamp at time zone 'America/Chicago');
  -- v96: a hub's answers are packed once its page has been down 30 days, those more than 30 days old, 20,000 a night
  cut_pack timestamptz := now() - interval '30 days';
  due_day date := (now() at time zone 'America/Chicago')::date - 30;
  left_n bigint := 20000;
  pr jsonb;
  np bigint := 0;
  -- v105: a rolling hub's answers in whole Central days more than 30 days old, at most about 30,000 a night
  roll_day date := (now() at time zone 'America/Chicago')::date - 30;
  roll_left bigint := 30000;
  nf bigint := 0;
begin
  -- raw pings older than 3 days, and test or blank-hub pings; their hours stay in activity_hourly / activity_visits
  if p_apply then
    perform set_config('sh.keep_rollups', 'on', true);
    delete from activity_pings where pinged_at < cut_pings or hub = '' or hub ~ '^zz-';
    get diagnostics k = row_count;
    perform set_config('sh.keep_rollups', 'off', true);
  else
    select count(*) into k from activity_pings where pinged_at < cut_pings or hub = '' or hub ~ '^zz-';
  end if;
  c := c || jsonb_build_object('activity_pings', k);

  -- v95: who tapped what, older than 30 days: day x page x target with people counts, then the per-person rows go
  -- (ui_clicks keeps the counts, with no ids)
  if p_apply then
    insert into ui_click_reach_daily (day, hub, target, people)
      select day, hub, target, count(*) from ui_click_reach          -- one row per visitor (the primary key)
      where day < cut_reach and hub <> '' and hub !~ '^zz-' group by 1, 2, 3
      on conflict (day, hub, target) do update set people = ui_click_reach_daily.people + excluded.people;
    delete from ui_click_reach where day < cut_reach or hub = '' or hub ~ '^zz-'; get diagnostics k = row_count;
  else select count(*) into k from ui_click_reach where day < cut_reach or hub = '' or hub ~ '^zz-'; end if;
  c := c || jsonb_build_object('ui_click_reach', k);

  -- feature events older than 60 days (v95; 180 before): day x page x kind with people counts, then the per-person rows go
  if p_apply then
    insert into feature_daily (day, hub, kind, people, n)
      select day, hub, kind, count(distinct visitor_id), sum(n) from feature_events
      where day < cut_events and hub <> '' and hub !~ '^zz-' group by 1, 2, 3
      on conflict (day, hub, kind) do update set people = feature_daily.people + excluded.people, n = feature_daily.n + excluded.n;
    delete from feature_events where day < cut_events or hub = '' or hub ~ '^zz-'; get diagnostics k = row_count;
  else select count(*) into k from feature_events where day < cut_events or hub = '' or hub ~ '^zz-'; end if;
  c := c || jsonb_build_object('feature_events', k);

  -- the other rollups and counters: test hubs and blank hubs only
  if p_apply then
    delete from activity_hourly where hub = '' or hub ~ '^zz-'; get diagnostics k = row_count; c := c || jsonb_build_object('activity_hourly_test', k);
    delete from ui_clicks where hub = '' or hub ~ '^zz-'; get diagnostics k = row_count; c := c || jsonb_build_object('ui_clicks_test', k);
  else
    c := c || jsonb_build_object('activity_hourly_test', (select count(*) from activity_hourly where hub = '' or hub ~ '^zz-'),
                                 'ui_clicks_test', (select count(*) from ui_clicks where hub = '' or hub ~ '^zz-'));
  end if;

  -- v101: a hub's per-person numbers on the Insights tab, kept the night its first day is collapsed (below), since a
  -- person's days and minutes can't be worked out again from the daily totals: sh_insights once, only on a night some hub
  -- with hours past the school year has no card yet (insight_cards_kept; sh_insights reads it from then on)
  select count(distinct a.hub) into k from activity_hourly a
  where a.h < cut_year and a.hub <> '' and a.hub !~ '^zz-' and not exists (select 1 from insight_cards_kept i where i.hub = a.hub);
  if p_apply and k > 0 then
    with s as materialized (select sh_insights('{}'::jsonb) as j),
    due as (select distinct a.hub from activity_hourly a
            where a.h < cut_year and a.hub <> '' and a.hub !~ '^zz-' and not exists (select 1 from insight_cards_kept i where i.hub = a.hub))
    insert into insight_cards_kept (hub, kept_on, card, surfaces, checkins)
      select x->>'hub', (now() at time zone 'America/Chicago')::date,
        (select jsonb_object_agg(e.key, e.value) from jsonb_each(x) e
         where e.key in ('people', 'answerers', 'answered_50', 'one_day', 'three_days', 'under_5', 'median_mins', 'p90_mins', 'median_answers')),
        coalesce((select jsonb_object_agg(y->>'surface', y->'people') from s s2, jsonb_array_elements(s2.j->'surfaces') y
                  where y->>'hub' = x->>'hub'), '{}'::jsonb),
        coalesce((select jsonb_object_agg(y->>'exam', y->'their_median_mins') from s s2, jsonb_array_elements(s2.j->'checkins') y
                  where y->>'hub' = x->>'hub'), '{}'::jsonb)
      from s, jsonb_array_elements(s.j->'hubs') x where x->>'hub' in (select hub from due)
      on conflict (hub) do nothing;
    get diagnostics k = row_count;
  end if;
  c := c || jsonb_build_object('insight_cards_kept', k);

  -- v93: hub time older than the school year. First what its hours paid in time crowns (sh_time_crowns: 100 crowns per
  -- hour of hub time, at most 144 pings a clock hour), kept per visitor as capped pings in activity_time_kept, so no
  -- balance moves; then hub x section x day totals with people counts and no ids (activity_daily); then the per-person
  -- hours go. Test and blank hubs pay nothing (the same filter as sh_time_crowns) and the test step above deletes them.
  if p_apply then
    insert into activity_time_kept (visitor_id, n)
      select t.visitor_id, sum(least(t.n, 144)) from
        (select visitor_id, h, sum(n) as n from activity_hourly
         where h < cut_year and hub <> '' and hub <> 'zz-test' group by 1, 2) t
      group by 1
      on conflict (visitor_id) do update set n = activity_time_kept.n + excluded.n, updated_at = now();
    insert into activity_daily (day, hub, section, people, n)
      select (h at time zone 'America/Chicago')::date, hub, section, count(distinct visitor_id), sum(n) from activity_hourly
      where h < cut_year and hub <> '' and hub !~ '^zz-' group by 1, 2, 3
      on conflict (day, hub, section) do update set people = activity_daily.people + excluded.people, n = activity_daily.n + excluded.n;
    delete from activity_hourly where h < cut_year; get diagnostics k = row_count;
  else select count(*) into k from activity_hourly where h < cut_year; end if;
  c := c || jsonb_build_object('activity_hourly_year', k);

  -- v93: visits that ended before the school year: visits and people per Central day (of the visit's start), no ids
  if p_apply then
    insert into activity_visits_daily (day, visits, people)
      select (first_at at time zone 'America/Chicago')::date, count(*), count(distinct visitor_id) from activity_visits
      where last_at < cut_year group by 1
      on conflict (day) do update set visits = activity_visits_daily.visits + excluded.visits,
        people = activity_visits_daily.people + excluded.people;
    delete from activity_visits where last_at < cut_year; get diagnostics k = row_count;
  else select count(*) into k from activity_visits where last_at < cut_year; end if;
  c := c || jsonb_build_object('activity_visits_year', k);

  -- v93: question health older than the school year (Sam, 2026-11-21: "Collapse after the year"): day x hub x question x
  -- version totals (answers, right, first tries and retries, unanswered reads, the picks, median times, people), no ids.
  -- Question health itself reads 120 days; question_stats and question_choices keep the all-time class totals already.
  -- Since v95 this only reaches a live hub's rows: a hub whose page is down is rolled up by the step after it.
  if p_apply then
    insert into question_events_daily (day, hub, qid, v, people, answers, correct, firsts, firsts_correct, retries,
                                       retries_correct, views, med_ms, med_expl_ms, choices)
      select d.day, d.hub, d.qid, d.v, d.people, d.answers, d.correct, d.firsts, d.firsts_correct, d.retries, d.retries_correct,
             d.views, d.med_ms, d.med_expl_ms,
             coalesce((select jsonb_object_agg(x.choice, x.n) from
                        (select e.choice::text as choice, count(*) as n from question_events e
                         where e.at < cut_year and e.kind = 'answer' and e.choice is not null
                           and (e.at at time zone 'America/Chicago')::date = d.day and e.hub = d.hub and e.qid = d.qid and e.v = d.v
                         group by 1) x), '{}'::jsonb)
      from (select (at at time zone 'America/Chicago')::date as day, hub, qid, v,
                   count(distinct visitor_id) as people,
                   count(*) filter (where kind = 'answer') as answers,
                   count(*) filter (where kind = 'answer' and correct) as correct,
                   count(*) filter (where kind = 'answer' and try = 1) as firsts,
                   count(*) filter (where kind = 'answer' and try = 1 and correct) as firsts_correct,
                   count(*) filter (where kind = 'answer' and try > 1) as retries,
                   count(*) filter (where kind = 'answer' and try > 1 and correct) as retries_correct,
                   count(*) filter (where kind = 'view') as views,
                   (percentile_cont(0.5) within group (order by ms) filter (where kind = 'answer'))::int as med_ms,
                   (percentile_cont(0.5) within group (order by expl_ms) filter (where kind = 'answer'))::int as med_expl_ms
            from question_events where at < cut_year and hub <> '' and hub !~ '^zz-' group by 1, 2, 3, 4) d
      on conflict (day, hub, qid, v) do update set
        people = question_events_daily.people + excluded.people, answers = question_events_daily.answers + excluded.answers,
        correct = question_events_daily.correct + excluded.correct, firsts = question_events_daily.firsts + excluded.firsts,
        firsts_correct = question_events_daily.firsts_correct + excluded.firsts_correct,
        retries = question_events_daily.retries + excluded.retries,
        retries_correct = question_events_daily.retries_correct + excluded.retries_correct,
        views = question_events_daily.views + excluded.views,
        med_ms = coalesce(question_events_daily.med_ms, excluded.med_ms),
        med_expl_ms = coalesce(question_events_daily.med_expl_ms, excluded.med_expl_ms),
        choices = (select coalesce(jsonb_object_agg(z.k, z.n), '{}'::jsonb) from
                    (select u.k, sum(u.n)::int as n from
                      (select key as k, value::int as n from jsonb_each_text(question_events_daily.choices)
                       union all select key, value::int from jsonb_each_text(excluded.choices)) u group by u.k) z);
    delete from question_events where at < cut_year; get diagnostics k = row_count;
  else select count(*) into k from question_events where at < cut_year; end if;
  c := c || jsonb_build_object('question_events_year', k);

  -- v95: question health of a hub whose page came down (Sam, 2026-11-22): rolled up the same way, then deleted, a hub at
  -- a time (hubs_down, written by the After merge workflow). Every night, for rows a page sent after it came down too.
  k := 0;
  for hd in select d.hub from hubs_down d where exists (select 1 from question_events e where e.hub = d.hub) order by d.day, d.hub loop
    if p_apply then k := k + sh_retention_hub_down(hd);
    else k := k + (select count(*) from question_events where hub = hd); end if;
  end loop;
  c := c || jsonb_build_object('question_events_down', k);

  -- v96: the answers of a hub whose page came down 30 or more days ago (Sam, 2026-11-22: "30 days after a hub's page comes
  -- down, each person's answers for it are packed into one summary row per hub"), a person at a time, at most about
  -- 20,000 answers a night (whole people), oldest hub first; nobody's XP, crowns, rank, trophies, medals or boards move.
  -- A dry run counts every answer due, past tonight's 20,000 too.
  k := 0;
  for hd in select d.hub from hubs_down d where d.day <= due_day
      and not exists (select 1 from rolling_hubs r where r.hub = d.hub)   -- v105: never a rolling hub
      and exists (select 1 from personal_answers a where a.hub = d.hub) order by d.day, d.hub loop
    if p_apply then
      exit when left_n <= 0;
      pr := sh_pack_answers(hd, cut_pack, left_n::int, true);
      k := k + (pr->>'answers')::bigint; np := np + (pr->>'people')::bigint; left_n := left_n - (pr->>'answers')::bigint;
    else
      select k + coalesce(sum(r.n), 0), np + count(*) into k, np from sh_pack_due(hd, cut_pack) r;
    end if;
  end loop;
  c := c || jsonb_build_object('answers_packed', k, 'answers_packed_people', np);

  -- v105: a rolling hub's answers (rolling_hubs: boards), every night: each person's answers on Central days more than 30
  -- days ago are folded into item_state (each question's answers, right, latest and spaced-review state) and xp_daily (each
  -- day's answers, right and what they paid), with one award row a person for their XP, then deleted (sh_roll_fold).
  -- Nobody's XP, crowns, rank, trophies, medals or boards move. A dry run counts every answer due.
  k := 0;
  for hd in select r.hub from rolling_hubs r order by r.hub loop
    if p_apply then
      exit when roll_left <= 0;
      pr := sh_roll_fold(hd, roll_day, roll_left::int, true);
      k := k + (pr->>'answers')::bigint; nf := nf + (pr->>'people')::bigint; roll_left := roll_left - (pr->>'answers')::bigint;
    else
      select k + coalesce(sum(r.n), 0), nf + count(*) into k, nf from sh_roll_due(hd, roll_day) r;
    end if;
  end loop;
  c := c || jsonb_build_object('answers_folded', k, 'answers_folded_people', nf);

  -- reports and suggestions: the sender's id goes 120 days after the reply (the reply has reached their Inbox by then)
  if p_apply then
    update question_flags set visitor_id = null where visitor_id is not null and resolved and resolved_at < now() - interval '120 days';
    get diagnostics k = row_count; c := c || jsonb_build_object('question_flags_ids', k);
    update hub_suggestions set visitor_id = null where visitor_id is not null and resolved and resolved_at < now() - interval '120 days';
    get diagnostics k = row_count; c := c || jsonb_build_object('hub_suggestions_ids', k);
  else
    c := c || jsonb_build_object(
      'question_flags_ids', (select count(*) from question_flags where visitor_id is not null and resolved and resolved_at < now() - interval '120 days'),
      'hub_suggestions_ids', (select count(*) from hub_suggestions where visitor_id is not null and resolved and resolved_at < now() - interval '120 days'));
  end if;

  -- exam check-ins: compared with the person's own use only in that hub's retrospective; the id goes after a year
  if p_apply then
    update exam_debriefs set visitor_id = 'anon-' || id where visitor_id !~ '^anon-' and created_at < now() - interval '1 year';
    get diagnostics k = row_count;
  else select count(*) into k from exam_debriefs where visitor_id !~ '^anon-' and created_at < now() - interval '1 year'; end if;
  c := c || jsonb_build_object('exam_debriefs_ids', k);

  -- surveys: "No thanks" rows only stop a live survey asking twice; answers lose their id 90 days after it closed
  -- (closed = not active, or past ends_at; when it closed = ends_at, else its last response)
  if p_apply then
    delete from survey_responses r using surveys s where s.id = r.survey_id and r.answers is null
      and (not s.active or s.ends_at < now());
    get diagnostics k = row_count; c := c || jsonb_build_object('survey_declines', k);
    update survey_responses r set visitor_id = 'anon-' || r.id from surveys s
      where s.id = r.survey_id and r.answers is not null and r.visitor_id !~ '^anon-' and (not s.active or s.ends_at < now())
        and coalesce(s.ends_at, (select max(x.created_at) from survey_responses x where x.survey_id = s.id)) < now() - interval '90 days';
    get diagnostics k = row_count; c := c || jsonb_build_object('survey_answer_ids', k);
  else
    c := c || jsonb_build_object(
      'survey_declines', (select count(*) from survey_responses r join surveys s on s.id = r.survey_id
                          where r.answers is null and (not s.active or s.ends_at < now())),
      'survey_answer_ids', (select count(*) from survey_responses r join surveys s on s.id = r.survey_id
                            where r.answers is not null and r.visitor_id !~ '^anon-' and (not s.active or s.ends_at < now())
                              and coalesce(s.ends_at, (select max(x.created_at) from survey_responses x where x.survey_id = s.id)) < now() - interval '90 days'));
  end if;

  -- the idea board: an idea hidden (by three reports, or by Sam) and not restored for 90 days goes, with its votes,
  -- reports and Inbox notes (they go with their idea: on delete cascade). Sam, 2026-11-11.
  if p_apply then delete from ideas where hidden and hidden_at < now() - interval '90 days'; get diagnostics k = row_count;
  else select count(*) into k from ideas where hidden and hidden_at < now() - interval '90 days'; end if;
  c := c || jsonb_build_object('ideas_hidden', k);

  -- device-link attempts: only the last hour is read (the rate limit)
  if p_apply then delete from link_attempts where tried_at < now() - interval '7 days'; get diagnostics k = row_count;
  else select count(*) into k from link_attempts where tried_at < now() - interval '7 days'; end if;
  c := c || jsonb_build_object('link_attempts', k);

  if p_apply then
    analyze activity_pings;
    insert into retention_runs (database_mb, counts) values (round(pg_database_size(current_database()) / 1048576.0, 1), c);
  end if;
  return jsonb_build_object('applied', p_apply, 'counts', c,
    'cutoffs', jsonb_build_object('activity_pings', cut_pings, 'ui_click_reach', cut_reach, 'feature_events', cut_events,
                                  'school_year', cut_year, 'answers_packed', cut_pack, 'answers_folded', roll_day));
end;
$function$;

-- ====================================================================== checks after applying (read-only)
-- the new tables closed to the page, the list has boards:
--   select c.relname, c.relrowsecurity, has_table_privilege('anon', c.oid, 'select') from pg_class c
--     where c.oid in ('public.rolling_hubs'::regclass, 'public.item_state'::regclass, 'public.xp_daily'::regclass);
--   select * from rolling_hubs;
-- what tonight's run would fold (nothing until boards is live):
--   select sh_retention_run()->'counts'->>'answers_folded';
-- once boards folds, every person's folded answers on it equal their folded days (counts only, nothing per person leaves):
--   select count(*) from (select visitor_id, sum(answers) a from item_state where hub = 'boards' group by 1) i
--     full join (select visitor_id, sum(n) n from xp_daily where hub = 'boards' group by 1) x using (visitor_id)
--     where i.a is distinct from x.n;
