// P: 0 squash 1 lean 2 legL 3 legR 4..6 right hand 7 tool angle 8 tool id 9..11 left hand 12 face 13 blink 14 scarf phase 15 tool tilt 16 body y 17 look
float wood1(vec3 p){return .1*sin(p.y*1.7+sin(p.x*.6)*2.);}
void tool(vec3 p,float id){
  if(id<.5){ // scaler
    float d=cylY(p-vec3(0,6,0),2.,11.)-.4;A(d,TEAL,(mod(p.y,3.)<1.?-.3:.05));A(cylY(p-vec3(0,-6,0),2.7,1.2),BRASS);A(cylY(p-vec3(0,17,0),2.5,1.2),BRASS);
    float s=cone(p,vec3(0,18,0),vec3(0,25,0),1.7,1.2);s=min(s,cone(p,vec3(0,25,0),vec3(4.5,30,0),1.3,1.2));s=min(s,cone(p,vec3(4.5,30,0),vec3(10,30,0),1.3,1.1));s=min(s,cone(p,vec3(10,30,0),vec3(13,24.5,0),1.2,.6));A(s,STEEL,.12);
  }else if(id<1.5){ // handpiece
    A(cone(p,vec3(0,-6,0),vec3(0,15,0),2.6,3.4),STEEL,p.y>2.&&p.y<9.&&mod(p.y,2.)<1.?-.3:0.);A(cylY(p-vec3(0,-1,0),3.5,1.5),TEAL);A(cylY(p-vec3(0,12,0),3.9,1.2),BRASS);
    float d=cone(p,vec3(0,15,0),vec3(3,22,0),3.,2.6);A(d,STEEL,.06);A(cap(p,vec3(3,25,0),vec3(7,23,0),4.),STEEL,.05);A(cylY((p-vec3(7.5,17.,0))*1.,1.1,4.),AMBERG,mod(p.y+p.x,2.)<1.?-.2:.2,.35);A(cap(p,vec3(3,29,0),vec3(3.3,29,0),1.5),TEAL);
  }else if(id<2.5){ // rubber dam: a round shield on a frame
    vec3 q=p-vec3(2,9,0);q.xy=rot(.05)*q.xy;float s=max(rbox(q,vec3(16,17,2.2),2.),length(q.xy)-20.);float g=max(abs(q.z)-1.,length(q.xy)-17.);A(max(max(abs(q.x)-14.,abs(q.y)-15.),abs(q.z+.3*cos(length(q.xy)*.2))-1.1),TEAL,.12+.1*n3(q*.3));
    float fr=max(max(abs(q.x)-16.5,abs(q.y)-17.5),abs(q.z)-2.);fr=max(fr,-max(abs(q.x)-13.8,abs(q.y)-14.8));A(fr,STEEL);for(float i=-1.;i<2.;i++){vec3 t=q-vec3(i*7.5,-1.+abs(i)*1.,1.5);A(rbox(t,vec3(3.,5.,2.5),2.2),ENAMEL,.08);A(torZ(t-vec3(0,-3.6,-.4),3.2,1.),TEAL,-.25);}
    for(float i=0.;i<4.;i++){vec2 c=vec2(mod(i,2.)*2.-1.,floor(i/2.)*2.-1.)*vec2(15.,16.);A(sph(q-vec3(c,1.5),1.7),BRASS);}
  }else if(id<3.5){ // lidocaine syringe
    float gl=cylY(p-vec3(0,8,0),3.7,8.);A(gl,p.y<11.?BLUEG:GLASS,.1+(abs(p.x+1.6)<.6?.3:0.)+(mod(p.y,4.)<1.&&p.x>1.?-.35:0.),p.y<11.?.18:0.);A(cylY(p-vec3(0,17,0),4.2,1.3),STEEL);A(cylY(p-vec3(0,-.5,0),4.2,1.2),STEEL);A(box(p-vec3(0,-1.5,0),vec3(8.,1.1,2.)),STEEL,.05);A(torZ(p-vec3(-8.5,-1.5,0),2.,1.),STEEL);A(torZ(p-vec3(8.5,-1.5,0),2.,1.),STEEL);A(cylY(p-vec3(0,-6,0),1.4,5.),STEEL);A(torZ(p-vec3(0,-12.5,0),3.,1.2),BRASS);A(cone(p,vec3(0,18,0),vec3(0,21,0),2.4,1.2),BRASS);A(cylY(p-vec3(0,26,0),.7,5.5),STEEL,.35);
  }else if(id<4.5){ // antibiotic capsule
    float d=cap(p,vec3(0,1,0),vec3(0,15,0),6.2);A(d,p.y>8.?CORAL:CREAM,.05+(abs(p.x+2.5)<.9&&p.y>0.&&p.y<16.?.35:0.)+(abs(p.y-8.)<.7?-.35:0.));
  }else if(id<5.5){ // mouth mirror
    A(cylY(p-vec3(0,5,0),1.9,10.)-.3,CORAL,mod(p.y,3.)<1.?-.25:.05);A(cylY(p-vec3(0,-5.5,0),2.6,1.),BRASS);A(cylY(p-vec3(0,15.5,0),2.4,1.),BRASS);A(cap(p,vec3(0,16,0),vec3(1,21,0),1.2),STEEL);vec3 q=p-vec3(2,29,0);A(cylZ(q,8.4,1.6)-.4,STEEL);A(cylZ(q-vec3(0,0,1.8),6.8,.5),GLASS,.05+(abs(q.x+q.y+2.)<1.3?.55:0.)+(abs(q.x+q.y-3.)<.6?.4:0.),.12);
  }else if(id<6.5){ // curing light
    A(cone(p,vec3(0,-5,0),vec3(0,14,0),3.6,3.2),CREAM,.05);A(cylY(p-vec3(0,2,0),3.9,2.),TEAL);A(sph(p-vec3(0,8,3.2),1.4),CORAL,.2,.3);A(cylY(p-vec3(0,14.5,0),3.7,1.1),STEEL);float d=cone(p,vec3(0,15,0),vec3(0,23,0),2.6,2.);d=min(d,cone(p,vec3(0,23,0),vec3(6,28,0),2.,2.4));A(d,STEEL);A(sph(p-vec3(7.5,29.2,0),3.),BLUEG,.4,.9);
  }else if(id<7.5){ // loupes
    vec3 q=p-vec3(0,10,0);for(float i=-1.;i<2.;i+=2.){vec3 l=q-vec3(i*8.,0,0);A(cylZ(l-vec3(0,0,2),6.4,4.),STEEL,.02);A(torZ(l-vec3(0,0,6),5.8,1.4),BRASS);A(cylZ(l-vec3(0,0,5.6),5.,.6),BLUEG,(l.x+l.y<-1.?.0:.2)+(length(l.xy-vec2(-2,2))<1.4?.7:0.),.25);A(cap(q,vec3(i*13.,1,0),vec3(i*17.,2,-12.),1.3),TEAL);}A(cap(q,vec3(-3,1,2),vec3(3,1,2),1.5),BRASS);A(cap(q,vec3(-12,5,0),vec3(12,5,0),1.6),TEAL);
  }else{ // floss
    vec3 q=p-vec3(0,8,0);A(rbox(q,vec3(9.5,11.,5.),3.),TEAL,.02);A(max(rbox(q-vec3(0,7.8,0),vec3(10,4,5.5),2.5),-1e3),CREAM);A(cylZ(q-vec3(0,-2.,4.6),5.6,1.2),CREAM,mod(length(q.xy-vec2(0,-2)),2.)<1.?-.18:.05);A(cylZ(q-vec3(0,-2,5.4),1.8,1.),BRASS);float s=cap(q,vec3(5,11,0),vec3(9,17,0),1.);s=min(s,cap(q,vec3(9,17,0),vec3(15,16,2),1.));s=min(s,cap(q,vec3(15,16,2),vec3(16,8,3),1.));A(s,WHITE,.1);A(box(q-vec3(5,11.5,0),vec3(2.4,1.5,2.)),STEEL);
  }
}
#ifndef TOOLONLY
#ifdef GOWN
// a cap a size too small and a gown a size too long, with the lilac that dentistry wears
void gown(vec3 p,vec3 q){float a=atan(p.z,p.x),f=.9*sin(a*11.);float d=max(cone(p,vec3(0,6,0),vec3(0,19,0),21.5+f*.6,15.5),max(p.y-19.,2.6+f*.5-p.y+max(0.,p.z)*.0))*.8;A(d,INK,.24+.12*sin(a*11.)+(abs(p.x-1.)<1.2&&p.z>0.?-.2:0.));
  float c=(length(vec2(length(p.xz/vec2(1.,.86))-14.8+max(0.,p.z)*.12,p.y-18.6+max(0.,p.z)*.42))-3.1)*.8;A(c,LILAC,.2);A(max(abs(abs(p.x-1.)-5.2)-1.9,max(cone(p,vec3(0,6,0),vec3(0,19,0),22.3+f*.6,16.3),max(p.y-18.,4.-p.y)))*.8,LILAC,.12);
  vec3 h=q-vec3(-1,21.5,1);h.xy=rot(P[20])*h.xy;h.y-=P[21];A(max(ell(h-vec3(0,-3,0),vec3(13.5,9.,12.)),abs(h.y)-3.4)*.8,INK,.18);vec3 b=h-vec3(0,4.4,0);b.xz=rot(.62)*b.xz;A(rbox(b,vec3(16.5,1.5,16.5),.7),INK,.34);A(sph(h-vec3(0,6.4,0),1.7),BRASS,.2);float s=P[14];vec3 t0=vec3(0,6.4,0),t1=vec3(12.5,6.2,14.5),t2=t1+vec3(1.5+2.*sin(s),-10.,1.+1.5*cos(s));A(min(cap(h,t0,t1,.9),cap(h,t1,t2,.9)),BRASS,.15);A(cone(h,t2,t2+vec3(.6*sin(s),-5.,0),1.4,2.3),BRASS,.3);}
