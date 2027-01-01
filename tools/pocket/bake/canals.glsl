// The Canals: a city with its feet in the water, by moonlight. Baked in WALLB (stone), GLASS (water) and BRICK (its walls): the place swaps those for its sore or its healed colors
float quayH(vec2 q){return 1.4*sin(q.x*.019+2.)+.8*sin(q.x*.053);}
float wave(vec2 q){return .8*sin(q.x*.11+q.y*.3)+.6*sin(q.x*.27-q.y*.17+2.);}
float ripple(vec2 q){return .16*step(.72,sin(q.x*.16+2.6*sin(q.y*.13))*sin(q.y*.52+q.x*.03));}
// what stone does: blocks, w by h, with the joints between them
float blocks(vec2 q,float w,float h,float s,out float mor){float row=floor(q.y/h);float x=q.x+mod(row,2.)*w*.5+3.*h11(row+s);vec2 f=vec2(mod(x,w),mod(q.y,h));mor=step(f.x,1.3)+step(f.y,1.2);mor=min(mor,1.);return h21(vec2(floor(x/w),row+s))-.5;}
// a mooring pole, striped like a stick of candy, with a gold knob
void pole(vec3 p,float h,float c){if(length(vec2(p.x,p.z))>14.){A(length(p.xz)-10.,WOOD);return;}p.x-=p.y*.03*sin(c*7.);float d=max(length(p.xz)-3.2,max(p.y-h,-p.y-60.));A(d,mod(p.y+atan(p.z,p.x)*2.6+60.,16.)<8.?WHITE:c<.5?CORAL:TEAL,-.02);A(cylY(p-vec3(0,h,0),4.2,1.4),BRASS);A(sph(p-vec3(0,h+4.6,0),3.8),BRASS,.12);}
void lit(vec3 p){A(cone(p,vec3(0,5,0),vec3(0,8,0),4.6,1.),BRASS,-.05);A(cylY(p,3.2,4.2),AMBERG,.4,1.);for(float i=0.;i<4.;i++){vec2 c=vec2(cos(i*1.571+.4),sin(i*1.571+.4))*3.6;A(cap(p,vec3(c.x,-4,c.y),vec3(c.x,4,c.y),.6),INK,.2);}A(cylY(p-vec3(0,-4.8,0),3.8,.8),BRASS);}
// a window with a point to it, and a sill. on: whether anybody's home
void pane(vec3 p,float w,float h,float on){if(length(p)>h+w+12.){A(length(p)-h-w-6.,WALLB);return;}vec2 q=vec2(abs(p.x),p.y);float a=max(length(vec2(q.x+w*.55,max(q.y-h*.3,0.)))-w*1.55,-(q.y+h));A(max(a,abs(p.z)-1.),on>.5?AMBERG:INK,on>.5?.12+.3*n3(vec3(p.xy*.3,4.)):.12,on);A(max(abs(a-1.2)-1.5,abs(p.z-.8)-2.),WALLB,.24);A(max(a,min(abs(p.x)-.7,abs(p.y+h*.1)-.7)+max(0.,abs(p.z-1.)-1.)),WOODD);A(rbox(p-vec3(0,-h-1.4,2.),vec3(w+3.4,1.5,2.8),.5),WALLB,.2);}
void gond(vec3 p,float lan){ // a gondola, moored, with the iron comb on its nose
  if(length(p*vec3(.4,1.,1.))>30.){A(length(p*vec3(.4,1,1))-26.,INK);return;}
  float u=p.x/50.,sh=11.*u*u*u*u+5.*u*u,w=9.4*sqrt(max(0.,1.-u*u))+.4;vec3 q=p-vec3(0,sh,0);float d=max(length(vec2(q.z/w*9.,max(-q.y,0.)*1.05))-9.,q.y);d=max(d,abs(p.x)-49.6);d=max(d,-max(length(vec2(q.z,max(-q.y,0.)))-w+2.4,-6.-q.y));A(d*.5,INK,.24+(q.y>-1.6?.16:0.)+(abs(q.y+4.)<.6?.24:0.));
  A(max(max(abs(q.z)-w-.6,-abs(q.z)+w-1.),abs(q.y)-.9)*.6,BRASS,-.1);for(float i=-1.;i<2.;i+=2.){vec3 e=p-vec3(i*49.,14.5,0);A(cone(e,vec3(-i*4.,-4,0),vec3(i*3.4,9.,0),2.4,1.6),i<0.?STEEL:INK,.15);if(i<0.){A(max(torZ(e-vec3(-2.,11.,0),4.,1.4),-(e.y-8.)),STEEL,.2);for(float j=0.;j<4.;j++)A(cap(e,vec3(-1.4,1.+j*2.2,0),vec3(-6.6,1.6+j*2.2,0),.7),STEEL,.2);}}
  A(rbox(p-vec3(4,2.4,0),vec3(9.,1.6,6.6),1.2),CORAL,.0);A(rbox(p-vec3(14.6,8.,0),vec3(1.8,7.,6.6),1.4),CORAL,.08);if(lan>.5){A(cap(p,vec3(-34,4,0),vec3(-34,16,0),.8),BRASS);lit(p-vec3(-34,20,0));}A(cap(p,vec3(-22,3,6),vec3(38,9,9),1.),WOOD,.12);A(ell(p-vec3(40,9.3,9.2),vec3(8.,1.,2.6)),WOOD,.18);}
