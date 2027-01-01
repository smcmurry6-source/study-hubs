---
type: task
status: done
hub: boards
created: 2026-11-22
requested-by: Sam
due:
waiting-on:
agent: Claude Code
pr: https://github.com/smcmurry6-source/study-hubs/pull/532 (the plan), https://github.com/smcmurry6-source/study-hubs/pull/562 (T-07), both merged into claude/boards-hub; https://github.com/smcmurry6-source/study-hubs/pull/586 (T-08, into main), https://github.com/smcmurry6-source/study-hubs/pull/590 (T-10, into main)
---

# Move the boards hub onto the engine

## Goal

Sam, 2026-11-22: **"Yes to 2 and 3"**, 2 being the merging session's question "Should boards move onto the hub engine? I
recommend yes" ([decisions](../../decisions.md)). The boards hub (the INBDE alone since 2026-11-26, live until about October 2028) is built on the
same engine as every hub on `main` (`hubs/boards/content/*.json` drawn by `widget/hub.js`), not as the one page
`tools/build-boards.js` generates today. Then it gets the engine's Home, Notes, Questions and More, the game layer (XP,
crowns, ranks, Timmy, the shop), Ask Timmy, the service worker and every CI check the other hubs have, and fixes to the
engine reach it without a second copy.

## Context

