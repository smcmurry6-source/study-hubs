#ifdef D_horse
void model(vec3 p){FB vec3 q=p;float bob=1.3*sin(P[0]*1.0472);A(cylY(q-vec3(0,.7,0),4.6,.6)-.2,CORAL,.05);A(torY(q-vec3(0,1.2,0),4.4,.4),BRASS,.25);A(cap(q,vec3(0,1,0),vec3(0,27,0),.6),BRASS,.12+.2*sin(q.y*2.2+atan(q.z,q.x)));A(sph(q-vec3(0,27.6,0),1.1),BRASS,.3);
  q.y-=10.5+bob;float d=ell(q-vec3(-.2,0,0),vec3(5.4,2.9,2.3));d=smin(d,cap(q,vec3(3.4,1,0),vec3(6.,6.2,0),1.5),1.6);d=smin(d,cone(q,vec3(6.,6.4,0),vec3(9.2,4.7,0),1.5,.95),.8);A(d,WHITE,-.06);vec3 m=vec3(q.xy,abs(q.z));A(cone(m,vec3(4,-1.6,1.3),vec3(6.8,-3.4,1.4),1.,.7),WHITE,-.08);A(cone(m,vec3(6.8,-3.4,1.4),vec3(5.4,-6.2,1.4),.7,.6),WHITE,-.1);A(cone(m,vec3(-4,-1.4,1.3),vec3(-6.4,-3.8,1.4),1.1,.7),WHITE,-.08);A(cone(m,vec3(-6.4,-3.8,1.4),vec3(-7.8,-6.4,1.4),.7,.6),WHITE,-.1);A(sph(m-vec3(5.3,-6.6,1.4),.8),BRASS,.1);A(sph(m-vec3(-8,-6.7,1.4),.8),BRASS,.1);A(cone(m,vec3(6,7.6,.6),vec3(5.8,9,.8),.5,.15),WHITE);A(sph(m-vec3(7.1,6.3,1.3),.38),INK);
  A(cap(q,vec3(2.6,3.4,0),vec3(4.9,8.2,0),1.)-.2*sin(q.y*3.),CORAL,.12);A(cap(q,vec3(-5.2,1.2,0),vec3(-8.6,-1.6,0),1.1)-.2*sin(q.y*3.),CORAL,.1);A(max(ell(q-vec3(-.4,.6,0),vec3(3.1,2.9,2.7)),-q.y-.8),CLOTH2,abs(q.y+.3)<.5?.45:.05);A(ell(q-vec3(-.4,3.2,0),vec3(2.1,.9,1.7)),BRASS,.15);}
#endif
#ifdef D_popcorn
void model(vec3 p){FB vec3 q=p,m=vec3(abs(p.x),p.yz);A(cylX(m-vec3(6.3,3,-1),3.,.4),BRASS,length(vec2(q.y-3.,q.z+1.))<2.1?-.35:.15);A(cap(q,vec3(-6,1,4.6),vec3(-6,5,4.6),.6),WOODD);A(cap(q,vec3(6,1,4.6),vec3(6,5,4.6),.6),WOODD);rb(q,vec3(-6,4,-5),vec3(6,9.4,5),.5,CORAL,abs(q.x)<2.6&&abs(q.y-6.7)<1.2?.4:.0);bx(q,vec3(-6.2,9,-5.2),vec3(6.2,10,5.2),BRASS,.15);
  A(cap(vec3(m.xy,abs(q.z)),vec3(5.4,10,4.4),vec3(5.4,19,4.4),.45),BRASS,.2);A(max(ell(q-vec3(0,9.6,0),vec3(6,5.4+.6*sin(q.x*3.)*sin(q.z*3.),5)),9.-q.y)*.7,h31(floor(q*.9))>.6?AMBERG:CREAM,.12+.3*(h31(floor(q*1.1))-.5),.18);A(cylY(q-vec3(0,17.4,0),1.6,1.),STEEL,.1);
  float s=mod(atan(q.z,q.x)+3.1416,.7854)<.3927?1.:0.;A(max(cone(q,vec3(0,18.6,0),vec3(0,24.4,0),8.2,.6),18.4-q.y)*.75,s>.5?CORAL:WHITE,.0);A(sph(q-vec3(0,25.4,0),1.),BRASS,.3);}
