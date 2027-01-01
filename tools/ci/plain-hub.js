// A made-up ordinary course hub, for the tests that check what a hub WITHOUT the boards hub's settings does: no daily plan, no
// spaced-review steps of its own, no sources on its questions, no timed blocks. Until 2027-01-01 they ran on Review of Systems,
// the last course hub with a page; the boards hub's launch takes that page down. Kept in memory, never written to hubs/.
//   const plain = await require('./plain-hub.js')();      plain.hub, plain.path ("/hubs/plain-fixture/"), plain.file(pathname)
'use strict';
const path = require('path');
const HUB = 'plain-fixture', DIR = `/hubs/${HUB}/`;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };

module.exports = async function plainHub(){
  const { buildFrom } = await import('../hub-next/build.mjs');
  const lecs = ['one', 'two', 'three', 'four'];
  const questions = Array.from({ length: 240 }, (_, i) => ({
    id: 'p' + i, lec: lecs[i % 4], cog: i % 3 + 1, type: 'mcq', stem: `Which number comes after ${i}?`,
    choices: [i + 1, i + 2, i + 3, i + 4].map(String), answer: 0, why: ['The next number.', 'Two more.', 'Three more.', 'Four more.'], ex: 'Add one.'
  }));
  const { out } = buildFrom(HUB, {
    'core.json': { hub: HUB, title: 'Plain fixture', stateKey: 'plain-fixture-v1', hy: false, audio: 'off',
      exams: [{ id: 'x1', label: 'Exam 1', date: '2099-01-15', time: '08:00' }],
      lectures: lecs.map((id, i) => ({ id, num: i + 1, title: 'Lecture ' + id, status: 'taught' })),
      mock: { limit: 12000, blueprint: Object.fromEntries(lecs.map(id => [id, 50])) } },
    'questions.json': questions,
    'notes.json': { full: Object.fromEntries(lecs.map(id => [id, `<h4>Counting ${id}</h4><p>Each number is one more than the number before it.</p>`])) },
    'study.json': { hints: [], cram: [] }
  });
  const files = { 'index.html': `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Plain fixture</title><link rel="stylesheet" href="../../widget/site.bundle.css">
<script>window.SH_HUB = { hub: "${HUB}", name: "Plain fixture", stateKey: "plain-fixture-v1", answeredEvent: "plainfx:answered", content: "content/", figures: false,
  widget: "../../widget/", assets: "./", back: "../../", about: "../../about/", home: { title: "Exam 1", when: "A made-up day" } };</script>
<script src="../../widget/hub.bundle.js" defer></script></head><body></body></html>` };
  for (const [name, body] of Object.entries(out)) files['content/' + name] = body;
  return { hub: HUB, path: DIR,
    /* a request's file ({ body, contentType }), null when the hub has none by that name, undefined when it isn't this hub's */
    file(pathname){
      if (!pathname.startsWith(DIR)) return undefined;
      const name = pathname.slice(DIR.length) || 'index.html';
      return name in files ? { body: files[name], contentType: TYPES[path.extname(name)] || 'text/plain' } : null;
    } };
};
