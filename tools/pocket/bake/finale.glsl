/* What only the finale shows (docs/boards/game/FINALE.md): Dr. Linwood and whoever's with him, small, seen from the side like the opening's people; the two sides of the street; the front desk, his attic and the bakery.
   One pixel to a unit, the ground at y 0. A grown-up is 70 high, Timmy 43. */
void rb(vec3 p,vec3 a,vec3 b,float r,float m,float s){A(rbox(p-(a+b)*.5,(b-a)*.5,r),m,s);}
void rb(vec3 p,vec3 a,vec3 b,float r,float m){rb(p,a,b,r,m,0.);}
float bk(vec3 p,float s){return (mod(p.y,5.)<1.||mod(p.x+p.z+floor(p.y/5.)*4.5,9.)<1.)?-.3:.1*(h21(vec2(floor(p.y/5.),floor((p.x+p.z+floor(p.y/5.)*4.5)/9.))+s)-.5);}
float grain(vec2 u){return .09*sin(u.y*1.4+2.*sin(u.x*.13+h11(floor(u.y/9.))*6.));}
float frame(vec3 p,vec2 r,float w,float d){return max(rbox(p,vec3(r+w,d),.8),-box(p,vec3(r,99.)));}
void toothy(vec3 p,float s,float m,float b){p/=s;float t=min(length((p.xy-vec2(0,2.4))/vec2(7.,5.)),min(length((p.xy-vec2(3.3,-3.4))/vec2(2.4,5.)),length((p.xy+vec2(3.3,3.4))/vec2(2.4,5.))));A(max((t-1.)*2.4,abs(p.z)-1.)*.7*s,m,b);}
void envelope(vec3 p){A(rbox(p,vec3(7.4,5.2,.9),.4),PAPER,-.16+(abs(p.y-abs(p.x)*.62+1.)<.6?-.5:0.));A(sph(p-vec3(0,-.6,.6),1.6),CORAL,.1);}
void bowl(vec3 p,float lid){A(max(max(ell(p-vec3(0,7,0),vec3(8.6,7.4,8.6)),p.y-6.6),-ell(p-vec3(0,7.6,0),vec3(7.2,6.4,7.2))),CLOTH2,.08+(abs(p.y-4.6)<.8?.4:0.));A(cylY(p-vec3(0,.7,0),4.,.8),CLOTH2,-.1);if(lid>.5){A(max(ell(p-vec3(0,6.4,0),vec3(9.,3.6,9.)),6.2-p.y),CREAM,.1);A(sph(p-vec3(0,10.4,0),1.5),CREAM,.2);}}
void trilby(vec3 p){A(ell(p,vec3(13.,1.7,12.)),WOOD,-.1);A(max(ell(p-vec3(0,3.6,0),vec3(8.,7.4,7.4)),-p.y),WOOD,.04-(length((p.xy-vec2(0,11.))/vec2(3.,2.4))<1.?.3:0.));A(max(ell(p-vec3(0,3.6,0),vec3(8.6,7.8,8.)),abs(p.y-2.2)-1.3),INK,.1);}
void matchbox(vec3 p,float open){A(rbox(p-vec3(0,4,0),vec3(13,4.,7.),.5),CORAL,abs(p.y-4.)<2.6&&abs(p.z)>6.?-.2:.05);A(max(rbox(p-vec3(0,4,0),vec3(9.,4.3,6.),.4),4.-p.y),CREAM,.05);toothy((p-vec3(0,8.2,0)).xzy*vec3(1,-1,1),.42,TEAL,0.);A(max(rbox(p-vec3(-open*11.,4,0),vec3(12.6,3.,6.2),.4),-box(p-vec3(-open*11.,6,0),vec3(11.4,3.,5.2))),PAPER,-.04);}

/* an eggcup, k 1: upside down */
void cup(vec3 p,float k){if(k>.5)p.y=8.-p.y;A(max(ell(p-vec3(0,8,0),vec3(4.6,5.6,4.6)),max(p.y-8.4,-ell(p-vec3(0,8.8,0),vec3(3.6,4.6,3.6)))),CLOTH2,.12+(abs(p.y-7.)<.7?.4:0.));A(cone(p,vec3(0,0,0),vec3(0,4,0),1.4,1.2),CLOTH2,.05);A(cylY(p-vec3(0,.6,0),3.4,.4)-.3,CLOTH2,.2);}
/* a stepladder, with its back against nothing in particular */
void ladder(vec3 p){vec3 q=p-vec3(0,0,-1);for(float s=-1.;s<2.;s+=2.){A(cap(q,vec3(s*12.,0,8),vec3(s*8.,64,-4),1.5),WOOD,.1);A(cap(q,vec3(s*12.,0,-20),vec3(s*8.,63,-6),1.3),WOODD,.05);}for(float i=0.;i<5.;i++){float k=(i+1.)/5.2;A(rbox(q-vec3(0,64.*k,8.-12.*k),vec3(12.-4.*k,1.1,3.),.4),WOOD,.2);}A(rbox(q-vec3(0,64.6,-5),vec3(9.6,1.4,5.),.5),WOOD,.26);}
#ifdef FOLK
/* and who DP-18c added: 4 Gus, 5 Rosa with her coat off. P: 17 Sweet, in his top pocket (1 looking out, 2 talking, 3 looking up at him), 18 the coat's done up right, 19 his glasses are up on his head, 20 on the stepladder, and how high.
   WHO: 0 Dr. Linwood in his cardigan, 1 in a tie and a coat done up wrong, 2 Rosa on her way home, 3 Maggie
   P: 0..2 right hand, 3..5 left hand, 6 mouth, 7 brows (-1 worried, 1 glad), 8 eyes shut, 9 lean, 10 nod, 11 stride, 12 and 13 how high each foot is, 14 what's held (1 the envelope, 2 the knocker's bowl, 3 the handle and his hat, 4 a bread knife, 5 her letter in both hands, 6 the back of it, 7 the letter edge on), 15 seated, 16 the cat in his lap (1 looking about, 2 asleep, 3 with a tail that has opinions) */
/* the letter, held: what's written is on the side we see, however he's holding it, or nobody'd know what it was */
void letter(vec3 p,float back){A(rbox(p,vec3(9.6,8.,.5),.3),PAPER,.02+(abs(p.y)<.5||abs(p.x-.4)<.5?-.16:0.)+(max(abs(p.x)-8.6,abs(p.y)-7.)>0.?.2:0.));if(back<.5)for(float i=0.;i<4.;i++){float y=5.4-i*3.;if(p.z>0.)A(max(max(abs(p.y-y)-.55,abs(p.x+.6+i*.3)-(i==3.?4.:6.6)),max(abs(p.z-.5)-.5,.4-abs(mod(p.x+i*1.7,4.2)-2.1))),INK,.0);}}
/* Mason, all the way on: curled up across both knees, with the envelope under him */
void lapcat(vec3 p,float c){float br=0.;vec3 q=p-vec3(-1.,30.4,9.);A(smin(ell(q,vec3(11.,6.4,7.6)),ell(q-vec3(-5.4,.6,-.4),vec3(6.8,6.6,7.)),3.),CATF,.05+(mod(q.x+q.y*.35+30.,5.4)<1.6&&q.y>-1.?-.24:0.));
  A(ell(q-vec3(7.,-3.2,5.6),vec3(4.6,2.2,2.6)),WHITE,.05);A(cap(q,vec3(-10.,-2.6,3.),vec3(-3.,-4.4,7.6),2.1),CATF,mod(q.x+30.,4.)<1.4?-.2:.06);if(c<2.5)A(cap(q,vec3(-3.,-4.4,7.6),vec3(1.4,-4.4,8.),2.1),WHITE,.05);else A(cap(q,vec3(-3.,-4.4,7.6),vec3(-1.4,-.4,9.6),2.1),WHITE,.05);
  vec3 h=q-(c>1.5&&c<2.5?vec3(9.,.6,5.):vec3(9.6,5.,4.));if(c>1.5&&c<2.5)h.xy=rot(-.35)*h.xy;h.xz=rot(-.15)*h.xz;A(ell(h,vec3(6.8,6.,6.)),CATF,.1+(abs(abs(h.x)-2.)<.6&&h.y>2.6?-.25:0.));
  for(float s=-1.;s<2.;s+=2.){A(cone(h,vec3(s*4.,4.,0),vec3(s*5.4,9.8,-.4),2.7,.7),CATF);A(cone(h,vec3(s*4.2,4.6,1.4),vec3(s*5.2,8.2,1.),1.4,.4),PINK);vec3 e=h-vec3(s*2.8,.6,5.2);if(c>1.5&&c<2.5)A(cap(e,vec3(-1.3,0,.4),vec3(1.3,0,.4),.5),INK);else{A(ell(e,vec3(1.6,1.8,1.1)),LEAF,.35,.35);A(ell(e-vec3(0,0,.5),vec3(.6,1.4,1.)),INK);}for(float j=0.;j<2.;j++)A(cap(h,vec3(s*3.2,-1.8-j*1.,5.4),vec3(s*8.6,-1.2-j*2.4,4.6),.32),WHITE);}
  A(ell(h-vec3(0,-2.5,4.6),vec3(2.9,2.1,2.3)),WHITE,.1);A(sph(h-vec3(0,-1.3,6.9),.8),PINK,.1);
  if(P[14]<4.5){vec3 e=p-vec3(5.,23.4,17.6);e.yz=rot(.35)*e.yz;e.xy=rot(.12)*e.xy;envelope(e);}}
