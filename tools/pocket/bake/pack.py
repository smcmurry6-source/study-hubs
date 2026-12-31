from pix import *
import sys,io,decorpaper
ROOT=os.path.abspath(D+'/../../..')
# A sheet is two pictures. <name>.webp: material, shade and glow, exact, a pixel each. <name>-shape.webp: surface direction x and y and depth, side by side
# in gray at half the size, squeezed like a photo: the light falls the same to the eye and it's a quarter of the weight
def q(v,n):return np.round(v.astype(float)/255*(n-1))/(n-1)*255
def join(names):
    ms=[load(n) for n in names];m=dict(ms[0][0]);A=np.concatenate([x[1] for x in ms],2);B=np.concatenate([x[2] for x in ms],2);m['w']=A.shape[2];return m,A,B
# past a sprite's edge its shape carries on, so squeezing and halving never pull the edge toward nothing
def spill(p,h,n=12):
    p=p.astype(float);k=h.copy();p[~k]=0
    for _ in range(n):
        s=np.zeros_like(p);c=np.zeros(p.shape)
        for d in((0,1),(0,-1),(1,0),(-1,0)):s+=np.roll(p*k,d,(0,1));c+=np.roll(k,d,(0,1))
        new=~k&(c>0);p[new]=s[new]/c[new];k|=new
    p[~k]=128;return p
# dx: how far to the right of its own middle it's drawn, for what's longer behind than in front
def pack(name,items,W,bq=24,Q=80,old=None):
    rec=[];meta={}
    for key,src,opt in items:
        m,A,B=src if isinstance(src,tuple) else join(src) if isinstance(src,list) else load(src);fr=[]
        if 'only' in opt:A,B=A[opt['only']],B[opt['only']];m.pop('anims',None)
        for a,b in zip(A,B):
            if not opt.get('flat'):a,b=clean(a,b,True,opt.get('gap',6))
            ys,xs=np.nonzero(a[...,0]);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;a=a[y0:y1,x0:x1];b=b[y0:y1,x0:x1];h=a[...,0]>0
            t=np.zeros(a.shape[:2]+(3,));t[...,0]=a[...,0]*4;g=q(a[...,1],opt.get('bq',bq));t[...,1]=np.where(a[...,1]==0,0,np.maximum(g,8));t[...,2]=q(a[...,2],8);t[~h]=0
            r=[0,0,x1-x0,y1-y0,int(m['ox']-x0-opt.get('dx',0)),int(m['oy']-y0)];fr.append(r);rec.append((r,t,b[...,:3]))
        meta[key]={'f':fr,'z':[m['z0'],m['z1']],**({'a':m['anims']} if m.get('anims') else {})}
    return lay(name,rec,meta,W,Q,old)
