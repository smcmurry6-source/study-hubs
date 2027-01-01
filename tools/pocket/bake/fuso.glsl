// Fuso: a long spindle in a builder's hat, with a rope and arms made for holding hands. P[11] swings both arms round
vec3 orb(vec3 c,float a,float r){return c+vec3(cos(a)*r,sin(a)*r,0.);}
void hand(vec3 p,vec3 c,vec2 dir,float m){vec3 q=p-c;float d=sph(q,6.4);vec2 n=vec2(-dir.y,dir.x);for(float i=-1.;i<2.;i++){vec2 e=dir*6.6+n*i*4.2;d=smin(d,ell(q-vec3(e,1.5),vec3(3.6)),1.8);}d=smin(d,ell(q-vec3(n*6.-dir*1.,3.),vec3(3.)),1.8);A(d,m,.08);}
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12];p.x-=P[7]*p.y*.42;p.y/=1.-sq*.22;p.xz/=1.+sq*.2+P[10];p.x-=w*sin(p.y*.13+t*3.)*2.;
  // boots
  for(float i=-1.;i<2.;i+=2.){vec3 f=p-vec3(i*8.,0,3.+i);A(smax(ell(f-vec3(-1.5,3,2),vec3(7.4,5.4,9.)),-(f.y-.2),1.),LEATHER,-.05+(f.y<1.8?-.25:0.));A(cone(f,vec3(0,3,0),vec3(-i*1.5,15,0),4.6,5.),LEATHER,.05);}
  // the spindle: fat in the middle, a point at each end, the top one bent over by its own weight
  float bend=(3.5+sin(t+.4)*1.6)*smoothstep(62.,98.,p.y);vec3 q=p;q.x-=bend*2.;float u=clamp((q.y-8.)/92.,0.,1.),r=20.*pow(max(0.,sin(3.1416*pow(u,.8))),.72)+1.6;float d=(length(q.xz*vec2(1.,1.06))-r)*.72;d=smax(d,-(q.y-8.),4.);d=max(d,q.y-101.);
  float b=.05+.09*(fbm(p*.1)-.5),m=SLIME;if(abs(fract(u*9.)-.5)<.07&&u>.5)b-=.1;if(q.z>0.&&length((q.xy-vec2(-1.,31.))/vec2(13.5,17.))<1.){m=BELLY;b+=.03-(mod(q.y,5.)<.9&&q.y<32.?.1:0.);}
  for(float i=0.;i<8.;i++){vec3 c=vec3(cos(i*2.2)*18.,20.+i*8.,sin(i*2.2)*18.);float rr=2.4+2.4*h11(i+7.),dd=length(q-c);if(dd<rr){m=SPOT;b=.0;}}
  // the mouth: small and busy, under a pencil of a moustache
  vec3 mq=q-vec3(-1.5,44.-mo*1.5,18.);mq.y+=mq.x*mq.x*.02;float cav=ell(mq,vec3(8.5,1.2+mo*7.,8.));float sk=smax(d,-cav,1.4);if(cav<1.)m=SPOT;A(sk,m,b);A(max(cav+.6,d-12.),MOUTH,-.3);if(mo>.2)for(float i=-1.;i<2.;i++)A(rbox(q-vec3(-1.5+i*4.2,45.4+mo*4.2-abs(i)*.8,23.4),vec3(1.8,1.9,1.2),.7),TOOTHY,.05);
  for(float i=-1.;i<2.;i+=2.)A(ell(q-vec3(-1.5+i*5.4,48.4+mo*2.-.9*abs(i),22.),vec3(6.2,2.2,2.6)),WOODD,.12);
  // eyes and a hat with a band and a peak
  vec2 lk=vec2(P[8],P[9]);eyeBall(q,vec3(-8.4,58.5,14.2),7.9,lk,P[3],-1.);eyeBall(q,vec3(6.6,59.,14.8),8.5,lk,P[3],1.);
  vec3 h=q-vec3(-.5,70.,1.);h.xy=rot(.1-P[4]*.12)*h.xy;float hat=max(ell(h,vec3(18.5,14.5,18.5)),-(h.y-.5));A(hat,BLUEG,.06+(abs(h.x)<2.4&&h.y>5.?.2:0.));A(max(ell(h-vec3(-2,.6,4),vec3(24.,2.6,23.)),-h.y-1.6),BLUEG,-.06);A(max(ell(h,vec3(19.2,15.2,19.2)),abs(h.y-4.)-1.5),AMBERG,.0);
  // the rope over a shoulder, and a mallet of a tag at its hip
  vec3 rp=q-vec3(0,33,0);rp.xy=rot(.62)*rp.xy;float rr=length(rp.xz)-19.6;A(length(vec2(rr,rp.y))-2.6,ROPE,.3*sin(atan(rp.z,rp.x)*22.+rp.y*1.4)*.5);A(length(vec2(rr,rp.y-4.2))-2.2,ROPE,-.12+.15*sin(atan(rp.z,rp.x)*22.));
  // arms: long, and jointed where they like
  float sw=P[11];vec3 sl=vec3(-15,37,8),sr=vec3(15,37,6);vec3 el=sl+vec3(-15.-P[5]*7.,-11.+P[5]*15.+sin(t)*1.2,7.),hl=el+vec3(-6.-P[5]*17.,-6.+P[5]*14.+sin(t+.5)*1.5,5.),er=sr+vec3(14.+P[6]*5.,-11.+P[6]*18.+sin(t+2.)*1.2,3.),hr=er+vec3(5.+P[6]*9.,-6.+P[6]*22.+sin(t+2.6)*1.5,3.);
  if(abs(sw)>.01){el=orb(sl+vec3(0,0,6),sw+3.1416,17.);hl=orb(el,sw+3.45,17.);er=orb(sr+vec3(0,0,6),sw,17.);hr=orb(er,sw+.35,17.);}
  A(min(cone(q,sl,el,4.8,3.8),cone(q,el,hl,3.8,3.6)),SLIME,-.02);A(min(cone(q,sr,er,4.8,3.8),cone(q,er,hr,3.8,3.6)),SLIME,-.02);hand(q,hl,normalize((hl-el).xy),SLIME);hand(q,hr,normalize((hr-er).xy),SLIME);
  A(torX(q-mix(el,hl,.72),4.2,1.2)+max(0.,abs((q-mix(el,hl,.72)).x)-2.)*0.,CORAL,.05);
}
