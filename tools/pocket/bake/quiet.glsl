/* Past Depth 6 (DP-18c2): eight pictures with no words, one to a region, from the forty years they went down together (docs/boards/game/FINALE.md). Each is one model, so whatever touches touches, and each is on its own region's sheet.
   After sweet.glsl and finale.glsl, which lend Sweet and the helpers. One pixel to a unit, the ground at y 0, the same sizes as the films: Dr. Linwood 70 high, Sweet 29. P is what each scene says it is */
#define SW .42
/* Dr. Linwood as he was. Set these, then doc(): his hands, and (standing) his feet; mouth, brows, eyes shut, where they look (EY), nod, turn of the head (+ to his left, our right), tilt of it, lean, seated, what color his hair's got to, whether he has his coat on, and how wet it is */
vec3 HR,HL,FL,FR;float MO,BR,SH,ND,TN,TI,LN,SI,HA,CO,WE;vec2 EY;
void him(float hair){HR=vec3(11,24,7);HL=vec3(-11,24,7);FL=vec3(-4,2.6,0);FR=vec3(4,2.6,1.);MO=BR=SH=ND=TN=TI=LN=SI=WE=0.;CO=1.;HA=hair;EY=vec2(0);}
void face(vec3 h){
  h.xy=rot(TI)*h.xy;h.xz=rot(TN)*h.xz;h.yz=rot(ND)*h.yz;
  A(smin(ell(h-vec3(0,1.,0),vec3(9.,10.6,9.4)),ell(h-vec3(0,-6.6,1.6),vec3(6.4,6.,7.)),4.),SKIN1,.1);A(ell(h-vec3(0,-1.8,10.2),vec3(2.3,2.9,3.2)),SKIN1,.22);
  for(float s=-1.;s<2.;s+=2.){A(ell(h-vec3(s*9.4,-.8,-.4),vec3(2.2,3.4,2.6)),SKIN1);vec3 e=h-vec3(s*3.8+EY.x,1.2+EY.y,9.);
    if(SH>.5)A(max(abs(length(e.xy-vec2(0,1.4))-2.2)-.55,max(e.y-.4,abs(e.z)-1.6)),INK);else{A(ell(e,vec3(1.35,1.9,1.2)),INK,-.2);A(sph(e-vec3(-.4,.8,1.1),.55),WHITE,.6,.3);}
    A(ell(h-vec3(s*6.2,-3.8,6.8),vec3(2.,1.4,1.6)),CORAL,.24);A(cap(h,vec3(s*6.2,5.2+max(BR,0.)*.9+min(BR,0.)*1.2,8.),vec3(s*2.,5.4+max(BR,0.)*1.4-min(BR,0.)*1.2,9.8),1.1),HA,-.04);
    A(max(torZ(h-vec3(s*3.8,-.2,10.4),2.9,.5),h.y-1.),BRASS,.15);A(cap(h,vec3(s*6.6,.6,10.),vec3(s*9.4,1.2,1.),.4),BRASS,-.05);
    A(cone(h,vec3(s*.8,-4.6,10.2),vec3(s*4.4,-6.+BR*.7,8.),1.7,.7),HA,.06);}
  A(cap(h,vec3(-1.,.4,10.8),vec3(1.,.4,10.8),.45),BRASS,.1);
  if(MO>.15)A(ell(h-vec3(0,-7.6-MO*.6,8.4),vec3(2.4,.8+1.6*MO,1.8)),MOUTH,-.2);else if(BR>.2)A(max(abs(length(h.xy-vec2(0,-4.6))-3.9)-.55,max(h.y+6.8,abs(h.z-8.4)-2.)),MOUTH);
  // all his own hair, with a side to it, and a bit at the back that never lay down
  float st=.12*sin(h.x*1.5+h.y*.5);float w=WE>.5?.0:1.;if(HA==WHITE){for(float s=-1.;s<2.;s+=2.)for(float i=0.;i<4.;i++)A(ell(h-vec3(s*(8.8+.8*sin(i*2.)),5.4-i*2.6,-2.4-i*.5),vec3(3.2,3.1,4.4)),WHITE,-.08+.1*mod(i,2.));A(max(ell(h-vec3(0,2.6,-2.6),vec3(10.,10.4,9.6)),h.z+1.),WHITE,-.05+st);A(cap(h,vec3(-3.,11.2,1.),vec3(3.4,12.6,-2.),.8),WHITE);return;}
  A(max(ell(h-vec3(0,3.2,-1.6),vec3(10.4,10.6+w,10.4)),max(h.z-2.8-max(0.,h.y-7.)*2.2-.9*sin(h.x*.9),-h.y-3.-.6*h.z)),HA,st);
  if(WE>.5)for(float i=0.;i<4.;i++)A(cone(h,vec3(-5.+i*3.,11.-abs(i-1.5),6.),vec3(-6.4+i*3.6,6.6-mod(i,2.)*1.4,9.6),1.6,.5),HA,.1);else{A(ell(h-vec3(3.,11.6,4.4),vec3(6.4,3.4,4.6)),HA,st+.08);A(cone(h,vec3(-3.,11.4,-5.),vec3(-6.4,14.2,-7.4),2.,.6),HA,.1);}
}
void limb(vec3 p,vec3 a,vec3 b,float s,float m){vec3 e=mix(a,b,.5)+vec3(s*2.2,-3.,-1.6)*clamp(2.-length(b-a)*.06,0.,1.);A(min(cone(p,a,e,3.7,3.3),cone(p,e,b,3.3,3.)),m,-.02-WE*(n3(p*.4)>.5?.2:0.));A(cone(p,b-normalize(b-e)*1.4,b,3.5,3.4),m,.14);A(sph(p-b-normalize(b-e)*2.8,2.9),SKIN1,.1);}
void doc(vec3 p){
  float cl=CO>.5?ROPE:CREAM;vec3 q=p;if(SI>.5)q.y-=2.,q.z+=3.;
  if(SI>.5){vec3 kl=vec3(-5.,21,13),kr=vec3(5.,21,13);A(min(min(cone(p,vec3(-4.4,20,-2),kl,4.6,4.),cone(p,vec3(4.4,20,-2),kr,4.6,4.)),min(cone(p,kl,FL,4.,3.),cone(p,kr,FR,4.,3.))),ASPH,.06);}
  else A(min(cone(p,vec3(-3.6,25,0),FL,4.4,3.1),cone(p,vec3(3.6,25,0),FR,4.4,3.1)),ASPH,-.02-WE*.1);
  for(float s=-1.;s<2.;s+=2.){vec3 f=s<0.?FL:FR;A(max(ell(p-f-vec3(.6*s,-1.,2.2),vec3(3.6,2.9,5.6)),-(p.y-f.y+2.6)),WOODD,.1);}
  vec3 b=q;b.xy=rot(LN)*(b.xy-vec2(0,24))+vec2(0,24);float lo=SI>.5?20.:CO>.5?12.:22.;
  float d=max(cone(b,vec3(0,lo+3.,0),vec3(0,43,0),CO>.5?10.6:9.,7.8),lo-b.y);d=min(d,cap(b,vec3(-5.,43.4,0),vec3(5.,43.4,0),5.2));
  A(d*.9,cl,.02+.05*sin(b.x*1.2)*sin(b.y*1.2)-WE*(n3(b*.3)+b.y*.012>.8?.24:0.));
  float vee=abs(b.x)-max(0.,(b.y-32.)*(CO>.5?.42:.3));
  if(CO>.5){A(max(d-.5,max(vee,-b.z)),WHITE);A(max(d-.5,max(abs(b.x)-.5,max(-b.z,b.y-34.))),INK,.1);for(float i=0.;i<3.;i++)A(sph(b-vec3(1.8,30.-i*5.4,10.+i*.3),1.2),WOODD,.1);for(float s=-1.;s<2.;s+=2.){vec3 c=b-vec3(s*4.8,41.6,6.2);c.xy=rot(s*.6)*c.xy;A(rbox(c,vec3(2.8,4.6,1.),.8),ROPE,.22);}}
  else{A(max(d-.7,max(max(vee,-vee-6.),max(-b.z,b.y-60.))*1.),CREAM,.05);A(max(d-.9,max(-vee,b.y-41.)),MOSS,-.1+(abs(b.x)<.6?-.2:0.)+.06*sin(b.y*2.));for(float i=0.;i<3.;i++)A(sph(b-vec3(1.4,31.-i*3.6,9.6),.9),BRASS,.25);}
  A(max(d-1.3,max(abs(b.x)-1.4,max(33.-b.y,-b.z))),CORAL,.08+(mod(b.y+b.x,3.)<1.?.25:0.));
  limb(b,vec3(7.6,42.4,.6),HR,1.,cl);limb(b,vec3(-7.6,42.4,.6),HL,-1.,cl);
  A(cone(b,vec3(0,44,0),vec3(0,50,1),4.4,4.),SKIN1,-.12);face(b-vec3(0,57.5,3.));
}
vec3 turn(vec3 p,float a){p.xz=rot(a)*p.xz;return p;}
void lump(vec3 p,float t,float mo,vec2 lk,float lid,float al,float ar){p/=SW;R.x/=SW;sweet(p,t,mo,lk,lid,al,ar);R.x*=SW;}
#ifdef Q_GUM
/* Gumwood. A very large umbrella, over a very small germ. P: 0 where the drops are, 1 breath, 2 it's pleased */
void model(vec3 p){
  float t=P[0];him(HAIR);WE=1.;BR=.9;ND=.2;TN=-.1;LN=.08;
  vec3 at=vec3(-20,0,0);float a=-.62;vec3 q=turn(p-at,a);vec3 hand=vec3(17,45,12);HR=turn(hand-at,a)-vec3(0,0,0);HL=vec3(-9,24,8);FR=vec3(5,2.6,3);doc(q);
  // the umbrella, all of it on the other side of him
  vec3 top=vec3(38,86.+.5*sin(P[1]),2),ax=normalize(top-hand);A(cap(p,hand-ax*7.,top+ax*6.,1.1),WOOD,.15);A(max(torZ(p-hand+ax*7.-vec3(2.6,0,0),2.7,1.1),p.y-hand.y+ax.y*7.),WOOD,.2);
  vec3 u=normalize(cross(ax,vec3(0,0,1))),v=cross(u,ax),r=p-top;vec3 c=vec3(dot(r,u),dot(r,ax),dot(r,v));float an=atan(c.z,c.x),rr=length(c.xz),rib=abs(fract(an/PI*4.)-.5);
  float dome=length(vec2(rr,(c.y+34.)*1.2))-41.;A(max(abs(dome)-.8,-c.y-18.+3.4*rib)*.72,CORAL,.05+(rib>.46?-.24:0.)+(dome<0.?-.16:0.)+.05*sin(an*8.));
  for(float i=0.;i<8.;i++){float g=(i+.5)*PI/4.;vec3 e=top+u*cos(g)*37.+v*sin(g)*37.-ax*17.4;A(sph(p-e,1.4),BRASS,.25);}A(sph(p-top-ax*6.,1.8),BRASS,.3);
  // the germ: about as high as a boot, and dry
  {vec3 g=p-vec3(41,0,8);float k=1.+.03*sin(P[1]);float d=smin(ell(g-vec3(0,7.4*k,0),vec3(8.4,7.6*k,7.4)),min(ell(g-vec3(-4,1.4,3),vec3(3.6,1.8,4.4)),ell(g-vec3(4,1.4,3),vec3(3.6,1.8,4.4))),1.6);d=smin(d,min(cone(g,vec3(-7,8,2),vec3(-10.6,P[2]>.5?14.:6.,5),1.9,1.5),cone(g,vec3(7,8,2),vec3(10.4,P[2]>.5?13.:5.6,5),1.9,1.5)),1.);d=smin(d,cone(g,vec3(1,13,0),vec3(3,18.4,0),1.8,.7),1.6);
   A(max(d,-g.y),n3(g*.42+3.)>.66?SPOT:SLIME,.08);for(float s=-1.;s<2.;s+=2.){vec3 e=g-vec3(-1.6+s*3.3,9.6,6.);A(sph(e,2.9),EYEW,.14);A(sph(e-vec3(-1.1,1.1,1.8),1.5),INK,-.2);A(sph(e-vec3(-1.5,2.,2.9),.6),WHITE,.6,.3);}A(max(abs(length(g.xy-vec2(-1.6,6.4))-2.4)-.5,max(g.y-5.6,abs(g.z-7.2)-1.4)),MOUTH);}
  // where he's standing, and what comes off him
  {vec3 w=p-vec3(-20,0,4);float e=1.+.12*sin(atan(w.z,w.x)*3.+1.)+.07*sin(atan(w.z,w.x)*7.);A(max(length(w.xz/vec2(25.,13.))-e,0.)*9.+abs(w.y)*.9-.6,BLUEG,.12+(abs(length(w.xz/vec2(25.,13.))-.45-.12*t)<.05?.35:0.));}
  for(float i=0.;i<7.;i++){float f=fract(t*.25+h11(i*3.)),x=-34.+i*4.7;vec3 s=vec3(x,(i==4.?46.:i==5.?38.:12.+16.*h11(i+2.)),9.+3.*h11(i));s.y=mix(s.y,1.,f*f);A(cone(p,s,s+vec3(0,2.8,0),1.1,.3),GLASS,.3);}
}
#endif
#ifdef Q_ENA
/* Enamel Heights. A white hill: two sets of tracks up, one tiny; at the top, one set down, and a long line where somebody was towed. Nobody's in it */
float hillY(float x){return 64.*exp(-pow((x-6.)/42.,2.))+7.*exp(-pow((x+60.)/20.,2.))+6.*exp(-pow((x-70.)/18.,2.));}
/* one boot: a sole and a heel */
float boot(vec2 q){return min(length((q-vec2(0,-1.2))/vec2(1.7,2.3)),length((q-vec2(0,2.5))/vec2(1.4,1.3)));}
void model(vec3 p){
  // the hill comes toward us as it comes down
  float z=p.z,x=p.x,ed=length(vec2(x/92.,z/36.));float lift=smoothstep(34.,-26.,z);float h=hillY(x)*lift+2.6*n3(vec3(x*.06,z*.06,3.))-14.*smoothstep(.72,1.,ed);
  float cut=0.,rim=0.;
  for(float i=0.;i<15.;i++){float s=mod(i,2.)*2.-1.;
    {float u=(i+.6)/15.4;vec2 c=vec2(mix(-74.,0.,u)+6.*sin(u*7.),mix(26.,-21.,pow(u,1.25)));vec2 q=rot(-.95)*(vec2(x,z)-c-vec2(.5,1.)*s*2.);float d=boot(q);cut=max(cut,smoothstep(1.15,.75,d));rim=max(rim,smoothstep(1.7,1.2,d)*smoothstep(1.,1.2,d));}
    if(i<13.){float u=(i+.4)/13.;vec2 c=vec2(mix(16.,80.,u)-4.*sin(u*3.),mix(-20.,27.,pow(u,.8)));vec2 q=rot(.95)*(vec2(x,z)-c-vec2(-.5,1.)*s*2.);float d=boot(vec2(q.x,-q.y));cut=max(cut,smoothstep(1.15,.75,d));rim=max(rim,smoothstep(1.7,1.2,d)*smoothstep(1.,1.2,d));}
    // four of its steps to one of his
    for(float j=0.;j<3.;j++){float u=(i+j/3.+.3)/15.4;vec2 c=vec2(mix(-74.,0.,u)+6.*sin(u*7.)+8.,mix(26.,-21.,pow(u,1.25))+5.6);float s2=mod(i*3.+j,2.)*2.-1.;float d=length(vec2(x,z)-c-vec2(.5,1.)*s2*1.2)/1.15;cut=max(cut,smoothstep(1.2,.7,d)*.85);}}
  // the line, from where it sat down
  {float u=pow(clamp((z+20.)/47.,0.,1.),1.25);float cx=mix(16.,80.,u)-4.*sin(u*3.)+10.+1.2*sin(u*15.);float d=abs(x-cx)*.6;if(z>-21.){cut=max(cut,smoothstep(2.6,1.9,d));rim=max(rim,smoothstep(4.,3.2,d)*smoothstep(2.4,3.,d));}float d2=length((vec2(x,z)-vec2(24.,-21.5))/vec2(5.,3.));cut=max(cut,smoothstep(1.2,.8,d2));}
  float y=h-1.6*cut+.8*rim;float d=max((p.y-y)*.48,max((ed-1.)*30.,-p.y-5.));
  A(d,SNOW,-.04-.44*cut+.2*rim+.07*(n3(p*.5)-.5)-.16*(1.-lift)*smoothstep(.2,.9,ed));
  // two small pines, and a stone the wind keeps clear, so it can be seen how big it all is
  for(float i=0.;i<2.;i++){vec3 t=p-(i<1.?vec3(-57,9,-19):vec3(-69,3,-12));float k=i<1.?1.:.7;t/=k;R.x/=k;A(cylY(t-vec3(0,2,0),1.2,5.),BARK);for(float j=0.;j<3.;j++){float yy=t.y-6.-j*6.;float c=max(length(t.xz)-(7.6-j*1.8)*(1.-(yy)/9.)-.5*sin(atan(t.z,t.x)*7.),max(-yy,yy-9.))*.7;bool sn=yy>2.6-1.2*sin(t.x*1.1);A(c,sn?SNOW:PINE,sn?.12:.02);}R.x*=k;}
  A(rock(p-vec3(62,7,-14),7.,3.),STONE,-.04);A(ell(p-vec3(61,12.4,-14),vec3(5.4,1.8,4.4)),SNOW,.12);
}
#endif
#ifdef Q_CAN
/* The Canals. Asleep, the pair of them, and nobody's rowing. P: 0 how far round it's got, 1 breath */
void gondo(vec3 p){
  float u=p.x/50.,sh=11.*u*u*u*u+5.*u*u,w=10.4*sqrt(max(0.,1.-u*u))+.4;vec3 q=p-vec3(0,sh,0);float d=max(length(vec2(q.z/w*9.,max(-q.y,0.)*1.05))-9.,q.y);d=max(d,abs(p.x)-49.6);d=max(d,-max(length(vec2(q.z,max(-q.y,0.)))-w+2.4,-6.-q.y));A(d*.5,INK,.3+(q.y>-1.6?.16:0.)+(abs(q.y+4.)<.6?.24:0.));
  A(max(max(abs(q.z)-w-.6,-abs(q.z)+w-1.),max(abs(q.y)-.9,abs(p.x)-49.6))*.6,BRASS,.05);for(float i=-1.;i<2.;i+=2.){vec3 e=p-vec3(i*49.,14.5,0);A(cone(e,vec3(-i*4.,-4,0),vec3(i*3.4,9.,0),2.4,1.6),i<0.?STEEL:INK,.15);if(i<0.)for(float j=0.;j<4.;j++)A(cap(e,vec3(-1.4,1.+j*2.2,0),vec3(-6.6,1.6+j*2.2,0),.8),STEEL,.2);}
  A(cap(p,vec3(-34,4,0),vec3(-34,18,0),.8),BRASS);{vec3 l=p-vec3(-34,22,0);A(cylY(l,3.2,4.2),AMBERG,.4,1.);A(cone(l,vec3(0,5,0),vec3(0,8,0),4.6,1.),BRASS);A(cylY(l-vec3(0,-4.8,0),3.8,.8),BRASS);}
  // the cushion he's against, and the oar, where it's no use to anybody
  A(rbox(p-vec3(27,9.,0),vec3(4.4,8.,7.6),3.),CORAL,.08);A(cap(p,vec3(-30,8,9),vec3(20,1,24),1.),WOOD,.15);A(ell(p-vec3(26,0.2,26),vec3(9.,1.2,3.2)),WOOD,.2);
}
void model(vec3 p0){
  // a little round basin, with the water going round after them
  {vec3 w=p0-vec3(0,-6.,0);float r=length(w.xz),a=atan(w.z,w.x)+P[0];A(cylY(w,57.,1.),TEAL,-.02+.16*sin(r*.42+a*2.)+(sin(r*.42+a*2.)>.86&&sin(a*3.+r*.1)>-.2?.5:0.));
   float st=fract(atan(w.z,w.x)*4.+.5);A(max(abs(r-58.6)-2.6,abs(w.y+3.)-6.)-.5,STONE,.08+(st<.06?-.3:0.)+(w.y>2.6?.12:-.06));}
  vec3 p=p0;p.y-=.7*sin(P[1]);p=turn(p,P[0]);gondo(p);him(HAIR);
  // him: along the boat, his head to the right, knees up over the seat
  float br=.5*sin(P[1]);A(cone(p,vec3(-2,4,0),vec3(20,12.+br,0),8.4,7.6),ROPE,.06);A(cap(p,vec3(19,13,-4),vec3(19,13,4),5.),ROPE,.1);for(float s=-1.;s<2.;s+=2.){A(cone(p,vec3(-4,5,s*3.6),vec3(-15,15,s*4.),4.4,3.8),ASPH,.1);A(cone(p,vec3(-15,15,s*4.),vec3(-23,4,s*4.),3.8,3.),ASPH,.06);A(ell(p-vec3(-25,4,s*4.),vec3(3.4,4.4,3.)),WOODD,.14);}
  A(max(cone(p,vec3(8,9.+br,0),vec3(20,13.+br,0),8.4,7.8),abs(p.z)-1.5),CORAL,.1);
  SH=1.;MO=.5+.3*sin(P[1]);{vec3 h=p-vec3(29.,22.,0);/* its top toward the stern, its face to the sky, and a little to us */vec3 f=vec3(-h.z,h.x*.62+h.y*.78,-h.x*.78+h.y*.62);TN=0.;face(f);}
  // and somebody on his front, going up and down with it. His arm's round it, so it can't go over the side
  {vec3 s=p-vec3(5,15.+br*1.6,0);s=vec3(-s.z,s.y,s.x);s=turn(s,.0);vec3 f=vec3(s.x,s.y,-s.z);f.xy=rot(.2)*f.xy;lump(f,P[1],.1,vec2(0),1.,-.2,-.2);}
  A(cone(p,vec3(19,14,8),vec3(9,14,11.4),3.4,3.2),ROPE,.12);A(cone(p,vec3(9,14,11.4),vec3(0,18,10.6),3.2,2.9),ROPE,.14);A(sph(p-vec3(-2.4,19,9.6),3.),SKIN1,.12);
}
#endif
#ifdef Q_BRI
/* Bridgeworks. Tea with the Elastic, at ten to four. P[0..12] are its own (elastic.glsl, which calls its picture `under`); 13 breath, 14 he's talking, 15 who's drinking */
void teacup(vec3 p,float m,float saucer){A(max(ell(p-vec3(0,5.6,0),vec3(4.8,6.2,4.8)),max(p.y-6.4,-ell(p-vec3(0,7.4,0),vec3(3.9,5.,3.9)))),m,.1+(abs(p.y-4.8)<.8?.34:0.));A(torZ(p-vec3(5.6,3.8,0),2.,.7),m,.14);A(cylY(p-vec3(0,5.4,0),3.7,.4),WOODD,.15);if(saucer>.5)A(max(ell(p-vec3(0,1.2,0),vec3(7.4,1.4,7.4)),p.y-.9),WHITE,-.05);}
void model(vec3 p){
  // a piece of the tearoom, with its clock. The big hand's on the ten, and the little one's nearly at the four
  {vec3 w=p-vec3(2,0,-24);float e=max(abs(w.x)-63.-2.*n3(vec3(0.,w.y*.12,2.)),max(w.y-94.-2.*n3(vec3(w.x*.12,0.,5.)),-w.y));bool wa=w.y<30.;float st=mod(w.x+80.,10.);A(max(e,abs(w.z)-2.),wa?WOOD:WALLG,wa?.0+(st<1.?-.24:0.):-.14+(st<4.?.1:0.)+(length((vec2(st-7.,mod(w.y,12.)-6.))/vec2(1.1,1.6))<1.?.2:0.));rb(w,vec3(-64,29,0),vec3(64,32,4),.6,WOOD,.2);rb(w,vec3(-64,0,0),vec3(64,4,4),.6,WOOD,.1);
   vec3 c=w-vec3(3,75,3);A(cylZ(c,13.,2.)-.6,WOODD,.16);A(cylZ(c-vec3(0,0,1.6),10.8,1.4),PAPER,.02);for(float i=0.;i<12.;i++){float a=i*PI/6.;A(sph(c-vec3(sin(a)*8.8,cos(a)*8.8,3.),mod(i,3.)<.5?1.:.55),INK,.1);}
   float mh=-PI/3.,hh=PI*2.*(3.833/12.);A(cap(c,vec3(0,0,3.4),vec3(sin(mh)*9.2,cos(mh)*9.2,3.4),.6),INK);A(cap(c,vec3(0,0,3.8),vec3(sin(hh)*4.6,cos(hh)*4.6,3.8),1.3),CORAL,-.3);A(sph(c-vec3(0,0,3.8),1.5),BRASS,.3);}
  // his side of it
  {vec3 at=vec3(-38,0,-4);float a=-.66;vec3 q=turn(p-at,a);him(HAIR);SI=1.;BR=.8;TN=.1;MO=P[14]>.5?.5:0.;ND=.06;bool dr=P[15]==1.;FL=vec3(-5.4,2.6,15);FR=vec3(5.4,2.6,17);HR=dr?vec3(6,45,17):vec3(10,38,17);HL=vec3(-9,28,14);doc(q);teacup(q-HR-vec3(0,-1.,5.),CORAL,0.);
   A(rbox(q-vec3(0,17,-3),vec3(11,1.6,10),1.),CORAL,.0);for(float s=-1.;s<2.;s+=2.){A(cap(q,vec3(s*9.,17,6),vec3(s*10.,0,7),1.3),WOODD,.1);A(cap(q,vec3(s*9.,17,-11),vec3(s*10.,0,-13),1.3),WOODD);A(cap(q,vec3(s*9.,17,-11),vec3(s*9.,46,-15),1.3),WOODD,.1);}A(rbox(q-vec3(0,42,-14.4),vec3(9.,4.,1.),.8),WOODD,.14);}
  // its side
  {vec3 e=p-vec3(43,15.,-3);e=turn(e,.55);float k=.52;e/=k;R.x/=k;model0(e);R.x*=k;vec3 s=p-vec3(43,0,-3);A(cylY(s-vec3(0,13.,0),11.,1.2)-.8,CORAL,.1);for(float i=0.;i<4.;i++){float a=i*1.571+.6;A(cap(s,vec3(cos(a)*8.,13,sin(a)*8.),vec3(cos(a)*10.,0,sin(a)*10.),1.3),WOODD,.12);}}
  // the table, a cloth on it, the pot, and a cake that's been started
  {vec3 t=p-vec3(3,0,3);float an=atan(t.z,t.x);A(cylY(t-vec3(0,23,0),19.,.8)-.6,CREAM,.02);A(max(abs(length(t.xz)-19.4-.9*sin(an*12.)*smoothstep(24.,13.,t.y))-.7,max(t.y-23.,14.+1.4*sin(an*12.)-t.y))*.6,CREAM,.02+.14*sin(an*12.)+(t.y<17.?.0:.0));A(max(abs(length(t.xz)-19.8-.9*sin(an*12.)*smoothstep(24.,13.,t.y))-.6,abs(t.y-17.6)-1.)*.6,CORAL,.1);A(cone(t,vec3(0,1,0),vec3(0,22,0),2.6,2.),WOODD,.1);A(cylY(t-vec3(0,1,0),9.,.8)-.5,WOODD,.1);
   vec3 o=t-vec3(-12.4,24.4,-2);A(ell(o-vec3(0,5.6,0),vec3(6.4,6.,6.)),TEAL,.1+(abs(o.y-5.6)<1.?.24:0.));A(sph(o-vec3(0,12.2,0),1.5),BRASS,.3);A(cone(o,vec3(4.6,5,0),vec3(10.4,10.4,0),2.,1.1),TEAL,.12);A(torZ(o-vec3(-7.,6,0),3.,1.),TEAL,.1);
   vec3 c=t-vec3(13.,24.,-6);A(cylY(c-vec3(0,.3,0),7.,.4),WHITE);A(max(cylY(c-vec3(0,3.4,0),5.2,2.8)-.3,-max(-c.z,-c.x)),mod(c.y,2.8)<.8?CREAM:PINK,.02);A(sph(c-vec3(-1.6,7.6,-1.),1.4),CORAL,.2);
   teacup(t-vec3(14.6,24.,8),BLUEG,1.);
   // the thimble, and whose it is, on a pile of books so it can see over
   vec3 g=t-vec3(-1.4,24.,13);A(max(cone(g,vec3(0,-1,0),vec3(0,6.,0),3.5,2.9),max(-g.y,max(g.y-5.8,-cylY(g-vec3(0,6,0),2.2,2.)))),STEEL,.12+(mod(g.y,2.)<.8&&mod(g.x+floor(g.y*.5),2.)<1.&&g.y<4.6?-.34:0.));A(torY(g-vec3(0,.7,0),3.5,.7),STEEL,.25);A(cylY(g-vec3(0,4.8,0),2.2,.4),WOODD,.15);
   for(float i=0.;i<4.;i++)rb(t,vec3(-12.+i,i*5.4+1.,-24),vec3(11.-mod(i,2.)*3.,i*5.4+6.,-11),.7,mod(i,3.)<1.?CORAL:mod(i,3.)<2.?LILAC:LEATHER,.05);
   lump(t-vec3(-.4,22.6,-15.),P[13],P[15]>.5?.1:.4,P[14]>.5?vec2(-1.2,.2):vec2(1.2,.2),0.,.1,.3);}
}
#endif
#ifdef Q_ECH
/* Echo Caverns. The lamp's as big as it is, and it's holding it up so he can write. P: 0 which way it's shaking, 1 how far along the pencil is, 2 it looks up at the lamp */
void model(vec3 p){
  float s0=P[0];
  // rock, all of it
  {float n=n3(p*.09+2.);A(ell(p-vec3(0,-1.6,2),vec3(66.,4.4,24.))-.9*n,STONE,-.2+.14*(n-.5));A(max(smin(ell(p-vec3(-20,6,-5),vec3(19,15.6,15)),ell(p-vec3(-34,3,-6),vec3(12,9,12)),5.)-1.4*n3(p*.2),-p.y),STONE,-.1+.16*(n3(p*.24)-.5));A(max(smin(ell(p-vec3(25,8,-2),vec3(15,18.,12)),ell(p-vec3(38,2,2),vec3(11,8,10)),5.)-1.4*n3(p*.2+5.),-p.y),STONE,-.1+.16*(n3(p*.24)-.5));
   for(float i=0.;i<5.;i++){float x=i<3.?-52.+i*7.:44.+(i-3.)*8.;A(cone(p,vec3(x,0,-9.+3.*sin(i*4.)),vec3(x+1.,10.+9.*h11(i+2.),-9.+3.*sin(i*4.)),4.,.8),i==1.||i==4.?LILAC:STONE,i==1.||i==4.?.05:-.12);}}
  {vec3 at=vec3(-18,0,3);float a=-.42;vec3 q=turn(p-at,a);him(HAIR);SI=1.;BR=.7;ND=.32;TN=.1;EY=vec2(.3,-1.2);FL=vec3(-5.4,2.6,16);FR=vec3(6.2,2.6,19);vec3 b0=vec3(0,30.6,17.);HR=vec3(7.4+P[1]*1.2,35.6,20.);HL=vec3(-9.4,31.6,18);doc(q);
   // the book on his knee, both pages of it, and a stub of a pencil
   vec3 b=q-b0;b.yz=rot(.62)*b.yz;A(rbox(b-vec3(0,-.8,0),vec3(10.4,.7,7.4),.5),LEATHER,.1);float sp=abs(b.x);A(max(rbox(b-vec3(0,.4+.5*sin(min(sp,9.)*.35),0),vec3(9.6,.7,6.6),.4),-1e3),PAPER,-.2+(sp<.5?-.4:0.)+(b.y>.2&&mod(b.z+20.,2.6)<.8&&sp>1.4&&sp<8.4&&(b.x<0.||b.z<-1.)?-.44:0.));A(cap(q,HR+vec3(-1.6,-2.4,3.6),HR+vec3(2.6,5.2,1.),.75),AMBERG,.1);}
  // Sweet, and the lamp, over its head in both hands
  {vec3 at=vec3(26,24.4,1);vec3 q=p-at;q.x-=s0*.05*q.y;SWL=vec3(-15,74.,10);SWR=vec3(15,74.,10);vec2 lk=P[2]>.5?vec2(0,1.4):vec2(-1.6,-.2);lump(turn(q,.22),s0,.12,lk,P[2]>1.5?1.:0.,0.,0.);
   vec3 l=q-vec3(0,33.2,2.4);l.xy=rot(-s0*.06)*l.xy;A(cylY(l-vec3(0,1,0),6.,1.)-.3,BRASS,.1);A(cylY(l-vec3(0,8,0),4.8,6.),AMBERG,.0+.24*smoothstep(5.,0.,abs(l.y-7.)+abs(l.x)),1.);for(float i=0.;i<4.;i++){float a=i*1.571+.5;A(cap(l,vec3(cos(a)*5.4,1,sin(a)*5.4),vec3(cos(a)*5.4,15,sin(a)*5.4),.7),BRASS,.1);}A(cone(l,vec3(0,15.4,0),vec3(0,19,0),6.4,2.),BRASS,.12);A(torZ(l-vec3(0,22.6,0),2.8,.7),BRASS,.2);}
}
#endif
#ifdef Q_RED
/* The Red Line. Past his stop. P: 0 breath, 1 his eyes are on it (or, 1, shut a moment) */
void model(vec3 p){
  // the window, with the night in it: what goes by goes by in the game (world/quiet.js)
  {vec3 w=p-vec3(-4,54,-13);float fr=rbox(w,vec3(54,33,3.),8.);A(max(fr,-rbox(w,vec3(48,27.,12.),6.)),BRASS,.0);A(max(rbox(w-vec3(0,0,-1.6),vec3(49,28.,.8),5.),-1e3),INK,-.1+.1*smoothstep(-20.,20.,w.y+w.x*.5));A(rbox(w-vec3(0,-31.,3.),vec3(55,1.8,4.4),1.),WOOD,.16);A(cylX(w-vec3(0,24.,2.6),.8,46.),BRASS,.2);for(float s=1.;s<2.;s+=2.)A((rbox(w-vec3(s*43.,-1.,3.),vec3(6.+.03*w.y*w.y*.1,25.,1.6),1.2)+.8*sin(w.x*1.7))*.7,CORAL,-.06+.12*sin(w.x*1.7));}
  // the seat
  A(rbox(p-vec3(-4,11.,1),vec3(55,5.,13.),3.),TEAL,.04+(length(fract(p.xz*.16)-.5)<.16?-.2:0.));A(rbox(p-vec3(-4,3.4,0),vec3(53,3.4,11.),1.),WOODD,.1);A(rbox(p-vec3(-4,17.,-9.5),vec3(55,8.4,3.4),3.),TEAL,-.04+(abs(mod(p.x+4.+80.,20.)-10.)<.7?-.22:0.));
  for(float i=-1.;i<2.;i+=2.){A(rbox(p-vec3(-4.+i*57.,15.,0),vec3(3.6,15.,13.),2.4),WOOD,.08);A(rbox(p-vec3(-4.+i*57.,30.,0),vec3(4.4,1.6,13.4),1.2),BRASS,.12);}
  // him, in his shirtsleeves, not getting up
  {vec3 at=vec3(17,-2.4,3);vec3 q=turn(p-at,.2);him(TILE);SI=1.;CO=0.;BR=.5;TN=.62;TI=-.06;ND=.24;SH=P[1];FL=vec3(-5.4,5.,15);FR=vec3(6.4,5.,16);HR=vec3(8.4,25.6,13);HL=vec3(-7.4,25.6,13.);EY=vec2(0,-.6);doc(q);}
  // it, against the glass, with his coat up to its chin and most of the seat under the rest of it
  {float br=.5*sin(P[0]);vec3 q=p-vec3(-31,20.,-3);q.xy=rot(-.2)*q.xy;lump(turn(q,-.12),P[0],.06,vec2(0),1.,-.6,-.6);
   vec3 c=p-vec3(-30,15.4,2.);float fo=.9*sin(c.x*.5+c.y*.16)+.45*sin(c.x*1.05-c.y*.4);float body=smin(ell(c-vec3(0.,4.4+br*.5,0.),vec3(16.4,10.+br*.4,12.6)),ell(c-vec3(19,.4,2.),vec3(13.,4.6,10.6)),7.);A(max(body-.55*fo,max(c.y-11.4+.03*c.x*c.x*step(0.,-c.x),-c.y-2.6)),ROPE,-.02+.1*fo);
   // over the edge of the seat, hem and lining, and a sleeve that's got away
   float hem=c.y+9.6-1.2*sin(c.x*.34+1.);A(max(rbox(c-vec3(6.,-4.,11.8),vec3(19.,8.4,1.5),1.4)-.45*fo,-hem)*.8,ROPE,-.08+.13*fo+(hem<1.4?-.2:0.));A(rbox(c-vec3(-3.,-3.6,13.2),vec3(4.4,.9,.8),.4),ROPE,.2);A(cone(c,vec3(20,2.6,11.6),vec3(24.6,-10.6,14.6),3.7,3.2),ROPE,.12);A(cylY(c-vec3(24.8,-12.4,14.7),3.3,1.1),ROPE,-.2);
   // the collar of it, up round its chin
   for(float s=-1.;s<2.;s+=2.){vec3 l=c-vec3(-.4+s*7.4,10.2,9.4);l.xy=rot(s*1.15)*l.xy;A(rbox(l,vec3(2.7,6.4,1.3),1.1),ROPE,.24);}for(float i=0.;i<3.;i++)A(sph(c-vec3(1.6+i*4.6,5.6-i*2.6,13.2-i*.1),1.3),WOODD,.12);}
}
#endif
#ifdef Q_FAI
/* The Night Fair, before it was the Night Fair. P: 0 where the bulbs are, 1 Sweet's looking (0 at the stage, 1 can't keep still) */
void model(vec3 p){
  float t=P[0];A(ell(p-vec3(0,-1.6,3),vec3(90.,4.6,26.))-n3(p*.2),MOSS,-.1+(n3(p*.4)>.62?.14:0.));
  // the tent, front open: a stage no bigger than a tea tray, its curtain just starting to go
  {vec3 q=p-vec3(-42,1,-5);float r=length(q.xz),an=atan(q.z,q.x);float st=mod(floor((an/PI+1.)*7.),2.);float wall=max(r-27.-.8*sin(an*14.),max(-q.y,q.y-33.));float rf=max(r-(31.-(q.y-33.)*.94-3.*sin(clamp((q.y-33.)/33.,0.,1.)*PI)),max(-(q.y-32.),q.y-66.))*.7;
   vec3 d=turn(q,-.34);float dr=max(max(length(vec2(d.x,max(d.y-18.,0.)))-14.6,-d.z),-d.y+7.);A(max(wall,-dr)*.8,st<.5?CORAL:CREAM,.0);A(max(max(r-23.6,max(-q.y,q.y-31.)),dr-2.5),INK,-.05);A(rf,st<.5?CORAL:CREAM,.06);A(max(abs(q.y-32.4+2.6*abs(sin(an*7.)))-2.,abs(r-30.)-1.6)*.6,st<.5?CREAM:CORAL,.14);
   A(rbox(d-vec3(0,5.,17),vec3(15.6,2.4,13.),.8),WOOD,.1+(mod(d.x+40.,5.)<.8?-.24:0.));A(rbox(d-vec3(0,2.,28.6),vec3(15.,3.,1.),.4),CORAL,-.1);for(float i=-2.;i<3.;i++)A(sph(d-vec3(i*6.,8.2,29.),1.6),AMBERG,.4,1.);
   for(float s=-1.;s<2.;s+=2.)A((max(rbox(d-vec3(s*(11.-t*.0),20.,22.),vec3(4.6+max(0.,d.y-18.)*.5,13.,1.6),1.)+.9*sin(d.x*1.8),length(vec2(d.x,max(d.y-18.,0.)))-14.8))*.7,LILAC,-.04+.12*sin(d.x*1.8));A(max(length(vec2(d.x,max(d.y-18.,0.)))-14.6,max(abs(d.z-17.)-.8,-d.y+7.)),AMBERG,-.1,.5);
   A(cap(d,vec3(0,7,21),vec3(0,17,21),.8),WOODD);A(max(cylY(d-vec3(0,10.,21),4.4,2.6),-1e3),INK,.24);A(cylY(d-vec3(0,7.8,21),6.4,.5),INK,.3);A(cylY(d-vec3(0,8.8,21),4.7,.7),CORAL,.15);
   A(cap(q,vec3(0,62,0),vec3(0,77,0),.9),WOODD);A(max(max(abs(q.z)-.8,abs(q.y-72.6+q.x*.1)-3.8+q.x*.24),max(-q.x,q.x-15.)),AMBERG,.1);}
  // the poster: a star, two names, and one of them's a good deal smaller
  {vec3 q=p-vec3(-4,2,-9);A(cap(q,vec3(-9,0,-1),vec3(-6,40,-6),1.),WOODD,.05);A(cap(q,vec3(9,0,-1),vec3(6,40,-6),1.),WOODD,.05);q.yz=rot(-.12)*q.yz;A(rbox(q-vec3(0,24,1.6),vec3(9.6,13.4,.8),.4),PAPER,.0+(max(abs(q.x)-8.4,abs(q.y-24.)-12.2)>0.?-.3:0.));vec3 s=q-vec3(0,31.,2.6);float a=atan(s.x,s.y);A(max(length(s.xy)-2.6-1.3*cos(a*5.),abs(s.z)-.5)*.7,CORAL,.1);
   A(max(abs(q.y-24.4-.9*sin(q.x*2.1+1.))-.75,max(abs(q.x)-6.8,abs(q.z-2.4)-.7))*.6,INK);A(max(abs(q.y-18.6-.7*sin(q.x*2.6))-.65,max(abs(q.x)-4.,abs(q.z-2.4)-.7))*.6,CORAL,-.1);A(max(abs(q.y-14.)-.4,max(abs(q.x)-6.,abs(q.z-2.4)-.7)),AMBERG,-.1);}
  // one string of bulbs, from the top of the tent to a pole
  A(cone(p,vec3(79,0,-10),vec3(79,72,-10),2.2,1.5),WOODD,.08);A(sph(p-vec3(79,73.6,-10),2.4),BRASS,.2);
  {vec3 a=vec3(-42,73,-5),b=vec3(79,70,-10);for(float i=0.;i<9.;i++){float u=(i+.5)/9.;vec3 c=mix(a,b,u)-vec3(0,34.*u*(1.-u),0),c0=mix(a,b,i/9.)-vec3(0,34.*(i/9.)*(1.-i/9.),0),c1=mix(a,b,(i+1.)/9.)-vec3(0,34.*((i+1.)/9.)*(1.-(i+1.)/9.),0);A(cap(p,c0,c1,.6),INK,.26);float k=mod(i,3.);bool on=mod(i+t,4.)>.5;A(cylY(p-c+vec3(0,1.6,0),1.2,.9),INK,.2);A(sph(p-c+vec3(0,4.4,0),2.7),k<1.?AMBERG:k<2.?CORAL:LILAC,on?.32:-.12,on?.9:.1);}}
  // the bench, turned to the stage. He's turned to Sweet
  {vec3 at=vec3(40,1,2);float a=.62;vec3 q=turn(p-at,a);A(rbox(q-vec3(9,17.,-2),vec3(25,1.6,9.),.8),WOOD,.12+grain(q.xz));A(rbox(q-vec3(9,33.,-12.4),vec3(25,5.,1.4),1.),WOOD,.06);for(float s=-1.;s<2.;s+=2.){A(cap(q,vec3(9.+s*21.,17,4),vec3(9.+s*22.,0,5),1.6),WOODD,.1);A(cap(q,vec3(9.+s*21.,34,-13),vec3(9.+s*22.,0,-11),1.6),WOODD,.05);}
   him(WHITE);SI=1.;BR=.8;TN=-1.25;TI=.1;ND=.62;EY=vec2(0,-1.);FL=vec3(-5.4,2.6,16);FR=vec3(5.4,2.6,18);HL=vec3(-6,27,14);HR=vec3(9,27.5,13);doc(q);
   vec3 s=q-vec3(23.4,18.6+P[1]*1.6,2.);A(rbox(q-vec3(23.4,19.6,-1.),vec3(7.,1.6,6.),1.2),PINK,.1);lump(turn(s-vec3(0,1.6,0),.35),t,.55+.3*P[1],vec2(-1.4,.5),0.,P[1]*.7,P[1]*.8);}
}
#endif
#ifdef Q_PAP
/* Papilla Meadows. P: 0 the beat (-1 to 1), 1 breath, 2 how far up Sweet's got on the way to it */
void shroom(vec3 p,float h,float r,float cap0,float sh,float mo,float lk){
  A(cone(p,vec3(0,0,0),vec3(0,h,0),r*.62,r*.44),CREAM,.06);vec3 c=p-vec3(0,h,0);A(max(ell(c,vec3(r,r*.86,r)),-c.y-.05*r*sin(atan(c.z,c.x)*8.)),cap0,.04);A(max(ell(c,vec3(r*.92,r*.2,r*.92)),c.y),CREAM,.16*sin(atan(c.z,c.x)*18.));for(float i=0.;i<4.;i++){float a=.3+i*.85;A(ell(c-vec3(cos(a)*r*.68,r*(.42+.2*mod(i,2.)),sin(a)*r*.62),vec3(r*.17,r*.12,r*.17)),CREAM,.16);}
  vec3 f=p-vec3(0,h*.66,r*.5);for(float s=-1.;s<2.;s+=2.){vec3 e=f-vec3(s*2.7+lk,1.6,0);if(sh>.5)A(max(abs(length(e.xy-vec2(0,1.3))-1.8)-.55,max(e.y-.4,abs(e.z)-1.8)),INK);else A(ell(e,vec3(1.1,1.7,1.4)),INK,-.2);A(ell(f-vec3(s*4.4+lk,-1.2,-.5),vec3(1.5,1.,1.)),PINK,.12);}A(ell(f-vec3(lk,-3.2,.3),vec3(1.5+mo*.6,.6+mo*2.2,1.2)),MOUTH,-.15);
  A(cone(p,vec3(-r*.4,h*.4,3),vec3(-2.,h*.3,r*.66),1.7,1.5),CREAM,.12);A(cone(p,vec3(r*.4,h*.4,3),vec3(2.,h*.3,r*.66),1.7,1.5),CREAM,.12);}
