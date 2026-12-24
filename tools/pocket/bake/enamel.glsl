// Enamel Heights: snow over a mountain of enamel, a village of tooth huts on it, and the sugar mine under it. Baked in SNOW, GLASS and WALLB: the place swaps those for its sore or its healed colors
float iceH(vec2 q){return 3.4*sin(q.x*.019+2.)+2.*sin(q.x*.053+q.y*.06)+1.8*n3(vec3(q*.07,5.));}
// a six-sided crystal from a to b, pointed
float shard(vec3 p,vec3 a,vec3 b,float r,float s){vec3 pa=p-a,ba=b-a;float L=length(ba);vec3 n=ba/L;float u=dot(pa,n);vec3 o=pa-n*u;vec3 e1=normalize(cross(n,vec3(.3,.1,1.))),e2=cross(n,e1);vec2 c=vec2(dot(o,e1),dot(o,e2))*rot(s);c=abs(c);float hx=max(c.x*.866+c.y*.5,c.y);float R1=r*min(1.,(L-u)/(r*1.7));return max((hx-R1)*.62,-u-2.);}
void cluster(vec3 p,float s,float id){if(length(p-vec3(0,12.*s,0))>30.*s+8.){A(length(p-vec3(0,12.*s,0))-27.*s,GLASS);return;}for(float i=0.;i<5.;i++){float a=i*2.4+id;vec3 b=vec3(cos(a)*7.*step(.5,i),0,sin(a)*5.*step(.5,i))*s;A(shard(p,b-vec3(0,4,0),b+vec3(cos(a)*7.*step(.5,i),(i<.5?30.:13.+9.*h11(i+id))*s,sin(a)*3.),(i<.5?5.6:3.8)*s,i+id),GLASS,.12+.14*sin(i*2.1+id),.16);}}
void post(vec3 p,float h){A(rbox(p-vec3(0,h*.5,0),vec3(2.4,h*.5+3.,2.4),.5),WOODD,.1*sin(p.y*.8));A(ell(p-vec3(0,h+1.4,0),vec3(4.2,2.8,4.2)),SNOW,.12);}
void cart(vec3 p,float full){ // an ore cart, and what's in it
  if(length(p-vec3(0,12,0))>40.){A(length(p-vec3(0,12,0))-32.,STEEL);return;}
  vec3 q=p-vec3(0,13,0);float tp=1.-q.y*.012;float d=rbox(vec3(q.x*tp,q.y,q.z*tp),vec3(15,8,10),1.4);d=max(d,-rbox(q-vec3(0,5,0),vec3(13.4,8,8.4),1.));A(d*.85,STEEL,(abs(abs(q.x)-9.)<1.3?-.18:0.)-(n3(p*.25)>.62?.24:0.));A(max(rbox(q-vec3(0,7.6,0),vec3(16.6,1.4,11.4),.8),-box(q-vec3(0,7.6,0),vec3(13.2,3,8.2))),BRASS,-.16);
  for(float i=-1.;i<2.;i+=2.){vec3 w=p-vec3(i*8.6,3.6,9.6);A(max(torZ(w,3.6,1.1),-1e3),INK,.35);A(cylZ(w,1.2,1.6),BRASS);}
  if(full>.5)for(float i=0.;i<7.;i++)A(shard(p,vec3(-9.+i*3.,16,-3.+6.*h11(i)),vec3(-13.+i*4.3,25.+7.*h11(i+3.),-3.+5.*h11(i+5.)),3.8,i),GLASS,.1+.2*h11(i),.2);}
