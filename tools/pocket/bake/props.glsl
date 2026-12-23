// who's at the quiet stops. P: 0 phase. WHO: 0 the Lamplighter's camp, 1 the peddler, 2 a mushroom picker
void lamp0(vec3 p){A(cone(p,vec3(0,5,0),vec3(0,8,0),4.4,1.2),BRASS,-.05);A(cylY(p,3.4,4.2),AMBERG,.4,1.);for(float i=0.;i<4.;i++){vec2 c=vec2(cos(i*1.571+.4),sin(i*1.571+.4))*3.8;A(cap(p,vec3(c.x,-4,c.y),vec3(c.x,4,c.y),.7),BRASS,-.1);}A(cylY(p-vec3(0,-4.8,0),4.,.8),BRASS);A(torZ(p-vec3(0,10.4,0),2.,.7),BRASS);}
void eye0(vec3 p,vec3 c,float r,float shut){vec3 q=p-c;if(shut>.5){A(max(abs(length(q.xy)-r*.8)-.7,q.y+.5)+max(0.,abs(q.z)-2.),INK,-.2);return;}float m=INK;float b=-.25,e=0.;if(length(q.xy-vec2(-r*.25,r*.4))<r*.42){m=WHITE;b=.6;e=.3;}A(ell(q,vec3(r*.8,r*1.2,r*.6)),m,b,e);}
#if WHO==0
void model(vec3 p){float t=P[0];
  // the tent: canvas over a ridge pole, one flap open on a lit inside
  vec3 q=p-vec3(27,0,-16);float roof=max(abs(q.x)*.8+q.y*.6-20.,abs(q.z)-19.);float ins=max(abs(q.x)*.8+q.y*.6-18.,abs(q.z)-30.);float sag=.8*sin(q.z*.33)*step(4.,q.y);
  float open=max(abs(q.x)*1.9+q.y*.72-16.5,abs(q.z-19.)-3.);A(max(max(max(roof+sag,-ins),-q.y),-1e3)*.8,CREAM,.1+(mod(q.y,8.)<1.2?-.18:0.));
  A(max(max(max(abs(q.x)*.8+q.y*.6-19.,abs(q.z-17.5)-1.),-open),-q.y)*.8,CREAM,.02);A(max(max(abs(q.x)*.8+q.y*.6-18.,abs(q.z+10.)-1.),-q.y)*.8,AMBERG,-.1,.5);
  A(cap(q,vec3(0,34,-22),vec3(0,34,22),1.4),WOODD,.05);A(cap(q,vec3(0,34,20),vec3(-7,-1,25),1.2),WOODD);A(cap(q,vec3(0,34,20),vec3(7,-1,25),1.2),WOODD);A(rbox(q-vec3(6,16,18.8),vec3(3.5,3.5,.8),.8),CORAL,.05);
  // the fire: stones, logs and flames
  vec3 f=p-vec3(-22,0,10);for(float i=0.;i<9.;i++){float a=i*.698;A(ell(f-vec3(cos(a)*13.,1.6,sin(a)*10.),vec3(3.6+h11(i)*1.4,3.,3.2)),STONE,.12*h11(i+4.)-.05);}
  A(cap(f,vec3(-9,2,4),vec3(8,6,-3),2.4),WOOD,.1*sin(f.x*2.));A(cap(f,vec3(9,2,4),vec3(-7,6,-3),2.4),WOOD,.1*sin(f.x*2.));A(cap(f,vec3(0,2,7),vec3(0,6,-6),2.3),WOODD);
  for(float i=0.;i<5.;i++){float s=sin(t+i*2.1),h=13.+5.*sin(t*1.+i*1.7)+(i==0.?8.:0.);vec3 b=vec3(sin(i*2.4)*6.*step(.5,i),4,cos(i*2.4)*3.),c=b+vec3(s*2.6,h,0);A(cone(f,b,c,5.2-(i>0.?1.6:0.),.7),i<1.?AMBERG:CAPR,.05,.4);}A(cone(f,vec3(0,4,5),vec3(sin(t+1.)*1.6,13,6),3.6,.7),AMBERG,.25,.55);
  // the Lamplighter: a long coat, a wide hat, very little to say
  vec3 l=p-vec3(-52,0,-4);l.xy=rot(.03*sin(t))*l.xy;float coat=cone(l,vec3(0,2,0),vec3(0,31,0),11.,6.2);coat=smax(coat,-(l.y+.2),1.5);float fold=abs(sin(atan(l.z,l.x)*6.));A(coat,LILAC,.1*fold-.18-(abs(l.x-1.)<.8&&l.z>0.?.2:0.));
  A(sph(l-vec3(0,37,1),7.2),TOOTHY,.05);eye0(l,vec3(-2.6,37.4,8.),1.7,1.);eye0(l,vec3(3.4,37.4,8.),1.7,1.);float sc=length(vec2(length(l.xz)-6.6,l.y-31.))-3.1;A(sc,CORAL,mod(atan(l.z,l.x)*5.,2.)<1.?-.12:.08);
  A(cylY(l-vec3(0,42.4,0),13.,.8)-.6,LEATHER,.02);A(cone(l,vec3(0,43,0),vec3(2,54,0),7.4,3.2),LEATHER,-.05);A(torY(l-vec3(.2,44.5,0),7.,1.3),AMBERG,.1);
  vec3 h=vec3(12,26,8);A(cap(l,vec3(6,28,2),h,3.),LILAC,-.05);A(sph(l-h,3.4),CORAL,.05);A(cap(l,vec3(13,0,8),vec3(13,58,8),1.3),WOODD,.05);A(cap(l,vec3(13,58,8),vec3(21,60,8),1.1),WOODD);lamp0(l-vec3(21.+sin(t)*.5,47,8));
  A(rbox(p-vec3(-1,5,14),vec3(7,3.4,4.5),2.6),WOOD,.12*sin(p.x*1.4));}
