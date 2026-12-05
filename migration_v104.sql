-- v104 (2026-11-29): five more year-round collections for Timmy's place. Sam: "Lets make 5 more collections for timmy".
-- 40 new rows in the shop's catalog, and the list of year-round collections widened to take them; no function changes:
--   - Railroad, Safari, Rainforest, Toyland and Ballpark, eight pieces each like the first six (migration_v65): a Legendary
--     home, an Epic scene, outfits Common / Uncommon / Rare and yard pieces Uncommon / Rare / Epic, in the everyday rotation
--     (season null, rotates), so the daily and weekly picks draw from them with the rest. Exactly the new part of
--     allCollectionItems() of tools/figures/site/sets.mjs (tools/release/xp.js checks the whole list), drawn in
--     tools/figures/site/packs/<collection>.mjs;
--   - shop_items.collection names its collection (migration_v75), so each is a collection of its own in the Collections
--     view, and finishing one pays 1,000 XP and 1,000 crowns once (claim_collections_v2, unchanged). Each costs 12,670 to
--     14,020 crowns, like the first six (12,000 to 14,500), so the bonus gives back 7-8% of it.
-- Every price is inside its rarity's band (the table's check). sh_collections, sh_shop_day, buy_item, equip_item and
-- get_my_shop already list, sell and equip any active row by its kind and collection. Written and tested on a throwaway copy
-- of supabase/schema.sql (tools/release/xp.js). Apply after the pages that draw these pieces are live, so the daily picks
-- never show a piece before its drawing has shipped. No backfill and no scan beyond the 268-row catalog: any hour.

set local lock_timeout = '3s';

-- the year-round collections a row may name: the first six (migration_v75) and the five new ones
alter table public.shop_items drop constraint if exists shop_items_collection_check;
alter table public.shop_items add constraint shop_items_collection_check
  check (collection in ('dino', 'moonbase', 'reef', 'desert', 'arcade', 'rockshow', 'railroad', 'safari', 'rainforest', 'toyland', 'ballpark'));

