// The second tough germ of each region (T says which): 1 The Gumboil, 2 The Deep Groove, 3 The Broken File, 4 The High Spot, 5 The Big Blister, 6 The Dry Socket, 7 The Clot, 8 The Jawbreaker
// SLIME, BELLY and SPOT are swapped as they're drawn. P[11] is its own: how full, how tall, how packed, how far round
vec3 sway(vec3 p,float much){float t=P[0],sq=P[1],k=clamp(p.y/100.,0.,1.2);p.x-=(P[7]*42.+much*sin(t))*k*k;p.y/=1.-sq*.2;p.xz/=1.+sq*.11+P[10];p.x-=P[12]*sin(p.y*.1+t*4.)*2.6;return p;}
void brow(vec3 h,float i,float x,float y,float z,vec3 r,float m){vec3 b=h-vec3(i*x,y-P[4]*4.5,z);b.xy=rot(-i*(.05+P[4]*.55))*b.xy;A(ell(b,r)*.9,m,-.05);}
// a grin that turns down when it's sorry for itself, cut out of whatever it's in
float grin(vec3 q,float w,float open){q.y-=q.x*q.x*.016*(P[4]>0.?-1.:1.);return ell(q,vec3(w+P[2]*3.,2.2+P[2]*open,16.));}
void teeth(vec3 q,float w,float n,float open){for(float i=0.;i<n;i++){float x=mix(-w,w,(i+.5)/n);A(rbox(q-vec3(x,2.+P[2]*open*.62-abs(x)*.06,-.6),vec3(w/n*.82,2.6+1.2*h11(i+3.),2.),.9),TOOTHY,.04);}}
float hand(vec3 p,vec3 h,float r,float s){float d=sph(p-h,r);for(float i=-1.;i<2.;i++)d=smin(d,cone(p,h,h+vec3(s*r*1.15,i*r*.72-1.,r*.6),r*.46,r*.32),2.);return d;}
void foot(vec3 p,float x,float z,vec3 r,float m){A(max(ell(p-vec3(x-3.,r.y*.55,z+5.),r),-(p.y-.2)),m,p.y<3.?-.22:.02);}
#if T==1
void model0(vec3 p0){float t=P[0],mo=P[2],f=P[11];vec3 p=sway(p0,1.4);float an=atan(p.z,p.x);
  // a pear of sore gum, tight as a drum, with the head it's come to
  float g=1.+f*.1;float d=ell(p-vec3(0,34,0),vec3(50,36,42)*g);d=smin(d,ell(p-vec3(-1,61.+f*3.,1),vec3(33,27,29)*g),16.);d+=.9*sin(an*5.+p.y*.12)*smoothstep(60.,10.,p.y);
  vec3 hl=vec3(-54.-P[5]*24.,34.+P[5]*22.+sin(t)*1.6,20),hr=vec3(54.+P[6]*6.,34.+P[6]*46.+sin(t+2.)*1.6,16);float ar=min(cone(p,vec3(-38,48,8),hl,9.,7.),cone(p,vec3(38,48,8),hr,9.,7.));ar=min(ar,min(hand(p,hl,9.5,-1.),hand(p,hr,9.5,1.)));d=smin(d,ar,6.);
  vec3 h=p-vec3(-2,50,31.+f*2.),mq=h-vec3(0,-16,3);float cav=grin(mq,13.,9.);d=smax(d,-cav,2.);float vn=abs(n3(vec3(an*3.2,p.y*.06,4.))-.5);float m=SLIME,b=.04+.14*(fbm(p*.06)-.5);if(vn<.03&&p.y>8.&&ar>2.){m=SPOT;b=.1;}if(p.y<9.)b-=.15;b+=.2*smoothstep(62.,82.,p.y);A(d*.88,m,b);
  A(max(cav+1.,d-18.),MOUTH,-.3);teeth(mq,11.,3.,9.);
  vec3 c=p-vec3(-3,86.+f*7.+sin(t)*1.2,2);float hd=ell(c,vec3(17.,15.,16.)*(1.+f*.34));A(hd,BELLY,.16+.1*sin(c.y*.5),.22+f*.3);A(max(torY(c+vec3(0,9.+f*3.,0),17.+f*5.,3.4),-(c.y+16.)),SPOT,.1);A(ell(c-vec3(-6.-f*2.,7.+f*3.,11.+f*4.),vec3(4.4,3.,2.4)),WHITE,.5,.4);
  // the bandage everybody with a toothache used to wear, knotted on top
  vec3 w=p-vec3(0,46,-2);w.xy=rot(.05)*w.xy;float r2=length(w.xy*vec2(1.,.94));float bd=max(abs(d-1.6)-1.4,abs(w.z+3.+w.y*.14)-7.5);A(max(bd,6.-p.y)*.8,PAPER,.05+.1*sin(w.z*2.4));for(float i=-1.;i<2.;i+=2.){vec3 e=p-vec3(-19.+i*9.,84.+f*3.,-5);e.xy=rot(i*.6)*e.xy;A(ell(e-vec3(0,5,0),vec3(4.4,9.,3.)),PAPER,.02);}A(sph(p-vec3(-19,81.+f*3.,-4),4.4),PAPER,-.05);
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-12.6,3.,0),9.6,lk,P[3],-1.);eyeBall(h,vec3(12.6,4.,0),11.4,lk,P[3],1.);brow(h,-1.,13.,16.,7.,vec3(10.5,3.2,5.),SPOT);brow(h,1.,13.,18.,7.,vec3(11.5,3.4,5.),SPOT);
  // a hot-water bottle that hasn't helped
  vec3 q=p-hl-vec3(-3,-12,9);q.xy=rot(.25-P[5]*.6)*q.xy;A(rbox(q,vec3(11,15,4.6),4.4),TEAL,.05+(abs(fract(q.y*.2)-.5)<.12?-.14:.04));A(cylY(q-vec3(0,18,0),4.6,3.4),TEAL,-.1);A(cylY(q-vec3(0,22.6,0),5.6,1.8)-.5,BRASS,.1);
  foot(p,-22.,24.,vec3(16,9,14),SLIME);foot(p,24.,24.,vec3(16,9,14),SLIME);}
