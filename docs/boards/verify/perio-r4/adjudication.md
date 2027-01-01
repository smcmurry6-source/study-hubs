# perio stage 4b, round 3: adjudication (T-19, 2026-12-08)

One fresh checker agent, in its own folder, seeing only its batch, made by
`node tools/boards/check-items.mjs --unit perio --ids b-perio-0104,b-perio-0118,b-perio-0122 --passes 1 --prepare`. The
tool adds the three items' case sets (c-perio-0001, 0005 and 0006), so 10 items were read. `summary.json` is the tool's
`--collect` output: 8 pass, 2 fix, 0 reject, none with a high issue.

Re-checked: the three items that drew their first flag in [round 2](../perio-r3/adjudication.md) and were fixed once.
The rule is round 2's: a fixed item whose flag holds up is dropped and its id retired.

## Passed

b-perio-0122 (fixed after round 2), and the siblings 0101, 0102, 0103, 0116, 0119, 0120 and 0121. No item drew a first
flag here, so no round 4 is needed.

## Dropped: fixed after round 2, flag upheld in round 3

| Item | Round-3 flag | Why it holds |
|---|---|---|
| b-perio-0104 | M giveaway: the keyed false statement ("CBCT is needed to stage her, because of her 6 mm pocket") is the only absolute one, its reason a non sequitur, and option C ("weighed case by case") says the opposite | Upheld: a mirror pair in a NOT item, the flaw round 1 found in 0121, brought in by round 2's fix. |
| b-perio-0118 | M ambiguity: "At reevaluation after the surgery at tooth 30" tells a student who meets it first that 0116's answer is surgical | Upheld: the item's own stem (its earlier "Three months after the surgery" had the same cue). Case items also appear one at a time (bank, drill, misses). |

With them out, c-perio-0001 has 3 items and c-perio-0005 has 2 (0116, 0119). The case-size guide's 3 to 6 is not met
for c-perio-0005; T-19 allows 2 "and say so", and T-21, which grows perio to 84, can give it a third decision that
does not name the surgery's type. The unit keeps 5 negatives of 58 (8.6%, a lint warning against `BUILD_SPEC.md`'s
10 to 20%): 0104 had been made a NOT item to keep 6; T-21 adds the rest.

## The unit after stage 4b

55 of the 60 items, all 9 cases, and the 3 benchmark items: `checked` on every one, perio `taught`. Each item's
`checked.round` names the folder it last passed (`verify/perio-r1` to `perio-r4`): 7 in round 1 with one reader (not
high-risk), 3 in round 1 with two, 15 in round 2, 22 in round 3, 8 in round 4. Dropped across stage 4b, ids retired in
`tools/question-ids/boards.txt`: b-perio-0117, 0138, 0153 (round 2) and 0104, 0118 (round 3).
