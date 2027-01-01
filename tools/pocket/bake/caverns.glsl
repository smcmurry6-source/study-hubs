// Echo Caverns: bone cathedrals under the jaw, in the dark, lit from inside the way an x-ray is. Baked in STONE (the floor), GUMD (the bank), BONE (what's built) and GLASS (crystal and water): the place swaps those for its sore or its healed colors
#define NEAR(q,r) if(length(q)>r){A(length(q)-r+7.,STONE);}else
float cavH(vec2 q){return 2.6*sin(q.x*.021+.4)+1.2*sin(q.x*.06+q.y*.05)+1.6*n3(vec3(q*.07,5.));}
// a pointed arch, w half across, s how pointed, standing on y=0
float arch(vec2 q,float w,float s){q.x=abs(q.x);return q.y<0.?q.x-w:length(q+vec2(s,0))-(w+s);}
void lampp(vec3 p){A(ell(p,vec3(3.8,5.,3.8)),AMBERG,.32,1.);for(float i=0.;i<4.;i++)A(cap(p,vec3(3.4*cos(i*1.57+.7),-5,3.4*sin(i*1.57+.7)),vec3(3.4*cos(i*1.57+.7),5,3.4*sin(i*1.57+.7)),.7),WOODD);A(cone(p,vec3(0,5,0),vec3(0,8,0),4.4,1.),WOODD,.1);A(cylY(p-vec3(0,-5.4,0),3.6,.8),WOODD);}
void crys(vec3 p,float s,float t,float g){for(float i=0.;i<4.;i++){vec3 a=normalize(vec3((i-1.4)*.42+t,1.,.24*sin(i*2.4)));float L=s*(i==1.?1.:.42+.3*h11(i+s)),r=s*(.15+.05*h11(i+t));vec3 q=p-vec3((i-1.4)*s*.13,-s*.1,0);float u=dot(q,a);vec3 o=q-a*u;float an=atan(o.z,o.x);float hx=length(o)*cos(mod(an+i,1.0472)-.5236);A(max(hx-r*clamp((L-u)/(r*1.8),0.,1.),max(-u,u-L+.4))*.8,GLASS,.04+.24*step(.5,fract((an+i)/2.0944))+u/s*.12,g);}}
// one bone of a back: a drum, and what sticks out of it
void vert(vec3 q,float r){float a=length(q.xz);A(max(a-r*(.78+.22*pow(abs(q.y)/(r*.55),2.)),abs(q.y)-r*.5)-.6,BONE,.05-.16*step(abs(q.y),r*.14),.1);for(float i=-1.;i<2.;i+=2.)A(cone(q,vec3(i*r*.6,0,0),vec3(i*r*1.7,-r*.34,0),r*.32,r*.16),BONE,.1,.1);A(cone(q,vec3(0,0,r*.6),vec3(0,-r*.3,r*1.3),r*.3,r*.16),BONE,.16,.1);}
void spine(vec3 p,float h,float r){float n=floor(h/(r*1.2));float i=clamp(floor(p.y/(r*1.2)+.5),0.,n);for(float j=-1.;j<2.;j++){float k=clamp(i+j,0.,n);vert(p-vec3(1.6*sin(k*.9),k*r*1.2,0),r*(1.-.62*k/n));}float t=h+r*.4;A(cone(p,vec3(0,h,0),vec3(1.,t+r*1.5,0),r*.3,.4),BONE,.2,.15);}
// a pane in the shape of a molar, with a light behind it: every window down here is one
float molarS(vec2 u){u.x=abs(u.x);float c=length((u-vec2(2.5,3.4))*vec2(1.,1.05))-3.;c=smin(c,max(abs(u.x)-4.7,abs(u.y-1.)-3.4),1.6);vec2 r=u-vec2(2.9,-2.);c=smin(c,max(abs(r.x+r.y*.05)-1.7+max(0.,-r.y)*.18,abs(r.y+2.6)-3.6),1.);return c;}
void pane(vec3 p,float w,float h,float s,float on){if(length(max(abs(p)-vec3(w+4.,h+w*2.,4.),0.))>8.){A(length(max(abs(p)-vec3(w+4.,h+w*2.,4.),0.))+1.,BONE);return;}float a=max(arch(p.xy-vec2(0,h),w,s),-p.y);A(max(a,abs(p.z)-1.),AMBERG,.08+.3*n3(vec3(p.xy*.2,4.)),on);A(max(abs(a)-1.3,abs(p.z-.8)-1.8),BONE,.2,.1);A(max(a,max(min(abs(p.x),abs(p.y-h*.7))-.55,abs(p.z-.8)-1.)),BONE,.1);}
void bat0(vec3 p,float s,float t){vec3 q=p/s;q.xy=rot(.08*sin(t))*q.xy;A(cap(q,vec3(-1.4,0,0),vec3(-1.4,-3,0),.6)*s,WOODD);A(cap(q,vec3(1.4,0,0),vec3(1.4,-3,0),.6)*s,WOODD);float b=ell(q-vec3(0,-9,0),vec3(4.4,6.6,3.6));A(b*s,BARK,.02);A(max(ell(q-vec3(0,-8.6,1),vec3(5.4,6.8,4.)),-(abs(q.x)-1.+max(0.,-q.y-9.)*.3))*s,INK,.34+.1*sin(q.x*3.));vec3 h=q-vec3(0,-16.6,.8);A(sph(h,3.7)*s,BARK,.12);for(float i=-1.;i<2.;i+=2.){A(cone(h,vec3(i*2.2,-2,0),vec3(i*3.8,-6.4,0),1.7,.4)*s,BARK,.04);A(max(abs(length(h.xy-vec2(i*1.5,.4))-.9)-.4,max(h.y-.4,abs(h.z-3.3)-.8))*s,INK);}A(sph(h-vec3(0,1.2,3.4),.8)*s,PINK,.1);}
#ifdef GROUND
void model(vec3 p){
  float y=cavH(p.xz);float front=p.z-61.-4.*sin(p.x*.037+2.)-4.*n3(vec3(p.x*.07,p.y*.06,1.));float g=smax(p.y-y,front,5.);g=smax(g,-p.z-30.-5.*sin(p.x*.04),6.);float dp=y-p.y;float cut=smoothstep(4.,7.,dp);
  // the bank: beds of rock, tipped, and the lines in them glow a little, like an x-ray of a cake
  float bed=p.y+p.x*.05+7.*n3(vec3(p.x*.014,p.y*.02,3.));float ly=fract(bed/19.);bool thr=cut>.5&&dp>9.&&ly<.055&&n3(vec3(p.xy*.03,2.))>.4;
  float tile=max(abs(fract(p.x/27.+.13*floor(p.z/15.))-.5),0.);float crackl=step(.47,tile)+step(.93,fract(p.z/15.));
  A(g*.75,thr?GLASS:cut>.5?GUMD:STONE,thr?-.2:cut>.5?(floor(mod(bed/19.,3.))-1.)*.07+.2*(fbm(p*.1)-.5)-clamp((dp-34.)*.002,0.,.2)-(ly>.94?.14:0.):.16*(fbm(vec3(p.xz*.06,1.))-.5)-.17*min(crackl,1.)*step(.36,n3(vec3(p.xz*.03,7.))),thr?.24*smoothstep(90.,14.,dp):0.);
  // a lip of old candle along the edge
  float drip=max(max(front-2.-1.4*n3(vec3(p.x*.4,0,0)),-(front+7.)),-(p.y-y+5.+7.*n3(vec3(p.x*.16,2.,0.))+7.*step(.7,h11(floor(p.x/4.6)))*(1.-pow(abs(fract(p.x/4.6)-.5)*2.,2.))));drip=max(drip,p.y-y-1.);A(drip*.6,STONE,.12+.1*(n3(p*.4)-.5));
  // buried: films, each with a tooth on it, all from the same mouth; a curled shell; a bone nobody has asked for
  vec2 bc=vec2(floor(p.x/58.),floor(-p.y/32.));if(p.y<-32.){float s=h21(bc+4.);vec3 q=vec3(mod(p.x,58.)-29.-18.*(h21(bc+2.)-.5),mod(p.y,32.)-16.,front);q.xy=rot((h21(bc+8.)-.5)*.9)*q.xy;if(s<.3){float d=rbox(q,vec3(8.4,10.4,2.6),1.4);if(d<3.){float m=molarS(q.xy*.98);bool in1=max(abs(q.x)-6.8,abs(q.y)-8.8)<0.;A(d,in1?m<0.?GLASS:INK:PAPER,in1?m<0.?(m>-.9?.38:.16):-.1:-.1,in1&&m<0.?.5:0.);}else A(d,INK);}else if(s<.42){float a=atan(q.y,q.x),l=length(q.xy);float sp=fract(log(max(l,.4))*1.5-a/6.2832);A(max(l-9.,abs(q.z)-2.)*.8,BONE,-.16+.3*smoothstep(.0,.5,abs(sp-.5)),.06);}else if(s<.56){A(cap(q,vec3(-8,0,0),vec3(8,0,0),2.6),BONE,.02,.08);for(float i=0.;i<4.;i++)A(sph(q-vec3(i<2.?-10.:10.,mod(i,2.)<1.?2.4:-2.4,0),3.4),BONE,.06,.08);}else if(s<.64)crys(q-vec3(0,-6,0),11.,0.,.3);}
  // a family of bats, down a hole, all in bed. The beds are on the ceiling, and so are the slippers
  vec3 b=vec3(p.x+34.,p.y+48.,front);NEAR(b,42.){float rm=ell(b,vec3(27.,16.,15.));if(rm<2.&&b.z>-14.){R.x=max(R.x,-rm);A(abs(rm)-.8,WOODD,b.y>9.?.1:-.05);A(max(rm,abs(b.z+10.)-1.2),WOOD,.12+(mod(b.x+40.,6.)<1.?-.3:0.),.12);}{float an=atan(b.y/16.,b.x/27.);A((abs(length(b.xy/vec2(27.,16.))-1.)*16.-1.3+max(0.,abs(b.z)-2.))*.6,STONE,-.05+.12*step(.5,fract(an*2.6)));}
    A(rbox(b-vec3(0,13.,-1),vec3(17,1.6,4.6),.8),WOODD,.1);for(float i=0.;i<3.;i++){float z=i<1.?.98:i<2.?1.1:.7;bat0(b-vec3(i<1.?-10.:i<2.?3.:14.,i>1.?11.:12.2,1),z,i);}for(float i=-1.;i<2.;i+=2.)A(ell(b-vec3(-18.4+i*1.6,9.,3),vec3(1.3,1.2,2.6)),CORAL,.14);
    A(cylY(b-vec3(-18,-7.6,1),1.8,1.8),WHITE,.1);A(ell(b-vec3(-18,-2.8,1),vec3(1.5,2.9,1.5)),AMBERG,.4,1.);A(rbox(b-vec3(-17,-10.4,0),vec3(5.,.9,4.),.4),WOOD);A(rbox(b-vec3(5,-13.,3),vec3(9,.9,3.4),.4),CORAL,(mod(b.x+30.,3.)<1.?.24:.04));}
  // a pew, for two: one place the usual size, and a small one put on the end of it later, by somebody else, with a cushion
  vec3 s=p-vec3(2.,cavH(vec2(2.,-15.)),-15.);NEAR(s-vec3(0,12,0),40.){A(rbox(s-vec3(-6.,10.,0),vec3(13.6,1.2,5.),.6),WOOD,.12+.05*sin(s.x*.7));A(rbox(s-vec3(-6.,20.,-5.4),vec3(13.6,6.4,1.1),.6),WOOD,.06+(abs(mod(s.x+6.,6.6)-3.3)<.5?-.2:0.));A(rbox(s-vec3(-6.,27.,-5.4),vec3(14.4,1.3,1.8),.7),WOOD,.22);
    for(float i=-1.;i<2.;i+=2.){float e=max(max(arch(vec2(s.z*1.,s.y-17.),6.4,5.),-s.y-2.),abs(s.x+6.-i*14.6)-1.3);A(e-.3,WOODD,.12);A(sph(s-vec3(-6.+i*14.6,31.,-.4),2.4),WOODD,.2);}
    vec3 k=s-vec3(16.4,0,0);A(rbox(k-vec3(0,14.,0),vec3(5.6,.9,4.),.5),WOOD,.22);A(rbox(k-vec3(0,20.4,-4.4),vec3(5.6,3.6,.9),.5),WOOD,.16);for(float i=-1.;i<2.;i+=2.){A(cap(k,vec3(i*4.8,-2,3),vec3(i*4.8,13.6,3),1.),WOODD,.1);A(cap(k,vec3(i*4.8,-2,-4.),vec3(i*4.8,24.,-4.8),1.),WOODD,.1);}A(rbox(k-vec3(0,6.4,6.),vec3(3.6,.7,2.),.3),WOOD,.1);A(rbox(k-vec3(0,15.8,0),vec3(5.,1.4,3.6),1.2),CORAL,.12+(abs(mod(k.x+k.z+30.,4.)-2.)<.5?.26:0.));}
  // an altar rail of small ribs, along the back
  if(p.z<-13.&&p.z>-37.&&p.y>-6.&&p.y<30.&&abs(p.x-2.)>30.&&abs(p.x+88.)>20.){float c=floor(p.x/15.),x=p.x-(c+.5)*15.;vec3 f=vec3(x,p.y-cavH(vec2((c+.5)*15.,-25.)),p.z+25.);if(h11(c+40.)>.14){A(max(abs(arch(f.xy-vec2(0,9.),5.6,3.4))-1.2,max(abs(f.z)-1.3,-f.y-2.))*.8,BONE,.02,.06);A(sph(f-vec3(7.5,17.,0),1.6),BONE,.16,.06);A(cap(f,vec3(7.5,-2,0),vec3(7.5,16,0),1.1),BONE,.05,.06);}}
  // crystals, wherever there's a crack for one, and candles, wherever there's a flat place
  for(float i=0.;i<9.;i++){vec4 m=i<1.?vec4(-116,44,20,-.2):i<2.?vec4(138,46,24,.2):i<3.?vec4(-198,46,26,.1):i<4.?vec4(226,46,26,-.16):i<5.?vec4(-268,44,18,.2):i<6.?vec4(296,46,20,.1):i<7.?vec4(-330,46,24,-.1):i<8.?vec4(110,52,10,.2):vec4(350,48,24,0);vec3 q=p-vec3(m.x,cavH(m.xy)-1.,m.y);if(length(q-vec3(0,m.z*.5,0))>m.z*1.1)A(length(q-vec3(0,m.z*.5,0))-m.z*.95,GLASS);else crys(q,m.z,m.w,.34);}
  for(float i=0.;i<11.;i++){float x=-240.+i*49.+13.*h11(i+2.),z=36.+16.*h11(i+5.),h=4.+9.*h11(i+8.);if(abs(x+4.)<74.)z=-22.;vec3 q=p-vec3(x,cavH(vec2(x,z)),z);A(cone(q,vec3(0,-1,0),vec3(0,h,0),3.,2.3),CREAM,.1+.12*sin(atan(q.z,q.x)*5.+q.y));A(ell(q,vec3(5.6,1.6,5.2)),CREAM,.02);A(ell(q-vec3(0,h+4.,0),vec3(1.4,2.9,1.4)),AMBERG,.4,1.);if(mod(i,3.)<1.){A(cone(q,vec3(6,-1,2),vec3(6,h*.5,2),2.4,2.),CREAM,.06);A(ell(q-vec3(6,h*.5+3.6,2),vec3(1.2,2.5,1.2)),AMBERG,.4,1.);}}
  // a sign. The bat under it reads it the other way
  vec3 q=p-vec3(-88,cavH(vec2(-88,-12)),-12);NEAR(q-vec3(0,20,0),40.){A(cap(q,vec3(0,-3,0),vec3(1,34,0),1.9),WOODD,.12+.1*sin(q.y));vec3 b1=q-vec3(2.,28,2.4);b1.xy=rot(-.06)*b1.xy;A(box(b1,vec3(15,6.4,1.3)),WOOD,max(abs(b1.x)-13.6,abs(b1.y)-5.)>0.?-.2:(abs(b1.y-2.2)<.7&&abs(b1.x)<10.&&mod(b1.x+20.,4.6)<3.4||abs(b1.y+2.)<.7&&abs(b1.x+2.)<7.&&mod(b1.x+20.,5.4)<4.)?-.4:.14);bat0(q-vec3(9.,21.6,3.),.62,1.);}
}
#endif
#ifdef VILLAGE
// a church somebody grew: w half across, h to where the arch starts
void church(vec3 p,float s,float w,float h,float sp){float r=sp*.9;float a=max(arch(p.xy-vec2(0,h),w,sp),-p.y-14.);float d=max(a,abs(p.z)-20.);A(d*.8,BONE,-.12+.18*(fbm(p*.05+s)-.5)-smoothstep(40.,0.,p.y)*.1,.03);
  // its ribs, outside, and holding hands over the top
  for(float i=0.;i<3.;i++){float z=20.-i*17.;A(max(abs(a-1.6-i*.8)-2.4,abs(p.z-z)-2.8)*.8,BONE,.12-.08*i+.07*sin(p.y*.4),.14);}
  for(float i=-1.;i<2.;i+=2.)for(float j=0.;j<2.;j++){vec3 q=p-vec3(i*(w+18.+j*13.),0,14.-j*6.);float R0=38.+j*16.;vec2 c=q.xy-vec2(-i*(R0-4.),h*.42-j*8.);float rb=max(abs(length(c)-R0)-2.3,-c.y-h*.5);rb=max(rb,-(i*c.x));A(max(rb,abs(q.z)-2.4)*.8,BONE,.06-.05*j,.1);}
  float top=h+sqrt(max(0.,(w+sp)*(w+sp)-sp*sp));spine(p-vec3(0,top-4.,6.),w*1.15,w*.24);
  // the door, the lights, and over the door a round one with a tooth in it
  vec3 f=p-vec3(0,0,20.6);float dr=max(arch(f.xy-vec2(0,14),8.4,6.),-f.y);A(max(dr,abs(f.z)-1.4),TEAL,mod(f.x+20.,4.)<.8?-.3:.02);A(max(abs(dr)-1.8,abs(f.z-1.)-2.6),BONE,.2,.12);A(rbox(f-vec3(0,-1.,6.),vec3(13,1.8,6.),.8),STONE,.08);
  float ry=h*.98,rr=w*.4;vec2 u=f.xy-vec2(0,ry);float l=length(u);if(l<rr+6.){float m=molarS(u*8.4/rr);A(max(l-rr,abs(f.z)-1.2),AMBERG,m<0.?.3:-.3+.14*step(.5,fract(atan(u.y,u.x)*1.2732)),m<0.?.8:.16);A(max(max(l-rr,abs(m)-1.),abs(f.z-1.)-1.),BONE,.14,.1);A(torZ(f-vec3(0,ry,.8),rr+.8,1.9),BONE,.24,.16);}
  for(float i=-1.;i<2.;i+=2.)pane(f-vec3(i*w*.6,h*.32,0),3.9,h*.24,3.,.9);}
