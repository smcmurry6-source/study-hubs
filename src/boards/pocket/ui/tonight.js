/* Going down for the night (docs/boards/game/OUTLINE.md): the whole screen, an operatory. Whoever needs him is in the chair, Timmy is on the tray in what's picked with whoever comes along, and every place
   is a framed picture of it, with a question mark over one that isn't open yet (oper.js draws the room, cards.js the pictures). Under it, against the cabinets, what tonight is like, on the patient's chart, and what goes along, in a steel tray: a picture for each, and the one that's picked is out. A place whose story is told says it's finished, so nobody goes back there thinking they have to.
   The first night, and a night before this script is here, have a plain one (screens.js). In more.js. */
'use strict';
const { esc, count, icon } = require('./kit.js'), STAFF = require('../data/staff.js'), CHARMS = require('../data/charms.js'), ROOMS = require('../data/rooms.js'), MOODS = require('../data/moods.js'), NIGHT = require('../data/night-rooms.js');
const { REGIONS } = require('../data/regions.js'), { lesson, plain, go, each } = require('./screens.js'), { stage, current } = require('./oper.js'), { frame, bit, bits, CSS: FRAMES } = require('./frame.js'), { card, CSS: CARDS } = require('./cards.js');
/* the whole screen, its pictures and its slots are this one's and the end of a night's (pay.js) */
const CSS = `${FRAMES}${CARDS}
.dp-game:has(.dp-way) #dp-panel#dp-panel{inset:0;width:100%;height:100%;max-height:none!important;animation:none;z-index:5}
.dp-game:has(#dp-panel:not([hidden]) .dp-way) :is(#dp-look,#dp-class){visibility:hidden}
.dp-game .dp-sheet.dp-sheet:has(>.dp-way){--ink:#fff1d6;--soft:#cbbfe4;--plum:#ffd98a;--line:#57509a;--paper2:#2c2a5e;--teal:#6fe0c2;position:relative;height:100%;max-height:none;padding:0;border:0;border-image:none;background:none;box-shadow:none;filter:none;color:var(--ink);overflow:hidden;overflow:clip}
.dp-game .dp-stage{position:absolute;left:0;top:0;image-rendering:pixelated;touch-action:manipulation}
.dp-game .dp-way{position:absolute;inset:0;display:grid;grid-template:auto minmax(0,1fr) auto auto/minmax(0,1fr);padding-top:env(safe-area-inset-top)}
.dp-game .dp-wayh{min-height:64px;padding:13px 170px 0 16px;pointer-events:none}
.dp-game .dp-wayh h1,.dp-game .dp-wayh h2{margin:0;font:400 46px/.9 var(--pix);color:#ffe3a0;text-shadow:3px 3px 0 #17153a,-1px -1px 0 #17153a,3px -1px 0 #17153a,-1px 3px 0 #17153a}
.dp-game .dp-rope{position:relative;display:flex;gap:4px;overflow-x:auto;overflow-y:hidden;margin-top:calc(-5px*var(--S));padding:calc(5px*var(--S)) 12px 0;scrollbar-width:none;scroll-snap-type:x proximity}.dp-game .dp-rope::-webkit-scrollbar{display:none}
.dp-game .dp-rope>*{flex:1 0 auto;scroll-snap-align:center;width:max(calc(62px*var(--S)),128px);max-width:max(calc(74px*var(--S)),142px);min-height:44px;padding:calc(51px*var(--S) + 2px) 0 5px;display:grid;align-content:start;justify-items:center;background:none;text-align:center;color:var(--ink)}
.dp-game .dp-rail1{position:relative;min-width:0}.dp-game .dp-along{position:absolute;z-index:2;left:0;top:0;width:44px;height:calc(47px*var(--S));min-height:44px;padding:0;background:linear-gradient(90deg,#141036e0 45%,transparent)}.dp-game .dp-along[hidden]{display:none}.dp-game .dp-along:last-child{left:auto;right:0;transform:scaleX(-1)}
.dp-game .dp-along::before{content:'';position:absolute;left:11px;top:50%;width:14px;height:14px;border:solid #ffd98a;border-width:0 0 5px 5px;transform:translateY(-50%) rotate(45deg);filter:drop-shadow(-1px 1px 0 #17153a)}.dp-game .dp-along:focus-visible{outline:3px solid #fff;outline-offset:-3px}@media(hover:hover){.dp-game .dp-along:hover::before{border-color:#fff}}.dp-game .dp-lit1 .dp-along{animation:dp-tag .25s 1.9s backwards}
.dp-game .dp-rope>:first-child{margin-left:auto}.dp-game .dp-rope>:last-child{margin-right:auto}
.dp-game .dp-rope b{padding:2px 3px 3px;letter-spacing:-.2px;font:400 20px/1 var(--pix);white-space:nowrap}
.dp-game .dp-rope span{padding:1px 6px 2px;font-size:13px;line-height:1.2;color:var(--soft)}
.dp-game .dp-rope .dp-next span{white-space:nowrap;padding-inline:5px;font-size:12.5px;color:#1d1838;background:var(--amber);font-weight:800}.dp-game .dp-rope .dp-told span{color:#0e2b33;background:#6fe0c2;font-weight:700}
.dp-game .dp-rope [aria-pressed=true] b{color:var(--dark);background:#ffe3a0}
.dp-game .dp-rope>:focus-visible{outline:none}.dp-game .dp-rope>:focus-visible b{outline:3px solid #fff;outline-offset:2px}
@media(hover:hover){.dp-game .dp-rope button:hover b{color:var(--dark);background:#ffe3a0}}
.dp-game .dp-stand{min-height:0;pointer-events:none}.dp-game .dp-wayh+.dp-stand{margin-top:-64px}
.dp-game .dp-stand.dp-alone{margin-bottom:34vh}.dp-game .dp-shrink .dp-way{pointer-events:none}.dp-game .dp-shrink .dp-way>:not(.dp-deck){opacity:0;transition:opacity .3s .1s}.dp-game .dp-shrink .dp-deck{transform:translateY(105%);transition:transform .5s cubic-bezier(.6,0,.9,.5)}.dp-game:has(.dp-shrink) :is(#dp-tools,#dp-shut){visibility:hidden}
.dp-game:has(#dp-panel:not([hidden]) .dp-way) #dp-tools{z-index:6;inset:calc(12px + env(safe-area-inset-top)) 66px auto auto}
.dp-game .dp-deck{position:relative;display:grid;grid-template-rows:auto minmax(0,1fr) auto;height:min(392px,47vh);padding-top:6px;background:linear-gradient(rgba(20,16,54,.5),rgba(20,16,54,.28) 30%,rgba(20,16,54,.5))}
.dp-game .dp-slots{position:relative;display:flex;gap:6px;padding:10px 14px 0;margin-bottom:-8px}
.dp-game .dp-slots button{--c:#7d8bb4;position:relative;flex:1 1 0;min-width:0;min-height:48px;padding:5px 3px 12px;display:grid;align-content:end;background:#353a6e;color:#cfd3f0;font-size:13px;line-height:1.1;box-shadow:inset 0 2px 0 var(--c),0 0 0 2px #17153a}
.dp-game .dp-slots b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:400 19px/1.1 var(--pix);color:var(--ink)}
.dp-game .dp-slots .dp-ic{position:relative;height:34px;margin:-8px 0 1px;pointer-events:none;filter:brightness(.82);transition:transform .16s cubic-bezier(.3,1.6,.5,1)}
.dp-game .dp-ic>*{position:absolute;left:50%;bottom:0;translate:-50% 0}.dp-game .dp-ic>img{width:42px;height:42px;object-fit:contain;object-position:50% 100%;image-rendering:pixelated}.dp-game .dp-ic .dp-him{width:46px;height:46px;overflow:hidden}.dp-game .dp-ic .dp-him i{position:absolute;left:50%;top:50%;width:62px;height:62px;margin:-29px 0 0 -31px}.dp-game .dp-ic .dp-him img{position:absolute;width:auto;height:auto;max-width:none;object-fit:initial}
.dp-game .dp-ic .dp-nopal{width:26px;height:26px;bottom:4px;border:3px dashed #8d95c4;border-radius:50%}
.dp-game .dp-slots [aria-selected=true]{--c:#fff;z-index:2;margin-top:-4px;padding-bottom:16px;background:#a9b8d0;color:#17153a}.dp-game .dp-slots [aria-selected=true] b{color:#17153a}.dp-game .dp-slots [data-slot=tonight][aria-selected=true],.dp-game .dp-slots [data-slot=pair][aria-selected=true]{background:#d79d6d}
.dp-game .dp-slots [aria-selected=true] .dp-ic{filter:drop-shadow(0 3px 0 rgba(23,21,58,.45));transform:translateY(-5px)}.dp-game .dp-slots [aria-selected=true] .dp-ic>*{scale:1.12;transform-origin:50% 100%}
@media(hover:hover){.dp-game .dp-slots button:not([aria-selected=true]):hover{background:#4a5090}.dp-game .dp-slots button:hover .dp-ic{filter:none;transform:translateY(-3px)}}
.dp-game .dp-slots button:focus-visible{outline:3px solid #fff;outline-offset:-4px}
.dp-game .dp-slots button>i{position:absolute;right:-6px;top:-9px;min-width:22px;padding:1px 5px 3px;background:var(--amber);color:var(--dark);font:400 18px/1 var(--pix)}
.dp-game .dp-hold1{min-height:0;font-size:15.5px;line-height:1.4}
.dp-game .dp-read{min-height:0;height:100%;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#7d8bb4 transparent}.dp-game .dp-read>:is(p,.dp-tiles,.dp-cards3){margin:0 0 10px}
.dp-game .dp-deck:not(.dp-over *)>.dp-hold1{z-index:1;margin:0 7px;padding:14px 14px 13px 15px;overflow:hidden}.dp-game .dp-deck>.dp-hold1[hidden]{display:none}
.dp-game .dp-deck>.dp-chart1{--ink:#2b2350;--soft:#5c5378;--plum:#8c2f4c;--line:#b9a7c9;--teal:#12695a;color:var(--ink)}
.dp-game .dp-deck:not(.dp-over *)>.dp-hold1.dp-steel{padding:19px 20px 17px}
.dp-game .dp-deck:not(.dp-over *)>.dp-hold1:not(.dp-first1){animation:dp-deal1 .26s cubic-bezier(.2,1.3,.4,1)}@keyframes dp-deal1{0%{transform:translateY(26px) rotate(1.4deg);opacity:0}}
.dp-game .dp-read>.dp-lead1{padding-bottom:9px;border-bottom:2px dashed #cfc3d8;font-size:16px;line-height:1.38}
.dp-game .dp-clip{position:absolute;z-index:2;left:50%;top:-13px;transform:translateX(-50%)}.dp-game .dp-deck:has(.dp-clip){padding-top:22px}.dp-game .dp-deck:has(.dp-clip)>.dp-chart1{padding-top:32px}
.dp-game .dp-stamp{float:right;margin:3px 2px 4px 10px;padding:3px 9px 5px;border:3px solid;color:#12806a;font:400 23px/1 var(--pix);transform:rotate(-7deg)}
.dp-game .dp-steel :is(.dp-big,.dp-tile){--c:#57609a;background:#262a5c;color:var(--ink)}
.dp-game .dp-steel :is(.dp-big,.dp-tile)[aria-pressed=true]{--c:var(--amber);background:#4a3a6b;outline-color:var(--amber)}
.dp-game .dp-chart1 .dp-big{--c:#b9a7c9;background:#fff;color:var(--ink)}.dp-game .dp-chart1 .dp-big[aria-pressed=true]{--c:#d9822b;background:#fff0cd;outline-color:#d9822b}
.dp-game .dp-hold1 .dp-read>.dp-cards3{margin:3px 3px 11px}
.dp-game .dp-hold1 .dp-reward .dp-go{color:var(--dark)}
@media(hover:hover){.dp-game .dp-steel button:is(.dp-big,.dp-tile):not(:disabled):hover{--c:#ffe3a0;background:#3d3880}.dp-game .dp-steel button:is(.dp-big,.dp-tile)[aria-pressed=true]:hover{--c:var(--amber);background:#574680}.dp-game .dp-chart1 button.dp-big:not(:disabled):hover{background:#fff7e2}}
.dp-game .dp-hold1 .dp-box{margin:0 0 9px;padding:8px 10px;background:#fff0cd;box-shadow:inset 4px 0 0 #e9a13b}.dp-game .dp-hold1 .dp-new{margin:0 0 9px;background:#d5f2e8;color:#133f45}.dp-game .dp-hold1 .dp-new b{color:#10263a}.dp-game .dp-steel .dp-new{background:#1f5a62;color:#fff}
.dp-game .dp-hold1 .dp-deep{margin:6px 3px}.dp-game .dp-bands{grid-column:1/-1;display:flex;gap:4px;height:22px;margin-top:4px}.dp-game .dp-bands i{flex:1;background:#fff;opacity:.22;box-shadow:0 0 0 2px #17153a}.dp-game .dp-bands .dp-open1{opacity:.6}.dp-game .dp-bands .dp-on1{background:var(--amber);opacity:1}.dp-game .dp-hold1 .dp-deep button:disabled{--c:#4b5183;background:#262a5c;color:#8f93bd}
.dp-game .dp-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:13px;padding:3px}.dp-game .dp-steel .dp-tiles{grid-template-columns:repeat(auto-fit,minmax(88px,124px));justify-content:center}.dp-game .dp-steel .dp-picked{text-align:center}
.dp-game .dp-tile{position:relative;display:grid;align-content:start;padding:0 0 7px;text-align:center;box-shadow:-3px 0 0 var(--c),3px 0 0 var(--c),0 -3px 0 var(--c),0 3px 0 var(--c)}
.dp-game .dp-tile b{padding:6px 1px 0;font:400 18px/1 var(--pix);color:var(--plum)}.dp-game .dp-tile .dp-pic{position:relative;height:68px;display:grid;place-items:center;overflow:hidden}
.dp-game .dp-picked b{color:var(--plum)}.dp-game .dp-picked small{display:block;font-size:13.5px;color:var(--soft)}
.dp-game .dp-hold1 details summary{min-height:44px;display:flex;align-items:center;font-weight:800;text-decoration:underline;cursor:pointer}.dp-game .dp-hold1 details span{display:block;margin-bottom:3px}
.dp-game .dp-deckf{display:flex;align-items:center;gap:12px;padding:9px 14px calc(13px + env(safe-area-inset-bottom))}
.dp-game .dp-deckf .dp-go{flex:1;min-width:0;margin:0;font-size:31px;background:var(--amber);color:var(--dark);border-bottom-color:var(--amberd)}
.dp-game #dp-down{position:relative;display:flex;align-items:center;justify-content:center;gap:9px;min-height:60px;padding:4px 10px 6px 6px;line-height:.95;text-wrap:balance;background:linear-gradient(#ffe08a,#ffc04a);box-shadow:0 0 0 3px #17153a,0 0 22px rgba(255,205,110,.6)}
.dp-game #dp-down canvas{flex:none;margin:-8px 0 -6px;animation:dp-lampy 2.2s ease-in-out infinite}@keyframes dp-lampy{50%{filter:brightness(1.12) drop-shadow(0 0 9px #fffbe0)}}
.dp-game .dp-deckf .dp-plain{flex:none;width:auto;min-width:66px;min-height:60px;margin:0;padding:4px 12px;color:#fff1d6;font:400 22px/1 var(--pix);text-decoration:none;background:#353a6e;box-shadow:inset 0 2px 0 #7d8bb4,0 0 0 3px #17153a}
@media(hover:hover){.dp-game .dp-deckf .dp-plain:hover{background:#4a5090}}
.dp-game .dp-way~#dp-shut,.dp-game #dp-shut:has(~.dp-way){top:calc(12px + env(safe-area-inset-top));right:12px;z-index:7}
@keyframes dp-slam{0%{opacity:0;transform:scale(2.4)}60%{opacity:1;transform:scale(.94)}}@keyframes dp-rise{0%{transform:translateY(102%)}75%{transform:translateY(-6px)}}@keyframes dp-tag{0%{opacity:0;transform:translateY(-8px)}}
.dp-game .dp-lit1 .dp-way{pointer-events:none}
.dp-game .dp-lit1 .dp-wayh>*{transform-origin:0 50%;animation:dp-slam .34s calc(var(--at,1.95s)) backwards}.dp-game .dp-lit1 .dp-deck{animation:dp-rise .46s 1.9s cubic-bezier(.2,.8,.3,1) backwards}.dp-game .dp-lit1 .dp-rope>*>:is(b,span){animation:dp-tag .25s 1.75s backwards}
@media(max-aspect-ratio:1/1) and (max-height:620px){.dp-game .dp-deck{height:51vh}.dp-game .dp-deckf{padding-block:7px 8px}.dp-game .dp-deckf .dp-go.dp-go,.dp-game .dp-deckf .dp-plain{min-height:48px;padding-block:3px 5px}.dp-game .dp-deckf .dp-go{font-size:27px}.dp-game .dp-slots{padding-top:7px}.dp-game .dp-slots button{min-height:44px;padding-block:2px 9px}.dp-game .dp-slots [aria-selected=true]{padding-bottom:13px}.dp-game .dp-slots .dp-ic{display:none}.dp-game .dp-hold1{font-size:14.5px}.dp-game .dp-read>.dp-lead1{font-size:15px}.dp-game .dp-rope [data-shut] span{font-size:0}.dp-game .dp-rope [data-shut] span::after{content:'Locked';font-size:13px}}
.dp-game .dp-chart1 .dp-person em{color:#fff}
@media(max-width:350px){.dp-game .dp-slots{gap:5px;padding-inline:11px}.dp-game .dp-slots b{font-size:17px}.dp-game .dp-deckf{padding-inline:11px;gap:10px}.dp-game #dp-down{gap:4px}.dp-game .dp-deckf .dp-go{font-size:25px}.dp-game .dp-deckf .dp-plain{min-width:54px;padding-inline:8px}.dp-game .dp-wayh h1{font-size:40px}}
@media(min-aspect-ratio:1/1){
  .dp-game .dp-way{grid-template:auto minmax(0,1fr) auto/minmax(0,1fr) min(480px,42vw)}.dp-game .dp-way>*{grid-column:1}
  .dp-game .dp-deck{grid-area:1/2/-1/3;height:auto;padding-top:64px;background:linear-gradient(rgba(20,16,54,.55),rgba(20,16,54,.3))}.dp-game .dp-deck:has(.dp-clip){padding-top:84px}
  .dp-game .dp-shrink .dp-deck{transform:translateX(105%)}.dp-game .dp-lit1 .dp-deck{animation-name:dp-side}@keyframes dp-side{0%{transform:translateX(104%)}75%{transform:translateX(-6px)}}
  .dp-game .dp-hold1{font-size:16.5px}
}
@media(min-aspect-ratio:1/1) and (min-width:1000px){.dp-game .dp-wayh{padding:20px 30px 0;min-height:86px}.dp-game .dp-wayh :is(h1,h2){font-size:62px}.dp-game .dp-deck:not(.dp-over *)>.dp-hold1{margin-inline:18px;padding-inline:20px}.dp-game .dp-deckf{padding-inline:24px;padding-bottom:20px}.dp-game .dp-slots{padding-inline:27px;gap:10px}.dp-game .dp-read{font-size:17px}.dp-game .dp-steel .dp-tiles{grid-template-columns:repeat(auto-fit,minmax(130px,170px))}.dp-game .dp-steel .dp-tile .dp-pic{height:124px}.dp-game .dp-steel .dp-tile .dp-pic>*{scale:2}.dp-game .dp-deck:not(.dp-over *){padding-top:100px!important}}
@media(max-height:500px){.dp-game .dp-wayh{min-height:44px;padding-top:8px}.dp-game .dp-wayh :is(h1,h2){font-size:34px}.dp-game .dp-deck{padding-top:54px}.dp-game .dp-deck:has(.dp-clip){padding-top:66px}.dp-game .dp-slots{padding-top:6px}.dp-game .dp-slots button{min-height:44px;padding-block:2px 10px}.dp-game .dp-slots .dp-ic{display:none}.dp-game .dp-deckf{padding-block:6px 9px}.dp-game .dp-deckf .dp-go.dp-go,.dp-game .dp-deckf .dp-plain{min-height:48px;padding-block:3px 5px}.dp-game .dp-deckf .dp-go{font-size:25px}}
`;
const named = id => REGIONS.find(r => r.id === id).name, list = l => l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l.at(-1)}` : l[0];
/* the slots over what's in the one that's open. l: [{ id, name, now() or say, n, html }]. on: which is open. Gives { redo } for when a word in them changes */
const slots = (l, on) => `${l.length > 1 ? `<div class="dp-slots" role="tablist">${l.map(s => `<button type="button" role="tab" id="dp-slot-${s.id}" data-slot="${s.id}" aria-controls="dp-in-${s.id}" aria-selected="${s.id === on}" tabindex="${s.id === on ? 0 : -1}">${s.icon ? `<span class="dp-ic" aria-hidden="true">${s.icon()}</span>` : ''}${s.now ? `${s.name}<b>${esc(s.now())}</b>` : `<b>${s.name}</b>`}${s.n ? `<i>${s.n}</i>` : ''}</button>`).join('')}</div>` : '<span></span>'}
  ${l.map(s => `<div class="dp-hold1 dp-first1 ${s.tray ? 'dp-steel' : 'dp-chart1'}" id="dp-in-${s.id}" role="${l.length > 1 ? 'tabpanel' : 'group'}" ${l.length > 1 ? `aria-labelledby="dp-slot-${s.id}"` : ''} tabindex="0" ${s.id === on ? '' : 'hidden'}><div class="dp-read">${s.html}</div></div>`).join('')}`;
function wireSlots(p, l, onOpen) {
  const tabs = [...p.querySelectorAll('[data-slot]')], open = (id, f) => { tabs.forEach(b => { const on = b.dataset.slot === id; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on && f) b.focus(); const h = p.querySelector('#dp-in-' + b.dataset.slot); h.classList.remove('dp-first1'); h.hidden = !on; }); onOpen(id); };
  tabs.forEach((b, i) => { b.onclick = () => open(b.dataset.slot); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); open(tabs[(i + d + tabs.length) % tabs.length].dataset.slot, true); } }; });
  return { open, redo() { l.forEach(s => { const b = s.now && p.querySelector(`#dp-slot-${s.id} b`); if (b) b.textContent = s.now(); const i = s.icon && s.tray && s.id !== 'depth' && p.querySelector(`#dp-slot-${s.id} .dp-ic`); if (i) i.innerHTML = s.icon(); }); } };
}
/* one place's button, with its picture over it. p: { id, name, far: how many of its story's nights are won, next: the one the story goes on in } */
const land = (p, on, i) => `<button type="button" class="${p.far > 2 ? 'dp-told' : p.next ? 'dp-next' : ''}" id="dp-at-${p.id}" data-at="${p.id}" aria-pressed="${on}">${card(i)}<b>${esc(p.name)}</b><span>${p.far > 2 ? '✓ Finished' : `${p.next ? 'Next: n' : 'N'}ight ${p.far + 1} of 3`}</span></button>`;
const shut = (p, i) => `<div data-shut="${p.id}">${card(i, true)}<b>${esc(named(p.id))}</b><span>${p.after ? `Finish ${esc(list(p.after.map(named)))} to open it` : 'Finish the open ones first'}</span></div>`;

