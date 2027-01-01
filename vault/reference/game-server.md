---
type: reference
tags: [supabase, xp, ranks, shop, visiting, idea-board, redesign, mystery-box]
---

# The game layer's server (migration_v54)

How the redesign's game layer works on the database: XP without a daily cap, server-checked answers, the three journeys,
Shiny Gold Crowns and Timmy's shop (the seasonal sets, the rank sets and throwback days included), visiting someone's place,
and the idea board. Written and tested on a throwaway copy on 2026-11-06, changed in place on 2026-11-10 for
[Sam's third round](../tasks/done/2026-11-10-redesign-timmys-place-round-3.md), and **applied
at [the release](../tasks/done/2026-11-06-redesign-release.md)**, with `migration_v55.sql` to `v58` after it (all five are in
`supabase/schema.sql`, after its "the redesign's release" marker, which `tools/release/xp.js` uses to test the moment
of the switch on made-up history). What each part should do and why:
[the journeys](../tasks/done/2026-11-06-redesign-progression-journeys.md), [the shop](../tasks/done/2026-11-06-redesign-timmy-shop.md),
[Timmy's place](../tasks/done/2026-11-06-redesign-timmys-place.md), [the idea board](../tasks/done/2026-11-06-idea-board.md). The code is
the home of the details: read `migration_v54.sql` (its sections are numbered as below).

## Crown Harbor (v112, live since the boards launch, 2027-01-01)

`claim_boards_rewards` reads the finished game save and both stores of Boards answers. It writes permanent
`boards_rewards` rows and achievements. Linking devices combines ownership and keeps the earliest earning date.
The weekly leaderboard expires, so `boards_stamps` keeps up to ten distinct completed weeks per visitor without scores.
For a full INBDE, `xp_sessions.game` groups the six numbered mock sections by start time. Each needs a matching
section size and at least one recorded answer, which can be wrong. No score cutoff. See the [reward list](../../docs/boards/game/REWARDS.md).

## Beside today's, not instead

- Today's functions keep today's rules for every page that still calls them: `record_personal_answer` (the 600-a-day cap
  included), `record_achievement`, `get_rank_profile`, `get_widget_bootstrap`, `get_pet_days`, `get_my_inbox`,
  `set_report_resolved` and the boards. The new pages call the `_v2` functions and the new ones below
  (and, since 2026-11-21, #523, no page falls back to the old ones).
- Three of today's functions are replaced with versions that do the same while the new tables are empty (`tools/release/xp.js`
  checks every total, profile, board and trophy rate before and after): `sh_xp_on_insert` (a v2 answer adds no capped answer
  XP; its award pays instead), `sh_xp_rebuild` (adds the award rows and replays the v2 answers) and `redeem_link_code` (also
  moves the new tables, then rebuilds).
- Section 0 is a fix for today's bootstrap ([BUG-049](../release/bug-log.md)). It was applied to the live project on its own
  on 2026-11-06 (Sam's OK) and was already in `supabase/schema.sql`, so at the release it changed nothing.
- **The switch** is `game_config.v2_at`, set when the migration runs. `game_baseline` keeps each visitor's XP and badges at
  that moment. **No XP back pay** (Sam, 2026-11-06): answers from before keep what they paid, and a medal reached before the
  switch earns no XP and no boost.

## Answers and XP

- **`question_keys`** (hub, id, version, kind `one` / `all` / `order` / `self`, the answer, counted, retired): loaded per hub
  with `admin_load_question_keys(secret, hub, keys, retire_missing)`. `node tools/xp/keys.js <hub>` builds the list from a hub's
  content JSON (`--sql` prints the call with the secret left out); retired ids come from `tools/question-ids/<hub>.txt`. A
  question's version is the same fingerprint `widget/qhealth.js` uses, so a page still showing an older version is graded
  against its own key; an unknown version falls back to the current one. Since migration_v66 a one-choice or select-all key
  also carries `cv`, the version of its choices (a fingerprint of the choices and the key, `choiceVersion` in
  `tools/xp/keys.js`): `record_choice` stamps the class's picks with it, and when it changes the old picks move to
  `question_choices_past`, so the percentages beside each choice start again (an edit to the stem, the explanation or a why
  keeps them). The loader's reply says how many questions' picks started again (`picks_restarted`).
- **`record_answer_v2(visitor, hub, qid, choice, picks, self, v, ctx, request, session, claim)`** replaces five calls the page
  makes today (`record_answer`, `record_choice` or `record_choices`, `record_personal_answer`, `record_correct_streak`): the
  server grades the answer from the key and records all of it, then pays. Unknown and retired ids are recorded with the
  page's own verdict (`claim`) and earn nothing.
- **What pays** (no daily cap): 10 for a question's first right answer ever, 2 for a later right one, 1 for a wrong one,
  self-graded cards a flat 2; **every right answer pays** (migration_v68, Sam 2026-11-17: "Every right answer should give
  xp"; graded from its key, a retired question's too, never past the guardrails below), and a question pays its first three
  wrong answers each Central day (a self-graded miss: its first three answers); +20
  for a day studied (as today); +30 at the day's 20th answer (the +5 for a question missed the last time before today and
  right today, "A miss fixed", was taken out by migration_v78, Sam 2026-11-19; those already paid stay); +50 for a mock with 10 or more answers (once per hub per day); +50 for an arcade game finished 20
  seconds or more after it started (once per game per day); 10 a minute of a Timmy Time episode heard for the first time
  and +100 at 90% of its minutes; +100 to the sender when Sam resolves a report as Fixed (`admin_resolve_report_v2`; "No change
  needed" pays nothing); +1,000 for a survey answered (500 until migration_v61 raised it, with a top-up for those paid 500) (once per survey) and for the first exam check-in for each hub and exam
  (migration_v60, Sam 2026-11-17: `survey:<id>` and `checkin:<hub>:<exam>`, paid to the linked id, never for a check-in sent
  before by any of the person's linked ids; back pay only for survey 4 and Occlusion's final check-ins, by `tools/data-fixes/2026-11-17-reward-backpay.sql`; never for a closed check-in (migration_v86: `exam_checkins_closed`, which the After merge workflow keeps equal to `hubs.js`'s `checkinClosed` exams, answers `{ok: false, closed: true}` before anything is saved); `submit_survey_v2` and `submit_exam_debrief_v2` say what was paid, which the dashboard's window advertises before and celebrates after: `celebrate` in `widget/dash.js`); +100 / 200 / 300 / 500 for a hub's Bronze, Silver, Gold and Crown, which also start **24 hours of
  double XP**.
- **The guardrails** (since migration_v68, for misses only; a right answer always pays): a miss under 2 seconds after the
  last, or the 31st in a minute, still counts in your answers and the class stats but earns nothing. A mock's answers arrive
  together at the end, so its misses need 2 seconds of mock time each instead (the session from `xp_session_start`). Two
  things are one answer, not two, and pay once: a double tap (the same question again within 2 seconds) and the same
  question twice in one mock. The run of right answers in a row (`xp_runs`: its prizes, the nuke and the class record) still
  counts only right answers at the speed limit and a question's first three right of the day. `sh_xp_replay` pays the same,
  and migration_v68 rebuilt every visitor from it, which paid the right answers given since the release that had paid
  nothing (about 80, mostly under 2 seconds after the one before). A podcast minute needs 25 seconds since the last
  paid one.
- **Boosts** (`xp_boosts`): never more than 2x at once, whatever is running; a new medal restarts its 24 hours; a shop boost's
  time goes after every boost running or waiting (`migration_v62.sql`): it extends the last one when that's a shop boost, and
  otherwise starts now, or when a medal's 24 hours end, so bought double XP never runs under a medal's and doubles nothing.
  `sh_boost_json`'s `until` runs on through a shop boost waiting right after the running ones. A medal won *during* a shop
  boost moves the rest of it to after the medal's 24 hours (`sh_boost_bump`, called by `sh_medal_check`, `migration_v63.sql`;
  the medal's `boost_until` then says when the moved boost ends). The shop's boosts cost 150 (1 hour, Common) and 400
  crowns (3 hours, Uncommon) since v62, priced against how fast crowns come (a median study day, about 95). Medal, report, survey and check-in awards aren't boosted; answers, the day's bonuses, mocks and games are.
- **Every award is a row** (`xp_awards`, unique per visitor and key), and `answer_xp` keeps each v2 answer's request id and
  result, so a replayed call returns the first result and pays nothing, and another visitor reusing the request id is
  refused. `sh_xp_replay` works out the answer and 20th-answer awards from the answers alone, so `sh_xp_rebuild` (Link my
  devices) pays exactly what the live calls paid; the "A miss fixed" rows paid before migration_v78 stay as they are; mocks, medals, minutes, games and reports keep their rows and are deduped by
  key when two devices merge.
  Since migration_v79 (the optimization pass, phase 2) **`xp_award_totals`** keeps each visitor's awards summed by `src`
  (how many, their base and paid XP), added by statement-level triggers on `xp_awards` as rows are inserted, deleted or
  updated (a rebuild's thousands of rows in one statement are one change), so `sh_wallet` reads a row a kind instead of
  every award. Every writer of `xp_awards` keeps it right by itself; `tools/release/xp.js` checks the totals against the
  sums after all its scenarios, and the query at the end of `migration_v79.sql` does the same on the live database.
  Since migration_v80 an answer's `answer_xp` row is inserted once, at the end of `sh_answer`, with its reply.
- XP itself (`xp_visitors.xp`) is today's capped XP for the answers recorded the old way plus the sum of the award rows.
- **A down hub's answers are packed** (migration_v96, Sam's D of 2026-11-22: [the task](../tasks/2026-11-22-sustainable-for-years.md)):
  30 days after a hub's page comes down (`hubs_down`), the nightly job (`sh_pack_answers`) replaces each person's
  `personal_answers`, `answer_xp`, per-answer `xp_awards` and `xp_seen` rows for it with one `answers_packed` row and one
  award row keyed `pack:<hub>:<id>` (`src` `answer`, the same base and paid XP, so `xp_award_totals` and the wallet don't
  move). A person's answers on a hub go together, once the newest is over 30 days old. `xp_visitors` and `xp_days` aren't
  touched; `sh_xp_rebuild` adds each packed day's share (`day_rows`) to `xp_days` and keeps the `pack:` rows and the `goal20`
  of every packed day, so a rebuild after the pack gives what it gave before (or keeps what the packed answers paid, where
  a replay would have differed). `first_seen` (the class name's order) and `get_hub_mastery` read the summary too; the
  delete trigger skips the rebuild while `sh.packing` is on. `tools/release/xp.js` section 16 checks every made-up visitor's
  totals, the boards and the admin page's numbers before and after, a rebuild, a second run, and Link my devices.
- **A rolling hub keeps 30 days of answers** (migration_v105, Sam's E of 2026-11-22, package 3 of
  [the plan for years](../tasks/2026-11-22-sustainable-for-years.md); the boards build's T-13): a hub in `rolling_hubs`
  (boards, live about two years) never gets packed as a down hub (`sh_pack_answers` refuses it). Instead, every night the
  retention job (`sh_roll_fold`, at most about 30,000 answers a night) folds each person's answers on it from Central days
  more than 30 days back into **`item_state`** (a row a person a question: tries, right, first and latest try right, the
  latest try's time, spaced review's right-in-a-row and day, and the first right try's time and pay) and **`xp_daily`** (a
  row a person a day: answers, right, what they paid), with one award row a person keyed `roll:<hub>:<id>` (`src` `answer`,
  the same base and paid XP), then deletes the answers (`answer_xp` with them). `xp_seen`, `xp_visitors` and `xp_days`
  aren't touched. The answer save doesn't write `item_state`: it only reads it, so a first right answer pays 10 once
  across the folded part too (`sh_answer`'s count of right tries adds `item_state.correct`, two index lookups on a rolling
  hub and none elsewhere), and the medal check and `get_hub_mastery` take a question's latest try from `item_state` when
  its recent tries are gone. `sh_xp_rebuild` and `sh_xp_replay` add the folded part (`xp_seen` from `item_state`, the
  folded days in `xp_days`, the `roll:` rows and each folded day's `goal20` kept), and so do `first_seen`,
  `get_personal_stats`, the history read (below), the admin page's Insights, check-ins and drift check, and Timmy's
  "answered" check. **Link my devices** moves both tables (the `visitor_links_rolling` trigger): counts add up, the
  latest try and spaced review are the later day's (`>=`), and a question both devices first got right in their folded
  answers is paid again as a repeat (its 10 back to 2), as a link before the fold would have replayed it. **The history
  read** (`sh_answers_since`, the v2 bootstrap's `answers`) counts the folded tries in `answers_n`, and a whole read adds
  `items` (`[qid, tries, right, latest right 1/0, latest time, right in a row, its day]`) and `item_days`; `widget/v3.js`
  starts each question's counts and spaced review from them, adds the last 30 days on top (the later day wins, as with
  another device), and keeps them with its copy (`sh_answers_hist:<hub>`'s `s` and `sd`). A partial read (a device with a
  cursor) is unchanged. What reads only the last 30 days of a rolling hub, by design: question health, the retries
  report, yesterday's misses, the eve boss, the ring and `get_my_answers` (the dashboard's ring, Ask Timmy's page:
  [the inbox](../tasks/inbox.md)). `tools/release/xp.js` section 22 and `tools/release/retention.js` check every total, the
  boards, the admin page, a device's history and the answer save the same before and after, a rebuild, a second run and
  Link my devices.

## The ladder

`sh_rank(xp)` gives the journey (0 Handpiece, 1 ModuPro, 2 Loupes), tier, level and step of 63. Below 125,000 XP it is
today's `sh_step` and `sh_tier` exactly; the ModuPro runs 125,000-250,000 and the Loupes 250,000-375,000, seven even tiers
each. `get_rank_profile_v2` adds the journey, the boost and which Dark Matter unlocks were seen (`mark_dark_unlock_seen`,
an achievement `dark-seen-<journey>`, once ever); a journey finished is a trophy (`journey-<n>`). The rank board, the
leaderboards, the streak stats and the arcade board have `_v2` versions with the journey and each row's visit key
(Visiting, below); `get_trophy_stats_v2` counts the journey trophies and leaves the unlock marks out.

## Shiny Gold Crowns and the shop

- **The balance** (`sh_wallet`, never stored; its sums of the awards are `xp_award_totals`, above): 5 per 10 XP of base XP (1 until migration_v68; Sam, 2026-11-17: "lets increase it to 5 crowns per 10xp") (a boost's extra earns none; nor does a survey's or
  check-in's 1,000 XP), +1,000 a survey or check-in reward (migration_v60: counted from its award row's `src`), +25 a trophy, +50 a medal,
  +20 a rank-up (a tier) since the switch, **+5,000 for each journey's Dark Matter reached** (migration_v89, Sam, 2026-11-20:
  "reaching dark matter gets you 5000 crowns"; the Handpiece's at 50,000 XP, the ModuPro's at 232,142, the Loupes' at 357,142;
  counted from the first XP, so it was back pay for those already there; crowns only, `sh_prizes()`'s `dark`, the wallet's
  `dark` says how many; the Dark Matter scene shows it), **+20,000 for reaching the ModuPro and +30,000 for reaching the Loupes**
  (the same migration; Sam: "we can upp modupro to 20,000 and then loupes to 30,000"; at 125,000 and 250,000 XP, once each, crowns
  only, back pay included; `sh_prizes()`'s `modupro` and `loupes`, the wallet's `modupro` and `loupes` 1 once reached; the
  hand-offs show them), **+ every prize's XP again as crowns** (migration_v68, next to last section), **+ the crowns given by hand** (`crown_gifts`, migration_v100, in its section below), minus what was spent. Spending never lowers XP or rank. The XP from before the
  switch counts, so the shop opens with what XP already earned; the one-time grants count from the switch on.
- **The catalog** (`shop_items`): each item's kind, rarity, price (checked against its rarity's band), season, slot, HP or
  boost, `wide` for a yard item that takes two spots (the bowling lane), `gift` (everyone owns it) and `rank_tier` (owned
  from that rank on; its price is 0). 181 rows: 57 everyday ones (the rotation, the always-shelf and the rare costumes;
  they follow Timmy's place's art, `tools/figures/site/place.mjs`; Sam, 2026-11-06: the names follow the art; the mint
  fountain is now `mouthwash-fountain`; Timmy's podcast studio, `podcast-studio`, an Epic yard piece, joined on 2026-11-10), 112 seasonal and 12 rank. The seasonal and rank rows are **exactly** `allSetItems()` of
  `tools/figures/site/sets.mjs` (generated from it; `xp.js` fails if they differ). The outfits that aren't drawn yet, the
  snacks are still drafts (`admin_upsert_shop_item` edits them); the boosts' prices were set from the class's earning rate
  in `migration_v62.sql`.
  **`migration_v65.sql` adds 59 rows** (Sam, 2026-11-18: "Go crazy"; [the task](../tasks/done/2026-11-18-more-cosmetics.md)), to 240:
  the six **year-round collections** (48 rows, `COLLECTIONS` in `sets.mjs`, exactly `allCollectionItems()`): eight pieces
  each like a season's set (a Legendary home, an Epic scene, outfits Common to Rare, yard pieces Uncommon to Epic), but
  with `season` null and `rotates`, so they are everyday pieces in the daily and weekly picks; five more **rare costumes**
  (`COSTUMES` in `sets.mjs`, ten in all) and six more **paints**. No function changed: the rotation, `buy_item`,
  `equip_item` and `get_my_shop` already handle any active row by its kind and slot. It is applied once its PR is live
  (`supabase/pending-migrations.txt` until then), so the daily picks never show a piece before its drawing ships.
  **`migration_v104.sql` adds 40 more** (Sam, 2026-11-29: "Lets make 5 more collections for timmy";
  [the task](../tasks/done/2026-11-29-five-more-collections.md)), to 308: five more year-round collections built the same way,
  **Railroad, Safari, Rainforest, Toyland and Ballpark** (`collection` set on each row, and `shop_items_collection_check`
  widened to name them). No function changed. Applied on 2026-11-29, once #581's drawings were live.
  **`migration_v106.sql` adds 72 more** (Sam, 2026-11-30: "Add 9 more timmy collections";
  [the task](../tasks/done/2026-11-30-nine-more-collections.md)), to 380: nine more year-round collections built the same way,
  **Ancient Egypt, Viking fjord, South Pole, Building site, Movie night, Library, Raceway, Golf course and Tea party**
  (`egypt`, `viking`, `southpole`, `buildsite`, `movies`, `library`, `raceway`, `golf`, `teaparty`). No function changed.
  Applied on 2026-12-01, once #591's drawings were live.
- **Whether the rates and prices are healthy**: every lessons audit reads them in study days (`tools/economy.sql`)
  against [earn-rates-stay-enjoyable](../rules/earn-rates-stay-enjoyable.md), Sam's standing rule (2026-11-18); read it
  before changing a rate, a prize or a price.
- **A season's set** (Sam, 2026-11-10): 1 home and 1 scene (both Legendary) and a Rare, an Epic and a Legendary outfit and
  yard thing, 8 pieces, for each of fourteen seasons. `sh_shop_seasons(date)` gives every season whose set is on sale that
  Central day (several can be at once): Halloween in October; Thanksgiving from November 1 to the day after the fourth
  Thursday; the winter holidays from then to December 26; the short holidays for the 7 days ending on their last day (New
  Year December 27 to January 2, Valentine's February 8-14, Tooth Fairy week February 22-28, Dentist's Day the 7 days
  ending March 6, St. Patrick's March 11-17, the Fourth of July June 28 to July 4, Mardi Gras the 7 days ending on Fat
  Tuesday); Easter from 6 days before to the day after; spring March 20 to May 31, summer June 1 to September 21, fall
  September 22 to November 30. `sh_season` and `sh_is_fall` are unchanged: they are the days Timmy dresses up by himself,
  in step with `holidayId()` and `isFall()` in `widget/pet.js` (checked over three years), and each falls inside its set's
  window. `sh_easter(year)` is the Easter date both use.
- **Halloween 2026's set is everyone's** (`gift`): owned by every visitor with no row written, never sold (`buy_item` says
  `owned`), never on the daily, weekly or throwback shelves; in October it is listed on the season shelf as owned.
- **Rank sets** (Sam: an outfit and a decoration for each full rank-up, earned by rank, never sold): forty rows, twelve for
  the Handpiece's six ranks (`rank_tier` 1-6 is `sh_rank`'s `gtier`: Antique to Dark Matter) and, since migration_v91, 28
  for the ModuPro's and the Loupes' seven each (7-13 and 14-20: Stone to Dark Matter, so ModuPro Stone, gtier 7, is reached
  at 125,000 XP). Their drawings are `tools/figures/site/packs/ranks.mjs`; the later journeys' outfits are in
  `widget/hub-art/outfits/journeys.js`, fetched only when someone wears one. Owned by anyone whose rank has reached the tier, so the sets of ranks
  already passed are theirs with no rows written. Never on a shelf; `buy_item` says `rank`.
- **Who owns what** is decided in one place, `sh_owned(visitor)` (and `sh_owns(visitor, item)`): what was bought, every
  gift, and every rank item reached. `equip_item`, `buy_item` and `get_my_shop` all use it.
- **The rotation** (`sh_shop_day(date)`, Central time, the same for everyone; since `migration_v82` worked out once a day for
  everyone and kept in `shop_days`, today and tomorrow, filled by pg_cron every hour and cleared by any change to
  `shop_items`, with `sh_shop_day_make(date)` the working-out itself): 4 daily items seeded by the date, 3 weekly ones
  seeded by Monday's date (rarer items come up less often: weights 10, 6, 3, 1.5, 0.6; never a seasonal, gift or rank
  item), the sets of the seasons on sale (`season`), a throwback day's three (`throwback`), and the always-shelf (snacks,
  floss, boosts). A rare costume Timmy was seen in (`record_costume_sighting`, one new one a day) joins that visitor's shop
  as one more shelf until bought.
- **Throwback days** (Sam: two a month, the same for everyone): `sh_throwback_days(date)` gives the month's two days, one
  in each half of the month (the 1st-14th and the 15th-28th), worked out from the year and month; `sh_is_throwback(date)`
  says whether a day is one. That day's "Back for today" shelf is 3 seasonal items whose season is not on sale, at their
  usual price: the same weighted draw, with homes and scenes at 0.4 of their rarity's weight so they come up least; never
  a gift or a rank item.
- **Nothing is sold before its season's first run** (Sam, 2026-11-10: "holiday content is not available in the shop
  until the holiday dates"): `shop_items.added_on` is the day a row joined the catalog (the day the migration is
  applied), and a throwback only brings back a season that has been on sale since then (`sh_season_was_on`, looking back
  400 days). So in the first months the "Back for today" shelf is short or empty (`throwback` can be true with no
  throwback items: the client hides an empty shelf), and a season added later waits for its own first run.
- **`buy_item(visitor, item, request)`**: not owned already, not a rank item, on sale today for this visitor (any shelf
  above), one of each snack a day, and the balance; idempotent on the request id. **`equip_item(visitor, slot, item)`**:
  what Timmy wears and where his things stand (the home, the scene, the five yard spots the art draws, `yard-left`,
  `yard-front`, `yard-corner`, `yard-side` and `yard-right`, and the home's upgrades), only with what `sh_owns` says is
  theirs. The bowling lane always stands in `yard-side` and takes the front corner too; something put in the front corner
  takes it away. If XP ever drops below a rank (a rebuild), a rank item already on stays on.
- **`get_my_shop(visitor)`** gives today's shop (`items`, each with its shelf, `owned` and `gift`), the seasons on sale
  (`seasons`), whether today is a throwback day (`throwback`), the wallet, the `inventory` (everything owned, each with
  `how`: `bought`, `gift` or `rank`), `locked` (the rank items not reached yet, with the `rank_tier` that unlocks each),
  what's equipped, the costume log, today's snacks and the boost. Snack HP shows in `get_pet_days_v2`.
  `sh_buy(day, ...)` and `sh_my_shop(day, ...)` are the same two with the date given, private, for the tests.
- **How the client uses it** (`widget/shop.js`, session 2 of [the shop](../tasks/done/2026-11-06-redesign-timmy-shop.md)):
  the balance and the shelves come from the bootstrap's `shop`, then one `get_my_shop` when the shop opens and one after
  each purchase (handed to the place: `shPlace.setup({ shop })`); `buy_item`'s `balance` is shown at once. A purchase's
  request id is made when an item's sheet opens and reused for every try from it (a double tap, a retry after a dropped
  connection), and a new one only after `dup`. A snack's reply has no HP: `widget/pet.js` reads his days again
  (`shPet.refresh(true)`, `get_pet_days_v2`), and `simulate()` adds each day's `hp` after the day's own change. A
  boost's `boost_until` goes to `shGame.setBoost` unless a longer boost is already running. `get_my_shop`'s items don't
  carry `wide`: the client reads it from the place's kit. The rare costume of the day is worked out on the page
  (`costumeOfDay` in `widget/hub-timmy.js` and `widget/dash.js`: about one day in twelve from the visitor id and the
  Central day, never on a holiday or in the fall weeks), and `record_costume_sighting` is called only on that day if
  the costume isn't in `shop.costumes` yet (once a day per device). `tools/release/xp.js` checks both against the server.

## Visiting

Sam, 2026-11-10: "Its on by default and you visit from the boards"; a visitor sees only the place, under the leaderboard
name ([learner-data-privacy](../rules/learner-data-privacy.md): a visitor id never leaves the database). **No opt-out**
(Sam, 2026-11-11): everyone on a board can be visited, and there is no switch, no `set_visiting` and no list of who turned it
off.

- **The visit key.** Every row of the four `_v2` boards (`get_rank_board_v2`, `get_leaderboard_v2`,
  `get_correct_streak_stats_v2`, `get_arcade_leaderboard_v2`) has a `visit` column: 24 hex characters, a SHA-256 digest of
  the person's id with a secret only the server holds, the same on every board and for the caller's own row; every row has
  one. The secret
  (`visit_secret`, one random value made when the migration runs) and `sh_visit_key` are closed to anon, so a key can't be
  worked out from an id or an id from a key.
- **`get_place(key)`** returns only what a place shows: `name` (the leaderboard name exactly as the boards show it, a
  chosen name or the generated one), `equipped` (the item in each slot: home, scene, the five yard spots, the upgrades,
  paint, outfit), `rank` (journey, tier, level) and `flair` (the mastery flair the boards already show). Never the visitor
  id, XP as a number, HP, snacks, the streak, answers, the wallet, the inventory, or any date or time. An unknown key gives
  null.
- **Link my devices** moves a place with everything else: the id that remains has the board rows and the place, and the
  other device's key opens nothing.
- The idea board and today's boards (the ones without `_v2`) carry no key.
- **The client** (2026-11-13, [visiting](../tasks/done/2026-11-12-redesign-visiting.md)): on the new dashboard
  (`widget/dash.js`) every row of the Ranks and Crowns boards (Study streaks until 2026-11-22) with a key (24 hex characters; anything else isn't
  one) has its name as a button, `data-dash="visit"`, with the key on the row (`data-visit`), never on the button, so a
  click count never holds it. A tap asks `get_place` once a page for a person (the stage's outfits, `loadFits`, share the
  answer) and opens `shPlace.open({ place })`: the name as text in the title, no HP, no Customize, in the leaderboard's
  theater look. Your own row opens your own place. A null place or a failed call puts one plain line on the row. The
  hubs' boards (`widget/v3.js`) don't visit yet (Sam, 2026-11-12).
- **Visit someone random, from the whole class** (`migration_v57.sql`, applied at the release after v56; Sam,
  2026-11-13: "i want random to be for the whole class"). `get_random_place(p_visitor, p_skip)` picks on the server from
  everyone `get_place` can open (XP, answer streaks, arcade scores: on a board or not) **who has customized their place**
  (at least one row in `pet_equipped`; Sam: "skip people with zero customization"; null when no one else has, and the page
  says so), never the caller, the id the
  caller's linked devices share, or any device linked to another (its place is under the id that remains). It returns
  `get_place`'s answer and `visit`, that person's key; nothing when there is no one else or the visitor id is malformed.
  `p_skip` takes up to 100 keys the trip has shown: anyone else comes first, so a trip goes through the class once before
  anyone twice, then starts again. Volatile, runnable by anon; v54 is unchanged. The page (`widget/dash.js`'s
  `visitRandom`) sends its own id and the trip's keys, keeps the places it gets (no second `get_place` for them), and
  hands `widget/place.js` a `nav` with `more()`: Next past the last place rolls the die again, Previous goes back through
  the trip. Without the function (before the release) or when it fails, the button picks among the board's rows whose
  place has something chosen. A visit to someone in the Ranks board's top ten shows their number as a badge (the page
  matches the key to that board's `rnk`: nothing on the server).

## The idea board

`post_idea` (a leaderboard name, a title of 3-80 characters, up to 280 more, a hub the server knows or all hubs, one of the
six categories, three a day, one every 20 seconds; `source` says whether it came from the board, Suggest or a check-in),
`vote_idea` (up, down or taken back), `report_idea` (three reports since the last restore hide it), `delete_my_idea` (the
author's delete removes the idea completely, Sam 2026-11-11: its row, votes, reports and Inbox notes, so it no longer counts
toward the day's three or the 20 seconds, and Sam can't see or restore it),
`get_ideas` (Top, New, Shipped, filtered by hub and category, with the counts each filter would show; never a visitor id).
Sam's side, behind the secret: `admin_ideas`, `admin_set_idea` (hide, restore, a status with one line on why: the author and
every up-voter get an Inbox note, `get_my_inbox_v2`, `mark_idea_note_seen`) and `admin_post_starter_idea` (Timmy and his
neighbors, no visitor).

**The new-idea notice** (Sam, 2026-12-01, `migration_v107.sql`): the bootstrap's `ideas_new` (`sh_ideas_new`, a helper anon
can't run) is the newest three ideas of the last 14 days on the board (not hidden, not a starter, not shipped or not being
built) that someone else posted (linked devices count as the poster). `widget/replies.js` pops up the ones this device
hasn't been told about (`sh_idea_seen`, on the device; a device's first look only notes what's there), after the replies
and notices, drawn by `shIdeas.note()`, in the middle of the screen over a dimmed page (`.sh-reply.is-center`, a modal; Sam:
"Id rather it be centered on screen"); "See the idea board" opens the board's New tab on it (`shIdeas.show()`: the
dashboard's `#ideas`, or a hub's `#more/ideas` through `window.shLoadIdeas`). Nothing is written on the server.

