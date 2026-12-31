/* What only the opening shows (docs/boards/game/OPENING.md): its five sets, seen from the side like the burrow, and what's in them. One pixel to a unit, the ground at y 0. */
void rb(vec3 p,vec3 a,vec3 b,float r,float m,float s){A(rbox(p-(a+b)*.5,(b-a)*.5,r),m,s);}
void rb(vec3 p,vec3 a,vec3 b,float r,float m){rb(p,a,b,r,m,0.);}
float bk(vec3 p,float s){return (mod(p.y,5.)<1.||mod(p.x+p.z+floor(p.y/5.)*4.5,9.)<1.)?-.3:.1*(h21(vec2(floor(p.y/5.),floor((p.x+p.z+floor(p.y/5.)*4.5)/9.))+s)-.5);}
float grain(vec2 u){return .09*sin(u.y*1.4+2.*sin(u.x*.13+h11(floor(u.y/9.))*6.));}
void plk(vec3 p,vec3 a,vec3 b,float w,float s){vec3 m=(a+b)*.5,x=normalize(b-a);vec3 v=p-m;float l=dot(v,x);vec2 r=vec2(length(v.xy-x.xy*l),v.z);float e=length(b-a)*.5+1.1*sin(v.y*2.+s);A(max(max(abs(l)-e,r.x-w),abs(r.y)-1.1)*.8,WOOD,-.02+.12*sin(l*.3+s)-(abs(abs(l)-e+3.)<.8&&r.x<1.?.5:0.));}
void tooth(vec3 p,float s,float m,float b){p/=s;float t=min(length((p.xy-vec2(0,2.4))/vec2(7.,5.)),min(length((p.xy-vec2(3.3,-3.4))/vec2(2.4,5.)),length((p.xy+vec2(3.3,3.4))/vec2(2.4,5.))));A(max((t-1.)*2.4,abs(p.z)-1.)*.7*s,m,b);}
void web(vec3 p,vec2 d,float r){vec2 u=p.xy*d;if(u.x<-1.||u.y<-1.||length(u)>r+3.){R.x=min(R.x,max(1.,length(p)-r));return;}float l=length(u),t=atan(u.y,u.x);float sp=abs(fract(t/PI*8.+.5)-.5)/8.*PI*l,rg=abs(fract(l/6.+.16*cos(t*16.))-.5)*6.;A(max(max(min(sp-.45,rg-.5),abs(p.z)-.5),l-r*(.8+.2*sin(t*7.)))*.5,WHITE,-.12);}

#ifdef HALL
/* the graduation hall: a stage hung with curtains, tall windows with the afternoon in them */
void model(vec3 p){
  float bz=p.z+58.;A(bz,WOOD,(abs(p.y-34.)<1.6?.2:p.y<34.?(mod(p.x+400.,26.)<1.5?-.34:.02):-.22)+grain(p.yx)*.6);if(bz>40.&&p.y>12.){}
  for(float i=-2.;i<3.;i++){vec3 w=p-vec3(i*104.+0.,92,-56);if(abs(i)<.5)continue;float a=length(vec2(w.x,max(w.y-14.,0.)))-17.;a=max(a,-w.y-40.);A(max(a,abs(w.z)-1.),AMBERG,.22+.1*step(0.,w.y),.55);A(max(max(a,min(abs(w.x),abs(mod(w.y+100.,18.)-9.))-1.),abs(w.z)-2.),WOODD,.1);A(max(abs(a-1.5)-2.4,abs(w.z)-3.2),CREAM,-.12);}
  // the crest over the middle, and its swags
  {vec3 c=p-vec3(0,94,-54);A(cylZ(c,25.,2.),LILAC,.05);A(torZ(c-vec3(0,0,2),25.,2.4),BRASS,.12);tooth(c-vec3(0,0,3),2.2,ENAMEL,.15);for(float s=-1.;s<2.;s+=2.)for(float i=0.;i<6.;i++){float a=-.5-i*.33;A(ell(c-vec3(s*cos(a)*31.,sin(a)*31.+6.,1.),vec3(3.4,5.,2.)),LEAF,.1+.1*mod(i,2.));}}
  for(float s=-1.;s<2.;s+=2.){float x=p.x*s;float cu=p.z+40.-4.*sin(p.x*.36)-1.6*sin(p.x*.9+1.);float in_=196.-34.*smoothstep(60.,150.,p.y)+6.*sin(p.y*.05);A(max(cu,-(x-in_))*.55,CORAL,.12*sin(p.x*.36+1.3)-.08);}
  {float dr=128.+9.*abs(sin(p.x*.0302));A(max(max(p.z+36.-3.*sin(p.x*.18+p.y*.1),-(p.y-dr))*.6,-p.z-60.),CORAL,.1*sin(p.x*.18+p.y*.1)-.02);A((length(vec2(p.y-dr,p.z+35.))-2.)*.7,BRASS,.1+.2*sin(p.x*1.1));}
  // the stage
  float top=box(p-vec3(0,-3.,-10),vec3(300,3,48));A(top,WOOD,mod(p.z+100.,8.)<1.?-.25:.08+grain(p.xz));A(box(p-vec3(0,-43,-12),vec3(300,40,46)),WOODD,mod(p.x+300.,30.)<1.6?-.3:-.03+.1*step(-9.,p.y));A(rbox(p-vec3(0,-5.,38.6),vec3(300,1.6,1.4),.6),BRASS,.05);
  // the lectern
  {vec3 l=p-vec3(74,0,-6);A(max(rbox(l-vec3(0,17,0),vec3(13.,17.,8.),1.),-1e3),WOODD,.15+(abs(abs(l.x)-9.)<.7||abs(abs(l.y-17.)-13.)<.7?-.25:0.));vec3 t=l-vec3(-1,36,1);t.yz=rot(-.3)*t.yz;A(rbox(t,vec3(16,1.8,10),.8),WOOD,.12);tooth(l-vec3(0,18,8.4),1.1,BRASS,.2);A(cap(l,vec3(-10,37,3),vec3(-15,47,5),.9),STEEL);A(sph(l-vec3(-15.5,48,5),2.4),INK,.2);}
  for(float s=-1.;s<2.;s+=2.){vec3 v=p-vec3(s*150.,0,6);A(cone(v,vec3(0,1,0),vec3(0,17,0),5.5,8.5),TEAL,.05);for(float i=0.;i<9.;i++){float a=i*2.4;vec3 c=vec3(cos(a)*7.5,24.+9.*h11(i),sin(a)*6.);A(cap(v,vec3(0,16,0),c,.7),LEAF);A(sph(v-c,4.6)*.8,mod(i,3.)<1.?FLOW:mod(i,3.)<2.?CREAM:CORAL,.1+.2*sin(atan(v.y-c.y,v.x-c.x)*5.));}}
}
#endif
#ifdef GRAD
/* the ones in front, from behind. P: 0 kind of hair, 1 arm up, 2 no cap (it's in the air) */
void model(vec3 p){float k=P[0];A(smin(ell(p-vec3(0,4,0),vec3(16,15,10)),ell(p-vec3(0,-14,0),vec3(19,20,11)),6.),INK,.12+.08*sin(p.x*.6));A(max(length(vec2(length(p.xz)-9.,p.y-15.+p.z*.4))-2.6,p.z-30.),LILAC,.15);A(cap(p,vec3(0,12,0),vec3(0,22,0),4.),SKIN1,-.1);
  vec3 h=p-vec3(0,27,0);A(ell(h,vec3(10.5,11,10)),HAIR,.1*sin(h.x*1.6)+.05);if(k<.5)A(ell(h-vec3(0,-9,1.),vec3(11.5,11,8.5)),HAIR,.1*sin(h.x*1.4));else if(k<1.5){A(sph(h-vec3(-7,-7,4),6.),HAIR);A(sph(h-vec3(7,-7,4),6.),HAIR);}else if(k>2.5)for(float i=0.;i<8.;i++)A(sph(h-vec3(cos(i*.785)*9.,sin(i*.785)*8.,2.),5.),HAIR,.1);
  A(sph(h-vec3(-10.6,-1,0),2.6),SKIN1);A(sph(h-vec3(10.6,-1,0),2.6),SKIN1);
  if(P[2]<.5){vec3 c=h-vec3(0,8.4,0);c.xy=rot(.06*(k-1.))*c.xy;A(cylY(c,10.6,3.4),INK,.2);vec3 b=c-vec3(0,4.6,0);b.xz=rot(.7+.2*k)*b.xz;A(rbox(b,vec3(14.,1.3,14.),.6),INK,.38);A(sph(c-vec3(0,6.4,0),1.5),BRASS,.2);A(min(cap(c,vec3(0,6.4,0),vec3(-13,5.6,9),.8),cone(c,vec3(-13,5.6,9),vec3(-13.4,-6,9.6),.9,1.9)),BRASS,.2);}
  if(P[1]>.5){A(cone(p,vec3(14,8,0),vec3(22,30,1),6.,5.),INK,.18);A(sph(p-vec3(23.4,35,1),4.),SKIN1,.05);}}
