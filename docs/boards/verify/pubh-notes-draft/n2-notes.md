# n2 notes: pubh-stats, pubh-tests, pubh-measures

## Word counts (visible text incl. tables, excluding the sources footer; prose-only in parentheses)

| Section | Core | Deep |
|---|---|---|
| pubh-stats | 339 (293) | 645 (608) |
| pubh-tests | 316 (230) | 580 (541) |
| pubh-measures | 330 (240) | 615 (539) |

Review tables (data-rt): core `pubh-stats-tests`, `pubh-tests-formulas`, `pubh-measures-look-alikes`;
deep `pubh-stats-errors-deep`, `pubh-tests-worked-deep`, `pubh-measures-worked-deep`.
Checked: every data-ref is in its section footer and vice versa; no unverified record cited (MEA-7, partial, used only
in words); no 8-word run shared with any pubh claim or condition; tags balanced. Arithmetic checked twice.

Worked numbers (ours, computed from the records' formulas):
- Stats: 2, 4, 4, 5, 15 -> mean 6, median 4, mode 4, sum of squares 106, variance 26.5, SD 5.15, SEM 2.30. CI example is CDC's (206 +/- 1.96 x 3).
- Tests: 1,000 people, prev 10%, sens 90%, spec 95% -> a 90, b 45, c 10, d 855; PPV 66.7%, NPV 98.8%, FPR 5%, FNR 10%,
  LR+ 18, LR- 0.105, accuracy 94.5%, Youden 0.85. Same test at 1% (10,000 people): b 495, d 9,405, PPV 15.4%, NPV 99.9%.
- Measures: trial 24/200 vs 40/200 -> RR 0.60, RRR 40%, ARR 0.08, NNT 12.5 (13 rounded up), OR 3,840/7,040 = 0.545.
  Harm: 30/1,000 smokers vs 10/2,000 nonsmokers -> RR 6.0, RD 0.025, NNH 40, AP exposed 83.3%, PAR 62.5%.

## Fact gaps and record problems

1. MEA-16's Bewick example does not add up as recorded: (0.030 - 0.005)/0.030 = 83.3%, not 81.6% (Bewick's risks were
   probably given to more places). I used my own worked example instead; the record's data should be checked.
2. NNT rounding: EBD-6 (Cochrane) rounds up; MEA-17 says its sources give no rounding rule (Bewick reports 5.8). Notes give both.
3. MEA-17's "NNT 12.5 vs 13" style answer depends on which rule an item keys; items should name Cochrane if they key 13.
4. No record for pre-test to post-test odds with a likelihood ratio (SCR-11 conditions), so the notes don't teach it.
5. No record for prevalence ≈ incidence x duration (MEA-7 marks it unsourced), so only the words are taught.
6. No record on using the t distribution for a small-sample CI, so the CI example is CDC's, not one built on the n = 5 data.
7. STA-6's CDC SEM example (9.188/sqrt(30)) is 1.6775, recorded as 1.67 (truncated, not rounded); I didn't use it.
