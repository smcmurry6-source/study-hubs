# The wallpapers and the floors a room can be given (src/boards/pocket/data/decor.js), drawn pixel by pixel in the room's own angle: which ramp, and how light.
# The renderer lays one over a room's own walls, or its floor, as it's drawn (world/engine.js), so they come as the whole wall and the whole floor. A wall is
# 80 across from the corner and 25 high, above the rail; the far one is its mirror. A floor is 160 by 80, the diamond the room stands on
import numpy as np
R2=np.sqrt(.5)
def fr(v):return v-np.floor(v)
def h(a,b=0.,s=0.):return fr(np.sin(a*127.1+b*311.7+s*74.7)*43758.5453)
def wall(n):
    a,y=np.meshgrid(np.arange(80),24-np.arange(25));L=np.hypot;on=np.zeros(a.shape,bool);g=np.zeros(a.shape)
    def cells(w,t):r=np.floor(y/t);x=a+(r%2)*w//2;return x%w,y%t,np.floor(x/w),r
    if n==1:u,v,c,r=cells(8,6);w=np.array([0,1,2,2,2,1,0,0])[u.astype(int)];on=v==w;g=np.where(v==w-1,-.12,0.)+np.where((v==w)&(u<4),.12,0)
    elif n==2:u,v,c,r=cells(12,10);on=((u>=2)&(u<=4)&(v>=1)&(v<=3))|((u>=7)&(u<=9)&(v>=2)&(v<=4));st=((u==3)&(v==4))|((u==4)&(v==5))|((u==5)&(v==6))|((u==6)&(v==6))|((u==7)&(v==5));g=np.where(((u==2)&(v==3))|((u==7)&(v==4)),.4,0)+np.where(st,-.45,0)
    elif n==3:u,v,c,r=cells(12,40);k=np.abs(u-6);on=(k==0)|((k<=4)&((y+k)%4==0))|((k<=3)&(k>0)&((y+k)%4==1));g=np.where(k==0,-.2,np.where((y+k)%4==0,.05,-.12))*on
    elif n==4:
        u,v,c,r=cells(12,12);d=L(u-5.5,v-5.5);t=np.arctan2(v-5.5,u-5.5);on=(d<4.2+.9*(np.cos(t*8)>.1))&(d>1.6);g=np.where(on&(d>3.2),.16,0)+np.where(on&(d<=3.2),-.06,0)
    elif n==5:
        u,v,c,r=cells(9,7);sx=np.floor(h(c,r)*7)+1;sy=np.floor(h(c,r,3)*5)+1;big=h(c,r,5)>.72;d=np.abs(u-sx)+np.abs(v-sy);on=(d==0)|(big&(d==1));g=np.where(d==0,.5,0.)
        for x0,y0,x1,y1 in((6,18,14,21),(14,21,22,16),(22,16,30,19),(44,8,52,13),(52,13,60,11),(60,11,57,4),(57,4,50,5)):
            for t in np.linspace(0,1,14)[::2]:on[24-int(round(y0+(y1-y0)*t)),int(round(x0+(x1-x0)*t))]=True
    elif n==6:u=a%10;on=u<5;g=np.where((u==0)|(u==5),.1,0)+np.where((u==4)|(u==9),-.08,0)
    elif n==7:v=y%5;r=np.floor(y/5);e=(a+r*17)%37==0;on=(v==0)|e;g=np.where(v==0,-.35,np.where(v==4,.24,np.where(v==3,.1,-.02)))+(h(np.floor((a+r*9)/5),r)-.5)*.1*(v>0)-.2*e
    elif n==8:u,v,c,r=cells(16,12);d=np.floor(L(u-7.5,v)+.5);on=(d==7)|(d==5)|(d==3);g=np.where(d==7,.06,np.where(d==5,-.06,.1))*on
    elif n==9:
        u,v,c,r=cells(14,12);k=np.abs(u-6.5);q=k/6.5+np.abs(v-5.5)/6;on=((q>.82)&(q<1.06))|((k<1)&(np.abs(v-5.5)<4))|((k<3)&(np.abs(v-6)<1))|((k<2)&(np.abs(v-3)<1));g=np.where(on,.05,0)+(h(a,y)-.5)*.05
    else:
        u,v,c,r=cells(26,12);on=(v>=2)&((L(u-7,v-4)<3.2)|(L(u-12,v-5)<4.4)|(L(u-17,v-4)<3.2))&(h(c,r,2)>.12);g=np.where(on&(v==2),-.2,np.where(on&(v>7),.16,0))
    return on,g
