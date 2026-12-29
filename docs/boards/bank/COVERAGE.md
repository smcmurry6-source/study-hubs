# Coverage and the working budget

Revised December 29, 2026, after [the second questions](../reviews/second-questions-2026-12-29.md) were checked (#776, commit
`86a672cc`). The first version of this budget is in git, and its starting count is [QB-01's report](reports/QB-01.md).
Recount with `node tools/boards/bank-report.mjs`. Put dated recounts in `docs/boards/bank/reports/`, not here.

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

"Passed" is 1,678 published questions and 39 that passed and wait for QB-03 (26 ortho, 13 perio). Another 32 drafts did
not pass; a repaired one counts toward its unit's new questions.

| Subject | Units | Bootcamp | Scaled to 2,500 | Passed | Goal | To add |
|---|---|---:|---:|---:|---:|---:|
| Fields of dentistry | endo, pros, oper, oms, perio, peds, ortho | 816 | 708 | 438 | 675 | 237 |
| Oral pathology and radiology | opath, rad | 326 | 283 | 150 | 275 | 125 |
| Medicine | gpath, micro | 291 | 253 | 104 | 240 | 136 |
| Pharmacology | pharm, anes | 281 | 244 | 104 | 230 | 126 |
| Clinical management | medcx, prof, infect | 361 | 313 | 217 | 290 | 73 |
| Anatomy and physiology | anat, physio | 212 | 184 | 119 | 170 | 51 |
| Research and community health | pubh | 86 | 75 | 92 | 95 | 3 |
| Questions in shared cases | any | 508 | 441 | 493 | 525 | 32 |
| **Total** | | **2,881** | **2,501** | **1,717** | **2,500** | **783** |

Research and cases together run about 100 over Bootcamp's scaled numbers, and nothing good comes out, so the other six
goals sit about 5% under theirs. Sam supplied Bootcamp's counts. They say how much practice to offer, not how good a question is or
what the exam weights. Use only the counts: never its questions or explanations. Its rows don't match ours exactly: TMD
is in our `ortho`, and `pubh` includes community health.

## By unit

"P&P" is how many of the new questions should have a Practice and Profession clinical content tag (CC39-56), whatever the
subject. An endodontic question can test weighing evidence or knowing when to refer.

| Brief | Unit | Passed | Goal | To add | P&P | Where the new ones go first |
|---|---|---:|---:|---:|---:|---|
| QB-15 | endo | 58 | 152 | 94 | 24 | Conflicting tests, trauma, retreatment, prognosis, referral |
| QB-16 | pros | 69 | 145 | 76 | 20 | Complete plans (CC12), lab communication (CC56), failures |
| QB-17 | oper | 85 | 129 | 44 | 18 | Prevention (CC52), erosion and wear, materials, lasers |
| QB-18 | oms | 50 | 63 | 13 | 5 | Trauma forces, referral, imaging |
| QB-18 | perio | 55 | 58 | 3 | 1 | Charting, prevention products |
| QB-18 | peds | 66 | 68 | 2 | 1 | Development, prevention |
| QB-18 | ortho | 55 | 60 | 5 | 0 | TMD (CC35), growth |
| QB-20 | opath | 99 | 165 | 66 | 15 | Inherited and developmental disease, immune disease, photos |
| QB-19 | rad | 51 | 110 | 59 | 18 | Films to read, image quality, laser caries detection |
| QB-10 | gpath | 39 | 160 | 121 | 13 | Genetic, developmental, immune and blood-chemistry topics |
| QB-11 | micro | 65 | 80 | 15 | 8 | Vaccines, normal flora, resistance |
| QB-08 | pharm | 53 | 150 | 97 | 26 | Drug classes, interactions, evidence for drug claims |
| QB-09 | anes | 51 | 80 | 29 | 10 | Technique, dose, complications, emergencies |
| QB-12 | medcx | 79 | 90 | 11 | 1 | Medical emergencies (CC16) |
| QB-13 | prof | 91 | 145 | 54 | 51 | Consent, records, supervision, self-assessment, ergonomics |
| QB-14 | infect | 47 | 55 | 8 | 8 | Disaster planning (CC48), exposure |
| QB-21 | anat | 82 | 113 | 31 | 5 | Embryology, tooth morphology, occlusion |
| QB-21 | physio | 37 | 57 | 20 | 3 | Blood gases, acid-base, fluids, pressure |
| QB-22 | pubh | 92 | 95 | 3 | 3 | Informatics |
| QB-23 | cases | 493 | 525 | 32 | 10 | Eight cases built around an image |
| | **Total** | **1,717** | **2,500** | **783** | **240** | |

`gpath` is the largest addition by share. The bank already has more general pathology (FK6) than the exam, so its new
questions go to genetic and developmental disease (FK4), host defense (FK5) and blood chemistry (FK2), not more of the same.

Before a batch, to add is `max(0, goal − passed)` less what another session has reserved. If good, distinct decisions run
out, stop short and say so. Don't write variants to reach a number.

## Exam targets

From the [JCNDE guide](https://jcnde.ada.org/-/media/project/ada-organization/ada/jcnde/files/inbde_candidate_guide.pdf#page=13)
and [test specifications](https://jcnde.ada.org/-/media/project/ada-organization/ada/jcnde/files/inbde_test_specs_july2018.pdf)
([local reference](../research/inbde.md)). They steer the topics inside each subject. Never relabel a question to close a gap.

| Component | Passed | Share now | Exam | To add | At 2,500 |
|---|---:|---:|---:|---:|---:|
| Diagnosis and Treatment Planning, CC1-15 | 576 | 33.5% | 36.2% | 330 | 36.2% |
| Oral Health Management, CC16-38 | 873 | 50.8% | 42.0% | 213 | 43.4% |
| Practice and Profession, CC39-56 | 268 | 15.6% | 21.8% | 240 | 20.3% |

| Foundation knowledge | Passed | Share now | Exam | To add | At 2,500 |
|---|---:|---:|---:|---:|---:|
| FK1 Structure and function | 373 | 21.7% | 12.2% | 28 | 16.0% |
| FK2 Physics and chemistry of biology | 29 | 1.7% | 6.8% | 85 | 4.6% |
| FK3 Technologies and materials | 190 | 11.1% | 8.0% | 45 | 9.4% |
| FK4 Genetic and developmental | 73 | 4.3% | 10.6% | 130 | 8.1% |
| FK5 Host defense | 94 | 5.5% | 9.0% | 90 | 7.4% |
| FK6 Pathology | 347 | 20.2% | 11.8% | 55 | 16.1% |
| FK7 Microorganisms | 167 | 9.7% | 10.6% | 70 | 9.5% |
| FK8 Pharmacology | 191 | 11.1% | 10.6% | 85 | 11.0% |
| FK9 Behavior, ethics, law | 164 | 9.6% | 10.6% | 85 | 10.0% |
| FK10 Research and informatics | 89 | 5.2% | 9.8% | 110 | 8.0% |

FK1 and FK6 stay over because nothing good comes out. The practice exam already balances the three components on each paper.
QB-04 checks these splits against the topic map before writing starts and may move them.

**Thin clinical tasks.** Floors for the whole bank, by primary tag. They are our judgment: JCNDE doesn't publish a weight
for each task.

| CC | Decision | Passed | At least | Written in |
|---|---|---:|---:|---|
| 2 | Find the patient's main concern | 0 | 12 | medcx, endo, case A |
| 11 | Reconcile conflicting history and records | 0 | 12 | gpath, pharm, case B |
| 12 | Choose and sequence a complete plan | 0 | 20 | pros, endo, case C |
| 16 | Prevent and manage a medical emergency | 2 | 20 | medcx, anes, pharm |
| 39 | Judge a new trend or technology | 1 | 8 | pharm, rad, oper |
| 42 | Know your scope and refer | 6 | 20 | endo, opath, oms |
| 48 | Plan for a disaster or interruption | 0 | 8 | infect, prof |
| 49 | Supervise the dental team | 2 | 8 | prof, anes |
| 50 | Assess your own skills | 0 | 10 | prof, endo |
| 55 | Improve quality | 4 | 10 | prof, rad |

A complaint printed in a patient box doesn't show that finding it was tested. Six more questions touch emergencies through a
second tag, so read those before writing CC16.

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
