# oms part B: the fix brief (stage 5, 2026-12-16)

Given to each fixer helper with its packet: `<F>.items.json` (the items to fix, as drafted), `<F>.verdicts.json` (the
checkers' issues for them: fix every medium or high issue; take a low one when it costs nothing), `<F>.cases.json` (for
case items: the box and every sibling's stem and key, so a fix doesn't leak into or from a sibling) and
`<F>.facts.jsonl` (the records you may cite). Read `/tmp/claude-0/s/958260355004/scratchpad/oms/draft/brief-draft.md`
first: its item rules all still hold (one defensible answer, no giveaways, stem names, conditions, style, output fields).
The blueprint's plan notes (limits on records) are in any drafter packet's `plan_notes`, e.g.
`/tmp/claude-0/s/958260355004/scratchpad/oms/draft/S1/S1.packet.json`: read them.

Write only in your scratch folder: `<F>.fixed.json` (a JSON array of the fixed items, every field, same ids, drop the
`checked`, `lec`, `type`, `ov`, `added` fields; a case item whose box you changed adds `{"case_id","box"}` elements at the
end with the whole box) and `<F>.fixes.md` (one line per item: what the checker flagged, what you changed, anything you
didn't take and why). No other path, no web, no git.

Keep each item's id, concept, sec, phase and fmt. Keep the key the same idea unless the verdict shows it is wrong. A
changed box must stay true for every sibling item in its case, and must not name a sibling's key.

Each verdict carries `rendered_as_checker_saw_it`: the item as the checker read it, with the options SHUFFLED. Option
letters in an issue refer to that rendering, not to the `choices` order: map them by text.

Session lead's calls on particular items:
- **Odd-one-out keys** (b-oms-0109, b-oms-0121, b-oms-0123, b-oms-0131's qualifier): no option set may have three options
  sharing a lead ("Extract it...", "Excisional...") against a differently shaped key. Give the four options four different
  shapes or two-and-two, each a specific, record-backed wrong course. Keep each key the same idea.
- **b-oms-0109 / c-oms-0003's box:** state in the box that tooth 3's crown is not restorable (caries extends below the
  bone crest / too little sound structure), while its roots are sound and the canals treatable, so MR-6's root retention
  is the preferred approach and restoring the crown is ruled out. Keep every sibling item true and leak-free; no item stages
  the MRONJ.
- **b-oms-0120:** remove the setting ambiguity: the stem or box places him where CT is the expected next image (for example,
  an emergency department after the facial injury), or make the panoramic option clearly wrong from a stated fact. Keep the
  box true for 0118, 0119, 0121.
- **b-oms-0133:** keep it the NICE sibling (the plan's choice: the other sibling asks AAOMS). Name the guidance plainly in
  the stem ("UK NICE guidance (2000)"), and make sure no option is right under AAOMS while wrong under NICE.
- **b-oms-0135:** drop the author name if the cited records' `stem_names` allow (the plan notes allow "under 2 mm" without
  a name); describe the defect size as found clinically or on CBCT, not measured on a panoramic image; if OAC-4 or another
  packet record supports clot protection and sinus precautions, the key may say so; otherwise make the key and distractors
  differ in what the records rule out, without a key that reads as "do nothing".
- **b-oms-0137:** keep three options (Seddon has three classes; a three-option item is allowed when no fourth plausible one
  exists); fix the other issues.
- **b-oms-0131:** add a plausible fourth wrong site the records rule out, and give every option the same shape and length.
- **b-oms-0143:** PPS-12 needs Avila-Ortiz named (`stem_names`), so keep the name; make the options equally hedged or
  equally plain, so the key isn't the only hedged one.
- **b-oms-0140:** replace the two weak distractors with spaces that a perforation BELOW (or above) the mylohyoid could be
  confused with, each ruled out by ODI-5/ODI-6's principle; no specific tooth-by-tooth rule (fact gap).
- **b-oms-0122:** even option lengths; clean up the muddled why line.
