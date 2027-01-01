/* What Timmy takes down with him: his kit, a friend and how deep (docs/boards/game/RULES.md). Three small choices on tonight's sheet, each only once there is one to make; what they're
   called on the way down; and what a night together did for them, on the pay sheet. In more.js. */
'use strict';
const { esc, count } = require('./kit.js'), { bit } = require('./frame.js'), { FAMILIES } = require('../data/instruments.js'), KITS = require('../data/kits.js'), DEPTHS = require('../data/depths.js'), MOODS = require('../data/moods.js'), GERM = require('../data/germs.js'), { LESSONS } = require('../data/lessons.js'), M = require('../rules/memory.js'), WEAR = require('../world/wear.js'), { PALS, EVERYONE } = require('../data/pals.js');
const { GROWS, grown } = M, DEEPEST = DEPTHS.length;
const CSS = `
.dp-game .dp-big .dp-pic.dp-him{position:relative;display:block;background:radial-gradient(circle at 50% 46%,#6b77b8 0 30%,#434b86 30% 56%,#2b2f5b 56%)}
.dp-game .dp-him img{position:absolute;image-rendering:pixelated;max-width:none}
.dp-game .dp-him i{position:absolute;left:50%;top:50%;width:62px;height:62px;margin:-31px 0 0 -31px}
.dp-game .dp-big .dp-pic.dp-pal{background:radial-gradient(circle at 50% 46%,#6fae8c 0 30%,#3f7a68 30% 56%,#255048 56%)}
.dp-game .dp-pal img{image-rendering:pixelated;width:58px;height:58px;object-fit:contain}
.dp-game .dp-big small{display:block;margin-top:2px;font-size:13.5px;line-height:1.3;color:var(--soft)}
.dp-game .dp-deep{display:grid;grid-template-columns:52px 1fr 52px;gap:12px;align-items:center;margin:14px 3px 3px;text-align:center}
.dp-game .dp-deep button{--c:var(--dark);width:52px;height:52px;background:var(--amber);color:var(--dark);font:400 36px/44px var(--pix);box-shadow:-3px 0 0 var(--c),3px 0 0 var(--c),0 -3px 0 var(--c),0 3px 0 var(--c)}
.dp-game .dp-deep button:disabled{--c:var(--line);background:var(--paper2);color:var(--soft)}
.dp-game .dp-deep b{display:block;font:400 27px/1.1 var(--pix);color:var(--plum)}.dp-game .dp-deep span{font-size:15px;line-height:1.35}
.dp-game .dp-all{margin:10px 3px 0;font-size:15px}.dp-game .dp-all summary{min-height:44px;display:flex;align-items:center;font-weight:800;color:var(--soft);cursor:pointer;text-decoration:underline}.dp-game .dp-all ol{margin:0;padding-left:26px;line-height:1.5}
`;
const lesson = t => t ? `<p class="dp-new"><b>New</b>${esc(t)}</p>` : '';
/* what a helper does now, in words, after so many nights; and how many more until it does more: 0 when it can't */
const does = (id, nights) => { const h = GERM.of(id).help, n = h.n[grown(nights)]; return n === 99 ? 'The first hit on you each fight misses.' : h.text.replace('{n} times', n > 2 ? n + ' times' : n > 1 ? 'twice' : 'once').replace('{n}', n); };
const until = (id, nights) => { const n = GERM.of(id).help.n, k = grown(nights); for (let i = k; i < GROWS.length; i++) if (n[i + 1] !== n[k]) return GROWS[i] - nights; return 0; };
const since = (id, nights) => { const more = until(id, nights), had = nights ? `${count(nights, 'night')} together.` : 'Your first night together.'; return more ? `${had} Does more after ${nights ? `${more} more` : count(more, 'night')}.` : `${had} As good as it gets.`; };
const pays = d => `Pays ${d * 8}% more.`;

/* t: { kits, pals: [{ id, nights }], deep: null or kit => the hardest Depth open with it, was: what was packed last time }. said(id): a lesson, the first time.
   Gives { slots: [{ id, name, now() (what's picked, in a word), html }], wire(sheet), choice }: choice() is what's packed now, { kit, helper, depth } */
