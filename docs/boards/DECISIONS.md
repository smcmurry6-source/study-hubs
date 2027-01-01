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

From the audit (`vault/tasks/2026-12-05-boards-audit.md` on `main`), Sam: **"merge, launch all at once. yes to all other recomendations"**,
then, the same afternoon: **"merge, and push the boards work to a second branch. launch all 19 at once with chairside"**.

- **One launch with everything:** the hub goes live once, with **all 19 units** (notes, and the questions and cases of
  `BUILD_SPEC.md` 3.1's sizes: about 1,200, every one checked) **and Chairside** (T-16, T-17, on T-12's daily plan, with
  T-14's exam blocks). The first reading, medcx, pharm and perio first, is replaced. An estimate: about 25M tokens of work
  (±30%), so a launch around March 2027 if boards gets about half the weekly budget (`BUILD_SPEC.md` 8.3).
- **INBDE formats only:** multiple choice, 3 to 5 options, one best answer; negatives as EXCEPT, NOT or LEAST in capitals; "which
  statement is true" allowed. `core.json`'s `"itemStyle": "inbde"` (written by the converter) exempts boards from the site's
  true/false, two-statement, numbered and "which is false" minimums, and `tools/ci/smoke.js`'s `inbdeProblems()` fails those
  formats, any other type and fewer than 3 or more than 5 options (on `main`).
- **The exam window:** UAB's 2026-27 calendar has D4s take the INBDE from August 3 to October 11, so the note reads
  **"INBDE · Aug–Oct 2028 (expected)"** (`config.EXAM_NOTE`) and the page stays up through October 2028.
  **Since 2026-12-31 it reads "INBDE" with no date** (Sam: "lets just take out the estimated date").
- **Order:** no longer matters to students; units whose facts exist are built first (`tasks/T-21.md`). (The first
  answer moved U17-U19 up to the spring of 2027; the single launch replaced it.)
- **Pipeline: Claude-only is the standing mode** (`PLAN_V2.md`): code checks first, fresh-context checker agents with the
  adversarial prompt (two passes on high-risk items, stage 4b on every changed item), Sam's 10-item spot check per unit.
- **Chairside at launch** (replacing "after the three units are live").
- **Cognitive levels:** at least 20% of each unit's items at level 3 (reasoning), at most 20% at level 1 (the project's
  target; JCNDE publishes no shares; `BUILD_SPEC.md` 4.3).
- **Images:** a license record per real image before opath and rad are written (`BUILD_SPEC.md` 4.8).
- **The ADA's Oral Health Topics** are the coverage map for prevention, materials, infection control and the medical topics
  (`research/ada-oral-health-topics.md`); each key still traces to the primary source the topic page summarizes.
- Dropped: the class's spring courses (`BUILD_SPEC.md` 10, question 1): with one release, the build order changes
  nothing students get.
