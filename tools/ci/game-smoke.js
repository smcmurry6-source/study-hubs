// Exercise the real Boards build, behind the CI guard. --shots <dir> saves desktop and phone views.
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const {chromium} = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const guard = require('./no-leaks.js');
const base = 'http://127.0.0.1/hubs/boards/', root = path.resolve(__dirname,'../..');
const shots = process.argv.includes('--shots') && process.argv[process.argv.indexOf('--shots')+1];
const bank = new Map(require('../../hubs/boards/content/questions.json').map(q => [q.id,q]));
async function walk(browser,width){
  const ctx = await browser.newContext({viewport:{width,height:width===1366 ? 860 : 844},serviceWorkers:'block',
    colorScheme:width===320 ? 'dark' : 'light', reducedMotion:'reduce'});
  await guard(ctx);
  if (ctx.routeWebSocket) await ctx.routeWebSocket(/.*/, ws => ws.close());
  await ctx.route('**/*', route => {
    const u = new URL(route.request().url());
    if (u.hostname !== '127.0.0.1') return route.fulfill({json:[]});
    const file = path.join(root,u.pathname,u.pathname.endsWith('/') ? 'index.html' : '');
    return fs.existsSync(file) ? route.fulfill({path:file}) : route.fulfill({status:404});
  });
  const p = await ctx.newPage(), errors = [], events = [];
  p.on('pageerror',e=>{errors.push(e.message);console.error(e);});
  p.setDefaultTimeout(9000);
  await p.exposeFunction('observeAnswer',a=>events.push(a));
  await p.addInitScript(()=>{
    // Simulate reading without adding real waits to CI.
    const now = performance.now.bind(performance);
    window.readingTime = 0;
    performance.now = () => now() + window.readingTime;
    localStorage.setItem('sh_pref_celebrate','off');
    localStorage.setItem('sh_pref_pet','off');
    document.addEventListener('boards:answered',e=>window.observeAnswer(e.detail));
  });
  await p.clock.setFixedTime(new Date(2026,11,14,18,15));
  async function check(name){
    await p.evaluate(()=>document.fonts.ready);
    if (shots && width!==320) await p.screenshot({path:path.join(shots,name+'-'+width+'.png')});
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' overflows at '+width);
    assert.ok(await p.evaluate(()=>{
      const stage=document.querySelector('#panel-arcade.ch-live');
      if(!stage) return false;
      const rect=stage.getBoundingClientRect();
      return rect.top===0 && rect.left===0 && rect.width===innerWidth && rect.height===innerHeight &&
        stage.scrollWidth<=stage.clientWidth+1;
    }), name+' should fill the viewport without sideways scrolling at '+width);
    assert.deepEqual(errors,[]);
  }
  const click = sel=>p.locator(sel).first().click();
  const open = mode=>click('[data-mode-id="'+mode+'"]');
  const next = ()=>click('[data-next]');
  async function lock(conf,correct=true){
    const id = await p.locator('.chairside [data-hold]').getAttribute('data-qid');
    const q = bank.get(id), pick = (q.answer + Number(!correct)) % q.choices.length;
    const n = events.length;
    assert(await p.isDisabled('#lock-sure'));
    await click('.chairside [data-i="'+pick+'"]');
    assert.equal(await p.locator('.chairside .verdict').count(),0);
    await p.evaluate(()=>{window.readingTime+=20000;});
    await p.locator('#lock-'+conf).press('Enter');
    await p.waitForFunction(()=>!document.querySelector('.chairside [data-hold] [aria-pressed=true]'));
    assert.equal(events.length,n+1);
    const a = events.at(-1);
    assert.deepEqual([a.ctx,a.conf,a.qid,a.correct,a.choice],['game',conf,id,correct,pick]);
  }
  try {
    await p.goto(base+'#more/arcade/chairside');
    await p.waitForSelector('.ch-options');
    await check('clinic');
    await click('[data-help]');
    await p.waitForSelector('.ch-dialog[open]');
    await p.keyboard.press('Escape');
    await p.waitForSelector('.ch-dialog',{state:'hidden'});
    if(width===1366 && await p.locator('[data-expand]').count()){
      await click('[data-expand]');
      await p.waitForFunction(()=>document.fullscreenElement!==null);
      await click('[data-expand]');
      await p.waitForFunction(()=>document.fullscreenElement===null);
    }
    await p.keyboard.press('ArrowDown');
    assert.equal(await p.locator('[data-start]:focus').count(),1);
    await open('quick');
    await check('walk-in');
    await p.keyboard.press('a');
    assert.equal(await p.locator('.ch-visit [aria-pressed=true][data-i]').count(),1);
    await p.keyboard.press('b');
    assert.equal(events.length,0);
    await p.keyboard.press("Escape");
    await click("[data-resume]");
    await lock('sure',false);
    await check('feedback');
    await next();
    const missed = events[0].qid;
    await click('.chairside a[href="#questions/missed"]');
    await p.waitForSelector('#qlist [data-qid="'+missed+'"]');
    assert.equal(await p.locator('.ch-live').count(),0);
    await p.goto(base+'#more/arcade/chairside');
    await open('booked');
    const count = await p.locator('.ch-patient progress').getAttribute('max');
    for(let i=0;i<Number(count);i++){
      assert.equal(await p.locator('.chairside .verdict,.chairside .is-right,.chairside .is-wrong').count(),0);
      if(i===1){
        await p.reload(); await click('[data-resume]');
        assert.equal(await p.locator('.cs-box[open]').count(),0);
      }
      await lock(i===0?'guess':'sure',i!==0);
    }
    await p.waitForSelector('.chairside .verdict');
    assert.equal(await p.locator('.chairside .verdict').count(),Number(count));
    await check('rounds');
    if(Number(count)>1){
      await click('[data-review="1"]');
      assert.equal(await p.locator('.ch-review:visible').count(),1);
      assert.equal(await p.locator('.ch-review').nth(1).isVisible(),true);
    }
    await next();
    await check('summary');
    assert.ok(parseFloat(await p.locator('.ch-hero h2').innerText())>0);
    await click('[data-again-clinic]');
    const set = ()=>p.evaluate(()=>JSON.parse(localStorage.sh_drill_boards));
    const items = (await set()).items;
    // Start in the regular drill. Its first answer must disappear from the shift.
    await p.goto(base+'#questions/drill');
    await click('#qlist [data-qid="'+items[0].id+'"] [data-i]');
    await p.goto(base+'#more/arcade/chairside');
    await open('daily');
    for(const item of items.slice(1)){
      assert.equal(await p.locator('.chairside [data-hold]').getAttribute('data-qid'),item.id);
      await lock('unsure'); await next();
    }
    assert.equal((await set()).done,true);
    assert.equal(events.length,1+Number(count)+items.length);
    assert.equal(await p.evaluate(()=>localStorage.getItem('sh_boards_cs-shift')),'1');
    await click('[data-again-clinic]');
    await click('[data-progress]');
    await p.selectOption('[data-goal]','5');
    assert.equal(await p.inputValue('[data-goal]'),'5');
    await check('windows');
    await p.keyboard.press('Escape');
    await click('[data-sound]');
    assert.equal(await p.getAttribute('[data-sound]','aria-pressed'),'true');
    await click('[data-sound]');
    for (const mode of ['half','full']){
      const slots=mode==='half'?3:5, before=events.length;
      await open(mode);
      for(let at=0;at<slots;at++){
        if(mode==='full' && (at===0 || at===3)){
          assert.equal(await p.locator('[data-perk]').count(),3);
          if(!at) await check('protocols');
          await click('[data-perk]');
        }
        if(mode==='full' && at===0){
          await p.reload(); await click('[data-resume]');
          await check('sheet');
        }
        const choices=p.locator('[data-slot]');
        assert([2,3].includes(await choices.count()));
        const booked=mode==='full' && at===0;
        const choice=choices.filter({hasText:booked?/Booked/:/Walk-in|Recall|Callback|Referral/}).first();
        const portrait=await choice.locator('.ch-face').innerHTML();
        await choice.click();
        assert.equal(await p.locator('.ch-sitter .ch-face').innerHTML(),portrait);
        while(await p.locator('.chairside [data-hold]').count()) await lock('unsure',at!==1);
        await next();
      }
      assert.match(await p.locator('.ch-patient').innerText(),/Attending/);
      await check('attending');
      while(await p.locator('.chairside [data-hold]').count()) await lock('sure');
      assert.match(await p.locator('.ch-bonus').innerText(),/15 Care/);
      await next();
      assert.match(await p.locator('.ch-recap').innerText(),/15 Care/);
      const ids=events.slice(before).map(a=>a.qid);
      assert.equal(ids.length,new Set(ids).size);
      if(mode==='full') await check('full-summary');
      await click('[data-again-clinic]');
    }
    await p.goto(base+'#home');
    await p.waitForSelector('.today-plan');
    assert.match(await p.locator('.today-plan').first().innerText(),/complete/);
    await p.goto(base+'#questions/drill');
    await p.waitForSelector('.drill-done');
    await p.goto(base+'#questions/mock');
    for (const kind of ['standalone','cases']) {
      await p.waitForSelector('[data-block="'+kind+'"]');
      await click('[data-block="'+kind+'"]');
      await p.waitForSelector('[data-mock-pick]');
      await p.addInitScript(()=>localStorage.removeItem('boards-state-v1'));
      await p.reload();
    }
    assert.deepEqual(errors,[]);
    console.log(width+'px: Chairside, daily drill and both block types passed');
  } catch(e) {
    console.error((await p.locator('body').innerText()).slice(0,440));
    throw e;
  } finally {await ctx.close();}
}
(async()=>{
  const browser = await guard.launch(chromium,{executablePath:process.env.CHROMIUM_PATH});
  try { for(const w of [1366,390,320]) await walk(browser,w); }
  finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
