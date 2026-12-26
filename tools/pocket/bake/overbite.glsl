// Overbite: mostly upper jaw. The lower one is in there somewhere. It wears its headgear like a crown. P[2] throws the top of its head back
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12];float k=clamp(p.y/90.,0.,1.3);p.x-=P[7]*34.*k*k;p.y/=1.-sq*.24;p.xz/=1.+sq*.18+P[10];p.x-=w*sin(p.y*.15+t*4.)*2.;
  // feet that point apart, and a pot of a body that holds all this up
  for(float i=-1.;i<2.;i+=2.)A(smax(ell(p-vec3(i*13.+1.,4.,6.),vec3(11.,6.4,14.)),-(p.y-.2),1.),SLIME,-.12);
  float bd=ell(p-vec3(2,22,-3),vec3(23.+sin(t)*.6,19.,19.));
  // the lower jaw: small, and it knows
  vec3 jw=p-vec3(-3.,27.-mo*3.,8.);float ja=smin(ell(jw,vec3(19.,10.,17.)),bd,6.);ja=smax(ja,-ell(jw-vec3(0,9.,4.),vec3(14.,6.,14.)),2.);
  vec3 sl=vec3(-20,28,6),sr=vec3(22,28,2),hl=sl+vec3(-10.-P[5]*20.,-7.+P[5]*15.+sin(t+1.)*1.4,9.),hr=sr+vec3(11.+P[6]*4.,-6.+P[6]*27.+sin(t+2.)*1.4,6.);float ar=min(cone(p,sl,hl,5.4,4.),cone(p,sr,hr,5.4,4.));ar=min(ar,min(sph(p-hl,5.),sph(p-hr,5.)));for(float i=-1.;i<2.;i++){ar=smin(ar,cone(p,hl,hl+vec3(-6.4,i*4.,2.),2.4,1.4),1.6);ar=smin(ar,cone(p,hr,hr+vec3(6.4,i*4.,2.),2.4,1.4),1.6);}
  A(smin(ja,ar,3.),length((p.xy-vec2(-2,19))/vec2(15,12))<1.&&p.z>4.?BELLY:SLIME,.02+.12*(fbm(p*.1)-.5));for(float i=0.;i<4.;i++)A(rbox(jw-vec3(-9.+i*6.,8.,13.5-abs(i-1.5)*1.6),vec3(2.4,2.6,2.),.8),TOOTHY,-.1);A(ell(jw-vec3(1.,5.6,3.),vec3(10.,3.4,11.)),CORAL,-.05);
  // everything above the bite, on a hinge at the back
  vec3 h=p-vec3(0,38,-16);float op=mo*.62+.02*sin(t*2.);h.yz=rot(-op)*h.yz;h.x-=0.;vec3 c=h-vec3(-1.,21.,17.);float hd=ell(c,vec3(35.,25.+sin(t)*.5,28.));hd=smin(hd,ell(c-vec3(-1.,-10.,8.),vec3(29.,13.,23.)),8.);hd=smax(hd,-(h.y-1.),3.);hd=smax(hd,-ell(h-vec3(-2.,0.,20.),vec3(21.,8.,20.)),2.);
  float m=SLIME,b=.05+.14*(fbm(p*.09)-.5);for(float i=0.;i<9.;i++){vec3 s=normalize(vec3(h11(i+2.)*2.-1.,h11(i+13.)*.9+.25,h11(i+31.)*1.6-.9))*vec3(35.,25.,28.);float r=2.6+3.6*h11(i+53.);if(length(c-s)<r){m=SPOT;b=0.;}}if(h.y<4.)m=h.y<1.6?MOUTH:SPOT;A(hd*.9,m,b);
  // the teeth it's named for: two you could post a letter behind, and the ones that wait beside them
  for(float i=0.;i<6.;i++){float x=i-2.5,a=abs(x),L=a<1.?14.5:a<2.?8.6:6.4,wd=a<1.?7.6:5.;float cx=sign(x)*(a<1.?7.9:a<2.?20.:28.);vec3 q=h-vec3(cx-2.,3.-L*.86,40.-a*a*3.4);q.xz=rot(-sign(x)*a*.24)*q.xz;q.yz=rot(-.16)*q.yz;A(rbox(q,vec3(wd,L,3.4),2.4),TOOTHY,.1+.1*smoothstep(0.,L,-q.y)+(abs(q.x)>wd-1.4?-.1:0.));
    A(rbox(q-vec3(0,L*.12,3.8),vec3(2.7,2.7,1.2),.5),STEEL,.16);}
  // the wire through them, and the bow and strap that hold it all on
  {vec3 q=h-vec3(-2.,-7.5,0);float a=atan(q.x,q.z-4.);A((abs(length(vec2(q.x,(q.z-4.)*.92))-38.)>1.2?length(vec2(length(vec2(q.x*1.06,(q.z-4.)))-39.6,q.y))-1.1:length(vec2(length(vec2(q.x*1.06,(q.z-4.)))-39.6,q.y))-1.1),STEEL,a>0.?.2:.1);}
  A(max(abs(ell(c,vec3(35.8,25.8,28.8)))-.9,abs(c.z+3.+c.y*.22)-4.)*.8,TEAL,.06+(abs(c.z+3.+c.y*.22)>2.8?-.2:0.));A(max(abs(ell(c,vec3(36.,26.,29.)))-1.,max(abs(c.y+3.)-3.4,c.z-8.))*.8,TEAL,.02);for(float i=-1.;i<2.;i+=2.)A(cylX(c-vec3(i*35.,-4.,1.),4.4,1.6),BRASS,.15);
  vec2 lk=vec2(P[8],P[9]-.05);eyeBall(c,vec3(-13.4,7.,19.),9.6,lk,P[3],-1.);eyeBall(c,vec3(8.6,8.4,20.6),10.6,lk,P[3],1.);for(float i=-1.;i<2.;i+=2.)A(ell(c-vec3(i*4.-4.,-4.,27.),vec3(1.9,1.4,1.4)),INK,-.1);
}
