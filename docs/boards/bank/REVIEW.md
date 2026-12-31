# One batch from a gap to a checked question

Use [ANY_AGENT](../ANY_AGENT.md) for tool differences and [T-21](../tasks/T-21.md) for unit work.
Read the relevant sections of `BUILD_SPEC.md` (3.1, 4, 5 and 8) and the unit's open list in [NEXT](../NEXT.md).
Use the current INBDE-only formats and Crown Harbor rules where old briefs refer to earlier plans.

## Reserve the work

1. Read the last handoff. Search the current branch, open PRs and `tools/question-ids/boards.txt` for collisions.
   Keep retired IDs retired. Never assign a draft's ID to a different question. List the exact batch IDs in the report.
2. Take the decision from the [topic map](TOPICS.md) and describe it before writing. Record its row, the concept, prior examples, what new finding changes the choice,
   primary CC and FK, level, section, sources, case or image, and the tempting error. Use secondary tags only when justified.
   Reject a variant if the student can answer by remembering the previous wording. A later question in a case must
   remain answerable after a miss and must not reveal the earlier key.
3. Work in `src/boards/units/<unit>/` (`blueprint.json`, `notes.core.html`, `notes.deep.html`, `items.js`)
   and [fact records](../../../src/boards/facts/README.md). Reuse verified facts. Check current primary sources for
   new claims, dates and exceptions. Run `node tools/boards/check-quotes.mjs --fact <id>` for changed facts and the
   full quote check for Part A. Trace a correction to every affected note, item and draft. Document blocked sources.
   Keep unsupported items out of the build. Write original questions. Never copy prep material, recalled exam items or coursework.
