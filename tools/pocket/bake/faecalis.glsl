// Faecalis: two round halves of one tired thing, in striped pajamas, never far from its pillow. P[11] lays it out flat
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],fl=P[11];float k=clamp(p.y/70.,0.,1.2);p.x-=(P[7]*34.+sin(t)*1.)*k*k*(1.-fl);p.y/=1.-sq*.24-fl*.2;p.xz/=1.+sq*.18+P[10]+fl*.08;p.x-=w*sin(p.y*.15+t*3.)*2.;
  // it goes over backward, all the way
  vec3 q=p;q.xy-=vec2(16.*fl,15.*fl);q.xy=rot(-1.36*fl)*q.xy;
  float lo=ell(q-vec3(3,18.,-1),vec3(26,19.5,22)),hi=ell(q-vec3(-2,46.,1),vec3(22,19.,19.5));float d=smin(lo,hi,5.);for(float i=-1.;i<2.;i+=2.)d=smin(d,ell(q-vec3(i*11.+1.,3.,7.),vec3(8.4,5.4,11.)),4.);
  vec3 hl=vec3(-32.-P[5]*18.,26.+P[5]*20.+sin(t)*1.,15.),hr=vec3(33.+P[6]*7.,24.+P[6]*30.+sin(t+1.5)*1.,12.);float ar=min(cone(q,vec3(-18,32,7),hl,6.6,5.6),cone(q,vec3(20,32,7),hr,6.6,5.6));float ha=min(sph(q-hl,6.8),sph(q-hr,6.8));for(float i=-1.;i<2.;i++){ha=smin(ha,ell(q-hl-vec3(-5.,i*3.8,3.),vec3(4.2,2.5,3.)),2.);ha=smin(ha,ell(q-hr-vec3(4.8,i*3.8,3.),vec3(4.2,2.5,3.)),2.);}
  float all=smin(d,ha,2.);all=smax(all,-(p.y+.2),1.6);vec3 h=q-vec3(-2,47,0);vec3 mq=h-vec3(-1.,-9.6-mo*2.4,17.4);mq.y+=mq.x*mq.x*.024;float cav=ell(mq,vec3(8.+mo*2.,1.2+mo*9.,9.));all=smax(all,-cav,1.4);
  float m=SLIME,b=.04+.1*(fbm(q*.1)-.5);for(float i=0.;i<7.;i++){vec3 c=vec3(cos(i*2.4+1.)*18.5,44.+8.*sin(i*1.9),sin(i*2.4+1.)*17.);float dd=length(q-c),r=2.4+2.6*h11(i+5.);if(dd<r){m=SPOT;b=dd<r*.5?.06:-.06;}}if(cav<1.1)m=SPOT;A(all,m,b);A(max(cav+.7,d-13.),MOUTH,-.3);A(max(ell(mq-vec3(1.5,-4.-mo*3.,-2),vec3(6,3,5)),cav),CORAL,.05);A(cone(h,vec3(-5.,-9.+mo*6.,20.6),vec3(-5.,-12.4+mo*5.,21.4),1.9,.8),TOOTHY,.08);
  // pajamas, buttoned one out
  float pj=smax(max(lo-1.7,q.y-33.+2.*sin(atan(q.z,q.x)*2.)),-(q.y-6.),1.);pj=smin(pj,ar-1.,3.);A(pj*.9,CREAM,mod(q.x+q.z*.3+60.,8.)<3.6?-.32:.06);for(float i=0.;i<3.;i++)A(sph(q-vec3(-2.+i*1.2,28.-i*7.,20.+2.*sin(i*1.6)),1.9),BRASS,.15);A(torY(q-vec3(1,33.6,0),17.6,2.2),CORAL,.02);
  vec2 lk=vec2(P[8],P[9]);eyeBall(h,vec3(-8.8,1.6,12.8),7.4,lk,P[3],-1.);eyeBall(h,vec3(7.2,2.,13.4),8.,lk,P[3],1.);for(float i=-1.;i<2.;i+=2.)A(ell(h-vec3(-1.+i*8.,-6.4,15.8),vec3(5.6,2.,3.)),SPOT,-.02);
  // a sleep mask pushed up, and what's left of its hair
  vec3 c=h-vec3(0,11.6,1.);c.yz=rot(-.35)*c.yz;A(max(abs(ell(c-vec3(0,-3.,-1),vec3(21.6,16,19.6)))-1.2,abs(c.y-1.)-1.7),CORAL,-.05);for(float i=-1.;i<2.;i+=2.)A(ell(c-vec3(-.6+i*7.6,1.6,17.2-abs(i)),vec3(7.2,5.,3.)),CORAL,.08+(abs(length(c.xy-vec2(-.6+i*7.6,3.6))-4.)<.6&&c.y<1.6?-.45:0.));for(float i=0.;i<3.;i++)A(cone(h,vec3(-2.+i*3.,17.,-2),vec3(-7.+i*8.,25.+2.*sin(i*3.),-3),1.8,.5),SPOT,.05);
  // the pillow: in one arm, until it's under the head
  vec3 u=mix(q-vec3(35.,21.+P[6]*26.,17.),p-vec3(43.,7.,4.),step(.5,fl));u.xy=rot(fl>.5?.12:.5)*u.xy;float pl=rbox(u,vec3(fl>.5?16.:12.5,fl>.5?6.4:10.,fl>.5?13.:5.6),5.);pl+=1.2*smoothstep(4.,0.,length(u.xy))-.8*n3(u*.2);A(pl*.85,WHITE,-.08+(mod(u.x+u.y+40.,9.)<1.2?-.16:0.));
}
