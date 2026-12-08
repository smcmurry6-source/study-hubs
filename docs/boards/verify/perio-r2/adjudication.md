# perio stage 4b, round 1: adjudication (T-19, 2026-12-08)

The first fresh re-check of every perio item that changed in [stage 5](../perio-r1/adjudication.md), Claude-only: each
checker was a fresh Claude agent with `docs/boards/checker-prompt.md`, its own scratch folder, only its batch (the
items, their case boxes and their cited fact records) and an instruction to touch nothing else. The batches were made
by `node tools/boards/check-items.mjs --unit perio --ids <the 50 items> --passes 1 --prepare` (run twice: this folder
and `second/`), so every item had two independent readers. The tool adds each item's case-set siblings, so the 50 are
the 35 items fixed in stage 5, the four whose case boxes changed (0105, 0106, 0109, 0130) and the rest of their case
sets. `summary.json` in each folder is the tool's `--collect` output: 37 pass and 13 fix in this folder, 40 pass and
10 fix in `second/`, no reject.

The rule (`BUILD_SPEC.md`'s stage 4b: "pass, else one more fix round, else the item is dropped", as medcx applied it in
`../medcx-r2/`): an item flagged here gets its one fix round and one more fresh check
([round 2](../perio-r3/adjudication.md)); an item whose round-2 flag holds up is dropped and its id retired in
`tools/question-ids/boards.txt`.

## Passed both passes

b-perio-0101, 0102, 0104, 0105, 0106, 0108, 0111, 0112, 0113, 0114, 0115, 0116, 0118, 0119, 0120, 0122, 0123, 0125,
0126, 0128, 0129, 0130, 0131, 0132, 0134, 0137, 0140, 0149, 0150, 0151, 0154, 0156 and 0159 (33). b-perio-0123,
0125 and 0126 go through round 2 anyway: their case box (c-perio-0007) gained the BMI line for 0124's fix.

## Flagged: 17 items, all fixed

Every medium or high issue was adjudicated and upheld; the fixes are commit 65b1484. "Pass 1" is this folder,
"pass 2" is `second/`. Items marked "first flag" passed stage 4 and were not changed in stage 5 (case siblings).

| Item | Passes | Flag (worst) | Fix |
|---|---|---|---|
| b-perio-0103 (first flag) | fix / pass | M giveaway: two "Generalized" options, so both fall to logic | Stem judges the whole statement; two Localized and two Generalized, each distractor with a reason that is wrong for her |
| b-perio-0107 | pass / fix | M giveaway: the explanation and cue named stage IV, 0105's key | The stage IV guideline is said to use the same endpoints "at every stage"; the cue no longer names a stage |
| b-perio-0109 (first flag) | fix / pass | M giveaway: two "Localized" options | As 0103: two and two, the new Generalized distractor counting teeth already lost (a staging criterion, PS-4) |
| b-perio-0110 (first flag) | fix / pass | M rationale: "pain absent" against a box that says "very sore" | The explanation says the necrotizing triad is incomplete: pain alone does not make a lesion necrotizing |
| b-perio-0117 | pass / fix | M giveaway: the key the only option describing a deterioration | Every distractor is a change too: a new dry 4 mm pocket, the tooth 30 pocket now 7 mm (PT-4), new recession |
| b-perio-0121 | fix / fix | M giveaway: A and D opposites; the absolute "whatever her exam shows" only in the key | The mirror option is now bitewings for the crestal bone; the key is a full-mouth series on a fixed 3-year schedule |
| b-perio-0124 | pass / fix | M giveaway: nothing in the box made weight loss or diet tempting | c-perio-0007 gains "BMI 32" and a seated job; the explanation names weight loss as the tempting answer |
| b-perio-0127 | fix / fix | M giveaway: two "A periodontal abscess" options, so the diagnosis read from the pattern | A balanced 2 x 2: periodontal abscess or endo-periodontal lesion, care now or at the next visit (PA-3 cited) |
| b-perio-0133 | fix / pass | M citation: PH-4's only quote a scrambled table header | PH-4 gains two quotes from Chapple et al. 2018 (the abstract's crown-lengthening example and Table 1's reduced-periodontium column); item unchanged |
| b-perio-0138 | fix / fix | H distractor: "2D radiographs are adequate for diagnosing periodontitis" defensible as the EXCEPTION; M ambiguity: general options under a stem about tooth 19 | That option is now the furcation's degree (4 mm without passing through is degree II, FM-2); the stem is about assessing the furcation, and each option is about it |
| b-perio-0139 | fix / fix | H giveaway: each option printed its stage's band | Bare options: Stage I, II, III, or no stage without CAL (fixed order); the bands stay in the why lines |
| b-perio-0142 | fix / pass | M ambiguity: two grade C options under "Which grade?" | Stem asks "and why?" |
| b-perio-0143 | fix / fix | H distractor: two Grade A options, D's reason partly supported by the chart's modifier row | D is now a wrong grade (Grade B from coronal-third bone loss, a staging measure); stem asks "on what basis?" |
| b-perio-0144 | pass / fix | M citation: PS-11's quote covered only the rename | PS-11 gains the efp-3 p. 5 sentence on margins within the supracrestal connective-tissue attachment; the explanation and key line now say "connective-tissue part" |
| b-perio-0147 | fix / pass | M giveaway: two RT2 options | The doubled type is now a wrong one: RT3 against probing depth, next to RT3 against recession depth |
| b-perio-0153 | fix / pass | M giveaway: "many hopeless teeth retained" contradicts the key, so one of the two had to be false | Replaced by "specificity was good for every system tested" (PR-2) |
| b-perio-0160 | fix / fix | M ambiguity: "ADA" could mean the diabetes association, and the dental association's list also asks about home monitoring; M giveaway: "only" in one option | The stem asks which health-history information best shows his control over recent months; options are the A1C, a home fasting reading, his own report and his medicines (DM-2, DM-7) |

All four quote additions (PH-4 twice, PS-11, and stage 5's PI-6) and PT-12 pass
`node tools/boards/check-quotes.mjs --fact PH-4,PS-11,PI-6,PT-12`: 9 cites, 9 exact.

Next: [round 2](../perio-r3/adjudication.md).
