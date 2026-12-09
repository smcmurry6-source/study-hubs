# endo stage 4: round 1 (T-21 part B, 2026-12-09)

Stage 4 read all 72 of T-21's items (`b-endo-0101` to `0171`, with the benchmark item `b-endo-0001`), Claude-only: each
checker was a fresh Claude agent with `docs/boards/checker-prompt.md`, its own scratch folder, only its batch (the items,
their case boxes and their cited fact records) and an instruction to touch nothing else. The batches were made by
`node tools/boards/check-items.mjs --unit endo --passes 2 --prepare`: B01 to B08 are the first pass over every item,
P01 to P03 the second pass over the 25 high-risk items (antibiotics, the abscess and spreading-infection case, avulsion,
vital pulp therapy, irrigants, the open apex, the restorability call). `summary.json` is the tool's `--collect` output:
41 pass, 31 fix, 0 reject; one item with a high issue (`b-endo-0170`). Every keyed answer held up.

## Stage 5: the fixes (commit 45f5cfe)

Every medium or high issue was read against the item, its box and its cited records, and upheld; each was fixed in
`src/boards/units/endo/items.js`. No key changed position (the answer spread stays 17/18/17/17 over the 69 items whose
choices shuffle), and no key moved to a fact outside its conditions. Where a checker's suggestion would have keyed a
claim no verified record supports (implant survival for 0151, a referral rule for 0143, a weighting of perforation
levels beyond EN-107 for 0164), the fix took another route, noted below.

**Case sets lock each answer** (`widget/case-sets.js`: "Your answer is kept. You can't come back to it."), so a later
stem that takes an earlier answer as given (0109 after 0108, 0125 after 0124) gives nothing away: the earlier item is
already answered. Only earlier text that reveals a later key matters, and none does after these fixes. (Corrected in
[stage 4b](../endo-r2/adjudication.md): the bank also shows each case item on its own card in its other sets, in any
order, so a later stem that names an earlier key is a leak there; round 2 fixed the ones it found.)

