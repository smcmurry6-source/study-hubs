// The practice's other nine rooms, what every room gains at its second and third level, and the ruin each one is before it's bought. Comes after clinic.glsl,
// whose shell and furniture it uses. P[0] is the level, 1 to 3. As there: x runs down to the right, z down to the left, and the doors are in the low front walls.
#define L P[0]
#define NODOOR 600.
void bx(vec3 p,vec3 a,vec3 b,float m,float bi,float e){A(inBox(p,a,b),m,bi,e);} void rb(vec3 p,vec3 a,vec3 b,float r,float m,float bi,float e){A(rbox(p-(a+b)*.5,(b-a)*.5,r),m,bi,e);}
void toothy(vec3 r,float s,float m,float e){vec3 q=r/s;float d=smin(ell(q-vec3(0,6.4,0),vec3(4.6,3.6,3.9)),min(cone(q,vec3(-2.3,5,0),vec3(-2.6,.6,0),2.,.9),cone(q,vec3(2.3,5,0),vec3(2.6,.6,0),2.,.9)),1.6);A(d*s*.85,m,.06,e);}
void sconce(vec3 w,float at){vec3 s=w-vec3(3.2,31,at);A(cylY(s,1.9,2.6),AMBERG,.45,1.);A(cylY(s-vec3(0,-3.4,0),2.3,.7),BRASS,.2);A(cap(s,vec3(0,-3.6,0),vec3(-3,-5.,0),.7),BRASS,.05);}
// what any room gains: lamps on its tall walls, flowers on its low ones, then brass along the floor and lanterns on the front corner
void finer(vec3 q,vec2 full,vec2 gap){
  if(L>1.5){if(full.y>.5&&q.z<9.&&q.y>22.)sconce(q.zyx,49.);if(full.x>.5&&q.x<9.&&q.y>22.)sconce(q,49.);
    for(float k=0.;k<2.;k++){vec3 w=k<1.?q:q.zyx;vec3 b=w-vec3(16,14,C-2.);if(abs(b.x)<12.&&b.y>-3.&&b.y<11.&&abs(b.z)<6.){rb(b,vec3(-9,-.6,-2.4),vec3(9,2.6,2.4),.5,WOODD,.12);for(float i=0.;i<5.;i++){vec3 f=b-vec3(-7.+i*3.5,4.+1.6*h11(i+k*5.),0);A(ell(f+vec3(0,1.4,0),vec3(2.2,1.6,2.2))*.8,LEAF,.02);A(sph(f-vec3(0,.7,0),1.35),mod(i+k,3.)<1.?AMBERG:mod(i+k,3.)<2.?CORAL:LILAC,.2);}}
      // a lantern on each doorpost
      if(gap[int(k)]<100.)for(float e=-1.;e<2.;e+=2.){vec3 l=w-vec3(C-2.2,17,gap[int(k)]+e*12.5);if(length(l)>9.)continue;A(cylY(l-vec3(0,2.4,0),1.7,1.9)-.2,AMBERG,.45,1.);A(cylY(l,2.2,.5),INK,.2);A(cone(l,vec3(0,4.8,0),vec3(0,6.6,0),2.5,.6)*.8,L>2.5?BRASS:INK,.2);}}}
  // brass along the tops of the walls, and a crown at the corner
  if(L>2.5){for(float k=0.;k<2.;k++){vec3 w=k<1.?q:q.zyx;float g=abs(w.z-gap[int(k)])-14.;A(max(inBox(w,vec3(C-5.8,13.6,0),vec3(C+1.2,14.7,C+1.)),-g),BRASS,.12);if(full[int(k)]>.5)bx(w,vec3(-5,47.6,-5),vec3(1.8,49.4,C),BRASS,.12);}
    toothy(q-vec3(C-2.2,14.,C-2.2),.95,BRASS,.12);}}
// a jar, a book left open, a cup of brushes, a tooth to stand on a shelf
void book(vec3 r,float m){A(rbox(r-vec3(-2.,.6,0),vec3(2.1,.5,2.7),.3),PAPER,.12);A(rbox(r-vec3(2.,.6,0),vec3(2.1,.5,2.7),.3),PAPER,.2);A(rbox(r,vec3(4.6,.35,3.1),.2),m,-.05);}
void pile(vec3 r,float n,float s){for(float i=0.;i<n;i++){vec3 b=r-vec3(1.4*(h11(i+s)-.5),1.+i*2.,1.4*(h11(i+s+4.)-.5));float h=h11(i*3.+s);A(rbox(b,vec3(3.6,.9,2.7),.25),h<.25?CORAL:h<.5?TEAL:h<.75?LILAC:BLUEG,b.z>2.?.0:.1);}}
void legs(vec3 t,vec2 s,float h,float m){vec3 k=vec3(abs(t.x)-s.x,t.y-h*.5,abs(t.z)-s.y);A(box(k,vec3(1.,h*.5,1.)),m,-.1);}
void table(vec3 t,vec2 s,float h,float m){A(rbox(t-vec3(0,h,0),vec3(s.x,1.1,s.y),.5),m,.14);legs(t,s-2.,h,m);}
void lampstand(vec3 r,float h,float m){A(cylY(r-vec3(0,.7,0),3.2,.6),BRASS,.1);A(cylY(r-vec3(0,h*.5,0),.7,h*.5),BRASS,.05);A(max(cone(r,vec3(0,h,0),vec3(0,h+6.,0),5.6,3.),-(r.y-h))*.85,m,.4,.8);}
void lowseat(vec3 r,float m){rb(r,vec3(-6,1,-5),vec3(6,6,6),1.6,m,.1);rb(r,vec3(-6.5,1,-7),vec3(6.5,15,-3.),1.8,m,.02);for(float s=-1.;s<2.;s+=2.)A(cap(r,vec3(s*6.4,8,-5),vec3(s*6.4,8,5),1.6),m,.12);}
void pot(vec3 p,float s,float m){A(cone(p,vec3(0,1,0),vec3(0,6,0),2.6,3.8)*.9,m,p.y>5.?.15:.02);for(float i=0.;i<7.;i++){float a=i*2.4+s;float r=2.+4.*h11(i+s);vec3 t=vec3(cos(a)*r,9.+9.*h11(i*2.+s),sin(a)*r);A(cap(p,vec3(0,6,0),t,.55),LEAF,-.2);A(ell(p-t,vec3(2.6,2.,2.6))*.8,LEAF,.1+.2*(h11(i)-.5));}}

#ifdef SURG
void model(vec3 p){vec3 q=p;shell(q,TEAL,TILE,vec2(0,1),vec2(60,54));if(q.y>54.){R.x=min(R.x,q.y-51.);return;}finer(q,vec2(0,1),vec2(60,54));
  // the table, its lamp on an arm from the wall, and what's beeping beside it
  vec3 t=q-vec3(42,0,45);A(cylY(t-vec3(0,1,0),8.,1.)-.4,STEEL,-.05);A(cylY(t-vec3(0,6,0),3.2,5.),STEEL,.05);rb(t,vec3(-21,10.6,-7),vec3(21,13,7),1.,STEEL,.12);rb(t,vec3(-20,12.6,-6.4),vec3(20,15.4,6.4),1.3,WHITE,-.12);rb(t,vec3(-9,13,-7.6),vec3(20.6,16.4,7.6),1.4,TEAL,.02+.08*sin(q.x*.9+q.z*.3));A(rbox(t-vec3(-15.5,16.4,0),vec3(4,1.4,5),1.2),SNOW,.1);
  for(float s=0.;s<(L>2.5?2.:1.);s++){vec3 a=q-vec3(30.+s*24.,0,1);A(cap(a,vec3(0,38,0),vec3(0,42,12),1.),STEEL,.1);A(cap(a,vec3(0,42,12),vec3(1,40,25),1.),STEEL,.15);vec3 l=a-vec3(1,37.6,27);l.yz=rot(-.55)*l.yz;A(cylY(l,8.6,1.3)-.5,WHITE,-.1);for(float i=0.;i<5.;i++){float b=i*1.257;A(sph(l-vec3(cos(b)*4.8,-1.4,sin(b)*4.8),1.9),AMBERG,.5,1.);}A(cylY(l-vec3(0,1.9,0),2.2,.8),STEEL,.1);}
  vec3 m=q-vec3(68,0,36);A(cylY(m-vec3(0,.8,0),4.6,.6)-.3,STEEL);A(cylY(m-vec3(0,12,0),.9,12.),STEEL);rb(m,vec3(-7.6,20,-1.6),vec3(7.6,31,1.6),.8,INK,.12);{vec2 u=m.xy-vec2(0,25.5);float w=u.x+7.;float h=abs(w-6.)<1.4?3.6*(1.-abs(w-6.)/1.4):abs(w-8.4)<1.?-2.*(1.-abs(w-8.4)):0.;A(inBox(m,vec3(-6.6,21,0),vec3(6.6,30,2.)),BLUEG,abs(u.y-h)<.75?.7:-.3,abs(u.y-h)<.75?1.:.2);}
  // a scrub sink and glass cabinets along the wall
  counter(q-vec3(4,0,1),30.,15.,CLOTH2);vec3 k=q-vec3(13,15.5,7);A(max(rbox(k-vec3(0,-.6,0),vec3(6,1.4,4),1.),-rbox(k-vec3(0,1.,0),vec3(4.6,1.6,2.8),1.)),STEEL,.15);A(min(cap(k,vec3(0,0,-4.4),vec3(0,6,-4.4),.7),cap(k,vec3(0,6,-4.4),vec3(0,5.4,-.6),.7)),STEEL,.3);A(cylY(q-vec3(26,17.4,6),1.6,2.),LEAF,.15);A(cylY(q-vec3(30,17.,8),1.3,1.6),CORAL,.15);
  vec3 g=q-vec3(68,0,1);rb(g,vec3(-11,0,0),vec3(11,36,8),.8,WHITE,-.12);for(float i=0.;i<3.;i++){bx(g,vec3(-9.4,13.+i*7.4,4),vec3(9.4,19.4+i*7.4,8.6),BLUEG,-.2,0.);for(float j=0.;j<5.;j++){float h=h11(j+i*7.);A(cylY(g-vec3(-7.6+j*3.8,15.+i*7.4,8.2),1.2,1.4+h),h<.3?CORAL:h<.6?LEAF:h<.8?AMBERG:WHITE,.15,.12);}}bx(g,vec3(-9.4,2,4),vec3(-.6,11,8.6),TEAL,.05);bx(g,vec3(.6,2,4),vec3(9.4,11,8.6),TEAL,.05);
  // a tray of instruments
  vec3 y=q-vec3(L>2.5?vec3(27,0,70):vec3(18,0,62));A(cylY(y-vec3(0,.7,0),4.4,.5)-.3,STEEL);A(cap(y,vec3(0,0,0),vec3(0,15,0),.9),STEEL);rb(y,vec3(-9,15,-5.5),vec3(9,16.6,5.5),.5,STEEL,.2);for(float i=0.;i<5.;i++)A(cap(y,vec3(-6.4+i*3.2,17.2,-3.4),vec3(-6.4+i*3.2,17.2,3.2),.6),mod(i,3.)<1.?CORAL:mod(i,3.)<2.?WHITE:TEAL,.2);
  stool(q-vec3(26,0,26),CORAL);
  if(L>1.5){vec3 r=q-vec3(12,0,34);A(cylY(r-vec3(0,1,0),5.6,.8)-.4,STEEL,0.);A(cap(r,vec3(0,0,0),vec3(0,30,0),1.4),WHITE,-.05);A(cap(r,vec3(0,30,0),vec3(13,33,3),1.2),WHITE,-.02);rb(r,vec3(10,25,-1),vec3(17,33,6),1.4,WHITE,.05);A(cylY(r-vec3(13.4,23,2.6),2.,2.4),INK,.1);A(cap(r,vec3(12,31,6),vec3(12,33,9.6),1.1),INK,.15);A(cap(r,vec3(15,31,6),vec3(15,33,9.6),1.1),INK,.15);frame(q,46.,26.,4.6,8.,LEAF);}
  // the charm it keeps for the next night, under glass
  if(L>2.5){vec3 c=q-vec3(12,0,64);A(cylY(c-vec3(0,1,0),6.,1.)-.3,BRASS,.05);rb(c,vec3(-4,1,-4),vec3(4,15,4),.8,CREAM,.08);A(cylY(c-vec3(0,15.8,0),5.,.8),BRASS,.2);for(float i=0.;i<4.;i++){float b=i*1.571+.785;A(cap(c,vec3(cos(b)*4.2,16,sin(b)*4.2),vec3(cos(b)*2.6,26,sin(b)*2.6),.4),GLASS,.4,.3);}A(torY(c-vec3(0,26,0),2.8,.5),BRASS,.3);vec3 h=c-vec3(0,21.,0);h.xz=rot(-.785)*h.xz;h.x=abs(h.x);A((length(vec3(h.x-1.2,h.y-.7,h.z*1.3))-1.9)*.8,CORAL,.4,1.);A(cone(h,vec3(.8,.4,0),vec3(0,-2.6,0),1.9,.3)*.8,CORAL,.35,1.);}}
