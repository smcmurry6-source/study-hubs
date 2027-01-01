/* Crown Harbor, the boards hub's game (docs/boards/game/). This file ties it together: it opens the world, plays a night from the
   rules, asks the hub's questions, and has each thing that happens acted out (act.js) and drawn (ui/).

   content/arcade.js loads it the first time the game opens and calls open(). `engine` is what the hub's arcade hands a
   game (widget/hub.js needArcade): the questions, the question card and the one path an answer is recorded by. */
'use strict';
const world = require('./world/index.js'), player = require('./sound/later.js'), openPage = require('./ui/page.js'), acting = require('./act.js');
const days = require('./day.js'), casesOf = require('./learn/cases.js'), sheet = require('./ui/question.js'), hands = require('./ui/hand.js'), screens = require('./ui/screens.js'), notes = require('./learn/notes.js'), { day: byDay } = require('./data/day-rooms.js'), NIGHT = require('./data/night-rooms.js'), chatting = require('./chat.js'), talking = require('./rules/talk.js'), placed = require('./rules/place.js'), { person } = require('./data/people.js'), STAFF = require('./data/staff.js'), looking = require('./ui/around.js'), placing = require('./ui/things.js'), { icon, apple } = require('./ui/kit.js');
const rules = require('./rules/fight.js'), memory = require('./rules/memory.js'), nights = require('./rules/night.js'), queue = require('./learn/queue.js'), bankOf = require('./learn/bank.js'), saves = require('./save.js'), tonight = require('./rules/tonight.js'), finis = require('./rules/finale.js'), friends = require('./rules/friends.js'), server = require('./server.js');
const { heard, tint } = require('./data/seasons.js');
const { DEF } = require('./data/instruments.js'), { LESSONS, taught, FOUND } = require('./data/lessons.js'), GERM = require('./data/germs.js'), MOODS = require('./data/moods.js'), ROOMS = require('./data/rooms.js'), THINGS = require('./data/things.js'), CHARMS = require('./data/charms.js'), KITS = require('./data/kits.js'), { REGIONS, opened, closing, unitsOf, gaps } = require('./data/regions.js'), { scene: sceneOf } = require('./data/scenes.js'), PATIENTS = require('./data/patients.js'), PLACES = require('./world/places.js');
const rewards = require('./night-rewards.js');
const ID = 'deep-pocket', LAST = 'finale', QUIET = ['path', 'pick', 'charm', 'camp', 'peddler', 'encounter'];

