/* The guide (docs/boards/game/OPENING.md, "The guide"). What it says is data/guide.js's; this is when, and how it looks.
     guide({ page, save, sync, sound, world(), phase(), night(), fight() })
   gives  at(phase)    the game is somewhere new: whatever hasn't been explained there is, once the sheet has settled. One at a time
          lesson(id)   true when a tip will say that lesson (data/lessons.js), so its line stays off the sheet
          book()       the ? page, filled in with what's been met
          on, now      are tips on; and the one that's up, if any
   A tip is a real modal dialog, so nothing under it can be played by mistake and the keyboard stays in it. Nothing is ever timed, and a tip whose thing isn't on the screen is left for the next time. */
'use strict';
const { esc } = require('./kit.js'), { place } = require('./spot.js'), WORDS = require('../data/words.js'), { TIPS, HELP, TOPICS } = require('../data/guide.js');
const KEY = 'boards-pocket-tips', LULL = 350, PAD = 6;
/* set apart from the save: they're about this device. '0' is off. again: the tips asked for a second time */
const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, write = (k, v) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* then only until it's closed */ } };

module.exports = function guide({ page, save, sync, sound, world, phase, night, fight }) {
  const { el, $, all } = page, fresh = new Set();
  let on = read(KEY) !== '0', again = new Set((read(KEY + '-again') || '').split(' ').filter(Boolean)), timer = 0, rested = -1, told = false, up = null, last = '', raf = 0, spoke = [];      // spoke: the fight and the turn that already had one in the middle of it
  if (!document.getElementById('dp-guide-css')) { const s = document.createElement('style'); s.id = 'dp-guide-css'; s.textContent = CSS; document.head.append(s); }
  el.insertAdjacentHTML('beforeend', `<dialog id="dp-coach" aria-labelledby="dp-coachH" aria-describedby="dp-coachText"><div class="dp-dim"></div><div class="dp-rings" aria-hidden="true"></div>
    <div class="dp-coached"><img alt=""><div aria-live="polite"><h2 id="dp-coachH"></h2><p id="dp-coachText"></p></div><div class="dp-steps"><span id="dp-coachN"></span><button type="button" class="dp-plain" id="dp-coachSkip">Skip</button><button type="button" class="dp-go" id="dp-coachOn"></button></div><i class="dp-nib" aria-hidden="true"></i></div></dialog>
    <div id="dp-what" role="tooltip" hidden></div>`);
  const box = $('coach'), card = box.querySelector('.dp-coached'), rings = box.querySelector('.dp-rings'), dim = box.querySelector('.dp-dim'), nib = box.querySelector('.dp-nib');

  /* ---------- where things are ---------- */
  /* what of it can be seen: cut to whatever it scrolls in, and to the page */
  function rect(x) {
    if (!x.getClientRects().length || getComputedStyle(x).visibility === 'hidden') return null; const r = x.getBoundingClientRect(); let a = { l: r.left, t: r.top, r: r.right, b: r.bottom };
    for (let p = x.parentElement; p && p !== el; p = p.parentElement) if (/auto|scroll|hidden|clip/.test(getComputedStyle(p).overflowY)) { const q = p.getBoundingClientRect(); a = { l: Math.max(a.l, q.left), t: Math.max(a.t, q.top), r: Math.min(a.r, q.right), b: Math.min(a.b, q.bottom) }; }
    a = { l: Math.max(a.l, 0), t: Math.max(a.t, 0), r: Math.min(a.r, innerWidth), b: Math.min(a.b, innerHeight) }; return a.r - a.l > 8 && a.b - a.t > 8 ? { x: a.l, y: a.t, w: a.r - a.l, h: a.b - a.t } : null;
  }
  const rects = sel => all(sel).map(rect).filter(Boolean), sees = sel => rects(sel).length > 0, there = x => x.getClientRects().length > 0, aimed = s => [].concat(s[0]).find(q => all(q).some(there));
  /* brought into view inside its own sheet, never by moving the whole game. What was scrolled goes back afterward (up.sat) */
  function seat(sel) {
    const x = all(sel).find(x => x.getClientRects().length); if (!x) return;
    for (let p = x.parentElement; p && p !== el; p = p.parentElement) if (/auto|scroll/.test(getComputedStyle(p).overflowY) && p.scrollHeight > p.clientHeight + 2) {
      // a list longer than the sheet stays at its top if any of it shows; a heading can be stuck over the first 70 or so
      const a = x.getBoundingClientRect(), b = p.getBoundingClientRect(), by = a.top < b.top + 70 ? a.height > b.height - 90 ? 0 : a.top - b.top - 78 : a.bottom > b.bottom && !(a.height > b.height / 2 && a.top < b.bottom - 120) ? a.bottom - b.bottom + 12 : 0;
      if (by && up && !up.sat.has(p)) up.sat.set(p, p.scrollTop); if (by) p.scrollTop += by; return;
    }
  }

  /* ---------- which one ---------- */
  const about = () => ({ S: fight(), n: night(), save, nights: save.fights, sees, count: sel => all(sel).length, picked: !!$('sure') && !$('sure').disabled });
  const due = (t, i) => again.has(t.id) || !save.met('tip', i) && (!t.until || save.fights <= t.until) && (!t.lesson || fresh.has(t.lesson)) && !(t.calm && rested === save.fights);
  function next(p) {
    const c = about(), S = c.S, quiet = p === 'play' && S && spoke[0] === S && spoke[1] === S.turn;      // a first fight has a lot that's new: one a turn, whatever's played
    for (const [i, t] of TIPS.entries()) if (t.at.includes(p) && due(t, i) && (!quiet || again.has(t.id))) { let ok = true; try { ok = !t.when || t.when(c); } catch (e) { ok = false; } if (ok && t.show.some(aimed)) return t; }
    return null;
  }
  /* the sheet has come in, nobody's talking, and nothing else is up */
  const moving = () => el.getAnimations({ subtree: true }).some(a => { const x = a.effect, t = x && x.target; return a.playState === 'running' && t && x.getComputedTiming().endTime !== Infinity && t.closest && t.closest('#dp-panel,#dp-play,#dp-hud,#dp-home,#dp-tags,#dp-intent'); });
  const ready = () => !document.hidden && !document.querySelector('.dpl,.dpw,.sh-name-dlg') && !el.querySelector('dialog[open],.dp-pays') && $('shield').hidden && !page.speaking && ($('panel').hidden || $('panel').style.pointerEvents !== 'none' && !$('panel').inert) && !moving();
  function at(p) { last = p; told = false; hush(); look(); }
  function look() {
    clearInterval(timer); if (!on || up) return; const p = last; let calm = 0;
    if (!TIPS.some((t, i) => t.at.includes(p) && due(t, i))) return;
    timer = setInterval(() => {
      if (!el.isConnected || phase() !== p || up) return clearInterval(timer); if (!ready()) { calm = 0; return; } if (++calm < 3) return; clearInterval(timer);
      // one a visit. The two about a question are the exception: the second waits for an answer to be picked
      const t = next(p); if (t && (!told || t.id === 'sure')) open(t);
    }, 110);
  }
  /* an answer that's picked, by a click or a key, is the one thing that happens in the middle of a sheet */
  const nudge = () => { if (last === 'question' && !up) setTimeout(look, 0); }; el.addEventListener('click', nudge); el.addEventListener('keyup', nudge);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && el.isConnected && !up && !told) look(); });

  /* ---------- one tip ---------- */
  function open(t) {
    hush(); const back = document.activeElement; const steps = t.show.filter(aimed).map(s => [aimed(s), s[1], s[2]]); if (!steps.length) return;
    up = { t, steps, i: -1, since: 0, back, was: '', sat: new Map() }; told = true; if (t.calm) rested = save.fights; if (last === 'play') spoke = [fight(), (fight() || {}).turn]; card.querySelector('img').src = world().art.timmy; box.showModal(); step(1); follow();
  }
  function step(d) {
    if (!up) return; do { up.i += d; seat((up.steps[up.i] || [''])[0] || 'i.none'); } while (up.steps[up.i] && !sees(up.steps[up.i][0])); const s = up.steps[up.i]; if (!s) return done();      // none of it can be seen: left for the next time
    up.shown = true; up.since = performance.now(); up.was = ''; $('coachH').textContent = s[1]; $('coachText').textContent = s[2]; const more = up.i < up.steps.length - 1;
    $('coachN').textContent = up.steps.length > 1 ? `${up.i + 1} of ${up.steps.length}` : ''; $('coachSkip').hidden = !more; $('coachOn').textContent = more ? 'Next' : 'Got it';
    card.classList.remove('dp-came'); void card.offsetWidth; card.classList.add('dp-came'); lay(); sound.play(up.i ? 'page' : 'pick'); $('coachOn').focus({ preventScroll: true });
  }
  function done() {
    if (!up) return; if (!el.isConnected) { up = null; return; } const { t, back, sat, shown } = up; up = null; if (box.open) box.close(); sat.forEach((y, p) => { p.scrollTop = y; }); cancelAnimationFrame(raf); if (shown) { save.meet('tip', [TIPS.indexOf(t)]); if (again.delete(t.id)) write(KEY + '-again', [...again].join(' ') || null); sync.soon(); }
    page.shield(120); if (back && back.isConnected && back !== document.body) back.focus({ preventScroll: true }); if (last === 'question') look();
  }
  /* the rings stay on the things as they move; the card only moves when they've gone somewhere */
  function lay() {
    if (!up) return; const l = rects(up.steps[up.i][0]).map(r => ({ x: Math.max(3, r.x - PAD), y: Math.max(3, r.y - PAD), w: Math.min(innerWidth - 3, r.x + r.w + PAD) - Math.max(3, r.x - PAD), h: Math.min(innerHeight - 3, r.y + r.h + PAD) - Math.max(3, r.y - PAD) })).map(r => ({ x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.w), h: Math.round(r.h) }));
    const key = innerWidth + ' ' + innerHeight + JSON.stringify(l); if (key === up.was) return; up.was = key;
    dim.style.clipPath = `path(evenodd,"M0 0H${innerWidth}V${innerHeight}H0Z${l.map(r => `M${r.x} ${r.y}h${r.w}v${r.h}h${-r.w}Z`).join('')}")`;
    while (rings.children.length > l.length) rings.lastChild.remove(); while (rings.children.length < l.length) rings.append(document.createElement('i')); l.forEach((r, i) => { rings.children[i].style.cssText = `left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px`; });
    const t = l.length ? { x: Math.min(...l.map(r => r.x)), y: Math.min(...l.map(r => r.y)) } : null; if (t) { t.w = Math.max(...l.map(r => r.x + r.w)) - t.x; t.h = Math.max(...l.map(r => r.y + r.h)) - t.y; }
    const p = place(t, { w: card.offsetWidth, h: card.offsetHeight }, { w: innerWidth, h: innerHeight }); if (up.at === up.i && Math.abs(up.x - p.x) < 12 && Math.abs(up.y - p.y) < 12 && up.side === p.side) return; Object.assign(up, p, { at: up.i });
    card.style.left = p.x + 'px'; card.style.top = p.y + 'px'; card.dataset.side = p.side; nib.style.cssText = p.side === 'above' || p.side === 'below' ? `left:${p.nib}px` : `top:${p.nib}px`;
  }
  const follow = () => { if (!up) return; if (!el.isConnected) { up = null; return; } lay(); raf = requestAnimationFrame(follow); };
  /* a click that was meant for the game, a moment before this came up, isn't an answer to it */
  const early = () => !up || performance.now() - up.since < LULL;
  $('coachOn').onclick = () => { if (!early()) step(1); }; $('coachSkip').onclick = () => { if (early()) return; sound.play('tap'); done(); };
  box.addEventListener('cancel', e => { e.preventDefault(); if (!early()) done(); }); box.addEventListener('close', () => { if (!box.open) done(); });      // it comes a frame late, and the next tip can be up by then
  box.addEventListener('click', e => { if (card.contains(e.target) || early()) return; if ([...rings.children].some(r => { const q = r.getBoundingClientRect(); return e.clientX > q.left && e.clientX < q.right && e.clientY > q.top && e.clientY < q.bottom; })) step(1); });

  /* ---------- what's this? ---------- */
  const what = $('what'); let over = null, wait = 0, held = null, eat = false;
  const CHIP = { b: 'Block', t: 'Tartar', r: 'Exposed', d: 'Dose', n: 'Numb', l: 'Loose' }, BAR = { 'dp-me': 'me', 'dp-foe': 'foe' };
  /* [its name, what it says], or null */
  function means(x) {
    if (x.matches('.dp-set')) return [(x.getAttribute('aria-label') || '').replace(/ is set.*/, ''), `${x.dataset.says || ''} ${WORDS.Set}`.trim()];
    if (x.matches('.dp-chip')) { const k = [...x.classList].map(c => c.slice(3)).find(c => c in CHIP || c === 'g'), t = x.textContent; return k === 'g' ? /row/.test(t) ? HELP.streak : ['Charged', WORDS.Charged] : k === 'r' && x.closest('.dp-foe') ? HELP.grumpy : k ? [t, WORDS[CHIP[k]]] : null; }
    if (x.matches('.dp-card')) { const t = x.textContent, l = Object.keys(WORDS).filter(w => new RegExp(`\\b${w}\\b`).test(t)); return l.length ? [x.querySelector('b').textContent, l.map(w => [w, WORDS[w]])] : null; }
    if (x.matches('.dp-bar')) return HELP[BAR[[...x.parentElement.classList].find(c => c in BAR)]]; if (x.matches('.dp-tag')) return HELP.tag; if (x.matches('#dp-now b')) return HELP.money;
    return HELP[{ aboutBtn: 'about' }[x.id.slice(3)] || x.id.slice(3)] || null;
  }
  const THINGS = '.dp-chip,.dp-plate .dp-bar,.dp-tag,.dp-card,#dp-intent,#dp-energy,#dp-aboutBtn,#dp-tools button,#dp-look button,#dp-now b', find = e => e.target.closest && e.target.closest(THINGS);
  function show(x) {
    const m = !up && x.isConnected && means(x); if (!m) return; over = x; const own = $('hud').contains(x) && !x.matches('button');
    what.innerHTML = `<b>${esc(m[0])}</b>${Array.isArray(m[1]) ? m[1].map(([w, t]) => `<p><em>${esc(w)}</em> ${esc(t)}</p>`).join('') : `<p>${esc(m[1])}</p>`}`; what.hidden = false; if (!own) x.setAttribute('aria-describedby', 'dp-what');
    const r = rect(x), o = el.getBoundingClientRect(); if (!r) return hush(); const p = place({ x: r.x - o.left, y: r.y - o.top, w: r.w, h: r.h }, { w: what.offsetWidth, h: what.offsetHeight }, { w: el.clientWidth, h: el.clientHeight }); what.style.left = p.x + 'px'; what.style.top = p.y + 'px';
  }
  function hush() { clearTimeout(wait); what.hidden = true; if (over) over.removeAttribute('aria-describedby'); over = null; }
  el.addEventListener('pointerover', e => { if (e.pointerType === 'touch') return; const x = find(e); if (x === over) return; hush(); if (x) wait = setTimeout(show, 380, x); });
  el.addEventListener('pointerleave', hush);
  /* by touch: a small thing that isn't a button says so at once; a card, a tag or a button when it's held, and then it isn't played */
  el.addEventListener('pointerdown', e => { const x = find(e), same = x && x === over; eat = false; hush(); if (e.pointerType !== 'touch' || !x || same) return; if (x.matches('button')) { held = [e.clientX, e.clientY]; wait = setTimeout(() => { held = null; eat = true; show(x); }, 480); } else show(x); }, true);
  el.addEventListener('pointermove', e => { if (held && Math.hypot(e.clientX - held[0], e.clientY - held[1]) > 9) { held = null; clearTimeout(wait); } }); for (const k of ['pointerup', 'pointercancel']) el.addEventListener(k, () => { if (held) { held = null; clearTimeout(wait); } });
  el.addEventListener('click', e => { if (eat) { eat = false; e.stopPropagation(); e.preventDefault(); } }, true); el.addEventListener('contextmenu', e => { if (find(e) && (eat || held)) e.preventDefault(); });
  el.addEventListener('focusin', e => { const x = find(e); if (x && x.matches(':focus-visible') && !x.matches('.dp-card,.dp-tag')) { hush(); wait = setTimeout(show, 250, x); } }); el.addEventListener('focusout', hush); el.addEventListener('scroll', hush, true);
  /* before the game's own keys: Escape closes a label, and only that */
  const key = e => { if (!el.isConnected) return removeEventListener('keydown', key, true); if (e.key === 'Escape' && !what.hidden && !el.querySelector('dialog[open]')) { e.preventDefault(); e.stopPropagation(); } if (e.key !== 'Shift') hush(); }; addEventListener('keydown', key, true);
  /* the browser's own small labels would sit on top of these. What's in a germ's or Timmy's plate can be reached with the keyboard, and says what it means */
  function plain() {
    all('#dp-tools button[title],#dp-look button[title]').forEach(b => b.removeAttribute('title'));
    all('#dp-hud .dp-chip').forEach(x => { if (x.dataset.says !== undefined) return; x.dataset.says = x.title || ''; x.removeAttribute('title'); const m = means(x); x.tabIndex = 0; x.setAttribute('role', 'img'); if (m) x.setAttribute('aria-label', `${x.matches('.dp-set') ? x.getAttribute('aria-label') : x.textContent}. ${m[1]}`); });
  }
  const seen = new MutationObserver(() => { if (over && !over.isConnected) hush(); plain(); }); for (const k of ['myChips', 'foeChips']) seen.observe($(k), { childList: true }); seen.observe($('tools'), { attributes: true, attributeFilter: ['title'], subtree: true }); plain();

  /* ---------- the book behind the ? button ---------- */
  function book() {
    const open = new Set(all('#dp-how details[open]').map(d => d.dataset.topic));
    $('how').innerHTML = TOPICS.map(([part, l]) => { const met = l.filter(t => !t[2] || t[2](save)), rest = l.length - met.length; return `<li class="dp-part"><h3>${part}</h3>${met.map(([h, t]) => `<details data-topic="${esc(h)}" ${open.has(h) ? 'open' : ''}><summary>${esc(h)}</summary><p>${esc(t)}</p></details>`).join('')}${rest ? `<p class="dp-later">${rest === 1 ? 'One more page' : rest + ' more pages'} once you find ${rest === 1 ? 'it' : 'them'}.</p>` : ''}</li>`; }).join('');
    if ($('tips')) return; $('help').querySelector('h2').textContent = 'The guide';
    $('simple').closest('label').className = 'dp-tick'; $('simple').closest('label').insertAdjacentHTML('beforebegin', '<label class="dp-tick"><input id="dp-tips" type="checkbox"> Show me how new things work</label>'); $('simple').closest('label').insertAdjacentHTML('afterend', '<button type="button" class="dp-plain" id="dp-tipsAgain">Show me the tips again</button>');
    $('tips').checked = on; $('tips').onchange = () => { on = $('tips').checked; write(KEY, on ? null : '0'); if (on) { told = false; } };
    $('tipsAgain').onclick = () => { again = new Set(TIPS.map(t => t.id)); write(KEY + '-again', [...again].join(' ')); on = $('tips').checked = true; write(KEY, null); told = false; rested = -1; $('tipsAgain').textContent = 'You’ll see each one again as it comes up'; $('tipsAgain').disabled = true; };
    $('help').addEventListener('close', () => { if (!told) look(); });
  }
  return { at, book, lesson(id) { if (!on || !TIPS.some(t => t.lesson === id)) return false; fresh.add(id); return true; }, get on() { return on; }, get now() { return up && up.t.id; }, TIPS };
};

