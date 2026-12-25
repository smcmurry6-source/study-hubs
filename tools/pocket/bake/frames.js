const TAU=Math.PI*2;
const T=(o={})=>{const d={sq:0,lean:0,l:0,r:0,hr:[21,19,12],ta:-.35,tool:0,hl:[-20,17,9],face:0,blink:0,sc:0,tilt:0,y:0,look:1.5,...o};return [d.sq,d.lean,d.l,d.r,...d.hr,d.ta,d.tool,...d.hl,d.face,d.blink,d.sc,d.tilt,d.y,d.look]};
const G=(o={})=>{const d={t:0,sq:0,mo:.12,lid:.3,br:.38,al:0,ar:0,lean:0,lx:-.45,ly:-.12,puff:0,x:0,w:0,...o};return [d.t,d.sq,d.mo,d.lid,d.br,d.al,d.ar,d.lean,d.lx,d.ly,d.puff,d.x,d.w]};
const seq=(n,f)=>[...Array(n).keys()].map(i=>f(i/n,i));
const idle=(o,n=8)=>seq(n,k=>{const s=Math.sin(k*TAU);return T({sq:s*.13,hr:[21,19-s*1.2,12],hl:[-20,17-s*1.4,9],sc:k*TAU,...o})});
exports.timA={ idle:idle({}), blink:[T({blink:1,sc:1})],
 run:seq(6,k=>{const s=Math.sin(k*TAU),c=Math.abs(Math.cos(k*TAU));return T({l:Math.max(0,s)*1.1+.0,r:Math.max(0,-s)*1.1,y:c*3,lean:-.1,sq:-.1+.2*(1-c),sc:k*TAU,face:4,hr:[20-s*3,19,12],hl:[-19+s*4,18,9]})}),
 scaler:[T({face:4,lean:.12,sq:.15,hr:[4,40,16],ta:.7,sc:.5,l:.2}),T({face:4,lean:.2,sq:.3,hr:[-4,44,15],ta:1.2,sc:1,l:.3}),T({face:4,lean:-.22,sq:-.15,hr:[27,30,15],ta:-1.1,sc:2.2,r:.4}),T({face:4,lean:-.26,sq:.1,hr:[29,15,16],ta:-2.1,sc:3}),T({face:4,lean:-.12,sq:.2,hr:[24,12,14],ta:-1.9,sc:4})] };
exports.timB={ drill:[T({tool:1,face:4,lean:.14,sq:.25,hr:[12,24,16],ta:-1.2,sc:1}),T({tool:1,face:4,lean:-.2,hr:[27,24,14],ta:-1.45,sc:2.5}),T({tool:1,face:4,lean:-.22,hr:[28,25.5,14],ta:-1.4,sc:3.6})],
 dam:[T({tool:2,face:4,sq:.1,hr:[16,14,16],ta:-.1,sc:1}),T({tool:2,face:4,sq:.25,lean:-.05,hr:[23,15,13],ta:0,sc:2}),T({tool:2,face:2,sq:.4,lean:.1,hr:[20,14,13],ta:.08,sc:3})],
 throwL:[T({tool:3,face:4,lean:.2,sq:.2,hr:[-2,44,14],ta:.7,sc:1})], throwA:[T({tool:4,face:4,lean:.2,sq:.2,hr:[-2,42,14],ta:.5,sc:1})],
 toss:[T({tool:-1,face:4,lean:-.22,hr:[28,32,14],sc:2.4}),T({tool:-1,face:0,lean:-.12,hr:[25,20,14],sc:3.6})],
 mirror:[T({tool:5,face:0,hr:[17,24,15],ta:-.1,sc:1}),T({tool:5,face:1,sq:-.15,y:2,hr:[15,33,15],ta:.05,sc:2})],
 beam:[T({tool:6,face:4,lean:.08,sq:.15,hr:[16,24,16],ta:-.9,sc:1}),T({tool:6,face:4,lean:-.12,hr:[25,24,15],ta:-1.35,sc:2.4})] };
exports.timC={ cheer:[T({face:1,sq:.35,sc:1}),T({face:1,sq:-.25,y:9,hr:[20,40,12],hl:[-20,40,9],ta:.1,sc:2.6,l:.5,r:.7}),T({face:1,sq:-.1,y:5,hr:[21,37,12],hl:[-21,37,9],ta:.05,sc:4,l:.2,r:.3})],
 hurt:[T({face:2,lean:.3,sq:-.05,hr:[24,30,12],hl:[-19,31,9],ta:-.9,sc:5,y:3}),T({face:2,lean:.14,sq:.25,hr:[22,17,12],ta:-.6,sc:4})],
 fall:[T({face:2,lean:.2,sq:.2,hr:[20,15,12],ta:-1,sc:3}),T({face:3,sq:.55,hr:[20,11,12],hl:[-20,11,9],tool:-1,sc:1}),T({face:3,sq:.85,hr:[20,8,12],hl:[-20,8,9],tool:-1,sc:.6})],
 nap:seq(4,k=>T({face:3,sq:.85+.1*Math.sin(k*TAU),hr:[20,8,12],hl:[-20,8,9],tool:-1,sc:.6+.3*Math.sin(k*TAU)})), floss:[T({tool:8,face:4,lean:-.15,hr:[25,26,14],ta:-.4,sc:2})], bye:idle({face:1,tool:-1},4) };