#endif

#ifdef LIBR
void model(vec3 p){vec3 q=p;shell(q,WALLW,FLOORW,vec2(0,1),vec2(NODOOR,54));if(q.y>58.){R.x=min(R.x,q.y-55.);return;}finer(q,vec2(0,1),vec2(NODOOR,54));
  shelf(q,vec3(4,0,1),27.,4.,1.,2.);winn(q,43.,20.,7.,17.);
  if(L>1.5)shelf(q,vec3(56,0,1),24.,4.,1.,5.);else{pile(q-vec3(60,0,8),4.,1.);pile(q-vec3(68,0,10),6.,8.);pile(q-vec3(76,0,7),3.,5.);}
  if(L>1.5){vec3 a=q-vec3(63,0,10);for(float s=0.;s<2.;s++)A(cap(a,vec3(s*7.,0,7),vec3(s*7.,36,0),.9),WOOD,.16);for(float i=1.;i<7.;i++)A(cap(a,vec3(0,i*5.4,7.-i*1.05),vec3(7,i*5.4,7.-i*1.05),.8),WOOD,.22);}
  // the window seat, a reading table under a green lamp, and a deep chair by it
  rb(q,vec3(33,0,1),vec3(54,8,12),1.,WOOD,.05);rb(q,vec3(33.6,7.6,2),vec3(53.4,10.4,11.6),1.3,CORAL,.12);A(rbox(q-vec3(37,13,5),vec3(3,3,1.6),1.2),AMBERG,.0);
  rug(q,vec3(40,0,50),vec2(27,19),RUG);vec3 t=q-vec3(34,0,46);table(t,vec2(17,9),12.,WOOD);book(t-vec3(-5,13.2,2),TEAL);book(t-vec3(9.4,13.2,-2.6),CORAL);pile(t-vec3(-12,13,-4),3.,4.);A(cylY(t-vec3(2.4,13.6,-4),2.2,.6),BRASS,.1);A(cap(t,vec3(2.4,14,-4),vec3(2.4,20,-4),.7),BRASS,.1);A(max(cap(t,vec3(-1.,20.6,-3.6),vec3(5.8,20.6,-3.6),2.6),-(t.y-19.8)),LEAF,.4,.9);A(cylY(t-vec3(14,14.6,4),1.5,1.5),WHITE,-.05);
  {vec3 a=q-vec3(68,0,48);a.xz=vec2(a.z,-a.x);lowseat(a,TEAL);}stool(q-vec3(26,0,64),WOOD);
  // the globe
  vec3 g=q-vec3(12,0,34);legs(g,vec2(3.4),9.,WOODD);A(torY(g-vec3(0,12,0),7.4,.8),WOOD,.2);float n=n3(g*.42+3.);A(sph(g-vec3(0,14,0),6.3),n>.56?LEAF:BLUEG,n>.56?.05:.12);A(cap(g,vec3(0,7.4,0),vec3(0,21.4,0),.6),BRASS,.2);
  pot(q-vec3(9,0,72),3.,CORAL);
  if(L>1.5)lampstand(q-vec3(72,0,66),24.,AMBERG);
  // the planets, going round their own lamp, and a telescope for the harbor
  if(L>2.5){vec3 o=q-vec3(41,40,44);A(sph(o,3.4),AMBERG,.5,1.);A(cap(o,vec3(0,3,0),vec3(0,13,0),.45),BRASS,.1);for(float i=0.;i<3.;i++){float r=8.+i*4.6,b=i*2.2+.6;vec3 k=o;k.xy=rot(.16*(i-1.))*k.xy;A(torY(k,r,.42)*.9,BRASS,.25);A(sph(k-vec3(cos(b)*r,0,sin(b)*r),1.7+.5*i),i<1.?CORAL:i<2.?TEAL:LILAC,.2);}
    vec3 e=q-vec3(16,0,62);for(float i=0.;i<3.;i++){float b=i*2.094+.5;A(cap(e,vec3(0,17,0),vec3(cos(b)*6.,0,sin(b)*6.),.8),WOODD,.1);}A(cap(e,vec3(-6,15,4),vec3(5,24,-6),1.9),BRASS,.1);A(cap(e,vec3(4,23,-5),vec3(8,26.4,-8.6),2.7),BRASS,.2);}}
#endif

#ifdef HYGI
void model(vec3 p){vec3 q=p;shell(q,WALLR,TILE,vec2(0,0),vec2(54,54));if(q.y>54.){R.x=min(R.x,q.y-51.);return;}finer(q,vec2(0,0),vec2(54,54));
  rug(q,vec3(42,0,45),vec2(27,17),CAPT);chairD(q-vec3(43,0,44),CORAL);stool(q-vec3(24,0,62),TEAL);
  counter(q-vec3(4,0,1),42.,15.,WHITE);vec3 k=q-vec3(16,15.5,7);A(max(rbox(k-vec3(0,-.6,0),vec3(6,1.4,4),1.),-rbox(k-vec3(0,1.,0),vec3(4.6,1.6,2.8),1.)),STEEL,.15);A(min(cap(k,vec3(0,0,-4.4),vec3(0,6,-4.4),.7),cap(k,vec3(0,6,-4.4),vec3(0,5.4,-.6),.7)),STEEL,.3);
  // brushes in a cup, folded towels
  A(cylY(q-vec3(29,17.8,6),2.,2.4),BLUEG,.1);for(float i=0.;i<4.;i++){vec3 a=vec3(29,18,6),b=vec3(26.4+i*1.8,26.,5.+mod(i,2.)*2.);A(cap(q,a,b,.55),mod(i,3.)<1.?CORAL:mod(i,3.)<2.?LEAF:AMBERG,.2);A(rbox(q-b-vec3(0,1,.8),vec3(.8,1.6,1.),.3),SNOW,.15);}for(float i=0.;i<3.;i++)rb(q,vec3(35,16.+i*2.2,3),vec3(43,18.+i*2.2,10),.9,i<1.?TEAL:i<2.?CREAM:CORAL,.08);
  // a tooth as tall as you are, and the brush for showing how
  {vec3 g=q-vec3(68,0,12);rb(g,vec3(-9,0,-8),vec3(9,4,8),1.,WOOD,.12);toothy(g-vec3(0,4,0),2.,ENAMEL,0.);A(cap(g,vec3(-10,8,8),vec3(9,29,5),1.4),CORAL,.12);A(rbox(g-vec3(8,31,3.2),vec3(4.6,2.,2.),.8),SNOW,.18);}
  // the polisher, on its stand
  vec3 s=q-vec3(12,0,42);A(cylY(s-vec3(0,.8,0),5.,.7)-.4,STEEL);rb(s,vec3(-4,1,-4),vec3(4,20,4),1.4,L>2.5?BRASS:WHITE,L>2.5?.15:-.08);A(rbox(s-vec3(0,21,0),vec3(5.2,1.4,5.2),1.),L>2.5?BRASS:TEAL,.2);A(cylZ(s-vec3(0,14,4.4),2.2,.6),L>2.5?AMBERG:LEAF,.4,.9);A(cap(s,vec3(5,20,2),vec3(9,14,6),.7),INK,.2);A(cap(s,vec3(9,14,6),vec3(5,9,7),.7),INK,.2);
  if(L<1.5)pot(q-vec3(9,0,72),5.,TEAL);
  // fish, for looking at with your mouth open
  if(L>1.5){vec3 f=q-vec3(8,0,70);f.xz=vec2(-f.z,f.x)*vec2(-1.,1.);vec3 a=q-vec3(9,0,66);rb(a,vec3(-6,0,-11),vec3(6,9,11),.8,WOODD,.05);rb(a,vec3(-5.4,9,-10.4),vec3(5.4,22,10.4),.8,BLUEG,.1+.12*n3(q*.4),.55);bx(a,vec3(-6,21.6,-11),vec3(6,23.4,11),WOODD,.15);for(float i=0.;i<4.;i++){vec3 c=a-vec3(5.6,12.+i*2.4,-7.+mod(i*5.3,14.));A(ell(c,vec3(.8,1.2,1.9))*.7,mod(i,2.)<1.?CORAL:AMBERG,.35,.7);}for(float i=0.;i<4.;i++)A(cap(a,vec3(5.6,9.4,-8.+i*5.),vec3(5.7,13.+2.*h11(i),-7.6+i*5.),.6),LEAF,.2,.4);screen(q-vec3(9,15.5,6)+vec3(0,0,1),LILAC);}
  if(L>2.5){for(float i=0.;i<9.;i++){vec3 b=q-vec3(16.+4.*h11(i)+i*5.2,27.+i*1.9+6.*h11(i+5.),40.+14.*h11(i+2.)-i*2.);float t=1.+1.3*h11(i+8.);A(sph(b,t),GLASS,.35,.25);}vec3 m=q-vec3(73,0,36);A(cylY(m-vec3(0,.8,0),5.,.8),BRASS,.1);A(cap(m,vec3(0,0,0),vec3(0,12,0),1.),BRASS,.1);vec3 u=m-vec3(0,22,0);u.xz=rot(-.785)*u.xz;A(cylZ(u,9.,.9)-.4,BRASS,.2);A(cylZ(u-vec3(0,0,1.),7.6,.6),GLASS,.1+.35*step(fract((u.x-u.y)*.07),.28),.15);}}
