// The Night Fair: a boardwalk on a hill, with every light on and nobody there. Baked in GUM (what it stands on), RUG (every other stripe), BRICK (the fair a long way back) and GLASS (the sky's side of things):
// the place swaps those for its sore or its healed colors. The bulbs are AMBERG, and always lit
#define NEAR(q,r) if(length(q)>r){A(length(q)-r+7.,WOOD);}else
void bulb(vec3 p,float r){A(sph(p,r),AMBERG,.4,1.);}
float sdT(vec2 p,vec2 b){return max(abs(p.x)-b.x*(1.-clamp(p.y/b.y,0.,1.)),max(-p.y,p.y-b.y));}
void flagf(vec3 p,float m,float t){A(max(max(p.x-13.*(1.-abs(p.y)*.2),-p.x),max(abs(p.y)-5.+p.x*.3,abs(p.z-1.6*sin(p.x*.45+t))-.8))*.7,m,.06+.12*sin(p.x*.45+t));}
// a round tent. r: how wide, h: its wall, H: its point. m: every other stripe
void tent(vec3 p,float r,float h,float H,float m,float n){float a=atan(p.x,p.z),l=length(p.xz),u=clamp((p.y-h)/(H-h),0.,1.);float s=fract(a/6.2831853*n);float wl=max(l-r-.8*sin(a*n*2.),max(p.y-h,-p.y));A(wl*.8,s<.5?m:CREAM,-.06+.05*sin(a*n*2.)-smoothstep(h,h-16.,p.y)*.0);
  float rr=(r+6.)*pow(1.-u,1.35)+1.;float sag=1.6*abs(sin(a*n*.5));A(max(l-rr+sag*(1.-u),max(p.y-H,h-p.y))*.5,s<.5?m:CREAM,.08+.08*sin(a*n)-u*.06);float sc=abs(sin(a*n*.5))*5.;A(max(abs(l-r-5.4)-1.2,max(p.y-h-1.,h-4.-sc-p.y))*.6,s<.5?CREAM:m,.05);
  float b=mod(a,.5236)-.2618;if(cos(a)>-.2)bulb(vec3(sin(b)*l,p.y-h-1.4,l*cos(b)-r-7.),1.7);A(cylY(p-vec3(0,H+7.,0),.9,9.),WOODD);A(sph(p-vec3(0,H+17.,0),2.2),BRASS,.2);}
// a stall: a counter, two posts, a striped awning. w: half as wide
void stall(vec3 p,float w,float m){A(rbox(p-vec3(0,9.,6.),vec3(w,9.,6.),1.),WOOD,-.02+(abs(fract(p.x*.12)-.5)<.05?-.24:0.));A(rbox(p-vec3(0,18.6,7.),vec3(w+2.,1.4,8.),.6),WOOD,.18);A(rbox(p-vec3(0,28.,-9.),vec3(w,28.,1.4),.4),WOODD,.02+(abs(fract(p.x*.1)-.5)<.05?-.2:0.));for(float i=-1.;i<2.;i+=2.)A(cylY(p-vec3(i*(w-1.),30.,11.),1.4,28.),WOOD,.05);
  vec3 a=p-vec3(0,58.,2.);a.yz=rot(-.34)*a.yz;float s=fract(p.x/10.);A(rbox(a,vec3(w+4.,1.6,15.),.8),s<.5?m:CREAM,.08);float sc=length(vec2((fract(p.x/5.)-.5)*5.,min(0.,a.y+3.)));A(max(max(abs(a.z-14.6)-1.,abs(p.x)-w-4.),max(a.y,sc-2.8))*.8,s<.5?m:CREAM,.0);float bx=mod(p.x+3.,6.)-3.;if(abs(p.x)<w+2.)bulb(vec3(bx,a.y-2.4,a.z-15.),1.3);}
