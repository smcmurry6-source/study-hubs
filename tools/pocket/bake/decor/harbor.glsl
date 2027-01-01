#ifdef D_dinghy
void model(vec3 p){FB vec3 q=p;q.y-=1.;float k=clamp(q.x/14.,-1.,1.),hw=6.2*(1.-.42*k*k),up=2.6*k*k;
  float o=max(max(length(vec2(q.z/hw,(q.y-8.-up)/8.))*5.4-5.4,q.y-8.-up),abs(q.x)-13.4),in_=max(length(vec2(q.z/(hw-1.1),(q.y-8.6-up)/6.6))*5.-5.,abs(q.x)-12.2);
  A(max(o,-in_)*.7,q.y>5.2+up?WHITE:mod(q.y,2.)<.45?BLUEG:CLOTH2,q.y>5.2+up?.02:-.06);
  A(max(abs(q.y-8.4-up)-.7,max(abs(abs(q.z)-hw+.2)-.9,abs(q.x)-13.6))*.7,WOOD,.18);
  rb(q,vec3(-10.6,4,-3.6),vec3(10.6,8.4,4.2),1.8,CORAL,.1+(abs(abs(q.x)-3.6)<.35?-.25:0.));vec3 b=q-vec3(0,11.6,-4.2);b.yz=rot(-.22)*b.yz;A(rbox(b,vec3(10.4,4.4,1.9),1.6),CORAL,.04+(abs(abs(q.x)-3.6)<.35?-.25:0.));
  A(rbox(q-vec3(-8.6,10.4,0),vec3(2.4,2.4,1.4),1.1),AMBERG,.12);A(torZ(q-vec3(9.2,11,.4),2.4,.9),mod(atan(q.y-11.,q.x-9.2),1.57)<.5?CORAL:WHITE,.08);
  for(float s=-1.;s<2.;s+=2.){A(cap(p,vec3(s*8.,.6,-5),vec3(s*8.,.6,5),1.1),WOODD);}}
#endif
#ifdef D_crate
void model(vec3 p){vec3 q=p;rb(q,vec3(-6,0,-6),vec3(6,8.6,6),.4,WOOD,(mod(q.y,2.9)<.5?-.4:0.)+.06*sin(q.x*2.+q.z));for(float s=-1.;s<2.;s+=2.){rb(q,vec3(s*5.4-1.,0,-6.5),vec3(s*5.4+1.,8.8,6.5),.3,WOODD,.1);rb(q,vec3(-6.5,0,s*5.4-1.),vec3(6.5,8.8,s*5.4+1.),.3,WOODD,.1);}
  rb(q,vec3(-6.9,8.4,-6.9),vec3(6.9,9.7,6.9),.4,WOOD,mod(q.x,3.4)<.5?-.25:.16);vec3 c=q-vec3(-1.4,11.2,1.2);A(ell(c,vec3(3.,1.7,2.3)),CORAL,.12);for(float s=-1.;s<2.;s+=2.){A(cap(c,vec3(s*2.4,0,1),vec3(s*4.4,.7,2.6),.6),CORAL);A(ell(c-vec3(s*4.4,1.3,3.2),vec3(1.2,1.6,.9)),CORAL,.2);A(cap(c,vec3(s*.9,1.,1.6),vec3(s*1.1,2.7,2.),.35),CORAL);A(sph(c-vec3(s*1.1,3.,2.),.65),INK,.3);for(float i=0.;i<3.;i++)A(cap(c,vec3(s*2.2,-.4,-i),vec3(s*4.3,-1.3,-i*1.3),.4),CORAL,-.1);}
  A(torY(q-vec3(4.4,10.2,-3.6),1.9,.6),ROPE,.1);A(torY(q-vec3(4.4,11.2,-3.6),1.6,.6),ROPE,.16);}
