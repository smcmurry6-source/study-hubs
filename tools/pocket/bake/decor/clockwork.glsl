#define TEETH(u,r,n,h) (length(u)-(r)-(h)*smoothstep(-.35,.35,cos(atan((u).y,(u).x)*(n))))
#ifdef D_grandfather
void model(vec3 p){FB vec3 q=p;rb(q,vec3(-4.6,0,-3),vec3(4.6,5,3),.4,WOODD,.05);rb(q,vec3(-3.5,4,-2.6),vec3(3.5,24,2.4),.4,WOODD,-.02);bx(q,vec3(-2.3,6.4,1),vec3(2.3,22,2.7),INK,.05);rb(q,vec3(-5,23,-3),vec3(5,33,3),.6,WOODD,.08);A(max(cylZ(q-vec3(0,32.4,0),4.8,2.9),32.-q.y),WOODD,.12);A(sph(q-vec3(0,38,1),1.),BRASS,.25);A(cylZ(q-vec3(0,28.4,3),3.8,.4),BRASS,.12);A(cylZ(q-vec3(0,28.4,3.3),3.1,.4),PAPER,.1);A(cap(q,vec3(0,28.4,4),vec3(0,30.6,4),.32),INK);A(cap(q,vec3(0,28.4,4),vec3(1.6,27.6,4),.32),INK);
  float a=.3*sin(P[0]*1.571);vec3 b=q-vec3(0,21.6,3.1);b.xy=rot(a)*b.xy;A(cap(b,vec3(0),vec3(0,-10.6,0),.3),BRASS,.2);A(cylZ(b-vec3(0,-11.4,0),1.6,.3)-.15,BRASS,.35);for(float s=-1.;s<2.;s+=2.)A(sph(q-vec3(s*4.4,.6,2.6),.9),BRASS,.15);}
