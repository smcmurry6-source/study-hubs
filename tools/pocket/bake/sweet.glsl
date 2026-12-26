// Sweet: a lump of sugar about as high as a thimble, with a swirl on top, a ribbon round its middle, and nobody to sit with. What's under the Ringmaster's hat. It wears its own colors, whatever's drawn in SLIME: it hasn't got any
#ifdef HANDS
vec3 SWL=vec3(0),SWR=vec3(0); // where its hands are, for whoever wants them somewhere else (quiet.glsl)
#endif
void sweet(vec3 p,float t,float mo,vec2 lk,float lid,float al,float ar){
  vec3 c=p-vec3(0,33.+1.1*sin(t),0);float an=atan(c.z,c.x);float d=ell(c,vec3(27.,25.,22.));float u=clamp((c.y-14.)/26.,0.,1.);vec3 q=c-vec3(4.*sin(u*3.),14.,0);d=smin(d,cone(q,vec3(0,0,0),vec3(3.,23.,0),17.,2.4),7.);float sw=sin(an*2.+c.y*.42);d-=.9*sw*smoothstep(6.,20.,c.y);
  for(float i=-1.;i<2.;i+=2.){vec3 f=vec3(i*11.,0,7.);d=smin(d,max(ell(p-f-vec3(-1.6,4.6,1.),vec3(9.,6.,8.6)),-(p.y-.2)),4.);}
  vec3 hl=vec3(-27.-al*10.,25.+al*18.,14.),hr=vec3(27.+ar*3.,25.+ar*22.,14.);
#ifdef HANDS
  if(SWL.y>0.)hl=SWL;if(SWR.y>0.)hr=SWR;
#endif
  d=smin(d,min(cone(p,vec3(-20,31,8),hl,5.6,5.),cone(p,vec3(20,31,8),hr,5.6,5.)),3.5);
  float gr=n3(p*.9);A(d*.88,sw>.2&&c.y>9.?PINK:WHITE,-.04+(gr>.72?.2:gr<.24?-.14:0.)+(sw>.2&&c.y>9.?.1:0.),.03);
  for(float i=-1.;i<2.;i+=2.){vec3 e=c-vec3(-1.6+i*9.,2.,19.6);float o=1.-clamp(lid,0.,1.);if(o<.3)A(max(abs(length(e.xy-vec2(0,2.4))-4.)-.9,max(e.y-.6,abs(e.z)-2.4)),INK);else{A(ell(e,vec3(4.2,6.2*o,3.)),INK,-.2);A(sph(e-vec3(-1.2+lk.x*1.6,2.4+lk.y,2.6),1.7),WHITE,.6,.4);A(sph(e-vec3(1.4+lk.x*1.6,-1.8,2.8),.9),WHITE,.4,.2);}A(ell(c-vec3(-1.6+i*15.4,-5.4,16.4),vec3(3.6,2.1,2.)),CORAL,.14);}
  A(ell(c-vec3(-1.6,-6.4,21.),vec3(2.4+mo,.8+mo*3.6,2.)),MOUTH,-.1);
  A(max(abs(ell(c,vec3(27.,25.,22.))-1.)-1.,abs(c.y+13.)-2.4),CORAL,.0);for(float i=-1.;i<2.;i+=2.)A(ell(c-vec3(-1.+i*5.4,-14.,22.),vec3(5.6,3.8,2.4)),CORAL,.08+.1*sin(c.x));A(sph(c-vec3(-1.,-14.,23.6),2.4),CORAL,.24);}
#ifdef SELF
void model0(vec3 p0){vec3 p=p0;float k=clamp(p.y/70.,0.,1.2);p.x-=P[7]*34.*k*k;p.y/=1.-P[1]*.28;p.xz/=1.+P[1]*.18;p.x-=P[12]*sin(p.y*.15+P[0]*4.)*2.;sweet(p,P[0],P[2],vec2(P[8],P[9]),P[3],P[5],P[6]);}
#endif
