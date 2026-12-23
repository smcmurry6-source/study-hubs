const TAU=Math.PI*2;
const T=(o={})=>{const d={sq:0,lean:0,l:0,r:0,hr:[21,19,12],ta:-.35,tool:0,hl:[-20,17,9],face:0,blink:0,sc:0,tilt:0,y:0,look:1.5,...o};return [d.sq,d.lean,d.l,d.r,...d.hr,d.ta,d.tool,...d.hl,d.face,d.blink,d.sc,d.tilt,d.y,d.look]};
const G=(o={})=>{const d={t:0,sq:0,mo:.12,lid:.3,br:.38,al:0,ar:0,lean:0,lx:-.45,ly:-.12,puff:0,w:0,...o};return [d.t,d.sq,d.mo,d.lid,d.br,d.al,d.ar,d.lean,d.lx,d.ly,d.puff,0,d.w]};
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
