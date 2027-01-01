// a room is C by C: sixteen squares of 7 a side (world/plan.js). Every room's doors are in the same places, at DX along its front wall and DZ along its right one,
// and nothing stands in the ways between them: 11 either side of the line down from DX, and of the line across from DZ
#define C 112.
#define DX 68.
#define DZ 84.
float inBox(vec3 p,vec3 a,vec3 b){return box(p-(a+b)*.5,(b-a)*.5);}
void bx(vec3 p,vec3 a,vec3 b,float m,float bi){A(inBox(p,a,b),m,bi);} void rb(vec3 p,vec3 a,vec3 b,float r,float m,float bi){A(rbox(p-(a+b)*.5,(b-a)*.5,r),m,bi);}
void plant(vec3 p,float s){A(cone(p,vec3(0,1,0),vec3(0,6,0),2.6,3.8)*.9,CORAL,p.y>5.?.12:0.);for(float i=0.;i<9.;i++){float a=i*2.4+s;float r=3.+4.*h11(i+s);vec3 t=vec3(cos(a)*r,10.+8.*h11(i*2.+s),sin(a)*r);A(cap(p,vec3(0,6,0),t,.6),LEAF,-.25);vec3 q=p-t;q.xz=rot(a)*q.xz;A(ell(q,vec3(4.4,1.7,2.4))*.8,LEAF,.1+.2*(h11(i)-.5));}}
void books(vec3 q,vec3 a,vec3 b,float s){ // rows of things on a shelf, seen on the +z face
  float w=b.x-a.x;bx(q,a,b,WOODD,-.25);}
void shell(vec3 q,float wm,float fm,vec2 full,vec2 gap){ // full.x: wall at x=0, full.y: wall at z=0; gap: door centers in the low front walls (x side, z side)
  // foundation and floor
  A(inBox(q,vec3(-3,-9,-3),vec3(C,-1.2,C)),STONE,mod(q.y,4.)<1.?-.2:-.02);float fb;float m=fm;
  if(fm==FLOORW){float r=floor(q.z/7.);float o=h11(r)*40.;fb=.12*(h21(vec2(floor((q.x+o)/28.),r))-.5)+.05*sin(q.x*.5+r*9.+sin(q.x*.13)*3.)-(mod(q.z,7.)<1.||mod(q.x+o,28.)<1.?.22:0.);}else{vec2 g=floor(q.xz/14.);bool ch=mod(g.x+g.y,2.)<1.;m=ch?TILE:fm;fb=ch?-.12:.1;if(mod(q.x,14.)<.8||mod(q.z,14.)<.8)fb-=.12;}
  A(inBox(q,vec3(-2,-2,-2),vec3(C,0,C)),m,fb);
  for(float k=0.;k<2.;k++){vec3 w=k<1.?q:q.zyx;float fl=k<1.?full.x:full.y; // w.x is the depth into the wall, w.z runs along it
    if(fl>.5){float d=inBox(w,vec3(-4,-2,-4),vec3(0,46,C));float bi=.02;float mm=wm;if(w.y<15.){mm=WALLW;bi=mod(w.z,6.)<1.?-.2:.05;}else bi=mod(floor(w.z/5.),2.)<1.?.07:-.03;vec2 dm=vec2(mod(w.z,10.)-2.5,mod(w.y+floor(w.z/10.)*5.,10.)-5.);if(w.y>17.&&length(dm)<1.2)bi+=.16;A(d,mm,bi);
      bx(w,vec3(-4,14.5,-4),vec3(1.2,16.5,C),WOOD,.12);bx(w,vec3(-4,-2,-4),vec3(1.4,3,C),WOOD,-.05);bx(w,vec3(-5,45,-5),vec3(1.6,48,C),WOOD,.1);}
    if(gap[int(k)]>-1.){vec3 v=vec3(w.x-C,w.y,w.z);float d=inBox(v,vec3(-4.5,-2,-0.),vec3(0,12,C));float g=abs(w.z-gap[int(k)])-11.;d=max(d,-g);A(d,wm,w.y<3.?-.1:.02);float c=inBox(v,vec3(-5.5,11.6,-.5),vec3(1,14,C));A(max(c,-g),WOOD,.16);for(float s=-1.;s<2.;s+=2.)A(inBox(v,vec3(-6.,-1,gap[int(k)]+s*12.5-2.),vec3(1.5,17,gap[int(k)]+s*12.5+2.)),WOOD,.06);A(inBox(v,vec3(-7,-1.5,gap[int(k)]-10.),vec3(4,.7,gap[int(k)]+10.)),RUG,mod(w.z,3.)<1.?.18:0.);}}
}
void winn(vec3 q,float x,float y,float w,float h){ // window on the z=0 wall (pass q.zyx for the other)
  if(abs(q.x-x)>w+12.||q.z>14.)return;rb(q,vec3(x-w-2.,y-2.,-1),vec3(x+w+2.,y+h+2.,1.6),.6,WOOD,.14);float g=inBox(q,vec3(x-w,y,-1),vec3(x+w,y+h,2.));A(g,BLUEG,-.25+.3*step(fract((q.x-q.y)*.06),.3)+(h21(floor(q.xy))>.95?.7:0.),.12);bx(q,vec3(x-.7,y,0),vec3(x+.7,y+h,2.6),WOOD,.1);bx(q,vec3(x-w,y+h*.5-.7,0),vec3(x+w,y+h*.5+.7,2.6),WOOD,.1);
  for(float s=-1.;s<2.;s+=2.){float cx=x+s*(w+1.5);float d=inBox(q,vec3(cx-3.4,y-3.,1.4),vec3(cx+3.4,y+h+2.,4.+.8*sin(q.x*2.2)));A(d*.7,CORAL,.12*sin(q.x*2.2));}bx(q,vec3(x-w-6.,y+h+2.,1),vec3(x+w+6.,y+h+4.,4.4),WOODD,.1);rb(q,vec3(x-w-3.,y-4.,0),vec3(x+w+3.,y-2.,5.),.5,WOOD,.18);}
void shelf(vec3 q,vec3 o,float w,float n,float kind,float s){ // standing against z=0 wall, front +z
  vec3 r=q-o;if(box(r-vec3(w*.5,n*4.5,4),vec3(w*.5+2.,n*4.5+6.,8))>8.)return;bx(r,vec3(0,0,0),vec3(w,n*9.+2.,1.5),WOODD,-.1);bx(r,vec3(-1.4,0,0),vec3(.4,n*9.+2.,7),WOOD,.05);bx(r,vec3(w-.4,0,0),vec3(w+1.4,n*9.+2.,7),WOOD,.05);
  float k=clamp(floor(r.y/9.),0.,n-1.);for(float i=0.;i<n+1.;i++)bx(r,vec3(-1.4,i*9.,0),vec3(w+1.4,i*9.+1.4,7.4),WOOD,.16);float st=kind<1.5?3.4:5.4;float c=clamp(floor(r.x/st),0.,floor(w/st)-1.);float h=h21(vec2(c+s,k+s*3.));vec3 b=r-vec3((c+.5)*st,k*9.+1.4,3.6);float m=h<.2?CORAL:h<.4?TEAL:h<.6?AMBERG:h<.8?BLUEG:LILAC;
  if(kind<1.5){if(h<.93)A(box(b-vec3(0,2.6+h*1.,0),vec3(1.35,2.4+h*1.4,2.4))*.8,m==AMBERG?BRASS:m,abs(b.y-4.)<.6?.35:-.05);}else if(kind<2.5){A(max(cylY(b-vec3(0,2.4,0),2.,2.3),-1e3)*.8,m,b.y>1.4&&b.y<3.4?.4:.02,m==AMBERG?.25:.06);A(cylY(b-vec3(0,5.3,0),1.3,.8)*.8,WHITE,-.1);}else{A(rbox(b-vec3(0,2.2,0),vec3(2.2,2.,2.6),.6)*.8,h<.5?STEEL:CLOTH2,abs(b.y-2.2)<.5?.3:0.);}}
void counter(vec3 r,float w,float h,float m){rb(r,vec3(0,0,0),vec3(w,h-1.6,11),.6,m,(mod(r.x,10.)<.9||abs(r.y-h+5.)<.5)?-.25:.02);for(float i=0.;i<4.;i++)if((i+.5)*10.<w)A(sph(r-vec3((i+.5)*10.,h-3.5,11.4),.8),BRASS,.2);rb(r,vec3(-.8,h-1.6,-.5),vec3(w+.8,h+.6,12.4),.5,CREAM,.14);}
void sofa(vec3 r,float w,float m){rb(r,vec3(0,1.5,0),vec3(w,7,13),1.8,m,-.04);rb(r,vec3(1,3,0),vec3(w-1.,16,5),2.4,m,.06);rb(r,vec3(-2,2,0),vec3(3.4,11,13.6),1.8,m,.05);rb(r,vec3(w-3.4,2,0),vec3(w+2.,11,13.6),1.8,m,.05);float cw=(w-6.8)*.5,ci=clamp(floor((r.x-3.4)/cw),0.,1.),k=r.x-3.4-ci*cw;A(rbox(vec3(k-(w-6.8)*.25,r.y-7.6,r.z-8.6),vec3((w-6.8)*.25-.3,1.8,5.),1.4),m,.16);}
void chairD(vec3 r,float m){ // the dental chair, head toward -x, feet toward +x
  A(cylY(r-vec3(0,1,0),9.,1.)-.4,STEEL,-.05);A(cylY(r-vec3(0,4.5,0),3.,4.5),STEEL,.02);rb(r,vec3(-9,8,-6),vec3(10,11,6),1.4,m,-.1);float d=cap(vec3(r.x,r.y,r.z*.42),vec3(-7,12.5,0),vec3(8,12.5,0),2.7);d=min(d,cap(vec3(r.x,r.y,r.z*.42),vec3(-7,12.5,0),vec3(-19,20,0),2.7));d=min(d,cap(vec3(r.x,r.y,r.z*.5),vec3(8,12.5,0),vec3(20,9,0),2.4));A(d*.8,m,.08+(abs(abs(r.z)-3.6)<.5?-.2:0.));A(cap(vec3(r.x,r.y,r.z*.6),vec3(-21,21.6,0),vec3(-23.5,23.,0),2.5)*.85,m,.16);for(float s=-1.;s<2.;s+=2.)A(rbox(r-vec3(-3,16,s*7.4),vec3(6,1.2,1.4),1.),WHITE,-.1);
  // tray and lamp arms
  A(cap(r,vec3(6,3,-9),vec3(6,17,-10),.9),STEEL);A(cap(r,vec3(6,17,-10),vec3(9,18.5,-2),.8),STEEL,.05);rb(r,vec3(5,18.5,-5),vec3(17,20,4),.5,STEEL,.22);for(float i=0.;i<4.;i++)A(cap(r,vec3(7.+i*2.6,20.6,-3),vec3(7.6+i*2.6,20.6,2.6),.55),i<1.?CORAL:i<2.?TEAL:WHITE,.1);
  A(cap(r,vec3(-12,2,-13),vec3(-12,42,-13),1.),STEEL);A(cap(r,vec3(-12,42,-13),vec3(-13,40,0),.9),STEEL,.05);vec3 l=r-vec3(-13,38.5,1);A(rbox(l,vec3(5.6,1.7,4.2),1.4),WHITE,-.05);A(rbox(l-vec3(0,-1.5,0),vec3(4.4,.8,3.2),.5),AMBERG,.5,1.);}