/* Gus: bald, with what's left of it out at the sides, a jeweler's glass pushed up, and bags under his eyes from being up all night */
void gushead(vec3 h){A(smin(ell(h,vec3(10.2,10.4,9.8)),ell(h-vec3(0,-5.4,2.),vec3(8.8,6.,7.6)),4.),46.,.1);A(ell(h-vec3(0,-1.6,10.6),vec3(2.7,2.4,2.8)),46.,.24);
  for(float s=-1.;s<2.;s+=2.){A(ell(h-vec3(s*10.2,-.8,-.4),vec3(1.9,2.8,2.2)),46.,.02);vec3 e=h-vec3(s*4.,1.6,9.2);if(P[8]>.5)A(max(abs(length(e.xy-vec2(0,1.4))-2.2)-.55,max(e.y-.4,abs(e.z)-1.6)),INK);else{A(ell(e,vec3(1.35,1.8,1.2)),INK,-.2);A(sph(e-vec3(-.4,.7,1.1),.55),WHITE,.6,.3);A(max(ell(e,vec3(2.2,2.5,1.4)),1.2-e.y),46.,-.04);}A(cap(h,vec3(s*2.6,-1.4,9.4),vec3(s*5.4,-1.2,8.6),.45),RUG,.15);A(ell(h-vec3(s*6.4,-3.8,6.9),vec3(2.1,1.5,1.6)),CORAL,.2);
    for(float j=0.;j<5.;j++)A(ell(h-vec3(s*(10.+.9*sin(j*2.)),6.-j*2.3,-2.+1.6*sin(j*1.7)),vec3(3.2,2.8,3.8)),TILE,-.06+.12*mod(j,2.));A(cap(h,vec3(s*6.4,5.4+P[7]*.5,8.),vec3(s*2.2,5.2-P[7]*1.3,9.9),1.3),TILE,.02);A(cone(h,vec3(s*.8,-4.7,10.6),vec3(s*5.8,-6.6+P[7]*.5,7.6),2.1,.8),TILE,.12);}
  if(P[6]>.15)A(ell(h-vec3(0,-7.7-P[6]*.6,8.4),vec3(2.4,.8+1.6*P[6],1.8)),MOUTH,-.2);A(cap(h,vec3(-1,10.6,0),vec3(2,13.2,0),.6),TILE);A(max(abs(ell(h-vec3(0,.6,-.6),vec3(11.2,11.4,10.8)))-.6,abs(h.y-7.6-h.x*.08)-.8)*.8,INK,.2);A(cone(h,vec3(5.4,8.4,7.6),vec3(6.4,10.8,11.2),2.8,2.),INK,.3);A(sph(h-vec3(6.6,11.1,11.6),1.5),GLASS,.3);}
/* Sweet, in a top pocket, with both hands over the edge of it */
void pocket(vec3 b){float k=P[17];vec3 c=b-vec3(-4.6,35.4,9.4);A(rbox(c-vec3(0,-5.4,0),vec3(4.4,4.4,1.8),.8),ROPE,-.14+(c.y>-2.4?.34:0.));vec3 q=c-vec3(0,1.4,.2);if(k>2.5)q.xy=rot(.22)*q.xy;
  A(smin(ell(q,vec3(4.6,4.,3.6)),cone(q,vec3(0,2.6,0),vec3(1.1,8.,0),2.7,.5),2.4),WHITE,.0+(mod(q.y*.9+q.x*.5+20.,2.9)<.9&&q.y>1.6?-.0:.06));A(max(ell(q,vec3(4.8,4.2,3.8)),abs(q.y-3.-q.x*.4)-.45),CORAL,.4);
  for(float s=-1.;s<2.;s+=2.){vec3 e=q-vec3(s*1.7,k>2.5?.9:.2,3.3);A(ell(e,vec3(.72,1.1,.8)),INK,-.1);A(ell(c-vec3(s*3.5,-1.1,2.2),vec3(1.3,1.1,1.2)),WHITE,.12);}if(k>1.5&&k<2.5)A(ell(q-vec3(0,-1.7,3.4),vec3(1.,.9,.7)),MOUTH,-.1);}
