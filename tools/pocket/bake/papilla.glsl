// Papilla Meadows: pink hills in the open air, and mushrooms the size of houses because some of them are. Baked in TUFT (grass), GUM and GUMD (hill and bank), CORAL and GLASS (caps), CREAM (stalks): the place swaps those for its sore or its healed colors
#define NEAR(q,r) if(length(q)>r){A(length(q)-r+7.,GUM);}else
float papH(vec2 q){return 3.2*sin(q.x*.019+.6)+1.5*sin(q.x*.055+q.y*.06)+1.4*n3(vec3(q*.08,5.));}
void grass(vec3 p,float y,float den,float tall){vec2 c=floor(p.xz/5.);for(float i=-1.;i<2.;i++)for(float k=-1.;k<2.;k++){vec2 g=c+vec2(i,k);float s=h21(g+26.);if(s<den){vec2 o=(g+.5+.35*(vec2(h21(g+3.),h21(g+9.))-.5))*5.;float dr=smoothstep(.34,.62,n3(vec3(o*.04,3.)));if(dr<.1)continue;float hh=(3.+6.*h21(g+5.))*(.4+.7*dr)*tall;vec3 q=p-vec3(o.x,y,o.y);A(cone(q,vec3(0,-1,0),vec3((s/den-.5)*5.,hh,0),1.7,.5)*.8,TUFT,(q.y/hh-.5)*.34);if(h21(g+31.)<.08)A(sph(q-vec3((s/den-.5)*5.,hh+1.,0),1.7),FLOW,.1);}}}
// a mushroom, s big. k: 0 a round cap 1 a bell 2 a flat one like a table. m: its cap; its gills glow g
void shroom(vec3 p,float s,float k,float m,float g){vec3 q=p/s;if(length(q-vec3(0,12,0))>30.){A((length(q-vec3(0,12,0))-24.)*s,CREAM);return;}float H=k<.5?12.:k<1.5?17.:14.;vec3 t=vec3(1.4*sin(s*9.),H,0);A(cone(q,vec3(0,-3,0),t,k>.5&&k<1.5?2.4:3.8,k>.5&&k<1.5?1.4:2.4)*s,CREAM,-.04+.1*q.y/H);vec3 c=q-t;float an=atan(c.z,c.x),l=length(c.xz);
  if(k<.5){A(max(ell(c+vec3(0,1,0),vec3(11,9.5,11)),-(c.y+.6+.4*sin(an*9.)))*s*.9,m,.04);A(max(ell(c,vec3(10,2.4,10)),c.y)*s,CREAM,.1+.2*sin(an*20.),g);for(float i=0.;i<6.;i++){float a=i*1.21+s*3.,r=2.4+5.*h11(i+s);A(sph(c-vec3(cos(a)*r,-1.+9.4*sqrt(max(0.,1.-r*r/121.)),sin(a)*r),1.3+.9*h11(i+4.))*s,CREAM,.14);}}
  else if(k<1.5){float r=mix(1.5,8.4,pow(clamp((7.-c.y)/15.,0.,1.),.62));A(max(l-r-.5*abs(sin(an*8.))*smoothstep(4.,-8.,c.y),max(c.y-7.,-c.y-8.))*s*.7,m,.06+.12*sin(an*16.)+(c.y<-5.6?.2:0.));A(cylY(c-vec3(0,-7.4,0),6.6,.6)*s,CREAM,.3,g*1.3);A(sph(c-vec3(0,6.6,0),1.8)*s,m,.25);}
  else{A((max(abs(c.y-.02*l*l+1.)-1.6,l-13.-.8*sin(an*7.)))*s*.75,m,.06+.16*step(.5,fract(l*.22)));A(max(ell(c-vec3(0,-2.,0),vec3(11,3,11)),c.y+1.)*s,CREAM,.05+.2*sin(an*24.),g);}}
