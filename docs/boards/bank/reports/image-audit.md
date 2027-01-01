# Image questions · January 1, 2027

The question bank and **Test me on these** now find all 136 illustrated questions, including 71 sharing an image in 18 patient boxes.
There are 55 standalone questions and 81 linked questions across 26 cases. The inventory still counts 50 standalones and 25 cases requiring interpretation.
The [original audit](../../../../vault/tasks/done/2027-01-01-boards-image-audit.md) explains how the filter missed them.

## What changed

- **Radiology.** The positioning questions require locating the artifact. The shared ameloblastoma image now tests internal partitions and root proportions in radiology, leaving the diagnosis for oral pathology. The extra premolar question requires counting the erupted teeth. The patient case distinguishes old and new imaging, patient and viewer directions, and local shielding rules.
- **Endodontics.** The child pointing to tooth 9 no longer has to be assessed using the cropped-out apex of tooth 8. The questions separate the possible infection route from the visible contour, then ask what the apex means for treatment.
- **Oral surgery.** The history leaves the tooth position for the student to read. The choices distinguish projected overlap from contact, avoid routine CBCT and distinguish likely surgical access from an obligation to extract. Nerve symptoms call for assessment without promising a fixed outcome.
- **Oral pathology.** The histories no longer give away the cheek, heat and palatal ulcer findings. The ulcer explanation calls for adequate biopsy or prompt referral before observation.
- **Accessibility.** Revised 24 image descriptions to give visible spatial and tissue details without naming diagnoses. This was an AI content review and Chromium check. Human clinical review and assistive technology testing were outside it.

## Two readers without the images

The last test for each edited interpretation question is below. Each number is the probability assigned to the correct choice by an independent AI reader without the picture. Both must be at or below 65%. The first ten are the original flags. The last two are case neighbors. The oral surgery follow-up still helps illustrate the decision but does not count toward the interpretation goal.

| Question | Reader A | Reader B | Role | Evidence |
|---|---:|---:|---|---|
| b-rad-0110 | 16% | 12% | Required | [Scores](../../verify/img-audit-shadow/score.json) |
| b-rad-0147 | 26% | 29% | Required | [Scores](../../verify/img-audit-h1/score.json) |
| b-rad-0156 | 26% | 28% | Required | [Scores](../../verify/img-audit-h1/score.json) |
| b-rad-0222 | 36% | 23% | Required | [Scores](../../verify/img-audit-h1/score.json) |
| b-oms-0184 | 62% | 62% | Required | [Scores](../../verify/img-audit-h3/score.json) |
| b-opath-0160 | 43% | 47% | Required | [Scores](../../verify/img-audit-h1/score.json) |
| b-endo-0202 | 65% | 63% | Required | [Scores](../../verify/img-audit-h1/score.json) |
| b-endo-0204 | 55% | 54% | Required | [Scores](../../verify/img-audit-h3/score.json) |
| b-opath-0266 | 10% | 19% | Required | [Scores](../../verify/img-audit-h1/score.json) |
| b-opath-0290 | 40% | 39% | Required | [Scores](../../verify/img-audit-final-hidden/score.json) |
| b-endo-0203 | 61% | 52% | Required | [Scores](../../verify/img-audit-h3/score.json) |
| b-oms-0186 | 88% | 89% | Supporting | [Scores](../../verify/img-audit-h3/score.json) |

## Independent checks

The [first check](../../verify/img-audit-r1/summary.json) covered 18 items with a second reading for five high-risk items.
The [audit](../../verify/img-audit-r2/summary.json) flagged cues between questions, a missing update on tooth position and a parallax question that could be solved by elimination.
The [fresh read](../../verify/img-audit-r3/summary.json) covered the 12 affected case questions. The two radiology clarifications on patient orientation and screen-reader cues
[passed together with their case](../../verify/img-audit-clarifications/summary.json). The 18 edited items kept their original IDs and key positions.
The original 80 image files are unchanged. The mobile regression test is in `tools/ci/boards-paths.js --only images`.
