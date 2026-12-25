// Old Shaggy: vast, furry, misunderstood. Nobody has got a brush through it in years. P[11] is how much has come off: 0 you can't find its eyes, 1 one of them, 2 there you are. All it ever wanted was a bath
float shag(vec3 p,float n,float rows,float s,out float tip){float a=atan(p.z,p.x)/6.2832,y=p.y/rows,r=floor(y+.5*h11(floor(a*n)+s)),f=fract(y+.5*h11(floor(a*n)+s)),c=fract(a*n)-.5;float w=.5*smoothstep(-.1,.75,f);tip=f;return smoothstep(w,w*.2,abs(c+.12*sin(p.y*.2+floor(a*n)*2.)))*(1.6-f*.9);}
void lock2(vec3 p,vec3 a,vec3 b,float r,float s){vec3 m=mix(a,b,.55)+vec3(3.*sin(s*3.),0,3.);float d=min(cone(p,a,m,r,r*.85),cone(p,m,b,r*.85,.8));A(d*.85,SLIME,.02+.2*sin(p.x*1.1+s*2.+p.y*.12)+.1*(h11(s)-.5));}
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],of=P[11];float k=clamp(p.y/120.,0.,1.2);p.x-=(P[7]*44.+1.8*sin(t))*k*k;p.y/=1.-sq*.2;p.xz/=1.+sq*.13+P[10];p.x-=w*sin(p.y*.09+t*4.)*3.;float th=1.-of*.3;
  // a hill of it: long locks in rows, each over the one below, with things in
  float tp;vec3 q=p-vec3(0,52,-4);float d=smin(ell(q-vec3(0,-12,0),vec3(60.,42.,45.)-of*2.),ell(q-vec3(-2,19,2),vec3(47.,41.,38.)-of*1.5),16.);float sh=shag(p-vec3(0,0,-4),30.,17.,1.,tp);float sway=.8*sin(t+p.y*.05);float bd=d-sh*5.4*th-2.*n3(p*.09)-sway*.3;bd=smax(bd,-(p.y-1.-4.*n3(vec3(p.xz*.2,1.))),1.);A(bd*.5,sh<.28?SPOT:SLIME,-.1+.26*sh*smoothstep(1.,.2,tp)+.1*(n3(p*.35)-.5));
  // arms like two more of it, feet like two more again
  vec3 sl=vec3(-45,62,12),sr=vec3(45,62,8),hl=sl+vec3(-20.-P[5]*30.,-34.+P[5]*45.+sin(t+.5)*2.,20.),hr=sr+vec3(20.+P[6]*8.,-33.+P[6]*66.+sin(t+2.)*2.,16.);
  for(float i=0.;i<2.;i++){vec3 a=i<1.?sl:sr,b=i<1.?hl:hr,dn=normalize(b-a);vec3 r=p-a;float u=dot(r,dn);vec3 o=r-dn*u;float an=atan(o.z,o.x+o.y*.5),f=fract(u/12.+.3*sin(an*3.));float dd=cone(p,a,b,15.,14.);A((dd-(3.6-3.*f)*th*abs(sin(an*5.+floor(u/12.))))*.55,f>.86?SPOT:SLIME,.08-.2*f+.12*(n3(p*.4)-.5));for(float j=-1.;j<2.;j++){vec3 e=b+vec3((i<1.?-13.:12.),j*8.-2.,9.);A(cone(p,b,e,8.,5.),BELLY,.02);A(cone(p,e,e+vec3(i<1.?-5.:5.,-1.,2.),3.,.7),INK,.35);}}
  for(float i=-1.;i<2.;i+=2.){vec3 f=p-vec3(i*27.,8.,31.);A((smax(ell(f,vec3(23.,13.,22.)),-(f.y+7.8),1.)-2.6*th*abs(sin(atan(f.x,f.z)*7.))*smoothstep(-6.,8.,f.y))*.6,SLIME,.04+.16*sin(atan(f.x,f.z)*14.));for(float j=-1.;j<2.;j++)A(ell(f-vec3(j*11.,-3.6,18.-abs(j)*3.),vec3(6.,4.6,6.)),BELLY,.05);}
  // the face, if you know where to look: a nose first
  vec3 h=p-vec3(-4,72,33);h.xy=rot(-P[7]*.15)*h.xy;vec3 mq=h-vec3(0,-22.-mo*3.,-2.);float cav=ell(mq,vec3(20.+mo*3.,2.6+mo*13.,14.));if(mo>.05){A(max(cav,-(mq.z+9.)),MOUTH,-.26);}for(float i=0.;i<4.;i++)if(i!=2.)A(rbox(h-vec3(-12.+i*8.,-19.-1.*mo,8.),vec3(3.2,4.4,2.6),1.),TOOTHY,.02);
  {vec3 g=h-vec3(3.,-25.-mo*8.,8.);g.x-=2.*sin(t+g.y*.1);float tg=smin(ell(g-vec3(0,-4,0),vec3(9.4,13.+mo*3.,5.)),ell(g-vec3(0,5,-3),vec3(9,7,6)),3.);A(tg,CORAL,.06+(abs(g.x)<.8?-.2:0.)+.06*sin(g.y*1.7));}
  A(smin(ell(h-vec3(0,-6.,9.),vec3(12.5,9.,9.)),ell(h-vec3(0,-10.,8.),vec3(8.,8.,7.)),3.),BELLY,.0);A(ell(h-vec3(-5.,-8.6,16.4),vec3(2.4,2.,2.)),INK);A(ell(h-vec3(5.,-8.6,16.4),vec3(2.4,2.,2.)),INK);A(ell(h-vec3(-3.4,-1.4,16.4),vec3(3.2,1.6,1.6)),WHITE,.1);
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-19.,7.,1.6),11.,lk,P[3],-1.);eyeBall(h,vec3(17.,8.,2.),12.,lk,P[3],1.);
  // a fringe, down to there; muzzle and beard. It comes off a side at a time
  for(float i=0.;i<9.;i++){float x=-34.+i*8.4;bool gone=(of>.5&&x<3.)||of>1.5;float yy=gone?15.+abs(x)*.12:-7.-6.*sin(i*1.3)-(abs(x)<9.?-6.:0.);vec3 a=vec3(x*.72,27.-abs(x)*.16,-1.),b=vec3(x*1.06,yy,16.-abs(x)*.22);lock2(h,a,b,gone?6.:7.6,i);}
  for(float i=0.;i<8.;i++){float x=-28.+i*8.;if(abs(x)<9.&&mo>.4)continue;vec3 a=vec3(x*.72,-13.+(abs(x)<9.?-13.:0.),4.),b=vec3(x*1.06+1.5*sin(t+i),-43.+abs(x)*.22+of*7.,13.-abs(x)*.2);if(abs(x)<9.)continue;lock2(h,a,b,6.6*th+1.,i+20.);}
  // on top: a rubber duck. It has been trying to tell people
  vec3 u=p-vec3(5.+1.2*sin(t),115.-of*2.,-2.);u.xy=rot(.1*sin(t)-P[7]*.4)*u.xy;for(float i=0.;i<7.;i++)lock2(p-vec3(4,106,-2),vec3((i-3.)*4.,-8,0),vec3((i-3.)*10.,8.-abs(i-3.)*4.,8.*sin(i*2.)),6.,i+40.);A(smin(ell(u-vec3(1,2,0),vec3(14.,9.,10.)),cone(u,vec3(10,4,0),vec3(18,11,0),5.,1.5),4.),AMBERG,.08);A(sph(u-vec3(-8,14,1),8.4),AMBERG,.12);A(ell(u-vec3(-16.4,12.4,2.6),vec3(5.,2.2,4.)),CORAL,.12);A(sph(u-vec3(-10.6,16.4,8.4),1.7),INK);A(ell(u-vec3(4,3.6,9.),vec3(7.,4.6,2.6)),AMBERG,-.12);
  // what has been lost in there: one sock, a comb that tried, a twig that's doing well, and a teaspoon
  vec3 so=p-vec3(-38.,37.,38.);so.xy=rot(.3+.05*sin(t))*so.xy;A(cap(so,vec3(0,12,-4),vec3(0,-3,0),5.4),TEAL,(mod(so.y+40.,6.)<3.?.24:-.02));A(cap(so,vec3(0,-3,0),vec3(-8,-6,3),5.2),CORAL,.1);
  vec3 co=p-vec3(41.,87.,25.);co.xy=rot(-.62)*co.xy;A(rbox(co,vec3(13.,3.4,1.6),1.),CAPR,.12);for(float i=0.;i<8.;i++)if(i!=2.&&i!=5.&&i!=6.)A(rbox(co-vec3(-11.+i*3.2,-7.,0),vec3(1.,5.,1.),.5),CAPR,.12);
  vec3 tw=p-vec3(-27.,111.,8.);A(cone(tw,vec3(0,-10,0),vec3(-9,14,2),1.9,1.),WOODD,.2);A(cone(tw,vec3(-4,2,0),vec3(5,13,3),1.3,.8),WOODD,.2);for(float i=0.;i<3.;i++)A(ell(tw-(i<1.?vec3(-12,16,2):i<2.?vec3(8,15,3):vec3(-4,17,3)),vec3(4.4,2.8,2.)),LEAF,.2);
  vec3 ts=p-vec3(34.,26.,43.);ts.xy=rot(.8)*ts.xy;A(cap(ts,vec3(0,-10,0),vec3(0,5,0),1.2),STEEL,.2);A(ell(ts-vec3(0,9,1),vec3(4.,5.6,2.)),STEEL,.25);
}