/* root: the hub's arcade stage. url(file): a file next to this one. Returns { close, phase, and what the tests read } */
module.exports = function open(root, engine, url) {
  const page = openPage(root, ...['icons.webp', 'timmy.webp'].map(f => new URL(url(f), document.baseURI).href)), $ = page.$, tried = id => (engine.state.seen || {})[id], last = id => { const a = tried(id); return a ? !!a.last : null; };      // the hub's record: { n, c, last }
  for (const name of ['desk', 'desk-navy', 'desk-jade', 'desk-ivory']) {
    page.el.style.setProperty('--' + name, `url("${new URL(url(name + '.webp'), document.baseURI).href}")`);
  }
  const warn = () => { if (page.el.isConnected && !$('storage').open) $('storage').showModal(); };
  const dev = url.dev || null, store = dev ? dev.store : localStorage; server.dev(!!dev); const save = saves.open(store, Date.now, warn), sync = saves.sync(save, { ...server, onTake: () => refresh() });
  $('risk').onclick = () => $('storage').close();
  $('retry').onclick = () => {
    if (save.retry()) $('storage').close();
    else { $('storageText').setAttribute('role', 'alert'); $('storageText').textContent = 'Still unable to save. Keep this tab open and check your storage.'; }
  };
  const simpleKey = 'boards-pocket-simple';
  let pref = null; try { pref = localStorage.getItem(simpleKey); } catch (e) { /* default */ }
  const simple = { on: pref === '1', set(on) { try { localStorage.setItem(simpleKey, on ? '1' : '0'); simple.on = on; } catch (e) { page.say('Could not save graphics preference.'); return false; } } };
  const hears = () => save.sound;
  const outside = () => W && W.sky ? { ...heard(W.sky), color: tint(W.sky) } : {};
  /* where tonight is: the region of the night that's on or was left in the middle; between nights the one that was picked, or else whichever story is under way, then one that hasn't begun, then each in turn.
     The acts open one after another (data/regions.js opened()). tale: how far its story is, and which of its three is told */
  let R = 'gumwood', picked = null; const TALE = () => 'story:' + R, FLOWERS = () => 'flowers:' + R, TURN = () => 'heard:' + R, who1 = () => PATIENTS[R], NAME = () => (REGIONS.find(r => r.id === R) || who1()).name, told = (k, when, r = R) => `told:${r}:${k}:${when}`, far = r => save.far('story:' + r);
  /* gone: the finale couldn't be fetched, so tonight's an ordinary night. fed: this time home already had some story in it. shy: a friend's scene couldn't be */
  const places = () => opened(far), due = () => { const l = places(); return l.find(r => far(r) % 3) || l.find(r => !far(r)); }; let gone = false, fed = false, shy = false;
  function where() { const l = places(), left = ((save.tonight || {}).night || {}).region; R = Object.hasOwn(PATIENTS, left || '') ? left : !gone && finis.night(save) ? LAST : l.includes(picked) ? picked : due() || l[save.fights % l.length]; }
  /* its own script, where it has one, and its pictures */
  const script = async (r = R) => { if (!PLACES[r]) await engine.loadScript(url(r + '.js')); }, fetched = async (r = R) => { await script(r); await W.region(r); };
  /* the region's songs take turns: a night plays the one that wasn't heard there last time, and keeps it. One without its own yet has another's */
  /* whose songs and air: the region's own, or, until it has some, the ones data/patients.js lends it */ const tune = () => who1().tune || R, below = () => { sound.grown(save.far(TALE())); sound.air(tune()); sound.song(tune(), save.far(TURN())); };
  /* the practice's radio knows the tune of every set that's complete. id: one that was just bought, which may have finished its set */
  function radio(id) { if (!sets || !sound.here) return; const all = Object.keys(sets).filter(k => { const s = sets[k]; return [...s.things, s.paper, s.floor].every(t => save.goods[t[0]]); }).map(k => 'radio_' + k), now = id && all.find(k => !tunes.includes(k)); tunes = all; sound.radio(all, now); if (now) page.shout('A new tune on the radio!', 'gold'); }
  let sets = null, tunes = [];
  let bank = null, W = null, sound = player({ get: () => engine.loadScript(url('sound.js')).then(() => window.BoardsPocketSound), on: hears(), music: save.volume('music'), effects: save.volume('effects'), list: async () => { const r = await fetch(url('sound.json')); return r.ok ? r.json() : Promise.reject(new Error('sound.json')); } }), hand = null, scene = null, closed = false, phase = 'load', now = null;
  /* n: the night (rules/night.js). S: the fight in it. Q: what it has asked (learn/queue.js). cur: the question on the sheet. given: what's
     been paid so far. e: how the night ended, once it has */
  let n = null, S = null, Q = null, number = 0, cur = null, since = 0, missed = [], given = 0, e = null, planned = [], later = null, coached = save.fights > 0, pictures = true;
  let intro = null, hour0 = null;      // the title and the first day (ui/opening.js), and the time of day it asked for
  const setPhase = p => { if (intro && intro.at(p)) return; if (p !== phase && (phase === 'home' || QUIET.includes(phase))) page.hush(); phase = p; $('bagBtn').hidden = !n || !!e; page.phase(p); if (look) look.show(QUIET.includes(p) ? 1 : p === 'home' ? 2 : 0); if (tips) tips.at(p); };
  /* the second script (more.js), asked for once the practice is up: the paper, and what there is to notice on the way down. Nothing waits for it but the paper */
  let look = null, goals = null, more1 = null, tips = null, guide1 = null; const more = () => more1 || (more1 = Promise.all([engine.loadScript(url('more.js')), engine.loadScript(url('desk.js')), W.lines()]).then(() => { Object.assign(window.BoardsPocketMore, window.BoardsPocketDesk()); page.dress = window.BoardsPocketMore.signs(page, { url, region: () => R }); if (!closed && !look) { look = window.BoardsPocketMore.notice({ page, save, sound, world: () => W, words: () => chat.words, facts: () => chat.facts(), region: () => R }); page.also(look.place); look.show(QUIET.includes(phase) ? 1 : phase === 'home' ? 2 : 0);
    goals = window.BoardsPocketMore.board({ store, chat, engine, url, page, save, sync, sound, world: () => W, phase: () => phase, to: setPhase, stand, home: () => { if (phase === 'board') home0(); }, things: () => { things.refresh(); $('look-pot').hidden = !things.any(); }, lesson, day: () => day, units: () => unitsOf(R), fetched, kits: () => plan().kits, pals: () => memory.friends(save), teach: teaching, deep: () => !!plan().deep, unit: unitName, film: () => intro && intro.watch, replay: () => intro && intro.replay }); if (phase === 'home') home(true); } }, e => { more1 = null; throw e; }));

  /* ---------- the save ---------- */
  /* the night as it stands, after every action, so it can be picked up from here */
  const keep = () => { if (n && !e) (weekly ? weekly.save : save.night)(tonight.pack({ night: n, q: Q, given, missed: missed.map(q => q.id), asked: cur && (n.stage === 'fight' ? S.phase === 'question' : n.meeting && n.meeting.asked) ? { id: cur.q.id, comeback: cur.comeback, why: cur.why, of: cur.of } : null })); };
  /* after every action: what it earned goes in the save as it's earned, and so does the night, so closing the page then loses
     nothing. A fight that's over is already the next stop in the save, and a night that's over is gone from it, before either is acted out */
  let finishNight;
  function startNight(night) {
    finishNight = rewards.start(night, dev ? null : window.shGame, () => {
      if (!closed && n === night && !e) keep();
    });
  }
  function settle() {
    if (!n || e) return; const at = Date.now(); if (n.stage === 'fight' && n.fight.over) { if (!weekly) memory.fought(save, n.fight, at); nights.settle(n); }
    if (weekly) { if (n.stage === 'over') weekly.save(false); else keep(); return; }
    const t = nights.soFar(n).total; save.earn(t - given); given = t; if (n.stage !== 'over') return keep();
    e = { won: n.won, pay: nights.pay(n), friends: n.friends, story: n.won ? n.story : 0, tool: null }; save.night(null); const had = placed.kept(save), nightsWith = () => Object.fromEntries(memory.friends(save).map(id => [id, save.far('with:' + id)])), was = nightsWith(), deep = save.far(`depth:${n.region}:${n.kit}`), eve = save.eve, who = n.story ? 'story' + n.story : 'patient' + save.level;
    if (n.won) {
      save.won(); if (R === LAST) finis.mark(save, 'last', Date.now()); if (n.story) save.mark(TALE(), n.story); e.tool = FOUND.find(id => !save.has('tool:' + id)) || null; if (e.tool) save.mark('tool:' + e.tool);
      const A = engine.state.arcade; if (A && A.best) { A.best[ID] = Math.max(A.best[ID] || 0, save.wins); engine.save(); }
    } else save.setSolace(true); if (n.won && n.offer) save.setCarry(n.offer[0]);
    if (n.flowers) save.mark(FLOWERS(), save.far(FLOWERS()) + n.flowers); n.friends.forEach(id => save.mark('friend:' + id, save.far('friend:' + id) + 1)); const again = !!(n.won && eve && !eve.won && eve.r === R && eve.who === who), run = memory.slept(save, n, { again, eve, season: W.sky && W.sky.s.name, hour: W.sky ? W.sky.hour : 12, now: at }); save.setEve({ won: !!n.won, run, who, friends: n.friends.slice(0, 3), bloom: !!n.flowers, again, r: R, pal: n.helper ? n.helper.id : undefined, late: W.sky && W.sky.hour < 5 ? 1 : undefined, boss: R !== LAST && !n.story && n.path.stops[n.at][n.way].kind === 'boss' ? 1 : undefined }); e.kept = placed.kept(save).filter(k => !had.includes(k)); if (more2()) { const up = goals.pinned(); const got = goals.night(n, Q.asked, missed.map(q => q.id)); e.grew = [...more2().packing.grew(W, n, was, nightsWith(), deep), ...got]; e.more = got.more; e.jobs = goals.pinned().filter(j => j.what !== 'day').map(j => [j, (up.find(u => u.id === j.id) || j).n]); }
    e.pic = k => things.pic(k); e.bonus = finishNight(); sync.soon();
  }
  /* a new thing is said once, on the thing itself */
  /* or, with the guide on, in a tip beside it (ui/coach.js). Tips off in Settings: neither */
  const once = id => { if (save.has('seen:' + id)) return ''; save.mark('seen:' + id); return !save.tips || tips && tips.lesson(id) ? '' : LESSONS[id].text; }, lesson = id => taught(n ? n.teach : number, id) ? once(id) : '';

  /* ---------- which question ---------- */
  /* Today's set is the hub's (widget/drill.js); it's read again before each question, since the bank can answer it too */
  function readPlan() { if (window.shDrill) window.shDrill.set(s => { planned = s ? s.items.slice(s.start || 0).filter(i => !(i.id in (s.res || {}))).map(i => i.id) : []; }); }
  let ready = null;
  function context() {
    const today = engine.day(0); let srs = {}; try { srs = JSON.parse(localStorage.getItem('sh_srs_boards')) || {}; } catch (e) { /* no reviews yet */ }
    if (!ready) { ready = {}; bank.units.forEach(u => { try { ready[u] = engine.readiness(u).likely * Math.min(1, engine.readiness(u).seen / 20); } catch (e) { ready[u] = 0; } }); }
    const met = Object.keys(srs).filter(id => srs[id] && srs[id].t === today && tried(id) && tried(id).n === 1).length;      // new ones today
    return { bank, today, planned, srs, last, ready, back: !!(n && n.gentle), newLeft: ((engine.plan || {}).newPerDay || 4) - met, home: unitsOf(R).concat(gaps(bank.units).homeless, n && n.read ? n.read.units : []), random: Math.random };
  }
  /* its own question, or one that was missed coming back: always when a boss is angry, else now and then */
  function nextQuestion() {
    readPlan(); const ctx = context(), back = S.foes.some(f => !f.down && f.raged) || Math.random() < .4; cur = weekly ? { q: weekly.next() } : (back && queue.comeback(Q, ctx)) || queue.next(Q, ctx); if (!cur) return none();
    queue.asked(Q, cur); keep(); sound.play('page'); showQuestion();
  }
  const none = () => stuck('There are no questions to ask yet. Come back once the bank has loaded.');
  function showQuestion() {
    scene.turn(false); scene.draw(); scene.intents(); now = sheet.ask(page, engine, { q: cur.q, line: weekly ? weekly.line() : cur.comeback ? 'You missed one like this. Get even: extra energy and a charged instrument.' : '', risk: R === LAST ? 'more dust' : undefined, onPick: () => sound.play('pick'), onLock: lock });
    setPhase('question'); sound.asking(true); since = performance.now(); if (closed) return;
    page.say(S.foes.map((f, i) => f.down ? '' : `${f.name}: ${page.told(rules.sees(S, i) ? rules.intent(S, 0, i) : null)}. `).join(''));
  }
  /* one answer, recorded by the hub's one path, once */
  /* sure: null when it couldn't be said, as with a riddle */
  function put(q, pick, sure) { const ok = pick === q.answer; if (sure !== null) { save.tally(sure ? { sure: 1, right: +ok } : { maybe: 1, well: +ok }); if (goals) goals.said(q.lec, sure, ok); } engine.record(q.id, q.lec, ok, 'game', pick, null, { conf: sure ? 'sure' : 'unsure', session: n?.session || null }); if (window.shDrill && !dev) window.shDrill.mark(q.id, ok); return ok; }
  function record(sure, pick) {
    const { q } = cur, ok = put(q, pick, sure); if (weekly) weekly.answer(q.id, sure, ok); if (ok) nights.studied(n, q.lec); queue.answered(Q, cur, ok); if (!ok && !missed.includes(q)) missed.push(q); return ok;
  }
  /* a right answer in a unit that was read about before the way down */
  const known = (ok, q) => ok && n.read && n.read.units.includes(q.lec) ? ` You read about this: $${n.read.pay} more.` : '';
  function lock(sure, pick, shown) {
    if (phase !== 'question' || !cur) return; setPhase('verdict');
    const { q, comeback } = cur, rushed = bankOf.rushed(q, performance.now() - since), ok = record(sure, pick), before = S.hp, ev = rules.answer(S, ok, sure, { comeback, rushed }), over = !!S.over; if (ok && comeback) save.tally({ back: 1 }); settle();
    const big = rules.charge(S) > 2 ? `${rules.charge(S)} times as much` : 'double', got = `${S.energy} energy`;
    const [head, sub] = ok ? [comeback ? 'Got it this time!' : S.streak > 2 ? `Right! ${S.streak} in a row` : 'Right!', `${got}${S.charged ? `, and your next instrument does ${big}` : ''}${S.hp > before ? `. Healed ${S.hp - before}` : ''}.${rushed && sure ? ' That was too quick to charge.' : ''}`]
      : ['Not this time', `${got}${!sure ? '' : R === LAST ? ', and more dust gets in' : ', and you’re exposed: its next attack does double'}.`];
    page.quiet(); sheet.tell(page, engine, { q, pick, shown, ok, sure, head, sub: sub + known(ok, q), to: weekly && !weekly.next() ? 'Check my score' : over ? 'Carry on' : 'Pick your instruments', onDone: weekly && !weekly.next() ? endWeek : turn });
    sound.play('lock'); sound.streak(S.streak);
    if (ok) { sound.play('right', S.streak, .09); W.cheer(S.streak); scene.show.hp = ev[0].hp; if (S.hp > before) page.popup(W.timPos(2.2), `+${S.hp - before}`, 'heal'); } else { sound.play('wrong', 0, .09); W.flinch(); W.roarSmall(); }
    scene.draw(); if (R === LAST || ev.some(e => e.k === 'friend')) later = ev; else scene.act(ev);      // a new friend, and whoever helps with the dust, wait until the sheet is out of the way
  }

  /* ---------- a turn ---------- */
  function turn() {
    if (phase !== 'verdict') return; $('panel').hidden = true; sound.asking(false); const ev = later; later = null;
    if (ev || S.over) { setPhase('act'); page.layout(); (ev ? scene.act(ev) : scene.idle()).then(() => { if (closed) return; if (S.over) fought(); else deal(); }); } else deal();
  }
  function deal() {
    page.shield(450); $('play').hidden = false; setPhase('play'); hint(); scene.turn(true); hand.deal(S); if (S.choose) hand.draw(S);
  }
  /* the first turn of a fight says what the germ you point at does that no other does */
  function hint() { const f = S.foes[scene.show.at], g = f && GERM.of(f.id); $('hint').textContent = page.up().length > 1 && lesson('aim') || (!coached ? 'Spend your energy on instruments, then end your turn.' : S.turn === 1 && n.teach !== 1 && g && g.role === 'small' && lesson('friend') || (S.turn === 1 && g && n.teach !== 1 ? `${f.name}: ${g.habit || GERM.of(g.of).habit}` : '')); }
  function playCard(i) {
    if (phase !== 'play' || S.over || !rules.canPlay(S, i)) return; sound.play('card'); $('hint').textContent = ''; coached = true; hand.played(S);
    acted(rules.play(S, i));
  }
  function takeOne(k) { if (phase !== 'play' || S.over || !S.choose || !S.choose.from[k]) return; sound.play('card'); $('hint').textContent = ''; acted(rules.choose(S, k)); }
  function acted(ev) {
    const over = !!S.over, busy = over || ev.some(e => e.k === 'dust'); settle(); if (busy) { scene.turn(false); setPhase('act'); $('play').hidden = true; page.layout(); } else hand.draw(S);
    scene.act(ev).then(() => { if (closed) return; if (over) fought(); else if (busy && phase === 'act') { $('play').hidden = false; setPhase('play'); scene.turn(true); hand.draw(S); } });      // the hand waits while somebody helps
  }
  function endTurn() {
    if (phase !== 'play' || S.over || S.choose) return; setPhase('act'); scene.turn(false); sound.play('tap'); $('play').hidden = true; page.layout();
    scene.idle().then(async () => { const ev = rules.endTurn(S), over = !!S.over; cur = null; settle(); await scene.act(ev); if (closed) return; if (over) return fought(); await W.wait(180); nextQuestion(); });
  }
  function aim(i) { if (!S || S.over || !['play', 'question'].includes(phase) || !scene.aim(i)) return; sound.play('pick'); keep(); if (phase === 'play' && !S.choose) { hand.draw(S); hint(); } }
  function point(d) { const up = page.up(); if (up.length > 1) aim(up[(up.indexOf(scene.show.at) + d + up.length) % up.length]); }

  /* ---------- a fight, from the way in to the way out ---------- */
  async function fight(back) {
    S = n.fight; ready = null; readPlan(); const boss = R !== LAST && n.path.stops[n.at][n.way].kind === 'boss'; scene.begin(S, boss); $('hud').hidden = false; setPhase('act'); page.el.focus(); sound.song(n.teach !== 1 && boss ? 'boss' : tune(), save.far(TURN())); sound.air(tune()); sound.heat(1);
    await W.enter(scene.cast()); if (closed) return;
    S.foes.forEach((f, i) => { if (f.down) return; W.setPlates(i, f.tartar); W.dose(i, f.dose); if (f.raged || f.numb) W.carry(i, f.raged, f.numb); if (f.x.found) W.found(i, true); }); scene.arrive(); W.aim(scene.show.at); if (S.foes.some(f => f.tartar)) sound.play('grow'); if (S.foes.some(f => f.raged)) sound.heat(2); if (S.block) W.block(true); bleeds(); await W.wait(350);
    if (closed) return; await hello(); if (closed) return; if (S.phase === 'play') { $('play').hidden = false; setPhase('play'); hint(); scene.turn(true); return hand.deal(S); }
    if (back && cur) return showQuestion(); nextQuestion();
  }
  async function fought() {
    if (closed) return; setPhase('act'); $('hud').hidden = $('play').hidden = $('panel').hidden = true; page.quiet(); page.layout(); sound.asking(false); sound.heat(0); W.block(false); S = null; cur = null; await W.wait(120); stop();
  }

  /* a bleeding place glows until its stop is behind you */
  const bleeds = () => W.bleed(['fight', 'camp', 'peddler', 'encounter'].includes(n.stage) && !!n.path.stops[n.at][n.way].bleeding);
  /* the first time you meet a germ, it says something. After that one of them may have heard about you */
  async function hello() {
    if (scene.own) return scene.own.hello(); const i = S.foes.findIndex(f => !f.down && !save.has('met:' + f.id) && GERM.of(f.id).hello); if (i < 0) { const g = S.turn === 1 && S.phase === 'question' && n.teach !== 1 && chat.germ(S.foes.map(f => f.down ? '' : f.id)); if (!g) return; W.grumble(g.i); W.aim(g.i); await page.bubble(() => W.foePos(4.1, g.i), g.text, 1500 + g.text.length * 38); return W.aim(scene.show.at); } const f = S.foes[i]; save.mark('met:' + f.id); W.grumble(i); W.aim(i);
    await page.bubble(() => W.foePos(4.1, i), GERM.of(f.id).hello, 1700); W.aim(scene.show.at);
  }

  /* ---------- the stops ---------- */
  const WHO = { camp: () => 'camp', peddler: () => 'snail', encounter: () => sceneOf(n.meeting.scene).sprite };
  /* whatever the night waits for now. back: it was picked up from the save; came: Timmy has just walked here */
  /* the Canals: a stop with ripples by it has a side canal, and what was in it is in his bag by now (rules/night.js cleared) */
  const coins = () => [2, 4, 5, 7].forEach((k, i) => sound.play('coin', k, i * .09));
  let passed = {}; function ripples() { if (passed.n === n && passed.stops !== n.stops) { const s = n.path.stops[n.at][n.way], charm = n.side || n.stage === 'charm' && n.offer.length === 1; if (s.side) { page.shout('A side canal!', 'gold'); page.popup(W.timPos(3), charm ? 'There’s a charm in it' : '+$40', charm ? 'note' : 'cash'); sound.play('ripple'); if (!charm) coins(); } } passed = { n, stops: n.stops }; }
  /* the Bridgeworks: he came by cable car */ const rode = () => { W.car(); page.shout('Up and over!', 'gold'); sound.play('cablecar'); };
  async function stop({ back, came } = {}) {
    if (closed) return; now = null; page.quiet(); ripples(); if (came && n.at === 2 && n.story && !save.has('view:' + R + n.story)) { await postcard(); if (closed) return; } const deep = came && n.depth > 6 && WHO[n.stage] && R !== LAST && !save.has('q:' + R); if (deep) { await quiet(); if (closed) return; } if (n.stage === 'over') return weekly ? endWeek() : ending(); sound.place(n.stage); if (n.stage === 'fight') return fight(back);
    if (R === LAST && back) W.sprout('layer', n.at > 0 || n.at === 0 && n.stage !== 'fight' ? 4 : 0); if (back || came) { setPhase('act'); const who = WHO[n.stage]; if (R === LAST && n.stage === 'camp') W.sprout('camp', memory.friends(save)); if (who) sound.play(n.stage === 'camp' ? 'kettle' : 'door', 0, .9, .3); const there = W.arrive(who ? who() : null, deep); bleeds(); await there; if (closed) return; }
    const s = STAGE[n.stage]; setPhase(n.stage); s();
  }
  /* halfway down on a night of the story: the path opens out, and the camera goes back for one look at all of it. A tap goes on */
  async function postcard() {
    save.mark('view:' + R + n.story); setPhase('act'); W.postcard(true); page.el.dataset.post = NAME(); page.el.classList.add('dp-post'); page.layout(); page.say(`The path opens out, and there is all of ${NAME()}.`); await watch(3600); page.el.classList.remove('dp-post'); if (!closed) W.postcard(false);
  }
  /* so long to look at something, or until a tap or a key */
  async function watch(ms) { let go; const tap = new Promise(r => { go = r; }); page.el.addEventListener('pointerdown', go); document.addEventListener('keydown', go); await Promise.race([W.wait(ms), tap]); page.el.removeEventListener('pointerdown', go); document.removeEventListener('keydown', go); }
  /* the first quiet stop past Depth 6 in a region: a picture with no words, that's gone when he looks again (world/quiet.js) */
  async function quiet() { save.mark('q:' + R); setPhase('act'); const said = await W.quiet(true); if (closed) return; page.el.dataset.quiet = R; page.say(said); await watch(7000); if (closed) return; delete page.el.dataset.quiet; W.quiet(false); }
  /* from one stop to the next, through the region itself (onward.js), so the scene is never just swapped for another. Not for anyone who has asked for less motion, and not if its script isn't here */
  const NEXT = { camp: 'A place to rest', peddler: 'The peddler', encounter: 'Someone to meet' };
  async function onward(k) {
    const go = window.BoardsPocketTrip && window.BoardsPocketTrip.onward; if (!go || W.calm) return null; const s = n.path.stops[n.at][n.way], id = n.fight && n.fight.foes[0] ? n.fight.foes[0].id : '', G = id && GERM.of(id), still = (name, f, o) => { try { return W.still(name, f, { ...o, canvas: true, tag: 'on' + (o && o.map || '') }); } catch (e) { return null; } }, r = W.sprite('timA'), foe = G ? foes(id, s.kind) : null;
    const T1 = go(page.el, url, { id: R, name: NAME(), say: G ? s.kind === 'boss' ? `${G.name}, at the bottom` : G.name + (n.fight.foes.length > 1 ? ', and not alone' : '') : NEXT[s.kind] || 'Further down', at: n.at, of: n.path.stops.length, run: r ? [9, 10, 11, 12, 13, 14].map(f => still('timA', f)) : [], foot: r ? r.f[9].slice(4) : [0, 0], foe, car: !!k, pace: W.pace }); page.say(`Walking on through ${NAME()}.`);
    /* once it covers the scene there's nothing to draw behind it: a slow machine needs all it has for the walk */
    const cover = setTimeout(() => W.veil(true), 300); await T1.walked; clearTimeout(cover); W.veil(false); return T1;
    function foes(id, kind) { const L = W.look(id), big = kind !== 'germ', f = still(big ? L.sheet || 'gerS' : L.small || 'baby', 0, { map: L.map }); if (!f) return null; const c = document.createElement('canvas'), q = c.getContext('2d'); c.width = f.width; c.height = f.height; q.drawImage(f, 0, 0); q.globalCompositeOperation = 'source-atop'; q.globalAlpha = .5; q.fillStyle = '#0a0720'; q.fillRect(0, 0, c.width, c.height); return c; }
  }
  /* something was chosen: keep it, then go on */
  function did(name = 'tap', i) { sound.play(name, i); settle(); if (n.flowers && !['fight', 'camp', 'peddler', 'encounter'].includes(n.stage)) { W.bloom(); sound.play('bloom', 0, .15); } }
  /* the same stop, again: something on its sheet has changed */
  const again = () => STAGE[n.stage]();
  async function off() { setPhase('act'); $('panel').hidden = true; page.layout(); await W.goOn(); }
  const next = () => { $('panel').hidden = true; page.layout(); stop(); };
  /* a last word from whoever it was */
  async function bye(k) { const s = sceneOf(met); page.hold(true); setPhase('act'); if (s.bye[k]) await page.bubble(() => W.propPos(3.4), s.bye[k], 1500); }
  let met = null, gave = null;      // who was last met, and what came of it, until the next stop
  /* something new in the bag, or on Timmy: he holds it up */
  async function got() { setPhase('act'); $('panel').hidden = true; page.layout(); sound.play('built'); await W.got(); stop(); }
  /* the Hygiene bay's one, and Theo's, before the first stop. to: what the button back says; off: what it does */
  const polish1 = (to, off) => { now = null; screens.choose(page, n, { title: 'Polish which one?', line: 'Your hygiene bay does one a night. It stays better until morning.', act: 'Polish it', better: true, back: to, onBack: off, onTake: u => { if (phase !== 'path') return; nights.polish(n, u); did('card'); got(); } }); };
  const trim1 = (to, off) => { now = null; screens.choose(page, n, { title: 'Leave which one at home?', line: 'Theo looks after it till morning. The others turn up more often.', act: 'Leave it with Theo', back: to, onBack: off, onTake: u => { if (phase !== 'path') return; nights.trim(n, u); did('card'); again(); } }); };
  const polishes = () => n.polish > 0 && n.bag.some(c => !c.up), trims = () => n.trim > 0 && n.at < 0 && n.bag.length > 5;
  /* the last night has one way down, so nobody's asked which */
  async function straight() {
    if (n.at < 0 && polishes()) return polish1('Not tonight', () => { if (phase !== 'path') return; n.polish = 0; again(); }); if (trims()) return trim1('Not tonight', () => { if (phase !== 'path') return; n.trim = 0; again(); });
    nights.go(n, 0); settle(); await off(); stop({ came: true });
  }
  let plain = false;
  const STAGE = {
    path() {
      if (R === LAST) return straight();
      // the map is drawn by the second script. If that won't come, there's a plain one
      if (!more2() && !plain) { const night = n, on = () => { if (!closed && phase === 'path' && n === night) again(); }; plain = true; page.fetching(more()).then(on, on); return; }
      now = screens.map(page, n, { gave, trail: more2() && more2().trail, sky: more2() ? more2().packing.tonight(n) : n.mood ? MOODS[n.mood].name : '', art: W.map(Math.min(3, save.far(TALE()))), text: lesson('path') || (n.path.stops.flat().some(s => s.kind === 'tough') ? lesson('tough') : ''), W, sound, again,
      onGo: async (k, walk) => { if (phase !== 'path') return; now = gave = null; const way = walk(); nights.go(n, k); did(); if (k) rode(); await Promise.all([way, k ? null : W.goOn(1310)]); if (closed) return; setPhase('act'); $('panel').hidden = true; page.layout(); const walk1 = await onward(k); if (closed) return; stop({ came: true }); if (walk1) walk1.open(); },
      onPolish: polishes() ? () => { if (phase !== 'path') return; sound.play('tap'); polish1('Back to the path', again); } : null,
      onTrim: trims() ? () => { if (phase !== 'path') return; sound.play('tap'); trim1('Back to the path', again); } : null,
      onStalls: R === 'fair' && n.betAt !== n.at && nights.money(n) >= 10 ? () => { now = null; window.BoardsPocket_fair.stalls({ page, n, sound, phase: () => phase, did, again }); } : null }); if (more2() && chat.words) more2().lamp($('panel'), k => save.has(k), chat.words.lamps, new Date().getDay()); },
    pick() {
      screens.pick(page, n, { text: lesson('pick'), title: n.at < 0 ? 'From your dental lab' : 'Take one with you', onTake: k => { if (phase !== 'pick') return; nights.take(n, k); did('card'); if (k === null) next(); else got(); }, onReroll: () => { nights.reroll(n); did('deal'); again(); } });
    },
    charm() { screens.charm(page, n, { text: lesson('charm'), onTake: k => { if (phase !== 'charm') return; nights.wear(n, k); did('card'); if (k === null) next(); else got(); } }); },
    camp() {
      if (R === LAST) return fire(); const trial = JSON.parse(JSON.stringify(n)), heal = nights.camp(trial, 'rest').hp - n.hp;
      screens.camp(page, n, { text: lesson('camp'), heal, pal: n.helper && more2() ? { name: GERM.of(n.helper.id).name, face: more2().face(W, n.helper.id), text: n.hp < n.max ? `Heal ${Math.min(6, n.max - n.hp)}. And it found $25 for you.` : 'It found $25 for you.' } : null,
        onTalk: async () => { if (phase !== 'camp') return; const was = n.hp, says = more2().packing.fireside(n); nights.camp(n, 'talk'); did(); setPhase('act'); $('panel').hidden = true; page.layout(); W.help(); sound.play('friend'); await page.bubble(() => W.timPos(3), says, 1600 + says.length * 38); if (closed) return; if (n.hp > was) page.popup(W.timPos(2.2), `+${n.hp - was}`, 'heal'); stop(); },
        onRest: async () => { if (phase !== 'camp') return; nights.camp(n, 'rest'); did(); setPhase('act'); $('panel').hidden = true; page.layout(); await W.sleep(); if (heal) page.popup(W.timPos(2.2), `+${heal}`, 'heal'); sound.play('heal'); await W.wait(400); stop(); },
        onPolish: () => { sound.play('tap'); screens.choose(page, n, { title: 'Polish which one?', line: 'It stays better for the rest of tonight.', act: 'Polish it', better: true, back: 'Back', onBack: again, onTake: u => { if (phase !== 'camp') return; nights.camp(n, 'polish', u); did('card'); got(); } }); },
        onClean: () => { sound.play('tap'); screens.choose(page, n, { title: 'Leave which one?', line: 'It stays behind for the rest of tonight.', act: 'Leave it here', back: 'Back', onBack: again, onTake: u => { nights.camp(n, 'clean', u); did('card'); again(); } }); } });
    },
    peddler() {
      screens.peddler(page, n, { text: lesson('peddler'), money: nights.money(n), onBuy: k => { nights.buy(n, k); did('spend'); W.cheer(1); again(); },
        onSell: () => { sound.play('tap'); screens.choose(page, n, { title: 'Take which one?', line: 'The snail keeps it for the rest of tonight.', act: `Hand it over for $${n.shop.remove}`, back: 'Back', onBack: again, onTake: u => { nights.sell(n, u); did('spend'); again(); } }); },
        onLeave: () => { if (phase !== 'peddler') return; nights.leave(n); did(); next(); } });
    },
    encounter() {
      const m = n.meeting, done = async (before, k, c) => { did('card'); if (n.meeting && (n.meeting.owes || n.meeting.asked)) return again(); if (!weekly) memory.chose(save, met, k, Date.now()); gave = more2() && more2().gave(n, k, n.hp - before, c, (t, how) => page.popup(W.timPos(2.2), t, how)); if (k === 'tip') coins(); else sound.play(n.hp > before ? 'heal' : 'set'); W.got(); await bye(k); if (!closed) stop(); }; met = m.scene;
      const walk = async () => { did(); await bye('no'); if (!closed) stop(); };
      if (m.owes) return screens.choose(page, n, { title: m.owes.remove ? 'Leave which one?' : 'Which one?', line: m.owes.remove ? m.owes.instrument ? 'Hand one over, and pick a better one.' : 'It stays behind for the rest of tonight.' : 'It stays better for the rest of tonight.', act: m.owes.remove ? 'Hand it over' : 'Polish it', better: !m.owes.remove, back: 'Never mind', onBack: () => { if (phase !== 'encounter') return; nights.offer(n, null); walk(); }, onTake: u => { if (phase !== 'encounter') return; const c = n.bag.find(c => c.u === u); nights.offer(n, u); done(n.hp, m.took, c); } });
      if (m.asked) return riddle();
      screens.encounter(page, n, { onMeet: k => { if (phase !== 'encounter') return; const hp = n.hp, id = m.from[k]; nights.meet(n, k); done(hp, id); }, onLeave: () => { if (phase !== 'encounter') return; nights.leave(n); walk(); } });
    },
  };
  /* the last night's camp (last.js) */
  const fire = () => window.BoardsPocket_finale.last.camp(page, { staff: save.staff, pals: memory.friends(save).length }, async () => { if (phase !== 'camp') return; nights.camp(n, 'rest'); did(); setPhase('act'); $('panel').hidden = true; page.layout(); await W.sleep(); if (!closed) stop(); });
  /* someone on the way down asks one */
  function riddle() {
    if (!cur) { readPlan(); cur = weekly ? { q: weekly.next() } : queue.next(Q, context()); if (!cur) return none(); queue.asked(Q, cur); keep(); }
    const who = sceneOf(n.meeting.scene); now = sheet.ask(page, engine, { q: cur.q, riddle: !weekly, weekly: !!weekly, line: weekly ? weekly.line() : who.asks || 'A riddle', onPick: () => sound.play('pick'), onLock: answered }); setPhase('question'); sound.asking(true);
    function answered(sure, pick, shown) {
      if (phase !== 'question') return; setPhase('verdict'); const { q } = cur, ok = record(weekly ? sure : null, pick), was = nights.money(n); nights.reply(n, ok); if (!weekly) memory.chose(save, who.id, 'riddle', Date.now()); cur = null; settle(); sound.play(ok ? 'right' : 'wrong', 1); if (ok) W.cheer(2); else W.flinch();
      sheet.tell(page, engine, { q, pick, shown, ok, sure: false, head: ok ? 'Right!' : 'Not this time', sub: `${ok ? 'A charm for you.' : `$${nights.money(n) - was} for trying.`} ${who.bye[ok ? 'right' : 'wrong'] || ''}${known(ok, q)}`, to: 'Carry on', onDone: () => { sound.asking(false); if (weekly && !weekly.next()) endWeek(); else next(); } });
    }
  }
  /* the pay, and what the night brought */
  async function ending() {
    $('hud').hidden = $('play').hidden = true; if (R === LAST) { await finale('evening'); if (closed) return; /* its film ends in the practice: back to where the night was, for the end of it */ if (inside) { down(); if (e.won) W.sprout('layer', 4); dressed(); } } sound.song(e.won ? 'theme' : 'night'); const won = e;
    try { await page.fetching(more()); } catch (x) { /* the plain one */ } if (closed || e !== won) return; (more2() || screens).pay(page, sound, { W, url, e, n, missed, at: { where: NAME(), ...who1() }, onKeep: id => { sound.play('pick'); save.setCarry(id); }, to: 'Back to your practice', still: W.calm, onDone: async () => { if (phase !== 'end' || e !== won) return; setPhase('act'); const t = await ride({ home: won, clear: far(R) > 2 }); if (t) await t.covered; if (closed) return; $('panel').hidden = true; if (e.story) await tell(e.story, 'after'); if (closed) return; home(); } }); setPhase('end'); sync.rewards(page);
    const pay = page.el.querySelector('.dp-pay');
    won.bonus.then(r => {
      const text = rewards.receipt(r);
      if (!text || !pay?.isConnected || closed || e !== won) return;
      const line = document.createElement('p'); line.setAttribute('role', 'status'); line.textContent = text; pay.after(line);
    });
  }

  /* ---------- the story ---------- */
  /* a scene of it, in the practice, with whoever it's about in the chair, unless it's been read: k is which night, when is 'before' or 'after'. The very last is a film (world/ending.js), or these words when it can't be fetched. Its words are in the second script: without that, the night goes on, and it's told another time */
  async function tell(k, when) {
    if (!k || save.has(told(k, when)) || closed) return; try { await page.fetching(more()); } catch (e) { return; } const end = k + when === '3after' && intro; if (end) await page.fetching(fetched()).catch(() => { /* its film comes with it: in words, then */ }); if (closed) return; const { STORY, FACES } = more2().tale, T = STORY[R], lines = T.nights[k - 1][when], faces = T.faces || FACES; await setting(T.who); if (closed) return; const reel = end && more2().endings(R), read = () => { save.mark(told(k, when), when === 'after' ? memory.first(Date.now()) : 1); setPhase('act'); $('panel').hidden = true; page.layout(); if (when === 'after') { fed = true; sound.song(W.sky.part); } };
    if (reel && await intro.staged(reel, R)) return closed || read(); await speak(T.name, lines, (kind, on) => W.still(T.pic || T.who, faces[kind][on ? 1 : 0])); if (!closed) read();
  }
  /* the practice with nobody waiting, for a scene. who: lies in the chair, and is nowhere else. Done when the ride home has opened on it, so none of the scene goes by behind it */
  const setting = who => { setPhase('act'); page.quiet(); $('hud').hidden = $('play').hidden = true; W.wide(false); W.scene('practice'); inside = true; day.look(); const f = floor(); W.showRooms(save.levels, { ...f, regulars: f.regulars.filter(id => id !== who), waiting: [], chair: day.pocket(who) }); things.refresh(); sound.start(); return landed(); };
  /* a scene in words: done when it's been read, or skipped */
  function speak(name, lines, face) {
    W.scene('practice'); sound.air('practice', outside); sound.song('story');
    return new Promise(done => { screens.talk(page, { name, lines, face, still: W.calm, onLine: i => { if (i) sound.play('page'); const m = lines[i][3]; if (m !== undefined) sound.mood(m); }, onDone: () => { if (phase === 'talk') done(); } }); setPhase('talk'); });
  }
  /* the end of the story, a part at a time (rules/finale.js says when, regions/finale.js has it). Gives the part that was seen, or null. What can't be fetched is told another time: gone, so it isn't asked for again today */
  async function finale(when) {
    const k = intro && !gone ? finis.due(save, when, Date.now()) : null; if (!k) return null; const id = k in finis.LATER || Object.values(finis.SEASONAL).includes(k) ? 'every' : LAST; setPhase('act'); $('panel').hidden = true; page.layout();
    try { await page.fetching(Promise.all([more(), fetched(LAST).then(() => id === LAST || fetched(id)), W.people()])); } catch (e) { gone = true; return null; } if (closed) return null; await setting(); if (closed) return null; const F = window['BoardsPocket_' + id], T = F.WORDS[k], reel = more2().endings(id).find(f => f.id === k);
    if (reel) { if (!await intro.staged(reel, id)) { gone = true; return null; } } else await speak(T.names, T.lines, F.face(W)); if (closed) return null;
    finis.mark(save, k, Date.now()); if (k === 'home5') picked = 'gumwood'; sync.soon(); setPhase('act'); $('panel').hidden = true; page.layout(); sound.song(W.sky.part); return k;
  }
  /* somebody has something to say that isn't about tonight: one of the friendship scenes (rules/friends.js says whose and when). Without its words, another day */
  async function friend(when) {
    const d = friends.due(save, when, Date.now(), chat.all()); setPhase('act'); $('panel').hidden = true; page.layout(); let L; try { [, L] = await page.fetching(Promise.all([more(), W.lines(), W.people()])); } catch (e) { shy = true; return; } if (closed) return;
    await setting(); if (closed) return; const { m = '', l } = L.friends[d.id][d.n - 1], names = { null: chat.name(d.id) }; l.forEach(([w]) => { if (w && w !== 'you') names[w] = chat.name(w); });
    await speak(names, l.map(([w, t], i) => [w, w && w !== 'you' ? w : d.id, t, i ? undefined : m]), chat.pic); if (closed) return; friends.mark(save, d, Date.now()); fed = true; sync.soon(); setPhase('act'); $('panel').hidden = true; page.layout(); sound.song(W.sky.part);
  }
  const calls = when => !fed && !shy && !save.tonight && friends.due(save, when, Date.now(), chat.all());
  /* on the way down: whatever the story has for this evening, and then tonight */
  async function evening() { fed = false; if (calls('evening')) await friend('evening'); while (!closed && await finale('evening')) { /* there may be another */ } if (!closed) lobby(); }
  /* the night was won and the game closed before the end of it was told */
  const owed = () => { for (const r of places()) { const k = Math.min(3, far(r)); if (k && save.has(told(k, 'before', r)) && !save.has(told(k, 'after', r))) { R = r; return k; } } return 0; };
  /* everything past the first night is drawn from the region's own sheet, which comes in behind the title. The first needs the place, and none of its pictures */
  const lost = () => { if (!closed) stuck(NAME() + ' couldn’t load. Check your connection and open the game again. Everything you’ve earned is saved.'); return false; };
  async function arrived(first) { try { await page.fetching(first ? script() : fetched(), `Walking down to ${NAME()}…`, 90000); } catch (e) { return lost(); } return !closed; }
  /* the ride down there, or home (trip.js): over everything, while what's behind it changes. The script comes in behind the practice; if it isn't here in a moment, it goes without. landed(): what's behind is ready, so it opens. Whoever sets the next scene says so */
  let trip = null; const rides = () => { for (const k of ['trip', 'trip-' + R]) new Image().src = url(k + '.webp'); return Promise.all(['load.js', 'trip.js'].map(f => engine.loadScript(url(f)))); };
  async function ride(o) {
    try { await Promise.race([rides(), new Promise((_, no) => setTimeout(no, 1200))]); if (closed) return null; trip = window.BoardsPocketTrip(page.el, url, { id: R, name: NAME(), who: who1(), ...o }); } catch (e) { trip = null; } return trip;
  }
  async function landed() { const t = trip; if (!t) return; trip = null; t.arrive().catch(() => t.drop()); await t.opening; if (!closed && !t.home) sound.play('land'); }
  async function rideDown(first, o) {
    const t = await ride(o); if (closed) return false; if (!t) { $('panel').hidden = true; return arrived(first); } t.covered.then(() => { if (!closed) $('panel').hidden = true; });
    try { await t.go(script, !first && fetched); } catch (e) { trip = null; t.drop(); return lost(); } return !closed;
  }

  /* ---------- before and after a night ---------- */
  /* what tonight will be. The same until it's begun, however often it's looked at */
  function plan() {
    const night = save.fights + 1, teach = night > 10 ? 0 : night, far = save.far(TALE()), last = R === LAST, story = night > 1 && far < 3 && !last ? far + 1 : 0, pals = memory.friends(save).map(id => ({ id, nights: save.far('with:' + id) })), moods = Object.keys(MOODS).filter(k => k !== 'friends' || pals.length);      // Old friends waits for one
    const back = memory.returned(save), at = (night * 7 + 3) % moods.length, mood = night > 1 && !story && !back && !last && taught(teach, 'mood') ? moods[at] : null, pair = mood && save.staff.includes('rosa') ? [mood, moods[(at + 1 + night % (moods.length - 1)) % moods.length]] : null, names = [];
    return { night, teach, story, at: R, where: NAME(), ...who1(), places: last ? [] : places().map(id => ({ id, name: REGIONS.find(r => r.id === id).name, far: save.far('story:' + id), next: id === due() })), closed: last ? [] : closing(id => save.far('story:' + id)), mood, pair: pair && pair.map((mood, i) => { const p = person([], { seed: `night:${night}:${i}` }, names); names.push(p.name); return { mood, name: p.name, p }; }), kits: taught(teach, 'kit') ? Object.keys(KITS).filter(k => !KITS[k].region || save.far('story:' + KITS[k].region) > 2) : ['student'], pals, was: save.pack, deep: far > 2 && !story && !last && taught(teach, 'depth') ? kit => save.far(`depth:${R}:${kit}`) + 1 : null, back: back && !last, solace: save.solace && !last && taught(teach, 'charm'), carry: save.carry && Object.hasOwn(CHARMS, save.carry) ? save.carry : null, book: books(night) };
  }
  /* which of the first ten nights the next one is; 0 when they're over */
  const teaching = () => save.fights > 9 ? 0 : save.fights + 1;
  const pool = () => Object.keys(DEF).filter(id => DEF[id][0].first || save.has('tool:' + id));
  let shown = '', packed = null, booked = [0, 0];      // packed, booked: what's been picked on tonight's sheet so far (ui/pack.js), and which of Rosa's two, for which night. Kept until it begins, whatever else is looked at first
  const looks = () => JSON.stringify([save.tonight, save.money, save.level, save.levels, save.fights, save.day, save.chair, save.read, save.carry, save.things, save.staff, placed.kept(save), Object.keys(THINGS).map(k => save.far('thanks:' + k))]);
  /* another device had played on: what's on screen between nights says so. A night being played stays as it is */
  function refresh() { if (closed || shown === looks()) return; ({ title: lobby, home: () => home(true), place: () => { shown = looks(); W.showRooms(save.levels, floor(), true); things.again(); }, people: () => chat.show(), waiting, rooms: () => rooms(), decor: () => decor(), board: () => goals.show(), opening: () => intro.again() }[phase] || (() => {}))(); }
  /* tonight, or the night that was left in the middle: a sheet over the practice */
  function lobby() {
    stand(); W.wide(false);
    const onBack = () => { if (phase !== 'title') return; sound.play('tap'); home(true); };
    const was = tonight.unpack(save.tonight); if (!was && save.tonight) save.night(null);
    if (was) screens.resume(page, was.night, save.fights, was.given, { onCarry: () => carry(was), onEnd: () => { save.night(null); sync.soon(); sound.play('tap'); lobby(); }, onBack });
    else {
      const t = plan(), some = t.kits.length > 1 || t.pals.length || t.deep, P = more2(); if (packed) t.was = packed.choice(); t.two = booked[0] === t.night ? booked[1] : 0; const pack = P && some ? P.packing.pack(W, t, lesson) : null; packed = pack; number = t.teach; t.lessons = { mood: t.mood && (P || !some) ? lesson('mood') : '' }; if (!P && t.night > 1) more().then(() => page.lifted).then(() => { if (!closed && phase === 'title') lobby(); }, () => { /* he goes as he is */ });
      if (t.pair) t.pair.forEach(g => { g.face = day.face(g.p)('calm'); }); (P && t.night > 1 ? P : screens).tonight(page, save, t, { pack, W, url, sound, onPlace: id => { if (phase !== 'title') return; sound.play('page'); picked = id; lobby(); page.$('at-' + id).focus(); }, onTap: () => sound.play('pick'), onPair: i => { booked = [t.night, t.two = i]; }, onGo: go => begin(t.pair ? { ...t, mood: t.pair[t.two].mood } : t, pack ? pack.choice() : {}, go), onRead: () => { if (phase !== 'title') return; sound.play('tap'); library(lobby); }, onBack });
    }
    setPhase('title');
  }
  /* what he has on, who's along, and tonight's weather: once the second script is here, which it nearly always is by now */
  const more2 = () => window.BoardsPocketMore && look && window.BoardsPocketMore;
  function dressed() { const night = n, on = () => { const P = more2(); if (closed || n !== night || !P) return; W.wear(P.wear(n.kit, n.helper && n.helper.id)); W.weather(P.weather(n.mood, n.family)); }; W.wear(null); W.weather(null); if (more2()) on(); else more().then(on, () => { /* he goes as he is */ }); }
  /* down there */
  function down() { inside = false; chat.night(); more().catch(() => { /* nothing to notice, tonight */ }); W.go(R); W.oil(save.has('home5')); if (R === LAST) W.sprout('layer', 0); W.well(save.far(TALE()), save.far(FLOWERS())); W.wrapper(save.has(told(1, 'after')) && !save.has('wrap:' + R)); W.scene('fight'); W.reset(); }
  const music = () => { sound.start(); sound.play('lock'); below(); $('panel').hidden = true; };
  /* go: the page he's leaving from plays the headlamp and him going in, and is dark by the end (ui/oper.js). With something to be said first, or from the first night's plain page, it's put up for that alone. It stays until the ride has covered it */
  async function dive(t, kit, pal, go) {
    sound.start(); below(); if (go) return go(); await Promise.race([more().catch(() => 0), new Promise(f => setTimeout(f, 1500))]); if (closed) return; const P = more2(); if (P) await P.dive(page, { W, url, sound, at: R, where: t.where, kit, pal: pal && pal.id }); else $('panel').hidden = true;
  }
  async function begin(t, { kit = 'student', helper = null, depth = 0 }, go) {
    if (phase !== 'title') return; if (R !== LAST) save.mark(TURN(), save.far(TURN()) + 1); const pal = helper && t.pals.find(p => p.id === helper); e = null; setPhase('act'); page.layout(); if (t.teach !== 1 && t.story && !save.has(told(t.story, 'before'))) { go = null; music(); if (!await arrived()) return; await tell(t.story, 'before'); if (closed) return; } await dive(t, kit, pal, go); if (closed) return; if (!await rideDown(t.teach === 1, { story: t.story })) return;
    down(); picked = null; n = nights.create({ seed: Math.floor(Math.random() * 1e9), region: R, story: t.story, kit, depth, helper: pal && { ...pal }, mood: t.mood, rooms: Object.fromEntries(Object.entries(save.levels).filter(([r]) => NIGHT[r])), staff: save.staff, pool: pool(), solace: t.solace, gentle: t.back, carried: t.carry, teach: t.teach, mode: save.mode, want: ((save.board || {}).jobs || []).map(j => j && /^use:/.test(j.id) && j.id.slice(4)).find(Boolean) || null }); if (t.kits.length > 1 || t.pals.length || t.deep) save.setPack({ kit, helper: helper || '', depth }); packed = null; dressed();
    { const r = notes.forNight(save.read, t.night), more = byDay(save.levels, 'library', 'pay'); if (r && more) n.read = { units: r.units.slice(), pay: more, sum: 0 }; } save.setCarry(null);
    if (t.solace) save.setSolace(false); save.began(); number = save.fights; const A = engine.state.arcade; if (A && A.plays) { A.plays[ID] = (A.plays[ID] || 0) + 1; engine.save(); }
    Q = queue.start(); missed = []; given = 0; cur = null; if (t.teach === 1 || R === LAST && n.stage === 'path' && !polishes() && !trims()) nights.go(n, 0);      // the first night has no path: one germ, and that's the night. Nor has the last one
    startNight(n); settle(); setPhase('act'); page.layout(); await landed(); if (closed) return; if (n.stage === 'fight') return stop(); stop({ came: true });
  }
  /* a night from the save: the same stop, and in a fight the same foes, the same hand, the same question */
  async function carry(was) {
    if (phase !== 'title') return; music(); setPhase('act'); if (!await rideDown(was.night.teach === 1, { back: true, story: was.night.story })) return; down(); ({ night: n, q: Q, given } = was); startNight(n); dressed(); e = null; number = save.fights; missed = was.missed.map(i => bank.byId.get(i)).filter(Boolean); coached = true;
    const q = was.asked && bank.byId.get(was.asked.id); cur = q ? { ...was.asked, q } : null; page.layout(); await landed(); if (closed) return; stop({ back: true });      // no question: it was between two, or that one left the bank since
  }

  /* The weekly path uses the ordinary fight rules and recorder, but no rooms, story, pay or ordinary night slot.
     Stop at the last question. A short run leaves the rest of the same set to answer back upstairs. */
  let weekly = null, finishWeek = null;
  const leaveText = $('leave').querySelector('p').textContent;
  async function playWeek(data, finish, retry) {
    weekly = require('./rules/weekly.js')(data, store, bank);
    if (!weekly) return retry('A question or picture is missing. Reload the hub to get the latest set.');
    finishWeek = finish;
    if (weekly.clinic || !weekly.next()) return endWeek();
    R = data.week.region; setPhase('act'); music();
    if (!await rideDown(false, { back: !!weekly.was })) return;
    down(); const was = weekly.was;
    n = was ? was.night : nights.create(data.week); Q = was ? was.q : queue.start(); cur = null;
    missed = []; given = 0; number = 0; dressed(); keep(); await landed(); if (closed) return; stop({ back: !!was, came: !was });
  }
  async function endWeek() {
    if (closed || !weekly) return;
    $('panel').hidden = true; setPhase('act'); sound.asking(false); sound.heat(0); scene.turn(false);
    if (S) await scene.idle();
    if (closed) return;
    stand(); W.wide(false); weekly.save(false); rounds();
  }
  function rounds() {
    const q = weekly.next();
    if (!q) {
      const w = weekly; weekly = null; cur = now = null;
      return finishWeek(w.score(), () => { w.reset(); weekly = w; rounds(); });
    }
    cur = { q }; setPhase('question');
    now = sheet.ask(page, engine, { q, weekly: true, line: weekly.line() + ' · Back at the clinic', onPick: () => sound.play('pick'), onLock(sure, pick, shown) {
      if (phase !== 'question') return;
      setPhase('verdict'); const ok = put(q, pick, sure); weekly.answer(q.id, sure, ok); sound.play(ok ? 'right' : 'wrong');
      sheet.tell(page, engine, { q, pick, shown, ok, sure, head: ok ? 'Right!' : 'Not this time', sub: 'Weekly challenge', to: weekly.next() ? 'Next question' : 'Check my score', onDone: rounds });
    } });
  }
  /* ---------- the practice ---------- */
  let inside = false;
  /* everything is over, and Timmy is here: who's in, and which rooms stand. Coming in from the night or the door, it's all set out afresh */
  function stand() {
    const came = !inside, back = phase !== 'load', first = !W.here('people'); n = S = e = cur = now = later = ready = null; where(); number = save.fights > 10 ? 0 : save.fights; day.look(); shown = looks(); $('hud').hidden = $('play').hidden = true; page.quiet();
    if (came) W.scene('practice'); W.showRooms(save.levels, floor(), !came); chat.load(); things.leave(); things.refresh(); inside = true; if (came) { chat.visit(); memory.back(save, Date.now()); sound.start(); sound.air('practice', outside); sound.song(W.sky.part); if (back) sound.play('door', 0, .2); }
    landed(); if ((Object.keys(save.goods).length || save.town.length) && !W.here('decor')) W.decor().then(s => { sets = s; if (closed) return; radio(); things.refresh(); $('look-pot').hidden = !things.any(); }).catch(() => { /* the next time by day asks again */ });
    // the faces come in behind the first look at the place. Without them the patients are there all the same
    if (first) W.people().then(() => { if (closed) return; if (phase === 'waiting') waiting(); $('look-pot').hidden = !things.any(); }).catch(() => { /* the next time by day asks again */ });
  }
  /* everyone who's in: the ones with a case (day.js) and the ones you know by name (chat.js) */
  const floor = () => ({ ...day.floor(!save.fights && 'marlo'), ...chat.people(), town: save.town, ticks: save.has('home4') });
  const DAYTIME = { morning: 'day', evening: 'evening', night: 'night' };
  /* nothing over it: the three things there are to do. still: it was here already */
  function home(still) {
    if (save.lent) { save.keep(); sync.soon(); }
    if (!still && finis.due(save, 'day', Date.now()) && intro && !gone) return finale('day').then(() => { if (!closed) home(); }); if (!still) { if (calls('day')) return friend('day').then(() => { if (!closed) home(); }); fed = false; } stand(); if (!still) friends.meet(save, Date.now(), chat.all()); W.wide(true); const was = save.tonight && tonight.unpack(save.tonight), t = was ? null : plan(), who = day.list(), wait = who ? who.waiting.length : 0, can = Object.keys(ROOMS).map(k => save.next(k)).filter(Boolean), some = can.filter(x => save.money >= x.cost).length, { s, part } = W.sky;
    const go = f => () => { if (phase !== 'home') return; sound.start(); sound.play('tap'); f(); };
    page.home({ day: today(), dark: W.sky.part === 'night', money: save.money }, [
      { id: 'tonight', name: was ? 'Carry on tonight' : 'Go down tonight', more: was ? `Night ${save.fights}, right where you left it` : intro && finis.HINT[finis.due(save, 'evening', Date.now())] || R === LAST && finis.HINT.seat || !save.has('home3') && finis.next(save, Date.now()) || [t.story || !save.fights ? t.name : `Patient ${save.level}`, t.where, t.pair ? 'Rosa booked two' : t.mood && MOODS[t.mood].name].filter(Boolean).join(' · '), go: go(was ? lobby : evening) },
      ...(who ? [{ id: 'see', name: who.chair ? 'In the chair' : 'See a patient', more: who.chair ? `Carry on with ${who.chair.name}` : wait ? `${wait} waiting` : 'All seen today', n: who.chair ? 0 : wait, go: go(waiting) }] : []),
      { id: 'build', name: 'Build', more: sides.town() && !save.has('seen:fund') ? 'New: the harbor fund' : !can.length ? Object.keys(STAFF).some(id => !save.staff.includes(id)) ? 'People and the town' : 'The harbor fund' : some ? `${some} you can afford` : `Next: $${Math.min(...can.map(x => x.cost)).toLocaleString('en-US')}`, go: go(() => rooms()) },
      ...(taught(teaching(), 'board') ? [{ id: 'goals', name: 'Notice board', more: goals && goals.ready() ? 'Something’s finished' : save.has('home3') && finis.next(save, Date.now()) || 'Jobs and the almanac', n: goals ? goals.ready() : 0, go: go(() => board()) }] : [])]);
    $('look-pot').hidden = !things.any(); setPhase('home'); view.show(); if (!still) greet(s); if (goals) goals.came();
  }
  /* the first visit of each season has one short look at the street. Nothing waits for it */
  function greet(s) { const k = 'season:' + s.name; if (save.far(k) >= s.year) return; save.mark(k, s.year); page.say(`It’s ${s.name} in Crown Harbor.`); page.shout(`It’s ${s.name}!`, 'gold'); W.glance(); }
  /* the sheets of Build */ const BUILDS = ['rooms', 'decor', 'people', 'fund'];
  /* a sheet the second script draws: at once when it's here, else as soon as it is */
  async function soon(f) { const from = phase; try { if (!more2()) await more(); } catch (e) { if (phase === from) page.shout('It won’t open. Try again', ''); return; } if (!closed && phase === from) f(); }
  let townVisit = 0;
  $('class').onclick = () => soon(() => {
    if (phase !== 'home') return;
    sound.play('door'); stand();
    const active = ++townVisit;
    const openTown = more2().classmates({ page, sound, save, sync, goals, world: W, stand, to: setPhase, home: home0, look: view.show,
      on: () => !closed && phase === 'class' && active === townVisit, play: playWeek, ...more2().classTown({ save, sync, world: W, fetched }) });
    openTown();
  });
  /* jobs, milestones and the almanac (ui/board.js): from the button, or the board out in front */
  const board = () => { if (phase === 'home') soon(() => goals.show()); };
  const home0 = () => { if (phase === 'visit' || phase === 'class') W.rest(); sound.play('tap'); home(true); };
  function waiting() {
    stand(); W.wide(false); const who = day.list(); if (!who) return home(true);
    screens.waiting(page, who, { onCall: id => { if (phase !== 'waiting') return; sound.play('door'); day.call(id); }, onCarry: () => { if (phase !== 'waiting') return; sound.play('page'); day.carry(); }, onMore: () => { if (phase !== 'waiting') return; sound.play('door'); day.more(); waiting(); }, onBack: home0, onPaper: () => paper(waiting) }); setPhase('waiting');
  }
  /* The Harbor Molar. back: where it was picked up */
  const today = () => { const { s, part } = W.sky; return `${s.name[0].toUpperCase() + s.name.slice(1)} ${DAYTIME[part]}`; };
  async function paper(back) {
    const from = phase; if (from !== 'home' && from !== 'waiting') return; sound.start(); sound.play('page'); try { await more(); } catch (e) { if (phase === from) page.shout('No paper today', ''); return; } if (closed || phase !== from) return; stand(); W.wide(false);
    const M = window.BoardsPocketMore, t = chat.facts(), day0 = memory.today(Date.now()), i = M.issue(chat.words.molar, chat.words.back, t, { night: save.fights, id: day0 * 1000 + save.fights % 1000, said: k => save.said(k), say: (k, l) => save.say(k, l) }), fill = x => x && talking.fill(x, save);
    M.print(page, { ...i, head: i.head.slice(0, 2).map(fill), radio: fill(i.radio), letter: fill(i.letter) }, { day: today(), art: t.has('won') || t.has('lost') ? W.art.timmy : '', onBack: () => { if (phase !== 'paper') return; sound.play('page'); back(); } }); setPhase('paper');
  }
  function rooms(at, built) {
    if (!more2()) { soon(() => rooms(at, built)); return; } stand(); W.wide(false); more2().rooms(page, W, save, { at, built, url, calm: W.calm, sound, text: once('room'), onBuild: build, to: sides, onBack: home0 }); setPhase('rooms');
  }
  /* Build's sides (ui/tabs.js) */
  const side = f => () => { if (!BUILDS.includes(phase)) return; sound.play('page'); f(); }, sides = Object.assign([side(() => rooms()), side(() => decor()), side(() => chat.show()), side(() => town())], { town: () => save.has('home3') || !Object.keys(ROOMS).some(k => save.next(k)),
    /* what was bought a moment ago goes back, and whatever a wallpaper or a floor went over with it */
    back: side(() => { const l = save.lent, at = BUILDS.indexOf(phase); if (l) { for (const r in l.worn) if (save.wears(l.part, r) === l.id) save.dress(l.part, r, l.worn[r]); save.giveBack(); page.say(`${l.name}: given back.`); } sides[at](); }) });
  /* the harbor fund (ui/fund.js): something for the town, seen as it goes up; or a repair nobody will see */
  function town(at) {
    if (!more2()) return soon(() => town(at)); stand(); W.wide(false); const seen = !W.here('decor') && W.decor().then(s => { sets = s; if (!closed && phase === 'fund') town(at); }, () => { /* without some of the pictures, then */ });
    more2().fund(page, { save, at, url, calm: W.calm, sound, to: sides, name: chat.name, pic: k => more2().townPic(W, k), onBack: home0, onGive: () => { if (phase !== 'fund' || !save.give()) return; sync.soon(); sound.play('spend'); town('gift'); }, onFund: async k => {
      if (phase !== 'fund' || !save.fund(k, more2().TOWN[k].cost)) return; sync.soon(); setPhase('act'); sound.play('spend'); $('panel').hidden = true; page.layout(); await Promise.race([seen, W.wait(4000)]); if (closed) return; const { at } = more2().TOWN[k]; W.closer(at, 1.7);
      for (let i = 0; i < 3; i++) { await W.wait(420); if (closed) return; sound.play('hammer'); } W.showRooms(save.levels, floor(), true); W.mended(at); sound.play('built'); page.shout('Done!', 'gold'); await W.wait(2600); if (closed) return; W.rest(); town(k); } }); save.mark('seen:fund'); setPhase('fund');
  }
  /* the catalog. A thing that's bought is in your hand at once; a wallpaper or a floor asks which rooms */
  let open1 = 'harbor', last1 = null;
  function decor(at = open1) {
    if (!more2()) { soon(() => decor(at)); return; } open1 = at; stand(); W.wide(false); const show = lost => { more2().shop(page, sets, { save, lost, url, calm: W.calm, sound, still: k => W.still(k, 0, { amb: .34 }), last: last1, to: sides, text: sets ? once('decor') : '', at: open1, onSet: k => { sound.play('page'); open1 = k; last1 = null; }, onBuy: buy, onBack: home0 }); setPhase('decor'); };
    show(); if (!sets) W.decor().then(s => { sets = s; if (!closed) radio(); if (!closed && phase === 'decor') show(); }, () => { if (!closed && phase === 'decor') show(true); });
  }
  function buy(set, { id, name, price, most, part }) {
    if (phase !== 'decor') return; last1 = id; const roll = part !== 'things', had = save.goods[id], n = roll && had ? 1 : save.shop(id, price, most, name); if (!n) return decor(); sound.play(roll && had ? 'page' : 'spend'); if (!roll || !had) { if (roll) Object.assign(save.lent, { part, id, worn: Object.fromEntries(Object.keys(ROOMS).map(r => [r, save.wears(part, r)])) }); radio(id); }
    $('panel').hidden = true; if (roll) things.rolls({ part, id, name }, set); else things.take(`${id}:${n}`, set); view.show();
  }
  /* ---------- putting things down ---------- */
  const things = placing({ page, save, sync, sound, world: () => W, phase: () => phase, to: setPhase, leave: from => { W.rest(); if (from) return decor(from); home(true); $('look-pot').focus({ preventScroll: true }); }, shop: from => { W.rest(); decor(from || undefined); } });
  $('look-pot').onclick = () => { if (phase !== 'home') return; if (!more2()) return soon(() => $('look-pot').onclick()); sound.start(); sound.play('tap'); things.start(); view.show(); };
  const view = looking($('view'), { hand: things, buttons: ['closer', 'further', 'house'].map(k => $('look-' + k)), onButton: () => { sound.start(); sound.play('tap'); }, on: () => ['home', 'place', 'visit'].includes(phase), world: () => W, onTap: (x, y) => { if (phase === 'visit') return; if (phase === 'place') { things.tap(x, y); return view.show(); } if (chat.tap(x, y) || look && look.tap(x, y)) return; const at = W.spot(x, y); if (!at) return; sound.play('tap'); if ((at === 'wait' || at === 'op') && day.list()) waiting(); else if (at === 'library' && save.levels.library && shelves().length) library(home0, true); else rooms(at); } });
  const day = days({ engine, page, save, sync, sound, world: () => W, context: () => ({ ...context(), cases: casesOf.cases(engine.cases, bank, pictures) }), record: put, seen: (units, rows) => { if (goals) goals.visit(units, rows); }, phase: () => phase, to: setPhase, lesson, home: waiting, things: () => things.refresh() });
  const chat = chatting({ engine, url, page, save, sync, sound, world: () => W, phase: () => phase, to: setPhase, stand, lesson, taught: () => taught(teaching(), 'staff'), refresh: () => W.showRooms(save.levels, floor(), true),
    home: () => { if (phase === 'people') home0(); }, sides, paper: () => paper(home0), board });
  async function build(k, to) {
    if (phase !== 'rooms' || !save.buy(k, to)) return; setPhase('act'); sound.play('spend'); $('panel').hidden = true; page.layout();
    if (!W.here('rooms')) await Promise.race([W.rooms().catch(() => { /* the lawn until it's here */ }), W.wait(6000)]); if (closed) return;
    things.refresh(); await W.build(k, to, () => sound.play('hammer')); if (closed) return; sound.play('built'); page.shout(ROOMS[k].name + (to > 1 ? `, level ${to}!` : '!'), 'gold'); await W.wait(1300); if (!closed) rooms(k, true);
  }

  /* ---------- the library ---------- */
  /* a section of the hub's notes, read before a night, makes its unit's right answers worth more that night (learn/notes.js) */
  const shelves = () => notes.shelves(engine.readings, unitsOf(R)), unitName = id => { const l = engine.lectureById[id]; return l ? l.title : id; }, inShort = id => { const l = engine.lectureById[id]; return l ? l.short || l.title : id; };
  const open = night => ({ pay: byDay(save.levels, 'library', 'pay'), most: byDay(save.levels, 'library', 'sections'), units: (notes.forNight(save.read, night) || { units: [] }).units });
  function books(night) { if (!save.levels.library || !shelves().length) return null; const o = open(night); return { says: notes.worth({ ...o, read: o.units.map(inShort) }), more: o.units.length < o.most }; }
  /* back: where it was opened from */
  function library(back, fromHome) {
    if (!more2()) { soon(() => library(back, fromHome)); return; }
    const night = save.fights + 1, turn = f => (...a) => { if (phase !== 'library') return; sound.play('page'); f(...a); }; stand(); W.wide(false);
    const shelfs = () => { const o = open(night); more2().books.shelves(page, { ...o, url, calm: W.calm, place: NAME(), read: o.units.map(inShort), shelves: shelves().map(s => ({ ...s, name: unitName(s.id), n: notes.sections(engine.readings[s.id]).length, read: o.units.includes(s.id) })), back: fromHome ? 'Back to the practice' : 'Back to tonight', onOpen: turn(one), onBack: () => { if (phase === 'library') back(); } }); setPhase('library'); };
    const one = id => { const list = notes.sections(engine.readings[id]); more2().books.unit(page, { url, calm: W.calm, name: unitName(id), list, onRead: turn(i => page1(id, list[i])), onBack: turn(shelfs) }); };
    const page1 = (id, section) => { const now = () => notes.done(save.read, { night, unit: id, section: section.id, most: open(night).most }); more2().books.read(page, { url, calm: W.calm, name: unitName(id), section, counts: !!now(), onBack: turn(() => one(id)), onDone: turn(() => { const r = now(); if (r) { save.setRead(r); sync.soon(); sound.play('right', 1, .1); page.shout(`${inShort(id)}: $${open(night).pay} more`, 'gold'); page.say(`Right answers in ${inShort(id)} pay $${open(night).pay} more tonight.`); } if (r && !books(night).more) back(); else shelfs(); }) }); };
    shelfs();
  }

  /* ---------- buttons and keys ---------- */
  /* no files to play yet (sound/files.js `up`): nothing to turn on, so nothing to tap */
  const drawMute = () => { const on = hears(); $('mute').hidden = !sound.here; $('mute').innerHTML = icon(on ? 'on' : 'off'); $('mute').setAttribute('aria-pressed', on); }; drawMute();
  function hear(on) { save.setSound(on); sound.set(on); drawMute(); }
  $('mute').onclick = () => hear(!hears());
  /* from its top: the button it would open on is at the end */
  const dialog = id => { $(id).showModal(); $(id).scrollTop = 0; };
  /* why it's quiet, if it is: the game can't know about an iPhone's silent mode, only say so */
  const DOING = { off: 'Sound is off. Flip this to turn it on.', waiting: 'The sound starts with your next click.', held: 'Your browser is holding the sound back. Click anywhere to start it.', loading: 'Getting the sound…', lost: 'Some of the sound didn’t download. It keeps trying by itself.',
    on: `Sound is playing. Hear nothing? ${apple ? `Turn off silent mode on your ${apple}, and turn` : 'Check that this tab isn’t muted, and turn'} the volume up.` };
  const doing = () => DOING[sound.doing];
  /* the guide (guide.js). Settings asks again when it didn't come the first time */
  const guide = () => guide1 || (guide1 = engine.loadScript(url('guide.js')).then(() => { if (closed || tips) return; tips = window.BoardsPocketGuide.guide({ store, page, save, sync, sound, world: () => W, phase: () => phase, night: () => n, fight: () => S }); tips.at(phase); }).catch(e => { guide1 = null; throw e; }));
  const pace = () => { W.setSpeed(save.pref('quick', false) ? 1.6 : 1); W.steady = !save.pref('shake', true); };
  $('gear').onclick = () => { sound.start(); soon(() => more2().settings(page, { workshop: dev ? null : url.workshop, url, tips: () => tips, guide, save, sound, calm: W.calm, world: () => W, hears, hear, doing, simple, night: !!n, saved: () => sync.soon(), onShake: pace, onPace: pace, onErase: ['home', ...BUILDS].includes(phase) ? () => { save.erase(); sync.soon(); inside = false; if (intro) intro.fresh(); else home(); } : null })); }; $('end').onclick = endTurn; page.onAim = aim;
  let unpacked = null;
  $('bagBtn').onclick = () => soon(() => {
    const bag = more2().bag.open({ page, sound, n, number, money: given, along: more2().packing.along(n), refsHTML: engine.refsHTML, words: chat.words, calm: W.calm, pic: new URL(url('bag.webp'), document.baseURI).href, quick: unpacked === n }); unpacked = n;
    if (!chat.words) W.lines().then(words => { if (!closed) bag.words(words); }).catch(() => {});
  }); $('bagClose').onclick = () => $('bag').close();
  $('aboutBtn').onclick = () => { if (!S) return; $('aboutIn').innerHTML = screens.about(S.foes[scene.show.at], rules.sees(S, scene.show.at)); dialog('about'); }; $('aboutClose').onclick = () => $('about').close();
  /* a [data-back] tap is the hub's: it closes the game and shows the arcade again */
  const back = () => { const b = document.createElement('button'); b.setAttribute('data-back', ''); b.hidden = true; page.el.append(b); b.click(); };
  const leave = asked => { if (asked !== true && (!n || e)) back(); else {
    $('leave').querySelector('p').textContent = !save.saved ? 'This device couldn’t save your progress. Leaving may lose it.' : weekly ? 'Open Classmates and continue the weekly challenge on this device. Your regular night is saved separately.' : leaveText;
    $('leave').showModal();
  } };
  $('exit').onclick = () => leave(); $('stay').onclick = () => $('leave').close();
  function keys(ev) {
    if (closed || document.querySelector('.sh-name-dlg') || ev.defaultPrevented || ev.metaKey || ev.ctrlKey || ev.altKey || page.el.querySelector('dialog[open]')) return;
    const t = ev.target, mine = page.el.contains(t) || t === document.body || t === document.documentElement; if (!mine || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    if (ev.key === 'Tab') return trap(ev); if (ev.repeat && !(phase === 'place' && things.holding && /^Arrow/.test(ev.key))) return;
    const k = ev.key.toLowerCase(), d = +k, on = phase === 'question' ? now : phase === 'chart' ? day.sheet : null; let used = true;
    if (phase === 'opening' && (k === 'enter' || k === ' ') && t.closest?.('button')) return;
    if (phase === 'opening' && intro.key(k)) { /* the film's */ } else if (phase === 'place' && things.key(k)) view.show(); else if (k === 'escape') { if ([...BUILDS, 'class', 'visit', 'waiting', 'title', 'library', 'paper', 'board'].includes(phase)) home0(); else if (phase === 'place') { sound.play('tap'); W.rest(); home(true); } else if (phase !== 'home') leave(!(phase === 'opening' && intro.on === 'title')); } else if (['home', 'place', 'visit'].includes(phase) && view.key(k)) { /* looked around */ }
    else if (phase === 'home' && d >= 1 && d <= 4 && !ev.altKey && !ev.ctrlKey && !ev.metaKey) page.all('#dp-home button')[d - 1]?.click();
    else if (on && d >= 1 && d <= 5) on.pick(d - 1); else if (on && k === 's') on.lock(true); else if (on && k === 'n') on.lock(false); else if (phase === 'chart' && k === 'b') on.box();
    else if (phase === 'play' && d >= 1 && d <= 9) { if (S.choose) takeOne(d - 1); else playCard(d - 1); } else if (phase === 'play' && k === 'e') endTurn();
    else if (['play', 'question'].includes(phase) && /^arrow(left|right)$/.test(k) && page.up().length > 1) point(k === 'arrowleft' ? -1 : 1);
    else if (phase === 'path' && /^arrow(left|right)$/.test(k)) now.step(k === 'arrowleft' ? -1 : 1);
    else if (d >= 1 && d <= 9 && ['pick', 'charm', 'camp', 'peddler', 'encounter'].includes(phase) && page.all('#dp-panel :is(.dp-big,.dp-slot)')[d - 1]) page.all('#dp-panel :is(.dp-big,.dp-slot)')[d - 1].click();
    else if (k === 'enter' && phase !== 'peddler' && !page.fresh && !(t.closest && t.closest('button,summary,a')) && !$('panel').hidden && page.el.querySelector('#dp-panel .dp-go')) page.el.querySelector('#dp-panel .dp-go').click();
    else used = false;
    if (used) { ev.preventDefault(); ev.stopPropagation(); }
  }
  /* the hub's page is still behind the game: Tab goes round inside it */
  function trap(ev) {
    const f = page.all('button:not(:disabled),summary,a[href]').filter(b => b.tabIndex >= 0 && !b.closest('[inert]') && b.getClientRects().length); if (!f.length) return;
    const at = f.indexOf(document.activeElement); if (ev.shiftKey ? at <= 0 : at === f.length - 1 || !page.el.contains(document.activeElement)) { ev.preventDefault(); f[ev.shiftKey ? f.length - 1 : 0].focus(); }
  }
  document.addEventListener('keydown', keys, true);
  const seen = () => { if (document.hidden) sync.leave(); else sync.back(); };
  addEventListener('pagehide', sync.leave); document.addEventListener('visibilitychange', seen);

  function close() {
    if (closed) return; closed = true; sync.close(); document.removeEventListener('keydown', keys, true); removeEventListener('pagehide', sync.leave); document.removeEventListener('visibilitychange', seen);
    if (trip) trip.drop(); page.close(); sound.close(); if (W) W.close();
  }
  function stuck(text) {
    n = S = null; if (trip) trip = trip.drop(); if (W) W.close(); sound.song(null); sound.air(null); url.loader?.drop(); const l = $('load') || document.createElement('div'); l.id = 'dp-load'; l.innerHTML = '<div><p></p><button type="button" class="dp-go" data-back>Back to the hub</button></div>'; l.querySelector('p').id = 'dp-error'; l.querySelector('button').setAttribute('aria-describedby', 'dp-error');
    l.querySelector('p').textContent = save.saved ? text : 'The game stopped and this device couldn’t save your progress.';
    for (const child of page.el.children) if (child !== l && child !== $('storage')) child.inert = true; page.el.append(l); setPhase('stuck'); l.querySelector('button').focus();
  }

  /* a way out whatever went wrong (BUG-224): three clicks or keys that changed nothing, with no button to press, for 15 seconds */
  { let tries = 0, idle = 0; const moved = () => { tries = idle = 0; }, tried = () => { tries++; }, m = new MutationObserver(r => { if (r.some(x => x.target !== page.el && x.target.id !== 'dp-shade')) moved(); }); m.observe(page.el, { childList: true, subtree: true, characterData: true });
    page.el.addEventListener('pointerdown', tried, true); page.el.addEventListener('keydown', tried, true); let was = phase;
    const t = setInterval(() => { if (closed) { clearInterval(t); m.disconnect(); return; } if (phase !== was || document.hidden || phase === 'stuck') { was = phase; moved(); return; }
      if (tries < 3) return; if (page.all('button:not(:disabled)').some(b => b.getClientRects().length && !b.closest('[inert],#dp-tools'))) { moved(); return; }
      if (++idle >= 15) { console.error('Crown Harbor stopped in ' + phase); stuck('Crown Harbor stopped here. Your answers and money are saved. Open it again to carry on.'); } }, 1000); }

  const titles = engine.loadScript(url('open.js')); titles.catch(() => { /* it opens as it did before there was a title */ });
  (async () => {
    const step = k => url.loader?.step(k); step('code');
    try { await Promise.race([Promise.all([document.fonts.load('30px "Pocket Pixel"'), document.fonts.load('700 16px "Pocket Read"')]), new Promise(r => setTimeout(r, 2500))]); } catch (e) { /* the fallback font draws */ }
    if (closed) return; step('fonts');
    // the pictures some questions ask about; without them those questions are left to the bank, never asked blind
    try { await engine.figures(); } catch (e) { pictures = false; }
    if (closed) return; step('world'); bank = bankOf.make(engine.questions, pictures);
    try {
      const w = await world({ simple: pref == null ? null : simple.on, canvas: $('view'), root: page.el, url, when: () => ({ ...window.DP_WHEN, ...hour0 }), gone: () => closed, onLost: () => stuck('The graphics stopped on this device. Your answers and money are saved. Open the game again to carry on.') });
      if (closed) { w.close(); return; } W = w; fetched('gumwood').catch(() => { /* asked for again when a night begins */ });
    } catch (e) { if (!closed) { console.error(e); stuck('The game couldn’t start in this browser. Try another browser or device. Your questions are all in the Question Bank.'); } return; }
    step('season'); try { await W.season(); } catch (e) { /* on a plain lawn, then */ } if (closed) return;
    // the rooms that were bought are drawn from a sheet of their own. Nobody waits long for it: until it's here they look like they did before
    step('rooms'); { const coming = W.rooms().then(() => { if (!closed && phase === 'rooms') rooms(); }, () => { /* building one asks again */ }); if (save.rooms.length || save.levels.op > 1 || save.levels.wait > 1) await Promise.race([coming, new Promise(r => setTimeout(r, 4000))]); if (closed) return; }
    page.world(W); { let hour = ''; W.tick(() => { const k = W.sky && W.sky.part + W.sky.s.name; if (k === hour) return; const was = hour; hour = k; if (was && phase === 'home') { home(true); sound.song(W.sky.part); } }); } W.onsound = (name, x, late) => sound.play(name, 0, late, x); scene = acting(page, W, sound); hand = hands(page, sound, playCard, takeOne); $('faceMe').src = W.art.timmy; readPlan();
    step('icons'); { const i = new Image(); new Image().src = url('timmy.webp'); i.src = url('icons.webp'); try { await i.decode(); } catch (e) { /* they come in when they come */ } if (closed) return; }
    // a night left in the middle comes first. Everyone else lands in the practice
    const go = async () => { const o = owed(); if (o) { if (!await arrived()) return; url.loader?.drop(); await tell(o, 'after'); if (closed) return; } if (save.tonight || !intro && !save.fights) { stand(); lobby(); } else home(); };
    // the guide explains each new thing as it turns up. Nothing waits for it: until it's here, or without it, a new thing is one line on its sheet
    guide().catch(e => { console.warn(e); });
    step('title'); try { await titles; intro = window.BoardsPocketOpen.opening({ engine, page, save, sync, sound, world: W, fetched, more, phase: () => phase, to: setPhase, day, things, plan, begin, stand, home: () => home(), go, hear, inside: on => { inside = on; }, hour: h => { hour0 = h; }, outside, context }); await intro.title(); } catch (e) { console.error(e); intro = null; await go(); } if (closed) return;
    if (W.simple) simple.on = true; pace();
    sync.start(); more().catch(() => { /* the paper asks again */ }); rides().catch(() => { /* it goes without */ });
    url.loader?.arrive(page.el.querySelector('.dp-name'));
  })();
  return { close, get phase() { return phase; }, get fresh() { return page.fresh; }, get night() { return n; }, get region() { return R; }, fetched, get fight() { return S; }, get ended() { return e; }, get question() { return phase === 'chart' ? day.asking : cur && cur.q; }, get save() { return save; }, get world() { return W; }, get sound() { return sound; }, get day() { return day; }, get things() { return things; }, get chat() { return chat; }, get intro() { return intro; }, get tips() { return tips; }, dev: dev && { act: acted, draw() { scene.act([]); if (phase === 'play') hand.draw(S); }, refresh() { refresh(); }, pace: () => pace() } };
};
