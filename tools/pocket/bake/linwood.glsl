// The last night (DP-18b): everywhere he's been, in miniature, at the bottom of Dr. Linwood's own tooth. Each is one picture about 150 wide, standing on the burrow's ground (y 0) with its front edge at z 30.
// Baked once, in color: the page draws it in the dust's gray (world/linwood.js) until its layer is off
/* a low bank of ground for one to stand on, w each way from the middle: rough at the edges, and never a box */
float bank(vec3 p,float w,float s){float u=p.x/w;float h=5.*(1.-u*u*u*u)+1.6*sin(p.x*.13+s)+1.1*sin(p.x*.31+s*2.+p.z*.09);return max(p.y-h-.05*max(0.,-p.z),max(abs(p.x)-w+3.*sin(p.z*.2+s),abs(p.z)-28.))*.72;}
/* a lamp on a post, lit or not */
void lampp(vec3 p,float h,float on){A(cone(p,vec3(0,-3,0),vec3(0,h,0),1.7,1.1),INK,.24);A(cylY(p-vec3(0,1,0),3.,1.2),INK,.2);vec3 q=p-vec3(0,h+6.,0);A(rbox(q,vec3(3.4,4.8,3.4),.8),on>.5?AMBERG:GLASS,on>.5?.3:-.5,on);for(float i=-1.;i<2.;i+=2.)for(float j=-1.;j<2.;j+=2.)A(cap(q,vec3(i*3.4,-5.,j*3.4),vec3(i*3.4,5.,j*3.4),.7),INK,.24);A(cone(q,vec3(0,5.4,0),vec3(0,9.4,0),5.6,1.),INK,.24);A(cylY(q-vec3(0,-5.4,0),4.6,.9),INK,.2);}
/* a small window with a light in it: on only once somebody's home */
void wind(vec3 p,vec2 r,float e){A(max(max(abs(p.x)-r.x-1.2,abs(p.y)-r.y-1.2),abs(p.z)-1.2),WOODD,-.1);A(max(max(abs(p.x)-r.x,abs(p.y)-r.y),abs(p.z)-1.8),AMBERG,.12,e);A(max(max(min(abs(p.x)-.5,abs(p.y)-.5),max(abs(p.x)-r.x,abs(p.y)-r.y)),abs(p.z)-2.3),WOODD,-.05);}
/* a bulb on a string */
void bulbs(vec3 p,vec3 a,vec3 b,float n,float sag){for(float i=0.;i<n;i++){float t=(i+.5)/n;vec3 q=mix(a,b,t)-vec3(0,sag*4.*t*(1.-t),0);float t2=(i+1.)/n;vec3 q0=mix(a,b,i/n)-vec3(0,sag*4.*(i/n)*(1.-i/n),0),q1=mix(a,b,t2)-vec3(0,sag*4.*t2*(1.-t2),0);A(cap(p,q0,q1,.6),INK,.2);float k=mod(i,3.);A(sph(p-q+vec3(0,3.,0),2.5),k<1.?AMBERG:k<2.?CORAL:LILAC,.3,.8);}}

#ifdef LANE
/* a tree no taller than a match: a stick with a round red head, and some of them have burned down a little */
void model(vec3 p){A(bank(p,74.,1.),GUM,.1*sin(p.x*.4+p.z*.3));{float d=max(p.y-6.2-.8*sin(p.x*.31+2.),max(abs(p.x)-70.,abs(p.z-4.-3.*sin(p.x*.05))-7.5));A(d*.7,PATH,(n3(p*.5)>.6?.16:0.)-(n3(p*.35+4.)>.68?.2:0.));}
 for(float i=0.;i<14.;i++){float s=mod(i,2.)<1.?-1.:1.,k=floor(i/2.);vec3 b=vec3(-60.+k*20.+4.*h11(i)+(s>0.?7.:0.),2.,s<0.?-15.-5.*h11(i+3.):19.+4.*h11(i+5.));if(abs(b.x)<13.)continue;float h=(s<0.?40.:25.)+13.*h11(i+9.);if(s>0.)h*=.72;vec3 q=p-b;float ln=.12*(h11(i+2.)-.5);q.xy=rot(ln)*q.xy;A(rbox(q-vec3(0,h*.5,0),vec3(1.8,h*.5,1.8),.5),WOOD,.1*sin(q.y*.7+i)+(s>0.?.06:-.1));float br=h11(i+17.);A(ell(q-vec3(0,h+2.,0),vec3(4.6,6.4,4.6)),br>.78?INK:CORAL,br>.78?.2:.04+(s>0.?.08:-.06));A(ell(q-vec3(0,1.,0),vec3(5.5,3.4,5.)),MOSS,.05);}
 lampp(p-vec3(0,4,9),38.,.0);}