**The answer call, the ladder and mock sessions have their pages since 2026-11-12** (phase 4, part A,
[the journeys](../tasks/done/2026-11-06-redesign-progression-journeys.md)): a new hub's widget tag carries `data-game="v2"`,
and `widget/v3.js` then asks for `get_widget_bootstrap_v2`, sends each answer as one `record_answer_v2` (falling back
to today's calls when the function isn't there, or when the server answers `bad` because a one-choice question came
without a pick), starts and finishes a mock's session, and hands the server's reply to the engine as `sh:answer-paid`
(`window.shGame`). `widget/ranks.js` reads `get_rank_profile_v2` there, plays the hand-off and the Dark Matter unlock
(`widget/journeys.js`) and calls `mark_dark_unlock_seen` when an unlock ends or is skipped.

**The arcade, Timmy Time and the admin page's "Fixed" have their pages since 2026-11-13** (phase 4, session 8,
[the wiring](../tasks/done/2026-11-12-redesign-game-layer-wiring.md)). Each runs only on a page that wants the game layer
(`data-game="v2"`), so a page without it makes today's calls (the smoke test compares them with `main`'s files). The arcade
and the engine's XP guess (`widget/hub-rewards.js` `v2()`) ask `shGame.live()` (wanted and not found missing), not
`shGame.v2()` (confirmed by the bootstrap or an answer's reply): a bootstrap that timed out in a busy minute left `v2()`
false until the first reply, and the card guessed by the old 600-a-day cap, "+0 XP" on paid right answers (BUG-183,
2026-11-18). The card then shows what the server paid when that differs from the guess. Since 2026-11-19 the rank pill
(`widget/ranks.js`), Timmy Time's minutes (`widget/podcast.js`), Timmy's HP days (`widget/pet.js`, `get_pet_days_v2`) and
the Inbox (`widget/replies.js`, `get_my_inbox_v2`; a hub passes it `v2`, the dashboard its own) ask the same, and the last two
fall back to today's call when the database doesn't have the v2 one.
**A mock's or a game's answers in a busy minute** (2026-11-19): they skip the line and go straight away, **six at a time**
(`sessionPump`, 2026-12-01: a 200-question mock handed in used to send 200 calls at once, and the server, which saves one
person's answers one after another and stops a call after 3 s, would have timed the back half out; BUG-207), and try twice
more (4 and 10 s); one that
fails all three joins the answer line with its session (8 tries, kept on the device like any other), and `finishSession`
then answers `{ ok: true, held: true }` and puts the finish in the line behind them (`sessionHold` in `widget/v3.js`), kept
with them, so `xp_session_finish` counts every answer (the score, the mock's +50 from 10). The page that sends it says what
it paid (`sh:session-paid`, with `kind` and `game` for a page that never ran the game). The server takes a session's
answers and its finish for 6 hours after it started. When the page is hidden, the answers not sent yet go to the line too,
so they are kept on the device with it. `tools/ci/quiet.js` checks it (`mock()`, `mockBurst()`).
- **The arcade** (`widget/games.js`): `shGames.played(game, name)` at a game's start calls
  `shGame.startSession("arcade", game)`; `shGames.over(game, score, today)` at its end calls `finishSession(id, score)`
  (the score whole, 0 to 200000) in place of `submit_arcade_score`, and falls back to `today()` when there is no session
  or the finish fails. The five shared games call `played` in their `begin()`; a hub's own games (`content/arcade.js`) call both
  hooks themselves, and a new game of a hub's own must too (the smoke test's game-layer pass plays one through).
  `widget/hub-rewards.js` puts the session (`shGames.session()`) on an arcade answer and turns `sh:session-paid` into
  the pill, today's XP and "<the lobby's game name> finished: +50 XP." (`shGames.ran(id)`). Perio's Pocket Crusher
  answers have no pick, so the server says `bad` and they go out as today's calls, as the server intends.
- **Timmy Time** (`widget/podcast.js`): a minute counts once three quarters of it (45 s, less for a short last minute)
  has been heard on the device (`sh_pod_min:<hub>:<episode>`, beside `sh_pod_heard`), and the lowest such minute is
  sent as `pod_minute_v2` no sooner than 26 s after the last one paid. `unknown` (the episode's length not loaded yet)
  or a missing function stops the calls for the visit. What a minute pays goes out as `sh:pod-paid`
  (`{ hub, ep, minute, res }`), which `widget/hub-rewards.js` adds to the pill ("Timmy Time finished: +100 XP." at the end).
- **The admin page** (`review/index.html`): the Inbox reads `get_reports_v2` (`reportsRpc()`, `repV2` once it answered)
  and offers "Fixed" and "No change needed" through `admin_resolve_report_v2`, with Reopen as `open`; without the
  functions it reads `get_reports` and resolves with `set_report_resolved`, as today.

**Timmy's place has its client since 2026-11-12** (phase 4, part C, [the place](../tasks/done/2026-11-06-redesign-timmys-place.md)):
`widget/place.js` reads the bootstrap's `shop` (or `get_my_shop`) for `inventory`, `locked` and `equipped`, draws the
place from them and the v2 profile's `journey`, `tier` and `level`, and saves every change in its customizer with one
`equip_item`. It shows a change before the server answers by the same rules (a yard piece stands in one spot, the wide
lane goes to `yard-side` and clears `yard-corner`, a piece in `yard-corner` takes the lane away), and
`tools/release/xp.js` runs fourteen changes through both and fails if they ever differ; it also checks the place's
spring, summer and fall against `sh_shop_seasons` for every day of three years, and the kit's ids against the catalog.
`get_place` is drawn by visiting since 2026-11-13 (below and "Visiting", above). Not wired
yet: the shop (`buy_item`, the wallet, snacks and their HP in `get_pet_days_v2`: part B). **The one gap is closed** (2026-11-12, the
shop's art session, [#339](https://github.com/smcmurry6-source/study-hubs/pull/339)): the five everyday outfits
that had no drawing and the five rare costumes are drawn as kit outfits under the catalog's ids (a costume is marked
`costume`), and `tools/release/xp.js` fails if a catalog piece has no drawing, a kit costume has no row, or a snack's
or boost's thumbnail (`widget/hub-art/shop.js`) differs from its row.

The pages that call them (built 2026-11-12, [the idea board](../tasks/done/2026-11-06-idea-board.md)): `widget/ideas.js` (the
board and the tick), `widget/replies.js` (a status note shows as a pop-up once and stays in the Inbox; it reads
`get_my_inbox_v2` where the page says the game layer is there, which only the new dashboard does so far) and the admin
page's Inbox, "Idea board" (`admin_ideas`, `admin_set_idea`). The preview answers all of them from made-up ideas
(`tools/preview/runtime/preview.js`).

## The bootstrap

`get_widget_bootstrap_v2` takes today's arguments and returns today's bootstrap plus the v2 rank, Timmy's days with snack HP,
the Inbox with idea notes and the visitor's shop. With no visitor it carries today's shop and nothing of anyone's. Since
`migration_v107.sql` it also carries `ideas_new` (the idea board, above).

## Calls made while building it, for Sam to confirm before the release

**Sam answered these on 2026-11-11** ([decisions](../decisions.md), [the list](../tasks/done/2026-11-11-redesign-open-calls.md)):
yes to all but two. Visiting has no opt-out, and an author's idea delete removes the idea completely (row and votes). Both
are made in `migration_v54.sql` (2026-11-11) and described above; the lines below are the calls as they were asked.

Each is one line in `migration_v54.sql` to change.

- A question's wrong answers also pay only their first three a day (as its right ones do).
- Medal and fixed-report awards aren't doubled by a boost; answers, the day's bonuses, mocks and games are.
- A rank-up, for the +20 gold crowns, is a new tier (seven a journey), not a level.
- Matching items are graded as an order since migration_v64 (2026-11-17): each row's first pick, row k's own being k, so
  10 XP the first time. A page cached before it sends no order and is taken at its word as a self-graded answer (a flat 2);
  migration_v68 had dropped that branch and migration_v69 put it back.
- A mock pays its +50 only with 10 or more answers; an arcade game only when finished 20 seconds or more after it started,
  and a very fast game's answers can fall under the speed limit.
- Timmy Time: a minute pays when 25 seconds have passed since the last paid one (so 2x speed still pays); "finished" is 90%
  of its minutes.
- A rare costume Timmy was seen in stays on that visitor's shop until bought (one new sighting a day).
- An idea's hub must have keys loaded. (Asked as: an author's delete keeps an empty row for the day's limit. Sam: no, it
  removes the idea completely.)
- The catalog's undrawn outfits and snacks, and their prices, are drafts (the boosts' prices: `migration_v62.sql`). (The seasonal and rank rows are no longer
  drafts: they follow `tools/figures/site/sets.mjs`.)
- From the third round (2026-11-10), each also one place in `migration_v54.sql`:
  - The two throwback days are one in each half of the month (the 1st-14th and the 15th-28th), so they are never back to
    back; homes and scenes carry 0.4 of their rarity's weight on that shelf.
  - A gift or a rank item counts as owned only while it is active in the catalog; what was bought stays owned either way.
  - `buy_item` checks "owned" before "on sale today", so a gift always answers `owned`, and a rank item not yet reached
    answers `rank` (with its `rank_tier`) instead of `not-today`.
  - Gifts and rank items show in `get_my_shop`'s `inventory` with no date (`at` is null); with no visitor, `locked` lists
    all twelve rank items.
  - The visit key is 24 hex characters of SHA-256 (not md5), and it never changes. The secret has its own table
    (`visit_secret`), apart from `game_config`. (Asked with a switch to turn visiting off; Sam: no opt-out.)
  - `get_place` finds its person among everyone a board can list (XP, answer streaks, arcade scores), so someone on the
    arcade board with no answers can be visited too. It gives the rank as journey, tier and level only (no step, no XP).
  - `get_my_shop` also says which seasons are on sale and whether today is a throwback day; the season shelf lists the
    holidays' sets before the long seasons'.
  - A season's set is on sale on every day Timmy wears that holiday's outfit and, for the short holidays, the days before:
    the Fourth of July's is June 28 to July 4 (7 days; Sam confirmed it, 2026-11-10).
- Today's `record_personal_answer` stays open after the release, with today's capped rules, for any page that still calls it;
  a later migration can close it once no page does.

## Where the client works around the server as written

Sam's instruction since 2026-11-12: when the client and `migration_v54.sql` disagree, tell him and don't change the
migration. These are the known cases and what he chose for each (2026-11-12, [decisions](../decisions.md)). The
client follows the server in all of them. A new case: stop and tell Sam.

| The server as written | What the client does |
|---|---|
| Five everyday outfits have rows and no drawing | They are drawn (the shop's art session) |
| Five rare costumes, where the shop's first note said "about a dozen" | Five. More can join later with `admin_upsert_shop_item` |
| The prices are the draft ones | Released as written; any Sam wants changed are changed afterwards with `admin_upsert_shop_item` ([the shop](../tasks/done/2026-11-06-redesign-timmy-shop.md) keeps the list) |
| `record_answer_v2`'s reply has the XP and the total, not the balance | The balance is read at page load (the bootstrap's `shop.wallet`), when the shop or the "you" card opens (`get_my_shop`) and from `buy_item`'s reply; no counter ticks after an answer |
| `buy_item` sells a snack at 100 HP | The shop greys it out ("He's full") |
| `get_my_shop` says which seasons are on sale, not until when | A season's shelf says "Limited time", with no countdown |
| `sh_wallet` counts every badge kind that isn't `mastery-`, `dark-seen-` or `pet-adopt` as a trophy (+25) | The client records no new badge kinds except real trophies |
| `record_achievement` takes only the kinds it lists (`bowling` since `migration_v63.sql`) | The clips seen are kept on the device; the Bowling trophy is won on the device (`sh_bowl_trophy`) and `widget/v3.js` sends it once (`sh_bowl_trophy_sent`), when it's won on a hub or at the next hub page load: then it pays its 25 crowns and has a class share |
| Nothing pays XP for a bowling clip | No XP for it |
| Rank items exist for tiers 1 to 6 only | The ModuPro's and the Loupes' sets come after the release, in a new migration |
| `post_idea` takes the sources `board`, `suggest` and `checkin` | An idea Timmy drafts (Ask Timmy, part 2) posts as `board` |
| `sh_season` and `sh_is_fall` are described as the days Timmy dresses up by himself | They stay as the holiday dates (the hubs' themes, the eggs, the place's props). On the redesign's pages Timmy wears only what the student put on (Sam, 2026-11-12), and a rare costume turns up at the shop on its day instead of being worn |

Learn and Flashcards' server part is its own pending migration, not a change to this one (Sam, 2026-11-12: "B"): below.

## Learn and Flashcards (migration_v56)

The Question Bank's "Study as" toggle ([the task](../tasks/done/2026-11-06-redesign-learn-and-flashcards.md)): **Learn** asks
questions in rounds until each is right twice; **Flashcards** turn a question over and the student rates it Again, Hard,
Good or Easy, on a schedule like Anki's that ends on exam eve. `migration_v56.sql` needs v54 and v55 and changes neither (Sam chose B of three options,
2026-11-12, [decisions](../decisions.md)). It was applied at the release, after them.

