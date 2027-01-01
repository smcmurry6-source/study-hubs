#ifdef D_oldchair
void model(vec3 p){FB vec3 q=p,m=vec3(abs(p.x),p.yz);A(cylY(q-vec3(0,.8,0),5.,.7)-.2,INK,.12);A(torY(q-vec3(0,1.3,0),4.6,.4),BRASS,.12);A(cone(q,vec3(0,1,0),vec3(0,7,0),2.4,1.5),INK,.16+.12*sin(q.y*3.));rb(q,vec3(-4.6,7,-4),vec3(4.6,9.8,4.6),1.,58.,.04);A(cap(m,vec3(5.2,8,-3.6),vec3(5.2,12.6,-3.4),.6),BRASS,.1);A(cap(m,vec3(5.2,12.8,-3.6),vec3(5.2,12.8,3.6),.9),WOODD,.12);A(cap(m,vec3(5.2,8,3.),vec3(5.2,12.4,3.2),.5),BRASS,.1);vec3 b=q-vec3(0,14.8,-4.6);b.yz=rot(-.2)*b.yz;A(rbox(b,vec3(4.,5.6,1.2),1.),58.,.04+(length(mod(b.xy+vec2(1.3,9.),2.6)-1.3)<.45?-.3:0.));A(rbox(b-vec3(0,8.4,.4),vec3(2.2,1.6,1.1),.9),58.,.12);A(cap(b,vec3(0,5,-.6),vec3(0,8,-.4),.6),BRASS,.1);
  rb(q,vec3(-3.4,2.6,6.),vec3(3.4,3.6,9.),.3,INK,.2);A(cap(m,vec3(2.2,7.6,3.6),vec3(2.4,3.2,7.),.55),BRASS,.12);A(cap(q,vec3(4.6,3,-2.6),vec3(8.,8.,-3.4),.5),BRASS,.05);A(sph(q-vec3(8.,8.4,-3.4),.9),WOODD,.2);}
