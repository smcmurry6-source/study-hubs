/* The title, and how a new practice starts (docs/boards/game/OPENING.md): the opening's film with its words, the repairs that take Timmy's last five hundred dollars, and the first day, one thing at
   a time, up to the first night. The pictures are world/film.js and the words of the film data/opening.js. In open.js, the game's third script, so everything here has its own room.

   How far somebody is is one number in the save, best.open, which only grows, so any device carries on from the same step:
     .1 to .7   the film, by scene          1 to 31   it's over; 1 + which repairs are done, a bit each (FIX)
     32 the practice is whole   33 the diploma hangs   34 the sign says Open   35 Marlo has been seen   36 the first day has been explained, or this practice is older than the opening

   g is what main.js has: { engine, page, save, sync, sound, world, phase(), to(phase), day, things, more() (fetches more.js), plan(), begin(plan, kit), stand(), home(), go() (into the game: whatever comes first), hear(on), inside(is he?),
     hour(at): another time of day, or nothing for the real one, outside: what's heard from in there, context() }. fetched(region): its script and its pictures. staged(reel, region): the end of a region's story (world/ending.js), in the same frame, with the same band. at(phase) is asked before every change of phase: true, and the opening takes it from there. key(k): the same for a key */
'use strict';
const { esc } = require('./kit.js'), HELP = require('../data/help.js'), { film: FILM, BEATS, SHEET } = require('../world/film.js'), queue = require('../learn/queue.js'), cases = require('../learn/cases.js'), { STEPS, FIX, SAY, ASKS } = require('../data/firstday.js'), { ROOM } = require('../world/plan.js'), ROOMS = require('../data/rooms.js'), { REGULARS } = require('../data/town.js'), { unitsOf, REGIONS } = require('../data/regions.js');
const SCENES = [...new Set(BEATS.map(b => b.s))], EVENING = { winter: 16.4, spring: 18.7, summer: 19.3, fall: 17.6 };
const EDGE = c => `3px 0 0 ${c},-3px 0 0 ${c},0 -3px 0 ${c},3px 3px 0 ${c},-3px 3px 0 ${c},3px 6px 0 ${c},-3px 6px 0 ${c},0 9px 0 ${c},3px 9px 0 ${c},-3px 9px 0 ${c}`;
/* A gold restoration over two ivory roots, drawn on the title's pixel grid. */
const crest = `<svg class="dp-crest" aria-hidden="true" viewBox="0 0 84 24" shape-rendering="crispEdges">
  <path fill="#ffcf69" d="M4 12h24v1H4zm8 3h17v1H12zm44-3h24v1H56zm-1 3h17v1H55zM1 11h2v3H1zm80 0h2v3h-2z"/>
  <path fill="#291532" d="M35 0h5v1h4V0h5v1h2v2h2v8h-1v3h-1v4h-1v3h-1v2h-2v1h-3v-2h-1v-4h-2v4h-1v2h-3v-1h-2v-2h-1v-3h-1v-4h-1v-3h-1V3h2V1h2z"/>
  <path fill="#c498ac" d="M34 11h16v5h-1v4h-1v2h-3v-5h-1v-2h-4v2h-1v5h-3v-2h-1v-4h-1z"/>
  <path fill="#fff7dc" d="M35 12h14v3h-1v4h-1v2h-1v-5h-1v-2h-6v2h-1v5h-1v-2h-1v-4h-1z"/>
  <path fill="#ac4923" d="M33 4h18v8h-3v1H36v-1h-3z"/>
  <path fill="#f09422" d="M34 3h2V2h4v1h4V2h4v1h2v2h1v5h-2v1H35v-1h-2V5h1z"/>
  <path fill="#ffda49" d="M34 4h2V2h4v1h5V2h3v2h1v4h-2v2H35V9h-1z"/>
  <path fill="#fff7a0" d="M36 3h4v1h5v1h-6v2h-2v2h-2V5h1zM46 3h2v2h-2zM34 10h5v1h-5zm10 0h5v1h-5z"/>
  <path fill="white" d="M37 2h1v6h-1zm-2 2h5v1h-5zM25 4h1v5h-1zm-2 2h5v1h-5zm33 1h1v5h-1zm-2 2h5v1h-5z"/>
</svg>`;
const titleFrame = `<div id="dp-shade"></div><div class="dp-dusk"></div>
<div class="dp-brand"><h1 class="dp-name">${crest}<span>Crown</span> <span>Harbor</span></h1><nav class="dp-first" aria-label="Crown Harbor"></nav></div>`;
const CSS = `
/* Keep the hit area fixed while the button is held. */
.dp-game button:enabled:not([aria-disabled=true]):active{filter:brightness(.84) saturate(1.3)}
.dp-game .dp-first button.dp-go:active{border-color:#b75832 #eea342 #fff1a4;box-shadow:inset 0 5px #e39b40,4px 0 #291332,-4px 0 #291332,0 -4px #291332,0 4px #170d2a}
.dp-game .dp-glint{position:absolute;z-index:10;pointer-events:none;width:13px;height:13px;margin:-6px;background:#fff7aa;clip-path:polygon(40% 0,60% 0,60% 32%,100% 32%,100% 65%,60% 65%,60% 100%,40% 100%,40% 65%,0 65%,0 32%,40% 32%)}
@media(prefers-reduced-motion:no-preference){
 .dp-game .dp-first .dp-go:first-child:before,.dp-game .dp-first .dp-go:first-child:after{transition:translate .14s ease-out}
 .dp-game .dp-first .dp-go:first-child:is(:hover,:active):before{translate:5px 0}
 .dp-game .dp-first .dp-go:first-child:is(:hover,:active):after{translate:-5px 0}
}
.dp-game #dp-open{position:absolute;inset:0;z-index:5;pointer-events:none}.dp-game #dp-open>*{pointer-events:auto}
.dp-game.dp-intro #dp-tools{top:13px!important;right:13px!important;left:auto!important;bottom:auto!important}.dp-game.dp-film1 #dp-helpBtn{display:none}
.dp-game #dp-open :is(#dp-shade,.dp-dusk){position:absolute;inset:0;pointer-events:none}
.dp-game #dp-shade{background:#100b25}.dp-game #dp-shade canvas{display:block;width:100%;height:100%;image-rendering:pixelated}
.dp-game .dp-dusk{background:linear-gradient(90deg,#110b27e6,#130d2c80 36%,transparent 69%),linear-gradient(#0f092e69,transparent 30%,transparent 72%,#0d0826d9)}
.dp-game .dp-brand{position:absolute;left:4%;width:41%;top:48%;transform:translateY(-50%);text-align:center}
.dp-game .dp-name{margin:0 0 .35em;font:400 min(13vw,19vh)/.78 var(--pix);color:#fff7d6;text-shadow:0 4px #f2c5a9,0 7px #b5798d,${EDGE('#241235')},0 14px #8a354c;filter:drop-shadow(0 5px #180e30)}
.dp-game .dp-crest{display:block;width:2.85em;margin:0 auto .02em}
.dp-game .dp-name span{display:inline-block}
.dp-game .dp-name span+span{color:#ffe385;text-shadow:0 4px #ffb443,0 7px #df7032,${EDGE('#241235')},0 14px #94354c}
.dp-game .dp-first{display:grid;justify-items:center;gap:9px;margin:auto;width:min(340px,95%)}
.dp-game .dp-first p{padding:9px;background:#170e2afa;color:#fff7e6;font:400 22px/1.06 var(--pix)}
.dp-game .dp-first button.dp-go,.dp-game .dp-first button.dp-lock{font:400 clamp(25px,4vh,34px)/1 var(--pix);min-height:44px;margin:0;padding:5px 16px 8px;background:none;color:#ffefc7;box-shadow:none;border:none;text-shadow:2px 3px #190e2a,-2px -2px #190e2a}
.dp-game .dp-first button.dp-go{position:relative;width:100%;font-size:clamp(30px,5vh,46px);color:#321831;background:linear-gradient(#ffed9b 50%,#ffd665 50%);text-shadow:0 2px #fff1b5;border:3px solid;border-color:#fff9c0 #e89b43 #b95835 #ffca67;box-shadow:0 4px #713244,4px 0 #291332,-4px 0 #291332,0 -4px #291332,0 8px #170d2a}
.dp-game .dp-first .dp-go:first-child:before,.dp-game .dp-first .dp-go:first-child:after{content:"";position:absolute;top:42%;left:7%;width:9px;height:9px;transform:rotate(45deg);background:#0d8f86;box-shadow:0 0 0 2px #59263a}
.dp-game .dp-first .dp-go:first-child:after{left:auto;right:7%}
.dp-game .dp-first>div{display:grid;margin-top:6px;background:#150e2bc9;width:100%}
.dp-game .dp-first .dp-lock:hover{color:#73ffe2}
@media(max-aspect-ratio:1/1){
 .dp-game .dp-dusk{background:linear-gradient(#110b27ed,transparent 45%,transparent 58%,#110b27ed)}
 .dp-game .dp-brand{inset:0;width:auto;transform:none;pointer-events:none!important}
 .dp-game .dp-name{margin:0;position:absolute;top:max(64px,9%);width:100%;font-size:min(24vw,12vh)}
 .dp-game .dp-first{position:absolute;bottom:max(36px,8%,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);width:min(78%,340px);pointer-events:auto}
 .dp-game .dp-first:has(p){background:#160c29eb}
}
@media(max-height:650px){
 .dp-game .dp-first{gap:6px}
 .dp-game .dp-first button.dp-lock{font-size:22px}
 .dp-game .dp-first p{font-size:19px}
 .dp-game .dp-brand:has(.dp-first p) .dp-name{visibility:hidden}
}
@media(max-height:500px) and (min-aspect-ratio:1/1){
 .dp-game .dp-name{font-size:min(12vw,16vh)}
 .dp-game .dp-first>div{display:flex;justify-content:center}
 .dp-game .dp-first .dp-lock{flex:1}
 .dp-game .dp-first button.dp-lock{padding:3px 7px}
 .dp-game .dp-brand:has(.dp-first p) .dp-name{display:none}
}
@media(max-width:680px) and (min-aspect-ratio:1/1){
 .dp-game .dp-first button.dp-lock{font-size:19px}
 .dp-game .dp-first button.dp-go{font-size:26px}
}
.dp-game .dp-reel{position:absolute;inset:0;cursor:pointer}
.dp-game .dp-band{position:absolute;left:0;right:0;bottom:0;height:var(--band);display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 18px;align-items:center;padding:10px max(16px,calc(50vw - 470px)) 14px;background:#170c22;box-shadow:0 -3px 0 #48243a,0 -6px 0 #170c22;color:#fff7e6}
.dp-game .dp-band p{font:400 31px/1.06 var(--pix);text-wrap:balance}.dp-game .dp-band p b{display:block;margin-bottom:4px;font:400 22px/1 var(--pix);color:var(--amber)}.dp-game .dp-band p.dp-told{color:#f3d9c0}
.dp-game .dp-band p:not(:empty){animation:dp-line .24s steps(4)}@keyframes dp-line{0%{transform:translateY(9px);opacity:0}}
.dp-game .dp-band div{display:flex;gap:12px}.dp-game .dp-band button{min-width:48px;height:48px;padding:0 15px 4px;background:#3a2350;color:#fff7e6;font:400 25px/1 var(--pix);box-shadow:-3px 0 0 #0d0615,3px 0 0 #0d0615,0 -3px 0 #0d0615,0 3px 0 #0d0615}
.dp-game .dp-band #dp-on{color:var(--amber);animation:dp-on 1.2s steps(2) infinite}@keyframes dp-on{50%{color:#fff7e6}}
.dp-game .dp-dip{position:absolute;inset:0;background:#0d0615;pointer-events:none!important;opacity:0;animation:dp-dip .7s linear}@keyframes dp-dip{0%,20%{opacity:1}100%{opacity:0}}
@media(max-aspect-ratio:1/1){.dp-game .dp-band{grid-template-columns:1fr;grid-template-rows:1fr auto;padding:12px 16px 14px}.dp-game .dp-band p{font-size:29px}.dp-game .dp-band div{justify-content:space-between}}
@media(max-width:379px){.dp-game .dp-band p{font-size:25px}.dp-game .dp-band{padding:10px 13px 12px}}
@media(max-height:500px) and (min-aspect-ratio:1/1){.dp-game .dp-band p{font-size:25px}.dp-game .dp-band p b{font-size:19px;margin-bottom:1px}}
/* a thing to tap in the scene: the one that's lit */
.dp-game .dp-hot1{position:absolute;left:0;top:0;min-width:64px;min-height:60px;padding:6px 8px;display:grid;justify-items:center;align-content:end;gap:2px;background:none;color:#fff7e6;font:400 23px/1 var(--pix)!important}
.dp-game .dp-hot1 span{padding:3px 9px 5px;background:var(--dark)}.dp-game .dp-hot1::before{content:"";position:absolute;z-index:-1;left:50%;top:50%;width:150px;height:150px;margin:-82px 0 0 -75px;background:radial-gradient(circle,rgba(255,214,120,.85),rgba(255,190,90,.34) 42%,transparent 68%);animation:dp-glow 1.5s ease-in-out infinite}
@keyframes dp-glow{50%{transform:scale(.72);opacity:.62}}.dp-game .dp-hot1 img{height:78px;filter:drop-shadow(3px 0 0 #48243a) drop-shadow(-3px 0 0 #48243a) drop-shadow(0 3px 0 #48243a) drop-shadow(0 -3px 0 #48243a)}
@media(max-aspect-ratio:1/1){.dp-game .dp-jar{gap:10px}.dp-game .dp-jar img{width:46px;height:56px}.dp-game .dp-jar h2{font-size:28px}.dp-game .dp-jar strong{font-size:40px}.dp-game .dp-fix{padding:6px 11px 8px!important}.dp-game[data-phase=opening] .dp-cards3{gap:11px;margin-top:10px}}
@media(max-width:359px){.dp-game .dp-jar h2{font-size:23px}.dp-game .dp-jar strong{font-size:34px}}
.dp-game .dp-sign{display:block;padding:8px 13px 10px;background:#b2303f;color:#fff7e6;font:400 31px/1 var(--pix);border:4px solid;border-color:#f4c98a #b47953 #6d3a45 #d79d6d;box-shadow:-3px 0 0 var(--dark),3px 0 0 var(--dark),0 -3px 0 var(--dark),0 3px 0 var(--dark)}.dp-game .dp-sign.dp-yes{background:var(--teal);animation:dp-turn .4s steps(6)}@keyframes dp-turn{0%{transform:scaleX(1)}50%{transform:scaleX(0)}}
.dp-game .dp-jar{display:flex;align-items:center;gap:14px}.dp-game .dp-jar img{width:64px;height:76px;object-fit:contain}.dp-game .dp-jar strong{flex:none;margin-left:auto;font:400 46px/1 var(--pix);color:var(--teal)}.dp-game .dp-jar strong.dp-out{color:var(--coral)}
.dp-game .dp-fix{grid-template-columns:1fr auto!important;padding:9px 13px 11px!important}.dp-game .dp-fix:disabled{opacity:1}.dp-game .dp-fix:disabled .dp-price{color:var(--teal);font-size:24px}
.dp-game .dp-know{justify-self:center;font-size:15px}.dp-game .dp-foot.dp-solo{padding-top:2px}
.dp-game[data-phase=opening] #dp-panel{max-height:68%}@media(min-aspect-ratio:1/1){.dp-game[data-phase=opening] #dp-panel{max-height:none}}
.dp-game #dp-home button.dp-lit{outline:4px solid var(--amber);outline-offset:-4px;animation:dp-ask 1.2s steps(2) infinite}`;

