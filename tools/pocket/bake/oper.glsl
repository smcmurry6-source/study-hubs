// The going-down page (src/boards/pocket/ui/oper.js): the operatory at night, near to. ROOM: the wall behind the chair, y 0 is the tray's top. LAMPO: the light over the chair. TRAY: what Timmy stands on.
// SEAT: the chair with that place's patient in it, after cast.glsl, whose own picture is called `under` there.
#ifdef SEAT
#undef model
#endif
#ifndef WHO
#define WHO 0
#endif
#if WHO==1
#define MUP 1.6
#define MZ 4.6
#else
#define MUP 0.
#define MZ 0.
#endif
void rb(vec3 p,vec3 a,vec3 b,float r,float m,float k){A(rbox(p-(a+b)*.5,(b-a)*.5,r),m,k);}
float grain(vec2 q){return .07*sin(q.y*.9+sin(q.x*.11)*2.4)+.05*(h21(floor(q*vec2(.12,1.)))-.5);}
float frameZ(vec3 p,vec2 s,float w,float d){return max(rbox(p,vec3(s+w,d),.8),-box(p,vec3(s,d+4.)));}
#ifdef ROOM
void jar(vec3 c,float r,float h,float m,float k){A(cylY(c-vec3(0,h,0),r,h)-.5,GLASS,.08+(c.y<h*1.2?-.12:.22)+(abs(c.x+r*.5)<.8?.3:0.));A(cylY(c-vec3(0,h*2.+1.6,0),r+.6,1.6)-.3,m,.12);A(sph(c-vec3(0,h*2.+4.4,0),1.6),m,.25);if(k>0.)for(float i=0.;i<4.;i++)A(cap(c,vec3(-r*.5+i*r*.33,2.,r*.6),vec3(-r*.6+i*r*.42,h*2.6+i*1.7-3.*mod(i,2.),r*.5),1.1),mod(i,2.)<1.?CORAL:WHITE,.12);}
void model(vec3 p){
  float hole=max(abs(p.x+66.)-49.,abs(p.y-112.)-47.);
  // the wall: paper above, a rail, tile below
  {float w=p.z+46.;bool t=p.y<34.;float st=mod(p.x+600.,30.);A(max(max(w,-p.z-52.),-hole),t?TILEB:WALLB,t?((mod(p.x+600.,15.)<1.||mod(p.y+90.,15.)<1.)?-.24:-.02):-.05+(st<1.4?.12:0.)+(length(vec2(abs(st-15.6)-2.4*step(.0,mod(p.y,30.)-15.),mod(p.y,30.)-15.)/vec2(2.2,4.6))<1.?.17:0.));
   rb(p,vec3(-400,34,-46),vec3(400,39,-41),1.2,WOOD,.12+grain(p.yx));}
  // the window: what's out there is put in afterwards
  {vec3 w=p-vec3(-66,112,-44);A(frameZ(w,vec2(49,47),7.,4.),WOOD,.12+grain(abs(w.x)>49.?w.xy:w.yx));rb(w,vec3(-61,-59,-3),vec3(61,-54,13),1.4,WOOD,.22+grain(p.yx));rb(w,vec3(-1.6,-47,-2),vec3(1.6,47,2),.5,WOOD,.06);rb(w,vec3(-49,8,-2),vec3(49,11.4,2),.5,WOOD,.06);
   // a blind pulled up, two curtains tied back, and a little cactus on the sill
   for(float i=0.;i<4.;i++)rb(w,vec3(-48,43.-i*3.6,-1),vec3(48,45.6-i*3.6,4),.4,CREAM,-.06-.03*i);A(cap(w,vec3(38,30,4),vec3(38,2,4),.6),CREAM,.05);A(sph(w-vec3(38,0,4),2.),CORAL,.1);
   for(float s=-1.;s<2.;s+=2.){vec3 q=w;q.x*=s;float y=q.y,in_=y>-14.?mix(52.,32.,smoothstep(-14.,56.,y)):mix(48.,52.,smoothstep(-60.,-14.,y));float f=2.2*sin(q.x*.85+y*.02);A(max(max(in_-q.x,q.x-68.),max(abs(q.z-8.)-3.-f*.7,max(y-60.,-y-62.)))*.6,CORAL,-.16+.14*sin(q.x*.85+y*.02));A(rbox(q-vec3(58,-14,8),vec3(11,2.4,6.4),1.6),BRASS,.12);}
   A(cap(w,vec3(-74,60,7),vec3(74,60,7),2.),BRASS,.12);A(sph(vec3(abs(w.x),w.yz)-vec3(75,60,7),4.),BRASS,.2);
   {vec3 c=w-vec3(-32,-54,6);A(cone(c,vec3(0,1,0),vec3(0,9,0),5.,7.),CORAL,.05+(abs(c.y-8.5)<1.4?.18:0.));A(cap(c,vec3(0,10,0),vec3(0,24,0),5.),PINE,(mod(atan(c.x,c.z)*5.,2.)<.8?.2:-.06));A(cap(c,vec3(4,15,0),vec3(10,17,0),2.6),PINE,.06);A(cap(c,vec3(10,17,0),vec3(10,22,0),2.6),PINE,.12);A(sph(c-vec3(0,30,2),2.8),PINK,.3);}}
  // to the right: a chart on the wall, and the screen on its arm
  {vec3 c=p-vec3(92,116,-40);A(cap(p,vec3(92,86,-40),vec3(92,60,-34),2.6),STEEL,.02);A(rbox(c,vec3(35,26,3.),2.4),INK,.24);A(rbox(c-vec3(0,1,2.),vec3(31.6,22.,1.6),.8),BLUEG,.05,.2);A(sph(c-vec3(28,-23.6,3.2),1.),SLIME,.6,.9);}
  // left: a counter with a sink, open shelves over it
  {vec3 d=p-vec3(-238,0,-22);rb(d,vec3(-110,18,-24),vec3(96,24,18),1.4,STONE,.2);rb(d,vec3(-106,-90,-24),vec3(92,19,13),1.,TEAL,-.08);for(float i=0.;i<5.;i++){vec3 c=d-vec3(-86.+i*39.5,-12.,13.6);A(max(rbox(c,vec3(17.6,26.,1.4),.8),-rbox(c-vec3(0,0,1.6),vec3(13.4,21.,1.2),.5)),TEAL,.1);A(cap(c,vec3(-5,20,2.6),vec3(5,20,2.6),1.2),BRASS,.3);}
   A(max(ell(d-vec3(30,24.6,0),vec3(25,5.,15.)),-ell(d-vec3(30,27.,0),vec3(22,6.4,12.6))),WHITE,.06);A(min(cap(d,vec3(30,24,-17),vec3(30,46,-17),2.2),min(cap(d,vec3(30,46,-17),vec3(30,49,-6),2.),cap(d,vec3(30,49,-6),vec3(30,42,-3),1.9))),STEEL,.2);for(float s=-1.;s<2.;s+=2.)A(cap(d,vec3(30.+s*10.,24,-16),vec3(30.+s*10.,30,-16),1.8),STEEL,.2);
   jar(d-vec3(-26,24,-4),6.,8.,BRASS,1.);jar(d-vec3(-46,24,-8),6.,6.,CORAL,0.);A(rbox(d-vec3(-78,33,-6),vec3(13,9,9),3.),CREAM,.05);A(cylZ(d-vec3(-78,34,3.4),4.6,.8),GLASS,.2);
   for(float k=0.;k<2.;k++){vec3 c=d-vec3(-8,78.+k*46.,-16);rb(c,vec3(-88,-2,-7),vec3(76,1.6,10),.9,WOOD,.16+grain(p.yx));for(float s=-1.;s<2.;s+=2.)A(cap(c,vec3(s*66.-6.,-2,6),vec3(s*66.-6.,-12,-6),1.4),BRASS,.05);
    for(float i=0.;i<13.;i++){float w=6.6+2.*h11(i+k*9.),x=-80.+i*8.6,h=20.+9.*h11(i*1.7+k*5.),m=mod(i*2.+k*3.,5.);if((k<1.&&i>7.)||(k>.5&&i<4.))continue;rb(c,vec3(x,1.6,-3),vec3(x+w,1.6+h,8),.7,m<1.?CORAL:m<2.?LILAC:m<3.?MOSS:m<4.?LEATHER:CLOTH2,.02+(abs(c.y-h+3.)<1.1||abs(c.y-6.)<.8?.24:0.));}
    if(k<1.){jar(c-vec3(14,1.6,2),6.,9.,TEAL,0.);jar(c-vec3(34,1.6,2),5.,6.,BRASS,1.);vec3 t=c-vec3(58,17,2);float d=rbox(t-vec3(0,4,0),vec3(9.5,7.5,7),5.);for(float s=-1.;s<2.;s+=2.)d=smin(d,cone(t,vec3(s*5.,-2,0),vec3(s*6.,-14,0),4.,1.6),4.);A(smax(d,-cap(t,vec3(-14,13.,0),vec3(14,13.,0),3.),3.),ENAMEL,.14);}
    else{vec3 t=c-vec3(-68,1.6,2);A(cone(t,vec3(0,1,0),vec3(0,11,0),6.,8.),CREAM,.05);for(float i=0.;i<11.;i++){float a=i*2.4,l=9.+8.*h11(i);vec3 e=vec3(cos(a)*l*1.1,11.+l*(i<5.?.8:-.7),abs(sin(a))*l*.5+4.);A(cap(t,vec3(0,11,2),e,.8),LEAF,-.1);A(ell(t-e,vec3(4.4,5.4,2.6)),LEAF,.14*sin(i*3.));}}}}
  // right: tall cupboards, a clock, a certificate and a plant
  {vec3 d=p-vec3(252,0,-24);rb(d,vec3(-92,-90,-22),vec3(110,150,14),1.2,TEAL,-.08);rb(d,vec3(-97,148,-24),vec3(115,156,19),1.6,WOOD,.16+grain(p.yx));for(float i=0.;i<4.;i++){vec3 c=d-vec3(-67.+i*50.,96.,14.6);A(max(rbox(c,vec3(22.4,48.,1.6),.8),-rbox(c-vec3(0,0,1.8),vec3(17.6,42.6,1.4),.5)),TEAL,.1);A(rbox(c-vec3(0,0,.2),vec3(17.4,42.4,.6),.2),GLASS,-.34+(abs(c.x*.7+c.y*.4-6.)<2.4?.14:0.));A(cap(c,vec3(mod(i,2.)<1.?17.:-17.,-39,3),vec3(mod(i,2.)<1.?17.:-17.,-30,3),1.3),BRASS,.3);for(float k=0.;k<3.;k++){float m=mod(i+k,3.);A(rbox(c-vec3(-8.+6.*m,-34.+k*28.,.6),vec3(5.,7.+2.*m,.8),.4),m<1.?CREAM:m<2.?CORAL:LILAC,-.18);A(rbox(c-vec3(7.-3.*m,-35.+k*28.,.6),vec3(3.6,6.,.8),.4),m<1.?LEATHER:MOSS,-.18);A(box(c-vec3(0,-42.6+k*28.,.8),vec3(17.4,1.,.8)),WOOD,-.1);}
    vec3 e=d-vec3(-67.+i*50.,4.,14.6);for(float k=0.;k<2.;k++){A(rbox(e-vec3(0,24.-k*30.,0),vec3(22.4,12.4,1.6),.8),TEAL,.08);A(cap(e,vec3(-6,24.-k*30.,3),vec3(6,24.-k*30.,3),1.4),BRASS,.3);}}}
  {vec3 c=p-vec3(24,150,-42);A(cylZ(c,14.,3.)-.6,BRASS,.12);A(cylZ(c-vec3(0,0,2.4),11.4,1.6),PAPER,(length(c.xy)>8.6&&mod(atan(c.x,c.y)+.13,.5236)<.26?-.6:.16));A(cap(c,vec3(0,0,5),vec3(5.4,3.6,5),.9),INK,-.3);A(cap(c,vec3(0,0,5),vec3(-1.6,-8.,5),.7),INK,-.3);A(sph(c-vec3(0,0,5),1.4),CORAL,.2);}
}
#endif
#ifdef LAMPO
/* P: 0 how far round its arm has swung (0: over the chair), 1 lit */
void model(vec3 p){
  float s=P[0];vec3 e=vec3(46.+s*26.,58.-abs(s)*4.,-14.),n=vec3(s*34.,20.+abs(s)*5.,-4.);
  A(cap(p,vec3(e.x,190,-14.),e,2.6),STEEL,.12);A(cap(p,e,n,3.4),CREAM,.12+(abs(length(p.xy-e.xy)-20.)<1.?-.3:0.));A(cylZ(p-e,6.,4.6)-.8,STEEL,.16);A(cylZ(p-e-vec3(0,0,5.6),3.,.8),TEAL,.2);A(sph(p-n,4.8),STEEL,.18);
  vec3 c=p-vec3(s*34.,0,0);c.xy=rot(-s*.5)*c.xy;c.yz=rot(-.5)*c.yz;
  // the head: a wide shell, a lens with a ring of teal, and a handle either side
  A(max(ell(c-vec3(0,2,0),vec3(41,18.,24)),-c.y-3.),CREAM,.12+(abs(abs(c.x)-22.)<.8?-.2:0.));A(max(ell(c-vec3(0,1.,0),vec3(42,18.6,25)),abs(c.y+2.6)-1.9),TEAL,.08);
  A(max(ell(c-vec3(0,-4.,0),vec3(36,5.6,20)),c.y+3.6),P[1]>.5?WHITE:GLASS,P[1]>.5?.5:-.2+(abs(mod(c.x,9.)-4.5)<.8?-.2:0.),P[1]>.5?1.:0.);
  for(float i=-1.;i<2.;i+=2.){A(cap(c,vec3(i*39.,-1,4),vec3(i*49.,-7,8),1.9),STEEL,.14);A(cap(c,vec3(i*49.,-7,8),vec3(i*52.,-16,9),2.9),TEAL,mod(c.y,3.)<1.?-.2:.1);}
}
#endif
#ifdef TRAY
void model(vec3 p){
  // a steel tray with a lip, a napkin, and what you'd want on it
  {vec2 q=abs(p.xz)-vec2(124.,27.)+10.;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-10.;float o=max(d,abs(p.y+4.)-4.6);A(max(o,-max(d+3.4,-p.y-3.))*.8,STEEL,.1+(p.y>-.6?.2:0.));A(max(d+2.,abs(p.y+3.4)-.6),STEEL,.16+.05*sin(p.x*.4));}
  {vec2 q=abs(p.xz)-vec2(121.,24.);A(max(max(q.x,q.y),abs(p.y+9.8)-1.8)*.8,TEAL,.0);}
  
  rb(p,vec3(-30,-3,-19),vec3(112,-1.6,21),.5,PAPER,.06+(abs(abs(p.z)-15.)<.9?-.2:0.)+(mod(p.x,5.)<.7||mod(p.z,5.)<.7?-.05:0.));
  // laid out in a row: a mirror, a probe and a scaler, all pointing away
  for(float i=0.;i<4.;i++){vec3 q=p-vec3(56.+i*12.,.6,2);q.xz=rot(.1-.05*i)*q.xz;A(cap(q,vec3(0,0,14),vec3(0,0,-6),1.7),i==0.?CORAL:i==2.?TEAL:STEEL,mod(q.z,3.)<1.?-.2:.16);A(cap(q,vec3(0,0,-6),vec3(0,1,-15),.9),STEEL,.2);if(i<.5)A(cylY(q-vec3(0,2.4,-18),4.6,.8)-.3,GLASS,.34);else A(cap(q,vec3(0,1,-15),vec3(2.4,3.4,-18),.8),STEEL,.24);}
  // a cup, cotton rolls, and a typodont tooth somebody left
  {vec3 c=p-vec3(-100,-2,-4);A(max(cone(c,vec3(0,0,0),vec3(0,17,0),7.,8.8),max(c.y-17.,-max(cone(c,vec3(0,2,0),vec3(0,18,0),5.6,7.6),2.-c.y)))*.8,BLUEG,.14+(abs(c.y-9.)<2.?.2:0.));A(cylY(c-vec3(0,14.,0),7.2,.6),WATER,.2);}
  for(float i=0.;i<3.;i++){vec3 c=p-vec3(-76.+i*2.5-3.*step(1.5,i),i>1.5?4.:0.,6.+i*7.-14.*step(1.5,i)+4.);A(cylX(c,8.,3.)-.8,WHITE,.02+.1*sin(c.x*1.1+c.y));}
}
#endif
#ifdef SEAT
/* the chair, leaning back a little, with somebody in it. P: as in cast.glsl, and 9 how far back the head's tipped */
void model(vec3 p){
  vec3 c=p;c.yz=rot(.16)*c.yz;
  // the back: a shell, a cushion with seams, wings
  {float w=52.-max(0.,c.y+10.)*.34-max(0.,-c.y-60.)*.1;vec3 q=c-vec3(0,-34,-30);A(rbox(vec3(q.x*52./w,q.yz),vec3(54,54,7),7.)*.8,CREAM,.04);q.z-=7.;A(rbox(vec3(q.x*52./w,q.yz),vec3(47,50,6.5),6.4)*.8,TEAL,.0+(abs(abs(q.x)-24.*w/52.)<.9||abs(q.y-14.)<.9?-.3:0.)+(length(vec2(abs(q.x)-24.*w/52.,q.y-14.))<2.2?.3:0.));}
  // two posts and the headrest
  for(float i=-1.;i<2.;i+=2.)A(cap(c,vec3(i*9.,14,-28),vec3(i*9.,34,-28),2.2),STEEL,.15);{vec3 q=c-vec3(0,30,-21);q.z+=q.x*q.x*-.006;A(rbox(q,vec3(27,14.5,7),6.8)*.8,TEAL,.12+(abs(abs(q.y)-10.6)<.8?-.26:0.));}
  // arms, padded
  for(float i=-1.;i<2.;i+=2.){vec3 q=c-vec3(i*63.,-56,10);A(rbox(q,vec3(8.5,6,34),5.6),TEAL,.12);A(rbox(q-vec3(0,-9,0),vec3(6.5,5,32),3.),CREAM,.0);}
  // whoever it is, a size up, in a paper bib on its chain
  vec3 u=(p-vec3(0,0,6))/1.22;vec4 keep=R;keep.x/=1.22;R=keep;
#ifdef SMALL
  u.y+=6.;
#endif
  float th=P[9];vec3 k=u-vec3(0,-8,0);if(k.y>0.)k.yz=rot(-th*smoothstep(0.,12.,k.y))*k.yz;u=k+vec3(0,-8,0);
  under(u);
  {vec3 b=u-vec3(0,-38,0);float d=smin(ell(b,vec3(34,27,20.5)),cap(b,vec3(-23,8,0),vec3(23,8,0),13.4),10.)-1.6;vec2 q=abs(b.xy-vec2(0,-6.))-vec2(18.5,15.5)+3.;float w=length(max(q,0.))+min(max(q.x,q.y),0.)-3.;A(max(max(d,-d-3.),max(w,-b.z))*.8,PAPER,.24+(mod(b.y,4.4)<1.?-.14:0.));A(max(max(d-.4,-d-3.),max(abs(w)-.8,-b.z))*.8,CLOTH2,.25);
   for(float i=-1.;i<2.;i+=2.){vec3 e=b-vec3(i*16.5,9.6,18.4);A(rbox(e,vec3(2.2,3.,1.6),.6),STEEL,.3);for(float j=0.;j<6.;j++)A(sph(b-mix(vec3(i*17.4,12.,17.4),vec3(i*13.,25.,6.),j/5.)-vec3(i*2.*sin(j/5.*PI),0,0),1.15),STEEL,.35);}}
  R.x*=1.22;
}
#endif
