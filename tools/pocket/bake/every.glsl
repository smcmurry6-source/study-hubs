/* What only the end of the finale shows (docs/boards/game/FINALE.md, films 4 and 5): the clock near to, the headlamp's band, Sweet on the desk, the shops along the street with nobody's lamp lit yet,
   and the lantern in Gumwood. After finale.glsl, which it borrows from. One pixel to a unit */
float sg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,c=b-a;return length(q-c*clamp(dot(q,c)/dot(c,c),0.,1.));}
/* the letters anybody has put on anything, five wide and seven high: 0 A, 1 L, 2 S, 3 T, 4 a full stop */
float let(vec2 p,float k){if(k<.5)return min(min(sg(p,vec2(-2.6,-3.5),vec2(0,3.5)),sg(p,vec2(2.6,-3.5),vec2(0,3.5))),sg(p,vec2(-1.6,-1),vec2(1.6,-1)));if(k<1.5)return min(sg(p,vec2(-2,3.5),vec2(-2,-3.5)),sg(p,vec2(-2,-3.5),vec2(2.2,-3.5)));
  if(k<2.5)return min(min(min(sg(p,vec2(2.2,2.8),vec2(-.6,3.5)),sg(p,vec2(-.6,3.5),vec2(-2.,1.7))),sg(p,vec2(-2.,1.7),vec2(2.,-1.6))),min(sg(p,vec2(2.,-1.6),vec2(.6,-3.5)),sg(p,vec2(.6,-3.5),vec2(-2.2,-2.8))));if(k<3.5)return min(sg(p,vec2(0,3.4),vec2(0,-3.5)),sg(p,vec2(-2.8,3.5),vec2(2.8,3.2)));return length(p-vec2(0,-3.3));}
