# The INBDE Hub trailer

3:52, January 2027, Crown Harbor's included: the class gets one video, not two (Sam, 2027-01-02).
[The task](../../../vault/tasks/2027-01-01-inbde-trailers.md) has Sam's calls. How the tools work: [tools/trailer](../README.md).

Timmy counts down to midnight; eleven hours later he is asleep in his studio chair (Sam's opening), wakes up, and gets back to it. He follows
**one real question** (`b-endo-0150`) from the exam's weights to the page: five blueprint sheets (the balance, the map, the sources, the
writing, the checks), then the same question answered, a case, an X-ray, and the hub. Then he's caught playing Crown Harbor on his
computer. The camera goes into the screen, and for a minute and three quarters it is only the game, with its own music, sounds and
people: its opening film, the repairs, the first night, the day after. It comes back out to him, and he signs off.

| File | What is particular to this one |
|---|---|
| `story.mjs` | Every number and word about the questions, **counted from the bank on every run, never typed in**. `node tools/trailer/inbde/story.mjs` says whether the script is still true; the picture stops if it isn't. |
| `party.mjs` | The studio at midnight and the morning after: the hat, the horn, the banner, the streamers, the window, the clock, the confetti cannon. |
| `computer.mjs` | The other side of the studio: Timmy from behind, at his computer. |
| `game/takes.js`, `game/stage.js` | Crown Harbor, played for real on made-up saves and filmed a frame at a time. |
| `game.py` | Which stretch of each take is on screen and when, and the game's sound. |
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
| "It's a whole game, and it asks you the same questions." | [LEARNING](../../../docs/boards/game/LEARNING.md). |

**Never say or suggest that a person checked the questions, and don't bring up that none has** (Sam, 2027-01-01). Nothing says or
implies that the ADA or the JCNDE made or endorses the hub. No exam date.

## Crown Harbor's part

Sam, 2027-01-02: "maybe a minute or two of just like kind of generally showing the opening and kind of like a little introduction to the
story, to kind of get you intrigued a little bit and briefly show a couple of the mechanics", "pretty cozy and like lighthearted and not
super rapid, fast paced", and Timmy "no longer is talking, and it's using all of the game sounds".

- **The takes are one player's first day**, in order: `title`, `film` (the opening film), `fix` (the repairs), `night` (down into Gumwood,
  a question), `fight`, `win`, `after` (Marlo in the chair). `caught` is what he is playing when we walk in on him.
- **The story stops there.** Not whose letters are on the headlamp, who leaves the candy, what the germs run from, who the envelope is for, a
  later boss or the ending ([the story in order](../../../docs/boards/game/OUTLINE.md)). The game's hidden dev mode is never shown or named.
- **How it's filmed.** `stage.js` opens the real hub page behind `tools/ci/no-leaks.js`, answers every request that isn't a file of this
  checkout with nothing, and moves the clock on exactly 1/30 s a frame. It changes a few lines of the built game as it's served (its frame
  loop, its drawing fewer pixels on a slow machine, the size of its pixels). If the game has moved on and one isn't found, it stops and says
  which. A question has to be up as long as it takes to read before "I'm sure" counts: the game checks.
- **How it's heard.** A take's `take.json` has everything the game's sound was asked to play, by frame, and `game.py` plays it there, over the
  game's score (`node tools/pocket/sounds.mjs` fetches it). At his computer it comes out of a small speaker, which opens up as the camera goes in.

## What is staged

- **The account is made up**: a preview's high-XP account on made-up data, with the clock set to January 4. No classmate is shown.
- **The progress bars fill on Timmy's words.** They start empty and fill to that account's made-up progress.
- **The game's saves are made up**, and the first day is cut short: a few seconds of each part, the opening film's pauses trimmed, the night set up so that the germ
  is on its last legs. The questions, the answers, the hits and the coins are the game's own.
- **The game's people murmur.** In the game they don't: it writes what they say. The murmurs are made with the game's own sound code
  (`tools/pocket/showcase/chatter.py`), as in its film.
- **The card that opens from a source is drawn.** In the hub a tap opens the source itself in a new tab. What the card says it's
  cited for is the fact record, shortened.
- **The decision's words, the sources and the versions** on the blueprints are the bank's own, set in the trailer's type.
- **Not shown:** Timmy's corner of the page (he's already in the picture).

## Images in it

Both are in the hub, and credited on screen and on the About page: a case's radiograph (Al-Nahlawi T, Moradipour Z, Assadian H,
2025, CC BY 4.0) and the panoramic (Hoang KA, Nguyen CTK, Ho CQ, et al, 2026, CC BY 4.0).