#endif

#ifdef CLIFFS
/* white cliffs, knee high: molars, really, with the snow lying in what you'd chew with. The village on them is two houses */
float cliff(vec3 p,vec3 r){float l=pow(dot(p.xz*p.xz/(r.xz*r.xz),p.xz*p.xz/(r.xz*r.xz)),.25);float gr=.07*pow(abs(cos(p.x/r.x*3.1416)),4.);float d=(l-1.+gr)*min(r.x,r.z);float top=r.y*(.86+.14*cos(p.x/r.x*4.4)*cos(p.z/r.z*3.));return smax(d,p.y-top,5.)*.7;}
void model(vec3 p){A(bank(p,74.,4.),SNOW,.12);
 #ifdef LOST
 R=vec4(1e5,0,0,0);A(cliff(p-vec3(38,0,-14),vec3(16,52,13)),ENAMEL,-.02+.04*sin(p.y*.3));{vec3 q=p-vec3(38,30,-1.5);A(max(abs(q.x-2.*sin(q.y*.35)-1.2*sin(q.y*.9))-.8,max(abs(q.y)-15.,abs(q.z)-4.)),INK,.3);}return;
 #endif
 for(float i=0.;i<6.;i++){vec3 c=i<1.?vec3(-54,0,-8):i<2.?vec3(-28,0,-16):i<3.?vec3(2,0,-14):i<4.?vec3(62,0,-9):i<5.?vec3(-42,0,14):vec3(20,0,15);vec3 r=i<1.?vec3(15,46,13):i<2.?vec3(17,62,13):i<3.?vec3(18,50,13):i<4.?vec3(12,38,12):i<5.?vec3(12,18,9):vec3(14,22,9);vec3 q=p-c;A(cliff(q,r),ENAMEL,.1+.04*sin(p.y*.3+i));float top=r.y*(.86+.14*cos(q.x/r.x*4.4)*cos(q.z/r.z*3.));A(max(cliff(q-vec3(0,1.6,0),r+vec3(.6,0,.6)),-(q.y-top+4.+2.*sin(q.x*.5+i)))*.8,SNOW,.2);}
 {vec3 h=p-vec3(-27,54,-12);A(rbox(h-vec3(0,5,0),vec3(6,7,5),1.),WALLB,.1);A(max(abs(h.x)*.75+h.y-19.,max(max(-(h.y-11.),abs(h.x)-8.6),abs(h.z)-7.))*.75,WOODD,.2);A(max(abs(h.x)*.75+h.y-20.6,max(max(-(abs(h.x)*.75+h.y-17.6),abs(h.x)-10.),abs(h.z)-7.4))*.75,SNOW,.25);wind(h-vec3(0,5,5.4),vec2(2.,2.4),1.);}
 {vec3 h=p-vec3(5,43,-9);A(rbox(h-vec3(0,4,0),vec3(5,6,4),1.),WALLR,.1);A(max(abs(h.x)*.75+h.y-15.6,max(max(-(h.y-9.),abs(h.x)-7.4),abs(h.z)-6.))*.75,WOODD,.2);A(max(abs(h.x)*.75+h.y-17.2,max(max(-(abs(h.x)*.75+h.y-14.4),abs(h.x)-8.8),abs(h.z)-6.4))*.75,SNOW,.25);wind(h-vec3(0,4,4.4),vec2(1.7,2.),1.);}
 for(float i=0.;i<5.;i++){vec3 q=p-vec3(-8.+i*17.-(i>2.?8.:0.),3,20.+3.*sin(i*3.));q.xy=rot((h11(i)-.5)*.7)*q.xy;float c=max(max(abs(q.x)*.866+abs(q.z)*.5,abs(q.z))-2.4*min(1.,(13.+5.*h11(i+2.)-q.y)/6.),-q.y-3.);A(c*.62,GLASS,.2,.2);}}
