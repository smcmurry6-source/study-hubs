// the people Timmy works for, close up, for when they talk. WHO: 0 Marlo, who keeps the lighthouse; 1 Dot, who bakes; 2 Captain Juno, who runs the ferry (P[7]: how heavy the eyelids are). P: 0 mouth open, 1 brows (-1 worried, 1 glad), 2 eyes shut, 3 look x, 4 look y, 5 head tilt, 6 hand up
void eyes1(vec3 h,float gap,float y,float z,float r){for(float i=-1.;i<2.;i+=2.){vec3 e=h-vec3(i*gap,y,z);if(P[2]>.5){A(max(abs(length((e.xy-vec2(0,-r*.7))*vec2(1.,1.1))-r)-.8,max(-(e.y),abs(e.z)-2.5)),INK,-.1);continue;}A(ell(e,vec3(r,r*1.12,r*.7)),EYEW,.16);A(sph(e-vec3(P[3]*r*.36,P[4]*r*.4,r*.52),r*.52),INK,-.3);A(sph(e-vec3(P[3]*r*.36-r*.22,P[4]*r*.4+r*.24,r*.98),r*.17),WHITE,.7,.35);}}
#if WHO==0
void model(vec3 p){
  // an oilskin coat over a thick sweater
  vec3 b=p-vec3(0,-34,0);float bd=smin(ell(b,vec3(35,27,20)),cap(b,vec3(-25,8,0),vec3(25,8,0),13.),10.);A(bd,AMBERG,-.36+.1*(n3(p*.14)-.5)+(abs(p.x-7.)<1.&&p.z>0.?-.2:0.));for(float i=0.;i<2.;i++)A(sph(b-vec3(12.,9.-i*17.,19.-i*1.5),2.7),WOODD,.2);
  float co=length(vec2(length((p.xz-vec2(0,1))*vec2(.92,1.))-15.5,p.y+11.))-5.4;A(co,CREAM,.02+.16*sin(atan(p.z,p.x)*22.));A(max(length(vec2(length(p.xz-vec2(0,1))-21.,p.y+16.5+abs(p.x)*.12))-4.6,-(abs(p.x)-3.5+min(p.z,0.)*9.)),AMBERG,-.2);
  vec3 h=p-vec3(0,8,2);h.xy=rot(P[5])*h.xy;
  // a weathered face: big nose, freckles, gray curls all round it
  float f=smin(rbox(h,vec3(19.5,19.,17.),14.),ell(h-vec3(0,-9,4),vec3(14.5,10.5,13.)),8.);float fr=0.;for(float i=0.;i<8.;i++){vec2 c=vec2((h11(i)-.5)*25.,-3.5-5.*h11(i+9.));if(length(h.xy-c)<.85&&abs(c.x)>4.)fr=-.22;}A(f,SKIN2,.1+(h.z>0.?fr:0.));
  for(float i=-1.;i<2.;i+=2.)A(ell(h-vec3(i*11.5,-6.4,13.5),vec3(4.4,2.9,2.6)),CORAL,.2);
  for(float i=0.;i<18.;i++){float a=i*.37-.1;vec3 c=vec3(cos(a+3.14)*21.5,2.-abs(sin(a*.5))*2.+sin(a+3.14)*15.5,-2.+3.*sin(i*2.));A(ell(h-c,vec3(6.4,6.,6.2)),STEEL,.02+.2*sin(length((h-c).xy)*2.2+i));}
  eyes1(h,7.8,2.6,15.6,4.5);for(float i=-1.;i<2.;i+=2.){A(cap(h,vec3(i*12.6,10.+P[1]*(1.2)-max(0.,-P[1])*1.6,14.6),vec3(i*4.4,10.6+P[1]*1.4+max(0.,-P[1])*4.6,17.4),1.9),STEEL,.12);
    A(torZ(h-vec3(i*7.8,2.2,19.2),6.6,.95),BRASS,.08);A(cap(h,vec3(i*14.2,2.6,18.6),vec3(i*20.,3.4,6.),.8),BRASS,-.1);}A(cap(h,vec3(-1.4,2.8,20.2),vec3(1.4,2.8,20.2),.9),BRASS,.1);
  A(ell(h-vec3(0,-3.4,18.6),vec3(4.4,3.8,4.4)),SKIN2,.2);
  // the mouth, with a cinnamon stick in the corner of it where a cigarette used to be
  float o=P[0];vec3 m=h-vec3(-.6,-11.6,16.4);if(o>.15)A(ell(m,vec3(5.4,1.+3.6*o,3.4)),MOUTH,-.2);else A(max(abs(length((m.xy-vec2(0,P[1]>=0.?5.2:-5.4))*vec2(.9,1.))-6.)-.85,max(P[1]>=0.?m.y+.1:-(m.y-.1),max(abs(m.x)-5.4,abs(m.z)-3.))),MOUTH,-.1);if(o>.15)A(ell(m-vec3(0,1.+2.4*o,1.),vec3(3.8,1.2,2.6)),WHITE,.1);
  A(cap(h,vec3(5.,-12.4,17.6),vec3(15.5,-15.+o*2.,23.),1.5),WOOD,.1+.2*sin(h.x*2.));
  // a knitted cap with the brim turned up
  vec3 c=h-vec3(0,11.5,-1.5);A(max(ell(c,vec3(20.6,19.,18.8)),-(c.y+.5)),TEAL,.02+.13*sin(atan(c.z,c.x)*24.));float br=max(ell(c-vec3(0,1.4,0),vec3(22.4,11.,20.4)),abs(c.y-1.6)-4.);A(br-.4,TEAL,-.12+.2*sin(atan(c.z,c.x)*26.));A(sph(c-vec3(1.,20.5,0),5.4),CREAM,.05+.3*(n3(c*.9)-.5));
  // counting on the fingers of one mitten
  if(P[6]>.5){vec3 g=p-vec3(-27,-15,19);A(cap(p,vec3(-31,-42,8),vec3(-28,-22,18),8.),AMBERG,-.3);A(torY(p-vec3(-27.6,-20.5,18.4),6.2,2.6),CREAM);A(ell(g-vec3(0,3,0),vec3(8.,8.4,5.6)),CORAL,.08);A(cap(g,vec3(-3.4,8,0),vec3(-4.6,16.5,0),2.8),CORAL,.12);A(cap(g,vec3(2.2,8,.6),vec3(3.2,15.6,.6),2.8),CORAL,.14);A(cap(g,vec3(6,2,2),vec3(10.6,6.4,3),2.6),CORAL,.1);}}
