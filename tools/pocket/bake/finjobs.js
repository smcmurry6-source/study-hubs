// the finale's own pictures (finale.glsl), and Timmy from the side with his headlamp on: node finjobs.js [job,job], then python3 pack.py finale. Dr. Linwood close up is in full.js
const O=require('./openjobs.js');const J={};const s=(name,def,o)=>{J[name]={name,def:'#define '+def,src:['finale.glsl'],yaw:0,pitch:.12,near:300,step:.75,neps:.6,aos:.6,frames:[[0]],z0:-100,z1:100,...o}};
s('house','HOUSE',{w:158,h:284,ox:76,oy:266,pitch:.08});s('housesnow','HOUSE',{w:158,h:284,ox:76,oy:266,pitch:.08,frames:[[1]]});
s('hdoor','HDOOR',{w:46,h:84,ox:23,oy:78,pitch:.08,frames:[[0,0],[0,1],[.5,1],[.95,1],[1.3,1]]});
s('prac','PRAC',{w:208,h:190,ox:103,oy:172,pitch:.08});s('pracsnow','PRAC',{w:208,h:190,ox:103,oy:172,pitch:.08,frames:[[1]]});
s('pdoor','PDOOR',{w:46,h:86,ox:23,oy:80,pitch:.08,frames:[[0,0],[0,1],[.5,1],[1.2,1]]});
s('lobby','LOBBY',{w:476,h:186,ox:238,oy:158,near:220,pitch:.14});s('attic','ATTIC',{w:470,h:186,ox:235,oy:158,near:220,pitch:.14});s('bakery','BAKERY',{w:476,h:186,ox:238,oy:158,near:220,pitch:.14});
s('armchair','ARMCH',{w:76,h:84,ox:40,oy:72,yaw:-.45,pitch:.16,frames:[[0],[1]]});
s('catwalk','WALKS',{w:64,h:56,ox:32,oy:46,yaw:-.2,frames:[0,1,2,3,4,5,6,7].map(i=>[i*Math.PI/4])});s('catin','WALKS',{w:56,h:58,ox:28,oy:48,yaw:-1.3,frames:[0,1,2,3,4,5,6,7].map(i=>[i*Math.PI/4,1])});
s('fbits','FBITS',{w:56,h:52,ox:28,oy:38,pitch:.2,yaw:-.2,frames:[0,1,2,3,4,5,6,7,8,9,10].map(k=>[k])});
s('oldletter','PAPERS',{w:156,h:128,ox:78,oy:64,pitch:0,near:120});
s('mat','MATS',{w:104,h:100,ox:52,oy:54,yaw:-.12,pitch:.1,near:60,neps:.5,src:['sweet.glsl','finale.glsl'],frames:[[0,.0,.2,.1,0,.1,.1,0],[1,.6,.2,.2,0,.2,.1,.04],[2,.15,-.6,-.6,0,0,0,-.06],[3,.5,.3,.3,0,.7,.6,0],[4,0,0,0,1,.1,.1,0]]});
/* people: 0..2 right hand 3..5 left 6 mouth 7 brows 8 shut 9 lean 10 nod 11 stride 12 13 feet up 14 held 15 seated */
const who={abe:0,coat:1,rosaside:2,maggie:3};const H=o=>[...(o.r||[13,24,6]),...(o.l||[-13,24,6]),o.m||0,o.b||0,o.s?1:0,o.lean||0,o.nod||0,o.k||0,...(o.f||[0,0]),o.held||0,o.sit?1:0,o.cat||0];
const walk=(o={})=>[0,1,2,3,4,5,6,7].map(i=>{const u=i/8,foot=v=>v<.5?[1-4*v,0]:[4*v-3,Math.sin((v-.5)*2*Math.PI)*3],l=foot(u),r=foot((u+.5)%1),q=H({...o,k:l[0],f:[l[1],r[1]],r:o.r||[13+2*l[0],25,6+4*l[0]],l:o.l||[-13+2*r[0],25,6+4*r[0]]});return q});
const sets={
 abe:{stand:[H({}),H({s:1})],talk:[H({m:.6,b:.4}),H({m:.2,b:.3})],down:[H({nod:.34,lean:-.05}),H({nod:.34,lean:-.05,m:.6,b:-.4})],up:[H({nod:-.3,b:.5,m:.3})],reach:[H({r:[20,34,12],lean:-.06,b:.4,nod:.1}),H({r:[10,37,13],held:1,lean:-.02,b:.4,nod:.14})],read:[H({r:[1,38,13],l:[-7,33,12],held:1,nod:.26})],smell:[H({r:[-1,45,14],l:[-10,30,10],held:1,nod:.08,s:1,b:.6})],sit:[5,7,6].map(k=>H({sit:1,cat:2,r:[9.6,39.6,13],l:[-9.6,39.6,13],held:k,nod:.2,b:.3})),lap:[H({sit:1,cat:1,r:[5,37.6,9],l:[-10,32,11],b:-.6,nod:.02}),H({sit:1,cat:1,r:[5,37.6,9],l:[-10,32,11],b:.3,m:.5,nod:-.12}),H({sit:1,cat:3,r:[5,37.6,9],l:[-10,32,11],b:-.6,nod:.02}),H({sit:1,cat:1,r:[5,37.6,9],l:[-10,32,11],b:.2,m:.15,nod:-.12})]},
 coat:{stand:[H({}),H({s:1})],walk:walk(),stop:[H({b:-.7,nod:.12,r:[14,30,10],l:[-9,31,11]})],reach:[H({r:[21,35,11],lean:-.05})],handle:[H({r:[14,31,12],l:[-13,28,8],held:3,b:-.5,nod:.2}),H({r:[14,31,12],l:[-13,28,8],held:3,b:.5,m:.6})],talk:[H({m:.6,b:.3,r:[16,31,10]})]},
 rosaside:{stand:[H({}),H({s:1})],talk:[H({m:.6,b:.2}),H({m:.2,b:.1,r:[16,33,10]})],wry:[H({b:.8,nod:-.06,r:[12,34,9],l:[-8,34,10]})],give:[H({r:[20,33,12],held:1,b:.3})],bend:[H({lean:-.34,r:[17,16,13],l:[4,15,14],nod:.3,held:2})],walk:walk()},
 maggie:{stand:[H({}),H({s:1})],talk:[H({m:.7,b:.5}),H({m:.2,r:[17,34,10],b:.3})],slice:[H({r:[14,30,12],l:[-6,29,13],held:4,nod:.2})],wait:[H({b:-.5,r:[8,31,12],l:[-6,30,12]})]}};