#endif

#ifdef OPR2
void model(vec3 p){vec3 q=p;shell(q,WALLB,FLOORW,vec2(0,0),vec2(54,54));if(q.y>54.){R.x=min(R.x,q.y-51.);return;}finer(q,vec2(0,0),vec2(54,54));
  rug(q,vec3(42,0,45),vec2(28,18),CLOTH2);chairD(q-vec3(43,0,44),L>2.5?AMBERG:LILAC);stool(q-vec3(24,0,62),BLUEG);
  counter(q-vec3(4,0,1),50.,15.,WOOD);screen(q-vec3(14,15.5,7),BLUEG);for(float i=0.;i<3.;i++)rb(q,vec3(26.+i*8.,15.6,3),vec3(32.+i*8.,19.+i,9),.5,i<1.?TEAL:i<2.?PAPER:CORAL,.1);A(cylY(q-vec3(51,17.6,6),1.4,2.),AMBERG,.1);
  // a tower of drawers, one a little open
  vec3 d=q-vec3(70,0,9);rb(d,vec3(-8,0,-7),vec3(8,26,6),.8,WHITE,-.1);for(float i=0.;i<4.;i++){float o=i==2.?3.:0.;rb(d,vec3(-6.8,2.+i*6.,4),vec3(6.8,7.2+i*6.,7.+o),.5,i<1.?LILAC:BLUEG,.08);A(sph(d-vec3(0,4.6+i*6.,7.6+o),.9),BRASS,.3);}toothy(d-vec3(-1,26,0),.8,ENAMEL,0.);
  pot(q-vec3(9,0,72),2.,LILAC);pot(q-vec3(9,0,36),7.,TEAL);
  if(L>1.5){vec3 t=q-vec3(70,0,36);A(cylY(t-vec3(0,.8,0),4.8,.7)-.3,STEEL);A(cap(t,vec3(0,0,0),vec3(0,24,0),1.),STEEL);rb(t,vec3(-7,12,-4),vec3(7,14,4),.6,STEEL,.15);for(float i=0.;i<4.;i++){vec3 c=t-vec3(-5.+i*3.4,18,4.4);A(cap(c,vec3(0,-2,0),vec3(0,3.6,0),.8),mod(i,2.)<1.?TEAL:CORAL,.2);}rb(t,vec3(-7,21,-1),vec3(7,29,1.4),.7,INK,.1);A(inBox(t,vec3(-6,22,0),vec3(6,28,2.)),LEAF,.25+.4*step(abs(t.y-25.-1.6*sin(t.x*1.3)),.7),.7);}
  // a tooth that's a lamp, big enough to see from the street
  if(L>2.5){vec3 g=q-vec3(12,0,54);rb(g,vec3(-6,0,-6),vec3(6,5,6),1.,BRASS,.1);toothy(g-vec3(0,5,0),1.7,AMBERG,.8);}}
#endif

#ifdef DLAB
void arch(vec3 r,float s,float g){vec3 q=r/s;float a=atan(q.x,q.z),l=length(q.xz);A((max(abs(l-5.)-1.9,abs(q.y-1.2)-1.4)*.8)*s,g,.05);float i=clamp(floor((a+2.2)/.55),0.,7.),b=(i+.5)*.55-2.2;A(rbox(q-vec3(sin(b)*5.,3.6,cos(b)*5.),vec3(1.25,1.5,1.25),.6)*s*.8,ENAMEL,.1);}
void model(vec3 p){vec3 q=p;vec3 z=q.zyx;shell(q,WALLG,TILEB,vec2(0,0),vec2(NODOOR,54));if(q.y>54.){R.x=min(R.x,q.y-51.);return;}finer(q,vec2(0,0),vec2(NODOOR,54));
  // a bench along the back with teeth in the making, and shelves of them
  counter(q-vec3(4,0,1),46.,15.,WOOD);arch(q-vec3(14,15.6,8),1.,PINK);arch(q-vec3(31,15.6,8),1.,STONE);vec3 a=q-vec3(44,15.6,7);A(cylY(a-vec3(0,1,0),4.,1.),BRASS,.1);A(cap(a,vec3(0,0,-3),vec3(0,12,-3),.9),BRASS,.15);A(cap(a,vec3(0,12,-3),vec3(0,11,3),.8),BRASS,.2);A(rbox(a-vec3(0,4,1),vec3(3.4,1.,2.6),.5),PINK,.1);A(rbox(a-vec3(0,8,1),vec3(3.4,1.,2.6),.5),PINK,.2);A(rbox(a-vec3(0,6,1.6),vec3(3.,1.1,2.2),.4),ENAMEL,.15);
  {vec3 s=q-vec3(58,0,1);bx(s,vec3(0,0,0),vec3(22,30,1.5),WOODD,-.1);for(float i=0.;i<4.;i++)bx(s,vec3(0,i*9.,0),vec3(22,i*9.+1.4,9),WOOD,.16);bx(s,vec3(-1.4,0,0),vec3(.4,29,8.6),WOOD,.05);bx(s,vec3(21.6,0,0),vec3(23,29,8.6),WOOD,.05);for(float i=0.;i<3.;i++)for(float j=0.;j<3.;j++){vec3 c=s-vec3(4.+j*7.,1.4+i*9.,5);if(h11(i*3.+j)<.45)arch(c,.52,mod(i+j,2.)<1.?PINK:STONE);else toothy(c,.6,mod(i+j,2.)<1.?ENAMEL:BRASS,0.);}}
  // the worktable, in plaster up to the elbows
  vec3 t=q-vec3(38,0,46);table(t,vec2(17,10),12.,STEEL);arch(t-vec3(-8,13,1),1.1,PINK);A(max(sph(t-vec3(5,16.4,-3),4.),t.y-17.),TEAL,.05);A(cylY(t-vec3(5,16.,-3),3.2,.6),SNOW,.15);A(cap(t,vec3(6,16,-3),vec3(10,22,-4),.7),WOOD,.2);toothy(t-vec3(11,13,4),.7,ENAMEL,0.);for(float i=0.;i<3.;i++)A(cap(t,vec3(-1.+i*2.4,13.6,5),vec3(-1.4+i*2.6,13.6,9),.5),i<1.?CORAL:STEEL,.25);
  stool(q-vec3(26,0,64),AMBERG);
  // sacks of plaster
  for(float i=0.;i<3.;i++){vec3 b=q-vec3(9.+mod(i,2.)*2.,3.6+max(0.,i-1.)*6.,64.+(i<1.?0.:i<2.?11.:5.));A((rbox(b,vec3(5.4,3.6,4.4),2.8)-.5*n3(b*.6))*.85,CREAM,abs(b.z)<2.2&&b.x>4.?-.25:-.04);}
  if(L<1.5)pot(q-vec3(70,0,38),4.,CORAL);
  // the kiln
  if(L>1.5){vec3 k=q-vec3(10,0,38);rb(k,vec3(-7,0,-9),vec3(7,19,9),1.2,BRICK,(mod(k.y,4.)<.8||mod(k.z+floor(k.y/4.)*3.5,7.)<.8)?-.22:.05);A(max(max(length(vec2(k.z,max(k.y-9.,0.)))-5.4,1.-k.y),abs(k.x-6.6)-1.)-.2,INK,-.2);A(max(max(length(vec2(k.z,max(k.y-8.,0.)))-4.4,2.-k.y),abs(k.x-7.)-1.1),AMBERG,.35+.3*n3(k*.6),1.);A(cylY(k-vec3(-2,24,0),2.6,6.),INK,.15);A(cylY(k-vec3(-2,30,0),3.4,.7),INK,.3);}
  // the mill, cutting a crown by itself, and the best one there ever was
  if(L>2.5){vec3 m=q-vec3(69,0,40);rb(m,vec3(-10,0,-8),vec3(10,27,8),1.8,WHITE,-.08);rb(m,vec3(-7.6,10,5),vec3(7.6,23,8.6),1.,INK,.05);bx(m,vec3(-6.6,11,6),vec3(6.6,22,9.2),BLUEG,.15,.8);toothy(m-vec3(0,11.4,8.6),.7,ENAMEL,.3);A(cap(m,vec3(0,22,8.8),vec3(0,18.4,8.8),.8),STEEL,.3);for(float i=0.;i<3.;i++)A(sph(m-vec3(-5.+i*3.,6,8.2),1.),i<1.?LEAF:i<2.?AMBERG:CORAL,.4,.9);
    vec3 c=q-vec3(10,0,54);rb(c,vec3(-5,0,-5),vec3(5,10,5),.8,LILAC,.05);A(rbox(c-vec3(0,11,0),vec3(5.6,1.2,5.6),1.),RUG,.15);toothy(c-vec3(0,12,0),1.1,BRASS,.12);}}
#endif

