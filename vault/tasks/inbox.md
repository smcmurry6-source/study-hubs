---
type: inbox
tags: [tasks]
---

# Inbox

Quick ideas and requests, one line each. An agent asked to go through the inbox turns each line into a task note in
this folder (deleting the line: the note carries it) or just does it, if it's small and clear, and ticks it with its PR
(`- [x] ... (#123)`); ticked lines are cleared the next time someone goes through the inbox. Anything left to do from a chat
lands here or in a task note ([to-dos-go-in-the-vault](../rules/to-dos-go-in-the-vault.md)). See [README](README.md).

- [x] **Mark idea board #12 Shipped once the shorter mocks merge** (#636: Sam, "Merge when ready and mark the idea shipped on the idea board"; set Shipped through `admin_set_idea` right after the merge) (2026-12-09, Sam's call, the idea's PR): the admin page,
  Idea board, #12 "Could we get practice tests with fewer questions", status Shipped with a line such as "The mock can be any
  length now, or made from your filters: Test me on these in the Question Bank". That pays its author 500 XP and tells its
  up-voters (`admin_set_idea`). This session's database connector was refused, so nothing was set.
- [ ] **Perfect Mock on a 20-question mock: Sam's call** (2026-12-09, the shorter mocks): Perfect Mock (750 XP, once a hub)
  pays for 20+ questions all right with none left out (`sh_session_finish`), so a 20-question mock can win it now, where Review
  of Systems' only mock was 200. Keep it (the trophy says "20+" too), or ask for 50+: one number in `sh_session_finish` and
  the trophies' words in `widget/ranks.js` and the About page, in a migration of its own.