void lit(vec3 p){A(cylY(p-vec3(0,6.6,0),1.,1.6),WOODD);A(cone(p,vec3(0,4,0),vec3(0,6.4,0),4.2,1.2),SNOW,.1);A(cylY(p,2.9,3.6),AMBERG,.4,1.);for(float i=0.;i<4.;i++){vec2 c=vec2(cos(i*1.571+.4),sin(i*1.571+.4))*3.3;A(cap(p,vec3(c.x,-3.6,c.y),vec3(c.x,3.6,c.y),.6),WOODD);}A(cylY(p-vec3(0,-4.2,0),3.8,.7),BRASS);}
void pane(vec3 p,float r){if(length(p)>r+16.){A(length(p)-r-10.,WOOD);return;}A(max(length(p.xy)-r,abs(p.z)-1.),AMBERG,.14+.3*n3(vec3(p.xy*.35,4.)),1.);A(torZ(p-vec3(0,0,.8),r+1.1,1.9),WOOD,.08*sin(atan(p.y,p.x)*14.));A(max(length(p.xy)-r,min(box(p-vec3(0,0,1),vec3(.8,99,1.2)),box(p-vec3(0,0,1),vec3(99,.8,1.2)))),WOOD);vec3 b=p-vec3(0,-r-1.6,3.);A(rbox(b,vec3(r+2.,1.6,2.8),.5),WOOD);A(ell(b-vec3(0,1.8,0),vec3(r+2.4,2.6,3.6)),SNOW,.1);}
void hdoor(vec3 p){vec2 q=vec2(p.x,max(p.y-12.,0.));float a=max(length(q)-8.6,-p.y);A(max(a,abs(p.z)-1.5),TEAL,mod(p.x+20.,3.6)<.8?-.3:0.);A(max(abs(a)-1.8,abs(p.z-1.)-2.4),WOOD,.04);A(max(length(p.xy-vec2(0,13.))-2.6,abs(p.z)-1.9),AMBERG,.3,1.);A(sph(p-vec3(5.,7.,2.2),1.4),BRASS,.2);A(rbox(p-vec3(0,-1.6,7.),vec3(12,1.8,6.),.8),WALLB,.05);}
void hut(vec3 p,float s,float w,float h){ // a molar with a winter on its roof
  vec3 c=p-vec3(0,h*.5,0);float bd=box(c,vec3(w+16.,h*.5+30.,w*.8+20.));if(bd>24.){A(bd-4.,ENAMEL2);return;}
  float v=c.y/h,tp=1.+max(0.,.25-v)*.2-.05*sin(v*6.);vec3 q=vec3(c.x*tp,c.y,c.z*tp);float d=rbox(q,vec3(w,h*.5,w*.78),w*.42);for(float i=0.;i<4.;i++){vec2 e=vec2(mod(i,2.)*2.-1.,floor(i/2.)*2.-1.);d=smin(d,ell(q-vec3(e.x*w*.5,h*.45+3.*h11(i+s),e.y*w*.4),vec3(w*.52,w*.46,w*.46)),9.);}
  float ck=abs(n3(vec3(q.xy*.05,s))-.5);d+=fbm(p*.07+s)*1.6-.8;A(d*.85,ENAMEL2,.05+.2*(fbm(vec3(p.x*.16,p.y*.035,p.z*.16)+s)-.5)-(ck<.008?.28:0.)-smoothstep(.2,-.5,v)*.12);
  float edge=h*.9-5.*n3(vec3(p.x*.09,s,p.z*.09))+3.*sin(p.x*.3+s);float sn=smax(d-5.2-2.*n3(p*.12),-(p.y-edge),4.);A(sn*.7,SNOW,.04+.1*(fbm(p*.1)-.5));
  float k=floor(p.x/6.);vec3 ic=vec3(mod(p.x,6.)-3.,p.y,p.z);float L=5.+12.*h11(k+s*7.);if(abs(p.x)<w*.86&&p.y<edge+4.&&p.y>edge-22.){float zz=w*.78+3.;A(cone(ic,vec3(0,edge+2.,zz),vec3(0,edge-L,zz),1.9,.3)*.7,GLASS,.2,.12);}
  vec3 m=p-vec3(-w*.45,h+12.,-6);A(rbox(m,vec3(6,17,6),1.),BRICK,(mod(m.y,5.)<1.||mod(m.x+m.z+floor(m.y/5.)*4.,8.)<1.)?-.26:.03);A(ell(m-vec3(0,18.,0),vec3(8.6,4.6,8.6)),SNOW,.1);A(cylY(m-vec3(0,22,0),3.2,3.),CORAL,-.05);}