#endif
#ifdef CAPS
void model(vec3 c){c.yz=rot(P[0])*c.yz;c.xy=rot(P[1])*c.xy;A(cylY(c,8.,3.4),INK,.2);vec3 b=c-vec3(0,4.,0);b.xz=rot(.7)*b.xz;A(rbox(b,vec3(11.5,1.2,11.5),.6),INK,.38);A(sph(c-vec3(0,5.6,0),1.4),BRASS,.2);A(min(cap(c,vec3(0,5.6,0),vec3(11,5.,6),.8),cone(c,vec3(11,5.,6),vec3(15,-3.,8),.9,1.8)),BRASS,.2);}
#endif
#if defined(WHO2)||defined(NAP)
/* their heads, for WHO2 and NAP. P: 3 mouth, 4 brows, 5 eyes shut */
void heads(vec3 h,float w){
  float sk=w<.5?SKIN3:SKIN1;A(smin(ell(h,vec3(11.6,12.,11)),ell(h-vec3(0,-6,2),vec3(8.5,6.5,8)),4.),sk,.08);A(ell(h-vec3(0,-2.6,11.4),vec3(2.6,2.4,2.8)),sk,.2);
  #ifdef NAP
  for(float s=-1.;s<2.;s+=2.){A(sph(h-vec3(s*11.6,-1,0),2.8),sk);A(ell(h-vec3(s*7.2,-3.6,8.4),vec3(2.6,1.9,1.6)),CORAL,.2);}      // what's on her face nap.py draws, a square at a time
  #else
  for(float s=-1.;s<2.;s+=2.){A(sph(h-vec3(s*11.6,-1,0),2.8),sk);vec3 e=h-vec3(s*4.5,1.2,10.2);if(P[5]>.5)A(max(abs(length(e.xy-vec2(0,1.6))-2.6)-.6,max(e.y-.6,abs(e.z)-1.5)),INK);else{A(ell(e,vec3(1.5,2.2,1.2)),INK,-.2);A(sph(e-vec3(-.5,.8,1.1),.6),WHITE,.6,.3);}A(cap(h,vec3(s*7.,6.+P[4]*.4,9.),vec3(s*2.6,6.2-P[4]*1.4,10.8),.9),w<.5?WHITE:HAIR,.1);A(ell(h-vec3(s*7.4,-4.4,8.2),vec3(2.4,1.7,1.6)),CORAL,.25);}
  {vec3 m=h-vec3(0,-7.4,9.6);if(P[3]>.2)A(ell(m,vec3(3.,.6+2.*P[3],2.)),MOUTH,-.2);else A(max(abs(length(m.xy-vec2(0,3.2))-3.6)-.6,max(m.y+.1,abs(m.z)-2.)),MOUTH);}
  #endif
  if(w<.5){for(float i=0.;i<9.;i++){float t=PI*(i/8.)*1.0;A(sph(h-vec3(cos(t+PI)*8.4,-7.-sin(t)*5.4,5.4+sin(t)*3.4),3.4),WHITE,.02+.08*mod(i,2.));}for(float s=-1.;s<2.;s+=2.)A(torZ(h-vec3(s*4.6,1.2,11.6),3.8,.6),BRASS,.1);A(ell(h-vec3(0,10.6,-1),vec3(13.6,3.2,13.)),CORAL,-.1);A(ell(h-vec3(0,13.4,-1),vec3(15.5,4.8,14.)),CORAL,.02);A(torY(h-vec3(0,10.,-1),12.4,1.2),BRASS,.15);A(min(cap(h,vec3(0,17.6,-1),vec3(13.6,14.4,3),.8),cone(h,vec3(13.6,14.4,3),vec3(15,5,3.6),.9,2.)),BRASS,.25);}
  else{A(max(ell(h-vec3(0,1,-1.5),vec3(13,13.6,12.)),max(h.z-3.,-(h.y+16.))),HAIR,.1*sin(h.y*1.2));
  #ifndef NAP
    A(cap(h,vec3(-10,-6,-2),vec3(-12,-19,0),3.2),HAIR,.15*sin(h.y*1.4));
  #endif
    A(ell(h-vec3(0,12.4,-.6),vec3(14.,5.6,13.)),WHITE,-.02);A(cylY(h-vec3(0,8.6,-.4),11.8,2.),INK,.2);A(max(ell(h-vec3(0,6.6,7.),vec3(11.,1.4,9.)),-h.z+4.),INK,.35);A(sph(h-vec3(0,9.4,11.4),2.),BRASS,.3);
  #ifndef NAP
    for(float s=-1.;s<2.;s+=2.)A(max(abs(length(h.xy-vec2(s*4.6,1.4))-3.6)-.45,max(h.y+1.,abs(h.z-10.)-1.4)),SKIN1,-.35);
  #endif
  }
}
#endif
#ifdef WHO2
/* a grown-up, standing. P: 0 who (0 the dean, 1 the ferry's captain), 1 right hand x, 2 y, 3 mouth, 4 brows, 5 eyes shut, 6 lean, 7 z of the hand */
void model(vec3 p){float w=P[0];p.xy=rot(P[6])*p.xy;float a=atan(p.z,p.x);
  if(w<.5){A(max(cone(p,vec3(0,4,0),vec3(0,40,0),16.+.8*sin(a*9.),8.5),1.-p.y)*.85,CORAL,-.2+.1*sin(a*9.)+(abs(p.x)<4.&&p.z>0.?-.0:0.));A(max(abs(abs(p.x)-4.)-1.8,max(cone(p,vec3(0,4,0),vec3(0,40,0),16.9,9.4),2.-p.y))*.8,BRASS,.05);}
  else{A(cone(p,vec3(0,12,0),vec3(0,38,0),11.5,8.5),ASPH,-.06+(abs(p.x-3.)<.6&&p.z>0.?-.2:0.));for(float i=0.;i<3.;i++)A(sph(p-vec3(6.,16.+i*7.,10.-i*.6),1.2),BRASS,.3);for(float s=-1.;s<2.;s+=2.){A(cap(p,vec3(s*5.,11,0),vec3(s*5.4,2,0),4.2),INK,.1);A(ell(p-vec3(s*5.6,1.4,2),vec3(4.6,2.8,6.4)),WOODD);}A((length(vec2(length(p.xz)-6.5,p.y-41.))-3.6)*.9,CORAL,.12*sin(a*10.));}
  float sl=w<.5?1.:0.;vec3 hr=vec3(P[1],P[2],P[7]);A(cone(p,vec3(8.,36,1),hr,4.4,sl>.5?5.4:3.8),sl>.5?CORAL:ASPH,-.05);A(sph(p-hr-normalize(hr-vec3(8,36,1))*3.6,3.6),w<.5?SKIN3:SKIN1,.05);A(cone(p,vec3(-8.,36,1),vec3(-13,22,5),4.4,sl>.5?5.4:3.8),sl>.5?CORAL:ASPH,-.08);A(sph(p-vec3(-13.4,18.6,6),3.6),w<.5?SKIN3:SKIN1);
  heads(p-vec3(0,54,1),w);
}
#endif
#ifdef NAP
/* the captain asleep on the quay, on her back with her head on a pillow, turned our way: the head is WHO2's own. She lies along x, head to the left, on y 0. P: 0 how far she's breathed in, 3 to 5 the head's */
void sleeper(vec3 p){float br=P[0];
  A(rbox(p-vec3(-37,5.,0),vec3(17,5.5,17),5.),WATER,.3-.12*smoothstep(6.,1.,p.y));
  vec3 h=p-vec3(-34,24.+br*.5,4);h.xy=rot(.78)*h.xy;h/=1.22;heads(h,1.);
  // the scarf, her shoulders and the arm that's out of the blanket
  {vec3 s=p-vec3(-15.5,13.5+br*.4,2);s.xy=rot(1.3)*s.xy;A((length(vec2(length(s.xz)-7.,s.y))-4.2)*.9,CORAL,.12*sin(atan(s.z,s.x)*10.));}
  A(ell(p-vec3(-4,11.+br*.6,0),vec3(13,10.,15)),ASPH,.02);
  // the blanket, up over her middle and down to her feet
  float t=p.x,hi=17.+br*1.6-7.*smoothstep(8.,40.,t)+2.6*exp(-pow((t-46.)/7.,2.)),wd=16.5-3.*smoothstep(6.,60.,t);float d=max(length(vec2(p.y/hi,p.z/wd))-1.,0.);d=(length(vec2(p.y/hi,p.z/wd))-1.)*10.;d=smax(d,abs(t-30.)-32.,3.);d=max(d,-p.y);
  float st=mod(t+2.,17.);A(d*.75,t<1.6?CREAM:st<4.?CREAM:st<8.?CORAL:TEAL,.1*sin(t*.55)+.05);
  A(cone(p,vec3(-5,17.+br,11),vec3(9,20.+br*1.6,14),4.2,3.6),ASPH,.06);A(ell(p-vec3(13.5,20.4+br*1.6,14),vec3(4.4,3.2,3.6)),SKIN1,.1);
  for(float s=-1.;s<2.;s+=2.){A(cap(p,vec3(60,7,s*6.),vec3(66,8.,s*6.4),4.6),INK,.12);A(ell(p-vec3(68.5,11.,s*6.6),vec3(3.6,8.,4.6)),WOODD,.1);}
}
/* as small as it's drawn, so an eye is a line and not a smudge */
void model(vec3 p){sleeper(p/.68);R.x*=.68;}
#endif
#ifdef LETTER
/* signed by the whole town, with a key taped to it. P[0]: 0 the envelope, 1 the letter */
float line(vec2 u,float w,float s){return max(abs(u.y+.7*sin(u.x*1.3+s)+.5*sin(u.x*2.9+s*3.))-.62,max(-u.x,u.x-w));}
void model(vec3 p){
  if(P[0]<.5){A(rbox(p,vec3(34,22,1.6),1.),PAPER,(abs(p.y-abs(p.x)*.62+2.)<.8&&p.z>0.?-.35:0.)-.02);A(cylZ(p-vec3(0,-1,1.8),5.6,1.)-.4,CORAL,.05);tooth(p-vec3(0,-1,3.2),.5,CREAM,.2);return;}
  vec3 q=p;q.z-=1.6*sin(p.y*.045);float pa=rbox(q,vec3(66,56,1.),.6);pa=max(pa,(abs(q.x)+abs(q.y)-117.)*.7);float b=.04-(abs(q.y)<.6||abs(q.y-28.)<.0?.14:0.)-.0*q.x,m=PAPER;vec2 u=q.xy;
  if(q.z>0.){float d=1e3;for(float i=0.;i<5.;i++)d=min(d,line(u-vec2(-54.+(i<.5?0.:4.),45.-i*8.),i<.5?44.:i>3.5?58.:96.-11.*h11(i),i*2.));if(d<.0){m=INK;b=.0;}
   // the names: big ones, small ones, a cat's paw and a floury thumb
   for(float i=0.;i<15.;i++){vec2 c=vec2(-54.+mod(i,4.)*29.+7.*h11(i),-4.-floor(i/4.)*12.5-4.*h11(i+5.));if(c.x>8.&&c.y>-26.&&c.x<60.&&c.y<0.)continue;vec2 v=u-c;v=rot((h11(i+2.)-.5)*.5)*v;float s=.8+.7*h11(i+8.);v/=s;float e=max(abs(length(vec2(mod(v.x,5.)-2.5,v.y+1.6*sin(v.x*.7+i)))-1.9)-.55,max(-v.x,v.x-12.-8.*h11(i+3.)));if(e<0.){float k=mod(i,4.);m=k<1.?WATER:k<2.?CORAL:k<3.?INK:LEAF;b=k<2.?-.1:.05;}}
   vec2 w=u-vec2(-7,-47);if(min(length(w)-3.,min(length(w-vec2(-3.6,4.))-1.4,min(length(w-vec2(0,5.4))-1.4,length(w-vec2(3.6,4.))-1.4)))<0.){m=LEATHER;b=-.1;}
   if(u.y>42.&&u.x>38.&&abs(u.x-49.)<9.&&abs(u.y-45.)<8.){m=CORAL;b=.1;vec2 z=u-vec2(49,45);if(length(z/vec2(5,4))<1.&&length(z/vec2(5,4))>.6)b=.4;}}
  A(pa*.8,m,b);
  vec3 k=p-vec3(35,-15,4.);k.xy=rot(.32)*k.xy;A(torZ(k-vec3(-15,0,0),6.6,2.1),BRASS,.1);A(torZ(k-vec3(-15,0,0),2.4,1.),BRASS);A(cap(k,vec3(-8,0,0),vec3(17,0,0),2.),BRASS,.12);rb(k,vec3(8,-8,-1.3),vec3(11.4,0,1.3),.4,BRASS,.05);rb(k,vec3(13.4,-6.4,-1.3),vec3(17,0,1.3),.4,BRASS,.05);A(torX(k-vec3(-6,0,0),2.1,1.),BRASS,.2);
  vec3 t=p-vec3(37,-14,6.2);t.xy=rot(-.9)*t.xy;A(rbox(t,vec3(17,4.6,.7),.4),CREAM,-.1+(abs(t.y)>3.7?-.12:0.));}
