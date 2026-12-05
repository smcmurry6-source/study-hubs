---
type: task
status: done
hub: widget
created: 2026-11-29
requested-by: Sam
due:
waiting-on:
agent: Claude Code
pr: https://github.com/smcmurry6-source/study-hubs/pull/581
---

# Five more year-round collections for Timmy: Railroad, Safari, Rainforest, Toyland and Ballpark

## Goal

Sam, 2026-11-29: "Lets make 5 more collections for timmy". Five more year-round collections like the first six
([more cosmetics](2026-11-18-more-cosmetics.md)): eight pieces each, in the everyday rotation all year, and each its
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

- [x] The five packs drawn, each checked (`node tools/figures/site/build.mjs --pack <k> --dry`) and looked at on its
  contact sheet, light and dark
- [x] The stilt house's roof fixed (Sam: "The rainforest hut roof looks wonky. Theres a weird line.")
- [x] A second agent's polish pass over all five packs once they're drawn (Sam: "have a second agent go over all the art to
  polish and refine when all collections finish")
- [x] `node tools/figures/site/build.mjs` and `--check`; the generated files committed
- [x] `migration_v104.sql` tested on a throwaway copy (`node tools/release/xp.js`), the fast checks and the smoke test pass
- [x] Contact sheets of all five sent to Sam; Sam's look and "merge"
- [x] After the merge, once the drawings are live: `migration_v104.sql` applied through the connector, appended to
  `supabase/schema.sql` and its line taken out of `supabase/pending-migrations.txt` (a small follow-up PR)
- [x] About page, Ask Timmy's site help, game-server, `DEPLOY_NOTES.md`, the changelog line, this note's Outcome

## Log

- 2026-11-29: planned and started (Claude Code): `sets.mjs`, `migration_v104.sql` and the tests first; the five packs
  drawn in parallel, each by its own agent.
- 2026-11-29: Ballpark, Toyland, Rainforest and Safari drawn and looked at; Toyland's plank path redrawn as puzzle pieces (it
  read as train tracks), Safari's lion mane made to read as a lion (it read as a sunflower). Sam, on the Rainforest sheet:
  "The rainforest hut roof looks wonky. Theres a weird line. Also have a second agent go over all the art to polish and
  refine when all collections finish". The roof went back to its drawer; the polish pass waits for Railroad.
- 2026-11-29: the roof fixed (the top outline ran across both front faces; a vine carried the hip line down the wall).
  Railroad drawn. A second agent polished all five, keeping every piece's id, idea and look: the depot's front gable made one
  slope (its far slope drew a bold V), the overall straps and the coat's sleeves fitted, the rocking horse's head redrawn
  with its eye showing, the cotton cloud's ink ticks softened, the mobile's moon clear of the blocks, the popcorn as kernels,
  the jeep's tent straps as bands, the macaws' tails tapered, the cliff's moss and both waterfalls' lips redrawn, the stilt
  house given a snow cap (it turned white all over), the toucan's tail moved behind Timmy's head, and round ink joins on the
  outfits that threw sharp corners. Every pack passes `--pack <k> --dry`; the full build, `--check` and the kit committed.
- 2026-11-29: the smoke test's Collections count went from 21 to 26 (14 sets, 11 year-round, the costumes) once the kit was
  built; `node tools/release/xp.js` (845 checks), the fast checks and the smoke test passed, and CI was green on 1dfef61. The
  contact sheets of all five, light and dark, went to Sam. Sam asked what happened to "the jurrasic one": nothing, it is Dino
  valley, one of the first six, still in the shop with all eight pieces; its sheet went to Sam. Sam: "Merge".
- 2026-11-29: [#581](https://github.com/smcmurry6-source/study-hubs/pull/581) merged (dc97e59). Once the site served the five
  set files and `sw.js` sh-v83, `migration_v104.sql` was applied through the connector in one call at about 11:53 UTC (5:53 am
  Central): none of the 40 ids there before; after, 308 catalog rows, eleven collections of 8, `shop_items_collection_check`
  valid with the eleven keys, and `sh_collections` lists 26 collections, 25 that pay, for a made-up visitor id. Appended to
  `supabase/schema.sql` and taken off `supabase/pending-migrations.txt` in a small follow-up PR.

## Outcome

Shipped in [#581](https://github.com/smcmurry6-source/study-hubs/pull/581) and live with `migration_v104.sql` (2026-11-29):
five more year-round collections in Timmy's shop, Railroad, Safari, Rainforest, Toyland and Ballpark, eight pieces each in
the everyday rotation, each its own card in Collections with the 1,000 XP and 1,000 crowns bonus. Each pack was drawn by its
own agent and polished by a second (Sam's ask), the stilt house's roof fixed on Sam's word. Collections now lists 26 (25 that
pay).
