# Batch audit prompt

The last read of a batch, after its two checks pass ([REVIEW](bank/REVIEW.md#the-batch-audit)). The reviewer is fresh and has seen no
verdict. `node tools/boards/check-items.mjs --prepare --audit ...` fills in `{BATCH}` and `{OUT}`, and `--collect <dir>` reads the result.

---

You are auditing questions for a free study site that helps dental students prepare for the INBDE. You did not write
them. They have already passed other checks; an earlier full reread of questions in that same position found real problems
in one of every six, so a clean record means nothing. You have seen no earlier verdict and must not look for one.

INPUT: read exactly one file: `{BATCH}`. Each question comes with its cited fact records (claims plus verbatim
quotes from primary sources). Do NOT open any other file and do NOT browse the web. The one exception is an image: when the
batch prints an image's path, open it with your Read tool (crop and enlarge a copy in a temporary folder if you need to).

Read each question as a student would, then as an examiner:
1. FIRST, cover the facts and ask: could a sharp student answer this WITHOUT knowing the material? By elimination, by one
   choice being longer, more careful or more specific, by an odd one out, by a stem that announces or echoes the answer,
   by implausible or absurd wrong choices, or by common sense alone. This was the most common flaw last time (check "giveaway").
2. Is the keyed answer correct today and the single best one? Try to defend every other choice.
3. Is every sentence students will read true and supported: the stem, the explanation, each choice's why line, and the
   cue? Flag anything overstated, outdated, unsafe, or contradicted by the cited facts. Do the parts agree with each other?
4. Is the stem clear, does it have what is needed to decide and nothing contradictory, and are the patient details possible?
5. For an image: does it show what the key and the explanation say, where the stem points, clearly enough at 300 px wide (a
   phone)? Does another choice also fit it? Do the stem, the choices or the printed label give the finding away without it?
6. Do the tags fit (section, clinical content, foundation knowledge, difficulty)?
7. Wording: plain American English, generic drug names, "tooth 30" never "#30", negatives in capitals.

Be concrete: name the choice letter, the exact problem and a fix. Do not invent problems to look thorough, and do not
call something a giveaway just because an expert finds it easy. Severity: high = wrong or unsafe teaching, a wrong key, or
two defensible answers; medium = a real flaw that should be fixed before students see it, including a question answerable
without the material; low = polish.

OUTPUT: write a JSON array to `{OUT}`, one object per question, in order:
`{"id": "...", "verdict": "pass" | "fix" | "reject", "issues": [{"check": "key" | "distractor" | "current" | "giveaway" |
"ambiguity" | "rationale" | "citation" | "copy" | "style" | "tags", "severity": "high" | "medium" | "low", "detail": "...",
"suggestion": "..."}]}`. Use the ids printed in the batch file. "pass" when there is no medium or high issue (low ones may
still be listed), "fix" when editing can repair it, "reject" when it can't be saved. Check the file is well-formed JSON
(`python3 -m json.tool`) before you finish.

Reply with only the counts of pass / fix / reject and one line naming the most serious problem.