#ifdef KIDR
void model(vec3 p){vec3 q=p;shell(q,WALLW,FLOORW,vec2(0,0),vec2(NODOOR,54));if(q.y>54.){R.x=min(R.x,q.y-51.);return;}finer(q,vec2(0,0),vec2(NODOOR,54));
  // a soft floor in four colors
  {vec2 g=floor((q.xz-vec2(10,14))/14.);vec2 f=mod(q.xz-vec2(10,14),14.)-7.;float h=mod(g.x+g.y*2.,4.);A(max(max(abs(q.x-38.)-28.,abs(q.z-42.)-28.),abs(q.y-.4)-.6)*.8,h<1.?CORAL:h<2.?AMBERG:h<3.?CAPT:LILAC,(max(abs(f.x),abs(f.y))>6.3?-.16:.12)+(length(f)<2.6?.14:0.));}
  // a little table and two chairs, with a drawing half done
  vec3 t=q-vec3(26,0,54);A(cylY(t-vec3(0,7.4,0),8.6,.8)-.4,WOOD,.18);A(cylY(t-vec3(0,3.6,0),1.4,3.6),WOOD);bx(t,vec3(-4,8.2,-3),vec3(3,8.9,3),PAPER,.15);for(float i=0.;i<3.;i++)A(cap(t,vec3(3.6+i*1.2,9.2,-2.+i*2.),vec3(6.4,9.2,-1.+i*2.2),.5),i<1.?CORAL:i<2.?LEAF:BLUEG,.3);for(float s=0.;s<2.;s++){vec3 c=t-(s<1.?vec3(13,0,-2):vec3(-3,0,13));rb(c,vec3(-3.4,4,-3.4),vec3(3.4,5.6,3.4),.6,s<1.?TEAL:CORAL,.15);legs(c,vec2(2.4),4.6,s<1.?TEAL:CORAL);if(s<1.)rb(c,vec3(2.4,5,-3.4),vec3(3.8,12,3.4),.5,TEAL,.1);else rb(c,vec3(-3.4,5,2.4),vec3(3.4,12,3.8),.5,CORAL,.1);}
  // blocks, a bear, a box of toys, a train
  for(float i=0.;i<6.;i++){vec3 b=q-vec3(56.+mod(i,3.)*6.4-(i>4.?3.:0.),2.8+(i<3.?0.:i<5.?5.6:11.2),20.+mod(i,3.)*.8);if(i>2.&&i<5.)b.x-=3.2;b.xz=rot(.3*(h11(i)-.5))*b.xz;float h=mod(i*1.7,4.);A(rbox(b,vec3(2.7),.4),h<1.?CORAL:h<2.?TEAL:h<3.?AMBERG:BLUEG,max(abs(b.x),abs(b.y))<1.3&&b.z>2.?.35:.08);}
  {vec3 b=q-vec3(12,0,24);A(ell(b-vec3(0,5,0),vec3(4.8,5.,4.4)),CATF,.02);A(sph(b-vec3(.4,12,.6),4.2),CATF,.1);for(float s=-1.;s<2.;s+=2.){vec3 k=b;A(sph(k-vec3(s*3.-.3,15.4,-s*.3),1.6),CATF,.0);A(cap(k,vec3(s*3.6,6.4,2),vec3(s*4.4+1.4,3.4,5.4),1.6),CATF,.1);A(cap(k,vec3(s*2.4+1.,2,3),vec3(s*3.+2.,2,7.4),1.9),CATF,.12);}A(ell(b-vec3(2.2,11,4.),vec3(1.8,1.4,1.4)),CREAM,.1);A(sph(b-vec3(2.8,11.6,5.2),.7),INK);}
  {vec3 b=q-vec3(14,0,8);rb(b,vec3(-9,0,-6),vec3(9,9,5),1.,BLUEG,.05+(abs(b.y-4.5)<1.?.2:0.));for(float i=0.;i<5.;i++)A(sph(b-vec3(-6.+i*3.,9.4+h11(i)*1.4,-1.+2.*h11(i+4.)),2.4),mod(i,3.)<1.?CORAL:mod(i,3.)<2.?AMBERG:LEAF,.1);}
  for(float i=0.;i<3.;i++){vec3 c=q-vec3(58.+i*8.,0,64);rb(c,vec3(-3.4,1.6,-2.6),vec3(3.4,i<1.?7.:5.4,2.6),.6,i<1.?CORAL:i<2.?TEAL:AMBERG,.1);for(float k=-1.;k<2.;k+=2.)A(cylZ(c-vec3(k*2.,1.4,2.8),1.4,.5),INK,.25);if(i<1.)A(cylY(c-vec3(-1.4,8.4,0),1.1,1.6),INK,.2);}
  if(L<1.5)pot(q-vec3(38,0,9),6.,AMBERG);
  // a slide
  if(L>1.5){vec3 s=q-vec3(40,0,10);for(float i=0.;i<2.;i++){A(cap(s,vec3(-7,0,-4.+i*9.),vec3(-7,26,-4.+i*9.),.9),AMBERG,.15);}for(float i=0.;i<4.;i++)A(cap(s,vec3(-7,4.+i*4.6,-4),vec3(-7,4.+i*4.6,5),.7),WOOD,.2);rb(s,vec3(-7,19,-4.6),vec3(1,20.6,5.6),.5,WOOD,.18);vec3 d=s-vec3(0,0,.5);float y=d.y-(20.5-19.*smoothstep(0.,1.,clamp((d.x-1.)/24.,0.,1.)));float e=max(-d.x,d.x-28.);A(max(max(abs(y)-.9,abs(d.z)-4.4),e)*.6,CORAL,.15);A(max(max(abs(y-1.6)-1.8,abs(abs(d.z)-4.6)-.6),e)*.6,AMBERG,.2);}
  // a castle
  if(L>2.5){vec3 c=q-vec3(68,0,44);rb(c,vec3(-9,0,-8),vec3(9,17,8),.8,LILAC,(mod(c.y,5.)<.8||mod(c.z+floor(c.y/5.)*4.,8.)<.8)?-.16:.08);for(float i=0.;i<3.;i++)for(float k=0.;k<3.;k++)if(i!=1.||k!=1.)rb(c,vec3(-9.+i*7.,16,-8.+k*6.),vec3(-5.+i*7.,20.,-4.+k*6.),.4,LILAC,.18);A(max(max(length(vec2(c.z,max(c.y-6.,0.)))-3.8,-c.y),abs(c.x-8.6)-1.),WOODD,-.1);A(cylZ(c-vec3(0,11,8.),2.2,.7),AMBERG,.4,.9);A(cylY(c-vec3(-5,20,-5),4.,8.),LILAC,.05);A(cone(c,vec3(-5,28,-5),vec3(-5,39,-5),5.4,.5)*.85,CORAL,.12);A(cap(c,vec3(-5,38,-5),vec3(-5,45,-5),.5),BRASS);bx(c,vec3(-5,41,-5.4),vec3(1,45,-4.6),AMBERG,.25);}}
#endif

#ifdef BRKR
void model(vec3 p){vec3 q=p;vec3 z=q.zyx;shell(q,WALLG,FLOORW,vec2(0,0),vec2(54,54));if(q.y>54.){R.x=min(R.x,q.y-51.);return;}finer(q,vec2(0,0),vec2(54,54));
  // a kitchen along the back
  counter(q-vec3(4,0,1),48.,15.,CORAL);{vec3 k=q-vec3(12,16,7);rb(k,vec3(-5,0,-4),vec3(5,9,4),1.2,INK,.15);bx(k,vec3(-3.4,2,3),vec3(3.4,6.4,4.8),AMBERG,.25,.7);}
  {vec3 k=q-vec3(27,16,7);A(ell(k-vec3(0,3.4,0),vec3(3.8,3.4,3.8)),TEAL,.1);A(cap(k,vec3(3,3,0),vec3(6,6,0),.9),TEAL,.1);A(sph(k-vec3(0,7.2,0),.9),BRASS,.2);A(torZ(k-vec3(0,6.4,0),3.6,.6),INK,.2);}
  for(float i=0.;i<4.;i++){vec3 c=q-vec3(36.+i*4.,17.2,6.+mod(i,2.)*3.);A(max(cylY(c,1.7,1.6),-cylY(c-vec3(0,1,0),1.2,1.4)),i<1.?CORAL:i<2.?BLUEG:i<3.?AMBERG:LEAF,.15);}
  {vec3 f=q-vec3(68,0,9);rb(f,vec3(-9,0,-8),vec3(9,34,6.6),2.,CAPT,.08+(abs(f.y-21.)<.6?-.3:0.));A(cap(f,vec3(-6.6,24,7.4),vec3(-6.6,30,7.4),.8),STEEL,.3);A(cap(f,vec3(-6.6,11,7.4),vec3(-6.6,18,7.4),.8),STEEL,.3);for(float i=0.;i<3.;i++)bx(f,vec3(-1.+i*3.,25.-i*2.,6),vec3(2.+i*3.,28.6-i*2.,7.6),i<1.?PAPER:i<2.?CORAL:AMBERG,.2);}
  // the table everyone ends up at
  rug(q,vec3(44,0,46),vec2(24,18),RUG);vec3 t=q-vec3(42,0,44);A(cylY(t-vec3(0,11.6,0),11.,.8)-.5,WOOD,.16+.05*sin(length(t.xz)*2.));A(cylY(t-vec3(0,5.6,0),1.8,5.6),WOODD);A(cylY(t-vec3(0,.8,0),5.,.7),WOODD);A(max(sph(t-vec3(1,15.4,-1),4.),t.y-14.6),CREAM,.1);for(float i=0.;i<4.;i++)A(sph(t-vec3(1.+2.*cos(i*1.6),15.4,-1.+2.*sin(i*1.6)),1.8),mod(i,3.)<1.?CORAL:mod(i,3.)<2.?LEAF:AMBERG,.12);A(cylY(t-vec3(-6,14,4),1.6,1.5),WHITE,0.);A(cylY(t-vec3(6,14,5),1.6,1.5),TEAL,.1);
  stool(q-vec3(26,0,38),CORAL);stool(q-vec3(40,0,63),TEAL);stool(q-vec3(57,0,51),AMBERG);
  // a sofa that has been slept on
  {vec3 a=vec3(q.z,q.y,q.x);sofa(a-vec3(32,0,2),30.,LILAC);A(rbox(a-vec3(38,11,8),vec3(4,2.4,3),2.),AMBERG,.05);}
  if(L<1.5)pot(q-vec3(70,0,68),1.,TEAL);
  // a jukebox
  if(L>1.5){vec3 j=q-vec3(69,0,30);rb(j,vec3(-7,0,-5),vec3(7,17,5),1.2,CORAL,.05);A(max(cylZ(j-vec3(0,17,0),7.,5.),-(j.y-16.)),CORAL,.1);A(cylZ(j-vec3(0,17,4.6),5.6,.9),AMBERG,.35,1.);A(cylZ(j-vec3(0,17,5.4),3.8,.7),INK,.1+.2*step(fract(length(j.xy-vec2(0,17))*.7),.4));bx(j,vec3(-5,9,4),vec3(5,11.6,6),BLUEG,.3,1.);for(float i=0.;i<4.;i++)bx(j,vec3(-5.+i*2.8,2,4),vec3(-3.4+i*2.8,7.6,5.8),i<1.?AMBERG:i<2.?LEAF:i<3.?LILAC:BLUEG,.3,.8);}
  // fresh bread, and lights strung over the table
  if(L>2.5){vec3 o=q-vec3(9,0,72);rb(o,vec3(-6,0,-8),vec3(6,17,8),1.,BRICK,(mod(o.y,4.)<.8||mod(o.z+floor(o.y/4.)*3.5,7.)<.8)?-.2:.05);bx(o,vec3(4,6,-5),vec3(6.8,12.6,5),AMBERG,.3,1.);for(float i=0.;i<3.;i++)A(ell(o-vec3(0,19.,-5.+i*5.),vec3(3.6,2.2,2.1)),WOOD,.25);
    for(float i=0.;i<2.;i++){vec3 w=i<1.?q:q.zyx;A(cap(w,vec3(i<1.?78.:80.,0,3),vec3(i<1.?78.:80.,40,3),.8),WOODD,.1);if(i<1.)A(cap(w,vec3(3,0,3),vec3(3,42,3),.9),WOODD,.1);float h=clamp((w.x-3.)/76.,0.,1.),y=41.-9.*sin(h*PI);A((length(vec2(w.y-y,w.z-3.))-.4+max(0.,abs(w.x-41.)-38.))*.6,INK,.2);float k=(floor(h*9.)+.5)/9.;A(sph(w-vec3(3.+76.*k,39.4-9.*sin(k*PI),3),1.6)*.8,mod(floor(h*9.),3.)<1.?AMBERG:mod(floor(h*9.),3.)<2.?CORAL:LEAF,.45,1.);}}}
