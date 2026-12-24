/* Things to notice, on the quiet stops of a night (data/notice.js): a button over each, with nothing to see but what is in the picture, that says something when it's tapped. And the region's
   candy wrapper, which is found once.
   g: { page, save, sound, world(), words() (talk.json), facts(), region } */
'use strict';
const T = require('../rules/talk.js'), { first } = require('../rules/memory.js');
/* the word in each region's wrapper, and where it's caught. All eight, in the end: come and see me I kept your seat (docs/boards/game/OUTLINE.md) */
const WRAPS = { gumwood: { word: 'kept', at: [57, 30, 1], needs: 'told1' } };
module.exports = function notice(g) {
  const { page, save, sound } = g, box = page.$('hots'), W = () => g.world(); let list = [], n = 0, up = false;
  const one = (o, tap) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'dp-spy'; b.dataset.hot = o.id; b.setAttribute('aria-label', o.name); b.onclick = () => { if (up) tap(o); }; return { ...o, b }; };
  function show(on) {
    up = on; box.hidden = !on; if (!on) return; const L = g.words(), t = g.facts(), wrap = WRAPS[g.region]; if (!L) return;
    const here = L.notice[g.region].filter(o => T.fits(o.needs, t)); list = here.map(o => one(o, says)); if (wrap && T.fits(wrap.needs, t) && !save.has('wrap:' + g.region)) list.unshift(one({ id: 'wrap', name: 'Something striped in the fence', ...wrap }, found));
    const at = document.activeElement, had = box.contains(at) && at.dataset.hot; box.replaceChildren(...list.map(o => o.b)); place(); const same = had && list.find(o => o.id === had); if (same) same.b.focus({ preventScroll: true });
  }
  /* they stay over what they're about while the camera moves, and are gone while it's off the picture or under a sheet, the buttons or somebody standing there, or (on a small screen) when the one before is right there: the wrapper is first */
  function place() { if (!up) return; const { right, low: sheet } = page.clear(), low = Math.min(sheet, page.el.clientHeight), had = [], t = page.$('tools'), under = p => p.x > t.offsetLeft - 27 && p.x < t.offsetLeft + t.offsetWidth + 27 && p.y > t.offsetTop - 27 && p.y < t.offsetTop + t.offsetHeight + 27; for (const o of list) { const p = W().at(...o.at).page, off = o.at[2] === 1 && o.at[1] > 12 && W().hides(o.at[0]) || p.x < 27 || p.x > right - 27 || p.y < 27 || p.y > low - 27 || under(p) || had.some(q => Math.abs(q.x - p.x) < 30 && Math.abs(q.y - p.y) < 30); if (!off) had.push(p); if (o.b.hidden !== off) o.b.hidden = off; if (!off) o.b.style.transform = `translate(${Math.round(p.x - 26)}px,${Math.round(p.y - 26)}px)`; } }
  function says(o) { const got = T.pick(o.says, g.facts(), save.said('n:' + o.id), n++); if (!got) return; save.say('n:' + o.id, got.heard); sound.play('pick'); page.bubble(() => W().at(o.at[0], o.at[1] + 12, o.at[2]), got.text, 1700 + got.text.length * 48); }
  function found(o) {
    save.mark('wrap:' + g.region, first(Date.now())); sound.play('page'); page.hush(); W().wrapper(false); show(true);
    page.$('aboutIn').innerHTML = `<div class="dp-word"><h2>A candy wrapper</h2><div class="dp-wrap"><b>${o.word}</b></div><p>Striped, like the ones on the doorsteps. There’s no candy in it. There’s a word, in very small, very careful handwriting.</p><p>Timmy folds it up and puts it in his lunchbox.</p></div>`; page.$('about').showModal(); page.$('about').scrollTop = 0;
  }
  return { show, place, get list() { return list; } };
};
module.exports.WRAPS = WRAPS;
