// the people Timmy works for, close up, for when they talk. WHO: 0 Marlo, who keeps the lighthouse; 1 Dot, who bakes; 2 Captain Juno, who runs the ferry, and 3 Gus, who mends the clocks (P[7]: how heavy the eyelids are), and 4 Fern, who grows things, and 5 Professor Quill, who's on late, and 6 Nell, who runs the night train, and 7 Pip, who is seven, and 8 Dr. Linwood, from across the street. P: 0 mouth open, 1 brows (-1 worried, 1 glad), 2 eyes shut, 3 look x, 4 look y, 5 head tilt, 6 hand up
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
#elif WHO==3
void model(vec3 p){
  // a rust-colored waistcoat over rolled-up sleeves, a watch chain with three watches on it, and a bow tie that has given up on one side
  vec3 b=p-vec3(0,-34,0);float bd=smin(ell(b,vec3(32,27,19)),cap(b,vec3(-22,8,0),vec3(22,8,0),12.),10.);float vs=abs(b.x)-17.+max(b.y-2.,0.)*.35;A(bd,CREAM,-.02+.1*(n3(p*.2)-.5));A(max(bd-1.3,max(vs,-b.z)),BRICK,.06+(abs(b.x-.6)<.8?-.24:0.)-(vs>-1.2?.16:0.)+(max(abs(b.x-b.y*.0),0.)<4.-max(0.,12.-b.y)*.4?-.1:0.));for(float i=0.;i<3.;i++)A(sph(b-vec3(3.4,9.-i*9.,20.-i*.6),1.6),BRASS,.2);
  for(float i=0.;i<3.;i++){float x0=-14.+i*9.6;vec2 q=vec2(p.x-x0,p.y+38.6+i*.6);float sg=q.y+3.4*cos(q.x*.33);A(max(length(vec2(sg*.7,p.z-20.6))-.8,abs(q.x)-4.8),BRASS,.15);vec3 w=p-vec3(x0+4.8,-44.4-i*.6,21.);A(cylZ(w,4.,1.4),BRASS,.1);A(max(length(w.xy)-2.9,abs(w.z-1.4)-.5),WHITE,.1);A(cap(w,vec3(0,0,2.2),vec3(-1.6+i*1.6,1.6,2.2),.5),INK);}
  vec3 bt=p-vec3(0,-14.6,17);for(float i=-1.;i<2.;i+=2.){vec3 q=bt;q.xy=rot(i<0.?.1:-.55)*q.xy;A(max(ell(q-vec3(i*5.6,0,0),vec3(6.,4.4,2.6)),-(abs(q.x)*.8-abs(q.y)+1.2)),TEAL,.05+(mod(q.x+q.y+30.,4.)<1.4?.26:0.));}A(sph(bt-vec3(0,0,1.4),2.4),TEAL,.15);A(max(length(vec2(length((p.xz-vec2(0,1))*vec2(.95,1.))-12.6,p.y+12.6))-3.4,-1e3),CREAM,.12);
  vec3 h=p-vec3(0,8,2);h.xy=rot(P[5])*h.xy;
  // a broad soft face that was up all night, and didn't know it
  float f=smin(rbox(h,vec3(18.4,19.4,16.6),14.),ell(h-vec3(0,-9,4),vec3(15.6,11.,12.6)),8.);float rg=0.;for(float i=-1.;i<2.;i+=2.){float e=length(h.xy-vec2(i*7.6,1.4));if(e<7.4&&e>5.8&&h.y<-1.8)rg=-.16;}for(float i=0.;i<3.;i++)if(abs(h.y-14.4-i*2.6-.5*sin(h.x*.4+i))<.45&&abs(h.x)<8.-i*1.6)rg=-.12;A(f,SKIN1,.12+(h.z>0.?rg:0.));for(float i=-1.;i<2.;i+=2.){A(ell(h-vec3(i*11.4,-6.4,13.),vec3(4.2,2.7,2.6)),CORAL,.16);A(ell(h-vec3(i*19.,0.,.6),vec3(3.2,4.8,3.6)),SKIN1,.04);}
  // what hair he has, and it has all gone to the sides to talk about it
  for(float i=-1.;i<2.;i+=2.)for(float j=0.;j<6.;j++){vec3 c=vec3(i*(18.4+1.4*sin(j*2.)),11.-j*3.4,-3.+2.4*sin(j*1.7));A(ell(h-c,vec3(5.,4.6,6.)),TILE,-.05+.2*sin(length((h-c).xy)*2.+j));}A(cap(h,vec3(-3,20.,2),vec3(3,24.6,3),.7),TILE,-.1);A(cap(h,vec3(1,20.,2),vec3(9,23.,3),.7),TILE,-.1);
  eyes1(h,7.6,2.4,14.8,4.4);if(P[2]<.5)for(float i=-1.;i<2.;i+=2.){vec3 e=h-vec3(i*7.6,2.4,14.8);A(max(ell(e,vec3(5.1,5.6,4.)),-(e.y-4.4+P[7]*6.4+i*e.x*.05)),SKIN1,-.02);A(max(ell(e,vec3(5.4,5.9,4.3)),abs(e.y-4.4+P[7]*6.4+i*e.x*.05)-.6),WOODD,-.02);}
  for(float i=-1.;i<2.;i+=2.)A(cap(h,vec3(i*13.,9.8+P[1]*1.2-max(0.,-P[1])*1.8,13.4),vec3(i*4.2,10.4+P[1]*1.2+max(0.,-P[1])*3.4,16.8),2.4),TILE,-.02+.16*sin(h.x*2.4));
  // a jeweler's glass, pushed up out of the way and forgotten
  {vec3 g=h-vec3(9.6,15.6,13.6);g.yz=rot(.4)*g.yz;g.xy=rot(-.2)*g.xy;A(cone(g,vec3(0,0,0),vec3(0,0,6.4),5.,3.6),INK,.3);A(max(length(g.xy)-3.,abs(g.z-9.)-1.4),GLASS,.25);A(max(abs(ell(h-vec3(0,1.,-1.),vec3(20.6,21.,19.4)))-.9,abs(h.y-14.6+h.x*-.1+h.z*.05)-1.1)*.8,INK,.26);}
  // a nose for finding out whether a thing's been oiled, and a mustache to keep the draft off
  A(ell(h-vec3(0,-3.2,18.8),vec3(4.8,4.2,4.6)),SKIN1,.18);
  float o=P[0];vec3 m=h-vec3(-.2,-12.6,15.6);if(o>.15)A(ell(m-vec3(0,-.4,0),vec3(5.4,1.+4.2*o,3.4)),MOUTH,-.2);else A(max(abs(length((m.xy-vec2(0,P[1]>=0.?5.6:-6.4))*vec2(.85,1.))-6.6)-.8,max(P[1]>=0.?m.y+.1:-(m.y-.1),max(abs(m.x)-5.4,abs(m.z)-3.))),MOUTH,-.1);if(o>.15)A(ell(m-vec3(0,1.4+2.4*o,1.),vec3(4.,1.2,2.6)),WHITE,.1);
  for(float i=-1.;i<2.;i+=2.)A((smin(cone(h,vec3(i*2.,-7.4+o*1.6,18.6),vec3(i*11.,-9.8+o*1.2+P[1]*.8,15.),3.4,2.6),cone(h,vec3(i*11.,-9.8+o*1.2+P[1]*.8,15.),vec3(i*16.4,-6.4+o+P[1]*1.4,12.),2.6,.8),2.))*.9,TILE,.02+.18*sin(h.x*.8*i+h.y*2.2));
  // winding whatever it is he's holding
  if(P[6]>.5){vec3 g=p-vec3(-27,-13,20);A(cap(p,vec3(-31,-42,8),vec3(-28,-22,18),7.4),CREAM,.02);A(torY(p-vec3(-27.6,-21,18.4),6.2,2.2),CREAM,.14);A(ell(g,vec3(7.,7.4,5.4)),SKIN1,.1);vec3 w=g-vec3(-1,12.4,1);A(cylZ(w,8.6,2.6),BRASS,.08);A(max(length(w.xy)-6.8,abs(w.z-2.6)-.7),WHITE,.1);A(max(max(abs(length(w.xy)-5.6)-.7,abs(fract(atan(w.y,w.x)*12./6.2832+.5)-.5)*length(w.xy)*.52-.4),abs(w.z-3.4)-.4),INK);A(cap(w,vec3(0,0,3.8),vec3(-3.4,-1.,3.8),.7),INK);A(cap(w,vec3(0,0,3.8),vec3(2.2,4.2,3.8),.6),INK);A(cylY(w-vec3(0,10.4,0),1.8,1.8),BRASS,.2);for(float i=-1.;i<2.;i+=2.)A(sph(w-vec3(i*6.,8.4,-.6),2.6),BRASS,.14);for(float i=0.;i<3.;i++)A(cap(g,vec3(4.8,3.4-i*3.,2.),vec3(-1.6,4.4-i*3.,6.),1.9),SKIN1,.12);A(cap(g,vec3(-6,4,2),vec3(-9.4,10.4,3.6),2.1),SKIN1,.14);}}
