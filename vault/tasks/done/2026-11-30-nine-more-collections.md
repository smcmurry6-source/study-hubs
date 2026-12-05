---
type: task
status: done
hub: widget
created: 2026-11-30
requested-by: Sam
due:
waiting-on:
agent: Claude Code
pr: https://github.com/smcmurry6-source/study-hubs/pull/591
---

# Nine more year-round collections for Timmy: Ancient Egypt to Tea party

## Goal

Sam, 2026-11-30: "Add 9 more timmy collections. Have subagent do a second pass for polishing and perfecting the art".
Nine more year-round collections like the first eleven ([more cosmetics](2026-11-18-more-cosmetics.md),
[five more](2026-11-29-five-more-collections.md)): eight pieces each, in the everyday rotation all year, and each its
own card in the Collections view with the 1,000 XP and 1,000 crowns bonus for finishing it
([collections](2026-11-19-shop-collections.md)).

## Context

- How collections are drawn and listed: [draw-a-seasonal-set](../../how-to/draw-a-seasonal-set.md) (`COLLECTIONS` in
  `tools/figures/site/sets.mjs`, one pack each in `tools/figures/site/packs/`); the server side:
  [game-server](../../reference/game-server.md) ("Shiny Gold Crowns and the shop" and "Collections (migration_v75)").
- Rules: [every-hub-gets-its-own-art](../../rules/every-hub-gets-its-own-art.md) (the house style),
  [earn-rates-stay-enjoyable](../../rules/earn-rates-stay-enjoyable.md) (prices in their rarity bands, the bonus),
  [about-page](../../rules/about-page.md), [preview-and-release-test](../../rules/preview-and-release-test.md) (Sam looks at the
  contact sheets before it merges).

## The plan (the agent's, from Sam's one line; [decisions](../../decisions.md))

- **The themes**, picked to overlap nothing already in the shop (ruled out: a castle or knights, the everyday Castle and
  the Silver knight's helm; a circus, July 4th's Fairgrounds and Ferris wheel; a ski lodge, the winter set; a pirate cove,
  the Pirate costume and the Sunken treasure chest; a mad-science lab, the White coat and Safety glasses):
  **Ancient Egypt** (`egypt`), **Viking fjord** (`viking`), **South Pole** (`southpole`), **Building site**
  (`buildsite`), **Movie night** (`movies`), **Library** (`library`), **Raceway** (`raceway`), **Golf course** (`golf`)
  and **Tea party** (`teaparty`; no sugar in it, Timmy is a tooth).
- **Each one** like the first eleven: a Legendary home, an Epic scene, outfits Common / Uncommon / Rare, yard pieces
  Uncommon / Rare / Epic, priced inside the bands at 12,350-14,100 crowns a collection (the first eleven: 12,000-14,500).
- **The server:** `migration_v106.sql`, 72 rows into `shop_items` with their `collection`, generated from
  `allCollectionItems()`, and `shop_items_collection_check` widened to the twenty keys. No function changes. Applied after
  the merge, once the site has published the drawings.
- **The client:** nothing but the built kit. The Collections view, the customizer and the shop read the kit's list.
- **The art:** each pack drawn by its own agent; then a second agent, one that didn't draw it, goes over every piece to
  polish it (Sam's ask).

## Done when

- [x] The nine packs drawn, each checked (`node tools/figures/site/build.mjs --pack <k> --dry`) and looked at on its
  contact sheet, light and dark
- [x] A second agent's polish pass over all nine packs (Sam: "Have subagent do a second pass for polishing and perfecting
  the art")
- [x] `node tools/figures/site/build.mjs` and `--check`; the generated files committed
- [x] `migration_v106.sql` tested on a throwaway copy (`node tools/release/xp.js`), the fast checks and the smoke test pass
- [x] Contact sheets of all nine sent to Sam; Sam's look and "merge"
- [x] After the merge, once the drawings are live: `migration_v106.sql` applied through the connector, appended to
  `supabase/schema.sql` and its line taken out of `supabase/pending-migrations.txt` (a small follow-up PR)
- [x] About page, Ask Timmy's site help, game-server, `DEPLOY_NOTES.md`, the changelog line, this note's Outcome

## Log

- 2026-11-30: planned and started (Claude Code): `sets.mjs`, `migration_v106.sql` and the tests first; the nine packs
  drawn in parallel, each by its own agent.
- 2026-11-30 to 2026-12-01: the account's usage limit stopped the agents three times (twice the 5-hour limit, once the
  weekly one); each pack is saved as it is written, so they picked up where they stopped. All nine drawn and passing
  `--pack <k> --dry`. The polish pass ran three packs at a time, one fresh agent a pack. What it changed most: Viking's
  forge laid out again and the gable's dragon heads leveled; the Library's house redrawn with fewer, thicker books and its
  tower made a steady spiral; South Pole's three yard pieces opened up (the snow tractor larger, a penguin riding on it);
  Building site's cement mixer and wheelbarrow redrawn, the digger's arm opened; Egypt's Nile given open water and the
  sailboat moved into the sun's path, the obelisk's carvings made clean lines, the sphinx warmer stone with a haunch;
  Movie night's blade sign, camera and megaphone enlarged; Raceway's go-kart and podium simplified; Golf's visor lifted off
  Timmy's eyes, the cart lowered and enlarged; Tea party's teacup stack and teacup ride redrawn, three lines that mentioned
  sugar (as something Timmy refuses) taken out, and the garden table redrawn when it read as a frosted cake on the sheet.
- 2026-12-01: `main` had taken `migration_v105` meanwhile (Boards T-13), so this one became `migration_v106.sql`; `sw.js`
  sh-v86 after the merge.
- 2026-12-01: the contact sheets of all nine went to Sam, light and dark, with what was still weakest in each said
  plainly. Sam: "Looks good. Merge". #591 merged with every check green (the database suite and the every-hub smoke test
  had passed here too, once, on the final code). At about 09:00 UTC (3:00 am Central), once the site served the nine set
  files and `sw.js` sh-v86, `migration_v106.sql` went in through the connector in one call (from the file at 426cd6a): none
  of the 72 ids there before; after, 380 catalog rows, twenty collections of 8, the 72 new rows' checksum equal to the
  file's, `shop_items_collection_check` valid with the twenty keys, and `sh_collections` listing 35 collections, 34 that
  pay. Appended to `supabase/schema.sql` and off the pending list in the follow-up PR, [#596](https://github.com/smcmurry6-source/study-hubs/pull/596).

## Outcome

Shipped in [#591](https://github.com/smcmurry6-source/study-hubs/pull/591) and live with `migration_v106.sql` (2026-12-01):
nine more year-round collections in Timmy's shop, Ancient Egypt, Viking fjord, South Pole, Building site, Movie night,
Library, Raceway, Golf course and Tea party, eight pieces each in the everyday rotation, each its own card in Collections
with the 1,000 XP and 1,000 crowns bonus. Each pack was drawn by its own agent and polished by a second one that hadn't
drawn it (Sam's ask). Collections now lists 35 (34 that pay); the shop's catalog is 380 rows.

What the polish pass left less than perfect, as told to Sam with the sheets (Sam: "Looks good"): the sphinx's body is
blocky, the Viking forge is busy, the snow tractor is stubby, the racing suit is modest and the go-kart the least crisp of
the Raceway's pieces, the Golf lodge reads as golf mostly in its own scene, and the yard pieces' egg animations and the
homes' snow variants were checked by the build, not looked at one by one. Any of them can be redrawn in its pack
(`tools/figures/site/packs/<k>.mjs`) without touching the server.
