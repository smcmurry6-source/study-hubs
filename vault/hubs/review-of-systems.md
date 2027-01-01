---
type: hub
tags: [hub, archived]
hub: review-of-systems
status: archived
---

# Review of Systems

DENT 2165 Review of Systems (November 16 to December 11, 2026; self-study with no review sessions; pass/fail): **two
200-question Canvas mock board exams**, Thu Dec 3 and Thu Dec 10, 8:00 am to noon CST, 200 minutes once started, remote
with Respondus LockDown Browser and Monitor, INBDE style "with images & patient boxes". To pass: the course's 8 quizzes and
55% or better over both mocks together (220 of 400). The course's intro deck lists what the mocks cover; "the systems
courses" are Cardio & Respiratory, Renal, Heme & Endo and MSK & GI (Sam, 2026-11-19). The syllabus in the same Drive
folder still has an earlier year's dates (Mon Nov 24 and Wed Dec 3): the intro deck's are this year's. Exam dates and
check-in hours: its entry in `hubs.js`.

**Archived on 2026-12-10, after Mock 2** (Sam, that afternoon: "no need to fix anything in review of systems, but still look at
everything in case theres anything to learn. the class is over so you can take the hub down", then, asked how, "Archive now, page
later"). Its **retrospective** is in `LESSONS.md` ("Hub retrospectives", written that afternoon with Mock 1's 12 check-ins and Mock 2's
first: later ones go into the next audit) and its **recap** is on the dashboard (featured: `f1-adaptive-24`). What the archiving did
(the 2026-12-10 lessons audit): `archiveOn` 4 pm in its `hubs.js` entry (its Mock 2 check-in keeps going), the **Cram Session video and
its Study guide out** (`video` out of `content/core.json`, `content/cram.json` deleted; the audio site drops the video's files two weeks
later by itself), the hub out of `sw.js`'s `HUBS` and `NO_ARCADE`, and Ask Timmy's two mock-day pg_cron jobs removed. It had no
narration or Timmy Time to take off. **Its page comes down with the INBDE Hub's launch** (taken out on `claude/boards-hub`
2027-01-01): `hubs/review-of-systems/` is gone there, and its tests run on the INBDE Hub or on a made-up ordinary hub
(`tools/ci/plain-hub.js`). **The page and its content are in git**: `git worktree add <dir> ff5fa7dd` and run that copy's
`node tools/dump-banks.js <out>` for its bank. What stays: its `hubs.js` entry (the check-in and the recap), its question ids,
the figure kit in `tools/figures/review-of-systems/` and `tools/cram-video/` (CI no longer runs their `--check`), and its labels
and colors on the dashboard and the admin page. The notes
below describe the hub as it ran.

## Before you work on it

- **Source of truth:** `hubs/review-of-systems/content/` (edit the JSON, then `node tools/hub-next/build.mjs --hub
  review-of-systems`), and `index.html`'s `SH_HUB` for the hub's own words (Home, hints, the mock). On the engine from the
  start ([build-a-hub](../how-to/build-a-hub.md)).
- **Closed during a mock** (Sam, 2026-12-03: "turn the hub off at 8am and back on at noon. kick anyone off that is on it at 8am"):
  `index.html`'s `SH_HUB.closed` lists the windows (`{ from, to, why }`, times with their offset, `-06:00` for Central in
  December). In one, the page draws only a "closed" card and loads no content and no shared widget; a page open when it starts
  reloads into the card (checked every 10 s and when the page comes back into view) and the card reloads into the hub when it
  ends (`closedNow()`, `drawClosed()`, `closedWatch()` in `widget/hub.js`). It never applies on 127.0.0.1 or localhost, so the
  smoke test and previews are unaffected. Set for both mocks (Dec 3 and Dec 10, 8:00 to noon; Sam: "Yea to both"). A page
  opened before the change shipped runs the old code and isn't sent off. Ask Timmy, whose switch is `timmy_config.enabled`,
  is off for the same hours by two pg_cron jobs, `sh-timmy-mock-off` and `sh-timmy-mock-on` (`migration_v109.sql`), which
  come off after Dec 10 (the inbox line).
