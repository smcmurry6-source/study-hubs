---
type: reference
tags: [map]
---

# Repo map

- `AGENTS.md` — the entry point for every AI agent; `CLAUDE.md` loads it for Claude Code sessions.
- `vault/` — the notes: rules, how-tos, reference, one note per hub, Sam's decisions and the task list. Start at
  [home](../home.md). Open the repo root in Obsidian to browse it as a vault ([repo-is-the-vault](../rules/repo-is-the-vault.md)).
- `RELEASE_TEST_PLAN.md` — how a substantial change is previewed, tested, approved by Sam, released and
  rolled back ([preview-and-release-test](../rules/preview-and-release-test.md)). Its tools: `tools/preview/` (`serve.js`
  and `build.js` make a production-safe preview on fixture data; `runtime/preview.js` is injected into previews only;
  `fixtures/personas.json` holds the six test accounts; `design/` is the redesign's design system page, which a preview
  serves at `/tools/preview/design/`, its art built from `tools/figures/site/` by `build.mjs`) and `tools/release/` (the suites: `secrets.js`, `rls.js` with
  `rls-expectations.json` and the live `rls-audit.sql`, `a11y.js` and `perf.js` with their `baselines/` and `budgets.json`,
  `matrix.js`, `postcheck.js`, the database suites `admin-ops.js`, `retention.js` and `xp.js` (the game layer's server) on
  a throwaway copy built by `pg.js`; `run.js` runs them all; `bench-answers.js`, not a suite, times the answer save on two
  copies, with and without the pending migrations, and checks they answer alike). The bug log and UAT checklist are in `vault/release/`.
- `tools/figures/site/` — the site's drawn art, built by `build.mjs`: emblems, mastheads, medals, the rewards art, and
  Timmy's place (`place.mjs`, the kit; `sets.mjs`, the list of seasonal sets, year-round collections, rank sets and rare costumes; `packs/<set>.mjs`, one file per
  set; `pack-preview.mjs`, a contact sheet of one set: [draw-a-seasonal-set](../how-to/draw-a-seasonal-set.md)), the exam-eve boss, the
  Midnight Plaque (`eveboss.mjs`, built into `widget/hub-art/eveboss.js`, `window.SH_EVE_ART`, which `widget/eggs.js` fetches
  on an exam's eve; `eveboss-sheet.mjs`, its contact sheet: [game-server](game-server.md)), and
  the shop's own art (`shop.mjs`: the Shiny Gold Crown coin, the snack and boost thumbnails, the rarity frames, built
  into `widget/hub-art/shop.js`, `window.SH_SHOP_ART`; `shop-sheets.mjs`, its contact sheets:
  [the shop](../tasks/done/2026-11-06-redesign-timmy-shop.md)).
- `DEPLOY_NOTES.md` — the change log ("Recent major changes", newest first): what every session shipped, the last week of
  it. Older entries are in `DEPLOY_NOTES-<yyyy-mm>.md` next to it, one file a month, moved there unchanged by
  `node tools/deploy-notes/trim.mjs` (the lessons audit runs it; `--check` says what would move). New entries go at the top
  of `DEPLOY_NOTES.md`. Grep all of them for a hub or feature (`grep -n "<hub>" DEPLOY_NOTES*.md`); don't read one whole.