#elif WHO==4
void model(vec3 p){
  // a moss-colored cardigan with a hole in one elbow, an apron of pockets, and something in each pocket that shouldn't be growing
  vec3 b=p-vec3(0,-35,0);float bd=smin(ell(b,vec3(29,26,17)),cap(b,vec3(-19,8,0),vec3(19,8,0),10.5),10.);A(bd,MOSS,-.12+.14*sin(b.x*1.3)+.06*(n3(p*.3)-.5));A(max(bd-1.2,max(abs(b.x)-14.-max(0.,-b.y)*.3,max(b.y-4.,-b.z))),CREAM,-.12+.1*(n3(p*.25)-.5)+(abs(b.y-2.6)<.7?-.2:0.));for(float i=-1.;i<2.;i+=2.)A(max(bd-1.6,max(abs(b.x-i*(11.-max(0.,b.y-4.)*.1))-1.7,max(-b.y+2.,-b.z))),CREAM,-.04);
  A(rbox(b-vec3(5,-7.4,18.6),vec3(6.6,5.,1.8),.8),CREAM,-.2+(b.y>-4.2?.2:0.));A(cone(b,vec3(4,-3,19),vec3(2.4,7.6,20),.9,.7),LEAF);A(ell(b-vec3(-.6,7.,20.4),vec3(3.6,1.8,1.6)),LEAF,.16);A(ell(b-vec3(5.4,5.,20.4),vec3(3.4,1.7,1.6)),LEAF,.06);A(ell(b-vec3(2.4,9.6,20.6),vec3(2.6,2.4,2.)),FLOW,.12);A(cap(b,vec3(9,-4,20),vec3(10.4,3.4,20),1.1),WOOD,.1);A(rbox(b-vec3(10.8,5.,20),vec3(1.8,2.6,.8),.6),STEEL,.1);
  A(max(length(vec2(length((p.xz-vec2(0,1))*vec2(.95,1.))-11.4,p.y+12.6))-3.6,-1e3),LILAC,.04+.14*sin(atan(p.z,p.x)*15.));A(cone(p,vec3(-5,-15,15),vec3(-8,-26,19),3.2,3.8),LILAC,.05+.14*sin(p.y*1.8));
  vec3 h=p-vec3(0,8,2);h.xy=rot(P[5])*h.xy;
  // a long narrow face, all freckles, that has been looked at by plants and not much else for a while
  float f=smin(rbox(h,vec3(16.,19.6,15.),12.5),ell(h-vec3(0,-11.4,4),vec3(10.4,9.6,10.6)),8.);float fr=0.;{vec2 u=vec2(abs(h.x)-9.,h.y+4.6);for(float i=0.;i<6.;i++)if(length(u-vec2(3.6*sin(i*2.4),2.4*cos(i*3.7)))<.75&&h.z>0.)fr=-.16;}A(f,SKIN2,.08+fr);for(float i=-1.;i<2.;i+=2.){A(ell(h-vec3(i*10.,-7.4,11.8),vec3(3.4,2.,2.4)),CORAL,.14);A(sph(h-vec3(i*16.4,-1.,.6),3.6),SKIN2,-.02);}
  // silver hair, pinned up in a hurry with a pencil, a plant label, and something that has taken root
  float hr=max(ell(h-vec3(0,4.,-2.),vec3(18.8,20.6,17.6)),-max(-(h.z-1.),h.y-9.4+abs(h.x-3.)*.24));A(hr,STEEL,.06+.16*sin(h.x*.8+h.y*.3));vec3 bn=h-vec3(2.,24.6,-3.);A(ell(bn,vec3(11.4,9.4,10.6)),STEEL,.1+.18*sin(length(bn.xy-vec2(1.,0.))*1.5));for(float i=0.;i<4.;i++)A(cap(h,vec3(-13.+i*9.,12.+i*1.6,11.-i),vec3(-17.+i*11.,16.+2.*sin(i*3.),13.),.7),STEEL,.2);
  {vec3 k=bn;k.xy=rot(.6)*k.xy;A(cap(k,vec3(-17,0,6),vec3(15,0,6),1.3),AMBERG,k.x<-14.5?-.5:.05);A(sph(k-vec3(15.6,0,6),1.7),CORAL,.1);}A(rbox(bn-vec3(-7.6,7.4,4.),vec3(1.9,5.,.6),.4),WHITE,.1);A(cone(bn,vec3(5,7,2),vec3(7.6,15.,2),1.1,.8),LEAF);A(ell(bn-vec3(11.,16.,2),vec3(4.,1.8,2.2)),LEAF,.18);A(ell(bn-vec3(4.6,16.6,2),vec3(3.6,1.7,2.2)),LEAF,.08);
  eyes1(h,7.,2.2,13.8,4.);if(P[2]<.5)for(float i=-1.;i<2.;i+=2.){vec3 e=h-vec3(i*7.,2.2,13.8);A(max(ell(e,vec3(4.7,5.2,3.7)),-(e.y-4.2+P[7]*5.2+i*e.x*.05)),SKIN2,-.03);A(max(ell(e,vec3(5.,5.5,4.)),abs(e.y-4.2+P[7]*5.2+i*e.x*.05)-.55),WOODD,-.05);}
  // round glasses, a bit misted: she came straight from the glasshouse
  for(float i=-1.;i<2.;i+=2.){vec3 e=h-vec3(i*7.2,1.8,18.);A(torZ(e,6.2,.75),BRASS,.05);A(cap(h,vec3(i*13.,2.4,17.),vec3(i*16.6,2.,2.),.7),BRASS);A(cap(h,vec3(i*11.4,10.6+P[1]*1.2-max(0.,-P[1])*1.4,14.),vec3(i*3.8,11.+P[1]*1.2+max(0.,-P[1])*3.2,16.),1.4),STEEL,-.12);}A(cap(h,vec3(-1.4,2.6,18.4),vec3(1.4,2.6,18.4),.8),BRASS,.1);
  A(cone(h,vec3(0,2.4,15.),vec3(0,-5.,17.6),1.8,2.8),SKIN2,.14);A(ell(h-vec3(0,-5.2,17.6),vec3(3.3,2.3,2.8)),SKIN2,.2);
  float o=P[0];vec3 m=h-vec3(0,-12.6,14.2);if(o>.15)A(ell(m,vec3(4.2,.9+3.4*o,3.2)),MOUTH,-.2);else A(max(abs(length((m.xy-vec2(0,P[1]>=-.3?8.:-6.))*vec2(.8,1.))-8.2)-.75,max(P[1]>=-.3?m.y+.1:-(m.y-.1),max(abs(m.x)-4.4,abs(m.z)-3.))),MOUTH,-.1);if(o>.15)A(ell(m-vec3(0,.8+2.*o,1.),vec3(3.,1.,2.4)),WHITE,.1);
  // holding up a seedling, for you to say hello to
  if(P[6]>.5){vec3 g=p-vec3(-26,-14,20);A(cap(p,vec3(-28,-42,8),vec3(-27,-23,18),6.4),MOSS,-.02);A(torY(p-vec3(-26.8,-21.6,18.4),5.4,2.),MOSS,.14);A(ell(g,vec3(6.2,6.6,5.)),SKIN2,.1);vec3 w=g-vec3(-1,9.6,2);A(cone(w,vec3(0,-5,0),vec3(0,4,0),5.,6.8),BRICK,.04);A(cylY(w-vec3(0,4.4,0),7.6,1.5),BRICK,.16);A(cylY(w-vec3(0,5.6,0),6.2,.6),WOODD);A(cone(w,vec3(0,5,0),vec3(-.6,16.,0),1.2,.8),LEAF);A(ell(w-vec3(-5.,16.,0),vec3(5.,2.2,3.)),LEAF,.18);A(ell(w-vec3(4.,17.6,0),vec3(5.,2.2,3.)),LEAF,.08);A(sph(w-vec3(-.6,18.4,0),2.),LEAF,.25);for(float i=0.;i<3.;i++)A(cap(g,vec3(4.6,3.2-i*2.8,2.),vec3(-1.,6.4-i*2.8,8.4),1.7),SKIN2,.12);A(cap(g,vec3(-5,4,2),vec3(-7.6,9.6,4.),1.9),SKIN2,.14);}}
