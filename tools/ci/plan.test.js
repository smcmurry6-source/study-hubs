'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '../..');
const source = fs.readFileSync(path.join(root, 'widget/plan.js'), 'utf8');
const sandbox = {};
vm.runInNewContext(source, sandbox, { filename:'plan.js' });
const plan = sandbox.shPlan;
const baseBudget = {
  daily:12,
  newPerDay:0,
  governor:0.8,
  retireStep:120,
  retireStreak:3,
  retiredSamplePerMonth:4
};
let checks = 0;

function check(name, fn){
  fn();
  checks++;
}
function copy(value){ return JSON.parse(JSON.stringify(value)); }
function makeCtx(overrides){
  const ctx = {
    day:'2026-10-13',
    seed:'test-seed',
    items:[],
    cases:[],
    history:{},
    srs:{},
    stats:{},
    retired:{},
    finalReview:{},
    lastPlanMonth:'',
    sureWrong:{},
    budget:copy(baseBudget),
    size:12
  };
  Object.keys(overrides || {}).forEach((key) => { ctx[key] = overrides[key]; });
  return ctx;
}
function ids(result){ return Array.prototype.slice.call(result.plan); }

check('fixture plan matches its reviewed expected order', function(){
  const fixture = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/boards/plan-priority.json'), 'utf8'));
  const result = plan.dailyPlan(fixture);
  assert.deepStrictEqual(ids(result), fixture.expectedPlan);
});

check('difficulty uses the cog prior and ability weights first attempts, siblings, and repeats', function(){
  const baseline = plan.difficulty(null, 2);
  const observed = plan.difficulty([8, 6], 2);
  assert.strictEqual(baseline.acc, 0.62);
  assert(Math.abs(observed.acc - ((6 + 2 * 0.62) / 10)) < 1e-12);
  const byId = { q:{ cog:2 } };
  const first = plan.ability([{ qid:'q', correct:true, day:'2026-10-13', first:true, sibling:false }], byId, {});
  const sibling = plan.ability([{ qid:'q', correct:true, day:'2026-10-13', first:true, sibling:true }], byId, {});
  const repeat = plan.ability([{ qid:'q', correct:true, day:'2026-10-13', first:false, sibling:false }], byId, {});
  assert(first > sibling);
  assert(sibling > repeat);

  const item = [{ id:'q', lec:'medcx', cog:2 }];
  const firstRight = plan.readiness('medcx', makeCtx({
    items:item,
    history:{ q:{ n:2, first:true, lastCorrect:true, t:'2026-10-13' } }
  }));
  const firstWrong = plan.readiness('medcx', makeCtx({
    items:item,
    history:{ q:{ n:2, first:false, lastCorrect:true, t:'2026-10-13' } }
  }));
  assert(firstRight.likely > firstWrong.likely);
});

check('same input is repeatable and a seed only reorders equal-priority due items', function(){
  const items = [{ id:'top', lec:'medcx', cog:2 }];
  const srs = { top:{ b:1, due:'2026-10-01', t:'2026-09-30' } };
  for(let i = 0; i < 6; i++){
    const id = 'tie-' + i;
    items.push({ id:id, lec:'medcx', cog:2 });
    srs[id] = { b:1, due:'2026-10-13', t:'2026-10-12' };
  }
  const ctx = makeCtx({ items:items, srs:srs, size:2 });
  ctx.budget.newPerDay = 0;
  const first = ids(plan.dailyPlan(ctx));
  assert.deepStrictEqual(ids(plan.dailyPlan(ctx)), first);
  assert.strictEqual(first[0], 'top');
  let changed = null;
  ['seed-b', 'seed-c', 'seed-d', 'seed-e', 'seed-f'].some((seed) => {
    const result = ids(plan.dailyPlan(Object.assign({}, ctx, { seed:seed })));
    if(result[0] === 'top' && result[1] !== first[1]) { changed = result; return true; }
    return false;
  });
  assert(changed, 'at least one seed should select a different member of the equal-priority tie');
  assert.strictEqual(changed[0], 'top');
  assert(/^tie-/.test(changed[1]));
});

