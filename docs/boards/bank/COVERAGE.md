# Coverage and the working budget

Snapshot on December 29, 2026 at [eacaec4](https://github.com/smcmurry6-source/study-hubs/commit/eacaec49ded64591046d3e920e18d839f54b6aa7).
Keep this comparison fixed. Put dated recounts in `docs/boards/bank/reports/` with the source commit and the command used.

## Two ways to count

For the comparison, assign each **standalone** to one row by its home unit. Count every question linked to a case
in the last row only, including cross-unit cases. For the exam blueprint, count **all** questions once by their own
primary clinical content (`cc`) and foundation knowledge (`fk`) tags. A patient box alone does not make a question part of a case.

Sam supplied the Bootcamp column. It assumes their case category is separate, excludes any other practice exams and
measures opportunity for practice. Volumes cannot tell us item quality or pass rates. Use only the counts for comparison.
Our prevention, developmental disorders, occlusion and patient management topics cross units. For example,
`pubh` includes community health and `ortho` includes TMD. Check decisions across units before calling something missing.

| Practice category | Bootcamp | Checked | Pending | If all pass | Proposed total | Net new if all pass |
|---|---:|---:|---:|---:|---:|---:|
| Fields of dentistry | 816 | 259 | 196 | 455 | 650 | 195 |
| Oral pathology and radiology | 326 | 75 | 80 | 155 | 275 | 120 |
| Medicine | 291 | 67 | 38 | 105 | 225 | 120 |
| Pharmacology | 281 | 69 | 39 | 108 | 225 | 117 |
| Clinical management | 361 | 119 | 101 | 220 | 325 | 105 |
| Anatomy and physiology | 212 | 67 | 54 | 121 | 175 | 54 |
| Research and community health | 86 | 54 | 39 | 93 | 100 | 7 |
| Questions in shared cases | 508 | 493 | 0 | 493 | 525 | 32 |
| **Total** | **2,881** | **1,203** | **547** | **1,750** | **2,500** | **750** |

## Standalone assignments

Read across a row to get the starting count, the review queue and the proposed destination. The case column is for
reconciliation only. A new image on an old item adds zero. A replacement for a retired question adds zero net.

| Brief | Unit | Checked standalone | In cases | Pending | New if all pass | Standalone goal |
|---|---|---:|---:|---:|---:|---:|
| QB-08 | pharm | 46 | 38 | 7 | 90 | 143 |
| QB-09 | anes | 23 | 13 | 32 | 27 | 82 |
| QB-10 | gpath | 25 | 11 | 14 | 90 | 129 |
| QB-11 | micro | 42 | 18 | 24 | 30 | 96 |
| QB-12 | medcx | 42 | 42 | 39 | 25 | 106 |
| QB-13 | prof | 50 | 22 | 42 | 60 | 152 |
| QB-14 | infect | 27 | 9 | 20 | 20 | 67 |
| QB-15 | endo | 36 | 36 | 23 | 80 | 139 |
| QB-16 | pros | 42 | 42 | 30 | 65 | 137 |
| QB-17 | oper | 50 | 34 | 38 | 30 | 118 |
| QB-18 | oms | 24 | 24 | 32 | 10 | 66 |
| QB-18 | perio | 42 | 42 | 13 | 5 | 60 |
| QB-18 | peds | 36 | 24 | 30 | 3 | 69 |
| QB-18 | ortho | 29 | 19 | 30 | 2 | 61 |
| QB-19 | rad | 30 | 30 | 23 | 65 | 118 |
| QB-20 | opath | 45 | 42 | 57 | 55 | 157 |
| QB-21 | anat | 42 | 18 | 40 | 30 | 112 |
| QB-21 | physio | 25 | 11 | 14 | 24 | 63 |
| QB-22 | pubh | 54 | 18 | 39 | 7 | 100 |
| **Total** | **19 units** | **710** | **493** | **547** | **718** | **1,975** |

After the review, use `max(0, goal − current checked standalone)` per unit. Subtract any active reservations before
assigning a new batch. Record proposed transfers, the decision gap that warrants each and both revised totals in
the current report. A shortfall is acceptable when more items would only repeat wording. Recalculate the overall
gap separately from the sum of positive unit gaps so that an overfull unit is visible.

## Exam alignment

Use the [JCNDE guide](https://jcnde.ada.org/-/media/project/ada-organization/ada/jcnde/files/inbde_candidate_guide.pdf#page=13)
and [test specifications](https://jcnde.ada.org/-/media/project/ada-organization/ada/jcnde/files/inbde_test_specs_july2018.pdf).
The [local reference](../research/inbde.md) maps the tasks and the 3 by 10 matrix. Verify the edition and effective date
at QB-04, before launch and annually through the class exam window. Record any changes before revising the map.

| Primary clinical content | Checked | If all pass | Exam | Reference at 2,500 | Difference from 1,750 projection |
|---|---:|---:|---:|---:|---:|
| Diagnosis and Treatment Planning, CC1–15 | 388 | 585 | 36.2% | 905 | +320 |
| Oral Health Management, CC16–38 | 640 | 892 | 42.0% | 1,050 | +158 |
| Practice and Profession, CC39–56 | 175 | 273 | 21.8% | 545 | +272 |

These are two views of the same 750 additions. A unit is a subject and a CC is the decision a student makes.
For example, reviewing the quality of evidence for a treatment can test Practice and Profession in endodontics.
Do not relabel treatment questions just to close a gap. Prioritize the exam mix on generated papers. Use bank
differences to direct new writing and explain remaining differences. Some foundation areas already exceed their
2,500-item proportional count. Preserve sound questions.

| Primary FK | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Checked | 253 | 21 | 133 | 48 | 72 | 241 | 123 | 149 | 103 | 60 |
| If all pass | 387 | 29 | 195 | 73 | 94 | 353 | 170 | 194 | 165 | 90 |
| Exam % | 12.2 | 6.8 | 8.0 | 10.6 | 9.0 | 11.8 | 10.6 | 10.6 | 10.6 | 9.8 |

Investigate FK2 (biological physics and chemistry), FK4 (genetic and developmental conditions), FK5 (host defense)
and FK10 (research and informatics) first. A small general pathology unit coexists with many FK6 items elsewhere.
Likewise the dedicated pharmacology count misses FK8 in other units. Test for actual gaps before adding more of either.

**Five CCs lack even a secondary tag** in the original checked and projected pools. Read the relevant questions.
A complaint printed in a patient box does not establish that identifying it was tested.

| CC | Decision to look for | First place to look or write |
|---|---|---|
| 2 | Elicit and clarify the patient's main concern | medcx and case A |
| 11 | Reconcile conflicting history, records and other sources | medcx and case B |
| 12 | Choose a comprehensive plan and sequence care | pros and case C |
| 48 | Prepare a practice for a disaster or interruption | infect and prof |
| 50 | Recognize personal limits and assess competence | prof and referral scenarios |

## Case and image targets

The starting build has 124 cases with 493 questions. Seven cases have an image on the case or a member, and
10 standalone questions have an image. Count a case once even if five items share a film. Distinguish a linked
image from an image the student actually has to interpret. Track unique assets separately.

Aim for **at least 25 image-dependent cases and 50 image-dependent standalones**. Review the existing seven and ten,
add eight visual cases and improve existing text cases to close the residual gap (at least ten if all seven qualify).
Plan 25 new visual standalones in radiology, 15 in oral pathology and ten elsewhere, inside the subject counts.
At 525 case items out of 2,500 the pool would be 21% case-based. Keep the [exam format](https://jcnde.ada.org/-/media/project/ada-organization/ada/jcnde/files/inbde_technical_report.pdf#page=19)
at 300 standalone and 200 linked questions on a full paper. Test reuse across repeated exams and add cases where
repetition limits practice.