// a tall narrow house that has stood in the water long enough to lean on its neighbor
void house(vec3 p,float s,float w,float h,float lean,float mat){
  p.x-=lean*p.y;vec3 c=p-vec3(0,h*.5-8.,0);float bd=box(c,vec3(w+14.,h*.5+26.,w*.7+18.));if(bd>18.){A(bd-4.,BRICK);return;}
  float dp=w*.7;float mor;float bk=blocks(vec2(abs(p.z)>dp-2.?p.x:p.z,p.y+80.),9.,5.,s,mor);float d=rbox(c,vec3(w,h*.5+8.,dp),1.6);float pl=fbm(vec3(p.xy*.035,s));bool bare=pl<.42||p.y<9.+6.*n3(vec3(p.x*.1,s,2.));
  A((d+(bare?1.1:0.))*.85,BRICK,(bare?.0+.2*bk-mor*.24:.17+.12*(fbm(p*.12+s)-.5))+mat-smoothstep(16.,-4.,p.y)*.16);
  // moss as high as the water comes, a cornice, a row of teeth under it, and a roof of round tiles
  float ml=5.+4.*n3(vec3(p.x*.14,s,p.z*.1));A(max(d-1.1,abs(p.y+2.)-ml)*.7,MOSS,.24*(n3(p*.5)-.5)-.12);A(rbox(p-vec3(0,h,0),vec3(w+3.6,2.6,dp+3.6),.8),WALLB,.16);A(max(rbox(p-vec3(0,h-4.4,0),vec3(w+2.2,2.2,dp+2.2),.4),abs(mod(p.x+40.,6.)-3.)-1.7),WALLB,.2);
  vec3 r=p-vec3(0,h+2.,0);float rf=max(r.y+abs(r.z)*.62-dp*.7,max(abs(r.x)-w-4.,-r.y));A((rf-1.1*abs(sin(r.x*.7)))*.6,CORAL,-.16+.1*(h11(floor(r.x/4.5)+s)-.5)+(mod(r.z+90.,6.)<1.?-.14:0.));
  vec3 ch=p-vec3(w*.5,h+dp*.6,-2.);A(cone(ch,vec3(0,-6,0),vec3(0,13,0),3.6,3.2),BRICK,.05);A(cone(ch,vec3(0,12,0),vec3(0,20,0),3.4,7.),BRICK,.12);}
