-- Daily lessons refresh: what changed across ALL hubs since the last refresh (Supabase connector, execute_sql, read-only).
-- Replace every :since with the "Last refreshed" date from LESSONS.md in quotes, e.g. '2026-09-29'.
-- Read with tools/lessons-refresh.md. For a full per-hub retrospective use tools/retro.sql instead.
-- Clicks and feature events (ui_clicks, ui_click_reach, feature_events and their daily totals) are on the analytics
-- database since 2026-12-01: run the queries marked [study-hubs-2] on study-hubs-2 (project cvqlahxphvexsjrrygjm), the rest on the class's
-- (vault/reference/analytics-database.md).
-- Time: each activity ping = 25 s of active time. Dates are Central time.
-- Running them (vault/how-to/run-sql-on-the-live-database.md): each query is its own execute_sql call, starting with
-- `set local statement_timeout = '5s';` (the connector itself allows 2 minutes, and a call returns only its last result),
-- one call at a time, never several at once. On a throwaway copy at 1.5 times the class's size (2026-11-18) each takes
-- under 0.1 s. One that stops at the limit waits for the quiet hours (1 to 5 am Central), never re-sent at once.

-- 1. Student voice first: every report, suggestion, check-in and survey answer since the last refresh (all of them)
select 'flag' kind, hub, note text, resolved, created_at from question_flags where created_at >= :since::date
union all select 'suggestion', hub, note, resolved, created_at from hub_suggestions where created_at >= :since::date
order by created_at;
-- unresolved reports of any age (a report stays open until it is fixed or answered)
select 'flag' kind, id, hub, note, created_at from question_flags where not coalesce(resolved, false)
union all select 'suggestion', id, hub, note, created_at from hub_suggestions where not coalesce(resolved, false)
order by created_at;
select hub, exam, answers, created_at from exam_debriefs where created_at >= :since::date order by created_at;
select s.slug, r.answers, r.created_at from survey_responses r join surveys s on s.id = r.survey_id
where r.created_at >= :since::date and r.answers is not null order by r.created_at;

-- 2. Searches with no results since the last refresh (missing content, synonyms, abbreviations)
select hub, term, sum(searches) searches from search_terms
where day >= :since::date and hits = 0 group by 1, 2 order by 3 desc limit 60;

-- 3. Use per hub since the last refresh: people, minutes, top sections
--    (activity_hourly: n pings of 25 s per hour, hub, section and person; raw pings are kept 3 days only, migration_v74).
--    A :since more than a year back reaches days collapsed into activity_daily (no ids, migration_v93): their minutes count,
--    and their people are the most on one day in one section (a floor).
select hub, greatest(count(distinct visitor_id), max(people)) people, sum(n)::bigint * 25 / 60 mins from (
  select hub, visitor_id, n, null::int people from activity_hourly where h >= :since::date
  union all select hub, null, n, people from activity_daily where day >= :since::date) t
group by 1 order by 3 desc;
select hub, coalesce(nullif(section, ''), '(none)') section, sum(n)::bigint * 25 / 60 mins, greatest(count(distinct visitor_id), max(people)) people from (
  select hub, section, visitor_id, n, null::int people from activity_hourly where h >= :since::date
  union all select hub, section, null, n, people from activity_daily where day >= :since::date) t
group by 1, 2 order by 1, 3 desc;
-- features found by fewer than 3 people in the last 7 days [study-hubs-2]
select hub, target, count(distinct visitor_id) people from ui_click_reach
where day >= current_date - 7 group by 1, 2 having count(distinct visitor_id) < 3 order by 1, 2 limit 80;

