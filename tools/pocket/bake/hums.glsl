// Film 3, The way home (DP-18b): the operatory by night, Dr. Linwood in the chair, everybody who's waiting behind a magazine, and the mitten. After finale.glsl, linwood.glsl or cast.glsl, whichever it borrows from:
// theirs is called `under` there, by the job
#undef model
#ifdef OPER
/* the operatory: the window on the harbor at x -150 (left out), the door to the waiting room at x 150, open a crack (what's behind it is put there), and the light over the chair at x -8 */
void model(vec3 p){
  {vec2 g=floor(vec2(p.x+600.,p.z+80.)/17.);float k=mod(g.x+g.y,2.);A(max(p.y,max(p.z-46.,-p.z-47.)),k<1.?CREAM:TILEB,(k<1.?-.16:-.04)+((mod(p.x+600.,17.)<1.||mod(p.z+80.,17.)<1.)?-.18:0.));}
  float door=max(abs(p.x-150.)-16.,p.y-78.),win=max(abs(p.x+150.)-27.,abs(p.y-84.)-25.),hole=min(door,win);
  {float w=p.z+46.;bool t=p.y<44.;float st=mod(p.x+400.,22.);A(max(max(w,-p.z-50.),-hole),t?TILE:WALLB,t?((mod(p.x+600.,11.)<1.||mod(p.y,11.)<1.)?-.22:.04):-.04+(st<1.2?.14:0.)+(length((vec2(st-11.6,mod(p.y,22.)-11.))/vec2(1.6,2.2))<1.?.24:0.));
   for(float s=0.;s<2.;s++){float a=s<1.?-250.:171.,b=s<1.?129.:250.;rb(p,vec3(a,43,-46),vec3(b,47,-42.4),.6,WOOD,.1);rb(p,vec3(a,0,-46),vec3(b,6,-43),.6,WOOD,.04);}rb(p,vec3(-250,138,-46),vec3(250,150,-38),1.,WOODD,.05+grain(p.xy));}
  // the door, on its way to: it's hung on the right, and it comes this way
  A(max(frame(p-vec3(150,39,-43),vec2(16.,39.),4.6,3.),-p.y),WOOD,.12+grain(p.yx));{vec3 q=p-vec3(166,0,-42);q.xz=rot(1.02)*q.xz;q.x+=15.6;A(rbox(q-vec3(0,38.6,0),vec3(15.6,38.2,1.5),.5),TEAL,.02+grain(q.yx)*.6+(abs(abs(q.x)-11.)<.7||abs(abs(q.y-38.)-32.)<.7||abs(q.y-34.)<.7?-.24:0.));A(sph(q-vec3(-12.4,36,3.),2.2),BRASS,.25);}
  // the window, with a blind half down
  {vec3 w=p-vec3(-150,84,-43);A(frame(w,vec2(27,25),4.4,3.),WOOD,.12);rb(w,vec3(-33,-31,-3),vec3(33,-28,8),.8,WOOD,.2);rb(w,vec3(-.9,-25,-2),vec3(.9,25,1),.3,WOOD,.05);rb(w,vec3(-27,0,-2),vec3(27,2,1),.3,WOOD,.05);A(max(rbox(w-vec3(0,18,1),vec3(26.4,8.,.8),.2),-1e3),CREAM,-.08+(mod(w.y,3.4)<.9?-.24:0.));A(cap(w,vec3(20,10,2.4),vec3(20,-2,2.4),.45),CREAM);A(sph(w-vec3(20,-3.4,2.4),1.3),CORAL,.1);}
  // cupboards along the wall, a sink, and what stands on them
  {vec3 d=p-vec3(-76,0,-30);rb(d,vec3(-40,32,-14),vec3(40,36,12),.8,STONE,.16);rb(d,vec3(-38,3,-14),vec3(38,33,9),.8,TEAL,-.06);for(float i=0.;i<4.;i++){vec3 c=d-vec3(-28.5+i*19.,18.,9.4);A(max(rbox(c,vec3(8.4,12.6,.9),.4),-rbox(c-vec3(0,0,1.),vec3(6.,10.,.8),.3)),TEAL,.1);A(sph(c-vec3(mod(i,2.)<1.?6.6:-6.6,1.,1.8),1.1),BRASS,.3);}
   A(max(ell(d-vec3(22,36.4,0),vec3(12,3.,8.)),-ell(d-vec3(22,38.,0),vec3(10.4,3.6,6.8))),WHITE,.05);A(min(cap(d,vec3(22,36,-9),vec3(22,48,-9),1.2),min(cap(d,vec3(22,48,-9),vec3(22,49.4,-3),1.1),cap(d,vec3(22,49.4,-3),vec3(22,46.6,-1.4),1.)))-.2,STEEL,.2);
   for(float i=0.;i<3.;i++){vec3 c=d-vec3(-32.+i*11.,36,-2.-3.*mod(i,2.));A(cylY(c-vec3(0,5.4,0),4.,5.2)-.3,GLASS,.1+(c.y<5.+i?.0:.2));A(cylY(c-vec3(0,11.6,0),4.2,1.),i==1.?CORAL:BRASS,.15);if(i<1.)for(float j=0.;j<3.;j++)A(cap(c,vec3(-2.+j*2.,4,2.6),vec3(-3.+j*3.,17.+j,2.),.8),j==1.?CORAL:TEAL,.1);}
   {vec3 c=d-vec3(0,72,-12);rb(c,vec3(-38,-1,-3),vec3(38,1.6,8),.6,WOOD,.14);for(float i=0.;i<9.;i++){float h=9.+5.*h11(i+3.);float k=mod(i,4.);rb(c,vec3(-34.+i*5.,1.6,-1),vec3(-29.6+i*5.,1.6+h,6),.5,k<1.?CORAL:k<2.?LILAC:k<3.?MOSS:LEATHER,.02+(abs(c.y-h+1.)<.6?.2:0.));}toothy(c-vec3(24,10.6,2),1.,ENAMEL,.1);}}
  // on the wall by the door, a light box with nobody's teeth in it, turned off; and a chart of all thirty-two
  {vec3 c=p-vec3(88,92,-43);A(rbox(c,vec3(27,17,2.),.8),STEEL,-.02);A(rbox(c-vec3(0,0,1.),vec3(24,14,1.4),.4),PAPER,-.02);for(float s=-1.;s<2.;s+=2.)for(float i=0.;i<9.;i++){float a=(i-4.)*.3;vec2 q=c.xy-vec2(sin(a)*18.,s*(10.4-cos(a)*6.4+1.));A(max(length(q/vec2(2.1,2.5))-1.,abs(c.z-2.2)-.5)*.9,i==6.&&s<0.?CORAL:WHITE,i==6.&&s<0.?.1:-.12);}}
  // the light, on its long arm from the ceiling
  A(cylY(p-vec3(38,137,-8),8.,2.),STEEL,.1);A(cap(p,vec3(38,136,-8),vec3(38,122,-8),1.8),STEEL,.15);A(cap(p,vec3(38,122,-8),vec3(8,126,-4),1.5),CREAM,.1);A(cap(p,vec3(8,126,-4),vec3(-6,112,-2),1.5),CREAM,.1);A(sph(p-vec3(38,122,-8),2.8),STEEL,.2);A(sph(p-vec3(8,126,-4),2.6),STEEL,.2);
  {vec3 c=p-vec3(-10,107,-1);c.xy=rot(-.42)*c.xy;A(max(ell(c,vec3(17,8.,11)),-c.y-1.),CREAM,.12);A(max(ell(c,vec3(17.6,8.6,11.6)),abs(c.y+.6)-1.1),TEAL,.05);A(ell(c-vec3(0,-1.4,0),vec3(13.,2.4,8.6)),AMBERG,.4,1.);A(cap(c,vec3(16,-1,3),vec3(22,-4,5),1.),STEEL,.1);}
  // his stool, out of the way, and the tray
  {vec3 c=p-vec3(-122,0,8);A(cylY(c-vec3(0,24,0),10.,2.)-.8,CORAL,.1);A(cap(c,vec3(0,6,0),vec3(0,23,0),1.8),STEEL,.15);for(float i=0.;i<5.;i++){float a=i*1.257+.4;A(cap(c,vec3(0,6,0),vec3(cos(a)*10.,3,sin(a)*8.),1.1),STEEL,.05);A(sph(c-vec3(cos(a)*10.,1.6,sin(a)*8.),1.6),INK,.2);}}
  {vec3 c=p-vec3(212,0,-20);A(cone(c,vec3(0,2,0),vec3(0,15,0),7.,9.),CORAL,.0);for(float i=0.;i<9.;i++){float a=i*2.4,l=16.+9.*h11(i);vec3 e=vec3(cos(a)*l*.6,17.+l,sin(a)*l*.4);A(cone(c,vec3(0,14,0),e,1.,.6),LEAF,-.1);A(ell(c-e,vec3(4.,8.,3.)),LEAF,.12*sin(i*3.));}}
  if(abs(p.x)>236.)R.x=max(R.x,abs(p.x)-236.);
}
#endif
#ifdef RECL
/* Dr. Linwood, the other way around in it: head to the left, feet to the right, and a paper bib. P: 6 mouth, 7 brows, 8 eyes shut, 10 nod (as in FOLK), 0 how far up the back is (radians from flat), 1 how far round to us he's looking, 2 1: a finger put out, to the right */
void model(vec3 p){
  float a=P[0];vec2 U=vec2(-cos(a),sin(a)),F=vec2(sin(a),cos(a)),q=p.xy-vec2(6,31);vec3 b=vec3(-p.z,dot(q,U)+21.,dot(q,F));
  // the chair: a foot, a pillar, the seat, the back, the leg rest, and an arm on the far side
  A(rbox(p-vec3(4,2.,0),vec3(25,2.4,13),1.6),STEEL,.02);A(max(cone(p,vec3(6,3,0),vec3(6,18,0),9.,6.),2.-p.y),CREAM,.02);A(rbox(p-vec3(8,20.,0),vec3(17,4.,11),2.6),CREAM,.1);
  A(rbox(p-vec3(12,24.6,0),vec3(19,3.4,12.4),3.),TEAL,.06);A(rbox(b-vec3(0,40,-11.4),vec3(12.4-max(0.,b.y-50.)*.2,27,3.6),3.4),TEAL,.02+(abs(b.y-30.)<.7||abs(b.y-46.)<.7?-.24:0.));A(rbox(b-vec3(0,40,-15.4),vec3(10.,24,1.6),1.),CREAM,-.06);A(rbox(b-vec3(0,60,-9.6),vec3(7.6,6.4,3.),2.6),TEAL,.14);
  {vec3 l=p-vec3(43,22.,0);l.xy=rot(.2)*l.xy;A(rbox(l,vec3(17,3.,11.4),2.8),TEAL,.04);A(rbox(l-vec3(16,2.4,0),vec3(2.,4.,10.),1.6),CREAM,.05);}
  A(cap(p,vec3(-4,36,-14),vec3(20,36,-14),2.4),TEAL,.12);A(cap(p,vec3(8,24,-14),vec3(8,36,-14),1.6),STEEL);
  // legs, and his slippers: he forgot
  for(float s=-1.;s<2.;s+=2.){vec3 h=vec3(8,31.,s*4.4),k=vec3(30,33.6+s*.6,s*5.),f=vec3(53,27.4,s*5.2);A(min(cone(p,h,k,4.9,4.2),cone(p,k,f,4.2,3.2)),ASPH,.06+(s>0.?.04:-.08));vec3 g=p-f-vec3(3.4,3.,0);g.xy=rot(-1.15)*g.xy;A(ell(g,vec3(6.4,3.2,3.7)),RUG,.12);A(ell(g-vec3(-4.6,2.,0),vec3(2.4,2.2,2.6)),CREAM,.1);A(cap(p,f-vec3(4.,-.4,0),f-vec3(1.,-.6,0),3.5),CREAM,-.05);}
  // him: what FOLK's 0 has on, lying in it
  float d=max(cone(b,vec3(0,22,0),vec3(0,43,0),9.2,7.6),19.-b.y);d=min(d,cap(b,vec3(-5.,43.4,0),vec3(5.,43.4,0),5.2));A(d*.9,MOSS,.02+.09*sin(b.y*2.1));A(max(d-.5,max(abs(b.x)-max(0.,(b.y-32.)*.36),-b.z)),CREAM,.06);
  // the bib: paper, with a blue back that shows at the edge, and a chain round his neck to hold it up
  {float w=max(abs(b.x+.6)-7.6,max(abs(b.y-34.6)-8.6,-b.z));A(max(d-1.5,w),PAPER,.16+(abs(mod(b.y,3.4)-1.7)<.45?-.12:0.));A(max(d-1.2,w-.9),CLOTH2,.2);for(float s=-1.;s<2.;s+=2.){A(cap(b,vec3(s*6.6,42.6,7.6),vec3(s*6.8,48.6,1.6),.6),STEEL,.3);A(rbox(b-vec3(s*6.4,42.,8.8),vec3(1.4,1.8,.8),.4),STEEL,.35);}}
  if(P[2]>.5){vec3 h0=vec3(-13.,32.,21.);arm(b,vec3(-7.6,42.4,.6),h0,-1.,MOSS,46.,3.2);A(cap(b,h0+vec3(0,-1.,1.),h0+vec3(.6,-5.4,6.4),1.35),SKIN1,.2);arm(b,vec3(7.6,42.4,.6),vec3(2.4,26.,11.),1.,MOSS,46.,3.2);}
  else{arm(b,vec3(7.6,42.4,.6),vec3(3.,27.4,11.4),1.,MOSS,46.,3.2);arm(b,vec3(-7.6,42.4,.6),vec3(-3.,25.4,11.8),-1.,MOSS,46.,3.2);for(float i=0.;i<3.;i++)A(cap(b,vec3(-4.6,26.6-i*1.7,13.6),vec3(2.6,27.6-i*1.7,13.8),1.),SKIN1,.2);}
  A(cone(b,vec3(0,44,0),vec3(0,50,1),4.4,4.),SKIN1,-.12);vec3 h=b-vec3(0,57.5,1.4);h.xz=rot(-P[1])*h.xz;head(h);
}
#endif
#ifdef READER
/* one of the eight, waiting: cast.glsl's face, on a waiting-room chair, over the top of a magazine that isn't being read. P[10]: how tall they sit; P[11]: which magazine; P[12]: 1, it's upside down */
void model(vec3 p){
  float s=.44,hy=P[10];under((p-vec3(0,hy,-3))/s);R.x*=s;if(p.y<hy-22.)R=vec4(1e5,0,0,0);
  float tr=P[11]<1.?ASPH:P[11]<2.?BRICK:P[11]<3.?ASPH:P[11]<4.?LEATHER:P[11]<5.?MOSS:P[11]<6.?LEATHER:P[11]<7.?CLOTH2:STEEL,small=step(6.5,P[11]);
  // the chair
  A(rbox(p-vec3(0,18.4,-1),vec3(13,2.2,11),1.6),CORAL,.0);A(rbox(p-vec3(0,34,-13),vec3(12.6,13,1.8),1.4),CORAL,-.08);for(float i=-1.;i<2.;i+=2.){A(cap(p,vec3(i*11.,17,8),vec3(i*11.6,0,9),1.2),WOODD,.1);A(cap(p,vec3(i*11.,42,-13),vec3(i*11.6,0,-13),1.3),WOODD,.0);}
  // a lap, two knees, and shoes that don't all reach the floor
  A(rbox(p-vec3(0,24.6,-1.),vec3(10.4-small*2.,5.4,7.),4.),tr,-.06);for(float i=-1.;i<2.;i+=2.){vec3 k=vec3(i*5.2,23.6,12.-small*3.),f=vec3(i*5.6,3.+small*8.,13.+small*1.);A(min(cone(p,vec3(i*4.8,23,-2),k,4.8,4.2),cone(p,k,f,4.1,3.)),tr,.06);A(max(ell(p-f-vec3(0,-1.2,2.4),vec3(3.7,3.,5.8)),-(p.y-f.y+3.)),small>.5?TEAL:P[11]==2.||P[11]==4.?PINE:WOODD,.06);}
  // the magazine, both hands on it
  vec3 m=p-vec3(0,hy-10.6,17.);float up=P[12]>.5?-1.:1.;m.yz=rot(-.16)*m.yz;float k=mod(P[11],4.),c=k<1.?CLOTH2:k<2.?AMBERG:k<3.?LILAC:PINE;
  for(float i=-1.;i<2.;i+=2.){vec3 g=m-vec3(i*6.6,0,-.6);g.xz=rot(i*.22)*g.xz;vec2 u=g.xy*up;float b=-.34;float M=c;if(abs(u.y-6.8)<1.8&&abs(u.x)<5.){M=WHITE;b=(mod(u.x+20.,2.6)<.7?-.3:.1);}else if(i*up>0.){if(length((u-vec2(0,-1.6))/vec2(4.2,5.))<1.){M=k==1.?CORAL:CREAM;b=.1;}}else if(u.y<3.&&abs(u.x)<4.6&&mod(u.y+30.,2.6)<1.){M=WHITE;b=-.1;}A(rbox(g,vec3(6.8,9.6,.7),.3),M,b);A(rbox(g-vec3(0,0,-.8),vec3(6.5,9.2,.5),.2),PAPER,.05);A(ell(m-vec3(i*13.,-3.6,1.),vec3(2.1,3.6,2.2)),P[13],.14);}
}
#endif
#ifdef PALM
/* close up: Timmy's mitten, held out, with Sweet standing in it, and Dr. Linwood's hand. P: 0 breath, 1 mouth, 2 and 3 look, 4 eyes shut, 5 and 6 arms, 7 lean, 8 the finger: 0 none, 1 down on the edge, 2 held; 9 how far round Sweet has turned */
void model(vec3 p0){
  // the mitten: a palm like a shallow dish, four fingers' worth of knitting to the left, a thumb, and a striped cuff going off to the right
  {vec3 p=p0-vec3(2,-31,0);float rib=.13*sin(p.x*.72+p.z*.3)*sin(p.y*.9);float d=ell(p,vec3(52,17.,33));d=smin(d,ell(p-vec3(-30,1.,2),vec3(28,14.,29)),8.);d=smax(d,-ell(p-vec3(-8,19.,2),vec3(37,16.5,25)),5.);d=smin(d,cone(p,vec3(26,3,20),vec3(10,17,30),10.,8.),6.);A(d*.75,TEAL,.02+rib);
   float cf=cone(p,vec3(44,-5,-2),vec3(204,-49,-12),17.,25.);A(cf,mod(floor((p.x+60.)/7.),2.)<1.?CREAM:TEAL,.02+.12*sin(atan(p.y+10.,p.z)*18.));A(torX(p-vec3(47,-6,-2),17.4,3.6),CREAM,.1+.12*sin(atan(p.y+6.,p.z)*20.));}
  // Sweet
  {float s=.72;vec3 p=p0-vec3(-6,-26,2);p.x-=P[7]*.012*p.y*p.y;p.xz=rot(P[9])*p.xz;p/=s;vec4 was=R;R=vec4(1e5,0,0,0);sweet(p,P[0],P[1],vec2(P[2],P[3]),P[4],P[5],P[6]);R.x*=s;if(was.x<R.x)R=was;}
  // the finger: old, clean, and as careful as he knows how to be
  if(P[8]>.5){vec3 t=P[8]<1.5?vec3(-50,-18,12):vec3(-31,-6,17),k=P[8]<1.5?vec3(-72,3,8):vec3(-58,2,11),r=k+vec3(-26,9,-6);vec3 u=normalize(t-k);float d=min(cone(p0,k,t,6.8,5.2),cone(p0,r,k,8.2,7.));float a0=dot(p0-k,u);A(d,SKIN1,.12-(abs(abs(a0)-1.6)<.6||abs(a0-13.)<.55&&p0.y>t.y?.2:0.));A(ell(p0-t-vec3(-1.6,3.9,1.6),vec3(3.8,1.9,3.2)),PINK,.32);
   A(smin(ell(p0-r-vec3(-12,2,-2),vec3(20,16,13)),cap(p0,k+vec3(-10,-9,7),r+vec3(-4,-10,6),7.),5.),SKIN1,.05);for(float i=0.;i<3.;i++)A(cone(p0,r+vec3(4,-7.-i*6.,4.-i*3.),r+vec3(-9.,-13.-i*5.,6.-i*3.),6.4,6.),SKIN1,.0-i*.06);A(cone(p0,r+vec3(-26,6,-4),r+vec3(-150,74,-20),17.,27.),MOSS,.09*sin(p0.x*1.5+p0.y*.6));A(cone(p0,r+vec3(-25,5.6,-4),r+vec3(-29,7.4,-4),16.,16.6),CREAM,.05);}
}
#endif
#ifdef BENCH
/* the bench with two seats, near enough to see it's been swept */
void model(vec3 p){p/=2.3;seats(p);R.x*=2.3;}
#endif
#ifdef COSY
/* a very small blanket, round whoever brought it: everybody's is another color (CLOTH2, by the page), and every one has a fringe */
void model(vec3 p){float an=atan(p.x,p.z);float u=clamp(p.y/15.,0.,1.);float r=14.6-3.8*u*u;float d=length(p.xz*vec2(1.,1.12))-r;float h=max(p.y-14.2-1.6*cos(an*2.)-1.2*sin(an*5.),1.6-p.y+.7*sin(an*9.));A(max(max(abs(d)-1.1,h),abs(an)-2.7)*.7,CLOTH2,.05+.1*sin(an*11.+u*3.)+(abs(p.y-6.)<1.||abs(p.y-10.)<.6?.3:0.));for(float i=0.;i<15.;i++){float a=(i-7.)*.34;vec3 c=vec3(sin(a)*14.4,2.,cos(a)*12.9);A(cap(p,c,c+vec3(sin(a)*.8,-2.6,cos(a)),.6),CREAM,.05);}
  vec3 k=p-vec3(1.4,14.4,11.);A(sph(k,2.4),CLOTH2,.2);A(cone(k,vec3(0,0,0),vec3(-4.6,-5.,1.),2.,1.6),CLOTH2,.12);A(cone(k,vec3(0,0,0),vec3(4.,-6.,1.),2.,1.5),CLOTH2,.08);}
#endif
