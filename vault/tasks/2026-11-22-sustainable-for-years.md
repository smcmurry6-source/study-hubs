---
type: task
status: in-progress
hub: site
created: 2026-11-22
requested-by: Sam
due: 2026-12-31
waiting-on:
agent:
pr:
---

# Keep the repo, the site and the database healthy for years

## Goal

The boards hub is meant to stay live until about August 2028 (October 2028 since the audit of 2026-12-05), and every other hub comes and goes each term. Sam asked
whether the GitHub repo, the Pages site and the Supabase database will hold up that long without things running badly,
and agreed on 2026-11-22 to this plan ("Okay all that is good to me"; [decisions](../decisions.md)). The first two
packages go before the free database runs out of room, and before Review of Systems' mocks (Thu Dec 3 and Thu Dec 10) if
they can.

## Where things stood (2026-11-21)

- **The published site:** 40 MB of GitHub Pages' 1 GB (`node tools/ci/size.js`), no audio. Fine for years.
- **The repo:** GitHub counts about 2.4 GB (`gh api -X GET search/repositories -f q='repo:smcmurry6-source/study-hubs' --jq '.items[0].size'`,
  in KB), about 95% of it mp3s left in the history after the audio came off the site. Its limits (1 GB for a site's repo, 5 GB
  "strongly recommended") are recommendations; nothing is enforced. Without new audio it grows slowly.
- **The database:** 359 MB of the Free plan's 500 MB, where it turns read-only and every save fails. Each answer keeps
  about 1.3 KB for good (`personal_answers`, `answer_xp`, `xp_awards`, `xp_seen`: 171 MB together), and its
  question-health rows for a school year. The class answered about 84,000 questions in October and 123,000 in November
  through the 21st, about 4-9 MB a day, so the room left lasts weeks, not years. **All but 70 of the 236,000 saved answers
  belong to hubs whose pages are down.** Pings already stay at 3 days (about 46 MB, steady).
- The Free plan also pauses a project after a week with no activity (a break with nobody studying), and its small shared
  server is what struggled on 2026-11-18. **The fallback is Supabase Pro (about $25 a month)** if either bites; with the
  packages below, the database itself fits the free plan for years.

## The packages, most urgent first

### 1. Shorter windows for the analytics (`migration_v95.sql`)

