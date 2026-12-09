# endo stage 4: round 1 (T-21 part B, 2026-12-09)

Stage 4 read all 72 of T-21's items (`b-endo-0101` to `0171`, with the benchmark item `b-endo-0001`), Claude-only: each
checker was a fresh Claude agent with `docs/boards/checker-prompt.md`, its own scratch folder, only its batch (the items,
their case boxes and their cited fact records) and an instruction to touch nothing else. The batches were made by
`node tools/boards/check-items.mjs --unit endo --passes 2 --prepare`: B01 to B08 are the first pass over every item,
P01 to P03 the second pass over the 25 high-risk items (antibiotics, the abscess and spreading-infection case, avulsion,
vital pulp therapy, irrigants, the open apex, the restorability call). `summary.json` is the tool's `--collect` output:
41 pass, 31 fix, 0 reject; one item with a high issue (`b-endo-0170`). Every keyed answer held up.

Stage 5 (the fixes) is written up here once it is done.