const gi=(o,n)=>seq(n,k=>{const s=Math.sin(k*TAU);return G({t:k*TAU,sq:s*.12,ar:.05+.05*s,...o})});
exports.gerA={ idle:gi({},10), blink:[G({t:.6,lid:.85})], numb:gi({lid:.62,br:-.12,mo:.32,lx:.2,ly:-.35,w:.3},6) };
exports.gerB={ wind:[G({t:1,sq:.3,mo:.2,br:.46,lean:.14,ar:.3}),G({t:1.6,sq:.45,mo:.5,br:.5,lean:.26,ar:.8,al:.1}),G({t:2.2,sq:.4,mo:.75,br:.52,lean:.3,ar:1})],
 bite:[G({t:2.6,sq:-.25,mo:1,br:.52,lean:-.26,al:.9,ar:.6,lid:.2}),G({t:3,sq:-.05,mo:.85,br:.5,lean:-.36,al:1.05,ar:.2,lid:.2}),G({t:3.4,sq:.3,mo:.0,br:.5,lean:-.3,al:.7,ar:.1}),G({t:4,sq:.18,mo:.1,lean:-.1,al:.3})],
 puff:[G({t:1,sq:-.1,mo:.05,puff:.05,lean:.1,br:.3}),G({t:1.6,sq:-.22,mo:.02,puff:.12,lean:.16,br:.3,lid:.4})],
 spit:[G({t:2.2,sq:.12,mo:.62,lean:-.2,br:.5,lid:.2}),G({t:2.8,sq:.02,mo:.35,lean:-.1,br:.45})] };
exports.gerC={ hurt:[G({t:1,sq:-.12,lean:.22,mo:.55,lid:.55,br:-.25,al:.2,ar:.6,w:.9}),G({t:2,sq:.28,lean:.12,mo:.3,lid:.5,br:-.1,w:.8}),G({t:3,sq:.05,lean:.04,mo:.2,lid:.4,br:.2,w:.4})],
 hard:[G({t:1,sq:.4,mo:.05,lid:.7,br:.4}),G({t:1.5,sq:.6,mo:.02,lid:.95,br:.4,w:.5}),G({t:2,sq:-.2,mo:.3,lid:.2,br:.5,ar:.7,al:.3})],
 roar:seq(4,k=>G({t:k*TAU,sq:-.28+.06*Math.sin(k*TAU),mo:1,br:.55,lid:.12,al:.75,ar:1,w:.6,puff:.04})),
 die:[G({t:1,sq:-.15,lean:.2,mo:.6,lid:.1,br:-.4,w:1.2,ly:.3}),G({t:2,sq:.2,lean:.05,mo:.5,lid:.3,br:-.45,w:1.6,ly:.4}),G({t:3,sq:.6,mo:.35,lid:.6,br:-.4,w:1.8}),G({t:4,sq:1.05,mo:.15,lid:.9,br:-.3,w:1.4})] };
exports.baby=seq(4,k=>G({t:k*TAU,sq:[.35,-.25,-.12,.15][Math.round(k*4)],mo:.3,lid:.08,br:-.35,lx:.35,ly:.1,ar:[0,1,.8,.2][Math.round(k*4)],al:[0,.6,.5,.1][Math.round(k*4)]}));
exports.tools=[0,1,2,3,4,5,6,7,8].map(i=>{const a=Array(18).fill(0);a[8]=i;a[7]=[2,7,8].includes(i)?-.1:-.62;return a});
exports.plates=[[1,9,0],[2,7.5,.4],[3,10,-.3],[4,7,.8],[5,8.5,-.7]];
const folk=h=>({walkF:seq(6,k=>[k*TAU,0,0,h]),walkB:seq(6,k=>[k*TAU,0,1,h]),idleF:[[-1.57,1,0,h],[1.57,1,0,h]],idleB:[[0,1,1,h]],sit:[[0,2,0,h]],workF:[[-1.57,3,0,h],[1.57,3,0,h]],workB:[[-1.57,3,1,h],[1.57,3,1,h]],lie:[[0,4,0,h]]});
exports.folk0=folk(0);exports.folk1=folk(1);exports.folk2=folk(2);
const M=o=>{const a=T({tool:-1,look:0,...o});a[18]=o.b||0;return a};
const tw=b=>seq(6,k=>{const s=Math.sin(k*TAU);return M({b,l:Math.max(0,s)*1.2,r:Math.max(0,-s)*1.2,y:Math.abs(Math.cos(k*TAU))*2.4,sc:k*TAU,hr:[20,16,8+s*6],hl:[-20,16,8-s*6]})});
exports.tims={walkF:tw(0),walkB:tw(1),idleF:[M({sq:.1}),M({sq:-.1,sc:2})],wave:[M({face:1,hr:[22,36,8],sc:1}),M({face:1,hr:[18,39,8],sc:2,y:1})],workB:[M({b:1,hr:[14,26,15],hl:[-14,24,15]}),M({b:1,hr:[14,23,15],hl:[-14,27,15],sc:2})]};
exports.cat=[[0],[1.57],[3.14],[4.71]];
/* a small germ, for two or three together: every pose the big one has, in fewer frames */
exports.gerS={ gidle:gi({},6), gblink:[G({t:.6,lid:.85})], numb:gi({lid:.62,br:-.12,mo:.32,lx:.2,ly:-.35,w:.3},3), ...exports.gerB, ...exports.gerC, roar:exports.gerC.roar.filter((_,i)=>i%2===0) }; exports.gerS.ghurt=exports.gerS.hurt; delete exports.gerS.hurt;
exports.quiet=seq(4,k=>[k*TAU]);

/* ---------- Gumwood's own. The poses every germ has (idle, blink, numb, wind, hurt, roar, die, baby), and its own attacks beside them ---------- */
const some=(o,l)=>l.map(q=>G({...o,...q}));      // o: how this one holds its face
const wobble=(o,n)=>seq(n,k=>G({...o,t:k*TAU,sq:(o.sq||0)+.16*Math.sin(k*TAU)}));
const hits=o=>({ ghurt:some(o,[{t:1,sq:-.12,lean:.24,mo:.55,lid:.55,br:-.25,al:.2,ar:.6,w:.9},{t:2,sq:.3,lean:.12,mo:.3,lid:.5,br:-.1,w:.8},{t:3,sq:.05,lean:.04,mo:.2,lid:.4,br:.2,w:.4}]),
 roar:some(o,[{t:0,sq:-.24,mo:1,br:.55,lid:.12,al:.6,ar:1,w:.6},{t:3.1,sq:-.32,mo:.95,br:.55,lid:.12,al:.7,ar:.9,w:.6}]), die:some(o,[{t:1,sq:-.15,lean:.2,mo:.6,lid:.1,br:-.4,w:1.2,ly:.3},{t:2,sq:.25,lean:.05,mo:.5,lid:.3,br:-.45,w:1.5,ly:.4},{t:3,sq:.65,mo:.35,lid:.6,br:-.4,w:1.6},{t:4,sq:1.05,mo:.15,lid:.9,br:-.3,w:1.2}]) });