- **Where the work lives:** branch `claude/boards-hub` (draft PR https://github.com/smcmurry6-source/study-hubs/pull/70); its
  briefs, plan and Sam's boards decisions are in `docs/boards/` there (`NEXT.md`, `DECISIONS.md`, `PLAN_V2.md`). Branch from
  it and open PRs into it. Read [the boards hub note](../../hubs/boards.md) first; its rules hold (questions written from the
  fact records in `src/boards/facts/`, every key traced to a primary source, no released exam or prep-company items).
- **What it has today** (`src/boards/` on that branch): units (`units/medcx`, `units/pharm`: Core and Deep notes, a
  blueprint, `unit.js`), the app in parts (`app/`: state, card, notes, bank, readiness plan, mock, home, clinic, boot,
  export), its own CSS and `config.js`, and the fact records. 16 PRs into the branch are still open (the hub note lists them).
- **What the engine has:** [build-a-hub](../../how-to/build-a-hub.md), [the repo map](../../reference/repo-map.md) (the engine's
  four scripts and `tools/hub-next/build.mjs`), [hub-home-page](../../rules/hub-home-page.md),
  [game-server](../../reference/game-server.md).
- **Storage** ([the plan for years](../2026-11-22-sustainable-for-years.md), package 3, Sam's E): boards keeps each person's
  latest state on each item, daily XP totals and about 30 days of attempts, so it grows with people × items, not with time.
  The engine's answer path (`record_answer_v2`) keeps every answer, so this move is where that gets decided.
- **No High Likelihood for now** (2026-11-21) and **no narration or Timmy Time recording in the repo**
  ([no-narration-in-the-repo](../../rules/no-narration-in-the-repo.md)).

## Done when

- [x] **A plan, before any code**, in `docs/boards/ENGINE_PLAN.md` on `claude/boards-hub`, in one PR into that branch:
      how each part of `src/boards/` maps onto the engine (units across two exams, Core and Deep notes, the fact citations,
      the readiness plan, the mock, the clinic, cards), what the engine lacks and would gain for every hub vs. for boards
      only, what `tools/build-boards.js` becomes (a converter into `content/`, or retired), what happens to the 16 open PRs,
      how package 3's storage bound fits the answer path, and the order of the build as task briefs
      (`docs/boards/tasks/T-NN.md`), each one PR. Sam's questions in one message.
- [x] Sam approves the plan (2026-11-22, keeping Chairside).
- [x] The build, brief by brief, into `claude/boards-hub` (the engine's briefs, T-08 to T-14, into `main`: the plan's
      question 1).
- [x] T-08 on `main`: the reading levels' names, High yield off, Practice this section, with T-07's shared-tool changes
      (2026-11-30, #586).
- [x] T-08's boards side, at the next merge of `main` into `claude/boards-hub` (done in #618, 2026-12-05): `notes.levels` (`{ plain: "Core", full:
      "Deep dive" }`) in `hubs/boards/index.html`, `"hy": false` in the converter's `core.json`, `LIKELY_SKIP` out of
      `tools/ci/smoke.js`, the old `data-practice` buttons out of the converted notes, and the brief
      `docs/boards/tasks/T-08.md` marked done ([the hub note](../../hubs/boards.md)).
- [x] `tools/ci/smoke.js` and the bank lint walk boards as an engine hub (its separate walk comes out), and the hub note
      says it's on the engine (T-07, #562; the hub note 2026-11-25).
- [x] [Package 3](../2026-11-22-sustainable-for-years.md)'s box ticked when the storage bound is built (`migration_v105.sql` applied 2026-12-01 at about 08:48 UTC, 2:48 am Central, #595).
- [x] T-12 in the shared engine (2026-12-14). Per-hub review gaps, Today's 12 and readiness, off by default.
- [x] T-12 on the boards branch when it next brings in `main`. Write `SRS` and `BUDGET` from `src/boards/config.js`
      to `core.json` as `srs` and `plan` in `tools/build-boards.js`. Rebuild the index, check Home and the drill,
      and mark the brief done. Keep the shared planner and tests as the source of truth.
- [x] T-14 in the shared engine (2026-12-14). Standalone and case blocks, off by default.
- [x] When `claude/boards-hub` brings in the T-14 engine changes, rebuild with `node tools/build-boards.js`,
      check both block types with the converter's `mock.blocks`, and tick T-14 in the branch handoff.
- [x] T-15 (boards' wiring; done at the launch, 2027-01-01: `sw.js`'s `MORE` list has `facts.json`, and the About page's INBDE Hub entry has the chips and NOT / EXCEPT / LEAST) also brings in what T-11 (#587) left for it: `sw.js` precaches `hubs/boards/content/facts.json` with
      the hub's other content (`HUBS` precaches only core, questions, notes and study), and the About page's entry for
      boards names the source chips under an explanation and in the notes, and "Question types" says EXCEPT / NOT / LEAST
      (nothing live uses them before boards ships, so the About page has no entry yet).

## Log

- 2026-11-22: written by the session handling the merging, from Sam's answer.
- 2026-11-22: the plan, `docs/boards/ENGINE_PLAN.md`, with briefs T-07 to T-17, merged into `claude/boards-hub` (#532).
  Sam: "Sounds good except for getting rid of chairside. I want to keep it." So: engine changes go to `main` in their own
  PRs, off by default; `tools/build-boards.js` becomes a converter into `hubs/boards/content/`; one answer path with a
  rolling per-item store for boards (T-13, with package 3); Chairside is built on the engine (T-16, T-17), with #95 and
  #101 landing through them; #81, #97, #100 and #102 closed as replaced by the engine; the other ten open PRs finished and
  merged as they are. Next: T-07.
- 2026-11-25: **T-07 merged into `claude/boards-hub`** (#562, squash 291153b).
  - `tools/build-boards.js` is a converter: it writes `hubs/boards/content/` (core, questions, notes, study, facts) and lays
    it out through `tools/hub-next/build.mjs`'s new `buildFrom()`.
  - `hubs/boards/index.html` is an engine settings page, and the old app, CSS and shell are gone.
  - `tools/ci/smoke.js` walks boards as an engine hub, `lintBoards` reads `content/`, and `boards` is in `LIKELY_SKIP`.
  - pharm and medcx are listed as coming (the engine can't draw a hub with no lectures), the units are grouped by the
    INBDE's three components, and nothing is published yet.
  - Left: the four foundation units' component (Sam's call), the T-06 brief's `--out` command, and the shared-tool changes
    to bring to `main` (the inbox).
  - Next: T-08 to T-12 and T-14.
- 2026-11-30: **T-09 into `main`** (#585, shared code, off by default): an exam in `core.json` without `date` and the hub's
  `examNote` show the note and "Dates aren't announced yet" on Home in place of the countdown (no check-in, no exam-eve cap,
  no Course timeline without `courseDates`), and `hubs.js`'s `"exams": []` with `examNote` reads the note on the dashboard's
  tab and card; `widget/archive.js` already never archived it (now a test case in `tools/ci/archive.js`). Left: the inbox's
  two lines (boards' `home.when` and NEXT.md on the branch; Ask Timmy's exam facts).
- 2026-11-30: **T-08 into `main`** (#586), off by default, with T-07's shared-tool changes merged by hand (the inbox line):
  - `tools/hub-next/build.mjs`'s `buildFrom()` and a hub with no taught lecture allowed no questions; `tools/ci/smoke.js`'s
    `firstHub` (the one-hub checks take the first hub with questions; the Learn's typed answer check, newer than T-07, too)
    and the SH_EXPORT and Ask Timmy guards; `tools/timmy/test.mjs`'s published hub. `LIKELY_SKIP` and `lintBoards` stay on
    `claude/boards-hub` (boards' own); on `main` the High Likelihood check skips any hub with `"hy": false`.
  - The engine: `SH_HUB.notes.levels` (names and order, a new reader on the first), `core.json`'s `"hy": false` (the build
    writes no `hy` and refuses `likelyTopics`; no High yield button, High likelihood toggle or "Most likely questions"), and
    "Practice this section" for a `<section>` or h2 to h4 with an id that a question's `sec` names (the bank's
    `STATE.ui.qsec`, a removable tag). `tools/ci/smoke.js` walks a fixture made from Review of Systems with all three on,
    and checks the button on any hub that has one; Review of Systems drew the same as on `main` on all 10 screens checked.
  - Left: the boards side (the box above).
- 2026-11-30: **T-11 into `main`** (#587), off by default (source chips from `refs` and the notes' `data-ref` with
  `content/facts.json`; the card's `fixed`, `pin`, NOT/LEAST and `cue` after a miss; Ask Timmy reads `fixed` and `pin`; the
  answer keys unchanged, tested). Its new check is `node tools/ci/card.js`. Left for T-15: the box above.
- 2026-11-30: **T-10 (case sets) into `main`** (#590), off by default: a hub shows them only with `cases` in its
  `core.json`, and none on `main` has any.
  - A case's question shows the case's box and "Same patient · n of m" on any card (`pboxHTML` in `widget/hub-bank.js`).
  - The bank's **Cases** set (`#questions/cases`, `widget/case-sets.js` + `.css`) asks a case's questions in order with no
    feedback, keeps each pick and where you are (`STATE.cases`), and records every answer at Finish (`ctx` `case`, one
    answered event each). Then the score and the questions in order with their explanations; a done case can be reviewed
    (records nothing) or done again.
  - On a phone the box folds to one line from question 2, and the filter panel is off while a case is open (#81's
    1,300 px).
  - Also: `checkCases()` in `tools/hub-next/build.mjs`, the box in Ask Timmy's context (`withCaseBox`), question health
    leaves held cards alone, and `tools/ci/smoke.js` walks a case (a made-up one on the first hub until a hub has its own).
  - Left: ticking T-10 in `docs/boards/` on `claude/boards-hub` (the inbox). Next: T-14 (mock case blocks) can start.
- 2026-11-30: **T-13 into `main`** (#593, the database; package 3 of [the plan for years](../2026-11-22-sustainable-for-years.md)):
  `migration_v105.sql`, the rolling answer store (`rolling_hubs` with boards, `item_state`, `xp_daily`, the nightly fold),
  and `widget/v3.js` starting a question's spaced review from the server's `items`. One change from the brief: the answer
  save reads `item_state` and doesn't write it on every answer (the nightly fold writes it), so an answer costs nothing more
  and nothing has to be kept in step; [game-server](../../reference/game-server.md) says how. Package 3's box above is ticked: the
  migration was applied 2026-12-01 at about 08:48 UTC, 2:48 am Central (#595). Left: the inbox's lines (T-13 on the branch's NEXT.md, `get_my_answers` for a rolling hub,
  boards' recap and pack when its page comes down).

- 2026-12-14. T-12 uses the planner from #111 in `widget/plan.js`. Home opens the existing drill with a fixed
  daily set. The new test exercises both the made-up plan hub and Review of Systems. Merged to `main` in #649. The After merge workflow passed.
- 2026-12-14. T-14 adds timed blocks in the mock. `tools/ci/mock-blocks.js` checks the countdown, complete
  cases, held feedback, reloads, submission, saved review and the regular mock on desktop and phone.

## Outcome

Done with the launch, 2027-01-01 ([#70](https://github.com/smcmurry6-source/study-hubs/pull/70)). The INBDE Hub runs on the shared engine, built from `src/boards/` by
`tools/build-boards.js`. Chairside (T-16, T-17) was replaced by [Crown Harbor](../2026-12-23-boards-game-deep-pocket.md). Left, in [the inbox](../inbox.md): `get_my_answers` for a rolling hub, and the recap when
the page comes down.

Related: [the boards hub](../../hubs/boards.md) · [build-a-hub](../../how-to/build-a-hub.md) ·
[the plan for years](../2026-11-22-sustainable-for-years.md) · [decisions](../../decisions.md)