void model(vec3 p){
  float y=cavH(p.xz)+smoothstep(-50.,-130.,p.z)*(11.+7.*sin(p.x*.03+2.));float lake=length((p.xz-vec2(74.,-58.))*vec2(1.,1.8))-40.;y-=smoothstep(6.,-6.,lake)*5.;A(smax(smax(p.y-y,p.z+24.,8.),-p.z-150.,10.)*.75,STONE,.2*(fbm(vec3(p.xz*.07,1.))-.5)-.05-.14*step(.47,abs(fract(p.x/31.+.3*floor(p.z/19.))-.5)));
  // still water, and in it somebody's boat, for going to see what's round the corner
  A(max(p.y+1.5,lake-1.),GLASS,-.04+.2*step(.72,sin(p.x*.13+sin(p.z*.3))*sin(p.z*.6)),.16);{vec3 b=p-vec3(70,1,-44);A(max(ell(b,vec3(17,7,6.4)),max(b.y-1.4,-ell(b-vec3(0,1.6,0),vec3(14.6,6.,4.8)))),WOOD,.08);A(cap(b,vec3(13,0,0),vec3(16,14,0),.9),WOODD);lampp((b-vec3(16,17,0))/.62);R.x=min(R.x,1e3);A(cap(b,vec3(-3,2,2),vec3(-13,-1,11),.9),WOOD,.1);}
  vec3 a=p-vec3(-124,4,-88);NEAR(a-vec3(0,82,0),124.){church(a,1.,34.,46.,34.);}
  // the late show. It goes out at three in the morning, from a hut that was somebody's tooth
  vec3 m=p-vec3(8,3,-84);NEAR(m-vec3(0,56,0),88.){float c=rbox(m-vec3(0,18,0),vec3(23,17,17),9.);for(float i=-1.;i<2.;i+=2.)c=smin(c,ell(m-vec3(i*11.,34.,0),vec3(12.,9.,15.)),5.);float ro=1e3;for(float i=-1.;i<2.;i+=2.)ro=min(ro,cone(m,vec3(i*13.,6,0),vec3(i*20.,-12,0),9.,5.));c=smin(c,ro,5.);A(c,BONE,.1+.12*(fbm(m*.06)-.5)-smoothstep(16.,0.,m.y)*.14,.1);
    vec3 f=m-vec3(-8,0,17.);A(max(max(arch(f.xy-vec2(0,12),6.4,5.),-f.y),abs(f.z)-1.6),CORAL,mod(f.x+20.,3.6)<.8?-.25:.04);A(max(abs(max(arch(f.xy-vec2(0,12),6.4,5.),-f.y))-1.4,abs(f.z)-2.6),WOODD,.1);vec3 w=m-vec3(10,19,17.);A(rbox(w,vec3(8,7,1.6),1.),AMBERG,.1,1.);A(max(rbox(w,vec3(9.4,8.4,2.2),1.6),-rbox(w,vec3(7.6,6.6,6),1.)),WOODD,.12);
    // whoever it is, with the big microphone, seen from behind the blind
    A(sph(w-vec3(-1.6,-.4,1.6),3.),INK,.1);A(ell(w-vec3(-1.6,-6.4,1.4),vec3(5.,4.,1.4)),INK,.1);A(cap(w,vec3(4.6,-6,2.),vec3(3.4,.4,2.),.7),INK);A(ell(w-vec3(3.2,1.2,2.),vec3(1.8,2.4,1.4)),INK);A(rbox(m-vec3(10,30.6,17.4),vec3(8.4,2.8,1.4),.8),CAPR,abs(m.y-30.6)<1.&&mod(m.x+30.,3.4)<2.4&&abs(m.x-10.)<6.6?.5:.02,.6);
    vec3 t=m-vec3(8,42,-4);for(float i=-1.;i<2.;i+=2.)A(cone(t,vec3(i*8.,-2,0),vec3(i*1.2,58,0),1.5,.9),STEEL,.05);for(float i=0.;i<6.;i++){float yy=2.+i*9.,x=8.-yy*.115;A(cap(t,vec3(-x,yy,0),vec3(x-1.,yy+9.,0),.7),STEEL,.0);A(cap(t,vec3(-x,yy,0),vec3(x,yy,0),.7),STEEL,.05);}A(sph(t-vec3(0,60,0),2.8),CORAL,.4,1.);for(float i=0.;i<3.;i++)A(max(abs(length(t.xy-vec2(0,60))-8.-i*5.)-.7,max(abs(t.z)-.7,abs(t.y-60.)-abs(t.x)*.7)),BRASS,.1);
    vec3 h=m-vec3(-14,46,4);A(cone(h,vec3(4,-6,0),vec3(-1,2,3),1.6,2.2),BRASS);float hl=dot(h-vec3(-1,2,3),normalize(vec3(-.8,.5,.6)));vec3 hp=h-vec3(-1,2,3)-normalize(vec3(-.8,.5,.6))*hl;A(max(abs(length(hp)-2.-pow(max(hl,0.)*.12,2.)*4.6)-.8,max(-hl,hl-13.))*.7,BRASS,.12+.12*sin(atan(hp.y,hp.x)*9.));}
  // the organ. The pipes are root canals; it's never been in tune, and the choir likes it that way
  vec3 o=p-vec3(150,4,-96);NEAR(o-vec3(0,62,0),94.){float c=clamp(floor(o.x/9.6+.5),-5.,5.);for(float j=-1.;j<2.;j++){float k=clamp(c+j,-5.,5.);float H=112.-abs(k)*abs(k)*1.5-abs(k)*6.+6.*sin(k*2.),r=4.3;vec3 q=o-vec3(k*9.6,30,-2.+abs(k)*1.1);float pi=length(q.xz)-r-1.3*smoothstep(9.,0.,q.y)*-1.;pi=max(pi,max(q.y-H+30.,-q.y));pi=max(pi,-(max(length(q.xz)-r+1.2,-(q.y-H+34.))));A(pi*.8,BONE,.06+.16*sin(atan(q.z,q.x)*2.),.12);A(max(length((q.xy-vec2(0,9.))*vec2(1,.7))-2.8,abs(q.z-r)-1.4),AMBERG,.12,.9);A(cone(q,vec3(0,0,0),vec3(0,-8,0),r,1.6),BONE,-.05,.06);}
    A(rbox(o-vec3(0,12,2),vec3(56,14,15),3.),BONE,-.1+(abs(mod(o.x+100.,14.)-7.)<.8?-.2:0.)+.12*(fbm(o*.07)-.5),.04);A(rbox(o-vec3(0,26.6,3),vec3(58,1.8,16),1.),BONE,.14,.1);A(rbox(o-vec3(0,14,20),vec3(20,2,6),1.),WOOD,.1);A(rbox(o-vec3(0,16.4,21),vec3(18,.9,4),.4),WHITE,mod(o.x+30.,3.)<.6?-.6:mod(o.x+30.,9.)<1.6&&o.z<21.?-.9:.1);A(rbox(o-vec3(0,7,32),vec3(12,1.6,4.6),.8),WOOD,.14);for(float i=-1.;i<2.;i+=2.)A(cap(o,vec3(i*9.,0,32),vec3(i*9.,6,32),1.2),WOODD);A(rbox(o-vec3(0,22.,18),vec3(9,5,.7),.4),PAPER,.1+(mod(o.y,2.)<.6?-.4:0.));for(float i=-1.;i<2.;i+=2.)for(float j=0.;j<2.;j++){vec3 q=o-vec3(i*(30.+j*13.),29.,12);A(cone(q,vec3(0),vec3(0,6.+4.*j,0),1.9,1.6),CREAM);A(ell(q-vec3(0,9.6+4.*j,0),vec3(1.3,2.8,1.3)),AMBERG,.4,1.);}}
  vec3 d=p-vec3(-226,2,-112);NEAR(d-vec3(0,52,0),86.){church(d,7.,22.,30.,22.);}
  // the front gate, which is a jaw. It's always open, and it's always been polite about it
  vec3 e=p-vec3(240,0,-84);NEAR(e-vec3(0,46,0),88.){float a1=arch(e.xy-vec2(0,34),34.,10.);A(max(abs(a1-6.)-6.5-2.*sin(atan(e.y-34.,e.x)*3.),max(abs(e.z)-9.,-e.y-10.))*.8,BONE,.02+.16*(fbm(e*.06)-.5),.08);for(float i=0.;i<11.;i++){float t=i/10.,g=-.2+t*3.54;vec2 c=vec2(cos(g)*34.,34.+max(0.,sin(g))*44.-max(0.,-sin(g))*50.);vec2 n=normalize(vec2(0,38.)-c);A(rbox(e-vec3(c+n*3.,5.),vec3(4.8,4.8,4.4),2.8),TOOTHY,.12+.06*sin(i*3.),.2);}for(float i=-1.;i<2.;i+=2.){A(rbox(e-vec3(i*42.,2,2),vec3(12,6,13),3.),STONE,.05);lampp(e-vec3(i*42.,15,10));}}
  vec3 f=p-vec3(326,2,-96);NEAR(f-vec3(0,58,0),96.){church(f,12.,27.,36.,28.);}
  vec3 h=p-vec3(-322,2,-96);NEAR(h-vec3(0,58,0),92.){for(float i=0.;i<4.;i++){float r=40.-i*3.;vec3 q=h-vec3(i*7.-10.,30,14.-i*15.);A(max(abs(arch(q.xy,r,20.))-3.2+q.y*.02,max(abs(q.z)-3.4,-q.y-40.))*.8,BONE,.08-.06*i+.06*sin(q.y*.3),.12);}for(float i=0.;i<3.;i++)crys(h-vec3(-16.+i*17.,0,-6.),26.+8.*sin(i*3.),.1*(i-1.),.3);}
  // small stalagmites, about their business
  for(float i=0.;i<9.;i++){float x=-286.+i*71.+14.*h11(i),z=-40.-12.*h11(i+3.);if(x>28.&&x<122.)continue;A(cone(p,vec3(x,-4,z),vec3(x+2.,9.+12.*h11(i+7.),z),6.5,1.6),STONE,.1+.08*sin(p.y*1.4));}
}
#endif
#ifdef FAR
void model(vec3 p){ // the cave goes on. Aisles of ribs, one behind another, pillars where the ceiling came down to see, and a light at the end that nobody has walked to
  for(float k=0.;k<3.;k++){float z=-30.-k*46.,W=66.+k*22.;float c=floor((p.x+k*41.)/W),x=(p.x+k*41.)-(c+.5)*W;float y=-6.+k*10.+5.*sin(p.x*.02+k*2.);A(max(p.y-y-9.*exp(-x*x*.004)*h11(c+k),abs(p.z-z)-20.)*.6,STONE,-.1-.05*k+.14*(fbm(vec3(p.xy*.05,k))-.5));
    float H=66.+k*24.+16.*h11(c+k*7.);float a=arch(vec2(x,p.y-H*.5),W*.42,W*.34);float th=2.6+1.5*smoothstep(.4*H,0.,p.y);if(h11(c*3.+k)>.16)A(max(abs(a)-th,max(abs(p.z-z)-5.,-p.y-30.))*.7,BONE,-.1-.1*k+.06*sin(p.y*.35),.16-.04*k);
    // the spine it all hangs from
    float sy=H*.5+W*.62+4.;vec3 v=vec3(p.x+k*41.,p.y-sy-5.*sin(p.x*.02+k),p.z-z);float vx=mod(v.x,11.)-5.5;A(max(length(v.yz)-4.6-1.3*pow(abs(vx)/5.,2.),abs(vx)-4.4)*.7,BONE,-.12-.1*k,.12-.03*k);A(max(cone(vec3(vx,v.yz),vec3(0,2,0),vec3(-2.4,8.,0),2.2,1.3),-1e3)*.8,BONE,-.08-.1*k,.1);}
  float g0=floor(p.x/64.);for(float i=-1.;i<2.;i++){float k=g0+i,h=h11(k+3.);if(h<.3)continue;float X=(k+.5)*64.+22.*(h-.5);vec3 q=p-vec3(X,0,-66.-20.*h);float yy=(q.y-70.)/90.;A(max(length(q.xz)-4.-7.*yy*yy*(1.+.4*h)-.9*sin(q.y*.5+h*9.),q.y-260.)*.6,STONE,.02+.1*sin(q.y*.5+h*9.));}
  for(float i=0.;i<6.;i++){vec3 q=p-vec3(-262.+i*103.,2.+6.*sin(i*3.),-34.);if(length(q)<46.)crys(q,24.+12.*h11(i),.3*(h11(i+4.)-.5),.42);else A(length(q)-38.,GLASS);}
}
#endif
#ifdef CEIL
void model(vec3 p){ // the roof: a vault of ribs, stone that has been dripping since before there was anybody to complain, and who sleeps up there
  float x=mod(p.x+95.,190.)-95.,c=floor((p.x+95.)/190.);float y=26.-12.*n3(vec3(p.x*.03,p.z*.04,1.))-9.*n3(vec3(p.x*.09,p.z*.09,4.));A(max(-(p.y-y),abs(p.z)-52.)*.6,STONE,-.14+.18*(fbm(p*.05)-.5));
  {float u=95.-abs(x),v=clamp((p.y+50.)/78.,0.,1.);for(float i=0.;i<3.;i++){float f=(i<1.?86.:i<2.?52.:20.)*v*v+2.;A(max(abs(u-f)-2.8+v*.4,max(abs(p.z-30.+i*14.)-4.,-p.y-50.))*.55,BONE,.02-.09*i+.07*sin(p.y*.5+i),.12-.03*i);}vec3 q=vec3(u,p.y+52.,p.z-18.);A(cone(q,vec3(0,8,0),vec3(0,-4,0),7.,4.6),BONE,.05+.12*sin(atan(q.z,q.x)*8.),.12);A(sph(q-vec3(0,-10,0),3.6),BONE,.2,.14);A(torY(q-vec3(0,2,0),6.4,1.6),BONE,.2,.14);}
  for(float i=0.;i<9.;i++){float X=-86.+i*21.5+7.*h11(i+c),z=26.*(h11(i+5.+c)-.4),L=16.+44.*pow(h11(i+9.+c*3.),2.);vec3 q=vec3(x-X,p.y,p.z-z);A(cone(q,vec3(0,24,0),vec3(1.5*sin(i),-L,0),8.,.9)*.8,mod(i,4.)<1.?GLASS:STONE,.02+.1*sin(q.y*.9+i),mod(i,4.)<1.?.2:0.);}
  // whoever's asleep: a row of small ones, one the wrong way up, and one reading
  for(float i=0.;i<5.;i++){if(mod(c+i,4.)==3.)continue;vec3 q=vec3(x+42.-i*17.,p.y-6.+3.*sin(i*2.),p.z-34.);if(i==2.)q.y=-q.y-19.;if(length(q-vec3(0,-10,0))<22.)bat0(q,.94-.1*mod(i,3.),i*1.7);else A(length(q-vec3(0,-10,0))-15.,INK);}
  if(abs(c)<.5)lampp(vec3(p.x-70.,p.y+34.,p.z-26.));A(max(length(vec2(p.x-70.,p.z-26.))-.6,max(p.y-20.,-p.y-27.)),ROPE);
}
#endif
#ifdef FORE
void model(vec3 p){ // soft shapes close to the lens: what's come up from the floor, a rib at each side, and crystal
  p.y-=48.;
  for(float i=-1.;i<2.;i+=2.){vec3 q=p-vec3(i*262.,-70.,0);for(float j=0.;j<3.;j++){vec3 t=q-vec3(i*(30.-j*46.),0,-10.+j*6.);float H=112.-j*34.;float u=clamp((t.y+20.)/H,0.,1.);A((length(vec2(t.x+i*34.*u*u*(1.-.2*j),t.z))-9.*(1.-.86*u)+j)*.7+max(0.,t.y+20.-H)*.6,BONE,-.08+.06*sin(t.y*.24),.06);}crys(q-vec3(-i*10.,-8.,8.),44.,-i*.16,.3);}
  float c=floor(p.x/26.);for(float i=-1.;i<2.;i++){float k=c+i,X=(k+.5)*26.+9.*(h11(k)-.5),h=h11(k+7.);float up=smoothstep(110.,300.,abs(X))*26.;vec3 q=p-vec3(X,-88.+up,6.*sin(k));A(cone(q,vec3(0,-10,0),vec3((h-.5)*5.,14.+34.*h*h,0),9.,1.8)*.8,STONE,-.18+.06*sin(q.y*.7));}
  float y=-80.+smoothstep(110.,300.,abs(p.x))*26.+3.*sin(p.x*.04);A(max(p.y-y,abs(p.z)-16.)*.7,STONE,-.16);
}
#endif
#ifdef GARLAND
// films pegged out to dry, on a line from arch to arch, a different tooth on each, with a lantern here and there to see them by. P[0] is the draft
void model(vec3 p){float x=p.x/92.,sag=-16.*(1.-x*x);if(abs(p.y-sag+8.)>26.){A(abs(p.y-sag+8.)-22.,ROPE);return;}A(max(length(vec2(p.y-sag,p.z))-.8,abs(p.x)-92.),ROPE,.1);float c=floor(p.x/18.4),l=p.x-(c+.5)*18.4,k=mod(c+40.,4.);float X=(c+.5)*18.4;if(abs(X)<90.){float y0=-16.*(1.-pow(X/92.,2.));vec3 f=vec3(l,p.y-y0,p.z);f.yz=rot(.24*sin(P[0]+c*1.3))*f.yz;f.xy=rot(.07*sin(P[0]+c))*f.xy;
    if(k==1.){vec3 q=f-vec3(0,-10,0);A(ell(q,vec3(4.4,5.6,4.4)),AMBERG,.25,1.);for(float i=0.;i<4.;i++)A(cap(q,vec3(4.*cos(i*1.57+.7),-5,4.*sin(i*1.57+.7)),vec3(4.*cos(i*1.57+.7),5,4.*sin(i*1.57+.7)),.6),WOODD);A(cylY(q-vec3(0,5.8,0),4.,.8),WOODD,.1);A(cylY(q-vec3(0,-5.8,0),4.,.8),WOODD);}
    else{vec3 q=f-vec3(0,-10.4,0);float d=rbox(q,vec3(6.4,8.2,.9),.8);vec2 u=q.xy;if(k==2.)u.y=-u.y;if(k==3.)u.x=u.x*1.7;float m=molarS(u*1.25);bool in1=max(abs(q.x)-5.4,abs(q.y)-7.2)<0.;A(d,in1?m<0.?GLASS:INK:PAPER,in1?m<0.?(m>-1.?.4:.14):.05:0.,in1&&m<0.?.7:0.);A(rbox(f-vec3(-3.6,-.8,.8),vec3(.9,2.6,1.2),.4),WOOD,.2);A(rbox(f-vec3(3.6,-.8,.8),vec3(.9,2.6,1.2),.4),WOOD,.2);}}}