/* Capture clicks before an action replaces the menu. Native buttons handle touch,
   mouse and keyboard activation. Never wait for the feedback to finish. */
function buttonFeedback(el) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const rebounds = new WeakMap();
  el.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || reduced.matches || !b.animate || b.matches(':disabled,[aria-disabled=true],.dp-tag,.dp-card,.qcard *')) return;
    const r = b.getBoundingClientRect();
    if (!r.width || !r.height) return;
    rebounds.get(b)?.cancel();
    // Bounce the artwork only. Even a 44px button must keep its full target throughout the press.
    const art = b.id !== 'dp-mute' && b.querySelector(':scope > svg, :scope > img, :scope > .dp-ico');
    rebounds.set(b, (art || b).animate(art ? [
      { scale: '.96 .91', translate: '0 2px' },
      { scale: '1.015 1.045', translate: '0 -1px', offset: .52 },
      { scale: '1', translate: '0 0' }
    ] : [
      { filter: 'brightness(.84) saturate(1.3)' },
      { filter: 'brightness(1.18)', offset: .52 },
      { filter: 'brightness(1)' }
    ], { duration: 175, easing: 'ease-out' }));
    if (!b.matches('.dp-first button,.dp-go,#dp-home button,#dp-end') || b.closest('dialog')) return;
    const root = el.getBoundingClientRect();
    for (const x of [-1, 1]) for (const y of [-1, 1]) {
      const star = document.createElement('i');
      star.className = 'dp-glint'; star.setAttribute('aria-hidden', 'true');
      star.style.left = (r.left - root.left + r.width * (.5 + .41 * x)) + 'px';
      star.style.top = (r.top - root.top + r.height * (.5 + .36 * y)) + 'px';
      if (x === y) star.style.background = '#ffbc44';
      el.append(star);
      const flight = star.animate([
        { transform: 'scale(.45)' },
        { transform: 'translate(' + x * 10 + 'px,' + y * 9 + 'px)', opacity: 1, offset: .34 },
        { transform: 'translate(' + x * 20 + 'px,' + (y * 16 - 6) + 'px) scale(.25)', opacity: 0 }
      ], { duration: x === y ? 230 : 290, easing: 'steps(8)', fill: 'forwards' });
      flight.finished.then(() => star.remove(), () => star.remove());
    }
  }, true);
}