#elif WHO==5
void model(vec3 p){
  // a tweed jacket that has been down a cave most nights since it was new, a waistcoat, a bow tie with a bat on it
  vec3 b=p-vec3(0,-35,0);float bd=smin(ell(b,vec3(31,26,18)),cap(b,vec3(-21,8,0),vec3(21,8,0),11.),10.);A(bd,LEATHER,-.16+.1*sin(b.x*1.5+b.y*1.5)+.1*sin(b.x*1.5-b.y*1.5));A(max(bd-1.2,max(abs(b.x)-9.-max(0.,b.y)*.3,-b.z)),TEAL,-.1+(abs(b.x)<.7?-.2:0.));for(float i=-1.;i<2.;i+=2.){A(max(bd-1.9,max(abs(b.x-i*(13.4+max(0.,b.y)*.24))-3.4,max(-b.y-7.,-b.z))),LEATHER,.05);A(sph(b-vec3(0,-5.+i*4.,19.4),1.3),BRASS,.2);}A(max(cone(p,vec3(0,-18,4),vec3(0,-9,4),12.4,10.4),-(p.y+18.)),PAPER,.02);
  {vec3 k=p-vec3(0,-16.6,17.4);float u=abs(k.x);A(max(max(abs(k.y)-1.7-u*.42+(k.y<0.?max(0.,1.4*abs(sin(u*.8))):0.),u-9.6),abs(k.z)-1.8)*.8,INK,.3);A(ell(k-vec3(0,0,1.4),vec3(2.2,2.8,1.6)),INK,.44);}
  // headphones, round the neck between shows
  for(float i=-1.;i<2.;i+=2.){vec3 e=p-vec3(i*19.,-17.,10.);e.xy=rot(i*.5)*e.xy;A(cylX(e,6.6,2.8)-1.,CORAL,.04);A(cylX(e-vec3(i*3.6,0,0),4.,.8),BRASS,.12);}A(max(max(abs(length((p.xz-vec2(0,-2))*vec2(.92,1.))-20.)-1.4,abs(p.y+13.-p.z*.12)-2.2),p.z-3.),INK,.3);
  vec3 h=p-vec3(0,8,2);h.xy=rot(P[5])*h.xy;
  // a long, kind, up-all-night face. The hair went white the year the cave was found, and hasn't lain down since
  float f=smin(rbox(h,vec3(16.6,18.4,15.4),12.8),ell(h-vec3(0,-10.6,4),vec3(11.4,9.4,11.)),8.);A(f,SKIN3,.12);for(float i=-1.;i<2.;i+=2.){A(ell(h-vec3(i*10.4,-6.8,12.2),vec3(3.6,2.4,2.4)),CORAL,-.12);A(sph(h-vec3(i*17.,-1.,.6),4.),SKIN3,.04);A(max(abs(length((h.xy-vec2(i*7.4,-1.8)))-4.6)-.5,max(h.y+4.6,abs(h.z-15.)-2.)),SKIN3,-.12);}
  for(float i=0.;i<15.;i++){float a=-.35+i*.275,L=1.+.36*sin(i*2.3+1.);vec3 d=vec3(cos(a),sin(a),0.);if(d.y<-.1)L*=.8;vec3 c=vec3(0,5,-4);A(cone(h,c+d*13.,c+d*(19.+9.*L)+vec3(1.4*sin(i*3.),1.,-2.),7.4,1.6),WHITE,-.12+.16*sin(dot(h.xy,vec2(-d.y,d.x))*1.2+i));}A(max(ell(h-vec3(0,5.,-2.),vec3(18.4,18.6,16.6)),-(h.y-11.+abs(h.x)*.12)),WHITE,-.1+.14*sin(h.x*1.2));
  // a candle, on a strap, on the forehead. There are electric ones now, and Quill has heard about them
  A(max(ell(h-vec3(0,5.,-2.),vec3(19.6,19.8,17.8)),abs(h.y-13.6)-1.9),LEATHER,.05);vec3 k=h-vec3(0,14.4,15.4);A(cylZ(k,4.6,1.4),BRASS,.12);A(cylY(k-vec3(0,1.4,2.6),4.2,.8),BRASS,.05);A(cone(k,vec3(0,2,2.6),vec3(0,7.,2.6),3.,2.6),CORAL,-.05);A(cap(k,vec3(0,7,2.6),vec3(0,10,2.6),.6),INK);A(cone(k,vec3(0,12.,3.4),vec3(.4,17.6,3.4),2.9,.5),AMBERG,-.3+max(0.,14.-k.y)*.14,.5);
  eyes1(h,7.4,2.2,14.2,4.4);if(P[2]<.5)for(float i=-1.;i<2.;i+=2.){vec3 e=h-vec3(i*7.4,2.2,14.2);A(max(ell(e,vec3(5.1,5.6,4.)),-(e.y-4.5+P[7]*5.6)),SKIN3,.02);A(max(ell(e,vec3(5.4,5.9,4.3)),abs(e.y-4.5+P[7]*5.6)-.6),HAIR,-.05);}
  // half-moon glasses, for reading out the ends of things, and eyebrows with opinions of their own
  for(float i=-1.;i<2.;i+=2.){vec3 e=h-vec3(i*7.4,-3.2,18.4);A(max(abs(length(e.xy*vec2(1.,1.1))-5.4)-.7,max(e.y-1.6,abs(e.z)-1.)),BRASS,.15);A(cap(e,vec3(-5.2,1.4,0),vec3(5.2,1.4,0),.7),BRASS,.15);A(cone(h,vec3(i*3.6,10.4+P[1]*1.+max(0.,-P[1])*3.4,16.6),vec3(i*13.6,10.6+P[1]*1.8-max(0.,-P[1])*1.8,14.4),2.1,2.9),WHITE,-.02+.12*sin(h.x*2.));A(cone(h,vec3(i*13.,10.6+P[1]*1.8-max(0.,-P[1])*1.8,14.4),vec3(i*18.,14.4+P[1]*1.8,12.4),2.4,.6),WHITE,-.05);}
  A(cone(h,vec3(0,2.,15.),vec3(0,-4.8,18.4),1.9,3.2),SKIN3,.2);A(ell(h-vec3(0,-5.,18.4),vec3(4.,2.8,3.2)),SKIN3,.26);
  float o=P[0];vec3 m=h-vec3(0,-12.4,14.6);if(o>.15)A(ell(m,vec3(4.6,.9+3.6*o,3.2)),MOUTH,-.2);else A(max(abs(length((m.xy-vec2(0,P[1]>=-.3?8.:-6.))*vec2(.8,1.))-8.2)-.75,max(P[1]>=-.3?m.y+.1:-(m.y-.1),max(abs(m.x)-4.8,abs(m.z)-3.))),MOUTH,-.1);if(o>.15)A(ell(m-vec3(0,.8+2.2*o,1.),vec3(3.4,1.,2.4)),WHITE,.1);
  // the microphone, close, the way it's done at three in the morning
  if(P[6]>.5){vec3 g=p-vec3(-25,-16,21);A(cap(p,vec3(-30,-42,8),vec3(-26.6,-24,18),6.8),LEATHER,-.02);A(torY(p-vec3(-26.4,-22.4,18.6),5.6,1.9),PAPER,.02);A(ell(g,vec3(6.4,6.8,5.2)),SKIN3,.14);vec3 w=g-vec3(3.4,14.,3.4);w.xy=rot(-.28)*w.xy;A(cap(w,vec3(0,-16,0),vec3(0,-7,0),1.8),INK,.3);A(rbox(w,vec3(6.2,7.8,4.8),3.4),STEEL,mod(w.y+30.,2.8)<1.1?-.3:.14);A(max(rbox(w,vec3(6.9,8.5,5.5),3.8),abs(w.y)-1.2),BRASS,.15);A(max(abs(length((w.xy-vec2(0,0))*vec2(1.,.9))-9.)-.8,max(w.y+1.,abs(w.z)-1.4)),BRASS);for(float i=0.;i<3.;i++)A(cap(g,vec3(4.8,3.4-i*3.,2.),vec3(-1.4,5.4-i*3.,7.),1.8),SKIN3,.18);A(cap(g,vec3(-5.6,4,2),vec3(-7.6,9.4,4.),2.),SKIN3,.2);}}
