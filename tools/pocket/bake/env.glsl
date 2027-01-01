float gumH(vec2 q){return 3.*sin(q.x*.021+1.)+1.6*sin(q.x*.06+q.y*.05)+1.5*n3(vec3(q*.09,2.));}
void cobble(vec3 p,float y){vec2 g=p.xz/vec2(13.,9.);g.x+=mod(floor(g.y),2.)*.5;vec2 c=floor(g),f=fract(g)-.5;float s=h21(c);vec3 q=vec3(f.x*13.,p.y-y-.4-s*.8,f.y*9.);A(rbox(q,vec3(5.6-s,2.2,3.7-s*.5),1.9)*.8,PATH,-.05+s*.16);}
void shroom(vec3 p,float s,float m){vec3 q=p/s;if(length(q-vec3(0,8,0))>24.){A((length(q-vec3(0,8,0))-18.)*s,m);return;}float a=(cone(q,vec3(0,-3,0),vec3(.8,10,0),3.4,2.2))*s;A(a,CREAM,q.y<3.?-.1:.03);float c=max(ell(q-vec3(.8,10,0),vec3(10,8.5,10)),-(q.y-9.-.35*sin(atan(q.z,q.x)*9.)))*s;A(c*.9,m,.04);A(max(ell(q-vec3(.8,9.8,0),vec3(9,1.5,9)),q.y-10.)*s,PINK,-.12+.1*sin(atan(q.z,q.x)*22.));for(float i=0.;i<6.;i++){float t=i*1.21+s*3.,r=3.+4.6*h11(i+s);float hy=8.3*sqrt(max(0.,1.-r*r/100.));A(sph(q-vec3(.8+cos(t)*r,10.+hy,sin(t)*r),1.2+.8*h11(i+4.))*s,CREAM,.12);}}
void tuftField(vec3 p,float y,float den,float mat){vec2 c=floor(p.xz/5.);for(float i=-1.;i<2.;i++)for(float k=-1.;k<2.;k++){vec2 g=c+vec2(i,k);float s=h21(g+mat);if(s<den){vec2 o=(g+.5+.35*(vec2(h21(g+3.),h21(g+9.))-.5))*5.;float hh=4.+7.*h21(g+5.);float dr=smoothstep(.42,.62,n3(vec3(o*.045,7.)));hh*=.35+.65*dr;if(dr<.12)continue;vec3 q=p-vec3(o.x,y,o.y);A(cone(q,vec3(0,-1,0),vec3((s/den-.5)*4.,hh,0),1.5,.5)*.8,mat,(q.y/hh-.6)*.3);}}}
void brush(vec3 p,float m){ // a toothbrush, stood up as a fence post
  A(cone(p,vec3(0,-4,0),vec3(0,25,0),2.6,2.1),m,.04);A(rbox(p-vec3(0,31,0),vec3(2.8,7.,1.7),1.4),m,.08);float b=box(p-vec3(0,31.5,3.6),vec3(2.2,5.4,2.6));A(b,WHITE,(mod(floor(p.x*.7)+floor(p.y*.8),2.)<1.?-.2:-.02));}