void lampp(vec3 p){A(ell(p,vec3(4.2,5.,4.2)),AMBERG,.32+.16*abs(sin(atan(p.z,p.x)*3.)),1.);A(cylY(p-vec3(0,4.8,0),2.4,1.),WOODD);A(cylY(p-vec3(0,-4.8,0),2.4,.8),WOODD);}
void panep(vec3 p,float r,float on){float l=length(p.xy);if(l>r+12.||abs(p.z)>12.){A(length(vec3(max(abs(p.xy)-r-6.,0.),max(abs(p.z)-6.,0.)))+1.,WOOD);return;}A(max(l-r,abs(p.z)-1.),AMBERG,.12+.3*n3(vec3(p.xy*.3,4.)),on);A(torZ(p-vec3(0,0,.8),r+.9,1.7),WOOD,.1*sin(atan(p.y,p.x)*11.));A(max(l-r,min(abs(p.x),abs(p.y))-.6+max(0.,abs(p.z-1.)-1.)),WOOD);}
void doorp(vec3 p){float a=max(length(vec2(p.x,max(p.y-11.,0.)))-8.,-p.y);A(max(a,abs(p.z)-1.6),TEAL,mod(p.x+20.,4.)<.9?-.3:.04);A(max(abs(a)-1.7,abs(p.z-1.)-2.4),WOOD,.12);A(max(length(p.xy-vec2(0,12.5))-2.6,abs(p.z)-2.2),AMBERG,.3,1.);A(sph(p-vec3(5.,8.,2.4),1.4),BRASS,.2);A(rbox(p-vec3(0,-1.,7.),vec3(11,1.8,6.),.8),STONE,.06);}
// a mushroom somebody lives in: stalk w across, cap at h, r wide
void home(vec3 p,float s,float w,float h,float r,float m){float an=atan(p.z,p.x),l=length(p.xz),u=clamp(p.y/h,0.,1.);float st=l-w*(1.18-.5*u+.16*exp(-u*9.))-1.1*sin(an*13.+2.*sin(p.y*.05))*.6;st=max(st,max(p.y-h-6.,-p.y-14.));A(st*.8,CREAM,-.04+.1*sin(an*13.+2.*sin(p.y*.05))+.14*(fbm(p*.06+s)-.5)-smoothstep(24.,-6.,p.y)*.1-smoothstep(h*.6,h,p.y)*.12);
  vec3 sk=p-vec3(0,h*.72,0);float sl=length(sk.xz);A((max(abs(sk.y+(sl-w*.7)*.5+1.4*sin(an*9.))-1.4,sl-w*1.24))*.7,CREAM,.14);
  vec3 c=p-vec3(0,h,0);c.xy=rot(.05*sin(s*3.))*c.xy;l=length(c.xz);float rm=r+2.4*sin(an*5.+s);float cp=ell(c-vec3(0,-3.,0),vec3(rm,r*.72,rm*.86));float un=-(c.y+4.-l*l*.0026*(60./r));A(smax(cp,un,3.)*.8,m,.05+.12*(fbm(p*.045+s)-.5));A(max(cp+3.,un-3.4)*.8,CREAM,-.06+.26*sin(an*46.),.28);
  for(float i=0.;i<11.;i++){float a=.24+i*.33+(i>8.?2.:0.),f=.34+.52*fract(i*.62+s*.17);vec3 q=c-vec3(cos(a)*f*rm,-3.+r*.72*sqrt(max(0.,1.-f*f)),sin(a)*f*rm*.86);A(ell(q,vec3(6.4,4.2,6.4)*(.6+.8*h11(i+s))*r/52.),CREAM,.12);}}