#endif
#ifdef D_cabinet
void model(vec3 p){FB vec3 q=p,m=vec3(abs(p.x),p.yz);A(cone(m,vec3(5.4,2.6,2.2),vec3(5.8,.2,2.4),.8,.5),WOODD);A(cone(m,vec3(5.4,2.6,-2.2),vec3(5.8,.2,-2.4),.8,.5),WOODD);rb(q,vec3(-6.4,2.4,-3),vec3(6.4,14,3),.4,WOODD,.04);float d=floor((q.y-3.)/1.8);bx(q,vec3(-5.8,3,1),vec3(5.8,13.6,3.3),WOOD,(mod(q.y-3.,1.8)<.36||abs(q.x)<.25)?-.4:.06);A(sph(vec3(m.x-3.,mod(q.y-3.,1.8)-1.05,q.z-3.4)+vec3(0,max(0.,abs(q.y-8.4)-5.2),0),.42),BRASS,.35);rb(q,vec3(-6.9,13.6,-3.3),vec3(6.9,14.8,3.4),.3,STONE,.2);rb(q,vec3(-6,14.4,-3),vec3(6,23.4,.6),.3,WOODD,.02);bx(q,vec3(-5.2,15.4,-1),vec3(5.2,22.4,.9),BLUEG,-.1+(fract((q.x-q.y)*.14)<.16?.4:0.),.08);bx(q,vec3(-5.2,18.6,0),vec3(5.2,19.1,1.),WOOD,.1);bx(q,vec3(-.35,15.2,0),vec3(.35,22.6,1.1),WOODD,.15);rb(q,vec3(-6.7,23,-3.2),vec3(6.7,24.4,1.2),.4,WOODD,.15);A(cylY(q-vec3(-3,15.6,2),1.1,.8),TEAL,.1);A(cap(q,vec3(1.6,15,2.2),vec3(4.4,15,1.8),.35),STEEL,.3);}
#endif
#ifdef D_treadle
void model(vec3 p){vec3 q=p;rb(q,vec3(-2.6,0,-2.6),vec3(2.6,1,3),.3,INK,.12);vec3 t=q-vec3(0,1.8,1.6);t.yz=rot(.16)*t.yz;A(rbox(t,vec3(1.7,.35,1.9),.2),INK,mod(t.x+9.,1.)<.4?.0:.28);A(cap(q,vec3(0,1,-1.6),vec3(0,24,-1.6),.65),INK,.18);A(torX(q-vec3(1.3,7.4,-1.6),4.4,.6),INK,.22);vec3 w=q-vec3(1.3,7.4,-1.6);A(max(min(abs(w.y),abs(w.z))-.3,max(abs(w.x)-.3,length(w.yz)-4.4)),INK,.18);A(cap(q,vec3(1.3,11.6,-1.6),vec3(.8,22.6,-1.6),.25),LEATHER,.1);A(cylX(q-vec3(.8,23.6,-1.6),1.2,.4),BRASS,.2);A(cap(q,vec3(0,24,-1.6),vec3(0,24.6,3),.5),BRASS,.12);A(cap(q,vec3(0,24.6,3),vec3(1.4,18,4.2),.45),INK,.3);A(cap(q,vec3(1.4,18,4.2),vec3(1.2,14.6,3.8),.5),STEEL,.25);}
#endif
#ifdef D_molar
void model(vec3 p){vec3 q=p,m=vec3(abs(p.x),p.y,abs(p.z));rb(q,vec3(-5.6,0,-5.6),vec3(5.6,2.4,5.6),.5,WOODD,.08);bx(q,vec3(-2.4,.6,5),vec3(2.4,1.8,5.9),BRASS,.2);float c=rbox(q-vec3(0,14.4,0),vec3(5.4,4.4,4.8),3.);c=smin(c,sph(m-vec3(2.9,17.6,2.5),2.3),1.6);c=smax(c,-sph(q-vec3(0,21.4,0),3.4),1.6);float r=cone(m,vec3(2.6,12,1.8),vec3(3.1,3.2,1.6),2.4,1.);A(smin(c,r,1.8)*.85,q.y>10.4?TOOTHY:BONE,q.y>10.4?.0:-.1);A(max(abs(c+.1)-.5,abs(q.y-10.5+.4*sin(atan(q.z,q.x)*4.))-.4),GUM,.05);}
#endif
#ifdef D_jars
void model(vec3 p){vec3 q=p;for(float i=0.;i<3.;i++){float a=i*2.1+.5;A(cap(q,vec3(cos(a)*3.,.3,sin(a)*3.),vec3(cos(a)*2.4,8.4,sin(a)*2.4),.45),WOODD);}A(cylY(q-vec3(0,8.8,0),3.6,.5)-.1,WOOD,.12);for(float i=0.;i<3.;i++){float a=i*2.1-.3,h=2.+i*.6;vec3 c=q-vec3(cos(a)*1.8,9.4+h,sin(a)*1.8);A(cylY(c,1.35,h)-.15,i<1.?TEAL:i<2.?AMBERG:LILAC,abs(c.y)<.8?.5:.0,.12);A(cylY(c-vec3(0,h+.4,0),1.1,.4),WOODD,.1);A(sph(c-vec3(0,h+1.2,0),.6),BRASS,.25);}}
#endif
#ifdef D_banker
void model(vec3 p){vec3 q=p,m=vec3(abs(p.x),p.y,abs(p.z));A(cap(m,vec3(2.6,.3,2.6),vec3(2.4,8,2.4),.5),WOODD);rb(q,vec3(-3.4,8,-3.4),vec3(3.4,9.4,3.4),.3,WOODD,.12);bx(q,vec3(-2.2,5.6,2.6),vec3(2.2,7.6,3.),WOOD,.05);A(sph(q-vec3(0,6.6,3.1),.4),BRASS,.3);A(cylY(q-vec3(0,9.8,-.6),1.6,.4),BRASS,.15);A(cap(q,vec3(0,10,-1),vec3(0,15.6,-1),.4),BRASS,.15);A(max(cylX(q-vec3(0,15.2,.2),2.1,3.),14.8-q.y)-.1,LEAF,.18,.5);bx(q,vec3(-2.7,14.4,-1),vec3(2.7,15,1.6),AMBERG,.5,1.);A(rbox(q-vec3(1.2,9.8,1.8),vec3(1.4,.3,1.),.1),PAPER,.1);}
#endif
#ifdef D_toothchart
void model(vec3 p){WQ A(cap(q,vec3(-6.6,20.6,.8),vec3(6.6,20.6,.8),.6),WOODD,.12);A(cap(q,vec3(-6.6,1,.8),vec3(6.6,1,.8),.6),WOODD,.1);bx(q,vec3(-6,1,0),vec3(6,20.6,.7),PAPER,-.06+.05*sin(q.y*.7));vec2 u=q.xy-vec2(0,10.8);u.y=abs(u.y)-.8;float a=atan(u.x,u.y),k=.2856;float i=clamp(floor(a/k),-5.,4.);float b=(i+.5)*k;vec2 c=vec2(sin(b)*4.2,cos(b)*6.6);float w=.8+.2*abs(i+.5)*.4;if(length((u-c)/vec2(w,w*1.15))<1.)bx(q,vec3(-6,1,0),vec3(6,20.6,1.),TOOTHY,.12);else if(length((u-c)/vec2(w,w*1.15))<1.35)bx(q,vec3(-6,1,0),vec3(6,20.6,.9),WOODD,-.1);else if(abs(length(u/vec2(3.,5.))-1.)<.1&&u.y>0.)bx(q,vec3(-6,1,0),vec3(6,20.6,.9),PINK,.0);}
#endif
#ifdef D_shopsign
void model(vec3 p){WQ rb(q,vec3(-10,2,0),vec3(10,10.6,1.4),.5,WOODD,-.1+.12*sin(q.x*.7+sin(q.y*2.)*2.));vec2 e=abs(q.xy-vec2(0,6.3))-vec2(9.,3.4);float d=max(e.x,e.y);if(abs(d)<.4)bx(q,vec3(-10,2,0),vec3(10,10.6,1.7),BRASS,-.05);vec3 t=q-vec3(-6.2,6.6,1.6);t.x=abs(t.x);A(smin(ell(t-vec3(0,.6,0),vec3(1.9,1.5,.8)),cone(t,vec3(.9,0,0),vec3(1.1,-2.2,0),.8,.4),.5),TOOTHY,.0);float c=floor((q.x+3.)/2.4),x=mod(q.x+3.,2.4)-1.2;if(c>-1.&&c<5.&&h21(vec2(c,floor(q.y*1.1)))>.28&&abs(x)<.8&&abs(q.y-6.8)<1.7)bx(q,vec3(-10,2,0),vec3(10,10.6,1.8),CREAM,h11(c)>.7?-.25:.05);if(abs(q.y-3.9)<.3&&q.x>-2.8&&q.x<6.6)bx(q,vec3(-10,2,0),vec3(10,10.6,1.7),BRASS,.05);}
#endif
#ifdef D_photos
void model(vec3 p){WQ for(float i=0.;i<3.;i++){float x=-4.6+i*4.6,y=i==1.?1.:3.2,w=i==1.?2.2:1.7,h=i==1.?8.6:5.6;rb(q,vec3(x-w,y,0),vec3(x+w,y+h,1.1),.3,i==1.?BRASS:WOODD,.1);vec2 u=q.xy-vec2(x,y+h*.5);if(abs(u.x)<w-.7&&abs(u.y)<h*.5-.7){bool f=length(u-vec2(0,h*.1))<w*.36||length((u+vec2(0,h*.34))/vec2(w*.62,h*.24))<1.;bx(q,vec3(x-w,y,0),vec3(x+w,y+h,1.4),f?WOODD:ROPE,f?.0:.15);}}}
#endif
#ifdef D_runner
void model(vec3 p){vec2 u=abs(p.xz);float e=max(u.x-13.8,u.y-6.4);float w=n3(p*.8);vec2 g=mod(p.xz+vec2(3.,2.5),vec2(6,5))-vec2(3,2.5);float m=e>-.7?ROPE:e>-2.?BRASS:abs(g.x)/2.+abs(g.y)/1.6<1.?BRASS:58.;A(max(e,abs(p.y-.2)-.7)*.8,m,(e>-.7&&mod(p.z*2.,2.)<1.?-.2:0.)+(w>.62?.22:-.04));}
#endif
