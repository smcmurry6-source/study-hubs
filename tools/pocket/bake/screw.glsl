// Loose Screw: came out of something, and won't say what. It stands on its point and never quite stops turning. P[11] winds it
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],tw=P[11];float k=clamp(p.y/90.,0.,1.3);p.x-=(P[7]*38.+2.6*sin(t))*k*k;p.z-=2.*cos(t)*k*k;p.y/=1.-sq*.22;p.xz/=1.+sq*.16+P[10];p.x-=w*sin(p.y*.16+t*4.)*2.2;
  // the thread: a ramp wound round a point
  float an=atan(p.z,p.x)/6.2832,r=mix(2.,15.,smoothstep(0.,40.,p.y)),th=1.-abs(fract(p.y/10.5-an+tw*.16)-.5)*2.,ed=smoothstep(.45,1.,th);float d=max(length(p.xz)-r-7.*ed*smoothstep(-2.,14.,p.y),max(p.y-47.,-p.y));A(d*.55,SLIME,-.12+.42*ed+.1*(n3(p*.2)-.5));
  // the shank is where it keeps its face
  vec3 h=p-vec3(-1,56,0);float hd=smin(ell(h,vec3(24.,19.,21.5)),cylY(p-vec3(0,45,0),17.,4.)-1.,5.);
  vec3 sl=vec3(-19,50,6),sr=vec3(19,50,4),hl=sl+vec3(-13.-P[5]*24.,-9.+P[5]*19.+sin(t+1.)*1.6,10.),hr=sr+vec3(13.+P[6]*5.,-7.+P[6]*31.+sin(t+2.4)*1.6,7.);vec3 el=mix(sl,hl,.5)+vec3(0,-4.+P[5]*4.,0),er=mix(sr,hr,.5)+vec3(5,-3,0);
  float ar=min(min(cone(p,sl,el,4.4,3.6),cone(p,el,hl,3.6,3.4)),min(cone(p,sr,er,4.4,3.6),cone(p,er,hr,3.6,3.4)));ar=min(ar,min(sph(p-hl,5.2),sph(p-hr,5.2)));for(float i=-1.;i<2.;i++)ar=smin(ar,cone(p,hl,hl+vec3(-8.,i*4.6+1.,2.),2.5,1.6),1.6);
  float all=smin(hd,ar,2.);vec3 mq=h-vec3(-2.,-9.-mo*1.5,18.);mq.y-=.6*sin(mq.x*.9)*(1.-mo);float cav=ell(mq,vec3(9.+mo*2.,1.5+mo*6.6,9.));all=smax(all,-cav,1.2);
  float m=SLIME,b=.06+.1*(fbm(p*.12)-.5);for(float i=0.;i<8.;i++){vec3 c=normalize(vec3(h11(i+5.)*2.-1.,h11(i+17.)*1.6-.9,h11(i+41.)*1.5-.6))*vec3(24.,19.,21.5);float q=length(h-c),s=2.4+3.4*h11(i+61.);if(q<s+2.*n3(p*.4)){m=SPOT;b=q<s*.5?.1:-.06;}}if(cav<1.1)m=SPOT;A(all*.9,m,b);A(max(cav+.7,hd-10.),MOUTH,-.3);for(float i=0.;i<2.;i++)A(rbox(h-vec3(-5.6+i*5.8,-5.2-mo*.5,18.6),vec3(2.4,2.8+mo,1.8),.7),TOOTHY,.1);
  vec2 lk=vec2(P[8]+.05*sin(t*2.),P[9]);eyeBall(h,vec3(-9.8,4.6,14.6),8.4,lk,P[3],-1.);eyeBall(h,vec3(8.2,5.4,15.2),9.4,lk,P[3],1.);
  // a head for a hat, with the slot worn on one side where somebody used the wrong driver. It's loose
  vec3 c=h-vec3(1.,17.+1.6*sin(t+.8)+w*2.,-1.);c.xy=rot(-.07-.07*sin(t)+P[7]*.3)*c.xy;c.xz=rot(-tw)*c.xz;float cr=length(c.xz);A(cylY(c-vec3(0,1.6,0),14.,2.6),SPOT,-.05);float dm=max(ell(c-vec3(0,4,0),vec3(33.,17.,33.)),-(c.y-4.));float s1=max(abs(c.z)-3.5,-(c.y-12.)),s2=max(max(abs(c.x)-3.5,abs(c.z)-20.),-(c.y-12.));float cut=min(s1,s2);A(smax(dm,-cut,1.)*.85,SLIME,(cut<1.2?-.34:.12)+(cr>30.?.16:0.)+.1*(n3(c*.2)-.5));A(torY(c-vec3(0,5.,0),31.4,2.8),SLIME,(abs(sin(atan(c.z,c.x)*17.))>.5?.2:-.12));
  // the nut it's sure belongs to it
  vec3 n=p-hr-vec3(4.,-1.,5.);n.xy=rot(.2*sin(t))*n.xy;float hx=max(abs(n.x)*.866+abs(n.y)*.5,abs(n.y));A(max(max(hx-9.4,-(length(n.xy)-5.)),abs(n.z)-3.),BRASS,.05+(hx>8.?.14:0.));
}