check('daily plans respect the size, duplicate, retirement, and release limits', function(){
  const items = [
    { id:'due-a', lec:'medcx', cog:1 },
    { id:'due-b', lec:'medcx', cog:1 },
    { id:'retired', lec:'medcx', cog:1 },
    { id:'unreleased', lec:'medcx', cog:1, released:false }
  ];
  const ctx = makeCtx({
    items:items,
    size:2,
    retired:{ retired:'2026-10-01' },
    srs:{
      'due-a':{ b:1, due:'2026-10-12' },
      'due-b':{ b:1, due:'2026-10-12' },
      retired:{ b:1, due:'2026-10-12' },
      unreleased:{ b:1, due:'2026-10-12' }
    }
  });
  const result = plan.dailyPlan(ctx);
  const resultIds = ids(result);
  assert(resultIds.length <= 2);
  assert.strictEqual(new Set(resultIds).size, resultIds.length);
  assert(!resultIds.includes('retired'));
  assert(!resultIds.includes('unreleased'));
});

check('overdue and Sure-wrong reviews outrank today-due reviews', function(){
  const ctx = makeCtx({
    items:[
      { id:'overdue-sure', lec:'medcx', cog:3 },
      { id:'overdue', lec:'medcx', cog:2 },
      { id:'today', lec:'pharm', cog:1 }
    ],
    size:2,
    sureWrong:{ 'overdue-sure':true },
    srs:{
      'overdue-sure':{ b:2, due:'2026-10-05' },
      overdue:{ b:1, due:'2026-10-10' },
      today:{ b:1, due:'2026-10-13' }
    }
  });
  ctx.budget.newPerDay = 0;
  const result = ids(plan.dailyPlan(ctx));
  assert.strictEqual(result[0], 'overdue-sure');
  assert(result.includes('overdue'));
  assert(!result.includes('today'));
});

check('the governor blocks new items under a heavy forecast and allows the empty-history cap', function(){
  const heavyItems = [], heavySrs = {};
  for(let i = 0; i < 10; i++){
    const id = 'review-' + i;
    heavyItems.push({ id:id, lec:'medcx', cog:2 });
    heavySrs[id] = { b:1, due:'2026-10-14' };
  }
  for(let i = 0; i < 5; i++) heavyItems.push({ id:'new-' + i, lec:'pharm', cog:1 });
  const heavy = makeCtx({ items:heavyItems, srs:heavySrs, size:12 });
  heavy.budget.newPerDay = 4;
  assert.strictEqual(ids(plan.dailyPlan(heavy)).length, 0);

  const empty = makeCtx({
    items:Array.from({ length:8 }, (_, i) => ({ id:'fresh-' + i, lec:i % 2 ? 'pharm' : 'medcx', cog:2 })),
    size:3
  });
  empty.budget.newPerDay = 4;
  assert.strictEqual(ids(plan.dailyPlan(empty)).length, Math.min(empty.budget.newPerDay, empty.size));
});