void wdoor(vec3 p,float c){float a=max(length(vec2(p.x,max(p.y-13.,0.)))-8.,-p.y-5.);A(max(a,abs(p.z)-1.3),c<.5?TEAL:CORAL,(mod(p.x+20.,4.)<.8?-.3:0.)-.05);A(max(abs(a-1.4)-1.6,abs(p.z-1.)-2.2),WALLB,.24);for(float i=0.;i<3.;i++)A(rbox(p-vec3(0,-1.6-i*3.,4.+i*3.),vec3(11.,1.6,3.6),.5),WALLB,.14-i*.1);A(sph(p-vec3(4.6,7,2),1.2),BRASS,.2);}
void balcony(vec3 p,float w){A(rbox(p,vec3(w,1.4,5.4),.5),WALLB,.2);A(rbox(p-vec3(0,8.4,4.6),vec3(w,1.,1.),.4),WALLB,.24);float x=mod(p.x+90.,4.2)-2.1;A(max(length(vec2(x,p.z-4.6))-1.+.4*sin(p.y*.8),max(abs(p.x)-w,abs(p.y-4.4)-4.2)),WALLB,.2);for(float i=-1.;i<2.;i++){vec3 f=p-vec3(i*w*.6,3.,7.4);A(rbox(f,vec3(w*.2,1.8,1.8),.6),CORAL,-.1);A(ell(f-vec3(0,2.6,0),vec3(w*.24,2.8,2.8))-.8*n3(f*1.1),i==0.?LEAF:MOSS,.1);}}
#ifdef GROUND
void model(vec3 p){
  float y=quayH(p.xz);float mor;float bk=blocks(vec2(p.x,p.z+90.),21.,12.5,1.,mor);float edge=p.z-57.;float top=p.y-y-.5*bk+mor*.9;float back=-p.z-27.-1.5*sin(p.x*.05);
  // the quay: worn flags, a curb along the edge, and somebody's puddles
  float g=max(max(top,edge),max(back,-p.y-90.));float wet=n3(vec3(p.xz*vec2(.035,.09),7.));
  if(p.y>y-3.){if(wet>.72&&mor<.5)A(g*.8,GLASS,.02+.2*step(.8,sin(p.x*.4)*sin(p.z*.7)));else A(g*.8,WALLB,.03+.2*bk-mor*.26+.12*(fbm(p*.12)-.5)-smoothstep(4.,-2.,abs(p.z-15.)-13.)*-.05);}
  else{float m2;float b2=blocks(vec2(p.x,p.y+99.),26.,11.,5.,m2);float my=-24.-5.*n3(vec3(p.x*.07,1,1));if(p.y<my)A((g+m2*.9)*.8,MOSS,-.2+.24*(n3(p*.4)-.5)-m2*.1);else A((g+m2*.9)*.8,WALLB,-.1+.2*b2-m2*.24+.1*(fbm(p*.1)-.5));}
  float xb=mod(p.x+400.,38.)-19.;A(rbox(vec3(xb,p.y-y-.6,p.z-56.),vec3(18.2,2.4,4.6),.9)*.85,WALLB,.18+.1*(h11(floor((p.x+400.)/38.))-.5));A(rbox(vec3(xb,p.y-y-.2,p.z+27.),vec3(18.2,1.8,3.4),.9)*.85,WALLB,.08);
  // the water in front, cut open: the light goes a little way down, and there are windows with the lamps still on
  float wy=-34.+wave(p.xz);float wf=max(p.y-wy,p.z-68.-1.2*sin(p.x*.09));wf=max(wf,-p.y-130.);float dep=clamp((wy-p.y)/44.,0.,1.);float cz=abs(p.z-68.);
  if(p.y>wy-1.6)A(wf*.75,GLASS,.14+ripple(p.xz)+(p.z>65.5?.3:0.),.12);else{float w0=0.;float k=floor((p.x+400.)/74.);float s=h11(k+4.);vec2 u=vec2(p.x-((k+.5)*74.-400.)-14.*(s-.5)+.7*sin(p.y*.45),p.y+60.);float wn=max(length(vec2(abs(u.x)+3.,max(u.y-1.,0.)))-9.6,-(u.y+9.));float roof=u.y-16.+abs(u.x)*.5;bool on=s>.3;
    if(on&&wn<0.)A(wf*.8,AMBERG,-.1+.2*n3(vec3(u*.3,1.))-(min(abs(u.x),abs(u.y-1.))<.7?.4:0.),.85);else A(wf*.8,GLASS,-.06-dep*.2+(on?.22*exp(-max(wn,0.)*.14):0.)+(on&&abs(max(roof,abs(u.x)-24.))<1.2?-.12:0.)+(on&&max(roof,abs(u.x)-24.)<0.?-.07:0.)+.1*step(.8,sin(p.x*.05+p.y*.09+2.*sin(p.y*.05)))*(1.-dep),.06+.1*(1.-dep));}
  // striped poles in the water, a ring to tie up to, and a drain with something to say
  pole(p-vec3(-172,-10,72),38.,0.);pole(p-vec3(-186,-10,75),27.,1.);pole(p-vec3(168,-10,72),34.,1.);pole(p-vec3(252,-10,73),40.,0.);pole(p-vec3(-300,-10,72),36.,1.);pole(p-vec3(312,-10,74),28.,1.);
  for(float i=0.;i<3.;i++){vec3 q=p-vec3(-116.+i*118.,-13,60.);A(torZ(q-vec3(0,-3,1.4),4.4,1.),STEEL,.1);A(sph(q-vec3(0,1.6,0),2.),STEEL);}
  for(float i=0.;i<2.;i++){vec3 q=p-vec3(-232.+i*436.,-17,57.4);float a=max(length(vec2(q.x,max(q.y,0.)))-12.,-q.y-14.);A(max(a,abs(q.z)-1.2),INK,-.2);A(max(abs(a-1.6)-1.9,abs(q.z-.6)-2.2),WALLB,.2);A(max(abs(q.x-1.)-3.,max(q.y+2.+.5*sin(q.x),abs(q.z-1.4)-1.4)),GLASS,.24,.15);}
  // steps down to the water, for anyone who comes by boat
  for(float i=0.;i<4.;i++)A(rbox(p-vec3(128,-6.-i*8.,58.+i*3.4),vec3(16.,4.2,5.),.8),WALLB,.12-i*.05);
  // iron bollards, a crate, a coil of rope, two pots
  for(float i=0.;i<6.;i++){float x=-254.+i*98.;vec3 q=p-vec3(x,quayH(vec2(x,-22)),-22);if(length(q)<24.){A(cone(q,vec3(0,0,0),vec3(0,9,0),3.4,2.6),INK,.25);A(ell(q-vec3(0,10.6,0),vec3(4.8,3.,4.8)),INK,.32);}}
  vec3 cr=p-vec3(-214,quayH(vec2(-214,-12)),-12);if(length(cr)<44.){cr.xz=rot(.3)*cr.xz;A(rbox(cr-vec3(0,9,0),vec3(11,9,9),.6),WOOD,(abs(abs(cr.y-9.)-7.4)<1.?.12:0.)+(mod(cr.x+30.,6.)<.8?-.26:0.));A(rbox(cr-vec3(19,6,3),vec3(7,6,6),.6),WOODD,(abs(abs(cr.y-6.)-4.6)<.8?.14:.02));A(torY(cr-vec3(-1,19.4,0),5.4,1.7),ROPE,.1*sin(atan(cr.z,cr.x)*14.));A(torY(cr-vec3(-1,22.,0),4.6,1.6),ROPE,.1*sin(atan(cr.z,cr.x)*14.));}
  for(float i=0.;i<2.;i++){vec3 q=p-vec3(196.+i*22.,quayH(vec2(200,-14)),-14.+i*5.);if(length(q)<34.){A(max(cone(q,vec3(0,1,0),vec3(0,11,0),4.4,6.6),q.y-11.),CORAL,-.12);A((ell(q-vec3(0,18.,0),vec3(8.4,9.,8.4))-2.4*n3(q*.5))*.7,LEAF,-.05+.26*(n3(q*.8)-.5));for(float j=0.;j<5.;j++)A(sph(q-vec3(cos(j*1.9)*7.,17.+4.*sin(j*2.7),6.+sin(j*1.9)*3.),1.6),PINK,.12);}}
  // two signs on one post. They say the same thing
  vec3 s=p-vec3(-74,quayH(vec2(-74,-8)),-6);if(length(s-vec3(0,20,0))<48.){A(cap(s,vec3(0,-2,0),vec3(0,41,0),1.7),INK,.3);A(sph(s-vec3(0,43.6,0),2.8),BRASS,.1);for(float i=-1.;i<2.;i+=2.){vec3 b=s-vec3(i*7.,25.+i*5.6,2.6);b.xy=rot(-i*.06)*b.xy;float a=max(box(b,vec3(15.,4.4,1.2)),(i*b.x-10.6+abs(b.y)*1.1)*.7);A(a,TEAL,(a>-1.1?.3:0.)-.05);A(max(max(abs(b.y)-.8,abs(b.x+i*2.)-7.),abs(b.z-1.3)-.4),WHITE,.1);A(max(abs(b.y)*1.+i*(b.x)-8.4,max(-(i*b.x-4.8),abs(b.z-1.3)-.4)),WHITE,.1);}}
}
#endif
#ifdef VILLAGE
void model(vec3 p){
  float wy=-7.+wave(p.xz*1.2);A(max(max(p.y-wy,p.z+22.),-p.z-170.)*.8,GLASS,-.02+ripple(p.xz)+.1*smoothstep(-60.,-30.,p.z),.1);
  // the houses, one leaning on the next, each with its own idea of a window
  vec3 a=p-vec3(-312,0,-96);if(length(a-vec3(0,56,0))<120.){house(a,2.,34.,96.,.0,-.03);wdoor(a-vec3(-14,3,25),0.);pane(a-vec3(14,22,25),5.,8.,1.);pane(a-vec3(-15,56,25),5.,8.,0.);pane(a-vec3(15,56,25),5.,8.,1.);pane(a-vec3(0,82,25),4.4,6.,1.);}
  vec3 b=p-vec3(-240,0,-92);if(length(b-vec3(0,64,0))<130.){house(b,5.,30.,122.,.02,.05);wdoor(b-vec3(0,3,22),1.);vec3 q=b;q.x-=.02*q.y;for(float i=-1.;i<2.;i++)pane(q-vec3(i*15.,50,22),4.4,9.,i==0.?0.:1.);balcony(q-vec3(0,38,27),25.);pane(q-vec3(-14,90,22),4.6,7.,1.);pane(q-vec3(14,90,22),4.6,7.,0.);}
  vec3 c=p-vec3(-172,0,-98);if(length(c-vec3(0,50,0))<116.){house(c,9.,32.,84.,-.015,-.06);wdoor(c-vec3(13,3,23),0.);pane(c-vec3(-13,22,23),5.,8.,1.);pane(c-vec3(-14,55,23),5.4,9.,1.);pane(c-vec3(14,55,23),5.4,9.,1.);
    // a striped awning over the water, and a table nobody has sat at
    vec3 v=c-vec3(-12,38,31);v.yz=rot(-.5)*v.yz;A(rbox(v,vec3(15,1.,8.),.7),mod(floor(v.x/5.+20.),2.)<1.?CORAL:CREAM,.06);}
  // the bell tower. It was straight when they built it
  vec3 t=p-vec3(-106,0,-122);if(length(t-vec3(8,90,0))<140.){t.x-=t.y*.085;float mor;float bk=blocks(vec2(t.x+(abs(t.z)>14.?0.:t.z),t.y+40.),8.,5.,3.,mor);A(rbox(t-vec3(0,58,0),vec3(15,66,15),1.)*.85,BRICK,.05+.2*bk-mor*.2);for(float i=0.;i<4.;i++)A(rbox(t-vec3(0,20.+i*30.,0),vec3(16.4,1.6,16.4),.5),WALLB,.18);A(rbox(t-vec3(0,132,0),vec3(16,9,16),.6),WALLB,.12);A(max(max(length(vec2(t.x,max(t.y-133.,0.)))-8.,-(t.y-124.)),abs(t.z-16.)-1.),INK,-.1);A(max(ell(t-vec3(0,132,14),vec3(5.,6.,4.)),-(t.y-128.)),BRASS,.05);A(cone(t,vec3(0,140,0),vec3(0,171,0),18.5,.6)*.8,TEAL,.02+(mod(atan(t.z,t.x)*2.4,1.)<.12?-.2:0.));A(sph(t-vec3(0,173,0),2.4),BRASS,.2);for(float i=0.;i<3.;i++)pane(t-vec3(0,38.+i*30.,15.4),3.,5.,i==1.?1.:0.);}
  // the bridge, up and over, with a lamp at the top of it
  vec3 g=p-vec3(24,0,-62);if(length(g*vec3(.5,1,1)-vec3(0,14,0))<70.){float hy=34.-g.x*g.x*.0068;float mor;float bk=blocks(vec2(g.x+60.,g.y+60.-hy),13.,7.,8.,mor);float w=max(max(g.y-hy,abs(g.z)-11.),abs(g.x)-72.);w=max(w,-g.y-14.);w=max(w,-(length(vec2(g.x*.78,g.y+6.))-27.));A((w+mor*.6)*.7,WALLB,.05+.2*bk-mor*.24);float ar=length(vec2(g.x*.78,g.y+6.))-27.;A(max(abs(ar-2.2)-2.4,max(abs(g.z)-12.2,-g.y-8.))*.75,WALLB,.22+(mod(atan(g.x*.78,g.y+6.)*7.,1.)<.12?-.3:0.));
    A(max(abs(g.y-hy-1.)-1.8,max(abs(g.z)-12.8,abs(g.x)-72.))*.7,WALLB,.26);float x=mod(g.x+90.,6.)-3.;A(max(length(vec2(x,abs(g.z)-10.8))-1.2,max(abs(g.y-hy-6.)-4.4,abs(g.x)-68.))*.7,WALLB,.2);A(max(abs(g.y-hy-11.)-1.4,max(abs(abs(g.z)-10.8)-1.9,abs(g.x)-70.))*.7,WALLB,.28);
    for(float i=-1.;i<2.;i+=2.){vec3 q=g-vec3(i*6.,45.,10.8);if(i>0.)continue;A(cap(q,vec3(6,-1,0),vec3(6,18,0),1.3),INK,.3);lit(q-vec3(6,24,0));}}
  vec3 d=p-vec3(118,0,-104);if(length(d-vec3(0,62,0))<130.){house(d,13.,33.,116.,-.02,.02);vec3 q=d;q.x+=.02*q.y;wdoor(q-vec3(-15,3,24),1.);pane(q-vec3(13,20,24),5.,8.,0.);for(float i=0.;i<2.;i++){pane(q-vec3(-13,54.+i*32.,24),5.,8.,i);pane(q-vec3(13,54.+i*32.,24),5.,8.,1.);}balcony(q-vec3(13,42,28),12.);}
  // the one with the dome, where the water goes in by the front door
  vec3 e=p-vec3(196,0,-112);if(length(e-vec3(0,64,0))<140.){house(e,17.,38.,78.,.0,.08);A(cylY(e-vec3(0,88,0),22.,9.),WALLB,.14);float an=atan(e.z,e.x);A(max(ell(e-vec3(0,96,0),vec3(26,30,26)),-(e.y-96.))*.85,TEAL,.02+(abs(fract(an*1.6)-.5)>.42?-.16:0.));A(cylY(e-vec3(0,128,0),4.,5.),WALLB,.2);A(cone(e,vec3(0,133,0),vec3(0,146,0),4.4,.5),TEAL,.1);A(sph(e-vec3(0,148,0),2.2),BRASS,.2);
    vec2 u=vec2(abs(e.x),e.y);float ar=max(length(vec2(u.x,max(u.y-16.,0.)))-12.,-u.y-10.);A(max(ar,abs(e.z-27.)-1.2),AMBERG,-.14-.01*u.y,.8);A(max(abs(ar-2.)-2.2,abs(e.z-27.6)-2.4),WALLB,.26);for(float i=-1.;i<2.;i+=2.)pane(e-vec3(i*25.,34,27),4.4,8.,1.);A(torZ(e-vec3(0,55,27.6),8.,2.),WALLB,.24);A(max(length(e.xy-vec2(0,55))-7.,abs(e.z-27.4)-.8),AMBERG,.1,1.);}
  vec3 f=p-vec3(278,0,-94);if(length(f-vec3(0,60,0))<130.){house(f,21.,31.,110.,.018,-.02);vec3 q=f;q.x-=.018*q.y;wdoor(q-vec3(10,3,22),0.);pane(q-vec3(-14,22,22),4.6,8.,1.);for(float i=-1.;i<2.;i++)pane(q-vec3(i*15.,58,22),4.4,8.,i==1.?0.:1.);pane(q-vec3(0,88,22),4.6,7.,1.);}
  vec3 k=p-vec3(344,0,-100);if(length(k-vec3(0,50,0))<120.)house(k,25.,30.,88.,.0,.06);
  // poles by the doors, and a boat tied up under somebody's window
  pole(p-vec3(-262,-8,-46),30.,0.);pole(p-vec3(-216,-8,-48),26.,0.);pole(p-vec3(-136,-8,-44),28.,1.);pole(p-vec3(92,-8,-52),30.,1.);pole(p-vec3(168,-8,-48),34.,0.);pole(p-vec3(224,-8,-48),34.,0.);pole(p-vec3(306,-8,-46),28.,1.);
  vec3 bo=p-vec3(-186,-6,-54);if(length(bo)<60.){bo.xz=rot(.1)*bo.xz;float u=bo.x/26.;float w=8.*sqrt(max(0.,1.-u*u));vec3 q=bo-vec3(0,4.*u*u,0);A(max(max(length(vec2(q.z/max(w,.5)*8.,max(-q.y+3.,0.)))-8.,q.y-4.),abs(bo.x)-25.6)*.5,TEAL,.05+(q.y>2.4?.2:0.));A(rbox(bo-vec3(2,5,0),vec3(3,.8,6),.4),WOOD);}
}
#endif
#ifdef FAR
void model(vec3 p){ // more of it, as far as you can see: towers and domes, and none of them quite straight
  A(p.y-2.-1.2*sin(p.x*.05),GLASS,-.1+.14*step(.8,sin(p.x*.11+2.*sin(p.z*.06))*sin(p.z*.21)));float g0=floor(p.x/46.);
  for(float i=-1.;i<2.;i++){float k=g0+i,s=h11(k+3.),s2=h11(k+11.);vec3 q=p-vec3((k+.5)*46.+12.*(s-.5),0,-20.-60.*s2);q.x-=q.y*.06*(s2-.5)*2.;float H=46.+56.*s,w=15.+6.*s2;float d=rbox(q-vec3(0,H*.5,0),vec3(w,H*.5,13),1.);A(d*.85,BRICK,-.12+.1*(fbm(p*.05)-.5));
    if(s2<.34){A(max(ell(q-vec3(0,H,0),vec3(w+3.,w+8.,w)),-(q.y-H))*.8,TEAL,-.1+(abs(fract(atan(q.z,q.x)*1.6)-.5)>.42?-.12:0.));A(cone(q,vec3(0,H+w+6.,0),vec3(0,H+w+20.,0),2.6,.4),TEAL,0.);}
    else if(s2<.62){vec3 t=q-vec3(3,0,-8);A(rbox(t-vec3(0,H*.5+34.,0),vec3(8,H*.5+34.,8),.8)*.85,BRICK,-.06);A(cone(t,vec3(0,H+66.,0),vec3(0,H+92.,0),11.,.5)*.8,TEAL,-.05);A(rbox(t-vec3(0,H+60.,0),vec3(9,2,9),.4),WALLB);}
    else A(max((q.y-H)+abs(q.x)*.6-w*.62,max(abs(q.z)-15.,-(q.y-H)))*.75,CORAL,-.26);
    for(float j=0.;j<3.;j++)for(float l=-1.;l<2.;l+=2.){if(h21(vec2(k*7.+l,j))<.5)continue;vec3 u=q-vec3(l*w*.45,18.+j*22.,13.);if(u.y+18.+j*22.>H+4.)continue;A(max(length(vec2(abs(u.x)+1.,max(u.y-2.,0.)))-3.4,max(-u.y-4.,abs(u.z)-1.)),AMBERG,.0,.55);}}
}
#endif
#ifdef CEIL
void model(vec3 p){ // the arches you look out from under. Ivy, and drips
  float c=floor((p.x+95.)/190.),x=p.x-c*190.;float ar=length(vec2(x*.72,max(p.y+46.,0.)))-62.;float m=max(max(-ar,abs(p.z)-15.),-p.y-56.);float mor;float a=atan(x*.72,p.y+46.);float bk=blocks(vec2(p.x,p.y+90.),24.,12.,7.,mor);float ring=max(max(abs(ar-5.)-5.4,abs(p.z)-18.),-p.y-56.);A((m+mor*.8)*.7,WALLB,-.14+.18*bk-mor*.2);A(ring*.72,WALLB,.02+.14*(h11(floor(a*6.+30.)+c*9.)-.5)+(fract(a*6.+30.)<.1?-.26:0.));
  // what each one stands on doesn't go all the way down: a corbel, and a lantern under it
  float xc=x-sign(x)*95.;A(rbox(vec3(xc,p.y+57.,p.z),vec3(14.,3.4,19.),1.)*.8,WALLB,.14);A(max(cone(vec3(xc,p.y,p.z),vec3(0,-80,0),vec3(0,-58,0),3.,11.5),-p.y-80.)*.8,WALLB,.04);A(cap(vec3(xc,p.y,p.z),vec3(0,-78,0),vec3(0,-86,0),.8),INK,.2);lit(vec3(xc,p.y+97.,p.z));
A(rbox(vec3(x,p.y-19.,p.z-12.),vec3(9.,13.,9.),1.6)*.8,WALLB,.12);
  float k0=floor(p.x/13.);for(float i=-1.;i<2.;i++){float k=k0+i,s=h11(k+11.);if(s<.3)continue;float xx=(k+.5)*13.+5.*(s-.5),lx=xx-floor((xx+95.)/190.)*190.;float yy=-46.+sqrt(max(0.,57.*57.-lx*lx*.52));if(abs(lx)>78.)yy=-22.;float L=8.+34.*s*h11(k+2.);vec3 q=p-vec3(xx+1.6*sin(p.y*.2+k),yy,17.);A((cap(q,vec3(0,6,0),vec3(0,-L,0),1.)-1.7*max(0.,sin(q.y*1.1+k))*smoothstep(-L-2.,-L+8.,q.y))*.6,MOSS,.02+.2*(h31(floor(p*.5))-.5));}
}
#endif
#ifdef FORE
void model(vec3 p){ // soft shapes close to the lens: poles, a coil, the nose of a boat
  pole((p-vec3(-256,-40,0))/1.7,34.,0.);pole((p-vec3(-222,-48,6))/1.5,26.,1.);pole((p-vec3(276,-44,0))/1.8,32.,1.);R.x*=1.4;
  vec3 e=(p-vec3(214,-18,4))/1.9;A(max(torZ(e-vec3(0,10.,0),8.,2.2),-(e.y-4.))*1.4,STEEL,-.1);A(cone(e,vec3(16,-14,0),vec3(6,6,0),4.,2.6)*1.4,INK,.1);for(float j=0.;j<3.;j++)A(cap(e,vec3(6.,-2.+j*4.,0),vec3(-3.,-1.+j*4.,0),1.2)*1.4,STEEL,-.1);
  float y=3.*sin(p.x*.05)+smoothstep(150.,340.,abs(p.x))*18.-46.;A(max(p.y-y,abs(p.z)-20.)*.7,GLASS,-.05+.2*step(.7,sin(p.x*.13)*sin(p.z*.3+p.x*.02)),.08);}
