# Coverage and the working budget

Revised December 29, 2026, after [the second questions](../reviews/second-questions-2026-12-29.md) were checked (#776, commit
`86a672cc`). The first version of this budget is in git, and its starting count is [QB-01's report](reports/QB-01.md).
Recount with `node tools/boards/bank-report.mjs`. Put dated recounts in `docs/boards/bank/reports/`, not here.
The splits were corrected on December 30, 2026 against [the topic map](TOPICS.md) (QB-04). The total didn't change.

## What decides what

| Question | Decided by |
|---|---|
| How many questions a subject gets | Bootcamp's proportions, scaled to about 2,500 (Sam, 2026-12-29) |
| Which decision a new question tests | [The topic map](TOPICS.md) and the exam's CC and FK targets below |
| Whether a question stays | Quality and scope only, never a count |

**The numbers guide what to add. They are floors, never caps** (Sam, 2026-12-29: "Dont take questions out to reach the estimates
unless they are not good questions or not needed/out of scope"). A subject over its number keeps every good question, and
the total may pass 2,500. A question comes out only when it is wrong or weak and can't be fixed, repeats another, or is
outside the INBDE. Try to fix it first. Record the reason and retire its ID.

## Two ways to count

For the subjects, give each **standalone** one row by its home unit, and count every question linked to a case in the last
row only. For the exam's targets, count **all** questions once by their primary clinical content (`cc`) and foundation
knowledge (`fk`) tags. A patient box alone does not make a question part of a case.

"Passed" is the 1,748 questions published after [QB-03](reports/QB-03.md) (December 30, 2026). No drafts are left.

| Subject | Units | Bootcamp | Scaled to 2,500 | Passed | Goal | To add |
|---|---|---:|---:|---:|---:|---:|
| Fields of dentistry | endo, pros, oper, oms, perio, peds, ortho | 816 | 708 | 454 | 678 | 224 |
| Oral pathology and radiology | opath, rad | 326 | 283 | 155 | 275 | 120 |
| Medicine | gpath, micro | 291 | 253 | 105 | 211 | 106 |
| Pharmacology | pharm, anes | 281 | 244 | 107 | 230 | 123 |
| Clinical management | medcx, prof, infect | 361 | 313 | 220 | 310 | 90 |
| Anatomy and physiology | anat, physio | 212 | 184 | 121 | 170 | 49 |
| Research and community health | pubh | 86 | 75 | 93 | 101 | 8 |
| Questions in shared cases | any | 508 | 441 | 493 | 525 | 32 |
| **Total** | | **2,881** | **2,501** | **1,748** | **2,500** | **752** |

Research and cases together run about 110 over Bootcamp's scaled numbers, and nothing good comes out, so the other six
goals sit under theirs, most of them about 5%. **Medicine sits furthest under (211 against 253)**: the map found about 94 general pathology decisions a
general dentist could act on, not 121, and more in complex patients than the 9 planned. So 31 moved from `gpath` to `medcx`, `pubh`, `oms` and `micro`. Sam supplied Bootcamp's counts. They say how much practice to offer, not how good a question is or
what the exam weights. Use only the counts: never its questions or explanations. Its rows don't match ours exactly: TMD
is in our `ortho`, and `pubh` includes community health.

## By unit

"P&P" is how many of the new questions should have a Practice and Profession clinical content tag (CC39-56), whatever the
subject. An endodontic question can test weighing evidence or knowing when to refer.

| Brief | Unit | Passed | Goal | To add | P&P | Where the new ones go first |
|---|---|---:|---:|---:|---:|---|
| QB-15 | endo | 59 | 152 | 93 | 25 | Conflicting tests, trauma, retreatment, prognosis, referral |
| QB-16 | pros | 72 | 145 | 73 | 16 | Complete plans (CC12), lab communication (CC56), failures |
| QB-17 | oper | 88 | 129 | 41 | 17 | Prevention (CC52), erosion and wear, materials, lasers |
| QB-18 | oms | 56 | 66 | 10 | 4 | Trauma forces, referral, biopsy tracking, wrong-site safety |
| QB-18 | perio | 55 | 58 | 3 | 1 | Charting, prevention products |
| QB-18 | peds | 66 | 68 | 2 | 1 | Development, prevention |
| QB-18 | ortho | 58 | 60 | 2 | 0 | TMD (CC35), growth |
| QB-20 | opath | 102 | 165 | 63 | 14 | Inherited and developmental disease, immune disease, photos |
| QB-19 | rad | 53 | 110 | 57 | 19 | Films to read, image quality, laser caries detection |
| QB-10 | gpath | 39 | 129 | 90 | 8 | Genetic, developmental, immune and blood-chemistry topics |
| QB-11 | micro | 66 | 82 | 16 | 6 | Vaccines, normal flora, resistance |
| QB-08 | pharm | 53 | 150 | 97 | 24 | Drug classes, interactions, evidence for drug claims |
| QB-09 | anes | 54 | 80 | 26 | 8 | Technique, dose, complications, emergencies |
| QB-12 | medcx | 81 | 110 | 29 | 2 | Emergencies with no question yet, sleep apnea, conflicting drug lists |
| QB-13 | prof | 92 | 145 | 53 | 47 | Consent, records, supervision, self-assessment, ergonomics |
| QB-14 | infect | 47 | 55 | 8 | 8 | Disaster planning (CC48), exposure |
| QB-21 | anat | 82 | 113 | 31 | 5 | Embryology, tooth morphology, occlusion |
| QB-21 | physio | 39 | 57 | 18 | 3 | Blood gases, acid-base, fluids, pressure |
| QB-22 | pubh | 93 | 101 | 8 | 7 | Informatics, searching, misleading charts |
| QB-23 | cases | 493 | 525 | 32 | 9 | Eight cases built around an image |
| | **Total** | **1,748** | **2,500** | **752** | **224** | |

`gpath` still more than triples. The bank already has more general pathology (FK6) than the exam, so its new
questions go to genetic and developmental disease (FK4), host defense (FK5) and blood chemistry (FK2), not more of the same.

Before a batch, to add is `max(0, goal − passed)` less what another session has reserved. If good, distinct decisions run
out, stop short and say so. Don't write variants to reach a number.

## Exam targets

From the [JCNDE guide](https://jcnde.ada.org/-/media/project/ada-organization/ada/jcnde/files/inbde_candidate_guide.pdf#page=13)
and [test specifications](https://jcnde.ada.org/-/media/project/ada-organization/ada/jcnde/files/inbde_test_specs_july2018.pdf)
([local reference](../research/inbde.md)). They steer the topics inside each subject. Never relabel a question to close a gap.

| Component | Passed | Share now | Exam | To add | At 2,500 |
|---|---:|---:|---:|---:|---:|
| Diagnosis and Treatment Planning, CC1-15 | 585 | 33.5% | 36.2% | 320 | 36.2% |
| Oral Health Management, CC16-38 | 890 | 50.9% | 42.0% | 208 | 43.9% |
| Practice and Profession, CC39-56 | 273 | 15.6% | 21.8% | 224 | 19.9% |

| Foundation knowledge | Passed | Share now | Exam | To add | At 2,500 |
|---|---:|---:|---:|---:|---:|
| FK1 Structure and function | 380 | 21.7% | 12.2% | 45 | 17.0% |
| FK2 Physics and chemistry of biology | 29 | 1.7% | 6.8% | 80 | 4.4% |
| FK3 Technologies and materials | 194 | 11.1% | 8.0% | 47 | 9.6% |
| FK4 Genetic and developmental | 73 | 4.2% | 10.6% | 100 | 6.9% |
| FK5 Host defense | 92 | 5.3% | 9.0% | 85 | 7.1% |
| FK6 Pathology | 359 | 20.5% | 11.8% | 48 | 16.3% |
| FK7 Microorganisms | 169 | 9.7% | 10.6% | 57 | 9.0% |
| FK8 Pharmacology | 195 | 11.2% | 10.6% | 80 | 11.0% |
| FK9 Behavior, ethics, law | 166 | 9.5% | 10.6% | 105 | 10.8% |
| FK10 Research and informatics | 91 | 5.2% | 9.8% | 105 | 7.8% |

FK1 and FK6 stay over because nothing good comes out. The practice exam already balances the three components on each paper.
The map can fill these splits within each unit's number, checked on December 30, 2026. Picking by score alone won't: it gives about 60 FK1 and 70 FK6.

**By reading, the bank looks a little different.** The tags above are what the exam builder uses. Reading each question for the topic map put
more in FK2 (86 against 29) and fewer in FK1 (300 against 380), and more in Diagnosis (682 against 585) and fewer in Oral Health
Management (767 against 890). The same areas are short either way ([report](reports/QB-04.md#tags-and-reading-disagree)).

**Thin clinical tasks.** Floors for the whole bank. They are our judgment: JCNDE doesn't publish a weight for each task. "By reading" is what
QB-04 found each question to be about, whatever its tag says.

| CC | Decision | By tag | By reading | At least | Open slots | Written in |
|---|---|---:|---:|---:|---:|---|
| 2 | Find the patient's main concern | 0 | 12 | 12 | 13 | medcx, endo, case A |
| 11 | Reconcile conflicting history and records | 0 | 9 | 12 | 18 | gpath, pharm, medcx, case B |
| 12 | Choose and sequence a complete plan | 0 | 12 | 20 | 26 | pros, endo, case C |
| 14 | Take culture and special needs into account | 29 | 0 | 15 | 27 | prof, pharm, anes, anat |
| 16 | Prevent and manage a medical emergency | 2 | 43 | 20 | 26 | medcx, anes, physio |
| 39 | Judge a new trend or technology | 1 | 0 | 8 | 9 | pharm, rad, oper |
| 42 | Know your scope and refer | 6 | 9 | 20 | 23 | endo, opath, oms |
| 43 | Choose equipment and technology | 11 | 5 | 12 | 15 | prof, endo, pharm |
| 48 | Plan for a disaster or interruption | 0 | 0 | 7 | 7 | infect, prof |
| 49 | Supervise the dental team | 2 | 2 | 8 | 7 | prof, anes |
| 50 | Assess your own skills | 0 | 1 | 10 | 13 | prof, endo |
| 55 | Improve quality | 4 | 11 | 10 | 12 | prof, rad |

Count the floor by reading. CC16 is well covered: 43 questions already manage an emergency under other tags, so write only the
emergencies the map lists as untested. A complaint printed in a patient box doesn't show that finding it was tested.

## Cases and images

There are 124 cases with 493 questions, more than Bootcamp's share, so only eight are added. The tradeoff: a full practice
exam uses 200 case questions, so whole cases start repeating after about two and a half papers. Cases with an image come
first when that is revisited.

**Images are the bank's weakest part:** 10 standalones and seven cases have one. Aim for at least **25 cases and 50 standalones
that can't be answered without reading the image**: 25 new standalones in rad, 15 in opath, 10 elsewhere, the eight new cases,
and images added to existing text cases for the rest. Count a case once however many of its questions share the image.
Put the image work ahead of the text batches (see [the order](BUILD.md#the-order)).

## If the exam changes

Write against today's outline and hold nothing back (Sam, 2026-12-29: "Lets still plan things as if they wont change and we
can adjust in the future"). The JCNDE has a practice analysis scheduled for 2026-27, content panels in 2027 and a new passing
standard in 2028 ([reference](../research/inbde.md), section 5). No date is set for any change. The yearly check in QB-27
looks for it, and the tags on every question let a session re-map the bank then.
