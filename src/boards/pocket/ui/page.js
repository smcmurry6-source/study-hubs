/* The page over the canvas: the health bars, the bubble over a germ's head or a tag over each when there are several, the
   sheet, the numbers that fly, and where the free part of the screen is. It draws what it's told and knows no rules. */
'use strict';
const { esc, icon, pic, count } = require('./kit.js'), WORDS = require('../data/words.js');
const SHELL = `
<canvas id="dp-view" aria-hidden="true"></canvas>
<header id="dp-hud" hidden>
  <div class="dp-plate dp-me"><img class="dp-face" id="dp-faceMe" alt=""><b>Timmy</b><div class="dp-bar dp-hp"><i class="dp-lag"></i><i class="dp-fill"></i><span id="dp-myHp"></span></div><div class="dp-chips" id="dp-myChips"></div></div>
  <div class="dp-plate dp-foe"><button type="button" class="dp-face" id="dp-aboutBtn"><img id="dp-faceFoe" alt=""></button><b id="dp-foeName"></b><div class="dp-bar dp-bad"><i class="dp-lag"></i><i class="dp-fill"></i><span id="dp-foeHp"></span></div><div class="dp-chips" id="dp-foeChips"></div></div>
</header>
<div id="dp-intent" hidden></div>
<p id="dp-bubble" aria-hidden="true" hidden></p>
<div id="dp-tags" role="group" aria-label="Which germ your instruments go to" hidden></div>
<div id="dp-pops" aria-hidden="true"></div>
<div id="dp-shout" aria-hidden="true"></div>
<div id="dp-shield" hidden></div>
<p class="sr" id="dp-said" role="status"></p>
<section id="dp-panel" tabindex="-1" hidden></section>
<div id="dp-hots" role="group" aria-label="Things to look at" hidden></div>
<section id="dp-play" hidden aria-label="Your turn">
  <p id="dp-hint"></p>
  <div id="dp-row"><div id="dp-energy"></div><div id="dp-hand"></div><button id="dp-end" type="button">End turn<kbd class="dp-key" aria-hidden="true">E</kbd></button></div>
</section>
<button type="button" class="dp-choice" id="dp-class">Classmates</button>
<nav id="dp-home" aria-label="Your practice" hidden></nav>
<section id="dp-place" aria-label="Your things" hidden></section>
<p id="dp-now" hidden></p>
<div id="dp-tools"><button id="dp-bagBtn" type="button" aria-label="Your bag" hidden>${icon('bag')}</button><button id="dp-mute" type="button" aria-label="Sound"></button><button id="dp-helpBtn" type="button" aria-label="How to play">?</button><button id="dp-exit" type="button" aria-label="Leave the game">${icon('door')}</button></div>
<div id="dp-look" role="group" aria-label="Look around">${[['closer', 'Closer'], ['further', 'Further away'], ['pot', 'Move your things'], ['house', 'Back to how it was']].map(([k, t]) => `<button type="button" id="dp-look-${k}" aria-label="${t}">${icon(k)}</button>`).join('')}</div>
<dialog id="dp-help" aria-labelledby="dp-helpH"><h2 id="dp-helpH">How to play</h2>
  <label><input id="dp-simple" type="checkbox"> Simple graphics next time you open the game</label>
  <ul id="dp-how"></ul>
  <h3>Eight words</h3><dl>${Object.entries(WORDS).map(([w, t]) => `<div><dt>${w}</dt><dd>${t}</dd></div>`).join('')}</dl>
  <div id="dp-mix" hidden><h3>Sound</h3>${[['music', 'Music'], ['effects', 'Effects']].map(([k, t]) => `<label class="dp-vol"><span>${t}</span><input type="range" id="dp-${k}" min="0" max="100" step="5"></label>`).join('')}<p id="dp-doing"></p></div>
  <p class="dp-keys">Keys: 1 to 4 choose a practice action, 1 to 5 pick an answer, S sure, N not sure, Enter continue, 1 to 9 play an instrument, left and right pick a germ, E end turn, B the patient box, arrows look around the practice, + and − come closer and go further, 0 goes back. With something in your hand: arrows move it, R turns it, Enter puts it down, Delete puts it in the box, Escape puts it back.</p>
  <button type="button" class="dp-go" id="dp-helpClose">Got it</button></dialog>
<dialog id="dp-storage" aria-labelledby="dp-storageH" aria-describedby="dp-storageText"><h2 id="dp-storageH">Progress at risk</h2>
  <p id="dp-storageText">This device couldn’t save your game. Keep this tab open, free up space and try again.</p>
  <button type="button" class="dp-go" id="dp-retry">Try again</button>
  <button type="button" class="dp-go" id="dp-risk">Keep playing anyway</button></dialog>
<dialog id="dp-leave" aria-labelledby="dp-leaveH"><h2 id="dp-leaveH">Stop here for now?</h2>
  <p class="dp-lead">Timmy will wait right here. Open the game again and you carry on from this very moment. Every answer and every dollar is saved.</p>
  <div class="dp-foot dp-two dp-quit"><button type="button" class="dp-go" id="dp-stay">Keep playing</button><button type="button" class="dp-lock dp-sure" data-back>Leave</button></div></dialog>
<dialog id="dp-about" aria-labelledby="dp-aboutH"><div id="dp-aboutIn"></div><button type="button" class="dp-go" id="dp-aboutClose">Got it</button></dialog>
<dialog id="dp-bag" aria-labelledby="dp-bagH"><div id="dp-bagIn"></div><button type="button" id="dp-bagClose" aria-label="Close the bag">${icon('close')}</button></dialog>`;

