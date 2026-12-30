/* the lanterns on the lamp's own page (src/boards/pocket/ui/stage.js): one for each place, hung by its ring. The glass is left as GLASS: lamps.py puts the place in it. P[0] 1: chained up, for a place that isn't open */
void model(vec3 p){
  A(torZ(p-vec3(0,43,0),4.6,1.5),BRASS,.15);A(cylY(p-vec3(0,37,0),3.,2.),BRASS);
  A(cylY(p-vec3(0,33.6,0),7.6,1.6)-.5,BRASS,.12);for(float i=0.;i<8.;i++){float a=i*.785+.2;A(cap(p,vec3(cos(a)*6.4,28.,sin(a)*6.4),vec3(cos(a)*6.4,33.,sin(a)*6.4),.9),WOODD);}A(cylY(p-vec3(0,30.6,0),5.,2.6),AMBERG,.2,.5);
  float an=atan(p.z,p.x),rib=abs(mod(an+.26,.5236)-.2618)*length(p.xz);
  A(max(cone(p,vec3(0,19.4,0),vec3(0,28.4,0),25.,8.4),18.8-p.y)*.8,CORAL,(rib<.9?-.3:.04)+.12*smoothstep(19.,28.,p.y));A(torY(p-vec3(0,19.4,0),24.4,1.5),BRASS,.12);for(float i=0.;i<12.;i++){float a=i*.5236;A(sph(p-vec3(cos(a)*24.6,17.6,sin(a)*24.6),1.5),BRASS,.2);}
  A(cylY(p-vec3(0,0,0),18.6,18.),GLASS,.1);
  for(float i=0.;i<6.;i++){float a=i*1.0472;A(cap(p,vec3(cos(a)*20.8,-17.,sin(a)*20.8),vec3(cos(a)*20.8,18.,sin(a)*20.8),1.35),BRASS,.06);A(sph(p-vec3(cos(a)*20.8,-15.5,sin(a)*20.8),2.2),BRASS,.1);}
  A(cylY(p-vec3(0,-19.4,0),23.6,1.4)-.7,BRASS,.1);A(cylY(p-vec3(0,-23.6,0),18.4,2.4)-.6,CORAL,mod(an,.5236)<.05?-.3:-.02);A(cylY(p-vec3(0,-27.6,0),21.4,1.)-.6,BRASS,.05);
  A(cap(p,vec3(20.,-23.6,8.),vec3(26.,-23.6,10.),1.1),BRASS,.1);A(torX(p-vec3(27.,-23.6,10.3),2.6,1.1),BRASS,.25);
  if(P[0]>.5){for(float i=0.;i<17.;i++){float t=i/16.,a=mix(-.35,3.45,t);vec3 q=p-vec3(cos(a)*24.,mix(12.,-13.,t),sin(a)*24.);q.xz=rot(-a)*q.xz;A((mod(i,2.)<1.?torX(q,2.6,.95):torY(q,2.4,.95)),STEEL,.12);}vec3 k=p-vec3(0,-3,26);A(rbox(k,vec3(6.4,5.6,2.6),1.2),BRASS,.12);A(max(torZ(k-vec3(0,6,0),4.2,1.3),-k.y+5.),STEEL,.25);A(cylZ(k-vec3(0,.6,2.6),1.5,.8),INK);A(box(k-vec3(0,-1.6,2.6),vec3(.8,1.8,.8)),INK);}
}
