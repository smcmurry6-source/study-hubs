const F=require('./frames.js'),t3=require('./t3.js');const flat=o=>{if(Array.isArray(o))return{frames:o};const frames=[],anims={};for(const k in o){anims[k]=[frames.length,o[k].length];frames.push(...o[k])}return{frames,anims}};
const J={};for(const k of['timA','timB','timC'])J[k]={name:k,src:['timmy.glsl'],w:124,h:100,ox:62,oy:86,yaw:-.5,pitch:.2,...flat(F[k])};
for(const k of['gerA','gerB','gerC'])J[k]={name:k,src:['eyes.glsl','germ.glsl'],w:196,h:140,ox:100,oy:126,yaw:.42,pitch:.2,...flat(F[k])};
J.gerS={name:'gerS',src:['eyes.glsl','germ.glsl'],def:'#define SMALL .6',w:120,h:90,ox:61,oy:80,yaw:.42,pitch:.2,neps:.6,aos:.5,...flat(F.gerS)};
for(const [i,k,w,h,ox,oy] of[[0,'camp',150,100,82,82],[1,'snail',136,92,64,80],[2,'picker',76,78,38,68],[3,'fairy',92,86,46,76],[4,'hopeful',84,80,44,70],[5,'box',96,74,48,60],[6,'debate',112,78,56,66]])J[k]={name:k,src:['props.glsl'],def:'#define WHO '+i,w,h,ox,oy,yaw:.3,pitch:.2,frames:F.quiet};
for(const [i,k] of[[7,'gumA'],[8,'gumB']])J[k]={name:k,src:['props.glsl'],def:'#define WHO '+i,w:40,h:42,ox:20,oy:35,yaw:-.7,pitch:.2,neps:.5,aos:.35,frames:F.quiet};
J.garland={name:'garland',src:['village.glsl'],def:'#define WHAT 0',w:190,h:40,ox:95,oy:4,yaw:0,pitch:.1,neps:.5,aos:.3,frames:[[0],[Math.PI/2],[Math.PI],[Math.PI*1.5]]};
J.mappic={name:'mappic',src:['village.glsl'],def:'#define WHAT 1',w:240,h:300,ox:120,oy:14,yaw:0,pitch:.06,near:120,step:.7,frames:[[0]]};
/* Enamel Heights' own */
for(const [i,k,w,h,ox,oy,yaw] of[[20,'ropes',116,84,58,72,.3],[21,'hopeful2',96,84,54,72,.3],[22,'box2',104,74,50,60,.3],[23,'yeti',120,100,62,86,.3],[24,'canary',104,94,50,80,.3]])J[k]={name:k,src:['props.glsl'],def:'#define WHO '+i,w,h,ox,oy,yaw,pitch:.2,frames:F.quiet};
for(const [i,k] of[[25,'snoA'],[26,'snoB']])J[k]={...J.gumA,name:k,def:'#define WHO '+i};
J.dot={name:'dot',src:['cast.glsl'],def:'#define WHO 1',w:84,h:90,ox:42,oy:52,yaw:-.28,pitch:.08,frames:F.dot};
J.marlo={name:'marlo',src:['cast.glsl'],def:'#define WHO 0',w:84,h:84,ox:42,oy:46,yaw:-.28,pitch:.08,frames:F.marlo};
J.patients={name:'patients',src:['patients.glsl'],w:84,h:92,ox:42,oy:52,yaw:-.28,pitch:.08,...flat(F.patients)};
J.baby={name:'baby',src:['eyes.glsl','germ.glsl'],def:'#define BABY',w:56,h:42,ox:28,oy:36,yaw:-.5,pitch:.2,neps:.5,aos:.25,frames:F.baby};
J.tools={name:'tools',def:'#define TOOLONLY',src:['timmy.glsl'],w:60,h:60,ox:20,oy:40,yaw:.3,pitch:.1,frames:F.tools};
J.plates={name:'plates',src:['plates.glsl'],w:44,h:36,ox:22,oy:18,yaw:.3,pitch:.2,frames:F.plates};
/* Gumwood's own cast: one size each, made to stand alone or beside others */
const own=(name,file,size,w,h,ox,oy,o={})=>{J[name]={name,src:['eyes.glsl',file+'.glsl',...(file==='germ'?[]:['size.glsl'])],def:(size?`#define SIZE ${size}\n`:'')+(o.def||''),w,h,ox,oy,yaw:o.yaw||.42,pitch:.2,neps:o.neps||.6,aos:o.aos||.55,...flat(F[name])}};
own('trep','trep',.84,124,116,70,106);own('fuso','fuso',.84,140,120,72,108);own('calculus','calculus',0,212,156,112,134);own('king','germ',0,200,150,102,126,{def:'#define KING',neps:.7,aos:.7});own('tanny','tanny',.82,124,90,70,80);
own('mutans','mutans',.8,132,108,64,98);own('lacto','lacto',.8,124,122,60,112);own('gremlin','gremlin',.84,140,100,72,92);own('whitespot','whitespot',.96,180,150,92,132);own('cavity','cavity',0,236,170,126,148,{neps:.7,aos:.7});
const baby=(name,file,size,o={})=>own(name,file,size,60,50,30,42,{yaw:-.5,neps:.5,aos:.25,...o});baby('trepling','trep',.34);baby('fusling','fuso',.34);baby('pebble','calculus',.26);baby('kinglet','germ',0,{def:'#define KING\n#define BABY'});baby('tanling','tanny',.34);
own('wisp','wisp',.86,136,120,74,108);own('faecalis','faecalis',.86,150,104,64,94);own('rafter','rafter',.62,104,78,54,64);own('fourthcanal','fourthcanal',0,190,136,100,118,{neps:.7});own('lodger','lodger',0,218,156,116,134,{neps:.7,aos:.7});
baby('wispling','wisp',.32);baby('faecling','faecalis',.34);baby('rowling','rafter',.36);baby('canalling','fourthcanal',.27);baby('lodgling','lodger',.26);
/* Bridgeworks' */
own('screw','screw',.84,132,112,66,102);own('overbite','overbite',.82,150,112,74,102);own('elastic','elastic',.84,150,130,76,120);own('dentures','dentures',0,214,150,108,132,{neps:.7,aos:.7});own('bruxa','bruxa',0,220,160,112,142,{neps:.7,aos:.7});
baby('screwling','screw',.33);baby('bitling','overbite',.31);baby('elastling','elastic',.31);baby('dentling','dentures',.25);baby('bruxling','bruxa',.25);
/* Papilla Meadows' */
own('candida','candida',.8,132,112,68,98);own('fever','fever',.8,140,124,74,108);own('lacework','lacework',.84,138,100,70,88);own('crater','crater',0,226,142,114,116,{neps:.7,aos:.7});own('shaggy','shaggy',0,228,178,116,158,{neps:.7,aos:.7});
baby('candling','candida',.33);baby('feverling','fever',.29);baby('laceling','lacework',.33);baby('craterling','crater',.24);baby('shagling','shaggy',.24);
/* Echo Caverns' */
own('echo','echo',.84,120,122,60,108);own('crack','crack',.84,128,96,64,84);own('crackh','crack',.7,100,84,52,70,{def:'#define HALF'});own('bats','bats',.86,176,124,88,108);own('nerve','nerve',.96,164,142,88,124,{neps:.7,aos:.6});own('wisdom','wisdom',0,176,150,128,132,{neps:.7,aos:.7});own('wparts','wisdom',0,160,136,38,118,{def:'#define PART',neps:.7,aos:.7});
baby('echoling','echo',.32);baby('crackling','crack',.36);baby('batling','bats',.3);baby('nerveling','nerve',.27);baby('wisling','wisdom',.28);
/* The Red Line's */
own('platelets','platelets',.84,132,122,66,108);own('mixup','mixup',.84,140,112,72,98);own('highlow','highlow',.8,128,146,64,132);own('gauge','gauge',0,204,168,102,152,{neps:.7,aos:.7});own('storm','storm',0,236,184,112,162,{neps:.7,aos:.7});own('car','storm',.64,88,66,44,56,{def:'#define CAR'});
baby('plateling','platelets',.33);baby('mixling','mixup',.33);baby('hiloling','highlow',.28);baby('gaugeling','gauge',.24);baby('stormling','storm',.42,{def:'#define CAR'});
baby('mutling','mutans',.32);baby('lactling','lacto',.3);baby('gremling','gremlin',.34);baby('chalkling','whitespot',.24);baby('cavling','cavity',.22);
/* The Night Fair's */
own('toffee','toffee',.84,176,112,110,98);own('ticket','ticket',.8,128,116,68,104);own('firsttooth','firsttooth',.86,132,102,66,90);own('mirrormaze','mirrormaze',.98,194,142,100,128,{neps:.7,aos:.6});own('ringmaster','ringmaster',.66,146,152,75,140,{neps:.7,aos:.7});J.ringmaster.src.splice(1,0,'sweet.glsl');
baby('toffling','toffee',.31);baby('tickling','ticket',.3);baby('toothling','firsttooth',.35);baby('mirrling','mirrormaze',.27);baby('sweetling','sweet',.5,{def:'#define SELF'});
/* who comes along with Timmy, one a small germ (a new region adds its three), and what each kit puts on his head: they turn and tip with him, so they're seen from where he is */
const pal=(name,file,def)=>{J[name]={name,src:['eyes.glsl',file+'.glsl',...(file==='germ'?[]:['size.glsl'])],def,w:48,h:44,ox:24,oy:36,yaw:-.5,pitch:.2,neps:.4,aos:.2,frames:F[name]}};
pal('palG','germ','#define BABY\n#define BABYK .185');pal('palT','trep','#define SIZE .25');pal('palF','fuso','#define SIZE .25');pal('palM','mutans','#define SIZE .25');pal('palL','lacto','#define SIZE .23');pal('palR','gremlin','#define SIZE .25');
pal('palW','wisp','#define SIZE .24');pal('palE','faecalis','#define SIZE .26');pal('palO','rafter','#define SIZE .27');pal('palS','screw','#define SIZE .24');pal('palB','overbite','#define SIZE .23');pal('palK','elastic','#define SIZE .22');pal('palC','candida','#define SIZE .24');pal('palV','fever','#define SIZE .22');pal('palY','lacework','#define SIZE .25');pal('palX','echo','#define SIZE .23');pal('palQ','crack','#define SIZE .27');pal('palH','bats','#define SIZE .22');pal('palP','platelets','#define SIZE .24');pal('palI','mixup','#define SIZE .24');pal('palN','highlow','#define SIZE .21');pal('palA','toffee','#define SIZE .22');pal('palD','ticket','#define SIZE .22');pal('palJ','firsttooth','#define SIZE .25');
J.hats={name:'hats',src:['hats.glsl'],w:52,h:44,ox:26,oy:32,yaw:-.5,pitch:.2,neps:.5,aos:.35,frames:F.hats};
J.pool={name:'pool',src:['raft.glsl'],def:'#define POOL',w:270,h:80,ox:135,oy:26,yaw:0,pitch:.2,near:260,frames:F.raft};
J.raft={name:'raft',src:['raft.glsl'],w:240,h:150,ox:110,oy:128,yaw:0,pitch:.2,near:260,frames:F.raft};
const e=(name,def,o)=>({name,def:'#define '+def,src:['env.glsl'],pitch:.2,near:260,step:.75,frames:[[0]],z0:-200,z1:120,...o});
J.ground=e('ground','GROUND',{w:760,h:200,ox:380,oy:76});J.far=e('far','FAR',{w:640,h:220,ox:320,oy:200,pitch:.08,near:420,z0:-260,z1:80});J.ceil=e('ceil','CEIL',{w:700,h:190,ox:350,oy:90,pitch:-.12});J.fore=e('fore','FORE',{w:760,h:110,ox:380,oy:70,pitch:.1});J.lamp=e('lamp','LAMP',{w:20,h:36,ox:10,oy:6,yaw:.3});
for(let i=0;i<4;i++)J['village'+i]=e('village'+i,'VILLAGE',{w:180,h:190,ox:360-180*i,oy:170});
/* Enamel Heights' own layers (enamel.glsl), as wide and as deep as Gumwood's */
const en=(name,def,o)=>({...e(name,def,o),src:['enamel.glsl']});
J.eground=en('eground','GROUND',{w:760,h:200,ox:380,oy:76});J.efar=en('efar','FAR',{w:640,h:220,ox:320,oy:200,pitch:.08,near:420,z0:-260,z1:80});J.eceil=en('eceil','CEIL',{w:700,h:130,ox:350,oy:44,pitch:-.12});J.efore=en('efore','FORE',{w:760,h:130,ox:380,oy:90,pitch:.1});
J.egarland={...J.garland,name:'egarland',src:['enamel.glsl'],def:'#define GARLAND'};J.emappic={...J.mappic,name:'emappic',src:['enamel.glsl'],def:'#define MAP',oy:50};
for(let i=0;i<4;i++)J['evillage'+i]=en('evillage'+i,'VILLAGE',{w:180,h:190,ox:360-180*i,oy:170});
/* The Canals' own layers (canals.glsl), and what floats there */
const ca=(name,def,o)=>({...e(name,def,o),src:['canals.glsl']});
J.cground=ca('cground','GROUND',{w:760,h:200,ox:380,oy:76});J.cfar=ca('cfar','FAR',{w:640,h:220,ox:320,oy:200,pitch:.08,near:420,z0:-260,z1:80});J.cceil=ca('cceil','CEIL',{w:700,h:158,ox:350,oy:44,pitch:-.12});J.cfore=ca('cfore','FORE',{w:760,h:130,ox:380,oy:90,pitch:.1});
J.cgarland={...J.garland,name:'cgarland',src:['canals.glsl'],def:'#define GARLAND',h:48};J.cmappic={...J.mappic,name:'cmappic',src:['canals.glsl'],def:'#define MAP',oy:50};
for(let i=0;i<4;i++)J['cvillage'+i]=ca('cvillage'+i,'VILLAGE',{w:180,h:190,ox:360-180*i,oy:170});
for(const [i,k,w,h,ox,oy,yaw] of[[27,'rowers',140,74,70,60,.25],[28,'hopeful3',96,84,54,72,.3],[29,'box3',112,76,56,60,.3],[30,'troll',124,108,66,94,.3],[31,'swan',124,100,62,84,.35]])J[k]={name:k,src:['props.glsl'],def:'#define WHO '+i,w,h,ox,oy,yaw,pitch:.2,frames:F.quiet};
for(const [i,k] of[[32,'canA'],[33,'canB']])J[k]={...J.gumA,name:k,def:'#define WHO '+i};
/* Bridgeworks' own layers (bridgeworks.glsl), and what runs along its cable */
const br=(name,def,o)=>({...e(name,def,o),src:['bridgeworks.glsl']});
J.bground=br('bground','GROUND',{w:760,h:200,ox:380,oy:76});J.bfar=br('bfar','FAR',{w:640,h:220,ox:320,oy:200,pitch:.08,near:420,z0:-260,z1:80});J.bceil=br('bceil','CEIL',{w:700,h:158,ox:350,oy:44,pitch:-.12});J.bfore=br('bfore','FORE',{w:760,h:130,ox:380,oy:90,pitch:.1});
J.bgarland={...J.garland,name:'bgarland',src:['bridgeworks.glsl'],def:'#define GARLAND',h:48};J.bmappic={...J.mappic,name:'bmappic',src:['bridgeworks.glsl'],def:'#define MAP',oy:50};
for(let i=0;i<4;i++)J['bvillage'+i]=br('bvillage'+i,'VILLAGE',{w:180,h:190,ox:360-180*i,oy:170});
J.cablecar={name:'cablecar',src:['bridgeworks.glsl'],def:'#define CAR',w:52,h:64,ox:26,oy:10,yaw:.3,pitch:.12,frames:F.raft};
for(const [i,k,w,h,ox,oy,yaw] of[[34,'seesaw',136,92,68,82,.25],[35,'hopeful4',96,90,52,78,.3],[36,'box4',92,116,46,98,.3],[37,'diver',112,94,62,82,.3],[38,'polisher',128,98,46,86,.2]])J[k]={name:k,src:['props.glsl'],def:'#define WHO '+i,w,h,ox,oy,yaw,pitch:.2,frames:F.quiet};
for(const [i,k] of[[39,'briA'],[40,'briB']])J[k]={...J.gumA,name:k,def:'#define WHO '+i};
/* Papilla Meadows' own layers (papilla.glsl), and the mushroom that grows on its field */
const pa=(name,def,o)=>({...e(name,def,o),src:['papilla.glsl']});
J.pground=pa('pground','GROUND',{w:760,h:200,ox:380,oy:76});J.pfar=pa('pfar','FAR',{w:640,h:220,ox:320,oy:200,pitch:.08,near:420,z0:-260,z1:80});J.pceil=pa('pceil','CEIL',{w:700,h:158,ox:350,oy:44,pitch:-.12});J.pfore=pa('pfore','FORE',{w:760,h:130,ox:380,oy:90,pitch:.1});
J.pgarland={...J.garland,name:'pgarland',src:['papilla.glsl'],def:'#define GARLAND',h:48};J.pmappic={...J.mappic,name:'pmappic',src:['papilla.glsl'],def:'#define MAP',oy:50};
for(let i=0;i<4;i++)J['pvillage'+i]=pa('pvillage'+i,'VILLAGE',{w:180,h:190,ox:360-180*i,oy:170});
J.sprout={name:'sprout',src:['papilla.glsl'],def:'#define SPROUT',w:46,h:48,ox:23,oy:40,yaw:-.3,pitch:.2,neps:.5,aos:.35,frames:F.sprout};
for(const [i,k,w,h,ox,oy,yaw] of[[41,'fence2',132,92,66,82,.25],[42,'hopeful5',100,90,50,78,.3],[43,'box5',118,84,56,68,.3],[44,'choir',136,72,68,60,.25],[45,'barber',120,84,62,72,.3]])J[k]={name:k,src:['props.glsl'],def:'#define WHO '+i,w,h,ox,oy,yaw,pitch:.2,frames:F.quiet};
for(const [i,k] of[[46,'papA'],[47,'papB']])J[k]={...J.gumA,name:k,def:'#define WHO '+i};
/* Echo Caverns' own layers (caverns.glsl) */
const xx=(name,def,o)=>({...e(name,def,o),src:['caverns.glsl']});
J.xground=xx('xground','GROUND',{w:760,h:200,ox:380,oy:76});J.xfar=xx('xfar','FAR',{w:640,h:220,ox:320,oy:200,pitch:.08,near:420,z0:-260,z1:80});J.xceil=xx('xceil','CEIL',{w:700,h:158,ox:350,oy:44,pitch:-.12});J.xfore=xx('xfore','FORE',{w:760,h:130,ox:380,oy:90,pitch:.1});
J.xgarland={...J.garland,name:'xgarland',src:['caverns.glsl'],def:'#define GARLAND',h:48};J.xmappic={...J.mappic,name:'xmappic',src:['caverns.glsl'],def:'#define MAP',oy:50};
for(let i=0;i<4;i++)J['xvillage'+i]=xx('xvillage'+i,'VILLAGE',{w:180,h:190,ox:360-180*i,oy:170});
for(const [i,k,w,h,ox,oy,yaw] of[[48,'cavern',136,84,68,72,.2],[49,'hopeful6',96,84,58,72,.3],[50,'box6',124,128,62,116,.25],[51,'optician',132,92,70,80,.2],[52,'jigsaw',128,88,66,76,.2]])J[k]={name:k,src:['props.glsl'],def:'#define WHO '+i,w,h,ox,oy,yaw,pitch:.2,frames:F.quiet};
for(const [i,k] of[[53,'cavA'],[54,'cavB']])J[k]={...J.gumA,name:k,def:'#define WHO '+i};
/* The Red Line. What goes by is 640 across, and joins up with itself */
const rr=(name,def,o)=>({...e(name,def,o),src:['redline.glsl']});
J.rground=rr('rground','GROUND',{w:760,h:172,ox:380,oy:98});J.rfar=rr('rfar','FAR',{w:640,h:190,ox:320,oy:166,pitch:.08,near:420,z0:-260,z1:80});J.rceil=rr('rceil','CEIL',{w:640,h:120,ox:320,oy:40,pitch:-.12});J.rfore=rr('rfore','FORE',{w:640,h:116,ox:320,oy:76,pitch:.1});J.rtrack=rr('rtrack','TRACK',{w:640,h:84,ox:320,oy:-52});
for(const [i,k] of[[0,'heart'],[1,'liver'],[2,'kidney']])for(let j=0;j<2;j++)J['r'+k+j]=rr('r'+k+j,'VILLAGE\n#define STOP '+i,{w:200,h:206,ox:200-200*j,oy:180});
J.rwheel=rr('rwheel','WHEEL',{w:28,h:28,ox:14,oy:14,pitch:.1,near:60,neps:.5,aos:.3,z0:-100,z1:100,frames:F.wheel});J.rcell=rr('rcell','CELL',{w:36,h:34,ox:20,oy:18,yaw:-.2,pitch:.1,near:60,neps:.5,aos:.3,z0:-100,z1:100,frames:F.cell});
for(const [i,k,w,h,ox,oy,yaw] of[[55,'window',124,94,62,84,.2],[56,'hopeful7',116,88,50,78,.3],[57,'box7',104,84,56,70,.3],[58,'pigeon',128,98,58,86,.25],[59,'inspector',108,90,56,78,.3]])J[k]={name:k,src:['props.glsl'],def:'#define WHO '+i,w,h,ox,oy,yaw,pitch:.2,frames:F.quiet};
for(const [i,k] of[[60,'redA'],[61,'redB']])J[k]={...J.gumA,name:k,def:'#define WHO '+i};
J.rgarland={...J.garland,name:'rgarland',src:['redline.glsl'],def:'#define GARLAND',h:48};J.rmappic={...J.mappic,name:'rmappic',src:['redline.glsl'],def:'#define MAP',oy:32};
/* The Night Fair's own layers (fair.glsl), and the big wheel, which is turned as it's drawn */
const fa=(name,def,o)=>({...e(name,def,o),src:['fair.glsl']}),near={near:60,neps:.5,aos:.4,z0:-100,z1:100};
J.fground=fa('fground','GROUND',{w:760,h:200,ox:380,oy:76});J.ffar=fa('ffar','FAR',{w:640,h:220,ox:320,oy:200,pitch:.08,near:420,z0:-260,z1:80});J.fceil=fa('fceil','CEIL',{w:700,h:158,ox:350,oy:44,pitch:-.12});J.ffore=fa('ffore','FORE',{w:760,h:130,ox:380,oy:90,pitch:.1});
for(let i=0;i<4;i++)J['fvillage'+i]=fa('fvillage'+i,'VILLAGE',{w:180,h:190,ox:360-180*i,oy:170});
J.fwheel=fa('fwheel','WHEEL',{w:130,h:130,ox:65,oy:65,pitch:0,...near});J.flegs=fa('flegs','LEGS',{w:96,h:106,ox:48,oy:6,pitch:.05,...near});J.fcar=fa('fcar','CAR',{w:24,h:28,ox:12,oy:8,yaw:-.3,pitch:.1,...near,frames:F.fcar});
J.fgarland={...J.garland,name:'fgarland',src:['fair.glsl'],def:'#define GARLAND',h:48};J.fmappic={...J.mappic,name:'fmappic',src:['fair.glsl'],def:'#define MAP',oy:50};
for(const [i,k,w,h,ox,oy,yaw] of[[62,'agree',116,84,58,72,.2],[63,'hopeful8',116,92,62,78,.3],[64,'box8',112,92,58,78,.3],[65,'rider',104,116,54,100,.35],[66,'teller',112,100,58,86,.25]])J[k]={name:k,src:['props.glsl'],def:'#define WHO '+i,w,h,ox,oy,yaw,pitch:.2,frames:F.quiet};
for(const [i,k] of[[67,'faiA'],[68,'faiB']])J[k]={...J.gumA,name:k,def:'#define WHO '+i};
J.captain={name:'captain',src:['cast.glsl'],def:'#define WHO 2',w:88,h:92,ox:44,oy:52,yaw:-.28,pitch:.08,frames:F.captain};
J.gus={...J.captain,name:'gus',def:'#define WHO 3',frames:F.gus};
J.nell={...J.captain,name:'nell',def:'#define WHO 6',frames:F.nell};
J.pip={...J.captain,name:'pip',def:'#define WHO 7',frames:F.pip};
J.quill={...J.captain,name:'quill',def:'#define WHO 5',frames:F.quill};
J.linwood={...J.captain,name:'linwood',def:'#define WHO 8',frames:F.linwood};
J.fern={...J.captain,name:'fern',def:'#define WHO 4',frames:F.fern};
J.gondola={name:'gondola',src:['canals.glsl'],def:'#define GONDOLA',w:130,h:60,ox:65,oy:44,yaw:.2,pitch:.2,frames:F.raft};
J.crew={name:'crew',src:['canals.glsl'],def:'#define BOAT',w:240,h:80,ox:120,oy:40,yaw:0,pitch:.2,near:260,frames:F.raft};J.crewb={name:'crewb',src:['canals.glsl'],def:'#define BOAT\n#define BACK',w:240,h:150,ox:120,oy:126,yaw:0,pitch:.2,near:260,frames:F.raft};
for(const k of['op','wait','steri','xray','pharm','opL','waitL','steriL','xrayL','pharmL','surg','libr','hygi','opr2','dlab','kidr','brkr','terr','gard','plot','wreck'])J[k]=t3[k];
const f=(name,def,o)=>({name,def:'#define '+def,src:['clinic.glsl'],yaw:Math.PI/4,pitch:Math.PI/6,near:100,step:.8,neps:.6,aos:.55,...o});
for(const k of['folk0','folk1','folk2'])J[k]=f(k,'FOLK',{w:42,h:44,ox:21,oy:36,...flat(F[k])});for(const k of['kid0','kid1'])J[k]=f(k,'FOLK\n#define KID',{w:36,h:38,ox:18,oy:30,...flat(F[k])});J.thanks=f('thanks','THANKS',{w:30,h:30,ox:15,oy:22,...flat(F.thanks)});J.keep=f('keep','KEEP',{w:34,h:36,ox:17,oy:27,...flat(F.keep)});J.award=f('award','AWARD',{w:34,h:36,ox:17,oy:27,...flat(F.award)});J.notice=f('notice','AWARD',{w:48,h:52,ox:24,oy:43,...flat(F.notice)});J.floss=f('floss','FLOSS',{w:36,h:38,ox:18,oy:29,...flat(F.floss)});J.cat=f('cat','CAT',{w:30,h:24,ox:15,oy:14,frames:F.cat});J.tims={...f('tims','SMALL .5',{w:52,h:48,ox:26,oy:40,...flat(F.tims)}),src:['timmy.glsl']};
Object.assign(J,require('./yardjobs.js'));
/* the second tough germ of each region, all in toughs.glsl; T is which */
[['gumboil',194,152,98,136],['groove',220,156,110,140],['brokenfile',220,182,116,166],['highspot',200,184,110,168],['blister',200,156,100,140],['drysocket',220,150,122,132],['clot',226,176,112,158],['jawbreaker',208,164,104,146]].forEach(([k,w,h,ox,oy],i)=>own(k,'toughs',0,w,h,ox,oy,{neps:.7,aos:.7,def:`#define T ${i+1}\n`}));
[['boilling',.24],['grooveling',.23],['fileling',.23],['spotling',.23],['blisterling',.25],['socketling',.27],['clotling',.23],['jawling',.24]].forEach(([k,s],i)=>baby(k,'toughs',s,{def:`#define T ${i+1}\n`}));
module.exports=J;if(require.main===module)require('./bake.js')(process.argv[2].split(',').map(k=>J[k]));
