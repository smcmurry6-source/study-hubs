# Opath facts: what the fresh check found (2026-12-22)

All 201 records were read against their cited quotes by fresh-context checkers (the brief asks this only for high-risk
records; the first batches failed so often that the check was extended to every one). The checkers' briefs are in `prompt.md`,
their verdicts, with the exact corrections, in `verdicts-1.json` to `verdicts-7.json`. The corrections are applied in
`src/boards/facts/opath.json`, each with a dated `errata` line where the claim changed.

| Batch | Records | Fixed |
|---|---|---|
| 1 | 18 | 11 |
| 2 | 37 | 33 |
| 3 | 21 | 20 |
| 4 | 51 | 20 |
| 5 | 23 | 6 |
| 6 (ULV) | 21 | 16 |
| 7 (PGL, STM) | 30 | 24 |
| **All** | **201** | **130** |

After the fixes: 195 `verified`, 6 `partial` (DVC-6, OPM-2, OCA-6, OBR-7, FOB-9, SGL-14), 1,273 quotes, all exact.

The kinds of problem, worst first: a quote about another disease (ULV-14 had paraneoplastic pemphigus, PGL-7 melanotic
macules, STM-4 pyogenic granuloma, STM-16 spindle cell hemangioma); a figure turned around or given the wrong denominator
(ULV-20, ULV-8); one series' finding stated as the rule (STM-10, STM-12, STM-13, PGL-3); a disagreement between the cited
sources left out (ULV-3 to ULV-6, PGL-2, OPM-7); conditions that said a source lacked something it has (ULV-15, ULV-18,
STM-8). When writing items, read a record's current `claim` and `conditions`, not a textbook's version of them.
