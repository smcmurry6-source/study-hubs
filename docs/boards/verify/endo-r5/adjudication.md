# endo stage 4b, round 4: adjudication (T-21 part B, 2026-12-09)

This is the last re-check. It covers the items that changed after [round 3](../endo-r4/adjudication.md). Like the earlier
rounds, it was Claude-only. Each checker was a fresh Claude agent with `docs/boards/checker-prompt.md` and its own scratch
folder. It was given only its batch and told to touch nothing else. Both readers hit the account's usage limit partway
through and were resumed after it reset, and both verdicts files are complete.

`node tools/boards/check-items.mjs --unit endo --ids b-endo-0126,b-endo-0127,b-endo-0129,b-endo-0133 --passes 1 --prepare`
made the batch. It ran twice, once for this folder and once for `second/`, so every item had two independent readers.
The tool adds each item's case-set siblings, so 10 items were read.

`summary.json` in each folder is the tool's `--collect` output:

| Folder | Pass | Fix | Reject | High issue |
|---|---|---|---|---|
| this folder | 9 | 1 | 0 | none |
| `second/` | 10 | 0 | 0 | none |

## Passed both readers

**Fixed after round 3:** b-endo-0126, 0127 and 0133, and 0129, which is now a standalone item with the old c-endo-0007 box.

**Siblings:** 0124, 0125, 0128, 0132 and 0136.

## Dropped: fixed in stage 5, flag upheld

| Item | Round-4 flag | Why it holds |
|---|---|---|
| b-endo-0135 | M citation (one reader): the explanation and the why lines for A, B and D rest on the AAE statement ranking calcium silicate cements ahead of calcium hydroxide, glass ionomer and resin. EN-57's conditions say "do not key ... a comparison between named materials" | Upheld. Stage 4 flagged 0135's why lines as circular ("the statement names calcium silicate"), and stage 5 fixed them with the comparison that EN-57 rules out. No wording does both jobs without a fact that says why each material is not placed on the pulp. |

The item already had its one fix round (stage 5), so it is dropped and its id retired. c-endo-0008 keeps 3 items (0132,
0133, 0136). The concept goes to the next session with the others (`docs/boards/NEXT.md`):

- vpt-terms-and-material: 0135. It needs a verified fact on why resin, glass ionomer and calcium hydroxide are not the
  first choice over a vital pulp before it is written again.

## Where endo ends

Stage 4b is done: every item still in `items.js` passed all its readers in its latest round. The final count is 66 items:
29 in 7 cases and 37 standalone, including the benchmark item b-endo-0001. Ten are negatives (15.2%). By cog level the
items are 6/42/18: level 3 is 27.3% and level 1 is 9.1%. Key positions are 16/16/15/17, and lint shows 0 errors. Six
items were dropped, and their ids are retired in `tools/question-ids/boards.txt`: b-endo-0109, 0115, 0130, 0134, 0131
and 0135.
