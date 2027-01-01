// Record the actual New game screen on a fresh, offline profile. Keep six seconds
// centered on the first automatic change of scenery, with the camera at game speed.
const fs = require('node:fs'), path = require('node:path'), guard = require('../../ci/no-leaks');
const {chromium} = require('playwright');
const root = path.resolve(process.argv[3] || path.join(__dirname, '../../..'));
const dest = path.resolve(process.argv[2]);
fs.mkdirSync(dest, {recursive:true});

async function shoot() {
  const b = await guard.launch(chromium, { executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
  try {
    const ctx = await b.newContext({viewport:{width:1280,height:720},serviceWorkers:'block'});
    await guard(ctx);
    await ctx.routeWebSocket(/.*/,ws=>ws.close());
    await ctx.route('**/*',r=>{
      const u=new URL(r.request().url());
      if (u.hostname!=='127.0.0.1') return r.fulfill({json:[]});
      const f=path.join(root,decodeURIComponent(u.pathname),u.pathname.endsWith('/')?'index.html':'');
      if (!fs.existsSync(f)) return r.fulfill({status:404});
      if (!f.endsWith('/game/pocket.js')) return r.fulfill({path:f});
      const body=fs.readFileSync(f,'utf8')
        .replace('raf=requestAnimationFrame(frame);','if (!window.movie) raf=requestAnimationFrame(frame); else { window.step=frame; now=last+1000/12; }')
        .replace('if (!canDraw(now - drawn,cpu,w.E.simple,left,w.E.cost))','if (!window.movie && !canDraw(now - drawn,cpu,w.E.simple,left,w.E.cost))');
      return r.fulfill({body,contentType:'application/javascript'});
    });
    const p=await ctx.newPage();
    p.on('pageerror',e=>console.error(e.message));
    await p.addInitScript(()=>{
      localStorage.setItem('sh_pref_celebrate','off');
      localStorage.setItem('sh_pref_pet','off');
      localStorage.setItem('boards-pocket-tips','0');
    });
    await p.goto('http://127.0.0.1/hubs/boards/#harbor/play');
    await p.waitForSelector('#dp-shade[data-region=gumwood]',{state:'attached',timeout:60000});
    await p.evaluate(async()=>{await document.fonts.ready;window.movie=true;});
    await p.waitForFunction(()=>window.step);
    const frames=[];
    let change;
    for (let i=0;i<170;i++) {
      const current=await p.evaluate(()=>{
        step();
        const shade=document.getElementById('dp-shade');
        for (const a of shade.getAnimations()) {
          a.pause();
          a.currentTime=a.recorded=(a.recorded??-1000/12)+1000/12;
        }
        const g=document.getElementById('dp-view').getContext('webgl2');
        g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4));
        return shade.dataset.region;
      });
      if(i<55) continue;
      if(current==='enamel' && change===undefined) change=frames.length;
      frames.push(await p.screenshot({type:'jpeg',quality:97}));
      if (frames.length===change+36) break;
    }
    if(!(change>=36 && frames.length>=change+36)) throw Error('Missing title transition');
    frames.slice(change-36,change+36).forEach((pic,i)=>fs.writeFileSync(path.join(dest,'title_'+i+'.jpg'),pic));
  } finally { await b.close(); }
}
shoot().catch(e=>{console.error(e);process.exitCode=1;});
