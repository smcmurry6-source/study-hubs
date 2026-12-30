/* Build's first side: every room, what it costs and what it would do next. The other two are ui/decorate.js and chat.js's (docs/boards/game/CLINIC.md) */
'use strict';
const { esc } = require('./kit.js'), { tabs } = require('./tabs.js'), { foot, plain, lesson, twice, each } = require('./screens.js'), ROOMS = require('../data/rooms.js');
/* what can be built, then what can be made better. art(id, level): its picture; text: the lesson, the first time; at: the room that was tapped to get here */
function rooms(page, art, save, { text, at, onBuild, onErase, onDecor, onPeople, onBack }) {
  const on = save.levels, ids = Object.keys(ROOMS), fresh = ids.filter(k => !on[k]), more = ids.filter(k => on[k] && on[k] < 3), done = ids.filter(k => on[k] > 2), can = [...fresh, ...more].some(k => save.money >= save.next(k).cost);
  const line = !fresh.length && !more.length ? 'Every room, as good as it gets. People come from three towns over.' : !fresh.length ? 'Every room is open. They could all be better.' : save.rooms.length ? 'Word is getting around. What’s next?' : can ? 'One chair, one cat, and room on the lawn for twelve more. You can afford your first one.' : 'One chair, one cat, and room on the lawn for twelve more. Clear a pocket to afford your first one.';
  const one = k => { const n = save.next(k), l = on[k] || 0, ok = n && save.money >= n.cost; return `<button type="button" class="dp-big ${!n ? 'dp-built' : ok ? '' : 'dp-poor'}" data-room="${k}" ${ok ? '' : 'disabled'}><div class="dp-pic dp-room"><img src="${art(k, n ? n.to : 3)}" alt=""></div><div><b>${esc(ROOMS[k].name)}</b>${n && l ? `<em>Level ${n.to}</em>` : ''}<span>${esc(ROOMS[k].text[n ? n.to - 1 : 2])}</span></div><div class="dp-price">${n ? '$' + n.cost.toLocaleString('en-US') : 'Finished'}</div></button>`; };
  const part = (t, l) => l.length ? `${t ? `<h3>${t}</h3>` : ''}<div class="dp-cards3">${l.map(one).join('')}</div>` : '';
  const p = page.sheet(`<div class="dp-body"><div class="dp-money"><h2>Build</h2><strong>$${save.money.toLocaleString('en-US')}</strong></div>${tabs(0)}<p class="dp-lead">${line}</p>${lesson(text)}
    ${part('', fresh)}${part('Make one better', more)}${part('Finished', done)}<div class="dp-foot dp-inline">${plain('erase', 'Start over from nothing')}</div></div>
    ${foot(plain('toPrac', 'Back to the practice'))}`, 'Build');
  each(p, 'room', k => onBuild(k, save.next(k).to)); page.$('toPrac').onclick = onBack; page.$('side1').onclick = onDecor; page.$('side2').onclick = onPeople; twice(page.$('erase'), 'Click again to erase your money, rooms and finds. Your answers stay.', onErase);
  const b = at && p.querySelector(`[data-room="${at}"]`); if (b) { b.scrollIntoView({ block: 'center' }); if (!b.disabled) b.focus({ preventScroll: true }); }
}
module.exports = rooms;
