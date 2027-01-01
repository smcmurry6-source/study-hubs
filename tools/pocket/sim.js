/* Deep Pocket's simulator: plays thousands of nights with made-up students (player.js) and holds them against the targets in
   docs/boards/game/RULES.md. Run it after changing any number in src/boards/pocket/data/. It uses every core.
     node tools/pocket/sim.js                 the targets: who clears what, honesty, length, families, picks
     node tools/pocket/sim.js --rate          learn what each instrument and charm is worth, into ratings.json (then run it again)
     node tools/pocket/sim.js --pairs         every pair of charms at Depth 6 (about a minute)
     node tools/pocket/sim.js --fit           each boss's and tough germ's health, so every region is about as hard (prints balance.js `germ`)
     node tools/pocket/sim.js --careers       20 students, each with 200 consecutive nights
     node tools/pocket/sim.js --staff         what each of the staff adds at 60% right, all of them, and all of them with every room finished
     node tools/pocket/sim.js --staff --story  compare with no replay moods (Rosa still needs a replay to offer a choice)
     node tools/pocket/sim.js --modes         how hard it is (balance.js `mode`): cleared, questions and pay at each
     node tools/pocket/sim.js --moods         what each mood adds (player.js EASY)
     --nights <n>                             nights at each setting (2,000) */
'use strict';
const os = require('node:os'), path = require('node:path'), fs = require('node:fs'), { Worker, isMainThread, parentPort, workerData } = require('node:worker_threads');
const src = path.join(__dirname, '../../src/boards/pocket'), { REGIONS } = require(src + '/data/regions.js'), CHARMS = require(src + '/data/charms.js'), STAFF = require(src + '/data/staff.js'), MOODS = require(src + '/data/moods.js'), ROOM = require(src + '/data/night-rooms.js'), KITS = require(src + '/data/kits.js'), { DEF, FAMILIES } = require(src + '/data/instruments.js'), N = require(src + '/rules/night.js');
const P = require('./player.js'), B = require(src + '/data/balance.js'), names = REGIONS.map(r => r.id);

