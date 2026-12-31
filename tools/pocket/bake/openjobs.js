// the opening's own pictures (opening.glsl), and Timmy before he had a headlamp: node openjobs.js, then python3 pack.py opening
const J={};const s=(name,def,o)=>{J[name]={name,def:'#define '+def,src:['opening.glsl'],yaw:0,pitch:.14,near:300,step:.75,neps:.6,aos:.6,frames:[[0]],z0:-100,z1:100,...o}};
s('hall','HALL',{w:560,h:220,ox:280,oy:166,near:200});s('grad','GRAD',{w:64,h:84,ox:30,oy:56,yaw:.2,frames:[0,1,2,3].map(k=>[k,0,0]).concat([0,1,2,3].map(k=>[k,1,1]))});
s('capfly','CAPS',{w:44,h:44,ox:22,oy:22,yaw:.4,frames:[[.3,0],[1.6,.5],[3,1],[4.6,.4]]});
s('dean','WHO2',{w:76,h:96,ox:36,oy:84,yaw:-.45,frames:[[0,14,22,0,0,0,0,6],[0,14,22,1,.6,0,0,6],[0,25,32,0,1,0,.05,10],[0,14,40,.8,-1.4,0,-.06,10],[0,14,40,0,1,1,0,10]]});
s('juno','WHO2',{w:76,h:92,ox:36,oy:80,yaw:.45,frames:[[1,16,30,0,0,0,0,10],[1,16,30,.8,.4,0,0,10],[1,16,30,0,-.6,1,0,10],[1,11,45,.2,-1.2,1,.08,12]]});
s('letter','LETTER',{w:150,h:130,ox:75,oy:65,pitch:0,near:120,frames:[[0],[1]]});
s('ferry','FERRY',{w:320,h:186,ox:155,oy:128});s('sea','SEA',{w:320,h:64,ox:160,oy:16,pitch:.24,frames:[0,1,2,3].map(i=>[i*Math.PI/2])});
s('harbor','HARBOR',{w:440,h:130,ox:220,oy:112,pitch:.06});s('front','FRONT',{w:232,h:186,ox:116,oy:170,pitch:.1,frames:[[0],[1]]});
s('fdoor','DOORS',{w:44,h:68,ox:18,oy:62,pitch:.1,frames:[[0,0],[0,1],[.6,1],[1.25,1]]});
s('bits','BITS',{w:124,h:166,ox:62,oy:124,pitch:.1,frames:[0,1,2,3,4,5,6,7,8].map(k=>[k])});
s('cobbles','STREET',{w:480,h:52,ox:240,oy:20,pitch:.42,frames:[[0]]});s('street','STREET',{w:580,h:140,ox:290,oy:126,pitch:.1,frames:[[1]]});
s('inside','INSIDE',{w:504,h:176,ox:252,oy:150,near:220,pitch:.14});s('hlamp','LAMPH',{w:44,h:48,ox:22,oy:8,pitch:0,yaw:0,frames:[[0],[1]]});s('jar','JAR',{w:30,h:34,ox:15,oy:28,yaw:0,pitch:.2,frames:[[1],[.66],[.33],[0]]});
s('catside','CATS',{w:52,h:48,ox:27,oy:40,yaw:-.25,frames:[[0,0,0,0],[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]]});
/* Timmy: 0 squash 1 lean 2 legL 3 legR 4..6 right hand 7 tool angle 8 tool 9..11 left hand 12 face 13 blink 14 scarf or tassel 15 tilt 16 y 17 look 18 from behind 19 stride 20 cap's tip 21 how high it is */
const T=o=>{const P=[0,o.lean||0,(o.legs||[0,0])[0],(o.legs||[0,0])[1],...(o.r||[21,15,8]),0,-1,...(o.l||[-20,15,7]),o.face||0,o.blink?1:0,o.t||0,0,o.y||0,o.look||0,o.back?1:0,0,o.cap||0,o.up||0];if(o.sq)P[0]=o.sq;return P};
/* eight pictures of a step, and film.js picks one by how far he's gone, so a foot that's down stays where it is while he passes over it (a foot goes 9 forward and 9 back, .76 of
   that on the sheet). One foot is always on the floor: leg heights take off what the body rises */
const walk=[0,1,2,3,4,5,6,7].map(i=>{const u=i/8,up=[0,.6,1,.6][i%4],foot=v=>v<.5?[1-4*v,0]:[4*v-3,Math.sin((v-.5)*2*Math.PI)*.75],l=foot(u),r=foot((u+.5)%1),P=T({legs:[l[1]-up/5,r[1]-up/5],y:up,lean:.05,t:u*2*Math.PI,r:[21,14,8+5*l[0]],l:[-20,14,7+5*r[0]]});P[19]=l[0];return P});
const plain={stand:[T({}),T({blink:1,t:1})],walk,reach:[T({r:[27,27,14],lean:.06}),T({r:[28,25,14],lean:.12,face:4})],got:[T({r:[24,36,14],face:0,lean:-.06,look:1})],glad:[T({r:[22,34,8],l:[-21,34,8],face:1,y:2,t:2})],tired:[T({r:[20,11,8],l:[-19,11,7],sq:.25,face:3})],up:[T({lean:-.2,r:[21,14,8],l:[-20,14,7],look:1})],bent:[T({sq:.3,lean:.1,r:[22,20,14],l:[-12,18,18]})],back:[T({back:1})]};
// the captain asleep (NAP), to be drawn small: node openjobs.js nap && python3 nap.py
s('nap','NAP',{w:92,h:52,ox:42,oy:44,yaw:-.06,pitch:.2,frames:[[0,0,0,.45,-.4,1],[1,0,0,.6,-.4,1]]});
const gown={stand:[T({}),T({blink:1,t:1})],walk:walk.map((P,i)=>{const q=[...P];q[20]=.04*Math.sin(i*.785);return q}),trip:[T({lean:.42,legs:[-.6,1],r:[27,30,12],l:[-24,32,8],face:0,cap:-.12,up:3,y:2}),T({lean:.95,legs:[-1,.6],r:[29,24,12],l:[-20,36,8],face:2,cap:-.3,up:9,y:4})],down:[T({lean:1.2,sq:.15,legs:[-.6,-.4],r:[27,12,12],l:[-20,30,10],face:2,y:9,up:90})],got:[T({r:[23,38,8],l:[-20,18,8],face:1,y:3,cap:.12})],glad:[T({r:[22,36,8],l:[-21,36,8],face:1,y:5,t:2,up:26}),T({r:[22,30,8],l:[-21,30,8],face:1,t:3,up:60})],read:[T({r:[14,20,18],l:[-12,20,18],look:0,cap:.05})]};
const flat=o=>{const frames=[],anims={};for(const k in o){anims[k]=[frames.length,o[k].length];frames.push(...o[k])}return{frames,anims}};
const tim=(name,def,set,o={})=>{J[name]={name,def:'#define FILM\n#define SMALL .76\n'+def,src:['timmy.glsl'],w:104,h:88,ox:52,oy:74,yaw:-.5,pitch:.16,near:200,...flat(set),...o}};
tim('tplain','',plain);tim('tgown','#define GOWN',gown);
module.exports=J;for(const [k,v] of[['pose',T],['walk',walk]])Object.defineProperty(J,k,{value:v});if(require.main===module)require('./bake.js')((process.argv[2]?process.argv[2].split(','):Object.keys(J)).map(k=>J[k])).catch(e=>{console.error(e.message);process.exit(1)});