void head(vec3 h){
  float w=float(WHO),sk=w<1.5?46.:w<2.5?54.:46.;h.yz=rot(P[10])*h.yz;
  if(w>4.5){w=2.;sk=54.;}
  if(w>3.5){gushead(h);return;}
  if(w<1.5)A(smin(ell(h-vec3(0,1.,0),vec3(9.,10.6,9.4)),ell(h-vec3(0,-6.6,1.6),vec3(6.4,6.,7.)),4.),sk,.1);else A(smin(ell(h,vec3(9.8,10.2,9.6)),ell(h-vec3(0,-5.4,1.6),vec3(7.8,5.6,7.4)),4.),sk,.08);
  A(ell(h-vec3(0,-1.8,10.2),w<1.5?vec3(2.3,2.9,3.2):vec3(1.9,1.8,2.2)),sk,.22);
  for(float s=-1.;s<2.;s+=2.){A(ell(h-vec3(s*(w<1.5?9.4:9.8),-.8,-.4),w<1.5?vec3(2.2,3.4,2.6):vec3(1.8,2.4,2.2)),sk,.0);vec3 e=h-vec3(s*3.8,1.2,9.);
    if(P[8]>.5)A(max(abs(length(e.xy-vec2(0,1.4))-2.2)-.55,max(e.y-.4,abs(e.z)-1.6)),INK);else{A(ell(e,vec3(1.35,1.9,1.2)),INK,-.2);A(sph(e-vec3(-.4,.8,1.1),.55),WHITE,.6,.3);}
    A(ell(h-vec3(s*6.2,-3.8,6.8),vec3(2.,1.4,1.6)),CORAL,.24);
    A(cap(h,vec3(s*6.2,(w<1.5?5.4:4.8)+P[7]*.5,8.),vec3(s*2.,(w<1.5?5.:4.8)-P[7]*1.3,9.8),w<1.5?1.35:.7),w<1.5?WHITE:STEEL,.1);}
  if(w<1.5){ // what's left of his hair, half-moon spectacles, and a mustache with crumbs of eleven years in it
    for(float s=-1.;s<2.;s+=2.){for(float i=0.;i<4.;i++)A(ell(h-vec3(s*(8.6+.8*sin(i*2.)),4.4-i*2.6,-2.4-i*.5),vec3(3.2,2.9,4.)),WHITE,.02+.08*mod(i,2.));if(P[19]>.5){A(torZ(h-vec3(s*3.8,10.2,8.4),2.9,.6),BRASS,.3);A(cylZ(h-vec3(s*3.8,10.2,8.2),2.5,.3),GLASS,.2);A(cap(h,vec3(s*6.6,10.4,8.),vec3(s*9.2,7.4,0.),.45),BRASS,.1);}else{A(max(torZ(h-vec3(s*3.8,-.2,10.4),2.9,.5),h.y-1.),BRASS,.15);A(cap(h,vec3(s*6.6,.6,10.),vec3(s*9.4,1.2,1.),.4),BRASS,-.05);}}
    if(P[19]<.5)A(cap(h,vec3(-1.,.4,10.8),vec3(1.,.4,10.8),.45),BRASS,.1);else A(cap(h,vec3(-1.,10.6,8.8),vec3(1.,10.6,8.8),.5),BRASS,.2);A(cap(h,vec3(-2.,11.4,-1.),vec3(3.4,13.4,-3.),.8),WHITE,.1);
    if(P[6]>.15)A(ell(h-vec3(0,-7.6-P[6]*.6,8.4),vec3(2.4,.8+1.6*P[6],1.8)),MOUTH,-.2);for(float s=-1.;s<2.;s+=2.)A(cone(h,vec3(s*.8,-4.6,10.2),vec3(s*4.8,-6.2+P[7]*.6,7.8),1.9,.8),WHITE,.06);}
  else{vec3 m=h-vec3(0,-6.2,8.8);if(P[6]>.15)A(ell(m,vec3(2.6,.6+1.8*P[6],1.8)),MOUTH,-.2);else A(max(abs(length(m.xy-vec2(0,2.8))-3.1)-.5,max(m.y+.1,abs(m.z)-2.)),MOUTH);
    float hc=w<2.5?8.:10.;A(max(ell(h-vec3(0,1.4,-1.6),vec3(11.2,11.8,10.8)),max(h.z-3.6+max(0.,h.y-6.)*-.9,-(h.y+9.))),hc,.12*sin(h.y*1.3+h.x*.4));A(ell(h-vec3(0,13.6,-3.6),vec3(5.6,4.8,5.4)),hc,.14*sin(length(h.xy-vec2(0,13.))*1.6));
    if(w<2.5)for(float s=-1.;s<2.;s+=2.)A(sph(h-vec3(s*10.4,-3.8,.4),1.1),BRASS,.3);else{A(max(ell(h-vec3(0,2.6,-1.4),vec3(11.8,11.8,11.2)),abs(h.y-8.2-h.z*.12)-1.9),CORAL,.04);A(max(ell(h-vec3(2.4,-2.6,9.2),vec3(2.2,1.2,2.4)),-1e3),WHITE,.1);}}
}
void arm(vec3 p,vec3 a,vec3 b,float s,float m,float sk,float r){vec3 e=mix(a,b,.5)+vec3(s*2.2,-3.,-1.6);A(min(cone(p,a,e,r+.4,r),cone(p,e,b,r,r-.2)),m,-.04+(WHO==1&&mod(p.y+p.x,6.)<1.?-.1:0.));if(WHO==4){A(sph(p-e,3.9),CREAM,.16);A(cone(p,e,b,r-.1,r-.3),46.,.06);}if(WHO==0)A(ell(p-e,vec3(3.4,3.8,3.6)),LEATHER,.02);A(sph(p-b-normalize(b-e)*2.6,2.9),sk,.08);}
void model(vec3 p){
  float w=float(WHO),sk=w<1.5?46.:w<2.5?54.:46.,sit=P[15];bool gu=WHO==4,ro=WHO==5;if(gu){w=0.;}if(ro){w=2.;sk=54.;}
  float cl=w<.5?MOSS:w<1.5?ROPE:w<2.5?BRICK:BRICK;if(gu)cl=CREAM;if(ro)cl=3.;
  if(P[20]>.5)ladder(p);p.y-=max(0.,P[20]-1.);if(P[20]>.5)p.z-=4.;vec3 q=p;
  if(sit>.5)q-=vec3(0,2.,-3.);
  // legs: a stride goes the way he's facing on the sheet
  vec3 go=vec3(.82,0,.57);vec3 hipl=vec3(-3.6,25,0),hipr=vec3(3.6,25,0),fl=vec3(-3.8,2.6+P[12],0)+go*P[11]*7.,fr=vec3(3.8,2.6+P[13],0)-go*P[11]*7.;float tr=w<.5?ASPH:w<1.5?ASPH:w<2.5?INK:BRICK;
  if(sit>.5){vec3 kl=vec3(-5.,21,13),kr=vec3(5.,21,13);fl=vec3(-5.4,2.6,15.);fr=vec3(6.,2.6,17.);A(min(min(cone(p,vec3(-4.4,20,-2),kl,4.6,4.),cone(p,vec3(4.4,20,-2),kr,4.6,4.)),min(cone(p,kl,fl,4.,3.),cone(p,kr,fr,4.,3.))),tr,.04);}
  else A(min(cone(p,hipl,fl,4.4,3.1),cone(p,hipr,fr,4.4,3.1)),tr,-.04);
  for(float s=-1.;s<2.;s+=2.){vec3 f=s<0.?fl:fr;A(max(ell(p-f-vec3(.6,-1.,2.2),vec3(3.6,2.9,5.6)),-(p.y-f.y+2.6)),w<.5?RUG:w<2.5?WOODD:WOODD,.06);}
  vec3 b=q;b.xy=rot(P[9])*(b.xy-vec2(0,24))+vec2(0,24);b.yz=rot(w<1.5?.1:.02)*(b.yz-vec2(24,0))+vec2(24,0);float a=atan(b.z,b.x);
  float lo=ro?17.:w<.5?21.:w<1.5?11.+2.6*step(0.,b.x)*(1.-P[18]):w<2.5?12.:9.;if(sit>.5)lo=20.;
  float d=max(cone(b,vec3(0,lo+3.,0),vec3(0,43,0),(w<.5?9.2:w<1.5?10.4:w<2.5?12.:12.4),w<1.5?7.6:8.2),lo-b.y);d=min(d,cap(b,vec3(-5.,43.4,0),vec3(5.,43.4,0),5.2));
  A(d*.9,cl,.02+(w<.5?.09*sin(b.y*2.1):w<1.5?.05*sin(b.x*1.2)*sin(b.y*1.2):.07*sin(a*7.)));
  if(gu){A(max(d-.8,max(max(4.-abs(b.x-.3)+max(0.,b.y-36.)*.1,b.y-46.),-99.)),BRICK,.06);A(max(d-.9,max(abs(b.x)-4.6,-b.z)),BRICK,.02+(abs(b.x)<.7?-.25:0.));for(float i=0.;i<3.;i++)A(sph(b-vec3(1.6,34.-i*4.4,9.6),1.),BRASS,.25);A(cap(b,vec3(-6,28,8.4),vec3(1.6,30,9.8),.6),BRASS,.3);for(float s=-1.;s<2.;s+=2.)A(ell(b-vec3(s*3.,46.4,7.4),vec3(3.2,2.4,1.8)),TEAL,.15);}
  else if(ro){A(max(d-.5,max(abs(b.x)-max(0.,(b.y-36.)*.5),-b.z)),CREAM,.05);A(max(d-.8,max(abs(abs(b.x)-max(0.,(b.y-36.)*.5)-.4)-.9,-b.z)),3.,.28);A(rbox(b-vec3(-5.2,35.,9.),vec3(2.6,3.2,.8),.3),WHITE,.05);A(max(d-.8,max(max(abs(abs(b.x)-5.4)-2.8,abs(b.y-24.)-2.6),-b.z)),3.,-.12);}
  else if(w<.5){A(max(d-.5,max(abs(b.x)-max(0.,(b.y-32.)*.36),-b.z)),CREAM,.06);A(max(d-.7,max(abs(abs(b.x)-max(.6,(b.y-31.)*.36+.6))-.8,-b.z)),MOSS,.3);for(float i=0.;i<3.;i++)A(sph(b-vec3(1.6,30.-i*3.8,9.4),1.1),i==1.?CORAL:BRASS,.25);for(float s=-1.;s<2.;s+=2.)A(max(d-.8,max(max(abs(b.x-s*5.2)-2.8,abs(b.y-26.)-2.4),-b.z)),MOSS,-.12);}
  else if(w<1.5){ if(P[18]>.5){A(max(d-.5,max(abs(b.x)-max(0.,(b.y-36.)*.5),-b.z)),WHITE,.0);A(max(d-1.1,max(abs(b.x)-1.3,max(35.-b.y,-b.z))),CORAL,.05+(mod(b.y+b.x,3.)<1.?.25:0.));A(max(d-.5,max(abs(b.x)-.5,max(-b.z,b.y-37.))),INK,.1);for(float i=0.;i<4.;i++)A(sph(b-vec3(1.6,34.-i*5.4,9.8+i*.4),1.2),WOODD,.1);for(float s=-1.;s<2.;s+=2.){vec3 c=b-vec3(s*4.6,43.6,5.4);c.xy=rot(s*.6)*c.xy;A(rbox(c,vec3(3.,3.6,1.),.8),ROPE,.2);}} else { // every button one hole out, so one side hangs lower and the collar stands up on that side only
    A(max(d-.5,max(abs(b.x)-max(0.,(b.y-36.)*.5),-b.z)),WHITE,.0);A(max(d-1.1,max(abs(b.x)-1.3,max(35.-b.y,-b.z))),CORAL,.05+(mod(b.y+b.x,3.)<1.?.25:0.));A(max(d-.5,max(abs(b.x-1.2+(b.y-28.)*.05)-.5,max(-b.z,b.y-37.))),INK,.1);
    for(float i=0.;i<4.;i++)A(sph(b-vec3(2.6-mod(i,2.)*1.8,34.-i*5.4,9.6+i*.4),1.2),WOODD,.1);for(float s=-1.;s<2.;s+=2.){vec3 c=b-vec3(s*4.6,s>0.?46.:43.4,5.4);c.xy=rot(s*(s>0.?.15:.7))*c.xy;A(rbox(c,vec3(3.,s>0.?4.6:3.4,1.),.8),ROPE,.2);}}
    if(P[17]>.5)pocket(b);}
  else if(w<2.5){A(max(d-.6,max(abs(b.x-1.)-.6,-b.z)),INK,.1);for(float i=0.;i<4.;i++)A(sph(b-vec3(3.2,38.-i*6.2,9.4+i*.9),1.3),BRASS,.25);A(length(vec2(length(b.xz*vec2(.95,1.))-6.8,b.y-46.4))-3.4,TEAL,.12*sin(a*10.));A(cone(b,vec3(-4,45,7),vec3(-5.4,30,10),2.6,3.2),TEAL,.12*sin(b.y*1.8));}
  else{float ap=max(max(d-.9,abs(b.x)-7.4+max(b.y-34.,0.)*.4),max(-b.z,11.-b.y));A(ap,CREAM,.05+(h31(floor(p*.8))>.86?.16:0.));}
  vec3 hr=vec3(P[0],P[1],P[2]),hl=vec3(P[3],P[4],P[5]);arm(b,vec3(7.6,42.4,.6),hr,1.,w>2.5?46.:cl,sk,3.2);arm(b,vec3(-7.6,42.4,.6),hl,-1.,w>2.5?46.:cl,sk,3.2);
  if(w>2.5)for(float s=-1.;s<2.;s+=2.){vec3 h0=s>0.?hr:hl;A(sph(b-h0,3.7),WHITE,-.06);A(cone(b,vec3(s*7.6,42.4,.6),vec3(s*10.,37,-.4),4.6,4.4),BRICK,.05);}
  float k=P[14];if(k>.5&&k<1.5){vec3 e=b-hr-vec3(3.,2.6,3.4);e.xz=rot(-.35)*e.xz;envelope(e);}if(k>1.5&&k<2.5)bowl(b-hr-vec3(2.,-2.,4.),1.);
  if(k>2.5&&k<3.5){vec3 e=b-hr-vec3(1.6,2.4,3.6);A(cylZ(e,1.9,2.6),BRASS,.1);A(cap(e,vec3(0,0,1.6),vec3(7.,-.8,1.6),1.35),BRASS,.25);vec3 t=b-hl-vec3(-1.,-2.,5.);t.yz=rot(-1.)*t.yz;trilby(t);}
  if(k>4.5&&k<7.5){vec3 e=b-mix(hr,hl,.5)-vec3(0,2.4,2.6);e.yz=rot(.12)*e.yz;if(k>6.5)e.xz=rot(1.35)*e.xz;letter(e,k>5.5?1.:0.);for(float s=-1.;s<2.;s+=2.)A(ell(b-(s>0.?hr:hl)-vec3(-s*.6,.6,4.2),vec3(2.4,1.7,1.3)),sk,.12);}
  if(sit>.5&&P[16]>.5)lapcat(p,P[16]);
  if(k>7.5&&k<8.5){vec3 e=b-hr-vec3(0,2,2.);e.xy=rot(.35)*e.xy;A(cap(e,vec3(0,-4,0),vec3(0,17,0),.6),PAPER,-.2);A(max(ell(e-vec3(0,11,0),vec3(3.4,8.,1.)),-1e3),LILAC,.1+(mod(e.y+abs(e.x)*.9,2.4)<.8?-.25:0.));}
  if(k>8.5&&k<9.5)cup((b-hr-vec3(2,2,4)),1.);if(k>10.5&&k<11.5){vec3 e=b-hr-vec3(1.,3.,4.);A(max(cylY(e,3.6,4.)-.2,-cylY(e-vec3(0,2,0),2.7,4.)),CORAL,.1);A(torZ(e-vec3(4.4,0,0),2.2,.8),CORAL,.15);A(cylY(e-vec3(0,2.6,0),2.8,.5),WOODD);}
  if(k>3.5&&k<4.5){A(cap(b,hr+vec3(1,0,3),hr+vec3(5,2,4),1.4),WOODD);A(rbox(b-hr-vec3(12.,4.4,4.4),vec3(7.,1.8,.4),.3),STEEL,.2);}
  A(cone(b,vec3(0,44,0),vec3(0,50,1),4.4,4.),sk,-.12);head(b-vec3(0,w<1.5?57.5:w<2.5?57.:55.,w<1.5?3.:2.));
}
#endif
#ifdef ARMCH
/* the armchair he's sat in for eleven years, and P[0] 1: the very small one beside it that nobody has */
void model(vec3 p){
  if(P[0]>.5){A(rbox(p-vec3(0,10,0),vec3(6.4,1.2,6.),.6),WOOD,.1);for(float i=0.;i<4.;i++){vec2 c=vec2(mod(i,2.)*2.-1.,floor(i/2.)*2.-1.);A(cap(p,vec3(c.x*4.8,10,c.y*4.4),vec3(c.x*5.6,0,c.y*5.2),.9),WOODD,.1);}for(float s=-1.;s<2.;s+=2.)A(cap(p,vec3(s*5.2,10,-5),vec3(s*5.6,23,-6.4),.9),WOOD,.05);for(float i=0.;i<2.;i++)A(cap(p,vec3(-5.4,16.+i*5.4,-5.8),vec3(5.4,16.+i*5.4,-5.8),1.1),WOOD,.14);A(rbox(p-vec3(0,12.4,0),vec3(5.8,1.6,5.4),1.4),RUG,.15);return;}
  float w=.08*sin(p.x*.9)*sin(p.y*.9);A(rbox(p-vec3(0,11,-4),vec3(17,7,14),3.),TEAL,-.1+w);A(rbox(p-vec3(0,18.4,-1),vec3(12,3.4,13),2.6),TEAL,.1+w);vec3 k=p-vec3(0,38,-15);k.yz=rot(-.1)*k.yz;A(rbox(k,vec3(15.,25,4.6),4.),TEAL,-.02+w+(length(vec2(mod(k.x+20.,8.)-4.,mod(k.y+20.,9.)-4.5))<.9?-.35:0.));
  for(float s=-1.;s<2.;s+=2.){A(rbox(p-vec3(s*16.4,20,-3),vec3(4.,9.,14),3.6),TEAL,.05+w);A(cylZ(p-vec3(s*16.8,29.6,-2),4.4,13.6)-.6,TEAL,.16+w);A(rbox(k-vec3(s*15.,9,6),vec3(2.6,13.,6.),2.4),TEAL,.04+w);for(float i=-1.;i<2.;i+=2.)A(cap(p,vec3(s*13.,5,i*9.-4.),vec3(s*14.,0,i*9.6-4.),1.8),WOODD);}
  A(max(rbox(p-vec3(-16.8,33,4),vec3(5.2,1.6,5.4),.8),-1e3),CREAM,-.02);{vec3 c=p-vec3(8,19,13.4);A(rbox(c,vec3(3.6,3.,1.),.4),CORAL,.05+(abs(abs(c.x)-2.8)<.4||abs(abs(c.y)-2.2)<.4?.3:0.));}
}
#endif
#ifdef WALKS
/* the cat, going somewhere: tail straight up. P[0]: where in the step; P[1]: 1 looking where he's going, for seeing him from behind */
void model(vec3 p){float t=P[0],bob=.5*abs(sin(t));vec3 q=p-vec3(0,bob,0);float b=smin(ell(q-vec3(-6,12.4,0),vec3(8.4,6.8,6.2)),ell(q-vec3(5,12.8,0),vec3(8.,6.2,5.8)),4.);A(b,CATF,.05+(mod(q.x+q.y*.3+30.,6.)<1.8&&q.y>11.?-.22:0.));A(ell(q-vec3(4.,8.8,0),vec3(8.,3.4,4.6)),WHITE,-.02);
  for(float i=0.;i<4.;i++){float fr=i<2.?1.:-1.,s=mod(i,2.)*2.-1.,ph=t+(fr*s>0.?0.:PI)+(fr<0.?.5:0.);vec3 a=vec3(fr*8.-1.,10,s*3.4),f=vec3(fr*8.-1.+4.6*sin(ph),1.6+max(0.,cos(ph))*2.4,s*3.4);A(cone(q,a,f,2.9,1.9),CATF,s>0.?.05:-.12);A(ell(p-f-vec3(.8,-.2,0),vec3(2.6,1.5,2.)),WHITE,s>0.?.05:-.12);}
  vec3 h=q-vec3(14,20.5,1);h.xz=rot(P[1]>.5?-1.5:.5)*h.xz;A(ell(h,vec3(8.,7.2,7.2)),CATF,.08+(abs(abs(h.x)-2.4)<.7&&h.y>3.?-.25:0.));for(float s=-1.;s<2.;s+=2.){A(cone(h,vec3(s*4.8,5,0),vec3(s*6.6,12.,-.4),3.1,.8),CATF);A(cone(h,vec3(s*5.,5.6,1.6),vec3(s*6.4,10.2,1.2),1.7,.5),PINK);vec3 e=h-vec3(s*3.4,.8,6.2);A(ell(e,vec3(1.8,2.1,1.2)),LEAF,.35,.35);A(ell(e-vec3(0,0,.6),vec3(.7,1.7,1.)),INK);for(float j=0.;j<2.;j++)A(cap(h,vec3(s*4.,-2.-j*1.2,6.2),vec3(s*11.,-1.-j*3.,5.),.35),WHITE);}A(ell(h-vec3(0,-3.,5.6),vec3(3.4,2.5,2.6)),WHITE,.1);A(sph(h-vec3(0,-1.6,8.2),.9),PINK,.1);
  float s=.9*sin(t*.5);vec3 a=vec3(-13,15,0),c=a+vec3(-3.4,8,0),d=c+vec3(.6+s,10,0),e=d+vec3(2.6+s,4.6,0);A(min(cap(q,a,c,2.3),cap(q,c,d,2.1)),CATF,mod(q.y,6.)<1.8?-.2:.04);A(cap(q,d,e,2.2),WHITE,.05);}