#ifdef GROUND
void model(vec3 p){
  float y=iceH(p.xz);float front=p.z-60.-4.*sin(p.x*.043+1.)-3.*n3(vec3(p.x*.09,p.y*.08,1.));float walk=abs(p.z-15.-5.*sin(p.x*.016))-15.;
  float top=p.y-y+smoothstep(5.,-4.,walk)*2.4;float g=smax(top,front,6.);g=smax(g,-p.z-44.-5.*sin(p.x*.04),6.);float cut=smoothstep(-5.,-11.,p.y-y);
  // cut open: rods of enamel standing side by side, and under the scalloped line the warm stuff they stand on
  float dej=-66.-9.*abs(sin(p.x*.052))-5.*n3(vec3(p.x*.03,1,1));float wob=p.x+5.*sin(p.y*.05+p.x*.02)+2.*sin(p.y*.13),rod=floor(wob/6.),rr=abs(fract(wob/6.)-.5);
  if(cut<.5)A(g*.75,SNOW,.02+.2*(fbm(vec3(p.xz*.06,1.))-.5)+(walk<0.?-.1+.12*(n3(vec3(p.xz*.4,3.))-.5):0.));else if(p.y>dej)A((g-rr*1.4)*.75,GLASS,-.13+.12*(h11(rod)-.5)+(rr>.42?-.12:0.)+.1*(fbm(p*.1)-.5)+clamp((p.y-y+60.)*.0022,0.,.13),.05);else{float tb=abs(fract((p.x+9.*sin(p.y*.045+p.x*.012))/4.)-.5);A((g-.8*tb)*.75,CATF,-.02+(p.y>dej-2.6?.2:0.)-(tb>.4?.1:0.)+.24*(fbm(vec3(p.x*.03,p.y*.1,2.))-.5)-clamp((dej-p.y)*.005,0.,.16),.06);}
  // snow hanging over the edge, and icicles off that
  float lip=max(max(front-4.6-1.6*n3(vec3(p.x*.12,0,0)),-(front+8.)),-(p.y-y+7.+5.*n3(vec3(p.x*.06,2.,0.))));lip=smax(lip,p.y-y-1.8,3.);A(lip*.7,SNOW,.05);
  if(p.y<y+2.&&p.y>y-44.){float k0=floor(p.x/7.);for(float i=-1.;i<2.;i++){float k=k0+i;if(h11(k+3.)<.35)continue;float x=(k+.5)*7.+3.*(h11(k+9.)-.5),yy=iceH(vec2(x,60.));float zz=62.+4.*sin(x*.043+1.)+3.;A(cone(p,vec3(x,yy-5.,zz),vec3(x,yy-13.-19.*h11(k+5.)*h11(k+5.),zz),2.3,.35)*.75,GLASS,.24,.14);}}
  // the mine's rails, with ties under them
  float ry=y;vec3 r=p-vec3(0,ry,-21.);if(abs(r.z)<16.&&abs(r.y)<10.){A(rbox(vec3(mod(p.x,17.)-8.5,r.y-.6,r.z),vec3(2.6,1.2,11.),.6)*.8,WOODD,.1*sin(p.z));for(float i=-1.;i<2.;i+=2.)A(box(r-vec3(0,2.6,i*6.4),vec3(1e3,1.,.9))*.8,STEEL,.1);}
  cart(p-vec3(-128,iceH(vec2(-128,-20))+2.,-21),1.);cart(p-vec3(206,iceH(vec2(206,-20))+2.,-21),0.);
  cluster(p-vec3(-196,iceH(vec2(-196,44))-2.,44),1.1,1.);cluster(p-vec3(134,iceH(vec2(134,47))-2.,47),.9,4.);cluster(p-vec3(-92,iceH(vec2(-92,49))-1.,49),.5,2.);cluster(p-vec3(282,iceH(vec2(282,40))-2.,40),1.3,3.);cluster(p-vec3(-312,iceH(vec2(-312,38))-2.,38),1.2,5.);cluster(p-vec3(108,iceH(vec2(108,-34))-2.,-34),.7,6.);
  for(float i=0.;i<8.;i++){float x=-250.+i*68.+22.*h11(i+2.);float z=i<4.?38.+8.*h11(i):-32.;vec3 q=p-vec3(x,iceH(vec2(x,z))+1.,z);if(length(q)<24.){A(rock(q,5.+4.*h11(i+7.),i+3.)*.9,WALLB,.05);A(ell(q-vec3(0,4.6,0),vec3(5.4,2.6,5.)),SNOW,.12);}}
  // which way: up to the village, down to the mine
  vec3 s=p-vec3(-74,iceH(vec2(-74,-8)),-6);if(length(s-vec3(0,18,0))<46.){post(s,34.);vec3 b1=s-vec3(3,26,3.);b1.xy=rot(-.1)*b1.xy;A(max(box(b1,vec3(14,4.4,1.3)),(b1.x-9.+abs(b1.y)*1.1)*.7),WOOD,abs(b1.y)>3.4?-.2:(abs(b1.y)<1.5&&mod(b1.x+20.,4.)<2.4&&b1.x<4.&&b1.x>-10.)?-.3:.12);A(ell(b1-vec3(-2,4.8,0),vec3(11.,1.8,2.4)),SNOW,.12);vec3 b2=s-vec3(-2,14.5,3.);b2.xy=rot(.12)*b2.xy;A(max(box(b2,vec3(12,4.,1.3)),(-b2.x-8.+abs(b2.y)*1.1)*.7),WOOD,abs(b2.y)>3.?-.2:.05);A(max(abs(length(b2.xy-vec2(1,-3))-5.)-.8,max(-b2.y-1.,abs(b2.z-1.6)-.8)),STEEL,.05);A(cap(b2,vec3(1,-3,1.8),vec3(1,2.4,1.8),.7),WOODD);}
}
#endif
#ifdef VILLAGE
void model(vec3 p){
  float y=iceH(p.xz)+smoothstep(-56.,-130.,p.z)*14.;A(smax(smax(p.y-y,p.z+26.,10.),-p.z-152.,10.)*.75,SNOW,.2*(fbm(vec3(p.xz*.06,1.))-.5)-.04);
  // the bakery: a striped awning, a big warm window, a sign in the shape of a bun
  vec3 a=p-vec3(-166,2,-76);a.xz=rot(-.16)*a.xz;if(length(a-vec3(0,56,0))<130.){hut(a,1.,44.,94.);hdoor(a-vec3(-20,6,36));vec3 w=a-vec3(15,25,38);A(rbox(w,vec3(14,10.5,2.),1.),WOOD);A(rbox(w-vec3(0,0,1.),vec3(12,8.5,1.6),.6),AMBERG,.2-(abs(w.x)<.9||abs(w.y-2.)<.8?.5:0.),1.);for(float i=0.;i<4.;i++)A(ell(w-vec3(-8.4+i*5.6,-6.,4.),vec3(2.7,1.9,2.)),WOOD,.24);
    vec3 v=w-vec3(0,14,7.);v.yz=rot(-.6)*v.yz;A(rbox(v,vec3(17.5,1.1,8.),.8),mod(floor(v.x/5.+20.),2.)<1.?CORAL:CREAM,.06);A(ell(v-vec3(0,1.8,-3),vec3(16.,1.8,4.8)),SNOW,.1);pane(a-vec3(-18,55,40),6.);pane(a-vec3(17,57,38),6.);
    vec3 s=a-vec3(-41,46,40);A(cap(s,vec3(12,9,-8),vec3(-4,9,0),1.1),WOODD);A(cap(s,vec3(0,9,0),vec3(0,5,0),.5),BRASS);A(ell(s,vec3(8.4,5.8,3.4)),ROPE,.08+(abs(abs(s.x+s.y*.4)-3.)<.7&&s.y>-1.?.25:0.));}
  // the mine: a timber mouth in the hill with a light on in it, and the wheel over the shaft
  vec3 m=p-vec3(24,0,-92);float hill=ell(m-vec3(0,4,-22),vec3(72,60.,40));hill=smin(hill,ell(m-vec3(-38,0,-20),vec3(50,38,34)),20.)+3.*(fbm(p*.06)-.5)*2.;vec2 mm=vec2(m.x+4.,m.y-10.);float mouth=max(max(abs(mm.x)-17.+max(mm.y,0.)*.16,mm.y-25.),-m.z-14.);A(max(hill,-max(mouth,-(m.z+26.)))*.75,m.y>26.+7.*n3(p*.08)-abs(m.x)*.14?SNOW:WALLB,.16*(fbm(p*.09)-.5));
  A(max(mouth,abs(m.z+8.)-1.),INK,-.2+.22*smoothstep(20.,-8.,mm.y),0.);A(ell(m-vec3(-4,11,-5),vec3(12.,10.,2.)),AMBERG,-.05-.02*length(mm),.55);
  vec3 t=m-vec3(-4,10,17.);for(float i=-1.;i<2.;i+=2.)A(cap(t,vec3(i*18.,-14,0),vec3(i*15.4,27,0),2.9),WOOD,.1*sin(t.y));A(rbox(t-vec3(0,28,0),vec3(22,3.2,3.4),.8),WOOD,.05+.1*sin(t.x));A(ell(t-vec3(0,31.6,0),vec3(21.,3.,4.)),SNOW,.12);lit(t-vec3(9.,17.5,2.));A(cap(t,vec3(9,24,2),vec3(9,27,2),.5),ROPE);
  for(float i=-1.;i<2.;i+=2.)A(cap(m-vec3(-4,0,0),vec3(i*6.4,1.4,60),vec3(i*6.4,2,-10),1.),STEEL,.1);
  vec3 h=m-vec3(38,52,-22);for(float i=-1.;i<2.;i+=2.){A(cap(h,vec3(i*22.,-16,0),vec3(i*4.5,58,0),2.4),WOODD,.12);A(cap(h,vec3(i*18.,0,1),vec3(-i*9.,30,1),1.6),WOODD,.05);}A(rbox(h-vec3(0,58,0),vec3(14,2.4,5),.6),WOOD);A(torZ(h-vec3(0,62,5),11.,1.7),BRASS,-.08);for(float i=0.;i<4.;i++){float an=i*.785+.3;vec2 c=vec2(cos(an),sin(an))*10.5;A(cap(h-vec3(0,62,5),vec3(c,0),vec3(-c,0),.8),BRASS,-.12);}A(sph(h-vec3(0,62,6),2.6),BRASS,.1);A(cap(h,vec3(-11,62,5),vec3(-11,-8,5),.6),ROPE);A(ell(h-vec3(0,74,0),vec3(1,1,1)),SNOW);
  vec3 b=p-vec3(170,0,-80);b.xz=rot(.18)*b.xz;if(length(b-vec3(0,60,0))<140.){hut(b,5.,42.,108.);hdoor(b-vec3(4,7,37));pane(b-vec3(-15,56,35),6.);pane(b-vec3(15,78,33),7.5);A(cap(b,vec3(-30,-2,44),vec3(-24,52,36),1.4),WOOD);A(cap(b,vec3(-34,-2,44),vec3(-29,50,36),1.4),CORAL);A(cap(b,vec3(-38,14,45),vec3(-22,18,43),1.),ROPE);}
  vec3 c=p-vec3(-318,-2,-98);if(length(c-vec3(0,50,0))<130.){hut(c,9.,46.,84.);pane(c-vec3(2,54,37),8.);hdoor(c-vec3(-22,7,36));}
  vec3 e=p-vec3(322,-4,-100);if(length(e-vec3(0,50,0))<130.){hut(e,13.,42.,92.);pane(e-vec3(-12,60,34),7.);pane(e-vec3(16,46,34),6.);}
  vec3 f=p-vec3(-72,3,-118);if(length(f-vec3(0,30,0))<90.){hut(f,21.,28.,54.);pane(f-vec3(0,32,24),6.);}
  // a rope from post to post, and a snowman nobody owns up to
  for(float i=0.;i<8.;i++){float x=-118.+i*15.+(i>3.?122.:0.);vec3 q=p-vec3(x,iceH(vec2(x,-40)),-40);if(length(q-vec3(0,12,0))<30.)post(q,20.);}float sx=p.x>0.?mod(p.x-4.,15.)-7.5:mod(p.x+118.,15.)-7.5;A(max(length(vec2(p.y-iceH(vec2(p.x,-40))-16.+(1.-sx*sx/56.)*3.,p.z+38.))-.9,min(max(p.x+73.,-p.x-118.),max(p.x-109.,64.-p.x))),ROPE,.1);
  vec3 z=p-vec3(100,2,-52);if(length(z-vec3(0,14,0))<36.){A(sph(z-vec3(0,7,0),9.4),SNOW,.06);A(sph(z-vec3(0,20.,0),7.),SNOW,.08);A(sph(z-vec3(0,30.,0),5.2),SNOW,.1);A(cone(z,vec3(0,29.6,4),vec3(-6,29,9),1.4,.4),CORAL);for(float i=-1.;i<2.;i+=2.)A(sph(z-vec3(i*2.,31.6,4.4),.9),INK);A(torY(z-vec3(0,25.4,0),5.,1.6),TEAL);A(cylY(z-vec3(0,35.2,0),6.4,.7),INK,.1);A(cylY(z-vec3(0,38.6,0),4.2,3.4),INK,.1);}
}
#endif
#ifdef FAR
void model(vec3 p){ // the mountains: every one of them somebody's tooth
  float g0=floor(p.x/84.);A(p.y-4.-10.*n3(vec3(p.x*.02,1.,p.z*.03)),WALLB,.0);
  for(float i=-1.;i<2.;i++){float k=g0+i,s=h11(k+5.);vec3 q=p-vec3((k+.5)*84.+24.*(s-.5),0,-20.-70.*h11(k+8.));float H=96.+84.*s;float an=atan(q.z,q.x);float wv=1.+.12*sin(an*3.+k)+.07*sin(an*7.);float d=(length(q.xz)*wv-(H-q.y)*.56-9.)*.7;d=smin(d,(length(q.xz-vec2(26.+14.*s,4.))*wv-(H*(.72+.2*h11(k+3.))-q.y)*.62-8.)*.7,16.);d=smax(d,(q.y-H+6.)*.7,14.);d+=6.*(fbm(vec3(p*.03)+k)-.5);float line=H*.5+10.*sin(an*5.+k)+16.*(n3(p*.07)-.5);A(d*.8,q.y>line?SNOW:WALLB,.24*(fbm(p*vec3(.05,.02,.05))-.5)+(q.y>line?0.:-.04));
    if(s>.35){vec3 b=p-vec3((k+.3)*84.,4,62.-14.*s);for(float j=0.;j<4.;j++){float a=j*2.1+k;A(shard(b,vec3(cos(a)*7.*step(.5,j),-6,0),vec3(cos(a)*17.*step(.5,j),(j<.5?62.:26.+18.*h11(j+k)),0),j<.5?8.:5.4,j+k),GLASS,-.02+.12*sin(j*2.+k),.22);}}
    vec3 o=p-vec3((k+.72)*84.,0,30.-10.*s);if(length(o-vec3(0,14,0))<40.){float hh=20.+10.*s;float t=rbox(o-vec3(0,hh*.5,0),vec3(11,hh*.5,9),5.);t=smin(t,min(sph(o-vec3(-5,hh-1.,1),5.6),sph(o-vec3(5,hh-1.5,1),5.6)),4.);A(t*.85,ENAMEL2,-.1);A(max(t-2.,-(o.y-hh*.86-1.4*sin(o.x)))*.8,SNOW,.04);A(max(length(o.xy-vec2(1.,hh*.46))-2.6,abs(o.z-9.4)-1.),AMBERG,.3,.95);}}
}
#endif
#ifdef CEIL
void model(vec3 p){ // the edge of the roof: ice, and what hangs off it. Between it and the mountains is the sky
  float l=p.y-16.*sin(p.x*.011+1.)-12.*n3(vec3(p.x*.025,1.,p.z*.03))-smoothstep(260.,60.,abs(p.x-20.))*16.;float d=smax(-l,abs(p.z)-34.,22.);A(d*.7,SNOW,.2*(fbm(p*.05)-.5)-.16);
  float k0=floor(p.x/19.);for(float i=-1.;i<2.;i++){float k=k0+i,s=h11(k+11.);float x=(k+.5)*19.+8.*(s-.5);float yy=16.*sin(x*.011+1.)+smoothstep(260.,60.,abs(x-20.))*16.+8.;float z=20.*h11(k+4.)-4.;float L=14.+54.*s*s;A(cone(p,vec3(x,yy+4.,z),vec3(x+2.*sin(k),yy-L,z),5.4+4.*s,.6)*.75,GLASS,-.02+.1*sin(p.y*.35+k),.1);A(cone(p,vec3(x+7.,yy+4.,z+6.),vec3(x+7.,yy-L*.45,z+6.),3.4,.4)*.75,GLASS,.06,.1);}
}
#endif
#ifdef FORE
void model(vec3 p){ // soft shapes close to the lens
  cluster(p-vec3(-262,-16,0),2.6,1.);cluster(p-vec3(-204,-22,6),1.5,3.);cluster(p-vec3(246,-18,0),2.1,4.);cluster(p-vec3(300,-14,0),3.,2.);
  float y=6.*sin(p.x*.02)+8.*n3(vec3(p.x*.03,1,1))+smoothstep(120.,330.,abs(p.x))*28.-30.;A(max(p.y-y,abs(p.z)-20.)*.7,SNOW,-.1);}