void frog(vec3 p,float s,float t){float b=smin(ell(p-vec3(0,5,0),vec3(6.4,5.2,6.)),ell(p-vec3(0,9.4,1.6),vec3(5.6,3.8,5.)),2.);for(float i=-1.;i<2.;i+=2.){b=smin(b,sph(p-vec3(i*3.6,12.6,1.6),2.3),1.);b=smin(b,ell(p-vec3(i*6.,2.6,1.),vec3(3.4,2.8,5.)),1.);A(sph(p-vec3(i*3.6,13.,2.9),1.5),WHITE,.1);A(sph(p-vec3(i*3.6-.3,13.,4.),.8),INK);}A(b,LEAF,.1+(p.y<5.&&p.z>3.?.25:0.));A(ell(p-vec3(0,6.8,5.4),vec3(3.4,2.4+t,2.2)),CREAM,.05);}
#ifdef GROUND
void model(vec3 p){
  float y=papH(p.xz);float front=p.z-61.-4.*sin(p.x*.043+1.)-3.*n3(vec3(p.x*.09,p.y*.08,1.));float g=smax(p.y-y,front,9.);g=smax(g,-p.z-30.-5.*sin(p.x*.04),6.);float dp=y-p.y;float cut=smoothstep(7.,13.,dp);
  // the bank it stands on, and what holds it all together: one enormous thing, made of thread
  float ly=sin(p.y*.17+2.*n3(vec3(p.x*.02,p.y*.02,3.)));vec2 v=p.xy*.052+.5*vec2(n3(vec3(p.xy*.05,8.)),n3(vec3(p.xy*.05,18.)));vec2 vi=floor(v),vf=fract(v);float d1=9.,d2=9.;for(float i=-1.;i<2.;i++)for(float j=-1.;j<2.;j++){vec2 o=vec2(i,j);vec2 r=o+vec2(h21(vi+o),h21(vi+o+7.))-vf;float e=dot(r,r);if(e<d1){d2=d1;d1=e;}else if(e<d2)d2=e;}float th=sqrt(d2)-sqrt(d1);bool thr=cut>.5&&th<.045&&dp>13.&&n3(vec3(p.xy*.03,2.))>.47;
  A(g*.75,thr?GLASS:cut>.5?GUMD:GUM,thr?-.26:cut>.5?(ly>.4?.09:0.)+.18*(fbm(p*.12)-.5)-clamp((dp-34.)*.002,0.,.2):.2*(fbm(vec3(p.xz*.07,1.))-.5),thr?.2*smoothstep(80.,14.,dp):0.);
  if(p.y<y+13.&&p.y>y-8.&&front<3.&&p.z>-29.)grass(p,y,p.z>8.?.3:.46,p.z>8.?.6:.85);
  float drip=max(max(front-2.6-1.6*n3(vec3(p.x*.5,0,0)),-(front+7.)),-(p.y-y+7.+8.*n3(vec3(p.x*.2,2.,0.))+6.*h11(floor(p.x/3.4))));drip=max(drip,p.y-y-1.5);A(drip*.6,TUFT,.02+.24*(h11(floor(p.x/2.))-.5));
  // buried: bulbs, all asleep; a stone or two; a boot that was here first
  vec2 bc=vec2(floor(p.x/52.),floor(-p.y/30.));if(p.y<-18.){float s=h21(bc+4.);vec3 q=vec3(mod(p.x,52.)-26.-16.*(h21(bc+2.)-.5),mod(p.y,30.)-15.,front);if(s<.3){float bu=smin(ell(q,vec3(5.6,5.4,4.6)),cone(q,vec3(0,3,0),vec3(1,12,0),3.4,.7),3.);A(bu,LILAC,.06+.16*sin(atan(q.y+6.,q.x)*12.));for(float i=-1.;i<2.;i++)A(cone(q,vec3(i*2.,-4,0),vec3(i*5.,-11.-i*i*-3.,1.),.9,.4),ROPE);}else if(s<.46)A(rock(q,5.+3.*s,floor(s*90.)),STONE);else if(s<.52&&p.x>-250.&&p.y<-60.){A(rbox(q-vec3(0,4,0),vec3(4,6,3.6),1.6),WOODD,.15);A(rbox(q-vec3(4,-2,0),vec3(8,3,3.6),1.8),WOODD,.1);A(rbox(q-vec3(4,-5,0),vec3(8.4,1,3.8),.5),INK,.2);}}
  // somebody's front room, down a hole, with the light on and one slipper out
  vec3 b=vec3(p.x+34.,p.y+46.,front);NEAR(b,34.){float rm=ell(b,vec3(19.,12.5,14.));if(rm<2.&&b.z>-13.){R.x=max(R.x,-(rm));A(max(abs(rm)-.8,-1e3),GUMD,b.y<-6.?.2:.1);A(max(rm,abs(b.z+9.)-1.2),WOOD,.1+(mod(b.x+40.,7.)<1.?-.3:0.));}A(torZ(b-vec3(0,0,1.),14.,.1),GUMD);
    A(rbox(b-vec3(7,-6.6,-1),vec3(9,2.6,5),1.),WOOD,.05);A(rbox(b-vec3(8,-3.4,-1),vec3(8.6,2.,5.),1.6),TEAL,.05+(mod(b.x+40.,5.)<2.?.2:0.));A(ell(b-vec3(.4,-2.4,-1),vec3(3.4,2.4,4.)),WHITE);vec3 w=b-vec3(.8,.2,0);A(cone(w,vec3(-.4,.6,0),vec3(6,-1.4,0),2.9,2.6),PINK,.1);A(cap(w,vec3(-1.8,1.,2.4),vec3(-.6,1.,2.6),.5),INK);A(max(ell(w-vec3(-.6,2.6,0),vec3(3.,2.8,3.)),-(w.y-1.8)),CORAL,.1);
    A(sph(b-vec3(-10,4.6,-1),2.6),AMBERG,.4,1.);A(cap(b,vec3(-10,7,-1),vec3(-10,11,-1),.5),WOODD);A(rbox(b-vec3(-11,-6.6,-1),vec3(3.4,.8,3.4),.4),WOOD);A(cylY(b-vec3(-11,-4.4,-1),1.6,1.5),WHITE);A(ell(b-vec3(-4,-9.6,5),vec3(3.,1.4,2.)),CORAL,.1);}
  // two seats, on one bench: one the usual size, and one for somebody very small. The small one has a step up to it
  vec3 s=p-vec3(2.,papH(vec2(2.,-15.)),-15.);NEAR(s-vec3(0,12,0),40.){for(float i=0.;i<3.;i++){A(rbox(s-vec3(-6.,10.,i*3.2-2.4),vec3(13.,.9,1.3),.4),WOOD,.12-.08*i+.05*sin(s.x*.7+i*3.));A(rbox(s-vec3(-6.,15.5+i*3.7,-6.-i*.7),vec3(13.,1.4,.8),.4),WOOD,.1+.05*sin(s.x*.7+i));}for(float i=-1.;i<2.;i+=2.){A(cap(s,vec3(-6.+i*11.5,-2,2.4),vec3(-6.+i*11.5,9.4,2.4),1.3),WOODD,.1);A(cap(s,vec3(-6.+i*11.5,-2,-5.4),vec3(-6.+i*11.5,25,-8.),1.4),WOODD,.1);}
    vec3 k=s-vec3(14.6,0,0);A(rbox(k-vec3(0,14.,0),vec3(5.6,.8,4.),.4),WOOD,.2);for(float i=0.;i<2.;i++)A(rbox(k-vec3(0,17.6+i*2.8,-4.4),vec3(5.6,1.,.7),.4),WOOD,.16);for(float i=-1.;i<2.;i+=2.){A(cap(k,vec3(i*4.8,-2,3),vec3(i*4.8,13.6,3),1.),WOODD,.1);A(cap(k,vec3(i*4.8,-2,-4.),vec3(i*4.8,22.,-5.),1.),WOODD,.1);}A(rbox(k-vec3(0,6.4,6.),vec3(3.6,.7,2.),.3),WOOD,.1);A(rbox(k-vec3(0,14.8,0),vec3(4.8,.9,3.4),.8),CORAL,.1+(mod(k.x+k.z+30.,3.)<1.?.3:0.));}
  // a fence of toothpicks, for keeping out nobody in particular
  if(p.z<-14.&&p.z>-36.&&p.y>-6.&&p.y<30.&&abs(p.x-2.)>28.){float c=floor(p.x/15.),x=p.x-(c+.5)*15.;float ln=.16*(h11(c)-.5);vec3 f=vec3(x-ln*p.y,p.y-papH(vec2((c+.5)*15.,-25.)),p.z+25.);if(h11(c+40.)>.1)A(max(cone(f,vec3(0,-3,0),vec3(0,14.+3.*h11(c),0),1.5,1.4),-1e3),ROPE,.12);if(h11(c+40.)>.1)A(cone(f,vec3(0,13.+3.*h11(c),0),vec3(0,20.+3.*h11(c),0),1.5,.2),ROPE,.16);A(length(vec2(f.y-9.+1.4*cos(x*.42),f.z-1.6))-.7,CORAL,.05);}
  // small mushrooms, everywhere they're not wanted, and a few puffballs
  for(float i=0.;i<13.;i++){vec4 m=i<1.?vec4(-112,44,1.25,1):i<2.?vec4(-126,38,.8,1):i<3.?vec4(132,46,1.35,0):i<4.?vec4(150,38,.8,0):i<5.?vec4(-94,50,.62,1):i<6.?vec4(-196,44,1.5,2):i<7.?vec4(-262,46,1.2,1):i<8.?vec4(226,46,1.5,1):i<9.?vec4(244,38,.9,1):i<10.?vec4(300,46,1.3,2):i<11.?vec4(-318,42,1.2,0):i<12.?vec4(112,50,.6,0):vec4(346,48,1.4,1);shroom(p-vec3(m.x,papH(m.xy)-1.,m.y),m.z,m.w,m.w<.5?CORAL:m.w<1.5?GLASS:LILAC,.6);}
  for(float i=0.;i<7.;i++){float x=-230.+i*77.+18.*h11(i+2.),z=30.+16.*h11(i+5.);A(ell(p-vec3(x,papH(vec2(x,z))+3.4,z),vec3(5.,4.6,5.)*(.7+.6*h11(i+8.)))-.4*n3(p*1.2),SNOW,.0);}
  // a sign, with a frog on it. The frog isn't part of the sign
  vec3 q=p-vec3(-88,papH(vec2(-88,-12)),-12);NEAR(q-vec3(0,20,0),40.){A(cap(q,vec3(0,-3,0),vec3(1,28,0),1.9),WOODD,.12+.1*sin(q.y));vec3 b1=q-vec3(2.,23,2.4);b1.xy=rot(.07)*b1.xy;float ar=box(b1,vec3(15,6.4,1.3));A(ar,WOOD,max(abs(b1.x)-13.6,abs(b1.y)-5.)>0.?-.2:(abs(b1.y-2.2)<.7&&abs(b1.x)<10.&&mod(b1.x+20.,4.6)<3.4||abs(b1.y+2.)<.7&&abs(b1.x+2.)<7.&&mod(b1.x+20.,5.4)<4.)?-.4:.14);frog((q-vec3(-6.,30.,2.))/.72,0.,0.);R.x*=1.;}
}
#endif
#ifdef VILLAGE
void model(vec3 p){
  float y=papH(p.xz)+smoothstep(-50.,-130.,p.z)*(13.+9.*sin(p.x*.028+2.));float pond=length((p.xz-vec2(64.,-55.))*vec2(1.,1.7))-34.;y-=smoothstep(6.,-6.,pond)*5.;A(smax(smax(p.y-y,p.z+24.,10.),-p.z-150.,10.)*.75,GUM,.2*(fbm(vec3(p.xz*.07,1.))-.5)-.02);if(p.y<y+13.&&p.z<-22.&&p.z>-150.&&pond>4.&&(p.z<-60.||abs(p.x-64.)>38.))grass(p,y,.44,.8);
  // the pond, and who has booked it
  A(max(p.y+1.5-1.*sin(p.x*.02),pond-1.),GLASS,.06+.14*step(.6,sin(p.x*.2+2.*sin(p.z*.3))*sin(p.z*.5)),.16);for(float i=0.;i<4.;i++){vec3 l=p-vec3(46.+i*13.,-.4,-40.-9.*mod(i,2.));float a=atan(l.z,l.x);A(max(length(l.xz)-6.4+(abs(a-1.2)<.3?5.:0.),abs(l.y)-.8)*.8,LEAF,.1);}
  frog((p-vec3(46,0,-40)),1.,1.);frog((p-vec3(85,0,-49)),2.,.3);{vec3 f=p-vec3(66,0,-36);frog(f-vec3(-1,0,-7),3.,0.);for(float i=0.;i<6.;i++)A(cap(f,vec3(-8.+i*3.2,6.+.2*i,1.-(4.-i*.4)),vec3(-8.+i*3.2,6.+.2*i,1.+(4.-i*.4)),1.2),i>3.?CORAL:TOOTHY,.12);A(cap(f,vec3(-3,8,-2),vec3(2,12,2),.6),WOODD);A(sph(f-vec3(2,12.4,2),1.6),CORAL,.2);}A(cap(p,vec3(80,8,-43),vec3(68,9.6,-40),.9),BRASS,.2);
  // houses. The first has a spiral stair, for people who like to arrive slowly
  vec3 a=p-vec3(-124,4,-82);NEAR(a-vec3(0,66,0),112.){home(a,1.,24.,98.,64.,CORAL);doorp(a-vec3(-4,2,28));panep(a-vec3(7,48,21.),6.4,1.);panep(a-vec3(-9,70,17.5),5.,1.);float an=atan(a.z,a.x),h=mod(a.y-an*9.+40.,56.549)-28.27;float n=floor(an*5.);float st=a.y-(n+.5)/5.*9.;st=mod(st+400.,56.549)-28.27;A(max(max(abs(st)-1.3,abs(length(a.xz)-25.+a.y*.1)-8.),max(a.y-86.,6.-a.y))*.6,WOOD,.12);vec3 l=a-vec3(22,30,25);A(cap(l,vec3(-6,8,-8),vec3(0,8,0),.9),WOODD);lampp(l-vec3(0,1,0));
    // washing, on the brim
    for(float i=0.;i<4.;i++){vec3 c=a-vec3(26.+i*8.5,81.-i*1.5,34.-i*5.);A(max(max(abs(c.x)-3.+c.y*-.02,abs(c.y+5.)-5.),abs(c.z+.6*sin(c.y*.5+i))-.7)*.8,i<1.?TEAL:i<2.?CREAM:i<3.?AMBERG:LILAC,.08);}}
  // the one that hums: tall, pale, and by itself. Everybody has a story about why
  vec3 m=p-vec3(6,3,-104);NEAR(m-vec3(0,64,0),92.){float l=length(m.xz),an=atan(m.z,m.x),u=clamp(m.y/100.,0.,1.);float bx=3.*sin(u*3.)*2.;vec3 q=m-vec3(bx,0,0);l=length(q.xz);A(max(l-9.+3.4*u-3.*exp(-u*8.),max(q.y-100.,-q.y-10.))*.85,CREAM,.06+.12*sin(atan(q.z,q.x)*11.));vec3 c=q-vec3(0,90,0);l=length(c.xz);float r=mix(3.,34.,pow(clamp((36.-c.y)/58.,0.,1.),.56));A(max(l-r-1.6*abs(sin(an*9.))*smoothstep(10.,-20.,c.y),max(c.y-36.,-c.y-22.-1.6*sin(an*18.)))*.66,GLASS,.04+.1*sin(an*18.)+(c.y<-17.?.16:0.)+.1*(fbm(p*.06)-.5),.1);A(cylY(c-vec3(0,-20.,0),30.,1.),CREAM,.2+.26*sin(an*30.),.5);A(ell(c-vec3(0,37,0),vec3(5,4,5)),GLASS,.3,.2);
    for(float i=0.;i<9.;i++){float g=i*.698+.3;A(rock(m-vec3(cos(g)*25.,1.,sin(g)*20.),4.4,i+2.),STONE,.1);}}
  vec3 b=p-vec3(150,3,-86);NEAR(b-vec3(0,58,0),106.){home(b,4.,28.,82.,58.,LILAC);doorp(b-vec3(5,2,33));panep(b-vec3(-14,34,25.),6.,1.);panep(b-vec3(8,56,22.),7.,1.);vec3 k=b-vec3(-16,24,32);A(rbox(k,vec3(9,2.4,3.4),.8),WOOD);grass(k*vec3(1,1,1),2.,.9,.6);vec3 c=b-vec3(24,122,-6);A(cone(c,vec3(0,-16,0),vec3(1,12,0),4.4,4.),STONE,.05+(mod(c.y,6.)<1.?-.2:0.));A(max(ell(c-vec3(1,14,0),vec3(8,5,8)),-(c.y-13.)),CORAL,.1);}
  vec3 d=p-vec3(-226,2,-110);NEAR(d-vec3(0,40,0),84.){home(d,7.,16.,66.,42.,GLASS);panep(d-vec3(3,34,16.),5.4,1.);doorp((d-vec3(0,0,18))/.8);R.x*=1.;}
  vec3 e=p-vec3(238,2,-104);NEAR(e-vec3(0,60,0),108.){home(e,9.,22.,96.,56.,CORAL);panep(e-vec3(-6,52,19.),6.,1.);doorp(e-vec3(2,2,25));}
  vec3 f=p-vec3(-318,2,-90);NEAR(f-vec3(0,52,0),104.){home(f,12.,26.,80.,54.,LILAC);panep(f-vec3(8,44,23.),6.,0.);doorp(f-vec3(-3,2,30));}
  vec3 h=p-vec3(326,2,-88);NEAR(h-vec3(0,40,0),84.){home(h,15.,18.,60.,44.,GLASS);panep(h-vec3(-4,32,17.),5.,1.);}
  // a rope bridge from the brim of one to the brim of the next, and a bucket for things too heavy for the stairs
  {float u=clamp((p.x+72.)/170.,0.,1.);float yy=98.-u*8.-26.*u*(1.-u)*2.;if(p.x>-74.&&p.x<-28.||p.x>42.&&p.x<100.){}vec3 q=vec3(p.x+22.,p.y,p.z+122.);}
  vec3 g=p-vec3(-62,0,-60);A(cap(g,vec3(0,40,0),vec3(-2,92,0),.6),ROPE);A(max(cone(g,vec3(0,28,0),vec3(0,38,0),5.,6.4),g.y-37.),WOOD,.1+(abs(g.y-33.)<1.?-.2:0.));A(ell(g-vec3(1,38,1),vec3(5.,3.4,5.)),LEAF,.1*sin(g.x*2.));A(sph(g-vec3(-2,41,3),2.6),CORAL,.1);
}
#endif
#ifdef FAR
void model(vec3 p){ // hills after hills, each with a point on it, like everything here; and a wood of mushrooms that nobody has counted
  for(float k=0.;k<3.;k++){float z=-30.-k*46.;float y=2.+k*16.+(8.+k*5.)*sin(p.x*(.021-k*.004)+k*2.1)+4.*sin(p.x*.05+k);float c=floor((p.x+k*37.)/(74.+k*18.)),x=(p.x+k*37.)-(c+.5)*(74.+k*18.);float pk=(34.+20.*h11(c+k*9.))*exp(-x*x*(.0034-k*.0007));y+=pk*(h11(c+k*4.)>.3?1.:.35);A(max(p.y-y+1.4*n3(vec3(p.x*.3,p.z*.3,k)),abs(p.z-z)-20.)*.42,k<.5?TUFT:k<1.5?GUM:LILAC,-.06-.05*k+.14*(fbm(vec3(p.xy*.05,k))-.5)+smoothstep(14.,0.,y-p.y)*.14);}
  // a hill that wants a haircut. It wasn't there last week
  vec3 s=p-vec3(-96,16,-38);{float a=atan(s.y,s.x);float d=ell(s,vec3(48.,46.,26.));float yy=s.y+s.x*s.x*.012+5.*n3(vec3(s.x*.07,s.y*.03,2.)),ro=floor(yy/15.);float lk=abs(sin(s.x*.3+1.2*sin(yy*.16)+ro*1.9));A((d-4.*lk*fract(-yy/15.))*.5,BARK,-.14+.24*lk-.14*step(.88,fract(yy/15.))+.06*sin(s.x*2.));A(cone(s,vec3(6,44,0),vec3(3,62,0),1.6,1.),WOODD,.1);A(ell(s-vec3(8,62,0),vec3(6,3.4,3.)),LEAF,.1);A(ell(s-vec3(-3,58,0),vec3(5,3.,3.)),LEAF,.05);}
  float g0=floor(p.x/23.);for(float i=-1.;i<2.;i++){float k=g0+i,h=h11(k+3.),h2=h11(k+11.);if(h2<.2)continue;float X=(k+.5)*23.+9.*(h-.5);vec3 q=p-vec3(X,14.+10.*sin(X*.021)+6.*h2,-52.-20.*h2);float H=26.+52.*h*h,r=9.+13.*h2;A(cone(q,vec3(0,-20,0),vec3(3.*(h-.5),H,0),3.4,2.2)*.9,CREAM,-.14);vec3 c=q-vec3(3.*(h-.5),H,0);if(h2<.6)A(max(ell(c,vec3(r,r*.66,r)),-c.y-.5)*.8,h<.5?CORAL:GLASS,-.08);else{float rr=mix(1.,r*.6,pow(clamp((r-c.y)/(r*1.8),0.,1.),.6));A(max(length(c.xz)-rr,max(c.y-r,-c.y-r*.8))*.7,h<.5?GLASS:LILAC,-.06);}if(h2>.5)A(max(max(abs(q.x)-1.2,abs(q.y-H*.5)-1.8),abs(q.z-3.)-1.),AMBERG,.1,.7);}
}
#endif
#ifdef CEIL
void model(vec3 p){ // you're under one. Gills, going away in every direction, a brim, and what hangs off it
  float x=mod(p.x+95.,190.)-95.,c=floor((p.x+95.)/190.);vec3 q=vec3(x*.8,p.y-52.,p.z+30.);float an=atan(q.z,q.x),l=length(q.xz);float cp=ell(q,vec3(84.,56.+4.*sin(an*5.),70.));A(max(cp,-(q.y+36.+3.*sin(p.x*.06)))*.7,mod(c+40.,2.)<1.?CORAL:LILAC,-.05+.14*(fbm(p*.05)-.5));float gl=max(ell(q,vec3(80.,50.,66.)),-(q.y+42.+2.*sin(p.x*.06)));A(gl*.6,CREAM,-.14+.24*sin(x*.9+q.z*.05),.14);
  for(float i=0.;i<4.;i++){vec3 s=q-vec3(-54.+i*34.,-34.+4.*sin(i*3.),52.-abs(i-1.5)*7.);A(ell(s,vec3(9.,6.,5.)*(.7+.5*h11(i+c))),CREAM,.05);}
  // threads down, with a bud on each that glows; and one swing
  for(float i=0.;i<4.;i++){float X=-78.+i*47.+8.*sin(i*4.),L=26.+34.*h11(i+3.);vec3 k=vec3(x-X,p.y,p.z-12.);float sw=2.*sin(k.y*.08+i);k.x-=sw;A(max(length(k.xz)-.8,max(k.y-20.,-k.y-L)),LEAF,-.05);for(float j=0.;j<3.;j++)A(ell(k-vec3(mod(j,2.)*5.-2.5,-L*(.3+.25*j),0),vec3(3.2,1.7,1.6)),LEAF,.1);A(ell(k-vec3(0,-L-3.6,0),vec3(3.,4.4,3.)),mod(i,2.)<1.?AMBERG:GLASS,.1,.35);A(cylY(k-vec3(0,-L+.6,0),1.9,.8),LEAF,.1);}
  if(abs(c)<.5){}vec3 w=vec3(p.x-20.,p.y+46.,p.z-6.);for(float i=-1.;i<2.;i+=2.)A(cap(w,vec3(i*8.,0,0),vec3(i*7.,60,0),.6),ROPE);A(rbox(w,vec3(10.,1.,3.6),.5),WOOD,.1);
}
#endif
#ifdef FORE
void model(vec3 p){ // soft shapes close to the lens: grass gone to seed, and two caps you could sit on
  p.y-=48.;
  for(float i=-1.;i<2.;i+=2.){vec3 q=p-vec3(i*256.,-62.+i*8.,0);shroom(q,3.3+.4*i,i<0.?0.:2.,i<0.?CORAL:LILAC,.3);shroom(q-vec3(-i*46.,-6.,8.),1.8,1.,GLASS,.7);}
  float c=floor(p.x/9.);for(float i=-1.;i<2.;i++){float k=c+i,X=(k+.5)*9.+4.*h11(k),h=h11(k+7.);float up=smoothstep(110.,300.,abs(X))*26.;vec3 q=p-vec3(X,-84.+up,6.*sin(k));A(cone(q,vec3(0,-10,0),vec3((h-.5)*16.,16.+24.*h,0),2.8,.6)*.8,TUFT,-.16+q.y*.006);if(h>.7){vec3 t=q-vec3((h-.5)*16.,16.+24.*h,0);A(ell(t,vec3(2.6,5.4,2.6))*.9,FLOW,-.06+.1*sin(t.y*2.));}}
  float y=-80.+smoothstep(110.,300.,abs(p.x))*26.+3.*sin(p.x*.04);A(max(p.y-y,abs(p.z)-16.)*.7,GUM,-.1);
}
#endif
#ifdef GARLAND
// lanterns that grew: paper ones, on a vine from brim to brim, with a bell of a mushroom here and there. P[0] is the breeze
void model(vec3 p){float x=p.x/92.,sag=-18.*(1.-x*x);if(abs(p.y-sag+6.)>24.){A(abs(p.y-sag+6.)-20.,LEAF);return;}A(max(length(vec2(p.y-sag-.8*sin(p.x*.4),p.z))-.9,abs(p.x)-92.),LEAF,.0);float c=floor(p.x/18.4),l=p.x-(c+.5)*18.4,k=mod(c+40.,3.);float X=(c+.5)*18.4;if(abs(X)<90.){float y0=-18.*(1.-pow(X/92.,2.));vec3 f=vec3(l,p.y-y0,p.z);A(ell(f-vec3(4.6,1.,1.),vec3(3.6,1.6,1.4)),LEAF,.15);f.yz=rot(.2*sin(P[0]+c*1.3))*f.yz;f.xy=rot(.1*sin(P[0]+c))*f.xy;A(cap(f,vec3(0),vec3(0,-4,0),.6),LEAF);
    if(k<1.){vec3 q=f-vec3(0,-10,0);float a=atan(q.z,q.x);A(smin(ell(q,vec3(5.6,6.,5.6)),cone(q,vec3(0,-4,0),vec3(0,-9,0),2.6,.4),2.)-.5*abs(sin(a*3.)),AMBERG,.2+.18*sin(a*6.),1.);}else if(k<2.){vec3 q=f-vec3(0,-9.4,0);float r=mix(.8,5.2,pow(clamp((5.-q.y)/9.6,0.,1.),.6));A(max(length(q.xz)-r,abs(q.y)-4.8)*.7,GLASS,.1,.2);A(sph(q-vec3(0,-5.4,0),1.8),AMBERG,.4,1.);}
    else for(float i=0.;i<5.;i++){float a=i*1.257;A(sph(f-vec3(cos(a)*3.4,-7.+sin(a)*3.4,0),2.5),i<2.?FLOW:PINK,.12);if(i<1.)A(sph(f-vec3(0,-7,1.6),2.),AMBERG,.2);}}}
