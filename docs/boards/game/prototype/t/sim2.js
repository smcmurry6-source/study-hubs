require('../deep-pocket/logic.js');const D=globalThis.DP;
function turn(s){ // a sensible, not perfect, player
  let g=0;while(!s.over&&g++<20){const h=s.hand,m=D.intent(s),inc=m.dmg*m.hits-s.block;const can=i=>D.canPlay(s,i);const idx=id=>h.findIndex((c,i)=>c===id&&can(i));
    let i=idx('mirror');
    if(i<0&&inc>=9&&!s.foe.numb&&m.dmg*m.hits>=14)i=idx('lido');
    if(i<0&&s.charged)i=idx('drill');
    if(i<0&&inc>=9&&s.hp<35)i=idx('dam');
    if(i<0&&s.foe.dose<3)i=idx('abx');
    if(i<0&&s.foe.tartar>4)i=idx('scaler');
    for(const c of['drill','scaler','abx','dam','lido'])if(i<0)i=idx(c);
    if(i<0)break;D.play(s,i);}
  D.endTurn(s);}
function run(p,opt,sureRule){let w=0,t=0,hp=0,pay=0,N=4000;for(let k=0;k<N;k++){const r=D.rng(k*7+3);const s=D.create({seed:k+1,...opt});const miss=[];
  while(!s.over&&s.turn<40){const conf=Math.min(.98,Math.max(.05,p+(r()-.5)*.5));const rev=s.foe.raged&&miss.length;const ok=r()<(rev?Math.max(p,.8):conf);if(rev)miss.pop();
    const sure=sureRule==='always'?true:sureRule==='never'?false:conf>.6;if(!ok&&!rev)miss.push(1);D.answer(s,ok,sure,!!rev);if(!s.over)turn(s);}
  if(s.over==='win'){w++;hp+=s.hp;}t+=s.turn;pay+=D.pay(s).total;}return `win ${(100*w/N).toFixed(0)}% turns ${(t/N).toFixed(1)} hpLeft ${(hp/Math.max(1,w)).toFixed(0)} pay ${(pay/N).toFixed(0)}`;}
for(const p of[.25,.4,.55,.7,.85])console.log('acc',p,'|',run(p,{relic:'loupes'}));
for(const r of['loupes','light','floss'])console.log(r,run(.65,{relic:r}));
for(const z of['always','never','honest'])console.log('sure:',z,'@.45',run(.45,{},z),'@.7',run(.7,{},z));
for(const o of['steri','xray','pharmacy'])console.log(o,run(.65,{rooms:[o]}));
for(const l of[2,3,4])console.log('level',l,run(.7,{level:l,rooms:['steri','xray','pharmacy'].slice(0,l-1)}));