const calm=(o,n=6)=>({ gidle:wobble(o,n), gblink:[G({...o,t:.6,lid:.88})], numb:wobble({...o,lid:.66,br:-.12,mo:.3,lx:.2,ly:-.35,w:.3},3) });
const tr={mo:.3,lid:.2,br:.3}, fu={mo:.1,lid:.28,br:.34}, ta={mo:.15,lid:.22,br:-.42,lx:-.35,ly:.05}, ca={mo:.1,lid:.2,br:.3,lx:-.4,ly:0};
exports.trep={ ...calm(tr), wind:some(tr,[{t:1,sq:.4,lean:.12,x:-.6},{t:1.6,sq:.75,lean:.22,x:-1.4,mo:.5,ar:.6},{t:2,sq:.85,lean:.24,x:-2,mo:.6,ar:.8}]),
 spin:seq(4,k=>G({...tr,t:k*TAU,sq:-.1,lean:-.34,x:k*TAU,mo:.8,lid:.1,al:.9,ar:-.4,w:.2})), bite:some(tr,[{t:2.6,sq:-.35,mo:1,lean:-.4,al:1,ar:.5,x:.8,lid:.15},{t:3,sq:-.1,mo:.8,lean:-.5,al:1.1,ar:.2,x:1.4,lid:.15},{t:3.4,sq:.3,mo:.1,lean:-.4,al:.6,x:1.8},{t:4,sq:.2,lean:-.1,al:.3,x:2.2}]),
 dodge:some({...tr,lid:.05,br:-.1,mo:.7},[{t:1,sq:.15,lean:.5,w:.8,x:1},{t:2,sq:-.2,lean:.62,w:1.2,x:2.2}]), ...hits(tr), sulk:some({...tr,lid:.55,br:.5,mo:0},[{t:0,sq:.35,al:-.2,ar:.25},{t:3,sq:.42,al:-.2,ar:.2}]) };
exports.fuso={ ...calm(fu), wind:some(fu,[{t:1,sq:.2,lean:.14,al:-.3,ar:.4},{t:1.6,sq:.4,lean:.3,al:-.5,ar:.9,mo:.5}]), bite:some({...fu,br:.5,lid:.15},[{t:2.4,sq:-.3,lean:-.5,al:1,ar:-.3,mo:.8},{t:2.8,sq:-.35,lean:-.68,al:1.15,ar:-.4,mo:.9},{t:3.2,sq:.2,lean:-.5,al:.7,mo:.2},{t:4,sq:.12,lean:-.12,al:.3}]),
 swing:seq(4,k=>G({...fu,t:k*TAU,x:.01+k*TAU+.4,mo:.7,lid:.1,br:.45,sq:.05*Math.sin(k*TAU)})), link:some({...fu,br:-.2,lid:.15},[{t:1,al:.75,ar:.75,mo:.5},{t:2.2,al:1.05,ar:1.05,sq:-.12,mo:.9,lid:.08},{t:3,al:1,ar:1,sq:-.04,mo:.7}]), ...hits(fu) };
exports.calculus={ ...calm(ca,6), wind:some(ca,[{t:1,sq:.18,lean:.1,ar:.4,al:.2},{t:1.6,sq:.1,lean:.2,al:-.2,ar:.9,mo:.6},{t:2.1,sq:.05,lean:.26,al:-.3,ar:1.15,mo:.8}]), slam:some({...ca,br:.5,lid:.1},[{t:2.6,sq:-.15,lean:-.24,al:.9,ar:.6,mo:1},{t:3,sq:.35,lean:-.32,al:.5,ar:0,mo:.7},{t:3.5,sq:.2,lean:-.16,al:.2,mo:.3}]),
 grind:seq(4,k=>G({...ca,t:k*TAU,al:.25+.4*Math.sin(k*TAU),ar:.25-.4*Math.sin(k*TAU),lean:-.12+.06*Math.cos(k*TAU),sq:.12,mo:.5,br:.45})), heave:some({...ca,br:.45,lid:.1},[{t:1,sq:.3,x:.15,mo:.2},{t:2,sq:-.08,x:.8,mo:.8},{t:2.6,sq:-.2,x:1.05,mo:1},{t:3.2,sq:.4,x:0,mo:.7,lean:-.1}]),
 hard:some(ca,[{t:1,sq:.4,mo:.02,lid:.7},{t:1.5,sq:.55,mo:.02,lid:.95,w:.5},{t:2,sq:-.14,mo:.5,lid:.1,br:.5,ar:.3,al:.2}]), ...hits(ca) };
exports.king={ gidle:gi({br:.46,lid:.36},8), gblink:[G({t:.6,lid:.85})], numb:gi({lid:.62,br:-.12,mo:.32,lx:.2,ly:-.35,w:.3},4), wind:exports.gerB.wind, bite:exports.gerB.bite, hard:exports.gerC.hard, ghurt:exports.gerC.hurt, roar:exports.gerC.roar, die:exports.gerC.die,
 sulk:some({mo:.03,lid:.6,br:.5,lx:.3,ly:-.2},[{t:0,sq:.3,al:-.1,ar:.2},{t:3,sq:.38,al:-.1,ar:.15}]) };