check('the last review is planned before retirement and monthly samples return on the first plan of the month', function(){
  const mature = makeCtx({
    items:[{ id:'mature', lec:'medcx', cog:1 }],
    srs:{ mature:{ b:7, due:'2026-10-13', t:'2026-06-15' } },
    history:{ mature:{ lastCorrect:true, n:7, t:'2026-06-15' } }
  });
  const finalReview = plan.dailyPlan(mature);
  assert.deepStrictEqual(ids(finalReview), ['mature']);
  assert.deepStrictEqual(Array.prototype.slice.call(finalReview.finalDue), ['mature']);
  assert.deepStrictEqual(Array.prototype.slice.call(finalReview.retire), []);

  const answered = makeCtx({
    day:'2026-10-14',
    items:mature.items,
    srs:{ mature:{ b:7, due:'2027-02-10', t:'2026-10-13' } },
    finalReview:{ mature:'2026-10-13' },
    history:{ mature:{ lastCorrect:true, n:8, t:'2026-10-13' } }
  });
  const retired = plan.dailyPlan(answered);
  assert.deepStrictEqual(Array.prototype.slice.call(retired.retire), ['mature']);
  assert(!ids(retired).includes('mature'));
  const answeredWrong = Object.assign({}, answered, {
    history:{ mature:{ lastCorrect:false, n:8, t:'2026-10-13' } }
  });
  assert.deepStrictEqual(Array.prototype.slice.call(plan.dailyPlan(answeredWrong).retire), []);

  const missedFinal = makeCtx({
    day:'2027-06-10',
    items:[{ id:'q', lec:'medcx', cog:1 }],
    srs:{ q:{ b:0, due:'2027-10-07', t:'2027-06-09' } },
    history:{ q:{ lastCorrect:true, n:8, t:'2027-06-09' } },
    finalReview:{ q:'2027-01-05' }
  });
  const clearedFinal = plan.dailyPlan(missedFinal);
  assert.deepStrictEqual(Array.prototype.slice.call(clearedFinal.retire), []);
  assert.deepStrictEqual(Array.prototype.slice.call(clearedFinal.finalClear), ['q']);

  const sampleItems = Array.from({ length:6 }, (_, i) => ({ id:'old-' + i, lec:'medcx', cog:2 }));
  const sampleCtx = makeCtx({
    day:'2026-11-03',
    lastPlanMonth:'2026-10',
    items:sampleItems,
    retired:Object.fromEntries(sampleItems.map((q) => [q.id, '2026-10-01'])),
    size:8
  });
  sampleCtx.budget.newPerDay = 0;
  const sampled = plan.dailyPlan(sampleCtx);
  assert.strictEqual(ids(sampled).length, 4);
  assert(ids(sampled).every((id) => sampleCtx.retired[id]));
});

check('case plans never include more than three items from one case', function(){
  const items = [];
  const srs = {};
  for(let i = 0; i < 5; i++){
    const id = 'case-' + i;
    items.push({ id:id, lec:'medcx', cog:2, case:'c1' });
    srs[id] = { b:1, due:'2026-10-13' };
  }
  for(let i = 0; i < 4; i++){
    const id = 'single-' + i;
    items.push({ id:id, lec:'pharm', cog:1 });
    srs[id] = { b:1, due:'2026-10-13' };
  }
  const ctx = makeCtx({ items:items, srs:srs, size:9 });
  ctx.budget.newPerDay = 0;
  const result = ids(plan.dailyPlan(ctx));
  assert(result.filter((id) => /^case-/.test(id)).length <= 3);
});

check('new-item picks contain standalones only', function(){
  const items = [
    { id:'case-new-a', lec:'medcx', cog:2, case:'c1' },
    { id:'case-new-b', lec:'medcx', cog:2, case:'c1' },
    { id:'case-new-c', lec:'medcx', cog:2, case:'c1' },
    { id:'standalone-a', lec:'pharm', cog:1 },
    { id:'standalone-b', lec:'medcx', cog:2 },
    { id:'standalone-c', lec:'pharm', cog:1 }
  ];
  const ctx = makeCtx({ items:items, size:3 });
  ctx.budget.newPerDay = 3;
  const result = ids(plan.dailyPlan(ctx));
  assert.strictEqual(result.length, 3);
  assert(result.every((id) => /^standalone-/.test(id)));
});

