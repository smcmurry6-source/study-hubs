/* The page over the canvas: the health bars, the bubble over the germ's head, the sheet, the numbers that fly, and where
   the free part of the screen is. It draws what it's told and knows no rules. */
'use strict';
const { esc, icon } = require('./kit.js');
const HELP = [
  ['Answer a question', 'to start each turn. Right gives 3 energy. Wrong gives 1.'],
  ['Say how sure you are.', 'Sure and right heals 8 and charges your next instrument: it does double. Sure and wrong leaves you exposed: its next attack does double.'],
  ['Spend energy on instruments', ', then end your turn. The bubble over its head shows what it does next.'],
  ['Tartar', 'soaks up damage first. The scaler does double to it.'],
  ['Answer several right in a row', 'and every hit gets stronger, up to 4 more.'],
  ['What you miss comes back', 'once it’s extra grumpy, at half health. Get it right that time for 4 energy and a charged instrument.'],
  ['Don’t dawdle.', 'After seven turns it gets angrier every turn.'],
];
const SHELL = `
<canvas id="dp-view" aria-hidden="true"></canvas>
<header id="dp-hud" hidden>
  <div class="dp-plate dp-me"><img class="dp-face" id="dp-faceMe" alt=""><b>Timmy</b><div class="dp-bar dp-hp"><i class="dp-lag"></i><i class="dp-fill"></i><span id="dp-myHp"></span></div><div class="dp-chips" id="dp-myChips"></div></div>
  <div class="dp-plate dp-foe"><img class="dp-face" id="dp-faceFoe" alt=""><b id="dp-foeName"></b><div class="dp-bar dp-bad"><i class="dp-lag"></i><i class="dp-fill"></i><span id="dp-foeHp"></span></div><div class="dp-chips" id="dp-foeChips"></div></div>
</header>
<div id="dp-intent" hidden></div>
<div id="dp-pops" aria-hidden="true"></div>
<div id="dp-shout" aria-hidden="true"></div>
<p class="sr" id="dp-said" role="status"></p>
<section id="dp-panel" tabindex="-1" hidden></section>
<section id="dp-play" hidden aria-label="Your turn">
  <p id="dp-hint"></p>
  <div id="dp-row"><div id="dp-energy"></div><div id="dp-hand"></div><button id="dp-end" type="button">End turn</button></div>
</section>
<div id="dp-tools"><button id="dp-mute" type="button" aria-label="Sound"></button><button id="dp-helpBtn" type="button" aria-label="How to play">?</button><button id="dp-exit" type="button" aria-label="Leave the game">${icon('close')}</button></div>
<dialog id="dp-help" aria-labelledby="dp-helpH"><h2 id="dp-helpH">How to play</h2>
  <ul>${HELP.map(([b, t]) => `<li><b>${b}</b>${t[0] === ',' ? '' : ' '}${t}</li>`).join('')}</ul>
  <p class="dp-keys">Keys: 1 to 5 pick an answer, S sure, N not sure, Enter continue, 1 to 8 play an instrument, E end turn.</p>
  <button type="button" class="dp-go" id="dp-helpClose">Got it</button></dialog>
<dialog id="dp-leave" aria-labelledby="dp-leaveH"><h2 id="dp-leaveH">Stop here for now?</h2>
  <p class="dp-lead">Timmy will wait right here. Open the game again and you carry on from this very moment. Every answer and every dollar is saved.</p>
  <div class="dp-foot dp-two dp-quit"><button type="button" class="dp-go" id="dp-stay">Keep playing</button><button type="button" class="dp-lock dp-sure" data-back>Leave</button></div></dialog>
<div id="dp-load" role="status"><p>Lighting the lanterns…</p></div>`;

