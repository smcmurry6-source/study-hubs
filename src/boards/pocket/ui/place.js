/* Putting things where you like in the practice: pick one up, turn it, put it down, by hand or by key. The rules are rules/place.js, the picture is world/clinic.js; this keeps the save
   and the two of them together, and draws the bar at the bottom. Nothing is saved until it's put down. main.js hands it what it has:
     { page, save, sync, sound, world(), phase(), to(phase), leave(from), shop() }. from: the catalog, when that's where it was started from */
'use strict';
const P = require('../rules/place.js'), THINGS = require('../data/things.js'), ROOMS = require('../data/rooms.js'), { esc, icon } = require('./kit.js');
const DIR = { arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, -1], arrowdown: [0, 1] }, room = id => id === 'yard' ? 'Front yard' : ROOMS[id].name;
module.exports = function placing(g) {
  const { page, save, sync, sound } = g, { $ } = page; let list = [], hand = null, from = null, roll = null, off = [0, 0];
  const counts = () => P.counts(save), here = t => ({ kind: t.kind, metal: t.metal, side: t.spot.side, turn: t.spot.turn, at: P.at(t.spot, t.kind) }), by = id => list.find(t => t.id === id), name = t => THINGS[t.kind].name, on = () => g.phase() === 'place', all = t => P.open(list, t.id, save.levels, t.turn);
  /* where everything is now, from the save. Every time the practice is shown */
  function refresh() { list = P.settle(counts(), save.levels, save.things).map(t => ({ ...t, metal: P.metal(save, t.kind) })); if (hand && !by(hand.id)) hand = null; g.world().things(list); g.world().dress(Object.fromEntries(Object.keys(ROOMS).map(r => [r, { paper: save.wears('paper', r), floor: save.wears('floor', r) }]))); }
  const any = () => list.length > 0 && g.world().here('people') && (!Object.keys(save.goods).length || g.world().here('decor'));
  const pic = kind => { const [n, a] = THINGS[kind].art, W = g.world(), m = P.metal(save, kind), s = W.sprite(n); return s ? `<img src="${W.still(n, a ? s.a[a][0] : 0, { amb: m !== undefined ? .12 : THINGS[kind].needs ? .3 : .5, ...(THINGS[kind].pal ? { map: W.tint(THINGS[kind].pal), tag: kind } : m ? { map: m, tag: m.join() } : {}) })}" alt="">` : ''; };
  /* ---------- the bar ---------- */
  function bar(html, label) { const b = $('place'); b.innerHTML = html; b.setAttribute('aria-label', label); b.hidden = false; page.layout(); return b; }
  /* at: the thing whose button gets the focus */
  function tray(at) {
    const boxed = Object.keys(THINGS).map(k => list.filter(t => t.kind === k && !t.spot)).filter(l => l.length), out = list.filter(t => t.spot), one = (t, where) => `<button type="button" class="dp-plain" data-thing="${t.id}"><span aria-hidden="true">${pic(t.kind)}</span><b>${name(t)}</b><small>${esc(where)}</small></button>`;
    const b = bar(`<p>Tap something to pick it up.</p><div class="dp-tray"><button type="button" class="dp-plain" id="dp-catalog"><span aria-hidden="true">${icon('bag')}</span><b>Catalog</b><small>Buy more</small></button>${boxed.map(l => one(l[0], `${l.length} in the box`)).join('')}${out.map(t => one(t, room(t.spot.room))).join('')}</div><button type="button" class="dp-go" id="dp-placed">${from ? 'Back to the catalog' : 'Done'}</button>`, 'Your things'); $('catalog').onclick = () => { if (on() && !hand) { sound.play('page'); g.shop(from); } };
    b.querySelectorAll('[data-thing]').forEach(x => { x.onclick = () => { if (on() && !hand) pick(x.dataset.thing); }; }); $('placed').onclick = done1;
    const f = at && (b.querySelector(`[data-thing="${at}"]`) || b.querySelector('[data-thing]')); if (f) { f.focus({ preventScroll: true }); f.scrollIntoView({ block: 'nearest', inline: 'center' }); }
  }
  const done1 = () => { if (on()) { sound.play('tap'); g.leave(from); } };
  /* ---------- a wallpaper or a floor: which rooms wear it ---------- */
  const fit = r => save.levels[r] && P.skin(r)[roll.part === 'paper' ? 0 : 1];
  function rolls(at) {
    const b = bar(`<p><b>${esc(roll.name)}</b> Pick its rooms. Tap again to take it off.</p><div class="dp-tray">${Object.keys(ROOMS).filter(fit).map(r => `<button type="button" class="dp-plain" data-wear="${r}" aria-pressed="${save.wears(roll.part, r) === roll.id}"><b>${esc(ROOMS[r].name)}</b></button>`).join('')}</div><button type="button" class="dp-go" id="dp-placed">Back to the catalog</button>`, roll.name);
    b.querySelectorAll('[data-wear]').forEach(x => { x.onclick = () => wear(x.dataset.wear); }); $('placed').onclick = done1; const f = b.querySelector(at ? `[data-wear="${at}"]` : 'button'); if (f) { f.focus({ preventScroll: true }); f.scrollIntoView({ block: 'nearest', inline: 'center' }); }
  }
  function wear(r) { if (!on() || !roll || !fit(r)) return; const off = save.wears(roll.part, r) === roll.id; save.dress(roll.part, r, off ? '' : roll.id); sync.soon(); sound.play(off ? 'page' : 'set'); refresh(); g.world().closer(P.middle(r), 1.7); rolls(r); page.say(`${roll.name}: ${off ? 'off' : 'on'}, ${ROOMS[r].name}.`); }
  function held() {
    const b = bar(`<p><b>${name(hand)}</b> <span id="dp-placeAt"></span></p><div class="dp-hold"><button type="button" class="dp-go" id="dp-put">Put down</button>${THINGS[hand.kind].turns > 1 ? '<button type="button" class="dp-plain" id="dp-turn">Turn</button>' : ''}${hand.was ? '<button type="button" class="dp-plain" id="dp-stow">In the box</button>' : ''}<button type="button" class="dp-plain" id="dp-undo">${hand.was ? 'Cancel' : 'Leave in the box'}</button></div>`, `${name(hand)}, in your hand`);
    for (const [id, f] of [['put', put], ['turn', turn], ['stow', stow], ['undo', undo]]) if ($(id)) $(id).onclick = () => { if (on() && hand) f(); }; b.querySelector('#dp-put').focus({ preventScroll: true }); where();
  }
  const where = () => { $('placeAt').textContent = room(hand.spot.room); };
  /* the same in words: which square of the room it's over */
  const tell = () => { const { side, c, r } = hand.spot; page.say(`${name(hand)}: ${room(hand.spot.room)}, ${side === 'f' || side === 'r' ? `row ${r + 1}, square ${c + 1}` : `${side === 'l' ? 'left' : 'back'} wall, ${r ? 'high' : 'low'}, square ${c + 1}`}.`); };
  /* ---------- in your hand ---------- */
  function show(follow) { const at = P.at(hand.spot, hand.kind); g.world().hold({ id: hand.id, kind: hand.kind, metal: hand.metal, side: hand.spot.side, turn: hand.turn, at, dots: hand.all.map(s => P.at(s, hand.kind)) }); if (follow) g.world().keep(at); }
  function start() { hand = roll = from = null; refresh(); g.to('place'); tray(); const f = $('place').querySelector('button'); if (f) f.focus({ preventScroll: true }); page.say('Your things. Pick one up to move it.'); }
  function pick(id) {
    const t = by(id), W = g.world(); if (!t) return; hand = { id, kind: t.kind, metal: t.metal, turn: t.spot ? t.spot.turn : 0, was: t.spot }; hand.all = all(hand);
    if (!hand.all.length) { hand = null; page.say('There’s no room left for it.'); page.shout('No room left for it'); return; }
    hand.spot = t.spot || hand.all[W.middle(hand.all.map(s => P.at(s, t.kind)))]; sound.play('pick'); W.closer(P.at(hand.spot, hand.kind)); show(); held(); tell();
  }
  function over(s) { if (!hand || P.same(s, hand.spot)) return false; const r = hand.spot.room; hand.spot = s; sound.play('tap'); if (r !== s.room) where(); return true; }
  const near = (x, y) => { const i = g.world().near(hand.all.map(s => P.at(s, hand.kind)), x, y); return hand.all[i.i]; };
  function turn() { if (THINGS[hand.kind].turns < 2) return; const n = { ...hand, turn: (hand.turn + 1) % THINGS[hand.kind].turns }, open = all(n); if (!open.length) return; hand.turn = n.turn; hand.all = open; const s = { ...hand.spot, turn: n.turn }; hand.spot = open.find(p => P.same(p, s)) || open[g.world().nearest(open.map(p => P.at(p, hand.kind)), P.at(hand.spot, hand.kind))]; sound.play('page'); where(); show(); page.say('Turned.'); }
  /* the ones nobody has touched stay where they stand from now on, so moving one never moves another */
  const pins = () => Object.fromEntries(list.filter(t => !t.own && t.spot && t.id !== hand.id).map(t => [t.id, P.pack(t.spot)]));
  function done(v, words) { const { id } = hand; if (v) { save.place(id, v, pins()); sync.soon(); } hand = null; g.world().hold(null); refresh(); tray(id); page.say(words); }
  function put() { const same = hand.was && P.same(hand.was, hand.spot), n = name(hand), r = room(hand.spot.room); sound.play('set'); g.world().land(hand.id); done(same ? null : P.pack(hand.spot), `${n} put down. ${r}.`); }
  function stow() { sound.play('page'); done('box', `${name(hand)} put in the box.`); }
  function undo() { sound.play('tap'); done(null, `${name(hand)} put back.`); }
  return { pic,
    refresh, any, start,
    /* from the catalog: one that was just bought, in your hand at once; or a wallpaper or a floor, { part, id, name } */
    take(id, set) { hand = roll = null; from = set; refresh(); g.to('place'); tray(id); pick(id); }, rolls(r, set) { hand = null; roll = r; from = set; refresh(); g.to('place'); rolls(); },
    get holding() { return !!hand; }, get list() { return list; }, get hand() { return hand; },
    /* the save changed under it: another device moved something, or built a room */
    again() { if (roll) { refresh(); return rolls(); } const id = hand && hand.id; const f = document.activeElement; refresh(); if (!id || !hand) return tray(id || f && f.dataset.thing); hand.was = by(id).spot; hand.all = all(hand); const i = hand.all.findIndex(s => P.same(s, hand.spot)); if (i < 0) { if (!hand.all.length) return undo(); hand.spot = hand.all[g.world().nearest(hand.all.map(s => P.at(s, hand.kind)), P.at(hand.spot, hand.kind))]; } where(); show(); },
    /* a tap in the picture: what's there, or where it goes */
    tap(x, y) { if (roll) { const r = g.world().spot(x, y); if (r) wear(r); return; } if (hand) { if (over(near(x, y))) { show(); tell(); } return; } const l = list.filter(t => t.spot), i = g.world().hit(l.map(here), x, y); if (i.i >= 0 && i.far < 22) pick(l[i.i].id); },
    /* a finger on it: it comes along */
    grab(x, y) { if (!hand || g.world().hit([{ ...here(hand), turn: hand.turn }], x, y).far > 26) return false; const [a, b] = g.world().onPage(P.at(hand.spot, hand.kind)); off = [x - a, y - b]; return true; }, drag(x, y) { if (hand && over(near(x - off[0], y - off[1]))) { show(); tell(); } },
    key(k) {
      if (k === 'escape') { if (hand) undo(); else return false; return true; } if (!hand) return false; if (DIR[k]) { if (over(P.step(hand.all, hand.spot, hand.kind, DIR[k]))) { show(true); tell(); } return true; }
      if (k === 'r') turn(); else if ((k === 'delete' || k === 'backspace') && hand.was) stow(); else return false; return true;
    },
    leave() { roll = null; if (hand) { hand = null; g.world().hold(null); } },
  };
};