#endif

#if defined(TERR)||defined(GARD)||defined(RUIN)
void grass(vec3 q,float s){float a=n3(vec3(q.xz*.09,s)),t=h21(floor(q.xz*.6)+s);A(inBox(q,vec3(0,-3,0),vec3(C-3.,.2,C-3.)),MOSS,.04+.16*(a-.5)+(t>.95?.16:t<.05?-.13:0.));}
void slabs(vec3 q,vec2 a,vec2 b){vec2 g=b-a;float u=clamp(dot(q.xz-a,g)/dot(g,g),0.,.999),n=floor(length(g)/9.),i=(floor(u*n)+.5)/n;vec2 c=a+g*i;A((length(vec3(q.x-c.x,(q.y-.2)*3.,q.z-c.y))-3.9)*.45,PATH,.1*h11(i*31.));}
void flowers(vec3 q,vec3 o,float n,float s){{float f=length(q-o)-12.;if(f>2.){R.x=min(R.x,f);return;}}for(float i=0.;i<n;i++){float a=i*2.4+s,r=1.6*sqrt(i);vec3 f=q-o-vec3(cos(a)*r,3.4+2.4*h11(i+s),sin(a)*r);A(cap(q-o,vec3(cos(a)*r,0,sin(a)*r),vec3(cos(a)*r,3.4+2.4*h11(i+s),sin(a)*r),.5),LEAF,-.05);A(sph(f,1.5),TUFT,.15*h11(i));}}
void shrub(vec3 q,vec3 o,float r,float s){vec3 v=q-o-vec3(0,r*.8,0);{float f=length(v)-r-2.;if(f>2.){R.x=min(R.x,f);return;}}float f=n3(q*.7+s);A((ell(v,vec3(r,r*.85,r))-1.3*n3(q*.6+s))*.65,f>.66?TUFT:LEAF,.1*clamp(v.y/r,-1.,1.)+(h31(floor(q*.8))>.86?.18:0.));}
void pond(vec3 q,vec3 o,vec2 s){vec3 r=q-o;float l=length(r.xz/s);A((max((l-1.)*min(s.x,s.y),abs(r.y-.3)-.5))*.8,BLUEG,.08+.2*step(.66,n3(vec3(r.xz*.3,2.))),.12);float a=atan(r.z/s.y,r.x/s.x),i=(floor(a*2.4)+.5)/2.4;A((length(vec3(r.x-cos(i)*s.x,(r.y-.8)*1.4,r.z-sin(i)*s.y))-2.4)*.6,STONE,.12*(h11(i*7.)-.4));}
void lily(vec3 q,vec3 o){A((max(length((q-o).xz)-2.2,abs(q.y-o.y-1.)-.3))*.8,LEAF,.2);A(sph(q-o-vec3(.6,1.8,0),1.),TUFT,.25);}
#endif

#ifdef TERR
// a glasshouse with no glass to see: white ribs over a garden just big enough for germs
void model(vec3 p){vec3 q=p;A(inBox(q,vec3(-3,-9,-3),vec3(C,-1.2,C)),STONE,mod(q.y,4.)<1.?-.2:-.02);if(q.y>62.){R.x=min(R.x,q.y-59.);return;}grass(q,3.);
  for(float k=0.;k<2.;k++){vec3 w=k<1.?q:q.zyx;for(float e=0.;e<2.;e++){float g=e>.5?abs(w.z-54.)-11.:1.;float d=inBox(w,vec3(e*C-4.,-2,0),vec3(e*C,6,C));A(max(d,-g),BRICK,(mod(w.y,3.)<.7||mod(w.z+floor(w.y/3.)*3.5,7.)<.8)?-.2:.05);A(max(inBox(w,vec3(e*C-4.6,5.6,0),vec3(e*C+.6,7.2,C)),-g),WHITE,-.05);}}
  for(float i=0.;i<4.;i++){vec2 c=vec2(mod(i,2.),floor(i/2.))*80.;A(cap(q,vec3(c.x,0,c.y),vec3(c.x,32,c.y),1.1),WHITE,-.02);A(cap(q,vec3(c.x,32,c.y),vec3(40,52,40),1.),WHITE,-.02);}
  for(float k=0.;k<2.;k++){vec3 w=k<1.?q:q.zyx;for(float e=0.;e<2.;e++)A(cap(w,vec3(e*80.,32,0),vec3(e*80.,32,80),.9),WHITE,0.);A(cap(w,vec3(0,32,40),vec3(40,52,40),.8),WHITE,-.02);A(cap(w,vec3(80,32,40),vec3(40,52,40),.8),WHITE,-.02);}A(cylY(q-vec3(40,54,40),2.4,2.),BRASS,.15);A(sph(q-vec3(40,58,40),1.4),BRASS,.3);
  slabs(q,vec2(54,82),vec2(46,40));pond(q,vec3(28,0,48),vec2(15,11));lily(q,vec3(24,0,46));lily(q,vec3(33,0,51));
  // a small hill with a door in it, and one more for each level
  for(float i=0.;i<L;i++){vec3 h=q-(i<1.?vec3(58,0,18):i<2.?vec3(20,0,18):vec3(66,0,42));float r=i<1.?11.:9.;A((ell(h,vec3(r,r*.95,r))-n3(q*.3)*.8)*.85,MOSS,.1*h.y/r+(h31(floor(q*.7))>.9?.15:0.));vec3 d=h-vec3(0,3.6,r*.82);d.yz=rot(.2)*d.yz;A(cylZ(d,3.5,1.6)-.2,WOOD,.15);A(cylZ(d-vec3(0,0,1.2),2.6,.9),i<1.?CORAL:i<2.?TEAL:LILAC,.1);A(sph(d-vec3(1.4,0,2.4),.6),BRASS,.3);A(cylZ(h-vec3(4.6,6.6,r*.62),1.7,1.2),AMBERG,.4,1.);A(cylY(h-vec3(-3,r+1.,-2),1.3,2.4),BRICK,.1);}
  shrub(q,vec3(9,0,34),6.,1.);shrub(q,vec3(38,0,9),6.5,4.);flowers(q,vec3(12,0,68),7.,1.);flowers(q,vec3(76,0,68),6.,5.);flowers(q,vec3(40,0,30),5.,8.);
  if(L>1.5){vec3 r=q-vec3(8,0,10);A(rock(r-vec3(0,8,0),9.,2.)*.8,STONE,0.);A(rock(r-vec3(5,4,10),7.,6.)*.8,STONE,-.05);A(cap(r,vec3(5,15,5),vec3(10,1,18),2.2)*.8,BLUEG,.35,.35);A(cap(r,vec3(10,.4,18),vec3(14,.4,28),2.4)*.8,BLUEG,.2,.2);for(float i=0.;i<3.;i++)A(cap(q,vec3(74.-i*4.,0,8.+i*3.),vec3(70.-i*3.+3.*sin(q.y*.2+i),22.+i*4.,8.+i*2.),1.)*.8,LEAF,.1);}
  // mushrooms that light up, and a house in a tree
  if(L>2.5){for(float i=0.;i<4.;i++){vec3 m=q-(i<1.?vec3(44,0,66):i<2.?vec3(36,0,72):i<3.?vec3(9,0,50):vec3(40,0,20));float h=6.+4.*h11(i+2.);A(cone(m,vec3(0,0,0),vec3(0,h,0),1.7,1.2),CREAM,.1);A(max(ell(m-vec3(0,h,0),vec3(5.,3.8,5.)),h-.4-m.y),mod(i,2.)<1.?LILAC:TEAL,.3,.8);A(sph(m-vec3(1.8,h+3.,1.8),.9),SNOW,.3,.6);}
    vec3 t=q-vec3(72,0,16);A(cone(t,vec3(0,0,0),vec3(0,24,0),3.4,2.),BARK,.08*sin(atan(t.z,t.x)*5.));rb(t,vec3(-7,18,-6),vec3(6,30,7),.8,WOOD,.1+(mod(t.y,3.)<.6?-.16:0.));A(cone(t,vec3(0,30,0),vec3(0,38,0),10.,1.)*.8,CORAL,.12);bx(t,vec3(-3,22,5),vec3(2,27,7.6),AMBERG,.4,1.);A(cap(t,vec3(-8,0,8),vec3(-5,18,7),.7),ROPE,.1);}}
#endif

