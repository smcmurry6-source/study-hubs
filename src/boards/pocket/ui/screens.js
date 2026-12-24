/* The sheets of a night that aren't a question: who's at the door, the way down, what you pick up on it, the quiet stops and the pay;
   and the practice by day. Each one is drawn from the night as it is and only says what was tapped. */
'use strict';
const { esc, pic, count, apple } = require('./kit.js'), { DEF, say } = require('../data/instruments.js'), STAFF = require('../data/staff.js'), THINGS = require('../data/things.js'), CHARMS = require('../data/charms.js'), ROOMS = require('../data/rooms.js'), WORDS = require('../data/words.js');
const TRADES = require('../data/encounters.js'), KITS = require('../data/kits.js'), MOODS = require('../data/moods.js'), GERM = require('../data/germs.js'), { scene } = require('../data/scenes.js'), nights = require('../rules/night.js'), NIGHT = require('../data/night-rooms.js'), { tabs } = require('./decorate.js');

const def = c => DEF[c.id][c.up ? 1 : 0];
/* one thing to tap: its picture, its name and its words. side: a price, or what it costs to play */
const row = ({ at, art, name, text, side = '', cls = '', off = false, more = '' }) => `<button type="button" class="dp-big ${cls}" ${at} ${off ? 'disabled' : ''} ${more}><div class="dp-pic">${pic(art)}</div><div><b>${esc(name)}</b><span>${esc(text)}</span></div>${side}</button>`;
const energy = n => `<div class="dp-e" role="img" aria-label="costs ${n} energy">${n}</div>`, price = n => `<div class="dp-price">$${n}</div>`;
const list = rows => `<div class="dp-cards3">${rows.join('')}</div>`, lesson = t => t ? `<p class="dp-new"><b>New</b>${esc(t)}</p>` : '', lead = t => `<p class="dp-lead">${t}</p>`;
const foot = (...b) => `<div class="dp-foot">${b.join('')}</div>`, go = (id, t, more = '') => `<button type="button" class="dp-go" id="dp-${id}" ${more}>${t}</button>`, plain = (id, t) => `<button type="button" class="dp-plain" id="dp-${id}">${t}</button>`;
/* the special words in these, explained once under them */
function gloss(texts) {
  const all = texts.join(' '), on = Object.keys(WORDS).filter(w => new RegExp(`\\b${w}\\b`).test(all)); return on.length ? `<div class="dp-gloss">${on.map(w => `<p><b>${w}</b> ${WORDS[w]}</p>`).join('')}</div>` : '';
}
/* the button that starts something. The first time, it also says whether with sound: it's a tap that lets a browser play any */
const start = (id, t, ask) => ask ? go(id, 'Play with sound' + (apple ? `<small>Turn off silent mode on your ${apple}</small>` : '')) + plain('hush', 'Play quietly') : go(id, t);
const health = n => `Timmy has ${n.hp} of ${n.max} health.`;
/* a button that has to be tapped twice */
const twice = (b, text, then) => { b.onclick = () => { if (b.dataset.sure) return then(); b.dataset.sure = 1; b.textContent = text; }; };
const each = (p, key, f) => p.querySelectorAll(`[data-${key}]`).forEach(b => { b.onclick = () => f(b.dataset[key]); });

/* ---------- tonight ---------- */
const WHERE = [null, 'The upper path tonight. Old Calculus sits at the end of it, bigger than he should be.', 'Deeper down tonight. Old Calculus grew back, and he remembers you.', 'All the way to the bottom tonight, where the Red Complex lives: three of them, on one raft.'];
/* t.pair: Rosa's two, { name, face, mood }; onGo(which of them). pack: his kit, who comes along and how deep (ui/pack.js), once there's a choice
   t: tonight as main.js planned it. t.book: { says, more } from the Library, once it stands; more: there's something left to read */