void lantern(vec3 p){A(cylY(p-vec3(0,9.5,0),1.2,2.),WOODD);A(cone(p,vec3(0,6,0),vec3(0,9,0),5.2,1.5),BRASS,-.05);A(cylY(p,4.,5.),AMBERG,.35+.2*(1.-abs(p.y)/5.),1.);for(float i=0.;i<4.;i++){vec2 c=vec2(cos(i*1.571+.4),sin(i*1.571+.4))*4.5;A(cap(p,vec3(c.x,-5,c.y),vec3(c.x,5,c.y),.75),WOODD);}A(cylY(p-vec3(0,-6,0),5.2,1.),BRASS);A(torZ(p-vec3(0,13,0),2.4,.8),BRASS);}
void window(vec3 p,float r,float lit){ // round, facing +z
  float l=length(p.xy);if(l>r+14.||abs(p.z)>14.){A(length(vec3(max(abs(p.xy)-r-8.,0.),max(abs(p.z)-8.,0.)))+1.,WOOD);return;}
  A(max(l-r,abs(p.z+.5)-1.),AMBERG,.1+.35*n3(vec3(p.xy*.35,4.))-(p.y<-r*.35&&abs(p.x-r*.3)<r*.25?.25:0.),lit);A(torZ(p-vec3(0,0,.8),r+1.2,2.1),WOOD,.08*sin(atan(p.y,p.x)*14.));A(max(l-r,box(p-vec3(0,0,1.),vec3(.9,99,1.2))),WOOD);A(max(l-r,box(p-vec3(0,0,1.),vec3(99,.9,1.2))),WOOD);
  vec3 b=p-vec3(0,-r-3.5,3.5);A(rbox(b,vec3(r+1.5,2.4,3.),.6),WOOD,-.05);float t=max(box(b-vec3(0,3.,0),vec3(r+1.,2.2+1.5*n3(p*.6),2.8)),-1e3);A(t*.7,LEAF,.25*(n3(p*.9)-.5));vec2 g=vec2(floor(b.x/4.2),0.);if(abs(b.x)<r){vec3 f=vec3(mod(b.x,4.2)-2.1,b.y-5.-1.6*h11(g.x),b.z-1.);A(sph(f,1.7),mod(g.x,2.)<1.?FLOW:CORAL,.12);}}
