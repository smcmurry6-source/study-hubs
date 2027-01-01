# anes stage 4b, round 1: adjudication (T-21 part B, 2026-12-10)

This is the first fresh re-check of every anes item that changed in [stage 5](../anes-r1/adjudication.md). It was
Claude-only. Each checker was a fresh Claude agent with `docs/boards/checker-prompt.md`, given only its batch (the items,
their case boxes and their cited fact records) and told to touch nothing else.

`node tools/boards/check-items.mjs --unit anes --ids <the 12 items> --passes 1 --prepare` made the batches. It ran twice,
once for this folder and once for `second/`, so every item had two independent readers. The tool adds each item's
case-set siblings, so the 17 items read are the 12 fixed in stage 5 and 5 siblings (`b-anes-0101`, `0105`, `0107`,
`0112`, `0113`; the box of `0112` and `0113`'s case had changed).

| Folder | Pass | Fix | Reject | High issue |
|---|---|---|---|---|
| this folder | 14 | 3 (0107, 0110, 0122) | 0 | none |
| `second/` | 14 | 3 (0110, 0113, 0122) | 0 | none |

Every keyed answer held up.

**The rule** (`BUILD_SPEC.md`'s stage 4b, as endo applied it in `../endo-r2/`): an item flagged here gets its one fix
round and one more fresh check ([round 2](../anes-r3/adjudication.md)). An item whose round-2 flag holds up is dropped,
and its id is retired in `tools/question-ids/boards.txt`.

## The flags, and the rulings for the fix round

Every medium issue was read against the item, its box and its records, and upheld.

| Item | Readers | Flag | Ruling |
|---|---|---|---|
| b-anes-0110 | both | medium: giveaway. Three options were allergies, and one clause in the box ("no rash, hives, swelling or wheezing") ruled them all out, so the key was the odd one out | the paraben option becomes early systemic toxicity from anesthetic entering a vessel (LA-7, LA-37), which only the timing and course rule out (it began as the needle went in, before any solution was deposited, and passed lying back); "in Ohio" leaves the box (it served only the paraben rebuttal) |
| b-anes-0122 | both | medium: distractor. Bupropion blocks norepinephrine (and dopamine) reuptake, so the item's own rule made it defensible | bupropion becomes trazodone (VC-5's list); the cue and ex teach VC-5's list, not a mechanism rule bupropion breaks |
| b-anes-0107 | one | medium: distractor. "Exceed the usual maximum, since the gas clears in minutes" was implausible and "leave the gas off the dose record" weak | a believable mistake the AAPD rules out in place of the first; the second strengthened (the time-based record of every agent) |
| b-anes-0113 | one | medium: giveaway. The key was the only hedged option ("could still be") | all four options at the same level of certainty; still only aspiration and false negatives (LA-37 is `partial`) |

Two low notes on `b-anes-0102`, from both readers, were taken up too, since the item is read again anyway as a case
sibling:

- **The case order.** `b-anes-0101` keys a 4% articaine buccal infiltration at this visit, and `0102`, after it, asked the
  lidocaine limit "if no other local anesthetic is given". `0102` moves first in `c-anes-0001`, framed before the first
  injection (the blueprint's row too).
- **The epinephrine ceiling.** 500 mg of 2% lidocaine with epinephrine 1:100,000 carries about 0.25 mg of epinephrine,
  over the 0.2 mg healthy-adult ceiling VC-1 gives; the explanation now says so, so nobody leaves thinking about 14
  cartridges is a routine ceiling.

Other low notes were left as they are, among them `0105`'s "at this visit" pointing to the only temporary condition; `0106`'s options A and D as
opposites; `0101`'s first-line wording resting on the one 2025 review (LA-71); `0104`'s NSAID-first answer being reachable
from the general rule.

## The fixes

Two fixer agents worked from those rulings, one per folder of items; the main session merged them.

- **b-anes-0110:** the paraben option is now "A toxic reaction to an intravascular injection" (LA-7, LA-8, LA-37), ruled
  out because her symptoms began as the needle went in, before any solution was deposited, and passed lying back with no
  treatment; the allergy why lines say the same timing; SYN-1 joins the refs (a faint's warning signs). "in Ohio" is out
  of the box. `cog` stays 3: toxicity against a faint now needs the timing and the course.
- **b-anes-0113:** all four options are plain statements, none hedged and none absolute; the key is "An intravascular
  needle tip has not been ruled out", and the old absolute D became "Aspirating before this block was a wasted step".
- **b-anes-0122:** trazodone in place of bupropion; the cue is VC-5's list ("TCAs and SNRIs exaggerate epinephrine;
  SSRIs, trazodone, mirtazapine and bupropion do not").
- **b-anes-0107:** B is "Use the adult total of 500 mg as his upper limit" (LA-1: at 50 kg even 7 mg/kg is lower; the
  AAPD calculates by weight and its lidocaine maximum is 4.4 mg/kg); C is "Chart the gas only as on or off, with no
  concentration or times". The fixer's first B ("Skip the maximum-dose calculation") was the key's exact opposite, a
  pairing cue, so the main session used the fixer's own fallback.
- **b-anes-0102:** first in its case, asked before the first injection (`phase` stays 'tx'); "if no other local anesthetic
  is given" is out (first in the case, it hinted at the articaine to come); VC-1's sentence on the epinephrine ceiling is
  in the explanation. No round distractor: the only round figures in the records are other drugs' caps, and 400 mg sits
  near the epinephrine-limited dose.

After the merge: lint 0 errors; the count check finds no siblings, quota or case-order problem.
