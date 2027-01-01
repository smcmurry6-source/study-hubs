// Old Wisdom: a third molar the size of a barn, lying on its side, as it has since before there was anywhere to stand up. Bored. This is the front of it, with the face. PART: the three pieces behind, P[11] which: 0 the back of the crown, 1 the lower root, 2 the upper one. BELLY is where it was cut
#define OLD(p) (.05+.16*(fbm((p)*.05)-.5)+.07*sin((p).x*.22+2.*n3((p)*.05)))
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12];float br=sin(t);
#ifdef PART
  float wh=P[11];p.y/=1.+.012*br;float d;float c;
  if(wh<.5){d=rbox(p-vec3(12.,46,0),vec3(33.,43.,37.),20.);d=max(d,-(p.x+9.-1.4*sin(p.y*.2)));c=max(p.x-32.,-(p.x+7.4));A(max(d,p.x-36.+3.*sin(p.y*.1))*.8,p.x<-7.4?BELLY:SLIME,p.x<-7.4?.05+.1*sin(length(p.yz-vec2(44.,0.))*.7):OLD(p));
    // the gum, over it like a quilt, with a hem. Somebody has patched it. A cup of tea, an hour old, on top
    float q=rbox(p-vec3(12.,47,0),vec3(37.,46.5,41.),21.);q=max(max(q,-(p.x+3.+4.*sin(p.z*.14+1.)+4.*sin(p.y*.1))),36.+7.*sin(p.x*.16)-p.y);q=max(q,p.x-39.);A(q*.8,GUM,.1+.1*(fbm(p*.07)-.5)+(abs(p.y-41.-7.*sin(p.x*.16))<1.8?.24:0.));A(max(abs(q)-1.6,max(-(p.x+4.+4.*sin(p.z*.14+1.)+4.*sin(p.y*.1)),p.x-1.-4.*sin(p.z*.14+1.)-4.*sin(p.y*.1)))*.7,GUMD,.2);
    vec3 e=p-vec3(16.,70.,35.);e.yz=rot(-.5)*e.yz;e.xy=rot(.16)*e.xy;A(rbox(e,vec3(9,8,2.6),1.),CLOTH1,.0+(mod(e.x+30.,5.)<1.6?.2:0.)+(max(abs(e.x)-7.6,abs(e.y)-6.6)>0.?-.3:0.));
    vec3 k=p-vec3(16,96.8,6);A(cylY(k,8.6,.8),WHITE,.05);A(max(ell(k-vec3(0,5.6,0),vec3(6.2,6.4,6.2)),k.y-7.),WHITE,.05+(abs(k.y-4.6)<.8?-.3:0.));A(cylY(k-vec3(0,6.6,0),5.2,.5),AMBERG,-.2);A(torZ(k-vec3(6.6,4.2,0),2.6,.8),WHITE);}
  else{float up=wh>1.5?1.:0.;vec3 a=vec3(33.,mix(25.,64.,up),up*-6.+3.),b=vec3(66.,mix(17.,70.,up)+1.*br,a.z),e=vec3(92.,mix(30.,88.,up)+2.*br,a.z-3.);d=smin(cone(p,a,b,22.,14.5),cone(p,b,e,14.5,5.4),4.);d=max(d,-(p.x-34.-1.4*sin(p.y*.3)));A(d*.85,p.x<35.6?BELLY:SLIME,p.x<35.6?(length(p.yz-a.yz)<5.?-.3:.05):OLD(p)-.05);
    // a sock on one. The other it lost in the war
    if(up<.5){A(smax(d-1.8,68.-p.x+1.5*sin(p.y*.4),1.)*.85,CORAL,.04+(mod(p.x,8.)<3.?.24:0.));A((abs(length(p-mix(b,e,.12))-15.8)-1.)*.6+max(0.,abs(p.x-70.)-2.5),CORAL,.2);}else{A((abs(d+.2)-1.5)*.6+max(0.,abs(p.x-60.)-1.6),BRASS,.1);A(sph(p-vec3(60.,54.,a.z+8.),2.4),BRASS,.2);}}
