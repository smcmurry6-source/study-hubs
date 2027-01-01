---
type: reference
tags: [analytics, supabase, privacy]
---

# The analytics database (study-hubs-2)

Since 2026-12-01 the **clicks and feature events** live in a second free Supabase project, **study-hubs-2**
(`cvqlahxphvexsjrrygjm`, `https://cvqlahxphvexsjrrygjm.supabase.co`), not in the class's database (`thytmzsgymydbzcqdnix`).
Sam, 2026-12-01: "i want to make another repo for audio and a second supabase like you suggested", and "Analytics only"
([the sustainability task](../tasks/2026-11-22-sustainable-for-years.md), package 4; [decisions](../decisions.md)).

**Why:** the class's database is on the Free plan, which goes read-only at 500 MB and has a small shared CPU
([shared-infrastructure](shared-infrastructure.md)). These rows are about 50 MB of it and a request every minute from
every open page, and nothing a student sees reads them: only the admin page and the lessons audit do. On their own
database they have room for years, and a busy hour there costs the class's answer saves nothing.

## What is where

| On study-hubs-2 | Stays on the class's database |
|---|---|
| `ui_clicks`, `ui_click_reach`, `ui_click_reach_daily`, `feature_events`, `feature_daily` | answers, XP, crowns, the shop, Timmy, reports, surveys, check-ins |
| their writers `record_clicks`, `record_events`, `record_analytics` (which ignores `p_qh`) | pings and time (`activity_*`: the time crowns, streaks and "studying now" read them) |
| their admin readers `get_click_summary`, `get_feature_events`, `get_insights_features`, `get_data_quality` | question health (`record_qh`, `question_events`: its report joins the answers) |
| its own nightly job, `sh-retention-nightly` (3:23 am Central): the same 30- and 60-day windows | `visitor_links` (Link my devices), and every other admin read |

Its schema is its migrations in order, `supabase/analytics/migration_a<N>.sql` (`a1` on 2026-12-01). They are run on
study-hubs-2 alone (it has no class traffic, so any hour), never on the class's database, and tested by
`node tools/release/analytics.js` on a throwaway copy (in "Check hubs"). A change to it is a new `migration_a<N>.sql`.

## How the pieces talk

- **A page** (`widget/v3.js`'s `shAnalytics`, `widget/dash.js`) sends its clicks and events to study-hubs-2's
  `record_analytics` with study-hubs-2's publishable key (public, like the class database's), and question health to the
  class's. The class database's quiet spell doesn't hold them, and a failure at study-hubs-2 holds them a minute
  (doubling to ten) without starting it.
- **A page still cached from before** calls the class database's `record_clicks` and `record_events`: since
  `migration_v108.sql` they send what they get on to study-hubs-2 with pg_net and keep nothing.
- **Link my devices**: a trigger on the class database's `visitor_links` calls study-hubs-2's `link_visitor`, which moves
  the linked device's rows to the id it was linked to, so one person counts once there too.
- **The admin page** (`review/`) reads Clicks and features, Insights' features and the click and event parts of Data quality
  from study-hubs-2 (`anRpc` in its script), live: nothing else runs there, so nothing is worked out ahead. Data quality has
  a row for study-hubs-2 itself (reachable, its size, its nightly job).
- **The lessons audit and a retrospective** run the queries marked `[study-hubs-2]` in `tools/lessons-daily.sql`,
  `tools/retro.sql`, `tools/economy.sql` and `tools/analytics-quality.sql` on study-hubs-2 (the Supabase connector reaches
  both projects; same rules: read-only, one query a call, [run-sql-on-the-live-database](../how-to/run-sql-on-the-live-database.md)).

## The keys

Two keys are accepted by study-hubs-2's gated functions, each kept there only as its sha256 in `admin_keys` (never the key):

- `admin`: the admin page's secret, the same one the class's database checks. Its hash was worked out on the class's
  database from `sh_admin_ok`'s own text (2026-12-01), so the secret was never read out. **If the admin secret changes**
  ([how](accounts-and-keys.md): its script prints this line ready to run), put the new hash in: on the class's database `select encode(sha256(convert_to('<the new secret>', 'UTF8')), 'hex')` is
  the hash (or the same query over `sh_admin_ok`'s text, as below), then on study-hubs-2
  `update admin_keys set sha256 = '<hash>', set_at = now() where name = 'admin'`.
- `class-db`: the class database's key for `link_visitor` and `import_rows`, made in its Vault by `migration_v108.sql`
  (`analytics_class_db_key`). Its hash goes in once, after v108 is applied, without the key ever being shown:

  ```sql
  -- on the class's database
  select encode(sha256(convert_to(decrypted_secret, 'UTF8')), 'hex') from vault.decrypted_secrets where name = 'analytics_class_db_key';
  -- on study-hubs-2
  insert into admin_keys (name, sha256) values ('class-db', '<that hash>') on conflict (name) do update set sha256 = excluded.sha256, set_at = now();
  ```

  How the admin hash was made (on the class's database, a function written `select p_secret is not distinct from '...'`):
  `select encode(sha256(convert_to(substring(prosrc from 'is not distinct from ''([^'']*)'''), 'UTF8')), 'hex') from pg_proc where proname = 'sh_admin_ok'`.

## The move (once, `migration_v108.sql`)

The rows from before the switch move by themselves: `sh_analytics_move`, every minute (pg_cron's `sh-analytics-move`),
sends them a (table, day, hub) at a time to `import_rows` between 1:00 and 3:05 am Central, and deletes a batch on the class's
database only once study-hubs-2 answered 200; `import_rows` takes a batch id once, so a batch sent twice counts once. When
nothing is left it empties the five tables (truncate, which gives their space back) and takes its own job off. Its log:
`select tbl, count(*), count(done_at), sum(rows), max(tries) from analytics_moves group by 1` on the class's database. A
batch refused six times stops; once the cause is fixed, `update analytics_moves set tries = 0 where done_at is null`.

**It ran on 2026-12-02**, 1:00 to 2:04 am Central: 766 batches, every one on its first try, 213,255 rows, the same counts in
study-hubs-2's `import_batches`; the five tables emptied and the job took itself off. The class database went from about
312 MB to 268 MB. The admin page's Clicks and features cover the whole 30- and 60-day windows again from then on.

## Limits

- Everything in [learner-data-privacy](../rules/learner-data-privacy.md) holds there: visitor ids and per-person rows stay in
  the database, and only totals over 5+ people are written down. Visitors can't read any of its tables; they can call only
  the three writers, the four admin readers (which want the admin secret) and the two calls that want the class database's key.
- Its Free plan: 500 MB, paused after a week with no requests (every open page writes to it, so in term time it never
  idles; over a long break Sam may need to restore it from the Supabase dashboard, and nothing a student sees breaks while it
  is paused: clicks then wait on the page and are dropped).
- Nothing on it decides what a student sees.

Related: [analytics-governance](analytics-governance.md) · [event-taxonomy](event-taxonomy.md) ·
[analytics-retention](analytics-retention.md) · [shared-infrastructure](shared-infrastructure.md) ·
[admin-operations](admin-operations.md) · [run-sql-on-the-live-database](../how-to/run-sql-on-the-live-database.md)
