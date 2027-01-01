/* The People side of Build: badges on a rail. Whoever could be hired hangs there with what they'd cost; whoever works here, and the regulars in today, have theirs out, and say hello when it's clicked. It's in desk.js; everything the people do and say is chat.js's, which hands it what main.js handed that, and
     { people(), name(id), face(id), look(id): { about, build... }, said(id): what they say now, pet(): Mason, words(), long(text): how long that's up } */
'use strict';
const STAFF = require('../data/staff.js'), ROOMS = require('../data/rooms.js'), { esc } = require('./kit.js'), { scene, button, dollars } = require('./scene.js'), { build, wire, slide } = require('./tabs.js');
const CSS = `
.dp-game .dk-crew{position:absolute;inset:0;overflow:auto;padding:2px 14px 16px;scrollbar-width:thin;scrollbar-color:#b98a7a transparent}
.dp-game .dp-sheet .dk-crew h3{display:inline-block;position:relative;z-index:1;margin:6px 0 0;padding:3px 14px 6px;background:#1c0d26;color:#ffd98a;font:400 24px/1 var(--pix);box-shadow:0 0 0 3px #b9812f}
.dp-game .dk-crew p{margin:10px 0 4px;font-size:16px;font-weight:700;color:#ffe9c4}
.dp-game .dk-rail{position:relative;display:flex;flex-wrap:wrap;gap:0 18px;margin:2px 0 12px;padding:0 10px}
.dp-game .dk-badge{--tilt:0deg;position:relative;width:150px;margin-top:0;padding:54px 0 0;border:0;background:none;color:#2e1a36;text-align:center;cursor:pointer;transform-origin:50% 6px}
.dp-game .dk-badge::before{content:"";position:absolute;left:-10px;right:-10px;top:8px;height:13px;background:linear-gradient(#fbd36b,#cd8240 45%,#6d3338);box-shadow:0 0 0 3px #1c0d26,0 8px 0 rgba(16,5,24,.35)}
.dp-game .dk-swing{display:block;position:relative;transform-origin:50% -44px;rotate:var(--tilt)}
.dp-game .dk-swing::before{content:"";position:absolute;left:50%;top:-50px;width:58px;height:56px;margin-left:-29px;background:linear-gradient(118deg,transparent 41%,#17153a 41% 44%,var(--s,#218474) 44% 60%,#17153a 60% 63%,transparent 63%),linear-gradient(62deg,transparent 37%,#17153a 37% 40%,var(--s2,#36a789) 40% 56%,#17153a 56% 59%,transparent 59%)}
.dp-game .dk-swing::after{content:"";position:absolute;left:50%;top:-5px;width:30px;height:14px;margin-left:-15px;background:linear-gradient(#eaf6f6,#7a90ad);box-shadow:0 0 0 3px #17153a}
.dp-game .dk-id{display:grid;grid-template-rows:112px auto;background:#fffaf0;box-shadow:0 0 0 3px #1c0d26,5px 9px 0 3px rgba(16,5,24,.34)}
.dp-game .dk-id>i{position:relative;overflow:hidden;background:linear-gradient(var(--s,#218474) 0 13px,#f1dcb8 13px 62%,#dcbc8d 62%)}
.dp-game .dk-id img{position:absolute;left:0;right:0;bottom:0;width:100%;height:96px;object-fit:contain;object-position:50% 100%;image-rendering:pixelated;transform-origin:50% 100%}
.dp-game .dk-id b{display:block;padding:7px 2px 0;font:400 25px/1 var(--pix);overflow-wrap:anywhere}.dp-game .dk-id small{display:block;min-height:17px;padding:2px 4px 8px;font:700 13px/1.15 var(--read);color:#5c4a66}
.dp-game .dk-price1{position:absolute;z-index:1;right:-9px;top:20px;padding:3px 9px 5px;background:var(--amber);color:#2e1a36;font:400 23px/1 var(--pix);box-shadow:0 0 0 3px #1c0d26;rotate:5deg}.dp-game .dk-no .dk-price1{background:#cdbfc9;color:#55485f}.dp-game .dk-no .dk-id>i{filter:grayscale(.75)}
.dp-game .dk-badge[aria-pressed=true] .dk-id{background:#ffe9a8;box-shadow:0 0 0 3px #1c0d26,0 0 0 8px #ffb938,0 0 0 11px #1c0d26}
@media(hover:hover){.dp-game .dk-badge:hover .dk-id{background:#fff}.dp-game .dk-badge:hover .dk-swing{animation:dk-swing 1s ease-in-out}}
.dp-game .dk-open .dk-swing,.dp-game .dk-right .dk-swing,.dp-game .dk-left .dk-swing{animation:dk-swing 1.5s calc(var(--n,0)*.06s + .1s) ease-out backwards}@keyframes dk-swing{0%{transform:rotate(15deg)}22%{transform:rotate(-10deg)}45%{transform:rotate(6deg)}66%{transform:rotate(-3deg)}84%{transform:rotate(1.4deg)}}
.dp-game .dk-badge.is-up .dk-id img{animation:dk-hop .42s}@keyframes dk-hop{30%{transform:translateY(-11px) scale(.97,1.05)}60%{transform:scale(1.05,.95)}}
.dp-game .dk-portrait{position:absolute;inset:0;background:radial-gradient(circle at 50% 42%,#ffe3a0,#d79d6d 62%,#93564f)}.dp-game .dk-portrait img{position:absolute;left:50%;bottom:0;height:94%;translate:-50% 0;image-rendering:pixelated;transform-origin:50% 100%;animation:dk-plop .36s cubic-bezier(.3,1.4,.5,1)}
.dp-game .dk-job{display:inline-block;margin-top:5px;padding:2px 9px 4px;background:var(--plum);color:#fff7e6;font:400 20px/1 var(--pix)}
.dp-game .dk-says .dk-quote{position:relative;margin-top:16px;padding:10px 13px 12px;background:#fff;box-shadow:0 0 0 3px #17153a;font-weight:700;animation:dk-rise .25s}.dp-game .dk-quote::before{content:"";position:absolute;left:24px;top:-11px;width:12px;height:12px;background:#fff;box-shadow:-3px -3px 0 #17153a;rotate:45deg}
.dp-game .dk-hired{position:absolute;z-index:2;left:50%;top:56%;translate:-50% -50%;padding:4px 14px 7px;border:5px solid #c23b45;color:#c23b45;background:#fffaf0d0;font:400 42px/1 var(--pix);rotate:-11deg;animation:dk-slam .3s}
@media(max-aspect-ratio:1/1){.dp-game .dk-rail{gap:0 12px;padding:0 7px}.dp-game .dk-badge{width:calc(50% - 6px);max-width:150px}.dp-game .dk-id{grid-template-rows:86px auto}.dp-game .dk-id img{height:72px}.dp-game .dk-id b{font-size:22px}.dp-game .dk-crew{padding-inline:5px}}
@media(min-aspect-ratio:1/1) and (max-height:520px){.dp-game .dk-badge{width:124px;padding-top:46px}.dp-game .dk-id{grid-template-rows:76px auto}.dp-game .dk-id img{height:62px}.dp-game .dk-id b{font-size:21px;padding-top:4px}}
`;
const STRAPS = [['#218474', '#36a789'], ['#a83547', '#d5534f'], ['#2f74b8', '#4fa3dc'], ['#68559f', '#8c78bd'], ['#c2632f', '#ee9238']];
module.exports = function people(g) {
  const { page, save, sync, sound, name, face, long, url } = g, $ = page.$, W = () => g.world(); let was = null;
  /* why somebody can't be hired yet, or ''. The room first: that's where their desk is */
  const not = id => !save.levels[STAFF[id].room] ? `Needs the ${ROOMS[STAFF[id].room].name.toLowerCase().replace('x-ray', 'X-ray')} first.` : id === 'rosa' && save.far('story:gumwood') < 3 ? 'Rosa is keeping every night free for Marlo. Ask again once his pocket is clear.' : '';
  let cat = '';
  const pic = id => id === 'floss' ? cat : id && face(id);
  function show(at, hired) {
    g.stand(); W().wide(false); const mine = save.staff, left = Object.keys(STAFF).filter(id => !mine.includes(id)), { regulars } = g.people(), open = g.taught(), new1 = open && g.words() ? g.lesson('staff') : '', here = [...mine, ...regulars, ...(W().about.includes('floss') ? ['floss'] : [])], calm = W().calm;
    if (W().sprite('floss') && W().here('people')) cat = W().still('floss', W().sprite('floss').a.sit[0], { amb: .4 });
    const title = id => id === 'floss' ? 'Mason' : name(id), job = id => id === 'floss' ? 'The cat' : STAFF[id] ? STAFF[id].job : 'In today'; let n = 0;
    const badge = (key, id) => { const hire = key === 'hire', ok = hire && !not(id) && save.money >= STAFF[id].cost, [a, b] = STRAPS[n % 5], k = n++; return `<button type="button" class="dk-badge ${hire && !ok ? 'dk-no' : ''}" data-${key}="${id}" aria-pressed="false" style="--s:${a};--s2:${b};--n:${k % 9};--tilt:${[-1.5, 1, -.6, 1.7, .4][k % 5]}deg"><span class="dk-swing"><span class="dk-id"><i>${pic(id) ? `<img src="${pic(id)}" alt="">` : ''}</i><span><b>${esc(title(id))}</b><small>${esc(job(id))}</small></span></span>${hire ? `<em class="dk-price1" style="font-style:normal">${dollars(STAFF[id].cost)}</em>` : ''}</span></button>`; };
    const S = scene(page, { ...build(2, save, g.sides), label: 'People', from: slide(page, 2), calm, url, main: `<div class="dk-crew">${open ? left.length ? `<h3>Who you could hire</h3><div class="dk-rail">${left.map(id => badge('hire', id)).join('')}</div>` : '' : '<p>A few people in town would like to work here. Give it a few more nights, and they’ll ask.</p>'}<h3>Here today</h3><div class="dk-rail">${here.map(id => badge('chat', id)).join('')}</div></div>` }), { all, q } = S; g.to('people');
    $('toPrac').onclick = g.home; wire(page, g.sides); let picked = null; const cards = all('.dk-badge'), idOf = b => b.dataset.hire || b.dataset.chat;
    /* on the clipboard. quote: what they've just said, the same words as over their head */
    function pick(b, { quote = '', quiet } = {}) {
      const id = idOf(b), hire = !!b.dataset.hire, no = hire && not(id); was = picked = id; cards.forEach(c => c.setAttribute('aria-pressed', c === b));
      S.show({ title: title(id), pic: `<div class="dk-portrait">${pic(id) ? `<img src="${pic(id)}" alt="">` : ''}${hired === id ? '<b class="dk-hired">Hired!</b>' : ''}</div>`, html: `${quiet && new1 ? `<p class="dp-new"><b>New</b>${esc(new1)}</p>` : ''}<span class="dk-job">${esc(job(id))}</span><p>${esc(id === 'floss' ? 'Was here before you were. Timmy picked the name.' : STAFF[id] ? STAFF[id].text : g.look(id).about)}</p>${quote ? `<p class="dk-quote">${esc(quote)}</p>` : ''}`,
        act: hire ? no ? `<p class="dk-short">${esc(no)}</p>` : button('doHire', 'Hire', 'badge', STAFF[id].cost, save.money) : button('doHello', id === 'floss' ? 'Pet him' : 'Say hello', 'mug', 0, 0) }, quiet);
      if ($('doHire') && !$('doHire').disabled) $('doHire').onclick = () => hireOne(id); if ($('doHello')) $('doHello').onclick = () => { hello(b); $('doHello')?.focus({ preventScroll: true }); };
    }
    function hello(b) { if (g.phase() !== 'people') return; const id = b.dataset.chat; let t; if (id === 'floss') t = g.pet(); else { sound.play('pick'); W().greet(id); t = g.said(id); } page.hush(); if (!t) return pick(b); pick(b, { quote: id === 'floss' ? t : `“${t}”` }); b.classList.remove('is-up'); void b.offsetWidth; b.classList.add('is-up'); page.say((id === 'floss' ? '' : name(id) + ': ') + t); }
    cards.forEach(b => { b.onclick = () => { if (b.dataset.chat) return hello(b); if (picked === idOf(b)) { const d = $('doHire'); if (d && !d.disabled) d.focus({ preventScroll: true }); return; } sound.play('card'); pick(b); }; }); S.walk(() => cards, b => { sound.play('card'); pick(b); });
    const b0 = cards.find(b => idOf(b) === (at || was)) || cards.find(b => b.dataset.hire && !b.classList.contains('dk-no')) || cards[0]; if (b0) pick(b0, { quiet: 1 }); if (at && b0) { b0.scrollIntoView({ block: 'nearest' }); b0.focus({ preventScroll: true }); }
    if (hired) { sound.play('land'); const [x, y] = S.at(q('.dk-pic')); S.spray(x, y, 44, 300, S.gold, { up: 3, g: 420, end: 1 }); hired = null; }
  }
  /* hired: the desk goes, and there they are at theirs */
  async function hireOne(id) {
    if (g.phase() !== 'people' || not(id) || !save.hire(id)) return; sync.soon(); g.to('act'); sound.play('spend'); $('panel').hidden = true; page.layout(); g.refresh(); const at = W().desk(id); if (at) W().closer(at, 2.2);
    await W().wait(500); if (g.phase() !== 'act') return; sound.play('built'); W().greet(id); page.shout(`${name(id)} works here now!`, 'gold'); const L = g.words(), t = L && L.staff[id].hello; if (t) await page.bubble(() => W().over(id), t, long(t)); else await W().wait(1300); if (g.phase() !== 'act') return; W().rest(); show(id, id);
  }
  return show;
};
module.exports.CSS = CSS;
