#ifdef D_cakes
void model(vec3 p){FB vec3 q=p;rb(q,vec3(-10.2,0,-6.2),vec3(10.2,7.6,6.2),.6,PINK,mod(q.x,3.4)<.6?-.22:.02);rb(q,vec3(-10.6,0,-6.4),vec3(10.6,1.6,6.6),.4,WOODD,.05);rb(q,vec3(-10.7,7.2,-6.6),vec3(10.7,8.6,6.7),.4,CREAM,.15);
  bx(q,vec3(-10,8.4,-6.2),vec3(10,18,-5.2),CREAM,.0);for(float s=-1.;s<2.;s+=2.){rb(q,vec3(s*9.8-.5,8.4,2.6),vec3(s*9.8+.5,18.4,3.6),.2,BRASS,.12);rb(q,vec3(s*9.8-.5,17.8,-6),vec3(s*9.8+.5,18.8,3.4),.2,BRASS,.2);}rb(q,vec3(-10.4,17.6,-6.4),vec3(10.4,19,-4.6),.4,BRASS,.2);rb(q,vec3(-10.2,17.8,2.6),vec3(10.2,18.8,3.6),.3,BRASS,.25);bx(q,vec3(-9.6,13,-5.6),vec3(9.6,13.6,-2.6),CREAM,.05,.1);
  for(float i=0.;i<3.;i++){vec3 c=q-vec3(-6.4+i*6.4,8.6,.8);A(cylY(c-vec3(0,.4,0),2.9,.3),WHITE);A(cylY(c-vec3(0,2.2,0),2.3,1.5)-.2,i<1.?PINK:i<2.?CREAM:WOODD,c.y>2.8?.25:.05,.12);for(float k=0.;k<5.;k++){float a=k*1.257;A(sph(c-vec3(cos(a)*1.6,4.1,sin(a)*1.6),.6),i<1.?WHITE:i<2.?CORAL:CREAM,.25,.1);}}
  for(float i=0.;i<5.;i++){vec3 c=q-vec3(-7.6+i*3.8,14.7,-4.);A(cone(c,vec3(0,-1,0),vec3(0,.4,0),.9,1.2),mod(i,2.)<1.?BRASS:CORAL,.05,.1);A(sph(c-vec3(0,1.1,0),1.2),mod(i,3.)<1.?PINK:mod(i,3.)<2.?WHITE:TILE,.2,.12);}}
#endif
#ifdef D_oven
void model(vec3 p){FB vec3 q=p;float br=(mod(q.y,3.)<.6||mod(q.x+q.z+floor(q.y/3.)*2.5,5.)<.6)?-.22:.03;rb(q,vec3(-6.6,0,-6.4),vec3(6.6,8,5.4),.6,BRICK,br);A(max(ell(q-vec3(0,8,-.6),vec3(6.6,8.6,6.)),7.-q.y)*.8,BRICK,br);rb(q,vec3(-7,7.2,-6.6),vec3(7,8.6,6.4),.4,STONE,.15);A(cylY(q-vec3(0,18,-2),1.7,4.),STEEL,-.05);A(cylY(q-vec3(0,22,-2),2.4,.6),STEEL,.1);
  vec3 m=q-vec3(0,8.6,5.);float o=max(length(vec2(m.x,m.y*.92))-3.7,-m.y);A(max(o,abs(m.z+.6)-2.),INK,-.3);A(max(abs(o-.5)-.6,abs(m.z)-1.4),STONE,.12);for(float i=0.;i<4.;i++)A(cone(m,vec3(-2.1+i*1.4,.2,.9),vec3(-2.1+i*1.4+.4*sin(P[0]*2.1+i*2.),1.8+1.1*abs(sin(P[0]*1.05+i*1.7)),.9),.8,.15),AMBERG,.3,1.);
  A(max(length(vec2(q.x,q.y-3.4))-2.3,abs(q.z-5.)-.9),INK,-.25);A(cap(q,vec3(-1.6,2.6,5.6),vec3(1.8,3,5.4),.8),BARK);A(cap(q,vec3(-1.2,4,5.4),vec3(1.4,3.8,5.6),.7),BARK,.1);}