void chairD(vec3 r){chairD(r,TEAL);}
void stool(vec3 r,float m){A(cylY(r-vec3(0,.8,0),4.,.6)-.3,STEEL);A(cylY(r-vec3(0,4,0),.9,4.),STEEL);A(cylY(r-vec3(0,8.6,0),4.4,1.)-.7,m,.12);}
void screen(vec3 r,float m){A(cylY(r-vec3(0,.6,0),2.6,.6),INK);A(cylY(r-vec3(0,2.5,0),.8,2.),INK);rb(r,vec3(-6.5,4,-1),vec3(6.5,13,1),.6,INK,.1);vec2 u=r.xy-vec2(0,8.5);float b=.1;if(abs(abs(u.x)-2.)<1.3&&abs(u.y)<2.6)b=.6;if(abs(u.y+3.4)<.4)b=.4;A(inBox(r,vec3(-5.6,4.8,0),vec3(5.6,12.2,1.5)),m,b,.7);}
void rug(vec3 q,vec3 c,vec2 s,float m){vec3 r=q-c;float d=max(length(r.xz/s)-1.,0.);float l=length(r.xz/s);A(max((l-1.)*min(s.x,s.y),abs(r.y-.2)-.6)*.8,m,mod(l*6.,2.)<1.?.18:-.06);}
void frame(vec3 q,float x,float y,float w,float h,float m){rb(q,vec3(x-w-1.2,y-1.2,-1),vec3(x+w+1.2,y+h+1.2,1.2),.4,WOODD,.1);bx(q,vec3(x-w,y,0),vec3(x+w,y+h,1.5),PAPER,.05);vec2 u=q.xy-vec2(x,y+h*.52);float t=min(length((u-vec2(0,h*.1))/vec2(w*.6,h*.22)),min(length((u-vec2(w*.3,-h*.15))/vec2(w*.2,h*.25)),length((u+vec2(w*.3,h*.15))/vec2(w*.2,h*.25))));if(t<1.)A(inBox(q,vec3(x-w,y,0),vec3(x+w,y+h,1.6)),m,.05);}
void bulbs(vec3 q,float y){float s=mod(q.x,13.)-6.5;float yy=y-1.6*(1.-s*s/42.);A(max(length(q.yz-vec2(yy,2.4))-.45,-q.x),INK,.1);float i=floor(q.x/6.5);vec3 b=vec3(mod(q.x,6.5)-3.25,q.y-yy+1.4,q.z-2.8);float m=mod(i,4.);A(max(sph(b,1.25),-q.x)*.8,m<1.?AMBERG:m<2.?CORAL:m<3.?LEAF:BLUEG,.4,.9);}
#ifdef OPR
#ifndef MORE
// Enamel pails for the leaking roof. The rim catches the light above the water.
void pail(vec3 p,float color){
  float r=length(p.xz);
  A(max(abs(r-4.3-.13*p.y)-.65,abs(p.y-5.)-5.)*.95,color);
  A(length(vec2(r-5.6,p.y-10.))-.8,STEEL,.3);
  A(cylY(p-vec3(0,3,0),4.7,3.),TEAL,-.24);
  A(max(abs(length(p.xy-vec2(0,9))-6.)-.55,abs(p.z)-.55),STEEL,.24);
}
#endif
void model(vec3 p){vec3 q=p;vec3 z=q.zyx;shell(q,WALLG,FLOORW,vec2(1,1),vec2(DZ,DX));if(q.y>50.)return;
  rug(q,vec3(45,0,50),vec2(33,20),RUG);chairD(q-vec3(46,0,50));stool(q-vec3(21,0,69),CORAL);
#ifndef MORE
  // Silver tape across the split in the seat, only on the secondhand chair.
  vec3 tapeStrip=q-vec3(45,12.5,0);
  A(max(abs(tapeStrip.x+.32*(q.z-50.))-2.,length(vec2(tapeStrip.y,(q.z-50.)*.42))-3.)*.4,STEEL,.32);
  pail(q-vec3(102,0,20),CORAL);pail(q-vec3(22,0,101),TEAL);
#endif
  counter(q-vec3(4,0,1),44.,15.,WOOD);screen(q-vec3(14,15.5,7),BLUEG);vec3 k=q-vec3(33,15.5,7);A(max(rbox(k-vec3(0,-.6,0),vec3(6,1.4,4),1.),-rbox(k-vec3(0,1.,0),vec3(4.6,1.6,2.8),1.)),STEEL,.15);A(min(cap(k,vec3(0,0,-4.4),vec3(0,5,-4.4),.7),cap(k,vec3(0,5,-4.4),vec3(0,4.6,-1.),.7)),STEEL,.3);A(cylY(q-vec3(24,17.6,5),1.3,2.),TEAL,.1);
  winn(q,90.,20.,8.,17.);frame(q,26.,27.,5.,11.,ENAMEL);frame(q,41.,29.,3.4,8.,CORAL);winn(z,42.,20.,9.,17.);frame(z,86.,25.,6.,12.,TEAL);bulbs(q,43.);
  shelf(q,vec3(82,0,1),24.,2.,2.,3.);plant(q-vec3(8,0,102),2.);plant((q-vec3(87,19.5,5))/.55,5.);R.x*=1.;}
#endif
#ifdef WAIT
void model(vec3 p){vec3 q=p;vec3 z=q.zyx;shell(q,WALLR,FLOORW,vec2(1,0),vec2(DZ,DX));if(q.y>50.&&q.x>16.)return;
  // the fireplace on the left wall
  vec3 f=z-vec3(58,0,0);rb(f,vec3(-13,0,0),vec3(13,25,8),.6,BRICK,(mod(f.y,4.)<.9||mod(f.x+floor(f.y/4.)*3.5,7.)<.9)?-.24:.04);A(max(max(length(vec2(f.x,max(f.y-9.,0.)))-7.6,-f.y),abs(f.z-6.)-3.)-.2,INK,-.3);rb(f,vec3(-16,25,0),vec3(16,28,10.5),.6,WOOD,.2);bx(f,vec3(-8,28,0),vec3(8,60,5.5),BRICK,(mod(f.y,4.)<.9||mod(f.x+floor(f.y/4.)*3.5,7.)<.9)?-.2:.04);rb(f,vec3(-11,-.5,5),vec3(11,1,14),.4,STONE,.1);
  A(cap(f,vec3(-5,2.4,8),vec3(5,2.4,8.6),1.4),BARK);A(cap(f,vec3(-4,4,8.4),vec3(4,5,8),1.2),BARK,.1);
  A(cylY(f-vec3(-11,30.5,5),1.5,2.5),CREAM);A(sph(f-vec3(-11,34.4,5),1.1),AMBERG,.6,1.);A(cylY(f-vec3(11,30,5),1.5,2.),CREAM);A(sph(f-vec3(11,33.4,5),1.1),AMBERG,.6,1.);
  rug(q,vec3(35,0,46),vec2(26,20),RUG);
  // sofa with its back to the far partition, an armchair, a low table
  sofa(q-vec3(11,0,2),42.,CORAL);A(rbox(q-vec3(16,11,7),vec3(3.2,3.2,1.8),1.2),BRASS,.1);{vec3 a=vec3(q.z,q.y,-q.x);sofa(a-vec3(30,0,-96),20.,TEAL);}
  {vec3 o=q;q-=vec3(-6,0,6);A(cylY(q-vec3(42,7,34),9.,.8)-.4,WOOD,.18+.05*sin(length(q.xz-vec2(42,34))*2.));for(float i=0.;i<3.;i++){float a=i*2.1;A(cap(q,vec3(42.+cos(a)*6.,0,34.+sin(a)*6.),vec3(42.+cos(a)*5.,6,34.+sin(a)*5.),.9),WOODD);}bx(q,vec3(36,8,30),vec3(42,9,37),BLUEG,.1);bx(q,vec3(37,9,31),vec3(43,9.8,36),CORAL,.12);A(cylY(q-vec3(46.5,9.6,33),1.7,1.6),WHITE,-.05);A(cylY(q-vec3(46.5,11.1,33),1.2,.3),WOODD);q=o;}
  // the check-in desk
  vec3 d=q-vec3(14,0,91);rb(d,vec3(0,0,0),vec3(30,13,8),.8,WOOD,mod(d.x,7.5)<1.?-.24:.03);rb(d,vec3(-1.4,13,-1.4),vec3(31.4,15,9.4),.6,CREAM,.14);{vec3 s=d-vec3(9,15,3);s.z=-s.z;screen(s,BLUEG);}A(max(sph(d-vec3(24,15,5),2.4),-(d.y-15.)),BRASS,.25);A(cylY(d-vec3(18.5,17,4),1.4,2.),TEAL);for(float i=0.;i<3.;i++)A(cap(d,vec3(18.5,18,4),vec3(17.+i*1.6,22,4.+i*.5),.4),i<1.?CORAL:i<2.?BLUEG:BRASS,.2);
  shelf(z,vec3(3,0,1),18.,4.,1.,7.);winn(z,93.,19.,8.,16.);bulbs(z,43.);plant(q-vec3(7,0,80),4.);
  // cat basket by the fire
  A(torY(q-vec3(18,2,61)*vec3(1,1,1),1.,.1)+99.,WOOD);}
