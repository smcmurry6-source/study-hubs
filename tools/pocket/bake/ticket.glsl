// The Ticket Taker: a narrow striped booth, a cap, and a curtain that's nearly always shut. P[11]: how far the curtain's open. SLIME and BELLY are the booth's stripes, SPOT the curtain
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],z=clamp(P[11],0.,1.3);float k=clamp(p.y/110.,0.,1.2);p.x-=(P[7]*46.+1.1*sin(t))*k*k;p.y/=1.-sq*.24;p.xz/=1.+sq*.15+P[10];p.x-=w*sin(p.y*.12+t*4.)*2.4;
  for(float i=-1.;i<2.;i+=2.){vec3 f=vec3(i*13.,0,7.+i*2.);A(cone(p,vec3(i*13.,18,2),f+vec3(0,5,-2),5.4,4.6),INK,.12);A(max(ell(p-f-vec3(-2.6,3.6,3.),vec3(10.6,5.4,8.6)),-(p.y-.2)),INK,.2);A(ell(p-f-vec3(-5.,5.4,8.),vec3(4.,1.4,2.)),WHITE,.0);}
  vec3 q=p-vec3(0,15.+.8*sin(t),0);
  // the box: striped boards below, a counter, posts, and dark behind
  float lo=rbox(q-vec3(0,13.,0),vec3(27.,13.,19.),2.);A(lo,fract(q.x/13.6+.25)<.5?SLIME:BELLY,.04-.05*step(.44,abs(fract(q.x/6.8)-.5))+.08*(fbm(p*.06)-.5));A(rbox(q-vec3(0,1.6,0),vec3(28.6,1.9,20.6),1.),BRASS,.0);A(rbox(q-vec3(0,27.4,1.6),vec3(30.6,2.2,22.),1.4),WOOD,.18);
  float hole=rbox(q-vec3(0,46.,14.),vec3(21.,17.,20.),2.);float bx=max(rbox(q-vec3(0,46.,-1.),vec3(27.,19.,17.),2.),-hole);A(bx*.9,fract(q.x/13.6+.25)<.5?SLIME:BELLY,-.02);A(rbox(q-vec3(0,46.,-5.),vec3(21.,17.,1.4),.5),INK,-.05);
  // who's in there. You get the eyes, and if the curtain's back the rest: a moustache, and a mouth that never lies
  vec3 h=q-vec3(-1.,46.,7.);float hd=ell(h-vec3(0,-5.,-3.),vec3(17.,17.,10.));A(hd,SPOT,.18+.08*(fbm(h*.1)-.5));
  vec3 mq=h-vec3(-1.6,-9.6-mo*1.4,8.);float cav=ell(mq,vec3(7.+mo*2.,1.2+mo*5.4,6.));A(cav,MOUTH,-.2);for(float i=-1.;i<2.;i+=2.)A(cone(h,vec3(i*1.6-1.6,-5.,9.),vec3(i*(12.+1.*sin(t))-1.6,-3.+sin(t*1.3)*.6,8.),3.1,.8),INK,.18);
  vec2 lk=vec2(P[8],P[9]);float r0=R.x;eyeBall(h,vec3(-8.,4.4,6.6),7.,lk,P[3],-1.);eyeBall(h,vec3(7.,4.6,7.),7.6,lk,P[3],1.);
  // the curtain, on brass rings. Shut, it still leaves enough to see by
  float g=2.6+z*15.;for(float i=-1.;i<2.;i+=2.){float X=i*q.x;float gp=g*mix(.62,1.,smoothstep(30.,58.,q.y))+(abs(q.y-50.)<9.?(1.-z)*3.*(1.-pow((q.y-50.)/9.,2.)):0.);float tie=z*3.*smoothstep(46.,36.,q.y);float cu=max(max(gp-X-tie*-1.,X-22.),max(abs(q.z-17.-1.*sin(X*(.78+z*.9)+i))-1.7,abs(q.y-46.)-17.4));A(cu*.75,SPOT,.04+.2*sin(X*(.78+z*.9)+i)+(q.y<32.?.16:0.));}
  A(cylX(q-vec3(0,63.6,18.),1.4,23.),BRASS,.12);for(float i=-2.;i<3.;i++)A(torX(q-vec3(i*9.,63.4,18.),2.4,.7),BRASS,.2);
  // the awning, scalloped, in the same two colors
  {vec3 a=q-vec3(0,69.,3.);a.yz=rot(-.2)*a.yz;float s=fract(q.x/13.6+.25);float sc=length(vec2((fract(q.x/6.8)-.5)*6.8,min(0.,a.y+3.)));float aw=rbox(a,vec3(33.,3.4,24.),1.6);A(aw,s<.5?SLIME:BELLY,.12);A(max(max(abs(a.z-22.6)-1.5,abs(a.x)-33.),max(a.y,sc-3.7+max(0.,a.y+3.)*0.))*.8,s<.5?SLIME:BELLY,.04);}
  // the cap goes on the roof, there being nowhere else
  vec3 c=q-vec3(-4.,78.+.8*sin(t+.8),2.);c.xy=rot(.12+.04*sin(t+1.)-P[7]*.4)*c.xy;A(cylY(c,13.4,3.4)-.8,SPOT,-.02);A(cylY(c-vec3(0,6.4,-1.),16.4,2.4)-1.4,SPOT,.06);A(torY(c-vec3(0,-1.6,0),13.8,1.2),BRASS,.16);A(ell(c-vec3(-2.,-2.6,11.),vec3(11.6,1.5,8.)),INK,.16);A(cylZ(c-vec3(-1.,2.,14.),3.,1.),BRASS,.26);
  // two gloves: one for your ticket, one with the punch
  vec3 hl=vec3(-42.-P[5]*15.,33.+P[5]*17.+sin(t)*1.6,20.),hr=vec3(43.+P[6]*3.,34.+P[6]*30.+sin(t+1.7)*1.6,16.);A(cone(p,vec3(-27,45,4),hl,3.6,3.),INK,.16);A(cone(p,vec3(27,45,4),hr,3.6,3.),INK,.16);
  float gv=min(sph(p-hl,6.8),sph(p-hr,6.8));for(float i=-1.;i<2.;i++){gv=smin(gv,ell(p-hl+vec3(5.8,i*4.4,-2.),vec3(4.8,2.5,3.2)),1.8);gv=smin(gv,ell(p-hr-vec3(-5.4,i*4.2,2.),vec3(4.4,2.5,3.2)),1.8);}A(gv,WHITE,-.05);A(torX(p-hl-vec3(5.,0,-1.),4.6,1.4),WHITE,-.15);A(torX(p-hr+vec3(5.,0,1.)*-1.,4.6,1.4),WHITE,-.15);
  {vec3 u=p-hr-vec3(-7.,2.,5.);for(float i=-1.;i<2.;i+=2.){vec3 v=u;v.xy=rot(i*(.2+.12*max(0.,sin(t*2.))))*v.xy;A(cap(v,vec3(0,i*1.4,0),vec3(9.,i*2.6,0),1.3),STEEL,.05);A(rbox(v-vec3(-5.,i*1.6,0),vec3(5.,1.5,2.4),.8),STEEL,.18);}}
  {vec3 u=p-hl-vec3(-9.,4.,2.);u.xy=rot(.4+P[5]*.3)*u.xy;A(rbox(u,vec3(7.,4.4,.7),.3),PAPER,max(abs(u.x)-5.4,abs(u.y)-3.)>0.?-.1:abs(u.y)<.9&&abs(u.x)<3.6?-.45:.14);}
}