#endif

#ifdef CANAL
/* a canal with nothing in it, a bridge over it, and a gondola the size of a bean, tied up neatly. The water's another picture (CWATER): it comes back */
void model(vec3 p){
 #ifdef CWATER
 A(max(abs(p.y-1.6-.5*sin(p.x*.2+p.z*.3+P[0])-.3*sin(p.x*.47-P[0]*2.))-1.2,max(abs(p.x)-71.,abs(p.z-11.)-13.))*.7,WATER,.16*step(.86,sin(p.x*.21+p.z*.9+P[0])),.06);return;
 #endif
 float d=min(max(bank(p-vec3(0,6,0),74.,2.),p.z+2.),max(bank(p+vec3(0,2.5,0),74.,2.),24.-p.z));A(d,STONE,((mod(p.x+4.*step(.0,mod(p.y,8.)-4.),13.)<1.2||mod(p.y,4.)<.8)&&p.y<9.?-.2:.05)+(n3(p*.4)>.66?.1:0.));A(max(bank(p+vec3(0,5,0),72.,2.),abs(p.z-11.)-14.),PATH,-.2+(n3(p*vec3(.16,.3,.4))>.5?.08:-.1)+(abs(n3(p*.2)-.5)<.03?-.3:0.));
 /* houses along the far side */
 for(float i=0.;i<5.;i++){float w=i==2.?0.:1.;if(w<.5)continue;vec3 q=p-vec3(-56.+i*28.,10,-15);float h=(i<1.?30.:i<2.?40.:i<4.?35.:27.);float m=i<1.?WALLR:i<2.?WALLB:i<4.?WALLG:WALLW;A(rbox(q-vec3(0,h*.5,0),vec3(11.4,h*.5+2.,8.),1.),m,.06+(q.y<5.?-.12:0.));A(rbox(q-vec3(0,h+1.6,0),vec3(13,1.8,9.6),.6),BRICK,.1);wind(q-vec3(-4.6,h-9.,8.2),vec2(2.2,3.2),1.);wind(q-vec3(4.6,h-9.,8.2),vec2(2.2,3.2),mod(i,2.));if(h>32.)wind(q-vec3(4.6,h-22.,8.2),vec2(2.2,3.2),1.);A(max(ell(q-vec3(-4.,4.,8.),vec3(3.4,9.,1.6)),-q.y),WOODD,-.04);}
 /* a humpback bridge, in the gap */
 {vec3 q=p-vec3(1,9,8);float arc=13.-q.x*q.x*.034;float b=max(abs(q.y-arc)-2.4,max(abs(q.x)-21.,abs(q.z)-14.));A(b*.6,BRICK,.05+(mod(q.x+40.,6.)<.9?-.18:0.));for(float s=-1.;s<2.;s+=2.)A(max(max(abs(q.y-arc-5.4)-.9,abs(q.z-s*12.6)-1.),abs(q.x)-21.)*.6,STONE,.2);for(float s=-3.;s<4.;s++)A(cap(q,vec3(s*6.,13.-s*s*1.2,12.6),vec3(s*6.,18.4-s*s*1.2,12.6),.8),STONE,.1);}
 /* the gondola */
 {vec3 q=(p-vec3(-40,2.4,12))/1.25;q.xy=rot(-.07)*q.xy;float u=q.x/19.;float w=5.2*(1.-u*u*u*u);float y0=2.+8.*u*u*u*u;float g=max(ell(q-vec3(0,y0+1.5,0),vec3(20.,5.4,max(w,1.))),q.y-y0-2.8);g=max(g,-ell(q-vec3(0,y0+4.,0),vec3(16.,4.6,max(w-1.6,.6))));A(g*.5,INK,.28);A(max(abs(q.y-y0-2.8)-.7,ell(q-vec3(0,y0+1.5,0),vec3(20.6,8.,max(w+.5,1.))))*.5,CORAL,.12);A(cap(q,vec3(-19,8,0),vec3(-22,17,0),1.),STEEL,.2);A(cap(q,vec3(19,8,0),vec3(21,14,0),1.),INK,.3);A(rbox(q-vec3(3,3.6,0),vec3(3,1.6,3.6),.8),CORAL,.2);}
 for(float i=0.;i<2.;i++){vec3 q=p-vec3(i<1.?-66.:-16.,-3.,15.);A(cylY(q-vec3(0,12,0),1.7,14.),mod(floor((q.y+atan(q.z,q.x)*2.)/5.),2.)<1.?CORAL:CREAM,.05);A(sph(q-vec3(0,27,0),2.4),BRASS,.1);}A(cap(p,vec3(-65,17,15),vec3(-62,12,12),.7),ROPE);}
