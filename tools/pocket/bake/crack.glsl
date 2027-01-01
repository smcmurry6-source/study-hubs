// Crack: a molar with a line down it, and an eye on each side of the argument. P[11]: how wide it has come apart. HALF: one side of it, afterwards, still arguing. BELLY is the dentin
#ifdef HALF
#define ZA 2.6
#else
#define ZA 5.6
#endif
float zig(float y){return ZA*(abs(fract(y*.052+.13)-.5)*4.-1.)+.2*ZA*sin(y*.4);}
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],gp=P[11];float k=clamp(p.y/80.,0.,1.2);p.x-=(P[7]*40.+1.1*sin(t))*k*k;p.y/=1.-sq*.2;p.xz/=1.+sq*.14+P[10];p.x-=w*sin(p.y*.15+t*4.)*2.;
#ifdef HALF
  p.x-=11.;gp=.2;float si=-1.;
#else
  float si=p.x<zig(p.y)?-1.:1.;p.xy=rot(si*gp*.12)*(p.xy-vec2(si*gp*7.,0.));
#endif
  // a crown on two short roots, which it uses as legs
  float d=rbox(p-vec3(0,43,0),vec3(30.,23.,24.),13.);d=smin(d,ell(p-vec3(0,28,0),vec3(27,14,21)),8.);for(float i=0.;i<4.;i++){vec2 c=vec2(i<2.?-14.:14.,mod(i,2.)<1.?-9.:9.);d=smin(d,sph(p-vec3(c.x,60.+(i==1.?2.:0.),c.y),11.),6.);}d=smax(d,-cap(p,vec3(-40,71.,0),vec3(40,71.,0),5.),4.);for(float i=-1.;i<2.;i+=2.)d=smin(d,cone(p,vec3(i*13.,22,2),vec3(i*15.+2.*i*sin(t+i),2.,6.),11.,6.4),5.);d=smax(d,-(p.y+.2),1.4);
  vec3 hl=vec3(-37.-P[5]*17.,29.+P[5]*22.+sin(t)*1.3,14.),hr=vec3(38.+P[6]*6.,28.+P[6]*34.+sin(t+1.6)*1.3,12.);float ar=min(cone(p,vec3(-26,37,8),hl,5.,3.8),cone(p,vec3(27,37,8),hr,5.,3.8));for(float i=-1.;i<2.;i++){ar=smin(ar,cone(p,hl,hl+vec3(-6.4,i*4.6,3.),3.,1.3),1.6);ar=smin(ar,cone(p,hr,hr+vec3(6.4,i*4.6,3.),3.,1.3),1.6);}
  float all=smin(d,ar,3.);float zx=p.x-zig(p.y);vec3 h=p-vec3(-1,43,0);vec3 mq=h-vec3(-1.,-11.-mo*1.6,24.);mq.y-=1.6*(abs(fract(mq.x*.1)-.5)*4.-1.)*(1.-mo*.6)*ZA*.18;float cav=ell(mq,vec3(15.,1.5+mo*7.,12.));all=smax(all,-cav,1.);float cut=abs(zx)-(1.9+gp*2.4);
#ifdef HALF
  all=max(all,zx*.75);cut=1e2;
#else
  if(p.y>4.)all=max(all,-cut*.7);
#endif
  float m=SLIME,b=.06+.12*(fbm(p*.08)-.5);
  // where it goes on to, in thinner lines
  float th=min(abs(p.x-zig(p.y)-(p.y-40.)*.9-2.*sin(p.y*.5)),abs(p.x-zig(p.y)+(p.y-30.)*1.1-2.*sin(p.y*.6)));if(th<.8&&p.z>0.&&abs(zx)<21.&&p.y>18.&&p.y<62.){m=SPOT;b=-.1;}if(abs(zx)<4.+gp*2.4&&abs(zx)>0.&&p.z>-20.&&ar>1.&&p.y>4.){m=SPOT;b=0.;}if(cav<1.2)m=SPOT;
#ifdef HALF
  if(zx>-1.4&&ar>1.5){float r=length(p.yz-vec2(42.,0.));m=r<7.?CORAL:BELLY;b=.05+.12*sin(r*1.3)+(r<7.?.05:0.);}
#endif
  A(all*.8,m,b);
#ifndef HALF
  A(max(max(d+2.6,cut-3.),4.-p.y)*.8,AMBERG,.2+.3*n3(vec3(p.xy*.2,t*.5)),.7+.3*gp);
#endif
  A(max(cav+.8,d-14.)
#ifdef HALF
  +max(0.,zx+1.)
#endif
  ,MOUTH,-.3);for(float i=0.;i<4.;i++){vec3 q=h-vec3(-11.+i*6.6,-8.4+mo*4.6,22.-abs(i-1.5));if(abs(zx)>3.
#ifdef HALF
  &&zx<0.
#endif
  )A(rbox(q,vec3(2.3,2.,2.),.6)*.8,TOOTHY,.05);}
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-14.6,6.4,17.6),9.4,lk+vec2(gp*-.2,gp*.2),P[3],-1.);
#ifndef HALF
  eyeBall(h,vec3(15.2,8.,17.6),11.2,lk+vec2(.18+gp*.4,-.1-gp*.2),min(1.,P[3]+.08),1.);
  // two plasters, doing their best
  for(float i=0.;i<2.;i++){vec3 q=p-vec3(zig(i<1.?20.:59.),i<1.?19.:58.,i<1.?22.:21.);q.xy=rot(i<1.?.2:-.24)*q.xy;q.yz=rot(i<1.?.24:-.45)*q.yz;float pl=rbox(q,vec3(11.,3.7,2.8),1.8);A(pl,SKIN1,abs(q.x)<3.8?.24:.04+(length(fract(q.xy*.36)-.5)<.2&&abs(q.x)>5.6?-.24:0.));}
#else
  {vec3 q=p-vec3(-20.,62.,17.);q.xy=rot(.7)*q.xy;q.yz=rot(-.4)*q.yz;A(rbox(q,vec3(9.,3.4,2.8),1.8),SKIN1,abs(q.x)<3.4?.24:.04);}
  // the other half's leg, or a stick, whichever it was
  A(cone(p,vec3(10.,1,12),vec3(8.,36,14),2.2,2.),WOOD,.1+.1*sin(p.y));A(cap(p,vec3(2.,37,14),vec3(14.,36,14),2.4),WOOD,.18);
#endif
}
