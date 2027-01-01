// The Dentures: nobody's been in them for years. They float, because nobody's told them not to. P[2] opens them, P[11] turns them on their hinge
float arch(vec3 p,float R0,float T0){float l=length(vec2(p.x,p.z*.9));float a=abs(l-R0)-T0;return max(a,-p.z-24.);}
void chop(vec3 p,float s,float t){ // fourteen of them, on one arch. s: 1 hangs down, -1 stands up
  float a=atan(p.x,p.z*.9),N=.262,k=clamp(floor(a/N+.5),-6.,6.);for(float i=-1.;i<2.;i++){float j=clamp(k+i,-6.,6.),g=j*N;vec3 q=p-vec3(sin(g)*39.,0,cos(g)*39./.9);q.xz=rot(g)*q.xz;float n=abs(j),W=n<1.5?5.4:n<3.5?4.6:5.8,L=n<1.5?10.:n==3.?11.:8.6,D=n<3.5?3.4:5.6;q.y+=s*(L-1.);float gd=s>0.&&j==3.?1.:0.;float d=rbox(q,vec3(W,L,D),2.2);if(n==3.)d=max(d,(-s*q.y*.6+abs(q.x))-6.6);A(d*.9,gd>.5?BRASS:TOOTHY,.05+.09*smoothstep(0.,L,-s*q.y)-.1*step(W-1.3,abs(q.x))+.06*(h11(j+s*9.)-.5));}}
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12];p.y-=13.+2.6*sin(t);p.x-=P[7]*p.y*.32;p.y/=1.-sq*.2;p.xz/=1.+sq*.12+P[10];p.x-=w*sin(p.y*.09+t*4.)*2.2;p.xy=rot(P[11])*(p.xy-vec2(0,46))+vec2(0,46);
  vec3 o=vec3(0,42,-24);float up=.05+mo*.34,dn=.04+mo*.30;
  // the plate below: gums, a tongue's worth of nothing, and teeth
  vec3 l=p-o;l.yz=rot(dn)*l.yz;l-=vec3(0,-20.,24.);float lg=smax(arch(l,39.,8.4),abs(l.y+2.)-9.,5.);lg+=1.4*abs(sin(atan(l.x,l.z*.9)*12.))*smoothstep(-4.,6.,l.y)-.7;A(lg*.75,SLIME,-.02+.14*(fbm(p*.1)-.5));A(smax(ell(l-vec3(0,-6,-4),vec3(35.,4.,34.)),-l.z-22.,2.),MOUTH,-.12);chop(l-vec3(0,6.,0),-1.,t);
  // and the one above, with a roof on it
  vec3 u=p-o;u.yz=rot(-up)*u.yz;u-=vec3(0,13.,24.);float ug=smax(arch(u,39.,8.8),abs(u.y-3.)-10.,5.);ug+=1.4*abs(sin(atan(u.x,u.z*.9)*12.))*smoothstep(6.,-6.,u.y)-.7;float rf=smax(ell(u-vec3(0,6.,-3.),vec3(43.,24.,43.)),-(u.y-5.),3.);rf=smax(rf,-ell(u-vec3(0,2.,-3.),vec3(34.,17.,34.)),2.);rf=smax(rf,-u.z-26.,3.);float g=smin(ug,rf,10.);float m=SLIME,b=.04+.14*(fbm(p*.08)-.5);for(float i=0.;i<8.;i++){vec3 c=vec3((h11(i+3.)*2.-1.)*36.,17.+10.*h11(i+9.),(h11(i+21.)*1.5-.5)*30.);if(length(u-c)<3.+4.*h11(i+44.)){m=SPOT;b=0.;}}A(g*.75,m,b);chop(u-vec3(0,-5.,0),1.,t);A(ell(u-vec3(0,5.,-2.),vec3(33.,13.,33.)),MOUTH,-.35);
  // a spring at each side, and it's the springs that do the talking
  for(float i=-1.;i<2.;i+=2.){vec3 s=p-vec3(i*41.,42.+(mo*3.),0.);s.yz=rot(.1)*s.yz;float a=atan(s.z,s.x);float y=s.y+a*.8;A(max(length(vec2(length(s.xz)-5.,mod(y+40.,5.)-2.5))-1.3,abs(s.y)-15.)*.7,STEEL,.16);for(float j=-1.;j<2.;j+=2.)A(cylX(s-vec3(0,j*15.,0),4.4,2.6),BRASS,.12);}
  // eyes on top, where a face would have put the rest of itself
  vec3 h=u-vec3(-2.,25.,14.);vec2 lk=vec2(P[8],P[9]-.12);eyeBall(h,vec3(-14.,3.6,9.),11.,lk,P[3],-1.);eyeBall(h,vec3(11.,4.6,10.),12.2,lk,P[3],1.);A(smin(ell(h-vec3(-14.,-4.,6.),vec3(13.,8.,12.)),ell(h-vec3(11.,-4.,7.),vec3(14.,8.,13.)),6.),SLIME,.08);
  // two gloves, off somebody who waved
  for(float i=-1.;i<2.;i+=2.){float re=i<0.?P[5]:P[6];vec3 c=vec3(i*(63.+(i<0.?re*20.:re*3.)),24.+re*36.+2.*sin(t+i),20.);vec3 q=p-c;q.xy=rot(i*(.35-re*.5))*q.xy;float d=ell(q,vec3(9.4,8.8,7.));for(float j=-1.;j<2.;j++)d=smin(d,cone(q,vec3(j*4.6,5,1),vec3(j*6.4,14.5,3.),3.5,3.1),1.6);d=smin(d,cone(q,vec3(-i*6.,0,2),vec3(-i*13.,5.,6.),3.4,2.9),2.);A(d,CREAM,.08);A(torY(q-vec3(0,-8.4,0),6.4,2.6),CREAM,.16);for(float j=-1.;j<2.;j++)A(cap(q,vec3(j*3.,-3,6.4),vec3(j*3.,2.,7.2),.8),INK,.1);}
}
