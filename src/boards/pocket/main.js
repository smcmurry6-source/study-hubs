/* Deep Pocket, the boards hub's game (docs/boards/game/). This file ties it together: it opens the world, asks the hub's
   questions, runs the turn, and turns the rules' events into sound and motion.

   content/arcade.js loads it the first time the game opens and calls open(). `engine` is what the hub's arcade hands a
   game (widget/hub.js needArcade): the questions, the question card and the one path an answer is recorded by. */
'use strict';
const world = require('./world/index.js'), player = require('./sound/player.js'), openPage = require('./ui/page.js');
const sheet = require('./ui/question.js'), hands = require('./ui/hand.js'), screens = require('./ui/screens.js'), { icon } = require('./ui/kit.js');
const rules = require('./rules/fight.js'), queue = require('./learn/queue.js'), bankOf = require('./learn/bank.js'), saves = require('./save.js'), tonight = require('./rules/tonight.js'), server = require('./server.js');
const { TOOL_ART } = require('./data/instruments.js'), ROOMS = require('./data/rooms.js'), { unitsOf, gaps } = require('./data/regions.js');
const ID = 'deep-pocket', REGION = 'gumwood';

/* root: the hub's arcade stage. url(file): a file next to this one. Returns { close, phase } */
module.exports = function open(root, engine, url) {
  const page = openPage(root), $ = page.$, tried = id => (engine.state.seen || {})[id], last = id => { const a = tried(id); return a ? !!a.last : null; };      // the hub's record: { n, c, last }
  const save = saves.open(localStorage), sync = saves.sync(save, { ...server, onTake: () => refresh() });
  let bank = null, W = null, sound = player(save.sound), hand = null, closed = false;
  let S = null, show = null, phase = 'load', night = null, cur = null, sheetUp = null, since = 0, missed = [], paid = null, given = 0, done = false, planned = [], chain = Promise.resolve(), coached = save.fights > 0;
  /* the fight as it stands, in the save after every action, so it can be picked up from here */
  const keep = () => { if (S && !S.over) save.night(tonight.pack({ fight: S, night, given, missed: missed.map(q => q.id), asked: cur && S.phase === 'question' ? { id: cur.q.id, comeback: cur.comeback, why: cur.why, of: cur.of } : null })); };
  const setPhase = p => { phase = p; page.phase(p); };

  /* ---------- which question ---------- */
  /* Today's set is the hub's (widget/drill.js); it's read again before each question, since the bank can answer it too */
  function readPlan() { if (window.shDrill) window.shDrill.set(s => { planned = s ? s.items.slice(s.start || 0).filter(i => !(i.id in (s.res || {}))).map(i => i.id) : []; }); }
  let ready = null;
  function context() {
    const today = engine.day(0); let srs = {}; try { srs = JSON.parse(localStorage.getItem('sh_srs_boards')) || {}; } catch (e) { /* no reviews yet */ }
    if (!ready) { ready = {}; bank.units.forEach(u => { try { ready[u] = engine.readiness(u).likely * Math.min(1, engine.readiness(u).seen / 20); } catch (e) { ready[u] = 0; } }); }
    const met = Object.keys(srs).filter(id => srs[id] && srs[id].t === today && tried(id) && tried(id).n === 1).length;      // new ones today
    return { bank, today, planned, srs, last, ready, newLeft: ((engine.plan || {}).newPerDay || 4) - met, home: unitsOf(REGION).concat(gaps(bank.units).homeless), random: Math.random };
  }
  function nextQuestion() {
    readPlan(); const ctx = context();
    cur = (S.foes[0].raged && queue.comeback(night, ctx)) || queue.next(night, ctx);
    if (!cur) return stuck('There are no questions to ask yet. Come back once the bank has loaded.');
    queue.asked(night, cur); keep(); sound.play('tap'); showQuestion();
  }
  function showQuestion() {
    intent(); page.hud(show, S);
    sheetUp = sheet.ask(page, engine, { q: cur.q, comeback: cur.comeback, onPick: () => sound.play('pick'), onLock: lock });
    setPhase('question'); since = performance.now(); if (closed) return;
    const m = rules.intent(S); page.say(`${S.foes[0].name} is about to use ${m.name}: ${m.hits > 1 ? m.hits + ' hits of ' : ''}${m.dmg} damage.`);
  }
  async function lock(sure, pick, shown) {
    if (phase !== 'question' || !cur) return; setPhase('verdict');
    const { q, comeback } = cur, ok = pick === q.answer, before = S.hp, rushed = bankOf.rushed(q, performance.now() - since);
    engine.record(q.id, q.lec, ok, 'game', pick, null, { conf: sure ? 'sure' : 'unsure' });      // the hub's one answer path, once
    if (window.shDrill) window.shDrill.mark(q.id, ok);
    queue.answered(night, cur, ok); if (!ok && !missed.includes(q)) missed.push(q);
    const ev = rules.answer(S, ok, sure, { comeback, rushed }), over = !!S.over; settle();
    const big = rules.charge(S) > 2 ? `${rules.charge(S)} times as much` : 'double';
    const [head, sub] = ok ? [comeback ? 'Got it this time!' : S.streak > 2 ? `Right! ${S.streak} in a row` : 'Right!', `${S.energy} energy${S.charged ? `, and your next instrument does ${big}` : ''}${S.hp > before ? `. Healed ${S.hp - before}` : ''}.${rushed && sure ? ' That was too quick to charge.' : ''}`]
      : ['Not this time', sure ? '1 energy, and you’re exposed: its next attack does double.' : '1 energy.'];
    $('intent').hidden = true; sheet.tell(page, engine, { q, pick, shown, ok, sure, head, sub, onDone: turn }); page.hud(show, S);
    if (ok) { sound.play('right', S.streak); W.cheer(S.streak); show.hp = S.hp; if (S.hp > before) page.popup(W.timPos(2.2), `+${S.hp - before}`, 'heal'); } else { sound.play('wrong'); W.flinch(); W.roarSmall(); }
    page.hud(show, S); chain = act(ev.filter(e => e.k === 'beam' || e.k === 'rage')); await chain; if (over) finish();      // over by this answer: one ended by a quick instrument since is that one's to finish
  }

  /* ---------- acting out what the rules say happened ---------- */
  function intent() { page.intent(rules.intent(S), S.rooms.xray ? rules.intent(S, 1) : null, S.foes[0].numb); }
  function foeHit(h, crit, cls) {
    show.foe = h.hp; if (h.tartar !== show.tartar) { show.tartar = h.tartar; W.setPlates(h.tartar, true); sound.play('rock'); }
    if (h.tar) page.popup(W.foePos(3.6), h.tar, 'tar'); if (h.dmg) page.popup(W.foePos(2.9), h.dmg, cls || (crit ? 'crit' : '')); page.jolt('foe'); page.hud(show, S);
  }
  async function act(events) {
    for (const e of events) {
      if (e.k === 'attack') await W.attack(e.card, e.hits, e.crit, h => { sound.play(e.card === 'drill' ? 'drill' : 'scaler', e.crit ? 1.5 : 1); if (e.crit) sound.play('crit'); foeHit(h, e.crit); });
      else if (e.k === 'block') { sound.play('shield'); show.block = e.block; page.hud(show, S); await W.guard(true); }
      else if (e.k === 'numb') { sound.play('throw'); await W.throwTool('lido', () => { sound.play('numb'); show.numb = true; page.hud(show, S); if (phase === 'play') intent(); }); }
      else if (e.k === 'dose') { sound.play('throw'); await W.throwTool('abx', () => { sound.play('dose'); show.dose = e.dose; W.dose(e.dose); page.hud(show, S); }); }
      else if (e.k === 'draw') { sound.play('mirror'); await W.gleam(); }
      else if (e.k === 'floss') { sound.play('floss'); W.cut(); foeHit(e.hit); await W.wait(130); }
      else if (e.k === 'beam') { sound.play('beam'); page.shout('Three in a row!', 'gold'); await W.beam(() => foeHit(e.hit, true)); }
      else if (e.k === 'tick') { sound.play('dose'); await W.poison(() => { show.dose = e.dose; W.dose(e.dose); foeHit(e.hit, false, 'dose'); }); }
      else if (e.k === 'rage') { sound.play('growl', true); sound.heat(1); page.shout('Now it’s grumpy!', 'hot'); show.rage = true; show.tartar = e.tartar; page.hud(show, S); await W.rage(e.tartar); if (!S.over && phase === 'play') intent(); }
      else if (e.k === 'foe') {
        $('intent').hidden = true; sound.play(e.move.id === 'spit' ? 'spit' : 'growl', e.move.id === 'chomp');
        await W.foeMove(e.move, e.hits, (h, i) => {
          if (e.move.id === 'spit' && i) sound.play('spit');
          if (h.dmg) { sound.play('hurt', h.dmg); page.popup(W.timPos(2), h.dmg, 'me'); page.jolt('me'); } if (h.blocked) { sound.play('clang'); page.popup(W.timPos(1.5), `Blocked ${h.blocked}`, 'blk'); }
          show.hp = h.hp; show.block = h.block; page.hud(show, S);
        }, e.tartar);
        show.tartar = e.tartar; show.numb = false; show.block = 0; W.block(false); page.hud(show, S);
      }
    }
    if (events.some(e => e.hits || e.hit || e.k === 'block')) page.say(`${S.foes[0].name} has ${show.foe} health${show.tartar ? ` and ${show.tartar} tartar` : ''}. Timmy has ${show.hp}${show.block ? ` and ${show.block} block` : ''}.`);
  }

  /* ---------- a turn ---------- */
  function turn() {
    if (phase !== 'verdict' || S.over) return; $('panel').hidden = true; $('play').hidden = false;
    $('hint').textContent = coached ? '' : 'Spend your energy on instruments, then end your turn.'; setPhase('play'); intent(); hand.deal(S);
  }
  function playCard(i) {
    if (phase !== 'play' || S.over || !rules.canPlay(S, i)) return; sound.play('card'); $('hint').textContent = ''; coached = true; hand.played(S);
    const ev = rules.play(S, i), over = !!S.over; settle(); hand.draw(S); if (S.over) { setPhase('act'); $('play').hidden = true; }
    chain = chain.then(() => act(ev)).then(() => { if (over) finish(); });
  }
  function endTurn() {
    if (phase !== 'play' || S.over) return; setPhase('act'); sound.play('tap'); $('play').hidden = true; page.layout();
    chain = chain.then(async () => { if (S.over) return; const ev = rules.endTurn(S); cur = null; settle(); await act(ev); if (S.over) finish(); else { await W.wait(180); nextQuestion(); } });
  }

  /* ---------- how a fight starts and ends ---------- */
  let shown = '';
  const looks = () => JSON.stringify([save.tonight, save.money, save.level, save.rooms, save.fights > 0]);
  /* another device had played on: what's on screen between fights says so. A fight being played stays as it is */
  function refresh() { if (closed || shown === looks()) return; if (phase === 'title') lobby(); else if (phase === 'practice') practice(true); }
  function lobby() {
    S = null; cur = null; shown = looks(); $('hud').hidden = $('intent').hidden = true; W.scene('fight'); W.reset(); W.setPlates(0); W.dose(0);
    const was = tonight.unpack(save.tonight); if (!was && save.tonight) save.night(null);
    if (was) screens.resume(page, was, { onCarry: () => carry(was), onEnd: () => { save.night(null); sync.soon(); sound.play('tap'); lobby(); } }); else
    screens.door(page, W.art, save, { onPick: begin, onPractice: () => practice() }); setPhase('title');
  }
  async function begin(charm) {
    if (phase !== 'title') return; sound.start(); sound.play('card'); sound.song('pocket'); $('panel').hidden = true;
    S = rules.create({ seed: Math.floor(Math.random() * 1e9), charms: [charm], rooms: save.rooms, level: save.level }); save.began();
    const A = engine.state.arcade; if (A && A.plays) { A.plays[ID] = (A.plays[ID] || 0) + 1; engine.save(); }
    night = queue.start(); missed = []; paid = null; given = 0; done = false; cur = null; keep(); await walkIn(); nextQuestion();
  }
  /* a fight from the save: the same foe, the same hand, the same question */
  async function carry(was) {
    if (phase !== 'title') return; sound.start(); sound.play('card'); sound.song('pocket'); $('panel').hidden = true;
    ({ fight: S, night, given } = was); done = false; paid = rules.pay(S); missed = was.missed.map(i => bank.byId.get(i)).filter(Boolean); coached = true; await walkIn();
    if (closed) return; if (S.phase === 'play') { $('play').hidden = false; $('hint').textContent = ''; setPhase('play'); intent(); return hand.deal(S); }
    const q = was.asked && bank.byId.get(was.asked.id); if (!q) return nextQuestion();      // between questions, or it left the bank since
    cur = { ...was.asked, q }; showQuestion();
  }
  async function walkIn() {
    const f = S.foes[0]; ready = null; readPlan(); show = { hp: S.hp, foe: f.hp, tartar: f.tartar, block: S.block, dose: f.dose, numb: !!f.numb, rage: f.raged }; W.dose(0); W.setPlates(0); $('foeName').textContent = S.foes[0].name; $('hud').hidden = false; page.hud(show, S);
    setPhase('act'); page.el.focus(); sound.play('growl', true, 1.1); await W.enter(); W.setPlates(f.tartar); if (f.tartar) sound.play('rock'); W.dose(f.dose); W.carry(f.raged, f.numb); if (f.raged) sound.heat(1); if (S.block) W.block(true); await W.wait(350);
  }
  /* after every action: what the answers earned goes in the save as it's earned, and so does the fight, so closing the page then
     loses nothing. A fight that's over is gone from the save before it's acted out */
  function settle() {
    if (!S || done) return; paid = rules.pay(S); save.earn(paid.total - given); given = paid.total; done = !!S.over;
    if (!done) return keep(); save.night(null);
    if (S.over === 'win') { save.won(); const A = engine.state.arcade; if (A && A.best) { A.best[ID] = Math.max(A.best[ID] || 0, save.wins); engine.save(); } }
    sync.soon();
  }
  let ending = false;
  async function finish() {
    if (ending) return; ending = true; setPhase('act'); $('intent').hidden = $('play').hidden = $('panel').hidden = true; page.layout(); const win = S.over === 'win';
    if (win) { sound.duck(4200); sound.play('swell'); sound.play('boom', 0, 1.1); setTimeout(() => page.shout('Pocket cleared!', 'gold'), 1700); await W.foeDies(); } else { sound.duck(3000); sound.play('lose'); await W.timmyFalls(); await W.wait(400); }
    $('hud').hidden = true; const go = save.wins > 0 || save.money >= Math.min(...Object.values(ROOMS).map(r => r.cost));
    screens.pay(page, sound, { S, lines: paid.lines, total: paid.total, missed, to: go ? 'Go to your practice' : 'Try again', onDone: () => go ? practice() : lobby() }); setPhase('end'); ending = false;
  }

  /* ---------- the practice ---------- */
  function practice(still) {
    S = null; shown = looks(); $('hud').hidden = $('intent').hidden = true; if (!still) { W.scene('practice'); W.showRooms(save.rooms); sound.start(); sound.song('practice'); sound.play('door'); }
    screens.practice(page, W.art, save, {
      onBuild: build, onNext: () => { sound.play('tap'); sound.song(null); lobby(); },
      onErase: () => { save.erase(); sync.soon(); sound.song(null); lobby(); },
    }); setPhase('practice');
  }
  async function build(k) {
    if (phase !== 'practice' || !save.buy(k)) return; sync.soon(); setPhase('act'); sound.play('coin', 3); $('panel').hidden = true; page.layout();
    await W.build(k, save.rooms.length, i => sound.play('slam', i)); sound.play('built'); page.shout(ROOMS[k].name + '!', 'gold'); await W.wait(1300); practice(true);
  }

  /* ---------- buttons and keys ---------- */
  const drawMute = () => { $('mute').innerHTML = icon(save.sound ? 'on' : 'off'); $('mute').setAttribute('aria-pressed', save.sound); }; drawMute();
  $('mute').onclick = () => { save.setSound(!save.sound); sound.start(); sound.mute(!save.sound); drawMute(); };
  $('helpBtn').onclick = () => $('help').showModal(); $('helpClose').onclick = () => $('help').close(); $('end').onclick = endTurn;
  /* a [data-back] tap is the hub's: it closes the game and shows the arcade again */
  const back = () => { const b = document.createElement('button'); b.setAttribute('data-back', ''); b.hidden = true; page.el.append(b); b.click(); };
  const leave = () => { if (!S || S.over) back(); else $('leave').showModal(); };
  $('exit').onclick = leave; $('stay').onclick = () => $('leave').close();
  function keys(e) {
    if (closed || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || page.el.querySelector('dialog[open]')) return;
    const t = e.target, mine = page.el.contains(t) || t === document.body || t === document.documentElement; if (!mine || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    if (e.key === 'Tab') return trap(e); if (e.repeat) return;
    const k = e.key.toLowerCase(), n = +k; let used = true;
    if (k === 'escape') leave();
    else if (phase === 'question' && n >= 1 && n <= 5) sheetUp.pick(n - 1); else if (phase === 'question' && k === 's') sheetUp.lock(true); else if (phase === 'question' && k === 'n') sheetUp.lock(false);
    else if (phase === 'play' && n >= 1 && n <= 8) playCard(n - 1); else if (phase === 'play' && k === 'e') endTurn();
    else if (k === 'enter' && !(t.closest && t.closest('button,summary,a')) && !$('panel').hidden && page.el.querySelector('#dp-panel .dp-go')) page.el.querySelector('#dp-panel .dp-go').click();
    else used = false;
    if (used) { e.preventDefault(); e.stopPropagation(); }
  }
  /* the hub's page is still behind the game: Tab goes round inside it */
  function trap(e) {
    const f = page.all('button:not(:disabled),summary,a[href]').filter(b => b.getClientRects().length); if (!f.length) return;
    const at = f.indexOf(document.activeElement); if (e.shiftKey ? at <= 0 : at === f.length - 1 || !page.el.contains(document.activeElement)) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
  }
  document.addEventListener('keydown', keys, true);
  const seen = () => { if (document.hidden) sync.leave(); else sync.back(); };
  addEventListener('pagehide', sync.leave); document.addEventListener('visibilitychange', seen);

  function close() {
    if (closed) return; closed = true; sync.close(); document.removeEventListener('keydown', keys, true); removeEventListener('pagehide', sync.leave); document.removeEventListener('visibilitychange', seen);
    page.close(); sound.close(); if (W) W.close();
  }
  function stuck(text) {
    S = null; if (W) W.close(); sound.song(null); const l = $('load') || document.createElement('div'); l.id = 'dp-load'; l.className = ''; l.innerHTML = '<div><p></p><button type="button" class="dp-go" data-back>Back to the arcade</button></div>'; l.querySelector('p').textContent = text; page.el.append(l); setPhase('stuck'); l.querySelector('button').focus();
  }

  (async () => {
    try { await Promise.race([Promise.all([document.fonts.load('30px "Pocket Pixel"'), document.fonts.load('700 16px "Pocket Read"')]), new Promise(r => setTimeout(r, 2500))]); } catch (e) { /* the fallback font draws */ }
    if (closed) return;
    // the pictures some questions ask about; without them those questions are left to the bank, never asked blind
    let pictures = true; try { await engine.figures(); } catch (e) { pictures = false; }
    if (closed) return; bank = bankOf.make(engine.questions, pictures);
    try {
      const w = await world({ canvas: $('view'), root: page.el, url, tools: TOOL_ART, gone: () => closed, onLost: () => stuck('The graphics stopped on this device. Your answers and money are saved. Open the game again to carry on.') });
      if (closed) { w.close(); return; } W = w;
    } catch (e) { if (!closed) { console.error(e); stuck('The game couldn’t start in this browser. Try another browser or device. Your questions are all in the Question Bank.'); } return; }
    page.world(W); hand = hands(page, W.art, sound, playCard); $('faceMe').src = W.art.timmy; $('faceFoe').src = W.art.germ; readPlan();
    lobby(); sync.start();
    const l = $('load'); l.classList.add('dp-off'); setTimeout(() => { if (phase !== 'stuck') l.remove(); }, 600);
  })();
  return { close, get phase() { return phase; }, get fight() { return S; }, get question() { return cur && cur.q; }, get save() { return save; }, get world() { return W; } };
};
