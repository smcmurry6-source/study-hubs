# perio stage 4b, round 2: adjudication (T-19, 2026-12-08)

One fresh checker agent per batch, each in its own folder, seeing only its batch. The batches were made by
`node tools/boards/check-items.mjs --unit perio --ids <the 20 below> --passes 1 --prepare` after `claude/boards-hub`'s
#627 (facts round 2) was merged in, so the cited facts are the merged ones. The tool adds each item's case-set siblings,
so 35 items were read. `summary.json` is the tool's `--collect` output: 29 pass, 6 fix, 0 reject, none with a high issue.

Re-checked: the 17 items fixed after [round 1](../perio-r2/adjudication.md), and b-perio-0123, 0125 and 0126 (their case
box, c-perio-0007, gained the BMI line).

The rule, as in `../medcx-r2/round2/adjudication.md` (`BUILD_SPEC.md`'s stage 4b: "pass, else one more fix round, else
the item is dropped"): an item fixed after round 1 whose round-2 flag holds up is **dropped** and its id retired
(`tools/question-ids/boards.txt`). An item that passed round 1 and drew its first flag here gets its one fix round and
one more fresh check ([round 3](../perio-r4/adjudication.md)).

## Passed

Fixed after round 1: b-perio-0103, 0107, 0109, 0110, 0121, 0124, 0127, 0133, 0139, 0142, 0143, 0144, 0147 and 0160, and
0123, 0125 and 0126 (box changed). Siblings: 0101, 0102, 0105, 0106, 0108, 0111, 0112, 0116, 0119, 0120, 0128 and 0129.

## Dropped: fixed after round 1, flag upheld in round 2

| Item | Round-2 flag | Why it holds |
|---|---|---|
| b-perio-0117 | M ambiguity: the key's "plaque on most surfaces at his last two visits" can't square with the box's 12% at today's visit and a stem about one visit; M rationale: the deeper pocket "is what access flap surgery treats", while 0116 keys regenerative surgery at the same tooth | Upheld: the round-1 fix brought in PT-4's access flap, which contradicts the case's own surgery, and the key's timeline was never sound. |
| b-perio-0138 | M ambiguity: the false statement says "his periapical image usually shows", a general claim about one image, with nothing in the box to compare | Upheld: the round-1 fix tied every option to tooth 19 and made the key statement unjudgeable. |
| b-perio-0153 | M citation: "specificity was good for every system tested" claims more than the abstract, whose "for all systems" attaches to the low sensitivity and predictive value; M rationale: B's why line equates wrong loss predictions with low sensitivity (they are low positive predictive value) | Upheld: both come from the round-1 fix (the new option D and the old why line it left standing). |

Their concepts (`surgical-hygiene-readiness`, the second `radiographic-assessment-limits`, `prognosis-prediction-limits`)
go to T-21 with the blueprint unchanged, as medcx's did: `docs/boards/NEXT.md`.

## First flag here: one fix round, then round 3

| Item | Round-2 flag | Fix |
|---|---|---|
| b-perio-0104 | M rationale: D's why line made radiographic bone loss a severity measure (the chart uses it only without CAL) and argued from grading for a stem about staging | Now a NOT item on imaging her periodontitis: vertical defects (a complexity factor) are read on radiographs, % bone loss feeds the grade, CBCT is weighed case by case; the key is "CBCT is needed to stage her, because of her 6 mm pocket". It also keeps the unit at 6 negatives (10%) after 0138 and 0153. |
| b-perio-0118 | M giveaway: B and D implausible, and only the key said "set by his risk profile" | Every option is an interval: 3 months for life whatever his risk, and three risk-set ranges (6 to 24, 1 to 6, 3 to 12 months); the stem says "at reevaluation after the surgery" (the checker's low note on probing a regenerated site at 3 months). |
| b-perio-0122 | M giveaway: the key the only hedged option; M rationale: the furcation argued from PR-3's bone-loss finding, PR-6 not cited | A two-by-two: her smoking counts or not, and the prognosis can improve or stays while the furcation remains; the explanation's furcation sentence is PR-6's (no reason to extract; treated molars survive), PR-6 cited, PR-3 not. |

Next: [round 3](../perio-r4/adjudication.md).