- [x] A record of when each hub's page came down (`hubs_down`: hub, the day), written by the After merge workflow's `down`
      step (`tools/after-merge/run.js`, where it already deletes the hub's "Good question?" thumbs), filled in for every hub
      already down (the dates are in the hub notes and the change log, `DEPLOY_NOTES*.md`). Package 2 uses it.
- [x] **Question health rolled up when a hub's page comes down** (Sam's B; this replaces 2026-11-21's "after the year"):
      the nightly job collapses that hub's `question_events` into `question_events_daily` as v93 does, then deletes them.
      Its first run takes every hub already down (about 37 MB). Review of Systems stays as it is while it's live.
- [x] **Clicks kept 30 days, not 90** (Sam's C), with a daily roll-up first (day × page × target: people, no ids), so a
      retrospective's reach still has a number for every day; `ui_clicks` keeps the counts as before.
- [x] **Feature events rolled up at 60 days, not 180** (Sam's C), into `feature_daily` as now.
- [x] `tools/retro.sql` and `tools/lessons-daily.sql` read the roll-ups where they read rows past the new windows.
- [x] `tools/release/retention.js` tests every new step on a throwaway copy: the right rows go, nothing else does, time
      crowns and XP don't move.
- [x] Applied by hand at 1-5 am Central in batches (its first run is a backfill:
      [run-sql-on-the-live-database](../how-to/run-sql-on-the-live-database.md)), then the shrunk tables compacted
      (`VACUUM FULL`, a few seconds each, at the same hour) so the space comes back; the size before and after in the Log.
- [x] The windows written where they live: [analytics-retention](../reference/analytics-retention.md),
      [event-taxonomy](../reference/event-taxonomy.md) if it states them, and **the About page's "What the hubs record"**
      ("which buttons and tabs you tapped is kept for 90 days, and which features you used for 180 days").

### 2. Pack away an archived hub's answers (`migration_v96.sql`)

- [x] **30 days after a hub's page comes down** (Sam's D), the nightly job replaces each person's per-answer rows for that
      hub (`personal_answers`, `answer_xp`, the per-answer `xp_awards`, `xp_seen`) with one summary row per person per hub.
      The summary keeps generously, so later back pay and the retrospective's check-in comparison still work: answers,
      right, first-try right, days studied, first and last day, the medal reached, and the XP and crowns the hub's answers
      paid.
- [x] **Nobody's numbers move:** XP, crowns, rank and journey, trophies, medals and leaderboard places read the banked
      totals (as v93 banked time crowns in `activity_time_kept`). One-time award keys stay, so nothing pays twice. The
      `personal_answers_xp_*` triggers don't take XP away for these deletes.
- [x] Linked devices move the summary (a trigger on `visitor_links`), and a student's own deletion includes it.
- [x] `tools/release/xp.js` proves it on a throwaway copy with the live schema: for every made-up visitor, every total
      before equals every total after, and a second run changes nothing.
- [x] On the live database, with the same before/after check over the real totals (counts only, nothing per person
      leaves the database), then `VACUUM FULL`; the size before and after in the Log. Applied and Genetics and
      Hepatobiliary packed on 2026-11-22 (8:20 pm Central on 2026-11-21, Sam's call: nobody studying).
- [ ] After the nightly job packs the hubs that come due about 2026-12-19 (about 224,000 answers at 20,000 a night, so
      until about the end of December): `VACUUM (FULL, ANALYZE)` on `personal_answers`, `answer_xp`, `xp_awards` and
      `xp_seen` at 1-5 am Central, one at a time, and the sizes in the Log.
- [x] [analytics-retention](../reference/analytics-retention.md)'s "keep, revisit when the class graduates" rows and the
      About page ("Your answers, XP, rank and trophies are kept") say what is kept now.
- Given up, as Sam agreed: the answer-by-answer detail of a hub nobody can open; if a hub ever came back, people keep
  their XP but start its question progress over.

### 3. Boards' storage stays bounded (Sam's E)

- [x] The boards hub keeps each person's latest state on each item, daily totals for XP, and recent attempts (about 30
      days, for question health and paying once), so its storage grows with people × items (about 40 MB at most), not
      with time. The boards build picks how: a boards-only answer path, or folding old attempts into per-item state for
      every hub. Written in [the boards hub note](../hubs/boards.md).
      Built in #593 (`migration_v105.sql`, T-13): one answer path, and a rolling hub's answers over 30 days old folded
      into `item_state` and `xp_daily` every night (the Log, 2026-11-30). Applied 2026-12-01 at about 08:48 UTC, 2:48 am Central (#595).

### 4. The second free database

- [x] The parked line in [the inbox](inbox.md): the analytics move to their own free project. After packages 1 and 2
      it's about load (about a third of the requests) more than room. Built 2026-12-01 (Sam: "a second supabase like you
      suggested", then "Analytics only": clicks and feature events, [decisions](../decisions.md)): study-hubs-2
      (`cvqlahxphvexsjrrygjm`) has its schema (`supabase/analytics/migration_a1.sql`, applied that day) and the admin secret's
      hash; the widget, the dashboard and the admin page send and read them there, and `migration_v108.sql` passes on what
      older cached pages send, links devices there too and moves the old rows by itself at night
      ([analytics-database](../reference/analytics-database.md)).
- [x] Apply `migration_v108.sql` to the class's database once the pull request merges (any hour: it rewrites nothing, and the
      move waits for 1 am by itself), then put the `class-db` key's hash on study-hubs-2 before 1 am Central
      ([analytics-database](../reference/analytics-database.md), "The keys"), and in that PR append v108 to
      `supabase/schema.sql` and take its line out of `supabase/pending-migrations.txt`. Done 2026-12-01 at about 21:48 UTC
      (3:48 pm Central), after #602 merged: the six bodies md5-checked against the file, the `class-db` hash on study-hubs-2, and
      both directions tried through the real pg_net (a test event and a key check, both 204).
- [x] The morning after: the move finished (`analytics_moves` all done, the five tables empty, `sh-analytics-move` gone),
      study-hubs-2's totals match what the class database held, and the class database's size after (about 50 MB less).
      Checked 2026-12-02 at 6 am Central: 766 batches, every one on its first try, 1:00 to 2:04 am Central, 213,255 rows
      (40,329 click rows, 96,176 who-tapped-what, 5,603 daily totals, 71,147 feature events); study-hubs-2's `import_batches`
      count the same batches and rows; the five tables empty (72 kB), the job gone; the class database 268 MB (about 312 MB the
      day before), study-hubs-2 64 MB, with that day's clicks arriving and its nightly job run.

### 5. The repo

- [x] The rule: [no-narration-in-the-repo](../rules/no-narration-in-the-repo.md) (Sam's A: the history stays as it is).
- [x] CI fails a change that adds a narration or Timmy Time recording (a file under `hubs/<hub>/audio/`, or
      `timmy-time.mp3` anywhere); the widget's fixed sounds stay allowed. Done: `tools/release/secrets.js` (CI's public-repo check)
      fails any tracked file under `hubs/<hub>/audio/` or named `timmy-time.mp3`, and `.gitignore` leaves both out.
- [x] When narration comes back: the audio repo the rule describes, `tools/narrate.py` and `tools/podcast/` writing to it,
      the engine fetching from it, and a way to wipe its history at each archiving. Built 2026-12-01 (Sam: "i want to make
      another repo for audio"): [smcmurry6-source/study-hubs-audio](https://github.com/smcmurry6-source/study-hubs-audio),
      whose `audio` branch is always one commit and whose Publish workflow prunes an archived hub's folder that night;
      `node tools/audio/push.mjs <hub> --wait` publishes what `narrate.py` and `tools/podcast/` write, and the engine plays
      what the hub's `content/audio.json` names ([publish-recordings](../how-to/publish-recordings.md)).
- [x] **Sam:** make `study-hubs-audio` public (Settings, General, Danger Zone, Change visibility) and set Settings, Pages,
      Source to "GitHub Actions"; then a session runs its Publish once and checks
      `https://smcmurry6-source.github.io/study-hubs-audio/` shows the (empty) list of hubs. Sam did it 2026-12-02 ("i
      changed the github settings"); the first Publish's deploy failed with GitHub's "Deployment failed, try again later",
      a re-run of it can't deploy (a second `github-pages` artifact), and a new run deployed: the site and its
      `manifest.json` answer 200, with no hubs yet, and `node tools/audio/check.mjs` passes.
- [x] `DEPLOY_NOTES.md` trimmed: entries older than about a month move to a dated archive file next to it, so a session
      reads a few KB, not 200 (it costs every session about 50k tokens today). Done with a week, not a month: the file was 593 KB and
      November alone 414 KB, so a month would have left 457 KB. `node tools/deploy-notes/trim.mjs` moved 309 entries older
      than 2026-11-15, unchanged, to `DEPLOY_NOTES-2026-11.md`, `-10.md` and `-09.md`; 133 stay (192 KB). The lessons
      audit runs it again each time (`tools/lessons-refresh.md`). Even a week is not "a few KB": a busy day writes 40-50 KB.

### 6. A health line in every lessons audit

- [x] `tools/lessons-refresh.md` step 1 reads the database's, the repo's and the site's sizes against their limits and
      writes them in `LESSONS.md`'s Live signals.

## Log

- 2026-11-22: written from the chat (Claude Code, the session handling the merging), after measuring the repo, the site
  and the database; packages 5's rule and 6 done in the same PR.
- 2026-11-22: package 1 written (Claude Code): `migration_v95.sql` (`hubs_down`, `ui_click_reach_daily`,
  `sh_retention_hub_down`, `sh_retention_run`'s new windows), the After merge `down` step writing `hubs_down`, the reports,
  `tools/release/retention.js`, the notes and the About page. Measured first (read-only, 2026-11-22 afternoon): the database
  360 MB; `question_events` 38 MB, 129,939 of its rows on hubs already down (into about 12,900 daily rows), Review of
  Systems' 95 stay; `ui_click_reach` 27 MB, 19,358 of 108,995 rows past 30 days (into about 4,600 daily rows);
  `feature_events` 17 MB, none past 60 days yet (the oldest is 2026-10-20, so the first go about 2026-12-19). Applying it
  and compacting the tables wait for the session handling the merging, at 1-5 am Central; the sizes after go here.
- 2026-11-22 (7 pm Central on 2026-11-21, Sam's call: nobody studying, so not the quiet hours): `migration_v95.sql`
  applied by the session handling the merging at 01:03 UTC (apply_migration). Before, `sh_retention_run` was v93's
  (`md5(pg_get_functiondef)` e9c278ed682a7047333691ac5305afcf); after, `sh_retention_run` 847e75ef9f4050d0d87f8f0c43f1d1b7
  and `sh_retention_hub_down` f9f12cdf309b0f40bc569c5be6ab6e2e (`md5(prosrc)` 6aa3b0e2fa2cb5b28d46e7f097c64ca2 and
  d8824f4ca629b51c3e8e0b981c3368fe, matching the file); `hubs_down` has its 12 rows. The dry run counted 129,939
  question-health rows on down hubs, 19,358 click rows and no feature events, as measured. Backfilled a hub a call,
  smallest first (Perio's 43,148 rows took 2.9 s, none longer): 129,939 rows became 12,892 `question_events_daily` rows,
  with answers, right, first tries, views and picks matching the raw rows hub by hub; Review of Systems' 95 stay. Then one
  `sh_retention_run(true)` (4.4 s): 19,358 click rows became 4,559 `ui_click_reach_daily` rows (people summing to 19,358),
  and the night's old pings went. Compacted with `VACUUM (FULL, ANALYZE)` on `question_events` and `ui_click_reach` as a
  one-time pg_cron job (01:06 UTC, 3.3 s), then unscheduled. **Sizes:** the database 360 MB → 319 MB; `question_events`
  38 MB → 72 kB; `ui_click_reach` 27 MB → 19 MB; the new `question_events_daily` 3.2 MB and `ui_click_reach_daily` 568 kB.
  The migration file stays as applied (its header says 1-5 am; it went in early on Sam's say-so). Package 1 done.
- 2026-11-22: package 2 written (Claude Code): `migration_v96.sql` (`answers_packed`, `sh_pack_due`, `sh_pack_answers`,
  `sh_pack_merge`, the `visitor_links_answers_packed` trigger; `sh_xp_on_delete`, `sh_xp_rebuild`, `first_seen`,
  `get_hub_mastery`, `sh_exam_debriefs`, `sh_insights`, `sh_insight_retries`, `sh_data_quality` with the summary;
  `sh_retention_run`'s pack step, about 20,000 answers a night), `tools/release/xp.js` section 16 and `retention.js`, the
  notes and the About page. How each number is kept: the migration's header. A person's answers on a hub are packed all
  together once the newest is over 30 days old (so nothing reads half of them). On the copy, every made-up visitor's XP,
  days, answers, best run, crowns, rank, journey, trophies, medals, first answer and class name, mastery, Timmy's days
  and award totals, the boards and the admin page's numbers were the same after the pack, after rebuilding everyone (as a
  rebuild left them before, or at what the packed answers paid where a replay differs) and after a second run, which
  packed nothing; Link my devices after the pack gave the same XP and crowns as before it. Measured first (read-only):
  `personal_answers` 84 MB, `xp_seen` 33 MB, `answer_xp` 27 MB, `xp_awards` 27 MB; 236,000 answers on the 12 hubs down, of
  which Genetics' 1,907 (29 people) and Hepatobiliary's 9,974 (51) are due at once; 70,646 answer awards on down hubs.
  Applying it, the first pack and the compaction are the session handling the merging's (the sizes after go here).
- 2026-11-22 (about 02:20 UTC, 8:20 pm Central on 2026-11-21, Sam's call: nobody studying, so not the quiet hours):
  `migration_v96.sql` applied by the session handling the merging through apply_migration (the file's statements, without
  its long header and trailing check comments). Before, all 9 replaced functions' `md5(prosrc)` matched the PR's "live
  now" list; after, all 13 match its "expected" list, and `answers_packed` has RLS on and no select for anon. **Trials on
  the live data first**, each in a DO block that raised at the end so nothing was kept: (a) Genetics and Hepatobiliary
  packed for 64 people: the rebuild's `xp_days` from the answers before against the answers left plus `day_rows` after,
  1,090 person-days, 0 differ; `sh_wallet` earned, `get_hub_mastery`, `first_seen` and `xp_award_totals`, 0 people differ;
  the two hubs' retries counts (first tries, first right, retries, retries of right) equal the summaries' sums. (b) The
  real `sh_xp_rebuild` before and after packing, for 4 of them: `xp_visitors` and every award row identical. (c) The
  award path on Perio (due about 2026-12-19), `sh_pack_answers('perio', now(), 2000, true)`: 4 people, 2,341 answers,
  1,342 answer awards folded; after a rebuild `xp_visitors`, `sh_wallet` earned, mastery, every other award row, the
  answer awards' base and XP sums and `xp_award_totals` were identical; 0 people moved. **The real pack**, a call each:
  Genetics 29 people, 1,907 answers (0.3 s); Hepatobiliary 51 people, 9,974 answers (0.8 s); no awards in either (all
  from before the release). `answers_packed` sums match the dry run; 0 answers and 0 `xp_seen` rows left on both hubs;
  v79's award running totals equal their sums (0 rows off). **Compaction:** the trials' rolled-back rebuilds left about
  38,000 dead rows each in `xp_seen` and `personal_answers` and 10,000 in `xp_awards` (the database 319 → 345 MB), so
  `VACUUM (FULL, ANALYZE)` on `xp_seen`, `xp_awards` and `personal_answers` ran as a one-time pg_cron job (02:28 UTC,
  10.5 s), then unscheduled. **Sizes:** the database 293 MB; `personal_answers` 84 → 69 MB; `xp_seen` 33 (58 after the
  trials) → 31 MB; `xp_awards` 27 → 19 MB; `answer_xp` 27 MB (nothing to free: no answers from after the release were
  packed); `answers_packed` 128 kB. The rest of the down hubs pack by themselves from about 2026-12-19; their compaction
  is the open box above. A lead for the inbox: `sh_xp_rebuild`'s time on the live database.
- 2026-11-22: package 5's CI check and change-log trim (Claude Code). The trim kept a week, not a month (above), and is
  rerun by every lessons audit. The podcast skill and `tools/podcast/README.md` said to commit the episode's mp3; they now
  say never to. The third box (the audio repo) stays open.
- 2026-12-02: the move ran by itself, 1:00 to 2:04 am Central, and finished (package 4's last box, with the numbers); the
  class database went from about 312 MB to 268 MB. The audio site went live once Sam made its repo public. Package 4 and
  package 5 are done; packages 2 (the compaction), 3 and 6 still have open boxes.
- 2026-12-01: package 4 built (Claude Code, the same session as the audio repo). Sam had made the project
  (`cvqlahxphvexsjrrygjm`, us-east-1) and renamed it study-hubs-2; `supabase/analytics/migration_a1.sql` went on it through
  the connector (8 tables, visitors read none and can call 9 functions; its nightly job scheduled), then the admin secret's
  sha256, worked out on the class's database from `sh_admin_ok`'s own text so the secret was never read out. A probe over the
  web: a write answered 204, a wrong secret 403, a table read 401 (its test rows deleted). The class database held 95,640
  who-tapped-what rows, 71,038 feature events, 40,030 click rows and 5,603 daily totals (about 50 MB) to move.
  Moved: clicks and feature events only, not pings or question health (both read with the answers).
  `node tools/release/analytics.js` builds both databases on throwaway copies and runs the move end to end through a
  stand-in for pg_net (14 batches, one refused and sent again, the five tables emptied, the totals equal).
- 2026-11-24 (Claude Code, the housekeeping package, #544): the `due: 2026-12-02` was for packages 1 and 2, before the free
  database ran out of room and before Review of Systems' mocks; both are done (their Log lines above, 2026-11-22). `due` is now
  2026-12-31, for the next open box: package 2's compaction once the nightly job has packed the hubs that come due about
  2026-12-19 (about 224,000 answers at 20,000 a night, so until about the end of December). Packages 3 (boards, with the
  boards build's T-13), 4 (parked) and 5's audio repo (when narration comes back) have no date.
- 2026-12-01: package 5's audio repo built (Claude Code; Sam: "i want to make another repo for audio and a second supabase
  like you suggested"). The session created `smcmurry6-source/study-hubs-audio` private (all it can make; Sam makes it
  public), pushed its Publish workflow to `main`, and the first run made the one-commit `audio` branch (its Pages step
  fails until the repo is public). A real upload from this session's branch went through: Publish folded it in, pruned it
  at once (the live Review of Systems says `"audio": "off"`) and deleted the branch, leaving `audio` one commit. Here: the
  manifest, the build's `rec`, the engine, the smoke lint, `tools/audio/check.mjs` in "Check hubs", the notes. Package 4
  (study-hubs-2) is the next PR: Sam picked "Analytics only" (clicks and feature events; [decisions](../decisions.md)).
- 2026-11-30: package 3 written (Claude Code, the boards build's T-13, #593): `migration_v105.sql`. One answer path
  for every hub; a hub in `rolling_hubs` (boards) keeps 30 days of answers whole, and the nightly job (`sh_roll_fold`, after
  the pack, about 30,000 answers a night) folds each person's older days into `item_state` (a row a person a question:
  tries, right, first and latest try right, spaced review's run and day, the first right try's pay) and `xp_daily` (a row a
  person a day), with one `roll:` award row a person, then deletes them. The answer save reads `item_state` rather than
  writing it (no cost per answer; a first right answer pays 10 once); fourteen readers add the folded part (the migration's
  header lists them and what still reads 30 days); Link my devices moves both and pays a question both devices first got
  right once; the history read hands a new phone `items` and `item_days`, which `widget/v3.js` starts spaced review from.
  On the copy (`tools/release/xp.js` section 22, `retention.js`): every made-up person's numbers, the boards, the admin
  page, what a device rebuilds from its history and the answer save were the same after the fold, after a rebuild and a
  second run; Link my devices after the fold gave what it gave before. Measured on a copy with the same 22,000-answer
  history on two hubs, one rolling: an answer 3.1 ms on the rolling hub against 3.6 ms (fewer rows to count), a rebuild
  0.13 s against 0.75 s; the fold of 20,000 answers 38 s in one call (the nightly job takes about 30,000 a night). Size:
  about 35 MB for `item_state` and 10 MB for `xp_daily` at most for boards' class. Applying it (no hub is rolling on the
  site yet, so the first fold has nothing to do) is the session handling the merging's, at 1-5 am Central.

## Outcome

Related: [no-narration-in-the-repo](../rules/no-narration-in-the-repo.md) ·
[analytics-retention](../reference/analytics-retention.md) · [shared-infrastructure](../reference/shared-infrastructure.md) ·
[learner-data-privacy](../rules/learner-data-privacy.md) · [the boards hub](../hubs/boards.md)