#endif
#ifdef STERI
void model(vec3 p){vec3 q=p;shell(q,WALLB,TILEB,vec2(0,1),vec2(DZ,DX));if(q.y>50.)return;vec3 o=q;q.x-=clamp(q.x-31.,0.,14.);q.x-=clamp(q.x-53.,0.,14.);
  counter(q-vec3(4,0,1),76.,15.,CLOTH2);
  vec3 a=q-vec3(20,15.6,7);rb(a,vec3(-9,0,-6),vec3(9,15,5.4),1.6,STEEL,.1);A(cylZ(a-vec3(-1.6,7.5,5.4),5.6,1.2)-.4,STEEL,-.1);A(cylZ(a-vec3(-1.6,7.5,6.6),4.,.7),AMBERG,.35,.9);A(cap(a,vec3(-6,7.5,7.6),vec3(3,7.5,7.6),.7),INK,.1);for(float i=0.;i<3.;i++)A(sph(a-vec3(7,11.-i*3.,5.6),.9),i<1.?LEAF:i<2.?AMBERG:CORAL,.4,.8);
  vec3 b=q-vec3(43,15.6,7);A(max(rbox(b-vec3(0,-.6,0),vec3(8,1.4,4.4),1.),-rbox(b-vec3(0,1.,0),vec3(6.6,1.6,3.2),1.)),STEEL,.15);A(max(rbox(b-vec3(0,-.4,0),vec3(6.6,.5,3.2),.3),-1e3),BLUEG,.3+.2*n3(b*.8),.2);A(min(cap(b,vec3(0,0,-4.6),vec3(0,7,-4.6),.8),cap(b,vec3(0,7,-4.6),vec3(0,6,-.6),.8)),STEEL,.3);
  for(float i=0.;i<3.;i++){vec3 t=q-vec3(62,16.6+i*3.1,7);rb(t,vec3(-7,-.6,-4),vec3(7,1.4,4),.5,i<1.?TEAL:i<2.?CORAL:STEEL,.12);if(i>1.)for(float k=0.;k<4.;k++)A(cap(t,vec3(-5.+k*3.2,1.8,-3),vec3(-5.+k*3.2,1.8,3),.5),WHITE,.1);}
  for(float i=0.;i<2.;i++){float y=27.+i*0.;}bx(q,vec3(32,29,0),vec3(74,30.6,8),WOOD,.18);for(float i=0.;i<6.;i++){vec3 c=q-vec3(36.+i*6.9,30.6,4.);rb(c,vec3(-2.6,0,-2.6),vec3(2.6,5.+1.5*h11(i),2.6),.5,mod(i,3.)<1.?PAPER:mod(i,3.)<2.?TEAL:BLUEG,abs(c.y-2.5)<.8?.25:.0);}
  frame(q,20.,34.,6.,8.,TEAL);q=o;bulbs(q,43.);
  // drying table and a cart
  vec3 t=q-vec3(56,0,50);A(rbox(t-vec3(0,11,0),vec3(16,1.,8),.5),CREAM,.12);for(float i=0.;i<4.;i++){vec2 g=vec2(mod(i,2.)*2.-1.,floor(i/2.)*2.-1.)*vec2(14,6);A(cap(t,vec3(g.x,0,g.y),vec3(g.x,10,g.y),1.),STEEL);}A(rbox(t-vec3(0,4,0),vec3(14,.7,6),.4),STEEL,.05);for(float i=0.;i<5.;i++){vec3 s=t-vec3(-11.+i*5.5,13,0);A(cap(s,vec3(0,0,-4),vec3(0,0,3),.7),STEEL,.35);A(cap(s,vec3(0,0,1),vec3(0,0,5),1.),i<2.?TEAL:i<4.?CORAL:BRASS,.1);}for(float i=0.;i<3.;i++)rb(t,vec3(-12.+i*9.,4.7,-4),vec3(-5.+i*9.,8.4,4),.5,mod(i,2.)<1.?PAPER:BLUEG,.05);
  vec3 c=q-vec3(97,0,42);for(float i=0.;i<3.;i++){rb(c,vec3(-6,2.+i*6.,-8),vec3(6,3.4+i*6.,8),.4,STEEL,.12);rb(c,vec3(-4,3.4+i*6.,-6),vec3(3,6.+i*6.,-1),.5,i<1.?CORAL:TEAL,.05);A(cylY(c-vec3(0,5.+i*6.,4),2.,1.8),i<1.?BLUEG:WHITE,0.);}for(float i=0.;i<4.;i++){vec2 g=vec2(mod(i,2.)*2.-1.,floor(i/2.)*2.-1.)*vec2(5.6,7.6);A(cap(c,vec3(g.x,1,g.y),vec3(g.x,18,g.y),.6),STEEL);}
  stool(q-vec3(32,0,62),TEAL);plant(q-vec3(9,0,27),6.);}
#endif
#ifdef XRAY
void model(vec3 p){vec3 q=p;shell(q,LILAC,TILEB,vec2(0,1),vec2(DZ,DX));if(q.y>50.)return;rug(q,vec3(44,0,50),vec2(27,19),CLOTH2);
  // panoramic machine: column, arm, two heads, chin rest
  vec3 m=q-vec3(42,0,42);vec3 o=q;q.x-=clamp(q.x-42.,0.,26.);A(cylY(m-vec3(0,1.2,0),10.,1.)-.4,STEEL,0.);rb(m,vec3(-4,0,-9),vec3(4,40,-3),1.,CREAM,.06);rb(m,vec3(-4.6,32,-10),vec3(4.6,38,8),1.6,CREAM,.14);rb(m,vec3(-13,31,1),vec3(13,35,6),1.4,CREAM,.1);A(rbox(m-vec3(-12,25,3.5),vec3(3.6,8,4.4),1.6),CREAM,.04);A(rbox(m-vec3(12,25,3.5),vec3(2.6,9,5.4),1.6),TEAL,.08);A(rbox(m-vec3(-8.2,24,3.5),vec3(.7,5,1.6),.4),BLUEG,.5,1.);A(cap(m,vec3(0,3,2),vec3(0,19,2),1.1),STEEL);A(rbox(m-vec3(0,20,3),vec3(4,1.,2.4),.6),TEAL,.15);for(float s=-1.;s<2.;s+=2.)A(cap(m,vec3(s*4.,20,3),vec3(s*4.6,17,7),.9),INK,.1);A(rbox(m-vec3(0,27,-2.6),vec3(2.4,2.,.6),.3),BLUEG,.4,.8);
  // light boxes with films
  for(float i=0.;i<3.;i++){vec3 b=q-vec3(56.+(i-1.)*0.,24.+0.*i,0);float x=50.+i*11.5;vec3 r=q-vec3(x,31,1.4);if(i<2.5){rb(r,vec3(-5.4,-7.6,-2),vec3(5.4,7.6,1),.5,STEEL,0.);vec2 u=r.xy;float t=1e3;for(float k=-1.;k<2.;k++){vec2 v=u-vec2(k*3.,0);t=min(t,max(abs(v.x)-1.1,abs(v.y-2.)-2.2));t=min(t,max(abs(abs(v.x)-.6)-.5,abs(v.y+2.4)-2.4));}A(inBox(r,vec3(-4.6,-6.8,0),vec3(4.6,6.8,1.6)),BLUEG,t<0.?.55:-.12,t<0.?.9:.35);}}
  counter(q-vec3(46,0,1),36.,14.,WOOD);screen(q-vec3(54,14.5,7),BLUEG);screen(q-vec3(70,14.5,7),LEAF);rb(q,vec3(58,14.6,8),vec3(66,15.6,11.5),.3,INK,.2);
  winn(q,22.,20.,8.,17.);q=o;bulbs(q,43.);
  // lead aprons on a rack
  vec3 a=q-vec3(98,0,48);A(cylY(a-vec3(0,.8,0),4.5,.5)-.4,STEEL);A(cap(a,vec3(0,0,0),vec3(0,27,0),.9),STEEL);A(cap(a,vec3(0,27,-8),vec3(0,27,8),.8),STEEL);for(float s=-1.;s<2.;s+=2.){vec3 v=a-vec3(0,17,s*5.);A(rbox(v,vec3(1.8,9.,3.8+.8*(-v.y/9.)),1.2),s<0.?CORAL:TEAL,abs(v.y-3.)<.7?-.25:.04);}
  stool(q-vec3(84,0,24),CORAL);plant(q-vec3(8,0,103),8.);}
