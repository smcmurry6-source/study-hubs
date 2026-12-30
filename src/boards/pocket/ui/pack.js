/* What Timmy takes down with him: his kit, a friend and how deep (docs/boards/game/RULES.md). Three small choices on tonight's sheet, each only once there is one to make; what they're
   called on the way down; and what a night together did for them, on the pay sheet. In more.js. */
'use strict';
const { esc, count } = require('./kit.js'), { FAMILIES } = require('../data/instruments.js'), KITS = require('../data/kits.js'), DEPTHS = require('../data/depths.js'), MOODS = require('../data/moods.js'), GERM = require('../data/germs.js'), { LESSONS } = require('../data/lessons.js'), M = require('../rules/memory.js'), WEAR = require('../world/wear.js'), { PALS, EVERYONE } = require('../data/pals.js');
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
.dp-game .dp-grew{display:grid;gap:14px;margin:14px 3px 3px}
`;
const lesson = t => t ? `<p class="dp-new"><b>New</b>${esc(t)}</p>` : '';
/* what a helper does now, in words, after so many nights; and how many more until it does more: 0 when it can't */
const does = (id, nights) => { const h = GERM.of(id).help, n = h.n[grown(nights)]; return n === 99 ? 'The first hit on you each fight misses.' : h.text.replace('{n} times', n > 2 ? n + ' times' : n > 1 ? 'twice' : 'once').replace('{n}', n); };
const until = (id, nights) => { const n = GERM.of(id).help.n, k = grown(nights); for (let i = k; i < GROWS.length; i++) if (n[i + 1] !== n[k]) return GROWS[i] - nights; return 0; };
const since = (id, nights) => { const more = until(id, nights), had = nights ? `${count(nights, 'night')} together.` : 'Your first night together.'; return more ? `${had} Does more after ${nights ? `${more} more` : count(more, 'night')}.` : `${had} As good as it gets.`; };
const pays = d => `Pays ${d * 8}% more.`;

/* t: { kits, pals: [{ id, nights }], deep: null or kit => the hardest Depth open with it, was: what was packed last time }. said(id): a lesson, the first time.
   Gives { html, wire(sheet), choice }: choice() is what's packed now, { kit, helper, depth } */
function pack(W, t, said) {
  const kits = t.kits.length > 1 ? t.kits : [], now = { kit: t.kits.includes(t.was.kit) ? t.was.kit : 'student', helper: t.pals.some(p => p.id === t.was.helper) ? t.was.helper : t.pals.length && t.was.helper !== '' ? t.pals[0].id : null, depth: 0 }, open = () => t.deep ? Math.min(DEEPEST, t.deep(now.kit)) : 0;
  now.depth = Math.min(open(), Math.max(0, t.was.depth | 0));
  const kit = k => `<button type="button" class="dp-big" data-kit="${k}" aria-pressed="${k === now.kit}"><div class="dp-pic dp-him"><i>${WEAR.portrait(W, k)}</i></div><div><b>${KITS[k].name}</b><span>${esc(KITS[k].text)}</span></div></button>`;
  const pal = p => `<button type="button" class="dp-big" data-pal="${p.id}" aria-pressed="${p.id === now.helper}"><div class="dp-pic dp-pal"><img src="${WEAR.face(W, p.id)}" alt=""></div><div><b>${esc(GERM.of(p.id).name)}</b><span>${esc(does(p.id, p.nights))}</span><small>${since(p.id, p.nights)}</small></div></button>`;
  const deep = () => { const d = now.depth, top = open(); return `<button type="button" id="dp-less" aria-label="Less deep" ${d ? '' : 'disabled'}>−</button><div aria-live="polite"><b>${d ? `Depth ${d}` : 'The usual depth'}</b><span>${d ? `${esc(DEPTHS[d - 1].text)} ${pays(d)}` : 'Nothing added.'}${d === top && d < DEEPEST ? ` Clear it with this kit to open Depth ${d + 1}.` : ''}</span></div><button type="button" id="dp-deeper" aria-label="Deeper" ${d < top ? '' : 'disabled'}>+</button>`; };
  const all = () => now.depth > 1 ? `<details class="dp-all"><summary>All ${now.depth} lines</summary><ol>${lines(now.depth)}</ol></details>` : '';
  return {
    html: `${kits.length ? `${lesson(said('kit'))}<h2 class="dp-stem dp-ask" id="dp-kitH">Pack your bag</h2><div class="dp-cards3" role="group" aria-labelledby="dp-kitH">${kits.map(kit).join('')}</div>` : ''}
    ${t.pals.length ? `${lesson(said('helper'))}<h2 class="dp-stem dp-ask" id="dp-palH">Who comes along?</h2><div class="dp-cards3" role="group" aria-labelledby="dp-palH">${t.pals.map(pal).join('')}</div>` : ''}
    ${t.deep ? `${lesson(said('depth'))}<h2 class="dp-stem dp-ask" id="dp-deepH">How deep?</h2><div class="dp-deep" id="dp-deep" role="group" aria-labelledby="dp-deepH">${deep()}</div><div id="dp-deepAll">${all()}</div>` : ''}`,
    wire(p, tap) {
      const press = (key, v) => p.querySelectorAll(`[data-${key}]`).forEach(b => b.setAttribute('aria-pressed', b.dataset[key] === v));
      const step = d => { const id = d > 0 ? 'deeper' : 'less'; now.depth = Math.max(0, Math.min(open(), now.depth + d)); redo(); const b = p.querySelector('#dp-' + id); (b.disabled ? p.querySelector(`#dp-${d > 0 ? 'less' : 'deeper'}`) : b).focus({ preventScroll: true }); tap(); };
      const redo = () => { const el = p.querySelector('#dp-deep'); if (!el) return; el.innerHTML = deep(); p.querySelector('#dp-deepAll').innerHTML = all(); p.querySelector('#dp-less').onclick = () => step(-1); p.querySelector('#dp-deeper').onclick = () => step(1); };
      p.querySelectorAll('[data-kit]').forEach(b => { b.onclick = () => { now.kit = b.dataset.kit; now.depth = Math.min(now.depth, open()); press('kit', now.kit); redo(); tap(); }; });
      // tapped again, it stays at home tonight
      p.querySelectorAll('[data-pal]').forEach(b => { b.onclick = () => { now.helper = now.helper === b.dataset.pal ? null : b.dataset.pal; press('pal', now.helper); tap(); }; }); redo();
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

