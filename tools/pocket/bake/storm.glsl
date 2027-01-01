// The Storm: a night train with nobody driving, and its own weather. P[11]: how far the pistons are through a turn; P[13]: how lit the cloud is. SLIME is its iron, BELLY what's in the fire, SPOT the paint. With CAR it's one of the cars, which would like to stop
void wheel(vec3 q,float r,float a){float l=length(q.xy);A(max(abs(l-r+1.6)-1.9,abs(q.z)-2.6),STEEL,.05);A(max(l-r+2.,abs(q.z)-1.4),SPOT,-.12);q.xy=rot(a)*q.xy;float s=1e3;for(float i=0.;i<4.;i++){vec2 u=rot(i*.7854)*q.xy;s=min(s,abs(u.x)-1.);}A(max(max(s,l-r+2.),abs(q.z)-2.2),SPOT,.12);A(cylZ(q,2.8,3.6),BRASS,.15);}
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],z=P[11];float k=clamp(p.y/120.,0.,1.2);p.x-=(P[7]*40.+sin(t))*k*k;p.y/=1.-sq*.18;p.xz/=1.+sq*.1+P[10];p.x-=w*sin(p.y*.1+t*4.)*2.4;
#ifdef CAR
  // a truck, full of coal, and cross about it
  float bx=rbox(p-vec3(0,31.+sin(t),0),vec3(31.,17.,21.),4.);bx=max(bx,-rbox(p-vec3(0,44.+sin(t),0),vec3(26.6,8.,16.6),2.));vec3 h=p-vec3(-3.,33.+sin(t),21.);vec3 mq=h-vec3(-1.,-10.-mo*1.6,1.);mq.y+=mq.x*mq.x*.03;float cav=ell(mq,vec3(8.6+mo*2.,1.5+mo*6.,7.));float an=max(abs(p.x)-31.,0.);
  A(smax(bx,-cav,1.2)*.9,cav<1.2?SPOT:(abs(abs(p.x)-27.)<1.6||abs(p.y-46.-sin(t))<1.8)?SPOT:SLIME,.05+.12*(fbm(p*.08)-.5)-(abs(mod(p.x+3.,9.)-4.5)<.4?.12:0.));A(max(cav+.8,-(h.z+10.)),MOUTH,-.3);for(float i=-1.;i<2.;i+=2.){A(rbox(mq-vec3(i*3.2,1.2+mo*4.4,.6),vec3(2.4,2.,1.2),.7),TOOTHY,.05);for(float j=0.;j<2.;j++)A(sph(p-vec3(i*28.6,22.+j*18.+sin(t),20.6),1.7),BRASS,.2);}
  for(float i=0.;i<9.;i++){float a=i*2.4;vec3 c=vec3(cos(a)*(5.+i*2.1),46.+7.*h11(i)-i*.4+sin(t),sin(a)*(3.+i*1.2));A(rock(p-c,8.4+2.*h11(i+3.),i+2.),mod(i,4.)<1.?BELLY:INK,mod(i,4.)<1.?.0:.16,mod(i,4.)<1.?.55:0.);}
  for(float i=-1.;i<2.;i+=2.){wheel(p-vec3(i*17.,10.,19.),10.,t);wheel(p-vec3(i*17.,10.,-19.),10.,t);}A(cylX(p-vec3(0,12,0),4.,33.),INK,.1);
  // its hands are its couplings: it holds on
  for(float i=-1.;i<2.;i+=2.){float r=i<0.?P[5]:P[6];vec3 e=vec3(i*(41.+r*8.),18.+r*(i<0.?14.:26.)+sin(t+i),8.);A(cone(p,vec3(i*29.,20,8),e,4.,3.4),STEEL,-.02);A(max(abs(length(p.xy-e.xy-vec2(i*5.,0))-6.)-2.3,abs(p.z-8.)-2.8),STEEL,.12);}
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-10.4,3.,.6),8.4,lk,P[3],-1.);eyeBall(h,vec3(9.,3.6,.8),9.2,lk,P[3],1.);for(float i=-1.;i<2.;i+=2.){vec3 br=h-vec3(-.6+i*9.8,13.6-P[4]*4.,6.);br.xy=rot(i*(.05+P[4]*.6))*br.xy;A(rbox(br,vec3(8.,2.2,3.),1.4),SPOT,.05);}
#else
  // it comes at you a little from the side: u runs back along the boiler
  vec3 q=p-vec3(-8.,0,14.);q.xz=rot(.4)*q.xz;float an=atan(q.y-62.,q.x);float bo=sin(t)*1.1;q.y-=bo;vec3 b=q-vec3(0,60.,0);float l=length(b.xy);
  float boil=max(l-35.-1.2*step(.86,fract(b.z*.045+.2)),max(b.z-14.,-b.z-92.));vec3 h=q-vec3(0,62.,16.);vec3 mq=h-vec3(-1.,-19.-mo*1.5,-1.);mq.y-=mq.x*mq.x*.012;float cav=ell(mq,vec3(15.+mo*3.,3.+mo*9.,15.));
  A(smax(boil,-cav,1.4)*.9,fract(b.z*.045+.2)>.86?SPOT:SLIME,.04+.1*(fbm(p*.06)-.5)+(fract(b.z*.045+.2)>.86?.1:0.));float dr=max(l-30.,abs(b.z-15.)-3.);A(smax(dr,-cav,1.)*.9-.8,cav<1.6?SPOT:SLIME,.13+.03*sin(l*.9));for(float i=0.;i<12.;i++){float a=i*.5236;A(sph(b-vec3(cos(a)*32.4,sin(a)*32.4,14.6),1.8),BRASS,.2);}
  // the fire. It's a mouth
  A(max(cav+1.2,-(b.z+6.)),BELLY,.05+.3*(n3(vec3(q.xy*.16,t*.8))-.5),.75);for(float i=0.;i<5.;i++)A(rbox(mq-vec3(-10.8+i*5.4,1.8+mo*7.6-abs(i-2.)*.7,2.4),vec3(2.1,2.7+mo,1.3),.7),STEEL,.1);for(float i=0.;i<4.;i++)A(rbox(mq-vec3(-8.+i*5.4,-2.4-mo*8.+abs(i-1.5)*.7,2.4),vec3(2.,2.3+mo,1.3),.7),STEEL,.02);
  vec2 lk=vec2(P[8]+.35,P[9]);eyeBall(h,vec3(-14.4,7.,2.),12.8,lk,P[3],-1.);eyeBall(h,vec3(13.8,7.6,2.),14.2,lk,P[3],1.);for(float i=-1.;i<2.;i+=2.){vec3 br=h-vec3(-.5+i*14.6,23.-P[4]*5.,11.);br.xy=rot(i*(.06+P[4]*.6))*br.xy;A(rbox(br,vec3(12.5,3.4,4.6),2.),SPOT,.02);}
  // a lamp on its forehead, a funnel, a dome, and a bell nobody rings
  A(cylZ(q-vec3(0,97.,8.),8.6,7.),BRASS,.04);A(ell(q-vec3(0,97.,14.),vec3(7.,7.,3.6)),AMBERG,.4,1.);float fy=q.y-90.;vec3 f=q-vec3(0,90.,-14.);A(max(length(f.xz)-(10.+max(0.,f.y-12.)*.42),max(-f.y-4.,f.y-26.))*.86,SLIME,.06);A(torY(f-vec3(0,26.,0),15.8,2.4),SPOT,.12);A(max(length(f.xz)-13.6,abs(f.y-25.)-1.),BELLY,.0,.7);A(ell(q-vec3(0,94.,-44.),vec3(13.,12.,13.)),BRASS,.05);
  // the cab, dark, with the light on and nobody in it
  vec3 c=q-vec3(0,72.,-76.);A(max(rbox(c,vec3(37.,38.,19.),3.),-box(c-vec3(0,8.,4.),vec3(24.,14.,40.)))*.9,SLIME,-.02);A(rbox(c-vec3(0,40.,0),vec3(42.,3.6,24.),3.),SPOT,.05);A(box(c-vec3(0,8.,-12.),vec3(24.,14.,1.)),AMBERG,-.05,.5);
  // the cow catcher, which is also a mustache; the wheels; the rods
  {vec3 g=q-vec3(0,15.,26.);float a=max(abs(g.x)*.62+g.z*.8-19.-max(0.,-g.y)*.7,max(abs(g.y+1.)-13.5,-g.z-12.));A(max(a,-(abs(mod(g.x+40.,8.)-4.)-2.1))*.7,SPOT,.1);A(max(a+2.4,-1e3)*.8,INK,.1);A(rbox(q-vec3(0,28.,22.),vec3(38.,3.6,6.),2.),SPOT,.02);}
  for(float i=-1.;i<2.;i+=2.)for(float j=0.;j<3.;j++)wheel(vec3(q.z+24.+j*26.,q.y+bo-14.,i*q.x-33.),j<2.?14.:12.,z+j);{vec2 o=vec2(cos(z),sin(z))*7.;for(float i=-1.;i<2.;i+=2.)A(cap(vec3(i*q.x,q.y,q.z),vec3(38,14.+o.y,-22.+o.x),vec3(38,14.+o.y,-78.+o.x),2.),STEEL,.18);}
  // its fists are its buffers: they go in and out
  for(float i=-1.;i<2.;i+=2.){float r=i<0.?P[5]:P[6];vec3 a=vec3(i*33.,27.,16.),e=a+vec3(i*(6.+2.*r),1.+r*17.+sin(t+i)*1.4,13.+r*27.);A(cone(q,a,e,7.4,6.6),STEEL,.1*sin(length(q-a)*.9));A(max(ell(q-e-vec3(0,0,5.),vec3(12.5,12.5,9.)),-1e3),SPOT,.07);A(ell(q-e-vec3(0,0,12.6),vec3(7.4,7.4,3.4)),STEEL,.18);}
  A(max(rbox(q-vec3(0,30.,-40.),vec3(30.,6.,56.),2.),-1e3),INK,.12);
  // its weather
  {vec3 g=p-vec3(30.,130.+1.4*sin(t),-14.);float e=.1+P[13]*.7;if(g.y>-26.){float cl=1e3;for(float i=0.;i<7.;i++){float a=i*2.4;cl=smin(cl,sph(g-vec3((i-3.)*13.,6.*sin(a+t)+(3.-abs(i-3.))*3.4,7.*cos(a*1.3)),12.5+3.4*h11(i+2.)-abs(i-3.)*.8),12.);}cl+=5.*(fbm(g*.12+t*.1)-.5);A(cl*.7,ASPH,-.06+.3*(fbm(g*.07)-.5)+smoothstep(-8.,14.,g.y)*.1,e*.2);}else R.x=min(R.x,max(1.,-26.-g.y+6.));
    if(P[13]>.4)for(float i=0.;i<2.;i++){float s=i*3.+floor(P[13]*4.);vec3 a=g-vec3(-26.+i*44.,-9.,26.);float yy=a.y;float x0=6.*(abs(fract(yy*.07+h11(s))-.5)*2.-.5)+yy*.12;A(max(max(abs(a.x-x0)-2.6,abs(a.z)-1.6),abs(yy+15.)-16.)*.6,AMBERG,.5,1.);}}
#endif
}
