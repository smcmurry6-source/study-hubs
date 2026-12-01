# Deploy Notes — the change log

This repo is edited from several different Claude Projects (one per hub, plus a
"hub index" / overarching project for cross-hub UI and shared functionality),
from Claude Code sessions and from other agents (Codex and others).
They don't share context with each other — a session in one Project has no idea
what a session in another Project just changed. **This file is the one place every
session can check for what shipped.** Add an entry whenever you make a non-trivial
change, and read the recent entries before you deploy.

## Start at AGENTS.md: the rules are notes in vault/ (2026-11-03)

Since 2026-11-03 the repo is a vault ([vault/rules/repo-is-the-vault.md](vault/rules/repo-is-the-vault.md)): start at
[`AGENTS.md`](AGENTS.md), then [vault/home.md](vault/home.md). The rules that used to open this file, and the sections of
`CLAUDE.md`, are notes now, one per rule, with the same titles. **Hub Projects and Cowork sessions: fetch and read them
the way you read this file; they are the rules.** Where they went:

| Was | Now |
|---|---|
| The core rule: GitHub is the source of truth | [vault/rules/github-is-the-source-of-truth.md](vault/rules/github-is-the-source-of-truth.md) |
| The About page lists everything | [vault/rules/about-page.md](vault/rules/about-page.md) |
| Shared infrastructure | [vault/reference/shared-infrastructure.md](vault/reference/shared-infrastructure.md) |
| Perio: the single file is the source | [vault/hubs/perio.md](vault/hubs/perio.md) |
| Archiving a hub = retrospective | [vault/rules/archiving-is-a-retrospective.md](vault/rules/archiving-is-a-retrospective.md) |
| Building a hub = diagram review | [vault/rules/diagram-review.md](vault/rules/diagram-review.md) |
| Ship it now; Home page; two-statement and true/false; numbered statements; High Likelihood; the Question Bank panel | their notes in `vault/rules/` (listed in [vault/home.md](vault/home.md)) |
| `CLAUDE.md` → "<section>" (in older entries below) | the note with that title in `vault/rules/`, `vault/how-to/` or `vault/reference/` |

