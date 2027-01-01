// Elastic: one small loop, and a great deal of feeling. P[11] stretches it: up when it's over 0, flat when it's under
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],st=P[11];float k=clamp(p.y/90.,0.,1.5);p.x-=P[7]*46.*k*k;p.y/=1.-sq*.3;p.xz/=1.+sq*.22+P[10];p.x-=w*sin(p.y*.17+t*4.)*3.;
  // the loop: round at rest, long when it's pulled, and as thin as it's long
  float H=33.+st*17.+1.2*sin(t),W=27.-st*8.,T0=7.4-st*1.6;vec3 q=p-vec3(0,H+T0+1.,0);float sh=1.+.1*sin(t+1.);vec2 e=vec2(q.x/W,q.y/H);float el=(length(e)-1.)*min(W,H)/max(.6,length(vec2(e.x*min(W,H)/W,e.y*min(W,H)/H))/max(length(e),.01));
  float ang=atan(q.y,q.x);float d=length(vec2(max(abs(el)-T0*.35,0.),max(abs(q.z+2.*sin(ang*2.+t))-6.,0.)))-T0*.68;
  // two feet on the bottom of it, arms out of the sides
  for(float i=-1.;i<2.;i+=2.)d=smin(d,smax(ell(p-vec3(i*11.,4.4,4.),vec3(9.4,5.4,12.)),-(p.y-.2),1.),4.);
  vec3 sl=vec3(-W,H*1.05,3),sr=vec3(W,H*1.05,2),hl=sl+vec3(-13.-P[5]*26.,-7.+P[5]*17.+sin(t+.6)*2.,8.),hr=sr+vec3(12.+P[6]*8.,-5.+P[6]*28.+sin(t+2.2)*2.,6.);float ar=min(cone(p,sl,hl,4.6,3.2),cone(p,sr,hr,4.6,3.2));ar=min(ar,min(sph(p-hl,5.),sph(p-hr,5.)));for(float i=-1.;i<2.;i++){ar=smin(ar,cone(p,hl,hl+vec3(-7.,i*4.4,2.),2.4,1.5),1.6);ar=smin(ar,cone(p,hr,hr+vec3(7.,i*4.4,2.),2.4,1.5),1.6);}
  // the head's where the knot would be
  vec3 h=p-vec3(-1,H*2.+T0-2.,3);h.xy=rot(-P[7]*.35)*h.xy;float hd=ell(h,vec3(24.-st*2.,18.+st*2.,17.));float all=smin(smin(d,ar,3.),hd,9.);vec3 mq=h-vec3(-2.,-8.-mo*2.,15.);mq.y-=mq.x*mq.x*.03*(P[4]>0.?-1.:1.);float cav=ell(mq,vec3(9.+mo*2.,1.4+mo*7.4,8.));all=smax(all,-cav,1.2);
  // it was printed on once: a size, and which way up
  float m=SLIME,b=.05+.12*(fbm(p*.11)-.5)+(abs(el)<1.4&&abs(q.z)>3.?.1:0.);float s=ang*9.;if(p.z>1.&&abs(el)<2.6&&q.y<H*.45&&fract(s)<.52&&hd>4.)m=SPOT;if(cav<1.1)m=SPOT;A(all*.8,m,b);A(max(cav+.7,hd-10.),MOUTH,-.3);A(max(ell(mq-vec3(1,-3.-mo*3.,-1),vec3(5.5,3,5)),cav),CORAL,.05);A(rbox(h-vec3(-2.6,-4.6,15.8),vec3(2.7,2.7+mo*.6,1.8),.7),TOOTHY,.1);
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-9.4,4.6,11.6),8.4,lk,P[3],-1.);eyeBall(h,vec3(7.8,5.4,12.2),9.2,lk,P[3],1.);
  // a hook over one ear, off somebody's brace
  vec3 b1=h-vec3(17.,13.,5.);b1.xy=rot(-.5)*b1.xy;A(rbox(b1,vec3(5.4,4.6,3.),1.),STEEL,(abs(b1.y)<1.1?-.4:.12));A(cap(b1,vec3(4,3,0),vec3(6,10,0),1.4),STEEL,.2);A(sph(b1-vec3(6,11,0),2.4),STEEL,.3);
}
