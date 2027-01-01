---
type: reference
tags: [analytics, supabase, widget]
---

# Event taxonomy: what the hubs record, and how it's named

Every analytics row the site writes, where it comes from, what one row means and how its names are built. Part of the
[analytics governance](analytics-governance.md) layer. The schema itself lives in `supabase/schema.sql` and the
`migration_v*.sql` files (code is the home of column lists); this note explains them. Who may see what is in
[learner-data-privacy](../rules/learner-data-privacy.md); how long rows are kept is in [analytics-retention](analytics-retention.md).

## Identity and time (read this first)

- **`visitor_id`**: a random UUID (36 characters) the widget makes on first visit and keeps in `localStorage`
  (`sh_visitor_id`, `getVisitorId()` in `widget/v3.js`), shared by every hub and the dashboard on the same browser. No
  account, email, IP or device detail is stored with it. **A "person" in every number is a browser**: a phone and a
  laptop are two people until "Link my devices" (`redeem_link_code`) moves the second id's rows onto the first and records
  the pair in `visitor_links` (18 links by 2026-11-04, out of 285 ids). Clearing site data makes a new id.
- **`visit_id`**: a random UUID per page load (`VISIT_ID` in `widget/v3.js`).
- **Display names** (`visitor_names`) are optional, chosen by the student, shown on leaderboards. Never join them to
  analytics in anything written down ([learner-data-privacy](../rules/learner-data-privacy.md)).
- **Timestamps** (`*_at`) are UTC `timestamptz`. **`day` columns are Central-time dates** (`America/Chicago`), written by
  the database. Convert `*_at` the same way before grouping by day.
