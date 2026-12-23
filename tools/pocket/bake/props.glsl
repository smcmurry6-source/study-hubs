// who's at the quiet stops. P: 0 phase. WHO: 0 the Lamplighter's camp, 1 the peddler, 2 a mushroom picker. Gumwood's own: 3 a tooth fairy on her break, 4 a germ
// who wants another job, 5 a locked box, 6 two papillae having a debate; and 7, 8 people who live there, on a stroll
void lamp0(vec3 p){A(cone(p,vec3(0,5,0),vec3(0,8,0),4.4,1.2),BRASS,-.05);A(cylY(p,3.4,4.2),AMBERG,.4,1.);for(float i=0.;i<4.;i++){vec2 c=vec2(cos(i*1.571+.4),sin(i*1.571+.4))*3.8;A(cap(p,vec3(c.x,-4,c.y),vec3(c.x,4,c.y),.7),BRASS,-.1);}A(cylY(p-vec3(0,-4.8,0),4.,.8),BRASS);A(torZ(p-vec3(0,10.4,0),2.,.7),BRASS);}
void eye0(vec3 p,vec3 c,float r,float shut){vec3 q=p-c;if(shut>.5){A(max(abs(length(q.xy)-r*.8)-.7,q.y+.5)+max(0.,abs(q.z)-2.),INK,-.2);return;}float m=INK;float b=-.25,e=0.;if(length(q.xy-vec2(-r*.25,r*.4))<r*.42){m=WHITE;b=.6;e=.3;}A(ell(q,vec3(r*.8,r*1.2,r*.6)),m,b,e);}
#if WHO==0
void model(vec3 p){float t=P[0];
  // the tent: canvas over a ridge pole, one flap open on a lit inside
  vec3 q=p-vec3(27,0,-16);float roof=max(abs(q.x)*.8+q.y*.6-20.,abs(q.z)-19.);float ins=max(abs(q.x)*.8+q.y*.6-18.,abs(q.z)-30.);float sag=.8*sin(q.z*.33)*step(4.,q.y);
  float open=max(abs(q.x)*1.9+q.y*.72-16.5,abs(q.z-19.)-3.);A(max(max(max(roof+sag,-ins),-q.y),-1e3)*.8,CREAM,.1+(mod(q.y,8.)<1.2?-.18:0.));
  A(max(max(max(abs(q.x)*.8+q.y*.6-19.,abs(q.z-17.5)-1.),-open),-q.y)*.8,CREAM,.02);A(max(max(abs(q.x)*.8+q.y*.6-18.,abs(q.z+10.)-1.),-q.y)*.8,AMBERG,-.1,.5);
  A(cap(q,vec3(0,34,-22),vec3(0,34,22),1.4),WOODD,.05);A(cap(q,vec3(0,34,20),vec3(-7,-1,25),1.2),WOODD);A(cap(q,vec3(0,34,20),vec3(7,-1,25),1.2),WOODD);A(rbox(q-vec3(6,16,18.8),vec3(3.5,3.5,.8),.8),CORAL,.05);
  // the fire: stones, logs and flames
  vec3 f=p-vec3(-22,0,10);for(float i=0.;i<9.;i++){float a=i*.698;A(ell(f-vec3(cos(a)*13.,1.6,sin(a)*10.),vec3(3.6+h11(i)*1.4,3.,3.2)),STONE,.12*h11(i+4.)-.05);}
  A(cap(f,vec3(-9,2,4),vec3(8,6,-3),2.4),WOOD,.1*sin(f.x*2.));A(cap(f,vec3(9,2,4),vec3(-7,6,-3),2.4),WOOD,.1*sin(f.x*2.));A(cap(f,vec3(0,2,7),vec3(0,6,-6),2.3),WOODD);
  for(float i=0.;i<5.;i++){float s=sin(t+i*2.1),h=13.+5.*sin(t*1.+i*1.7)+(i==0.?8.:0.);vec3 b=vec3(sin(i*2.4)*6.*step(.5,i),4,cos(i*2.4)*3.),c=b+vec3(s*2.6,h,0);A(cone(f,b,c,5.2-(i>0.?1.6:0.),.7),i<1.?AMBERG:CAPR,.05,.4);}A(cone(f,vec3(0,4,5),vec3(sin(t+1.)*1.6,13,6),3.6,.7),AMBERG,.25,.55);
  // the Lamplighter: a long coat, a wide hat, very little to say
  vec3 l=p-vec3(-52,0,-4);l.xy=rot(.03*sin(t))*l.xy;float coat=cone(l,vec3(0,2,0),vec3(0,31,0),11.,6.2);coat=smax(coat,-(l.y+.2),1.5);float fold=abs(sin(atan(l.z,l.x)*6.));A(coat,LILAC,.1*fold-.18-(abs(l.x-1.)<.8&&l.z>0.?.2:0.));
  A(sph(l-vec3(0,37,1),7.2),TOOTHY,.05);eye0(l,vec3(-2.6,37.4,8.),1.7,1.);eye0(l,vec3(3.4,37.4,8.),1.7,1.);float sc=length(vec2(length(l.xz)-6.6,l.y-31.))-3.1;A(sc,CORAL,mod(atan(l.z,l.x)*5.,2.)<1.?-.12:.08);
  A(cylY(l-vec3(0,42.4,0),13.,.8)-.6,LEATHER,.02);A(cone(l,vec3(0,43,0),vec3(2,54,0),7.4,3.2),LEATHER,-.05);A(torY(l-vec3(.2,44.5,0),7.,1.3),AMBERG,.1);
  vec3 h=vec3(12,26,8);A(cap(l,vec3(6,28,2),h,3.),LILAC,-.05);A(sph(l-h,3.4),CORAL,.05);A(cap(l,vec3(13,0,8),vec3(13,58,8),1.3),WOODD,.05);A(cap(l,vec3(13,58,8),vec3(21,60,8),1.1),WOODD);lamp0(l-vec3(21.+sin(t)*.5,47,8));
  A(rbox(p-vec3(-1,5,14),vec3(7,3.4,4.5),2.6),WOOD,.12*sin(p.x*1.4));}