#endif
#ifdef D_barrel
void model(vec3 p){float r=3.5+.75*(1.-pow(abs(p.y-5.)/5.,2.));A(cylY(p-vec3(0,5,0),r,5.)*.85,WOOD,mod(atan(p.z,p.x)*3.8,1.)<.14?-.3:.03);for(float s=-1.;s<2.;s+=2.)A(max(abs(length(p.xz)-r)-.35,abs(p.y-5.-s*2.6)-.6),STEEL,-.05);for(float i=0.;i<3.;i++)A(torY(p-vec3(.2*i,10.4+i*1.05,0),2.7-i*.35,.72),ROPE,.16*sin(atan(p.z,p.x)*14.+i));A(cap(p,vec3(2.6,10.4,1),vec3(4.4,5.,2.),.6),ROPE,.1);}
#endif
#ifdef D_buoy
void model(vec3 p){A(cylY(p-vec3(0,1.4,0),4.2,1.3)-.2,CORAL,-.05);A(torY(p-vec3(0,1.7,0),4.1,.8),WHITE);A(cone(p,vec3(0,3,0),vec3(0,14,0),3.4,1.5),mod(p.y-2.,5.)<2.5?CORAL:WHITE,.04);A(cylY(p-vec3(0,15.6,0),2.4,.5),STEEL,.1);for(float i=0.;i<4.;i++){float a=i*1.571+.78;A(cap(p,vec3(cos(a)*2.1,16,sin(a)*2.1),vec3(cos(a)*1.8,21,sin(a)*1.8),.35),STEEL);}A(cylY(p-vec3(0,18.4,0),1.5,2.2)-.2,AMBERG,.5,1.);A(cone(p,vec3(0,21,0),vec3(0,23.4,0),2.5,.6),CORAL,.1);}
#endif
#ifdef D_anchor
void model(vec3 p){vec3 q=p;A(ell(q-vec3(0,0,0),vec3(6.6,1.6,3.1)),STONE,.05);q.y-=1.;q.xy=rot(.16)*q.xy;A(cap(q,vec3(0,3,0),vec3(0,17,0),1.15),STEEL,-.12);A(torZ(q-vec3(0,19.6,0),1.9,.7),STEEL);rb(q,vec3(-4.8,14.2,-.9),vec3(4.8,16,.9),.6,WOOD,.1);float a=atan(q.x,-(q.y-9.));A(max(abs(length(vec2(q.x,q.y-9.))-6.6)-1.1,max(abs(q.z)-1.1,abs(a)-1.25))*.8,STEEL,-.08);for(float s=-1.;s<2.;s+=2.)A(cone(q,vec3(s*6.3,7.2,0),vec3(s*5.1,11.,0),1.9,.3),STEEL,.08);A(torX(q-vec3(0,11,0),1.7,.6),ROPE,.1);A(cap(q,vec3(0,17.4,1),vec3(2.4,10,1.9),.6),ROPE,.12*sin(q.y*3.));A(cap(q,vec3(2.4,10,1.9),vec3(-2.6,4.,2.3),.6),ROPE,.12*sin(q.y*3.));}
#endif
#ifdef D_tank
void model(vec3 p){vec3 q=p;rb(q,vec3(-10.2,0,-3.4),vec3(10.2,8,3.4),.5,WOODD,abs(q.x)<.4?-.4:.03);for(float s=-1.;s<2.;s+=2.)A(sph(q-vec3(s*1.6,5,3.5),.55),BRASS,.3);bx(q,vec3(-10,8,-3.2),vec3(10,9,3.2),INK,.1);bx(q,vec3(-10,18.6,-3.2),vec3(10,19.8,3.2),INK,.15);for(float i=0.;i<4.;i++)A(inBox(q,vec3(mod(i,2.)<1.?-10.:9.3,9,i<2.?-3.2:2.5),vec3(mod(i,2.)<1.?-9.3:10.,19,i<2.?-2.5:3.2)),INK,.1);
  float t=P[0]*1.5708;bx(q,vec3(-9.4,9,-2.6),vec3(9.4,18,1.),BLUEG,-.02+.1*sin(q.x*.8+q.y+t),.45);bx(q,vec3(-9.4,9,-2.6),vec3(9.4,10.2+.5*sin(q.x),2.4),FLOORW,.35,.2);for(float i=0.;i<4.;i++){float x=-7.6+i*4.9;A(cap(q,vec3(x,9.6,1.4),vec3(x+sin(t+i)*.8,14.+mod(i,2.)*2.,1.4),.55),LEAF,.2,.2);}
  for(float i=0.;i<3.;i++){float x=mod(i*6.4+P[0]*1.6+3.,17.)-8.4;vec3 f=q-vec3(x,12.4+i*1.9+.3*sin(t+i*2.),1.9);A(ell(f,vec3(1.9,1.15,.7)),i<1.?AMBERG:i<2.?CORAL:TOOTHY,.3,.5);A(cone(f,vec3(-1.5,0,0),vec3(-2.7,0,0),.3,1.),i<1.?AMBERG:i<2.?CORAL:TOOTHY,.1,.4);A(sph(f-vec3(1.,.3,.6),.35),INK,-.2);}}