- **`card_reviews`**: one row per rating or Learn step (`what`: `again`, `hard`, `good`, `easy`, `learn-0`, `learn-1`,
  `learn-2`, `learn-reset`), with the visitor, hub, question id, whether it was rated with Study ahead, the server's time,
  the page's time (`seen_at`, clamped to the 2 days before the server's, used only for the replay's order), the request id
  and what it paid. Closed to anon (RLS on, no grants); only the functions below touch it.
- **`record_card_v2(visitor, hub, qid, what, ahead, request, seen)`** records one and pays it, through `sh_card` (closed to
  anon), which takes the same per-visitor lock as answers. A **rating pays a flat 2** (`xp_awards` source `card`, times
  `sh_xp_mult`, so a boost doubles it) for a question the server has a key for, only for **a card's first three ratings a
  Central day**, and only past **the speed limit shared with answers** (2 seconds since the last answer or rating, 30 in a
  minute, a mock's answers aside). **Study ahead pays nothing and doesn't count toward the three**; **Learn's steps pay
  nothing** (Learn's answers are ordinary `record_answer_v2` answers and pay as answers). An unknown or retired id is
  recorded and never paid. The reply is `{ok, xp, base, mult, why, boost, total}` (`why`: `learn`, `ahead`, `unknown`,
  `retired`, `fast`, `repeat` or null). The same request id again returns the first reply with `repeat: true` and adds
  nothing; another visitor's request id gets `{ok: false, error: "dup"}`. The page decides whether a card was due or new
  and sends Study ahead's ratings as such: the three-a-day cap is what keeps tapping Easy over and over from paying.
- **`reset_my_learn(visitor, hub, qids[])`**: Learn's Start over, one `learn-reset` row per question (up to 2,000 a call),
  paying nothing; returns how many.
- **`get_my_cards(visitor, hub)`**: the caller's own rows for one hub, oldest first, as `[qid, what, page time in ms,
  ahead 1/0, request id]` (the newest 20,000). The page replays them through the same scheduling code
  (`widget/study-modes.js`'s `rebuild`) with the ratings still waiting on the device, so another device ends up with the
  same schedule and Learn progress.
- **Link my devices**: a trigger on `visitor_links` (`sh_cards_on_link`, as v55 does for Timmy's chats) moves the second
  id's rows onto the first; the `card` XP already paid follows the link the way v54 handles every award (`xp.js` checks
  both).
- **Not an answer**: a rating never reaches `personal_answers`, `question_stats`, the class's picks, `answer_xp` or question
  health, and pays no day bonus (+20), no goal bonus and no medal. A flashcards-only day fills the ring and keeps the
  flame on every device (the replay marks the day studied), but the server's `xp_days` and the streak board count
  answers only, as before.
- **Learn's context**: v54's `record_answer_v2` didn't list `learn`, so Learn's answers were filed as `other` (Sam,
  2026-11-12: v54 isn't changed). `migration_v59.sql` (2026-11-16) adds `learn` to `sh_answer`'s list, so from then on
  `answer_xp.ctx` says `learn`; the rows before it stay `other`. Nothing pays or checks by the context, except `typed` (next).
- **Learn's typed answer** (`migration_v102.sql`, 2026-11-24, Sam's calls in [decisions](../decisions.md)): Learn's second step for a
  question that stands without its choices and has a short answer (`typedOK` in `widget/study-modes.js`: 6 words, 48 letters) is
  typed. The page grades it with a forgiving match (`SH_STUDY.match`, tested by `tools/ci/typed.js`) and sends context `typed`:
  a match sends the right choice as the pick, graded from the key and paid as any answer (10 / 2); no match, and the student
  says "I had it" or "I missed it": no choice and `p_self`, which `sh_answer` takes for a one-choice question only with
  `typed` (elsewhere still `bad`) and records and pays as a self-graded card (kind `self`, a flat 2, a miss's first three a
  day). Either way it goes to `personal_answers` and never to `record_answer` or `record_choice` (the class's % right and %
  per choice), and question health writes no row for it. The typed words never leave the page. `tools/release/xp.js` section 20.
- **Flashcards' Undo** (2026-11-24, no server change): a rating moves the card's schedule on the page at once but is held 5 s
  (`UNDO_MS`) before `recordCard()` pays it and it goes into `STATE.cardq` for `record_card_v2`. Undo puts the card's schedule
  back and sends nothing; the next rating, Close, hiding or leaving the page sends it at once. A rating still in `STATE.cardq`
  when the page goes is sent by the hub's next page (`widget/hub-bank.js` fetches `study-modes.js` for it, only then) with its
  first request id, so it is paid once.
- **Before the migration** (the preview's `rpc()` answers all three from fixtures): the page keeps everything on the
  device, the ratings wait in `STATE.cardq` (up to 3,000), and the first call that finds the functions missing stops
  trying until the next page load. Test browsers (`navigator.webdriver`) send nothing.

## Prizes (migration_v68)

Sam, 2026-11-17: "my crowns are not increasing after i answer questions. make sure there is no cap on daily crown or xp
earn rates", then a list of prizes. **There is no daily cap** on XP or crowns (the 600-a-day cap is the old pages' only;
the per-question limits, three a day each way and the speed limit, stay as anti-farming). The crowns *were* being earned;
the page just never redrew the balance after an answer (bug log). Now every paying reply (`record_answer_v2`,
`finish_session_v2`, `pod_minute_v2` and every prize call) carries `crowns`, the balance after it, and `widget/v3.js` sends
it as `sh:crowns` (the hub's meters and a gold "+n crowns" pop, the dashboard's wallet).

- **Hub time pays 100 crowns an hour** (Sam, 2026-11-17: "also 100 crowns per hour of hub time"): `sh_time_crowns` counts `activity_hourly`'s pings (25 seconds each, only while a hub is open and touched in the last 15 minutes), at most 144 in any clock hour, so two tabs or a script can't pay more than 100 an hour; the dashboard and `zz-test` rows don't count. All the time recorded since tracking began counts (the wallet's `from_time`).
- **Studying pays 5 crowns per 10 XP** (Sam, 2026-11-17: "lets increase it to 5 crowns per 10xp"; it was 1, and since the balance is worked out from all the XP so far, every balance went up five times for its study XP; the shop's prices, set in v62 against the old rate, weren't changed); **a prize pays as many crowns as XP**
  (`sh_is_prize(src)`: the survey and check-in keep their fixed 1,000; report, medal and pod-done now pay theirs too, also
  for the ones already won since the release). One table, `sh_prizes()`, holds every amount; `PRIZES` in `widget/v3.js` is
  its copy (xp.js fails if they differ) and every card's "+n XP and crowns" reads it. The wallet also returns `pays` and
  `got` (`name`, today's `visit` and `game`) so a page offers only what's still to win.
- **Each prize is one `xp_awards` row** with a key that pays once: `name` 500 (`set_display_name_v2`, and the old
  `set_display_name` pays too); `ring:<hub>:<day>` 5 a question of a goal of 10-50 (`claim_ring_v2`, which counts the day's
  answers in the hub itself); `boss:<hub>:<day>|<window>` round(500 × damage / hp), damage capped at the visitor's right
  answers in the boss's two hours plus a fifth (`claim_boss_v2`, 2 h 15 min grace); `notes:<hub>:<lec>` 50
  (`notes_start_v2` then `notes_done_v2` at least 60 s later, no more than 6 h; the page asks after the words ÷ 600 a
  minute of time on the page); `visit:<day>` 50 for opening someone else's place by its key (`claim_visit_v2`; not your own
  or a linked device's); `trophy:<kind>` 200 for a trophy not held at the switch (`prize_seen`, a snapshot of everyone's
  badges when the migration ran, plus `game_baseline`), asked by `widget/ranks.js` when the profile shows a new one
  (`claim_trophies_v2`); medals 250/500/750/1,000; `game:<day>` 100 for the first arcade game of 20 s or more, `pb:` 50 and
  `top:` 250 (src `record`) for a personal best and a new hub high score, once a day per game (`finish_session_v2`);
  `report` 100 crowns with its XP.
- **Runs and streaks are the server's own** (`xp_runs`, one row a visitor): a right answer that pays base XP adds to the
  run (a fourth try that day, a self-graded card or a too-fast answer doesn't; a wrong one ends it). `row` pays 25/100/250 at
  10/25/50; at 100 since the last nuke the run is `ready`, and `launch_nuke_v2` (which also logs the launch) pays
  `nuke:<run>:<n>` 10,000 once. `alltime` pays 20,000 once per run when it passes the class's record (`game_records`
  `run`, seeded from `correct_streaks`) and the record is over 100. `streak:<start>:<days>` pays 100/300/700/1,500/3,000/
  5,000 at 3/7/14/30/60/100 days of `xp_days`, on the day's first answer.
- **The rebuild keeps them**: `sh_xp_rebuild` replays only answers and goals; prize rows (and the old fix rows) stay. Link my devices
  copies them like any award row (a key already paid on the other device is skipped).

## More ways to earn crowns (migration_v92)

Sam, 2026-11-20: "yes want more ways to earn crowns", then, to the list with each amount in median study days (a median
study day earned about 950 crowns): "Yes and backpay". Seven prizes, each one `xp_awards` row with a key that pays once,
as many crowns as XP (`sh_is_prize`), never boosted; the amounts are in `sh_prizes()` and `PRIZES` in `widget/v3.js`.

| Prize | Pays | Key | Where it's paid |
|---|---|---|---|
| The first Tooth Fairy caught | 250 | `fairy` | `claim_fairy_v2(hub, visitor, gold)` (and the old `record_fairy`), through `sh_fairy` |
| The first Golden Tooth Fairy caught | 500 | `goldfairy` | `claim_fairy_v2` with `p_gold`; the catch is kept in `egg_events` with `qid` `gold` |
| A Golden Probe won (the class's first that day, per hub) | 300 | `probe:<hub>:<day>` | `claim_golden_probe_v2` (`first`), and the old `claim_golden_probe` |
| A perfect mock: 20+ questions, all right, none left out | 750 | `perfect:<hub>` | `sh_session_finish` (the reply's `perfect`) |
| Yesterday's misses (3+) all answered right today | 100 | `misses:<hub>:<day>` | `claim_misses_v2(visitor, hub)` (`n`, `left`), asked by `widget/hub-bank.js` when the set's every question is right |
| An idea of yours marked Shipped | 500 | `idea:<id>` | `admin_set_idea` (the reply's `paid`), to the author's primary id |
| The first answer after 7+ days without studying | 200 | `back:<day>` | `sh_streak_step` (in the answer's `bonus`, `n` the days away) |

- The Tooth Fairy is caught on the page, so only the first catch pays: a catch every minute can't be farmed.
- **Back pay** (in the migration, section 4, to a linked device's primary id): the first fairy catch of everyone who caught
  one, every Golden Probe ever won, each hub's first perfect mock in `mock_scores` (applied 2026-11-20: 42 fairies, 58 probes from 29 people, 8 perfect mocks from 7 people). Not the Golden Tooth Fairy (no record of
  which catches were golden before v92), a day back, yesterday's misses or ideas (none shipped had a student author).
- `widget/eggs.js` asks the new calls through `shGame.claim` (the reward card and the balance), and the old calls when
  the game layer or the new call isn't there. `tools/release/xp.js` section 14e checks all of it.

## Collections (migration_v75)

Sam, 2026-11-19: "in the timmy card i want there to be a button where you can view your collections of items bought in the
shop. holiday collections and other things. you can see your progress and all and completing a collection gives 1000 xp and
1000 crowns as a bonus". The view is `widget/place.js`'s (`openCollections`, over the place like the medal board); the
server says what's finished and pays the bonus.

- **What a collection is** (the calls are in [decisions](../decisions.md)): each season's set (`shop_items.season`, 14),
  each year-round collection (the new `shop_items.collection`, 20: `dino`, `moonbase`, `reef`, `desert`, `arcade`,
  `rockshow`, since migration_v104 `railroad`, `safari`, `rainforest`, `toyland`, `ballpark`, and since migration_v106
  `egypt`, `viking`, `southpole`, `buildsite`, `movies`, `library`, `raceway`, `golf`, `teaparty`; the same 160 rows as
  `COLLECTIONS` in `sets.mjs`; `shop_items_collection_check` names the keys, so a new collection widens it, and a second
  check keeps it off snacks, boosts, costumes, rank pieces and seasonal rows) and the ten rare costumes as one
  (`costumes`): 35. Only active rows count, and rank pieces are never
  one (earned, not bought). A collection whose every piece is a gift (Halloween 2026's) is finished for everyone and pays
  nothing (`pays` false).
- **`sh_collections(visitor)`** (internal): each collection's pieces and how many the visitor owns (`sh_owned`, so a
  gift and a linked device's buys count); `get_my_collections(p_visitor)` returns them as `{k, kind, n, have, done, pays,
  paid}`, seasons first, then the year-round ones, then the costumes.
- **`claim_collections_v2(p_visitor)`** pays every finished, paying, unpaid collection: one `xp_awards` row each, key
  `collection:<k>`, src `collection`, 1,000 (`sh_prizes()`'s `collection`; `PRIZES` in `widget/v3.js` has the same), and
  as a prize (`sh_is_prize`) it pays as many crowns. Not boosted. It returns `sh_prize_reply` with `won` (the keys paid
  now) and `collections`. The shop asks after a piece of a collection is bought (`widget/shop.js` `collCheck`, a
  banner on the "Got it" sheet); the view shows a **Claim** button for one finished before (or when the shop's call
  didn't go through). The key pays once: a second claim, a second device, Link my devices (copied like any award row)
  and the rebuild (prize rows stay) never pay it again. Selling a piece is impossible, so a finished collection stays
  finished; a piece added to a collection later makes it unfinished again, and its bonus stays paid.
- **The economy** ([earn-rates-stay-enjoyable](../rules/earn-rates-stay-enjoyable.md)): a season's set costs about 25,000
  crowns, a year-round collection 12,000-14,500 (v104's five 12,670-14,020, v106's nine 12,350-14,100) and the costumes 24,500, so
  the bonus gives back 4-8% of what it took. All 34 that pay make 34,000 XP and crowns at most.

## The exam-eve boss (migration_v97)

Idea board #4 ("a giant Plaque Boss on exam eve"; Sam set it Planned: "This could be fun. Maybe have an xp + gold crowns
reward"). The night before each exam in `hubs.js`, from 3 pm to midnight Central, one boss per hub, the Midnight Plaque:
every right answer anyone gives in that hub is a hit. It falls at its HP; everyone who landed a hit is paid.

- **The table**, `eve_bosses` (hub, day = the eve, exam_date, hp, the running count and how it ended): one row an eve, no
  visitor ids, closed to anon. **The After merge workflow writes it** from `hubs.js` (the `eves` step, on every push that
  changes `hubs.js`: [after-a-merge](../how-to/after-a-merge.md)): each live hub's exam's eve, HP from `sh_eve_prize()`
  (3,000) unless the exam says `eveBoss: <hp>` (100 to 100,000); `eveBoss: false` skips that exam. Only eves still to come
  move: a boss that has started or is settled is never changed. The migration seeds Review of Systems' two (Dec 2, Dec 9).
- **No hot row, nothing new in the answer save.** `record_answer_v2` is untouched: the hits are the answers it already
  writes (`personal_answers`, right, that hub, in the window). `sh_eve_count` counts them from an id found by a binary
  search on the primary key (`sh_answer_id_at`: answers are stamped in order, so ids and times agree), under an advisory
  try-lock, at most once every 20 s, by whichever page asks first (`get_eve_boss`) and every 10 minutes by pg_cron's
  `sh-eve-boss` (`sh_eve_tick`, which also settles it after midnight when nobody asks). The rest of the asks read one row
  plus the asker's own right answers in the window (the `(visitor_id, answered_at)` index).
- **The fall and the pay**: when the count reaches the HP, the fall is the HP-th right answer (`fell_id`, `fell_at`), and
  everyone with a right answer up to it gets one `xp_awards` row, key `eve:<hub>:<day>`, src `boss` (a prize: as many crowns
  as XP), `sh_eve_prize()`'s 250 + 25 a hit, at most 1,000 (30 hits and up), dated at the fall, to a linked device's primary id
  (its devices' hits added). In the same transaction, once: the key pays once, a second count finds the row settled.
  Midnight first: `settled_at` with no fall, nothing paid.
- **`get_eve_boss(p_hub, p_visitor)`** (anon): `{ ok, prize, you: { hits, pay, paid, crowns }, boss: { day, exam, state
  (soon, up, down, lost), starts, ends, hp, hits, left, people, fell_at, counted_at, now } }`, the eve's boss or, the day
  after, last night's; `boss: null` when the hub has none. Nothing per person but the caller's own.
- **The page** (`widget/eggs.js`, "the exam-eve boss"): asks only on an eve (an exam tomorrow in `SH_EXPORT.exams`) or, for
  the result, until noon on the exam's day; a few seconds after it opens, then every 30-38 s while it's up and the page is in
  view, at 3 pm when it opened before; never in a mock, with the boss switch off (Focus mode) or in a quiet spell (`shDb`).
  Between asks it adds its own right answers. The band under the bar (the regular boss stays away that night), Home's card
  (`[data-eveslot]` in `widget/hub.js`), a smaller card under Today in the Question Bank's side column while you answer
  (`[data-eveslot="side"]` in `widget/hub-bank.js`; Sam, 2026-11-22; not in a mock, and the column isn't drawn on a phone,
  where the band shows it), the moment when it falls (confetti, the reward card `sh:prize` src `eve` on the day
  it fell, once per device) or gets away. The dashboard's line under the live count is from the dates alone (`dash.js`
  `eveHTML`, no call). The art is `widget/hub-art/eveboss.js` (`window.SH_EVE_ART`, from `tools/figures/site/eveboss.mjs`;
  its contact sheet: `eveboss-sheet.mjs`), fetched on first use.
- **Every function is PL/pgSQL**, the two small ones every poll calls included (`sh_eve_prize`, `sh_eve_window`): a SQL
  function with its own `search_path` can't be inlined and is planned again on every call ([shared-infrastructure](shared-infrastructure.md),
  migration_v76). `tools/release/xp.js` 14f checks it.
- **Sized from the data** (2026-11-22, the 11 eves of exams since September): right answers in a hub from 3 pm to midnight
  on its eve, median 5,921 (2,971 to 12,974). At 3,000, 10 of the 11 would have fallen, the middle one at about 8 pm (the
  earliest 4:34 pm, on the Perio final's eve; the latest 11:45 pm). By the fall, most of the people who had hit it had 30 or
  more hits, so most would take the 1,000. The window, the HP and the pay are Sam's (2026-11-22: "open it from 3pm to
  midntight, hp is good, pay is good"); the building session had proposed 6 pm, when 8 of the 11 would have fallen.

## The weekly pennant (migration_v98)

Idea board #6 (a starter idea): "a weekly class challenge: answer 50 questions by Sunday and your Timmy gets that week's
pennant". Built 2026-11-22; Sam set the goal at 100, the prize at 500 and no pennant on a visit ("lets do 100, the rest
looks good", [decisions](../decisions.md)).

- **The week** is Monday 00:00 to Sunday 23:59:59 Central (`sh_week_of`: `date_trunc('week', <Central day>)`). **What counts**
  is every saved answer, in any hub and any part of it (practice, the drill, a mock, the arcade, Learn): `xp_days.n`, which
  `sh_xp_on_insert` adds to on every `personal_answers` insert, summed over the week's seven rows (`sh_week_n`). A flashcard
  isn't an answer. Linked devices count as one: Link my devices moves a device's answers to the main id, and the claim, the
  read and the sweep all resolve the main id first (`sh_week_me`) and also count any rows still under a device linked to
  it (a tab left open through the link), so the week is counted, made and paid under the main id.
- **The goal** is 100 (`sh_week_goal`, `WEEK_GOAL` in `widget/pet.js`, `GOAL` in `pennant.mjs`; Sam, 2026-11-22: "lets do
  100", over the idea's 50, [decisions](../decisions.md)). In the class's data for the 10 full weeks from Sep 7 to Nov 15
  (recounted 2026-11-22, totals only: 569 person-weeks of 159 people, linked devices as one), 64% of the weeks someone
  studied reached 100 and 77% reached 50; the median week was 192 answers. Busy weeks ran 69-78% at 100, quiet ones 23-48%,
  so the pennant is a stretch in a quiet week and a given in an exam week.
- **`week_pennants`** (`visitor_id`, `week` the Monday, `n` the answers when it was made, `at`, `how` `claim` or `sweep`),
  one row per person per week, closed to visitors. **`claim_week_v2(p_visitor)`** counts again under the main id's lock: under
  100 it answers `why: 'short'` with `n`; at 100 it makes the row and pays `week` (`sh_prizes()`: 500, `PRIZES` in
  `widget/v3.js` the same), once, key `week:<monday>`, as many crowns (`sh_is_prize`), never boosted, and answers
  `sh_prize_reply` with `week`, `n`, `pennant`, `class` and `have` (pennants in all). **`get_my_week_v2(p_visitor)`** answers
  `week`, `goal`, `n`, `done`, `class` and `pennants` (Mondays, newest first, at most 260) and `pays`. `class` is how many
  have that week's pennant, null under 5: the class challenge is each person's own 100 in one shared week, and the class sees
  only that total.
- **Monday's sweep** (`sh_week_sweep`, pg_cron `sh-week-pennants`, `17 7 * * 1` UTC: 1:17 am Central in winter): last week's
  people with 100 and no pennant (the tab closed on the 100th answer, an answer kept on the device and sent later) get it,
  dated Sunday 23:59:59 Central, `how` `sweep`, and its prize, under the main id (a linked device's rows are summed with
  it). One read of last week's
  `xp_days` rows, once a week.
- **Link my devices** moves the alias's pennants to the primary id (`visitor_links_pennants`); a week both had stays once.
  The prize of each device's pennant stays paid, as every prize two devices earned before they were linked.
- **Visiting** (`get_place`) is unchanged: a classmate's place shows no pennant, since which weeks someone reached 100 is a
  record of their studying.
- **On the page** the count is Timmy's days (`shPet.week()` in `widget/pet.js`: the bootstrap's `pet_days`, which are
  `xp_days`, with this device's log), so it costs no request. After an answer's reply (`sh:answer-paid`) or once the days
  are in, a page at 100 with no pennant asks `claim_week_v2` through `shGame.claim` (the reward card, the balance); a
  `short` reply waits three more answers. `get_my_week_v2` is asked at most every 30 minutes, and only by a page that shows
  the pennant (Home's Today card, Timmy's place, the dashboard after its first scroll or tap); its answer and a claim's are
  kept on the device (`sh_week`) and go out as `sh:week`. The art is `window.SH_PENNANT` (`tools/figures/site/pennant.mjs`,
  in `widget/hub-art.js`, so in both pages' bundles): the month's felt and badge, the week of the month as stars, the school
  year's sleeve; the newest flies from the lamp post at your own place (the place kit's `pennant` option).
- Every function is PL/pgSQL, the two the page calls included (`get_my_week_v2`, `claim_week_v2`), so their plans are kept
  ([shared-infrastructure](shared-infrastructure.md), migration_v76).
- `tools/release/xp.js` section 14g checks the week across the clock change, 99 and the 100th (a mock's), one prize, the
  class count from 5, two linked devices as one week (claimed from either, paid once under the main id), the sweep (a linked
  device's answers under its main id), Link my devices and the two page calls; `rls.js` the table and helpers closed.

## The mystery box, Studying now and the Crowns board (migration_v99)

From the idea board's "Drip for Timmy" (a classmate's idea, set Planned by Sam with the note: you can already visit other
Timmys, a way to pick the people online, and a mystery box). Three parts; one new table (`crowns_board`, a cache) and one
pg_cron job; no function replaced. Sam approved the box's numbers, its tail as it is, and who shows under Studying now
(2026-11-22: "The rest looks good to me"), and had the Study streaks board replaced by crowns on hand.

- **The rules** are one function, `sh_box_rules()`: the price (750 crowns), how many a Central day (3) and each rarity's
  share of the roll (Common 40, Uncommon 30, Rare 18, Epic 9, Legendary 3). Sam's call; the numbers in study days are in
  [decisions](../decisions.md).
- **What it can give** (`sh_box_pool(visitor)`): the everyday rotation's pieces (active, `rotates`, not the always-shelf,
  not a gift, no season, no rank tier; outfits, homes, scenes, yard pieces and upgrades), less what the visitor bought. Never
  a snack, a boost, a rare costume, a seasonal piece or a rank piece. A collection's piece (migration_v65) is in it, so a box
  can finish a collection: the shop's `collCheck` asks after it the way it does after a purchase.
- **The odds** (`sh_box_odds`): each rarity's share over the shares of the rarities that still have a piece for you, so
  owning every Legendary moves its 3 to the rest in proportion. `get_mystery_box(p_visitor)` gives the price, the day's
  limit and how many are left today, how many pieces are left for you of how many, each rarity's chance, left and of, and
  the balance: the page shows them all before the first tap. With no visitor: the box for someone who owns nothing.
- **`open_mystery_box(p_visitor, p_request)`** (`sh_box_open` with the date and the two rolls, for the tests): in one call
  under the same per-visitor lock as answers and purchases: a malformed id or request id (`bad`), a replay (the first
  answer with `repeat: true`, nothing opened) or another visitor's request id (`dup`), the day's limit (`today`), a pool
  with nothing left (`empty`: nothing charged), the balance (`balance`, with the balance and the price), then the rarity by
  the first roll and the piece by the second, among that rarity's pieces you don't have. It writes one `pet_purchases` row
  (`kind` `box`, the piece as `item_id`, the price, the request id, the Central day) and the `pet_inventory` row. So the
  wallet needs no change (spent is the sum of `pet_purchases.price`), `sh_owned` sees the piece at once, and the economy
  reads a box as a purchase of kind `box` (`tools/economy.sql`). The roll is `random()` on the server; the page never picks.
- **The client** (`widget/shop.js`): one `get_mystery_box` when the shop opens and after each purchase (with `get_my_shop`);
  without the function (before the migration) the box isn't drawn. A box's request id is made when its sheet opens and
  reused for every try from it, like a purchase's; a new one after each piece. The opening: the box shakes while the call
  is out (at least 800 ms), the lid comes off, then the piece with its rarity's burst and "Place it" or "Wear it". Its art
  is in `tools/figures/site/shop.mjs` (`SH_SHOP_ART`'s box, closed and open; `shop-sheets.mjs` draws its contact sheet).
- **Studying now: `get_studying_now(p_visitor)`**, for picking someone to visit. "Now" is a study ping in the last 3 minutes
  in any hub (`activity_pings`, the admin page's Live rule, migration_v50; a few minutes of rows on its time index). It gives
  `people`: everyone studying now who picked their own name for the boards (a `visitor_names` row) and whom `get_place` can
  open (XP, an answer streak or an arcade score), each once (a linked device under the id that remains), never the caller
  or the caller's linked devices, at most 50, by name; each with only `name`, `visit` (the visit key), `rank` (journey,
  tier, level) and `flair`, never an id, a hub, a section or a time. And `others`: how many people besides the caller are
  studying now, named or not, a number with nothing about who; `you`: whether the caller is. **Who shows** (the switch
  question, answered by the recommendation built, A): no switch, as for visiting (Sam, 2026-11-11, no opt-out), but only a
  name someone picked: the generated name never shows, so **Go back to a random name** takes you off the list.
  About 2 ms a call on a throwaway copy with 290,000 pings and 120 people studying.
- **Where you pick from**: the dashboard's leaderboard has a third tab, **Studying now** (`widget/dash.js`
  `drawNow`: asked when the tab is picked and every 60 s while it is shown, the page visible and no visit or dialog open),
  each row a visit as on the other boards (`data-dash="visit"`, the key on the row); a hub's More, under Timmy's place
  (`widget/hub-timmy.js` `moreNow`, asked once a page), each row a `data-sh-visit` button with `data-sh-now="row"` first,
  so a click count is `sh-now=row`, never the name in its label. A visit from either one goes through the list with the
  place's arrows ("Place 2 of 6 studying now": `nav.what` in `widget/place.js`). Without the function the tab hides itself
  and More draws nothing.
- **The Crowns board** (Sam, 2026-11-22: "Replace study streaks with crowns balance"): the dashboard leaderboard's second tab,
  in Study streaks' place, ranks the class by Shiny Gold Crowns on hand (`sh_wallet`'s balance: earned minus spent).
  `sh_wallet` sums a person's whole history (about 100 ms for a busy one), too slow to run for the whole class on a
  visitor's 3 s limit, so the balances are cached: **`crowns_board`** (`visitor_id`, `balance`, `xp`, `spent`, `at`; no
  public access) is refreshed by the pg_cron job **`sh-crowns-board`** every 2 minutes, `sh_crowns_refresh(8)`: at most
  8 people a run and never past 2 s, first whoever's XP or spending moved since their row (highest XP first), then anyone
  whose row is over an hour old; it drops linked devices (an alias) and anyone no longer in `xp_visitors`, and clears its
  own job log at minute 40. Right after the migration the cache is empty and fills in about 45 minutes (176 people).
  **`get_crowns_board_v2(p_visitor, p_limit)`** reads the cache, works out only the caller's own balance live (a linked
  device as its primary id), ranks by crowns (`rank()`, so ties share a place), and gives the top `p_limit` (at most 50)
  with more than 0 crowns, plus the caller's own row: `rnk`, `display_name`, `crowns`, `xp`, `journey`, `tier`, `level`,
  `step`, `is_me`, `flair`, `visit`, never an id. The dashboard (`widget/dash.js` `drawBoard`, `paintBoard`) draws it as
  the other boards: the top three on the stage with a coin, the rest as rows, each a visit; without the function the tab
  hides itself. `get_leaderboard_v2` (the streaks) stays in the database, unused by the dashboard.

## Crowns given by hand (migration_v100)

Sam, 2026-11-23: "Give [one account, by its leaderboard name] 50,000 crowns". Every other way to crowns pays XP with them
(a prize pays as many crowns as XP) or is worked out from XP, rank, trophies, medals or study time, so a grant through any
of them would have moved XP and rank too (50,000 XP is the Handpiece's Dark Matter, with its own 5,000 crowns). A gift is
crowns and nothing else.

- **`crown_gifts`** (`key` unique, `visitor_id`, `crowns` 1 to 1,000,000, `note` up to 200 characters, `at`): one row a
  gift, closed to visitors (RLS on, no grants). `sh_wallet` adds them to what was earned and returns them as `gifts`; no
  XP, rank, prize or class number moves, and they are spent like any crowns.
- **`sh_gift_crowns(visitor, key, crowns, note)`** gives one: to the id that remains when the devices are linked, once per
  key (the same key again gives nothing: `given` false), and it brings the person's Crowns board row up to date at once
  (the board's refresh only looks again at someone whose XP or spending moved, or after an hour). It answers `{ok, given,
  crowns, balance}`, or `{ok: false, error}` (`visitor`, `key`, `crowns`). Anon can't run it: **an agent gives a gift only
  when Sam asks**, through the Supabase connector (or Sam in the SQL editor), with a key such as `sam-<date>-<n>`, e.g.
  `select sh_gift_crowns('<visitor id>', 'sam-2026-11-23-1', 50000, 'From Sam')`. Find the visitor id from the leaderboard
  name in `visitor_names` (read-only), and say the name and the balance before and after in the chat only, never in the
  repo ([learner-data-privacy](../rules/learner-data-privacy.md)).
- **Link my devices** moves a linked device's gifts to the id that remains (the trigger `visitor_links_gifts`).
- **Never take one back** by deleting its row once some of it is spent: the balance would go below zero
  ([earn-rates-stay-enjoyable](../rules/earn-rates-stay-enjoyable.md)). The page shows no card for a gift: the balance
  just goes up the next time it is read.
- The economy audit (`tools/economy.sql` E3) leaves gifts out of the share of earned crowns that was spent, since they
  weren't earned by studying.
- The first, 2026-11-23: 50,000 crowns to one account, at Sam's request.

## The boards' tie order, and Link my devices' one rebuild (migration_v103)

- **A tie on a board is in one order**: by the name the board shows (case aside), then the id, on the Ranks board
  (`get_rank_board_v2`, PL/pgSQL since v103), the streaks board (`get_leaderboard_v2`), the right-in-a-row records
  (`get_correct_streak_stats_v2`), a hub's arcade board (`get_arcade_leaderboard_v2`) and the fairy board
  (`get_fairy_board`), as the Crowns board (`get_crowns_board_v2`) already was. Until then a tie came back in whatever order
  the database read the rows, so tied people could swap between two loads, and where a board stops at a number of rows (the
  streaks board, the fairy board, the records) who made the cut could change. A board that stops at a number of rows ranks
  first and works the names out only for a place within its limit. **A new board does the same**: order by the place, then
  `lower(<the name shown>)`, then the id. Not changed: Studying now (by name, at most 50), the cavity week (by the time
  claimed), and the boards from before the game layer, which no page calls.
- **Link my devices rebuilds XP once**: `redeem_link_code` sets `sh.linking` while it moves the second device's answers, so
  the answers' update trigger (`sh_xp_on_update`) skips its rebuild then, and the one rebuild at its end covers both ids.
  `sh_xp_replay` looks a boost up inline (`sh_xp_mult`'s own query) instead of calling `sh_xp_mult` for every answer. The
  results are the same row for row. Why: anon's calls stop after 3 s, and on the live database the links that finished
  from 2026-11-18 took 2.0 s on average (up to 2.7 s), while the Postgres logs held 24 that ran out of time and were rolled
  back (19 of them on the overloaded 2026-11-18). On a throwaway copy with a 10,000-answer visitor (the size of the top five
  on the live site) a link went from 770 to 350 ms. **Keep it that way**: anything added to `redeem_link_code` that changes
  answers runs inside `sh.linking`, or it pays for another whole rebuild; and anything that makes the rebuild slower makes
  linking slower for the people with the most answers, who are the ones most likely to link.
- **Timed on the live database** on 2026-11-25, 1:36 to 2:45 am Central (nobody studying, no other query running; each
  write in a call that rolled back). Before v103, one `sh_xp_rebuild` of the visitor with the most answers ran past 5 s
  and was canceled, inside `sh_xp_replay`'s insert into `xp_awards`; after v103 (08:14 UTC) the same call still did, at the
  same place. The throwaway copy's made-up 10,000-answer visitor takes 324 ms for the whole rebuild. The replay's body
  alone is cheap and all from cache: 0.35-0.57 s for the five heaviest after v103 (0.5-0.7 s before). v103 halves the
  work (one rebuild instead of two). Each statement of the heaviest visitor's rebuild, timed separately right after
  (rolled back): 1.2 s in all, the replay's insert into `xp_awards` 0.61 s, the `xp_days` insert 0.32 s, the `xp_seen`
  insert 0.19 s, the deletes 0.09 s, the rest under 20 ms; the replay function alone 0.57 s, then 0.33 s. So warm, the
  heaviest visitor's link fits under anon's 3 s, but both full calls that night that ran past 5 s were the first touch of
  the write path (the night's first heavy call, and the first after the migration replaced `sh_xp_replay`): a first, cold
  Link my devices for a heavy visitor can still run out of time. One full warm call right after took 0.80 s (rolled back),
  well under anon's 3 s. Cold pages or a slow minute on the shared CPU, the timings can't tell apart. The next cut is on the to-do list
  ([inbox](../tasks/inbox.md)). **Time this plain**: on the live database `explain analyze`'s per-node timing triples the
  replay's window plan (1,126 against 352 ms).

## Deep Pocket (migration_v111)

The boards hub's game, on `claude/boards-hub`; its plan is [TECH.md](../../docs/boards/game/TECH.md). None of it touches the answer save.

- **The save** (`game_saves`, `get_game_save`, `put_game_save`): one row a person, with a number. A page saves over the number it read; behind, it
  gets what's there, puts the two together itself (`merge()` in `src/boards/pocket/save.js`) and tries again. A linked device's save waits in `joined` for the page
  to do the same.
- **The weekly challenge** (`game_weeks`, `game_week_scores`): 16 questions from 16 units, told only once you start. The score is worked out from
  the first recorded answer to each after that.
- **The class boss** (`game_bosses`): 90% of the class's last four weeks of right answers as its health, 300 at least, counted every five minutes by the
  `sh-game` pg_cron job, which also opens the week and sweeps old rows nightly.
- **Visits and gifts** (`game_gifts`): by visit key, only for people who chose a name; a visit returns the clinic and the name.

## Tests

`node tools/release/game.js` tests Deep Pocket's part alone, in ten seconds.


`node tools/release/xp.js` builds a throwaway database from `supabase/schema.sql` with made-up history, applies the pending
migrations as the release will, and checks all of the above (about 750 checks, the prizes of migration_v68 in section 14c, the mystery box, Studying now and the Crowns board of migration_v99 in section 18, the crowns given by hand of migration_v100 in section 19, the boards' tie order and the one rebuild of Link my devices of migration_v103 in section 21, the collections of migration_v75 in 14d, the exam-eve boss of migration_v97 in 14f, the shop's client in section 13b and Learn and Flashcards' in 14b: a replayed call, a double tap and a linked device
among them, the rebuild against the live calls, the catalog against `tools/figures/site/sets.mjs`, three years of shelves
day by day, a place opened from a board row, and a random visit going through the whole class, in 14a). `node tools/release/rls.js` applies the pending migrations too, seeds
the new tables and calls every function a visitor can run with one visitor's id, failing if another visitor's id comes back;
`rls-expectations.json` also lists what must be closed to anon altogether (`anonNone`: `visit_secret`, `card_reviews`;
`anonNoRun`: `sh_visit_key`, `sh_card`, `sh_cards_on_link`; `eve_bosses` and the eve boss's internal functions), and it checks that a place, a random place and the boards give a key, never an id, and that every board row has one.
`admin-ops.js` and `retention.js` run with them in place. CI runs all four. `tools/release/rls-audit.sql` checks the same
two lists on the live database once the migration is applied.

Related: [the release](../tasks/done/2026-11-06-redesign-release.md) · [phase 5](../tasks/done/2026-11-05-redesign-phase-5-backend.md) ·
[event-taxonomy](event-taxonomy.md) · [analytics-retention](analytics-retention.md) ·
[learner-data-privacy](../rules/learner-data-privacy.md) · [shared-infrastructure](shared-infrastructure.md)
