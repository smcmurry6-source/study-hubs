/* Going down for the night (docs/boards/game/OUTLINE.md): the whole screen, an operatory. Whoever needs him is in the chair, Timmy is on the tray in what's picked with whoever comes along, and every place is an X-ray film on
   the light box, lit when it's open (oper.js draws all of that). Under it, what goes along and what tonight is like, a slot for each. A place whose story is told says it's finished, so nobody goes back there thinking they have to.
   The first night, and a night before this script is here, have a plain one (screens.js). In more.js. */
'use strict';
const { esc, count, icon } = require('./kit.js'), STAFF = require('../data/staff.js'), CHARMS = require('../data/charms.js'), ROOMS = require('../data/rooms.js'), MOODS = require('../data/moods.js'), NIGHT = require('../data/night-rooms.js');
const { REGIONS } = require('../data/regions.js'), { lesson, plain, go, each } = require('./screens.js'), { stage, current } = require('./oper.js');
/* the whole screen, its films and its slots are this one's and the end of a night's (pay.js) */
const CSS = `
.dp-game:has(.dp-way) #dp-panel#dp-panel{inset:0;width:100%;height:100%;max-height:none!important;animation:none;z-index:5}
.dp-game:has(#dp-panel:not([hidden]) .dp-way) :is(#dp-look,#dp-class){visibility:hidden}
.dp-game .dp-sheet.dp-sheet:has(>.dp-way){--ink:#fff1d6;--soft:#cbbfe4;--plum:#ffd98a;--line:#57509a;--paper2:#2c2a5e;--teal:#6fe0c2;position:relative;height:100%;max-height:none;padding:0;border:0;border-image:none;background:none;box-shadow:none;filter:none;color:var(--ink);overflow:hidden}
.dp-game .dp-stage{position:absolute;left:0;top:0;image-rendering:pixelated;touch-action:manipulation}
.dp-game .dp-way{position:absolute;inset:0;display:grid;grid-template:auto minmax(0,1fr) auto auto/minmax(0,1fr);padding-top:env(safe-area-inset-top)}
.dp-game .dp-wayh{min-height:64px;padding:13px 170px 0 16px;pointer-events:none}
.dp-game .dp-wayh h1,.dp-game .dp-wayh h2{margin:0;font:400 46px/.9 var(--pix);color:#ffe3a0;text-shadow:3px 3px 0 #17153a,-1px -1px 0 #17153a,3px -1px 0 #17153a,-1px 3px 0 #17153a}
.dp-game .dp-rope{position:relative;display:flex;gap:4px;overflow-x:auto;overflow-y:hidden;padding:0 12px;scrollbar-width:none;scroll-snap-type:x proximity}.dp-game .dp-rope::-webkit-scrollbar{display:none}
.dp-game .dp-rope>*{flex:1 0 auto;scroll-snap-align:center;width:max(calc(62px*var(--S)),128px);max-width:max(calc(74px*var(--S)),142px);min-height:44px;padding:calc(51px*var(--S) + 2px) 0 5px;display:grid;align-content:start;justify-items:center;background:none;text-align:center;color:var(--ink)}
.dp-game .dp-rope>:first-child{margin-left:auto}.dp-game .dp-rope>:last-child{margin-right:auto}
.dp-game .dp-rope b{padding:2px 6px 3px;font:400 20px/1 var(--pix);white-space:nowrap}
.dp-game .dp-rope span{padding:1px 6px 2px;font-size:13px;line-height:1.2;color:var(--soft)}
.dp-game .dp-rope .dp-next span{white-space:nowrap;padding-inline:5px;font-size:12.5px;color:#1d1838;background:var(--amber);font-weight:800}.dp-game .dp-rope .dp-told span{color:#0e2b33;background:#6fe0c2;font-weight:700}
.dp-game .dp-rope [aria-pressed=true] b{color:var(--dark);background:#ffe3a0}
.dp-game .dp-rope>:focus-visible{outline:none}.dp-game .dp-rope>:focus-visible b{outline:3px solid #fff;outline-offset:2px}
@media(hover:hover){.dp-game .dp-rope button:hover b{color:var(--dark);background:#ffe3a0}}
.dp-game .dp-stand{min-height:0;pointer-events:none}.dp-game .dp-wayh+.dp-stand{margin-top:-64px}
.dp-game .dp-stand.dp-alone{margin-bottom:34vh}.dp-game .dp-shrink .dp-way{pointer-events:none}.dp-game .dp-shrink .dp-way>:not(.dp-deck){opacity:0;transition:opacity .3s .1s}.dp-game .dp-shrink .dp-deck{transform:translateY(105%);transition:transform .5s cubic-bezier(.6,0,.9,.5)}.dp-game:has(.dp-shrink) :is(#dp-tools,#dp-shut){visibility:hidden}
.dp-game:has(#dp-panel:not([hidden]) .dp-way) #dp-tools{z-index:6;inset:calc(12px + env(safe-area-inset-top)) 66px auto auto}
.dp-game .dp-deck{position:relative;display:grid;grid-template-rows:auto minmax(0,1fr) auto;height:min(380px,46vh);background:linear-gradient(#241f55,#1b1845);box-shadow:0 -3px 0 #17153a}
.dp-game .dp-slots{display:flex;gap:9px;padding:12px 15px 0}
.dp-game .dp-slots button{--c:#57509a;position:relative;flex:1 1 0;min-width:0;min-height:48px;padding:5px 3px 6px;display:grid;align-content:center;background:#2a2760;color:var(--soft);font-size:13px;line-height:1.1;box-shadow:-3px 0 0 var(--c),3px 0 0 var(--c),0 -3px 0 var(--c),0 3px 0 var(--c)}
.dp-game .dp-slots b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:400 19px/1.1 var(--pix);color:var(--ink)}
.dp-game .dp-slots [aria-selected=true]{--c:var(--amber);background:#4a3a6b;color:#ffe3a0}
.dp-game .dp-slots i{position:absolute;right:-6px;top:-9px;min-width:22px;padding:1px 5px 3px;background:var(--amber);color:var(--dark);font:400 18px/1 var(--pix)}
.dp-game .dp-hold1{min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:12px 16px 4px;font-size:15.5px;line-height:1.4;scrollbar-color:#57509a transparent}
.dp-game .dp-hold1>:is(p,.dp-tiles,.dp-cards3){margin-bottom:11px}
.dp-game .dp-hold1 :is(.dp-big,.dp-tile){--c:#57509a;background:#2a2760;color:var(--ink)}
.dp-game .dp-hold1 :is(.dp-big,.dp-tile)[aria-pressed=true]{--c:var(--amber);background:#4a3a6b;outline-color:var(--amber)}
.dp-game .dp-hold1 .dp-cards3{margin:3px}
.dp-game .dp-hold1 .dp-reward .dp-go{color:var(--dark)}
@media(hover:hover){.dp-game .dp-hold1 button:is(.dp-big,.dp-tile):not(:disabled):hover{--c:#ffe3a0;background:#3d3880}.dp-game .dp-hold1 button:is(.dp-big,.dp-tile)[aria-pressed=true]:hover{--c:var(--amber);background:#574680}}
.dp-game .dp-hold1 .dp-box{margin:0 0 11px;background:#2a2760;box-shadow:inset 4px 0 0 #8f83d8}.dp-game .dp-hold1 .dp-new{margin:0 0 11px;background:#1f4a58}.dp-game .dp-hold1 .dp-new b{color:#10263a}
.dp-game .dp-hold1 .dp-deep{margin:3px}.dp-game .dp-hold1 .dp-deep button:disabled{--c:#3b3673;color:#8f86bd}
.dp-game .dp-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:13px;padding:3px}
.dp-game .dp-tile{position:relative;display:grid;align-content:start;padding:0 0 7px;text-align:center;box-shadow:-3px 0 0 var(--c),3px 0 0 var(--c),0 -3px 0 var(--c),0 3px 0 var(--c)}
.dp-game .dp-tile b{padding:6px 1px 0;font:400 18px/1 var(--pix);color:var(--plum)}.dp-game .dp-tile .dp-pic{position:relative;height:68px;display:grid;place-items:center;overflow:hidden}
.dp-game .dp-picked b{color:var(--plum)}.dp-game .dp-picked small{display:block;font-size:13.5px;color:var(--soft)}
.dp-game .dp-hold1 details summary{min-height:44px;display:flex;align-items:center;font-weight:800;text-decoration:underline;cursor:pointer}.dp-game .dp-hold1 details span{display:block;margin-bottom:3px}
.dp-game .dp-deckf{padding:9px 16px calc(12px + env(safe-area-inset-bottom));background:#17153a;box-shadow:0 -3px 0 #3b3673}
.dp-game .dp-deckf .dp-go{width:100%;font-size:31px;background:var(--amber);color:var(--dark);border-bottom-color:var(--amberd)}
.dp-game .dp-way~#dp-shut,.dp-game #dp-shut:has(~.dp-way){top:calc(12px + env(safe-area-inset-top));right:12px;z-index:7}
@keyframes dp-slam{0%{opacity:0;transform:scale(2.4)}60%{opacity:1;transform:scale(.94)}}@keyframes dp-rise{0%{transform:translateY(102%)}75%{transform:translateY(-6px)}}@keyframes dp-tag{0%{opacity:0;transform:translateY(-8px)}}
.dp-game .dp-lit1 .dp-way{pointer-events:none}
.dp-game .dp-lit1 .dp-wayh>*{transform-origin:0 50%;animation:dp-slam .34s calc(var(--at,1.95s)) backwards}.dp-game .dp-lit1 .dp-deck{animation:dp-rise .46s 1.9s cubic-bezier(.2,.8,.3,1) backwards}.dp-game .dp-lit1 .dp-rope>*>*{animation:dp-tag .25s 1.75s backwards}
@media(max-aspect-ratio:1/1) and (max-height:620px){.dp-game .dp-deck{height:52vh}.dp-game .dp-deckf{padding-block:7px 6px}.dp-game .dp-deckf .dp-go{min-height:46px;padding-block:5px 7px;font-size:27px}.dp-game .dp-deckf .dp-plain{min-height:44px}.dp-game .dp-slots button{min-height:44px;padding-block:2px 4px}.dp-game .dp-hold1{font-size:14.5px;padding-top:9px}.dp-game .dp-rope [data-shut] span{font-size:0}.dp-game .dp-rope [data-shut] span::after{content:'Locked';font-size:13px}}
.dp-game .dp-deck .dp-person em{color:#1d1838}
@media(max-width:350px){.dp-game .dp-slots{gap:8px;padding-inline:12px}.dp-game .dp-slots b{font-size:17px}.dp-game .dp-wayh h1{font-size:40px}}
@media(min-aspect-ratio:1/1){
  .dp-game .dp-way{grid-template:auto minmax(0,1fr) auto/minmax(0,1fr) min(480px,42vw)}.dp-game .dp-way>*{grid-column:1}
  .dp-game .dp-deck{grid-area:1/2/-1/3;height:auto;padding-top:64px;box-shadow:-3px 0 0 #17153a,-6px 0 0 #8b97bd,-9px 0 0 #17153a}
  .dp-game .dp-shrink .dp-deck{transform:translateX(105%)}.dp-game .dp-lit1 .dp-deck{animation-name:dp-side}@keyframes dp-side{0%{transform:translateX(104%)}75%{transform:translateX(-6px)}}
  .dp-game .dp-hold1{font-size:16.5px}
}
@media(min-aspect-ratio:1/1) and (min-width:1000px){.dp-game .dp-wayh{padding:20px 30px 0;min-height:86px}.dp-game .dp-wayh :is(h1,h2){font-size:62px}.dp-game .dp-hold1,.dp-game .dp-deckf{padding-inline:24px}.dp-game .dp-slots{padding-inline:27px}.dp-game .dp-tiles{grid-template-columns:repeat(auto-fill,minmax(116px,1fr))}}
@media(max-height:500px){.dp-game .dp-wayh{min-height:44px;padding-top:8px}.dp-game .dp-wayh :is(h1,h2){font-size:34px}.dp-game .dp-deck{padding-top:56px}.dp-game .dp-slots{padding-top:3px}.dp-game .dp-deckf .dp-go{font-size:25px}}
`;
const named = id => REGIONS.find(r => r.id === id).name, list = l => l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l.at(-1)}` : l[0];
/* the slots over what's in the one that's open. l: [{ id, name, now() or say, n, html }]. on: which is open. Gives { redo } for when a word in them changes */
const slots = (l, on) => `${l.length > 1 ? `<div class="dp-slots" role="tablist">${l.map(s => `<button type="button" role="tab" id="dp-slot-${s.id}" data-slot="${s.id}" aria-controls="dp-in-${s.id}" aria-selected="${s.id === on}" tabindex="${s.id === on ? 0 : -1}">${s.now ? `${s.name}<b>${esc(s.now())}</b>` : `<b>${s.name}</b>`}${s.n ? `<i>${s.n}</i>` : ''}</button>`).join('')}</div>` : '<span></span>'}
  ${l.map(s => `<div class="dp-hold1" id="dp-in-${s.id}" role="${l.length > 1 ? 'tabpanel' : 'group'}" ${l.length > 1 ? `aria-labelledby="dp-slot-${s.id}"` : ''} tabindex="0" ${s.id === on ? '' : 'hidden'}>${s.html}</div>`).join('')}`;
function wireSlots(p, l, onOpen) {
  const tabs = [...p.querySelectorAll('[data-slot]')], open = (id, f) => { tabs.forEach(b => { const on = b.dataset.slot === id; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on && f) b.focus(); p.querySelector('#dp-in-' + b.dataset.slot).hidden = !on; }); onOpen(id); };
  tabs.forEach((b, i) => { b.onclick = () => open(b.dataset.slot); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); open(tabs[(i + d + tabs.length) % tabs.length].dataset.slot, true); } }; });
  return { open, redo() { l.forEach(s => { const b = s.now && p.querySelector(`#dp-slot-${s.id} b`); if (b) b.textContent = s.now(); }); } };
}
/* one place's button, with its film over it. p: { id, name, far: how many of its story's nights are won, next: the one the story goes on in } */
const land = (p, on) => `<button type="button" class="${p.far > 2 ? 'dp-told' : p.next ? 'dp-next' : ''}" id="dp-at-${p.id}" data-at="${p.id}" aria-pressed="${on}"><b>${esc(p.name)}</b><span>${p.far > 2 ? '✓ Finished' : `${p.next ? 'Next: n' : 'N'}ight ${p.far + 1} of 3`}</span></button>`;
const shut = p => `<div data-shut="${p.id}"><b>${esc(named(p.id))}</b><span>${p.after ? `Finish ${esc(list(p.after.map(named)))} to open it` : 'Finish the open ones first'}</span></div>`;

