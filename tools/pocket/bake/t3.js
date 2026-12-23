const Y=Math.PI/4,X=Math.PI/6;const c=(name,def,o)=>({name,def:'#define '+def,src:['clinic.glsl'],yaw:Y,pitch:X,near:420,step:.8,neps:.6,aos:.55,frames:[[0]],z0:-300,z1:340,...o});
// every room is baked in the same world frame, shifted to its own cell
const room=(n,d)=>c(n,d,{w:128,h:136,ox:62,oy:62});
const J={op:room('op','OPR'),wait:room('wait','WAIT'),steri:room('steri','STERI'),xray:room('xray','XRAY'),pharm:room('pharm','PHARM'),yard:c('yard','YARD',{w:720,h:450,ox:290,oy:160}),
 folk:c('folk_t','FOLK',{w:36,h:44,ox:18,oy:36,near:80,frames:[[1.57,0,0,0],[1.57,0,1,1],[0,1,0,2],[0,2,0,1],[0,3,0,0]]}),cat:c('cat_t','CAT',{w:28,h:20,ox:14,oy:12,near:60}),
 tims:{...c('tims_t','SMALL .5',{w:52,h:48,ox:26,oy:40,near:120}),src:['timmy.glsl'],frames:[0,1].map(b=>[0,0,b?1:0,b?-.6:0,20,14,8,0,-1,-20,14,6,0,0,0,0,0,0,b])}};
module.exports=J;if(require.main===module)require('./bake.js')(process.argv[2].split(',').map(k=>J[k]));
