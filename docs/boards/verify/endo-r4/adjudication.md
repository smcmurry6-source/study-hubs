# endo stage 4b, round 3: adjudication (T-21 part B, 2026-12-09)

This is the third fresh re-check of endo items. It covers the items that changed after [round 2](../endo-r3/adjudication.md).
Like the earlier rounds, it was Claude-only. Each checker was a fresh Claude agent with `docs/boards/checker-prompt.md`
and its own scratch folder. It was given only its batch and told to touch nothing else.

`node tools/boards/check-items.mjs --unit endo --ids b-endo-0111,b-endo-0128,b-endo-0131,b-endo-0135 --passes 1 --prepare`
made the batches. It ran twice, once for this folder and once for `second/`, so every item had two independent readers.
The tool adds each item's case-set siblings, so 15 items were read.

`summary.json` in each folder is the tool's `--collect` output:

| Folder | Pass | Fix | Reject | High issue |
|---|---|---|---|---|
| this folder | 12 | 3 | 0 | none |
| `second/` | 12 | 3 | 0 | none |

Four items were re-checked:

- the two fixed after their first flag in round 2: b-endo-0111 and 0128;
- 0131, whose wording was changed in round 2;
- 0135, whose stem changed when 0134 was dropped.

**The rule** is the same as in round 2. An item that was fixed and then flagged again, with the flag holding up, is
**dropped**, and its id is retired in `tools/question-ids/boards.txt`. An item that passed every earlier round and drew
its first flag here gets its one fix round and one more fresh check ([round 4](../endo-r5/adjudication.md)).

## Passed both readers

**Changed after round 2:** b-endo-0111, 0128 and 0135.

**Siblings:** 0112, 0113, 0114, 0124, 0125, 0129, 0132 and 0136.

## Dropped: fixed, flag upheld

| Item | Round-3 flag | Why it holds |
|---|---|---|
| b-endo-0131 | M giveaway (both readers): A ("to see if the pain stops") and B ("since that is where the pain is felt") carry their own faulty reasoning, so they fall without any knowledge. C then falls to the box's "no exposed root surfaces or cervical lesions" | Upheld. Round 2's wording fix added the reasons that give A and B away. |

The concept goes to the next session on endo with the others (`docs/boards/NEXT.md`):

- trigeminal-neuralgia-mimic: 0131, the next-step item

That leaves **c-endo-0007 with one item, b-endo-0129**. A case set needs 2 to 6 items (`tools/boards/lint-core.cjs`), so
the case comes out. 0129 becomes a standalone item with the case's box as its own `pbox`, word for word. Its stem and
options are unchanged, and it passed both readers here and in round 2 with that box. The count check lists
c-endo-0007 as MISSING-CASE. The case never shipped (endo was a preview unit), so its id is free for the next session to
rebuild it with three distinct decisions, as part A's note asked. Because 0129's form changed, it goes to round 4.

## First flag here: one fix round, then round 4

| Item | Round-3 flag | Fix |
|---|---|---|
| b-endo-0126 | M distractor (one reader): D called 3 months "the first radiographic recall". The IADT's first follow-up is at 2 weeks, and the why line never corrected it | D now reads "About 3 months after replantation". Its why line already says 3 months is well past the 2-week window. |
| b-endo-0127 | M ambiguity (one reader): the key ("a temporary loss of response") is best only if no other sign of necrosis is present, and the stem didn't say so | The stem adds "neither the exam nor the periapical radiograph shows anything else new". It doesn't list the signs, because 0128's key, which comes later, rests on them. The explanation and B's why line say the same. |
| b-endo-0133 | M ambiguity and distractor (both readers): the key and the trap (partial pulpotomy) rested on the ESE's split by symptoms. The AAE's 2021 statement, the US standard, lists partial and complete pulpotomy without that split | Rewritten so the key holds under both. The stem asks which treatment is "consistent with both the AAE's 2021 vital pulp therapy statement and the ESE's 2023 S3 guideline". The options are indirect pulp capping (wrong under both: her caries reaches the pulp, EN-53), direct pulp capping (excluded by the ESE for spontaneous pain, EN-100), revitalization (for immature necrotic teeth, and the ESE doesn't suggest it for mature ones, EN-102) and the key, a full pulpotomy (EN-100, EN-58, EN-55). Partial pulpotomy is gone. `fixed` is off, since the options are no longer in order. Difficulty is now 2. |

After round 3: 67 items, 30 of them in 7 cases, and 10 negatives (14.9%). By cog level the items are 6/43/18: level 3 is 26.9%
and level 1 is 9.0%. Key positions are 16/16/16/17. Lint shows 0 errors.