let open = 'tonight', quiet = false;      // which slot was open last; and back from the library it's all still on
/* t: tonight as main.js planned it, with places: [{ id, name, far, next }] and closed: the ones that open after them. The rest is as screens.js has it */
function tonight(page, save, t, { pack, W, url, sound, onPlace, onTap, onPair, onGo, onBack, onRead }) {
  const mood = !t.pair && t.mood && MOODS[t.mood], here = t.places.find(p => p.id === t.at), told = here && here.far > 2, left = t.places.filter(p => p.far < 3), helps = [...save.rooms.filter(r => NIGHT[r]).map(r => ROOMS[r].text[save.levels[r] - 1]), ...save.staff.map(id => `${STAFF[id].name}: ${STAFF[id].text}`)];
  const L = [{ id: 'tonight', name: 'Tonight', html: `<p>${t.story || t.last ? t.what : `Patient ${save.level} needs you in ${t.where}.`} ${t.nights[t.story - 1] || t.again}</p>
    ${told ? `<p class="dp-box"><b>${esc(t.where)} is finished.</b> An extra night here is for practice and money. ${left.length ? `The story goes on in ${esc(list(left.map(p => p.name)))}.` : 'You’ve finished every place that’s open, so go wherever you like.'}</p>` : ''}
    ${t.rule ? `<div class="dp-box" id="dp-rule"><b>${t.rule[0]}</b><div>${t.rule[1]}</div></div>` : ''}
    ${mood ? `${lesson(t.lessons.mood)}<div class="dp-box"><b>Tonight: ${esc(mood.name)}</b><div>${esc(mood.text)}</div></div>` : ''}
    ${t.solace ? '<p class="dp-box">Last night was rough. Someone left Timmy a charm.</p>' : ''}
    ${t.back ? '<p class="dp-box">Good to see you. Somebody swept the paths and left Timmy a charm, and it’s a quiet one tonight.</p>' : ''}
    ${t.carry ? `<p class="dp-box"><b>${esc(CHARMS[t.carry].name)}</b> You kept it from last time. ${esc(CHARMS[t.carry].text)}</p>` : ''}
    ${t.book ? `<div class="dp-box dp-book"><p>${esc(t.book.says)}</p>${t.book.more ? plain('read', 'Go to the library') : ''}</div>` : ''}
    ${helps.length ? `<details class="dp-helps"><summary>Your practice helps in ${count(helps.length, 'way')}</summary>${helps.map(t => `<span>${esc(t)}</span>`).join('')}</details>` : ''}` },
  t.pair && { id: 'pair', name: 'Patient', now: () => t.pair[t.two].name, html: `${lesson(t.lessons.mood)}<p>Rosa booked two. Pick who you’ll see.</p><div class="dp-cards3" role="group" aria-label="Who will you see?">${t.pair.map((g, i) => `<button type="button" class="dp-big dp-person" data-pair="${i}" aria-pressed="${i === t.two}"><div class="dp-pic dp-room">${g.face ? `<img src="${g.face}" alt="">` : ''}</div><div><b>${esc(g.name)}</b><em>${esc(MOODS[g.mood].name)}</em><span>${esc(MOODS[g.mood].text)}</span></div></button>`).join('')}</div>` },
  ...(pack ? pack.slots : [])].filter(Boolean); if (!L.some(s => s.id === open)) open = 'tonight';
  const was = current(), kept = was && was.key === t.night && !was.gone, S = kept ? was : stage({ W, url, sound, key: t.night }), old = kept && page.el.querySelector('.dp-rope'), from = old ? old.scrollLeft : 0;
  const p = page.sheet(`<div class="dp-way"><header class="dp-wayh"><h1 class="dp-h">Night ${t.night}</h1></header>
    <div class="dp-stand"></div><div class="dp-rope" role="group" aria-label="Where to?">${t.places.map(p => land(p, p.id === t.at)).join('')}${t.closed.map(shut).join('')}${t.last ? `<div><b>${esc(t.where)}</b><span>The last night</span></div>` : ''}</div>
    <div class="dp-deck">${slots(L, open)}<div class="dp-deckf">${go('down', 'Headlamp on, and in')}${plain('toPrac', 'Back to the practice')}</div></div></div>`, `Tonight: ${t.where}`);
  const rope = p.querySelector('.dp-rope'), on = p.querySelector(`#dp-at-${t.at}`), dress = q => { const c = pack ? pack.choice() : {}; S.dress(c.kit || 'student', c.helper || null, q); };
  S.mount(p, !kept && !quiet); quiet = false; S.place(t.at); dress(!kept); S.hang([...rope.children].map(el => ({ el, id: el.dataset.at || el.dataset.shut || t.at, on: el === on || t.last, told: el.classList.contains('dp-told'), shut: !!el.dataset.shut })));
  rope.scrollLeft = from; if (on) { const x = on.offsetLeft + on.offsetWidth / 2 - rope.clientWidth / 2; rope.scrollTo({ left: x, behavior: kept && !W.calm ? 'smooth' : 'instant' }); }
  const T = wireSlots(p, L, id => { open = id; onTap(); });
  if (pack) pack.wire(p, () => { onTap(); T.redo(); dress(); }); each(p, 'at', id => { if (id !== t.at) onPlace(id); }); each(p, 'pair', i => { onPair(+i); onTap(); p.querySelectorAll('[data-pair]').forEach(b => b.setAttribute('aria-pressed', b.dataset.pair === i)); T.redo(); });
  p.querySelectorAll('[data-shut]').forEach(el => { el.onclick = () => { sound.play('lock'); S.rattle(el); }; });
  page.$('down').onclick = () => { p.querySelector('.dp-way').inert = true; onGo(() => new Promise(f => S.go(f))); }; page.$('toPrac').onclick = onBack; if (page.$('read')) page.$('read').onclick = () => { quiet = true; onRead(); };
}
/* the headlamp and in, by itself: when there was a scene to read between that page and this, or it was the first night's plain one. Done when it's dark */
async function dive(page, { W, url, sound, at, kit, pal, where }) {
  const S = stage({ W, url, sound }), p = page.sheet('<div class="dp-way"><span></span><div class="dp-stand dp-alone"></div></div>', `Going down to ${where}`); S.mount(p); S.dress(kit || 'student', pal || null, true); await Promise.race([S.place(at), new Promise(f => setTimeout(f, 2500))]); await new Promise(f => S.go(f));
}
module.exports = { tonight, dive, slots, wireSlots, CSS };