#endif

#ifdef WHARF
/* a small wharf with one plank gone. On it, a crown: a tooth's kind, just the right size for nobody */
float crwn(vec3 p,float w,float h){vec2 q=p.xz;float l=pow(dot(q*q,q*q),.25);float u=clamp(p.y/h,0.,1.);float sd=l-w*(.76+.24*sin(u*2.5));float cu=.5+.5*cos(q.x/w*4.4)*cos(q.y/w*4.4);return smax(max(sd,-p.y),p.y-h*(.8+.2*cu),h*.14)*.6;}
void model(vec3 p){
 for(float i=0.;i<11.;i++){if(i==7.)continue;vec3 q=p-vec3(-62.+i*12.4,13.+.7*h11(i),4);q.xy=rot((h11(i+4.)-.5)*.06)*q.xy;A(rbox(q,vec3(5.7,1.9,21.+2.*h11(i+8.)),.7),WOOD,.1*(h11(i+2.)-.5)+.06*sin(q.z*.8+i)+(n3(q*vec3(.5,1.,.14)+i)>.62?-.14:0.));if(abs(q.x)<7.)for(float s=-1.;s<2.;s+=2.)A(sph(q-vec3(0,2.,s*17.),1.),INK,.4);}
 for(float i=0.;i<5.;i++)for(float s=0.;s<2.;s++){vec3 q=p-vec3(-60.+i*30.,3,s<1.?22.:-12.);A(cylY(q,3.2,s<1.&&(i==0.||i==4.)?22.:12.),WOODD,.1+.08*sin(q.y*.6));if(s<1.&&(i==0.||i==4.))A(cylY(q-vec3(0,22.4,0),3.8,1.6),BRASS,.0);}
 A(max(abs(p.y-1.+.7*sin(p.x*.2+p.z*.2))-1.6,max(abs(p.x)-73.,abs(p.z)-27.))*.7,WATER,.12*step(.84,sin(p.x*.2+p.z*1.1)));
 A(cap(p,vec3(-60,20,22),vec3(-46,15.5,22),1.),ROPE);
 {vec3 q=p-vec3(-14,15,4);A(crwn(q,17.,27.),BRASS,.08+(q.y<2.6?.16:0.)+(abs(q.x+1.5*sin(q.y*.4))<1.&&q.z>0.&&q.y>9.?-.24:0.));}
 {vec3 q=p-vec3(-46,14,-10);A(rbox(q-vec3(0,17,0),vec3(10,19,7),1.),BRICK,.02+(mod(q.y,5.)<.8?-.12:0.));A(max(abs(q.x)*.8+q.y-46.,max(-(q.y-35.),abs(q.z)-9.))*.74,TEAL,-.05);vec3 c=q-vec3(0,26,7.4);A(cylZ(c,6.6,1.2),BRASS,.1);A(cylZ(c-vec3(0,0,.6),5.4,1.2),CREAM,.2);A(cap(c,vec3(0,0,2),vec3(0,3.6,2),.7),INK);A(cap(c,vec3(0,0,2),vec3(-2.4,-1.4,2),.7),INK);wind(q-vec3(0,9,7.4),vec2(3.,4.),1.);}
 lampp(p-vec3(49,14,-6),30.,1.);
 {vec3 q=p-vec3(26,14,-10);A(rbox(q-vec3(-2,5,0),vec3(6,6,6),.6),WOOD,-.04+(abs(abs(q.x+2.)-4.)<.7?-.16:0.));A(cylY(q-vec3(11,5,2),4.8,6.4),WOODD,.12);A(max(cylY(q-vec3(11,5,2),5.2,4.6),-(abs(q.y-5.)-3.4)),STEEL,-.05);}}