- [x] **Take Ask Timmy's mock jobs off after Mock 2** (done 2026-12-10 at about 4:40 pm Central, the lessons audit: both unscheduled through the connector, `timmy_config.enabled` true; the hub's `SH_HUB.closed` rows stay, past and harmless) (any day from Fri Dec 11; 2026-12-03, `migration_v109.sql`): `select cron.unschedule('sh-timmy-mock-off'); select cron.unschedule('sh-timmy-mock-on');` through the connector, then check `select enabled from timmy_config` is true. Both do nothing after Dec 10 anyway (each checks the date), so this is tidying. The hub's `SH_HUB.closed` rows can stay or go with it ([hub note](../hubs/review-of-systems.md)).
- [x] ~~**The Cram Session video's diagram slides name only the letters Timmy talks through**~~ (dropped 2026-12-10, the lessons audit: the video came off with the archiving; Review of Systems archived after Mock 2, and Sam, 2026-12-10: "no need to fix anything in review of systems") (2026-12-03, Sam's call): the Study guide lists every letter since 2026-12-03 (`fullKey()` in `tools/cram-video/sheet.mjs`), but the video's slides for nine of the hub's figures (Head & Neck's four, tooth numbering, Radiology's four) still leave some letters unexplained. If Sam wants the video to match, the slide could show the rest of the key dimmed while Timmy names his, and the hn, da and rd chapters be rendered and published again (`tools/cram-video/README.md`).
- [x] **The Inbox's hub names are out of date** (#801) (2026-12-01, found building the new-idea notice): `HUB_NAME` in
  `widget/replies.js` still lists the hubs of September (MSK Exam 3, Perio, GI...), so a reply to a report, a notice for a
  hub or an idea's status note from Review of Systems is labeled `review-of-systems`. Use the page's own names instead (on
  a hub `SH_HUB.name`, on the dashboard `SH_DASH_ART`'s, as `hubLabel()` in `widget/ideas.js` does) and drop the list.
- [ ] **Read how the first 200-question mocks arrived** (2026-12-01, BUG-207's retest; any day from Wed Dec 2, once a few
  people have handed in Review of Systems' mock): a session's answers now go six at a time (`sessionPump` in
  `widget/v3.js`), so a mock of 200 should take about 7 s to arrive and none should time out. One query, alone, under
  `set local statement_timeout = '5s'` (totals only):
  `select count(*) mocks, round(avg(n)) answers, percentile_cont(0.5) within group (order by spread) median_s, max(spread) max_s from (select x.session_id, count(*) n, extract(epoch from max(a.answered_at) - min(a.answered_at)) spread from answer_xp x join personal_answers a on a.id = x.answer_id where x.ctx = 'mock' and x.session_id is not null and a.answered_at > '2026-12-01' group by 1 having count(*) >= 100) s`.
  Before the fix the 31 mocks of 40 to 89 answers took a median of 1.2 to 2.1 s (3 s at most). A spread of minutes means
  retries: look for `record_answer_v2` statement timeouts in the Postgres logs that evening, and say so in the bug log's row.
  **Still none on 12-04** (the lessons audit): the two mocks started on Mock 1's eve were never handed in and sent no answers, and
  nobody has handed one in since 11-20; read it after Mock 2's week, or on the next hub with a mock.
  **Still no 200-question mock by the archiving** (2026-12-10, the lessons audit): one mock was handed in, a 20-question one on
  Mock 2's eve (the any-length option of 12-09), its 20 answers saved within about 1.3 s; the full mock was opened by a few people
  and never finished. So the retest waits for **the next hub with a long mock** (the boards hub's), with the same query.
- [ ] **Timmy's place, after the quicker Customize** (2026-11-25): the design system page's customizer mock
  (`tools/preview/design/design.js`) still shows the old dock and drawer; a home, scene or yard pick still draws the whole
  stage once after the tap's frame (the kit could swap the one piece, as an outfit swaps only Timmy:
  [motion-cost](../reference/motion-cost.md)); the launch trailer's place shot (`tools/trailer/shots.mjs`) taps the new tabs
  but hasn't been recorded again to check it.
- [x] ~~**Review of Systems' narration, when Sam asks**~~ (dropped 2026-12-10, the lessons audit: Review of Systems archived 2026-12-10, and an archived hub's audio comes off the site ([archived-hubs-drop-their-audio](../rules/archived-hubs-drop-their-audio.md))) (2026-11-26, Sam: "we can handle the review of systems recordings later"):
  the hub has no recordings (`"audio": "off"`), and none can go in this repo ([no-narration-in-the-repo](../rules/no-narration-in-the-repo.md)).
  **The audio site is built** (2026-12-01: `smcmurry6-source/study-hubs-audio`, [publish-recordings](../how-to/publish-recordings.md)),
  so when Sam asks it is only the recording: take `"audio": "off"` out, record the levels Sam picks (the recommendation:
  Plain English and High yield, which High yield's build keeps in step with the notes) and publish them with
  `node tools/audio/push.mjs review-of-systems --wait`. Not before Sam says so ([decisions](../decisions.md)).
- [x] ~~**Review of Systems: Sam's calls from the full read of the bank**~~ (dropped 2026-12-10, the lessons audit: Review of Systems archived after Mock 2, and Sam, 2026-12-10: "no need to fix anything in review of systems") (2026-11-24, every question vetted). **Changed from
  current references, say if the course's own wording should come back:** choking is back blows and abdominal thrusts (AHA
  2025; the lecture: abdominal thrusts); the do-not-use list is µg and q.o.d. (the notes had mcg and q.a.d.); `om-caries-15`
  now tests that the caries and periodontal floras antagonize each other (it taught that the two diseases are inversely
  related, which current reviews don't find); renal cell carcinoma's cystic risk is the acquired cystic disease of dialysis
  (the notes had adult polycystic disease); the antibiotics the notes gave for acute bronchitis are for a bacterial flare of
  chronic bronchitis. **Left as taught, right enough to stand:** teriparatide's 2-year limit (`mg-bone-03`; off the FDA label
  since 2020); an umbilical polyp as a urachal remnant (`mg-gianat-30`; texts say urachal sinus); the alanine cycle's 6-8 ATP
  (`f1-carbmet-22`; 5-7 by the 2.5/1.5 count the hub uses elsewhere); H2-blocker tolerance in 2-6 weeks (`mg-gipath-04`;
  references say days); HPV in "more than 30%" of oropharyngeal cancers (`f2-virology-14`; about 70% in the United States);
  "partial agonists" for butorphanol, nalbuphine and pentazocine (`f2-painrx-19`; boards say mixed agonist-antagonists);
  HbA1c control on two scales (Heme & Endo: above 7% poor; Emergencies' lecture: 7 good, 8.5-10 fair, over 10 poor).
  **A middle way for any of the changed ones** (2026-11-30, #584): keep the current fact and name the course's version in
  the explanation, as #584 did for the wait after an MI, the INR limit and choking (`em-airway-01`, `-02`) and for HbA1c's
  two scales (`em-loc-05`). The "could be better, not wrong" part of this line was done in #584 (the line below).
- [x] **Review of Systems: the full read's "could be better, not wrong"** (#584): `em-cardiac-17` now asks for the highest
  INR by current guidance over 2.5, 3.0, 3.5 and 4.5, the lecture's 2.5 and 3 among them; `ns-sens-14`'s distractors are the
  pain pathway's own stops (VPL, the postcentral gyrus) and the dorsal column nuclei; `da-tmj-16` is a toothbrush-abrasion
  case, no longer a second bulimia erosion case; `da-numbering-08`, `-15` and `da-anomalies-12` teach the fact without the
  class guide.
- [x] **The site evaluation's two Review of Systems boxes, once #578 is on `main`** (2026-11-30, #584): #578 merged
  first, so #584 ticked its part in the note (`2026-11-27-site-evaluation.md`, section 2) itself. Still open there, as
  boxes of that note: `rd-geometry-02` and `rd-anatomy-08` (Radiology), `rd-biosafety-08` and `om-caries-08` against
  current guidance (those four done in #592), and one human spot-check per guide-sourced course.
- [x] ~~**Review of Systems: Ethics and Evidence-Based Dentistry are the thinnest courses for their mock weight now**~~ (dropped 2026-12-10, the lessons audit: Review of Systems archived after Mock 2, and Sam, 2026-12-10: "no need to fix anything in review of systems")
  (2026-11-30, #592): 36 questions each for 10 mock slots (3.6 a slot), against about 5 to 13 for the other courses since
  Oral Micro and Radiology went to 85 and 84 (about 6). Bring each to about 60, as the site evaluation's "Depth follows
  what sources there were" box asked for Oral Micro and Radiology ([the note](2026-11-27-site-evaluation.md)), with
  build-a-hub's key read before it ships. **Evidence-Based Dentistry is at 66 since 2026-12-02** (30 Alternate review
  questions, [#608](https://github.com/smcmurry6-source/study-hubs/pull/608)), so only Ethics (36) is left: the practice session's sets had no ethics items.
- [x] ~~**Review of Systems: Ask Timmy's course prompt is near its limit**~~ (dropped 2026-12-10, the lessons audit: Review of Systems archived 2026-12-10, so Timmy no longer reads it; the boards hub gets its own check) (2026-12-02, the Alternate review questions,
  [#608](https://github.com/smcmurry6-source/study-hubs/pull/608)): the biggest course's prompt is about 93,000 tokens, against the 95,000 `tools/timmy/test.mjs` allows
  ([ask-timmy](../reference/ask-timmy.md)). Before adding more to a big course (Fundamentals II, Cardio & Respiratory),
  look at what the course prompt carries (the 311 "From the alternate review questions" notes lines are in it) or how
  it is cut.
- [x] ~~**Review of Systems: five Radiology items follow a classmate's practice test closely. Sam's call**~~ (dropped 2026-12-10, the lessons audit: Review of Systems archived after Mock 2, and Sam, 2026-12-10: "no need to fix anything in review of systems" (no rule was broken: a classmate's study material, not a graded quiz)) (2026-11-30, found
  drafting #592): `rd-physics-05`, `-06`, `-07`, `-12` and `rd-biosafety-07`, written when the hub was built, are close to
  items in a classmate's practice test in Sam's Drive. It is a classmate's study material, not a graded quiz, so no rule is
  broken, but the hub's sources are meant to give topics, not items. Reword them in new wording (ids and keys kept), or
  leave them?
- [x] **Check hubs could fail a change log line over 400 characters** (#801) (2026-12-01): After merge skips such a line with only a
  warning (`tools/after-merge/run.js`), so #594's Review of Systems line was never logged and the hub's "Updated" label
  didn't move until a follow-up shortened it. A check in "Check hubs" (next to `tools/after-merge/test.js`) would catch it before the merge.
- [x] **Review of Systems: the panoramic condyle signs, Sam's call** (done 2026-12-02, Sam: "The sources are right on the condyle signs, fix them": the notes' table, rd-anatomy-57/-58 and `rdPano` now have chin down's condyles high or off the top and chin up's off the sides; the ros-condyle-signs PR) (2026-12-01, found refining the figures against outside
  sources, #601): the notes say chin up makes the condyles ride high or off the film and chin down crowds them toward the edges;
  dentalcare's panoramic course (CE589) and Peretz 2012 (PMC3296161) say the reverse (chin down: the condyles high or off the
  top; chin up: off the sides). `rdPano` and `rd-anatomy-57`/`-58` follow the notes, by the rule. If Sam says the sources are
  right: the notes' table rows, the two questions' explanations and why-lines, `rdPano`'s condyles and its key, in one PR.
- [x] ~~**Review of Systems: where a source differs from the notes, Sam's call**~~ (dropped 2026-12-10, the lessons audit: Review of Systems archived after Mock 2, and Sam, 2026-12-10: "no need to fix anything in review of systems") (2026-12-01, moved here from the condyle
  signs' line when that was done, 2026-12-02): left as the notes have them unless Sam says otherwise: dilaceration as
  "about 90° or more" (sources: any sharp bend, often 20° or more); the nerve to the mylohyoid "just before" the foramen (a
  review: 13-15 mm above it); the mental foramen "below the second premolar" in the face key (Gray's: between the premolars,
  which the radiology notes also say); the auriculotemporal's territory.
- [x] ~~**Review of Systems' figures, after the first set**~~ (dropped 2026-12-10, the lessons audit: Review of Systems archived after Mock 2, and Sam, 2026-12-10: "no need to fix anything in review of systems") (2026-12-01, the figures PR): the figures show only under a lecture's
  notes (`figByLec`); none sits inline next to its paragraph yet (`FIG_PLACE`, `PLACE` in
  `tools/figures/review-of-systems/index.mjs`). Each figure has about two picture questions; more could use the same
  drawings (each has three to eight lettered parts). ~~The anomalies figure's molar pulps are thin.~~ (widened with the
  refinement, #601) The Y line of Ennis and
  paralleling against bisecting aren't drawn. The figures aren't anima figures, so the engine's Zoom button doesn't
  reach them: the three molar relationships are small at 390 px.
- [x] ~~**Review of Systems' figures: two calls for Sam after the redraw**~~ (dropped 2026-12-10, the lessons audit: Review of Systems archived after Mock 2, and Sam, 2026-12-10: "no need to fix anything in review of systems") (2026-12-01, #601; Sam on the redrawn neck: "Looks
  better"). ~~(1) The same redraw for looks for the rest (the tongue, the face's nerve map, V3, the films and the teeth).~~
  (done 2026-12-02, Sam: "Give the other figures the same treatment"; #606) (2) Whether the cranial base shows its nerves above a question's stem too: today `rsf-contents` hides
  them there, because counting nerves at G and H answers hn-skull-52 and -53, so showing them means rewriting those two.
- [x] **The dashboard's progress ring reads only this device's copy of the hub** (2026-11-24, found fixing BUG-107; done
  in #564: the bootstrap brought no answers to the dashboard, which asked for no hub, so it now asks for the open tab's hub
  when this device has none of it, and draws the ring from those answers):
  `readProgress()` in `widget/dash.js` reads the hub's saved state on the device, so on a new or linked device (and in the
  preview before a hub is opened) the open hub's card says "Your progress in this hub shows here" and 0 tried, though the
  bootstrap already brings the account's answers. Draw the ring from those answers when the device has none? Live, minor.
- [ ] **Scroll the dashboard and the shop on a real phone** (2026-11-22, the no-pausing change): an iPhone in Safari and an
  Android phone in Chrome, a long scroll of the dashboard top to bottom and of the shop's shelves, then Timmy's place at
  night. The cloud browser draws without a graphics card, so the compositor's part (the stage's sparkles and confetti, the
  place card's layer) couldn't be measured there ([motion-cost](../reference/motion-cost.md)), and a Diamond or Dark Matter
  medal moving in the place's panel (its sparkles, stars and glow are CSS inside the drawing since 2026-11-25, which WebKit
  may still draw on its main thread). Jitter that is left goes in
  the bug log with what was on screen. At night, look at the place's stars on the iPhone too: they still twinkle one by
  one (2026-11-24: in Chromium they cost 2-3% of a slowed phone, and twinkling them in three groups cost more, but WebKit
  draws every shape that moves inside a drawing on its main thread, so an iPhone may differ).
- [x] **Timmy's place at night: about 60 stars twinkle one by one inside the stage's drawing** (2026-11-22): the open
  place view keeps a slowed phone's main thread about half busy (`main` about nine-tenths, so not new). Draw the night sky's
  stars as a layer over the scene, the way the leaderboard's stage does its sparkles (`tools/figures/site/place.mjs`,
  `widget/place.js`), or twinkle them in a few groups, and measure again ([motion-cost](../reference/motion-cost.md)).
  Done 2026-11-24 (#550): measured, the stars were 2-3% of it (three groups cost more); the rest was the rank medal's shine
  in the place's panel, SMIL that drew the page every frame. Now a CSS transform, same look: 95-97% busy → 11% (phone size,
  4x), 87-90% → 33-38% (laptop size). The stars stay as they were.
- [ ] **What else moves inside a dashboard drawing** (2026-11-22): the classroom's Timmys bob (`rm-bob`, up to 10), the
  hub card's megaphone waves (`dx-wn-wave`, `dx-wn-spark`), the idea board's and the recap's Timmys blink. Each is small;
  lift one out of its drawing like the stage if a real phone shows it.
- [x] **The shop takes about 4 s to open on a slowed phone** (2026-11-22, measured at 4x): the dashboard draws itself again
  on `sh:shop`, a set's art file loads, and the room's size is worked out again. Find which of the three is most of it.
  Done 2026-11-24 (#550): most of it was none of the three: the shop drew every shelf twice on each first open (about
  600 ms); then the dashboard's `focus()` behind the shop on `sh:shop` (about 200 ms), the page's width changing when its
  scrollbar went (about 250 ms, desktops with classic scrollbars), and the set's file fetched after the shop's art (one
  round trip). All four cut: long tasks 1.4 s → 0.9 s (phone size, 4x), settled 1.85 s → 1.45 s.
- [x] **Timmy's place and Focus mode hide the page's scrollbar the way the shop did** (2026-11-24, the shop's opening; done
  in #564, the other way round: measured, keeping the room restyles the whole page and costs more than the new width, so
  the place and the figure zoom, `hx-fz-open`, stay as they were and the shop's `tsh-gut` came out; [motion-cost](../reference/motion-cost.md)):
  `html.tpv-open` (`widget/place.css`) and `html.hx-fz-open` (`widget/hub.css`) set `overflow: hidden`, so on a desktop
  with classic scrollbars the page behind is laid out again at a new width. Do as the shop now does (`tsh-gut` in
  `widget/shop.js` and `widget/shop.css`: `scrollbar-gutter: stable` when the page had a scrollbar) and measure.
- [x] **The Diamond and Dark Matter medals still move with SMIL** (2026-11-24, the place at night; done in #564: CSS, the
  nebula still, a hub's Stats 94-95% → 5-13% busy): `widget/ranks.js`
  `art()` with `animate` gives them SMIL sparkles, stars, a glow and (Dark Matter) a moving texture filter, which no
  stylesheet stops and which draw the page on every frame wherever an animated medal is (the place's panel, a hub's Stats,
  the trophy case, the cards). Make the sparkles, stars and glow CSS like the shine (`sh-rank-gl…`), hold the texture still,
  and measure with a Diamond and a Dark Matter test account ([motion-cost](../reference/motion-cost.md)).
- [ ] **What is left of the shop's opening** (2026-11-24, a lead): on a slowed phone the dialog's opening restyles the page
  behind (about 160 ms, the modal makes it inert) and the first draw of about 25 pieces takes about 770 ms, then its paint
  about 300 ms. If a real phone still feels slow, draw the shelves below the first screen as they come near it.
- [x] **Read how the first Midnight Plaque went, the morning of Dec 3** (read 2026-12-04, the lessons audit: it stood at midnight with 785 of its 3,000 HP down, 26%, from 17 people, and paid nothing; `sh-eve-boss` ran 66 times that night, none failed, the longest 0.07 s; Sam had already kept 3,000 for Dec 9, 12-03, so nothing to change) (2026-11-22, idea board #4): `select * from
  eve_bosses where day = '2026-12-02'` (fell or not, when, how many people, what it paid), and the pg_cron runs of
  `sh-eve-boss` that night (any over a second, any failed). If it fell before 6 pm (from 3 pm, the past eves' middle one would have fallen about 8 pm) or got away with over a quarter left,
  tell Sam and suggest a new HP for Dec 9 (`eveBoss: <hp>` on mock2 in `hubs.js`, which the After merge step writes before
  the eve). Totals only, over 5 or more people ([learner-data-privacy](../rules/learner-data-privacy.md)).
- [x] **Review of Systems: the first Midnight Plaque's HP? Sam's call, before 3 pm on Wed Dec 2** (2026-11-29, the lessons audit; **decided 2026-11-29, Sam: "keep plaque hp"**: it stays at 3,000, no `eveBoss` on `mock1`, [decisions](../decisions.md), #588):
  Mock 1's eve boss is seeded at 3,000 HP (every right answer in the hub from 3 pm to midnight is a hit; it pays only if it falls).
  The hub's best 3 pm-to-midnight so far was 423 right answers (11-28, 14 people), so 3,000 needs about seven times that. Earlier
  eves brought many times their week's crowd (Heme & Endo Exam 3: 76 people and 8,623 answers on its eve), but this is a pass/fail
  mock with 45 people so far. Keep 3,000 (the line above reads how it went for Dec 9), or set `"eveBoss": <hp>` on `mock1` in
  `hubs.js` (for example 1,500) in a PR merged before 3 pm Dec 2: the After merge workflow writes it, and a boss that has started
  never changes ([game-server](../reference/game-server.md)).
- [ ] **The weekly pennant's first week, read after a Monday sweep** (2026-11-22): once `migration_v98` has run a week, how
  many pennants were made and how many by the sweep (`select how, count(*) from week_pennants group by 1`, totals only): a
  large sweep share means the page's claim is missing them (`widget/pet.js` `weekClaim`).
- [x] **The boards order people tied on a place by chance** (done in #563, `migration_v103`, applied after the merge: a tie
  by the name shown, case aside, then the id, on the Ranks, streaks, right-in-a-row, arcade and fairy boards, at a board's
  limit too; the Crowns board had it already; `tools/release/xp.js` section 21, and section 16 compares the boards as they
  come back) (2026-11-22, #533's CI): `get_rank_board_v2`,
  `get_leaderboard_v2` and the others end `order by rnk` alone, so tied people can trade places between loads (and at a
  board's limit, who shows can change). Cosmetic and older than v96: add a stable second key (the name, then the id) when
  someone next changes a board function.
- [x] **Does Link my devices time out for someone with thousands of answers?** (yes: done in #563, `migration_v103`,
  applied after the merge. The Postgres logs held 24 links that ran out of the 3 s from 2026-11-18, 19 of them that
  overloaded day, 4 on the 19th and 1 on the 23rd, and the 7 that finished took 2.0 s on average, up to 2.7 s. A link rebuilt
  XP twice (the answers' update trigger, then its own rebuild); now once, and the replay looks a boost up inline: 770 → 350
  ms on a throwaway copy with a 10,000-answer visitor, the same results row for row
  ([game-server](../reference/game-server.md)). The rebuild timed on the live database at 1-5 am Central, rolled back:
  #563's Release section) (2026-11-22, applying `migration_v96`): on
  the live database `sh_xp_rebuild` took 25 s for 10 people the first time (cold cache), then about 1 s for 4 others.
  `redeem_link_code` runs a rebuild under anon's 3 s `statement_timeout`, so time one rebuild of a heavy visitor (read-only:
  inside a transaction that rolls back, under `set local statement_timeout`, while the class is quiet) or look for
  `redeem_link_code` timeouts in the Postgres logs. A lead, not a confirmed bug.
- [x] **Link my devices says "That code didn't work" when the server ran out of time** (2026-11-25, found in #563; done in #589: a failed call says "The server was slow just now, so nothing changed. Try the same code again in a minute." and counts as `busy`): both
  callers (`widget/ranks-hub.js`'s Link my devices and `widget/linkask.js`'s "Is this your other device?") turn a failed
  call into null, so a call the database stopped (anon's 3 s, a busy spell) reads as a wrong code and the person makes a
  fresh one. After a timeout the code still works (the whole call rolls back, the code's delete with it). Tell the two
  apart: on an error, something like "The server was slow just now. Try the same code again in a minute.", and a
  `link:busy` / `link-ask:busy` event instead of `fail` ([event-taxonomy](../reference/event-taxonomy.md)'s `link` row too).
- [x] **Two more dialogs say `aria-modal` without holding focus** (#801) (2026-11-30, found in #589, which fixed the five the evaluation
  named): the dashboard's name window and Settings (`dialog()` in `widget/dash.js`: focus goes in and comes back, but Tab
  walks out to the page) and Ask Timmy on a phone (`widget/ask.js` sets `aria-modal` true under 640 px, and nothing keeps
  Tab in the panel). The same few lines as #589's (Tab and Shift+Tab go round the dialog's own controls).
- [x] **After a tour, focus lands on the page, not on "Take the tour"** (#801) (2026-11-30, seen in #589, the same on `main`): a hub's
  tour gives focus back to More's "Take the tour", which is gone by then (putting the hub back on More draws the page
  again), and the dashboard's tour to `#tourBtn`, hidden in the closed menu. A keyboard user starts again from the top.
  Focus the redrawn button (`[data-tour]`) or the menu button (`#menuBtn`).
- [x] **`#more/arcade` on a hub without an arcade says "Couldn't load the arcade. Check your connection."** (#801) (2026-11-30, seen in
  #589): Review of Systems has no `content/arcade.js`, so a typed or old link to its arcade blames the connection. Send it
  to More, as an unknown `#more/<page>` does.
- [ ] **Read Link my devices' times a week after `migration_v103` is applied** (2026-11-25, #563): before it, the 7 links
  that finished from 2026-11-18 took 2.0 s on average (2.7 s at most) and the logs held 24 timeouts. A week after: the
  week's calls and mean time (`select calls, total_exec_time, max_exec_time from extensions.pg_stat_statements where
  toplevel and query ilike '%redeem_link_code%'`, less what it read at the apply: 7 calls, 14,274 ms in all, 2,686 ms at
  most, counted since the 2026-11-18 20:57 UTC stats reset; v103 went in on 2026-11-25 at 08:13 UTC, so read it from
  2026-12-02), and the Postgres logs for `canceling statement due to statement timeout` with `redeem_link_code` in
  `parsed.context` (one 24-hour slice a call). Totals only. If a link still runs out of time, the next cut is the line
  below.
- [ ] **Link my devices can still run out of time on a heavy visitor's first, cold link after `migration_v103`** (2026-11-25): one
  `sh_xp_rebuild` of the visitor with the most answers took over 5 s on the live database at 1:36 am Central (rolled back,
  nothing else running), against anon's 3 s and 324 ms on a throwaway copy, and after v103 (08:14 UTC) it still did. The
  rebuild timed statement by statement right after took 1.2 s warm (the replay's insert into `xp_awards` 0.61 s, the
  `xp_days` insert 0.32 s, the `xp_seen` insert 0.19 s: [game-server](../reference/game-server.md)), and one full warm call
  0.80 s, so a warm link fits and a first, cold one for a heavy visitor may not. First tell cold pages from the shared CPU: at a quiet hour, one full
  `sh_xp_rebuild` twice in a row in one rolled-back call, with `explain (analyze, buffers)` on the replay's insert for its
  shared reads. Then the cut: answer the link at once and rebuild in a pg_cron job a minute later, or move the second
  device's awards instead of rebuilding when their days don't overlap, or rebuild only the rows that change. The
  week-after read of the link times (the line above) says how many people this hits.
- [ ] **The mastery read is slower a call than before the optimization pass** (2026-11-20, its readout): `get_hub_mastery`
  236 → 349 ms on the server on average (673 calls since phase 1), the evening's median 242 → 709 ms on 77 calls, 11% of the
  database's time. Since #459 the page works out the rank between answers, so the reads left are the ones when a hub's page
  opens (`loadOwn()` in `widget/ranks-hub.js`), beside the bootstrap: likely the cold ones, not a slower body, but not checked.
  Read it again a busy evening after `migration_v84.sql` (live 2026-11-20) with the bootstrap; if it's still slow, time it on
  a throwaway copy first-of-page against warmed, and against the body before `migration_v76.sql`, before changing anything
  ([the pass](done/2026-11-18-database-optimization-pass.md), its Log).
  **Read 2026-11-21 (Claude Code, read-only): no busy evening yet, so nothing changed.** Friday night (Nov 20, 6-10 pm Central,
  the edge logs) had 398 requests, 5 answer saves and **no** mastery reads: Heme & Endo Exam 3 was over that morning and
  Review of Systems is the only live hub, its Mock 1 on Thu Dec 3. Since v84 (Nov 20, 2:45 am to Nov 21, 2:45 am Central)
  all 33 mastery reads came on exam morning (3 am to 9 am Central), median 433 ms, 95th percentile 1.2 s at the edge, beside
  209 bootstraps (median 439 ms, 1.7 s). `pg_stat_statements` (still no reset since 2026-11-18 20:57 UTC): 2,240 calls,
  613 s, so 21 calls and about 13 s since the 2:30 am readout of Nov 20 (about 620 ms each, too few to read). A lead for the
  copy: about 5,600 buffer pages touched a call on average (12.6 million over 2,240, 44 MB read from memory each), where
  `get_rank_profile_v2` touches 73. **Read it next on Thu Dec 3, 1-5 am Central**, for Wed Dec 2's evening (the eve of Mock
  1): the edge logs for Dec 3 00:00-04:00 UTC, `pg_stat_statements` less the totals above; if a few people or more opened
  the hub and the median is still over about 250 ms, time it on the copy as above.
- [x] **A key read before any drafted bank ships: Sam's call** (done in #552: Sam, "adding the answer key step is good"; the step is in build-a-hub's Check) (2026-11-24, the lessons audit that found 52 shifted keys in Review of Systems): add a step to [build-a-hub](../how-to/build-a-hub.md) (and the drafting brief for a lecture added later): before the PR, one agent per course of about 200 questions reads every key against its explanation and why lines and lists the ones that disagree (2 to 4 minutes a course; the brief this audit used is in its PR). Proposed in the PR's "For Sam"; write it in once Sam says yes.
- [x] **Review of Systems: two facts to check against the slides** (fixed in #552 from standard references: Sam, "fix 5") (2026-11-24, the audit's key read; not changed, both may be how the course teaches it): Gold's agar is "MS + 15% sucrose + bacitracin" in `om-viral-01` and the Oral Microbiology notes, where Gold, Jordan and van Houte's recipe (MSB) has 20%; and `f1-innate-12` keys "B cells complete their development in the bone marrow" as true while `f1-hyper-10`'s explanation says naive B cells finish maturing in the spleen and lymph nodes. If a slide settles either, change the question, its why lines and the notes together.
- [x] **Review of Systems: a notice to the class about the 52 fixed keys? Sam's call** (2026-11-24, #552; sent 2026-11-24 at 20:13 UTC as notice #8, Sam: "You can send the notice"; #555). Draft in #552's description ("Head & Neck in the Review of Systems hub had 51 answer keys that were one choice off ..."); send with `insert into site_notices (hub, title, message)` or the admin page's Inbox → "Tell everyone" only on Sam's yes ([reply-to-reports](../how-to/reply-to-reports.md)).
- [x] ~~**Review of Systems: weigh the mock by what Mock 1 asked**~~ (dropped 2026-12-10, the lessons audit: Mock 2 is over; one of Mock 1's 12 check-ins asked for "more systems questions", in `LESSONS.md`'s retrospective for the next review hub) (2026-11-19, the hub's build): the hub's 200-question mock
  spreads its questions by the size of each course (`core.json` `mock.blueprint`), a guess: the course announced no counts.
  After Mock 1 (Thu Dec 3, noon), read its exam check-ins (which courses felt heavy, what surprised people) and, before Mock 2
  (Dec 10), move the blueprint toward that, and add High likelihood topics for what the check-ins say came up
  ([hub note](../hubs/review-of-systems.md)). **Read 12-04** (the lessons audit): Mock 1's first check-ins are too few (4, from 3 people)
  and name no course or topic (Sam left out a "which courses had more questions" step on 12-03), so there is nothing to move the
  blueprint toward. **Sam's call:** if Sam saw roughly how Mock 1's 200 questions split by course, say so and the blueprint moves before
  Dec 10; otherwise it stays the hub's guess.
- [x] **Review of Systems: report #87's reply, once `et-ada-16`'s fix is live** (sent 2026-11-29 at 00:34 UTC, after #579's After merge run passed, Sam: "Merge and send replies"; the follow-up PR) (2026-11-28, #579; Sam, 2026-11-24:
  replies go once the fix is on the site). Draft, Sam picks the wording: "Thanks for flagging this. It was an EXCEPT question, so the
  answer was the one ethical choice, and the wording made that easy to miss. It now says 'each of the following is unethical EXCEPT
  one. Which one is allowed?', and the right answer no longer spells out that the ads aren't misleading." Resolve with it
  ([reply-to-reports](../how-to/reply-to-reports.md)) after the merge's After merge run.
- [x] ~~**Review of Systems: a notice before Mock 1? Sam's call**~~ (dropped 2026-11-29, Sam: "Dont sent mock notice": the draft below is not sent, [decisions](../decisions.md), #588) (2026-11-28, #579): five days out, nobody had opened
  the hub's 200-question timed mock, and Cardio & Respiratory, Renal, Heme & Endo and MSK & GI had under 3% of the class's answers
  (58 of the mock's 200 by the hub's guessed blueprint). Draft, only on Sam's yes: title "Mock 1 is Thursday: try the timed mock",
  message "The Review of Systems hub has a 200-question, 200-minute mock over all 14 courses (Questions, Mock exam). The systems
  courses (Cardio & Respiratory, Renal, Heme & Endo, MSK & GI) have had the least practice so far: the course list's Only button
  opens one at a time." Send with `insert into site_notices (hub, title, message)` ([reply-to-reports](../how-to/reply-to-reports.md)).
  **Still true on 11-29** (the lessons audit, four days out): nobody has opened the mock, the four systems courses have 173 of 5,630
  answers (3%), and nobody has ever tapped Only on Cardio & Respiratory, Renal or Heme & Endo. With the title's day still right, the
  draft can go any time before Thursday.
- [ ] **The notes' own tables: search, "Open this in the notes" and Cover the answers. Sam's call** (2026-12-01, the lessons audit):
  the engine's search reads a lecture's paragraphs, lists and headings (`exportSections()` in `widget/hub.js`: `p, li, h3, h4`), not
  the tables written into the notes, so "isoelectric" (only in Cardiac physiology's ECG table) found nothing; Review of Systems'
  notes hold 1,486 table rows against 2,485 paragraphs and list items. "Open this in the notes" (`njBest()` in `widget/v3.js`)
  matches from the same list, and the jump (`g.k`, the same selector in `widget/hub.js`) counts the same elements, so both would
  change together. Cover the answers (`coverSection()`) is on the charts drawn under the notes (Review of Systems' 40), not on
  these tables; a late Perio final check-in asked for chart covering "back". Proposal: index each body row (`tbody tr`, its cells
  joined with " · ") as a Notes entry, with the jump's selector to match, and give the notes' tables the same Cover button.
  Shared code: check the slowed phone's blocking time (Review of Systems' search index is most of it) and that "Open this in the
  notes" still lands on the right passage.
- [x] ~~**Review of Systems: a plain question on the infratemporal crest, and one on the petrosal sinuses**~~ (dropped 2026-12-10, the lessons audit: Review of Systems archived after Mock 2, and Sam, 2026-12-10: "no need to fix anything in review of systems") (2026-12-01, the lessons audit; the sinuses added 2026-12-04): `hn-itf-15`, a true/false
  whose false word is "pterygopalatine" (the crest divides the temporal and infratemporal fossae), was 1 of 9 on first tries, the
  one-word-swap trap (`LESSONS.md`, "A false half that swaps one word"); the bank has no plain item on the crest beside it. Write
  one in `hn-itf` (a new id, the key read of [build-a-hub](../how-to/build-a-hub.md)), or leave it: the item is fair and taught.
  The same for `hn-skull-02` (12-04): a two-statement item whose false half sends the petrosal sinuses into the cavernous sinus, the
  direction swapped, 24% of 29 first tries with "Both statements are true" at 48% (its why lines say the direction plainly since 12-04);
  the bank has no plain question on which way they run (`hn-skull`). Sam's call: write the two, or leave them.
- [x] **The lessons audit after Review of Systems' Mock 1** (done 2026-12-04, the lessons audit: the prices read again, the next line; nobody handed in the hub's mock; too few first tries since on the fixed items, which move to `LESSONS.md`'s "Read next time") (2026-11-26, the lessons audit): read the shop's prices again (Sam,
  2026-11-24: "prices are good for now", to be read after Mock 1; Thanksgiving week's long days put the cheapest Epic at 2.8
  median study days on 11-26 and 2.4 on 11-28, under the yardstick's 3, at the same crowns an hour), the course spread (a week out,
  81% of the answers were in the first three of the 14 courses; 70% on 11-28, and the four systems courses under 3%), whether anyone
  took the hub's mock (nobody had by 11-28 or 11-29), `hn-neck-10`'s first tries since its notes were fixed (1 of 12 before, 0 of 2 by 11-28,
  1 of 4 by 11-29) and `et-ada-16`'s since its rewording (none by 11-29). On 11-29 the cheapest Epic was 2.5 median study days and the
  first three courses held 66% of the answers. On 12-01 (two days out): the cheapest Epic 2.8 median study days, the first three courses 67% of all answers and
  70% of those since 11-29 (19 new people), still no mock taken, `hn-neck-10` 3 of 11 first tries since its fix and `et-ada-16` one;
  also read `f2-virology-25`'s first tries (its stem reworded on 12-01, report #88). That afternoon: the cheapest Epic 2.6 median study days, the first three courses 46% of the answers since the morning (a few people reached Cardio & Respiratory and Oral Micro), still no mock, and `hn-itf-09`'s why line fixed (read its retries too). On the eve (12-02, 9:30 pm): the cheapest Epic 2.5 median study days, the biggest day for buying since 11-24 (23 purchases, the nine new collections' first buyers), the first three courses 44% of the answers since, the 731 Alternate review questions 59% on first tries from a few people, two mocks started and none handed in yet, the eve boss at 623 of 3,000 HP from 15 people at 9:22 pm, and `f2-autonomic-19`'s stem fixed (report #89: read its first tries). The numbers
  are in `LESSONS.md`'s Live signals; totals only ([learner-data-privacy](../rules/learner-data-privacy.md)).
- [ ] **The shop's prices after Mock 1. Sam's call** (2026-12-04, the lessons audit; Sam, 2026-11-24: "prices are good for now", to be
  read again after Mock 1): over 11-24 to 12-04 the median study day earned about 530 crowns, the cheapest Epic (1,500) is 2.8 median
  study days (the yardstick's floor for "too fast" is 3), and 38 of the 58 people studying could buy the priciest piece (8,000), the
  wallet test's "too fast" (as at the last six audits); 27% of what was earned has been spent, so not hoarding
  ([earn-rates-stay-enjoyable](../rules/earn-rates-stay-enjoyable.md), `LESSONS.md`'s Live signals). Numbers to pick from: (a) leave it
  (Review of Systems, the only live hub, archives on Dec 10, so the next hubs can start under whatever is picked); (b) the Epic floor from 1,500 to 2,000 crowns (moves 26 of the
  82 Epics; the cheapest at 3.8 days); (c) something for the wallets that can buy anything: a few pieces over 8,000 (10,000 is about 19
  median study days, inside the Legendary band's 10-20), which needs the Legendary band's check in the database moved (a migration).
  A rate is never lowered on crowns already earned. Once Sam picks: a migration or `admin_upsert_shop_item`, in its own PR.
  **Read again 2026-12-10** (the lessons audit, after Mock 2, the same window): the median study day 475 crowns (lighter days since
  Mock 1), so the cheapest Epic is 3.2 median days, just over the floor; 38 of 58 can still buy the priciest piece and the median
  wallet is 13,758 (the wallet test's "too fast", now at eight audits); 28% spent. No hub is live until the next one opens, so
  nothing is lost by deciding before that hub; (a) to (c) stand.
- [x] **When the boards hub reaches `main`: take Review of Systems' page down** (done on `claude/boards-hub` 2027-01-01, so it happens with the launch; `soon` is empty there too) (2026-12-10, Sam: "Archive now, page later", the
  lessons audit): Review of Systems archived on 2026-12-10 (`archiveOn` in `hubs.js`), but its page and content stay in
  `hubs/review-of-systems/` because it is the last hub on the engine on `main`, and the engine's page tests run on it
  (`tools/ci/smoke.js`'s engine checks, `tools/ci/quiet.js`, `tools/ci/card.js`, `tools/release/admin-ui.js`, `xp.js`'s page
  parts, the preview, Ask Timmy's tests). In the launch PR (or right after it): move each of those onto the boards hub, then
  delete `hubs/review-of-systems/` (git keeps it), drop its figure build from "Check hubs" (`tools/figures/review-of-systems/build.mjs
  --check`) and its a11y baselines and perf budget rows, as #503 did for Heme & Endo Exam 3. The After merge workflow records
  the day in `hubs_down` and deletes its "Good question?" thumbs by itself. **Also take `boards` out of `soon` in `hubs.js`**
  (the dashboard's "Coming soon" tab, 2026-12-10: it hides itself once a hub called `boards` is live, but the entry should go).
- [ ] **The Midnight Plaque's HP from the eve's expected crowd. Sam's call** (2026-12-10, the lessons audit): at 3,000 HP it stood
  both nights it ran, 785 down from 17 people on Mock 1's eve (26%) and 222 from 6 on Mock 2's (7%), so it never paid. A class's
  eve lands about 45 right answers a person who hits it (Mock 1's: 785 from 17); HP of about 40 a person expected (for 20 people,
  800; for 60, 2,400) would make it fall on a busy eve and stand on a quiet one. Set per exam with `eveBoss` in `hubs.js` (no
  migration), or a rule for the next hub. Leave it at 3,000, or pick a number per eve.
- [x] **The Midnight Plaque's HP for Mock 2's eve (Wed Dec 9). Sam's call** (#611: Sam, 2026-12-03, "keep boss hp": it stays 3,000, nothing to change; [decisions](../decisions.md)) (2026-12-02, the lessons audit): on Mock 1's eve it had 623 of its 3,000 HP from 15 people by 9:22 pm, about 100 right answers an hour from 3 pm, so it most likely stood at midnight (Sam kept 3,000 on 11-29, before any eve had run: [decisions](../decisions.md)). Read how it ended the morning after (`eve_bosses`, `settled_at`, `paid`). If Sam wants it to fall near midnight, the eve's pace says about 900 HP; 1,200 to 1,500 would need a busier eve than the first. It is `eveBoss` on `mock2` in `hubs.js` (the default stays 3,000). Leave it as it is unless Sam picks a number.
- [x] **Retest BUG-197 a day after #524 merges** (2026-11-21): count `select count(*) from question_events where qid like 'pq-%'` (read-only, under `statement_timeout = '5s'`); 0 means the guard proxy holds: set BUG-197 to retested. Any rows: add a data fix like `tools/data-fixes/2026-11-20-quiet-test-rows.sql` and look for the path the guard missed. Done 2026-11-24 (#544): 2 rows, both from 12 minutes before #524 merged, none since; BUG-197 retested, and `tools/data-fixes/2026-11-24-bug-197-last-rows.sql` takes the two after the merge.
- [ ] **The smoke test's game-layer wiring check runs again on the next hub with an arcade** (2026-11-20, Exam 3's page down):
  `tools/ci/smoke.js`'s `wiringCheck` (Million-Dollar Smile's sessions and answers, Timmy Time's minutes) needs a live engine hub
  with Smile in its `content/arcade.js`, and Review of Systems has no arcade, so it is skipped until one is built. When the next
  hub with an arcade ships, check its smoke run prints "the game layer's wiring" for it (nothing to change: it picks the hub itself).
- [x] **Learn: a typed answer** (2026-11-13, idea from making Learn "more like quizlet"): Quizlet's Learn ends on written
  questions. Ours ends on recall before the choices show (Sam's call 5, 2026-11-06), because a typed answer can't be
  graded against a bank question's choice. Only if Sam asks for it. (#549, Sam: "Do typed answers in learn and undo in
  flashcards too": a short answer's second, mastering step is typed; a forgiving match marks a clear one right, otherwise
  the student says; a match pays as an answer, a self-mark like a recall card, neither in the class's numbers;
  migration_v102, applied live.)
- [x] **Flashcards: undo the last rating** (2026-11-13, same): not built, because a rating is paid and sent to the server
  at once; it needs the rating held back a few seconds first. Only if Sam asks for it. (#549: a rating is held 5 seconds
  under the next card with an Undo, or U, or Ctrl+Z; saved at the next rating, Close, or when the page is hidden or
  closed, and one still queued is sent by the next page, paid once.)
- [ ] **Learn's typed answer: read how it goes after a week or two** (2026-11-24, from building it): how often a typed
  answer is matched by itself and how often the student has to say ("I had it" / "I missed it"): `answer_xp` rows with
  `ctx = 'typed'`, `kind` `one` (matched or a wrong choice typed) against `self` (marked by hand). If most are marked by
  hand, the match may need to forgive more (`SH_STUDY.match` in `widget/study-modes.js`, checked by `tools/ci/typed.js`),
  or the six-word limit on which answers are typed may need to move. Totals only ([learner-data-privacy](../rules/learner-data-privacy.md)).
  **First look, 11-29** (the lessons audit): no typed answers yet. Since #549 one Learn round was started, on any hub, with one
  answer, so nobody has reached the typed step; read it again once Learn has had some use (Review of Systems' Learn had 2 people
  ever, none since 11-24). **12-04:** 26 typed answers, from a couple of people (11-30 and 12-01), 21 matched by themselves and 5 marked by
  hand; too few to judge the match, so read it again on the next hub.
- [x] **Cut `widget/v3.css` to the rules a hub on the engine draws** (2026-11-21, left from #525's restyle fix): about 20 ms of putting the sheet in is still matching its 789 rules against the page, and much of it styled the old single-file pages. A static check finds almost nothing dead yet, because `widget/v3.js` still draws those old parts; once the game layer's last fallbacks are out of `widget/v3.js` (another session, 2026-11-21), find the rules nothing left can draw, drop them, and diff every element's computed style before and after as #525 did. Small gain: do it with the next v3.js cleanup, not on its own. Done (#548): cut to the rules for something a hub on the engine draws: the old pages' launcher, menu, phone bar and More sheet, Settings panel, name badge, top bars, update banner, streak toast, Daily Drill dialog, inbox ribbon, countdown pill, accent swatches, docked boss, lecture pager, class picks and answer marks came out. 107 to 72 KB, 826 to 543 style rules (928 to 616 selectors), 46 to 31 `@keyframes` (every one left is used); nothing new on `:root`. Putting the sheet in on the slow phone (CPU 4x, median of 8): about 22 to about 15 ms. Computed styles of every element (and its `::before`, `::after`), 130 states (Home, Notes, Questions after an answer, More and its Settings and Stats, the class stats panel, the name editor, search, Suggest, Report, the inbox; laptop and phone; light, dark by the system and dark set on the page; 130 with a pair meant to add an accent metal, which turned out not to turn it on, because the stubbed data has no rank, so the stored tier fell to 0 and the metal was refused; the metal is gone since, the line after next), about 2.67 million compared: the only differences on anything drawn are what two copies of `main` also differ by (running animations), plus two races of the test itself (the notes' three random check questions, and a "+XP" flight its snapshot cancels), neither from CSS (the trimmed copy against itself: none). Everything else that changed is inside what the engine always hides (the Settings panel, the menu, the launcher row, the name badge and the old ribbon's Inbox and Tour buttons). Left: `widget/v3.js` still builds those parts (the next line), and Sam's call on the accent metal (the line after it).
- [x] **Take the old pages' parts out of `widget/v3.js`** (2026-11-24, left from the line above, #548): v3.js still builds parts that a hub on the engine hides for good or never opens, and since #548 they have no styles. They are the desktop launcher and its menu (`#shstat-menu`, `.shstat-launchrow`), the name badge (`#shname-badge`), the inbox ribbon and its tour button (`body > .sh-ribbon-inbox`), the old Settings panel (`#shstat-settingspanel`) and the Daily Drill dialog (`widget/drill.js`'s `.sh-drill`; `#drill` goes to `#questions/drill`). It also keeps paths for the old pages: the top-bar fitter for `header.hub-header`, the class picks' paint (`.sh-cp`), the lecture pager, `reserveTopClearance` and `#sh-topbar`, and the streak toast and update banner for a page without `shToast`. `widget/fx.js`'s answer marks (`.qcard-choice`) and countdown pill (`#countdownPill`) look for old markup too. `widget/hub.js` clicks three of the hidden launcher pills to open their panels (`#shstat-search-pill`, `#shstat-stats-pill`, `#shstat-suggest-pill`), so give it a direct call first. Then `widget/hub.css`'s rules that hide those parts (`#shstat-menu, .shstat-launchrow, #sh-topbar, #shname-badge, body > .sh-ribbon-inbox`) and its other selectors for parts that are gone (`.sh-update-toast`, `.shstat-streaktoast`) can go too. Diff every element's computed style before and after, as #548 did. Sam, 2026-11-24: "The cleanup sounds good" ([decisions](../decisions.md)). (#568: all of it, with the hub's Search, Class stats and Suggest called straight (`window.shWidgetPanel`) and the stats panel's rank loaded on `sh:stats-open`; the computed styles of every element on the dashboard and the hub's Home, Notes, Questions, an answered question, the drill, More, Settings, Stats, Search, Suggest, Report and the boards, light, dark and the device's dark, phone and laptop, matched `main`'s, apart from what two runs of `main` differ by, the removed `--sh-head-h` (0px) and the rank pictures' gradient ids. Fixed on the way: the mock card's "See what I missed", BUG-202.)
- [x] **Take the old pages' parts out of the rest of the widget** (2026-11-25, left from #568; done in #589, with the arrival question the old pages asked, which no page asks since Sam cut it on 2026-11-05; both tours run the same, step by step): with v3.js's old parts gone, a few other files still look for them and find nothing, so nothing breaks, but the code is dead. `widget/tour.js` keeps the old single-file hub's steps and their helpers (`launcherOpen()`, the steps for `#sh-ribbon-name`, `.sh-ribbon-inbox` and `#shstat-menu`, `pointAtButton()`'s `#shstat-more-pill`, `#shstat-launch` and `.sh-ribbon-tour`, the `.sh-drill` check), though a hub on the engine gives its own steps (`window.SH_TOUR.steps()`); `widget/linkask.js` waits while `#sh-drill:not([hidden])` is open; `widget/clicks.js` lists `#shstat-settingspanel` among the widget's roots; `widget/eggs.js` looks for `header.hub-header`. `widget/clicks.js`'s daily settings snapshot still records `music` (`sh_pref_music`), a setting nothing has been able to change since 2026-11-05 and nothing plays since #568 (its loops were deleted 2026-11-26); take it out like the font and the metal (its `state:music=…` events; the `state` row in [event-taxonomy](../reference/event-taxonomy.md) names no setting, so it stays as it is). Take them out and check the dashboard's and a hub's tours still run the same, step by step.
- [x] **Sam's call: the study-music loops** (2026-11-25, found in #568): `widget/audio/` (cafe, lo-fi, piano, rain and waves, 9.7 MB) was played only by the old Settings panel's background music, cut from Settings on 2026-11-05 and out of `widget/v3.js` since #568; nothing loads them now. [no-narration-in-the-repo](../rules/no-narration-in-the-repo.md) keeps them as fixed sounds. Delete them (git keeps them, the published site drops 9.7 MB), or keep them for a comeback? Done (#572; Sam, 2026-11-26: "Delete study music loops", [decisions](../decisions.md)): the five loops are deleted, and the public-repo check (`tools/release/secrets.js`) no longer allows media in `widget/audio/`. Git keeps them: `git checkout f5daf2d0 -- widget/audio`.
- [x] **Sam's call: the accent metal still shows for whoever picked one** (2026-11-24, found in #548): the accent-metal setting was cut on 2026-11-05 ([decisions](../decisions.md)), but `widget/ranks-hub.js` still applies a metal saved on the device before then (`sh_pref_accent`): the hub's accent color in that metal, and its texture on the progress bars. Nothing on a hub can change or clear it now. Keep it as something they earned (the release said the accent metals "come with you"), or stop applying it? #548 kept its rules for what a hub still draws (the progress bars, the archived notice's button). Done (#548; Sam, 2026-11-24: "Accent metal should stop being applied", [decisions](../decisions.md)): nothing applies a metal now, and a hub clears a saved one; `widget/ranks.js`'s metals (`ACCENTS`, `applyAccent`, the texture code), their textures (`assets/tex/`), `tools/make-accent-tex.js`, the swatches in the old Settings panel, v3.css's accent rules and the metal in the daily settings snapshot (`widget/clicks.js`) came out.
- [x] **Sam's call: a saved font choice still applies** (2026-11-24, found in #548): Font was cut from Settings with the accent metal on 2026-11-05, but `applyFontPref()` in `widget/v3.js` still sets `--font-body` from a font saved on the device before then (`sh_pref_font`), on every hub, and nothing on a hub can change it. Stop it like the metal (clear the saved one)? Background music doesn't come back the same way: it resumes only when the old Settings panel opens, which a hub never does. Done (Sam, 2026-11-24: "For font, stop applying"; [decisions](../decisions.md)): `applyFontPref()` now clears the saved font and leaves `--font-body` to the page, and the font is out of the daily settings snapshot (`widget/clicks.js`).
- [x] **Before the first collapse (about 2027-09-13), point the year-spanning readers at the totals** (2026-11-21, migration_v93):
  `sh_insights` (the admin page's Insights, every hub side by side), `get_hub_recap`, `tools/retro.sql` and `tools/lessons-daily.sql` read
  `activity_hourly` only, so a hub older than a year would show no time. Read `activity_daily` / `activity_visits_daily` (people per day,
  no ids) for days past the school year, or decide those hubs' numbers are only in their published recaps and `LESSONS.md`.
  **Done** (2026-11-24, `migration_v101`, #545): all four read `activity_daily` for the collapsed days' minutes; the per-person
  numbers, which totals can't give, are kept per hub (`insight_cards_kept`) by the nightly job the night a hub's first day is
  collapsed, and the Insights tab reads them from there ([insights-dashboard](../reference/insights-dashboard.md)). The migration
  is applied after the merge, at 1-5 am Central (`supabase/pending-migrations.txt` until it is).
- [x] **A week after `migration_v85` is applied (2026-11-19), so on 2026-11-26, check what the part saved** (2026-11-19): the admin page's Ask Timmy tab (cost by
  day against 11-14 to 11-18's) and the edge logs' `turn` lines (`content`: `part`, `part+full`, `full`). In the eval, 16 of 50
  first questions were asked again with the whole content; if real students' share is much higher, the part costs more than it
  saves: send more with it (another lecture, the review tables) or turn it off (`WARM_MS` in `supabase/functions/timmy/core.js`).
  **Done** (2026-11-27, #576): 23 turns from about 15 people took the part (Perio, Heme & Endo Exam 3, Review of Systems
  before its course path); 2 were asked again with the whole content, about 1 in 10 against the eval's 16 in 50, so it saves
  and stays as it is. Numbers in [ask-timmy](../reference/ask-timmy.md). The course path's read is the line below.
- [x] **Ask Timmy's quote check fails a table cell under three words** (2026-11-19, the eval's pe-02 on the whole content):
  he cited R1.3 with "≥10 cigarettes/day", which is in the table, but `quoteIn` wants at least three words or the whole unit, so
  the link was dropped and the eval failed. Either accept a whole table cell (the text between two ` · `) as a quote, or say in
  `RULES` that a table quote takes the row's label with it.
  **Done** (2026-11-27, #576): `quoteIn` accepts the whole of one table cell in the unit the model cited (not when it points a
  link at another unit, where a short cell could match many rows); `RULES` unchanged, so the prompt cache stays. Tests in
  `tools/timmy/test.mjs`. Deployed by the After merge workflow.
- [ ] **Ask Timmy's course path, a week into the next hub of courses or once 5 people have used it** (2026-11-27, from the v85
  read above): Review of Systems answers every question from one course's part (`content` `course` or `course+full` in the
  edge logs' `turn` lines, `course` names it, `none` for every course's cram sheet). In its first days (11-23 to 11-24) only a
  few people asked, all `course`, none asked again: too few to judge. Read the share of `course+full` and the cost per first
  question; if many are asked again, send more with the part (`COURSE_NOTE` in `supabase/functions/timmy/core.js`).
  The v85 part (`part`, `part+full`) comes back with the next hub that isn't one of courses: read it again in its first week.
- [ ] **"Is this your other device?": the new Yes screen, once it's used** (2026-11-27, BUG-193's retest): in the week after
  v87 the card was shown about once, and nobody tapped Yes, so no `link-ask:yes` → `link-ask:linked` from the new screen has
  been seen live. At the next lessons audit, read `feature_events` for `link-ask:%` since 2026-11-20; if people tap Yes and
  don't link, reopen BUG-193.
- [ ] **A "Delete my data" button, only if Sam asks** (2026-11-04, left unticked in [the retention task](done/2026-11-04-analytics-retention.md),
  moved here 2026-11-20): a button in Settings that deletes every row for this browser's id, and the id shown in Stats so a
  deletion request can be honored ([analytics-retention](../reference/analytics-retention.md)). Not asked for; build it only
  when Sam asks.
- [x] **Parked: a second free Supabase project for the analytics, when it's needed** (Sam, 2026-11-18: "i think adding the
  second database may be necessary at some point"; "Not now"; moved here from [the database-load task](done/2026-11-18-database-load.md),
  2026-11-20): pings, clicks, feature events and question health (about a third of the requests, over half the storage) move
  to their own free project; answers, XP and the shop stay. Due once the database nears about 420 MB of its 500 MB (every
  lessons audit reads the size, `tools/lessons-refresh.md` step 1; 323 MB on 2026-11-19).
  **2026-11-22:** Sam plans to make it; it is package 4 of [the sustainability task](2026-11-22-sustainable-for-years.md),
  and after packages 1 and 2 (shorter analytics windows, archived hubs' answers packed away) it's about load more than room
  (359 MB on 2026-11-21). **Done 2026-12-01** as study-hubs-2, with the clicks and feature events only (Sam: "Analytics
  only"; pings and question health stay with the answers): [analytics-database](../reference/analytics-database.md). What's
  left (applying `migration_v108.sql`, the key's hash, the morning-after check) is in package 4 of the task.
- [x] **The open boards PRs, as the engine plan splits them** (2026-11-20; rewritten 2026-11-24 to section 6 of
  [the engine plan](https://github.com/smcmurry6-source/study-hubs/blob/claude/boards-hub/docs/boards/ENGINE_PLAN.md), on
  `claude/boards-hub`, which says each one's step): **#81, #97, #100 and #102 are closed as replaced** (2026-11-22: the
  engine's card and bank, T-13's `item_state`, `widget/cases.js`'s charts, T-14's mock blocks). **#95 and #101 land through
  T-16 and T-17** (Chairside's core, then its art and sound, each rebased onto the engine move), then close as landed. **The
  other ten are finished as they are**: #87, #91, #94, #98, #99, #103, #104, #106, #110 and #111, each with the small fix,
  checker or quote pass, or read section 6 gives it. None merges `main` in on its own, and once T-07 has landed they merge
  without a page rebuild. **T-07 landed 2026-11-25 (#562).** Of the twelve still open, only #111 touches a file T-07 replaced
  (the generated `hubs/boards/index.html`): take `claude/boards-hub`'s settings page and run `node tools/build-boards.js`. Merging any of them is Sam's call ([boards](../hubs/boards.md),
  [the task](done/2026-11-22-boards-onto-the-engine.md)). **2026-12-06: nine of the ten landed** in `claude/boards-hub` (#620:
  #94, #98, #99, #110, #111; #621: #87, #103, #104, #106; merging into that branch is a standing OK since 2026-12-05), and
  #91 through T-20 (#622, 2026-12-06). Left: #95 and #101 through T-16 and T-17. **Both are closed** (checked
  2027-01-01); Crown Harbor replaced Chairside.
- [x] **Boards: 50 fact records wait for their sources** (2026-12-06, #621 on `claude/boards-hub`; Sam saved the PDFs to
  the Drive folder Boards › Hubs the same day). Done in #627 (fact check round 2, merged into `claude/boards-hub`
  2026-12-08): of the 52 records left by round 1, 43 verified, 6 partial (`EN-86` to `EN-88`, `LA-37`, `LA-40`, `MG-4`)
  and 3 unverified (`EN-37`, a duplicate of `EN-8`, `EN-89` and `MG-3`), with a re-check of every rewrite
  (`docs/boards/verify/facts-r2/README.md` on the branch). The AAE's 2019 Executive Summary became a source of its own,
  `aae-treatment-standards-summary-2019`. What is still missing is the next line.
- [x] **Boards content size** (2026-12-18, Microbiology Part B). The build checks a combined 1.5 MB gzip budget ([decision](../decisions.md)).
- [ ] **Boards: 2 fact records still need their sources** (2026-12-08, from #627): `EN-89` cites `endo-outcomes-cos-2025`
  (an aae.org page: save it as a PDF), `MG-3` cites `aap-mucogingival-2018` (Wiley). Optional: the AAE's full 2019
  Treatment Standards (`aae-retreatment-2019`) would let `EN-86` to `EN-88` lose `partial`. Sam saves them to the Drive
  folder Boards › Hubs and a facts session promotes them, as round 2 did. No item may be keyed on them until then; the
  list is also in `NEXT.md` item 3 and T-21's table on the branch.
- [x] **Boards: `check-quotes.mjs` could fall back to NCBI's efetch** (2026-12-06, #621): Europe PMC's `fullTextXML`
  answered 500 for every paper on 2026-12-05 and 06. Done in #627: `tools/boards/check-quotes.mjs` (on
  `claude/boards-hub`) tries `efetch.fcgi?db=pmc` when Europe PMC fails, and round 2 read two papers that way.
- [x] **Boards: the High Likelihood check skips boards when its first unit is published** (Sam, 2026-11-21: "I have no idea so
  maybe just take it out for now"): on `claude/boards-hub`, `tools/ci/smoke.js`'s check for a lecture with questions but no
  topics skips the boards hub, and `LIKELY_TOPICS` stays empty ([boards](../hubs/boards.md)). Done in T-07 (#562): `boards` is
  in `LIKELY_SKIP`, and the build writes `"likelyTopics": []`.
- [x] **Boards: which INBDE component anat, physio, micro and gpath go under** (2026-11-25, T-07, #562): Sam's call, needed
  before the first of them is published. The engine groups the units by the INBDE's three components (`GROUPS` in
  `src/boards/config.js` on `claude/boards-hub`: D&TP, OHM, P&P, from each unit's home CCs), and these four foundation units
  have no home CC. The build refuses to publish a unit in no group ([boards](../hubs/boards.md)). Sam, 2026-11-26: "Group
  name is okay": they are a fourth group, Foundation knowledge ([decisions](../decisions.md), #574).
- [x] **Boards: the T-06 brief's `--out` command** (2026-11-25, T-07, #562): `docs/boards/tasks/T-06.md` on `claude/boards-hub`
  still says `--out /tmp/boards-medcx/index.html`; since T-07, `--out` takes a folder (`--out /tmp/boards-medcx`, which gets
  `content/` and `game/`). Fix it in the next PR that touches that brief. Fixed with the INBDE-only change (#574).
- [x] **Boards: T-10 (case sets) is on `main`** (2026-11-30, #590; done: #618 marked T-10 done on the branch, and since #622
  the branch's smoke test walks boards' own published cases, with `checkCases()` passing in the build): when `main` is next merged into `claude/boards-hub`,
  mark T-10 done in `docs/boards/` there (its brief and `NEXT.md`); check that `tools/ci/smoke.js`'s Cases walk comes
  through that branch's merge whole (it picks the first hub with cases, else one with a lecture of three
  multiple-choice questions); and once a unit is published with cases, check that `node tools/build-boards.js` passes the
  engine's `checkCases()` and that the smoke test walks a real boards case. T-14 (mock case blocks) can start now
  ([boards](../hubs/boards.md)).
- [x] **Boards: bring T-07's shared-tool changes to `main`** (2026-11-25, #562): on `claude/boards-hub`, `tools/hub-next/build.mjs`
  exports `buildFrom()` and lets a hub whose lectures are all still coming have no questions; `tools/ci/smoke.js` takes its
  one-hub checks from the first hub with questions (`firstHub`); `tools/timmy/test.mjs` picks a hub with published content.
  Each keeps Review of Systems the same. They come to `main` with the boards merge, or sooner in their own PR. Either way,
  merge them by hand, not by taking one side. (#586, with T-08: merged by hand; `LIKELY_SKIP` and `lintBoards` stay on the
  boards branch, where `"hy": false` takes `LIKELY_SKIP`'s place at its next merge of `main`.)
- [x] **Boards: after T-09, on `claude/boards-hub`** (2026-11-30, #585; done in #618: `home.when` is out, T-09 is marked done,
  and the smoke test's "an exam with no date yet" check came through): once `main` is merged into the branch,
  `hubs/boards/index.html`'s `home.when` ("About August 2028 · dates aren't announced yet") repeats what Home's card now
  says under the note ("Dates aren't announced yet"): drop it, or say something else there. Mark T-09 done in
  `docs/boards/NEXT.md`. The smoke test's new "an exam with no date yet" check takes `firstHub` on `main` since #586, as T-07's
  checks do: keep it so when the merge brings it in (by hand, not by taking one side).
- [ ] **Ask Timmy: an exam with no date yet says its note** (2026-11-30, T-09, #585): `supabase/functions/timmy/core.js`'s
  exam facts write "INBDE: date not set" for an exam without `date`; with `core.json`'s `examNote` they could say the note
  (just "INBDE" since 2026-12-31, so this only matters once a hub has a note with more in it). Before boards goes live (T-15). A change there redeploys Ask Timmy after its merge (`tools/timmy/test.mjs`).
- [x] **Apply `migration_v105.sql`, the rolling answer store** (applied 2026-12-01 at about 08:48 UTC, 2:48 am Central, every check below passed, #595) (2026-11-30, T-13, #593): after the merge, at 1-5 am Central,
  by the session handling the merging ([run-sql-on-the-live-database](../how-to/run-sql-on-the-live-database.md)): three
  tables, three new functions, a trigger and fourteen replacements, nothing read or rewritten. Check the fourteen bodies
  before (against `supabase/schema.sql`) and after (against the file), that the three tables have RLS on and no anon access,
  and `select sh_retention_run()->'counts'->>'answers_folded'` (0: boards isn't on the site). Then, in that PR: append it to
  `supabase/schema.sql`, take it off `supabase/pending-migrations.txt`, and tick package 3's box in
  [the plan for years](2026-11-22-sustainable-for-years.md) and its box in [the engine task](done/2026-11-22-boards-onto-the-engine.md).
- [x] **Boards: after T-13, on `claude/boards-hub`** (2026-11-30, #593; done in #618: `docs/boards/tasks/T-13.md` and `NEXT.md`
  say done, with the one change): mark T-13 done in `docs/boards/NEXT.md`, with
  its one change from `docs/boards/tasks/T-13.md`: the answer save reads `item_state` and doesn't write it on every answer
  (the nightly fold writes it; [game-server](../reference/game-server.md)). Nothing in the branch's files needs to change
  for it: `rolling_hubs` already lists `boards`.
- [ ] **A rolling hub's whole history for `get_my_answers`** (2026-11-30, T-13, #593): `get_my_answers` still returns only
  the answers kept (the last 30 days on boards), so Ask Timmy's "What should I study tonight?" on the dashboard
  (`widget/ask.js`'s `serverSeen`) misses boards' older tries on a device that hasn't opened the hub, and so does
  `widget/v3.js`'s fallback (only when `get_my_answers_since` is missing, which it isn't on the live database). Before boards
  goes live (T-15): read `get_my_answers_since` with no cursor there and add its `items`, as `widget/v3.js` does.
- [ ] **Boards' page coming down, if it ever does** (Sam, 2027-01-01: it stays up "indefinitely for right now", so nothing to do yet; 2026-11-30, T-13, #593): a rolling hub is never packed as a down hub
  (`sh_pack_answers` refuses it), and the recap and retrospective (`get_hub_recap`, `tools/retro.sql`) read its answers, which
  hold 30 days. First make the recap and run the retrospective with the folded part added (`xp_daily`, `item_state`), then
  take it off `rolling_hubs` and pack it: `answers_packed` from `item_state` and `xp_daily`, the `roll:` rows renamed
  `pack:`, as `migration_v96` packs a hub ([game-server](../reference/game-server.md)).
- [ ] **`sh_data_quality()` no longer finishes in 5 s, even with nobody on the site** (2026-12-14, the lessons audit): it stopped at
  the audit's 5 s limit on 2026-12-10 at 3:50 pm (the class quiet after Mock 2) and again on 2026-12-14 at 9:35 am with no one in a
  hub since the day before (the error names its first statement). It took 2.8 s at 1:40 am on 2026-11-20, so the live database has
  outgrown it, or something else was busy both times. The admin page's kept copy (`admin_cache` key `quality`) is from 2026-12-04,
  since nobody has opened the admin page since. Before the boards hub launches: open the admin page once so the database refreshes its
  own copy, or time the function's statements on a throwaway copy ([run-sql-on-the-live-database](../how-to/run-sql-on-the-live-database.md))
  and find the slow one. Never raise the audit's limit for it.
- [x] **Boards: update the HIPAA access time by 2027-07-19** (from the 2026-12-29 audit): a rule published November 19,
  2026 cuts the 30 days to 15 (the one 30-day extension stays) and drops the written acknowledgment of the privacy
  notice. Rekey `b-prof-0120` and go over fact `HPA-12`/`HPA-8`, the professionalism notes and its questions. Done early (2027-01-01): `b-prof-0120` and `b-prof-0190` ask about the
  extension, which both rules share; the facts and notes already give both deadlines with the date, and no question asks about the acknowledgment.
- [x] **Boards: the longest choice is almost never the answer and the shortest often is** (2026-12-29 audit): choices
  rewritten; picking the shortest or longest is now near chance (#776)
- [x] **Boards: fixed-order questions key B or C far more than A or D** (2026-12-29 audit): Sam agreed to reorder where the order means
  nothing (22 questions). Number scales are fixed as each unit is written (`docs/boards/bank/reports/near-repeats.md` on `claude/boards-hub`). ([#788](https://github.com/smcmurry6-source/study-hubs/pull/788))
- [ ] **Boards: confirm 3M's 14-day pour time for polyether** from its own guide (2026-12-29; its site refused the fetch again on
  2026-12-30). Fact `IMR-3` says one study advises 24 hours. No question asks it. Someone with the PDF can settle it.
- [x] **Boards: rerun the quote check for `MFX-1`** (2026-12-29): 5 of 5 exact (#787)
- [x] **Boards: the ten audited questions that were still guessable are rewritten** (2026-12-29, Sam: "yes, rewrite the ten
  and fix the answer lengths too") (#776). Nine stayed rewritten; `b-oms-0104` went back (next lines).
- [x] **Boards: 39 checked second questions wait for room** (#784) (orthodontics 26, periodontics 13; 2026-12-29): publish them
  after QB-02. Ids in `docs/boards/reviews/second-questions-2026-12-29.md` on `claude/boards-hub`.
- [x] **Boards: 32 second questions did not pass the check** (#784) (2026-12-29): fix and check again, or drop (same report).
- [x] **Boards: eleven published questions are still guessable or awkwardly worded** (#787: seven reworded, four kept with reasons) (2026-12-29 final check; the keys
  are right): `b-oms-0104`, `b-anat-0119`, `b-micro-0161`, `b-ortho-0111`, `b-ortho-0116`, `b-peds-0124`,
  `b-pubh-0127`, `b-rad-0136`, `b-anes-0112`, `b-infect-0107`, `b-oper-0106` (same report).
- [ ] **The About page has almost no room left in Ask Timmy's prompt** (2026-12-31, the boards redesign): `tools/timmy/test.mjs` caps Review of
  Systems' largest course at 95,000 tokens and it is within about 100. The next About entry has to cut one, until that hub's page comes down.
- [x] **Does "get rid of the arcade in general" cover every hub?** No, only boards, where it's already gone (Sam, 2026-12-31; #882). (Sam, asking for the boards redesign.) The shared
  arcade code (`widget/games.js`, the lobby in `widget/hub.js`, the About page's games) stays for course hubs.
- [ ] **Six test pictures sit at the top of the repo** (`flow-desk-*.png`, `flow-phone-*.png`, 420 KB): left there by the redesign's release (#359), nothing links to them, and they're published with the site. Delete them if Sam agrees (2026-12-30, found in Crown Harbor's review)
- [x] **A photo or x-ray in a question can't be enlarged** (done 2027-01-01 on `claude/boards-hub`: a tap or Enlarge opens it over everything, in the game too) (2026-12-30, the boards pilot): a phone draws it 300 px wide, 266 in a patient box, and tapping does nothing, though a
  drawn figure opens large. It matters most for boards, which will have about 100 image questions. A shared-engine change (`widget/hub-bank.js`, and Crown Harbor's question card), so its
  own PR into `main` with Sam's "merge". Sam's call.
- [x] **The full-length exam cheers between sections** (done on `claude/boards-hub`: the cheers in #879, today's XP and crowns held too on 2027-01-01) (2026-12-30, the boards pilot): scores are held until the end, but "5 in a row!" and the XP count (`widget/v3.js`, the streak
  cheer after a section is handed in) show how the section went. Hold both until the exam is finished. Shared engine, so its own PR into `main`.
- [x] **Ask Timmy's test needs a hub with a cram sheet** (done 2027-01-01 on `claude/boards-hub`: it makes up its own) (2026-12-31, QB-09-01): `tools/timmy/test.mjs` tests its course checks on Review of Systems, the only hub of courses that has one.
  When that hub's page comes down, only boards is left, and the cram sheet check will fail. Give the test a small made-up cram sheet then.
- [ ] **`tools/ci/quiet.js` can fail at midnight Central** (2026-12-31, #845's "smoke (desktop)" job at 06:00 UTC): its phase 2 check expects the tenth answer to be worked out on
  the page, but `shRankLocal` (`widget/v3.js`) rightly reads the rank again on a new Central day, so a run that crosses midnight fails. A re-run passes. Run the check's page on a fixed
  date, away from midnight. A test only; its own PR into `main`.
- [ ] **Record the INBDE Hub's Deep dive notes?** (2027-01-01, left out by Sam for now: "just leave out deep dive right now"): about 15.5 hours and 400-465 MB more, which would put the audio site near
  its 750 MB warning. Sam's call, from how much Core is played. The tools already handle it (`python3 tools/narrate.py boards --level full`): [the Core task](done/2027-01-01-boards-narrate-core.md) has the sizes.
- [ ] **Crown Harbor's play link is at its limit of 512 files** (2027-01-02): the next file the game adds needs room first. Put more of its sound in one pack (`kind` in `tools/boards/play-link.mjs`, which stops past 512),
  such as each place's `_low`, `_encounter`, `_camp`, `_home` and `_peddler` together. Play link only; nothing in the hub.
- [ ] **Sharper art in Crown Harbor's practice: Sam's call** (2027-01-02, Sam asked what it would look like and cost, "don't necessarily make this change just yet"). The art is rendered from 3D models
  (`tools/pocket/bake/`), so it can be rendered at twice the size (`#define ZOOM 2.` in `main.glsl`; one room, Timmy and a person were tried, and it looks clearly better) with nothing redrawn. The practice first: its seven sheets
  go from about 19 MB to 77 MB of graphics memory, which with a region's 30 MB is past the 96 MB budget ([TECH.md](../../docs/boards/game/TECH.md)), and from 0.8 MB to perhaps 3 MB to download. So it would be a second set, fetched only on a
  computer that keeps up, with the region's let go by day. Everything that places a sprite by its pixels (`world/clinic.js`, `free.js`, hit tests, `pack.py`) needs a factor of two. Its own task and PR if Sam says yes.
- [ ] **Crown Harbor's panning on a real phone and a slow laptop** (2027-01-02, BUG-247): measured only in a browser that draws without a graphics card. Ask Sam whether it's smooth now.