#elif WHO==6
void model(vec3 p){
  // the night train's own uniform, pressed on a radiator: two rows of buttons, a whistle on a chain, and red piping she sewed on herself
  vec3 b=p-vec3(0,-35,0);float bd=smin(ell(b,vec3(31,26,18)),cap(b,vec3(-21,8,0),vec3(21,8,0),11.),10.);A(bd,CLOTH2,-.24+.08*(n3(p*.12)-.5)+(abs(b.x+3.-max(0.,b.y)*.3)<.7&&b.z>0.?-.2:0.));for(float i=0.;i<4.;i++)A(sph(b-vec3(i<2.?-9.:4.,6.-mod(i,2.)*13.,17.6-mod(i,2.)*-1.6),1.8),BRASS,.2);for(float i=-1.;i<2.;i+=2.){vec3 e=p-vec3(i*26.,-22.6,3.);e.xy=rot(-i*.3)*e.xy;A(rbox(e,vec3(8.,1.8,7.),1.2),CORAL,.0);A(rbox(e-vec3(0,1.2,0),vec3(5.4,1.4,4.6),.8),BRASS,.12);}
  A(max(cone(p,vec3(0,-20,4),vec3(0,-10,4),13.4,10.6),-(p.y+20.)),WHITE,-.02);A(max(max(abs(p.x)-2.2-(p.y+13.)*-.16,abs(p.y+19.)-8.),abs(p.z-17.-(p.y+19.)*-.14)-1.4)*.8,CORAL,.05);for(float i=-1.;i<2.;i+=2.)A(max(bd-1.6,max(abs(b.x-i*(8.+max(0.,b.y)*.5))-3.4,max(-b.y-4.,-b.z))),CLOTH2,-.08);
  for(float i=0.;i<7.;i++){float u=i/6.;A(sph(p-vec3(-13.+u*17.,-29.-6.*sin(u*3.14),17.),.9),BRASS,.2);}A(cap(p,vec3(4,-29,17.6),vec3(8,-30,17.6),1.9),STEEL,.2);
  vec3 h=p-vec3(0,8,2);h.xy=rot(P[5])*h.xy;
  // a quick, narrow, windblown face with freckles, and a braid that has been slept on in several counties
  float f=smin(rbox(h,vec3(16.4,17.6,15.2),13.),ell(h-vec3(0,-10.,4),vec3(10.6,8.6,10.4)),8.);float fr=0.;for(float i=0.;i<9.;i++){vec2 c=vec2((h11(i+2.)-.5)*24.,-2.6-5.*h11(i+11.));if(length(h.xy-c)<.8&&abs(c.x)>3.)fr=-.2;}A(f,SKIN1,.05+(h.z>0.?fr:0.));for(float i=-1.;i<2.;i+=2.){A(ell(h-vec3(i*10.4,-6.4,12.),vec3(3.6,2.4,2.4)),CORAL,.08);A(sph(h-vec3(i*16.8,-1.,.6),3.8),SKIN1,.0);A(torX(h-vec3(i*18.2,-5.4,1.),1.7,.6),BRASS,.2);}
  A(max(ell(h-vec3(0,4.,-2.6),vec3(18.8,18.4,17.)),-(h.y-9.+abs(h.x)*.34-(h.z<0.?30.:0.))),CAPR,-.06+.16*sin(h.x*1.1+h.y*.5));for(float i=-1.;i<2.;i+=2.)A(cone(h,vec3(i*15.6,8.,6.),vec3(i*16.6,-6.-i*2.,8.),3.6,1.),CAPR,.04+.14*sin(h.y*1.4));
  for(float i=0.;i<6.;i++){vec3 c=vec3(17.+2.6*sin(i*.7),-8.-i*5.4,6.+i*1.7);A(ell(h-c,vec3(5.4-.3*i,4.2,4.6)),CAPR,.02+.2*sin((h.x-c.x)*1.4+(h.y-c.y)*(mod(i,2.)<1.?1.2:-1.2)));}A(cylY(h-vec3(16.,-40.4,16.),2.8,1.5),TEAL,.1);
  // the cap. The badge is a moon with wheels
  vec3 c=h-vec3(0,14.6,-1.4);c.xy=rot(-.06)*c.xy;c.yz=rot(.1)*c.yz;A(cylY(c,18.2,3.2)-.8,CLOTH2,-.26);A(max(cone(c,vec3(0,3,0),vec3(0,8.,0),18.,23.),abs(c.y-6.6)-3.)-.8,CLOTH2,-.14);A(torY(c-vec3(0,9.4,0),22.6,1.2),CORAL,.1);A(torY(c-vec3(0,-1.8,0),18.8,1.2),CORAL,.1);A(ell(c-vec3(0,-3.6,14.),vec3(14.4,1.6,9.)),INK,.16);{vec3 g=c-vec3(0,2.6,19.2);A(max(max(length(g.xy)-4.2,-(length(g.xy-vec2(1.9,1.))-3.4)),abs(g.z)-1.2),BRASS,.24);for(float i=-1.;i<2.;i+=2.)A(cylZ(g-vec3(i*2.,-4.4,0),1.1,1.),BRASS,.2);}
  eyes1(h,7.2,1.6,14.,4.5);if(P[2]<.5)for(float i=-1.;i<2.;i+=2.){vec3 e=h-vec3(i*7.2,1.6,14.);A(max(ell(e,vec3(5.2,5.7,4.1)),-(e.y-4.6+P[7]*5.6)),SKIN1,-.02);A(max(ell(e,vec3(5.5,6.,4.4)),abs(e.y-4.6+P[7]*5.6)-.6),WOODD,-.05);A(max(abs(length(e.xy-vec2(0,1.))-6.6)-.5,max(e.y+4.2,abs(e.z-.6)-2.)),SKIN1,-.16);}
  for(float i=-1.;i<2.;i+=2.)A(cap(h,vec3(i*11.8,8.6+P[1]*1.3-max(0.,-P[1])*1.8,13.8),vec3(i*4.,8.4+P[1]*1.2+max(0.,-P[1])*3.8,16.6),1.3),CAPR,-.1);
  A(cone(h,vec3(0,1.,15.),vec3(0,-3.8,17.6),1.6,2.5),SKIN1,.14);A(sph(h-vec3(0,-4.2,18.),2.7),SKIN1,.2);
  float o=P[0];vec3 m=h-vec3(0,-11.2,14.4);if(o>.15)A(ell(m,vec3(4.8,.9+3.6*o,3.2)),MOUTH,-.2);else A(max(abs(length((m.xy-vec2(0,P[1]>=-.3?7.4:-6.))*vec2(.8,1.))-7.6)-.75,max(P[1]>=-.3?m.y+.1:-(m.y-.1),max(abs(m.x)-4.8,abs(m.z)-3.))),MOUTH,-.1);if(o>.15)A(ell(m-vec3(0,.9+2.2*o,1.),vec3(3.6,1.1,2.4)),WHITE,.1);
  // a lamp, held up, the way you'd hold one up to a platform
  if(P[6]>.5){vec3 g=p-vec3(-26,-15,20);A(cap(p,vec3(-31,-42,8),vec3(-27.6,-24,17),6.8),CLOTH2,-.18);A(torY(p-vec3(-27.4,-22.4,17.6),5.8,1.9),CORAL,.0);A(ell(g,vec3(6.2,6.6,5.2)),SKIN1,.1);for(float i=0.;i<4.;i++)A(cap(g,vec3(4.4,3.6-i*2.7,2.),vec3(-1.4,5.-i*2.7,6.4),1.7),SKIN1,.12);vec3 w=g-vec3(-2.,19.,4.);A(max(abs(length((w.xy-vec2(0,-8.))*vec2(1.,.8))-7.)-1.,abs(w.z)-1.),BRASS,.1);A(cylY(w-vec3(0,-3.,0),7.,1.4),BRASS,.05);A(ell(w-vec3(0,4.4,0),vec3(6.,6.6,6.)),AMBERG,.4,1.);A(cone(w,vec3(0,9.6,0),vec3(0,15.,0),7.,2.),BRASS,.12);for(float i=0.;i<4.;i++){vec2 k=vec2(cos(i*1.571+.8),sin(i*1.571+.8))*6.4;A(cap(w,vec3(k.x,-2,k.y),vec3(k.x,10,k.y),.8),BRASS);}}}