function tonight(page, save, t, { pack, onTap, onGo, onBack, onRead, ask }) {
  let two = 0; const first = t.night === 1, mood = !t.pair && t.mood && MOODS[t.mood], helps = [...save.rooms.filter(r => NIGHT[r]).map(r => ROOMS[r].text[save.levels[r] - 1]), ...save.staff.map(id => `${STAFF[id].name}: ${STAFF[id].text}`)];
  const p = page.sheet(`<div class="dp-body">${first ? '<h1 class="dp-logo"><span>Deep</span> <span>Pocket</span></h1>' + lead('A patient came in with a 7 mm gum pocket, and a grumpy germ has moved into it. Send Timmy down with a headlamp and a warm scarf to clear it out.')
    : `<h1 class="dp-h">Night ${t.night}</h1>` + lead(`${t.story ? t.what : `Patient ${save.level} has a deep pocket in Gumwood.`} ${WHERE[t.story] || 'The Red Complex has grown back. It does that.'}`)}
    ${t.solace ? '<p class="dp-box">Last night was rough. Someone left Timmy a charm.</p>' : ''}
    ${t.back ? '<p class="dp-box">Good to see you. Somebody swept the paths and left Timmy a charm, and it’s a quiet one tonight.</p>' : ''}
    ${mood ? `${lesson(t.lessons.mood)}<div class="dp-box"><b>Tonight: ${esc(mood.name)}</b><div>${esc(mood.text)}</div></div>` : ''}
    ${t.pair ? `${lesson(t.lessons.mood)}<h2 class="dp-stem dp-ask" id="dp-pairH">Rosa booked two. Who will you see?</h2><div class="dp-cards3" role="group" aria-labelledby="dp-pairH">${t.pair.map((g, i) => `<button type="button" class="dp-big dp-person" data-pair="${i}" aria-pressed="${!i}"><div class="dp-pic dp-room">${g.face ? `<img src="${g.face}" alt="">` : ''}</div><div><b>${esc(g.name)}</b><em>${esc(MOODS[g.mood].name)}</em><span>${esc(MOODS[g.mood].text)}</span></div></button>`).join('')}</div>` : ''}
    ${pack ? pack.html : ''}
    ${t.carry ? `<p class="dp-box"><b>${esc(CHARMS[t.carry].name)}</b> You kept it from last time. ${esc(CHARMS[t.carry].text)}</p>` : ''}
    ${t.book ? `<div class="dp-box dp-book"><p>${esc(t.book.says)}</p>${t.book.more ? plain('read', 'Go to the library') : ''}</div>` : ''}
    ${helps.length ? `<p class="dp-helps"><b>Your practice helps</b>${helps.map(t => `<span>${esc(t)}</span>`).join('')}</p>` : ''}</div>
    ${foot(start('down', first ? 'Send Timmy down' : 'Go down', ask), plain('toPrac', first ? 'Look around first' : 'Back to the practice'))}`, first ? 'Deep Pocket' : 'Tonight');
  if (pack) pack.wire(p, onTap); each(p, 'pair', i => { two = +i; p.querySelectorAll('[data-pair]').forEach(b => b.setAttribute('aria-pressed', b.dataset.pair === i)); }); page.$('down').onclick = () => { if (ask) ask(true); onGo(two); }; if (ask) page.$('hush').onclick = () => { ask(false); onGo(two); }; page.$('toPrac').onclick = onBack; if (page.$('read')) page.$('read').onclick = onRead;
}
/* a night was left in the middle */
function resume(page, night, number, given, { onCarry, onEnd, onBack, ask }) {
  const s = night.fight, on = s && s.foes.filter(f => !f.down).map(f => esc(f.name)), left = night.path.stops.length - 1 - night.at;
  const where = s ? `Turn ${s.turn} against ${on.length > 1 ? on.slice(0, -1).join(', ') + ' and ' + on.at(-1) : on[0]}.` : night.at < 0 ? 'At the top of the path.' : left ? `${count(left, 'stop')} from the end of the path.` : 'At the end of the path.';
  page.sheet(`<div class="dp-body"><h2>Timmy is right where you left him</h2>${lead(`Night ${number}. ${where} He has ${s ? s.hp : night.hp} of ${s ? s.max : night.max} health.${given ? ` You’ve earned $${given} so far.` : ''}`)}</div>
    ${foot(start('carry', 'Carry on', ask), plain('toPrac', 'Look around the practice'), plain('give', 'End this night'))}`, 'Welcome back');
  page.$('toPrac').onclick = onBack;
  page.$('carry').onclick = () => { if (ask) ask(true); onCarry(); }; if (ask) page.$('hush').onclick = () => { ask(false); onCarry(); }; twice(page.$('give'), 'Tap again to end it. You keep what you’ve earned.', onEnd);
}

