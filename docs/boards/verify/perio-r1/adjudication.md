# perio stage 4 and stage 5: adjudication (T-19, 2026-12-08)

Stage 4 read all 60 of T-19's items (`b-perio-0101` to `0160`), Claude-only: each checker was a fresh Claude agent with
`docs/boards/checker-prompt.md`, its own scratch folder, only its batch (the items, their case boxes and their cited fact
records) and an instruction to touch nothing else. The batches here were made by
`node tools/boards/check-items.mjs --unit perio --passes 2 --prepare`; `second/` is a separate `--ids` run for the
high-risk topics (staging and grading, furcation and regeneration, antibiotics and local delivery, the acute lesions),
so those 32 items had two independent readers. `summary.json` in each folder is the tool's `--collect` output: 30 pass
and 30 fix in the first pass, 14 pass and 18 fix in the second, no reject.

The three benchmark items moved in from `docs/boards/bench/items.js` (`b-perio-0001` to `0003`) keep their October
records and were not re-read; `b-medcx-0006` and `0007` (case `c-perio-0010`) keep theirs too.

## Flagged: 35 items, all fixed in stage 5

Every medium or high issue was adjudicated; low issues were applied where they were small. The fixes are commit e0f44fb.

| Item | Flag (worst) | Fix |
|---|---|---|
| b-perio-0104 | H giveaway: only the key hedged; every distractor absolute | Four plain options, two yes and two no, each wrong on content (CBCT to measure % bone loss, CBCT for a deep pocket, staging without imaging) |
| b-perio-0107 | M citation: the stage I-III guideline cited for a stage IV patient | New fact PT-12 (the EFP stage IV guideline's periodontal part follows the stage I-III guideline, quoted from its abstract) cited, and the explanation says so |
| b-perio-0108 | H giveaway: the stem defined the answer; smoking the odd one out | No longer EXCEPT: which finding Kwok and Caton weigh as general (plaque on 55% of surfaces), against tooth-level findings that also involve plaque; box gains the plaque score and a root concavity |
| b-perio-0111 | M giveaway: convergence on the key | Balanced 2 x 2 (degree I/II, subclass B/C) |
| b-perio-0112 | M giveaway: the only hold-off option, and it named 0110's diagnosis | Two place and two hold-off options, each with a label reason; the key says "acutely infected pocket" |
| b-perio-0115 | M giveaway: "Localized" gave 0113's extent away | "Plaque-induced gingivitis in remission" |
| b-perio-0117 | M giveaway: the key the only finding not in the box | New presurgical findings: a dry 4 mm pocket elsewhere, the bleeding and the depth at tooth 30, and the key |
| b-perio-0119 | M style: three options | Four-option fixed grid, degree I/II by subclass A/B |
| b-perio-0121 | M giveaway: the key obviously excessive | Key is a fixed 3-year full-mouth series, a schedule dentists really use |
| b-perio-0122 | M giveaway and rationale: absolutes in the distractors; A's why line conceded the point | Hedged, plausible distractors; A's (now C's) why line says patient factors, smoking most clearly, predict tooth loss |
| b-perio-0123 | M giveaway: extremes around a hedged key | Three misconceptions at the key's level (causes diabetes but not heart attacks, linked to diabetes only, treatment prevents heart attacks); PSY-1 no longer cited |
| b-perio-0124 | M giveaway: self-refuting qualifiers | Parallel distractors without cue words |
| b-perio-0127 | M giveaway: a general reason any infection is urgent | Diagnosis plus reason options; two say periodontal abscess, one with the wrong reason (it can wait because it drains) |
| b-perio-0128 | M giveaway: "Once the abscess is controlled" named 0127's answer | "Once the acute lesion at tooth 3 has resolved" |
| b-perio-0129 | M giveaway: implausible distractors | Four interval options; the key is 3 to 12 months set by risk; PT-9 no longer cited |
| b-perio-0131 | M ambiguity: a 0.6 mm step | A 1 mm cervical step (root-surface concavity) in the box |
| b-perio-0132 | H giveaway: common-sense distractors; the box stated the definition | Diagnosis plus outlook options (periodontitis, endo-periodontal lesion with or without root damage, abscess); the box describes the pocket and fracture without the definition |
| b-perio-0133 | M rationale: the cue said "no bleeding" | Cue: depths of 3 mm or less + bleeding under 10% |
| b-perio-0134 | M giveaway: "subgingival" echoed only in the key | Four plain options: step 1, step 2, step 3, supportive care |
| b-perio-0137 | M style: three options | Grade plus reason, grades 2 and 3 twice each; cog 1 to 2 (blueprint updated) |
| b-perio-0138 | M giveaway and ambiguity: the key the only absolute; an unnamed 2025 review in the stem | Stem drops the review; the false statement is worded like the true ones; one true statement replaced so no pair contradicts |
| b-perio-0139 | M giveaway and distractor: only one option had a band; "no stage until CAL" defensible | Each option its own band; CAL now cannot be determined (subgingival crowns hide the CEJs) |
| b-perio-0140 | H giveaway: two stage II options | Four stages, one reason each |
| b-perio-0142 | M giveaway: two grade B options | D is now a second grade C with a wrong reason (the CAL) |
| b-perio-0143 | M giveaway: two grade B options; the key the only worked number | D is now a second grade A with a wrong reason (no smoking or diabetes); the key gives no number |
| b-perio-0144 | M rationale: the explanation blamed plaque | It says poor home care doesn't explain it; the margin is the local cause |
| b-perio-0147 | M style: three options | Type plus reason, four options, RT2 twice |
| b-perio-0149 | M current: smoking taught as "not a risk" in counseling | No patient framing; the explanation says inconclusive is not safe (BF-4 cited) |
| b-perio-0150 | M giveaway: the key longest and most specific | Four parallel rate-and-pattern options |
| b-perio-0151 | M citation: no quote for baseline after the prosthesis | PI-6 gains the efp-4 p. 7 sentence (checked by `check-quotes.mjs`, exact match); item unchanged |
| b-perio-0153 | M ambiguity: one unnamed cohort study | The general evidence of prognosis studies, as an EXCEPT item (keeps the unit at 7 negatives after 0108 stopped being one) |
| b-perio-0154 | M giveaway: the worse class obviously fares worse; mobility confounded it | Options built on "both can be kept, Class II fares better"; mobility at tooth 30 removed |
| b-perio-0156 | M rationale x2: "doxycycline: no" too broad; the "other bodies" clause | Cue names systemic sub-antimicrobial-dose doxycycline; the clause is gone |
| b-perio-0159 | M giveaway: the only "replacement" option | Two "in place of" options: a powered toothbrush (may be considered) and the laser (the exception) |
| b-perio-0160 | M giveaway and distractor x4: implausible options | Four health-history measures of control (A1C, home fasting reading, chairside fingerstick, duration and drugs); DM-2 cited |

## Passed both passes, unchanged

b-perio-0101, 0102, 0103, 0110, 0113, 0114, 0116, 0118, 0120, 0125, 0126, 0135, 0136, 0141, 0145, 0146, 0148, 0152,
0155, 0157 and 0158. b-perio-0105, 0106, 0109 and 0130 also passed, but their case boxes changed in stage 5 (c-perio-0002
gained the plaque score and the root concavity, c-perio-0009's tooth 8 and tooth 10 lines were rewritten), so they went
through stage 4b with the changed items.

Next: [stage 4b](../perio-r2/adjudication.md).