function pack(W, t, said) {
  const kits = t.kits.length > 1 ? t.kits : [], now = { kit: t.kits.includes(t.was.kit) ? t.was.kit : 'student', helper: t.pals.some(p => p.id === t.was.helper) ? t.was.helper : t.pals.length && t.was.helper !== '' ? t.pals[0].id : null, depth: 0 }, open = () => t.deep ? Math.min(DEEPEST, t.deep(now.kit)) : 0;
  now.depth = Math.min(open(), Math.max(0, t.was.depth | 0));
  // a picture each, and what the one that's picked does, under them
  const tile = (key, id, on, cls, art, name, text) => `<button type="button" class="dp-tile" data-${key}="${id}" aria-pressed="${on}" aria-label="${esc(name)}. ${esc(text)}"><div class="dp-pic ${cls}">${art}</div><b>${esc(name)}</b></button>`;
  const kit = k => tile('kit', k, k === now.kit, 'dp-him', `<i>${WEAR.portrait(W, k)}</i>`, KITS[k].name, KITS[k].text), kitSays = () => `<b>${KITS[now.kit].name}.</b> ${esc(KITS[now.kit].text)}`;
  const pal = p => tile('pal', p.id, p.id === now.helper, 'dp-pal', `<img src="${WEAR.face(W, p.id)}" alt="">`, GERM.of(p.id).name, does(p.id, p.nights)), palSays = () => { const p = t.pals.find(p => p.id === now.helper); return p ? `<b>${esc(GERM.of(p.id).name)}.</b> ${esc(does(p.id, p.nights))}<small>${since(p.id, p.nights)}</small>` : 'Nobody tonight. Click a friend to bring one.'; };
  const deep = () => { const d = now.depth, top = open(); return `<button type="button" id="dp-less" aria-label="Less deep" ${d ? '' : 'disabled'}>−</button><div aria-live="polite"><b>${d ? `Depth ${d}` : 'The usual depth'}</b><span>${d ? `${esc(DEPTHS[d - 1].text)} ${pays(d)}` : 'Nothing added.'}${d === top && d < DEEPEST ? ` Clear it with this kit to open Depth ${d + 1}.` : ''}</span></div><button type="button" id="dp-deeper" aria-label="Deeper" ${d < top ? '' : 'disabled'}>+</button><div class="dp-bands" aria-hidden="true">${DEPTHS.map((_, i) => `<i class="${i < d ? 'dp-on1' : i < top ? 'dp-open1' : ''}"></i>`).join('')}</div>`; };
  const all = () => now.depth > 1 ? `<details class="dp-all"><summary>All ${now.depth} lines</summary><ol>${lines(now.depth)}</ol></details>` : '';
  return {
    slots: [
      kits.length && { id: 'kit', name: 'Kit', tray: true, icon: () => `<span class="dp-him"><i>${WEAR.portrait(W, now.kit)}</i></span>`, now: () => KITS[now.kit].name, html: `${lesson(said('kit'))}<p class="dp-picked" id="dp-kitSays" aria-live="polite">${kitSays()}</p><div class="dp-tiles" role="group" aria-label="Pack your bag">${kits.map(kit).join('')}</div>` },
      t.pals.length && { id: 'pal', name: 'Friend', tray: true, icon: () => now.helper ? `<img src="${WEAR.face(W, now.helper)}" alt="">` : '<span class="dp-nopal"></span>', now: () => now.helper ? GERM.of(now.helper).name : 'Nobody', html: `${lesson(said('helper'))}<p class="dp-picked" id="dp-palSays" aria-live="polite">${palSays()}</p><div class="dp-tiles" role="group" aria-label="Who comes along?">${t.pals.map(pal).join('')}</div>` },
      t.deep && { id: 'depth', name: 'Depth', tray: true, icon: () => bit('probe', .7), now: () => now.depth ? String(now.depth) : 'Usual', html: `${lesson(said('depth'))}<div class="dp-deep" id="dp-deep" role="group" aria-label="How deep?">${deep()}</div><div id="dp-deepAll">${all()}</div>` },
    ].filter(Boolean),
    wire(p, tap) {
      const press = (key, v) => p.querySelectorAll(`[data-${key}]`).forEach(b => b.setAttribute('aria-pressed', b.dataset[key] === v));
      const step = d => { const id = d > 0 ? 'deeper' : 'less'; now.depth = Math.max(0, Math.min(open(), now.depth + d)); redo(); const b = p.querySelector('#dp-' + id); (b.disabled ? p.querySelector(`#dp-${d > 0 ? 'less' : 'deeper'}`) : b).focus({ preventScroll: true }); tap(); };
      const redo = () => { const el = p.querySelector('#dp-deep'); if (!el) return; el.innerHTML = deep(); p.querySelector('#dp-deepAll').innerHTML = all(); p.querySelector('#dp-less').onclick = () => step(-1); p.querySelector('#dp-deeper').onclick = () => step(1); };
      p.querySelectorAll('[data-kit]').forEach(b => { b.onclick = () => { now.kit = b.dataset.kit; now.depth = Math.min(now.depth, open()); press('kit', now.kit); p.querySelector('#dp-kitSays').innerHTML = kitSays(); redo(); tap(); }; });
      // tapped again, it stays at home tonight
      p.querySelectorAll('[data-pal]').forEach(b => { b.onclick = () => { now.helper = now.helper === b.dataset.pal ? null : b.dataset.pal; press('pal', now.helper); p.querySelector('#dp-palSays').innerHTML = palSays(); tap(); }; }); redo();
    },
    choice: () => ({ ...now }),
  };
}
const lines = d => DEPTHS.slice(0, d).map(x => `<li>${esc(x.text)}</li>`).join('');
/* a line over the way down: tonight's mood, and how deep */
const tonight = n => [n.mood && MOODS[n.mood].name + (n.family ? `: ${FAMILIES[n.family]}` : ''), n.depth && `Depth ${n.depth}`].filter(Boolean).join(' · ');
/* and in the bag: who's along, and what the Depth adds */
const along = n => `${n.helper ? `<h3>Along with you</h3><p class="dp-lead"><b>${esc(GERM.of(n.helper.id).name)}.</b> ${esc(does(n.helper.id, n.helper.nights))}${n.mood === 'friends' ? ' Double that tonight.' : ''}</p>` : ''}${n.depth ? `<h3>Depth ${n.depth}</h3><ol class="dp-all">${lines(n.depth)}</ol>` : ''}`;
/* what it says by the fire: the last one once you've had ten nights */
function fireside(n) { const { id, nights } = n.helper, l = PALS[id] || EVERYONE; return nights >= 10 ? l[3 - ((n.seed >>> 0) + nights) % 2] : l[((n.seed >>> 0) + nights) % 3]; }

/* what the night did for them: before and after are { id: nights together }; [{ sort, art, name, text }], from the save. deep: the hardest Depth cleared there with this kit, before tonight */
function grew(W, n, before, after, deep) {
  const out = []; for (const id in after) { const a = before[id] || 0, b = after[id]; if (GERM.of(id).help.n[grown(b)] !== GERM.of(id).help.n[grown(a)]) out.push({ sort: 'A friend grew', art: `<img src="${WEAR.face(W, id)}" alt="">`, name: GERM.of(id).name, text: `Better at helping now. ${does(id, b)}` }); }
  if (n.won && n.depth && n.depth > deep) out.push({ sort: 'Deeper than ever', art: `<i>${WEAR.portrait(W, n.kit)}</i>`, name: `Depth ${n.depth} cleared`, text: n.depth < DEEPEST ? `With the ${KITS[n.kit].name.toLowerCase()}’s kit. Depth ${n.depth + 1} is open: ${lower(DEPTHS[n.depth].text)}` : `With the ${KITS[n.kit].name.toLowerCase()}’s kit. There’s nothing deeper than this.` });
  return out;
}
const lower = t => t[0].toLowerCase() + t.slice(1);
module.exports = { pack, tonight, along, fireside, grew, does, until, since, CSS };