#endif
#ifdef FERRY
/* a small ferry, bow to the right. The deck is y 0 */
void model(vec3 p){
  float bow=smoothstep(60.,150.,p.x),w=26.*(1.-bow*bow*.92),sh=6.*bow*bow;vec3 q=p;q.y-=sh;
  float hull=max(max(abs(p.z)-w*(1.-.12*clamp(-q.y/40.,0.,1.)),max(q.y,-q.y-46.)),max(-p.x-146.,p.x-149.+max(0.,-q.y)*.45));float hb=q.y>-5.?.1:0.;A(hull*.75,q.y>-6.?WHITE:q.y>-27.?TEAL:CORAL,(abs(q.y+6.)<.7||abs(q.y+27.)<.7?-.3:hb-.06)+(mod(p.x+q.y*.0+300.,44.)<1.?-.12:0.));
  A(max(max(abs(p.z)-w+1.,abs(q.y-.3)-.8),max(-p.x-145.,p.x-146.))*.8,WOOD,mod(p.z+60.,7.)<1.?-.25:.1);
  // portholes
  for(float i=0.;i<4.;i++){vec3 h=p-vec3(-112.+i*44.,-17,25);A(cylZ(h,4.4,2.),AMBERG,.3,.9);A(torZ(h-vec3(0,0,1.6),5.,1.4),BRASS);}
  // the rail, behind whoever leans on it
  for(float s=0.;s<2.;s++){float y=s<1.?21.:11.;A(max(length(vec2(q.y-y,abs(p.z+w-4.)))-(s<1.?1.5:.9),max(-p.x-28.,p.x-142.))*.8,WHITE,-.02);}
  if(p.x>-30.&&p.x<144.){float x=mod(p.x+30.,22.)-11.;A(max(length(vec2(x,p.z+w-4.))-1.2,max(-q.y,q.y-21.))*.8,WHITE,-.05);}
  {vec3 b=p-vec3(16,12,-19);A(torZ(b,7.6,2.8),abs(b.x*b.y)<9.?CORAL:WHITE,.08);}
  // the cabin, and the wheelhouse on top of it
  rb(p,vec3(-128,0,-18),vec3(-36,37,14),2.,WHITE,-.08+(mod(p.y,6.)<.8?-.12:0.));rb(p,vec3(-132,36,-20),vec3(-32,40,17),1.4,CORAL,.05);
  for(float i=0.;i<2.;i++){vec3 h=p-vec3(-111.+i*27.,20,14);A(rbox(h,vec3(8.6,8,1.),1.),AMBERG,.32,1.);A(max(rbox(h,vec3(10.6,10,1.6),1.4),-rbox(h,vec3(8,7.4,9),1.)),WOOD,.05);A(box(h,vec3(.8,8,1.8)),WOOD);}
  {vec3 h=p-vec3(-51,16,14);A(rbox(h,vec3(9,16,1.2),1.),WOOD,.0+grain(h.yx));A(cylZ(h-vec3(0,6,1.),3.6,.8),AMBERG,.3,1.);A(sph(h-vec3(6,-2,1.6),1.3),BRASS,.3);}
  rb(p,vec3(-112,40,-15),vec3(-60,50,10),1.4,WHITE,-.05);rb(p,vec3(-112,50,-15),vec3(-60,72,-12),1.,WALLW,.05);for(float i=0.;i<4.;i++)rb(p,vec3(-112.+i*16.6,50,7.),vec3(-109.6+i*16.6,72,10.),.4,WHITE);rb(p,vec3(-117,72,-19),vec3(-54,76,15),1.4,CORAL,.08);
  {vec3 h=p-vec3(-72,54,3);A(torZ(h,8.,1.2),WOOD,.1);for(float i=0.;i<3.;i++){float a=i*1.047;A(cap(h,vec3(cos(a)*10.,sin(a)*10.,0),vec3(-cos(a)*10.,-sin(a)*10.,0),.8),WOOD,.1);}}
  // funnel, mast and lamp
  A(cylY(p-vec3(-126,60,-6),8.,24.),CORAL,.0);A(cylY(p-vec3(-126,74,-6),8.4,4.),WHITE);A(cylY(p-vec3(-126,84,-6),8.8,2.),INK,.15);
  A(cap(p,vec3(-86,76,-4),vec3(-86,112,-4),1.2),WOOD);A(cap(p,vec3(-86,108,-4),vec3(140,28,0),.45),ROPE,-.1);A(sph(p-vec3(-86,114,-4),2.8),AMBERG,.4,1.);
  {vec3 l=p-vec3(-31,45,12);A(cap(l,vec3(-4,2,-4),vec3(2,3,0),1.),WOODD);A(cylY(l-vec3(2,-3,0),3.,3.6),AMBERG,.4,1.);A(cone(l,vec3(2,1,0),vec3(2,4,0),4.2,1.),BRASS);}
  for(float i=0.;i<3.;i++)A(torY((p-vec3(4,2.+i*2.6,-10))*vec3(1,1.,1),8.4-i*.6,1.6),ROPE,.12*sin(atan(p.z+10.,p.x-4.)*16.));
  A(torX((p-vec3(-120,-14,27.))*vec3(1.),6.,2.6),INK,.15);A(torX(p-vec3(60,-13,25.),6.,2.6),INK,.15);}
