// Pulp wisp: a nerve with nobody to calm it down. A drop of pulp that floats, with branches for hair that spark at the tips. P[11] sets them on end
void branch(vec3 p,vec3 a,vec3 b,vec3 c,vec3 e,float g){A(cone(p,a,b,3.3,2.3),SLIME,.06);A(cone(p,b,c,2.3,1.2),SLIME,.12);A(cone(p,b,e,2.1,1.1),SLIME,.12);A(sph(p-c,2.7),AMBERG,.3,g);A(sph(p-e,2.3),AMBERG,.3,g);}
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],z=P[11];p.y-=15.+2.6*sin(t);float k=clamp(p.y/80.,0.,1.3);p.x-=P[7]*34.*k*k;p.y/=1.-sq*.24;p.xz/=1.+sq*.2+P[10];p.x-=w*sin(p.y*.2+t*4.)*2.4;
  // the drop, and a tail that never quite makes up its mind
  vec3 q=p;float lo=1.-clamp(q.y/34.,0.,1.);q.x-=lo*lo*(9.+7.*sin(t+.8));float d=ell(p-vec3(0,42,0),vec3(25,23,21.5));d=smin(d,cone(q,vec3(0,28,0),vec3(0,-6,0),15.,1.4),11.);
  vec3 hl=vec3(-34.-P[5]*15.,34.+P[5]*18.+sin(t+1.)*1.8,14.),hr=vec3(32.+P[6]*6.,34.+P[6]*28.+sin(t+2.4)*1.8,12.);float ar=min(cone(p,vec3(-17,40,6),hl,6.2,3.6),cone(p,vec3(18,40,6),hr,6.2,3.6));for(float i=-1.;i<2.;i++){ar=smin(ar,cone(p,hl,hl+vec3(-6.,i*5.,3.),2.8,1.3),2.);ar=smin(ar,cone(p,hr,hr+vec3(6.,i*5.,3.),2.8,1.3),2.);}
  float all=smin(d,ar,4.);vec3 h=p-vec3(-1,44,0);vec3 mq=h-vec3(-1.,-10.-mo*2.,19.);float zig=2.*(abs(fract(mq.x*.16)-.5)-.25)*(1.-mo);float cav=ell(mq-vec3(0,zig,0),vec3(8.+mo*1.5,1.5+mo*7.5,9.));all=smax(all,-cav,1.2);
  // you can see right into it: warm in the middle, with threads running through
  float core=length((p.xy-vec2(1.,25.))/vec2(10.,14.)),th=abs(n3(vec3(p.xy*.11,1.+.2*sin(t)))-.5);float m=SLIME,b=.03+.12*(fbm(p*.1)-.5),e=0.;if(p.z>0.&&core<1.){m=BELLY;b=.02+.2*(1.-core);e=.35*(1.-core);}if(th<.03&&p.y<62.&&p.z>-4.){m=AMBERG;b=.08;e=.3;}if(cav<1.1)m=SPOT;A(all,m,b,e);A(max(cav+.8,d-16.),MOUTH,-.3);A(max(ell(mq-vec3(1,-3.-mo*3.,-2),vec3(5,3,5)),cav),CORAL,.05);
  vec2 lk=vec2(P[8]+.06*sin(t*3.),P[9]);eyeBall(h,vec3(-9.6,4.,14.4),8.8,lk,P[3],-1.);eyeBall(h,vec3(8.6,4.8,15.),9.6,lk,P[3],1.);
  // the branches: five of them, each in two, and a spark on every end
  for(float i=0.;i<5.;i++){float a=(i-2.)*.44+.05*sin(t*2.+i*2.),L=13.+3.*h11(i+2.)+z*8.;float s=sin(t*2.+i*1.7)*(1.2-z);vec3 o=vec3(sin(a)*19.,20.+cos(a)*20.*.9-abs(a)*2.+22.,-3.+3.*sin(i*3.)),n=vec3(sin(a*(1.+z*.4)),cos(a*(1.+z*.4)),0.);vec3 b1=o+n*L*.62+vec3(s,0,0),c1=b1+(n+vec3(-.6,.15,0))*L*.62,e1=b1+(n+vec3(.66,.05,0))*L*.56;branch(p-vec3(0,1,0),o-n*4.,b1,c1,e1,.55+.45*sin(t*3.+i*2.));}
}
