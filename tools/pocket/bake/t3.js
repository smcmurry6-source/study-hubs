const Y=Math.PI/4,X=Math.PI/6;const c=(name,def,o)=>({name,def:'#define '+def,src:['clinic.glsl'],yaw:Y,pitch:X,near:420,step:.8,neps:.6,aos:.55,frames:[[0]],z0:-300,z1:340,...o});
// every room is baked in the same world frame, shifted to its own cell
const room=(n,d,o)=>c(n,d,{w:128,h:136,ox:62,oy:62,...o});
// levels: the same frame three times, so what doesn't change between them weighs nothing in the sheet (rooms.glsl)
const lv=(k,d,o={})=>room(k,d+(o.more?'\n#define MORE\n#define model base1':''),{src:['clinic.glsl','rooms.glsl'],frames:o.more===2?[[2],[3]]:[[1],[2],[3]]});
const J={op:room('op','OPR'),wait:room('wait','WAIT'),steri:room('steri','STERI'),xray:room('xray','XRAY'),pharm:room('pharm','PHARM'),
 folk:c('folk_t','FOLK',{w:36,h:44,ox:18,oy:36,near:80,frames:[[1.57,0,0,0],[1.57,0,1,1],[0,1,0,2],[0,2,0,1],[0,3,0,0]]}),cat:c('cat_t','CAT',{w:28,h:20,ox:14,oy:12,near:60}),
 tims:{...c('tims_t','SMALL .5',{w:52,h:48,ox:26,oy:40,near:120}),src:['timmy.glsl'],frames:[0,1].map(b=>[0,0,b?1:0,b?-.6:0,20,14,8,0,-1,-20,14,6,0,0,0,0,0,0,b])}};
for(const [k,d,more] of[['opL','OPR',2],['waitL','WAIT',2],['steriL','STERI',1],['xrayL','XRAY',1],['pharmL','PHARM',1],['surg','SURG'],['libr','LIBR'],['hygi','HYGI'],['opr2','OPR2'],['dlab','DLAB'],['kidr','KIDR'],['brkr','BRKR'],['terr','TERR'],['gard','GARD']])J[k]=lv(k,d,{more});
J.ruins=room('ruins','RUIN',{src:['clinic.glsl','rooms.glsl'],frames:[[0,0],[0,1],[0,2],[1,3],[1,4],[1,5],[2,1],[3,1]]});
J.wreck=room('wreck','WRECK',{src:['clinic.glsl','rooms.glsl'],frames:[0,1].flatMap(r=>[0,1,2,3,4].map(l=>[r,l]))});
module.exports=J;if(require.main===module)require('./bake.js')(process.argv[2].split(',').map(k=>J[k]));
