# The INBDE Hub trailer

1:55, January 2027. [The task](../../../vault/tasks/2027-01-01-inbde-trailers.md) has Sam's calls. How the tools work:
[tools/trailer](../README.md).

Timmy is asleep in his studio chair after a long New Year's Eve (Sam's opening). He counts down, wakes up late, says it's time to get back to
it, and follows **one real question** (`b-endo-0150`) from the exam's weights to a game: five blueprint sheets (the
balance, the map, the sources, the writing, the checks), then the same question answered on the page, a case, an X-ray,
the hub, a few seconds of Crown Harbor, and the sign-off.

| File | What is particular to this one |
|---|---|
| `story.mjs` | Every number and word about the questions, **counted from the bank on every run, never typed in**. `node tools/trailer/inbde/story.mjs` says whether the script is still true; the picture stops if it isn't. |
| `party.mjs` | The New Year's things in the studio: the hat, the horn, the banner, the streamers, the confetti cannon. |
| `picture.mjs`, `page.js` | The page and its look, and `draw(t)`, the part that runs in the browser. |

## Where each claim comes from

| Timmy says | Backed by |
|---|---|
| "Its official weights steer our mix of topics." | The JCNDE's weights and how they steer the bank: [COVERAGE](../../../docs/boards/bank/COVERAGE.md). The bars show the bank is close, not equal ([QB-26](../../../docs/boards/bank/reports/QB-26.md)). It never says official documents set how many questions each subject gets: that follows a prep company's proportions. |
| "Our practice exams use the same split." | `core.json`'s `mock.exam.mix`, checked by `tools/boards/exam-forms.mjs`. |
| "over eighteen hundred decisions ... from the exam's outlines and the ADA's oral health topics" | `src/boards/topics.json`, [TOPICS](../../../docs/boards/bank/TOPICS.md). |
| "Each question tests one." | Every question is on exactly one row of the map. |
| "Every question cites its facts, and every fact names its source." "About two thousand sources" | `content/facts.json`, [the fact records](../../../src/boards/facts/README.md). Sources are counted once each, by address. |
| "written, with AI, in the exam's own formats" | [What the exam is](../../../docs/boards/research/inbde.md); the About page says it's AI. |
| "No recalled exam questions. No prep company's questions." | [The fact records](../../../src/boards/facts/README.md). |
| "Separate AI reviewers try to break it." | [REVIEW](../../../docs/boards/bank/REVIEW.md). |
| "The audit sent this one back three times: too easy to guess." | `docs/boards/verify/audit-r1`, `-r2` and `-r3`, the `endo` batches. The three earlier versions on screen are the ones in those files. |
| "nineteen units", "Twelve questions a day", "A full-length practice exam" (500 questions in 6 sections) | `core.json`. |

**Never say or suggest that a person checked the questions, and don't bring up that none has** (Sam, 2027-01-01). Nothing says or
implies that the ADA or the JCNDE made or endorses the hub. No exam date.

## What is staged

- **The account is made up**: a preview's high-XP account on made-up data, with the clock set to January 4. No classmate is shown.
- **The progress bars fill on Timmy's words.** They start empty and fill to that account's made-up progress.
- **The same question comes up in Crown Harbor** because the night was set up so that it would. The question, the answer, the hit
  and the damage are the game's own.
- **The card that opens from a source is drawn.** In the hub a tap opens the source itself in a new tab. What the card says it's
  cited for is the fact record, shortened.
- **The decision's words, the sources and the versions** on the blueprints are the bank's own, set in the trailer's type.
- **Not shown:** the game's story and its last boss, and Timmy's corner of the page (he's already in the picture).

## Images in it

Both are in the hub, and credited on screen and on the About page: a case's radiograph (Al-Nahlawi T, Moradipour Z, Assadian H,
2025, CC BY 4.0) and the panoramic (Hoang KA, Nguyen CTK, Ho CQ, et al, 2026, CC BY 4.0).