const CSS = `
.dp-game dialog#dp-coach{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:none;box-shadow:none;filter:none;overflow:hidden;animation:none} /* the card comes in by itself: the site's own pop would shrink the rings off what they're around */
.dp-game #dp-coach::backdrop{background:none}
.dp-game #dp-coach .dp-dim{position:absolute;inset:0;background:rgba(18,10,38,.66)}
.dp-game #dp-coach .dp-rings i{position:absolute;outline:3px solid #ffc861;box-shadow:0 0 0 6px #241430,0 0 22px 4px rgba(255,200,97,.55);animation:dp-ringed 1.6s ease-in-out infinite;cursor:pointer}
@keyframes dp-ringed{50%{filter:brightness(1.35)}}
.dp-game .dp-coached{position:absolute;box-sizing:border-box;width:min(390px,calc(100vw - 20px));display:grid;grid-template-columns:auto 1fr;gap:4px 14px;padding:15px 16px 14px;background:var(--paper);color:var(--ink);box-shadow:-4px 0 0 var(--dark),4px 0 0 var(--dark),0 -4px 0 var(--dark),0 4px 0 var(--dark),0 14px 30px rgba(10,4,24,.5)}
.dp-game .dp-coached>img{width:69px;height:57px;object-fit:contain;object-position:50% 100%;image-rendering:pixelated;background:#cfe9ea;box-shadow:0 0 0 3px var(--dark)}
.dp-game .dp-coached h2{font:400 29px/1 var(--pix);color:var(--plum);outline:0}.dp-game .dp-coached p{margin:5px 0 0;font:700 16.5px/1.38 var(--read)}
.dp-game .dp-steps{grid-column:1/-1;display:flex;align-items:center;gap:13px;margin-top:10px}.dp-game .dp-steps span{flex:1;font:400 20px/1 var(--pix);color:var(--soft)}
.dp-game #dp-coach .dp-steps button{width:auto;min-height:44px;margin:0;padding:5px 18px 8px;font-size:23px}.dp-game #dp-coach .dp-steps .dp-go{min-width:104px}
.dp-game .dp-nib{position:absolute;width:16px;height:16px;margin:-8px;background:var(--paper);transform:rotate(45deg)}.dp-game [data-side=none] .dp-nib{display:none}
.dp-game [data-side=above] .dp-nib{top:100%;box-shadow:4px 4px 0 var(--dark)}.dp-game [data-side=below] .dp-nib{top:0;box-shadow:-4px -4px 0 var(--dark)}.dp-game [data-side=left] .dp-nib{left:100%;box-shadow:4px -4px 0 var(--dark)}.dp-game [data-side=right] .dp-nib{left:0;box-shadow:-4px 4px 0 var(--dark)}
.dp-game .dp-came{animation:dp-came .22s cubic-bezier(.2,.9,.4,1)}@keyframes dp-came{0%{opacity:0;transform:translateY(7px)}}
.dp-game #dp-what{position:absolute;z-index:9;box-sizing:border-box;width:max-content;max-width:min(290px,calc(100% - 20px));padding:9px 12px 11px;background:#241430;color:#fff1d6;box-shadow:-3px 0 0 #ffc861,3px 0 0 #ffc861,0 -3px 0 #ffc861,0 3px 0 #ffc861;pointer-events:none;font:700 14.5px/1.36 var(--read)}
.dp-game #dp-what[hidden]{display:none}.dp-game #dp-what b{display:block;font:400 22px/1 var(--pix);color:#ffd36b}.dp-game #dp-what p{margin:4px 0 0}.dp-game #dp-what em{font-style:normal;color:#ffd36b}
.dp-game :is(#dp-hud .dp-chip,#dp-hud .dp-bar,#dp-intent){pointer-events:auto;cursor:help}.dp-game #dp-hud .dp-chip:focus-visible{outline:3px solid #fff;outline-offset:1px}
.dp-game #dp-hand .dp-card,.dp-game .dp-tag,.dp-game #dp-tools button,.dp-game #dp-look button{-webkit-touch-callout:none;user-select:none;-webkit-user-select:none}
.dp-game #dp-help #dp-how{gap:0;margin:10px 0 0}.dp-game #dp-how .dp-part h3{margin:16px 0 4px}.dp-game #dp-how details{border-bottom:2px solid var(--line)}.dp-game #dp-how summary{display:flex;align-items:center;min-height:44px;gap:9px;cursor:pointer;font-weight:800;font-size:16px;list-style:none}.dp-game #dp-how summary::-webkit-details-marker{display:none}
.dp-game #dp-how summary::before{content:"+";flex:0 0 18px;font:400 26px/1 var(--pix);color:var(--teal);text-align:center}.dp-game #dp-how [open] summary::before{content:"−"}.dp-game #dp-how summary:focus-visible{outline:3px solid var(--teal);outline-offset:-3px}.dp-game #dp-how details p{margin:0 0 12px 27px;font-size:15.5px;line-height:1.42}.dp-game #dp-how .dp-later{margin:9px 0 0 27px;font-size:14.5px;color:var(--soft)}
.dp-game #dp-help .dp-tick{display:flex;align-items:center;gap:10px;min-height:44px;margin:0}.dp-game #dp-help .dp-tick input{flex:0 0 20px;height:20px;margin:0;accent-color:var(--teal)}
.dp-game #dp-help #dp-tipsAgain{margin:4px 3px;min-height:44px;padding:5px 16px 8px;font-size:22px}
@media(max-width:420px){.dp-game .dp-coached{padding:12px 12px 11px;gap:3px 11px}.dp-game .dp-coached>img{width:46px;height:38px}.dp-game .dp-coached h2{font-size:26px}.dp-game .dp-coached p{font-size:15.5px}}
@media(max-height:500px){.dp-game .dp-coached{width:min(470px,calc(100vw - 20px));padding:9px 12px}.dp-game .dp-steps{margin-top:5px}.dp-game .dp-coached p{font-size:15px}}
@media(prefers-reduced-motion:reduce){.dp-game #dp-coach .dp-rings i,.dp-game .dp-came{animation:none}}
`;