4. Use one best answer, 3–5 choices, a reason for every choice, a short cue and fact IDs.
   Don't put a paper's authors in a stem: students can't know them. When a cited fact has `stem_names` and every source gives
   the same answer, say why in the item's `unnamed` ([fact records](../../../src/boards/facts/README.md)).
   Choices on a number scale stay in order, so vary where the answer falls: put it first or last about half the time by choosing
   the wrong numbers ([QB-05](reports/QB-05.md#how-often-guessing-works) found 95 of 120 in the middle).
   Use EXCEPT, NOT or LEAST for negatives. Check each unit after changes for at most 20% level 1 and at least
   20% level 3. Inspect near duplicates, answer giveaways and implausible distractors. Keep new items and cases
   `checked: null` until the independent checks pass.

## Independent checks

Use the real unit slug, reserved IDs and a **new** output folder per round. This example expects the shell variables
`unit`, `ids` (comma-separated) and `out` to be set. Use the shared-case instructions in NEXT for cross-unit sets.

```sh
node tools/boards/lint-items.mjs --unit "$unit"
node tools/build-boards.js --unit "$unit"
node tools/boards/check-items.mjs --prepare --unit "$unit" --ids "$ids" --passes 2 --out "$out"
```

- **A batch gets one check, one audit, one round of fixes and one fresh read of what changed** (Sam, 2026-12-30: the
  rounds cost more than they found). The order:
  1. The check above (`--passes 2`: a second pass on high-risk items only).
  2. Fix what it finds. Don't send those fixes to new checkers: the audit reads them.
  3. The [batch audit](#the-batch-audit), once, on the whole batch.
  4. Fix what it finds. That is the last rewrite.
  5. One fresh reader checks only the questions the audit's findings changed (`--passes 1`, a new folder).
- **Don't touch a question after its last read, not even to polish it.** 47 published questions had been reworded that way before [QB-26](reports/QB-26.md#what-the-reviewers-found) caught them. If one has to change, it goes to a reader again.
  Before you publish, run `node tools/boards/review-trail.mjs`: "Stem, a choice or the key reworded since" and "No reading saved" both have to be 0. `--list` names the questions.
- **No further rounds.** A question the last read still faults on its key, a source or a second defensible answer is
  dropped and its ID retired. A finding that it's only guessable or awkwardly worded goes in the batch report, and the
  question is published. Recheck a case's other questions only when one of them changed or was dropped.
- Regenerate stale prompts if an item, cited fact or case changed before its read. Each fresh checker gets only its own
  `prompt-*.md` and writes its own verdicts. Keep the evidence. Collect with
  `node tools/boards/check-items.mjs --collect "$out"`. Inspect issues and factual disagreements before assigning
  `checked`. A clean lint or an empty verdict folder cannot establish correctness.
- **An image question's checkers get the image.** The batch names the file and says to open it. (Before QB-07 they never did.) To check two units in one
  batch, pass `--items` a file that joins them, like `docs/boards/verify/qb-07-items.cjs`.
- **Use few helpers with more in each.** Starting one costs about 100,000 tokens however little it reads. Give a checker 10 to 14 questions,
  write its prompt file before you start it, and give it its own scratch folder.
  For one or two changed questions, go back to a helper that is still running and has never seen them or their answers.
- If fresh checkers are unavailable, save the prompts and unchecked drafts, mark the report pending and leave
  the precise collection step for the next session. A writer never signs off their own draft.
- For accepted work record `checked` with date, reviewer and round as specified in ANY_AGENT. Check that the
  expected items appear in the built bank, unresolved drafts are absent and case links work both ways.

## The batch audit

The check above isn't enough by itself. On December 29, 2026 a full reread of 1,203 questions that had
passed them found problems in 199 (17%), 24 of them serious ([audit](../reviews/audit-2026-12-29.md)). So every batch gets
one more read after its check and before it is published:

- A fresh reviewer who saw no earlier verdict reads each question the way the audit did: stem, choices, explanation,
  every why, cue, case and tags, against the cited facts. For an image item, give the reviewer the image.
- Ask first: **could a student answer this without knowing the material?** That was the most common flaw.
  Look for a right answer that is the only responsible act among careless ones. At least two wrong choices should do the job, but wrongly (`b-rad-0207`).
  Read the stem for the same thing: if it states both rules, or the finding that a choice then names, ask for the step it doesn't hand over (`b-rad-0214`).
  Check that the stem doesn't rule a choice out by itself (`b-rad-0226`), that every choice deals with the finding asked about (`b-rad-0225`)
  and that no telling word is shared by the stem and the right answer alone (`b-rad-0223`).
  A question that is only a logic puzzle fails this too: it must need a fact from dentistry (`b-rad-0241`).
- Never name a choice by its place ("the third choice"): the page shuffles them. Name what it says. `lint-items.mjs` fails on it.
  Choices in test terms ("higher sensitivity and lower specificity") give less away than choices in plain effects.
- Fix every finding about the key, a source or a second defensible answer. Fix a guessability or wording finding when
  the fix is plain, or note it. Changed questions get the one fresh read above. Never audit a batch a second time.
- Record findings per ten questions in the batch report.

## Images and cases

Use the [image record rules](../../../src/boards/images/README.md) and [T-22](../tasks/T-22.md).
Real diagnostic films and photos require a directly verified permitted license, de-identification, neutral labels,
useful alt text and credit. Never fabricate clinical images. Use the [diagram process](../../../vault/rules/diagram-review.md)
for original diagrams. Keep a source, rights record and intended finding for every asset.

**Interpretation test.** A fresh reviewer identifies the finding from the asset and explains how it changes the answer.
Hide it and check whether the text alone gives the answer away. If so, keep it out of the interpretation count.
**Do this once on every image question, on the first draft:** two fresh readers get the text without the image. It passes when neither
can settle it and neither is over 65% sure. On December 30, 2026 only 4 of our 27 did ([QB-06](reports/QB-06.md)). The usual cause is a text that describes
what the image should show ("wipes off", "different place every week", "a broad dark band"). Say where to look, never what is there.
**Run it right after drafting**, before the checkers. A question that fails gets one rewrite and one rerun. One that still fails
is published as long as its answer holds, noted in the report and left out of the image count:
`node tools/boards/hidden.mjs --prepare --ids "$ids" --out docs/boards/verify/<batch>-h1`, one fresh reader per prompt, then `--score` the same folder.
In QB-07 only 4 of 13 first drafts passed, and 13 of 13 did after rewriting. What worked:

- Pair a **reading** with what it **leads to** in every choice ("smooth and spread apart: biopsy before treatment"), each one plausible for this patient. When the finding is plain to see, leave it out of the choices and give only what it leads to. Otherwise a student can match the words to the picture
  without knowing what it means (`b-rad-0194`).
- Ask **which side, which surface or how far**. The words can't give those away.
- Take out "look inside the root" when only one choice is inside the root. Point to the area, the same for every choice.
- Make every wrong choice something the patient could have. One choice nobody would pick makes the others easier, and so does a 3-to-1 split where the odd one out is right.
- When size decides the answer, give a scale to measure against ("the canine roots are about 32 mm apart"), never the size. Stating the size took one question from 55% to 87% (`b-rad-0201`).
- Drop an image that needs a second warning about what else is on it (`b-rad-0204`).
- **Use an image only when its article names the finding.** A normal spot can look like the finding even to a blind reader who names it unprompted (`b-rad-0248`, dropped).
- **Drop the image the first time a reader doubts what it shows.** Better wording can't fix a picture. QB-07 kept `b-rad-0195` for four rounds and dropped it anyway.

Then record the result under `inUse` in `src/boards/image-inventory.json`, take the image off `reserved`, and run `node tools/boards/image-inventory.mjs`: CI fails otherwise.
Keep each saved image's `limits`: they say what its question must state and which wrong choices it can't rule out.
**A new image** gets a blind read first: a fresh reader writes what they see before being told. Drop it when they miss the finding and it stays doubtful once shown,
when something else on it stands out more, or when it can't be read at 300 px wide. Look with `node tools/boards/find-images.mjs`.
**A phone draws an image 300 px wide** in a question and 266 px in a patient's box, and a photo has no tap to enlarge, so the finding has to be clear at that size.
`node tools/boards/look.js --ids "$ids" --out <scratch folder>` photographs each question in study, a timed section and Crown Harbor, on a phone and a laptop
(`--content` takes a build with drafts).
Check legibility at that size, plus left/right markers, tooth numbering, credit text and accessibility.
A linked image may serve several items. Count the patient once. Run `node tools/ci/boards-images.test.js` and
`node tools/boards/check-image-licenses.mjs` for the relevant IDs. Carry credits through to T-15.

**Case assignments** (four decisions each, one coherent history, several disciplines). Use the available evidence to
choose each patient. Substitute an equivalent decision and document the change when a suitable licensed asset is unavailable.

| Case | Home | Evidence | Four decisions to plan |
|---|---|---|---|
| A | endo | Periapical film and test results | Clarify complaint, localize, interpret findings, select next care |
| B | medcx | Medication record and clinical image | Reconcile conflicting histories, interpret lesion, assess risk, communicate referral |
| C | pros | Radiograph and periodontal chart | Assess support, compare plans, sequence care, discuss maintenance |
| D | perio | Chart and bone levels | Interpret pattern, assess modifiers, select treatment, reevaluate |
| E | opath | Mucosal photo | Describe lesion, narrow differential, decide urgency, document follow-up |
| F | peds | Developmental film | Assess development, identify risk, choose prevention, communicate with guardian |
| G | oms | Panoramic film | Locate anatomy, assess difficulty, judge scope, plan follow-up |
| H | oper | Bitewings and risk history | Judge image quality, interpret extent, weigh evidence, schedule reassessment |

## Size check

Run from the repo root. Use an empty scratch directory outside the hub for the second command.

```sh
node tools/build-boards.js --check
node tools/build-boards.js --include-drafts --out ../boards-bank-size-preview
```

Then see the space left today and at the goal: `node tools/boards/bank-size.mjs --notes-pct 10`. Before changing how the build
writes content, note the commit, and afterwards run `node tools/boards/bank-size.mjs --compare <commit>` ([QB-02](reports/QB-02.md)).

At `eacaec4` the checked build used 1,228,418 bytes. The local all-drafts measurement failed at 1,558,221,
58,221 over the content limit then, 1,500,000 bytes. It is 2,200,000 since QB-02, and 80,000 for `core.json`. The builder sums separately gzipped content files. Measure image and
game transfers separately. Check the actual current limit and repeat after every batch. Never edit generated files
or disable the size check to make a batch pass.

## Integration

- Run `node tools/ci/mock-exam.js` and `node tools/ci/mock-blocks.js`. Exercise repeated draws with recorded seeds
  in a test harness. Verify 300/200, 150/100 and 75/50 standalone/case questions, timing, full cases in order,
  unique IDs per paper and the existing two-question clinical mix tolerance. Report FK spread separately.
  Compare repeats on consecutive papers with the available pool. Do not promise five fresh papers from 525 case items.
- `node tools/boards/exam-forms.mjs --seeds 40 --papers 8` draws those papers and prints every table, and `node tools/ci/boards-paths.js`
  runs the study, review, exam, game and changed-bank paths below ([QB-25](reports/QB-25.md)). Both are in CI, the first with fewer seeds.
- Run `node tools/ci/cases.js`, `node tools/ci/plan.test.js` and `node tools/ci/game-bank.test.js`.
  Try a new item, a case and a retired ID with a saved game. Verify daily review, no early case feedback,
  one recorded answer per choice, source links, resume, phone and desktop layouts and cache refresh.
  Use fixtures and the repo's isolated tests. Keep the live database untouched.
- For a dentist or faculty reader, `node tools/boards/reader-packet.js --ids "$ids" --out <file>.pdf` prints one question to a page with its image,
  then the answer. Send the file. Never commit it.
- Don't prepare spot-check sheets for Sam: Sam dropped the spot check (2026-12-30). No person reads the questions, so
  never say or imply one did. Do not claim equivalence to Bootcamp or predict passing from practice scores.

## Finish a batch

Rebuild with `node tools/build-boards.js` after source edits. Commit the generated changes alongside their sources.
Run the checks below and the brief's extra checks. Run smoke once when Playwright and Chromium are available.
Record warnings, failures and unavailable checks separately.

```sh
node tools/boards/lint-items.mjs
node tools/build-boards.js --check
node tools/ci/boards-plan.test.js
node tools/ci/syntax.js
node tools/ci/vault.js
node tools/ci/smoke.js
```

Put each published question's ID on its row of the [topic map](TOPICS.md#using-it), and take a retired one off, or CI fails:
`node --test tools/boards/topic-map.test.mjs`.
Add what the batch cost to the table in [QB-07](reports/QB-07.md#what-a-batch-costs), so the estimate for the rest improves.

Write back to [BUILD](BUILD.md), the batch report, [HISTORY](../HISTORY.md), [NEXT](../NEXT.md) and the
[hub note](../../../vault/hubs/boards.md). Update the [vault task](../../../vault/tasks/2026-12-29-boards-bank.md)
and relevant open lists, record Sam's decisions and leave unresolved work visible. Attach screenshots when students
will see a difference. Follow the repo PR template and [Boards merge rules](../ANY_AGENT.md).