exports.tanny={ ...calm(ta), wind:some(ta,[{t:1,sq:.25,lean:.14},{t:1.6,sq:.4,lean:.24,mo:.4}]), poke:some({...ta,br:-.2},[{t:2,al:.6,x:.6,lean:-.16,mo:.4},{t:2.6,al:1,x:1,lean:-.34,sq:-.15,mo:.7,lid:.6},{t:3.2,al:.3,x:.3,lean:-.05,sq:.15}]), puff:some(ta,[{t:1,sq:-.15,mo:.02,puff:.08,lean:.1,lid:.5},{t:1.6,sq:-.28,mo:.02,puff:.14,lean:.16,lid:.7}]), spit:some(ta,[{t:2.2,sq:.15,mo:1,lean:-.2,al:.5,ar:.8,lid:.8},{t:2.8,sq:0,mo:.9,lean:-.1,al:.4,ar:.6,lid:.7}]),
 ...hits({...ta,br:-.45}), sulk:some({...ta,lid:.4,mo:.75,br:-.5},[{t:0,sq:.3,al:.3,ar:.5},{t:.8,sq:.2,al:.35,ar:.6}]) };
const tiny=o=>seq(4,(k,i)=>G({...o,t:k*TAU,sq:[.35,-.25,-.12,.15][i],mo:.4,lid:.06,br:-.35,lx:.35,ly:.1,ar:[0,.8,.6,.2][i],al:[0,.6,.5,.1][i]}));
/* the same ones, riding on Timmy: sitting, breathing out, and a hop */
const pal=()=>[G({t:0,sq:.14,mo:.3,lid:.1,br:-.35,lx:.3,ly:.1}),G({t:1.6,sq:.24,mo:.25,lid:.14,br:-.35,lx:.3,ly:.1}),G({t:3,sq:-.22,mo:.75,lid:.02,br:-.4,lx:.3,ly:.2,ar:.9,al:.8})];exports.palG=pal();exports.palT=pal();exports.palF=pal();exports.hats=[0,1,2,3,4].map(i=>[i]);
exports.trepling=tiny({}); exports.fusling=tiny({}); exports.pebble=tiny({}); exports.kinglet=tiny({}); exports.tanling=tiny({});
exports.raft=seq(4,k=>[k*TAU]);

/* Marlo's faces, in this order: at rest, talking, worried, worried and talking, counting, glad, laughing, looking away */
exports.marlo=[[0,.2,0,-.3,0,0,0],[.8,.4,0,-.3,0,.03,0],[0,-1,0,.3,-.7,-.04,0],[.5,-1,0,-.3,-.2,-.03,0],[.3,.5,0,-.9,.5,.06,1],[0,1,0,-.3,.1,.05,0],[1,1,1,0,0,-.07,0],[0,-.6,0,1,-.4,-.05,0]];

/* whoever comes in by day, by the name src/boards/pocket/data/people.js has for them. Each pulls the same faces, in this order: sore, sore and talking, at ease, glad, glad and talking */
const PEOPLE=['pigtails','mop','long','curls','bob','bun','perm','short','fade','beard','balding'];
exports.patients=Object.fromEntries(PEOPLE.map((k,i)=>[k,[[0,-1,0,.35,-.4,-.05,i,1],[.55,-1,0,-.2,-.1,-.03,i,1],[0,.2,0,-.2,.1,0,i,0],[0,1,0,-.25,.1,.05,i,0],[.9,1,1,0,0,-.06,i,0]]]));
/* what they leave: a letter, a child's drawing, a plant */
exports.thanks={letter:[[0]],drawing:[[1]],plant:[[2]]};
/* a child in the waiting room, a boy's hair and a girl's */
exports.kid0=folk(0);exports.kid1=folk(1);

/* what can't be bought (src/boards/pocket/data/things.js): the Red Complex's flag, a friend in clay, and one thing for each season */
exports.keep={flag:[[0]],pal:[[1]],winter:[[2]],spring:[[3]],summer:[[4]],fall:[[5]],molar:[[6]],diploma:[[7]],jar:[[8]],crystal:[[9]],buoy:[[10]],car:[[11]]};
/* what the milestones earn, on a shelf (src/boards/pocket/data/milestones.js names them in this order), and the notice board in the front yard */
exports.award=Object.fromEntries(['lantern','book','anchor','peak','boat','flower','chart','heart','key','brush','candy','paw','hat','glass','pin','cap'].map((k,i)=>[k,[[i]]]));exports.notice={board:[[16]]};
/* Floss, out of the basket. Sitting: the tail goes, and the last one is a slow blink */
exports.floss={walkF:[0,1,2,3,4,5].map(i=>[i*1.047,0,0]),walkB:[0,1,2,3,4,5].map(i=>[i*1.047,0,1]),sit:[[0,1,0],[.9,1,0],[1.57,1,0],[.9,1,0],[0,1,0],[4.71,1,0]],basket:[[0,2,0]]};

/* ---------- Enamel Heights' own ---------- */
const mu={mo:.25,lid:.2,br:.22,lx:-.4}, la={mo:.12,lid:.52,br:-.02,lx:-.4,ly:-.2}, gr={mo:.25,lid:.16,br:.3,lx:-.5}, ws={mo:.15,lid:.05,br:-.3,lx:-.4,ly:0}, cv={mo:.2,lid:.2,br:.3,lx:-.4,ly:0};
exports.mutans={ ...calm(mu), wind:some(mu,[{t:1,sq:.2,lean:.1,ar:.4},{t:1.6,sq:.36,lean:.2,ar:.8,mo:.6,x:-.2}]), splash:some({...mu,br:.4,lid:.12},[{t:2.2,sq:-.1,lean:-.14,ar:.95,al:.4,mo:.7,x:.7},{t:2.9,sq:.08,lean:-.24,ar:.7,al:.5,mo:.8,x:1.5},{t:3.5,sq:.06,lean:-.1,ar:.4,al:.2,x:.7}]),
 bite:some({...mu,br:.46,lid:.12},[{t:2.6,sq:-.25,mo:1,lean:-.26,al:.9,ar:.3},{t:3,sq:-.05,mo:.9,lean:-.36,al:1.05,ar:.2},{t:3.4,sq:.3,mo:.02,lean:-.28,al:.7},{t:4,sq:.18,lean:-.08,al:.3}]), brew:some({...mu,br:.42},[{t:1,sq:.2,ar:.3,al:.5,mo:.1,lid:.5},{t:2.4,sq:-.15,ar:1.1,al:.9,mo:.9,lid:.08},{t:3.8,sq:-.05,ar:1.2,al:.8,mo:1,lid:.08}]), ...hits(mu) };
