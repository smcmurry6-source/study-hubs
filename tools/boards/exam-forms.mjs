// Draws the boards hub's practice exams (Full, Mini, Micro) over and over with recorded seeds and reports what a student would
// get: section counts, the exam's three parts, foundation knowledge, images, and how soon questions and cases come back.
// It runs the page's own code (widget/mock-exam.js and hub.js's shuffle) on the built bank, on made-up accounts. Nothing is saved.
//   node tools/boards/exam-forms.mjs [--seeds 20] [--papers 8] [--first 1] [--gap 7, days between papers: 0 for all in one day] [--json <file>]
// It fails when a paper breaks a rule: a section's size or time, a repeat inside a paper, a split or reordered case, a part more
// than 2 questions off its share, a standalone or case the student has met while a new one waits, one from the paper before,
// or one that another exam under way is about to ask.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
export const FK_TARGET = { FK1: 12.2, FK2: 6.8, FK3: 8.0, FK4: 10.6, FK5: 9.0, FK6: 11.8, FK7: 10.6, FK8: 10.6, FK9: 10.6, FK10: 9.8 };      // the JCNDE's shares (docs/boards/bank/COVERAGE.md)

/* mulberry32: the same seed gives the same papers here and in the browser test (tools/ci/boards-paths.js) */
export function seeded(seed) {
  let a = seed >>> 0;
  return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
export function load() {
  const core = JSON.parse(read('hubs/boards/content/core.json')), questions = JSON.parse(read('hubs/boards/content/questions.json'));
  const inventory = JSON.parse(read('src/boards/image-inventory.json')).inUse;
  return bankOf(core, questions, inventory);
}
export function bankOf(core, questions, inventory = {}) {
  const Q = new Map(questions.map(q => [q.id, q])), C = new Map(core.cases.map(c => [c.id, c])), exam = core.mock.exam;
  const part = q => exam.mix.findIndex(g => +q.cc.slice(2) >= g.cc[0] && +q.cc.slice(2) <= g.cc[1]);
  const shows = q => !!q.img || !!(q.case && (C.get(q.case).stim || []).some(s => /^img-/.test(typeof s === 'string' ? s : s.img || s.id || '')));
  const needs = q => (inventory[q.id] || {}).reads === 'decides';
  return { core, questions, Q, C, exam, part, shows, needs };
}

/* one student: the page's own exam code, with a stand-in for the page around it */
export function student(bank, seed, state = {}) {
  const random = seeded(seed), math = Object.create(Math); math.random = random;
  const sandbox = { window: {}, document: { dispatchEvent() {} }, CustomEvent: class {}, Math: math, Date, scrollTo() {} };
  sandbox.window.scrollTo = () => {};
  const shuffle = read('widget/hub.js').match(/function shuffled\(arr\)\{.*\}/)[0];
  vm.createContext(sandbox); vm.runInContext(`${shuffle}\nthis.shuffled = shuffled;`, sandbox);
  vm.runInContext(read('widget/mock-exam.js'), sandbox, { filename: 'mock-exam.js' });
  const STATE = Object.assign({ answered: {}, exams: {}, ui: {}, mock: null }, state), QBY = Object.fromEntries(bank.Q), taught = new Set(bank.core.lectures.map(l => l.id));
  const blocks = [];
  const HX = {
    $: () => null, esc: String, icon: () => '', pl: (n, a, b) => n + ' ' + (n === 1 ? a : b || a + 's'), track() {}, STATE, QBY, CORE: bank.core, QS: bank.questions, LECS: bank.core.lectures, GROUPS: bank.core.groups,
    isExamLec: l => taught.has(l), ansOf: id => STATE.answered[id], shuffled: sandbox.shuffled, lecName: String, saveNow() {}, saveState() {}, drawQuestions() {}, whenWidget: (_, f) => f(),
    mockPart: { clockTime: String, startBlock: b => { blocks.push(b); STATE.mock = b; } },
  };
  const slot = { isConnected: true, innerHTML: '' }, mx = sandbox.window.SH_MOCKEXAM(HX);
  const press = attrs => slot.onclick({ target: { closest: () => ({ isConnected: true, getAttribute: k => attrs[k] ?? null, hasAttribute: k => k in attrs, setAttribute() {} }) } });
  const day = n => new Date(Date.UTC(2027, 0, 1 + n)).toISOString().slice(0, 10);
  const met = (id, ok = true, n = 1, on = me.today) => { const a = STATE.answered[id] || (STATE.answered[id] = { n: 0, last: null }); a.n += n; a.last = ok; a.day = day(on); };
  const me = {
    STATE, met, today: 0,
    /* press Start on a size; hand in every section, or only `sections` of them, answered as the student goes */
    take(size, sections = Infinity) {
      STATE.ui.examSize = size; STATE.mock = null; mx.draw(slot, null);
      const s = bank.exam.sizes.find(z => z.id === size), before = new Set(Object.keys(STATE.answered)), times = [];
      let x = STATE.exams[size];
      const fresh = !x || x.done.length >= x.secs.length || !!x.end;
      const held = new Set(Object.entries(STATE.exams).filter(([k, o]) => k !== size && !o.end && o.done.length < o.secs.length).flatMap(([, o]) => o.secs.slice(o.done.length).flat()));
      for (let k = 0; k < s.sections.length && k < sections; k++) {
        STATE.mock = null; mx.draw(slot, null); press({ 'data-mkx': 'start', 'data-confirm': '1' });
        x = STATE.exams[size]; const b = blocks.at(-1); times.push(b.lim / 60);
        for (const id of b.ids) met(id, random() < .7);
        x.done.push({ ids: b.ids, res: Object.fromEntries(b.ids.map(id => [id, STATE.answered[id].last ? 1 : 0])), order: {}, picks: {}, t0: 0, tEnd: b.lim * 1000, lim: b.lim });
      }
      STATE.mock = null; mx.draw(slot, null);
      return { size, fresh, before, held, times, secs: x.secs.map(l => [...l]) };
    },
  };
  return me;
}

/* what one paper is made of, and every rule it breaks */
export function look(bank, p) {
  const size = bank.exam.sizes.find(s => s.id === p.size), ids = p.secs.flat(), qs = ids.map(id => bank.Q.get(id)), bad = [], total = ids.length;
  const rule = (ok, what) => { if (!ok) bad.push(what); }, count = (l, f) => l.reduce((n, q) => n + (f(q) ? 1 : 0), 0);
  size.sections.forEach((s, k) => {
    rule(p.secs[k].length === s.n, `section ${k + 1} has ${p.secs[k].length} of ${s.n}`);
    if (k < p.times.length) rule(p.times[k] === s.min, `section ${k + 1} runs ${p.times[k]} minutes, not ${s.min}`);
    if (s.kind === 'standalone') rule(p.secs[k].every(id => !bank.Q.get(id).case), `section ${k + 1} has a case question`);
    else for (let at = 0; at < p.secs[k].length;) {
      const c = bank.C.get(bank.Q.get(p.secs[k][at]).case);
      if (!c || p.secs[k].slice(at, at + c.items.length).join() !== c.items.join()) { rule(false, `section ${k + 1} splits or reorders ${c ? c.id : p.secs[k][at]}`); break; }
      at += c.items.length;
    }
  });
  rule(new Set(ids).size === total, 'a question comes twice');
  const mix = bank.exam.mix.map((g, k) => count(qs, q => bank.part(q) === k));
  bank.exam.mix.forEach((g, k) => rule(Math.abs(mix[k] - total * g.share) <= 2, `${g.label} has ${mix[k]}, its share is ${(total * g.share).toFixed(1)}`));
  /* new standalones first: a met one is fair only when its part had no new one left */
  const used = new Set(ids), stale = [0, 1, 2].map(k => count(qs, q => !q.case && bank.part(q) === k && p.before.has(q.id)));
  stale.forEach((n, k) => { if (n) rule(!bank.questions.some(q => !q.case && bank.part(q) === k && !p.before.has(q.id) && !p.held.has(q.id) && !used.has(q.id)), `${n} standalones met before while new ones of the same part waited`); });
  const fresh = [...bank.C.values()].filter(c => c.items.every(id => !p.before.has(id) && !p.held.has(id)));
  const cases = [...new Set(qs.filter(q => q.case).map(q => q.case))], fk = Object.fromEntries(Object.keys(FK_TARGET).map(f => [f, count(qs, q => q.fk === f)]));
  const metCases = cases.filter(c => bank.C.get(c).items.some(id => p.before.has(id))).length, waiting = fresh.filter(c => !used.has(c.items[0])).length;
  rule(!metCases || waiting <= 1, `${metCases} cases met before while ${waiting} new ones waited`);      // one new case can be left when it doesn't fit what the section still needs
  return {
    bad, total, sections: p.secs.map(s => s.length), standalone: count(qs, q => !q.case), linked: count(qs, q => q.case), mix, fk, cases,
    ids, level: [1, 2, 3].map(n => count(qs, q => q.cog === n)), units: new Set(qs.map(q => q.lec)).size,
    shows: count(qs, bank.shows), needs: count(qs, bank.needs), imageCases: cases.filter(c => bank.shows({ case: c })).length,
    metAlone: stale.reduce((a, b) => a + b), metCases,
    newCasesLeft: fresh.length,
  };
}

/* made-up accounts. Each is built from its seed, so a run can be repeated */
export const ACCOUNTS = {
  new: { label: 'New account', set() {} },
  practiced: { label: 'Heavy practice: 85% of the bank answered, 1 to 6 times each', set(me, bank, random) { bank.questions.forEach(q => { if (random() < .85) me.met(q.id, random() < .72, 1 + Math.floor(random() * 6), -Math.floor(random() * 120)); }); } },
  finished: { label: 'Everything answered', set(me, bank, random) { bank.questions.forEach(q => me.met(q.id, random() < .75, 1 + Math.floor(random() * 6), -Math.floor(random() * 120))); } },
};
export function run(bank, { seeds = 20, papers = 8, first = 1, gap = 7 } = {}) {
  const out = [];
  for (const [account, A] of Object.entries(ACCOUNTS)) for (const size of bank.exam.sizes) for (let seed = first; seed < first + seeds; seed++) {
    const me = student(bank, seed); A.set(me, bank, seeded(seed + 7777));
    const past = [];
    for (let k = 0; k < papers; k++) {
      me.today = k * gap; const r = look(bank, me.take(size.id)), last = past.at(-1);
      r.account = account; r.size = size.id; r.seed = seed; r.paper = k + 1;
      if (last) { const ids = new Set(last.ids), cs = new Set(last.cases); r.backQ = r.ids.filter(id => ids.has(id)).length; r.backC = r.cases.filter(c => cs.has(c)).length; if (r.backQ) r.bad.push(`${r.backQ} questions, ${r.backC} cases of them, from the paper before`); }
      const everQ = new Set(past.flatMap(p => p.ids)), everC = new Set(past.flatMap(p => p.cases));
      r.everQ = r.ids.filter(id => everQ.has(id)).length; r.everC = r.cases.filter(c => everC.has(c)).length;
      past.push(r); out.push(r);
    }
  }
  /* all three under way at once, then all handed in: the shorter ones stay off what the full one is about to ask */
  for (let seed = first; seed < first + seeds; seed++) {
    const me = student(bank, seed), full = me.take('full', 1), mini = me.take('mini', 1), micro = me.take('micro');
    const later = new Set(full.secs.slice(1).flat()), clash = [...mini.secs.flat(), ...micro.secs.flat()].filter(id => later.has(id)).length;
    const both = new Set(mini.secs.slice(1).flat()), clash2 = micro.secs.flat().filter(id => both.has(id)).length;
    for (const p of [full, mini, micro]) out.push({ ...look(bank, p), account: 'together', size: p.size, seed, paper: 1, clash: p === micro ? clash + clash2 : 0 });
    if (clash + clash2) out.at(-1).bad.push(`${clash + clash2} questions the exams under way were about to ask`);
  }
  return out;
}
const span = l => { const s = [...l].sort((a, b) => a - b), a = s.reduce((x, y) => x + y, 0) / s.length; return s[0] === s.at(-1) ? String(s[0]) : `${a.toFixed(1)} (${s[0]}-${s.at(-1)})`; };
const table = (head, rows) => ['| ' + head.join(' | ') + ' |', '|' + head.map((h, k) => k ? '---:' : '---').join('|') + '|', ...rows.map(r => '| ' + r.join(' | ') + ' |')].join('\n');
export function report(bank, rows) {
  const out = [], of = (a, s, k) => rows.filter(r => r.account === a && r.size === s && (!k || r.paper === k)), acc = Object.keys(ACCOUNTS), sizes = bank.exam.sizes;
  const all = [...acc, 'together'].flatMap(a => sizes.map(s => [a, s])).filter(([a, s]) => of(a, s.id).length), name = a => a === 'together' ? 'All three under way' : ACCOUNTS[a].label.split(':')[0];
  const nPapers = Math.max(...rows.map(r => r.paper));
  out.push('## Counts and the three parts', table(['Account', 'Exam', 'Papers', 'Sections', 'Standalone / case', ...bank.exam.mix.map(m => m.label + ' ' + (m.share * 100).toFixed(1) + '%'), 'Broken rules'],
    all.map(([a, s]) => { const l = of(a, s.id); return [name(a), s.name, l.length, [...new Set(l.map(r => r.sections.join('/')))].join('; '), [...new Set(l.map(r => r.standalone + ' / ' + r.linked))].join('; '), ...bank.exam.mix.map((m, k) => span(l.map(r => r.mix[k]))), l.reduce((n, r) => n + r.bad.length, 0)]; })));
  out.push('## Foundation knowledge, average share of a paper (lowest to highest), in percent', table(['FK', 'Exam', 'Bank', ...sizes.map(s => s.name + ', new'), ...sizes.map(s => s.name + ', practiced')],
    Object.keys(FK_TARGET).map(f => [f, FK_TARGET[f], (bank.questions.filter(q => q.fk === f).length / bank.questions.length * 100).toFixed(1), ...['new', 'practiced'].flatMap(a => sizes.map(s => span(of(a, s.id).map(r => +(r.fk[f] / r.total * 100).toFixed(1)))))])));
  out.push('## Images, levels and units in a paper', table(['Account', 'Exam', 'Questions showing an image', "Can't be answered without it", 'Cases with an image', 'Levels 1 / 2 / 3', 'Units of ' + bank.core.lectures.length],
    acc.flatMap(a => sizes.map(s => { const l = of(a, s.id), m = k => Math.round(l.reduce((n, r) => n + r.level[k], 0) / l.length); return [name(a), s.name, span(l.map(r => r.shows)), span(l.map(r => r.needs)), span(l.map(r => r.imageCases)), [m(0), m(1), m(2)].join(' / '), span(l.map(r => r.units))]; }))));
  for (const s of sizes) out.push(`## ${s.name} after ${s.name}: what comes back`, table(['Account', 'Paper', 'Questions from the paper before', 'Cases from the paper before', 'Questions from any earlier paper', 'Cases from any earlier paper', 'Cases in it', 'Cases met before', 'New cases left when it was drawn'],
    acc.flatMap(a => Array.from({ length: nPapers }, (_, k) => k + 1).map(k => { const l = of(a, s.id, k); return [name(a), k, k > 1 ? span(l.map(r => r.backQ)) : '', k > 1 ? span(l.map(r => r.backC)) : '', span(l.map(r => r.everQ)), span(l.map(r => r.everC)), span(l.map(r => r.cases.length)), span(l.map(r => r.metCases)), span(l.map(r => r.newCasesLeft))]; }))));
  const bad = rows.flatMap(r => r.bad.map(b => `${r.account} ${r.size} seed ${r.seed} paper ${r.paper}: ${b}`));
  out.push(bad.length ? `## ${bad.length} broken rules\n\n` + bad.slice(0, 40).map(b => '- ' + b).join('\n') : 'No paper broke a rule.');
  return { text: out.join('\n\n'), bad };
}
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
  const bank = load(), opts = { seeds: +arg('seeds', 20), papers: +arg('papers', 8), first: +arg('first', 1), gap: +arg('gap', 7) }, rows = run(bank, opts), r = report(bank, rows);
  console.log(`${rows.length} papers from ${bank.questions.length} questions and ${bank.C.size} cases, seeds ${opts.first} to ${opts.first + opts.seeds - 1}\n\n${r.text}`);
  if (arg('json')) fs.writeFileSync(arg('json'), JSON.stringify(rows.map(({ ids, ...x }) => x)));
  if (r.bad.length) process.exitCode = 1;
}
