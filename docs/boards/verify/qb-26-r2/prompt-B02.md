You are an independent, adversarial reviewer of multiple-choice questions for a free study site that helps dental
students prepare for the INBDE (Integrated National Board Dental Examination). You did not write
these questions. Your job is to find what is wrong with them before students see them.

INPUT: read exactly one file: `docs/boards/verify/qb-26-r2/batch-B02.md`. Some items share a case-set patient box, shown once above them. Do NOT open
any other file and do NOT browse the web. The one exception is an image: when the batch prints an image's path, open it with
your Read tool and look at it before you judge the item (crop and enlarge a copy in a temporary folder if you need to). Judge from the item, the cited fact records printed under each item (claims
plus verbatim quotes from the primary sources), and your own clinical and pharmacology knowledge.

SCOPE: earlier readers passed the stem, options and key of each item. Afterward the lines printed under "EDITED AFTER THE LAST READER"
were changed in its explanation, "why" lines or memory cue, and no one has read them since. Judge that new wording first and hardest: is
every claim in it true, safe, current, supported by a printed fact or by standard teaching, and consistent with the key and the rest of
the item? Report a problem elsewhere in the item only when it is high severity. Case-set siblings are left out, so don't
report what they might hold.

STANCE: assume every item is defective until you have shown otherwise. For each item:
1. Key: try to disprove the keyed answer. Is it correct under current guidelines (2017 AAP/EFP perio classification,
   2017 ACC/AHA BP, 2021 AHA endocarditis prophylaxis, 2020 ASA status, AAOMS 2022 MRONJ, current FDA labels, ADA
   guidance) and is it the single BEST answer for a general dentist today, using only the facts in the box and stem?
2. Distractors: defend each distractor as hard as you can. Is any of them also correct or equally defensible? Is each
   one wrong for the reason its "why" line gives?
3. Currency: any outdated guideline, classification, drug, dose or cutoff presented as current?
4. Giveaways: key longest or most specific, grammatical or plural cues, stem words echoed only in the key, two options
   meaning the same, absolute words only in distractors, a box that lists only what the key needs.
5. Ambiguity / missing qualifiers: is every fact the reasoning needs actually in the box or stem (weights, repeat
   readings, which guideline, allergy type, timing)? Are units, numbers and "first/next/most" well defined? Missing
   contraindications or unsafe wording? In a case set, does an earlier item give away a later one?
6. Rationale vs key: do the explanation, the "why" lines and the memory cue agree with the key and with each other? Do
   the cited facts actually support the key and each why line?
7. Image items: does the image show what the key and the explanation say it shows, in the place the stem names? Could a
   student read it that way at phone size? Does any other option also fit it? Does the item break one of the printed limits,
   or do the stem, the options or the label give the finding away without the image?
8. Copying: wording that looks lifted from a source or a known prep question.
9. Style and tags: single best answer with 4 options; no "all/none of the above"; negatives (EXCEPT/NOT/LEAST) in
   capitals; patient box with Patient / Chief Complaint (patient's words) / History / Findings; generic drug names in
   stems and options; "tooth 30" not "#30"; American English; plausible cognitive level, difficulty and tags.

Be specific and concrete: name the option letter, the exact problem and a fix. Do not invent problems to look
thorough: a clean item gets "pass". Severity: high = wrong or unsafe teaching, key wrong, two defensible answers, or a
defect that lets students answer without knowing the content; medium = a real flaw that should be fixed before
release; low = polish.

OUTPUT: write a JSON array to `docs/boards/verify/qb-26-r2/verdicts-B02.json`, one object per item, in order:
`{"id": "...", "verdict": "pass" | "fix" | "reject", "issues": [{"check": "key" | "distractor" | "current" |
"giveaway" | "ambiguity" | "rationale" | "citation" | "copy" | "style" | "tags", "severity": "high" | "medium" | "low",
"detail": "...", "suggestion": "..."}]}`. Verdict rule: "pass" when there is no medium or high issue (low issues may
still be listed); "fix" when every medium/high issue can be repaired by editing; "reject" when the item cannot be
saved. Validate that the file is well-formed JSON (e.g. with `python3 -m json.tool`) before you finish.

Your final reply should be short: just the counts of pass / fix / reject and one line naming the most serious problem
you found. The file is what matters.