/* ---------- the way down ---------- */
const STOPS = {
  germ: ['Germs', 'One, two or three of them. Clear them out and take an instrument.'], tough: ['A tough germ', 'Harder than the others, but it drops a charm.'], camp: ['Camp', 'Sleep to heal, or make an instrument better.'],
  peddler: ['The peddler', 'Instruments and charms, for what you’ve earned tonight.'], encounter: ['Someone to meet', 'They’ll have something to offer.'], boss: ['The end of the path', 'Clear this one and the night is won.'],
};
/* two Gingis and a Trep: what Amara's picture shows */
const names = who => { const l = [...new Set(who)].map(id => { const k = who.filter(x => x === id).length, n = GERM.of(id).name; return k > 1 ? `${n} ×${k}` : n; }); return l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l.at(-1) : l[0]; };
const YOUR = { germ: 'Fight the germs', tough: 'Fight the tough germ', camp: 'Go to the camp', peddler: 'Visit the peddler', encounter: 'Go and say hello', boss: 'Face it' };
function map(page, n, { text, art, sky, onGo, onPolish, onTrim }) {
  const stops = n.path.stops, ways = nights.ways(n), next = n.at + 1, H = stops.length, x = (i, k) => (k + .5) / stops[i].length * 100, y = i => (i + .5) / H * 100; let pickAt = null;
  const line = (i, a, b, cls) => `<line x1="${x(i, a)}" y1="${y(i)}" x2="${x(i + 1, b)}" y2="${y(i + 1)}" class="${cls}"/>`, been = i => i >= 0 && i <= n.at ? n.trail[i] : -1;
  const lines = stops.flatMap((st, i) => st.flatMap((s, a) => s.to.map(b => line(i, a, b, been(i) === a && been(i + 1) === b ? 'dp-been' : i === n.at && a === n.way ? 'dp-can' : i < n.at ? 'dp-past' : ''))));
  const tale = n.story === 1 || n.story === 2, boss = GERM.GERMS[tale ? GERM.byRegion(n.region, 'tough')[0] : GERM.byRegion(n.region, 'boss')[0]].name;
  const stop = (s, i, k) => `<button type="button" class="dp-stop dp-${s.kind} ${i === next && ways.includes(k) ? 'dp-can' : i <= n.at ? k === been(i) ? 'dp-been' : 'dp-past' : ''}" data-stop="${i}:${k}" style="left:${x(i, k)}%;top:${y(i)}%" aria-label="${STOPS[s.kind][0]}, stop ${i + 1} of ${H}${i === next && ways.includes(k) ? ', you can go here next' : i <= n.at ? k === been(i) ? ', you were here' : ', behind you' : ''}${s.bleeding ? ', bleeding' : ''}" aria-pressed="false">${pic(s.kind === 'boss' && tale ? 'tough' : s.kind)}${s.bleeding ? '<u></u>' : ''}</button>`;
  const p = page.sheet(`<div class="dp-body dp-mapbody"><h2>${n.at < 0 ? 'The way down' : next === H - 1 ? 'The last stop' : 'Which way?'}</h2>${sky ? `<p class="dp-sky">${esc(sky)}</p>` : ''}${lesson(text)}<div class="dp-map" style="--rows:${H}">${art ? `<img src="${art}" alt="">` : ''}<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${lines.join('')}</svg>${stops.flatMap((st, i) => st.map((s, k) => stop(s, i, k))).join('')}</div></div>
    <div class="dp-foot"><p class="dp-about" id="dp-stopSays" aria-live="polite"></p>${go('goThere', 'Go')}${onPolish ? plain('freePol', 'Polish an instrument, on the house') : ''}${onTrim ? plain('trim', 'Leave one at home with Theo') : ''}</div>`, 'The way down'); if (onTrim) page.$('trim').onclick = onTrim; if (onPolish) page.$('freePol').onclick = onPolish;
  function show(i, k) {
    const s = stops[i][k], can = i === next && ways.includes(k), [name, says] = STOPS[s.kind]; pickAt = can ? k : null; p.querySelectorAll('.dp-stop').forEach(b => b.setAttribute('aria-pressed', b.dataset.stop === `${i}:${k}`));
    page.$('stopSays').innerHTML = `<b>${esc(s.kind === 'boss' ? boss : name)}</b> ${s.who && s.kind !== 'boss' ? `Amara saw ${esc(names(s.who))}.` : esc(says)}${s.bleeding ? ' It’s bleeding here: clear it, and it heals into flowers.' : ''}`; const b = page.$('goThere'); b.disabled = !can; b.textContent = can ? YOUR[s.kind] : i <= n.at ? 'You’re past that' : 'Not from here';
  }
  each(p, 'stop', v => show(...v.split(':').map(Number))); page.$('goThere').onclick = () => pickAt !== null && onGo(pickAt); show(next, ways[0]);
  return { step(d) { const at = Math.max(0, ways.indexOf(pickAt)); const k = ways[(at + d + ways.length) % ways.length]; show(next, k); p.querySelector(`[data-stop="${next}:${k}"]`).focus({ preventScroll: true }); } };
}

