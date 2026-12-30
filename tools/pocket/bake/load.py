"""The loading screen's sheet, packed from what load.js lit: hubs/boards/game/load.webp, and where each frame is in it, src/boards/pocket/world/load.json"""
import json,os,sys
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__));O=D+'/out/load/';R=os.path.abspath(D+'/../../..');at=json.load(open(O+'at.json'))
todo=sorted(((n,i,Image.open(f'{O}{n}-{i}.png').convert('RGBA'),a) for n,l in at.items() for i,a in enumerate(l)),key=lambda t:-t[2].height);W=644;x=y=row=0;put=[];where={n:[0]*len(l) for n,l in at.items()}
for n,i,im,a in todo:
    # only what's drawn: most frames have air around them
    b=im.getbbox();im=im.crop(b);w,h=im.size
    if x+w>W:x=0;y+=row+1;row=0
    put.append((im,x,y));where[n][i]=[x,y,w,h,a[2]-b[0],a[3]-b[1]];x+=w+1;row=max(row,h)
S=Image.new('RGBA',(W,y+row));[S.paste(im,(x,y)) for im,x,y in put];f=R+'/hubs/boards/game/load.webp';S.save(f,lossless=True,quality=100,method=6)
json.dump(where,open(R+'/src/boards/pocket/world/load.json','w'),separators=(',',':'));open(R+'/src/boards/pocket/world/load.json','a').write('\n');print(S.size,os.path.getsize(f)//1024,'KB',where)
if len(sys.argv)>1:B=Image.new('RGBA',S.size,(40,30,70,255));B.alpha_composite(S);B.resize((S.width*2,S.height*2),0).save(sys.argv[1])