void model(vec3 p){
  float b=P[0];A(ell(p-vec3(0,-1.6,3),vec3(84.,4.4,22.))-n3(p*.2),MOSS,-.06+(n3(p*.4)>.62?.14:0.));
  // the one with the brush
  {vec3 at=vec3(-52,1,2);float a=-.66;vec3 q=turn(p-at,a);him(HAIR);BR=1.;MO=.2;TN=.12;ND=-.1;LN=-.03;HR=vec3(19,52.+b*7.,9);HL=vec3(-15,37.-b*5.,15);FL=vec3(-5,2.6,2);FR=vec3(5,2.6+max(0.,b)*1.4,0);doc(q);
   vec3 t=q-HR-vec3(1,2,2);t.xy=rot(-.75-b*.3)*t.xy;A(cap(t,vec3(0,-6,0),vec3(0,15,0),1.2),TEAL,.16);A(rbox(t-vec3(0,18.6,0),vec3(1.4,4.6,1.4),.6),TEAL,.2);A(rbox(t-vec3(-2.8,18.6,0),vec3(1.9,3.8,1.4),.3),WHITE,.05+(mod(t.y,1.8)<.6?-.24:0.));}
  shroom(p-vec3(-4,1,-9),44.,15.,LILAC,1.,.7+.2*b,0.);shroom(p-vec3(-19,1,5),19.,10.,CORAL,0.,.5-.4*b,-1.2);shroom(p-vec3(13,1,5),25.,11.,AMBERG,0.,.5+.4*b,-1.2);
  // the stone, and who's on it
  A(max(smin(ell(p-vec3(48,5,1),vec3(18,12.4,13)),ell(p-vec3(56,2,3),vec3(12,7,11)),4.)-1.2*n3(p*.2),-p.y),STONE,.0+.14*(n3(p*.25)-.5));A(max(ell(p-vec3(46,15.8,-1),vec3(12,2.4,8.4)),-1e3),MOSS,.05);
  {vec3 q=turn(p-vec3(47,17.4,1),.4);q.y/=1.+P[2]*.1;lump(q,P[1],.1+P[2]*.5,vec2(-1.2,1.),P[2]>.8?1.:0.,.2+P[2]*.9,.2+P[2]*.9);}
}
#endif
