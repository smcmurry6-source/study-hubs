/* Who you meet on the way down, five for each region: words and a drawing around the trades in encounters.js. A night never meets
   the same one twice while there's another. `sprite`: the drawing (world/burrow.js PROPS). `offers`: the trades it can make, of which
   it makes two that night (three with the Garden). `as`: what a trade is called here, and how it's put, if not as encounters.js puts it: any number in
   it stays the same. `keep`: the trades somebody brings up later (rules/memory.js, data/callbacks.js); each is a line of the save for good, so four a region at most from here on. `bye`: what they say when it's done, or when you walk on (`no`); `right` and `wrong` after a riddle. `asks`: over the question. */
'use strict';
const SCENES = {};
/* each region's five are in its own script (regions/), which puts them in here. A region that has none of its own yet borrows Gumwood's. A night saved before there were scenes was with the mushroom picker */
const scenes = region => SCENES[region] || SCENES.gumwood || [], scene = id => Object.values(SCENES).flat().find(s => s.id === id) || scenes('gumwood')[0] || {};
module.exports = { SCENES, scenes, scene };
