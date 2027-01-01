/* The supply bag, open: everything Timmy carries tonight, laid out in its lining (docs/boards/game/ART_AND_SOUND.md). It lands in the dark, the clasp springs, light and
   instruments burst out of it, it goes to its corner, and each one dives for the pocket it lives in. The bag itself is game/bag.webp, eight frames (tools/pocket/bake/bag.js). In the second script, with its styles; main.js opens it over any stop of the night.
   open(g): g is { page, sound, n: the night, number, money, along: who's with him (ui/pack.js), refsHTML, words: the study notes or nothing yet, calm, pic: the bag's picture, quick: it's been opened tonight }.
   Answers { words(w) } for when the notes come in */
'use strict';
const { esc, pic, count } = require('./kit.js'), { DEF, FAMILIES, say } = require('../data/instruments.js'), CHARMS = require('../data/charms.js'), KITS = require('../data/kits.js'), MOODS = require('../data/moods.js'), WORDS = require('../data/words.js'), back = require('./back.js');
const ORDER = ['scaling', 'handpiece', 'medicine', 'prevention', 'restoration'], def = c => DEF[c.id][c.up ? 1 : 0];

/* the bag's own few: each kind once, with how many. Better ones stand apart */
function sorted(bag) { const m = new Map(); bag.forEach(c => { const k = c.id + (c.up ? '+' : ''); if (m.has(k)) m.get(k).n++; else m.set(k, { k, c, d: def(c), n: 1 }); }); return ORDER.map(f => [f, [...m.values()].filter(x => x.d.family === f).sort((a, b) => a.c.id < b.c.id ? -1 : 1)]).filter(x => x[1].length); }

