# Timmy in every picture of his, dressed for a kit and with somebody along: python3 hatsheet.py out.png <which hat, 0 to 4> <palG|palT|palF> ['3:44'], to check world/heads.js by eye. The last swaps colors.
from pix import *
import sys,re
H=json.loads(re.search(r'module\.exports = (.*);',open(D+'/../../../src/boards/pocket/world/heads.js').read()).group(1))
swap=dict(tuple(map(int,s.split(':'))) for s in (sys.argv[4].split(',') if len(sys.argv)>4 else []))
def lit(a,b,sw={}):
    m=np.round(a[...,0]).astype(int);
    for k,v in sw.items():m=np.where(np.round(a[...,0]).astype(int)==k,v,m)
    n=b[...,:2]/127.5-1;nz=np.sqrt(np.maximum(0,1-(n**2).sum(-1)));L=.34+.16*n[...,1]+(a[...,1]/127.5-1)*.95+.62*np.maximum(0,(-n[...,0]*.5+n[...,1]*.62+nz*.6)*.8+.2);lv=np.where(a[...,1]<2,0,np.clip((L*8).astype(int),0,7));return LUT[m,lv],a[...,0]>0
def put(im,rgb,h,x,y):
    for j,i in zip(*np.nonzero(h)):
        if 0<=y+j<im.shape[0] and 0<=x+i<im.shape[1]:im[y+j,x+i]=rgb[j,i]
hat=load('hats');pal=load(sys.argv[3]);cells=[]
for n in('timA','timB','timC'):
    m,A,B=load(n)
    for name,(s,c) in m['anims'].items():
        for k in range(c if name!='idle' else 2):
            im=np.full((140,150,3),.24);a,b=clean(A[s+k],B[s+k]);hx,hy,_,px,py,_=H[name][k];ox,oy=75,120
            pf=2 if name in('cheer','bye') else k%2
            put(im,*lit(a,b,swap),ox-m['ox'],oy-m['oy']);i=int(sys.argv[2]);a2,b2=clean(hat[1][i],hat[2][i],True,3);put(im,*lit(a2,b2),ox+hx-hat[0]['ox'],oy-hy-hat[0]['oy'])
            a1,b1=clean(pal[1][pf],pal[2][pf],True,3);put(im,*lit(a1,b1),ox+px-pal[0]['ox'],oy-py-pal[0]['oy']) if len(sys.argv)<6 else 0
            cells.append(im)
while len(cells)%8:cells.append(np.full((140,150,3),.24))
im=np.concatenate([np.concatenate(cells[i:i+8],1) for i in range(0,len(cells),8)]);Image.fromarray((np.clip(im,0,1)*255).astype(np.uint8)).save(sys.argv[1])