/* ---------- what you pick up ---------- */
function pick(page, n, { text, title, onTake, onReroll }) {
  const p = page.sheet(`<div class="dp-body"><h2>${title}</h2>${lesson(text)}${list(n.offer.map((o, k) => row({ at: `data-take="${k}"`, art: o.id, name: def(o).name, text: say(o.id, o.up), side: energy(def(o).cost), cls: 'dp-' + def(o).family })))}${gloss(n.offer.map(o => say(o.id, o.up)))}</div>
    ${foot(n.rolls > 0 ? plain('reroll', `See ${n.offer.length === 5 ? 'five' : 'three'} others (${n.rolls} left)`) : '', plain('skip', 'Leave them all'))}`, title);
  each(p, 'take', k => onTake(+k)); page.$('skip').onclick = () => onTake(null); if (n.rolls > 0) page.$('reroll').onclick = onReroll;
}
function charm(page, n, { text, onTake }) {
  const p = page.sheet(`<div class="dp-body"><h2>${n.offer.length > 1 ? 'Pick a charm' : 'A charm'}</h2>${lesson(text)}${list(n.offer.map((id, k) => row({ at: `data-take="${k}"`, art: id, name: CHARMS[id].name, text: CHARMS[id].text, side: CHARMS[id].rare ? '<div class="dp-rare">Rare</div>' : '' })))}${gloss(n.offer.map(id => CHARMS[id].text))}</div>${foot(plain('skip', 'Leave it'))}`, 'Pick a charm');
  each(p, 'take', k => onTake(+k)); page.$('skip').onclick = () => onTake(null);
}
/* the bag, the same ones together: [{ c, n }] */
function kinds(bag) { const m = new Map(); bag.forEach(c => { const k = c.id + (c.up ? '+' : ''); if (m.has(k)) m.get(k).n++; else m.set(k, { c, n: 1 }); }); const f = ['scaling', 'handpiece', 'medicine', 'prevention', 'restoration']; return [...m.values()].sort((a, b) => f.indexOf(def(a.c).family) - f.indexOf(def(b.c).family) || (a.c.id < b.c.id ? -1 : 1)); }
/* one of what's in the bag. better: it's to be upgraded, so it says what it would become. back: the way out, if there is one */
function choose(page, n, { title, line, act, better, back, onTake, onBack }) {
  const from = kinds(n.bag.filter(c => !better || !c.up)); let at = null;
  const p = page.sheet(`<div class="dp-body"><h2>${esc(title)}</h2>${lead(esc(line))}<div class="dp-bag" role="group" aria-label="Your instruments">${from.map(({ c, n }, i) => `<button type="button" class="dp-slot dp-${def(c).family}" data-slot="${i}" aria-pressed="false" aria-label="${esc(def(c).name)}${n > 1 ? `, ${n} of them` : ''}"><div class="dp-pic">${pic(c.id)}</div>${n > 1 ? `<u>×${n}</u>` : ''}<span>${esc(def(c).name)}</span></button>`).join('')}</div></div>
    <div class="dp-foot"><p class="dp-about" id="dp-slotSays" aria-live="polite">Tap one to see it.</p>${go('slotGo', esc(act), 'disabled')}${back ? plain('slotBack', esc(back)) : ''}</div>`, title);
  each(p, 'slot', i => { const c = from[i].c; at = c.u; p.querySelectorAll('.dp-slot').forEach(b => b.setAttribute('aria-pressed', b.dataset.slot === i)); const d = DEF[c.id];
    page.$('slotSays').innerHTML = better ? `<b>${esc(d[1].name)}</b> ${esc(say(c.id, 1))}${d[1].cost !== d[0].cost ? ` Costs ${d[1].cost}, not ${d[0].cost}.` : ''}` : `<b>${esc(def(c).name)}</b> ${esc(say(c.id, c.up))}`; page.$('slotGo').disabled = false; });
  page.$('slotGo').onclick = () => at !== null && onTake(at); if (back) page.$('slotBack').onclick = onBack;
}