#endif
#ifdef D_bigtop
void model(vec3 p){FB vec3 q=p;float a=atan(q.z,q.x),l=length(q.xz),st=mod(a+3.1416,.5236)<.2618?1.:0.;float wall=max(abs(l-8.8-.25*cos(a*12.))-.4,abs(q.y-6.8)-6.8);float gap=max(abs(q.x)-(3.4-.16*max(0.,q.y-7.)*2.),-q.z);A(max(wall,-gap)*.7,st>.5?CORAL:WHITE,-.03);float k=clamp((q.y-13.)/12.,0.,1.);A(max(abs(l-mix(10.4,.4,pow(k,.62)))-.5,max(12.8-q.y,q.y-25.))*.55,st>.5?CORAL:WHITE,.05);A(max(abs(l-10.2)-.5,abs(q.y-12.6+.7*abs(sin(a*6.)))-.8)*.7,BRASS,.12);A(cap(q,vec3(0,24,0),vec3(0,28.4,0),.35),BRASS);A(max(box(q-vec3(1.7,27.6,0),vec3(1.7,.9,.2)),q.x+abs(q.y-27.6)-3.2),AMBERG,.15);
  A(cylY(q-vec3(0,.3,0),8.8,.3),CLOTH2,-.1);A(ell(q-vec3(-2.6,2.,1.6),vec3(3.2,2.1,2.8)),AMBERG,.15,.1);A(ell(q-vec3(2.8,1.8,.4),vec3(2.9,1.9,2.6)),TEAL,.12,.1);rb(q,vec3(-.6,.6,3.4),vec3(2.4,1.6,5.4),.2,CORAL,.15);A(cap(q,vec3(-3.4,0,9.),vec3(-3.4,9.6,8.4),.5),BRASS,.15);A(cap(q,vec3(3.4,0,9.),vec3(3.4,9.6,8.4),.5),BRASS,.15);}