/* one setting: { n, from, opts, who, want }. Regions take turns unless one is named */
function play(job) {
  const out = { n: 0, won: 0, asked: [], pay: 0, stage: {}, region: {}, offered: {}, taken: {}, ins: {}, cha: {} }; if (job.germ) Object.assign(B.germ, job.germ);
  const log = { pick(from, got) { from.forEach(id => { out.offered[id] = (out.offered[id] || 0) + 1; }); out.taken[got] = (out.taken[got] || 0) + 1; } };
  for (let i = job.from; i < job.from + job.n; i++) {
    const region = job.opts.region || names[i % 8], o = { seed: i + 1, story: job.opts.depth ? 0 : 3, ...job.opts, region }; if (job.kits) o.kit = job.kits[Math.floor(i / 8) % job.kits.length];
    const n = P.night(o, job.who, log), won = n.won ? 1 : 0; out.n++; out.won += won; if (won) out.asked.push(n.asked); else out.stage[n.kind0] = (out.stage[n.kind0] || 0) + 1; out.pay += N.pay(n).total;
    const g = out.region[region] = out.region[region] || [0, 0]; g[0]++; g[1] += won;
    if (job.learn) { const add = (t, id) => { const x = t[id] = t[id] || [0, 0]; x[0]++; x[1] += won; }; new Set(n.bag.filter(c => c.u > 10).map(c => c.id)).forEach(id => add(out.ins, id)); n.charms.forEach(id => add(out.cha, id)); }
  }
  return out;
}
const merge = (a, b) => { for (const k in b) { if (Array.isArray(b[k]) && k === 'asked') a[k] = (a[k] || []).concat(b[k]); else if (Array.isArray(b[k])) a[k] = (a[k] || [0, 0]).map((v, i) => v + b[k][i]); else if (typeof b[k] === 'object') a[k] = merge(a[k] || {}, b[k]); else a[k] = (a[k] || 0) + b[k]; } return a; };
/* many settings at once, split over the cores; the answers come back in order */
async function all(jobs) {
  const parts = jobs.flatMap((j, at) => { const out = []; for (let f = 0; f < j.n; f += 400) out.push({ at, job: { ...j, from: (j.from || 0) + f, n: Math.min(400, j.n - f) } }); return out; }), got = jobs.map(() => ({})), k = Math.min(os.cpus().length, 8);
  await Promise.all(Array.from({ length: k }, () => new Promise((ok, no) => { const w = new Worker(__filename, { workerData: 1 }), send = () => { const p = parts.shift(); if (!p) { w.terminate(); return ok(); } w.at = p.at; w.postMessage(p.job); }; w.on('message', r => { merge(got[w.at], r); send(); }); w.on('error', no); send(); })));
  return got;
}
const pc = r => 100 * r.won / r.n, at = (a, q) => a.slice().sort((x, y) => x - y)[Math.floor(a.length * q)];
module.exports = { play, all, pc, at, names };
if (!isMainThread && workerData === 1) parentPort.on('message', job => parentPort.postMessage(play(job)));
else if (isMainThread && require.main === module) (async () => {
  const arg = k => process.argv.includes('--' + k), val = (k, d) => arg(k) ? +process.argv[process.argv.indexOf('--' + k) + 1] : d, NIGHTS = val('nights', 2000), t = Date.now(), row = (a, ...b) => console.log(String(a).padEnd(26), ...b.map(x => String(x).padEnd(13)));
  if (arg('careers')) require('./careers.js')(); else if (arg('rate')) {
    const kits = Object.keys(KITS), [r] = await all([{ n: val('nights', 48000), opts: { depth: 4 }, kits, learn: 1, who: { p: .65, picks: 'random' } }]), rate = t => { const all = Object.values(t).reduce((a, x) => [a[0] + x[0], a[1] + x[1]], [0, 0]), base = all[1] / all[0]; return Object.fromEntries(Object.entries(t).filter(x => x[1][0] > 80).map(([id, [n, w]]) => [id, Math.round((w / n - base) * 100) / 4]).sort((a, b) => b[1] - a[1])); };
    const out = { note: 'Generated by tools/pocket/sim.js --rate: how many quarter-points of the win rate a night on which it was picked up is above the usual one.', instruments: rate(r.ins), charms: rate(r.cha) }; fs.writeFileSync(path.join(__dirname, 'ratings.json'), JSON.stringify(out, null, 1) + '\n'); console.log(pc(r).toFixed(1), JSON.stringify(out.instruments), JSON.stringify(out.charms));
  } else if (arg('fit')) {
    // a boss's health sets how long a night there is (at 70% right); its strength, how many clear it (at 55%)
    const germ = JSON.parse(JSON.stringify(B.germ)), { byRegion } = require(src + '/data/germs.js'), goal = val('goal', 67), long = val('long', 16.2), boss = names.map(r => byRegion(r, 'boss')[0]), mean = a => a.reduce((x, y) => x + y, 0) / a.length; boss.forEach(b => { germ[b] = { hp: 1, pow: 1, ...germ[b] }; });
    for (let pass = 0; pass < val('passes', 7); pass++) {
      const rs = await all(names.flatMap(region => [.55, .7].map(p => ({ n: 800, opts: { region }, who: { p }, germ })))), k = 1 - pass * .1;
      boss.forEach((b, i) => { const g = germ[b]; g.hp = +(g.hp * (1 + (long - mean(rs[i * 2 + 1].asked)) * .1 * k)).toFixed(3); g.pow = +(g.pow * (1 + (pc(rs[i * 2]) - goal) * .015 * k)).toFixed(3); });
      console.log(pass, names.map((_, i) => pc(rs[i * 2]).toFixed(0) + '%/' + mean(rs[i * 2 + 1].asked).toFixed(1)).join(' '));
    }
    console.log(JSON.stringify(germ));
  } else if (arg('staff') || arg('moods')) {
    const n = val('nights', 6000), who = { p: .6, planned: arg('story') }, ids = Object.keys(STAFF), all3 = Object.fromEntries(Object.keys(ROOM).map(k => [k, 3])), set = arg('moods') ? Object.keys(MOODS).map(mood => [mood, { mood }]) : [...ids.map(id => [id, { staff: [id] }]), ['all six', { staff: ids }], ['every room finished', { rooms: all3 }], ['both', { staff: ids, rooms: all3 }]];
    const [base, ...rs] = await all([{ n, opts: {}, who }, ...set.map(([, opts]) => ({ n, opts, who }))]); row('nobody', pc(base).toFixed(1) + '%'); set.forEach(([k], i) => row(k, (pc(rs[i]) - pc(base)).toFixed(1), '$' + Math.round(rs[i].pay / rs[i].n)));
  } else if (arg('modes')) {
    const ps = [.4, .55, .7, .85], ms = ['easy', 'normal', 'hard', 'super'], rs = await all([3, 1].flatMap(story => ms.flatMap(mode => ps.map(p => ({ n: NIGHTS, opts: { mode, story }, who: { p } }))))), mean = a => a.reduce((x, y) => x + y, 0) / a.length;
    [3, 1].forEach((s, k) => { row(`story night ${s}`, ...ps.map(p => Math.round(p * 100) + '% right')); ms.forEach((m, i) => row(m, ...ps.map((_, j) => { const r = rs[k * 16 + i * 4 + j]; return `${pc(r).toFixed(0)}% ${mean(r.asked).toFixed(1)}q $${Math.round(r.pay / r.n)}`; }))); });
  } else if (arg('pairs')) {
    const c = Object.keys(CHARMS), pairs = c.flatMap((a, i) => c.slice(i + 1).map(b => [a, b])), n = val('nights', 120), rs = await all(pairs.map(wear => ({ n, opts: { depth: 6, wear }, who: { p: .7 } })));
    const top = pairs.map((p, i) => [pc(rs[i]), p.join(' + ')]).sort((a, b) => b[0] - a[0]); console.log('best pairs at Depth 6, 70% right (limit 97%)'); top.slice(0, 12).forEach(x => row(x[1], x[0].toFixed(0) + '%')); console.log('worst:', top.slice(-3).map(x => x[1] + ' ' + x[0].toFixed(0) + '%').join(', '));
  } else {
    const ps = [.4, .55, .7, .85], ds = [0, 6, 12], rs = await all(ds.flatMap(depth => ps.map(p => ({ n: NIGHTS, opts: { depth }, who: { p } }))));
    row('cleared', ...ps.map(p => Math.round(p * 100) + '% right')); ds.forEach((d, i) => row(d ? 'Depth ' + d : 'Story', ...ps.map((_, j) => pc(rs[i * 4 + j]).toFixed(1) + '%')));
    row('questions 5/50/95%', ...ps.map((_, j) => [.05, .5, .95].map(q => at(rs[j].asked, q)).join(' '))); row('nights of 14 to 18', ...ps.map((_, j) => (100 * rs[j].asked.filter(x => x >= 14 && x <= 18).length / rs[j].asked.length).toFixed(0) + '%')); row('pay', ...ps.map((_, j) => '$' + Math.round(rs[j].pay / rs[j].n)));
    row('ended at (55%)', JSON.stringify(rs[1].stage)); row('by region (55%)', names.map(r => r + ' ' + (100 * rs[1].region[r][1] / rs[1].region[r][0]).toFixed(0)).join(', '));
    const kits = Object.keys(KITS), hon = await all(kits.flatMap(kit => [.45, .7].flatMap(p => ['honest', 'always', 'never'].map(sure => ({ n: NIGHTS, opts: { kit }, who: { p, sure } }))))); console.log('\nhonest / always / never');
    kits.forEach((k, i) => row(k, ...[0, 1].map(j => [0, 1, 2].map(q => pc(hon[i * 6 + j * 3 + q]).toFixed(1)).join(' / ') + (j ? ' at 70%' : ' at 45%'))));
    const [wild, ...fam] = await all([{ n: NIGHTS, opts: {}, who: { p: .55, wits: 0 } }, ...Object.keys(FAMILIES).map(f => ({ n: NIGHTS, opts: { pool: Object.keys(DEF).filter(id => DEF[id][0].family === f) }, who: { p: .6 } }))]);
    console.log(); row('one family only, 60% right', Object.keys(FAMILIES).map((f, i) => f + ' ' + pc(fam[i]).toFixed(0) + '%').join(', ')); row('playing anything (55%)', pc(wild).toFixed(1) + '%', `knowing more: +${(pc(rs[2]) - pc(rs[1])).toFixed(1)}, playing well: +${(pc(rs[1]) - pc(wild)).toFixed(1)}`);
    const off = {}, got = {}; rs.forEach(r => { merge(off, r.offered); merge(got, r.taken); }); const share = Object.keys(DEF).map(id => [100 * (got[id] || 0) / (off[id] || 1), id]).sort((a, b) => a[0] - b[0]); row('least taken', share.slice(0, 8).map(x => `${x[1]} ${x[0].toFixed(0)}%`).join(', ')); row('most taken', share.slice(-6).map(x => `${x[1]} ${x[0].toFixed(0)}%`).join(', '));
  }
  console.log(((Date.now() - t) / 1000).toFixed(1) + ' s');
})();