check('readiness uses the four coverage bands and unseen additions do not lower likely', function(){
  const items = Array.from({ length:10 }, (_, i) => ({
    id:'q' + i,
    lec:'medcx',
    cog:1,
    case:i < 4 ? 'c1' : undefined
  }));
  const cases = [{ id:'c1', items:['q0', 'q1', 'q2', 'q3'] }];
  const stats = Object.fromEntries(items.map((q) => [q.id, [100, 100]]));
  function readinessFor(count){
    const history = {};
    for(let i = 0; i < count; i++) history['q' + i] = { n:1, lastCorrect:true, t:'2026-10-13' };
    return plan.readiness('medcx', makeCtx({ items:items, cases:cases, stats:stats, history:history }));
  }
  assert.strictEqual(readinessFor(0).band, null);
  assert.strictEqual(readinessFor(1).band, 'Started');
  assert.strictEqual(readinessFor(3).band, 'Practicing');
  assert.strictEqual(readinessFor(5).band, 'Solid');
  assert.strictEqual(readinessFor(7).band, 'Board-ready');

  const oneSeen = makeCtx({
    items:items,
    cases:cases,
    stats:stats,
    history:{ q0:{ n:1, lastCorrect:true, t:'2026-10-13' } }
  });
  const before = plan.readiness('medcx', oneSeen);
  const expanded = copy(oneSeen);
  expanded.items.push({ id:'new-hard-a', lec:'medcx', cog:3 }, { id:'new-hard-b', lec:'medcx', cog:3 });
  expanded.stats['new-hard-a'] = [0, 100];
  expanded.stats['new-hard-b'] = [0, 100];
  const after = plan.readiness('medcx', expanded);
  assert.strictEqual(after.total, before.total + 2);
  assert.strictEqual(after.likely, before.likely);
});

check('a unit unpracticed for 120 days drifts toward its cog prior', function(){
  const items = [{ id:'practice', lec:'medcx', cog:1 }];
  const history = { practice:{ n:1, lastCorrect:true, t:'2026-10-13' } };
  const fresh = plan.readiness('medcx', makeCtx({ items:items, history:history, day:'2026-10-13' }));
  const stale = plan.readiness('medcx', makeCtx({ items:items, history:history, day:'2027-02-10' }));
  const prior = plan.difficulty(null, 1).acc;
  assert(Math.abs(stale.likely - prior) < Math.abs(fresh.likely - prior));
});

const srs = { steps:[1, 3, 7, 14, 30, 60, 120], fuzz:0.1, examCap:false };
check('gaps vary by question and day but replay identically and a miss comes back tomorrow', () => {
  const gap = (id, day) => plan.interval(srs, id, day, 7);
  const gaps = Array.from({ length: 30 }, (_, i) => gap('q' + i, '2026-10-13'));
  assert(gaps.every(n => n >= 108 && n <= 132));
  assert(new Set(gaps).size > 1);
  assert.strictEqual(gaps[0], gap('q0', '2026-10-13'));
  assert.notStrictEqual(gaps[0], gap('q0', '2026-10-14'));
  assert.strictEqual(plan.interval(srs, 'q', '2026-10-13', 0), 1);
});
console.log('✓ daily plan: ' + checks + ' checks passed');

/* Exercise the real engine and its saved daily set against a made-up, in-memory hub.
   Like card.js, no traffic leaves the browser. --shots <folder> saves Home for review. */