#elif WHO==7
void model(vec3 p){
  // seven, and up past bedtime: a shark hood somebody's stitched the teeth on, pushed back, over pajamas with small moons
  vec3 b=p-vec3(0,-36,0);float bd=smin(ell(b,vec3(25,25,16)),cap(b,vec3(-15,10,0),vec3(15,10,0),9.),9.);A(bd,STEEL,.02+.06*(n3(p*.12)-.5));A(max(bd-1.,max(abs(b.x)-8.6+max(b.y,0.)*.4,-(b.z-2.))),CREAM,.05+(length(fract(vec2(b.x+floor(b.y/7.)*3.5,b.y)/7.)-.5)<.16?-.3:0.));A(max(bd-1.6,max(abs(b.x+.2),-(b.z-2.))-.7),BRASS,-.1);
  A(length(vec2(length((p.xz-vec2(0,1))*vec2(.95,1.))-13.,p.y+13.))-4.6,STEEL,-.06);
  vec3 h=p-vec3(0,7,2);h.xy=rot(P[5])*h.xy;
  // a round face, Dot's freckles, a plaster, and one ear bigger than the other
  float f=smin(rbox(h,vec3(17.6,16.6,15.6),13.6),ell(h-vec3(0,-6.5,4),vec3(15.,10.4,12.4)),8.);float fr=0.;for(float i=0.;i<14.;i++){vec2 c=vec2((h11(i+4.)-.5)*25.,-2.5-5.*h11(i+15.));if(length(h.xy-c)<.8&&abs(c.x)>3.)fr=-.2;}A(f,SKIN1,.12+(h.z>0.?fr:0.));
  for(float i=-1.;i<2.;i+=2.){A(ell(h-vec3(i*10.8,-6.,12.8),vec3(4.4,3.,2.6)),CORAL,.26);A(sph(h-vec3(i*17.8,-2.,1.),i>0.?4.4:3.6),SKIN1,.0);}{vec3 k=h-vec3(9.8,-8.6,14.8);k.xy=rot(.5)*k.xy;A(rbox(k,vec3(3.6,1.5,1.),.6),CREAM,.05+(abs(k.x)<1.2?-.16:0.));}
  // the mop: Dot's red, no plan at all
  float hr=max(ell(h-vec3(0,4.,-2.),vec3(20.8,19.,18.)),-max(-(h.z-2.),h.y-6.4-2.*sin(h.x*.5)));A(hr,CATF,-.04+.15*sin(h.x*.8+3.*sin(h.y*.25)));for(float i=0.;i<11.;i++){float a=i*.32-.05,k=.7+.5*h11(i+3.);vec3 c=vec3(cos(a)*17.,6.+sin(a)*13.,2.-3.*h11(i));A(cone(h,c,c+vec3(cos(a+.5)*9.*k,sin(a+.3)*9.*k,3.),5.2,1.2),CATF,.03+.14*sin(h.x+h.y*1.3+i));}for(float i=0.;i<5.;i++)A(cone(h,vec3(-10.+i*5.,15.,11.),vec3(-13.+i*5.6+2.*sin(i*3.),8.+1.6*h11(i),17.),4.,1.),CATF,.06+.14*sin(h.x*1.6+i));
  // the hood, on its way off the back of the head: a fin, two button eyes, felt teeth round the edge. When it's pulled down, that's a shark
  {float dn=P[7];vec3 k=h-vec3(0,mix(6.,8.,dn),mix(-8.,-1.,dn));k.yz=rot(mix(.55,-.06,dn))*k.yz;float sh=ell(k,vec3(24.4,23.4,21.));sh=max(sh,-ell(k-vec3(0,-4,5),vec3(21.6,21.4,22.)));sh=max(sh,k.z-mix(4.,13.,dn));A(sh*.9,STEEL,.02);A(max(abs(k.x)-2.2+max(0.,k.y-22.)*.12,max(length((k.yz-vec2(22.,-2.))*vec2(.8,1.))-12.,-(k.y-18.)))*.8,STEEL,.12);
   for(float i=-1.;i<2.;i+=2.){vec3 e=k-vec3(i*13.,mix(17.6,16.,dn),mix(6.5,11.,dn));A(sph(e,3.6),WHITE,-.02);A(sph(e-vec3(0,0,2.6),1.9),INK,-.2);}
   for(float i=0.;i<9.;i++){float a=.36+i*.303;vec3 c=vec3(cos(a)*21.6,-2.+sin(a)*20.6,mix(4.,13.4,dn));A(cone(k,c,c-vec3(cos(a)*5.4,sin(a)*5.4,-1.),2.6,.4),WHITE,.08);}}
  eyes1(h,7.,1.2,14.2,4.9);for(float i=-1.;i<2.;i+=2.)A(cap(h,vec3(i*11.4,8.4+P[1]*1.4-max(0.,-P[1])*.8,13.6),vec3(i*4.,9.+P[1]*1.2+min(0.,P[1])*-2.6,16.2),1.4),CATF,-.24);
  A(ell(h-vec3(0,-3.6,16.8),vec3(2.7,2.3,2.8)),SKIN1,.22);
  // the gap's the best bit
  float o=P[0];vec3 m=h-vec3(-.2,-10.2,16.);if(o>.05){float mo=ell(m,vec3(6.2,1.2+4.*o,3.6));A(mo,MOUTH,-.2);if(P[7]<.5)for(float i=-1.;i<2.;i+=2.)A(max(rbox(m-vec3(i*3.3,1.+2.4*o,1.4),vec3(1.7,1.5,1.6),.5),mo-.8),WHITE,.12);else for(float i=0.;i<4.;i++)A(max(cone(m,vec3(-3.9+i*2.6,2.8*o+1.,2.),vec3(-3.9+i*2.6,-.6,2.4),1.5,.2),mo-.8),WHITE,.12);}
  else A(max(abs(length((m.xy-vec2(0,P[1]>=0.?5.2:-5.4))*vec2(.86,1.))-6.)-.85,max(P[1]>=0.?m.y+.1:-(m.y-.1),max(abs(m.x)-5.6,abs(m.z)-3.))),MOUTH,-.1);
  if(P[6]>.5&&P[6]<1.5){ // look. LOOK. A finger, right in at the wobbly one
    vec3 g=p-vec3(-17,-15,24);A(cap(p,vec3(-25,-44,10),vec3(-19.5,-22,21),6.),STEEL,.0);A(torY(p-vec3(-19.,-21,21.6),5.,1.8),CREAM,.05);A(ell(g,vec3(5.4,5.2,4.6)),SKIN1,.12);A(cap(g,vec3(2,3,1.4),vec3(12.,7.4,-1.),1.9),SKIN1,.18);for(float i=0.;i<3.;i++)A(cap(g,vec3(-1.6,2.4-i*2.4,3.),vec3(3.6,1.6-i*2.4,3.6),1.6),SKIN1,.14);}
  else if(P[6]>1.5)for(float i=-1.;i<2.;i+=2.){ // both mittens up for claws, though sharks haven't got any
    vec3 g=p-vec3(i*25.,-13,18);A(cap(p,vec3(i*23.,-44,6),vec3(i*24.6,-21,15),6.),STEEL,.0);A(torY(p-vec3(i*24.8,-20,15.6),5.,1.8),CREAM,.05);A(ell(g,vec3(5.4,5.2,4.6)),SKIN1,.12);for(float j=-1.;j<2.;j++)A(cap(g,vec3(j*3.2,2.,1.),vec3(j*4.6-i*1.4,8.,4.),1.8),SKIN1,.16);}}