#endif
#ifdef SEA
/* a strip of the night's sea, the same at both ends. P[0] phase. It stops 42 back, so all of it is in front of the boat and its far edge is wave tops: run on to the top of the
   picture, that edge was a straight row that showed through the hull in dashes as the waves went by */
void model(vec3 p){float k=2.*PI/320.;float y=2.6*sin(p.x*k*5.+P[0])+1.6*sin(p.x*k*9.-P[0]*2.+p.z*.1)+1.2*sin(p.x*k*16.+P[0]+p.z*.2)+2.*sin(p.z*.16+p.x*k*2.);float d=p.y-y;float cr=n3(vec3(sin(p.x*k)*18.+30.,cos(p.x*k)*18.+30.,p.z*.12+P[0]*.0));A(max(d,abs(p.z+1.)-41.)*.6,WATER,(p.z>38.5?-.12:(y>3.4&&cr>.45?.42:y>2.?.12:-.04)+.14*(cr-.5))-(p.y<-5.?.3:0.));}
#endif
#ifdef HARBOR
/* Crown Harbor from the water: cliffs square and white like teeth, and a town with its lamps lit */
void hs(vec3 p,float w,float h,float s){float m=mod(s,3.);A(rbox(p-vec3(0,h*.5,0),vec3(w,h*.5,8),.8),m<1.?WALLW:m<2.?WALLB:WALLR,-.05);vec3 r=p-vec3(0,h,0);A(max(max(r.y-13.+abs(r.x)*13./(w+2.),-r.y-.5),abs(r.z)-10.)*.7,m<1.?ASPH:BRICK,mod(r.y,3.)<1.?-.15:.05);rb(p,vec3(w*.4,h+2.,-4),vec3(w*.4+4.,h+16.,2),.4,BRICK,-.1);for(float i=0.;i<4.;i++){vec2 c=vec2(mod(i,2.)*2.-1.,floor(i/2.));if(h11(s*7.+i)<.34)continue;vec3 v=p-vec3(c.x*w*.46,h*.3+c.y*h*.4,8);A(rbox(v,vec3(2.1,2.8,1.),.4),AMBERG,.3,1.);}}
/* what a house stands on: a deck, and posts all the way down the front of the teeth to the water, tied across and braced. y: how high the deck is, from the water. f: the front of the teeth from here */
void stilts(vec3 p,float w,float y,float f){rb(p,vec3(-w-3.,-2.4,-10),vec3(w+3.,.3,f+3.),.4,WOOD,.12);for(float s=-1.;s<2.;s+=2.){float a=s*(w+.6);A(cap(p,vec3(a,-2,f),vec3(a,-y,f),1.45),WOODD,.14);A(cap(p,vec3(a,-13,f+.6),vec3(s*(w-7.5),-3,f+.6),1.),WOODD,.2);}
  for(float h=15.;h<y-4.;h+=13.){A(cap(p,vec3(-w-1.6,-h,f+.8),vec3(w+1.6,-h,f+.8),1.05),WOOD,.0);if(h+13.<y-4.||h<20.)A(cap(p,vec3(-w-.6,-h,f+.4),vec3(w+.6,-min(h+13.,y-2.),f+.4),.85),WOODD,.12);}}
