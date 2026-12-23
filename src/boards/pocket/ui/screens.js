/* The sheets between fights: the patient at the door, the pay, and the practice. */
'use strict';
const { esc } = require('./kit.js'), CHARMS = require('../data/charms.js'), ROOMS = require('../data/rooms.js');
const DOOR = ['loupes', 'razor', 'beam'];      // the charms with a picture so far; all forty come with the night (DP-05)

function door(page, art, save, { onPick, onPractice }) {
  const first = !save.fights;
  const p = page.sheet(`<div class="dp-body">${first ? '<h1 class="dp-logo"><span>Deep</span> <span>Pocket</span></h1><p class="dp-lead">A patient came in with a 7 mm gum pocket, and a grumpy germ has moved into it. Send Timmy down with a headlamp and a warm scarf to clear it out.</p>'
    : `<h1 class="dp-h">Patient ${save.level}</h1><p class="dp-lead">Another deep pocket${save.level > 1 ? ', and this one is tougher' : ''}.${save.rooms.length ? ` Your practice helps: ${esc(save.rooms.map(r => ROOMS[r].name.toLowerCase()).join(', '))}.` : ''}</p>`}
    <h2 class="dp-stem dp-ask">Pick one thing to bring</h2><div class="dp-cards3">${DOOR.map(k => [k, CHARMS[k]]).map(([k, r]) => `<button type="button" class="dp-big" data-charm="${k}"><div class="dp-pic"><img src="${art[k]}" alt=""></div><div><b>${esc(r.name)}</b><span>${esc(r.text)}</span></div></button>`).join('')}</div></div>${save.wins || save.money ? '<button type="button" class="dp-plain" id="dp-toPrac">Back to the practice</button>' : ''}`, first ? 'Deep Pocket' : 'Next patient');
  p.querySelectorAll('[data-charm]').forEach(b => { b.onclick = () => onPick(b.dataset.charm); }); if (page.$('toPrac')) page.$('toPrac').onclick = onPractice;
}

/* a fight was left in the middle */
function resume(page, { fight, given }, { onCarry, onEnd }) {
  const foe = fight.foes[0]; page.sheet(`<div class="dp-body"><h2>Timmy is right where you left him</h2><p class="dp-lead">Turn ${fight.turn} against ${esc(foe.name)}. Timmy has ${fight.hp} of ${fight.max} health, and it has ${foe.hp} of ${foe.max}.${given ? ` You’ve earned $${given} so far.` : ''}</p></div>
    <div class="dp-foot"><button type="button" class="dp-go" id="dp-carry">Carry on</button><button type="button" class="dp-plain" id="dp-give">End this fight</button></div>`, 'Welcome back');
  page.$('carry').onclick = onCarry;
  page.$('give').onclick = e => { const b = e.currentTarget; if (b.dataset.sure) return onEnd(); b.dataset.sure = 1; b.textContent = 'Tap again to end it. You keep what you’ve earned.'; };
}

/* missed: the questions missed in this fight; their cues are the hub's own */
function pay(page, sound, { S, lines, total, missed, to, onDone }) {
  const win = S.over === 'win', cues = missed.filter(q => q.cue);
  page.sheet(`<div class="dp-body"><h2>${win ? 'The gums feel better' : 'Timmy needs a nap'}</h2><p class="dp-lead">${win ? `Cleared in ${S.turn} ${S.turn === 1 ? 'turn' : 'turns'} with ${S.hp} health left. Biggest hit: ${S.biggest}.` : `It had ${S.foes[0].hp} health left. You keep everything your answers earned.`}</p>
    <div class="dp-pay">${lines.map(l => `<div><span>${esc(l[0])}</span><span>$${l[1]}</span></div>`).join('')}<div class="dp-sum"><span>Earned</span><span id="dp-sum" aria-label="$${total}">$0</span></div></div>
    ${cues.length ? `<div class="dp-miss"><b>Worth remembering</b>${cues.map(q => `<p>${esc(q.cue)}</p>`).join('')}</div>` : ''}</div><div class="dp-foot"><button type="button" class="dp-go" id="dp-on">${esc(to)}</button></div>`, win ? 'Pocket cleared' : 'The end of the fight');
  page.$('on').onclick = onDone;
  const el = page.$('sum'); let n = 0;
  (function go() { if (!el.isConnected) return; const k = Math.min(1, ++n / 16); el.textContent = '$' + Math.round(total * k); if (n % 2) sound.play('coin', n >> 1); if (k < 1) setTimeout(go, 45); })();
}

function practice(page, art, save, { onBuild, onNext, onErase }) {
  const all = Object.keys(ROOMS).every(k => save.rooms.includes(k)), can = Object.keys(ROOMS).some(k => !save.rooms.includes(k) && save.money >= ROOMS[k].cost);
  const line = all ? 'Every room so far is built. More are on the way.' : save.rooms.length ? 'Word is getting around. What’s next?' : can ? 'One chair, one cat, and a lot of snow. You can afford your first room.' : 'One chair, one cat, and a lot of snow. Clear a pocket to afford your first room.';
  const p = page.sheet(`<div class="dp-body"><div class="dp-money"><h2>Your practice</h2><strong>$${save.money}</strong></div><p class="dp-lead">${line}</p>
    <div class="dp-cards3">${Object.entries(ROOMS).map(([k, r]) => { const b = save.rooms.includes(k), ok = save.money >= r.cost; return `<button type="button" class="dp-big ${b ? 'dp-built' : ok ? '' : 'dp-poor'}" data-room="${k}" ${b || !ok ? 'disabled' : ''}><div class="dp-pic dp-room"><img src="${art[k]}" alt=""></div><div><b>${esc(r.name)}</b><span>${esc(r.text)}</span></div><div class="dp-price">${b ? 'Built' : '$' + r.cost}</div></button>`; }).join('')}</div></div>
    <div class="dp-foot"><button type="button" class="dp-go" id="dp-next">See patient ${save.level}</button><button type="button" class="dp-plain" id="dp-erase">Start over from nothing</button></div>`, 'Your practice');
  p.querySelectorAll('[data-room]').forEach(b => { b.onclick = () => onBuild(b.dataset.room); }); page.$('next').onclick = onNext;
  page.$('erase').onclick = e => { const b = e.currentTarget; if (b.dataset.sure) return onErase(); b.dataset.sure = 1; b.textContent = 'Tap again to erase your money and rooms. Your answers stay.'; };
}
module.exports = { door, resume, pay, practice };