/* ---------- the quiet stops ---------- */
function camp(page, n, { text, heal, pal, onRest, onPolish, onClean, onTalk }) {
  const able = n.bag.some(c => !c.up), p = page.sheet(`<div class="dp-body"><h2>The Lamplighter’s camp</h2>${text ? lesson(text) : lead('There’s soup, and room by the fire.')}${list([
    row({ at: 'data-camp="rest"', art: 'mittens', name: 'Sleep', text: heal ? `Heal ${heal}. ${health(n)}` : 'Timmy is at full health already.' }),
    row({ at: 'data-camp="polish"', art: 'polisher', name: 'Polish an instrument', text: able ? 'Make one better for the rest of tonight.' : 'Every one is as good as it gets.', off: !able }),
    ...(pal ? [`<button type="button" class="dp-big" data-camp="talk"><div class="dp-pic dp-pal"><img src="${pal.face}" alt=""></div><div><b>Sit with ${esc(pal.name)}</b><span>${pal.text}</span></div></button>`] : []),
    ...(n.free && n.bag.length > 5 ? [row({ at: 'data-camp="clean"', art: 'lunchbox', name: 'Spring cleaning', text: 'Leave one instrument here for free. You can still sleep or polish.' })] : [])])}</div>`, 'Camp');
  each(p, 'camp', k => ({ rest: onRest, polish: onPolish, clean: onClean, talk: onTalk })[k]());
}
function peddler(page, n, { text, money, onBuy, onSell, onLeave }) {
  const s = n.shop, shut = s.gone || n.bag.length <= 5, p = page.sheet(`<div class="dp-body"><div class="dp-money"><h2>The peddler</h2><strong aria-label="$${money} tonight">$${money}</strong></div>${text ? lesson(text) : lead(money < 30 ? 'Come back when tonight has paid a little more.' : 'Everything on the shell is for sale.')}${list([
    ...s.goods.map((g, k) => { const d = g.what === 'charm' ? { name: CHARMS[g.id].name, text: CHARMS[g.id].text } : { name: def(g).name, text: `${say(g.id, g.up)} Costs ${def(g).cost} energy.` }; return row({ at: `data-buy="${k}"`, art: g.id, ...d, side: g.sold ? '<div class="dp-price">Yours</div>' : price(g.price), cls: g.sold ? 'dp-built' : g.price > money ? 'dp-poor' : g.what === 'charm' ? '' : 'dp-' + def(g).family, off: g.sold || g.price > money }); }),
    row({ at: 'data-sell', art: 'lunchbox', name: 'Take one off my hands', text: s.gone ? 'Done. The snail has it now.' : n.bag.length <= 5 ? 'You need every one you have.' : 'Leave one instrument behind, so the good ones turn up more often.', side: s.gone ? '' : price(s.remove), cls: s.gone ? 'dp-built' : s.remove > money || shut ? 'dp-poor' : '', off: shut || s.remove > money })])}</div>${foot(go('leaveShop', 'Carry on down'))}`, 'The peddler');
  each(p, 'buy', k => onBuy(+k)); p.querySelector('[data-sell]').onclick = onSell; page.$('leaveShop').onclick = onLeave;
}
function encounter(page, n, { onMeet, onLeave }) {
  const s = scene(n.meeting.scene), p = page.sheet(`<div class="dp-body"><h2>${esc(s.name)}</h2>${lead(`${esc(s.says)} ${health(n)}`)}${list(n.meeting.from.map((id, k) => { const t = { ...TRADES[id], ...s.as[id] }, can = nights.fair(n, id); return row({ at: `data-meet="${k}"`, art: t.pic, name: t.name, text: can ? t.text : t.text + ' You can’t spare that right now.', cls: can ? '' : 'dp-poor', off: !can }); }))}</div>${foot(plain('walkOn', 'Wave and walk on'))}`, 'Someone to meet');
  each(p, 'meet', k => onMeet(+k)); page.$('walkOn').onclick = onLeave;
}

