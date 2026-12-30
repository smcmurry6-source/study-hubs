/* What came of meeting someone on the way down (WORLD.md, "Encounters"): one line at the top of the path until the next stop, so a trade never ends without a word on what it was for.
   A charm, or an instrument traded for, is picked on a sheet of its own, which says it. */
'use strict';
const { esc } = require('./kit.js'), { DEF } = require('../data/instruments.js'), { scene } = require('../data/scenes.js'), nights = require('../rules/night.js');
const CSS = '.dp-game #dp-gave{position:sticky;top:0;z-index:1}';      // the map goes by under it (lamp.js inView)
const SAYS = {
  tip: n => `You got $40. That makes $${nights.money(n)} so far tonight.`,
  rest: (n, up) => up ? `You got ${up} health back. Timmy has ${n.hp} of ${n.max}.` : 'You sat a while. Timmy was at full health already.',
  drawer: (n, up, c) => `You left this behind: ${DEF[c.id][c.up ? 1 : 0].name}. Your other ${n.bag.length} turn up more often tonight.`,
  polish: (n, up, c) => `You paid $40. Better for the rest of tonight: ${DEF[c.id][c.up ? 1 : 0].name}.`,
};
/* k: the trade (data/encounters.js); up: how much health; c: the instrument left behind or polished. pop puts a number up over Timmy. Nothing to say for the rest */
function gave(n, k, up, c, pop) {
  if (up) pop(up > 0 ? `+${up}` : `−${-up}`, up > 0 ? 'heal' : 'me'); else if (k === 'tip') pop('+$40', 'note');
  return SAYS[k] && (c || k === 'tip' || k === 'rest') ? `<p class="dp-new" id="dp-gave"><b>${esc(scene(n.met.at(-1)).name)}</b>${esc(SAYS[k](n, up, c))}</p>` : '';
}
module.exports = { gave, CSS };