#ifdef GARD
void model(vec3 p){vec3 q=p;A(inBox(q,vec3(-3,-9,-3),vec3(C,-1.2,C)),STONE,mod(q.y,4.)<1.?-.2:-.02);if(q.y>66.){R.x=min(R.x,q.y-63.);return;}grass(q,8.);
  // a low hedge, with a gate in it
  for(float k=0.;k<2.;k++){vec3 w=k<1.?q:q.zyx;float g=k<1.?1.:abs(w.z-54.)-10.;float d=rbox(w-vec3(C-4.,4.4,40),vec3(3.4,5.4,43),2.4)-1.4*n3(q*.5);A(max(d,-g)*.7,LEAF,.1*n3(q)+(h31(floor(q*.7))>.88?.2:0.));}
  for(float s=-1.;s<2.;s+=2.)A(rbox(q-vec3(54.+s*12.,7,C-4.),vec3(2,9,2),.6),WOOD,.1);
  slabs(q,vec2(54,82),vec2(48,50));slabs(q,vec2(46,46),vec2(16,42));slabs(q,vec2(48,44),vec2(50,14));
  // beds of herbs and vegetables, in rows
  for(float i=0.;i<3.;i++){vec3 b=q-(i<1.?vec3(26,0,18):i<2.?vec3(24,0,64):vec3(68,0,18));vec2 s=i<2.?vec2(15,8):vec2(8,14);rb(b,vec3(-s.x,0,-s.y),vec3(s.x,3.6,s.y),.4,WOODD,.1);bx(b,vec3(-s.x+1.4,3,-s.y+1.4),vec3(s.x-1.4,4.2,s.y-1.4),BARK,-.1);vec2 c=clamp(floor(b.xz/5.+.5),-floor((s-2.)/5.),floor((s-2.)/5.))*5.;vec3 v=b-vec3(c.x,5.6,c.y);float h=h21(c+i*3.);A(ell(v,vec3(2.2,2.4+h,2.2))*.8,LEAF,.1*h);if(h>.35)A(sph(v-vec3(.6,2.2+h,.6),i<1.?1.3:1.6),i<1.?TUFT:i<2.?CORAL:LILAC,.15);}
  // a bench for looking at it all
  {vec3 b=q-vec3(74,0,50);rb(b,vec3(-3.4,5,-9),vec3(3.4,6.6,9),.5,WOOD,mod(b.x,2.4)<.6?-.1:.16);rb(b,vec3(2.4,7,-9),vec3(4,14,9),.5,WOOD,mod(b.y,3.4)<.7?-.2:.1);legs(b,vec2(2.6,7.4),5.,INK);}
  if(L<2.5)shrub(q,vec3(8,0,38),6.,2.);flowers(q,vec3(62,0,72),7.,3.);flowers(q,vec3(38,0,34),6.,9.);A(cap(q,vec3(40,4,58),vec3(46,7,58),.8),STEEL,.1);A(cylY(q-vec3(38,3.4,58),3.2,3.2),STEEL,.12);
  // a fountain
  if(L>1.5){vec3 f=q-vec3(48,0,48);A(max(cylY(f-vec3(0,2.4,0),9.6,2.6)-.4,-cylY(f-vec3(0,4.4,0),7.6,2.)),STONE,.1);A(cylY(f-vec3(0,3.,0),7.7,.8),BLUEG,.25,.2);A(cylY(f-vec3(0,7,0),1.7,6.),STONE,.08);A(max(sph(f-vec3(0,14.4,0),4.8),f.y-13.4),STONE,.15);A(cylY(f-vec3(0,13.,0),3.6,.7),BLUEG,.35,.3);for(float i=0.;i<5.;i++){float a=i*1.257;A(cap(f,vec3(cos(a)*3.8,13.4,sin(a)*3.8),vec3(cos(a)*6.,4,sin(a)*6.),.6),GLASS,.4,.3);}toothy(f-vec3(0,13.6,0),.6,ENAMEL,0.);}
  // an arbor of climbing flowers, and lanterns in a tree
  if(L>2.5){for(float i=0.;i<4.;i++){vec2 c=vec2(mod(i,2.)*22.+4.,floor(i/2.)*18.+6.);A(cap(q,vec3(c.x,0,c.y),vec3(c.x,31,c.y),1.),WHITE,-.05);}for(float i=0.;i<5.;i++)A(rbox(q-vec3(15,32,5.+i*5.),vec3(14,.9,1.),.3),WHITE,0.);vec3 v=q-vec3(15,34,15);float n=n3(q*.4);A((rbox(v,vec3(13,2.4,11),2.)-3.*n)*.55,n3(q*.6+4.)>.55?TUFT:LEAF,.15*n);
    vec3 t=q-vec3(11,0,41);A(cone(t,vec3(0,0,0),vec3(-1,24,0),3.,1.8),BARK,.1);for(float i=0.;i<5.;i++){float a=i*1.3;vec3 c=vec3(cos(a)*7.,28.+5.*h11(i),sin(a)*7.);A((ell(t-c,vec3(8,6.6,8))-1.6*n3(q*.5))*.62,n3(q*.6+i)>.62?TUFT:LEAF,.1);}for(float i=0.;i<4.;i++){float a=i*1.571+.4;vec3 l=t-vec3(cos(a)*11.,20.-3.*h11(i),sin(a)*11.);A(cap(l,vec3(0,2,0),vec3(0,7,0),.4),INK);A(ell(l,vec3(2.2,2.6,2.2)),mod(i,2.)<1.?AMBERG:CORAL,.45,1.);}}}
#endif

/* what the first five gain. Their own models are clinic.glsl's, renamed base1 when they're baked for this */
#ifdef MORE
#undef model
void cart(vec3 c,float m){for(float i=0.;i<2.;i++){rb(c,vec3(-6,5.+i*8.,-8),vec3(6,6.6+i*8.,8),.5,STEEL,.15);}for(float i=0.;i<4.;i++){vec2 g=vec2(mod(i,2.)*2.-1.,floor(i/2.)*2.-1.)*vec2(5.4,7.4);A(cap(c,vec3(g.x,1,g.y),vec3(g.x,14,g.y),.7),STEEL);A(sph(c-vec3(g.x,1.,g.y),1.2),INK);}rb(c,vec3(-4,6.6,-5),vec3(4,10,3),.6,m,.08);A(cylY(c-vec3(-2,16.,-4),2.,1.6),m,.1);A(cylY(c-vec3(3,16.,-4.6),1.6,1.8),AMBERG,.15);for(float i=0.;i<4.;i++)A(cap(c,vec3(-4,15,0.+i*1.9),vec3(3,15,0.+i*1.9),.55),mod(i,3.)<1.?CORAL:mod(i,3.)<2.?WHITE:TEAL,.2);}
void model(vec3 p){vec3 q=p;base1(p);if(q.y>62.){R.x=min(R.x,q.y-59.);return;}
#ifdef OPR
  finer(q,vec2(1,1),vec2(60,54));if(L>1.5){cart(q-vec3(69,0,34),LILAC);vec3 t=q-vec3(13,0,34);lampstand(t,22.,CORAL);}
  if(L>2.5){vec3 g=q-vec3(12,0,54);A(cylY(g-vec3(0,4,0),6.,4.)-.4,CREAM,.08);A(cylY(g-vec3(0,8.6,0),6.6,.7),BRASS,.2);toothy(g-vec3(0,9,0),1.35,BRASS,.12);A(cylY(q-vec3(44,.6,46),24.,.4)*.8,RUG,mod(length((q.xz-vec2(44,46))),6.)<1.2?.4:.1);}
#endif
#ifdef WAIT
  finer(q,vec2(1,0),vec2(28,54));if(L>1.5){lampstand(q-vec3(50,0,9),24.,AMBERG);vec3 g=q-vec3(68,0,10);rb(g,vec3(-9,0,-7),vec3(9,14,6),1.,WOOD,abs(g.y-7.)<.5?-.25:.05);A(cylY(g-vec3(-2,15.,0),5.4,.6),INK,.1+.2*step(fract(length(g.xz-vec2(-2,0))*.6),.4));A(cylY(g-vec3(-2,15.6,0),1.6,.5),CORAL,.2);A(cone(g,vec3(5,15,-3),vec3(6,24,1),.8,1.)*.9,BRASS,.1);A(max(cone(g,vec3(6,23,1),vec3(3,29,7),1.6,6.),-cone(g,vec3(6,24,2),vec3(2.4,30,8),.8,5.4))*.7,BRASS,.2);}
  // candles over the table, and the fur chair they all fight for
  if(L>2.5){vec3 h=q-vec3(42,44,36);A(cap(h,vec3(0,-3,0),vec3(0,14,0),.7),BRASS,.1);A(sph(h-vec3(0,-3.6,0),2.4),BRASS,.2);for(float i=0.;i<6.;i++){float a=i*1.047+.3;vec3 c=vec3(cos(a)*10.,0,sin(a)*10.);A(cap(h,vec3(0,-3,0),vec3(c.x*.6,-4.6,c.z*.6),.75),BRASS,.15);A(cap(h,vec3(c.x*.6,-4.6,c.z*.6),c-vec3(0,1,0),.75),BRASS,.2);A(cylY(h-c-vec3(0,1.2,0),1.,1.8),CREAM,.1);A(sph(h-c-vec3(0,4.4,0),1.35),AMBERG,.6,1.);}}
#endif
#ifdef STERI
  finer(q,vec2(0,1),vec2(60,54));if(L>1.5){vec3 a=q-vec3(13,0,56);rb(a,vec3(-9,0,-10),vec3(8,27,10),1.6,STEEL,.05);bx(a,vec3(0,2,-8),vec3(8.8,11.4,8),WHITE,-.12);bx(a,vec3(0,13.4,-8),vec3(8.8,24.6,8),BLUEG,.15+.25*step(fract((a.z+a.y)*.09),.3),.6);for(float i=0.;i<3.;i++)A(cap(a,vec3(8.8,15.4+i*3.2,-6),vec3(8.8,15.4+i*3.2,6),.5),STEEL,.4);A(cap(a,vec3(9.6,11.,-5),vec3(9.6,11.,5),.7),STEEL,.4);for(float i=0.;i<3.;i++)A(sph(a-vec3(-4.+i*3.,27.4,8),1.),i<1.?LEAF:i<2.?AMBERG:CORAL,.4,.9);}
  // an arm that never drops anything
  if(L>2.5){vec3 r=q-vec3(16,0,30);A(cylY(r-vec3(0,2,0),6.,2.)-.4,BRASS,.1);A(sph(r-vec3(0,6,0),3.6),WHITE,-.05);A(cap(r,vec3(0,6,0),vec3(-2,20,2),1.9),AMBERG,.1);A(sph(r-vec3(-2,20,2),2.7),WHITE,0.);A(cap(r,vec3(-2,20,2),vec3(9,25,8),1.6),AMBERG,.15);A(sph(r-vec3(9,25,8),2.2),WHITE,.05);for(float s=-1.;s<2.;s+=2.)A(cap(r,vec3(9,25,8),vec3(12.,20.5,8.+s*3.),.8),STEEL,.2);toothy(r-vec3(12,13.5,8),.7,ENAMEL,.25);}
#endif
#ifdef XRAY
  finer(q,vec2(0,1),vec2(40,54));if(L>1.5){vec3 s=q-vec3(8,0,50);A(cylY(s-vec3(0,.8,0),5.,.7),INK);A(cylY(s-vec3(0,8,0),.9,8.),INK,.1);rb(s,vec3(-1.4,14,-11),vec3(1.4,31,11),1.,INK,.1);vec2 u=s.zy-vec2(0,22.);float a=atan(u.x,u.y-7.),l=length((u-vec2(0,7.))/vec2(1.15,1.));float i=floor(a/.3);float t=abs(l-10.)<2.4&&abs(a)>1.9&&fract(a/.3)>.2?1.:0.;A(inBox(s,vec3(0,15,-10),vec3(1.8,30,10)),BLUEG,t>.5?.6:-.2,t>.5?1.:.3);}
  // bones, who is always early
  if(L>2.5){vec3 b=q-vec3(71,0,70);A(cylY(b-vec3(0,.7,0),4.6,.6),BRASS,.1);A(cap(b,vec3(0,0,-2),vec3(0,30,-2),.7),BRASS,.1);vec3 h=b-vec3(0,29,0);A(ell(h,vec3(4.6,4.8,4.4)),BONE,.1);A(rbox(h-vec3(0,-4.4,1),vec3(2.8,1.8,2.6),1.),BONE,.15);for(float s=-1.;s<2.;s+=2.){A(sph(h-vec3(s*1.8,0,3.8),1.5),INK,-.2);A(cap(b,vec3(s*1.8,12.4,0),vec3(s*2.2,1.6,0),.95),BONE,.1);A(cap(b,vec3(s*4.6,22.6,0),vec3(s*6.4,12.6,1.6),.85),BONE,.1);A(ell(b-vec3(s*2.4,1.2,1.4),vec3(1.4,1.,2.6)),BONE,.1);}for(float i=0.;i<4.;i++)A(torY(vec3(b.x,(b.y-22.5+i*2.3)*1.,b.z*1.25),4.2-.3*i,.75)*.8,BONE,.1);A(cap(b,vec3(0,12,0),vec3(0,25,0),1.1),BONE,.05);A(ell(b-vec3(0,12.4,0),vec3(3.6,1.8,2.2)),BONE,.1);A(torY(b-vec3(0,24.6,0),2.6,1.2),CORAL,.2);A(cap(b,vec3(1.6,24,2.4),vec3(2.4,18,4),1.),CORAL,.15);}
#endif
#ifdef PHARM
  finer(q,vec2(0,0),vec2(54,54));if(L>1.5){vec3 d=q-vec3(73,0,34);rb(d,vec3(-6,0,-10),vec3(5,24,10),.8,WOOD,0.);vec2 g=vec2(floor(d.z/5.),floor((d.y-1.)/4.6));vec2 f=vec2(mod(d.z,5.)-2.5,mod(d.y-1.,4.6)-2.3);if(d.y>1.&&d.y<24.){A(max(inBox(d,vec3(-7,1,-9.8),vec3(-5,23.6,9.8)),max(abs(f.x)-2.,abs(f.y)-1.8))*.8,h21(g)<.3?TEAL:h21(g)<.55?CORAL:WOOD,.15);if(abs(d.z)<9.8)A(sph(vec3(d.x+7.2,f.y,f.x),.8)*.8,BRASS,.3);}for(float i=0.;i<4.;i++)A(cylY(d-vec3(0,26.4,-7.+i*4.6),1.8,2.4),i<1.?LILAC:i<2.?LEAF:i<3.?AMBERG:BLUEG,.15,.12);}
  // the still, working on something purple
  if(L>2.5){vec3 s=q-vec3(56,0,20);table(s,vec2(12,7),12.,WOODD);A(sph(s-vec3(-5,18.4,0),4.6),LILAC,.35,.8);A(cylY(s-vec3(-5,24,0),1.5,2.4),GLASS,.2,.2);A(cap(s,vec3(-5,26,0),vec3(3,28,0),.9),GLASS,.35,.2);A(cap(s,vec3(3,28,0),vec3(7,20,1),.9),GLASS,.3,.2);A(cone(s,vec3(7,14,1),vec3(7,20,1),3.4,1.2)*.85,CORAL,.35,.8);A(cylY(s-vec3(-5,13.4,0),2.2,.8),BRASS,.1);A(ell(s-vec3(0,14.,4),vec3(1.4,1.8,1.4)),AMBERG,.4,.9);for(float i=0.;i<3.;i++)A(sph(s-vec3(-6.+i*1.3,29.+i*3.,1.),1.3-.25*i),LILAC,.4,.8);}
#endif
}
#endif

