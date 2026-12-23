// the Red Complex's raft: roots lashed together, a moss carpet, a lantern on a pole and a patched sail. POOL: the water it sits on. P[0] phase
void lantern0(vec3 p){A(cylY(p-vec3(0,9.5,0),1.2,2.),WOODD);A(cone(p,vec3(0,6,0),vec3(0,9,0),5.2,1.5),BRASS,-.05);A(cylY(p,4.,5.),AMBERG,.35,1.);for(float i=0.;i<4.;i++){vec2 c=vec2(cos(i*1.571+.4),sin(i*1.571+.4))*4.5;A(cap(p,vec3(c.x,-5,c.y),vec3(c.x,5,c.y),.75),WOODD);}A(cylY(p-vec3(0,-6,0),5.2,1.),BRASS);A(torZ(p-vec3(0,13,0),2.4,.8),BRASS);}
#ifndef POOL
void model(vec3 p){float t=P[0];
  for(float i=0.;i<6.;i++){float z=-6.+i*17.,o=9.*h11(i+3.)-4.;vec3 q=p-vec3(o,-2.+1.2*h11(i),z);float x=clamp(q.x,-88.,88.),r=8.2+1.4*sin(q.x*.05+i)+.8*n3(vec3(q.x*.14,i,2.));float a=atan(q.y,q.z);float d=length(vec3(q.x-x,q.yz))-r;d=max(d,abs(q.x)-91.);A(d*.75,abs(q.x)>89.?BONE:BARK,abs(q.x)>89.?(mod(length(q.yz),3.)<1.1?-.3:-.05):.1*sin(a*7.+q.x*.05)+.16*(n3(vec3(q.x*.08,q.yz*.5))-.5));}
  float mo=max(p.y-6.6-3.2*n3(p*vec3(.13,.2,.13))-1.4*n3(p*.5),-(p.y-1.));float ed=length(max(abs(p.xz-vec2(0,37))-vec2(66,33),0.))-13.-7.*n3(vec3(p.xz*.09,3.));mo=smax(mo,ed,3.);A(mo*.6,MOSS,.34*(n3(p*vec3(.6,.3,.6))-.48));
  for(float i=0.;i<4.;i++){float x=-66.+i*44.+5.*h11(i);A(max(abs(p.x-x+2.*sin(p.z*.1))-2.6,max(abs(length(vec2(p.y+2.,max(abs(p.z-37.)-43.,0.)))-10.6)-1.5,-p.y-9.)),ROPE,.2*sin(p.z*1.1+p.y));}
  // the pole, its lantern, and a sail made of a gum leaf that has been mended
  vec3 m=p-vec3(70,0,-6);A(cone(m,vec3(0,0,0),vec3(3,104,0),3.4,2.2),WOOD,.1*sin(m.y*.7));A(cap(m,vec3(3,100,0),vec3(-20,103,6),1.6),WOODD);vec3 l=m-vec3(-20.+sin(t)*1.2,88,6);lantern0(l/.8);R.x*=1.;
  vec3 s=m-vec3(15,66,2);float bil=6.*cos(s.x*.055)*cos(s.y*.04)*(1.+.25*sin(t));float sl=max(abs(s.z-bil)-1.1,max(abs(s.x-4.)-19.-s.y*.14,abs(s.y)-27.));sl=max(sl,-(length(s.xy-vec2(20,-24))-7.));float bs=mod(s.y+30.,12.)<1.1?-.22:.05*sin(s.x*.4);A(sl*.6,CORAL,bs-.05);A(max(sl-.8,max(abs(s.x-9.)-6.,abs(s.y+7.)-6.))*.6,RUG,(mod(s.x+s.y,4.)<1.4?.2:0.));A(cap(m,vec3(-6,94,3),vec3(38,93,3),1.7),WOOD);A(cap(m,vec3(-2,39,3),vec3(33,39,3),1.5),WOOD);
  for(float i=0.;i<3.;i++){vec3 k=p-vec3(-78.+i*10.,6.,8.+i*9.);A(cone(k,vec3(0,-4,0),vec3(0,5.+i,0),1.8,1.4),CREAM);A(max(ell(k-vec3(0,5.+i,0),vec3(6.-i,5.-i*.6,6.-i)),-(k.y-4.6-i)),i==1.?CAPT:CAPR);}
}
#else
void model(vec3 p){float t=P[0];vec2 q=(p.xz-vec2(0,34))/vec2(112.,58.);float r=length(q)+.05*sin(atan(q.y,q.x)*5.+1.)+.03*sin(atan(q.y,q.x)*9.);
  float w=.7*sin(p.x*.13+t)+.7*sin(p.z*.2-t+p.x*.05);float d=max(p.y-w*.6,(r-1.)*52.);d=max(d,-p.y-5.);A(d*.7,WATER,-.16+.2*step(.8,sin(p.x*.16+3.*sin(p.z*.11+t)+t)*sin(p.z*.42+t))+(r>.93?.5:0.));
  float b=max(max((r-1.13)*52.,(1.-r)*52.),abs(p.y+1.)-2.4-1.4*n3(p*.3));A(b*.6,MOSS,.24*(n3(p*.6)-.5)-.1);}
#endif
