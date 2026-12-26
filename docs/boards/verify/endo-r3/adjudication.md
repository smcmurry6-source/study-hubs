# endo stage 4b, round 2: adjudication (T-21 part B, 2026-12-09)

This is the second fresh re-check of the endo items that changed after [round 1](../endo-r2/adjudication.md). It was
Claude-only. Each checker was a fresh Claude agent with `docs/boards/checker-prompt.md` and its own scratch folder. It
was given only its batch and told to touch nothing else.

`node tools/boards/check-items.mjs --unit endo --ids <the 20 below> --passes 1 --prepare` made the batches. It ran twice,
once for this folder and once for `second/`, so every item had two independent readers. The tool adds each item's
case-set siblings, so 36 items were read. The checkers hit the account's usage limit partway through and were resumed
after it reset; each verdicts file is complete.

`summary.json` in each folder is the tool's `--collect` output:

| Folder | Pass | Fix | Reject | High issue |
|---|---|---|---|---|
| this folder | 33 | 3 | 0 | none |
| `second/` | 30 | 6 | 0 | none |

Twenty items were re-checked:

- the 13 fixed after round 1: b-endo-0109, 0114, 0115, 0121, 0126, 0130, 0131, 0134, 0140, 0142, 0143, 0163 and 0164;
- 0113, whose stem changed;
- 0119, 0120, 0122 and 0123, because c-endo-0005 lost its CBCT line;
- 0129, because c-endo-0007 gained a line;
- 0136, whose stem changed.

**The rule** is perio's (`../perio-r3/adjudication.md`). An item fixed after round 1 whose round-2 flag holds up is
**dropped**, and its id is retired in `tools/question-ids/boards.txt`. An item that passed round 1 and drew its first flag
here gets its one fix round and one more fresh check ([round 3](../endo-r4/adjudication.md)).

## Passed both readers

**Fixed after round 1:** b-endo-0114, 0121, 0126, 0140, 0142, 0143, 0163 and 0164.

**Changed for a box or stem:** 0113, 0119, 0120, 0122, 0123, 0129 and 0136.

**Siblings:** 0106, 0107, 0108, 0110, 0112, 0116, 0117, 0118, 0124, 0125, 0127, 0132, 0133 and 0135.

## Dropped: fixed after round 1, flag upheld in round 2

| Item | Round-2 flag | Why it holds |
|---|---|---|
| b-endo-0109 | M ambiguity: "She returns 2 days later" never says that the canal was debrided and the swelling drained, yet the key and its why line rest on "once definitive care is done" (AB-3 allows an antibiotic for an untreated localized abscess) | Upheld. Stage 5 took that sentence out of the stem because it gave away 0108's key. No wording does both jobs. |
| b-endo-0115 | M ambiguity: the later stems in c-endo-0004 (0116 "whether tooth 14 has a crack", 0117 "a worsening crack", 0118 "the crack stops short of the floor") name its key | Upheld. Case items also appear one at a time in the bank, as perio-r4 found for 0118. With 0115 gone, those three stems give nothing away. |
| b-endo-0130 | M giveaway (both readers): round 1's new distractors all conclude that the pain is dental, so the key is the odd one out | Upheld. Round 1's fix replaced one odd-one-out pattern with another. |
| b-endo-0134 | M ambiguity (both readers): "during vital pulp treatment" doesn't say how far the pulp was taken. After a cap or a partial pulpotomy, the next step is a full pulpotomy, so the item teaches skipping a step | Upheld. Stage 5 had named the full pulpotomy, and round 1 found that this gave away 0133's key. Here too, no wording does both jobs. |

The dropped concepts go to the next session on endo, with the blueprint unchanged (`docs/boards/NEXT.md`):

- no-antibiotics-for-pulpitis: 0109, the review-visit EXCEPT item
- cracked-tooth-diagnosis: 0115, the first item of case 4
- trigeminal-neuralgia-mimic: 0130, the anesthetic-relief item
- pulpotomy-hemostasis: 0134

The count check's SIBLINGS, QUOTA and CASE-ORDER lines are short by exactly these four.

With them out:

- c-endo-0002 has 4 items, c-endo-0004 has 3 and c-endo-0008 has 4.
- c-endo-0007 has 2 items (0129, 0131). That is under the case-size guide's 3 to 6, as perio's c-perio-0005 was, and the
  part A note asked for three decisions.
- 0135's stem began "In fact the bleeding stops", which followed 0134. It now reads "The bleeding from the exposed pulp
  stops within a few minutes", so it goes to round 3.

## First flag here: one fix round, then round 3

| Item | Round-2 flag | Fix |
|---|---|---|
| b-endo-0111 | M giveaway: only the key repeated the box's fever and malaise, and D was an absolute ("No apical diagnosis applies") | Each option is now a diagnosis with a reason: chronic apical abscess because broken for months; symptomatic apical periodontitis because tender to percussion; the key, acute apical abscess because of the rapid onset of pain and swelling; asymptomatic apical periodontitis because a radiolucency is present. The stem reads "Which apical diagnosis of tooth 19, with its reason, is accurate?" |
| b-endo-0128 | M giveaway: two options turned on "no response", which 0127 just taught is not conclusive; M rationale: B's why line explained away mobility at 3 months | B is now "Tenderness to percussion, with no discoloration and a normal PDL space": one sign standing alone, against the key's two (EN-118). Only A turns on no response |

## Not upheld, but fixed and re-checked

| Item | Round-2 flag | Call |
|---|---|---|
| b-endo-0131 | M distractor (one reader): extraction of a tooth that tests normally is implausible; "the tooth she points to" and "the tooth nearest the trigger zone" need facts the box doesn't give | Not upheld at medium. Extracting or treating the tooth where the pain is felt is the misdiagnosis that EN-48 and EN-49 warn about, and the other reader passed it. The wording issue is real, though, so it was fixed: "Root canal treatment of an upper right tooth, to see if the pain stops" and "Extraction of an upper right tooth, since that is where the pain is felt". It goes to round 3 with the others, under the same rule. |

After round 2: 68 items, 32 in 8 cases, 10 negatives (14.7%), cog 6/44/18 (level 3 26.5%, level 1 8.8%), key positions
16/16/17/16. Lint shows 0 errors.
