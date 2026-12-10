# Deploy Notes, December 2026: the change log's older entries

Entries of [DEPLOY_NOTES.md](DEPLOY_NOTES.md)'s "Recent major changes" dated December 2026, moved here unchanged by
`node tools/deploy-notes/trim.mjs` once they were more than a week old, newest first. New entries go at the top of
`DEPLOY_NOTES.md`, never here. Search the whole log with `grep -n "<hub or feature>" DEPLOY_NOTES*.md`.

## Entries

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