Hub-specific knowledge (sources, build steps, quirks, what's pending) is in `vault/hubs/<hub-id>.md`; Sam's calls are in
[vault/decisions.md](vault/decisions.md); open work is in `vault/tasks/`. This file keeps the change log below.


## Recent major changes (newest first — add a line when you ship something)

- **2026-12-01 (The new-idea notice, Claude Code, #598, `migration_v107.sql` applied)** — Sam: "If someone posts a new idea on the
  idea board, it should send a notice to every user the first time that they come back ... show the idea, and also a button
  to jump to the idea board. Have the pop up match current styles." **The server** (`migration_v107.sql`, applied at 14:34 UTC through the connector
  just before the merge, md5-checked before and after, in `supabase/schema.sql`): `sh_ideas_new(p_visitor)`, a helper anon can't run, lists the newest three ideas of the
  last 14 days on the board (not hidden, not a starter, not shipped or not being built) that someone else posted (linked
  devices are the poster), and `get_widget_bootstrap_v2` carries it as `ideas_new` (v94's body, one key added); no new call,
  nothing written. **The pop-up** is the notice card every page already has (`widget/replies.js`), after the replies and
  notices, **in the middle of the screen over a dimmed page** when it has a new idea (Sam, on the first screenshots: "Id
  rather it be centered on screen"; a modal then: the focus goes in and Tab stays in, a tap on the dimmed page closes it;
  replies and notices alone stay bottom-right): the board's bulb on its sunny disc, "New on the idea board", the idea drawn as the board's pinned note in its
  kind's color (`shIdeas.note()`, new in `widget/ideas.js`, styles in `widget/ideas.css`), "1 of n" when there are more,
  **Got it** / Next and **See the idea board**, which opens the board's New tab on every hub's ideas with that idea lit (a
  gold ring that fades) and focused: the dashboard's `#ideas` (`shIdeas.show()`), or a hub's `#more/ideas` (the board opens
  on it when it mounts; `window.shLoadIdeas` in `widget/hub.js` shares the hub's one fetch). Once per device: `sh_idea_seen`
  on the device; a device's first look only notes what's there, so it's for coming back after an idea is posted (a new
  device, cleared data or a private window gets none, nor do the performance and accessibility runs). Not in the Inbox. On a
  hub the pop-up fetches the board's drawings (`widget/hub-art/board.js`, 5 KB) only when it has an idea to show; `ideas.js`
  is already in `rest.bundle.js`. The dashboard's check-in or survey, which waits for this pop-up, waits for the next visit
  after someone goes to the board from it (`shReplies.toBoard`, `widget/dash.js`). Board fix on the way: its drawings
  arriving no longer redraw a board that already has them (`wantArt`). Counts `ideas:popup` and `ideas:popup-board`
  ([event-taxonomy](vault/reference/event-taxonomy.md)). Tests: `tools/release/xp.js` (ideas_new: newest first, not your
  own or a linked device's, not hidden, not being built, not past 14 days, no ids; the bootstrap's key list), the RLS
  expectations (`sh_ideas_new` in `anonNoRun`), `tools/ci/smoke.js` (`ideaNoticeCheck`: first look, the pop-up, escaping,
  fixed button names, the jump on the dashboard and on a hub, the next visit), the preview's made-up `ideas_new`. Bundles
  rebuilt, `sw.js` `sh-v88` (#594 took v87), the About page's Idea board entry and Ask Timmy's site help.
- **2026-12-01 (a bug hunt: the mock's 200 answers at once, and two small ones, Claude Code, #597)** — Sam: "Go bug hunting and fix
  what you find". Looked at: the live database's logs for a day (no errors from pages), every route of Review of Systems and
  the dashboard in a scripted browser, the clock walked through both mocks, the archiving and the new year, the 200-question
  mock sat end to end, the exam-eve boss's page code against a faked server (it had no browser test), the answer keys on the
  server against the content (1,454, identical) and tomorrow's Midnight Plaque (seeded, its job running).
  **BUG-207, the one that matters:** handing in the 200-question mock sent 200 `record_answer_v2` calls at the same moment.
  The server saves one person's answers one after another and stops a call after 3 s; the earlier hubs' mocks (89 answers at
  most) just fit, and nobody had opened this one yet. `widget/v3.js` now keeps at most six of a session's answers on their
  way (`sessionPump`); the unsent ones go to the answer line, and so onto the device, when the page is hidden, and a finish
  held on a hidden page is kept with them. `tools/ci/quiet.js` `mockBurst()` checks both. **BUG-208:** every lecture opened
  in Review of Systems asked for a `content/figures.js` and `figures.css` it didn't have. #594 gave the hub figures while
  this waited to merge, which ends it there; what stays is for the next hub without any: `figures: false` in its `SH_HUB`
  (`widget/hub.js`), and `node tools/ci/syntax.js` fails a hub whose setting and files disagree (**a new hub without
  figures needs the line**: [build-a-hub](vault/how-to/build-a-hub.md)). **BUG-209:** at the Midnight Plaque's last HP, each right answer put
  off the page's "has it fallen?" ask (`widget/eggs.js`). Nothing students would notice, so no changelog line. Left on the
  inbox: read how the first real 200-question mocks arrived.
- **2026-12-01 (Review of Systems: figures, Claude Code, #594)** — The backlog's package "pictures for an exam 'with images & patient boxes'" (the site evaluation's "No picture anywhere"). Sam's yes to figures for this hub, then "Build" for each candidate in the diagram review ([decisions](vault/decisions.md)). 14 still SVGs (5 Radiology, 4 Dental Anatomy, 5 Head & Neck) with lettered parts and a key, and 34 picture questions, built by `tools/figures/review-of-systems/` into `content/figures.js` and `figures.css` (`build.mjs`, `--check` in "Check hubs", `--preview` and `shoot.mjs` for a contact sheet): drawn films (the teeth from `widget/teeth.js`) and line drawings. `core.json`'s `figByLec` shows each under its part's notes; picture questions (`img`, ids 51 up) show it above the stem and with its key after the answer. `sw.js` (`sh-v87`): `TEXT_ONLY` became `NO_ARCADE` and `NO_FIGURES`, so the hub's figures are kept offline. The hub note says how to add one.
- **2026-12-01 (migration_v106 applied, Claude Code, #596)** — At about 09:00 UTC (3:00 am Central), through the connector in one
  call (`v106_nine_more_collections`, from the file at 426cd6a), once the site served #591's nine set files and `sw.js`
  sh-v86: none of the 72 ids there before; after, **380 catalog rows, twenty year-round collections of 8**, the new rows'
  checksum equal to the file's, `shop_items_collection_check` valid with the twenty keys, `sh_collections` listing 35
  collections (34 that pay). The nine new collections can now turn up in the shop's daily and weekly picks and the mystery
  box. Appended to `supabase/schema.sql` (after `migration_v105.sql`, applied twelve minutes earlier by its own session),
  off `supabase/pending-migrations.txt`, which lists nothing waiting now;
  [the task](vault/tasks/done/2026-11-30-nine-more-collections.md) is done.
- **2026-12-01 (migration_v105 applied, Claude Code)** — At about 08:48 UTC (2:48 am Central), in one call from the file at
  914d4b5 (#593's merge), through Supabase's Management API, which the connector uses, so the file went as committed. Before: the fourteen
  functions it replaces were md5-identical to `supabase/schema.sql`'s newest copies, and none of `rolling_hubs`, `item_state`,
  `xp_daily` or the three new functions existed. After: all seventeen bodies md5-identical to the file, the three tables with
  RLS on, no policies and no anon or authenticated access, `rolling_hubs` holding boards alone, the `visitor_links_rolling`
  trigger in place, and `sh_retention_run()`'s dry run folding 0 answers (boards isn't on the site). Nobody was answering at
  that hour. Appended to `supabase/schema.sql`, off `supabase/pending-migrations.txt`; package 3 of
  [the plan for years](vault/tasks/2026-11-22-sustainable-for-years.md) and its box in
  [the engine task](vault/tasks/2026-11-22-boards-onto-the-engine.md) ticked.
- **2026-12-01 (Timmy's shop: nine more collections, Claude Code, #591)** — Sam: "Add 9 more timmy collections. Have subagent
  do a second pass for polishing and perfecting the art" ([the task](vault/tasks/done/2026-11-30-nine-more-collections.md)).
  **Ancient Egypt, Viking fjord, South Pole, Building site, Movie night, Library, Raceway, Golf course and Tea party**
  (`COLLECTIONS` in `tools/figures/site/sets.mjs`, one pack each in `tools/figures/site/packs/`: `egypt`, `viking`, `southpole`,
  `buildsite`, `movies`, `library`, `raceway`, `golf`, `teaparty`, built into `widget/hub-art/place/<k>.js`): a Legendary
  home, an Epic scene, outfits Common / Uncommon / Rare and yard pieces Uncommon / Rare / Epic each, in the everyday
  rotation, 12,350-14,100 crowns a collection. Each pack was drawn by its own agent and then polished by a second one that
  hadn't drawn it. **The server:** `migration_v106.sql` (written as v105, renumbered when Boards T-13 took that number on
  `main`), 72 rows in `shop_items` with their `collection`, and `shop_items_collection_check` widened to the twenty keys; no
  function changes, so the Collections view (35 collections now, 34 that pay), the shop, the customizer and the mystery box
  take them as they are. Pending until the drawings are live. Tests: `tools/release/xp.js` (160 collection rows in 20
  collections), `tools/ci/smoke.js` (the nine new set files mustn't load for the desert check; Collections lists 35).
  `sw.js` sh-v86; the About page's shop and Collections entries and Ask Timmy's site help.
- **2026-11-30 (Boards T-13: the rolling answer store, Claude Code, #593)** — package 3 of the plan for years
  (`vault/tasks/2026-11-22-sustainable-for-years.md`), so boards' storage grows with people × items, not with time.
  `migration_v105.sql` (applied 2026-12-01: the entry above): `rolling_hubs` (boards), `item_state` (a row a person a
  question), `xp_daily` (a row a person a day), `sh_roll_due`/`sh_roll_fold` (the nightly job's new fold step, after the
  pack: a rolling hub's answers from Central days more than 30 back folded, with one `roll:<hub>:<id>` award row a person,
  then deleted), the `visitor_links_rolling` trigger, and fourteen readers with the folded part (`sh_answer`,
  `sh_medal_check`, `get_hub_mastery`, `sh_xp_rebuild`, `sh_xp_replay`, `first_seen`, `get_personal_stats`,
  `sh_answers_since`, `sh_insights`, `sh_exam_debriefs`, `sh_data_quality`, `timmy_begin`, `sh_pack_answers` refusing a
  rolling hub, `sh_retention_run`). For every other hub each one answers as before. `widget/v3.js` (and
  `widget/hub-rest.bundle.js`): a whole history read's `items` and `item_days` start each question's counts and spaced review,
  kept with the device's copy. Tests: `tools/release/xp.js` section 22, `tools/release/retention.js`. Docs: game-server,
  analytics-retention, the boards hub note, the About page's "What the hubs record" (and Ask Timmy's site help), the lessons
  audit's check-in query (adds `xp_daily`). Nothing changes for students until boards goes live.
- **2026-11-30 (Widget tidy-up and small bugs, Claude Code, #589)** — The package from the to-do list. **Link my devices**
  (`widget/linkask.js`, and Class stats' rank card in `widget/ranks-hub.js`) tells a call that failed (anon's 3 s, a busy spell,
  no signal) from a code the server said no to: the first says "The server was slow just now, so nothing changed. Try the
  same code again in a minute." and counts as `link:busy` / `link-ask:busy` (the whole redeem rolls back, so the code still
  works); only the second says "That code didn't work". **The old pages' parts out of the rest of the widget:**
  `widget/tour.js` 483 to 278 lines (the old single-file hub's steps and their helpers, the launcher, the mode and Compendium
  tab restore, and the question on arrival with its note at the Tour button, which only the old pages asked: Sam cut it on
  2026-11-05, so `sh_tour` / `sh_tour_hub` are no longer written; both pages' own steps and the hub's tab restore stay),
  `widget/linkask.js`'s wait for the drill dialog, `widget/clicks.js`'s `#shstat-settingspanel` root and its `state:music`
  snapshot, `widget/eggs.js`'s dock in an old hub's `header.hub-header` (the boss's band under `#hxBar` / `#hxStrip` is all
  that's left). Both tours, laptop and phone, step by step on `main` and the branch: the same titles, counts, spotlights,
  pages and end state. **Small bugs from the evaluation (#578):** `#notes/constructor` (or `toString`, `__proto__`) drew a
  "Lundefined" lecture: `widget/hub.js`'s lookups by id have no prototype now, so it opens your last lecture, like any
  unknown id; the hub search's snippet escaped first and marked after, so "gt" or "39" showed `&gt;` and `&#39;`: it marks
  the words in the text and escapes each piece (`widget/v3.js`); five dialogs that said `aria-modal` let Tab walk out
  (Link my devices and "Is this your other device?", the inbox, the name window, Timmy's checkup, the mastery medals):
  each keeps Tab and Shift+Tab on its own controls, takes focus when it opens and gives it back when it closes, and
  Timmy's checkup is named by its heading. Bundles rebuilt, `sw.js` `sh-v85` (#590 took v84), the About page's Link my devices entry and
  Ask Timmy's site help. Left, in [the inbox](vault/tasks/inbox.md): two more dialogs with the same bug (the dashboard's
  name window and Settings, Ask Timmy on a phone), focus after a tour and `#more/arcade` on a hub without one; in [the
  evaluation](vault/tasks/2026-11-27-site-evaluation.md), its other two small bugs.
- **2026-11-30 (the engine: case sets, the boards brief T-10, Claude Code, #590)** — INBDE-style case sets on the hub
  engine, **off by default**: only a hub whose `core.json` has `cases` shows them, and no hub on `main` does yet (the
  boards hub will be the first; [the task](vault/tasks/2026-11-22-boards-onto-the-engine.md)). A case is one patient box
  (`box` rows, optional `stim` figures or a drawn `pcase`) and two to six questions that carry `case`
  ([build-a-hub](vault/how-to/build-a-hub.md); `checkCases()` in `tools/hub-next/build.mjs` refuses a broken one).
  **On any card** a case's question shows the case's box and "Same patient · n of m" (`pboxHTML` in `widget/hub-bank.js`).
  **The Cases set** (`#questions/cases`, `widget/case-sets.js` + `.css`, fetched when it first opens, precached by `sw.js`,
  `VERSION` sh-v84): a list of cases, then one at a time, in order. The card is held (`hold`: a pick, no answer, no
  feedback), the pick and the card's shown wording, statement order and choice order are kept in `STATE.cases`, and Finish
  replays every pick through the one answer path (`ctx` `case`, one answered event each, nothing heard or shown before),
  then shows the score, XP and each question with its explanation. A done case's review records nothing; Do it again starts
  it fresh. On a phone the box folds to one line from question 2, and the filter panel is off while a case is open (#81's
  question 1 at 1,300 px is now at about 620). Question health leaves held cards alone and gives a case's answer the held
  card's reading time (`widget/qhealth.js`); Ask Timmy gets the case's box with the question (`withCaseBox` in
  `supabase/functions/timmy/core.js`); the section is `compendium/bank/cases` (`sh_surface`: `bank`) and the events
  `bank:case-*` ([event-taxonomy](vault/reference/event-taxonomy.md)). `tools/ci/smoke.js` walks a case (a made-up one on
  the first hub until one has its own); the About page has a Cases entry. No migration: `record_answer_v2` took `case`
  already. T-14 (the mock's case blocks) can start.
- **2026-11-30 (the question card: source chips, fixed and pinned choices, NOT/LEAST, the cue; boards T-11, Claude Code, #587)** —
  The boards engine plan's T-11 (`docs/boards/tasks/T-11.md` on `claude/boards-hub`), into `main`, off by default: a hub
  whose questions don't use the fields draws exactly as before (Review of Systems uses none). **Source chips:** a question's
  `refs` (fact ids or `https://` links) show under its explanation as chips, the source's short name and year, each a link
  that opens a new tab (the card, the mock's review, Learn and Flashcards); an element of the notes with `data-ref` gets the
  same chip, inside a `data-sh-noread` part so Listen, the highlighter and the folds read the notes as before.
  `content/facts.json` (optional, the shape `tools/build-boards.js` writes, or a plain `{ id: { name, url, date } }`) is
  fetched only when something cites a fact (`needFacts()`, `refsHTML()`, `notesRefs()` in `widget/hub.js`); a tap counts as
  `src=card` or `src=notes`, never by source. **The card's order** (`arranged()` in `widget/hub-bank.js`): `fixed: true`
  keeps the authored order, `pin: [i]` keeps those choices last; one-choice and select-all cards, the mock, Flashcards and the
  arcade's dealer (`widget/games.js`). The recorded pick is still the authored index, so the answer keys don't change
  (`tools/xp/keys.js`, tested). **NOT and LEAST** (`fmt: "not"`, `"least"`) work like EXCEPT: the bank's type filter
  files them under its EXCEPT chip ("EXCEPT / NOT / LEAST" on a hub with a LEAST question) and a stem with the word only in
  lower case gets its last one capitalized. **The cue** ("Remember it") moved from under the explanation to right under the
  verdict, after a miss only, and shows in the mock's review too. **Ask Timmy** says when the choices are in a fixed order or
  one stays last (`questionText()`, tested in `tools/timmy/test.mjs`). **New check:** `node tools/ci/card.js` (in "Check
  hubs", the desktop smoke job): a made-up hub served from memory, chips, 20 renders of the order, NOT/LEAST, the cue after a
  miss only, and Review of Systems with no `facts.json` fetched. Bundles rebuilt.
- **2026-11-30 (Boards T-08 on `main`: the reading levels' names, High yield off, Practice this section, #586, Claude Code)** —
  The boards plan's first engine brief (`docs/boards/tasks/T-08.md` on `claude/boards-hub`), into `main` and off by default
  (the plan's question 1), with T-07's shared-tool changes merged by hand (the inbox line). **Three opt-in settings, each a
  no-op without it:** `SH_HUB.notes.levels` names the reading levels and orders them, a new reader opening on the first
  (boards: Core, then Deep dive); `core.json`'s `"hy": false` turns High yield off (`tools/hub-next/build.mjs` writes no `hy`
  or `hyAudio` and refuses `likelyTopics`; the page offers no High yield button, High likelihood toggle or "Most likely
  questions"); and a notes `<section>` or h2 to h4 whose id is a question's `sec` ends with **Practice this section (n)**,
  which opens the bank on that section's questions through the panel's own filters (`STATE.ui.qsec`, a removable tag;
  `notes:practice-section`). **From T-07:** `buildFrom()` in `tools/hub-next/build.mjs` (and a hub with no taught lecture
  may have no questions), `firstHub` and the SH_EXPORT and Ask Timmy guards in `tools/ci/smoke.js`, a published hub in
  `tools/timmy/test.mjs`; `LIKELY_SKIP` and `lintBoards` stay on the boards branch (`"hy": false` replaces `LIKELY_SKIP` on
  `main`). `tools/ci/smoke.js` walks a fixture made from Review of Systems with all three on and checks the button on any
  hub that has one. Review of Systems draws the same as before (10 screens compared with `main`, the class's data stubbed,
  time and randomness pinned). Bundles rebuilt; the About page's Notes entry; Ask Timmy's site help rebuilt. Left: the
  boards side, at the branch's next merge of `main` ([the task](vault/tasks/2026-11-22-boards-onto-the-engine.md)).
- **2026-11-30 (Review of Systems: Oral Micro and Radiology deepened, Claude Code, #592)** — from `/backlog`, the site
  evaluation's "Depth follows what sources there were" ([the note](vault/tasks/2026-11-27-site-evaluation.md)). **85 new
  questions**: Oral Microbiology 40 → 85 (`om-caries-16..30`, `om-perendo-14..28`, `om-viral-13..27`) and Radiology 44 → 84
  (`rd-physics-14..23`, `rd-biosafety-12..21`, `rd-geometry-10..19`, `rd-anatomy-12..21`), mostly patient boxes with a
  why for every choice, about 40% High yield (`core.json`'s `likelyTopics`; two topics renamed for the new facts). **Four
  flawed items fixed in place** (ids and keys kept, no recount): `rd-geometry-02`, `rd-anatomy-08`, `rd-biosafety-08`,
  `om-caries-08`, and `rd-geometry-07`'s ring choice and `rd-biosafety-10`'s explanation. **Notes, cram lines and
  questions per current references:** the ADA's 2024 advice against routine thyroid collars and aprons (beside the older
  teaching), fluoride inhibits lactobacilli's enolase, EBV's ALL link out, the panoramic spine-over-rami error is too far
  forward, the coronoid moves down and forward on opening, the aiming ring and the PID; and what the new items need
  (herpetic gingivostomatitis, hairy leukoplakia, 16S sequencing, the bisecting angle's uses, the PSP leftover image, the
  tube shift, hemin). Key read: two agents, 91 items, no wrong key; one why fixed (`om-perendo-19`). Smoke, the fast
  checks and Ask Timmy's tests passed; no narration (the hub has none).
- **2026-11-30 (Review of Systems: the weak items the reads found, Claude Code, #584)** — the backlog's package from the
  site evaluation (#578) and the full read's "could be better, not wrong" (#560). 17 questions changed, no id added,
  renamed or retired. **Rewritten:** `em-prevent-09` (the hazardous attitudes, from a list with the professor's name to a
  dentist's words to name), `em-loc-05` (from how the lecture grades an HbA1c of 11.2% to what to do about it), the
  throwaway `rn-disease-09` (now bladder-outlet obstruction and both kidneys; `rn-disease-16` already asks the commonest
  stone) and `em-airway-15` (now the oxygen reserve and the 88-90% cliff, both false), `em-cardiac-17` (the highest INR by
  current guidance, over 2.5, 3.0, 3.5 and 4.5), `hn-itf-13` and `ns-sens-14` (harder distractors), and the near-duplicates
  `hn-skull-09` (now the accessory nerve; `ns-anat-13` keeps the uvula) and `da-tmj-16` (now toothbrush abrasion;
  `da-anomalies-11` keeps bulimia erosion). **Explanations:** `da-numbering-08`, `-15` and `da-anomalies-12` no longer cite
  a class guide; and where the hub follows a current guideline against a lecture they now give both (`em-prevent-01`,
  `cr-bp-11`: the wait after an MI; `em-cardiac-17`, `cr-blood-01`: the INR limit; `em-airway-01`, `-02`: choking): the
  [hub note](vault/hubs/review-of-systems.md). Every changed key was read against its explanation and reasons, and the nine
  rewritten items were answered cold by a second reader (no key changed from it; two wordings did). Notes unchanged.
- **2026-11-30 (Boards T-09 on `main`: an exam with no date yet, Claude Code, #585)** — From the boards engine plan
  (`docs/boards/tasks/T-09.md` on `claude/boards-hub`), shared code, off by default: no hub on the site changes. An exam in
  `core.json`'s `exams` without `date`, with the hub's `examNote` ("INBDE ~Aug 2028"), shows the note and "Dates aren't
  announced yet" on Home's card in place of the countdown, with no date line, timer, check-in or exam-eve cap (`widget/v3.js`'s
  spaced review and `widget/study-modes.js` already skipped an undated exam), and the notes' exam line reads the note.
  Home leaves the Course timeline out when `core.json` has no `courseDates`, and its progress takes the row
  (`.home .lecs.is-wide`). The dashboard: a hub in `hubs.js` with `"exams": []` and `examNote` has the note on its tab and on
  its card, where "No exam ahead in this hub" was (`widget/dash.js`, `.dx-count-note`); a hub whose exams are all undated no
  longer reads "Exams finished". `widget/archive.js` already never archived it: `tools/ci/archive.js` now tests both shapes
  through 2029. The smoke test has a check of its own ("an exam with no date yet"): the first hub with its exam's date taken
  out, on desktop and phone, then the dashboard. Review of Systems looks the same. Bundles rebuilt.
- **2026-11-29 (migration_v104 applied, Claude Code)** — At about 11:53 UTC (5:53 am Central), through the connector in one call,
  from the file at dc97e59, once the site served #581's five set files and `sw.js` sh-v83, so no daily pick shows a piece before
  its drawing. None of the 40 ids were there before; after, 308 catalog rows, eleven collections of 8 (12,670-14,020 crowns for
  the five new ones), `shop_items_collection_check` valid with the eleven keys, and `sh_collections` lists 26 collections, 25
  that pay, for a made-up visitor id. Appended to `supabase/schema.sql`, off `supabase/pending-migrations.txt`; [the
  task](vault/tasks/done/2026-11-29-five-more-collections.md) done.
- **2026-11-29 (Timmy's shop: five more collections, Claude Code, #581)** — Sam: "Lets make 5 more collections for timmy"
  ([the task](vault/tasks/done/2026-11-29-five-more-collections.md)). **Railroad, Safari, Rainforest, Toyland and Ballpark**
  (`COLLECTIONS` in `tools/figures/site/sets.mjs`, one pack each in `tools/figures/site/packs/`, built into
  `widget/hub-art/place/<k>.js`, fetched only where a place shows one), eight pieces each like the first six, in the everyday
  rotation, 12,670-14,020 crowns a collection. **The server:** `migration_v104.sql`, 40 rows in `shop_items` with their
  `collection`, and `shop_items_collection_check` widened to the eleven keys; no function changes, so the Collections view
  (26 collections now, 25 that pay), the shop, the customizer and the mystery box take them as they are. Applied after the
  merge, once the drawings were live (the entry above). Tests: `tools/release/xp.js` (88 collection rows in 11 collections), `tools/ci/smoke.js` (the five new
  set files mustn't load for the desert check). `sw.js` sh-v83; the About page's shop and Collections entries and Ask Timmy's
  site help. **The art:** each pack drawn by its own agent, then a second agent's polish pass over all five (Sam: "have a
  second agent go over all the art to polish and refine"): the stilt house's roof lost its stray line (Sam: "The rainforest hut
  roof looks wonky"; the top outline ran across both front faces and a vine carried the hip line down the wall), the depot's
  front gable is one slope, the rocking horse has a proper head, the popcorn reads as kernels, the macaws' tails taper, the
  waterfalls' lips run into the water, the stilt house takes a snow cap, and the outfits' sharp ink corners are rounded.
- **2026-11-28 (Lessons refresh, Claude Code)** — Read 5 to 6:30 pm Central (the Saturday after Thanksgiving), five days before
  Review of Systems' Mock 1. **The 52 keys fixed on 11-24 held** (first tries since 11-26 52% of 111, Head & Neck's other items 55%);
  `hn-neck-10`'s notes fix has too few first tries to read. Every hard item and question-health flag was read against the notes: all
  keys hold. **Review of Systems: one fix, from report #87.** `et-ada-16` ("Each of the following is unethical under the veracity
  section of the ADA Code EXCEPT:") read as asking for the unethical choice, and its key gave itself away ("in ads that are not false
  or misleading"): the stem now ends "EXCEPT one. Which one is allowed?", the key is plain truthful advertising, and the explanation
  and the key's why say why the other three are unethical. No choice changed meaning, so the class's picks stay right; no notes
  changed (nothing to narrate). `LESSONS.md`: Live signals rewritten (the bank overtook the notes; the systems courses still barely
  practiced; nobody has opened the mock; the economy); two standing points (the bank leads from about five days out; an EXCEPT over a
  negative reads backwards). Inbox: report #87's reply after the merge, and Sam's call on a notice before Mock 1.
- **2026-11-27 (the week-after reads, and a table cell as a quote, #576, Claude Code)** — Three to-dos. (1) What
  `migration_v85`'s part saved: 23 turns from about 15 people took it before the hubs it served came down (19 `part`, 2
  `part+full`, 2 `full`), about 1 in 10 asked again against the eval's 16 in 50, so it stays as it is
  ([ask-timmy](vault/reference/ask-timmy.md)); Review of Systems' course path had too few people to judge, so its read waits
  for the next hub (inbox). (2) BUG-193 retested: since v87 the "Is this your other device?" card was shown about once in a
  week (22 times to 8 people the two weeks before); nobody reached the new Yes screen yet (inbox). (3) Ask Timmy's quote check
  accepts the whole of one review-table cell ("≥10 cigarettes/day") in the unit cited, so such a cite stays a link
  (`quoteIn` in `supabase/functions/timmy/core.js`, tests in `tools/timmy/test.mjs`); the After merge workflow deploys it.
- **2026-11-26 (Lessons refresh, Claude Code)** — Read 6 to 8 pm Central (Thanksgiving), a week before Review of Systems'
  Mock 1. **The last audit's 52 fixed keys worked**: their first tries went 17% → 64% (154), level with the rest of the bank,
  and the "keyed wrong" reports stopped. Every hard item and question-health flag was read against the notes: all keys hold.
  **Review of Systems: one fix.** `hn-neck-10` (the great auricular nerve after a facelift) was 1 of 12 on first tries, half
  picking the auriculotemporal, because the notes gave the auricle to the auriculotemporal and only the angle of the jaw to the
  great auricular; the Head & Neck notes (As taught, Plain English, the cram line; High yield rebuilt) now say the great
  auricular covers the lower ear and earlobe and the auriculotemporal the upper front of the ear, and `hn-neck-10`'s explanation
  and why and `hn-neck-09`'s explanation name the favorite wrong answer. No choice moved, so the class's picks stay right; the
  hub has no recordings, so nothing to narrate again. `LESSONS.md`: Live signals rewritten (use, the course spread, check-ins,
  the economy); two standing points (the key fix's outcome; a clue in the stem must be in the key's notes). A line for the audit
  after Mock 1 is on [the inbox](vault/tasks/inbox.md).
- **2026-11-26 (the study-music loops deleted, #572, Claude Code)** — Sam: "Delete study music loops". The five loops in
  `widget/audio/` (cafe, lo-fi, piano, rain and waves, 9.7 MB) are gone from the site: only the old Settings panel's
  background music played them, and that came out of `widget/v3.js` in #568, so nothing students see changes (no changelog
  line). The public-repo check (`tools/release/secrets.js`) no longer allows media in `widget/audio/`; the nuke egg's
  `widget/sfx/` and `widget/vid/` (2.7 MB) stay ([no-narration-in-the-repo](vault/rules/no-narration-in-the-repo.md), fixed
  to say so). Git keeps them: `git checkout f5daf2d0 -- widget/audio`, and put `audio` back in `MEDIA_OK`. Left on the
  inbox: `widget/clicks.js`'s daily settings snapshot still records the music setting.
- **2026-11-25 (migration_v101 and v103 applied, Claude Code)** — At 2:10 and 2:13 am Central, through the connector in one
  call each, with the class asleep. **v101** (#545: the year-spanning readers read the totals; `insight_cards_kept`,
  `sh_insights`, `get_hub_recap`, `sh_retention_run`): nothing changes until the first collapse (about 2027-09-13); the three
  bodies md5-checked before and after, the new table admin-only; `sh_insights` 4.95 s cold, 1.0 s warm (the admin cache job
  gives it 10 s). **v103** (#563: the boards keep a tie in one order; Link my devices rebuilds XP once): all nine bodies
  md5-checked before and the eight replaced after, `get_rank_board_v2` PL/pgSQL, the five boards answered as anon. Timed
  live the same night ([game-server](vault/reference/game-server.md)): v103 halves the work (one XP rebuild instead of two),
  but the heaviest visitor's one rebuild still ran past 5 s after it (rolled back), so Link my devices can still time out
  for the very heaviest; the time is in the rebuild's other statements, not the replay (0.35-0.57 s), and the next cut is a
  new inbox line. The students' changelog line says only the boards' tie order until that's fixed. `supabase/schema.sql` has both
  files, `supabase/pending-migrations.txt` lists none, and `redeem_link_code`'s numbers at the apply are in the week-after
  inbox line.
- **2026-11-25 (Timmy's place: a quicker Customize, #567, Claude Code)** — Sam: "I also want a better way to do the customization
  for Timmys place. Its clunky and inefficient". Customize is one panel now: four tabs (Timmy, Home, Scene, Yard, with the
  yard's five spots as a row under its tab) over one list of what you own of that kind, grouped New since you last looked,
  Classics, each collection and season, Rank rewards (locked ones say what unlocks them). It opens on the newest piece you
  haven't seen, else where you were last (`sh_place_cz`), the Yard tab on the first empty spot; tapping the house, the
  yard or Timmy on the stage opens that tab; Surprise me, Shop and Done stay at the panel's foot on a phone too. Every tap
  marks the card at once and the stage follows after the frame (an outfit swaps only Timmy); each kind's list is kept;
  Customize no longer waits for every set's file. At 4x slowdown a piece answers in 88-168 ms (was 240-600), a tab in
  96-152 (was 176-304); numbers and the new rules in [motion-cost](vault/reference/motion-cost.md). Saving is unchanged
  (`equip_item` on each pick, no migration), every button keeps a fixed `data-tp`. The About page's Customize paragraph is
  rewritten; `sw.js` is `sh-v82`. Left for later: [the inbox](vault/tasks/inbox.md).
- **2026-11-25 (the old pages' parts out of `widget/v3.js`, #568, Claude Code)** — The package "Take the old pages' parts
  out of `widget/v3.js`" (the inbox line; Sam, 2026-11-24: "The cleanup sounds good"). v3.js no longer builds what only the
  old single-file hub pages (down since 2026-11-19) drew or what a hub on the engine always hid: the desktop launcher and
  its menu, the phone bar and its More sheet, the name badge, the inbox ribbon and its tour button, the old Settings panel
  (with its background music and the study-music player, `window.shMusic`), and its old-page paths: the fixed top bar
  (`#sh-topbar`, `reserveTopClearance`), the top-bar fitter for `header.hub-header` (`--sh-head-h`, always 0 on the
  engine: `widget/v3.css`'s two rules that used it now read the same without it), the class picks' paint (`.sh-cp`; the
  engine draws its own), the lecture pager, and the dark streak pill and update banner for a page without `shToast`.
  `widget/drill.js` keeps only the picking (`shDrill.set/more/mark/streak`: the Daily Drill is a set of the Question Bank,
  `#questions/drill`), not its dialog; `widget/fx.js` loses its marks on the old choices (`.qcard-choice`) and the
  countdown pill. `widget/hub.js` opens Search, Class stats and Suggest with `window.shWidgetPanel()` instead of clicking
  the hidden launcher's pills (so `widget/clicks.js` no longer counts those clicks as `widget:#shstat-*-pill` too), and
  `widget/ranks-hub.js` reads the rank on `sh:stats-open`; `widget/hub.css` loses the rules that hid the parts that are
  gone. v3.js 4,076 to 3,406 lines, drill.js 437 to 146, fx.js 335 to 229; `widget/hub-rest.bundle.js` 448 to 396 KB
  (125 to 110 KB gzipped). Fixed on the way (BUG-202): a mock's results card's "See what I missed" looked for the old
  pages' list and did nothing; it now turns on the mock's "Show only the misses". Computed styles of every element on the
  dashboard and Review of Systems' Home, Notes, Questions, an answered question, the drill, More, Settings, Stats, Search,
  Suggest, Report and the boards, laptop and phone, light, dark and the device's dark (78 states; `main` twice, with a
  fixed random seed and every animation held at its start): the dashboard is identical, and nothing drawn on the hub
  differs except what the two runs of `main` differ by (Timmy's bubble, a meter's bump, the drill's two sets), the
  inherited `--sh-head-h` (0px) that is gone, and the rank pictures' gradient ids, one lower since the name badge no
  longer draws one first. The first comparison caught one slip of this work, fixed before the PR: the Report and Pin
  buttons had moved out of the question card's tools (`.qcard-top`), which the engine draws too. Bundles rebuilt,
  `sw.js` sh-v81; the smoke test's largest-text Settings check reads the hub's own Settings page (`#more/settings`).
  Left, in [the inbox](vault/tasks/inbox.md): the same cleanup in `widget/tour.js`, `widget/linkask.js`,
  `widget/clicks.js` and `widget/eggs.js`, and Sam's call on the study-music loops (`widget/audio/`), which nothing plays now.
- **2026-11-25 (The medals' last SMIL, the scrollbar's room, the progress ring on a new device, Claude Code, #564)** —
  Three inbox lines, measured at 4x CPU as [motion-cost](vault/reference/motion-cost.md) does. **The Diamond and Dark
  Matter medals:** their sparkles, Dark Matter's twinkling stars and its glow were SMIL in `art()` (`widget/ranks.js`), which
  made the browser draw the page on every frame wherever an animated medal was; they are CSS `transform` and `opacity` now,
  same values and timing, keyframes inside the drawing, and the Dark Matter nebula holds still. Frozen frame by frame they
  match main, except that each sparkle starts mid-cycle and the nebula is the still medal's. A hub's Stats 94-95% busy →
  5-13%; Timmy's place 90-97% → 69-85%, what a Gold account's place measures (the rest is the place's own pieces in the
  cloud's software drawing). No looping SMIL is left in `widget/`. **The scrollbar:** keeping a hidden scrollbar's room
  (`scrollbar-gutter: stable`, the shop's `tsh-gut`) turned out to cost more than it saves: changing the root's gutter
  restyles the whole page behind, 30-230 ms each way on a slowed laptop, while laying the page out again 15 px wider takes
  1-40 ms. So Timmy's place and the figure zoom (the line's "Focus mode": `hx-fz-open`) stay as they were, and the shop's
  `tsh-gut` came out (about 260 ms less style work on opening and closing it). **The progress ring:** on a device that holds
  nothing of the open tab's hub (a new or linked device, cleared storage, the preview), the dashboard's one bootstrap asks
  for that hub, and the ring and its button are drawn from the account's answers (`ringAsk()`, `serverFill()` in
  `widget/dash.js`): the same numbers the hub keeps once it is opened there; another tab's hub uses the mastery that comes
  with it. The check-in pop-up, the streak and the week still read only this device.
- **2026-11-25 (the boards' tie order and Link my devices' timing, Claude Code)** — two lines of the to-do list, one
  migration (`migration_v103.sql`, applied after the merge at 1-5 am Central). **The boards**: people tied on a place on
  the Ranks, streaks, right-in-a-row, arcade and fairy boards came back in whatever order the database read them, so they
  could swap between loads (and at a board's limit, who showed could change); now a tie is by the name shown, case aside,
  then the id, as the Crowns board already was (`get_rank_board_v2` is PL/pgSQL now). **Link my devices** ran out of
  anon's 3 s for people with many answers: the Postgres logs held 24 timed-out links from 2026-11-18 (19 of them that
  overloaded day), and the 7 that finished took 2.0 s on average, up to 2.7 s. It rebuilt XP twice (the answers' update
  trigger, then its own rebuild); now once (`sh.linking`, which `sh_xp_on_update` skips on), and the rebuild's replay looks
  a boost up inline instead of a PL/pgSQL call per answer: 770 → 350 ms on a throwaway copy with a 10,000-answer visitor,
  every total, award and day the same. `tools/release/xp.js` section 21; section 16 compares the boards in the order they
  come back. Left on the to-do list: the page's "That code didn't work" after a timeout, and reading the link times a week
  after the apply ([game-server](vault/reference/game-server.md)).
- **2026-11-24 (Listen in the device's voice: BUG-199, #561, Claude Code)** — A hub without recordings (every hub since 11-22) read a whole part as one `SpeechSynthesisUtterance` (Review of Systems' As taught: about 27,000 characters) at a fixed rate, with no speed control (report #68: "won't play or give options to speed up or slow down"). Now `widget/v3.js` speaks a heading, sentence or list item at a time, one after another (never over 200 characters: Chrome's network voices stop or fail on a long one), with the recording player's 1x to 2x select beside the voice picker (`utterance.rate`, the same saved speed); Pause and Resume cancel and speak again from the word reached; a tapped word starts there; an error retries on a local voice, then moves on, and stops with a toast after three or a voice that never starts. New events `tts:voice-error=<code>`, and `tts:secs` / `tts:end` for the device voice ([event-taxonomy](vault/reference/event-taxonomy.md)). The Listen button now says "Pause" while it reads (`widget/hub.css` looked for a class nobody set). About page and Ask Timmy's site help updated. Tested on a stubbed `speechSynthesis`; real iPhone, Windows and Android Chrome still to retest ([bug log](vault/release/bug-log.md)). Report #68 was resolved with its reply on 2026-11-25 (03:36 UTC), after #561's After merge run passed (Sam: "Send the replies when fixed").
- **2026-11-24 (Review of Systems: every question vetted, Claude Code)** — Sam: "Vet all questions, the answer key, and
  explanations in review of systems for accuracy, clarity, effectiveness, completeness. Make any necessary changes." All
  1,369 questions were read in 19 slices (a course or part of one each): answered cold, then the key, the explanation and
  every choice's why checked against the hub's notes, standard references and Sam's 2026-11-23/24 calls; each proposed
  change was then read again before it went in. **No key was wrong** (the 52 of #552 hold). 71 questions changed: false
  facts in a why or an explanation (HLA-A5, which doesn't exist; Merkel cell polyomavirus as IARC "Group 1", it is 2A;
  marasmus as "over 60% weight loss", it is weight below 60% of normal; kallikrein activating factor XI; NMS "1-3 days
  after starting"; the subclavian vessels skipping the superior thoracic aperture; mcg and q.a.d. on the do-not-use list),
  one second right answer (`rd-physics-13`: a longer source distance also cuts photons), stems that argued against their
  key or gave it away (`ns-anat-08` a stroke keyed as a nerve lesion, `hn-neck-02`, `cr-bp-04`, `he-heme-02`,
  `rn-dental-06`), statements false only by wording or answered by their neighbor (`ns-sens-15`, `om-caries-15`,
  `om-viral-05`, `rd-anatomy-10`, `f2-pkpd-22`), impossible distractors, and a dozen explanations that never said why
  the key is right. **Choking follows the AHA's 2025 guideline everywhere** (5 back blows, then 5 abdominal thrusts; the
  hub's EM-1 notes already said so, EM-2 and two questions said thrusts alone). `et-pro-15`'s choices changed so its
  fourth statement is judged (key 3 → 2; the server starts a changed question's per-choice picks again by itself), and
  `da-tmj-12` lost a wrong `which` label. The same errors came out of the notes (27 lines in `notes.json`, `study.json`
  and one topic title in `core.json`; High yield rebuilt), with one "the lecture called ... low yield" sentence
  ([dont-ask-what-professors-skip](vault/rules/dont-ask-what-professors-skip.md)). No id changed, none retired. Calls
  left for Sam: [the inbox](vault/tasks/inbox.md). Reports #80-#84 (five Head & Neck keys #552 had already fixed, sent
  from pages still showing the old copy) were resolved with their replies.
- **2026-11-24 (After #552: the fixed keys' picks put back, BUG-200, Claude Code)** — After merge loaded Review of Systems' new keys, which set the 31 answered fixed questions' picks aside (`question_choices_past`: the choices' version includes the key), and then #552's recount found no picks and set them to 0% right. Within 3 minutes the picks went back under each question's current choice version and the recount ran again, by hand through the connector: 52 right of 105 tries. Recorded as `tools/data-fixes/2026-11-24-review-of-systems-picks.sql` (After merge runs it again on this merge: a no-op move and the same recount), tested on a throwaway copy in After merge's order; the gotcha is in [after-a-merge](vault/how-to/after-a-merge.md). Reports #69-#79 resolved with their replies (Sam: "Send the replies when fixed"); #68 waits for BUG-199. The class notice went out on Sam's word ("You can send the notice"): `site_notices` #8, "Fixed: 52 answer keys in Review of Systems", 20:13 UTC.
- **2026-11-24 (the "Good question?" thumbs' words hidden again, Claude Code)** — #548 cut `.sh-cp-sr` from
  `widget/v3.css` with the old class picks, but `widget/qhealth.js` labels the "Good question?" thumbs with it, so on
  every answered question the words "Yes, a good question" and "No, something is off" showed in full beside the thumbs,
  overlapping at phone width (BUG-201). #548's check compared every page's styles without answering a question, which is
  when the thumbs appear. The rule is back, by the thumbs' block; `widget/hub-rest.bundle.js` rebuilt, `sw.js` sh-v80.
  Found while drawing a sample Patient Box case for Sam, which also found that a hub without `content/figures.js` never
  draws a case question ([the task](vault/tasks/2026-11-20-patient-box-v2-next-steps.md) has the box).
- **2026-11-24 (Peri-implantitis by the 2017 consensus; a saved font no longer applies, Claude Code)** — Two of Sam's calls. (1) "Go with outside sources for 553": with no earlier records, the Patient Box kit's `derive()` calls an implant peri-implantitis only with all three of the 2017 consensus's findings together (bleeding or suppuration, probing 6 mm or more, bone 3 mm or more below the platform), not the lecture's either-one, and `validate()` (`implantCheck()`) refuses a record without records that has bleeding and only one of the other two, since the two readings would differ. Every example and the tests' records read the same as before; `tools/ci/cases.js` gains the two refusals. No live hub has cases. (2) "For font, stop applying": `applyFontPref()` in `widget/v3.js` clears a font saved in the old Settings (`sh_pref_font`, cut 2026-11-05) and leaves `--font-body` to the page, as #548 did the accent metal; the font is out of the daily settings snapshot (`widget/clicks.js`); bundles rebuilt, `sw.js` sh-v79.
- **2026-11-24 (Patient Box v2.4: a front space's labial flange, Claude Code)** — #554's two open calls, at Sam's word ("No to
  canine cingulum rest, use outside sources to answer #2"): a mandibular canine keeps taking no cingulum rest, and a partial
  denture's front bounded space (incisors and canines with teeth on both sides) gets its `flange`, from Faigenblum 2023 (Prim
  Dent J) and Dental Update: `none`, the teeth gum-fitted on a ridge that has barely resorbed (up to 1.5 mm) and drawn standing in
  the gum as a bridge's pontics are, with their own margins and papillae; `partial`, a collar 1 mm past the ridge's crest (up to
  3 mm); `full`, a labial flange into the sulcus with its root eminences carved. It is chosen from `ridge` by default and refused
  past those (the millimeters are the kit's reading); a front base also fills the cervical embrasure beside each abutment. On
  every view, the ridge over a gap is now measured from the neighbors' mid-facial margins (it was from their CEJs, so gaps sat
  about 2 mm too deep: the root tips, complete overdenture and both partial examples moved a little). Example
  `v24-front-flanges`, question `v24-ex-28`, 9 `validate()` records in `tools/ci/cases.js`; the how-to has `flange`. `sw.js`
  `sh-v78`.
- **2026-11-24 (Lessons refresh: 52 answer keys in Review of Systems, Claude Code)** — Ten "keyed wrong" reports in a day led to a read of all 1,369 keys against their explanations and why lines (seven agents, a course or two each): 51 of Head & Neck's 68 single-answer items and `f1-biomol-03` pointed one choice past the right answer, wrong since the build (#480), every one by exactly one place; fixed in `hubs/review-of-systems/content/questions.json`. `tools/data-fixes/2026-11-24-review-of-systems-keys.sql` recounts their `question_stats` from `question_choices` after the merge (tested twice on a throwaway copy); After merge loads the new keys. Also: when troponin reaches the blood (`f2-genpath-20`, its notes and cram line), the panoramic chin-down error (`rd-anatomy-07` and its notes), and small slips in seven why lines and explanations. Listen with the device voice: BUG-199. `LESSONS.md` refreshed (Live signals, the game economy, a standing lesson on reading keys before a drafted bank ships). Then Sam's four calls ("Send the replies when fixed, adding the answer key step is good, prices are good for now, fix 5", [decisions](vault/decisions.md)): the key read is a step of [build-a-hub](vault/how-to/build-a-hub.md)'s Check; the shop's prices stay; Gold's agar is 20% sucrose (`om-viral-01` and its notes) and B cells finish maturing in the spleen (`f1-innate-12`), from standard references; reports #69-#79 are resolved with their replies once the fix is live, and #68's waits for BUG-199.
- **2026-11-24 (Patient Box v2.4, Claude Code)** — the case kit (`widget/cases.js`, `widget/cases.css`) gets **removable partial
  and complete dentures**, **overdenture abutments**, and **cantilever, resin-bonded and provisional bridges**, on every view
  ([the task](vault/tasks/2026-11-20-patient-box-v2-next-steps.md), step 5), each clinical call settled from outside sources and
  cited in `cases.js`'s header (Sam, 2026-11-21: "Use outside sources to determine answers"). `{ m:'denture', type:'partial' }`
  takes its `connector` (a lingual bar only with 8 mm to the floor of the mouth, else a plate), `clasps` (circumferential or RPI)
  and `rests` (occlusal, cingulum, incisal; a clasp's own rest worked out), `ridge` and `years`; `validate()` keeps an RPI to a
  free-end abutment with its rest mesial, clasps on both sides, none on mobility 2, no cingulum rest on a mandibular canine, an
  indirect retainer on a Class I or II, and every missing tooth replaced (McCracken's; Kratochvil 1963; Krol 1973). `derive()`
  works out the arch's Kennedy class by Applegate's rules (`kennedy`); the box never states it. `type:'complete'` takes the
  whole arch with its `abutments`: root-filled roots cut to a dome and sealed (amalgam, composite or glass ionomer), at least half
  their bone (Zarb's; Crum and Rooney 1978; Ettinger and Qian 2004). The bridge module gets `cantilever` (a maxillary lateral
  from the canine, a premolar from two splinted abutments, hung mesially; never a canine), `type: "resin-bonded"` (metal or
  zirconia wings on unrestored lingual enamel, one pontic, the single-retainer design for an incisor: Kern) and
  `material: "provisional"`. Drawn: films taken with the denture out (and said so), the resorbed ridge, a dome and its seal, a
  wing over its abutment's crown, a cantilever's joins; the view with the denture in (its base, teeth, clasp arms, the RPI's plate
  and I-bar, rests) or `out: true` (the ridge, the domes); the chart's dome; the odontogram's denture teeth on their base, clasps,
  I-bars, rests, domes and wings, each in the key. The box gets a row for each denture and the floor of the mouth.
  `rests: ["denture"]` and `["kennedy"]` say what a question can rest on (a cingulum rest only on the odontogram, a wing only on a
  film or the odontogram). Five examples and ten questions in `tools/cases/examples.json`; `tools/ci/cases.js` adds 41 records for
  `validate()`, 14 for `answerable()` and 6 for the Kennedy class; the how-to has the module. Also, on every drawn view (Sam: "The way the gingiva is handled needs to
  be better"): the gum over a missing tooth is one smooth ridge from the neighbors' margins, about 1.2 mm below their CEJs (Tan
  2012), instead of a stepped pink block; past the gum, the embrasures between crowns and the space past the last tooth are the
  dark of the mouth (they were pink down to the incisal edges); the pink strip under the upper incisal edges is gone; an
  overdenture abutment stands on a broad mound; a denture base over a bounded space is a rounded collar just past the ridge, and
  its papillae are no taller than a natural one; the stipple stays off the gaps. Then (Sam: "The interdental papillae look
  terrible and unnatural"; "the metal portions of the dentures dont look good"): each tooth's margin is one smooth U from papilla
  to papilla through its mid-facial margin, the papilla tall in front and lower behind (Becker 1997, Tarnow 1992), short of the
  contact, rounder on back teeth and when swollen; and the framework is tapered, round-ended metal with a highlight, following
  each crown's outline: rests over the marginal ridge's corner, arms level from the shoulder and dipping into the undercut,
  connectors and the proximal plate hidden in the base, the I-bar out from under the base 3.5 mm below the margin. No live hub has dental cases, so students see nothing yet; `sw.js` to `sh-v77` for the changed kit.
- **2026-11-24 (Patient Box v2.3, Claude Code)** — the case kit (`widget/cases.js`, `widget/cases.css`) gets the
  **`implant` module** and an **implant-supported bridge**, on every view ([the task](vault/tasks/2026-11-20-patient-box-v2-next-steps.md),
  steps 4 and 5), each clinical call settled from outside sources and the PCD Implants lectures and cited in `cases.js`'s header
  (Sam, 2026-11-21: "Use outside sources to determine answers"). `{ m:'implant', tooth, state }` writes an implant's numbers from its
  state (health, mucositis, peri-implantitis, failed, healing under its cover screw): the mucosa about 3.5 mm over the crest, the
  probe short of the bone in health and near it in disease (Lang 1994), the delivery film's bone (1.5 mm by default, or `false`:
  no records), `loss`, facial `rec`, `swell`, bleeding and suppuration; widths by site (3.3, 4.1, 4.8) and lengths; the crown's
  material and `retention` cement or screw, and `cement: true`, excess cement (Wilson 2009). `derive()` adds the lecture's failure
  rule (more than half the implant's length of bone, or any mobility) and the healing state; `validate()` keeps an implant 1.5 mm
  from a root and 3 mm from another implant (Tarnow 2000), its pocket base against its bone, a cover screw with nothing of a
  crown's, and refuses a bridge joining an implant to a tooth or more than one pontic on two implants. Drawn: the film's crown by
  material (a metal-ceramic coping, lithium disilicate showing the abutment), a screw-retained crown's access channel (composite
  over PTFE tape), a failed implant's radiolucent line along its taper (v1 drew a box); the view's abutment and threads where the
  mucosa has receded; the chart's submerged implant and its key line; the odontogram's cover screw and key entry. The box gets an
  implant row (crown, retention, years, the delivery film's bone). A full-mouth view's tooth count leaves implants out, as
  `validate()` does. `rests: ["impl"]` wants the film, and the chart or a bleeding row. Three examples and six questions in
  `tools/cases/examples.json`; `tools/ci/cases.js` adds 34 records for `validate()`, 10 for `answerable()` and 9 for `derive()`;
  the how-to has the module. No live hub has dental cases, so students see nothing yet; `sw.js` to `sh-v76` for the changed kit.
- **2026-11-24 (`widget/v3.css` cut to what a hub on the engine draws, #548, Claude Code)** — The package "Trim
  widget/v3.css to what the engine draws" (the inbox line). v3.css loses the rules for what only the old single-file hub
  pages drew (down since 2026-11-19) or what a hub on the engine always hides (`widget/hub.css`'s `display:none
  !important`): the desktop launcher and its menu, the phone bottom bar and its More sheet, the old Settings panel, the
  name badge, the fallback top bar and the old pages' top-bar layouts, the update banner and streak toast (the engine
  has `shToast`), the Daily Drill dialog, the inbox ribbon, the countdown pill, the accent swatches and the old pages'
  accent targets, the docked boss, the rank glyph on an old ribbon, the lecture pager and `.notes-layout`, the class
  picks, `.home-next` and fx.js's answer marks. 107 to 71 KB, 826 to 541 style rules (928 to 614 selectors), 46 to 31
  `@keyframes`; every one left is still used. Nothing new on `:root` (#525's lesson). Putting the sheet in on the slow
  phone (CPU 4x, median of 8 alternating loads): about 22 to about 15 ms. Computed styles of every element on Home,
  Notes, Questions and More (and the panels and dialogs they open), laptop and phone, light and both darks (78 states;
  130 with a pair meant to add an accent metal, which never turned it on: the stubbed data has no rank, so the metal was
  refused), about 2.67 million styles: nothing drawn differs except what two copies of `main` also differ by, and two
  races of the test itself; the rest is inside what the engine always hides. `widget/hub-rest.bundle.js` rebuilt. Sam's
  call the same day ("Accent metal should stop being applied", [decisions](vault/decisions.md)): the accent metal a
  student picked before Settings lost it (2026-11-05) is no longer applied, and a hub clears the saved one
  (`sh_pref_accent`); `widget/ranks.js`'s metals and `applyAccent`, their textures (`assets/tex/`),
  `tools/make-accent-tex.js`, the old Settings panel's swatches, v3.css's accent rules and the metal in the daily
  settings snapshot came out (`rest.bundle.js` 4.9 KB smaller). Left, in [the inbox](vault/tasks/inbox.md): the cleanup
  of the old parts `widget/v3.js` still builds and `widget/hub.css` hides (Sam: "The cleanup sounds good"), and Sam's
  call on a saved font choice, which still applies the same way.
- **2026-11-24 (Patient Box v2.2, Claude Code)** — the case kit (`widget/cases.js`, `widget/cases.css`, `widget/teeth.js`)
  draws and checks what v2.1 left ([the task](vault/tasks/2026-11-20-patient-box-v2-next-steps.md)), each clinical call settled
  from outside sources and cited in `cases.js`'s header (Sam, 2026-11-21: "Use outside sources to determine answers"):
  **proximal root caries** (`root: true` on M or D: a saucer-shaped notch on a film between the CEJ and the crest, only on a
  root bared by interdental attachment and bone loss; not on the view; an arrested one needs the exam in a row); the
  **`roottip`** module (a retained root broken off about a millimeter above the CEJ, or a root tip in a healed socket under a
  ridge that dips over it); **`resorption`** (internal, external cervical by Heithersay's class with its pink spot on the view,
  external apical, replacement with the ankylosed tooth immobile and metallic on percussion); **`sealant`** (O, a mandibular
  molar's buccal pit, a maxillary molar's or incisor's lingual; on the view and the odontogram, never a film); **temporary
  fillings** (`material: "temporary"`, `temp` IRM or Cavit, bright with voids over a cotton pellet) and the **provisional
  crown**; and the record's **`tests`** (bite test, transillumination, percussion), each a Patient Box row, so a crack's finding
  is in the case, not a question's `pbox`. `rests` gains `roottip`, `resorption` and `sealant`; `tools/ci/cases.js` holds a
  record for every rule (53 for `validate()`, 21 for `answerable()`); five examples and six questions in
  `tools/cases/examples.json`; the how-to has the modules. Also fixed: a crowned tooth on the drawn chart looked natural in
  the dark theme. No live hub has dental cases, so students see nothing yet; `sw.js` to `sh-v75` for the changed kit.
- **2026-11-24 (Learn's typed answer and Flashcards' Undo, migration_v102, Claude Code)** — Sam: "Do typed answers in
  learn and undo in flashcards too" (the two inbox lines). **Learn:** a question's second, mastering step is typed when its
  right answer is short (six words or fewer, not "all of the above" or the like, distinct from every other choice: 163 of
  Review of Systems' questions); a longer one is still asked without its choices, or with them. A forgiving match
  (`SH_STUDY.match` in `widget/study-modes.js`: case, spaces, punctuation, accents, articles, a plural s, number words,
  word order, and one typo in a word of 7 letters or more, never in its first two) marks a clear match right by itself;
  otherwise the right answer shows and the student taps "I had it" or "I missed it" (Sam's call). A match pays as an
  answer (10, then 2), a self-mark like a recall card (a flat 2), and a typed answer counts in your own answers but not
  in the class's numbers: `sh_answer` takes the new context `typed` (migration_v102, applied live at about 6:55 pm Central
  on 2026-11-23, md5-checked before and after; `tools/release/xp.js` section 20). The typed words never leave the page.
  `tools/ci/typed.js` (in "Check hubs") checks the match on every live hub's typed questions. **Flashcards:** a rating is
  held for 5 seconds under the next card with an Undo (or U, or Ctrl+Z), which puts the card back, flipped, with its
  schedule as it was; it is saved at the next rating, Close, or when the page is hidden or closed, and one still queued is
  sent by the hub's next page, paid once (its request id). `tools/ci/smoke.js` walks both.
  [The task](vault/tasks/done/2026-11-06-redesign-learn-and-flashcards.md).
- **2026-11-24 (A faster shop and a lighter Timmy's place, Claude Code)** — Two inbox lines, measured at 4x CPU as
  [motion-cost](vault/reference/motion-cost.md) does. **The shop's opening:** of the three suspects none was most of it:
  `mount()` in `widget/shop.js` drew every shelf twice on each first open (the cached shop, then the server's, which always
  differed because the mystery box is never cached; about 600 ms). Now the server is asked while the files load and the
  shelves wait for it up to 1.2 s; the sets' files are fetched beside the shop's art, not after it. The dashboard's
  `drawWallet` (`widget/dash.js`) no longer focuses the Shop button behind the open shop (about 200 ms of layout) and draws
  the row again only when it changes. The page keeps its scrollbar's room while the shop is open (`tsh-gut`,
  `scrollbar-gutter: stable`; about 250 ms on a desktop with classic scrollbars). Long tasks 1.4 s → 0.9 s on a phone-size
  screen, 1.8 s → 1.0 s on a laptop with scrollbars. **The place at night:** the stars were 2-3% of the busy main thread
  (three twinkling groups cost more, so they stay as they were); the rest was the rank medal's shine in the place's panel,
  a SMIL `<animate>` that drew the page every frame. It is a CSS transform now (`art()` in `widget/ranks.js`, its keyframes
  inside the drawing), same path and timing: 95-97% busy → 11% (phone size), 87-90% → 33-38% (laptop size). It shines the
  same in a hub's Stats, the trophy case and the cards. Rule 9 in motion-cost: no looping SMIL. Left on the to-do list:
  the Diamond and Dark Matter medals' other SMIL, Timmy's place's and Focus mode's scrollbar, what's left of the shop's
  opening, an iPhone look at the stars.
- **2026-11-24 (The typodont and the arcade's tooth tiles drawn from the tooth library, Claude Code)** — the package "The
  typodont and the arcade's tooth tiles drawn from the tooth library" ([the task](vault/tasks/2026-11-20-patient-box-v2-next-steps.md)).
  `widget/journeys.js`'s typodont (the ModuPro hand-off) dropped its own copy of Wheeler's table, the crown outline, the
  grooves and the curve smoothing and reads `widget/teeth.js`, which `handoff()` now fetches beside the journey art (`typo()`
  is null until it arrives); every one of the 13,498 numbers it draws is the same as before. The library gained
  `buccalGroovesMM()` (the typodont's molar grooves) and an incisor's proximal view (`LL`, Wheeler's labiolingual sizes and
  curvatures; `proxCrownMM`, `mkProxRoot`, `proxOutlineMM`; schematic between his landmarks). In
  `tools/figures/site/arcade.mjs`: Pocket Showdown's molars (`boardTooth()`, a lower second molar), Occlusion's Cross-Section
  (`sectionMolar()`, a lower first molar in its bone, ligament and gum) and Perio's Cross-Section (`sectionIncisor()`, a lower
  central incisor from the side with its probe) are drawn from the library; built into `tools/preview/design/art.js` only,
  since neither hub's page is up. Nothing students see changes.
- **2026-11-24 (The year-spanning readers read the totals, migration_v101, Claude Code)** — The to-do "Before the first
  collapse (about 2027-09-13), point the year-spanning readers at the totals". From the night a day turns a year old, the
  nightly job collapses its per-person hours into `activity_daily` (migration_v93), and the Insights tab (`sh_insights`), the
  recap (`get_hub_recap`), `tools/retro.sql` and `tools/lessons-daily.sql` read `activity_hourly` only: a hub's oldest days
  would have dropped out, and a hub older than a year out of Insights altogether (its people falling under 5). Now all four
  add the collapsed days' minutes from `activity_daily`, worked out from pings so a day gives the same numbers before and
  after. What totals can't give (a hub's people, one day / 3+ days, median and p90 minutes, median answers, a surface's
  people, the check-ins' median) the job keeps per hub in `insight_cards_kept` the night its first day is collapsed, and
  Insights reads it from then on ("per person as of <day>" on the hub's row); the recap's hours of the day, regulars and
  awards count the kept days, and its image says so. Nothing has been collapsed yet, so nothing needed filling in.
  `tools/release/retention.js` checks a partly collapsed hub's Insights line, surfaces, check-ins and recap are the same
  before and after. **Applied after the merge**, 1-5 am Central (in `supabase/pending-migrations.txt` until then). How:
  [insights-dashboard](vault/reference/insights-dashboard.md), [analytics-retention](vault/reference/analytics-retention.md).
- **2026-11-24 (The preview's two small bugs, BUG-107 and BUG-039, Claude Code)** — Preview only, nothing on the live
  site changes. (1) The preview's dashboard drew Timmy at 0 HP for the returning, missed and high-XP test accounts until a
  hub had been opened, because the made-up answer history was built from the hub page's own question list: the preview's
  build now puts every engine hub's question ids and exam dates into the runtime (`hubFixtures()` in
  `tools/preview/transform.js`), so any page makes the same history (the dashboard first: 100 HP). (2) On a small phone the
  Preview button covered the exam check-in's buttons: while one of the page's dialogs is open it now moves to the corner or
  edge that covers least of it (`dodge()` in `tools/preview/runtime/preview.js`), and stays put otherwise.
- **2026-11-24 (Housekeeping: BUG-197's last rows, four retests, the inbox, Claude Code, #544)** — Nothing students see.
  **BUG-197:** counted read-only, 2 `pq-` rows in question health (Review of Systems, ctx mock, 1 made-up visitor), from
  12 minutes before #524 merged, none since: the guard proxy holds. `tools/data-fixes/2026-11-24-bug-197-last-rows.sql` (the
  2026-11-20 fix's body) takes them after the merge. **Retested:** BUG-197; BUG-198 on the live site (Review of Systems'
  `--hub` is `#6b46a8` on Home and Notes, light and dark, with every request off the site blocked); BUG-195 and BUG-194
  (no recurrence in any of the 147 Check hubs and 111 Release tests runs since #506, logs searched). **Inbox:** its 16 ticked and struck lines cleared (each is in its PR, `decisions.md` or the bug log); the
  boards PRs' line and the boards hub note rewritten to section 6 of `docs/boards/ENGINE_PLAN.md` (#81, #97, #100, #102
  closed as replaced; #95, #101 through T-16 and T-17; ten finished as they are). **The sustainability task's** `due` moves
  from 2026-12-02 (packages 1 and 2, done) to 2026-12-31, its next open box (the compaction after the December packs).
- **2026-11-23 (Crowns given by hand, migration_v100, Claude Code)** — Sam: "Give [one account, by its leaderboard name]
  50,000 crowns". Every way to crowns until now pays XP too (a prize pays as many crowns as XP) or is worked out from XP and
  rank, so a new kind: `crown_gifts`, one row a gift, which `sh_wallet` adds to what was earned (`gifts` in its answer) and
  nothing else reads; `sh_gift_crowns(visitor, key, crowns, note)` gives one once per key, to the id that remains when
  devices are linked, and updates the Crowns board row at once; a trigger moves a linked device's gifts. Closed to visitors:
  only an agent (through the connector, when Sam asks) or Sam (the SQL editor) gives one. Applied live at about 7:03 pm
  Central on 2026-11-22 (md5-checked before and after), then the 50,000 given: the balance went up 50,000, XP and rank
  stayed. `tools/economy.sql` E3 leaves gifts out of the share spent. `tools/release/xp.js` section 19 tests it. How:
  [game-server](vault/reference/game-server.md).
- **2026-11-22 (Smoother scrolling, and nothing you can see pauses, Claude Code)** — Sam: "Is there a way that we can make the
  performance better for the dashboard when scrolling and in timmys shop and such?", then "I also hate that animations
  pause". The 2026-11-14 fix (BUG-147) made the drawings rest: 8 s of motion, frozen while scrolling or touching, the shop's
  frames 6 s at a time, the place's stage holding while its window scrolled. Measured on a slowed browser, the resting
  was most of the jitter left: each rest and wake restyled every shape in a drawing (`.is-rest svg *`, up to 3,700 shapes,
  40-150 ms each time). Now **nothing on screen pauses**; only a part off the screen, or behind a window that covers it,
  stops, through a rule that names the moving classes (`.is-away :is(...)` in `widget/dash.css`; `lifeWatch` in
  `widget/dash.js`, which now also notices a window that opens after it loads). The **stage** is two stills with its
  beams and sparkles between them and its crown and confetti over them, each in a box the compositor moves (`fx()` and
  `stage({ part })` in `tools/figures/site/stage.mjs`; `stageSvg`/`stageFx` in `widget/dash.js`). The **shop's** frames,
  storefront and mystery box are drawn in the page, not as moving images (`live()`/`watch()` in `widget/shop.js`; `shopLife` is
  gone). The **place card's** moving picture is its own layer (`widget/place.css`), the place's stage no longer holds
  (`stageLife` is gone), and the hot-air balloon lost an empty moving group that redrew the page on every frame
  (`tools/figures/site/place.mjs`; the art build now fails on one). Under a 4x slower processor a second scroll of the
  dashboard with everything moving takes about what `main` took with everything frozen (20/24 ms a frame on phone/laptop,
  `main` 19/20). This cloud browser has no graphics card, so the compositor's share couldn't be measured: check on a real
  phone. [motion-cost](vault/reference/motion-cost.md), [decisions](vault/decisions.md).
- **2026-11-22 (Review of Systems against the professors' slides and recordings; Ask Timmy reads one course, Claude Code)** —
  Sam uploaded the courses' slides and some recordings' transcripts. One reviewer per part checked it and wrote a proposal
  (exact edits, new questions, hints, retirements, calls for Sam), merged in order, slides before recordings:
  Cardio & Respiratory (CR-1 to CR-5), Renal (RN-1 to RN-5, with Dr. Herr's recordings), MSK & GI's GI parts (MG-1 to MG-3),
  Fundamentals I (F1-1 to F1-9) and Fundamentals II (F2-1 to F2-8) ([the task](vault/tasks/done/2026-11-22-review-of-systems-from-the-slides.md);
  ten decks were too big or too old to read: on 2026-11-23 Sam gave three as PDFs (the heart anatomy deck, Dr. Herr's
  foregut and abdominal wall decks), F1's endocrinology and Histology 4 were checked against the Heme & Endo and MSK hubs,
  and the rest are left to the study guides). 1,126 questions to 1,369, High-yield points 18 to 169 (all what a professor
  said to know), High yield topics 316 to 383, 554 questions now on the slides.
  Errors fixed against the slides, gaps filled at both note levels with cram lines, new questions with every choice's why,
  the professors' "know this" as High-yield points with their words, what they said to skip left out with nothing saying so
  (Sam, 2026-11-23: "dont include a note saying 'dont memorize'"; the 50 deemphasize points the reviewers wrote came out and
  [the rule](vault/rules/dont-ask-what-professors-skip.md) changed), the twelve conflicts settled from current references
  (Sam: "use outside sources to decide the content calls": [decisions](vault/decisions.md)), sources
  named in each part's `from` and questions' `src`. Questions only added, none retired (ids in
  `tools/question-ids/review-of-systems.txt`). Content grew to about 245k tokens for Ask Timmy, past his 200k limit; Sam: "I
  dont want to sacrifice the quality of the material just so we can have ask timmy", then "have Timmy only read the course
  the student is in". **Ask Timmy's course mode** (`supabase/functions/timmy/core.js`): on a hub with `groups`, every
  question gets one course's notes, tables, cram sheet, High-yield points and topics (`COURSE_NOTE`,
  `part(lecs, { scoped: true })`; no course known, every course's cram sheet, `CRAM_NOTE`), about 36-87k tokens with the rules and site help (under the 100k prompt where Haiku 5.5's
  price goes up fivefold), cached an hour per course, the whole content only on "not covered". The course is the answered
  question's, the lecture on screen's, or what the page names (`context.course`, `askCourse()` in `widget/hub-timmy.js`:
  the Question Bank's course when one is picked, else the notes last opened). `tools/timmy/test.mjs` checks each course's
  prompt under 95,000 and the mode itself; the smoke test checks the chat names the course; the eval has 8 `rs-` cases.
  Deploys itself after the merge (After merge: Ask Timmy's function changed). The page's download budget
  (`tools/release/budgets.json`) went from 1,500 to 1,800 KB (Sam: "a budget raise is fine"): about 1,605 KB with the slides, drawn by about 2.7 s. The
  real-model eval wasn't run (Sam: "dont worry about the eval, its a waste").
- **2026-11-22 (The exam-eve boss, the Midnight Plaque, idea board #4, Claude Code)** — Sam set the idea Planned ("This could
  be fun. Maybe have an xp + gold crowns reward"), then, on the PR's numbers: "open it from 3pm to midntight, hp is good, pay
  is good, he can also have a card below the today card on the question bank". The night before every exam in `hubs.js`, 3 pm to midnight Central, one
  boss per hub with 3,000 HP: every right answer anyone gives in the hub is a hit; if it falls before midnight, everyone who
  landed a hit gets 250 + 25 a hit, up to 1,000, XP and crowns (one `xp_awards` row, key `eve:<hub>:<day>`, src `boss`).
  **`migration_v97.sql`** (applied by the merging session on 2026-11-22 at about 11:46 am Central; **replaces no function**): the table `eve_bosses`
  (closed to anon), `get_eve_boss`, the count (`sh_eve_count`: the answers `record_answer_v2` already writes, from an id
  found by a binary search on the primary key, at most once every 20 s, under a try-lock: no hot row and nothing new in the
  answer save) and pg_cron's `sh-eve-boss` every 10 minutes, which settles it after midnight. Seeded with Review of
  Systems' Dec 2 and Dec 9; after that the After merge workflow's new **`eves`** step writes each exam's eve on every push
  that changes `hubs.js` (`eveBoss: false` skips one, `eveBoss: <hp>` sets its HP). The page (`widget/eggs.js`): asks only
  on an eve (and the exam's morning, for the result), every 30-38 s while it's up and in view, never in a mock, with the
  boss switch off (Focus mode) or in a quiet spell; a band under the bar (the regular boss stays away that night), a card on
  Home (`[data-eveslot]`, `widget/hub.js`) and a smaller one under Today in the Question Bank's side column
  (`[data-eveslot="side"]`, `widget/hub-bank.js`; the column now scrolls on its own when it's taller than the window), the win's confetti and reward card (`sh:prize` src `eve`) or the loss's toast; a
  line on the dashboard's hub panel from the dates alone (`widget/dash.js`). New art: `tools/figures/site/eveboss.mjs` (six
  states, the Santa hat; `eveboss-sheet.mjs` draws its contact sheet) built into `widget/hub-art/eveboss.js`, fetched on
  first use. About page, the Extras switch's line, [game-server](vault/reference/game-server.md),
  [after-a-merge](vault/how-to/after-a-merge.md), the hub note and two inbox lines (check the rows once applied; read the
  first eve's result on Dec 3). `tools/release/xp.js` section 14f, `rls.js` and `tools/after-merge/test.js` cover it.
- **2026-11-22 (The weekly pennant: idea board #6, `migration_v98.sql`, applied, Claude Code)** — Answer 100 questions from
  Monday to Sunday (Central), in any hub and any part of it (xp_days.n: practice, drill, mock, arcade, Learn; not
  flashcards), and Timmy gets that week's pennant, with `week` 500 XP and as many crowns (Sam: "lets do 100, the rest looks good"; the idea said 50). Server:
  `week_pennants` (a row per person per week, made once), `claim_week_v2` (the page asks after the 100th answer's reply; the
  server counts again), `get_my_week_v2` (this week, the class count from 5, the pennants earned), `sh_week_sweep` (pg_cron
  `sh-week-pennants`, Mondays 1:17 am Central: the ones the page didn't claim), a `visitor_links` trigger; `sh_prizes`,
  `sh_is_prize` and the `xp_awards` src check gain `week`. Nothing in the answer path changes. Page: the count is
  `shPet.week()` in `widget/pet.js` (Timmy's days, so no request), the server read at most every 30 minutes (`sh_week` on
  the device); Home's Today card (`weekRow`, `widget/hub-rewards.js`), the dashboard's You card (`pennantStat`, asked only
  after the first scroll or tap), the reward card's pennant badge, and Timmy's place (`widget/place.js`): the newest flies
  from the lamp post (own place only, never a visit), a Pennants view, a panel row. Art: `tools/figures/site/pennant.mjs`
  (`window.SH_PENNANT` in `widget/hub-art.js`: the month's felt and badge, the week of the month as stars, the school year's
  sleeve; 209 Mondays checked by the build; `pennant-sheet.mjs` draws a contact sheet), the lamp's pennant in `place.mjs`.
  Linked devices are one person: the claim, the read and the sweep count and pay under the main id. Every function is
  PL/pgSQL. Tested: `tools/release/xp.js` 14g, `rls.js`. About page entry. The merging session applied the migration on 2026-11-22 at about 11:15 am Central.
- **2026-11-22 (No printing on the one-page sheet, Sam, Claude Code)** — Sam: "lets take away the print/pdf download option".
  `widget/sheet.js` draws the sheet on screen only: the Print or save as PDF button, its "Fits on one sheet of paper" line, the
  printed copy (`body > .shp`, `fit()`, `sheet:print`) and `widget/sheet.css`'s `@page` and print rules are gone; Practice is
  now the sheet's main button, the toolbar's One-page sheet button has the cram sheet's icon (the `print` icon is out of
  `tools/figures/site/icons.mjs`), and More's wording no longer says "to print". `tools/ci/smoke.js` checks every sheet's cram
  lines on screen and fails if printing comes back. About page and Ask Timmy's site help, event taxonomy, retention, repo
  map, hub note and [decisions](vault/decisions.md). Same PR as Review of Systems' violet (#537).
- **2026-11-22 (Review of Systems in its own violet, BUG-198, Claude Code)** — the hub had drawn in the engine's default
  grey-purple (`--hub: #6b5a68`) since it was built: `widget/hub.css` never had its tint line, and #523 had taken out the
  archived hubs' lines. One line adds it (ink `#6b46a8`, mid `#a58ad6`, light `#e8e0f5`, dark `#b9a2ec`, as in
  `tools/figures/site/style.mjs`): buttons, the active tab, the countdown, icons, course headings and the one-page sheet's
  accent are violet, as its emblem, masthead and dashboard card already were. Contrast: ink 5.35:1 on its light, dark 7.72:1
  on the dark panel. `widget/site.bundle.css` rebuilt; no `sw.js` bump (styles are network-first). Found while building #536;
  shown to Sam before and after (Home, Notes, a sheet, light and dark). [build-a-hub](vault/how-to/build-a-hub.md) and the hub note say a new engine hub needs
  its own line.
- **2026-11-22 (a mystery box in Timmy's shop, Studying now to visit, and the Crowns board, idea board #9, Claude Code)** — From the idea board's "Drip for Timmy", which Sam set Planned. **The box** (`migration_v99.sql`, applied live by the merging session at about 16:45 UTC that day and appended to `supabase/schema.sql`): `get_mystery_box` and `open_mystery_box` (one call, idempotent on its request id, under the per-visitor lock); 750 crowns for a random piece you don't have from the everyday rotation, up to 3 a Central day, the odds by rarity on the box before you open it (40/30/18/9/3, a finished rarity's share shared out over the rest), nothing charged when nothing is left. It writes a `pet_purchases` row of kind `box`, so the wallet is unchanged. `widget/shop.js` draws it above Today's picks with its odds, a sheet with the odds table, and the opening (the box shakes, the lid comes off, the piece and its rarity's burst); new art in `tools/figures/site/shop.mjs` (contact sheet from `shop-sheets.mjs`). **Studying now**: `get_studying_now` (a ping in the last 3 minutes, any hub; only people who picked their own name for the boards; name, visit key, rank and medals; a count of the rest; about 2 ms a call) behind a third leaderboard tab on the dashboard (refreshed every minute while shown) and a list under Timmy's place in a hub's More; a visit from either goes through the list with the place's arrows. **The Crowns board** (Sam: "Replace study streaks with crowns balance"): the dashboard leaderboard's Study streaks tab is now Crowns, the top 10 by Shiny Gold Crowns on hand; `get_crowns_board_v2` reads a new cache, `crowns_board`, filled by the pg_cron job `sh-crowns-board` (every 2 minutes, `sh_crowns_refresh(8)`, at most 2 s a run; the whole class in about 45 minutes after the migration), and works out the caller's own balance live. No function replaced. Smoke checks for all three, `tools/release/xp.js` section 18, the preview's fake server, the About page, the event taxonomy (`shop:box:<rarity>`, `dash:board=now|crowns`) and [game-server](vault/reference/game-server.md). Sam approved the price, the odds, the limit, the tail and who shows as built.
- **2026-11-22 (A one-page sheet for every lecture, idea board #5, #536, Claude Code)** — Sam's note on the idea ("do you actually
  want to print this or just have the cram sheet and likely topics/hints all together?") is answered with one thing that does
  both. **`#notes/<lecture>/sheet`** on every hub on the engine: the lecture's cram lines, its High likelihood topics
  (strongest evidence first, with each `basis`) and its Exam hints (a "You can skip" part for `deemphasize` ones), word for
  word from `study.json`'s `cram` and `hints` and `core.json`'s `likelyTopics`; on a hub of courses (`hintsFrom: "courses"`,
  Review of Systems) High-yield topics, High-yield points and "Said not needed". **Print or save as PDF** calls the browser's
  own print window: the printed copy is its own block (`body > .shp`), Letter in two columns with half-inch margins, and
  `fit()` sets its type from 10.5 pt down to 7 pt until it measures one page against a 10-inch ruler inside it (so the text
  size setting's zoom doesn't change the answer), at draw time, once the fonts are in and on `beforeprint`; the print rules
  hide the rest of the page and force light colors in dark mode. All 70 Review of Systems sheets fit at 10.5 pt; a made-up
  lecture with 48 cram lines fits at 8.25 pt, and 72 goes to two pages at 7 pt, each matching a Letter PDF's page count.
  **Not High yield:** High yield is the notes' third reading level, the paragraphs that teach each topic (about 6,000
  characters a lecture, two printed pages or more); the sheet is the list that fits one page, and links to High yield for the
  why. New files `widget/sheet.js` + `widget/sheet.css`, fetched the first time a sheet opens (precached in `sw.js`, `VERSION`
  sh-v73); `widget/hub.js` keeps the route, the button in the notes' toolbar and under each lecture on More → Cram sheet (its
  tile's line too), and `section()` sends `compendium/cram/sheet` (`sh_surface` → `cram`; no migration); time on a sheet
  doesn't count toward the notes' "read it through" timer for Notes done. A printer icon in `tools/figures/site/icons.mjs`.
  Events `sheet:open`, `sheet:print` (on `beforeprint`, so the browser's own Print counts too) and `sheet:hy`. Search is
  unchanged: every line on a sheet was already in it. `tools/ci/smoke.js` checks every lecture's sheet on the laptop (its
  cram lines all on the printed copy, no sideways scroll, gone after leaving) and prints the one with the smallest type to a
  Letter PDF, which must be one page; a sheet that needs two even at 7 pt is a note. About page, Ask Timmy's site help.
  Found on the way: Review of Systems' violet tint was never added to `widget/hub.css` (BUG-198, not fixed here).
- **2026-11-22 (no new recordings; the change log split by month, Claude Code)** — Package 5 of
  [the sustainability task](vault/tasks/2026-11-22-sustainable-for-years.md). `tools/release/secrets.js` (CI's public-repo
  check) now fails any tracked file under `hubs/<hub>/audio/` or named `timmy-time.mp3`, and `.gitignore` leaves both out
  ([no-narration-in-the-repo](vault/rules/no-narration-in-the-repo.md)); the widget's own sounds (`widget/audio/`,
  `widget/sfx/`) are still allowed. This file now keeps a week: `node tools/deploy-notes/trim.mjs` moved the 309 entries
  dated before 2026-11-15, unchanged and in order, to `DEPLOY_NOTES-2026-11.md`, `DEPLOY_NOTES-2026-10.md` and
  `DEPLOY_NOTES-2026-09.md` (593 KB → 192 KB here). Grep `DEPLOY_NOTES*.md` for the whole log; every note that said to grep
  this file says so now. The lessons audit runs the trim again.
- **2026-11-22 (An archived hub's answers packed away, `migration_v96.sql`, Claude Code)** — Package 2 of
  [the plan for years](vault/tasks/2026-11-22-sustainable-for-years.md) (Sam's D). 30 days after a hub's page comes down
  (`hubs_down`), the nightly retention job (`sh_pack_answers`, about 20,000 answers a night, oldest hub first) replaces each
  person's `personal_answers`, `answer_xp`, per-answer `xp_awards` and `xp_seen` rows for it with one `answers_packed` row
  (answers, right, questions, first tries right, latest right, days, first and last answer, medal, XP and crowns, each
  day's share, the retries report's counts) and one award row `pack:<hub>:<id>` with the same XP. A person's answers on a
  hub go together, once the newest is over 30 days old. Nobody's XP, crowns, rank, trophies, medals or board place moves:
  `sh_xp_rebuild` adds the packed days and keeps the pack rows and their days' 20th-answer awards; `first_seen` (the class
  name), `get_hub_mastery` and the admin page's Insights, retries, drift check and check-ins read the summary; Link my
  devices moves it (a trigger on `visitor_links`). Tested in `tools/release/xp.js` section 16 (every made-up visitor
  before and after, a rebuild, a second run, a link) and `retention.js`. About page: what is kept. Applied 2026-11-22 (8:20 pm
  Central on 2026-11-21, Sam's call), md5-checked, with trials on the live data first; Genetics (1,907 answers) and
  Hepatobiliary (9,974) packed, then compacted: the database 293 MB, `personal_answers` 84 → 69 MB, `xp_awards` 27 → 19 MB
  (the task's Log). Most hubs come due about 2026-12-19; their compaction is a box in the task.
- **2026-11-22 (Shorter windows for the analytics, `migration_v95.sql`, Claude Code)** — Package 1 of
  [the plan for years](vault/tasks/2026-11-22-sustainable-for-years.md) (Sam: "Okay all that is good to me"). `hubs_down`
  (hub, the Central day its page came down) is written by the After merge workflow's `down` step (`tools/after-merge/run.js`;
  a page added back takes its row out) and filled in for the 12 hubs already down. The nightly retention job now rolls a
  down hub's question health into `question_events_daily` (`sh_retention_hub_down`, a hub at a time), keeps who tapped what
  30 days (90 before) with a daily roll-up first (`ui_click_reach_daily`, people, no ids), and rolls feature events up at 60
  days (180 before). `tools/retro.sql` and `tools/lessons-daily.sql` read the roll-ups; `tools/release/retention.js` checks
  every step (XP and crowns the same before and after); the About page's "How long it's kept" says the new windows. Applied
  2026-11-22 at 01:03 UTC (7 pm Central, Sam's call with nobody studying) by the session handling the merging: its first
  run rolled up 129,939 question-health rows and 19,358 click rows, then the tables were compacted (360 MB → 319 MB).

This list is intentionally short — it's an orientation aid, not a full
changelog (that's the Supabase `changelog` table / dashboard "What's New"
box) or a per-hub history (that's each hub's own manifest doc, kept in its
Claude Project).

## Why this file exists

Sam runs one Claude Project per hub plus a separate "hub index" Project for
cross-hub/UI work. A change made in the index Project (e.g. adding the Active
Recall tab and the shared widget) can silently collide with a change made the
same week in a single hub's own Project (e.g. mining a new lecture transcript
into Hepatobiliary), because neither session has any way to know the other
ran. There's no mechanism to make Claude Projects "talk to each other" — the
fix is procedural: treat this repo as the single source of truth, always
re-pull before you push, and put anything cross-hub here or in `widget/`
instead of copy-pasted into individual hubs.

Since 2026-11-03 the same fix covers knowledge, not just code: rules, decisions, hub notes and tasks live in
`vault/` as linked notes any agent can read and write back to (`vault/rules/repo-is-the-vault.md`).
