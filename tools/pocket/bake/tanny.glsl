// Tanny: T. forsythia can't make its own wall and borrows from the others, so it can't bear to be left. A blanket, a toothpick, a lip. P[11] is the poke
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12];p.x-=P[7]*p.y*.34;p.y/=1.-sq*.26;p.xz/=1.+sq*.16+P[10];
  // a pear, sagging
  float d=ell(p-vec3(0,21,0),vec3(33,24,27));d=smin(d,ell(p-vec3(-2,45,3),vec3(24.5,21,22)),16.);d+=sin(p.x*.13+t)*.8+w*sin(atan(p.z,p.x)*5.+t*3.)*1.6;for(float i=0.;i<6.;i++){float a=i*1.05+.4;d=smin(d,ell(p-vec3(cos(a)*31.,2.5,sin(a)*25.),vec3(8.+2.*sin(i*4.),4.4,7.5)),6.);}d=smax(d,-(p.y+.2),2.);
  float cu=sin(t+.5)*1.5;d=smin(d,cone(p,vec3(-2,62,2),vec3(3,72,1),6.,3.),5.);d=smin(d,cone(p,vec3(3,72,1),vec3(10.+cu,71,2),3.,2.2),2.);d=smin(d,cone(p,vec3(10.+cu,71,2),vec3(9.+cu,66.5,3),2.2,1.7),1.5);
  // the mouth: a lip that shakes
  float tr=sin(t*4.)*.7;vec3 mq=p-vec3(-3,30.5-mo*2.,24);mq.y-=-mq.x*mq.x*.02;float cav=ell(mq,vec3(12.,1.6+mo*9.,12.));float sk=smin(d,ell(mq-vec3(tr,-5.-mo*8.,1.),vec3(9.5,3.6,5.5)),4.);sk=smax(sk,-cav,1.6);
  float b=.04+.1*(fbm(p*.1)-.5),m=SLIME;if(p.z>0.&&length((p.xy-vec2(-1,15))/vec2(22,14))<1.){m=BELLY;b+=.02;}for(float i=0.;i<9.;i++){vec3 c=normalize(vec3(h11(i+5.)*2.-1.,h11(i+23.)*1.2-.3,h11(i+53.)*1.4-.5))*vec3(31,31,27)+vec3(0,26,0);float r=2.5+3.*h11(i+77.),dd=length(p-c);if(dd<r+4.&&dd<r*1.6){m=SPOT;b=dd<r?.08:-.08;}}
  if(cav<1.2)m=SPOT;A(sk,m,b);A(max(cav+.7,d-14.),MOUTH,-.3);A(max(ell(mq-vec3(1,-4.-mo*4.,-2),vec3(7,3.4,6)),cav),CORAL,.05);if(mo>.2)A(rbox(p-vec3(-6.,31.+mo*5.,31.),vec3(2.4,2.2,1.2),.8),TOOTHY,.05);
  // eyes swimming, brows up in the middle
  vec2 lk=vec2(P[8],P[9]);eyeBall(p,vec3(-12.,47,18.5),9.4,lk,P[3],-1.);eyeBall(p,vec3(8.6,47.6,19.4),10.,lk,P[3],1.);for(float i=0.;i<2.;i++){vec3 c=vec3(i<1.?-13.5:7.5,38.5,i<1.?26.6:28.4);A(ell(p-c,vec3(4.6,1.9,2.4)),BLUEG,.35,.15);A(cone(p,c,c+vec3(-1.5,-5.-3.*fract(t*.16+i*.5),1.5),1.6,2.3),BLUEG,.4,.15);}
  // hugging a blanket to itself
  vec3 hl=vec3(-21.-P[5]*13.,21.+P[5]*13.,27.),hr=vec3(17.+P[6]*20.,21.+P[6]*25.,27.-P[6]*9.);vec3 k=p-vec3(-4.,17.,30.);float fo=sin(k.x*.6+k.y*.16)*1.3;float bl=rbox(vec3(k.x+k.y*.12,k.y+abs(k.x)*.16,k.z+fo),vec3(19.,12.5,2.6),2.);A(bl*.7,LILAC,(mod(floor((k.x+k.y*.12)/6.)+floor(k.y/6.),2.)<1.?-.14:.14)+fo*.03);A(max(bl-.7,abs(k.y+11.5+abs(k.x)*.16)-1.4)*.7,CREAM,.0);
  A(cone(p,vec3(-25,29,10),hl,6.8,5.6),SLIME,.02);A(cone(p,vec3(24,29,10),hr,6.8,5.6),SLIME,.02);A(sph(p-hl,6.6),SLIME,.1);A(sph(p-hr,6.6),SLIME,.1);
  if(P[11]>.01){vec3 a=hl+vec3(9,2,2),c=hl+vec3(-22.*P[11]-8.,3.,2);A(cone(p,a,c,1.7,.7),WOOD,.2);}
}
