// The Mirror Maze: three tall mirrors on one set of hinges. The middle one's looking at you; the ones at the sides are looking at it. P[11]: 0 as it is, 1 and up it's cracking. SLIME is glass, BELLY what's in it, SPOT its frame
float pane(vec2 q,vec2 b){q.y-=b.y*.28;float a=max(abs(q.x)-b.x,-(q.y+b.y*1.28));return max(a,q.y>b.y*.5?length(vec2(q.x,(q.y-b.y*.5)*1.1))-b.x:-1e3);}
void mirr(vec3 q,vec2 b,float s,float z,float t){float e=pane(q.xy,b);float fr=max(abs(e-3.)-4.,abs(q.z)-3.6);float sc=sin(atan(q.y-b.y*.4,q.x)*13.+q.y*.12*0.);A(max(max(e-6.4-1.1*sc,-(e+.6)),abs(q.z)-3.4-.7*sc)*.72,SPOT,.05+.12*sc+(abs(e-2.8)<.8?-.26:0.));A(max(abs(e-.4)-1.2,abs(q.z-1.)-3.6),SPOT,.24);
  float g=max(e-.4,abs(q.z)-1.6);vec2 u=q.xy+vec2(2.6*sin(q.y*.13+t+s*2.),0);float sh=fract((u.x+u.y*.55)*.021+s*.3);float m=SLIME,bb=.02+(sh<.11?.36:sh<.15?.0:sh<.19?.26:0.)+.1*(fbm(vec3(u*.05,s))-.5);if(sin(length(u-vec2(0,-6.))*.2-t)>.86)bb-=.08;
  if(z>.02){float a=atan(q.y-8.,q.x-3.),l=length(q.xy-vec2(3.,8.));float cr=abs(fract(a*1.1+.13*sin(l*.3+s)+s*.21)-.5);if(cr<(.02+.035*z)&&l<z*46.)bb=-.42;if(abs(l-15.-3.*sin(a*5.))<.9*z&&z>.4)bb=-.36;}A(g*.9,m,bb,.05);
  // claw feet, and a little urn at the top
  for(float i=-1.;i<2.;i+=2.)A(ell(q-vec3(i*b.x*.8,-b.y-5.,2.),vec3(5.4,4.4,6.4)),SPOT,-.06);A(sph(q-vec3(0,b.y*1.06+b.x*.86+4.,0),4.4),SPOT,.2);A(ell(q-vec3(0,b.y*1.06+b.x*.86-1.,0),vec3(9.,3.,4.)),SPOT,.02);}
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],z=P[11];float k=clamp(p.y/124.,0.,1.2);p.x-=(P[7]*46.+1.*sin(t))*k*k;p.y/=1.-sq*.2;p.xz/=1.+sq*.12+P[10];p.x-=w*sin(p.y*.1+t*4.)*2.6;
  float fo=.52+.05*sin(t)+sq*.5+z*.1;vec3 c=p-vec3(0,55.,2.);mirr(c,vec2(23.,46.),0.,z,t);
  for(float i=-1.;i<2.;i+=2.){vec3 q=p-vec3(i*27.,48.+.6*sin(t+i),0.);q.xz=rot(i*fo)*q.xz;q.x-=i*21.;mirr(q,vec2(17.,38.),1.+i*.5,z*.8,t);
    // what's in the ones at the side: the one in the middle, from the side, a little late
    vec2 lk=vec2(-i*.3+P[8]*.5,P[9]);vec3 e=q-vec3(0,14.,1.4);float bl=max(ell(e-vec3(0,-6.,0),vec3(12.5,17.,1.6)),-1e3);A(bl,BELLY,-.02);A(ell(e-vec3(-4.6,1.,1.4),vec3(3.9,4.6*(1.-P[3]*.8),1.2)),EYEW,-.05);A(ell(e-vec3(4.6,1.4,1.4),vec3(3.9,4.6*(1.-P[3]*.8),1.2)),EYEW,-.05);A(ell(e-vec3(-4.6+lk.x*2.6,1.,2.6),vec3(1.5,2.3*(1.-P[3]*.8),.7)),INK,-.2);A(ell(e-vec3(4.6+lk.x*2.6,1.4,2.6),vec3(1.5,2.3*(1.-P[3]*.8),.7)),INK,-.2);A(ell(e-vec3(0,-11.,1.8),vec3(5.,1.+3.*mo,.8)),MOUTH,-.1);
    A(cylY(p-vec3(i*26.,53.,1.),2.4,34.),SPOT,-.12);}
  // the face in the middle leans out of the glass, as if you had something on yours
  vec3 h=c-vec3(-1.,9.+1.2*sin(t),2.);float hd=smax(ell(h,vec3(19.5,25.,16.)),-(h.z+1.),2.);vec3 mq=h-vec3(-2.,-12.-mo*1.6,14.);mq.y-=mq.x*mq.x*.03;float cav=ell(mq,vec3(9.4+mo*2.6,1.7+mo*7.,11.));A(smax(hd,-cav,1.3),BELLY,.06+.1*(fbm(h*.08)-.5)+(fract((h.x+h.y*.6)*.03+.2)<.12?.18:0.),.03);A(max(cav+.8,hd-12.),MOUTH,-.28);A(max(ell(mq-vec3(1.,-3.6-mo*3.,-2),vec3(6.4,3.,5)),cav),CORAL,.08);for(float i=0.;i<3.;i++)A(max(rbox(mq-vec3(-5.6+i*5.,1.+mo*5.4-abs(i-1.)*.6,-1.4),vec3(2.1,2.1,1.3),.7),-1e3),WHITE,-.05);
  // hands, on two arms that come from round the back
  vec3 hl=vec3(-50.-P[5]*17.,37.+P[5]*20.+sin(t)*1.8,27.),hr=vec3(52.+P[6]*3.,38.+P[6]*38.+sin(t+1.7)*1.8,24.);A(cone(p,vec3(-46,46,6),hl,4.6,4.2),BELLY,-.1);A(cone(p,vec3(46,46,4),hr,4.6,4.2),BELLY,-.1);float gv=min(sph(p-hl,7.6),sph(p-hr,7.6));for(float i=-1.;i<2.;i++){gv=smin(gv,cone(p,hl+vec3(-3.,i*3.6,2.),hl+vec3(-12.,i*6.2,4.),2.7,1.6),1.6);gv=smin(gv,cone(p,hr+vec3(i*3.6,3.,2.),hr+vec3(i*6.2,12.,4.),2.7,1.6),1.6);}A(gv,BELLY,.04);
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-8.6,5.,11.),8.6,lk,P[3],-1.);eyeBall(h,vec3(8.,5.8,12.),9.6,lk,P[3],1.);
}
