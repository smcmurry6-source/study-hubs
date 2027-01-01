// The Gauge: a blood pressure dial that takes everything personally. P[11]: where the needle is, 0 green, 1 amber, 2 red, 3 off the end. SLIME is the rubber, BELLY the dial, SPOT the needle
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],z=P[11];float hot=clamp(z/3.,0.,1.);float k=clamp(p.y/120.,0.,1.2);p.x-=(P[7]*46.+1.2*sin(t))*k*k+hot*.8*sin(t*5.);p.y/=1.-sq*.2;p.xz/=1.+sq*.11+P[10];p.x-=w*sin(p.y*.1+t*4.)*2.6;
  vec3 h=p-vec3(-1.,72.+1.2*sin(t),0);float l=length(h.xy);
  // the case, the glass, and the dial with its face on
  float cs=smax(l-50.,abs(h.z)-17.,7.);float dish=max(l-42.,-(h.z-7.));vec3 mq=h-vec3(-1.,-27.-mo*1.5,11.);mq.y-=mq.x*mq.x*(P[4]>0.?-.018:.018);float cav=ell(mq,vec3(11.+mo*4.,1.8+mo*8.,12.));A(smax(cs,-dish,1.6)*.92,BRASS,.06+.1*sin(atan(h.y,h.x)*24.)*step(47.,l)+.06*(fbm(p*.05)-.5));A(torZ(h-vec3(0,0,17.),45.,3.4),BRASS,.2);
  {float a=atan(h.x+1.,h.y+9.);l=length(h.xy);float m=BELLY,b=.1,e=.05;float ar=abs(a);if(l>30.&&l<38.&&ar<2.05){m=a<-.7?LEAF:a<.75?AMBERG:CORAL;b=.06;e=.1+(a>.75?hot*.5:0.);}float n=mod(a+20.,.2928)-.1464;if(ar<2.1&&abs(n)*l<.7&&l>26.&&l<39.)m=INK;if(l>40.)b=-.15;if(cav<1.4)m=SPOT;A(max(max(l-43.,abs(h.z-4.6)-3.),-cav)*.9,m,b,e);}
  A(max(cav+.9,-(h.z+4.)),MOUTH,-.3);A(max(ell(mq-vec3(2.,-5.-mo*4.,-3.),vec3(8,4,6)),cav),CORAL,.0);for(float i=0.;i<4.;i++)A(rbox(mq-vec3(-7.6+i*5.2,1.6+mo*6.8-abs(i-1.5)*.9,-3.),vec3(2.4,2.4,1.4),.7),TOOTHY,.06);
  // the needle, which is also its nose
  {float a=1.55-z*1.13-.05*sin(t*3.)*(1.+hot*2.);vec3 q=h-vec3(-1.,-9.,12.);q.xy=rot(a)*q.xy;A(cone(q,vec3(0,-9,0),vec3(0,41,0),3.6,1.5),SPOT,.12,.1+hot*.4);A(sph(q-vec3(0,0,1.),6.4),BRASS,.16);A(sph(q-vec3(-1.6,1.6,6.),1.5),WHITE,.3);}
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-18.4,10.,12.),12.4,lk,P[3],-1.);eyeBall(h,vec3(16.6,10.6,12.),13.8,lk,P[3],1.);for(float i=-1.;i<2.;i+=2.){vec3 br=h-vec3(-1.+i*17.4,27.-P[4]*6.,20.);br.xy=rot(i*(.05+P[4]*.62))*br.xy;A(rbox(br,vec3(12.5,3.2,4.),2.),SPOT,-.08);}
  // on top: the screw that lets it out, and a whistle for when it can't
  A(cylY(h-vec3(0,53.,0),8.6,5.),BRASS,-.05);A(cylY(h-vec3(0,60.,0),11.+.9*sin(atan(h.z,h.x)*12.),3.2)-.8,STEEL,.1);for(float i=-1.;i<2.;i+=2.){vec3 q=h-vec3(i*25.,46.,0);q.xy=rot(i*.42)*q.xy;A(cylY(q-vec3(0,4,0),4.6,6.),STEEL,.05);A(cylY(q-vec3(0,13.+hot*3.,0),6.4,2.6)-.8,CORAL,.1);A(sph(q-vec3(0,18.+hot*3.,0),3.4),BRASS,.24);}
  // arms: one ends in the bulb, and one in the cuff, which is what it hugs with
  vec3 hl=vec3(-66.-P[5]*15.,42.+P[5]*18.+sin(t)*1.8,20.),hr=vec3(66.+P[6]*5.,42.+P[6]*42.+sin(t+1.7)*1.8,15.);vec3 el=vec3(-62.-P[5]*4.,62.+P[5]*4.,8.),er=vec3(63.,64.+P[6]*10.,6.);float ar=smin(cap(p,vec3(-44,64,2),el,4.6),cap(p,el,hl,4.6),5.);ar=min(ar,smin(cap(p,vec3(44,64,2),er,4.6),cap(p,er,hr,4.6),5.));A(ar,SLIME,.05+.12*sin((p.y+p.x)*.8));
  {vec3 q=p-hr;q.xy=rot(.5-P[6]*.7)*q.xy;A(ell(q-vec3(1,-6.,1),vec3(12.,16.,12.)),SLIME,.08+.05*sin(q.y*.9));A(cylY(q-vec3(1,9.,1),6.6,3.),STEEL,.15);A(ell(q-vec3(1,-22.,1),vec3(4.6,3.4,4.6)),STEEL,.1);}
  {vec3 q=p-hl;q.xy=rot(-.3+P[5]*.7)*q.xy;float cf=max(abs(length(q.xz*vec2(1.,1.1))-13.)-3.2,abs(q.y+3.)-12.);A(cf*.86-.8,SLIME,(abs(abs(q.y+3.)-10.)<1.?.3:.02)+.03*sin(q.y*.7));A(max(rbox(q-vec3(-4.,-3.,16.),vec3(6.,8.,1.2),.8),-1e3),WHITE,.0);A(max(max(abs(q.x+4.)-1.4,abs(q.y+3.)-5.),abs(q.z-17.4)-.5),CORAL,.1);A(max(max(abs(q.x+4.)-4.4,abs(q.y+3.)-1.5),abs(q.z-17.4)-.5),CORAL,.1);}
  // two feet, both of them put down
  for(float i=-1.;i<2.;i+=2.){A(cone(p,vec3(i*20.,28,0),vec3(i*23.,8,3),7.,6.),SLIME,-.06+.12*sin(p.y*.9));A(max(ell(p-vec3(i*24.-3.,5.,7.),vec3(15.5,8.4,14.)),-(p.y-.2)),BRASS,(p.y<3.2?-.24:.04));}
}