#elif WHO==1
void model(vec3 p){float t=P[0],br=sin(t)*.8;
  // a snail with a shop on its shell
  float b=smin(ell(p-vec3(-2,4,0),vec3(47,6.,13)),cone(p,vec3(-32,5,0),vec3(-41,27.+br,0),10.,7.6),12.);b=smin(b,sph(p-vec3(-42,31.+br,1),9.4),6.);b=smin(b,cone(p,vec3(34,4,0),vec3(56,2,0),6.,1.6),6.);b=smax(b,-(p.y+.2),1.5);
  A(b,CATF,p.y<3.?-.18:.06+.1*(n3(p*.3)-.5));
  for(float i=-1.;i<2.;i+=2.){vec3 e=vec3(-45.+i*5.-sin(t+i)*1.4,47.+br+i,3.+i);A(cone(p,vec3(-42.+i*4.,37.+br,2),e,2.6,1.9),CATF,.1);A(sph(p-e,4.4),EYEW,.1);A(sph(p-e-vec3(-1.6,-.3,2.8),2.3),INK,-.3);A(sph(p-e-vec3(-2.2,1.,4.6),.8),WHITE,.6,.3);}
  A(max(abs(length(p.xy-vec2(-45.5,28.6+br))-3.)-.6,max(p.y-27.6-br,abs(p.z-9.4)-1.6)),MOUTH,-.2);A(ell(p-vec3(-39,29.+br,9.5),vec3(2.2,1.4,1.)),PINK,.1);
  A(length(vec2(length((p.xz-vec2(-37,0)))-8.6,p.y-19.-br*.6))-3.,TEAL,mod(atan(p.z,p.x+37.)*5.,2.)<1.?-.2:.1);
  // the shell, wound round
  vec3 s=p-vec3(11,27,0);float r=length(s.xy),a=atan(s.y,s.x);float sp=fract((log(max(r,.5))*6.5-a)/6.2832);float sh=ell(s,vec3(25,25,16));A(sh,RUG,(sp<.2?-.45:sp<.36?.2:.03));
  // its shop: a hatch with a striped awning, a counter, jars, a sign and a lamp
  vec3 q=p-vec3(12,25,15);A(rbox(q,vec3(13,8.5,2.5),1.),WOOD,.08*sin(q.x*1.3));A(box(q-vec3(0,1,2.),vec3(11,6.6,1.4)),AMBERG,-.05-.2*step(4.,q.y),.55);A(rbox(q-vec3(0,-8,5),vec3(15.5,1.5,5.),.8),WOOD,.12);
  vec3 w=q-vec3(0,11,5);w.yz=rot(-.55)*w.yz;A(max(rbox(w,vec3(16.5,1.1,7.),.8),-1e3),mod(floor(w.x/4.7+20.),2.)<1.?CORAL:WHITE,.05);for(float i=-3.;i<4.;i++)A(max(sph(w-vec3(i*4.7,-.8,7.2),2.5),abs(w.z-7.2)-1.),mod(i+20.,2.)<1.?WHITE:CORAL,-.05);
  A(cap(q,vec3(-8,-5.6,6),vec3(-8,-2.6,6),2.),BLUEG,.2,.3);A(sph(q-vec3(-2.4,-4.4,6.),2.4),CORAL,.2);A(rbox(q-vec3(3.6,-4.2,6),vec3(2.,2.4,2.),.6),TEAL,.15);A(cap(q,vec3(9,-5.8,6),vec3(9,-1.4,6),1.6),LILAC,.2);
  A(cone(p,vec3(16,48,0),vec3(18,62,0),2.2,1.7),STEEL,-.1);A(cylY(p-vec3(18.2,63,0),2.8,1.),STEEL);A(cap(p,vec3(-2,49,2),vec3(-8,60,2),1.1),WOODD);lamp0(p-vec3(-9.+sin(t)*.6,49.5,3));
  A(rbox(p-vec3(38,17,2),vec3(6.5,6.,6.),1.6),LEATHER,.08);A(rbox(p-vec3(39,25.,1),vec3(5.,3.2,5.),1.4),ROPE,.1*sin(p.x*2.));A(cap(p,vec3(32,31,1),vec3(44,30,1),1.6),TEAL,.1);}
