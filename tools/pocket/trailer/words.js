/* Everything written over the film, each as a clear picture the size of the film: out/words/<n>.png, in edit.json's order (captions, then the game's words).
     node tools/pocket/trailer/words.js
   Captions are Timmy talking: a clean face in a small bar only as wide as the words. What the game says is in the game's own letters, as its films show it
   (they're drawn again here, larger: in the game they're sized for a page you sit close to). */
'use strict';
const fs = require('node:fs'), path = require('node:path'), { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright'), root = path.resolve(__dirname, '../../..');
const font = f => `url(data:font/woff2;base64,${fs.readFileSync(path.join(root, f)).toString('base64')}) format("woff2")`, esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const EDGE = (c, n) => [[-n, 0], [n, 0], [0, -n], [0, n], [-n, -n], [n, -n], [-n, n], [n, n]].map(([x, y]) => `${x}px ${y}px ${c}`).join(',');
const CSS = `@font-face{font-family:Pixel;src:${font('docs/boards/game/prototype/lib/jersey-10-latin-400-normal.woff2')}}@font-face{font-family:Clean;src:${font('assets/fonts/nunito-sans-normal.woff2')};font-weight:200 1000}
*{margin:0;box-sizing:border-box}body{width:1920px;height:1080px;position:relative;background:none}
.cap{position:absolute;transform:translateX(-50%);left:960px;bottom:34px;padding:9px 24px 11px;border-radius:12px;background:rgba(14,9,24,.82);color:#fff;font:700 39px/1.2 Clean;white-space:nowrap}
.cap.left{left:612px;bottom:22px}.cap.top{left:566px;bottom:auto;top:168px}
.say{position:absolute;left:0;right:0;bottom:44px;margin:0 auto;width:max-content;max-width:1500px;display:flex;align-items:baseline;gap:26px;padding:16px 38px 20px;background:#21122e;box-shadow:0 0 0 5px #0d0716,0 0 0 9px #6b4a72;color:#fff3d6;font:400 62px/1.02 Pixel}
.say b{font-weight:400;color:#ffc861}.say span{text-wrap:balance}
.mood{position:absolute;left:0;right:0;top:92px;text-align:center;color:#ffe385;font:400 150px/1 Pixel;text-shadow:0 5px #ffb443,0 9px #df7032,${EDGE('#241235', 6)},0 16px #241235}
.tab{position:absolute;left:0;right:0;bottom:128px;text-align:center;color:#fff7d6;font:400 92px/1 Pixel;text-shadow:${EDGE('#180e30', 5)},0 11px #180e30}`;
(async () => {
  const out = path.join(__dirname, 'out'), e = JSON.parse(fs.readFileSync(path.join(out, 'edit.json'))), dir = path.join(out, 'words'); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); await p.setContent(`<style>${CSS}</style><div id="a"></div>`);
  const all = [...e.caps.map(c => `<div class="cap ${c.where}">${esc(c.text)}</div>`), ...e.says.map(s => `<div class="${s.kind}">${s.who ? `<b>${esc(s.who)}</b>` : ''}<span>${esc(s.text)}</span></div>`)];
  for (let i = 0; i < all.length; i++) {
    await p.evaluate(async h => { document.querySelector('#a').innerHTML = h; await document.fonts.ready; }, all[i]); await p.evaluate(() => document.fonts.ready);
    const r = await p.evaluate(() => { const q = document.querySelector('#a>div').getBoundingClientRect(); return [q.left, q.top, q.right, q.bottom]; }); if (r[0] < 0 || r[2] > 1920 || r[3] > 1080) throw new Error('off the picture: ' + all[i]);
    await p.screenshot({ path: path.join(dir, i + '.png'), omitBackground: true });
  }
  await b.close(); console.log(all.length, 'pictures of words');
})();