let open = 'tonight', quiet = false;      // which slot was open last; and back from the library it's all still on
/* t: tonight as main.js planned it, with places: [{ id, name, far, next }] and closed: the ones that open after them. The rest is as screens.js has it */
function tonight(page, save, t, { pack, W, url, sound, onPlace, onTap, onPair, onGo, onBack, onRead }) {
  const mood = !t.pair && t.mood && MOODS[t.mood], here = t.places.find(p => p.id === t.at), told = here && here.far > 2, left = t.places.filter(p => p.far < 3), helps = [...save.rooms.filter(r => NIGHT[r]).map(r => ROOMS[r].text[save.levels[r] - 1]), ...save.staff.map(id => `${STAFF[id].name}: ${STAFF[id].text}`)];
  const L = [{ id: 'tonight', name: 'Tonight', icon: () => bit('note', .7), html: `${told ? '<span class="dp-stamp" aria-hidden="true">Finished</span>' : ''}<p class="dp-lead1">${t.story || t.last ? t.what : `Patient ${save.level} needs you in ${t.where}.`} ${t.nights[t.story - 1] || t.again}</p>
    ${told ? `<p class="dp-box"><b>${esc(t.where)} is finished.</b> An extra night here is for practice and money. ${left.length ? `The story goes on in ${esc(list(left.map(p => p.name)))}.` : 'You’ve finished every place that’s open, so go wherever you like.'}</p>` : ''}
    ${t.rule ? `<div class="dp-box" id="dp-rule"><b>${t.rule[0]}</b><div>${t.rule[1]}</div></div>` : ''}
    ${mood ? `${lesson(t.lessons.mood)}<div class="dp-box" id="dp-mood"><b>Tonight: ${esc(mood.name)}</b><div>${esc(mood.text)}</div></div>` : ''}
    ${t.solace ? '<p class="dp-box">Last night was rough. Someone left Timmy a charm.</p>' : ''}
    ${t.back ? '<p class="dp-box">Good to see you. Somebody swept the paths and left Timmy a charm, and it’s a quiet one tonight.</p>' : ''}
    ${t.carry ? `<p class="dp-box"><b>${esc(CHARMS[t.carry].name)}</b> You kept it from last time. ${esc(CHARMS[t.carry].text)}</p>` : ''}
    ${t.book ? `<div class="dp-box dp-book"><p>${esc(t.book.says)}</p>${t.book.more ? plain('read', 'Go to the library') : ''}</div>` : ''}
    ${helps.length ? `<details class="dp-helps"><summary>Your practice helps in ${count(helps.length, 'way')}</summary>${helps.map(t => `<span>${esc(t)}</span>`).join('')}</details>` : ''}` },
  t.pair && { id: 'pair', name: 'Patient', icon: () => t.pair[t.two].face ? `<img src="${t.pair[t.two].face}" alt="">` : '', now: () => t.pair[t.two].name, html: `${lesson(t.lessons.mood)}<p>Rosa booked two. Pick who you’ll see.</p><div class="dp-cards3" role="group" aria-label="Who will you see?">${t.pair.map((g, i) => `<button type="button" class="dp-big dp-person" data-pair="${i}" aria-pressed="${i === t.two}"><div class="dp-pic dp-room">${g.face ? `<img src="${g.face}" alt="">` : ''}</div><div><b>${esc(g.name)}</b><em>${esc(MOODS[g.mood].name)}</em><span>${esc(MOODS[g.mood].text)}</span></div></button>`).join('')}</div>` },
  ...(pack ? pack.slots : [])].filter(Boolean); if (!L.some(s => s.id === open)) open = 'tonight';
  const was = current(), kept = was && was.key === t.night && !was.gone, S = kept ? was : stage({ W, url, sound, key: t.night }), old = kept && page.el.querySelector('.dp-rope'), from = old ? old.scrollLeft : 0;
  const p = page.sheet(`<div class="dp-way"><header class="dp-wayh"><h1 class="dp-h">Night ${t.night}</h1></header>
    <div class="dp-stand"></div><div class="dp-rail1"><div class="dp-rope" role="group" aria-label="Where to?">${t.places.map((p, i) => land(p, p.id === t.at, i)).join('')}${t.closed.map((p, i) => shut(p, t.places.length + i)).join('')}${t.last ? `<div>${card(t.places.length)}<b>${esc(t.where)}</b><span>The last night</span></div>` : ''}</div>${['Earlier places', 'More places'].map(n => `<button type="button" class="dp-along" aria-label="${n}" hidden></button>`).join('')}</div>
    <div class="dp-deck">${slots(L, open)}${L.length > 1 ? '' : `<div class="dp-clip">${bit('clip')}</div>`}<div class="dp-deckf"><button type="button" class="dp-plain" id="dp-toPrac" aria-label="Back to the practice">Back</button>${go('down', `${bit('lamp', .8)}<span>Headlamp on, and in</span>`)}</div></div></div>`, `Tonight: ${t.where}`);
  p.querySelectorAll('.dp-hold1').forEach(h => frame(h, url(`menu-${h.classList.contains('dp-steel') ? 'tray' : 'chart'}.webp`))); bits(p, url('menu-bits.webp'));
  const rope = p.querySelector('.dp-rope'), on = p.querySelector(`#dp-at-${t.at}`), dress = q => { const c = pack ? pack.choice() : {}; S.dress(c.kit || 'student', c.helper || null, q); };
  S.mount(p, !kept && !quiet); quiet = false; S.place(t.at); dress(!kept); S.hang([...rope.children].map(el => ({ el, id: el.dataset.at || el.dataset.shut || t.at, on: el === on || t.last, told: el.classList.contains('dp-told'), shut: !!el.dataset.shut })));
  along(p, rope, W.calm, sound); rope.scrollLeft = from; if (on) { const x = on.offsetLeft + on.offsetWidth / 2 - rope.clientWidth / 2; rope.scrollTo({ left: x, behavior: kept && !W.calm ? 'smooth' : 'instant' }); }
  const T = wireSlots(p, L, id => { open = id; onTap(); });
  if (pack) pack.wire(p, () => { onTap(); T.redo(); dress(); }); each(p, 'at', id => { if (id !== t.at) onPlace(id); }); each(p, 'pair', i => { onPair(+i); onTap(); p.querySelectorAll('[data-pair]').forEach(b => b.setAttribute('aria-pressed', b.dataset.pair === i)); T.redo(); });
  p.querySelectorAll('[data-shut]').forEach(el => { el.onclick = () => { sound.play('lock'); S.rattle(el); }; });
  page.$('down').onclick = () => { p.querySelector('.dp-way').inert = true; onGo(() => new Promise(f => S.go(f))); }; page.$('toPrac').onclick = onBack; if (page.$('read')) page.$('read').onclick = () => { quiet = true; onRead(); };
}
/* there are more places than fit: an arrow at an end that goes on, and the wheel goes along them */
function along(p, rope, calm, sound) {
  const l = [...p.querySelectorAll('.dp-along')], see = () => l.forEach((b, i) => { b.hidden = i ? rope.scrollLeft > rope.scrollWidth - rope.clientWidth - 40 : rope.scrollLeft < 40; });
  l.forEach((b, i) => { b.onclick = () => { sound.play('page'); rope.scrollBy({ left: (i ? 1 : -1) * rope.clientWidth * .7, behavior: calm ? 'instant' : 'smooth' }); }; }); rope.onscroll = see; new ResizeObserver(see).observe(rope); see();
  rope.addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && !e.ctrlKey && rope.scrollWidth > rope.clientWidth) { e.preventDefault(); rope.scrollBy({ left: e.deltaY * (e.deltaMode ? 30 : 1), behavior: 'instant' }); } }, { passive: false });
}
/* the headlamp and in, by itself: when there was a scene to read between that page and this, or it was the first night's plain one. Done when it's dark */
async function dive(page, { W, url, sound, at, kit, pal, where }) {
  const S = stage({ W, url, sound }), p = page.sheet('<div class="dp-way"><span></span><div class="dp-stand dp-alone"></div></div>', `Going down to ${where}`); S.mount(p); S.dress(kit || 'student', pal || null, true); await Promise.race([S.place(at), new Promise(f => setTimeout(f, 2500))]); await new Promise(f => S.go(f));
}
module.exports = { tonight, dive, slots, wireSlots, CSS };