#endif

#ifdef MEADOW
/* a meadow, with one tall mushroom in it. Its mouth is open: P[0] is how far, and P[1] what it's waiting for */
void model(vec3 p){A(bank(p,74.,7.),LEAF,.12*sin(p.x*.5+p.z*.7)+(n3(p*.3)>.6?.1:-.05));
 for(float i=0.;i<34.;i++){vec3 b=vec3(-70.+i*4.3,3.,-20.+44.*h11(i+3.));if(length(b.xz-vec2(6,-4))<15.)continue;float h=6.+11.*h11(i);vec3 t=b+vec3(3.*(h11(i+7.)-.5)*2.,h,0);A(cone(p,b,t,1.5,.4),MOSS,.1+.1*h11(i));if(mod(i,3.)<1.){A(ell(p-t-vec3(0,1.4,0),vec3(3.4,2.4,3.4)),mod(i,2.)<1.?FLOW:AMBERG,.14);A(sph(p-t-vec3(0,2.6,1.6),1.2),CREAM,.2);}}
 for(float i=0.;i<4.;i++){vec3 b=vec3(i<1.?-52.:i<2.?-33.:i<3.?42.:60.,4.,i<2.?-9.:i<3.?-13.:3.);float s=i<1.?.95:i<2.?.6:i<3.?.8:.5;vec3 q=(p-b)/s;A(cone(q,vec3(0,-3,0),vec3(1,16,0),4.,2.6)*s,CREAM);A(max(ell(q-vec3(1,16,0),vec3(13,10,13)),-(q.y-14.))*s*.9,mod(i,2.)<1.?LILAC:CAPT,.05);}
 vec3 q=p-vec3(6,3,-4);A(cone(q,vec3(0,-3,0),vec3(1.5,40,0),10.5,8.),CREAM,.04+.04*sin(q.y*.5));A(torY(q-vec3(1.2,34,0),9.,1.6),CREAM,.16);
 vec3 c=q-vec3(1.5,43,0);float cap1=max(ell(c,vec3(27,21,24)),-(c.y+1.5+.8*sin(atan(c.z,c.x)*9.)));A(cap1*.85,CAPR,.05);A(max(ell(c-vec3(0,-.6,0),vec3(25,3.4,22)),c.y)*.8,PINK,-.14+.12*sin(atan(c.z,c.x)*24.));for(float i=0.;i<7.;i++){float t=i*2.4+.5,r=5.+17.*h11(i+2.);vec3 d=vec3(cos(t)*r,0,abs(sin(t))*r*.8);d.y=20.*sqrt(max(0.,1.-d.x*d.x/729.-d.z*d.z/576.));A(sph(c-d,2.2+1.6*h11(i)),CREAM,.14);}
 vec3 f=q-vec3(1.,21,9.4);A(ell(f-vec3(0,-1.6,0),vec3(4.4,1.2+4.4*P[0],3.)),MOUTH,-.12);A(ell(f-vec3(0,-3.4-2.*P[0],.8),vec3(2.6,1.4,2.4)),CORAL,.1);for(float s=-1.;s<2.;s+=2.){A(max(abs(length(f.xy-vec2(s*5.4,8.2))-2.2)-.65,max(-(f.y-8.4),abs(f.z)-4.)),INK);A(ell(f-vec3(s*8.4,3.,-1.6),vec3(2.4,1.5,2.)),CORAL,.12);}}