#ifdef CLOCKUP
/* the waiting room's clock, near to. P: 0 which way the pendulum hangs; 1 how far the glass is open; 2 the peg's in; 3 his hand (0 none, 1 on the glass, 2 in behind, 3 out with the peg, 4 a finger on the pendulum); 4 a minute later */
void hand1(vec3 p0,vec3 t,vec3 k,vec3 r){float d=min(cone(p0,k,t,6.2,4.6),cone(p0,r,k,7.6,6.4));A(d,SKIN1,.12);A(ell(p0-t-vec3(-1.4,2.6,2.6),vec3(3.2,1.8,2.2)),PINK,.3);vec3 h=r+vec3(13,-9,0);A(smin(ell(p0-h,vec3(17,14,11)),cap(p0,h+vec3(-7,-7,6),h+vec3(2,-9,7),6.),5.),SKIN1,.04);for(float i=0.;i<3.;i++)A(cone(p0,h+vec3(-8.,-1.-i*5.,5.-i*2.),h+vec3(-15.+i*2.,-7.-i*4.,7.-i*2.),5.8,5.),SKIN1,-i*.06);A(cone(p0,h+vec3(15,-7,-1),h+vec3(130,-66,-4),15.,24.),ROPE,.05*sin(p0.x*1.2)*sin(p0.y*1.2)-.02);A(cone(p0,h+vec3(14,-6.6,-1),h+vec3(18,-8.6,-1),14.,14.6),ROPE,.2);}
void model(vec3 p){
  // the dial's box, the long case under it, and a carved bit at the bottom that Gus has always meant to ask about
  {vec3 c=p-vec3(0,44,0);A(cylZ(c,40.,7.)-1.,WOOD,.06+.06*sin(atan(c.x,c.y)*30.)*sin(length(c.xy)));A(max(abs(length(c.xy)-34.6)-1.6,abs(c.z-7.)-2.),BRASS,.12);A(cylZ(c-vec3(0,0,7.4),33.4,1.),CREAM,.18+.04*(n3(p*.2)-.5));
   if(c.z>6.){float a=atan(c.x,c.y),n=mod(a*12./6.2832+.5,1.)-.5,l=length(c.xy);A(max(max(abs(n)*l*.52-.9,abs(l-27.6)-3.4),abs(c.z-8.6)-.5)*.7,INK);float m=mod(a*60./6.2832+.5,1.)-.5;A(max(max(abs(m)*l*.1-.35,abs(l-32.)-.8),abs(c.z-8.6)-.4)*.7,INK,.2);float mi=1.047+P[4]*.105,ho=2.18+P[4]*.009;A(cone(c,vec3(0,0,9.6),vec3(sin(mi)*24.,cos(mi)*24.,9.6),1.7,.9),INK);A(cone(c,vec3(0,0,9.2),vec3(sin(ho)*15.,cos(ho)*15.,9.2),2.4,1.5),INK);A(sph(c-vec3(0,0,10),2.8),BRASS,.2);}}
  {vec3 c=p-vec3(0,-36,0);float hole=box(c-vec3(0,-3,8),vec3(17,33,12));A(max(rbox(c,vec3(23.,43,8.),1.4),-hole),WOOD,.04+grain(c.yx)*.8);A(max(box(c-vec3(0,-3,-4.6),vec3(18,34,1)),-1e3),WOODD,-.22+grain(c.yx));A(cone(p,vec3(-9,-82,0),vec3(9,-82,0),5.,5.),WOOD,.1);A(cone(p,vec3(0,-84,0),vec3(0,-92,0),4.,1.4),WOOD,.14);}
  // the pendulum, and what's been holding it: a small wooden peg, in behind
  {vec3 c=p-vec3(0,0,1.6);c.xy=rot(-P[0])*c.xy;A(cap(c,vec3(0,-2,0),vec3(0,-50,0),1.),BRASS,.05);A(cylZ(c-vec3(0,-53,0),9.4,1.4)-.6,BRASS,.22+.08*sin(length(c.xy-vec2(0,-53))*2.));if(P[2]>.5)A(cap(p,vec3(10.6,-39,-3),vec3(-1.6,-36,4.),1.9),WOOD,.3);}
  // the glass: hung on the left
  {vec3 c=p-vec3(-18.4,-39,8.6);c.xz=rot(-P[1])*c.xz;c.x-=18.4;A(frame(c,vec2(15.8,31.6),2.6,1.),BRASS,.06);A(sph(c-vec3(17.,0,1.6),1.9),BRASS,.3);for(float i=0.;i<2.;i++)A(max(sg(c.xy,vec2(-9.+i*5.,8.+i*2.),vec2(-2.+i*5.,20.+i*2.))-.6,abs(c.z)-.4),GLASS,.5);}
  if(P[3]>.5){float k=P[3];if(k<1.5)hand1(p,vec3(19,-40,13),vec3(31,-30,15),vec3(45,-38,14));else if(k<2.5)hand1(p,vec3(10,-39,3),vec3(23,-31,11),vec3(38,-37,13));else if(k<3.5){hand1(p,vec3(26,-26,17),vec3(38,-18,16),vec3(52,-27,14));A(cap(p,vec3(27,-24,21),vec3(16,-16,21),2.1),WOOD,.34);}else hand1(p,vec3(9.4+53.*sin(P[0])*1.,-52,3.),vec3(24,-42,9),vec3(38,-47,12));}
}
#endif
#ifdef BANDS
/* the headlamp, turned over in two mittens: P[0] how far round it's been turned, 0 the lamp, 1 the inside of the band, with whose it has been. P[1] 1: hanging on its hook, no mittens */
void model(vec3 p){
  if(P[1]>.5){vec3 q=p-vec3(0,-2,0);A(cap(p,vec3(0,34,-8),vec3(0,31,1),1.6),BRASS,.1);A(sph(p-vec3(0,34,1),2.4),BRASS,.3);float d=max(abs(length(q.xy/vec2(.8,1.))-32.)-1.3,abs(q.z)-6.);A(d*.75,WOODD,.05);vec3 l=q-vec3(0,-31,3);A(cylZ(l,13.,7.)-1.,BRASS,.08);A(cylZ(l-vec3(0,0,7.4),10.4,1.),WHITE,.3,.5);A(cylZ(l-vec3(0,14,1),3.,2.),BRASS,-.05);return;}
  float k=P[0];vec3 q=p;if(k<.5){float d=max(abs(length(q.xz/vec2(1.3,.7))-38.)-1.6,abs(q.y)-10.);A(d*.65,WOODD,.05+(abs(abs(q.y)-8.)<.6&&mod(q.x+90.,4.)<2.4?.4:0.));vec3 l=q-vec3(0,0,30);A(cylZ(l,17.,7.)-1.,BRASS,.08);A(cylZ(l-vec3(0,0,7.6),13.6,1.),WHITE,.25,.45);A(torZ(l-vec3(0,0,7.4),15.,1.4),BRASS,.3);}
  else{ // the inside of it, held open: worn leather, and the stitching
    float cz=.0045*q.x*q.x;vec3 c=q-vec3(0,0,cz-6.);float d=rbox(c,vec3(62,13,1.6),1.);A(d*.8,LEATHER,.06+.1*(fbm(vec3(q.xy*.1,2.))-.5)+(abs(abs(c.y)-10.8)<.6&&mod(q.x+90.,4.4)<2.8?.32:0.));
    // A.L., pressed in with a tool, a long time ago, by somebody who had the tool
    vec2 u=(c.xy-vec2(-22,0))/1.75;float t=min(min(let(u-vec2(-5,0),0.),let(u-vec2(-.4,0),4.)),min(let(u-vec2(5,0),1.),let(u-vec2(9.4,0),4.)));if(c.z>0.)A(max(t-.75,abs(c.z-1.7)-.4)*1.2,INK,.05);
    // S. and T., with a pin, last night
    vec2 v=c.xy-vec2(16,-2.4);v=rot(.2)*v;float s=min(let(v/1.05,2.),let((v-vec2(4.6,0))/1.05,4.));vec2 w=c.xy-vec2(31,-1.);w=rot(-.12)*w;s=min(s,min(let(w/1.15,3.),let((w-vec2(4.8,.6))/1.15,4.)));if(c.z>0.)A(max(s-.52,abs(c.z-1.7)-.4)*.9,CREAM,.5);}
  float g=k<.5?46.:62.;for(float s=-1.;s<2.;s+=2.){vec3 m=p-vec3(s*g,-5,k<.5?16.:14.);A(smin(ell(m,vec3(13,14.5,10)),ell(m-vec3(-s*8.,9.,7.),vec3(8,5.4,5.)),4.),TEAL,.04+.13*sin(m.x*.8+m.z*.3)*sin(m.y*.9));A(cone(m,vec3(s*5.,-13,0),vec3(s*20.,-50,-8),10.4,14.),mod(floor((m.y+80.)/6.),2.)<1.?CREAM:TEAL,.05+.12*sin(atan(m.x,m.z)*16.));}
}
#endif
#ifdef PINS
/* Sweet, close up, on the edge of the desk with something behind its back. P as MATS: 0 breath, 1 mouth, 2 and 3 look, 4 eyes shut, 5 and 6 arms, 7 lean */
void model(vec3 p0){vec3 p=p0-vec3(-2,-34,0);p.x-=P[7]*.1*p.y;p/=.86;sweet(p,P[0],P[1],vec2(P[2],P[3]),P[4],P[5],P[6]);R.x*=.86;
  A(cap(p0,vec3(20,-14,-17),vec3(35,14,-15),1.),STEEL,.3);A(sph(p0-vec3(36,16.,-15),3.6),CORAL,.3);A(ell(p0-vec3(24,-10,-15),vec3(5.,4.6,4.)),WHITE,.0);
  rb(p0,vec3(-60,-50,-26),vec3(60,-41,24),1.6,WOOD,.14+grain(p0.xz));for(float i=0.;i<4.;i++)A(ell(p0-vec3(28.+i*3.4,-40.6,8.+3.*sin(i*3.)),vec3(1.6,.6,1.)),LEATHER,.2);}