- **A hub of courses, the first** (the engine's course groups, 2026-11-19; Sam: "a section for each course tested and then sub
  sections to make it more manageable", then "Course, then subsection pages"): `core.json`'s `groups` are the 14 courses (`id`,
  `title`, `code`), and each lecture is one **part** of a course, with its `group`, labeled `<code>-<n>` (HN-1, F2-3). The notes'
  list, Home's progress and the Question Bank's lecture picker (with an **Only** button per course) list the parts under their
  course, and each course has one color. On a hub with `groups` the smoke test counts the two-statement, true/false, numbered
  and which-statement minimums **per course**, not per part (Sam: the special formats per course).
- **The mocks' check-ins ask two more questions** (2026-12-03, Sam, the morning of Mock 1: "Be sure to ask if people thought the review
  video or sheet were helpful"): each mock's `extraQs` in `hubs.js` add `video` and `guide` (how helpful the Cram Session video and its Study guide were, with "I didn't
  watch it" / "I didn't use it"), six steps in all. The admin page's check-in view tallies them by itself. Sam turned down a
  tick-any "which courses had more questions than you expected?" the same morning ("Dont ask which course had more
  questions than expected").
- **Two mocks, one countdown:** `core.json`'s `exams` are `mock1` and `mock2`. The engine counts down to the first that
  hasn't closed (noon), so Home moves to Mock 2 on the afternoon of December 3; `SH_HUB.home.byExam.mock2` gives Home its title
  and time for the second. The dashboard's check-in shows from noon on each mock day (`checkinHour` 12), and the hub archives
  itself at 10 pm on December 10.
- **The mock:** 200 questions in 200 minutes (`mock.limit` 12000), drawn by course: `mock.blueprint` has one count per course
  and `mock.groups` lists each course's parts. **The spread is this hub's guess** (by the size of each course): the course
  announced no per-course counts. `likelyShare` 0.5.
  **Any length, or from the filters** (2026-12-09, idea board #12, a classmate after Mock 1; Sam: "implement the idea"): the
  mock's start asks How many (20, 50, 100, all 200, or any number from 10) and Which questions (every course the blueprint's
  way, or What the filters pick), timed at a minute a question (`mock.limit` over the blueprint's 200). A shorter one keeps
  each course's share (`mockCounts()` in `widget/hub-bank.js`: the whole part of each, the leftover slots by chance). The
  bank's **Test me on these** opens it on the filters. So `mock_scores` now holds mocks of many lengths: read its `total`
  before comparing scores (the lessons audit, Insights).
- **No narration** (`"audio": "off"`; Sam: "if we need to we can cut the lecture reading for this hub"): Listen reads in the
  device's voice. Narrating it later, from a separate audio repo, waits for Sam (2026-11-26: "we can handle the review
  of systems recordings later"; [decisions](../decisions.md), the inbox). **No arcade** (Sam, 2026-11-20:
  "No arcade", [decisions](../decisions.md)): More hides its tile while `SH_HUB.arcade` has no games. No Timmy Time. In `sw.js`
  it is in `HUBS` and in `NO_ARCADE` (no arcade files to keep for offline; its figures.js/css are kept).
- **The cram video, Cram Session (2026-12-02, the eve of Mock 1)**: Timmy's video review of all 14 courses, one chapter each
  (about 65 minutes), made by `tools/cram-video/` (its `README.md`; [the task](../tasks/done/2026-12-02-review-of-systems-cram-video.md)).
  It plays from More, Cram Session (`widget/video.js`; Home links to it), one file per chapter on the audio site, named by
  `core.json`'s `video`. Its **Study guide** (2026-12-03, Sam: "is there a way to condense the information into maybe 15 pages", then "dont make the button a pdf download, but it should open a page for this") is a page in the hub, More, Cram
  Session, Study guide (`#more/video/sheet`; a button beside Watch on the Home card and on the Cram Session page): every
  slide written out, drawn by `widget/cram-sheet.js` from `content/cram.json`, which `node tools/cram-video/sheet.mjs`
  builds from the chapters (rebuild and commit it when a chapter changes; CI's `--check` fails a stale one), named by
  `video.sheet`. Each diagram slide's key lists every letter its figure draws (Sam, 2026-12-03: "not all of them seem to
  have listed what the letters mean"): the slide's words where the video names the letter, the figure's own key where it
  doesn't (`fullKey()` in `sheet.mjs`), so a figure's key in `tools/figures/review-of-systems/` reaches the guide too. `sheet.mjs --pdf` prints the same as a 15-page PDF (`out/cram-sheet.pdf`) to hand out; it isn't on the site. The hub's `"audio": "off"` stays: the audio site now takes only a hub's audio folder for it
  (study-hubs-audio#1). **At archiving (Dec 10)** take `video` out of `core.json` with the rest (the Study guide goes with it; `content/cram.json` can be deleted then)
  ([archived-hubs-drop-their-audio](../rules/archived-hubs-drop-their-audio.md)). A change to a chapter means a new cut and a
  new upload (`node tools/cram-video/publish.mjs --wait`): the notes changing don't change the video by themselves.
- **Figures, since 2026-11-30** (at the build Sam said "i dont think we do any figures"; picking the figures package on
  2026-11-29 was the yes, and Sam approved each candidate in the diagram review, [decisions](../decisions.md)): still SVGs
  with lettered parts and a key, the kind of picture an INBDE item shows, built by `tools/figures/review-of-systems/`
  (`shared.mjs` the kit: drawn films and line drawings, the teeth from `widget/teeth.js`; one `<id>.mjs` per figure;
  `node tools/figures/review-of-systems/build.mjs` writes `content/figures.js` and `figures.css`, `--check` in CI,
  `--preview` a contact sheet in `dist/`, `shoot.mjs` its screenshots). `core.json`'s `figByLec` puts each under its part's
  notes, and each has picture questions (`img`, ids 51 and up in their part) that show it above the stem with its key
  after the answer. A figure's title is read aloud, so it never names an answer; letters only in the drawing. The films
  are drawn, never real radiographs (no course material). The first set, 14 figures and 34 picture questions
  ([#594](https://github.com/smcmurry6-source/study-hubs/pull/594)): Radiology `rdErrors`, `rdMaxAnt`, `rdMaxMolar`, `rdMand`,
  `rdPano`; Dental Anatomy `daNumbering`, `daAnomalies`, `daAngle`, `daOcclusal`; Head & Neck `hnSkullBase`, `hnTongue`,
  `hnTrigeminal`, `hnItf`, `hnNeck`. What could come next is on the inbox (Review of Systems' figures, after the first set).
  **Refined against outside sources on 2026-12-01** ([#601](https://github.com/smcmurry6-source/study-hubs/pull/601); Sam: "Use textbooks and outside sources to refine all images and figures
  for accuracy"): each build file's header cites its sources and what each settled, so check there before moving a part.
  `hnItf` is drawn to scale (2.4 px a mm, the teeth's): the ovale is meant to sit just in front of the condyle, so the
  branches crowd there; keep that, and don't move the foramen forward again for room. Where a source disagrees with the
  notes the figure follows the notes and the PR says so. The panoramic condyle signs were one, until Sam's call on 2026-12-02 ("The sources are right"): chin down's condyles high or off the top, chin up's off the sides, in the notes, the questions and `rdPano` ([decisions](../decisions.md)).
  **Redrawn for looks the same day** (Sam: the cranial base needed "better visualization of the nerves other than a circle
  blob", and the neck was "hard to orient yourself"): nerves and vessels are `tube()` in `shared.mjs`. What passes through
  the skull base's openings is in `<g class="rsf-contents">`, which `figures.css` hides while the figure sits above a
  question's stem (`.qfig:not(.qfig-after)`), so counting the nerves at an opening never answers a picture question; any
  figure whose contents would give an answer away can use the same class. `hnNeck` borrows `hnItf`'s mandible (scaled and
  turned, with its teeth), so a change to that jaw's shape shows in both. A profile with the face to the left is the left side.
  Its bones were redrawn again the same day (Sam: "still looks wonky. Particularly the shape and positioning of the bones"):
  the skull behind the face is a faint "ghost" (`--rsf-ghost` in `shared.mjs`, lighter in dark mode), placed by hand around
  the drawn face and the mandible's condyle, not measured; the maxillary teeth are set from the mandibular ones
  (`teethRows()`), so moving the jaw moves both rows. The clavicle is drawn the textbooks' way, the shoulder turned a little
  toward us so the posterior triangle's base shows; a true side view would shorten it to a few centimeters.
  **The other twelve redrawn the same way on 2026-12-02** (Sam: "Give the other figures the same treatment"): the head in
  profile is `head.mjs` (not a figure: `index.mjs` skips it), shared by `hnItf`, `hnNeck` and `hnTrigeminal`, so a change to
  the jaw, the skin's outline or the ear shows in all three. The teeth drawn as teeth (not films) are shaded with
  `shadeTooth()` and the gingiva over them with `gumRow()` (papillae in the embrasures, the mucosa darker beyond), both
  needing `toothDefs()` once in the figure's body; the tooth and gum colors are `--rsf-enamel`, `--rsf-dentin`,
  `--rsf-pulp`, `--rsf-cem`, `--rsf-gum*` and `--rsf-mouth` in `baseCss()`, with their own dark values. The films' bone
  is `bone()` with `thin` (finer trabeculae) and `stretch` (long marrow spaces, the mandible's) set per site. The four
  panoramics draw each tooth once in `<defs>` and place it with `<use>` (without that `figures.js` grew to 2.5 MB; it is
  1.76 MB, 311 KB gzipped, smaller than before the redraw): a tooth's look changes in `once()` in `rdPano.mjs`.
- **Art, its own** ([every-hub-gets-its-own-art](../rules/every-hub-gets-its-own-art.md)), in `tools/figures/site/`: violet
  (`#6b46a8`, a hue no other hub has); the emblem is a checklist on a clipboard with a molar in front; the masthead is a desk
  with a heart chart and a lungs chart on the wall, a lightbox holding a periapical film, books, a molar model, a stethoscope,
  a pill bottle, an hourglass and a pencil; the medal glyph is the clipboard (`widget/ranks.js` `HUB_MEDAL`).
- **Sources** (Sam's Drive: the Review of Systems folder, with the intro deck and syllabus, and one folder per course): Sam
  said "please use everything from those folders": this class's and the class above's study guides, notes, answered
  objectives, practice tests, drug lists and transcripts, and this site's earlier hubs for the same courses. Most courses
  have no professor slides there, so the notes rest on classmates' guides checked against standard references; where
  sources disagreed and how it was settled, per course: [the task](../tasks/done/2026-11-19-review-of-systems-hub.md). Not read: Anki decks (`.apkg`) and HEIC photos. Commercial review material
  (DAT Bootcamp, Dental Decks and the like) was never copied.
  **From 2026-11-22 the professors' slides** (and, for Renal, Dr. Herr's recordings' transcripts), which Sam uploaded then:
  each part checked against them is listed in [the slides task](../tasks/done/2026-11-22-review-of-systems-from-the-slides.md),
  and its `from` in `core.json` names the decks. Where a slide disagrees with a standard reference the hub keeps the
  standard fact and the PR lists the slide's version for Sam. A deck over 10 MB that the Drive connector returns empty
  needs a PDF or smaller copy: Sam gave three as PDFs in the session (2026-11-23: the heart anatomy deck and Dr. Herr's
  foregut and abdominal wall decks; not in Drive in that form, so ask Sam for them again). F1's Introduction to
  Endocrinology and Histology 4 were checked against this site's Heme & Endo and MSK hubs instead (Sam: "check previous
  hubs"), and the other unreadable decks are left to the study guides (Sam: "dont worry about the rest").
  **Sam's calls on the conflicts** (2026-11-23, "use outside sources to decide the content calls"): one fact taught in
  every course, from current references, listed in [decisions](../decisions.md): elective care after an MI, warfarin
  extractions, antibiotics in liver disease, Pseudomonas and the rest.
- **Graded work, "topic check only"** (Sam, 2026-11-19; [decisions](../decisions.md)): the earlier courses' quizzes,
  crosswords and exams were read only to check that every topic they test is covered by the hub's own questions. No question
  was copied or reworded from one, and nothing in the hub says a topic was on one. **This course's own 8 quizzes are never
  used**, not even as context, while they are open ([graded-coursework](../rules/graded-coursework.md)).
- **Questions:** mostly board-style (Sam: "Mostly board-style"): single best answer, patient boxes written as text, EXCEPT
  items, with the special formats. Ids are `<part id>-NN` and permanent (`tools/question-ids/review-of-systems.txt`).
  High likelihood is about 40% of each part's questions: each topic keeps its most direct questions.
- **Scope:** only the intro deck's list (Sam: "None: stick to the list"): no oral histology, dental anesthesia or operative.
  Sam said it again for the practice session's questions (2026-12-02: "do not include the topics that were not in the
  original list"): no clinical dentistry course, even where the practice sets ask it.
- **Not exam hints, High yield** (Sam, 2026-11-20, [decisions](../decisions.md)): the quotes and the topics come from the courses this hub reviews, said
  about those courses' own exams, so they mark high-yield content and never predict the mocks. `core.json`'s `hintsFrom: "courses"` makes the engine
  say **High-yield points** for Exam hints (Home, More, search) and **High yield** for High likelihood (the bank's toggle, the card's tag and its why,
  High yield's intro), and Ask Timmy say the same (`supabase/functions/timmy/core.js`). Words that predict the mocks stay out of this hub's text.
- **The quotes (High-yield points):** 169, every one what a professor said to know, in the professor's words: Medical
  Emergencies' 18 from its recordings, and since the slides (2026-11-22) the rest from the decks, their speaker notes and
  Dr. Herr's Renal recordings. What a professor said not to learn (ECG patterns, airway adjunct sizing, the steroid chart,
  "FOR REFERENCE ONLY! DO NOT MEMORIZE!", the CKD lecture's reference ranges and the like) is left out of the notes and the
  questions, and **nothing says it was left out**: no "don't memorize" point (Sam, 2026-11-23: "dont include a note saying
  'dont memorize'"; [dont-ask-what-professors-skip](../rules/dont-ask-what-professors-skip.md)).
- **Not High likelihood on purpose:** CKD (`rn-disease-01` to `-05`): a classmate's Renal Exam 1 objectives head it "NO EXAM
  Qs on this". The questions stay, since that was about the Renal course's own exam and CKD's dental care is board material;
  Sam kept it so (2026-11-20, [decisions](../decisions.md)). The merge script that built the content keeps it out.
- **Size:** the biggest bank on the site, about 1.2 MB over the wire on a first visit (200 KB before the page has drawn: the
  content JSON loads behind it), against Heme & Endo Exam 3's 780 KB, and about 850 ms of blocking time on the performance
  suite's slowed phone (Heme & Endo Exam 3: 300-370 ms), nearly all of it the background work after Home has drawn (parsing the
  JSON, the search index of every part's notes). Its budget in `tools/release/budgets.json` is set from that (2026-11-20),
  and raised from 1,500 to 1,800 KB on 2026-11-22, when the professors' slides took it to about 1.6 MB (Sam: "I dont
  want to sacrifice the quality of the material", then "a budget raise is fine"; the page still draws by about 2.5 s, the rest loading behind it);
  chunking the search index is on the [inbox](../tasks/inbox.md). Ask Timmy's content
  for it was about 170-200k tokens by length, which is why Timmy moved to Haiku 5.5 ([decisions](../decisions.md),
  [ask-timmy](../reference/ask-timmy.md)). Checked against the professors' slides and recordings (2026-11-22) it passed
  200k, and Sam put the material first ("I dont want to sacrifice the quality of the material just so we can have ask
  timmy"): **Timmy reads the course the student is in** (Sam: "have Timmy only read the course the student is in"), one
  course's notes, tables, cram sheet and High yield, about 36-87k tokens a question (every course's cram sheet when no
  course is known), and the whole hub only when that isn't enough ([ask-timmy](../reference/ask-timmy.md), "Limits and money"). `tools/timmy/test.mjs` fails a course whose prompt
  reaches 95,000 tokens (Haiku 5.5 costs five times as much past a 100k prompt): a course that grows past it needs its
  notes looked at, or the check moved, with Sam.

- **One-page sheets** (2026-11-22, every hub on the engine: `widget/sheet.js`): every part has one, on screen; it says
  High-yield topics and High-yield points here. It shipped with a Print or save as PDF button (all 70 fit one Letter page),
  which Sam took out the same day ([decisions](../decisions.md)).
- **Its tint on the page** ([BUG-198](../release/bug-log.md), 2026-11-22): until then the hub drew in the engine's default
  grey-purple; one line in `widget/hub.css` (`:root[data-hx-hub="review-of-systems"]`) gives it its violet, the four values
  from `tools/figures/site/style.mjs`. A new hub on the engine needs the same line, or it draws in the default too.

- **Its keys were read in full on 2026-11-24** (the lessons audit, after ten "keyed wrong" reports in a day): 51 of Head & Neck's 68 single-answer items and `f1-biomol-03` pointed one choice past the right answer, from the build; fixed, with `tools/data-fixes/2026-11-24-review-of-systems-keys.sql` recounting their class numbers. Every other course and every fixed-order format was right. A new batch of drafted questions gets the same read before it ships ([build-a-hub](../how-to/build-a-hub.md)'s Check, Sam, 2026-11-24). The same audit settled two facts from standard references (Sam: "fix 5"): Gold's agar is 20% sucrose (`om-viral-01`, the Oral Micro notes' media table), and B cells finish maturing in the spleen (`f1-innate-12`, as `f1-hyper-10` and the notes say). After the merge (#552) the class's numbers on the fixed questions needed a second pass ([BUG-200](../release/bug-log.md): the new keys had set their picks aside), and reports #69-#79 got their replies; #68 (Listen) got its reply on 2026-11-25, once [BUG-199](../release/bug-log.md)'s fix (#561) was live. **Listen reads in the device's voice** here (no recordings): a sentence at a time, with the voice picker and a 1x to 2x speed beside the button (`widget/v3.js`, #561); a headless browser has no voices, so test it with a stubbed `speechSynthesis`. The single-answer choices are shuffled on the card, so where a key sits in `choices` gives nothing away. **Read again on 2026-11-26** (the lessons audit): the 52 fixed keys' first tries rose from 17% to 64%, the bank's level, and every other hard item's key held; `hn-neck-10`'s notes were the trap (the ear's nerves, now said part by part: `LESSONS.md`, "A clue in the stem must be in the key's notes"). **Read again on 2026-11-28**: the 52 keys held (first tries like the rest of Head & Neck); report #87's `et-ada-16`, an EXCEPT over "unethical" read backwards, now ends "EXCEPT one. Which one is allowed?" with a plain key (`LESSONS.md`, "An EXCEPT over a negative reads backwards"). **Read again on 2026-11-29**: no key changed; `hn-neck-02` scores lower since the 11-24 vet took its giveaway ("dry and flushed") out of the stem, which is right (`LESSONS.md`, "A stem that names findings the choices list answers them"). **Read again on 2026-12-01**: no key changed; report #88's `f2-virology-25` now asks about HPV as a whole (its stem named the vaccine when half its statements are about HPV's types), and `da-posterior-02` and `eb-ask-04` no longer cite a classmate's guide (the pattern #584 took out of three others: an explanation gives the fact, not which guide said what). **And again that afternoon**: no key changed; 19 hard items no audit had named were read, eleven of them among the 52 re-keyed Head & Neck items, still low since their fix but fair; `hn-itf-09`'s why line now answers its favorite wrong answer (the lateral pterygoid opens the jaw, but runs above the needle's path). **Read again on 2026-12-04**, the day after Mock 1: no key changed; `hn-skull-02`'s why lines now say the petrosal sinuses carry blood out of the cavernous sinus, not into it ("drain the cavernous sinus" read either way), and `f2-autonomic-02`'s favorite wrong answer's line says it shares sweating with the poisoning; a plain question beside each of `hn-skull-02` and `hn-itf-15` is Sam's call ([the inbox](../tasks/inbox.md)). **The notes' tables aren't searched**: search and "Open this in the notes" read the notes' paragraphs and lists, not the 1,486 table rows written into them ([the inbox](../tasks/inbox.md)).

- **Every question was vetted on 2026-11-24** (Sam: "Vet all questions, the answer key, and explanations ... for accuracy,
  clarity, effectiveness, completeness"): all 1,369 read in 19 slices, answered cold and checked against the notes and
  standard references. No key was wrong; 71 questions and 27 notes lines were fixed (the list is in `DEPLOY_NOTES.md`).
  From it: **choking is 5 back blows, then 5 abdominal thrusts** in every part (the AHA's 2025 Adult BLS guideline; the
  lecture's "abdominal thrusts" alone is the older guidance, and the notes say so); the do-not-use list reads µg and
  q.o.d. (the notes had mcg and q.a.d.); the cystic risk for renal cell carcinoma is the acquired cystic disease of
  dialysis. What the read left as it is, for Sam: [the inbox](../tasks/inbox.md).

- **Where the hub follows a current guideline against a lecture, the explanation says both** (2026-11-30, #584, from the
  site evaluation: faculty write the mocks): the wait after an MI (`em-prevent-01`, `cr-bp-11`: about 6 weeks, about 6 months
  after a drug-eluting stent; Medical Emergencies' 3 to 6 months and some slides' flat 6), the INR limit (`em-cardiac-17`,
  `cr-blood-01`: 3.5; Medical Emergencies' under 2.5, up to 3) and choking (`em-airway-01`, `-02`: back blows and thrusts;
  the lecture's thrusts alone). The key keeps the current fact; the lecture's version is named, never as a prediction of the
  mock. Do the same for any such fact you edit. The notes keep one fact (the 11-23 call). The same PR rewrote the
  evaluation's weak items (trivia, throwaway true/false, easy distractors, two near-duplicates): `hn-skull-09` is now the
  accessory nerve and `da-tmj-16` a toothbrush-abrasion case, so the uvula is `ns-anat-13`'s and bulimia erosion
  `da-anomalies-11`'s.
- **Oral Micro and Radiology deepened on 2026-11-30** (#592, the site evaluation's "Depth follows what sources there
  were"): 40 → 85 and 44 → 84 questions, about 6 for each of their 14 mock slots (Fundamentals I has about 12, Ethics and
  Evidence-Based Dentistry 3.6, the thinnest now: [the inbox](../tasks/inbox.md)). The new items are patient boxes from
  the classmates' guides in the two course folders, checked against White & Pharoah, Iannucci & Howerton, Lamont and
  Sherris; build-a-hub's key read found no wrong key. **Two facts follow current guidance, not the guides:** thyroid
  collars and lead aprons are no longer advised routinely (the ADA, February 2024; the notes give the older teaching beside
  it, and no key depends on either), and fluoride does inhibit lactobacilli's enolase (they are only less sensitive than
  *S. mutans*). Ramsay Hunt is keyed as varicella-zoster (two guides list it under EBV), and EBV's link to childhood ALL
  came out of the notes. A drafted question can repeat an existing one in another part (an angled-anode item in Geometry
  repeated `rd-physics-19`): check each draft against the whole course, not only its own part.
- **Alternate review questions, since 2026-12-02** (Sam: the class's mock board practice session's questions "are not
  graded content and are okay to use. Use them to create new questions and create a filter in the question bank for
  them", then "Name the filter \"Alternate review questions\""): **731 questions**, each written new from one item of the
  ten practice sets in Sam's Drive folder "hubs ros quizlet" (similar, never the same; the sets themselves are never
  committed). They carry `pq: true` and `src: "practice"`; the bank's toggle is `SH_HUB.bank.only` in `index.html`
  (`[["pq", "Alternate review questions"]]`), and `core.json`'s `srcLabel` names the source in More filters. Ids are 71 and
  up in each part (131 and up where a second writer took the same part). By course: Fundamentals II 189, Cardio &
  Respiratory 131, Fundamentals I 97, Dental Anatomy 67, Head & Neck 52, MSK & GI 41, Heme & Endo 39, Oral Micro 31,
  Evidence-Based Dentistry 30, Neuroscience 23, Radiology 18, Renal 7, Emergencies 6, Ethics 0 (the sets had none). They
  aren't High likelihood (no topic lists them) and the mock draws them like any other question. **Only the hub's 14
  courses** (Sam: "do not include the topics that were not in the original list ... so oral surgery and operative and pedo
  and such"; then "tooth development is okay to include": nine questions, `da-numbering-91` to `-99`, and eight notes lines in "Numbering, Eruption and the Primary Dentition"): about 240 practice items on mature oral histology, operative dentistry and dental materials,
  prosthodontics, endodontics and trauma, clinical periodontics, pediatric dentistry, oral surgery, oral pathology and
  infection control got no question (the list is in the PR, [#608](https://github.com/smcmurry6-source/study-hubs/pull/608)).
  **Where a practice key was wrong or dated, the new question keys the right fact** (about 35 items: the AV node is
  slowest, cross-allergy is 1-2%, HSV-1 sleeps in the trigeminal ganglion, Turcot is mostly dominant...; the PR lists them).
  Two test points a course said not to learn, kept at Sam's word ("Keep them": the practice session asks them):
  `rd-physics-73` (contrast and grayscale) and `cr-cardiac-92` (the U wave). The facts the new questions test that the
  notes didn't teach are 319 lines under **"From the alternate review questions"** at the end of 58 parts' As taught notes
  (not Plain English). Every batch had build-a-hub's key read by a second agent: no wrong key; about 25 explanations and
  stems fixed. **Size:** the bank went from 1,488 to 2,219 questions and the page's first visit from about 1.7 to 1.9 MB
  (its budget in `tools/release/budgets.json` raised to 2,000 KB in the same PR); Ask Timmy's biggest course prompt is
  about 93,000 tokens, close to `tools/timmy/test.mjs`'s 95,000 limit, so a course that grows again needs that looked at.

- **The exam-eve boss** (2026-11-22, idea board #4, migration_v97: [game-server](../reference/game-server.md)): the Midnight
  Plaque comes up 3 pm to midnight on Wed Dec 2 and Wed Dec 9, the eves of the two mocks, at 3,000 HP each (Sam can set
  either with `eveBoss` on its exam in `hubs.js`), on Home, in the band and, on a wide screen, under Today in the Question Bank. Read how the first went the morning after (inbox).

## Pending

Open items for this hub are lines in [the inbox](../tasks/inbox.md) tagged Review of Systems, and
`vault/tasks/` notes with `hub: review-of-systems`.

## History

Grep the change log (`DEPLOY_NOTES*.md`, its monthly archives included) for `review-of-systems`. Built:
[the task](../tasks/done/2026-11-19-review-of-systems-hub.md). Retrospective: `LESSONS.md`, "Hub retrospectives" (2026-12-10).

Related: [home](../home.md) · [build-a-hub](../how-to/build-a-hub.md) · [heme-endo-exam3](heme-endo-exam3.md)