#elif WHO==1
void model(vec3 p){
  // sleeves pushed up, a cream apron over a warm sweater, flour on all of it
  vec3 b=p-vec3(0,-34,0);float bd=smin(ell(b,vec3(31,27,19)),cap(b,vec3(-21,8,0),vec3(21,8,0),12.),10.);A(bd,CORAL,-.1+.1*sin(b.y*1.9)*step(.0,b.y+30.));
  float ap=max(max(bd-1.5,abs(b.x)-15.5+max(b.y-4.,0.)*.5),-(b.z-2.));A(ap,CREAM,.04+(h31(floor(p*.55))>.9?.12:0.)-(abs(b.y+3.)<.8&&abs(b.x)<8.?.2:0.));for(float i=-1.;i<2.;i+=2.)A(cap(b,vec3(i*9.,8,17.),vec3(i*12.,20,4),2.),CREAM,-.03);
  A(max(length(vec2(length((p.xz-vec2(0,1))*vec2(.95,1.))-13.5,p.y+11.5))-4.4,-1e3),CORAL,.08+.1*sin(atan(p.z,p.x)*20.));
  vec3 h=p-vec3(0,8,2);h.xy=rot(P[5])*h.xy;
  // a round warm face, freckled, with a thumb of flour across her nose
  float f=smin(rbox(h,vec3(18.6,18.,16.5),14.),ell(h-vec3(0,-8,4),vec3(15.5,11.,13.)),8.);float fr=0.;for(float i=0.;i<14.;i++){vec2 c=vec2((h11(i+2.)-.5)*27.,-1.5-5.5*h11(i+13.));if(length(h.xy-c)<.8&&abs(c.x)>3.5)fr=-.2;}A(f,SKIN1,.08+(h.z>0.?fr:0.));
  for(float i=-1.;i<2.;i+=2.){A(ell(h-vec3(i*11.4,-6.,13.6),vec3(4.6,3.2,2.6)),CORAL,.24);A(sph(h-vec3(i*18.6,-2.,1.),3.6),SKIN1,-.02);A(sph(h-vec3(i*19.6,-6.,1.6),1.5),BRASS,.2);}
  // red hair up in a bun, coming down, with a pencil in it, and a tooth-white kerchief
  float hr=max(ell(h-vec3(0,3.,-2.),vec3(21.6,20.,18.6)),-max(-(h.z-3.),h.y-8.5-2.5*sin(h.x*.18+.6)+abs(h.x)*.1));A(hr,CATF,-.06+.13*sin(h.x*.9+3.*sin(h.y*.2)));vec3 bn=h-vec3(3,27.,-5);A(ell(bn,vec3(11.5,9.6,10.5)),CATF,-.03+.14*sin(length(bn.xy-vec2(-3,2))*1.6));A(cap(h,vec3(-10,33,-3),vec3(17,21,-6),1.1),AMBERG,.05);A(cone(h,vec3(-10,33,-3),vec3(-13.4,34.6,-3),1.2,.3),INK);
  A(max(ell(h-vec3(0,4.4,-1.5),vec3(22.4,20.8,19.4)),abs(h.y-15.-h.z*.1+abs(h.x)*.12)-3.),TEAL,.04+(length(vec2(mod(h.x+30.,6.)-3.,h.y-15.+abs(h.x)*.12))<1.1?.4:0.));for(float i=-1.;i<2.;i+=2.){A(cap(h,vec3(i*15.5,9,9),vec3(i*19.,-9.+i,8),2.2),CATF,-.02+.1*sin(h.y));A(cap(h,vec3(i*19.,-9.+i,8),vec3(i*16.4,-13.,9.),1.4),CATF,.04);}
  eyes1(h,7.4,1.6,15.,4.3);for(float i=-1.;i<2.;i+=2.)A(cap(h,vec3(i*12.4,8.6+P[1]*1.4-max(0.,-P[1])*.6,14.),vec3(i*4.2,9.4+P[1]*1.2+min(0.,P[1])*2.8,17.),1.5),CATF,-.24);
  A(ell(h-vec3(0,-4.,17.8),vec3(3.3,2.9,3.6)),SKIN1,.18);A(max(ell(h-vec3(1.6,-2.4,18.4),vec3(3.8,1.7,3.4)),-1e3),WHITE,.05);
  float o=P[0];vec3 m=h-vec3(-.4,-11.4,16.2);if(o>.15)A(ell(m,vec3(5.6,1.+3.7*o,3.4)),MOUTH,-.2);else A(max(abs(length((m.xy-vec2(0,P[1]>=0.?5.2:-5.4))*vec2(.86,1.))-6.)-.85,max(P[1]>=0.?m.y+.1:-(m.y-.1),max(abs(m.x)-5.6,abs(m.z)-3.))),MOUTH,-.1);if(o>.15)A(ell(m-vec3(0,1.+2.4*o,1.),vec3(4.,1.2,2.6)),WHITE,.1);
  // a wooden spoon, for tasting and for pointing
  if(P[6]>.5){vec3 g=p-vec3(-26,-17,19);A(cap(p,vec3(-29,-42,8),vec3(-27,-24,17),7.),CORAL,.0);A(torY(p-vec3(-26.6,-23,17.6),6.,2.4),CORAL,.12);A(ell(g,vec3(6.6,6.4,5.4)),SKIN1,.08);for(float i=0.;i<4.;i++)A(cap(g,vec3(-5,3.6-i*2.7,3.4),vec3(3.4,4.-i*2.7,5.4),1.7),SKIN1,.1);A(cap(g,vec3(1,-8,1),vec3(-3,20,1),1.3),WOOD,.08);A(ell(g-vec3(-4,25.,1),vec3(4.6,6.2,2.2)),WOOD,.16);A(ell(g-vec3(-4,25.5,2.4),vec3(3.2,4.4,1.6)),CREAM,.1);}}
