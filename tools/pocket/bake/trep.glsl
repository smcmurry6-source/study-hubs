// Trep: a corkscrew on a spring. P[11] turns the screw
float coil(vec3 p,float top,float R0,float r,out float along){ // a tube wound round the y axis, from a point at the ground up to top
  float an=atan(p.z,p.x),pitch=top/2.6,l=length(p.xz),y=p.y-pitch*(an+P[11])/6.2832,n=floor(y/pitch+.5);along=clamp((pitch*n+pitch*(an+P[11])/6.2832)/top,0.,1.);
  float rad=R0*smoothstep(-.12,.4,along),th=r*(.42+.58*smoothstep(-.05,.38,along));vec2 q=vec2(l-rad,(y-n*pitch)*.93);float d=length(q)-th;return max(d,max(-p.y-1.,p.y-top-3.));}
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12];p.y-=1.;float top=56.*(1.-sq*.34);
  // it leans and sways from the foot up, like a spring
  float k=clamp(p.y/70.,0.,1.4);p.x-=(P[7]*34.+sin(t)*1.6)*k*k+w*sin(p.y*.16+t*3.)*2.;p.z-=cos(t*.5)*1.2*k;
  float al,d=coil(p,top,12.5,8.4,al);float b=.05+.1*(n3(p*.22)-.5),m=SLIME;float st=fract(al*13.);if(st<.2){m=SPOT;b=.0;}else if(p.y<top&&length(p.xz)>15.5&&st>.55&&st<.8)b+=.1;
  A(d*.62,m,b);
  // a thin whip runs through the middle of the coil: what makes it turn
  float wy=clamp(p.y,4.,top);vec3 wq=p-vec3(3.*sin(wy*.17+P[11]),wy,3.*cos(wy*.17+P[11]));A((length(wq)-2.2)*.8,CORAL,-.1);
  // the head: a bullet, drawn out to a curl at the crown
  vec3 h=p-vec3(-1.,top+13.,2);h.xy=rot(-P[7]*.35)*h.xy;h.xz*=1.-P[10];float hd=ell(h,vec3(21.,17.5,18.5));hd=smin(hd,ell(h-vec3(0,-7,3),vec3(18.5,10.5,16.5)),7.);
  float cu=sin(t+.6)*2.;hd=smin(hd,cone(h,vec3(2,12,-2),vec3(7,25,-3),8.5,3.6),8.);hd=smin(hd,cone(h,vec3(7,25,-3),vec3(15.+cu*.5,30.,-2),3.6,2.5),2.);hd=smin(hd,cone(h,vec3(15.+cu*.5,30,-2),vec3(18.+cu,23.5,-1),2.5,2.),1.5);
  // arms: two whips with a curl of a hand
  float s1=sin(t+.8)*1.5,sl=sin(t-.4)*1.5;vec3 al0=vec3(-17,-10,4),al1=vec3(-29.-P[5]*9.,-16.+P[5]*13.+s1,11.),al2=vec3(-34.-P[5]*20.,-9.+P[5]*13.+s1,16.),ar0=vec3(17,-10,4),ar1=vec3(28.,-17.+P[6]*20.+sl,9.),ar2=vec3(35.,-10.+P[6]*30.+sl,12.);
  float ar=min(min(cone(h,al0,al1,4.4,3.4),cone(h,al1,al2,3.4,3.)),min(cone(h,ar0,ar1,4.4,3.4),cone(h,ar1,ar2,3.4,3.)));ar=min(ar,min(sph(h-al2,4.6),sph(h-ar2,4.6)));for(float i=-1.;i<2.;i+=2.){ar=smin(ar,ell(h-al2-vec3(-3.6,i*2.6+.6,1.),vec3(3.2,1.9,2.2)),1.6);ar=smin(ar,ell(h-ar2-vec3(1.6*i,4.,1.),vec3(1.9,3.2,2.2)),1.6);}
  float all=smin(hd,ar,3.5);
  // a crooked grin, all on one side
  vec3 mq=h-vec3(-3.,-8.5-mo*1.5,17.);mq.xy=rot(-.16)*mq.xy;mq.y-=mq.x*mq.x*.026;float cav=ell(mq,vec3(11.,1.5+mo*7.5,9.));float skin=smax(all,-cav,1.4);
  m=SLIME;b=.05+.08*(fbm(h*.14)-.5);if(h.z>0.&&length((h.xy-vec2(-2,-9))/vec2(16.,9.5))<1.){m=BELLY;b+=.02;}
  for(float i=0.;i<7.;i++){vec3 c=normalize(vec3(h11(i+2.)*2.-1.,h11(i+14.)*.9+.15,h11(i+41.)*1.6-.9))*vec3(21,18,19);float r=2.2+2.6*h11(i+61.),dd=length(h-c);if(dd<r){m=SPOT;b=dd<r*.5?.08:-.06;}}
  if(cav<1.1)m=SPOT;A(skin,m,b);A(max(cav+.7,all-14.),MOUTH,-.3);A(max(ell(mq-vec3(2,-3.-mo*3.,-2),vec3(6,3,5)),cav),CORAL,.05);
  A(cone(h,vec3(-10.5,-6.+mo*4.,21.5),vec3(-10.5,-11.+mo*3.,22.5),2.3,.7),TOOTHY,.1);if(mo>.25){A(cone(h,vec3(-3.,-7.+mo*6.,23.5),vec3(-3.,-10.+mo*4.,24.),2.,.7),TOOTHY,.05);A(cone(h,vec3(3.5,-11.-mo*7.,22.),vec3(3.5,-7.-mo*7.,22.6),2.1,.7),TOOTHY,0.);}
  // eyes too big for it, and never still
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-8.6,3.,13.2),8.4,lk,P[3],-1.);eyeBall(h,vec3(7.6,3.6,13.6),9.2,lk,P[3],1.);
}