#endif
#ifdef GARLAND
void model(vec3 p){float x=p.x/92.,sag=-22.*(1.-x*x);if(abs(p.y-sag)>17.){A(abs(p.y-sag)-14.,ROPE);return;}
  A(max(length(vec2(p.y-sag,p.z))-.8,abs(p.x)-92.),ROPE,.1);float c=floor(p.x/11.5),l=p.x-(c+.5)*11.5,k=mod(c+40.,3.);if(abs((c+.5)*11.5)<90.){float y0=-22.*(1.-pow((c+.5)*11.5/92.,2.));vec3 f=vec3(l,p.y-y0,p.z);
    if(k<1.){A(cap(f,vec3(0),vec3(0,-3,0),.6),WOODD);A(ell(f-vec3(0,-6.,0),vec3(2.9,3.6,2.9)),AMBERG,.4,1.);A(cylY(f-vec3(0,-2.9,0),1.8,.7),BRASS);}
    else if(k<2.){A(shard(f,vec3(0,-1,0),vec3(0,-11.,0),2.6,sin(P[0]+c)),GLASS,.24,.3);A(sph(f-vec3(0,-1,0),1.2),BRASS);}
    else{f.xz=rot(.5*sin(P[0]+c))*f.xz;for(float i=0.;i<3.;i++){vec3 g=f-vec3(0,-6.4,0);g.xy=rot(i*1.047)*g.xy;A(cap(g,vec3(0,-4.6,0),vec3(0,4.6,0),.8),WHITE,.1);for(float j=-1.;j<2.;j+=2.)A(cap(vec3(abs(g.x),g.y*j,g.z),vec3(0,2.4,0),vec3(1.8,4.2,0),.6),WHITE,.1);}A(cap(f,vec3(0),vec3(0,-2,0),.4),ROPE);}}}