exports.lacto={ ...calm(la), wind:some({...la,lid:.4},[{t:1,sq:.2,lean:.1,ar:.4},{t:1.6,sq:.3,lean:.22,ar:.9,mo:.9,lid:.8}]), bite:some({...la,lid:.2,br:.35},[{t:2.4,sq:-.2,lean:-.4,al:1,mo:.8},{t:2.8,sq:-.25,lean:-.56,al:1.15,mo:.9},{t:3.2,sq:.2,lean:-.4,al:.7,mo:.2},{t:4,sq:.1,lean:-.1,al:.3}]),
 puff:some(la,[{t:1,sq:-.1,mo:.02,puff:.06,ar:.6,lid:.6},{t:1.6,sq:-.2,mo:.02,puff:.13,lean:.12,ar:.7,lid:.75}]), spit:some({...la,lid:.25,br:.3},[{t:2.2,sq:.12,mo:.9,lean:-.2,al:.4,ar:.4},{t:2.8,sq:0,mo:.6,lean:-.1,al:.2,ar:.3}]), awake:some({...la,lid:.05,br:.4},[{t:1,sq:.3,mo:.1,x:.1},{t:2,sq:-.24,mo:1,al:.9,ar:1,x:.6},{t:3.2,sq:-.12,mo:.8,al:.7,ar:.8,x:.5}]), ...hits(la) };
exports.gremlin={ ...calm(gr), wind:some(gr,[{t:1,sq:.3,lean:.16},{t:1.6,sq:.5,lean:.3,mo:.5,lid:.3}]), bite:some({...gr,br:-.1,lid:.08},[{t:2.4,sq:-.25,lean:-.4,al:1,mo:.8},{t:2.8,sq:-.3,lean:-.5,al:1.2,mo:.9},{t:3.2,sq:.2,lean:-.25,al:.5,mo:.4,x:.8},{t:4,sq:.1,lean:.05,al:.1,x:1}]),
 dodge:some({...gr,lid:.05,mo:.7},[{t:1,sq:.15,lean:.46,w:.8},{t:2,sq:-.2,lean:.6,w:1.1}]), run:seq(4,k=>G({...gr,t:k*TAU,sq:.12+.2*Math.sin(k*TAU),lean:.3,mo:.8,br:-.2,lx:-.7,x:1.2,al:-.2})), ...hits(gr) };
exports.whitespot={ ...calm(ws,6), wind:some(ws,[{t:1,sq:.12,lean:.14,al:.2,ar:.6},{t:1.6,sq:-.08,lean:.24,ar:1.1,mo:.7,x:.4}]), bite:some({...ws,br:.5},[{t:2.6,sq:-.15,lean:-.3,al:.9,ar:.8,mo:1,x:1},{t:3,sq:-.05,lean:-.4,al:1.1,ar:.5,mo:.9,x:1},{t:3.4,sq:.15,lean:-.26,al:.5,mo:.3,x:.4},{t:4,sq:.06,lean:-.08,al:.2}]),
 shake:seq(4,k=>G({...ws,t:k*TAU,sq:.08*Math.sin(k*TAU),x:.8+.4*Math.sin(k*TAU),al:.7,ar:.8,mo:.8,br:.4,w:1.1})), fade:some({...ws,br:.5},[{t:1,sq:.4,mo:.1,lid:.6,x:-.4},{t:2,sq:.8,mo:.2,lid:.8,x:-.6},{t:3,sq:-.25,al:1,ar:1.1,mo:1,x:1.4}]), well:some({...ws,lid:.5,br:-.5},[{t:1,sq:.05,mo:.3},{t:2.4,sq:.12,mo:.4,ly:.4}]), ...hits(ws) };
const deep=(x,n)=>seq(n,k=>G({...cv,t:k*TAU,sq:.12*Math.sin(k*TAU),x,mo:.2+.08*Math.sin(k*TAU)}));
exports.cavity={ gidle:deep(0,4), gidle1:deep(1,4), gidle2:deep(2,4), gblink:[G({...cv,t:.6,lid:.9,x:1})], numb:some({...cv,lid:.62,br:-.12,x:1},[{t:0,w:.3},{t:2.1,sq:.1,w:.3},{t:4.2,sq:-.05,w:.3}]), wind:some({...cv,x:1},[{t:1,sq:.14,lean:.08,ar:.4,al:.2},{t:1.6,sq:.08,lean:.18,ar:1,mo:.7},{t:2.2,sq:.05,lean:.22,ar:1.1,mo:.9}]),
 slam:some({...cv,x:1,br:.5,lid:.1},[{t:2.6,sq:-.12,lean:-.2,al:.9,ar:.5,mo:1},{t:3,sq:.3,lean:-.3,al:.4,mo:.8},{t:3.5,sq:.16,lean:-.14,al:.2,mo:.3}]), grind:seq(4,k=>G({...cv,x:1,t:k*TAU,al:.3+.4*Math.sin(k*TAU),ar:.3-.4*Math.sin(k*TAU),lean:-.1+.05*Math.cos(k*TAU),sq:.1,mo:.6,br:.5})),
 gape:some({...cv,x:2,br:.5,lid:.05},[{t:1,sq:.2,mo:.0,lid:.7},{t:2,sq:-.1,mo:1.1,al:.4,ar:.4},{t:3.2,sq:-.14,mo:1.35,al:.6,ar:.6},{t:4.4,sq:-.1,mo:1.2,al:.5,ar:.5}]), hard:some({...cv,x:1},[{t:1,sq:.3,mo:.02,lid:.7},{t:1.5,sq:.4,mo:.02,lid:.95,w:.5},{t:2,sq:-.1,mo:.6,lid:.1,br:.5,ar:.3,al:.2}]), ...hits({...cv,x:1}) };
