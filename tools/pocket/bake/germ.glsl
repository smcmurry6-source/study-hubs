// P: 0 time phase 1 squash 2 mouth 3 lid 4 brow 5 armL reach 6 armR raise 7 lean 8 look x 9 look y 10 puff 11 plates only 12 wobble
float eyeBall(vec3 p,vec3 c,float r,vec2 look,float lid,float side){
  vec3 q=p-c;float d=sph(q,r);vec3 n=normalize(q);vec3 ax=normalize(vec3(look,1.));float a=acos(clamp(dot(n,ax),-1.,1.));float m=EYEW,b=.05,e=0.;
  if(a<.62){m=BRASS;b=-.05+(a<.45?.15:-.25);}vec3 t=n-ax*dot(n,ax);if(length(vec2(t.x*1.9,t.y))<.36&&dot(n,ax)>0.){m=INK;b=-.4;}if(length(n-normalize(vec3(look+vec2(-.28,.32),1.)))<.2){m=WHITE;b=.7;e=.35;}A(d,m,b,e);
  // the heavy lid, cut on a slant so it scowls
  vec3 lq=q;lq.xy=rot(side*P[4])*lq.xy;float ld=max(sph(q,r+1.5),-(lq.y-r*(1.-lid*2.)));ld=smax(ld,-(lq.y-r*(1.-lid*2.)),1.);A(ld,SLIME,-.1);A(max(sph(q,r+2.1),abs(lq.y-r*(1.-lid*2.)-.8)-1.),SPOT,-.2);float bl=max(sph(q,r+1.2),q.y+r*.72);A(bl,SLIME,0.);return d;}
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1];p.x-=P[7]*p.y*.3;p.y/=1.-sq*.28;p.xz/=1.+sq*.16+P[10];float w=P[12];
  vec3 q=p-vec3(0,35,0);float an=atan(q.z,q.x);
  float d=ell(q,vec3(46,37,38));d=smin(d,ell(p-vec3(0,13,1),vec3(51,15,41)),20.);d+=sin(q.x*.11+t)*sin(q.y*.13-t)*1.2+w*sin(an*5.+t*3.)*sin(q.y*.2)*2.2;
  for(float i=0.;i<7.;i++){float a=i*.9+.25;vec2 c=vec2(cos(a)*48.,sin(a)*38.);d=smin(d,ell(p-vec3(c.x,3.+sin(t+i)*.6,c.y),vec3(10.+3.*sin(i*4.),5.,9.)),9.);}
  // snub horns and brow ridge
  d=smin(d,cone(p,vec3(-27,60,4),vec3(-36,74,2),7.,2.6),9.);d=smin(d,cone(p,vec3(27,60,4),vec3(35,73,2),7.,2.6),9.);d=smax(d,-(p.y+.2),2.);
  // arms
  vec3 hl=vec3(-54.-P[5]*17.,20.+P[5]*16.+sin(t)*1.5,16.+P[5]*8.),hr=vec3(53,20.+P[6]*28.+sin(t+1.6)*1.5,15);float ar=min(cone(p,vec3(-38,32,10),hl,9.,7.),cone(p,vec3(38,32,10),hr,9.,7.));ar=min(ar,min(sph(p-hl,9.),sph(p-hr,9.)));for(float i=-1.;i<2.;i++){ar=smin(ar,ell(p-hl-vec3(-6.5,i*5.-1.,4.),vec3(5.5,3.4,4.)),2.4);ar=smin(ar,ell(p-hr-vec3(6.,i*5.-1.,4.),vec3(5.5,3.4,4.)),2.4);}
  float all=smin(d,ar,6.);
  // the mouth: a wide cavern with an underbite
  float mo=P[2];vec3 mq=p-vec3(-1,24.-mo*3.,34);mq.y+=mq.x*mq.x*.0085;float cav=ell(mq,vec3(24,2.6+mo*12.,17));float lip=max(abs(cav)-2.4,-1e3);
  float skin=smin(all,max(ell(mq,vec3(27.5,6.5+mo*12.5,14)),-1e3),7.);skin=smax(skin,-cav,2.);
  float m=SLIME,b=.04+.1*(fbm(p*.09)-.5),e=0.;float up=q.y/37.;
  if(p.z>0.&&length((p.xy-vec2(0,14))/vec2(36,20))<1.+.06*sin(p.x*.5)){m=BELLY;b+=.02;}
  for(float i=0.;i<13.;i++){vec3 c=normalize(vec3(h11(i+3.)*2.-1.,h11(i+19.)*1.5-.55,h11(i+47.)*1.3-.3))*vec3(47,38,39);float r=3.5+6.*h11(i+71.);float dd=length(q-c);if(dd<r){m=SPOT;b=dd<r*.55?.08:-.08;}}
  if(cav<1.4&&all>-14.)m=SPOT;A(skin,m,b,e);A(max(cav+.8,all-30.),MOUTH,-.3);
  A(max(ell(mq-vec3(3,-8.-mo*5.,-5),vec3(12,5,9)),cav),CORAL,.05);
  for(float i=0.;i<5.;i++){float x=-17.+i*8.5;float big=(i==0.||i==4.)?1.:.0;float y0=24.-mo*3.-x*x*.0085-2.-mo*11.*sqrt(max(0.,1.-x*x/600.));A(cone(p,vec3(x-1.,y0-1.,48.-abs(x)*.4),vec3(x-1.,y0+5.+big*6.5,49.5-abs(x)*.42),3.+big*1.2,.9),TOOTHY,.1);}
  for(float i=0.;i<4.;i++){float x=-13.+i*8.5;float y1=24.-mo*3.-x*x*.0085+1.+mo*11.*sqrt(max(0.,1.-x*x/600.));if(mo>.25)A(cone(p,vec3(x,y1+1.,47.-abs(x)*.36),vec3(x,y1-5.,47.-abs(x)*.36),2.6,.8),TOOTHY,-.03);}
  // eyes
  vec2 lk=vec2(P[8],P[9]);eyeBall(p,vec3(-17,47,31),11.5,lk,P[3],-1.);eyeBall(p,vec3(13,48,32),12.5,lk,P[3],1.);
  vec3 st=vec3(-3.+sin(t)*1.5,81,14);A(cone(p,vec3(-2,66,10),st,5.5,3.6),SLIME,0.);eyeBall(p,st+vec3(0,3,2),7.,lk,P[3]*.8,0.);
  // a mossy crown with a sprout and two mushrooms
  float tu=ell(p-vec3(6,69,-4),vec3(31,9,25));tu+=(n3(p*vec3(.55,.16,.55))-.5)*6.;A(tu*.7,MOSS,.25*(n3(p*vec3(.9,.25,.9))-.4));
  float sw=sin(t+.5)*3.;vec3 s0=vec3(16,74,2),s1=vec3(19.+sw*.5,86,3),s2=vec3(20.+sw,93,4);A(min(cap(p,s0,s1,1.5),cap(p,s1,s2,1.3)),LEAF,-.1);vec3 lf=p-s2;lf.xy=rot(.35+sw*.05)*lf.xy;float l1=ell(lf-vec3(-8,2.5,0),vec3(9,3.4,5.5));lf=p-s2;lf.xy=rot(-.4+sw*.05)*lf.xy;float l2=ell(lf-vec3(8.5,3,1),vec3(9.5,3.6,5.8));A(min(l1,l2),LEAF,.15-(min(abs(lf.y-3.),abs(lf.z))<.7?.25:0.));
  vec3 mu=p-vec3(31,71,6);A(cone(mu,vec3(0,-6,0),vec3(1,3,0),2.6,2.),CREAM);A(max(ell(mu-vec3(1,3,0),vec3(8,6.5,8)),-(mu.y-2.5)),CAPR,(n3(mu*.55)>.66?.0:.0));for(float i=0.;i<5.;i++){float a=i*1.3+.4;A(sph(mu-vec3(1.+cos(a)*5.2,6.6-abs(sin(i))*1.2,sin(a)*5.2+1.),1.4),CREAM,.15);}
}

void model(vec3 p){
#ifdef BABY
 p/=.27;model0(p);R.x*=.27;
#elif defined(SMALL)
 p/=SMALL;model0(p);R.x*=SMALL;
#else
 model0(p);
#endif
}
