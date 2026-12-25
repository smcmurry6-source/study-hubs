// Lacework: spins, and won't be hurried. A round purple spider in a lace shawl she made, with her needles up. The lace is BELLY. P[11] draws the thread out
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],z=P[11];float k=clamp(p.y/80.,0.,1.3);p.x-=(P[7]*38.+1.2*sin(t))*k*k;p.y/=1.-sq*.24;p.xz/=1.+sq*.18+P[10];p.x-=w*sin(p.y*.17+t*4.)*2.2;float up=2.*sin(t);
  // legs: six to stand on, knees higher than she is
  for(float i=-1.;i<2.;i+=2.)for(float j=0.;j<3.;j++){vec3 a=vec3(i*13.,30.+up*.4,-3.-j*4.),kn=vec3(i*(33.+j*6.),51.-j*8.+up*.7*(j-1.),6.-j*13.),f=vec3(i*(41.+j*7.),1.6,13.-j*17.);A(cone(p,a,kn,4.2,3.),SLIME,-.06);A(cone(p,kn,f,3.,1.7),SLIME,-.02);A(sph(p-kn,4.),SPOT,.05);A(ell(p-f,vec3(3.6,2.4,4.2)),SPOT,0.);}
  // behind her, the rest of her, with the best of the lace on it
  vec3 q=p-vec3(12.,45.+up*.6,-17.);float ab=ell(q,vec3(31.,29.,27.));A(ab,SLIME,-.05+.1*(fbm(q*.09)-.5));{vec3 n=normalize(q-vec3(0,-5.,0));float a=atan(n.x,n.y),r=acos(clamp(dot(n,normalize(vec3(-.16,.5,.85))),-1.,1.));vec3 u=normalize(cross(vec3(0,1,0),vec3(-.16,.5,.85))),v=cross(normalize(vec3(-.16,.5,.85)),u);a=atan(dot(n,u),dot(n,v));float s=abs(sin(a*5.)),rr=r*8.4;float ln=min(abs(fract(rr+s*.42)-.5)-.0,abs(sin(a*5.))*.9);if(r<1.42-.12*s&&(ln<.13||r>1.3-.12*s))A(ab-1.1,BELLY,.1);}
  // the front of her, round, and pleased with itself
  vec3 h=p-vec3(-4,40.+up,9);float d=ell(h,vec3(24.,21.,20.));vec3 hl=vec3(-34.-P[5]*18.,22.+P[5]*24.+sin(t*2.)*1.6,23.),hr=vec3(22.+P[6]*12.,22.+P[6]*34.-sin(t*2.)*1.6,25.);
  float ar=min(cone(p,vec3(-17,29,12),hl,5.,3.6),cone(p,vec3(13,29,12),hr,5.,3.6));ar=min(ar,min(sph(p-hl,4.8),sph(p-hr,4.8)));float all=smin(d,ar,3.);vec3 mq=h-vec3(-2.,-10.-mo*1.6,17.);mq.y-=mq.x*mq.x*.035*(P[4]>0.?1.:-1.);float cav=ell(mq,vec3(7.+mo*2.,1.3+mo*6.4,9.));all=smax(all,-cav,1.2);A(all*.92,cav<1.1?SPOT:SLIME,.06+.1*(fbm(p*.12)-.5));A(max(cav+.8,d-14.),MOUTH,-.3);for(float i=-1.;i<2.;i+=2.)A(cone(h,vec3(-2.+i*4.4,-8.4,18.4),vec3(-2.+i*4.,-13.2-mo*1.5,20.4),1.8,.5),TOOTHY,.12);
  // two eyes for you, four to keep count of the stitches, and a pair of glasses for the first two
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-9.4,2.6,13.),8.4,lk,P[3],-1.);eyeBall(h,vec3(7.6,3.4,13.8),9.,lk,P[3],1.);for(float i=0.;i<4.;i++){vec3 e=h-vec3(-12.+i*7.4,14.4+1.6*sin(i*1.05+.4),12.6-abs(i-1.5)*1.4);A(sph(e,2.8),P[3]>.8?SLIME:EYEW,.1);if(P[3]<=.8)A(sph(e-vec3(P[8]*1.6,P[9]*1.4,1.8),1.5),INK,-.3);}
  for(float i=-1.;i<2.;i+=2.)A(max(torZ(h-vec3(-.9+i*8.7,-1.8,22.4),6.8,.9),h.y+.6),BRASS,.15);A(cap(h,vec3(-3.,-1.4,23.4),vec3(1.4,-1.2,23.6),.8),BRASS,.15);
  // hair up in a bun, with a pin in it, and a pincushion's worth of others
  A(max(ell(h-vec3(0,2.,-3.),vec3(24.8,22.6,20.)),-(h.y-12.+h.z*.42)),SPOT,.08+.16*sin(h.x*.7+h.y*.2));vec3 bn=h-vec3(2.,25.,-4.);A(ell(bn,vec3(10.,8.6,9.6)),SPOT,.1+.18*sin(length(bn.xy-vec2(-2.,1.))*1.5));A(cap(bn,vec3(-13,-3,3),vec3(13,7,3),.9),STEEL,.2);A(sph(bn-vec3(13.6,7.2,3),2.6),CORAL,.15);A(cap(bn,vec3(9,-6,4),vec3(-10,8,4),.8),STEEL,.2);A(sph(bn-vec3(-10.6,8.4,4),2.2),TEAL,.15);
  // the shawl
  {vec3 s=p-vec3(-3.,25.+up*.7,7.);float a=atan(s.z,s.x);float sc=abs(sin(a*7.));float sd=max(abs(length(s.xz*vec2(1.,1.08))-21.-(-s.y)*.5)-1.4,abs(s.y+1.)-6.-2.6*sc);float hole=min(length(vec2(fract(a*2.23)-.5,(s.y+3.)*.12)),length(vec2(fract(a*2.23+.5)-.5,(s.y-2.)*.12)));A(sd*.7,BELLY,hole<.2?-.42:.06);A(sph(p-vec3(-10.,25.+up*.7,29.),2.8),BRASS,.2);}
  // needles, and what's on them: she has no idea what it'll be yet
  for(float i=0.;i<2.;i++){vec3 g=i<1.?hl:hr;float s=i<1.?1.:-1.;vec3 a=g+vec3(-s*7.,-5.,1.),b=g+vec3(s*17.,12.+3.*sin(t*2.+i*3.),5.);A(cap(p,a,b,1.3),STEEL,.25);A(sph(p-a,2.6),i<1.?CORAL:TEAL,.1);}
  vec3 m=mix(hl,hr,.5)+vec3(0,-3.+6.*z,4.);vec3 kq=p-m;float wd=13.*(1.+.5*z),kn2=max(max(abs(kq.x)-wd,abs(kq.y+7.)-9.-1.6*abs(sin(kq.x*.5))),abs(kq.z+.1*kq.y+1.2*sin(kq.x*.3+t))-1.);A(kn2*.7,BELLY,(length(fract(vec2(kq.x*.2,kq.y*.2))-.5)<.26?-.45:.08));
}