module.exports = function page(root, icons, timmy) {
  const el = document.createElement('div'); el.className = 'dp-game'; el.tabIndex = -1; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Crown Harbor'); el.dataset.phase = 'load'; el.innerHTML = SHELL; el.style.setProperty('--icons', `url("${icons}")`); el.style.setProperty('--timmy', `url("${timmy}")`); root.prepend(el);
  const $ = id => el.querySelector('#dp-' + id), all = s => [...el.querySelectorAll(s)], watch = new ResizeObserver(() => layout());
  let W = null;
  /* the sheet sits beside the scene, not under it: a laptop, or a phone on its side */
  for (const b of all('#dp-tools button,#dp-look button')) b.title = b.getAttribute('aria-label');
  const wide = () => el.clientWidth > el.clientHeight && (el.clientWidth > 820 || (el.clientWidth >= 480 && el.clientHeight <= 500));

  /* The Storm's cars have their tags under their wheels, off the engine's face: on a laptop, and on a tall phone while the hand is up */
  const carsBelow = () => (wide() ? el.clientWidth >= 1100 && el.clientHeight >= 690 : el.clientHeight >= 740 && !$('play').hidden && $('panel').hidden) && !$('tags').hidden && tags.some(t => t.car);
  const handInset = () => wide() && el.clientHeight > 500 ? 26 : 0;
  /* tell the world which part of the screen nothing covers */
  function layout() {
    if (!W) return;
    const w = el.clientWidth, h = el.clientHeight, hd = $('hud'), pn = $('panel'), pl = $('play');
    if (!pl.hidden) {
      // Leave room for the scene on narrow phones. The next card peeks in from the right.
      const hand = $('hand');
      const limit = w <= 560 || h <= 670 && w <= 820 ? 3 : wide() && h <= 500 && w < 920 ? 5 : 6;
      hand.classList.toggle('dp-lots', hand.childElementCount > limit);
    }
    const top = hd.hidden ? (wide() ? 0 : 56) : hd.getBoundingClientRect().bottom - el.getBoundingClientRect().top - (wide() ? 40 : 0), r = { x: 0, y: top, w, h: h - top, home: !$('home').hidden && wide() };
    const scene = !pn.hidden && pn.querySelector('.dp-arena');
    if (scene) { const a = scene.getBoundingClientRect(), b = el.getBoundingClientRect(); Object.assign(r, { x: a.left - b.left, y: a.top - b.top, w: a.width, h: Math.max(120, a.height) }); }
    else if (!pn.hidden) { if (wide()) r.w = Math.max(260, pn.offsetLeft + 4); else r.h = Math.max(120, h - pn.offsetHeight - 8 - top); }
    else if (!pl.hidden) {
      r.h = Math.max(150, h - pl.offsetHeight - top + handInset());
      if (wide() && h <= 500) r.w -= $('hint').offsetWidth;
    }
    if (carsBelow()) r.h -= wide() ? 96 : 58;
    if (!$('place').hidden) r.h = Math.max(150, h - $('place').offsetHeight - top);
    if (!$('home').hidden) r.h = Math.max(150, h - $('home').offsetHeight - top - (wide() ? 0 : 6));
    const name = !W.film0 && el.querySelector('.dp-name'); if (name) { r.y = name.offsetTop + name.offsetHeight; r.h = Math.max(150, h - r.y - name.nextSibling.offsetHeight); }      // between the title and its buttons
    W.free(r); Object.assign($('shout').style, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h * .7 + 'px' });
    follow();    // out from under a sheet at once, not when the scene is next drawn
  }
  watch.observe($('panel')); watch.observe($('play')); watch.observe($('home')); watch.observe($('place'));

  /* a sheet takes no taps until it's been on the screen for a moment, and until there's been a moment without one: a double tap's second would land on whatever this
     sheet has there. By the clock alone, a page that stalled let it through (BUG-214) */
  let held = 0, tapped = 0; const LULL = 350; el.addEventListener('pointerdown', () => { tapped = performance.now(); }, true);
  /* no finger is down, and the tap it made has been heard: what redraws a sheet by itself waits for this, or the button goes from under the finger and the tap is lost */
  let lifted = Promise.resolve(); el.addEventListener('pointerdown', () => { lifted = new Promise(r => { const up = () => { removeEventListener('pointerup', up, true); removeEventListener('pointercancel', up, true); setTimeout(r, 60); }; addEventListener('pointerup', up, true); addEventListener('pointercancel', up, true); }); }, true);
  function settle(p) {
    const n = ++held; let seen = 0; p.style.pointerEvents = 'none';
    const look = () => { if (n !== held) return; const left = Math.max(seen, tapped) + LULL - performance.now(); if (left > 0) setTimeout(look, left); else if (p.getAnimations().length) requestAnimationFrame(look); else p.style.pointerEvents = ''; }; /* and not while it's still sliding in, on a machine that stopped drawing: the button would go from under the finger (BUG-221) */ requestAnimationFrame(() => { seen = performance.now(); look(); });
  }
  /* the same for what isn't a sheet (the practice's buttons, the hand, the title's): glass over all of it until the taps have stopped. Keys go through */
  let glass = 0;
  function shield(ms = LULL) {
    const n = ++glass, g = $('shield'); let seen = 0; g.hidden = false;
    const look = () => { if (n !== glass) return; const left = Math.max(seen, tapped) + ms - performance.now(); if (left > 0) setTimeout(look, left); else g.hidden = true; }; requestAnimationFrame(() => { seen = performance.now(); look(); });
  }
  /* something that has to be fetched before the game goes on. After half a second it says so, and one that never comes is given up on: whoever asked has another way */
  async function fetching(job, words = 'One moment…', most = 25000) {
    let up = null, late; const slow = setTimeout(() => { if (el.isConnected) up = sheet(`<div class="dp-body"><p class="dp-lead" role="status">${esc(words)}</p></div>`, 'One moment').firstChild; }, 500);
    try { return await Promise.race([job, new Promise((_, no) => { late = setTimeout(() => no(new Error('It took too long')), most); })]); } finally { clearTimeout(slow); clearTimeout(late); if (up && up.isConnected) { $('panel').hidden = true; layout(); } }
  }
  /* the sheet stays up, but it's done with: nothing on it can be tapped */
  const hold = on => { $('panel').inert = on; el.classList.toggle('dp-held', on); };
  // Keep the cue outside the scrollport so it never hides an answer.
  const scrollWatch = new ResizeObserver(refreshCue);
  function refreshCue() {
    const b = $('scrollMore');
    if (!b) return;
    const area = b.previousElementSibling;
    b.hidden = area.scrollHeight <= area.clientHeight + b.offsetHeight + 1;
    b.dataset.up = area.scrollHeight - area.clientHeight - area.scrollTop < 3;
    b.textContent = b.dataset.up === 'true' ? 'Back to top ↑' : 'Scroll for more ↓';
  }
  let opened = 0;
  function sheet(html, label) {
    scrollWatch.disconnect(); opened = performance.now();
    const p = $('panel'); p.hidden = true; p.classList.remove('dp-turn'); hold(false); p.innerHTML = '<div class="dp-sheet">' + html + '</div>'; if (label) p.setAttribute('aria-label', label); else p.removeAttribute('aria-label');
    if ($('sure')) for (const [id, key] of [['sure', 'S'], ['unsure', 'N']]) {
      const button = $(id);
      button.firstChild.after(Object.assign(document.createElement('kbd'), { className: 'dp-key', textContent: key, ariaHidden: 'true' }));
      button.setAttribute('aria-keyshortcuts', key);
    }
    const area = p.querySelector('.dp-chart .dp-body');
    if (area) {
      const b = document.createElement('button');
      b.type = 'button'; b.id = 'dp-scrollMore'; b.hidden = true; b.textContent = 'Scroll for more ↓';
      area.after(b);
      b.onclick = () => { area.scrollTop = b.dataset.up === 'true' ? 0 : area.scrollTop + area.clientHeight * .75; };
      area.tabIndex = 0;
      area.onscroll = refreshCue;
      scrollWatch.observe(area);
      area.addEventListener('load', refreshCue, true);
    }
    /* a menu over the practice has an X of its own, in its own corner, and the way out of the game isn't there to be taken for it (pocket.css) */
    if ($('toPrac')) { const x = Object.assign(document.createElement('button'), { type: 'button', id: 'dp-shut', innerHTML: icon('close'), title: 'Close' }); x.setAttribute('aria-label', 'Close this menu'); x.onclick = () => $('toPrac')?.click(); p.firstChild.prepend(x); }
    settle(p); void p.offsetWidth; p.hidden = false; $('play').hidden = $('home').hidden = $('now').hidden = true; p.focus({ preventScroll: true }); layout(); return p;
  }

  /* the practice with nothing over it. now: the day, whether it's dark out, and the money. list: [{ id, name, more, n (how many wait), go }], the first one big */
  function home(now, list) {
    if ($('home').hidden) shield();
    $('panel').hidden = $('play').hidden = true; hold(false); $('now').innerHTML = `<span${now.dark ? ' class="dp-moon"' : ''}>${esc(now.day)}</span><b>$${now.money.toLocaleString('en-US')}</b>`; const nav = $('home'), had = nav.contains(document.activeElement) && document.activeElement.id;
    nav.innerHTML = list.map((b, i) => `<button type="button" id="dp-${b.id}" aria-keyshortcuts="${i + 1}" class="${i ? 'dp-plain' : 'dp-go'}"><span>${esc(b.name)}</span><small>${esc(b.more)}</small>${b.n ? `<i>${b.n}</i>` : ''}</button>`).join(''); list.forEach(b => { $(b.id).onclick = b.go; });
    nav.hidden = $('now').hidden = false; if (had && $(had.slice(3))) $(had.slice(3)).focus({ preventScroll: true }); else if (!nav.contains(document.activeElement)) el.focus({ preventScroll: true }); layout();
  }

  /* ---------- the health bars and tags ---------- */
  function bar(sel, v, max) { all(sel + ' i').forEach(i => { i.style.transform = `scaleX(${Math.max(0, v / max)})`; }); }
  const chip = (k, t) => `<span class="dp-chip dp-${k}">${t}</span>`, set = (e, h) => { if (e.dataset.h !== h) { e.innerHTML = h; e.dataset.h = h; } };
  let here = [], most = [], tags = [], onAim = () => {};
  /* a tag's own small bar: what that germ has left */
  function left(t) { const g = here[t.i]; if (!g) return; t.el.hidden = g.gone; t.el.style.setProperty('--hp', Math.max(0, g.hp / most[t.i])); t.hp.textContent = g.hp; t.el.classList.toggle('dp-tar', g.tartar > 0); }
  const up = () => here.map((f, i) => f.gone ? -1 : i).filter(i => i > -1);
  /* show: what's on screen so far, which trails the rules while a turn is acted out: { hp, block, at (the germ you mean), foes: [{ hp,
     tartar, dose, numb, rage, loose, gone }], sets }. S: the fight */
  function hud(show, S) {
    here = show.foes; const f = show.foes[show.at] || show.foes[0], foe = S.foes[show.at] || S.foes[0], face = W.face(foe.id);
    bar('.dp-hp', show.hp, S.max); bar('.dp-bad', f.hp, foe.max); $('myHp').textContent = `${show.hp} / ${S.max}`; $('foeHp').textContent = `${f.hp} / ${foe.max}`;
    const name = foe.name.replace('The ', ''); if ($('foeName').textContent !== name) { $('foeName').textContent = name; $('aboutBtn').setAttribute('aria-label', `About ${foe.name}`); } if ($('faceFoe').src !== face) $('faceFoe').src = face;
    set($('myChips'), (show.block ? chip('b', `Block ${show.block}`) : '') + (S.streak ? chip('g dp-run', `${S.streak} in a row: +${Math.min(show.most, S.streak)}`) : '') + (S.charged ? chip('g', 'Charged') : '') + (S.exposed ? chip('r', 'Exposed') : '')
      + show.sets.map(c => `<span class="dp-chip dp-set" role="img" aria-label="${esc(c.name)} is set" title="${esc(c.text)}">${pic(c.id)}</span>`).join(''));
    set($('foeChips'), (f.tartar ? chip('t', `Tartar ${f.tartar}`) : '') + (f.dose ? chip('d', `Dose ${f.dose}`) : '') + (f.numb ? chip('n', f.numb > 1 ? `Numb ${f.numb}` : 'Numb') : '') + (f.loose ? chip('l', 'Loose') : '') + (f.rage ? chip('r', 'Extra grumpy') : ''));
    most = S.foes.map(f => f.max); tags.forEach(t => { left(t); t.el.setAttribute('aria-pressed', t.i === show.at); });
  }
  function jolt(who) { const p = el.querySelector('.dp-plate.dp-' + who); p.classList.remove('dp-hit'); void p.offsetWidth; p.classList.add('dp-hit'); }

  /* what they do next. list: for each germ, { name, moves: [this one, the one after], calm }, or null when it's down; no moves: it can't be seen.
     One germ has a bubble; two or more have a tag each, and tapping one is how you say which you mean */
  const n = x => !x.hits ? 'Nothing' : (x.hits > 1 ? `${x.dmg} × ${x.hits}` : String(x.dmg)) + (x.more ? '+' : ''), told = m => !m ? 'its move is hidden' : !m.hits ? m.does ? `${m.name}: ${m.does.toLowerCase()}` : m.name : `${m.name}: ${count(m.hits, 'hit').replace('1 hit', 'one hit')} of ${m.dmg} damage${m.tartar ? `, and grows ${m.tartar} tartar` : ''}`;
  let lone = -1;
  /* a tag follows its germ as the scene moves, so it takes the aim as the finger goes down: by the time it's up, the tag can have slid away */
  function intents(list, at) {
    const on = list.map((x, i) => x ? i : -1).filter(i => i > -1), e = $('intent'), box = $('tags'); lone = on.length === 1 ? on[0] : -1;
    if (on.length === 1) {
      const { moves: [m, ...after], calm } = list[lone]; box.hidden = true; box.replaceChildren(); tags = [];
      e.innerHTML = m ? `${esc(m.name)}<strong>${m.hits ? n(m) + ' damage' : m.does || 'Nothing this turn'}</strong>` + (m.tartar ? `<small>and grows ${m.tartar} tartar</small>` : '') + after.filter(x => !x.does).map(x => `<small>Then ${esc(x.name.toLowerCase())}, ${n(x)}</small>`).join('') : 'What’s next?<strong>Hidden</strong>';
      e.className = calm ? 'dp-safe' : ''; e.hidden = false; layout(); return;
    }
    e.hidden = true; const focus = tags.find(t => t.el === document.activeElement);
    if (tags.length !== on.length || tags.some((t, k) => t.i !== on[k])) {
      tags = on.map(i => { const b = document.createElement('button'); b.type = 'button'; b.className = 'dp-tag'; b.dataset.foe = i; b.innerHTML = '<b></b><strong></strong><i class="dp-tagbar"><i></i><span></span></i>'; b.onpointerdown = e => { if (!e.button) onAim(i); }; b.onclick = () => { if (b.getAttribute('aria-pressed') !== 'true') onAim(i); }; return { i, el: b, hp: b.querySelector('span') }; }); box.replaceChildren(...tags.map(t => t.el)); if (focus) (tags.find(t => t.i === at) || tags[0]).el.focus();
    }
    for (const t of tags) { const { name, moves: [m, after], calm } = list[t.i]; t.car = name === 'Car'; t.el.classList.toggle('dp-car', t.car); t.el.querySelector('b').textContent = t.car ? name + ' ' + t.i : name.replace('The ', ''); t.el.querySelector('strong').innerHTML = (m ? n(m) : '?') + (m && m.tartar ? '<u></u>' : '') + (after ? `<small>${n(after)}</small>` : ''); t.el.classList.toggle('dp-safe', !!calm); t.el.setAttribute('aria-label', `${name}, ${here[t.i] ? here[t.i].hp + ' health, ' : ''}${told(m)}`); t.el.setAttribute('aria-pressed', t.i === at); left(t); }
    box.hidden = false; layout();    // in place at once: a slow machine may not draw for a while
  }
  /* something said out loud, over whoever says it: gone by itself */
  let voice = null, spoke = 0, whose = null;
  /* soft: it isn't said to you (two people talking), so it isn't read out. A name for the two, so they stop when somebody else speaks. name: who it is, when they can't be seen (last.js) */
  function bubble(at, text, ms, soft = null, name = '') { const n = ++spoke, b = $('bubble'); voice = at; whose = soft; b.textContent = text; if (name) { const who = document.createElement('b'); who.textContent = name; b.prepend(who); } b.hidden = false; if (!soft) say(name ? `${name}: ${text}` : text); follow(); return W.wait(ms).then(() => { if (n === spoke) { b.hidden = true; voice = null; } }); }
  const hush = () => { spoke++; $('bubble').hidden = true; voice = whose = null; };
  const quiet = () => { $('intent').hidden = true; $('tags').hidden = true; };
  /* how far right, and how far down, nothing covers the scene */
  const clear = () => ({ right: wide() && !$('panel').hidden ? $('panel').offsetLeft : el.clientWidth, low: !$('panel').hidden ? wide() ? Infinity : $('panel').offsetTop : $('play').hidden ? Infinity : $('play').offsetTop + handInset() });
  /* f: something else that has a place over the scene, moved whenever these are (ui/notice.js) */
  let more = null; const also = f => { more = f; };
  function follow() {
    if (more) more();
    const { right, low } = clear(), min = $('hud').offsetTop + $('hud').offsetHeight + 2, e = $('intent');
    // over a sheet, or the hand, from the moment it comes: the scene glides up out of its way, and a slow phone draws that late
    const over = (y, tall) => Math.round(Math.max(min, Math.min(low, y) - tall));
    if (!e.hidden) { const p = W.project(W.foePos(4.15, lone)), w = e.offsetWidth / 2 + 8; e.style.transform = `translate(${Math.round(Math.max(w, Math.min(right - w, p.x)) - w + 8)}px,${over(p.y, e.offsetHeight)}px)`; }
    if (voice) { const b = $('bubble'), p = W.project(voice()), w = b.offsetWidth / 2 + 8, x = Math.max(w, Math.min(right - w, p.x)), t = $('tools'), top = t.offsetTop < 60 && x + w > t.offsetLeft ? t.offsetTop + t.offsetHeight + 8 : 8; b.style.transform = `translate(${Math.round(x - w + 8)}px,${Math.round(Math.max(top, p.y - b.offsetHeight))}px)`; b.style.visibility = voice().page && (p.x < 0 || p.y < 0 || p.x > el.clientWidth || p.y > el.clientHeight) ? 'hidden' : ''; }
    if ($('tags').hidden) return;
    // Only separate tags whose vertical ranges overlap. The Storm can sit above
    // the cars without pushing the first car's target off the train and onto Timmy.
    const at = tags.filter(t => !t.el.hidden).map(t => {
      const below = t.car && carsBelow(), p = W.project(W.foePos(below ? 0 : 4.3, t.i)), h = t.el.offsetHeight;
      if (below) p.y = Math.min(p.y + h + (wide() ? 14 : 10), $('play').hidden ? el.clientHeight - 12 : $('play').offsetTop - 10);
      else if (t.car && !wide()) p.y -= 32;    // over a question: clear of Timmy's head, and of the engine's eyes
      return { t, x: p.x, y: over(p.y, h), h, w: t.el.offsetWidth };
    }).sort((a, b) => a.x - b.x);
    const overlaps = (a, b) => a.y < b.y + b.h + 6 && b.y < a.y + a.h + 6;
    for (let i = at.length - 1; i >= 0; i--) {
      const a = at[i];
      a.x = Math.min(a.x, right - 5 - a.w / 2);
      for (const b of at.slice(i + 1)) if (overlaps(a, b)) a.x = Math.min(a.x, b.x - (a.w + b.w) / 2 - 6);
    }
    for (const [i, a] of at.entries()) {
      a.x = Math.max(a.x, 5 + a.w / 2);
      for (const b of at.slice(0, i)) if (overlaps(a, b)) a.x = Math.max(a.x, b.x + (a.w + b.w) / 2 + 6);
      a.t.el.style.transform = `translate(${Math.round(a.x - a.w / 2)}px,${a.y}px)`;
    }
  }
  function popup(at, text, cls = '') {
    const p = W.settle(at), b = document.createElement('b'); b.className = cls && 'dp-' + cls; b.textContent = text; const cash = cls === 'cash'; if (cash) b.innerHTML = `<span>${text}</span>` + (W.calm ? '' : Array.from({ length: 9 }, (_, i) => `<i style="--x:${(i - 4) * 17 + (Math.random() * 12 - 6)}px;--up:${-62 - Math.random() * 54}px;--d:${i * 28}ms"></i>`).join(''));
    $('pops').append(b);
    const pad = b.offsetWidth * .625 + 5, right = clear().right - pad;
    const x = Math.max(pad, Math.min(right, p.x + Math.random() * 70 - 35));
    b.style.left = x + 'px'; b.style.top = Math.max(b.offsetHeight, p.y + Math.random() * 30 - 15) + 'px';
    b.style.setProperty('--dx', Math.max(pad - x, Math.min(right - x, Math.random() * 90 - 45)) + 'px');
    setTimeout(() => b.remove(), cash ? 1700 : 1000);
  }
  let shouted = 0;
  function shout(t, cls = '') { const n = ++shouted; $('shout').innerHTML = `<span class="${cls && 'dp-' + cls}">${esc(t)}</span>`; setTimeout(() => { if (n === shouted) $('shout').innerHTML = ''; }, 1200); }
  /* the same for a screen reader, one sentence at a time */
  const say = t => { $('said').textContent = t; };

  return {
    el, $, all, wide, layout, clear, also, sheet, shield, fetching, home, hold, hud, jolt, intents, quiet, bubble, hush, mine: k => whose === k, get speaking() { return !!voice; }, get lifted() { return lifted; }, get fresh() { return performance.now() - opened < 400; }, popup, shout, say, up, told,
    set onAim(f) { onAim = f; },
    phase(p) { el.dataset.phase = p; if (p !== 'home') $('home').hidden = $('now').hidden = true; if (p !== 'place') $('place').hidden = true; layout(); },
    world(world) { W = world; W.onresize = layout; W.tick(follow); layout(); },
    close() { scrollWatch.disconnect(); watch.disconnect(); all('dialog[open]').forEach(d => d.close()); },
  };
};
