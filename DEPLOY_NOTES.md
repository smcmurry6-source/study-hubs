# Deploy Notes — the change log

This repo is edited from several different Claude Projects (one per hub, plus a
"hub index" / overarching project for cross-hub UI and shared functionality),
from Claude Code sessions and from other agents (Codex and others).
They don't share context with each other — a session in one Project has no idea
what a session in another Project just changed. **This file is the one place every
session can check for what shipped.** Add an entry whenever you make a non-trivial
change, and read the recent entries before you deploy.

## Start at AGENTS.md: the rules are notes in vault/ (2026-11-03)

Since 2026-11-03 the repo is a vault ([vault/rules/repo-is-the-vault.md](vault/rules/repo-is-the-vault.md)): start at
[`AGENTS.md`](AGENTS.md), then [vault/home.md](vault/home.md). The rules that used to open this file, and the sections of
`CLAUDE.md`, are notes now, one per rule, with the same titles. **Hub Projects and Cowork sessions: fetch and read them
the way you read this file; they are the rules.** Where they went:

| Was | Now |
|---|---|
| The core rule: GitHub is the source of truth | [vault/rules/github-is-the-source-of-truth.md](vault/rules/github-is-the-source-of-truth.md) |
| The About page lists everything | [vault/rules/about-page.md](vault/rules/about-page.md) |
| Shared infrastructure | [vault/reference/shared-infrastructure.md](vault/reference/shared-infrastructure.md) |
| Perio: the single file is the source | [vault/hubs/perio.md](vault/hubs/perio.md) |
| Archiving a hub = retrospective | [vault/rules/archiving-is-a-retrospective.md](vault/rules/archiving-is-a-retrospective.md) |
| Building a hub = diagram review | [vault/rules/diagram-review.md](vault/rules/diagram-review.md) |
| Ship it now; Home page; two-statement and true/false; numbered statements; High Likelihood; the Question Bank panel | their notes in `vault/rules/` (listed in [vault/home.md](vault/home.md)) |
| `CLAUDE.md` → "<section>" (in older entries below) | the note with that title in `vault/rules/`, `vault/how-to/` or `vault/reference/` |

