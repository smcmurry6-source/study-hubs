# medcx stage 4b, round 2: adjudication

One fresh checker agent per batch, each in its own folder, seeing only its batch. The batches were made by
`node tools/boards/check-items.mjs --unit medcx --ids <the 20 below> --passes 1 --prepare` after `claude/boards-hub`'s
#621 was merged in, so the cited facts are the merged ones. The tool adds each item's case-set siblings for context,
so 31 items were read. `summary.json` is the tool's `--collect` output: 14 pass, 17 fix, 0 reject, 2 with a high issue.

Re-checked: the 19 items fixed after [round 1](../round1/adjudication.md) and b-medcx-0126 (its case box changed).

The rule (`BUILD_SPEC.md`'s stage 4b: "pass, else one more fix round, else the item is dropped"; T-20 step 5: "an
item that fails twice is dropped"): an item fixed after round 1 whose round-2 flag holds up is **dropped** and its id
retired (`tools/question-ids/boards.txt`). An item that passed both round-1 passes and drew its first flag here gets
its one fix round and one more fresh pass ([round 3](../round3/adjudication.md)).

## Passed

b-medcx-0115, 0119, 0125, 0127, 0128, 0140, 0144 and 0154 (fixed after round 1), and the siblings 0101, 0109, 0113,
0114, 0118 and 0124.

## Dropped: fixed after round 1, flag upheld in round 2

| Item | Round-2 flag | Why it holds |
|---|---|---|
| b-medcx-0103 | M giveaway: A ("in every adult patient") is the only absolute and falls without knowledge; the key repeats the box's "prosthetic valve" | Upheld: round 1's giveaway, not fully cured. |
| b-medcx-0110 | M giveaway: B, C and D all begin "Proceed", so the cautious key is the odd one out | Upheld: the round-1 fix made D a third "Proceed". |
| b-medcx-0116 | M giveaway: within the case, C and D repeat decisions 0113 and 0114 already settled, leaving pressure alone against the longest option | Upheld: round 1's giveaway in a new form. |
| b-medcx-0129 | M ambiguity: "If he then has a generalized convulsive seizure" puts a hypothetical seizure into the case's timeline, hinting at 0128's answer and clouding 0130's | Upheld. |
| b-medcx-0131 | M ambiguity: the chief complaint is a medical one ("Short of breath on stairs", 2 months), which conflicts with "back to his usual baseline" | Upheld: the box still left his status unclear. |
| b-medcx-0132 | M giveaway: B, C and D all begin "Treat now", so the consult key is the odd one out | Upheld. |
| b-medcx-0141 | M rationale: the explanation says "delay the daily dose", but apixaban is taken twice a day | Upheld: AC-3's wording is general for the DOACs, and the explanation applied it to a twice-daily drug. |
| b-medcx-0148 | H distractor: at platelets of 47,000, "defer until above 50,000" is what standard texts teach, so two answers are defensible; M giveaway and M ambiguity on the key | Upheld. |
| b-medcx-0152 | M citation: the explanation teaches denosumab's 0.3% after 10 years, which no quote supports and MR-3's conditions warn against (a single table cell) | Upheld. Round 1 asked for the figure; round 2 shows it isn't safely sourced. |
| b-medcx-0155 | H giveaway: the key is the hedged "lowest dose for the shortest time" answer, right for almost any drug; M citation: no quote carries that wording | Upheld. |

The ten concepts they covered are listed for T-21 in `docs/boards/NEXT.md`.

## Not dropped

| Item | Round-2 flag | Decision |
|---|---|---|
| b-medcx-0130 | M ambiguity: "A few minutes later" follows 0129's hypothetical seizure, so new one-sided weakness could be a postictal paresis; the checker says the key (call 911) still holds | The flag is about 0129's text, not this item's. With 0129 dropped, 0130 follows the faint in 0128 directly, and the ambiguity is gone. Not edited; it was read again in round 3 as a case sibling. |

## First flag here: one fix round, then round 3

| Item | Round-2 flag | Fix |
|---|---|---|
| b-medcx-0102 | M giveaway: C and D gave reasons the reading of 166/96 disproves on sight | New C ("Postpone until below 140/90") and D ("Give an extra dose of her metoprolol, then proceed"); the stem asks what her blood pressure calls for; BP-4 dropped from refs. |
| b-medcx-0104 | M giveaway: A and C fell on timing alone; M rationale: A's why said the dose is never given after | All four options are drugs given as the same single dose 30 to 60 minutes before (amoxicillin, clindamycin, cephalexin, azithromycin); the why lines say cephalexin and azithromycin are allergy alternatives. |
| b-medcx-0111 | M giveaway: A and D named "gingival manipulation" outright; M ambiguity: "the AHA criterion" was undefined | Options are four procedures named plainly (removable partial denture, bitewings, scaling and root planing, an injection through noninfected tissue); the stem names IE prophylaxis. |
| b-medcx-0112 | M giveaway: A and C meant the same for a cleaning | C is now "Prophylaxis, since the knee was replaced less than 5 years ago"; D no longer echoes "itself"; FK8. |
| b-medcx-0117 | M rationale: the explanation made 50,000/mm³ simply wrong (also raised by round 1's p2) | The explanation and A's why say other sources use lower lines and the ADA now sets no single number; the key, under the archived NIDCR guide the stem names, is unchanged. |
| b-medcx-0126 | M giveaway: the key read as generic good care; the stem ruled out D | A two-by-two design: a short morning visit with lidocaine and epinephrine (key), a short visit with prilocaine, one long visit, and general anesthesia. SCD-4 added to refs. |
