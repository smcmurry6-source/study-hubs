#define C 84.
float inBox(vec3 p,vec3 a,vec3 b){return box(p-(a+b)*.5,(b-a)*.5);}
void bx(vec3 p,vec3 a,vec3 b,float m,float bi){A(inBox(p,a,b),m,bi);} void rb(vec3 p,vec3 a,vec3 b,float r,float m,float bi){A(rbox(p-(a+b)*.5,(b-a)*.5,r),m,bi);}
void plant(vec3 p,float s){A(cone(p,vec3(0,1,0),vec3(0,6,0),2.6,3.8)*.9,CORAL,p.y>5.?.12:0.);for(float i=0.;i<9.;i++){float a=i*2.4+s;float r=3.+4.*h11(i+s);vec3 t=vec3(cos(a)*r,10.+8.*h11(i*2.+s),sin(a)*r);A(cap(p,vec3(0,6,0),t,.6),LEAF,-.25);vec3 q=p-t;q.xz=rot(a)*q.xz;A(ell(q,vec3(4.4,1.7,2.4))*.8,LEAF,.1+.2*(h11(i)-.5));}}
void books(vec3 q,vec3 a,vec3 b,float s){ // rows of things on a shelf, seen on the +z face
  float w=b.x-a.x;bx(q,a,b,WOODD,-.25);}