#endif
#ifdef PHARM
void model(vec3 p){vec3 q=p;vec3 z=q.zyx;shell(q,WALLR,FLOORW,vec2(0,0),vec2(DZ,DX));if(q.y>40.){R.x=min(R.x,q.y-38.);return;}rug(q,vec3(29,0,62),vec2(24,14),RUG);
  shelf(q,vec3(4,0,1),46.,3.,2.,1.);shelf(z,vec3(9,0,1),26.,3.,2.,5.);
  // the counter with a mortar, scales and jars
  vec3 d=q-vec3(12,0,42);rb(d,vec3(0,0,0),vec3(34,13,9),.8,CORAL,mod(d.x,8.5)<1.?-.24:.02);rb(d,vec3(-1.4,13,-1.4),vec3(35.4,15,10.4),.6,WOOD,.2);vec2 cr=abs(d.xy-vec2(17,7));if(min(max(cr.x-1.3,cr.y-4.2),max(cr.x-4.2,cr.y-1.3))<0.)bx(d,vec3(10,1,8),vec3(24,12,9.6),LEAF,.3);
  A(max(sph(d-vec3(7,18.4,4.5),3.4),d.y-18.8),STONE,.1);A(cap(d,vec3(7,18,4.5),vec3(10,23,4),.9),STONE,.2);A(cylY(d-vec3(20,16,4.5),2.6,.8),BRASS);A(cap(d,vec3(20,16,4.5),vec3(20,23,4.5),.6),BRASS,.1);A(cap(d,vec3(15.6,22,4.5),vec3(24.4,23,4.5),.5),BRASS,.15);A(cylY(d-vec3(15.6,18.6,4.5),2.1,.5),BRASS,.2);A(cylY(d-vec3(24.4,19.6,4.5),2.1,.5),BRASS,.2);for(float i=0.;i<2.;i++){vec3 j=d-vec3(28.+i*4.6,18,3.+i*2.);A(cylY(j,2.,3.),i<1.?LILAC:LEAF,j.y>-1.&&j.y<1.4?.45:.05,.08);A(cylY(j-vec3(0,3.4,0),1.6,.7),WOOD,.2);}
  // the glowing cross on its post
  vec3 c=q-vec3(100,0,101);A(cap(c,vec3(0,0,0),vec3(0,24,0),1.3),WOODD);vec3 k=c-vec3(0,30,0);k.xz=rot(-.785)*k.xz;vec2 u=abs(k.xy);float x=max(min(max(u.x-2.2,u.y-6.4),max(u.x-6.4,u.y-2.2)),abs(k.z)-1.8);A(x-.8,CREAM,-.05);A(max(min(max(u.x-1.8,u.y-6.),max(u.x-6.,u.y-1.8)),abs(k.z)-3.),LEAF,.5,1.);
  // crates, a ladder on the shelf, dried herbs
  vec3 e=q-vec3(12,5,101);A(rbox(e,vec3(6,5,6),.5),WOOD,(max(abs(e.x),abs(e.z))>4.6||abs(e.y)>3.6)?.1:-.18);for(float i=0.;i<5.;i++)A(sph(e-vec3(-3.+i*1.6,5.6+h11(i),-2.+4.*h11(i+3.)),1.7),i<2.?LEAF:i<4.?AMBERG:CORAL,.05);vec3 g=q-vec3(26,3.5,102);A(rbox(g,vec3(5,3.5,5),.5),WOOD,(max(abs(g.x),abs(g.z))>3.8)?.1:-.18);plant(q-vec3(98,0,13),9.);stool(q-vec3(42,0,24),TEAL);}