#elif WHO==3
void model(vec3 p){float t=P[0],br=sin(t)*.6;
  // her suitcase, stood on end to sit on, with tonight's takings spilling out
  A(rbox(p-vec3(4,8,-2),vec3(17,8.,10),2.4),LEATHER,.06+(abs(abs(p.x-4.)-10.)<1.6?-.22:0.));A(rbox(p-vec3(4,8.6,8.6),vec3(2.6,2.,.9),.6),BRASS,.1);for(float i=-1.;i<2.;i+=2.)A(max(rbox(p-vec3(4,8,-2),vec3(17.5,8.5,10.5),2.6),abs(abs(p.x-4.)-15.2)-1.),BRASS,-.1);
  for(float i=0.;i<8.;i++){vec3 q=p-vec3(-19.+h11(i)*13.,1.2+mod(i,3.)*1.5,8.+h11(i+5.)*7.);q.yz=rot(.5*h11(i+2.))*q.yz;A(cylY(q,3.2,.6)-.3,BRASS,length(q.xz)<1.8?-.12:.12);}
  // wings, folded for the night
  for(float i=-1.;i<2.;i+=2.){vec3 q=p-vec3(6.+i*7.,33.+br,-8);q.xy=rot(i*(.42+.06*sin(t)))*q.xy;A(max(ell(q-vec3(i*8.,5.,0),vec3(11.,17.,2.)),-1e3),BLUEG,-.12+.12*sin(length(q.xy)*.9),.12);A(ell(q-vec3(i*6.,-10.,0),vec3(7.,9.,1.7)),BLUEG,-.2,.08);}
  // legs crossed, a dress, a cardigan, boots
  A(cap(p,vec3(1,18,2),vec3(-4,16,13),3.),LILAC,-.05);A(cap(p,vec3(8,18,2),vec3(-2,17.5,14),3.),LILAC,.05);A(cap(p,vec3(-4,16,13),vec3(-5,5,15),2.3),CREAM);A(cap(p,vec3(-2,17.5,14),vec3(-13,13,17.+sin(t)),2.3),CREAM,.06);A(ell(p-vec3(-6,2.6,17),vec3(3.6,2.8,5.4)),CORAL,-.05);A(ell(p-vec3(-16,12.6+sin(t)*.6,18),vec3(5.,2.8,3.4)),CORAL,.06);
  A(cone(p,vec3(5,17,0),vec3(5,33.+br,0),11.5,6.),LILAC,.08*sin(atan(p.z,p.x-5.)*9.));A(max(cone(p,vec3(5,20,0),vec3(5,34.+br,0),10.4,7.1),-(p.x-5.+(p.z-2.)*-.2+3.)*0.-1e3+abs(p.x-3.)*0.),TEAL,p.z>0.&&abs(p.x-3.)<1.?-.25:.02+.07*sin(p.y*2.4));
  // her face, tired and kind; a bun with a pencil in it; a crown that is a small tooth
  vec3 h=p-vec3(4,44.+br,1);h.xy=rot(.07)*h.xy;A(ell(h,vec3(10.2,9.4,9.4)),SKIN1,.08);eye0(h,vec3(-5.,.2,8.2),2.1,step(3.,mod(t,6.28)*.8));eye0(h,vec3(3.2,.2,9.),2.1,step(3.,mod(t,6.28)*.8));A(ell(h-vec3(-1.,-2.,9.6),vec3(1.5,1.2,1.2)),SKIN1,.2);A(max(abs(length(h.xy-vec2(-1.,-3.6))-2.4)-.5,max(h.y+4.,abs(h.z-8.8)-1.6)),MOUTH,-.1);for(float i=-1.;i<2.;i+=2.)A(ell(h-vec3(-1.+i*7.,-2.6,7.),vec3(2.,1.2,1.4)),PINK,.15);
  float hr=max(ell(h-vec3(0,1.4,-1.),vec3(11.6,10.8,10.6)),-max(-(h.z-1.),h.y-4.6-1.2*sin(h.x*.5)));A(hr,HAIR,.12*sin(h.x*1.2+h.y*.5));A(sph(h-vec3(1,12.6,-3),5.2),HAIR,.08+.1*sin(h.x*1.5+h.y));A(cap(h,vec3(-6,15,-1),vec3(9,10,-4),.8),AMBERG,.1);
  A(max(rbox(h-vec3(-4.,12.,3.),vec3(3.2,2.6,2.),1.1),-cap(h,vec3(-4,8.8,-9),vec3(-4,8.8,20),1.2)),WHITE,.2,.25);
  // a cup of something hot, and the wand stuck in the ground with her bag on it
  vec3 c=vec3(-9,25.+br*.6,13);A(cap(p,vec3(-3,30,4),c+vec3(2,-1,-1),2.7),TEAL,-.04);A(sph(p-c-vec3(1.6,-.6,-1),2.7),SKIN1,.05);A(cylY(p-c-vec3(-1.6,1.4,0),3.2,3.),CORAL,.1);A(cylY(p-c-vec3(-1.6,4.,0),2.5,.6),WOODD);A(cap(p,vec3(12,30,4),vec3(16,20,8),2.7),TEAL,.02);A(sph(p-vec3(16,19.4,8.4),2.7),SKIN1,.05);
  vec3 w=p-vec3(30,0,4);w.xy=rot(-.1)*w.xy;A(cap(w,vec3(0,-1,0),vec3(0,36,0),1.),CREAM,.05);float st=1e3;for(float i=0.;i<5.;i++){float a=i*1.2566+1.5708;st=min(st,cone(w-vec3(0,40,0),vec3(0),vec3(cos(a)*7.,sin(a)*7.,0),2.8,.6));}A(st,AMBERG,.4,.95);A(ell(w-vec3(3.4,21,2),vec3(5.,6.5,3.6)),CREAM,.05+.08*sin(w.x*2.));A(max(abs(length(w.xy-vec2(1.6,28.))-3.6)-.6,abs(w.z-1.)-.7),ROPE);}
