-- v112, DP-19b. Hold for launch until main serves the Crown Harbor drawings.
-- On a throwaway database: node tools/release/xp.js and node tools/release/rls.js.
set local lock_timeout = '3s';

-- As for ranks, an earned item cannot satisfy any sale path (shelf, rotation,
-- seasonal, throwback, spotted costume or mystery box), even after a catalog edit.
alter table public.shop_items add column earned boolean not null default false,
  drop constraint shop_items_check,
  drop constraint shop_items_collection_check,
  add constraint shop_items_check check (
    case when earned then price = 0 and rank_tier is null and not rotates and not shelf
      and not gift and season is null and kind in ('home','scene','outfit','yard')
      when rank_tier is not null then price = 0
      when rarity = 'common' then price between 100 and 200
      when rarity = 'uncommon' then price between 250 and 500
      when rarity = 'rare' then price between 600 and 1200
      when rarity = 'epic' then price between 1500 and 3000
      when rarity = 'legendary' then price between 4000 and 8000 else false end),
  add constraint shop_items_earned_check check (earned = (collection is not distinct from 'crownharbor')),
  add constraint shop_items_collection_check
    check (collection in ('dino', 'moonbase', 'reef', 'desert', 'arcade', 'rockshow', 'railroad', 'safari', 'rainforest', 'toyland', 'ballpark', 'egypt', 'viking', 'southpole', 'buildsite', 'movies', 'library', 'raceway', 'golf', 'teaparty', 'crownharbor'));

insert into public.shop_items (id, name, kind, rarity, price, rotates, earned, sort, collection) values
  ('ch-hygienist', 'The Hygienist', 'outfit', 'rare', 0, false, true, 4000, 'crownharbor'),
  ('ch-lantern', 'Lantern-lit tooth house', 'yard', 'rare', 0, false, true, 4001, 'crownharbor'),
  ('ch-climber', 'Crystal climber', 'outfit', 'rare', 0, false, true, 4002, 'crownharbor'),
  ('ch-aurora', 'Blue crystals under an aurora', 'yard', 'rare', 0, false, true, 4003, 'crownharbor'),
  ('ch-gondolier', 'Gondolier', 'outfit', 'epic', 0, false, true, 4004, 'crownharbor'),
  ('ch-gondola', 'Moored gondola', 'yard', 'epic', 0, false, true, 4005, 'crownharbor'),
  ('ch-prosthodontist', 'The Prosthodontist', 'outfit', 'epic', 0, false, true, 4006, 'crownharbor'),
  ('ch-cable', 'Cable car', 'yard', 'epic', 0, false, true, 4007, 'crownharbor'),
  ('ch-keeper', 'Firefly keeper', 'outfit', 'epic', 0, false, true, 4008, 'crownharbor'),
  ('ch-caps', 'Glowing mushrooms', 'yard', 'epic', 0, false, true, 4009, 'crownharbor'),
  ('ch-surgeon', 'The Surgeon', 'outfit', 'epic', 0, false, true, 4010, 'crownharbor'),
  ('ch-bats', 'Bone arch with sleeping bats', 'yard', 'epic', 0, false, true, 4011, 'crownharbor'),
  ('ch-pharmacist', 'The Pharmacist', 'outfit', 'epic', 0, false, true, 4012, 'crownharbor'),
  ('ch-train', 'Night train', 'yard', 'epic', 0, false, true, 4013, 'crownharbor'),
  ('ch-guardian', 'The Guardian', 'outfit', 'epic', 0, false, true, 4014, 'crownharbor'),
  ('ch-carousel', 'Carousel', 'yard', 'epic', 0, false, true, 4015, 'crownharbor'),
  ('ch-lamp', 'Linwood’s headlamp', 'outfit', 'common', 0, false, true, 4016, 'crownharbor'),
  ('ch-dusk', 'Crown Harbor at dusk', 'scene', 'legendary', 0, false, true, 4017, 'crownharbor'),
  ('ch-glass', 'The terrarium', 'yard', 'rare', 0, false, true, 4018, 'crownharbor'),
  ('ch-mason', 'Mason, asleep on a crate', 'yard', 'epic', 0, false, true, 4019, 'crownharbor'),
  ('ch-practice', 'The old practice', 'home', 'legendary', 0, false, true, 4020, 'crownharbor'),
  ('ch-pack', 'Backpack of review books', 'outfit', 'uncommon', 0, false, true, 4021, 'crownharbor'),
  ('ch-books', 'Leaning stack of textbooks', 'yard', 'rare', 0, false, true, 4022, 'crownharbor'),
  ('ch-coat', 'Short white coat', 'outfit', 'epic', 0, false, true, 4023, 'crownharbor'),
  ('ch-desk', 'Test-day desk', 'yard', 'epic', 0, false, true, 4024, 'crownharbor'),
  ('ch-gown', 'Doctoral gown and hood', 'outfit', 'legendary', 0, false, true, 4025, 'crownharbor')