#elif WHO==1
void model(vec3 p){float t=P[0],br=sin(t)*.8;
  // a snail with a shop on its shell
  float b=smin(ell(p-vec3(-2,4,0),vec3(47,6.,13)),cone(p,vec3(-32,5,0),vec3(-41,27.+br,0),10.,7.6),12.);b=smin(b,sph(p-vec3(-42,31.+br,1),9.4),6.);b=smin(b,cone(p,vec3(34,4,0),vec3(56,2,0),6.,1.6),6.);b=smax(b,-(p.y+.2),1.5);
  A(b,CATF,p.y<3.?-.18:.06+.1*(n3(p*.3)-.5));
  for(float i=-1.;i<2.;i+=2.){vec3 e=vec3(-45.+i*5.-sin(t+i)*1.4,47.+br+i,3.+i);A(cone(p,vec3(-42.+i*4.,37.+br,2),e,2.6,1.9),CATF,.1);A(sph(p-e,4.4),EYEW,.1);A(sph(p-e-vec3(-1.6,-.3,2.8),2.3),INK,-.3);A(sph(p-e-vec3(-2.2,1.,4.6),.8),WHITE,.6,.3);}
  A(max(abs(length(p.xy-vec2(-45.5,28.6+br))-3.)-.6,max(p.y-27.6-br,abs(p.z-9.4)-1.6)),MOUTH,-.2);A(ell(p-vec3(-39,29.+br,9.5),vec3(2.2,1.4,1.)),PINK,.1);
  A(length(vec2(length((p.xz-vec2(-37,0)))-8.6,p.y-19.-br*.6))-3.,TEAL,mod(atan(p.z,p.x+37.)*5.,2.)<1.?-.2:.1);
  // the shell, wound round
  vec3 s=p-vec3(11,27,0);float r=length(s.xy),a=atan(s.y,s.x);float sp=fract((log(max(r,.5))*6.5-a)/6.2832);float sh=ell(s,vec3(25,25,16));A(sh,RUG,(sp<.2?-.45:sp<.36?.2:.03));
  // its shop: a hatch with a striped awning, a counter, jars, a sign and a lamp
  vec3 q=p-vec3(12,25,15);A(rbox(q,vec3(13,8.5,2.5),1.),WOOD,.08*sin(q.x*1.3));A(box(q-vec3(0,1,2.),vec3(11,6.6,1.4)),AMBERG,-.05-.2*step(4.,q.y),.55);A(rbox(q-vec3(0,-8,5),vec3(15.5,1.5,5.),.8),WOOD,.12);
  vec3 w=q-vec3(0,11,5);w.yz=rot(-.55)*w.yz;A(max(rbox(w,vec3(16.5,1.1,7.),.8),-1e3),mod(floor(w.x/4.7+20.),2.)<1.?CORAL:WHITE,.05);for(float i=-3.;i<4.;i++)A(max(sph(w-vec3(i*4.7,-.8,7.2),2.5),abs(w.z-7.2)-1.),mod(i+20.,2.)<1.?WHITE:CORAL,-.05);
  A(cap(q,vec3(-8,-5.6,6),vec3(-8,-2.6,6),2.),BLUEG,.2,.3);A(sph(q-vec3(-2.4,-4.4,6.),2.4),CORAL,.2);A(rbox(q-vec3(3.6,-4.2,6),vec3(2.,2.4,2.),.6),TEAL,.15);A(cap(q,vec3(9,-5.8,6),vec3(9,-1.4,6),1.6),LILAC,.2);
  A(cone(p,vec3(16,48,0),vec3(18,62,0),2.2,1.7),STEEL,-.1);A(cylY(p-vec3(18.2,63,0),2.8,1.),STEEL);A(cap(p,vec3(-2,49,2),vec3(-8,60,2),1.1),WOODD);lamp0(p-vec3(-9.+sin(t)*.6,49.5,3));
  A(rbox(p-vec3(38,17,2),vec3(6.5,6.,6.),1.6),LEATHER,.08);A(rbox(p-vec3(39,25.,1),vec3(5.,3.2,5.),1.4),ROPE,.1*sin(p.x*2.));A(cap(p,vec3(32,31,1),vec3(44,30,1),1.6),TEAL,.1);}
