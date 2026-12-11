-- The boards preview's stray first-visit badge (BUG-210, 2026-12-06; counted and written by the 2026-12-10 lessons audit).
-- Run once after this PR merges (the After merge workflow does it; Sam's "merge" is the OK).
-- Why: tools/preview/serve.js served the boards hub (not in hubs.js) without the preview runtime, so for about 20 seconds
-- (19:00:20 to 19:00:40 UTC on 2026-12-06) the page talked to the class's database. The one write it made is Timmy's
-- first-visit badge: an achievements row, kind 'pet-adopt', whose hub field holds the day ('2026-12-06'), for a made-up
-- visitor. Counted on 2026-12-10 with the class's project connected: exactly one such row in that window (19:00:28 UTC), and
-- its visitor has nothing else anywhere: no other achievement, no answer, study time, visit, XP award or XP row.
-- How: delete that row only, and only while its visitor still has no other achievement, answer, study time or XP, so a real
-- person who happened to open a hub in the same minute is never touched.
-- Safe to run twice: a delete of what's still there (the second run removes nothing).
begin;
select count(*) preview_adopt_rows from achievements a
where a.kind = 'pet-adopt' and a.hub = '2026-12-06'
  and a.created_at between '2026-12-06 19:00:00+00' and '2026-12-06 19:01:30+00'
  and not exists (select 1 from achievements b where b.visitor_id = a.visitor_id and b.kind <> 'pet-adopt')
  and not exists (select 1 from personal_answers p where p.visitor_id = a.visitor_id)
  and not exists (select 1 from activity_hourly h where h.visitor_id = a.visitor_id)
  and not exists (select 1 from xp_awards x where x.visitor_id = a.visitor_id)
  and not exists (select 1 from xp_visitors v where v.visitor_id = a.visitor_id);
delete from achievements a
where a.kind = 'pet-adopt' and a.hub = '2026-12-06'
  and a.created_at between '2026-12-06 19:00:00+00' and '2026-12-06 19:01:30+00'
  and not exists (select 1 from achievements b where b.visitor_id = a.visitor_id and b.kind <> 'pet-adopt')
  and not exists (select 1 from personal_answers p where p.visitor_id = a.visitor_id)
  and not exists (select 1 from activity_hourly h where h.visitor_id = a.visitor_id)
  and not exists (select 1 from xp_awards x where x.visitor_id = a.visitor_id)
  and not exists (select 1 from xp_visitors v where v.visitor_id = a.visitor_id);
commit;
