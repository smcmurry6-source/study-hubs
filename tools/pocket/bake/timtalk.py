"""Timmy close up, lit the way the townspeople's faces are: hubs/boards/game/timmy.webp, a row of seven (timtalk.js).     node timtalk.js && python3 timtalk.py [--sheet out.png]"""
from pix import *
import sys
ROOT=os.path.abspath(D+'/../../..');m,a,b=load('timtalk');out=[]
for f in range(len(a)):
    out.append(light(*clean(a[f],b[f]),[(-120,150,160,420,.62,(1.08,1.02,.9)),(130,60,80,240,.22,(.72,.82,1.25))],amb=.4,z0=m['z0'],z1=m['z1'],ox=m['ox'],oy=m['oy']))
H,W=out[0][1].shape;im=np.zeros((H,W*len(out),4),np.uint8)
for k,(c,al) in enumerate(out):im[:,k*W:(k+1)*W]=np.concatenate([np.round(c*255)*al[...,None],al[...,None]*255],2)
f=ROOT+'/hubs/boards/game/timmy.webp';Image.fromarray(im).save(f,lossless=True,quality=100,method=6);print(im.shape,os.path.getsize(f)//1024,'KB')
if '--sheet' in sys.argv:show(out,4,sys.argv[sys.argv.index('--sheet')+1],cols=4)
