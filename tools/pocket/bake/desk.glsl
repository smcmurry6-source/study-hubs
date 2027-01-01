// What the menus over the practice are made of (src/boards/pocket/ui/scene.js): what's lying on the drafting desk, and the small pictures on their tabs and buttons. One thing to a define, y 0 is the middle, two pixels to a unit (desk.js)
void rb(vec3 p,vec3 a,vec3 b,float r,float m,float k){A(rbox(p-(a+b)*.5,(b-a)*.5,r),m,k);}
#ifdef ROLL
// a plan, rolled up with a band round it
void model(vec3 p){
  p.xy=rot(.62)*p.xy;float l=abs(p.x);A(max(cylX(p,5.2,13.),-cylX(p,3.6,14.)),BLUEG,-.3+.06*step(.5,fract(p.x*.3)));A(cylX(p,3.,13.6),BLUEG,-.62);A(cylX(p,5.5,2.),CORAL,.08);A(cylX(p-vec3(l>11.?0.:0.,0,0),5.35,13.)+.35,BLUEG,.05);
}
#endif
#ifdef SOFA
void model(vec3 p){
  p.y+=1.;rb(p,vec3(-10,-7,-7),vec3(10,-2,7),2.2,TEAL,.1);rb(p,vec3(-9,-3,-8),vec3(9,9,-3),3.,TEAL,.02);rb(p,vec3(-13,-7,-7),vec3(-8,2,8),2.4,TEAL,.16);rb(p,vec3(8,-7,-7),vec3(13,2,8),2.4,TEAL,.08);rb(p,vec3(-7.6,-3,-3),vec3(7.6,1,8),1.8,TEAL,.26);
  A(ell(p-vec3(-3.,4.,0),vec3(4.4,4.2,2.4)),CORAL,.14);for(float s=-1.;s<2.;s+=2.)A(cone(p,vec3(s*9.5,-7,5),vec3(s*10.,-11.5,5),1.5,1.),WOOD,.08);
}
#endif
#ifdef BADGE
void model(vec3 p){
  p.xy=rot(-.1)*p.xy;rb(p,vec3(-8.4,-12,-1),vec3(8.4,8,1),1.6,PAPER,.18);rb(p,vec3(-8.6,3.6,-.8),vec3(8.6,8.2,1.5),1.,CORAL,.1);rb(p,vec3(-2.6,7,-1),vec3(2.6,11,2.4),.9,STEEL,.16);A(cone(p,vec3(0,11,0),vec3(-5,16,-2),1.1,1.1),TEAL,.1);A(cone(p,vec3(0,11,0),vec3(5,16,-2),1.1,1.1),TEAL,.02);
  A(ell(p-vec3(0,-.6,1.2),vec3(3.2,3.4,1.2)),SKIN1,.2);A(ell(p-vec3(0,1.2,1.4),vec3(3.6,2.2,1.2)),HAIR,.14);A(max(ell(p-vec3(0,-7.4,1.),vec3(5.2,3.9,1.2)),-7.6-p.y),TEAL,.18);rb(p,vec3(-5,-10.4,.8),vec3(5,-9.2,1.4),.2,INK,.34);
}
#endif
#ifdef JARS
void jar(vec3 p,float k,float full){}
void model(vec3 p){
  A(max(cylY(p-vec3(0,-2.,0),8.6,9.)-1.6,-(cylY(p-vec3(0,-1.,0),8.,9.))),GLASS,-.2);A(cylY(p-vec3(0,9.6,0),7.6,1.5)-.5,WOOD,.2);rb(p,vec3(-3.,10.8,-1.),vec3(3.,11.8,1.),.3,INK,.1);
  for(float i=0.;i<9.;i++){float a=i*2.4;vec3 q=p-vec3(cos(a)*5.,-10.+i*1.25,abs(sin(a))*3.+6.4);q.xy=rot(a*.3)*q.xy;q.yz=rot(.5+h11(i)*.5)*q.yz;A(cylY(q,2.9,.7)-.2,BRASS,-.08+.16*h11(i));}
  rb(p,vec3(-5.4,-2.6,9.6),vec3(5.4,3.4,10.6),.3,PAPER,.2);rb(p,vec3(-3.4,.4,10.4),vec3(3.4,1.2,10.9),.1,CORAL,.1);rb(p,vec3(-3.4,-1.4,10.4),vec3(1.6,-.7,10.9),.1,INK,.3);
}
#endif
#ifdef HAMMER
void model(vec3 p){
  p.xy=rot(-.72)*p.xy;A(cone(p,vec3(0,-14,0),vec3(0,7,0),2.1,1.6),WOOD,.16);A(cone(p,vec3(0,-14,0),vec3(0,-6,0),2.5,2.1),CORAL,.1);rb(p,vec3(-3.,6,-2.6),vec3(3.,11,2.6),.9,STEEL,.1);A(cylX(p-vec3(6.2,8.5,0),3.4,1.9)-.4,STEEL,.2);A(cylX(p-vec3(3.4,8.5,0),2.2,2.),STEEL,0.);
  {vec3 q=p-vec3(-3,8.5,0);q.y+=q.x*q.x*.04;A(max(rbox(q-vec3(-3.6,0,0),vec3(4.6,1.5+q.x*.16,2.4),.6),-(max(abs(q.z)-.5,q.x+3.)))*.7,STEEL,.12);}
}
#endif
#ifdef STAMPER
// what says it's done: a rubber stamp, on its pad when it's put down
void model(vec3 p){
  p.y-=2.;A(cylY(p-vec3(0,18,0),0.,0.)-9.5,WOOD,.1);A(cone(p,vec3(0,14,0),vec3(0,-4,0),4.2,6.4),WOOD,.04);A(cylY(p-vec3(0,1,0),6.9,1.)-.3,BRASS,.16);rb(p,vec3(-17,-12,-11),vec3(17,-5,11),1.8,WOOD,.0);rb(p,vec3(-16.4,-15.,-10.4),vec3(16.4,-11.8,10.4),.5,CORAL,-.1);A(sph(p-vec3(-3.4,21.6,7.6),1.7),WOOD,.5);
}
#endif
#ifdef MUG
void model(vec3 p){
  float c=cylY(p,11.,11.)-1.4;A(max(c,-(cylY(p-vec3(0,4,0),9.6,12.))),TEAL,.12);A(cylY(p-vec3(0,6.5,0),9.7,.6),LEATHER,-.2);{vec3 q=p-vec3(13.5,-.5,0);A(max(torZ(q*vec3(1.,.82,1.),6.4,1.9),-(p.x-10.5)),TEAL,.1);}
  {vec3 q=p-vec3(-1,-2.5,11.6);float t=min(ell(q-vec3(0,2,0),vec3(5.,3.6,1.8)),min(cone(q,vec3(-2.6,1,0),vec3(-2.9,-5,0),2.2,1.2),cone(q,vec3(2.6,1,0),vec3(2.9,-5,0),2.2,1.2)));A(t,WHITE,.1);}
}
#endif
#ifdef PENCIL
void model(vec3 p){
  vec2 q=abs(p.yz);float h=max(q.x*.866+q.y*.5,q.y)-3.;A(max(h,abs(p.x+2.)-29.),BRASS,.06+.1*step(.5,p.y*.5+.5));A(cone(p,vec3(27,0,0),vec3(36,0,0),3.1,.9),FLOORW,.3);A(cone(p,vec3(34,0,0),vec3(37.4,0,0),1.25,.5),INK,0.);A(cylX(p-vec3(-32.5,0,0),3.2,2.4),STEEL,.14+.1*step(.5,fract(p.x*.5)));A(cylX(p-vec3(-37,0,0),3.,2.6)-.5,PINK,.12);
}
#endif
#ifdef TRI
// a set square, clear green, with its window
float tri(vec2 p,float s){vec2 a=vec2(-s,-s*.62),b=vec2(s,-s*.62);float d=max(-(p.y-a.y),max(-(p.x-a.x),dot(p-vec2(0.,0.),normalize(vec2(.62,1.)))-s*.0));return d;}
void model(vec3 p){
  float d=max(tri(p.xy,38.),-tri(p.xy-vec2(-7.,-5.),17.)-0.);A(max(d,abs(p.z)-1.)*.8,TEAL,-.02+.5*step(.72,fract(p.x*.25))*step(p.y,-19.));
}
#endif
#ifdef WEIGHT
void model(vec3 p){A(cylY(p-vec3(0,-3,0),11.,3.4)-1.,BRASS,.04);A(cylY(p-vec3(0,1.2,0),8.4,.6)-.3,BRASS,.22);A(cone(p,vec3(0,1,0),vec3(0,6,0),2.4,1.8),BRASS,.06);A(sph(p-vec3(0,9,0),3.9),BRASS,.16);}
#endif
#ifdef PIN
void model(vec3 p){A(cone(p,vec3(0,-3,0),vec3(-1.4,-7,-3),.7,.4),STEEL,.2);A(cone(p,vec3(0,-3,1),vec3(0,1,3),2.,2.8),P[0]<.5?CORAL:P[0]<1.5?TEAL:P[0]<2.5?AMBERG:BLUEG,0.);A(cylZ(p-vec3(0,1.6,4.),4.3,1.3)-.7,P[0]<.5?CORAL:P[0]<1.5?TEAL:P[0]<2.5?AMBERG:BLUEG,P[0]>1.5&&P[0]<2.5?-.16:.08);A(sph(p-vec3(-1.5,3.,5.6),.9),WHITE,.3);}
#endif
#ifdef TRIM
// the brass lamp over the desk: its shade from in front, its neck going up out of the picture
void model(vec3 p){
  A(cap(p,vec3(-2,12,-6),vec3(-26,60,-20),2.),BRASS,.04);A(sph(p-vec3(-2,13,-5),4.4),BRASS,.16);
  {vec3 q=p;q.xy=rot(-.34)*q.xy;float r=15.-q.y*.9-clamp(q.y-4.,0.,20.)*.35;float d=max(length(q.xz)-r,abs(q.y-1.)-10.);A(max(d,-(max(length(q.xz)-r+1.6,-(q.y-9.))))*.55,PINE,.14);A(torY(q-vec3(0,-9,0),23.1,1.1)*.9,BRASS,.14);A(sph(q-vec3(0,-7,0),8.),AMBERG,.6,1.);}
}
#endif
#ifdef JAR
// Rosa's jar. P[0]: how full, 0 to 1
void model(vec3 p){
  p.y-=-2.;float in1=cylY(p-vec3(0,-4,0),21.,26.)-4.;A(max(max(in1,-(cylY(p-vec3(0,-2,0),20.,26.)-3.4)),p.z>0.?-(cylY(p-vec3(0,-3,6.),18.2,24.)-3.):-9.),GLASS,-.34);
  float top=-31.+P[0]*44.;
  for(float i=0.;i<46.;i++){float y=-31.+i*1.02;if(y>top)break;float a=i*2.399,r=4.+13.*h11(i*3.1);vec3 q=p-vec3(cos(a)*r,y,abs(sin(a))*13.+2.);q.xy=rot((h11(i)-.5)*1.1)*q.xy;q.yz=rot(.35+h11(i+9.)*.9)*q.yz;A((cylY(q,5.4,1.1)-.4)*.9,BRASS,-.16+.26*h11(i+4.));}
  A(cylY(p-vec3(0,28.5,0),20.,2.2)-1.2,WOOD,.12+.05*sin(p.x*1.2));A(torY(p-vec3(0,24.,0),21.4,1.5),ROPE,.16);rb(p,vec3(-8,31.,-2.5),vec3(8,32.4,2.5),.6,INK,0.);
  {vec3 q=p-vec3(0,-5.,24.6);q.xy=rot(.05)*q.xy;A(rbox(q,vec3(15.,9.,.7),.4),PAPER,-.02);}
}
#endif
#ifdef KNOB
// a dial to turn; what it points with is the page's own
void model(vec3 p){
  float a=atan(p.y,p.x),r=length(p.xy);A(max(r-20.-.9*step(0.,sin(a*18.)),abs(p.z)-6.)*.8,INK,.1);A(cylZ(p-vec3(0,0,6.),16.5,1.6)-1.,STEEL,-.12+.05*sin(r*2.2));A(cylZ(p-vec3(0,0,8.4),12.,.6)-.4,ASPH,-.1);
}
#endif
#ifdef SWITCH
// a big toggle. P[0]: on
void model(vec3 p){
  rb(p,vec3(-15,-22,-4),vec3(15,22,0),2.4,STEEL,-.06);for(float s=-1.;s<2.;s+=2.)for(float t=-1.;t<2.;t+=2.)A(sph(p-vec3(s*11.5,t*18.5,.4),1.5),BRASS,.16);A(max(cylZ(p-vec3(0,0,0),9.,2.)-.6,-(rbox(p,vec3(3.4,7.4,9.),1.))),INK,.14);A(rbox(p-vec3(0,0,.6),vec3(3.2,7.2,.8),.6),INK,-.5);
  float s=P[0]>.5?1.:-1.;A(cone(p,vec3(0,0,-2),vec3(0,s*15.,15.),3.,4.),STEEL,.16);A(ell(p-vec3(0,s*15.5,16.),vec3(5.4,5.4,5.)),P[0]>.5?TEAL:CORAL,.14);
}
#endif
#ifdef BULB
void model(vec3 p){A(torZ(p,9.,2.4),STEEL,.14);A(ell(p-vec3(0,0,1.),vec3(8.,8.,6.)),P[0]<.5?ASPH:P[0]<1.5?TEAL:P[0]<2.5?AMBERG:CORAL,P[0]<.5?-.3:-.12,P[0]<.5?0.:.35);A(sph(p-vec3(-3,3.4,5.4),1.5),WHITE,P[0]<.5?0.:.4);}
#endif
#ifdef GEAR
void model(vec3 p){p.xy=rot(.2)*p.xy;float a=atan(p.y,p.x),r=length(p.xy);A(max(max(r-9.4-3.2*smoothstep(-.25,.25,sin(a*8.)),abs(p.z)-2.8),-(r-4.2))*.7,STEEL,.1);A(max(torZ(p-vec3(0,0,2.6),6.8,1.2),-9.),BRASS,.16);}
#endif
#ifdef NOTE2
void model(vec3 p){p.xy=rot(.08)*p.xy;rb(p,vec3(-12,-11,-1),vec3(12,11,1),.8,WOOD,0.);rb(p,vec3(-10,-9,.6),vec3(10,9,1.4),.3,ROPE,-.02);p.xy=rot(.1)*p.xy;rb(p,vec3(-8,-3.,1.4),vec3(-.6,6.6,2.2),.2,PAPER,.2);p.xy=rot(-.24)*p.xy;rb(p,vec3(.6,-6.4,1.4),vec3(7.8,3.,2.2),.2,AMBERG,.12);A(sph(p-vec3(-4.,6.2,3.),1.8),CORAL,.14);A(sph(p-vec3(4.2,2.6,3.),1.8),TEAL,.14);}
#endif
#ifdef TROPHY
void model(vec3 p){A(max(cone(p,vec3(0,9,0),vec3(0,-1,0),8.,3.4),p.y-9.),BRASS,.1);A(torY(p-vec3(0,9,0),7.8,1.),BRASS,.24);for(float s=-1.;s<2.;s+=2.)A(torZ(p-vec3(s*8.4,4.,0),3.9,1.2),BRASS,.1);A(cone(p,vec3(0,-2,0),vec3(0,-7,0),1.6,2.2),BRASS,.04);rb(p,vec3(-6,-12,-5),vec3(6,-7,5),.8,WOOD,.06);A(ell(p-vec3(0,3.6,7.),vec3(2.8,3.4,1.2)),WHITE,.1);}
#endif
#ifdef BOOK
void model(vec3 p){p.xy=rot(-.16)*p.xy;rb(p,vec3(-9.6,-11,-3),vec3(9.6,11,3),1.,CLOTH2,.04);rb(p,vec3(-7.8,-10.2,-2.4),vec3(10.,-9.,2.4),.4,PAPER,.1);rb(p,vec3(-9.9,-11,-3.2),vec3(-6.4,11,3.3),1.,CLOTH2,-.14);rb(p,vec3(-4.,2.,2.6),vec3(7.,7.,3.4),.3,BRASS,.16);rb(p,vec3(-3.,-6.6,2.6),vec3(6.,-5.4,3.3),.2,BRASS,.1);}
#endif
