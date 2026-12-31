// What the menu for going down is made of (src/boards/pocket/ui/tonight.js), in the operatory with everything else. CHART: the clipboard tonight's notes are on, and TRAY: the steel tray what goes along is in, both cut in nine
// (win.glsl FRAME has how). CLIP: what holds the notes. NOTE, PROBE and LAMP: tonight, how deep, and his headlamp, for their buttons. y 0 is the middle
void rb(vec3 p,vec3 a,vec3 b,float r,float m,float k){A(rbox(p-(a+b)*.5,(b-a)*.5,r),m,k);}
#ifdef CHART
void model(vec3 p){
  vec2 s=abs(p.xy);vec3 o=p-vec3(sign(p.x)*58.6,sign(p.y)*45.6,0);
  A(rbox(p,vec3(63.4,50.4,1.8),2.4),WOOD,-.12+.05*sin(p.y*1.45)+.05*sin(p.x*.483));
  A(rbox(p-vec3(1.,-1.,2.2),vec3(59.6,46.6,.6),.3),PAPER,-.06);A(rbox(p-vec3(-.4,.4,3.4),vec3(59.4,46.4,.7),.3),PAPER,.2);
  A(max(max(rbox(o-vec3(0,0,2.4),vec3(5.6,5.6,2.8),1.4),-(dot(o.xy,sign(p.xy))-.6)),-9.),BRASS,.06);A(sph(o-vec3(sign(p.xy)*2.6,5.),1.1),BRASS,.24);
}
#endif
#ifdef TRAY
void model(vec3 p){
  vec2 s=abs(p.xy);float in1=length(max(s-vec2(56.6,43.6),0.))+min(max(s.x-56.6,s.y-43.6),0.)-4.6;
  A(max(in1,abs(p.z+5.)-1.6),ASPH,-.62+.04*step(.5,fract(p.y*.25)));A(length(vec2(in1,p.z))-2.6,STEEL,.12);A(length(vec2(in1+3.2,p.z+2.2))-1.1,STEEL,-.14);
}
#endif
#ifdef CLIP
void model(vec3 p){
  A(max(rbox(p-vec3(0,-3,0),vec3(23,6.4,1.6),1.4),-9.),STEEL,.04);A(cylX(p-vec3(0,2.4,3),3.4,17.),STEEL,.14);for(float s=-1.;s<2.;s+=2.){A(torX(p-vec3(s*13.,2.4,3),3.8,1.),BRASS,.1);A(sph(p-vec3(s*18.6,-5.4,1.8),1.5),BRASS,.2);}
  {vec3 q=p-vec3(0,6.6,1);A(max(abs(length(q.xy*vec2(.62,1.))-5.)-1.3,abs(q.z)-1.3)*.7,STEEL,.1);}
}
#endif
#ifdef NOTE
void model(vec3 p){
  p.xy=rot(.12)*p.xy;rb(p,vec3(-9.6,-12.5,-1),vec3(9.6,11.5,1),1.4,WOOD,-.02);rb(p,vec3(-7.8,-10.6,1),vec3(7.8,8.6,2),.3,PAPER,.2);rb(p,vec3(-4.6,8,1),vec3(4.6,12.6,4),1.2,STEEL,.12);A(cylX(p-vec3(0,12,2),1.6,3.),BRASS,.14);
  for(float i=0.;i<4.;i++)rb(p,vec3(-5.6,4.6-i*3.6,1.6),vec3(i==0.?1.:i==3.?0.:5.6,6.-i*3.6,2.4),.2,i==0.?CORAL:INK,i==0.?.1:.34);
}
#endif
#ifdef PROBE
// a periodontal probe, banded, and it's the bands that say how deep
void model(vec3 p){
  p.xy=rot(-.5)*p.xy;A(cone(p,vec3(0,13,0),vec3(0,0,0),2.7,2.7),STEEL,.06+.12*step(.5,fract(p.y*.4)));A(cylY(p-vec3(0,7,0),3.1,3.4),TEAL,.12);A(sph(p-vec3(0,13,0),2.7),STEEL,.16);A(cone(p,vec3(0,0,0),vec3(0,-3.4,0),2.6,1.3),STEEL,.16);
  float t=mod(-p.y-3.4,5.);A(cone(p,vec3(0,-3.4,0),vec3(-3.4,-14.6,0),1.35,.9),t<2.5?SNOW:INK,t<2.5?.2:.06);
}
#endif
#ifdef LAMP
void model(vec3 p){
  {vec3 q=p-vec3(0,-1,-3);A(max(abs(length(q.xz*vec2(1.,1.3))-15.)-1.,abs(q.y+.02*q.x*q.x)-2.6)*.7,LEATHER,.06);}
  A(cylZ(p-vec3(0,0,10),7.8,2.6)-.5,BRASS,.04);A(torZ(p-vec3(0,0,13),7.2,1.5),BRASS,.16);A(ell(p-vec3(0,0,12.6),vec3(6.2,6.2,2.6)),AMBERG,.42,.9);A(sph(p-vec3(-2.2,2.4,14.6),1.5),SNOW,.6,.8);A(cylY(p-vec3(0,9,10),1.4,1.8),BRASS,.12);
}
#endif