- **One activity ping = 25 seconds of active time**: sent while the tab is visible and someone has touched it in the
  last 15 minutes (the idle rule, from 2026-09-25; Listen and Timmy Time keep it awake). Minutes = pings × 25 / 60.
  **From 2026-11-18, also while narration or a Timmy Time episode plays with the tab hidden or the phone locked**
  (Sam's call), measured by the audio's own clock (how far it played, at its speed), so a late timer can't add time
  nobody heard. Those pings can arrive in a burst when the page wakes up, stamped with the time they were sent, so an
  hour's total can shift by a few minutes into the next hour. Before that date, listening with the screen off counted
  nothing.
- **Automated browsers send nothing** (`navigator.webdriver`: Playwright, Puppeteer) from 2026-10-15; before that, test
  runs against the live site inflated people and bounce counts.
- **Writes never fail loudly**: every `record_*` function swallows errors so a student never sees analytics break. The
  price is that broken tracking is silent; the "Tracking alive" check in [analytics-data-quality](analytics-data-quality.md)
  catches it.

## Tables

Grain = what one row is. "Visitor" = the row carries a `visitor_id` (pseudonymous, never leaves the database; see the
privacy rule). Written by = the RPC and the client file that calls it.
**Since 2026-12-01 the five click and event tables** (`ui_clicks`, `ui_click_reach`, `ui_click_reach_daily`, `feature_events`,
`feature_daily`) **are on the analytics database, study-hubs-2**, with the same columns, writers and windows; the page sends
them there itself, and the class database's `record_clicks` and `record_events` pass on what older cached pages send
([analytics-database](analytics-database.md)). Everything else here is on the class's database.

### Time and navigation

| Table | Grain | Visitor | Written by | Since | Notes |
|---|---|---|---|---|---|
| `activity_pings` | one 25 s ping: visitor, visit, hub, section | yes | `record_activity_pings` (a page's pings together, once a minute, each at the time it was counted; `migration_v77.sql`, 2026-11-19) and `record_activity_ping` (one a call: older cached pages and the old single-file hubs), `widget/v3.js` | 2026-09-12 | Raw, **kept 3 days** since 2026-11-18, 30 before ([analytics-retention](analytics-retention.md)); read only for the last few minutes (Live), the data-quality checks and a repair after an outage. `section` is `<mode>/<sub-view>` (below); `hepatobiliary` and `gi-exam1` sent none |
| `activity_hourly` | visitor × hub × section × hour, `n` pings | yes | trigger on `activity_pings` (v45) | 2026-09-12 (rebuilt from all pings in v45) | What the admin RPCs and `sh_insights()` read. The source of time for everything else since migration_v52 (recap, retro, lessons audit); a retention delete keeps it, an ordinary ping delete rebuilds it. Since migration_v68 it also pays 100 Shiny Gold Crowns an hour (`sh_time_crowns`, at most 144 pings a clock hour) |
| `activity_visits` | one visit: first and last ping | yes | same trigger | same | Visit length for `get_visitor_summary` |
| `presence_hourly` | hub × hour of day, ping count | no | `record_presence_ping` | early | "Who's studying now" on the dashboard |
| `mode_stats` | hub × mode, opens | no | `record_mode_open` | early | All-time counter, no date: can't be split by period |
| `ui_clicks` | day × hub × section × target, `clicks` | no | `record_clicks`, `widget/clicks.js` | 2026-09-25 | Batched once a minute; max 80 targets a batch. Since `migration_v82` (2026-11-19) a hub's clicks, events and question health's rows go in one `record_analytics` call, which hands each to its own function: the same rows (the dashboard's clicks and events too, since 2026-11-19: `widget/dash.js` hands `widget/clicks.js` a client that joins them) |
| `ui_click_reach` | day × hub × target × visitor | yes | same | 2026-09-25 | Distinct people per button per day; kept 30 days (90 until `migration_v95`), then rolled into `ui_click_reach_daily` |
| `ui_click_reach_daily` | day × hub × target: `people` | no | `sh_retention_run` (v95) | rows older than 30 days | `ui_click_reach` after 30 days; `people` is the distinct ids that day |
| `feature_events` | day × hub × kind × visitor, `n` summed | yes | `record_events`, `window.shTrack` in `widget/clicks.js` | 2026-10-20 | Kept 60 days (180 until `migration_v95`), then collapsed into `feature_daily`. `hub` is a page: a hub id, `dashboard` or `about`. Kinds below |
| `feature_daily` | day × hub × kind: `people`, `n` | no | `sh_retention_run` (v52) | rows older than 60 days (180 until v95) | `feature_events` after 60 days; `people` is the distinct ids that day |
| `search_terms` | day × hub × term, searches, last hit count | no | `record_search`, `widget/v3.js` | 2026-09-29 | The widget's Search only; terms trimmed to 3-60 characters, no visitor |

**Not a table: who has a hub open** (Supabase Realtime presence, channel `presence:<hub>`, `widget/v3.js`). While a hub
tab is open it is in its hub's channel under a random key made for that page load, with the time it joined and, since
2026-11-11, **`fit`: what that browser's Timmy is wearing** (`shPet.fit()` in `widget/pet.js`: `<holiday>:<outfit>`, such
as `thanksgiving:turkey`; after the shop's release, the equipped outfit's id; empty with no outfit, Timmy off or Focus
mode). No visitor id, no name, nothing typed. It is never stored: it is gone when the tab closes. The dashboard only
listens (the count in the top bar; on the new dashboard, a Timmy at a desk for each person, in that outfit) and treats
`fit` as a lookup key from a fixed list, never as markup. `presence_hourly` above is the stored, id-free count.
So the new dashboard can put a "You" plate on your own Timmy's desk, a hub tab also keeps its own random key **in that
browser only** (`localStorage` `sh_presence_mine`, `rememberMine()` in `widget/v3.js`: taken out when the tab closes, at
most 8 kept, none older than two days). It isn't sent anywhere it didn't already go, and it means nothing on another
device: nobody can tell which Timmy is anyone else's.

**Not a table either: Studying now** (`get_studying_now`, migration_v99, [game-server](game-server.md)). It reads the
stored study pings (`activity_pings`, the last 3 minutes) and shows classmates, under the names they picked for the boards
(never the generated one), as studying right now, with their rank and medals and a visit key: never which hub, how long,
an id or a time. That is the one place a name meets activity on a page, and only "right now" (the Study streaks board,
which showed study days under a name, gave its place to the Crowns board the same day); nothing new is stored, and anything written down still never joins a name to
analytics ([learner-data-privacy](../rules/learner-data-privacy.md)).

### Questions

| Table | Grain | Visitor | Written by | Since | Notes |
|---|---|---|---|---|---|
| `question_stats` | hub × qid, attempts and correct | no | `record_answer`, `widget/v3.js` on the hub's answered event | 2026-09-08 | Every try counts, retries included. Public read (class accuracy on each question) |
| `question_choices` | hub × qid × choice index, picks, and the version of the question's choices (`v`, migration_v66) | no | `record_choice` / `record_choices` | v21-v28 | Index is the **authored** order (0 = the key), not the shuffled one. Select-alls one row per ticked option (perio from 10-01, Occlusion-engine hubs from 11-04). Holds only the **current** version of each question's choices (`question_keys.cv`, worked out by `tools/xp/keys.js`): when an edit changes a choice, their order or the key, the old counts move to `question_choices_past` and the percentages start again. Hubs without answer keys (old single-file pages) have no versions (`v` = '') |
| `question_choices_past` | hub × qid × version × choice index, picks, when they moved | no | `admin_load_question_keys` and `record_choice` through `sh_choices_to` (migration_v66) | 2026-11-18 | The picks of a question's earlier choices, kept, never shown; they come back if an edit is undone. `before`: picks counted before versions existed on a question whose choices had changed since its content JSON shipped (`tools/xp/choice-history.js`). Closed to the public |
| `personal_answers` | one answer: visitor, hub, qid, correct, time | yes | `record_personal_answer` | 2026-09-08 | Feeds XP (`xp_seen`/`xp_days` triggers), progress sync, retries and spacing. Deleting rows lowers XP and ranks |
| `correct_streaks` | visitor, current and best run | yes | `record_correct_streak` | early | The streak flame and record |
| `mock_scores` | one finished mock: visitor, hub, correct, total | yes | `record_mock_score`, `widget/ranks.js` | 2026-09-28 | One a minute at most |
| `question_pins` | visitor × hub × qid, pinned, device time | yes | `set_pins`, `widget/v3.js` | 2026-11-02 (v46) | Sync, not analytics; `pin:add` events count use |
| `question_events` | one answer or one unanswered read: visitor, visit, hub, qid, version, context, which try, previous result and gap, choice, active ms before answering and on the explanation, taps in it, and since 2026-11-18 (v66) `w`, the A/B version shown (0 = A, the original; 1 = B, `content/variants.json`; null on a hub without versions) | yes | `record_qh`, `widget/qhealth.js` (batched) | 2026-11-04 (v50) | Question health ([question-health](question-health.md)). A `view` row is a card read 3 s or more and left unanswered. Mock answers carry no timing |
| `question_feedback` | visitor × hub × qid: thumbs up/down and a fixed reason | yes | `qh_vote`, "Good question?" under the explanation | 2026-11-04 (v50) | One vote per person per question; reasons are a fixed list, never free text |
| `question_versions` | hub × qid × version fingerprint, type, choice count, key | no | `record_qh` | 2026-11-04 (v50) | An edited question gets a new version, so its numbers start fresh |
| `question_reviews` | hub × qid: Sam's call (ok, fix, fixed), the flags it covered, a note | no | `admin_review_question`, admin page | 2026-11-04 (v50) | Metadata only; never changes a question |

### Student voice

| Table | Grain | Visitor | Written by | Notes |
|---|---|---|---|---|
| `question_flags` | one report, free text | yes (from v25; removed 120 days after the reply) | Report button (widget) | Reply goes back to the sender ([reply-to-reports](../how-to/reply-to-reports.md)) |
| `hub_suggestions` | one suggestion, free text | yes (from v25; removed 120 days after the reply) | Suggest (widget) | Same |
| `exam_debriefs` | one check-in: hub, exam ('YYYY-MM-DD label'), answers json | yes (`anon-<row id>` after a year) | `submit_exam_debrief`, `index.html` | `answers`: `ready` 1-5, `went`, `match` (choices) and `missed` (free text), plus an exam's `extraQs`: a 1-5 rating (a number, or `"none"` from its "didn't use it" button), a choice (text) or a tick-any list (an array of the option texts); PCD Implants Exam 1 adds `pbox_better` (the new drawn cases vs the Patient Box questions students had before: 1 worse, 3 the same, 5 better), `diagrams`, `helped` and `changes` (2026-11-06). Review of Systems' Mock 1 and Mock 2 add `video` and `guide` (how helpful the Cram Session video and its Study guide were, 1-5 or `"none"`) (2026-12-03). Up to 10 per person per exam, 90 days |
| `surveys` / `survey_responses` | survey; one response (null answers = "No thanks") | yes (answers lose it 90 days after the survey closes; "No thanks" rows go when it closes) | `submit_survey`, `index.html`, `widget/replies.js` | 169 of 190 responses by 11-04 were "No thanks" |
| `podcast_reactions` / `podcast_comments` / `podcast_comment_reports` | one like or dislike; one comment; one report | yes | `pod_react` / `pod_comment` / `pod_report_comment`, `widget/podcast.js` | Comments are public to the class under the poster's leaderboard name |

### Game layer and identity (not analytics, but they hold visitor ids)

`achievements`, `arcade_scores`, `egg_events`, `nuke_launches`, `nuke_unlocks`, `exam_luck`, `xp_seen`, `xp_days`,
`visitor_names`, `visitor_links`, `link_codes`, `link_attempts`. Read them for feature use (who plays, who earns what),
never for anything about a person. `link_attempts` are kept 7 days. Content and ops: `changelog`, `site_notices`, `hub_recaps`,
`retention_runs` (what each weekly retention run removed and the database size then, v52) (no visitor ids).

### The game layer's server (migration_v54, from the redesign's release; [game-server](game-server.md))

Not analytics either: the records that pay XP, keep what students own and run the idea board. Read them for totals over 5 or
more people, never for anything about a person.

| Table | Grain | Visitor | Written by | Notes |
|---|---|---|---|---|
| `question_keys` | hub × qid × version: kind, answer, counted, retired | no | `admin_load_question_keys` (`tools/xp/keys.js`) | The bank's keys, so the server grades answers |
| `answer_xp` | one v2 answer: its request id, context, mock or game session, kind, the result sent back | via `personal_answers` | `record_answer_v2` | One row per `personal_answers` row the new pages write; deleted with it |
| `xp_awards` | visitor × award key: source, hub, base and paid XP, time, Central day | yes | `record_answer_v2`, `xp_session_finish`, `pod_minute_v2`, `admin_resolve_report_v2`, `submit_survey(_v2)`, `submit_exam_debrief(_v2)` | The XP ledger. Sources: `answer`, `goal20`, `fix`, `mock`, `medal`, `pod-min`, `pod-done`, `arcade`, `report`, `card`, `survey`, `checkin` (migration_v60: one per survey and per hub's exam check-in), and the prizes of migration_v68 (`name`, `ring`, `boss`, `streak`, `row`, `nuke`, `alltime`, `notes`, `trophy`, `visit`, `game`, `record`; written by `set_display_name(_v2)`, `claim_ring_v2`, `claim_boss_v2`, `notes_done_v2`, `claim_visit_v2`, `claim_trophies_v2`, `launch_nuke_v2` and the calls above; [game-server](game-server.md)) |
| `xp_boosts` | visitor × boost: source (`medal`, `shop`), 2x, start and end | yes | medals, `buy_item` | Double XP |
| `xp_sessions` | one mock or arcade game: visitor, hub, game, start and finish | yes | `xp_session_start` / `xp_session_finish` | Lets a mock's answers arrive together, and times a game |
| `game_baseline` | visitor: XP and badges at the switch | yes | the migration, once | Why no medal or trophy from before the switch pays twice |
| `game_config` | one row: the switch time | no | the migration | |
| `podcast_episodes` | hub × episode: length in seconds | no | `admin_set_podcast_episode` | How many minutes an episode pays |
| `report_outcomes` | report or suggestion × outcome (`fixed`, `no-change`) | no (the report has it) | `admin_resolve_report_v2` | "Fixed" pays the sender +100 |
| `shop_items` | one item: kind, rarity, price, season, slot, HP or boost | no | the migration, `admin_upsert_shop_item` | The catalog |
| `pet_purchases` | one purchase: visitor, item, price, request id, Central day, HP | yes | `buy_item`, `open_mystery_box` (migration_v99: kind `box`, the piece it gave as the item) | Spending, snacks' HP, boosts bought, boxes opened |
| `pet_inventory` / `pet_equipped` | visitor × item; visitor × slot | yes | `buy_item`, `equip_item` | What Timmy has, wears and where his things stand |
| `costume_log` | visitor × rare costume: first day seen | yes | `record_costume_sighting` | The "you" panel's costume log |
| `ideas` | one idea: visitor (none for starters), leaderboard name, title, body, hub, category, source, status, hidden | yes | `post_idea`, `admin_post_starter_idea` | **Public to the class under the poster's name** (no id is ever sent back). `source`: `board`, `suggest`, `checkin`, `starter` (an idea Ask Timmy drafted is posted as `board`, with the student's tap; `ask:offer=idea-posted` counts them). An author's delete (`delete_my_idea`) removes the row with its votes, reports and notes |
| `idea_votes` / `idea_reports` / `idea_notes` | visitor × idea: up or down; a report; a status note for the Inbox | yes | `vote_idea`, `report_idea`, `admin_set_idea` | Three reports hide an idea |
| `xp_runs` | visitor: the current run of paying right answers, its id, answers since the last nuke, a nuke ready to launch | yes | `record_answer_v2` (migration_v68) | Pays the in-a-row, nuke and all-time prizes; one row a visitor, overwritten |
| `game_records` | one class record (`run`): the value, its holder, the run's id, the time | yes (the holder) | `record_answer_v2` (migration_v68) | Seeded from `correct_streaks`; the holder never leaves the database |
| `notes_reads` | one lecture opened to read: visitor, hub, lecture, start, finish | yes | `notes_start_v2` / `notes_done_v2` (migration_v68) | Times "read to the end" for its 50; **kept 2 days** |
| `prize_seen` | visitor × trophy kind held when migration_v68 ran | yes | the migration, once | Why trophies held before the prizes don't pay 200 |
| `crowns_board` (migration_v99) | one person's crowns on hand, XP and spending when last worked out, and when | yes | `sh_crowns_refresh` (pg_cron `sh-crowns-board`) | A cache for the Crowns board (`get_crowns_board_v2`, [game-server](game-server.md)), rebuilt from `xp_awards` and `pet_purchases`; nothing new is collected |

### Deep Pocket (Boards)

- Ordinary nights use an arcade XP session named `deep-pocket`. Each answer uses the Boards question history. Finishing submits a null score, so the regular arcade leaderboard does not receive a score.
- In migration v111, `game_saves` stores the versioned practice per visitor. Clinic visits expose a public projection. `game_gifts` records gifts. `game_weeks` and `game_week_scores` track the optional challenge separately. `game_bosses` holds the monthly boss.
- At launch, v112 adds `boards_rewards` and `boards_stamps` for Crown Harbor progress. Wait until the drawings are live.

### Learn and Flashcards (migration_v56, from the redesign's release; [game-server](game-server.md))

A flashcard's rating is not an answer: it never reaches `personal_answers`, `question_stats`, the class's picks or question
health. Learn's answers are ordinary answers (`record_answer_v2`; `answer_xp.ctx` is `learn` since `migration_v59.sql`,
2026-11-16, and `other` before it; question health's `question_events.ctx` has said `learn` all along); only its steps are here.
Learn's typed answers (2026-11-24, `migration_v102.sql`) are `answer_xp.ctx` `typed`: in `personal_answers` like any answer, but never in
`question_stats` or `question_choices`, and question health writes no row for them; the words typed never leave the page.

| Table | Grain | Visitor | Written by | Notes |
|---|---|---|---|---|
| `card_reviews` | one flashcard rating (`again`, `hard`, `good`, `easy`) or Learn step (`learn-0` to `learn-2`, `learn-reset`): visitor, hub, qid, Study ahead or not, server time and the page's time, request id, XP paid | yes | `record_card_v2`, `reset_my_learn` | So the schedule and Learn's progress follow a student to their other devices (`get_my_cards`, their own rows only). Pays `xp_awards` source `card`. Moved to the remaining id when devices link |

### Ask Timmy (migration_v55, from the redesign's release; [ask-timmy](ask-timmy.md))

Timmy's chats are stored whole, with the visitor id (Sam, 2026-11-12: "store all chat logs with timmy";
[learner-data-privacy](../rules/learner-data-privacy.md)): the one place besides search terms where what a student typed is
kept. Only the admin page reads them (behind the admin secret, with no visitor id in what it returns); a browser reads only
its own (`get_timmy_history`). Quote them only as short paraphrases, totals over 5 or more people.

| Table | Grain | Visitor | Written by | Notes |
|---|---|---|---|---|
| `timmy_chats` | one chat: visitor, hub (or `dashboard`), started, last message, count | yes | `timmy_begin` (the `timmy` Edge Function, service role) | Moved to the remaining id when devices link |
| `timmy_messages` | one message, the student's or Timmy's: the text, its kind; for a question the page context (view, lecture, paragraph, voice, the answered question's id and pick, how many lectures of progress), the exact turn sent and the request id; for an answer the JSON reply (with `gap`, the looked-up answer and its sources, when the notes didn't cover it; from 2026-11-17), the raw model output, quotes that checked and didn't, the offer and what the student did with it, a thumb, a report, the model, tokens, estimated cost, time to answer, Central `day` | via the chat | `timmy_begin`, `timmy_finish`; `timmy_thumb`, `timmy_offer`, `timmy_report` | Kinds: `answer`, `not_covered`, `quiz_declined`, `hint_declined`, `off_topic`, `support`, `refusal`, `error`. The context never holds free text beyond the question itself |
| `timmy_config` | one row: on or off, the day's cap in dollars, questions a person a day | no | the migration, `admin_timmy_config` | |
| `question_flags` (a Timmy report) | the usual report row, its note ending `— Timmy's answer <id> · <section>` | yes | `timmy_report` | The chat's Report button; the answer keeps `report_id` |

## Naming conventions

### Sections (`activity_pings.section`, `ui_clicks.section`)

`<mode>/<sub-view>`, read by the widget from the hub's `#modeSwitch [data-mode]` and its active sub-view. Hubs name the same
view differently (`compendium/bank` and `compendium/question-bank`; `compendium/notes` and `compendium/lecture-notes`;
`compendium/mock` and `compendium/mock-exam`), so **cross-hub numbers go through `sh_surface(section)`**
(`migration_v49.sql`, the one home of the mapping; replaced whole by `migration_v59.sql`), which returns one of: `notes`, `bank`,
`learn`, `cards`, `mock`, `cram`, `hints`, `weak-spots`, `recall`, `home` (incl. perio's `compendium/course-info`), `review`,
`drill`, `arcade`, `podcast`, `more`, `retired` (Atlas), `other`, `unknown` (no section). The engine (`section()` in
`widget/hub.js`) sends `compendium/learn` and `compendium/cards` while the Question Bank is studied as Learn or as
Flashcards (on any set but the mock; before 2026-11-16 they were `compendium/bank`), `compendium/drill` and
`compendium/misses` for those sets (`drill`), `more/timmy` for Timmy Time (`podcast`) and `more/<page>` for the rest of
More (`more`), `compendium/cram/sheet` for a lecture's one-page sheet (`cram`, since 2026-11-22), and `compendium/bank/cases` while the Cases set is open (`bank`, since 2026-11-30). A new mode or sub-view either uses an existing name or gets a line in
`sh_surface()` in its own migration; the data-quality check lists sections it can't place. **New hubs: use the names
`home`, `compendium/notes`, `compendium/bank`, `compendium/mock`, `compendium/hints`, `compendium/cram`,
`compendium/weak`, `review/<group>`, `arcade/<game>`, `drill/daily`, `podcast/<episode>`.**

### Click targets (`ui_clicks.target`)

Built by `nameOf()` in `widget/clicks.js`, in this order: `#<id>` (ids with 3+ digits skipped); the first `data-*`
attribute as `<name>=<value>` (numbers and question-like ids collapsed to `#`; per-question attributes such as
`data-qid` skipped, so answer choices never log one by one); a choice-like class as `.<class>`; else the visible label with
digits as `#`. Anything inside the shared widget is prefixed `widget:`. `act=*` (answer buttons) is by far the biggest
family. Because names come from markup, **renaming a `data-` attribute or id renames the metric**: keep them stable, or
note the change in the change log.

### Feature-event kinds (`feature_events.kind`)

`<family>:<detail>` or `<family>=<value>`, lowercase `[a-z0-9:=_.+-]`, at most 64 characters, sent with
`window.shTrack(kind, n)` (`n` defaults to 1; seconds for `*:secs`). One row per day, page, kind and person, `n` summed.
**Every family has a row here**; the Insights tab's data-quality card lists families first seen in the last 14 days so a
new one can't go undocumented.

| Family | Examples | `n` means | Emitted by | Since |
|---|---|---|---|---|
| `view` | `view` | page loads | `widget/clicks.js`, every page | 10-20 |
| `state` | `state:pet=dash`, `state:theme=dark` | once a day per page: a snapshot of each setting | `widget/clicks.js` `snapshot()` | 10-20 |
| `pref` | `pref:fx=off` | a setting changed | `widget/clicks.js` (`sh:pref`) | 10-20 |
| `egg` | `egg:timmy-start`, `egg:boss` | an easter egg showed itself | `widget/clicks.js` on `sh:egg-local` (`widget/eggs.js`), `widget/timmy.js` | 10-20 |
| `egg:bowling` | `egg:bowling=<clip>`: one of `panic`, `conga`, `floss`, `rocket`, `sweep`, `neighbor`, `turkey`, `spare` | a bowling clip played (after a run of first-try right answers, or a tap on the bowling lane at Timmy's place); the clip only. The run and the clips seen stay on the device (`sh_bowl_run`, `sh_bowl_today`, `sh_bowl_seen`, `sh_bowl_trophy`) and nothing else is sent; the card's close button is `data-bowl="close"`, so a click records no words | `widget/bowling.js` | with the redesign's release (written 11-13) |
| `fig-seen` / `fig` / `fig-part` / `fig-zoom` | `fig-seen:sarcomere`, `fig:attach`, `fig-zoom:clots` | a diagram half on screen once / a control moved / a part tapped / an anima figure opened in the phone Zoom view (the figure's key only), or a question's photo enlarged (`fig-zoom:photo`) | `widget/clicks.js`; `fig-zoom` `widget/hub.js` (from 11-20) | 10-20 |
| `pod` | `pod:<episode>:play`, `:q1`-`:q4` (25/50/75/95% heard), `:secs`, `:like`, `:dislike`, `:unvote`, `:comment`, `:report`, `:comments-all` | count; seconds for `:secs` | `widget/podcast.js` | 10-20 (reactions 11-04) |
| `video` | `video:play` (a chapter of a hub's video started playing), `video:part` (a chapter picked from the list), `video:sheet` (the video's Study guide page opened, 12-03) | count; never which chapter, course or answer, or how far | `widget/video.js` (the cram session, `#more/video`), `widget/cram-sheet.js` (its Study guide, `#more/video/sheet`) | 12-02 |
| `mock` | `mock:start` (a mock started), `mock:submit` (handed in); from 12-09 (idea board #12) with each start `mock:len=20` / `=50` / `=100` / `=full` / `=other` (the length picked: any other number is `other`, never the number) and `mock:from=filters` (a mock from the bank's filters rather than the exam's spread); from 12-23 the full-length exam: `mock:exam=start-full` / `=start-mini` / `=start-micro` / `=section` (a later section, each with its own `mock:start`) / `=early` (ended before the last) / `=done` / `=review` | count | `widget/hub-bank.js` (the mock's start, `#questions/mock`) | 11-04 (12-09 for `len` and `from`) |
| `tts` | `tts:start-<plain\|full\|voice>`, `tts:lec=<lecture>-<level>` (`tts:lec=guide`: a study guide's recording, which counts as `start-full`), `tts:secs`, `tts:end`; for the device's voice (a hub without recordings) `tts:secs` and `tts:end` too, and `tts:voice-error=<code>` (from 2026-11-24, BUG-199): the browser's error code for a piece that failed (`synthesis-failed`, `network`, `audio-busy`, `voice-unavailable`, `not-allowed`, `interrupted` and `canceled` when something else cut it off, never our own Pause or tap), or `no-start` (it hadn't started 7 s after it was sent) | starts; seconds heard (a recording's content seconds; the device voice's seconds spoken times its speed, so they compare); finishes; voice errors | Listen, `widget/v3.js` | 10-20 (the device voice's `secs`, `end` and `voice-error` 11-24) |
| `tour` / `tour-hub` | `:start`, `:done`, `:quit-<step>`; `:prompt` and `:decline` were the question on arrival, which only the old pages asked (out of the code 11-30) | the dashboard's and a hub's guided tour | `widget/tour.js` | 10-21 |
| `bank` | `bank:show=<chip>` (a Show chip, or a High likelihood toggle turned on: `likely`, Heme & Endo 2 `likely1`, Heme & Endo 3 `guide`), `bank:show=<toggle>-off` (from 11-06), `bank:lec-only`, `bank:type=`, `bank:src=`, `bank:order=`, `bank:search`, `bank:tag-off=`, `bank:clear`, `bank:more`, `bank:retry-shown` (a missed question put back in the list; the redesign's bank sends it again from 11-17), `bank:retry`, `bank:size=50` / `=100` / `=200` / `=all` (At a time) and `bank:page=next` / `=prev` / `=pick` / `=end` (its sets: Next, Previous, the picker, "Next 100 questions" at a set's end; from 11-15, engine hubs); `bank:sort=` (Heme & Endo only); `bank:test` ("Test me on these" beside the count, from 12-09: a mock from the filters) | Question Bank filter panel use ([rule](../rules/question-bank-filter-panel.md)), "Try it again" | each hub's bank (`track()` adds `bank:`) | 10-21 |
| `hints` | `hints:likely-practice` | "Practice these" on Exam Hints | hubs | 10-29 |
| `sheet` | `sheet:open` (a lecture's one-page sheet drawn, `#notes/<lecture>/sheet`), `sheet:hy` (its Read High yield button); `sheet:print` (its Print or save as PDF button, from `beforeprint`) was sent only on 2026-11-22, until Sam took printing out | count; never which lecture (the click target `data-sheet-open=notes` / `=cram` / `=prev` / `=next` says where it was opened from; `data-sheet=hy` its button; `data-sheet=print` only on 2026-11-22) | `widget/sheet.js` | 11-22 |
| `drill` | `drill:more=10` (and `drill:size=20` until 2026-11-25, from the old pages' drill dialog) | the Daily Drill's "more" (`#questions/drill`) | `widget/drill.js` | 10-20 |
| `pin` | `pin:add`, `pin:remove` | pinned questions | `widget/v3.js` | 11-02 |
| `bank:view` / `learn` / `cards` | `bank:view=questions` / `=learn` / `=cards` (the Question Bank's "Study as" toggle, and Learn's "Flashcards for these"), `learn:round-done`, `learn:all-mastered`, `learn:start-over`, `learn:start` / `cards:start` (the launcher's Start: a session opened over the whole screen), `learn:dont-know` ("Don't know?": the answer shown with no guess recorded), `learn:auto=on` / `=off` (the Auto-next switch), `cards:caught-up` (the "All caught up" screen drawn), `cards:new`, `cards:ahead` (Study new cards, Study ahead), `cards:swipe` (a card rated by a swipe on a phone), `learn:typed` (a typed question drawn: Learn's second step for a short answer, 2026-11-24; what was typed is never sent), `cards:undo` (a rating taken back with Undo before it was sent, 2026-11-24), `home:cards-due` (Home's "n flashcards due" row) | Learn and Flashcards; the ratings themselves are `card_reviews` rows, not events | `widget/hub-bank.js`, `widget/study-modes.js`, `widget/hub.js` (redesign only) | the release |
| `bank:case` | `bank:set=cases` (the Cases chip, as for every set), `bank:case-start`, `bank:case-continue`, `bank:case-review` (a case's button in the Cases list: Start the case, Continue, See how you did), `bank:case-again` (Do it again), `bank:case-done` (a case finished: its answers recorded) | count; never which case or how it went (the answers themselves are ordinary answers, `answer_xp.ctx` `case`, and question health's `question_events.ctx` `case`) | `widget/case-sets.js` | 11-30 (no hub on the site has cases yet: the boards hub is the first) |
| `qrate` | `qrate:up`, `qrate:down`, `qrate:undo`, `qrate:why=<reason>` (`wrong-key`, `confusing`, `not-in-notes`, `explanation`, `giveaway`, `other`, `none`) | "Good question?" taps | `widget/qhealth.js` | 11-04 |
| `hl` | `hl:y`, `hl:g` | highlights made, by color | `widget/highlight.js` | 10-20 |
| `mmap` | `mmap:open` | mind map opened | `widget/v3.js` | 10-20 |
| `notes-jump` | `:shown`, `:show`, `:none` | "Find this in the notes" offered / tapped / no match | `widget/v3.js` | 11-04 |
| `notes` | `notes:next`, `notes:report`; the redesign's engine adds `notes:prev`, `notes:level=`, `notes:mindmap`, `notes:done`, `notes:undone`, `notes:done-auto` (Notes done: the button, taking it back, reading to the end), `notes:follow=on`/`=off` (Follow along turned back on or off), `notes:follow-seek` (a tapped word moved the narration there, from 11-17), `notes:level=hy` (High yield picked), `notes:practice` / `notes:practice-likely` / `notes:practice-guide` / `notes:practice-guide-all` / `notes:practice-section` (the Practice button at the end of the notes; `-section` a notes section's Practice this section, from 11-30, a hub whose questions name sections; `-likely` from High yield, which opens the lecture's High likelihood questions; `-guide` a lecture's, `-guide-all` the whole guide's, on the study guide page, which open the bank with its On the study guide toggle on, 2026-11-20), `notes:guide` (a study guide opened, `#notes/guide`, 11-19), `notes:guide-jump` (its lecture buttons), `notes:fold` / `notes:unfold` (a topic's heading folded or opened) and `notes:fold-all` / `notes:unfold-all` (the toolbar's Collapse all and Expand all, 2026-11-20; which topics are folded stays on the device, `sh_fold:<hub>`, and is never sent) | notes navigation, Report under notes, Notes done, reading levels, the study guide, folded topics | `widget/v3.js`; `widget/hub.js` from the redesign's release | 11-03 (Notes done 11-11, Follow along and High yield 11-12) |
| `pet` | `pet:intro`, `pet:adopt-*`, `pet:no-thanks-step*`, `pet:tap-*`, `pet:checkup`, `pet:joke` | Timmy Tooth's intro and use. Everyone has Timmy since the redesign's release (no adoption), so `pet:intro`, `pet:adopt-*` and `pet:no-thanks-step*` stopped then; no new event | `widget/pet.js` | 10-20 |
| `ask` | `ask:open=<timmy\|house\|icon\|spot\|card>` (the chat opened: Timmy's "Ask me", the dashboard house's, the Ask icon on a hub, the dashboard's Ask button, Ask Timmy on a question), `ask:send` / `=question` / `=tonight` (a message sent; with a question attached; with the student's progress), `ask:starter=<tonight\|simple\|likely\|site\|exams>`, `ask:cite=<kind>` and `ask:go=<notes\|review\|cram\|hints\|home\|about\|bank\|practice\|drill\|closest\|notes-nap>` (a link in an answer opened), `ask:gap=source` (a looked-up answer's source opened, from 2026-11-17), `ask:thumb=up` / `down` / `undo`, `ask:report-open`, `ask:report` (the Report button opened, sent), `ask:offer=report-sent` / `idea-posted` / `<report\|idea>-no` (a draft sent, posted, turned down), `ask:history`, `ask:history-open`, `ask:new`, `ask:retry`, `ask:error=<slow\|offline\|bad\|error>`, `ask:nap=<limit\|cap\|off\|busy\|error>` | Ask Timmy's chat; never what anyone typed or Timmy said (the chat itself is in `timmy_messages`) | `widget/ask.js` | with the redesign's release (written 11-12) |
| `arcade` | `arcade:board:start`, `arcade:escape:win` | arcade game starts and wins | `widget/games.js` | 10-21 |
| `link` / `link-ask` | `link:code`, `link:linked`, `link:fail`, `link:busy`, `link:share`, `link:open=<settings\|you\|name\|ideas\|podcast\|stats\|rank\|survey>` (11-18: the Link my devices card opened, from beside which name button; `survey` from 11-20: the survey pop-up's "Link this device"); `link-ask:shown`/`yes`/`no`/`later`/`code`/`fail`/`busy`/`share`/`url-open`. `fail` is a code the server said no to (wrong, used or expired); `busy` (from 11-30) a call that failed (the server stopped it, a busy spell, no signal), counted as `fail` before | Link my devices; the "is this your other device?" prompt | `widget/linkask.js`, `widget/ranks-hub.js` (Class stats' rank card) | 10-21 |
| `name` | `name:set`, `name:reset` | leaderboard name changed | `index.html` (dashboard) | 10-20 |
| `news` | `news:more` (the arrows on the dashboard's What's new timeline, since 11-19); `news:open` (its one-line list opened, 11-17 to 11-19) | count; never which change was read | `widget/dash.js` | 11-17 |
| `dash` | `dash:tab=<hub id>` (a hub's tab picked on the dashboard; `soon:<id>` for a "Coming soon" tab, 2026-12-10), `dash:board=<ranks\|crowns\|now>` (a leaderboard tab picked on the dashboard; `now`, Studying now, and `crowns`, crowns on hand, from migration_v99; `streaks` until 2026-11-22, when Crowns took its place) | which board was looked at; never a row or a name | `widget/dash.js` | with the redesign's release (`now`: 11-22) |
| `ideas` | `ideas:post=board` / `=suggest` / `=checkin` (an idea posted, and from where; one Ask Timmy drafted counts as `board`), `ideas:vote`, `ideas:report`, `ideas:delete`, `ideas:tab=top` / `new` / `shipped`, `ideas:filter=hub:<hub id, all or every>`, `ideas:filter=cat:<category id or any>`, `ideas:checkin-private` (a check-in sent with the tick turned off), `ideas:popup` (the new-idea notice showed an idea, once per idea and device; from 12-01) and `ideas:popup-board` (its "See the idea board") | the idea board's use; never an idea's words, which idea or a name | `widget/ideas.js`, the check-in in `widget/dash.js`, the notice in `widget/replies.js` | with the redesign's release (written 11-12) |
| `place` | `place:open`, `place:equip:<slot>` (one of `equip_item`'s 13 slots: `outfit`, `home`, `scene`, `yard-left`, `yard-front`, `yard-corner`, `yard-side`, `yard-right`, `windows`, `porch`, `chimney`, `flag`, `paint`), `place:collections` (since 2026-11-19, migration_v75: the Collections view opened, from the place's button, the dashboard's or a hub's More), `place:pennants` (since 2026-11-22, migration_v98: the weekly pennants' view opened, from the lamp post's pennant, the place's button, the dashboard's You card or Home's Today card through the place) | Timmy's place opened; a change made in its customizer: the slot only, never which piece; the Collections view opened, never which collection. Its buttons are `data-tp="collections"` and `"coll-claim"` and the dashboard's `data-dash="collections"`, so a click never records a collection; the pennants' are `data-tp="pennants"`, the dashboard's `data-dash="pennants"` and Home's `data-tw` link, never a week (a collection's bonus is its `xp_awards` row) | `widget/place.js` | with the redesign's release (written 11-12) |
| `place:visit` | `place:visit` | someone's place opened from a row on the new dashboard's boards (visiting; from migration_v99 the Studying now tab too, and More's Studying now list on a hub, whose buttons count as `sh-now=row`), from "Visit someone random" (anyone in the class who has decorated their place, once the release's migration_v57 is applied) or by a visit's arrows (each place on a tour counts once); that a visit happened, never whose place or who visited it. The row's button is `data-dash="visit"` and the visit key stays on the row; the random button is `data-dash="visit-random"` and a visit's arrows and "Back to mine" are `data-tp="visit-prev"`, `"visit-next"`, `"visit-home"`, so a click records neither a name nor a key | `widget/place.js` (a visit's `open({ place })`), from `widget/dash.js` | with the redesign's release (written 11-13) |
| `shop` | `shop:open` (the shop drawn: a new hub's More, the dashboard's Shop button, the place's "Get more in the shop"), `shop:buy:<kind>` (a purchase went through: `outfit`, `costume`, `home`, `scene`, `yard`, `upgrade`, `snack` or `boost`; a replayed call isn't counted again), `shop:spotted` (a rare costume turned up for this visitor, once per costume), `shop:collection` (since 2026-11-19: a purchase finished a collection and the shop paid its bonus; never which one), `shop:box:<rarity>` (from migration_v99: a mystery box opened, and the rarity it gave: `common`, `uncommon`, `rare`, `epic` or `legendary`; a replayed call isn't counted again) | Timmy's shop; the kind only, never which piece or its price (what was bought is `pet_purchases`); every button carries a fixed `data-shop` name (`item`, `showcase`, `earn`, `confirm`, `cancel`, `wear`, `place`, `back`, `close`, `close-item`, and the mystery box's `box`, `box-open`, `box-again`) and the dashboard's is `data-dash="shop"`, so a click never records an item | `widget/shop.js`, `widget/hub-timmy.js`, `widget/dash.js` | with the redesign's release (written 11-12) |
| `flair` | `flair:open` | mastery flair panel | `widget/ranks.js` | 10-21 |
| `about` | `about:spoilers=on` | About page spoilers | `about/index.html` | 10-20 |

Hub `zz-test` holds three rows from a test on 10-20; every read leaves out hubs starting `zz-`.

## Adding something to track

1. Prefer what's already recorded: time (sections), clicks (any button with an id or `data-` attribute is counted) or an
   existing family. Add an event only for what a click and a ping can't show (time heard, how far, what was on screen,
   a setting's state).
2. Name it `<family>:<detail>` from the table above, or a new family with a row added here in the same PR.
3. Never put free text, a question id per student, a name or anything typed into a kind or a target
   ([learner-data-privacy](../rules/learner-data-privacy.md)).
4. Send the last step of a flow before the page moves on (LESSONS: the `link:linked` event fired just before a reload and
   never arrived; `shClicks.flush()` sends at once).
5. A new table: a migration (`record_*` security definer, fails silently, size limits on every argument), a row in this
   note and in [analytics-retention](analytics-retention.md), `supabase/schema.sql` refreshed, and the About page's
   "What the hubs record" entry if students would not expect it.

Related: [analytics-governance](analytics-governance.md) · [analytics-data-quality](analytics-data-quality.md) ·
[insights-dashboard](insights-dashboard.md) · [read-usage-data](../how-to/read-usage-data.md)