#endif
#ifdef HOUSE
/* the house across the street, all the way up. The door is at x 24, its attic window at y 206; the windows are left out, so what's behind them can go on and off. P[0] 1: only the snow on it */
void model(vec3 p){
  float hw=62.,ev=172.,rk=ev+66.;vec3 r=p-vec3(0,ev,0);float gab=abs(p.x)*.94+p.y-rk;
  if(P[0]>.5){float n=2.*n3(vec3(p.x*.2,p.y*.1,4.));A(max(max(abs(gab-3.2)-1.9-n*.5,abs(p.z-6.)-9.),ev-9.-p.y)*.7,SNOW,.1);for(float i=0.;i<4.;i++){vec2 c=vec2(mod(i,2.)*2.-1.,floor(i/2.));if(i==1.)continue;A(cap(p,vec3(c.x*30.-13.,33.+c.y*76.,14),vec3(c.x*30.+13.,33.+c.y*76.,14),1.9),SNOW,.1);}A(cap(p,vec3(-13,188.6,14),vec3(13,188.6,14),1.9),SNOW,.1);A(rbox(p-vec3(-22,3,24),vec3(16,3.,8.),2.6),SNOW,.05);A(cap(p,vec3(5,89.6,18),vec3(43,89.6,18),2.),SNOW,.1);return;}
  float att=max(length(vec2(p.x,max(0.,p.y-208.)))-13.,186.6-p.y);     // round at the top
  float door=max(abs(p.x-24.)-15.,max(p.y-74.,-p.y)),fan=max(length(vec2(p.x-24.,max(0.,p.y-79.)))-13.,77.-p.y),st=min(length(p.xy-vec2(-2.,162.))-6.4,length(p.xy-vec2(-2.,113.))-6.4);
  float win=1e3;for(float i=0.;i<4.;i++){vec2 c=vec2(mod(i,2.)*2.-1.,floor(i/2.));if(i==1.)continue;win=min(win,max(abs(p.x-c.x*30.)-12.,abs(p.y-52.-c.y*76.)-17.));}
  float hole=min(min(att,door),min(fan,st));
  // clapboards, which want painting
  float wall=max(max(p.z,-p.z-20.),max(gab,abs(p.x)-hw));float n=fbm(vec3(p.xy*.06,1.));float row=mod(p.y,6.);A(max(wall-(.7-row*.12),-hole)*.8,LILAC,-.3+(row<1.?-.26:.05)+.18*(n-.5)+(n>.62?.14:0.)-.1*smoothstep(30.,0.,p.y));
  for(float s=-1.;s<2.;s+=2.)rb(p,vec3(s*60.-3.5,0,-4),vec3(s*60.+3.5,ev-2.,3.5),.6,LILAC,.02);rb(p,vec3(-65,96,0),vec3(65,100,4),.6,LILAC,-.02);rb(p,vec3(-66,ev-6.,0),vec3(66,ev-1.,5),.6,LILAC,.04);rb(p,vec3(-64,0,-2),vec3(64,10,5),.8,STONE,bk(p,2.)*.7-.1);
  // the roof's edge, a chimney
  A(max(max(abs(gab-1.6)-2.6,abs(p.z+4.)-14.),ev-10.-p.y)*.7,ASPH,-.08+(mod(p.y,5.)<1.?-.2:0.));rb(p,vec3(-46,200,-16),vec3(-32,250,-6),.8,BRICK,bk(p,3.)-.1);rb(p,vec3(-48,246,-18),vec3(-30,250,-4),.8,STONE);A(cylY(p-vec3(-39,254,-11),3.,5.),CORAL,-.1);
  // shutters, all of them to
  for(float i=0.;i<4.;i++){vec2 c=vec2(mod(i,2.)*2.-1.,floor(i/2.));if(i==1.)continue;vec3 v=p-vec3(c.x*30.,52.+c.y*76.,1.);A(frame(v,vec2(12,17),2.6,2.4),LILAC,.1);for(float s=-1.;s<2.;s+=2.)A(rbox(v-vec3(s*6.,0,1.),vec3(5.6,16.6,1.4),.4),TEAL,-.22+(mod(v.y+40.,4.)<1.2&&abs(abs(v.x)-6.)<4.?-.3:0.));rb(v,vec3(-16,-21,0),vec3(16,-18.4,7),.6,LILAC,.12);}
  // the attic window, the two on the stairs, the fan over the door
  A(max(max(abs(length(vec2(p.x,max(0.,p.y-208.)))-14.4)-1.9,abs(p.z-1.4)-2.6),185.6-p.y)*.85,LILAC,.16);rb(p,vec3(-18,182.6,0),vec3(18,187,8),.6,LILAC,.18);rb(p,vec3(-.9,187,-1),vec3(.9,222,2),.3,LILAC,.1);rb(p,vec3(-13,203,-1),vec3(13,204.8,2),.3,LILAC,.1);
  for(float i=0.;i<2.;i++){vec3 v=p-vec3(-2.,113.+i*49.,1.);A(torZ(v,7.4,1.5),LILAC,.14);rb(v,vec3(-.6,-7,-1),vec3(.6,7,1),.3,LILAC,.1);rb(v,vec3(-7,-.6,-1),vec3(7,.6,1),.3,LILAC,.1);}
  {vec3 v=p-vec3(24,0,2);A(max(max(abs(length(vec2(v.x,max(0.,v.y-79.)))-14.6)-1.9,abs(v.z)-2.8),77.-v.y)*.85,LILAC,.14);for(float s=-1.;s<2.;s+=2.)rb(v,vec3(s*17.-2.6,0,-2),vec3(s*17.+2.6,77,4),.7,LILAC,.12);rb(v,vec3(-15,74,-2),vec3(15,77.4,3),.6,LILAC,.1);for(float i=0.;i<3.;i++){float a=.785*(i+1.);A(cap(v,vec3(0,78,0),vec3(cos(a)*13.,78.+sin(a)*13.,0),.7),LILAC,.1);}
   A(max(ell(v-vec3(0,97,8),vec3(24,4.,10)),94.-v.y),ASPH,.05);for(float s=-1.;s<2.;s+=2.)A(cap(v,vec3(s*17.,84,2),vec3(s*17.,94,12),1.2),INK,.2);}
  // two steps, a boot scraper, and what grew
  rb(p,vec3(2,-2,0),vec3(46,3.4,20),.8,STONE,.05);rb(p,vec3(-2,-2,0),vec3(50,-.4,28),.8,STONE,.0);
  for(float i=0.;i<9.;i++){float x=-58.+i*14.+6.*h11(i);if(x>-8.&&x<54.)continue;vec3 g=p-vec3(x,0,8.+5.*h11(i+3.));for(float j=0.;j<5.;j++){float a=j*2.4+i,h=5.+8.*h11(i*5.+j);A(cone(g,vec3(cos(a)*2.,-1,sin(a)*2.),vec3(cos(a)*5.,h,sin(a)*3.),1.1,.3)*.8,LEAF,-.12+.2*h11(j));}}
  {vec3 v=p-vec3(-56,70,2);float d=length(vec2(max(abs(v.x+5.*sin(p.y*.07))-3.-5.*n3(p*.13),0.),max(abs(v.y)-72.,0.)))+abs(v.z)-2.-2.*n3(p*.5);if(d<30.)A(d*.55,LEAF,.35*(n3(p*.6)-.55)-.12);}
}
#endif
#ifdef HDOOR
/* his front door, hung on the right. P[0]: how far it's open; P[1]: 1 once the knocker's off */
void model(vec3 p){vec3 q=p;q.x-=14.6;q.xz=rot(P[0])*q.xz;q.x+=14.6;A(rbox(q-vec3(0,37,0),vec3(14.4,37,1.7),.6),CORAL,-.2+grain(q.yx)+(abs(abs(q.x)-10.6)<.7&&q.y>6.&&q.y<68.||abs(q.y-6.)<.7&&abs(q.x)<10.6||abs(q.y-68.)<.7&&abs(q.x)<10.6||abs(q.y-36.)<.7&&abs(q.x)<10.6?-.28:0.));A(sph(q-vec3(-10.6,33,2.6),1.9),BRASS,.2);A(rbox(q-vec3(0,28,1.8),vec3(6.,1.3,.6),.4),BRASS,-.1);
  if(P[1]<.5){A(sph(q-vec3(0,56,2.),2.2),BRASS,.2);A(torZ(q-vec3(0,51.4,3.),4.2,1.1),BRASS,.12);A(sph(q-vec3(0,47.2,3.4),1.7),BRASS,.3);}else{A(cylZ(q-vec3(0,56,1.8),1.8,.5),INK,.1);A(sph(q-vec3(0,47,1.8),1.),INK,.1);}}