#elif WHO==4
void model(vec3 p){float t=P[0],br=sin(t)*.9;vec3 q=p;q.y/=1.+br*.012;
  // a small round germ dressed for an interview
  float b=smin(ell(q-vec3(0,15,0),vec3(16.5,15.5,14)),ell(q-vec3(0,29,0),vec3(12.,12.,11)),9.);b=smax(b,-(p.y+.2),2.);for(float i=0.;i<7.;i++){float a=i*.9+.4;b=smin(b,sph(q-vec3(cos(a)*13.,13.+9.*sin(i*2.1),sin(a)*11.-2.),3.4),4.);}A(b,GLASS,.05+.1*(n3(p*.3)-.5));
  A(smax(ell(q-vec3(-1,13,5),vec3(11.4,11.6,10.6)),-(p.y-1.),1.),PAPER,.05);for(float i=-1.;i<2.;i+=2.)A(ell(p-vec3(i*7.,1.8,6),vec3(5.,2.6,6.)),WOODD,.15);
  // a tie, somewhat straight
  A(ell(q-vec3(-1.4,23.4,12.),vec3(2.3,2.,1.6)),CORAL,.12);vec3 ti=q-vec3(-1.8,15.6,14.6);ti.xy=rot(.12+.05*sin(t))*ti.xy;A(max(max(abs(ti.x)-1.4-(6.6-ti.y)*.17,abs(ti.y)-6.4),max(abs(ti.z)-1.,(-ti.y-4.2+abs(ti.x))*.7))-.4,CORAL,mod(ti.y+ti.x*.8+20.,4.)<1.4?-.28:.05);
  // hopeful eyes behind round glasses, a small worried mouth, his hair parted and wet down
  vec3 h=q-vec3(-1,31,0);for(float i=-1.;i<2.;i+=2.){vec3 e=h-vec3(-.6+i*5.,1.,8.8-abs(i)*.3);A(sph(e,4.3),EYEW,.12);if(mod(t,6.28)<5.)A(sph(e-vec3(-.9,.9+.3*sin(t),2.9),2.1),INK,-.3);A(sph(e-vec3(-1.7,2.1,4.4),.8),WHITE,.6,.3);A(torZ(e-vec3(0,0,3.6),4.9,.75),WOODD,-.1);A(cap(h,vec3(-.6+i*7.6,8.4-i*.4,8.4),vec3(-.6+i*2.8,9.6+.4*sin(t),9.4),.9),WOODD);}
  A(max(abs(length(h.xy-vec2(-.6,-8.6))-2.6)-.6,max(-(h.y+7.8),abs(h.z-9.6)-2.2)),MOUTH,-.15);float hr=max(ell(h-vec3(0,5.,-1),vec3(12.4,9.,11.4)),-(h.y-7.6-.25*h.x));A(hr,WOODD,.16*sin(h.x*1.8));
  // the case, and one sheet of paper with a lot of white on it
  vec3 k=p-vec3(-23,8,8);A(rbox(k,vec3(9.5,7.,3.6),1.4),LEATHER,.05+(abs(k.y-1.)<.5?-.25:0.));A(rbox(k-vec3(0,1.,3.8),vec3(1.8,1.6,.6),.4),BRASS,.15);A(max(abs(length((k.xy-vec2(0,7.4))*vec2(.8,1.))-3.)-.8,max(abs(k.z)-1.,-(k.y-7.))),LEATHER,-.1);
  A(cap(q,vec3(-13,20,5),vec3(-22,17,8),3.),GLASS,.02);A(sph(q-vec3(-22.6,16.4,8.4),3.3),GLASS,.12);vec3 r=vec3(18,25.+sin(t)*1.4,12);A(cap(q,vec3(12,21,5),r,3.),GLASS,-.02);A(sph(q-r,3.3),GLASS,.12);vec3 s=q-r-vec3(3.4,5.4,2);s.xy=rot(-.2)*s.xy;A(rbox(s,vec3(5.4,7.2,.5),.3),PAPER,.2+(abs(s.x)<3.6&&s.y>1.&&mod(s.y,2.)<.8?-.5:0.));
  // a candle on his head: he came straight from work
  A(cylY(h-vec3(1,15.,0),3.6,.8),BRASS,.05);A(cylY(h-vec3(1,18.,0),1.7,3.),WHITE);A(cone(h,vec3(1,22.4,0),vec3(1.+sin(t)*.8,26.6,0),1.8,.4),AMBERG,.4,1.);}
