// Candida: a mushroom in her good white coat. It wipes off, with patience, and she has another at home. The coat is BELLY: the place swaps it for what's under it once it's gone (world/papilla-looks.js). P[11] shakes spores out of her cap
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],sh=P[11];float k=clamp(p.y/90.,0.,1.3);p.x-=(P[7]*44.+1.6*sin(t))*k*k;p.y/=1.-sq*.24;p.xz/=1.+sq*.18+P[10];p.x-=w*sin(p.y*.15+t*4.)*2.4;
  // the stalk: plump at the bottom, and it's where she keeps her face
  float d=smin(ell(p-vec3(0,18,0),vec3(27,20,22.)),cone(p,vec3(0,20,0),vec3(0,62,-2),22.,16.),9.);for(float i=-1.;i<2.;i+=2.)d=smin(d,smax(ell(p-vec3(i*13.,4.6,7.),vec3(11.,6.4,13.)),-(p.y-.2),1.),4.);
  vec3 sl=vec3(-20,30,8),sr=vec3(20,30,6),hl=sl+vec3(-13.-P[5]*24.,-7.+P[5]*17.+sin(t+.6)*1.6,10.),hr=sr+vec3(12.+P[6]*7.,-6.+P[6]*30.+sin(t+2.2)*1.6,8.);float ar=min(cone(p,sl,hl,6.4,4.6),cone(p,sr,hr,6.4,4.6));for(float i=-1.;i<2.;i++){ar=smin(ar,cone(p,hl,hl+vec3(-7.,i*4.6,3.),3.2,2.),2.);ar=smin(ar,cone(p,hr,hr+vec3(7.,i*4.6,3.),3.2,2.),2.);}
  float all=smin(d,ar,3.);vec3 h=p-vec3(-1,34,1);vec3 mq=h-vec3(-2.,-8.-mo*1.6,19.);mq.y-=mq.x*mq.x*.03*(P[4]>0.?1.:-1.);float cav=ell(mq,vec3(8.+mo*2.,1.4+mo*6.8,10.));all=smax(all,-cav,1.2);
  float fr=.07*sin(atan(p.z,p.x)*16.+p.y*.1);A(all*.9,cav<1.1?SPOT:SLIME,.08+fr+.1*(fbm(p*.12)-.5));A(max(cav+.8,d-16.),MOUTH,-.3);A(max(ell(mq-vec3(1,-3.-mo*3.,-2),vec3(5,3,6)),cav),CORAL,.05);A(rbox(h-vec3(1.6,-4.6,20.),vec3(2.5,2.4+mo*.6,1.6),.7),TOOTHY,.1);
  for(float i=-1.;i<2.;i+=2.)A(ell(h-vec3(-1.5+i*15.,-4.6,15.4),vec3(4.2,2.6,3.)),PINK,.12);
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-9.6,4.2,15.),8.2,lk,P[3],-1.);eyeBall(h,vec3(8.4,5.,15.8),9.,lk,P[3],1.);
  // the cap, gills and all. It never sits straight
  vec3 c=p-vec3(1.,62.+sin(t)*.8,-3.);c.xy=rot(-.06-.05*sin(t)+P[7]*.3+sh*.12*sin(t*5.))*c.xy;float an=atan(c.z,c.x),cr=length(c.xz);float R1=46.+1.6*sin(an*5.+1.);float dm=max(ell(c-vec3(0,-3,0),vec3(R1,37.,R1*.9)),-(c.y+3.-cr*cr*.0016));A(dm*.85,CORAL,-.02+.1*(n3(c*.12)-.5));A(max(ell(c-vec3(0,-3,0),vec3(R1-3.,14.,R1*.9-3.)),-(c.y+6.))*.8,SPOT,.1+.24*sin(an*34.));
  // the coat: thick, and tufted, and it hangs off the brim in blobs. A scarf of the same, for the draft
  float hang=2.+4.6*n3(vec3(an*3.,1.,3.))+2.*sin(an*9.);float ct=max(ell(c-vec3(0,-2.,0),vec3(R1+2.6,39.6,R1*.9+2.6))-3.8*n3(c*.17),-(c.y+hang));ct=max(ct,(R1-4.-cr)*.0+(-(c.y+1.)-max(0.,cr-R1+7.)*1.6));A(ct*.7,BELLY,-.04+.14*(n3(c*.2)-.5)+.07*(n3(c*.5)-.5));
  A((torY(p-vec3(0,55.,-1),17.,5.6)-2.2*n3(p*.34))*.75,BELLY,-.06+.22*(n3(p*.5)-.5));
  // warts, that come through whatever she's wearing
  for(float i=0.;i<9.;i++){float a=i<6.?.1+i*.62:i*2.4,l=i<6.?.5+.34*mod(i,2.):.4;vec3 q=vec3(cos(a)*l*R1,0.,sin(a)*l*R1*.9);q.y=-2.+40.*sqrt(max(0.,1.-l*l));A(ell(c-q*1.04,vec3(8.,6.,8.)*(.7+.5*h11(i))),CREAM,.14);}
  // a little one that has come out for the night on her shoulder
  vec3 b=c-vec3(-31.,25.,17.);b.xy=rot(.5)*b.xy;A(cone(b,vec3(0,-4,0),vec3(0,9.,0),3.4,2.6),SLIME,.1);A(max(ell(b-vec3(0,8.5,0),vec3(9.,7.6,9.)),-(b.y-8.)),CORAL,.1);A(ell(b-vec3(1.,15.,4.),vec3(2.2,1.6,2.2)),CREAM,.2);for(float i=-1.;i<2.;i+=2.)A(sph(b-vec3(i*1.8-.6,4.,3.),1.),INK);
}
