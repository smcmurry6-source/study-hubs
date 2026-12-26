/* Acts out what the rules say happened: each event becomes a movement, a sound and a number, in order. The rules are always ahead;
   `show` is what's on the screen so far, and catches up when everything has been acted out. */
'use strict';
const F = require('./rules/fight.js'), GERM = require('./data/germs.js'), CHARMS = require('./data/charms.js'), { def } = require('./rules/verbs.js'), { FAMILIES } = require('./data/instruments.js');
/* the ones that say how a turn went; without any of them, drawing is the thing to show */
const SEEN = new Set(['attack', 'block', 'numb', 'dose', 'set', 'loose', 'heal', 'hurt']);

/* what a germ does about it, besides the words over its head */
const BACK = { 'got up again': 'rise', 'came back': 'rise', 'found it': 'found' };
/* what an instrument sounds like as it lands, by how it's used (burrow.js) */
const HIT = { scaler: 'scaler', drill: 'drill', bash: 'bash', beam: 'light', floss: 'floss', throw: 'numb' };

module.exports = function acting(page, W, sound) {
  let S = null, own = null, show = null, boss = false, live = false, chain = Promise.resolve(), waiting = 0;
  const shot = f => ({ hp: f.hp, tartar: f.tartar, dose: f.dose, numb: !!f.numb, rage: f.raged, loose: !!f.loose, gone: f.down });
  const last = i => !!S.over && show.foes.every((f, k) => k === i || f.gone), draw = () => { page.hud(show, S); show.foes.forEach((f, i) => { if (!f.gone) W.deep(i, f.hp / S.foes[i].max); }); if (S.region === 'echo') W.sprout(S.streak); feel(); }, at = (h, i) => W.foePos(h, i), play = (name, n, late, i) => sound.play(name, n, late, i === undefined ? 0 : Math.max(-.6, Math.min(.6, (W.foePos(1, i).x - 10) / 170))), aim = () => Math.max(0, S.foes.indexOf(F.aim(S)));
  /* what the music hears of it: hurt (until he's well over it), the last one nearly down, and a boss's last quarter */
  let low = false;
  function feel() { const up = show.foes.filter(f => !f.gone), sum = (l, k) => l.reduce((a, f) => a + f[k], 0), left = sum(up, 'hp'); low = show.hp > 0 && show.hp <= S.max * (low ? .45 : .3); sound.feel(low, !boss && up.length === 1 && left > 0 && left <= S.foes[show.foes.indexOf(up[0])].max * .35, boss && left > 0 && left <= sum(S.foes, 'max') / 4); }
  /* how each germ is, besides its health (habits.js wear), the lights in Echo Caverns (draw, above: how many right in a row), and the mushroom at Papilla Meadows: a stage a turn, then up, then a sit down. The Red Line's train goes, and stops, by the same count */
  const wear = fast => S.foes.forEach((f, i) => { const n = F.hook(S, f, 'wear'); if (n !== undefined && !f.down) W.seems(i, n, fast); });
  const TODO = ['block', 'heal', 'dose'], grow = (turn, at = turn % 3 || 3, fast) => { if (S.region === 'redline') return W.sprout(turn, fast); const o = S.region === 'papilla' && W.sprout(at, TODO[Math.ceil(turn / 3) % 3]); if (o && at === 2) page.popup(o, `Next turn: ${o.says}`, 'note'); return o; };
  function sync() { wear(); show.foes = S.foes.map(shot); Object.assign(show, { hp: S.hp, block: S.block, at: aim(), sets: S.sets.map(def) }); W.aim(show.at); draw(); if (live && !S.over) intents(); }
  function intents() {
    page.intents(S.foes.map((f, i) => {
      if (f.down || (show.foes[i] || {}).gone) return null; const n = F.sees(S, i);
      return { name: f.name, calm: !!f.numb, moves: n ? Array.from({ length: n }, (_, k) => F.intent(S, k, i)) : [null] };
    }), show.at);
  }
  /* one hit, as it lands */
  function hit(h, crit, cls) {
    const f = show.foes[h.foe]; f.hp = h.hp; if (h.tartar !== f.tartar) { f.tartar = h.tartar; W.setPlates(h.foe, h.tartar, true); play('rock', 0, .02, h.foe); }
    if (h.tar) page.popup(at(3.6, h.foe), h.tar, 'tar'); if (h.dmg) page.popup(at(2.9, h.foe), h.dmg, cls || (crit ? 'crit' : '')); if (!h.tar && !h.dmg) page.popup(at(3, h.foe), 'Dodged!', 'note');
    if (h.foe === show.at) page.jolt('foe'); draw();
  }
  /* it isn't there any more: point at the next one */
  function gone(i) { show.foes[i].gone = true; if (show.at === i) { const k = show.foes.findIndex(f => !f.gone); if (k > -1) { show.at = k; W.aim(k); } } draw(); if (live && !S.over) intents(); }
  /* the ones left on the raft take it badly */
  function sulk() { show.foes.forEach((f, i) => { const id = S.foes[i].id; if (!f.gone && (GERM.of(id).of || id) === 'redcomplex') page.popup(at(3.4, i), `Hits ${S.foes[i].n || GERM.of(id).n} harder`, 'note'); }); }
  /* the last one is a bigger moment, and a boss the biggest */
  function finale(i) {
    if (!last(i)) return false; page.quiet(); sound.duck(boss ? 4200 : 2600); sound.end(true, boss); sound.play('grow');
    W.later(() => { sound.play(boss ? 'bosscleared' : 'cleared'); page.shout(boss ? 'Pocket cleared!' : 'Cleared!', 'gold'); }, boss ? 1300 : 900); return true;
  }

  const DO = {
    async attack(e) { if (e.hits.length) await W.attack(e.card, e.hits, e.crit, h => { play(HIT[W.way(e.card, e.family)], 0, 0, h.foe); if (e.crit) play('crit', 0, 0, h.foe); hit(h, e.crit); }, e.family); },
    async hurt(e) { play('floss', 0, 0, e.foe); W.cut(e.foe); hit(e.hit); await W.wait(150); },
    async floss(e) { await DO.hurt(e); },
    async beam(e) { sound.play('beam'); page.shout('Three in a row!', 'gold'); await W.beam(e.foe, () => hit(e.hit, true)); },
    async block(e) { sound.play('shield'); show.block = e.block; draw(); await W.guard(true); },
    async melt(e) { sound.play('fizz'); show.block = e.block; W.melt(); page.popup(W.timPos(2.6), `Acid snow: ${e.n} Block`, 'note'); draw(); await W.wait(260); },
    async mushroom() { const s = S, t = S.turn, o = grow(t); if (o) { page.popup(o, `Mushroom: ${o.says}`, 'heal'); W.later(() => { if (s === S && S.turn === t) grow(t, 4); }, 1500); await W.wait(420); } },
    async station(e) { const o = grow(e.turn); page.popup(o, `${o.says}: 1 more energy`, 'heal'); await W.wait(420); },
    async help(e) { W.help(); page.popup(W.timPos(3), `${GERM.of(e.id).name}!`, 'heal'); await W.wait(120); },
    async heal(e) { show.hp = e.hp; sound.play('heal'); page.popup(W.timPos(2.2), `+${e.n}`, 'heal'); draw(); await W.wait(180); },
    async sting(e) { show.hp = e.hp; sound.play('hurt', e.n); W.flinch(); page.popup(W.timPos(2), e.n, 'me'); page.jolt('me'); draw(); await W.wait(260); },
    async stand(e) { show.hp = e.hp; sound.play('built'); page.shout('Up again!', 'gold'); draw(); await W.got(); },
    async loose(e) { show.foes[e.foe].loose = true; await W.gleam(); play('floss', 0, 0, e.foe); W.cut(e.foe); page.popup(at(3.2, e.foe), 'Loose!', 'note'); draw(); await W.wait(160); },
    async set() { show.sets = S.sets.map(def); sound.play('set'); draw(); await W.got(); },
    async tick(e) { play('dose', 0, 0, e.foe); await W.poison(e.foe, () => { show.foes[e.foe].dose = e.dose; W.dose(e.foe, e.dose); hit(e.hit, false, 'dose'); }); },
    async rage(e) { const f = show.foes[e.foe]; sound.play('grumpy'); sound.heat(2); page.shout('Now it’s grumpy!', 'hot'); f.rage = true; f.tartar = e.tartar; draw(); await W.rage(e.foe, e.tartar); },
    async habit(e) {
      while (show.foes.length < S.foes.length) { const f = S.foes[show.foes.length]; show.foes.push(shot(f)); W.join(f.id, e.foe); }
      wear(); const f = show.foes[e.foe]; if ('hp' in e) f.hp = e.hp; if ('tartar' in e) { f.tartar = e.tartar; W.setPlates(e.foe, e.tartar, true); play('grow', 0, 0, e.foe); }
      const did = BACK[e.note], up = did === 'rise' && W[did](e.foe);
      page.popup(at(3.3, e.foe), e.money ? `Took $${e.money}` : e.shrugs ? `Came back! ${FAMILIES[e.shrugs]} does half` : e.note[0].toUpperCase() + e.note.slice(1), 'note'); if (up) { await up; f.numb = !!S.foes[e.foe].numb; } draw(); if (e.id === 'whitespot') await W.mend(e.foe); if (did === 'found') { f.loose = true; await W.found(e.foe); draw(); } await W.wait(320);
    },
    async down(e) { const end = finale(e.foe); gone(e.foe); if (!end) sulk(); await W.foeDies(e.foe, end); },
    async left(e) { gone(e.foe); await W.slipAway(e.foe); },
    async friend(e) { const end = last(e.foe); page.quiet(); if (end) sound.end(true, boss, true); sound.play('friend'); page.shout('A new friend!', 'gold'); gone(e.foe); if (!end) sulk(); await W.befriend(e.foe, end); },
    async blown() { sound.play('throw'); page.popup(W.timPos(2.6), 'The wind took one', 'note'); await W.wait(200); },
    async foe(e) {
      page.quiet(); const f = show.foes[e.foe];
      await W.foeMove(e.foe, e.move, e.hits, h => {
        if (h.dmg) { sound.play('hurt', h.dmg, 0, -.3); page.popup(W.timPos(2), h.dmg, 'me'); page.jolt('me'); }
        if (h.blocked) { sound.play('clang', 0, 0, -.2); page.popup(W.timPos(1.5), `Blocked ${h.blocked}`, 'blk'); }
        show.hp = h.hp; show.block = h.block; if (!h.block) W.block(false); draw();
      }, e.tartar);
      f.tartar = e.tartar; f.numb = S.foes[e.foe].numb > 0;
      if (e.move.share && e.move.tartar) show.foes.forEach((o, i) => { if (i !== e.foe && !o.gone) { o.tartar += e.move.tartar; W.setPlates(i, o.tartar, true); } });
      draw();
    },
    async turn(e) { if (e.turn % 3) grow(e.turn); show.foes.forEach(f => { f.loose = false; }); show.block = e.block; W.block(!!e.block); draw(); },
    async lose() { page.quiet(); sound.duck(3000); sound.end(false); sound.play('lose'); await W.timmyFalls(); await W.wait(400); },
  };
  /* an instrument that reaches several germs at once is thrown once, and lands on them all */
  async function thrown(list, again) {
    const k = list[0].k, to = list.map(e => e.foe);
    const land = () => { play(k, 0, 0, to[0]); list.forEach(e => { const f = show.foes[e.foe]; if (k === 'numb') f.numb = true; else { f.dose = e.dose; W.dose(e.foe, e.dose); } }); draw(); if (live && !S.over) intents(); };
    if (again || !list[0].card || list[0].card === 'drip') { land(); to.forEach(i => page.popup(at(3, i), k === 'numb' ? 'Numb' : `Dose ${show.foes[i].dose}`, 'dose')); await W.wait(200); return; }
    await W.throwTool(k === 'numb' ? 'lido' : 'abx', to, land);
  }
  async function run(events) {
    const plain = !events.some(e => SEEN.has(e.k)); let was = null;
    for (let i = 0; i < events.length; i++) {
      const e = events[i];
      if (e.k === 'numb' || e.k === 'dose') {
        const list = [e], more = () => events[i + 1] && events[i + 1].k === e.k && events[i + 1].card === e.card && !list.some(o => o.foe === events[i + 1].foe); while (more()) list.push(events[++i]);
        await thrown(list, was === e.card); was = e.card;
      } else if (e.k === 'draw') { if (plain && live && e.cards.length) await W.gleam(); } else { const f = own && own[e.k] || DO[e.k]; if (f) await f(e); }
    }
    const up = show.foes.map((f, i) => f.gone ? '' : `${S.foes[i].name} has ${f.hp} health${f.tartar ? ` and ${f.tartar} tartar` : ''}. `).join('');
    if (up && events.some(e => SEEN.has(e.k) || e.k === 'foe')) page.say(`${up}Timmy has ${show.hp}${show.block ? ` and ${show.block} Block` : ''}.`);
  }
  return {
    get show() { return show; },
    /* a fight as it stands now. end: it's the night's last */
    begin(fight, end) { S = fight; boss = end; own = S.region === 'finale' ? window.BoardsPocket_finale.last({ page, W, sound, hit, draw, gone, show: () => show, S: () => S }) : null; if (own) own.begin(); live = false; chain = Promise.resolve(); waiting = 0; show = { most: S.charms.includes('golden') ? CHARMS.golden.n : 4 }; sync(); },
    /* the world has just been filled: what isn't said by an event */
    arrive() { wear(true); grow(S.turn, S.turn % 3 || 4, true); },
    /* what the last night has of its own: last.js */ get own() { return own; },
    act(events) { const s = S; waiting++; chain = chain.then(() => s === S && run(events)).then(() => { if (s === S && !--waiting) sync(); }); return chain; },
    idle: () => chain, draw, intents,
    /* it's the player's turn: what the germs mean to do is kept up to date over their heads */
    turn(on) { live = on; if (on) intents(); },
    aim(i) { if (!S.foes[i] || S.foes[i].down) return false; S.target = i; show.at = i; W.aim(i); draw(); intents(); return true; },
    /* who's here, for the world: a tough germ or a boss stands bigger than the ones with it */
    cast: () => S.foes.map(f => ({ id: f.id, big: GERM.of(f.id).role !== 'small' && !GERM.of(f.id).of, down: f.down })),
  };
};