#endif
#ifdef MAP
// the caverns, cut open: one bone arch at the top the size of a town, and all the way down under it aisles of ribs, and at the bottom a lake with a light in it
void model(vec3 p){p/=.84;float Y=-p.y;float sx=22.*sin(Y*.024+.9)*smoothstep(-10.,40.,Y);float hol=abs(p.x-sx)-17.-3.*sin(Y*.1);for(float i=0.;i<9.;i++){float s=mod(i,2.)*2.-1.,y=-34.-i*29.;hol=smin(hol,ell(vec3(p.x-s*32.,p.y-y-8.,0),vec3(40.,15.,30.)),12.);}hol=smin(hol,ell(vec3(p.x,p.y+272.,0.),vec3(76.,27.,30.)),12.);hol+=5.*(n3(vec3(p.xy*.07,1.))-.5);
  float top=p.y-4.*sin(p.x*.04+1.)-2.;float rk=smax(max(top,p.z-14.),-hol,6.);float bed=p.y+p.x*.09+9.*n3(vec3(p.xy*.02,3.));float ly=fract(bed/15.);bool thr=ly<.07&&Y>12.&&p.z>10.&&n3(vec3(p.xy*.04,6.))>.42;
  A(rk*.7,thr?GLASS:Y>7.+5.*n3(vec3(p.x*.1,1,1))?GUMD:STONE,thr?-.14:(floor(mod(bed/15.,3.))-1.)*.06+.02+.16*(fbm(vec3(p.xy*.08,2.))-.5)-Y*.0004,thr?.2:0.);
  A((p.z+15.-3.*n3(vec3(p.xy*.06,2.)))*.8,GUMD,-.34+.14*(fbm(vec3(p.xy*.05,1.))-.5));
  // ribs up the back wall, floor after floor of them
  for(float i=0.;i<9.;i++){float s=mod(i,2.)*2.-1.,y=-34.-i*29.;vec3 q=p-vec3(s*34.,y,-8.);for(float j=0.;j<3.;j++)A(max(abs(arch(vec2(q.x-(j-1.)*17.,q.y-6.),7.4,6.))-1.2,max(abs(q.z)-2.4,-q.y-1.))*.8,BONE,-.12+.05*j,.14);}
  // floors to walk down on, left and right by turns, a lamp on every other, and who's asleep under them
  for(float i=0.;i<9.;i++){float s=mod(i,2.)*2.-1.,y=-34.-i*29.;vec3 q=p-vec3(s*46.,y,2.);if(length(q)>58.){A(length(q)-50.,STONE);continue;}float l=ell(q-vec3(s*6.,-3.,0),vec3(42.+4.*h11(i),8.,14.));l=max(l,q.y+1.);A(l*.7,STONE,.12+.14*(n3(q*.2)-.5)-.12*step(.44,abs(fract(q.x/12.)-.5)));for(float j=0.;j<5.;j++)A(cone(q,vec3(-24.+j*12.+s*4.,-6,6.),vec3(-24.+j*12.+s*4.,-11.-8.*h11(j+i),6.),3.4,.6),STONE,-.02);if(mod(i,3.)==1.)for(float j=0.;j<3.;j++)bat0(q-vec3(-12.+j*8.,-7.,12.),.44,j);
    if(mod(i,2.)<1.||i==5.){vec3 w=q-vec3(-s*20.,8,4);A(cone(w,vec3(0,-9,0),vec3(0,-3,0),2.6,2.),CREAM,.1);A(ell(w,vec3(1.8,3.4,1.8)),AMBERG,.4,1.);}else crys(q-vec3(s*6.,-1.,2.),17.,s*.2,.5);}
  A(ell(p-vec3(0,-291,-6),vec3(60,15,12)),GLASS,-.02+.12*sin(p.x*.3+p.y),.3);{vec3 b=p-vec3(16,-277,6);A(max(ell(b,vec3(11,5,4)),b.y-1.),WOOD,.1);A(cap(b,vec3(8,0,0),vec3(10,10,0),.7),WOODD);A(sph(b-vec3(10,11,0),2.4),AMBERG,.4,1.);}
  // the top: the arch, the hut with the mast, and candles
  vec3 a=p-vec3(-20,0,-2);for(float k=0.;k<3.;k++)A(max(abs(arch(a.xy-vec2(k*4.,12.),48.-k*5.,22.))-3.4+a.y*.015,max(abs(a.z+k*7.)-3.,-a.y-6.))*.8,BONE,.12-.1*k+.06*sin(a.y*.4),.16);
  vec3 h=p-vec3(-24,0,4);float t=rbox(h-vec3(0,9,0),vec3(12,9,8),4.);for(float i=-1.;i<2.;i+=2.)t=smin(t,ell(h-vec3(i*5.6,17.,0),vec3(6.2,4.8,7.)),3.);A(t,BONE,.16,.12);A(rbox(h-vec3(4.6,9,8),vec3(4,3.4,1.2),.6),AMBERG,.2,1.);A(rbox(h-vec3(-5,5,8),vec3(2.6,5,1.2),1.),CORAL);A(cone(h,vec3(2,18,0),vec3(2,38,0),1.2,.6),STEEL);A(sph(h-vec3(2,40,0),2.2),CORAL,.4,1.);
  vec3 b=p-vec3(76,0,0);A(max(max(arch(b.xy-vec2(0,18),14.,12.),abs(b.z)-9.),-b.y-4.),BONE,-.04,.06);A(max(abs(arch(b.xy-vec2(0,18),14.,12.)-.6)-1.4,max(abs(b.z-9.)-1.4,-b.y-4.)),BONE,.2,.16);spine(b-vec3(0,38,0),14.,3.6);A(max(max(arch(b.xy-vec2(0,6),4.,3.),-b.y),abs(b.z-9.)-1.2),TEAL);A(torZ(b-vec3(0,21,9.),4.6,.9),BONE,.2);A(cylZ(b-vec3(0,21,9),4.4,1.),AMBERG,.2,1.);
  crys(p-vec3(36,0,8),20.,.1,.5);crys(p-vec3(-92,0,4),17.,-.2,.5);
  R.x*=.84;}
#endif