function open(g) {
  const { page, sound, n, calm } = g, $ = page.$, box = $('bag'), el = $('bagIn'), kit = KITS[n.kit], fams = sorted(n.bag), tools = fams.flatMap(f => f[1]), all = [...n.charms.map(id => ({ k: 'c:' + id, id })), ...tools]; let words = g.words, picked = (tools[0] || all[0] || {}).k, timers = [], moving = [], done = false, frame = 0, bits = [], loop = 0;
  const cost = d => `<em class="dpb-cost">${d.cost}</em>`, spoken = x => x.id ? `${CHARMS[x.id].name}, a charm. ${CHARMS[x.id].text}` : `${x.d.name}${x.n > 1 ? `, ${x.n} of them` : ''}. ${say(x.c.id, x.c.up)} Costs ${x.d.cost} energy.`;
  const tile = x => `<button type="button" class="dpb-tool ${x.id ? 'dpb-charm' : `dp-${x.d.family} ${x.c.up ? 'dpb-up' : ''}`}" data-k="${x.k}" aria-pressed="false" aria-label="${esc(spoken(x))}"><span class="dpb-well">${pic(x.id || x.c.id)}</span><b>${esc(x.id ? CHARMS[x.id].name : x.d.name)}</b>${x.id ? '' : cost(x.d)}${x.n > 1 ? `<u>×${x.n}</u>` : ''}</button>`;
  el.innerHTML = `<div class="dpb-lining"></div><div class="dpb-hero"><i class="dpb-rays"></i><i class="dpb-halo"></i><i class="dpb-shade"></i><i class="dpb-bag" style="background-image:url('${g.pic}')"></i></div><canvas class="dpb-fx" aria-hidden="true"></canvas>
<div class="dpb-kit dpb-late"><h2 id="dp-bagH">Your bag</h2><p class="dpb-chips"><span>Night ${g.number}</span><span class="dpb-gold">$${g.money} tonight</span><span>${n.hp} of ${n.max} health</span></p><p><b>${esc(kit.name)}’s kit.</b> ${esc(kit.text)}</p>${n.mood ? `<p><b>${esc(MOODS[n.mood].name)}.</b> ${esc(MOODS[n.mood].text)}${n.family ? ` Tonight it’s ${FAMILIES[n.family].toLowerCase()}.` : ''}</p>` : ''}</div>
<div class="dpb-roll" tabindex="-1">${n.charms.length ? `<section class="dpb-pocket dpb-trinkets"><h3>Charms <small>${n.charms.length}</small></h3><div>${all.filter(x => x.id).map(tile).join('')}</div></section>` : ''}${fams.map(([f, l]) => `<section class="dpb-pocket dp-${f}"><h3>${FAMILIES[f]} <small>${l.reduce((s, x) => s + x.n, 0)}</small></h3><div>${l.map(tile).join('')}</div></section>`).join('')}
${g.along ? `<section class="dpb-pocket dpb-note dpb-late"><div>${g.along}</div></section>` : ''}<p class="dpb-count dpb-late">${count(n.bag.length, 'instrument')} in all</p></div>
<div class="dpb-card dpb-late" aria-live="polite"></div>`;
  const q = s => el.querySelector(s), bag = q('.dpb-bag'), hero = q('.dpb-hero'), card = q('.dpb-card'), roll = q('.dpb-roll'), cv = q('.dpb-fx'), ctx = cv.getContext('2d'), tiles = [...el.querySelectorAll('.dpb-tool')];

  /* ---------- the one that's out: big, with everything it says ---------- */
  function show(k, quiet) {
    const x = all.find(x => x.k === k); if (!x) return; picked = k; tiles.forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); const text = x.id ? CHARMS[x.id].text : say(x.c.id, x.c.up), on = Object.keys(WORDS).filter(w => new RegExp(`\\b${w}\\b`).test(text));
    card.className = `dpb-card ${done ? '' : 'dpb-late'} ${x.id ? 'dpb-ofcharm' : `dp-${x.d.family} ${x.c.up ? 'dpb-up' : ''}`}`; card.scrollTop = 0;
    card.innerHTML = `<div class="dpb-art">${pic(x.id || x.c.id)}${x.id ? '' : cost(x.d)}</div><div class="dpb-says"><h3>${esc(x.id ? CHARMS[x.id].name : x.d.name)}</h3><p class="dpb-of">${x.id ? 'Charm' : `${FAMILIES[x.d.family]}${x.n > 1 ? `, ${x.n} in the bag` : ''}`}</p><p>${esc(text)}</p>${on.map(w => `<p class="dpb-word"><b>${w}</b> ${WORDS[w]}</p>`).join('')}${x.id ? '' : back(x.c.id, g.refsHTML, words)}</div>`;
    if (!quiet && !calm) card.firstChild.animate([{ transform: 'scale(.86)' }, { transform: 'scale(1.05)' }, { transform: 'none' }], { duration: 220, easing: 'ease-out' });
  }
  tiles.forEach(b => { b.onclick = () => { if (b.dataset.k !== picked) sound.play('card'); show(b.dataset.k); if (!calm && done) { const r = b.getBoundingClientRect(); spray(r.left + r.width / 2, r.top + r.height * .4, 7, 60, ['#ffe9a8', '#ffc861']); } }; });
  /* the arrow keys go to the nearest one that way */
  el.onkeydown = e => {
    const b = e.target.closest('.dpb-tool'), way = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!b || !way) return; e.preventDefault(); const mid = t => { const r = t.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, [x, y] = mid(b); let best = null, least = 1e9;
    for (const t of tiles) { const [u, v] = mid(t), along = (u - x) * way[0] + (v - y) * way[1], off = Math.abs((u - x) * way[1]) + Math.abs((v - y) * way[0]); if (along > 8 && along + off * 2.5 < least) { least = along + off * 2.5; best = t; } } if (best) { best.focus(); best.scrollIntoView({ block: 'nearest' }); best.click(); }
  };

  /* ---------- what flies about: dust, sparks, and motes in the light ---------- */
  const P = 3; let last = 0, W = 0, H = 0;
  function spray(x, y, many, fast, tints, o = {}) { for (let i = 0; i < many; i++) { const a = o.up ? -Math.PI / 2 + (Math.random() - .5) * o.up : Math.random() * 6.283, v = fast * (.35 + Math.random() * .8); bits.push({ x, y, u: Math.cos(a) * v, v: Math.sin(a) * v * (o.flat || 1), g: o.g ?? 160, t: 0, end: (o.end || .7) * (.6 + Math.random() * .6), r: Math.random() < .3 ? 2 : 1, c: tints[i % tints.length] }); } }
  const mouth = () => { const r = bag.getBoundingClientRect(); return [r.left + r.width * .52, r.top + r.height * .56]; };
  function fx(t) {
    if (!box.open || !cv.isConnected) return; loop = requestAnimationFrame(fx); const dt = Math.min(.05, (t - last) / 1000); if (dt < .012) return; last = t; const w = Math.ceil(box.clientWidth / P), h = Math.ceil(box.clientHeight / P); if (w !== W || h !== H) { W = cv.width = w; H = cv.height = h; } ctx.clearRect(0, 0, W, H);
    if (done && bits.length < 26 && Math.random() < dt * 9) { const [x, y] = mouth(); bits.push({ x: x + (Math.random() - .5) * bag.clientWidth * .5, y, u: (Math.random() - .5) * 16, v: -18 - Math.random() * 26, g: -3, t: 0, end: 2.6, r: 1, c: Math.random() < .5 ? '#ffe9a8' : '#ffb95a' }); }
    bits = bits.filter(b => (b.t += dt) < b.end); for (const b of bits) { b.v += b.g * dt; b.x += b.u * dt; b.y += b.v * dt; ctx.globalAlpha = Math.min(1, (1 - b.t / b.end) * 1.6); ctx.fillStyle = b.c; ctx.fillRect(b.x / P | 0, b.y / P | 0, b.r, b.r); }
  }

  /* ---------- it opens ---------- */
  const at = (ms, f) => timers.push(setTimeout(f, ms)), look = f => { frame = f; bag.style.setProperty('--f', f); }, act = (e, keys, o) => { const a = e.animate(keys, { fill: 'backwards', ...o }); moving.push(a); return a; };
  /* all of it as it ends up: at once for whoever asked for less motion, and for anybody who clicks or presses a key before it's over */
  function finish() {
    if (done) return; done = true; timers.forEach(clearTimeout); moving.forEach(a => a.cancel()); el.querySelectorAll('.dpb-fly').forEach(f => f.remove()); tiles.forEach(b => b.classList.add('is-in')); el.querySelectorAll('.dpb-late').forEach(e => e.classList.remove('dpb-late')); look(7); el.classList.remove('is-stage'); hero.classList.add('is-lit');
  }
  function begin() {
    /* where everything ends up, before any of it moves. Only the ones on screen fly; the rest are there when it's scrolled to */
    const k = g.quick ? .55 : 1, T = ms => ms * k, vw = box.clientWidth, vh = box.clientHeight, view = roll.getBoundingClientRect(), goes = [], z = bag.clientWidth / 168;
    tiles.forEach(b => { const r = b.getBoundingClientRect(), i = b.querySelector('.dp-ico').getBoundingClientRect(); if (r.bottom > view.top + 20 && r.top < view.bottom - 20) goes.push([b, i]); else b.classList.add('is-in'); });
    // it lands in the middle, as big as whole pixels let it, and goes home to its corner once it's open
    const h = hero.getBoundingClientRect(), big = Math.max(z, Math.round(Math.min(vw * .9 / 168, vh * .7 / 172))) / z, stage = `translate(${vw / 2 - h.left - h.width / 2}px,${vh * .6 - h.top - h.height / 2}px) scale(${big})`, home = T(1360), gap = Math.min(48, 540 / goes.length) * k;
    el.classList.add('is-stage'); look(0); sound.play('throw'); act(hero, [{ transform: stage }, { transform: stage, offset: home / (home + T(420)), easing: 'cubic-bezier(.6,0,.2,1)' }, { transform: 'none' }], { duration: home + T(420) });
    act(bag, [{ transform: 'translateY(-90vh) rotate(-9deg)', easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: 'none' }], { duration: T(300) }); act(q('.dpb-shade'), [{ transform: 'scale(.2)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: T(300) });
    el.querySelectorAll('.dpb-pocket').forEach((e, i) => act(e, [{ transform: 'translateY(70px)', opacity: 0 }, { transform: 'translateY(-6px)', opacity: 1, offset: .7 }, { transform: 'none', opacity: 1 }], { delay: home + T(40) + i * T(55), duration: T(340), easing: 'ease-out' }));
    at(T(300), () => { look(1); sound.play('land'); sound.play('rock'); const r = bag.getBoundingClientRect(); [-1, 1].forEach(d => spray(r.left + r.width * (.5 + d * .25), r.bottom - 8, 18, 260, ['#c9a78c', '#8d6a63'], { flat: .3, g: -20, end: .6 })); act(el, [{ transform: 'translateY(9px)' }, { transform: 'translateY(-5px)' }, { transform: 'none' }], { duration: 170 }); });
    at(T(400), () => look(0)); at(T(470), () => { hero.classList.add('is-warm'); act(bag, [0, -4, 5, -5, 4, 0].map(d => ({ transform: `rotate(${d}deg)` })), { duration: T(260) }); sound.play('lock'); });
    at(T(740), () => { look(2); sound.play('clang'); const [x, y] = mouth(); spray(x, y + 12, 9, 220, ['#fff6c9', '#ffc861']); }); [3, 4, 5, 6, 7].forEach((f, i) => at(T(800) + i * 48 * k, () => look(f)));
    at(T(860), () => {
      const [mx, my] = mouth(); el.classList.remove('is-stage'); hero.classList.add('is-lit'); sound.play('light'); sound.play('mirror'); act(q('.dpb-halo'), [{ transform: 'scale(.1)', opacity: 1 }, { transform: 'scale(2.4)', opacity: .9, offset: .5 }, { transform: 'none', opacity: 1 }], { duration: 560, easing: 'ease-out' }); spray(mx, my, 80, Math.max(330, vh * .75), ['#fff6c9', '#ffc861', '#ff9d4a', '#7ff0cf'], { up: 2.4, g: 480, end: 1.2 });
      // up they go, into a fan over the bag, and hang there; then each dives for its own pocket
      goes.forEach(([b, r], i) => {
        const f = b.querySelector('.dp-ico').cloneNode(); f.classList.add('dpb-fly'); f.style.left = r.left + 'px'; f.style.top = r.top + 'px'; f.style.setProperty('--s', r.width + 'px'); el.append(f); const cx = r.left + r.width / 2, cy = r.top + r.height / 2, m = goes.length, a = Math.PI * (1.06 + .88 * (m > 1 ? i / (m - 1) : .5)), far = i % 2 && m > 7 ? .64 : 1, x = vw / 2 + Math.cos(a) * Math.min(vw * .4, 560) * far - cx, y = my + Math.sin(a) * Math.min(vh * .42, my - 40) * far - cy, tilt = Math.cos(a) * 26, up = T(i * 14), dive = T(640) + i * gap, d = dive + T(360) - up;
        const fly = act(f, [{ transform: `translate(${mx - cx}px,${my - cy}px) rotate(${tilt * 9}deg) scale(.4)`, easing: 'cubic-bezier(.1,.9,.3,1)' }, { transform: `translate(${x}px,${y}px) rotate(${tilt}deg) scale(1.5)`, offset: T(330) / d, easing: 'ease-in-out' }, { transform: `translate(${x}px,${y - 12}px) rotate(${tilt * .6}deg) scale(1.5)`, offset: (dive - up) / d, easing: 'cubic-bezier(.6,-.2,.8,.6)' }, { transform: 'none' }], { delay: up, duration: d, fill: 'both' });
        fly.onfinish = () => { f.remove(); b.classList.add('is-in'); act(b, [{ transform: 'scale(1.16)', filter: 'brightness(1.7)' }, { transform: 'scale(.97)', filter: 'none', offset: .6 }, { transform: 'none' }], { duration: 190 }); spray(cx, cy, 5, 100, ['#fff6c9', '#ffc861'], { end: .4 }); if (i % 2 === 0) sound.play('deal', 0, 0, cx / vw * 2 - 1); };
      });
    });
    at(home, () => sound.play('throw')); at(home + T(120), () => el.querySelectorAll('.dpb-late').forEach(e => e.classList.add('is-in'))); at(T(860 + 640 + 360) + goes.length * gap + 200, () => { finish(); sound.play('pick'); });
  }
  show(picked, true); box.showModal(); (tiles.find(b => b.dataset.k === picked) || $('bagClose')).focus({ preventScroll: true }); roll.scrollTop = 0; box.onclose = () => { finish(); cancelAnimationFrame(loop); el.innerHTML = ''; };
  if (calm) finish(); else { loop = requestAnimationFrame(fx); begin(); const hurry = e => { if (done) return; if (!(e.type === 'keydown' && /^(Tab|Shift|Escape)$/.test(e.key))) finish(); }; el.addEventListener('pointerdown', hurry); el.addEventListener('keydown', hurry); }
  /* it's been poked: something in there rattles */
  hero.onclick = () => { if (calm || !done || frame !== 7) return; sound.play('rock'); look(6); setTimeout(() => look(7), 90); act(bag, [0, -4, 4, -2, 0].map(d => ({ transform: `rotate(${d}deg)` })), { duration: 240 }); const [x, y] = mouth(); spray(x, y, 22, 260, ['#fff6c9', '#ffc861', '#7ff0cf'], { up: 1.6, g: 420, end: .9 }); };
  return { words(w) { words = w; if (box.open && el.contains(card)) show(picked, true); } };
}

const CSS = `
.dp-game #dp-bag{width:100%;max-width:none;height:100%;max-height:none;margin:0;padding:0;border:0;border-image:none;box-shadow:none;filter:none;overflow:hidden;background:#160a26;color:#fff1d6}
.dp-game #dp-bag::backdrop{background:#160a26}
.dp-game #dp-bagIn{position:absolute;inset:0;display:grid;grid-template:auto 1fr/minmax(270px,27%) minmax(0,1fr) minmax(280px,25%);grid-template-areas:"hero roll card" "kit roll card";gap:0 26px;padding:26px max(26px,2.4vw)}
.dp-game #dp-bag #dp-bagClose{position:absolute;z-index:6;right:max(14px,env(safe-area-inset-right));top:max(14px,env(safe-area-inset-top));width:46px;height:46px;margin:0;padding:12px;background:#2a1440;color:#fff1d6;border:3px solid #d99a3f;box-shadow:0 0 0 3px #160a26}
.dp-game #dp-bag #dp-bagClose:hover{background:var(--coral)}.dp-game #dp-bagClose svg{display:block;width:100%;height:100%}.dp-game #dp-bagClose rect{fill:currentColor}
.dp-game .dpb-lining{position:absolute;inset:0;transition:filter .3s;background:radial-gradient(circle at 15% 34%,#a03c5a,#6a2450 26%,#38163f 56%,#190b2a)}
.dp-game .dpb-lining:after{content:"";position:absolute;inset:0;opacity:.5;background:repeating-linear-gradient(45deg,#ffd9a014 0 2px,transparent 2px 46px),repeating-linear-gradient(-45deg,#0a031699 0 2px,transparent 2px 46px)}
.dp-game .is-stage .dpb-lining{filter:brightness(.42)}
.dp-game .dpb-fx{position:absolute;inset:0;z-index:4;width:100%;height:100%;image-rendering:pixelated;pointer-events:none}
.dp-game .dpb-hero{--z:2;grid-area:hero;position:relative;justify-self:center;width:calc(var(--z)*168px);height:calc(var(--z)*138px)}
.dp-game .dpb-hero>i{position:absolute;pointer-events:none}
.dp-game .dpb-bag{left:0;bottom:0;width:calc(var(--z)*168px);height:calc(var(--z)*172px);background-size:800% 100%;background-position:calc(var(--f,7)*100%/7) 0;image-rendering:pixelated;transform-origin:50% 96%}
.dp-game .dpb-hero .dpb-bag{pointer-events:auto;cursor:pointer}
.dp-game .dpb-shade{left:12%;right:10%;bottom:-3%;height:15%;border-radius:50%;background:#0b0416b3}
.dp-game .dpb-rays{left:52%;top:46%;width:180vmax;height:180vmax;margin:-90vmax;opacity:0;scale:.15;background:repeating-conic-gradient(#ffd27a2e 0 7deg,transparent 7deg 18deg,#ff9d4a1c 18deg 22deg,transparent 22deg 36deg);-webkit-mask:radial-gradient(circle,#000,transparent 58%);mask:radial-gradient(circle,#000,transparent 58%);transition:opacity .35s,scale .6s cubic-bezier(.2,1.2,.4,1)}
.dp-game .dpb-halo{left:52%;top:42%;width:calc(var(--z)*190px);height:calc(var(--z)*190px);margin:calc(var(--z)*-95px);border-radius:50%;opacity:0;background:radial-gradient(#fff1b8cc,#ffb95a80 24%,#ff7d4a33 46%,transparent 70%);transition:opacity .25s}
.dp-game .is-warm .dpb-halo{opacity:.35}.dp-game .is-lit .dpb-halo{opacity:.8}
.dp-game .is-lit .dpb-rays{opacity:1;scale:1;animation:dpb-turn 90s linear infinite}
@keyframes dpb-turn{to{rotate:360deg}}
.dp-game .dpb-kit{grid-area:kit;position:relative;z-index:1;align-self:start;margin-top:14px;font-size:15.5px;line-height:1.38;text-shadow:0 2px #160a26}
.dp-game .dpb-kit p{margin-top:9px}.dp-game .dpb-kit p b{color:#ffd98a}
.dp-game #dp-bag h2{font:400 clamp(44px,6.4vh,66px)/.85 var(--pix);color:#fff7d6;text-shadow:0 3px #e0a24e,0 6px #7c2f45,0 9px #160a26}
.dp-game .dpb-chips{display:flex;flex-wrap:wrap;gap:7px}
.dp-game .dpb-chips span{padding:2px 9px 4px;background:#160a26cc;box-shadow:inset 0 0 0 2px #7f4a66;font:400 20px/1.1 var(--pix)}.dp-game .dpb-chips .dpb-gold{color:#ffd166;box-shadow:inset 0 0 0 2px #b9812f}
.dp-game .dpb-roll{grid-area:roll;position:relative;z-index:1;display:flex;flex-wrap:wrap;align-content:flex-start;gap:20px 18px;overflow:auto;overscroll-behavior:contain;padding:12px 9px 26px;scrollbar-color:#d99a3f transparent;-webkit-mask:linear-gradient(transparent,#000 12px calc(100% - 22px),transparent);mask:linear-gradient(transparent,#000 12px calc(100% - 22px),transparent)}
.dp-game .dpb-pocket{flex:1 1 auto;position:relative;padding:9px 13px 15px;background:linear-gradient(#ffffff12,transparent 26%),#5a3029;box-shadow:0 0 0 3px #1d0d25,0 0 0 6px #8c5237,0 0 0 9px #1d0d25,0 14px 0 6px #0b041699}
.dp-game .dpb-pocket:after{content:"";position:absolute;inset:4px;border:2px dashed #e2a7614d;pointer-events:none}
.dp-game #dp-bag .dpb-pocket h3{display:inline-block;position:relative;margin:0 0 9px;padding:2px 10px 4px;font:400 23px/1 var(--pix);color:#fff7e6;background:var(--f2,#a84664);box-shadow:0 0 0 2px #1d0d25,inset 0 2px var(--f1,#d3677a)}
.dp-game .dpb-pocket h3 small{font-size:1em;opacity:.8}
.dp-game .dpb-pocket>div{display:flex;flex-wrap:wrap;gap:12px}
.dp-game .dpb-pocket:not(.dpb-note)>div:after{content:"";flex:1 1 0;min-height:60px;margin:0 2px;background:linear-gradient(#fff3 2px,transparent 2px) 0 100%/100% 18px no-repeat,repeating-linear-gradient(90deg,transparent 0 40px,#1d0d25 40px 43px,#ffd9a055 43px 45px),repeating-linear-gradient(90deg,#0003 0 3px,transparent 3px 7px),var(--f3,#762f55);height:18px;min-height:0;align-self:center;box-shadow:0 3px #0005,0 -2px #0004}
.dp-game .dpb-trinkets{flex-basis:100%;background:linear-gradient(#ffffff12,transparent 26%),#3a2256;--f1:#b58be6;--f2:#6c4aa6;--f3:#46307c;--f4:#271b4d}
.dp-game .dpb-note{flex-basis:100%;background:#2c173d}.dp-game .dpb-note>div{display:block;position:relative;font-size:15px}.dp-game #dp-bag .dpb-note h3{margin:8px 0 4px;background:none;box-shadow:none;padding:0;color:#ffd98a}.dp-game #dp-bag .dpb-note :is(p,ol){color:#fff1d6}.dp-game #dp-bag .dpb-note ol{padding-left:22px}
.dp-game .dpb-count{flex-basis:100%;text-align:center;font:400 20px/1 var(--pix);color:#e9bfa2}
.dp-game .dpb-tool{--s:96px;position:relative;z-index:1;width:122px;padding:0 0 7px;background:#2b1523;color:#fff1d6;box-shadow:0 0 0 3px #1d0d25;text-align:center;transition:translate .12s}
.dp-game .dpb-well{position:relative;display:grid;place-items:center;height:106px;overflow:hidden;background:repeating-conic-gradient(from 4deg at 50% 58%,#fff0c81c 0 15deg,transparent 15deg 30deg),radial-gradient(circle at 50% 55%,var(--f1,#d3677a) 0 24%,var(--f2,#a84664) 24% 46%,var(--f3,#762f55) 46% 72%,var(--f4,#4a1b42) 72%);box-shadow:inset 0 0 0 3px #1d0d2580,inset 0 7px #0003}
.dp-game .dpb-well:after{content:"";position:absolute;left:0;right:0;bottom:15px;height:13px;background:linear-gradient(#ffffff30 2px,transparent 2px),repeating-linear-gradient(90deg,#0002 0 3px,transparent 3px 7px),var(--f2,#a84664);box-shadow:0 2px #0005,0 -1px #0004}
.dp-game .dpb-well .dp-ico{filter:drop-shadow(0 5px 0 #140820aa);transition:translate .14s}
.dp-game .dpb-tool b{display:block;padding:6px 4px 0;font:400 20px/1 var(--pix);overflow-wrap:anywhere}
.dp-game .dpb-cost{position:absolute;z-index:2;left:-7px;top:-8px;width:29px;height:29px;background:var(--amber);color:var(--ink);box-shadow:0 0 0 3px #1d0d25,inset 0 3px #ffeeb0;font:400 25px/28px var(--pix);text-align:center}
.dp-game .dpb-tool u{position:absolute;z-index:2;right:0;top:0;padding:1px 6px 3px;background:#1d0d25;color:#ffd98a;font:400 21px/1 var(--pix);text-decoration:none}
.dp-game .dpb-up{box-shadow:0 0 0 3px #ffd166,0 0 0 6px #1d0d25}.dp-game .dpb-up.dpb-tool b{color:#ffd98a}
.dp-game .dpb-up .dpb-well:before,.dp-game .dpb-up .dpb-art:before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(115deg,transparent 42%,#fff3c475 48% 52%,transparent 58%) 130% 0/250% 100%;animation:dpb-shine 3.6s infinite}
@keyframes dpb-shine{0%,55%{background-position:130% 0}85%,100%{background-position:-40% 0}}
.dp-game .dpb-tool:hover .dp-ico,.dp-game .dpb-tool[aria-pressed=true] .dp-ico{translate:0 -7px}
.dp-game .dpb-tool[aria-pressed=true]{background:#fff1d6;color:var(--ink);box-shadow:0 0 0 3px #1d0d25,0 0 0 7px #ffe08a}.dp-game .dpb-tool[aria-pressed=true] b{color:var(--ink)}
.dp-game .dpb-charm{--s:48px;width:104px}.dp-game .dpb-charm .dpb-well{height:60px}.dp-game .dpb-charm .dpb-well:after{display:none}
.dp-game .dpb-tool:not(.is-in){background:#2b1523;box-shadow:0 0 0 3px #1d0d25}.dp-game .dpb-tool:not(.is-in)>*{opacity:0}
.dp-game .dpb-fly{position:fixed;z-index:3;pointer-events:none;filter:drop-shadow(0 0 7px #ffcf6b)}
.dp-game .dpb-late{opacity:0}.dp-game .dpb-late.is-in{opacity:1;transition:opacity .4s}
.dp-game .dpb-card{grid-area:card;position:relative;z-index:1;align-self:center;max-height:calc(100% - 110px);overflow:auto;background:linear-gradient(#fffaf0,#fbe5c0);color:var(--ink);box-shadow:0 0 0 3px #1d0d25,0 0 0 7px var(--f1,#d3677a),0 0 0 10px #1d0d25,0 20px 0 6px #0b041699;margin:0 10px}
.dp-game .dpb-card.dpb-up{box-shadow:0 0 0 3px #1d0d25,0 0 0 7px #ffd166,0 0 0 10px #1d0d25,0 20px 0 6px #0b041699}
.dp-game .dpb-ofcharm{--f1:#b58be6;--f2:#6c4aa6;--f3:#46307c;--f4:#271b4d}
.dp-game .dpb-art{--s:192px;position:relative;display:grid;place-items:center;height:212px;overflow:hidden;background:repeating-conic-gradient(from 4deg at 50% 58%,#fff0c821 0 15deg,transparent 15deg 30deg),radial-gradient(circle at 50% 55%,var(--f1,#d3677a) 0 24%,var(--f2,#a84664) 24% 46%,var(--f3,#762f55) 46% 72%,var(--f4,#4a1b42) 72%)}
.dp-game .dpb-art .dp-ico{filter:drop-shadow(0 8px 0 #14082099)}
.dp-game .dpb-art .dpb-cost{left:9px;top:9px;width:44px;height:44px;font-size:40px;line-height:42px}
.dp-game .dpb-says{padding:12px 16px 18px;font-size:16.5px;line-height:1.4}.dp-game .dpb-says p{margin-top:7px}
.dp-game #dp-bag .dpb-says h3{margin:0;font:400 36px/.95 var(--pix);color:var(--plum)}
.dp-game .dpb-says .dpb-of{margin-top:2px;font:400 21px/1 var(--pix);color:var(--f3,#762f55)}
.dp-game .dpb-word{font-size:14.5px;color:var(--soft)}.dp-game .dpb-word b{color:var(--plum)}
@media(min-width:1600px) and (min-height:900px){.dp-game .dpb-hero{--z:3}.dp-game .dpb-kit{font-size:18px}.dp-game .dpb-tool{width:136px}.dp-game .dpb-says{font-size:18px}}
@media(max-width:1500px){.dp-game .dpb-tool:not(.dpb-charm){--s:72px;width:93px}.dp-game .dpb-tool:not(.dpb-charm) .dpb-well{height:86px}}
@media(max-width:1180px),(max-height:640px){.dp-game .dpb-tool:not(.dpb-charm){--s:72px;width:92px}.dp-game .dpb-tool:not(.dpb-charm) .dpb-well{height:80px}.dp-game .dpb-tool b{font-size:18px}.dp-game .dpb-art{--s:144px;height:156px}.dp-game #dp-bagIn{gap:0 14px;padding:16px;grid-template-columns:minmax(200px,26%) minmax(0,1fr) minmax(220px,27%)}}
@media(max-height:640px) and (min-aspect-ratio:1/1){.dp-game .dpb-hero{--z:1}.dp-game .dpb-kit{overflow:auto;align-self:stretch;margin-top:8px;font-size:14px;line-height:1.3;min-height:0}.dp-game .dpb-chips span{font-size:18px}.dp-game #dp-bag h2{font-size:38px}.dp-game .dpb-card{max-height:calc(100% - 60px);align-self:end}.dp-game .dpb-art{--s:96px;height:100px}.dp-game .dpb-says{font-size:15px;line-height:1.3;padding:8px 12px 12px}.dp-game #dp-bag .dpb-says h3{font-size:28px}}
@media(max-aspect-ratio:1/1){
 .dp-game #dp-bagIn{grid-template:auto minmax(0,1fr) auto/168px minmax(0,1fr);grid-template-areas:"hero kit" "roll roll" "card card";gap:12px;padding:max(12px,env(safe-area-inset-top)) 12px max(14px,env(safe-area-inset-bottom))}
 .dp-game .dpb-lining{background:radial-gradient(circle at 24% 12%,#a03c5a,#6a2450 20%,#38163f 48%,#190b2a)}
 .dp-game .dpb-hero{--z:1;align-self:end}.dp-game .dpb-kit{margin:0;font-size:14px;line-height:1.3;align-self:center}.dp-game .dpb-kit p{margin-top:6px}.dp-game .dpb-kit .dpb-chips{margin:12px 50px 0 0}.dp-game #dp-bag h2{font-size:38px;padding-right:44px}.dp-game .dpb-chips{gap:5px}.dp-game .dpb-chips span{padding:1px 7px 3px;font-size:18px}
 .dp-game .dpb-roll{gap:19px 16px;padding:10px 9px 18px}.dp-game .dpb-pocket{padding:8px 10px 12px}.dp-game .dpb-tool:not(.dpb-charm){width:96px}.dp-game .dpb-charm{width:72px}.dp-game .dpb-charm b{font-size:17px}.dp-game .dpb-pocket>div{gap:11px}
 .dp-game .dpb-card{display:grid;grid-template-columns:104px minmax(0,1fr);max-height:min(37vh,300px);margin:0 8px 4px}.dp-game .dpb-art{--s:96px;height:auto;min-height:128px}.dp-game .dpb-art .dpb-cost{left:6px;top:6px;width:32px;height:32px;font-size:28px;line-height:30px}
 .dp-game .dpb-says{padding:9px 12px 12px;font-size:15px;line-height:1.32}.dp-game #dp-bag .dpb-says h3{font-size:27px}
}
@media(max-aspect-ratio:1/1) and (min-width:760px){.dp-game #dp-bagIn{grid-template-columns:336px minmax(0,1fr);padding:26px}.dp-game .dpb-hero{--z:2}.dp-game .dpb-kit{font-size:17px}}
@media(max-width:350px){.dp-game #dp-bagIn{grid-template-columns:118px minmax(0,1fr);gap:8px}.dp-game .dpb-hero{width:118px;height:104px}.dp-game .dpb-bag{left:-25px}.dp-game .dpb-kit p:not(.dpb-chips){font-size:13px;line-height:1.22}.dp-game .dpb-card{grid-template-columns:76px minmax(0,1fr)}.dp-game .dpb-art{--s:72px;min-height:96px}.dp-game .dpb-tool:not(.dpb-charm){width:77px}.dp-game .dpb-tool b{font-size:16px}.dp-game #dp-bag h2{font-size:30px}.dp-game .dpb-kit .dpb-chips{margin:27px 0 0}}`;
module.exports = { open, CSS };