#elif WHO==5
void model(vec3 p){float t=P[0],ra=max(0.,sin(t))*.05;
  // an old chest, half sunk in the moss, humming. The lock does the talking
  vec3 q=p;q.xy=rot(-.05)*q.xy;vec3 b=q-vec3(0,12,0);float bx=rbox(b,vec3(27,12.5,16),2.);A(bx,WOOD,(mod(b.y+30.,6.)<.9?-.3:0.)+.12*(n3(vec3(b.x*.12,b.y*.8,b.z*.12))-.5));
  vec3 l=q-vec3(0,24.6,-16);l.yz=rot(ra)*l.yz;l-=vec3(0,0,16);float ld=max(length(vec2(l.y*1.15,l.z))-16.6,max(-(l.y-.6),abs(l.x)-27.6));A(ld,WOOD,.08+(mod(atan(l.y,l.z)*6.,1.)<.14?-.3:0.)+.12*(n3(vec3(l.x*.12,l.y,l.z)*.8)-.5));
  A(box(q-vec3(0,24.9,1),vec3(26,1.,15.6)),AMBERG,.4,.9);
  for(float i=-1.;i<2.;i++){float x=i*19.;if(i==0.)continue;A(max(rbox(b,vec3(28,13.2,16.8),2.4),abs(b.x-x)-2.6),BRASS,-.08);A(max(max(length(vec2(l.y*1.15,l.z))-17.6,-(l.y-.4)),abs(l.x-x)-2.6),BRASS,0.);A(sph(b-vec3(x,8,17),1.3),BRASS,.25);A(sph(b-vec3(x,-6,17),1.3),BRASS,.25);}
  A(max(rbox(b,vec3(28,13.2,16.8),2.4),abs(abs(b.y)-11.4)-1.8),BRASS,-.12);
  // the lock: two eyes, a keyhole for a mouth, and no intention of opening
  vec3 k=q-vec3(-1.,18.-ra*20.,20.4);A(max(abs(length(k.xy-vec2(0,8.))-5.6)-1.5,max(abs(k.z)-1.6,-(k.y-7.))),STEEL,.05);A(rbox(k,vec3(9.4,8.6,3.4),3.),BRASS,.12);A(torZ(k-vec3(0,0,3.4),0.1,.1),BRASS);
  for(float i=-1.;i<2.;i+=2.){vec3 e=k-vec3(i*4.2,2.6,3.6);A(sph(e,2.7),EYEW,.1);A(sph(e-vec3(-.7,.1+.5*sin(t),1.8),1.3),INK,-.3);A(cap(k,vec3(i*7.,7.-.4*sin(t),5.6),vec3(i*1.8,5.2,6.2),.9),WOODD,-.1);}
  A(min(sph(k-vec3(0,-2.6,3.),1.9),cone(k,vec3(0,-3,3.6),vec3(0,-6.4,3.6),1.1,1.9)),INK,-.35);
  // moss over one corner, two mushrooms, somebody's earlier attempts
  float mo=max(min(ld,bx)-1.2-3.*n3(p*.35),-(p.x+p.y*.35-29.-9.*n3(p*.16)));A(mo*.6,MOSS,.3*(n3(p*.5)-.5));for(float i=0.;i<2.;i++){vec3 s=p-vec3(31.+i*6.,0,9.-i*8.);A(cone(s,vec3(0,-1,0),vec3(0,7.+i*4.,0),2.2,1.6),CREAM);A(max(ell(s-vec3(0,7.+i*4.,0),vec3(6.,5.,6.)),-(s.y-6.4-i*4.)),i<1.?CAPT:CAPR,.05);}
  vec3 c=p-vec3(-34,1.4,13);c.xz=rot(.5)*c.xz;A(cap(c,vec3(-9,0,0),vec3(9,0,0),1.2),STEEL,.05);A(cap(c,vec3(9,0,0),vec3(12,0,3),1.2),STEEL,.1);A(cap(p,vec3(-26,1.2,20),vec3(-20,1.2,24),1.),BONE,.1);}