/* ---------- the story ---------- */
/* one scene, a line at a time. who: the patient's name; face(kind, talking): their picture; me: Timmy's; onDone: read to the end, or skipped */
function talk(page, { name, lines, face, still, onLine, onDone }) {
  let at = -1, turn = 0; const p = page.sheet(`<div class="dp-body dp-talk"><b class="dp-who" id="dp-who"></b><p id="dp-says" aria-live="polite"></p></div><div class="dp-foot dp-two">${plain('skipTalk', 'Skip')}${go('more', 'Go on')}</div>`, name), pic = document.createElement('img'); pic.className = 'dp-face2'; pic.alt = ''; p.prepend(pic);
  function next() {
    if (++at >= lines.length) return onDone(); const [who, kind, words] = lines[at], mine = who && who !== 'you', n = ++turn; onLine(at);
    page.$('who').textContent = mine ? name : who ? 'You' : ''; page.$('who').hidden = !who; page.$('says').textContent = words; page.$('says').classList.toggle('dp-told', !who); if (at === lines.length - 1) { page.$('more').textContent = 'Carry on'; page.$('skipTalk').hidden = true; }
    pic.src = face(kind, false); if (mine && !still) for (let i = 1, k = Math.min(16, 4 + words.length / 9); i <= k; i++) setTimeout(() => { if (n === turn && pic.isConnected) pic.src = face(kind, i < k - 1 && i % 2 === 1); }, i * 135);
  }
  page.$('more').onclick = next; page.$('skipTalk').onclick = onDone; next(); page.layout();
}

/* ---------- the end of a night ---------- */
/* e: how it ended (main.js wrap). missed: the questions missed tonight; their cues are the hub's own */
/* onKeep(id): which of tonight's charms goes along next time, when there's a Surgery suite to keep it in. The first one does until another is tapped */
function pay(page, sound, { e, n, missed, to, onDone, onKeep }) {
  const cues = missed.filter(q => q.cue).slice(0, 6), more = [];
  if (e.tool) more.push(row({ at: 'data-found', art: e.tool, name: DEF[e.tool][0].name, text: `${say(e.tool)} It can turn up from tomorrow night.`, side: '<div class="dp-rare">New</div>', cls: 'dp-show', off: true }));
  for (const k of e.kept || []) more.push(`<div class="dp-big dp-show"><div class="dp-pic">${e.pic ? e.pic(k) : ''}</div><div><b>${esc(THINGS[k].name)}</b><span>To keep. It’s up in your practice, and you can move it anywhere.</span></div><div class="dp-rare">Yours</div></div>`);
  const friends = e.friends.map(id => GERM.of(id).name), story = e.story === 3 ? 'Gumwood is clear. Flowers are coming up all the way down.' : e.story ? `Gumwood: ${e.story} of 3 paths clear.` : '';
  const keep = e.won && n.offer || [], p = page.sheet(`<div class="dp-body"><h2>${e.won ? 'The gums feel better' : 'Timmy needs a nap'}</h2>${lead(e.won ? `${n.right} of ${count(n.asked, 'question')} right, and home with ${n.hp} health.${story ? ' ' + story : ''}` : `${n.right} of ${count(n.asked, 'question')} right. You keep everything your answers earned, and tomorrow night Timmy sets out again.`)}
    <div class="dp-pay">${e.pay.lines.map(l => `<div><span>${esc(l[0])}</span><span>${l[1] < 0 ? '−' : ''}$${Math.abs(l[1])}</span></div>`).join('')}<div class="dp-sum"><span>Earned</span><span id="dp-sum" aria-label="$${e.pay.total}">$0</span></div></div>
    ${friends.length ? `<p class="dp-box"><b>${friends.join(' and ')} made friends with Timmy tonight.</b></p>` : ''}${e.grew || ''}${more.length ? list(more) : ''}
    ${keep.length ? `<h3 id="dp-keepH">${keep.length > 1 ? 'Keep one charm for the next night' : 'Kept for the next night'}</h3><div class="dp-cards3" role="group" aria-labelledby="dp-keepH">${keep.map((id, i) => row({ at: `data-keep="${id}"`, art: id, name: CHARMS[id].name, text: CHARMS[id].text, more: `aria-pressed="${!i}"` })).join('')}</div>` : ''}
    ${cues.length ? `<div class="dp-miss"><b>Worth remembering</b>${cues.map(q => `<p>${esc(q.cue)}</p>`).join('')}</div>` : ''}</div>${foot(go('on', esc(to)))}`, e.won ? 'Pocket cleared' : 'The end of the night');
  page.$('on').onclick = onDone; each(p, 'keep', id => { onKeep(id); p.querySelectorAll('[data-keep]').forEach(b => b.setAttribute('aria-pressed', b.dataset.keep === id)); });
  const el = page.$('sum'); let k = 0; sound.play('pay');
  (function tick() { if (!el.isConnected) return; const f = Math.min(1, ++k / 16); el.textContent = '$' + Math.round(e.pay.total * f); if (k % 2) sound.play('coin', k >> 1); if (f < 1) setTimeout(tick, 45); })();
}

