// who's at the quiet stops. P: 0 phase. WHO: 0 the Lamplighter's camp, 1 the peddler, 2 a mushroom picker. Gumwood's own: 3 a tooth fairy on her break, 4 a germ
// who wants another job, 5 a locked box, 6 two papillae having a debate; and 7, 8 people who live there, on a stroll
void lamp0(vec3 p){A(cone(p,vec3(0,5,0),vec3(0,8,0),4.4,1.2),BRASS,-.05);A(cylY(p,3.4,4.2),AMBERG,.4,1.);for(float i=0.;i<4.;i++){vec2 c=vec2(cos(i*1.571+.4),sin(i*1.571+.4))*3.8;A(cap(p,vec3(c.x,-4,c.y),vec3(c.x,4,c.y),.7),BRASS,-.1);}A(cylY(p-vec3(0,-4.8,0),4.,.8),BRASS);A(torZ(p-vec3(0,10.4,0),2.,.7),BRASS);}
void eye0(vec3 p,vec3 c,float r,float shut){vec3 q=p-c;if(shut>.5){A(max(abs(length(q.xy)-r*.8)-.7,q.y+.5)+max(0.,abs(q.z)-2.),INK,-.2);return;}float m=INK;float b=-.25,e=0.;if(length(q.xy-vec2(-r*.25,r*.4))<r*.42){m=WHITE;b=.6;e=.3;}A(ell(q,vec3(r*.8,r*1.2,r*.6)),m,b,e);}
#if WHO==34||WHO==41||WHO==48||WHO==55||WHO==62
void papb(vec3 p,float s,float t,float say){vec3 q=p;q.xy=rot(s*.05*sin(t*2.))*q.xy;float hh=30.;float b=cone(q,vec3(0,5,0),vec3(0,hh,0),10.4,3.8);b=smin(b,ell(q-vec3(0,4,0),vec3(11.6,5.6,10.)),4.);b=smax(b,-(q.y+.4),1.5);A(b,s<0.?PINK:GUM,.1);
  for(float i=-1.;i<2.;i+=2.){A(cone(q,vec3(i*6.,1,8),vec3(i*6.4,-9.+1.6*sin(t+i),12.),2.6,2.4),s<0.?PINK:GUM,.04);A(ell(q-vec3(i*6.4,-10.4+1.6*sin(t+i),13.6),vec3(3.2,2.4,4.2)),WOODD,.1);vec3 e=q-vec3(-s*2.6+i*3.4,19.6,7.);A(sph(e,3.),EYEW,.12);A(sph(e-vec3(-s*1.3,.2-s*.6*sin(t),1.9),1.4),INK,-.3);A(sph(e-vec3(-s*1.3-.6,1.1,2.7),.6),WHITE,.6,.3);A(cap(q,vec3(-s*2.6+i*6.,24.2-(i*s<0.?1.4:0.)*say,7.4),vec3(-s*2.6+i*1.6,23.4-(i*s<0.?1.8:.4),9.),.8),MOUTH,-.1);}A(ell(q-vec3(-s*2.6,15.2,8.6),vec3(2.2,.6+1.6*say,1.6)),MOUTH,-.25);
  A(max(ell(q-vec3(0,hh-3.,0),vec3(9.4,9.,9.4)),-(q.y-hh+3.4)),WHO==41?ROPE:WHO==62?CORAL:AMBERG,-.12+(abs(q.x)<1.2?.12:0.));A(cylY(q-vec3(-s*1.4,hh-3.,1.),WHO==41?14.6:10.8,.6)-.4,WHO==41?ROPE:WHO==62?CORAL:AMBERG,-.16);
  A(cone(q,vec3(-s*8.,12,3),vec3(-s*(16.+2.*say),16.+5.*say,8),2.6,2.),s<0.?PINK:GUM,.1);A(cap(q,vec3(-s*(16.+2.*say),16.+5.*say,8),vec3(-s*(20.+2.*say),18.+6.*say,8),1.1),s<0.?PINK:GUM,.14);A(cone(q,vec3(s*8.,11,3),vec3(s*12.,2.,8),2.6,2.),s<0.?PINK:GUM,.04);}
#endif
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
#elif WHO==4||WHO==21||WHO==28||WHO==35||WHO==42||WHO==49||WHO==56
void model(vec3 p){float t=P[0],br=sin(t)*.9;vec3 q=p;q.y/=1.+br*.012;
  // a small round germ dressed for an interview
  float b=smin(ell(q-vec3(0,15,0),vec3(16.5,15.5,14)),ell(q-vec3(0,29,0),vec3(12.,12.,11)),9.);b=smax(b,-(p.y+.2),2.);for(float i=0.;i<7.;i++){float a=i*.9+.4;b=smin(b,sph(q-vec3(cos(a)*13.,13.+9.*sin(i*2.1),sin(a)*11.-2.),3.4),4.);}A(b,GLASS,.05+.1*(n3(p*.3)-.5));
  A(smax(ell(q-vec3(-1,13,5),vec3(11.4,11.6,10.6)+(WHO==28?vec3(5.4,2.,4.):vec3(0))),-(p.y-1.),1.),PAPER,WHO==28?(mod(q.y+40.,5.)<2.5?-.62:.08):.05);for(float i=-1.;i<2.;i+=2.)A(ell(p-vec3(i*7.,1.8,6),vec3(5.,2.6,6.)),WOODD,.15);
  // a tie, somewhat straight
  A(ell(q-vec3(-1.4,23.4,12.),vec3(2.3,2.,1.6)),CORAL,.12);vec3 ti=q-vec3(-1.8,15.6,14.6);ti.xy=rot(.12+.05*sin(t))*ti.xy;A(max(max(abs(ti.x)-1.4-(6.6-ti.y)*.17,abs(ti.y)-6.4),max(abs(ti.z)-1.,(-ti.y-4.2+abs(ti.x))*.7))-.4,CORAL,mod(ti.y+ti.x*.8+20.,4.)<1.4?-.28:.05);
  // hopeful eyes behind round glasses, a small worried mouth, his hair parted and wet down
  vec3 h=q-vec3(-1,31,0);for(float i=-1.;i<2.;i+=2.){vec3 e=h-vec3(-.6+i*5.,1.,8.8-abs(i)*.3);A(sph(e,4.3),EYEW,.12);if(mod(t,6.28)<5.)A(sph(e-vec3(-.9,.9+.3*sin(t),2.9),2.1),INK,-.3);A(sph(e-vec3(-1.7,2.1,4.4),.8),WHITE,.6,.3);A(torZ(e-vec3(0,0,3.6),4.9,.75),WOODD,-.1);A(cap(h,vec3(-.6+i*7.6,8.4-i*.4,8.4),vec3(-.6+i*2.8,9.6+.4*sin(t),9.4),.9),WOODD);}
  A(max(abs(length(h.xy-vec2(-.6,-8.6))-2.6)-.6,max(-(h.y+7.8),abs(h.z-9.6)-2.2)),MOUTH,-.15);float hr=max(ell(h-vec3(0,5.,-1),vec3(12.4,9.,11.4)),-(h.y-7.6-.25*h.x));A(hr,WOODD,.16*sin(h.x*1.8));
  // the case, and one sheet of paper with a lot of white on it
  vec3 k=p-vec3(-23,8,8);A(rbox(k,vec3(9.5,7.,3.6),1.4),LEATHER,.05+(abs(k.y-1.)<.5?-.25:0.));A(rbox(k-vec3(0,1.,3.8),vec3(1.8,1.6,.6),.4),BRASS,.15);A(max(abs(length((k.xy-vec2(0,7.4))*vec2(.8,1.))-3.)-.8,max(abs(k.z)-1.,-(k.y-7.))),LEATHER,-.1);
  A(cap(q,vec3(-13,20,5),vec3(-22,17,8),3.),GLASS,.02);A(sph(q-vec3(-22.6,16.4,8.4),3.3),GLASS,.12);vec3 r=vec3(18,25.+sin(t)*1.4,12);A(cap(q,vec3(12,21,5),r,3.),GLASS,-.02);A(sph(q-r,3.3),GLASS,.12);vec3 s=q-r-vec3(3.4,5.4,2);s.xy=rot(-.2)*s.xy;A(rbox(s,vec3(5.4,7.2,.5),.3),PAPER,.2+(abs(s.x)<3.6&&s.y>1.&&mod(s.y,2.)<.8?-.5:0.));
  // a candle on his head: he came straight from work. Up at the mine it's on a hard hat a size too big, and he has a pickaxe by the wrong end
  float ch=0.;
#if WHO==21
  ch=3.4;A(max(ell(h-vec3(0,8.,0),vec3(14.4,11.,13.6)),-(h.y-8.4)),BRASS,.05+(abs(h.x)<1.6?.14:0.));A(cylY(h-vec3(0,8.4,2.),16.2,.8)-.5,BRASS,-.05);
  vec3 pk=p-vec3(-31,20,12);pk.xy=rot(.16)*pk.xy;A(cap(pk,vec3(0,-20,0),vec3(0,16,0),1.5),WOOD,.1*sin(pk.y));A(max(abs(length(pk.xy-vec2(0,-28))-11.)-1.6+abs(pk.x)*.09,max(-pk.y-22.,abs(pk.z)-1.6)),STEEL,.1);A(sph(p-vec3(-28,21,12),3.5),GLASS,.14);
#endif
#if WHO==28
  // he has the hat. He's been told there's also a boat
  vec3 st=h-vec3(0,9.6,-1.);st.xy=rot(-.1)*st.xy;A(cylY(st,17.6,.8)-.5,CREAM,.02+.12*sin(length(st.xz)*2.2));A(cylY(st-vec3(0,4.4,0),10.4,3.8)-.6,CREAM,.05+.1*sin(st.y*2.6));A(cylY(st-vec3(0,2.4,0),11.2,1.5),CORAL);A(cone(st,vec3(8.,2,-6),vec3(17,-3,-8),2.,3.),CORAL,.06);A(cone(st,vec3(8.,2,-6),vec3(14,-7,-8),2.,2.6),CORAL,-.04);ch=2.6;
  vec3 oa=p-vec3(-30,20,11);oa.xy=rot(.1)*oa.xy;A(cap(oa,vec3(0,-20,0),vec3(0,28,0),1.6),WOOD,.1);A(rbox(oa-vec3(0,33,0),vec3(5.4,10,1.5),1.2),WOOD,.1+(abs(oa.x)<.7?-.2:0.));A(sph(p-vec3(-28.6,20,11),3.6),GLASS,.14);A(ell(p-vec3(6,.2,16),vec3(26,1.,12)),GLASS,.1);
#endif
#if WHO==42
  // a scarecrow: a pole up the back of the waistcoat, straw at both cuffs, a hat with a hole in it, and a firefly on one arm who isn't scared at all
  A(cap(p,vec3(0,-2,-11),vec3(0,50,-11),1.9),WOOD,.1*sin(p.y));A(cap(p,vec3(-37,25,-8),vec3(37,27,-8),1.7),WOOD,.1*sin(p.x));for(float i=-1.;i<2.;i+=2.)for(float j=0.;j<5.;j++)A(cone(p,vec3(i*34.,26.+i,-8),vec3(i*(41.+2.*h11(j)),21.+j*2.6,-8.+4.*sin(j*3.)),1.6,.5),ROPE,.15);
  vec3 sh=h-vec3(0,8.4,-1.);sh.xy=rot(-.12)*sh.xy;A(cylY(sh,17.4+1.4*sin(atan(sh.z,sh.x)*7.),.8)-.5,ROPE,.02+.14*sin(length(sh.xz)*2.2));A(cone(sh,vec3(0,1,0),vec3(2,13,0),10.6,4.),ROPE,.05+.1*sin(sh.y*2.4));A(cylY(sh-vec3(0,2.6,0),11.,1.5),LEAF);A(rbox(sh-vec3(-4.,7.,7.6),vec3(2.6,2.4,1.),.4),CORAL,.1);ch=4.;
  vec3 ff=p-vec3(31.,31.+.6*sin(t),-6);A(ell(ff,vec3(3.,3.6,3.)),INK,.3);A(ell(ff-vec3(1.4,-2.6,1.),vec3(2.8,2.6,2.6)),AMBERG,.4,1.);A(sph(ff-vec3(-1.,4.4,1),2.4),CORAL);for(float i=-1.;i<2.;i+=2.){A(sph(ff-vec3(-1.6+i*1.2,4.8,3.),.8),INK);A(ell(ff-vec3(3.,3.+i*2.,-2.),vec3(4.,1.,1.6)),WHITE,.1);}
#endif
#if WHO==56
  // second day on the trolley. A paper cap, a cloth over his arm, and an urn that's the same height as he is
  A(max(max(abs(h.z+1.)*1.3-7.+max(0.,h.y-9.)*.5,abs(h.x)-12.4-(h.y-9.)*.2),abs(h.y-12.6)-4.6)*.8,WHITE,.05+(abs(h.y-10.)<.8?-.3:0.));ch=3.4;
  vec3 tr=p-vec3(33,0,8);for(float i=0.;i<2.;i++){A(rbox(tr-vec3(0,11.+i*13.,0),vec3(17,1.,9.),.6),BRASS,.1);A(max(rbox(tr-vec3(0,12.6+i*13.,0),vec3(17.4,1.4,9.4),.6),-rbox(tr-vec3(0,14.+i*13.,0),vec3(16.,3.,8.),.4)),BRASS,.0);}for(float i=0.;i<4.;i++){vec2 c=vec2(i<2.?-15.:15.,mod(i,2.)<1.?-7.:7.);A(cylY(tr-vec3(c.x,17.,c.y),.9,13.),BRASS,-.05);A(cylZ(tr-vec3(c.x,3.2,c.y),3.2,.9),INK,.15);A(cylZ(tr-vec3(c.x,3.2,c.y),1.1,1.3),BRASS,.2);}
  vec3 u=tr-vec3(6,33,-1);A(cylY(u,6.6,7.),STEEL,.1);A(ell(u-vec3(0,7,0),vec3(6.8,3.6,6.8)),STEEL,.18);A(sph(u-vec3(0,11,0),1.5),WOODD);A(cap(u,vec3(-5,-4,4),vec3(-8,-4,6),1.),BRASS,.2);for(float i=0.;i<3.;i++){float k=fract(t/6.2832+i/3.);A(sph(u-vec3(2.*sin(k*6.+i),13.+k*13.,0),1.+1.7*k),WHITE,.2,.25);}
  for(float i=0.;i<3.;i++){vec3 c=tr-vec3(-11.+i*5.6,28.,4.);A(cone(c,vec3(0,-1,0),vec3(0,2,0),1.4,2.3),i==1.?CORAL:CREAM,.12);A(ell(c-vec3(0,-1.6,0),vec3(3.4,.6,3.)),CREAM,.05);}A(ell(tr-vec3(-6,17,1),vec3(6.,3.,5.)),ROPE,.12);A(ell(tr-vec3(5,17,1),vec3(5.,2.6,4.4)),AMBERG,-.1);A(rbox(p-vec3(-17,21,13),vec3(2.4,7,.9),.6),WHITE,.12+(abs(p.y-17.)<.8?-.3:0.));
#endif
#if WHO==49
  // he's the echo now. He has the ears for it: big headphones, a brass horn, and a list of what's been said so far
  for(float i=-1.;i<2.;i+=2.){A(cylX(h-vec3(i*12.6,1.,0),6.2,2.6)-.8,CORAL,.04);A(cylX(h-vec3(i*15.6,1.,0),3.4,.8),BRASS,.15);}A(max(abs(length(vec2(h.x,h.y-1.))-15.4)-1.3,max(-h.y+3.,abs(h.z)-2.)),INK,.34);ch=1.6;
  vec3 hn=p-vec3(-17,27.+.4*sin(t),17.);vec3 ax=normalize(vec3(-.86,.34,.38));float hl=dot(hn,ax);vec3 hr2=hn-ax*hl;A(max(abs(length(hr2)-1.8-pow(max(hl,0.)*.1,2.)*3.6)-.8,max(-hl-2.,hl-19.))*.7,BRASS,.1+.14*sin(atan(hr2.y,hr2.z)*8.));A(max(abs(length(hn.xy-vec2(-3.,-4.))-2.6)-.8,abs(hn.z)-1.),BRASS,-.1);A(sph(p-vec3(-18,22,16),3.4),GLASS,.14);
#endif
#if WHO==35
  // he's a crown now. A temporary one. He's had it on for nine years, and it's a size up
  vec3 cw=h-vec3(.4,7.4,-.4);cw.xy=rot(-.09+.02*sin(t))*cw.xy;float cl=pow(dot(cw.xz*cw.xz,cw.xz*cw.xz),.25),cv=clamp(cw.y/17.,0.,1.);A(smax(max(cl-12.6-3.*sin(cv*2.5),-cw.y),cw.y-14.-3.4*pow(abs(sin(3.1416*cw.x/16.6)),.7),2.4)*.7,BRASS,.06+(cw.y<2.2?.2:0.));A(cap(cw,vec3(14.,3.,4.),vec3(17.,-1.,6.),.5),ROPE);vec3 tg=cw-vec3(18.,-1.,6.);tg.xy=rot(.3)*tg.xy;A(rbox(tg-vec3(0,-3.,0),vec3(3.,3.8,.5),.3),PAPER,abs(tg.x)<1.8&&mod(tg.y+30.,2.)<.9?-.4:.14);ch=9.6;
  vec3 tb=p-vec3(27,5,14);A(rbox(tb,vec3(9,5,5),1.),CORAL,.04+(abs(tb.y-1.6)<.6?-.26:0.));A(max(abs(length(tb.xy-vec2(0,5.))-3.4)-.8,max(4.6-tb.y,abs(tb.z)-1.)),INK,.3);A(rbox(tb-vec3(0,1.6,5.),vec3(1.4,1.4,.6),.3),BRASS,.2);
#endif
  A(cylY(h-vec3(1,15.+ch,0),3.6,.8),BRASS,.05);A(cylY(h-vec3(1,18.+ch,0),1.7,3.),WHITE);A(cone(h,vec3(1,22.4+ch,0),vec3(1.+sin(t)*.8,26.6+ch,0),1.8,.4),AMBERG,.4,1.);}
