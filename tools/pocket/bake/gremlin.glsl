// the Gremlin: all ears and pockets. P[11] is how full of coins the sack looks
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12];p.x-=P[7]*p.y*.5;p.y/=1.-sq*.28;p.xz/=1.+sq*.18+P[10];p.x-=w*sin(p.y*.2+t*4.)*1.8;
  // legs like springs, in boots that aren't a pair
  for(float i=-1.;i<2.;i+=2.){vec3 f=vec3(i*9.,0,3.+i*2.);A(smax(ell(p-f-vec3(-2.,3.6,2.),vec3(8.,5.6,9.5)),-(p.y-.2),1.),i<0.?CORAL:LEATHER,p.y<2.?-.25:.04);A(cone(p,f+vec3(0,5,-1),vec3(i*7.,18,0),3.8,4.4),SLIME,-.08);}
  // a pear of a body in a striped jersey
  float d=smin(ell(p-vec3(0,25,0),vec3(16.5,14.,14.)),ell(p-vec3(0,34,0),vec3(13.,10.,11.5)),6.);A(d,mod(p.y+p.x*.12+40.,7.)<3.5?WHITE:CORAL,-.06+.06*sin(p.x*1.4));
  vec3 h=p-vec3(-2.,53.+sin(t)*.7,3);h.xy=rot(-P[7]*.3)*h.xy;float hd=ell(h,vec3(21.,16.5,17.));hd=smin(hd,ell(h-vec3(-1,-7,4),vec3(17.,9.,14.)),6.);
  // the ears go up when it's pleased and flat when it isn't
  float fl=P[4]*.5+sin(t+.4)*.05;for(float i=-1.;i<2.;i+=2.){vec3 e=h-vec3(i*17.,4.,-2.);e.xy=rot(i*(.25-fl))*e.xy;float ea=ell(e-vec3(i*15.,3.,0),vec3(18.,8.5,4.));ea=smax(ea,-ell(e-vec3(i*15.,3.,4.6),vec3(13.,5.4,3.6)),1.4);hd=smin(hd,ea,4.);A(ell(e-vec3(i*14.,3.,1.4),vec3(12.5,5.2,2.)),BELLY,-.1);if(i>0.)A(torX(e-vec3(24.,-3.5,1.),2.8,.8),BRASS,.2);}
  // arms, long enough for other people's pockets
  vec3 sl=vec3(-13,35,6),sr=vec3(13,35,4),hl=sl+vec3(-15.-P[5]*24.,-11.+P[5]*15.+sin(t)*1.4,9.+P[5]*3.),hr=vec3(19.,41.+P[6]*8.,-2.);vec3 el=mix(sl,hl,.5)+vec3(0,-4.+P[5]*4.,2);float ar=min(cone(p,sl,el,4.4,3.7),cone(p,el,hl,3.7,3.4));ar=min(ar,min(cone(p,sr,hr,4.4,3.6),min(sph(p-hl,4.8),sph(p-hr,4.8))));for(float i=-1.;i<2.;i++)ar=smin(ar,cone(p,hl,hl+vec3(-8.,i*4.4+1.,2.),2.2,1.3),1.4);
  // grin
  vec3 mq=h-vec3(-3.,-7.-mo*1.6,16.);mq.y-=mq.x*mq.x*.02;float cav=ell(mq,vec3(12.5,1.5+mo*6.4,9.));float sk=smax(smin(hd,ar,1.),-cav,1.3);float m=SLIME,b=.05+.08*(fbm(p*.14)-.5);if(h.z>0.&&length((h.xy-vec2(-3,-9))/vec2(15.,8.))<1.)m=BELLY;for(float i=0.;i<7.;i++){vec3 c=normalize(vec3(h11(i+4.)*2.-1.,h11(i+16.)*.9+.2,h11(i+44.)*1.5-.8))*vec3(21,16.5,17);float r=2.+2.6*h11(i+63.);if(length(h-c)<r){m=SPOT;b=-.02;}}if(cav<1.)m=SPOT;
  A(sk,m,b);A(max(cav+.7,hd-12.),MOUTH,-.3);for(float i=0.;i<6.;i++){float x=-9.+i*3.7;A(cone(h,vec3(x-2.,-5.4+x*x*.02+mo*4.,21.4-abs(x)*.25),vec3(x-2.,-8.6+x*x*.02+mo*2.4,22.-abs(x)*.25),1.7,.5),i==4.?BRASS:TOOTHY,.1);}
  // a robber's mask over eyes that shine in it
  A(max(ell(h-vec3(0,0,.4),vec3(21.6,17.1,17.6)),max(abs(h.y-3.5+abs(h.x)*.05)-6.4,-h.z))*.85,INK,.02);vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-9.,3.4,13.4),6.8,lk,P[3],-1.);eyeBall(h,vec3(6.4,3.8,14.2),7.3,lk,P[3],1.);
  A(max(ell(h-vec3(2,11,-1),vec3(17.,9.5,15.)),-(h.y-11.5))*.9,LEATHER,.02);A(max(ell(h-vec3(-3,11.4,6),vec3(17.,2.4,15.)),-(h.y-9.6)),LEATHER,.12);A(sph(h-vec3(2,20.6,-1),2.),BRASS,.1);
  // the sack, over a shoulder, with other people's evening in it
  float fu=1.+P[11]*.22;vec3 s=p-vec3(27.,34.+sin(t+2.)*1.2,-9.);float sa=smin(ell(s,vec3(15.,15.5,13.)*fu),cone(s,vec3(-3,12.*fu,3),vec3(-7,21.*fu,6),6.,3.),6.);A(sa,ROPE,.08*sin(s.y*1.7)+.1*(n3(s*.3)-.5)+(max(abs(s.x+2.)-1.2,abs(s.y)-6.)<0.||max(abs(length(vec2(abs(s.x+2.)*.8,abs(s.y)-3.))-3.4)-.8,0.)<=0.?-.35:0.));A(torY(s-vec3(-4.4,15.5*fu,4),4.4,1.3),CORAL,.05);for(float i=0.;i<4.;i++)A(sph(s-vec3(-8.+i*2.2,22.*fu+sin(i*3.)*1.6,6.+cos(i*2.)*2.),2.2),BRASS,.25);
  A(cap(p,vec3(-9,27,13),vec3(-9,19,15),1.),STEEL,.2);A(torZ(p-vec3(-9,16.6,15.2),2.6,.9),STEEL,.25);
}
