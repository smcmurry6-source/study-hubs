# medcx, stage 4b (T-20, 2026-12-06)

The re-check of every medcx item T-20 changed, after stage 4a (`../medcx-r1/`, Session 7). Claude-only: each checker
was a fresh Claude agent with `docs/boards/checker-prompt.md`, its own scratch folder, only its batch (the items and
their cited fact records) and an instruction to touch nothing else.

## Stage 4a, confirmed

All 44 of 4a's "fix" verdicts, the 7 high flags first, were applied in #91's fix commit (1b3fa23): each of the 44 items
differs from its pre-fix text (80fb673) in the way its verdict asked. Items clean in 4a whose case box changed later
(0104, 0109, 0110, 0125, 0129) went through 4b with the changed items.

## The rounds

| Round | What was read | Result | Folder |
|---|---|---|---|
| 1 | The 52 items T-20 changed or moved in (#91's rewrites, the 4a leftovers, bench `b-medcx-0002`), two fresh agents each, 5 batches | Per pass, 35 to 38 pass, the rest fix, no reject; 19 items fixed, 1 kept as it was | [round1](round1/adjudication.md) |
| 2 | The 19 fixed items and 0126 (its box changed), one fresh agent per batch, with their case siblings (31 items) | 14 pass, 17 fix; 10 fixed items dropped, 6 first-time flags fixed | [round2](round2/adjudication.md) |
| 3 | The 6 fixed in round 2, with their case siblings (13 items) | 8 pass, 5 fix; 2 dropped, 3 kept with their flags listed for T-21 | [round3](round3/adjudication.md) |

Round 1's batches were rendered with `tools/boards/bench.mjs render`; rounds 2 and 3 with
`tools/boards/check-items.mjs --prepare` and `--collect` (their `plan.json` and `summary.json` are the tool's), after
`claude/boards-hub`'s #621 was merged in.

## Outcome

- **Dropped (12), ids retired in `tools/question-ids/boards.txt`:** b-medcx-0102, 0103, 0110, 0116, 0117, 0129, 0131,
  0132, 0141, 0148, 0152 and 0155. Each was fixed once and failed its next fresh check (`BUILD_SPEC.md`'s stage 4b: "pass,
  else one more fix round, else the item is dropped").
- **Checked (55):** the 48 #91 items still in the unit (39 through 4b, 9 clean and unchanged since 4a: 0135, 0136, 0137,
  0146, 0147, 0149, 0150, 0151, 0153), and the 7 benchmark items (`b-medcx-0002` through 4b here; the other six keep
  their October records). All 8 cases.
- **For T-21** (it grows medcx to 84): the twelve dropped concepts, and the three explanations round 3 asked to enrich
  (0118, 0126, 0130): `docs/boards/NEXT.md`.
