const auto=async({p,phase,shot,answer},{right,sure,snaps,rand=0},keys)=>{let n=0;const snapped={};
 while(true){await phase('question|end',60000);if(await p.evaluate(()=>__dp.phase)==='end')break;n++;
  if(keys){await p.keyboard.press(String(1+await p.evaluate(()=>__dp.order.findIndex(c=>c===__dp.cur.q.a))));await p.keyboard.press('s');await phase('verdict|act|end')}else await answer(right(n),sure(n));
  if(await p.evaluate(()=>!!__dp.S.over))continue;
  if(snaps&&n===snaps.verdict){await p.waitForTimeout(300);await shot('v'+n)}
  if(keys)await p.keyboard.press('Enter');else await p.evaluate(()=>document.getElementById('fight').click());await phase('play');
  for(let g=0;g<9;g++){const k=await p.evaluate(()=>{const S=__dp.S;if(S.over||__dp.phase!=='play')return -1;const pr=['mirror','abx','lido','drill','scaler','dam'];for(const c of pr){const i=S.hand.findIndex((h,i)=>h===c&&DP.canPlay(S,i));if(i>=0)return i}return -1});if(k<0)break;if(keys)await p.keyboard.press(String(k+1));else await p.evaluate(i=>document.querySelectorAll('.card')[i].click(),k);await p.waitForTimeout(60)}
  if(await p.evaluate(()=>!!__dp.S.over)){if(snaps)for(let i=0;i<4;i++){await p.waitForTimeout(500);await shot('die'+i)}continue}
  if(keys)await p.keyboard.press('e');else await p.evaluate(()=>document.getElementById('end').click());
  if(snaps&&n<5)for(let i=0;i<2;i++){await p.waitForTimeout(650);await shot('foe'+n+i)}
 }return n};
const start=async(o,r,sp)=>{await o.p.evaluate(s=>World.setSpeed(s),sp);await o.p.click(`[data-r=${r}]`)};
const win=async o=>{await start(o,'light',2.2);const n=await auto(o,{right:k=>k!==2,sure:()=>true,snaps:{verdict:2}});await o.p.waitForTimeout(1200);await o.shot('end');console.log(o.name||'','turns',n);await o.p.click('#on');await o.phase('practice');await o.p.waitForTimeout(1200);await o.shot('prac0');const b=await o.p.$('[data-k]:not(:disabled)');if(b){await o.p.evaluate(()=>document.querySelector('[data-k=pharmacy]').click());await o.p.waitForTimeout(700);await o.shot('build');await o.phase('practice',30000);await o.p.waitForTimeout(900);await o.shot('prac1')}await o.p.click('#next');await o.phase('title');await o.p.waitForTimeout(500);await o.shot('again')};
const lose=async o=>{await start(o,'floss',5);await auto(o,{right:()=>false,sure:()=>true});await o.p.waitForTimeout(1000);await o.shot('lost');await o.p.click('#on');await o.phase('title|practice')};
const keys=async o=>{await start(o,'loupes',6);await auto(o,{},true);await o.phase('end')};
const real=async o=>{const {p,shot,phase,answer}=o;await p.click('[data-r=loupes]');await phase('question');await answer(true,true);await p.waitForTimeout(300);await p.click('#fight');await phase('play');for(const c of ['abx','lido','scaler','drill','dam','mirror','scaler']){const k=await p.evaluate(c=>__dp.S.hand.findIndex((h,i)=>h===c&&DP.canPlay(__dp.S,i)),c);if(k<0)continue;await p.evaluate(i=>document.querySelectorAll('.card')[i].click(),k);for(let i=0;i<2;i++){await p.waitForTimeout(500);await shot(c+i)}}await p.evaluate(()=>document.getElementById('end').click());for(let i=0;i<5;i++){await p.waitForTimeout(450);await shot('foe'+i)}};
const J={real:{w:1000,h:640,run:real,},realp:{w:390,h:844,touch:true,run:real,},desk:{w:1280,h:760,run:win},phone:{w:390,h:844,touch:true,run:win},lose:{w:360,h:640,run:lose,},keys:{w:900,h:600,run:keys,calm:true,save:{money:650,rooms:['steri','xray'],level:3,seen:[],fights:4,wins:2}}};
const n=process.argv[2];require('./play.js')([{name:n,...J[n]}]);
