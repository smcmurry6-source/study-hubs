-- migration_v109 (2026-12-03): Ask Timmy is off while Review of Systems is closed for a mock board. Sam, 2026-12-03, asked
-- whether Mock Board 2 should be closed too and whether the dashboard's Ask Timmy should be off from 8 to noon: "Yea to both".
-- The hub's page closes itself (SH_HUB.closed in hubs/review-of-systems/index.html, widget/hub.js); Timmy's switch is here
-- (timmy_config.enabled, migration_v55: off, the chat everywhere says he's napping). Two pg_cron jobs turn it off at 8:00 am
-- and back on at noon Central (14:00 and 18:00 UTC: cron runs in GMT; Central is UTC-6 in December) on Thu Dec 3 and Thu
-- Dec 10, 2026. A cron line can't name a year, so each job also checks the date itself and does nothing on any other day.
-- The noon job turns Timmy on even if he was switched off by hand that morning.
-- After Dec 10, take both off (the inbox line): select cron.unschedule('sh-timmy-mock-off'); select cron.unschedule('sh-timmy-mock-on');
do $cron$
begin
  if exists (select 1 from pg_available_extensions where name = 'pg_cron') then
    begin
      create extension if not exists pg_cron;
      perform cron.unschedule(jobid) from cron.job where jobname in ('sh-timmy-mock-off', 'sh-timmy-mock-on');
      perform cron.schedule('sh-timmy-mock-off', '0 14 3,10 12 *',
        $c$update public.timmy_config set enabled = false, updated_at = now() where id and (now() at time zone 'America/Chicago')::date in ('2026-12-03', '2026-12-10')$c$);
      perform cron.schedule('sh-timmy-mock-on', '0 18 3,10 12 *',
        $c$update public.timmy_config set enabled = true, updated_at = now() where id and (now() at time zone 'America/Chicago')::date in ('2026-12-03', '2026-12-10')$c$);
    exception when others then
      raise notice 'pg_cron not set up (%): Timmy stays as he is during the mocks', sqlerrm;
    end;
  end if;
end;
$cron$;
