"""The small pictures, lit once and laid on one sheet of 48-pixel squares: hubs/boards/game/icons.webp. The page shows a square by its number
(src/boards/pocket/ui/kit.js), in the order of data/pictures.js, which this writes.     python3 icons.py [--sheet out.png]"""
from pix import *
import sys
CELL,COLS=48,12;ROOT=os.path.abspath(D+'/../../..')
o=json.load(open(D+'/out/icons.names.json'));pic={}
def add(job,ids):
    m,a,b=load(job)
    for f,i in enumerate(ids):
        c,al=light(*clean(a[f],b[f]),[(-60,80,110,260,.9,(1.1,1.02,.9))],amb=.36,z0=m['z0'],z1=m['z1'],ox=m['ox'],oy=m['oy']);ys,xs=np.nonzero(al)
        if not len(ys):print('nothing drawn for',i);continue
        c,al=c[ys.min():ys.max()+1,xs.min():xs.max()+1],al[ys.min():ys.max()+1,xs.min():xs.max()+1]
        if max(al.shape)>CELL:print(i,'is',al.shape)
        pic[i]=(c[:CELL,:CELL],al[:CELL,:CELL])
add('tools',o['held']);[add(j,ids) for j,ids in o['jobs']]
rows=-(-len(o['names'])//COLS);im=np.zeros((rows*CELL,COLS*CELL,4),np.uint8)
for k,i in enumerate(o['names']):
    if i not in pic:continue
    c,al=pic[i];y=(k//COLS)*CELL+(CELL-al.shape[0])//2;x=(k%COLS)*CELL+(CELL-al.shape[1])//2;im[y:y+al.shape[0],x:x+al.shape[1]]=np.concatenate([np.round(c*255)*al[...,None],al[...,None]*255],2)
f=ROOT+'/hubs/boards/game/icons.webp';Image.fromarray(im).save(f,lossless=True,quality=100,method=6);print(len(pic),'pictures,',os.path.getsize(f)//1024,'KB')
open(ROOT+'/src/boards/pocket/data/pictures.js','w').write('/* Built by tools/pocket/bake/icons.py: where each small picture is on icons.webp, square by square. */\n\'use strict\';\nmodule.exports = '+json.dumps({'cols':COLS,'rows':rows,'names':o['names']})+';\n')
if '--sheet' in sys.argv:
    bg=np.zeros(im.shape[:2]+(3,),np.uint8)+np.array([92,46,84],np.uint8);bg[(np.add.outer(np.arange(im.shape[0])//CELL,np.arange(im.shape[1])//CELL)%2)==0]=[74,38,72];a=im[...,3:]//255;Image.fromarray(im[...,:3]*a+bg*(1-a)).resize((im.shape[1]*2,im.shape[0]*2),0).save(sys.argv[sys.argv.index('--sheet')+1])
