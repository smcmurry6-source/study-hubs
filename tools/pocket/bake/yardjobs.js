/* The jobs for yard.glsl and seasons.glsl: the same camera as the rooms (t3.js), the size each piece needs */
const Y=Math.PI/4,X=Math.PI/6,c=(name,def,w,h,ox,oy,o={})=>({name,def:'#define '+def,src:['clinic.glsl',...(o.file||['yard.glsl'])],w,h,ox,oy,yaw:Y,pitch:X,near:o.near||150,step:.8,neps:.6,aos:.55,frames:[[0]],...o});
const J={};
J.ground2=c('ground2','GROUND2',1240,890,540,240,{near:1100,z0:-900,z1:900,aos:.6});
J.pinet=c('pinet','PINET',56,72,28,60,{frames:[[0],[2.1]]});J.oak=c('oak','OAK',68,80,34,66,{step:.7,frames:[[1,0,1],[2.3,0,.86],[4.1,0,1.1]]});J.bare=c('bare','OAK',68,80,34,66,{step:.7,frames:[[1,1,1],[2.3,1,.86],[4.1,1,1.1]]});J.baresnow=c('baresnow','OAK',68,80,34,66,{step:.7,frames:[[1,2,1],[2.3,2,.86],[4.1,2,1.1]]});
J.bush=c('bush','BUSH',34,28,17,20,{step:.7,frames:[[0],[2.2]]});J.lamp2=c('lamp2','LAMP2',20,56,10,50);J.fence=c('fence','FENCE',56,52,6,18);J.sign=c('sign','SIGN',34,46,17,36);J.mailbox=c('mailbox','MAILBOX',20,28,10,22);
J.lighth=c('lighth','LIGHTH',64,112,32,90,{near:220});J.boat=c('boat','BOAT',48,64,24,46,{step:.7,frames:[0,1,2,3].flatMap(i=>[[i*1.571,0]]).concat([0,1,2,3].map(i=>[i*1.571,1])),anims:{fish:[0,4],sail:[4,4]}});
J.snowcap=c('snowcap','SNOWCAP',176,116,84,50,{near:260,z0:-150,z1:150,frames:[[0,1],[1,0],[2,0],[3,0]]});
/* what a season brings: seasons.glsl */
const v=(name,what,w,h,ox,oy,o={})=>{J[name]=c(name,'WHAT '+what,w,h,ox,oy,{file:['seasons.glsl'],near:90,...o});};
v('snowman',0,44,56,22,46);v('sled',1,40,30,20,20);v('ice',2,150,96,24,20,{near:200});v('drift',3,64,40,32,24);v('puddle',4,56,34,28,17);v('tulips',5,60,44,10,18);v('sunflowers',6,60,64,10,46);v('parasol',7,60,64,30,48);v('leafpile',8,46,34,23,22);v('pumpkins',9,44,34,22,22);v('leaves',10,72,42,36,21);v('daisies',11,72,42,36,21);
v('rack',12,30,48,15,40,{frames:[[0],[1],[2],[3]]});v('boots',13,24,20,12,13);v('heater',14,24,30,12,23);v('vase',15,18,26,9,22);v('brolly',16,34,30,17,20);v('fan',17,26,44,13,36,{frames:[0,1,2].map(i=>[i*.7])});v('pumpkin',18,16,18,8,13);v('flatcat',19,34,24,17,14,{src:['clinic.glsl','seasons.glsl'],frames:[[0],[1.57],[3.14],[4.71]]});v('bird',20,18,16,9,11,{frames:[[0,0],[1,0],[0,1],[1.6,1],[3.1,1]],anims:{peck:[0,2],fly:[2,3]},step:.6});v('petals',21,72,42,36,21);v('barrow',22,44,34,22,24);v('lantern',23,16,22,8,17);
v('stand',24,20,30,10,24);v('sash',25,40,40,10,30,{frames:[0,1,2].map(i=>[Math.sin(i*2.1)])});v('fire',26,34,30,12,18,{frames:[0,1,2,3,4,5].map(i=>[i*1.0472])});v('socks',27,40,40,20,34);
/* people as they come in off the street, dressed for the day: only walking and standing, since the coat comes off at the door */
const F=require('./frames.js');for(const [g,k] of[[1,'winter'],[3,'summer'],[4,'fall']])for(const [n,kid] of[['folk0'],['folk1'],['folk2'],['kid0',1],['kid1',1]]){const o=F[n],fr=[],an={};for(const a of['walkF','walkB','idleF','idleB']){an[a]=[fr.length,o[a].length];fr.push(...o[a]);}J[k+'_'+n]={name:k+'_'+n,def:`#define FOLK\n#define GARB ${g}${kid?'\n#define KID':''}`,src:['clinic.glsl'],yaw:Y,pitch:X,near:100,step:.8,neps:.6,aos:.55,w:46,h:kid?40:46,ox:23,oy:kid?32:38,frames:fr,anims:an};}
module.exports=J;