/* ---------- two things to look at, any time ---------- */
/* what's in the bag tonight */
const bag = (n, number, money, along = '') => `<h2 id="dp-bagH">Your bag</h2><p class="dp-lead">Night ${number}, ${esc(KITS[n.kit].name.toLowerCase())}’s kit. ${esc(KITS[n.kit].text)} You’ve earned $${money} tonight.</p>${n.mood ? `<p class="dp-lead"><b>${esc(MOODS[n.mood].name)}.</b> ${esc(MOODS[n.mood].text)}</p>` : ''}
  ${along}${n.charms.length ? `<h3>Charms</h3><ul class="dp-lines">${n.charms.map(id => `<li>${pic(id)}<div><b>${esc(CHARMS[id].name)}</b> ${esc(CHARMS[id].text)}</div></li>`).join('')}</ul>` : ''}
  <h3>${count(n.bag.length, 'instrument')}</h3><ul class="dp-lines">${kinds(n.bag).map(({ c, n }) => `<li>${pic(c.id)}<div><b>${esc(def(c).name)}${n > 1 ? ` ×${n}` : ''}</b> ${esc(say(c.id, c.up))} <i>Costs ${def(c).cost}.</i></div></li>`).join('')}</ul>`;
/* a germ: its habit and its moves, which come round in order */
function about(f) {
  const g = GERM.of(f.id), habit = g.habit || GERM.of(g.of).habit, moves = f.moves || g.moves;
  return `<h2 id="dp-aboutH">${esc(f.name)}</h2>${g.latin && f.name !== 'Gingivalis' ? `<p class="dp-latin"><i>${esc(g.latin)}</i></p>` : ''}<p class="dp-lead">${esc(habit)}</p><h3>Its moves, in order</h3><ol class="dp-moves">${moves.map((m, i) => `<li class="${i === f.move % moves.length ? 'dp-next' : ''}">${esc(m.name)}</li>`).join('')}</ol>`;
}