exports.mutling=tiny({});exports.lactling=tiny({lid:.2});exports.gremling=tiny({});exports.chalkling=tiny({});exports.cavling=tiny({x:0});exports.palM=pal();exports.palL=pal();exports.palR=pal();
// Dot: 0 easy, 1 talking, 2 lost in it, 3 sorry, 4 pointing with the spoon, 5 pleased, 6 laughing, 7 short with you, 8 looking away
exports.dot=[[0,.3,0,-.3,0,0,0],[.8,.3,0,-.3,0,.03,0],[0,-.7,0,.4,-.6,-.05,0],[.4,-1,0,-.3,-.2,-.03,0],[.5,.2,0,-.8,.3,.05,1],[0,1,0,-.3,.1,.05,0],[1,1,1,0,0,-.07,0],[.2,-.9,0,-.4,0,.02,1],[0,-.2,0,1,.1,-.06,0]];
// The Canals
const wi={mo:.2,lid:.02,br:-.22,lx:-.4,ly:0}, fa={mo:.1,lid:.58,br:-.1,lx:-.35,ly:-.25}, rf={mo:.3,lid:.1,br:.12,lx:-.45}, fc={mo:.1,lid:.12,br:-.2,lx:-.4,ly:0}, lo={mo:.08,lid:.4,br:.3,lx:-.4,ly:-.15};
exports.wisp={ ...calm(wi), wind:some(wi,[{t:1,sq:.3,lean:.14,x:.4,al:.3,ar:.4},{t:1.8,sq:.4,lean:.24,x:.8,al:.5,ar:.8,mo:.5}]), bite:some({...wi,br:.1,x:1},[{t:2.4,sq:-.3,lean:-.4,al:1,ar:.4,mo:.9},{t:2.9,sq:-.34,lean:-.5,al:1.2,ar:.6,mo:1},{t:3.4,sq:.2,lean:-.24,al:.6,mo:.4,x:.7},{t:4.2,sq:.1,al:.2,x:.3}]),
 zap:seq(4,k=>G({...wi,t:k*TAU,sq:-.2+.12*Math.sin(k*TAU),x:1,al:1,ar:1.1,mo:1,br:-.1,w:.9})), ...hits(wi) };
const lay=(o,xs)=>xs.map(([x,m])=>G({...o,x,...m}));
exports.faecalis={ ...calm(fa), wind:some(fa,[{t:1,sq:.2,lean:.12,ar:.4},{t:1.6,sq:.3,lean:.24,ar:.9,mo:.8,lid:.85}]), bite:some({...fa,lid:.3,br:.3},[{t:2.4,sq:-.2,lean:-.36,al:.5,ar:1,mo:.6},{t:2.8,sq:-.24,lean:-.5,al:.9,ar:.7,mo:.8},{t:3.2,sq:.22,lean:-.3,al:.6,mo:.2},{t:4,sq:.1,lean:-.08,al:.2}]),
 hard:some({...fa,lid:.9},[{t:1,sq:.3,mo:.05},{t:1.8,sq:.5,mo:.05,lid:1},{t:2.4,sq:.42,mo:.4,lid:1,ar:.2}]), down:lay({...fa,mo:.3},[[.45,{t:1,lid:.7,mo:.6,al:.7,ar:.6}],[1,{t:2,lid:1}],[1,{t:3.6,lid:1,mo:.5,sq:-.1}],[1,{t:3.6,lid:.4,lx:.2,ly:.3,mo:.1}],[.4,{t:4.4,lid:.3,ar:.8,br:.2}]]), ...hits(fa) };
exports.rafter={ gidle:seq(6,k=>G({...rf,t:k*TAU,sq:.1*Math.sin(k*TAU),x:.25+.22*Math.sin(k*TAU),al:.16+.14*Math.cos(k*TAU),lean:-.08+.12*Math.cos(k*TAU)})), gblink:[G({...rf,t:.6,lid:.95,x:.25,al:.16})], numb:some({...rf,lid:.62,br:-.12,x:.1},[{t:0,w:.3},{t:2.1,sq:.1,w:.3},{t:4.2,sq:-.05,w:.3}]),
 wind:some(rf,[{t:1,sq:.16,lean:.14,al:.8,x:-.3,mo:.4},{t:1.7,sq:.26,lean:.26,al:1.3,x:-.8,mo:.7}]), splash:some({...rf,br:.35},[{t:2.4,sq:-.14,lean:-.24,al:.6,x:.5,mo:1},{t:3,sq:.2,lean:-.36,al:.1,x:1.1,mo:.9},{t:3.6,sq:.08,lean:-.1,al:.1,x:.7,mo:.4}]), ...hits({...rf,x:.1}) };
exports.fourthcanal={ gidle:seq(6,k=>G({...fc,t:k*TAU,sq:.05*Math.sin(k*TAU),lx:-.5+.5*Math.sin(k*TAU)})), gblink:[G({...fc,t:.6,lid:1})], gidle1:seq(6,k=>G({...fc,t:k*TAU,x:1,sq:.1*Math.sin(k*TAU),al:.05,ar:.05,lid:.05})), gblink1:[G({...fc,t:.6,lid:1,x:1})], numb:some({...fc,lid:.62,x:1},[{t:0,w:.3},{t:2.1,sq:.1,w:.3},{t:4.2,sq:-.05,w:.3}]),
 open:some({...fc,br:-.5},[{t:1,x:.3,mo:.5},{t:2,x:.75,mo:1,al:.4,ar:.4},{t:3,x:1,mo:.9,al:.8,ar:.9,sq:-.1}]), wind:some({...fc,x:1,br:.2},[{t:1,sq:.2,lean:.12,al:.2,ar:.5},{t:1.7,sq:.3,lean:.24,al:.3,ar:1,mo:.6}]), bite:some({...fc,x:1,br:.35},[{t:2.4,sq:-.16,lean:-.3,al:1,ar:.5,mo:.9},{t:2.9,sq:-.2,lean:-.42,al:1.25,ar:.7,mo:1},{t:3.4,sq:.16,lean:-.24,al:.6,mo:.4},{t:4.2,sq:.08,al:.2}]),
 swell:some({...fc,x:1,br:.3},[{t:1,sq:.36,mo:.05,puff:.08,lid:.5},{t:1.7,sq:.2,mo:.05,puff:.2,lid:.4,al:.4,ar:.5},{t:2.6,sq:-.2,mo:1.1,al:1,ar:1.1,puff:.06}]), ...hits({...fc,x:1}) };
