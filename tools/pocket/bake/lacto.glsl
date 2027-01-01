// Lacto: a long one that has only just got up. It leans on its own pillow. P[11] shakes the blanket off
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12];float k=clamp(p.y/80.,0.,1.3);p.x-=(P[7]*36.+sin(t)*1.2)*k*k;p.y/=1.-sq*.24;p.xz/=1.+sq*.18+P[10];p.x-=w*sin(p.y*.14+t*3.)*2.;
  // a rod with round ends, bent a little where it's tired
  vec3 q=p;q.x-=5.*sin(clamp(q.y/82.,0.,1.)*3.1416)-2.;float d=cap(q,vec3(0,21,0),vec3(0,66,0),20.5);d+=.7*sin(q.y*.36+t*.5)*smoothstep(8.,20.,q.y);
  for(float i=-1.;i<2.;i+=2.)d=smin(d,ell(p-vec3(i*10.,4.5,7.),vec3(8.,5.4,11.)),4.);
  vec3 hl=vec3(-33.-P[5]*17.,31.+P[5]*18.+sin(t)*1.2,15.+P[5]*5.),hr=vec3(31.+P[6]*8.,30.+P[6]*28.+sin(t+1.5)*1.2,13.);float ar=min(cone(p,vec3(-16,42,8),hl,6.4,5.2),cone(p,vec3(18,42,8),hr,6.4,5.2));ar=min(ar,min(sph(p-hl,6.8),sph(p-hr,6.8)));for(float i=-1.;i<2.;i++){ar=smin(ar,ell(p-hl-vec3(-5.,i*3.8,3.),vec3(4.2,2.5,3.)),2.);ar=smin(ar,ell(p-hr-vec3(4.6,i*3.8,3.),vec3(4.2,2.5,3.)),2.);}
  float all=smin(d,ar,4.);all=smax(all,-(p.y+.2),1.6);
  vec3 h=q-vec3(0,66,0);vec3 mq=h-vec3(-1.5,-13.-mo*2.4,18.);mq.y+=mq.x*mq.x*.02;float cav=ell(mq,vec3(9.+mo*2.,1.3+mo*9.5,9.));float sk=smax(all,-cav,1.4);
  float m=SLIME,b=.05+.08*(fbm(p*.1)-.5);if(q.z>0.&&length((q.xy-vec2(-1.,30.))/vec2(14.,20.))<1.){m=BELLY;b+=.02;}for(float i=0.;i<9.;i++){vec3 c=vec3(cos(i*2.4)*20.,16.+i*7.2,sin(i*2.4)*20.);float r=2.2+3.*h11(i+9.),dd=length(q-c);if(dd<r){m=SPOT;b=dd<r*.5?.06:-.06;}}if(cav<1.1)m=SPOT;
  A(sk,m,b);A(max(cav+.7,d-14.),MOUTH,-.3);A(max(ell(mq-vec3(1.5,-4.-mo*3.,-2),vec3(6,3,5)),cav),CORAL,.05);for(float i=-1.;i<2.;i+=2.)A(cone(h,vec3(-1.5+i*4.6,-11.6+mo*6.,22.),vec3(-1.5+i*4.6,-15.+mo*5.,22.8),2.,.8),TOOTHY,.08);
  // eyes with bags under them
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-9.4,2.,14.),8.,lk,P[3],-1.);eyeBall(h,vec3(7.6,2.6,14.8),8.6,lk,P[3],1.);for(float i=-1.;i<2.;i+=2.)A(ell(h-vec3(-1.+i*8.6,-6.6,17.6),vec3(6.,2.2,3.2)),SPOT,-.02);
  // a nightcap with a bobble that has its own ideas
  vec3 c=h-vec3(1.,9.,-1.);float sw=sin(t+.7)*3.;float hat=max(ell(c,vec3(22.4,17.5,22.)),-(c.y-1.));hat=smin(hat,cone(c,vec3(2,13,0),vec3(16.,25.,-2),12.,6.),6.);hat=smin(hat,cone(c,vec3(16.,25.,-2),vec3(29.+sw*.3,17.,0),6.,3.6),3.);hat=smin(hat,cone(c,vec3(29.+sw*.3,17.,0),vec3(33.+sw,6.,2),3.6,2.4),2.);
  A(hat*.85,BLUEG,(mod(c.y+c.x*.5+40.,8.)<3.?.24:-.06));A(max(ell(c-vec3(0,1.,0),vec3(24.4,9.,24.)),abs(c.y-1.6)-3.4)*.85,CREAM,.06+.2*(n3(c*.8)-.5));A(sph(c-vec3(34.+sw,2.,2.6),5.),CREAM,.08+.3*(n3(c*.9)-.5));
  // a patched blanket round its shoulders, and the cup that started all this
  float sh=P[11];float bl=length(vec2(length(q.xz)-22.6-sh*5.,(q.y-41.+sh*20.)*.42))-4.2;bl=max(bl,-(q.z-15.)-abs(q.x)*0.-1e3);vec2 pa=floor(vec2(atan(q.z,q.x)*5.2,q.y*.13));A(bl*.7,h21(pa)<.35?LILAC:h21(pa)<.7?TEAL:CORAL,-.04+.1*sin(q.y*1.3));A(cone(q,vec3(9,36,21.+sh*5.),vec3(12,20.-sh*8.,24.),5.,7.)*.8,TEAL,.1*sin(q.y*1.3));
  vec3 u=p-hr-vec3(3.,5.,5.);A(max(cylY(u,6.4,5.8)-.6,-cylY(u-vec3(0,3,0),4.8,6.)),WHITE,(abs(u.y+1.)<1.1?-.45:0.));A(cylY(u-vec3(0,3.6,0),4.9,.8),CREAM,.15);A(torZ(u-vec3(8.6,0,0),3.,1.1),WHITE,-.05);for(float i=0.;i<2.;i++){float r=fract(t/6.2832+i*.5);A(sph(u-vec3(sin(r*6.+i)*2.,9.+r*11.,0),1.9*(1.-r)+.4),SNOW,.2,.2);}
}