#elif T==2
void model0(vec3 p0){float t=P[0],mo=P[2],f=P[11];vec3 p=sway(p0,1.);
  // a back tooth as wide as a door. The groove goes right across it, and that's its mouth
  float op=mo*13.;float cut=47.+2.4*abs(mod(p.x+3.,15.)-7.5)-6.;vec3 a=p-vec3(0,30,0),u=p-vec3(0,69.+op,0);u.yz=rot(-mo*.16)*u.yz;
  float lo=smax(rbox(a,vec3(47,23,36),14.),p.y-cut+1.5,2.);float bulge=1.+.06*sin(p.y*.09);float up=rbox(u/bulge,vec3(48,18,37),13.);for(float i=0.;i<4.;i++){vec2 s=vec2(mod(i,2.)*2.-1.,floor(i/2.)*2.-1.);up=smin(up,ell(u-vec3(s.x*25.,15.+(i==1.?4.:i==2.?3.:0.),s.y*17.),vec3(24,17,18)),6.);}
  float gx=abs(u.x-4.*sin(u.z*.16)),gz=abs(u.z-3.*sin(u.x*.14));float gr=min(gx,gz);up=smax(up,-(max(gr-2.6,18.-u.y)),2.);up=smax(up,-(p.y-op-cut-1.5),2.);
  float st=smoothstep(9.,2.,abs(p.y-cut-op*.5)-op*.5),st2=u.y>4.?smoothstep(8.,2.,gr):0.;float m=SLIME,b=.05+.1*(fbm(p*.05)-.5);float n=n3(p*.22);if(st*.9+n*.5>.95||st2+n*.4>1.){m=SPOT;b=.12*(n-.4);}
  A(lo*.86,m,b);A(up*.78,m,b+.03);A(rbox(p-vec3(0,44.+op*.5,-3),vec3(40,8.+op*.5,28),6.),MOUTH,-.35);
  // what fell down it and stayed: a crust, sweets, a raisin, and more of them the fuller it is
  for(float i=0.;i<7.;i++){if(i>3.+f*4.)break;vec3 c=vec3(-32.+i*10.7,cut-1.+2.*sin(i*4.),32.+2.*sin(i*3.));float mm=i==0.||i==4.?BELLY:i==1.||i==6.?CORAL:i==2.?TEAL:AMBERG;A(i==1.||i==2.||i==6.?sph(p-c,4.8):rock(p-c,6.,i)*.8,mm,.1);}
  for(float i=0.;i<5.;i++){float x=-28.+i*14.;A(cone(p,vec3(x,cut-3.+op,35.),vec3(x+1.,cut-9.+op*.55,36.),3.4,1.2)*.9,SLIME,.16);}
  // two roots to stand on, and arms that came with it
  for(float i=-1.;i<2.;i+=2.){A(cone(p,vec3(i*25.,16,0),vec3(i*28.,3,3),15.,9.)*.9,BELLY,-.06);foot(p,i*28.,8.,vec3(15,8,15),SPOT);}
  vec3 hl=vec3(-64.-P[5]*20.,34.+P[5]*18.+sin(t)*1.6,18),hr=vec3(64.+P[6]*4.,34.+P[6]*46.+sin(t+2.)*1.6,14);float ar=min(cone(p,vec3(-44,38,6),hl,7.5,6.),cone(p,vec3(44,38,6),hr,7.5,6.));A(ar,SLIME,-.04);A(min(ell(p-hl,vec3(12,12,11)),ell(p-hl-vec3(8,7,2),vec3(5,6,5))),CORAL,.05);A(min(ell(p-hr,vec3(12,12,11)),ell(p-hr-vec3(-8,7,2),vec3(5,6,5))),CORAL,.05);A(torY((p-hl-vec3(5,8,-1)),8.,3.6),WHITE,-.05);A(torY((p-hr-vec3(-5,8,-1)),8.,3.6),WHITE,-.05);
  vec3 h=u-vec3(-1,1,37);vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-18.,2.,-3.),10.4,lk,P[3],-1.);eyeBall(h,vec3(17.,3.,-3.),12.,lk,P[3],1.);brow(h,-1.,18.5,15.,4.,vec3(12.,3.4,5.),SPOT);brow(h,1.,18.,17.,4.,vec3(13.,3.6,5.),SPOT);}
