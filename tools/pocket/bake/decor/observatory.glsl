#ifdef D_telescope
void model(vec3 p){FB vec3 q=p;for(float i=0.;i<3.;i++){float a=i*2.094+.5;A(cap(q,vec3(cos(a)*5.6,.4,sin(a)*5.6),vec3(0,14,0),.7),WOOD,.08);A(sph(q-vec3(cos(a)*5.6,.6,sin(a)*5.6),.9),BRASS,.15);}A(cylY(q-vec3(0,7,0),2.4,.3),BRASS,.15);A(sph(q-vec3(0,14.8,0),1.8),BRASS,.1);vec3 t=q-vec3(0,17,0);t.yz=rot(.62)*t.yz;t.x-=0.;A(cylZ(t-vec3(0,0,3),2.1,6.),CLOTH2,-.04);A(cylZ(t-vec3(0,0,10.),2.7,1.7),BRASS,.12);A(cylZ(t-vec3(0,0,11.4),2.2,.5),GLASS,.4,.35);A(cylZ(t-vec3(0,0,-3.4),2.4,.7),BRASS,.15);A(cylZ(t-vec3(0,0,-6),1.4,2.4),BRASS,.05);A(cylZ(t-vec3(0,0,-8.6),1.7,.6),INK,.15);A(cap(t,vec3(0,2.9,-2),vec3(0,2.9,4),.7),BRASS,.2);A(cylZ(t-vec3(0,0,3.4),2.3,.5),BRASS,.2);}
#endif
#ifdef D_moon
void model(vec3 p){vec3 q=p;for(float i=0.;i<3.;i++){float a=i*2.1;A(cap(q,vec3(cos(a)*3.2,.4,sin(a)*3.2),vec3(0,6,0),.6),WOODD,.1);}A(cylY(q-vec3(0,6.6,0),1.4,.9),BRASS,.12);A(max(torZ(q-vec3(0,13,0),5.2,.45),-q.x-1.),BRASS,.15);vec3 m=q-vec3(0,13,0);float c=0.;for(float i=0.;i<9.;i++){vec3 n=normalize(vec3(h11(i),h11(i+11.),h11(i+23.))-.5);float d=length(m/4.4-n);if(d<.34)c=min(c,d<.24?-.22:.05);}A(sph(m,4.4),CREAM,-.12+c*1.5,.3);A(sph(q-vec3(0,18.4,0),.7),BRASS,.3);}
#endif
#ifdef D_orrery
void model(vec3 p){vec3 q=p;A(cylY(q-vec3(0,.8,0),5.4,.6)-.3,WOODD,.08);A(cylY(q-vec3(0,2,0),4.,.6)-.2,BRASS,.12);A(cylY(q-vec3(0,8,0),.8,6.),BRASS,.05);A(sph(q-vec3(0,15.2,0),2.6),AMBERG,.5,1.);for(float i=0.;i<4.;i++){float r=4.1+i*1.35-.3*step(2.5,i),w=i<1.?2.:i<2.?-1.:1.,a=P[0]*.7854*w+i*1.9,y=9.4+i*1.3;vec3 e=vec3(cos(a)*r,0,sin(a)*r);A(cap(q,vec3(0,y,0),e+vec3(0,y,0),.3),BRASS,.15);A(cap(q,e+vec3(0,y,0),e+vec3(0,y+3.4,0),.28),BRASS,.15);vec3 b=q-e-vec3(0,y+4.2,0);A(sph(b,i<1.?.9:i<2.?1.4:i<3.?1.1:1.7),i<1.?CORAL:i<2.?BLUEG:i<3.?LEAF:LILAC,.15+(i>2.?.15*sin(b.y*4.):0.));if(i>2.){b.xy=rot(.4)*b.xy;A(torY(b,2.5,.3),CREAM,.2);}}}
#endif
#ifdef D_daybed
void model(vec3 p){FB vec3 q=p;for(float i=0.;i<4.;i++)A(cap(q,vec3((mod(i,2.)*2.-1.)*11.8,.4,(i<2.?-1.:1.)*4.6),vec3((mod(i,2.)*2.-1.)*11.8,5,(i<2.?-1.:1.)*4.6),.8),BRASS,.1);rb(q,vec3(-13,3.4,-6),vec3(13,6,6),.7,WOODD,.05);rb(q,vec3(-12.4,5.6,-5.4),vec3(12.4,9.4,5.6),1.6,WALLB,.06+(length(mod(q.xz,4.)-2.)<.5?-.25:0.));vec3 h=q-vec3(-12.,11.4,0);h.xy=rot(.3)*h.xy;A(rbox(h,vec3(1.7,5.4,5.6),1.6),WALLB,.02);A(cylZ(q-vec3(-13.4,16.4,0),1.6,5.2)-.3,WALLB,.12);A(cylZ(q-vec3(-9,10.6,0),1.9,4.4)-.4,AMBERG,.1);rb(q,vec3(2,7,-5.8),vec3(11,10,6.2),.8,LILAC,.04+(STAR5(mod(q.xz,4.4)-2.2,1.2)<0.?.4:0.));A(rbox(q-vec3(5,10.2,1),vec3(2.6,.5,1.9),.2),CORAL,.12);}
#endif
#ifdef D_charts
void model(vec3 p){vec3 q=p;for(float i=0.;i<5.;i++){vec3 b=q-vec3(0,1.1+i*1.9,0);b.xz=rot(i*1.3)*b.xz;float m=i<1.?CORAL:i<2.?CLOTH2:i<3.?TEAL:i<4.?LILAC:AMBERG;A(rbox(b,vec3(3.4-.2*i,.9,2.5),.2),m==AMBERG?BRASS:m,.08);A(box(b-vec3(.4,0,.3),vec3(3.2-.2*i,.6,2.5)),PAPER,.05);}vec3 r=q-vec3(0,11,0);A(cap(r,vec3(-3,.2,-1),vec3(3,.2,1.),.9),PAPER,.1);A(cap(r,vec3(-3,0,1.2),vec3(2.8,.2,-1.2),.8),PAPER,-.02);A(torX(vec3(r.x,r.y-.2,r.z),.9,.3),CORAL,.1);A(cap(r,vec3(2.6,.6,1.2),vec3(3.,4.6,.4),.3),BRASS,.2);}
#endif
#ifdef D_starlamp
void model(vec3 p){vec3 q=p;A(cylY(q-vec3(0,.7,0),3.2,.6)-.2,INK,.12);A(cap(q,vec3(0,1,0),vec3(0,15,0),.6),BRASS,.12);vec3 s=q-vec3(0,19,0);float d=1e3;for(float i=0.;i<6.;i++){vec3 n=i<1.?vec3(1,0,0):i<2.?vec3(-1,0,0):i<3.?vec3(0,1,0):i<4.?vec3(0,-1,0):i<5.?vec3(0,0,1):vec3(0,0,-1);d=min(d,cone(s,vec3(0),n*6.6,1.5,.1));}for(float i=0.;i<8.;i++){vec3 n=normalize(vec3(mod(i,2.)*2.-1.,mod(floor(i/2.),2.)*2.-1.,i<4.?-1.:1.));d=min(d,cone(s,vec3(0),n*3.4,1.5,.3));}A(d*.8,AMBERG,.32,.9);}
#endif
#ifdef D_starchart
void model(vec3 p){WQ rb(q,vec3(-10,1,0),vec3(10,20.6,1),.3,WOODD,.12);bx(q,vec3(-9,2,0),vec3(9,19.6,1.4),WALLB,-.34);vec2 u=q.xy-vec2(0,10.8);float l=length(u);if(abs(l-7.6)<.25||abs(l-4.4)<.2||(abs(u.x)<.18||abs(u.y)<.18)&&l<7.6)bx(q,vec3(-8.8,2.2,0),vec3(8.8,19.4,1.5),BLUEG,-.1);
  vec2 s[7]=vec2[7](vec2(-5.4,3.),vec2(-3.4,4.4),vec2(-1.2,3.6),vec2(.6,1.4),vec2(1.4,-1.8),vec2(4.6,-1.4),vec2(4.2,1.8));for(int i=0;i<7;i++){A(max(length(u-s[i])-.72,abs(q.z-1.2)-.6),AMBERG,.5,.7);if(i<6){vec3 a=vec3(s[i],1.4),b=vec3(s[i+1],1.4);A(cap(vec3(u,q.z),a,b,.22),CREAM,.2,.2);}}A(cap(vec3(u,q.z),vec3(s[6],1.4),vec3(s[3],1.4),.22),CREAM,.2,.2);for(float i=0.;i<14.;i++){vec2 k=(vec2(h11(i),h11(i+40.))-.5)*vec2(16.,15.);A(max(length(u-k)-.36,abs(q.z-1.2)-.5),WHITE,.2,.5);}}
