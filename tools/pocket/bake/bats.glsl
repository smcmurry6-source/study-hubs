// Sinus bats: one with a cold, and the three it gave it to. P[11]: how far apart they've flown. BELLY is ears and noses-to-be
float wing(vec3 q,float f,out float fin){q.x=abs(q.x)-6.;float a=f*.9;q.xy=rot(a)*q.xy;q.xz=rot(.34)*q.xz;float o=length(q.xy-vec2(14.,-3.))-18.;o=max(o,-(length(q.xy-vec2(7.,-17.))-9.));o=max(o,-(length(q.xy-vec2(23.,-16.))-8.6));o=max(o,-(length(q.xy-vec2(33.,-4.))-6.));o=max(max(o,-q.x-2.),q.x-30.);
  float l1=abs(q.y-6.+q.x*.1),l2=abs(q.y+(q.x-4.)*.62),l3=abs(q.y+(q.x-3.)*1.9);fin=min(l1,min(l2,l3));return max(o,abs(q.z+.02*q.x*q.x*.4)-1.3)*.8;}
void bat(vec3 p,float f,float mo){float fn;float w=wing(p-vec3(0,2,-4),f,fn);A(w,fn<.9?SPOT:SLIME,fn<.9?.1:-.12);float d=ell(p,vec3(11.,11.6,10.));vec3 e=p;e.x=abs(e.x)-6.2;e-=vec3(0,9,0);d=smin(d,cone(e,vec3(0,-2,0),vec3(4.,11.,-1.),4.8,1.),2.);d=smin(d,ell(p-vec3(0,-9.,1.),vec3(5.,5.,5.)),3.);A(d,SLIME,.05+.14*(n3(p*.5)-.5)+(p.y<-3.&&p.z>3.?.16:0.));A(cone(e,vec3(0,0,2.8),vec3(3.2,8.,1.4),2.9,.6),BELLY,.0);
  for(float i=-1.;i<2.;i+=2.){vec3 y=p-vec3(-1.+i*4.4,2.6,8.4);A(sph(y,3.7),EYEW,.1);A(sph(y-vec3(-1.4,-.4,2.5),1.7),INK);A(max(sph(y,4.1),-(y.y-1.7+i*y.x*.3)),SLIME,-.12);}
  A(sph(p-vec3(-1.4,-1.8,10.6),2.6),CORAL,.2);A(ell(p-vec3(-1.,-6.,8.6),vec3(3.4,.8+mo*2.8,2.)),MOUTH,-.2);for(float i=-1.;i<2.;i+=2.)A(cone(p,vec3(-1.+i*2.2,-5.2+mo,10.),vec3(-1.+i*2.2,-8.,10.4),1.,.2),TOOTHY,.1);}
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],x=P[11];float k=clamp(p.y/80.,0.,1.2);p.x-=P[7]*38.*k;p.y/=1.-sq*.16;p.xz/=1.+sq*.12+P[10];p.x-=w*sin(p.y*.2+t*4.)*2.6;
  for(float i=0.;i<3.;i++){float a=i<1.?2.55:i<2.?.62:-.75;vec3 c=vec3(cos(a)*(48.+x*16.),50.+sin(a)*(34.+x*12.)+3.*sin(t+i*2.1),i<2.?-13.:15.);vec3 q=(p-c)/(i<1.?.86:i<2.?.96:.8);if(length(q)>40.)A((length(q)-36.)*.7,SLIME);else{q.xy=rot((i-1.)*.2)*q.xy;float d0=R.x;bat(q,sin(t*2.+i*2.),i<2.?.2:mo);if(R.x<d0)R.x*=.8;}}
  vec3 b=p-vec3(-3,43.+2.4*sin(t),2);float f=sin(t*2.+.6)*.8,fn;float wg=wing((b-vec3(0,4,-7))/1.36,f,fn)*1.36;A(wg,fn<.8?SPOT:SLIME,fn<.8?.1:-.12);
  float d=ell(b,vec3(24.,24.,21.));vec3 e=b;e.x=abs(e.x)-13.;e-=vec3(0,17,0);d=smin(d,cone(e,vec3(0,-3,0),vec3(9.,25.,-2.),10.,1.8),4.);for(float i=-1.;i<2.;i+=2.)d=smin(d,ell(b-vec3(i*8.,-24.,6.),vec3(6.,4.4,7.)),3.);
  vec3 mq=b-vec3(-3.,-13.-mo*1.4,18.);float cav=ell(mq,vec3(8.+mo*3.,1.4+mo*7.,9.));float all=smax(d,-cav,1.2);
  // a scarf's worth of fluff, and what it holds its handkerchief with
  float fl=length((b-vec3(0,-7,11))*vec3(1.,.9,1.));float m=SLIME,bi=.05+.14*(n3(b*.3)-.5);if(b.y<-2.+1.6*sin(b.x*1.2)&&b.z>6.&&abs(b.x)<15.){bi+=.2;}if(cav<1.1)m=SPOT;A(all*.9,m,bi);A(cone(e,vec3(0,2,4.4),vec3(7.4,19.,2.),6.,1.),BELLY,-.02);A(max(cav+.8,d-14.),MOUTH,-.3);A(max(ell(mq-vec3(1,-3.-mo*3.,-2),vec3(5,3,5)),cav),CORAL,.05);for(float i=-1.;i<2.;i+=2.)A(cone(mq,vec3(i*4.4,1.+mo*5.,2.),vec3(i*4.4,-3.6+mo*3.6,3.),1.7,.3),TOOTHY,.1);
  vec2 lk=vec2(P[8],P[9]);eyeBall(b,vec3(-11.4,5.,14.4),8.6,lk,P[3],-1.);eyeBall(b,vec3(7.8,5.6,15.2),9.8,lk,P[3],1.);for(float i=-1.;i<2.;i+=2.)A(ell(b-vec3(-1.8+i*9.6,-4.4,17.),vec3(5.6,1.7,3.)),SPOT,-.05);
  A(sph(b-vec3(-3.4,-4.6,21.),5.+.4*sin(t)),CORAL,.16,.12);A(ell(b-vec3(-6.4+sin(t),-10.4,22.),vec3(1.3,2.6,1.3)),GLASS,.3);
  vec3 hd=vec3(-22.-P[5]*14.,-14.+P[5]*14.+2.*sin(t),19.);A(cone(b,vec3(-15,-8,12),hd,4.,3.),SLIME,.1);vec3 n=b-hd-vec3(-1.,-6.,1.);n.xz=rot(.4)*n.xz;float hk=max(max(abs(n.x+.12*n.y)-6.6-.1*n.y*-1.,abs(n.y)-7.4+1.4*sin(n.x*1.1+t)),abs(n.z+1.3*sin(n.x*.8+n.y*.2))-.8);A(hk*.7,WHITE,-.02+(abs(abs(n.x)-5.)<.6||abs(n.y+5.6)<.6?-.24:0.));
  A(cone(b,vec3(16,-6,8),vec3(24.+P[6]*7.,-14.+P[6]*30.,14.),4.,3.),SLIME,.1);
}
