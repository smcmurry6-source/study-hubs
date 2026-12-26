import json,zlib,numpy as np,subprocess,os
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__))
RAMPS=json.loads(subprocess.check_output(['node','-e',f'console.log(JSON.stringify(require("{D}/mats.js").RAMPS))']))
LUT=np.zeros((128,8,3));
for k,v in RAMPS.items():LUT[int(k)]=[[int(c[i:i+2],16)/255 for i in(1,3,5)] for c in v]
def load(name):
    m=json.load(open(f'{D}/out/{name}.json'));b=np.frombuffer(zlib.decompress(open(f'{D}/out/{name}.raw','rb').read()),np.uint8);n,h,w=m['n'],m['h'],m['w'];b=b.reshape(2,n,h,w,4)[:,:,::-1].copy();return m,b[0],b[1]
def clean(a,b,line=True,gap=6):
    """selective outline: empty pixels touching the sprite take the neighbour's darkest shade; depth steps inside get a dark seam"""
    a=a.copy();b=b.copy();id=a[...,0].astype(int);z=b[...,2].astype(int);H,W=id.shape
    P=np.pad(id,1);Z=np.pad(z,1)
    if line:
        seam=np.zeros((H,W),bool)
        for dy,dx in((0,1),(0,-1),(1,0),(-1,0)):
            ni=P[1+dy:H+1+dy,1+dx:W+1+dx];nz=Z[1+dy:H+1+dy,1+dx:W+1+dx];seam|=(id>0)&(ni>0)&(nz-z>gap)
        a[...,1]=np.where(seam,np.maximum(1,a[...,1].astype(int)-62),a[...,1])
        e=id==0
        for dy,dx in((1,0),(0,1),(0,-1),(-1,0)):
            ni=P[1+dy:H+1+dy,1+dx:W+1+dx];nz=Z[1+dy:H+1+dy,1+dx:W+1+dx];t=e&(ni>0)&(a[...,0]==0);a[t,0]=ni[t];a[t,1]=0;a[t,2]=0;b[t,2]=nz[t]
    return a,b
BAY=(np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])+.5)/16-.5
def light(a,b,lights,amb=.34,sky=.16,dith=.18,z0=-100,z1=100,ox=0,oy=0,fog=None):
    id=a[...,0].astype(int);H,W=id.shape;bias=a[...,1]/255*2-1;em=a[...,2]/255.;nx=b[...,0]/127.5-1;ny=b[...,1]/127.5-1;nz=np.sqrt(np.maximum(0,1-nx*nx-ny*ny));z=b[...,2]/255*(z1-z0)+z0;Y,X=np.mgrid[0:H,0:W];X=X-ox;Y=oy-Y
    L=amb+sky*ny+bias*.95;tint=np.zeros((H,W,3))
    for (lx,ly,lz,r,k,c) in lights:
        dx,dy,dz=lx-X,ly-Y,lz-z;d=np.sqrt(dx*dx+dy*dy+dz*dz)+1e-3;nl=np.maximum(0,(nx*dx+ny*dy+nz*dz)/d*.8+.2);at=np.clip(1-d/r,0,1)**1.3*k*nl;L=L+at;tint+=at[...,None]*(np.array(c)-1)
    lv=L*8+BAY[(np.arange(H)%4)[:,None],np.arange(W)%4]*dith;lv=np.where(a[...,1]==0,0,lv);i=np.clip(np.floor(lv),0,7).astype(int);col=LUT[id,i];col=col*(1+np.clip(tint,-.6,.8)*.55);col=col+em[...,None]*col*.9;col=np.clip(col,0,1);al=(id>0);return col,al
def show(imgs,scale,out,bg=(58,32,66),cols=None):
    cols=cols or len(imgs);h=max(i[0].shape[0] for i in imgs);w=max(i[0].shape[1] for i in imgs);rows=-(-len(imgs)//cols);o=np.zeros((rows*h,cols*w,3))+np.array(bg)/255
    for k,(c,al) in enumerate(imgs):
        y,x=(k//cols)*h,(k%cols)*w;s=o[y:y+c.shape[0],x:x+c.shape[1]];s[al]=c[al]
    Image.fromarray((o*255).astype(np.uint8)).resize((cols*w*scale,rows*h*scale),0).save(out)
