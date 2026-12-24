#ifdef D_stove
void model(vec3 p){FB vec3 q=p,m=vec3(abs(p.x),p.y,abs(p.z));A(cylY(q-vec3(0,.4,0),6.6,.4),STONE,.05);A(cone(m,vec3(3.,4,3.),vec3(4.4,.8,4.4),.9,.6),STEEL,-.25);A(ell(q-vec3(0,8.4,0),vec3(5.,5.6,5.)),STEEL,-.28+(abs(q.y-8.4)<.35?.2:0.));A(cylY(q-vec3(0,13.6,0),4.4,.5)-.2,STEEL,-.18);A(cap(q,vec3(0,13,-1),vec3(0,31,-1),1.4),STEEL,mod(q.y,6.)<.8?0.:-.25);vec3 d=q-vec3(0,8,4.7);A(max(length(d.xy)-2.6,abs(d.z)-.6),STEEL,-.1);A(max(length(d.xy)-1.9,abs(d.z-.3)-.6),INK,-.2);for(float i=-1.;i<2.;i++)A(cone(d,vec3(i*.9,-1.3,.9),vec3(i*.9+.3*sin(P[0]*2.+i),.2+.8*abs(sin(P[0]*1.3+i*2.)),.9),.65,.15),AMBERG,.4,1.);
  vec3 k=q-vec3(1.4,15.4,1.2);A(ell(k,vec3(2.1,1.6,2.1)),TEAL,.08);A(cone(k,vec3(1.6,.2,0),vec3(3.4,1.4,0),.6,.35),TEAL,.1);A(max(torZ(k-vec3(0,1,0),1.8,.3),-k.y),INK,.2);A(sph(k-vec3(0,1.8,0),.5),INK,.2);}