#endif

#ifdef CAVE
/* a cave about as big as a closet. A small church in it, some crystals, and an organ nobody's playing */
void model(vec3 p){vec3 q=p-vec3(0,0,-4);float o=ell(q-vec3(0,8,-6),vec3(72,68,30))+5.*(fbm(p*.07)-.5);float in1=ell(q-vec3(0,2,12),vec3(54,54,44))+3.*(fbm(p*.1+4.)-.5);float d=max(max(o,-in1),-(p.y+4.));A(d*.6,STONE,-.14+(n3(p*.12)>.6?.14:0.)-(abs(n3(p*.09+9.)-.5)<.03?.24:0.));A(bank(p,72.,5.),STONE,-.05);
 for(float i=0.;i<9.;i++){float x=-44.+i*11.;float y=54.*sqrt(max(0.,1.-x*x/3100.));float h=9.+10.*h11(i+3.);A(cone(p,vec3(x,y+7.,2.-4.*h11(i)),vec3(x+1.,y-h,2.-4.*h11(i)),4.4,.5),STONE,.04);}
 {vec3 c=p-vec3(-14,4,-9);A(rbox(c-vec3(0,9,0),vec3(11,10,8),1.),WALLB,-.06);A(max(abs(c.x)*.9+c.y-30.,max(-(c.y-18.),abs(c.z)-10.))*.74,LILAC,-.1);A(rbox(c-vec3(15,13,0),vec3(5,14,5),.8),WALLB,-.04);A(cone(c,vec3(15,27,0),vec3(15,44,0),6.8,.5)*.8,LILAC,-.05);wind(c-vec3(15,18,5.2),vec2(1.8,3.),1.);float w=length(c.xy-vec2(0,14))-4.4;A(max(w,abs(c.z)-8.8),mod(floor(atan(c.y-14.,c.x)*1.6),2.)<1.?CORAL:TEAL,.3,.9);A(max(abs(w)-.9,abs(c.z)-9.2),INK,.3);A(max(ell(c-vec3(0,0,8),vec3(3.4,8.,1.6)),-c.y),WOODD,.05);}
 for(float i=0.;i<6.;i++){vec3 g=p-vec3(24.+i*4.2,4,-10);float h=13.+15.*sin((i+.5)/6.*PI);A(cylY(g-vec3(0,h*.5,0),1.7,h*.5),BRASS,.05);A(cone(g,vec3(0,h,0),vec3(0,h+3.,0),1.7,.6),BRASS,.16);A(ell(g-vec3(0,5.,1.6),vec3(1.,1.6,1.)),INK);}A(rbox(p-vec3(34,5,-7),vec3(15,3.4,5),.8),WOODD,.05);
 for(float i=0.;i<8.;i++){float s=i<4.?-1.:1.;float k=mod(i,4.);vec3 b=vec3(s*(45.+k*4.6),2.,8.+4.*sin(k*3.));vec3 g=p-b;g.xy=rot(s*(.1+.16*(k-1.)))*g.xy;float h=12.+15.*h11(i+1.);float c=max(max(abs(g.x)*.866+abs(g.z)*.5,abs(g.z))-3.3*min(1.,(h-g.y)/7.),-g.y-3.);A(c*.62,mod(i,2.)<1.?GLASS:LILAC,.14,.35);}}
#endif

