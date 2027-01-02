/* Things to notice, on the quiet stops of a night and in the practice (data/notice.js): a button over each, with nothing to see but what is in the picture, that says something when it's tapped. And the region's
   candy wrapper, which is found once. In the practice the picture is dragged about, so there a tap on it is asked for what it hit (tap), and the buttons are only for whoever has a keyboard.
   g: { page, save, sound, world(), words() (talk.json), facts(), region() } */
'use strict';
const { ROOM } = require('../world/plan.js'), T = require('../rules/talk.js'), { first } = require('../rules/memory.js');
/* the word in each region's wrapper, and where it's caught. All eight, in the end: come and see me I kept your seat (docs/boards/game/OUTLINE.md) */
const WRAPS = { gumwood: { name: 'Something striped in the fence', word: 'kept', at: [57, 30, 1], needs: 'told1' }, enamel: { name: 'Something striped on a crystal', word: 'your', at: [101, 15, 1], needs: 'dot1' }, canals: { name: 'Something striped on a mooring pole', word: 'see', at: [118, 26, 1], needs: 'juno1' }, bridgeworks: { name: 'Something striped between the rails', word: 'seat', at: [112, 5, 1], needs: 'gus1' }, papilla: { name: 'Something striped in the clover', word: 'and', at: [88, 13, 1], needs: 'fern1' }, echo: { name: 'Something striped, by the rail', word: 'come', at: [88, 13, 1], needs: 'quill1' }, redline: { name: 'Something striped in a strap', word: 'me', at: [104, 19, 1], needs: 'nell1' }, fair: { name: 'Something striped, tied to the rail', word: 'I', at: [100, 16, 1], needs: 'pip1' } };
module.exports = function notice(g) {
  const { page, save, sound } = g, box = page.$('hots'), W = () => g.world(); let list = [], n = 0, up = 0;
  const spot = (o, more = 0) => o.room ? (([x, y]) => ({ x, y }))(W().onPage([ROOM[o.room].x + o.at[0], o.at[1] + more, ROOM[o.room].z + o.at[2]])) : W().at(o.at[0], o.at[1] + more, o.at[2]).page;
  const one = (o, tap) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'dp-spy'; b.dataset.hot = o.id; b.setAttribute('aria-label', o.name); b.onclick = () => { if (up) tap(o); }; return { ...o, b }; };
  /* on: 1 down in the region, 2 in the practice */
  function show(on) {
    up = on; box.hidden = !on; if (!on) return; const L = g.words(), t = g.facts(), wrap = on === 1 && WRAPS[g.region()]; if (!L) { list = []; return; }
    const levels = on === 2 && save.levels, here = (L.notice[on === 1 ? g.region() : 'practice'] || []).filter(o => (!o.room || levels[o.room]) && T.fits(o.needs, t)); list = here.map(o => one(o, says)); if (on === 2) list.forEach(o => { o.b.style.pointerEvents = 'none'; }); if (wrap && T.fits(wrap.needs, t) && !save.has('wrap:' + g.region())) list.unshift(one({ id: 'wrap', ...wrap }, found));
    const at = document.activeElement, had = box.contains(at) && at.dataset.hot; box.replaceChildren(...list.map(o => o.b)); place(); const same = had && list.find(o => o.id === had); if (same) same.b.focus({ preventScroll: true });
  }
  /* they stay over what they're about while the camera moves, and are gone while it's off the picture or under a sheet, the buttons or somebody standing there, or (on a small screen) when the one before is right there: the wrapper is first */
  function place() { /* everything is read before anything is written: a button hidden or shown makes the next read work out the whole game's styles again, which was 30 times over as a menu closed. translate, not transform: the hub fades in what a click shows (widget/fx.js), and its transform would put them all in the corner meanwhile */ if (!up) return; const { right, low: sheet } = page.clear(), low = Math.min(sheet, page.el.clientHeight), had = [], t = page.$('tools'), x0 = t.offsetLeft - 27, x1 = x0 + t.offsetWidth + 54, y0 = t.offsetTop - 27, y1 = y0 + t.offsetHeight + 54, under = p => p.x > x0 && p.x < x1 && p.y > y0 && p.y < y1; for (const o of list) { const p = spot(o), off = !o.room && o.at[2] === 1 && o.at[1] > 12 && W().hides(o.at[0]) || p.x < 27 || p.x > right - 27 || p.y < 27 || p.y > low - 27 || under(p) || !o.room && had.some(q => Math.abs(q.x - p.x) < 30 && Math.abs(q.y - p.y) < 30); if (!off) had.push(p); if (o.b.hidden !== off) o.b.hidden = off; if (!off) o.b.style.translate = `${Math.round(p.x - 26)}px ${Math.round(p.y - 26)}px`; } }
  function says(o) { const got = T.pick(o.says, g.facts(), save.said('n:' + o.id), n++); if (!got) return; save.say('n:' + o.id, got.heard); sound.play('pick'); page.bubble(() => ({ page: spot(o, o.room ? 5 : 12) }), got.text, 1700 + got.text.length * 48); }
  /* a tap on the practice that hit nobody: is it one of these? As near as five of a room's 112 across, however close the picture is */
  function tap(x, y) {
    if (up !== 2) return false; const [a, b] = W().onPage([0, 0, 0]), [c, d] = W().onPage([10, 0, 0]), far = Math.max(9, Math.hypot(c - a, d - b) * .55); let hit = null, near = far;
    for (const o of list) { const p = spot(o), k = Math.hypot(p.x - x, p.y - y); if (k < near) { near = k; hit = o; } } if (hit) says(hit); return !!hit;
  }
  function found(o) {
    save.mark('wrap:' + g.region(), first(Date.now())); sound.play('page'); page.hush(); W().wrapper(false); show(up);
    page.$('aboutIn').innerHTML = `<div class="dp-word"><h2>A candy wrapper</h2><div class="dp-wrap"><b>${o.word}</b></div><p>Striped, like the ones on the doorsteps. There’s no candy in it. There’s a word, in very small, very careful handwriting.</p><p>Timmy folds it up and puts it in his lunchbox.</p></div>`; page.$('about').showModal(); page.$('about').scrollTop = 0;
  }
  return { show, place, tap, get list() { return list; } };
};
module.exports.WRAPS = WRAPS;