void bear(vec3 p,float s,float m){p/=s;float d=smin(ell(p-vec3(0,5.,0),vec3(5.4,6.,4.8)),sph(p-vec3(0,13.,.6),4.8),2.);for(float i=-1.;i<2.;i+=2.){d=min(d,sph(p-vec3(i*3.8,17.,0),1.9));d=min(d,ell(p-vec3(i*4.6,1.6,3.6),vec3(2.4,2.6,3.6)));d=min(d,ell(p-vec3(i*5.6,7.,2.),vec3(2.,3.6,2.4)));}A(d*s,m,.08);for(float i=-1.;i<2.;i+=2.)A(sph(p-vec3(i*1.9,14.,5.),.8)*s,INK,-.2);A(ell(p-vec3(0,11.8,5.),vec3(2.2,1.6,1.6))*s,CREAM,.1);A(sph(p-vec3(0,12.4,6.6),.7)*s,INK);}
// a horse on a pole, which has seen the back of the one in front for years
void horse(vec3 p,float s,float m){p/=s;A(cylY(p-vec3(0,10.,0),.7,24.)*s,BRASS,.12);float b=smin(ell(p,vec3(8.4,4.6,3.8)),cone(p,vec3(-6.,1.,0),vec3(-10.,9.,0),3.8,2.6),3.);b=smin(b,cone(p,vec3(-10.,9.6,0),vec3(-15.,7.,0),2.8,1.7),1.6);for(float i=-1.;i<2.;i+=2.){b=min(b,cone(p,vec3(-5.,-2.,i*2.),vec3(-10.-i,-6.,i*2.),1.8,1.1));b=min(b,cone(p,vec3(6.,-2.,i*2.),vec3(9.+i*2.,-8.,i*2.),1.9,1.1));}b=min(b,cone(p,vec3(-10.,12.,0),vec3(-9.4,14.6,0),1.1,.4));A(b*s,m,.12);A(cone(p,vec3(8.,2.,0),vec3(13.,-3.,0),2.,.8)*s,AMBERG,.0);A(ell(p-vec3(-7.4,8.4,0),vec3(1.8,5.4,2.4))*s,AMBERG,.0);A(max(ell(p-vec3(0,1.,0),vec3(5.,5.2,4.6)),-p.y-1.)*s,RUG,.16);A(sph(p-vec3(-12.6,9.8,2.),.7)*s,INK,-.2);}
#ifdef GROUND
// a chair out of a theater. k: 1 is the one that's always been kept
void seat0(vec3 q,float k){A(rbox(q-vec3(0,11.6,1.),vec3(8.4,2.6,7.4),2.2),RUG,.06);A(rbox(q-vec3(0,22.5,-6.6),vec3(8.8,10.5,2.6),2.4),RUG,.02+.12*sin(q.x*.7)*step(14.,q.y));A(max(abs(rbox(q-vec3(0,22.5,-7.4),vec3(9.6,11.4,2.8),3.))-1.,-(q.y-13.)),BRASS,.05);A(ell(q-vec3(0,34.4,-7.),vec3(4.6,2.6,2.)),BRASS,.16);for(float i=-1.;i<2.;i+=2.){A(rbox(q-vec3(i*9.6,8.8,0),vec3(1.4,8.8,6.6),1.),WOODD,.12);A(rbox(q-vec3(i*9.6,18.2,.6),vec3(2.2,1.4,7.6),1.1),WOOD,.16);}
  if(k>.5){float r=abs(q.y-21.-q.x*.42)-1.9;A(max(max(r,abs(q.x)-10.6),abs(q.z+3.2)-.9),CORAL,.2);for(float i=-1.;i<2.;i+=2.)A(ell(q-vec3(3.+i*3.6,22.6+i*1.4,-1.8),vec3(4.,2.6,1.4)),CORAL,.24);A(rbox(q-vec3(-2.4,15.6,2.2),vec3(5.4,3.4,.7),.3),PAPER,abs(q.y-15.6)<1.1&&abs(q.x+2.4)<3.8&&mod(q.x+30.,2.)<1.4?-.6:.16);}}