#elif WHO==6
void papil(vec3 p,float s,float t,float say){ // a papilla: the little point of gum between two teeth. s: -1, 1 which one
  vec3 c=p-vec3(0,5.4,0);A(rbox(c,vec3(11,5.4,9),1.),WOOD,(mod(c.y+20.,5.)<.9?-.28:0.)+.1*sin(c.x*1.3));vec3 q=p-vec3(0,10,0);q.xy=rot(-s*.06*say)*q.xy;float hh=31.+sin(t)*.8;
  float b=cone(q,vec3(0,6,0),vec3(0,hh,0),10.4,3.6);b=smin(b,ell(q-vec3(0,5,0),vec3(11.6,6.,10.4)),4.);b=smax(b,-(q.y),1.5);A(b,s<0.?PINK:GUM,.1+.1*(n3(q*vec3(1.4,1.4,1.4))-.5)+(h31(floor(q*.7))>.93?-.12:0.));
  A(torY(q-vec3(0,13,0),9.4,2.5),s<0.?TEAL:AMBERG,mod(atan(q.z,q.x)*5.,2.)<1.?-.25:.05);A(cap(q,vec3(4,12,9.),vec3(5.4,4,10.6),1.9),s<0.?TEAL:AMBERG,-.05);
  float f=8.4;for(float i=-1.;i<2.;i+=2.){vec3 e=q-vec3(-1.4+i*3.6,20.4,f-1.6);A(sph(e,3.),EYEW,.12);A(sph(e-vec3(s*-.9,.3,2.),1.4),INK,-.3);A(sph(e-vec3(-1.,1.2,2.9),.6),WHITE,.6,.3);A(cap(q,vec3(-1.4+i*6.2,25.4+say,f-1.),vec3(-1.4+i*1.6,24.-say*.6,f+.6),.8),MOUTH,-.1);}
  A(ell(q-vec3(-1.4,15.6,f+.4),vec3(2.2,.7+1.7*say,1.6)),MOUTH,-.25);
  vec3 u=vec3(s*-14.,16.+10.*say,6);A(cap(q,vec3(s*-8.,12,3),u,2.4),s<0.?PINK:GUM,.05);A(sph(q-u,2.8),s<0.?PINK:GUM,.14);if(say>.4)A(cap(q,u,u+vec3(s*-3.4,4.2,1.),1.2),s<0.?PINK:GUM,.14);A(cap(q,vec3(s*8.,12,3),vec3(s*12.,4,7),2.4),s<0.?PINK:GUM,-.02);A(sph(q-vec3(s*12.,3.6,7.4),2.8),s<0.?PINK:GUM,.1);
  if(s<0.){A(cylY(q-vec3(0,hh+3.,0),4.6,3.2),WOODD,.05);A(cylY(q-vec3(0,hh+.4,0),7.4,.7),WOODD,.12);}else{A(ell(q-vec3(1,hh+2.6,0),vec3(7.6,3.,7.)),CAPT,.05+.08*sin(q.x*1.2));A(sph(q-vec3(1,hh+5.6,0),1.4),CAPT,.2);}}
