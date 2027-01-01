/* Deep Pocket: the page. It asks the questions, runs the turn, and turns the rules' events into sound and motion. */
{
  'use strict';
  const $ = id => document.getElementById(id), body = document.body, KEY = 'deep-pocket-v1';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const { CARDS, RELICS, ROOMS } = DP, W = window.World;
  let save = { money: 0, rooms: [], level: 1, seen: [], fights: 0, wins: 0 };
  try { Object.assign(save, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
  const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) {} };
  const byId = new Map(QUESTIONS.map(q => [q.id, q]));
  let S, show, phase = 'load', queue = [], misses = [], missed = [], cur, picked = -1, order = [], chain = Promise.resolve(), dealt = 0, coached = save.fights > 0;

  /* ---------- layout: tell the world which part of the screen is free ---------- */
  const wide = () => innerWidth > 820 && innerWidth > innerHeight;
  function setPhase(p) { phase = p; body.dataset.phase = p; layout(); }
  function layout() {
    const top = $('hud').hidden ? (wide() ? 0 : 56) : $('hud').getBoundingClientRect().bottom - (wide() ? 40 : 0); let r = { x: 0, y: top, w: innerWidth, h: innerHeight - top };
    const pn = $('panel'), pl = $('play');
    if (!pn.hidden) { const b = (pn.firstElementChild || pn).getBoundingClientRect(); if (wide()) r.w = Math.max(260, innerWidth - pn.offsetWidth - 16); else r.h = Math.max(120, innerHeight - pn.offsetHeight - 8 - top); }
    else if (!pl.hidden) r.h = Math.max(150, innerHeight - pl.offsetHeight - top + (wide() ? 26 : 0));
    W.free(r); Object.assign($('shout').style, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h * .7 + 'px' });
  }
  new ResizeObserver(() => layout()).observe($('panel')); new ResizeObserver(() => layout()).observe($('play')); W.onresize = layout;
  function sheet(html, focus = true) { const p = $('panel'); p.hidden = true; p.innerHTML = '<div class="sheet">' + html + '</div>'; void p.offsetWidth; p.hidden = false; $('play').hidden = true; if (focus) p.focus({ preventScroll: true }); layout(); return p; }

  /* ---------- the health bars and tags ---------- */
  function bar(sel, v, max) { document.querySelectorAll(sel + ' i').forEach(i => { i.style.transform = `scaleX(${Math.max(0, v / max)})`; }); }
  function hud() {
    bar('.hp', show.hp, S.max); bar('.bad', show.foe, S.foe.max); $('myHp').textContent = `${show.hp} / ${S.max}`; $('foeHp').textContent = `${show.foe} / ${S.foe.max}`;
    const c = (k, t) => `<span class="chip ${k}">${t}</span>`, set = (el, h) => { if (el.dataset.h !== h) { el.innerHTML = h; el.dataset.h = h; } };
    set($('myChips'), (show.block ? c('b', `Block ${show.block}`) : '') + (S.streak > 1 ? c('g', `${S.streak} in a row: +${Math.min(4, S.streak - 1)} a hit`) : '') + (S.charged ? c('g', 'Charged') : '') + (S.exposed ? c('r', 'Exposed') : ''));
    set($('foeChips'), (show.tartar ? c('t', `Tartar ${show.tartar}`) : '') + (show.dose ? c('d', `Antibiotic ${show.dose}`) : '') + (show.numb ? c('n', 'Numb') : '') + (show.rage ? c('r', 'Extra grumpy') : ''));
  }
  function jolt(who) { const p = document.querySelector('.plate.' + who); p.classList.remove('hit'); void p.offsetWidth; p.classList.add('hit'); }
  function intent() {
    const m = DP.intent(S), el = $('intent'), n = m.hits > 1 ? `${m.dmg} × ${m.hits}` : m.dmg; let h = `${esc(m.name)}<strong>${n} damage</strong>` + (m.tartar ? `<small>and grows ${m.tartar} tartar</small>` : '');
    if (S.rooms.includes('xray')) { const a = DP.intent(S, 1); h += `<small>Then ${esc(a.name.toLowerCase())}, ${a.hits > 1 ? a.dmg + ' × ' + a.hits : a.dmg}</small>`; }
    el.innerHTML = h; el.className = S.foe.numb ? 'safe' : ''; el.hidden = false;
  }
  W.tick(() => { const el = $('intent'); if (el.hidden) return; const p = W.project(W.foePos(4.15)), w = el.offsetWidth / 2 + 8, right = wide() && !$('panel').hidden ? innerWidth - $('panel').offsetWidth - 20 : innerWidth, min = $('hud').getBoundingClientRect().bottom + 2; el.style.transform = `translate(${Math.round(Math.max(w, Math.min(right - w, p.x)) - w + 8)}px,${Math.round(Math.max(min, p.y - el.offsetHeight))}px)`; });
  function popup(at, text, cls = '') { const p = W.settle(at), b = document.createElement('b'); b.className = cls; b.textContent = text; b.style.left = p.x + (Math.random() * 70 - 35) + 'px'; b.style.top = p.y + (Math.random() * 30 - 15) + 'px'; b.style.setProperty('--dx', (Math.random() * 90 - 45) + 'px'); $('pops').append(b); setTimeout(() => b.remove(), 1000); }
  function shout(t, cls = '') { $('shout').innerHTML = `<span class="${cls}">${esc(t)}</span>`; setTimeout(() => { $('shout').innerHTML = ''; }, 1200); }

  /* ---------- acting out what the rules say happened ---------- */
  function foeHit(h, crit, cls) { show.foe = h.hp; if (h.tartar !== show.tartar) { show.tartar = h.tartar; W.setPlates(h.tartar, true); SFX.play('rock'); } if (h.tar) popup(W.foePos(3.6), h.tar, 'tar'); if (h.dmg) popup(W.foePos(2.9), h.dmg, cls || (crit ? 'crit' : '')); jolt('foe'); hud(); }
  async function act(events) {
    for (const e of events) {
      if (e.k === 'attack') await W.attack(e.card, e.hits, e.crit, h => { SFX.play(e.card === 'drill' ? 'drill' : 'scaler', e.crit ? 1.5 : 1); if (e.crit) SFX.play('crit'); foeHit(h, e.crit); });
      else if (e.k === 'block') { SFX.play('shield'); show.block = e.block; hud(); await W.guard(true); }
      else if (e.k === 'numb') { SFX.play('throw'); await W.throwTool('lido', () => { SFX.play('numb'); show.numb = true; hud(); intent(); }); }
      else if (e.k === 'dose') { SFX.play('throw'); await W.throwTool('abx', () => { SFX.play('dose'); show.dose = e.dose; W.dose(e.dose); hud(); }); }
      else if (e.k === 'mirror') { SFX.play('mirror'); await W.gleam(); }
      else if (e.k === 'floss') { SFX.play('floss'); W.cut(); foeHit(e.hit); await W.wait(130); }
      else if (e.k === 'beam') { SFX.play('beam'); shout('Three in a row!', 'gold'); await W.beam(() => foeHit(e.hit, true)); }
      else if (e.k === 'tick') { SFX.play('dose'); await W.poison(() => { show.dose = e.dose; W.dose(e.dose); foeHit(e.hit, false, 'dose'); }); }
      else if (e.k === 'rage') { SFX.play('growl', true); SFX.heat(1); shout('Now it’s grumpy!', 'hot'); show.rage = true; show.tartar = e.tartar; hud(); await W.rage(e.tartar); if (!S.over && phase === 'play') intent(); }
      else if (e.k === 'foe') {
        $('intent').hidden = true; SFX.play(e.move.id === 'spit' ? 'spit' : 'growl', e.move.id === 'chomp');
        await W.foeMove(e.move, e.hits, (h, i) => { if (e.move.id === 'spit' && i) SFX.play('spit'); if (h.dmg) { SFX.play('hurt', h.dmg); popup(W.timPos(2), h.dmg, 'me'); jolt('me'); } if (h.blocked) { SFX.play('clang'); popup(W.timPos(1.5), `Blocked ${h.blocked}`, 'blk'); } show.hp = h.hp; show.block = h.block; hud(); }, e.tartar);
        show.tartar = e.tartar; show.numb = false; show.block = 0; W.block(false); hud();
      }
    }
  }

  /* ---------- the question ---------- */
  function nextQ() {
    const back = S.foe.raged && misses.length ? misses.shift() : null; if (!queue.length) queue = deckOf();
    cur = { q: back || queue.shift(), revenge: !!back }; picked = -1; const n = cur.q.c.length; order = [...Array(n).keys()]; if (!cur.q.fixed) DP.shuffle(order, Math.random);
    const q = cur.q; intent(); hud();
    sheet(`<div class="body">${cur.revenge ? '<div class="tagline">You missed this one. Get even: 4 energy and a charged hit.</div>' : ''}${q.box ? '<div class="box">' + q.box.map(r => `<div><b>${esc(r[0])}:</b> ${esc(r[1])}</div>`).join('') + '</div>' : ''}<p class="stem" id="stem">${esc(q.stem)}</p><div class="choices" role="group" aria-labelledby="stem">${order.map((c, i) => `<button type="button" class="choice" data-i="${i}" aria-pressed="false"><i>${'ABCDE'[i]}</i><span>${esc(q.c[c])}</span></button>`).join('')}</div></div>
      <div class="foot two"><button type="button" class="lock" id="unsure" disabled>Not sure<small>Play it safe</small></button><button type="button" class="lock sure" id="sure" disabled>I’m sure<small>Double damage, or double pain</small></button></div>`);
    setPhase('question');
    $('panel').querySelectorAll('.choice').forEach(b => { b.onclick = () => pick(+b.dataset.i); }); $('sure').onclick = () => lock(true); $('unsure').onclick = () => lock(false);
  }
  function pick(i) { if (phase !== 'question' || i >= order.length) return; picked = i; SFX.play('pick'); $('panel').querySelectorAll('.choice').forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', k === i); }); $('sure').disabled = $('unsure').disabled = false; }
  async function lock(sure) {
    if (phase !== 'question' || picked < 0) return; setPhase('verdict');
    const { q, revenge } = cur, ok = order[picked] === q.a, before = S.hp, ev = DP.answer(S, ok, sure, revenge); save.seen.push(q.id); if (save.seen.length > 34) save.seen.splice(0, save.seen.length - 34);
    if (!ok) { if (!revenge) misses.push(q); if (!missed.includes(q)) missed.push(q); }
    const chg = S.relic === 'loupes' ? '2.5 times' : 'double';
    const [head, sub] = ok ? [revenge ? 'Got it this time!' : S.streak > 2 ? `Right! ${S.streak} in a row` : 'Right!', `${S.energy} energy${S.charged ? `, and your next hit does ${chg} damage` : ''}${S.hp > before ? `. Healed ${S.hp - before}` : ''}.`] : ['Not this time', sure ? '1 energy, and you’re exposed: its next attack does double.' : '1 energy.'];
    const row = (c, i) => `<div class="choice ${c === q.a ? 'ok' : i === picked ? 'no' : ''}"><i>${'ABCDE'[i]}</i><span>${esc(q.why[c])}</span></div>`;
    const marks = order.map((c, i) => c === q.a || i === picked ? `<div class="choice ${c === q.a ? 'ok' : 'no'}"><i>${'ABCDE'[i]}</i><span>${esc(q.c[c])}</span></div>` : '').join('');
    $('intent').hidden = true;
    sheet(`<div class="verdict ${ok ? '' : 'no'}">${esc(head)}<small>${esc(sub)}</small></div><div class="body"><p class="stem">${esc(q.stem)}</p><div class="choices">${marks}</div><p class="cue">${esc(q.cue)}</p>${ok ? '' : `<p class="ex">${esc(q.ex)}</p>`}<details><summary>Why each choice</summary>${ok ? `<p class="ex">${esc(q.ex)}</p>` : ''}${order.map(row).join('')}</details></div><div class="foot"><button type="button" class="go" id="fight">Pick your instruments</button></div>`);
    $('fight').onclick = turn; hud();
    if (ok) { SFX.play('right', S.streak); W.cheer(S.streak); show.hp = S.hp; if (S.hp > before) popup(W.timPos(2.2), `+${S.hp - before}`, 'heal'); } else { SFX.play('wrong'); W.flinch(); W.roarSmall(); }
    hud(); chain = act(ev.filter(e => e.k === 'beam' || e.k === 'rage')); await chain; if (S.over) finish();
  }

  /* ---------- the hand ---------- */
  function turn() {
    if (phase !== 'verdict' || S.over) return; $('panel').hidden = true; $('play').hidden = false; dealt = 0; $('hint').textContent = coached ? '' : 'Spend your energy on instruments, then end your turn. The bubble shows what it does next.'; setPhase('play'); intent(); hand(true);
  }
  function hand(fresh) {
    const el = $('hand'), mult = S.charged ? (S.relic === 'loupes' ? 2.5 : 2) : 1; el.style.setProperty('--n', S.hand.length > 6 ? 4 : 3);
    el.innerHTML = S.hand.map((id, i) => { const c = CARDS[id], d = c.dmg ? Math.round(DP.hitSize(S, id) * mult) : 0; return `<button type="button" class="card ${c.kind} ${S.charged && c.kind === 'attack' ? 'hot' : ''}" data-i="${i}" ${DP.canPlay(S, i) ? '' : 'disabled'} style="${i >= dealt ? `animation-delay:${(i - dealt) * 60}ms` : 'animation:none'}" aria-label="${esc(c.name)}, costs ${c.cost}. ${esc(c.text.replace('{d}', d).replace('{m}', DP.dose(S)))}"><span class="cost">${c.cost}</span><div class="art"><img src="${W.art[id]}" alt=""></div><b>${esc(c.name)}</b><span>${esc(c.text).replace('{d}', `<em>${d}</em>`).replace('{m}', `<em>${DP.dose(S)}</em>`)}</span></button>`; }).join('');
    for (let i = dealt; i < S.hand.length; i++) SFX.play('deal', 0, (i - dealt) * .06); dealt = S.hand.length; el.querySelectorAll('.card').forEach(b => { b.onclick = () => playCard(+b.dataset.i); });
    const e = $('energy'); if (e.textContent !== String(S.energy)) { e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); } e.textContent = S.energy; e.className = (S.energy ? '' : 'none ') + (e.classList.contains('bump') ? 'bump' : ''); e.setAttribute('aria-label', S.energy + ' energy left');
    $('end').disabled = false; $('end').classList.toggle('ready', !S.hand.some((_, i) => DP.canPlay(S, i))); layout();
  }
  function playCard(i) {
    if (phase !== 'play' || S.over || !DP.canPlay(S, i)) return; SFX.play('card'); $('hint').textContent = ''; coached = true; dealt = Math.max(0, S.hand.length - 1); const ev = DP.play(S, i); hand(); if (S.over) { setPhase('act'); $('play').hidden = true; }
    chain = chain.then(() => act(ev)).then(() => { if (S.over) finish(); });
  }
  function endTurn() {
    if (phase !== 'play' || S.over) return; setPhase('act'); SFX.play('tap'); $('play').hidden = true; layout(); chain = chain.then(async () => { if (S.over) return; const ev = DP.endTurn(S); await act(ev); if (S.over) finish(); else { await W.wait(180); nextQ(); } });
  }
  $('end').onclick = endTurn;

  /* ---------- how a fight starts and ends ---------- */
  function deckOf() { // unseen first; the opening two are short, so the first turns move
    const a = DP.shuffle(QUESTIONS.filter(q => !save.seen.includes(q.id)), Math.random), len = q => q.stem.length + (q.box ? JSON.stringify(q.box).length : 0), pool = a.length > 8 ? a : a.concat(DP.shuffle(QUESTIONS.filter(q => !a.includes(q)), Math.random));
    const first = pool.slice(0, 14).sort((x, y) => len(x) - len(y)).slice(0, 2); return first.concat(pool.filter(q => !first.includes(q)));
  }
  function lobby() {
    $('hud').hidden = $('intent').hidden = true; W.scene('fight'); W.reset(); W.setPlates(0); W.dose(0); const first = !save.fights;
    sheet(`<div class="body">${first ? '<h1 class="logo"><span>Deep</span> <span>Pocket</span></h1><p class="lead">A patient came in with a 7 mm gum pocket, and a grumpy germ has moved into it. Send Timmy down with a headlamp and a warm scarf to clear it out.</p>' : `<h2>Patient ${save.level}</h2><p class="lead">Another deep pocket${save.level > 1 ? ', and this one is tougher' : ''}.${save.rooms.length ? ` Your practice helps: ${esc(save.rooms.map(r => ROOMS[r].name.toLowerCase()).join(', '))}.` : ''}</p>`}
      <p class="stem" style="margin-top:14px">Pick one thing to bring</p><div class="cards3">${Object.entries(RELICS).map(([k, r]) => `<button type="button" class="big" data-r="${k}"><div class="pic"><img src="${W.art[k]}" alt=""></div><div><b>${esc(r.name)}</b><span>${esc(r.text)}</span></div></button>`).join('')}</div></div>${save.wins ? '<button type="button" class="plain" id="toPrac">Back to the practice</button>' : ''}`);
    $('panel').querySelectorAll('[data-r]').forEach(b => { b.onclick = () => begin(b.dataset.r); }); if ($('toPrac')) $('toPrac').onclick = () => practice(); setPhase('title');
  }
  async function begin(relic) {
    if (phase !== 'title') return; SFX.start(); SFX.play('card'); SFX.song('pocket'); $('panel').hidden = true; S = DP.create({ seed: Math.floor(Math.random() * 1e9), relic, rooms: save.rooms, level: save.level }); save.fights++; store(); queue = deckOf(); misses = []; missed = [];
    show = { hp: S.hp, foe: S.foe.hp, tartar: S.foe.tartar, block: S.block, dose: 0, numb: false, rage: false }; W.dose(0); W.setPlates(0); $('hud').hidden = false; hud(); setPhase('act'); SFX.play('growl', true, 1.1); await W.enter(); W.setPlates(S.foe.tartar); SFX.play('rock'); if (S.block) W.block(true); await W.wait(350); nextQ();
  }
  let ending = false;
  async function finish() {
    if (ending) return; ending = true; setPhase('act'); $('intent').hidden = $('play').hidden = $('panel').hidden = true; layout(); const win = S.over === 'win', pay = DP.pay(S);
    if (win) { SFX.duck(4200); SFX.play('swell'); SFX.play('boom', 0, 1.1); setTimeout(() => shout('Pocket cleared!', 'gold'), 1700); await W.foeDies(); } else { SFX.duck(3000); SFX.play('lose'); await W.timmyFalls(); await W.wait(400); }
    $('hud').hidden = true; save.money += pay.total; if (win) { save.wins++; save.level++; } store();
    sheet(`<div class="body"><h2>${win ? 'The gums feel better' : 'Timmy needs a nap'}</h2><p class="lead">${win ? `Cleared in ${S.turn} ${S.turn === 1 ? 'turn' : 'turns'} with ${S.hp} health left. Biggest hit: ${S.biggest}.` : `It had ${S.foe.hp} health left. You keep everything your answers earned.`}</p>
      <div class="pay">${pay.lines.map(l => `<div><span>${esc(l[0])}</span><span>$${l[1]}</span></div>`).join('')}<div class="sum"><span>Earned</span><span id="sum">$0</span></div></div>
      ${missed.length ? `<div class="miss"><b>Worth remembering</b>${missed.map(q => `<p>${esc(q.cue)}</p>`).join('')}</div>` : ''}</div><div class="foot"><button type="button" class="go" id="on">${win || save.money >= 200 ? 'Go to your practice' : 'Try again'}</button></div>`);
    setPhase('end'); ending = false; $('on').onclick = () => win || save.money >= 200 || save.wins ? practice() : lobby(); count($('sum'), 0, pay.total);
  }
  function count(el, a, b) { let n = 0; const go = () => { if (!el.isConnected) return; n++; const k = Math.min(1, n / 16); el.textContent = '$' + Math.round(a + (b - a) * k); if (n % 2) SFX.play('coin', n >> 1); if (k < 1) setTimeout(go, 45); }; go(); }

  /* ---------- the practice ---------- */
  function practice(keep) {
    $('hud').hidden = $('intent').hidden = true; if (!keep) { W.scene('practice'); W.showRooms(save.rooms); SFX.song('practice'); SFX.play('door'); }
    const all = save.rooms.length === 3, can = Object.keys(ROOMS).some(k => !save.rooms.includes(k) && save.money >= ROOMS[k].cost);
    sheet(`<div class="body"><div class="money"><h2>Your practice</h2><strong id="cash">$${save.money}</strong></div><p class="lead">${all ? 'Every room in this prototype is built. The full game keeps going up from here.' : save.rooms.length ? 'Word is getting around. What’s next?' : can ? 'One chair, one cat, and a lot of snow. You can afford your first room.' : 'One chair, one cat, and a lot of snow. Clear a pocket to afford your first room.'}</p>
      <div class="cards3">${Object.entries(ROOMS).map(([k, r]) => { const b = save.rooms.includes(k), ok = save.money >= r.cost; return `<button type="button" class="big ${b ? 'built' : ok ? '' : 'poor'}" data-k="${k}" ${b || !ok ? 'disabled' : ''}><div class="pic room"><img src="${W.art[k]}" alt=""></div><div><b>${esc(r.name)}</b><span>${esc(r.text)}</span></div><div class="price">${b ? 'Built' : '$' + r.cost}</div></button>`; }).join('')}</div></div>
      <div class="foot"><button type="button" class="go" id="next">See patient ${save.level}</button><button type="button" class="plain" id="reset">Start over from nothing</button></div>`);
    $('panel').querySelectorAll('[data-k]').forEach(b => { b.onclick = () => buy(b.dataset.k); }); $('next').onclick = () => { SFX.play('tap'); SFX.song(null); lobby(); };
    $('reset').onclick = e => { if (!e.target.dataset.sure) { e.target.dataset.sure = 1; e.target.textContent = 'Tap again to erase your money and rooms'; return; } save = { money: 0, rooms: [], level: 1, seen: [], fights: 0, wins: 0 }; store(); SFX.song(null); lobby(); }; setPhase('practice');
  }
  async function buy(k) {
    if (phase !== 'practice' || save.rooms.includes(k) || save.money < ROOMS[k].cost) return; setPhase('act'); SFX.play('coin', 3); save.money -= ROOMS[k].cost; save.rooms.push(k); store(); $('panel').hidden = true; layout(); await W.build(k, save.rooms.length, i => SFX.play('slam', i)); SFX.play('built'); shout(ROOMS[k].name + '!', 'gold'); await W.wait(1300); practice(true);
  }
  const PIX = (rows, k) => `<svg viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges" aria-hidden="true">${rows.map((r, y) => [...r].map((v, x) => k[v] ? `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${k[v]}"/>` : '').join('')).join('')}</svg>`;
  const IK = { w: '#fff7e6', s: '#a2b5c8', a: '#ffc861', c: '#e4625a', t: '#57cbaf', k: '#241430' };

  /* ---------- buttons and keys ---------- */
  const SND = on => PIX(on ? ['....k......', '...kk...k..', 'kkkkk.k..k.', 'kkkkk..k.k.', 'kkkkk..k.k.', 'kkkkk.k..k.', '...kk...k..', '....k......'] : ['....k......', '...kk......', 'kkkkk.k..k.', 'kkkkk..kk..', 'kkkkk..kk..', 'kkkkk.k..k.', '...kk......', '....k......'], IK);
  try { SFX.mute(localStorage.getItem(KEY + '-mute') === '1'); } catch (e) {}
  const drawMute = () => { $('mute').innerHTML = SND(!SFX.muted); $('mute').setAttribute('aria-pressed', !SFX.muted); }; drawMute();
  $('mute').onclick = () => { SFX.start(); SFX.mute(!SFX.muted); drawMute(); try { localStorage.setItem(KEY + '-mute', SFX.muted ? '1' : '0'); } catch (e) {} };
  $('helpBtn').onclick = () => $('help').showModal(); $('helpClose').onclick = () => $('help').close();
  addEventListener('keydown', e => {
    if ($('help').open || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return; const k = e.key.toLowerCase(), n = +k;
    if (phase === 'question') { if (n >= 1 && n <= 5) pick(n - 1); else if (k === 's') lock(true); else if (k === 'n') lock(false); }
    else if (phase === 'play') { if (n >= 1 && n <= 8) playCard(n - 1); else if (k === 'e') endTurn(); }
    else if (k === 'enter' && document.activeElement.tagName !== 'BUTTON' && document.activeElement.tagName !== 'SUMMARY') { const b = $('panel').hidden ? null : $('panel').querySelector('.go:not(:disabled)'); if (b) { e.preventDefault(); b.click(); } }
  });

  (async () => {
    try { await Promise.race([document.fonts.load('30px "Jersey 10"'), new Promise(r => setTimeout(r, 2500))]); } catch (e) {}
    await new Promise(r => setTimeout(r, 30));
    try { await W.init($("view")); } catch (e) { console.error(e); $('load').innerHTML = '<p>The game couldn’t start in this browser. Try another browser or device.</p>'; return; }
    $('faceMe').src = W.art.timmy; $('faceFoe').src = W.art.germ; lobby(); setTimeout(() => $('load').classList.add('off'), 250);
  })();
  window.__dp = { get S() { return S; }, get phase() { return phase; }, get cur() { return cur; }, get order() { return order; }, get save() { return save; } };
}
