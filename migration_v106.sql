-- v106 (2026-11-30; written as v105, renumbered when Boards T-13 took that number on main): nine more year-round collections for Timmy's place. Sam: "Add 9 more timmy collections".
-- 72 new rows in the shop's catalog, and the list of year-round collections widened to take them; no function changes:
--   - Ancient Egypt, Viking fjord, South Pole, Building site, Movie night, Library, Raceway, Golf course and Tea party,
--     eight pieces each like the first eleven (migration_v65, migration_v104): a Legendary home, an Epic scene, outfits
--     Common / Uncommon / Rare and yard pieces Uncommon / Rare / Epic, in the everyday rotation (season null, rotates), so
--     the daily and weekly picks draw from them with the rest. Exactly the new part of allCollectionItems() of
--     tools/figures/site/sets.mjs (tools/release/xp.js checks the whole list), drawn in
--     tools/figures/site/packs/<collection>.mjs;
--   - shop_items.collection names its collection (migration_v75), so each is a collection of its own in the Collections
--     view, and finishing one pays 1,000 XP and 1,000 crowns once (claim_collections_v2, unchanged). Each costs 12,350 to
--     14,100 crowns, like the first eleven (12,000 to 14,500), so the bonus gives back 7-8% of it.
-- Every price is inside its rarity's band (the table's check). sh_collections, sh_shop_day, buy_item, equip_item and
-- get_my_shop already list, sell and equip any active row by its kind and collection. Written and tested on a throwaway copy
-- of supabase/schema.sql (tools/release/xp.js). Apply after the pages that draw these pieces are live, so the daily picks
-- never show a piece before its drawing has shipped. No backfill and no scan beyond the 308-row catalog: any hour.

set local lock_timeout = '3s';

-- the year-round collections a row may name: the first eleven (migration_v75, migration_v104) and the nine new ones
alter table public.shop_items drop constraint if exists shop_items_collection_check;
alter table public.shop_items add constraint shop_items_collection_check
  check (collection in ('dino', 'moonbase', 'reef', 'desert', 'arcade', 'rockshow', 'railroad', 'safari', 'rainforest', 'toyland', 'ballpark', 'egypt', 'viking', 'southpole', 'buildsite', 'movies', 'library', 'raceway', 'golf', 'teaparty'));