#endif
#ifdef D_cafe
void model(vec3 p){A(cylY(p-vec3(0,.7,0),3.6,.5)-.2,INK,.15);A(cylY(p-vec3(0,5,0),.8,5.),INK,.15);A(cylY(p-vec3(0,10.2,0),6.4,.5)-.3,CREAM,.1);A(max(abs(length(p.xz)-6.5)-.35,abs(p.y-10.1)-.7),BRASS,.15);A(cylY(p-vec3(-2,11.8,1.6),1.5,1.),WHITE,-.02);A(torX(p-vec3(-2,11.8,3.4),.8,.3),WHITE);A(cylY(p-vec3(-2,12.8,1.6),1.1,.12),WOODD);A(cylY(p-vec3(2.2,11.,-.6),2.7,.2),TILEB,.2);A(torY(p-vec3(2.2,12.,-.6),1.3,.85),WOOD,.08);A(max(torY(p-vec3(2.2,12.3,-.6),1.3,.8),12.2-p.y),PINK,.2);A(cylY(p-vec3(-1.6,12.4,-3.2),1.,1.6),GLASS,.1);A(cap(p,vec3(-1.6,13,-3.2),vec3(-1.4,17,-3.2),.3),LEAF);A(sph(p-vec3(-1.4,17.4,-3.2),1.4),CORAL,.15);}
#endif
#ifdef D_cafechair
void model(vec3 p){FB for(float i=0.;i<4.;i++){vec2 s=vec2(mod(i,2.)*2.-1.,i<2.?-1.:1.);A(cap(p,vec3(s.x*2.9,.3,s.y*2.9),vec3(s.x*2.2,7,s.y*2.2),.55),WOODD,.05);}A(cylY(p-vec3(0,7.6,0),3.2,.5)-.4,PINK,.12);vec3 b=p-vec3(0,12.6,-2.9);b.yz=rot(-.12)*b.yz;A(max(torZ(b,3.,.6),-5.2-b.y),WOODD,.12);A(max(abs(length(b.xy-vec2(0,-1.6))-1.7)-.4,abs(b.z)-.4),WOODD,.08);for(float s=-1.;s<2.;s+=2.)A(cap(p,vec3(s*2.6,7.6,-2.6),vec3(s*2.95,12.6,-2.9),.55),WOODD,.1);}
#endif
#ifdef D_flour
void model(vec3 p){vec3 q=p;for(float i=0.;i<3.;i++){vec3 c=i<1.?vec3(-3.6,0,0):i<2.?vec3(3.4,0,.4):vec3(-.4,7.4,-.3);vec3 r=q-c;r.xz=rot(i*.7-.4)*r.xz;A(smin(rbox(r-vec3(0,3.8,0),vec3(3.1,3.7,2.5),1.5),cone(r,vec3(0,7,0),vec3(0,8.8,0),1.,1.8),1.1)*.85,PAPER,-.04+.07*sin(r.x*2.+r.y));A(torY(r-vec3(0,7.5,0),1.2,.35),ROPE);if(length((r.xy-vec2(0,3.6))/vec2(1.9,1.5))<1.&&abs(length((r.xy-vec2(0,3.6))/vec2(1.9,1.5))-.72)<.22)A(rbox(r-vec3(0,3.8,0),vec3(3.2,3.8,2.7),1.5),CLOTH2,-.05);}vec3 s=q-vec3(5.4,.4,3.);A(ell(s,vec3(2.6,.7,1.6)),WHITE,-.02);}
#endif
#ifdef D_racks
void model(vec3 p){FB vec3 q=p;for(float i=0.;i<4.;i++)A(cap(q,vec3((mod(i,2.)*2.-1.)*6.2,.5,(i<2.?-1.:1.)*2.7),vec3((mod(i,2.)*2.-1.)*6.2,23.4,(i<2.?-1.:1.)*2.7),.5),STEEL,.05);
  for(float k=0.;k<4.;k++){float y=3.+k*5.6;bx(q,vec3(-6.4,y,-2.9),vec3(6.4,y+.7,2.9),STEEL,mod(q.x,1.6)<.6?-.1:.2);for(float i=0.;i<3.;i++){vec3 b=q-vec3(-4.1+i*4.1,y+1.7,.3);if(k<1.)A(ell(b,vec3(1.8,1.4,2.2)),WOOD,.05+(mod(b.x+b.z+9.,1.5)<.4?.35:0.));else if(k<2.)A(max(torY(b,1.2,.8),-9.),FLOORW,.1);else if(k<3.)A(cap(b,vec3(0,0,-1.6),vec3(0,0,1.6),1.),WOOD,mod(b.z+9.,1.2)<.4?.4:.08);else A(ell(b,vec3(1.6,1.5,1.6)),b.y>.5?WHITE:BRASS,.1);}}}