void model(vec3 p){
  // planks, and the front of the stand: a row of bulbs, and under them a striped skirt all the way down
  float front=p.z-61.;float d=max(max(p.y,-p.y-6.),max(front,-p.z-34.));A(d,WOOD,.0+.1*(fbm(vec3(p.x*.4,p.z*.04,2.))-.5)-(abs(fract(p.x/11.)-.5)>.45?.24:0.)-(abs(fract(p.z/47.+.37*floor(p.x/11.))-.5)>.488?.2:0.)+(h11(floor(p.x/11.))-.5)*.08);
  // where everybody's feet went: sawdust, worn to a path
  float sd=abs(p.z-16.-4.*sin(p.x*.02))-21.-4.*n3(vec3(p.x*.06,p.z*.06,3.));A(max(p.y-.7-.5*n3(p*.3),max(sd,abs(p.y)-2.))*.7,GUM,.06+.16*(fbm(vec3(p.xz*.12,4.))-.5)+(h21(floor(p.xz))>.93?.24:0.));
  A(rbox(vec3(0,p.y+4.4,front),vec3(9.,3.6,2.),.8),BRASS,-.1);float bx=mod(p.x,13.)-6.5;A(sph(vec3(bx,p.y+4.4,front-2.8),2.),AMBERG,.4,1.);
  if(p.y<-5.){float x=p.x,s=fract(x/46.);float fo=sin(x*.273)*1.8+1.2*sin(x*.546+1.);float dr=front+4.-fo;float m=s<.5?RUG:CREAM;A(max(dr,p.y+7.)*.7,m,-.02+.1*fo*.5-smoothstep(-40.,-120.,p.y)*.34);float sc=abs(sin(x*.1366))*9.;A(max(max(front-1.4-fo*.4,p.y+7.),-(p.y+19.+sc))*.7,s<.5?CREAM:RUG,.1+.05*fo);A(max(max(abs(front-1.6-fo*.4)-1.,abs(p.y+19.6+sc)-1.3),-1e3)*.6,BRASS,.12);
    // somebody small has cut a door in it, and hung a lamp
    vec3 q=vec3(p.x+44.,p.y+44.,front+1.);NEAR(q,30.){float a=max(length(vec2(q.x,max(q.y,0.)))-10.,-q.y-14.);A(max(a,abs(q.z)-3.4),INK,-.1);A(max(abs(a)-1.4,abs(q.z-1.)-3.),WOOD,.12);A(max(max(a+1.,q.x+1.+.4*q.y*0.),abs(q.z-3.8)-.8),TEAL,.05);bulb(q-vec3(4.,3.,2.),2.2);A(rbox(q-vec3(3.,-10.,1.),vec3(4.,3.,2.),.8),CORAL,.0);}}
  if(p.z<3.&&p.y>-3.){
    // a rail at the back, with a bulb on every post
    float x=mod(p.x,34.)-17.;A(max(length(vec2(x,p.z+30.))-1.3,abs(p.y-9.)-9.),WOOD,.05);A(sph(vec3(x,p.y-20.6,p.z+30.),2.5),AMBERG,.3,.9);A(max(length(vec2(p.y-15.+1.6*cos(x*.185),p.z+30.))-1.1,abs(p.x)-400.),ROPE,.1+.2*sin(p.x*1.6));
    // the front row
    vec3 s=p-vec3(-10,0,-16);NEAR(s-vec3(0,18,0),44.){for(float i=-1.;i<2.;i++)seat0(s-vec3(i*21.,0,0),i==0.?1.:0.);}
    // which way. All of them say the same thing, near enough
    vec3 q=p-vec3(-101,0,-20);NEAR(q-vec3(0,26,0),44.){A(cap(q,vec3(0,-1,0),vec3(0,50,0),2.),WOODD,.08);bulb(q-vec3(0,54.,0),3.);for(float i=0.;i<3.;i++){float sg=i==1.?-1.:1.;vec3 b=q-vec3(sg*6.,44.-i*11.5,2.6);b.xy=rot(sg*(.06-.05*i))*b.xy;float X=b.x*sg;float ar=max(abs(b.y)-4.6-max(0.,1.-abs(X-13.))*0.,max(-X-15.,X-19.+abs(b.y)*1.1));A(max(ar,abs(b.z)-1.2)*.9,i<1.?CORAL:i<2.?TEAL:AMBERG,.02);if(abs(b.y)<1.3&&X>-12.&&X<12.&&mod(X+40.,3.4)<2.4)A(max(ar+1.,abs(b.z-1.)-.6),i>1.5?WOODD:WHITE,i>1.5?.3:.2);}}
    // a barrel of candy. Take one. Take two
    vec3 c=p-vec3(122,0,-14);NEAR(c-vec3(0,16,0),36.){float a=atan(c.z,c.x),r=15.+2.2*cos((c.y-11.)*.13);A(max(length(c.xz)-r-.4*abs(sin(a*9.)),abs(c.y-11.)-11.)*.85,WOOD,.04+.1*sin(a*9.));for(float i=-1.;i<2.;i+=2.)A(max(abs(length(c.xz)-r-.3)-1.,abs(c.y-11.-i*6.4)-1.3),BRASS,.05);for(float i=0.;i<17.;i++){float g=i*2.4,rr=12.*sqrt(h11(i));vec3 w=c-vec3(cos(g)*rr,23.+3.*(1.-rr/12.)+2.*h11(i+5.),sin(g)*rr);float m=mod(i,5.);A(ell(w,vec3(3.4,2.7,3.)),m<1.?CORAL:m<2.?TEAL:m<3.?AMBERG:m<4.?PINK:LILAC,.14+(abs(fract((w.x+w.y)*.24)-.5)<.12?.3:0.));}A(rbox(c-vec3(-1.,11.,17.4),vec3(8.4,4.4,.8),.4),PAPER,abs(c.y-11.)<1.4&&abs(c.x+1.)<6.&&mod(c.x+40.,3.)<2.?-.55:.14);}
    // balloons, tied to the rail until somebody comes for them
    vec3 b=p-vec3(196,0,-26);NEAR(b-vec3(0,46,0),50.){for(float i=0.;i<5.;i++){vec3 u=vec3(-13.+i*6.6,62.+9.*sin(i*2.1),3.*sin(i*3.));A(cap(b,vec3(0,17,0),u,.5),ROPE);A(ell(b-u-vec3(0,8,0),vec3(7.,8.6,7.)),i<1.?CORAL:i<2.?TEAL:i<3.?AMBERG:i<4.?LILAC:PINK,.14);}}
    vec3 e=p-vec3(-208,0,-14);NEAR(e-vec3(0,16,0),40.){A(rbox(e-vec3(0,11.,0),vec3(13.,9.,8.),1.),RUG,.0+(fract(e.x*.12)<.5?0.:.3));A(rbox(e-vec3(0,31.,-1.),vec3(11.,11.,7.),1.),GLASS,.24,.1);for(float i=0.;i<14.;i++)A(sph(e-vec3(-8.+mod(i*5.3,16.),23.+7.*h11(i),6.+2.*h11(i+3.)),2.8),CREAM,.12+.2*(h11(i+7.)-.5));A(rbox(e-vec3(0,44.,0),vec3(14.,2.4,9.),1.),RUG,.1);for(float i=-1.;i<2.;i+=2.){A(cylZ(e-vec3(i*9.,4.4,9.),5.,1.),BRASS,.05);}}
  }
  // what gets dropped
  for(float i=0.;i<18.;i++){vec3 q=p-vec3(-330.+i*39.+18.*h11(i),1.4,34.+22.*h11(i+6.));q.xz=rot(i*1.7)*q.xz;float m=mod(i,3.);if(m<1.)A(rbox(q,vec3(4.,.4,2.2),.2),PAPER,.1);else if(m<2.){A(ell(q,vec3(2.4,1.8,1.8)),i<9.?CORAL:TEAL,.14);A(cone(q,vec3(-2,0,0),vec3(-5,.4,0),.5,1.8),CREAM,.1);}else A(sph(q,1.8),CREAM,.2);}
}
#endif
#ifdef VILLAGE
void model(vec3 p){
  float y=2.+smoothstep(-60.,-140.,p.z)*12.+1.4*sin(p.x*.03);A(max(max(p.y-y,p.z+24.),-p.z-150.)*.8,GUM,-.06+.18*(fbm(vec3(p.xz*.08,1.))-.5));
  // the big tent, with the show on, for rows and rows of nobody
  vec3 a=p-vec3(8,4,-104);NEAR(a-vec3(0,62,0),108.){tent(a,60.,46.,120.,RUG,18.);flagf(a-vec3(1.,132.,0),CORAL,0.);float dr=max(abs(a.x+a.y*.0)-15.+pow(max(0.,a.y-10.)/26.,2.)*11.,max(a.y-36.,-a.y));A(max(dr,abs(a.z-58.)-7.),INK,.0);A(max(dr+3.,abs(a.z-62.)-4.),AMBERG,-.2+.3*smoothstep(30.,4.,a.y),.6);for(float i=-1.;i<2.;i+=2.)A(max(max(abs(a.x*i-16.+a.y*.24)-4.4,abs(a.z-66.)-1.6-.6*sin(a.x*1.4)),max(a.y-37.,-a.y))*.7,RUG,.16+.14*sin(a.x*1.4));}
  // the carousel, going round the wrong way
  vec3 c=p-vec3(-82,3,-64);NEAR(c-vec3(0,44,0),66.){A(cylY(c-vec3(0,3.,0),33.,3.),RUG,.05+(fract(atan(c.x,c.z)*2.546)<.5?.22:0.));A(cylY(c-vec3(0,6.6,0),34.,.9),BRASS,.1);A(cylY(c-vec3(0,30.,0),8.,24.),GLASS,.12+.16*sin(atan(c.x,c.z)*8.),.12);for(float i=0.;i<5.;i++){float g=-1.2+i*.62;vec3 h=c-vec3(sin(g)*25.,24.+5.*sin(i*2.4),cos(g)*25.);h.xz=rot(-g)*h.xz;horse(h,.92,i==2.?PINK:mod(i,2.)<1.?CREAM:WHITE);}
    float g=atan(c.x,c.z),l=length(c.xz),u=clamp((c.y-52.)/28.,0.,1.);A(max(l-37.*(1.-u*.94),max(c.y-80.,52.-c.y))*.62,fract(g*2.228)<.5?RUG:CREAM,.08);A(max(l-38.,abs(c.y-50.)-3.6),BRASS,.0+(abs(fract(g*3.5)-.5)<.2?.2:0.));float b=mod(g,.349)-.1745;if(cos(g)>-.1)bulb(vec3(sin(b)*l,c.y-49.8,cos(b)*l-39.4),1.8);A(sph(c-vec3(0,82.,0),3.4),BRASS,.2);}
  // cans, in a stack. Three throws
  vec3 s=p-vec3(-140,2,-58);NEAR(s-vec3(0,34,0),52.){stall(s,22.,TEAL);for(float i=0.;i<6.;i++){vec2 k=i<3.?vec2(-7.+i*7.,0.):i<5.?vec2(-3.5+(i-3.)*7.,8.):vec2(0,16.);A(cylY(s-vec3(k.x-1.,23.6+k.y,2.),3.1,3.6),i==2.||i==3.?CORAL:STEEL,.12);}bear(s-vec3(13.,38.,-5.),.8,WOOD);bear(s-vec3(-13.,38.,-5.),.7,LILAC);A(rbox(s-vec3(0,37.,-6.6),vec3(18.,1.,3.),.4),WOOD,.1);}
  // the organ. It's playing itself, and it's got the paper in the wrong way round
  vec3 o=p-vec3(72,2,-60);NEAR(o-vec3(0,34,0),54.){A(rbox(o-vec3(0,12.,0),vec3(23.,12.,11.),1.6),TEAL,-.02);A(rbox(o-vec3(0,25.,0),vec3(25.,2.,13.),1.),BRASS,.05);for(float i=0.;i<9.;i++){float X=-18.+i*4.5,h=11.+8.*abs(cos((i-4.)*.42));A(cylY(o-vec3(X,26.+h,1.),1.9,h),BRASS,.12);A(max(cylY(o-vec3(X,30.,2.4),1.3,1.2),-1e3),INK);}for(float i=-1.;i<2.;i+=2.){A(cone(o,vec3(i*25.,8,2),vec3(i*22.,50,2),4.,2.4),RUG,.08);A(sph(o-vec3(i*22.,54.,2.),3.2),BRASS,.2);}A(max(abs(length(o.xy-vec2(0,40.))-26.)-2.2,max(14.-(o.y-34.),abs(o.z)-5.)),RUG,.14);
    A(rbox(o-vec3(0,14.,12.),vec3(11.,6.,1.),.5),PAPER,abs(fract(o.y*.4)-.5)<.2&&h21(floor(o.xy*vec2(.5,.4)))>.5?-.5:.1);A(cylZ(o-vec3(17.,13.,12.),4.4,1.2),BRASS,.1);A(cap(o,vec3(17,13,13),vec3(21,17,15),1.),WOODD);vec3 d=o-vec3(-17.,15.,11.);A(cylZ(d,5.,2.),CREAM,.12);A(max(abs(length(d.xy)-5.)-.9,abs(d.z)-2.6),RUG,.1);}
  // a poster, over another poster
  vec3 b=p-vec3(38,2,-38);NEAR(b-vec3(0,18,0),34.){A(rbox(b-vec3(0,24.,0),vec3(13.,16.,1.4),.5),WOOD,.08);for(float i=-1.;i<2.;i+=2.)A(cap(b,vec3(i*10.,-2,-1),vec3(i*10.,12,-1),1.4),WOODD);A(rbox(b-vec3(1.6,23.,1.6),vec3(10.,13.4,.4),.2),PAPER,-.2);vec3 q=b-vec3(0,24.6,2.);q.xy=rot(.05)*q.xy;float m=AMBERG,v=-.05;vec2 u=q.xy;if(length(u-vec2(0,2.))<4.2){m=CREAM;v=.2;}if(max(abs(u.x)-3.2,abs(u.y-9.)-3.4)<0.||max(abs(u.x)-5.6,abs(u.y-5.8)-.7)<0.){m=INK;v=.1;}if(max(abs(u.x)-3.8+u.y*.3,abs(u.y+6.6)-4.6)<0.){m=RUG;v=.0;}A(rbox(q,vec3(9.6,12.6,.4),.2),m,v);}
  // more of it, going away on both sides
  vec3 r=p-vec3(140,2,-66);NEAR(r-vec3(0,34,0),54.){stall(r,26.,RUG);for(float i=0.;i<4.;i++){float X=-18.+i*12.;A(max(max(abs(r.x-X)-5.4,abs(r.y-33.)-13.),abs(r.z+4.-.9*sin(r.x*1.7))-1.)*.7,i==1.?CORAL:LILAC,.05+.18*sin(r.x*1.7));}A(cylX(r-vec3(0,47.,-3.),1.,24.),BRASS,.1);}
  vec3 e=p-vec3(236,5,-104);NEAR(e-vec3(0,44,0),74.){tent(e,36.,30.,78.,TEAL,12.);flagf(e-vec3(1.,90.,0),AMBERG,1.);}
  vec3 h=p-vec3(-232,4,-94);NEAR(h-vec3(0,60,0),88.){// the helter-skelter, and one mat at the bottom
    float l=length(h.xz),g=atan(h.x,h.z),r0=22.-h.y*.09;A(max(l-r0,abs(h.y-52.)-52.)*.85,fract(h.y*.05)<.5?CREAM:RUG,.0);float u=mod(h.y+g*4.2+3.,26.4)-13.2;A(max(max(abs(u)-1.,abs(l-r0-5.)-6.),abs(h.y-48.)-44.)*.6,BRASS,.0);A(max(max(abs(u-2.6)-2.4,abs(l-r0-11.)-1.),abs(h.y-48.)-44.)*.6,CORAL,.1);vec3 t=h-vec3(0,104.,0);A(max(length(t.xz)-24.+t.y*.8,max(t.y-29.,-t.y))*.7,fract(g*1.274)<.5?RUG:CREAM,.08);A(sph(t-vec3(0,31.,0),2.8),BRASS,.2);A(rbox(h-vec3(26,2,24),vec3(9.,1.2,5.),.6),TEAL,.1);}
  vec3 f=p-vec3(-322,3,-90);NEAR(f-vec3(0,44,0),74.){tent(f,38.,30.,80.,LILAC,12.);}
  vec3 k=p-vec3(322,3,-74);NEAR(k-vec3(0,34,0),54.){stall(k,24.,TEAL);bear(k-vec3(-9.,20.,3.),.9,PINK);bear(k-vec3(9.,20.,3.),.9,WOOD);}
}
#endif
#ifdef FAR
void model(vec3 p){ // the hill, and the fair going on over the top of it: tents, a coaster nobody's queuing for, and all those lights
  for(float k=0.;k<3.;k++){float z=-40.-k*44.;float y=-4.+k*13.+(8.+4.*k)*sin(p.x*(.017-k*.003)+k*2.4)+3.*sin(p.x*.05+k);A(max(p.y-y,abs(p.z-z)-18.)*.5,k<.5?GUM:BRICK,-.12-.06*k+.12*(fbm(vec3(p.xy*.05,k))-.5));
    float c=floor(p.x/(46.+k*10.)),x=p.x-(c+.5)*(46.+k*10.);float hh=h11(c+k*7.);float X=(c+.5)*(46.+k*10.);float Y=-4.+k*13.+(8.+4.*k)*sin(X*(.017-k*.003)+k*2.4)+3.*sin(X*.05+k);vec3 q=vec3(x,p.y-Y,p.z-z-10.);if(hh>.34){float r=13.+7.*hh,h=12.+6.*hh,H=30.+20.*hh;float l=length(q.xz),g=atan(q.x,q.z),u=clamp((q.y-h)/(H-h),0.,1.);A(max(l-r,abs(q.y)-h)*.8,fract(g*1.6)<.5?RUG:CREAM,-.26-.05*k);A(max(l-(r+3.)*pow(1.-u,1.3)-.6,max(q.y-H,h-q.y))*.5,fract(g*1.6)<.5?RUG:CREAM,-.2-.05*k);A(max(max(abs(q.x)-3.,abs(q.y-5.)-6.),abs(q.z-r)-1.5),AMBERG,.0,.7);float b=mod(g,.785)-.3927;bulb(vec3(sin(b)*l,q.y-h,cos(b)*l-r-3.),1.2);}}
  // the coaster: up, over, a loop, and up again
  float ty=58.+22.*sin(p.x*.031+.6)+12.*sin(p.x*.067+1.);float th=1.+.5;A((length(vec2((p.y-ty)*.72,p.z+92.))-1.8)*.7,GLASS,.12);A((length(vec2((p.y-ty+4.)*.72,p.z+92.))-1.)*.7,GLASS,-.1);{float x=mod(p.x,15.)-7.5;A(max(max(abs(x)-.9,abs(p.z+92.)-1.4),p.y-ty)*.8,GLASS,-.24);float zz=abs(fract((p.x+p.y)/15.)-.5)*15.;A(max(max(zz-.7,abs(p.z+92.)-1.),max(p.y-ty,-p.y))*.6,GLASS,-.3);if(mod(floor(p.x/15.)+50.,2.)<1.)bulb(vec3(x,p.y-ty-3.,p.z+90.),1.2);}
  {vec3 q=p-vec3(150,66.,-84.);A(max(abs(length(q.xy)-27.)-1.7,abs(q.z)-2.),GLASS,.14);A(max(abs(length(q.xy)-23.)-.8,abs(q.z)-1.4),GLASS,-.1);float a=atan(q.y,q.x),b=mod(a,.5236)-.2618,l=length(q.xy);bulb(vec3(cos(b)*l-30.,sin(b)*l,q.z),1.3);}
  {float X=196.,Y=58.+22.*sin(X*.031+.6)+12.*sin(X*.067+1.);for(float i=0.;i<3.;i++){float x=X+i*13.;vec3 q=p-vec3(x,63.+22.*sin(x*.031+.6)+12.*sin(x*.067+1.),-90.);A(rbox(q,vec3(5.4,3.8,4.),1.8),i<1.?CORAL:AMBERG,.0);}}
}
#endif
#ifdef WHEEL
// the big wheel, flat on: it's turned as it's drawn. Its seats are hung on afterwards (CAR), so that they stay the right way up
void model(vec3 p){float l=length(p.xy),a=atan(p.y,p.x);for(float i=-1.;i<2.;i+=2.){float z=abs(p.z-i*3.4);A(max(abs(l-59.)-1.5,z-1.2),STEEL,.05);A(max(abs(l-49.)-1.,z-1.),STEEL,-.05);float s=mod(a+.2618,.5236)-.2618;A(max(max(abs(sin(s)*l)-.9,l-59.),z-1.),i>0.?CORAL:STEEL,i>0.?.04:-.1);float c=mod(a,.2618)-.1309;A(max(max(abs(c*54.+(l-54.)*(mod(floor(a/.2618)+48.,2.)<1.?1.:-1.)*.7)-.6,abs(l-54.)-5.),z-.8),STEEL,.0);}
  float b=mod(a+.1309,.2618)-.1309;bulb(vec3(cos(b)*l-59.,sin(b)*l,p.z-5.4),1.7);bulb(vec3(cos(b)*l-30.,sin(b)*l,p.z-5.4),mod(floor((a+.1309)/.2618)+48.,2.)<1.?1.3:.01);A(cylZ(p,9.,6.4),BRASS,.05);A(cylZ(p,5.,8.),CORAL,.14);A(sph(p-vec3(0,0,8.),3.),AMBERG,.4,1.);}
