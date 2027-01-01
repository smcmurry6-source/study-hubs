---
type: task
status: done
hub: boards
created: 2027-01-01
requested-by: Sam
agent: Codex
---

# Boards image question audit

## Original findings before fixes

On [Boards at 65f7a982](https://github.com/smcmurry6-source/study-hubs/tree/65f7a982bfd32bd1e38149fb2ba41702a3bbdb60), **the Diagram questions filter misses 71 of 136 questions showing an image**. It misses all 18 cases with a shared image, including 21 questions classified as requiring interpretation. A fresh test also found that readers could often infer the answer without seeing the image. No definite wrong key surfaced in the visual review.

| Scope | Show an image | Bank counts as image-dependent | Passed the new test among those counted |
|---|---:|---:|---:|
| Standalone questions | 55 | 50 | 44 |
| Questions within cases | 81 | 28 | 24 |
| Distinct cases | 26 | 25 | 23 |
| All questions | 136 | 78 | 68 |

A case counts once if at least one question passes. The bank treats 12 more questions as image-supported and 46 as context only. Those 58 were included in the visual and technical audit and excluded from the new blind test. The new results would put the bank six standalones and two cases below its 50 and 25 targets if adopted. The saved classifications are unchanged.

## Done when

- [x] **Make image questions findable.** In `widget/hub-bank.js:460`, `isFmt` checks only `q.img`. Include the linked case's `stim` as the renderer does. Consider the label “Image questions” for Boards. Test against both direct and shared images. The current filter returns 65 of 136, including 57 of the 78 classified as image-dependent. Verify counts in study and filtered practice without duplicating cases.
- [x] **Review the ten text clues below.** Start with the five where both readers exceeded 65%. Preserve clinically essential history. Ask for a visible distinction between plausible alternatives, or retain a useful question as image-supported. Repeat the [image test](../../../docs/boards/bank/REVIEW.md#images-and-cases) on changed wording before updating the inventory. The two cases that lost their only qualifying item were `c-oms-0008` and `c-rad-0003`. Endodontics case `c-endo-0009` still qualifies through `b-endo-0203`.
- [x] **Check the field of view.** In `b-endo-0202`, only a sliver of tooth 8 appears at the left edge. The lesion is visible against 9, but the apex of 8 is outside the crop. Ask about the visible relationship to 9 or provide a wider film before asking for a conclusion about both roots.
- [x] **Reduce repeat cues.** The same film, `img-opath-0004`, tests ameloblastoma in both standalone `b-rad-0156` and case question `b-opath-0119`. Keep those presentations apart on exams or change one task. The related `b-opath-0319` tests a distinct surgical decision.
- [x] **Review accessible alternatives.** Every image has alt text. Some omit the observation needed to answer, while others nearly repeat one choice. For example, `b-opath-0314` says only that a patch is in view, and `b-pros-0132` omits the side of the cement flecks. In `b-rad-0198` the description of a smooth dome and intact floor matches one choice almost word for word. Keep neutral descriptions and test the clinical inference where possible. For a purely visual task, consider an equivalent accessible question.
- [x] Recheck the build, the image inventory, study and timed flows, and the [Boards hub note](../../hubs/boards.md) after changes.

## Original blinded results

Two fresh AI readers saw the patient details, stem and choices without images, alt text, explanations or keys. Each assigned a probability to every choice. The project's `hidden.mjs` test flags an item if either assigns **over 65%** to the key. Both picked the key on all ten below. These are estimates from one repeat test, not measured student performance. A flag alone does not establish a wrong answer.

| Question | A | B | Clue and suggested review |
|---|---:|---:|---|
| b-rad-0147 | 93% | 94% | Specifying loss of detail from the lower incisors to the mandibular border points to slumping. Ask for the positioning correction from the whole film. |
| b-opath-0290 | 77% | 70% | The palatal injection followed by a solitary sore suggests ischemic injury. Test the lesion pattern before asking for histology. |
| b-opath-0160 | 74% | 74% | Repeated cheek biting and a stable painless bump point to irritation fibroma. Make surface morphology matter. |
| b-rad-0156 | 74% | 71% | Age, location and mobility of a sound molar favor ameloblastoma. Separate the film reading from the repeated diagnosis. |
| b-endo-0204 | 66% | 70% | Trauma at age eight suggests an open apex. Compare plausible reasons for referral that require reading the root. |
| b-rad-0110 | 72% | 63% | The upper versus lower root-tip comparison suggests tongue position. Review alongside the next question, which names obscured upper apices. |
| b-opath-0266 | 68% | 64% | Hot tea and the history of smoking point to heat injury. Ask for the observed palatal pattern. |
| b-oms-0184 | 67% | 64% | Naming the canal border and offering one cautious overlap interpretation cues the answer. Balance uncertainty in both plausible readings. |
| b-rad-0222 | 55% | 67% | No primary teeth remain, which suggests an extra premolar. Ask for position or visible morphology. |
| b-endo-0202 | 66% | 57% | Pain localized to vital tooth 9 next to nonresponsive 10 suggests spread toward 9. See the crop issue above. |

## Coverage and limits

- Scanned all 2,495 published items and linked cases. Matched the image inventory to each rendered item. Inspected 80 distinct images against stems and keyed answers, including 48 radiographs, 28 photos, two CBCT views and two photomicrographs. Checked choice counts, explanation fields, fact IDs, image dimensions, hashes, alt text, credits and source links. All 92 saved licenses, including 12 unused assets, matched the source articles' license records via NCBI.
- The build check, eight image checks and four inventory tests passed. The existing review trail covers every current stem and key. Ten image items have teaching edits since their matching review. [QB-26](../../../docs/boards/bank/reports/QB-26.md) already records two guessable items without a passing verdict, `b-opath-0255` and `b-ortho-0115`. Neither counts toward the 78.
- The original all-at-once browser run timed out on pagination and incomplete cases. An isolated local harness adapted from `tools/boards/look.js` ran four complete batches with 27 additional case siblings. At 390 and 1,366 px, all 136 study cards loaded the expected file with credit and alt text. Images displayed at 266 or 300 px on phones and 560 px on desktop. Timed sections loaded, withheld feedback and scored the supplied keys correctly. Crown Harbor was sampled at six encounters per viewport. No live student data was used.
- This was an AI audit. It did not independently validate every clinical reference, test with a screen reader or establish clinical accuracy through a dentist's review. No question, image, answer, inventory entry or application code was changed.

## Outcome

2027-01-01 · [Fixes and review results](../../../docs/boards/bank/reports/image-audit.md). The filter and filtered practice include all 136 questions. The ten flagged items passed the new hidden-image test. We also revised related case questions and the descriptions of 24 images. No IDs, correct choice indices or image files changed. The initial findings above describe the original snapshot.