#endif
#ifdef FOLK
#ifndef GARB
#define GARB 0
#endif
// GARB, what they came in: 0 as they are indoors and in spring, 1 a coat, a scarf and a knitted cap, 3 a sun hat, 4 a scarf
// P: 0 walk phase 1 pose (0 walk 1 idle 2 sit 3 work 4 lie) 2 facing back 3 hair kind
#ifdef KID
#define FS .66
#else
#define FS .84
#endif
void folk(vec3 p);
void model(vec3 p){folk(p/FS);R.x*=FS;}
void folk(vec3 p){float w=sin(P[0]),po=P[1];if(P[2]>.5)p.xz=-p.xz;float hip=9.;vec3 q=p;float bob=po<.5?abs(cos(P[0]))*1.:po<1.5?.35*w:0.;
  if(po>3.5){ // lying back in the chair, head toward -x
    A(cap(p,vec3(-5,16,0),vec3(-16,22,0),4.4),CLOTH1,.05);A(cap(p,vec3(-3,15.6,-2),vec3(9,15.6,-2),2.4),CLOTH2);A(cap(p,vec3(-3,15.6,2.4),vec3(9,15.6,2.4),2.4),CLOTH2,.05);A(cap(p,vec3(9,15.6,2.4),vec3(17,13.,2.4),2.1),CLOTH2,.03);A(cap(p,vec3(9,15.6,-2),vec3(17,13,-2),2.1),CLOTH2);A(sph(p-vec3(19.5,13.4,2.6),2.4),WOODD);A(sph(p-vec3(19.5,13.4,-2),2.4),WOODD);vec3 h=p-vec3(-21.5,26.,0);A(sph(h,5.4),SKIN1,.05);A(max(sph(h,6.),(h.x+1.+h.y*.4))*.9,HAIR,.05);A(min(sph(h-vec3(2.6,4.4,2.2),.9),sph(h-vec3(2.6,4.4,-2.2),.9)),INK);A(rbox(p-vec3(-11,22.4,0),vec3(4.5,1.,4.4),.8),PAPER,.1);A(cap(p,vec3(-13,21,4.8),vec3(-5,18.5,6.4),1.8),CLOTH1);A(sph(p-vec3(-4,18.6,6.4),1.9),SKIN1);return;}
  if(po>1.5&&po<2.5){hip=9.;}
  p.y-=bob;vec3 a=vec3(-2.7,hip,0),b=vec3(2.7,hip,0),fa=vec3(-2.8,1.8-bob+max(0.,w)*2.,w*4.),fb=vec3(2.8,1.8-bob+max(0.,-w)*2.,-w*4.);
  if(po>1.5&&po<2.5){fa=vec3(-2.9,1.8,8.4);fb=vec3(2.9,1.8,8.4);A(cap(p,a,vec3(-2.9,8.6,7.),2.5),CLOTH2);A(cap(p,b,vec3(2.9,8.6,7.),2.5),CLOTH2,.04);a=vec3(-2.9,8.6,7.);b=vec3(2.9,8.6,7.);}else if(po>.5){fa=vec3(-2.8,1.8-bob,0);fb=vec3(2.8,1.8-bob,0);}
  A(cap(p,a,fa,2.4),CLOTH2,-.02);A(cap(p,b,fb,2.4),CLOTH2,.03);A(ell(p-fa-vec3(0,-.3,1.1),vec3(2.4,1.9,3.4)),WOODD,.1);A(ell(p-fb-vec3(0,-.3,1.1),vec3(2.4,1.9,3.4)),WOODD,.1);
  float t=smin(ell(p-vec3(0,14.5,0),vec3(6.,6.8,4.9)),cap(p,vec3(-3.4,18,0),vec3(3.4,18,0),2.8),3.);A(t,CLOTH1,.03+(abs(p.x)<.5&&p.z>0.?-.22:0.));
#if GARB==1||GARB==4
  A(torY(p-vec3(0,20.4,0),3.4,1.9),P[3]>1.5?CORAL:P[3]>.5?AMBERG:CREAM,.08*sin(atan(p.z,p.x)*8.)-(P[3]>.5&&P[3]<1.5?.2:0.));A(cap(p,vec3(2,20,3.6),vec3(2.6,13,5.6),1.4),P[3]>1.5?CORAL:P[3]>.5?AMBERG:CREAM,mod(p.y,3.)<1.?-.2:.05);
#else
  A(torY(p-vec3(0,20.2,0),3.,.9),CLOTH1,.24);
#endif
#if GARB==1
  A(max(cone(p,vec3(0,15,0),vec3(0,6.4,0),5.6,6.8),-p.y+6.)*.8,CLOTH1,abs(p.x)<.6&&p.z>0.?-.25:-.03);
#endif
  vec3 ha=vec3(-6.8,11.-w*0.,-w*3.6),hb=vec3(6.8,11,w*3.6);if(po>1.5&&po<2.5){ha=vec3(-4,11.6,7);hb=vec3(4,11.6,7);}else if(po>2.5){ha=vec3(-3.4,17.+w*.8,8.6);hb=vec3(4.4,17.6-w*.8,8.);}
  A(cap(p,vec3(-5.6,17.6,0),ha,2.1),CLOTH1,-.06);A(cap(p,vec3(5.6,17.6,0),hb,2.1),CLOTH1,-.02);A(sph(p-ha,2.1),SKIN1);A(sph(p-hb,2.1),SKIN1);
  vec3 h=p-vec3(0,27.2,.3);if(po>2.5){h.yz=rot(-.25)*h.yz;}
#ifdef KID
  h=(h-vec3(0,.6,0))/1.16;
#endif
 float hd=rbox(h,vec3(6.6,6.2,5.9),5.2);float m=SKIN1,bi=.06;if(h.z>1.){vec2 f=vec2(abs(h.x),h.y);if(length((f-vec2(2.7,-.3))/vec2(1.,1.5))<1.){m=INK;bi=-.3;}else if(length((f-vec2(4.4,-2.6))/vec2(1.4,1.))<1.){m=PINK;bi=0.;}else if(abs(h.x)<1.3&&abs(h.y+2.9)<.6){m=MOUTH;bi=0.;}}A(hd,m,bi);
  float k=P[3];
#if GARB==1
  bool hat=true;
#elif GARB==4
  bool hat=k>1.5;
#else
  bool hat=false;
#endif
  if(hat){A(max(rbox(h-vec3(0,1.2,0),vec3(7.3,6.6,6.6),5.6),-(h.y-1.9)),CAPT,.12*sin(atan(h.z,h.x)*14.));A(max(rbox(h-vec3(0,1.2,0),vec3(7.9,6.9,7.2),5.8),abs(h.y-2.6)-1.3),CREAM,.1*sin(atan(h.z,h.x)*16.));A(sph(h-vec3(0,9,0),2.4),CREAM,.12);A(max(rbox(h-vec3(0,-.4,-1.6),vec3(6.9,5.6,5.2),4.6),h.z-.5),HAIR,0.);}
  else{float hr=rbox(h-vec3(0,1.,-.7),vec3(7.2,6.9,6.6),5.6);hr=max(hr,-max(max(-(h.z-1.4),h.y-2.6-.9*sin(h.x*.9+1.)),-(9.-abs(h.x))*.0-1e2));A(hr,HAIR,.1*sin(h.x*1.6+h.y*.4));if(k>1.5){A(max(rbox(h-vec3(0,-1.4,-1.),vec3(8.,6.4,5.8),4.8),h.z-1.6),HAIR,-.03);}
#if GARB==3
    A(cylY(h-vec3(0,4.2,-.2),10.4,.35)-.35,CREAM,-.04+.05*sin(length(h.xz)*3.));A(max(rbox(h-vec3(0,5.4,-.2),vec3(6.6,4.8,6.2),4.4),4.2-h.y),CREAM,.08);A(max(rbox(h-vec3(0,5.4,-.2),vec3(7.,5.,6.6),4.6),abs(h.y-5.6)-1.),k>1.5?TEAL:k>.5?CORAL:BLUEG,.05);}
  if(false){
#endif
    if(k>.5&&k<1.5){A(sph(h-vec3(0,7.6,-2.6),3.6),HAIR,.1);A(torY(h-vec3(0,5.6,-2),2.8,.9),CORAL);}else A(ell(h-vec3(1.6,6.4,1.6),vec3(5.,2.2,4.6)),HAIR,.12);}
}
#endif
#ifdef AWARD
// what a shelf of three milestones earns (src/boards/pocket/data/milestones.js), on a small shelf on the wall it faces +x from. All BRASS, which the game swaps for copper and silver until the third. P: 0 lantern 1 book 2 anchor
// 3 flag on a peak 4 boat 5 flower 6 clipboard 7 heart 8 key 9 paintbrush 10 candy 11 paw 12 top hat 13 magnifying glass 14 pin 15 graduate's cap. 16: the notice board that stands in the front yard
float sg(vec2 p,vec2 a,vec2 b,float r){vec2 q=p-a,c=b-a;return length(q-c*clamp(dot(q,c)/dot(c,c),0.,1.))-r;}float ex(float d,float x,float h){return length(max(vec2(d,abs(x)-h),0.))+min(max(d,abs(x)-h),0.);}
void model(vec3 p){float k=P[0];
  if(k>15.5){ // two posts, a small roof, cork, and papers pinned to it
    for(float i=-1.;i<2.;i+=2.)A(rbox(p-vec3(0,13.,i*11.5),vec3(1.2,13.,1.2),.3),WOODD,.05);A(rbox(p-vec3(0,17.5,0),vec3(1.1,8.,11.),.3),WOOD,.1);A(rbox(p-vec3(.5,17.5,0),vec3(1.,6.8,9.8),.1),ROPE,.02+(h11(floor(p.y*1.3)*9.+floor(p.z*1.3)*5.)>.8?-.12:0.));
    vec3 r=p-vec3(0,27.,0);r.z=abs(r.z);A(rbox(vec3(r.x,r.y+r.z*.26-1.,r.z-6.),vec3(3.6,.8,8.),.3)*.9,CAPR,mod(p.z+20.,4.)<.7?-.2:.05);
    for(float i=0.;i<4.;i++){vec3 c=vec3(1.6,i==1.?19.6:i==3.?13.8:i==0.?20.:14.4,i==0.?-6.:i==1.?.4:i==2.?-4.6:6.2);vec3 e=p-c;e.yz=rot((i-1.4)*.07)*e.yz;vec2 b=i==0.?vec2(3.2,2.5):i==1.?vec2(2.7,3.):i==2.?vec2(2.6,3.2):vec2(2.9,3.8);float l=mod(e.y+9.,1.5)<.5&&abs(e.z)<2.&&e.y<1.6?-.34:.06;A(rbox(e,vec3(.35,b),.1),i==2.?AMBERG:i==3.?SNOW:PAPER,l);A(sph(e-vec3(.6,b.x-.5,0),.75),i==1.?TEAL:CORAL,.25);}
    return;}
  A(rbox(p-vec3(4.6,1.2,0),vec3(4.6,.9,6.6),.3),WOOD,.02);A(cap(p,vec3(1.,.4,3.6),vec3(5.,.4,3.6),.6),WOODD);A(cap(p,vec3(1.,.4,-3.6),vec3(5.,.4,-3.6),.6),WOODD);
  vec3 q=(p-vec3(4.8,2.1,0))/1.55;q=vec3(q.x*.82+q.z*.57,q.y,q.z*.82-q.x*.57);vec2 u=vec2(-q.z,q.y); // half as big again, and turned toward whoever's looking
  if(k<.5){A(cylY(q-vec3(0,.7,0),3.2,.7),BRASS);A(cylY(q-vec3(0,4.4,0),2.1,3.),AMBERG,.2,.5);for(float i=0.;i<4.;i++){float a=i*1.571+.785;A(cap(q,vec3(cos(a)*2.6,1.,sin(a)*2.6),vec3(cos(a)*2.6,7.6,sin(a)*2.6),.42),BRASS,.05);}A(cone(q,vec3(0,7.6,0),vec3(0,9.6,0),3.1,.9)*.9,BRASS,.08);A(ex(abs(length(u-vec2(0,11.4))-1.4)-.4,q.x,.45),BRASS,.15);}
  else if(k<1.5){vec3 r=q-vec3(0,5.6,0);r.xy=rot(.25)*r.xy;float s=abs(r.z);float c=.22*s;A(rbox(vec3(r.x-c+.7,r.y,s-2.9),vec3(.5,4.9,3.1),.2)*.9,BRASS,.02);A(rbox(vec3(r.x-c,r.y,s-2.7),vec3(.6,4.3,2.7),.2)*.9,PAPER,mod(r.y+9.,1.5)<.45&&s>.7&&s<4.5?-.3:.1);}
  else if(k<2.5){float d=sg(u,vec2(0,1.6),vec2(0,9.),.75);d=min(d,sg(u,vec2(-2.4,8.),vec2(2.4,8.),.6));d=min(d,abs(length(u-vec2(0,10.6))-1.35)-.45);vec2 w=u-vec2(0,5.4);d=min(d,max(abs(length(w)-4.3)-.75,w.y+1.2));d=min(d,sg(vec2(abs(u.x),u.y),vec2(4.7,5.2),vec2(3.1,4.6),.6));A(ex(d,q.x,.9),BRASS,.08);A(cylY(q-vec3(0,.5,0),2.8,.5),WOODD);}
  else if(k<3.5){A(max(ex(max(abs(u.x)*.86+u.y*.5-3.6,-u.y),q.x,2.2)*.9,-u.y),STONE,u.y>4.8?.5:h11(floor(u.x*.8)+floor(u.y*.7)*7.)*.2-.1);A(ex(max(abs(u.x+2.6)*.86+u.y*.5-2.3,-u.y),q.x-.8,1.8)*.9,STONE,-.05);A(cap(q,vec3(0,6.,0),vec3(0,12.4,0),.42),BRASS);A(ex(max(max(-(-u.x),(-u.x)-5.),abs(u.y-10.7-.3*sin(u.x*1.4))-1.8+(-u.x)*.25),q.x,.5)*.8,BRASS,.12);}
  else if(k<4.5){vec3 r=q-vec3(0,2.2,0);float hull=max(ell(r-vec3(0,.6,0),vec3(2.5,2.6,5.2)),r.y-.6);A(hull,BRASS,r.y>-.1?.15:0.);A(cap(q,vec3(0,2.,0),vec3(0,12.,0),.4),WOODD);float t=q.y-3.8;A(ex(max(max(-u.x+.5,-(t)),u.x*1.6+t-7.4),q.x-.3*u.x*.4,.4)*.75,BRASS,.12);A(ex(max(max(u.x+.5,-(t)),-u.x*2.4+t-6.4),q.x,.4)*.65,PAPER,.05);}
  else if(k<5.5){A(cone(q,vec3(0,.8,0),vec3(0,3.6,0),1.9,2.5)*.95,WOODD,.05);A(cap(q,vec3(0,3.4,0),vec3(0,7.6,0),.5),LEAF);A(ell(q-vec3(0,5.2,-1.9),vec3(.7,.8,1.7)),LEAF,.1);A(ell(q-vec3(0,4.8,1.8),vec3(.7,.8,1.6)),LEAF,.05);vec2 w=u-vec2(0,9.);float a=atan(w.x,w.y),l=length(w);A(ex(l-2.6-.9*cos(a*6.),q.x-.4,.8)*.7,BRASS,.05+(l<2.?-.1:.08));A(sph(q-vec3(1.2,9.,0),1.4),CORAL,.15);}
  else if(k<6.5){vec3 r=q-vec3(-.4,6.,0);r.xy=rot(.18)*r.xy;A(rbox(r,vec3(.6,5.9,4.4),.4),BRASS);A(rbox(r-vec3(.5,-.5,0),vec3(.5,4.8,3.6),.1),PAPER,mod(r.y+9.2,1.9)<.6&&abs(r.z)<2.5&&r.y<2.7?-.34:.08);A(rbox(r-vec3(.9,5.1,0),vec3(.7,.9,1.9),.3),STEEL,.1);vec2 c=vec2(-r.z,r.y+2.2);A(ex(min(sg(c,vec2(-1.2,0),vec2(-.2,-1.2),.45),sg(c,vec2(-.2,-1.2),vec2(2.,1.8),.45)),r.x-1.,.35),TEAL,.1);}
  else if(k<7.5){vec3 r=q-vec3(0,6.4,0);vec2 w=vec2(abs(u.x),u.y-6.4);float d=min(length(w-vec2(1.75,1.5))-2.5,max(w.x*.76+-w.y*.65-2.85,w.y+.1));A(smax(d,abs(r.x)-1.7,.8)*.9,BRASS,.1);A(sph(r-vec3(1.5,2.2,1.9),.75),WHITE,.3,.1);A(cylY(q-vec3(0,.8,0),2.4,.8),WOODD);}
  else if(k<8.5){float d=abs(length(u-vec2(0,9.4))-2.2)-.85;d=min(d,sg(u,vec2(0,7.),vec2(0,1.),.8));d=min(d,box(vec3(u-vec2(1.6,1.6),0),vec3(1.5,.7,1.)));d=min(d,box(vec3(u-vec2(1.4,3.9),0),vec3(1.2,.65,1.)));A(ex(d,q.x,.9),BRASS,.08);}
  else if(k<9.5){vec3 r=q-vec3(0,1.6,0);r.yz=rot(-.42)*(r.yz-vec2(0,2.));A(cap(r,vec3(0,0,0),vec3(0,6.4,0),.75),WOODD,.05);A(rbox(r-vec3(0,7.4,0),vec3(1.1,1.2,1.7),.3),STEEL,.1);A(smax(rbox(r-vec3(0,9.6,0),vec3(1.2,1.7,1.9),.5),-(r.y-7.),.2),BRASS,mod(r.z*2.,1.6)<.5?-.12:.12);A(cylY(q-vec3(0,1.3,-1.8),2.6,1.3),BRASS);A(cylY(q-vec3(0,2.6,-1.8),2.1,.2),CORAL,.15);}
  else if(k<10.5){vec3 r=q-vec3(0,5.6,0);r.yz=rot(.35)*r.yz;float s=sph(r,3.3);float st=mod(atan(r.x,r.z)*1.273+r.y*.5+20.,2.);A(s,st<1.?BRASS:CORAL,.08);float z=abs(r.z)-2.9;A(max(abs(r.x)-.5,max(abs(r.y)-.7-z*.75,abs(z-1.4)-1.4))*.75,BRASS,.12-(mod(r.y*2.+9.,1.4)<.4?.2:0.));}
  else if(k<11.5){vec3 r=q-vec3(0,5.6,0);A(rbox(r,vec3(.7,5.4,5.),1.6),BRASS,.0);vec2 w=u-vec2(0,4.4);float d=length(w*vec2(.85,1.))-1.75;for(float i=0.;i<4.;i++){float a=(i-1.5)*.62;d=min(d,length(w-vec2(sin(a),cos(a))*3.6)-.95);}A(ex(d,r.x-.7,.6),WOODD,-.1);}
  else if(k<12.5){A(cylY(q-vec3(0,1.,0),5.,.55),BRASS,.02);A(cylY(q-vec3(0,5.2,0),3.2,3.9)*.95,BRASS,.05);A(cylY(q-vec3(0,2.8,0),3.35,.9),CORAL,.05);A(cylY(q-vec3(0,9.,0),2.7,.3),BRASS,.2);}
  else if(k<13.5){vec3 r=q-vec3(0,8.,0);float l=length(u-vec2(0,8.));A(ex(abs(l-3.4)-.75,r.x,.9),BRASS,.08);A(ex(l-3.,r.x,.4),GLASS,u.x+u.y<7.6?.05:.35);A(cap(q,vec3(0,4.,0),vec3(0,.9,0),.95),WOODD,.08);}
  else if(k<14.5){vec3 r=q-vec3(0,5.8,0);r.yz=rot(.3)*r.yz;A(cylY(r-vec3(0,4.2,0),3.2,.9),BRASS,.12);A(cone(r,vec3(0,3.4,0),vec3(0,1.,0),1.7,2.)*.95,BRASS);A(cylY(r-vec3(0,.2,0),3.1,.6),BRASS,.05);A(cone(r,vec3(0,-.2,0),vec3(0,-5.,0),.55,.12)*.9,STEEL,.1);A(rbox(q-vec3(0,.4,0),vec3(2.6,.4,3.),.1),TEAL,.1);}
  else{A(cone(q,vec3(0,1.4,0),vec3(0,5.6,0),2.9,2.9),BRASS,-.05);vec3 r=q-vec3(0,7.4,0);r.xz=rot(.785)*r.xz;A(rbox(r,vec3(4.4,.5,4.4),.1)*.95,BRASS,.12);A(sph(q-vec3(0,8.1,0),.7),CORAL,.1);A(cap(q,vec3(0,8.,0),vec3(3.6,7.8,3.),.32),CORAL);A(cone(q,vec3(3.6,7.8,3.),vec3(3.8,3.6,3.2),.45,1.),CORAL,.1);}}