#endif
#ifdef LEGS
void model(vec3 p){for(float i=-1.;i<2.;i+=2.){A(cone(p,vec3(0,0,-7.),vec3(i*35.,-94.,-10.),2.,3.),WOOD,.0);A(cap(p,vec3(i*13.,-35.,-9.),vec3(-i*24.,-64.,-10.),1.1),WOOD,-.1);}A(cap(p,vec3(-24,-64,-10),vec3(24,-64,-10),1.3),WOOD,-.05);A(rbox(p-vec3(0,-92.,-6.),vec3(42.,4.,8.),1.),RUG,.0+(fract(p.x*.08)<.5?0.:.24));}
#endif
#ifdef CAR
void model(vec3 p){float d=max(ell(p-vec3(0,-10.,0),vec3(8.,7.,6.)),p.y+9.);A(d,P[0]<.5?CORAL:P[0]<1.5?TEAL:AMBERG,.08);A(max(ell(p-vec3(0,-9.,0),vec3(8.8,1.8,6.6)),abs(p.y+9.)-1.4),CREAM,.1);for(float i=-1.;i<2.;i+=2.)A(cap(p,vec3(i*7.,-9.,0),vec3(i*1.4,-1.,0),.8),BRASS,.1);vec3 r=p-vec3(0,-1.6,0);A(max(ell(r,vec3(8.4,4.,6.4)),-r.y),CREAM,.05);A(sph(p-vec3(0,1.6,0),1.6),BRASS,.2);
  if(P[1]>.5){vec3 h=p-vec3(-.6,-6.4,1.);float w=P[1]>1.5?1.:0.;A(ell(h,vec3(3.4,3.2,3.)),P[0]<.5?PINK:GUM,.12);for(float i=-1.;i<2.;i+=2.)A(sph(h-vec3(i*1.2-.5,.4,2.8),.6),INK,-.2);A(cap(h,vec3(2.6,-1.4,1.),vec3(5.4,1.+w*3.,1.4),.9),P[0]<.5?PINK:GUM,.1);}}
