---
type: hub
tags: [hub, boards]
hub: boards
status: live
---

# Boards (INBDE)

**Students see "INBDE Hub"**, or "INBDE" for short (Sam, 2026-12-31). The id, folder and address stay `boards`, and notes for agents still say "boards hub". Never write "Boards Hub" where a student reads it.

A hub for the INBDE licensure exam (roughly August 2028; INBDE only since 2026-11-26, Sam: "Lets do inbde only"): notes, a large question bank written for this site,
and a game built around the questions (Crown Harbor). **It launched on 2027-01-01**
([#70](https://github.com/smcmurry6-source/study-hubs/pull/70), Sam: "Merge"), so `main` is what students see: a change on `claude/boards-hub` reaches
them only when that branch is merged into `main`. What's left of the launch: [the launch list](../tasks/2026-12-05-boards-audit.md). Keeping it running, the yearly review and who takes it over: [keep-the-inbde-hub-running](../how-to/keep-the-inbde-hub-running.md). Orthodontics, occlusion and TMD
(T-21 Part B, 2026-12-15) has 48 checked questions, 19 across five cases. Question 0102 is retired. The screening decision in the first case now uses 0149. See the unit’s blueprint and the [session decision](../decisions.md).

**Question bank expansion (QB).** Read [the plan](../../docs/boards/bank/README.md) and take the next available
[brief](../../docs/boards/bank/BUILD.md) on `claude/boards-hub`. [The task](../tasks/2026-12-29-boards-bank.md)
tracks the work separately from launch and the original draft review. Unit goals follow Bootcamp's proportions at about 2,500
(floors, never a reason to cut), and the [topic map](../../docs/boards/bank/TOPICS.md) chooses what each question tests.
**The hub launches once, when the whole bank is ready** (Sam, 2026-12-29), not at the 1,200 questions planned earlier. Run `node tools/boards/bank-report.mjs`
for checked, pending and retired counts and blueprint coverage. See [QB-01](../../docs/boards/bank/reports/QB-01.md)
for the first run and the size issue for QB-02.

[Crown Harbor showcase](../../tools/pocket/showcase/README.md) (DP-21b). The movie goes directly to Sam. It contains the whole ending. Keep the movie off the site.
The [INBDE Hub trailer](../../tools/trailer/inbde/README.md) (2027-01-02) is the one for the class, Crown Harbor's first day included: it gives away nothing later. Its recorder (`tools/trailer/inbde/game/stage.js`) films any moment of the game smoothly on a machine like ours.

Crown Harbor (DP-21). Review desktop pictures first at 1366 × 768, 1920 × 1080 and 2560 × 1080. See the [desktop checks](../../docs/boards/verify/dp-21/README.md#desktop-layout). Check the four clinic shortcuts on desktop and the swiping hand on short and tall phones. Sam finished playtesting and reported no issues. An [independent review](../tasks/2026-12-23-boards-game-deep-pocket.md) on 2026-12-30 went through all of it at desktop sizes. A region that has to wait for others in its act is in `AFTER` (`data/regions.js`); player-facing words say "click" or "pick", not "tap"; `tools/ci/game-play.js` fails if the whole game ever scrolls. Its late money goes to the harbor fund (`data/fund.js`, a fourth side of Build), whoever Timmy goes down for by name stays in the chair (`floor()` in `day.js`), and `pocket.js` is within 2 KB of its 180 KB limit, so new code goes in `more.js`. The [game task](../tasks/2026-12-23-boards-game-deep-pocket.md) tracks hardware and accessibility checks.

**Professionalism** (2026-12-31). [QB-13 is complete](../../docs/boards/bank/reports/QB-13.md#qb-13-07) with 143 standalones and 21 questions in five cases, none pending; [four more](../../docs/boards/bank/reports/launch-gaps.md) came on 2027-01-01. Keep 0128, 0223, 0233 and 0268 retired. The next free ID is 0279. The Codex chain ends here.

**Endodontics, Anesthesia and Professionalism** (T-21 Part B, 2026-12-22) have
72, 36 and 72 checked questions respectively. The restored facial pain case uses
the original 0129 and two new decisions. See the [reviews](../../docs/boards/HISTORY.md)
and [spot check notes](../../docs/boards/NEXT.md).

**Periodontics** (T-21 Part B, 2026-12-21) has 84 checked questions, including 42 across
12 cases. The shared case still includes two questions counted under medcx. See the
[review history](../../docs/boards/HISTORY.md) and [handoff](../../docs/boards/NEXT.md).

**Pharmacology and therapeutics** (T-21 Part B, 2026-12-21) has 84 checked questions,
including 38 across ten cases. See the [review history](../../docs/boards/HISTORY.md) and
[spot check notes](../../docs/boards/NEXT.md).

**Pediatric dentistry** (T-21 Parts A and B, 2026-12-15) has 60 checked questions across ten sections,
including 24 decisions in six cases. The 92 shared records still need an online source recheck.
See [the handoff](../../docs/boards/NEXT.md) for scope and [history](../../docs/boards/HISTORY.md) for review results.

**Operative dentistry** (2026-12-16) has all 84 questions, including 34 in eight cases.
The five original retired IDs stay retired. The replacements use 0185–0189.
See [the handoff](../../docs/boards/NEXT.md) for the source and spot checks.

**Prosthodontics** (2026-12-18) has all 84 checked questions, 42 in nine cases. The four replacements
use 0185–0188. The original IDs remain retired. See [the handoff](../../docs/boards/NEXT.md) for the spot checks.

**Physiology** (2026-12-18) has both levels of notes and 36 checked questions, 11 in three cases.
The bone formation question is now 0137. ID 0111 is retired. See the [handoff](../../docs/boards/NEXT.md)
for the shared source recheck and Sam's spot check.
Sixteen more standalones were published on 2026-12-31 ([QB-21-03](../../docs/boards/bank/reports/QB-21.md#qb-21-03)): 54 of 56.
Next free ID is `b-physio-0170`.

**Microbiology and immunology** (2026-12-18) has ten sections at both reading levels and 60 checked
questions, including 18 in five cases. See the [review](../../docs/boards/verify/micro-notes/review.md)
and [handoff](../../docs/boards/NEXT.md) for the spot check. The [content budget](../decisions.md)
is 2.2 MB across the individually gzipped content files since 2026-12-29 (1.5 MB before), and 80,000 bytes for `core.json`.

**General and systemic pathology** (T-21 Parts A and B, 2026-12-19) has seven sections, 81 verified
facts and 36 checked questions. The three cases cover a cheek injury, warfarin and an oral tumor. See the [review](../../docs/boards/verify/gpath-notes/review.md)
and [Part B handoff](../../docs/boards/NEXT.md).

**Oral radiology and imaging** (U6, 2026-12-20) has ten sections, 60 checked questions and seven cases.
Six licensed radiographs appear in three cases and three standalones. The hub now loads figures.
See the [review](../../docs/boards/verify/rad-notes/review.md)
and [handoff](../../docs/boards/NEXT.md) for the clinical limits and image assignments.

**Crown Harbor (DP-19b, 2026-12-26).** The [reward list](../../docs/boards/game/REWARDS.md) lives in Collections. Its 26 drawings were made again from nothing on 2026-12-31 (Sam), from the game's own pictures: `tools/figures/site/packs/crownharbor.mjs`. A shaded shape there is drawn with `FS` (the outline goes on last) and a hand with `fist()`, over what it holds.
Only the Boards shelf gets the 15 extra trophies. v112 was applied at the launch (2027-01-01).
The [game task](../tasks/2026-12-23-boards-game-deep-pocket.md) tracks that step.

## Image questions

In the question bank, open **Choose units and filters → More filters → Image questions** to find individual and shared patient images.
The [audit and fixes](../tasks/done/2027-01-01-boards-image-audit.md) cover all 136 illustrated questions.
The [retest](../../docs/boards/bank/reports/image-audit.md) separates questions requiring interpretation from those sharing the same patient.
Test the filter with `node tools/ci/boards-paths.js --only images`.

## Its pages are its own (the redesign, 2026-12-31)

Sam: "the whole boards hub can kind of have a full redesign"; Crown Harbor shouldn't be "so hidden away, it's a big part of it"; and
with so much content, show it "in a way that is more digestible, and so you can see your progress". The engine still does the work
(answers, XP, the bank, the mock, Listen, highlights, search); the hub draws its own pages over it through one hook,
`window.SH_HUB_EXT` (documented where `EXT` is declared in `widget/hub.js`; a hub without it is drawn as before).

- **Crown Harbor's look stays in Crown Harbor** (Sam, 2026-12-31: "I dont want the crown harbor theme to be everywhere in the regular
  hub"). Pixel art, its typeface, its night colors and harbor words are only on the game's card on Home and its own tab. Every other
  page uses the design system and the drawings below.
- **Written by hand, not built:** `hubs/boards/pages.js` (every page below), `boards.css` (their look) and `index.html` (the
  settings). `content/` is still built from `src/boards/`; never edit it.
- **Progress is by section of the notes** (197 of them): not started, started (read or tried), or mastered, at 80% of the section's
  questions right on the latest try (`secStat` in `pages.js`). A unit is one bar with a piece for each section; a section is a
  ring that is empty, half full or full with a check. Every page draws the same three.
- **The build says which section a question is in:** `core.json`'s `secs` (each unit's sections: id, title, words) and `secOf` (one
  character a question, in the index's order), from `sectionsOf()` in `tools/build-boards.js`. A new section needs nothing more. A
  new unit needs its short name in `NAME` (`pages.js`) and its picture in `tools/figures/site/units.mjs`.
- **No exam date, expected or otherwise,** until one is booked (Sam, 2026-12-31): `EXAM_NOTE` in `src/boards/config.js` is "INBDE".
  Home shows the engine's countdown (or its undated note) under the title only once an exam in `core.json` has a `date` or
  the note says more than "INBDE".
- **Tabs:** Home, Notes, Questions, Crown Harbor, More. The bar says "Harbor" below 1380 px, and on a phone Settings is in More.
- **Notes:** `#notes` is every unit, `#notes/<unit>` its sections, `#notes/<unit>/<section>` one section. Read marks are kept by
  section (`STATE.secs`). Search and "Find this in the notes" open the section a passage is in (`reveal`).
- **Questions** starts with the six sets; the filter panel is folded behind "Choose units and filters", with the tags always shown.
- **More** has no arcade, hints or side by side: the high-yield lists are at `#more/cram`, and the old addresses lead there.
- **Art:** the emblem (a dental license with a gold seal), masthead (a clinic wall), medals, blue tint and the 19 unit pictures are
  drawn in Timmy's ink in `tools/figures/site/`, like every hub's. The harbor page's pictures are the game's own
  (`game/trip-<region>.webp`, `places.webp`), so they change with it.
- **The game's card on Home moves** (Sam, 2026-12-31): `hubs/boards/card.js` (by hand; `scene()` in `pages.js` fetches it after
  the page is up) is one unbroken shot on a plain canvas, not the game's engine. The practice, down in the lift, through three
  places on foot, back up, and round again with the next three, starting at the player's own place. In each, Timmy beats its germ
  and the lights come on. It keeps two places' pictures loading at a time, stops off screen, on a hidden tab and on leaving Home, and has a
  pause button, kept on the device (`boards-card-paused`). Paused, with motion off, on Save-Data, or if it fails, the card is a still
  (`game/trip-<region>.webp`). On a phone its words are above the scene, so the tab bar and Timmy's button don't cover them.
- **Opening the game is Timmy catching the ferry** (Sam, 2026-12-31): Play on the card, or on the Harbor page, brings the harbor's water up
  over the page, Captain Juno's ferry comes in, Timmy jumps off the card onto its deck, night falls, and that same boat is the game's
  loading screen, which sails on to Crown Harbor. About 2 seconds. `load.js` draws all of it (`dock()`, `o.board`, its `LEAP`, `LAND`,
  `DUSK`, `NIGHT`, `OFF`), `window.SH_ARCADE.ferry` in `src/boards/pocket/arcade.js` readies and starts it, and `sail()` in `pages.js` ties it
  to the button. A tap or a key goes straight to the game; the browser's Back calls it off. It doesn't play with motion off, before it's
  ready, or for a link straight to `#harbor/play`. **The first version, a lift rocketing Timmy through the clouds to fireworks, "makes no
  sense" (Sam):** whatever opens the game should show why Timmy ends up on that boat.
- The card's pictures are photographed from the built game, so rebake them when a region or the practice changes its look: `card.js`,
  `cardhome.js` and `card.py` in `tools/pocket/bake/` ([README](../../tools/pocket/bake/README.md)).

## Its narration

Since 2027-01-01 (Sam: "Lets go ahead and start narration", then "just leave out deep dive right now"). Each section of **Core**,
and each unit's High-yield box, has its own Kokoro recording on the audio site: 216 in all. Listen gives the open section its own
(`recOf()` and `listenTo()` in `hubs/boards/pages.js`), with Follow along. Deep dive reads in the device's voice. Narration stops at
the end of its section.

**When you change a section's Core text** (`src/boards/units/<unit>/notes.core.html`), record it again in the same pull request; the smoke test
fails and names it until you do. A source marker isn't part of the text, so changing only a citation needs nothing.

```bash
node tools/build-boards.js
python3 tools/narrate.py boards --level plain --lec <section id> --force
node tools/audio/push.mjs boards --only <section id>-plain --wait
```

How words are said, and how to check new ones: [narrate-with-kokoro](../how-to/narrate-with-kokoro.md). Sizes and the plan:
[the task](../tasks/done/2027-01-01-boards-narrate-core.md).

## Before you work on it

- **The game is Crown Harbor** (named 2026-12-28; it replaced Chairside, whose files came out in DP-01), and the hub launches with it. The plan and the build order:
  [docs/boards/game](../../docs/boards/game/README.md). Adding questions needs
  nothing extra for the game ([LEARNING.md](../../docs/boards/game/LEARNING.md)).
- **It has a trailer, and Crown Harbor is in it** (2027-01-02, one video to send the class, not on the site; Sam dropped the separate game trailer): [tools/trailer/inbde](../../tools/trailer/inbde/README.md), with where each
  thing it says about the questions is backed. [The task](../tasks/2027-01-01-inbde-trailers.md).
- **The bank is finished and handed off** ([QB-26](../../docs/boards/bank/reports/QB-26.md), 2026-12-31): 2,540 questions with the [45 launch gaps](../../docs/boards/bank/reports/launch-gaps.md) (2027-01-01), "about 2,500" to students. **No person has read them, so never say one has.** A question
  isn't edited after its last read: `node tools/boards/review-trail.mjs` shows any that was. Its report lists what is open and who has it.
- **The questions were audited and the second questions checked on 2026-12-29**, and the last drafts finished on 2026-12-30: **2,540
  published, none waiting** ([QB-03](../../docs/boards/bank/reports/QB-03.md), less [17 near-repeats](../../docs/boards/bank/reports/near-repeats.md), plus the [14 pilot questions](../../docs/boards/bank/reports/QB-07.md) [47 radiology ones](../../docs/boards/bank/reports/QB-19.md) and [64 in oral pathology](../../docs/boards/bank/reports/QB-20.md) and [linked cases B to H](../../docs/boards/bank/reports/QB-23.md), [professionalism](../../docs/boards/bank/reports/QB-13.md), [pharmacology](../../docs/boards/bank/reports/QB-08.md), [anesthesia](../../docs/boards/bank/reports/QB-09.md), [complex patients](../../docs/boards/bank/reports/QB-12.md), [infection control](../../docs/boards/bank/reports/QB-14.md), [microbiology and immunity](../../docs/boards/bank/reports/QB-11.md), [endodontics](../../docs/boards/bank/reports/QB-15.md), [prosthodontics](../../docs/boards/bank/reports/QB-16.md), [operative](../../docs/boards/bank/reports/QB-17.md), [oral surgery, perio, pediatrics and ortho](../../docs/boards/bank/reports/QB-18.md) and [general pathology](../../docs/boards/bank/reports/QB-10.md) and [anatomy](../../docs/boards/bank/reports/QB-21.md) and [research](../../docs/boards/bank/reports/QB-22.md)). **All 50 standalones and all 25 cases we wanted need their image** ([QB-24](../../docs/boards/bank/reports/QB-24.md)). **The topic map is built**
  ([QB-04](../../docs/boards/bank/reports/QB-04.md)): `node tools/boards/topic-map.mjs --unit <unit>` lists what to write next, and CI
  fails when a published question isn't on it. **The audit's leftovers are closed** ([QB-05](../../docs/boards/bank/reports/QB-05.md)). **The images are
  inventoried** ([QB-06](../../docs/boards/bank/reports/QB-06.md)): `node tools/boards/image-inventory.mjs` lists which image is saved for which question and
  what is missing, and CI fails when a published image question isn't in it. **The pilot is done** ([QB-07](../../docs/boards/bank/reports/QB-07.md)): an image question is tested without its image
  before anyone checks it, and has to be clear 300 px wide. Radiology, oral pathology and linked cases A and B are done, and each chain takes the next brief in [its row](../../docs/boards/bank/BUILD.md#one-chain-per-subject), with fewer review rounds ([REVIEW](../../docs/boards/bank/REVIEW.md)). See
  `docs/boards/reviews/` on the branch (`audit-2026-12-29.md`, `second-questions-2026-12-29.md`,
  [task](../tasks/done/2026-12-29-boards-check-drafts.md)).
- **Any agent can work on it** (Sam, 2026-12-15, using ChatGPT: "Be sure the repo instructions for the boards hub are clear
  for it to use and contribute"; Codex shipped ortho's part A and Chairside before that). Much of `docs/boards/` was written
  for Claude Code. `docs/boards/ANY_AGENT.md` on the branch says what its Claude-specific steps mean for another agent. The
  checking bar stays: code checks, and fresh-context checkers that never saw the drafting. No person reads the
  questions (Sam dropped their spot check, 2026-12-30), so nothing may say one did.
- **How a boards session runs** (Sam, 2026-12-09, [decisions](../decisions.md)): default effort, one boards session at a time (for the bank, since 2026-12-30, [three Claude chains and Codex, each on its own subjects](../../docs/boards/bank/BUILD.md#one-chain-per-subject)),
  a small main context with helper agents drafting and fixing, and the session merges its own PR into `claude/boards-hub`.
  The rules are in `docs/boards/NEXT.md` on the branch ("How a boards session runs"), now a short handoff; what each session
  did is in `docs/boards/HISTORY.md` there. Run `node tools/build-boards.js --check` for current counts.
- **The audit of 2026-12-05 and Sam's answers** ([the task](../tasks/2026-12-05-boards-audit.md), [decisions](../decisions.md)):
  Sam: "launch all at once. yes to all other recomendations", then "launch all 19 at once with chairside". So **the hub
  goes live once, with all 19 units and Chairside** (about 1,200 checked questions; T-12's daily plan and T-14's exam
  blocks with it); boards keeps to **the INBDE's own formats** (multiple choice, 3 to 5 options, one best answer; negatives as
  EXCEPT, NOT, LEAST), with `"itemStyle": "inbde"` in its `core.json`, which exempts it from the site's true/false,
  two-statement, numbered and "which is false" minimums and fails those formats ([build-a-hub](../how-to/build-a-hub.md));
  the exam window is **August to October 2028** (UAB's 2026-27 calendar has D4s take the INBDE from August 3 to October 11),
  and the page stays up indefinitely (Sam, 2027-01-01; through October 2028 before that); **Claude-only** is the standing pipeline. The launch's steps and what's
  left: the task.
- **Where:** branch `claude/boards-hub`, not `main`. Its files: `src/boards/` (the hub's sources and the fact records),
  `tools/boards/` (scripts), `tools/build-boards.js` (writes the hub's content, `hubs/boards/content/*.json`, from
  `src/boards/`: edit the sources, never the JSON), `hubs/boards/index.html` (the engine's settings page, written by hand)
  and `docs/boards/` (plan, decisions, task briefs). Browse them at
  https://github.com/smcmurry6-source/study-hubs/tree/claude/boards-hub/docs/boards
- **Start at** `docs/boards/NEXT.md` on that branch (the handoff), then `docs/boards/DECISIONS.md` (Sam's boards
  decisions) and `docs/boards/PLAN_V2.md` (the plan Sam approved on 2026-10-11).
- **Review of Systems' page comes down with the launch** (Sam, 2026-12-10: "Archive now, page later"): done on this branch
  (2027-01-01, #885). Its tests run on this hub, or on `tools/ci/plain-hub.js`, a made-up ordinary hub.
- **The dashboard already shows it as "Coming soon"** (Sam, 2026-12-10: "You can put and design a coming soon tab for boards to
  fill that space"): an entry in `hubs.js`'s `soon` on `main` (title, "INBDE · about August 2028", what's coming: a goal of 2,500
  questions in the INBDE's style, notes for all 19 units, Chairside, the daily plan and exam blocks), drawn by `renderSoon()` in
  `widget/dash.js`. Keep it true as plans change; the launch PR takes the entry out (the tab hides itself once `boards` is live).
- **Branches and PRs:** branch from `claude/boards-hub` and open the PR into `claude/boards-hub`, never into `main`.
  It merges once its CI is green, without asking (Sam's standing OK, 2026-12-05; a merge commit when it brings `main`
  in); PR #70, the launch, still waits for Sam's "merge".
  A task brief is `docs/boards/tasks/T-NN.md`; touch only the files your brief names.
- **Checks**, on top of the repo's: `node tools/boards/lint-items.mjs` on the item files you changed; every fact id
  you cite exists in `src/boards/facts/`; `node tools/build-boards.js --check` (the content matches its sources, laid out
  as `tools/hub-next/build.mjs` would) and `node tools/ci/boards-plan.test.js` (both run in that branch's CI). A drafts
  preview writes only to a folder: `node tools/build-boards.js --include-drafts --out <dir>`.
- **Content:** questions are written from the fact records in `src/boards/facts/`, in new wording, and every key
  traces to a fact id with a primary source. No released exam items, prep-company questions or textbook text, on top
  of [graded-coursework](../rules/graded-coursework.md).
- **The branch is up to date with `main`** (2026-11-20, `main` at #504 merged in:
  [the task](../tasks/done/2026-11-03-boards-hub-catch-up-with-main.md)), so it has `AGENTS.md`, the vault and the short
  `CLAUDE.md`; its old `AGENTS.md` and `DEPLOY_HISTORY.md` are gone. Bring `main` in again with a merge (never a rebase),
  then rerun `node tools/build-boards.js`; never resolve `hubs/boards/content/` by picking a side (rebuild it).
- **It moves onto the engine before it ships** (Sam, 2026-11-22: "Yes to 2 and 3", 2 being "Should boards move onto the hub
  engine? I recommend yes"; [decisions](../decisions.md)): **[the task](../tasks/done/2026-11-22-boards-onto-the-engine.md)**. The plan is
  `docs/boards/ENGINE_PLAN.md` on the branch (approved 2026-11-22, Chairside kept), built as briefs T-07 to T-17.
  **Since T-07 (2026-11-25, #562) it is a hub on the engine**: `hubs/boards/content/` drawn by `widget/hub.js`, and
  `tools/ci/smoke.js` walks it as one, with the bank lint and `lintBoards` reading `content/`. The units are its
  lectures, grouped by the INBDE's three components and Foundation knowledge, the four units with no home CC (anat,
  physio, micro, gpath; Sam, 2026-11-26: "Group name is okay"; `GROUPS` in `src/boards/config.js`); pharm and medcx are listed as
  coming, since the engine draws Home and Notes only with a lecture, and nothing is published until a unit's items are
  checked. Its Core notes have a recording for each section (`"recBy": "section"`; below). **The exam card without dates is on `main`** (T-09, 2026-11-30): an
  exam in `core.json` without `date` (boards' `inbde`) and `examNote` ("INBDE ~Aug 2028" until 2026-12-05, then an expected window until 2026-12-31, now just "INBDE", which the converter already
  writes) show the note and "Dates aren't announced yet" in place of the countdown, with no check-in, no exam-eve cap and
  no Course timeline, and `hubs.js`'s `"exams": []` with `examNote` reads the note on the dashboard and never archives
  (`widget/hub.js`, `widget/dash.js`, `tools/ci/archive.js`, the smoke test's "an exam with no date yet"). Once `main` is
  merged into the branch, `hubs/boards/index.html`'s `home.when` ("About August 2028 · dates aren't announced yet") repeats
  the card's line: drop it (the inbox). **T-11 is on `main`** (2026-11-30): the engine draws an item's `refs` as source
  chips from `content/facts.json` (the shape the converter writes) and a notes `data-ref` the same way, keeps `fixed` and
  `pin` in the card's order, files `fmt` `not`/`least` with EXCEPT and shows `cue` under the verdict after a miss
  (`node tools/ci/card.js` tests them); `claude/boards-hub` gets it when it next brings `main` in. The wiring is done
  (T-15, 2027-01-01): `hubs.js`, `sw.js` with `facts.json`, the admin page and the dashboard. The unit pictures are
  `widget/hub-art/boards-units.js`, which only the hub loads.
  **Case sets are on `main` since T-10** (2026-11-30, off by default: only a hub whose `core.json` has `cases`
  shows them): the converter's `cases` (`id`, `box`, `stim`, `items`) are what the engine reads, `tools/hub-next/build.mjs`
  checks them (`checkCases()`: 2 to 6 multiple-choice or select-all items, each pointing back, in one case only), and the
  bank's **Cases** set (`widget/case-sets.js`) asks a case's questions in order with no feedback until the last. The regular mock
  draws individual questions. T-14’s case block keeps each patient’s questions together. The `units` field is left for the converter; the engine
  doesn't read it. The format: [build-a-hub](../how-to/build-a-hub.md).
- **T-08's engine settings are on `main`** (2026-11-30, #586, with T-07's shared-tool changes, `buildFrom()` and `firstHub`): `SH_HUB.notes.levels`, `core.json`'s `"hy": false`
  and a question's `sec` with "Practice this section" ([build-a-hub](../how-to/build-a-hub.md)). **The next merge of `main`
  into this branch** switches them on for boards: `notes: { levels: { plain: "Core", full: "Deep dive" } }` in
  `hubs/boards/index.html`, `"hy": false` in the `core.json` `tools/build-boards.js` writes (then no `likelyTopics` key, or
  an empty one, and no `hy` in `notes.json`), and `LIKELY_SKIP` out of `tools/ci/smoke.js` (`"hy": false` does its job;
  `main`'s line reads it), and the converter drops the old app's `<button class="practice" data-practice="...">` from the
  notes, since the engine draws its own button (the box in [the task](../tasks/done/2026-11-22-boards-onto-the-engine.md)).
- **T-14 in the shared engine** (2026-12-14). The next merge of `main` and rebuild picks up the converter's
  `mock.blocks` settings. The default target is 30, at 63 seconds per standalone question or 95 seconds per
  case question. Checked both on the rebuilt branch on 2026-12-14. **The full-length exam is
  built** (2026-12-23): `EXAM` in `src/boards/config.js`, the candidate guide's six sections and the three components' shares,
  drawn by `widget/mock-exam.js`, with
  Mini (250) and Micro (125) at the same pace and proportions (Sam, 2026-12-23). The build leaves it out unless every unit is taught. **A paper takes new cases first, then the ones met
  longest ago** (2026-12-31, [QB-25](../../docs/boards/bank/reports/QB-25.md)). The 132 cases make two Fulls or five Minis with no patient met before; more cases would help most.
  `node tools/boards/exam-forms.mjs` draws papers from recorded seeds and fails when one breaks a rule. `node tools/ci/boards-paths.js` runs the hub on the whole bank, with a heavily practiced
  account and a bank that changes under it. After a change to the picker, the drill, the mock or the game's saves, run both.
- **Crown Harbor is in the hub** (DP-01, 2026-12-23), in place of Chairside. It has its own tab, `#harbor`, a card on Home, and
  `#harbor/play` opens it (since 2026-12-31; the old `#more/arcade/deep-pocket` still leads there). Its source is `src/boards/pocket/`, small files that `node tools/build-boards.js` puts into one
  script (`tools/boards/bundle.cjs`), fetched only when the game opens with its picture sheets (two files each since DP-05), the small pictures (`icons.webp`) and two fonts in
  `hubs/boards/game/`. Its loading screens are `load.js` (opening the game) and `trip.js` (the ride to and from each region; #806, and with `onward.js` in it, the walk between two stops), each a script of its own:

  Check [clinic frame times](../../docs/boards/verify/dp-21/README.md#rendering-performance), rotation during the four-target Storm fight, zoom, the short phone card tray and furnished rooms in both graphics modes when a phone problem is reported ([what was never tried on real phones](../../docs/boards/verify/dp-21/README.md#motion-and-clipping); Sam dropped the phone week, 2027-01-01).

  | Folder | What it holds |
  |---|---|
  | `data/` | 60 instruments, 40 charms, 48 germs, kits, moods, Depths, rooms; what each of the first ten nights teaches and the order instruments are found in (`lessons.js`); `balance.js`, the tuned numbers; and `regions.js`, the only list that ties units to the game |
  | `rules/` | a fight (`fight.js`, with `verbs.js` for instruments and `habits.js` for germs) and a night (`night.js`, `path.js`), as plain data with their own seeded chance; no page, so Node tests them. `tonight.js` packs and checks the one in the save |
  | `save.js`, `server.js` | the one save, on the device and the server; the calls |
  | `learn/` | which questions the sheet can ask, which comes next, and which patients come in by day (`cases.js`) |
  | `world/`, `ui/`, `sound/` | the drawn scenes, the panels, the sound |
  | `day.js` | a patient by day: called in, their questions, Rounds, the goodbye |
  | `main.js`, `act.js`, `arcade.js` | the night, stop by stop; acting out what the rules say happened; the hub's side, which opens and closes it |

  **Gumwood is finished** (DP-05, 2026-12-23) and is the pattern for the other seven regions: [the recipe](../../docs/boards/game/ART_AND_SOUND.md). Who you meet is
  `data/scenes.js`, the story `data/story.js`, how each germ looks and moves `world/looks.js`, the place and its healing `world/gumwood.js`.
  **Enamel Heights is in** (DP-11, 2026-12-24), open after Marlo's three nights, with its own songs, sounds and staged ending since DP-11b (same day). A region after the first has a script of its own (`regions/<id>.js`, built to `game/<id>.js`): "How a region is wired in" in the recipe.
  **The Canals are in** (DP-12, 2026-12-24), open after Dot's three nights, with their own songs, sounds and staged ending, the end of Act 1, since DP-12b (same day).
  **Bridgeworks is in** (DP-13, 2026-12-25), open after Juno's three nights, with its own songs, sounds and staged ending since DP-13b (same day). How a region's germs look is `world/<id>-looks.js`, in the region's own script, since then. Only five color ramps are left (123 to 127).
  **Papilla Meadows is in** (DP-14, 2026-12-25), open after Gus's three nights. It shares older ramps, and has its own songs, sounds and staged ending since DP-14b (same day).
  **Echo Caverns is in** (DP-15, 2026-12-25), open after Fern's three nights, with its own songs, sounds and staged ending, the end of Act 2, since DP-15b (same day). Since DP-15 each region's film is in the region's own script (`world/<id>-film.js`), and Gumwood's frames are fetched with its pictures.
  **The Red Line is in** (DP-16, 2026-12-25), open after Quill's three nights, with its own songs, sounds and staged ending since DP-16b (same day). Its place moves, and a station every third turn is the place's `sprout`. The color ramps are all used since then (123 to 127 were the last).
  **The Night Fair is in** (DP-17, 2026-12-25), open after Nell's three nights, with its own songs, sounds and staged ending since DP-17b (same day). It swaps older ramps, and its stalls are `STALLS` in `rules/night.js`. All eight regions are built. Gumwood is in a script of its own too since then (`regions/gumwood.js`).
  The art is baked by `tools/pocket/bake/` (its README says how). `node tools/pocket/look.js` takes pictures of every move and screen.

  **What Timmy takes down** (DP-10, 2026-12-24): a kit, a befriended germ and a Depth, chosen on tonight's sheet (`ui/pack.js`), worn in the world (`world/wear.js`), with each mood's air (`world/weather.js`). These are in the second script,
  `more.js`, which is fetched once the game is open: `pocket.js` is nearly at its 180 KB, so new game code goes there.
  **What you look back on** (DP-10a, 2026-12-24): the notice board's jobs, the sixty milestones and the almanac are one sheet (`ui/board.js`), and `rules/goals.js` works all of it out from the save. A shelf's id and numbers, a job's id and the order of the germs
  and charms are in people's saves: never change them.

  **The menus and Settings** (2027-01-01): every menu is a place now ([Menus](../../docs/boards/game/ART_AND_SOUND.md)), in a script of its own, `desk.js` (55 of its 64 KB used), fetched with `more.js`. New menu code goes there: `pocket.js` has under
  2 KB left. Settings (`#dp-gear`, `ui/settings.js`) took the question mark's place and holds how to play. A new setting is `save.pref(name, default)` and its name in `erase()` in `save.js`, so starting over keeps it. `save.tips` is the
  switch for anything that explains the game: a tooltip or tutorial checks it. How hard it is: [RULES.md](../../docs/boards/game/RULES.md).

  **Dev mode** (Sam, 2027-01-01): a hidden way to play through the game quickly (every answer right, fights won at once, money, any night, season or hour, 8× speed), in a script of its own, `dev.js` (11 of its 24 KB), that nobody downloads without its code. It is a practice
  of its own on the device: it records no answer, and while it's open the page can only read the database, so **nothing in it reaches the class's numbers, and a new thing the game sends must stay behind `url.dev` too** (the top of `src/boards/pocket/dev.js` says how; `game-play.js --only dev` proves it).
  It is left off the About page, the changelog and the book on purpose. Where it opens and its code aren't written down here: Sam has both. Ask Sam rather than writing either down. New content gets a way to reach it there when it would take a while to get to by playing.

  **The way down is one path** (Sam, 2026-12-30: "Lets exchange the choose your own path for a super cool animated map that only has one path"): `rules/path.js` makes one stop after another and `ui/trail.js` (second script, 68 of its 70 KB used) draws the map.
  A night saved with forks in it is straightened as it's picked up (`straight` in `rules/path.js`). [How it looks](../../docs/boards/game/ART_AND_SOUND.md), [what it did to the numbers](../../docs/boards/game/RULES.md). Don't bring forks back without asking Sam.

  **The guide** (2027-01-01): tips the first time each thing turns up, labels on the small things, and the book in Settings' How to play, in a script of its own, `guide.js` (`ui/coach.js`, `data/guide.js`). Anything new in the game gets a tip at the end of `TIPS` and a page in `TOPICS`: [OPENING.md](../../docs/boards/game/OPENING.md), "The guide".
  **How a new game begins** (DP-10b, 2026-12-24): title, film, repairs, first day, first night, in a third script, `open.js` (`ui/opening.js`, `world/film.js`, `data/opening.js`, `data/firstday.js`): [OPENING.md](../../docs/boards/game/OPENING.md), "As built". The save's
  `best.open` says how far somebody is. A script that drives the game has to get past the title first (`#dp-continue`, then `#dp-hush`).

  **By day** (DP-07, 2026-12-23) the hub's cases are the patients: two a day in the waiting room, nothing said until the last question, then Rounds with the box beside it. All of a
  visit's answers are recorded and paid after its last question, in one change to the save, and the hub's own Cases set shows it as done.
  A case needs a first box line with the sex and age ("Female, 58 years old"): the patient is drawn from it, and `game-data.test.js` fails without one.

  **Its rooms** (DP-08b, 2026-12-23): fourteen at three levels, lawn and wildflowers until they're bought, with no markers (Sam: only the two starting rooms are ever a wreck); what each does is in [CLINIC.md](../../docs/boards/game/CLINIC.md), "Rooms". Words and prices `data/rooms.js`, numbers
  `data/night-rooms.js` and `data/day-rooms.js`, places `world/plan.js`. The Library shows the hub's own notes by section (`learn/notes.js`, `ui/library.js`), so a unit's notes are there as soon as the build has them:
  a section is a `<section>` with an `<h2>`, and `game-bank.test.js` fails if one can't be read. Pictures: `node tools/pocket/look.js <out> rooms`; its test: `game-play.js --only rooms`.

  **It opens in the practice** (DP-08, 2026-12-23), in the season and at the hour it really is ([CLINIC.md](../../docs/boards/game/CLINIC.md), "As built"): `data/seasons.js`, `world/yard.js`. To see
  another day, set `window.DP_WHEN = { day: '2027-07-15', hour: 9.5 }` before or while it runs; `node tools/pocket/look.js <out> seasons firsts home` takes the pictures. Its test keeps the seasons on the
  same days as `seasonOn()` in `widget/place.js`: change one and change the other.

  **Its sound** (DP-06; the music that listens, DP-10c, 2026-12-24): 44 songs and parts and 69 effects, made from code in [`tools/pocket/music/`](../../tools/pocket/music/README.md) and played by `sound/player.js`. The rendered
  files are never committed: they are on the audio site, sent with `node tools/pocket/push.mjs` (`up` in `sound/files.js` says they're there; while it's false the game is silent, with no sound button); `node tools/pocket/sounds.mjs` fetches them back in a session that changes none.
  Sam's play link carries the files itself, and a Season button of its own (`tools/boards/play-switch.js`).

  The question on the sheet is the hub's own card, and an answer goes through `engine.record` once, with `ctx: "game"` (the
  server's name for it is `arcade`) and the confidence. It reads Today's set again before every question and marks it, so
  the game and the Question Bank share it. The save (`boards-pocket-v1`) is written after every action
  and holds the night in progress, so leaving, closing or reloading picks up at the same stop, question or hand (DP-03, DP-04). It goes to the server
  at the end of a night, after building and on leaving, at most every 20 seconds (`migration_v111.sql`); a call that fails does so quietly and
  the save stays on the device. Two devices' saves are put together by the page, in `merge()`, never by the server.
  `migration_v110.sql` (the game id in the arcade's lists) was applied on 2026-12-23. `migration_v111.sql`, the game's server, the same day (Sam: "Merge the
  migration"): its `sh-game` job runs every 5 minutes.
  **Classmates (DP-19, 2026-12-26).** Sam reports v111 pending despite the earlier entry above. No migration in this change. Use `node tools/ci/game-play.js --only classmates` with its made-up server.
  The public layout is only in the packed server copy. Keep the room and item lists in `rules/clinic.js` in order. The weekly night has its own local bookmark, separate from regular nights.
  **Balance (DP-20, 2026-12-27).** Run `node tools/pocket/sim.js --careers` for 20 players over 200 nights each.
  [Results and listening list](../../docs/boards/verify/dp-20/README.md). The private Claude play link was updated 2026-12-30 (with the one-path map); **a change to the game updates it too, once merged**; on it every question the game asks is answered right ([README](../../docs/boards/game/README.md)).
  Checks: `node --test --test-concurrency=1 tools/ci/game-data.test.js tools/ci/game-rules.test.js tools/ci/game-bank.test.js tools/ci/game-save.test.js tools/ci/game-people.test.js tools/ci/game-story.test.js` (about a minute; it plays the balance targets),
  `node tools/release/game.js` (its server on a throwaway database, 10 seconds), after a number changes
  `node tools/pocket/sim.js` (every core, about a minute; the made-up student is `player.js`), and
  `node tools/ci/game-play.js --shots <dir>` (a script plays whole nights at three sizes, and opens every kind of stop and sees patients by day at four, a few minutes; `--only opening`, `ending`, `walk`, `home`, `people`, `stops`, `visits`, `quick`, `longest`, `noWebGL` or `sound`, and `--size 390`, run one part. To see what CI
  sees, run it on Playwright's headless shell, which piles up frames where full Chrome waits, on two cores:
  `CHROMIUM_PATH=/opt/pw-browsers/chromium_headless_shell taskset -c 0,1 node tools/ci/game-play.js`).
- **T-12 in the shared engine** (2026-12-14, #649, [engine task](../tasks/done/2026-11-22-boards-onto-the-engine.md)).
  The converter writes `SRS` and `BUDGET` as `core.json`'s `srs` and `plan`.
  [Settings and checks](../how-to/build-a-hub.md). A game can use `shDrill.set(cb)` and `shDrill.mark(id, correct)`
  to share Today's 12. The day’s set, final reviews and monthly refreshers stay on the device. T-13 restores
  the review steps from answer history and folded item state.
- **Its storage grows with people × items, not with time** (Sam, 2026-11-22, [decisions](../decisions.md); package 3 of
  [the sustainability task](../tasks/2026-11-22-sustainable-for-years.md)): boards stays live indefinitely, and
  keeping every attempt for good the way other hubs do could fill the free database on its own. It keeps each person's
  latest state on each item, daily totals for XP, and recent attempts (about 30 days, for question health and paying once).
  **Built (T-13, `migration_v105.sql`, on `main`; applied 2026-12-01):** one answer path for every hub, and a list,
  `rolling_hubs` (boards alone), whose answers over 30 days old the nightly job folds into `item_state` (a row a person an
  item) and `xp_daily` (a row a person a day), then deletes. Every number stays the same, the answer save still pays a first
  right answer once, and a new phone gets each item's spaced review from the bootstrap's `items`. How it works and what
  reads only the last 30 days: [game-server](../reference/game-server.md); the windows:
  [analytics-retention](../reference/analytics-retention.md). The hub needs nothing of its own for it: the row in
  `rolling_hubs` is already there when its page goes up. If its page ever comes down, it is packed by
  hand first ([the inbox](../tasks/inbox.md)). **No
  narration or Timmy Time recording in this repo** ([no-narration-in-the-repo](../rules/no-narration-in-the-repo.md)).
- **No High Likelihood for now** (Sam, 2026-11-21: "I have no idea so maybe just take it out for now", asked what should rank a
  board exam's topics; [decisions](../decisions.md), [high-likelihood-topics](../rules/high-likelihood-topics.md)): the build writes
  `"likelyTopics": []` into `core.json`, and nothing on the page shows High Likelihood. `tools/ci/smoke.js`'s check for a lecture
  with questions but no topics skips boards (`LIKELY_SKIP`, since T-07; on `main` since 2026-11-30, any hub with `"hy": false`).
- **The open PRs into this branch** (16 from 2026-10-13/14, left open on 2026-11-20 by Sam; their reviews are
  `docs/boards/reviews/session-7.md` and `session-7b.md`) go the way section 6 of `docs/boards/ENGINE_PLAN.md` (on
  `claude/boards-hub`) says: #81, #97, #100 and #102 were closed as replaced by the engine (2026-11-22); #95 and #101 (Chairside) land
  through T-16 and T-17; the other ten are finished as they are and, now that T-07 has landed, merge without a page rebuild
  (#111 changes the old generated page: take the branch's settings page and rebuild). None merges `main` in on its own (the
  inbox line).

Related: [home](../home.md) · [decisions](../decisions.md)