void model(vec3 p){
  for(float i=0.;i<9.;i++){float x=-196.+i*49.,h=34.+10.*h11(i+1.)-(i>3.&&i<7.?14.:0.);vec3 q=p-vec3(x,h*.5-10.,-30.+8.*h11(i));float d=rbox(q,vec3(24.,h*.5+10.,22.),9.);d=smin(d,min(sph(q-vec3(-11,h*.5+7.,0),10.),sph(q-vec3(11,h*.5+7.,0),10.)),6.);A(d*.85,ENAMEL2,.1*(fbm(p*.09)-.5)-.12-.16*smoothstep(10.,-10.,p.y));}
  for(float i=0.;i<9.;i++){float x=-150.+i*31.+8.*h11(i),y=i<3.?38.:i<7.?20.:32.;if(abs(p.x-x)<26.){vec3 q=p-vec3(x,y+3.*h11(i+4.),-12.-6.*h11(i+2.));float w=9.+3.*h11(i+3.);hs(q,w,17.+9.*h11(i+6.),i);stilts(q,w,y+3.*h11(i+4.)+9.,13.+6.*h11(i+2.));}}
  // the pier
  rb(p,vec3(-40,1,-4),vec3(70,4,14),.6,WOOD,.0);for(float i=0.;i<6.;i++)A(cap(p,vec3(-36.+i*20.,-10,12),vec3(-36.+i*20.,8,12),1.5),WOODD);for(float i=0.;i<3.;i++){A(cap(p,vec3(-26.+i*40.,4,4),vec3(-26.+i*40.,20,4),.8),WOODD);A(sph(p-vec3(-26.+i*40.,21.5,4),2.3),AMBERG,.4,1.);}
  // the lighthouse, out on its rock
  {vec3 l=p-vec3(176,-2,6);A(rock(l,20.,3.)*.8,STONE,-.05);A(rock(l-vec3(-18,-4,4),12.,8.)*.8,STONE,-.1);A(cone(l,vec3(0,8,0),vec3(0,72,0),10.,6.)*.9,mod(l.y+2.,24.)<12.?WHITE:CORAL,-.04);A(cylY(l-vec3(0,78,0),9.,1.2),INK,.15);A(cylY(l-vec3(0,85,0),5.,6.),AMBERG,.4,1.);A(cone(l,vec3(0,92,0),vec3(0,100,0),7.4,.8)*.8,CORAL,.05);A(sph(l-vec3(0,102,0),1.5),BRASS,.2);A(torY(l-vec3(0,83,0),8.6,.6),INK,.1);}
}
#endif
#ifdef FRONT
/* the practice from the street. P[0]: 0 as he found it, 1 only the snow on it. The door is at x 34 */
float slate(vec3 p){float r=floor(p.y/6.);return (mod(p.y,6.)<1.1?-.3:0.)+(mod(p.x+r*5.5,11.)<1.?-.22:0.)+.16*(h21(vec2(r,floor((p.x+r*5.5)/11.)))-.5);}
void model(vec3 p){
  float hy=78.,k=P[0];{float u=(p.x+18.)/104.;p.y+=max(0.,p.y-hy-4.)*.17*max(0.,1.-u*u);}vec3 r=p-vec3(0,hy,0);
  float slope=(r.y*.62+r.z-22.)*.85,rf=max(max(max(slope,-r.z*1.-r.y*.0-26.),abs(r.x)-104.+r.y*.0),max(-r.y-2.,r.y-52.));
  vec2 hc=vec2(p.x+42.,r.y-26.);float ho=max(length(hc/vec2(20.,15.))-1.-.3*n3(vec3(floor(p.x/5.5),floor(p.y/6.),2.)),-1.)*13.;float h2=(length((vec2(p.x-74.,r.y-14.))/vec2(12.,8.))-1.-.4*n3(vec3(floor(p.x/5.5),floor(p.y/6.),5.)))*7.;
  if(k>.5){ // snow: along the roof, the gable, the sills and the steps
    float s=max(max(slope-3.6,-slope),max(max(abs(r.x)-105.,-r.y+1.+6.*n3(vec3(p.x*.12,1.,3.))),r.y-53.));s=max(s,-min(ho,h2)+3.);A(s*.8,SNOW,.08);A(cap(p,vec3(-103,hy+53.,-10),vec3(103,hy+53.,-10),3.6),SNOW,.1);for(float i=0.;i<2.;i++){float x=i<1.?-56.:86.;A(cap(p,vec3(x-16.,23.6,16),vec3(x+16.,23.6,16),2.6),SNOW,.12);}A(rbox(p-vec3(34,5.,24),vec3(18,1.6,7),1.4),SNOW,.12);A(ell(p-vec3(-96,0,22),vec3(26,9,9)),SNOW,.05);A(ell(p-vec3(104,0,22),vec3(20,7,9)),SNOW,.05);A(rbox(p-vec3(-78,hy+76.,-12),vec3(11,2.2,9),1.8),SNOW,.12);return;}
  // walls: brick to the sills, tired plaster over it, coming away in patches
  {vec3 w=p-vec3(0,38,-8);float d=box(w,vec3(98,40,18));float gone=n3(vec3(p.xy*.045,2.))*.7+n3(vec3(p.xy*.13,4.))*.3;bool br=p.y<20.||gone>.6;float door=max(abs(p.x-34.)-14.5,max(p.y-58.,-p.z-9.));d=max(d,-door);A(br?d+.5:d,br?BRICK:WALLB,br?bk(p,1.):-.04+.1*(gone-.4)-(abs(gone-.59)<.012?.3:0.)-.12*smoothstep(60.,78.,p.y));A(box(p-vec3(34,29,-7),vec3(15.,30.,2.)),INK,-.25);}
  rb(p,vec3(-100,19,9),vec3(18,22,12),.6,STONE,.05);rb(p,vec3(50,19,9),vec3(100,22,12),.6,STONE,.05);for(float s=-1.;s<2.;s+=2.)rb(p,vec3(s*97.-3.5,0,8),vec3(s*97.+3.5,78,13),.6,STONE,-.02+(mod(p.y,13.)<1.2?-.2:0.));
  // roof, with slates gone, and the sky through the worst of it
  {float d=max(rf,-(slope+2.4));float b=min(ho,h2);bool bare=b<2.5;A(max(d,-max(ho,-1e3)-0.)*.85,bare?WOODD:ASPH,bare?-.2:slate(p)+.06);if(abs(hc.x)<24.)for(float i=-1.;i<2.;i++)A(max(cap(p,vec3(-42.+i*13.,hy+2.,20.),vec3(-42.+i*13.,hy+51.,-9.6),1.5),abs(hc.y)-22.),WOODD,.05);}
  A(cap(p,vec3(-104,hy+52.,-10),vec3(104,hy+52.,-10),2.6),STONE,.02);rb(p,vec3(-105,hy-3.,20),vec3(105,hy+1.,25),.8,WOODD,.12);{vec3 g=p-vec3(70,hy-5.,25);g.xy=rot(.16)*g.xy;A(max(cap(g,vec3(-34,0,0),vec3(36,0,0),2.4),-cap(g-vec3(0,2,0),vec3(-40,0,0),vec3(40,0,0),1.9)),STEEL,-.1);}
  rb(p,vec3(-88,hy+30.,-20),vec3(-68,hy+74.,-4),.8,BRICK,bk(p,3.));rb(p,vec3(-90,hy+71.,-22),vec3(-66,hy+75.,-2),.8,STONE);A(cylY(p-vec3(-82,hy+80.,-12),3.6,6.),CORAL,-.1);{vec3 c=p-vec3(-71,hy+79.,-10);c.xy=rot(.5)*c.xy;A(cylY(c,3.6,5.),CORAL,-.1);}
  // windows, planked over
  for(float i=0.;i<2.;i++){vec3 w=p-vec3(i<1.?-56.:86.-0.,43,10);w.x+=i*0.;float hw=i<1.?25.:9.;A(rbox(w,vec3(hw,19,1.2),.6),INK,-.1);A(max(rbox(w,vec3(hw+3.,22,2.4),.8),-box(w,vec3(hw-.4,18.6,9))),WOOD,-.06);rb(w,vec3(-hw-5.,-24.5,0),vec3(hw+5.,-20.5,8),.8,STONE);if(i<1.){A(box(w,vec3(1.2,19,2.)),WOOD,-.1);plk(w,vec3(-30,12,4),vec3(29,15,4),4.2,1.);plk(w,vec3(-29,-1,4),vec3(30,-3,4),4.2,3.);plk(w,vec3(-28,-15,4.4),vec3(27,-11,4.4),4.2,5.);plk(w,vec3(-24,16,6.4),vec3(22,-15,6.4),4.2,7.);}else{plk(w,vec3(-13,11,4),vec3(13,14,4),4.2,2.);plk(w,vec3(-13,-9,4),vec3(12,-5,4),4.2,6.);plk(w,vec3(-10,3,6),vec3(13,-1,6),3.6,4.);}}
  {vec3 g=p-vec3(-56,43,12);if(g.y>5.&&g.y<9.){}}
  // the doorway, steps, and the bracket the sign hangs from
  for(float s=-1.;s<2.;s+=2.)rb(p,vec3(34.+s*17.-3.,0,8),vec3(34.+s*17.+3.,60,14),.8,WOOD,-.05+grain(p.yx));rb(p,vec3(12,58,7),vec3(56,65,16),1.,WOOD,.02);rb(p,vec3(14,-2,12),vec3(54,4,31),.8,STONE,.05);
  A(cap(p,vec3(-14,74,10),vec3(-14,74,44),1.3),INK,.2);A(cap(p,vec3(-14,64,10),vec3(-14,73,30),1.),INK,.15);
  // what grew there while nobody was looking
  for(float i=0.;i<11.;i++){float x=-100.+i*20.+12.*h11(i);if(abs(x-34.)<24.)continue;vec3 g=p-vec3(x,0,19.+6.*h11(i+3.));if(length(g-vec3(0,8,0))<22.)for(float j=0.;j<5.;j++){float a=j*2.4+i,h=6.+9.*h11(i*5.+j);A(cone(g,vec3(cos(a)*2.,-1,sin(a)*2.),vec3(cos(a)*5.5,h,sin(a)*3.),1.2,.3)*.8,LEAF,-.1+.2*h11(j));}}
  {vec3 v=p-vec3(-92,30,11);float d=length(vec2(max(abs(v.x+5.*sin(p.y*.09))-5.-5.*n3(p*.13),0.),max(abs(v.y)-34.,0.)))+abs(v.z)-2.4-2.*n3(p*.5);if(d<30.)A(d*.55,LEAF,.35*(n3(p*.6)-.55)-.05);}
}
#endif
#ifdef DOORS
/* P[0]: how far it's open; P[1]: 1 once the handle is off */
void model(vec3 p){vec3 q=p;q.x+=14.;q.xz=rot(-P[0])*q.xz;q.x-=14.;A(rbox(q-vec3(0,28,0),vec3(13.6,28,1.6),.6),TEAL,-.12+grain(q.yx)+(abs(abs(q.x)-10.6)<.7||abs(abs(q.y-28.)-24.)<.7||abs(q.y-22.)<.7?-.28:0.)+.12*step(.62,n3(vec3(q.xy*.2,1.))));A(rbox(q-vec3(0,40,1.4),vec3(7.6,7.4,.8),.4),q.x*.6+q.y<41.?GLASS:INK,-.1);A(box(q-vec3(0,40,2.),vec3(.8,7.4,.8)),TEAL,-.2);A(rbox(q-vec3(0,17,1.8),vec3(6.6,1.4,.6),.4),BRASS);A(max(rbox(q-vec3(9.4,25.,1.9),vec3(1.9,4.2,.6),.4),-(length(q.xy-vec2(9.4,23.4))-.8)),BRASS,-.05);if(P[1]<.5){A(sph(q-vec3(9.4,26.6,4.6),2.1),BRASS,.25);}}
#endif
#ifdef BITS
/* small things. P[0]: 0 the handle, 1 the sign, 2 the suitcase, 3 the diploma, 4 a stack of coins, 5 a street lamp, 6 a tree in leaf, 7 bare, 8 bare with snow on it */
void tree(vec3 p,float k){float d=cone(p,vec3(0,-2,0),vec3(-2,48,0),5.,3.2);for(float i=0.;i<9.;i++){float a=i*2.4,y=34.+i*7.;vec3 b=vec3(-2,y-10.,0),e=vec3(cos(a)*(27.-i*1.6),y+16.,sin(a)*9.);d=min(d,cone(p,b,e,2.2,.9));if(k>.5){vec3 t=e+vec3(sign(e.x)*9.,9.,0);d=min(d,cone(p,mix(b,e,.6),t,1.,.5));d=min(d,cone(p,e,e+vec3(-5.*sign(e.x),13.,0),.9,.5));}}A(d*.85,BARK,.05+.1*sin(p.y*.5));
  if(k<.5)for(float i=0.;i<13.;i++){float a=i*2.4,r=26.*sqrt((i+.5)/13.);vec3 c=vec3(cos(a)*r*1.2-2.,78.+sin(a)*r*.95,6.*sin(i*4.));vec3 q=p-c;if(length(q)<30.){float s=ell(q,vec3(17,14,13))-3.*n3(q*.35+i);A(s*.7,LEAF,.3*(n3(q*.5+i)-.5));}else R.x=min(R.x,length(q)-24.);}
  if(k>1.5)for(float i=0.;i<9.;i++){float a=i*2.4,y=34.+i*7.;vec3 b=vec3(-2,y-8.,0),e=vec3(cos(a)*(27.-i*1.6),y+17.6,sin(a)*9.);A(cone(p,mix(b,e,.35),e,1.5,1.1)*.85,SNOW,.12);}}
