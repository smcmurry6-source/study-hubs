/* The Library's sheets: the shelves, a unit's sections, and one of them to read (docs/boards/game/CLINIC.md). */
'use strict';
const { esc, count } = require('./kit.js'), { worth } = require('../learn/notes.js');
const line = (at, name, text, cls = '') => `<button type="button" class="dp-shelf ${cls}" ${at}><b>${esc(name)}</b><span>${esc(text)}</span></button>`;
const foot = (...b) => `<div class="dp-foot">${b.join('')}</div>`, plain = (id, t) => `<button type="button" class="dp-plain" id="dp-${id}">${esc(t)}</button>`;
const each = (p, key, f) => p.querySelectorAll(`[data-${key}]`).forEach(b => { b.onclick = () => f(b.dataset[key]); });
const CSS = `
.dp-game .dp-shelves{display:grid;gap:8px;margin:10px 0 16px}
.dp-game .dp-shelf{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:44px;padding:8px 12px;background:#fffaf0;text-align:left;box-shadow:inset 0 0 0 2px var(--line);font-size:15px}
.dp-game .dp-shelf b{font-weight:800;line-height:1.25}.dp-game .dp-shelf span{flex:none;color:var(--soft);font-size:14px}
.dp-game .dp-shelf.dp-done{background:#d8f5e4;box-shadow:inset 0 0 0 2px var(--teal)}
@media(hover:hover){.dp-game .dp-shelf:hover{background:#fff;box-shadow:inset 0 0 0 2px var(--dark)}}
.dp-game .dp-read{font-size:16px;line-height:1.5}.dp-game .dp-read h2{margin-bottom:8px}.dp-game .dp-read h3{margin:18px 0 4px}.dp-game .dp-read p{margin:0 0 11px}.dp-game .dp-read .dp-from{margin:0 0 2px;color:var(--soft);font-size:14px;font-weight:800}
.dp-game .dp-read :is(ul,ol){margin:0 0 11px;padding-left:20px}
.dp-game .dp-read table{display:block;overflow-x:auto;margin:12px 0 16px;border-collapse:collapse;font-size:14px;line-height:1.35}.dp-game .dp-read caption{padding-bottom:5px;text-align:left;font-weight:800;color:var(--plum)}
.dp-game .dp-read :is(th,td){padding:6px 7px;border:2px solid var(--line);text-align:left;vertical-align:top;overflow-wrap:break-word;hyphens:auto}.dp-game .dp-read th{background:var(--paper2)}
`;
/* shelves: [{ id, name, near, n, read }] */
function shelves(page, { shelves: all, place, back, onOpen, onBack, ...now }) {
  const rows = near => all.filter(s => s.near === near).map(s => line(`data-unit="${esc(s.id)}"`, s.name, s.read ? 'Read for tonight' : count(s.n, 'section'), s.read ? 'dp-done' : '')).join(''), near = rows(true), far = rows(false);
  const p = page.sheet(`<div class="dp-body"><h2>The library</h2><p class="dp-lead">${esc(worth(now))}</p>${near ? `<h3>${esc(place)} asks about</h3><div class="dp-shelves">${near}</div>` : ''}${far ? `<h3>${near ? 'Everything else' : 'Your notes'}</h3><div class="dp-shelves">${far}</div>` : ''}</div>${foot(plain('toBack', back))}`, 'The library');
  each(p, 'unit', onOpen); page.$('toBack').onclick = onBack;
}
/* list: learn/notes.js sections */
function unit(page, { name, list, onRead, onBack }) {
  const p = page.sheet(`<div class="dp-body"><h2>${esc(name)}</h2><p class="dp-lead">Which section?</p><div class="dp-shelves">${list.map((s, i) => line(`data-sec="${i}"`, s.title, count(s.minutes, 'minute'))).join('')}</div></div>${foot(plain('toBack', 'Back to the shelves'))}`, name);
  each(p, 'sec', i => onRead(+i)); page.$('toBack').onclick = onBack;
}
/* the button that says it's been read is where the reading ends. counts: it's still worth something tonight */
function read(page, { name, section, counts, onDone, onBack }) {
  page.sheet(`<div class="dp-body dp-read"><p class="dp-from">${esc(name)}</p><h2>${esc(section.title)}</h2>${section.html}<div class="dp-foot dp-inline"><button type="button" class="dp-go" id="dp-readIt">${counts ? 'I’ve read it' : 'Close the book'}</button></div></div>${foot(plain('toBack', 'Pick another'))}`, section.title);
  page.$('readIt').onclick = onDone; page.$('toBack').onclick = onBack;
}
module.exports = { shelves, unit, read, CSS };
