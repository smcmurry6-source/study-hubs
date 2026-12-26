/* The question sheet. The card on it is the hub's own (engine.card), held until the student locks an answer in, then shown
   again with its explanation. This file only frames it: the comeback line, the lock buttons and the verdict. */
'use strict';
const { esc } = require('./kit.js');

/* onLock(sure, pick, shown): pick is the authored choice; shown puts the card back exactly as it was drawn. riddle: someone on the
   way down asks it, so there's nothing to be sure about: one button. risk: what being sure and wrong brings */
function ask(page, engine, { q, line, riddle, weekly, risk = 'double pain', onPick, onLock }) {
  const locks = () => page.all('#dp-panel .dp-lock');
  const card = engine.card(q, { ctx: 'game', hold: true, onPick: () => { locks().forEach(b => { b.disabled = false; }); onPick(); } });
  const p = page.sheet(`<div class="dp-body">${line ? `<div class="dp-tagline">${esc(line)}</div>` : ''}</div>
    ${riddle ? '<div class="dp-foot"><button type="button" class="dp-lock" id="dp-unsure" disabled>Lock it in</button></div>'
    : `<div class="dp-foot dp-two"><button type="button" class="dp-lock" id="dp-unsure" disabled>Not sure<small>${weekly ? "I’m guessing" : "Play it safe"}</small></button><button type="button" class="dp-lock dp-sure" id="dp-sure" disabled>I’m sure<small>${weekly ? "I know this" : "Heal and do double, or " + risk}</small></button></div>`}`, 'Question');
  p.querySelector('.dp-body').append(card);
  const lock = sure => { const pick = card.__picks()[0]; if (typeof pick === 'number') onLock(sure && !riddle, pick, card.__fix); };
  page.$('unsure').onclick = () => lock(false); if (!riddle) page.$('sure').onclick = () => lock(true);
  const choices = () => [...card.querySelectorAll('.qc-choices [data-i]')];
  return { lock, pick(n) { const b = choices()[n]; if (b) { b.click(); b.focus({ preventScroll: true }); } } };
}
/* the verdict, with the hub's explanation under it. Nothing is recorded here: that was done when it was locked in */
function tell(page, engine, { q, pick, shown, ok, sure, head, sub, to = 'Pick your instruments', onDone }) {
  const p = page.sheet(`<div class="dp-verdict ${ok ? '' : 'dp-no'}" role="status">${esc(head)}<small>${esc(sub)}</small></div><div class="dp-body dp-told"></div><div class="dp-foot"><button type="button" class="dp-go" id="dp-fight">${esc(to)}</button></div>`, 'Explanation');
  const body = p.querySelector('.dp-body'), card = engine.card(q, { ctx: 'game', noAgain: true, review: { p: pick }, fix: shown });
  body.append(card); card.__play();
  if (!ok) { if (sure) { const w = card.querySelector('details.why'); if (w) w.open = true; } if (window.shNoteJump) window.shNoteJump(card, q.id); }
  // a long stem or patient box would push the explanation off the sheet: open at the answers, with the question just above
  const list = card.querySelector('.qc-choices'), at = list.getBoundingClientRect().top - body.getBoundingClientRect().top;
  if (at > body.clientHeight * .45) body.scrollTop = at - 12;
  page.$('fight').onclick = onDone;
}
module.exports = { ask, tell };
