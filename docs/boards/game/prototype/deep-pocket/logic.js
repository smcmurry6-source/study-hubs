/* Deep Pocket: the rules of a fight. No drawing and no page here, so it can be simulated in Node.
   Every action changes the state and returns a list of events for the page to act out in order. */
(function (root) {
  'use strict';
  const CARDS = {
    scaler: { name: 'Scaler', cost: 1, kind: 'attack', dmg: 6, hits: 1, text: 'Deal {d}. Double against tartar.' },
    drill:  { name: 'Handpiece', cost: 2, kind: 'attack', dmg: 3, hits: 5, text: 'Deal {d}, five times.' },
    dam:    { name: 'Rubber dam', cost: 1, kind: 'skill', text: 'Block 8 damage this turn.' },
    lido:   { name: 'Lidocaine', cost: 1, kind: 'skill', text: 'Numb it. Its next attack does half.' },
    abx:    { name: 'Antibiotic', cost: 1, kind: 'skill', text: '{m} damage a turn, fading. Half through tartar.' },
    mirror: { name: 'Mouth mirror', cost: 0, kind: 'skill', text: 'Draw 2 instruments.' },
  };
  const DECK = ['scaler', 'scaler', 'scaler', 'dam', 'dam', 'dam', 'drill', 'drill', 'lido', 'abx', 'mirror'];
  const RELICS = {
    loupes: { name: 'Loupes', text: 'Charged hits deal 2.5 times damage, not double.' },
    light:  { name: 'Curing light', text: 'Every third right answer in a row fires a beam for 20.' },
    floss:  { name: 'Razor floss', text: 'Every instrument you play also cuts for 3.' },
  };
  const ROOMS = {
    steri:    { name: 'Sterilization room', cost: 200, text: 'Start every fight with 12 block.' },
    xray:     { name: 'X-ray room', cost: 200, text: 'See its next two moves, not just one.' },
    pharmacy: { name: 'Pharmacy', cost: 200, text: 'Antibiotics start 3 stronger, and you carry one more.' },
  };
  // What the foe does, in order. It repeats, so a player can learn it.
  const MOVES = [
    { id: 'bite', name: 'Bite', dmg: 10, hits: 1 },
    { id: 'spit', name: 'Acid spit', dmg: 4, hits: 3 },
    { id: 'harden', name: 'Harden', dmg: 5, hits: 1, tartar: 14 },
    { id: 'chomp', name: 'Big chomp', dmg: 20, hits: 1 },
  ];
  const HAND = 5;

  function rng(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function shuffle(a, r) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  function create({ seed = 1, relic = 'loupes', rooms = [], level = 1 } = {}) {
    const r = rng(seed), deck = DECK.slice();
    if (rooms.includes('pharmacy')) deck.push('abx');
    const max = Math.round(160 * (1 + 0.12 * (level - 1)));
    return {
      r, relic, rooms, level, turn: 1, phase: 'question', over: null,
      hp: 55, max: 55, block: rooms.includes('steri') ? 12 : 0, energy: 0, streak: 0, charged: false, exposed: false,
      right: 0, asked: 0, best: 0, biggest: 0,
      draw: shuffle(deck, r), hand: [], pile: [],
      foe: { hp: max, max, tartar: 10, dose: 0, numb: false, raged: false, move: 0 },
    };
  }
  const bonus = s => Math.min(4, Math.max(0, s.streak - 1));
  function hitSize(s, id) { return CARDS[id].dmg + bonus(s); }
  function intent(s, ahead = 0) {
    const m = MOVES[(s.foe.move + ahead) % MOVES.length], lvl = (s.level - 1) + (s.foe.raged ? 2 : 0);
    let d = m.dmg + (m.hits > 1 ? Math.ceil(lvl / 2) : lvl);
    if (ahead === 0) { if (s.exposed) d *= 2; if (s.foe.numb) d = Math.floor(d / 2); }
    return { id: m.id, name: m.name, dmg: d, hits: m.hits, tartar: m.tartar || 0 };
  }
  function drawCards(s, n, ev) {
    const got = [];
    while (n-- > 0 && s.hand.length < 8) {
      if (!s.draw.length) { if (!s.pile.length) break; s.draw = shuffle(s.pile.splice(0), s.r); }
      const c = s.draw.pop(); s.hand.push(c); got.push(c);
    }
    ev.push({ k: 'draw', cards: got });
  }
  // One hit on the foe. Tartar soaks it first; a scaler does double to tartar only.
  function strike(s, dmg, vsTartar = 1) {
    const f = s.foe, h = { tar: 0, dmg: 0, broke: false };
    if (f.tartar > 0) {
      const soak = Math.min(f.tartar, Math.round(dmg * vsTartar));
      f.tartar -= soak; h.tar = soak; dmg -= Math.ceil(soak / vsTartar); h.broke = f.tartar === 0;
    }
    h.dmg = Math.min(f.hp, Math.max(0, dmg)); f.hp -= h.dmg; h.hp = f.hp; h.tartar = f.tartar;
    s.biggest = Math.max(s.biggest, h.dmg + h.tar);
    return h;
  }
  function check(s, ev) {
    const f = s.foe;
    if (s.over) return true;
    if (f.hp <= 0) { s.over = 'win'; ev.push({ k: 'win' }); return true; }
    if (s.hp <= 0) { s.over = 'lose'; ev.push({ k: 'lose' }); return true; }
    if (!f.raged && f.hp <= f.max / 2) { f.raged = true; f.tartar += 12; ev.push({ k: 'rage', tartar: f.tartar }); }
    return false;
  }
  function answer(s, correct, sure, revenge = false) {
    const ev = []; s.asked++;
    if (correct) {
      s.right++; s.streak++; s.best = Math.max(s.best, s.streak);
      s.energy = 3 + (revenge ? 1 : 0); s.charged = sure || revenge; s.hp = Math.min(s.max, s.hp + 3);
      ev.push({ k: 'right', sure, revenge, streak: s.streak, energy: s.energy, charged: s.charged, hp: s.hp });
      if (s.relic === 'light' && s.streak % 3 === 0) { ev.push({ k: 'beam', hit: strike(s, 20) }); check(s, ev); }
    } else {
      s.streak = 0; s.energy = 1; s.charged = false; s.exposed = sure;
      ev.push({ k: 'wrong', sure, energy: s.energy, exposed: sure });
    }
    s.phase = 'play';
    if (!s.over) drawCards(s, HAND, ev);
    return ev;
  }
  function canPlay(s, i) { return s.phase === 'play' && !s.over && s.hand[i] && CARDS[s.hand[i]].cost <= s.energy; }
  function play(s, i) {
    if (!canPlay(s, i)) return [];
    const ev = [], id = s.hand.splice(i, 1)[0], c = CARDS[id], f = s.foe;
    s.energy -= c.cost; s.pile.push(id);
    if (c.kind === 'attack') {
      const mult = s.charged ? (s.relic === 'loupes' ? 2.5 : 2) : 1, hits = [];
      for (let n = 0; n < c.hits && f.hp > 0; n++) hits.push(strike(s, Math.round(hitSize(s, id) * mult), id === 'scaler' ? 2 : 1));
      ev.push({ k: 'attack', card: id, crit: s.charged, hits }); s.charged = false;
    } else if (id === 'dam') { s.block += 8; ev.push({ k: 'block', card: id, block: s.block }); }
    else if (id === 'lido') { f.numb = true; ev.push({ k: 'numb', card: id }); }
    else if (id === 'abx') { f.dose += dose(s); ev.push({ k: 'dose', card: id, dose: f.dose }); }
    else { ev.push({ k: 'mirror', card: id }); drawCards(s, 2, ev); }
    if (s.relic === 'floss' && f.hp > 0) ev.push({ k: 'floss', hit: strike(s, 3) });
    check(s, ev);
    return ev;
  }
  const dose = s => 6 + (s.rooms.includes('pharmacy') ? 3 : 0);
  function endTurn(s) {
    if (s.phase !== 'play' || s.over) return [];
    const ev = [], f = s.foe;
    s.pile.push(...s.hand.splice(0)); ev.push({ k: 'discard' });
    if (f.dose > 0) {
      const hit = { tar: 0, dmg: Math.min(f.hp, f.tartar > 0 ? Math.ceil(f.dose / 2) : f.dose) };
      f.hp -= hit.dmg; hit.hp = f.hp; hit.tartar = f.tartar; f.dose = Math.max(0, f.dose - 2);
      ev.push({ k: 'tick', hit, dose: f.dose });
    }
    if (!check(s, ev)) {
      const m = intent(s), hits = [];
      for (let n = 0; n < m.hits && s.hp > 0; n++) {
        const b = Math.min(s.block, m.dmg); s.block -= b;
        const d = Math.min(s.hp, m.dmg - b); s.hp -= d; hits.push({ blocked: b, dmg: d, hp: s.hp, block: s.block });
      }
      if (m.tartar) f.tartar += m.tartar;
      ev.push({ k: 'foe', move: m, hits, tartar: f.tartar });
      f.numb = false; f.move++;
      check(s, ev);
    }
    if (!s.over) { s.block = 0; s.exposed = false; s.charged = false; s.energy = 0; s.turn++; s.phase = 'question'; ev.push({ k: 'turn', turn: s.turn }); }
    return ev;
  }
  function pay(s) {
    const lines = [[`${s.right} right ${s.right === 1 ? 'answer' : 'answers'}`, s.right * 30]];
    if (s.best >= 3) lines.push([`Best run of ${s.best}`, s.best * 10]);
    if (s.over === 'win') lines.push(['Pocket cleared', 80]);
    return { lines, total: lines.reduce((n, l) => n + l[1], 0) };
  }
  root.DP = { CARDS, DECK, RELICS, ROOMS, MOVES, create, intent, answer, canPlay, play, endTurn, pay, hitSize, dose, rng, shuffle };
})(typeof window === 'undefined' ? globalThis : window);