#endif
#ifdef ROW
/* three shops, before anybody lights a lamp, with their windows left out. P[0]: 0 the bakery, 1 the clock shop, 2 the glasshouse. The practice and his house are finale.glsl's */
void winf(vec3 v,vec2 r){A(frame(v,r,2.2,2.),CREAM,-.16);A(max(box(v,vec3(.7,r.y,1.4)),-1e3),CREAM,-.18);A(box(v,vec3(r.x,.7,1.4)),CREAM,-.18);rb(v,vec3(-r.x-3.,-r.y-3.6,0),vec3(r.x+3.,-r.y-1.6,5),.5,CREAM,-.1);}
void model(vec3 p){float k=P[0];
  if(k<1.5){float w=k<.5?46.:38.,h=k<.5?84.:98.;float shop=k<.5?box(p-vec3(-12,32,0),vec3(24,16,60)):box(p-vec3(-10,33,0),vec3(19,17,60)),up=min(box(p-vec3(-w*.48,h-22.,0),vec3(7,9,60)),box(p-vec3(w*.48,h-22.,0),vec3(7,9,60))),dr=box(p-vec3(w-17.,20,0),vec3(9,32,60));
    float wall=box(p-vec3(0,h*.5,-14),vec3(w,h*.5,14));A(max(wall,-min(shop,min(up,dr))),k<.5?WALLW:WALLG,-.1+.08*(fbm(p*.1)-.5)+(p.y<9.?-.15:0.));if(p.y<9.)A(wall-1.,STONE,bk(p,2.)*.6);
    vec3 r=p-vec3(0,h,-14);A(max(max((r.y-34.+abs(r.x)*34./(w+5.))*.72,-r.y-1.),abs(r.z)-18.),k<.5?BRICK:ASPH,(mod(r.y,5.)<1.?-.22:0.)+(mod(r.x+floor(r.y/5.)*4.,8.)<.9?-.14:0.));rb(p,vec3(w*.4,h+6.,-22),vec3(w*.4+11.,h+42.,-10),.6,BRICK,bk(p,k));rb(p,vec3(w*.4-2.,h+40.,-24),vec3(w*.4+13.,h+44.,-8),.6,STONE);
    winf(p-vec3(-w*.48,h-22.,1),vec2(7,9));winf(p-vec3(w*.48,h-22.,1),vec2(7,9));winf(p-vec3(k<.5?-12.:-10.,k<.5?32.:33.,1),k<.5?vec2(24,16):vec2(19,17));
    {vec3 v=p-vec3(w-17.,26,-4);A(rbox(v,vec3(9,26,1.4),.5),k<.5?CORAL:PINE,-.1+(abs(abs(v.x)-6.6)<.6||abs(abs(v.y)-23.)<.6?-.25:0.));A(rbox(v-vec3(0,10,1),vec3(5.6,9,.8),.4),INK,.14);A(sph(v-vec3(-6.6,-3,2.4),1.2),BRASS,.3);}
    if(k<.5){float st=mod(p.x+90.,12.)<6.?1.:0.;vec3 a=p-vec3(-12,55,8);A(max(max(abs(a.y+a.z*.55)-1.4,abs(a.x)-28.),abs(a.z)-9.)*.85,st>.5?CORAL:CREAM,.05);A(max(max(abs(a.z-9.)-.8,abs(a.x)-28.),abs(a.y+7.5+.0)-2.4+1.4*abs(sin(a.x*.5236)))*.7,st>.5?CORAL:CREAM,.0);
      // the sign: a loaf, on an iron arm
      A(cap(p,vec3(30,70,0),vec3(30,70,16),.9),INK,.2);A(ell(p-vec3(30,61,14),vec3(11,6.4,3.)),LEATHER,.2+(abs(mod(p.x,5.)-2.5)<.7&&p.y>61.?.3:0.));for(float i=0.;i<4.;i++)A(ell(p-vec3(-28.+i*10.6,20.6,-3),vec3(4.4,3.2,3.4)),i==2.?ROPE:LEATHER,.1);}
    else{A(cap(p,vec3(25,64,0),vec3(25,64,16),.9),INK,.2);vec3 c=p-vec3(25,53,14);A(cylZ(c,10.6,1.8)-.4,BRASS,.05);A(cylZ(c-vec3(0,0,2.),8.6,.4),CREAM,.2);if(c.z>0.){A(max(sg(c.xy,vec2(0),vec2(0,6.4))-.7,abs(c.z-2.8)-.5),INK);A(max(sg(c.xy,vec2(0),vec2(3.6,-2.6))-.8,abs(c.z-2.8)-.5),INK);}
      for(float i=0.;i<4.;i++){vec3 q=p-vec3(-23.+i*8.6,20.5+mod(i,2.)*3.,-4);A(cylZ(q,3.6,1.4),i<1.?BRASS:i<2.?WOOD:i<3.?CORAL:BRASS,.15);A(cylZ(q-vec3(0,0,1.6),2.5,.3),CREAM,.2);}}
    return;}
  // Fern's: all glass and white iron, with too much growing in it
  {float w=52.,h=52.;vec3 q=p-vec3(0,0,-16);rb(q,vec3(-w,0,-16),vec3(w,13,16),.8,BRICK,bk(p,4.));float ar=max(length(vec2(max(abs(q.x)-14.,0.),max(q.y-h,0.)*1.05))-38.,-q.y);float shell=max(abs(ar)-1.2,abs(q.z)-16.);A(max(max(shell,h-q.y),13.-q.y)*.8,WHITE,-.12);
   for(float i=-3.;i<4.;i++){float x=i*16.;float top=h+sqrt(max(0.,1.-pow(max(abs(x)-14.,0.)/38.,2.)))*36.;rb(q,vec3(x-.9,12,15),vec3(x+.9,top,17),.3,WHITE,-.1);}for(float i=0.;i<4.;i++){float y=32.+i*17.;float hw=y<h?52.:14.+38.*sqrt(max(0.,1.-pow((y-h)/36.2,2.)));rb(q,vec3(-hw,y-.8,15),vec3(hw,y+.8,17),.3,WHITE,-.1);}
   rb(q,vec3(-10,0,16),vec3(10,46,19),.6,TEAL,-.05);rb(q,vec3(-7.6,16,18),vec3(7.6,43,19.6),.3,INK,.14);A(cap(q,vec3(-8,50,17),vec3(8,50,17),1.6),WHITE,.0);
   for(float i=0.;i<11.;i++){float x=-40.+i*8.;if(abs(x)<12.&&i<20.)continue;float l=20.+22.*h11(i+3.);vec3 b=vec3(x,13,-2),e=vec3(x+6.*sin(i*2.),13.+l,2);A(cap(q,b,e,1.),LEAF,-.2);for(float j=0.;j<5.;j++){float t=.35+j*.15;A(ell(q-mix(b,e,t)-vec3((mod(j,2.)*2.-1.)*5.,2,3),vec3(5.4,2.6,2.)),mod(i,3.)<1.?MOSS:LEAF,-.12+.2*h11(i+j));}}
   A(cone(q,vec3(0,86,0),vec3(0,98,0),3.,1.),WHITE,.05);A(sph(q-vec3(0,99,0),2.),WHITE,.1);}
}
#endif
#ifdef LANTERNS
/* the lantern nobody lights, near to: a post, an arm, the lantern with its wick trimmed, and the ribbon. P[0] lit; P[1] how the ribbon is (0 tied, 1 being tied, an end in each hand); P[2] 1: with the note low down on the post */
void model(vec3 p){float on=P[0];
  A(cone(p,vec3(-20,-4,0),vec3(-19,106,0),5.,4.),BARK,.0+.14*sin(p.y*.2+p.x)+(n3(p*vec3(.6,.1,.6))>.62?-.2:0.));A(cap(p,vec3(-19,97,0),vec3(10,100,0),2.6),BARK,.12);A(cap(p,vec3(-18,77,0),vec3(-2,98,0),1.7),BARK,.05);for(float i=0.;i<7.;i++){float a=i*2.4;A(ell(p-vec3(-20.+cos(a)*7.,1,sin(a)*6.),vec3(4.,3.+2.*h11(i),3.6)),MOSS,.15*h11(i));}
  vec3 c=p-vec3(8,61,0);A(torZ(c-vec3(0,36,0),3.,.8),BRASS,.1);A(cone(c,vec3(0,24,0),vec3(0,33,0),13.,2.),BRASS,.02);A(cylY(c-vec3(0,23,0),13.6,1.2),BRASS,.15);A(cylY(c-vec3(0,-3,0),12.6,2.2)-.4,BRASS,.05);A(cylY(c-vec3(0,-6.4,0),8.6,1.4),BRASS,-.05);
  for(float i=0.;i<4.;i++){float a=.6+i*1.571;A(cap(c,vec3(cos(a)*11.6,-1,sin(a)*11.6),vec3(cos(a)*11.6,23,sin(a)*11.6),1.),BRASS,.1);}
  if(on>.5){A(ell(c-vec3(0,9,0),vec3(4.4,8.4,4.4)),AMBERG,.4,1.);A(ell(c-vec3(0,7,4.),vec3(2.4,4.8,2.)),WHITE,.4,1.);}else{A(cylY(c-vec3(0,1.6,0),5.,1.6),BRASS,-.1);A(cap(c,vec3(0,3,0),vec3(.4,8.4,0),1.2),CREAM,.4);}
  if(on<.5)for(float i=0.;i<2.;i++)A(max(sg(c.xy,vec2(-6.+i*4.,8),vec2(-1.+i*4.,18))-.5,abs(c.z-11.)-.5),GLASS,.35);
  {vec3 r=c-vec3(0,-10.6,6);if(P[1]<.5){for(float s=-1.;s<2.;s+=2.){A(ell(r-vec3(s*4.6,1,0),vec3(4.4,2.8,2.)),mod(r.x+r.y+40.,3.)<1.5?CORAL:WHITE,.1);A(cap(r,vec3(s*1.,-1,0),vec3(s*4.6,-11,1),1.3),mod(r.y+40.,3.)<1.5?CORAL:WHITE,.1);}A(sph(r,2.2),CORAL,.2);}else{A(cap(r,vec3(0,0,0),vec3(9,-6,3),1.3),mod(r.x+40.,3.)<1.5?CORAL:WHITE,.1);A(cap(r,vec3(0,0,0),vec3(-3,-7,3),1.3),mod(r.y+40.,3.)<1.5?CORAL:WHITE,.1);A(sph(r,1.9),CORAL,.2);}}
  if(P[2]>.5){vec3 n=p-vec3(-18.6,24,6.4);n.xy=rot(-.06)*n.xy;A(rbox(n,vec3(9.6,8.,.6),.3),PAPER,.08);A(sph(n-vec3(0,6.4,1.4),1.5),CORAL,.35);if(n.z>0.){for(float i=0.;i<2.;i++)A(max(max(abs(n.y-2.8+i*3.6)-.5,abs(n.x+.6+i*2.)-(6.4-i*2.)),max(abs(n.z-.7)-.4,.35-abs(mod(n.x+i,3.2)-1.6))),INK);A(max(let((n.xy-vec2(5.2,-1.2))*1.5,3.)*.66-.4,abs(n.z-.7)-.4),INK);A(max(let((n.xy-vec2(3.6,-5.6))*1.9,2.)*.5-.35,abs(n.z-.7)-.4),CORAL,-.2);}}
}
#endif
#ifdef NOTES
/* the note on the post, near enough to read; what it says is written on in the game */
void model(vec3 p){A(rbox(p-vec3(0,0,-14),vec3(34,130,12),9.),BARK,.0+.16*sin(p.y*.13+p.x*.3)+(n3(p*vec3(.22,.04,.3))>.6?-.22:0.));vec3 q=p;q.xy=rot(-.04)*q.xy;q.z-=1.4*sin(p.y*.09)+2.*exp(-length(q.xy-vec2(40,-26))*.09);A(rbox(q,vec3(46,30,.9),.5)*.85,PAPER,.06+.04*(n3(vec3(q.xy*.14,1.))-.5));A(sph(p-vec3(1,23,5),3.4),CORAL,.3);A(cone(p,vec3(1,23,5),vec3(1,23,0),1.4,.8),STEEL);}
#endif
#ifdef STOOL
/* Sweet, on a stool, with a ribbon end in each hand. P as SELF */
void model(vec3 p){A(cylY(p-vec3(0,24,0),9.,1.4)-.5,WOOD,.18);for(float i=0.;i<3.;i++){float a=.5+i*2.094;A(cap(p,vec3(cos(a)*6.,24,sin(a)*6.),vec3(cos(a)*9.,0,sin(a)*9.),1.3),WOODD,.12);}vec4 was=R;R=vec4(1e5,0,0,0);model0((p-vec3(0,25.4,0))/.42);R.x*=.42;if(was.x<R.x)R=was;}
#endif
#ifdef EBITS
/* P[0]: 0 an eggcup upside down, 1 a plate with bread and butter, 2 a ladder by itself, 3 a coat on a peg, 4 the letter on a tray, 5 a cap somebody hung up, 6 a match, lit */
void model(vec3 p){float k=P[0];
  if(k<.5)cup(p,1.);
  else if(k<1.5){A(cylY(p-vec3(0,.8,0),9.,.5)-.3,WHITE,.02);A(cylY(p-vec3(0,1.1,0),6.,.6),WHITE,-.12);for(float i=0.;i<2.;i++){vec3 q=p-vec3(-2.+i*4.,3.+i*1.6,0);q.xy=rot(.12+i*.15)*q.xy;A(rbox(q,vec3(4.6,1.,3.6),.6),LEATHER,.15);A(rbox(q-vec3(0,.7,0),vec3(4.,.6,3.),.4),CREAM,.2);}}
  else if(k<2.5)ladder(p);
  else if(k<3.5){vec3 q=p;A(sph(q-vec3(0,30,0),1.6),BRASS,.2);float w=5.+(30.-q.y)*.12;A(max(ell(vec3(q.x,0,q.z)*vec3(1.,1.,1.6),vec3(w,9,w)),max(q.y-28.,-q.y-8.))*.8,BRICK,.12*sin(q.x*1.1)+.0);A(cone(q,vec3(-6,24,1),vec3(-8,2,1),3.2,2.8),BRICK,-.08);A(cone(q,vec3(6,24,1),vec3(8,2,1),3.2,2.8),BRICK,.1);A(cone(q,vec3(-3,27,4),vec3(-5,6,6),2.4,2.8),TEAL,.14*sin(q.y*1.8));for(float i=0.;i<3.;i++)A(sph(q-vec3(1.4,20.-i*6.,5.4),1.1),BRASS,.3);}
  else if(k<5.5){A(cylY(p,4.,1.),BRASS);}
  else{A(cap(p,vec3(0,0,0),vec3(7,6,0),.8),WOOD,.3);A(ell(p-vec3(8,9.,0),vec3(2.,3.4,2.)),AMBERG,.4,1.);A(sph(p-vec3(8,8,1),1.1),WHITE,.4,1.);}}