module.exports = function opening(g) {
  const { page, save, sync, sound, world: W, engine, day, things } = g, { el, $ } = page, style = document.createElement('style'), box = document.createElement('section');
  buttonFeedback(el);
  style.textContent = CSS; el.append(style); box.id = 'dp-open'; box.setAttribute('aria-label', 'Crown Harbor'); el.insertBefore(box, $('tools'));
  $('how').innerHTML = HELP.map(([b, t]) => `<li><b>${b}</b>${t[0] === ',' ? '' : ' '}${t}</li>`).join('');
  /* on: 'title', 'film', 'step' (the first day) or null, when the game is main.js's. turn: counts up at every beat and step, so what an old one was waiting for is dropped */
  let on = null, film = null, beat = 0, turn = 0, then = null, seen1 = false, hot = null, ready = false;
  const far = () => save.far('open'), mark = n => { if (n > far()) { save.mark('open', n); sync.soon(); } }, wait = (ms, f) => { const n = turn; W.wait(ms).then(() => { if (n === turn && el.isConnected) f(); }); }, any = () => save.fights || save.cases || save.rooms.length || far() > 35, still = W.calm;
  const btn = (id, cls, t) => `<button type="button" class="${cls}" id="dp-${id}">${t}</button>`, tap = (id, f) => { $(id).onclick = e => { e.stopPropagation(); sound.start(); f(); }; };
  function set(mode, html = '') { afterFrame = null; on = mode; turn++; hot = null; box.innerHTML = html; el.classList.toggle('dp-intro', mode === 'title' || mode === 'film'); el.classList.toggle('dp-film1', mode === 'film'); if (mode) g.to('opening'); if (mode !== 'step') $('panel').hidden = true; /* the last sheet has a Go on of its own */ if (mode && mode !== 'step') $('panel').innerHTML = ''; page.layout(); }
  let openingSheet;
  const fetched = () => openingSheet ||= W.sheet('opening', SHEET).then(() => { ready = true; }, e => { openingSheet = null; throw e; });
  const reel = () => { film = W.film(w => FILM(w, roll === MINE ? null : roll)); W.free({ x: 0, y: 0, w: el.clientWidth, h: el.clientHeight }); }, dip = () => { box.querySelectorAll('.dp-dip').forEach(x => x.remove()); if (!still) { const d = document.createElement('i'); d.className = 'dp-dip'; box.append(d); } };

  /* ---------- the title ---------- */
  /* The renderer calls tick after submitting a frame. Capture the outgoing canvas
     there, before WebGL discards it, and reveal the new scene only after it draws. */
  let afterFrame = null;
  W.tick(() => {
    if (!afterFrame) return;
    const run = afterFrame; afterFrame = null;
    if (on === 'title') run();
  });
  function title() {
    set('title', titleFrame); sound.song('theme'); menu(); page.say('Crown Harbor');
    const shade = $('shade'), active = () => on === 'title' && shade.isConnected;
    const paused = still || !!navigator.connection?.saveData, duration = 10;
    let elapsed = 0, loading = false, queued = null, previous = null;
    async function prepare(i, failures = 0) {
      const index = i % REGIONS.length, { id } = REGIONS[index];
      loading = true;
      try { await g.fetched(id); } catch (e) {
        if (!active()) return;
        if (failures + 1 < REGIONS.length) return prepare(index + 1, failures + 1);
        if (!previous) { g.stand(); W.wide(true); shade.style.opacity = '0'; }
        return;
      }
      if (!active()) return;
      if (!previous) show(index, id);
      else queued = () => show(index, id);
    }
    function show(index, id) {
      if (!active()) return;
      if (previous) {
        const view = $('view'), frame = document.createElement('canvas');
        const scale = Math.min(1, 1600 / Math.max(view.width, view.height));
        frame.width = Math.round(view.width * scale); frame.height = Math.round(view.height * scale);
        const ctx = frame.getContext('2d');
        if (ctx) {
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(view, 0, 0, frame.width, frame.height);
          shade.replaceChildren(frame);
        }
        shade.style.opacity = '1';
      }
      afterFrame = () => {
        if (!active()) return;
        shade.dataset.region = id;
        shade.style.opacity = '0';
        if (shade.firstChild) {
          const frame = shade.firstChild;
          shade.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 950, easing: 'ease-in-out' })
            .finished.then(() => frame.remove(), () => frame.remove());
        }
      };
      elapsed = 0; loading = false; queued = null;
      W.film(w => {
        const { E, V } = w, stage = w.land(id);
        if (previous && previous !== id) E.rest(previous);
        previous = id; E.use(id); E.use('burrow'); stage.reset(); stage.well(3, 24);
        const X = (x, p = 1) => V.ax + x - V.x * p, Y = y => V.ay - y;
        const fl = i => still ? 1 : 1 + .07 * Math.sin(w.time * 3 + i);
        return {
          lens(width, height) {
            const s = Math.max(height / 225, width / 405), ax = width / (2 * s);
            const t = elapsed / duration, pan = (paused ? 0 : -Math.cos(Math.PI * t)) * (index % 2 ? -1 : 1);
            return { s, ax, ay: height / s * .69, x: pan * Math.min(132, 264 - ax) };
          },
          draw(dt) {
            if (!paused && active() && !document.hidden) {
              elapsed += dt;
              // A slow download leaves the camera gently sweeping the current stage.
              if (elapsed >= duration / 2 && !loading) prepare(index + 1);
              if (elapsed >= duration && queued) afterFrame = queued;
            }
            const well = stage.draw({ X, Y, dt: paused ? 0 : dt, heal: 0, fl });
            const env = { up: [0,.98,.2], amb: [.33,.12,0,0], moon: [.35,.72,-.6,.36], moonC: [.7,.9,1.4,1], fog: [-60,520,.41,0], fogC: [.43,.24,.46,1], bg0: [.13,.055,.16], bg1: [.12,.05,.15], ray: [.22,X(-60,.6),E.vh-Y(40),E.vh-Y(210)], warm: [1.08,1.04,1], vig: .26, bloom: .65 };
            return stage.env ? stage.env(env, well, false) : env;
          }
        };
      });
    }
    prepare(0);
    if (!any() && far() < 1) fetched().catch(() => { /* retry when starting */ });
  }
  const nav = html => { page.shield(); box.querySelector('.dp-first').innerHTML = html; page.layout(); const b = box.querySelector('.dp-first button'); if (b) b.focus({ preventScroll: true }); };
  function menu() {
    const mine = any() || far() >= 1, some = mine || far() > 0;
    nav(some ? btn('continue', 'dp-go', 'Continue') + `<div>${btn('new', 'dp-lock', 'New game')}${mine ? btn('watch', 'dp-lock', 'Watch the opening') : ''}</div>` : btn('new', 'dp-go', 'New game'));
    if (some) tap('continue', () => { sound.play('tap'); carry(); }); tap('new', () => { sound.play('tap'); if (some) sure(); else play(0, begin); }); if (mine) tap('watch', () => { sound.play('tap'); watch(); });
  }
  function sure() { nav(`<p>${any() || far() >= 1 ? 'A new practice takes the place of this one, with its money and everything in it. Your answers stay.' : 'Start again from the beginning?'}</p>${btn('keep', 'dp-go', 'Keep this one')}${btn('fresh', 'dp-lock', 'Start a new one')}`); tap('keep', () => { sound.play('tap'); menu(); }); tap('fresh', () => { sound.play('lock'); save.erase(); sync.soon(); fresh(); }); }
  const fresh = () => { g.inside(false); play(0, begin); };
  /* back to wherever they were. A practice from before there was an opening isn't sent through it */
  function carry() {
    sound.play('door'); if (far() > 0 && far() < 1) return play(BEATS.findIndex(b => b.s === SCENES[Math.min(SCENES.length, Math.round(far() * 10)) - 1]), begin); if (any() && far() < 1) mark(36); if (save.fights || save.tonight || far() > 35) return off(); enter(); step();
  }
  function off() { set(null); sound.song(W.sky.part); g.go(); }

  /* ---------- the film ---------- */
  /* the theme, a scene at a time (tools/pocket/music/moods.py): each cut of the picture is the music's too */
  const HEARD = { hall: null, empty: 'mail', letter: 'mail', ferry: 'ferry', door: 'door', inside: 'door', desk: 'desk' }, MINE = { beats: BEATS, song: 'opening', heard: HEARD };
  /* which film is in: the opening, or one that was handed over (staged) */
  let roll = MINE;
  /* from: which beat. done: what comes after it. A film that can't be fetched is skipped, not waited for */
  async function play(from, done, again) {
    set('film', `<div class="dp-reel" id="dp-reel"></div><div class="dp-band"><p id="dp-line"></p><div>${btn('skip', '', 'Skip')}<button type="button" id="dp-on" aria-label="Go on">▸</button></div></div>`); then = done; seen1 = !!again;
    if (!ready) {
      $('skip').disabled = $('on').disabled = true;
      try { await fetched(); } catch (e) { if (el.isConnected) return done(); return; }
      if (on !== 'film' || !el.isConnected) return;
      $('skip').disabled = $('on').disabled = false;
    }
    if (!film || film !== W.film0) reel(); size(); tap('reel', next); tap('on', next); tap('skip', skip); $('on').focus({ preventScroll: true }); sound.air(null); show(from, true);
  }
  /* the band the words are in: as tall as the longest of them needs, the whole way through, so the picture never jumps */
  function size() { const w = el.clientWidth, h = el.clientHeight, tall = h > w, b = tall ? w < 380 ? 176 : 172 : h < 500 ? 84 : 118; el.style.setProperty('--band', b + 'px'); if (film) film.low = b; }
  function show(i, cut) {
    const l = roll.beats, b = l[i]; turn++; if (cut || l[beat].s !== b.s) { dip(); if (roll.air) sound.air(roll.air[b.s], roll.air[b.s] === 'practice' ? g.outside : null); if (!seen1) mark((SCENES.indexOf(b.s) + 1) / 10); } beat = i; film.go(i);
    const p = $('line'), q = p.cloneNode(); q.className = b.who ? '' : 'dp-told'; q.innerHTML = b.say ? `${b.who ? `<b>${esc(b.who)}</b>` : ''}${esc(b.say)}` : ''; p.replaceWith(q); page.say([b.read ? b.read(roll.has) : b.alt, b.who && b.say ? `${b.who}: ${b.say}` : b.say].filter(Boolean).join(' '));
    sound.song(roll.song); sound.mood(roll.heard[b.s]); for (const [at, name, k] of b.fx || []) wait(at * 1000, () => sound.play(name, k)); wait(b.ms, next);
  }
  const last = () => roll.beats.length - 1;
  function next() { if (on !== 'film') return; if (beat < last()) show(beat + 1); else over(); }
  /* once: its last picture. Again: on with it */
  function skip() { if (on !== 'film') return; sound.play('tap'); if (beat < last()) { show(last(), true); turn++; wait(1900, over); } else over(); }
  function over() { turn++; if (!seen1) mark(1); const f = then; then = null; f(); }
  const out = () => { set(null); film = null; g.inside(false); g.home(); };
  /* seen again. back: where it was opened from, if it wasn't the title */
  const returned = back => { out(); if (back && g.phase() === 'home') back(); };
  function watch(back) { play(0, () => returned(back), true); }
  /* the end of a region's story: true when it has been seen, or skipped; false when its pictures couldn't be fetched, and then it's told in words. The lamps are lit, whatever time it is */
  async function staged(r, region) {
    sound.grown(3); sound.air(region); try { await page.fetching(Promise.all([fetched(), g.fetched(region), W.people(), Promise.race([W.rooms(), W.wait(4000)]).catch(() => { /* the first two rooms are here */ })])); } catch (e) { return false; } if (!el.isConnected) return false;
    g.hour({ hour: EVENING[W.sky.s.name] + 1.4 }); W.showRooms(save.levels, { waiting: [], chair: null }); things.refresh(); roll = { ...r, has: k => save.has(k) }; reel(); const seen = await new Promise(f => play(0, () => f(true), true)); roll = MINE; film = null; g.hour(null); on = null; box.innerHTML = ''; el.classList.remove('dp-intro', 'dp-film1'); return seen;
  }
  const again1 = async (r, region, back) => { if (await staged(r, region)) returned(back); };

  /* ---------- the first day ---------- */
  const fixed = () => far() > 31 ? 31 : Math.max(0, Math.floor(far()) - 1), left = () => FIX.reduce((n, f, i) => fixed() >> i & 1 ? n : n + f.cost, 0);
  /* what's still wrong with the two rooms (world/clinic.js wreck). While it's being put right nobody but the ones named here is in */
  function rooms() { const off = i => !(fixed() >> i & 1), both = [off(1) && 1, off(2) && 2, off(0) && 3, off(2) && 4, off(3) && 9].filter(Boolean); W.wreck(fixed() === 31 ? {} : { op: off(4) ? [0, ...both] : both, wait: off(2) ? [0, ...both] : both }, true); }
  const floor = more => ({ waiting: [], chair: far() > 34 ? day.pocket('marlo') : null, staff: far() > 33 ? ['rosa'] : [], regulars: [], ...more });
  function enter() { film = null; g.inside(true); W.wide(false); W.scene('practice'); rooms(); W.showRooms(save.levels, floor()); W.people().then(() => { if (el.isConnected) things.refresh(); }, () => { /* without the small things, then */ }); sound.air('practice'); sound.song(W.sky.part); }
  function begin() { if (save.fights) { set(null); return g.go(); } enter(); step(); }
  const sheet = (html, foot, label, know = true) => { page.sheet(`<div class="dp-body">${html}</div><div class="dp-foot ${foot ? '' : 'dp-solo'}">${foot}${know ? btn('know', 'dp-plain dp-know', 'I know how this works') : ''}</div>`, label); if (know) tap('know', knows); }, words = s => `<h2>${esc(s[0])}</h2><p class="dp-lead">${esc(s[1])}</p>`;
  function step() { const a = far(); set('step'); (a < 32 ? repairs : a < 33 ? diploma : a < 34 ? sign : a < 35 ? marlo : evening)(); }
  /* straight to the evening, with everything paid for */
  function knows() { sound.play('tap'); mark(35); enter(); step(); }
  /* one of the opening's own pictures, now or once its sheet is here: a page that carries on past the film hasn't fetched it yet */
  const src = (n, f, amb) => ready && W.sprite(n) ? W.still(n, f, { amb }) : '';
  function pic(n, f, amb) {
    const s = src(n, f, amb); if (!s) fetched().then(() => { el.querySelectorAll('#dp-panel [data-pic],#dp-open [data-pic]').forEach(i => { const [n, f, amb] = i.dataset.pic.split(' '); i.src = src(n, +f, +amb); i.hidden = false; delete i.dataset.pic; }); follow(); }, () => { /* the words do */ });
    return s ? `<img src="${s}" alt="">` : `<img alt="" hidden data-pic="${n} ${f} ${amb}">`;
  }
  const jar = n => { const f = n > 330 ? 0 : n > 160 ? 1 : n > 0 ? 2 : 3, s = pic('jar', f, .5); return `<div class="dp-jar">${s}<h2>${n ? STEPS.fix[0] : STEPS.fixed[0]}</h2><strong class="${n ? '' : 'dp-out'}">$${n}</strong></div>`; };
  function repairs() {
    const n = left(); if (!n) { mark(32); rooms(); }
    sheet(`${jar(n)}<p class="dp-lead">${n ? STEPS.fix[1] : STEPS.fixed[1]}</p>${n ? `<div class="dp-cards3">${FIX.map((f, i) => { const ok = fixed() >> i & 1; return `<button type="button" class="dp-big dp-fix ${ok ? 'dp-built' : ''}" data-fix="${i}" ${ok ? 'disabled' : ''}><div><b>${esc(f.name)}</b><span>${esc(ok ? f.done : f.text)}</span></div><div class="dp-price">${ok ? 'Fixed' : '$' + f.cost}</div></button>`; }).join('')}</div>` : ''}`, n ? '' : btn('next', 'dp-go', 'Hang up the diploma'), 'The repairs');
    el.querySelectorAll('[data-fix]').forEach(b => { b.onclick = () => fix(+b.dataset.fix); }); if (!n) { tap('next', () => { sound.play('page'); step(); }); $('next').focus({ preventScroll: true }); } else { const b = el.querySelector('[data-fix]:not(:disabled)'); if (b) b.focus({ preventScroll: true }); }
  }
  /* the emptier the jar, the lower it rings */
  function fix(i) {
    if (on !== 'step' || fixed() >> i & 1) return; const scroll = el.querySelector('.dp-body').scrollTop; mark(1 + (fixed() | 1 << i)); const n = left(); sound.play('coin', n > 330 ? 5 : n > 160 ? 3 : n ? 1 : 0); sound.play('hammer', 0, .22); sound.play(n ? 'set' : 'built', 0, .5); rooms(); W.mended(FIX[i].at); repairs(); el.querySelector('.dp-body').scrollTop = scroll; page.say(`${FIX[i].name}: fixed. $${n} left.`);
  }
  async function diploma() {
    sheet(words(STEPS.hang), btn('next', 'dp-go', 'Hang it up'), 'The diploma'); $('next').focus({ preventScroll: true }); tap('next', async () => { sound.play('tap'); try { await Promise.all([W.people(), g.more()]); } catch (e) { return hung(); } if (on !== 'step' || g.phase() !== 'opening') return; $('panel').hidden = true; things.take('k-diploma:1'); if (!things.holding) hung(); });
  }
  function hung() { things.leave(); things.refresh(); W.rest(); mark(33); step(); }
  /* the one thing to tap: over a place in the practice, wherever that is on the page */
  function light(id, html, label, at, f) { const b = document.createElement('button'); b.type = 'button'; b.id = 'dp-' + id; b.className = 'dp-hot1'; b.setAttribute('aria-label', label); b.innerHTML = html; box.append(b); hot = { b, at }; b.onclick = () => { sound.start(); f(b); }; follow(); b.focus({ preventScroll: true }); }
  /* where the thing to tap is now, but never off the screen or under the game's own buttons (top right, or bottom left on a phone held sideways) while the camera moves */
  function follow() {
    if (!hot) return; const at = W.onPage(hot.at), { b } = hot, w = b.offsetWidth, h = b.offsetHeight, o = el.getBoundingClientRect(), t = el.querySelector('#dp-tools').getBoundingClientRect(), top = t.top - o.top, end = t.bottom - o.top;
    const x = Math.max(8, Math.min(el.clientWidth - 8 - w, at[0] - w / 2)); let y = Math.max(8, Math.min(el.clientHeight - 8 - h, at[1] - h));
    if (x + w + 8 > t.left - o.left && x < t.right - o.left + 8 && y + h + 8 > top && y < end + 8) y = top < el.clientHeight / 2 ? end + 8 : top - 8 - h;
    b.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
  }
  function sign() {
    W.closer([60, 6, 200], 1.6); sheet(words(STEPS.sign), '', 'The sign'); light('sign', '<b class="dp-sign">Closed</b>', 'Turn the sign to Open', [68, 8, 226], async b => {
      if (far() > 33) return; mark(34); sound.play('door'); sound.play('built', 0, .3); const s = b.firstChild; s.textContent = 'Open'; s.classList.add('dp-yes'); b.setAttribute('aria-label', 'Open'); page.say('The sign says Open.'); $('panel').hidden = true; page.layout(); const n = turn; await W.wait(900); if (n !== turn) return; hot = null; b.remove();
      W.showRooms(save.levels, floor(), true); W.closer([34, 10, 188], 2); await W.wait(500); if (n !== turn) return; await page.bubble(() => W.over('rosa'), SAY.rosa, 3400); if (n === turn) step(); });
  }
  const asks = () => { const c = g.context(), own = [...unitsOf('gumwood'), 'endo', 'oper'], short = q => [q.stem, ...q.choices].join('').length < 420, ok = c.bank.list.filter(q => own.includes(q.lec) && q.diff === 1 && q.cog === 1 && !q.case && !q.box && !q.img && !q.fig && !q.stim && short(q)), new1 = ok.filter(q => c.last(q.id) === null), l = new1.length ? new1 : ok, his = ASKS.find(id => new1.some(q => q.id === id)); if (his) return his; if (l.length) return l[Math.floor(Math.random() * l.length)].id; const q = queue.next(queue.start(), c); return q && q.q.id; };
  function marlo() {
    day.look(); if (day.busy) return day.carry(); W.closer([46, 10, 178], 1.7); W.showRooms(save.levels, floor({ waiting: [{ id: null, n: REGULARS.marlo.n, look: REGULARS.marlo.map }] }), true); sound.play('door', 0, .2);
    sheet(words(STEPS.marlo), btn('next', 'dp-go', 'Ask him in'), 'Marlo'); $('next').focus({ preventScroll: true }); tap('next', () => { const id = asks(); if (!id) { mark(35); return step(); } sound.play('tap'); W.rest(); day.seat(cases.visit(null, { seed: 'marlo', name: 'Marlo' }, [id])); });
  }
  /* he pays, and stays where he is: tonight it's his pocket. Right or wrong, there's something in the jar */
  function paid() { if (!save.money) save.earn(20); mark(35); set('step'); W.rest(); W.showRooms(save.levels, floor(), true); sound.play('coin', 4); sound.play('coin', 6, .22); sheet(`<div class="dp-jar"><h2>${esc(STEPS.paid[0])}</h2><strong>$${save.money}</strong></div><p class="dp-lead">${esc(STEPS.paid[1])}</p>`, btn('next', 'dp-go', 'Carry on'), 'The first dollars', false); tap('next', () => { sound.play('page'); step(); }); $('next').focus({ preventScroll: true }); }
  function evening() {
    if (W.sky.part === 'morning') g.hour({ hour: EVENING[W.sky.s.name] }); sound.song('evening'); W.closer([62, 22, 44], 1.7); sheet(words(STEPS.lamp), btn('around', 'dp-plain', 'Look around first'), 'The headlamp', false); tap('around', () => { sound.play('tap'); set(null); g.hour(null); W.wreck({}); g.inside(false); g.home(); });
    sound.play('light', 0, .5); light('lamp', `${pic('hlamp', 1, .1)}<span>The headlamp</span>`, 'Take the headlamp, and go down', [82, 20, 20], () => { sound.play('light'); down(); });
  }
  /* the first night. W.wreck: from here on it's a practice like any other */
  function down() { set(null); g.to('title'); g.begin(g.plan(), {}); g.hour(null); W.wreck({}); }
  /* home from it: what a day is */
  function days() {
    if (far() > 35 || !save.fights || on) return; set('step'); const next = Object.keys(ROOMS).map(k => save.next(k)).filter(Boolean).reduce((a, x) => Math.min(a, x.cost), Infinity), can = save.money >= next;
    sheet(`<h2>${esc(STEPS.day[0])}</h2><p class="dp-lead">${esc(STEPS.day[1])}</p><ul class="dp-day">${SAY.day({ money: save.money, next, can }).map(([b, t]) => `<li><b>${esc(b)}</b> ${esc(t)}</li>`).join('')}</ul>`, btn('next', 'dp-go', 'Got it'), 'Your days', false); $('next').focus({ preventScroll: true });
    tap('next', () => { sound.play('tap'); mark(36); set(null); g.home(); const b = $('build'); if (b) { b.classList.add('dp-lit'); b.addEventListener('click', () => b.classList.remove('dp-lit')); } });
  }

  W.tick(() => { follow(); if (on === 'step' && g.phase() === 'place' && !things.holding) hung(); });
  addEventListener('resize', function fit() { if (!el.isConnected) removeEventListener('resize', fit); else if (on === 'film') size(); });
  return {
    title, watch, staged, replay: again1, fresh: () => { set('title', '<nav class="dp-first"></nav>'); fresh(); }, get on() { return on; }, get beat() { return on === 'film' ? beat : null; }, get film() { return film; }, skip,
    /* another device's save came in while the title was up */
    again() { if (on === 'title') title(); },
    at(p) {
      if (on === 'step' && p === 'waiting') { paid(); return true; } if (on === 'step' && p === 'home') { hung(); return true; }
      if (on === 'step' && p === 'chart') { const t = el.querySelector('#dp-panel .dp-pat p'); if (t) t.textContent = STEPS.asks; } if (!on && p === 'home') Promise.resolve().then(days); return false;
    },
    key(k) { if (on === 'film' && ready) { if (k === 'escape') skip(); else if (['enter', ' ', 'arrowright'].includes(k)) next(); else return false; return true; } return false; },
  };
};