#else
void model(vec3 p){float t=P[0],br=sin(t)*.6;
  // a mushroom picker: more hat than person
  float b=cone(p,vec3(0,5,0),vec3(0,20.+br,0),12.,9.);b=smax(b,-(p.y-1.),1.5);A(b,TEAL,-.05+.08*sin(p.y*2.2)+(abs(p.x+1.)<.8&&p.z>0.?-.25:0.));for(float i=-1.;i<2.;i+=2.)A(ell(p-vec3(i*6.,2,4),vec3(5.,3.,6.5)),LEATHER,-.1);
  vec3 h=p-vec3(0,28.+br,1);A(ell(h,vec3(10.5,9.,9.5)),TOOTHY,.08);eye0(h,vec3(-5.,0.4,8.6),2.1,0.);eye0(h,vec3(3.4,0.4,9.2),2.1,0.);A(ell(h-vec3(-.8,-3.,9.4),vec3(2.2,1.3,1.)),MOUTH,-.2);for(float i=-1.;i<2.;i+=2.)A(ell(h-vec3(-.8+i*7.4,-2.8,7.4),vec3(1.9,1.2,1.4)),PINK,.15);
  vec3 c=p-vec3(0,33.+br,0);c.xy=rot(-.06+.03*sin(t))*c.xy;float cp=max(ell(c-vec3(0,2,0),vec3(27,20,25)),-(c.y-1.5));A(cp,CAPR,.02);A(max(ell(c-vec3(0,2.,0),vec3(25,2.6,23)),c.y-2.6),CREAM,-.25+.12*step(0.,sin(atan(c.z,c.x)*22.)));
  for(float i=0.;i<9.;i++){float a=i*2.4+.3,e=.35+.55*fract(i*.37);vec3 d=vec3(cos(a)*cos(e),sin(e),sin(a)*cos(e))*vec3(27,20,25)+vec3(0,2,0);A(ell(c-d,vec3(3.2+fract(i*.61)*2.2)),CREAM,.12);}
  A(length(vec2(length(p.xz)-9.4,p.y-20.5-br))-2.9,AMBERG,mod(atan(p.z,p.x)*5.,2.)<1.?-.35:-.1);
  // the basket, and a lamp
  vec3 hl=vec3(-15,13,9);A(cap(p,vec3(-9,17,3),hl,3.),TEAL,.05);A(sph(p-hl,3.4),CREAM);vec3 k=p-vec3(-19,5,11);A(max(cone(k,vec3(0,-4,0),vec3(0,4,0),6.6,8.6),abs(k.y)-5.),ROPE,.16*sin(k.y*3.)*sin(atan(k.z,k.x)*9.));A(max(abs(length(k.xy-vec2(0,4))-8.)-.9,max(abs(k.z)-1.,-(k.y-3.))),ROPE,.1);
  for(float i=0.;i<4.;i++){vec3 m=k-vec3(-4.5+i*3.,6.+mod(i,2.)*1.6,sin(i*3.)*2.5);A(max(ell(m,vec3(3.4,3.,3.4)),-(m.y+.8)),i==1.?CAPT:i==3.?LILAC:CORAL,.12);}
  vec3 hr=vec3(17,19.+br,7);A(cap(p,vec3(9,17,3),hr,3.),TEAL,-.02);A(sph(p-hr,3.4),CREAM);lamp0(p-hr-vec3(1.+sin(t)*.5,-11.5,1));}
#endif