| Item | Readers | Flag (worst, merged over the readers) | Fix |
|---|---|---|---|
| b-endo-0103 | 1 | M giveaway: the key the only hedged claim | New options: the key ("pulp nerve fibers respond, which cannot tell an inflamed pulp from a healthy one") beside an equally measured blood-supply claim, a "mild enough to heal" claim and a "cannot have an apical cause" claim |
| b-endo-0104 | 2 | M giveaway: three amoxicillin plans, two the same | A is now "No antibiotic; cancel the appointment if the pain has settled by then"; the AAE sentence (EN-60, outside its condition) replaced by the ESE's (EN-99); refs AB-1, EN-99, EN-4 |
| b-endo-0107 | 2 | M ambiguity: no sinus tract or pain in the box | c-endo-0002's box: chief complaint "My gum is swollen above my front tooth, and it throbs." (2 days); findings add "no sinus tract or drainage" |
| b-endo-0109 | 2 | M ambiguity: when the findings appear | Stem set at the visit 2 days later, under the ADA's 2019 guideline; every option a finding at that visit (still tender to biting, the key; 38.4 °C; new malaise; spread into a fascial space) |
| b-endo-0110 | 2 | M giveaway: weak distractors, an absolute | New options: resistance to amoxicillin, bone blocking the drug, "only an IV antibiotic reaches the tissues", and the key (no blood supply in a necrotic pulp) |
| b-endo-0111 | 2 | M rationale: pus and pain the box lacks | c-endo-0003's chief complaint now has the throbbing; the explanation and D's why no longer mention pus |
| b-endo-0114 | 2 | M giveaway: two options describe no change | Stem asks for a finding at the next visit; options trismus with trouble swallowing and breathing (key), 38.6 °C, a soft fluctuant swelling, tender submandibular nodes |
| b-endo-0118 | 1 | M giveaway: "cusps uncovered" marks the distractors | Options a bonded MOD composite, a new MOD amalgam over a base, a crown after 6 months in a temporary, and "A cuspal-coverage onlay placed without delay" (key); EN-114 added |
| b-endo-0121 | 1 | M ambiguity: the CBCT's canal finding left out | c-endo-0005's CBCT line now shows an unfilled second mesiobuccal canal and no sign of a fracture; new explanation and whys; cog 2, diff 1 (it is now read off the scan) |
| b-endo-0126 | 2 | M distractor: a timing the case already ruled out | D is now "About 6 weeks after replantation, once the splint is off" |
| b-endo-0128 | 1 | M giveaway: only the key a pair of signs | Every option a pair of findings; key "Gray discoloration and a new apical radiolucency"; EN-26 added for the canal obliteration and unchanged no-response pairs |
| b-endo-0129 | 1 | M giveaway: the only nondental option | B is now burning mouth syndrome (EN-50 for EN-3), so the paroxysmal, lip-triggered attacks do the work |
| b-endo-0130 | 1 | M distractor: two implausible options | Options "rules out trigeminal neuralgia", "starts in a restored tooth", "periodontal rather than pulpal", and the key "It does not show that the pain comes from a tooth" |
| b-endo-0132 | 1 | M giveaway: the key the intersection of two pairs | Balanced pairs: SIP; SAP / SIP; normal (key) / AIP; normal / RP; SAP, so counting finds nothing |
| b-endo-0133 | 2 | M ambiguity: the ESE's partial/full split | Kept the ESE anchor; C's why and the explanation say the AAE's statement makes no split by symptoms; EN-55 added |
| b-endo-0134 | 2 | M ambiguity: which procedure, how long | Stem: a full pulpotomy, bleeding past 10 minutes; A is now ferric sulfate then a cap |
| b-endo-0135 | 1 | M rationale: circular whys | B is now a bonded resin composite; the whys give the reason each material is wrong, from EN-57's summary |
| b-endo-0136 | 1 | M ambiguity: the current restoration unstated | Stem: restored with an MOD composite, root canal treatment through it; D "A bonded composite sealing the access, cusps uncovered" |
| b-endo-0138 | 1 | M giveaway: "sensibility" echoed in the key | Stem asks what a normal cold and EPT response shows; key "Nerve fibers in the pulp can conduct a stimulus"; EN-27 added |
| b-endo-0140 | 1 | M giveaway: the only EPT option | C is a true trauma false-negative statement; the key is "The electric pulp test reading shows how inflamed the pulp is"; EN-26 added |
| b-endo-0141 | 1 | M giveaway: the stem rules out B | Now an order question; key "Adjacent and contralateral teeth first, then the suspected tooth" |
| b-endo-0142 | 1 | M giveaway: two "CBCT first" options | Options a periapical with CBCT only if in doubt (key), CBCT for every case, panoramic first, CBCT added for every molar |
| b-endo-0143 | 1 | M giveaway: three root canal options | A is a small-field CBCT now, D root canal treatment before the canal calcifies further (no referral rule: EN-49's condition); EN-97 for EN-10 |
| b-endo-0146 | 1 | M giveaway: "apical" in the names | Rewritten as a case (pulp removed at an emergency visit, canals never filled, sinus tract), no longer EXCEPT; balanced pairs of previously treated / previously initiated with chronic apical abscess / asymptomatic apical periodontitis; key "Previously initiated therapy; chronic apical abscess"; refs EN-15, EN-7, EN-36, EN-11, EN-41; cog 2 |
| b-endo-0149 | 1 | M distractor: weak distractors | New ones: painless so not the source, the sinus floor superimposed, sinus surgery first |
| b-endo-0151 | 2 | M rationale: the implant claim uncorrected | A is now "Extraction and an implant are preferred once an apical lesion is present", which the guideline rebuts directly (no survival claim: no verified record) |
| b-endo-0152 | 1 | M rationale: the explanation contradicts EN-100 | The explanation says a full pulpotomy may also be considered; the tempting answer is now indirect pulp capping |
| b-endo-0163 | 2 | M giveaway: only the key sounds gentle | Each distractor changes one element: loose at working length; loose and short with firm pressure; bound and short with gentle pressure; key loose and short with gentle pressure; diff 2 |
| b-endo-0164 | 1 | M giveaway: the worst on every feature | Every option repaired at once; asks for the most favorable prognosis; key "A small perforation in the apical third" (EN-107); cog 2 |
| b-endo-0166 | 1 | M ambiguity: retreatment only 4 months ago | First treatment about 2.5 years ago, retreatment 14 months ago, lesion unchanged since; chief complaint (2 years) |
| b-endo-0170 | 1 | **H giveaway: the key worst on both factors** | All premolars, with a trade-off: tooth 5 intact and light, tooth 13 MOD with both ridges lost and light (key), tooth 20 one ridge lost, tooth 12 intact with heavy bruxism |

**Passed, changed for a low issue or a shared box** (18; all go through stage 4b): b-endo-0101, 0102, 0105, 0106,
0108, 0112, 0113, 0119, 0120, 0122, 0123, 0124, 0125, 0127 (their case boxes changed for the fixes above, or a low issue
was cheap to fix: 0101's blood pressure now 118/76, 0105's "best first choice", 0119's stem, 0120's D, 0124's air-dry
option, 0125's "more rigid splint", 0127's lost response), 0155 ("of a healthy adult"), 0161 (the smear layer's mineral
part), 0162 (the key no longer turns on "can"), 0171 (the tempting answer reworded).

**Passed, unchanged** (23): b-endo-0001, 0115, 0116, 0117, 0131, 0137, 0139, 0144, 0145, 0147, 0148, 0150, 0153, 0154,
0156, 0157, 0158, 0159, 0160, 0165, 0167, 0168 and 0169.

Stage 4b (two fresh passes on the 49 changed items) is in [endo-r2](../endo-r2/adjudication.md).