void shell(vec3 q,float wm,float fm,vec2 full,vec2 gap){ // full.x: wall at x=0, full.y: wall at z=0; gap: door centers in the low front walls (x side, z side)
  // foundation and floor
  A(inBox(q,vec3(-3,-9,-3),vec3(C,-1.2,C)),STONE,mod(q.y,4.)<1.?-.2:-.02);float fb;float m=fm;
  if(fm==FLOORW){float r=floor(q.z/7.);float o=h11(r)*40.;fb=.12*(h21(vec2(floor((q.x+o)/28.),r))-.5)+.05*sin(q.x*.5+r*9.+sin(q.x*.13)*3.)-(mod(q.z,7.)<1.||mod(q.x+o,28.)<1.?.22:0.);}else{vec2 g=floor(q.xz/10.5);bool ch=mod(g.x+g.y,2.)<1.;m=ch?TILE:fm;fb=ch?-.12:.1;if(mod(q.x,10.5)<.8||mod(q.z,10.5)<.8)fb-=.12;}
  A(inBox(q,vec3(-2,-2,-2),vec3(C,0,C)),m,fb);
  for(float k=0.;k<2.;k++){vec3 w=k<1.?q:q.zyx;float fl=k<1.?full.x:full.y; // w.x is the depth into the wall, w.z runs along it
    if(fl>.5){float d=inBox(w,vec3(-4,-2,-4),vec3(0,46,C));float bi=.02;float mm=wm;if(w.y<15.){mm=WALLW;bi=mod(w.z,6.)<1.?-.2:.05;}else bi=mod(floor(w.z/5.),2.)<1.?.07:-.03;vec2 dm=vec2(mod(w.z,10.)-2.5,mod(w.y+floor(w.z/10.)*5.,10.)-5.);if(w.y>17.&&length(dm)<1.2)bi+=.16;A(d,mm,bi);
      bx(w,vec3(-4,14.5,-4),vec3(1.2,16.5,C),WOOD,.12);bx(w,vec3(-4,-2,-4),vec3(1.4,3,C),WOOD,-.05);bx(w,vec3(-5,45,-5),vec3(1.6,48,C),WOOD,.1);
      float sn=rbox(w-vec3(-2.,48.8+1.2*sin(w.z*.16+k*2.),40),vec3(4.6,2.6,46),1.6);A(max(sn,w.z-C)*.9,SNOW,.12);}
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
void chairD(vec3 r){ // the dental chair, head toward -x, feet toward +x
  A(cylY(r-vec3(0,1,0),9.,1.)-.4,STEEL,-.05);A(cylY(r-vec3(0,4.5,0),3.,4.5),STEEL,.02);rb(r,vec3(-9,8,-6),vec3(10,11,6),1.4,TEAL,-.1);float d=cap(vec3(r.x,r.y,r.z*.42),vec3(-7,12.5,0),vec3(8,12.5,0),2.7);d=min(d,cap(vec3(r.x,r.y,r.z*.42),vec3(-7,12.5,0),vec3(-19,20,0),2.7));d=min(d,cap(vec3(r.x,r.y,r.z*.5),vec3(8,12.5,0),vec3(20,9,0),2.4));A(d*.8,TEAL,.08+(abs(abs(r.z)-3.6)<.5?-.2:0.));A(cap(vec3(r.x,r.y,r.z*.6),vec3(-21,21.6,0),vec3(-23.5,23.,0),2.5)*.85,TEAL,.16);for(float s=-1.;s<2.;s+=2.)A(rbox(r-vec3(-3,16,s*7.4),vec3(6,1.2,1.4),1.),WHITE,-.1);
  // tray and lamp arms
  A(cap(r,vec3(6,3,-9),vec3(6,17,-10),.9),STEEL);A(cap(r,vec3(6,17,-10),vec3(9,18.5,-2),.8),STEEL,.05);rb(r,vec3(5,18.5,-5),vec3(17,20,4),.5,STEEL,.22);for(float i=0.;i<4.;i++)A(cap(r,vec3(7.+i*2.6,20.6,-3),vec3(7.6+i*2.6,20.6,2.6),.55),i<1.?CORAL:i<2.?TEAL:WHITE,.1);
  A(cap(r,vec3(-12,2,-13),vec3(-12,42,-13),1.),STEEL);A(cap(r,vec3(-12,42,-13),vec3(-13,40,0),.9),STEEL,.05);vec3 l=r-vec3(-13,38.5,1);A(rbox(l,vec3(5.6,1.7,4.2),1.4),WHITE,-.05);A(rbox(l-vec3(0,-1.5,0),vec3(4.4,.8,3.2),.5),AMBERG,.5,1.);}
void stool(vec3 r,float m){A(cylY(r-vec3(0,.8,0),4.,.6)-.3,STEEL);A(cylY(r-vec3(0,4,0),.9,4.),STEEL);A(cylY(r-vec3(0,8.6,0),4.4,1.)-.7,m,.12);}
void screen(vec3 r,float m){A(cylY(r-vec3(0,.6,0),2.6,.6),INK);A(cylY(r-vec3(0,2.5,0),.8,2.),INK);rb(r,vec3(-6.5,4,-1),vec3(6.5,13,1),.6,INK,.1);vec2 u=r.xy-vec2(0,8.5);float b=.1;if(abs(abs(u.x)-2.)<1.3&&abs(u.y)<2.6)b=.6;if(abs(u.y+3.4)<.4)b=.4;A(inBox(r,vec3(-5.6,4.8,0),vec3(5.6,12.2,1.5)),m,b,.7);}
void rug(vec3 q,vec3 c,vec2 s,float m){vec3 r=q-c;float d=max(length(r.xz/s)-1.,0.);float l=length(r.xz/s);A(max((l-1.)*min(s.x,s.y),abs(r.y-.2)-.6)*.8,m,mod(l*6.,2.)<1.?.18:-.06);}
void frame(vec3 q,float x,float y,float w,float h,float m){rb(q,vec3(x-w-1.2,y-1.2,-1),vec3(x+w+1.2,y+h+1.2,1.2),.4,WOODD,.1);bx(q,vec3(x-w,y,0),vec3(x+w,y+h,1.5),PAPER,.05);vec2 u=q.xy-vec2(x,y+h*.52);float t=min(length((u-vec2(0,h*.1))/vec2(w*.6,h*.22)),min(length((u-vec2(w*.3,-h*.15))/vec2(w*.2,h*.25)),length((u+vec2(w*.3,h*.15))/vec2(w*.2,h*.25))));if(t<1.)A(inBox(q,vec3(x-w,y,0),vec3(x+w,y+h,1.6)),m,.05);}
void bulbs(vec3 q,float y){float s=mod(q.x,13.)-6.5;float yy=y-1.6*(1.-s*s/42.);A(max(length(q.yz-vec2(yy,2.4))-.45,-q.x),INK,.1);float i=floor(q.x/6.5);vec3 b=vec3(mod(q.x,6.5)-3.25,q.y-yy+1.4,q.z-2.8);float m=mod(i,4.);A(max(sph(b,1.25),-q.x)*.8,m<1.?AMBERG:m<2.?CORAL:m<3.?LEAF:BLUEG,.4,.9);}
#ifdef OPR
void model(vec3 p){vec3 q=p;vec3 z=q.zyx;shell(q,WALLG,FLOORW,vec2(1,1),vec2(60,54));if(q.y>50.)return;
  rug(q,vec3(42,0,46),vec2(30,19),RUG);chairD(q-vec3(43,0,46));stool(q-vec3(24,0,64),CORAL);
  counter(q-vec3(4,0,1),44.,15.,WOOD);screen(q-vec3(14,15.5,7),BLUEG);vec3 k=q-vec3(33,15.5,7);A(max(rbox(k-vec3(0,-.6,0),vec3(6,1.4,4),1.),-rbox(k-vec3(0,1.,0),vec3(4.6,1.6,2.8),1.)),STEEL,.15);A(min(cap(k,vec3(0,0,-4.4),vec3(0,5,-4.4),.7),cap(k,vec3(0,5,-4.4),vec3(0,4.6,-1.),.7)),STEEL,.3);A(cylY(q-vec3(24,17.6,5),1.3,2.),TEAL,.1);
  winn(q,64.,20.,8.,17.);frame(q,26.,27.,5.,11.,ENAMEL);frame(q,41.,29.,3.4,8.,CORAL);winn(z,34.,20.,9.,17.);frame(z,62.,25.,6.,12.,TEAL);bulbs(q,43.);
  shelf(q,vec3(56,0,1),24.,2.,2.,3.);plant(q-vec3(8,0,74),2.);plant((q-vec3(61,19.5,5))/.55,5.);R.x*=1.;}
#endif
#ifdef WAIT
void model(vec3 p){vec3 q=p;vec3 z=q.zyx;shell(q,WALLR,FLOORW,vec2(1,0),vec2(28,54));if(q.y>50.&&q.x>16.)return;
  // the fireplace on the left wall
  vec3 f=z-vec3(44,0,0);rb(f,vec3(-13,0,0),vec3(13,25,8),.6,BRICK,(mod(f.y,4.)<.9||mod(f.x+floor(f.y/4.)*3.5,7.)<.9)?-.24:.04);A(max(max(length(vec2(f.x,max(f.y-9.,0.)))-7.6,-f.y),abs(f.z-6.)-3.)-.2,INK,-.3);rb(f,vec3(-16,25,0),vec3(16,28,10.5),.6,WOOD,.2);bx(f,vec3(-8,28,0),vec3(8,60,5.5),BRICK,(mod(f.y,4.)<.9||mod(f.x+floor(f.y/4.)*3.5,7.)<.9)?-.2:.04);rb(f,vec3(-11,-.5,5),vec3(11,1,14),.4,STONE,.1);
  A(cap(f,vec3(-5,2.4,8),vec3(5,2.4,8.6),1.4),BARK);A(cap(f,vec3(-4,4,8.4),vec3(4,5,8),1.2),BARK,.1);for(float i=-1.;i<2.;i++)A(cone(f,vec3(i*3.,4,8.6),vec3(i*3.4+.6,10.-abs(i)*3.,8.6),2.1,.4),AMBERG,.4-abs(i)*.15,1.);
  for(float i=-1.;i<2.;i++){vec3 s=f-vec3(i*8.,21.5,9.6);float d=min(cap(s,vec3(0,2.5,0),vec3(0,-1.6,0),1.6),cap(s,vec3(0,-1.6,0),vec3(1.8,-2.2,.4),1.5));A(d,i==0.?TEAL:CORAL,.05);A(cylY(s-vec3(0,3,0),1.8,.9),WHITE,-.05);}A(cylY(f-vec3(-11,30.5,5),1.5,2.5),CREAM);A(sph(f-vec3(-11,34.4,5),1.1),AMBERG,.6,1.);A(cylY(f-vec3(11,30,5),1.5,2.),CREAM);A(sph(f-vec3(11,33.4,5),1.1),AMBERG,.6,1.);
  rug(q,vec3(38,0,40),vec2(23,19),RUG);
  // sofa with its back to the far partition, an armchair, a low table
  sofa(q-vec3(11,0,2),30.,CORAL);A(rbox(q-vec3(16,11,7),vec3(3.2,3.2,1.8),1.2),BRASS,.1);{vec3 a=vec3(q.z,q.y,-q.x);sofa(a-vec3(49,0,-73),20.,TEAL);}
  A(cylY(q-vec3(42,7,34),9.,.8)-.4,WOOD,.18+.05*sin(length(q.xz-vec2(42,34))*2.));for(float i=0.;i<3.;i++){float a=i*2.1;A(cap(q,vec3(42.+cos(a)*6.,0,34.+sin(a)*6.),vec3(42.+cos(a)*5.,6,34.+sin(a)*5.),.9),WOODD);}bx(q,vec3(36,8,30),vec3(42,9,37),BLUEG,.1);bx(q,vec3(37,9,31),vec3(43,9.8,36),CORAL,.12);A(cylY(q-vec3(46.5,9.6,33),1.7,1.6),WHITE,-.05);A(cylY(q-vec3(46.5,11.1,33),1.2,.3),WOODD);
  // the check-in desk
  vec3 d=q-vec3(12,0,66);rb(d,vec3(0,0,0),vec3(30,13,8),.8,WOOD,mod(d.x,7.5)<1.?-.24:.03);rb(d,vec3(-1.4,13,-1.4),vec3(31.4,15,9.4),.6,CREAM,.14);{vec3 s=d-vec3(9,15,3);s.z=-s.z;screen(s,BLUEG);}A(max(sph(d-vec3(24,15,5),2.4),-(d.y-15.)),BRASS,.25);A(cylY(d-vec3(18.5,17,4),1.4,2.),TEAL);for(float i=0.;i<3.;i++)A(cap(d,vec3(18.5,18,4),vec3(17.+i*1.6,22,4.+i*.5),.4),i<1.?CORAL:i<2.?BLUEG:BRASS,.2);
  shelf(z,vec3(3,0,1),18.,4.,1.,7.);winn(z,72.,19.,8.,16.);bulbs(z,43.);plant(q-vec3(6,0,60),4.);
  // cat basket by the fire
  A(torY(q-vec3(18,2,61)*vec3(1,1,1),1.,.1)+99.,WOOD);}
#endif
#ifdef STERI
void model(vec3 p){vec3 q=p;shell(q,WALLB,TILEB,vec2(0,1),vec2(60,54));if(q.y>50.)return;
  counter(q-vec3(4,0,1),76.,15.,CLOTH2);
  vec3 a=q-vec3(20,15.6,7);rb(a,vec3(-9,0,-6),vec3(9,15,5.4),1.6,STEEL,.1);A(cylZ(a-vec3(-1.6,7.5,5.4),5.6,1.2)-.4,STEEL,-.1);A(cylZ(a-vec3(-1.6,7.5,6.6),4.,.7),AMBERG,.35,.9);A(cap(a,vec3(-6,7.5,7.6),vec3(3,7.5,7.6),.7),INK,.1);for(float i=0.;i<3.;i++)A(sph(a-vec3(7,11.-i*3.,5.6),.9),i<1.?LEAF:i<2.?AMBERG:CORAL,.4,.8);
  vec3 b=q-vec3(43,15.6,7);A(max(rbox(b-vec3(0,-.6,0),vec3(8,1.4,4.4),1.),-rbox(b-vec3(0,1.,0),vec3(6.6,1.6,3.2),1.)),STEEL,.15);A(max(rbox(b-vec3(0,-.4,0),vec3(6.6,.5,3.2),.3),-1e3),BLUEG,.3+.2*n3(b*.8),.2);A(min(cap(b,vec3(0,0,-4.6),vec3(0,7,-4.6),.8),cap(b,vec3(0,7,-4.6),vec3(0,6,-.6),.8)),STEEL,.3);
  for(float i=0.;i<3.;i++){vec3 t=q-vec3(62,16.6+i*3.1,7);rb(t,vec3(-7,-.6,-4),vec3(7,1.4,4),.5,i<1.?TEAL:i<2.?CORAL:STEEL,.12);if(i>1.)for(float k=0.;k<4.;k++)A(cap(t,vec3(-5.+k*3.2,1.8,-3),vec3(-5.+k*3.2,1.8,3),.5),WHITE,.1);}
  for(float i=0.;i<2.;i++){float y=27.+i*0.;}bx(q,vec3(32,29,0),vec3(74,30.6,8),WOOD,.18);for(float i=0.;i<6.;i++){vec3 c=q-vec3(36.+i*6.9,30.6,4.);rb(c,vec3(-2.6,0,-2.6),vec3(2.6,5.+1.5*h11(i),2.6),.5,mod(i,3.)<1.?PAPER:mod(i,3.)<2.?TEAL:BLUEG,abs(c.y-2.5)<.8?.25:.0);}
  frame(q,20.,34.,6.,8.,TEAL);bulbs(q,43.);
  // drying table and a cart
  vec3 t=q-vec3(38,0,46);A(rbox(t-vec3(0,11,0),vec3(16,1.,8),.5),CREAM,.12);for(float i=0.;i<4.;i++){vec2 g=vec2(mod(i,2.)*2.-1.,floor(i/2.)*2.-1.)*vec2(14,6);A(cap(t,vec3(g.x,0,g.y),vec3(g.x,10,g.y),1.),STEEL);}A(rbox(t-vec3(0,4,0),vec3(14,.7,6),.4),STEEL,.05);for(float i=0.;i<5.;i++){vec3 s=t-vec3(-11.+i*5.5,13,0);A(cap(s,vec3(0,0,-4),vec3(0,0,3),.7),STEEL,.35);A(cap(s,vec3(0,0,1),vec3(0,0,5),1.),i<2.?TEAL:i<4.?CORAL:BRASS,.1);}for(float i=0.;i<3.;i++)rb(t,vec3(-12.+i*9.,4.7,-4),vec3(-5.+i*9.,8.4,4),.5,mod(i,2.)<1.?PAPER:BLUEG,.05);
  vec3 c=q-vec3(70,0,34);for(float i=0.;i<3.;i++){rb(c,vec3(-6,2.+i*6.,-8),vec3(6,3.4+i*6.,8),.4,STEEL,.12);rb(c,vec3(-4,3.4+i*6.,-6),vec3(3,6.+i*6.,-1),.5,i<1.?CORAL:TEAL,.05);A(cylY(c-vec3(0,5.+i*6.,4),2.,1.8),i<1.?BLUEG:WHITE,0.);}for(float i=0.;i<4.;i++){vec2 g=vec2(mod(i,2.)*2.-1.,floor(i/2.)*2.-1.)*vec2(5.6,7.6);A(cap(c,vec3(g.x,1,g.y),vec3(g.x,18,g.y),.6),STEEL);}
  stool(q-vec3(24,0,64),TEAL);plant(q-vec3(9,0,34),6.);}
#endif
#ifdef XRAY
void model(vec3 p){vec3 q=p;shell(q,LILAC,TILEB,vec2(0,1),vec2(40,54));if(q.y>50.)return;rug(q,vec3(36,0,46),vec2(20,16),CLOTH2);
  // panoramic machine: column, arm, two heads, chin rest
  vec3 m=q-vec3(30,0,38);A(cylY(m-vec3(0,1.2,0),10.,1.)-.4,STEEL,0.);rb(m,vec3(-4,0,-9),vec3(4,40,-3),1.,CREAM,.06);rb(m,vec3(-4.6,32,-10),vec3(4.6,38,8),1.6,CREAM,.14);rb(m,vec3(-13,31,1),vec3(13,35,6),1.4,CREAM,.1);A(rbox(m-vec3(-12,25,3.5),vec3(3.6,8,4.4),1.6),CREAM,.04);A(rbox(m-vec3(12,25,3.5),vec3(2.6,9,5.4),1.6),TEAL,.08);A(rbox(m-vec3(-8.2,24,3.5),vec3(.7,5,1.6),.4),BLUEG,.5,1.);A(cap(m,vec3(0,3,2),vec3(0,19,2),1.1),STEEL);A(rbox(m-vec3(0,20,3),vec3(4,1.,2.4),.6),TEAL,.15);for(float s=-1.;s<2.;s+=2.)A(cap(m,vec3(s*4.,20,3),vec3(s*4.6,17,7),.9),INK,.1);A(rbox(m-vec3(0,27,-2.6),vec3(2.4,2.,.6),.3),BLUEG,.4,.8);
  // light boxes with films
  for(float i=0.;i<3.;i++){vec3 b=q-vec3(56.+(i-1.)*0.,24.+0.*i,0);float x=50.+i*11.5;vec3 r=q-vec3(x,31,1.4);if(i<2.5){rb(r,vec3(-5.4,-7.6,-2),vec3(5.4,7.6,1),.5,STEEL,0.);vec2 u=r.xy;float t=1e3;for(float k=-1.;k<2.;k++){vec2 v=u-vec2(k*3.,0);t=min(t,max(abs(v.x)-1.1,abs(v.y-2.)-2.2));t=min(t,max(abs(abs(v.x)-.6)-.5,abs(v.y+2.4)-2.4));}A(inBox(r,vec3(-4.6,-6.8,0),vec3(4.6,6.8,1.6)),BLUEG,t<0.?.55:-.12,t<0.?.9:.35);}}
  counter(q-vec3(46,0,1),36.,14.,WOOD);screen(q-vec3(54,14.5,7),BLUEG);screen(q-vec3(70,14.5,7),LEAF);rb(q,vec3(58,14.6,8),vec3(66,15.6,11.5),.3,INK,.2);
  winn(q,22.,20.,8.,17.);bulbs(q,43.);
  // lead aprons on a rack
  vec3 a=q-vec3(68,0,52);A(cylY(a-vec3(0,.8,0),4.5,.5)-.4,STEEL);A(cap(a,vec3(0,0,0),vec3(0,27,0),.9),STEEL);A(cap(a,vec3(0,27,-8),vec3(0,27,8),.8),STEEL);for(float s=-1.;s<2.;s+=2.){vec3 v=a-vec3(0,17,s*5.);A(rbox(v,vec3(1.8,9.,3.8+.8*(-v.y/9.)),1.2),s<0.?CORAL:TEAL,abs(v.y-3.)<.7?-.25:.04);}
  stool(q-vec3(60,0,22),CORAL);plant(q-vec3(8,0,72),8.);}
#endif
#ifdef PHARM
void model(vec3 p){vec3 q=p;vec3 z=q.zyx;shell(q,WALLR,FLOORW,vec2(0,0),vec2(54,54));if(q.y>40.)return;rug(q,vec3(50,0,54),vec2(20,16),RUG);
  shelf(q,vec3(4,0,1),32.,3.,2.,1.);shelf(z,vec3(8,0,1),18.,3.,2.,5.);
  // the counter with a mortar, scales and jars
  vec3 d=q-vec3(12,0,34);rb(d,vec3(0,0,0),vec3(34,13,9),.8,CORAL,mod(d.x,8.5)<1.?-.24:.02);rb(d,vec3(-1.4,13,-1.4),vec3(35.4,15,10.4),.6,WOOD,.2);vec2 cr=abs(d.xy-vec2(17,7));if(min(max(cr.x-1.3,cr.y-4.2),max(cr.x-4.2,cr.y-1.3))<0.)bx(d,vec3(10,1,8),vec3(24,12,9.6),LEAF,.3);
  A(max(sph(d-vec3(7,18.4,4.5),3.4),d.y-18.8),STONE,.1);A(cap(d,vec3(7,18,4.5),vec3(10,23,4),.9),STONE,.2);A(cylY(d-vec3(20,16,4.5),2.6,.8),BRASS);A(cap(d,vec3(20,16,4.5),vec3(20,23,4.5),.6),BRASS,.1);A(cap(d,vec3(15.6,22,4.5),vec3(24.4,23,4.5),.5),BRASS,.15);A(cylY(d-vec3(15.6,18.6,4.5),2.1,.5),BRASS,.2);A(cylY(d-vec3(24.4,19.6,4.5),2.1,.5),BRASS,.2);for(float i=0.;i<2.;i++){vec3 j=d-vec3(28.+i*4.6,18,3.+i*2.);A(cylY(j,2.,3.),i<1.?LILAC:LEAF,j.y>-1.&&j.y<1.4?.45:.05,.08);A(cylY(j-vec3(0,3.4,0),1.6,.7),WOOD,.2);}
  // the glowing cross on its post
  vec3 c=q-vec3(75,0,75);A(cap(c,vec3(0,0,0),vec3(0,24,0),1.3),WOODD);vec3 k=c-vec3(0,30,0);k.xz=rot(-.785)*k.xz;vec2 u=abs(k.xy);float x=max(min(max(u.x-2.2,u.y-6.4),max(u.x-6.4,u.y-2.2)),abs(k.z)-1.8);A(x-.8,CREAM,-.05);A(max(min(max(u.x-1.8,u.y-6.),max(u.x-6.,u.y-1.8)),abs(k.z)-3.),LEAF,.5,1.);
  // crates, a ladder on the shelf, dried herbs
  vec3 e=q-vec3(14,5,68);A(rbox(e,vec3(6,5,6),.5),WOOD,(max(abs(e.x),abs(e.z))>4.6||abs(e.y)>3.6)?.1:-.18);for(float i=0.;i<5.;i++)A(sph(e-vec3(-3.+i*1.6,5.6+h11(i),-2.+4.*h11(i+3.)),1.7),i<2.?LEAF:i<4.?AMBERG:CORAL,.05);vec3 g=q-vec3(27,3.5,72);A(rbox(g,vec3(5,3.5,5),.5),WOOD,(max(abs(g.x),abs(g.z))>3.8)?.1:-.18);plant(q-vec3(70,0,12),9.);stool(q-vec3(24,0,22),TEAL);}
#endif
#ifdef YARD
void pine(vec3 p,float s){vec3 q=p/s;if(length(q-vec3(0,30,0))>48.){A((length(q-vec3(0,30,0))-40.)*s,PINE);return;}A(cylY(q-vec3(0,4,0),3.,6.)*s,BARK);for(float i=0.;i<4.;i++){float y=10.+i*11.,r=19.-i*4.2;vec3 k=q-vec3(0,y,0);float a=atan(k.z,k.x);float rr=length(k.xz);float sk=r+1.6*sin(a*7.+i*2.);float d=max(rr-sk*clamp(1.-k.y/17.,0.,1.),-(k.y+2.5-rr*.12+1.2*sin(a*7.+i*2.)))*.6;d=max(d,k.y-15.5);float sn=smoothstep(.45,.62,n3(vec3(k.x*.22+s*9.,k.y*.2,k.z*.22))+clamp(k.y*.03,0.,.3)-rr*.004);A(d*s,sn>.5?SNOW:PINE,sn>.5?.05:.12*sin(a*14.)-.03);}}
float snowH(vec2 q){return -9.+2.2*n3(vec3(q*.03,1.))+.8*n3(vec3(q*.12,4.));}
void model(vec3 p){
  float y=snowH(p.xz);float pth=1e3; // paths: from the front door to the street
  pth=min(pth,length(vec2(p.x-54.-3.*sin(p.z*.04-6.),max(0.,abs(p.z-183.)-13.)))-10.);float street=252.-(p.x*.0+p.z);float pv=pth<0.?1.:0.;float rd=street;
  if(rd<0.&&rd>-54.){float d=p.y+10.5;float tr=abs(abs(rd+27.)-12.);A(d*.8,ASPH,(tr<2.6?.2:0.)+.12*(n3(vec3(p.xz*.2,2.))-.5));if(tr<4.)A((p.y+10.3+.4*n3(p*.5))*.8,SNOW,-.12);}
  float dr=y-smoothstep(3.,-2.,pth)*2.2-smoothstep(3.,-4.,max(rd,-54.-rd))*8.;float bank=2.6*exp(-pow((abs(rd+27.)-30.)*.25,2.));dr+=bank;A((p.y-dr)*.75,SNOW,.05+.08*(fbm(vec3(p.xz*.04,3.))-.5)-(h21(floor(p.xz*.8))>.985?-.3:0.));
  if(pth<2.){vec2 g=p.xz/vec2(8.,6.5);g.x+=mod(floor(g.y),2.)*.5;vec2 c=floor(g),f=fract(g)-.5;A(rbox(vec3(f.x*8.,p.y-y+1.2,f.y*6.5),vec3(3.4,1.4,2.7),1.)*.75,PATH,.1*(h21(c)-.5));}
  // empty lots, staked out with string, and what the snow has covered
  for(float i=0.;i<4.;i++){vec2 o=i<1.?vec2(84,0):i<2.?vec2(168,0):i<3.?vec2(84,84):vec2(168,84);vec3 q=p-vec3(o.x+42.,-7,o.y+42.);vec3 a=vec3(abs(q.x)-36.,q.y,abs(q.z)-36.);if(max(a.x,a.z)>9.||max(a.x,a.z)<-9.)continue;A(rbox(a-vec3(0,3,0),vec3(1.4,8,1.4),.4),WOOD,.1);A(rbox(a-vec3(0,11,0),vec3(2,1,2),.7),SNOW,.1);A(min(length(a.yz-vec2(7.,0.)),length(a.xy-vec2(0.,7.)))-.55,ROPE,.1);}
  // trees, lamps, fence
  for(float i=0.;i<26.;i++){float s=h11(i+3.);vec2 c=i<9.?vec2(-40.-40.*h11(i+9.),-60.+i*38.):i<19.?vec2(-50.+(i-9.)*42.,-42.-46.*h11(i+9.)):i<23.?vec2(290.+30.*s,10.+(i-19.)*52.):vec2(-20.-20.*s,214.+(i-23.)*8.);vec3 q=p-vec3(c.x,snowH(c)-1.,c.y);if(length(q.xz)<44.)pine(q,.75+.5*s);}
  for(float i=0.;i<30.;i++){float s=h11(i+61.);vec2 c=i<16.?vec2(-70.+i*24.,-96.-34.*s-(i<3.?20.:0.)):i<22.?vec2(-104.-26.*s,-60.+(i-16.)*36.):vec2(318.+44.*s,-20.+(i-22.)*32.);vec3 q=p-vec3(c.x,snowH(c)-1.,c.y);if(length(q.xz)<30.)pine(q,.62+.5*h11(i+90.));}
  for(float i=0.;i<4.;i++){vec2 c=i<1.?vec2(34,236):i<2.?vec2(176,236):i<3.?vec2(-22,150):vec2(276,190);vec3 q=p-vec3(c.x,-9,c.y);if(length(q.xz)<14.){A(cylY(q-vec3(0,2,0),2.8,2.),INK,.1);A(cylY(q-vec3(0,20,0),1.2,18.),INK,.12);A(cylY(q-vec3(0,42,0),3.4,4.4),AMBERG,.4,1.);for(float k=0.;k<4.;k++){vec2 g=vec2(cos(k*1.571),sin(k*1.571))*3.6;A(cap(q,vec3(g.x,37.6,g.y),vec3(g.x,46.4,g.y),.6),INK,.1);}A(cone(q,vec3(0,47,0),vec3(0,50,0),5.4,1.6)*.8,INK,.15);A(cone(q,vec3(0,49.4,0),vec3(0,51.6,0),4.8,1.6)*.8,SNOW,.1);A(cylY(q-vec3(0,37.4,0),4.,.8),INK,.15);}}
  {vec3 q=p-vec3(0,-9,206);float g=min(abs(p.x-54.)-16.,1e3);if(g>0.&&p.x>-30.&&p.x<280.){vec3 k=vec3(mod(p.x,9.)-4.5,q.y,q.z);A(rbox(k-vec3(0,6,0),vec3(1.8,7,1.1),.4),WHITE,-.12);A(rbox(k-vec3(0,13.6,0),vec3(2.2,1.,1.5),.8),SNOW,.12);A(max(box(vec3(0,q.y-7.,q.z+1.2),vec3(9,1.2,.8)),-g),WHITE,-.18);}}
  // snowman, mailbox, sign with a tooth on it, sled
  {vec3 q=p-vec3(118,-8,190);if(length(q)<40.){A(sph(q-vec3(0,6,0),8.),SNOW,.12);A(sph(q-vec3(0,17,0),6.),SNOW,.14);A(sph(q-vec3(0,26,0),4.8),SNOW,.16);A(cone(q,vec3(3,26,3),vec3(6.4,25.6,6.4),1.2,.4),AMBERG,0.);A(min(sph(q-vec3(4.4,28,1.4),.95),sph(q-vec3(1.4,28,4.4),.95)),INK);A(torY(q-vec3(0,22,0),4.2,1.7),CORAL,.1*sin(atan(q.z,q.x)*9.));A(cap(q,vec3(3,21,4),vec3(4.4,14,6.4),1.5),CORAL,.1);A(cylY(q-vec3(0,30.6,0),6.,.7),INK,.15);A(cylY(q-vec3(0,34,0),4.,3.6),INK,.12);A(cylY(q-vec3(0,32,0),4.4,1.),TEAL,.1);A(cap(q,vec3(-5,18,0),vec3(-13,24,-4),.8),BARK);A(cap(q,vec3(4,18,-4),vec3(12,25,-9),.8),BARK);}}
  {vec3 q=p-vec3(24,-9,196);if(length(q)<40.){A(min(cap(q,vec3(-9,0,0),vec3(-9,26,0),1.3),cap(q,vec3(9,0,0),vec3(9,26,0),1.3)),WOODD);rb(q,vec3(-13,11,-1.6),vec3(13,28,1.6),.8,WOOD,max(abs(q.x)-11.4,abs(q.y-19.5)-7.)>0.?.16:-.08);vec2 u=q.xy-vec2(0,20);float t=min(length((u-vec2(0,1.6))/vec2(5.,3.6)),min(length((u-vec2(2.4,-2.6))/vec2(1.7,3.6)),length((u+vec2(2.4,2.6))/vec2(1.7,3.6))));A(max(max((t-1.)*2.,abs(q.z-1.8)-.8),-1e3)*.7,ENAMEL,.25);A(rbox(q-vec3(0,29.2,0),vec3(13.6,1.8,2.6),1.4),SNOW,.12);}}
  {vec3 q=p-vec3(76,-9,214);if(length(q)<26.){A(cap(q,vec3(0,0,0),vec3(0,10,0),1.2),WOODD);A(max(cap(vec3(q.x,q.y,q.z),vec3(0,13,-4),vec3(0,13,4),3.8),-1e3),CORAL,.08);A(rbox(q-vec3(0,17,0),vec3(2.8,1.2,6),1.),SNOW,.12);}}
}
#endif
#ifdef FOLK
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
  float t=smin(ell(p-vec3(0,14.5,0),vec3(6.,6.8,4.9)),cap(p,vec3(-3.4,18,0),vec3(3.4,18,0),2.8),3.);A(t,CLOTH1,.03+(abs(p.x)<.5&&p.z>0.?-.22:0.));A(torY(p-vec3(0,20.4,0),3.4,1.9),P[3]>1.5?CORAL:CREAM,.08*sin(atan(p.z,p.x)*8.));if(P[3]>.5&&P[3]<1.5)A(cap(p,vec3(2,20,3.6),vec3(2.6,14,5.4),1.4),CREAM,.1);
  vec3 ha=vec3(-6.8,11.-w*0.,-w*3.6),hb=vec3(6.8,11,w*3.6);if(po>1.5&&po<2.5){ha=vec3(-4,11.6,7);hb=vec3(4,11.6,7);}else if(po>2.5){ha=vec3(-3.4,17.+w*.8,8.6);hb=vec3(4.4,17.6-w*.8,8.);}
  A(cap(p,vec3(-5.6,17.6,0),ha,2.1),CLOTH1,-.06);A(cap(p,vec3(5.6,17.6,0),hb,2.1),CLOTH1,-.02);A(sph(p-ha,2.1),SKIN1);A(sph(p-hb,2.1),SKIN1);
  vec3 h=p-vec3(0,27.2,.3);if(po>2.5){h.yz=rot(-.25)*h.yz;}
#ifdef KID
  h=(h-vec3(0,.6,0))/1.16;
#endif
 float hd=rbox(h,vec3(6.6,6.2,5.9),5.2);float m=SKIN1,bi=.06;if(h.z>1.){vec2 f=vec2(abs(h.x),h.y);if(length((f-vec2(2.7,-.3))/vec2(1.,1.5))<1.){m=INK;bi=-.3;}else if(length((f-vec2(4.4,-2.6))/vec2(1.4,1.))<1.){m=PINK;bi=0.;}else if(abs(h.x)<1.3&&abs(h.y+2.9)<.6){m=MOUTH;bi=0.;}}A(hd,m,bi);
  float k=P[3];if(k>1.5){A(max(rbox(h-vec3(0,1.2,0),vec3(7.3,6.6,6.6),5.6),-(h.y-1.9)),CAPT,.12*sin(atan(h.z,h.x)*14.));A(max(rbox(h-vec3(0,1.2,0),vec3(7.9,6.9,7.2),5.8),abs(h.y-2.6)-1.3),CREAM,.1*sin(atan(h.z,h.x)*16.));A(sph(h-vec3(0,9,0),2.4),CREAM,.12);A(max(rbox(h-vec3(0,-.4,-1.6),vec3(6.9,5.6,5.2),4.6),h.z-.5),HAIR,0.);}
  else{float hr=rbox(h-vec3(0,1.,-.7),vec3(7.2,6.9,6.6),5.6);hr=max(hr,-max(max(-(h.z-1.4),h.y-2.6-.9*sin(h.x*.9+1.)),-(9.-abs(h.x))*.0-1e2));A(hr,HAIR,.1*sin(h.x*1.6+h.y*.4));if(k>.5){A(sph(h-vec3(0,7.6,-2.6),3.6),HAIR,.1);A(torY(h-vec3(0,5.6,-2),2.8,.9),CORAL);}else A(ell(h-vec3(1.6,6.4,1.6),vec3(5.,2.2,4.6)),HAIR,.12);}
}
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
