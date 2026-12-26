// Mutans: four round ones in a row who answer to one name, and brew. P[11] tips the flask
void flask(vec3 p,float t,float tip){ // from its neck down, what's in it stays level
  vec3 q=p;q.xy=rot(tip)*q.xy;float g=smin(sph(q-vec3(0,-9,0),8.4),cone(q,vec3(0,-4,0),vec3(0,5,0),3.4,2.6),4.);float lv=p.y+q.x*0.+9.-.8*sin(p.x*.6+t*2.);
  if(lv<0.&&g<.9)A(g,AMBERG,.22+(h31(floor(q*.8))>.86?.35:0.),.55);else A(g,GLASS,.12+(length(q.xy-vec2(-3.4,-6.))<1.6?.5:0.));A(torY(q-vec3(0,5.4,0),2.7,1.1),GLASS,.3);
  for(float i=0.;i<4.;i++){float k=fract(i*.27+t/6.2832);A(sph(p-vec3(sin(i*2.6+t)*2.6,9.+k*13.,cos(i*3.)*2.),1.7*(1.-k)+.5),AMBERG,.3,.5);}}
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12];p.x-=P[7]*p.y*.4;p.y/=1.-sq*.26;p.xz/=1.+sq*.16+P[10];p.x-=w*sin(p.y*.15+t*3.)*1.8;
  // the first of the chain, and the three that follow it, each a bit behind on every bounce
  vec3 q=p-vec3(-8,34,4);float d=ell(q,vec3(29,28,26));vec3 c1=vec3(24,24.+sin(t-.9)*2.2,-9),c2=vec3(43,17.+sin(t-1.8)*2.6,-16),c3=vec3(57,12.+sin(t-2.7)*3.,-20);
  float s1=sph(p-c1,19.),s2=sph(p-c2,13.5),s3=sph(p-c3,9.5);float ch=smin(smin(s1,s2,3.),s3,2.5);float all=smin(d,ch,3.5);
  // feet, and arms made of smaller beads
  for(float i=-1.;i<2.;i+=2.)all=smin(all,ell(p-vec3(-8.+i*13.,5.,8.),vec3(9.5,6.,11.)),4.);
  vec3 hl=vec3(-41.-P[5]*15.,25.+P[5]*17.+sin(t)*1.3,17.+P[5]*6.),hr=vec3(24.+P[6]*2.,26.+P[6]*26.+sin(t+1.4)*1.3,24.);
  float ar=min(min(sph(p-mix(vec3(-31,30,10),hl,.35),6.4),sph(p-mix(vec3(-31,30,10),hl,.7),5.9)),sph(p-hl,7.6));ar=min(ar,min(min(sph(p-mix(vec3(14,30,20),hr,.35),6.2),sph(p-mix(vec3(14,30,20),hr,.7),5.8)),sph(p-hr,7.)));for(float i=-1.;i<2.;i++)ar=smin(ar,ell(p-hl-vec3(-6.,i*4.2,2.5),vec3(4.4,2.7,3.2)),2.);
  all=smin(all,ar,2.6);all=smax(all,-(p.y+.2),2.);
  // a wide pleased mouth, sticky at the corners
  vec3 mq=q-vec3(-3.,-9.-mo*2.,22.);mq.y-=mq.x*mq.x*.016;float cav=ell(mq,vec3(14.5,1.7+mo*9.,11.));float sk=smax(all,-cav,1.6);
  float m=SLIME,b=.05+.09*(fbm(p*.11)-.5);for(float i=0.;i<12.;i++){vec3 n=normalize(vec3(h11(i+5.)*2.-1.,h11(i+22.)*1.5-.5,h11(i+51.)*1.4-.5));float r=2.4+3.8*h11(i+77.);float dd=min(length(q-n*vec3(29,28,26)),min(length(p-c1-n*19.)+1.,length(p-c2-n.zxy*13.5)+1.6));if(dd<r){m=SPOT;b=dd<r*.5?.08:-.06;}}
  // an apron, tied at the back, that has seen some brewing
  float ap=max(ell(q-vec3(0,-1.,1.),vec3(29.6,28.6,26.6)),max(abs(q.x+1.)-15.+q.y*.12,max(q.y+13.,-(q.z-2.))));if(cav<1.3)m=SPOT;A(sk,m,b);A(max(cav+.8,d-20.),MOUTH,-.3);A(max(ell(mq-vec3(2,-4.-mo*3.,-3),vec3(8,3.6,7)),cav),CORAL,.06);
  A(ap*.8,LEATHER,.08+(n3(p*.19)>.68?-.22:0.));A(max(ell(q,vec3(30.,29.,27.)),abs(q.y+14.)-1.3)*.8,WOODD,.1);
  if(mo>.2)for(float i=-1.;i<2.;i+=2.)A(cone(mq,vec3(i*8.,4.+mo*3.,6.5),vec3(i*8.2,-.5+mo*2.,7.5),2.4,.9),TOOTHY,.05);
  vec2 lk=vec2(P[8],P[9]);eyeBall(q,vec3(-14.,4.,19.),8.2,lk,P[3],-1.);eyeBall(q,vec3(7.,4.8,20.6),8.9,lk,P[3],1.);
  // goggles pushed up, over a quiff that has caught fire before
  vec3 g=q-vec3(-2.,25.5,12.);g.yz=rot(.8)*g.yz;for(float i=-1.;i<2.;i+=2.){vec3 e=g-vec3(i*8.8,1.,3.);A(cylZ(e,7.4,3.)-.6,WOODD,.02);A(ell(e-vec3(0,0,3.),vec3(6.,6.,2.4)),TEAL,.2+(e.y>e.x*.6+1.?.25:0.),.2);}A(max(ell(q,vec3(30.6,29.6,27.6)),abs(q.y-20.+q.z*.12)-2.)*.8,WOODD,-.08);
  float cu=sin(t+.6)*1.6;A(min(cone(q,vec3(0,25,-6),vec3(5,38.,-7),6.,3.4),min(cone(q,vec3(5,38,-7),vec3(12.+cu,43.,-6),3.4,1.6),cone(q,vec3(4,26,-9),vec3(15.+cu*.6,34.,-10),4.6,1.4))),SPOT,.12);
  // the flask, and a spoon in the other hand
  flask(p-hr-vec3(2.,3.,3.),t,P[11]);A(cap(p,hl+vec3(-3,-9,4),hl+vec3(-4,13,4),1.3),WOOD,.1);A(ell(p-hl-vec3(-4.3,17.,4),vec3(3.6,5.,2.4)),WOOD,.18);
}
