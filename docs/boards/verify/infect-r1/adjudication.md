# infect stage 4: round 1 (T-21 part B, 2026-12-11)

Stage 4 read all 36 drafted infect items (`b-infect-0101` to `0136`), Claude-only: each checker was a fresh Claude agent
with `docs/boards/checker-prompt.md`, only its batch and an instruction to touch nothing else. Batches from
`node tools/boards/check-items.mjs --unit infect --passes 2 --prepare`: B01 to B04 the first pass over every item, P01 to
P03 the second pass over the 25 items citing a high-risk fact. `summary.json`: **32 pass, 4 fix, 0 reject; no high
issue.** Every keyed answer held up. `drafter-notes.md` holds the drafters' own notes.

## The flags

| Item | Flag (medium) | Ruling |
|---|---|---|
| `b-infect-0105` | Its stem told item 1's key (review loading, retest); the options converged on the key (D = A's recall + C's three empty-chamber tests); the explanation equated a repeat steam positive with CDC's handling of non-steam methods | Upheld: neutral stem, distractors rewritten, the sentence corrected |
| `b-infect-0111` | "Sits in the waterline case set but uses nothing from its box" | Not upheld: 0111 is a standalone; in P01 it was rendered right after a case set's items, with no heading between, and the checker read it as part of the set |
| `b-infect-0126` | Option C, "within the next 7 days", is also true of an evaluation offered at once | Upheld: the delay made explicit |
| `b-infect-0136` | Both readers: the distractors are plainly false facts, so the one true statement is the key without reasoning from the box | Upheld: distractors rewritten as tempting misconceptions tied to the active-TB box |

Low issues (polish) were left unless the fixer could take them cheaply; they are in `summary.json`.
The three changed items (0105, 0126, 0136) go to stage 4b (two fresh readers each), in `verify/infect-r2`. The fixer's notes: `fixes.md`.
