// Fever: a firefly with a temperature. Fast asleep until you're not feeling well either. BELLY is its lamp; P[11] is how high it's burning
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],z=P[11];p.y-=13.+2.6*sin(t);float k=clamp(p.y/80.,0.,1.3);p.x-=P[7]*36.*k*k;p.y/=1.-sq*.24;p.xz/=1.+sq*.2+P[10];p.x-=w*sin(p.y*.2+t*4.)*2.4;
  // the lamp, hung out behind and a bit below, in three rings
  vec3 l=p-vec3(13.,17.,-9.);l.xy=rot(.62+.06*sin(t))*l.xy;float lm=ell(l,vec3(20.,27.+z*2.,20.));float rg=smoothstep(.75,1.,cos(l.y*.48));A(lm+rg*1.2,rg>.5?SPOT:BELLY,rg>.5?0.:.16+.2*z-.004*abs(l.y),rg>.5?0.:.3+.5*z);
  if(z>.2)for(float i=0.;i<9.;i++){float a=i*.698+t*.3,s=.5+.5*sin(t*3.+i*2.4);vec3 o=vec3(cos(a)*18.,-6.+9.*sin(i*2.),sin(a)*18.);A(cone(l,o,o+vec3(cos(a)*7.,13.+13.*s*z,sin(a)*7.),6.*z,.5)*.8,s>.5?AMBERG:CORAL,.2,.85);}
  // the rest of it: round, and up to its chin in a scarf
  float d=ell(p-vec3(0,44,0),vec3(27,24,23.));d=smin(d,ell(p-vec3(3,24,-1),vec3(18,16,16.)),7.);
  vec3 hl=vec3(-31.-P[5]*17.,24.+P[5]*22.+sin(t+1.)*1.8,15.),hr=vec3(30.+P[6]*8.,24.+P[6]*34.+sin(t+2.4)*1.8,14.);float ar=min(cone(p,vec3(-13,27,7),hl,5.,3.4),cone(p,vec3(16,27,7),hr,5.,3.4));for(float i=-1.;i<2.;i++){ar=smin(ar,cone(p,hl,hl+vec3(-5.6,i*4.4,3.),2.6,1.5),1.6);ar=smin(ar,cone(p,hr,hr+vec3(5.6,i*4.4,3.),2.6,1.5),1.6);}for(float i=-1.;i<2.;i+=2.)ar=min(ar,cone(p,vec3(i*8.,13,4),vec3(i*11.+2.*sin(t+i),0.,9.),4.,3.));
  float all=smin(d,ar,3.);vec3 h=p-vec3(-1,45,0);vec3 mq=h-vec3(-2.,-10.-mo*1.8,20.);mq.y-=.5*sin(mq.x*1.1)*(1.-mo);float cav=ell(mq,vec3(8.+mo*2.,1.4+mo*7.,10.));all=smax(all,-cav,1.2);float m=SLIME,b=.05+.12*(fbm(p*.1)-.5);for(float i=-1.;i<2.;i+=2.)if(length((h-vec3(-1.+i*17.,-5.,16.))*vec3(1.,1.4,.7))<5.4){m=CORAL;b=.1+.2*z;}if(cav<1.1)m=SPOT;A(all*.9,m,b);A(max(cav+.8,d-16.),MOUTH,-.3);A(max(ell(mq-vec3(1,-3.-mo*3.,-2),vec3(5,3,6)),cav),CORAL,.05);
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-10.,4.,15.6),9.,lk,P[3],-1.);eyeBall(h,vec3(8.8,4.8,16.2),10.,lk,P[3],1.);
  A((torY((p-vec3(1,29.5,0))*vec3(1,1,1.1),19.4,5.)-.8*sin(atan(p.z,p.x)*20.)*.6)*.85,TEAL,.04+.16*sin(atan(p.z,p.x)*20.));A(cone(p,vec3(15,29,14),vec3(24.+2.*sin(t),10.,19.),4.6,5.6)*.9,TEAL,(mod(p.y+40.,7.)<2.6?.26:0.));
  // a thermometer, that it won't take out, not even to shout
  vec3 th=h-vec3(-6.,-9.6,22.);vec3 e=vec3(-19.,-4.+3.*mo,9.);A(cap(th,vec3(0),e,2.),WHITE,-.05);A(cap(th,vec3(0,0,1.),mix(vec3(0,0,1.),e,.35+.6*z),1.5),CORAL,.15,.3*z);A(sph(th-e,2.9),CORAL,.1,.4*z);
  // feelers, and an ice bag with a knot in it, that has slipped
  for(float i=-1.;i<2.;i+=2.){vec3 a=vec3(i*11.,20.,2.),bb=vec3(i*(19.+z*4.),35.+z*3.+2.*sin(t+i),3.),cc=vec3(i*(29.+z*2.),37.+z*12.+3.*sin(t*2.+i),5.);A(min(cone(h,a,bb,1.9,1.5),cone(h,bb,cc,1.5,1.1)),SPOT,.1);A(sph(h-cc,3.8),BELLY,.2,.35+.5*z);}
  vec3 ib=h-vec3(3.,23.-z*1.5,1.);ib.xy=rot(-.2-.05*sin(t))*ib.xy;A(ell(ib,vec3(18.,9.+z*.8,15.))-1.2*n3(ib*.3),BLUEG,.12+.14*(n3(ib*.2)-.5));A(cylY(ib-vec3(0,10,0),6.4,1.8)-.6,CORAL,.05);A(ell(ib-vec3(0,13.6,0),vec3(5.,3.,5.)),CORAL,.12);
  // four wings. The back two are thinking about it
  for(float i=-1.;i<2.;i+=2.)for(float j=0.;j<2.;j++){vec3 q=p-vec3(i*6.,40.-j*7.,-20.);q.xy=rot(i*(-.5+j*.7+.34*sin(t*2.+j)*(1.+z)))*q.xy;q.yz=rot(.3)*q.yz;float wg=ell(q-vec3(i*(25.-j*5.),0,0),vec3(27.-j*6.,11.-j*2.,1.8));A(wg*.8,SNOW,.1+(abs(q.y-.25*i*q.x*sin(q.x*.1))<.7?-.3:0.),.12+.2*z);}
}
