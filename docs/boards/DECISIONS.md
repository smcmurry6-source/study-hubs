# Boards hub (INBDE): decisions so far

Living record of what Sam decided while this hub is being planned and built. Newest last.

## 2026-10-03

- **Exams**: INBDE (and ADEX, dropped 2026-11-26) roughly **August 2028**; Sam is "not 100%" sure. Sam's class is in D2 now (fall 2026).
  Show dates as approximate ("~Aug 2028") and never let the dashboard auto-archive the hub on a guessed date (the
  dashboard archives at 10 pm on the last date in `exams`). Sam updates the real dates later.
- **Content**: Sam has no question material. We write original questions and notes to the official INBDE (and ADEX, until
  2026-11-26) outlines, fact-checked against public sources (CDC, FDA, ADA, AHA, AAP, AAE, AAOMS, AAPD...). Never copy
  prep-company banks, released exam items or textbook text; this repo is public.
- **Hub** = notes + question bank + one deep game.
- **Website access**: the cloud environment now has full network access (Sam changed it 2026-10-03).
- **Art and audio**: no paid ElevenLabs plan, so no AI-generated art or audio. The game's art is drawn in code
  (canvas / SVG / WebGL), optionally with verified CC0 packs and OFL fonts; sound is synthesized with WebAudio plus
  CC0 sound packs. Radiographs and clinical photos are never AI-made: accurate diagrams or openly licensed real images
  with attribution.
- **Build method**: Sam approved multi-agent workflows for the boards hub ("use workflows").

## What the ~22-month timeline changes

- A long-lived hub, not a one-week cram hub like perio and MSK. Design for steady use over two years.
- Spaced review needs long intervals (e.g. 1/3/7/14/30/60/120 days); the widget's 1/2/4/7-day gaps were tuned for
  hubs that go live a week before an exam. Make it a per-hub option, not a change for every hub.
- Staged releases: v1 is a solid core (some units complete plus the game's first slice); units are added over months,
  lined up where possible with the courses the class is taking.
- Every item records the outline version it was written against (INBDE Domain of Dentistry; the ADEX manual year
  too until 2026-11-26); a yearly re-check catches outline changes.
- The game needs long-term progression (months to years) and seasons or events, not just a single run.
- A countdown to a date two years out isn't motivating; prefer readiness per unit.

## 2026-10-11

- **Plan v2 approved** (`PLAN_V2.md`, after the GPT and Gemini reviews). That includes openly licensed real images
  (radiographs, photos, histology, credited) with code-drawn figures for diagrams, and local-first storage with the
  server as backup.
- **Interim mode: everything runs through Claude** until Sam has time to set up Codex and opencode locally. See
  `NEXT.md` for how to run the plan Claude-only without losing its quality checks.
- **Free and public.** Selling is not being considered for now.
- **Benchmark go** (Sam, 2026-10-11): scale question writing per `bench/REPORT.md`, with its conditions (code checks
  first, two checker passes on high-risk items, every repaired item re-checked). Session 2 started the same day.

## 2026-10-13

- **Codex is connected to the repo** (Sam). Interim mode ends for building and drafting: Codex takes briefs from
  `docs/boards/tasks/T-NN.md` and opens PRs into `claude/boards-hub`; Claude writes the briefs, reviews the PRs and
  keeps the independent checking. Still no OpenRouter key, so the first-pass checker stays a separate Claude subagent.

## 2026-11-22

- **Boards moves onto the hub engine** before it ships (Sam on `main`, `vault/decisions.md`: "Yes to 2 and 3"). The plan,
  `ENGINE_PLAN.md`: **"Sounds good except for getting rid of chairside. I want to keep it."** So the plan is approved as
  recommended (engine changes go to `main`, off by default; `tools/build-boards.js` becomes a converter into
  `hubs/boards/content/`; one answer path with a rolling per-item store for boards; the open PRs as section 6 says), and
  **Chairside stays**: it is built as boards' arcade game on the engine (briefs T-16 and T-17), and #95 and #101 land
  through them.

## 2026-11-26

- **INBDE only** (Sam, in the merging session: **"Lets do inbde only."**). The hub prepares for one exam, the INBDE. ADEX
  is no longer a target: no ADEX exam on Home, no exam tags on units, items or cases (an item's `ov` keeps only `inbde`),
  no exam filter in the bank (dropped from T-09), and the ADEX-only formats and plans (BUILD_SPEC 4.2: `dlmulti`, `rx`,
  `spot`, `facts-adex.md`, the Lab Bench and the Gauntlet's ADEX stations) are dropped. Units tagged INBDE or BOTH are
  simply the hub's units. `research/adex.md` stays as background only. Supersedes the ADEX half of the 2026-10-03 lines
  above.
- **Foundation knowledge** (Sam: **"Group name is okay"**): anat, physio, micro and gpath, the four units with no home CC,
  are a fourth group in Notes, the bank's panel and Home's progress, named "Foundation knowledge" (`config.js` `GROUPS`).

## 2026-12-05

From the audit (`vault/tasks/2026-12-05-boards-audit.md` on `main`), Sam: **"merge, launch all at once. yes to all other recomendations"**.

- **Launch all at once:** the first release goes live with **medcx, pharm and perio together** (notes, questions and cases
  for each), not medcx first. Aim: February 2027, before spring break (March 8); an estimate.
- **INBDE formats only:** multiple choice, 3 to 5 options, one best answer; negatives as EXCEPT, NOT or LEAST in capitals; "which
  statement is true" allowed. `core.json`'s `"itemStyle": "inbde"` (written by the converter) exempts boards from the site's
  true/false, two-statement, numbered and "which is false" minimums, and `tools/ci/smoke.js`'s `inbdeProblems()` fails those
  formats, any other type and fewer than 3 or more than 5 options (on `main`).
- **The exam window:** UAB's 2026-27 calendar has D4s take the INBDE from August 3 to October 11, so the note reads
  **"INBDE · Aug–Oct 2028 (expected)"** (`config.EXAM_NOTE`) and the page stays up through October 2028.
- **Order:** U17 (infection control), U18 (behavioral science, ethics, practice management) and U19 (research,
  biostatistics, community health) come next after the launch, in the spring and summer of 2027 (`BUILD_SPEC.md` 8.3).
- **Pipeline: Claude-only is the standing mode** (`PLAN_V2.md`): code checks first, fresh-context checker agents with the
  adversarial prompt (two passes on high-risk items, stage 4b on every changed item), Sam's 10-item spot check per unit.
- **Chairside after the three units are live** (T-16, T-17), not at launch.
- **Cognitive levels:** at least 20% of each unit's items at level 3 (reasoning), at most 20% at level 1 (the project's
  target; JCNDE publishes no shares; `BUILD_SPEC.md` 4.3).
- **Images:** a license record per real image before U5 and U6 (`BUILD_SPEC.md` 4.8).
- **The ADA's Oral Health Topics** are the coverage map for prevention, materials, infection control and the medical topics
  (`research/ada-oral-health-topics.md`); each key still traces to the primary source the topic page summarizes.
- Still open: the class's spring courses (`BUILD_SPEC.md` 10, question 1).