;

create table public.boards_rewards (
  visitor_id text not null, item_id text not null references public.shop_items(id),
  earned_at timestamptz not null default now(), primary key (visitor_id, item_id)
);
-- The weekly leaderboard ages out. Keep up to ten distinct stamps without scores.
create table public.boards_stamps (
  visitor_id text not null, week date not null, primary key(visitor_id, week)
);
alter table public.boards_rewards enable row level security;
alter table public.boards_stamps enable row level security;
revoke all on public.boards_rewards, public.boards_stamps from public, anon, authenticated;

create function public.sh_boards_link() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.alias_id = new.primary_id then return null; end if;
  insert into boards_rewards as t
    select new.primary_id, item_id, earned_at from boards_rewards where visitor_id = new.alias_id
    on conflict(visitor_id,item_id) do update set earned_at = least(t.earned_at, excluded.earned_at);
  delete from boards_rewards where visitor_id = new.alias_id;
  insert into boards_stamps select new.primary_id, week from boards_stamps where visitor_id = new.alias_id on conflict do nothing;
  delete from boards_stamps where visitor_id = new.alias_id;
  delete from boards_stamps where visitor_id = new.primary_id and week in
    (select week from boards_stamps where visitor_id = new.primary_id order by week offset 10);
  return null;
end;
$$;
revoke all on function public.sh_boards_link() from public, anon, authenticated;
create trigger visitor_links_boards after insert or update of primary_id on public.visitor_links
  for each row execute function public.sh_boards_link();

create function public.sh_boards_stamp() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from boards_stamps where visitor_id=new.visitor_id) < 10 then
    insert into boards_stamps values (new.visitor_id, new.week) on conflict do nothing;
  end if;
  return null;
end;
$$;
revoke all on function public.sh_boards_stamp() from public, anon, authenticated;
create trigger boards_stamp after insert or update of done_at on public.game_week_scores
  for each row when (new.done_at is not null) execute function public.sh_boards_stamp();
insert into public.boards_stamps
  select visitor_id,week from (select visitor_id,week,row_number() over(partition by visitor_id order by week) as n
    from public.game_week_scores where done_at is not null) s where n<=10;

create or replace function public.sh_owned(p_visitor text)
returns table(item_id text, how text, at timestamptz) language sql stable security definer set search_path = public as $$
  with me as (select (select k.gtier from sh_rank(coalesce((select x.xp from xp_visitors x where x.visitor_id = p_visitor), 0)) k) as g)
  select i.id, case when v.item_id is not null then 'bought' when i.gift then 'gift' else 'rank' end, v.bought_at
  from shop_items i cross join me
  left join pet_inventory v on v.visitor_id = p_visitor and v.item_id = i.id
  where p_visitor is not null
    and (v.item_id is not null or (i.active and (i.gift or (i.rank_tier is not null and i.rank_tier <= me.g))))
  union all select item_id, 'earned', earned_at from boards_rewards where visitor_id = p_visitor;
$$;