/* ---------- the practice ---------- */
/* who's in today. people: day.js list */
function waiting(page, people, { onCall, onCarry, onMore, onBack, onPaper }) {
  const someone = ({ at, g, text, side = '', cls = '' }) => `<button type="button" class="dp-big dp-someone ${cls}" ${at}><div class="dp-pic dp-room">${g.face('sore') ? `<img src="${g.face('sore')}" alt="">` : ''}</div><div><b>${esc(g.name)}, ${g.age}</b><span>${esc(text)}</span></div>${side}</button>`;
  const on = people.chair, wait = people.waiting;
  const sofa = wait.length ? list(wait.map(g => someone({ at: `data-call="${esc(g.id)}" ${on ? 'disabled' : ''}`, g, text: g.says, side: `<div class="dp-n"><b>${g.n}</b>${g.n > 1 ? 'questions' : 'question'}</div>` })))
    : `<p class="dp-lead">You’ve seen everyone who was waiting. More come tomorrow.</p>${people.more ? `<div class="dp-foot dp-inline">${plain('another', 'See who else could come in today')}</div>` : ''}`;
  const p = page.sheet(`<div class="dp-body">${on ? `<h2>In the chair</h2>${list([someone({ at: 'data-carry', g: on, text: on.text, cls: 'dp-built' })])}` : ''}${on && !wait.length ? '' : `<h2>In the waiting room</h2>${sofa}`}<div class="dp-foot dp-inline">${plain('paper', 'Read The Harbor Molar')}</div></div>${foot(plain('toPrac', 'Back to the practice'))}`, 'The waiting room');
  each(p, 'call', onCall); if (on) p.querySelector('[data-carry]').onclick = onCarry; if (page.$('another')) page.$('another').onclick = onMore; page.$('paper').onclick = onPaper; page.$('toPrac').onclick = onBack;
}
/* what can be built, then what can be made better. art(id, level): its picture; text: the lesson, the first time; at: the room that was tapped to get here */
function rooms(page, art, save, { text, at, onBuild, onErase, onDecor, onPeople, onBack }) {
  const on = save.levels, ids = Object.keys(ROOMS), fresh = ids.filter(k => !on[k]), more = ids.filter(k => on[k] && on[k] < 3), done = ids.filter(k => on[k] > 2), can = [...fresh, ...more].some(k => save.money >= save.next(k).cost);
  const line = !fresh.length && !more.length ? 'Every room, as good as it gets. People come from three towns over.' : !fresh.length ? 'Every room is open. They could all be better.' : save.rooms.length ? 'Word is getting around. What’s next?' : can ? 'One chair, one cat, and room on the lawn for twelve more. You can afford your first one.' : 'One chair, one cat, and room on the lawn for twelve more. Clear a pocket to afford your first one.';
  const one = k => { const n = save.next(k), l = on[k] || 0, ok = n && save.money >= n.cost; return `<button type="button" class="dp-big ${!n ? 'dp-built' : ok ? '' : 'dp-poor'}" data-room="${k}" ${ok ? '' : 'disabled'}><div class="dp-pic dp-room"><img src="${art(k, n ? n.to : 3)}" alt=""></div><div><b>${esc(ROOMS[k].name)}</b>${n && l ? `<em>Level ${n.to}</em>` : ''}<span>${esc(ROOMS[k].text[n ? n.to - 1 : 2])}</span></div><div class="dp-price">${n ? '$' + n.cost.toLocaleString('en-US') : 'Finished'}</div></button>`; };
  const part = (t, l) => l.length ? `${t ? `<h3>${t}</h3>` : ''}<div class="dp-cards3">${l.map(one).join('')}</div>` : '';
  const p = page.sheet(`<div class="dp-body"><div class="dp-money"><h2>Build</h2><strong>$${save.money.toLocaleString('en-US')}</strong></div>${tabs(0)}<p class="dp-lead">${line}</p>${lesson(text)}
    ${part('', fresh)}${part('Make one better', more)}${part('Finished', done)}<div class="dp-foot dp-inline">${plain('erase', 'Start over from nothing')}</div></div>
    ${foot(plain('toPrac', 'Back to the practice'))}`, 'Build');
  each(p, 'room', k => onBuild(k, save.next(k).to)); page.$('toPrac').onclick = onBack; page.$('side1').onclick = onDecor; page.$('side2').onclick = onPeople; twice(page.$('erase'), 'Tap again to erase your money, rooms and finds. Your answers stay.', onErase);
  const b = at && p.querySelector(`[data-room="${at}"]`); if (b) { b.scrollIntoView({ block: 'center' }); if (!b.disabled) b.focus({ preventScroll: true }); }
}
module.exports = { tonight, resume, talk, map, pick, charm, choose, camp, peddler, encounter, pay, bag, about, waiting, rooms };