#elif WHO==2
void model(vec3 p){
  // a navy coat with two rows of buttons, the collar up, and a scarf somebody knitted on night shifts
  vec3 b=p-vec3(0,-34,0);float bd=smin(ell(b,vec3(33,27,19)),cap(b,vec3(-24,8,0),vec3(24,8,0),12.5),10.);A(bd,ASPH,-.04+.08*(n3(p*.2)-.5)+(abs(p.x+7.)<.8&&p.z>0.?-.2:0.));for(float i=0.;i<4.;i++)A(sph(b-vec3(mod(i,2.)*15.-13.,8.-floor(i*.5)*13.,19.5-floor(i*.5)*1.),2.4),BRASS,.2);for(float i=-1.;i<2.;i+=2.){A(rbox(b-vec3(i*25.,18.5,0),vec3(8.,1.6,7.),1.),ASPH,.16);A(box(b-vec3(i*25.,20.2,0),vec3(5.6,.5,1.)),BRASS,.1);A(box(b-vec3(i*25.,20.2,3.4),vec3(5.6,.5,1.)),BRASS,.1);
    vec3 cl=p-vec3(i*13.,-13.,8.);cl.xy=rot(i*.45)*cl.xy;A(rbox(cl,vec3(7.,8.,2.4),1.6),ASPH,.2);}
  A(max(length(vec2(length((p.xz-vec2(0,1))*vec2(.95,1.))-14.,p.y+11.))-5.,-1e3),CORAL,.04+.16*sin(atan(p.z,p.x)*18.));A(cone(p,vec3(6,-14,18),vec3(10,-38,20),4.4,6.),CORAL,.04+.16*sin(p.y*1.6));for(float i=0.;i<4.;i++)A(cap(p,vec3(5.+i*3.4,-42,20),vec3(4.6+i*3.8,-48,20),1.2),CORAL,.1);
  vec3 h=p-vec3(0,8,2);h.xy=rot(P[5])*h.xy;
  // a long face that hasn't been to bed: two dark rings, a wide straight nose, wind on both cheeks
  float f=smin(rbox(h,vec3(17.6,19.,16.),13.),ell(h-vec3(0,-10,4),vec3(12.8,10.,12.)),8.);float rg=0.;for(float i=-1.;i<2.;i+=2.){float e=length((h.xy-vec2(i*7.6,1.))*vec2(1.,1.));if(e<7.&&e>5.6&&h.y<-2.2)rg=-.17;}A(f,SKIN1,.05+(h.z>0.?rg:0.));for(float i=-1.;i<2.;i+=2.){A(ell(h-vec3(i*11.4,-7.4,12.6),vec3(3.8,2.3,2.6)),CORAL,.12);A(sph(h-vec3(i*17.8,-1.,1.),3.8),SKIN1,-.04);}A(sph(h-vec3(-18.6,-5.4,1.8),1.6),BRASS,.25);
  // hair in one long braid over the shoulder, and it needs doing again
  float hr=max(ell(h-vec3(0,3.,-2.),vec3(20.2,20.,18.)),-max(-(h.z-2.),h.y-9.+abs(h.x)*.12));A(hr,HAIR,-.02+.12*sin(h.x*.9+h.y*.15));for(float i=0.;i<6.;i++){vec3 c=vec3(17.4+1.6*sin(i*1.6)-i*.4,-10.-i*7.,9.+i*2.);A(ell(h-c,vec3(5.6-i*.4,5.6,5.2-i*.3)),HAIR,.05+.16*sin((h.x-c.x)*1.4+(h.y-c.y)*(mod(i,2.)<1.?.9:-.9)));}A(torY(h-vec3(15.2,-49.5,20.),2.6,1.2),CORAL,.1);A(cap(h,vec3(-13,12,12),vec3(-16.6,1.,11.),1.2),HAIR,-.12);
  eyes1(h,7.6,2.,14.6,4.3);if(P[2]<.5)for(float i=-1.;i<2.;i+=2.){vec3 e=h-vec3(i*7.6,2.,14.6);A(max(ell(e,vec3(5.,5.5,3.9)),-(e.y-4.4+P[7]*5.6+i*e.x*.06)),SKIN1,-.04);A(max(ell(e,vec3(5.3,5.8,4.2)),abs(e.y-4.4+P[7]*5.6+i*e.x*.06)-.6),HAIR,-.1);}
  for(float i=-1.;i<2.;i+=2.)A(cap(h,vec3(i*12.4,9.+P[1]*1.4-max(0.,-P[1])*1.4,13.8),vec3(i*4.4,9.8+P[1]*1.2+max(0.,-P[1])*3.6,16.6),1.7),HAIR,-.05);
  A(cone(h,vec3(0,3.,15.6),vec3(0,-4.4,18.4),2.2,3.6),SKIN1,.12);A(ell(h-vec3(0,-5.,18.4),vec3(4.2,2.6,3.2)),SKIN1,.18);
  float o=P[0];vec3 m=h-vec3(-.4,-12.4,15.4);if(o>.15)A(ell(m,vec3(5.2,1.+3.8*o,3.4)),MOUTH,-.2);else A(max(abs(length((m.xy-vec2(0,P[1]>=0.?6.6:-6.6))*vec2(.8,1.))-7.)-.8,max(P[1]>=0.?m.y+.1:-(m.y-.1),max(abs(m.x)-5.4,abs(m.z)-3.))),MOUTH,-.1);if(o>.15)A(ell(m-vec3(0,1.+2.4*o,1.),vec3(3.8,1.2,2.6)),WHITE,.1);
  // the cap: white once, with a peak, and a badge that's an anchor if you know what to look for
  vec3 c=h-vec3(1.,17.,-1.);c.xy=rot(-.1)*c.xy;A(cylY(c-vec3(0,-1.6,0),18.6,3.6)-.6,INK,.26);A(ell(c-vec3(0,6.4,-1.),vec3(24.5,8.4,22.)),WHITE,-.04+(abs(c.y-6.4)<.7?-.2:0.));A(max(ell(c-vec3(0,-4.4,13.),vec3(17.4,2.4,13.)),-c.z+8.),INK,.36);A(max(abs(length(c.xz)-19.4)-.9,abs(c.y+3.6)-1.),BRASS,.05);A(sph(c-vec3(-1.,1.6,18.6),3.6),BRASS,.18);A(cap(c,vec3(-1.,-.6,21.8),vec3(-1.,3.4,21.8),.6),INK);A(cap(c,vec3(-2.6,.4,21.8),vec3(.6,.4,21.8),.5),INK);
  // pointing, with a mitten that has the fingers cut out of it
  if(P[6]>.5){vec3 g=p-vec3(-27,-12,20);A(cap(p,vec3(-31,-42,8),vec3(-28,-20,18),7.6),ASPH,.06);A(torY(p-vec3(-27.6,-19,18.4),6.2,2.2),BRASS,-.05);A(ell(g-vec3(0,1,0),vec3(7.4,7.6,5.6)),CORAL,.0);for(float i=0.;i<3.;i++)A(cap(g,vec3(4.4,3.6-i*3.2,3.),vec3(-2.,3.6-i*3.2,6.),2.),SKIN1,.08);A(cap(g,vec3(-1,7,2.),vec3(3.,17.6,3.),2.3),SKIN1,.14);A(cap(g,vec3(-1,6,2.),vec3(1.,11.,2.6),2.9),CORAL,.08);}}
#endif