create or replace function public.sh_buy(p_day date, p_visitor text, p_item text, p_request text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare it record; prev record; dd date := coalesce(p_day, (now() at time zone 'America/Chicago')::date); w jsonb; bal int; pid bigint;
  v_resp jsonb; b_until timestamptz; l_key text; l_src text; l_end timestamptz;
begin
  if p_visitor is null or length(p_visitor) not between 1 and 80 or p_item is null or p_item !~ '^[a-z0-9][a-z0-9-]{0,39}$'
     or p_request is null or p_request !~ '^[A-Za-z0-9_-]{8,64}$' then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
  perform pg_advisory_xact_lock(hashtext('xp|' || p_visitor));
  select visitor_id, resp into prev from pet_purchases where request_id = p_request;
  if found then
    if prev.visitor_id = p_visitor then return coalesce(prev.resp, '{}'::jsonb) || jsonb_build_object('repeat', true); end if;
    return jsonb_build_object('ok', false, 'error', 'dup');
  end if;
  select * into it from shop_items where id = p_item and active;
  if not found then return jsonb_build_object('ok', false, 'error', 'unknown'); end if;
  if it.kind not in ('snack', 'boost') and sh_owns(p_visitor, p_item) then return jsonb_build_object('ok', false, 'error', 'owned'); end if;
  if it.earned then return jsonb_build_object('ok', false, 'error', 'earned'); end if;
  if it.rank_tier is not null then return jsonb_build_object('ok', false, 'error', 'rank', 'rank_tier', it.rank_tier); end if;
  if not exists (select 1 from sh_shop_for(p_visitor, dd) s where s.item_id = p_item) then return jsonb_build_object('ok', false, 'error', 'not-today'); end if;
  if it.kind = 'snack' and exists (select 1 from pet_purchases where visitor_id = p_visitor and item_id = p_item and day = dd) then
    return jsonb_build_object('ok', false, 'error', 'today'); end if;
  w := sh_wallet(p_visitor); bal := (w->>'balance')::integer;
  if bal < it.price then return jsonb_build_object('ok', false, 'error', 'balance', 'balance', bal, 'price', it.price); end if;
  insert into pet_purchases (visitor_id, item_id, kind, price, hp, request_id, day)
    values (p_visitor, p_item, it.kind, it.price, it.hp, p_request, dd) returning id into pid;
  if it.kind not in ('snack', 'boost') then
    insert into pet_inventory (visitor_id, item_id) values (p_visitor, p_item) on conflict do nothing;
  end if;
  if it.kind = 'boost' then
    -- its time goes after every boost running or waiting (v62): the last one a shop boost, it is extended; otherwise a new
    -- one starts now, or when the last one (a medal's 24 hours) ends
    select b.key, b.src, b.ends_at into l_key, l_src, l_end from xp_boosts b where b.visitor_id = p_visitor and b.ends_at > now()
      order by b.ends_at desc, (b.src = 'shop') desc limit 1;
    if l_src = 'shop' then
      update xp_boosts set ends_at = ends_at + make_interval(mins => it.boost_minutes) where visitor_id = p_visitor and key = l_key
        returning ends_at into b_until;
    else
      insert into xp_boosts (visitor_id, key, src, mult, starts_at, ends_at)
        values (p_visitor, 'shop:' || pid, 'shop', it.boost_mult, coalesce(l_end, now()),
          coalesce(l_end, now()) + make_interval(mins => it.boost_minutes))
        returning ends_at into b_until;
    end if;
  end if;
  v_resp := jsonb_build_object('ok', true, 'item', p_item, 'kind', it.kind, 'price', it.price, 'balance', bal - it.price,
    'hp', it.hp, 'boost_until', b_until);
  update pet_purchases set resp = v_resp where id = pid;
  return v_resp;
end;
$$;

-- Each full paper has six separate mock sessions, sometimes on different days.
-- Preserve the paper and section in the existing game field only for boards full papers.
-- Mark the section submitted only on server finish with recorded answers and its
-- expected size. This evidence survives answer folding. No score cutoff.

create or replace function public.sh_session_start(p_at timestamptz, p_visitor text, p_hub text, p_kind text, p_game text)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_at timestamptz := coalesce(p_at, clock_timestamp()); sid uuid;
begin
  if p_visitor is null or length(p_visitor) not between 1 and 80 or p_hub is null or p_hub !~ '^[a-z0-9][a-z0-9-]{0,39}$'
     or p_kind not in ('mock', 'arcade') then return null; end if;
  if p_kind = 'arcade' and coalesce(p_game, '') not in (
    'sort', 'snake', 'stack', 'match', 'hangman', 'fact', 'blaster', 'search', 'whack',
    'flappy', 'crusher', 'probe', 'quadrants', 'perdle', 'planer', 'smile', 'sweeper', 'cross',
    'board', 'cloze', 'escape', 'stage', 'deep-pocket') then return null; end if;   -- the games submit_arcade_score takes
  if (select count(*) from xp_sessions where visitor_id = p_visitor and started_at > v_at - interval '1 day') >= 200 then return null; end if;
  insert into xp_sessions (visitor_id, hub, kind, game, started_at)
    values (p_visitor, p_hub, p_kind, case when p_kind = 'arcade' then p_game
      when p_hub = 'boards' and p_game ~ '^full-[0-9]{1,16}-[1-6]$' then p_game end, v_at) returning id into sid;
  return sid;
end;
$$;

create or replace function public.sh_session_finish(p_at timestamptz, p_visitor text, p_session uuid, p_score integer, p_total integer)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_at timestamptz; s record; n int := 0; nc int := 0; paid int := 0; v_mult int; dd date; v_game int := 0; v_pb int := 0; v_top int := 0;
  my_best int; best int; n_before int; n_after int; long_ok boolean; v_perfect int := 0;
begin
  if p_visitor is null or length(p_visitor) not between 1 and 80 or p_session is null then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
  perform pg_advisory_xact_lock(hashtext('xp|' || p_visitor));
  v_at := coalesce(p_at, clock_timestamp());
  select * into s from xp_sessions where id = p_session and visitor_id = p_visitor for update;
  if not found or s.started_at > v_at or s.started_at < v_at - interval '6 hours' then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
  if s.finished_at is not null then return jsonb_build_object('ok', true, 'repeat', true, 'xp', 0); end if;
  update xp_sessions set finished_at = v_at where id = s.id;
  v_mult := sh_xp_mult(p_visitor, v_at);
  dd := (v_at at time zone 'America/Chicago')::date;
  if s.kind = 'mock' then
    select count(*), count(*) filter (where a.correct) into n, nc
      from answer_xp x join personal_answers a on a.id = x.answer_id where x.session_id = s.id;
    if s.hub = 'boards' and s.game ~ '^full-[0-9]{1,16}-[1-6]$' and n > 0
       and p_total = (array[100,100,100,60,70,70])[right(s.game,1)::int] then
      update xp_sessions set game = s.game || '-done' where id = s.id;
    end if;
    if n >= 10 then paid := sh_award(p_visitor, 'mock:' || s.hub || ':' || dd, 'mock', s.hub, 50, v_mult, v_at); end if;
    if n > 0 then perform record_mock_score(p_visitor, s.hub, nc, least(300, greatest(n, coalesce(p_total, n)))); end if;
    -- v92: a perfect mock
    if n >= 20 and nc = n and coalesce(p_total, n) <= n then
      v_perfect := sh_award(p_visitor, 'perfect:' || s.hub, 'perfect', s.hub, (sh_prizes()->>'perfect')::int, 1, v_at);
    end if;
    return jsonb_build_object('ok', true, 'xp', paid, 'mult', v_mult, 'answers', n, 'correct', nc, 'perfect', v_perfect, 'crowns', sh_crowns(p_visitor));
  end if;
  long_ok := v_at - s.started_at >= interval '20 seconds';
  if long_ok then
    paid := sh_award(p_visitor, 'arc:' || s.hub || ':' || s.game || ':' || dd, 'arcade', s.hub, 50, v_mult, v_at);
    v_game := sh_award(p_visitor, 'game:' || dd, 'game', s.hub, 100, 1, v_at);
  end if;
  if p_score is not null then
    select max(a.score) filter (where a.visitor_id = p_visitor), max(a.score), count(*) filter (where a.visitor_id = p_visitor)
      into my_best, best, n_before from arcade_scores a where a.hub = s.hub and a.game = s.game;
    perform submit_arcade_score(p_visitor, s.hub, s.game, p_score);
    select count(*) into n_after from arcade_scores a where a.hub = s.hub and a.game = s.game and a.visitor_id = p_visitor;
    if long_ok and n_after > n_before then
      if my_best is not null and p_score > my_best then
        v_pb := sh_award(p_visitor, 'pb:' || s.hub || ':' || s.game || ':' || dd, 'record', s.hub, 50, 1, v_at); end if;
      if best is not null and p_score > best then
        v_top := sh_award(p_visitor, 'top:' || s.hub || ':' || s.game || ':' || dd, 'record', s.hub, 250, 1, v_at); end if;
    end if;
  end if;
  return jsonb_build_object('ok', true, 'xp', paid, 'mult', v_mult, 'game', v_game, 'pb', v_pb, 'top', v_top, 'crowns', sh_crowns(p_visitor));
end;
$$;

-- The fifteen shelf trophies pay the wallet's 25 crowns. Exclude them from the separate main-case prize.
create or replace function public.claim_trophies_v2(p_visitor text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare kinds text[]; was text[]; seen text[]; k text; paid int; total int := 0; won jsonb := '[]'::jsonb;
begin
  if p_visitor is null or length(p_visitor) not between 1 and 80 then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
  perform pg_advisory_xact_lock(hashtext('xp|' || p_visitor));
  kinds := array(select distinct split_part(b, ':', 1)
    from jsonb_array_elements_text(coalesce(get_rank_profile_v2(p_visitor)->'badges', '[]'::jsonb)) b
    where b not like 'dp-%:boards' and b not like 'mastery-%' and b not like 'dark-seen-%' and split_part(b, ':', 1) <> 'pet-adopt');
  was := array(select distinct split_part(b, ':', 1) from game_baseline g cross join unnest(coalesce(g.badges, '{}')) b where g.visitor_id = p_visitor);
  seen := array(select substr(s.key, 8) from prize_seen s where s.key like 'trophy:%' and (s.visitor_id = p_visitor
    or s.visitor_id in (select l.alias_id from visitor_links l where l.primary_id = p_visitor)));
  foreach k in array kinds loop
    if k = any(was) or k = any(seen) then continue; end if;
    paid := sh_award(p_visitor, 'trophy:' || k, 'trophy', '', 200, 1, clock_timestamp());
    if paid > 0 then total := total + paid; won := won || to_jsonb(k); end if;
  end loop;
  return sh_prize_reply(p_visitor, 'trophy', total, jsonb_build_object('won', won, 'have', to_jsonb(kinds)));
end;
$$;


-- The server gets either a legacy save or save.js's packed prefix -> "name value ..." lines.
-- Ignore malformed counters. Only known room, kit, region and helper keys count.
create function public.sh_boards_lines(s jsonb, part text)
returns table(k text, n integer) language sql immutable set search_path = public as $$
  with raw as (
    select key, value from jsonb_each_text(case when jsonb_typeof(s->part)='object' then s->part else '{}' end)
    union all
    select case when t.key='' then m[1] else t.key||':'||m[1] end, m[2]
    from jsonb_each_text(case when jsonb_typeof(s->'tight'->part)='object' then s->'tight'->part else '{}' end) t,
         lateral regexp_matches(t.value, '([^ ]+) ([^ ]+)(?: |$)', 'g') m
  )
  select key, max(case when value ~ '^[0-9]{1,9}$' then value::integer else 0 end) from raw group by key;
$$;
revoke all on function public.sh_boards_lines(jsonb,text) from public, anon, authenticated;

-- One reading for the locked cards and for the grant. Nothing runs on the answer write.
create function public.sh_boards_progress(v text)
returns table(id text, have bigint, goal int) language sql stable security definer set search_path = public as $$
  with
  attempts as (
    select qid, answered_at as at, id, correct as ok, correct as ever, 1 as n
    from personal_answers where visitor_id=v and hub='boards'
    union all
    select qid,last_at,0,last_ok,correct>0,answers from item_state where visitor_id=v and hub='boards'
  ),
  tries as (
    select qid, sum(n) as n, bool_or(ever) as ever, (array_agg(ok order by at desc nulls last,id desc))[1] as ok
    from attempts group by qid
  ),
  -- Current counted keys are the denominator, including unanswered questions.
  units as (
    select split_part(q.qid,'-',2) as unit, coalesce(sum(t.n),0) as answers,
      count(*) filter(where t.ever) as right_n, count(*) filter(where t.ok)*5 >= count(*)*4 as strong
    from question_keys q left join tries t using(qid)
    where q.hub='boards' and q.is_current and q.counted and not q.retired group by 1
  ),
  study as (
    select coalesce(sum(answers),0)::bigint as answers, coalesce(sum(right_n),0)::bigint as right_n,
      count(*) filter(where strong) as strong,
      count(distinct case when unit in ('anat','physio','micro','gpath') then 'fnd'
        when unit in ('medcx','rad','opath') then 'dtp'
        when unit in ('infect','prof','pubh') then 'pp'
        when unit in ('pharm','perio','endo','anes','oper','pros','ortho','peds','oms') then 'ohm' end)
        filter(where strong) as groups,
      coalesce((select max(sections) from (
        select count(distinct split_part(game,'-',3)) as sections from xp_sessions
        where visitor_id=v and hub='boards' and kind='mock' and finished_at is not null and game ~ '^full-[0-9]+-[1-6]-done$'
        group by split_part(game,'-',2)) papers),0) as exam
    from units
  ),
  saved as (select save as s from game_saves where visitor_id=v),
  best as (select k,n from saved, lateral sh_boards_lines(s,'best') where n>0),
  counts as (
    select coalesce(sum(n) filter(where k='wins'),0) as wins, coalesce(sum(n) filter(where k='cases'),0) as cases,
      coalesce(sum(n) filter(where k='good'),0) as good, coalesce(sum(n) filter(where k='pets'),0) as pets,
      coalesce(sum(n) filter(where k='back'),0) as back, coalesce(sum(n) filter(where k='sure'),0) as sure,
      coalesce(sum(n) filter(where k='right'),0) as right_n
    from saved, lateral jsonb_each(case when jsonb_typeof(s->'purse')='object' then s->'purse' else '{}' end) d,
         lateral sh_boards_lines(jsonb_build_object('line',d.value),'line') l
  ),
  kits(kit) as (select unnest(array['student','hygienist','prosthodontist','pharmacist','surgeon','guardian'])),
  regions(r,outfit,yard) as (values
    ('gumwood','ch-hygienist','ch-lantern'), ('enamel','ch-climber','ch-aurora'),
    ('canals','ch-gondolier','ch-gondola'), ('bridgeworks','ch-prosthodontist','ch-cable'),
    ('papilla','ch-keeper','ch-caps'), ('echo','ch-surgeon','ch-bats'),
    ('redline','ch-pharmacist','ch-train'), ('fair','ch-guardian','ch-carousel')
  ),
  places as (
    select r,outfit,yard,coalesce((select n from best where k='story:'||r),0) as story,
      coalesce((select max(n) from best join kits on k='depth:'||r||':'||kit),0) as depth
    from regions
  ),
  play as (
    select count(*) filter(where story>=3) as healed, count(*) filter(where story>=3 and r in ('gumwood','enamel','canals')) as act,
      max(depth) as deepest, (select count(*) from best where k='last') as finale,
      (select count(*) from best join kits on k='kit:'||kit) as hats,
      (select count(*) from best where k like 'friend:%' and substr(k,8) in
        ('gingi','trep','fuso','mutans','lacto','gremlin','wisp','faecalis','raft','screw','overbite','elastic',
         'candida','fever','lacework','echo','crack','bats','platelets','mixup','highlow','toffee','ticket','firsttooth')) as friends,
      (select count(*) from saved, lateral sh_boards_lines(s,'bought')
        where k in ('steri:1','hygiene:1','xray:1','pharmacy:1','break:1','op2:1','library:1','lab:1',
                    'terrarium:1','kids:1','surgery:1','garden:1') and n>0) as rooms
    from places
  ),
  -- Each completed region needs another 30 real boards answers. Progress in
  -- other regions never revokes an award that already went into boards_rewards.
  milestones as (
    select outfit as id, story as have, 3 as goal, greatest(1,healed) as needed from places,play
    union all select yard, depth, 3, greatest(1,healed) from places,play
    union all
    select m.* from counts c, play p, study u, lateral (values
      ('ch-lamp',c.wins,1,0), ('ch-dusk',act,3,3), ('ch-glass',friends,10,0), ('ch-mason',cases,25,0),
      ('ch-practice',finale,1,8), ('ch-pack',u.right_n,250,0), ('ch-books',strong,3,0),
      ('ch-coat',strong,8,0), ('ch-desk',exam,6,0), ('ch-gown',strong,15,0),
      ('night-shift',finale,1,8), ('lights-on',healed,8,8),
      ('dp-first',wins,1,0), ('dp-hats',hats,6,0), ('dp-neighbor',friends,12,0), ('dp-house',rooms,12,0),
      ('dp-chair',good,50,0), ('dp-comeback',back,50,0),
      ('dp-honest',case when c.right_n*100>=sure*85 then sure else 0 end,200,0),
      ('dp-six',deepest,6,1), ('dp-bottom',deepest,12,1),
      ('dp-regular',(select count(*) from boards_stamps where visitor_id=v),10,0),
      ('dp-full',exam,6,0), ('dp-round',groups,4,0), ('dp-clean',(select count(*) from best where k='clean'),1,0),
      ('dp-cat',pets,25,0), ('dp-again',(select count(*) from best where k='again'),1,0)
    ) m(id,have,goal,needed)
  )
  select m.id, case when answers>=needed*30 then m.have else least(m.have,goal-1) end, m.goal
    from milestones m, study;
$$;
revoke all on function public.sh_boards_progress(text) from public, anon, authenticated;

create or replace function public.get_my_collections(p_visitor text)
returns jsonb language sql stable security definer set search_path = public as $$
  with me as (select sh_game_me(p_visitor) as v)
  select case when v is null then jsonb_build_object('ok',false,'error','bad')
    else jsonb_build_object('ok',true,'pays',(sh_prizes()->>'collection')::integer,'collections',sh_collections_json(v),
      'boards',(select jsonb_object_agg(id,least(have,goal)) from sh_boards_progress(v) where id like 'ch-%')) end from me;
$$;

create function public.claim_boards_rewards(p_visitor text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v text := sh_game_me(p_visitor); pieces jsonb; badges jsonb; bonus int := 0;
begin
  if v is null then return jsonb_build_object('ok',false,'error','bad'); end if;
  perform pg_advisory_xact_lock(hashtext('xp|'||v));
  with won as (select id from sh_boards_progress(v) where have>=goal),
  items as (
    insert into boards_rewards(visitor_id,item_id)
    select v,i.id from won join shop_items i using(id) where i.earned
    on conflict do nothing returning item_id
  ),
  trophies as (
    insert into achievements(visitor_id,kind,hub)
    select v,id,case when id like 'dp-%' then 'boards' else '' end from won where id not like 'ch-%'
    on conflict do nothing returning kind,hub
  )
  select coalesce((select jsonb_agg(jsonb_build_object('id',i.id,'name',i.name,'kind',i.kind) order by i.sort)
    from items join shop_items i on i.id=items.item_id),'[]'),
    coalesce((select jsonb_agg(kind||case when hub='' then '' else ':'||hub end order by kind) from trophies),'[]')
    into pieces,badges;
  if exists(select 1 from sh_collections(v) where k='crownharbor' and have=n and not paid) then
    bonus := sh_award(v,'collection:crownharbor','collection','',(sh_prizes()->>'collection')::int,1,clock_timestamp());
  end if;
  return jsonb_build_object('ok',true,'pieces',pieces,'badges',badges,'xp',bonus,'crowns',sh_crowns(v));
end;
$$;
revoke all on function public.claim_boards_rewards(text) from public;
grant execute on function public.claim_boards_rewards(text) to anon, authenticated;