async function browserChecks(){
  const { buildFrom } = await import('../hub-next/build.mjs');
  const hub = 'plan-fixture', url = 'http://127.0.0.1/hubs/' + hub + '/';
  const questions = Array.from({ length: 16 }, (_, i) => ({
    id: 'q' + i, lec: i < 8 ? 'a' : 'b', cog: i % 3 + 1, concept: 'topic' + i,
    type: 'mcq', stem: 'Which number comes after ' + i + '?', choices: [String(i+1), String(i+2), String(i+3)],
    answer: 0, why: ['Next number.', 'Two more.', 'Three more.'], ex: 'Add one.'
  }));
  const data = {
    'core.json': { hub, hy:false, audio:'off', srs, plan:{ ...baseBudget, newPerDay:4 },
      exams:[{ id:'x', label:'Practice exam', date:'2026-10-16' }],
      lectures:['a','b'].map((id, i) => ({ id, num:i+1, title:['Dental anatomy','Oral health'][i], status:'taught' })) },
    'questions.json':questions, 'notes.json':{ full:{} }, 'study.json':{ hints:[], cram:[] }
  };
  const { out } = buildFrom(hub, data);
  assert.deepStrictEqual(JSON.parse(out['core.json']).index[0].slice(4), [1,'topic0','']);
  assert.throws(() => buildFrom(hub, { ...data, 'core.json':{ ...data['core.json'], srs:{ steps:[0] } } }), /invalid spaced/);
  const files = { 'index.html': `<!doctype html><html lang="en"><head><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1"><title>Daily plan</title>
    <link rel="stylesheet" href="../../widget/site.bundle.css">
    <script>window.SH_HUB={hub:"${hub}",name:"Boards practice",stateKey:"fx-state",widget:"../../widget/",back:"../../",content:"content/"};</script>
    <script defer src="../../widget/hub.bundle.js"></script></head><body></body></html>` };
  for (const [name, body] of Object.entries(out)) files['content/' + name] = body;
  const plain = await require('./plain-hub.js')();
  const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright'), noLeaks = require('./no-leaks.js');
  const browser = await noLeaks.launch(chromium, process.env.CHROMIUM_PATH ? { executablePath:process.env.CHROMIUM_PATH } : {});
  try {
    const context = await browser.newContext({ timezoneId:'UTC', viewport:{ width:1200, height:900 }, serviceWorkers:'block' });
    await noLeaks(context);
    if (context.routeWebSocket) await context.routeWebSocket(/.*/, ws => ws.close());
    const old = Date.parse('2026-05-01T12:00Z') / 1000;
    const boot = { answers:[], items:[['q0',7,7,1,old,7,'2026-05-01'],['q1',7,7,1,old,7,'2026-05-01']] };
    await context.route('**/*', route => {
      const u = new URL(route.request().url());
      if (u.hostname !== '127.0.0.1') return route.fulfill({ json:u.pathname.endsWith('/get_widget_bootstrap_v2') ? boot : [] });
      const other = plain.file(u.pathname);
      if (other) return route.fulfill(other);
      const body = files[u.href.split('?')[0].slice(url.length) || 'index.html'];
      if (u.href.startsWith(url) && body) return route.fulfill({ body, contentType:u.pathname.endsWith('.json') ? 'application/json' : 'text/html' });
      const file = path.join(root, u.pathname);
      return fs.existsSync(file) && fs.statSync(file).isFile() ? route.fulfill({ path:file }) : route.fulfill({ status:404 });
    });
    const page = await context.newPage(), errors = [];
    page.on('pageerror', e => { errors.push(e.message); console.error(e); });
    page.setDefaultTimeout(8000);
    const date = day => page.clock.setFixedTime(new Date(day + 'T12:00:00Z'));
    const state = () => page.evaluate(() => JSON.parse(localStorage.getItem('fx-state')).nx.plan);
    const set = () => page.evaluate(() => new Promise(resolve => window.shDrill.set(resolve)));
    const srsRow = id => page.evaluate(id => window.shEggHooks.srs()[id], id);
    await date('2026-10-13');
    await page.goto(url);
    await page.waitForFunction(() => window.shDrill && window.shEggHooks.srs().q0);
    assert.strictEqual((await srsRow('q0')).b, 7);
    assert.strictEqual(await page.evaluate(() => localStorage.getItem('sh_srs_plan-fixture_v')), null);
    await page.locator('.home-grid .today-plan').click();
    await page.waitForSelector('.qcard[data-qid="q0"] .ch');
    const first = await set();
    assert.strictEqual(first.items.length, 6);
    assert.deepStrictEqual(first.items.slice(0,2).map(it => it.id).sort(), ['q0','q1']);
    assert.strictEqual((await state()).finalReview.q0, '2026-10-13');
    assert.strictEqual((await state()).month, '2026-10');
    await page.click('.qcard[data-qid="q0"] .ch[data-i="1"]');
    assert.strictEqual((await state()).finalReview.q0, undefined);
    assert.strictEqual((await srsRow('q0')).due, '2026-10-14');
    await page.reload();
    await page.waitForSelector('.qcard[data-qid="q1"] .ch');
    assert.deepStrictEqual((await set()).items, first.items);
    assert.strictEqual((await set()).res.q0, 0);
    for (const item of first.items.filter(it => it.id !== 'q0')) await page.click('.qcard[data-qid="' + item.id + '"] .ch[data-i="0"]');
    await page.waitForSelector('.drill-done');
    assert((await set()).done);
    const due = (await srsRow('q1')).due;
    const days = plan.interval(srs, 'q1', '2026-10-13', 7);
    assert.strictEqual(due, new Date(Date.UTC(2026,9,13 + days)).toISOString().slice(0,10));
    await page.evaluate(() => { location.hash = '#home'; });
    await page.locator('.home-grid').getByText('6 of 6 complete', {exact:true}).waitFor();
    assert.match(await page.locator('.lecs').innerText(), /Seen \d+ of 8 · Likely right \d+%/);
    const shots = process.argv.indexOf('--shots');
    if (shots > 0) {
      const dir = process.argv[shots+1];
      fs.mkdirSync(dir, { recursive:true });
      await page.addStyleTag({ content:'[class*="shpet"] { display:none !important; }' });
      await page.setViewportSize({ width:420, height:1250 });
      await page.waitForTimeout(4000); // let the streak toast finish
      for (const [selector, file] of [['.home-grid .today','daily-plan'], ['.lecs','readiness']]) {
        await page.locator(selector).evaluate(el => el.scrollIntoView({block:'center'}));
        await page.locator(selector).screenshot({ path:path.join(dir, file + '.png') });
      }
    }
    await page.setViewportSize({ width:320, height:820 });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.locator('.quick [href="#questions/drill"]').click();
    await page.waitForSelector('.drill-done');
    await date('2026-10-14');
    const next = await set();
    assert(next.items.some(it => it.id === 'q0'));
    assert.strictEqual((await state()).retired.q1, '2026-10-14');
    assert.strictEqual((await state()).finalReview.q1, undefined);
    // No drill during the climb back. A new final review is required even after seven more right answers.
    await date('2027-02-12');
    await page.evaluate(() => {
      const all = window.shEggHooks.srs();
      all.q0 = { b:7, due:'2027-02-12', t:'2026-10-15' };
      localStorage.setItem('sh_srs_plan-fixture', JSON.stringify(all));
      window.SH_SYNC.merge({ q0:{n:15,c:14,last:true,t:Date.parse('2026-10-15T12:00Z')} }, []);
    });
    assert((await set()).items.some(it => it.id === 'q0'));
    assert.strictEqual((await state()).finalReview.q0, '2027-02-12');
    await date('2026-10-14');
    await page.goto('http://127.0.0.1' + plain.path + 'index.html#home');
    await page.waitForFunction(() => window.shDrill && window.shEggHooks);
    assert.strictEqual(await page.locator('.home-grid .today-plan').count(), 0);
    assert.strictEqual(await page.evaluate(() => typeof window.SH_DRILL.plan), 'undefined');
    assert.strictEqual((await set()).items.length, 10);
    for (const [i, gap] of [1,2,4,7,7].entries()){
      await date('2026-10-' + (15+i));
      await page.evaluate(() => document.dispatchEvent(new CustomEvent(window.shEggHooks.answeredEvent, { detail:{ qid:'gap', correct:true } })));
      assert.strictEqual((await srsRow('gap')).due, await page.evaluate(n => window.shEggHooks.day(n), gap));
    }
    assert.deepStrictEqual(errors, []);
    console.log('✓ Home, saved drill, final reviews, synced gaps and an ordinary hub');
  } finally { await browser.close(); }
}
browserChecks().catch(e => { console.error(e); process.exitCode = 1; });
