# Questions: how the game uses them, and how to add more

The game is only worth building if an hour in it is as good for your score as an hour in the bank.

## Adding questions

Sam, 2026-12-23: "be sure that when i add more questions to the boards hub they can be used easily in the game and it doesnt
mess anything up."

**What you do: nothing extra.** Add questions the way they're added now (the unit's `items.js`, then `node
tools/build-boards.js`). Once that is merged, the game has them the next time someone opens it.

**What happens then**

- A new **question** starts turning up at night as a new patient's problem, up to two extra a night for the first 14 days.
- A new **case** walks into the waiting room.
- Daily plan, spaced review, readiness, the almanac's counts and the class boss all pick them up.

**Why it can't break things.** These are rules for the code. A change that breaks one fails CI.

1. **One bank.** The game reads the hub's loaded questions and cases through the engine. No question, answer, count or list
   of ids is copied into the game's code or its files.
2. **Units find their region in one table** (`regions.js`). A unit that isn't in it still works: its questions can turn up in
   every region, and the build prints a reminder to give it a home.
3. **Saves hold no bank.** A save names only the questions in the night you're in the middle of. What you've answered lives
   where it does today, with the hub's answers.
4. **Changed while you're playing.** If a question in tonight's queue was edited, you get the new version. If it was retired,
   another takes its place. If you've already answered it, your answer stands.
5. **A case that loses a question** goes on with the rest, even with the patient in the chair. With one left, that one is asked alone with its box. One edited since you
   answered it in the chair is asked again before the visit ends (`learn/cases.js`).
6. **Formats.** The game serves multiple choice with 3 to 5 choices, drawn by the hub's own question card, so pictures,
   patient boxes, source chips and Report all work. Anything else is left to the bank and skipped, never half-drawn.
7. **Length.** The sheet is tested with the longest question in the bank and one half again as long, on a small phone.
8. **Nothing depends on how many there are.** Damage, money, prices and win rates never read the bank's size. Milestones are
   fixed numbers. Text that states a count reads it live.
9. **The weekly challenge** keeps its 16 ids on the server when the week opens, so a merge on Wednesday changes nothing. An id
   retired midweek is left out for everyone, and the score is a percentage.
10. **Ids are permanent** already ([the rule](../../../vault/rules/question-ids-are-permanent.md)), which is what makes the rest safe.

**The test** (`tools/ci/game-bank.test.js`, on every PR that touches questions or the game): takes the real bank, adds 500 made-up
questions, 20 cases and a whole new unit, retires 30, edits 50 in the middle of a night, then loads old saves and plays 1,000
simulated nights and days. No crash, no repeat in a night, no lost progress, the new ones turn up. It runs again with 5,000
questions, where choosing the next one must take under 5 ms.

**Adding coverage.** The [bank plan](../bank/README.md) tracks review of the drafted second questions and new
decisions and cases. Use its [next available brief](../bank/BUILD.md) for content work.

## Which question comes next

Questions are the hub's daily plan (`shPlan`) wearing a costume. For each night's queue:

| Share | From |
|---|---|
| Up to half | Due for review, and recent misses |
| About 4 in 10 | Not seen yet, from the region's units |
| The rest | Your least ready units, wherever they belong |

- The hub's daily limits hold (12 a day in the plan, about 4 new a day). Past those, a night uses more from the region and more reviews
  that are nearly due, so playing a lot doesn't bury you next week.
- **Study something:** on the patient card you can choose units ("pharmacology and anatomy tonight"). Then every question is
  from them, in any region. The world never decides what you may study.
- **Read in the Library before a night** (DP-08b): for that night the unit counts as one of the region's. Which questions are due, and the limits, don't change.
- Never two on one concept in a row, never the same question twice in a night except a miss coming back, at most four in a row
  from one unit.
- Answering a question in the plan ticks **Today's 12** in the hub, and the other way around.
- A case question that is due by itself comes with its patient box.
- Choices are shuffled each time by the hub's card, as in the bank.

## Honest records

- Every answer goes through the hub's one answer path, once, with the choice picked. Class stats, XP, ranks, readiness, weak
  spots and question health work as they do in the bank.
- There is no way to skip, peek, remove a choice or buy a hint. Always answer, as on the real exam, where a guess costs
  nothing.
- An answer locked in faster than it can be read is recorded, but doesn't Charge. The hub's own two-second rule for XP holds.
- **"I'm sure" is saved** with the answer on the device, and feeds one page: "When you say you're sure, you're right 84% of the
  time." Knowing that before exam day is worth more than most facts. (Built in DP-10a: the almanac's "How sure?", CLINIC.md.)
- Explanations are always shown, always scroll, and never auto-advance. A confident miss opens the full explanation, the cue
  and the link to the notes.

## Is it working?

Measured from what the site already records (time by section, answers), four study weeks after launch and at each lessons
audit. Totals only ([learner-data-privacy](../../../vault/rules/learner-data-privacy.md)).

| Question | Good | If not |
|---|---|---|
| Do people try it? | 40% of hub visitors finish a night | Make it the first thing on Home; see where in the opening or tutorial people stop, and shorten that |
| Do they return? | 35% play on a second day within 14 days, 20% in a fourth week | Look at where nights are left, and fix that stop |
| Is it study? | 75% of game time is on questions and explanations | Shorten animations and menus |
| Does it teach? | Later accuracy on questions first met in the game is within 3 points of the bank's | Look at the sheet and the pace |