#endif
#ifdef D_wheel
void model(vec3 p){WQ q.y-=11.;q.z-=1.8;A(torZ(q,7.2,1.1),WOOD,.1);A(torZ(q,7.2,.5)-.75+abs(q.z)*0.,WOOD,.12);A(cylZ(q,2.2,1.4),WOODD,.1);A(sph(q-vec3(0,0,1.4),1.1),BRASS,.3);float a=atan(q.y,q.x),s=.7854;vec2 r=rot(floor(a/s+.5)*s)*q.xy;A(cap(vec3(r,q.z),vec3(1.5,0,0),vec3(10.2,0,0),.7),WOOD,.2);A(ell(vec3(r,q.z)-vec3(9.7,0,0),vec3(1.5,1.,1.)),WOOD,.24);A(torZ(q-vec3(0,0,.9),7.2,.35),BRASS,.2);}
#endif
#ifdef D_oars
void model(vec3 p){WQ q.y-=11.;for(float s=-1.;s<2.;s+=2.){vec3 r=q-vec3(0,0,1.3+s*.5);r.xy=rot(s*.62)*r.xy;A(cap(r,vec3(0,-6,0),vec3(0,11,0),.7),WOOD,.12);A(rbox(r-vec3(0,-8.4,0),vec3(2.1,3.7,.6),.5),r.y<-9.6?(s<0.?CORAL:CLOTH2):WHITE,.05);A(cylY(r-vec3(0,9.8,0),1.,1.3),s<0.?CORAL:CLOTH2,.1);}A(torZ(q-vec3(0,1.6,2.4),3.1,1.1),mod(atan(q.y-1.6,q.x)+.4,1.571)<.55?CORAL:WHITE,.08);}
#endif
#ifdef D_net
void model(vec3 p){WQ float dip=10.8-2.3*(1.-pow(q.x/10.,2.));float b=1.4+1.8*(1.-pow(abs(q.x)/10.,1.5));vec2 g=vec2(q.x+q.y,q.x-q.y)*.7071;float m=min(abs(mod(g.x,2.8)-1.4),abs(mod(g.y,2.8)-1.4))-.28;A(max(max(m,abs(q.z-.6)-.4),max(max(q.y-dip,b-q.y),abs(q.x)-9.8))*.7,ROPE,.05);
  A(max(abs(length(vec2(q.y-dip,q.z-.8))-.0)-.6,abs(q.x)-10.),ROPE,.2);for(float i=0.;i<5.;i++){float x=-8.+i*4.;A(sph(q-vec3(x,10.9-2.3*(1.-pow(x/10.,2.))-1.2,1.8),1.35),mod(i,3.)<1.?CORAL:mod(i,3.)<2.?AMBERG:TEAL,.2);}vec3 s=q-vec3(2.4,4.4,1.4);float a=atan(s.y,s.x);A(max(length(s.xy)-(1.6+1.*cos(a*5.)),abs(s.z)-.7)*.6,AMBERG,.15);}
#endif
#ifdef D_ropemat
void model(vec3 p){float l=length(p.xz),a=atan(p.z,p.x);A(max(l-10.2,abs(p.y-.2)-.7)*.8,l>8.4&&l<9.5?CLOTH2:ROPE,mod(l+a*.32,2.)<.55?-.3:.12+.08*sin(a*30.+l*3.));}
#endif