- **A standing OK to merge into `claude/boards-hub`** (Sam: "Standing merge is good"): a PR into this branch merges when
  its CI is green, without asking (Session 7b's per-PR OK is lifted). Use a merge commit for a PR that brings `main` in,
  so the next merge of `main` finds the right base. `main`, and PR #70 (the launch), still need Sam's "merge".

## 2026-12-06

- **The AAE Treatment Standards executive summary is a source of its own** (the orchestrating session, for facts round 2,
  `verify/facts-r2/README.md`): Sam saved the 2019 Executive Summary, not the full Treatment Standards, so it is its own key,
  `aae-treatment-standards-summary-2019`, and EN-86 to EN-88 and EN-91 cite it. A claim citing it says only what the summary's
  own words say; where the summary says less than the record set out to (the full Standards' detail), the record is
  `partial` and its `conditions` say what is missing. `aae-retreatment-2019` (the full document) stays in `sources.json`,
  unused, for whoever saves it.

## 2026-12-09

- **How boards sessions run** (Sam, asked "Is the plan and these sessions token efficient?", then: **"Make those
  changes"**): boards sessions run at **default effort**, **one at a time**, with a **small main context** (helper agents
  draft and fix a case or about 10 items each; no big file read whole), and **each session merges its own PR** into
  `claude/boards-hub` when CI is green, with no orchestrating session. `NEXT.md` was cut to a short handoff and its history
  moved to `HISTORY.md`. The March 2027 estimate is withdrawn until a unit is measured under these rules (`BUILD_SPEC.md`
  8.3). The rules: `NEXT.md`, "How a boards session runs".

## 2026-12-15

- **Any agent can draft and check** (Sam: "Im using chatgpt astra 6.3 to work on the boards hub. Be sure the repo
  instructions for the boards hub are clear for it to use and contribute"). The 2026-12-05 pipeline holds for whoever
  drafts: code checks first, fresh-context checkers that never saw the drafting (two passes on high-risk items, stage 4b on
  every changed item), and Sam's 10-item spot check. A checker from another model family than the drafter is welcome
  (`PLAN_V2.md` item 1). How a non-Claude agent does each step: `ANY_AGENT.md`.

## 2026-12-16

- **Ask Timmy reads one unit first on boards** (Sam: "Your recommendation is good", on #658, after the INBDE's Oral Health
  Management group of nine units reached about 103k tokens of first-read prompt, over the 95k cap below Haiku's 100k price
  step): `core.json`'s `timmyParts: "lecture"`; he still falls back to the whole content. `vault/reference/ask-timmy.md`.

## 2026-12-18

- Sam chose “Use a 1.5 MB gzip budget” when Microbiology Part B reached the old raw limit. Measure each content file separately and sum the sizes. Keep the existing downloads and separate game budget.

## 2026-12-22

- **Oral pathology grows to 86 questions.** The blueprint had no item on tobacco and alcohol as cancer risks or on the oral
  cancer screening exam, and the session proposed swapping out two smaller ones. Sam: "You can add those questions without
  removing any".
- **Oral pathology grows to 87, and one key changes.** Asked about a question on where oral melanoma usually appears, and about
  biopsy or referral being the answer to five questions, Sam: "You can add the oral melanoma question and the biopsy or
  referral change". The melanoma question is added with nothing taken out; the last item of `c-opath-0009` gets another key.

## 2026-12-21

- Sam requested Endodontics to 72, Anesthesia to 36 and Professionalism to 72 in one session with independent review and separate unit checkpoints.

## 2026-12-26

- Sam approved DP-19b, asked for a closer match to Timmy’s existing collections after the first contact sheets,
  and held v112 for the Boards launch. The PR goes only to `claude/boards-hub`.

## 2026-12-29

- Sam requested the game’s dialogue boxes, character sounds and action effects in the private Crown Harbor showcase.

- Sam asked for the [question bank plan](bank/README.md) to follow Crown Harbor's format so any agent can work
  through it. The proposed counts are planning estimates. The launch remains a separate decision.

- **The bank plan's direction** (Sam, asked for a review of that plan; [revised plan](bank/README.md)):
  - Size and shape: "I want to aim closer to 2,500 and also be closer to bootcamps estimates. It doesnt have to be exact, but it
    seems like they have a good feel for the test given their positive feedback". Only Bootcamp's counts are used.
  - "Dont take questions out to reach the estimates unless they are not good questions or not needed/out of scope".
  - "Lets still plan things as if they wont change and we can adjust in the future. For now, lets just make the best possible
    questions that we can", about the outline changes the JCNDE has scheduled.
  - On making room for more questions: "make sure you're not deleting anything super important". QB-02 shrinks or defers
    loading, and asks before deleting content.
  - The launch: "I want to launch once like all the questions are ready". One launch with the whole bank (about 2,500) and the
    game, with no early launch and no waves. This replaces the 1,200-question launch size of 2026-12-05.
  - "Dont worry about any information of my past courses": the [topic map](bank/TOPICS.md) uses the exam's own documents.
- **The content limit goes from 1.5 MB to 2.2 MB** for about 2,500 questions, loading everything as before, with a second limit of
  80,000 bytes on `core.json`, the file Home waits for (Sam, on [QB-02's options](bank/reports/QB-02.md): "Your recommendations
  sound good"). This replaces the 1.5 MB budget of 2026-12-18.
- **Bank sessions launch each other** (Sam: "From 03 onward, lets have each session launch the next", at the same model and high
  effort, "upon merge"). How, and when to stop: [the hand-off](bank/BUILD.md#the-hand-off).
- **Near-repeats may come out, and choices may be reordered where their order means nothing** (Sam: "Go with your recommendation on
  answer order. Near repeats can be removed"). [What was done](bank/reports/near-repeats.md).
- **Crown Harbor's way down is one path, on an animated map** (Sam, 2026-12-30: "Lets exchange the choose your own path for a super cool animated map that only has one path"). This replaces the forks, and DP-20's advice to keep them.
  [What it did to the numbers](game/RULES.md).
- **Night pay on the one path goes back to what it was** (Sam, 2026-12-30: "don't keep the extra 10 to 14%. Bring night pay back to what it was before"). The boss pays $40 instead of $100 on a night with a
  peddler ([RULES.md](game/RULES.md), "One path").
- **Codex may write QB-13 while the Claude chain carries on** (Sam, 2026-12-30: "Yes, do all three", to changing the one-session rule). This narrows
  the 2026-12-09 rule for the bank only: [one chain per agent](bank/BUILD.md#one-chain-per-subject) (since later that day, one chain per subject: three Claude chains and Codex).
- **No person reads the questions** (Sam, 2026-12-30): the checkpoint at 2,000 and the ten-per-unit spot check are both
  dropped ("Drop it too"). This replaces the spot check above. The automated checks are the whole review.
- **Students see it as the INBDE Hub** (Sam, 2026-12-31: "Lets change boards hub to INBDE Hub"; "INDBE" in the message, read as a typo). "INBDE" is the short form. The id, folder, address, branch and
  saved progress stay `boards`, and so does "boards hub" in notes for agents. The live dashboard's Coming soon card keeps
  its old name and count until the launch (Sam, 2026-12-31: "Leave it for the launch").

## 2027-01-01

- **No phone week** (Sam: "Im not doing phone week"). DP-21 is closed and the launch doesn't wait for it. The checks that need real
  phones are listed in `verify/dp-21/README.md` and were not done.
- **45 more questions before the launch** (Sam: "Go ahead and do the 45 questions"), one for each plain, untested decision on the
  topic map: `bank/reports/launch-gaps.md`.
- **The database backup goes to Google Drive**, in a private folder of Sam's (`vault/how-to/back-up-the-database.md`).