#endif
#ifdef MWRITE
void arm(vec3 p,vec3 a,vec3 b,float s,float m,float sk,float r){vec3 e=mix(a,b,.5)+vec3(s*2.2,-3.,-1.6);A(min(cone(p,a,e,r+.4,r),cone(p,e,b,r,r-.2)),m,-.04);A(sph(p-b-normalize(b-e)*2.6,2.9),sk,.08);}
/* Marlo, up at the top of the lighthouse, from the side, at a high desk with the book. P: 0 the pen's hand, 1 mouth, 2 looking up and out */
void model(vec3 p){vec3 b=p;b.yz=rot(.06)*(b.yz-vec2(24,0))+vec2(24,0);
  for(float s=-1.;s<2.;s+=2.){A(cone(p,vec3(s*4.,24,0),vec3(s*4.4,3,s*2.),4.8,3.6),ASPH,-.04);A(max(ell(p-vec3(s*4.6,2.6,s*2.+2.),vec3(4.,4.,6.)),-p.y),TEAL,-.05);}
  float d=max(cone(b,vec3(0,24,0),vec3(0,43,0),11.4,8.6),18.-b.y);d=min(d,cap(b,vec3(-6,43,0),vec3(6,43,0),5.6));A(d,TEAL,-.06+.05*sin(b.x));A(max(d-.6,max(abs(b.x-1.)-.7,-b.z)),INK,.1);for(float i=0.;i<4.;i++)A(sph(b-vec3(3.4,40.-i*5.4,9.6+i*.5),1.3),BRASS,.3);A(length(vec2(length(b.xz)-6.6,b.y-47.))-3.6,CREAM,.12*sin(atan(b.z,b.x)*10.));
  vec3 hr=vec3(9.+P[0]*2.4,33.+.5*sin(P[0]*6.),18),hl=vec3(-7,33,16);arm(b,vec3(8.6,42,.6),hr,1.,TEAL,54.,3.7);arm(b,vec3(-8.6,42,.6),hl,-1.,TEAL,54.,3.7);A(cap(b,hr+vec3(0,-1,1),hr+vec3(-3.4,9,-1),.7),AMBERG,.2);
  // the desk, and today's page of a very long book
  {vec3 q=p-vec3(0,29,18);q.yz=rot(-.34)*q.yz;A(rbox(q-vec3(0,-2,0),vec3(18,1.4,11),.6),WOOD,.15);A(rbox(q,vec3(13,1.4,8),.6),CORAL,-.05);for(float s=-1.;s<2.;s+=2.)A(rbox(q-vec3(s*6.4,1.4,0),vec3(6.2,1.,7.4),.5),PAPER,.1+(mod(q.z+20.,2.6)<.8&&abs(q.x)<11.5&&abs(q.x)>1.5?-.24:0.));}for(float s=-1.;s<2.;s+=2.)A(cap(p,vec3(s*14.,26,16),vec3(s*15.,0,14),1.6),WOODD,.05);
  vec3 h=b-vec3(0,57,2);h.yz=rot(P[2]>.5?-.12:.26)*h.yz;A(smin(ell(h,vec3(9.8,10.2,9.6)),ell(h-vec3(0,-5.,1.6),vec3(8,5.8,7.4)),4.),SKIN2,.06);A(ell(h-vec3(0,-1.6,10.4),vec3(2.2,2.1,2.6)),SKIN2,.22);A(max(ell(h-vec3(0,-5.6,1.4),vec3(10.4,8.6,9.8)),max(h.y+2.-abs(h.x)*.22,-h.z-3.)),STEEL,.04+.1*sin(h.x*1.7+h.y));
  if(P[1]>.15)A(ell(h-vec3(0,-6.,10.4),vec3(2.4,.7+1.5*P[1],1.6)),MOUTH,-.2);else A(cap(h,vec3(-1.6,-5.6,10.8),vec3(1.6,-5.6,10.8),.5),MOUTH);
  for(float s=-1.;s<2.;s+=2.){vec3 e=h-vec3(s*3.8,1.6,9.);A(ell(e,vec3(1.35,1.8,1.2)),INK,-.2);A(sph(e-vec3(-.4,.7,1.1),.5),WHITE,.6,.3);A(cap(h,vec3(s*6.2,5.,8.),vec3(s*2.,5.2,9.8),1.),STEEL,.1);A(ell(h-vec3(s*9.8,-.8,-.4),vec3(1.8,2.6,2.2)),SKIN2);}
  A(max(ell(h-vec3(0,5.6,-.6),vec3(11.,8.4,10.8)),4.6-h.y),BLUEG,-.18);A(max(ell(h-vec3(0,4.8,-.6),vec3(11.8,4.,11.4)),abs(h.y-6.2)-1.8),BLUEG,-.02+(mod(atan(h.x,h.z)*9.,1.)<.4?-.15:0.));
}
#endif
#ifdef LISTED
/* the list at the bakery, for "Lamps": a heading, seven days, a name by each, a floury thumb, and a lamp somebody has drawn at the bottom */
void model(vec3 p){A(rbox(p-vec3(0,0,-9),vec3(60,60,3),1.),CREAM,-.32+.05*step(.5,fract(p.y/16.))-.16*step(fract(p.y/16.),.08));vec3 q=p;q.xy=rot(.035)*q.xy;q.z+=1.6*exp(-length(q.xy-vec2(20,-32))*.12)*-1.;float ink=0.;float h=q.y;if(abs(h-27.)<1.7&&abs(q.x)<13.&&fract((q.x+13.)/5.2)>.24)ink=1.;
  for(float i=0.;i<7.;i++){float y=18.-i*6.4;if(abs(h-y)<1.05){float r=fract(sin(i*37.7+3.)*91.3);if(q.x>-18.&&q.x<-11.)ink=1.;if(q.x>-7.&&q.x<3.+r*13.&&fract((q.x+7.)/(4.6+r*2.))>.2)ink=2.;}}
  A(rbox(q,vec3(23,36,.8),.5)*.85,ink>1.5?CORAL:ink>.5?INK:PAPER,ink>.5?-.1:.12+.04*(n3(vec3(q.xy*.2,2.))-.5));
  A(sph(p-vec3(0,33,3),2.6),BRASS,.35);A(ell(q-vec3(14,-29,1.),vec3(2.6,3.2,.8)),AMBERG,.4,.6);}
#endif
