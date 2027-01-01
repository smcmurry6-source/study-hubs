// The Red Line: a night train down a big red pipe, seen from the open deck of one of its cars, and the three stations it stops at. Baked in GUM (the wall of the pipe), RUG (paint and carpet), BRICK (what the stations are built of) and GLASS (steam, veins and water):
// the place swaps those for its sore or its healed colors. What goes by (the wall, the roof, the track, what's near) comes round again every 640 across, so that it can go by for ever
#define NEAR(q,r) if(length(q)>r){A(length(q)-r+7.,BRICK);}else
#define LOOP 640.
vec3 round0(vec3 p){float a=p.x*6.2831853/LOOP,r=LOOP/6.2831853+p.z;return vec3(cos(a)*r,p.y,sin(a)*r);}
float wrap0(float k,float n){return mod(k,n);}
float arch(vec2 q,float w){q.x=abs(q.x);return q.y<0.?q.x-w:length(q)-w;}
float heart(vec2 p){p.x=abs(p.x);if(p.y+p.x>1.)return length(p-vec2(.25,.75))-.3536;vec2 a=p-vec2(0,1),b=p-.5*max(p.x+p.y,0.);return sqrt(min(dot(a,a),dot(b,b)))*sign(p.x-p.y);}
void globe(vec3 p,float r){A(sph(p,r),AMBERG,.34,1.);A(cylY(p-vec3(0,r,0),r*.55,r*.24),BRASS,.05);A(cylY(p+vec3(0,r,0),r*.6,r*.24),BRASS,-.05);}
void post0(vec3 p,float h){A(cylY(p-vec3(0,h*.5,0),1.3,h*.5),BRASS,-.04);A(cone(p,vec3(0,0,0),vec3(0,5,0),3.4,1.5),BRASS,-.1);A(torY(p-vec3(0,h*.72,0),1.7,.8),BRASS,.1);globe(p-vec3(0,h+5.,0),4.8);}
void redcell(vec3 q,float r,float m,float look){float l=length(q.xy);float d=ell(q,vec3(r,r*.96,r*.42));d=smax(d,-(length(q-vec3(0,0,r*1.05))-r*.86),r*.3);A(d,m,.08);for(float i=-1.;i<2.;i+=2.)A(ell(q-vec3(i*r*.26+look*r*.1,r*.1,r*.36),vec3(r*.1,r*.16,r*.1)),INK,-.3);A(ell(q-vec3(look*r*.1,-r*.18,r*.36),vec3(r*.16,r*.05,r*.1)),MOUTH,-.2);}
#ifdef GROUND
// who's in the window. k: which one along
void inside0(vec3 q,float k){
  if(k==-1.){vec3 s=q-vec3(-3.,-7.,-6.);A(ell(s,vec3(8.,8.6,5.)),LILAC,.0);vec3 h=s-vec3(-3.4,11.,1.);h.xy=rot(.42)*h.xy;A(sph(h,5.6),SKIN1,.02);A(max(abs(length(h.xy-vec2(-2.,-.4))-1.3)-.4,max(h.y+.4,abs(h.z-5.)-1.)),INK);A(max(abs(length(h.xy-vec2(2.2,-.4))-1.3)-.4,max(h.y+.4,abs(h.z-5.)-1.)),INK);A(cylY(h-vec3(0,4.,0),7.4,.7)-.3,TEAL,.02);A(rbox(h-vec3(0,7.,0),vec3(4.4,3.2,4.4),1.4),TEAL,.0);A(rbox(h-vec3(4.2,7.4,3.4),vec3(1.6,2.2,.4),.3),PAPER,.2);for(float i=-1.;i<2.;i+=2.)A(ell(s-vec3(i*8.+3.,4.,-3.),vec3(5.,8.,1.2)),GLASS,.3,.2);
    vec3 n=q-vec3(12.,-3.,3.2);A(rbox(n,vec3(5.4,3.4,.4),.3),PAPER,abs(n.y)<1.&&abs(n.x)<3.6&&mod(n.x+30.,2.6)<1.8?-.6:.1);}
  else if(k==0.){for(float i=-1.;i<2.;i+=2.){vec3 s=q-vec3(i*11.,-1.5,-5.);s.xz=rot(-i*.5)*s.xz;redcell(s,8.8,CORAL,-i*1.4);A(cylY(s-vec3(0,8.,0),i<0.?6.:4.6,.6)-.3,i<0.?INK:TEAL);A(rbox(s-vec3(0,10.6,0),vec3(3.6,2.4,3.6),1.),i<0.?INK:TEAL,.1);A(rbox(q-vec3(i*4.2,-8.4,.5),vec3(1.9,2.7,.3),.3),WHITE,.1);A(max(max(abs(q.x-i*4.2)-.7,abs(q.y+8.4)-.9),abs(q.z-1.)-.3),CORAL);}A(rbox(q-vec3(0,-12.4,-1.),vec3(8.,.9,4.),.4),WOOD,.1);}
  else if(k==1.){vec3 s=q-vec3(0,-2.,-3.);s.xy=rot(-.5)*s.xy;for(float i=-1.;i<2.;i+=2.)A(cap(s,vec3(-9.,i*2.2,0),vec3(9.,i*2.2,0),.9),BRASS,.1);A(max(abs(length(s.xy-vec2(9.,0))-2.2)-.9,max(9.-s.x,abs(s.z)-.9)),BRASS,.1);A(cone(s,vec3(-8.,2.2,0),vec3(-15.,2.6,2.),1.2,6.),BRASS,.16);A(sph(s-vec3(-16.4,2.7,2.6),4.),INK,.1);A(max(abs(dot(q.xy,normalize(vec2(1.,.8)))-1.)-1.1,max(abs(q.z)-1.2,abs(q.y)-10.)),INK,.25);A(rbox(q-vec3(1.,-13.,-4.),vec3(14.,3.6,6.),2.),CORAL,-.1);A(rbox(q-vec3(12.,4.,1.),vec3(2.4,1.6,.3),.2),PAPER,.2);}
  else if(k==-2.){A(rbox(q-vec3(0,-3.,-8.),vec3(13.,12.,3.),2.4),TEAL,-.05+(length(fract(q.xy*.2)-.5)<.12?-.2:0.));A(rbox(q-vec3(0,-12.4,-3.),vec3(13.,3.,6.),2.),TEAL,.06);A(rbox(q-vec3(-2.,-8.,-1.),vec3(6.4,1.8,3.6),1.2),CORAL,.1+(abs(fract(q.y*.6)-.5)<.12?-.3:0.));vec3 n=q-vec3(2.,2.4,-4.4);A(rbox(n,vec3(6.,2.8,.4),.3),PAPER,abs(n.y)<.9&&abs(n.x)<4.2&&mod(n.x+30.,2.4)<1.6?-.6:.14);}
  else if(k==2.){A(rbox(q-vec3(0,-3.,0),vec3(10.,7.4,.5),.3),PAPER,(mod(q.y+30.,2.4)<.8&&abs(abs(q.x)-4.8)<3.8?-.4:.06)-(abs(q.x)<.4?.3:0.));A(sph(q-vec3(1.,5.4,-4.),5.4),INK,.2);A(cylY(q-vec3(1.,8.,-4.),7.,.7),INK,.1);A(rbox(q-vec3(1.,10.4,-4.),vec3(4.,2.6,4.),1.),INK,.14);for(float i=-1.;i<2.;i+=2.)A(sph(q-vec3(i*9.4,-4.,1.),1.8),GUM,.2);}
  else if(k==-3.){vec3 s=q-vec3(2.,-4.,-4.);A(cone(s,vec3(0,-9,0),vec3(0,10,0),8.6,4.),PINK,.06);for(float i=-1.;i<2.;i+=2.){A(sph(s-vec3(i*2.6-1.,6.,4.2),2.1),EYEW,.1);A(sph(s-vec3(i*2.6-1.6,5.4,5.8),1.),INK,-.2);A(cap(q,vec3(-2.+i*4.,-1.,2.),vec3(-3.-i*3.,-8.,3.),.5),STEEL,.2);}A(rbox(q-vec3(-2.,-10.,1.6),vec3(7.,4.6,.8),.6),CORAL,abs(fract(q.y*.3)-.5)<.2?.3:.0);}
  else{A(max(ell(q-vec3(-4.,-8.,-5.),vec3(9.,11.,4.)),-1e3),INK,.16);A(sph(q-vec3(-4.,4.4,-5.),5.),INK,.18);if(mod(k,2.)<1.)A(cylY(q-vec3(-4.,8.,-5.),7.,.6),INK,.1);}
}
void model(vec3 p){
  // the deck: planks along the edges, a carpet up the middle with somebody's initials in it over and over
  float back=-p.z-34.,front=p.z-61.;float rug=abs(p.z-14.)-25.;float d=max(max(p.y,-p.y-5.),max(back,front));{float m=WOOD,b=.02+.1*(fbm(vec3(p.x*.03,p.z*.5,2.))-.5)-(abs(fract(p.z/7.)-.5)>.45?.22:0.)-(abs(fract(p.x/64.+.37*floor(p.z/7.))-.5)>.49?.2:0.);if(rug<0.){m=RUG;b-=.1;vec2 u=vec2(mod(p.x,32.)-16.,p.z-14.);float dm=abs(u.x)+abs(u.y)*1.1;b=-.16+(rug>-2.6?.32:rug>-4.4?-.2:rug>-5.6?.3:0.)+(abs(dm-13.)<1.3?.26:dm<5.5?-.18:0.)+.06*(h21(floor(p.xz))-.5);}A(d,m,b);}
  // the car's side: a gold lip, a band of paint, forty windows, all of them window seats, and the paint again
  float gap=abs(abs(p.x)-218.)-9.;A(max(rbox(vec3(0,p.y+3.6,p.z-61.),vec3(9.,2.6,2.6),1.2),abs(p.x)-400.),BRASS,.12);
  if(p.y<2.&&p.y>-72.){
    float kx=floor((p.x+6.)/56.);vec3 q=vec3(p.x+6.-(kx+.5)*56.,p.y+29.,p.z-61.);float win=rbox(vec3(q.xy,0),vec3(20.,14.6,20.),5.);if(gap<6.)win=1e3;
    float side=max(max(abs(p.y+28.)-25.,p.z-61.),-p.z+30.);float hole=max(win,-(p.z-46.));float m=RUG,b=.0+.05*(fbm(p*.05)-.5)-smoothstep(-36.,-52.,p.y)*.1;if(abs(p.y+47.6)<1.||abs(p.y+9.6)<.8){m=BRASS;b=.1;}if(abs(abs(q.x)-25.5)<.6&&p.y<-10.&&p.y>-47.)b-=.24;
    if(gap<0.){float f=abs(fract(p.x*.22)-.5)*2.;A((max(max(abs(p.y+26.)-24.,p.z-56.+f*4.),-p.z+30.))*.6,INK,-.1+f*.3);}else{A(max(side,-hole)*.9,m,b);if(win<8.&&p.z>34.){A(max(abs(win-.6)-1.4,abs(p.z-61.4)-1.6),BRASS,.12);A(max(win,abs(p.z-46.)-.8),AMBERG,.0+.16*n3(vec3(q.xy*.12,kx)),.72);if(win<1.)inside0(q,kx);
      // curtains, tied back, and a sill
      for(float i=-1.;i<2.;i+=2.){float u=i*q.x;float cw=17.+4.*smoothstep(-6.,-1.,q.y)*0.-3.4*smoothstep(4.,-7.,q.y)*-1.;A(max(max(-(u-cw+.8*sin(q.y*.2)),u-20.),max(abs(p.z-58.)-1.4-.5*sin(u*2.4),abs(q.y)-14.))*.7,CORAL,-.05+.2*sin(u*2.4));}}}
    A(max(max(abs(p.y+56.)-3.4,p.z-58.),-p.z+20.),INK,.06+(abs(mod(p.x,14.)-7.)<.8?.2:0.));
    float bx=mod(p.x+6.+56.,112.)-56.;A(max(rbox(vec3(bx,p.y+61.,p.z-54.),vec3(30.,3.,3.),1.),-1e3),STEEL,-.12);for(float i=-1.;i<2.;i++)A(cylY(vec3(bx-i*22.,p.y+59.,p.z-56.),2.6+.6*sin(p.y*3.),4.),STEEL,.05);}
  if(p.y>-8.&&p.z>=4.)A(p.z,BRASS); // nothing stands on the deck this side of here, and a ray mustn't step over what's behind it
  if(p.z<4.&&p.y>-8.){
    // the rail round the back of the deck, and lamps on it
    float x=mod(p.x,24.)-12.;A(max(length(vec2(x,p.z+31.))-1.1,abs(p.y-10.)-11.),BRASS,-.04);A(max(length(vec2(p.y-21.,p.z+31.))-1.7,abs(p.x)-400.),BRASS,.1);A(max(length(vec2(p.y-6.,p.z+31.))-1.,abs(p.x)-400.),BRASS,-.05);A(max(abs(length(vec2(x,p.y-13.5))-5.6)-.7,abs(p.z+31.)-.8),BRASS,.0);
    for(float i=0.;i<5.;i++){float X=i<1.?-188.:i<2.?-52.:i<3.?64.:i<4.?186.:-300.;post0(p-vec3(X,0,-30.),46.);}post0(p-vec3(308,0,-30.),46.);
    // the map of the line. Three stops with a lamp each, a scratch, and one that somebody has been at with an eraser
    vec3 m=p-vec3(-91,35,-22);NEAR(m-vec3(0,-8,0),46.){for(float i=-1.;i<2.;i+=2.)A(cylY(m-vec3(i*19.,-18.,-2.),1.6,18.),WOODD,.1);A(rbox(m,vec3(25.,15.,1.6),1.2),PAPER,.02);A(max(rbox(m,vec3(27.,17.,2.4),1.4),-box(m,vec3(24.,14.,9.))),BRASS,.1);vec2 u=m.xy;float ln=abs(u.y-1.-5.*sin(u.x*.16+.6))-.9;if(abs(m.z-1.8)<1.4&&max(abs(u.x)-24.,abs(u.y)-14.)<0.){float b=.04,mm=PAPER,e=0.;if(ln<0.&&u.x<11.){mm=CORAL;b=.05;}for(float i=0.;i<3.;i++){vec2 c=vec2(-18.+i*12.,0);c.y=1.+5.*sin(c.x*.16+.6);float l=length(u-c);if(l<3.){mm=l<1.6?WHITE:INK;b=.1;}if(abs(u.y-c.y-(i==1.?-6.:6.))<.7&&abs(u.x-c.x)<3.6){mm=INK;b=.0;}}vec2 s=u-vec2(17.,-1.);if(min(abs(s.x-s.y*.6),min(abs(s.x+s.y*.8),abs(s.x*.4-s.y+1.6)))<.6&&length(s)<5.4){mm=PAPER;b=-.42;}A(abs(m.z-1.3)-.7,mm,b,e);}globe(m-vec3(0,21.,1.),2.4);}
    // a bench for two, or for one and somebody quite small. A note is tucked in the back of it
    vec3 b=p-vec3(-8,0,-20);NEAR(b-vec3(0,14,0),40.){A(rbox(b-vec3(0,11,0),vec3(27,1.4,6.),.8),WOOD,.12+.05*sin(b.x*.5));for(float i=0.;i<3.;i++)A(rbox(b-vec3(0,17.+i*5.,-6.-i*.8),vec3(27,1.7,1.),.7),WOOD,.08+.05*i);for(float i=-1.;i<2.;i+=2.){A(cap(b,vec3(i*25.,0,4),vec3(i*25.,16,4),1.4),BRASS);A(cap(b,vec3(i*25.,0,-6),vec3(i*25.,29,-8),1.4),BRASS);A(cap(b,vec3(i*25.,16,4.5),vec3(i*25.,17,-7),1.4),BRASS,.12);A(sph(b-vec3(i*25.,30.6,-8.),2.3),BRASS,.2);}
      A(rbox(b-vec3(-15,14.4,0),vec3(8.6,2.4,5.4),2.),CORAL,.0+(abs(mod(b.x+b.z,5.)-2.5)<.5?.24:0.));vec3 k=b-vec3(15.,14.,.4);A(ell(k,vec3(5.,2.2,4.2)),TEAL,.08);A(sph(k-vec3(0,2.,0),1.1),BRASS,.1);}
    // the bell cord, up by the ceiling, on a hook meant for somebody tall. Three small suitcases, stacked like stairs
    vec3 c=p-vec3(112,0,-22);if(length(c-vec3(6,38,0))<62.){A(cylY(c-vec3(14.,41.,-3.),1.7,41.),BRASS,-.02);A(cone(c,vec3(14,0,-3),vec3(14,6,-3),4.4,1.9),BRASS,-.1);A(cap(c,vec3(14,80,-3),vec3(0,83,0),1.5),BRASS,.05);A(max(ell(c-vec3(0,77.,0),vec3(5.6,6.6,5.6)),-(c.y-73.)),BRASS,.16);A(torY(c-vec3(0,73.4,0),5.4,1.),BRASS,.24);A(cap(c,vec3(.6,72,1.),vec3(-.4,60,1.5),.8),ROPE,.12*sin(c.y*2.));A(cone(c,vec3(-.4,60,1.5),vec3(-.6,55,1.6),1.5,2.7),CORAL,.12+.14*sin(c.x*4.));A(torZ(c-vec3(-.6,52.4,1.6),2.6,.8),BRASS,.16);}else A(length(c-vec3(6,38,0))-56.,BRASS);
    vec3 s=p-vec3(121,0,-12);NEAR(s-vec3(0,14,0),40.){for(float i=0.;i<3.;i++){vec3 q=s-vec3(i*3.6-2.,5.6+i*10.4,0);q.xz=rot(.12*sin(i*4.)+.1)*q.xz;vec3 z=vec3(17.-i*3.6,5.,8.-i);float mm=i<1.?TEAL:i<2.?LEATHER:CORAL;float e=rbox(q,z,1.6);A(e,mm,.06+.08*(n3(q*.4)-.5));A(max(e-.7,abs(abs(q.x)-z.x*.55)-1.3),i<1.?LEATHER:i<2.?WOODD:CREAM,.0);A(max(e-.5,length(max(abs(q.yz)-z.yz+2.2,0.))<.01?1.:abs(abs(q.x)-z.x)-1.4),BRASS,-.02);A(max(abs(length(q.xy-vec2(0,-.4))-2.4)-.7,max(abs(q.z-z.z-1.)-.7,q.y)),BRASS,.12);A(cylZ(q-vec3(i*3.-5.,-1.4+i*.3,z.z),2.,.6),i==1.?GLASS:AMBERG,.1);}
      vec2 f=s.xz-vec2(6.,1.);if(abs(s.y-31.9)<1.2)A(max(min(ell(vec3(f.x,0,f.y),vec3(1.5,9.,2.4)),length(f-vec2(0,-3.6))-1.1),abs(s.y-32.)-.4),WOODD,-.3);}
  }
}
#endif
#ifdef WHEEL
void model(vec3 p){float a=P[0]*.7853982;float l=length(p.xy);A(max(abs(l-10.2)-1.8,abs(p.z)-2.4),STEEL,.08);A(max(l-11.6,abs(p.z+2.)-1.),STEEL,-.1);vec2 q=rot(-a)*p.xy;float s=1e3;for(float i=0.;i<2.;i++){vec2 u=rot(i*1.5708)*q;s=min(s,abs(u.x)-1.3);}A(max(max(s,l-9.),abs(p.z)-1.4),CORAL,.04);A(cylZ(p,3.2,3.4),BRASS,.12);A(sph(p-vec3(rot(a)*vec2(0,6.4),2.4),1.3),BRASS,.2);}
#endif
#ifdef TRACK
void model(vec3 p){ // sleepers, two rails and what's between them, which is mostly gravel and one umbrella
  vec3 w=round0(p);float g=p.y+76.-2.6*n3(w*.24)-1.4*n3(w*.6);A(max(g,abs(p.z-20.)-90.)*.7,GUMD,-.1+.34*(n3(w*.42)-.5));float x=mod(p.x,20.)-10.,k=floor(p.x/20.);A(rbox(vec3(x,p.y+73.,p.z-42.),vec3(4.4,2.6,30.),1.),WOODD,.06+.1*(h11(wrap0(k,32.))-.5)+.06*sin(p.z*.8));
  for(float i=0.;i<2.;i++){float z=30.+i*26.;A(max(rbox(vec3(0,p.y+68.4,p.z-z),vec3(9.,1.3,2.2),.6),-1e3),STEEL,.22);A(rbox(vec3(0,p.y+70.6,p.z-z),vec3(9.,2.,1.),.4),STEEL,-.2);}
  vec3 u=p-vec3(120,-71,72);A(max(ell(u,vec3(15.,5.,5.)),-u.x-9.),TEAL,.1*sin(u.x*.7));A(cap(u,vec3(-20,0,0),vec3(14,0,0),.8),WOODD);vec3 b=p-vec3(-210,-73,74);A(ell(b,vec3(7,4.,4.)),CORAL,.0);
  float f=p.z-96.-4.*n3(w*.1);A(max(f,p.y+76.)*.7,GUMD,-.18+.24*(fbm(w*.09)-.5));
}
#endif
#ifdef FAR
// the wall of the pipe, going by: rings of muscle, a vein or two, a lamp in every other bay, and what's stuck up on it
void model(vec3 p){vec3 w=round0(p);float x=mod(p.x,80.)-40.,k=wrap0(floor(p.x/80.),8.);float cv=p.y-40.;float wall=p.z+40.-cv*cv*.0036+3.*(fbm(w*.05)-.5)*2.;A(wall*.7,GUM,-.12+.3*(fbm(w*.045)-.5)-(abs(fract(p.y/26.+.04*sin(p.x*.0785))-.5)>.46?.14:0.));
  float z0=-40.+cv*cv*.0036;float rg=length(vec2(abs(x)-40.,(p.z-z0)*.9))-9.-1.6*sin(p.y*.24+k);A(rg*.7,GUM,.05+.1*sin(p.y*.24+k));A((length(vec2(abs(x)-40.,(p.z-z0-8.)))-3.)*.8,GUM,.24);
  for(float i=0.;i<3.;i++){float y=8.+i*44.+5.*sin(p.x*6.2831853/320.+i*2.)+2.*sin(p.x*6.2831853/160.+i);float zz=-40.+(y-40.)*(y-40.)*.0036;A((length(vec2(p.y-y,p.z-zz-3.))-(i==1.?3.:4.4))*.8,i==1.?RUG:GLASS,.0+.1*sin(p.x*.3927));}
  if(mod(k,2.)<1.){vec3 l=vec3(x,p.y-74.,p.z+30.);A(cylZ(l,9.,4.),BRASS,-.1);A(ell(l-vec3(0,0,5.),vec3(7.,7.,4.)),AMBERG,.2,1.);A(max(max(abs(l.x)-.8,abs(l.y)-8.),abs(l.z-8.4)-.8),BRASS);A(max(max(abs(l.y)-.8,abs(l.x)-8.),abs(l.z-8.4)-.8),BRASS);}
  else{vec3 l=vec3(x,p.y-52.,p.z+32.);float n=floor(k*.5);l.xy=rot(.05*sin(n*3.))*l.xy;if(length(l)<34.){A(rbox(l,vec3(15.,20.,1.4),.6),PAPER,-.1);vec2 u=l.xy;float m=PAPER,b=-.02;if(n<1.){float h=heart(vec2(u.x,u.y+9.)/17.);if(h<0.){m=CORAL;b=.1;}}else if(n<2.){if(length((u-vec2(0,2.))*vec2(1.,1.4))<9.){m=TEAL;b=.06;}if(length(u-vec2(-3.,3.))<2.){m=WHITE;b=.3;}}else if(n<3.){if(abs(u.x)<4.&&abs(u.y-3.)<9.&&abs(u.y-3.)>0.){m=u.y>3.?CORAL:BLUEG;b=.1;}}else{if(max(abs(u.x)-10.,abs(u.y-3.)-8.)<0.){m=mod(u.x+u.y,6.)<3.?AMBERG:RUG;b=.05;}}if(u.y<-10.&&mod(u.y+40.,4.)<1.6&&abs(u.x)<11.-3.*step(u.y,-14.)){m=INK;b=.1;}A(max(rbox(l,vec3(13.6,18.6,2.),.4),-l.z+.6),m,b);}else A(length(l)-28.,PAPER);}
}
#endif
#ifdef CEIL
void model(vec3 p){ // the roof of the pipe: rings, wires, and a lamp on a chain that's been swinging since the last train
  vec3 w=round0(p);float x=mod(p.x,80.)-40.,k=wrap0(floor(p.x/80.),8.);float y=22.-p.z*p.z*.004;A(max(-(p.y-y)+3.*(fbm(w*.07)-.5),abs(p.z)-54.)*.6,GUM,-.2+.26*(fbm(w*.05)-.5));A(max(length(vec2(abs(x)-40.,p.y-y+2.))-9.-1.4*sin(p.z*.3),abs(p.z)-54.)*.7,GUM,-.02+.1*sin(p.z*.3));
  for(float i=0.;i<3.;i++){float sg=-6.-i*5.-10.*(1.-pow(x/40.,2.))*(.6+.3*i);A((length(vec2(p.y-sg-8.,p.z-26.+i*18.))-1.3)*.7,i==1.?GLASS:INK,.12);}
  if(mod(k,4.)==1.){vec3 l=vec3(x,p.y+26.,p.z-20.);A(max(length(l.xz)-.8,abs(l.y-22.)-18.),BRASS);A(max(cone(l,vec3(0,8,0),vec3(0,-1,0),3.,13.),-(l.y+1.)),TEAL,.05);A(sph(l-vec3(0,-1,0),5.),AMBERG,.4,1.);}
  for(float i=0.;i<3.;i++){float X=-26.+i*24.+6.*h11(k+i),L=8.+16.*h11(k*3.+i);vec3 q=vec3(x-X,p.y,p.z-30.+i*20.);A(cone(q,vec3(0,18,0),vec3(1,-L,0),5.,1.4)*.8,GUM,.02);A(sph(q-vec3(1,-L-1.,0),2.6),GUM,.24);}
}
#endif
#ifdef FORE
void model(vec3 p){ // what's between you and the train: a pipe, a signal, a lever nobody pulls
  p.y-=48.;vec3 w=round0(p);float x=mod(p.x,160.)-80.,k=wrap0(floor(p.x/160.),4.);float y=-92.;A(max(p.y-y-3.*n3(w*.12),abs(p.z)-20.)*.7,GUMD,-.3+.2*(n3(w*.3)-.5));A((length(vec2(p.y+82.,p.z-4.))-7.)*.9,GUM,-.14);A((length(vec2(p.y+82.,length(vec2(mod(p.x,40.)-20.,0.))>3.?1e3:p.z-4.))-8.6)*.9,BRASS,-.16);
  if(k<1.){vec3 q=vec3(x,p.y+88.,p.z);A(cylY(q-vec3(0,24,0),2.2,26.),INK,.1);A(rbox(q-vec3(0,50,0),vec3(7.,12.,4.),2.),INK,.08);A(sph(q-vec3(0,55,4),3.6),LEAF,.3,1.);A(sph(q-vec3(0,45,4),3.6),CORAL,-.3,.1);}
  else if(k<3.){vec3 q=vec3(x,p.y+88.,p.z);A(cap(q,vec3(0,0,0),vec3(9,28,0),2.),STEEL,-.1);A(sph(q-vec3(10,31,0),4.),CORAL,-.1);A(rbox(q,vec3(12,6,8),2.),INK,.1);}
  else{vec3 q=vec3(x,p.y+88.,p.z);A(cylY(q-vec3(0,14,0),2.,16.),WOODD);vec3 b=q-vec3(0,32,2);b.xy=rot(.785)*b.xy;A(rbox(b,vec3(8.,8.,1.),.6),AMBERG,max(abs(b.x),abs(b.y))>6.?-.4:-.1);}
}
#endif
#ifdef VILLAGE
#define PLAT -5.
#define ORANGE0 AMBERG
// what every station has: a platform with a pale edge, a bench, lamps, and a roof held up by iron
void platform(vec3 p){A(max(max(p.y-PLAT,-p.y-30.),abs(p.z+88.)-44.),BRICK,p.z>-51.?.34:.02+(abs(fract(p.x/18.)-.5)>.47||abs(fract(p.z/14.)-.5)>.46?-.16:0.)+.1*(fbm(vec3(p.xz*.06,3.))-.5));A(max(max(abs(p.y-PLAT+1.6)-1.8,abs(p.z+45.)-1.6),abs(p.x)-400.),CREAM,.12);}
void sign0(vec3 q,float k){A(rbox(q,vec3(19.,7.4,1.4),1.),TEAL,-.1);A(max(rbox(q,vec3(20.4,8.8,2.),1.4),-box(q,vec3(18.4,6.8,9.))),BRASS,.1);for(float i=0.;i<4.;i++){float X=-2.+i*5.4;A(rbox(q-vec3(X,0,1.4),vec3(1.9,.9+.6*h11(i+k),.7),.4),WHITE,.1);}vec2 u=q.xy-vec2(-12.4,0);float d=k<1.?heart(vec2(u.x,u.y+4.)/8.)*8.:k<2.?max(length((u-vec2(0,1.))*vec2(.8,1.3))-4.4,-u.y-3.-u.x*.6):max(length(u*vec2(1.3,.9))-4.2,-(length(u-vec2(3.4,0))-2.4));A(max(d,abs(q.z-1.4)-.8),k==1.?ORANGE0:CORAL,.1);}
void rooflet(vec3 p){float x=mod(p.x,24.)-12.;A(max(abs(p.y-72.-p.z*.0-5.*cos(x*.26))-1.6,max(abs(p.z+76.)-24.,abs(abs(p.x)-150.)-46.))*.7,GLASS,-.16,.04);A(max(max(abs(p.y-69.)-1.4,abs(p.z+53.)-1.4),abs(abs(p.x)-150.)-46.),STEEL,-.05);{float X=abs(abs(p.x)-150.)-34.;vec3 q=vec3(X,p.y,p.z+56.);A(cylY(q-vec3(0,32,0),1.7,38.),STEEL,-.1);A(torZ(vec3(abs(q.x)-7.,q.y-62.,q.z),6.,1.),STEEL,-.05);A(cone(q,vec3(0,-5,0),vec3(0,4,0),4.,2.),STEEL,-.1);}{vec3 q=vec3(abs(p.x)-150.,p.y-60.,p.z+56.);A(cylY(q-vec3(0,6,0),.6,4.),BRASS);globe(q,4.2);}}
void bench1(vec3 q,float m){A(rbox(q-vec3(0,9,0),vec3(15,1.2,4.),.7),WOOD,.1);A(rbox(q-vec3(0,16,-4.),vec3(15,3.,1.),.7),WOOD,.04);for(float i=-1.;i<2.;i+=2.)A(cap(q,vec3(i*12.,-1,2),vec3(i*12.,9,2),1.1),STEEL);}
void model(vec3 p){platform(p);
#if STOP==0
  // Heart Central. Four platforms, a gate to each that only swings one way, and over it all a heart the size of a town hall, with the time in it. The time is lub, and then it's dub
  rooflet(p);sign0(p-vec3(-150,44,-58),0.);sign0(p-vec3(150,44,-58),0.);bench1(p-vec3(-164,PLAT,-66),0.);bench1(p-vec3(168,PLAT,-66),0.);
  vec3 q=p-vec3(0,PLAT,-96);float hall=max(rbox(q-vec3(0,30,0),vec3(84,32,26),3.),-1e3);float hl=1e3;for(float i=0.;i<4.;i++)hl=min(hl,max(arch(q.xy-vec2(-60.+i*40.,24.),14.),-(q.z-8.)));A(max(hall,-hl)*.9,BRICK,.04+.1*(fbm(p*.07)-.5)-(abs(fract(q.y/9.)-.5)>.46?.12:0.));
  for(float i=0.;i<4.;i++){vec3 g=q-vec3(-60.+i*40.,0,26.);float a=arch(g.xy-vec2(0,24.),14.);A(max(max(abs(a-1.)-2.2,abs(g.z)-3.4),-g.y),CREAM,.05+.08*step(.5,fract(atan(g.y-24.,g.x)*2.6)));A(max(max(a,abs(g.z+18.)-1.),-g.y),mod(i,2.)<1.?GLASS:RUG,.0,.35);
    // the leaves of the gate
    for(float s=-1.;s<2.;s+=2.){vec3 l=g-vec3(s*7.,17.,-8.);l.xz=rot(s*.5)*l.xz;A(max(rbox(l,vec3(7.,17.,1.),1.),length(vec2(l.x+s*3.,l.y+8.))-26.)*.9,CREAM,-.05+(abs(mod(l.x+20.,3.6)-1.8)<.4?-.24:0.));}A(sph(g-vec3(0,44.,2.),3.2),i<2.?GLASS:CORAL,.3,.9);}
  for(float i=0.;i<5.;i++){vec3 c=q-vec3(-80.+i*40.,0,28.);A(cylY(c-vec3(0,27,0),3.6+.3*sin(atan(c.z,c.x)*8.),27.),CREAM,-.02);A(rbox(c-vec3(0,55.,0),vec3(5.6,2.,5.),.8),CREAM,.14);A(rbox(c-vec3(0,1.,0),vec3(5.,2.4,5.),.8),CREAM,.0);}A(rbox(q-vec3(0,60.,4.),vec3(89,3.4,30),1.4),CREAM,.12);A(rbox(q-vec3(0,64.4,2.),vec3(82,2.,26),1.),BRASS,.05);
  vec3 h=q-vec3(0,64.,0);float hs=heart(vec2(h.x,h.y+3.)/96.)*96.;float hz=abs(h.z)-22.*sqrt(clamp(-hs/26.,0.,1.));float hd=max(hs,(hz)*.72);hd=min(hd,1e3);A(smax(hd,-(h.y-1.),2.)*.7,GUM,.1+.16*(fbm(p*.05)-.5)+.12*smoothstep(-3.,-.5,hs));
  // its own pipes, over the top: the big red one that bends, and the blue one that doesn't
  {vec2 c=h.xy-vec2(9.,76.);float r=abs(length(c)-20.);float arc=length(vec2(max(-c.y,0.)<=0.?r:1e2,h.z+4.))-8.;A(arc,RUG,.08+.05*sin(atan(c.y,c.x)*20.));A(cylY(h-vec3(29.,66.,-4.),8.,10.),RUG,.04);A(cylY(h-vec3(-11.,68.,-4.),8.,9.),RUG,.08);for(float i=0.;i<3.;i++)A(cylY(h-vec3(-2.+i*11.,103.-abs(i-1.)*2.,-4.),3.2,9.),RUG,.12);A(cylY(h-vec3(-34.,78.,-6.),7.,30.),GLASS,.02);A(torY(h-vec3(-34.,96.,-6.),7.4,2.),BRASS,.1);A(torY(h-vec3(-34.,72.,-6.),7.4,2.),BRASS,.1);}
  // the little vessels on its front, lit from inside
  {float v=abs(h.x*.4+h.y-52.-6.*sin(h.x*.12));float u=abs(h.x-16.-5.*sin(h.y*.12)+h.y*.1);if(hs<-5.&&h.z>4.&&min(u,v)<1.5&&length(h.xy-vec2(0,39.))>21.)A(max(hd-1.,-1e3)*.7,u<v?RUG:GLASS,.0,.12);}
  vec3 c=h-vec3(0,39.,22.);A(cylZ(c,17.4,4.),BRASS,.05);A(cylZ(c-vec3(0,0,2.),14.6,3.),CREAM,.1,.55);A(torZ(c-vec3(0,0,4.),16.4,2.2),BRASS,.2);for(float i=0.;i<12.;i++){float a=i*.5236;A(sph(c-vec3(cos(a)*11.8,sin(a)*11.8,5.2),mod(i,3.)<1.?1.3:.8),INK);}
  for(float i=-1.;i<2.;i+=2.)for(float j=0.;j<2.;j++){vec3 w=h-vec3(i*(31.-j*2.),52.-j*17.,20.-j*2.);if(j<1.||true)A(ell(w,vec3(5.4,7.4,4.)),AMBERG,-.05,.7);A(max(abs(length(w.xy*vec2(1.3,1.))-7.6)-1.,abs(w.z-1.)-3.),BRASS,.1);}
#elif STOP==1
  // Liver Junction. Everything that has been swallowed comes through here to be sorted, stamped and made harmless. There's a queue. There are five hundred windows, and they're all open
  sign0(p-vec3(-150,46,-54),1.);for(float i=-1.;i<2.;i+=2.)A(cylY(p-vec3(-150.+i*16.,20.,-55.),1.4,26.),STEEL);bench1(p-vec3(-112,PLAT,-62),1.);
  vec3 q=p-vec3(16,PLAT,-100);float lob=smin(ell(q-vec3(-30,78,0),vec3(82,42,30)),ell(q-vec3(66,72,0),vec3(58,27,26)),14.);lob=smax(lob,-(q.y-58.-q.x*.05),3.);lob=smax(lob,-(abs(q.x-30.-(q.y-60.)*.2)-1.6),3.);A(lob*.8,BRICK,-.04+.2*(fbm(p*.06)-.5)+(abs(fract(q.y/7.+.25*floor(q.x/9.))-.5)>.45?-.1:0.));
  float body=rbox(q-vec3(0,28,0),vec3(98,32,24),3.);float wx=mod(q.x+7.,14.)-7.,wk=floor((q.x+7.)/14.);float wy=mod(q.y-6.,17.)-8.5,wj=floor((q.y-6.)/17.);float wn=max(max(abs(wx)-4.4,abs(wy)-5.6),abs(abs(q.x)-46.)-46.);if(wj<0.||wj>2.)wn=1e2;bool lit=h11(wk*3.+wj*7.)>.3;A(max(body,-max(wn,-(q.z-20.)))*.9,CREAM,-.06+.1*(fbm(p*.05)-.5));A(max(wn,abs(q.z-19.)-1.),lit?AMBERG:INK,.05,lit?.9:0.);A(max(max(abs(q.y-59.)-2.4,abs(q.z)-28.),abs(q.x)-101.),BRASS,.05);
  // the round window, with a cat's face of a clerk in it, and the chute: a pill goes in at the top, and out at the bottom, no trouble to anybody
  vec3 r=q-vec3(-30,84,28.);A(cylZ(r,13.,3.),AMBERG,.1,.9);A(torZ(r-vec3(0,0,2.),13.6,2.4),BRASS,.15);A(sph(r-vec3(2,-4,3),5.),INK);A(ell(r-vec3(2,-12,3),vec3(8,6,3)),INK);A(cylY(r-vec3(2,.6,3.),5.6,.7),INK);
  {vec3 c=q-vec3(82,58,30);float u=clamp((c.y+54.)/60.,0.,1.);float cx=-10.*sin(u*9.);A(max(length(vec2(c.x-cx,c.z))-6.4,max(c.y-6.,-c.y-52.))*.6,GLASS,.12+.1*sin(c.y*.7),.16);for(float i=0.;i<4.;i++){float yy=-46.+i*15.,uu=(yy+54.)/60.;vec3 k=c-vec3(-10.*sin(uu*9.),yy,5.4);k.xy=rot(i)*k.xy;A(cap(k,vec3(-2,0,0),vec3(2,0,0),2.2),k.x<0.?CORAL:WHITE,.1,.2);}A(max(cone(c,vec3(0,6,0),vec3(0,16,0),6.,13.),-(length(c-vec3(0,20,0))-10.)),BRASS,.1);}
  for(float i=0.;i<3.;i++){vec3 c=q-vec3(-70.+i*26.,112.-i*3.,-6.);A(cone(c,vec3(0,-16,0),vec3(0,14.+i*4.,0),6.4,5.),BRICK,.1+.08*sin(c.y*.9));A(torY(c-vec3(0,15.+i*4.,0),5.6,1.8),CREAM,.1);A(cylY(c-vec3(0,15.6+i*4.,0),4.6,.8),INK);}
  // the gallbladder is where they keep the green paint
  {vec3 g=q-vec3(38,54,26);A(smin(ell(g,vec3(9.4,13.,8.)),cone(g,vec3(0,8,0),vec3(-3,22,-3),5.,3.),4.),LEAF,.05);A(torY(g-vec3(-1.6,14.,-1.),4.6,1.3),BRASS,.1);A(sph(g-vec3(-3,4,7.4),1.8),WHITE,.4);}
  // sidings: two arms up, one arm down, and sacks
  for(float i=0.;i<2.;i++){vec3 s=p-vec3(-178.+i*346.,PLAT,-60.);A(cylY(s-vec3(0,42,0),1.7,42.),STEEL,-.05);for(float j=0.;j<2.;j++){vec3 a=s-vec3(0,76.-j*22.,2.);a.xy=rot(mod(i+j,2.)<1.?-.6:.1)*a.xy;A(rbox(a-vec3(9,0,0),vec3(10,2.6,.8),.4),CORAL,abs(a.x-14.)<1.6?.6:.05);A(sph(a-vec3(-2.6,0,1.),2.4),mod(i+j,2.)<1.?LEAF:CORAL,.3,1.);}A(sph(s-vec3(0,86,0),2.8),BRASS,.2);}
  for(float i=0.;i<5.;i++){vec3 s=p-vec3(122.+mod(i,3.)*15.+step(2.5,i)*7.,PLAT+6.+step(2.5,i)*11.,-62.);A(smin(ell(s,vec3(8.6,7.,7.)),cone(s,vec3(0,5,0),vec3(1.,9,0),2.,3.2),2.),ROPE,.06+.1*(n3(s*.4+i)-.5));A(torY(s-vec3(0,6.4,0),2.3,.8),CORAL);}
#else
  // Kidney Falls. Two chalets with the same back, a waterfall between them that's cleaned forty times a day, and a glasshouse where it's done, up a stair that goes round and round and has forgotten something
  sign0(p-vec3(-140,42,-54),2.);for(float i=-1.;i<2.;i+=2.)A(cylY(p-vec3(-140.+i*16.,18.,-55.),1.4,24.),STEEL);bench1(p-vec3(142,PLAT,-62),2.);
  float ry=PLAT+10.*smoothstep(-70.,-90.,p.z)+58.*smoothstep(-92.,-112.,p.z)*smoothstep(200.,60.,abs(p.x+6.));A(max(p.y-ry-6.*(n3(p*.08)-.5)*smoothstep(-80.,-90.,p.z),abs(p.z+110.)-32.)*.55,BRICK,-.12+.34*(fbm(p*.06)-.5));
  for(float s=-1.;s<2.;s+=2.){vec3 q=p-vec3(-6.+s*76.,62.,-104.);vec2 u=q.xy*vec2(s,1.);float bean=length((u-vec2(6,0))*vec2(1.,.72))-36.;bean=smax(bean,-(length((u-vec2(-30.,0.))*vec2(1.,.9))-20.),12.);float d=max(bean,abs(q.z)-17.);d=smax(bean,abs(q.z)-17.,9.);A(d*.75,GUM,.06+.16*(fbm(p*.06)-.5)+(bean>-4.?.12:0.));A(max(max(abs(bean+4.)-1.6,abs(q.z-16.4)-1.4),-1e3)*.8,CREAM,.1);
    // windows, a balcony, a door, and window boxes
    for(float i=0.;i<5.;i++){vec2 c=i<2.?vec2(6.+i*17.,24.):i<4.?vec2(8.+(i-2.)*17.,2.):vec2(24.,-20.);vec3 w=q-vec3(s*c.x,c.y,17.4);A(rbox(w,vec3(4.8,5.8,1.4),i<4.?4.:1.),AMBERG,.05,.9);A(max(rbox(w,vec3(6.2,7.2,2.2),i<4.?5.:1.4),-rbox(w,vec3(4.6,5.6,9.),i<4.?4.:1.)),WOOD,.1);A(max(min(abs(w.x),abs(w.y))-.5,max(max(abs(w.x)-4.6,abs(w.y)-5.6),abs(w.z-1.)-.8)),WOOD);if(i>1.&&i<4.){A(rbox(w-vec3(0,-8.4,2.6),vec3(6.4,1.8,2.4),.6),WOODD,.05);for(float j=0.;j<3.;j++)A(sph(w-vec3(-4.+j*4.,-6.,3.),2.),j==1.?AMBERG:CORAL,.2);}}
    A(rbox(q-vec3(s*16.,12.,20.),vec3(24.,1.,5.),.5),WOOD,.1);for(float i=0.;i<7.;i++)A(cylY(q-vec3(s*(-5.+i*7.),16.,24.),.8,4.),WOOD);A(rbox(q-vec3(s*16.,20.4,24.),vec3(24.,1.,1.),.5),WOOD,.16);
    vec3 c=q-vec3(s*20.,54.,-4.);A(rbox(c,vec3(5.,11.,5.),1.),BRICK,.1);A(rbox(c-vec3(0,11.6,0),vec3(6.6,1.6,6.6),.6),CREAM,.1);}
  // the falls
  {vec3 q=p-vec3(-6.,0,-82.);float wv=1.4*sin(q.x*.9+3.*n3(vec3(q.x*.3,q.y*.05,1.)));float f=max(abs(q.x)-13.-4.*smoothstep(60.,0.,q.y),max(abs(q.z+10.*smoothstep(0.,60.,q.y)-1.)-4.-wv*.6,max(q.y-68.,-q.y-8.)));A(f*.6,GLASS,.1+.24*sin(q.x*.9+2.*n3(vec3(q.x*.4,q.y*.06,2.))),.18);for(float i=0.;i<7.;i++)A(sph(q-vec3(-20.+i*6.6,-2.+3.*h11(i),5.),5.+2.*h11(i+3.)),WHITE,.0,.05);A(ell(q-vec3(0,-5.,9.),vec3(31.,4.,15.)),GLASS,.05,.12);}
  // the glasshouse: a round one, over the top of it, with a knot of pipe inside
  {vec3 g=p-vec3(-6.,84.,-104.);A(torY(g-vec3(0,-13.,0),20.,2.4),BRASS,.05);float a=atan(g.z,g.x);float sh=length(g)-23.;if(sh<6.){float rib=max(abs(sh)-1.,min(abs(sin(a*4.))*length(g.xz)*.25-.9,abs(mod(g.y+40.,12.)-6.)-.7));A(max(rib,-g.y-13.)*.7,CREAM,.1);for(float i=0.;i<4.;i++){vec3 k=g;k.xy=rot(i*.8)*k.xy;k.yz=rot(i*1.1)*k.yz;A(torY(k-vec3(0,3.*sin(i*2.),0),9.+2.*sin(i*3.),2.9),mod(i,2.)<1.?RUG:CORAL,.12,.3);}A(max(length(g)-6.,-1e3),AMBERG,.3,1.);}else A(sh-3.,CREAM);A(cone(g,vec3(0,22,0),vec3(0,34,0),2.,.5),BRASS,.1);A(sph(g-vec3(0,35,0),2.4),AMBERG,.3,1.);}
  // the pipe that goes down, and back up, and round
  {vec3 q=p-vec3(158.,0,-84.);float a=atan(q.z,q.x);for(float i=0.;i<4.;i++)A((length(vec2(length(q.xz)-13.,q.y-16.-i*13.-a*2.07))-4.)*.7,GLASS,.06+.1*sin(a*9.),.14);A(cylY(q-vec3(0,32,0),2.4,42.),BRASS,-.05);A(cone(q,vec3(0,74,0),vec3(0,86,0),7.,.8),CORAL,.05);}
#endif
}
#endif
#ifdef GARLAND
// lamps in colored glass and signal flags, on the line between two posts. P[0] is the draft
void model(vec3 p){float x=p.x/92.,sag=-16.*(1.-x*x);if(abs(p.y-sag+8.)>26.){A(abs(p.y-sag+8.)-22.,ROPE);return;}A(max(length(vec2(p.y-sag,p.z))-.8,abs(p.x)-92.),ROPE,.1);float c=floor(p.x/15.4),l=p.x-(c+.5)*15.4,k=mod(c+40.,2.);float X=(c+.5)*15.4;if(abs(X)<90.){float y0=-16.*(1.-pow(X/92.,2.));vec3 f=vec3(l,p.y-y0,p.z);f.yz=rot(.24*sin(P[0]+c*1.3))*f.yz;f.xy=rot(.07*sin(P[0]+c))*f.xy;
  if(k<1.){vec3 q=f-vec3(0,-7.4,0);A(ell(q,vec3(3.8,4.8,3.8)),mod(c+40.,4.)<2.?AMBERG:CORAL,.3,1.);A(cylY(q-vec3(0,5.,0),2.2,1.),BRASS,.1);}else{vec3 q=f-vec3(0,-7.,0);A(rbox(q,vec3(5.,6.,.6),.4),mod(c+40.,3.)<1.?TEAL:mod(c+40.,3.)<2.?CREAM:RUG,.05+.1*sin(q.x*.8+P[0]));A(max(length(q.xy)-2.4,abs(q.z)-1.),mod(c+40.,3.)<1.?WHITE:CORAL,.1);}}}
