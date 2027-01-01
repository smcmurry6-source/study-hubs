// First Tooth: the first one in, and about to be the first one out. A baby tooth in a bonnet, with a blanket, and the lip going. P[11]: how hard it's crying. SLIME is the tooth, BELLY its bonnet and bib, SPOT the ribbon
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],z=clamp(P[11],0.,1.4);float k=clamp(p.y/84.,0.,1.2);p.x-=(P[7]*40.+1.9*sin(t))*k*k;p.y/=1.-sq*.28;p.xz/=1.+sq*.18+P[10];p.x-=w*sin(p.y*.15+t*4.)*2.8;
  // it does wobble
  {vec3 o=p-vec3(0,6,0);o.xy=rot(.05*sin(t*2.)*(1.+z))*o.xy;p=o+vec3(0,6,0);}
  vec3 c=p-vec3(0,40.+1.2*sin(t),0);
  float d=ell(c-vec3(0,2.,0),vec3(27.,25.,20.));d=smin(d,rbox(c-vec3(0,14.,0),vec3(25.,10.,15.),8.),7.);for(float i=-1.;i<2.;i+=2.){vec3 f=vec3(i*11.5,2.,5.+i*2.);d=smin(d,cone(p,vec3(i*10.,26,1),f+vec3(0,3.,0),10.6,6.),6.);}d=smax(d,-(p.y+.2),2.);
  vec3 hl=vec3(-34.-P[5]*15.,30.+P[5]*17.+sin(t)*1.7,16.),hr=vec3(33.+P[6]*4.,29.+P[6]*33.+sin(t+1.7)*1.7,14.);float ar=min(cone(p,vec3(-22,37,8),hl,6.,5.),cone(p,vec3(22,37,8),hr,6.,5.));ar=smin(ar,min(sph(p-hl,6.6),sph(p-hr,6.6)),2.);d=smin(d,ar,4.);
  // a trembling lip
  vec3 mq=c-vec3(-2.,-7.-mo*1.6,18.);mq.y+=mq.x*mq.x*.03*(1.-mo*.7)-1.;mq.y+=.5*sin(mq.x*.9+t*5.)*(1.-mo);float cav=ell(mq,vec3(8.+mo*4.5,1.5+mo*9.,13.));d=smax(d,-cav,1.4);
  float ch=smoothstep(5.,1.5,length((c-vec3(-14.*sign(c.x+1.)*-1.-1.,-3.6,18.))*vec3(.8,1.3,.4)));A(d*.9,ch>.35?PINK:SLIME,ch>.35?.14:.05+.08*(fbm(c*.07)-.5)+(c.y>14.&&abs(abs(c.x)-8.)<1.?-.1:0.));A(max(cav+.8,d-14.),MOUTH,-.28);A(max(ell(mq-vec3(1.,-4.4-mo*3.6,-2),vec3(6.8,3.6,5)),cav),CORAL,.08);if(mo>.3)A(rbox(mq-vec3(-1.,1.+mo*6.4,-1.6),vec3(2.6,2.4,1.2),.8),WHITE,.0);
  // the bonnet: a frill all round the face, and a bow under the chin
  float cr=length((c.xy-vec2(0,5.))*vec2(1.,1.06));float ca=atan(c.y-5.,c.x);float bn=max(ell(c-vec3(0,8.,-4.),vec3(31.,28.,23.)),-(c.z-1.));bn=max(bn,-ell(c-vec3(0,6.,0),vec3(27.,25.,21.)));bn=max(bn,-(c.y+13.));A(bn*.85,BELLY,.02+(length(fract(vec2(ca*4.,c.z*.12))-.5)<.2?.22:0.));
  {float f=sin(ca*17.);float op=smoothstep(-1.75,-1.35,-abs(ca+1.5708)+0.)*0.;float fr=max(max(abs(cr-29.6-1.4*f)-4.2,abs(c.z-3.4-2.*f)-1.3),-(c.y+15.));A(fr*.6,BELLY,.18+.16*f);}
  for(float i=-1.;i<2.;i+=2.){vec3 b=c-vec3(i*7.,-20.,20.);b.xy=rot(i*(.3+.08*sin(t)))*b.xy;A(ell(b,vec3(7.4,4.6,3.)),SPOT,.06+.14*sin(b.x*.9));A(cone(c,vec3(i*2.,-21.,20.),vec3(i*7.,-31.-1.5*sin(t+i),21.),2.2,2.8),SPOT,-.04);}A(sph(c-vec3(0,-20.,21.6),3.4),SPOT,.2);
  // tears. They go sideways when it means it
  if(z>.02)for(float i=-1.;i<2.;i+=2.)for(float j=0.;j<3.;j++){float u=fract(t*.32+j*.333+i*.2);vec3 q=c-vec3(-2.+i*(17.+u*(8.+20.*z)),4.+u*(9.*z)-u*u*32.,18.-u*5.);A(ell(q,vec3(2.4,3.6,2.4)*(.6+.6*min(1.,z))),GLASS,.3,.15);}
  // a blanket, held by one corner, that goes everywhere with it
  {vec3 b=p-hr-vec3(3.,-14.,1.);float X=b.x+1.6*sin(b.y*.2+t);float cl=max(max(abs(X-1.)-7.-.16*(13.-b.y),abs(b.y)-15.),abs(b.z-1.8*sin(X*.55))-1.1);A(cl*.62,SPOT,(abs(abs(X-1.)-3.4)<.9||abs(fract(b.y*.12)-.5)<.09?.26:.0)+.1*sin(X*.55));}
  vec2 lk=vec2(P[8],P[9]);eyeBall(c,vec3(-11.5,5.6,15.),9.8,lk,P[3],-1.);eyeBall(c,vec3(10.,6.4,16.),10.6,lk,P[3],1.);
}