def floor(n):
    px,py=np.meshgrid(np.arange(160)-80+.5,np.arange(80)+.5);x=(2*py+px)/2/R2;z=(2*py-px)/2/R2;out=(x<0)|(z<0)|(x>112)|(z>112);on=np.zeros(x.shape,bool);g=np.zeros(x.shape);L=np.hypot
    def tile(s):return np.floor(x/s),np.floor(z/s),x%s,z%s
    if n==11:r=np.floor(z/7);o=h(r)*40;c=np.floor((x+o)/28);on=h(c,r,1)>.62;g=(h(c,r)-.5)*.2-np.where((z%7<1.1)|((x+o)%28<1.1),.3,0)+.05*np.sin(x*.5+r*9)
    elif n==12:c,r,u,v=tile(14);on=(c+r)%2>0;g=np.where((u<1)|(v<1),.14,0)
    elif n==13:c,r,u,v=tile(14);on=(u<1.4)|(v<1.4);g=np.where(on,.12,(h(c,r)-.5)*.3+.1*((u<3)|(v<3)))
    elif n==14:c,r,u,v=tile(28);e=np.minimum(np.minimum(u,28-u),np.minimum(v,28-v));s=(L(np.minimum(u,28-u)-4,np.minimum(v,28-v)-4)<1.5);on=s;g=np.where(e<.9,-.4,np.where(s,.35,(h(c,r)-.5)*.16+.08*np.sin((u-v)*.45)))
    elif n==15:
        c,r,u,v=tile(28);p,q=u-14,v-14;t=np.arctan2(p,q);on=(L(p,q)<7*(.62+.38*np.cos(t*5)))&((c+r)%2==0);g=np.where(on,.12,(h(np.floor(x*.9),np.floor(z*.9))-.5)*.34)
    elif n==16:c,r,u,v=tile(37.4);s=(u<1.2)|(v<1.2);on=s;g=np.where(s,-.3,(h(c,r)-.5)*.1+(h(np.floor(x/3),np.floor(z/3))-.5)*.07)
    elif n==17:
        s=9.33;a=x/s;b=z/(s*.866);r=np.round(b);best=np.full(x.shape,9.);two=np.full(x.shape,9.);cc=np.zeros(x.shape);rr=np.zeros(x.shape)
        for dr in(-1,0,1):
            R=r+dr
            for dc in(-1,0,1):
                C=np.round(a-.5*(R%2))+dc;d=L(a-C-.5*(R%2),(b-R)*.866);m=d<best;two=np.where(m,best,np.minimum(two,d));cc=np.where(m,C,cc);rr=np.where(m,R,rr);best=np.where(m,d,best)
        line=two-best<.14;on=line|((cc+(rr%2)*2)%3==0)&(rr%3==0);g=np.where(line,-.1,(h(cc,rr)-.5)*.1)
    else:
        c,r,u,v=tile(28);k=(c+r)%2;p=np.minimum(L(u-28,v-14),L(u,v-14));q=np.minimum(L(u-14,v-28),L(u-14,v));b=np.where(p<4.6,1,np.where(q<4.6,0,-1));f=np.where(b<0,k,np.where(b>0,(c+np.where(u>14,1,0)*0)%2,k));on=np.where(p<4.6,1-0*k,k)>.5
        on=np.where((p<4.6),(r%2)>.5,np.where(q<4.6,(c%2)<.5,k>.5));e=np.minimum(np.minimum(u,28-u),np.minimum(v,28-v));g=np.where((np.abs(p-4.6)<.7)|(np.abs(q-4.6)<.7)|((e<.8)&(p>4.6)&(q>4.6)),-.24,.04)
    return on,g,out
# the two pictures of one, as the baker would have rendered them: a frame of material and shade, and a flat surface
def picture(kind,ramps,n):
    if kind=='paper':on,g=wall(n);out=np.zeros(on.shape,bool)
    else:on,g,out=floor(n)
    a=np.zeros(on.shape+(4,),np.uint8);b=np.full(on.shape+(4,),128,np.uint8);a[...,0]=np.where(out,0,np.where(on,ramps[1],ramps[0]));a[...,1]=np.where(out,0,np.clip(128+g*127,10,255));return a,b