#elif T==3
void model0(vec3 p0){float t=P[0],mo=P[2],f=P[11];vec3 p=sway(p0,1.6);
  // twisted steel from the neck down, snapped off at the bottom, and it stands on that
  float tw=p.y*.17+f;vec2 s=rot(tw)*p.xz;float r=6.5+p.y*.17;float a=atan(s.y,s.x),flute=abs(mod(a,2.0944)-1.0472);float sh=(length(s)-r*(.7+.42*flute))*.5;sh=smax(sh,p.y-66.,2.);float jag=6.+4.*sin(a*2.+1.)+2.*sin(a*5.);sh=max(sh,(jag-p.y)*.7);A(sh,STEEL,(flute>.86?.36:flute<.24?-.3:0.)+(p.y<jag+3.?.25:0.));
  for(float i=0.;i<5.;i++){float an=i*1.26+.4;vec3 c=vec3(cos(an)*(17.+i*2.),3.,sin(an)*13.+4.);A(rock(p-c,3.6+1.6*h11(i),i)*.8,STEEL,.1);}
  // the stop, slid up under its chin, and the wire it uses for arms
  A(cylY(p-vec3(0,62,0),23.,4.2)-1.6,BELLY,.08);A(torY(p-vec3(0,62,0),23.6,2.),BELLY,-.15);
  vec3 hl=vec3(-46.-P[5]*30.,38.+P[5]*22.+sin(t)*2.,20),hr=vec3(46.+P[6]*8.,38.+P[6]*50.+sin(t+2.)*2.,14),el=vec3(-36.-P[5]*8.,55.+P[5]*6.,8),er=vec3(37,55.+P[6]*12.,6);float ar=min(min(cap(p,vec3(-14,54,2),el,3.4),cap(p,el,hl,3.4)),min(cap(p,vec3(14,54,2),er,3.4),cap(p,er,hr,3.4)));A(ar,STEEL,.12*sin((p.x+p.y)*1.4));A(min(hand(p,hl,8.4,-1.),hand(p,hr,8.4,1.)),SPOT,.05);
  // the half of it that broke off, which it carries everywhere
  vec3 q=p-hl-vec3(-2,0,6);q.xy=rot(1.05-P[5]*.55)*q.xy;q.y+=6.;float r3=clamp(6.4-(q.y+14.)*.1,1.1,6.6);float ta=atan(q.z,q.x)+q.y*.34,fl=abs(mod(ta,2.0944)-1.0472);A(max((length(q.xz)-r3*(.72+.4*fl))*.6,abs(q.y-14.)-29.),STEEL,(fl>.8?.34:fl<.24?-.26:.05));
  // the handle is its head: ridged, colored for its size, and very sure of itself
  vec3 h0=p-vec3(-1,93.+sin(t)*1.2,0);h0.xy=rot(P[7]*.2)*h0.xy;float an=atan(h0.z,h0.x);float hd=rbox(h0,vec3(31,27,25),12.);hd=smax(hd,-(length(vec2(abs(h0.x)-39.,h0.y))-13.),4.);float rib=smoothstep(.2,.8,sin(h0.y*.62));vec3 h=h0-vec3(0,2,24),mq=h-vec3(0,-15,1);float cav=grin(mq,14.,9.);float back=step(h0.z,6.);A(smax(hd-(rib*1.3)*back,-cav,1.6)*.86,SLIME,.04-back*(1.-rib)*.16);A(max(cav+1.,hd-14.),MOUTH,-.3);teeth(mq,12.,5.,9.);
  A(cylY(h0-vec3(0,29,0),17.,3.)-1.4,SPOT,.05);A(torZ(h0-vec3(0,40,0),7.5,2.6),STEEL,.15);A(max(abs(h0.y-20.)-2.,hd-1.)*.8,WHITE,.1);
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-12.8,2.,-1.),10.4,lk,P[3],-1.);eyeBall(h,vec3(12.6,3.,-1.),12.,lk,P[3],1.);brow(h,-1.,13.4,15.5,6.,vec3(11.,3.,4.6),SPOT);brow(h,1.,13.2,17.,6.,vec3(12.,3.2,4.6),SPOT);}
#elif T==4
void model0(vec3 p0){float t=P[0],mo=P[2],f=P[11];vec3 p=sway(p0,1.2);float an=atan(p.z,p.x),l=length(p.xz*vec2(1.,1.12));
  // the stump it was made for, and it never quite sat down on it
  A(cone(p,vec3(0,34,0),vec3(0,26,0),25.,20.)*.9,BELLY,-.08+.06*sin(p.y));for(float i=-1.;i<2.;i+=2.){A(cone(p,vec3(i*13.,22,2),vec3(i*20.,6,5),11.,8.),BELLY,-.05);foot(p,i*22.,9.,vec3(16,8.5,15),SPOT);}
  // a crown of gold, waisted, five cusps, and one of them has ideas
  vec3 q=p-vec3(0,56.+sin(t)*.8,0);float w=38.+5.*sin(clamp((q.y+24.)/44.,0.,1.)*PI)+2.2*sin(an*4.+.6);float d=smax((length(q.xz*vec2(1.,1.1))-w)*.86,abs(q.y+2.)-24.,9.);
  for(float i=0.;i<4.;i++){float a=i*1.571+.785;d=smin(d,ell(q-vec3(cos(a)*23.,20.,sin(a)*20.),vec3(17,14,16)),6.);}float H=34.+f*24.+6.*P[6];vec3 c=q-vec3(5,20,3);c.x-=c.y*c.y*.006;d=smin(d,cone(c,vec3(0),vec3(0,H,0),18.,5.5+f),9.);
  vec3 h=q-vec3(-1,2,37),mq=h-vec3(0,-14,0);float cav=grin(mq,14.,9.);d=smax(d,-cav,2.);d=smax(d,-(length(vec2(l-39.,q.y+27.))-3.),2.);
  // blue where the paper marked it: right on the tip, and a smudge or two
  float mk=smoothstep(H-15.,H-6.,c.y+2.*n3(p*.4))+step(length(q-vec3(-20,30,16)),6.5);A(d*.84,mk>.5?SPOT:SLIME,mk>.5?.1:.05+.12*(fbm(p*.05)-.5)+(q.y<-20.?-.15:0.),mk>.5?.18:0.);
  A(max(cav+1.,d-16.),MOUTH,-.3);teeth(mq,12.,4.,9.);
  // arms, and the ribbon of marking paper it wears as a scarf
  vec3 hl=vec3(-58.-P[5]*24.,40.+P[5]*22.+sin(t)*1.6,20),hr=vec3(56.+P[6]*6.,40.+P[6]*48.+sin(t+2.)*1.6,14);float ar=min(cone(p,vec3(-38,54,6),hl,7.,6.),cone(p,vec3(38,54,6),hr,7.,6.));A(ar,BELLY,-.02);A(min(hand(p,hl,10.,-1.),hand(p,hr,10.,1.)),SLIME,.05);
  A(max(abs(length(p.xz*vec2(1.,1.1))-37.)-2.,abs(p.y-31.-2.*sin(an*3.+t*.5))-5.)*.8,SPOT,.05);vec3 s=p-vec3(24,18,34);s.xy=rot(.2+.1*sin(t))*s.xy;A(rbox(s,vec3(6,16,1.6),1.)*.9,SPOT,.1*sin(s.y*.6));s=p-vec3(34,20,27);s.xy=rot(.5+.1*sin(t+1.))*s.xy;A(rbox(s,vec3(5.6,14,1.6),1.)*.9,CORAL,.1*sin(s.y*.6));
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-15.,3.,-2.),10.6,lk,P[3],-1.);eyeBall(h,vec3(14.,4.,-2.),12.2,lk,P[3],1.);brow(h,-1.,15.4,16.5,5.,vec3(11.5,3.2,5.),SPOT);brow(h,1.,14.8,18.5,5.,vec3(12.5,3.4,5.),SPOT);
  A(ell(q-vec3(-28,14,29),vec3(3.4,8.,2.6)),WHITE,.4,.3);}
