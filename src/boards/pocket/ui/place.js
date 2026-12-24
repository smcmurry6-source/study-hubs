/* Putting things where you like in the practice: pick one up, turn it, put it down, by hand or by key. The rules are rules/place.js, the picture is world/clinic.js; this keeps the save
   and the two of them together, and draws the bar at the bottom. Nothing is saved until it's put down. main.js hands it what it has:
     { page, save, sync, sound, world(), phase(), to(phase), leave() } */
'use strict';
const P = require('../rules/place.js'), THINGS = require('../data/things.js'), ROOMS = require('../data/rooms.js'), { esc } = require('./kit.js');
const DIR = { arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, -1], arrowdown: [0, 1] }, room = id => id === 'yard' ? 'Front yard' : ROOMS[id].name;
module.exports = function placing(g) {
  const { page, save, sync, sound } = g, { $ } = page; let list = [], hand = null;
  const counts = () => Object.fromEntries(Object.keys(THINGS).map(k => [k, save.far('thanks:' + k)])), by = id => list.find(t => t.id === id), name = t => THINGS[t.kind].name, on = () => g.phase() === 'place', all = t => P.open(list, t.id, save.levels, t.turn);
  /* where everything is now, from the save. Every time the practice is shown */
  function refresh() { list = P.settle(counts(), save.levels, save.things); if (hand && !by(hand.id)) hand = null; g.world().things(list); }
  const any = () => list.length > 0 && g.world().here('people');
  const pic = kind => { const [n, a] = THINGS[kind].art, W = g.world(), s = W.sprite(n); return s ? `<img src="${W.still(n, s.a[a][0], { amb: .5 })}" alt="">` : ''; };
  /* ---------- the bar ---------- */
  function bar(html, label) { const b = $('place'); b.innerHTML = html; b.setAttribute('aria-label', label); b.hidden = false; page.layout(); return b; }
  /* at: the thing whose button gets the focus */
  function tray(at) {
    const boxed = Object.keys(THINGS).map(k => list.filter(t => t.kind === k && !t.spot)).filter(l => l.length), out = list.filter(t => t.spot), one = (t, where) => `<button type="button" class="dp-plain" data-thing="${t.id}"><span aria-hidden="true">${pic(t.kind)}</span><b>${name(t)}</b><small>${esc(where)}</small></button>`;
    const b = bar(`<p>Tap something to pick it up.</p><div class="dp-tray">${boxed.map(l => one(l[0], `${l.length} in the box`)).join('')}${out.map(t => one(t, room(t.spot.room))).join('')}</div><button type="button" class="dp-go" id="dp-placed">Done</button>`, 'Your things');
    b.querySelectorAll('[data-thing]').forEach(x => { x.onclick = () => { if (on() && !hand) pick(x.dataset.thing); }; }); $('placed').onclick = () => { if (on()) { sound.play('tap'); g.leave(); } };
    const f = at && (b.querySelector(`[data-thing="${at}"]`) || b.querySelector('[data-thing]')); if (f) { f.focus({ preventScroll: true }); f.scrollIntoView({ block: 'nearest', inline: 'center' }); }
  }
  function held() {
    const b = bar(`<p><b>${name(hand)}</b> <span id="dp-placeAt"></span></p><div class="dp-hold"><button type="button" class="dp-go" id="dp-put">Put down</button><button type="button" class="dp-plain" id="dp-turn">Turn</button>${hand.was ? '<button type="button" class="dp-plain" id="dp-stow">In the box</button>' : ''}<button type="button" class="dp-plain" id="dp-undo">Cancel</button></div>`, `${name(hand)}, in your hand`);
    for (const [id, f] of [['put', put], ['turn', turn], ['stow', stow], ['undo', undo]]) if ($(id)) $(id).onclick = () => { if (on() && hand) f(); }; b.querySelector('#dp-put').focus({ preventScroll: true }); where();
  }
  const where = () => { $('placeAt').textContent = room(hand.spot.room); };
  /* the same in words: which square of the room it's over */
  const tell = () => { const { side, c, r } = hand.spot; page.say(`${name(hand)}: ${room(hand.spot.room)}, ${side === 'f' ? `row ${r + 1}, square ${c + 1}` : `${side === 'l' ? 'left' : 'back'} wall, ${r ? 'high' : 'low'}, square ${c + 1}`}.`); };
  /* ---------- in your hand ---------- */
  function show(follow) { const at = P.at(hand.spot, hand.kind); g.world().hold({ id: hand.id, kind: hand.kind, side: hand.spot.side, turn: hand.turn, at, dots: hand.all.map(s => P.at(s, hand.kind)) }); if (follow) g.world().keep(at); }
  function start() { hand = null; refresh(); g.to('place'); tray(); const f = $('place').querySelector('button'); if (f) f.focus({ preventScroll: true }); page.say('Your things. Pick one up to move it.'); }
  function pick(id) {
    const t = by(id), W = g.world(); if (!t) return; hand = { id, kind: t.kind, turn: t.spot ? t.spot.turn : 0, was: t.spot }; hand.all = all(hand);
    if (!hand.all.length) { hand = null; page.say('There’s no room left for it.'); page.shout('No room left for it'); return; }
    hand.spot = t.spot || hand.all[W.middle(hand.all.map(s => P.at(s, t.kind)))]; sound.play('pick'); W.closer(P.at(hand.spot, hand.kind)); show(); held(); tell();
  }
  function over(s) { if (!hand || P.same(s, hand.spot)) return false; const r = hand.spot.room; hand.spot = s; sound.play('tap'); if (r !== s.room) where(); return true; }
  const near = (x, y) => { const i = g.world().near(hand.all.map(s => P.at(s, hand.kind)), x, y); return hand.all[i.i]; };
  function turn() { const n = { ...hand, turn: (hand.turn + 1) % THINGS[hand.kind].turns }, open = all(n); if (!open.length) return; hand.turn = n.turn; hand.all = open; const s = { ...hand.spot, turn: n.turn }; hand.spot = open.find(p => P.same(p, s)) || open[g.world().nearest(open.map(p => P.at(p, hand.kind)), P.at(hand.spot, hand.kind))]; sound.play('page'); where(); show(); page.say('Turned.'); }
  /* the ones nobody has touched stay where they stand from now on, so moving one never moves another */
  const pins = () => Object.fromEntries(list.filter(t => !t.own && t.spot && t.id !== hand.id).map(t => [t.id, P.pack(t.spot)]));
  function done(v, words) { const { id } = hand; if (v) { save.place(id, v, pins()); sync.soon(); } hand = null; g.world().hold(null); refresh(); tray(id); page.say(words); }
  function put() { const same = hand.was && P.same(hand.was, hand.spot), n = name(hand), r = room(hand.spot.room); sound.play('set'); g.world().land(hand.id); done(same ? null : P.pack(hand.spot), `${n} put down. ${r}.`); }
  function stow() { sound.play('page'); done('box', `${name(hand)} put in the box.`); }
  function undo() { sound.play('tap'); done(null, `${name(hand)} put back.`); }
  return {
    refresh, any, start, get holding() { return !!hand; }, get list() { return list; }, get hand() { return hand; },
    /* the save changed under it: another device moved something, or built a room */
    again() { const id = hand && hand.id; const f = document.activeElement; refresh(); if (!id || !hand) return tray(id || f && f.dataset.thing); hand.was = by(id).spot; hand.all = all(hand); const i = hand.all.findIndex(s => P.same(s, hand.spot)); if (i < 0) { if (!hand.all.length) return undo(); hand.spot = hand.all[g.world().nearest(hand.all.map(s => P.at(s, hand.kind)), P.at(hand.spot, hand.kind))]; } where(); show(); },
    /* a tap in the picture: what's there, or where it goes */
    tap(x, y) { if (hand) { if (over(near(x, y))) { show(); tell(); } return; } const l = list.filter(t => t.spot), i = g.world().near(l.map(t => P.at(t.spot, t.kind)), x, y); if (i.i >= 0 && i.far < 34) pick(l[i.i].id); },
    /* a finger on it: it comes along */
    grab: (x, y) => !!hand && g.world().near([P.at(hand.spot, hand.kind)], x, y).far < 38, drag(x, y) { if (hand && over(near(x, y))) { show(); tell(); } },
    key(k) {
      if (k === 'escape') { if (hand) undo(); else return false; return true; } if (!hand) return false; if (DIR[k]) { if (over(P.step(hand.all, hand.spot, hand.kind, DIR[k]))) { show(true); tell(); } return true; }
      if (k === 'r') turn(); else if ((k === 'delete' || k === 'backspace') && hand.was) stow(); else return false; return true;
    },
    leave() { if (hand) { hand = null; g.world().hold(null); } },
  };
};
