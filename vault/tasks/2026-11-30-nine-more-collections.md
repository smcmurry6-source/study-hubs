---
type: task
status: in-progress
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
Nine more year-round collections like the first eleven ([more cosmetics](done/2026-11-18-more-cosmetics.md),
[five more](done/2026-11-29-five-more-collections.md)): eight pieces each, in the everyday rotation all year, and each its
own card in the Collections view with the 1,000 XP and 1,000 crowns bonus for finishing it
([collections](done/2026-11-19-shop-collections.md)).

## Context

- How collections are drawn and listed: [draw-a-seasonal-set](../how-to/draw-a-seasonal-set.md) (`COLLECTIONS` in
  `tools/figures/site/sets.mjs`, one pack each in `tools/figures/site/packs/`); the server side:
  [game-server](../reference/game-server.md) ("Shiny Gold Crowns and the shop" and "Collections (migration_v75)").
- Rules: [every-hub-gets-its-own-art](../rules/every-hub-gets-its-own-art.md) (the house style),
  [earn-rates-stay-enjoyable](../rules/earn-rates-stay-enjoyable.md) (prices in their rarity bands, the bonus),
  [about-page](../rules/about-page.md), [preview-and-release-test](../rules/preview-and-release-test.md) (Sam looks at the
  contact sheets before it merges).

## The plan (the agent's, from Sam's one line; [decisions](../decisions.md))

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
- [ ] `node tools/figures/site/build.mjs` and `--check`; the generated files committed
- [ ] `migration_v106.sql` tested on a throwaway copy (`node tools/release/xp.js`), the fast checks and the smoke test pass
- [ ] Contact sheets of all nine sent to Sam; Sam's look and "merge"
- [ ] After the merge, once the drawings are live: `migration_v106.sql` applied through the connector, appended to
  `supabase/schema.sql` and its line taken out of `supabase/pending-migrations.txt` (a small follow-up PR)
- [ ] About page, Ask Timmy's site help, game-server, `DEPLOY_NOTES.md`, the changelog line, this note's Outcome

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

## Outcome