const flat=o=>{const frames=[],anims={};for(const k in o){anims[k]=[frames.length,o[k].length];frames.push(...o[k])}return{frames,anims}};
for(const k in who)s(k,'FOLK\n#define WHO '+who[k],{w:78,h:100,ox:36,oy:88,yaw:-.62,...flat(sets[k])});
// Timmy: what he does by himself at a door, with a lamp on that lights where he looks
const T=O.pose,TL={stand:[T({}),T({blink:1,t:1})],walk:O.walk,talk:[T({r:[24,24,12],face:1,t:1})],knock:[T({r:[27,36,14],lean:.08,look:1}),T({r:[24,34,8],lean:.02,look:1})],got:[T({r:[24,34,14],face:4,lean:-.05})],hide:[T({r:[12,16,-14],l:[-12,16,-14],face:2,lean:-.05}),T({r:[12,16,-14],l:[-12,16,-14],face:1,blink:1})],up:[T({lean:-.2,r:[21,14,8],l:[-20,14,7],look:1})],hold:[T({r:[20,24,16],l:[-10,24,16],face:0})],glad:[T({r:[22,34,8],l:[-21,34,8],face:1,y:2,t:2})]};
J.tlamp={...O.tplain,name:'tlamp',def:O.tplain.def+'\n#define LAMPON',...flat(TL)};
module.exports=J;if(require.main===module)require('./bake.js')((process.argv[2]?process.argv[2].split(','):Object.keys(J)).map(k=>J[k])).catch(e=>{console.error(e.message);process.exit(1)});