#else
  float ro=P[7];p.xy-=vec2(-30.,0);p.xy=rot(-ro*.62)*p.xy;p.xy+=vec2(-30.,0);p.y/=1.-sq*.14+.012*br;p.x=(p.x+30.)/(1.+sq*.1+P[10])-30.;p.z/=1.+sq*.08+P[10];p.x-=w*sin(p.y*.1+t*4.)*2.;
  float d=rbox(p-vec3(-32.,45,0),vec3(43.,44.,37.),21.);d=max(d,p.x+10.-1.4*sin(p.y*.2));for(float i=0.;i<4.;i++)d=smin(d,ell(p-vec3(-70.,i<2.?25.:66.,mod(i,2.)<1.?-15.:16.),vec3(14.,17.,15.)),8.);d=smax(d,-cap(p,vec3(-90.,45.,-60),vec3(-90.,45.,60),9.),5.);d=smax(d,-(p.y-.2),2.);
  vec3 h=p-vec3(-42,47,35);vec3 mq=h-vec3(-5.,-19.-mo*3.6,3.);mq.y+=mq.x*mq.x*.012*(1.-mo);float cav=ell(mq,vec3(14.+mo*4.,1.8+mo*13.,17.));
  vec3 hl=vec3(-88.-P[5]*13.,17.+P[5]*44.+br*1.2,29.),hr=vec3(-16.+P[6]*4.,17.+P[6]*50.+br*1.2,46.);float ar=min(cone(p,vec3(-68,30,26),hl,9.,7.4),cone(p,vec3(-20,28,32),hr,9.,7.4));for(float i=-1.;i<2.;i++){ar=smin(ar,cone(p,hl,hl+vec3(-9.,i*6.4-1.,4.),4.6,3.),2.);ar=smin(ar,cone(p,hr,hr+vec3(i*6.4,-8.,6.),4.6,3.),2.);}
  float all=smin(d,ar,3.);all=smax(all,-cav,2.);float m=SLIME,b=OLD(p);if(p.x>-11.6&&ar>2.){m=BELLY;b=.05+.1*sin(length(p.yz-vec2(44.,0.))*.7);}
  // stains, a few lines of a crossword somebody gave up on, and a very old filling
  if(fbm(p*.07+4.)>.63&&ar>2.){m=SPOT;b=.05;}vec3 fi=p-vec3(-60.,80.,24.);if(rock(fi,11.,5.)<0.&&ar>2.){m=STEEL;b=-.05;}if(cav<1.4)m=SPOT;A(all*.85,m,b);A(max(cav+1.,d-22.),MOUTH,-.3);A(max(ell(mq-vec3(2,-6.-mo*6.,-4),vec3(10,5,9)),cav),CORAL,.0);for(float i=0.;i<2.;i++)A(rbox(mq-vec3(-6.+i*11.,2.6+mo*9.,1.),vec3(3.2,3.2,3.),1.),TOOTHY,-.05);
  // eyes that have seen it all, one through a glass, and brows like hedges
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-18.,7.,-2.),11.6,lk,P[3],-1.);eyeBall(h,vec3(10.,7.6,-1.),12.4,lk,P[3],1.);for(float i=-1.;i<2.;i+=2.){vec3 q=h-vec3(-4.+i*14.4,-6.,4.);A(ell(q,vec3(10.,3.,5.)),SLIME,-.12);q=h-vec3(-4.+i*15.,22.-P[4]*4.+2.*mo,5.);q.xy=rot(-i*(.1+P[4]*.5))*q.xy;float a=q.x*.9;A((ell(q,vec3(14.,5.4,7.))-1.8*abs(sin(a))-1.*n3(q*.5))*.6,SNOW,-.12+.2*abs(sin(a+.6)));}
  A(torZ(h-vec3(10.,7.6,10.6),12.4,1.3),BRASS,.2);for(float i=0.;i<7.;i++)A(sph(h-vec3(21.+i*2.2,1.-i*4.6+i*i*.34,8.-i*.4),1.),BRASS,.2);
  // a moustache, moss in it, that blows out when it breathes
  for(float i=-1.;i<2.;i+=2.){vec3 q=h-vec3(-5.,-10.6+mo*2.,8.);vec3 a=vec3(i*3.,0,2.),c=vec3(i*17.,-6.+1.4*br,3.),e=vec3(i*30.,-3.+2.*br+mo*3.,-3.-i*2.);float u=min(cone(q,a,c,6.4,5.6),cone(q,c,e,5.6,1.2));A((u-.9*abs(sin(q.x*.7+q.y*.4)))*.7,SNOW,-.06+.2*abs(sin(q.x*.7+q.y*.4)));}A(ell(h-vec3(-5.,-6.4,8.),vec3(7.,5.4,6.)),SPOT,.1);
  // a nightcap, and the pillow it has had the longest
  vec3 c=p-vec3(-46.,87.,4.);c.xy=rot(.2)*c.xy;A((torY(c*vec3(1.,1,1.1),20.,5.4)-.9*n3(c*.5))*.8,WHITE,-.05);vec3 n1=vec3(8.,20.,0),n2=vec3(34.+2.*br,15.,6.),n3a=vec3(43.+3.*br,-2.,10.);float cp=smin(cone(c,vec3(0),n1,18.,10.),smin(cone(c,n1,n2,10.,5.),cone(c,n2,n3a,5.,2.6),3.),4.);A(max(cp,-c.y)*.85,TEAL,.02+(mod(c.x*.5+c.y,11.)<4.?.24:0.));A(sph(c-n3a-vec3(0,-4,0),5.6)-.8*n3(c*.8),WHITE,.0);
  vec3 u=p-vec3(-58.,7.,12.);A((rbox(u,vec3(37.,10.,32.),8.)-1.5*n3(u*.1))*.8,LILAC,.05+(mod(u.x+u.z*.4+80.,12.)<2.4?-.2:0.));
#endif
}
