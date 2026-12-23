from pix import *
import sys,io
ROOT=os.path.abspath(D+'/../../..')
# quantised channels, two stacked halves: top = material, shade, glow; bottom = normal x, normal y, depth
def q(v,n):return np.round(v.astype(float)/255*(n-1))/(n-1)*255
def join(names):
    ms=[load(n) for n in names];m=dict(ms[0][0]);A=np.concatenate([x[1] for x in ms],2);B=np.concatenate([x[2] for x in ms],2);m['w']=A.shape[2];return m,A,B
def pack(name,items,W,nq=20,bq=24):
    rec=[];meta={}
    for key,src,opt in items:
        m,A,B=join(src) if isinstance(src,list) else load(src);fr=[]
        for a,b in zip(A,B):
            a,b=clean(a,b,True,opt.get('gap',6));ys,xs=np.nonzero(a[...,0]);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;a=a[y0:y1,x0:x1];b=b[y0:y1,x0:x1];h=a[...,0]>0;nn=opt.get('nq',nq)
            t=np.zeros(a.shape[:2]+(3,));u=t.copy();t[...,0]=a[...,0]*4;g=q(a[...,1],bq);t[...,1]=np.where(a[...,1]==0,0,np.maximum(g,8));t[...,2]=q(a[...,2],8);u[...,0]=q(b[...,0],nn);u[...,1]=q(b[...,1],nn);u[...,2]=np.round(b[...,2]/opt.get('zq',2))*opt.get('zq',2);t[~h]=0;u[~h]=0
            r=[0,0,x1-x0,y1-y0,int(m['ox']-x0),int(m['oy']-y0)];fr.append(r);rec.append((r,t,u))
        meta[key]={'f':fr,'z':[m['z0'],m['z1']],**({'a':m['anims']} if m.get('anims') else {})}
    rec.sort(key=lambda r:-r[0][3]);x=y=sh=0
    for r,t,u in rec:
        if x+r[2]>W:x=0;y+=sh;sh=0
        r[:]=[int(v) for v in r];r[0],r[1]=int(x),int(y);x+=r[2];sh=max(sh,r[3])
    H=y+sh;im=np.zeros((H*2,W,3),np.uint8)
    for r,t,u in rec:im[r[1]:r[1]+r[3],r[0]:r[0]+r[2]]=t;im[H+r[1]:H+r[1]+r[3],r[0]:r[0]+r[2]]=u
    f=f'{ROOT}/hubs/boards/game/{name}.webp';Image.fromarray(im).save(f,lossless=True,quality=100,method=5);print(name,W,H*2,os.path.getsize(f)//1024,'KB');return {'w':W,'h':H,'s':meta}
def fight():return pack('pocket',[('timA','timA',{}),('timB','timB',{}),('timC','timC',{}),('gerA','gerA',{'nq':14}),('gerB','gerB',{'nq':14}),('gerC','gerC',{'nq':14}),('baby','baby',{}),('tools','tools',{}),('plates','plates',{}),('lamp','lamp',{}),('gerS','gerS',{'nq':12}),('camp','camp',{'nq':14}),('snail','snail',{'nq':14}),('picker','picker',{'nq':14})],1536)
def bg():return pack('burrow',[('ground','ground',{'gap':14,'nq':10}),('village',['village0','village1','village2','village3'],{'gap':14,'nq':10}),('far','far',{'gap':30,'nq':10}),('ceil','ceil',{'gap':14,'nq':10}),('fore','fore',{'gap':20,'nq':8})],760,bq=16)
def cl():return pack('clinic',[(k,k,{'gap':3,'nq':12,'zq':1}) for k in('yard','op','wait','steri','xray','pharm')]+[(k,k,{'gap':3}) for k in('folk0','folk1','folk2','tims','cat')],720,bq=18)
P={'pocket':fight,'burrow':bg,'clinic':cl}
if __name__=='__main__':
    if len(sys.argv)>1:json.dump(P[sys.argv[1]](),open(f'{D}/out/{sys.argv[1]}.meta','w'))
    else:
        o={k:json.load(open(f'{D}/out/{k}.meta')) for k in P};ex=json.loads(subprocess.check_output(['node','-e',f'const m=require("{D}/mats.js");const r=[];for(let i=0;i<80;i++)r.push((m.RAMPS[i]||[]).map(c=>c.slice(1)).join(""));const id={{}};for(const k in m)if(k!="RAMPS")id[k]=m[k];console.log(JSON.stringify([r,id]))']))
        open(f'{ROOT}/src/boards/pocket/world/atlas.js','w').write('/* Built by the sprite baker (tools/pocket/bake/pack.py): where every frame sits in the three sheets, and the color ramps. */\nmodule.exports = '+json.dumps({'sheets':o,'ramps':ex[0],'mat':ex[1]},separators=(',',':'))+';\n')
