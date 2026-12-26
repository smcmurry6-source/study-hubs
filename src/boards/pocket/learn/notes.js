/* The hub's own notes, a section at a time, for the Library (docs/boards/game/CLINIC.md). They're the hub's words exactly; only the source chips
   and the lists of sources stay behind, since they open things that belong to the hub's page. */
'use strict';
const plain = h => h.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
/* html: a unit's notes (the hub's content/notes.json, `full`). [{ id, title, html, minutes }], none when there are no sections to read */
function sections(html) {
  return [...String(html || '').matchAll(/<section\b([^>]*)>([\s\S]*?)<\/section>/g)].map(([, at, body], i) => {
    const id = (/\bid="([^"]+)"/.exec(at) || [])[1] || 's' + i, title = (/<h2[^>]*>([\s\S]*?)<\/h2>/.exec(body) || ['', ''])[1];
    const text = body.replace(/<h2[^>]*>[\s\S]*?<\/h2>/, '').replace(/<footer\b[\s\S]*?<\/footer>/g, '').replace(/<span class="ref"[^>]*>[\s\S]*?<\/span>/g, '').replace(/<\/?a\b[^>]*>/g, '').replace(/\sid="[^"]*"/g, '');
    return { id, title: plain(title), html: text.trim(), minutes: Math.max(1, Math.round(plain(text).split(' ').length / 220)) };
  }).filter(s => s.title && s.html);
}
/* the units there's something to read about: first the ones this region asks about. [{ id, near }] */
const shelves = (readings, near) => { const all = Object.keys(readings || {}).filter(u => /<section\b/.test(readings[u])); return [...near.filter(u => all.includes(u)).map(id => ({ id, near: true })), ...all.filter(u => !near.includes(u)).map(id => ({ id, near: false }))]; };
/* what's been read for a night: { night, units, at }, or null. most: how many units it can hold */
const forNight = (read, night) => read && read.night === night && Array.isArray(read.units) ? read : null;
function done(read, { night, unit, section, most }) {
  const r = forNight(read, night) || { night, units: [], at: [] }; if (r.units.includes(unit) || r.units.length >= most) return null;
  return { night, units: [...r.units, unit], at: [...(r.at || []), unit + '/' + section] };
}
/* pay: what a right answer is worth more; most: how many units; read: the names of the ones read for tonight */
const worth = ({ pay, most, read }) => read.length >= most ? `You’re ready for tonight: right answers in ${read.join(' and ')} pay $${pay} more.`
  : read.length ? `Right answers in ${read.join(' and ')} pay $${pay} more tonight. One more unit can, too.` : `Read a section before a night, and right answers from its unit pay $${pay} more.`;
module.exports = { sections, shelves, forNight, done, worth };