#endif
#ifdef CELL
// one of the ones who carry the air about. It goes along on its side, with a bubble of it. P[0]: how far round it has turned
void model(vec3 p){float t=P[0];p.xy=rot(.16*sin(t))*p.xy;p.xz=rot(.5+.4*sin(t))*p.xz;redcell(p,11.,CORAL,-.8);A(torY(p-vec3(0,9.,0),5.4,1.),TEAL);A(rbox(p-vec3(0,11.,0),vec3(4.6,2.4,4.),1.6),TEAL,.1);vec3 b=p-vec3(-12.,2.+1.4*sin(t),6.);A(sph(b,5.),GLASS,.3,.2);A(sph(b-vec3(-1.6,1.8,3.8),1.3),WHITE,.5,.4);A(cone(p,vec3(-8,-2,3),vec3(-11,-1.,6),2.,1.6),CORAL,.1);}
#endif
#ifdef MAP
// the pipe, cut open from the top of the neck to a long way down: a line that goes round and round, a small train on it, and the three places it stops
void model(vec3 p){p/=.84;float Y=-p.y;float cx=44.*sin(Y*.034+.4);float d0=abs(p.x)-84.-5.*sin(Y*.06);float shell=max(max(p.y+2.,d0),p.z-6.);
  // the tunnel winds down through it
  float tun=1e3;float yy=Y;for(float i=-2.;i<3.;i++){float y=Y+i*6.;tun=min(tun,length(vec3(p.x-44.*sin(y*.034+.4),i*6.,p.z-4.))-15.);}tun=min(tun,max(abs(p.x-cx)-15.,-p.z+2.)*.6);
  float hol=tun;for(float i=0.;i<3.;i++){float y=46.+i*92.;hol=smin(hol,ell(vec3(p.x-44.*sin(y*.034+.4)*.4,Y-y,p.z-4.),vec3(56.,34.,18.)),10.);}
  A(smax(shell,-hol,5.)*.6,GUM,.02+.24*(fbm(vec3(p.xy*.05,2.))-.5)-Y*.0006+(abs(hol-4.)<2.?.16:0.));A((p.z+13.)*.8,GUMD,-.3+.2*(fbm(vec3(p.xy*.05,1.))-.5));if(abs(d0)<8.)A(max(max(abs(d0+3.)-3.,p.z-8.),p.y+2.)*.7,RUG,.05+.1*sin(Y*.4));
  // the line itself, and who's on it
  {float dx=p.x-cx;A(max(abs(abs(dx)-4.)-1.,abs(p.z+4.)-1.6)*.6,BRASS,.12);A(max(max(abs(dx)-7.4,abs(p.z+6.)-1.4),abs(mod(Y,9.)-4.5)-1.6)*.6,WOODD,.05);}
  for(float i=0.;i<4.;i++){float y=128.+i*15.;vec3 q=p-vec3(44.*sin(y*.034+.4),-y,2.);q.xy=rot(1.0-i*.1)*q.xy;A(rbox(q,vec3(7.,5.,5.),1.6),i<1.?INK:RUG,.1);A(rbox(q-vec3(0,.6,5.),vec3(4.6,2.,.8),.5),AMBERG,.2,1.);}
  {vec3 h=p-vec3(16.,-72.,0);float hs=heart(vec2(h.x,h.y+2.)/46.)*46.;A(max(hs,abs(h.z)-7.*sqrt(clamp(-hs/9.,0.,1.)))*.7,RUG,-.26);A(cylZ(h-vec3(0,20,7),7.,1.6),CREAM,.2,.6);A(torZ(h-vec3(0,20,8),7.4,1.2),BRASS,.1);A(cylY(h-vec3(-12,46,0),3.,6.),GLASS);A(cylY(h-vec3(6,46,0),3.4,7.),RUG,.1);A(rbox(h-vec3(0,-3,1),vec3(26,4,8),1.),BRICK,-.24);}
  {vec3 h=p-vec3(-22.,-150.,0);float l=smin(ell(h-vec3(-8,16,0),vec3(27,14,8)),ell(h-vec3(18,14,0),vec3(17,8,7)),5.);A(l*.8,BRICK,-.26+.1*(n3(h*.3)-.5));A(rbox(h-vec3(0,2,0),vec3(28,8,7),1.),CREAM,-.4);for(float i=0.;i<6.;i++)A(rbox(h-vec3(-21.+i*8.4,2,7),vec3(2.4,3.,1),.5),AMBERG,.1,1.);A(rbox(h-vec3(0,-8,1),vec3(33,4,8),1.),BRICK,-.3);A(cylY(h-vec3(-16,34,0),2.4,6.),BRICK,-.2);}
  {vec3 h=p-vec3(12.,-240.,0);for(float s=-1.;s<2.;s+=2.){vec2 u=(h.xy-vec2(s*18.,12.))*vec2(s,1.);float b=max(smax(length((u-vec2(2,0))*vec2(1.,.72))-13.,-(length(u-vec2(-11.,0))-7.),3.),abs(h.z)-6.);A(b*.8,RUG,-.3);A(sph(h-vec3(s*24.,14,6),2.6),AMBERG,.2,1.);A(sph(h-vec3(s*23.,4,6),2.2),AMBERG,.2,1.);}A(max(abs(h.x)-4.4,max(abs(h.z-1.)-3.,abs(h.y-6.)-18.)),GLASS,-.15+.2*sin(h.x*2.),.3);A(rbox(h-vec3(0,-10,1),vec3(38,4,8),1.),BRICK,-.3);}
  // the way in at the top
  A(max(abs(length(p.xz-vec2(18,-4))-17.)-2.6,abs(p.y)-4.),RUG,.1);globe(p-vec3(-30,10,2),4.4);A(cylY(p-vec3(-30,2,2),1.2,6.),BRASS);globe(p-vec3(62,10,2),4.4);A(cylY(p-vec3(62,2,2),1.2,6.),BRASS);
  R.x*=.84;}
#endif