exports.lodger={ ...calm(lo,6), wind:some(lo,[{t:1,sq:.12,lean:.08,al:.4,ar:.3},{t:1.7,sq:.06,lean:.18,al:1,ar:.5,mo:.5,br:.45},{t:2.2,sq:.02,lean:.22,al:1.25,ar:.6,mo:.8,br:.5}]), slam:some({...lo,br:.5,lid:.2},[{t:2.7,sq:-.06,lean:-.16,al:.8,ar:.4,mo:1},{t:3.1,sq:.26,lean:-.26,al:.1,ar:.2,mo:.8},{t:3.7,sq:.12,lean:-.12,mo:.3}]),
 keys:seq(4,k=>G({...lo,t:k*TAU,sq:.06*Math.sin(k*TAU*2),lean:.1*Math.sin(k*TAU),ar:.95+.18*Math.cos(k*TAU*2),al:.1,mo:.55,br:.5,lid:.25})), spit:some({...lo,br:.45,lid:.35},[{t:1.6,sq:.06,mo:.7,lean:-.08},{t:2.6,sq:-.02,mo:.25,lean:-.04}]), puff:some(lo,[{t:1,sq:-.04,mo:.02,puff:.03},{t:1.6,sq:-.08,mo:.02,puff:.07,lean:.06}]),
 hard:some({...lo,lid:.7},[{t:1,sq:.1,x:.4,mo:.3},{t:1.8,sq:.16,x:.8,mo:.5,lid:.9},{t:2.6,sq:.1,x:1,mo:.05,lid:.6}]), down:some({...lo,w:.5},[{t:1,sq:.2,lean:.1,mo:.7,lid:.3,br:-.3,ar:.5},{t:2,sq:.4,x:.6,lid:.8,mo:.3,br:-.3},{t:3,sq:.5,x:1,lid:1,mo:.1,br:-.2},{t:3.6,sq:.44,x:1,lid:.45,mo:.1,br:.3,w:0},{t:4.4,sq:-.1,x:.2,lid:.15,mo:.8,br:.5,al:.5,ar:.7,w:0}]), ...hits(lo) };
exports.wispling=tiny({});exports.faecling=tiny({lid:.3});exports.rowling=tiny({x:.1});exports.canalling=tiny({x:1});exports.lodgling=tiny({lid:.2});exports.palW=pal();exports.palE=pal();exports.palO=pal();
/* Bridgeworks: the screw's x is how far it's wound, the Elastic's how far it's stretched, the Dentures' how they're tipped, and Bruxa's how far her jaw has slid. She's asleep for nearly all of it */
const sc={mo:.2,lid:.16,br:.1,lx:-.4}, ov={mo:.06,lid:.2,br:.3,lx:-.45}, es={mo:.25,lid:.08,br:-.3,lx:-.4,ly:0}, dn={mo:.18,lid:.14,br:.26,lx:-.4,ly:-.1}, bx={mo:.02,lid:1,br:.1,lx:-.35,ly:-.1};
exports.screw={ ...calm(sc), wind:some({...sc,br:.4},[{t:1,sq:.3,lean:.14,x:-.8,ar:.4},{t:1.6,sq:.55,lean:.2,x:-2,ar:.7,mo:.5}]), spin:seq(4,k=>G({...sc,t:k*TAU,sq:-.08,lean:-.34,x:k*6.25,mo:.8,lid:.08,br:.4,al:.9,ar:.8})), bite:some({...sc,br:.42},[{t:2.4,sq:-.26,lean:-.4,al:1,ar:.3,mo:.9,x:1},{t:2.8,sq:-.2,lean:-.52,al:1.1,ar:.2,mo:.8,x:2},{t:3.3,sq:.28,lean:-.34,al:.6,mo:.1,x:3},{t:4,sq:.14,lean:-.1,al:.2,x:3}]),
 rattle:seq(4,k=>G({...sc,t:k*TAU,sq:.1*Math.sin(k*TAU),lean:.12*Math.sin(k*TAU),x:.5*Math.sin(k*TAU),mo:.7,br:-.2,lid:.05,al:.5,ar:.9+.2*Math.cos(k*TAU),w:1})), ...hits(sc) };
exports.overbite={ ...calm(ov), wind:some(ov,[{t:1,sq:.12,lean:.12,mo:.4,ar:.4},{t:1.6,sq:-.06,lean:.22,mo:.85,ar:.9,al:.4,lid:.08},{t:2.1,sq:-.12,lean:.27,mo:1.15,ar:1.1,al:.6,lid:.05}]), gape:some({...ov,lid:.05,br:-.2},[{t:1,mo:.5,sq:-.05},{t:1.8,mo:1,sq:-.12,al:.4,ar:.4},{t:2.6,mo:1.15,sq:-.1,al:.5,ar:.5}]),
 bite:some({...ov,br:.5,lid:.1},[{t:2.5,sq:-.2,lean:-.3,mo:1.2,al:.9,ar:.6},{t:2.9,sq:-.16,lean:-.5,mo:1.1,al:1,ar:.4},{t:3.3,sq:.34,lean:-.44,mo:0,al:.6},{t:4,sq:.2,lean:-.14,al:.2,mo:.1}]), ...hits(ov) };