#endif
#ifdef MAP
// the mountain cut down the middle: snow and the village on top, the shaft down through the enamel, galleries in it, and the warm part at the bottom nobody was meant to dig to
void lampm(vec3 p){A(ell(p,vec3(1.9,2.5,1.9)),AMBERG,.4,1.);A(cylY(p-vec3(0,2.8,0),2.,.6),BRASS);A(cap(p,vec3(0,3,0),vec3(0,8,0),.5),WOODD);}
void hutm(vec3 p,float s){vec3 q=p/s;float d=rbox(q-vec3(0,9,0),vec3(9,9,7),4.);for(float i=-1.;i<2.;i+=2.)d=smin(d,ell(q-vec3(i*4.6,17.,0),vec3(5.,4.4,6.)),3.);A(d*s,ENAMEL2,.1);A(max(d-1.6,-(q.y-14.6-sin(q.x)))*s*.8,SNOW,.12);A(max(length(q.xy-vec2(3.6,9.))-2.4,abs(q.z-7.)-1.)*s,AMBERG,.3,1.);A(max(max(abs(q.x+3.2)-2.4,abs(q.y-3.8)-3.8),abs(q.z-7.)-1.)*s,TEAL,.1);}
void model(vec3 p){p/=.84;float Y=-p.y;
  // the way: a shaft that wanders, with a room off it at every other stop
  float sx=26.*sin(Y*.026+.4)*smoothstep(-10.,40.,Y);float hol=abs(p.x-sx)-17.-3.*sin(Y*.11);for(float i=0.;i<9.;i++){float s=mod(i,2.)*2.-1.,y=-34.-i*29.;hol=smin(hol,ell(vec3(p.x-s*32.,p.y-y-8.,0),vec3(39.,14.5,30.)),10.);}
  hol=smin(hol,ell(vec3(p.x,p.y+272.,0.),vec3(74.,26.,30.)),12.);hol+=2.6*(n3(vec3(p.xy*.09,1.))-.5);
  float top=p.y-4.-16.*exp(-p.x*p.x*.00016)+3.*sin(p.x*.06);float dej=205.+9.*sin(p.x*.05)-p.x*p.x*.0024;
  float rk=smax(max(top,p.z-14.),-hol,5.);float wob=p.x+4.*sin(p.y*.05)+p.x*p.y*.0006,rr=abs(fract(wob/6.)-.5);bool snowy=top>-7.;
  if(snowy)A(rk*.8,SNOW,.05);else if(Y<dej)A((rk-rr)*.75,GLASS,-.2+.12*(h11(floor(wob/6.))-.5)+(rr>.42?-.1:0.)+.1*(fbm(p*.07)-.5)-Y*.0004,.14);else A(rk*.75,CATF,-.2+(Y<dej+4.?.22:0.)-(abs(fract(p.x/5.+.4*sin(p.y*.05))-.5)>.4?.1:0.)+.18*(fbm(p*.05)-.5),.05);
  A((p.z+15.-2.*n3(vec3(p.xy*.08,2.)))*.8,Y<dej?WALLB:BARK,-.42+.12*(fbm(vec3(p.xy*.06,1.))-.5));A(ell(p-vec3(0,-296,-10),vec3(60,26,8)),CORAL,.05+.1*sin(p.x*.2),.5);
  // planks to walk on, a lamp by every other one, crystals nobody has got to yet
  for(float i=0.;i<9.;i++){float s=mod(i,2.)*2.-1.,y=-34.-i*29.;vec3 q=p-vec3(s*34.,y,2.);if(length(q)>50.){A(length(q)-42.,WOOD);continue;}
    A(rbox(q-vec3(0,-3.,0),vec3(29,1.8,10),.8),WOOD,.06+(mod(q.x+60.,9.)<1.?-.25:0.));for(float j=-1.;j<2.;j+=2.)A(cap(q,vec3(j*22.,-4,6),vec3(j*22.,-13,5),1.4),WOODD);if(mod(i,2.)<1.||i==5.)lampm(q-vec3(s*18.,8,4));
    for(float j=0.;j<3.;j++){vec3 b=vec3(s*(24.+j*5.)*(i<8.?1.:.6),-1.,-6.+j*3.);A(shard(q,b,b+vec3(s*3.*(j-.6),9.+7.*h11(i*3.+j),1.),2.8,j+i),i<6.?GLASS:AMBERG,.14,.25);}}
  hutm(p-vec3(66,11,0),1.05);hutm(p-vec3(90,2,3),.8);hutm(p-vec3(-86,4,3),.95);
  vec3 h=p-vec3(-18,17,-2);for(float i=-1.;i<2.;i+=2.)A(cap(h,vec3(i*13.,-6,0),vec3(i*3.,34,0),1.6),WOODD,.1);A(cap(h,vec3(-9,8,1),vec3(5.5,24,1),1.),WOODD);A(cap(h,vec3(9,8,1),vec3(-5.5,24,1),1.),WOODD);A(torZ(h-vec3(0,37,3),7.,1.3),BRASS);for(float i=0.;i<3.;i++){float a=i*1.047+.3;A(cap(h-vec3(0,37,3),vec3(cos(a),sin(a),0)*6.6,-vec3(cos(a),sin(a),0)*6.6,.6),BRASS,-.1);}A(cap(h,vec3(7,37,3),vec3(9,-20,3),.5),ROPE);
  R.x*=.84;}
#endif
