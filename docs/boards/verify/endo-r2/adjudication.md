# endo stage 4b, round 1: adjudication (T-21 part B, 2026-12-09)

This is the first fresh re-check of every endo item that changed in [stage 5](../endo-r1/adjudication.md). It was
Claude-only. Each checker was a fresh Claude agent with `docs/boards/checker-prompt.md` and its own scratch folder. It
was given only its batch (the items, their case boxes and their cited fact records) and told to touch nothing else.

`node tools/boards/check-items.mjs --unit endo --ids <the 49 items> --passes 1 --prepare` made the batches. It ran twice,
once for this folder and once for `second/`, so every item had two independent readers. The tool adds each item's
case-set siblings, so the 53 items read are:

- the 31 items fixed in stage 5;
- the 18 that passed but changed (their case box, or a low issue);
- 4 unchanged siblings read for context (b-endo-0115, 0116, 0117, 0131).

`summary.json` in each folder is the tool's `--collect` output:

| Folder | Pass | Fix | Reject | High issue |
|---|---|---|---|---|
| this folder | 44 | 9 | 0 | 1 item |
| `second/` | 43 | 10 | 0 | 2 items |

Every keyed answer held up.

**The rule** (`BUILD_SPEC.md`'s stage 4b, "pass, else one more fix round, else the item is dropped", as perio applied it
in `../perio-r2/`): an item flagged here gets its one fix round and one more fresh check
([round 2](../endo-r3/adjudication.md)). An item whose round-2 flag holds up is dropped, and its id is retired in
`tools/question-ids/boards.txt`.

**A correction to stage 5's case-lock note.** Stage 5's note said that a case set locks each answer, so a later stem
that takes an earlier answer as given gives nothing away. That is true in the Cases set. But the bank also shows each
case item on its own card, with its box, in its other sets and in any order (`pboxHTML()` in `widget/hub-bank.js`). So
this round treats a stem or option that names an earlier item's key as a leak, as perio's stage 4b did (perio-r3's
0118).

## Passed both readers

b-endo-0101, 0102, 0103, 0104, 0105, 0106, 0107, 0108, 0110, 0111, 0112, 0113, 0116, 0117, 0118, 0119, 0120, 0122, 0123,
0124, 0125, 0127, 0128, 0129, 0132, 0133, 0135, 0136, 0138, 0141, 0146, 0149, 0151, 0152, 0155, 0161, 0162, 0166, 0170
and 0171 (40).

These still go through round 2, because their box or stem changed for the fixes below:

- 0119, 0120, 0122 and 0123: c-endo-0005 lost its CBCT line.
- 0129: c-endo-0007 gained "no exposed root surfaces or cervical lesions".
- 0136: its stem now says "after vital pulp treatment".
- 0113: its stem no longer takes 0112's antibiotic as given ("If he is given an antibiotic, which one ..."), a low issue
  from stage 4 that this round raised again.

## Flagged: 13 items, all fixed

Every medium or high issue was adjudicated and upheld. "Readers" gives this folder's verdict first, then `second/`'s.
Items marked "first flag" passed stage 4 and were not changed in stage 5; they were read here as case siblings.

| Item | Readers | Flag (worst) | Fix |
|---|---|---|---|
| b-endo-0109 | fix / pass | M rationale: fascial-space spread taught as needing only an antibiotic | D's why and the explanation add AB-4's urgent care or emergency department for a rapidly spreading swelling or a threat to the airway |
| b-endo-0114 | fix / fix | M giveaway: two options were findings he already had on day 1; M rationale: the fever "needs watching" | Every option is now a new finding at the return visit: opening down to 15 mm with trouble swallowing and breathing (key); 39.2 °C with chills; a fluctuant swelling; a more tender, slightly mobile tooth. The stem asks only about deep space spread, and the fever's why says it needs urgent review |
| b-endo-0115 (first flag) | pass / fix | M rationale: said symptomatic apical periodontitis needs tenderness to percussion (EN-14 says biting and/or percussion) | The stem asks why tooth 14 hurts. A's why says biting pain can meet the definition, but the term names inflamed apical tissues, not a cause |
| b-endo-0121 | fix / fix | **H giveaway: the box's CBCT line answered it** | The CBCT line is out of c-endo-0005's box. The item is answered from the periapical radiograph (one canal filled per root, a lesion at the mesiobuccal root) and the anatomy (EN-68). Cog 3, diff 2, as drafted |
| b-endo-0126 | fix / pass | M rationale: the 6-week option contradicted 0125's 2-week splint | D is now "About 3 months after replantation, at the first radiographic recall" |
| b-endo-0130 | fix / fix | M giveaway: the key was the only cautious option, and B named 0129's key | New distractors: "makes a neuropathic cause unlikely", "points to one of the restored teeth" and "cannot separate pulp from periodontium, but places the pain in the teeth" (cautious, like the key). No option names trigeminal neuralgia |
| b-endo-0131 (first flag) | pass / fix | M distractor: every distractor was invasive | B is now a desensitizing toothpaste with a review in 4 weeks. c-endo-0007's box adds "no exposed root surfaces or cervical lesions" |
| b-endo-0134 | fix / fix | M giveaway: the stem named 0133's key (full pulpotomy) | The stem now reads "during vital pulp treatment of tooth 19", and C reads "finish the treatment next week". The explanation keeps EN-101's "after a partial or full pulpotomy". 0136's stem changed the same way |
| b-endo-0140 | fix / pass | M giveaway: the false statement was the only flat one | D is now "The electric pulp test reading generally reflects how inflamed the pulp is" |
| b-endo-0142 | pass / fix | M giveaway: "every" appeared only in distractors | Now "A small-field CBCT as the first image" and "Periapical radiography plus a small-field CBCT of the molar" |
| b-endo-0143 | pass / fix | M rationale: "one negative test", though both tests were negative | The explanation, B's why and the cue now say negative cold and EPT results alone do not establish necrosis in a calcified tooth |
| b-endo-0163 | fix / fix | **H giveaway: each distractor changed one feature, so the key was the center of the set** | Each feature now splits two and two: bound / at working length / gentle; loose / at working length / firm; bound / short / firm; and the key, loose / short / gentle |
| b-endo-0164 | fix / fix | M giveaway: the key was the only option sharing both majority values; M ambiguity: "coronal third" | Options are now small in the coronal third of the root at the crestal bone; small in the apical third (key); small mid-root; large mid-root |

After the fixes: 72 items, 36 in cases, 11 negatives (15.3%), cog 6/45/21 (level 3 29.2%, level 1 8.3%), key positions
17/18/17/17. The count check shows no SIBLINGS, QUOTA or CASE-ORDER line. Lint shows 0 errors.