#endif
#ifdef PRAC
/* the practice, mended, from the street: the opening's, with its roof whole and its lights on. The door is at x 46. P[0] 1: only the snow on it */
float slate(vec3 p){float r=floor(p.y/6.);return (mod(p.y,6.)<1.1?-.3:0.)+(mod(p.x+r*5.5,11.)<1.?-.22:0.)+.16*(h21(vec2(r,floor((p.x+r*5.5)/11.)))-.5);}
void model(vec3 p){
  float hy=96.;vec3 r=p-vec3(0,hy,0);float slope=(r.y*.62+r.z-22.)*.85,rf=max(max(max(slope,-r.z-26.),abs(r.x)-94.),max(-r.y-2.,r.y-48.));
  if(P[0]>.5){float s=max(max(slope-3.6,-slope),max(max(abs(r.x)-95.,-r.y+1.+6.*n3(vec3(p.x*.12,1.,3.))),r.y-49.));A(s*.8,SNOW,.08);A(cap(p,vec3(-93,hy+49.,-10),vec3(93,hy+49.,-10),3.6),SNOW,.1);A(cap(p,vec3(-72,29.,16),vec3(-10,29.,16),2.4),SNOW,.12);A(rbox(p-vec3(82,3.,18),vec3(12,3.,7),2.4),SNOW,.1);A(rbox(p-vec3(-66,hy+68.,-12),vec3(11,2.2,9),1.8),SNOW,.1);return;}
  {vec3 w=p-vec3(0,47,-8);float d=box(w,vec3(88,49,18));float n=n3(vec3(p.xy*.09,2.));float door=max(abs(p.x-46.)-15.5,p.y-76.),win=max(abs(p.x+41.)-29.,abs(p.y-55.)-22.);d=max(d,-min(door,win));bool br=p.y<24.;A(br?d-.4:d,br?BRICK:WALLB,br?bk(p,1.):.04+.08*(n-.5)-.1*smoothstep(76.,96.,p.y));}
  rb(p,vec3(-90,23,9),vec3(28,26,12),.6,STONE,.1);rb(p,vec3(64,23,9),vec3(90,26,12),.6,STONE,.1);for(float s=-1.;s<2.;s+=2.)rb(p,vec3(s*87.-3.5,0,8),vec3(s*87.+3.5,96,13),.6,STONE,.05+(mod(p.y,13.)<1.2?-.2:0.));
  A(rf*.85,ASPH,slate(p)+.1);A(cap(p,vec3(-94,hy+48.,-10),vec3(94,hy+48.,-10),2.6),STONE,.05);rb(p,vec3(-95,hy-3.,20),vec3(95,hy+1.,25),.8,WHITE,-.12);
  rb(p,vec3(-76,hy+26.,-20),vec3(-56,hy+66.,-4),.8,BRICK,bk(p,3.));rb(p,vec3(-78,hy+63.,-22),vec3(-54,hy+67.,-2),.8,STONE);for(float s=-1.;s<2.;s+=2.)A(cylY(p-vec3(-66.+s*5.,hy+72.,-12),3.4,5.),CORAL,-.05);
  // the big window, left out, with its curtains; the door frame and its two steps; a lamp; tulips in a box
  {vec3 w=p-vec3(-41,55,9);A(frame(w,vec2(29,22),3.4,3.),WHITE,-.1);rb(w,vec3(-1,-22,-1),vec3(1,22,2),.3,WHITE,-.14);rb(w,vec3(-29,5,-1),vec3(29,7,2),.3,WHITE,-.14);for(float s=-1.;s<2.;s+=2.)A(max(p.z-4.-1.2*sin(p.x*1.5),max(abs(w.x-s*27.)-8.+(w.y-2.)*(w.y-2.)*-.012,max(abs(w.y)-22.,-p.z+1.)))*.6,CORAL,.12*sin(p.x*1.5+1.));rb(w,vec3(-34,-29,2),vec3(34,-24,12),.8,WOOD,.05);for(float i=0.;i<9.;i++){vec3 g=w-vec3(-30.+i*7.4,-23,7);A(cone(g,vec3(0,0,0),vec3(sin(i*2.),5,0),.7,.5),LEAF);A(ell(g-vec3(sin(i*2.),6.4,0),vec3(2.,2.4,2.)),mod(i,3.)<1.?AMBERG:mod(i,3.)<2.?CORAL:FLOW,.1);}}
  for(float s=-1.;s<2.;s+=2.)rb(p,vec3(46.+s*18.-3.,0,8),vec3(46.+s*18.+3.,78,14),.8,WHITE,-.12);rb(p,vec3(24,76,7),vec3(68,83,16),1.,WHITE,-.08);rb(p,vec3(26,-2,12),vec3(66,3.4,30),.8,STONE,.05);
  {vec3 s=p-vec3(6,85,11);A(rbox(s,vec3(23,7.6,2.),1.),WOOD,.14+(abs(abs(s.x)-20.4)<.7||abs(abs(s.y)-5.4)<.6?-.3:0.));toothy(s-vec3(-13,0,2.2),.72,ENAMEL,.15);float t=max(abs(abs(s.y)-2.)-.8,max(-(s.x+5.),s.x-(s.y>0.?18.:13.)));A(max(t,abs(s.z-2.)-.5),WOODD,-.1+(h11(floor(s.x/2.6))<.3?.35:0.));}
  {vec3 l=p-vec3(78,66,14);A(cap(l,vec3(0,4,-4),vec3(0,8,4),1.),INK,.2);A(cone(l,vec3(0,-3,4),vec3(0,4,4),2.8,3.8),AMBERG,.35,1.);A(cone(l,vec3(0,4.6,4),vec3(0,8,4),4.6,1.),INK,.25);}
  for(float i=0.;i<10.;i++){float x=-84.+i*18.+8.*h11(i);if(abs(x-46.)<24.)continue;vec3 g=p-vec3(x,0,17.+5.*h11(i+3.));for(float j=0.;j<5.;j++){float a=j*2.4+i,h=5.+6.*h11(i*5.+j);A(cone(g,vec3(cos(a)*2.,-1,sin(a)*2.),vec3(cos(a)*4.4,h,sin(a)*3.),1.1,.3)*.8,LEAF,.2*h11(j));}}
}
#endif
#ifdef PDOOR
/* the practice's front door, hung on the left, with the slot every letter went in at. P[0]: how far it's open; P[1]: 1 once the handle's off, again */
void model(vec3 p){vec3 q=p;q.x+=15.2;q.xz=rot(-P[0])*q.xz;q.x-=15.2;A(rbox(q-vec3(0,38,0),vec3(15.,38,1.7),.6),TEAL,.02+grain(q.yx)*.6+(abs(abs(q.x)-11.6)<.7||abs(abs(q.y-38.)-33.)<.7||abs(q.y-30.)<.7?-.28:0.));A(rbox(q-vec3(0,56,1.4),vec3(8.6,10.,.8),.4),AMBERG,.2,.7);A(rbox(q-vec3(0,56,2.),vec3(.8,10.,.8),.2),TEAL,-.05);A(rbox(q-vec3(0,23,1.8),vec3(7.,1.7,.6),.4),BRASS,.05+(abs(q.y-23.)<.6?-.45:0.));A(rbox(q-vec3(10.6,33.,1.9),vec3(2.,4.4,.6),.4),BRASS,.05);if(P[1]<.5){A(sph(q-vec3(10.6,34.,4.4),2.6),BRASS,.25);}else A(sph(q-vec3(10.6,34.,2.6),1.1),INK,-.2);}
#endif
#ifdef LOBBY
/* the front of the practice by night: the door at x -150 (left out), the window on the street at x -44 (left out), and the front desk. What's on the desk is put there */
void model(vec3 p){
  {float r=floor((p.z+80.)/9.),o=h11(r)*60.;float h=h21(vec2(floor((p.x+o)/46.),r));A(max(p.y,max(p.z-46.,-p.z-47.)),FLOORW,.16*(h-.4)+((mod(p.z+80.,9.)<1.||mod(p.x+o,46.)<1.)?-.26:0.)+grain(p.xz)*.6);}
  {vec2 u=(p.xz-vec2(-20,4))/vec2(74,26);float l=length(u);A(max(l-1.,abs(p.y-.4)-.6)*20.,l<.62?RUG:l<.72?CREAM:l<.94?TEAL:CREAM,.08+.08*sin(p.x*1.4)*sin(p.z*1.4));}
  float door=max(abs(p.x+150.)-15.4,p.y-76.6),win=max(abs(p.x+44.)-31.,abs(p.y-80.)-25.),hole=min(door,win);
  {float w=p.z+46.;float st=mod(p.x+400.,16.);if(p.y<34.)A(max(max(w,-p.z-50.),-hole),WALLW,(mod(p.x+400.,13.)<1.3?-.3:.02)-.1);else A(max(max(w,-p.z-50.),-hole),PINE,.02+(st<6.?.13:0.)+(length(vec2(st-11.,mod(p.y,14.)-7.))<1.3?.3:0.));for(float s=0.;s<2.;s++){float a=s<1.?-250.:-129.,b=s<1.?-171.:250.;rb(p,vec3(a,33,-46),vec3(b,37,-42.6),.6,WOOD,.1);rb(p,vec3(a,0,-46),vec3(b,6,-43),.6,WOOD,.05);}rb(p,vec3(-250,136,-46),vec3(250,150,-38),1.,WOODD,.05+grain(p.xy));}
  // the door's frame, and a mat
  A(max(frame(p-vec3(-150,38,-43),vec2(15.4,38.6),4.6,3.),-p.y),WOOD,.12+grain(p.yx));rb(p,vec3(-173,78,-46),vec3(-127,85,-38),1.,WOOD,.16);rb(p,vec3(-172,0,-30),vec3(-126,1.6,-6),.6,ROPE,.1*sin(p.x*2.)+.02);
  // the window, open a crack at the bottom, and a seat under it with a cushion somebody's cat has flattened
  {vec3 w=p-vec3(-44,80,-43);A(frame(w,vec2(31,25),4.6,3.),WOOD,.12);rb(w,vec3(-37,-31,-3),vec3(37,-28,9),.8,WOOD,.2);rb(w,vec3(-.9,-19,-2),vec3(.9,25,1),.3,WOOD,.05);rb(w,vec3(-31,2,-2),vec3(31,4,1),.3,WOOD,.05);rb(w,vec3(-31,-20.4,-2),vec3(31,-18,1.4),.3,WOOD,.14);
   for(float s=-1.;s<2.;s+=2.)A(max(max(p.z+37.-1.6*sin(p.x*1.1),-p.z-42.),max(abs(w.x-s*(37.-max(0.,w.y+2.)*.1))-7.5+3.6*exp(-w.y*w.y*.01),max(w.y-33.,-w.y-34.)))*.6,CORAL,.14*sin(p.x*1.1+1.)+.02);A(cap(w,vec3(-48,33,3),vec3(48,33,3),1.4),BRASS,.1);
   rb(p,vec3(-86,0,-44),vec3(-2,24,-16),1.,WOOD,.04+(mod(p.x+86.,28.)<1.2?-.3:0.));rb(p,vec3(-88,23,-44),vec3(0,26.4,-14),.8,WOOD,.16);A(rbox(p-vec3(-44,29,-29),vec3(38,3.2,12.4),2.6),CORAL,.06+.05*sin(p.x*.6)-.12*exp(-dot(p.xz-vec2(-30,-28),p.xz-vec2(-30,-28))*.01));}
  // the clock: ten past four, and under it the case its pendulum hangs in, behind glass
  {vec3 c=p-vec3(28,76,-42);A(rbox(c,vec3(8.4,17,3.),1.),WOOD,.03);A(rbox(c-vec3(0,-1,2.8),vec3(5.8,13,.6),.3),WOODD,-.3);A(cap(c,vec3(0,12,3.6),vec3(0,-5,3.6),.5),BRASS,.1);A(cylZ(c-vec3(0,-7,3.6),3.4,.7),BRASS,.3);A(cone(c,vec3(-3,-18,0),vec3(3,-18,0),2.,2.),WOOD,.1);}
  {vec3 c=p-vec3(28,106,-42);A(cylZ(c,15.,2.6)-.6,WOOD,.05);A(cylZ(c-vec3(0,0,3.),12.4,.6),CREAM,.2);float a=atan(c.x,c.y);if(c.z>2.)A(max(abs(length(c.xy)-10.2)-1.1,max(abs(sin(a*6.))*9.-1.,abs(c.z-3.5)-.5))*.6,INK);A(cap(c,vec3(0,0,3.8),vec3(sin(1.047)*9.2,cos(1.047)*9.2,4.1),.85),INK);A(cap(c,vec3(0,0,3.8),vec3(sin(2.18)*6.,cos(2.18)*6.,4.1),1.15),INK);A(sph(c-vec3(0,0,4),1.4),BRASS);}
  // the cork board, a diploma
  {vec3 c=p-vec3(98,98,-43);A(max(rbox(c,vec3(38,24,2.4),.8),-box(c-vec3(0,0,2.4),vec3(35,21,1.6))),WOOD,.1);A(box(c,vec3(36,22,.9)),ROPE,.0+(h31(floor(p*.7))>.8?-.14:0.));}
  {vec3 c=p-vec3(168,102,-43);A(max(rbox(c,vec3(17,13,2),.8),-box(c-vec3(0,0,2),vec3(14.4,10.4,1.4))),BRASS,.05);A(box(c,vec3(15,11,.8)),PAPER,.08+(abs(mod(c.y,4.)-2.)<.6&&abs(c.x)<10.&&c.y>-6.?-.25:0.));toothy(c-vec3(0,-7,1.2),.3,CORAL,.0);}
  // the front desk
  {vec3 d=p-vec3(116,0,-6);rb(d,vec3(-64,33,-16),vec3(64,38,18),1.,WOOD,.16+grain(d.xz));rb(d,vec3(-60,0,-10),vec3(60,33,13),1.,WOOD,-.04);for(float i=0.;i<4.;i++){vec3 c=d-vec3(-44.+i*29.4,17,13);A(max(rbox(c,vec3(12.,12.,1.),.6),-rbox(c,vec3(9.6,9.6,3.),.4)),WOOD,.14);}toothy(d-vec3(0,17,13.4),1.1,BRASS,.2);rb(d,vec3(-62,0,-12),vec3(62,4,15),.8,WOODD,.0);}
  // a plant, a coat stand with a scarf on it
  {vec3 c=p-vec3(204,0,-24);A(cone(c,vec3(0,2,0),vec3(0,16,0),7.,9.4),TILE,.0+(abs(c.y-11.)<1.6?-.3:0.));for(float i=0.;i<9.;i++){float a=i*2.4,l=20.+9.*h11(i);vec3 e=vec3(cos(a)*l*.7,18.+l,sin(a)*l*.4);A(cone(c,vec3(0,15,0),e,1.,.6),LEAF,-.1);A(ell(c-e,vec3(6.,8.,3.)),LEAF,.12*sin(i*3.));}}
  {vec3 c=p-vec3(-102,0,-32);A(cap(c,vec3(0,2,0),vec3(0,86,0),1.7),WOODD,.1);A(cone(c,vec3(0,0,0),vec3(0,5,0),9.,2.4),WOODD,.05);for(float s=-1.;s<2.;s+=2.)A(cap(c,vec3(0,78,0),vec3(s*8.,84,3),1.2),WOODD,.15);A(cap(c,vec3(-7,82,4),vec3(-6,58,5),2.6),mod(c.y,8.)<4.?TEAL:CREAM,.1*sin(c.y*2.));A(cap(c,vec3(-7,82,1),vec3(-9.4,64,1),2.4),mod(c.y,8.)<4.?CREAM:TEAL,-.05);}
  if(abs(p.x)>236.)R.x=max(R.x,abs(p.x)-236.);
}
#endif
#ifdef ATTIC
/* the attic, late. The window on the street is at x 84 (left out). His armchair and the lamp's light are put in */
void model(vec3 p){
  {float r=floor((p.z+80.)/11.),o=h11(r)*60.;float h=h21(vec2(floor((p.x+o)/58.),r));A(max(p.y,max(p.z-46.,-p.z-47.)),WOODD,.2*(h-.35)+((mod(p.z+80.,11.)<1.2||mod(p.x+o,58.)<1.)?-.3:0.)+grain(p.xz));}
  {vec2 u=(p.xz-vec2(-24,6))/vec2(66,24);float l=length(u);A(max(l-1.,abs(p.y-.4)-.6)*20.,mod(l*6.,2.)<1.?RUG:WATER,.02+.12*sin(atan(u.y,u.x)*40.));}
  float win=max(length(vec2(p.x-84.,max(0.,p.y-86.)))-20.,52.-p.y);
  // the end wall, up to where the roof comes down on both sides of it
  {float w=p.z+46.;A(max(max(w,-p.z-50.),-win),WALLR,-.26+(mod(p.x+400.,18.)<1.3?-.24:0.)+.1*(n3(vec3(p.xy*.08,1.))-.5));rb(p,vec3(-240,0,-46),vec3(240,6,-43),.6,WOODD,.05);}
  {float sl=(148.-p.y+(66.-abs(p.x))*.72)*.81;if(abs(p.x)>66.)A(max(sl,p.z-44.),WOOD,-.2+(mod(abs(p.x),13.)<1.2?-.24:0.)+grain(p.zx));}
  A(max(148.-p.y,p.z-44.),WOOD,-.24+(mod(p.x+400.,13.)<1.2?-.24:0.));
  for(float i=0.;i<3.;i++){float z=-42.+i*34.;for(float s=-1.;s<2.;s+=2.){vec3 a=vec3(s*60.,147,z),b=vec3(s*236.,24,z);A(cap(p,a,b,4.)*.9,WOODD,.1);}rb(p,vec3(-62,141,z-4.),vec3(62,149,z+4.),1.,WOODD,.12);}
  // the window: round at the top, curtains that have been shut for years and are open tonight, a seat worn into the sill by a cat
  {vec3 w=p-vec3(84,0,-43);A(max(max(abs(length(vec2(w.x,max(0.,w.y-86.)))-21.8)-2.3,abs(w.z)-3.),50.-w.y)*.85,WOOD,.12);rb(w,vec3(-28,48,-3),vec3(28,52,12),.8,WOOD,.2);rb(w,vec3(-.9,52,-2),vec3(.9,107,1),.3,WOOD,.05);rb(w,vec3(-20,78,-2),vec3(20,80,1),.3,WOOD,.05);for(float s=-1.;s<2.;s+=2.)A(max(max(w.z-7.-1.5*sin(p.x*1.1),-w.z+2.),max(abs(w.x-s*28.)-6.,max(w.y-108.+abs(w.x)*.5,44.-w.y)))*.6,RUG,.14*sin(p.x*1.1)-.06);}
  // a small old radio on a crate of books, and a telephone
  {vec3 c=p-vec3(-92,0,-24);rb(c,vec3(-26,0,-13),vec3(26,28,13),.8,WOOD,-.05+(mod(c.y,9.4)<1.2?-.35:0.));rb(c,vec3(-24,28,-10),vec3(6,48,8),3.,WOODD,.1);for(float i=0.;i<4.;i++)rb(c,vec3(-20,33.+i*3.4,8),vec3(-6,34.4+i*3.4,8.8),.2,ROPE,.1);A(cylZ(c-vec3(-.6,40,8),4.4,.8),AMBERG,.3,.7);for(float i=0.;i<2.;i++)A(sph(c-vec3(-3.+i*5.,32,8.4),1.3),BRASS,.2);A(cap(c,vec3(4,48,-4),vec3(16,74,-8),.5),STEEL,.1);
   vec3 t=c-vec3(17,28,2);A(cone(t,vec3(0,1,0),vec3(0,6,0),7.,4.4),INK,.25);A(cylZ(t-vec3(0,4.4,5.),3.4,.8),CREAM,.05);A(cap(t,vec3(-6.4,9.4,0),vec3(6.4,9.4,0),1.3),INK,.35);for(float s=-1.;s<2.;s+=2.)A(ell(t-vec3(s*7.4,8.,0),vec3(2.6,2.2,2.6)),INK,.3);}
  // a standard lamp behind where he sits
  {vec3 c=p-vec3(-46,0,-30);A(cone(c,vec3(0,0,0),vec3(0,4,0),9.,3.),BRASS,-.05);A(cap(c,vec3(0,3,0),vec3(0,82,0),1.3),BRASS,.05);A(max(cone(c,vec3(0,80,0),vec3(0,100,0),14.,8.),max(80.-c.y,c.y-100.))*.9,CREAM,.3,.8);A(cylY(c-vec3(0,81,0),14.2,1.),RUG,.1);}
  // books, in heaps; a tray with a washed bowl; one picture with its face to the wall
  for(float j=0.;j<4.;j++){vec3 c=p-vec3(j<1.?-140.:j<2.?-160.:j<3.?136.:158.,0,j<1.?-10.:j<2.?-26.:j<3.?-28.:-14.);float n=4.+floor(5.*h11(j+2.));for(float i=0.;i<n;i++){vec3 q=c-vec3(1.8*sin(i*2.3+j),2.6+i*5.2,0);q.xz=rot(.4*sin(i*1.7+j))*q.xz;float k=mod(i+j*2.,5.);A(rbox(q,vec3(12.,2.4,8.6),.5),k<1.?TEAL:k<2.?CORAL:k<3.?LEATHER:k<4.?CLOTH2:MOSS,abs(q.x)>9.?-.1:.04);A(rbox(q-vec3(.6,0,.6),vec3(11.8,1.6,8.6),.3),PAPER,-.05);}}
  {vec3 c=p-vec3(134,34.+0.,-28);bowl(c-vec3(0,0,2),0.);A(cap(c,vec3(-8,1,8),vec3(8,1.6,9),.7),STEEL,.2);}
  {vec3 c=p-vec3(6,78,-43);c.xy=rot(-.05)*c.xy;A(rbox(c,vec3(17,21,1.6),.6),WOOD,.0);A(box(c-vec3(0,0,1),vec3(14,18,1.)),ROPE,-.14+.06*sin(c.x*2.));A(cap(c,vec3(-14,8,2.),vec3(0,14,2.),.4),STEEL);A(cap(c,vec3(14,8,2.),vec3(0,14,2.),.4),STEEL);A(rbox(c-vec3(4,-8,2),vec3(6,3.6,.4),.2),PAPER,-.05);}
  // his slippers' other pair of shoes, polished, by the stairs: he does mean to
  {vec3 c=p-vec3(118,0,12);for(float s=-1.;s<2.;s+=2.){A(ell(c-vec3(s*5.,2.6,2),vec3(3.8,3.4,7.4)),WOODD,.2);A(cone(c,vec3(s*5.,3,-2),vec3(s*5.,7,-3),3.6,3.2),WOODD,.12);}}
  if(abs(p.x)>232.)R.x=max(R.x,abs(p.x)-232.);
}
#endif
#ifdef BAKERY
/* Maggie's, just before closing: the oven at x -110, two chairs beside it and one of them kept, the counter, the shelves, and the door with its bell at x 176 */
void loaf(vec3 p,float s){A(ell(p,vec3(7.4,4.4,5.)*s),s>.9?LEATHER:ROPE,.12+(abs(mod(p.x+20.,4.)-2.)<.6&&p.y>1.?.25:0.));}
void model(vec3 p){
  {vec2 g=floor(vec2(p.x,p.z+80.)/15.);float k=mod(g.x+g.y,2.);A(max(p.y,max(p.z-46.,-p.z-47.)),k<1.?CREAM:CORAL,(k<1.?-.12:-.1)+((mod(p.x+600.,15.)<1.||mod(p.z+80.,15.)<1.)?-.18:0.));}
  float win=max(abs(p.x-86.)-34.,abs(p.y-84.)-26.),door=max(abs(p.x-176.)-19.,p.y-86.);
  {float w=p.z+46.;bool t=p.y<50.;A(max(max(w,-p.z-50.),-min(win,door)),t?TILE:WALLW,t?((mod(p.x+600.,10.)<1.||mod(p.y,10.)<1.)?-.22:.06):-.02+.08*(n3(vec3(p.xy*.1,1.))-.5));rb(p,vec3(-250,49,-46),vec3(156,53,-42.6),.6,WOOD,.1);rb(p,vec3(-250,138,-46),vec3(250,150,-38),1.,WOODD,.05);}
  // the oven: brick, with an iron door, and it's still warm
  {vec3 o=p-vec3(-116,0,-20);float b=max(rbox(o-vec3(0,52,0),vec3(46,52,26),2.),-max(length(vec2(o.x,max(0.,o.y-50.)))-22.,34.-o.y));A(b,BRICK,bk(o,5.));A(box(o-vec3(0,52,-12),vec3(24,24,2)),AMBERG,.0+.3*n3(vec3(o.xy*.2,3.)),1.);A(max(abs(length(vec2(o.x,max(0.,o.y-50.)))-24.)-2.6,max(abs(o.z-26.)-2.,32.-o.y))*.85,STONE,.1);rb(o,vec3(-30,30,20),vec3(30,34.6,34),.8,STONE,.12);rb(o,vec3(-12,104,-20),vec3(12,150,4),.8,BRICK,bk(o,2.)-.1);for(float i=0.;i<3.;i++)loaf(o-vec3(-12.+i*12.,38.6,6.),.8);rb(o,vec3(-20,6,24),vec3(20,24,27),.6,INK,.2);A(sph(o-vec3(14,15,28),1.5),BRASS,.2);A(cap(o,vec3(44,2,30),vec3(54,96,14),1.3),WOOD,.1);A(rbox(o-vec3(54.6,102,13.4),vec3(8,10,.8),.6),WOOD,.16);}
  // two chairs by the oven. The one with the cushion has been kept
  for(float s=0.;s<2.;s++){vec3 c=p-vec3(-44.+s*58.,0,2.);if(s<1.)c.xz=rot(-.5)*c.xz;else c.xz=rot(.5)*c.xz;rb(c,vec3(-10,20,-10),vec3(10,22.6,10),.8,WOOD,.14);for(float i=0.;i<4.;i++){vec2 k=vec2(mod(i,2.)*2.-1.,floor(i/2.)*2.-1.)*8.6;A(cap(c,vec3(k.x,20,k.y),vec3(k.x*1.06,0,k.y*1.06),1.3),WOOD,.04);}for(float k=-1.;k<2.;k+=2.)A(cap(c,vec3(k*8.6,20,-8.6),vec3(k*9.,48,-11),1.4),WOOD,.08);for(float i=0.;i<3.;i++)A(cap(c,vec3(-8.6,30.+i*8.,-9.6-i*.6),vec3(8.6,30.+i*8.,-9.6-i*.6),1.5),WOOD,.18);if(s<1.){A(rbox(c-vec3(0,25.4,0),vec3(9.6,3.,9.4),2.8),TEAL,.14+(mod(c.x+c.z+40.,7.)<2.?.2:0.));}}
  // a round table between them
  {vec3 c=p-vec3(-15,0,-10);A(cylY(c-vec3(0,29,0),13.,1.4)-.4,WOOD,.2);A(cone(c,vec3(0,2,0),vec3(0,28,0),2.6,1.8),WOODD,.1);A(cone(c,vec3(0,0,0),vec3(0,4,0),9.,2.6),WOODD,.05);A(cylY(c-vec3(0,31.2,1),7.4,.6)-.3,WHITE,.0);}
  // shelves of bread over the counter, by the window on the harbor
  {vec3 c=p-vec3(20,0,-40);for(float i=0.;i<2.;i++){float y=72.+i*24.;rb(c,vec3(-30,y,-5),vec3(26,y+2.6,8),.6,WOOD,.14);for(float j=0.;j<4.;j++)if(h11(j+i*7.)>.3)loaf(c-vec3(-22.+j*14.,y+7.,1.),.85+.2*mod(j+i,2.));}}
  A(frame(p-vec3(86,84,-43),vec2(34,26),4.,3.),WOOD,.12);rb(p,vec3(85,58,-45),vec3(87,110,-42),.3,WOOD,.05);rb(p,vec3(52,86,-45),vec3(120,88,-42),.3,WOOD,.05);
  {vec3 d=p-vec3(92,0,-14);rb(d,vec3(-46,36,-15),vec3(46,41,16),1.,WOOD,.2+grain(d.xz)+(h31(floor(p*.5))>.9?.2:0.));rb(d,vec3(-43,0,-11),vec3(43,36,12),1.,TEAL,-.04+(mod(d.x+43.,21.5)<1.2?-.3:0.));for(float i=0.;i<4.;i++)loaf(d-vec3(-32.+i*13.,45.,-2.+4.*mod(i,2.)),1.);A(cylY(d-vec3(30,50,0),9.,.8)-.3,STEEL,.1);A(cylY(d-vec3(30,45,0),1.6,5.),STEEL);for(float i=0.;i<3.;i++)A(ell(d-vec3(26.+i*4.4,54.,mod(i,2.)*4.-2.),vec3(3.,2.8,3.)),FLOW,.1);}
  // the door and its bell
  A(max(frame(p-vec3(176,43,-43),vec2(19,43),4.6,3.),-p.y),WOOD,.12);{vec3 b=p-vec3(158,98,-34);A(cap(b,vec3(-6,6,-10),vec3(2,4,2),.8),INK,.2);A(cone(b,vec3(2,-4,2),vec3(2,2,2),4.4,1.6),BRASS,.2);A(sph(b-vec3(2,-6,2),1.3),BRASS,.1);}
  if(abs(p.x)>236.)R.x=max(R.x,abs(p.x)-236.);
}
#endif
#ifdef FBITS
/* small things. P[0]: 0 the knocker, 1 a bowl upside down, 2 a bowl with its lid on, 3 the envelope, 4 the matchbox shut, 5 half open, 6 open, 7 Rosa's bag, 8 a desk lamp, 9 the new book, open, 10 the handle */
void model(vec3 p){float k=P[0];
  if(k<.5){A(sph(p-vec3(0,4.6,0),2.2),BRASS,.2);A(torZ(p,4.2,1.1),BRASS,.12);A(sph(p-vec3(0,-4.2,.4),1.7),BRASS,.3);}
  else if(k<1.5){vec3 q=vec3(p.x,8.-p.y,p.z);bowl(q,0.);}
  else if(k<2.5)bowl(p,1.);
  else if(k<3.5)envelope(p);
  else if(k<6.5)matchbox(p,(k-4.)*.5);
  else if(k<7.5){A(max(rbox(p-vec3(0,11,0),vec3(15,11,7.4),2.4),-box(p-vec3(0,20,0),vec3(12.4,7,5.))),CLOTH2,.02+(abs(p.y-15.)<.7?-.25:0.));for(float s=-1.;s<2.;s+=2.)A(max(abs(length((p.xy-vec2(0,20.))/vec2(1.3,1.))-7.)-1.,max(19.-p.y,abs(p.z-s*6.)-1.)),LEATHER,.05);A(rbox(p-vec3(0,8,7.6),vec3(7.,5.,.8),.5),CLOTH2,.2);A(sph(p-vec3(0,12.,8.4),1.3),BRASS,.3);}
  else if(k<8.5){A(cylY(p-vec3(0,1.2,0),8.,1.)-.4,BRASS,.0);A(cap(p,vec3(0,2,0),vec3(0,21,0),1.2),BRASS,.1);vec3 h=p-vec3(0,24,0);A(max(cylX(h,8.,13.),-h.y-1.)*.9,PINE,.22,.3);A(max(cylX(h,8.4,13.2),abs(h.y+.6)-.7),BRASS,.2);A(ell(h-vec3(0,-1.4,0),vec3(9.,2.2,4.4)),AMBERG,.4,1.);}
  else if(k<9.5){for(float s=-1.;s<2.;s+=2.){vec3 q=p-vec3(s*10.6,1.8+.0,0);q.xy=rot(-s*.1)*q.xy;A(rbox(q,vec3(10.6,1.4,8.),.6),PAPER,.06+(mod(q.z+20.,2.6)<.8&&abs(q.x)<8.&&q.y>.8?-.22:0.));}rb(p,vec3(-22,-.4,-9),vec3(22,1.,9),.5,CORAL,-.05);}
  else{A(cylZ(p,2.,2.6),BRASS,.1);A(cap(p,vec3(0,0,1.6),vec3(7.,-.6,1.6),1.4),BRASS,.25);}}