void model(vec3 p){float k=P[0];
  if(k<.5){A(sph(p,2.9),BRASS,.25);A(cap(p,vec3(0,0,0),vec3(-5,0,0),1.2),BRASS);A(cylX(p-vec3(-2.6,0,0),2.2,.6),BRASS,-.1);}
  else if(k<1.5){vec3 q=p-vec3(24,-20,0);A(cap(p,vec3(0,0,0),vec3(1.4,-8,0),.8),STEEL,mod(p.y,2.)<1.?-.3:.1);A(rbox(q,vec3(27,13,1.8),1.),WOOD,.08+grain(q.xy)+(abs(abs(q.x)-24.)<.8||abs(abs(q.y)-10.4)<.8?-.3:0.));tooth(q-vec3(-14,0,2.),1.15,ENAMEL,.1);float t=max(abs(abs(q.y)-3.)-1.,max(-(q.x+3.),q.x-(q.y>0.?21.:15.)));A(max(t,abs(q.z-1.8)-.5),WOODD,-.1+(h11(floor(q.x/3.))<.3?.35:0.));A(cap(p,vec3(46,-8,0),vec3(46.6,-4,0),.8),STEEL);}
  else if(k<2.5){A(rbox(p-vec3(0,9.5,0),vec3(14,9.5,5),1.6),LEATHER,.05+(abs(abs(p.x)-8.5)<1.6?-.25:0.));for(float s=-1.;s<2.;s+=2.)A(rbox(p-vec3(s*8.5,12.,5.2),vec3(1.8,1.6,.8),.3),BRASS,.2);A(max(abs(length((p.xy-vec2(0,18.6))/vec2(1.2,1.))-3.6)-1.,max(18.4-p.y,abs(p.z)-1.2)),LEATHER,-.1);A(rbox(p-vec3(-1.,6.,5.),vec3(3.6,2.6,.6),.3),CREAM,.1);tooth(p-vec3(-1.,6.4,5.9),.32,CORAL,0.);for(float s=-1.;s<2.;s+=2.)A(sph(p-vec3(s*12.,2.,4.),2.2),BRASS,-.1);}
  else if(k<3.5){A(cylX(p,3.8,13.),PAPER,.05+(abs(p.y+1.)<.5?-.15:0.));A(max(abs(length(p.yz)-2.2)-.4,abs(p.x)-13.4),PAPER,-.3);A(cylX(p,4.4,1.8),CORAL,.1);A(ell(p-vec3(-2.6,-1.5,4.6),vec3(2.8,1.8,1.4)),CORAL,.2);A(ell(p-vec3(2.6,-1.5,4.6),vec3(2.8,1.8,1.4)),CORAL,.2);A(cone(p,vec3(-.6,-2,4.6),vec3(-2.6,-8,5),1.,1.4),CORAL);A(cone(p,vec3(.6,-2,4.6),vec3(2.4,-8.6,5),1.,1.4),CORAL);}
  else if(k<4.5){for(float j=0.;j<3.;j++){vec3 q=p-vec3((j-1.)*11.,0,3.*mod(j,2.));float n=j<1.?4.:j<2.?6.:2.;if(q.y<n*2.2){float i=clamp(floor(q.y/2.2),0.,n-1.);A(cylY(q-vec3(.8*sin(i*2.+j),i*2.2+1.1,0),4.6,.8)-.2,BRASS,.15-.2*mod(i,2.));}else A(cylY(q-vec3(.8*sin((n-1.)*2.+j),n*2.2-1.1,0),4.6,.8)-.2,BRASS,.2);}}
  else if(k<5.5){A(cap(p,vec3(0,0,0),vec3(0,74,0),1.7),INK,.2);A(cone(p,vec3(0,0,0),vec3(0,9,0),4.6,2.2),INK,.15);A(torY(p-vec3(0,60,0),2.4,1.),INK,.2);vec3 l=p-vec3(0,83,0);A(cone(l,vec3(0,-6,0),vec3(0,6,0),4.,5.6),AMBERG,.35,1.);for(float i=0.;i<4.;i++){float a=i*1.571+.78;A(cap(l,vec3(cos(a)*4.,-7,sin(a)*4.),vec3(cos(a)*6.2,7,sin(a)*6.2),.8),INK,.2);}A(cone(l,vec3(0,7,0),vec3(0,12,0),7.,1.6),INK,.25);A(sph(l-vec3(0,14.4,0),1.6),INK,.3);}
  else tree(p,k-6.);}
#endif
#ifdef STREET
/* P[0]: 0 the cobbles in front, 1 the neighbors, down to the water */
void nb(vec3 p,float w,float h,float s,float lit){float m=mod(s,3.);A(rbox(p-vec3(0,h*.5,0),vec3(w,h*.5,14),.8),m<1.?WALLW:m<2.?WALLR:WALLB,-.12+.06*(n3(p*.1)-.5));vec3 r=p-vec3(0,h,0);A(max(max(r.y-30.+abs(r.x)*30./(w+4.),-r.y-1.),abs(r.z)-17.)*.75,m<1.?BRICK:ASPH,mod(r.y,5.)<1.?-.2:.0);rb(p,vec3(w*.35,h+8.,-6),vec3(w*.35+8.,h+36.,2),.6,BRICK,bk(p,s));for(float i=0.;i<4.;i++){vec2 c=vec2(mod(i,2.)*2.-1.,floor(i/2.));vec3 v=p-vec3(c.x*w*.48,h*.3+c.y*h*.38,14);bool on=mod(i+s,4.)<lit;A(rbox(v,vec3(5.,7,1.),.6),on?AMBERG:INK,on?.28:.1,on?.9:0.);A(max(rbox(v,vec3(6.6,8.6,1.8),.8),-box(v,vec3(4.6,6.6,9))),CREAM,-.18);A(box(v,vec3(.7,7,1.8)),CREAM,-.2);}}
void model(vec3 p){
  if(P[0]<.5){vec2 g=p.xz/vec2(20.,15.);float r=floor(g.y);g.x+=mod(r,2.)*.5;vec2 c=floor(g),f=fract(g)-.5;c.x=mod(c.x,24.);float s=h21(c+3.);vec3 q=vec3(f.x*20.,p.y+2.+s*.6,f.y*15.);A(rbox(q,vec3(9.3,2.6,6.9),2.4)*.8,PATH,-.1+s*.18);A(p.y+2.2,INK,.1);if(p.z>58.)R.x=max(R.x,p.z-58.);float bed=max(p.y+1.6+0.*p.x,p.z-56.);A(bed,STONE,-.2);rb(p,vec3(-400,-3,14),vec3(400,.8,19),.8,STONE,.02+(mod(p.x+400.,24.)<1.?-.3:0.));return;}
  nb(p-vec3(-172,0,-24),36.,74.,1.,2.);nb(p-vec3(-250,0,-30),34.,58.,3.,1.);nb(p-vec3(166,0,-26),34.,64.,2.,1.);nb(p-vec3(242,0,-30),38.,82.,4.,2.);}