void door(vec3 p){float w=9.5,h=15.;vec2 q=vec2(p.x,max(p.y-h+w*.2,0.));float a=max(length(vec2(p.x,max(p.y-10.,0.)))-w,-p.y);A(max(a,abs(p.z)-1.6),WOOD,mod(p.x+20.,4.)<.9?-.35:.06*n3(vec3(p.x*.5,p.y*.12,1.)));A(max(abs(a)-2.,abs(p.z-1.)-2.6),PATH,mod(atan(p.y-6.,p.x)*5.,1.)<.18?-.3:.02);A(max(max(a,abs(abs(p.y-8.)-5.)-1.),abs(p.z)-2.2),BRASS,-.1);A(sph(p-vec3(5.6,7.5,2.4),1.5),BRASS,.2);A(max(length(p.xy-vec2(0,13.5))-3.,abs(p.z)-2.),AMBERG,.3,1.);A(rbox(p-vec3(0,-1.,7.),vec3(13,1.8,6.),.8),PATH,.03);A(rbox(p-vec3(0,-4.,10.),vec3(16,1.8,8.),.8),PATH,0.);}
void house(vec3 p,float s,float w,float h){ // a molar someone moved into
  vec3 c=p-vec3(0,h*.5,0);float bd=box(c,vec3(w+16.,h*.5+30.,w*.8+20.));if(bd>24.){A(bd-4.,ENAMEL2);return;}
  float v=c.y/h;float tp=1.+max(0.,.25-v)*.22-.05*sin(v*6.);vec3 q=vec3(c.x*tp,c.y,c.z*tp);float d=rbox(q,vec3(w,h*.5,w*.78),w*.42);for(float i=0.;i<4.;i++){vec2 e=vec2(mod(i,2.)*2.-1.,floor(i/2.)*2.-1.);d=smin(d,ell(q-vec3(e.x*w*.5,h*.45+3.*h11(i+s),e.y*w*.4),vec3(w*.52,w*.46,w*.46)),9.);}
  d=smax(d,-cap(q,vec3(0,h*.72,-90),vec3(0,h*.72,90),w*.24),7.);float ck=abs(n3(vec3(q.xy*.05,s))-.5);d+=fbm(p*.07+s)*1.6-.8;float b=.04+.2*(fbm(vec3(p.x*.16,p.y*.035,p.z*.16)+s)-.5)-(ck<.008?.28:0.)-smoothstep(.2,-.5,v)*.1;A(d*.85,ENAMEL2,b);
  // moss on the roof and ivy down one side
  float mo=max(d-3.2-3.*n3(p*.35),-(p.y-h*.93-7.*n3(vec3(p.xz*.12,s))-abs(p.x)*.06));A(mo*.6,MOSS,.3*(n3(p*.55)-.5));float iv=max(d-2.4-1.8*n3(p*.6),max(abs(p.x-w*.82+9.*sin(p.y*.05+s))-7.-5.*n3(p*.13),p.y-h*.95));A(iv*.6,LEAF,.35*(n3(p*.7)-.55)-.08);
  // chimney
  vec3 k=p-vec3(-w*.45,h+13.,-6);A(rbox(k,vec3(6,17,6),1.),BRICK,(mod(k.y,5.)<1.||mod(k.x+k.z+floor(k.y/5.)*4.,8.)<1.)?-.26:.03);A(rbox(k-vec3(0,17,0),vec3(8,2,8),.8),PATH);A(cylY(k-vec3(0,21,0),3.6,4.),CORAL,-.05);
}
#ifdef GROUND
void model(vec3 p){
  float y=gumH(p.xz);float path=abs(p.z-14.-6.*sin(p.x*.018))-15.;float front=p.z-62.-4.*sin(p.x*.05)-3.*n3(vec3(p.x*.1,p.y*.1,1.));
  float g=smax(p.y-y+smoothstep(4.,-3.,path)*1.6,front,7.);g=smax(g,-p.z-40.-6.*sin(p.x*.04),6.);float cut=smoothstep(-6.,-14.,p.y-y);float st=sin(p.y*.23+2.5*n3(vec3(p.x*.03,p.y*.02,3.))+n3(p*.2));float b=cut>.5?(st>.3?.1:st<-.4?-.1:0.)+.18*(fbm(p*.12)-.5)-clamp((-p.y-30.)*.002,0.,.2):.24*(fbm(vec3(p.xz*.08,1.))-.5);
  A(g*.75,cut>.5?GUMD:GUM,b);if(path<3.&&p.y>y-8.&&front<-2.)cobble(vec3(p.x,p.y,p.z-6.*sin(p.x*.018)),y-1.6);
  if(p.y<y+14.&&p.y>y-10.&&front<4.){if(path>1.5&&p.z>-40.)tuftField(p,y,.62,TUFT);}
  // grass spilling over the edge
  float drip=max(max(front-2.8-1.6*n3(vec3(p.x*.5,0,0)),-(front+6.)),-(p.y-y+9.+9.*n3(vec3(p.x*.22,2.,0.))+5.*h11(floor(p.x/3.))));drip=max(drip,p.y-y-1.5);A(drip*.6,TUFT,-.05+.2*(h11(floor(p.x/2.))-.5));
  // buried odds and ends in the bank
  vec2 bc=vec2(floor(p.x/44.),floor(-p.y/26.));if(p.y<-16.){float s=h21(bc);vec3 q=vec3(mod(p.x,44.)-22.-14.*(h21(bc+2.)-.5),mod(p.y,26.)-13.,p.z-62.-4.*sin(p.x*.05));q.xy=rot(s*6.)*q.xy;if(s<.22)A(rock(q,6.+3.*s,floor(s*90.)),STONE);else if(s<.38){A(min(cap(q,vec3(-6,0,0),vec3(6,0,0),1.7),min(sph(abs(q)-vec3(7,1.6,0),2.4),1e3)),BONE);}else if(s<.5){A(cylZ(q,5.,1.6)-.4,BRASS,length(q.xy)<3.4?-.2:.05);}else if(s<.62)A(rbox(q,vec3(4,5,3),2.),ENAMEL2);}
  // roots
  for(float i=0.;i<7.;i++){float x=-390.+i*131.+30.*h11(i);vec3 q=p-vec3(x,-12,60);if(length(q)<60.){float r=cone(q,vec3(0,6,0),vec3(9.*sin(i),-14,3),2.6,1.8);r=min(r,cone(q,vec3(9.*sin(i),-14,3),vec3(4.-8.*sin(i),-32,2),1.8,.8));r=min(r,cone(q,vec3(9.*sin(i),-14,3),vec3(20.*sin(i+1.),-24,3),1.4,.7));A(r,ROPE,-.1);}}
  for(float i=0.;i<9.;i++){vec4 m=i<1.?vec4(-100,48,1.25,0):i<2.?vec4(-118,40,.8,0):i<3.?vec4(128,50,1.4,1):i<4.?vec4(150,42,.85,1):i<5.?vec4(-250,44,1.5,0):i<6.?vec4(262,46,1.2,0):i<7.?vec4(-330,40,1.,1):i<8.?vec4(340,48,1.5,1):vec4(108,40,.7,1);shroom(p-vec3(m.x,gumH(m.xy),m.y),m.z,m.w<.5?CAPR:CAPT);}
  for(float i=0.;i<8.;i++){float x=-210.+i*58.+20.*h11(i+2.);float z=i<4.?-14.-10.*h11(i):-20.;vec3 q=p-vec3(x,gumH(vec2(x,z))+2.,z);if(length(q)<22.)A(rock(q,5.+4.*h11(i+7.),i+3.)*.9,STONE,0.);}
  // signpost
  vec3 s=p-vec3(-84,gumH(vec2(-84,-14)),-14);if(length(s-vec3(0,16,0))<44.){A(cap(s,vec3(0,-3,0),vec3(1,31,0),2.),WOOD,.1*sin(s.y));vec3 b1=s-vec3(3,25,2.4);b1.xy=rot(.08)*b1.xy;float ar=max(box(b1,vec3(14,4.4,1.3)),(b1.x-9.+abs(b1.y)*1.1)*.7);A(ar,WOOD,abs(b1.y)>3.4?-.2:.12+.1*sin(b1.y*3.+b1.x*.2));if(abs(b1.y)<1.5&&mod(b1.x+20.,4.)<2.4&&b1.x<4.&&b1.x>-10.&&ar<.5)A(ar-.1,WOODD,-.2);vec3 b2=s-vec3(-2,14.5,2.4);b2.xy=rot(-.1)*b2.xy;A(max(box(b2,vec3(11,3.8,1.3)),(-b2.x-7.+abs(b2.y)*1.1)*.7),WOOD,abs(b2.y)>2.9?-.2:.05);}
}
#endif
#ifdef VILLAGE
void model(vec3 p){
  float y=gumH(p.xz)+smoothstep(-60.,-130.,p.z)*12.;A(smax(smax(p.y-y,p.z+24.,10.),-p.z-150.,10.)*.75,GUM,.25*(fbm(vec3(p.xz*.08,1.))-.5)-.04);if(p.y<y+14.&&p.z<-22.&&p.z>-150.)tuftField(p,y,.5,TUFT);
  vec3 a=p-vec3(-158,2,-74);a.xz=rot(-.16)*a.xz;if(length(a-vec3(0,60,0))<135.){house(a,1.,40.,104.);door(a-vec3(-3,7,37));window(a-vec3(-17,74,34),7.5,1.);window(a-vec3(18,64,34),6.5,1.);vec3 l=a-vec3(17,32,44);if(length(l)<30.){A(cap(l,vec3(0,10,-14),vec3(0,12,0),1.1),WOODD);lantern((l)/.62);R.x*=.62;}}
  vec3 b=p-vec3(150,0,-78);b.xz=rot(.18)*b.xz;if(length(b-vec3(0,64,0))<145.){house(b,5.,45.,120.);door(b-vec3(4,7,41));window(b-vec3(-17,58,38),6.5,1.);window(b-vec3(17,86,37),8.5,1.);
    vec3 k=b-vec3(17,72,43);A(rbox(k,vec3(17,1.5,8),.5),WOOD,mod(k.x,5.)<1.?-.25:.05);if(abs(k.x)<18.)A(cap(vec3(mod(k.x+18.,6.)-3.,k.y,k.z-6.5),vec3(0,0,0),vec3(0,9,0),.9),WOOD);A(cap(k,vec3(-17,9.5,6.5),vec3(17,9.5,6.5),1.2),WOOD,.12);
    vec3 s=b-vec3(-24,34,46);A(cap(s,vec3(0,9,-12),vec3(0,10,2),1.2),WOODD);A(rbox(s,vec3(8,6.5,1.),.6),WOOD,max(abs(s.x)-6.4,abs(s.y)-5.)>0.?-.2:.1);A(max(rbox(s-vec3(0,0,1.),vec3(3,3.4,.9),1.4),-(length(s.xy-vec2(0,-3.4))-1.3)),ENAMEL,.1);}
  vec3 c=p-vec3(-312,-2,-96);if(length(c-vec3(0,50,0))<130.){house(c,9.,46.,88.);window(c-vec3(2,56,39),9.,1.);door(c-vec3(-22,7,38));}
  vec3 e=p-vec3(318,-4,-100);if(length(e-vec3(0,50,0))<130.){house(e,13.,42.,96.);window(e-vec3(-12,62,36),7.,1.);window(e-vec3(16,48,36),6.,1.);}
  vec3 f=p-vec3(4,2,-112);if(length(f-vec3(0,30,0))<90.){house(f,21.,32.,56.);window(f-vec3(2,36,28),6.5,1.);}
  for(float i=0.;i<9.;i++){float x=-96.+i*13.5+(i>4.?74.:0.);if(i>6.)x+=20.;vec3 q=p-vec3(x,gumH(vec2(x,-42)),-42);if(length(q-vec3(0,18,0))<34.)brush(q,mod(i,3.)<1.?TEAL:mod(i,3.)<2.?CORAL:BLUEG);}
  A(max(cap(vec3(p.x,p.y-20.-gumH(vec2(p.x,-42)),p.z+41.),vec3(-99,0,0),vec3(-40,0,0),1.1),-1e3),ROPE);
  // crates of floss by the door
  vec3 k=p-vec3(-104,7,-44);if(length(k)<40.){}vec3 cr=p-vec3(98,7,-34);if(length(cr)<40.){A(rbox(cr,vec3(8,8,8),.6),WOOD,(max(abs(cr.x),abs(cr.y))>6.4&&max(abs(cr.x),abs(cr.y))<8.||abs(abs(cr.x)-abs(cr.y))<1.)?.08:-.16);A(cylY(cr-vec3(0,11,0),5.5,3.2),CREAM,mod(cr.y,1.6)<.8?-.12:.05);A(cylX(cr-vec3(-15,-2.5,4),5.5,3.),CREAM,-.02);}
}
#endif
#ifdef FAR
void model(vec3 p){
  float w=p.z+60.+40.*sin(p.x*.012+1.)+26.*fbm(vec3(p.xy*.018,1.))-smoothstep(150.,330.,abs(p.x))*110.;w=smin(w,length(vec2(mod(p.x+90.,240.)-120.,(p.z+40.)))-24.-10.*sin(p.y*.02+p.x*.01)-abs(p.y-100.)*.12,34.);A(w*.6,GUMD,.4*(fbm(p*vec3(.035,.02,.035))-.5));
  float gy=p.y-8.-10.*n3(vec3(p.x*.02,1.,p.z*.03));A(gy*.8,GUMD,.0);
  vec2 g=vec2(floor(p.x/62.),0.);for(float i=-1.;i<2.;i++){float k=g.x+i,s=h11(k+5.);vec3 q=p-vec3((k+.5)*62.+16.*(s-.5),0.,46.-30.*h11(k+8.));float hh=44.+34.*s;float d=rbox(q-vec3(0,hh*.5,0),vec3(21.+5.*s,hh*.5,17),10.);d=smin(d,min(sph(q-vec3(-10,hh-1.,2),10.),sph(q-vec3(10,hh-2.,2),10.)),6.);A(d*.85,ENAMEL2,-.08+.15*(fbm(p*.06)-.5));if(s>.3){vec3 o=q-vec3(-6.+12.*h11(k+2.),hh*.6,17.4);A(max(length(o.xy)-3.6,abs(o.z)-1.5),AMBERG,.3,.9);A(max(max(length(o.xy)-3.6,abs(o.z)-2.),min(abs(o.x),abs(o.y))-.5),WOODD);A(torZ(o-vec3(0,0,.6),4.1,1.1),WOODD,0.);}if(s>.62){vec3 o=q-vec3(8.-10.*h11(k+2.),hh*.32,17.4);A(max(length(o.xy)-3.,abs(o.z)-1.5),AMBERG,.2,.9);A(torZ(o-vec3(0,0,.6),3.5,1.),WOODD,0.);}}
}
#endif
#ifdef CEIL
void model(vec3 p){ // the roof of the mouth: y=0 is the gum line, teeth hang below
  float l=p.y-10.*sin(p.x*.018)-9.*n3(vec3(p.x*.03,1.,p.z*.03));float d=smax(-l,abs(p.z)-34.,26.);A(d*.7,GUM,.3*(fbm(p*.05)-.5)-.05);
  float k0=floor(p.x/54.);for(float i=-1.;i<2.;i++){float k=k0+i,s=h11(k+11.);vec3 q=p-vec3((k+.5)*54.+10.*(s-.5),10.*sin(p.x*.018)+4.,8.-10.*s);float hh=46.+30.*s;q.y=-q.y;float d2=rbox(q-vec3(0,hh*.5,0),vec3(21.+4.*s,hh*.5,18.),11.);d2=smin(d2,min(sph(q-vec3(-10,hh-3.,2),11.),sph(q-vec3(10,hh-1.,2),11.5)),6.);A(d2*.85,ENAMEL2,.2*(fbm(vec3(p.x*.12,p.y*.03,p.z*.1))-.5)-.05);float col=max(d2-3.6-2.*n3(p*.2),-(l+11.+7.*n3(vec3(p.x*.2,1,1))));A(col*.6,GUM,-.02);
   vec3 v=p-vec3(k*54.,-6,30);if(s>.45){float ln=22.+34.*h11(k+3.);A(cap(v,vec3(0,10,0),vec3(3.*sin(k),-ln,0),.9),LEAF,-.2);vec3 lq=v;float id=floor(v.y/7.);lq.y=mod(v.y,7.)-3.5;if(v.y<4.&&v.y>-ln){float z=h21(vec2(id,k));vec3 a1=lq-vec3(3.,-1.-z*1.5,0),a2=lq-vec3(-3.,1.5+z,0);a1.xy=rot(.7+z*.5)*a1.xy;a2.xy=rot(-.7-z*.5)*a2.xy;A(min(ell(a1,vec3(3.6,1.6,1.4)),ell(a2,vec3(3.3,1.5,1.4)))*.75,LEAF,.12+.2*(z-.5));}}}
}
#endif
#ifdef FORE
void model(vec3 p){ // soft shapes close to the lens
  for(float i=0.;i<4.;i++){float x=i<1.?-250.:i<2.?-205.:i<3.?235.:285.;shroom(p-vec3(x,-6,0),i==1.||i==2.?2.6:4.2,mod(i,2.)<1.?CAPR:CAPT);}
  float y=6.*sin(p.x*.03)+8.*n3(vec3(p.x*.04,1,1))+smoothstep(120.,330.,abs(p.x))*30.-30.;A(max(p.y-y,abs(p.z)-20.)*.7,GUMD);if(p.y<y+30.){vec2 c=floor(p.xz/9.);for(float i=-1.;i<2.;i++){vec2 g=c+vec2(i,0);float s=h21(g);vec3 q=p-vec3((g.x+.5)*9.,y,(g.y+.5)*9.);A(cone(q,vec3(0,-4,0),vec3((s-.5)*16.,14.+16.*s,0),2.6,.6)*.7,TUFT,-.1);}}
}
#endif
#ifdef LAMP
void model(vec3 p){lantern(p-vec3(0,-14,0));}
#endif