Hub-specific knowledge (sources, build steps, quirks, what's pending) is in `vault/hubs/<hub-id>.md`; Sam's calls are in
[vault/decisions.md](vault/decisions.md); open work is in `vault/tasks/`. This file keeps the change log below.


## Recent major changes (newest first — add a line when you ship something)

- **2026-12-09 (The mock exam: any length, or from your filters; idea board #12, Claude Code)** — Sam: "implement the idea on the idea board for the review of systems mock exams". The idea (#12, from a Mock 1 check-in that afternoon): "Could we get practice tests with fewer questions. I'd love to take a test with 20 questions or 50, or whatever I'd like. Or, a mode that turns off immediate feedback on practice questions." The mock's start (`#questions/mock`, `mockIntro()` in `widget/hub-bank.js`) now asks **How many** (20, 50, 100, the whole mock or any number from 10; `STATE.ui.mockN`) and **Which questions** (every course or lecture the way the exam spreads them, or **What the filters pick**: the bank's panel above it, which works as the bank's there until a mock starts; `STATE.ui.mockFrom`). A mock is timed at the exam's own pace (`mock.limit` over its length: a minute a question on Review of Systems) and keeps its own clock (`STATE.mock.lim`); a shorter exam-style one keeps each blueprint key's share (`mockCounts()`), and a format mock (none live) each kind's. The results' By lecture and the results card list only the lectures it asked. In the bank, **Test me on these** beside "Showing n of N questions" opens the start on the filters: the no-feedback mode. Review of Systems' mock blurb rewritten. The full mock is what it was (the default). No server change: any length pays the +50 from 10 answers, and Mock Ace and Perfect Mock still need 20+ (Perfect Mock on a 20-question mock is a call for Sam, in the inbox). New feature events `mock:len=`, `mock:from=filters`, `bank:test`. About page entry; Ask Timmy's site help rebuilt. Checked on the preview's made-up data on a phone and a laptop: a 20-question mock drew from all 14 courses with a 20-minute clock, a 50-question Radiology-only one from the filters, the full one 200 in 200 minutes. After the merge, idea #12 is marked Shipped on the admin page (the inbox).
- **2026-12-05 (Boards: Sam's answers to the audit, and the INBDE item style, Claude Code)** — Sam, on the audit (#616): "merge, launch all at once. yes to all other recomendations". Recorded in `vault/decisions.md`, the audit task (`vault/tasks/2026-12-05-boards-audit.md`, with the launch's steps: then, the same afternoon, Sam: "launch all 19 at once with chairside", so the hub goes live once, with all 19 units, about 1,200 checked questions, and Chairside) and the boards hub note. New engine-hub setting for the smoke test: `core.json`'s `"itemStyle": "inbde"` keeps a hub to the INBDE's own format (multiple choice, 3 to 5 options, one best answer) and exempts it from the true/false, two-statement, numbered and "which statement" minimums (`inbdeProblems()` in `tools/ci/smoke.js`, which checks itself each run); no hub on `main` uses it yet (boards gets it on its branch). The three format rule notes and `build-a-hub.md` say so. The exam window is August to October 2028 (UAB's calendar), so boards' page-down date moved to about October 2028. Nothing students see changed.
- **2026-12-03 (Review of Systems: the mocks' check-ins ask about the Cram Session, Claude Code)** — Sam, the morning of Mock 1: "Be sure to ask if people thought the review video or sheet were helpful." Both mocks' `extraQs` in `hubs.js` add two questions before "What could the hub have done better?": how helpful the Cram Session video was and how helpful its Study guide was (1 to 5, or "I didn't watch it" / "I didn't use it", never averaged). Six steps in all (a "which courses had more questions than expected" list was drafted and dropped: Sam, "Dont ask which course had more questions than expected"). No shared code changed: the dashboard draws `extraQs` and the admin page tallies them already. The taxonomy's `exam_debriefs` row names them.
- **2026-12-03 (Review of Systems: closed during Mock Board 1, Claude Code)** — Sam, at 6 am on the day: "lets turn the hub off at 8am and back on at noon. kick anyone off that is on it at 8am". A hub on the engine can now be closed for a window: `SH_HUB.closed` (`[{ from, to, why }]`, times with their offset) in the hub's page. While one is on, `widget/hub.js` draws only a "closed" card (the hub's emblem, "Review of Systems is closed during Mock Board 1", "It opens again at noon, in 3 h 40 min", Go to the dashboard; `.hx-closed` in `widget/hub.css`) and fetches no content and no shared widget, so nothing is sent. A page already open checks every 10 s and when it comes back into view, and reloads into the card at 8:00 (Listen and any video stop first); the card reloads into the hub at noon. Never on 127.0.0.1 or localhost (the smoke test, previews). Set for both mocks, Dec 3 and Dec 10, 8:00 to noon Central (Sam, asked about Mock 2 and the dashboard's Ask Timmy: "Yea to both"). **Ask Timmy is off for the same hours:** `migration_v109.sql`, applied live at 6:50 am, schedules two pg_cron jobs, `sh-timmy-mock-off` (14:00 UTC) and `sh-timmy-mock-on` (18:00 UTC) on Dec 3 and Dec 10, each checking the date itself; they come off after Dec 10. Checked in a scripted browser with the clock set: open at 7:59:40, reloaded into the card at 8:00 on a phone and a laptop; open at 11:59:45, back to the hub at noon; normal at 12:05. Not covered: a page opened before this shipped (old code; it gets the "This hub has been updated" notice). About page: "Closed during an exam".
- **2026-12-03 (Review of Systems: every letter on the Study guide's diagrams explained, Claude Code)** — Sam: "for the diagrams that have letters as labels, not all of them seem to have listed what the letters mean". The video names only the letters Timmy talks through, and the Study guide copied its slides, so nine of the hub's own figures had letters with no key: the cranial base (A, B, G, J), the neck (A, B, D, F), V3 (B, C, E, G, H), the tongue (C, E), tooth numbering (A, B, D) and the four radiology landmark and panoramic figures (14 letters). `tools/cram-video/sheet.mjs` now lists every letter a figure has, in order: the slide's words where the slide has the letter, the figure's own key (`figures.js`, or the diagram module's `key`) where it doesn't, then an optional `legend` (the autonomic diagram's N and M receptor badges, new in `diagrams/dxAutonomic.mjs`); a slide naming a letter its figure's key lacks fails the build. A browser check of the page (under `tools/ci/no-leaks.js`) found all 30 diagrams keyed to exactly the letters they draw. The 15-page PDF still fits 15 pages: its diagrams print a little smaller (11.5 × the type size, was 13) and its key lines closer together, Head & Neck at the 8.4px floor (was 9.1). The video itself is unchanged: its diagram slides still name only the letters Timmy talks through ([the inbox](vault/tasks/inbox.md) has the question for Sam).
- **2026-12-03 (Review of Systems: the Cram Session's study guide, Claude Code)** — Sam: "also give me a pdf study guide in the same style as the video but with everything written out. have that as a button next to the video to as a 'PDF version'", then "is there a way to condense the information into maybe 15 pages", then "dont make the button a pdf download, but it should open a page for this". A **Study guide** button beside Watch on the Home card (the card is now a box with two links, not one link) and on the Cram Session page opens a page in the hub, More, Cram Session, Study guide (`#more/video/sheet`): every slide of the video written out, a course at a time in the video's colors (each slide's facts, its diagram with the lettered key, the memory trick on a yellow note), each course's lightning round at its end with the choices and the answers behind "Show the answer", and a row of course buttons at the top to jump. It is drawn by `widget/cram-sheet.js` (fetched on first use) from `content/cram.json`, which `tools/cram-video/sheet.mjs` builds from the video's chapters (CI's "Generated files are current" now runs its `--check`); the hub's own figures come from its `figures.js`, the video's 17 drawn diagrams travel in `cram.json`. The same renderer prints a 15-page PDF (`sheet.mjs --pdf`: a cover and a page a course, Ethics and Evidence-Based Dentistry sharing one, Fundamentals II on two), not published, for anyone who wants paper. A 119-page PDF of every slide with Timmy's lines (the first version, `guide.mjs`) was dropped for it. New feature event `video:sheet`; About page entry.
- **2026-12-02 (Lessons refresh, the eve of Mock 1: report #89's stem, Claude Code)** — The night's audit (9:20 to 10 pm Central, the eve of Review of Systems' Mock 1), superseding the open #604, whose `hn-itf-09` why line (the entry for 2026-12-01 below) ships with it. **Review of Systems:** `f2-autonomic-19` asked "Which statement about β2 receptors and a nonselective β-blocker is true?" over four statements, one of them on a β1-selective blocker (report #89: "the statements don't talk about both receptors and blockers"); it now asks "Which statement about β2 receptors and β-blockers is true?". Wording only: no key, choice or id changed, so the class's picks stay right and no data fix is needed. The bank's other 21 two-topic "which" stems were read and are fine. The eve's reading (44 people today, the 731 Alternate review questions' first evening at 59% on first tries, two mocks started and none handed in, the Midnight Plaque at 623 of 3,000 HP by 9:22 pm, the biggest day for the shop since 11-24, the database at 273 MB after the analytics move and the repo at 2.52 GB) is in `LESSONS.md`'s Live signals.
- **2026-12-02 (Review of Systems: Cram Session, a video review narrated by Timmy, Claude Code, #609)** — Sam: "Make me a high yield, high production, high polish video to watch to cram ... Use timmy as the narrator. Use memorization tricks. Create all sound effects and appropriate background music", then "Be sure to use diagrams and illustrations" and "Use outside sources and such to polish and improve illustrations", and, asked how the class would get it, "On the hub". `tools/cram-video/` makes it: 14 chapters (one a course, weighted by the mock's blueprint) written from the hub's notes, with memory tricks, mnemonics and a lightning round each; the hub's figures and 17 new drawn diagrams (`diagrams/`, each checked against outside sources and cited); Timmy Time's voice (29 words added to `tools/podcast/lexicon.json`), a synthesized lo-fi bed per course and synthesized sound effects; about 65 minutes. The hub plays it from More, Cram Session (`widget/video.js`, fetched on first use) and from a card the width of Home under the exam card (Sam: "a large card on the hub home page so you cant miss it"), one file per chapter on the audio site, whose Publish now carries a hub's video (study-hubs-audio#1: `"audio": "off"` takes only the audio folder). About page entry; new feature events `video:play`, `video:part`. After Sam saw the first cut ("It looks jittery"), Timmy breathes smoothly instead of bobbing and flapping his arm with his voice, and (Sam: "The jittering is just in the intro as it zooms out") the studio camera glides: its zoom stepped every half second and Timmy's face snapped back about 6 px each time; the video was rendered and published again; the GroupMe preview (`teaser.mjs`) no longer carries the full video's chapter track, which made phones read it as an hour long and show black after 3 minutes.
- **2026-12-02 (Review of Systems: 731 Alternate review questions and their filter, Claude Code)** — Sam: the class's mock board practice session questions (Drive, "hubs ros quizlet", ten sets) "are not graded content and are okay to use. Use them to create new questions and create a filter in the question bank for them", then "Name the filter \"Alternate review questions\"" and "do not include the topics that were not in the original list", then "tooth development is okay to include". One new question per practice item on the hub's 14 courses (similar, never the same; written by parallel agents from a shared brief, each batch's keys read by a second agent: no wrong key, about 25 explanations and stems fixed), `pq: true` and `src: "practice"`, ids 71 and up in each part; the bank's **Only** row has the toggle (`SH_HUB.bank.only`, no shared code), More filters the source. Nine on tooth development (`da-numbering-91` to `-99`). About 240 items on subjects outside the courses (mature oral histology, operative and materials, prosth, endo, clinical perio, pedo, oral surgery, oral pathology, infection control) got none. 319 notes lines under "From the alternate review questions" in 58 parts' As taught. The bank is 2,219 questions; the page's budget is 2,000 KB (`tools/release/budgets.json`, was 1,800: 1,905 KB measured). The About page's Question Bank filters entry has it; Ask Timmy's site help rebuilt. [The hub note](vault/hubs/review-of-systems.md), [decisions](vault/decisions.md), [#608](https://github.com/smcmurry6-source/study-hubs/pull/608).
- **2026-12-02 (Review of Systems: the panoramic condyle signs follow the sources, Claude Code)** — Sam: "The sources are right on the condyle signs, fix them". On a panoramic, chin tipped down puts the condyles high or off the top of the image and chin up pushes them back off its sides (dentalcare CE589: "positioned higher and often are projected off the top of the image", "pushed posteriorly and often are projected off the sides"; Peretz 2012); the notes had them the other way round. Changed together: the rd-anatomy notes' "Panoramic errors" table (As taught, and High yield rebuilt from it; Plain English never named the condyles), rd-anatomy-57's explanation and two why-lines, rd-anatomy-58's chin-down why-line, and `rdPano` (A's condyles at the film's top, C's at its sides) with its key. Answers and ids unchanged. The hub has no recordings (`"audio": "off"`), so nothing to record again.
- **2026-12-02 (Review of Systems' other twelve figures redrawn for looks, Claude Code, #606)** — Sam: "Give the other figures the same treatment" (the cranial base's and the neck's in #601). **Head & Neck:** the tongue with its papillae drawn as papillae (filiform texture, fungiform dots, the vallate row with their trenches, foliate folds), the lingual tonsil and the epiglottis shaded; the face's nerve map on the same head as the neck (`head.mjs`, new, shared by `hnItf`, `hnNeck` and `hnTrigeminal`), with a faint skull through the skin and the terminal branches as tubes out of their foramina; V3 below the skull with the skull base and zygomatic arch in ghost, the nerves and the middle meningeal artery as tubes, the medial pterygoid with fibers. **The films** (`rdPano`, `rdErrors`, `rdMand`, `rdMaxAnt`, `rdMaxMolar`): finer trabecular bone set per site (`bone()`'s `thin` and `stretch`), a scalloped crest with septa between the roots, cortices that fade, and the panoramics' rami with a condylar neck, a deep notch and a pointed coronoid, a curved sinus wall, the airway, soft palate and hyoid images (White and Pharoah). **The teeth** (`daAngle`, `daNumbering`, `daOcclusal`, `daAnomalies`): crowns shaded round in enamel (`shadeTooth()`), the gingiva over their necks with papillae (`gumRow()`, Lindhe), the arch charts on a gum horseshoe with each crown's occlusal anatomy, the posterior crowns with domed cusps, and the sections in enamel, dentin, pulp and cementum colors of their own (new tokens, with dark values). Letters, keys and every question unchanged; `figures.js` is 1.76 MB, 311 KB gzipped, smaller than before (the panoramics reuse each tooth with `<use>`).
- **2026-12-02 (The analytics move finished; the audio site is live, Claude Code)** — The night move ran by itself, 1:00 to 2:04 am Central: 766 batches, all on the first try, 213,255 rows (40,329 click rows, 96,176 who-tapped-what, 5,603 daily totals, 71,147 feature events), matched by study-hubs-2's `import_batches`; the class database's five tables are empty and `sh-analytics-move` is gone. The class database is 268 MB (about 312 MB the day before); study-hubs-2 is 64 MB, with new clicks arriving and its nightly job run (the test row went with it). Sam made `study-hubs-audio` public with Pages from GitHub Actions; the first Publish's deploy failed with GitHub's "Deployment failed, try again later", a re-run can't deploy (a second `github-pages` artifact), and a new run did: `https://smcmurry6-source.github.io/study-hubs-audio/` is up with no hubs yet ([publish-recordings](vault/how-to/publish-recordings.md) says to start a new run, not a re-run). Packages 4 and 5 of the sustainability task are done.
- **2026-12-01 (migration_v108 applied, Claude Code)** — After #602 merged, at about 21:48 UTC (3:48 pm Central), through the connector in one call (`v108_analytics_to_study_hubs_2`, from the file at cf6241b): pg_net 0.20.4 installed, the class database's key made in Vault, `record_clicks` and `record_events` passing on to study-hubs-2, the `visitor_links_analytics` trigger, `analytics_moves` and the `sh-analytics-move` pg_cron job (every minute; it sends only 1:00 to 3:05 am Central). The live `record_clicks` and `record_events` were the same as `schema.sql`'s but for two comments; all six bodies match the file; none of the new helpers or the new table is open to visitors. The key's sha256 is on study-hubs-2 (`admin_keys`, `class-db`), and both directions were tried through the real pg_net (a `zz-test` event and a key check on made-up ids, both 204; the test row goes with study-hubs-2's nightly job). The first try earlier that afternoon stopped on the connector's unanswered confirmation and changed nothing. Appended to `supabase/schema.sql`, out of `supabase/pending-migrations.txt`. The old rows move tonight; the morning-after check is package 4's last box.
- **2026-12-01 (Lessons refresh, afternoon: one why line, Claude Code)** — The day's second audit (3:50 to 5 pm Central, two days before Review of Systems' Mock 1). **Review of Systems:** `hn-itf-09` (trismus after an inferior alveolar block) now says why the lateral pterygoid, the jaw's opener and 6 of its 9 first tries since the 11-24 key fix, isn't the answer (it runs to the condylar neck, above the needle; the sore medial pterygoid, an elevator, holds the jaw closed): its explanation and that choice's why line, no key, choice or id changed, so the class's picks stay right. The afternoon's reading (1,077 answers since the morning, the later courses' first real practice, the picture questions' first tries, the analytics database working with the day's clicks split between the two databases until `migration_v108.sql` and the move, the economy) is in `LESSONS.md`'s Live signals.
- **2026-12-01 (The analytics database, study-hubs-2: clicks and feature events move off the class's database, Claude Code)** — Sam: "a second supabase like you suggested", then "Analytics only" (package 4 of the sustainability task). The second free project, `cvqlahxphvexsjrrygjm`, has its own schema, `supabase/analytics/migration_a1.sql` (applied through the connector the same day: the five click and event tables, their writers, the admin readers behind the same secret, held there only as its sha256, `link_visitor` and `import_rows` for the class's database, and its own nightly job). `widget/v3.js` sends a page's clicks and events there (its own back-off; the class database's quiet spell no longer holds them) and question health to the class's; `widget/dash.js` the same; the admin page (`review/`) reads Clicks and features, Insights' features and Data quality's click and event checks there, with a row for study-hubs-2 itself. `migration_v108.sql` (pending: apply it after the merge, then the `class-db` key's hash) gives the class's database pg_net: `record_clicks` and `record_events` pass on what older cached pages send and keep nothing, a trigger on `visitor_links` links devices there too, and `sh_analytics_move` (pg_cron, every minute, sends only 1:00 to 3:05 am Central) moves the old rows a (table, day, hub) at a time, deleting each batch only after a 200, then empties the five tables (about 50 MB) and takes its own job off. Tests: `tools/release/analytics.js` (new, in "Check hubs": both databases on throwaway copies, the move end to end through a stand-in pg_net), `tools/ci/quiet.js` (clicks go to study-hubs-2 during the class database's quiet spell, question health waits), the preview rewrites the new host too. Notes: [analytics-database](vault/reference/analytics-database.md) (new), the taxonomy, retention, usage-data, shared-infrastructure and repo-map notes, the audit SQL's `[study-hubs-2]` marks, the About page's "What the hubs record".
- **2026-12-01 (The audio site: a second repo for the recordings, Claude Code)** — Sam: "i want to make another repo for
  audio and a second supabase like you suggested" (the sustainability task's package 5). **The repo:**
  [smcmurry6-source/study-hubs-audio](https://github.com/smcmurry6-source/study-hubs-audio), created from the session at
  Sam's OK ("You create it, I flip it"); its `audio` branch is always one commit with no parent, and its Publish workflow
  (`tools/publish.mjs` there) folds in upload branches, prunes what the live hubs no longer use (an `"audio": "off"` hub's
  folder that night, an unnamed file after 14 nights, a vanished hub after 30), refuses a site over 950 MB, and deploys it
  with GitHub Pages at `smcmurry6-source.github.io/study-hubs-audio/`. Tested on a stand-in remote and once for real (a
  made-up Review of Systems upload, folded in and pruned at once since the hub is off). Waits on Sam making it public and
  Pages' source "GitHub Actions". **Here:** `tools/audio/` (`site.mjs`, `push.mjs`, `check.mjs` in "Check hubs"); a hub's
  `content/audio.json` names its recordings by their content's hash with the text hash each was spoken from; the build
  writes `notes.json`'s `rec` and `recBase` (replacing `hyAudio` and `guideAudio`) with only the recordings that match
  today's text, for every level (As taught and Plain English are now checked too), and `core.json`'s `podcast.src`;
  `widget/hub.js` (`recURL`) and `widget/guide.js` play only those, and Timmy Time only with a `src`; `widget/v3.js`'s
  Listen events drop the hash from the file name; the smoke lint checks the manifest against the text; After merge
  registers an episode only once it has a `src`. Nothing changes for students today (no hub has recordings). How:
  [publish-recordings](vault/how-to/publish-recordings.md).
- **2026-12-01 (Review of Systems' figures refined, Claude Code, #601)** — Sam: "Use textbooks and outside sources to refine all images and
  figures for accuracy". All 14 figures (#594) were checked against Gray's, Netter's, White and Pharoah's, Wheeler's and other
  sources (dentalcare's radiography courses, Radiopaedia, CBCT and dry-skull studies, cephalometric norms), each build file's header
  now citing what it settled, and 13 were redrawn where they were off. **`hnItf` redone to scale**: the foramen ovale medial to the
  articular eminence, about a centimeter in front of the condyle (it was 3 cm ahead), an adult mandible (ramus about 60 mm, gonial
  angle about 120°, the condyle in a fossa with its eminence and postglenoid process), the nerve to the mylohyoid down and forward
  below the canal (it ran backward), the chorda joining the lingual about 2 cm below the base, the auriculotemporal's roots
  around the middle meningeal artery, the mental foramen under P2, the masseteric nerve dropped (unlettered, it crowded V3's
  start). **`hnSkullBase`**: the petrous ridge turned back to the transverse-sigmoid turn, the meatus behind it, the jugular
  foramen at the groove's end, the ovale smaller. **`hnTrigeminal`**: the great auricular takes the lower ear and lobe, V3 the
  tragus and front of the helix, V3 stops at the jaw's border, V2/V3 part at the mouth's corner. **`hnNeck`**: the anterior
  digastric reaches the jaw; the digastric and omohyoid drawn under the SCM. **Then redrawn for looks** (Sam: "they still just do
  not look very good... the cranial base... better visualization of the nerves other than a circle blob... the triangles of the
  neck look really bad too... hard to orient yourself"): `hnSkullBase` now draws the cranial nerves cut where they left the brain
  and running into their openings (I to XII, the trigeminal ganglion with V1-V3, the chiasm), the carotid, vertebral and middle
  meningeal arteries, the sinuses in their grooves and the bone's depth; above a question's stem those contents are hidden
  (`rsf-contents`, so a nerve count can't answer hn-skull-52/-53), the notes and the explanation show them. `hnNeck` is a whole
  left-side head and neck (the face, the ear, the V3 figure's mandible with its teeth, down to the clavicle), the muscles with
  their fibers and the triangles' floors. The kit gained `tube()` (nerves and vessels as shaded tubes with cut ends) and skin,
  cartilage and bone-depth colors. The three profile views now say "Left side" (a face to the left shows the left side; they
  said right). **Then the neck's bones** (Sam: "still looks wonky. Particularly the shape and positioning of the bones"): the
  clavicle shorter and S-curved, its sternal end on the manubrium, ending at the acromion and the scapula's spine over the
  shoulder (the trapezius's front edge on its lateral third, its fibers down that edge); the hyoid's body, greater and lesser
  horns; the mastoid behind the ear; the skull drawn faintly (`--rsf-ghost`), so the condyle sits in its fossa under the
  zygomatic arch; the upper teeth in a Class I occlusion; the larynx's cartilages and the trachea under the straps. **Films**: the incisive foramen between the apices
  and the film 41 mm long (`rdMaxAnt`); the zygomatic U over M1-M2, the zygoma's border running back from it, the hamulus apart
  from the tuberosity (`rdMaxMolar`); a 2.3 mm canal and a 3 mm mental foramen (`rdMand`); the cone cut at a round PID's 70 mm
  (`rdErrors`); the palate, air band and ghosting on the panoramics (`rdPano`). **Teeth**: in `widget/teeth.js` (shared: it
  rebuilt `tools/preview/design/art.js`; `tools/ci/cases.js` passes) the mandibular first molar's buccal grooves and the
  maxillary molar's buccal notch moved (`daAngle`'s Class II/III shifts now read them); the anomalies' molar roots and canals
  widened, the dens fold lowered; the occlusal crowns' cusp tips and grooves (`daOcclusal`); the primary arch drawn larger,
  said in the caption (`daNumbering`). Text: `rd-anatomy-53`'s stem says "the first and second molars' roots", `rd-anatomy-55`'s
  why-line "between the premolar apices" (the notes: "below or between the premolars"); ids and keys unchanged. Where a source
  disagrees with the notes the figure follows the notes (the panoramic condyle signs, Sam's call on the inbox).
- **2026-12-01 (Lessons refresh, Claude Code)** — Two days before Review of Systems' Mock 1. **Review of Systems, wording only, no key,
  choice or id changed** (so the class's picks need no data fix): `f2-virology-25`'s stem (report #88) now asks "Which statement about
  human papillomavirus (HPV) is true?" (it named the vaccine when two of its four statements are about HPV's types); `da-posterior-02`'s
  explanation ranks the three maxillary molar roots and names the distobuccal (the favorite wrong answer) instead of citing "one student
  answer key"; `eb-ask-04`'s why lines say "the order taught" for "the class guide lists" (the pattern #584 cleaned up in three
  Dental Anatomy explanations). `LESSONS.md` refreshed (the class's Monday, the 52 fixed keys still holding, the bank-order lean back
  with 19 newcomers, still no mock taken, the game economy with 112 new pieces); two inbox lines: the notes' own tables aren't read by
  search or "Open this in the notes" and have no Cover the answers (Sam's call), and a plain question beside `hn-itf-15`.
- **2026-12-01 (The new-idea notice, Claude Code, #598, `migration_v107.sql` applied)** — Sam: "If someone posts a new idea on the
  idea board, it should send a notice to every user the first time that they come back ... show the idea, and also a button
  to jump to the idea board. Have the pop up match current styles." **The server** (`migration_v107.sql`, applied at 14:34 UTC through the connector
  just before the merge, md5-checked before and after, in `supabase/schema.sql`): `sh_ideas_new(p_visitor)`, a helper anon can't run, lists the newest three ideas of the
  last 14 days on the board (not hidden, not a starter, not shipped or not being built) that someone else posted (linked
  devices are the poster), and `get_widget_bootstrap_v2` carries it as `ideas_new` (v94's body, one key added); no new call,
  nothing written. **The pop-up** is the notice card every page already has (`widget/replies.js`), after the replies and
  notices, **in the middle of the screen over a dimmed page** when it has a new idea (Sam, on the first screenshots: "Id
  rather it be centered on screen"; a modal then: the focus goes in and Tab stays in, a tap on the dimmed page closes it;
  replies and notices alone stay bottom-right): the board's bulb on its sunny disc, "New on the idea board", the idea drawn as the board's pinned note in its
  kind's color (`shIdeas.note()`, new in `widget/ideas.js`, styles in `widget/ideas.css`), "1 of n" when there are more,
  **Got it** / Next and **See the idea board**, which opens the board's New tab on every hub's ideas with that idea lit (a
  gold ring that fades) and focused: the dashboard's `#ideas` (`shIdeas.show()`), or a hub's `#more/ideas` (the board opens
  on it when it mounts; `window.shLoadIdeas` in `widget/hub.js` shares the hub's one fetch). Once per device: `sh_idea_seen`
  on the device; a device's first look only notes what's there, so it's for coming back after an idea is posted (a new
  device, cleared data or a private window gets none, nor do the performance and accessibility runs). Not in the Inbox. On a
  hub the pop-up fetches the board's drawings (`widget/hub-art/board.js`, 5 KB) only when it has an idea to show; `ideas.js`
  is already in `rest.bundle.js`. The dashboard's check-in or survey, which waits for this pop-up, waits for the next visit
  after someone goes to the board from it (`shReplies.toBoard`, `widget/dash.js`). Board fix on the way: its drawings
  arriving no longer redraw a board that already has them (`wantArt`). Counts `ideas:popup` and `ideas:popup-board`
  ([event-taxonomy](vault/reference/event-taxonomy.md)). Tests: `tools/release/xp.js` (ideas_new: newest first, not your
  own or a linked device's, not hidden, not being built, not past 14 days, no ids; the bootstrap's key list), the RLS
  expectations (`sh_ideas_new` in `anonNoRun`), `tools/ci/smoke.js` (`ideaNoticeCheck`: first look, the pop-up, escaping,
  fixed button names, the jump on the dashboard and on a hub, the next visit), the preview's made-up `ideas_new`. Bundles
  rebuilt, `sw.js` `sh-v88` (#594 took v87), the About page's Idea board entry and Ask Timmy's site help.
- **2026-12-01 (a bug hunt: the mock's 200 answers at once, and two small ones, Claude Code, #597)** — Sam: "Go bug hunting and fix
  what you find". Looked at: the live database's logs for a day (no errors from pages), every route of Review of Systems and
  the dashboard in a scripted browser, the clock walked through both mocks, the archiving and the new year, the 200-question
  mock sat end to end, the exam-eve boss's page code against a faked server (it had no browser test), the answer keys on the
  server against the content (1,454, identical) and tomorrow's Midnight Plaque (seeded, its job running).
  **BUG-207, the one that matters:** handing in the 200-question mock sent 200 `record_answer_v2` calls at the same moment.
  The server saves one person's answers one after another and stops a call after 3 s; the earlier hubs' mocks (89 answers at
  most) just fit, and nobody had opened this one yet. `widget/v3.js` now keeps at most six of a session's answers on their
  way (`sessionPump`); the unsent ones go to the answer line, and so onto the device, when the page is hidden, and a finish
  held on a hidden page is kept with them. `tools/ci/quiet.js` `mockBurst()` checks both. **BUG-208:** every lecture opened
  in Review of Systems asked for a `content/figures.js` and `figures.css` it didn't have. #594 gave the hub figures while
  this waited to merge, which ends it there; what stays is for the next hub without any: `figures: false` in its `SH_HUB`
  (`widget/hub.js`), and `node tools/ci/syntax.js` fails a hub whose setting and files disagree (**a new hub without
  figures needs the line**: [build-a-hub](vault/how-to/build-a-hub.md)). **BUG-209:** at the Midnight Plaque's last HP, each right answer put
  off the page's "has it fallen?" ask (`widget/eggs.js`). Nothing students would notice, so no changelog line. Left on the
  inbox: read how the first real 200-question mocks arrived.
- **2026-12-01 (Review of Systems: figures, Claude Code, #594)** — The backlog's package "pictures for an exam 'with images & patient boxes'" (the site evaluation's "No picture anywhere"). Sam's yes to figures for this hub, then "Build" for each candidate in the diagram review ([decisions](vault/decisions.md)). 14 still SVGs (5 Radiology, 4 Dental Anatomy, 5 Head & Neck) with lettered parts and a key, and 34 picture questions, built by `tools/figures/review-of-systems/` into `content/figures.js` and `figures.css` (`build.mjs`, `--check` in "Check hubs", `--preview` and `shoot.mjs` for a contact sheet): drawn films (the teeth from `widget/teeth.js`) and line drawings. `core.json`'s `figByLec` shows each under its part's notes; picture questions (`img`, ids 51 up) show it above the stem and with its key after the answer. `sw.js` (`sh-v87`): `TEXT_ONLY` became `NO_ARCADE` and `NO_FIGURES`, so the hub's figures are kept offline. The hub note says how to add one.
- **2026-12-01 (migration_v106 applied, Claude Code, #596)** — At about 09:00 UTC (3:00 am Central), through the connector in one
  call (`v106_nine_more_collections`, from the file at 426cd6a), once the site served #591's nine set files and `sw.js`
  sh-v86: none of the 72 ids there before; after, **380 catalog rows, twenty year-round collections of 8**, the new rows'
  checksum equal to the file's, `shop_items_collection_check` valid with the twenty keys, `sh_collections` listing 35
  collections (34 that pay). The nine new collections can now turn up in the shop's daily and weekly picks and the mystery
  box. Appended to `supabase/schema.sql` (after `migration_v105.sql`, applied twelve minutes earlier by its own session),
  off `supabase/pending-migrations.txt`, which lists nothing waiting now;
  [the task](vault/tasks/done/2026-11-30-nine-more-collections.md) is done.
- **2026-12-01 (migration_v105 applied, Claude Code)** — At about 08:48 UTC (2:48 am Central), in one call from the file at
  914d4b5 (#593's merge), through Supabase's Management API, which the connector uses, so the file went as committed. Before: the fourteen
  functions it replaces were md5-identical to `supabase/schema.sql`'s newest copies, and none of `rolling_hubs`, `item_state`,
  `xp_daily` or the three new functions existed. After: all seventeen bodies md5-identical to the file, the three tables with
  RLS on, no policies and no anon or authenticated access, `rolling_hubs` holding boards alone, the `visitor_links_rolling`
  trigger in place, and `sh_retention_run()`'s dry run folding 0 answers (boards isn't on the site). Nobody was answering at
  that hour. Appended to `supabase/schema.sql`, off `supabase/pending-migrations.txt`; package 3 of
  [the plan for years](vault/tasks/2026-11-22-sustainable-for-years.md) and its box in
  [the engine task](vault/tasks/2026-11-22-boards-onto-the-engine.md) ticked.
- **2026-12-01 (Timmy's shop: nine more collections, Claude Code, #591)** — Sam: "Add 9 more timmy collections. Have subagent
  do a second pass for polishing and perfecting the art" ([the task](vault/tasks/done/2026-11-30-nine-more-collections.md)).
  **Ancient Egypt, Viking fjord, South Pole, Building site, Movie night, Library, Raceway, Golf course and Tea party**
  (`COLLECTIONS` in `tools/figures/site/sets.mjs`, one pack each in `tools/figures/site/packs/`: `egypt`, `viking`, `southpole`,
  `buildsite`, `movies`, `library`, `raceway`, `golf`, `teaparty`, built into `widget/hub-art/place/<k>.js`): a Legendary
  home, an Epic scene, outfits Common / Uncommon / Rare and yard pieces Uncommon / Rare / Epic each, in the everyday
  rotation, 12,350-14,100 crowns a collection. Each pack was drawn by its own agent and then polished by a second one that
  hadn't drawn it. **The server:** `migration_v106.sql` (written as v105, renumbered when Boards T-13 took that number on
  `main`), 72 rows in `shop_items` with their `collection`, and `shop_items_collection_check` widened to the twenty keys; no
  function changes, so the Collections view (35 collections now, 34 that pay), the shop, the customizer and the mystery box
  take them as they are. Pending until the drawings are live. Tests: `tools/release/xp.js` (160 collection rows in 20
  collections), `tools/ci/smoke.js` (the nine new set files mustn't load for the desert check; Collections lists 35).
  `sw.js` sh-v86; the About page's shop and Collections entries and Ask Timmy's site help.
- **2026-11-30 (Boards T-13: the rolling answer store, Claude Code, #593)** — package 3 of the plan for years
  (`vault/tasks/2026-11-22-sustainable-for-years.md`), so boards' storage grows with people × items, not with time.
  `migration_v105.sql` (applied 2026-12-01: the entry above): `rolling_hubs` (boards), `item_state` (a row a person a
  question), `xp_daily` (a row a person a day), `sh_roll_due`/`sh_roll_fold` (the nightly job's new fold step, after the
  pack: a rolling hub's answers from Central days more than 30 back folded, with one `roll:<hub>:<id>` award row a person,
  then deleted), the `visitor_links_rolling` trigger, and fourteen readers with the folded part (`sh_answer`,
  `sh_medal_check`, `get_hub_mastery`, `sh_xp_rebuild`, `sh_xp_replay`, `first_seen`, `get_personal_stats`,
  `sh_answers_since`, `sh_insights`, `sh_exam_debriefs`, `sh_data_quality`, `timmy_begin`, `sh_pack_answers` refusing a
  rolling hub, `sh_retention_run`). For every other hub each one answers as before. `widget/v3.js` (and
  `widget/hub-rest.bundle.js`): a whole history read's `items` and `item_days` start each question's counts and spaced review,
  kept with the device's copy. Tests: `tools/release/xp.js` section 22, `tools/release/retention.js`. Docs: game-server,
  analytics-retention, the boards hub note, the About page's "What the hubs record" (and Ask Timmy's site help), the lessons
  audit's check-in query (adds `xp_daily`). Nothing changes for students until boards goes live.
- **2026-11-30 (Widget tidy-up and small bugs, Claude Code, #589)** — The package from the to-do list. **Link my devices**
  (`widget/linkask.js`, and Class stats' rank card in `widget/ranks-hub.js`) tells a call that failed (anon's 3 s, a busy spell,
  no signal) from a code the server said no to: the first says "The server was slow just now, so nothing changed. Try the
  same code again in a minute." and counts as `link:busy` / `link-ask:busy` (the whole redeem rolls back, so the code still
  works); only the second says "That code didn't work". **The old pages' parts out of the rest of the widget:**
  `widget/tour.js` 483 to 278 lines (the old single-file hub's steps and their helpers, the launcher, the mode and Compendium
  tab restore, and the question on arrival with its note at the Tour button, which only the old pages asked: Sam cut it on
  2026-11-05, so `sh_tour` / `sh_tour_hub` are no longer written; both pages' own steps and the hub's tab restore stay),
  `widget/linkask.js`'s wait for the drill dialog, `widget/clicks.js`'s `#shstat-settingspanel` root and its `state:music`
  snapshot, `widget/eggs.js`'s dock in an old hub's `header.hub-header` (the boss's band under `#hxBar` / `#hxStrip` is all
  that's left). Both tours, laptop and phone, step by step on `main` and the branch: the same titles, counts, spotlights,
  pages and end state. **Small bugs from the evaluation (#578):** `#notes/constructor` (or `toString`, `__proto__`) drew a
  "Lundefined" lecture: `widget/hub.js`'s lookups by id have no prototype now, so it opens your last lecture, like any
  unknown id; the hub search's snippet escaped first and marked after, so "gt" or "39" showed `&gt;` and `&#39;`: it marks
  the words in the text and escapes each piece (`widget/v3.js`); five dialogs that said `aria-modal` let Tab walk out
  (Link my devices and "Is this your other device?", the inbox, the name window, Timmy's checkup, the mastery medals):
  each keeps Tab and Shift+Tab on its own controls, takes focus when it opens and gives it back when it closes, and
  Timmy's checkup is named by its heading. Bundles rebuilt, `sw.js` `sh-v85` (#590 took v84), the About page's Link my devices entry and
  Ask Timmy's site help. Left, in [the inbox](vault/tasks/inbox.md): two more dialogs with the same bug (the dashboard's
  name window and Settings, Ask Timmy on a phone), focus after a tour and `#more/arcade` on a hub without one; in [the
  evaluation](vault/tasks/2026-11-27-site-evaluation.md), its other two small bugs.
- **2026-11-30 (the engine: case sets, the boards brief T-10, Claude Code, #590)** — INBDE-style case sets on the hub
  engine, **off by default**: only a hub whose `core.json` has `cases` shows them, and no hub on `main` does yet (the
  boards hub will be the first; [the task](vault/tasks/2026-11-22-boards-onto-the-engine.md)). A case is one patient box
  (`box` rows, optional `stim` figures or a drawn `pcase`) and two to six questions that carry `case`
  ([build-a-hub](vault/how-to/build-a-hub.md); `checkCases()` in `tools/hub-next/build.mjs` refuses a broken one).
  **On any card** a case's question shows the case's box and "Same patient · n of m" (`pboxHTML` in `widget/hub-bank.js`).
  **The Cases set** (`#questions/cases`, `widget/case-sets.js` + `.css`, fetched when it first opens, precached by `sw.js`,
  `VERSION` sh-v84): a list of cases, then one at a time, in order. The card is held (`hold`: a pick, no answer, no
  feedback), the pick and the card's shown wording, statement order and choice order are kept in `STATE.cases`, and Finish
  replays every pick through the one answer path (`ctx` `case`, one answered event each, nothing heard or shown before),
  then shows the score, XP and each question with its explanation. A done case's review records nothing; Do it again starts
  it fresh. On a phone the box folds to one line from question 2, and the filter panel is off while a case is open (#81's
  question 1 at 1,300 px is now at about 620). Question health leaves held cards alone and gives a case's answer the held
  card's reading time (`widget/qhealth.js`); Ask Timmy gets the case's box with the question (`withCaseBox` in
  `supabase/functions/timmy/core.js`); the section is `compendium/bank/cases` (`sh_surface`: `bank`) and the events
  `bank:case-*` ([event-taxonomy](vault/reference/event-taxonomy.md)). `tools/ci/smoke.js` walks a case (a made-up one on
  the first hub until one has its own); the About page has a Cases entry. No migration: `record_answer_v2` took `case`
  already. T-14 (the mock's case blocks) can start.
- **2026-11-30 (the question card: source chips, fixed and pinned choices, NOT/LEAST, the cue; boards T-11, Claude Code, #587)** —
  The boards engine plan's T-11 (`docs/boards/tasks/T-11.md` on `claude/boards-hub`), into `main`, off by default: a hub
  whose questions don't use the fields draws exactly as before (Review of Systems uses none). **Source chips:** a question's
  `refs` (fact ids or `https://` links) show under its explanation as chips, the source's short name and year, each a link
  that opens a new tab (the card, the mock's review, Learn and Flashcards); an element of the notes with `data-ref` gets the
  same chip, inside a `data-sh-noread` part so Listen, the highlighter and the folds read the notes as before.
  `content/facts.json` (optional, the shape `tools/build-boards.js` writes, or a plain `{ id: { name, url, date } }`) is
  fetched only when something cites a fact (`needFacts()`, `refsHTML()`, `notesRefs()` in `widget/hub.js`); a tap counts as
  `src=card` or `src=notes`, never by source. **The card's order** (`arranged()` in `widget/hub-bank.js`): `fixed: true`
  keeps the authored order, `pin: [i]` keeps those choices last; one-choice and select-all cards, the mock, Flashcards and the
  arcade's dealer (`widget/games.js`). The recorded pick is still the authored index, so the answer keys don't change
  (`tools/xp/keys.js`, tested). **NOT and LEAST** (`fmt: "not"`, `"least"`) work like EXCEPT: the bank's type filter
  files them under its EXCEPT chip ("EXCEPT / NOT / LEAST" on a hub with a LEAST question) and a stem with the word only in
  lower case gets its last one capitalized. **The cue** ("Remember it") moved from under the explanation to right under the
  verdict, after a miss only, and shows in the mock's review too. **Ask Timmy** says when the choices are in a fixed order or
  one stays last (`questionText()`, tested in `tools/timmy/test.mjs`). **New check:** `node tools/ci/card.js` (in "Check
  hubs", the desktop smoke job): a made-up hub served from memory, chips, 20 renders of the order, NOT/LEAST, the cue after a
  miss only, and Review of Systems with no `facts.json` fetched. Bundles rebuilt.
- **2026-11-30 (Boards T-08 on `main`: the reading levels' names, High yield off, Practice this section, #586, Claude Code)** —
  The boards plan's first engine brief (`docs/boards/tasks/T-08.md` on `claude/boards-hub`), into `main` and off by default
  (the plan's question 1), with T-07's shared-tool changes merged by hand (the inbox line). **Three opt-in settings, each a
  no-op without it:** `SH_HUB.notes.levels` names the reading levels and orders them, a new reader opening on the first
  (boards: Core, then Deep dive); `core.json`'s `"hy": false` turns High yield off (`tools/hub-next/build.mjs` writes no `hy`
  or `hyAudio` and refuses `likelyTopics`; the page offers no High yield button, High likelihood toggle or "Most likely
  questions"); and a notes `<section>` or h2 to h4 whose id is a question's `sec` ends with **Practice this section (n)**,
  which opens the bank on that section's questions through the panel's own filters (`STATE.ui.qsec`, a removable tag;
  `notes:practice-section`). **From T-07:** `buildFrom()` in `tools/hub-next/build.mjs` (and a hub with no taught lecture
  may have no questions), `firstHub` and the SH_EXPORT and Ask Timmy guards in `tools/ci/smoke.js`, a published hub in
  `tools/timmy/test.mjs`; `LIKELY_SKIP` and `lintBoards` stay on the boards branch (`"hy": false` replaces `LIKELY_SKIP` on
  `main`). `tools/ci/smoke.js` walks a fixture made from Review of Systems with all three on and checks the button on any
  hub that has one. Review of Systems draws the same as before (10 screens compared with `main`, the class's data stubbed,
  time and randomness pinned). Bundles rebuilt; the About page's Notes entry; Ask Timmy's site help rebuilt. Left: the
  boards side, at the branch's next merge of `main` ([the task](vault/tasks/2026-11-22-boards-onto-the-engine.md)).
- **2026-11-30 (Review of Systems: Oral Micro and Radiology deepened, Claude Code, #592)** — from `/backlog`, the site
  evaluation's "Depth follows what sources there were" ([the note](vault/tasks/2026-11-27-site-evaluation.md)). **85 new
  questions**: Oral Microbiology 40 → 85 (`om-caries-16..30`, `om-perendo-14..28`, `om-viral-13..27`) and Radiology 44 → 84
  (`rd-physics-14..23`, `rd-biosafety-12..21`, `rd-geometry-10..19`, `rd-anatomy-12..21`), mostly patient boxes with a
  why for every choice, about 40% High yield (`core.json`'s `likelyTopics`; two topics renamed for the new facts). **Four
  flawed items fixed in place** (ids and keys kept, no recount): `rd-geometry-02`, `rd-anatomy-08`, `rd-biosafety-08`,
  `om-caries-08`, and `rd-geometry-07`'s ring choice and `rd-biosafety-10`'s explanation. **Notes, cram lines and
  questions per current references:** the ADA's 2024 advice against routine thyroid collars and aprons (beside the older
  teaching), fluoride inhibits lactobacilli's enolase, EBV's ALL link out, the panoramic spine-over-rami error is too far
  forward, the coronoid moves down and forward on opening, the aiming ring and the PID; and what the new items need
  (herpetic gingivostomatitis, hairy leukoplakia, 16S sequencing, the bisecting angle's uses, the PSP leftover image, the
  tube shift, hemin). Key read: two agents, 91 items, no wrong key; one why fixed (`om-perendo-19`). Smoke, the fast
  checks and Ask Timmy's tests passed; no narration (the hub has none).
- **2026-11-30 (Review of Systems: the weak items the reads found, Claude Code, #584)** — the backlog's package from the
  site evaluation (#578) and the full read's "could be better, not wrong" (#560). 17 questions changed, no id added,
  renamed or retired. **Rewritten:** `em-prevent-09` (the hazardous attitudes, from a list with the professor's name to a
  dentist's words to name), `em-loc-05` (from how the lecture grades an HbA1c of 11.2% to what to do about it), the
  throwaway `rn-disease-09` (now bladder-outlet obstruction and both kidneys; `rn-disease-16` already asks the commonest
  stone) and `em-airway-15` (now the oxygen reserve and the 88-90% cliff, both false), `em-cardiac-17` (the highest INR by
  current guidance, over 2.5, 3.0, 3.5 and 4.5), `hn-itf-13` and `ns-sens-14` (harder distractors), and the near-duplicates
  `hn-skull-09` (now the accessory nerve; `ns-anat-13` keeps the uvula) and `da-tmj-16` (now toothbrush abrasion;
  `da-anomalies-11` keeps bulimia erosion). **Explanations:** `da-numbering-08`, `-15` and `da-anomalies-12` no longer cite
  a class guide; and where the hub follows a current guideline against a lecture they now give both (`em-prevent-01`,
  `cr-bp-11`: the wait after an MI; `em-cardiac-17`, `cr-blood-01`: the INR limit; `em-airway-01`, `-02`: choking): the
  [hub note](vault/hubs/review-of-systems.md). Every changed key was read against its explanation and reasons, and the nine
  rewritten items were answered cold by a second reader (no key changed from it; two wordings did). Notes unchanged.
- **2026-11-30 (Boards T-09 on `main`: an exam with no date yet, Claude Code, #585)** — From the boards engine plan
  (`docs/boards/tasks/T-09.md` on `claude/boards-hub`), shared code, off by default: no hub on the site changes. An exam in
  `core.json`'s `exams` without `date`, with the hub's `examNote` ("INBDE ~Aug 2028"), shows the note and "Dates aren't
  announced yet" on Home's card in place of the countdown, with no date line, timer, check-in or exam-eve cap (`widget/v3.js`'s
  spaced review and `widget/study-modes.js` already skipped an undated exam), and the notes' exam line reads the note.
  Home leaves the Course timeline out when `core.json` has no `courseDates`, and its progress takes the row
  (`.home .lecs.is-wide`). The dashboard: a hub in `hubs.js` with `"exams": []` and `examNote` has the note on its tab and on
  its card, where "No exam ahead in this hub" was (`widget/dash.js`, `.dx-count-note`); a hub whose exams are all undated no
  longer reads "Exams finished". `widget/archive.js` already never archived it: `tools/ci/archive.js` now tests both shapes
  through 2029. The smoke test has a check of its own ("an exam with no date yet"): the first hub with its exam's date taken
  out, on desktop and phone, then the dashboard. Review of Systems looks the same. Bundles rebuilt.
- **2026-11-29 (migration_v104 applied, Claude Code)** — At about 11:53 UTC (5:53 am Central), through the connector in one call,
  from the file at dc97e59, once the site served #581's five set files and `sw.js` sh-v83, so no daily pick shows a piece before
  its drawing. None of the 40 ids were there before; after, 308 catalog rows, eleven collections of 8 (12,670-14,020 crowns for
  the five new ones), `shop_items_collection_check` valid with the eleven keys, and `sh_collections` lists 26 collections, 25
  that pay, for a made-up visitor id. Appended to `supabase/schema.sql`, off `supabase/pending-migrations.txt`; [the
  task](vault/tasks/done/2026-11-29-five-more-collections.md) done.
- **2026-11-29 (Timmy's shop: five more collections, Claude Code, #581)** — Sam: "Lets make 5 more collections for timmy"
  ([the task](vault/tasks/done/2026-11-29-five-more-collections.md)). **Railroad, Safari, Rainforest, Toyland and Ballpark**
  (`COLLECTIONS` in `tools/figures/site/sets.mjs`, one pack each in `tools/figures/site/packs/`, built into
  `widget/hub-art/place/<k>.js`, fetched only where a place shows one), eight pieces each like the first six, in the everyday
  rotation, 12,670-14,020 crowns a collection. **The server:** `migration_v104.sql`, 40 rows in `shop_items` with their
  `collection`, and `shop_items_collection_check` widened to the eleven keys; no function changes, so the Collections view
  (26 collections now, 25 that pay), the shop, the customizer and the mystery box take them as they are. Applied after the
  merge, once the drawings were live (the entry above). Tests: `tools/release/xp.js` (88 collection rows in 11 collections), `tools/ci/smoke.js` (the five new
  set files mustn't load for the desert check). `sw.js` sh-v83; the About page's shop and Collections entries and Ask Timmy's
  site help. **The art:** each pack drawn by its own agent, then a second agent's polish pass over all five (Sam: "have a
  second agent go over all the art to polish and refine"): the stilt house's roof lost its stray line (Sam: "The rainforest hut
  roof looks wonky"; the top outline ran across both front faces and a vine carried the hip line down the wall), the depot's
  front gable is one slope, the rocking horse has a proper head, the popcorn reads as kernels, the macaws' tails taper, the
  waterfalls' lips run into the water, the stilt house takes a snow cap, and the outfits' sharp ink corners are rounded.
- **2026-11-28 (Lessons refresh, Claude Code)** — Read 5 to 6:30 pm Central (the Saturday after Thanksgiving), five days before
  Review of Systems' Mock 1. **The 52 keys fixed on 11-24 held** (first tries since 11-26 52% of 111, Head & Neck's other items 55%);
  `hn-neck-10`'s notes fix has too few first tries to read. Every hard item and question-health flag was read against the notes: all
  keys hold. **Review of Systems: one fix, from report #87.** `et-ada-16` ("Each of the following is unethical under the veracity
  section of the ADA Code EXCEPT:") read as asking for the unethical choice, and its key gave itself away ("in ads that are not false
  or misleading"): the stem now ends "EXCEPT one. Which one is allowed?", the key is plain truthful advertising, and the explanation
  and the key's why say why the other three are unethical. No choice changed meaning, so the class's picks stay right; no notes
  changed (nothing to narrate). `LESSONS.md`: Live signals rewritten (the bank overtook the notes; the systems courses still barely
  practiced; nobody has opened the mock; the economy); two standing points (the bank leads from about five days out; an EXCEPT over a
  negative reads backwards). Inbox: report #87's reply after the merge, and Sam's call on a notice before Mock 1.
- **2026-11-27 (the week-after reads, and a table cell as a quote, #576, Claude Code)** — Three to-dos. (1) What
  `migration_v85`'s part saved: 23 turns from about 15 people took it before the hubs it served came down (19 `part`, 2
  `part+full`, 2 `full`), about 1 in 10 asked again against the eval's 16 in 50, so it stays as it is
  ([ask-timmy](vault/reference/ask-timmy.md)); Review of Systems' course path had too few people to judge, so its read waits
  for the next hub (inbox). (2) BUG-193 retested: since v87 the "Is this your other device?" card was shown about once in a
  week (22 times to 8 people the two weeks before); nobody reached the new Yes screen yet (inbox). (3) Ask Timmy's quote check
  accepts the whole of one review-table cell ("≥10 cigarettes/day") in the unit cited, so such a cite stays a link
  (`quoteIn` in `supabase/functions/timmy/core.js`, tests in `tools/timmy/test.mjs`); the After merge workflow deploys it.
- **2026-11-26 (Lessons refresh, Claude Code)** — Read 6 to 8 pm Central (Thanksgiving), a week before Review of Systems'
  Mock 1. **The last audit's 52 fixed keys worked**: their first tries went 17% → 64% (154), level with the rest of the bank,
  and the "keyed wrong" reports stopped. Every hard item and question-health flag was read against the notes: all keys hold.
  **Review of Systems: one fix.** `hn-neck-10` (the great auricular nerve after a facelift) was 1 of 12 on first tries, half
  picking the auriculotemporal, because the notes gave the auricle to the auriculotemporal and only the angle of the jaw to the
  great auricular; the Head & Neck notes (As taught, Plain English, the cram line; High yield rebuilt) now say the great
  auricular covers the lower ear and earlobe and the auriculotemporal the upper front of the ear, and `hn-neck-10`'s explanation
  and why and `hn-neck-09`'s explanation name the favorite wrong answer. No choice moved, so the class's picks stay right; the
  hub has no recordings, so nothing to narrate again. `LESSONS.md`: Live signals rewritten (use, the course spread, check-ins,
  the economy); two standing points (the key fix's outcome; a clue in the stem must be in the key's notes). A line for the audit
  after Mock 1 is on [the inbox](vault/tasks/inbox.md).
- **2026-11-26 (the study-music loops deleted, #572, Claude Code)** — Sam: "Delete study music loops". The five loops in
  `widget/audio/` (cafe, lo-fi, piano, rain and waves, 9.7 MB) are gone from the site: only the old Settings panel's
  background music played them, and that came out of `widget/v3.js` in #568, so nothing students see changes (no changelog
  line). The public-repo check (`tools/release/secrets.js`) no longer allows media in `widget/audio/`; the nuke egg's
  `widget/sfx/` and `widget/vid/` (2.7 MB) stay ([no-narration-in-the-repo](vault/rules/no-narration-in-the-repo.md), fixed
  to say so). Git keeps them: `git checkout f5daf2d0 -- widget/audio`, and put `audio` back in `MEDIA_OK`. Left on the
  inbox: `widget/clicks.js`'s daily settings snapshot still records the music setting.

This list is intentionally short — it's an orientation aid, not a full
changelog (that's the Supabase `changelog` table / dashboard "What's New"
box) or a per-hub history (that's each hub's own manifest doc, kept in its
Claude Project).

## Why this file exists

Sam runs one Claude Project per hub plus a separate "hub index" Project for
cross-hub/UI work. A change made in the index Project (e.g. adding the Active
Recall tab and the shared widget) can silently collide with a change made the
same week in a single hub's own Project (e.g. mining a new lecture transcript
into Hepatobiliary), because neither session has any way to know the other
ran. There's no mechanism to make Claude Projects "talk to each other" — the
fix is procedural: treat this repo as the single source of truth, always
re-pull before you push, and put anything cross-hub here or in `widget/`
instead of copy-pasted into individual hubs.

Since 2026-11-03 the same fix covers knowledge, not just code: rules, decisions, hub notes and tasks live in
`vault/` as linked notes any agent can read and write back to (`vault/rules/repo-is-the-vault.md`).
