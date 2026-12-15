-- Chairside. Keep both v64 arcade allowlists in sync. Existing grants preserved on the two functions.
create or replace function public.submit_arcade_score(p_visitor text, p_hub text, p_game text, p_score integer)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_visitor is null or length(trim(p_visitor)) = 0 then return; end if;
  if p_game not in (
    'sort', 'snake', 'stack', 'match', 'hangman', 'fact', 'blaster', 'search', 'whack',          -- msk-exam3 Bone Zone Arcade
    'flappy', 'crusher', 'probe', 'quadrants', 'perdle', 'planer', 'smile', 'sweeper', 'cross',  -- perio Pocket Arcade
    'board', 'cloze', 'escape',                                                                  -- shared games (widget/games.js, migration_v40)
    'stage', 'chairside'  -- Stage & Grade and Chairside
  ) then return; end if;
  if p_score is null or p_score < 1 or p_score > 200000 then return; end if;
  if exists (select 1 from arcade_scores where visitor_id = p_visitor and hub = coalesce(p_hub, '') and game = p_game
             and played_at > now() - interval '10 seconds') then return; end if;
  insert into arcade_scores (hub, game, visitor_id, score) values (coalesce(p_hub, ''), p_game, p_visitor, p_score);
end;
$$;

create or replace function public.sh_session_start(p_at timestamptz, p_visitor text, p_hub text, p_kind text, p_game text)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_at timestamptz := coalesce(p_at, clock_timestamp()); sid uuid;
begin
  if p_visitor is null or length(p_visitor) not between 1 and 80 or p_hub is null or p_hub !~ '^[a-z0-9][a-z0-9-]{0,39}$'
     or p_kind not in ('mock', 'arcade') then return null; end if;
  if p_kind = 'arcade' and coalesce(p_game, '') not in (
    'sort', 'snake', 'stack', 'match', 'hangman', 'fact', 'blaster', 'search', 'whack',
    'flappy', 'crusher', 'probe', 'quadrants', 'perdle', 'planer', 'smile', 'sweeper', 'cross',
    'board', 'cloze', 'escape', 'stage', 'chairside') then return null; end if;   -- the games submit_arcade_score takes
  if (select count(*) from xp_sessions where visitor_id = p_visitor and started_at > v_at - interval '1 day') >= 200 then return null; end if;
  insert into xp_sessions (visitor_id, hub, kind, game, started_at)
    values (p_visitor, p_hub, p_kind, case when p_kind = 'arcade' then p_game end, v_at) returning id into sid;
  return sid;
end;
$$;

-- Only Today's shift starts a Chairside session. Expose just today's total,
-- with small groups suppressed. Care and confidence stay off the leaderboard.
create or replace function public.get_today_reach()
returns integer language sql stable security definer set search_path = public as $$
  select case when count(distinct visitor_id) >= 5 then count(distinct visitor_id)::integer end
  from public.xp_sessions
  where hub = 'boards' and game = 'chairside' and kind = 'arcade'
    and finished_at >= date_trunc('day', now() at time zone 'America/Chicago') at time zone 'America/Chicago'
    and finished_at <= now();
$$;
revoke all on function public.get_today_reach() from public;
grant execute on function public.get_today_reach() to anon, authenticated;
