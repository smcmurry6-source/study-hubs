# A contact sheet of the decorations as they're baked, lit by one lamp: python3 decorsheet.py out.png set,set|d_id,d_id [scale]
from pix import *
import sys
DATA=json.loads(subprocess.check_output(['node','-e',f'console.log(JSON.stringify(require("{D}/../../../src/boards/pocket/data/decor.js")))']))
names=[]
for k in sys.argv[2].split(','):names+=['d_'+t[0] for t in DATA[k]['things']] if k in DATA else [k]
L=[(-40,60,60,170,1.1,(1.15,1.02,.85))];imgs=[]
for n in names:
    m,A,B=load(n);mv=1
    for s in DATA.values():
        for t in s['things']:
            if 'd_'+t[0]==n and len(t)>7 and 'move' in t[7]:mv=t[7]['move'][0]
    for f in ([0,mv] if m['n']>mv else [0]):
        a,b=clean(A[f],B[f],True,8);c,al=light(a,b,L,z0=m['z0'],z1=m['z1'],ox=m['ox'],oy=m['oy'],amb=.36);ys,xs=np.nonzero(al);y=min(max(0,(ys.min()+ys.max())//2-25),84-50);x=min(max(0,(xs.min()+xs.max())//2-26),96-52);imgs.append((c[y:y+50,x:x+52],al[y:y+50,x:x+52]))
show(imgs,int(sys.argv[3]) if len(sys.argv)>3 else 4,sys.argv[1],cols=8,bg=(150,112,92))