#endif
#ifdef D_rocker
void model(vec3 p){FB vec3 q=p,m=vec3(abs(p.x),p.yz);A(max(abs(length(vec2(q.z,q.y-17.))-16.4)-.6,max(abs(m.x-4.6)-.6,q.y-3.))*.8,WOODD,.08);A(cap(m,vec3(4.6,1,4),vec3(4.4,12.6,4),.6),WOOD,.05);A(cap(m,vec3(4.6,1.2,-4),vec3(4.2,8,-4),.6),WOOD);rb(q,vec3(-4.8,7,-4.6),vec3(4.8,8.2,5),.4,WOOD,.12);rb(q,vec3(-4.2,8,-4),vec3(4.2,9.6,4.4),.8,CORAL,.08+(mod(q.x+20.,2.4)<.5||mod(q.z+20.,2.4)<.5?.3:0.));rb(m,vec3(3.9,12.2,-4.6),vec3(5.4,13.4,5),.4,WOOD,.18);vec3 b=q-vec3(0,15,-5.6);b.yz=rot(-.2)*b.yz;A(max(abs(mod(b.x+10.,2.)-1.)-.45,max(abs(b.x)-4.2,max(abs(b.y)-7.4,abs(b.z)-.45)))*.8,WOOD,.06);A(rbox(b-vec3(0,7.2,0),vec3(5.2,1.5,.8),.6),WOOD,.18);A(cap(vec3(abs(b.x),b.yz),vec3(4.7,-7,0),vec3(4.7,7,0),.65),WOOD,.1);}
#endif
#ifdef D_logs
void model(vec3 p){vec3 q=p;for(float i=0.;i<6.;i++){float r=i<3.?0.:i<5.?1.:2.,x=i<3.?(i-1.)*4.1:i<5.?(i-3.5)*4.1:0.;vec3 c=q-vec3(x,2.1+r*3.5,.3*sin(i*4.));float l=length(c.xy);A(max(l-2.05,abs(c.z)-3.4)-.1,abs(c.z)>3.2&&l<1.75?WOOD:BARK,abs(c.z)>3.2?(mod(l,.9)<.35?-.15:.15):.12*sin(atan(c.y,c.x)*7.+i));}rb(q,vec3(5.2,7,-1),vec3(5.8,8.6,2),.2,STEEL,.1);A(cap(q,vec3(3.2,6.6,1.),vec3(6.6,10.6,-1.),.45),WOOD,.2);}
#endif
#ifdef D_canoe
void model(vec3 p){FB vec3 q=p;q.y-=.4;float k=clamp((q.y-14.)/14.6,-1.,1.),hw=5.4*sqrt(max(.02,1.-k*k*.96));float out_=max(length(vec2(q.x/hw,(q.z-2.6)/5.6))-1.,q.z-2.6)*min(hw,4.),in_=max(length(vec2(q.x/max(.3,hw-.9),(q.z-2.6)/4.6))-1.,-1e3)*min(hw,4.);A(max(max(out_,-in_),abs(q.y-14.)-14.4)*.6,q.z>1.9?WOOD:CORAL,q.z>1.9?.2:.02);A(max(max(in_,q.z+1.),abs(q.y-14.)-13.4)*.6,WOODD,-.1);for(float i=0.;i<3.;i++)A(max(max(in_,q.z-2.2),abs(q.y-6.-i*7.)-.5)*.6,WOOD,.2);float s=floor((q.y-6.5)/7.),b=floor((q.x+6.)/1.5),h=h21(vec2(b,s));if(s>-1.&&s<2.)A(max(max(abs(mod(q.x+6.,1.5)-.75)-.6,abs(q.x)-hw+1.6),max(abs(q.z+.2)-1.6,abs(q.y-6.5-s*7.-2.)-1.6-h))*.7,h<.25?CORAL:h<.5?TEAL:h<.75?BRASS:CLOTH2,.08);A(cylY(q-vec3(0,21.6,.6),1.1,.9),CLOTH2,.1);A(sph(q-vec3(0,23.4,.6),1.5),LEAF,.1);}
#endif
#ifdef D_stump
void model(vec3 p){float a=atan(p.z,p.x),l=length(p.xz);float r=3.5+.25*sin(a*7.)+1.2*smoothstep(2.4,0.,p.y)*(.5+.5*sin(a*4.));A(max(l-r,abs(p.y-3.8)-3.8)*.75,p.y>7.2&&l<3.1?WOOD:BARK,p.y>7.2?(mod(l,1.1)<.4?-.12:.16):.16*sin(a*13.));A(cylY(p-vec3(1.2,8.6,.6),1.1,1.),CORAL,.05);A(torX(p-vec3(1.2,8.7,1.9),.6,.25),CORAL);A(cylY(p-vec3(1.2,9.6,.6),.8,.12),WOODD);A(rbox(p-vec3(-1.4,8.,-.4),vec3(1.4,.4,1.9),.2),CLOTH2,.1);A(ell(p-vec3(-3.4,1.6,2.2),vec3(1.,.5,1.)),CORAL,.2);A(cap(p,vec3(-3.4,0,2.2),vec3(-3.4,1.4,2.2),.35),CREAM);}
#endif
#ifdef D_bear
void model(vec3 p){FB vec3 q=p,m=vec3(abs(p.x),p.yz);float g=.12*sin(q.y*2.6+sin(q.x*2.));A(cylY(q-vec3(0,.7,0),3.4,.7),BARK,.05);A(ell(q-vec3(0,6.8,0),vec3(3.1,4.8,2.7)),WOODD,g);A(ell(q-vec3(0,6.2,1.1),vec3(2.1,3.4,1.9)),WOOD,.05+g);A(cap(m,vec3(1.6,2.,.4),vec3(1.7,1.8,2.),1.2),WOODD);A(sph(q-vec3(0,12.4,.3),2.6),WOODD,.06+g);A(ell(q-vec3(0,11.7,2.4),vec3(1.3,1.,1.2)),WOOD,.12);A(ell(q-vec3(0,12.3,3.4),vec3(.6,.45,.4)),INK);A(sph(m-vec3(1.9,14.6,0),1.),WOODD,.12);A(sph(m-vec3(1.1,13.1,2.3),.35),INK);A(cap(m,vec3(2.7,8.8,.4),vec3(1.6,7.2,3.),.95),WOODD,.1);A(ell(q-vec3(0,7.2,3.8),vec3(2.6,1.1,.8)),TEAL,.12);A(cone(q,vec3(2.2,7.2,3.8),vec3(3.8,7.2,3.8),.3,1.1),TEAL,.1);}
#endif
#ifdef D_snowshoes
void model(vec3 p){WQ for(float s=-1.;s<2.;s+=2.){vec3 r=q-vec3(s*.6,10.6,1.+s*.4);r.xy=rot(s*.42)*r.xy;float w=2.7-.09*max(0.,-r.y)*max(0.,-r.y)*.6;float d=length(vec2(r.x/max(.5,w),(r.y-.4)/8.4))-1.;d*=min(w,2.6);A(max(abs(d)-.45,abs(r.z)-.5)*.6,WOOD,.16);vec2 g=vec2(r.x+r.y,r.x-r.y)*.7071;A(max(max(d,min(abs(mod(g.x+20.,1.9)-.95),abs(mod(g.y+20.,1.9)-.95))-.22),abs(r.z)-.25)*.6,ROPE,.12);bx(r,vec3(-2.2,.6,-.5),vec3(2.2,1.7,.8),LEATHER,.1);}}
#endif
#ifdef D_walllamp
void model(vec3 p){WQ rb(q,vec3(-1.4,3.4,0),vec3(1.4,11,.9),.3,WOODD,.1);A(cap(q,vec3(0,10,0),vec3(0,10.6,3.),.45),INK,.2);A(cone(q,vec3(0,8.2,3),vec3(0,9.8,3),1.9,.4),INK,.25);A(cylY(q-vec3(0,6.4,3),1.35,1.7),AMBERG,.45,1.);vec3 m=vec3(abs(q.x),q.y,abs(q.z-3.));A(cap(m,vec3(1.2,4.6,1.2),vec3(1.2,8.2,1.2),.25),INK,.25);A(cylY(q-vec3(0,4.4,3),1.9,.35),INK,.2);}
#endif
#ifdef D_quilt
void model(vec3 p){WQ A(cap(q,vec3(-10.2,21,1),vec3(10.2,21,1),.55),WOODD,.15);vec2 u=q.xy-vec2(0,10.8);vec2 g=floor((u+vec2(9.6,9.6))/4.8),f=mod(u+9.6,4.8)-2.4;float h=mod(g.x+g.y*2.,4.);float t=step(0.,(mod(g.x+g.y,2.)<1.?1.:-1.)*f.x+f.y);float m=t>.5?CREAM:h<1.?CORAL:h<2.?CLOTH2:h<3.?TEAL:BRASS;float b=max(abs(u.x),abs(u.y));if(b>8.8)m=CORAL;A(rbox(q-vec3(0,10.8,1.+.25*sin(q.x*1.2)),vec3(9.7,9.8,.6),.3)*.8,m,(max(abs(f.x),abs(f.y))>2.1?-.18:-.02));}
#endif
#ifdef D_plaid
void model(vec3 p){vec2 u=mod(p.xz+20.,5.);float n=(u.x<1.8?1.:0.)+(u.y<1.8?1.:0.);bool y=abs(u.x-3.4)<.3||abs(u.y-3.4)<.3;float e=max(abs(p.x),abs(p.z));A(rbox(p-vec3(0,.2,0),vec3(10.2,.7,10.2),.4),e>9.4?CREAM:y?BRASS:n<.5?CORAL:58.,e>9.4?.0:y?.1:n>1.5?-.3:-.08);}
#endif
