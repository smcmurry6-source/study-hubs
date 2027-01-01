// The Nerve: all nerve, and none left. An eel strung with myelin, with a cell for a head, frayed at the ends, on its ninth coffee. P[11]: 0 dark, 1 glowing. BELLY is what runs through it
vec3 way(float i,float t){if(i<9.){float a=2.3-i*.86;float r=35.-i*1.5;return vec3(cos(a)*r+2.,9.+i*1.7+(i>5.?(i-5.)*2.6:0.),sin(a)*r*.62-3.);}float u=(i-9.)/4.;return mix(vec3(14.,34.,-8.),vec3(-6.,64.,6.),u)+vec3(11.*sin(u*3.1)+1.8*sin(t+u*3.),0,3.*sin(u*3.));}
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],z=P[11];float k=clamp((p.y-14.)/80.,0.,1.2);p.x-=(P[7]*52.+1.6*sin(t))*k;p.y/=1.-sq*.2;p.xz/=1.+sq*.12+P[10];p.x-=w*sin(p.y*.22+t*5.)*2.6;
  if(p.y<62.)for(float i=0.;i<13.;i++){vec3 a=way(i,t),b=way(i+1.,t);float r=i<9.?9.4:9.4-(i-9.)*.5;float d=cap(p,mix(a,b,.4),mix(a,b,.6),r);vec3 q=p-(a+b)*.5;A(d,SLIME,.05+.1*(n3(q*.2)-.5)+(q.y>r*.5?.1:q.y<-r*.45?-.14:0.));float pu=.5+.5*sin(t*2.-i*1.3);A(sph(p-b,5.6+z*1.2),BELLY,.1+.15*z,.28+z*(.4+.5*pu));}
  // where it ends: five bulbs, looking for somebody to tell
  for(float i=0.;i<4.;i++){vec3 a=way(0.,t),b=a+vec3(-14.-3.*i,4.+i*4.6+2.*sin(t+i),6.-i*5.);A(cone(p,a,b,3.4,1.5),SLIME,.1);A(sph(p-b,3.),BELLY,.2,.35+.6*z);}
  // the head: a cell, with its hair on end
  vec3 h=p-vec3(-7.+1.6*sin(t+3.),75.,8.);h.xy=rot(.06*sin(t))*h.xy;float d=ell(h,vec3(24.,20.,20.));for(float i=0.;i<9.;i++){float a=.05+i*.38,s=sin(t*1.3+i*2.)*(1.+z*1.4);vec3 u=vec3(cos(a),sin(a),-.18+.3*sin(i*2.3));vec3 a0=u*vec3(18.,15.,14.),b=u*(31.+5.*h11(i+2.)+z*5.)+vec3(s*1.4,1.,0),c=b+vec3(cos(a+.5)*8.+s,sin(a+.5)*8.,0),e=b+vec3(cos(a-.6)*7.,sin(a-.6)*7.+s,2.);d=smin(d,cone(h,a0,b,5.4,1.8),3.);d=min(d,min(cone(h,b,c,1.8,.9),cone(h,b,e,1.7,.8)));if(mod(i,2.)<1.||z>.5){A(sph(h-c,1.9),BELLY,.25,.3+.7*z);}}
  vec3 mq=h-vec3(-3.,-9.4-mo*1.6,17.);mq.y+=1.2*sin(mq.x*1.3)*(1.-mo);float cav=ell(mq,vec3(9.+mo*2.,1.5+mo*7.,9.));float all=smax(d,-cav,1.);float m=SLIME,b=.05+.12*(fbm(h*.12)-.5);if(length((h-vec3(15.,-4.,12.))*vec3(1,1.2,.7))<5.)m=SPOT;if(cav<1.1)m=SPOT;A(all*.85,m,b,.1*z);A(max(cav+.8,d-13.),MOUTH,-.3);for(float i=0.;i<5.;i++)A(rbox(mq-vec3(-6.4+i*3.2,.9+mo*5.,1.5),vec3(1.3,1.5,2.),.4),TOOTHY,.05);
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-13.,4.,14.),10.2,lk+vec2(.05*sin(t*3.),0),P[3],-1.);eyeBall(h,vec3(8.4,4.8,15.),11.4,lk+vec2(.05*sin(t*3.),0),P[3],1.);
  // small hands, a mug, and it's shaking
  vec3 n=vec3(2.,50.,8.),hl=vec3(-32.-P[5]*16.,46.+P[5]*18.+1.4*sin(t*3.),20.),hr=vec3(24.+P[6]*8.,46.+P[6]*32.+1.4*sin(t*2.+2.),15.);A(min(cone(p,n+vec3(-6,2,3),hl,3.8,2.8),cone(p,n+vec3(5,0,2),hr,3.8,2.8)),SLIME,.1);for(float i=-1.;i<2.;i++){A(cone(p,hr,hr+vec3(5.,i*4.4,2.),2.2,1.),SLIME,.12);}
  vec3 g=p-hl-vec3(-4.,2.+.8*sin(t*4.),3.);g.xy=rot(.12*sin(t*3.))*g.xy;A(max(cylY(g,6.4,7.)-.4,-cylY(g-vec3(0,3,0),5.,6.)),WHITE,.0+(abs(g.y+1.)<1.6?-.3:0.));A(cylY(g-vec3(0,4.4,0),5.2,.6),WOODD,.1);A(torZ(g-vec3(-7.6,0,0),3.4,1.1),WHITE,.05);A(sph(g-vec3(2.*sin(t),11.+2.*sin(t*2.),0),1.2),WOODD,.2);
}