void model(vec3 p){float t=P[0],a=clamp(.5+.9*sin(t),0.,1.);papil(p-vec3(-27,0,0),-1.,t,a);papil(p-vec3(27,0,-4),1.,t+3.,1.-a);
  // a lamp on a post between them, and a bell nobody rings
  A(cap(p,vec3(0,-1,-8),vec3(0,46,-8),1.6),WOODD,.05);A(cap(p,vec3(-7,46,-8),vec3(7,46,-8),1.3),WOODD);lamp0(p-vec3(-6.+sin(t)*.4,34,-7));A(cone(p,vec3(7,40,-8),vec3(7,43,-8),3.6,1.6),BRASS,.05);A(sph(p-vec3(7,37.6,-8),1.2),BRASS,-.1);
  A(rbox(p-vec3(0,3,10),vec3(5.,3.,4.),.8),PAPER,mod(p.y+9.,2.)<.7?-.22:.02);}
#elif WHO==7||WHO==8
void model(vec3 p){float w=sin(P[0]),b=abs(cos(P[0]))*1.2;p/=.8;vec3 q=p-vec3(0,b,0);
  // someone who lives there: a tooth, in a scarf and whatever keeps the damp off
  for(float i=-1.;i<2.;i+=2.){vec3 f=vec3(i*3.6,1.6+max(0.,i*w)*2.,i*w*4.);A(cap(p,vec3(i*3.6,8.+b,0),f+vec3(0,1,0),2.),ENAMEL2,-.06);A(ell(p-f-vec3(0,0,1.2),vec3(2.8,2.,3.8)),WHO==7?WOODD:CORAL,.1);}
  float d=rbox(q-vec3(0,14.5,0),vec3(9.,8.4,7.6),5.);for(float i=-1.;i<2.;i+=2.)d=smin(d,ell(q-vec3(i*4.6,21.6,0),vec3(4.8,4.2,6.)),3.);A(d,ENAMEL2,.12+.08*(n3(q*.3)-.5));
  for(float i=-1.;i<2.;i+=2.){A(ell(q-vec3(-.8+i*3.2,17.4,7.4),vec3(1.1,1.7,1.1)),INK,-.3);A(ell(q-vec3(-.8+i*5.6,14.8,6.6),vec3(1.5,1.,1.3)),PINK,.1);}A(ell(q-vec3(-.8,14.6,7.8),vec3(1.3,.8,.8)),MOUTH);
  A(rbox(q-vec3(0,10.4,0),vec3(9.8,1.9,8.4),1.8),WHO==7?CORAL:TEAL,mod(q.x+q.z+40.,4.)<1.6?-.22:.05);A(cap(q,vec3(5,10,7.4),vec3(6,4.5,8.4),1.7),WHO==7?CORAL:TEAL,0.);
  for(float i=-1.;i<2.;i+=2.){vec3 ha=vec3(i*10.4,8.4,-i*w*4.+2.);A(cap(q,vec3(i*8.,12.4,0),ha,1.9),ENAMEL2,-.04);}
#if WHO==7
  vec3 c=q-vec3(.4,22.6,0);A(max(ell(c,vec3(12.6,9.6,11.6)),-(c.y-.8)),CAPR,.03);for(float i=0.;i<6.;i++){float a=i*2.4+.8,e=.4+.5*fract(i*.37);A(ell(c-vec3(cos(a)*cos(e),sin(e),sin(a)*cos(e))*vec3(12.4,9.4,11.4),vec3(1.7)),CREAM,.12);}
  lamp0((q-vec3(-10.8,2.2,5.+w*3.))/.55);
#else
  vec3 c=q-vec3(0,18.,-.6);A(max(ell(c,vec3(11.4,10.6,10.4)),-max(-(c.z-1.6),length(c.xy-vec2(-.6,-1.))-8.6)),LILAC,.05+.07*sin(atan(c.y,c.x)*9.));A(ell(q-vec3(10.6,5.4,4.-w*3.),vec3(4.6,3.6,3.8)),ROPE,.14*sin(q.y*3.));A(sph(q-vec3(9.4,8.6,4.-w*3.),2.),CORAL,.15);A(sph(q-vec3(12.2,8.4,4.-w*3.),1.9),AMBERG,.1);A(max(abs(length(q.xy-vec2(10.6,7.6))-4.2)-.6,abs(q.z-4.+w*3.)-.8),ROPE,.05);
#endif
  R.x*=.8;}
