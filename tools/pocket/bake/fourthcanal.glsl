// The Fourth Canal: a way in that would rather you hadn't noticed. An arch in the brick, two shutters, and somebody looking out between them. P[11] opens them
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],op=P[11];float k=clamp(p.y/110.,0.,1.2);p.x-=P[7]*30.*k*k;p.y/=1.-sq*.14;p.xz/=1.+sq*.09;p.x-=w*sin(p.y*.1+t*4.)*1.8;
  // the wall it hides in: a chunk of canal side that has got up and come along
  vec3 c=p-vec3(0,47,-6);float ab=length(vec2(c.x,max(c.y-6.,0.)));float wall=max(max(ab-41.-2.*n3(p*.12),abs(c.z)-16.),-(c.y+45.));wall=smax(wall,-(c.y+45.),3.);
  vec2 dq=vec2(p.x+1.,max(p.y-50.,0.));float way=max(length(dq)-24.,-(p.y-4.));float wl=smax(wall,-max(way,-(p.z+14.)),1.6);
  float row=floor(p.y/8.),bx=p.x+mod(row,2.)*8.;float mor=(mod(p.y,8.)<1.3||mod(bx+80.,16.)<1.4)?1.:0.;A((wl+mor*.6)*.85,BRICK,-.05+.24*(h21(vec2(row,floor((bx+80.)/16.)))-.5)-mor*.24);
  float ring=max(abs(length(dq)-27.)-4.2,max(abs(p.z-9.)-3.6,-(p.y-4.)));A(ring*.85,STONE,.12+(mod(atan(dq.y,dq.x)*5.4+(dq.y<=0.?p.y*.11:0.)+20.,1.)<.1?-.35:0.)+.12*(n3(p*.3)-.5));A(rbox(p-vec3(-1,79,10),vec3(5.6,7.4,5.),1.4),STONE,.2);
  float mos=max(wall-1.8-2.6*n3(p*.25),-(c.y+c.x*.3-31.-8.*n3(vec3(p.xz*.12,1.))));A(mos*.6,MOSS,.3*(n3(p*.5)-.5));for(float i=0.;i<4.;i++){float x=-31.+i*20.+(i>1.?6.:0.);A(cone(p,vec3(x,78.-abs(x)*.5,11),vec3(x+2.*sin(t+i),58.-abs(x)*.4-9.*h11(i+3.),14),2.6,.8),MOSS,.05);}
  for(float i=-1.;i<2.;i+=2.)A(ell(p-vec3(i*25.,3.4,7),vec3(12.,5.4,14.)),STONE,-.05);
  // who lives in it: mostly water
  A(max(way+1.,abs(p.z+9.)-1.),INK,-.35);vec3 g=p-vec3(-1.-op*3.,0,-4.+op*17.);g.x-=3.*sin(p.y*.07+t)*op;float bd=cone(g,vec3(0,5,0),vec3(0,48.+op*8.+sin(t)*1.4,0),19.+op*2.,16.5);bd+=.9*sin(p.y*.4-t*2.)*op;
  vec3 hl=g-vec3(-27.-P[5]*27.,33.+P[5]*22.+sin(t)*1.6,14.),hr=g-vec3(27.+P[6]*8.,33.+P[6]*34.+sin(t+2.)*1.6,11.);if(op>.3){float ar=min(cone(g,vec3(-12,40,5),g-hl,7.,5.6),cone(g,vec3(12,40,5),g-hr,7.,5.6));ar=min(ar,min(sph(hl,7.2),sph(hr,7.2)));for(float i=-1.;i<2.;i++){ar=smin(ar,cone(hl,vec3(0),vec3(-9.,i*6.-2.,4.),3.4,1.2),2.);ar=smin(ar,cone(hr,vec3(0),vec3(8.,i*6.-2.,4.),3.4,1.2),2.);}bd=smin(bd,ar,6.);}
  vec3 h=g-vec3(0,50.+op*8.,0);vec3 mq=h-vec3(-1,-15.-mo*3.,15.);float cav=ell(mq,vec3(6.+mo*4.,1.4+mo*9.5,9.));bd=smax(bd,-(p.y+.2),1.5);bd=smax(bd,-cav,1.5);A(bd*.8,SLIME,.04+.16*sin(p.y*.32-t*2.+3.*n3(p*.08))*(op*.7+.3)+.1*(n3(p*.2)-.5),.12);A(max(cav+.8,length(h.xy)-24.),MOUTH,-.25);
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-7.6,-1.,12.4),6.8,lk,P[3],-1.);eyeBall(h,vec3(7.,-.6,12.8),7.4,lk,P[3],1.);for(float i=0.;i<3.;i++)A(cone(h,vec3(-6.+i*6.,14.,0),vec3(-10.+i*9.+2.*sin(t+i),22.+3.*sin(i*2.+t),2),3.4,.8),SLIME,.16,.12);
  // two shutters. They meet in the middle, all but a crack
  for(float i=-1.;i<2.;i+=2.){vec3 s=p-vec3(-1.+i*23.,0,11.);s.xz=rot(i*op*2.05)*s.xz;s.x*=-i;vec2 e=vec2(23.-s.x,max(p.y-50.,0.));float sh=max(max(length(e)-22.6,abs(s.z)-1.9),max(-(p.y-5.),max(-s.x,s.x-21.2)));vec2 sl=vec2(s.x-15.,p.y-52.);if(op<.5)sh=max(sh,-max(length(sl*vec2(.8,1.25))-6.4,-5.));A(sh*.8,TEAL,(mod(s.x+.6,5.4)<.8?-.3:0.)-.02+.1*(n3(vec3(s.x*.6,p.y*.07,i))-.5));for(float j=0.;j<2.;j++)A(max(rbox(s-vec3(9,17.+j*46.*.62,2.2),vec3(9.4,1.6,.9),.5),-1e3),BRASS,-.1);}
  // a sign, and water that comes out from under
  vec3 n=p-vec3(29.,31.,14.);n.xy=rot(-.13)*n.xy;A(rbox(n,vec3(11.,7.4,1.),.5),PAPER,max(abs(n.x)-9.6,abs(n.y)-6.)>0.?-.22:(abs(n.y-2.)<.8&&abs(n.x)<7.&&mod(n.x+20.,4.)<2.8||abs(n.y+2.)<.8&&abs(n.x)<5.&&mod(n.x+21.,5.)<3.4)?-.5:.1);
  float pu=ell(p-vec3(-6,.4,24.),vec3(27.+2.*sin(t),2.2,13.));A(pu*.8,GLASS,.05+.2*step(.75,sin(p.x*.3+t)*sin(p.z*.5)),.1);
}
