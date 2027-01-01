// Toffee: a wrapped candy, half out of its wrapper and holding on to everything. P[11]: how far its near arm has stretched, 0 to 1 and a bit. SLIME is the toffee, BELLY the wrapper, SPOT the wrapper's stripe
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],z=P[11];float k=clamp(p.y/96.,0.,1.2);p.x-=(P[7]*44.+1.4*sin(t))*k*k;p.y/=1.-sq*.28;p.xz/=1.+sq*.18+P[10];p.x-=w*sin(p.y*.13+t*4.)*2.8;
  vec3 c=p-vec3(-1.,43.+1.4*sin(t),0);float an=atan(c.x,c.z);
  // the toffee itself: a soft square block that has sagged, with a long drip or two at the bottom
  float d=rbox(c,vec3(25.,22.-1.5*sin(c.x*.12),19.),13.);d=smin(d,ell(c-vec3(0,-13.,2.),vec3(28.,13.,21.)),8.);for(float i=0.;i<4.;i++){float X=-17.+i*11.5;d=smin(d,cone(p,vec3(X,30.,14.),vec3(X+1.5*sin(i*3.),12.+5.*h11(i+2.)+1.4*sin(t+i),17.),4.6,2.6),4.);}
  // arms: rope, more or less. The near one goes as far as it's asked to, and gets thin in the middle about it
  vec3 sl=vec3(-23,42,8),hl=vec3(-45.-P[5]*12.-z*46.,27.+P[5]*19.+sin(t)*1.7-z*2.,17.);vec3 sr=vec3(23,42,8),hr=vec3(45.+P[6]*4.,27.+P[6]*36.+sin(t+1.7)*1.7,13.);
  float hk=clamp((sl.x-p.x)/(sl.x-hl.x),0.,1.);vec3 al=p;al.y+=sin(hk*PI)*(4.+z*9.);float th=mix(7.2,5.,hk)-sin(hk*PI)*min(3.,z*3.4);float a1=(length(al-mix(sl,hl,hk))-th)*.8;float a2=cone(p,sr,hr,7.,5.2);
  a1=smin(a1,sph(p-hl,8.6),3.);a2=smin(a2,sph(p-hr,8.4),3.);for(float i=-1.;i<2.;i++){a1=smin(a1,ell(p-hl+vec3(6.8,i*5.2,-2.),vec3(5.2,3.,3.6)),2.);a2=smin(a2,ell(p-hr-vec3(i*4.6,7.4,2.),vec3(2.9,5.,3.4)),2.);}
  for(float i=0.;i<3.;i++){float u=.3+i*.22;vec3 q=mix(sl,hl,u)-vec3(0,sin(u*PI)*(4.+z*9.)+3.,0);a1=smin(a1,cone(p,q,q-vec3(0,4.+z*8.*h11(i+3.)+1.2*sin(t*1.3+i),0),2.2,1.),2.4);}
  float lg=1e3;for(float i=-1.;i<2.;i+=2.){vec3 f=vec3(-1.+i*14.,0,8.+i*2.);lg=min(lg,cone(p,vec3(-1.+i*12.,20,2),f+vec3(0,6,-2),7.,6.));lg=smin(lg,max(ell(p-f-vec3(-3.,4.,3.),vec3(12.6,6.4,10.)),-(p.y-.2)),3.);}
  float all=smin(smin(d,min(a1,a2),6.),lg,4.);vec3 mq=c-vec3(-3.,-10.-mo*2.,20.);float cav=ell(mq,vec3(13.+mo*3.,2.2+mo*9.,15.));all=smax(all,-cav,1.6);
  float gl=smoothstep(.35,.9,sin(c.x*.12+c.y*.18+1.))*.09;A(all*.82,cav<1.4?SPOT:SLIME,.03+.1*(fbm(p*.07)-.5)+gl-(cav<1.4?.1:0.),.03);
  A(max(cav+.9,d-15.),MOUTH,-.3);A(max(ell(mq-vec3(1.4,-5.-mo*3.4,-2),vec3(7.6,3.6,6)),cav),CORAL,.06);if(mo>.25){for(float i=-1.;i<2.;i+=2.)A(max(cone(mq,vec3(i*6.,9.*mo+2.,-3.),vec3(i*6.4,-9.*mo-2.,-3.),1.7,1.5),cav+.2),SLIME,.24);}
  // its wrapper: down off its face and still on everywhere else, pleated round the waist, twisted to a fan on the top
  float edge=c.y+2.-15.*smoothstep(1.15,.35,abs(an))*-1.-3.*sin(an*7.);float sh=max(abs(d-1.8)-1.1,edge*.8);sh=max(sh,-(c.y+24.));float low=max(abs(d-1.8)-1.1,max(c.y+13.+2.6*sin(an*9.+1.),-(c.y+25.)));float st=fract((c.y*.6+c.x*.5)*.075);
  float back=max(abs(d-1.8)-1.1,max(-(abs(an)-1.05-.2*sin(c.y*.3)),-(c.y+24.)));A(min(back,low)*.72,st<.42?SPOT:BELLY,.05+.16*sin(an*18.+c.y*.05)*smoothstep(4.,20.,abs(c.y)));
  // the bottom twist, worn as a skirt
  {float y=p.y-22.;float r=mix(27.,35.,clamp(-y/12.,0.,1.));float f=sin(an*14.);A(max(abs(length(c.xz*vec2(1.,1.18))-r-2.4*f*clamp(-y/9.,0.,1.))-1.2,max(y,-y-11.-1.6*f))*.6,f>.1?BELLY:SPOT,.04+.14*f);}
  // and the top one
  vec3 h=c-vec3(1.,24.,-1.);h.xy=rot(.16+.05*sin(t+1.)-P[7]*.5)*h.xy;float ha=atan(h.z,h.x),u=clamp(h.y/25.,0.,1.);float r1=mix(13.,5.4,smoothstep(0.,.32,u))+22.*pow(max(0.,u-.3)/.7,1.25);float pl=sin(ha*11.);float fan=max(abs(length(h.xz*vec2(1.,1.5))-r1-2.2*pl*u)-1.3,max(-h.y-2.,h.y-24.-3.*pl));A(fan*.55,pl>-.1?BELLY:SPOT,.06+.16*pl-(h.y<9.&&h.y>5.?.12:0.));A(max(length(h.xz*vec2(1.,1.5))-r1+.6,max(-h.y,h.y-12.))*.6,SPOT,-.2);A(torY(h-vec3(0,8.,0),6.4,1.7),SPOT,.16);
  vec2 lk=vec2(P[8],P[9]);eyeBall(c,vec3(-13.5,7.,17.),10.6,lk,P[3],-1.);eyeBall(c,vec3(10.5,8.4,18.),11.6,lk,P[3],1.);
}
