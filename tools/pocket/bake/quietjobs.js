/* The eight pictures past Depth 6 (quiet.glsl). Each goes on its own region's sheet (pack.py) */
const J={},PI=Math.PI,n=(k,f)=>Array.from({length:k},(_,i)=>f(i));
const q=(name,def,w,h,ox,oy,frames,o={})=>{J[name]={name,def:'#define HANDS\n#define '+def,src:o.src||['sweet.glsl','finale.glsl','quiet.glsl'],w,h,ox,oy,yaw:0,pitch:.14,near:200,step:.7,neps:.6,aos:.55,z0:-100,z1:100,...o,frames}};
q('q_gum','Q_GUM',142,116,54,106,n(4,i=>[i,i*1.57,i>1?1:0]));
q('q_ena','Q_ENA',190,96,95,72,[[0]],{pitch:.42});
q('q_can','Q_CAN',130,86,65,58,n(12,i=>[i*PI/6,i*PI/3]),{pitch:.3});
/* 0 time 1 squash 2 mouth 3 lid 4 brow 5 6 arms 7 lean 8 9 where it looks */
const el=o=>[o.t||0,0,o.mo||0,o.lid||.05,.0,-.1,-.2,0,-.5,o.ly||0,0,0,0,o.t||0,o.him||0,o.sip||0];
q('q_bri','Q_BRI\n#define SLIMY',146,118,70,106,[el({}),el({t:1.6,him:1}),el({t:3,mo:.5}),el({t:4.6,sip:1,lid:.5})],{src:['eyes.glsl','sweet.glsl','elastic.glsl','finale.glsl','quiet.glsl']});
q('q_ech','Q_ECH',138,104,66,90,[[-1,0,0],[1,.3,0],[-.6,.6,0],[1,1,1]],{});
q('q_red','Q_RED',130,102,69,94,[[0,0],[1.57,0],[3.1,0],[4.7,0]]);
q('q_fai','Q_FAI',190,98,95,88,[[0,0],[1,0],[2,1],[3,0]]);
q('q_pap','Q_PAP',170,92,84,80,[[-1,0,0],[0,1.6,.5],[1,3,1]]);
module.exports=J;if(require.main===module)require('./bake.js')((process.argv[2]?process.argv[2].split(','):Object.keys(J)).map(k=>J[k])).catch(e=>{console.error(e.message);process.exit(1)});