insert into public.shop_items (id, name, kind, rarity, price, season, slot, hp, boost_minutes, boost_mult, shelf, rotates, sort, collection) values
  ('pyramid-house', 'Pyramid house', 'home', 'legendary', 6500, null, null, null, null, null, false, true, 3111, 'egypt'),
  ('nile-sunset', 'The Nile at sunset', 'scene', 'epic', 2400, null, null, null, null, null, false, true, 3112, 'egypt'),
  ('scarab-collar', 'Scarab collar', 'outfit', 'common', 150, null, null, null, null, null, false, true, 3113, 'egypt'),
  ('pharaoh-headdress', 'Pharaoh''s headdress', 'outfit', 'uncommon', 400, null, null, null, null, null, false, true, 3114, 'egypt'),
  ('pharaoh-robes', 'Pharaoh''s crown, crook and flail', 'outfit', 'rare', 950, null, null, null, null, null, false, true, 3115, 'egypt'),
  ('palm-oasis', 'Date palm oasis', 'yard', 'uncommon', 350, null, null, null, null, null, false, true, 3116, 'egypt'),
  ('obelisk', 'Obelisk', 'yard', 'rare', 900, null, null, null, null, null, false, true, 3117, 'egypt'),
  ('sphinx', 'Smiling sphinx', 'yard', 'epic', 2200, null, null, null, null, null, false, true, 3118, 'egypt'),
  ('longhouse', 'Viking longhouse', 'home', 'legendary', 6000, null, null, null, null, null, false, true, 3121, 'viking'),
  ('misty-fjord', 'Misty fjord', 'scene', 'epic', 2600, null, null, null, null, null, false, true, 3122, 'viking'),
  ('braided-beard', 'Braided beard', 'outfit', 'common', 150, null, null, null, null, null, false, true, 3123, 'viking'),
  ('horned-helmet', 'Horned helmet', 'outfit', 'uncommon', 400, null, null, null, null, null, false, true, 3124, 'viking'),
  ('fur-cloak', 'Fur cloak and round shield', 'outfit', 'rare', 950, null, null, null, null, null, false, true, 3125, 'viking'),
  ('rune-stone', 'Rune stone', 'yard', 'uncommon', 350, null, null, null, null, null, false, true, 3126, 'viking'),
  ('forge', 'Forge and anvil', 'yard', 'rare', 900, null, null, null, null, null, false, true, 3127, 'viking'),
  ('longship', 'Dragon-prow longship', 'yard', 'epic', 2400, null, null, null, null, null, false, true, 3128, 'viking'),
  ('polar-station', 'Polar research station', 'home', 'legendary', 6000, null, null, null, null, null, false, true, 3131, 'southpole'),
  ('iceberg-bay', 'Iceberg bay', 'scene', 'epic', 2400, null, null, null, null, null, false, true, 3132, 'southpole'),
  ('earmuffs', 'Earmuffs', 'outfit', 'common', 120, null, null, null, null, null, false, true, 3133, 'southpole'),
  ('parka', 'Expedition parka', 'outfit', 'uncommon', 400, null, null, null, null, null, false, true, 3134, 'southpole'),
  ('penguin-suit', 'Penguin suit', 'outfit', 'rare', 950, null, null, null, null, null, false, true, 3135, 'southpole'),
  ('ice-fishing', 'Ice fishing hole', 'yard', 'uncommon', 350, null, null, null, null, null, false, true, 3136, 'southpole'),
  ('penguin-slide', 'Penguin slide', 'yard', 'rare', 900, null, null, null, null, null, false, true, 3137, 'southpole'),
  ('snowcat', 'Snow tractor', 'yard', 'epic', 2200, null, null, null, null, null, false, true, 3138, 'southpole'),
  ('scaffold-house', 'House under construction', 'home', 'legendary', 5500, null, null, null, null, null, false, true, 3141, 'buildsite'),
  ('crane-skyline', 'Cranes on the skyline', 'scene', 'epic', 2200, null, null, null, null, null, false, true, 3142, 'buildsite'),
  ('hard-hat', 'Hard hat', 'outfit', 'common', 150, null, null, null, null, null, false, true, 3143, 'buildsite'),
  ('hi-vis-vest', 'Hi-vis vest', 'outfit', 'uncommon', 300, null, null, null, null, null, false, true, 3144, 'buildsite'),
  ('tool-belt', 'Tool belt and blueprint', 'outfit', 'rare', 800, null, null, null, null, null, false, true, 3145, 'buildsite'),
  ('traffic-cones', 'Traffic cones and barrier', 'yard', 'uncommon', 300, null, null, null, null, null, false, true, 3146, 'buildsite'),
  ('cement-mixer', 'Cement mixer', 'yard', 'rare', 900, null, null, null, null, null, false, true, 3147, 'buildsite'),
  ('digger', 'Yellow digger', 'yard', 'epic', 2200, null, null, null, null, null, false, true, 3148, 'buildsite'),
  ('movie-palace', 'Movie palace', 'home', 'legendary', 6500, null, null, null, null, null, false, true, 3151, 'movies'),
  ('premiere-night', 'Premiere night', 'scene', 'epic', 2400, null, null, null, null, null, false, true, 3152, 'movies'),
  ('three-d-glasses', '3D glasses', 'outfit', 'common', 150, null, null, null, null, null, false, true, 3153, 'movies'),
  ('directors-megaphone', 'Director''s cap and megaphone', 'outfit', 'uncommon', 400, null, null, null, null, null, false, true, 3154, 'movies'),
  ('usher-uniform', 'Usher''s uniform and flashlight', 'outfit', 'rare', 900, null, null, null, null, null, false, true, 3155, 'movies'),
  ('directors-chair', 'Director''s chair', 'yard', 'uncommon', 350, null, null, null, null, null, false, true, 3156, 'movies'),
  ('movie-camera', 'Movie camera', 'yard', 'rare', 1000, null, null, null, null, null, false, true, 3157, 'movies'),
  ('drive-in-screen', 'Drive-in screen', 'yard', 'epic', 2400, null, null, null, null, null, false, true, 3158, 'movies'),
  ('book-house', 'House of books', 'home', 'legendary', 6000, null, null, null, null, null, false, true, 3161, 'library'),
  ('popup-valley', 'Pop-up book valley', 'scene', 'epic', 2400, null, null, null, null, null, false, true, 3162, 'library'),
  ('reading-glasses', 'Reading glasses', 'outfit', 'common', 120, null, null, null, null, null, false, true, 3163, 'library'),
  ('bookworm', 'Bookworm', 'outfit', 'uncommon', 350, null, null, null, null, null, false, true, 3164, 'library'),
  ('owl-hood', 'Wise owl hood', 'outfit', 'rare', 900, null, null, null, null, null, false, true, 3165, 'library'),
  ('reading-chair', 'Reading lamp and armchair', 'yard', 'uncommon', 400, null, null, null, null, null, false, true, 3166, 'library'),
  ('globe', 'Spinning globe', 'yard', 'rare', 900, null, null, null, null, null, false, true, 3167, 'library'),
  ('book-tower', 'Tower of books', 'yard', 'epic', 2000, null, null, null, null, null, false, true, 3168, 'library'),
  ('pit-garage', 'Pit-lane garage', 'home', 'legendary', 6000, null, null, null, null, null, false, true, 3171, 'raceway'),
  ('race-circuit', 'Race day circuit', 'scene', 'epic', 2400, null, null, null, null, null, false, true, 3172, 'raceway'),
  ('checkered-flag', 'Checkered flag', 'outfit', 'common', 150, null, null, null, null, null, false, true, 3173, 'raceway'),
  ('racing-helmet', 'Racing helmet', 'outfit', 'uncommon', 450, null, null, null, null, null, false, true, 3174, 'raceway'),
  ('racing-suit', 'Driver''s racing suit', 'outfit', 'rare', 1000, null, null, null, null, null, false, true, 3175, 'raceway'),
  ('tire-stack', 'Tire stack', 'yard', 'uncommon', 300, null, null, null, null, null, false, true, 3176, 'raceway'),
  ('go-kart', 'Go-kart', 'yard', 'rare', 1000, null, null, null, null, null, false, true, 3177, 'raceway'),
  ('podium', 'Winner''s podium', 'yard', 'epic', 2000, null, null, null, null, null, false, true, 3178, 'raceway'),
  ('golf-lodge', 'Golf lodge', 'home', 'legendary', 5500, null, null, null, null, null, false, true, 3181, 'golf'),
  ('rolling-fairways', 'Rolling fairways', 'scene', 'epic', 2200, null, null, null, null, null, false, true, 3182, 'golf'),
  ('golf-visor', 'Golf visor', 'outfit', 'common', 120, null, null, null, null, null, false, true, 3183, 'golf'),
  ('argyle-vest', 'Argyle sweater vest', 'outfit', 'uncommon', 350, null, null, null, null, null, false, true, 3184, 'golf'),
  ('plus-fours', 'Plus-fours and a putter', 'outfit', 'rare', 850, null, null, null, null, null, false, true, 3185, 'golf'),
  ('golf-bag', 'Golf bag', 'yard', 'uncommon', 350, null, null, null, null, null, false, true, 3186, 'golf'),
  ('putting-green', 'Putting green', 'yard', 'rare', 900, null, null, null, null, null, false, true, 3187, 'golf'),
  ('golf-cart', 'Golf cart', 'yard', 'epic', 2200, null, null, null, null, null, false, true, 3188, 'golf'),
  ('teapot-house', 'Teapot house', 'home', 'legendary', 6500, null, null, null, null, null, false, true, 3191, 'teaparty'),
  ('tea-terraces', 'Tea terraces', 'scene', 'epic', 2400, null, null, null, null, null, false, true, 3192, 'teaparty'),
  ('teacup-hat', 'Teacup hat', 'outfit', 'common', 150, null, null, null, null, null, false, true, 3193, 'teaparty'),
  ('tea-cozy', 'Tea cozy', 'outfit', 'uncommon', 350, null, null, null, null, null, false, true, 3194, 'teaparty'),
  ('hatter-hat', 'Hatter''s top hat and bow tie', 'outfit', 'rare', 900, null, null, null, null, null, false, true, 3195, 'teaparty'),
  ('teacup-stack', 'Stack of teacups', 'yard', 'uncommon', 350, null, null, null, null, null, false, true, 3196, 'teaparty'),
  ('tea-table', 'Garden tea table', 'yard', 'rare', 900, null, null, null, null, null, false, true, 3197, 'teaparty'),
  ('teacup-ride', 'Spinning teacup ride', 'yard', 'epic', 2200, null, null, null, null, null, false, true, 3198, 'teaparty')
on conflict (id) do nothing;