#endif
void model0(vec3 p0){
  vec3 p=p0;p.y-=P[16];float sq=P[0];p.xy=rot(P[1])*p.xy;vec3 q=p-vec3(0,29,0);q.y/=1.-sq*.22;q.xz/=1.+sq*.14;
  // body: a molar with four cusps and two stubby roots
  float tp=1.+max(0.,-q.y)*.010-max(0.,q.y)*.004;vec3 b=vec3(q.x*tp,q.y,q.z*tp);
  float d=rbox(b,vec3(18.5,15.,14.5),10.5);for(float i=0.;i<4.;i++){vec2 c=vec2(mod(i,2.)*2.-1.,floor(i/2.)*2.-1.);d=smin(d,ell(b-vec3(c.x*9.,11.5+c.y*-.8,c.y*6.5),vec3(9.2,9.5,8.2)),5.);}
  d=smax(d,-cap(b,vec3(-20,22.5,0),vec3(20,22.5,0),3.4),4.);d=smax(d,-cap(b,vec3(0,22.,-20),vec3(0,22.,20),3.6),4.);
  float body=d;
  vec3 fl=vec3(-8.5,4.+P[2]*5.,P[2]*3.),fr=vec3(8.5,4.+P[3]*5.,P[3]*3.);
#ifdef FILM
  fl.xz+=P[19]*9.*vec2(.88,.48);fr.xz-=P[19]*9.*vec2(.88,.48); // a real stride, along the way he's going
#endif
  float lg=min(cone(p,vec3(-8,17,0),fl,7.4,5.),cone(p,vec3(8,17,0),fr,7.4,5.));lg=min(lg,min(ell(p-fl-vec3(0,-1.,1.8),vec3(5.6,3.6,7.)),ell(p-fr-vec3(0,-1.,1.8),vec3(5.6,3.6,7.))));d=smin(d,lg,4.);
  float m=ENAMEL,bi=.1+.05*n3(p*.25),em=0.;
  if(q.z>2.&&d<1.5){ // the face, painted on
    vec2 f=vec2(q.x,q.y);float ex=abs(f.x-P[17])-7.6;float ff=P[12];float ey=f.y-1.5;
    if(ff<.5||ff>3.5){float hgt=P[13]>.5?.8:5.6;if(length(vec2(ex/3.5,(ey)/hgt))<1.){m=INK;bi=-.25;if(P[13]<.5){float gx=f.x-P[17]-sign(f.x-P[17])*7.6;if(length((vec2(gx,ey)-vec2(1.1,2.1))/vec2(1.7,1.9))<1.){m=WHITE;bi=.6;em=.25;}else if(ey<-2.4){m=LILAC;bi=-.1;}}}}
    if(ff>3.5&&abs(ey-7.4+ex*sign(f.x-P[17])*0.-abs(ex+3.)*.25)<.9&&abs(ex)<4.){m=INK;bi=-.2;}
    if(ff>.5&&ff<1.5){float a=length(vec2(ex,ey+1.))-3.7;if(abs(a)<1.&&ey>-1.3){m=INK;bi=-.25;}}
    if(ff>1.5&&ff<2.5){float s=sign(f.x-P[17]);float g=abs(abs(ey)-(ex*s*-s+3.)*.55);if(g<1.&&abs(ex)<3.3){m=INK;bi=-.25;}}
    if(ff>2.5&&ff<3.5){float a=length(vec2(ex,ey-1.))-3.6;if(abs(a)<.9&&ey<0.){m=INK;bi=-.2;}}
    if(length(vec2((abs(f.x-P[17]*.8)-13.4)/2.9,(f.y+5.)/2.))<1.){m=PINK;bi=.12;}
#ifdef TALKING
    // close up his brows say more, and his mouth can shut: P[22] the brows, up in the middle or raised; P[23] a mouth of its own, a smile, a small round word or a worried line
    {float s=sign(f.x-P[17]),br=P[22];if(br>.5&&abs(ex)<3.6&&abs(ey-(br>1.5?8.6-ex*ex*.13:7.6-ex*.3))<.85){m=INK;bi=-.15;}}
    vec2 mo=vec2(f.x-P[17],f.y+5.2);float mt=P[23];if(mt>.5){float a=mt<1.5?abs(mo.y+1.4-mo.x*mo.x*.13)-.75:mt<2.5?length(mo+vec2(0,1.2))-2.5:abs(mo.y+1.6+mo.x*mo.x*.1)-.75;if(a<0.&&abs(mo.x)<3.6){m=mt>1.5&&mt<2.5?MOUTH:INK;bi=-.2;}}else if(ff<1.5||ff>3.5){
#else
    vec2 mo=vec2(f.x-P[17],f.y+5.2);if(ff<1.5||ff>3.5){
#endif
float w=ff>.5&&ff<1.5?5.:3.7;if(length(mo/vec2(w,w*1.05))<1.&&mo.y<.4){m=mo.y<-1.7?CORAL:MOUTH;bi=mo.y<-1.7?.2:-.2;}}else if(ff<2.5){if(length(mo/vec2(2.6,2.2))<1.){m=MOUTH;bi=-.2;}}else if(length(mo/vec2(1.7,1.4))<1.){m=MOUTH;bi=-.1;}
  }
  A(d,m,bi,em);
#if !defined(FILM)||defined(LAMPON)
  // headband and lamp
  float bn=max(body-1.5,abs(q.y-12.2)-2.);A(bn,LEATHER,abs(abs(q.y-12.2)-1.5)<.5?.12:-.08);vec3 l=q-vec3(P[17]*.6,14.,14.);l.yz=rot(-.25)*l.yz;A(cylZ(l,4.6,2.4)-.5,BRASS,.05);A(cylZ(l-vec3(0,0,2.4),3.6,1.1),AMBERG,.4,1.);A(torZ(l-vec3(0,0,2.8),4.,.8),BRASS,.15);
#endif
#ifdef LAMPON
  // from the side it's small, so it stands a little prouder, with a dark rim: it's his, and he's about to be told whose it was
  {vec3 u=q-vec3(P[17]*.6,14.6,17.);u.yz=rot(-.2)*u.yz;A(cylZ(u,5.6,2.2)-.4,INK,.1);A(cylZ(u-vec3(0,0,2.6),4.4,.8),AMBERG,.45,1.);A(torZ(u-vec3(0,0,2.6),4.9,.9),BRASS,.1);}
#endif
#ifdef GOWN
  gown(p,q);
#else
  // knitted scarf
  vec3 s=p-vec3(0,13.6,0);float an=atan(s.z,s.x);float rr=length(s.xz/vec2(1.,.84));float kn=abs(sin(an*17.+s.y*1.3))*.55;float sc=(length(vec2(rr-15.2,s.y*.98))-4.3-kn)*.8;float st=mod(floor((an+PI)*3.5),2.);A(sc,st>.5?TEAL:CREAM,(kn-.3)*.35+(st>.5?.05:-.05));
  float ph=P[14];vec3 a0=vec3(-13,15,-7);for(float i=0.;i<5.;i++){vec3 a1=a0+vec3(-6.2,-1.6+sin(ph-i*1.1)*(1.2+i*.75),-1.2);vec3 tq=p;float dd=cap(tq,a0,a1,1.);float tl=max(abs(dd)-1.,0.);dd=cap(vec3(p.x,(p.y-a0.y)*.45+a0.y,p.z),a0,vec3(a1.x,(a1.y-a0.y)*.45+a0.y,a1.z),1.9);A(dd,mod(i,2.)>.5?CREAM:TEAL,.12*sin(p.y*2.2+p.x));a0=a1;}
  for(float i=-1.;i<2.;i++)A(cap(p,a0+vec3(0,i*2.4,0),a0+vec3(-4.,i*3.+sin(ph-5.5)*2.,0),.8),CREAM);
#ifndef FILM
  // satchel
  vec3 g=p-vec3(-14.5,14,-9);g.xz=rot(.5)*g.xz;A(rbox(g,vec3(6.5,6.5,4.5),1.8),LEATHER,-.05);A(rbox(g-vec3(0,3.,-.6),vec3(7.1,4.4,5.1),1.8),LEATHER,.12);A(sph(g-vec3(0,-1.6,-5.2),1.3),BRASS,.2);
#endif
#endif
  // mittens and tool
  vec3 hr=vec3(P[4],P[5],P[6]),hl=vec3(P[9],P[10],P[11]);A(cap(p,vec3(16.5,20,5),hr,2.7),ENAMEL,.05);A(cap(p,vec3(-16.5,20,5),hl,2.7),ENAMEL,-.05);
#ifdef GOWN
  // no mittens on the big day: wide sleeves, and his own hands
  A(cone(p,vec3(14,20,4),mix(vec3(16.5,20,5),hr,.72),3.4,5.2)*.8,INK,.2);A(cone(p,vec3(-14,20,4),mix(vec3(-16.5,20,5),hl,.72),3.4,5.2)*.8,INK,.14);
  float hd=smin(sph(p-hr,4.),sph(p-hr-vec3(-1.8,2.8,2.2),1.8),1.6);A(hd,ENAMEL,.06);hd=smin(sph(p-hl,4.),sph(p-hl-vec3(1.8,2.8,2.2),1.8),1.6);A(hd,ENAMEL,.0);
#else
  float hd=smin(sph(p-hr,4.9),sph(p-hr-vec3(-1.6,3.,2.6),2.4),2.);A(hd,TEAL,.08+.1*sin(p.y*2.6));A(torY(p-hr+vec3(1.2,3.,0),3.2,1.3),CREAM);hd=smin(sph(p-hl,4.9),sph(p-hl-vec3(1.6,3.,2.6),2.4),2.);A(hd,TEAL,.08+.1*sin(p.y*2.6));
#endif
  if(P[8]>-.5){vec3 t=p-hr;t.zy=rot(P[15])*t.zy;t.xy=rot(P[7])*t.xy;tool(t,P[8]);}
}
void model(vec3 p){
#ifdef SMALL
 p/=SMALL;if(P[18]>.5)p.xz=-p.xz;model0(p);R.x*=SMALL;
#else
 model0(p);
#endif
}
#else
void model(vec3 p){p.xy=rot(P[7])*p.xy;tool(p,P[8]);}
#endif