#endif
#ifdef GARLAND
// washing, on a line across the water: P[0] is the wind in it
void model(vec3 p){float x=p.x/92.,sag=-18.*(1.-x*x);if(abs(p.y-sag+6.)>26.){A(abs(p.y-sag+6.)-22.,ROPE);return;}
  A(max(length(vec2(p.y-sag,p.z))-.8,abs(p.x)-92.),ROPE,.1);float c=floor(p.x/23.),l=p.x-(c+.5)*23.,k=mod(c+40.,4.);float X=(c+.5)*23.;if(abs(X)<90.){float y0=-18.*(1.-pow(X/92.,2.));vec3 f=vec3(l,p.y-y0,p.z);float sw=.22*sin(P[0]+c*1.3);f.yz=rot(sw)*f.yz;f.xy=rot(sw*.3)*f.xy;float wv=.9*sin(f.y*.4+P[0]+c)*smoothstep(0.,-12.,f.y);f.z-=wv;
    if(k<1.){float d=max(max(abs(f.x)-5.4,abs(f.y+9.)-7.6),abs(f.z)-.8);d=min(d,max(max(abs(f.x)-9.6,abs(f.y+4.4+abs(f.x)*.35)-2.6),abs(f.z)-.8));A(d*.8,WHITE,mod(f.y+40.,4.4)<2.2?-.4:.0);}
    else if(k<2.){A(cap(f,vec3(0),vec3(0,-4,0),.6),WOODD);vec3 q=f-vec3(0,-10.,0);A(ell(q,vec3(5.2,5.8,5.2)),AMBERG,.34-(abs(sin(q.y*1.4))<.25?.2:0.),1.);A(cylY(q-vec3(0,5.6,0),2.6,.8),BRASS);A(cylY(q-vec3(0,-5.6,0),2.4,.8),BRASS);}
    else if(k<3.)for(float i=-1.;i<2.;i+=2.){vec3 q=f-vec3(i*4.4,0,0);A(cap(q,vec3(0,-1,0),vec3(0,-9.5,0),1.9),i<0.?CORAL:TEAL,(mod(q.y+30.,3.)<1.2?.24:0.));A(cap(q,vec3(0,-10,0),vec3(-3.4,-11.4,.4),2.),i<0.?CORAL:TEAL,.05);}
    else{float d=max(max(abs(f.x)-8.6,abs(f.y+8.5)-7.4),abs(f.z)-.8);A(d*.8,CREAM,(abs(abs(f.x)-6.)<.9||abs(abs(f.y+8.5)-5.)<.9)?-.3:.05);}
    for(float i=-1.;i<2.;i+=2.)if(k!=1.)A(rbox(vec3(l-i*4.4,p.y-y0-.4,p.z),vec3(.8,1.8,1.2),.3),WOOD,.2);}}
