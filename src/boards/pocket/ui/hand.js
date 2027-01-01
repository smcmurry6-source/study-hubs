/* The instruments in Timmy's hand, the energy left, and End turn; and the ones an Explorer, a Veneer or an Impression holds out. */
'use strict';
const { esc, pic } = require('./kit.js'), rules = require('../rules/fight.js');
module.exports = function hand(page, sound, onPlay, onTake) {
  let dealt = 0;
  const face = (S, held, i, cost, can, attr, late, to) => {
    const c = rules.def(held), dusty = rules.covered(S, held); return `<button type="button" class="dp-card dp-${c.kind} dp-${c.family} ${S.charged && rules.spends(c) ? 'dp-hot' : ''} ${to ? 'dp-stuck' : ''}${dusty ? 'dp-dusty' : ''}" ${attr}="${i}" ${can ? '' : 'disabled'} style="${late >= 0 ? `animation-delay:${late * 60}ms` : 'animation:none'}" aria-label="${esc(c.name)}, ${cost ? `costs ${cost}` : 'free'}.${to ? ` Stuck to ${esc(rules.def(to).name)}: they’re played together.` : ''}${dusty ? ' Dust has settled on it: a right answer blows it off.' : ''} ${esc(rules.words(S, held))}"><span class="dp-cost">${cost}</span><div class="dp-art">${i < 9 ? `<kbd class="dp-key" aria-hidden="true">${i + 1}</kbd>` : ''}${pic(held.id)}</div><b>${esc(c.name)}</b><span>${rules.words(S, held, x => `<em>${x}</em>`)}</span></button>`;
  };
  /* the keyboard stays where it was: the next one it can take, or End turn */
  function focus(el, at) { if (at > -1 || document.activeElement === document.body) { const b = [...el.children].slice(Math.max(0, at)).concat([...el.children]).find(b => !b.disabled) || page.$('end'); b.focus({ preventScroll: true }); if (el.classList.contains('dp-lots') && el.contains(b)) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } }
  function draw(S) {
    if (S.choose) return choose(S); const el = page.$('hand'), at = [...el.children].indexOf(document.activeElement);
    page.$('play').classList.remove('dp-choosing');
    el.innerHTML = S.hand.map((held, i) => face(S, held, i, rules.cost(S, held), rules.canPlay(S, i), 'data-i', i - dealt, rules.twin(S, held))).join('');
    for (let i = dealt; i < S.hand.length; i++) sound.play('deal', 0, (i - dealt) * .06); dealt = S.hand.length;
    [...el.children].forEach(b => { b.onclick = () => onPlay(+b.dataset.i); });
    const e = page.$('energy'), n = String(S.energy); if (e.textContent !== n) { e.classList.remove('dp-bump'); void e.offsetWidth; e.classList.add('dp-bump'); }
    e.textContent = n; e.classList.toggle('dp-none', !S.energy); e.setAttribute('role', 'img'); e.setAttribute('aria-label', n + ' energy left');
    page.$('end').classList.toggle('dp-ready', !S.hand.some((_, i) => rules.canPlay(S, i))); focus(el, at); page.layout();
  }
  /* one of these, for the hand. The hand itself waits behind it */
  const WHY = { look: 'Take one of these.', copy: 'Copy one of these. The copy is free this turn.', cast: 'Take one of these for this fight. It’s free this turn.' };
  function choose(S) {
    const el = page.$('hand'), from = S.choose.from; page.$('play').classList.add('dp-choosing'); page.$('hint').textContent = WHY[S.choose.why];
    el.innerHTML = from.map((held, i) => face(S, held, i, S.choose.why === 'look' ? rules.cost(S, held) : 0, true, 'data-take', i)).join('');
    from.forEach((_, i) => sound.play('deal', 0, i * .06)); [...el.children].forEach(b => { b.onclick = () => onTake(+b.dataset.take); }); el.scrollLeft = 0; el.firstChild.focus({ preventScroll: true }); page.layout(); page.say(WHY[S.choose.why]);
  }
  return { draw, deal(S) { page.$('hand').scrollLeft = 0; dealt = 0; draw(S); }, played(S) { dealt = Math.max(0, S.hand.length - 1); } };
};