module.exports = function page(root) {
  const el = document.createElement('div'); el.className = 'dp-game'; el.tabIndex = -1; el.dataset.phase = 'load'; el.innerHTML = SHELL; root.replaceChildren(el);
  const $ = id => el.querySelector('#dp-' + id), all = s => [...el.querySelectorAll(s)], watch = new ResizeObserver(() => layout());
  let W = null;
  /* the sheet sits beside the scene, not under it: a laptop, or a phone on its side */
  const wide = () => el.clientWidth > el.clientHeight && (el.clientWidth > 820 || (el.clientWidth > 560 && el.clientHeight <= 500));

  /* tell the world which part of the screen nothing covers */
  function layout() {
    if (!W) return;
    const w = el.clientWidth, h = el.clientHeight, hd = $('hud'), pn = $('panel'), pl = $('play');
    const top = hd.hidden ? (wide() ? 0 : 56) : hd.getBoundingClientRect().bottom - el.getBoundingClientRect().top - (wide() ? 40 : 0), r = { x: 0, y: top, w, h: h - top };
    if (!pn.hidden) { if (wide()) r.w = Math.max(260, w - pn.offsetWidth - 16); else r.h = Math.max(120, h - pn.offsetHeight - 8 - top); }
    else if (!pl.hidden) r.h = Math.max(150, h - pl.offsetHeight - top + (wide() ? 26 : 0));
    W.free(r); Object.assign($('shout').style, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h * .7 + 'px' });
  }
  watch.observe($('panel')); watch.observe($('play'));

  function sheet(html, label) {
    const p = $('panel'); p.hidden = true; p.innerHTML = '<div class="dp-sheet">' + html + '</div>'; if (label) p.setAttribute('aria-label', label); else p.removeAttribute('aria-label');
    void p.offsetWidth; p.hidden = false; $('play').hidden = true; p.focus({ preventScroll: true }); layout(); return p;
  }

  /* ---------- the health bars and tags ---------- */
  function bar(sel, v, max) { all(sel + ' i').forEach(i => { i.style.transform = `scaleX(${Math.max(0, v / max)})`; }); }
  /* show: what's on screen so far, which trails the rules while a turn is acted out; S: the fight */
  function hud(show, S) {
    const foe = S.foes[0];
    bar('.dp-hp', show.hp, S.max); bar('.dp-bad', show.foe, foe.max); $('myHp').textContent = `${show.hp} / ${S.max}`; $('foeHp').textContent = `${show.foe} / ${foe.max}`;
    const c = (k, t) => `<span class="dp-chip dp-${k}">${t}</span>`, set = (e, h) => { if (e.dataset.h !== h) { e.innerHTML = h; e.dataset.h = h; } };
    set($('myChips'), (show.block ? c('b', `Block ${show.block}`) : '') + (S.streak ? c('g', `${S.streak} in a row: +${Math.min(4, S.streak)} a hit`) : '') + (S.charged ? c('g', 'Charged') : '') + (S.exposed ? c('r', 'Exposed') : ''));
    set($('foeChips'), (show.tartar ? c('t', `Tartar ${show.tartar}`) : '') + (show.dose ? c('d', `Dose ${show.dose}`) : '') + (show.numb ? c('n', 'Numb') : '') + (show.rage ? c('r', 'Extra grumpy') : ''));
  }
  function jolt(who) { const p = el.querySelector('.dp-plate.dp-' + who); p.classList.remove('dp-hit'); void p.offsetWidth; p.classList.add('dp-hit'); }

  /* the bubble over the germ's head: what it does next, and the move after when the X-ray room is built */
  function intent(m, after, calm) {
    const n = x => x.hits > 1 ? `${x.dmg} × ${x.hits}` : x.dmg, e = $('intent');
    e.innerHTML = `${esc(m.name)}<strong>${n(m)} damage</strong>` + (m.tartar ? `<small>and grows ${m.tartar} tartar</small>` : '') + (after ? `<small>Then ${esc(after.name.toLowerCase())}, ${n(after)}</small>` : '');
    e.className = calm ? 'dp-safe' : ''; e.hidden = false;
  }
  function follow() {
    const e = $('intent'); if (e.hidden) return;
    const p = W.project(W.foePos(4.15)), w = e.offsetWidth / 2 + 8, right = wide() && !$('panel').hidden ? el.clientWidth - $('panel').offsetWidth - 20 : el.clientWidth, min = $('hud').offsetTop + $('hud').offsetHeight + 2;
    e.style.transform = `translate(${Math.round(Math.max(w, Math.min(right - w, p.x)) - w + 8)}px,${Math.round(Math.max(min, p.y - e.offsetHeight))}px)`;
  }
  function popup(at, text, cls = '') {
    const p = W.settle(at), b = document.createElement('b'); b.className = cls && 'dp-' + cls; b.textContent = text;
    b.style.left = p.x + (Math.random() * 70 - 35) + 'px'; b.style.top = p.y + (Math.random() * 30 - 15) + 'px'; b.style.setProperty('--dx', (Math.random() * 90 - 45) + 'px');
    $('pops').append(b); setTimeout(() => b.remove(), 1000);
  }
  let shouted = 0;
  function shout(t, cls = '') { const n = ++shouted; $('shout').innerHTML = `<span class="${cls && 'dp-' + cls}">${esc(t)}</span>`; setTimeout(() => { if (n === shouted) $('shout').innerHTML = ''; }, 1200); }
  /* the same for a screen reader, one sentence at a time */
  const say = t => { $('said').textContent = t; };

  return {
    el, $, all, wide, layout, sheet, hud, jolt, intent, popup, shout, say,
    phase(p) { el.dataset.phase = p; layout(); },
    world(world) { W = world; W.onresize = layout; W.tick(follow); layout(); },
    close() { watch.disconnect(); all('dialog[open]').forEach(d => d.close()); },
  };
};