#endif
#ifdef D_geartable
void model(vec3 p){vec3 q=p;A(cylY(q-vec3(0,.7,0),4.,.6)-.2,STEEL,-.05);A(cylY(q-vec3(0,5,0),1.2,4.6),BRASS,.05+.15*sin(q.y*3.));for(float i=0.;i<4.;i++){float a=i*1.571;A(cap(q,vec3(cos(a)*3.8,1,sin(a)*3.8),vec3(cos(a)*1.4,5,sin(a)*1.4),.5),STEEL);}float d=max(TEETH(q.xz,6.,12.,.9),abs(q.y-9.8)-.8)*.8;A(d,BRASS,.05);A(max(abs(length(q.xz)-4.2)-.4,abs(q.y-10.4)-.5),BRASS,.3);A(cylY(q-vec3(0,10.6,0),3.6,.25),GLASS,.12);A(cylY(q-vec3(1.6,12,1),1.2,1.3),CREAM);A(cylY(q-vec3(1.6,13.4,1),.9,.12),WOODD);A(max(TEETH(q.xz-vec2(-2,-1.4),1.5,7.,.5),abs(q.y-11.4)-.5)*.7,STEEL,.2);}
#endif
#ifdef D_rivet
void model(vec3 p){FB vec3 q=p;for(float i=0.;i<4.;i++)A(cap(q,vec3((mod(i,2.)*2.-1.)*4.8,.4,(i<2.?-1.:1.)*4.4),vec3((mod(i,2.)*2.-1.)*4.6,4,(i<2.?-1.:1.)*4.2),.8),BRASS,.1);rb(q,vec3(-6,3,-5.6),vec3(6,8,5.8),1.2,LEATHER,-.1);rb(q,vec3(-4.2,7,-3),vec3(4.2,9.8,6),1.2,LEATHER,.08);vec3 b=q-vec3(0,13.4,-4.6);b.yz=rot(-.14)*b.yz;vec2 g=mod(b.xy+vec2(floor(b.y/3.)*1.5,0),3.)-1.5;A(rbox(b,vec3(5.6,7.4,1.9),1.8),LEATHER,.02+(length(g)<.55?-.3:.0));for(float s=-1.;s<2.;s+=2.){rb(q,vec3(s*5.6-1.5,5,-5.4),vec3(s*5.6+1.5,12.4,5.8),1.4,LEATHER,.0);for(float i=0.;i<4.;i++)A(sph(q-vec3(s*5.6,4.4+i*2.1,6.),.5),BRASS,.35);}A(cap(q,vec3(-5,21,-6),vec3(5,21,-6),.8),BRASS,.15);}
#endif
#ifdef D_musicbox
void model(vec3 p){vec3 q=p;for(float i=0.;i<4.;i++)A(cap(q,vec3((mod(i,2.)*2.-1.)*2.6,.3,(i<2.?-1.:1.)*2.6),vec3((mod(i,2.)*2.-1.)*2.6,6,(i<2.?-1.:1.)*2.6),.5),WOODD);rb(q,vec3(-3.3,6,-3.3),vec3(3.3,10,3.3),.4,CORAL,abs(q.y-8.)<.4?.35:.02);rb(q,vec3(-3.6,9.6,-3.6),vec3(3.6,10.6,3.6),.3,BRASS,.12);A(cap(q,vec3(3.4,8,0),vec3(4.6,8,0),.4),BRASS);A(sph(q-vec3(4.8,9.,0),.7),BRASS,.3);vec3 l=q-vec3(0,13.4,-4.);l.yz=rot(-.25)*l.yz;A(rbox(l,vec3(3.4,3.2,.5),.3),CORAL,.08);A(rbox(l-vec3(0,0,.4),vec3(2.7,2.5,.3),.2),GLASS,.3);vec3 d=q-vec3(0,10.6,0);d.xz=rot(P[0]*1.571)*d.xz;A(cone(d,vec3(0,1.2,0),vec3(0,3.,0),1.9,.5),PINK,.12+.15*sin(atan(d.z,d.x)*6.));A(ell(d-vec3(0,4.2,0),vec3(1.1,1.3,1.)),TOOTHY,.1);for(float s=-1.;s<2.;s+=2.)A(cap(d,vec3(s*.8,4,0),vec3(s*1.3,6.8,.2),.3),TOOTHY);A(sph(d-vec3(.4,4.4,1.),.26),INK);}
#endif
#ifdef D_pipelamp
void model(vec3 p){vec3 q=p;A(cylY(q-vec3(0,.7,0),3.4,.6)-.2,STEEL,-.05);A(cap(q,vec3(0,1,0),vec3(0,15,0),.9),BRASS,.0);A(cap(q,vec3(0,15,0),vec3(0,20,-1.6),.9),BRASS,.05);A(cap(q,vec3(0,20,-1.6),vec3(0,20.4,2.8),.9),BRASS,.12);for(float i=0.;i<3.;i++)A(cylY(q-vec3(0,4.+i*5.,0),1.4,.6),BRASS,.2);A(torX(q-vec3(1.6,9.,0),1.5,.4),CORAL,.1);A(cap(q,vec3(0,9,0),vec3(1.6,9,0),.5),BRASS);A(cone(q,vec3(0,20,2.8),vec3(0,17.6,2.8),.9,1.6),STEEL,.05);A(ell(q-vec3(0,15.6,2.8),vec3(1.7,2.2,1.7)),AMBERG,.4,1.);A(max(abs(length(q.xz-vec2(0,2.8))-2.)-.25,max(abs(q.y-15.6)-2.4,(mod(atan(q.z-2.8,q.x),1.05)>.3?1.:-1.))),STEEL,.2);}
#endif
#ifdef D_robot
void model(vec3 p){vec3 q=p,m=vec3(abs(p.x),p.yz);float w=sin(P[0]*1.571)*sign(p.x),l=max(0.,w)*1.1;
  rb(m,vec3(.5,l,-1.4),vec3(2.9,2.+l,2.4),.5,STEEL,-.05);A(cap(m,vec3(1.7,2.+l,0),vec3(1.7,5,0),.7),STEEL);A(cap(m,vec3(3.4,10,0),vec3(4.,6.4,1.4+w*1.4),.75),STEEL,.05);A(sph(m-vec3(4.,5.8,1.6+w*1.4),1.1),CORAL,.1);
  rb(q,vec3(-3.2,4.6,-2.4),vec3(3.2,11.4,2.6),.7,TEAL,.04);A(cylZ(q-vec3(0,8.4,2.6),1.5,.3),PAPER,.1);A(cap(q,vec3(0,8.4,3.1),vec3(.9*cos(P[0]*1.571),8.4+.9*sin(P[0]*1.571),3.1),.25),CORAL);A(sph(q-vec3(0,5.8,2.7),.42),AMBERG,.4,.5);A(sph(m-vec3(1.6,5.8,2.7),.42),q.x<0.?CORAL:LEAF,.4,.5);
  rb(q,vec3(-2.7,12,-2.1),vec3(2.7,16.6,2.3),.7,TEAL,.12);A(cylZ(m-vec3(1.2,14.6,2.4),.85,.4),AMBERG,.5,.9);bx(q,vec3(-1.4,12.9,2),vec3(1.4,13.4,2.6),INK,0.);A(cap(q,vec3(0,16.4,0),vec3(0,18.4,0),.3),STEEL);A(sph(q-vec3(0,19,0),.8),CORAL,.3,.4);A(torZ(vec3(m.x-1.3,q.y-8.4,q.z+3.4),1.,.4),BRASS,.2);R.x=min(R.x,abs(p.x)+.3);}
