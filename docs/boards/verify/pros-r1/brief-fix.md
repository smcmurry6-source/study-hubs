# pros part B: the fix brief (stage 5, 2026-12-15)

Given to each fixer helper with its packet: `<F>.items.json` (the items to fix, as drafted), `<F>.verdicts.json` (the
checkers' issues for them: fix every medium or high issue; take a low one when it costs nothing), `<F>.cases.json` (for
case items: the box and every sibling's stem and key, so a fix doesn't leak into or from a sibling) and
`<F>.facts.jsonl` (the records you may cite). Read `/tmp/claude-0/s/929138154082/scratchpad/pros/draft/brief-draft.md`
first: its item rules all still hold (one defensible answer, no giveaways, stem names, conditions, style, output fields).
The blueprint's plan notes (limits on records) are in any drafter packet's `plan_notes`, e.g.
`/tmp/claude-0/s/929138154082/scratchpad/pros/draft/S1/S1.packet.json`: read them.

Write only in your scratch folder: `<F>.fixed.json` (a JSON array of the fixed items, every field, same ids, drop the
`checked`, `lec`, `type`, `ov`, `added` fields; a case item whose box you changed adds `{"case_id","box"}` elements at the
end with the whole box) and `<F>.fixes.md` (one line per item: what the checker flagged, what you changed, anything you
didn't take and why). No other path, no web, no git.

Keep each item's id, concept, sec, phase and fmt. Keep the key the same idea unless the verdict shows it is wrong. A
changed box must stay true for every sibling item in its case, and must not name a sibling's key.

Session lead's calls on particular items:
- **Three options** (b-pros-0101 Newton's three types; b-pros-0159 retention, stability, support): keep three; the
  scale and the triad have no fourth member. b-pros-0141, b-pros-0142 and b-pros-0163: add a fourth option if one is
  plausible and clearly ruled out by a record; otherwise keep three and say why in your notes.
- **b-pros-0150 and b-pros-0152:** the "sits inside the case set" flags are an artifact of how the batch was printed; they
  are standalones. Ignore those flags; take the other issues.
- **b-pros-0164:** key the ranking only (monolithic zirconia least). No option, why line, explanation or cue may give
  0.5 mm as a reduction; give no number for zirconia, or name it as the in vitro minimum thickness from its source. Don't
  use the anterior labial 1.5 mm figure for a molar.
- **b-pros-0165:** no two options may differ only in the finish line unless a record rules one out for this crown
  (a heavy chamfer is accepted for metal-ceramic in standard texts). Make the options differ in depth, or key the
  combination TPR-10 gives in a way no option shares.
- **b-pros-0140:** ask the minimum distance ("at least about how far"), and make the box consistent: the CBCT shows the
  foramina and no anterior loop, or drop "CBCT" from the box if no item needs it (check the case's siblings).
- **b-pros-0142:** no two options may be compatible (lingualized occlusion can be set in balance). Use schemes that
  exclude each other (e.g. lingualized, fully anatomic teeth in group function, monoplane, canine guidance) and keep the
  key "lingualized, recommended or well supported", never "proven superior".
- **b-pros-0170:** the EXCEPTION must not contradict the word "provisional" by definition. Choose a role the PRV records
  don't give a provisional and that no record supports (state the record that rules it out in its why line).
- **b-pros-0173:** keep "2021 review" in the stem (FXP-10's stem_names) but make it a clinical choice for her ("Which
  option is most appropriate for her, given a 2021 review's findings?" or similar), and add the box facts the checkers
  asked for (normal overjet, enough enamel on the abutment, no parafunction) without naming the key.
- **b-pros-0179:** the "most rigid" claim rests on finite element analysis: name it in the stem ("In finite element
  analysis, which...") or ask another angle of RPD-13 to RPD-15 within the plan notes.

Your final reply: the ids you changed and one line on what you're least sure of.