#endif
#ifdef PAPERS
/* the letter: four times folded, with somebody's floury thumb on it, and a ring where a cup stood. What it says is written on in the game */
void model(vec3 p){vec3 q=p;q.z-=1.8*sin(p.y*.05);float d=rbox(q,vec3(74,60,1.),.6);d=max(d,(abs(q.x)+abs(q.y)-131.)*.7);float f=.03+.05*(n3(vec3(q.xy*.12,2.))-.5)-(abs(q.y)<.6||abs(q.x)<.6?.13:0.);float th=length((q.xy-vec2(57,-44))/vec2(8.,10.));if(th<1.)f+=abs(sin(length(q.xy-vec2(55,-49))*1.5))*.22;float h=h21(floor(q.xy/2.));if(length(q.xy-vec2(40,-36))<26.&&h>.86)f+=.16;A(d*.8,PAPER,f);}
#endif
#ifdef MATS
/* Sweet, close up, on the mat, with everything it owns. P: 0 breath, 1 mouth, 2 and 3 look, 4 eyes shut, 5 and 6 arms, 7 lean */
void model(vec3 p0){vec3 p=p0-vec3(-7,-36,0);p.x-=P[7]*.1*p.y;p/=.86;sweet(p,P[0],P[1],vec2(P[2],P[3]),P[4],P[5],P[6]);R.x*=.86;
  rb(p0,vec3(-46,-43,-16),vec3(46,-37,20),1.,ROPE,.12*sin(p0.x*1.7)+.0);{vec3 m=(p0-vec3(29,-37,10))/1.12;m.xz=rot(-.3)*m.xz;float s=R.x;matchbox(m,0.);float t=max(abs(abs(m.x)-7.4)-.9,max(abs(m.y-4.)-4.5,abs(m.z)-7.5));A(t,LEATHER,.05);A(max(abs(length((m.xy-vec2(0,8.6))/vec2(1.3,1.))-2.8)-.7,max(8.4-m.y,abs(m.z)-1.)),LEATHER,.1);}}
#endif
