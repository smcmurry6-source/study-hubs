// whoever comes in by day, close up: one body, and a head of hair each (src/boards/pocket/data/people.js picks one to suit the patient box). Indoors, whatever the season
// P: 0 mouth open, 1 brows (-1 worried, 1 glad), 2 eyes shut, 3 look x, 4 look y, 5 head tilt, 6 who (the order of PEOPLE in frames.js), 7 a hand to the cheek
#define IS(n) (abs(P[6]-n)<.5)
void curl(vec3 h,vec3 c,float r,float s){vec3 q=h-c;A(sph(q,r),HAIR,.04+.2*sin(length(q.xy)*2.1+s));}
void brow(vec3 h,float i,float th){A(cap(h,vec3(i*12.2,9.6+P[1]*1.1-max(0.,-P[1])*1.8,14.8),vec3(i*4.4,10.4+P[1]*1.3+max(0.,-P[1])*4.2,17.4),th),HAIR,-.05);}
void eye(vec3 h,float i,float y,float r){vec3 e=h-vec3(i*7.8,y,15.4);if(P[2]>.5){A(max(abs(length(e.xy-vec2(0,-r*.7))-r)-.9,max(-e.y,abs(e.z)-2.5)),INK,-.1);return;}A(ell(e,vec3(r,r*1.14,r*.7)),EYEW,.16);A(sph(e-vec3(P[3]*r*.36,P[4]*r*.4,r*.5),r*.6),INK,-.3);A(sph(e-vec3(P[3]*r*.36-r*.24,P[4]*r*.4+r*.27,r*1.02),r*.18),WHITE,.7,.35);}
void model(vec3 p){
  bool kid=IS(0.)||IS(1.),lady=IS(0.)||(P[6]>1.5&&P[6]<6.5),old=IS(6.)||IS(10.);
  if(kid)p/=.9;
  // shoulders and a top: a round neck, a collar with buttons, or a cardigan over something
  float w=kid?20.:lady?23.:27.;vec3 b=p-vec3(0,kid?-31.:-34.,0);float bd=smin(ell(b,vec3(w+9.,25,18)),cap(b,vec3(-w,6,0),vec3(w,6,0),kid?9.:11.5),10.);bool cardi=IS(3.)||IS(6.)||IS(10.),shirt=IS(4.)||IS(7.)||IS(9.);
  float open=abs(b.x)-2.5-(b.y+4.)*.32;bool in_=cardi&&b.z>0.&&open<0.;A(bd,in_?CLOTH2:CLOTH1,in_?.02:-.06+(kid&&mod(b.y+1.,9.)<3.6?.24:0.)+(cardi&&b.z>0.&&open<1.6?-.2:0.)+(shirt&&abs(b.x)<.7&&b.z>0.?-.22:0.)+.08*(n3(p*.2)-.5));
  if(shirt||cardi)for(float i=0.;i<3.;i++)A(sph(b-vec3(cardi?5.5-i*1.4:0.,9.-i*8.5,17.6-i*.4),1.3),shirt?WHITE:WOOD,.15);
  A(cap(p,vec3(0,-20,0),vec3(0,-6,0),kid?6.4:lady?7.:8.6),SKIN1,-.24);
  if(shirt)for(float i=-1.;i<2.;i+=2.){vec3 c=p-vec3(i*5.6,-15.2,10.6);c.xy=rot(i*.62)*c.xy;A(rbox(c,vec3(5.8,2.7,1.5),1.),WHITE,.02);}else A(length(vec2(length(p.xz*vec2(.96,1.)-vec2(0,.5))-(kid?8.6:10.),p.y+14.8+p.z*.16))-(cardi?2.2:3.),cardi?CLOTH2:CLOTH1,.14+.1*sin(atan(p.z,p.x)*24.));
  vec3 h=p-vec3(0,kid?6.:8.,2);h.xy=rot(P[5])*h.xy;
  // a face: round, wide or long, with a cheek or two
  vec3 hs=kid?vec3(20.5,18.,17.):lady?vec3(17.6,18.2,16.4):vec3(18.6,19.,16.8);float f=rbox(h,hs,kid?15.5:lady?14.6:13.);f=smin(f,ell(h-vec3(0,-9.,3.5),lady||kid?vec3(13.6,9.6,12.6):vec3(15.4,10.6,13.)),7.);
  A(f,SKIN1,.08+(old&&h.z>8.&&abs(abs(h.x)-9.6)<3.2&&abs(h.y+1.8+abs(h.x)*.1-.8)<.45?-.2:0.));
  for(float i=-1.;i<2.;i+=2.){A(ell(h-vec3(i*(hs.x-.4),-1.,-1.),vec3(3.2,4.8,3.4)),SKIN1,-.05);A(ell(h-vec3(i*11.2,-6.2,13.2),vec3(3.8,2.4,2.2)),CORAL,.24);eye(h,i,kid?1.2:2.4,kid?4.9:4.3);brow(h,i,lady||kid?1.3:1.9);}
  A(ell(h-vec3(0,-3.2,17.6),kid?vec3(2.6,2.2,2.8):lady?vec3(3.,2.8,3.4):vec3(4.1,3.6,4.2)),SKIN1,.18);
  // the mouth
  {float o=P[0];vec3 m=h-vec3(0,-11.,15.4);if(o>.15){A(ell(m,vec3(5.2,1.+3.4*o,3.6)),MOUTH,-.2);A(ell(m-vec3(0,1.+2.2*o,1.1),vec3(3.7,1.2,2.6)),WHITE,.1);}else A(max(abs(length((m.xy-vec2(0,P[1]>=0.?5.2:-5.4))*vec2(.9,1.))-6.)-.85,max(P[1]>=0.?m.y+.1:-(m.y-.1),max(abs(m.x)-5.2,abs(m.z)-3.4))),MOUTH,-.1);}
  // glasses
  if(IS(3.)||IS(6.)||IS(9.)){float g=IS(6.)?BRASS:INK;for(float i=-1.;i<2.;i+=2.){vec3 e=h-vec3(i*7.8,2.2,19.);A(IS(9.)?max(abs(rbox(vec3(e.xy,0.),vec3(6.4,5.2,50.),1.6))-.8,abs(e.z)-1.):torZ(e,6.3,.9),g,.08);A(cap(h,vec3(i*14.,2.8,18.4),vec3(i*18.6,3.4,4.),.8),g,-.1);}A(cap(h,vec3(-1.5,2.8,20.),vec3(1.5,2.8,20.),.9),g,.1);}
  // and the hair, which is most of who they are
  float cr=ell(h-vec3(0,3.4,-1.6),hs+vec3(2.8,4.6,2.8));float st=.12*sin(h.x*1.5+h.y*.3);
  if(IS(0.)){ // two bunches, and a straight fringe
    A(max(cr,-max(-(h.z-3.),h.y-12.6)),HAIR,st);for(float i=-1.;i<2.;i+=2.){vec3 q=h-vec3(i*25.,3.,-3.);A(ell(q-vec3(i*1.5,-4.,0),vec3(6.2,10.4,6.2)),HAIR,.1*sin(q.y*1.4+q.x));A(torX(q-vec3(-i*3.6,4.4,0),2.6,1.8),CORAL,.14);}}
  else if(IS(1.)){ // a mop that nobody has combed
    A(max(cr,-max(-(h.z-3.5),h.y-12.)),HAIR,st);for(float i=0.;i<9.;i++){float a=i*.7+.2;vec3 c=vec3(-14.+i*3.5,15.+3.4*sin(a*1.7),8.-abs(i-4.)*1.5);A(cap(h,c,c+vec3(-3.+3.*h11(i),-3.4-1.8*h11(i+4.),4.),2.9),HAIR,.1*sin(i*2.));}A(cap(h,vec3(2,21,-2),vec3(7.,28.,-4),2.),HAIR,.1);}
  else if(IS(2.)){ // long, parted at the side
    A(max(cr,-max(-(h.z-2.),h.y-11.2-.35*h.x)),HAIR,st);for(float i=-1.;i<2.;i+=2.)A(smin(cap(h,vec3(i*18.2,7,1),vec3(i*20.4,-13,1),5.),cap(h,vec3(i*20.4,-13,1),vec3(i*17.6,-26.,6),4.2),4.),HAIR,.14*sin(h.x*1.7+h.y*.12));A(rbox(h-vec3(0,-6,-9),vec3(18.5,17,6),5.),HAIR,-.16);}
  else if(IS(3.)){ // curls, all the way round
    for(float i=0.;i<20.;i++){float a=i*.349-.35;vec3 c=vec3(cos(a)*21.6,5.+sin(a)*19.,-1.-3.*mod(i,2.));if(c.y>-12.)curl(h,c,6.9+1.4*h11(i),i);}for(float i=0.;i<6.;i++)curl(h,vec3(-13.5+i*5.4,17.5+2.*sin(i*1.9),7.),5.6,i*3.);A(ell(h-vec3(0,5,-6),vec3(22,21,14)),HAIR,-.12);}
  else if(IS(4.)){ // a bob
    A(max(cr,-max(-(h.z-3.),h.y-12.+.1*h.x)),HAIR,st);for(float i=-1.;i<2.;i+=2.)A(rbox(h-vec3(i*19.,-3.,1.),vec3(4.4,12.5,8.5),3.8),HAIR,.13*sin(h.z*1.2+h.x));A(rbox(h-vec3(0,-3,-9),vec3(19,13,6),5.),HAIR,-.14);A(rbox(h-vec3(0,14.8,12.),vec3(14,3.2,4.),3.),HAIR,.12*sin(h.x*1.8));}
  else if(IS(5.)){ // swept up into a bun
    A(max(cr,-max(-(h.z-2.),h.y-13.+abs(h.x)*.3)),HAIR,.13*sin(atan(h.x,h.y-8.)*15.));A(sph(h-vec3(1.,28.,-4),8.4),HAIR,.13*sin(length(h.xy-vec2(1.,28.))*1.9));A(torY(h-vec3(.6,21.6,-3.6),6.,1.8),AMBERG,.05);for(float i=-1.;i<2.;i+=2.)A(sph(h-vec3(i*18.2,-7.4,1.5),1.7),BRASS,.3);}
  else if(IS(6.)){ // set in waves, a little thin on top
    for(float i=0.;i<13.;i++){float a=i*.262;curl(h,vec3(cos(a)*19.4,6.+sin(a)*16.,1.+3.*sin(a)),6.,i*1.7);}for(float i=0.;i<5.;i++)curl(h,vec3(-10.+i*5.,16.6-abs(i-2.)*.7,8.6),4.6,i*2.2);A(ell(h-vec3(0,5,-6),vec3(20,18.6,13)),HAIR,-.1);}
  else if(IS(7.)){ // short, brushed up
    A(max(ell(h-vec3(0,3.6,-1.8),hs+vec3(1.6,3.6,2.4)),-max(-(h.z-4.5),h.y-11.4+.12*h.x)),HAIR,st);for(float i=0.;i<6.;i++)A(cap(h,vec3(-11.+i*4.4,15.4,9.),vec3(-9.+i*4.6,21.8+1.6*sin(i*2.1),6.),3.4),HAIR,.09*sin(i*2.4));}
  else if(IS(8.)){ // cropped close, with a short beard
    float fd=max(ell(h-vec3(0,2.8,-1.6),hs+vec3(.9,2.4,1.6)),-max(-(h.z-5.),h.y-12.6+.02*h.x*h.x));A(fd,HAIR,-.08+.16*(n3(h*1.1)-.5));float bz=max(ell(h-vec3(0,-8.8,3.4),vec3(16.4,11.6,13.8)),h.y+5.4+max(0.,8.-abs(h.x))*.55);A(max(bz,-(ell(h-vec3(0,-10.6,17.),vec3(6.6,3.6+3.*P[0],6.)))),HAIR,-.08+.16*(n3(h*1.1)-.5));}
  else if(IS(9.)){ // a proper beard, and hair to go with it
    A(max(cr,-max(-(h.z-3.),h.y-12.6+.12*h.x)),HAIR,st);A(rbox(h-vec3(-3,16.,10.),vec3(12.,3.4,4.),3.),HAIR,.12*sin(h.x*1.6+1.));float bz=smin(ell(h-vec3(0,-11.4,4.6),vec3(17.4,12.6,14.4)),ell(h-vec3(0,-20.,8.),vec3(10.,7.6,8.4)),5.);bz=max(bz,h.y+4.2+max(0.,9.-abs(h.x))*.4);A(max(bz,-(ell(h-vec3(0,-11.,18.),vec3(6.8,2.8+3.6*P[0],6.)))),HAIR,.14*sin(h.x*1.3+sin(h.y*.7)));for(float i=-1.;i<2.;i+=2.)A(cap(h,vec3(i*1.4,-6.8,19.4),vec3(i*8.6,-8.6,16.4),2.1),HAIR,.12);}
  else { // gone on top, a tuft over each ear, and a mustache
    for(float i=-1.;i<2.;i+=2.)for(float k=0.;k<4.;k++)curl(h,vec3(i*(18.6+.8*sin(k*2.)),-3.6+k*4.2,-1.-k*.8),4.6,k*2.+i);A(max(ell(h-vec3(0,2.,-5.),hs+vec3(1.4,.6,1.)),h.y-8.),HAIR,-.12);for(float i=-1.;i<2.;i+=2.)A(cap(h,vec3(i*1.6,-7.2,19.2),vec3(i*8.,-8.8,16.4),2.5),HAIR,.12*sin(h.x*2.));}
  // it hurts here
  if(P[7]>.5){vec3 g=p-vec3(-(hs.x-1.5),-4.5,14.);A(cap(p,vec3(-(w+3.),-38,8),vec3(-(hs.x+1.),-14,13),kid?5.6:6.8),CLOTH1,-.2);A(ell(g,vec3(5.6,7.,4.)),SKIN1,.1);for(float i=0.;i<3.;i++)A(cap(g,vec3(-3.+i*3.,3.,1.),vec3(-2.6+i*3.4,9.6-abs(i-1.),1.),2.),SKIN1,.12+(i==1.?.05:0.));}
  if(kid)R.x*=.9;}
