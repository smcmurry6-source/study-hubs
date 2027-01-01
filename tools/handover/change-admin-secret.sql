-- Change the admin secret on the class's database (vault/reference/accounts-and-keys.md, "Change the admin secret").
-- A person runs this in the Supabase SQL editor, on the project study-hubs (thytmzsgymydbzcqdnix). Never through an
-- agent or a chat, and never with the new secret saved into this file: the repo is public.
--
-- The secret is written out inside a few functions (sh_admin_ok, log_changelog and the get_nuke_ ones). This finds every
-- one that holds the current secret and puts the new one in. All or nothing: if a check fails, nothing changes.
--
-- Type the new secret between the quotes on the next line: 20 or more letters, digits, - or _.
select set_config('handover.new', 'TYPE-THE-NEW-SECRET-HERE', false);

do $do$
declare new text := current_setting('handover.new'); old text; f record; n int := 0;
begin
  if new ~* 'new-secret-here' or new !~ '^[A-Za-z0-9_-]{20,}$' then
    raise exception 'type a new secret first: 20 or more letters, digits, - or _';
  end if;
  select substring(prosrc from 'is not distinct from ''([^'']+)''') into old
    from pg_proc where oid = 'public.sh_admin_ok(text)'::regprocedure;
  if old is null then raise exception 'could not find the current secret in sh_admin_ok'; end if;
  if old = new then raise exception 'that is already the secret'; end if;
  for f in select p.oid from pg_proc p where p.pronamespace = 'public'::regnamespace and p.prokind = 'f'
            and position(quote_literal(old) in p.prosrc) > 0 loop
    execute replace(pg_get_functiondef(f.oid), quote_literal(old), quote_literal(new));
    n := n + 1;
  end loop;
  if not public.sh_admin_ok(new) or public.sh_admin_ok(old) then raise exception 'the change did not take'; end if;
  if exists (select 1 from pg_proc p where p.pronamespace = 'public'::regnamespace and position(old in p.prosrc) > 0) then
    raise exception 'a function still holds the old secret';
  end if;
  perform set_config('handover.changed', n::text, false);
end $do$;

-- How many functions changed (5 on 2027-01-01), and the line to run next, on study-hubs-2 (it holds a fingerprint of the
-- secret, never the secret).
select current_setting('handover.changed') as functions_changed,
       format('update admin_keys set sha256 = %L, set_at = now() where name = ''admin'';',
              encode(sha256(convert_to(current_setting('handover.new'), 'UTF8')), 'hex')) as run_this_on_study_hubs_2;