- `index.html` — the dashboard (the redesign's, since its release in 2026-11): a small page of settings
  (`window.SH_DASH`) drawn by `widget/dash.js` + `widget/dash.css` (loaded as `widget/dash.bundle.js` and
  `widget/site.bundle.css`: [bundles](bundles.md)) on the hub engine's design system (`widget/hub.css`), with
  `widget/hub-art/dash.js` (every hub's emblem and tint, from `tools/figures/site/build.mjs`).
- `hubs.js` — the dashboard's hubs (`window.SH_DASH_DATA`), **edited by hand**: every hub with a card (its class, title,
  exams and dates, what it covers), the archived ones kept for their recaps, the archive hours and short names
  (`legacy` and `modes` came out 2026-11-20). **Add, date or archive a hub here.** Read by the dashboard, the
  admin page and the tools (`tools/release/lib.js` `hubData()`).
  The dashboard's drawn parts are kits the page draws at its own size: `widget/hub-art/class.js`
  (the studying-now classroom, the leaderboard's stage and the recap's bar graph and crowd, from `classroom.mjs`,
  `stage.mjs` and `recap.mjs` in `tools/figures/site/`)
  and `widget/hub-art/outfits.js` (the everyday and rank outfits and `dress()`, loaded only when someone on the page wears one;
  since 2026-11-18 the costumes, the seasonal sets' and the collections' outfits are `widget/hub-art/outfits/costumes.js`,
  `seasons.js` and `collections.js`, each fetched only when someone drawn wears one of theirs: `where` in `outfits.js` says which).
  The three journeys (Handpiece, ModuPro, Loupes: [task](../tasks/done/2026-11-06-redesign-progression-journeys.md)):
  `widget/journeys.js` (the hand-off and the Dark Matter unlock, full-screen scenes, and the road ahead) and
  `widget/hub-art/journeys.js` (the ModuPro's and the loupes' shapes for `shRanks.art` and the three journey trophies,
  from `tools/figures/site/journeys.mjs` and `medals.mjs`), both fetched by `widget/ranks.js` on first use.
  Timmy's place ([task](../tasks/done/2026-11-06-redesign-timmys-place.md)): `widget/place.js` + `widget/place.css`
  (`window.shPlace`: the card, the full view, Timmy's hops, the medal view and the customizer, which saves through
  `equip_item`), with its kit `widget/hub-art/place.js` (`window.SH_PLACE`, from `tools/figures/site/place.mjs`) and
  one file per set in `widget/hub-art/place/` (`<season>.js` and `ranks.js`, each fetched only when a piece of that set
  is drawn). None of it loads with a page: a hub fetches it from More, Timmy's place, and the dashboard on the
  first scroll, tap or key (until then its "you" card shows a still kept on the device). [Phase 3](../tasks/done/2026-11-05-redesign-phase-3-dashboard.md) says what is on it.
- `hubs/<hub-id>/` — **a hub on the engine** (every hub built since the redesign's release, the INBDE Hub today; Review of Systems was one until the INBDE Hub's launch, Occlusion and Perio were ones until their pages came down, 2026-11-19, and Heme & Endo Exam 3 until 2026-11-20):
  `index.html`, a small page of settings (`window.SH_HUB`), and `content/`, its content as JSON, **which is where the
  hub is edited** (`core.json`, `questions.json`, `notes.json`, `study.json`, plus `figures.js/css` and
  `arcade.js/css`, and `facts.json` where questions or notes cite sources: the chips, `refsHTML()` in `widget/hub.js`). `node tools/hub-next/build.mjs` rebuilds what is worked out from the rest (the question index, each
  lecture's High yield) and lays the files out a question or a lecture to a line; CI's `--check` fails on a stale one
  ([build-a-hub](../how-to/build-a-hub.md)). Its Kokoro narration (`<lecture>-full`, `-plain`, `-hy`, each mp3
  with its `.words.json` for Follow along) is on the audio site, named by `content/audio.json` (next entry but one). The engine is four scripts, with `widget/hub.css`:
  `widget/hub-rewards.js` (the answer path, XP, rank, the recap), `widget/hub-timmy.js` (Timmy), `widget/hub-bank.js`
  (the question card, the bank, the mock), then the core, `widget/hub.js` (its top says how they fit together), with
  `widget/statements.js` ahead of them (`window.shStatements`: a numbered-statement or two-statement item renumbered on a
  later try; `tools/ci/statements.js` checks it on every item, and Ask Timmy's `inOrder()` matches it). The
  page loads them as one built file, `widget/hub.bundle.js`, and the stylesheet as `widget/site.bundle.css` (the next
  entry).
- `hubs/<hub-id>/index.html` alone — **an old single-file hub** (the ones archived before the release): the page held
  everything and was its own source, loading `widget/v3.js` and the rest by name. No new hub is built this way. **None is
  on the site since 2026-11-19** (Sam took the last six down), and what the shared code kept for them came out
  2026-11-20 (the old cards and 23-trophy list, the house picture, the fallbacks to the calls from before the game layer,
  `legacy` in `hubs.js`, the smoke test's old-hub walk). An idea from such a hub's exam check-in, which the server
  can't file under a hub it holds no answer keys for, goes in as an idea for all hubs (`widget/ideas.js`).
- `tools/bundle/` and `widget/*.bundle.*` — what the dashboard and a hub on the engine load instead of one request per widget file
  ([bundles](bundles.md)): `bundles.json` lists each bundle's sources, `build.mjs` writes `widget/hub.bundle.js`,
  `dash.bundle.js`, `rest.bundle.js`, `hub-rest.bundle.js` and `site.bundle.css` (**generated and committed**: edit the
  sources, run `node tools/bundle/build.mjs`, commit both; CI's `--check` fails on a stale one), and `client/` builds
  the slim database client `widget/vendor/supabase-lite-2.117.2.js`. The old single-file hub pages don't load any of it. The Question Bank's Learn and Flashcards are
  `widget/study-modes.js` + `widget/study-modes.css`, fetched by `hub-bank.js` the first time either is opened
  ([the task](../tasks/done/2026-11-06-redesign-learn-and-flashcards.md); their server part is `migration_v56.sql`).
  The bank's **Cases** set (`#questions/cases`, on a hub whose `core.json` has `cases`: one patient box shared by two to
  six questions, no feedback until the last; 2026-11-30, the boards brief T-10) is `widget/case-sets.js` +
  `widget/case-sets.css` (`window.SH_CASESETS`), fetched by `hub-bank.js` the first time the set opens; a case's box on a
  card anywhere else is `pboxHTML()` in `hub-bank.js` ([build-a-hub](../how-to/build-a-hub.md) has the format).
  The mock's **full-length exam** (on a hub whose `core.json` has `mock.exam`; boards' INBDE, 2026-12-23) is `widget/mock-exam.js`
  + `widget/mock-exam.css` (`window.SH_MOCKEXAM`), fetched by `hub-bank.js` when the mock's page opens on such a hub.
  A professor's study guide (`#notes/guide`, first in the notes' list) is `widget/guide.js` + `widget/guide.css`
  (`window.SH_GUIDE`), fetched by `hub.js` the first time Notes opens on a hub whose `content/study.json` has a `guide`, so
  no other hub downloads it (its search entries stay in `hub.js`; the first was Heme & Endo Exam 3's, whose page came down 2026-11-20: [the hub note](../hubs/heme-endo-exam3.md)).
  Its narration is `guide.<hash>.mp3` on the audio site, spoken from the page's readable part as `tools/hub-next/guide.mjs`
  writes it (`python3 tools/narrate.py <hub> --level guide`), offered while `notes.json`'s `rec` names it.
  A lecture's one-page sheet (`#notes/<lecture>/sheet`: its cram lines, High likelihood topics and Exam hints together, on
  screen; 2026-11-22, its printing taken out the same day by Sam) is `widget/sheet.js` + `widget/sheet.css`
  (`window.SH_SHEET`), fetched by `hub.js` the first time one opens.
  The bowling egg ([the task](../tasks/done/2026-11-06-redesign-bowling-egg.md)) is `widget/bowling.js` (`window.shBowl`, its
  styles inside), with its eight clips in `widget/hub-art/bowling.js` (`window.SH_BOWL`, built from
  `tools/figures/site/bowling.mjs`): `hub-rewards.js` counts the run and fetches it at a strike, and the place's bowling
  lane fetches it on a tap; nothing on the server.
  The trophy case ([the task](../tasks/done/2026-11-12-redesign-trophy-case-and-cards.md)) is `widget/trophies.js`
  (`window.shTrophies.mount`) + `widget/trophies.css` (the case, the rest of More, Stats and trophies, and the
  celebration cards' look), with its drawings in `widget/hub-art/trophies.js`
  (`window.SH_TROPHY_ART`, built by `tools/figures/site/build.mjs` from `medals.mjs`): `widget/ranks.js` fetches all
  three on first use (`trophyCase`, `trophyCss`), from More, Stats and trophies, the dashboard's "you" card, or a card.
- `src/boards/pocket/` — Deep Pocket, the boards hub's game (on `claude/boards-hub`), bundled by `node tools/build-boards.js` (`tools/boards/bundle.cjs`)
  into `hubs/boards/game/`, fetched when the game opens ([the hub note](../hubs/boards.md); the plan: [docs/boards/game](../../docs/boards/game/README.md)).
- `widget/v3.js` + `widget/v3.css` (+ `widget/eggs.js`, the easter eggs, `widget/clicks.js`, click analytics and feature events (`window.shTrack`), `widget/replies.js`, report replies and notices, `widget/ranks.js`, handpiece ranks (its hub widget, the rank card and trophy case in Stats, is `widget/ranks-hub.js`, which v3.js loads after it on a hub only), `widget/prize.js`, the gold reward card (`window.shPrize`, in a hub's engine bundle; the dashboard fetches it when a prize first pays), `widget/rankup.js`, the rank-up, level-up, trophy and mock-results cards, `widget/drill.js`, the Daily Drill, and `widget/fx.js`, the motion layer: answer feedback, the streak flame, bar fills, tab fades, and `widget/podcast.js`, the Timmy Time player with its likes, dislikes and comments; `widget/tour.js`, the guided tours of the dashboard and of a hub, loaded by `index.html` and v3.js; `widget/qhealth.js`, question health: per-question timing, retries and the "Good question?" thumbs, [question-health](question-health.md); `widget/cases.js` + `widget/cases.css`, the dental case kit behind every hub's drawn Patient Box cases, loaded by the hubs that have them, after `widget/teeth.js`, the tooth library (all 32 teeth; the figure builds import it too; examples in `tools/cases/examples.json`), [how-to](../how-to/draw-a-patient-box-case.md); `widget/ideas.js` + `widget/ideas.css`, the idea board (a section on the dashboard, a page in a hub's More, and the "Also post it on the idea board" tick under the check-in and the Suggest box; [task](../tasks/done/2026-11-06-idea-board.md), [server](game-server.md)); `widget/archive.js`, which hubs
  are live, archived or hidden: the dates and Sam's overrides, loaded by the dashboard and `review/`) — shared cross-hub layer (search, class stats,
  streaks, leaderboard, analytics, `shTTS`, `shMindMap`). Cross-hub features go
  here, never hand-patched into one hub.
- `review/` — admin analytics page. Its heavy reads come worked out ahead from `admin_cache`, which pg_cron's
  `sh-admin-cache` job refreshes while the page is in use (`migration_v83.sql`, [admin-operations](admin-operations.md)). Its **Insights** tab puts every hub (live and archived) side by side and pairs each
  number with the decision it drives ([insights-dashboard](insights-dashboard.md), data from `migration_v49.sql`;
  [analytics governance](analytics-governance.md)). Its **Live** view shows who is studying now and its **Hubs** view sets a
  hub live, archived or hidden by hand, with an audit log ([admin-operations](admin-operations.md), `migration_v50.sql`;
  `widget/archive.js` holds the archive rules the dashboard, hubs and admin page share). Its **Ask Timmy** tab reads
  Timmy's chats, costs, gaps and reports and holds his switch and limits (`migration_v55.sql`;
  [ask-timmy](ask-timmy.md)). Its **Recap** tab makes the shareable end-of-hub image (drawn by
  `widget/recap.js`) and **publishes** it to the dashboard's "Hub recaps" slideshow. When a hub is archived, publish its
  recap (`tools/publish-recap.js --bank <file>`; Sam's standing OK since 2026-10-01, `/lessons-audit` does it) **before**
  the hub page comes down, while `tools/dump-banks.js` can still read its bank. A page that has come down is still in
  git, with its bank: `git worktree add <dir> <a commit that has it>` and run that copy's `node tools/dump-banks.js <out>`
  (it reads the hubs beside it; the commit is in the hub's note).
  **Archived hubs' question banks are not kept in this public repo** (`question-banks/` is gitignored, removed
  2026-10-02): the syllabus keeps quiz and exam content from later classes. Keep a dump locally if you need one.
- `tools/question-ids/<hub>.txt` — every question id each hub has ever shipped (`<id> retired` for deleted ones), checked by
  `tools/ci/smoke.js` ([question-ids-are-permanent](../rules/question-ids-are-permanent.md)).
- `tools/podcast/` — Timmy Time, a hub's audio review episode hosted by Timmy Tooth: the script (`<hub>/script.md`),
  Kokoro voice with a pronunciation lexicon, synthesized music and mastering (its `README.md`). The mp3 is written to
  `hubs/<hub-id>/audio/timmy-time.mp3` (gitignored) and published to the audio site (below); the hub describes it in
  `content/core.json`'s `podcast`. Like narration, the episode must not drift from the notes: fix both in the same PR.
- `tools/audio/` — the audio site (since 2026-12-01): every hub's recordings are on the Pages site of a second repo,
  `smcmurry6-source/study-hubs-audio`, whose `audio` branch is always one commit ([publish-recordings](../how-to/publish-recordings.md)).
  `texts.mjs` (what each recording is spoken from: a lecture's levels, or each section's where `core.json` says `"recBy": "section"`),
  `site.mjs` (its address, and `recordings()`: what the build offers the page), `push.mjs` (publishes a hub's new
  recordings and writes its `content/audio.json`, the manifest that is committed), `check.mjs` (CI: every file a manifest
  names is on the site).
- `supabase/functions/timmy/` — Ask Timmy's server, the Supabase Edge Function `timmy`:
  `core.js` (the logic, run under Node by the tests), `index.ts` (the Deno wrapper), `site.json` (the site help, built from
  the About page by `tools/timmy/build.mjs`; rebuild it when `about/index.html` changes). Its tests and eval are in
  `tools/timmy/` (`test.mjs`, `test-set.json`, `eval.mjs`; `deploy.mjs` deploys the function), its database suite is `tools/release/timmy.js`, its tables are
  `migration_v55.sql`. Its chat is `widget/ask.js` + `widget/ask.css` (`window.shAsk`), loaded only by the
  dashboard (through `widget/dash.js`) and the hubs on the engine (through `widget/hub-timmy.js`): [ask-timmy](ask-timmy.md).
- `tools/cram-video/` — the Review of Systems cram session (2026-12-02): Timmy narrates one chapter per course, drawn from
  a timeline in one page, with the video's own diagrams in `diagrams/` (its `README.md`). The video is never committed:
  `publish.mjs` puts one file per chapter on the audio site and writes the hub's `core.json` `video`, which
  `widget/video.js` plays from More, Cram Session (`#more/video`; the hub's Home links to it), fetched on first use.
  Its **Study guide** (`#more/video/sheet`, 2026-12-03) is every slide written out: `sheet.mjs` builds the hub's
  `content/cram.json` from the chapters (named by `core.json`'s `video.sheet`; CI runs its `--check`), and
  `widget/cram-sheet.js` (`window.shCramSheet`, fetched on first use) draws it; `sheet.mjs --pdf` prints the same through
  the same renderer as a 15-page PDF, never committed or published.
- `tools/trailer/` — the trailers Timmy hosts from the Timmy Time studio (its `README.md`): one folder a trailer, each with its
  script, music, recorded shots and drawing, `inbde/` (the INBDE Hub, 2027-01, [the task](../tasks/2027-01-01-inbde-trailers.md))
  and `redesign/` (the redesign's launch, 2026-11, [the task](../tasks/done/2026-11-13-launch-trailer.md)), made by the shared tools
  next to them (`--trailer <folder>`): the voice, the sound, the drawn studio, the recorder (a preview, made-up data), the
  frames and the cut. `inbde/story.mjs` counts what the trailer says about the questions from the bank each time. They make
  files to send the class; the videos, their working files (`out/`) and a list of names (`names.local.json`) are never committed.
- `tools/trailer/` — the redesign's launch trailer, narrated by Timmy from the Timmy Time studio
  ([the task](../tasks/done/2026-11-13-launch-trailer.md), its `README.md`): the script, the voice (the show's), a new music
  cue, the drawn studio, the feature shots recorded from a preview, and the cut. It makes a file to send the class;
  the video, its working files (`out/`) and the names its boards show (`names.local.json`) are never committed.
- `tools/pocket/trailer/` — the Crown Harbor gameplay trailer, narrated by Timmy ([the task](../tasks/2027-01-01-inbde-trailers.md),
  its `README.md`): the script, every shot played for real on made-up saves and filmed a frame at a time, and the edit, all of it in beats of the
  game's own music (`edit.py`). It makes a file to send the class; `out/` is never committed.
- `tools/handover/change-admin-secret.sql` — changes the admin secret in every function that holds it; a person runs it in the
  Supabase editor ([accounts-and-keys](accounts-and-keys.md)). `tools/release/admin-ops.js` tests it.
- `tools/backup/` — the weekly copy of the class's database in Sam's own Google Drive ([back-up-the-database](../how-to/back-up-the-database.md)): `drive-backup.gs`,
  the script Sam pastes into Google, and `restore.js`, which puts a copy back. `tools/release/backup.js` tests both on made-up rows.
- `tools/todo/list.mjs` — every open item on the to-do list in one printout (task notes, the inbox, pending migrations,
  the bug log's open rows, leftovers in done tasks; `--ref origin/main` reads `main` without leaving your branch), for
  [package-the-to-dos](../how-to/package-the-to-dos.md) and `/backlog` (`.claude/skills/backlog/`). `board.mjs` turns
  `/backlog`'s packages into the backlog board (`board.html`, a private claude.ai artifact with a Start session button per
  package; the packages file stays out of the repo).
- `tools/reddit-scout/` — `scout.py` reads the Claude subreddits' feeds into one digest for `/reddit-scout`
  (`.claude/skills/reddit-scout/`); `log.md` keeps every run's suggestions, Sam's answers and the posts judged.
- `LESSONS.md` — what archived hubs taught us. Read it before building or restructuring a hub; **before building a new
  hub, if its "Last refreshed" date isn't today, run steps 1-3 of `tools/lessons-refresh.md` first**. Sam runs the whole
  runbook by hand whenever Sam asks for a lessons refresh, usually as `/lessons-audit` (the skill in
  `.claude/skills/lessons-audit/`; there is no scheduled routine): it refreshes `LESSONS.md` from all data, reports and suggestions
  (`tools/lessons-daily.sql`) and opens a PR with small data-backed fixes to the live hubs. **Archiving a hub
  always includes a retrospective** (Sam's standing rule): run `tools/retro.sql` for that hub (time by section,
  clicks and reach, engagement, questions, exam check-ins, search terms, reports), write the findings and the
  resulting changes into `LESSONS.md`, fix what's small, and tell Sam the rest. The dashboard archives a hub **by itself** at 10 pm on the day of
  its last exam (`archiveHour` in `hubs.js`), unless Sam set it by hand on the admin page's Hubs tab (that wins until it's cleared or ends:
  [admin-operations](admin-operations.md)): it leaves the hub tabs and has no card of its own (Sam, 2026-11-14; `cardDays` and `hideCardOn` now only move it
  from archived to hidden, which looks the same): what stays under Past hubs is its exam check-in and, once published, its recap. "Check in" buttons show from 8 am on exam day; the pop-up only goes out
  from 10 pm and still reaches first visits up to 60 days after (`debriefDays`). The hub's page itself stays up until
  someone removes it, so the retrospective and cleanup are still manual; its narration and Timmy Time come off the site then
  ([archived-hubs-drop-their-audio](../rules/archived-hubs-drop-their-audio.md)); moving the entry into `archived` in `hubs.js` then is optional. Read the check-ins as late as you can.
- `supabase/analytics/migration_a*.sql` — the analytics database's schema (study-hubs-2, `cvqlahxphvexsjrrygjm`, since
  2026-12-01: the clicks and feature events), run there alone and tested by `tools/release/analytics.js`, never on the class's
  database ([analytics-database](analytics-database.md)).
- `migration_v*.sql` — Supabase schema history (project `thytmzsgymydbzcqdnix`). **Fetch `main` before you number one, before you
  apply it and before you merge**, and take the next free number if it was used meanwhile: two sessions both wrote a v64 on
  2026-11-17, and the second, applied later, undid part of the first; the next day the same PR's v66 and v67 were taken
  while it waited to merge (they became `migration_v68.sql`, `migration_v69.sql`). A function a migration replaces is copied
  from `main`'s newest copy of it.
  New migrations are run once, by hand, in the Supabase SQL editor, or by a Claude Code session through the
  Supabase connector (every Supabase tool is pre-approved in `.claude/settings.json`); one with a backfill, an index or a
  table rewrite goes in late at night or in small batches ([run-sql-on-the-live-database](../how-to/run-sql-on-the-live-database.md)).
  Commit the `.sql` file and refresh `supabase/schema.sql` either way. A migration written ahead of its release is listed in
  `supabase/pending-migrations.txt` until it's applied (none waiting since the redesign's release, which applied
  `migration_v54.sql` to `v58`: the game layer's server, [game-server](game-server.md)); the database suites apply the
  listed ones on top of `supabase/schema.sql`. When it's applied: append it to `supabase/schema.sql` and take its line
  out of the list, in the same PR. `tools/xp/keys.js <hub>` builds a hub's `question_keys` from its content JSON (`--load` loads them): the After merge
  workflow loads them again after every merged change to a hub's questions ([build-a-hub](../how-to/build-a-hub.md)).
- `tools/after-merge/` and `.github/workflows/after-merge.yml` — what happens by itself after every push to `main`
  ([after-a-merge](../how-to/after-a-merge.md)): `run.js` works out from git what the push needs (a hub's answer keys, Ask
  Timmy's deploy and one real question, a new Timmy Time episode, the data fixes it added to `tools/data-fixes/`, the
  lines it added to `changelog.txt`, the post-release check) and does it with the `after-merge` environment's secrets;
  `test.js` checks the plan on made-up pushes ("Check hubs").
- `deploy_rollout.py` / `.ps1` — the Cowork-era API deploy scripts. A Claude Code
  session doesn't need them: use git.
