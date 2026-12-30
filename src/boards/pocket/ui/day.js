/* The sheets of a visit by day (day.js runs them): the patient box when they sit down, one question at a time with the box beside it
   and no verdict, Rounds, and the goodbye. The questions and explanations are the hub's own card, as at night (ui/question.js). */
'use strict';
const { esc, count } = require('./kit.js'), { GIFTS } = require('../data/people.js');
const who = (g, mood) => `<div class="dp-pat">${g.face(mood) ? `<img src="${g.face(mood)}" alt="">` : ''}<div><h2>${esc(g.name)}</h2>`, foot = (...b) => `<div class="dp-foot ${b.length > 1 ? 'dp-two' : ''}">${b.join('')}</div>`;
/* the box as the exam lays it out: the hub's own rows, and its drawings when the case has any */
const box = (engine, c) => engine.parts.rowsHTML(engine.parts.caseRows(c.from)) + engine.parts.caseFigsHTML(c.from);

/* g: { name, about, face(mood) }: who it is, for every sheet here */
function meet(page, engine, { g, c, n, lesson, onGo, onBack }) {
  page.sheet(`<div class="dp-body">${who(g, 'sore')}<p>${esc(g.about)}</p></div></div>${lesson ? `<p class="dp-new"><b>New</b>${esc(lesson)}</p>` : ''}<h3 class="dp-boxH">Patient box</h3><div class="dp-case">${box(engine, c)}</div></div>
    ${foot(`<button type="button" class="dp-plain" id="dp-notNow">Not now</button>`, `<button type="button" class="dp-go" id="dp-first">${n > 1 ? 'First question' : 'The question'}</button>`)}`, g.name);
  page.$('first').onclick = onGo; page.$('notNow').onclick = onBack;
}
/* the sheet both a question and Rounds are on. The box is beside it where there's room; on a phone the button puts it over the question, and back */
function chart(page, engine, { g, c, mood, line, head = '', body = '', feet, label }) {
  const was = page.$('side'), at = was ? was.scrollTop : 0, turn = !!page.$('panel').querySelector('.dp-chart');      // the next question on the same chart: the box stays where it was read to
  const p = page.sheet(`<div class="dp-chart">${c ? `<aside class="dp-side" id="dp-side" aria-label="Patient box"><h3 class="dp-boxH">Patient box</h3><div class="dp-case">${box(engine, c)}</div></aside>` : ''}
    <div class="dp-main">${who(g, mood)}<p>${esc(line)}</p></div>${c ? '<button type="button" class="dp-boxBtn" id="dp-boxBtn" aria-expanded="false" aria-controls="dp-side">Patient box</button>' : ''}</div>${head}<div class="dp-body">${body}</div>${feet}</div></div>`, label);
  p.classList.toggle('dp-turn', turn); if (c && at) page.$('side').scrollTop = at;
  const el = p.querySelector('.dp-chart'), b = page.$('boxBtn'); if (b) b.onclick = () => { const on = el.classList.toggle('dp-reading'); b.setAttribute('aria-expanded', on); b.textContent = on ? 'Back to it' : 'Patient box'; page.layout(); };
  return p;
}
/* one question. Both buttons lock it in and pay the same: how sure you were is for Rounds, and for the hub's reviews */
function ask(page, engine, { g, c, q, num, of, onPick, onLock }) {
  const locks = () => page.all('#dp-panel .dp-lock'), lock = sure => { const pick = card.__picks()[0]; if (typeof pick === 'number') onLock(sure, pick, card.__fix); };
  const card = engine.card(q, { ctx: 'game', hold: true, own: true, onPick: () => { locks().forEach(b => { b.disabled = false; }); onPick(); } });
  const p = chart(page, engine, { g, c, mood: 'calm', line: of > 1 ? `Question ${num} of ${of}` : 'One question', label: `Question ${num} of ${of}`, feet: foot('<button type="button" class="dp-lock" id="dp-unsure" disabled>Not sure</button>', '<button type="button" class="dp-lock dp-sure" id="dp-sure" disabled>I’m sure</button>') });
  p.querySelector('.dp-body').append(card); page.$('unsure').onclick = () => lock(false); page.$('sure').onclick = () => lock(true);
  return { lock, box: () => { const b = page.$('boxBtn'); if (b && b.offsetParent) b.click(); }, pick(n) { const b = card.querySelectorAll('.qc-choices [data-i]')[n]; if (b) { b.click(); b.focus({ preventScroll: true }); } } };
}
/* Rounds: one question after another, with your answer, the right one and why. Nothing is recorded here */
function rounds(page, engine, { g, c, row, num, of, pay, last, onNext, onBack }) {
  const { q, ok, sure } = row, p = chart(page, engine, { g, c, mood: ok ? 'glad' : 'calm', line: of > 1 ? `Rounds: ${num} of ${of}` : 'Rounds', label: 'Rounds', head: `<div class="dp-verdict dp-slim ${ok ? '' : 'dp-no'}" role="status">${ok ? `Right<b>+$${pay}</b>` : 'Not this one'}${!ok && sure ? '<small>You were sure. This is the one to read twice.</small>' : ''}</div>`,
    feet: foot(...(onBack ? ['<button type="button" class="dp-plain" id="dp-prev">Back one</button>'] : []), `<button type="button" class="dp-go" id="dp-round">${!last ? 'Next question' : g.stays ? 'Carry on' : 'Say goodbye'}</button>`) });
  const body = p.querySelector('.dp-body'), card = engine.card(q, { ctx: 'game', noAgain: true, own: true, review: { p: row.pick }, fix: row.shown }); body.classList.add('dp-told'); body.append(card); card.__play();
  if (!ok) { if (sure) { const w = card.querySelector('details.why'); if (w) w.open = true; } if (window.shNoteJump) window.shNoteJump(card, q.id); }
  page.$('round').onclick = onNext; if (onBack) page.$('prev').onclick = onBack;
}
/* e: how it came out (learn/cases.js finish). art: a picture of what they left */
function bye(page, { g, e, says, right, well, art, boxed, still, onDone }) {
  const line = (t, n) => `<div><span>${t}</span><span>$${n}</span></div>`;
  const p = page.sheet(`<div class="dp-body dp-talk"><b class="dp-who">${esc(g.name)}</b><p id="dp-says">${esc(says)}</p>
    <p class="dp-lead">${g.stays ? `${e.right} of ${count(e.of, 'question')} right. The rest of it’s down in the gum, too deep to see from up here. ${esc(g.name)} is staying in the chair.` : e.well ? `${e.right} of ${count(e.of, 'question')} right. ${esc(g.name)} is in good hands.` : `${e.right} of ${count(e.of, 'question')} right, so you asked a specialist to have a look too. ${esc(g.name)} will be back another day.`}</p>
    ${e.gift ? `<p class="dp-box dp-gift">${art ? `<img src="${art}" alt="">` : ''}<b>${GIFTS[e.gift][1]}${boxed ? '<small>It’s in the box with your things.</small>' : ''}</b></p>` : ''}
    <div class="dp-pay">${line(count(e.right, 'right answer'), e.right * right)}${e.well ? line('The visit went well', well) : ''}<div class="dp-sum"><span>Earned</span><span>$${e.pay}</span></div></div></div>${foot(`<button type="button" class="dp-go" id="dp-bye">${g.stays ? 'Carry on' : 'Back to the waiting room'}</button>`)}`, g.stays ? g.name : `Goodbye, ${g.name}`);
  page.$('bye').onclick = onDone; const [a, b] = e.well ? ['glad', 'gladly'] : ['calm', 'calm']; if (!g.face(a)) return;
  const pic = document.createElement('img'); pic.className = 'dp-face2'; pic.alt = ''; pic.src = g.face(a); p.prepend(pic); page.layout();
  if (!still && a !== b) for (let i = 1; i < 10; i++) setTimeout(() => { if (pic.isConnected) pic.src = g.face(i % 2 && i < 9 ? b : a); }, i * 150);
}
module.exports = { meet, ask, rounds, bye };