#elif WHO==8
void model(vec3 p){
  // Dr. Linwood, seventy-five: long and thin and kind, eleven years indoors. A cardigan with one button that isn't its own, and a tie, because it's a practice
  vec3 b=p-vec3(0,-38,0);float bd=smin(ell(b,vec3(25,26,14.5)),cap(b,vec3(-15,10,0),vec3(15,9,0),7.6),9.);float v=abs(b.x)-max(0.,b.y+4.)*.52;
  A(bd,MOSS,.02+.1*sin(b.y*1.5)*(.6+.4*sin(b.x*.9)));A(max(bd-.8,max(v,-(b.z-2.))),WHITE,.02);A(max(bd-1.8,max(abs(v-1.)-1.7,-(b.z-2.)))*.9,MOSS,.24+.12*sin(b.y*1.9));
  {vec3 k=p-vec3(0,-17.5,14.4);A(ell(k,vec3(3.4,2.8,2.4)),CORAL,.1);A(max(cone(p,vec3(0,-20,14.6),vec3(1.4,-42,17.4),2.4,5.),-1e3),CORAL,mod(p.y*1.+p.x+90.,6.)<2.?.3:.0);}
  for(float i=0.;i<2.;i++)A(sph(b-vec3(2.4,-9.-i*8.,15.4-i*.6),2.1),i<1.?BRASS:TEAL,.2);
  for(float i=-1.;i<2.;i+=2.){vec3 c=p-vec3(i*6.4,-16.4,12.);c.xy=rot(i*.6)*c.xy;A(rbox(c,vec3(5.,3.,1.2),.8),WHITE,.14);}
  A(cone(p,vec3(0,-20,0),vec3(0,-6,2),7.4,7.6),SKIN1,-.14);
  vec3 h=p-vec3(0,8,2);h.xy=rot(P[5])*h.xy;
  // a long face, bald on top, with a spot or two; ears that have kept growing
  float f=smin(rbox(h-vec3(0,2,0),vec3(15.4,17.4,15.),12.6),ell(h-vec3(0,-10.6,3.4),vec3(11.4,9.6,11.6)),8.);float sp=length(h.xy-vec2(6.4,14.6))<1.3||length(h.xy-vec2(9.,12.6))<.9||length(h.xy-vec2(-8.,16.))<1.?-.16:0.;
  float ln=abs(h.y-10.6-.5*sin(h.x*.4))<.5&&abs(h.x)<7.?-.13:abs(h.y-13.4)<.45&&abs(h.x)<4.6?-.1:0.;A(f,SKIN1,.03+(h.z>0.?sp+ln:0.));
  for(float i=-1.;i<2.;i+=2.){A(ell(h-vec3(i*16.4,-1.4,-1.),vec3(3.6,6.,4.2)),SKIN1,.02);A(ell(h-vec3(i*17.4,-1.4,1.6),vec3(1.8,3.6,2.2)),CORAL,.1);A(ell(h-vec3(i*9.8,-7.2,12.),vec3(4.,2.8,2.4)),CORAL,.24);
    // white, and all of it at the sides, none of it asked
    for(float j=0.;j<6.;j++){float a=-.5+j*.34;vec3 c=vec3(i*(15.6+1.2*sin(j*2.)),1.+sin(a)*11.,-4.-j*.5);A(cone(h,c,c+vec3(i*(4.6+2.*h11(j+i)),1.6+2.4*h11(j*3.),-1.),4.4,1.),WHITE,-.16+.12*mod(j,2.)+.1*sin(h.y*1.6+h.x));}}
  for(float j=0.;j<3.;j++)A(cap(h,vec3(-3.+j*3.,18.4,0),vec3(-1.+j*4.6,23.5+1.5*h11(j),-3.),.75),WHITE,.1);
  eyes1(h,6.8,.8,13.8,3.9);if(P[2]<.5)for(float i=-1.;i<2.;i+=2.){vec3 e=h-vec3(i*6.8,.8,13.8);A(max(ell(e,vec3(4.6,5.,3.6)),-(e.y-4.+P[7]*5.2)),SKIN1,-.03);}
  // half-moon spectacles, a long way down
  for(float i=-1.;i<2.;i+=2.){vec3 e=h-vec3(i*6.4,-3.4,18.6);A(max(torZ(e*vec3(1.,1.15,1.),4.9,.75),e.y-1.)*.85,BRASS,.12);A(cap(e,vec3(-4.6,1.,0),vec3(4.6,1.,0),.7),BRASS,.24);A(cap(h,vec3(i*11.,-2.4,18.),vec3(i*16.,0.,2.),.6),BRASS,-.05);}
  A(cap(h,vec3(-1.8,-2.4,19.4),vec3(1.8,-2.4,19.4),.7),BRASS,.2);
  // eyebrows with a life of their own
  for(float i=-1.;i<2.;i+=2.){vec3 a=vec3(i*12.4,8.6+P[1]*1.6-max(0.,-P[1])*1.6,12.6),c=vec3(i*3.4,8.8+P[1]*1.2+min(0.,P[1])*-3.4,17.);A(cone(h,a,c,1.6,2.8),WHITE,-.02+.14*sin(h.x*2.2+h.y));A(cone(h,a,a+vec3(i*3.6,2.6,1.),1.7,.5),WHITE,.16);A(cone(h,mix(a,c,.5),mix(a,c,.5)+vec3(i*1.6,4.,1.4),1.7,.5),WHITE,.16);}
  A(ell(h-vec3(0,-3.4,17.6),vec3(3.,3.8,4.2)),SKIN1,.2);
  // the mouth's mostly a guess: the mustache does the talking
  float o=P[0];if(o>.05)A(ell(h-vec3(0,-13.2-o*1.8,13.4),vec3(4.2,1.+3.*o,3.)),MOUTH,-.2);
  for(float i=-1.;i<2.;i+=2.){float dr=P[1]<0.?-2.2:o>.6?1.6:0.;A(cone(h,vec3(i*1.8,-8.8+o*.8,17.4),vec3(i*8.6,-12.4+dr,13.6),3.5,2.),WHITE,-.04+.13*sin(h.x*1.8+h.y*.7));A(cone(h,vec3(i*8.6,-12.4+dr,13.6),vec3(i*11.,-16.4+dr*1.6,12.),2.,.6),WHITE,.0);}
  if(P[6]>.5&&P[6]<1.5){ // two fingers up: there's just the one more thing
    vec3 g=p-vec3(-22,-13,19);A(cap(p,vec3(-26,-46,8),vec3(-23,-21,16),6.),MOSS,.02+.1*sin(p.y*1.5));A(torY(p-vec3(-22.8,-20,16.6),4.8,1.7),WHITE,.05);A(ell(g,vec3(4.8,5.2,4.)),SKIN1,.12);for(float j=0.;j<2.;j++)A(cap(g,vec3(-1.6+j*3.4,3.,1.),vec3(-2.4+j*4.6,12.4,1.),1.7),SKIN1,.18-.04*j);for(float j=0.;j<2.;j++)A(cap(g,vec3(3.6-j*3.,.4,3.),vec3(1.-j*3.,-1.6,4.),1.6),SKIN1,.08);}
  else if(P[6]>1.5){ // a hand flat on his front, where the breath went
    vec3 g=p-vec3(3,-29,20);A(cap(p,vec3(25,-46,8),vec3(9,-31,18),6.),MOSS,.02+.1*sin(p.x*1.5));A(ell(g,vec3(5.6,4.6,3.4)),SKIN1,.12);for(float j=0.;j<4.;j++)A(cap(g,vec3(-2.,3.-j*2.2,1.6),vec3(-8.6+abs(j-1.5),4.4-j*2.6,.6),1.4),SKIN1,.16);}
}
#endif