#endif
#ifdef D_menu
void model(vec3 p){WQ rb(q,vec3(-6.4,.6,0),vec3(6.4,20,1.3),.4,WOOD,.12);bx(q,vec3(-5.2,2,0),vec3(5.2,18.6,1.8),INK,.12);vec2 u=q.xy;float c=0.;if(abs(u.y-16.)<.6&&abs(u.x)<3.4)c=1.;for(float i=0.;i<4.;i++){float y=12.8-i*2.4;if(abs(u.y-y)<.35&&u.x>-4.2&&u.x<-.4+h11(i)*1.6)c=2.;if(abs(u.y-y)<.45&&u.x>2.8&&u.x<4.2)c=3.;}if(c>0.)bx(q,vec3(-5,2,0),vec3(5,18.4,1.9),c<2.?PINK:c<3.?WHITE:AMBERG,.1);vec3 m=q-vec3(-2.6,3.8,1.6);A(max(length(m.xy)-1.4,abs(m.z)-.4),PINK,.2);bx(q,vec3(-6,.2,0),vec3(6,1.2,2.6),WOOD,.2);bx(q,vec3(1.6,1.2,1.4),vec3(3.4,1.8,2.2),WHITE,.1);}
#endif
#ifdef D_pans
void model(vec3 p){WQ rb(q,vec3(-9.6,9.6,0),vec3(9.6,11.2,1.4),.4,WOODD,.15);for(float i=0.;i<5.;i++){float x=-7.6+i*3.8,r=1.7-.22*abs(i-1.)+.25*mod(i,2.);A(cap(q,vec3(x,10,1.8),vec3(x,6.4,1.8),.4),WOODD,.05);vec3 c=q-vec3(x,5.2-r,1.7);A(cylZ(c,r+.6,.8)-.2,BRASS,.02+(length(c.xy)<r-.2?-.18:.12));A(sph(q-vec3(x,10.4,1.8),.5),STEEL,.3);}}
#endif
#ifdef D_pretzel
void model(vec3 p){WQ A(cap(q,vec3(-5,20.4,1),vec3(5,20.4,1),.5),INK,.2);for(float s=-1.;s<2.;s+=2.)A(cap(q,vec3(s*3.6,20.4,1),vec3(s*3.6,15,1.6),.3),INK,.2);vec3 r=q-vec3(0,9.4,1.9);r.x=abs(r.x);float d=length(vec2(length((r.xy-vec2(3.,1.2))/vec2(1.,1.22))-3.3,r.z))-1.25;d=min(d,cap(r,vec3(1.4,-2.2,.4),vec3(3.6,-5.,.3),1.15));A(d*.75,WOOD,.06+(h21(floor(r.xy*1.6))>.86&&r.z>.3?.55:0.));}
#endif
#ifdef D_gingham
void model(vec3 p){vec2 g=floor(p.xz/2.6);float n=mod(g.x,2.)+mod(g.y,2.);A(rbox(p-vec3(0,.2,0),vec3(10.2,.7,10.2),.4),n<.5?WHITE:n<1.5?PINK:CORAL,max(abs(p.x),abs(p.z))>9.3?.1:n<.5?-.2:-.12);}
#endif
