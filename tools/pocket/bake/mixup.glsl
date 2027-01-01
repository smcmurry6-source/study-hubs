// Mix-up: two halves of two different pills, sharing one body, one pair of legs and no opinions. P[11]: how far apart they've come, with a twist in it. SLIME is the left one, BELLY the right one, SPOT the ring where they meet
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],z=P[11];float k=clamp(p.y/90.,0.,1.2);p.x-=(P[7]*42.+1.2*sin(t))*k*k;p.y/=1.-sq*.26;p.xz/=1.+sq*.17+P[10];p.x-=w*sin(p.y*.14+t*4.)*2.6;
  float gp=z*13.;float sd=p.x+1.<0.?-1.:1.;vec3 q=p-vec3(-1.+sd*gp,47.+1.8*sin(t)+sd*(1.6*sin(t+.7)-z*3.),0);q.xy=rot(.13+sd*.05*sin(t)+sd*z*.16)*q.xy;float hx=clamp(q.x,-18.,18.);float r=28.;
  float d=length(q-vec3(hx,0,0))-r-(sd>0.?1.4*smoothstep(0.,2.,q.x):0.);d=max(d,-sd*q.x-(z>.02?0.:4.));float an=atan(q.z,q.y);float rim=max(abs(length(q.yz)-28.6)-1.6,abs(q.x-sd*2.2)-2.2);
  // hands: a glove on one side, a mitten on the other
  vec3 hl=vec3(-52.-P[5]*13.-gp*.6,30.+P[5]*16.+sin(t)*1.7,16.),hr=vec3(51.+P[6]*3.+gp*.6,30.+P[6]*34.+sin(t+1.7)*1.7,13.);float al=cone(p,vec3(-38.-gp,44,6),hl,6.6,5.2),ar=cone(p,vec3(38.+gp,44,6),hr,6.6,5.2);al=smin(al,sph(p-hl,7.6),2.);ar=smin(ar,sph(p-hr,8.4),2.);for(float i=-1.;i<2.;i++)al=smin(al,ell(p-hl+vec3(5.6,i*4.4,-3.),vec3(4.8,2.7,3.4)),2.);ar=smin(ar,ell(p-hr-vec3(-3.,7.,4.),vec3(2.9,4.6,2.9)),2.);
  float lg=1e3;for(float i=-1.;i<2.;i+=2.){vec3 f=vec3(-1.+i*(15.+gp*.7),0,8.+i*2.);float L=min(cone(p,vec3(-1.+i*(14.+gp),24,2),f+vec3(0,6,-2),6.2,5.4),1e3);A(max(ell(p-f-vec3(-3.,4.4,3.),vec3(11.6,6.6,9.6)),-(p.y-.2)),i<0.?CORAL:TEAL,.02+(p.y<2.6?.24:0.));A(L,i<0.?SLIME:BELLY,-.1);}
  vec3 h=p-vec3(-1.,51.+1.8*sin(t),0);vec3 mq=h-vec3(-1.,-14.4-mo*2.,25.);mq.y-=sd*2.4*(1.-z);float cav=ell(mq,vec3(13.6+mo*3.,2.6+mo*9.,16.));cav=max(cav,-1e3);float all=smax(d,-cav,1.4);
  // what's written on them, in very small print: one dose each, and they don't agree
  float m=sd<0.?SLIME:BELLY,b=.05+.08*(fbm(q*.07)-.5)+(sd>0.?.06*step(.5,fract(q.x*.12)):0.);float e=0.;vec2 u=vec2(an*28.,q.x);if(sd<0.&&q.x<-24.&&q.x>-27.4){m=WHITE;b=.05;}if(cav<1.4)m=SPOT;A(all*.9,m,b,e);A(min(al,ar),p.x<0.?SLIME:BELLY,.02);A(max(rim*.8,-cav),SPOT,.02+(mod(an*8.,1.)<.5?.1:-.06));
  if(z<.35){A(max(cav+.9,d-17.),MOUTH,-.32);A(max(ell(mq-vec3(1.4,-5.-mo*3.4,-2),vec3(7.4,3.6,6)),cav),CORAL,.05);for(float i=0.;i<3.;i++)A(rbox(mq-vec3(-6.4+i*6.,1.2+mo*6.6-abs(i-1.)*.8,-1.4),vec3(2.5,2.3,1.4),.8),TOOTHY,.06+.08*i);}
  // and what's inside, if it comes to that
  if(z>.02)for(float i=0.;i<16.;i++){float a=i*2.4,y=mod(i*7.3,30.)-15.;vec3 c=vec3(-1.+(h11(i)-.5)*(26.+gp*2.)*min(1.,z*1.4),45.+y-z*z*18.*h11(i+4.)*2.,sin(a)*15.);float f=mod(i,4.);A(sph(p-c,3.2+1.2*h11(i+9.)),f<1.?AMBERG:f<2.?WHITE:f<3.?PINK:GLASS,.12,.06);}
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-15.-gp,3.6+z*4.,21.),11.,lk,P[3],-1.);if(R.y==SPOT&&sd<0.)R.z+=0.;float r0=R.x;eyeBall(h,vec3(14.+gp,6.-z*4.,22.),9.4,lk*vec2(-.6,1.)+vec2(0,.05),P[3]*.8,1.);if(R.x<r0&&R.y==SLIME)R.y=BELLY;
  // a bottle top, the sort that only children can open
  vec3 c=p-vec3(-2.-gp*.4,78.+1.8*sin(t)+z*9.,0);c.xy=rot(.16+.05*sin(t+1.)+z*.3)*c.xy;float ca=atan(c.z,c.x);A(cylY(c-vec3(0,4.,0),17.5+.9*step(.5,fract(ca*3.4)),6.6)*.9-.6,WHITE,-.02+.06*step(.5,fract(ca*3.4)));A(torY(c-vec3(0,-2.4,0),17.4,1.8),WHITE,-.12);if(c.y>9.){float l=length(c.xz);A(max(l-15.,abs(c.y-11.)-.8),abs(l-11.)<1.1||(abs(c.x)<1.2&&abs(c.z+3.)<5.)?SPOT:WHITE,.12);}
  // a label. It's on somebody else's half
  vec3 lb=q-vec3(24.,-10.,0);float ld=max(max(abs(length(q-vec3(hx,0,0))-r-2.2)-.5,abs(an-1.95)-.34),abs(q.x-19.)-10.5);if(sd>0.)A(ld*.8,PAPER,(abs(fract(an*7.4)-.5)<.16&&abs(q.x-18.)<7.4)?-.55:.1);
}