#endif
#ifdef D_cuckoo
void model(vec3 p){WQ rb(q,vec3(-2.6,2.4,0),vec3(2.6,8,2.4),.3,WOODD,.05);vec3 r=q-vec3(0,8,0);for(float s=-1.;s<2.;s+=2.){vec3 e=r-vec3(s*1.7,1.,1.4);e.xy=rot(s*-.72)*e.xy;A(rbox(e,vec3(2.7,.5,2.),.25),CORAL,.1);}A(max(abs(r.x)+r.y-2.6,max(abs(r.z-1.1)-1.2,-r.y-.5))*.7,WOODD,.05);A(cylZ(q-vec3(0,4.9,2.4),1.7,.3),PAPER,.12);A(cap(q,vec3(0,4.9,2.9),vec3(0,6.1,2.9),.24),INK);A(cap(q,vec3(0,4.9,2.9),vec3(.8,4.6,2.9),.24),INK);float o=P[0]>1.5?2.:0.;A(sph(q-vec3(0,8.3,2.+o),.85),AMBERG,.15);if(o>0.)A(cone(q,vec3(0,8.2,4.6),vec3(0,8.1,5.6),.35,.1),CORAL);float a=.35*sin(P[0]*1.571);vec3 b=q-vec3(0,2.6,1.4);b.xy=rot(a)*b.xy;A(cap(b,vec3(0),vec3(0,-2.4,0),.2),BRASS);A(sph(b-vec3(0,-2.6,0),.7),BRASS,.3);for(float s=-1.;s<2.;s+=2.)A(ell(q-vec3(s*2.9,3.2,2.2),vec3(.8,.6,.4)),LEAF,.1);}
#endif
#ifdef D_gears
void model(vec3 p){WQ float t=P[0]*.13;vec3 a=q-vec3(-1.6,7.6,1.2);a.xy=rot(t)*a.xy;float d=max(TEETH(a.xy,5.,12.,.9),abs(a.z)-.8)*.75;d=max(d,-(abs(length(a.xy)-2.9)-.9+.9*step(abs(sin(atan(a.y,a.x)*2.)),.28)));A(d,BRASS,.05);A(cylZ(a,1.,1.3),STEEL,.2);vec3 b=q-vec3(3.6,14.8,1.6);b.xy=rot(-t*12./8.+.2)*b.xy;A(max(TEETH(b.xy,3.2,8.,.8),abs(b.z)-.8)*.75,STEEL,.02);A(cylZ(b,1.,1.4),BRASS,.25);vec3 c=q-vec3(-3.4,17.2,1.);c.xy=rot(t*12./7.)*c.xy;A(max(TEETH(c.xy,2.4,7.,.8),abs(c.z)-.7)*.75,CORAL,.05);A(cylZ(c,.7,1.2),BRASS,.25);vec3 e=q-vec3(5.,6.6,.9);e.xy=rot(-t*2.)*e.xy;A(max(TEETH(e.xy,1.5,6.,.7),abs(e.z)-.6)*.7,BRASS,.1);}
#endif
#ifdef D_gauges
void model(vec3 p){WQ A(cap(q,vec3(-6.4,3,1),vec3(6.4,3,1),.7),BRASS,.0);A(cap(q,vec3(-6.4,3,1),vec3(-6.4,0,1),.7),BRASS);A(cap(q,vec3(6.4,3,1),vec3(6.4,11,1),.7),BRASS);for(float i=0.;i<3.;i++){float x=-4.2+i*4.1,r=i==1.?2.5:1.8,y=i==1.?7.6:6.6;A(cap(q,vec3(x,3,1),vec3(x,y,1),.5),BRASS,.05);vec3 c=q-vec3(x,y,1.8);A(cylZ(c,r,.7)-.2,BRASS,.12);A(cylZ(c-vec3(0,0,.5),r-.5,.6),PAPER,.12);float a=.6+i*1.1;A(cap(c-vec3(0,0,1.2),vec3(0),vec3(cos(a),sin(a),0)*(r-.8),.26),CORAL,.1);}A(torZ(q-vec3(1.9,2.8,2.4),1.4,.4),CORAL,.12);}
#endif
#ifdef D_clockrug
void model(vec3 p){float l=length(p.xz),a=atan(p.z,p.x);float m=l>9.?BRASS:l>8.3?INK:PAPER,b=.02;float k=abs(mod(a+.2618,.5236)-.2618)*l;if(l>6.4&&l<7.8&&k<.45)m=INK;vec2 h=rot(.5)*p.xz;if(abs(h.y)<.55&&h.x>-1.&&h.x<5.8)m=INK;h=rot(2.3)*p.xz;if(abs(h.y)<.7&&h.x>-1.&&h.x<4.)m=INK;if(l<1.2)m=CORAL;A(max(l-10.2,abs(p.y-.2)-.7)*.8,m,b);}
#endif
