/* The Library's sheets: the shelves, a unit's sections, and one of them to read (docs/boards/game/CLINIC.md). */
'use strict';
const { esc, count } = require('./kit.js'), { worth } = require('../learn/notes.js'), { scene, prop, HUES } = require('./scene.js');
const each = (p, key, f) => p.querySelectorAll(`[data-${key}]`).forEach(b => { b.onclick = () => f(b.dataset[key]); });
const CSS = `
.dp-game .dk-case0{position:absolute;inset:0;overflow:auto;padding:0 12px 8px;scrollbar-width:thin;scrollbar-color:#b98a7a transparent}
.dp-game .dp-sheet .dk-case0 h3{display:inline-block;position:relative;z-index:1;margin:8px 0 0;padding:3px 14px 6px;background:#1c0d26;color:#ffd98a;font:400 24px/1 var(--pix);box-shadow:0 0 0 3px #b9812f}
.dp-game .dk-books{display:flex;flex-wrap:wrap;align-items:end;gap:20px 5px;margin:-4px 0 16px;padding:16px 16px 0;background:repeating-linear-gradient(transparent 0 236px,#1c0d26 236px 239px,#e0a06a 239px 242px,#a8633f 242px 250px,#5f3330 250px 254px,#1c0d26 254px 257px) 0 0/100% 257px,linear-gradient(#1a0a22,#2a1230);box-shadow:0 0 0 3px #1c0d26,0 0 0 10px #7a4535,0 0 0 13px #1c0d26}
.dp-game .dk-spine{--h:#2f74b8;position:relative;width:var(--w,66px);height:var(--t,204px);margin-top:calc(220px - var(--t,204px));margin-bottom:1px;padding:16px 0 34px;border:0;writing-mode:vertical-rl;text-align:left;display:flex;align-items:center;justify-content:center;color:#fff6e0;font:400 24px/1 var(--pix);text-shadow:0 2px #0006,2px 0 #0006;cursor:pointer;background:linear-gradient(90deg,#0005 0 5px,#ffffff38 5px 10px,transparent 10px calc(100% - 9px),#0004 calc(100% - 9px)),linear-gradient(transparent 0 9px,#ffd98a 9px 12px,transparent 12px calc(100% - 30px),#ffd98a calc(100% - 30px) calc(100% - 27px),transparent calc(100% - 27px)),var(--h);box-shadow:0 0 0 3px #1c0d26;transition:translate .15s}
.dp-game .dk-spine b{font-weight:400;max-height:100%;overflow:hidden;line-height:.95}.dp-game .dk-spine span{position:absolute;left:0;right:0;bottom:6px;writing-mode:horizontal-tb;text-align:center;font:800 13px/1 var(--read);text-shadow:none}
.dp-game .dk-spine.dp-done::after{content:"✓";position:absolute;right:-4px;top:-9px;writing-mode:horizontal-tb;width:25px;height:25px;display:grid;place-items:center;background:#36a789;color:#fff;font:800 16px/1 var(--read);box-shadow:0 0 0 3px #1c0d26;text-shadow:none}
@media(hover:hover){.dp-game .dk-spine:hover{translate:0 -12px;filter:brightness(1.15)}.dp-game .dk-spine:hover::before{content:"";position:absolute;left:0;right:0;top:100%;height:14px}}.dp-game .dk-spine:focus-visible{translate:0 -12px}
.dp-game .dk-open .dk-spine{animation:dk-rise .34s calc(.2s + var(--n,0)*.022s) backwards}
.dp-game .dk-tome{position:absolute;inset:4px max(4px,calc(50% - 590px)) 10px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);color:#2b2350;--ink:#2b2350;--soft:#5c5378;--plum:#8c2f4c;--line:#dcc49c;background:linear-gradient(90deg,#d9c19c,#fff3da 26px,#fff8e8 24%,#fff1d4 42%,#d8bd90 44.1%,#b59868 44.45%,#d8bd90 44.8%,#fff1d4 47%,#fff8e8 70%,#fff1d4);box-shadow:0 0 0 3px #1c0d26,0 0 0 12px var(--h,#7c2f45),0 0 0 15px #1c0d26,0 20px 0 12px rgba(16,5,24,.4);transform-origin:44% 50%}
.dp-game .dk-plate1{display:grid;align-content:center;justify-items:center;gap:16px;padding:20px 50px 20px 40px;text-align:center}.dp-game .dp-sheet .dk-plate1 h3{margin:0;font:400 clamp(34px,3.6vw,60px)/.95 var(--pix);color:var(--h,#8c2f4c)}.dp-game .dk-plate1 p{margin:0;font-weight:700}
.dp-game .dk-toc{overflow:auto;padding:22px 30px 22px 46px;scrollbar-width:thin;scrollbar-color:#b98a7a transparent}.dp-game .dk-toc button{display:flex;align-items:baseline;gap:9px;width:100%;min-height:46px;padding:9px 10px;border:0;border-bottom:2px dotted #cbb083;background:none;color:#2b2350;text-align:left;font:800 17px/1.25 var(--read);cursor:pointer}.dp-game .dk-toc button b{flex:1;font-weight:800}.dp-game .dk-toc button span{flex:none;font:400 20px/1 var(--pix);color:var(--h,#8c2f4c)}@media(hover:hover){.dp-game .dk-toc button:hover{background:#ffe9a8}}
.dp-game .dk-tome.dk-reading{display:block;inset:4px max(4px,calc(50% - 450px)) 10px;background:linear-gradient(90deg,#d9c19c,#fff3da 26px,#fff8e8 30%,#fffaf0);overflow:auto;padding:28px clamp(18px,4vw,64px) 30px;scrollbar-width:thin;scrollbar-color:#b98a7a transparent}
.dp-game .dk-ends{display:flex;align-items:end;gap:16px;margin:0 22px 1px auto;height:220px}
@media(max-width:760px){.dp-game .dk-ends{display:none}.dp-game .dk-lib .dk-lead{display:block;flex:1 0 100%;font-size:14px}}
@media(min-height:1000px) and (min-width:1600px){.dp-game .dk-books{zoom:1.42}.dp-game .dp-sheet .dk-case0 h3{font-size:34px;margin-top:20px}.dp-game .dk-case0{padding-inline:20px}.dp-game .dk-toc button{min-height:64px;font-size:22px}.dp-game .dk-toc button span{font-size:26px}}
@media(max-aspect-ratio:1/1){.dp-game .dk-books{zoom:.84}.dp-game .dk-tome{grid-template:auto minmax(0,1fr)/minmax(0,1fr);inset:10px 12px 12px;background:#fff8e8}.dp-game .dk-plate1{padding:14px 12px 8px;gap:5px}.dp-game .dk-plate1 .dk-prop{display:none}.dp-game .dk-toc{padding:4px 12px 12px}.dp-game .dk-tome.dk-reading{inset:10px 12px 12px;padding:16px 14px}.dp-game .dk-books{padding-inline:9px;gap:20px 4px}}
@media(min-aspect-ratio:1/1) and (max-height:520px){.dp-game .dk-plate1{padding:8px 20px;gap:6px}.dp-game .dk-plate1 .dk-prop{zoom:.7}.dp-game .dk-toc{padding:8px 16px 8px 26px}}
.dp-game .dp-read{font-size:16px;line-height:1.5}.dp-game .dp-read h2{margin-bottom:8px}.dp-game .dp-read h3{margin:18px 0 4px}.dp-game .dp-read p{margin:0 0 11px}.dp-game .dp-read .dp-from{margin:0 0 2px;color:var(--soft);font-size:14px;font-weight:800}
.dp-game .dp-read :is(ul,ol){margin:0 0 11px;padding-left:20px}
.dp-game .dp-read table{display:block;overflow-x:auto;margin:12px 0 16px;border-collapse:collapse;font-size:14px;line-height:1.35}.dp-game .dp-read caption{padding-bottom:5px;text-align:left;font-weight:800;color:var(--plum)}
.dp-game .dp-read :is(th,td){padding:6px 7px;border:2px solid var(--line);text-align:left;vertical-align:top;overflow-wrap:break-word;hyphens:auto}.dp-game .dp-read th{background:var(--paper2)}
`;
/* which color a unit's book is, by where it stands: the same one when it's open */
const hue = new Map(), tallness = [204, 190, 212, 198, 184, 208];
/* how many lines a title takes on a spine: a longer one is a thicker book */
const lines = name => { let n = 1, at = 0; for (const w of name.split(' ')) { if (at && at + 1 + w.length > 13) { n++; at = 0; } at += (at ? 1 : 0) + w.length; } return n; };
/* shelves: [{ id, name, near, n, read }] */
function shelves(page, { shelves: all, place, back, url, calm, onOpen, onBack, ...now }) {
  all.forEach((s, i) => hue.set(s.name, HUES[i * 3 % HUES.length])); let n = 0;
  const rows = near => all.filter(s => s.near === near).map(s => { const k = n++; return `<button type="button" class="dk-spine ${s.read ? 'dp-done' : ''}" data-unit="${esc(s.id)}" aria-label="${esc(s.name)}: ${s.read ? 'read for tonight' : count(s.n, 'section')}" title="${esc(s.name)}" style="--h:${hue.get(s.name)};--t:${tallness[k % 6]}px;--n:${k};--w:${lines(s.name) * 23 + 32}px"><b>${esc(s.name)}</b><span>${s.n}</span></button>`; }).join(''), near = rows(true), far = rows(false);
  const S = scene(page, { kind: 'shelf', label: 'The library', title: 'The library', aside: false, back, exit: 'toBack', calm, url, lead: esc(worth(now)), cls: 'dk-lib', main: `<div class="dk-case0">${near ? `<h3>${esc(place)} asks about</h3><div class="dk-books">${near}<span class="dk-ends" aria-hidden="true">${prop('pencil', 1)}${prop('mug', 1)}${prop('trophy', 1.5)}</span></div>` : ''}${far ? `<h3>${near ? 'Everything else' : 'Your notes'}</h3><div class="dk-books">${far}</div>` : ''}</div>` });
  each(S.p, 'unit', onOpen); S.walk(() => S.all('.dk-spine'), () => {}); page.$('toBack').onclick = onBack;
}
/* list: learn/notes.js sections */
function unit(page, { name, list, url, calm, onRead, onBack }) {
  const S = scene(page, { label: name, title: 'The library', aside: false, back: 'Back to the shelves', exit: 'toBack', calm, url, from: 'right', main: `<div class="dk-tome" style="--h:${hue.get(name) || '#8c2f4c'}"><div class="dk-plate1">${prop('book', 2)}<h3>${esc(name)}</h3><p>Which section?</p></div><div class="dk-toc">${list.map((s, i) => `<button type="button" data-sec="${i}"><b>${esc(s.title)}</b><span>${count(s.minutes, 'minute')}</span></button>`).join('')}</div></div>` });
  each(S.p, 'sec', i => onRead(+i)); page.$('toBack').onclick = onBack;
}
/* the button that says it's been read is where the reading ends. counts: it's still worth something tonight */
function read(page, { name, section, counts, url, calm, onDone, onBack }) {
  scene(page, { label: section.title, title: 'The library', aside: false, back: 'Pick another', exit: 'toBack', calm, url, from: 'right', main: `<div class="dk-tome dk-reading dp-read" tabindex="0" style="--h:${hue.get(name) || '#8c2f4c'}"><p class="dp-from">${esc(name)}</p><h2>${esc(section.title)}</h2>${section.html}<button type="button" class="dk-do" id="dp-readIt" style="margin-top:22px"><span>${counts ? 'I’ve read it' : 'Close the book'}</span></button></div>` });
  page.$('readIt').onclick = onDone; page.$('toBack').onclick = onBack;
}
module.exports = { shelves, unit, read, CSS };