#endif
#ifdef INSIDE
/* the waiting room and the operatory with the wall between long gone, as he found them. The hole in the roof is over x 40 */
void model(vec3 p){
  float hx=p.x-44.,hole=max(abs(hx+6.*sin(p.y*.3))-52.-7.*sin(floor(p.x/8.)*3.),-1e3);
  // floor
  {float r=floor((p.z+80.)/9.),o=h11(r)*60.;float h=h21(vec2(floor((p.x+o)/46.),r));float gap=(mod(p.z+80.,9.)<1.2||mod(p.x+o,46.)<1.1)?-.32:0.;float up=h>.9?1.4*sin(p.x*.2):0.;A(max(p.y-up+0.,p.z-44.),h<.05?INK:WOODD,.2*(h-.35)+gap+grain(p.xz)*.7);A(max(p.y+3.,p.z-42.),BARK,-.2);}
  // the back wall: wainscot, wallpaper hanging off it, plaster and brick
  {float w=p.z+46.;float g=fbm(vec3(p.xy*.03,2.));float top=132.-max(0.,34.-abs(hx))*.9-8.*n3(vec3(floor(p.x/6.),1.,1.));bool br=g>.56,pl=g>.47;float st=mod(p.x+400.,14.);float d=max(w,(p.y-top)*.7);if(p.y<32.)A(d,WALLW,(mod(p.x+400.,13.)<1.3?-.34:-.06)+.12*(g-.5)-(g>.6?.2:0.));else A(br?d+1.2:pl?d+.4:d,br?BRICK:pl?CREAM:WALLG,br?bk(p,2.)-.1:pl?-.2+.1*(g-.5):-.1+(st<5.?.07:0.)-(g>.455?.22:0.));rb(p,vec3(-400,31,-46),vec3(400,34.4,-43),.6,WOODD,.02);rb(p,vec3(-400,0,-46),vec3(400,5,-43.4),.6,WOODD);
}
  // the ceiling and what's left of its beams
  {float d=max(-(p.y-128.-1.5*sin(p.x*.05)),-hole);A(max(d,p.z-40.)*.8,CREAM,-.3+.1*(fbm(p*.05)-.5));for(float i=-5.;i<6.;i++){float x=i*52.-10.;vec3 q=p-vec3(x,124,0);if(abs(x-44.)<48.){if(i>.5){vec3 a=vec3(x-2.,126,-40),b=vec3(x+2.,125,-22);A(rbox(p-(a+b)*.5,vec3(3.4,4,10),.8),WOODD,.1);}continue;}A(rbox(q,vec3(3.6,4.4,60),.8),WOODD,.02);}
   {vec3 a=vec3(92,126,-30),b=vec3(62,2,-26),x=normalize(b-a),v=p-(a+b)*.5;float l=dot(v,x);v-=x*l;A(max(max(abs(v.x),abs(v.z))-3.2,abs(l)-length(b-a)*.5)*.8,WOODD,.12+.1*sin(l*.4));}}
  // the window by the door, planked, with the street lamp coming through the cracks
  {vec3 w=p-vec3(-62,78,-44);A(rbox(w,vec3(24,20,1),.6),AMBERG,.15,.75);A(max(rbox(w,vec3(28,24,2.6),.8),-box(w,vec3(23.4,19.4,9))),WOOD,-.12);plk(w,vec3(-29,13,3),vec3(28,11,3),5.6,1.);plk(w,vec3(-28,-1,3),vec3(29,1,3),5.2,3.);plk(w,vec3(-29,-14,3),vec3(28,-12,3),5.4,5.);plk(w,vec3(-20,18,5),vec3(22,-17,5),4.4,7.);}
  // the clock: ten past four
  {vec3 c=p-vec3(-124,92,-42);A(cylZ(c,14.,2.4)-.6,WOODD,.1);A(cylZ(c-vec3(0,0,2.4),11.6,.6),CREAM,.08);float a=atan(c.x,c.y);if(c.z>2.)A(max(abs(length(c.xy)-9.6)-1.1,max(abs(sin(a*6.))*9.-1.,abs(c.z-3.)-.5))*.6,INK);A(cap(c,vec3(0,0,3.6),vec3(sin(1.047)*8.6,cos(1.047)*8.6,3.6),.8),INK);A(cap(c,vec3(0,0,3.6),vec3(sin(2.18)*5.6,cos(2.18)*5.6,3.6),1.1),INK);A(sph(c-vec3(0,0,3.8),1.4),BRASS);}
  // the door he came in by, and eleven years of post behind it
  {vec3 d=p-vec3(-196,0,-44);rb(d,vec3(-24,0,-1),vec3(24,78,2),.8,WOOD,-.1);rb(d,vec3(-18,0,0),vec3(18,72,3.4),.8,TEAL,-.18+grain(d.yx)+(abs(abs(d.x)-13.)<.8||abs(abs(d.y-36.)-29.)<.8?-.25:0.));rb(d,vec3(-10,44,3),vec3(10,62,4),.6,GLASS,-.05);}
  for(float i=0.;i<34.;i++){float a=i*2.4,r=5.6*sqrt(i);vec3 c=vec3(-186.+cos(a)*r*1.35,1.+max(0.,15.-r*.5)*h11(i+2.),-20.+sin(a)*r*.6);vec3 q=p-c;if(length(q)>13.){R.x=min(R.x,length(q)-10.);continue;}q.xz=rot(a*1.7)*q.xz;q.xy=rot((h11(i)-.5)*.9)*q.xy;q.yz=rot((h11(i+7.)-.5)*.8)*q.yz;float k=mod(i,7.);A(rbox(q,vec3(6.6,.8,4.4),.3),k<1.?BLUEG:k<2.?LEATHER:k<3.?FLOW:PAPER,.05+(abs(q.z-abs(q.x)*.5+1.)<.6&&q.y>0.?-.25:0.)+(q.x>3.6&&q.z<-1.8&&q.y>0.?-.3:0.));}
  // one broken chair, under the hole
  {vec3 c=p-vec3(38,0,-8);A(cylY(c-vec3(0,2,0),17.,2.)-.6,STEEL,-.1);A(cylY(c-vec3(0,12,0),4.6,10.),STEEL);vec3 q=c-vec3(0,25,0);q.xy=rot(-.1)*q.xy;float te=n3(vec3(q.xz*.3,3.));A(rbox(q,vec3(26,5,12.5),3.6),te>.66?CREAM:CORAL,-.14+.08*sin(q.x*.5));vec3 l=q-vec3(35,-9,0);l.xy=rot(.75)*l.xy;A(rbox(l,vec3(15,3.6,11.5),3.),CORAL,-.18);vec3 b=q-vec3(-33,19,0);b.xy=rot(.36)*b.xy;A(rbox(b,vec3(4.6,23,12.),3.6),n3(vec3(b.yz*.26,8.))>.64?CREAM:CORAL,-.14);vec3 h=b-vec3(2,29,0);h.xy=rot(-.5)*h.xy;A(rbox(h,vec3(4,7,8.),3.),CORAL,-.1);A(cap(q,vec3(-14,10,13),vec3(12,8,13),2.),STEEL,-.05);A(cap(q,vec3(-14,2,13),vec3(-14,10,13),1.3),STEEL);for(float i=0.;i<9.;i++){float a=i*2.1;A(sph(q-vec3(9.+3.*cos(a),6.+i*1.3,3.*sin(a)),.9),STEEL,.2);}
    A(cap(c,vec3(-24,0,-18),vec3(-24,72,-18),1.6),STEEL,-.1);A(cap(c,vec3(-24,72,-18),vec3(4,84,-10),1.4),STEEL,-.1);vec3 u=c-vec3(8,80,-8);u.xy=rot(1.2)*u.xy;A(max(ell(u,vec3(11,6,11)),u.y-1.)*.8,STEEL,.0);A(sph(u-vec3(0,-1,0),3.4),GLASS,-.1);}
  // plaster, slates and laths under it
  for(float i=0.;i<26.;i++){float a=i*2.4,r=11.5*sqrt(i);vec3 c=vec3(74.+cos(a)*r*1.1,1.5,2.+sin(a)*r*.5);if(c.z<-38.||c.z>36.)continue;vec3 q=p-c;float s=2.6+3.4*h11(i);if(length(q)>s+8.){R.x=min(R.x,length(q)-s-5.);continue;}q.xz=rot(a)*q.xz;q.xy=rot(h11(i+1.)*.7)*q.xy;float k=mod(i,4.);A(rbox(q,k<1.?vec3(s*2.2,.8,1.4):vec3(s,s*.5,s*.8),.5),k<1.?WOOD:k<2.?ASPH:k<3.?CREAM:BRICK,-.05);}
  // the desk
  {vec3 d=p-vec3(168,0,-18);rb(d,vec3(-40,30,-16),vec3(40,35,17),1.,WOOD,.05+grain(d.xz));rb(d,vec3(-37,0,-13),vec3(-15,30,14),1.,WOODD,.08+(abs(mod(d.y,10.)-1.)<.7?-.3:0.));for(float i=0.;i<3.;i++)A(sph(d-vec3(-26,5.+i*10.,14.6),1.4),BRASS);rb(d,vec3(32,0,-13),vec3(37,30,14),.8,WOODD,.05);rb(d,vec3(-15,4,-13),vec3(33,30,-10),.6,WOODD,-.1);}
  // the hook
  A(rbox(p-vec3(196,86,-43),vec3(11,5,1.8),.8),WOOD,.1);A(cap(p,vec3(196,86,-42),vec3(196,83,-36),1.2),BRASS);A(cap(p,vec3(196,83,-36),vec3(196,86,-34),1.2),BRASS,.2);
  // a frame gone crooked, and webs in every corner
  {vec3 f=p-vec3(122,88,-43);f.xy=rot(.2)*f.xy;A(max(rbox(f,vec3(13,16,2),.8),-box(f-vec3(0,0,2),vec3(10,13,1.6))),BRASS,-.15);A(box(f,vec3(10,13,.8)),WALLB,-.1);A(ell(f-vec3(0,-4,1),vec3(6,8,1)),INK,.3);A(sph(f-vec3(0,5,1),4.),SKIN2,-.1);}
  web(p-vec3(-247,126,-41),vec2(1,-1),46.);web(p-vec3(247,126,-41),vec2(-1,-1),40.);web(p-vec3(-34,54,-40),vec2(-1,1),22.);web(p-vec3(128,30,-34),vec2(-1,-1),22.);web(p-vec3(-92,124,-38),vec2(1,-1),30.);
  if(abs(p.x)>250.)R.x=max(R.x,abs(p.x)-250.);
}
#endif
#ifdef LAMPH
/* the headlamp on its hook. P[0]: lit. Somebody scratched two letters in the band */
void model(vec3 p){vec3 q=p;float d=length(vec2(length((q.xy-vec2(0,-13))/vec2(.86,1.))-12.5,0.));float bn=max(abs(length((q.xy-vec2(0,-13))/vec2(.9,1.))-12.6)-1.3,abs(q.z)-4.);A(bn*.8,LEATHER,.0);rb(q,vec3(-14.6,-30.5,3.2),vec3(14.6,-21.5,5.4),1.,LEATHER,.12);vec2 u=floor(q.xy-vec2(-9.,-29.));if(q.z>4.6){vec2 a=u;bool on=(a.x==0.||a.x==3.)&&a.y>=0.&&a.y<4.||(a.x==1.||a.x==2.)&&(a.y==4.||a.y==2.);vec2 l=u-vec2(12,0);on=on||(l.x==0.&&l.y>=0.&&l.y<5.)||(l.y==0.&&l.x>0.&&l.x<4.)||(u.x==5.&&u.y==0.)||(u.x==17.&&u.y==0.);if(on&&abs(q.y+26.)<4.)A(R.x-.3,CREAM,.3);}
  vec3 l=q-vec3(0,-17,9);l.yz=rot(.25)*l.yz;A(cylZ(l,7.2,4.)-.6,BRASS,.05);A(cylZ(l-vec3(0,0,4.2),5.8,1.),P[0]>.5?AMBERG:GLASS,P[0]>.5?.4:-.05,P[0]);A(torZ(l-vec3(0,0,4.8),6.6,1.1),BRASS,.15);A(cap(l,vec3(0,7,-2),vec3(0,10,-2),1.4),BRASS,.1);}