def lay(name,rec,meta,W,Q,old=None):
    y0=old['h'] if old else 0
    rec.sort(key=lambda r:-r[0][3]);x=sh=0;y=y0;up=lambda v:v+2+v%2   # two pixels between sprites, and every one on an even pixel
    for r,t,u in rec:
        if x+r[2]>W:x=0;y+=sh;sh=0
        r[:]=[int(v) for v in r];r[0],r[1]=int(x),int(y);x+=up(r[2]);sh=max(sh,up(r[3]))
    H=y+sh;im=np.zeros((H,W,3),np.uint8);sp=np.zeros((H,W,3));f=f'{ROOT}/hubs/boards/game/{name}'
    for r,t,u in rec:im[r[1]:r[1]+r[3],r[0]:r[0]+r[2]]=t;sp[r[1]:r[1]+r[3],r[0]:r[0]+r[2]]=u
    h=im[...,0]>0;half=np.concatenate([spill(sp[...,i],h).reshape(H//2,2,W//2,2).mean((1,3)) for i in range(3)],1).round().clip(0,255).astype(np.uint8)
    if old:im[:y0]=np.array(Image.open(f+'.webp').convert('RGB'));half[:y0//2]=np.array(Image.open(f+'-shape.webp').convert('L'))
    Image.fromarray(im).save(f+'.webp',lossless=True,quality=100,method=5);Image.fromarray(np.stack([half]*3,-1)).save(f+'-shape.webp',quality=Q,method=6)
    print(name,W,H,*(os.path.getsize(f+e)//1024 for e in('.webp','-shape.webp')),'KB');return {'w':W,'h':H,'s':{**(old['s'] if old else {}),**meta}}
# more on a sheet that's made already, in rows under what's there, so what's there needn't be drawn again. once: these are in the sheet's own list below as well, for the day it's packed whole
def grow(name,items,old,bq,Q):
    if items[0][0] in old['s']:sys.exit(name+' has these: put its two pictures and its json back as they were (git checkout), then grow it')
    return pack(name,items,old['w'],bq,Q,old)
# the second tough germ of each region and the small thing it turns into (toughs.glsl)
TOUGH={'gumwood':('gumboil','boilling',9),'enamel':('groove','grooveling',9),'canals':('brokenfile','fileling',9),'bridgeworks':('highspot','spotling',9),'papilla':('blister','blisterling',7),'echo':('drysocket','socketling',9),'redline':('clot','clotling',7),'fair':('jawbreaker','jawling',7)}
def tough(k):big,small,bq=TOUGH[k];return [(big,big,{'bq':bq}),(small,small,{})]
def fight():return pack('pocket',[('timA','timA',{}),('timB','timB',{}),('timC','timC',{}),('gerA','gerA',{}),('gerB','gerB',{}),('gerC','gerC',{}),('baby','baby',{}),('tools','tools',{}),('plates','plates',{}),('lamp','lamp',{}),('gerS','gerS',{}),('camp','camp',{}),('snail','snail',{}),('picker','picker',{})]+[(k,k,{'gap':3}) for k in('palG','palT','palF','palM','palL','palR','palW','palE','palO','palS','palB','palK','palC','palV','palY','palX','palQ','palH','palP','palI','palN','palA','palD','palJ','hats')],1536)
def bg():return pack('burrow',[('ground','ground',{'gap':14}),('village',['village0','village1','village2','village3'],{'gap':14}),('far','far',{'gap':30}),('ceil','ceil',{'gap':14}),('fore','fore',{'gap':20})],760,bq=16)
def gumwood():return pack('gumwood',[(k,k,{}) for k in('trep','fuso','calculus','king','tanny')]+[(k,k,{}) for k in('trepling','fusling','pebble','kinglet','tanling')]+[(k,k,{}) for k in('raft','pool','fairy','hopeful','box','debate','gumA','gumB','garland','marlo')]+[('mappic','mappic',{'gap':14}),('q_gum','q_gum',{'gap':8})]+tough('gumwood'),1536,bq=14,Q=68)
# q_...: the picture past Depth 6 (quietjobs.js), one to a region
# Enamel Heights: its layers (enamel.glsl), its cast and its people on one sheet
def enamel():return pack('enamel',[('eground','eground',{'gap':14,'bq':16}),('evillage',['evillage0','evillage1','evillage2','evillage3'],{'gap':14,'bq':16}),('efar','efar',{'gap':30,'bq':16}),('eceil','eceil',{'gap':14}),('efore','efore',{'gap':20})]+[(k,k,{}) for k in('mutans','lacto','gremlin')]+[(k,k,{'bq':9}) for k in('whitespot','cavity')]+[(k,k,{}) for k in('mutling','lactling','gremling','chalkling','cavling')]+[(k,k,{}) for k in('ropes','hopeful2','box2','yeti','canary','snoA','snoB','egarland','dot')]+[('emappic','emappic',{'gap':14}),('q_ena','q_ena',{'gap':8})]+tough('enamel'),1536,bq=14,Q=66)
def canals():return pack('canals',[('cground','cground',{'gap':14,'bq':16}),('cvillage',['cvillage0','cvillage1','cvillage2','cvillage3'],{'gap':14,'bq':16}),('cfar','cfar',{'gap':30,'bq':16}),('cceil','cceil',{'gap':14}),('cfore','cfore',{'gap':20})]+[(k,k,{}) for k in('wisp','faecalis','rafter')]+[(k,k,{'bq':9}) for k in('fourthcanal','lodger')]+[(k,k,{}) for k in('wispling','faecling','rowling','canalling','lodgling')]+[(k,k,{}) for k in('rowers','hopeful3','box3','troll','swan','canA','canB','cgarland','captain','gondola','crew','crewb')]+[('cmappic','cmappic',{'gap':14}),('q_can','q_can',{'gap':8})]+tough('canals'),1536,bq=14,Q=66)
def bridgeworks():return pack('bridgeworks',[('bground','bground',{'gap':14,'bq':16}),('bvillage',['bvillage0','bvillage1','bvillage2','bvillage3'],{'gap':14,'bq':16}),('bfar','bfar',{'gap':30,'bq':16}),('bceil','bceil',{'gap':14}),('bfore','bfore',{'gap':20})]+[(k,k,{}) for k in('screw','overbite','elastic')]+[(k,k,{'bq':9}) for k in('dentures','bruxa')]+[(k,k,{}) for k in('screwling','bitling','elastling','dentling','bruxling')]+[(k,k,{}) for k in('seesaw','hopeful4','box4','diver','polisher','briA','briB','bgarland','gus','cablecar')]+[('bmappic','bmappic',{'gap':14}),('q_bri','q_bri',{'gap':8})]+tough('bridgeworks'),1536,bq=14,Q=66)
def papilla():return pack('papilla',[('pground','pground',{'gap':14,'bq':11}),('pvillage',['pvillage0','pvillage1','pvillage2','pvillage3'],{'gap':14,'bq':11}),('pfar','pfar',{'gap':30,'bq':11}),('pceil','pceil',{'gap':14}),('pfore','pfore',{'gap':20})]+[(k,k,{}) for k in('candida','fever','lacework')]+[(k,k,{'bq':7}) for k in('crater','shaggy')]+[(k,k,{}) for k in('candling','feverling','laceling','craterling','shagling')]+[(k,k,{}) for k in('fence2','hopeful5','box5','choir','barber','papA','papB','pgarland','fern','sprout')]+[('pmappic','pmappic',{'gap':14}),('q_pap','q_pap',{'gap':8})]+tough('papilla'),1536,bq=10,Q=52)
def echo():return pack('echo',[('xground','xground',{'gap':14,'bq':16}),('xvillage',['xvillage0','xvillage1','xvillage2','xvillage3'],{'gap':14,'bq':16}),('xfar','xfar',{'gap':30,'bq':16}),('xceil','xceil',{'gap':14}),('xfore','xfore',{'gap':20})]+[(k,k,{}) for k in('echo','crack','crackh','bats')]+[('nerve','nerve',{'bq':9})]+[(k,k,{'bq':9,'dx':30}) for k in('wisdom','wparts')]+[(k,k,{}) for k in('echoling','crackling','batling','nerveling','wisling')]+[(k,k,{}) for k in('cavern','hopeful6','box6','optician','jigsaw','cavA','cavB','xgarland','quill')]+[('xmappic','xmappic',{'gap':14}),('q_ech','q_ech',{'gap':8})]+tough('echo'),1536,bq=14,Q=66)
def cl():return pack('clinic',[(k,k,{'gap':3}) for k in('op','wait','plot')]+[(k,k,{'gap':3}) for k in('folk0','folk1','folk2','tims','cat','fire')],1024,bq=18)
# the rooms you buy, each at its three levels (the first two rooms' second and third), and what comes off those two when they're put right (rooms.glsl)
def rooms():return pack('rooms',[(k,j,{'gap':3}) for k,j in[('opx','opL'),('waitx','waitL')]+[(k,k+'L') for k in('steri','xray','pharm')]+[(k,k) for k in('surg','libr','hygi','opr2','dlab','kidr','brkr','terr','gard','wreck')]],1024,bq=14,Q=66)
# outdoors, and what each season brings (yard.glsl, seasons.glsl): the yard is always there, and one season with it. out0 to outk1: people dressed for it
def yard():return pack('yard',[('lawn','ground2',{'gap':3,'bq':14})]+[(k,k,{'gap':3}) for k in('pinet','oak','bare','bush','lamp2','fence','sign','mailbox','lighth','boat','brolly','bird')],1240,bq=16,Q=62)
def season(name,rack,*own):return pack(name,[(k,k,{'gap':3}) for k in own]+[('rack','rack',{'gap':3,'only':[rack]})]+([] if name=='spring' else [('out'+k,f'{name}_{n}',{'gap':3}) for k,n in(('0','folk0'),('1','folk1'),('2','folk2'),('k0','kid0'),('k1','kid1'))]),512,bq=16,Q=74)
def winter():return season('winter',0,'baresnow','snowcap','snowman','sled','ice','drift','leaves','boots','heater','socks','lantern')
def spring():return season('spring',1,'drift','puddle','tulips','daisies','petals','vase','stand','sash')
def summer():return season('summer',2,'tulips','sunflowers','parasol','daisies','petals','fan','flatcat','vase')
def fall():return season('fall',3,'leaves','leafpile','pumpkins','barrow','pumpkin','daisies','lantern')
def people():return pack('people',[('patients','patients',{})]+[(k,k,{'gap':3}) for k in('kid0','kid1','thanks','keep','floss','award','notice','sweetd')],1024,bq=16,Q=72)
# what the practice is decorated with (decor/): a sheet that isn't in atlas.js. tools/build-boards.js puts where its pictures are in game/decor.json, with what each costs
def decor():
    d=json.loads(subprocess.check_output(['node','-e',f'console.log(JSON.stringify(require("{ROOT}/src/boards/pocket/data/decor.js")))']))
    flat=lambda k,t:(lambda a,b:({'ox':0,'oy':0,'z0':-70,'z1':70},a[None],b[None]))(*decorpaper.picture(k,t[3],t[4]))
    return pack('decor',[('d_'+t[0],'d_'+t[0],{'gap':8}) for s in d.values() for t in s['things']]+[('d_'+s[k][0],flat(k,s[k]),{'flat':1,'bq':24}) for s in d.values() for k in('paper','floor')],1024,bq=16,Q=66)
# the opening, for whoever watches it: like the decorations, a sheet that isn't in atlas.js (openjobs.js)
def opening():return pack('opening',[(k,k,{'gap':g}) for k,g in(('hall',14),('inside',14),('ferry',8),('sea',30),('harbor',14),('front',10),('street',14),('cobbles',30),('grad',6),('capfly',6),('dean',6),('juno',6),('letter',6),('fdoor',6),('bits',6),('hlamp',6),('jar',4),('catside',5),('tplain',6),('tgown',6))],1024,bq=14,Q=66)
# DP-16. The Red Line's tunnel, roof, wires and track are each 640 wide and join up with themselves (world/redline.js draws each twice, for ever)
def redline():return pack('redline',[('rground','rground',{'gap':14,'bq':14}),('rfar','rfar',{'gap':30,'bq':16}),('rceil','rceil',{'gap':14}),('rfore','rfore',{'gap':20}),('rtrack','rtrack',{'gap':14})]+[(k,[k+'0',k+'1'],{'gap':14,'bq':15}) for k in('rheart','rliver','rkidney')]+[(k,k,{}) for k in('platelets','mixup')]+[(k,k,{'bq':9}) for k in('highlow',)]+[('gauge','gauge',{'bq':7}),('storm','storm',{'bq':7,'dx':30}),('car','car',{'bq':8,'dx':20})]+[(k,k,{}) for k in('plateling','mixling','hiloling','gaugeling','stormling','window','hopeful7','box7','pigeon','inspector','redA','redB','rwheel','rcell','rgarland','nell')]+[('rmappic','rmappic',{'gap':14}),('q_red','q_red',{'gap':8})]+tough('redline'),1536,bq=12,Q=56)
def fair():return pack('fair',[('fground','fground',{'gap':14,'bq':12}),('ffar','ffar',{'gap':30,'bq':14}),('fceil','fceil',{'gap':14}),('ffore','ffore',{'gap':20}),('fvillage',['fvillage0','fvillage1','fvillage2','fvillage3'],{'gap':14,'bq':14})]+[(k,k,{'bq':10}) for k in('toffee','ticket','firsttooth')]+[(k,k,{'bq':7}) for k in('mirrormaze','ringmaster')]+[(k,k,{}) for k in('toffling','tickling','toothling','mirrling','sweetling','fwheel','flegs','fcar','agree','hopeful8','box8','rider','teller','faiA','faiB','fgarland','pip')]+[('fmappic','fmappic',{'gap':14}),('q_fai','q_fai',{'gap':8})]+tough('fair'),1536,bq=12,Q=56)
# the finale (DP-18): both sides of the street, who lives across it, his attic, the front desk and the bakery (finjobs.js)
def finale():return pack('finale',[(k,k,{'gap':g,'bq':14}) for k,g in(('lobby',14),('attic',14),('bakery',14),('house',10),('housesnow',6),('prac',10),('pracsnow',6))]+[(k,k,{}) for k in('hdoor','pdoor','armchair','catwalk','catin','fbits','oldletter','mat','abe','coat','rosaside','maggie','tlamp','linwood')]
    # DP-18b: the eight places Dr. Linwood modeled, the dust on them, who comes up out of it, and the way home
    +[(k,k,{'gap':3}) for k in('lgum','lcliffs','llost','lcanal','lwater','lwharf','lmeadow','lcave','lstation','lfair')]+[(k,k,{}) for k in('ldrift','lcalc','lbruxa','lwise','sweets','lcosy','recl','palm','sbench')]+[('oper','oper',{'gap':14,'bq':14})]+[('r'+k,'r'+k,{}) for k in('marlo','dot','juno','gus','fern','quill','nell','pip')],1536,bq=12,Q=60)
# films 4 and 5 (DP-18c), up together with the finale's: it takes the season's place in the renderer while they're on
def every():return pack('every',[(k,k,{}) for k in('coatp','gust','gusf','rosain','abeg','maggieb','maggiec','bclock','band','spin','ebits','mwrite','stool','tlampe','glantern','gnote','ladr','gtrepling','gfusling','gpebble','gkinglet','gtanling','list','hope')]+[('row','row',{'gap':10})],1024,bq=12,Q=62)
# the first three are always loaded, in this order; the rest have a place in the renderer each kind takes turns in (world/engine.js PLACE)
P={'pocket':fight,'burrow':bg,'clinic':cl,'rooms':rooms,'gumwood':gumwood,'people':people,'yard':yard,'winter':winter,'spring':spring,'summer':summer,'fall':fall}
# every region after Gumwood is a sheet of its own that isn't in atlas.js either: its frames go with its script (src/boards/pocket/regions/<id>.js)
REGIONS={'enamel':enamel,'canals':canals,'bridgeworks':bridgeworks,'papilla':papilla,'echo':echo,'redline':redline,'fair':fair,'finale':finale,'every':every}
if __name__=='__main__':
    if sys.argv[1:]==['decor']:open(ROOT+'/src/boards/pocket/world/decor.json','w').write(json.dumps(decor(),separators=(',',':')).replace('},"d_','},\n"d_')+'\n')
    elif sys.argv[1:]==['opening']:open(ROOT+'/src/boards/pocket/world/opening.json','w').write(json.dumps(opening(),separators=(',',':')).replace('},"','},\n"')+'\n')
    elif sys.argv[1:2]==['grow']:
        k,bq,Q=sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);f=f'{D}/out/gumwood.meta' if k=='gumwood' else ROOT+f'/src/boards/pocket/regions/{k}.json';new=grow(k,tough(k),json.load(open(f)),bq,Q);open(f,'w').write(json.dumps(new) if k=='gumwood' else json.dumps(new,separators=(',',':')).replace('},"','},\n"')+'\n')
    elif len(sys.argv)>1 and sys.argv[1] in REGIONS:open(ROOT+f'/src/boards/pocket/regions/{sys.argv[1]}.json','w').write(json.dumps(REGIONS[sys.argv[1]](),separators=(',',':')).replace('},"','},\n"')+'\n')
    elif len(sys.argv)>1:json.dump(P[sys.argv[1]](),open(f'{D}/out/{sys.argv[1]}.meta','w'))
    else:
        o={k:json.load(open(f'{D}/out/{k}.meta')) for k in P};ex=json.loads(subprocess.check_output(['node','-e',f'const m=require("{D}/mats.js");const r=[];for(let i=0;i<128;i++)r.push((m.RAMPS[i]||[]).map(c=>c.slice(1)).join(""));const id={{}};for(const k in m)if(k!="RAMPS")id[k]=m[k];console.log(JSON.stringify([r,id]))']))
        open(f'{ROOT}/src/boards/pocket/world/atlas.js','w').write('/* Built by the sprite baker (tools/pocket/bake/pack.py): where every frame sits in the sheets, and the color ramps. */\nmodule.exports = '+json.dumps({'sheets':o,'ramps':ex[0],'mat':ex[1]},separators=(',',':'))+';\n')