#endif
#ifdef SPROUT
// the one on the field, that does something new every third turn. P[0]: 0 a bump 1 a button 2 nearly 3 up, and looking at you 4 it has done it, and is having a sit down. CAPR is its cap, swapped for what it's about to do
void model(vec3 p){float k=P[0],g=k<.5?.0:k<1.5?.34:k<2.5?.66:1.,t=P[1];float o=k>3.5?1.:0.;
  A(smax(ell(p,vec3(15.,4.6+2.*(1.-g),11.)),-(p.y+1.),1.),GUM,.08+.2*(n3(p*.4)-.5));for(float i=0.;i<7.;i++){float a=i*.9;A(cone(p,vec3(cos(a)*11.,1,sin(a)*8.),vec3(cos(a)*15.,7.+3.*h11(i),sin(a)*9.),1.5,.4),TUFT,.1);}
  if(k<.5){A(ell(p-vec3(0,4.6,1),vec3(5.,3.6,4.6)),CAPR,.1);A(ell(p-vec3(-1.6,7.,3.),vec3(1.4,1.,1.4)),CREAM,.2);return;}
  float H=(5.+17.*g)*(1.-.3*o),r=5.4+11.*g;vec3 q=p-vec3(0,2,0);q.x-=.6*sin(t)*q.y*.06;A(cone(q,vec3(0,-2,0),vec3(0,H,0),4.2+3.*g,3.2+1.8*g),CREAM,.06);vec3 c=q-vec3(0,H,0);c.xy=rot(.07*sin(t)+o*.16)*c.xy;float sq=1.-.36*o;float an=atan(c.z,c.x);A(max(ell(c-vec3(0,-1,0),vec3(r*(1.+.14*o),r*.8*sq,r*(1.+.14*o))),-(c.y+1.4+.6*sin(an*7.)))*.9,CAPR,.05);A(max(ell(c,vec3(r-1.4,2.8,r-1.4)),c.y+.4),CREAM,-.05+.2*sin(an*20.),k>2.5&&o<.5?.4:0.);
  for(float i=0.;i<7.;i++){float a=.3+i*.62,f=.4+.36*mod(i,2.);vec3 s=c-vec3(cos(a)*f*r,-1.+r*.8*sq*sqrt(1.-f*f),sin(a)*f*r);A(ell(s,vec3(2.2,1.6,2.2)*(.5+.6*g)),CREAM,.14);}
  if(g>.6){for(float i=-1.;i<2.;i+=2.){vec3 e=q-vec3(-1.6+i*3.2,H*.56,5.2+1.6*g);if(o>.5||k<2.5)A(max(abs(length(e.xy-vec2(0,o>.5?-1.4:1.4))-1.6)-.5,max(o>.5?-e.y:e.y,abs(e.z)-1.4)),INK);else{A(ell(e,vec3(1.2,1.8,1.2)),INK,-.2);A(sph(e-vec3(-.4,.7,1.),.5),WHITE,.5);}A(ell(q-vec3(-1.6+i*5.4,H*.56-2.4,5.+1.4*g),vec3(1.5,1.,1.)),PINK,.15);}A(ell(q-vec3(-1.6,H*.56-2.6,6.+1.4*g),vec3(1.5,k>2.5?1.2:.6,1.)),MOUTH);}}