#endif
#ifdef D_comet
void model(vec3 p){WQ vec3 r=q-vec3(4.,8.2,1.6);A(max(STAR5(r.xy,3.4),abs(r.z)-.9)*.6,BRASS,.22,.15);for(float i=0.;i<4.;i++){vec3 a=vec3(3.,8.-i*.6+.6,1.4),b=vec3(-6.4+i*.9,6.6-i*1.9,1.1);A(cone(q,a,b,.75-.1*i,.2),i==1.?AMBERG:BRASS,.12+.05*i);}for(float i=0.;i<3.;i++){vec3 s=q-vec3(-4.6+i*3.2,10.4-abs(i-1.)*1.2,1.1);A(max(STAR5(s.xy,1.3),abs(s.z)-.5)*.6,CREAM,.2,.2);}}
#endif
#ifdef D_phases
void model(vec3 p){WQ A(cap(q,vec3(-9.6,10.6,1),vec3(9.6,10.6,1),.45),BRASS,.12);for(float i=0.;i<5.;i++){float x=-7.8+i*3.9,y=5.6-1.4*(1.-abs(i-2.)*.5);A(cap(q,vec3(x,10.6,1),vec3(x,y+1.6,1),.2),BRASS,.1);vec3 m=q-vec3(x,y,1.2);float d=max(length(m.xy)-1.85,abs(m.z)-.6);float o=i==0.?1.3:i==1.?.3:i==3.?-.3:-1.3;A(d,CLOTH2,-.25);if(i==2.)A(d-.1,CREAM,.2,.4);else{float s=i<2.?1.:-1.;float c=abs(o)>1.?max(d-.1,-(length(m.xy-vec2(-s*1.2,0))-1.9)):max(d-.1,-s*m.x);A(c,CREAM,.2,.4);}}}
#endif
#ifdef D_skyrug
void model(vec3 p){float l=length(p.xz);vec2 g=floor(p.xz/3.4),f=mod(p.xz,3.4)-1.7;float h=h21(g+3.);float m=63.,b=-.2+.1*n3(p*.4),e=0.;if(l>9.2){m=BRASS;b=.08;}else{if(h>.45&&STAR5(f-vec2(h-.7,.6-h),.5+h)<0.){m=AMBERG;b=.35;}vec2 c=p.xz-vec2(-3.2,-2.6);if(length(c)<3.2&&length(c-vec2(1.5,.9))>2.6){m=CREAM;b=.25;}}A(max(l-10.2,abs(p.y-.2)-.7)*.8,m,b);}
#endif
