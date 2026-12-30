/* The end of a night, on the same stage as its beginning (stage.js, tonight.js): the place in the light of what was won, a lantern for each night of its story with tonight's just lit, and Timmy cheering, or asleep. What he
   found comes flying out of his bag, one thing at a time, each onto a card that says what sort of thing it is and what it's for. The rest is in slots: the charm to keep, the jobs on the notice board, where the money came
   from and what's worth remembering. Before this script is here there's a plain one (screens.js). In more.js. */
'use strict';
const { esc, pic } = require('./kit.js'), { DEF, say } = require('../data/instruments.js'), THINGS = require('../data/things.js'), CHARMS = require('../data/charms.js'), GERM = require('../data/germs.js'), WEAR = require('../world/wear.js'), { go, each } = require('./screens.js'), { slots, wireSlots } = require('./tonight.js'), { stage } = require('./stage.js');
const CSS = `
.dp-game:has(.dp-over) #dp-tools#dp-tools{visibility:hidden}
.dp-game .dp-over .dp-wayh{padding:14px 12px 0;text-align:center}.dp-game .dp-over .dp-wayh p{display:inline-block;margin:9px 0 0;padding:4px 10px 5px;background:rgba(23,21,58,.88);font-size:15px;line-height:1.3}
.dp-game .dp-over .dp-rope{justify-content:center;pointer-events:none;margin-top:4px}.dp-game .dp-over .dp-rope>*{flex:0 0 auto}.dp-game .dp-over .dp-rope .dp-won1 b{color:var(--dark);background:#ffe3a0}
.dp-game .dp-over .dp-deck{grid-template-rows:auto auto minmax(0,1fr) auto}
.dp-game .dp-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding:13px 18px 2px}
.dp-game .dp-stats>div{padding:6px 4px 8px;text-align:center;background:#17153a}
.dp-game .dp-stats b{display:block;font:400 34px/1 var(--pix);color:#fff1d6}.dp-game .dp-stats b small{font-size:22px;color:var(--soft)}
.dp-game .dp-stats span{display:block;font-size:13px;line-height:1.2;color:var(--soft)}.dp-game .dp-stats .dp-coins b{color:var(--amber)}
.dp-game .dp-stats i{display:block;height:6px;margin:5px 9px 0;background:#3b3673}.dp-game .dp-stats i::before{content:"";display:block;height:100%;width:var(--w);background:var(--k)}
.dp-game .dp-loot{display:grid;gap:14px;padding:3px}
.dp-game .dp-haul{--k:#ffc861;position:relative;display:grid;grid-template-columns:78px 1fr;gap:0 12px;align-items:center;background:#2a2760;box-shadow:-3px 0 0 var(--k),3px 0 0 var(--k),0 -3px 0 var(--k),0 3px 0 var(--k)}
.dp-game .dp-haul em{grid-column:1/-1;padding:2px 9px 4px;background:var(--k);color:#1d1838;font:400 20px/1 var(--pix)}
.dp-game .dp-haul .dp-pic{position:relative;height:78px;display:grid;place-items:center;overflow:hidden;background:radial-gradient(circle,#5b539f,#2a2760 74%)}.dp-game .dp-haul .dp-pic img{image-rendering:pixelated}.dp-game .dp-haul .dp-pic>img{max-width:70px;max-height:70px}
.dp-game .dp-haul>div:last-child{padding:8px 10px 9px 0}.dp-game .dp-haul b{display:block;font:400 25px/1 var(--pix);color:#fff1d6}.dp-game .dp-haul span{display:block;margin-top:3px;font-size:14.5px;line-height:1.3;color:#e4dbf5}
.dp-game .dp-haul.dp-it{--k:#ff9d8c}.dp-game .dp-haul.dp-room1{--k:#6fe0c2}.dp-game .dp-haul.dp-pal1{--k:#a5e07c}.dp-game .dp-haul.dp-up{--k:#c5a8ff}
.dp-game .dp-fly{position:absolute;z-index:4;left:0;top:0;width:78px;height:78px;display:grid;place-items:center;pointer-events:none;background:radial-gradient(circle,rgba(255,238,190,.95),rgba(255,206,110,.5) 42%,transparent 70%)}.dp-game .dp-fly img{image-rendering:pixelated;max-width:70px;max-height:70px}
.dp-game .dp-todo{display:grid;gap:10px}.dp-game .dp-todo>div{padding:9px 12px 10px;background:#2a2760;font-size:15px;line-height:1.3}.dp-game .dp-todo>div>b{float:right;margin-left:10px;font:400 21px/1.1 var(--pix);color:var(--soft)}.dp-game .dp-todo .dp-did>b{color:var(--teal)}
.dp-game .dp-todo i{clear:both;display:block;height:8px;margin-top:7px;background:#17153a}.dp-game .dp-todo i::before{content:"";display:block;height:100%;width:var(--w);background:var(--amber)}.dp-game .dp-todo .dp-done1{box-shadow:inset 4px 0 0 var(--teal)}.dp-game .dp-todo .dp-done1 i::before{background:var(--teal)}
.dp-game .dp-over .dp-pay{margin:0}.dp-game .dp-over .dp-pay div{font-size:15.5px;color:var(--ink);border-color:#3b3673}.dp-game .dp-over .dp-pay .dp-sum{color:var(--amber);font-size:30px}
.dp-game .dp-over .dp-cue{padding:9px 12px;background:#2a2760;box-shadow:inset 4px 0 0 var(--amber)}
.dp-game .dp-lit1 .dp-over .dp-wayh{--at:2.05s}.dp-game .dp-lit1 .dp-over .dp-wayh>*{transform-origin:50% 50%}
@media(max-aspect-ratio:1/1){.dp-game .dp-over .dp-wayh h2{font-size:clamp(28px,9vw,54px)}.dp-game .dp-over .dp-rope b{display:none}.dp-game .dp-over .dp-rope>*{padding-bottom:0;min-height:0}}
@media(min-aspect-ratio:1/1){.dp-game .dp-over .dp-deck{padding-top:10px}}
@media(max-aspect-ratio:1/1) and (max-height:620px){.dp-game .dp-stats{padding-top:9px}.dp-game .dp-stats>div{padding:3px 4px 5px}.dp-game .dp-stats b{font-size:27px}.dp-game .dp-stats i{display:none}.dp-game .dp-over .dp-wayh p{font-size:13.5px;margin-top:5px}}
@media(max-height:500px){.dp-game .dp-stats{padding-top:4px}.dp-game .dp-stats b{font-size:25px}.dp-game .dp-stats i{display:none}.dp-game .dp-over .dp-wayh p{margin-top:3px;font-size:13px}}
`;
/* one thing brought home: what sort of thing, which one, and what it's for. art: a picture, or a piece of the page */
const got = (sort, cls, art, name, text) => `<div class="dp-haul ${cls}"><em>${esc(sort)}</em><div class="dp-pic ${/^<i>/.test(art) ? 'dp-him' : ''}">${art}</div><div><b>${esc(name)}</b><span>${esc(text)}</span></div></div>`;
/* how a job stands. was: how far it had got before tonight */
function todo(j, was) {
  const did = j.n - was, [k, of] = j.done ? [1, 1] : j.of > 1 ? [j.n, j.of] : j.best || [0, 1];
  return `<div class="${j.done ? 'dp-done1' : ''} ${did > 0 || j.done ? 'dp-did' : ''}"><b>${j.done ? 'Done!' : j.of > 1 ? `${j.n} of ${j.of}` : k ? `Best: ${k} of ${of}` : 'Not yet'}</b>${esc(j.text)}${j.done ? ` Collect $${j.pay} at the notice board.` : did > 0 ? ` ${did} more tonight.` : ''}<i aria-hidden="true" style="--w:${k / of * 100}%"></i></div>`;
}
/* e: how it ended (main.js wrap), with jobs: [[the job now, how far it was]] and grew: [{ sort, art, name, text }], what packing and the board have to say. The rest is as screens.js has it */
function pay(page, sound, { W, url, e, n, missed, to, at, still, onDone, onKeep }) {
  const cues = missed.filter(q => q.cue).slice(0, 6), keep = e.won && n.offer || [], clear = e.story === 3, bag = [];
  if (e.tool) bag.push(got('New instrument', 'dp-it', pic(e.tool), DEF[e.tool][0].name, `${say(e.tool)} You may be offered it from tomorrow night.`));
  for (const id of e.friends) bag.push(got('New friend', 'dp-pal1', `<img src="${WEAR.face(W, id)}" alt="">`, GERM.of(id).name, 'It can come along and help. Pick it when you light the lamp.'));
  for (const k of e.kept || []) bag.push(got('For your practice', 'dp-room1', e.pic ? e.pic(k) : '', THINGS[k].name, 'It’s up in your practice already. You can move it anywhere.'));
  for (const g of e.grew || []) bag.push(got(g.sort, 'dp-up', g.art, g.name, g.text));
  const done = (e.jobs || []).filter(j => j[0].done).length, L = [
    bag.length && { id: 'found', name: 'Found', n: bag.length, html: `<div class="dp-loot">${bag.join('')}</div>${e.more ? `<p>${esc(e.more)}</p>` : ''}` },
    keep.length && { id: 'charm', name: 'Charm', html: `<p>${keep.length > 1 ? 'Keep one charm for the next night.' : 'Kept for the next night.'}</p><div class="dp-cards3" role="group" aria-label="Charms">${keep.map((id, i) => `<button type="button" class="dp-big" data-keep="${id}" aria-pressed="${!i}"><div class="dp-pic">${pic(id)}</div><div><b>${esc(CHARMS[id].name)}</b><span>${esc(CHARMS[id].text)}</span></div></button>`).join('')}</div>` },
    e.jobs && e.jobs.length && { id: 'jobs', name: 'Jobs', n: done, html: `<p>Your jobs from the notice board.</p><div class="dp-todo">${e.jobs.map(j => todo(...j)).join('')}</div>` },
    { id: 'money', name: 'Money', html: `<div class="dp-pay">${e.pay.lines.map(l => `<div><span>${esc(l[0])}</span><span>${l[1] < 0 ? '−' : ''}$${Math.abs(l[1])}</span></div>`).join('')}<div class="dp-sum"><span>Earned</span><span>$${e.pay.total}</span></div></div>` },
    cues.length && { id: 'notes', name: 'Review', n: cues.length, html: `<p>Worth remembering, from the ones you missed.</p>${cues.map(q => `<p class="dp-cue">${esc(q.cue)}</p>`).join('')}` },
  ].filter(Boolean);
  const nights = e.story ? [1, 2, 3].map(k => `<div class="${k === e.story ? 'dp-won1' : ''}"><b>Night ${k}</b></div>`).join('') : `<div class="${e.won ? 'dp-won1' : ''}"><b>${esc(at.where)}</b></div>`;
  let shown = !bag.length || still || !e.won, ran = still;
  const S = stage({ W, url, sound, mode: 'end', key: n, won: e.won, onBag: from => { shown = true; if (!p.isConnected) return; fly(from); count(); } });
  const p = page.sheet(`<div class="dp-way dp-over"><header class="dp-wayh"><h2>${!e.won ? 'Timmy needs a nap' : clear ? `${esc(at.where)} is clear!` : at.better || 'The gums feel better'}</h2>
      <p>${!e.won ? 'You keep everything your answers earned. Timmy can try again tomorrow night.' : clear ? `${at.clear} That’s the whole story here, so you never have to come back.` : e.story ? `${esc(at.where)}: ${e.story} of 3 story nights done.` : 'Another night done.'}</p></header>
    <div class="dp-rope" aria-hidden="true">${nights}</div><div class="dp-stand"></div>
    <div class="dp-deck"><div class="dp-stats"><div><b>${n.right}<small>/${n.asked}</small></b><span>right</span><i style="--w:${n.asked ? n.right / n.asked * 100 : 0}%;--k:#6fe0c2"></i></div><div><b>${Math.max(0, n.hp)}<small>/${n.max}</small></b><span>health left</span><i style="--w:${Math.max(0, n.hp) / n.max * 100}%;--k:#ff8f8a"></i></div><div class="dp-coins"><b id="dp-sum" aria-label="$${e.pay.total}">$${still ? e.pay.total : 0}</b><span>earned</span></div></div>
      ${slots(L, L[0].id)}<div class="dp-deckf">${go('on', esc(to))}</div></div></div>`, e.won ? 'Pocket cleared' : 'The end of the night').querySelector('.dp-way');
  S.mount(p.closest('#dp-panel'), true); S.place(n.region); S.dress(n.kit || 'student', n.helper ? n.helper.id : null, true);
  S.hang([...p.querySelectorAll('.dp-rope>*')].map((el, i) => ({ el, key: i, id: n.region, lit: e.story ? i < e.story : true, on: e.story ? i === e.story - 1 : true })));
  const cards = [...p.querySelectorAll('.dp-haul')]; if (!shown) cards.forEach(c => { c.style.visibility = 'hidden'; }); if (!e.won && !still) setTimeout(() => { if (p.isConnected) count(); }, 2100);
  page.$('on').onclick = onDone; wireSlots(p, L, () => sound.play('pick')); each(p, 'keep', id => { onKeep(id); p.querySelectorAll('[data-keep]').forEach(b => b.setAttribute('aria-pressed', b.dataset.keep === id)); });
  /* out of the bag, up, and down onto its card. from: where the bag is, or nothing when it was all skipped */
  function fly(from) {
    const box = p.getBoundingClientRect(), hold = p.querySelector('#dp-in-found'); if (!hold) return; const room = hold.getBoundingClientRect();
    cards.forEach((c, i) => {
      const land = () => { c.style.visibility = ''; }; if (!from) return land(); const r = c.querySelector('.dp-pic').getBoundingClientRect(), x = r.left - box.left, y = Math.min(r.top, room.bottom - 40) - box.top, a = document.createElement('div'); a.className = 'dp-fly'; a.innerHTML = c.querySelector('.dp-pic').innerHTML; p.append(a); const [bx, by] = [from[0] - 39, from[1] - 70], up = Math.max(8, by - 150 - i % 2 * 30), mx = bx + (i % 2 ? 26 : -40);
      setTimeout(() => { if (p.isConnected) sound.play('throw', 0, 0, .3); }, 120 + i * 260);
      const m = a.animate([{ transform: `translate(${bx}px,${by + 40}px) scale(.2)`, opacity: 0, easing: 'cubic-bezier(.1,.7,.4,1)' }, { transform: `translate(${mx}px,${up}px) scale(1.7) rotate(${i % 2 ? 14 : -14}deg)`, opacity: 1, offset: .45, easing: 'cubic-bezier(.6,0,.9,.5)' }, { transform: `translate(${x}px,${y}px) scale(1)`, opacity: 1 }], { duration: 820, delay: 120 + i * 260, fill: 'both' });
      m.onfinish = () => { a.remove(); land(); if (!p.isConnected) return; sound.play('card'); c.animate([{ transform: 'scale(1.07)', filter: 'brightness(1.7)' }, { transform: 'scale(1)', filter: 'none' }], { duration: 260, easing: 'steps(5)' }); };
    });
  }
  function count() { if (ran) return; ran = true; const el = page.$('sum'); let k = 0; sound.play('pay'); (function tick() { if (!el.isConnected) return; const f = Math.min(1, ++k / 28); el.textContent = '$' + Math.round(e.pay.total * f); if (k % 3 === 1) sound.play('coin', k >> 1); if (f < 1) setTimeout(tick, 45); })(); }
  if (still) sound.play('pay');
}
module.exports = { pay, CSS };