insert into public.shop_items (id, name, kind, rarity, price, season, slot, hp, boost_minutes, boost_mult, shelf, rotates, sort, collection) values
  ('train-depot', 'Train depot', 'home', 'legendary', 6000, null, null, null, null, null, false, true, 3061, 'railroad'),
  ('mountain-railway', 'Mountain railway', 'scene', 'epic', 2400, null, null, null, null, null, false, true, 3062, 'railroad'),
  ('conductor-cap', 'Conductor''s cap', 'outfit', 'common', 150, null, null, null, null, null, false, true, 3063, 'railroad'),
  ('engineer-overalls', 'Engineer''s striped overalls', 'outfit', 'uncommon', 350, null, null, null, null, null, false, true, 3064, 'railroad'),
  ('conductor-coat', 'Conductor''s coat and pocket watch', 'outfit', 'rare', 900, null, null, null, null, null, false, true, 3065, 'railroad'),
  ('crossing-signal', 'Railroad crossing signal', 'yard', 'uncommon', 400, null, null, null, null, null, false, true, 3066, 'railroad'),
  ('handcar', 'Handcar on a track', 'yard', 'rare', 900, null, null, null, null, null, false, true, 3067, 'railroad'),
  ('steam-engine', 'Little steam engine', 'yard', 'epic', 2200, null, null, null, null, null, false, true, 3068, 'railroad'),
  ('safari-lodge', 'Safari lodge', 'home', 'legendary', 6000, null, null, null, null, null, false, true, 3071, 'safari'),
  ('golden-savanna', 'Golden savanna', 'scene', 'epic', 2400, null, null, null, null, null, false, true, 3072, 'safari'),
  ('safari-camera', 'Safari camera', 'outfit', 'common', 150, null, null, null, null, null, false, true, 3073, 'safari'),
  ('bush-hat', 'Bush hat', 'outfit', 'uncommon', 300, null, null, null, null, null, false, true, 3074, 'safari'),
  ('lion-mane', 'Lion mane hood', 'outfit', 'rare', 900, null, null, null, null, null, false, true, 3075, 'safari'),
  ('watering-hole', 'Watering hole', 'yard', 'uncommon', 400, null, null, null, null, null, false, true, 3076, 'safari'),
  ('safari-jeep', 'Safari jeep', 'yard', 'rare', 1000, null, null, null, null, null, false, true, 3077, 'safari'),
  ('baobab-tree', 'Baobab tree', 'yard', 'epic', 2000, null, null, null, null, null, false, true, 3078, 'safari'),
  ('stilt-house', 'Rainforest stilt house', 'home', 'legendary', 6500, null, null, null, null, null, false, true, 3081, 'rainforest'),
  ('rainforest-falls', 'Rainforest falls', 'scene', 'epic', 2600, null, null, null, null, null, false, true, 3082, 'rainforest'),
  ('leaf-crown', 'Leaf crown', 'outfit', 'common', 120, null, null, null, null, null, false, true, 3083, 'rainforest'),
  ('toucan-hat', 'Toucan hat', 'outfit', 'uncommon', 400, null, null, null, null, null, false, true, 3084, 'rainforest'),
  ('frog-hood', 'Tree frog hood', 'outfit', 'rare', 950, null, null, null, null, null, false, true, 3085, 'rainforest'),
  ('sloth-swing', 'Sleepy sloth', 'yard', 'uncommon', 350, null, null, null, null, null, false, true, 3086, 'rainforest'),
  ('parrot-perch', 'Parrot perch', 'yard', 'rare', 900, null, null, null, null, null, false, true, 3087, 'rainforest'),
  ('jungle-waterfall', 'Waterfall and rock pool', 'yard', 'epic', 2200, null, null, null, null, null, false, true, 3088, 'rainforest'),
  ('block-house', 'Toy block house', 'home', 'legendary', 6000, null, null, null, null, null, false, true, 3091, 'toyland'),
  ('toy-town', 'Toy town', 'scene', 'epic', 2400, null, null, null, null, null, false, true, 3092, 'toyland'),
  ('propeller-beanie', 'Propeller beanie', 'outfit', 'common', 150, null, null, null, null, null, false, true, 3093, 'toyland'),
  ('windup-key', 'Wind-up key', 'outfit', 'uncommon', 350, null, null, null, null, null, false, true, 3094, 'toyland'),
  ('teddy-hood', 'Teddy bear hood', 'outfit', 'rare', 900, null, null, null, null, null, false, true, 3095, 'toyland'),
  ('spinning-top', 'Spinning top', 'yard', 'uncommon', 300, null, null, null, null, null, false, true, 3096, 'toyland'),
  ('jack-in-the-box', 'Jack-in-the-box', 'yard', 'rare', 900, null, null, null, null, null, false, true, 3097, 'toyland'),
  ('rocking-horse', 'Rocking horse', 'yard', 'epic', 2200, null, null, null, null, null, false, true, 3098, 'toyland'),
  ('clubhouse', 'Ballpark clubhouse', 'home', 'legendary', 5500, null, null, null, null, null, false, true, 3101, 'ballpark'),
  ('ballpark-lights', 'Ballpark under the lights', 'scene', 'epic', 2400, null, null, null, null, null, false, true, 3102, 'ballpark'),
  ('baseball-cap', 'Baseball cap', 'outfit', 'common', 120, null, null, null, null, null, false, true, 3103, 'ballpark'),
  ('catchers-mitt', 'Catcher''s mitt', 'outfit', 'uncommon', 300, null, null, null, null, null, false, true, 3104, 'ballpark'),
  ('pinstripes', 'Pinstripe uniform', 'outfit', 'rare', 850, null, null, null, null, null, false, true, 3105, 'ballpark'),
  ('popcorn-cart', 'Popcorn cart', 'yard', 'uncommon', 400, null, null, null, null, null, false, true, 3106, 'ballpark'),
  ('batting-cage', 'Batting cage', 'yard', 'rare', 900, null, null, null, null, null, false, true, 3107, 'ballpark'),
  ('scoreboard', 'Old scoreboard', 'yard', 'epic', 2200, null, null, null, null, null, false, true, 3108, 'ballpark')
on conflict (id) do nothing;