#endif
#ifdef GONDOLA
void model(vec3 p){float t=P[0];p.y-=.9*sin(t);p.xy=rot(.02*sin(t+1.))*p.xy;gond(p,1.);}
#endif
#ifdef BOAT
// what the crew rows, or argues in. BACK: the half that goes behind them
void model(vec3 p){float t=P[0];vec3 q=p-vec3(0,0,34);float u=q.x/104.,sh=30.*u*u*u*u,w=44.*pow(max(0.,1.-u*u),.42)+1.;float y=p.y-sh+1.5;float out0=length(vec2(q.z/w*22.,min(y,0.)))-22.;float d=max(max(out0,y-9.),abs(q.x)-103.);float in0=max(length(vec2(q.z/w*22.,min(y,0.)))-19.4,-y-9.);d=max(d,-in0);
#ifdef BACK
  d=max(d,q.z-2.);
#else
  d=max(d,-q.z+2.);d=max(d,y-3.-abs(sin(q.x*.4)));
#endif
  float pk=mod(y+40.,7.);A(d*.42,mod(floor((y+40.)/7.),2.)<1.?CORAL:CREAM,(pk<.9?-.3:0.)+.1*(n3(vec3(q.x*.1,y*.7,1.))-.5));A(max(max(abs(length(vec2(q.z/w*22.,0.))-21.)-2.,abs(y-(q.z<2.?9.:3.))-1.4),max(abs(q.x)-103.,
#ifdef BACK
  q.z-2.
#else
  -q.z+2.
#endif
  ))*.42,WOOD,.1);
#ifdef BACK
  for(float i=0.;i<4.;i++)A(rbox(q-vec3(-57.+i*38.,-2.,0),vec3(4,1.4,30),.6)*.8,WOODD,.05);
  // a mast nobody has thought to use, with a lantern, and slime down it
  A(cone(q,vec3(74,-6,-6),vec3(78,92,-6),3.,1.8),WOOD,.1*sin(q.y*.6));lit(q-vec3(78,97,-6));vec3 f=q-vec3(63,78,-6);f.z-=1.6*sin(f.x*.3+t);A(max(max(abs(f.x)-14.+abs(f.y)*.0,abs(f.y)-8.),abs(f.z)-.7)*.7,MOSS,.1+(length(f.xy)<4.6?.4:0.)-(length(f.xy-vec2(-1.4,.6))<1.2||length(f.xy-vec2(1.8,.6))<1.2?.9:0.));
#endif
  for(float i=0.;i<9.;i++){float x=-84.+i*21.;float uu=x/104.;vec3 r=p-vec3(x,30.*uu*uu*uu*uu-4.-6.*h11(i),34.+
#ifdef BACK
  -1.
#else
  1.
#endif
  *(44.*pow(1.-uu*uu,.42)+.6));A(cone(r,vec3(0,7,0),vec3(0,-7.-7.*h11(i+3.),0),4.,1.3),MOSS,.1);}
  // the name on the front of it
#ifndef BACK
  vec3 n=p-vec3(-30,1.,79.6);A(rbox(n,vec3(20,3.8,1.6),.6),PAPER,abs(n.y)<1.4&&mod(n.x+40.,6.)<4.2&&abs(n.x)<16.?-.55:.1);
#endif
}
#endif
#ifdef MAP
// a tooth the size of a town, cut down the middle: the city on top, and the water going down through it. Three ways down that anybody knows about
void lampm(vec3 p){A(ell(p,vec3(1.9,2.5,1.9)),AMBERG,.4,1.);A(cylY(p-vec3(0,2.8,0),2.,.6),BRASS);A(cap(p,vec3(0,3,0),vec3(0,8,0),.5),INK,.2);}
void homem(vec3 p,float s,float w,float h){A(rbox(p-vec3(0,h*.5,0),vec3(w,h*.5,7),.8),BRICK,.08+.1*(h11(s)-.5));A(max(p.y-h+abs(p.z)*.5-3.6,max(abs(p.x)-w-1.4,h-p.y))*.8,CORAL,-.12);for(float i=0.;i<2.;i++){vec2 q=vec2(p.x-(i-.5)*w*.95,p.y-h*.66);A(max(length(vec2(q.x,max(q.y,0.)))-2.,max(-q.y-2.6,abs(p.z-7.)-1.)),AMBERG,.25,1.);}A(max(max(abs(p.x)-2.4,abs(p.y-3.4)-3.4),abs(p.z-7.)-1.),TEAL,.05);}
void model(vec3 p){p/=.84;float Y=-p.y;
  float sx=26.*sin(Y*.026+.4)*smoothstep(-10.,40.,Y);float hol=abs(p.x-sx)-15.-3.*sin(Y*.11);for(float i=0.;i<9.;i++){float s=mod(i,2.)*2.-1.,y=-34.-i*29.;hol=smin(hol,ell(vec3(p.x-s*32.,p.y-y-8.,0),vec3(39.,14.5,30.)),10.);}hol=smin(hol,ell(vec3(p.x,p.y+272.,0.),vec3(74.,26.,30.)),12.);hol+=2.6*(n3(vec3(p.xy*.09,1.))-.5);
  // two more that run down either side; and a fourth, thin as a thread, that stops at a wall
  float cl=abs(p.x+92.+9.*sin(Y*.03))-6.5-1.5*sin(Y*.09);cl=max(cl,Y-216.);float cr=abs(p.x-93.-8.*sin(Y*.027+1.))-6.-1.5*sin(Y*.1);cr=max(cr,Y-196.);float c4=abs(p.x-70.-7.*sin(Y*.04+2.))-1.7;c4=max(c4,max(Y-262.,40.-Y));cl=max(cl,-Y);cr=max(cr,-Y);float side=min(cl,cr);
  float top=p.y-3.+3.*sin(p.x*.06);float mor;float bk=blocks(vec2(p.x+300.,p.y+400.),15.,8.,2.,mor);float rk=smax(max(top,p.z-14.),-hol,5.);rk=smax(rk,-side,3.);rk=max(rk,-c4);A((rk+mor*.8)*.7,Y>8.+4.*n3(vec3(p.x*.1,1,1))?WALLB:MOSS,-.12+.2*bk-mor*.24-Y*.0005);
  A((p.z+15.-2.*n3(vec3(p.xy*.08,2.)))*.8,GLASS,(min(side,c4)<1.?.12:-.3)+ripple(p.xy)*.6+.1*(fbm(vec3(p.xy*.06,1.))-.5)-Y*.0006,min(side,c4)<1.?.3:.06);
  A(ell(p-vec3(0,-290,-8),vec3(56,14,10)),GLASS,.12+ripple(p.xy),.4);vec3 dr=p-vec3(0,-268,-10);float da=max(length(vec2(dr.x,max(dr.y-4.,0.)))-11.,-dr.y-14.);A(max(da,abs(dr.z)-2.),INK,-.1);A(max(abs(da-1.6)-2.,abs(dr.z-1.)-3.),WALLB,.24);A(max(length(dr.xy-vec2(0,5))-2.2,abs(dr.z-2.)-1.),AMBERG,.3,1.);
  for(float i=0.;i<9.;i++){float s=mod(i,2.)*2.-1.,y=-34.-i*29.;vec3 q=p-vec3(s*34.,y,2.);if(length(q)>50.){A(length(q)-42.,WALLB);continue;}
    A(rbox(q-vec3(0,-3.4,0),vec3(29,2.2,10),.6),WALLB,.2+(mod(q.x+60.,10.)<1.?-.25:0.));A(max(max(abs(q.y+9.)-3.6,abs(q.x)-28.),abs(q.z-2.)-8.),GLASS,.12,.2);if(mod(i,2.)<1.||i==5.)lampm(q-vec3(s*18.,8,4));vec3 po=q-vec3(s*(26.-mod(i,3.)*3.),0,6);A(max(length(po.xz)-1.3,abs(po.y-2.)-9.),mod(po.y+20.,5.)<2.5?WHITE:i<4.?CORAL:TEAL);}
  homem(p-vec3(-92,2,-2),1.,10.,26.);homem(p-vec3(-70,2,0),2.,9.,19.);homem(p-vec3(62,2,-1),3.,9.,22.);homem(p-vec3(84,2,1),4.,11.,30.);homem(p-vec3(106,2,-1),5.,9.,17.);
  vec3 t=p-vec3(-44,2,-3);t.x-=t.y*.08;A(rbox(t-vec3(0,18,0),vec3(4.6,18,4.6),.5),BRICK,.1);A(cone(t,vec3(0,36,0),vec3(0,46,0),6.4,.4),TEAL,.05);A(max(length(vec2(t.x,t.y-31.))-2.,abs(t.z-4.6)-1.),AMBERG,.2,1.);
  vec3 g=p-vec3(6,4,2);float hy=15.-g.x*g.x*.012;A(max(max(g.y-hy,abs(g.z)-7.),max(-(length(vec2(g.x*.8,g.y+4.))-12.),max(-g.y-4.,abs(g.x)-34.)))*.75,WALLB,.2+(mod(g.x+40.,7.)<1.?-.24:0.));A(max(abs(g.y-hy-4.)-1.,max(abs(abs(g.z)-6.)-1.,abs(g.x)-33.))*.7,WALLB,.3);
  R.x*=.84;}
#endif
