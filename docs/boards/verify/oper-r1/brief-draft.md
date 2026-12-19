# oper part B: the drafting brief (T-21 part B, 2026-12-12)

Given to each drafting helper with its packet (one case, or one batch of about 10 standalone items). Written by the session
lead from `NEXT.md`'s rule 4, `BUILD_SPEC.md` 4.1, 4.3 and 4.4, the blueprint's `plan.notes` and the lessons of the earlier
units' checks.

## Your job

Write the items in your packet for the INBDE study hub's oper unit (operative dentistry, cariology, dental materials):
original single-best-answer multiple-choice questions for dental students, each keyed on fact records.

**Files.** Read only: your packet `<name>.packet.json` and `<name>.facts.jsonl` (in your scratch folder), and these line
ranges of the repo, for format: `docs/boards/BUILD_SPEC.md` lines 405-436 and 452-518, and one example item,
`sed -n '97,117p' src/boards/units/pubh/items.js` (a case item) and `sed -n '1366,1368p'` of the same file (a case).
Write only in your scratch folder: `<name>.items.json` and `<name>.notes.md`. Don't open or write any other path, don't
browse the web, don't run git. The fact records are the only authority for what is true: no key, distractor reason or
explanation may rest on anything they don't carry (your own knowledge may say why a distractor is *wrong* only when a
record supports it).

## The packet

- A **case** packet has the case's `id`, `outline` (the plan: follow it), `box` (use it; you may add realistic,
  irrelevant lines, never one that names a key) and `items` (each with its id, concept, refs, cog, phase and a one-line
  plan `stem` that gives the key). Write the items in that order.
- A **standalone** packet lists items with id, concept, sec, cog, phase and refs. A concept with two standalones names
  "1 of 2": the plan notes' "Siblings" line says what each sibling asks; make them test different angles. A negative
  item is flagged: the plan notes' "Negatives" line gives its key.
- `plan_notes` hold the unit's limits: read the "Partial records", "Key nothing past these verified records'
  conditions", "Name the body in the stem", "Siblings", "Lessons" and "Overlaps" lines before you write. A standalone
  has its own patient box (`pbox`) only when the question needs a patient; most don't.

## Item rules (each one has been a checker's flag in an earlier unit)

1. INBDE format only: 4 options (3 only if no fourth plausible one exists), one best answer; no all/none of the above,
   no true/false, two-statement, numbered or "which is false" items. Negatives only where the packet flags one:
   "EXCEPT", "NOT" or "LEAST" in capitals with `fmt: "except"|"not"|"least"`; the EXCEPT form reads "Each of the
   following ... EXCEPT one. Which is the EXCEPTION?" (or a natural "... EXCEPT which?"). No negative in a case.
2. **One defensible answer.** Defend each distractor as a checker would: if a guideline also lists it as acceptable,
   change it. Follow the outline's note on which top-tier option is left out.
3. **No giveaways:** the key is not the longest (keep options within about 20% of each other), not the most specific,
   not the only hedged or only cautious option (if the key says "about" or "may", so do others), not the only one that
   echoes stem words, and not marked by grammar. No absolute words ("always", "never") only in distractors.
4. **Cases:** a later stem must not name or imply an earlier item's key, and no stem or box line may give away a later
   item's key; case items show one at a time, but read the set in order as a student would. Each item must be
   answerable from the box plus its own stem. Never "this patient" in a stem (say "her", "his", "the lesion on tooth
   27").
5. **Name the source in the stem** when a cited record has `stem_names` (the lint fails otherwise): "According to the ADA
   2023 guideline...", "Which does the AAPD recommend...". Any record you put in `refs` with `stem_names` needs its name
   in the stem; if naming it reads badly, don't cite that record.
6. Stay inside each record's `conditions` and `status`: a `partial` record only within what its conditions say is
   verified. Use the record's wording for numbers ("about 6.2-6.7", "2 mm").
7. Style: American English; "tooth 30", never "#30"; never "film"; generic drug names in stems and options (a brand in
   parentheses with ® only in a box, when a patient would name it); whole item (box + stem + options) about 40-110
   words; one concept per item; short stem, usually one sentence. Don't copy 8 or more words in a row from a quote.
8. `fixed: true` only for number options (ascending order); otherwise `fixed: false`.
9. `ex`: 2-4 sentences, the reasoning from box and stem to the key, naming the most tempting wrong answer and why it
   fails. `why`: one line per option, in order; the key's starts "Correct." and gives the deciding fact; each other
   line names the error that leads there and the fact that rules it out. `cue`: a short memory hook (required when
   `cog` or `diff` is 3; write one always). `refs`: the fact ids that support the key and every why line (start from
   the packet's refs; add another packet record only if a why line needs it, and say so in your notes).
10. Tags: `cc` and `fk` from the blueprint section's lists (oper-caries CC21, FK7/FK2; detection CC21, FK2/FK3; prevention
    CC52/CC21, FK2/FK7; restore CC21/CC30, FK3/FK7; prep, isolation, amalgam, composite, glass-ionomer, materials CC30,
    FK3 (composite and materials also FK2); indirect CC30/CC38, FK3; esthetics CC38, FK2/FK3). `cog` as planned (you may
    move a 2 to a 3 if the item really asks reasoning; never lower a 3), `diff` 1-3, `concept`, `sec` and `phase` from
    the packet, `hy` the concept's hy text on the first item of an hy concept only (else omit).

## Output

`<name>.items.json`: a JSON array of items, each
`{"id","case"?,"phase","fmt"?,"pbox"?,"stem","choices":[...],"answer":<index>,"fixed":false,"ex","why":[...],"cue","refs":[...],"cc","fk","cog","diff","concept","sec","hy"?}`;
a case packet adds one last element `{"case_id":"c-oper-000N","box":{patient,cc,hx:[...],findings:[...]}}` with the
box as you used it. Vary the key's position (about evenly across 0-3 over your items). Check the file with
`python3 -m json.tool`.

`<name>.notes.md`: one line per item, `id | concept | key | cog | each distractor and the error it catches | what you
left out to avoid a leak or a second answer | unsure`, then any record that looked wrong or a fact you needed and
didn't have. For numbers, show the arithmetic.

Your final reply: the item ids and one line on what you are least sure of. The files are what matter.
