/* What the town remembers of you (docs/boards/game/LORE.md, "The town remembers"): written down here, read back by rules/talk.js facts(), and said by data/callbacks.js.

   A thing that happened is one short key in the save's `best`, and its number is the day it first did. `best` keeps the higher of two, so the day is counted down from FIRST: the
   earlier one is the higher, and two devices agree on it whichever order they meet in. A thing that was only ever 1 (from before this) has no day: it happened, nobody knows when.
     did:box:tip     that trade, with that somebody (scenes.js `keep` says which are worth it)       pal:trep   the first of that germ to be a friend
     lost:calculus   a night ended there; beat: it was beaten. Tough germs and bosses only            close      a night won with 6 health or less. late: one that ended after midnight
     won:winter      a night cleared in that season. kit:student   with that kit                      wrap:gumwood   that region's candy wrapper was found
   Only counted: climb, the most nights won in a row; here, the last day anyone played (counted up: a number from 20000 on). Everything else is read from what the save had already.
   Pure but for the save it's handed. now: milliseconds */
'use strict';
const { GERMS, of } = require('../data/germs.js'), { scene } = require('../data/scenes.js'), DAY = 864e5, FIRST = 1e5, today = now => Math.floor(now / DAY), first = now => FIRST - today(now);
/* how many days ago something in `best` first happened; null for one that isn't a day */
const ago = (v, now) => v > 5e4 && v < FIRST ? today(now) - (FIRST - v) : null;
/* a fight is over */
function fought(save, s, now) { const k = (s.over === 'win' ? 'beat:' : 'lost:'); save.note(Object.fromEntries([...new Set(s.foes.map(f => (of(f.id) || {}).of || f.id))].filter(id => GERMS[id] && GERMS[id].role !== 'small').map(id => [k + id, first(now)]))); }
/* so is the night. eve: how the one before went. hour: by the player's clock. Gives how many have been won in a row */
function slept(save, n, { eve, season, hour, now }) {
  const day = first(now), run = n.won ? (eve && eve.won ? eve.run || 1 : 0) + 1 : 0, o = {}; if (hour < 5) o.late = day; n.friends.forEach(id => { o['pal:' + id] = day; });
  if (n.won) { o.climb = run; o['kit:' + n.kit] = day; if (season) o['won:' + season] = day; if (n.hp <= 6) o.close = day; } save.note(o); return run;
}
/* a trade was made with somebody on the way down */
const chose = (save, who, what, now) => { if ((scene(who).keep || []).includes(what)) save.note({ [`did:${who}:${what}`]: first(now) }); };
/* the game is open. A week or more away is noticed, once */
function back(save, now) { const d = today(now), was = save.far('here'); if (was && d - was >= 7) save.setAway(d - was); if (d > was) save.note({ here: d }); }
module.exports = { first, today, ago, fought, slept, chose, back, FIRST };