#elif T==5
void model0(vec3 p0){float t=P[0],mo=P[2],f=P[11];vec3 p=sway(p0,3.4);float an=atan(p.z,p.x);
  // thin skin and a lot of water, on the bit of lip that got bitten
  float g=1.+f*.14,wb=1.8*sin(an*3.+t)*smoothstep(20.,70.,p.y)+1.4*sin(p.y*.13-t*2.);float d=ell(p-vec3(0,46.+f*6.,0),vec3(49,43,44)*g)-wb;d=smin(d,ell(p-vec3(-3,84.+f*13.+1.5*sin(t),0),vec3(17,15,16)),20.);d=smax(d,9.-p.y,4.);
  vec3 hl=vec3(-58.-P[5]*24.,40.+P[5]*20.+sin(t)*2.4,20),hr=vec3(58.+P[6]*6.,40.+P[6]*44.+sin(t+2.)*2.4,14);float ar=min(cone(p,vec3(-40,48,6),hl,11.,9.),cone(p,vec3(40,48,6),hr,11.,9.));ar=min(ar,min(ell(p-hl,vec3(12,11,11)),ell(p-hr,vec3(12,11,11))));d=smin(d,ar,7.);
  vec3 h=p-vec3(-2,48.+f*3.,41.+f*5.),mq=h-vec3(0,-14,0);float cav=grin(mq,10.,8.);d=smax(d,-cav,2.);
  // light goes through it: pale at the rim, deep in the middle, and bubbles going up
  float rim=smoothstep(26.,52.,length(p.xy-vec2(0,46.+f*6.))),b=-.2+.3*rim+.07*sin(p.y*.12+t);float m=SLIME,e=.04+.08*rim;for(float i=0.;i<7.;i++){float y=mod(i*17.+t*8.,66.)+16.;vec2 c=vec2(sin(i*2.3)*28.,y);float r=length(p.xy-c)-2.6-2.*h11(i+1.);if(p.z>10.&&abs(r)<1.1){m=BELLY;b=.3;e=.3;}}float vn=abs(n3(vec3(an*3.,p.y*.05,7.))-.5);if(vn<.016&&p.y<50.&&ar>3.){m=SPOT;b=.05;e=0.;}A(d*.8,m,b,e);
  A(max(cav+1.,d-14.),MOUTH,-.25);teeth(mq,8.,2.,8.);
  vec3 s=p-vec3(-25.*g,68.+f*11.,29.*g);s.xy=rot(.7)*s.xy;A(ell(s,vec3(5.,12.,4.)),WHITE,.5,.5);A(sph(p-vec3(-33.*g,50.+f*5.,30.*g),3.),WHITE,.5,.4);
  // the lip, and two of the marks where it was bitten
  float lp=torY(p-vec3(0,8,2),40.,10.5+1.2*sin(an*6.));lp=smax(lp,-(p.y-.2),1.5);A(lp*.86,GUM,.04+.1*sin(an*22.)*step(8.,p.y));for(float i=-1.;i<2.;i+=2.)A(ell(p-vec3(i*13.-6.,13,49),vec3(7,3.4,4.)),GUMD,-.1);
  // a plaster on it, stuck on hopefully
  vec3 q=p-vec3(29.*g,72.+f*9.,26.*g);q.xz=rot(-.8)*q.xz;q.xy=rot(-.5)*q.xy;A(rbox(q,vec3(13,4.8,2.4),2.2),SKIN1,abs(q.x)<4.4?.26:.04);
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-13.,3.,-1.),9.6,lk,P[3],-1.);eyeBall(h,vec3(12.6,3.6,-1.),11.,lk,P[3],1.);brow(h,-1.,13.4,15.,5.,vec3(9.5,2.6,4.),SPOT);brow(h,1.,13.,16.5,5.,vec3(10.5,2.8,4.),SPOT);}
#elif T==6
void model0(vec3 p0){float t=P[0],mo=P[2],f=P[11];vec3 p=sway(p0,1.);float an=atan(p.z,p.x);
  // a well with nothing in it, made of the bone that's left. The draft comes from inside
  vec3 q=p-vec3(0,52,0);q.yz=rot(.92)*q.yz;float l=length(q.xz*vec2(1.,1.06));float ra=43.+2.6*sin(an*3.+1.)+3.*(n3(p*.06)-.5);float top=30.+5.*sin(an*2.+.6)+4.*sin(an*5.);
  float d=smax((l-ra)*.9,abs(q.y)-top,8.);float in_=max(l-ra+13.,-(q.y+18.));d=smax(d,-in_,4.);float pit=n3(p*.2);d+=max(0.,pit-.66)*7.;
  vec3 hl=vec3(-60.-P[5]*24.,34.+P[5]*24.+sin(t)*1.6,20),hr=vec3(60.+P[6]*6.,34.+P[6]*48.+sin(t+2.)*1.6,14);float ar=min(min(cone(p,vec3(-40,46,6),mix(vec3(-40,46,6),hl,.55)+vec3(0,4,-3),8.,5.4),cone(p,mix(vec3(-40,46,6),hl,.55)+vec3(0,4,-3),hl,6.6,5.4)),min(cone(p,vec3(40,46,4),mix(vec3(40,46,4),hr,.55)+vec3(0,4,-3),8.,5.4),cone(p,mix(vec3(40,46,4),hr,.55)+vec3(0,4,-3),hr,6.6,5.4)));ar=min(ar,min(hand(p,hl,9.,-1.),hand(p,hr,9.,1.)));
  float rim=smoothstep(9.,2.,abs(l-ra+6.))*step(14.,q.y);float m=SLIME,b=.04+.16*(fbm(p*.07)-.5)-(pit>.66?.24:0.);if(rim>.4&&n3(p*.12+2.)>.3){m=SPOT;b=.06;}if(p.y<12.)b-=.15;A(d*.8,m,b);A(ar*.9,SLIME,-.02);A(max(max(l-ra+12.,abs(q.y+17.)-3.),-1e3),INK,-.4);A(max(max(abs(l-ra+12.)-1.,abs(q.y-2.)-18.),-1e3),INK,-.3);
  // two lights a long way down, a jaw's worth of splinters, and a howl
  float dn=8.+f*9.;for(float i=-1.;i<2.;i+=2.){vec3 e=q-vec3(i*13.5,dn+4.,-9.);float r=6.6*(1.-P[3]*.75);A(ell(e,vec3(7.6,4.4,max(1.4,r))),BELLY,.3,.95);A(sph(e-vec3(P[8]*3.,4.2,P[9]*-3.),2.4),INK,-.3);vec3 bw=q-vec3(i*14.,dn+7.,-17.+P[4]*4.);bw.xz=rot(i*(.08+P[4]*.55))*bw.xz;A(ell(bw,vec3(10.5,4.,3.)),SLIME,-.02);}
  A(ell(q-vec3(0,dn+2.,12.),vec3(9.+mo*7.,4.,2.6+mo*7.)),mo>.5?BELLY:INK,-.1,mo>.5?.3:0.);
  for(float i=0.;i<9.;i++){float a=i*.7+.2;A(cone(q,vec3(cos(a)*(ra-9.),top-6.,sin(a)*(ra-9.)),vec3(cos(a)*(ra-19.-4.*h11(i)),top+5.+4.*h11(i+2.),sin(a)*(ra-19.)),4.6,1.4),SLIME,.12);}
  if(f>.5){for(float i=0.;i<9.;i++){float a=i*.7+.5,r=i<6.?ra-19.:9.;vec3 c=vec3(cos(a)*r,10.+3.*sin(i*3.),sin(a)*r+(i<6.?0.:18.));if(abs(c.x)<24.&&c.z<6.&&c.z>-20.)continue;A((ell(q-c,vec3(13,9,12))+2.*(n3(q*.4)-.5))*.8,WHITE,.02+.2*(n3(q*.5)-.5));}}
  // a scarf, for the draft
  float sc=max(abs(length(p.xz*vec2(1.,1.06))-40.)-5.,abs(p.y-25.-2.*sin(an*2.+1.))-7.);A(sc*.8,LILAC,.05+(sin(an*16.)>.5?.16:-.05));vec3 s=p-vec3(30,14,36);s.xy=rot(.14+.12*sin(t))*s.xy;A(rbox(s,vec3(7,15,3),2.)*.9,LILAC,sin(s.y*.9)>.4?.18:-.04);
  for(float i=-1.;i<2.;i+=2.){A(cone(p,vec3(i*21.,20,0),vec3(i*24.,6,4),11.,8.),SLIME,-.1);foot(p,i*24.,8.,vec3(15,8,14),SLIME);}}
