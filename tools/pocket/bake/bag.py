"""The supply bag, lit once and laid in a row: hubs/boards/game/bag.webp (ui/bag.js).     node bag.js && python3 bag.py [--sheet out.png]"""
from pix import *
import sys
ROOT=os.path.abspath(D+'/../../..');m,a,b=load('bag');P=[0,0,0,.22,.55,.9,1,1];out=[]
for f,o in enumerate(P):
    L=[(-120,110,150,360,.86,(1.12,1.02,.86)),(150,40,90,260,.3,(.7,.8,1.25)),(-20,60,240,420,.34*o,(1.15,1,.85))]
    if o:L.append((0,6,2,50+44*o,.95*o,(1.55,1.08,.5)))
    out.append(light(*clean(a[f],b[f]),L,amb=.3,z0=m['z0'],z1=m['z1'],ox=m['ox'],oy=m['oy']))
def lay(out,name):
    H,W=out[0][1].shape;im=np.zeros((H,W*len(out),4),np.uint8)
    for k,(c,al) in enumerate(out):im[:,k*W:(k+1)*W]=np.concatenate([np.round(c*255)*al[...,None],al[...,None]*255],2)
    f=f'{ROOT}/hubs/boards/game/{name}.webp';Image.fromarray(im).save(f,lossless=True,quality=100,method=6);print(im.shape,os.path.getsize(f)//1024,'KB')
lay(out,'bag')
# and a smaller one, for the end of a night on a phone (ui/stage.js): each frame again at 84 across, its colors brought down to 64
def small(c,al,w=84,h=86):
    im=Image.fromarray((np.dstack([c*al[...,None],al])*255).round().astype('uint8')).resize((w,h),Image.LANCZOS);q=np.array(im)/255.;t=q[...,3]>.5
    return np.clip(q[...,:3]/np.maximum(q[...,3:],.01),0,1)*t[...,None],t*1.
S=[small(*o) for o in out];pal=Image.fromarray((np.vstack([c for c,_ in S])*255).round().astype('uint8')).quantize(64);n=S[0][0].shape[0]
flat=np.array(pal.convert('RGB'))/255.;lay([(flat[k*n:(k+1)*n],al) for k,(_,al) in enumerate(S)],'bag-small')
if '--sheet' in sys.argv:show(out,2,sys.argv[sys.argv.index('--sheet')+1],cols=4)
