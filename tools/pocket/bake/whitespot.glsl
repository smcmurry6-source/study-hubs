// White Spot: where enamel used to be. Chalk, mostly, and hollow behind the eyes. P[11] spreads the sheet out
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],op=P[11];p.y-=7.+2.5*sin(t);float k=clamp(p.y/110.,0.,1.2);p.x-=P[7]*46.*k*k+3.*sin(t+p.y*.045)*(1.-k);p.y/=1.-sq*.2;p.xz/=1.+sq*.14+P[10];p.x-=w*sin(p.y*.12+t*4.)*2.6;
  // a bell of chalk, worn thin and ragged at the hem
  float an=atan(p.z,p.x),r=mix(41.+op*9.,27.,smoothstep(0.,64.,p.y));float fo=2.6*sin(an*7.+t+p.y*.05)*(1.-k*.8);float d=cone(p,vec3(0,2,0),vec3(0,74,0),r+fo,27.);d=smin(d,ell(p-vec3(0,80,1),vec3(30,28,26)),10.);
  float hem=4.+9.*h11(floor(an*3.2)+3.)+5.*sin(an*9.+t);d=max(d*.8,-(p.y-hem));d=max(d,-(cone(p,vec3(0,-6,0),vec3(0,46,0),r-7.,12.)));
  // arms: sleeves with nothing much at the end of them
  vec3 hl=vec3(-56.-P[5]*20.,42.+P[5]*26.+sin(t)*2.,18.),hr=vec3(54.+P[6]*8.,42.+P[6]*38.+sin(t+1.7)*2.,14.);float ar=min(cone(p,vec3(-22,64,6),hl,11.,8.),cone(p,vec3(22,64,6),hr,11.,8.));for(float i=-1.;i<2.;i++){ar=smin(ar,cone(p,hl,hl+vec3(-9.,i*7.-4.,4.),4.8,1.8),3.);ar=smin(ar,cone(p,hr,hr+vec3(8.,i*7.-4.,4.),4.8,1.8),3.);}ar=smin(ar,cone(p,hl+vec3(6,0,0),hl+vec3(10,-20.+3.*sin(t),0),7.,1.5),5.);ar=smin(ar,cone(p,hr-vec3(6,0,0),hr+vec3(-10,-20.+3.*sin(t+1.),0),7.,1.5),5.);
  float all=smin(d,ar,7.);
  // it's porous: pits all over, and a few places where the shine is coming back
  float po=n3(p*.16+3.),pit=smoothstep(.76,.86,n3(p*.3));all+=pit*1.4;vec3 h=p-vec3(-2,80,0);
  for(float i=-1.;i<2.;i+=2.)all=smax(all,-ell(h-vec3(i*11.5,2.-abs(P[4])*1.,25.),vec3(8.5,10.5*(1.-P[3]*.7),13.)),2.);vec3 mq=h-vec3(0,-17.-mo*4.,24.);float cav=ell(mq,vec3(7.+mo*4.,2.4+mo*10.,14.));all=smax(all,-cav,2.);
  float m=SLIME,b=.03+.16*(fbm(p*.06)-.5)-pit*.2;if(po>.72){m=ENAMEL;b=.2;}if(p.y<hem+7.)b-=.12;A(all*.85,m,b);
  A(max(max(cav+1.4,ell(h,vec3(30,28,24))),-1e3),INK,-.3);for(float i=-1.;i<2.;i+=2.){vec3 e=h-vec3(i*11.5,2.,17.);A(ell(e,vec3(9.,11.,5.)),INK,-.35);A(sph(e-vec3(P[8]*3.4,P[9]*3.,4.6),3.2*(1.-P[3]*.6)),BLUEG,.35,.95);vec3 br=h-vec3(i*12.,15.-P[4]*3.,23.);br.xy=rot(-i*P[4]*.8)*br.xy;A(ell(br,vec3(10.,2.6,4.)),SPOT,.05);}
  // cracks from the crown, a lump of chalk floating at each shoulder, dust coming off the hem
  A(max(abs(n3(vec3(p.xy*.09,2.))-.5)*30.-.5,abs(all+.3)-.5)+max(0.,58.-p.y),SPOT,-.2);for(float i=0.;i<6.;i++){float a=i*1.047+t*.5;vec3 c=vec3(cos(a)*(47.+op*10.),30.+i*9.+4.*sin(t+i),sin(a)*36.);A(rock(p-c,3.+2.2*h11(i+4.),i)*.8,SLIME,.1);}
}