#elif WHO==5||WHO==22||WHO==29||WHO==43||WHO==50||WHO==57
void model(vec3 p){float t=P[0],ra=max(0.,sin(t))*.05;
  // an old chest, half sunk in the moss, humming. The lock does the talking
  vec3 q=p;
#if WHO==50
  q=vec3(-p.x,70.-p.y,p.z);q.xy=rot(.05*sin(t))*q.xy;
#endif
  q.xy=rot(-.05)*q.xy;vec3 b=q-vec3(0,12,0);float bx=rbox(b,vec3(27,12.5,16),2.);A(bx,WOOD,(mod(b.y+30.,6.)<.9?-.3:0.)+.12*(n3(vec3(b.x*.12,b.y*.8,b.z*.12))-.5));
  vec3 l=q-vec3(0,24.6,-16);l.yz=rot(ra)*l.yz;l-=vec3(0,0,16);float ld=max(length(vec2(l.y*1.15,l.z))-16.6,max(-(l.y-.6),abs(l.x)-27.6));A(ld,WOOD,.08+(mod(atan(l.y,l.z)*6.,1.)<.14?-.3:0.)+.12*(n3(vec3(l.x*.12,l.y,l.z)*.8)-.5));
  A(box(q-vec3(0,24.9,1),vec3(26,1.,15.6)),AMBERG,.4,.9);
  for(float i=-1.;i<2.;i++){float x=i*19.;if(i==0.)continue;A(max(rbox(b,vec3(28,13.2,16.8),2.4),abs(b.x-x)-2.6),BRASS,-.08);A(max(max(length(vec2(l.y*1.15,l.z))-17.6,-(l.y-.4)),abs(l.x-x)-2.6),BRASS,0.);A(sph(b-vec3(x,8,17),1.3),BRASS,.25);A(sph(b-vec3(x,-6,17),1.3),BRASS,.25);}
  A(max(rbox(b,vec3(28,13.2,16.8),2.4),abs(abs(b.y)-11.4)-1.8),BRASS,-.12);
  // the lock: two eyes, a keyhole for a mouth, and no intention of opening
  vec3 k=q-vec3(-1.,18.-ra*20.,20.4);A(max(abs(length(k.xy-vec2(0,8.))-5.6)-1.5,max(abs(k.z)-1.6,-(k.y-7.))),STEEL,.05);A(rbox(k,vec3(9.4,8.6,3.4),3.),BRASS,.12);A(torZ(k-vec3(0,0,3.4),0.1,.1),BRASS);
  for(float i=-1.;i<2.;i+=2.){vec3 e=k-vec3(i*4.2,2.6,3.6);A(sph(e,2.7),EYEW,.1);A(sph(e-vec3(-.7,.1+.5*sin(t),1.8),1.3),INK,-.3);A(cap(k,vec3(i*7.,7.-.4*sin(t),5.6),vec3(i*1.8,5.2,6.2),.9),WOODD,-.1);}
  A(min(sph(k-vec3(0,-2.6,3.),1.9),cone(k,vec3(0,-3,3.6),vec3(0,-6.4,3.6),1.1,1.9)),INK,-.35);
#if WHO==57
  // it has a label, two straps, a sun hat, and somewhere to be. It's packed itself, mostly
  for(float i=-1.;i<2.;i+=2.)A(max(max(rbox(b-vec3(0,2.,0),vec3(28.6,16.,17.4),4.),abs(b.x-i*9.5)-1.9),-(k.z+3.5)*0.-1e3),LEATHER,.05);
  vec3 lb=p-vec3(-31,16.+.4*sin(t),12);lb.xy=rot(.2+.08*sin(t))*lb.xy;A(cap(p,vec3(-26,26,10),vec3(-30,24,12),.7),ROPE);A(rbox(lb,vec3(5.4,8.,.7),.6),PAPER,.12+(abs(lb.x)<3.6&&mod(lb.y+20.,3.4)<1.&&lb.y<4.?-.5:0.));A(cylZ(lb-vec3(0,6,.5),1.3,.7),CORAL);
  vec3 st=p-vec3(5,45.+ra*60.,-2);st.xy=rot(-.14)*st.xy;A(cylY(st,19.+1.2*sin(atan(st.z,st.x)*6.+t*.0),.8)-.5,ROPE,.06+.12*sin(length(st.xz)*2.2));A(max(ell(st,vec3(10.6,10.,10.6)),-st.y),ROPE,.1+.1*sin(st.y*2.4));A(cylY(st-vec3(0,2.4,0),11.,1.5),TEAL);A(sph(st-vec3(-8,3,7.4),2.6),CORAL,.15);
  for(float i=0.;i<3.;i++){vec3 q1=b-vec3(i<1.?18.:i<2.?-19.:20.,i<1.?-6.:i<2.?-6.4:6.,16.6);q1.xy=rot(i-1.)*q1.xy;A(i==1.?cylZ(q1,4.6,.8):rbox(q1,vec3(4.6,3.2,.8),.5),i<1.?TEAL:i<2.?AMBERG:CORAL,.08+(length(q1.xy)<1.6?.4:0.));}A(cap(p,vec3(24,2,14),vec3(31,-.5,18),1.8),CORAL,abs(fract(p.x*.3)-.5)<.2?.3:0.);
#endif
#if WHO==50
  // it's trying it the way the bats do. A bone arch, a chain, and a bat on each side being supportive
  for(float i=-1.;i<2.;i+=2.){float v=clamp(p.y/104.,0.,1.);A((length(vec2(p.x-i*(51.-51.*pow(v,3.4)),p.z+4.))-5.+1.6*v)*.5+max(0.,p.y-107.)+max(0.,-p.y-.5),BONE,.05+.07*sin(p.y*.5));A(cap(p,vec3(i*17.,68,0),vec3(i*2.,100.,-2.),1.3),STEEL,.1+.3*step(.5,fract(p.y*.24)));}A(sph(p-vec3(0,104,-4),5.4),BONE,.18);
  for(float i=-1.;i<2.;i+=2.){vec3 u=(vec3(p.x,p.y,p.z)-vec3(i*(39.-(i>0.?2.:0.)),64.+sin(t+i)*.6,4.))/.8;A(ell(u-vec3(0,-9,0),vec3(4.4,6.6,3.6))*.8,BARK,.06);A(max(ell(u-vec3(0,-8.6,1),vec3(5.6,6.8,4.)),-(abs(u.x)-1.+max(0.,-u.y-9.)*.3))*.8,LILAC,-.2);vec3 v=u-vec3(0,-16.6,.8);A(sph(v,3.8)*.8,BARK,.14);for(float j=-1.;j<2.;j+=2.){A(cone(v,vec3(j*2.2,-2,0),vec3(j*3.8,-6.6,0),1.7,.4)*.8,BARK,.06);A(sph(v-vec3(j*1.6,.2,3.2),1.1)*.8,EYEW,.2);A(sph(v-vec3(j*1.6-i*.4,.2,4.),.6)*.8,INK);}A(cap(u,vec3(0,0,0),vec3(0,-4,0),1.2)*.8,WOODD);}
  A(rbox(p-vec3(-9,1.2,16),vec3(4.4,1.,2.8),.5),PAPER,.1);A(cylY(p-vec3(4,.8,20),2.2,.6),AMBERG,.2);A(cap(p,vec3(12,1,14),vec3(18,1,18),1.),STEEL,.2);
#endif
#if WHO==43
  // somebody has planted it, and watered it in. Two stones round the edge are its neighbors, and a label says what it'll be
  A(smax(ell(p-vec3(0,1,2),vec3(44,8.+1.2*n3(vec3(p.xz*.2,1.)),29)),-(p.y+.4),1.)*.85,WOODD,-.1+.24*(n3(p*.35)-.5));for(float i=0.;i<11.;i++){float a=i*.5712;A(rock(p-vec3(cos(a)*43.,1.,2.+sin(a)*28.),4.6,i),STONE,.1);}
  for(float i=0.;i<3.;i++){vec3 g=p-vec3(-31.+i*31.,4,23.-abs(i-1.)*7.);if(i==1.)continue;A(cap(g,vec3(0,0,0),vec3(0,6.,0),.9),LEAF);A(ell(g-vec3(2.6,7.,0),vec3(3.,1.5,1.6)),LEAF,.2);A(ell(g-vec3(-2.6,6.4,0),vec3(3.,1.5,1.6)),LEAF,.1);}
  vec3 sp=q-vec3(8,41,2);A(cone(sp,vec3(0,-3,0),vec3(1.+sin(t)*.6,9,0),1.8,1.),LEAF);A(ell(sp-vec3(6.,10.+sin(t)*.5,0),vec3(6.,2.2,3.)),LEAF,.15);A(ell(sp-vec3(-4.,10.,0),vec3(5.,2.,3.)),LEAF,.05);
  vec3 lb=p-vec3(-37,0,14);A(cap(lb,vec3(0,0,0),vec3(0,14,0),1.),WOOD);A(rbox(lb-vec3(0,17,0),vec3(6.4,4.6,.9),.5),PAPER,.14+(abs(lb.y-18.4)<.6&&abs(lb.x)<4.6||abs(lb.y-15.8)<.6&&abs(lb.x+1.)<3.4?-.5:0.));
  vec3 wc=p-vec3(41,8,17);A(cylY(wc,6.6,6.)-.6,STEEL,-.02+(abs(wc.y-3.)<.7?.2:0.));A(cone(wc,vec3(5,-2,0),vec3(16,8,2),2.2,1.4),STEEL,.05);A(ell(wc-vec3(17,9,2.2),vec3(2.4,3.6,3.6)),STEEL,.15);A(max(abs(length(wc.xy-vec2(-5,3.))-6.)-1.,max(wc.x+4.,abs(wc.z)-1.2)),STEEL,.1);
#endif
#if WHO==29
  // the same chest again. It has been all the way round by water, and it has picked some things up
  float wt=max(length((p.xz-vec2(0,4))/vec2(44,28))-1.,0.)*28.;A(max(wt,abs(p.y-3.6-.7*sin(p.x*.22+t)-.6*sin(p.z*.4-t))-1.1)*.7,GLASS,.02+.22*step(.7,sin(length((p.xz-vec2(0,4))*vec2(1,1.5))*.5-t)));for(float i=0.;i<7.;i++){vec3 s=q-vec3(-24.+i*8.+3.*h11(i),8.+9.*h11(i+3.),16.4);if(abs(s.x)<4.&&abs(q.x+1.)<9.)continue;A(max(cone(s,vec3(0,0,-1),vec3(0,0,2.4),2.8,1.3),-(length(s.xy)-.8)),BONE,.05);}
  A((ell(p-vec3(16,28,4),vec3(13,2.2,12))-1.4*n3(p*.5))*.6,MOSS,.2*(n3(p*.6)-.5));for(float i=0.;i<4.;i++)A(cone(p,vec3(8.+i*5.,27,16.5),vec3(7.+i*5.6,14.-6.*h11(i),19.),1.9,.8),MOSS,.05);
  // a crab, who was here first
  vec3 cb=p-vec3(-15.+1.6*sin(t),32.4,4);A(ell(cb,vec3(6.4,3.6,4.6)),CORAL,.1);for(float i=-1.;i<2.;i+=2.){A(cap(cb,vec3(i*2.,3,3),vec3(i*2.4,6.4,3.4),.6),CORAL);A(sph(cb-vec3(i*2.4,7.2,3.6),1.5),EYEW,.2);A(sph(cb-vec3(i*2.4-.4,7.2,4.6),.8),INK);A(cap(cb,vec3(i*5.,1,2),vec3(i*9.4,4.+sin(t+i),4),1.1),CORAL);A(max(sph(cb-vec3(i*10.,6.2+sin(t+i),4.),3.),-(abs(cb.x-i*10.)-.8+max(0.,6.6+sin(t+i)-cb.y)*3.)),CORAL,.16);}
#elif WHO==22
  // the same chest, further up and frozen in to the hinges; somebody has had a go at the ice
  float ic=rock((p-vec3(4,4,2))*vec3(.62,1.15,.9),25.,3.);ic=smin(ic*.9,ell(p-vec3(14,5,8),vec3(24,11,18)),5.);A(max(ic,-(p.y+.5)),GLASS,.06+.1*(n3(p*.2)-.5)-(abs(n3(p*.11)-.5)<.025?.25:0.),.12);float sn=max(min(ld,bx)-2.6-1.6*n3(p*.3),-(p.y-34.+abs(p.x+4.)*.12-3.*n3(p*.2)));A(sn*.6,SNOW,.08);
  for(float i=0.;i<6.;i++){float x=-23.+i*9.+2.*h11(i);A(cone(p,vec3(x,25,18.),vec3(x,18.-9.*h11(i+4.),18.6),1.8,.3),GLASS,.24,.15);}
#elif WHO!=50
  // moss over one corner, two mushrooms, somebody's earlier attempts
  float mo=max(min(ld,bx)-1.2-3.*n3(p*.35),-(p.x+p.y*.35-29.-9.*n3(p*.16)));A(mo*.6,MOSS,.3*(n3(p*.5)-.5));for(float i=0.;i<2.;i++){vec3 s=p-vec3(31.+i*6.,0,9.-i*8.);A(cone(s,vec3(0,-1,0),vec3(0,7.+i*4.,0),2.2,1.6),CREAM);A(max(ell(s-vec3(0,7.+i*4.,0),vec3(6.,5.,6.)),-(s.y-6.4-i*4.)),i<1.?CAPT:CAPR,.05);}
#endif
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
#elif WHO==7||WHO==8||WHO==25||WHO==26
void model(vec3 p){float w=sin(P[0]),b=abs(cos(P[0]))*1.2;p/=.8;vec3 q=p-vec3(0,b,0);
  // someone who lives there: a tooth, in a scarf and whatever keeps the damp off
  for(float i=-1.;i<2.;i+=2.){vec3 f=vec3(i*3.6,1.6+max(0.,i*w)*2.,i*w*4.);A(cap(p,vec3(i*3.6,8.+b,0),f+vec3(0,1,0),2.),ENAMEL2,-.06);A(ell(p-f-vec3(0,0,1.2),vec3(2.8,2.,3.8)),WHO==7||WHO==26?WOODD:CORAL,.1);}
  float d=rbox(q-vec3(0,14.5,0),vec3(9.,8.4,7.6),5.);for(float i=-1.;i<2.;i+=2.)d=smin(d,ell(q-vec3(i*4.6,21.6,0),vec3(4.8,4.2,6.)),3.);A(d,ENAMEL2,.12+.08*(n3(q*.3)-.5));
  for(float i=-1.;i<2.;i+=2.){A(ell(q-vec3(-.8+i*3.2,17.4,7.4),vec3(1.1,1.7,1.1)),INK,-.3);A(ell(q-vec3(-.8+i*5.6,14.8,6.6),vec3(1.5,1.,1.3)),PINK,.1);}A(ell(q-vec3(-.8,14.6,7.8),vec3(1.3,.8,.8)),MOUTH);
  A(rbox(q-vec3(0,10.4,0),vec3(9.8,1.9,8.4),1.8),WHO==7?CORAL:TEAL,mod(q.x+q.z+40.,4.)<1.6?-.22:.05);A(cap(q,vec3(5,10,7.4),vec3(6,4.5,8.4),1.7),WHO==7?CORAL:TEAL,0.);
  for(float i=-1.;i<2.;i+=2.){vec3 ha=vec3(i*10.4,8.4,-i*w*4.+2.);A(cap(q,vec3(i*8.,12.4,0),ha,1.9),ENAMEL2,-.04);}
#if WHO==7
  vec3 c=q-vec3(.4,22.6,0);A(max(ell(c,vec3(12.6,9.6,11.6)),-(c.y-.8)),CAPR,.03);for(float i=0.;i<6.;i++){float a=i*2.4+.8,e=.4+.5*fract(i*.37);A(ell(c-vec3(cos(a)*cos(e),sin(e),sin(a)*cos(e))*vec3(12.4,9.4,11.4),vec3(1.7)),CREAM,.12);}
  lamp0((q-vec3(-10.8,2.2,5.+w*3.))/.55);
#elif WHO>=25
  // up in the snow: a hood with fur round it, and skis, or a tray of something from Dot's
  vec3 c=q-vec3(0,17.,-.8);A(max(ell(c,vec3(12.2,12.,11.4)),-max(-(c.z-2.2),length((c.xy-vec2(-.6,-.6))*vec2(1.,1.05))-8.4)),WHO==25?CORAL:BLUEG,.02);A(torZ(c-vec3(-.6,-.6,7.2),9.2,2.4),CREAM,.1+.3*(n3(q*1.2)-.5));
#if WHO==25
  A(cap(q,vec3(9,-2,-3),vec3(12,31,-5),1.1),WOOD,.1);A(cap(q,vec3(12,-2,-3),vec3(8,31,-5),1.1),CAPT,.1);
#else
  vec3 y=q-vec3(-9.,9.,9.);A(rbox(y,vec3(6.4,.9,4.6),.5),WOOD,.1);for(float i=0.;i<3.;i++)A(ell(y-vec3(-3.6+i*3.6,2.2,0),vec3(2.1,1.8,2.4)),ROPE,.12);
#endif
#else
  vec3 c=q-vec3(0,18.,-.6);A(max(ell(c,vec3(11.4,10.6,10.4)),-max(-(c.z-1.6),length(c.xy-vec2(-.6,-1.))-8.6)),LILAC,.05+.07*sin(atan(c.y,c.x)*9.));A(ell(q-vec3(10.6,5.4,4.-w*3.),vec3(4.6,3.6,3.8)),ROPE,.14*sin(q.y*3.));A(sph(q-vec3(9.4,8.6,4.-w*3.),2.),CORAL,.15);A(sph(q-vec3(12.2,8.4,4.-w*3.),1.9),AMBERG,.1);A(max(abs(length(q.xy-vec2(10.6,7.6))-4.2)-.6,abs(q.z-4.+w*3.)-.8),ROPE,.05);
#endif
  R.x*=.8;}
#elif WHO==2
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
#elif WHO==20
// two papillae on one rope, with one map, and two ideas about which way is up
void climber(vec3 p,float s,float t,float say){
  vec3 q=p;q.xy=rot(-s*.07*say)*q.xy;float hh=30.+sin(t)*.8;float b=cone(q,vec3(0,5,0),vec3(0,hh,0),11.,4.);b=smin(b,ell(q-vec3(0,4,0),vec3(12.4,5.6,11.)),4.);b=smax(b,-(q.y+.4),1.5);A(b,s<0.?PINK:GUM,.1);
  A(max(b-1.5,max(-(q.y-1.2),q.y-14.5)),s<0.?CORAL:BLUEG,.03+(abs(q.x+1.)<.8&&q.z>0.?-.25:0.)+(abs(mod(q.y+20.,5.)-2.5)<.5?-.12:0.));A(torY(q-vec3(0,14.8,0),9.6,2.4),CREAM,.05+.3*(n3(q*1.1)-.5));A(torY(q-vec3(0,7.,0),12.8,1.1),ROPE,mod(atan(q.z,q.x)*7.,2.)<1.?-.12:.12);
  for(float i=-1.;i<2.;i+=2.){vec3 e=q-vec3(-1.4+i*3.6,20.8,7.);A(sph(e,3.),EYEW,.12);A(sph(e-vec3(s*-.9,.3,2.),1.4),INK,-.3);A(sph(e-vec3(-1.,1.2,2.9),.6),WHITE,.6,.3);A(cap(q,vec3(-1.4+i*6.2,25.8+say,7.4),vec3(-1.4+i*1.6,24.4-say*.6,9.),.8),MOUTH,-.1);A(cylZ(q-vec3(-1.+i*3.,28.6,6.4),2.8,1.2)-.4,s<0.?BRASS:STEEL,.05);A(sph(q-vec3(-1.+i*3.,28.6,7.4),1.9),TEAL,.25,.15);}
  A(ell(q-vec3(-1.4,16.4,8.6),vec3(2.2,.6+1.6*say,1.6)),MOUTH,-.25);
  vec3 u=vec3(s*-15.,s<0.?20.+16.*say:14.-9.*say,7.);A(cap(q,vec3(s*-9.,11,3),u,2.6),s<0.?CORAL:BLUEG,.05);A(sph(q-u,3.1),s<0.?TEAL:AMBERG,.05);A(cap(q,u,u+vec3(s*-1.,s<0.?5.:-5.,1.),1.4),s<0.?TEAL:AMBERG,.05);A(cap(q,vec3(s*9.,11,3),vec3(s*13.,4,7),2.5),s<0.?CORAL:BLUEG,-.05);A(sph(q-vec3(s*13.,3.4,7.4),3.),s<0.?TEAL:AMBERG);
  if(s<0.){vec3 a=p-vec3(-17,0,3);A(cap(a,vec3(0,0,0),vec3(-3,33,0),1.1),WOOD);A(cap(a,vec3(-9,31,0),vec3(4,35,0),1.3),STEEL,.1);}else{A(rbox(p-vec3(3,13,-13),vec3(8.5,10,5),2.6),MOSS,.05+(abs(p.y-14.)<.7?-.25:0.));A(cylX(p-vec3(3,25,-13),3.4,9.),CREAM,.05);}}
void model(vec3 p){float t=P[0],a=clamp(.5+.9*sin(t),0.,1.);climber(p-vec3(-29,0,0),-1.,t,a);climber(p-vec3(29,0,-4),1.,t+3.,1.-a);
  float x=p.x/20.;A(max(length(vec2(p.y-2.6-4.*x*x+.6*sin(p.x*.6),p.z-9.))-1.1,abs(p.x)-19.)*.8,ROPE,mod(p.x+40.,3.)<1.5?-.12:.12);vec3 m=p-vec3(0,1.2,17);A(rbox(m,vec3(9.5,.5,6.5),.4),PAPER,.1);A(max(rbox(m-vec3(0,.3,0),vec3(9.5,.5,6.5),.4),abs(m.z-2.*sin(m.x*.7))-.7),CORAL);
  A(cap(p,vec3(0,-1,-10),vec3(0,40,-10),1.5),WOODD,.05);lamp0(p-vec3(sin(t)*.4,43,-9));A(ell(p-vec3(0,.6,-10),vec3(7,3,5)),SNOW,.1);}
#elif WHO==23
void model(vec3 p){float t=P[0],br=sin(t)*.9;vec3 q=p;q.y/=1.+br*.008;
  // a yeti: mostly coat. One mitten, and a string that used to have two
  float b=smin(ell(q-vec3(0,24,0),vec3(26,25,20)),ell(q-vec3(0,50,2),vec3(18.5,17,16)),14.);for(float i=-1.;i<2.;i+=2.)b=smin(b,ell(q-vec3(i*11.,5,6),vec3(10.5,6.5,13.)),4.);b=smax(b,-(q.y+.3),2.);
  float al=0.;vec3 l1=vec3(-31,20.+br,14),r1=vec3(27,31.+sin(t+1.)*2.,17);float ar=min(cone(q,vec3(-20,38,2),l1,8.6,7.),cone(q,vec3(20,38,2),r1,8.6,7.));b=smin(b,ar,4.);
  float tuft=1.9*(n3(vec3(q.x*.4,q.y*.13+floor(q.x*.33)*.7,q.z*.4))-.3)+1.1*abs(sin(q.y*.36+3.*n3(vec3(q.xz*.25,2.))));A((b-tuft)*.72,SNOW,.08+.13*(n3(vec3(q.x*.3,q.y*.12,q.z*.3))-.5)+.05*step(40.,q.y));
  vec3 h=q-vec3(-3,49,18.);A(ell(h,vec3(13.6,11.4,6.)),WATER,.06);for(float i=-1.;i<2.;i+=2.){vec3 e=h-vec3(i*5.4,2.,4.6);A(sph(e,3.7),EYEW,.12);A(sph(e-vec3(-.8,-.6+.3*sin(t),2.4),1.9),INK,-.3);A(sph(e-vec3(-1.6,.8,3.4),.7),WHITE,.6,.3);A(cap(h,vec3(i*9.,8.4-i*.3,4.),vec3(i*2.6,7.4+i*.2,6.),1.3),SNOW,.1);A(ell(h-vec3(i*8.8,-3.,4.),vec3(2.2,1.3,1.4)),PINK,.1);}A(ell(h-vec3(0,-1.6,6.),vec3(2.4,1.7,1.6)),INK,.1);A(max(abs(length(h.xy-vec2(0,-8.))-3.)-.6,max(-(h.y+7.),abs(h.z-5.)-2.)),MOUTH,-.15);
  for(float i=-1.;i<2.;i+=2.)A(cone(q,vec3(i*10.,63,0),vec3(i*15.,71.+i,-1),3.6,1.2),ROPE,.05);
  // the mitten it has, and the hand the other one was on
  A(ell(q-l1-vec3(-1.,-4.4,1.),vec3(7.6,8.4,6.4)),CORAL,.06+(abs(mod(q.y+20.,6.)-3.)<.8?.2:0.));A(cap(q,l1+vec3(5,-2,3),l1+vec3(8.,-6,4.6),2.9),CORAL,.08);A(torY(q-l1-vec3(-.4,4.,0),6.6,2.),CREAM,.08);A(ell(q-r1-vec3(1,2.4,2),vec3(6.,6.4,4.8)),WATER,.06);for(float i=-1.;i<2.;i++)A(cap(q,r1+vec3(1.+i*3.4,6,3),r1+vec3(1.+i*4.4,12.-abs(i),4),1.9),WATER,.08);
  A(cap(q,vec3(-24,31,14),vec3(-9,37,20.5),.6),CORAL,.2);A(cap(q,vec3(-9,37,20.5),vec3(15,36,20),.6),CORAL,.2);A(cap(q,vec3(15,36,20),vec3(20,23.+sin(t)*1.,22),.6),CORAL,.2);A(sph(q-vec3(20,22.4+sin(t)*1.,22),1.2),CORAL,.2);
  // a lamp in the snow, and a line of holes it has already dug
  lamp0(p-vec3(-42,6,8));for(float i=0.;i<3.;i++)A(ell(p-vec3(33.+i*8.,.6,2.+i*6.),vec3(5.4,3.,4.4)),SNOW,.1);}
#elif WHO==24
void model(vec3 p){float t=P[0],br=sin(t)*.7;
  // a canary on strike: her cage has the door open, she's on an upturned bucket, and her sign says it all
  vec3 b=p-vec3(-2,20.+br*.4,0);float d=smin(ell(b,vec3(13.4,14.,12.4)),ell(b-vec3(-2,13.,1),vec3(10.4,9.8,10.)),7.);A(d,AMBERG,-.12+.09*(n3(b*.4)-.5));A(smax(ell(b-vec3(-3,-1,3),vec3(10.6,11.4,10.6)),-(b.y+20.),1.),CREAM,.08);vec3 tl=b-vec3(12,-7,-6);tl.xy=rot(.6)*tl.xy;A(ell(tl,vec3(12,3.4,4.6)),AMBERG,-.24);
  vec3 h=b-vec3(-2,13.4,1);for(float i=-1.;i<2.;i+=2.){vec3 e=h-vec3(-1.4+i*4.4,1.4,8.);A(ell(e,vec3(1.8,2.6,1.6)),INK,-.3);A(sph(e-vec3(-.6,1.,1.4),.75),WHITE,.6,.3);A(cap(h,vec3(-1.4+i*7.4,6.2,7.),vec3(-1.4+i*2.2,4.4,9.6),1.),WOODD,-.1);A(ell(h-vec3(-1.4+i*6.8,-2.,7.2),vec3(1.8,1.2,1.)),CORAL,.15);}
  float o=max(0.,sin(t*1.))*1.4;A(cone(h,vec3(-1.6,-1.+o*.4,8.),vec3(-3.6,-1.4+o,15.),3.,.6),CORAL,.12);A(cone(h,vec3(-1.6,-2.4-o*.3,8.),vec3(-3.,-3.2-o,13.),2.2,.5),CORAL,-.1);
  vec3 c=h-vec3(-.4,6.,-.6);A(max(ell(c,vec3(11.4,9.,11.)),-(c.y-.6)),BRASS,.02+(abs(c.x)<1.4?.14:0.));A(cylY(c-vec3(-.6,.8,1.6),12.6,.6)-.5,BRASS,-.08);A(cylZ(c-vec3(-1,4.6,10.),2.8,1.6),STEEL,.05);A(sph(c-vec3(-1,4.6,11.4),2.),AMBERG,.5,1.);
  // a wing round the sign, the other on her hip
  A(ell(b-vec3(-13,1.,5),vec3(4.,7.6,5.)),AMBERG,-.2);A(ell(b-vec3(12,-1.,4),vec3(3.6,7.4,5.4)),AMBERG,-.22);vec3 s=p-vec3(-23,0,8);s.xy=rot(-.03+.03*sin(t))*s.xy;A(cap(s,vec3(0,0,0),vec3(0,44,0),1.3),WOOD);vec3 bd=s-vec3(0,52,.6);A(rbox(bd,vec3(15,10,1.1),.6),PAPER,max(abs(bd.x)-13.4,abs(bd.y)-8.4)>0.?-.2:.1);
  float x=abs(length(bd.xy-vec2(6.4,0))-4.6)-.9;A(max(max(x,abs(bd.z-1.4)-.5),-1e3),CORAL,.05);A(max(box(bd-vec3(6.4,0,1.4),vec3(9,.8,.5)),length(bd.xy-vec2(6.4,0))-4.6),CORAL,.05);A(max(abs(abs(bd.y)-3.)-.8,max(abs(bd.x+6.4)-4.6,abs(bd.z-1.2)-.5)),INK,.1);A(max(abs(bd.y)-.8,max(abs(bd.x+7.4)-3.4,abs(bd.z-1.2)-.5)),INK,.1);
  for(float i=-1.;i<2.;i+=2.){A(cap(p,vec3(-3.+i*4.,9,4),vec3(-3.+i*4.6,6.2,10),1.1),CORAL);for(float j=-1.;j<2.;j++)A(cap(p,vec3(-3.+i*4.6,6.2,10),vec3(-3.+i*4.6+j*2.4,6,13),.8),CORAL,.08);}A(max(cone(p,vec3(-1,-1,0),vec3(-1,7,0),11.4,9.),abs(p.y-3.)-3.6),STEEL,-.05+(abs(p.y-3.)<.7?-.2:0.));
  // the cage, wide open, and a small stove with a kettle for the long afternoon
  vec3 g=p-vec3(27,14,-8);float an=atan(g.z,g.x),rr=length(g.xz);float dome=abs(max(length(vec2(rr,max(g.y-6.,0.)))-12.,-g.y-13.))-.7;A(max(dome,max(abs(sin(an*6.))*rr*.16-.8,-(max(abs(an-1.2)-.5,abs(g.y+2.)-8.))))*.7,BRASS,.05);A(cylY(g-vec3(0,-13,0),13.,1.2),BRASS,-.1);A(torY(g-vec3(0,6,0),12.,.8),BRASS,.05);A(torZ(g-vec3(0,20.5,0),2.6,.8),BRASS,.1);
  vec3 v=p-vec3(33,0,12);A(cylY(v-vec3(0,5,0),6.,5.),INK,.3);A(max(max(abs(v.x)-3.,abs(v.y-5.)-2.),abs(v.z-5.6)-1.),AMBERG,.4,1.);A(ell(v-vec3(0,13,0),vec3(5.,4.,5.)),CORAL,.05);A(cone(v,vec3(-4,13,0),vec3(-9,16,0),1.5,.8),CORAL,.05);A(sph(v-vec3(0,17.4,0),1.2),INK,.2);}
#elif WHO==27
// two papillae in one gondola, rowing, and facing each other to do it
void rower(vec3 p,float s,float t,float say){
  float ph=sin(t+(s<0.?0.:1.57));vec3 q=p;q.xy=rot(s*.16*ph)*q.xy;float hh=30.;float b=cone(q,vec3(0,5,0),vec3(0,hh,0),10.4,3.8);b=smin(b,ell(q-vec3(0,4,0),vec3(11.6,5.6,10.)),4.);b=smax(b,-(q.y+.4),1.5);A(b,s<0.?PINK:GUM,.1);A(max(b-1.3,max(-(q.y-1.),q.y-14.)),WHITE,mod(q.y+20.,4.6)<2.3?-.6:.05);A(torY(q-vec3(0,14.4,0),9.,2.),s<0.?CORAL:TEAL,.05);A(cap(q,vec3(4.*s,14,9),vec3(6.*s,8,11),1.8),s<0.?CORAL:TEAL,-.05);
  for(float i=-1.;i<2.;i+=2.){vec3 e=q-vec3(-s*2.6+i*3.4,20.6,7.);A(sph(e,3.),EYEW,.12);A(sph(e-vec3(-s*1.3,.2,1.9),1.4),INK,-.3);A(sph(e-vec3(-s*1.3-.6,1.1,2.7),.6),WHITE,.6,.3);A(cap(q,vec3(-s*2.6+i*6.,25.4-(i*s<0.?1.4:0.)*say,7.4),vec3(-s*2.6+i*1.6,24.4-(i*s<0.?1.8:.4),9.),.8),MOUTH,-.1);}A(ell(q-vec3(-s*2.6,16.2,8.6),vec3(2.2,.6+1.6*say,1.6)),MOUTH,-.25);
  vec3 st=q-vec3(0,hh+2.,0);A(cylY(st,9.6,.6)-.4,CREAM,.02+.1*sin(length(st.xz)*2.4));A(cylY(st-vec3(0,2.8,0),5.6,2.4)-.4,CREAM,.08);A(cylY(st-vec3(0,1.6,0),6.2,1.),s<0.?CORAL:TEAL);
  vec3 ha=vec3(-s*(11.+3.*ph),14.-2.*ph,11.);A(cap(q,vec3(-s*7.,13,4),ha,2.3),WHITE,-.1);A(sph(q-ha,2.8),s<0.?PINK:GUM,.1);A(cap(q,vec3(s*7.,13,4),ha+vec3(s*3.4,4.,0),2.3),WHITE,-.16);vec3 o=q-ha;o.xy=rot(s*(.55+.3*ph))*o.xy;A(cap(o,vec3(0,14,1),vec3(0,-20,1),1.2),WOOD,.08);A(rbox(o-vec3(0,-25,1),vec3(3.6,7.4,1.),.8),WOOD,.12);}
void model(vec3 p){float t=P[0],a=clamp(.5+.9*sin(t),0.,1.);p.y-=1.6+.8*sin(t);vec3 g=p-vec3(0,4,0);float u=g.x/54.,sh=13.*u*u*u*u+5.*u*u,w=13.*sqrt(max(0.,1.-u*u))+.4;vec3 q=g-vec3(0,sh,0);float ou=length(vec2(q.z/w*11.,min(q.y,0.)))-11.;float d=max(max(ou,q.y),abs(g.x)-53.6);d=max(d,-max(length(vec2(q.z/w*11.,min(q.y,0.)))-9.,-6.-q.y));A(d*.5,INK,.26+(q.y>-1.6?.16:0.)+(abs(q.y+4.)<.6?.22:0.));
  for(float i=-1.;i<2.;i+=2.){vec3 e=g-vec3(i*52.,17.,0);A(cone(e,vec3(-i*4.,-4,0),vec3(i*3.,10.,0),2.6,1.7),STEEL,.1);A(max(torZ(e-vec3(i*2.,12.,0),4.4,1.5),-(e.y-9.)),STEEL,.2);for(float j=0.;j<4.;j++)A(cap(e,vec3(i*1.4,1.+j*2.4,0),vec3(i*7.,1.6+j*2.4,0),.8),STEEL,.2);}
  rower(p-vec3(-23,2,0),-1.,t,a);rower(p-vec3(23,2,0),1.,t+3.,1.-a);A(rbox(p-vec3(0,6,0),vec3(5,2,8),1.4),CORAL,.05);lamp0((p-vec3(0,18.,-4))/.9);A(cap(p,vec3(0,4,-4),vec3(0,14,-4),.9),BRASS);
  float wt=max(length((p.xz-vec2(0,3))/vec2(62,24))-1.,0.)*24.;A(max(wt,abs(p.y+1.6-.6*sin(p.x*.2+t)-.5*sin(p.z*.4-t))-1.)*.7,GLASS,.02+.22*step(.72,sin(length((p.xz-vec2(0,3))*vec2(.6,1.5))*.55-t)));}
#elif WHO==30
void model(vec3 p){float t=P[0],br=sin(t)*.8,mo=.5+.5*sin(t*1.);vec3 q=p;q.y/=1.+br*.008;
  // the troll: all nose and lungs. He takes the toll in songs, his own
  float b=smin(ell(q-vec3(2,22,0),vec3(25,23,19)),ell(q-vec3(-2,47,3),vec3(20,15.5,16)),10.);for(float i=-1.;i<2.;i+=2.)b=smin(b,ell(q-vec3(i*11.+2.,4,6),vec3(10,5.5,12.)),4.);b=smax(b,-(q.y+.3),2.);b+=.9*(fbm(q*.12)-.5);vec3 h=q-vec3(-4,46,16);vec3 mq=h-vec3(0,-8.6,3.);float cav=ell(mq,vec3(9.,2.+6.4*mo,8.));b=smax(b,-cav,1.5);A(b*.9,cav<1.2?SPOT:MOSS,-.02+.16*(fbm(q*.16)-.5));A(max(cav+.8,h.z-6.),MOUTH,-.25);A(ell(mq-vec3(1,-2.-3.*mo,0),vec3(5,2.4,4)),CORAL,.05);A(cone(h,vec3(-5,-11.6-6.*mo,5.),vec3(-5.4,-6.-6.*mo,7.),2.4,1.),TOOTHY);A(cone(h,vec3(5,-11.4-6.*mo,5.),vec3(5.4,-6.4-6.*mo,7.),2.2,1.),TOOTHY);
  A(ell(h-vec3(-1.,.6,6.),vec3(8.4,7.2,9.)),MOSS,.18);for(float i=-1.;i<2.;i+=2.){A(max(abs(length((h.xy-vec2(i*8.4,6.6))*vec2(1.,1.2))-4.)-.8,max(-(h.y-6.),abs(h.z-1.6)-3.)),INK,-.1);A(ell(h-vec3(i*8.4,12.4+mo,1.4),vec3(6.4,2.4,3.)),ROPE,.2*sin(h.x*2.));A(cone(q,vec3(i*17.-2.,48,0),vec3(i*31.-2.,54.+2.*sin(t+i),-2),5.4,1.6),MOSS,.06);A(sph(h-vec3(i*13.,-3.,1.),3.4),CORAL,.0);}
  // a hat that was a bucket, and a scarf for the voice
  vec3 c=q-vec3(-1,60,0);c.xy=rot(.12)*c.xy;A(cone(c,vec3(0,-1,0),vec3(0,11,0),12.6,9.6),STEEL,-.02+(abs(mod(c.y+9.,8.)-4.)<.8?-.2:0.));A(max(abs(length(c.xy-vec2(0,4))-14.)-.8,max(c.y-6.,abs(c.z)-1.)),STEEL,.1);A(torY(q-vec3(0,34,2),18.4,4.2),AMBERG,-.3+.14*sin(atan(q.z,q.x)*16.));A(cone(q,vec3(9,33,19),vec3(14,14,22),4.,5.4),AMBERG,-.3+.14*sin(q.y*1.6));
  // a hand on the heart, the other out for the high note, and a hat of coins
  vec3 l1=vec3(-34.,44.+7.*mo,15.);A(smin(cone(q,vec3(-19,33,4),l1,7.,5.),sph(q-l1,6.4),3.),MOSS,.05);for(float i=-1.;i<2.;i++)A(cap(q,l1,l1+vec3(-6.,5.-i*4.,3.),2.2),MOSS,.1);A(cone(q,vec3(22,32,5),vec3(12,26,22),7.,5.4),MOSS,.02);for(float i=0.;i<3.;i++)A(cap(q,vec3(12,28.-i*3.6,22),vec3(4.,28.-i*3.6,24),2.3),MOSS,.1);
  vec3 k=p-vec3(-37,0,18);A(max(cylY(k-vec3(0,4,0),7.4,4.),-cylY(k-vec3(0,7,0),6.,5.)),INK,.3);A(cylY(k-vec3(0,.8,0),11.,.6),INK,.36);for(float i=0.;i<4.;i++)A(cylY(k-vec3(cos(i*2.)*3.,6.4+.6*i,sin(i*2.)*3.),2.4,.6),BRASS,.2);
  // the notes come out in brass
  for(float i=0.;i<2.;i++){float u=fract(t/6.283+i*.5);vec3 n=q-vec3(-26.-14.*u,60.+16.*u+i*4.,12.);A(ell(n,vec3(2.8,2.2,1.6)),BRASS,.3,.4);A(cap(n,vec3(2.2,0,0),vec3(2.2,9,0),.7),BRASS,.3,.4);A(cap(n,vec3(2.2,9,0),vec3(6.,6.6,0),.9),BRASS,.3,.4);}}
#elif WHO==31
void model(vec3 p){float t=P[0];p.y-=1.4+.9*sin(t);p.xy=rot(.025*sin(t+1.))*p.xy;
  // a swan, and there's a seat in it, and pedals. It would rather not discuss them
  vec3 q=p-vec3(6,10,0);float d=ell(q,vec3(31,14,18));float hol=ell(q-vec3(6,10,0),vec3(17,12.,11.5));d=smax(d,-hol,1.6);vec3 tl=q-vec3(29,7,0);tl.xy=rot(.6)*tl.xy;d=smin(d,ell(tl,vec3(12,5,7)),6.);
  vec3 a=vec3(-24,4,0),b1=vec3(-34,22,0),b2=vec3(-23.,38.,0),b3=vec3(-29.,50.+sin(t)*.6,0);float nk=smin(cone(q,a,b1,9.,6.4),cone(q,b1,b2,6.4,5.2),4.);nk=smin(nk,cone(q,b2,b3,5.2,5.4),4.);d=smin(d,nk,7.);vec3 h=q-b3-vec3(-3.,2.,0);d=smin(d,ell(h,vec3(9.4,7.8,7.6)),3.);A(d*.9,WHITE,-.14+.08*(n3(q*.2)-.5)+(abs(q.y+3.)<.7&&abs(q.x-2.)<34.?-.16:0.));
  for(float i=-1.;i<2.;i+=2.)for(float j=0.;j<3.;j++){vec3 w=q-vec3(6.+j*7.,3.+j*3.4,i*(17.-j*1.2));w.xy=rot(.35+j*.08)*w.xy;A(ell(w,vec3(17.-j*2.6,6.6-j*.8,3.2)),WHITE,-.05-.08*j+(mod(w.x+40.,5.)<.9?-.18:0.));}
  // the beak, the mask, one eye that has seen itself in the water; a crown of gold paint
  A(cone(h,vec3(-6.,-1.,0),vec3(-17.,-4.,0),4.6,2.),AMBERG,-.18);A(ell(h-vec3(-7.,1.8,0),vec3(4.4,3.8,5.)),INK,.1);for(float i=-1.;i<2.;i+=2.){A(ell(h-vec3(-3.6,2.4,i*6.4),vec3(2.2,2.8,1.4)),INK,-.1);A(sph(h-vec3(-4.2,3.4,i*7.6),.8),WHITE,.6,.3);A(cap(h,vec3(-6.4,6.,i*6.),vec3(-1.4,6.6,i*6.6),.7),INK);}
  for(float i=0.;i<5.;i++){float an=i*1.257;A(cone(h,vec3(1.+cos(an)*4.,7.,sin(an)*4.),vec3(1.+cos(an)*5.,12.,sin(an)*5.),1.4,.5),BRASS,.2);}A(torY(h-vec3(1,7.2,0),4.2,1.1),BRASS,.1);
  // the seat, the pedals, the number: 7
  A(rbox(q-vec3(12,6.6,0),vec3(6.,1.6,8.4),1.),CORAL,.05);A(rbox(q-vec3(18.6,13,0),vec3(1.8,7.,8.4),1.2),CORAL,.1);for(float i=-1.;i<2.;i+=2.){float ph=t+i*1.57;vec3 pd=vec3(-5.+4.*cos(ph),9.+4.*sin(ph),i*5.);A(cap(q,vec3(-5,9,i*3.),pd-vec3(0,0,i*1.),.8),STEEL,.1);A(rbox(q-pd,vec3(2.6,.9,2.4),.4),CORAL,.1);}A(cap(q,vec3(-5,9,-4),vec3(-5,9,4),1.),STEEL);
  vec3 n=q-vec3(-14,-2.,17.4);A(max(length(n.xy)-6.,abs(n.z)-2.6),TEAL,.1);A(max(min(max(abs(n.y-2.4)-.8,abs(n.x)-2.4),max(abs(n.x-1.+(2.4-n.y)*.3)-.8,abs(n.y)-3.)),abs(n.z-2.6)-.6),WHITE,.2);
  float wt=max(length((p.xz-vec2(4,0))/vec2(50,27))-1.,0.)*27.;A(max(wt,abs(p.y-.4-.6*sin(p.x*.2+t)-.5*sin(p.z*.4-t))-1.)*.7,GLASS,.02+.22*step(.72,sin(length((p.xz-vec2(4,0))*vec2(.7,1.4))*.55-t)));}
#elif WHO==32||WHO==33
void model(vec3 p){float w=sin(P[0]),b=abs(cos(P[0]))*1.2;p/=.8;vec3 q=p-vec3(0,b,0);
  // the people here: teeth, dressed for a boat (32), or for a party that has been going on for some time (33)
  for(float i=-1.;i<2.;i+=2.){vec3 f=vec3(i*3.6,1.6+max(0.,i*w)*2.,i*w*4.);A(cap(p,vec3(i*3.6,8.+b,0),f+vec3(0,1,0),2.),ENAMEL2,-.06);A(ell(p-f-vec3(0,0,1.2),vec3(2.8,2.,3.8)),INK,.3);}
  float d=rbox(q-vec3(0,14.5,0),vec3(9.,8.4,7.6),5.);for(float i=-1.;i<2.;i+=2.)d=smin(d,ell(q-vec3(i*4.6,21.6,0),vec3(4.8,4.2,6.)),3.);A(d,ENAMEL2,.12+.08*(n3(q*.3)-.5));for(float i=-1.;i<2.;i+=2.){A(ell(q-vec3(-.8+i*3.2,17.4,7.4),vec3(1.1,1.7,1.1)),INK,-.3);A(ell(q-vec3(-.8+i*5.6,14.8,6.6),vec3(1.5,1.,1.3)),PINK,.1);}A(ell(q-vec3(-.8,14.6,7.8),vec3(1.3,.8,.8)),MOUTH);
  for(float i=-1.;i<2.;i+=2.)A(cap(q,vec3(i*8.,12.4,0),vec3(i*10.4,8.4,-i*w*4.+2.),1.9),WHO==32?WHITE:LILAC,-.04);
#if WHO==32
  A(max(d-.8,q.y-12.6),WHITE,mod(q.y+20.,3.6)<1.8?-.6:.05);A(rbox(q-vec3(0,12.4,0),vec3(9.4,1.2,8.),1.),CORAL,.05);vec3 c=q-vec3(.2,25.2,0);A(cylY(c,12.4,.5)-.4,CREAM,.02+.1*sin(length(c.xz)*2.4));A(cylY(c-vec3(0,2.8,0),7.,2.3)-.4,CREAM,.08);A(cylY(c-vec3(0,1.5,0),7.7,1.),CORAL);A(cap(q,vec3(11,-2,-1),vec3(13,33,-3),1.),WOOD,.1);
#else
  A(max(cone(q,vec3(0,2,-1),vec3(0,14,-1),12.4,9.4),-(q.z+.5-abs(q.x)*.2)*-1.),LILAC,-.1+.12*sin(atan(q.z,q.x)*9.));vec3 m=q-vec3(-.8,17.6,7.6);A(max(ell(m,vec3(7.4,4.,2.6)),-min(length(m.xy-vec2(-3.2,0))-1.7,length(m.xy-vec2(3.2,0))-1.7)),BRASS,.12);A(cone(q,vec3(-.8,16.,9.),vec3(-3.4,12.,15.),2.2,.6),WHITE,-.05);for(float i=-1.;i<2.;i++)A(cone(q,vec3(4.+i*1.4,22,6),vec3(8.+i*4.,33.-abs(i)*2.,3),1.6,.6),i==0.?TEAL:CORAL,.1);vec3 c=q-vec3(0,24.,-1);A(max(ell(c,vec3(12.6,3.6,10.)),-(c.y+1.)),INK,.3);
#endif
  R.x*=.8;}
#elif WHO==34
// two papillae on a girder, balanced on a crown. Whoever's up says it's the other one's turn
void model(vec3 p){float t=P[0],a=clamp(.5+.9*sin(t),0.,1.),an=.15*sin(t);
  vec3 c=p;float l=pow(dot(c.xz*c.xz,c.xz*c.xz),.25),u=clamp(c.y/22.,0.,1.);float d=max(l-17.-4.*sin(u*2.4),-c.y);float cu=pow(abs(sin(3.1416*c.x/22.)),.7);A(smax(d,c.y-19.-3.*cu,3.)*.7,BRASS,.02+(c.y<2.4?.2:0.));
  vec3 q=p-vec3(0,24,0);q.xy=rot(an)*q.xy;A(rbox(q-vec3(0,3.4,0),vec3(52,1.1,8),.4),INK,.36);A(rbox(q-vec3(0,-3.4,0),vec3(52,1.1,8),.4),INK,.3);A(rbox(q,vec3(51.6,3.6,1.4),.4),INK,.16);for(float i=0.;i<9.;i++)A(sph(q-vec3(-48.+i*12.,3.6,7.),1.),BRASS,.2);
  papb(q-vec3(-37,5,0),-1.,t,a);papb(q-vec3(37,5,0),1.,t+3.,1.-a);
  // the lunch they brought to share, in the exact middle, where neither will reach for it
  vec3 b=q-vec3(0,9,1);A(rbox(b,vec3(7,4.4,5),1.2),TEAL,.05+(abs(b.y-1.)<.6?-.3:0.));A(rbox(b-vec3(0,.6,5.),vec3(1.4,1.4,.5),.3),BRASS,.2);A(max(abs(length(b.xy-vec2(0,4.))-3.)-.7,max(3.8-b.y,abs(b.z)-.8)),INK,.3);}
#elif WHO==36
// the box, on its way somewhere by crane. It has been told where, and it isn't saying
void model(vec3 p0){float t=P[0];vec3 p=p0-vec3(0,96,0);p.xy=rot(.055*sin(t))*p.xy;A(cap(p,vec3(0,12,0),vec3(0,-14,0),1.3),INK,.35);A(rbox(p-vec3(0,-18,0),vec3(5,5.4,4),1.4),CORAL,.05);A(max(torZ(p-vec3(0,-28,0),4.8,1.8),min(-p.x,p.y+28.))*.9,STEEL,.1);for(float i=-1.;i<2.;i+=2.)for(float j=-1.;j<2.;j+=2.)A(cap(p,vec3(0,-32,0),vec3(i*25.,-52,j*14.),1.1),ROPE,.1*sin(p.y*1.6+p.x));
  vec3 q=p-vec3(0,-84,0);vec3 b=q-vec3(0,12,0);float bx=rbox(b,vec3(27,12.5,16),2.);A(bx,WOOD,(mod(b.y+30.,6.)<.9?-.3:0.)+.12*(n3(vec3(b.x*.12,b.y*.8,b.z*.12))-.5));vec3 l=q-vec3(0,24.6,0);float ld=max(length(vec2(l.y*1.15,l.z))-16.6,max(-(l.y-.6),abs(l.x)-27.6));A(ld,WOOD,.08+(mod(atan(l.y,l.z)*6.,1.)<.14?-.3:0.)+.12*(n3(vec3(l.x*.12,l.y,l.z)*.8)-.5));A(box(q-vec3(0,24.9,1),vec3(26,1.,15.6)),AMBERG,.4,.9);
  for(float i=-1.;i<2.;i+=2.){float x=i*19.;A(max(rbox(b,vec3(28,13.2,16.8),2.4),abs(b.x-x)-2.6),BRASS,-.08);A(max(max(length(vec2(l.y*1.15,l.z))-17.6,-(l.y-.4)),abs(l.x-x)-2.6),BRASS,0.);A(sph(b-vec3(x,8,17),1.3),BRASS,.25);}A(max(rbox(b,vec3(28,13.2,16.8),2.4),abs(abs(b.y)-11.4)-1.8),BRASS,-.12);
  // the lock is looking down at you, for once
  vec3 k=q-vec3(-1.,18.,20.4);A(max(abs(length(k.xy-vec2(0,8.))-5.6)-1.5,max(abs(k.z)-1.6,-(k.y-7.))),STEEL,.05);A(rbox(k,vec3(9.4,8.6,3.4),3.),BRASS,.12);for(float i=-1.;i<2.;i+=2.){vec3 e=k-vec3(i*4.2,2.6,3.6);A(sph(e,2.7),EYEW,.1);A(sph(e-vec3(-.8+.6*sin(t),-.9,1.8),1.3),INK,-.3);A(cap(k,vec3(i*7.,6.6,5.6),vec3(i*1.8,6.,6.2),.9),WOODD,-.1);}A(min(sph(k-vec3(0,-2.6,3.),1.9),cone(k,vec3(0,-3,3.6),vec3(0,-6.4,3.6),1.1,1.9)),INK,-.35);
  // labels, from everywhere it's been, and a tag that says this way up, upside down
  vec3 s=b-vec3(-11.4,-4.,16.4);s.xy=rot(.2)*s.xy;A(rbox(s,vec3(5.2,3.4,.6),.3),PAPER,abs(s.y)<.7&&abs(s.x)<3.6?-.5:.1);s=b-vec3(11.6,3.,16.4);s.xy=rot(-.24)*s.xy;A(rbox(s,vec3(4.4,4.4,.6),.4),CORAL,length(s.xy)<2.4?.4:.05);s=b-vec3(12.4,-6.4,16.6);s.xy=rot(.1)*s.xy;A(rbox(s,vec3(4.6,3.,.6),.3),TEAL,abs(abs(s.x)-1.8)<.7?.4:.05);vec3 g=q-vec3(-24.+1.2*sin(t+1.),2.,18.);A(cap(q,vec3(-22,12,17),g*0.+vec3(-24.+1.2*sin(t+1.),7.,18.),.5),ROPE);A(rbox(g,vec3(3.6,5.,.5),.3),PAPER,max(abs(g.x)-.8,abs(g.y+.6)-2.6)<0.||(g.y<-1.4&&abs(g.x)<(g.y+4.4)*.9)?-.55:.12);}
#elif WHO==37
// a diver, brass to the shoulders, just up. She looks for what people have dropped
void model(vec3 p){float t=P[0],br=sin(t)*.7;vec3 q=p;q.y/=1.+br*.01;
  float b=smin(ell(q-vec3(0,24,0),vec3(18.,18,15)),ell(q-vec3(0,12,0),vec3(16,10,14)),6.);A(b,ROPE,-.02+.1*(fbm(q*.14)-.5)+(abs(q.x)<.7&&q.z>0.?-.2:0.));for(float i=-1.;i<2.;i+=2.){A(cone(p,vec3(i*8.,12,0),vec3(i*10.,4,2),7.,6.6),ROPE,-.08);A(rbox(p-vec3(i*10.4,3.,5),vec3(7,3.4,10),2.),INK,.24);A(rbox(p-vec3(i*10.4,1.6,8),vec3(7.4,1.6,8),.8),BRASS,-.05);}
  A(cylY(q-vec3(0,36.6,0),15.4,2.4)-.8,BRASS,.0);A(ell(q-vec3(0,34,0),vec3(20,5,17)),BRASS,-.06);for(float i=0.;i<5.;i++){float a=.5+i*.55;A(sph(q-vec3(cos(a)*18.4,35.6,sin(a)*15.6),1.5),STEEL,.2);}
  vec3 h=q-vec3(-1,53,0);h.xy=rot(.05*sin(t))*h.xy;float hd=ell(h,vec3(17.6,16.6,16.6));float pt=length(h.xy-vec2(-1.6,-.4))-10.6;bool gl=pt<-2.2&&h.z>0.;A(gl?max(hd+2.4,-20.):hd,gl?GLASS:BRASS,gl?-.24+.3*step(length(h.xy-vec2(-6.6,5.4)),1.9):.06);A(length(vec2(pt+1.,h.z-13.2))-1.9,BRASS,.16);for(float i=0.;i<8.;i++){float a=i*.785;A(sph(h-vec3(-1.6+cos(a)*9.8,-.4+sin(a)*9.8,15.),1.),STEEL,.3);}
  // whoever's in there is delighted
  vec3 f=h-vec3(-1.6,-1.2,8.4);A(ell(f,vec3(8.2,8.4,6.)),ENAMEL2,.16);for(float i=-1.;i<2.;i+=2.){A(ell(f-vec3(-.6+i*3.4,1.4,5.4),vec3(1.2,mod(t,6.28)<5.?1.8:.5,1.2)),INK,-.3);A(ell(f-vec3(-.6+i*5.4,-1.6,4.4),vec3(1.7,1.2,1.4)),PINK,.1);}A(max(abs(length(f.xy-vec2(-.6,-.6))-3.)-.7,max(f.y+1.4,abs(f.z-5.4)-1.6)),MOUTH,-.2);
  for(float i=-1.;i<2.;i+=2.){A(cylX(h-vec3(i*17.,1.,1.),5.4,1.8),BRASS,.1);A(cylX(h-vec3(i*18.4,1.,1.),3.6,1.6),GLASS,-.1);}A(cylY(h-vec3(0,17,0),4.,2.),BRASS,.1);A(cone(h,vec3(3,17,-6),vec3(20,22,-12),2.6,2.4),CORAL,.04+.14*sin(h.x*1.5));A(cone(h,vec3(20,22,-12),vec3(32,-14,-14),2.4,2.4),CORAL,.04+.14*sin(h.y*1.5));A(cone(h,vec3(32,-14,-14),vec3(30,-52,-10),2.4,2.4),CORAL,.04+.14*sin(h.y*1.5));
  // a net: one glove, a boot, an umbrella, and a small green plastic shark
  vec3 n=vec3(-31.,30.+1.6*sin(t),14.);A(cone(q,vec3(-15,30,4),n,6.,4.4),ROPE,.0);A(sph(q-n,5.2),INK,.3);A(cone(q,vec3(15,30,4),vec3(18,15,14),6.,4.4),ROPE,-.04);A(sph(q-vec3(17.4,14.6,15.4),5.),INK,.3);
  vec3 w=q-n-vec3(-1,-15.,2);w.xy=rot(.08*sin(t+1.))*w.xy;A(torY(w-vec3(0,9,0),9.4,1.1),STEEL,.1);float bg=ell(w-vec3(0,2,0),vec3(10.4,13,10.4));float gr=min(abs(mod(w.x+w.y+60.,5.)-2.5),abs(mod(w.x-w.y+60.,5.)-2.5));A(max(max(abs(bg)-.5,w.y-9.),gr-.6)*.7,ROPE,.12);vec3 sk=w-vec3(-3,13,4);sk.xy=rot(.5)*sk.xy;A(cone(sk,vec3(-5,0,0),vec3(9,-3,0),4.4,2.4),TEAL,.1);A(max(abs(sk.z)-1.,max(sk.y-10.+abs(sk.x-1.)*1.5,2.-sk.y))*.6,TEAL,.2);A(ell(sk-vec3(-5,-2.4,0),vec3(3.6,1.8,3.6)),WHITE,.05);A(sph(sk-vec3(-5.6,1.2,3.8),1.1),INK);A(cone(w,vec3(5,2,-4),vec3(8.,14,-5),3.2,1.4),CORAL,.05);A(ell(w-vec3(0,0,0),vec3(7,8,7)),BRASS,-.1);
  A(ell(p-vec3(4,.1,8),vec3(34,.9,18)),GLASS,.12);for(float i=0.;i<3.;i++){float u2=fract(t/6.283+i*.33);A(ell(p-vec3(-30.+i*3.,16.-15.*u2,17.),vec3(1.,1.8,1.)),GLASS,.3,.1);}}
#elif WHO==38
// she polishes the big crown. It takes a year to get round it, and by then it wants doing. The cloth is a handkerchief
void model(vec3 p){float t=P[0],w=sin(t);
  // as much of the crown as there's room for
  vec3 c=p-vec3(43,0,-8);float l=pow(dot(c.xz*c.xz,c.xz*c.xz),.25),u=clamp(c.y/74.,0.,1.);vec2 cs=(abs(c.xz)/34.-vec2(.5,.46))*2.1;float d=smax(max(l-26.-8.*sin(u*2.5),-c.y),c.y-74.*(.76+.24*exp(-dot(cs,cs)*1.1)),7.);A(d*.65,BRASS,(p.x<24.+4.*sin(p.y*.1)&&p.y>18.&&p.y<62.?.2:-.06)+.08*(fbm(p*.08)-.5)+(c.y<4.?.16:0.)+(abs(c.x+2.-3.*sin(c.y*.1))<.8&&c.y>24.&&c.z>0.?-.2:0.));
  vec3 sp=p-vec3(20,62,20);float st=min(max(abs(sp.x),abs(sp.y)*.0+abs(sp.y)*.16+abs(sp.x))-.7,max(abs(sp.y),abs(sp.x)*.16+abs(sp.y))-.7);A(max(st-.5+.5*w,max(length(sp.xy)-4.,abs(sp.z)-1.)),WHITE,.6,.6);
  // a stepladder that has seen off three polishers
  for(float i=-1.;i<2.;i+=2.){A(cap(p,vec3(-8.+i*9.,0,12),vec3(-6.+i*7.,33,4),1.3),WOOD,.1);A(cap(p,vec3(-8.+i*9.,0,-10),vec3(-6.+i*7.,33,0),1.3),WOODD,.1);}for(float i=0.;i<4.;i++)A(rbox(p-vec3(-7.6+i*.4,6.+i*8.6,10.4-i*2.),vec3(9.6-i*.6,.9,2.),.4),WOOD,.16);
  vec3 q=p-vec3(-6,34,2);float b=rbox(q-vec3(0,13,0),vec3(10.4,9.6,8.6),5.4);for(float i=-1.;i<2.;i+=2.)b=smin(b,ell(q-vec3(i*5.,21.,0),vec3(5.6,4.8,7.)),3.);A(b,ENAMEL2,.1+.08*(n3(q*.3)-.5));for(float i=-1.;i<2.;i+=2.){A(cap(q,vec3(i*4.4,5,0),vec3(i*4.4,1,1),2.4),ENAMEL2,-.05);A(ell(q-vec3(i*4.4,.6,2.6),vec3(3.4,1.8,4.4)),CORAL);A(max(abs(length((q.xy-vec2(1.+i*3.6,16.8)))-1.9)-.6,max(16.6-q.y,abs(q.z-8.6)-1.)),INK,-.2);A(ell(q-vec3(1.+i*6.2,13.6,7.6),vec3(1.8,1.2,1.4)),PINK,.1);A(torZ(q-vec3(1.+i*3.6,16.8,9.4),3.1,.55),BRASS,.1);}A(ell(q-vec3(1.,13.,8.8),vec3(1.6,.9,.9)),MOUTH);
  // headscarf, knotted at the front, and an apron with everything in it
  float hs=max(b-1.4,-(q.y-19.6-q.z*.16));A(hs,CORAL,.04+(length(vec2(mod(q.x+q.y+30.,5.)-2.5,mod(q.x-q.y+30.,5.)-2.5))<1.1?.4:0.));A(ell(q-vec3(-2,26.4,5),vec3(3,2.2,2.2)),CORAL,.1);A(ell(q-vec3(3,27.2,5),vec3(3,2.2,2.2)),CORAL,.1);A(max(b-1.2,max(q.y-11.4,3.-q.z)),TEAL,.05+(abs(q.y-7.)<.6&&abs(q.x)<5.4?-.24:0.));A(cone(q,vec3(-3.4,8,9),vec3(-4.4,14,10),.9,.9),WOOD,.1);
  // round and round. She has never once looked at the size of it
  vec3 hn=vec3(18.+3.*w,20.+4.*cos(t),12.);A(cone(q,vec3(9,13,4),hn,3.,2.4),ENAMEL2,.05);vec3 cl=q-hn-vec3(1.6,.6,0);A(max(rbox(cl,vec3(5.,4.4,1.6),1.)+1.2*sin(q.y*.9+t)*.4,-20.)*.8,WHITE,.02);A(cone(q,vec3(-9,12,3),vec3(-13,4,8),3.,2.4),ENAMEL2,.05);vec3 bk=q-vec3(-14,-2.,9);A(max(cone(bk,vec3(0,-5,0),vec3(0,5,0),4.6,6.2),max(bk.y-5.,-bk.y-5.)),STEEL,.08);A(cylY(bk-vec3(0,4.8,0),5.,.8),WHITE,.05);A(max(abs(length(bk.xy-vec2(0,5))-5.4)-.6,max(5.-bk.y,abs(bk.z)-.8)),STEEL,.2);}
#elif WHO==39||WHO==40
void model(vec3 p){float w=sin(P[0]),b=abs(cos(P[0]))*1.2;p/=.8;vec3 q=p-vec3(0,b,0);
  // the people here: teeth, on their way to a shift (39), or on their way home from one with somebody's crown under one arm (40)
  for(float i=-1.;i<2.;i+=2.){vec3 f=vec3(i*3.6,1.6+max(0.,i*w)*2.,i*w*4.);A(cap(p,vec3(i*3.6,8.+b,0),f+vec3(0,1,0),2.4),WHO==39?TEAL:WOODD,-.06);A(ell(p-f-vec3(0,0,1.2),vec3(3.2,2.2,4.2)),INK,.3);}
  float d=rbox(q-vec3(0,14.5,0),vec3(9.,8.4,7.6),5.);for(float i=-1.;i<2.;i+=2.)d=smin(d,ell(q-vec3(i*4.6,21.6,0),vec3(4.8,4.2,6.)),3.);A(d,ENAMEL2,.12+.08*(n3(q*.3)-.5));for(float i=-1.;i<2.;i+=2.){A(ell(q-vec3(-.8+i*3.2,17.4,7.4),vec3(1.1,1.7,1.1)),INK,-.3);A(ell(q-vec3(-.8+i*5.6,14.8,6.6),vec3(1.5,1.,1.3)),PINK,.1);}A(ell(q-vec3(-.8,14.6,7.8),vec3(1.3,.8,.8)),MOUTH);
#if WHO==39
  A(max(d-.8,q.y-11.),TEAL,.02);for(float i=-1.;i<2.;i+=2.)A(max(max(d-1.1,abs(q.x-i*5.)-1.1),max(q.y-15.,-q.z)),TEAL,.1);A(max(ell(q-vec3(0,22.6,0),vec3(11.4,8.6,10.)),-(q.y-22.)),AMBERG,-.1+(abs(q.x)<1.4?.14:0.));A(cylY(q-vec3(-.6,22.2,1.4),12.4,.6)-.4,AMBERG,-.14);A(cap(q,vec3(8,12,1),vec3(11,8.+2.*w,5),2.),ENAMEL2,.05);A(cap(q,vec3(11,8.+2.*w,6),vec3(12,22.+2.*w,8),1.2),STEEL,.15);A(max(abs(length(q.xy-vec2(12.4,24.6+2.*w))-2.8)-1.2,max(abs(q.z-8.4)-1.2,-(abs(q.x-12.4)-.0+max(0.,24.4+2.*w-q.y)*3.-1.2))),STEEL,.2);A(cap(q,vec3(-8,12,1),vec3(-10.4,7.4-2.*w,3),2.),ENAMEL2,.0);
#else
  A(max(d-.8,q.y-12.),WOODD,.12);A(max(ell(q-vec3(0,24.6,0),vec3(12.,4.6,10.6)),-(q.y-22.6)),WOODD,.2);A(cylY(q-vec3(-1.6,23.,5.),8.,.6)-.4,WOODD,.05);A(torY(q-vec3(0,11.6,0),8.6,1.8),CORAL,.05+.12*sin(atan(q.z,q.x)*14.));vec3 g=q-vec3(11.4,6.,4.);float l=pow(dot(g.xz*g.xz,g.xz*g.xz),.25),u=clamp(g.y/9.,0.,1.);A(smax(max(l-5.-1.2*sin(u*2.4),-g.y),g.y-7.6-1.6*pow(abs(sin(3.1416*g.x/6.4)),.7),1.4)*.7,BRASS,.12);A(cap(q,vec3(8,13,1),vec3(12,9,9),2.),ENAMEL2,.06);A(cap(q,vec3(-8,12,1),vec3(-10.4,7.4-2.*w,3),2.),ENAMEL2,.0);
#endif
  R.x*=.8;}
#elif WHO==41
// home again, and next door to each other. One fence, two pots of paint, and one board in the middle that nobody will do
void model(vec3 p){float t=P[0],a=clamp(.5+.9*sin(t),0.,1.);for(float i=0.;i<9.;i++){float x=-52.+i*13.;vec3 b=p-vec3(x,0,0);b.xy=rot(.03*sin(i*4.))*b.xy;float h=25.+1.6*sin(i*3.);A(max(rbox(b-vec3(0,h*.5,0),vec3(5.2,h*.5,1.4),.6),b.y-h+abs(b.x)*.9),i<4.?TEAL:i>4.?CORAL:WOOD,.08*sin(i*5.)+.06*sin(b.x*2.)+(i<3.5&&i>2.5||i>4.5&&i<5.5?(b.y<8.+3.*sin(b.x)?-.12:0.):0.));}
  for(float i=0.;i<2.;i++)A(rbox(p-vec3(0,8.+i*10.,-2.6),vec3(58,1.6,1.2),.5),WOODD,.05);A(rbox(p-vec3(0,25.4,-2.),vec3(56,1.3,4.6),.6),WOOD,.12);
  papb(p-vec3(-34,26,-1),-1.,t,a);papb(p-vec3(34,26,-1),1.,t+3.,1.-a);
  for(float i=-1.;i<2.;i+=2.){vec3 k=p-vec3(i*17.,5,14);A(cylY(k,6.,5.)-.4,STEEL,.05);A(cylY(k-vec3(0,4.8,0),5.4,.7),i<0.?TEAL:CORAL,.2);A(max(ell(k-vec3(i*2.,3.,4.),vec3(2.4,5.,2.6)),k.y-5.),i<0.?TEAL:CORAL,.1);A(cap(k,vec3(0,4,0),vec3(i*5.,14,-2),1.),WOOD,.1);}}
#elif WHO==44
// the frogs, at practice. Two tenors and a bass, and the bass has the solo and has gone to sleep. The one with the stick is a mushroom, and she's being very patient
void frogp(vec3 p,float sz,float mo,float sl,float m){p/=sz;float b=smin(ell(p-vec3(0,7,0),vec3(11.4,8.,10.)),ell(p-vec3(0,14.,1.6),vec3(9.6,6.4,8.6)),3.);for(float i=-1.;i<2.;i+=2.){b=smin(b,sph(p-vec3(i*5.6,20.,1.6),3.5),1.4);b=smin(b,ell(p-vec3(i*10.,4.,1.),vec3(5.,4.6,8.)),1.4);A(ell(p-vec3(i*6.4,1.2,9.6),vec3(4.2,1.4,3.)),m,.12);if(sl>.5)A(max(abs(length(p.xy-vec2(i*5.6,21.))-2.6)-.6,max(p.y-20.4,abs(p.z-4.6)-1.)),INK);else{A(sph(p-vec3(i*5.6,20.6,3.2),2.6),EYEW,.1);A(sph(p-vec3(i*5.6-1.,20.8,5.2),1.4),INK,-.2);}}A(b,m,.06+(p.y<9.&&p.z>4.?.2:0.));A(ell(p-vec3(0,10.6-.6*mo,8.),vec3(5.+2.4*mo,3.4+2.6*mo,4.)),CREAM,.1);if(mo>.2)A(ell(p-vec3(0,14.6,9.2),vec3(3.6,.8+2.4*mo,2.)),MOUTH,-.2);else A(max(abs(length(p.xy-vec2(0,20.))-6.4)-.6,max(p.y-15.4,abs(p.z-9.6)-1.4)),MOUTH,-.2);R.x*=1.;}
void model(vec3 p){float t=P[0];vec3 lg=p-vec3(14,7,0);float lr=length(lg.yz)-7.-.5*sin(atan(lg.y,lg.z)*9.);A(max(lr,abs(lg.x)-44.),BARK,.12*sin(atan(lg.y,lg.z)*9.));for(float i=-1.;i<2.;i+=2.)A(max(length(lg.yz)-6.,abs(lg.x-i*44.)-.8),CREAM,.1*sin(length(lg.yz)*3.));A(max(lr-.6,max(abs(lg.x-20.)-13.,-lg.y+1.)),MOSS,.1);
  float k=R.x;frogp(p-vec3(-15,13,0),.9,max(0.,sin(t)),0.,LEAF);frogp(p-vec3(12,13,0),.8,max(0.,sin(t+1.)),0.,LEAF);frogp(p-vec3(41,13,0),1.15,0.,1.,MOSS);A(sph(p-vec3(33.,37.+2.*sin(t),14.),3.+1.2*sin(t)),GLASS,.3);
  vec3 b=p-vec3(41,40.,5);A(torY(b+vec3(0,8.,0),12.5,1.8),CORAL,.12*sin(atan(b.z,b.x)*12.));
  // the stick, the stand, and what's on it: nothing, she knows it by heart
  vec3 m=p-vec3(-49,0,4);A(cone(m,vec3(0,0,0),vec3(1,27,0),7.4,5.),CREAM,.05);for(float i=-1.;i<2.;i+=2.){A(ell(m-vec3(i*4.,1.4,3.),vec3(3.8,2.,5.)),INK,.3);A(ell(m-vec3(3.+i*2.4,18.,4.8),vec3(1.1,1.7,1.)),INK,-.2);A(ell(m-vec3(3.+i*4.4,15.6,3.8),vec3(1.4,1.,1.)),PINK,.1);}A(ell(m-vec3(3.,15.2,5.2),vec3(1.,.8,.8)),MOUTH);vec3 c=m-vec3(1,27,0);A(max(ell(c,vec3(15,12.,15)),-c.y-.4*sin(atan(c.z,c.x)*8.)),LILAC,.05);A(max(ell(c,vec3(13.6,3,13.6)),c.y),CREAM,.2*sin(atan(c.z,c.x)*20.));for(float i=0.;i<5.;i++){float a=.5+i*.8;A(ell(c-vec3(cos(a)*8.,8.6,sin(a)*8.),vec3(2.6,1.8,2.6)),CREAM,.14);}
  A(max(cone(m,vec3(0,2,0),vec3(1,13,0),8.2,6.6),m.y-12.),INK,.26);vec3 h=vec3(13.,25.+5.*sin(t*1.),8.);A(cone(m,vec3(4,12,3),h,2.4,2.),CREAM);A(cap(m,h,h+vec3(8.,9.,2.),.7),WHITE,.3);vec3 h2=vec3(-12.,20.-4.*sin(t),8.);A(cone(m,vec3(-4,12,3),h2,2.4,2.),CREAM);}
#elif WHO==45
// a barber, for what grows here. It all wants doing, and it all comes back. Whoever's in the chair was a hill this morning
void model(vec3 p){float t=P[0];vec3 c=p-vec3(16,0,0);A(cylY(c-vec3(0,1.4,0),13.,1.2)-.4,STEEL,.05);A(cylY(c-vec3(0,8,0),3.2,7.),STEEL,.15);A(rbox(c-vec3(0,16,0),vec3(16,3,13),2.),CORAL,.02);A(rbox(c-vec3(2,33,-12),vec3(14,17,3),2.4),CORAL,-.05);for(float i=-1.;i<2.;i+=2.){A(rbox(c-vec3(i*17.,24,1),vec3(2.4,1.8,11),1.),BRASS,.1);A(cap(c,vec3(i*17.,16,4),vec3(i*17.,23,4),1.2),STEEL);}A(rbox(c-vec3(0,5.4,17),vec3(9,1.4,4),.8),STEEL,.1);
  vec3 h=c-vec3(0,34,1);float a=atan(h.x,h.y),rw=floor((h.y+30.)/8.);float lk=abs(sin(h.x*.46+rw*1.8+.6*sin(t)));float d=ell(h,vec3(16.,18.,14.));bool cut=h.y>4.&&h.x<2.;A((d-(cut?.6:4.*lk*fract(-(h.y+30.)/8.)))*.6,BARK,cut?.14+.08*(n3(h*.8)-.5):-.06+.22*lk);if(true){for(float i=-1.;i<2.;i+=2.){vec3 e=h-vec3(-1.+i*4.6,1.6,13.4);A(sph(e,i<0.?3.6:2.4),EYEW,.12);A(sph(e-vec3(-1.2,.6+.4*sin(t),2.4),1.6),INK,-.3);}A(ell(h-vec3(-1,-5.,14.),vec3(2.6,1.,1.)),MOUTH);}
  A(max(cone(c,vec3(0,14,2),vec3(0,24,2),19.,13.),max(c.y-26.,16.-c.y)),WHITE,.04+(mod(atan(c.z-2.,c.x)*5.,1.4)<.3?-.24:0.));
  for(float i=0.;i<9.;i++){float g=i*2.1;A(ell(p-vec3(16.+cos(g)*(20.+6.*h11(i)),1.,8.+sin(g)*13.),vec3(4.2,1.6,2.8)),BARK,.14*sin(i*3.+p.x));}
  // the barber is a snail, so nobody's ever been rushed
  vec3 s=p-vec3(-27,0,6);float b=smin(ell(s-vec3(0,3.6,0),vec3(19,4.4,8)),cone(s,vec3(9,4,0),vec3(14,29,0),7.,5.4),7.);b=smin(b,sph(s-vec3(14.4,32,1),6.6),4.);A(smax(b,-s.y,1.),CATF,s.y<3.?-.12:.06);vec3 sl=s-vec3(-5,17,-1);float an=atan(sl.y,sl.x),l=length(sl.xy);A(ell(sl,vec3(14,13.4,9.)),TEAL,.06+.24*sin(l*1.15-an));for(float i=-1.;i<2.;i+=2.){vec3 e=vec3(15.+i*3.4,45.+sin(t+i),3.);A(cone(s,vec3(14.6+i*2.6,36,2),e,1.8,1.4),CATF,.08);A(sph(s-e,3.),EYEW,.12);A(sph(s-e-vec3(1.2,-.2,2.),1.5),INK,-.3);}
  for(float i=-1.;i<2.;i+=2.)A(cone(s,vec3(16.,30.6,7.),vec3(16.+i*6.6,31.6+i*.6,6.),1.9,.6),WOODD,.05);A(max(cone(s,vec3(9,5,1),vec3(13,23,1),8.4,6.8),4.-s.y),WHITE,mod(s.x+s.y*.2+40.,4.)<1.2?-.45:.02);
  float op=.35+.3*sin(t*2.);vec3 hh=vec3(27.,37.,10.);A(cone(s,vec3(15,20,5),hh,2.8,2.2),CATF,.05);for(float i=-1.;i<2.;i+=2.){vec3 q=s-hh;q.xy=rot(i*op)*q.xy;A(cap(q,vec3(-1,-1,0),vec3(12.,1.,i),1.),STEEL,.25);A(max(abs(length(q.xy-vec2(-4.,0.))-2.6)-.7,abs(q.z)-1.),CORAL,.05);}vec3 h2=vec3(24.,22.,12.);A(cone(s,vec3(14,16,5),h2,2.8,2.2),CATF,.0);vec3 cm=s-h2-vec3(4,2,0);A(rbox(cm,vec3(6.4,1.,.8),.3),TOOTHY,.05);A(max(rbox(cm-vec3(0,-2.6,0),vec3(6.4,2.4,.5),.2),.5-abs(mod(cm.x+20.,1.8)-.9)),TOOTHY);
  vec3 bp=p-vec3(-49,0,-6);A(cylY(bp-vec3(0,14,0),1.8,14.),WOODD);A(cylY(bp-vec3(0,38,0),4.8,11.),mod(bp.y*.16-atan(bp.z,bp.x)/6.2832*2.+t/6.2832,1.)<.5?CORAL:WHITE,.05);for(float i=-1.;i<2.;i+=2.)A(cylY(bp-vec3(0,38.+i*12.,0),5.8,1.4),BRASS,.1);A(sph(bp-vec3(0,53,0),4.4),AMBERG,.3,.8);}
#elif WHO==46||WHO==47
void model(vec3 p){float w=sin(P[0]),b=abs(cos(P[0]))*1.2;p/=.8;vec3 q=p-vec3(0,b,0);
  // the people here: papillae, out with the watering (46), and mushrooms, home from the shops under their own roof (47)
  for(float i=-1.;i<2.;i+=2.){vec3 f=vec3(i*3.6,1.6+max(0.,i*w)*2.,i*w*4.);A(cap(p,vec3(i*3.6,8.+b,0),f+vec3(0,1,0),2.2),WHO==46?PINK:CREAM,-.06);A(ell(p-f-vec3(0,0,1.2),vec3(3.2,2.2,4.2)),WHO==46?AMBERG:CORAL,-.1);}
#if WHO==46
  float d=smin(cone(q,vec3(0,9,0),vec3(0,24,0),8.4,4.6),ell(q-vec3(0,8,0),vec3(9.,4.6,8.)),3.);A(d,PINK,.06);A(max(d-.8,q.y-13.),TEAL,.02);vec3 c=q-vec3(-.4,24.6,0);c.xy=rot(.08)*c.xy;A(cylY(c,10.4,.6)-.4,ROPE,.05+.12*sin(length(c.xz)*2.2));A(cone(c,vec3(0,0,0),vec3(0,6,0),6.,2.6),ROPE,.1);A(cylY(c-vec3(0,1.4,0),6.,1.),CORAL);
  vec3 k=q-vec3(-10.6,10.-w,4.);A(cap(q,vec3(-6,14,1),vec3(-10.,14.-w,3.),1.9),PINK);A(cylY(k,3.6,3.2)-.3,STEEL,.05);A(cone(k,vec3(-3,-1,0),vec3(-9.,4.,0),1.2,.8),STEEL,.1);A(sph(k-vec3(-9.6,4.6,0),1.9),STEEL,.2);A(cap(q,vec3(6,14,1),vec3(9.4,9.+2.*w,3),1.9),PINK,-.05);float fy=17.6;
#else
  float d=smin(cone(q,vec3(0,9,0),vec3(0,20,0),7.4,6.),ell(q-vec3(0,8,0),vec3(8.,4.6,7.)),3.);A(d,CREAM,.02);A(max(d-.8,q.y-11.6),CORAL,.02);vec3 c=q-vec3(0,21.6,0);c.xy=rot(-.05*w)*c.xy;A(max(ell(c,vec3(15.,11.4,14.)),-c.y),LILAC,.04);A(max(ell(c,vec3(13.6,2.6,12.6)),c.y),CREAM,.2*sin(atan(c.z,c.x)*16.));for(float i=0.;i<5.;i++){float a=.4+i*.75;A(ell(c-vec3(cos(a)*8.6,7.6,sin(a)*8.),vec3(2.6,1.8,2.6)),CREAM,.14);}
  vec3 g=q-vec3(10.6,6.-w,3.);A(cap(q,vec3(6,13,1),vec3(10.4,11.-w,3.),1.9),CREAM);A(rbox(g,vec3(4.6,3.6,3.),.8),WOOD,.05+.12*sin(g.x*3.)*sin(g.y*3.));A(max(abs(length(g.xy-vec2(0,3.))-3.6)-.6,max(3.-g.y,abs(g.z)-.6)),WOODD);A(cone(g,vec3(-1,3,0),vec3(-3,10.,0),1.4,1.4),BRASS,.15);A(sph(g-vec3(2.,4.,0),2.),CORAL,.1);A(cap(q,vec3(-6,13,1),vec3(-9.4,8.+2.*w,3),1.9),CREAM,-.05);float fy=16.6;
#endif
  for(float i=-1.;i<2.;i+=2.){A(ell(q-vec3(-.8+i*2.8,fy,6.2),vec3(1.1,1.7,1.1)),INK,-.3);A(ell(q-vec3(-.8+i*4.8,fy-2.6,5.2),vec3(1.4,1.,1.2)),CORAL,.2);}A(ell(q-vec3(-.8,fy-2.8,6.4),vec3(1.2,.8,.8)),MOUTH);
  R.x*=.8;}
#elif WHO==48
// the same argument, down here, where the cave joins in. Whatever either of them says, it says it back, so they've both been told they're right
void model(vec3 p){float t=P[0],a=clamp(.5+.9*sin(t),0.,1.);
  papb(p-vec3(-41,9,4),-1.,t,a);papb(p-vec3(41,9,4),1.,t+3.,1.-a);for(float i=-1.;i<2.;i+=2.){A(rock(p-vec3(i*42.,-1,2),15.,i+4.),ASPH,.06);A(rock(p-vec3(i*52.,0,12),8.,i+9.),ASPH,.02);}
  // the hole in the wall they're shouting into, worn smooth, with a mouth on it
  vec3 q=p-vec3(0,24,-8);float w=ell(q,vec3(24.,31.,13.))-1.6*n3(p*.12);w=smax(w,-(p.y+1.),2.);w=smax(w,-ell(q-vec3(0,0,10),vec3(12.6,17.,14.)),3.);A(w*.8,ASPH,.04+.16*(fbm(p*.1)-.5));A(ell(q-vec3(0,0,0),vec3(13.4,18.,4.)),INK,-.1);for(float i=0.;i<4.;i++){float k=fract(t/6.2832+i*.25);A(max(abs(length(q.xy*vec2(1.35,1.))-3.-k*13.)-.6,abs(q.z-5.+k)-.6),GLASS,.3-.4*k,.5*(1.-k));}
  for(float i=0.;i<5.;i++){A(cone(q,vec3(-9.+i*4.6,17.-abs(i-2.)*2.,8.),vec3(-9.+i*4.6,11.-3.*h11(i)-abs(i-2.)*1.4,9.),2.,.5),ASPH,.3);}
  // somebody has been keeping score
  vec3 b=p-vec3(24,10,14);b.yz=rot(.2)*b.yz;A(rbox(b,vec3(8,9,1.2),.6),WOODD);float m=min(abs(mod(b.x+20.,3.)-1.5),1.5);A(rbox(b-vec3(0,0,.5),vec3(6.8,7.8,1.2),.4),INK,abs(b.y)<5.6&&m<.45&&abs(b.y)>1.&&abs(b.x)<5.6?.8:.12);}
#elif WHO==51
// eye tests, for bats. The optician has eight eyes, and glasses for all of them
void model(vec3 p){float t=P[0];
  // the chart. The letters get smaller. The bats have never seen any of them
  vec3 c=p-vec3(-41,36,-6);A(cap(p,vec3(-41,0,-7),vec3(-41,62,-7),1.6),WOODD);A(rbox(c,vec3(15,22,1.4),1.),PAPER,.16);{float rw=floor((21.-c.y)/7.);float sz=4.4-rw*.62,n=rw+1.;float u=c.x/(sz*2.1)+n*.5;vec2 g=vec2((fract(u)-.5)*sz*2.1,c.y-(17.4-rw*7.));if(rw<5.&&rw>=0.&&u>0.&&u<n&&max(abs(g.x),abs(g.y))<sz*.68){float k=h11(floor(u)+rw*5.);float e=max(abs(g.x),abs(g.y))-sz*.68;bool on=k<.35?(abs(g.y)<sz*.16||g.x<-sz*.35||abs(g.y)>sz*.45):k<.7?(abs(g.x)<sz*.2||g.y>sz*.4):(abs(length(g)-sz*.48)<sz*.18);if(on&&e<0.)A(rbox(c-vec3(0,0,.5),vec3(14,21,1.3),.4),INK);}}A(cone(p,vec3(-41,62,-7),vec3(-37,71,2),1.4,1.2),WOODD);A(cone(p,vec3(-37,73,2),vec3(-39,67,7),1.6,5.),BRASS,.1);A(sph(p-vec3(-39.4,65.6,7.4),2.8),AMBERG,.1,.8);
  // the patient, hanging from a coat stand, one wing over one eye
  A(cap(p,vec3(-10,0,-6),vec3(-10,66,-6),1.7),WOOD,.08*sin(p.y));for(float i=0.;i<3.;i++)A(cap(p,vec3(-10,1,-6),vec3(-10.+9.*cos(i*2.1+.5),-.4,-6.+9.*sin(i*2.1+.5)),1.4),WOODD);A(cap(p,vec3(-10,64,-6),vec3(3,67,2),1.5),WOOD);vec3 b=p-vec3(1.+.8*sin(t),65,3);b.xy=rot(.06*sin(t))*b.xy;for(float i=-1.;i<2.;i+=2.)A(cap(b,vec3(i*2.2,1,0),vec3(i*2.2,-6,0),1.),WOODD);A(ell(b-vec3(0,-15,0),vec3(7.6,11.,6.4)),BARK,.06+.1*sin(b.y*2.)*step(-20.,b.y));vec3 h=b-vec3(0,-29,2);A(sph(h,7.),BARK,.14);for(float i=-1.;i<2.;i+=2.){A(cone(h,vec3(i*4.4,-3,-1),vec3(i*7.6,-13.,-1),3.6,.8),BARK,.05);A(cone(h,vec3(i*4.4,-4,.6),vec3(i*7.,-11.,.8),2.2,.4),PINK,.1);}A(sph(h-vec3(-2.6,-.6,5.6),2.8),EYEW,.15);A(sph(h-vec3(-3.4,-.4,7.6),1.3),INK,-.3);A(sph(h-vec3(0,2.6,6.8),1.4),PINK,.2);A(cap(h,vec3(-1.6,5.2,5.4),vec3(1.8,5.2,5.4),.5),MOUTH);
  A(cone(b,vec3(5,-10,2),vec3(9,-21,7),3.,2.2),LILAC,-.1);A(ell(h-vec3(4.4,-1.4,6.),vec3(5.6,4.4,1.8)),LILAC,.04+.1*sin(h.x*2.4));A(ell(b-vec3(-6.4,-13,1),vec3(4.,9.6,4.)),LILAC,-.08+.12*sin(b.y*1.1));
  // the optician, on a stool, with a lens on a stick: better one, or better two?
  vec3 s=p-vec3(36,0,2);A(cylY(s-vec3(0,12,0),9.,1.4)-.4,CORAL,.05);A(cylY(s-vec3(0,6,0),1.6,6.),STEEL,.1);A(cylY(s-vec3(0,.8,0),7.,.8),STEEL);vec3 k=s-vec3(0,25.+.5*sin(t),0);A(ell(k-vec3(5,-1,-4),vec3(13.,12.,12.)),INK,.3+.14*sin(k.y*1.4));vec3 f=k-vec3(-7,4,5);A(ell(f,vec3(12.,10.6,9.)),INK,.4);A(max(ell(k-vec3(3,-3,-3),vec3(14.,12.6,13.)),k.y+1.),WHITE,-.05);
  for(float i=0.;i<8.;i++){vec2 g=i<2.?vec2(-3.4+i*6.4,-1.):vec2(-7.6+(i-2.)*3.,5.2-abs(i-4.5)*.9);float r=i<2.?2.9:1.1;vec3 e=f-vec3(g,8.2-.045*dot(g,g));A(sph(e,r),i<2.?EYEW:WHITE,.15);A(sph(e-vec3(-.5,.2,r*.8),r*.52),INK,-.3);if(i<2.)A(torZ(e-vec3(0,0,r*.9),r+.9,.7),BRASS,.15);}A(max(abs(length(f.xy-vec2(0,-2.4))-4.6)-.5,max(f.y+5.4,abs(f.z-7.6)-2.)),MOUTH);
  for(float i=0.;i<4.;i++){vec3 kn=vec3(17.+i*2.,33.-i*8.,-3.+i*3.),ft=vec3(17.+i*4.,2.+(i<1.?18.:0.),2.+i*3.);A(cone(s,vec3(8,24.-i*2.,0),kn,1.8,1.4),INK,.36);A(cone(s,kn,ft,1.4,.9),INK,.3);}for(float i=0.;i<2.;i++){vec3 hd=vec3(-21.+i*2.,33.-i*19.+(i<1.?1.6*sin(t):0.),9.);A(cone(s,vec3(-8,20.-i*3.,4),vec3(-15,27.-i*14.,6.),1.8,1.4),INK,.36);A(cone(s,vec3(-15,27.-i*14.,6.),hd,1.4,1.1),INK,.32);if(i<1.){A(cap(s,hd,hd+vec3(-3,4,1),.8),BRASS);A(torZ(s-hd-vec3(-5,8,1),4.4,1.),BRASS,.15);A(cylZ(s-hd-vec3(-5,8,1),4.,.5),GLASS,.3,.15);}else A(rbox(s-hd-vec3(-2,1,1),vec3(4.4,5.4,.7),.4),PAPER,.1+(mod(s.y,2.2)<.7?-.4:0.));}}
#elif WHO==52
// a jigsaw, with no lid. It's a mole's evening off, it's nearly done, and there's one over
void model(vec3 p){float t=P[0];
  // whatever it was. It has five legs so far, and a tail at both ends, and it looks pleased
  vec3 s=p-vec3(12,0,0);for(float i=0.;i<9.;i++){float u=i/8.;vec3 c=vec3(-22.+u*46.,31.+7.*sin(u*3.1416)+.4*sin(t+i),0);A(ell(s-c,vec3(3.4,3.,3.4)),BONE,.1);A(cone(s,c+vec3(0,2,0),c+vec3(1,6.4,0),1.4,.6),BONE,.14);if(i>0.&&i<7.){for(float j=-1.;j<2.;j+=2.){vec3 q=s-c;float r=10.+4.*sin(u*3.1416);A(max(abs(length(vec2(q.z*1.1,q.y+r))-r)-1.1,max(abs(q.x)-1.2,q.y>0.?q.y:-q.y-r*1.5))*.8,BONE,-.04+.08*j);}}}
  for(float i=0.;i<5.;i++){float x=-18.+i*10.,z=mod(i,2.)<1.?8.:-7.;vec3 kn=vec3(x+3.,15,z+1.),ft=vec3(x-1.,2,z+2.);A(cone(s,vec3(x,29,z*.5),kn,2.,1.6),BONE,.02);A(cone(s,kn,ft,1.6,1.4),BONE,.06);A(sph(s-kn,2.4),BONE,.14);A(ell(s-ft-vec3(-2,-.6,0),vec3(4.4,1.8,2.6)),BONE,.1);}
  for(float i=0.;i<5.;i++)A(ell(s-vec3(26.+i*4.4,31.+i*3.2+sin(t+i)*.8,0),vec3(2.4,2.2,2.2)*(1.-.12*i)),BONE,.1);
  vec3 h=s-vec3(-31,42.+.8*sin(t),2);A(cone(s,vec3(-22,31,0),vec3(-29,38,1),2.6,2.4),BONE);float sk=smin(ell(h,vec3(11.,9.6,9.)),ell(h-vec3(-7,-4,2),vec3(8.,5.4,6.4)),4.);for(float i=0.;i<2.;i++)sk=smax(sk,-sph(h-vec3(-5.+i*8.6,1.6,8.2-i*.6),3.4),1.);A(sk,BONE,.12);for(float i=0.;i<2.;i++){vec3 e=h-vec3(-5.+i*8.6,1.6,6.4-i*.6);A(sph(e,2.6),INK,-.1);A(sph(e-vec3(-.8,.5,2.2),.9),WHITE,.7,.6);}for(float i=0.;i<5.;i++)A(rbox(h-vec3(-13.4+i*2.6,-8.6,6.4-i*.2),vec3(1.1,1.8,1.4),.6),TOOTHY,.2);
  A(cone(h,vec3(3,8,0),vec3(9,17,-1),2.4,.7),BONE);A(cone(h,vec3(-3,8.6,0),vec3(-4,13,0),1.8,.7),BONE,.05);
  // the mole, in a hard hat, very close to it, with the one that's left
  vec3 m=p-vec3(-43,0,10);float b=smin(ell(m-vec3(0,13,0),vec3(11.6,13.,10.4)),ell(m-vec3(2,25,1),vec3(9.4,8.6,8.6)),6.);b=smax(b,-(m.y),1.);A(b,INK,.28+.1*(n3(m*.6)-.5));A(max(b-1.,m.y-13.+4.*step(4.6,abs(m.x-2.))),TEAL,.04);for(float i=-1.;i<2.;i+=2.)A(sph(m-vec3(2.+i*3.,11.,10.4),1.2),BRASS,.2);vec3 f=m-vec3(3,25,1);A(cone(f,vec3(3,-1.4,5),vec3(11,-1.,8),4.,2.),INK,.34);A(sph(f-vec3(12.6,-.8,8.8),2.6),PINK,.16);for(float i=0.;i<2.;i++){vec3 e=f-vec3(-1.6+i*6.6,2.6,7.6-i*.6);A(cylZ(e,2.9,.9),GLASS,.36,.2);A(torZ(e,3.1,.8),BRASS,.1);A(sph(e-vec3(.8,0,1.),.9),INK);}
  A(max(ell(f-vec3(-1,6.8,-.4),vec3(10.6,9.,10.)),-(f.y-7.2)),AMBERG,-.06);A(cylY(f-vec3(-1,7.2,1.),11.6,.7)-.4,AMBERG,.05);A(cylZ(f-vec3(1,11.6,8.4),2.6,1.4),BRASS);A(sph(f-vec3(1,11.6,9.8),1.9),WHITE,.4,1.);
  vec3 hd=vec3(13.,17.+1.2*sin(t),13);A(cone(m,vec3(8,15,5),hd-vec3(0,2,0),2.9,2.4),INK,.3);A(ell(m-hd+vec3(0,2,0),vec3(3.4,2.8,2.8)),PINK,.1);vec3 bn=m-hd-vec3(0,3,1.4);bn.xy=rot(.5+.1*sin(t))*bn.xy;A(cap(bn,vec3(-6,0,0),vec3(6,0,0),1.5),BONE,.22);for(float i=0.;i<4.;i++)A(sph(bn-vec3(i<2.?-7.4:7.4,mod(i,2.)<1.?1.6:-1.6,0),2.2),BONE,.25);A(cone(m,vec3(-7,15,4),vec3(-10,7,8),2.8,2.4),INK,.3);A(ell(m-vec3(-10,5.6,9),vec3(3.2,2.6,2.8)),PINK,.05);for(float i=-1.;i<2.;i+=2.)A(ell(m-vec3(i*5.6,1.6,6),vec3(4.6,2.2,6.)),PINK,.0);
  // the lid of the box, which has a picture of something else on it
  vec3 l=p-vec3(-22,1.6,24);A(rbox(l,vec3(11,1.4,6),.6),CREAM,.04);if(max(abs(l.x)-8.4,abs(l.z)-4.4)<0.)A(rbox(l-vec3(0,.4,0),vec3(9,1.4,5),.4),length(l.xz-vec2(-1,.6))<2.6||abs(l.x-3.)<.8?CORAL:TEAL,.05);}
#elif WHO==53||WHO==54
void model(vec3 p){float w=sin(P[0]),b=abs(cos(P[0]))*1.2;p/=.8;vec3 q=p-vec3(0,b,0);
  // the people here: bats, on foot, because it's their day off (53), and moles, home with the candles (54)
  for(float i=-1.;i<2.;i+=2.){vec3 f=vec3(i*3.6,1.6+max(0.,i*w)*2.,i*w*4.);A(cap(p,vec3(i*3.6,8.+b,0),f+vec3(0,1,0),1.9),WHO==53?WOODD:PINK,-.06);A(ell(p-f-vec3(0,0,1.2),vec3(3.2,2.2,4.2)),WHO==53?CORAL:WOODD,.1);}
#if WHO==53
  A(ell(q-vec3(0,12.4,0),vec3(7.4,8.6,6.4)),BARK,.06);vec3 h=q-vec3(0,23,1);A(sph(h,6.8),BARK,.14);for(float i=-1.;i<2.;i+=2.){A(cone(h,vec3(i*4.,4,-1),vec3(i*7.,14.,-1),3.6,.7),BARK,.06);A(cone(h,vec3(i*4.,5,.8),vec3(i*6.4,11.6,.8),2.,.4),PINK,.1);A(ell(q-vec3(i*7.6,12.+i*w,.6),vec3(3.6,8.4,4.6)),LILAC,-.06+.14*sin(q.y*1.2));}A(sph(h-vec3(-.8,-1.,6.6),1.3),PINK,.2);A(max(ell(q-vec3(0,16.6,0),vec3(7.,2.6,6.6)),-1e3),TEAL,.14*sin(atan(q.z,q.x)*10.));
  vec3 l=q-vec3(-12.4,9.-w,4);A(cap(q,vec3(-8,15,2),vec3(-12.4,14.-w,4),1.4),LILAC);A(sph(l,3.2),AMBERG,.35,1.);A(cylY(l-vec3(0,3.6,0),2.4,.7),BRASS);A(cylY(l-vec3(0,-3.4,0),2.4,.6),BRASS);float fy=23.;
#else
  float d=smin(ell(q-vec3(0,11,0),vec3(9.4,9.8,8.6)),ell(q-vec3(0,20,1),vec3(8.,7.4,7.4)),4.);A(d,INK,.3);A(max(d-.8,abs(q.y-9.)-5.),AMBERG,-.14);A(cone(q,vec3(-1,18.6,6),vec3(-2.6,18.8,10.6),3.4,1.8),INK,.36);A(sph(q-vec3(-3,19.,12.),2.2),PINK,.16);vec3 c=q-vec3(0,24.,0);A(max(ell(c,vec3(8.,6.,7.8)),-c.y),TEAL,.05);A(cylY(c,8.6,.7)-.4,TEAL,-.1);
  vec3 g=q-vec3(-11,7.-w,4.);A(cap(q,vec3(-7,14,2),vec3(-11,11.-w,4),1.9),INK,.3);A(rbox(g,vec3(4.8,3.4,3.4),.8),ROPE,.05+.12*sin(g.x*3.)*sin(g.y*3.));for(float i=0.;i<3.;i++)A(cap(g,vec3(-2.6+i*2.6,2,0),vec3(-3.+i*3.,8.+i*.7,0),1.2),CREAM,.15);A(sph(g-vec3(0,9.6,0),1.1),AMBERG,.4,1.);A(cap(q,vec3(7,14,2),vec3(9.6,8.+2.*w,4),1.9),INK,.26);float fy=22.6;
#endif
  for(float i=-1.;i<2.;i+=2.){A(ell(q-vec3(-.8+i*2.9,fy,WHO==53?7.1:7.4),vec3(1.2,1.7,1.)),WHO==53?EYEW:INK,WHO==53?.2:-.3);if(WHO==53)A(ell(q-vec3(-1.2+i*2.9,fy,7.9),vec3(.7,1.,.6)),INK,-.3);else A(torZ(q-vec3(-.8+i*2.9,fy,8.),2.3,.6),BRASS,.15);}
  R.x*=.8;}
#elif WHO==55
// a seat for two, by the window. Both of them would like it noted that they said it first
void model(vec3 p){float t=P[0],a=clamp(.5+.9*sin(t),0.,1.);
  vec3 w=p-vec3(0,38,-12);A(max(rbox(w,vec3(37,30,2.6),7.),-rbox(w,vec3(31,23,9.),6.)),BRASS,.05);A(rbox(w-vec3(0,0,-1.4),vec3(32,24,1.),5.),BLUEG,-.3+.12*(fbm(p*.07)-.5));{float k=fract(t/6.2832);for(float i=0.;i<3.;i++){float X=mod(i*24.-k*72.+36.,72.)-36.;if(abs(X)<29.)A(rbox(w-vec3(X,2.,-.2),vec3(5.,.8,.5),.4),AMBERG,.2,.8);}}
  A(rbox(p-vec3(0,8.6,0),vec3(46,4.6,13.),3.),TEAL,.04+(length(fract(p.xz*.16)-.5)<.16?-.2:0.));A(rbox(p-vec3(0,2.4,0),vec3(44,2.6,11.),1.),WOODD,.1);for(float i=-1.;i<2.;i+=2.){A(rbox(p-vec3(i*47.,14.,0),vec3(3.6,14.,13.),2.4),WOOD,.08);A(rbox(p-vec3(i*47.,28.6,0),vec3(4.4,1.6,13.4),1.2),BRASS,.12);A(max(rbox(p-vec3(i*33.,46.,-7.),vec3(5.,20.,2.4),2.)+1.2*sin(p.x*1.6),-1e3)*.7,CORAL,.05*sin(p.x*1.6));}
  papb(p-vec3(-22,13,4),-1.,t,a);papb(p-vec3(22,13,4),1.,t+3.,1.-a);
  // their lunch, a line down the middle of the seat, and one ticket between them
  A(rbox(p-vec3(0,13.6,2.),vec3(.8,.7,11.),.4),CORAL,.2);A(rbox(p-vec3(-1,14.4,10),vec3(4.4,.6,2.6),.3),PAPER,abs(p.x+1.)<2.6&&abs(p.z-10.)<.7?-.5:.16);A(rbox(p-vec3(40,17,5),vec3(4.4,4,4),1.),CORAL,.06+(abs(fract((p.x+p.y)*.2)-.5)<.12?.3:0.));}
#elif WHO==58
// lost property. The counter used to be somebody's, too
void model(vec3 p){float t=P[0];
  A(rbox(p-vec3(4,13,4),vec3(48,13,11),1.4),WOOD,.0+(abs(mod(p.x+4.,24.)-12.)<.8?-.25:0.)+.1*(n3(vec3(p.x*.1,p.y*.7,p.z*.1))-.5));A(rbox(p-vec3(4,27,4),vec3(51,1.8,13.6),1.),WOOD,.2);A(rbox(p-vec3(-14,13,15.4),vec3(16,6,.8),.6),PAPER,abs(p.y-13.)<1.6&&abs(p.x+14.)<12.&&mod(p.x+50.,4.6)<3.2?-.5:.1);
  // the pigeon, in a peaked cap
  vec3 b=p-vec3(-10,40.+.5*sin(t),-2);float d=smin(ell(b,vec3(16.,14.,12.)),ell(b-vec3(-3,17,2),vec3(8.4,9.6,8.)),7.);A(d,BLUEG,-.16+.08*(n3(p*.4)-.5));A(max(d-.7,abs(b.y-9.)-3.4),LEAF,-.1+.2*sin(b.x*.8+b.y));for(float i=-1.;i<2.;i+=2.){A(ell(b-vec3(i*13.+2.,-1.,1.),vec3(5.4,11.,9.)),STEEL,-.1+(abs(fract(b.y*.12)-.5)<.12?-.24:0.));}
  vec3 h=b-vec3(-4.+.8*sin(t*2.),19.,3.);h.x+=1.2*max(0.,sin(t));for(float i=-1.;i<2.;i+=2.){A(sph(h-vec3(i*4.4-1.,2.,6.),2.9),AMBERG,.05);A(sph(h-vec3(i*4.4-1.6,2.1,8.),1.4),INK,-.2);A(sph(h-vec3(i*4.4-2.,2.8,9.1),.6),WHITE,.5,.3);}A(cone(h,vec3(-1,-1,7),vec3(-2.4,-3.4,14.),2.4,.7),BONE,.1);A(ell(h-vec3(-1.,.6,8.4),vec3(2.,1.3,1.6)),WHITE,.1);
  A(cylY(h-vec3(0,8.6,-.6),8.2,2.2)-.6,CLOTH2,-.2);A(cylY(h-vec3(0,11.6,-1.),9.6,1.)-.6,CLOTH2,-.1);A(ell(h-vec3(-1,6.6,7.),vec3(7.,1.,4.6)),INK,.1);A(cylZ(h-vec3(-.6,9.4,7.8),2.,.8),BRASS,.2);
  // one umbrella, one shoe, and one set of teeth, who are very relieved
  vec3 u=p-vec3(47,30,2);u.xy=rot(.16)*u.xy;A(cap(u,vec3(0,-28,6),vec3(0,24,-2),1.),WOODD);A(max(cone(u,vec3(0,20,-2),vec3(0,-10,4),1.6,5.),-1e3),CORAL,.14*sin(atan(u.z-1.,u.x)*5.));A(max(abs(length(u.xy-vec2(-3.4,24))-3.4)-1.,max(24.-u.y,abs(u.z+2.)-1.)),WOODD,.1);
  vec3 s=p-vec3(11,30,5);A(smin(ell(s-vec3(-3,1.4,0),vec3(8.4,3.4,4.4)),max(cylY(s-vec3(4.,4.,0),3.9,5.),-1e3),3.),LEATHER,.08);A(rbox(s-vec3(-1.6,-1.6,0),vec3(9.6,1.,4.6),.8),INK,.1);for(float i=0.;i<3.;i++)A(cap(s,vec3(-3.+i*2.,4.4+i*.9,-1.6),vec3(-2.6+i*2.,4.4+i*.9,2.8),.5),CREAM,.2);
  vec3 g=p-vec3(29,29.,5);float o=.12+.16*max(0.,sin(t*2.));for(float i=-1.;i<2.;i+=2.){vec3 q=g-vec3(0,5.4,-4.);q.yz=rot(i*o)*q.yz;q-=vec3(0,i*2.8,4.);float a=atan(q.z+3.,q.x);float r=length(vec2(q.x,(q.z+3.)*1.1));A(max(max(abs(r-7.)-2.,abs(q.y)-1.6),-q.z-4.)-.5,GUM,.2);A(max(max(abs(r-7.4)-1.5,abs(q.y+i*2.2)-1.9),-q.z-4.)-.3,TOOTHY,.1+(abs(fract(a*2.9)-.5)<.1?-.3:0.));}
  // the shelf behind, and what nobody has been back for
  A(rbox(p-vec3(6,60,-11),vec3(44,1.4,5.),.6),WOODD,.16);for(float i=-1.;i<2.;i+=2.)A(rbox(p-vec3(6.+i*41.,40,-12),vec3(1.6,28,3.),.6),WOODD,.05);A(rbox(p-vec3(20,66,-10),vec3(8,5,4),1.),TEAL,.06);A(max(ell(p-vec3(37,61.6,-10),vec3(7,8,6)),61.6-p.y),INK,.24);A(cylY(p-vec3(37,62,-10),10.,.7),INK,.2);A(sph(p-vec3(-28,65.6,-10),4.4),GLASS,.1,.1);A(rbox(p-vec3(2,64.6,-10),vec3(5,3.4,3.4),.6),BRICK,.1);}
#elif WHO==59
// somebody has to check. It checks by putting itself round you, and if you taste of a ticket, that's that
void model(vec3 p){float t=P[0];vec3 q=p;q.y/=1.+.02*sin(t);float an=atan(q.z,q.x);
  float d=ell(q-vec3(0,27,0),vec3(29.,28.,23.));d=smin(d,ell(q-vec3(0,4,2),vec3(34.,6.,24.)),9.);for(float i=0.;i<6.;i++){float a=i*1.05+.3;d=smin(d,cone(q,vec3(cos(a)*26.,5,sin(a)*19.),vec3(cos(a)*(39.+2.*sin(t+i*2.)),2.6,sin(a)*28.),5.4,2.6),4.);}d=smax(d,-(p.y+.1),1.5);A(d*.9,WHITE,-.1+.12*(n3(p*.16)-.5)-(n3(p*.55)>.76?.18:0.));
  // what it had for lunch, still going round in there
  for(float i=0.;i<3.;i++){vec3 c=vec3(14.-i*8.,17.+4.*sin(i*2.+t*.5)-i*2.,17.+i*1.4);A(max(ell(p-c,vec3(5.4,4.6,3.4)),d-1.2),i==1.?LILAC:PINK,.0);}
  vec3 h=q-vec3(-3,34,20.);for(float i=-1.;i<2.;i+=2.){vec3 e=h-vec3(i*7.6,0,0);A(sph(e,5.4),EYEW,.12);A(sph(e-vec3(-1.4,.2+.5*sin(t),3.8),2.5),INK,-.3);A(sph(e-vec3(-2.4,1.6,5.6),.9),WHITE,.6,.3);A(cap(h,vec3(i*11.,7.4+.4*sin(t),2.4),vec3(i*3.6,6.6,4.6),1.2),CLOTH2,-.2);}A(torZ(h-vec3(7.6,0,3.),6.2,.8),BRASS,.15);A(cap(h,vec3(13.6,-1,2.),vec3(17,-14,-2.),.5),BRASS);
  A(max(abs(length((h.xy-vec2(-1,-6.))*vec2(.8,1.))-3.4)-.7,max(-(h.y+7.4)*-1.*-1.,abs(h.z-1.6)-2.4)),MOUTH,-.2);
  vec3 c=q-vec3(0,55.,1);c.xy=rot(.08)*c.xy;A(cylY(c,15.6,3.)-.8,CLOTH2,-.22);A(cylY(c-vec3(0,5.2,-1),18.4,1.8)-1.2,CLOTH2,-.1);A(torY(c-vec3(0,-1.6,0),16.,1.),BRASS,.1);A(ell(c-vec3(-2,-3.4,13.),vec3(13.,1.4,8.)),INK,.15);A(cylZ(c-vec3(-1,.8,16.),3.4,.9),BRASS,.2);
  // the list, with a bite out of it, and the punch
  vec3 l=p-vec3(-36,26.+sin(t),14);l.xy=rot(.12)*l.xy;A(cone(q,vec3(-24,24,8),vec3(-33,20,14),5.4,4.4),WHITE,-.04);A(max(rbox(l,vec3(8.,12.,.8),.4),-(length(l.xy-vec2(8.,11.))-6.4)),PAPER,.12+(abs(l.x)<5.6&&mod(l.y+30.,3.4)<1.1?-.5:0.));
  vec3 r=p-vec3(35,25.+1.4*sin(t+1.),12);A(cone(q,vec3(24,24,8),vec3(32,21,11),5.4,4.4),WHITE,-.04);for(float i=-1.;i<2.;i+=2.){vec3 k=r;k.xy=rot(i*(.16+.07*max(0.,sin(t*2.))))*k.xy;A(cap(k,vec3(i*1.4,-8,0),vec3(-i*.6,4,0),1.4),STEEL,.1);A(rbox(k-vec3(-i*2.2,8.,0),vec3(1.8,4.4,2.),.8),STEEL,.16);}}
#elif WHO==60||WHO==61
void model(vec3 p){float w=sin(P[0]),b=abs(cos(P[0]))*1.2;p/=.8;vec3 q=p-vec3(0,b,0);
  // the people here: red cells, off shift, with a lamp to see the platform by (60), and with everything they own (61)
  for(float i=-1.;i<2.;i+=2.){vec3 f=vec3(i*3.6,1.6+max(0.,i*w)*2.,i*w*4.);A(cap(p,vec3(i*3.6,8.+b,0),f+vec3(0,1,0),1.7),CORAL,-.1);A(ell(p-f-vec3(0,0,1.2),vec3(3.2,2.2,4.2)),INK,.1);}
  vec3 c=q-vec3(0,17.6,0);float d=ell(c,vec3(11.6,11.2,5.4));d=smax(d,-(length(c-vec3(0,0,12.))-9.4),3.);A(d,CORAL,.06);for(float i=-1.;i<2.;i+=2.){A(ell(c-vec3(-.8+i*3.,2.,3.6),vec3(1.3,1.9,1.)),INK,-.3);A(sph(c-vec3(-1.2+i*3.,2.8,4.5),.6),WHITE,.5,.3);}A(max(abs(length(c.xy-vec2(-.8,-.8))-2.2)-.5,max(c.y+1.4,abs(c.z-3.6)-1.)),MOUTH,-.2);
#if WHO==60
  A(cylY(c-vec3(0,10.,0),6.4,2.2)-.5,CLOTH2,-.15);A(cylY(c-vec3(0,12.8,0),7.6,.8)-.4,CLOTH2);A(ell(c-vec3(-1,8.4,4.6),vec3(5.6,.9,3.4)),INK,.1);A(sph(c-vec3(-.6,10.4,6.6),1.2),BRASS,.2);
  vec3 l=q-vec3(-15.,9.-w,4);A(cap(q,vec3(-9.6,17,1),vec3(-15.,14.-w,4),1.5),CORAL);A(sph(l,3.2),AMBERG,.35,1.);A(cylY(l-vec3(0,3.6,0),2.4,.7),BRASS);A(cylY(l-vec3(0,-3.4,0),2.4,.6),BRASS);A(cap(q,vec3(9.6,17,1),vec3(12.6,10.+2.*w,3),1.5),CORAL,-.05);
#else
  A(max(ell(c-vec3(1,9.6,0),vec3(6.4,5.4,6.)),9.-c.y),TEAL,.05);A(cylY(c-vec3(1,9.4,0),9.,.6)-.3,TEAL,-.05);vec3 k=q-vec3(-14.6,8.4-w,4.);A(cap(q,vec3(-9.6,16,1),vec3(-13.6,13.4-w,4),1.5),CORAL);A(rbox(k,vec3(5.8,4.4,2.8),.8),LEATHER,.06+(abs(abs(k.x)-3.4)<.7?.3:0.));A(rbox(k-vec3(0,0,3.),vec3(1.1,1.1,.5),.3),BRASS,.2);
  vec3 g=q-vec3(13.4,20.4+w,0.);A(cap(q,vec3(9.6,17,1),vec3(13.,14.6+w,2),1.5),CORAL,-.05);A(rbox(g-vec3(0,-2.6,1.),vec3(4.4,3.,3.4),.8),CREAM,.04);A(rbox(g-vec3(.4,3.,1.),vec3(3.6,2.4,2.8),.8),TEAL,.04);
#endif
  R.x*=.8;}
#elif WHO==62
// on the little platform in front of a tug-of-war nobody's pulling. They've both said it. The rope's gone slack
void model(vec3 p){float t=P[0],a=clamp(.5+.9*sin(t),0.,1.);
  p.y-=10.;for(float i=0.;i<4.;i++)A(rbox(p-vec3(i<2.?-43.:43.,-5.,mod(i,2.)<1.?-11.:11.),vec3(2.4,6.,2.4),.6),WOODD,.05);
  A(rbox(p-vec3(0,2.6,0),vec3(50,3.2,17.),1.4),WOOD,.06+(abs(mod(p.x+4.,9.)-4.5)>4.?-.26:0.));A(max(rbox(p-vec3(0,1.4,16.4),vec3(50,3.6,1.6),.6),-1e3),fract(p.x/10.)<.5?RUG:CREAM,.0);for(float i=0.;i<9.;i++)A(sph(p-vec3(-44.+i*11.,5.6,17.6),1.6),AMBERG,.4,1.);
  papb(p-vec3(-25,5,-2),-1.,t,a);papb(p-vec3(25,5,-2),1.,t,a);
  float u=clamp(p.x/22.,-1.,1.);A((length(vec2(p.y-7.4-9.*pow(abs(u),3.),p.z-11.-1.6*sin(p.x*.3)))-1.7)*.7+max(0.,abs(p.x)-22.),ROPE,.05+.18*sin(p.x*1.6+p.y));A(rbox(p-vec3(0,8.4,12.8),vec3(2.,3.4,.8),.4),CORAL,.12);}
#elif WHO==63
// between jobs, and about to be between towns. It's got the helmet, and it's kept the tie on
void model(vec3 p){float t=P[0];vec3 ax=normalize(vec3(-.72,.68,.1)),o=vec3(18,17,0),q=p-o;float l=dot(q,ax);vec3 r=q-ax*l;float rr=length(r);
  float an=atan(r.z,dot(r,vec3(.68,.72,0)));float bo=max(max(rr-12.6-1.6*smoothstep(6.,34.,l),-l-8.),l-35.);bo=max(bo,-max(rr-10.6,-l+24.));bo=min(bo,sph(q+ax*7.,12.));A(bo*.9,TEAL,.02+.1*(n3(p*.3)-.5));for(float i=0.;i<3.;i++)A(max(rr-14.2-1.4*smoothstep(6.,34.,l),abs(l+4.-i*18.7)-2.),BRASS,.08);
  {vec2 s=vec2(p.x-3.,p.y-31.);float st=length(s)-4.6-1.8*cos(atan(s.x,s.y)*5.);if(st<0.&&p.z>0.)A(max(rr-13.6-1.6*smoothstep(6.,34.,l),-p.z),AMBERG,.2);}A(cap(q,-ax*18.,-ax*20.+vec3(0,4,0),1.2),ROPE,.1);A(sph(q+ax*20.-vec3(sin(t),6,0),2.4+.6*sin(t*2.)),AMBERG,.4,1.);
  for(float i=-1.;i<2.;i+=2.){vec3 w=p-vec3(20,13.5,i*17.);float wr=length(w.xy),wa=atan(w.y,w.x);A(max(abs(wr-11.6)-2.2,abs(w.z)-2.2),CORAL,.05);A(max(max(wr-11.,abs(w.z)-1.1),abs(sin(wa*3.))*wr-1.5),WOOD,.12);A(cylZ(w,3.2,3.),BRASS,.15);}A(cap(p,vec3(18,14,-14),vec3(18,14,14),2.6),WOODD);A(rbox(p-vec3(34,5.,0),vec3(16,2.6,8),1.),WOODD,.12);
  // out as far as the elbows. The eyes are doing the talking
  vec3 h=q-ax*47.;h.y-=1.4*sin(t);A(ell(h-vec3(1.4,-1,0),vec3(12.4,12.6,11.4)),GLASS,.06+.1*(n3(p*.3)-.5));for(float i=0.;i<4.;i++)A(sph(h-vec3(8.*cos(i*1.6),-5.+3.*sin(i*2.),8.*sin(i*1.6)),3.),GLASS,.02);
  A(max(ell(h-vec3(.6,2.4,-.6),vec3(14.,13.4,13.4)),-(h.y-3.4+h.z*.16)),CORAL,.06+(abs(h.x)<2.6?.34:0.));A(max(ell(h-vec3(.6,2.4,-.6),vec3(14.8,14.2,14.2)),abs(h.y-4.4+h.z*.16)-1.5),WHITE,.0);
  for(float i=-1.;i<2.;i+=2.){vec3 e=h-vec3(-.8+i*4.8,-.6,9.6);A(sph(e,4.),EYEW,.12);if(mod(t,6.28)<5.)A(sph(e-vec3(-.8,.9+.3*sin(t),2.7),2.),INK,-.3);A(sph(e-vec3(-1.6,2.,4.1),.8),WHITE,.6,.3);A(torZ(e-vec3(0,0,3.3),4.6,.75),WOODD,-.1);}A(max(abs(length(h.xy-vec2(-.8,-9.8))-2.8)-.6,max(-(h.y+8.8),abs(h.z-10.)-2.4)),MOUTH,-.15);
  for(float i=-1.;i<2.;i+=2.){vec3 g=ax*36.+vec3(i*13.,4.,8.-i*3.);A(cap(q,ax*36.+vec3(i*6.,-2.,4.),g,2.6),GLASS,.05);A(ell(q-g,vec3(3.4,3.,3.4)),GLASS,.14);}
  {vec3 k=q-ax*36.-vec3(16.,12.,5.);k.xy=rot(-.25+.06*sin(t))*k.xy;A(rbox(k,vec3(5.4,7.2,.6),.3),PAPER,.2+(abs(k.x)<3.6&&k.y>0.&&mod(k.y,2.)<.8?-.5:0.));A(rbox(k-vec3(1.6,-3.6,.8),vec3(2.6,1.6,.4),.2),LEAF,.2);}
  A(ell(q-ax*35.5-vec3(-1.6,-1.4,11.4),vec3(2.,1.8,1.4)),CORAL,.14);}
#elif WHO==64
// first prize, on the shelf, under the lights, next to a bear who has heard it all before
void model(vec3 p){float t=P[0];
  A(rbox(p-vec3(0,8,2),vec3(49,8.4,13),1.4),fract((p.x+50.)/14.)<.5?RUG:CREAM,.0);A(rbox(p-vec3(0,17.4,3),vec3(52,1.8,15.),.8),WOOD,.18);A(rbox(p-vec3(0,46,-13),vec3(48,30,1.4),.6),WOODD,.0+(abs(mod(p.x+4.,12.)-6.)<.7?-.2:0.));for(float i=-1.;i<2.;i+=2.)A(rbox(p-vec3(i*49.,42,10),vec3(1.8,26,1.8),.7),BRASS,.0);
  vec3 w=p-vec3(0,71.,3);w.yz=rot(.34)*w.yz;float sc=abs(sin(p.x*.2244))*3.4;A(rbox(w,vec3(53,1.2,15.),.6),fract((p.x+56.)/14.)<.5?CORAL:CREAM,.06);A(max(rbox(w-vec3(0,-2.6-sc*.4,15.),vec3(53,3.+sc*.4,1.),.4),-1e3)*.8,fract((p.x+56.)/14.)<.5?CORAL:CREAM,-.04);for(float i=0.;i<8.;i++)A(sph(w-vec3(-49.+i*14.,-7.4,16.),1.7),AMBERG,.4,1.);
  vec3 q=p-vec3(-14,19.,1);q.xy=rot(-.03+.02*sin(t))*q.xy;vec3 b=q-vec3(0,9,0);float bx=rbox(b,vec3(20,9.2,11),1.6);A(bx,WOOD,(mod(b.y+30.,5.)<.8?-.3:0.)+.1*(n3(vec3(b.x*.15,b.y,b.z*.15))-.5));vec3 l=q-vec3(0,18.4+max(0.,sin(t))*.8,0);A(max(length(vec2(l.y*1.1,l.z))-11.6,max(-l.y+.4,abs(l.x)-20.4)),WOOD,.1+(mod(atan(l.y,l.z)*5.,1.)<.14?-.3:0.));A(box(q-vec3(0,18.5,0),vec3(19.4,.8,10.8)),AMBERG,.4,.9);
  for(float i=-1.;i<2.;i+=2.){A(max(rbox(b,vec3(20.8,9.8,11.7),2.),abs(b.x-i*14.)-2.),BRASS,-.06);A(max(max(length(vec2(l.y*1.1,l.z))-12.5,-l.y+.4),abs(l.x-i*14.)-2.),BRASS,0.);}A(max(rbox(b,vec3(20.8,9.8,11.7),2.),abs(abs(b.y)-8.3)-1.4),BRASS,-.1);
  vec3 k=q-vec3(-.6,13.,14.4);A(max(abs(length(k.xy-vec2(0,6.6))-4.6)-1.2,max(abs(k.z)-1.3,-(k.y-6.))),STEEL,.05);A(rbox(k,vec3(7.8,7.2,2.8),2.6),BRASS,.12);for(float i=-1.;i<2.;i+=2.){vec3 e=k-vec3(i*3.5,2.2,3.);A(sph(e,2.4),EYEW,.1);A(sph(e-vec3(.5,.2+.4*sin(t),1.6),1.2),INK,-.3);A(cap(k,vec3(i*5.8,6.2+.4*sin(t),4.6),vec3(i*1.6,5.8,5.2),.8),WOODD,-.1);}A(min(sph(k-vec3(0,-2.2,2.4),1.6),cone(k,vec3(0,-2.4,3.),vec3(0,-5.2,3.),.9,1.6)),INK,-.35);
  // the rosette, and the bow it isn't sure about
  vec3 z=q-vec3(-19.,20.,12.);float za=atan(z.y,z.x);A(max(length(z.xy)-5.6-.7*cos(za*11.),abs(z.z)-1.),CORAL,.1);A(cylZ(z-vec3(0,0,1.),3.2,.8),CREAM,.14+(abs(z.x)<.7&&abs(z.y)<2.?-.6:0.));for(float i=-1.;i<2.;i+=2.)A(cap(z,vec3(i*1.4,-4.6,0),vec3(i*3.4,-12.,0),1.3),CORAL,-.04);
  vec3 y=p-vec3(29,19.,1);float br=.4*sin(t);A(ell(y-vec3(0,10.+br*.4,0),vec3(10.6,10.8,9.)),LEATHER,.12+.1*(n3(p*.7)-.5));A(ell(y-vec3(0,9.,3.4),vec3(6.6,7.,6.6)),CREAM,-.1);for(float i=-1.;i<2.;i+=2.){A(ell(y-vec3(i*8.6,3.,7.),vec3(4.4,4.2,5.6)),LEATHER,.1);A(cylZ(y-vec3(i*8.8,3.2,12.2),2.4,.6),CREAM,-.04);A(cone(y,vec3(i*8.,14.,2.),vec3(i*12.6,6.4,5.),3.6,3.2),LEATHER,.05);A(ell(y-vec3(i*7.6,33.6+br,-1.),vec3(4.2,4.2,2.6)),LEATHER,.12);A(ell(y-vec3(i*7.6,33.4+br,1.2),vec3(2.4,2.4,1.4)),PINK,-.05);A(ell(y-vec3(i*3.6-1.,27.6+br,9.2),vec3(1.3,1.7,1.)),INK,-.2);A(cone(y,vec3(0,18.4,8.6),vec3(i*6.4,19.8,8.8),1.2,3.2),CORAL,.12);}
  A(ell(y-vec3(0,26.6+br,0),vec3(10.4,9.6,9.)),LEATHER,.14+.1*(n3(p*.7)-.5));A(ell(y-vec3(-1.,24.4+br,8.),vec3(4.4,3.4,3.2)),CREAM,.0);A(ell(y-vec3(-1.,26.+br,10.8),vec3(1.7,1.2,1.)),INK);A(cap(y,vec3(-1.6-1.8,22.6+br,10.8),vec3(-.4+1.4,22.6+br,10.8),.5),INK);A(sph(y-vec3(0,18.4,9.),1.9),CORAL,.2);}
#elif WHO==65
// side-saddle, twice round already. The horse isn't going anywhere either, and it's thrilled
void model(vec3 p){float t=P[0],b=2.4*sin(t);
  A(cylY(p-vec3(0,2.4,0),44.,2.2)-.8,RUG,.08);A(cylY(p-vec3(0,5.,0),40.,.8),WOOD,.1+(mod(atan(p.z,p.x)*5.,1.)<.08?-.25:0.));for(float i=0.;i<18.;i++){float a=i*.349;A(sph(p-vec3(cos(a)*44.6,2.6,sin(a)*44.6),1.6),AMBERG,.4,1.);}
  float po=length(p.xz-vec2(3,0))-1.7;A(max(po,max(-p.y,p.y-98.)),BRASS,.08+.26*step(.5,fract(p.y*.09+atan(p.z,p.x-3.)*.159)));A(sph(p-vec3(3,98,0),3.6),BRASS,.2);
  vec3 q=p-vec3(0,b,0);float d=ell(q-vec3(4,34,0),vec3(21.,10.6,9.4));d=smin(d,cone(q,vec3(-13,37,0),vec3(-25,55,0),8.6,5.2),6.);d=smin(d,cone(q,vec3(-25,56,0),vec3(-36,50,0),5.8,3.8),4.);
  for(float i=-1.;i<2.;i+=2.){d=smin(d,cone(q,vec3(-10,29,i*5.),vec3(-20.-i*3.,20.+i*2.,i*6.),4.6,3.),3.);d=smin(d,cone(q,vec3(18,30,i*5.),vec3(25.+i*2.,19.,i*6.),5.4,3.2),3.);}A(d,WHITE,-.06);
  for(float i=-1.;i<2.;i+=2.){A(cone(q,vec3(-20.-i*3.,20.+i*2.,i*6.),vec3(-13.-i*2.,12.+i,i*6.),3.,2.2),WHITE,-.1);A(cone(q,vec3(-13.-i*2.,12.+i,i*6.),vec3(-10.6-i*2.,9.6+i,i*6.),2.7,3.2),BRASS,.0);A(cone(q,vec3(25.+i*2.,19.,i*6.),vec3(31.+i,11.,i*6.),3.2,2.2),WHITE,-.12);A(cone(q,vec3(31.+i,11.,i*6.),vec3(33.4+i,8.6,i*6.),2.7,3.2),BRASS,.0);A(cone(q,vec3(-24,60,i*2.6),vec3(-23.4,65.4,i*3.),2.2,.7),WHITE,.0);}
  for(float i=0.;i<6.;i++){float u=i/5.;A(ell(q-vec3(-22.+u*11.,63.-u*19.,-.6),vec3(4.6,4.4,3.6)),CORAL,.05+.16*sin(q.x*1.5+q.y*.7+i));}for(float i=0.;i<4.;i++)A(ell(q-vec3(26.+i*2.6,36.-i*5.4+sin(t+i)*.6,0),vec3(4.4-.4*i,5.,3.4)),CORAL,.05+.16*sin(q.y+q.x*1.4+i));
  A(ell(q-vec3(-28.6,55.6,5.2),vec3(1.7,2.1,1.2)),INK,-.2);A(sph(q-vec3(-29.,56.4,6.4),.6),WHITE,.6,.3);A(max(abs(length(q.xy-vec2(-36.,51.6))-3.4)-.5,max(q.y-50.4,abs(q.z-1.)-4.)),MOUTH);A(max(cone(q,vec3(-28,57,0),vec3(-34,51,0),6.6,5.2),abs((q.x+31.)*.7+(q.y-54.)*.7)-1.2),TEAL,.1);A(max(d-1.4,max(abs(q.x-4.)-10.6,-(q.y-27.5+abs(q.x-4.)*.14))),TEAL,.02+(abs(abs(q.x-4.)-9.)<1.2?.34:0.));A(max(d-1.6,abs(q.x+9.)-1.5),AMBERG,-.05);
  // the fairy: dress, cardigan, bun and pencil, a cup of tea that hasn't spilled yet
  vec3 f=q-vec3(8,41,1);for(float i=-1.;i<2.;i+=2.){vec3 w=f-vec3(3.+i*5.,17.,-7.);w.xy=rot(i*(.5+.1*sin(t*2.)))*w.xy;A(ell(w-vec3(i*8.,4.,0),vec3(10.,14.,1.8)),BLUEG,-.1+.12*sin(length(w.xy)*.9),.12);}
  A(cap(f,vec3(-2,3,5),vec3(-7,1,12),3.4),LILAC,-.03);A(cap(f,vec3(3,3,5),vec3(-1,1,13),3.4),LILAC,.05);for(float i=0.;i<2.;i++){vec3 k=vec3(-7.+i*6.,1.,12.5+i);A(cap(f,k,k+vec3(-1.+sin(t+i),-11,1),2.2),CREAM,.04);A(ell(f-k-vec3(-2.4+sin(t+i),-13,2),vec3(4.4,2.6,3.2)),CORAL,.05);}
  A(cone(f,vec3(1,2,0),vec3(0,18,0),9.4,5.6),LILAC,.08*sin(atan(f.z,f.x)*9.));A(max(cone(f,vec3(1,6,0),vec3(0,19,0),9.2,6.6),-1e3),TEAL,f.z>0.&&abs(f.x)<1.?-.25:.02+.07*sin(f.y*2.4));
  vec3 h=f-vec3(-1,27.,1);h.xy=rot(.06*sin(t))*h.xy;A(ell(h,vec3(9.2,8.6,8.6)),SKIN1,.08);for(float i=-1.;i<2.;i+=2.){eye0(h,vec3(-1.+i*3.8,.2,8.),2.,1.);A(ell(h-vec3(-1.+i*6.2,-2.6,6.4),vec3(2.,1.3,1.4)),PINK,.15);}A(max(abs(length(h.xy-vec2(-1.,-2.2))-2.6)-.6,max(h.y+3.,abs(h.z-8.)-1.8)),MOUTH,-.1);
  A(max(ell(h-vec3(0,1.4,-1.),vec3(10.6,10.,9.8)),-max(-(h.z-1.),h.y-4.2-1.2*sin(h.x*.5))),HAIR,.12*sin(h.x*1.2+h.y*.5));A(sph(h-vec3(2,11.6,-3),4.8),HAIR,.08+.1*sin(h.x*1.5+h.y));A(cap(h,vec3(-5,14,-1),vec3(9,9,-4),.8),AMBERG,.1);
  vec3 c=f-vec3(-13,16.,9);A(cap(f,vec3(-6,15,3),vec3(-11,15,8),2.4),TEAL,-.04);A(sph(c-vec3(1.4,-.8,-.6),2.4),SKIN1,.05);A(cylY(c-vec3(-1.4,1.,0),2.9,2.8),CORAL,.1);A(cap(f,vec3(6,15,3),vec3(-3,20,3),2.4),TEAL,.02);
  A(ell(q-vec3(24,48,4),vec3(5.4,6.6,4.)),CREAM,.04+.08*sin(q.x*2.));A(cap(q,vec3(16,55,3),vec3(24,53,4),.8),ROPE);}
#elif WHO==66
// a wisdom tooth, so people expect a lot. The ball mostly shows the ceiling
void model(vec3 p){float t=P[0];
  A(max(abs(p.z+16.)-1.4,max(abs(p.x)-49.,max(-p.y,p.y-78.)))*.8,LILAC,-.16+.12*sin(p.x*.6)+(length(fract(vec2(p.x+floor(p.y/14.)*7.,p.y)/14.)-.5)<.1?.55:0.));for(float i=-1.;i<2.;i+=2.){float tw=8.+7.*pow(abs(p.y-34.)/44.,1.6);A((length(vec2(p.x-i*(47.-tw*.5),(p.z+9.)*1.2))-tw+.7*sin(atan(p.z+9.,p.x-i*42.)*9.))*.6+max(0.,p.y-78.)+max(0.,-p.y),CORAL,-.05+.12*sin(p.x*1.3));A(torY(p-vec3(i*43.,34,-9),8.6,1.6),BRASS,.1);}A(cap(p,vec3(-52,79,-8),vec3(52,79,-8),2.),BRASS);
  // the tooth: three cusps under a scarf, hoops, and lids that know something
  vec3 h=p-vec3(0,51.+.7*sin(t),-3);float d=rbox(h,vec3(17.,17.,12.),11.);d=smin(d,ell(h-vec3(-10,14.,0),vec3(9.,8.,9.)),4.);d=smin(d,ell(h-vec3(10,14.,0),vec3(9.,8.,9.)),4.);A(d,TOOTHY,.04);
  A(max(d-1.5,-(h.y-8.4+abs(h.x)*.1)),RUG,.04+(length(fract(vec2(h.x+floor(h.y/6.)*3.,h.y)/6.)-.5)<.17?.5:0.));A(max(d-2.2,abs(h.y-9.+abs(h.x)*.1)-1.4),BRASS,.05);for(float i=-3.;i<4.;i++)A(cylZ(h-vec3(i*4.4,6.6-abs(i)*.4,13.6),1.5,.4),BRASS,.3);A(cone(h,vec3(16,6,-2),vec3(26.+sin(t),-6,-4),3.4,1.6),RUG,-.02);A(cone(h,vec3(16,6,-2),vec3(21.+sin(t),-13,-4),3.,1.4),RUG,.06);
  for(float i=-1.;i<2.;i+=2.){vec3 e=h-vec3(i*6.4-1.,-1.,11.4);A(ell(e,vec3(4.4,4.6,3.)),EYEW,.14);A(sph(e-vec3(.6*sin(t),-1.8,2.),2.),INK,-.3);A(max(ell(e,vec3(5.,5.2,3.6)),-(e.y-.6-.5*sin(t))),LILAC,.05);A(max(ell(e,vec3(5.3,5.5,3.9)),abs(e.y-.6-.5*sin(t))-.6),INK);A(cap(h,vec3(i*10.6-1.,1.,13.),vec3(i*13.-1.,3.6,12.),.7),INK);A(torZ(h-vec3(i*18.4,-9.,3.),4.4,.9),BRASS,.2);}
  A(max(abs(length((h.xy-vec2(-1.,-6.6))*vec2(.8,1.))-3.4)-.7,max(h.y+7.6,abs(h.z-11.6)-2.)),MOUTH,-.1);A(ell(h-vec3(8.6,-6.4,11.4),vec3(1.,1.,.8)),INK);
  // a round table with a cloth, the ball, three cards, and both hands not quite touching
  float r=length(p.xz-vec2(0,9)),a=atan(p.z-9.,p.x);A(max(r-27.-2.*sin(a*9.)*smoothstep(20.,4.,p.y),max(-p.y,p.y-19.))*.7,RUG,-.02+.1*sin(a*9.)+(abs(p.y-3.6)<1.1?.4:0.));A(cylY(p-vec3(0,19.4,9),28.,.8)-.6,RUG,.1);
  vec3 g=p-vec3(0,29.4,15);A(cone(p,vec3(0,20,15),vec3(0,23.6,15),6.4,4.6),BRASS,.1);float s=.5+.5*sin(t);A(ell(g,vec3(8.4)),GLASS,-.1+.5*(fbm(g*.16+vec3(0,s*.4,0))-.4)+(length(g.xy-vec2(-3.,3.4))<1.6?.6:0.),.14);
  for(float i=-1.;i<2.;i+=2.){vec3 k=vec3(i*(14.+sin(t)*i),30.+1.4*sin(t+i),18);A(cone(p,vec3(i*17.,40,1),k,3.4,2.6),TOOTHY,-.04);A(ell(p-k,vec3(3.4,3.,3.6)),TOOTHY,.08);for(float j=0.;j<3.;j++)A(cap(p,k,k+vec3(-i*4.6,3.4-j*2.6,2.),1.2),TOOTHY,.1);A(torX(p-k-vec3(i*2.6,-.4,-1.6),3.,.8),BRASS,.15);}
  for(float i=0.;i<3.;i++){vec3 c=p-vec3(-10.+i*10.,20.8,29.-abs(i-1.)*2.4);c.xz=rot((i-1.)*.25)*c.xz;A(rbox(c,vec3(3.4,.5,4.4),.3),PAPER,abs(c.x)<2.4&&abs(c.z)<3.4?(i==1.?-.4:-.15):.12);}}
#elif WHO==67||WHO==68
void model(vec3 p){float w=sin(P[0]),b=abs(cos(P[0]))*1.2;p/=.8;vec3 q=p-vec3(0,b,0);
  // the people here: milk teeth that have come out, and are staying up late, with a balloon (67) or with candy floss (68)
  for(float i=-1.;i<2.;i+=2.){vec3 f=vec3(i*4.,1.6+max(0.,i*w)*2.,i*w*4.);A(cone(p,vec3(i*3.8,11.+b,0),f+vec3(0,1.6,0),3.4,1.9),TOOTHY,-.08);A(ell(p-f-vec3(0,0,1.2),vec3(3.2,2.2,4.2)),WHO==67?TEAL:CORAL,.05);}
  vec3 c=q-vec3(0,16.4,0);float d=rbox(c,vec3(9.6,8.2,7.4),6.4);d=smin(d,ell(c-vec3(-4.8,7.,0),vec3(4.8,3.8,5.6)),3.);d=smin(d,ell(c-vec3(4.8,7.,0),vec3(4.8,3.8,5.6)),3.);A(d,TOOTHY,.1);for(float i=-1.;i<2.;i+=2.){A(ell(c-vec3(-.8+i*3.4,2.,7.),vec3(1.4,2.,1.)),INK,-.3);A(sph(c-vec3(-1.3+i*3.4,2.8,7.9),.6),WHITE,.5,.3);A(ell(c-vec3(-.8+i*6.,-1.,6.4),vec3(1.8,1.1,1.)),PINK,.05);}A(max(ell(c-vec3(-.8,-1.6,7.),vec3(2.4,2.2,1.4)),c.y+1.4),MOUTH,-.1);
#if WHO==67
  vec3 l=q-vec3(-12.4,35.6-w*.6,2);A(cap(q,vec3(-8.6,15,2),vec3(-12.4,16.-w,4),1.9),TOOTHY,.0);A(cap(q,vec3(-12.4,16.-w,4),vec3(-12.4,29.-w*.6,2),.5),ROPE);A(ell(l,vec3(5.6,6.4,5.6)),CORAL,.12);A(cone(l,vec3(0,-6,0),vec3(0,-8,0),.9,1.6),CORAL);A(cap(q,vec3(8.6,15,1),vec3(11.6,10.+2.*w,3),1.9),TOOTHY,-.05);A(torY(c-vec3(0,-5.4,0),8.6,1.8),RUG,.1+.2*step(0.,sin(atan(c.z,c.x)*7.)));
#else
  A(cone(c,vec3(1,9.4,0),vec3(2.6,20.,0),6.,.6),TEAL,.05+(abs(mod(c.y,4.4)-2.2)<.8?.45:0.));A(sph(c-vec3(2.6,20.4,0),2.),CORAL,.2);vec3 l=q-vec3(-13.4,27.-w,4);A(cap(q,vec3(-8.6,15,2),vec3(-13.,16.-w,4),1.9),TOOTHY,.0);A(cap(l,vec3(0,-13,0),vec3(0,0,0),.9),PAPER);A(ell(l,vec3(6.8,7.6,6.4))-.9*n3(l*.7),PINK,.1+.2*(n3(l*.8)-.5));A(cap(q,vec3(8.6,15,1),vec3(11.6,10.+2.*w,3),1.9),TOOTHY,-.05);
#endif
  R.x*=.8;}
#endif