#ifdef STATION
/* a platform as long as a ruler, and marked like one. The clock has stopped, and the timetable's blank */
void model(vec3 p){A(rbox(p-vec3(0,5,-4),vec3(73,7,20),1.),TILE,.04+(p.y>11.?.06:0.));{vec3 q=p-vec3(0,5,16.2);float k=mod(q.x+73.,8.);float big=mod(floor((q.x+73.)/8.),4.)<.5?1.:0.;A(max(max(abs(k-.8)-.75,abs(q.y-4.+(big>.5?3.:1.4))-(big>.5?4.4:2.6)),max(abs(q.z)-1.,abs(q.x)-72.)),INK,.2);A(max(max(abs(q.y-6.4)-.8,abs(q.z)-.9),abs(q.x)-73.),AMBERG,.1);}
 for(float s=0.;s<2.;s++)A(max(abs(p.y+1.2)-1.,max(abs(p.z-22.-s*5.)-1.,abs(p.x)-74.)),STEEL,.1);for(float i=0.;i<13.;i++)A(rbox(p-vec3(-72.+i*12.,-2.4,24.5),vec3(2.4,1.,6.),.5),WOODD);
 A(max(max(abs(p.y-29.)-19.,abs(p.x)-70.),abs(p.z+20.)-2.4),mod(p.y,19.)<8.?CORAL:TILE,(mod(p.x+7.*step(9.5,mod(p.y,19.)),14.)<1.||mod(p.y,9.5)<.9?-.2:.03));
 {vec3 q=p-vec3(-1,33,-16);A(torZ(q,12.,2.6),CORAL,.05);A(cylZ(q,9.6,.8),CREAM,.1);A(rbox(q-vec3(0,0,1.6),vec3(18,3.6,1.8),.7),CLOTH2,.04);}
 {vec3 q=p-vec3(43,12,-12);for(float s=-1.;s<2.;s+=2.)A(cap(q,vec3(s*9.,-1,0),vec3(s*9.,13,0),1.1),INK,.3);A(rbox(q-vec3(0,23,0),vec3(13,11.4,1.8),.8),INK,.24);A(rbox(q-vec3(0,22,1.2),vec3(11.2,8.6,1.6),.4),PAPER,.06);A(rbox(q-vec3(0,32,1.),vec3(11.2,1.4,1.6),.4),AMBERG,.1,.6);}
 {vec3 q=p-vec3(-42,12,-9);A(rbox(q-vec3(0,8,0),vec3(16,1.4,5),.6),WOOD,.08);A(rbox(q-vec3(0,15,-4.6),vec3(16,3.,1.),.6),WOOD,.04);for(float s=-1.;s<2.;s+=2.)A(cap(q,vec3(s*12.,0,0),vec3(s*12.,16,-4.6),1.1),INK,.3);}
 for(float s=-1.;s<2.;s+=2.){vec3 q=p-vec3(s*66.,12,4);A(cone(q,vec3(0,0,0),vec3(0,36,0),2.6,1.8),TEAL,.02);A(sph(q-vec3(0,41,0),5.4),AMBERG,.4,1.);A(cylY(q-vec3(0,1,0),4.,1.6),TEAL);}}
#endif

#ifdef FAIRS
/* the first fair, from long before the big one: a very small tent, one string of bulbs, and a bench with two seats, both dusty. One is very small, with a step up to it */
void seats(vec3 p){A(rbox(p-vec3(-6,9.,0),vec3(9.6,1.3,5.6),.6),WOOD,.08+.06*sin(p.z*1.4));A(rbox(p-vec3(-6,17,-5.),vec3(9.6,4.,1.1),.7),WOOD,.03);for(float s=-1.;s<2.;s+=2.)for(float k=-1.;k<2.;k+=2.)A(cap(p,vec3(-6.+s*7.6,0,k*4.),vec3(-6.+s*7.6,9,k*4.),1.),WOODD,.05);A(cap(p,vec3(-13.6,8,-5),vec3(-13.6,20,-5),1.),WOODD);A(cap(p,vec3(1.6,8,-5),vec3(1.6,20,-5),1.),WOODD);
 A(rbox(p-vec3(9.4,12.,0),vec3(4.4,1.2,4.6),.5),PINK,.1);A(rbox(p-vec3(9.4,17.4,-4.4),vec3(4.4,4.6,1.),.8),PINK,.05);for(float s=-1.;s<2.;s+=2.)A(cap(p,vec3(9.4+s*3.4,0,0),vec3(9.4+s*3.4,12,0),.9),WOODD,.05);A(rbox(p-vec3(9.4,5.,6.),vec3(3.6,1.,2.6),.4),WOOD,.12);A(rbox(p-vec3(9.4,2.,7.),vec3(2.8,2.4,1.4),.4),WOODD);}