#endif
#ifdef THANKS
// what patients leave (P: 0 a letter, 1 a child's drawing, 2 a plant), on the waiting room's low walls and its floor: each stands at its own foot, facing +x
void model(vec3 p){
  if(P[0]<.5){vec3 r=p-vec3(0,6,0);r.yz=rot(.12)*r.yz;A(rbox(r,vec3(.6,3.6,5.),.3),PAPER,.16+(max(abs(abs(r.z)*.7+r.y-1.6)-.5,-r.y-1.)<0.&&r.x>0.?-.3:0.));A(sph(r-vec3(.7,.2,0),1.25),CORAL,.2);}
  else if(P[0]<1.5){vec3 r=p-vec3(0,7,0);r.yz=rot(-.1)*r.yz;A(rbox(r,vec3(.5,5.4,5.4),.3),WHITE,-.02);vec2 u=r.zy;float m=0.;if(length(u-vec2(-3.2,3.2))<1.3)m=AMBERG;else if(u.y<-3.4)m=LEAF;else if(min(length((u-vec2(.8,.6))/vec2(2.6,2.)),min(length((u-vec2(-.4,-1.8))/vec2(.9,1.9)),length((u-vec2(2.,-1.8))/vec2(.9,1.9))))<1.)m=BLUEG;if(m>0.)A(rbox(r,vec3(.8,4.8,4.8),.1),m,.1);A(sph(r-vec3(.8,4.6,0),.9),CORAL,.2);}
  else{vec3 q=p;A(cone(q,vec3(0,1,0),vec3(0,6.4,0),2.8,4.2)*.9,TEAL,q.y>5.4?.2:.04);A(torY(q-vec3(0,4,0),3.9,.7),AMBERG,.1);A(sph(q-vec3(3.6,4.,1.6),1.2),AMBERG,.25);for(float i=0.;i<8.;i++){float a=i*2.4+.6,k=2.4+2.6*h11(i+2.);vec3 t=vec3(cos(a)*k,10.+5.*h11(i*2.+1.),sin(a)*k);A(cap(q,vec3(0,6,0),t,.55),LEAF,-.2);if(mod(i,2.)<1.)A(sph(q-t-vec3(0,1.2,0),2.),mod(i,4.)<1.?CORAL:AMBERG,.2);else{vec3 v=q-t;v.xz=rot(a)*v.xz;A(ell(v,vec3(3.4,1.4,1.9))*.8,LEAF,.1);}}}
}
#endif
#ifdef CAT
void model(vec3 p){float b=sin(P[0])*.35;A(torY(p-vec3(0,1.6,0),9.6,2.),WOOD,.18*sin(atan(p.z,p.x)*16.+p.y*2.));A(cylY(p-vec3(0,.8,0),9.,.8),RUG,.1);vec3 q=p-vec3(0,4.4,0);float d=ell(q-vec3(-.6,.4+b*.5,-1),vec3(7.6,4.6+b,6.));float s=sin(q.x*1.3+q.z*.7);A(d,CATF,s>.55?-.28:.06);vec3 h=q-vec3(4,1.6,3.4);A(ell(h,vec3(4,3.4,3.7)),CATF,abs(h.x-h.z)<.7&&h.y>1.6?-.25:.1);h.xz=rot(-.785)*h.xz;A(cone(h,vec3(-2.4,2.4,0),vec3(-3.2,5.6,0),1.5,.4),CATF,.05);A(cone(h,vec3(2.4,2.4,0),vec3(3.2,5.6,0),1.5,.4),CATF,.05);A(ell(h-vec3(0,-.9,2.8),vec3(1.7,1.2,1.3)),WHITE,-.1);for(float i=-1.;i<2.;i+=2.)A(cap(h,vec3(i*1.2,.6,3.4),vec3(i*2.5,.5,3.),.45),INK);
  for(float i=0.;i<7.;i++){float a=1.9+i*.36;A(sph(q-vec3(cos(a)*7.2,-1.2+(i>5.?abs(sin(P[0]))*1.6:0.),sin(a)*6.4),1.9),i>5.?WHITE:CATF,mod(i,2.)<1.?-.12:.05);}}
#endif
#ifdef FLOSS
// the cat, up and about. P: 0 walk phase 1 pose (0 walk 1 sit 2 not here: the basket) 2 facing back
void model(vec3 p){if(P[1]>1.5){A(torY(p-vec3(0,1.6,0),9.6,2.),WOOD,.18*sin(atan(p.z,p.x)*16.+p.y*2.));A(cylY(p-vec3(0,.8,0),9.,.8),RUG,.1);A(ell(p-vec3(.6,1.2,-.6),vec3(6.4,1.1,5.6)),RUG,.3);return;}
  if(P[2]>.5)p.xz=-p.xz;float w=sin(P[0]);vec3 h;float t=P[0];
  if(P[1]<.5){vec3 q=p-vec3(0,7.+abs(w)*.3,0);float s=sin(q.z*1.25);A(ell(q,vec3(3.7,3.6,7.4)),CATF,s>.5?-.28:.06);for(float i=-1.;i<2.;i+=2.){float k=w*i;A(cap(p,vec3(i*1.9,6,4.4),vec3(i*1.9,1.2+max(0.,cos(t)*i)*1.2,4.6+k*2.8),1.25),CATF,.04);A(cap(p,vec3(i*1.9,6,-4.6),vec3(i*1.9,1.2+max(0.,-cos(t)*i)*1.2,-4.8-k*2.8),1.35),CATF,-.04);A(sph(p-vec3(i*1.9,1.,5.+k*2.8),1.35),WHITE,-.1);A(sph(p-vec3(i*1.9,1.,-4.4-k*2.8),1.35),WHITE,-.14);}
    A(cap(p,vec3(0,8.6,-6.6),vec3(w*.8,14.,-9.),1.25),CATF,-.05);A(cap(p,vec3(w*.8,14.,-9.),vec3(w*1.8,17.6,-7.6),1.2),CATF,.08);A(sph(p-vec3(w*1.9,18.2,-7.2),1.4),WHITE);h=p-vec3(0,11.4,7.4);}
  else{vec3 q=p-vec3(0,5.6,-1.4);float s=sin(q.y*1.35);A(smin(ell(q,vec3(4.6,5.4,4.8)),ell(p-vec3(0,8.6,.6),vec3(3.3,4.6,3.2)),2.),CATF,s>.55?-.26:.05);A(ell(p-vec3(0,8.2,3.2),vec3(2.,3.,1.4)),WHITE,-.12);for(float i=-1.;i<2.;i+=2.){A(cap(p,vec3(i*1.7,6.4,3.),vec3(i*1.6,1.3,4.4),1.25),CATF,.08);A(sph(p-vec3(i*1.6,1.1,5.),1.4),WHITE,-.05);}
    for(float i=0.;i<6.;i++){float a=2.6+i*.42;A(sph(p-vec3(cos(a)*-6.4,1.6+(i>3.?abs(w)*(i-3.)*.9:0.),sin(a)*5.6-1.2),1.45),i>4.?WHITE:CATF,mod(i,2.)<1.?-.12:.05);}h=p-vec3(0,14.6,1.8);h.xy=rot(w*.09)*h.xy;}
  A(ell(h,vec3(4.2,3.7,3.7)),CATF,abs(h.x)<.7&&h.y>1.2?-.25:.1);for(float i=-1.;i<2.;i+=2.){A(cone(h,vec3(i*2.5,2.4,-.2),vec3(i*3.3,6.,-.4),1.6,.35),CATF,.05);A(ell(h-vec3(i*1.7,.4,3.2),vec3(.8,P[1]>.5&&P[0]>4.6?.25:1.1,.6)),INK,-.2);}A(ell(h-vec3(0,-1.3,3.),vec3(2.,1.3,1.4)),WHITE,-.08);A(sph(h-vec3(0,-.7,4.3),.55),PINK,.1);}
