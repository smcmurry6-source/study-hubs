-- v107 (2026-12-01): a new idea on the idea board pops up for everyone, once, the first time they come back. Sam: "If
-- someone posts a new idea on the idea board, it should send a notice to every user the first time that they come back
-- that theres a new idea on the idea board, show the idea, and also a button to jump to the idea board."
--   1. sh_ideas_new(p_visitor): the newest three ideas of the last 14 days that are on the board (not hidden, not a
--      starter, not shipped or not being built) and that someone else posted (an idea from any of this person's linked
--      devices is theirs). Only what the board itself shows to everyone: the words, the poster's board name, the hub
--      and kind, when. PL/pgSQL, as every function a page calls often (vault/reference/shared-infrastructure.md); the
--      ideas table holds a few dozen rows a year, so its scan is a few microseconds. Helper only: anon can't run it.
--   2. get_widget_bootstrap_v2: one key added, ideas_new (that list). The page works out which of them this device
--      hasn't been told about (widget/replies.js, sh_idea_seen), so nothing is written on the server and no new call is
--      made: the notice rides in the bootstrap every page already loads.
-- v105 and v106 are left for #591 and #593, which both wrote a v105.
--
-- Copied from main's newest copy: get_widget_bootstrap_v2 (migration_v94, as in supabase/schema.sql); one key added.
-- Applying it: one new function, one function replaced (same arguments, so create or replace keeps its grants); nothing
-- is read or rewritten. Any quiet hour; one call.

set local lock_timeout = '3s';

-- ====================================================================== 1. the new ideas someone else posted
create or replace function public.sh_ideas_new(p_visitor text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  me text := coalesce((select l.primary_id from visitor_links l where l.alias_id = p_visitor), p_visitor);
  r jsonb;
begin
  select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'title', x.title, 'body', x.body, 'name', x.name, 'hub', x.hub,
      'category', x.category, 'source', x.source, 'status', x.status, 'at', x.created_at) order by x.id desc), '[]'::jsonb)
    into r
    from (select i.id, i.title, i.body, i.name, i.hub, i.category, i.source, i.status, i.created_at
          from ideas i
          where not i.hidden and i.source <> 'starter' and i.status in ('open', 'considering', 'planned')
            and i.created_at > now() - interval '14 days'
            and (me is null or i.visitor_id is null
                 or coalesce((select l.primary_id from visitor_links l where l.alias_id = i.visitor_id), i.visitor_id) <> me)
          order by i.id desc limit 3) x;
  return r;
end;
$$;
revoke all on function public.sh_ideas_new(text) from public, anon, authenticated;

-- ====================================================================== 2. the bootstrap carries them
create or replace function public.get_widget_bootstrap_v2(
  p_visitor text, p_hub text default null, p_cavity_week text default null, p_episode text default null,
  p_include_pins boolean default false, p_dashboard boolean default false, p_luck_hub text default null,
  p_luck_date date default null, p_link_name text default null,
  p_answers_after bigint default null, p_answers_n bigint default null)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  valid_visitor boolean := p_visitor is not null and length(p_visitor) between 1 and 80;
  valid_hub boolean := p_hub is not null and p_hub ~ '^[a-z0-9][a-z0-9-]{0,39}$';
begin
  if not valid_visitor then
    return get_widget_bootstrap(p_visitor, p_hub, p_cavity_week, p_episode, p_include_pins, p_dashboard, p_luck_hub, p_luck_date, p_link_name)
      || jsonb_build_object('shop', get_my_shop(null));
  end if;

  return jsonb_build_object(
    'display_name', get_display_name(p_visitor),
    'name_custom', exists(select 1 from visitor_names where visitor_id = p_visitor),
    'pins', case when valid_hub and p_include_pins then get_my_pins(p_visitor, p_hub) else '[]'::jsonb end,
    'survey', coalesce((select jsonb_agg(to_jsonb(s) order by s.starts_at desc) from get_my_survey(p_visitor) s), '[]'::jsonb),
    'overrides', coalesce((select jsonb_agg(to_jsonb(o) order by o.hub) from get_hub_overrides() o), '[]'::jsonb),
    'cavity', case when valid_hub and p_cavity_week ~ '^\d{4}-W\d{2}$' then
      coalesce((select jsonb_agg(to_jsonb(c) order by c.claimed_at) from get_cavity_week(p_hub, p_cavity_week) c), '[]'::jsonb)
      else '[]'::jsonb end,
    'podcast', case when valid_hub and length(coalesce(p_episode, '')) between 1 and 80
      then pod_feed(p_hub, p_episode, p_visitor) else null end,
    'dashboard_week', case when p_dashboard then coalesce((
      select jsonb_agg(jsonb_build_object('answer_date', x.answer_date, 'attempts', x.attempts, 'correct', x.correct) order by x.answer_date)
      from (
        select (a.answered_at at time zone 'America/Chicago')::date as answer_date,
          count(*)::integer as attempts, count(*) filter (where a.correct)::integer as correct
        from personal_answers a
        where a.visitor_id = p_visitor
          and (a.answered_at at time zone 'America/Chicago')::date >= (now() at time zone 'America/Chicago')::date - 13
        group by 1
      ) x
    ), '[]'::jsonb) else '[]'::jsonb end,
    'survey_popup', case when p_dashboard then coalesce((
      select jsonb_agg(to_jsonb(s) order by s.id) from get_active_survey(p_visitor) s
    ), '[]'::jsonb) else '[]'::jsonb end,
    'exam_luck', case when p_dashboard and length(coalesce(p_luck_hub, '')) between 1 and 40 and p_luck_date is not null
      then get_exam_luck(p_luck_hub, p_luck_date, p_visitor) else null end,
    'recaps', case when p_dashboard then coalesce((
      select jsonb_agg(to_jsonb(r) order by r.published_at desc) from get_published_recaps() r
    ), '[]'::jsonb) else '[]'::jsonb end,
    'golden', case when p_dashboard then coalesce((
      select jsonb_agg(to_jsonb(g) order by g.claimed_at) from get_golden_today() g
    ), '[]'::jsonb) else '[]'::jsonb end,
    'name_shared', case when length(btrim(coalesce(p_link_name, ''))) between 1 and 24
      then name_shared(p_visitor, p_link_name) else false end,
    'mastery', case when valid_hub then
      coalesce((select jsonb_agg(to_jsonb(m) order by m.hub) from get_hub_mastery(p_visitor) m), '[]'::jsonb)
      else '[]'::jsonb end,
    'rank', get_rank_profile_v2(p_visitor),
    'pet_days', coalesce((select jsonb_agg(to_jsonb(pd) order by pd.d) from get_pet_days_v2(p_visitor) pd), '[]'::jsonb),
    'inbox', coalesce((select jsonb_agg(to_jsonb(i) order by i.at desc) from get_my_inbox_v2(p_visitor) i), '[]'::jsonb),
    'ideas_new', sh_ideas_new(p_visitor),
    'shop', get_my_shop(p_visitor))
    || case when valid_hub then sh_answers_since(p_visitor, p_hub, p_answers_after, p_answers_n)
       else jsonb_build_object('answers', '[]'::jsonb) end;
end;
$$;

revoke all on function public.get_widget_bootstrap_v2(text, text, text, text, boolean, boolean, text, date, text, bigint, bigint) from public;
grant execute on function public.get_widget_bootstrap_v2(text, text, text, text, boolean, boolean, text, date, text, bigint, bigint) to anon, authenticated;
