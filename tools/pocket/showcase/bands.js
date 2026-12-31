// Photograph the film UI in isolation so the edit can use the original clean camera frames.
const fs = require('node:fs'), path = require('node:path'), guard = require('../../ci/no-leaks');
const {chromium} = require('playwright');
const dir = path.resolve(process.argv[2]), out = path.join(dir, 'bands');
const read = name => fs.readFileSync(path.join(__dirname, '../../..', name), 'utf8');
const beats = JSON.parse(fs.readFileSync(path.join(dir, 'rush/beats.json'), 'utf8'));
const css = read('src/boards/pocket/ui/pocket.css').replace(/url\("([\w-]+\.woff2)"\)/g, (_, name) =>
  'url(data:font/woff2;base64,' + fs.readFileSync(path.join(__dirname, '../../../hubs/boards/game', name)).toString('base64') + ')');
const opening = read('src/boards/pocket/ui/opening.js');
const band = opening.slice(opening.indexOf('.dp-game .dp-band{'), opening.indexOf('@media(max-aspect-ratio:1/1){.dp-game .dp-band{'));
fs.mkdirSync(out, {recursive:true});

async function shoot() {
  const browser = await guard.launch(chromium, {executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium'});
  try {
    const ctx = await browser.newContext({viewport:{width:1080,height:608},deviceScaleFactor:1920/1080,serviceWorkers:'block'});
    await guard(ctx);
    const page = await ctx.newPage();
    await page.setContent(`<style>${css}\n${band}</style>
      <main class="dp-game" style="--band:118px"><div class="dp-band">
      <p id="dp-line"></p><div><button type="button" id="dp-skip">Skip</button>
      <button type="button" id="dp-on" aria-label="Go on">▸</button></div></div></main>`);
    await page.evaluate(async () => { await document.fonts.ready; if (!document.fonts.check('31px "Pocket Pixel"')) throw Error('Font'); });
    const selected = new Set(JSON.parse(fs.readFileSync(path.join(dir,'lines.json'),'utf8')));
    for (const [name, roll] of Object.entries(beats)) for (const [i, b] of roll.entries()) {
      const clip = name + i;
      if (!selected.delete(clip)) continue;
      const ok = await page.evaluate(({who,say}) => {
        const p = document.getElementById('dp-line');
        p.className = who ? '' : 'dp-told';
        p.replaceChildren();
        if (who) { const speaker = document.createElement('b'); speaker.textContent = who; p.append(speaker); }
        p.append(say);
        for (const anim of document.getAnimations()) { anim.pause(); anim.currentTime = 300; }
        const r = p.getBoundingClientRect();
        return r.top >= 491 && r.bottom <= 605 && p.scrollWidth <= p.clientWidth;
      }, b);
      if (!ok) throw Error('Text outside band: ' + clip);
      // Freeze the text fully on. The edit advances the arrow and fades the text up at 12 fps.
      await page.screenshot({path:path.join(out,clip+'.png'),clip:{x:0,y:484,width:1080,height:124}});
    }
    if (selected.size) throw Error('Missing lines: ' + [...selected].join(', '));
  } finally { await browser.close(); }
}
shoot().catch(e => { console.error(e); process.exitCode=1; });
