# pros part B: the round-3 fix brief (stage 4b, 2026-12-15)

The same job and rules as `/tmp/claude-0/s/929138154082/scratchpad/pros/fix1/brief-fix.md` (read it first, and the
drafting brief it names). These items were fixed once and two fresh checkers flagged them again; this is the last
round: an item that fails the next check is dropped. Fix every medium or high issue in `<F>.verdicts.json` (it holds
both checkers' issues). Output `<F>.fixed.json` and `<F>.fixes.md` in your folder only.

Session lead's calls:
- **c-pros-0009 drops b-pros-0139** (the two-implant overdenture choice): every later stem must name the overdenture, so
  it leaked. Add to c-pros-0009's box, under findings, the plan: "Plan agreed: a mandibular overdenture on two implants
  placed between the mental foramina; new maxillary complete denture" (adjust wording to fit), and write the whole box
  as a `{"case_id","box"}` element. b-pros-0140 to 0142 may now name the plan freely.
- **b-pros-0140:** don't key the largest number of an ordered series behind "at least ... even though"; make the stem
  neutral ("what minimum distance ... does Juodzbalys's 2010 review advise"), naming the review (IMP-10), and use
  options that put the key inside the series, e.g. 1, 2, 4, 6 mm? No: 6 mm also satisfies "at least". Prefer a
  non-numeric angle if needed: which landmark the distance is measured from, or why a panoramic image may miss a loop
  (IMP-10's conditions). Keep it on IMP-10 and within the plan notes ("about 4 mm; never rely on a panoramic image for
  the loop").
- **b-pros-0141:** four options (add magnets or another IMP-27 attachment only if a record or the box rules it out; else
  use "splinted bar on two implants with a clip" vs IMP-27's statements), and the key must say Locator-type attachments
  with angle-correcting (extended-range) inserts or otherwise stay within IMP-27's "about 40 degrees".
- **b-pros-0142:** if monoplane teeth stay as a distractor, a record must rule it out for her; otherwise replace it. The
  stem names the trial (OCC-16's study) as the source. Lingualized "recommended", never "proven superior".
- **b-pros-0127:** a realistic timeline: the definitive crown's try-in in about a week is fine if the cord choice still
  turns on blood pressure (IMR-11) and the staining distractor is ruled out another way (or replace that distractor).
- **b-pros-0128:** make the order clear: latex touched the preparation after the rinse (or say the rinse was before), and
  stay within IMR-5's conditions (contamination is the accepted mechanism; one study found no inhibition from gloves
  touching only the cord).
- **b-pros-0123:** no odd-one-out: e.g. two non-metal options (fiber post vs zirconia post, if a record lets you rule
  zirconia out: PCR-3, PCR-4, EN-116), or ask the property (elastic modulus close to dentin) instead of the material.
- **b-pros-0104 and b-pros-0114:** no option-set pattern (three "keep" options; two lingual-bar options).
- **b-pros-0163:** TPR-6 lists convergence over 20 degrees as an indication for auxiliary features; TPR-7 says they add
  little on an over-tapered short die. Resolve the conflict or reframe (e.g. ask which correction does most for this
  preparation, with re-preparing to reduce convergence as the key if TPR-4/TPR-5 support it). Keep fmt "least" only if
  the answer is unambiguous; otherwise keep fmt but choose another LEAST question within TPR-4 to TPR-7, TPR-16.
- **b-pros-0157:** no lone hedge; all options make the same strength of claim.
- **b-pros-0183:** name the ITI's 2004 consensus in the stem, and write option B as early placement "without
  augmentation" so it is clearly not what IMP-15 advises.