#else
void model(vec3 p){float t=P[0],br=sin(t)*.6;
  // a mushroom picker: more hat than person
  float b=cone(p,vec3(0,5,0),vec3(0,20.+br,0),12.,9.);b=smax(b,-(p.y-1.),1.5);A(b,TEAL,-.05+.08*sin(p.y*2.2)+(abs(p.x+1.)<.8&&p.z>0.?-.25:0.));for(float i=-1.;i<2.;i+=2.)A(ell(p-vec3(i*6.,2,4),vec3(5.,3.,6.5)),LEATHER,-.1);
  vec3 h=p-vec3(0,28.+br,1);A(ell(h,vec3(10.5,9.,9.5)),TOOTHY,.08);eye0(h,vec3(-5.,0.4,8.6),2.1,0.);eye0(h,vec3(3.4,0.4,9.2),2.1,0.);A(ell(h-vec3(-.8,-3.,9.4),vec3(2.2,1.3,1.)),MOUTH,-.2);for(float i=-1.;i<2.;i+=2.)A(ell(h-vec3(-.8+i*7.4,-2.8,7.4),vec3(1.9,1.2,1.4)),PINK,.15);
  vec3 c=p-vec3(0,33.+br,0);c.xy=rot(-.06+.03*sin(t))*c.xy;float cp=max(ell(c-vec3(0,2,0),vec3(27,20,25)),-(c.y-1.5));A(cp,CAPR,.02);A(max(ell(c-vec3(0,2.,0),vec3(25,2.6,23)),c.y-2.6),CREAM,-.25+.12*step(0.,sin(atan(c.z,c.x)*22.)));
  for(float i=0.;i<9.;i++){float a=i*2.4+.3,e=.35+.55*fract(i*.37);vec3 d=vec3(cos(a)*cos(e),sin(e),sin(a)*cos(e))*vec3(27,20,25)+vec3(0,2,0);A(ell(c-d,vec3(3.2+fract(i*.61)*2.2)),CREAM,.12);}
  A(length(vec2(length(p.xz)-9.4,p.y-20.5-br))-2.9,AMBERG,mod(atan(p.z,p.x)*5.,2.)<1.?-.35:-.1);
  // the basket, and a lamp
  vec3 hl=vec3(-15,13,9);A(cap(p,vec3(-9,17,3),hl,3.),TEAL,.05);A(sph(p-hl,3.4),CREAM);vec3 k=p-vec3(-19,5,11);A(max(cone(k,vec3(0,-4,0),vec3(0,4,0),6.6,8.6),abs(k.y)-5.),ROPE,.16*sin(k.y*3.)*sin(atan(k.z,k.x)*9.));A(max(abs(length(k.xy-vec2(0,4))-8.)-.9,max(abs(k.z)-1.,-(k.y-3.))),ROPE,.1);
  for(float i=0.;i<4.;i++){vec3 m=k-vec3(-4.5+i*3.,6.+mod(i,2.)*1.6,sin(i*3.)*2.5);A(max(ell(m,vec3(3.4,3.,3.4)),-(m.y+.8)),i==1.?CAPT:i==3.?LILAC:CORAL,.12);}
  vec3 hr=vec3(17,19.+br,7);A(cap(p,vec3(9,17,3),hr,3.),TEAL,-.02);A(sph(p-hr,3.4),CREAM);lamp0(p-hr-vec3(1.+sin(t)*.5,-11.5,1));}
#endif
