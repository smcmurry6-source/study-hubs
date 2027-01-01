# What the milestones earn, in copper, silver and gold, and the notice board: python3 awardsheet.py out.png
from pix import *
import sys
src=open(D+'/hatsheet.py').read();exec(src[src.index('def lit'):src.index('hat=load')])
rows=[]
for sw in({7:14},{7:8},{}):
    row=[]
    m,A,B=load('award')
    for k in range(len(A)):
        im=np.full((40,38,3),.3);im[...,2]=.36;a,b=clean(A[k],B[k],True,3);put(im,*lit(a,b,sw),2,2);row.append(im)
    rows.append(np.concatenate(row,1))
m,A,B=load('notice');im=np.full((56,rows[0].shape[1],3),.3);a,b=clean(A[0],B[0],True,3);put(im,*lit(a,b),2,2);rows.append(im)
im=np.concatenate(rows,0);im=im.repeat(3,0).repeat(3,1);Image.fromarray((np.clip(im,0,1)*255).astype(np.uint8)).save(sys.argv[1])