#if defined(RUIN)||defined(WRECK)
float gone(vec2 u,float s){return n3(vec3(u*.09,s))*.7+n3(vec3(u*.23,s+4.))*.3;}
void web(vec3 q,vec3 o,vec3 a,vec3 b,float r){ // in a corner: threads out along a and b, and rings across them
  vec3 v=q-o;{float f=length(v)-r-1.;if(f>2.){R.x=min(R.x,f);return;}}vec3 n=normalize(cross(a,b));float d=abs(dot(v,n));vec2 u=vec2(dot(v,a),dot(v,b));if(u.x<-.6||u.y<-.6)return;float l=length(u),t=atan(u.y,u.x);float sp=abs(fract(t/PI*2.*4.+.5)-.5)/4.*PI*.5*l;float rg=abs(fract(l/4.2+.3*cos(t*16.)*.4)-.5)*4.2;A(max(max(min(sp-.32,rg-.36),d-.35),l-r)*.5,WHITE,.05);}
void plank(vec3 q,vec3 a,vec3 b,float w,float s){vec3 m=(a+b)*.5,x=normalize(b-a);vec3 v=q-m;float l=dot(v,x);vec3 r=v-x*l;float up=r.y,dp=length(r.xz)*sign(r.x+r.z);float e=length(b-a)*.5+.8*sin(up*3.+s);A(max(max(abs(l)-e,abs(up)-w),abs(dp)-.9)*.75,WOODD,.22+.12*sin(l*.35+up*2.+s)-(abs(abs(l)-e+2.)<.7&&abs(up)<.8?.5:0.));}
void bucket(vec3 b){A(max(cone(b,vec3(0,1,0),vec3(0,8,0),3.2,4.2),-cone(b,vec3(0,4,0),vec3(0,14,0),2.6,3.8))*.85,STEEL,.05);A(max(abs(cylZ(b-vec3(0,8,0),4.4,.4))-.4,8.-b.y)*.8,STEEL,.2);A(cylY(b-vec3(0,6.6,0),3.4,.5),BLUEG,.3,.1);}
void wet(vec3 q,vec3 o,vec2 s){vec3 r=q-o;float l=length(r.xz/s)+.18*sin(atan(r.z,r.x)*3.);A((max((l-1.)*min(s.x,s.y),abs(r.y-.1)-.35))*.7,BLUEG,.0+.25*step(.62,n3(vec3(r.xz*.2,1.))),.05);}
void rubble(vec3 q,vec3 o,float n,float s,float w){{float f=length((q-o).xz)-w-6.;if(f>2.){R.x=min(R.x,f);return;}}for(float i=0.;i<n;i++){float a=i*2.4+s,r=w*sqrt((i+.3)/n);float k=1.6+2.2*h11(i+s);vec3 v=q-o-vec3(cos(a)*r,k*.5+max(0.,2.6-r*.3),sin(a)*r);v.xz=rot(a*3.)*v.xz;v.xy=rot(h11(i)*.8)*v.xy;float h=h11(i*3.+s);A(rbox(v,vec3(k,k*.55,k*.7),.35),h<.45?BRICK:h<.75?STONE:CREAM,.12*h);}}
void weeds(vec3 q,vec3 o,float s){{float f=length(q-o)-13.;if(f>2.){R.x=min(R.x,f);return;}}for(float i=0.;i<7.;i++){float a=i*2.4+s,h=5.+5.*h11(i+s);vec3 b=o+vec3(cos(a)*2.,0,sin(a)*2.);A(cone(q,b,b+vec3(cos(a)*3.4,h,sin(a)*3.4),.95,.25)*.8,MOSS,.1+.2*h11(i));}}
void sheeted(vec3 r,vec3 s,float k){float f=1.1*sin(atan(r.z,r.x)*9.+k)*clamp(1.-r.y/s.y,0.,1.);float d=smin(rbox(r-vec3(0,s.y*.5,0),vec3(s.x,s.y*.5+1.,s.z),3.),ell(r-vec3(-s.x*.3,s.y*.8,0),vec3(s.x*.5,s.y*.45,s.z*.7)),4.);A(max(d-f,-r.y-.1)*.75,PAPER,-.12+.12*sin(atan(r.z,r.x)*9.+k));}
// floorboards with some gone, and earth under them
void oldfloor(vec3 q,float s,float bad){A(inBox(q,vec3(-3,-9,-3),vec3(C,-3.,C)),STONE,mod(q.y,4.)<1.?-.2:-.02);if(q.y>3.){R.x=min(R.x,q.y-0.);return;}A(inBox(q,vec3(-2,-3.4,-2),vec3(C-4.,-2.6,C-4.)),BARK,-.3+.2*n3(q*.4));if(q.y>3.){A(inBox(q,vec3(-2,-2,-2),vec3(C,0,C)),WOODD);return;}float r=floor(q.z/7.),o=h11(r+s)*40.,c=floor((q.x+o)/28.);float h=h21(vec2(c+s,r));float e=h<bad?0.:1.;float d=inBox(q,vec3(-2,-2,-2),vec3(C,0,C));float f=(mod(q.z,7.)<1.||mod(q.x+o,28.)<1.)?-.3:0.;vec2 u=vec2(mod(q.x+o,28.)-14.,mod(q.z,7.)-3.5);if(e<.5)d=max(d,-(max(abs(u.x)-11.-2.*sin(q.z*2.),abs(u.y)-3.5)));A(d*.8,WOODD,.16*(h-.4)+f+.06*sin(q.x*.5+r*9.));}
void oldwall(vec3 q,float s,float run,float hi,float brk){vec3 w=q; // x into the wall, z along it
  if(w.x>4.){R.x=min(R.x,w.x-2.);return;}float top=hi-brk*(4.+12.*n3(vec3(floor(w.z/4.)*.7,s,2.)))-brk*10.*smoothstep(run*.55,run,w.z);float d=inBox(w,vec3(-4,-2,-4),vec3(0,60,run));d=max(d,(w.y-top)*.7);float g=gone(w.zy,s);bool br=g>.55;float m=br?BRICK:(w.y<15.?WALLW:WALLG);float bi=br?((mod(w.y,4.)<.9||mod(w.z+floor(w.y/4.)*3.5,7.)<.9)?-.28:-.02):((w.y<15.&&mod(w.z,6.)<1.)?-.3:-.16)-.12*step(.5,g);A(br?d+.35:d,m,bi);if(brk<.5)bx(w,vec3(-5,45,-5),vec3(1.6,48,C),WOODD,.05);bx(w,vec3(-4,-2,-4),vec3(1.4,3,run),WOODD,-.02);}