#elif T==7
void model0(vec3 p0){float t=P[0],mo=P[2],f=P[11];vec3 p=sway(p0,2.2);float an=atan(p.z,p.x);
  // a heap that was moving a minute ago
  float d=ell(p-vec3(0,32,0),vec3(56,34,44));d=smin(d,ell(p-vec3(-3,60,0),vec3(39,33,35)),16.);d+=1.6*sin(an*4.+p.y*.1+t*.0)+1.6*(n3(p*.09)-.5);d=smax(d,-(p.y-.2),2.);
  vec3 hl=vec3(-62.-P[5]*24.,34.+P[5]*22.+sin(t)*1.8,22),hr=vec3(60.+P[6]*6.,36.+P[6]*46.+sin(t+2.)*1.8,16);float ar=min(cone(p,vec3(-42,46,6),hl,13.,9.5),cone(p,vec3(42,46,6),hr,13.,9.5));ar=min(ar,min(hand(p,hl,11.,-1.),hand(p,hr,11.,1.)));d=smin(d,ar,7.);
  vec3 h=p-vec3(-3,57,33),mq=h-vec3(0,-18,3);float cav=grin(mq,15.,10.);d=smax(d,-cav,2.);
  // it's all tied up in thread, and the thread is what makes it a clot
  float m=SLIME,b=-.15+.2*(fbm(p*.06)-.5)+.04*smoothstep(40.,90.,p.y);vec2 u=vec2(an*17.,p.y+4.*sin(an*3.));float n1=abs(fract((u.x+u.y)*.052+.12*sin(u.y*.11))-.5),n2=abs(fract((u.x-u.y)*.047+.12*sin(u.x*.13))-.5);float fc=smoothstep(27.,31.,length((p.xy-vec2(-3,51))*vec2(1.,1.1))+(p.z<0.?40.:0.));if(min(n1,n2)<.036&&fc>.5){m=BELLY;b=.16;}A(d*.84,m,b,m==BELLY?.06:0.);
  A(max(cav+1.,d-16.),MOUTH,-.3);teeth(mq,13.,4.,10.);
  // who it stopped on their way somewhere: round red cells, some with their backs to you
  for(float i=0.;i<9.;i++){float a=i*2.4+.5,y=12.+i*7.2;float r=54.-max(0.,y-30.)*.42;if(sin(a)>.25&&abs(cos(a))<.62&&y>28.)continue;vec3 c=vec3(cos(a)*r,y,sin(a)*r*.8);vec3 q=p-c;q.xz=rot(-a+1.57)*q.xz;q.yz=rot(.5*sin(i*3.))*q.yz;q.xy=rot(i)*q.xy;float rb=ell(q,vec3(9.5,9.5,4.6));rb=smax(rb,-sph(q-vec3(0,0,-7.6),6.),1.5);rb=smax(rb,-sph(q-vec3(0,0,7.6),6.),1.5);A(rb*.8,SPOT,.1);}
  // a road cone, because somebody had to warn people
  vec3 c=p-vec3(7,88.+sin(t)*1.4,-2);c.xy=rot(-.18-P[7]*.3)*c.xy;float cn=(length(c.xz)-(15.-c.y*.36))*.9;cn=smax(cn,abs(c.y-15.)-17.,1.);A(cn,(c.y>9.&&c.y<17.)||(c.y>23.&&c.y<27.)?WHITE:CAPR,.06);A(rbox(c-vec3(0,-3.,0),vec3(21,2.6,19),1.6),CAPR,-.05);
  // and the stop sign it took off them
  vec3 q=p-hr-vec3(0,2,8);q.xy=rot(-.12-P[6]*.35)*q.xy;A(cap(q,vec3(0,-22,0),vec3(0,26,0),2.),STEEL,.1);vec3 o=q-vec3(0,38,0);float oc=max(max(abs(o.x),abs(o.y)),(abs(o.x)+abs(o.y))*.7071)-14.;A(max(oc,abs(o.z)-1.8)*.9,oc>-2.6?WHITE:CORAL,.08);A(max(max(abs(o.x)-8.,abs(o.y)-2.),abs(o.z-1.8)-.7),WHITE,.2);
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-14.6,3.,0),10.8,lk,P[3],-1.);eyeBall(h,vec3(14.,4.,0),12.6,lk,P[3],1.);brow(h,-1.,15.,17.,6.,vec3(12.,3.6,5.),SPOT);brow(h,1.,14.6,19.,6.,vec3(13.,3.8,5.),SPOT);}
#else
void model0(vec3 p0){float t=P[0],mo=P[2],f=P[11];vec3 p=sway(p0,1.2);
  // bigger than any mouth. Somebody has had a go, and you can count how far they got
  vec3 q=p-vec3(0,60.+sin(t),0);q.xy=rot(f)*q.xy;float l=length(q);float d=l-46.;vec3 k=q-vec3(27,33,17);float bt=min(sph(k,24.),min(sph(k-vec3(13,-15,9),13.),sph(k-vec3(-19,7,-3),13.)));bt+=1.4*sin(q.x*.8+q.y*.7);float all=smax(d,-bt,1.2);
  vec3 h=q-vec3(-9,2,43),mq=h-vec3(0,-17,-3);float cav=grin(mq,14.,10.);all=smax(all,-cav,2.);
  float m=SLIME,b=.06+.08*(fbm(q*.05)-.5);if(d>-1.4){vec3 g=q*.15,c=floor(g),r=fract(g)-.5;float n=h31(c);if(n>.42&&length(r-.2*vec3(n-.5,h31(c+7.)-.5,h31(c+3.)-.5))<.4){m=n>.86?TEAL:n>.71?AMBERG:n>.56?LILAC:CORAL;b=.1;}}else{float s=floor((46.-l)/3.4);m=mod(s,6.)<1.?WHITE:mod(s,6.)<2.?CORAL:mod(s,6.)<3.?AMBERG:mod(s,6.)<4.?TEAL:mod(s,6.)<5.?LILAC:WHITE;b=.06;}A(all*.88,m,b);
  A(max(cav+1.,all-16.),MOUTH,-.3);teeth(mq,12.,4.,10.);
  // the tooth that lost
  {vec3 e=q-vec3(25,42,15);e.xy=rot(-.5)*e.xy;float th=rbox(e-vec3(0,7,0),vec3(8.6,7.6,7.),4.4);for(float i=-1.;i<2.;i+=2.)th=smin(th,cone(e,vec3(i*4.4,11,0),vec3(i*6.,23,0),4.4,1.8),2.);A(th,TOOTHY,.12);A(max(th-.4,abs(e.x+1.5-1.6*sin(e.y*.8))-.8),SPOT,-.2);}
  A(ell(q-vec3(-30,25,24),vec3(5,10,4)),WHITE,.5,.4);
  // striped socks, and arms like sweet wrappers
  for(float i=-1.;i<2.;i+=2.){vec3 a=vec3(i*17.,22,2),e=vec3(i*21.,7,5);A(cone(p,a,e,7.4,6.4),mod(floor(p.y*.26),2.)<1.?WHITE:SPOT,.02);foot(p,i*22.,9.,vec3(15.5,8.6,14.5),SPOT);}
  vec3 hl=vec3(-62.-P[5]*22.,44.+P[5]*22.+sin(t)*1.6,20),hr=vec3(62.+P[6]*6.,44.+P[6]*46.+sin(t+2.)*1.6,14);float al=cone(p,vec3(-40,54,6),hl,6.4,5.4),r2=cone(p,vec3(40,54,6),hr,6.4,5.4);A(min(al,r2),mod(floor((p.x*sign(p.x)+p.y)*.2),2.)<1.?WHITE:SPOT,.0);A(min(hand(p,hl,9.6,-1.),hand(p,hr,9.6,1.)),SPOT,.06);
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-14.,3.,-2.),10.6,lk,P[3],-1.);eyeBall(h,vec3(13.6,4.,-3.),12.2,lk,P[3],1.);brow(h,-1.,14.6,16.,4.,vec3(11.5,3.2,5.),SPOT);brow(h,1.,14.,18.,3.,vec3(12.5,3.4,5.),SPOT);}
#endif