exports.elastic={ gidle:seq(6,k=>G({...es,t:k*TAU,sq:.14*Math.sin(k*TAU),x:.12*Math.sin(k*TAU+1)})), gblink:[G({...es,t:.6,lid:.9})], numb:some({...es,lid:.66,br:-.12,mo:.3,lx:.2,ly:-.35,x:-.5},[{t:0,w:.3},{t:2.1,sq:.1,w:.3},{t:4.2,sq:-.05,w:.3}]), wind:some({...es,br:.2},[{t:1,lean:.22,x:.35,al:.4,ar:.6},{t:1.6,lean:.4,x:.8,al:.7,ar:1,mo:.5},{t:2.2,lean:.5,x:1.1,al:.9,ar:1.1,mo:.8,lid:.02}]),
 snap:some({...es,br:.4,lid:.02},[{t:2.6,lean:-.42,x:.9,al:1.1,ar:.6,mo:1},{t:3,lean:-.5,x:.2,al:1.2,ar:.3,mo:1,sq:-.1},{t:3.4,lean:-.2,x:-.6,al:.5,mo:.4,w:1.2},{t:4,lean:.06,x:.2,al:.2,w:.6}]), bite:some({...es,br:.4,lid:.02},[{t:2.6,lean:-.36,x:.6,al:1.1,ar:.6,mo:1},{t:3,lean:-.44,x:.1,al:1.2,ar:.3,mo:.9},{t:3.4,lean:-.2,x:-.5,al:.5,mo:.3,w:1}]), ...hits(es) };
exports.dentures={ ...calm(dn,6), wind:some({...dn,br:.45},[{t:1,lean:.1,mo:.5,x:.06,ar:.4},{t:1.7,lean:.2,mo:1,x:.14,ar:.9,al:.3},{t:2.2,lean:.24,mo:1.25,x:.18,ar:1.1,al:.4}]), bite:some({...dn,br:.5,lid:.08},[{t:2.6,lean:-.24,mo:1.3,x:-.12,al:1,ar:.7},{t:3,lean:-.36,mo:1,x:-.16,al:1.1,ar:.5},{t:3.4,lean:-.3,mo:0,x:-.08,sq:.16,al:.6},{t:4,lean:-.08,mo:.1,al:.2}]),
 chatter:[.7,0,.55,0].map((m,i)=>G({...dn,t:i*1.57,mo:m,sq:m?-.05:.08,br:-.1,lid:.04,x:[.05,-.03,-.06,.03][i],al:.5,ar:.7})), hard:some(dn,[{t:1,mo:.9,lid:.05,al:.9,ar:.3},{t:1.8,mo:.0,sq:.14,lid:.8,al:.3},{t:2.6,mo:.1,sq:-.06,lid:.3,br:.4}]), ...hits(dn) };
exports.bruxa={ gidle:seq(6,k=>G({...bx,t:k*TAU,sq:.07*Math.sin(k*TAU),x:.55*Math.sin(k*TAU)})), gblink:[G({...bx,t:.6,mo:.12})], numb:some({...bx,mo:.35,br:-.3},[{t:0,sq:.05},{t:2.1,sq:.12},{t:4.2,sq:.02}]), wind:some(bx,[{t:1,sq:.1,lean:.08,x:.8,ar:.3,al:.2},{t:1.7,sq:.04,lean:.17,x:1,ar:.8,al:.3,mo:.3},{t:2.2,sq:0,lean:.22,x:1,ar:1.05,al:.4,mo:.6}]),
 grind:seq(6,k=>G({...bx,t:k*TAU,sq:.06,x:1.15*Math.sin(k*TAU),lean:-.1+.03*Math.cos(k*TAU),al:.5,ar:.2,br:.4})), slam:some(bx,[{t:2.7,lean:-.18,al:1,ar:.5,mo:1,x:0},{t:3.1,sq:.22,lean:-.27,al:.6,ar:.1,mo:0,x:-.4},{t:3.7,sq:.12,lean:-.12,al:.3,x:-.2}]), clench:some({...bx,br:.5},[{t:1,sq:.1,mo:.1,puff:.03},{t:1.7,sq:.2,mo:0,puff:.08,x:.3,al:.3,ar:.4,w:.5},{t:2.4,sq:.12,mo:0,puff:.05,x:-.3,al:.3,ar:.4,w:.5}]),
 ...hits(bx), ghurt:some({...bx,br:-.2},[{t:1,sq:-.08,lean:.18,mo:.6,x:.6,al:.2,ar:.5,w:.7},{t:2,sq:.2,lean:.1,mo:.2,x:-.4,w:.5},{t:3,sq:.05,lean:.03,w:.2}]), roar:some({...bx,lid:.3,br:.55},[{t:0,sq:-.1,mo:1.2,al:.7,ar:.9,w:.4},{t:3.1,sq:-.16,mo:1.1,al:.8,ar:.8,w:.4}]), die:some({...bx,lid:.1,br:-.5,ly:.2},[{t:1,sq:-.06,mo:.5,lean:.1},{t:2,sq:.08,mo:.9,al:.6,ar:.9},{t:3,sq:.2,mo:1.1,al:.8,ar:1,lid:.9},{t:4,sq:.42,mo:.2,lid:1,lean:.14}]) };
exports.screwling=tiny({});exports.bitling=tiny({});exports.elastling=tiny({});exports.dentling=tiny({x:0});exports.bruxling=tiny({lid:.5});exports.palS=pal();exports.palB=pal();exports.palK=pal();
/* Gus, the same nine: he's awake for most of them */
exports.gus=[[0,.1,0,-.3,-.1,.03,0,.5],[.7,.2,0,-.3,0,.05,0,.42],[.2,-.9,0,.3,.5,-.06,0,.2],[.2,-1,0,-.3,-.6,.05,0,.5],[.4,.3,0,-.5,.4,.04,1,.3],[0,1,0,-.3,.1,-.05,0,.12],[1,1,1,0,0,.08,0,0],[.2,-.7,0,-.4,0,.02,1,.55],[0,0,1,0,0,.16,0,1]];
/* Captain Juno: calm, talking, lost, sorry, pointing, glad, laughing, short with you, looking away */
exports.captain=[[0,.1,0,-.3,0,0,0,.42],[.7,.1,0,-.3,0,.03,0,.38],[.2,-.8,0,.3,.6,-.05,0,.1],[.3,-1,0,-.3,-.5,-.04,0,.45],[.5,.2,0,-.7,.3,.05,1,.3],[0,1,0,-.3,.1,.05,0,.2],[1,1,1,0,0,-.07,0,0],[.2,-.6,0,-.4,0,.02,1,.55],[0,-.3,0,1,-.1,-.06,0,.5]];
