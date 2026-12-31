// The end of a night, in the arena it was fought in (src/boards/pocket/ui/pay.js, world/stand.js). WHO: which place. PODIUM: what Timmy hops up on, its top at y 20. STAND: what a thing he found is shown on, its top at y 17.
// FRAME: a sign of that place, cut in nine by the page (26 a side), so its middle and its edges are the same all along. TOOTH: a night of the story, still to do and done. y 0 is the ground
void rb(vec3 p,vec3 a,vec3 b,float r,float m,float k){A(rbox(p-(a+b)*.5,(b-a)*.5,r),m,k);}
float grain(vec2 q){return .07*sin(q.y*.9+sin(q.x*.11)*2.4)+.05*(h21(floor(q*vec2(.12,1.)))-.5);}
void leaf(vec3 p,vec3 c,float a,float s,float m,float k){vec3 q=p-c;q.xy=rot(a)*q.xy;A(max(ell(q,vec3(4.6*s,2.3*s,1.3*s)),-9.),m,k+(abs(q.y)<.35?-.16:0.)+q.y*.03);}
void bloom(vec3 p,vec3 c,float r,float m,float k){for(float i=0.;i<5.;i++){float a=i*1.256637;A(ell(p-c-vec3(cos(a)*r*.62,sin(a)*r*.62,0),vec3(r*.52,r*.52,r*.3)),m,k+i*.02);}A(sph(p-c-vec3(0,0,r*.3),r*.34),AMBERG,.2);}
void bulb(vec3 p,vec3 c,float r){A(sph(p-c,r),AMBERG,.2,.7);}
void crystal(vec3 p,vec3 c,vec3 d,float h,float r,float m,float k,float e){vec3 q=p-c;vec3 w=normalize(d);float t=dot(q,w);vec3 s=q-w*t;float a=atan(s.x,s.z);float l=length(s)*cos(mod(a,1.0472)-.5236);A(max(max(l-r*(1.-max(t-h*.6,0.)/(h*.44)),-t),t-h)*.8,m,k+(mod(floor(a/1.0472),2.)<1.?.16:-.08),e);}
void shroom(vec3 p,vec3 c,float h,float r,float m){A(cone(p,c,c+vec3(0,h,0),r*.36,r*.26),CREAM,0.);vec3 q=p-c-vec3(0,h,0);float d=max(ell(q,vec3(r,r*.72,r)),-q.y-.6);A(d,m,.02);for(float i=0.;i<5.;i++){float a=i*2.4+.5;A(sph(q-vec3(cos(a)*r*.62,r*(.34+.2*sin(i*3.)),sin(a)*r*.62),r*.15),CREAM,.2);}}
#ifdef PODIUM
void model(vec3 p){
  float a=atan(p.x,p.z),l=length(p.xz*vec2(1.,1.25));
#if WHO==0
  // a stump: bark, rings, moss coming over the edge, and somebody growing at the foot of it
  {float n=sin(a*17.)*.8+n3(vec3(a*7.,p.y*.12,3.))*2.2;float r=38.+max(6.-p.y,0.)*.55+n*.5;A(max(l-r,abs(p.y-8.)-11.)*.7,BARK,-.02+.14*sin(a*17.)+.1*(n3(vec3(a*26.,p.y*.2,1.))-.5));A(max(l-36.,abs(p.y-18.6)-1.)*.8,WOOD,.18+.13*sin(l*1.5+n3(p*.1)*3.));
   float m=20.2-7.*n3(vec3(a*4.,1.,2.))-3.*n3(vec3(a*11.,4.,2.));A(max(abs(l-38.2)-1.5,max(m-p.y,p.y-20.4))*.7,MOSS,.06+.2*n3(p*.8));
   shroom(p,vec3(-41,-2,14),9.,7.,CAPR);shroom(p,vec3(-49,-2,18),5.,4.6,CAPR);shroom(p,vec3(43,-2,16),6.,5.4,CORAL);leaf(p,vec3(37,17,20),-.5,1.2,LEAF,.1);leaf(p,vec3(43,13,19),.5,1.,LEAF,.02);leaf(p,vec3(-22,14,33),2.4,1.,LEAF,.1);leaf(p,vec3(-27,10,33),.6,1.,LEAF,.04);}
#elif WHO==1
  // a block sawn out of the ice, with the snow on it
  {vec3 q=p-vec3(0,7,0);float d=rbox(q,vec3(40,12,22),3.);d=max(d,dot(abs(q.xz),vec2(.8,.6))-41.);A(d,BLUEG,.02+.15*step(.62,n3(vec3(q.x*.09+q.y*.12,q.y*.03,2.)))-.12*step(q.y,-6.),.12);float s=n3(vec3(p.x*.11,1.,p.z*.1))*2.;A(smin(rbox(p-vec3(0,18.4,0),vec3(42,2.4+s*.3,24),2.4),max(rbox(p-vec3(0,16,2),vec3(42,3.+3.*sin(p.x*.32)+1.8*sin(p.x*.75+1.),22.6),2.),-9.),2.),SNOW,.16);
   for(float i=0.;i<7.;i++)A(cone(p,vec3(-33.+i*11.,14,23.5),vec3(-33.+i*11.,5.-4.*h11(i),23.5),1.8,.3),GLASS,.3,.1);crystal(p,vec3(-45,-3,14),vec3(-.35,1,.1),19.,5.,BLUEG,.06,.12);crystal(p,vec3(-51,-3,17),vec3(-.7,1,.1),11.,3.6,BLUEG,.06,.1);crystal(p,vec3(46,-3,15),vec3(.4,1,.1),15.,4.4,BLUEG,.06,.12);}
#elif WHO==2
  // a landing stage of dressed stone, with its two striped poles
  {vec3 q=p-vec3(0,8,0);float row=floor(p.y/6.6),j=mod(p.x+row*8.+200.,16.);A(rbox(q,vec3(39,11,21),1.2)+((abs(mod(p.y,6.6)-.2)<.5||j<.8)?.7:0.),STONE,-.03+.12*(h21(vec2(floor((p.x+row*8.+200.)/16.),row))-.5)+((mod(p.y,6.6)<.8||j<.9)?-.26:0.));rb(p,vec3(-43,16,-24),vec3(43,20,24),1.6,TILE,.12);A(torZ(p-vec3(0,7,22.6),4.,1.),BRASS,.12);A(sph(p-vec3(0,11,22.4),1.9),BRASS,.2);
   for(float s=-1.;s<2.;s+=2.){vec3 o=p-vec3(s*46.,0,8);float t=mod(p.y+atan(o.x,o.z)*2.6,12.)<6.?1.:0.;A(cylY(o-vec3(0,14,0),3.4,20.),t>.5?CORAL:CREAM,.08);A(sph(o-vec3(0,36,0),4.4),BRASS,.12);A(cylY(o-vec3(0,31.6,0),4.4,1.2),BRASS,-.05);}}
#elif WHO==3
  // a girder on its side: rivets, a warning stripe, and a gear either end
  {float st=mod(p.x+p.y+400.,12.)<6.?1.:0.;rb(p,vec3(-40,-3,-20),vec3(40,17,20),1.,STEEL,-.2);A(rbox(p-vec3(0,8,21),vec3(36,5,1.),.4),st>.5?AMBERG:INK,st>.5?-.04:.1);rb(p,vec3(-43,15.6,-23),vec3(43,20,24),.8,STEEL,.1);rb(p,vec3(-43,-3,-22),vec3(43,.6,23),.8,STEEL,-.06);for(float i=0.;i<9.;i++){A(sph(p-vec3(-38.+i*9.5,17.8,24),1.2),BRASS,.2);A(sph(p-vec3(-38.+i*9.5,-1.2,23),1.2),BRASS,.06);}
   for(float s=-1.;s<2.;s+=2.){vec3 o=p-vec3(s*45.,9.,16);float g=atan(o.x,o.y);A(max(cylZ(o,9.+1.6*smoothstep(-.2,.2,sin(g*10.)),2.4),-cylZ(o,3.,6.))*.8,BRASS,.02+.08*sin(length(o.xy)*1.4));}}
#elif WHO==4
  // the cap of a big mushroom
  {vec3 q=p-vec3(0,2,0);A(cone(p,vec3(0,-4,0),vec3(0,6,0),17.,13.),CREAM,-.06+.06*sin(a*20.));float d=max(ell(q-vec3(0,2,0),vec3(45,17,28)),2.-q.y+1.5*sin(a*9.));d=max(d,p.y-19.2-.6*n3(p*.1));A(d*.8,CAPR,.02);A(max(torY(q*vec3(1,1,1.6)-vec3(0,1.5,0),41.,1.6),-9.)*.7,CREAM,.1);for(float i=0.;i<11.;i++){float b=i*.62-3.1;vec3 c=vec3(sin(b)*37.,8.+4.*sin(i*2.3),cos(b)*23.);A(ell(q-c,vec3(4.4,2.9,2.6)),CREAM,.2);}
   bloom(p,vec3(-45,4,19),7.,BLUEG,.12);bloom(p,vec3(-53,-1,22),4.6,FLOW,.16);bloom(p,vec3(46,3,19),6.,FLOW,.16);leaf(p,vec3(-39,-1,24),.4,1.2,LEAF,.04);leaf(p,vec3(40,-2,24),2.7,1.2,LEAF,.04);}
#elif WHO==5
  // a flat rock, and what grows round it, lit from inside
  {float d=max(rbox(p-vec3(0,8,0),vec3(39,11,22),2.),dot(abs(p.xz),vec2(.72,.7))-37.);for(float i=0.;i<7.;i++){vec3 n=normalize(vec3(h11(i)-.5,h11(i+9.)*.5-.35,h11(i+4.)+.2));d=max(d,dot(p-vec3(0,8,0),n)-(20.+13.*abs(n.x)+3.*h11(i+2.)));}A(d*.8,ASPH,-.05+.12*n3(p*.25));A(max(abs(d+.3)-1.2,17.6-p.y)*.8,ASPH,.16);
   crystal(p,vec3(-41,-3,15),vec3(-.3,1,.1),27.,5.6,BLUEG,.06,.4);crystal(p,vec3(-49,-3,17),vec3(-.8,1,.2),15.,4.,LILAC,.06,.3);crystal(p,vec3(-34,-3,21),vec3(.1,1,.2),11.,3.4,LILAC,.06,.3);crystal(p,vec3(43,-3,15),vec3(.35,1,.1),22.,5.,LILAC,.06,.34);crystal(p,vec3(51,-3,17),vec3(.9,1,.2),13.,3.6,BLUEG,.06,.4);crystal(p,vec3(35,-3,22),vec3(-.1,1,.2),9.,3.,BLUEG,.06,.4);}
#elif WHO==6
  // a step of the platform with the red carpet on it, and the ropes
  {rb(p,vec3(-41,-3,-22),vec3(41,16,20),1.4,WOODD,.04+grain(p.xy));for(float i=-2.;i<3.;i++)A(max(rbox(p-vec3(i*16.,7,20.4),vec3(6,5,.9),.6),-rbox(p-vec3(i*16.,7,21.6),vec3(4.4,3.4,1.),.4)),BRASS,.06);rb(p,vec3(-43,15.4,-23),vec3(43,18.6,22.6),1.,BRASS,.04);rb(p,vec3(-39,17.6,-20),vec3(39,20.2,21),1.2,CORAL,.02+.06*sin(p.x*1.6));rb(p,vec3(-17,-3,19),vec3(17,19,23.6),1.2,CORAL,-.06+.05*sin(p.x*1.6));rb(p,vec3(-17,-3,20),vec3(-14.6,19,24),.4,BRASS,.16);rb(p,vec3(14.6,-3,20),vec3(17,19,24),.4,BRASS,.16);
   for(float s=-1.;s<2.;s+=2.){vec3 o=p-vec3(s*48.,0,12);A(cylY(o-vec3(0,-1.6,0),6.,1.6)-.4,BRASS,-.02);A(cylY(o-vec3(0,13,0),1.7,14.),BRASS,.1);A(sph(o-vec3(0,29,0),3.6),BRASS,.16);float x=abs(p.x);A(length(vec2(p.y-(24.-9.*sin(clamp((x-37.)/11.,0.,1.)*3.14)*.7),p.z-12.))-1.7+max(37.-x,0.)+max(x-48.,0.),CORAL,.04+.1*sin(x*1.3));}}
#elif WHO==7
  // the drum somebody stands on in a ring
  {float st=mod(a+.2,.5236)<.2618?1.:0.;float r=36.+max(17.-p.y,0.)*.32;A(max(l-r,abs(p.y-7.)-10.)*.8,st>.5?CORAL:CREAM,st>.5?-.02:-.06);for(float i=-3.;i<4.;i++){float b=i*.5236+.06;vec3 q=p-vec3(sin(b)*40.,7.4,cos(b)*40./1.25);q.xz=rot(b)*q.xz;float t=atan(q.x,q.y),k=length(q.xy);A(max(k-3.*(1.+.45*cos(t*5.)),abs(q.z)-1.)*.6,mod(i,2.)==0.?AMBERG:TEAL,.16);}
   A(max(torY(vec3(p.x,p.y-18.,p.z*1.25),37.,2.3),-9.)*.8,BRASS,.1);A(max(l-36.,abs(p.y-18.8)-1.2)*.8,FLOW,.1);A(torY(vec3(p.x,p.y+1.6,p.z*1.25),42.,2.)*.8,BRASS,-.02);for(float i=0.;i<16.;i++){float b=i*.3927;bulb(p,vec3(sin(b)*39.4,17.4,cos(b)*39.4/1.25),1.7);}}
#else
  // his own front step, swept, with one flower come up beside it
  {rb(p,vec3(-40,-3,-22),vec3(40,9,24),2.,TILE,-.16+.12*n3(p*.2));rb(p,vec3(-36,8,-22),vec3(36,20,17),2.,TILE,-.06+.12*n3(p*.2+4.));A(cap(p,vec3(44,-3,16),vec3(46,14,16),.9),LEAF,.06);leaf(p,vec3(41,3,17),.5,1.,LEAF,.06);bloom(p,vec3(46,17,17),6.,CAPR,.14);}
#endif
}
#endif
#ifdef STAND
void model(vec3 p){
  float a=atan(p.x,p.z),l=length(p.xz);
#if WHO==0
  A(cone(p,vec3(0,-3,0),vec3(1,12,0),4.6,3.2),CREAM,-.02);A(max(ell(p-vec3(0,10,0),vec3(15,9,12)),max(9.-p.y,p.y-17.2))*.8,CAPR,.02);A(max(length(p.xz/vec2(12.4,9.6))-1.,abs(p.y-17.)-.6)*6.,CREAM,.08);for(float i=0.;i<6.;i++){float b=i*1.05-2.6;A(ell(p-vec3(sin(b)*13.4,12.6+1.4*sin(i*3.),cos(b)*10.6),vec3(2.4,1.8,1.6)),CREAM,.2);}leaf(p,vec3(-7,-1,8),.5,.9,LEAF,.06);leaf(p,vec3(8,-1,8),2.6,.9,LEAF,.02);
#elif WHO==1
  crystal(p,vec3(0,-3,0),vec3(0,1,0),42.,8.5,BLUEG,.0,.06);R.x=max(R.x,p.y-14.);A(rbox(p-vec3(0,15.4,0),vec3(12,1.8+.4*sin(p.x*.8),9.6),1.6),SNOW,.16);for(float i=0.;i<4.;i++)A(cone(p,vec3(-9.+i*6.,14,8.6),vec3(-9.+i*6.,9.-3.*h11(i+3.),8.6),1.4,.3),GLASS,.3,.1);crystal(p,vec3(-9,-3,5),vec3(-.5,1,.2),9.,2.8,BLUEG,.06,.12);crystal(p,vec3(9,-3,5),vec3(.5,1,.2),7.,2.4,BLUEG,.06,.12);
#elif WHO==2
  A(max(l-(6.4+1.6*pow(abs(p.y-6.)/9.,2.)*2.),abs(p.y-5.5)-8.5)*.7,STONE,-.02+.1*sin(a*8.));A(cylY(p-vec3(0,-1.6,0),10.,1.4)-.4,TILE,0.);A(cylY(p-vec3(0,14.8,0),11.,1.8)-.4,TILE,.12);A(torY(p-vec3(0,12,0),8.4,1.),BRASS,.14);
#elif WHO==3
  A(cylY(p-vec3(0,5,0),4.6,8.),STEEL,-.1);{float g=smoothstep(-.2,.2,sin(a*10.));A(max(l-11.-2.*g,abs(p.y-14.4)-2.6)*.7,BRASS,.04);A(cylY(p-vec3(0,16.6,0),8.4,.6),STEEL,.16);}A(cylY(p-vec3(0,-1.4,0),9.,1.6)-.4,STEEL,-.02);for(float i=-1.;i<2.;i++)A(sph(p-vec3(i*5.6,-.8,8.4-abs(i)*1.6),1.1),BRASS,.16);
#elif WHO==4
  A(cap(p,vec3(0,-3,0),vec3(0,10,0),1.8),LEAF,.02);for(float i=0.;i<8.;i++){float b=i*.7854+.39;vec3 q=p-vec3(sin(b)*8.4,13.4,cos(b)*6.6);q.xz=rot(b)*q.xz;q.yz=rot(-.36)*q.yz;A(ell(q,vec3(4.6,1.7,6.2)),mod(i,2.)<1.?BLUEG:LILAC,.08);}A(max(length(p.xz/vec2(8,6.4))-1.,abs(p.y-15.6)-1.4)*5.,AMBERG,.02);leaf(p,vec3(-6,1,4),.6,1.2,LEAF,.08);leaf(p,vec3(6,0,4),2.5,1.2,LEAF,.02);
#elif WHO==5
  {float d=max(rbox(p-vec3(0,6,0),vec3(9,10,8),1.),dot(abs(p.xz),vec2(.7,.7))-9.6+abs(p.y-5.)*-.18);A(d*.8,ASPH,-.04+.12*n3(p*.4));A(rbox(p-vec3(0,15.6,0),vec3(12,1.4,9.6),.8),ASPH,.18);crystal(p,vec3(-10,-3,5),vec3(-.3,1,.2),14.,3.,LILAC,.06,.34);crystal(p,vec3(10,-3,5),vec3(.3,1,.2),11.,2.8,BLUEG,.06,.4);crystal(p,vec3(5,-3,9),vec3(.1,1,.3),6.,2.,LILAC,.06,.34);}
#elif WHO==6
  // two cases, one on the other
  rb(p,vec3(-12.4,-3,-9),vec3(12.4,7.6,8),1.6,LEATHER,.02);rb(p,vec3(-10.4,7.6,-8),vec3(10.4,17,7),1.6,TEAL,.02);for(float s=-1.;s<2.;s+=2.){rb(p,vec3(s*7.-1.2,-3,-9.4),vec3(s*7.+1.2,7.8,8.6),.4,BARK,.04);rb(p,vec3(s*6.-1.,7.4,-8.4),vec3(s*6.+1.,17.2,7.6),.4,LEATHER,.12);A(sph(p-vec3(s*7.,3,8.8),1.),BRASS,.2);A(sph(p-vec3(s*6.,12.4,7.8),1.),BRASS,.2);}A(torZ(p-vec3(0,4.4,8.6),2.,.7),BRASS,.12);A(rbox(p-vec3(0,12,7.4),vec3(2.6,2.,.5),.3),CREAM,.1);
#elif WHO==7
  {float r=7.6+p.y*.26,st=mod(a+.22,.7854)<.3927?1.:0.;A(max(l-r,abs(p.y-6.)-9.)*.8,st>.5?CORAL:CREAM,-.03);A(torY(p-vec3(0,15,0),12.,1.5),BRASS,.1);A(cylY(p-vec3(0,15.6,0),11.4,1.),FLOW,.12);for(float i=0.;i<10.;i++){float b=i*.6283;bulb(p,vec3(sin(b)*12.8,14.4,cos(b)*12.8),1.4);}}
#else
  rb(p,vec3(-11,-3,-8),vec3(11,3,8),.8,CORAL,-.12);rb(p,vec3(-9.6,-1.8,-7),vec3(9.6,1.8,8.4),.3,PAPER,.04+.1*sin(p.y*5.));rb(p,vec3(-9,3,-8),vec3(12,9.6,7),.8,TEAL,-.02);rb(p,vec3(-8,4.2,-7),vec3(10.6,8.4,7.4),.3,PAPER,.04+.1*sin(p.y*5.));rb(p,vec3(-11,9.6,-8),vec3(9.6,17,8),.8,WOODD,.04);rb(p,vec3(-9.6,11,-7),vec3(8.4,15.6,8.4),.3,PAPER,.04+.1*sin(p.y*5.));
#endif
}
#endif
#ifdef FRAME
// how much of the light its middle keeps off: words go on it
#define DARK .2
// q: from the edge in, u: along it
void model(vec3 p){
  vec2 s=abs(p.xy);bool side=s.x-64.>s.y-48.;float q=side?58.-s.x:42.-s.y,u=side?p.y:p.x;vec2 c=vec2(sign(p.x)*55.,sign(p.y)*39.);float in1=max(s.x-55.,s.y-39.),bar=abs(max(s.x-55.,s.y-39.));vec3 o=p-vec3(c,0);bool top=!side&&p.y>0.;
#define PLATE(m,k) A(max(in1-1.,abs(p.z+5.)-2.),m,(k)-DARK)
#if WHO==0
  {float pl=mod(p.y+300.,13.);PLATE(WOODD,-.17+.6*grain(p.xy)+(pl<1.2?-.14:0.));A((length(vec2(in1,p.z))-4.4+.6*n3(p*.3))*.8,BARK,.03+.16*sin(u*.5+n3(p*.3)*4.)*step(-1.,p.z)*.5);A(cap(o,vec3(-9.*sign(p.x),0,1.5),vec3(6.*sign(p.x),0,1.5),4.6),WOOD,.06+grain(p.xy));A(cylX(o-vec3(6.4*sign(p.x),0,1.5),3.9,.6),WOOD,.24);
   vec2 e=vec2(sign(p.x),sign(p.y));for(float i=0.;i<4.;i++){float t=i*3.9;leaf(p,vec3(c-e*vec2(t-4.,i*1.1-3.),6.5),.5+i*1.9+e.x,1.,LEAF,.02+.05*mod(i,3.));if(i<3.)leaf(p,vec3(c-e*vec2(-1.+1.6*sin(i*2.),t+2.),6.5),1.4+i*2.3,.9,LEAF,.06*mod(i+1.,3.));}shroom(p-vec3(c.x-e.x*7.,c.y+e.y*1.-3.,8.),vec3(0),5.,4.2,CAPR);}
#elif WHO==1
  PLATE(BLUEG,-.42+.1*step(.6,n3(vec3(p.x*.05+p.y*.08,p.y*.02,1.))));A((length(vec2(in1,p.z*.8))-4.2)*.8,WOOD,-.02+grain(side?p.xy:p.yx));A(rbox(o-vec3(0,0,2),vec3(6.4,6.4,3.6),1.4),WOOD,.1+grain(p.yx));A(sph(o-vec3(0,0,6),1.7),STEEL,.2);if(p.y>0.){float e=1.6*sin(p.x*.4)+1.*sin(p.x*.9+1.);A(max(rbox(vec3(max(s.x-60.,0.),p.y-44.5,p.z-1.),vec3(1.,3.6+e*.4,6.),2.6),-9.),SNOW,.16);A(cone(p,vec3(floor(p.x/8.)*8.+4.,40,5),vec3(floor(p.x/8.)*8.+4.,34.+3.*sin(floor(p.x/8.)*3.),5),1.6,.3)*.7,GLASS,.3,.1);}else crystal(p,vec3(c.x+sign(p.x)*2.,c.y-6.,5),vec3(-sign(p.x)*.3,1,.2),15.,3.6,BLUEG,.06,.14);
#elif WHO==2
  PLATE(TEAL,-.44+.06*step(.5,fract((p.x+p.y)*.0625))*step(.5,fract((p.x-p.y)*.0625)));{float t=mod(u+200.,13.)<6.5?1.:0.;A((length(vec2(in1,p.z))-4.)*.9,t>.5?CORAL:CREAM,.02);A(abs(in1+5.)-.9+max(abs(p.z)-2.,0.),BRASS,.12);A(sph(o-vec3(0,0,2),6.6),BRASS,.04);A(torZ(o-vec3(0,0,6),4.,1.),BRASS,.2);A(sph(o-vec3(0,0,7),2.2),CORAL,.2);}
#elif WHO==3
  PLATE(STEEL,-.52+.05*step(.5,fract(p.x*.125))*step(.5,fract(p.y*.125)));{float t=mod(u+(side?0.:q)+400.,13.)<6.5?1.:0.;A(rbox(vec3(in1,0,p.z),vec3(4.4,1.,3.),.6),side?STEEL:(t>.5?AMBERG:INK),side?.02:t>.5?-.05:.12);if(side)A(sph(vec3(in1,mod(p.y+6.5,13.)-6.5,p.z-3.),1.4),BRASS,.16);A(rbox(o-vec3(0,0,1.6),vec3(7.6,7.6,3.4),1.),STEEL,.1);float g=atan(o.x,o.y);A(max(cylZ(o-vec3(0,0,6),6.+1.2*smoothstep(-.2,.2,sin(g*8.)),1.4),-cylZ(o,2.2,20.))*.8,BRASS,.06);}
#elif WHO==4
  PLATE(PINK,-.52+.06*sin(length(p.xy-vec2(0,-60))*.4));A((length(vec2(in1+1.6*sin(u*.483),p.z))-2.2)*.8,LEAF,-.02);A((length(vec2(in1-1.6*sin(u*.483),p.z))-1.9)*.8,MOSS,.02);{float k=floor(u/6.5+.5)*6.5;vec3 a=side?vec3(c.x+3.*sin(k),k,3):vec3(k,c.y+3.*sin(k),3);if(abs(k)<(side?32.:48.))leaf(p,a,k,.9,LEAF,.1);}bloom(p,vec3(c,5),8.6,p.x*p.y>0.?BLUEG:FLOW,.1);bloom(p,vec3(c-sign(p.xy)*vec2(10,-1.),5),4.2,p.x*p.y>0.?FLOW:LILAC,.14);
#elif WHO==5
  PLATE(ASPH,-.38+.1*n3(vec3(floor(p.xy/3.),1.)));{float k=floor(u/13.)*13.+6.5;A((rbox(vec3(in1,u-k,p.z),vec3(4.2+1.2*h11(k),5.9,3.4),1.6))*.9,ASPH,.02+.14*h11(k+3.));vec2 e=sign(p.xy);crystal(p,vec3(c-e*3.,3),vec3(e*.9,.6),17.,4.6,BLUEG,.06,.4);crystal(p,vec3(c+e*vec2(-9,1),3),vec3(e*vec2(.15,1),.7),11.,3.4,LILAC,.06,.34);crystal(p,vec3(c+e*vec2(1,-9),3),vec3(e*vec2(1,.1),.7),10.,3.2,LILAC,.06,.34);}
#elif WHO==6
  PLATE(INK,-.02+((mod(p.y+300.,13.)<.9)?-.12:0.));A((length(vec2(in1,p.z*.8))-4.2)*.9,BRASS,-.06+.1*step(0.,sin(u*.966)));A(abs(in1+5.6)-.8+max(abs(p.z)-2.,0.),CORAL,.06);A(rbox(o-vec3(0,0,2),vec3(7,7,3.4),2.),BRASS,.04);{vec3 h=o-vec3(0,-.4,6);h.x=abs(h.x);A(min(sph((h-vec3(1.7,1.4,0)),2.5),cone(h,vec3(1.2,.6,0),vec3(0,-3.6,0),2.6,.5)),CORAL,.14);}
#elif WHO==7
  PLATE(WALLR,-.5+.05*step(.5,fract(p.x*.077)));{float t=mod(u+(in1)*.6+400.,13.)<6.5?1.:0.;A(rbox(vec3(in1,0,p.z),vec3(4.6,1.,2.6),1.4),t>.5?CORAL:CREAM,.02);float k=(floor(u/6.5)+.5)*6.5;bulb(vec3(in1,u-k,p.z),vec3(0,0,3.4),1.6);A(cylZ(o-vec3(0,0,2),8.,3.)-.5,BRASS,.04);float g=atan(o.x,o.y);A(max(length(o.xy)-3.7*(1.+.45*cos(g*5.)),abs(o.z-6.)-1.2)*.6,CORAL,.16);}
#else
  PLATE(WOODD,-.24+.6*grain(p.xy));A(rbox(vec3(in1,0,p.z),vec3(4.2,1.,2.6),1.),WOOD,-.04+grain(side?p.xy:p.yx));A(abs(in1+5.)-.7+max(abs(p.z)-2.,0.),BRASS,.06);A(rbox(o-vec3(0,0,1.6),vec3(6,6,2.8),1.),WOOD,.06+grain(p.yx));A(sph(o-vec3(0,0,4.4),2.),BRASS,.2);
#endif
}
#endif
#ifdef TOOTH
void model(vec3 p){bool w=P[0]>.5;float d=ell(p-vec3(0,3,0),vec3(8.4,6.6,6));d=smin(d,sph(p-vec3(-4,6,0),4.6),3.);d=smin(d,sph(p-vec3(4,6,0),4.6),3.);d=smin(d,cone(p,vec3(-4,1,0),vec3(-4.8,-8,0),3.8,1.6),3.);d=smin(d,cone(p,vec3(4,1,0),vec3(4.8,-8,0),3.8,1.6),3.);A(d,w?WHITE:ASPH,w?-.02:-.12);if(!w)A(max(d-.5,.56-n3(p*.42+2.)),BARK,-.04);else{A(ell(p-vec3(-4,6.4,4.4),vec3(1.8,2.6,1.)),SNOW,.6,.3);}}
#endif