void model(vec3 p){A(bank(p,74.,9.),MOSS,.05+(n3(p*.4)>.62?.12:0.));
 {vec3 q=p-vec3(-30,4,-8);float r=length(q.xz);float an=atan(q.z,q.x);float st=mod(floor((an/PI+1.)*7.),2.);float wall=max(r-27.-.7*sin(an*14.),max(-q.y,q.y-24.));float rf=max(r-(30.-(q.y-24.)*.92-3.*sin(clamp((q.y-24.)/30.,0.,1.)*PI)),max(-(q.y-23.),q.y-54.))*.7;float dr=max(ell(q-vec3(4,0,26),vec3(9,19,10)),-q.y);A(max(wall,-dr)*.8,st<.5?CORAL:CREAM,.04);A(max(max(r-24.,max(-q.y,q.y-22.)),dr-2.),INK,-.1);A(rf,st<.5?CORAL:CREAM,.1);A(max(abs(q.y-23.4+2.2*abs(sin(an*7.)))-2.,abs(r-29.)-1.6)*.6,st<.5?CREAM:CORAL,.16);A(cap(q,vec3(0,50,0),vec3(0,66,0),.9),WOODD);A(max(max(abs(q.z)-.8,abs(q.y-62.+(q.x)*.1)-3.6+q.x*.24),max(-q.x,q.x-14.)),AMBERG,.1);}
 seats((p-vec3(39,4,11))/1.42);R.x*=1.;A(cone(p,vec3(68,2,-8),vec3(68,50,-8),2.2,1.5),WOODD,.05);
 #ifndef UNLIT
 bulbs(p,vec3(-28,57,-6),vec3(68,49,-8),9.,9.);
 #endif
 {vec3 q=p-vec3(11,4,-17);A(rbox(q-vec3(0,8,0),vec3(7,9,5),.8),CLOTH2,.02);A(max(abs(q.x)-9.,max(abs(q.y-24.+.4*q.z)-1.4,abs(q.z)-8.)),mod(floor((q.x+30.)/3.6),2.)<1.?CREAM:TEAL,.1);for(float s=-1.;s<2.;s+=2.)A(cap(q,vec3(s*7.4,8,5),vec3(s*7.4,24,5),.8),WOODD);}}
#endif

#ifdef DRIFT
/* what's on it: a drift, higher or lower (P[0]), blown up at one end. Gray, whatever's drawn in SNOW; the page gives it its own */
void model(vec3 p){float k=P[0],s=P[1];float u=p.x/76.;float h=(34.+16.*sin(p.x*.045+s)+7.*sin(p.x*.11+s*1.7+p.z*.05)+3.*sin(p.x*.27+s*3.)+9.*u*(s>2.?-1.:1.))*k*(1.-pow(abs(u),4.))*(1.-.0011*p.z*p.z)+2.;h+=5.*(fbm(p*.13+s)-.5)*2.*k;h=mix(-5.,h,(1.-pow(abs(u),6.))*(1.-pow(abs(p.z)/29.,5.)));float d=max(p.y-h,max(abs(p.x)-77.,abs(p.z)-29.));float f=n3(p*.5);A(max(d,-p.y-6.)*.5,SNOW,-.05+(f>.68?.14:f<.3?-.12:0.)+.1*sin((p.y-h*.5)*.22+p.x*.05+s));
 for(float i=0.;i<14.;i++){float x=-64.+i*9.8+5.*h11(i+s);float v=x/76.;float y=(34.+16.*sin(x*.045+s)+7.*sin(x*.11+s*1.7+.6)+9.*v*(s>2.?-1.:1.))*k*(1.-pow(abs(v),4.))*(1.-.0011*144.)+1.;float r=(3.4+4.6*h11(i*3.+s))*(.5+.5*k);A((sph(p-vec3(x,y-1.,12.-8.*h11(i)),r)+2.4*(n3(p*.7)-.5))*.6,SNOW,.1);}}
#endif
