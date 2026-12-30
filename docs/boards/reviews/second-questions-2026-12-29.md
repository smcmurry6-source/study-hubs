# The second questions: what was checked and published (2026-12-29)

Sam: "yes, check the drafts after this PR", then "yes, rewrite the ten and fix the answer lengths too" and "Merge when
ready". The 547 drafted second questions were checked by fresh-context checkers, two passes on every changed question.
Verdicts: `docs/boards/verify/<unit>-second-r1` (first check), `-r2`, `-r2b`, `-r2c` (after the first fixes and the
answer-length edits) and `-r3`, `-r3b` (after the second fixes). Pull request #776.

| Result | Questions |
|---|---:|
| Published (the hub now has 1,678) | 475 |
| Passed, waiting for room (orthodontics and periodontics) | 39 |
| Did not pass, still drafts (`checked: null`) | 32 |
| Removed (`b-ortho-0162`: its records support only one study's observations) | 1 |

*December 30, 2026:* [QB-03](../bank/reports/QB-03.md) published the 39 and 31 of the 32, and dropped `b-anes-0149`. The lists below are
as they stood on December 29.

The first check passed 219 of 547, asked for fixes on 324 and rejected 4.

## By unit

| Unit | Published | Waiting for room | Still drafts |
|---|---:|---:|---:|
| Anatomy | 40 | 0 | 0 |
| Anesthesia | 28 | 0 | 4 |
| Endodontics | 22 | 0 | 1 |
| General pathology | 14 | 0 | 0 |
| Infection control | 20 | 0 | 0 |
| Medically complex | 37 | 0 | 2 |
| Microbiology | 23 | 0 | 1 |
| Oral surgery | 26 | 0 | 6 |
| Oral pathology | 54 | 0 | 3 |
| Operative | 35 | 0 | 3 |
| Orthodontics | 0 | 26 | 3 |
| Pediatrics | 30 | 0 | 0 |
| Periodontics | 0 | 13 | 0 |
| Pharmacology | 7 | 0 | 0 |
| Physiology | 12 | 0 | 2 |
| Professionalism | 41 | 0 | 1 |
| Prosthodontics | 27 | 0 | 3 |
| Public health | 38 | 0 | 1 |
| Radiology | 21 | 0 | 2 |

## Waiting for room

The content guard is 1,500,000 gzipped bytes (`CONTENT_GZIP_LIMIT`). With orthodontics alone held the build is
1,501,998, still over; with orthodontics and periodontics held it is 1,495,674 (4.3 KB spare). After QB-02 makes room,
publish them by setting `checked` on these ids (every one passed):

`b-ortho-0150`, `b-ortho-0151`, `b-ortho-0152`, `b-ortho-0153`, `b-ortho-0154`, `b-ortho-0155`, `b-ortho-0156`, `b-ortho-0157`, `b-ortho-0158`, `b-ortho-0161`, `b-ortho-0163`, `b-ortho-0165`, `b-ortho-0166`, `b-ortho-0167`, `b-ortho-0168`, `b-ortho-0169`, `b-ortho-0170`, `b-ortho-0171`, `b-ortho-0172`, `b-ortho-0173`, `b-ortho-0174`, `b-ortho-0175`, `b-ortho-0176`, `b-ortho-0177`, `b-ortho-0178`, `b-ortho-0179`, `b-perio-0187`, `b-perio-0188`, `b-perio-0189`, `b-perio-0190`, `b-perio-0191`, `b-perio-0192`, `b-perio-0193`, `b-perio-0194`, `b-perio-0195`, `b-perio-0196`, `b-perio-0197`, `b-perio-0198`, `b-perio-0199`

## Drafts that did not pass

Fix each and check it again (two passes) before publishing, or drop it.

| Question | What the checkers flagged |
|---|---|
| `b-anes-0149` | giveaway |
| `b-anes-0158` | giveaway |
| `b-anes-0159` | citation, distractor |
| `b-anes-0168` | giveaway |
| `b-endo-0179` | citation |
| `b-medcx-0214` | ambiguity |
| `b-medcx-0228` | ambiguity |
| `b-micro-0187` | ambiguity, citation |
| `b-oms-0162` | rationale |
| `b-oms-0164` | style |
| `b-oms-0166` | giveaway |
| `b-oms-0167` | citation |
| `b-oms-0176` | style |
| `b-oms-0181` | citation |
| `b-opath-0189` | style |
| `b-opath-0205` | style |
| `b-opath-0208` | style |
| `b-oper-0193` | citation |
| `b-oper-0196` | giveaway |
| `b-oper-0206` | citation |
| `b-ortho-0159` | giveaway |
| `b-ortho-0160` | rationale |
| `b-ortho-0164` | ambiguity |
| `b-physio-0139` | ambiguity, style |
| `b-physio-0145` | style |
| `b-prof-0216` | giveaway |
| `b-pros-0191` | citation |
| `b-pros-0197` | current, tags |
| `b-pros-0210` | distractor |
| `b-pubh-0198` | style |
| `b-rad-0167` | giveaway |
| `b-rad-0172` | distractor |

## Published questions for Sam

**Put back to the earlier published version**, because the rewrite did worse in the final check. The answer keys are
right; each can still be improved:

| Question | Weakness left in the version now live |
|---|---|
| `b-oms-0104` | One of the ten: the wrong choices are extreme. The rewrite keyed exact weeks, which its fact record says not to. |
| `b-anat-0119` | The wrong choices barely compete and the answer is the longest. |
| `b-micro-0161` | Two choices are not parts of sucrose. |
| `b-ortho-0111` | The stem says "cemented" and only the answer is about the band seal. |
| `b-ortho-0116` | "Distribution" in the stem points to the one choice about spread. |
| `b-peds-0124` | The stem is garbled ("discussing sugar exposure on the ... forms"). |
| `b-pubh-0127` | Tidy wording only; the rewrite made the answer stand out. |
| `b-rad-0136` | The answer and one wrong choice mirror each other. |

**New version kept although flagged:** `b-micro-0131` (the older one taught that azithromycin blocks peptide bond
formation; the new one can be narrowed to two choices), `b-medcx-0114` (the older one keyed pressure alone for two
blood thinners; in the new one all four choices continue clopidogrel) and `b-medcx-0139` (one explanation sentence on
the 3.0 and 3.5 INR limits was added after the last check and compared with fact `AC-1` by this session only).

**Changed after the last check:** `b-oper-0211`'s four choices gained "per day" so Learn doesn't ask for it typed
(BUG-218). The answer is the same.

**Unchanged and flagged as guessable:** `b-anes-0112`, `b-infect-0107`, `b-oper-0106`.

**Worth a look:** `b-physio-0130` now keys a different point; `b-peds-0121` keys a parent's written proxy or telephone
consent, close to what `b-peds-0170` asks; `b-pros-0136`'s choices were rebuilt.

## Answer lengths

Picking the shortest choice now scores 25% on published questions (was 28%) and picking the longest 20% (was 14%),
against 25% by chance. Fixed-order questions still key B or C more often than A or D; that was not asked for.