void oldlow(vec3 q,float s,vec2 gap){for(float k=0.;k<2.;k++){vec3 w=k<1.?q:q.zyx;if(gap[int(k)]<-1.)continue;vec3 v=vec3(w.x-C,w.y,w.z);float t=9.+4.*sin(floor(w.z/5.)*2.3+s+k)-3.*h11(floor(w.z/5.)+s);float d=inBox(v,vec3(-4.5,-2,0),vec3(0,13,C));d=max(d,(v.y-max(t,3.))*.8);float g=abs(w.z-gap[int(k)])-11.;d=max(d,-g);A(d,BRICK,(mod(w.y,4.)<.9||mod(w.z+floor(w.y/4.)*3.5,7.)<.9)?-.26:.03);for(float e=-1.;e<2.;e+=2.)A(inBox(v,vec3(-6.,-1,gap[int(k)]+e*12.5-2.),vec3(1.5,19,gap[int(k)]+e*12.5+2.)),WOODD,.12);}}
void nailed(vec3 q,float at,float k){vec3 w=k<1.?q:q.zyx;vec3 o=vec3(C+2.4,0,at);w-=o;{float f=box(w-vec3(0,9,0),vec3(4,12,20));if(f>2.){R.x=min(R.x,f);return;}}plank(w,vec3(0,3.6,-16),vec3(0,14.4,16),2.1,1.);plank(w,vec3(1.8,14.6,-15),vec3(1.8,4.6,15),2.1,4.);}
#endif
#ifdef RUIN
// P: 0 the look (0 with the tall wall behind it, 1 without, 2 the glasshouse, 3 the garden), 1 a number that varies it
void model(vec3 p){vec3 q=p;float s=P[1];if(q.y>62.){R.x=min(R.x,q.y-59.);return;}
  if(P[0]<1.5){oldfloor(q,s,.2);if(P[0]<.5)oldwall(q.zyx,s+2.,C,46.,1.);oldlow(q,s,vec2(54,54));nailed(q,54.,0.);nailed(q,54.,1.);
    float v=mod(s,3.);if(P[0]<.5){web(q,vec3(4,30,.4),vec3(1,0,0),vec3(0,-1,0),20.);web(q,vec3(66,20,.4),vec3(-1,0,0),vec3(0,-1,0),14.);}
    // a beam come down
    vec3 a=v<1.?vec3(6,30,4):v<2.?vec3(74,26,5):vec3(8,3,20),b=v<1.?vec3(62,1.6,50):v<2.?vec3(22,1.6,56):vec3(66,3,30);{vec3 x=normalize(b-a),w=q-(a+b)*.5;float l=dot(w,x);vec3 r=w-x*l;A(max(max(abs(r.y),length(r.xz))-2.2,abs(l)-length(b-a)*.5)*.8,WOODD,.15+.08*sin(l*.5));}
    rubble(q,v<1.?vec3(58,0,24):v<2.?vec3(20,0,22):vec3(56,0,62),11.,s,13.);rubble(q,v<1.?vec3(14,0,64):v<2.?vec3(66,0,66):vec3(18,0,54),6.,s+5.,8.);
    vec3 k=v<1.?vec3(30,0,66):v<2.?vec3(50,0,32):vec3(38,0,46);wet(q,k,vec2(12,9));bucket(q-k);
    if(v<1.)sheeted(q-vec3(28,0,26),vec3(12,13,8),1.);else if(v<2.)sheeted(q-vec3(22,0,56)-vec3(-4,0,8),vec3(8,17,8),3.);else sheeted(q-vec3(66,0,14),vec3(9,20,7),5.);
    weeds(q,vec3(76,0,30),s);weeds(q,vec3(8,0,40),s+2.);weeds(q,vec3(30,0,78),s+4.);if(P[0]>.5){shrub(q,vec3(8,0,8),6.,s);weeds(q,vec3(40,0,8),s+1.);}}
  else if(P[0]<2.5){A(inBox(q,vec3(-3,-9,-3),vec3(C,-1.2,C)),STONE,mod(q.y,4.)<1.?-.2:-.02);grass(q,5.);for(float k=0.;k<2.;k++){vec3 w=k<1.?q:q.zyx;for(float e=0.;e<2.;e++){float g=e>.5?abs(w.z-54.)-11.:1.;float t=5.-3.*step(.6,h11(floor(w.z/8.)+e*3.+k));A(max(inBox(w,vec3(e*C-4.,-2,0),vec3(e*C,t,C)),-g),BRICK,(mod(w.y,3.)<.7||mod(w.z+floor(w.y/3.)*3.5,7.)<.8)?-.25:-.02);}}
    A(cap(q,vec3(0,0,0),vec3(1,32,1),1.),BONE,-.2);A(cap(q,vec3(80,0,0),vec3(83,24,-3),1.),BONE,-.2);A(cap(q,vec3(0,0,80),vec3(4,30,76),1.),BONE,-.2);A(cap(q,vec3(80,0,80),vec3(80,11,80),1.),BONE,-.2);A(cap(q,vec3(1,32,1),vec3(40,50,38),.9),BONE,-.2);A(cap(q,vec3(1,32,1),vec3(4,30,76),.9),BONE,-.2);A(cap(q,vec3(40,50,38),vec3(52,30,52),.9),BONE,-.2);A(cap(q,vec3(20,2,46),vec3(66,1.6,30),.9),BONE,-.15);A(cap(q,vec3(30,1.6,70),vec3(48,7,22),.9),BONE,-.15);
    for(float i=0.;i<9.;i++){vec3 g=q-vec3(12.+60.*h11(i+3.),1.2,12.+60.*h11(i+9.));g.xz=rot(i)*g.xz;A(max(rbox(g,vec3(3.2,.3,2.4),.1),g.x+g.z-2.)*.8,GLASS,.25,.1);}nailed(q,54.,0.);nailed(q,54.,1.);bucket(q-vec3(24,0,26));for(float i=0.;i<7.;i++)weeds(q,vec3(10.+62.*h11(i),0,10.+62.*h11(i+4.)),i);shrub(q,vec3(64,0,14),8.,2.);shrub(q,vec3(12,0,62),7.,6.);
    for(float i=0.;i<3.;i++)A(cap(q,vec3(2.+i*2.,0,6.+i*4.),vec3(3.+2.*sin(q.y*.3+i),26.-i*5.,4.+i*2.),1.3)*.75,LEAF,.1*n3(q));}
  else{A(inBox(q,vec3(-3,-9,-3),vec3(C,-1.2,C)),STONE,mod(q.y,4.)<1.?-.2:-.02);grass(q,9.);for(float k=0.;k<2.;k++){vec3 w=k<1.?q:q.zyx;float i=clamp(floor(w.z/9.),0.,8.);float g=h11(i+k*20.);vec3 v=w-vec3(C-4.,0,i*9.+4.5);if(g>.28&&abs(i-(k<1.?6.:5.))>.5){v.yz=rot((g-.6)*.6)*v.yz;A(rbox(v-vec3(0,5.4,0),vec3(1.,6.4,2.8),.3)*.9,WHITE,-.22+.1*g);}}A(cap(q,vec3(80,6,2),vec3(80,7,46),.7),WHITE,-.25);A(cap(q,vec3(4,7,80),vec3(34,4,80),.7),WHITE,-.25);
    nailed(q,54.,0.);for(float i=0.;i<11.;i++)weeds(q,vec3(8.+66.*h11(i*1.7),0,8.+64.*h11(i*2.3+4.)),i);shrub(q,vec3(16,0,16),10.,1.);shrub(q,vec3(66,0,22),8.,4.);shrub(q,vec3(24,0,60),7.,8.);wet(q,vec3(48,0,46),vec2(13,9));
    {vec3 w=q-vec3(48,0,20);A(cone(w,vec3(0,0,0),vec3(3,22,0),3.2,1.8),BARK,.1*sin(atan(w.z,w.x)*5.));A(cap(w,vec3(2,16,0),vec3(-7,28,3),1.1),BARK,.1);A(cap(w,vec3(3,21,0),vec3(11,30,-3),1.),BARK,.1);A(cap(w,vec3(-4,24,1),vec3(-3,33,-2),.7),BARK,.1);}
    {vec3 b=q-vec3(66,0,64);b.xy=rot(.5)*b.xy;rb(b,vec3(-8,2,-4),vec3(8,3.6,4),.4,WOODD,.1);}rubble(q,vec3(30,0,40),6.,3.,8.);}}
#endif
#ifdef WRECK
/* the two rooms you start with, before anyone has lifted a finger. P: 0 which (0 the operatory, 1 the waiting room), 1 the layer: 0 the bare room, then what comes off it one at a time,
   1 planks, 2 webs, 3 the hole in the roof and what drips through it, 4 rubble */
void model(vec3 p){vec3 q=p;vec3 z=q.zyx;float s=P[0]*3.+1.,k=P[1];bool op=P[0]<.5;if(q.y>62.){R.x=min(R.x,q.y-59.);return;}vec2 d=op?vec2(60,54):vec2(28,54);
  if(k<.5){oldfloor(q,s,.06);oldwall(q,s,C,46.,0.);if(op)oldwall(z,s+2.,C,46.,0.);oldlow(q,s+1.,d);if(op){sheeted(q-vec3(40,0,46),vec3(20,16,9),2.);sheeted(q-vec3(26,0,8),vec3(20,14,6),4.);bx(q,vec3(56,24,-1),vec3(74,40,1),INK,-.1);}else{vec3 f=z-vec3(44,0,0);rb(f,vec3(-13,0,0),vec3(13,25,8),.6,BRICK,(mod(f.y,4.)<.9||mod(f.x+floor(f.y/4.)*3.5,7.)<.9)?-.3:-.08);A(max(max(length(vec2(f.x,max(f.y-9.,0.)))-7.6,-f.y),abs(f.z-6.)-3.)-.2,INK,-.3);rb(f,vec3(-16,25,0),vec3(16,28,10.5),.6,WOODD,.1);sheeted(q-vec3(34,0,12),vec3(16,14,7),1.);sheeted(q-vec3(26,0,70),vec3(15,14,5),3.);}}
  else if(k<1.5){nailed(q,d.x,0.);nailed(q,d.y,1.);vec3 w=op?q:z;float x=op?65.:72.;w-=vec3(x,31,2.6);plank(w.zyx,vec3(0,-6,-12),vec3(0,4,12),2.2,1.);plank(w.zyx,vec3(1.6,6,-12),vec3(1.6,-3,12),2.2,3.);}
  else if(k<2.5){web(z,vec3(4,42,.6),vec3(1,0,0),vec3(0,-1,0),26.);if(op)web(q,vec3(3,42,.6),vec3(1,0,0),vec3(0,-1,0),24.);web(q,vec3(C-6.,13,70),vec3(-1,0,0),vec3(0,0,1),12.);web(q,vec3(24,13,C-6.),vec3(-1,0,0),vec3(0,-1,0),12.);web(q,vec3(24,.8,24),vec3(1,0,0),vec3(0,0,1),14.);}
  else if(k<3.5){ // daylight on the boards, the beams that let go, the puddle and its bucket
    vec3 k=vec3(58,0,36);for(float i=0.;i<3.;i++)A(rbox(q-vec3(60.+i*8.,1.4+i*.8,24.+i*3.),vec3(2.2,1.,15.-i*3.),.3),WOODD,.2);{vec3 a=vec3(80,44,4),b=vec3(52,2,34),x=normalize(b-a),w=q-(a+b)*.5;float l=dot(w,x);vec3 r=w-x*l;A(max(max(abs(r.y),length(r.xz))-2.,abs(l)-length(b-a)*.5)*.8,WOODD,.2);}wet(q,k+vec3(-8,0,16),vec2(14,10));bucket(q-k-vec3(-8,0,16));for(float i=0.;i<6.;i++){vec3 t=q-vec3(50.+26.*h11(i),1.+.5*i,16.+24.*h11(i+3.));t.xz=rot(i*1.3)*t.xz;A(rbox(t,vec3(3.4,.5,2.6),.2),CORAL,-.15);}}
  else{rubble(q,vec3(66,0,68),9.,2.,9.);rubble(q,vec3(18,0,34),13.,6.,13.);rubble(q,vec3(38,0,70),6.,9.,6.);for(float i=0.;i<4.;i++){vec3 t=q-vec3(20.+i*14.,1.4,34.+8.*sin(i*2.));t.xz=rot(i*.9)*t.xz;A(rbox(t,vec3(8,.7,1.3),.2),WOODD,.2);}}}
#endif
