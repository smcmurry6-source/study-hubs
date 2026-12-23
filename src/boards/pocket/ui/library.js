/* The Library's sheets: the shelves, a unit's sections, and one of them to read (docs/boards/game/CLINIC.md). */
'use strict';
const { esc, count } = require('./kit.js');
const line = (at, name, text, cls = '') => `<button type="button" class="dp-shelf ${cls}" ${at}><b>${esc(name)}</b><span>${esc(text)}</span></button>`;
const foot = (...b) => `<div class="dp-foot">${b.join('')}</div>`, plain = (id, t) => `<button type="button" class="dp-plain" id="dp-${id}">${esc(t)}</button>`;
const each = (p, key, f) => p.querySelectorAll(`[data-${key}]`).forEach(b => { b.onclick = () => f(b.dataset[key]); });
/* pay: what a right answer is worth more; most: how many units; read: the names of the ones read for tonight */
const worth = ({ pay, most, read }) => read.length >= most ? `You’re ready for tonight: right answers in ${read.join(' and ')} pay $${pay} more.`
  : read.length ? `Right answers in ${read.join(' and ')} pay $${pay} more tonight. One more unit can, too.` : `Read a section before a night, and right answers from its unit pay $${pay} more.`;

/* shelves: [{ id, name, near, n, read }] */
function shelves(page, { shelves: all, back, onOpen, onBack, ...now }) {
  const rows = near => all.filter(s => s.near === near).map(s => line(`data-unit="${esc(s.id)}"`, s.name, s.read ? 'Read for tonight' : count(s.n, 'section'), s.read ? 'dp-done' : '')).join(''), near = rows(true), far = rows(false);
  const p = page.sheet(`<div class="dp-body"><h2>The library</h2><p class="dp-lead">${esc(worth(now))}</p>${near ? `<h3>Gumwood asks about</h3><div class="dp-shelves">${near}</div>` : ''}${far ? `<h3>${near ? 'Everything else' : 'Your notes'}</h3><div class="dp-shelves">${far}</div>` : ''}</div>${foot(plain('toBack', back))}`, 'The library');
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
module.exports = { shelves, unit, read, worth };
