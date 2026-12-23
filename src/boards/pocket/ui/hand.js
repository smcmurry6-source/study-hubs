/* The instruments in Timmy's hand, the energy left, and End turn. */
'use strict';
const { esc } = require('./kit.js'), { INSTRUMENTS } = require('../data/instruments.js'), rules = require('../rules/fight.js');
module.exports = function hand(page, art, sound, onPlay) {
  let dealt = 0;
  function draw(S) {
    const el = page.$('hand'), mult = S.charged ? (S.relic === 'loupes' ? 2.5 : 2) : 1, m = rules.dose(S), at = [...el.children].indexOf(document.activeElement);
    el.style.setProperty('--n', S.hand.length > 6 ? 4 : 3);
    el.innerHTML = S.hand.map((id, i) => {
      const c = INSTRUMENTS[id], d = c.dmg ? Math.round(rules.hitSize(S, id) * mult) : 0;
      return `<button type="button" class="dp-card dp-${c.kind} ${S.charged && c.kind === 'attack' ? 'dp-hot' : ''}" data-i="${i}" ${rules.canPlay(S, i) ? '' : 'disabled'} style="${i >= dealt ? `animation-delay:${(i - dealt) * 60}ms` : 'animation:none'}" aria-label="${esc(c.name)}, costs ${c.cost}. ${esc(c.text.replace('{d}', d).replace('{m}', m))}"><span class="dp-cost">${c.cost}</span><div class="dp-art"><img src="${art[id]}" alt=""></div><b>${esc(c.name)}</b><span>${esc(c.text).replace('{d}', `<em>${d}</em>`).replace('{m}', `<em>${m}</em>`)}</span></button>`;
    }).join('');
    for (let i = dealt; i < S.hand.length; i++) sound.play('deal', 0, (i - dealt) * .06); dealt = S.hand.length;
    [...el.children].forEach(b => { b.onclick = () => onPlay(+b.dataset.i); });
    const e = page.$('energy'), n = String(S.energy); if (e.textContent !== n) { e.classList.remove('dp-bump'); void e.offsetWidth; e.classList.add('dp-bump'); }
    e.textContent = n; e.classList.toggle('dp-none', !S.energy); e.setAttribute('role', 'img'); e.setAttribute('aria-label', n + ' energy left');
    const none = !S.hand.some((_, i) => rules.canPlay(S, i)); page.$('end').classList.toggle('dp-ready', none);
    // the keyboard stays where it was: the next instrument it can play, or End turn
    if (at > -1 || document.activeElement === document.body) { const b = [...el.children].slice(Math.max(0, at)).concat([...el.children]).find(b => !b.disabled) || page.$('end'); b.focus({ preventScroll: true }); }
    page.layout();
  }
  return { draw, deal(S) { dealt = 0; draw(S); }, played(S) { dealt = Math.max(0, S.hand.length - 1); } };
};