-- 4. Questions (cumulative stats, so compare to the numbers written in LESSONS.md last time)
-- hardest with 20+ attempts: rule out a wrong key, bug or ambiguous stem before calling them hard
select hub, qid, attempts, correct, round(100.0 * correct / attempts) pct from question_stats
where attempts >= 20 and correct::float / attempts < 0.35 order by hub, correct::float / attempts;
-- too easy / giving itself away: 90%+ with 30+ attempts
select hub, qid, attempts, round(100.0 * correct / attempts) pct from question_stats
where attempts >= 30 and correct::float / attempts >= 0.9 order by hub, pct desc limit 60;
-- one wrong choice drawing 40%+ of attempts: the class's real misconception (drop the key's index using the bank)
select c.hub, c.qid, c.choice, c.picks, s.attempts, round(100.0 * c.picks / s.attempts) pct
from question_choices c join question_stats s using (hub, qid)
where s.attempts >= 20 and c.picks::float / s.attempts >= 0.4 order by c.hub, pct desc limit 80;

-- 5. Mock exams and drill since the last refresh
select hub, count(*) mocks, count(distinct visitor_id) people, round(avg(100.0 * correct / total)) avg_pct
from mock_scores where created_at >= :since::date group by 1;
select hub, sum(n)::bigint * 25 / 60 drill_mins, greatest(count(distinct visitor_id), max(people)) people from (
  select hub, visitor_id, n, null::int people from activity_hourly where h >= :since::date and section like 'drill/%'
  union all select hub, null, n, people from activity_daily where day >= :since::date and section like 'drill/%') t
group by 1;

-- 6. Did the last refresh's fixes work? Compare them with items that were as low and weren't fixed (2026-11-12: low items
--    rise on their own, so a before/after alone says little). Replace :hub, :fixed_at (when the fixes went live, e.g.
--    '2026-11-11 19:20-06') and the fixed ids. `try` counts a person's whole history (widget/qhealth.js), so a first try
--    comes before they see an explanation: an explanation fix can only show in retries, mostly the 12+ hour ones.
--    A hub whose page came down has no question_events rows (migration_v95 rolls them into question_events_daily when it
--    comes down, and they're gone the next night): use the query after these two for it.
with b as (select qid, count(*) n, count(*) filter (where correct) ok from question_events
           where hub = :hub and kind = 'answer' and try = 1 and at < :fixed_at::timestamptz group by 1),
     s as (select qid, count(*) n, count(*) filter (where correct) ok from question_events
           where hub = :hub and kind = 'answer' and try = 1 and at >= :fixed_at::timestamptz group by 1)
select case when b.qid in ('<fixed id>', '<fixed id>') then 'fixed' else 'not fixed' end grp, count(*) items,
  round(100.0 * sum(b.ok) / sum(b.n)) before_pct, sum(s.n) since_n, round(100.0 * sum(s.ok) / nullif(sum(s.n), 0)) since_pct
from b join s using (qid) where b.n >= 8 and b.ok::float / b.n < 0.40 and s.n >= 5 group by 1;
-- retries after a miss, by the gap, for the fixed ids (compare with the whole hub: same-session retries are ~92% right anyway)
select (at >= :fixed_at::timestamptz) since,
  case when gap_min < 30 then 'under 30 min' when gap_min < 720 then '30 min-12 h' else '12 h+' end gap, count(*) n,
  round(100.0 * avg(correct::int)) pct
from question_events where hub = :hub and kind = 'answer' and try > 1 and prev = false and qid in ('<fixed id>', '<fixed id>')
group by 1, 2 order by 1, 2;
-- the same first-try comparison for a hub whose page came down, from the daily totals (no ids; a day's first tries are
-- whole, so :fixed_at is rounded to its Central day)
with t as (select qid, (day >= (:fixed_at::timestamptz at time zone 'America/Chicago')::date) since, sum(firsts) n, sum(firsts_correct) ok
           from question_events_daily where hub = :hub group by 1, 2),
     b as (select qid, n, ok from t where not since), s as (select qid, n, ok from t where since)
select case when b.qid in ('<fixed id>', '<fixed id>') then 'fixed' else 'not fixed' end grp, count(*) items,
  round(100.0 * sum(b.ok) / sum(b.n)) before_pct, sum(s.n) since_n, round(100.0 * sum(s.ok) / nullif(sum(s.n), 0)) since_pct
from b join s using (qid) where b.n >= 8 and b.ok::float / b.n < 0.40 and s.n >= 5 group by 1;
