// T-14: run both INBDE exam blocks on an in-memory hub, with the real clock
// arithmetic, cards and storage. Fake the session endpoints. --shots <folder> saves examples.
'use strict';
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const noLeaks = require('./no-leaks.js');
const root = path.resolve(__dirname, '../..'), hub = 'mock-fixture', url = 'http://127.0.0.1/hubs/' + hub + '/';
const shots = process.argv.indexOf('--shots'), dir = shots > 0 && process.argv[shots+1];
const cases = ['east','west','north'].map((id, i) => ({
  id, items:[id+'1', id+'2', id+'3'], box:[['Patient', 'Patient ' + (i+1)], ['Visit', 'Annual checkup']], stim:['chart']
}));
const questions = Array.from({length:5}, (_, i) => ({id:'s'+i})).concat(
  cases.flatMap(c => c.items.map(id => ({id, case:c.id})))
).map((item, i) => ({
  ...item, type:'mcq', lec:'a', stem:'Which number comes after ' + (i+1) + '?',
  choices:[String(i+2), String(i+3), String(i+4)], answer:0, ex:'Count forward by one.',
  why:['The next number.', 'Two steps ahead.', 'Three steps ahead.']
}));

async function fixture(){
  const { buildFrom } = await import('../hub-next/build.mjs');
  function build(blocks){
    const core = { hub, hy:false, audio:'off', exams:[{ id:'exam', label:'Practice exam' }],
      lectures:[{ id:'a', num:1, title:'Practice', status:'taught' }], cases,
      mock:{ limit:630, blueprint:{ a:10 }, blocks } };
    return buildFrom(hub, { 'core.json':core, 'questions.json':questions, 'notes.json':{full:{}}, 'study.json':{hints:[],cram:[]} }).out;
  }
  const defaults = JSON.parse(build({standalone:{sec:63}, cases:{sec:95}})['core.json']).mock.blocks;
  assert.deepEqual(defaults.map(b => [b.id,b.sec,b.n]), [['standalone',63,30],['cases',95,30]]);
  for (const bad of [[defaults[0],defaults[0]], [{id:'cases', n:0, sec:95}], { cases:{sec:-1} }, { other:{sec:1} }])
    assert.throws(() => build(bad), /mock.blocks/);
  const out = build(defaults.map(b => ({ ...b, n:4 })));
  const files = { 'index.html': `<!doctype html><html lang="en"><head><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1"><title>Practice exam</title>
    <link rel="stylesheet" href="../../widget/site.bundle.css">
    <script>window.SH_HUB={hub:"${hub}",name:"Boards practice",stateKey:"fx-state",widget:"../../widget/",back:"../../",content:"content/"};</script>
    <script defer src="../../widget/hub.bundle.js"></script></head><body></body></html>`,
    'content/figures.js': `window.SH_FIGURES = () => ({ ANIMA:{mount(){}}, FIGS:{ chart:{title:"Visit",
      svg:'<div class="anima"><div class="am-svg"><svg viewBox="0 0 1200 60" width="100%"><text x="20" y="42" font-size="42">Checkup</text></svg></div></div>'} } });`,
    'content/figures.css':' '
  };
  for (const [name, body] of Object.entries(out)) files['content/' + name] = body;
  return files;
}
async function walk(browser, files, plain, width){
  const context = await browser.newContext({ viewport:{width,height:940}, serviceWorkers:'block', timezoneId:'UTC' });
  await noLeaks(context);
  if (context.routeWebSocket) await context.routeWebSocket(/.*/, ws => ws.close());
  await context.route('**/*', route => {
    const u = new URL(route.request().url());
    if (u.hostname !== '127.0.0.1') return route.fulfill({json:[]});
    if (u.href.startsWith(url)) {
      const name = u.pathname.slice(('/hubs/'+hub+'/').length) || 'index.html';
      const type = { '.json':'application/json', '.html':'text/html', '.js':'text/javascript', '.css':'text/css' };
      return files[name] ? route.fulfill({body:files[name],contentType:type[path.extname(name)]}) : route.fulfill({status:404});
    }
    const other = plain.file(u.pathname);
    if (other) return route.fulfill(other);
    const file = path.join(root, u.pathname);
    return fs.existsSync(file) && fs.statSync(file).isFile() ? route.fulfill({path:file}) : route.fulfill({status:404});
  });
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => { errors.push(e.message); console.error(e); });
  page.setDefaultTimeout(10000);
  await page.addInitScript(() => {
    if (location.hostname !== '127.0.0.1') return;
    localStorage.setItem('sh_pref_celebrate','off');
    window.answers = []; window.results = []; window.sessions = [];
    document.addEventListener('mock-fixture:answered', e => answers.push(e.detail));
    document.addEventListener('sh:mock-done', e => results.push(e.detail));
  });
  async function hook(){
    await page.waitForFunction(() => window.shGame && window.shDrill);
    await page.evaluate(() => {
      shGame.startSession = async kind => { sessions.push(kind); return 'session-1'; };
      shGame.finishSession = (...args) => sessions.push(args);
      if (window.shRanks) window.shRanks.celebrate = () => {};
    });
  }
  const snapshot = () => page.evaluate(() => JSON.parse(localStorage.getItem('fx-state')).mock);
  const ids = () => page.locator('[data-ctx="mock"]').evaluateAll(cs => cs.map(c => c.dataset.qid));
  const time = () => page.locator('[data-clock]').innerText();
  const fits = async () => assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'sideways scroll at ' + width);
  async function silent(){
    assert.equal(await page.locator('#qlist .verdict, #qlist .qc-result, #qlist .hx-fz-btn, #qlist .is-right, #qlist .is-wrong').count(), 0);
    assert.deepEqual(await page.evaluate(() => [answers.length,results.length]), [0,0]);
  }
  const epoch = Date.UTC(2026,11,14,12);
  const at = seconds => page.clock.setFixedTime(new Date(epoch + seconds*1000));
  await at(0);
  await page.goto(url+'#questions/mock');
  await hook();
  await page.waitForSelector('[data-mockstart]');
  assert.equal(await page.locator('[data-block]').count(), 2);
  await fits();
  if (dir) {
    fs.mkdirSync(dir, { recursive:true });
    await page.addStyleTag({ content:'[class*="shpet"] { display:none !important; }' });
    await page.locator('.mk-blocks').evaluate(el => el.scrollIntoView({block:'center'}));
    await page.locator('.mk-blocks').screenshot({ path:path.join(dir,'blocks-'+width+'.png') });
  }
  await page.click('[data-block="standalone"]');
  await page.waitForSelector('[data-mock-pick]');
  const first = await ids();
  assert.equal(new Set(first).size, 4);
  assert(first.every(id => id.startsWith('s')));
  assert.match(await time(), /4:12 left/);
  assert.equal((await snapshot()).lim, 252);
  for (const [i,id] of first.entries()) await page.click('[data-qid="'+id+'"] [data-mock-pick="'+(i===0 ? 1 : 0)+'"]');
  await silent();
  await fits();
  await page.locator('.mock-foot [data-submit]').click();
  await page.waitForSelector('.mock-bar .score');
  assert.deepEqual(await page.evaluate(() => [answers.length,answers[0].choice,results.length,results[0].correct,sessions]),
    [4,1,1,3,['mock',['session-1',3,4]]]);
  await page.click('[data-onlymissed]');
  await page.waitForFunction(() => document.querySelectorAll('[data-ctx="mock"]').length === 1);
  assert.deepEqual(await ids(), first.slice(0,1));
  await page.click('[data-newmock]');
  await page.evaluate(() => { answers.length = results.length = sessions.length = 0; });
  await page.click('[data-block="cases"]');
  await page.waitForSelector('.qcard .pbox .anima');
  const drawn = await ids();
  assert.equal(new Set(drawn).size, 6);
  for (const start of [0,3]) assert(cases.some(c => c.items.join() === drawn.slice(start,start+3).join()));
  assert.match(await time(), /9:30 left/); // 6 x 95 seconds, including the last two questions
  await page.locator('[data-mock-pick="0"]').first().click();
  await silent();
  await fits();
  await page.waitForFunction(id => { const m = JSON.parse(localStorage.getItem('fx-state')).mock; return m.sid && m.picks[id] === 0; }, drawn[0]);
  const before = await snapshot();
  assert.equal(before.picks[drawn[0]], 0);
  await at(70);
  await page.reload();
  await hook();
  await page.waitForSelector('[data-clock]');
  assert.match(await time(), /8:20 left/);
  assert.deepEqual(await ids(), drawn);
  assert.deepEqual((await snapshot()).order, before.order);
  assert.equal(await page.locator('[data-mock-pick][aria-pressed="true"]').count(), 1);
  await silent();
  // Expire on screen on desktop. On the phone close the page and reopen it past the deadline.
  if (width < 600) await page.goto('about:blank');
  await at(571);
  if (width < 600) await page.goto(url+'#questions/mock');
  await page.waitForSelector('.mock-bar .score');
  assert.match(await time(), /Time’s up/);
  assert.equal(await page.locator('#qlist .qc-result').count(), 6);
  assert.equal(await page.locator('#qlist .hx-fz-btn').count(), 6);
  assert.deepEqual(await page.evaluate(() => [answers.length,answers[0].session,results.length,results[0].total,sessions]),
    [1,'session-1',1,6,width < 600 ? [] : [['session-1',1,6]]]);
  await fits();
  await page.reload();
  await page.waitForSelector('.mock-bar .score');
  assert.deepEqual(await page.evaluate(() => [answers.length,results.length]), [0,0]);
  await page.goto('http://127.0.0.1' + plain.path + 'index.html#questions/mock');
  await page.waitForSelector('[data-mockstart]');
  assert.equal(await page.locator('[data-block]').count(), 0);
  assert.match(await page.locator('[data-mkh]').innerText(), /200 questions, 200 minutes/);
  assert.deepEqual(errors, []);
  console.log('✓ exam blocks at '+width+' px, saved picks, timeout, review, ordinary mock');
  await context.close();
}
(async () => {
  const files = await fixture(), plain = await require('./plain-hub.js')(), browser = await noLeaks.launch(chromium, process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {});
  try { for (const width of [1280,390]) await walk(browser, files, plain, width); }
  finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
