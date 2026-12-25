// Echo: a ghost off an X-ray film. You can see right through to what it's thinking, which is a molar. P[11]: how far it's lit, 0 dim, 1 bright. BELLY is what shows on the film
float tooth2(vec2 q){float c=length(max(abs(q-vec2(0,5.))-vec2(4.6,2.6),0.))-3.;c=smin(c,length(q-vec2(-4.,9.6))-2.8,2.);c=smin(c,length(q-vec2(4.,9.6))-2.8,2.);for(float i=-1.;i<2.;i+=2.){vec2 a=vec2(i*3.6,2.),b=vec2(i*5.2,-12.);float h=clamp(dot(q-a,b-a)/dot(b-a,b-a),0.,1.);c=smin(c,length(q-a-(b-a)*h)-mix(3.6,1.2,h),1.6);}return c;}
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],z=P[11];p.y-=10.+2.6*sin(t);float k=clamp(p.y/90.,0.,1.2);p.x-=(P[7]*42.+1.4*sin(t))*k*k;p.y/=1.-sq*.24;p.xz/=1.+sq*.18+P[10];p.x-=w*sin(p.y*.15+t*4.)*2.6;float an=atan(p.z,p.x);
  // a sheet, more or less, and a tail that hasn't decided
  float d=ell(p-vec3(0,51,0),vec3(29,31,25.));float hem=2.+4.*sin(an*5.+t)+2.*sin(an*3.-t);float sk=max(length((p.xz-vec2(3.*sin(t+1.)*smoothstep(40.,0.,p.y),0))*vec2(1.,1.14))-27.5-1.8*sin(an*5.+t)*smoothstep(34.,0.,p.y),max(p.y-50.,hem-p.y))*.85;d=smin(d,sk,7.);d=smax(d,-ell(p-vec3(0,-4,0),vec3(23.,26.,19.)),2.);d=smin(d,cone(p,vec3(-2.,72.,0),vec3(5.+2.*sin(t),88.,-2.),13.,3.6),9.);
  vec3 hl=vec3(-30.-P[5]*13.,34.+P[5]*16.+sin(t)*1.6,17.),hr=vec3(31.+P[6]*3.,32.+P[6]*30.+sin(t+1.7)*1.6,15.);float ar=min(cone(p,vec3(-20,42,8),hl,7.4,6.),cone(p,vec3(21,42,8),hr,7.4,6.));ar=smin(ar,min(ell(p-hl,vec3(7.6,8.6,6.4)),ell(p-hr,vec3(7.6,8.6,6.4))),3.);ar=smin(ar,min(cone(p,hl+vec3(3,5,1),hl+vec3(8.,10.,3.),3.2,2.),cone(p,hr+vec3(-3,5,1),hr+vec3(-8.,10.,3.),3.2,2.)),2.);
  float all=smin(d,ar,3.);vec3 h=p-vec3(-1,54,0);vec3 mq=h-vec3(-3.,-10.-mo*2.4,22.);float cav=ell(mq,vec3(6.+mo*3.6,2.6+mo*8.6,12.));all=smax(all,-cav,1.4);
  // on the film: a molar with its canals, two of them, because it moved
  float m=SLIME,b=.04+.12*(fbm(p*.08)-.5)-.12*smoothstep(34.,0.,p.y),e=.06+.1*z;vec2 fq=vec2(p.x*.913-p.z*.408+1.,p.y-21.5);float tt=tooth2(fq*vec2(.86,1.04)),gh=tooth2((fq-vec2(7.,2.))*vec2(.86,1.04));
  if(p.z>-6.&&p.y<38.&&ar>2.){if(tt<0.){m=BELLY;b=.02+.16*z;e=.16+.62*z;float c=min(max(abs(abs(fq.x)-4.8+fq.y*.12)-.7,fq.y-4.),length((fq-vec2(0.,4.6))*vec2(.6,1.))-2.4);if(c<0.){m=SPOT;e=.1;b=-.1;}}else if(tt<1.1){m=SPOT;b=-.12;}else if(abs(gh)<.7){m=BELLY;b=-.12;e=.1+.3*z;}}
  if(ar<d+1.&&length(p-(p.x<0.?hl:hr))<12.){float f=abs(fract((p.x<0.?p.y-hl.y:p.y-hr.y)*.24)-.5);if(f<.14&&p.z>18.){m=BELLY;e=.1+.4*z;}}if(cav<1.2)m=SPOT;A(all*.9,m,b,e);A(max(cav+1.,d-18.),MOUTH,-.35);A(max(ell(mq-vec3(1.,-4.-mo*4.,-2),vec3(5,3,6)),cav),CORAL,.0);
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-13.,4.6,17.4),9.6,lk,P[3],-1.);eyeBall(h,vec3(9.6,5.4,18.4),10.8,lk,P[3],1.);
  // it's hung up to dry, by a clothes peg.
  vec3 c=h-vec3(6.+2.*sin(t),35.,-1.);c.xy=rot(-.14+.06*sin(t))*c.xy;for(float i=-1.;i<2.;i+=2.){vec3 q=c-vec3(i*3.,2.,0);q.xy=rot(i*.13)*q.xy;A(rbox(q,vec3(2.3,11.,3.4),.8),WOOD,.08+.08*sin(q.y*1.4)-(i>0.?.1:0.));}A(torZ((c-vec3(0,3.,0))*vec3(.8,1,1),4.4,1.2),STEEL,.2);A(cylZ(c-vec3(0,3.,0),2.2,4.2),STEEL,.25);
}