#endif
#ifdef KEEP
// what can't be bought, each on the wall it faces +x from, its foot at the bottom. P: 0 the Red Complex's flag 1 a friend, in clay 2 winter 3 spring 4 summer 5 fall 6 The Harbor Molar, folded, flat on a table 7 the diploma 8 the savings jar 9 sugar crystals from the mine 10 the ferry's spare lifebuoy 11 a cable car 12 a cutting off the mushroom that hums 13 an echo, in a shell 14 the ticket bell 15 a carousel, very small 16 the waiting-room clock
void shelf(vec3 p){A(rbox(p-vec3(4.6,1.2,0),vec3(4.6,.9,6.6),.3),WOOD,.02);A(cap(p,vec3(1.,.4,3.6),vec3(5.,.4,3.6),.6),WOODD);A(cap(p,vec3(1.,.4,-3.6),vec3(5.,.4,-3.6),.6),WOODD);}
void frame(vec3 r,float m){A(rbox(r,vec3(.9,6.4,5.8),.4),WOOD,.14);A(rbox(r-vec3(.5,0,0),vec3(.8,5.1,4.5),.1),m,.12);}
void model(vec3 p){float k=P[0];
  if(k<.5){ // three spots under a crown, on a flag with a bite out of it
    A(cap(p,vec3(1.6,12.6,-7.4),vec3(1.6,12.6,7.4),.8),BRASS,.1);vec3 r=p-vec3(1.6,6.4,0);r.x-=.5*sin(r.z*.9+r.y*.4);float cut=max(-(r.y+6.2)+abs(abs(r.z)-3.1)*-1.1+2.,-20.);float d=rbox(r,vec3(.55,6.2,6.2),.2);d=max(d,(-r.y-3.2)-abs(r.z)*.9+1.2);A(d*.8,CAPR,abs(r.z)>5.2?-.2:.04);vec2 u=r.zy;float m=1e2;m=min(length(u-vec2(-2.7,-.6)),min(length(u-vec2(2.7,-.6)),length(u-vec2(0.,1.))));if(m<1.45)A(rbox(r,vec3(.95,6.,6.),.1),m<.6?INK:CREAM,.15);float c=max(abs(u.x)-2.6,abs(u.y-4.)-.5-max(0.,1.1-abs(mod(u.x+.87,1.74)-.87)*1.4));if(c<0.)A(rbox(r,vec3(1.,6.,6.),.1),AMBERG,.1);A(sph(p-vec3(1.6,12.6,7.8),1.3),BRASS,.2);A(sph(p-vec3(1.6,12.6,-7.8),1.3),BRASS,.2);}
  else if(k<1.5){shelf(p);vec3 q=p-vec3(4.2,6.6,0);A(smin(ell(q,vec3(3.7,4.3,4.4)),ell(q-vec3(0,-2.8,0),vec3(4.,2.,4.8)),1.4),SLIME,.06);A(ell(q-vec3(2.2,-1.4,0),vec3(2.,2.4,2.8)),BELLY,.05);for(float i=-1.;i<2.;i+=2.){vec3 e=q-vec3(3.,1.1,i*1.75);A(sph(e,1.45),EYEW,.15);A(sph(e-vec3(1.,-.1,-i*.2),.8),INK,-.2);A(sph(q-vec3(.4,-1.6,i*4.6),1.2),SLIME,.1);A(cap(q,vec3(0,3.6,i*1.6),vec3(-.4,6.2,i*2.4),.55),SLIME,-.05);A(sph(q-vec3(-.4,6.6,i*2.5),1.05),SPOT,.25);}A(cap(q,vec3(3.9,-.9,-1.1),vec3(3.9,-.9,1.1),.4),MOUTH);}
  else if(k<2.5){shelf(p);vec3 q=p-vec3(4.2,0,0);A(cone(q,vec3(0,2.2,0),vec3(0,4.4,0),4.4,3.4)*.9,WOODD,.1);vec3 g=q-vec3(0,8.6,0);float s=sph(g,4.9);bool inside=false;vec3 tr=g-vec3(1.6,-1.2,.4);if(length(vec2(tr.z,tr.y+1.))<3.4&&g.x>0.){float tz=abs(tr.z);if(tr.y>-2.&&tr.y<3.2&&tz<(3.2-tr.y)*.5){A(s,PINE,.1+(mod(tr.y,1.7)<.7?-.2:.1));inside=true;}}if(!inside)A(s,g.y<-2.4?SNOW:BLUEG,g.y<-2.4?.1:h11(floor(g.z*1.1)*7.+floor(g.y*1.1)*13.)>.8?.45:-.02);A(sph(g-vec3(3.2,2.4,-2.4),1.1),WHITE,.4,.2);}
  else if(k<3.5){vec3 r=p-vec3(1,7,0);r.yz=rot(.05)*r.yz;frame(r,PAPER);vec2 u=r.zy;if(abs(u.x+u.y*.35+.2)<.45&&abs(u.y+.8)<3.6)A(rbox(r-vec3(.6,0,0),vec3(.9,4.6,4.),.1),BARK,.1);for(float i=0.;i<4.;i++){vec2 c=vec2(mod(i,2.)<1.?-1.9:1.5,2.8-i*1.7);float a=atan(u.y-c.y,u.x-c.x);if(length(u-c)<1.35+.35*cos(a*5.))A(rbox(r-vec3(.6,0,0),vec3(1.1,4.7,4.2),.1),length(u-c)<.5?AMBERG:FLOW,.12);}}
  else if(k<4.5){shelf(p);vec3 q=p-vec3(4.2,0,0);A(rbox(q-vec3(0,6.6,0),vec3(3.6,4.4,3.8),1.8),q.y<4.4?ROPE:BLUEG,q.y<4.4?.1:-.05);A(cylY(q-vec3(0,11.4,0),3.4,.9),BRASS,.1);vec3 s=q-vec3(3.,5.,-1.);A(ell(s,vec3(1.6,1.9,2.1)),CORAL,.16*sin(atan(s.y+1.6,s.z)*9.));vec3 st=q-vec3(3.6,7.4,1.5);float a=atan(st.y,st.z);A(max(length(st.yz)-1.3-.8*cos(a*5.),abs(st.x)-.9)*.6,AMBERG,.2);}
  else if(k>15.5){ // the waiting-room clock, going again. Its hands are the game's own: it's drawn without them. P[1]: the pendulum
    vec3 r=p-vec3(0,9.4,0);A(rbox(p-vec3(1.6,3.4,0),vec3(1.6,3.8,2.9),.4),WOOD,.06);A(rbox(p-vec3(2.6,3.4,0),vec3(1.,2.8,1.9),.1),WOODD,-.35);A(rbox(p-vec3(1.8,-.7,0),vec3(1.9,.6,3.4),.3),WOODD,.05);
    float s=P[1]*.42;vec3 b=vec3(3.8,6.2,0),e=b+vec3(0,-4.6*cos(s),4.6*sin(s));A(cap(p,b,e,.3),BRASS,.1);A(sph(p-e,1.05),BRASS,.4,.15);
    float l=length(r.zy);A(max(l-5.3,abs(r.x-2.)-1.7),WOOD,.16);A(max(l-4.3,abs(r.x-2.4)-1.8),PAPER,(l>3.3&&abs(mod(atan(r.y,r.z)+.785,1.571)-.785)<.16)?-.5:.32,.1);}
  else if(k>14.5){ // a carousel, off the top of somebody's cake or out of somebody's pocket. It goes round when nobody's looking, and it goes forward
    shelf(p);vec3 q=p-vec3(4.6,2.2,0);A(cylY(q-vec3(0,.7,0),5.2,.7),CORAL,.1);A(cylY(q-vec3(0,1.6,0),4.7,.4),BRASS,.2);A(cylY(q-vec3(0,6.,0),.9,5.),BRASS,.1);float c=atan(q.z,q.x);A(cone(q,vec3(0,10.2,0),vec3(0,14.6,0),5.6,.6)*.9,sin(c*5.)<0.?CORAL:CREAM,.1);A(cylY(q-vec3(0,9.8,0),5.5,.6),BRASS,.12);A(sph(q-vec3(0,15.4,0),1.),BRASS,.25);
    for(float i=0.;i<3.;i++){float a=-1.15+i*1.15;vec3 h=q-vec3(cos(a)*3.9,5.4+(i==1.?-.8:.6),sin(a)*4.2);A(cap(h,vec3(0,-4,0),vec3(0,4.4,0),.32),BRASS,.2);A(ell(h,vec3(1.1,1.2,1.9)),WHITE,.05);A(cone(h,vec3(0,.6,1.2),vec3(0,2.4,2.),.9,.8),WHITE,.05);A(ell(h-vec3(0,2.4,2.6),vec3(.7,.7,1.2)),WHITE);A(ell(h-vec3(.3,.2,-.2),vec3(1.1,1.,.8)),i==1.?TEAL:CORAL,.1);}}
  else if(k>13.5){ // the bell pull off the night train. Nobody has asked for it back. It rings by itself, but only the once
    shelf(p);vec3 q=p-vec3(4.2,0,0);A(cap(q,vec3(-5.4,3,-1),vec3(-5.4,15.6,-1),.9),WOODD,.05);A(cap(q,vec3(-5.4,15.4,-1),vec3(.6,16.4,0),.8),BRASS);A(rbox(q-vec3(-2.6,2.8,0),vec3(5.,.8,3.),.5),WOODD,.1);vec3 b=q-vec3(.6,9.8,0);A(max(cone(b,vec3(0,3.6,0),vec3(0,-2.,0),2.,4.4),-b.y-2.6),BRASS,.12);A(torY(b-vec3(0,-2.6,0),4.4,.8),BRASS,.24);A(sph(b-vec3(0,-3.6,0),1.3),INK);A(cap(b,vec3(0,3.6,0),vec3(0,6.4,0),.5),BRASS);A(cap(q,vec3(.6,6,1.),vec3(1.6,3.4,3.4),.6),ROPE,.1*sin(q.y*4.));A(cone(q,vec3(1.6,3.8,3.4),vec3(2.,1.8,3.8),.9,1.7),CORAL,.1);}
  else if(k>12.5){ // an echo, in the shell it likes. Put it to your ear and it says yes, and then you ask
    shelf(p);vec3 q=p-vec3(4.2,7.6,-.8);float a=atan(q.y,q.z),l=length(q.yz);float sp=fract(log(max(l,.5))*1.25-a/6.2832);A(ell(q,vec3(3.2,5.6,5.8)),sp<.34?CORAL:CREAM,sp<.34?-.05:.16);vec3 m=q-vec3(.4,-2.6,5.4);A(ell(m,vec3(3.,3.6,3.4)),CREAM,.2);A(ell(m-vec3(1.4,-.2,1.2),vec3(2.2,2.5,2.6)),BLUEG,.2,.7);}
  else if(k>11.5){ // a cutting off the mushroom that hums, in a thimble. It only knows the one tune
    shelf(p);vec3 q=p-vec3(4.2,0,0);A(cylY(q-vec3(0,2.7,0),4.6,.6),WOOD,.12);A(cone(q,vec3(0,3.4,0),vec3(0,5.6,0),1.9,2.4),STEEL,.1+(mod(q.y,1.)<.4?-.16:0.));A(cone(q,vec3(0,5.6,0),vec3(0,9.6,.2),1.2,.9),CREAM,.2);vec3 c=q-vec3(0,9.4,.2);float r=mix(.6,4.6,pow(clamp((5.-c.y)/6.6,0.,1.),.6));A(max(length(c.xz)-r,max(c.y-5.,-c.y-1.4))*.7,GLASS,-.05+.16*sin(atan(c.z,c.x)*8.),.1);A(cylY(c-vec3(0,-1.5,0),3.8,.4),CREAM,.3,.4);}
  else if(k>10.5){ // a cable car on its tower, with somebody's lunch in it
    shelf(p);A(cone(p,vec3(3.6,.6,-5.2),vec3(3.6,14.2,-5.2),1.3,.8),STEEL,.05);A(rbox(p-vec3(3.6,1.,-5.2),vec3(2.4,.9,2.4),.4),STONE);A(cap(p,vec3(3.6,13.6,-6.8),vec3(3.6,12.4,7.4),.5),INK,.35);A(cylX(p-vec3(3.6,13.8,-5.2),2.2,.8),BRASS,.15);vec3 q=p-vec3(4.2,6.2,1.8);A(cap(q,vec3(0,2.4,0),vec3(0,6.6,0),.6),INK,.35);A(cylX(q-vec3(-.4,7.,0),1.3,.9),BRASS,.2);float w=max(abs(q.y-.6)-1.1,abs(mod(q.z+4.,2.6)-1.3)-.9);bool gl=w<0.&&q.x>1.4&&abs(q.z)<3.8;A(rbox(q,vec3(2.4,2.9,4.4),1.),gl?AMBERG:q.y<-.9?CORAL:WHITE,gl?.1:q.y<-.9?.05:-.05,gl?.7:0.);A(rbox(q-vec3(0,3.,0),vec3(2.7,.7,4.8),.5),BRASS,.12);}
  else if(k>9.5){ // the ferry's spare lifebuoy, on the hook it came with
    vec3 r=p-vec3(2.2,7,0);float a=atan(r.y,r.z);A((length(vec2(length(r.yz)-4.9,r.x))-1.9)*.9,abs(mod(a+.785,1.571)-.785)<.36?CORAL:WHITE,abs(mod(a+.785,1.571)-.785)<.36?.08:-.06);for(float i=0.;i<4.;i++){float b=i*1.571+.785;A((length(vec2(length(r.yz)-6.9-.5*sin(a*4.+1.571),r.x))-.6)*.7,ROPE,.1);}A(cap(p,vec3(0,14.4,0),vec3(3.4,14.4,0),.8),BRASS,.15);A(cap(p,vec3(2.2,14.2,0),vec3(2.2,12.6,0),.6),ROPE);}
  else if(k>8.5){ // sugar crystals on a lump of the rock they grew from, out of the mine
    shelf(p);vec3 q=p-vec3(4.4,1.6,0);A(smin(ell(q,vec3(3.6,2.5,5.2)),ell(q-vec3(0,.6,-1.6),vec3(2.8,2.6,2.8)),1.),WOODD,-.1+.25*h11(floor(q.z*1.2)*7.+floor(q.y*1.2)*13.));
    for(float i=0.;i<4.;i++){vec3 c=i<.5?vec3(-.2,9.6,.4):i<1.5?vec3(.6,6.2,4.4):i<2.5?vec3(.4,6.8,-4.):vec3(2.6,4.4,1.6);vec3 b=vec3(i>2.5?1.6:0.,.8,c.z*.42);vec3 ax=normalize(c-b);vec3 r=q-b;float t=dot(r,ax),L=length(c-b),R=i<.5?1.9:1.35;vec3 u=normalize(cross(ax,vec3(1,0,0))),v=cross(u,ax);vec2 h=abs(vec2(dot(r,u),dot(r,v)));float d=max(max(h.x*.866+h.y*.5,h.y)-R*min(1.,(L-t)/2.2),max(-t,t-L));
      A(d*.7,mod(i,2.)<.5?CORAL:BLUEG,(dot(r,u)>.5?.42:dot(r,u)<-.7?-.2:.08)+(t>L-2.2?.22:0.),.12);}}
  else if(k>7.5){ // the savings jar, with nothing in it: its label is a tooth
    shelf(p);vec3 q=p-vec3(4.2,0,0);A(rbox(q-vec3(0,6.8,0),vec3(3.5,4.6,3.7),1.7),BLUEG,.12+.2*step(1.8,q.z)-.12*step(q.y,3.2));A(cylY(q-vec3(0,11.9,0),3.5,.7),STEEL,.2);A(rbox(q-vec3(.4,6.4,0),vec3(3.5,2.1,2.5),.3),CREAM,length((q.zy-vec2(0,6.8))/vec2(1.3,1.2))<1.?-.45:.1);}
  else if(k>6.5){ // the diploma
    vec3 r=p-vec3(1,7,0);r.zy=r.zy;A(rbox(r,vec3(.9,5.4,7.),.4),BRASS,.05);A(rbox(r-vec3(.5,0,0),vec3(.8,4.3,5.9),.1),PAPER,.16);vec2 u=r.zy;float ink=0.;if(abs(u.y-2.6)<.62&&abs(u.x)<3.6)ink=.5;else if(u.y<1.2&&u.y>-1.6&&mod(u.y+9.,1.5)<.62&&abs(u.x)<4.6)ink=.3;if(ink>0.)A(rbox(r-vec3(.6,0,0),vec3(.8,4.3,5.9),.1),PAPER,.16-ink);A(sph(r-vec3(1.1,-2.7,3.2),1.35),CORAL,.2);A(cap(r,vec3(1.3,-3.4,3.),vec3(1.3,-5.,2.4),.45),CORAL,-.05);A(cap(r,vec3(1.3,-3.4,3.4),vec3(1.3,-5.,4.),.45),CORAL,-.05);}
  else if(k>5.5){ // the paper: two folds, a black name across the top, a picture and two columns
    vec3 r=p-vec3(0,1.,0);r.xz=rot(.16)*r.xz;A(rbox(r-vec3(.3,-.5,.3),vec3(6.2,.45,4.9),.15),CREAM,-.22);vec2 u=r.xz;float ink=0.;if(u.y<-2.4&&u.y>-3.9&&abs(u.x)<5.)ink=.62;else if(u.x<-.6&&u.x>-5.&&u.y>-1.4&&u.y<2.)ink=.4;else if(u.x>.6&&abs(u.x-2.9)<2.2&&abs(u.y-.9)<2.9&&mod(u.y+9.,1.6)<.7)ink=.34;A(rbox(r-vec3(0,.35,0),vec3(6.,.5,4.7),.2),PAPER,.3-ink);}
  else{vec3 r=p-vec3(1,7,0);r.yz=rot(-.05)*r.yz;frame(r,CREAM);vec2 u=vec2(r.z,r.y+.4);float a=atan(u.x,u.y),l=length(u);float leaf=3.1+1.3*cos(a*5.)+.35*cos(a*15.);if(l<leaf&&abs(a)<2.7)A(rbox(r-vec3(.6,0,0),vec3(1.,4.8,4.3),.1),CORAL,abs(sin(a*2.5))<.1?-.3:l<1.4?.25:.02);if(abs(u.x)<.4&&u.y<0.&&u.y>-4.2)A(rbox(r-vec3(.6,0,0),vec3(1.1,4.8,4.3),.1),WOODD);}}
#endif
