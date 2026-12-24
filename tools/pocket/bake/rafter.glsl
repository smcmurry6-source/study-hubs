// One of the raft's four: it's in charge of its own oar, and nobody else's. P[11]: how far the oar is through its stroke
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],oa=P[11];float k=clamp(p.y/60.,0.,1.2);p.x-=(P[7]*30.+sin(t)*1.6)*k*k;p.y/=1.-sq*.26;p.xz/=1.+sq*.2+P[10];p.x-=w*sin(p.y*.17+t*3.)*2.;
  float d=ell(p-vec3(0,27,0),vec3(25.5,26.,22.5));for(float i=-1.;i<2.;i+=2.)d=smin(d,ell(p-vec3(i*11.,3.6,7.),vec3(8.4,5.,11.)),4.);
  vec3 hl=vec3(-27.-P[5]*10.,24.+P[5]*22.,20.),hr=vec3(27.+P[6]*7.,23.+P[6]*26.+sin(t+1.)*1.2,13.);float ar=min(cone(p,vec3(-19,29,8),hl,6.4,5.4),cone(p,vec3(20,29,7),hr,6.4,5.4));ar=min(ar,min(sph(p-hl,6.6),sph(p-hr,6.6)));for(float i=-1.;i<2.;i++)ar=smin(ar,ell(p-hr-vec3(4.6,i*3.8,3.),vec3(4.2,2.5,3.)),2.);
  float all=smin(d,ar,4.);all=smax(all,-(p.y+.2),1.6);vec3 h=p-vec3(-1,33,0);vec3 mq=h-vec3(-1.,-11.-mo*2.,20.);mq.y-=mq.x*mq.x*.02;float cav=ell(mq,vec3(8.6+mo*2.,1.4+mo*8.5,9.));all=smax(all,-cav,1.4);
  float m=SLIME,b=.05+.1*(fbm(p*.1)-.5);if(p.y<25.&&p.z>-30.){m=mod(p.y+20.,7.4)<3.6?WHITE:BLUEG;b=.0;}if(cav<1.1)m=SPOT;A(all,m,b);A(max(cav+.7,d-13.),MOUTH,-.3);A(max(ell(mq-vec3(1.5,-4.-mo*3.,-2),vec3(6,3,5)),cav),CORAL,.1);A(rbox(h-vec3(-2.6,-8.4+mo*5.4,21.6),vec3(2.4,2.6,1.2),.7),TOOTHY,.1);
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-9.2,2.,15.),8.,lk,P[3],-1.);eyeBall(h,vec3(8.,2.6,15.6),8.6,lk,P[3],1.);
  // a neckerchief, and a hat folded out of an old chart
  A(torY(p-vec3(0,24.4,0),24.6,2.),CORAL,.05);A(cone(p,vec3(-6,24,23),vec3(-9,15,25),2.4,3.6),CORAL,-.05);A(cone(p,vec3(-5,24,23),vec3(1,16,25),2.4,3.2),CORAL,.08);
  vec3 c=h-vec3(1.,17.4,-1.);c.xy=rot(-.12+.04*sin(t))*c.xy;float rim=max(max(abs(length(c.xz*vec2(.86,1.15))-15.5+c.y*.35)-1.5,abs(c.y-2.6)-5.2),-1e3);float pk=max(abs(c.z)*1.5+c.y-17.5,max(abs(c.x)*.86+c.y*.55-14.5,-c.y));A(min(rim,pk)*.62,PAPER,.05+(abs(n3(vec3(c.xy*.13,3.))-.5)<.035?-.3:0.));A(max(length(c.xy-vec2(-3.,9.))-2.4,abs(abs(c.z)-6.)-2.)*.7,CORAL,.1);
  // the oar
  float an=.42-oa*1.5;vec3 o=p-hl;o.xy=rot(an)*o.xy;A(cap(o,vec3(0,26,2),vec3(0,-24,2),1.9),WOOD,.1*sin(o.y*.7));A(sph(o-vec3(0,27,2),2.8),WOOD,.12);A(rbox(o-vec3(0,-31,2),vec3(6.2,11,1.7),1.4),WOOD,.08+(abs(o.x)<.8?-.2:0.)+(o.y<-37.?.25:0.));for(float i=-1.;i<2.;i++)A(ell(o-vec3(-1.6,i*3.4,5.),vec3(4.4,2.2,3.)),SLIME,.12);
}
