/* The notice board on the page: three sides of one sheet. Jobs are the three pinned up now, Milestones the twenty shelves of three, and the Almanac what there is to look back on: the germs, the instruments, the charms,
   the hub's ideas, the wrappers, the stories, the radio's tunes, and how often "I'm sure" was right. What's true is rules/goals.js's; this shows it, and has the jobs paid. Nothing here asks for anything, runs out or says how long it has been.
   main.js hands it what it has: { engine, page, save, sync, sound, region, world(), phase(), to(phase), stand(), home(), again() (home, drawn again), lesson(id), day(), units (this region's), kits(), pals(), teach(), deep(), unit(id): its name } */
'use strict';
const { esc, pic, count } = require('./kit.js'), G = require('../rules/goals.js'), { SHELVES, METAL, METALS, HAD } = require('../data/milestones.js'), { TRUE, WORDS } = require('../data/almanac.js'), { REGIONS } = require('../data/regions.js'), { STORY } = require('../data/story.js'), ENDINGS = require('../world/ending.js'), { DEF, FAMILIES, say } = require('../data/instruments.js'), CHARMS = require('../data/charms.js'), GERM = require('../data/germs.js'), WEAR = require('../world/wear.js'), { does } = require('./pack.js');
const SURE = 'boards-pocket-v1:sure', SIDES = ['Jobs', 'Milestones', 'Almanac'], PAGES = { germs: 'Germs', tools: 'Instruments', charms: 'Charms', ideas: 'Ideas', sure: 'How sure?', stories: 'Stories', wraps: 'Wrappers', radio: 'Radio' };
const JOBPIC = { charms: 'loupes', healthy: 'ibuprofen', tough: 'tough', meet: 'encounter', buy: 'peddler', deep: 'boss', read: 'textbook', see: 'mirror', seen: 'mirror', well: 'stars', whole: 'perfect', pet: 'duck', right: 'textbook', streak: 'beam', back: 'recall', bloom: 'living', nights: 'thermos' };
const CSS = `
@media(max-aspect-ratio:1/1){.dp-game[data-phase=board] #dp-panel{max-height:82%;height:82%}}.dp-game [hidden].dp-new{display:none}
@media(max-width:379px){.dp-game[data-phase=board] .dp-money h2{font-size:26px;white-space:nowrap}.dp-game[data-phase=board] .dp-tabs{grid-template-columns:.8fr 1.15fr 1fr;gap:9px}.dp-game[data-phase=board] .dp-tabs button{padding:5px 3px 7px;font-size:21px}}
.dp-game .dp-cork{display:grid;gap:22px;margin:16px 0 4px;padding:24px 16px 20px;background:radial-gradient(#a4693f 1.4px,transparent 1.6px) 0 0/11px 9px,radial-gradient(#dba873 1.3px,transparent 1.5px) 5px 6px/13px 11px,#c48c5a;box-shadow:inset 0 0 0 5px var(--wood),inset 0 0 0 8px var(--wood2)}
.dp-game .dp-note{position:relative;padding:17px 14px 13px;background:#fffaf0;box-shadow:3px 4px 0 #5d344055}
.dp-game .dp-note:nth-child(3n+1){transform:rotate(-.7deg)}.dp-game .dp-note:nth-child(3n+2){background:#fff0c2;transform:rotate(.6deg)}.dp-game .dp-note:nth-child(3n){background:#e2f3ec;transform:rotate(-.3deg)}
.dp-game .dp-note::before{content:"";position:absolute;left:50%;top:-8px;width:15px;height:15px;margin-left:-8px;background:var(--coral);box-shadow:-3px 0 0 var(--dark),3px 0 0 var(--dark),0 -3px 0 var(--dark),0 3px 0 var(--dark),inset 4px 4px 0 #ff9c8c}
.dp-game .dp-noteTop{display:grid;grid-template-columns:60px 1fr;gap:12px;align-items:center}.dp-game .dp-noteTop .dp-pic{height:60px;display:grid;place-items:center;overflow:hidden;background:#64234a}.dp-game .dp-noteTop .dp-pic img{width:56px;height:52px;object-fit:contain;image-rendering:pixelated}.dp-game .dp-noteTop .dp-him{position:relative}
.dp-game .dp-note h3{margin:0;font:400 25px/1.05 var(--pix);color:var(--plum)}.dp-game .dp-note small{display:block;margin-top:4px;font-size:14px;color:var(--soft)}
.dp-game .dp-noteEnd{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:11px}.dp-game .dp-noteEnd strong{font:400 30px/1 var(--pix);color:var(--teal)}
.dp-game .dp-noteEnd button{width:auto;min-height:44px;margin:0 3px;padding:5px 14px 8px;font-size:23px}
.dp-game .dp-tally{flex:1;display:grid;gap:4px;font-size:14px;font-weight:800;color:var(--soft)}
.dp-game .dp-far{display:block;height:9px;background:#e8cfa6;box-shadow:inset 0 0 0 2px #b58f66}.dp-game .dp-far i{display:block;height:100%;background:var(--teal)}
.dp-game .dp-goal{display:grid;grid-template-columns:66px 1fr;gap:12px;align-items:center;padding:8px 10px 10px 8px;background:#fffaf0;box-shadow:inset 0 0 0 2px var(--line)}
.dp-game .dp-goal .dp-pic{width:66px;height:66px;display:grid;place-items:center;overflow:hidden;background:linear-gradient(#5a4a86 0 72%,#43366c 72%)}.dp-game .dp-goal .dp-pic img{width:68px;height:72px;image-rendering:pixelated;object-fit:contain}.dp-game .dp-goal .dp-pic.dp-tool{background:#64234a}
.dp-game .dp-not :is(img,.dp-ico){filter:brightness(0) opacity(.42)}
.dp-game .dp-goal b{font:400 24px/1 var(--pix);color:var(--plum)}.dp-game .dp-goal p{margin:2px 0 6px;font-size:15px;line-height:1.3}.dp-game .dp-goal small{display:block;margin-top:4px;font-size:14px;font-weight:700;color:var(--soft)}
.dp-game .dp-goalH{display:flex;align-items:center;justify-content:space-between;gap:8px}.dp-game .dp-pips{display:flex;gap:6px}.dp-game .dp-pips i{width:12px;height:12px;background:#e8cfa6;box-shadow:inset 0 0 0 2px #b58f66}.dp-game .dp-pips i.dp-on{background:var(--m);box-shadow:inset 0 0 0 2px var(--dark)}
.dp-game .dp-fresh{box-shadow:inset 0 0 0 3px var(--teal);background:#d8f5e4}
.dp-game .dp-wall{display:grid;gap:10px;margin:13px 0 4px}
.dp-game .dp-bits{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:11px;margin:11px 3px 6px}
.dp-game .dp-bits button{display:grid;justify-items:center;align-content:start;gap:5px;min-height:92px;padding:7px 4px 8px;border:0;background:#fffaf0;color:var(--plum);font:400 19px/1 var(--pix);cursor:pointer;--c:var(--line);box-shadow:-3px 0 0 var(--c),3px 0 0 var(--c),0 -3px 0 var(--c),0 3px 0 var(--c)}
.dp-game .dp-tunes{grid-template-columns:repeat(auto-fill,minmax(132px,1fr))}.dp-game .dp-tunes button{min-height:58px;align-content:center;font-size:22px}.dp-game .dp-tunes small{font:700 14px/1.1 var(--read)}
.dp-game .dp-bits button .dp-pic{width:54px;height:54px;display:grid;place-items:center;overflow:hidden;background:#64234a}.dp-game .dp-bits button:disabled{cursor:default;color:var(--soft);background:var(--paper2)}.dp-game .dp-bits button[aria-pressed=true]{--c:var(--teal);background:#d8f5e4}
.dp-game .dp-about2{position:sticky;top:0;z-index:2;margin:13px 0 0;padding:10px 12px;min-height:66px;background:var(--plum);color:#fff7e6;font-size:15px;line-height:1.35;box-shadow:0 0 0 3px var(--dark)}.dp-game .dp-about2 b{display:block;font:400 24px/1.05 var(--pix);color:var(--amber)}
.dp-game .dp-big.dp-germ{align-items:start}.dp-game .dp-big.dp-germ .dp-pic{height:72px}.dp-game .dp-big.dp-germ .dp-pic img{width:100%;height:100%;object-fit:contain;image-rendering:pixelated}.dp-game .dp-big.dp-germ em{display:block;margin:0 0 3px;padding:0;background:none;font:italic 700 14px/1.3 var(--read);color:var(--soft)}.dp-game .dp-big.dp-germ .dp-true{margin-top:6px;padding-left:9px;border-left:4px solid var(--teal)}
.dp-game .dp-marks{display:flex;flex-wrap:wrap;gap:6px;margin-top:7px}.dp-game .dp-marks i{padding:2px 8px 4px;background:var(--teal);color:#fff;font:400 18px/1 var(--pix)}
.dp-game .dp-page details{margin:10px 0 0;background:#fffaf0;box-shadow:inset 0 0 0 2px var(--line);padding:2px 12px 4px}.dp-game .dp-page summary{min-height:44px;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0;font-weight:800}.dp-game .dp-page summary span{color:var(--soft);font-size:14px;white-space:nowrap}
.dp-game .dp-cues{margin:0 0 10px;padding:0;list-style:none;display:grid;gap:8px}.dp-game .dp-cues li{padding-top:8px;border-top:1px solid var(--line);font-size:15px;line-height:1.4}
.dp-game .dp-tale p{margin:0 0 9px;font-size:15.5px;line-height:1.45}.dp-game .dp-tale b{color:var(--plum)}.dp-game .dp-tale .dp-beat{font-style:italic;color:var(--soft)}
.dp-game .dp-gaps{display:flex;flex-wrap:wrap;justify-content:center;gap:14px 10px;margin:20px 0 14px;padding:24px 12px;list-style:none;background:repeating-linear-gradient(115deg,#fff6e4 0 26px,#f7c7bd 26px 36px)}.dp-game .dp-gaps li{min-width:62px;padding:2px 10px 7px;background:#fff6e4;box-shadow:inset 0 0 0 2px #cf9a90;text-align:center;font:400 34px/1.05 var(--pix);color:#5b2a3f}.dp-game .dp-gaps .dp-gap{background:#fff6e499;box-shadow:inset 0 -4px 0 #a8776f;color:#8a5a55}
.dp-game .dp-says{margin:15px 0 0;font:400 30px/1.1 var(--pix);color:var(--plum)}
.dp-game .dp-chart2{display:grid;gap:14px;margin:18px 0 6px}.dp-game .dp-sureBar{display:grid;gap:5px}.dp-game .dp-sureBar p{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin:0;font-size:15px}.dp-game .dp-sureBar p b{font:400 27px/1 var(--pix);color:var(--ink)}
.dp-game .dp-track{position:relative;display:block;height:16px;background:#f0d9b2}.dp-game .dp-track i{display:block;height:100%;border-radius:0 4px 4px 0;background:var(--k)}.dp-game .dp-track::after{content:"";position:absolute;top:-3px;bottom:-3px;left:85%;width:2px;background:var(--soft)}
.dp-game .dp-key{font-size:14px;color:var(--soft)}
.dp-game .dp-perUnit{width:100%;margin-top:10px;border-collapse:collapse;font-size:15px}.dp-game .dp-perUnit :is(th,td){padding:9px 6px;border-top:1px solid var(--line);text-align:right;vertical-align:top}.dp-game .dp-perUnit :is(th,td):first-child{text-align:left;padding-left:0}.dp-game .dp-perUnit thead th{border:0;font-size:14px;color:var(--soft)}.dp-game .dp-perUnit tbody th{font-weight:800}.dp-game .dp-perUnit :is(thead th,small){white-space:nowrap}.dp-game .dp-perUnit small{display:block;color:var(--soft);font-size:13.5px}
@media(min-width:681px){.dp-game .dp-big.dp-germ{grid-template-columns:92px 1fr auto}.dp-game .dp-big.dp-germ .dp-pic{height:86px}}
`;
module.exports = function board(g) {
  const { page, save, sync, sound, engine } = g, W = () => g.world(), dollars = n => '$' + n.toLocaleString('en-US'); let side = 0, leaf = 'germs', fresh = new Set(), box = null, held = {}, paidAt = -1e9;
  /* ---------- what the save doesn't know ---------- */
  const seen = id => { const a = (engine.state.seen || {})[id]; return !!a && a.n > 0; };
  function round() { try { const by = {}; for (const l of engine.lectures) if (l.group) by[l.group] = by[l.group] || /Solid|Board-ready/.test(engine.readiness(l.id).band); return Object.keys(by).length > 1 && Object.values(by).every(Boolean); } catch (e) { return false; } }
  const inbde = () => { const x = (engine.state.exams || {}).full; return !!x && Array.isArray(x.secs) && Array.isArray(x.done) && x.secs.length > 0 && x.done.length >= x.secs.length; };
  function hub() {
    const met = new Set(); for (const q of engine.questions) if (q.concept && seen(q.id)) met.add(q.concept); const day = g.day(), weak = engine.lectures.map(l => { let r = 0; try { r = engine.readiness(l.id).likely; } catch (e) { /* nothing answered there */ } return [r, l.id]; }).sort((a, b) => a[0] - b[0]).slice(0, 4).map(x => x[1]);
    return { ideas: met.size, inbde: inbde(), round: round(), kits: g.kits(), pals: g.pals(), units: [...new Set([...g.units(), ...weak])], waiting: day.units, cases: !!day.list(), night: g.teach(), deep: g.deep(), read: !!save.levels.library, name: g.unit, day: engine.day(0) };
  }
  /* ---------- milestones, as they're reached ---------- */
  const still = (s, i) => { const S = W().here('people') && W().sprite('award'), m = METAL[i]; return S ? W().still('award', S.a[s.keep][0], { amb: .12, tag: s.keep + (i || 0), ...(m ? { map: m } : {}) }) : ''; };
  const won = m => m.tool ? m.had ? `${m.text} You had the ${DEF[m.tool][0].name} already, so here’s ${dollars(HAD)}.` : `${m.text} It can turn up from tomorrow night.` : `${m.text} ${m.i ? `It’s ${METALS[m.i + 1]} now.` : 'It’s in your box of things, to put up wherever you like.'}`;
  const named = m => m.tool ? DEF[m.tool][0].name : `${m.shelf.name}, in ${METALS[m.i + 1]}`;
  const card = m => `<div class="dp-big dp-show"><div class="dp-pic">${m.tool ? pic(m.tool) : `<img src="${still(m.shelf, m.i + 1)}" alt="">`}</div><div><b>${esc(named(m))}</b><span>${esc(won(m))}</span></div><div class="dp-rare">Milestone</div></div>`;
  function look() { const got = G.check(save, hub()); got.forEach(m => fresh.add(m.shelf.id)); if (got.length) sync.soon(); return got; }
  /* for the pay sheet: what tonight finished. The best three, and how many more */
  function cards() { const got = look(); if (!got.length) return ''; const top = got.slice().sort((a, b) => b.i - a.i).slice(0, 3); return `<div class="dp-grew">${top.map(card).join('')}</div>${got.length > 3 ? `<p class="dp-lead">And ${count(got.length - 3, 'more milestone')}, on the notice board.</p>` : ''}`; }
  /* a night is over. asked, missed: the questions' ids */
  function night(n, asked, missed) { const right = {}, no = new Set(missed); for (const q of engine.questions) if (asked.includes(q.id) && !no.has(q.id)) right[q.lec] = (right[q.lec] || 0) + 1; G.night(save, n, right); return cards(); }
  function visit(units, rows) { const right = {}; rows.forEach(r => { if (r.ok) right[r.q.lec] = (right[r.q.lec] || 0) + 1; }); G.visit(save, { units, right, ok: rows.filter(r => r.ok).length, of: rows.length }); }
  /* by day, back at the practice: whatever was finished somewhere else is said once, and it's on the board after that */
  function came() { const got = look(); if (!got.length) return; sound.play('built'); page.shout(got.length > 1 ? `${got.length} milestones!` : `${named(got[0])}!`, 'gold'); page.say(got.length > 1 ? `${got.length} milestones reached. They’re on the notice board.` : `Milestone: ${named(got[0])}. ${won(got[0])}`); if (got.some(m => m.shelf.keep)) g.things(); }
  const ready = () => G.ready(save, hub());

  /* ---------- the sheet ---------- */
  function show() {
    side = 0; g.stand(); W().wide(false); const text = g.lesson('board');
    const p = page.sheet(`<div class="dp-body"><div class="dp-money"><h2>Notice board</h2><strong id="dp-purse"></strong></div><div class="dp-tabs" role="group" aria-label="What to look at">${SIDES.map((t, i) => `<button type="button" id="dp-side${i}">${t}</button>`).join('')}</div>${text ? `<p class="dp-new" id="dp-newJobs"><b>New</b>${esc(text)}</p>` : ''}<div class="dp-page"></div></div>
      <div class="dp-foot"><button type="button" class="dp-plain" id="dp-toPrac">Back to the practice</button></div>`, 'Notice board');
    box = p.querySelector('.dp-page'); g.to('board'); page.$('toPrac').onclick = () => { if (on()) g.home(); }; SIDES.forEach((t, i) => { page.$('side' + i).onclick = () => { if (!on()) return; sound.play('page'); side = i; draw(true); }; }); draw();
  }
  const on = () => g.phase() === 'board';
  function draw(top) { page.$('purse').textContent = dollars(save.money); SIDES.forEach((t, i) => page.$('side' + i).setAttribute('aria-pressed', i === side)); { const x = page.$('newJobs'); if (x) x.hidden = !!side; } [jobs, shelves, almanac][side](); if (top) box.parentElement.scrollTop = 0; }

  /* ---------- jobs ---------- */
  function art([id, x]) {
    if (id === 'use') return pic(x); if (id === 'family') return pic(Object.keys(DEF).find(k => DEF[k][0].family === x)); if (id === 'kit') return `<i class="dp-ico2">${WEAR.portrait(W(), x)}</i>`;
    if (id === 'pal' || id === 'befriend') return `<img src="${WEAR.face(W(), x || 'gingi')}" alt="">`; if (id === 'pet' && W().here('people')) return `<img src="${W().still('floss', W().sprite('floss').a.sit[0], { amb: .4 })}" alt="">`; return pic(JOBPIC[id]);
  }
  function jobs() {
    const h = hub(), b = G.board(save, h), can = G.canSwap(save, h), l = b.jobs.map(j => G.job(save, h, j));
    box.innerHTML = `<div class="dp-cork">${l.map(j => `<article class="dp-note ${j.done ? 'dp-done' : ''}"><div class="dp-noteTop"><div class="dp-pic ${j.art[0] === 'kit' ? 'dp-him' : ''}">${art(j.art)}</div><div><h3>${esc(j.text)}</h3><small>${esc(j.says)}</small></div></div><div class="dp-noteEnd"><strong>${dollars(j.pay)}</strong>${j.done ? '' : j.of > 1 ? `<div class="dp-tally"><span>${j.n} of ${j.of}</span><span class="dp-far" aria-hidden="true"><i style="width:${j.n / j.of * 100}%"></i></span></div>` : ''}${j.done ? `<button type="button" class="dp-go" data-paid="${esc(j.id)}" aria-label="Done. Collect ${dollars(j.pay)}: ${esc(j.text)}">Done! Collect</button>` : can ? `<button type="button" class="dp-plain" data-swap="${esc(j.id)}" aria-label="Swap this one: ${esc(j.text)}">Swap</button>` : ''}</div></article>`).join('')}</div>
      <p class="dp-lead">${can ? 'They stay up until you’ve done them. You can swap one a day.' : 'They stay up until you’ve done them. You’ve swapped one today.'}</p>`;
    const after = k => { const n = [...box.querySelectorAll('[data-paid],[data-swap]')]; (n[Math.min(k, n.length - 1)] || page.$('side0')).focus({ preventScroll: true }); };
    box.querySelectorAll('[data-paid]').forEach(x => { x.onclick = ev => { if (!on()) return; const k = l.findIndex(j => j.id === x.dataset.paid), paid = G.collect(save, hub(), x.dataset.paid); if (paid) { paidAt = ev.timeStamp; sync.soon(); sound.play('spend'); page.shout('+' + dollars(paid), 'gold'); const got = look(); page.say(`${dollars(paid)} earned. ${got.length ? `Milestone: ${named(got[0])}. ` : ''}Another one is up.`); } draw(); after(k); }; });
    box.querySelectorAll('[data-swap]').forEach(x => { x.onclick = ev => { if (!on() || ev.detail > 1 || ev.timeStamp - paidAt < 600) return; /* a double tap on Collect would land here. By when the finger came down, not by when a busy phone gets to it */ const k = l.findIndex(j => j.id === x.dataset.swap); if (G.swap(save, hub(), x.dataset.swap)) { sync.soon(); sound.play('page'); page.say('Swapped for another one.'); } draw(); after(k); }; });
  }

  /* ---------- milestones ---------- */
  const COLORS = ['#c97a4a', '#b9c6d8', '#ffc861'];
  function shelves() {
    look(); const h = hub(), l = G.all(save, h), n = G.reached(save), row = s => {
      const { shelf, tier, now, next } = s, tool = shelf.tools && shelf.tools[Math.min(2, tier)], name = tool ? `${tier > 2 ? 'Has given you' : 'Next:'} ${DEF[tool][0].name}` : shelf.name, honest = shelf.of === 'honest' && save.tallied('sure') ? ` Right ${Math.round(save.tallied('right') / save.tallied('sure') * 100)}% of the time so far.` : '';
      return `<article class="dp-goal ${fresh.has(shelf.id) ? 'dp-fresh' : ''}" data-shelf="${shelf.id}"><div class="dp-pic ${tool ? 'dp-tool' : ''} ${tier && !tool || tier > 2 ? '' : 'dp-not'}">${tool ? pic(tool) : `<img src="${still(shelf, tier || 3)}" alt="">`}</div><div><div class="dp-goalH"><b>${esc(name)}</b><span class="dp-pips" role="img" aria-label="${tier} of 3 reached">${COLORS.map((c, i) => `<i ${i < tier ? `class="dp-on" style="--m:${c}"` : ''}></i>`).join('')}</span></div>
        ${next ? `<p>${esc(next.text)}</p><span class="dp-far" aria-hidden="true"><i style="width:${Math.min(1, now / next.n) * 100}%"></i></span><small>${next.waits ? `Waits for ${esc(next.waits)}. ` : ''}${Math.min(now, next.n)} of ${next.n}.${esc(honest)}</small>` : `<p>${esc(G.words(shelf, 2))}</p><small>All three.</small>`}</div></article>`; };
    box.innerHTML = `<p class="dp-says">${n} of 60</p><p class="dp-lead">What’s reached stays reached. Each shelf goes from copper to silver to gold, or finds you an instrument.</p><div class="dp-wall">${l.map(row).join('')}</div>`; fresh = new Set();
  }

  /* ---------- the almanac ---------- */
  function almanac() {
    box.innerHTML = `<div class="dp-sets" role="group" aria-label="Pages">${Object.keys(PAGES).map(k => `<button type="button" data-leaf="${k}">${PAGES[k]}</button>`).join('')}</div><div class="dp-leaf"></div>`;
    box.querySelectorAll('[data-leaf]').forEach(b => { b.onclick = () => { if (!on()) return; sound.play('page'); leaf = b.dataset.leaf; turn(); { const r = b.parentElement; r.scrollLeft = b.offsetLeft - r.offsetLeft - (r.clientWidth - b.offsetWidth) / 2; } }; }); turn();
  }
  function turn() { box.querySelectorAll('[data-leaf]').forEach(b => b.setAttribute('aria-pressed', b.dataset.leaf === leaf)); LEAF[leaf](box.querySelector('.dp-leaf')); }
  /* small pictures to tap, and what the one that was tapped is: [{ id, name, text, has, art, no: where one that isn't found comes from }] */
  function bits(groups, key) {
    const all = groups.flatMap(x => x[1]), first = all.find(x => x.id === held[key] && x.has) || all.find(x => x.has);
    return { html: `<p class="dp-about2" aria-live="polite"></p>${groups.map(([h, l]) => `${h ? `<h3>${h}</h3>` : ''}<div class="dp-bits">${l.map(x => `<button type="button" data-bit="${x.id}" ${x.has ? '' : 'disabled'}><span class="dp-pic ${x.has ? '' : 'dp-not'}">${pic(x.id)}</span>${x.has ? esc(x.name) : x.no || 'Not yet'}</button>`).join('')}</div>`).join('')}`,
      wire(el) { const tell = x => { held[key] = x && x.id; el.querySelector('.dp-about2').innerHTML = x ? `<b>${esc(x.name)}</b>${esc(x.text)}` : 'Nothing found yet. The first ones turn up on the way down.'; el.querySelectorAll('[data-bit]').forEach(b => b.setAttribute('aria-pressed', !!x && b.dataset.bit === x.id)); }; el.querySelectorAll('[data-bit]').forEach(b => { b.onclick = () => { sound.play('pick'); tell(all.find(x => x.id === b.dataset.bit)); }; }); tell(first); } };
  }
  const LEAF = {
    germs(el) {
      const here = Object.keys(GERM.GERMS).filter(id => G.BUILT.includes(GERM.GERMS[id].region)), more = Object.keys(GERM.GERMS).length - here.length;
      /* their faces, of the places you've been: each region's come with its own pictures. Without them, then */ G.BUILT.filter(r => !W().here(r) && here.some(id => GERM.GERMS[id].region === r && save.has('met:' + id))).slice(0, 1).forEach(r => g.fetched(r).then(() => { if (on() && el.isConnected && leaf === 'germs') LEAF.germs(el); }, () => { /* not today */ }));
      const one = id => { const x = GERM.GERMS[id], ok = G.cured(save, id), pal = save.far('friend:' + id), met = ok || pal || save.has('met:' + id), face = id === 'gingi' || W().here(x.region) ? W().face(id) : ''; if (!met) return `<div class="dp-big dp-show dp-germ"><div class="dp-pic dp-not">${face ? `<img src="${face}" alt="">` : ''}</div><div><b>Not met yet</b><span>${{ small: 'It’s about, somewhere on the way down.', tough: 'Something heavy, behind a tough stop.', boss: 'At the very bottom.' }[x.role]}</span></div></div>`;
        return `<div class="dp-big dp-show dp-germ" data-germ="${id}"><div class="dp-pic">${face ? `<img src="${face}" alt="">` : ''}</div><div><b>${esc(x.name)}</b>${x.latin ? `<em>${esc(x.latin)}</em>` : ''}<span>${esc(x.habit)}</span>${TRUE[id] ? `<span class="dp-true">${esc(TRUE[id].text)}</span>` : ''}${pal ? `<span>As a friend: ${esc(does(id, save.far('with:' + id)))}</span>` : ''}<div class="dp-marks">${ok ? '<i>Settled</i>' : '<i>Met</i>'}${pal ? `<i>Friends, ${count(pal, 'night')}</i>` : ''}</div></div></div>`; };
      el.innerHTML = `${G.BUILT.map(r => `<h3>${REGIONS.find(x => x.id === r).name}</h3><div class="dp-cards3">${here.filter(id => GERM.GERMS[id].region === r).map(one).join('')}</div>`).join('')}${more ? `<p class="dp-lead">${more} more live in places Timmy hasn’t been.</p>` : ''}`;
    },
    tools(el) {
      const has = id => DEF[id][0].first || save.has('tool:' + id), goal = new Set(SHELVES.flatMap(s => s.tools || [])), all = Object.keys(DEF), b = bits(Object.keys(FAMILIES).map(f => [FAMILIES[f], all.filter(id => DEF[id][0].family === f).map(id => ({ id, name: DEF[id][0].name, text: say(id), has: has(id), no: goal.has(id) ? 'A milestone' : 'Not yet' }))]), 'tools');
      el.innerHTML = `<p class="dp-says">${all.filter(has).length} of ${all.length} found</p>${b.html}`; b.wire(el);
    },
    charms(el) { const all = Object.keys(CHARMS), b = bits([['', all.map(id => ({ id, name: CHARMS[id].name, text: CHARMS[id].text, has: G.carried(save, id) }))]], 'charms'); el.innerHTML = `<p class="dp-says">${all.filter(id => G.carried(save, id)).length} of ${all.length} carried</p>${b.html}`; b.wire(el); },
    /* the hub's own questions, one line for each idea that has come up: a line it wrote for remembering it by. Nothing that hasn't been asked yet is given away */
    ideas(el) {
      const by = new Map(), all = new Set(); for (const q of engine.questions) if (q.concept) { all.add(q.concept); if (seen(q.id) && q.cue && !by.has(q.concept)) by.set(q.concept, q); } const units = engine.lectures.map(l => [l, [...by.values()].filter(q => q.lec === l.id)]).filter(x => x[1].length);
      el.innerHTML = `<p class="dp-says">${count(by.size, 'idea').replace(/^\d+/, by.size.toLocaleString('en-US'))} met</p><p class="dp-lead">${by.size ? `Here and in the Question Bank, which has ${all.size.toLocaleString('en-US')} today. Each one, in a line.` : 'Every idea you’re asked about is written down here, in a line.'}</p>${units.map(([l, qs]) => `<details data-unit="${esc(l.id)}"><summary>${esc(g.unit(l.id))}<span>${qs.length}</span></summary><ul class="dp-cues"></ul></details>`).join('')}`;
      el.querySelectorAll('[data-unit]').forEach(d => { d.ontoggle = () => { const ul = d.querySelector('ul'); if (d.open && !ul.children.length) ul.innerHTML = units.find(x => x[0].id === d.dataset.unit)[1].map(q => `<li>${esc(q.cue)}</li>`).join(''); }; });
    },
    sure(el) {
      const h = G.honest(['sure', 'right', 'maybe', 'well'].map(k => save.tallied(k))), bar = (name, x, k) => `<div class="dp-sureBar" style="--k:${k}"><p><span>${name}</span><b>${x.enough ? x.pc + '%' : 'Not yet'}</b></p><span class="dp-track"><i style="width:${x.enough ? x.pc : 0}%"></i></span><p class="dp-key"><span>${x.enough ? `${x.right.toLocaleString('en-US')} right of ${x.n.toLocaleString('en-US')}` : `${x.n} so far. It shows from ${G.FEW}.`}</span></p></div>`, u = perUnit(), rows = Object.keys(u).filter(k => u[k][0] + u[k][2] > 4).sort((a, b) => u[b][0] - u[a][0]), cell = (n, r) => n ? `${Math.round(r / n * 100)}%<small>${r} of ${n}</small>` : '–';
      el.innerHTML = `<h3 class="dp-says">${esc(h.says)}</h3><p class="dp-lead">${esc(h.tip)}</p><div class="dp-chart2">${bar('“I’m sure”', h.sure, '#0b8f6b')}${bar('“Not sure”', h.not, '#b85f1e')}</div><p class="dp-key">How often each was right. The line is 85%. It counts the answers you give in this game.</p>
        ${rows.length ? `<h3>By subject</h3><table class="dp-perUnit"><thead><tr><th scope="col">On this device</th><th scope="col">Sure</th><th scope="col">Not sure</th></tr></thead><tbody>${rows.map(k => `<tr><th scope="row">${esc(g.unit(k))}</th><td>${cell(u[k][0], u[k][1])}</td><td>${cell(u[k][2], u[k][3])}</td></tr>`).join('')}</tbody></table>` : ''}`;
    },
    stories(el) {
      const film = g.film && g.film(), play = g.replay && g.replay(), first = film ? '<h3>How it started</h3><p class="dp-lead">Graduation, a letter, a ferry and a door handle.</p><button type="button" class="dp-go" id="dp-again" style="margin:10px 0 18px">Watch the opening</button>' : '';
      const who = (S, w) => w === S.who ? S.name : w === 'you' ? 'You' : '', lines = (S, l) => `<div class="dp-tale">${l.map(([w, , t]) => w ? `<p><b>${esc(who(S, w))}</b> ${esc(t)}</p>` : `<p class="dp-beat">${esc(t)}</p>`).join('')}</div>`;
      const has = (r, k, when) => save.has(`told:${r}:${k}:${when}`), any = G.BUILT.filter(r => has(r, 1, 'before'));
      el.innerHTML = first + (any.length ? any.map(r => { const S = STORY[r]; return `<h3>${esc(S.name)}, of ${REGIONS.find(x => x.id === r).name}</h3>${S.nights.flatMap((n, i) => [['before', 'on the way in'], ['after', 'afterward']].filter(([w]) => has(r, i + 1, w)).map(([w, t]) => `<details><summary>The ${['first', 'second', 'third'][i]} night, ${t}</summary>${lines(S, n[w])}</details>`)).join('')}${has(r, 3, 'after') ? play && !S.tune ? `<button type="button" class="dp-go" data-end="${r}" style="margin:12px 0 18px">Watch how it ended</button>` : '' : '<p class="dp-lead">There’s more of this one to come.</p>'}`; }).join('') : '<p class="dp-lead">Nobody has told you theirs yet. Marlo is on his way up from the lighthouse.</p>'); if (film) page.$('again').onclick = () => { sound.play('page'); film(); }; el.querySelectorAll('[data-end]').forEach(b => { b.onclick = async () => { const r = b.dataset.end; b.disabled = true; sound.play('page'); try { await g.fetched(r); } catch (e) { b.disabled = false; b.textContent = 'It couldn’t load. Try again'; return; } if (b.isConnected) play(ENDINGS(r), r); }; });
    },
    /* a tune for each set of decorations that's whole, and a tap to hear it next. What's in a set comes with the pictures of it */
    radio(el) {
      el.innerHTML = '<p class="dp-lead">Tuning in…</p>'; W().decor().then(sets => {
        if (!on() || !el.isConnected || leaf !== 'radio') return; const l = Object.keys(sets).map(k => { const all = [...sets[k].things, sets[k].paper, sets[k].floor], n = all.filter(t => save.goods[t[0]]).length; return { id: 'radio_' + k, name: sets[k].name, n, of: all.length }; }), has = l.filter(x => x.n === x.of);
        el.innerHTML = `<p class="dp-says">${has.length} of ${l.length} tunes</p><p class="dp-lead" aria-live="polite">${has.length ? 'They take turns with the practice’s own songs. Tap one to hear it next.' : 'Finish a set of decorations, and its own tune joins the radio.'}</p><div class="dp-bits dp-tunes">${l.map(x => `<button type="button" data-tune="${x.id}" ${x.n === x.of ? 'aria-pressed="false"' : 'disabled'}>${esc(x.name)}<small>${x.n === x.of ? 'Yours' : `${x.n} of ${x.of}`}</small></button>`).join('')}</div>`;
        el.querySelectorAll('[data-tune]').forEach(b => { b.onclick = () => { const x = has.find(x => x.id === b.dataset.tune), ok = sound.doing !== 'off'; if (ok) sound.radio(has.map(x => x.id), x.id); el.querySelectorAll('[data-tune]').forEach(y => { if (!y.disabled) y.setAttribute('aria-pressed', ok && y === b); }); el.querySelector('.dp-lead').textContent = ok ? `${x.name} is on next.` : 'The sound is off. The speaker at the top turns it on.'; }; });
      }, () => { if (on() && el.isConnected && leaf === 'radio') el.innerHTML = '<p class="dp-lead">Only static. It didn’t load: try this page again in a moment.</p>'; });
    },
    wraps(el) {
      const n = WORDS.filter(([r]) => save.has('wrap:' + r)).length;
      el.innerHTML = `<ol class="dp-gaps">${WORDS.map(([r, w]) => save.has('wrap:' + r) ? `<li>${w}</li>` : '<li class="dp-gap"><span role="img" aria-label="a word that’s missing">…</span></li>').join('')}</ol><p class="dp-lead">${n ? `${n === 1 ? 'One wrapper with a word inside' : `${n} wrappers with a word inside`}. ${n < 8 ? 'Somebody meant them to go together.' : 'That’s all of them.'}` : 'Striped candy, on every doorstep in town. Nobody has looked closely at a wrapper yet.'}</p>`;
    },
  };
  /* ---------- how sure, by subject: counted on this device alone. It isn't worth the save's room, and it starts over when the save does ---------- */
  const born = () => Object.values(save.data.born).reduce((a, b) => a + b, 0), perUnit = () => { try { const x = JSON.parse(localStorage.getItem(SURE)); return x && x.b === born() && x.u && typeof x.u === 'object' ? Object.fromEntries(Object.entries(x.u).filter(([, v]) => Array.isArray(v) && v.length === 4 && v.every(Number.isFinite))) : {}; } catch (e) { return {}; } };
  function said(unit, sure, ok) { const u = perUnit(), v = u[unit] || (u[unit] = [0, 0, 0, 0]), i = sure ? 0 : 2; v[i]++; if (ok) v[i + 1]++; try { localStorage.setItem(SURE, JSON.stringify({ b: born(), u })); } catch (e) { /* a private window: only the totals, then */ } }
  return { show, came, night, visit, said, ready, look, hub };
};
module.exports.CSS = CSS;