/* what the night did for them: before and after are { id: nights together }, from the save. deep: the hardest Depth cleared there with this kit, before tonight */
function grew(W, n, before, after, deep) {
  const out = []; for (const id in after) { const a = before[id] || 0, b = after[id]; if (GERM.of(id).help.n[grown(b)] !== GERM.of(id).help.n[grown(a)]) out.push(card(`<div class="dp-pic dp-pal"><img src="${WEAR.face(W, id)}" alt=""></div>`, `${GERM.of(id).name} got better at helping`, does(id, b), 'Grew')); }
  if (n.won && n.depth && n.depth > deep) out.push(card(`<div class="dp-pic dp-him"><i>${WEAR.portrait(W, n.kit)}</i></div>`, `Depth ${n.depth} cleared`, n.depth < DEEPEST ? `With the ${KITS[n.kit].name.toLowerCase()}’s kit. Depth ${n.depth + 1} is open: ${lower(DEPTHS[n.depth].text)}` : `With the ${KITS[n.kit].name.toLowerCase()}’s kit. There’s nothing deeper than this.`, 'New'));
  return out.length ? `<div class="dp-grew">${out.join('')}</div>` : '';
}
const lower = t => t[0].toLowerCase() + t.slice(1), card = (art, name, text, tag) => `<div class="dp-big dp-show">${art}<div><b>${esc(name)}</b><span>${esc(text)}</span></div><div class="dp-rare">${tag}</div></div>`;
module.exports = { pack, tonight, along, fireside, grew, does, until, since, CSS };