#endif
#ifdef D_drum
void model(vec3 p){float a=atan(p.z,p.x);A(cylY(p-vec3(0,4,0),3.2,3.6)-.2,abs(mod(a*1.273+4.,1.)-abs(p.y-4.)/7.-.25)<.1?BRASS:CLOTH2,.05);A(cylY(p-vec3(0,1,0),3.5,.6)-.2,CORAL,.08);A(cylY(p-vec3(0,7.6,0),3.5,.6)-.2,CORAL,.12);A(cylY(p-vec3(0,8.5,0),3.2,.3),CREAM,.12);}
#endif
#ifdef D_striker
void model(vec3 p){FB vec3 q=p;rb(q,vec3(-3.2,0,-2.6),vec3(3.2,2,3),.4,WOODD,.1);A(cylY(q-vec3(0,2.5,1.6),1.4,.5),CORAL,.15);rb(q,vec3(-1.5,1.6,-2.),vec3(1.5,27,-.6),.3,CREAM,.02);bx(q,vec3(-.5,3,-.7),vec3(.5,25.6,-.3),q.y<10.?LEAF:q.y<18.?AMBERG:CORAL,.15);for(float i=0.;i<5.;i++)bx(q,vec3(-1.4,6.+i*4.,-.7),vec3(1.4,6.6+i*4.,-.4),INK,.1);rb(q,vec3(-1.1,16,-.6),vec3(1.1,17.2,.2),.2,STEEL,.2);A(max(sph(q-vec3(0,28,-.8),2.2),26.8-q.y),BRASS,.25);A(sph(q-vec3(0,30.4,-.8),.6),BRASS,.3);A(cap(q,vec3(3.6,1,2),vec3(2.6,9,.4),.4),WOOD,.1);A(cylZ(q-vec3(3.6,1.6,2),1.2,1.7),CORAL);}
#endif
#ifdef D_balloons
void model(vec3 p){float t=P[0]*1.571;A(ell(p-vec3(0,1,0),vec3(1.6,1.2,1.6)),STEEL,.1);for(float i=0.;i<4.;i++){float a=i*1.7+.4;vec3 c=vec3(cos(a)*2.7+.5*sin(t+i),18.+i*1.9+.4*cos(t+i*2.),sin(a)*2.7);A(cap(p,vec3(0,1.8,0),c-vec3(0,2.6,0),.2),PAPER,.1);A(ell(p-c,vec3(2.3,2.8,2.3)),i<1.?CORAL:i<2.?AMBERG:i<3.?BLUEG:LEAF,.1);A(sph(p-c-vec3(-.9,1.1,1.3),.55),WHITE,.2);}}
#endif
#ifdef D_masks
void model(vec3 p){WQ for(float s=-1.;s<2.;s+=2.){vec3 r=q-vec3(s*3.4,5.4+s,1.);float d=max(ell(r,vec3(2.9,3.4,1.5)),-r.z);A(d,s<0.?WHITE:AMBERG,-.02);vec3 m=vec3(abs(r.x),r.yz);A(ell(m-vec3(1.1,.7,1.2),vec3(.75,.5,.6)),INK);A(max(abs(length(r.xy-vec2(0,s<0.?-.4:-3.2))-1.6)-.35,max(abs(r.z-1.)-.6,s<0.?r.y+1.1:-r.y-1.9)),CORAL,.05);A(sph(r-vec3(0,-.3,1.5),.7),CORAL,.2);A(max(ell(m-vec3(1.4,3.2,.2),vec3(1.9,1.3,.8)),-m.z),s<0.?CORAL:TEAL,.12);A(sph(m-vec3(2.8,4.3,.4),.6),BRASS,.3);}}
#endif
#ifdef D_marquee
void model(vec3 p){WQ vec3 r=q-vec3(0,10.6,1.);float d=STAR5(r.xy,7.6);A(max(d,abs(r.z)-1.)*.6,CORAL,.0);A(max(max(d,-(d+1.5)),abs(r.z-.4)-1.2)*.6,BRASS,.15);float a=atan(r.x,r.y),k=1.2566,b=mod(a+k*.5,k)-k*.5;vec2 u=length(r.xy)*vec2(sin(b),cos(b));u.x=abs(u.x);A(max(sph(vec3(u-vec2(0,5.4),r.z-1.4),.75),-1e3),AMBERG,.5,P[0]<.5?1.:.4);A(sph(vec3(u-vec2(1.35,3.4),r.z-1.4),.75),AMBERG,.5,P[0]<.5?.4:1.);A(sph(r-vec3(0,0,1.4),.9),AMBERG,.5,1.);}
#endif
#ifdef D_bunting
void model(vec3 p){WQ float dip=9.6-2.6*(1.-q.x*q.x/196.);A(max(length(vec2(q.y-dip,q.z-.7))-.4,abs(q.x)-13.8),ROPE,.12);float i=floor((q.x+14.)/4.),x=mod(q.x+14.,4.)-2.,c=mod(i,4.);A(max(max(abs(x)*1.9+(dip-q.y)-3.9,q.y-dip),max(abs(q.z-.8)-.3,abs(q.x)-13.6))*.42,c<1.?CORAL:c<2.?AMBERG:c<3.?TEAL:CLOTH2,.12);}
#endif
#ifdef D_bigtoprug
void model(vec3 p){float l=length(p.xz),a=atan(p.z,p.x)+3.1416;bool s=mod(a,.7854)<.3927;A(max(l-10.2,abs(p.y-.2)-.7)*.8,l>9.1?BRASS:l<2.4?AMBERG:s?CORAL:CREAM,l>9.1?.05:l<2.4?.1:-.08);}
#endif