#endif
#ifdef CEIL
void model(vec3 p){ // you're under one: a striped awning, its edge in scallops, a bulb on each, and somebody's lanterns
  float s=fract(p.x/70.);float sg=3.*sin(p.x*.0449);vec3 q=vec3(p.x,p.y-4.+sg,p.z);float rf=max(abs(q.y-30.-q.z*.22)-29.+q.z*.1,abs(q.z)-34.);A(rf*.8,s<.5?RUG:CREAM,-.1+.07*sin(p.x*.18)-smoothstep(0.,40.,q.y)*.12);float sc=abs(sin(p.x*.08976))*15.;A(max(max(abs(q.z-35.-1.4*sin(p.x*.27))-1.4,q.y-6.),-(q.y+8.+sc))*.6,s<.5?CREAM:RUG,.02+.08*sin(p.x*.27));A(max(abs(q.z-36.)-1.4,abs(q.y+8.6+sc)-1.4)*.5,BRASS,.12);float x=mod(p.x,35.)-17.5;A(sph(vec3(x,q.y+26.4,q.z-36.),3.),AMBERG,.4,1.);A(cylY(vec3(x,q.y+23.4,q.z-36.),1.6,1.2),BRASS);
  for(float i=0.;i<5.;i++){float X=-262.+i*131.;vec3 l=p-vec3(X,-40.-8.*sin(i*2.),4.);A(max(length(l.xz)-.6,abs(l.y-28.)-22.),ROPE);float a=atan(l.z,l.x);A(ell(l,vec3(9.,10.5,9.))-.6*abs(sin(a*5.)),mod(i,2.)<1.?AMBERG:CORAL,.14+.12*abs(sin(a*5.)),.6);A(cylY(l-vec3(0,9.6,0),4.,1.4),BRASS);A(cylY(l+vec3(0,9.6,0),4.,1.4),BRASS);for(float j=-1.;j<2.;j++)A(cap(l,vec3(j*2.,-10,0),vec3(j*2.6,-17.,0),.7),RUG,.1);}
}
#endif
#ifdef FORE
void model(vec3 p){ // where the line would go: posts, a velvet rope, and what somebody has left on top of one
  p.y-=30.;float x=mod(p.x+60.,120.)-60.,c=floor((p.x+60.)/120.);float dn=smoothstep(170.,0.,abs(p.x))*22.;vec3 q=vec3(x,p.y+dn,p.z);A(cone(q,vec3(0,-80,0),vec3(0,-14,0),4.6,3.4),BRASS,-.12);A(sph(q-vec3(0,-8.,0),6.4),BRASS,.02);A(cylY(q-vec3(0,-17.,0),6.,1.6),BRASS,-.04);float u=mod(p.x,120.)-60.;float ry=-20.-dn-24.*(1.-pow(u/60.,2.))*.8;A((length(vec2(p.y-ry,p.z))-4.2)*.6,RUG,-.08+.16*sin(p.x*.9+p.y));
  for(float i=-1.;i<2.;i+=2.){vec3 b=p-vec3(i*286.,-24.,-6.);A(rbox(b-vec3(0,-34.,0),vec3(26.,30.,16.),2.),fract(b.x/13.)<.5?RUG:CREAM,-.14);for(float j=0.;j<16.;j++)A(sph(b-vec3(-22.+mod(j*7.7,44.),-2.+6.*h11(j),-6.+14.*h11(j+3.)),6.),CREAM,-.04+.16*(h11(j+8.)-.5));}
}
#endif
#ifdef GARLAND
// flags, and a bulb between each two. P[0] is the breeze
void model(vec3 p){float x=p.x/92.,sag=-16.*(1.-x*x);if(abs(p.y-sag+6.)>22.){A(abs(p.y-sag+6.)-18.,ROPE);return;}A(max(length(vec2(p.y-sag,p.z))-.9,abs(p.x)-92.),ROPE,.1);float c=floor(p.x/14.),l=p.x-(c+.5)*14.,X=(c+.5)*14.;if(abs(X)<90.){float y0=-16.*(1.-pow(X/92.,2.));vec3 f=vec3(l,p.y-y0,p.z);f.yz=rot(.3*sin(P[0]+c*1.1))*f.yz;float k=mod(c+42.,4.);A(max(max(abs(f.x)-5.4*(1.+f.y/12.5),max(f.y,-f.y-12.5)),abs(f.z-.7*sin(f.x+P[0]))-.8)*.8,k<1.?CORAL:k<2.?CREAM:k<3.?TEAL:AMBERG,.08);}
  float e=floor(p.x/14.+.5),X2=e*14.;if(abs(X2)<88.){float y0=-16.*(1.-pow(X2/92.,2.));bulb(vec3(p.x-X2,p.y-y0+3.,p.z-.6),2.);A(cylY(vec3(p.x-X2,p.y-y0+1.,p.z-.6),1.1,1.),BRASS);}}