#endif
#ifdef JAR
/* the savings. P[0]: how full */
void model(vec3 p){float f=P[0]*17.;A(max(cylY(p-vec3(0,1.+f*.5,0),7.4,f*.5+.5)-.4,-1e3),f>.2?BRASS:GLASS,.05+.35*(n3(p*.8)-.5));A(max(abs(cylY(p-vec3(0,11,0),8.4,10.)-1.)-.4,p.z-2.),GLASS,.12);for(float s=-1.;s<2.;s+=2.)A(cap(p,vec3(s*9.,2,1),vec3(s*9.,20,1),.8),GLASS,.4);A(torY(p-vec3(0,21.6,0),7.4,1.5),GLASS,.3);A(torY(p-vec3(0,1,0),8.4,1.3),GLASS,.1);A(max(rbox(p-vec3(0,10,8.4),vec3(6,4.4,1.),.6),-1e3),PAPER,.1);tooth(p-vec3(0,10.6,9.6),.5,CORAL,.0);}
#endif
#ifdef CATS
/* Mason, from the side. P: 0 tail, 1 eyes shut, 2 looking up, 3 mouth */
void model(vec3 p){float b=smin(ell(p-vec3(-4,9,0),vec3(11.5,9.5,8)),ell(p-vec3(4,10,0),vec3(8,9,7)),4.);A(b,CATF,.05+(mod(p.x+p.y*.3+30.,6.)<1.8&&p.y>9.?-.22:0.));A(ell(p-vec3(9.,3.,3.4),vec3(4.,2.4,2.4)),WHITE,.05);A(ell(p-vec3(9.,3.,-2.6),vec3(4.,2.4,2.4)),WHITE,-.05);A(ell(p-vec3(8.4,9,3.),vec3(4,5.4,3.4)),WHITE,.05);
  vec3 h=p-vec3(10,21.+P[2],2);h.xy=rot(-P[2]*.16)*h.xy;A(ell(h,vec3(8.6,7.6,7.6)),CATF,.08+(abs(abs(h.x)-2.4)<.7&&h.y>3.?-.25:0.));for(float s=-1.;s<2.;s+=2.){A(cone(h,vec3(s*5.,5,0),vec3(s*7.,12.4,-.4),3.2,.8),CATF);A(cone(h,vec3(s*5.2,5.6,1.6),vec3(s*6.8,10.6,1.2),1.8,.5),PINK);vec3 e=h-vec3(s*3.6,.8,6.6);if(P[1]>.5)A(max(abs(length(e.xy-vec2(0,1.2))-2.)-.55,max(e.y-.4,abs(e.z)-1.4)),INK);else{A(ell(e,vec3(1.9,2.2,1.2)),LEAF,.35,.35);A(ell(e-vec3(0,0,.6),vec3(.7,1.8,1.)),INK);}for(float j=0.;j<2.;j++)A(cap(h,vec3(s*4.,-2.-j*1.2,6.6),vec3(s*12.,-1.-j*3.,5.),.35),WHITE);}
  A(ell(h-vec3(0,-3.,6.),vec3(3.6,2.6,2.6)),WHITE,.1);A(sph(h-vec3(0,-1.6,8.6),.9),PINK,.1);if(P[3]>.5)A(ell(h-vec3(0,-4.4,8.2),vec3(1.3,1.5,1.)),MOUTH);
  float t=P[0];vec3 a=vec3(-14,5,-2),c=a+vec3(-6,3.+1.*t,3),d=c+vec3(-3.+t*2.,8,1);A(cap(p,a,c,2.8),CATF,-.02);A(cap(p,c,d,2.6),CATF,.02);A(sph(p-d,2.9),WHITE);}
#endif
