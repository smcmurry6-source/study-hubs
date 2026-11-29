---
type: task
status: in-progress
hub: widget
created: 2026-11-29
requested-by: Sam
due:
waiting-on:
agent: Claude Code
pr:
---

# Five more year-round collections for Timmy: Railroad, Safari, Rainforest, Toyland and Ballpark

## Goal

Sam, 2026-11-29: "Lets make 5 more collections for timmy". Five more year-round collections like the first six
([more cosmetics](done/2026-11-18-more-cosmetics.md)): eight pieces each, in the everyday rotation all year, and each its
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

- **The themes**, picked to overlap nothing already in the shop (the everyday Treehouse, Hammock, Aviator cap, Graduation
  cap and "Above the clouds" ruled out an airfield, a jungle treehouse and a campus): **Railroad** (`railroad`),
  **Safari** (`safari`), **Rainforest** (`rainforest`), **Toyland** (`toyland`), **Ballpark** (`ballpark`).
- **Each one** like the first six: a Legendary home, an Epic scene, outfits Common / Uncommon / Rare, yard pieces
  Uncommon / Rare / Epic, priced inside the bands at 12,670-14,020 crowns a collection (the first six: 12,000-14,500).
- **The server:** `migration_v104.sql`, 40 rows into `shop_items` with their `collection`, and
  `shop_items_collection_check` widened to the eleven keys. No function changes. Applied after the merge, once the site
  has published the drawings.
- **The client:** nothing but the built kit. The Collections view, the customizer and the shop read the kit's list.

## Done when

- [ ] The five packs drawn, each checked (`node tools/figures/site/build.mjs --pack <k> --dry`) and looked at on its
  contact sheet, light and dark
- [ ] The stilt house's roof fixed (Sam: "The rainforest hut roof looks wonky. Theres a weird line.")
- [ ] A second agent's polish pass over all five packs once they're drawn (Sam: "have a second agent go over all the art to
  polish and refine when all collections finish")
- [ ] `node tools/figures/site/build.mjs` and `--check`; the generated files committed
- [ ] `migration_v104.sql` tested on a throwaway copy (`node tools/release/xp.js`), the fast checks and the smoke test pass
- [ ] Contact sheets of all five sent to Sam; Sam's look and "merge"
- [ ] After the merge, once the drawings are live: `migration_v104.sql` applied through the connector, appended to
  `supabase/schema.sql` and its line taken out of `supabase/pending-migrations.txt` (a small follow-up PR)
- [ ] About page, Ask Timmy's site help, game-server, `DEPLOY_NOTES.md`, the changelog line, this note's Outcome

## Log

- 2026-11-29: planned and started (Claude Code): `sets.mjs`, `migration_v104.sql` and the tests first; the five packs
  drawn in parallel, each by its own agent.
- 2026-11-29: Ballpark, Toyland, Rainforest and Safari drawn and looked at; Toyland's plank path redrawn as puzzle pieces (it
  read as train tracks), Safari's lion mane made to read as a lion (it read as a sunflower). Sam, on the Rainforest sheet:
  "The rainforest hut roof looks wonky. Theres a weird line. Also have a second agent go over all the art to polish and
  refine when all collections finish". The roof went back to its drawer; the polish pass waits for Railroad.