#endif
#ifdef MAP
// the fair, cut open: it's all built round one slide, which goes round and round, all the way down, to something soft and pink
void model(vec3 p){p/=.84;float Y=-p.y;float hol=abs(p.x)-54.-5.*sin(Y*.05);hol=smin(hol,ell(vec3(p.x,p.y+276.,0.),vec3(88.,30.,30.)),12.);for(float i=0.;i<8.;i++){float s=mod(i,2.)*2.-1.;hol=smin(hol,ell(vec3(p.x-s*62.,p.y+42.+i*30.,0),vec3(38.,15.,30.)),10.);}hol+=5.*(n3(vec3(p.xy*.07,1.))-.5);float top=p.y-3.*sin(p.x*.04+1.);float rk=smax(max(top,p.z-14.),-hol,8.);
  A(rk*.7,GUM,-.02+.18*(fbm(vec3(p.xy*.07,2.))-.5)+(sin(p.y*.2+2.*n3(vec3(p.xy*.03,3.)))>.5?.08:0.)-Y*.0004);A((p.z+16.-2.*n3(vec3(p.xy*.06,2.)))*.8,BRICK,-.36+.14*(fbm(vec3(p.xy*.05,1.))-.5));{vec2 b=vec2(mod(p.x,30.)-15.,mod(p.y+6.*sin(floor(p.x/30.)*2.),34.)-17.);A(sph(vec3(b,p.z+14.),1.5),AMBERG,.1,.7);}
  // the slide
  float l=length(p.xz-vec2(0,-2.)),g=atan(p.x,p.z+2.);if(Y<262.&&Y>-34.){A(max(l-8.,max(p.y-30.,-p.y-262.))*.8,fract(Y*.045)<.5?RUG:CREAM,.0);float u=mod(p.y+g*5.4,33.93)-16.96;float r1=l;A(max(max(abs(u)-1.4,r1-27.),max(p.y-22.,-p.y-262.))*.55,BRASS,-.02);A(max(max(abs(u-2.6)-3.,abs(r1-27.)-1.3),max(p.y-24.,-p.y-262.))*.55,CORAL,.12);A(max(max(abs(u-1.6)-.7,r1-26.),max(p.y-22.,-p.y-262.))*.55,AMBERG,.0);}
  // a stall or a tent on every ledge, left and right by turns
  for(float i=0.;i<8.;i++){float s=mod(i,2.)*2.-1.;vec3 q=p-vec3(s*66.,-54.-i*30.,0.);if(length(q)>46.){A(length(q)-38.,WOOD);continue;}A(rbox(q-vec3(-s*6.,0,0),vec3(33.,1.8,12.),.8),WOOD,.12);float m=mod(i,4.);if(mod(i,3.)<1.){vec3 k=(q-vec3(0,2,-2))/.36;stall(k,26.,m<2.?TEAL:LILAC);R.x*=1.;}else{float a=atan(q.x,q.z+2.),L=length(q.xz-vec2(0,-2)),h=q.y-2.;float v=clamp((h-7.)/13.,0.,1.);A(max(L-10.,abs(h-3.)-4.),fract(a*1.6)<.5?RUG:CREAM,-.04);A(max(L-12.5*pow(1.-v,1.3)-.5,max(h-20.,7.-h))*.55,fract(a*1.6)<.5?(m<2.?RUG:TEAL):CREAM,.1);A(max(max(abs(q.x)-2.6,abs(h-2.)-4.),abs(q.z-8.)-1.5),AMBERG,.2,.8);}bulb(q-vec3(-s*26.,7.,6.),2.6);A(cylY(q-vec3(-s*26.,3.,6.),.7,4.),WOODD);}
  // cotton candy, as far as anybody can tell
  for(float i=0.;i<9.;i++)A(ell(p-vec3(-64.+i*16.,-293.+4.*sin(i*2.),-4.+4.*sin(i)),vec3(17.,12.+3.*sin(i*3.),13.)),PINK,.06+.16*(fbm(p*.12)-.5));
  vec3 a=(p-vec3(0,0,-6))/.44;if(p.y>-6.){tent(a-vec3(-104,-2,0),58.,40.,104.,RUG,14.);tent(a-vec3(112,-2,0),50.,34.,88.,TEAL,12.);vec3 w=p-vec3(0,38,-4);A(max(length(w.xz)-15.+w.y*.8,max(w.y-18.,-w.y+4.))*.7,fract(atan(w.x,w.z)*1.274)<.5?RUG:CREAM,.1);bulb(w-vec3(0,21,0),3.);}
  R.x*=.6;}
#endif
