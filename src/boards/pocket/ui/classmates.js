/* The only entrance is through town.named. Door keys stay in closures, never in the DOM or save.
   Each new sheet retires the previous one's requests, including a slow trip to a clinic. */
'use strict';
const server = require('../server.js'), clinic = require('../rules/clinic.js'), { pic, esc, count } = require('./kit.js');
const gifts = [
  ['duck','Rubber duck'], ['mittens','Warm mittens'], ['mints','Mint tin'], ['papercrown','Paper crown'],
  ['owl','Night owl'], ['thermos','Hot cocoa'], ['lunchbox','Picnic lunch'], ['kazoo','Kazoo'],
  ['gum','Bubble gum'], ['stars','Gold stars'], ['pocketmirror','Tiny mirror'], ['floss','Mint floss'],
];
const note = text => '<p class="dp-lead">' + text + '</p>';
module.exports = function classmates(g) {
  const { page, sound, save, sync, world: W } = g, $ = page.$, me = server.who();
  let turn = 0, town, mail, week, boss;
  const live = t => turn === t && g.on() && server.who() === me;
  const ask = (fn, args = {}) => server.ask(fn, { p_visitor: me, ...args });
  const button = (id, text, cls = 'dp-go') => `<button type="button" class="${cls}" id="dp-${id}">${text}</button>`;
  function sheet(title, body, back = g.home, label = 'Home') {
    turn++; g.to('class'); W.wide(false);
    const p = page.sheet(`<div class="dp-body dp-town"><h2>${title}</h2>${body}</div><div class="dp-foot">${button('return', label, 'dp-plain')}</div>`, title);
    $('return').onclick = back;
    return p;
  }
  function wait(text) { sheet('Classmates', note(text)); return turn; }
  function failed(message = 'The line to town is down. Your practice is still open.') {
    sheet('Classmates', note(message) + button('retry', 'Try again'));
    $('retry').onclick = open;
  }
  async function open() {
    const t = wait('Looking out the window…');
    const result = await ask('get_game_town');
    if (!live(t)) return;
    town = result; if (!town?.ok) return failed();
    if (!town.named) {
      sheet('Classmates', note('Choose a leaderboard name to open your clinic to visits. Classmates can see your rooms, decorations and weekly score. Gifts have no messages.') + button('name', 'Choose a name') + button('retry', 'Check again', 'dp-plain'));
      $('name').onclick = () => window.shEditName ? window.shEditName() : page.shout('Choose a name in Class stats.', '');
      $('retry').onclick = open;
      return;
    }
    const data = await Promise.all(['get_game_gifts','get_game_week','get_game_boss'].map(fn => ask(fn)));
    if (!live(t)) return;
    [mail, week, boss] = data; if (week?.ok) stamps(week);
    if (boss?.ok) g.statues(boss);
    menu();
  }
  function stamps(w) { if (w.stamps) { save.mark('stamps', w.stamps); sync.soon(); g.goals.came(); } }
  function menu() {
    const row = (id, icon, name, text) => button(id, `<div class="dp-pic">${pic(icon)}</div><div><b>${name}</b><span>${text}</span></div>`, 'dp-big');
    const b = boss?.boss, w = week?.week, a = town.tonight, gift = mail?.gifts?.[0];
    sheet('Classmates', note(a ? count(a, 'classmate') + (a === 1 ? ' is' : ' are') + ' down there tonight.' : 'You’re the first one here tonight.') +
      '<div class="dp-cards3">' +
      row('round', 'appointment', 'Weekly challenge', w ? week.you?.done ? 'Stamped · ' + week.you.pct + '% right' : g.patient(w) + ' · ' + count(w.n,'question') : 'Check the schedule') +
      row('giant', 'boss', 'Class boss', b ? b.statue ? 'You earned a statue!' : b.fell_at ? 'The class won!' : (b.hp - b.hits).toLocaleString('en-US') + ' health left' : 'Look at the edge of town') +
      row('doors', 'living', 'Visit a clinic', count(town.doors.length, 'open door')) +
      row('mail', gift ? gifts[gift.gift - 1][0] : 'lunchbox', 'Your doorstep', gift ? esc(gifts[gift.gift - 1][1] + ' from ' + gift.name) : 'Look for gifts') + '</div>');
    $('doors').onclick = () => doors(false); $('mail').onclick = () => doors(true);
    $('round').onclick = () => weekly(); $('giant').onclick = () => boss?.ok ? g.boss(boss, sheet, menu) : failed();
  }
  function doors(inbox) {
    if (inbox && !mail?.ok) return failed();
    const l = inbox ? mail.gifts : town.doors;
    const p = sheet(inbox ? 'Your doorstep' : 'Visit a clinic', note(inbox ? l.length ? 'Gifts stay here for 90 days. Pick one to visit.' : 'No gifts here yet.' : l.length ? 'Look around and leave a gift. One per person each day.' : 'No other clinics are open yet.') +
      '<div class="dp-cards3">' + l.map((x, i) => {
        const [icon, label] = inbox ? gifts[x.gift - 1] : ['living','Visit'];
        return button('door' + i, `<div class="dp-pic">${pic(icon)}</div><div><b>${esc(x.name)}</b><span>${label}${inbox ? ' · ' + esc(x.d) : ''}</span></div>`, 'dp-big');
      }).join('') + '</div>', menu, 'Classmates');
    p.querySelectorAll('.dp-big').forEach((el,i) => { el.onclick = () => visit(l[i].visit); });
  }
  async function visit(key) {
    const t = wait('Walking over…');
    const [door, sets] = await Promise.all([server.ask('get_game_clinic', { p_key: key }), Promise.all([W.decor(), W.rooms(), W.people()]).then(x => x[0], () => null)]);
    if (!live(t)) return;
    if (!door?.ok || !sets) return failed('That clinic couldn’t open. Try another door.');
    const c = clinic.visit(door.clinic, sets);
    W.showRooms(c.levels, { staff: c.staff, friends: [], ticks: save.has('home4') }); W.dress(c.dress); W.things(c.list); W.wide(true); W.rest(); sound.play('door');
    const back = () => { g.stand(); W.rest(); menu(); };
    function look(text) {
      turn++; W.wide(true);
      g.to('visit');
      page.home({ day: '', money: 0 }, [
        { id: 'gift', name: text || 'Leave a gift', more: door.name + '’s clinic', go: choose },
        { id: 'townBack', name: 'Classmates', more: 'Back to town', go: back },
      ]);
      $('now').hidden = true; $('gift').disabled = !!text; g.look();
    }
    function choose() {
      const p = sheet('Leave a gift', note('For ' + esc(door.name) + ' · Pick one for today.') + '<div class="dp-gifts">' + gifts.map(([k,v], i) => button('gift' + i, pic(k) + v, 'dp-choice')).join('') + '</div>', () => look(), 'Keep looking');
      p.querySelectorAll('.dp-choice').forEach((el,i) => { el.onclick = async () => {
        const t = wait('Setting it on the doorstep…');
        const r = await ask('leave_game_gift', { p_key: key, p_gift: i + 1 });
        if (!live(t)) return;
        if (!r?.ok) { look(); return page.shout('Couldn’t confirm the gift. Try again.', ''); }
        sound.play('built'); look(r.left ? gifts[i][1] + ' delivered!' : 'Already sent one today');
      }; });
    }
    look();
  }
  function weekly(message = '') {
    if (!week?.ok) return failed();
    const { week: w, you, board } = week;
    if (!w || !w.n) return sheet('Weekly challenge', note('No set this week. Check back Monday.'), menu, 'Classmates');
    const done = you?.done;
    sheet('Weekly challenge', g.ticket(w) + note('Monday through Sunday · Central time. Your first answer to each question counts, even in the bank. Ties go to whoever best matched “I’m sure” to being right.') +
      (message ? note(esc(message)) : '') +
      (done ? note(`<b>Stamped! ${you.right} of ${you.of} right · ${you.pct}%</b>`) : button('startWeek', you ? 'Continue challenge' : 'Start challenge')) +
      note(count(week.stamps, 'stamp') + ' · ' + count(w.people, 'player')) +
      board.map(x => `<div class="dp-score"><b>#${x.rank}</b><span>${esc(x.name)}${x.me ? ' (you)' : ''}</span><b>${x.pct}%</b></div>`).join(''), menu, 'Classmates');
    if (!done) $('startWeek').onclick = async () => {
      const t = wait('Getting the path ready…');
      const r = await ask(you ? 'get_game_week' : 'start_game_week');
      if (!live(t)) return;
      if (!r?.ok || !r.you || r.week.week !== w.week) return failed('The week may have changed. Check again.');
      week = r;
      if (r.you.done) { stamps(r); return weekly(); }
      g.play(r, finish, weekly);
    };
  }
  async function finish(score, replay) {
    const t = wait('Checking your answers…'), w = week.week.week;
    const r = await ask('finish_game_week', { p_week: w, p_sure: score });
    if (!live(t)) return;
    if (!r?.ok) {
      const left = r?.error === 'left';
      sheet('Weekly challenge', note(left ? count(r.left, 'answer') + ' still on the way. Let the hub sync, then check again. If one never arrives, go through the set again. First answers still count.' : 'The score hasn’t come back yet.') + button('check', 'Check again') + (left ? button('replay', 'Go through again', 'dp-plain') : ''), menu, 'Classmates');
      $('check').onclick = () => finish(score, replay);
      if (left) $('replay').onclick = replay;
      return;
    }
    window.shBoardsRewards?.();
    const fresh = await ask('get_game_week');
    if (!live(t)) return;
    week = fresh?.week?.week === w && fresh.you?.done ? fresh : { ...week, stamps: week.stamps + 1, you: { ...r, done: true } };
    stamps(week); sound.play('built'); weekly();
  }
  return open;
};
