# oper part B: the fix brief (stage 5, 2026-12-13)

Given to each fixer helper with its packet: `<F>.items.json` (the items to fix, as drafted), `<F>.verdicts.json` (the
checkers' issues for them: fix every medium or high issue; take a low one when it costs nothing), `<F>.cases.json` (for
case items: the box and every sibling's stem and key, so a fix doesn't leak into or from a sibling) and
`<F>.facts.jsonl` (the records you may cite). Read `docs/boards/verify/oper-r1/brief-draft.md` first: its item rules all
still hold (one defensible answer, no giveaways, stem names, conditions, style, output fields).

Write only in your scratch folder: `<F>.fixed.json` (a JSON array of the fixed items, every field, same ids; a case item
whose box you changed adds `{"case_id","box"}` elements at the end) and `<F>.fixes.md` (one line per item: what the
checker flagged, what you changed, anything you didn't take and why). No other path, no web, no git.

Keep each item's id, concept, sec and phase. Keep the key the same idea unless the verdict shows it is wrong. A changed
box must stay true for every sibling item in its case.

Session lead's calls on particular items:
- b-oper-0121: don't turn it into a hemostasis or materials item (the blueprint's plan notes: c-oper-0005 asks only the
  definition of a direct pulp cap after a mechanical exposure). Take the defining words out of the stem ("straight onto
  it", "no pulp tissue removed") so the student must know the term, make the why lines say what each other technique is,
  and set `cog` 2.
- b-oper-0150: keep inside NRT-15 but teach no gastric lavage: the over-15 mg/kg option reads "immediate admission,
  cardiac monitoring and IV calcium gluconate".
- b-oper-0174: reword the stem as "Each of the following is a step the ADA recommends to reduce a patient's BPA exposure
  from a resin sealant EXCEPT one. Which is the EXCEPTION?" and make the key a technique that is not on the ADA's list
  (and that no record says lowers exposure); `withholding sealants` may stay in the explanation as the wrong idea.
- b-oper-0162, b-oper-0173: four options; if no fourth option is both plausible and clearly ruled out by a record, say so
  in your notes and leave three.
- b-oper-0125: put in the box (c-oper-0006's findings, tooth 12's line) that the field can't be kept dry (bleeding not
  controlled with retraction cord; a rubber dam retainer can't be seated), without naming a material.

Your final reply: the ids you changed and one line on what you're least sure of.
