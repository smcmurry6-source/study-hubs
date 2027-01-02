/* What the INBDE Hub trailer draws and says about the question bank, read from the bank each time it is built, never typed in.

     node tools/trailer/inbde/story.mjs          count everything again and say what matches the script

   picture.mjs draws from story(). check() compares each number Timmy says with today's count and stops the build when one is no
   longer true ("over eighteen hundred", "about two thousand", "nineteen units"...): then the script changes, or the trailer does.
   Where each claim comes from: README.md here. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const read = (f) => JSON.parse(fs.readFileSync(path.join(root, f), "utf8"));
const HERO = "b-endo-0150", ROW = "t-endo-024";
/* the two sources the page shows for the question, and what each is cited for (in the facts' own words, shortened) */
const CITED = [["EN-48", "Pain felt in one tooth may be referred"], ["EN-23", "Test the adjacent teeth and contralateral teeth first"]];

export function story(){
  const core = read("hubs/boards/content/core.json"), qs = read("hubs/boards/content/questions.json"), F = read("hubs/boards/content/facts.json"), map = read("src/boards/topics.json");
  const q = qs.find((x) => x.id === HERO), row = map.rows.find((r) => r.id === ROW);
  const mix = core.mock.exam.mix, cc = (x) => +String(x.cc).replace(/\D/g, "");
  const share = (n, all) => Math.round((n / all) * 1000) / 10;
  const bank = mix.map((m) => share(qs.filter((x) => cc(x) >= m.cc[0] && cc(x) <= m.cc[1]).length, qs.length));
  const full = core.mock.exam.sizes.find((s) => s.id === "full"), n = full.sections.reduce((a, s) => a + s.n, 0);
  const units = core.lectures.map((l) => ({ id: l.id, group: l.group, title: l.title, n: map.rows.filter((r) => r.unit === l.id).length }));
  /* every source a question's facts name, once each by address */
  const facts = new Set(qs.flatMap((x) => x.refs || [])), byUrl = new Map();
  for (const f of facts) for (const s of F.facts[f]) { const x = F.sources[s]; if (!byUrl.has(x.url)) byUrl.set(x.url, { name: x.name, org: x.org, url: x.url }); }
  const host = [...byUrl.keys()].map((u) => new URL(u).hostname);
  return {
    q: { stem: q.stem, choices: q.choices, answer: q.answer, why: q.why, unit: "U8 · " + core.lectures.find((l) => l.id === q.lec).title },
    row: { decision: row.decision, tests: row.items.includes(HERO), unit: row.unit },
    mix: mix.map((m, i) => ({ label: m.label, exam: Math.round(m.share * 1000) / 10, bank: bank[i], full: share(Math.round(m.share * n), n) })),
    units, rows: map.rows.length, questions: qs.length, full: { n, sections: full.sections.length }, drill: core.plan.daily,
    cited: CITED.map(([f, says]) => ({ says, ...(({ name, org, date }) => ({ name: name.replace(/:.*/, ""), org, date }))(F.sources[F.facts[f][0]]) })),
    facts: facts.size, sources: [...byUrl.values()],
    hosts: { pubmed: host.filter((h) => /ncbi\.nlm\.nih\.gov$/.test(h)).length, medline: host.filter((h) => /medlineplus/.test(h)).length, dailymed: host.filter((h) => /dailymed/.test(h)).length, ada: host.filter((h) => /(^|\.)ada\.org$/.test(h)).length, cdc: host.filter((h) => /cdc\.gov$/.test(h)).length, fda: host.filter((h) => /fda\.gov$/.test(h)).length },
    noRefs: qs.filter((x) => !(x.refs || []).length).length, noWhy: qs.filter((x) => !(x.why || x.whys || x.type !== "mcq")).length
  };
}

/* the three times the audit sent this question back, from its packets (docs/boards/verify), and how it read each time */
const LEAD = "A patient is sure that the pain is in tooth 3, but tooth 3 tests normally. ", EXC = LEAD + "Each of the following is a sound step EXCEPT one. Which is the EXCEPTION?";
export const BACK = [
  { stem: EXC, pick: 3, says: "Anyone can pick it without knowing anything about referred pain.",
    choices: ["Testing the lower teeth on the same side as well", "Considering a nondental cause if no tooth explains the pain", "Comparing tooth 3 with the contralateral tooth", "Starting root canal treatment on tooth 3 to relieve the pain"] },
  { stem: EXC, pick: 0, says: "can be picked without knowing anything about referred pain.",
    choices: ["Relying on a radiograph of tooth 3 alone to confirm it as the source", "Comparing tooth 3 with the contralateral tooth", "Considering a nondental cause if no tooth explains the pain", "Testing the lower teeth on the same side as well"] },
  { stem: LEAD + "What is the most appropriate next step?", pick: 0, says: "a test-wise student picks A without knowing anything about referred pain.",
    choices: ["Test the other teeth nearby, upper and lower", "Prescribe an antibiotic and reassess in a week", "Adjust the bite on tooth 3 and review the pain", "Open tooth 3 to inspect the pulp directly"] }
];

/* -> what is no longer true */
export function check(S = story()){
  const bad = [], must = (ok, what) => { if (!ok) bad.push(what); };
  must(S.rows > 1800 && S.rows < 1900, `"over eighteen hundred decisions": the map has ${S.rows}`);
  must(S.sources.length > 1900 && S.sources.length < 2100, `"about two thousand sources": ${S.sources.length}`);
  must(S.units.length === 19, `"nineteen units": ${S.units.length}`);
  must(S.noRefs === 0, `"every question cites its facts": ${S.noRefs} don't`);
  must(S.noWhy === 0, `"every choice tells you why": ${S.noWhy} questions don't`);
  must(S.mix.every((m) => m.exam === m.full), `"our practice exams use the same split": ${JSON.stringify(S.mix)}`);
  must(S.mix.every((m) => Math.abs(m.exam - m.bank) < 5), `"its weights steer our mix": ${JSON.stringify(S.mix)}`);
  must(S.row.tests, `"each question tests one": ${ROW} no longer lists ${HERO}`);
  must(S.full.n === 500 && S.full.sections === 6, "the full-length exam changed");
  must(S.drill === 12, `"twelve questions a day": ${S.drill}`);
  for (const [i, b] of BACK.entries()) {
    const dir = path.join(root, `docs/boards/verify/audit-r${i + 1}/endo`), all = fs.readdirSync(dir).map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
    for (const s of [b.stem, ...b.choices, b.says]) must(all.includes(s), `audit ${i + 1} doesn't say "${s}"`);
  }
  return bad;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const S = story(), bad = check(S);
  console.log(JSON.stringify({ ...S, sources: S.sources.length }, null, 1));
  if (bad.length) { console.error("no longer true:\n  " + bad.join("\n  ")); process.exit(1); }
  console.log("every number in the script still holds");
}