#endif
#ifdef MAP
// the meadow, cut open: a mushroom on top the size of a town, and all the way down under it shelves of more of them, thread, and a warm pool at the bottom
void model(vec3 p){p/=.84;float Y=-p.y;float sx=22.*sin(Y*.024+.9)*smoothstep(-10.,40.,Y);float hol=abs(p.x-sx)-17.-3.*sin(Y*.1);for(float i=0.;i<9.;i++){float s=mod(i,2.)*2.-1.,y=-34.-i*29.;hol=smin(hol,ell(vec3(p.x-s*32.,p.y-y-8.,0),vec3(40.,15.,30.)),12.);}hol=smin(hol,ell(vec3(p.x,p.y+272.,0.),vec3(76.,27.,30.)),12.);hol+=5.*(n3(vec3(p.xy*.07,1.))-.5);
  float top=p.y-4.*sin(p.x*.04+1.)-2.;float rk=smax(max(top,p.z-14.),-hol,8.);float ly=sin(p.y*.16+2.*n3(vec3(p.xy*.03,3.)));
  vec2 v=p.xy*.06+.5*vec2(n3(vec3(p.xy*.05,8.)),n3(vec3(p.xy*.05,18.)));vec2 vi=floor(v),vf=fract(v);float d1=9.,d2=9.;for(float i=-1.;i<2.;i++)for(float j=-1.;j<2.;j++){vec2 o=vec2(i,j);vec2 r=o+vec2(h21(vi+o),h21(vi+o+7.))-vf;float e=dot(r,r);if(e<d1){d2=d1;d1=e;}else if(e<d2)d2=e;}bool thr=sqrt(d2)-sqrt(d1)<.05&&Y>12.&&p.z>10.;
  A(rk*.7,thr?GLASS:Y>7.+5.*n3(vec3(p.x*.1,1,1))?GUMD:GUM,thr?-.24:(ly>.3?.08:0.)+.02+.16*(fbm(vec3(p.xy*.08,2.))-.5)-Y*.0004,thr?.14:0.);if(top>-8.&&top<8.){float gr=max(top-2.-3.4*n3(vec3(p.x*.6,1.,p.z*.4)),abs(p.z-2.)-13.);A(gr*.6,TUFT,.24*(n3(p*.5)-.5));}
  A((p.z+15.-3.*n3(vec3(p.xy*.06,2.)))*.8,GUMD,-.34+.14*(fbm(vec3(p.xy*.05,1.))-.5));for(float i=0.;i<9.;i++){vec3 q=p-vec3(sx*0.+26.*sin(i*2.3),-20.-i*30.,-10);A(length(vec2(q.x-6.*sin(q.y*.1),q.z))-1.4+max(0.,abs(q.y)-22.)*.2,ROPE,-.24);}
  // shelves to walk down on, left and right by turns, a lamp on every other
  for(float i=0.;i<9.;i++){float s=mod(i,2.)*2.-1.,y=-34.-i*29.;vec3 q=p-vec3(s*46.,y,2.);if(length(q)>58.){A(length(q)-50.,CORAL);continue;}float m=mod(i,3.);float l=ell(q-vec3(s*6.,-3.,0),vec3(42.+4.*h11(i),8.,14.));l=max(l,q.y+1.);A(l*.7,m<1.?CORAL:m<2.?LILAC:GLASS,.06+.2*step(.55,fract(length(q.xz-vec2(s*30.,0))*.09)));A(max(ell(q-vec3(s*6.,-3.6,0),vec3(39.,11.,12.)),q.y+3.4)*.7,CREAM,-.1+.24*sin(q.x*1.5),.16);for(float j=0.;j<4.;j++)A(ell(q-vec3(-20.+j*13.,-1.,6.+3.*h11(j+i)),vec3(3.6,1.8,3.)),CREAM,.15);if(mod(i,2.)<1.||i==5.){vec3 w=q-vec3(-s*20.,12,4);A(ell(w,vec3(2.4,3.,2.4)),AMBERG,.4,1.);A(cap(w,vec3(0,-3,0),vec3(0,-12,0),.7),WOODD);}else shroom(q-vec3(s*4.,-1.,3.),.62,1.,GLASS,.7);}
  A(ell(p-vec3(0,-291,-6),vec3(60,15,12)),GLASS,.14+.12*sin(p.x*.3+p.y),.4);vec3 u=p-vec3(12,-275,6);A(ell(u,vec3(5.,3.2,3.6)),AMBERG,.1);A(sph(u-vec3(-3.,4.4,0),3.),AMBERG,.15);A(ell(u-vec3(-6.4,4.,0),vec3(2.,1.,1.4)),CORAL,.1);
  vec3 a=p-vec3(-74,0,-2);home(a/.34,1.,24.,98.,64.,CORAL);vec3 b=p-vec3(86,0,-2);home(b/.3,4.,28.,82.,58.,LILAC);vec4 k=R;R.x*=.34;shroom(p-vec3(10,0,0),2.1,1.,GLASS,.5);shroom(p-vec3(-34,-1,4),.9,0.,CORAL,.3);shroom(p-vec3(48,-1,4),.8,0.,CORAL,.3);
  R.x*=.84;}
#endif
