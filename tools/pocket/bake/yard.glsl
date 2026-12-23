// Outside the practice, in pieces, so nothing has a season baked into it (src/boards/pocket/world/yard.js puts them together). Comes after clinic.glsl.
// The ground's three grasses (LEAF, MOSS, PINE) and the trees' leaves (LEAF, TUFT) are only names: each season swaps in its own colors, or snow.
#define STREET 296.
#define QUAY 356.
float land(vec2 q){return -9.+2.2*n3(vec3(q*.03,1.))+.8*n3(vec3(q*.12,4.));}
#ifdef GROUND2
void model(vec3 p){
  float flat1=smoothstep(26.,8.,abs(p.z-326.)-22.);float y=mix(land(p.xz),-9.,flat1);
  float pth=length(vec2(p.x-54.-3.*sin(p.z*.04-6.),max(0.,abs(p.z-232.)-62.)))-10.;
  // water, past the wall of the quay
  if(p.z>QUAY-14.){float w=n3(vec3(p.x*.045+3.*n3(vec3(p.xz*.02,1.)),p.z*.17,2.)),g=n3(vec3(p.xz*.014,4.));A((p.y+27.)*.8,BLUEG,(w>.74&&g>.5?.26:w>.6?.03:w<.3?-.13:-.07)+.1*(g-.5));}
  // the quay: big stones, an edge of planks, and a landing that runs out over the water
  {vec3 q=p-vec3(0,0,QUAY);float st=mod(floor(p.y/7.),2.)*9.;A(max(p.z-QUAY,-(p.z-QUAY+16.))+0.>0.&&p.y>-9.?1e3:inBox(p,vec3(-1500,-60,QUAY-16.),vec3(1500,-9.4,QUAY)),STONE,(mod(p.x+st,18.)<1.||mod(p.y,7.)<1.)?-.3:.1*(h21(vec2(floor((p.x+st)/18.),floor(p.y/7.)))-.5));A(inBox(p,vec3(-1500,-10,QUAY-5.),vec3(1500,-6.6,QUAY+2.)),WOOD,mod(p.x,14.)<1.?-.25:.1*(h11(floor(p.x/14.))-.3));}
  if(p.x>150.&&p.x<206.){A(inBox(p,vec3(164,-13,QUAY-2.),vec3(192,-10,QUAY+74.)),WOOD,mod(p.z,6.)<.9?-.28:.16*(h11(floor(p.z/6.)+3.)-.4));for(float i=0.;i<4.;i++)for(float s=0.;s<2.;s++)A(cap(p,vec3(164.+s*28.,-46,QUAY+6.+i*21.),vec3(164.+s*28.,-4.,QUAY+6.+i*21.),1.7),WOODD,p.y>-6.5?.3:0.);}
  if(p.z<QUAY-3.){
    // the street: cobbles between two curbs
    float rd=abs(p.z-318.)-18.;
    if(rd<0.){vec2 g=p.xz/vec2(7.,5.);g.x+=mod(floor(g.y),2.)*.5;vec2 c=floor(g),f=fract(g)-.5;A(rbox(vec3(f.x*7.,p.y+11.4,f.y*5.),vec3(3.2,1.4,2.2),1.)*.7,ASPH,.16*(h21(c)-.5)+(abs(abs(p.z-318.)-8.)<2.4?.07:0.));A((p.y+11.2)*.8,ASPH,-.3);}
    float kerb=abs(rd-1.6)-1.6;A(max(kerb,p.y+7.6)*.8,STONE,mod(p.x,13.)<.9?-.25:.05);
    float dr=y-smoothstep(3.,-2.,pth)*2.2-smoothstep(1.,-1.,rd)*8.;
    float a=n3(vec3(p.xz*.045,5.)),b=n3(vec3(p.xz*.05,9.)),t=h21(floor(p.xz*.55)),m=a>.56?LEAF:b>.5?MOSS:PINE;
    A((p.y-dr)*.75,m,.05+.1*(fbm(vec3(p.xz*.05,3.))-.5)+(t>.965?.16:t<.05?-.13:0.));
    if(pth<2.&&p.z<STREET+3.){vec2 g=p.xz/vec2(8.,6.5);g.x+=mod(floor(g.y),2.)*.5;vec2 c=floor(g),f=fract(g)-.5;A(rbox(vec3(f.x*8.,p.y-y+1.2,f.y*6.5),vec3(3.4,1.4,2.7),1.)*.75,PATH,.1*(h21(c)-.5));}}
}
#endif
#ifdef PINET
// the snow on it is swapped for its own green when there isn't any
void model(vec3 p){vec3 q=p;A(cylY(q-vec3(0,4,0),3.,6.),BARK);for(float i=0.;i<4.;i++){float y=10.+i*11.,r=19.-i*4.2;vec3 k=q-vec3(0,y,0);float a=atan(k.z,k.x)+P[0];float rr=length(k.xz);float sk=r+1.6*sin(a*7.+i*2.);float d=max(rr-sk*clamp(1.-k.y/17.,0.,1.),-(k.y+2.5-rr*.12+1.2*sin(a*7.+i*2.)))*.6;d=max(d,k.y-15.5);float sn=smoothstep(.45,.62,n3(vec3(k.x*.22+P[0]*9.,k.y*.2,k.z*.22))+clamp(k.y*.03,0.,.3)-rr*.004);A(d,sn>.5?SNOW:PINE,sn>.5?.05:.12*sin(a*14.)-.03);}}
#endif
#ifdef OAK
// P: 0 which tree, 1 bare (2: with snow along its branches), 2 how tall
void model(vec3 p){float s=P[0],bare=P[1];vec3 q=p/P[2];float d;
  A(cone(q,vec3(0,-1,0),vec3(1.5*sin(s),20,1),3.2,1.9),BARK,.1*sin(atan(q.z,q.x)*5.+q.y*.3));for(float i=0.;i<3.;i++){float a=i*2.1+s;A(cone(q,vec3(cos(a)*1.5,1.5,sin(a)*1.5),vec3(cos(a)*6.,-1.,sin(a)*6.),1.6,.6),BARK,-.05);}
  for(float i=0.;i<9.;i++){float a=i*2.4+s*3.,k=i<8.?8.+7.*h11(i+s*7.):0.,y=i<8.?25.+17.*h11(i*3.+s*5.):47.;vec3 c=vec3(cos(a)*k,y,sin(a)*k);
    if(bare>.5||i<3.)A(cone(q,vec3(1.5*sin(s)*.8,12.+i,1),c+vec3(0,bare>.5?7.:0.,0),1.5,.5),BARK,.05);
    if(bare>.5){for(float j=0.;j<3.;j++){float b=a+(j-1.)*1.1;vec3 m=mix(vec3(1,14.+i,1),c+vec3(0,7,0),.55+j*.14),e=m+vec3(cos(b)*6.5,5.+3.*h11(i+j),sin(b)*6.5);A(cone(q,m,e,.8,.35),BARK,.1);if(bare>1.5)A(cap(q,mix(m,e,.2)+vec3(0,.9,0),e+vec3(0,.8,0),.75),SNOW,.15);}if(bare>1.5)A(cap(q,mix(vec3(1,12.+i,1),c+vec3(0,7,0),.35)+vec3(0,1.4,0),c+vec3(0,8,0),.95),SNOW,.12);}
    else{vec3 v=q-c;float r=i<8.?9.+3.*h11(i+s):10.;d=ell(v,vec3(r,r*.8,r))-1.7*n3(q*.55+s*3.)-.9*n3(q*1.3);float f=n3(q*.62+vec3(s*7.,0,3)),g=h31(floor(q*.7));A(d*.62,f>.6?TUFT:LEAF,(g>.86?.2:g<.12?-.18:0.)+.1*(f-.5)+.12*clamp(v.y/r,-1.,1.));}}
  R.x*=P[2];}
#endif
#ifdef BUSH
void model(vec3 p){for(float i=0.;i<4.;i++){float a=i*1.7+P[0];vec3 v=p-vec3(cos(a)*5.,4.5+1.5*h11(i+P[0]),sin(a)*4.);float f=n3(p*.8+P[0]*5.),g=h31(floor(p*.8));A((ell(v,vec3(6.4,5.6,6.))-1.4*n3(p*.7))*.65,f>.62?TUFT:LEAF,(g>.86?.2:g<.12?-.16:0.)+.1*clamp(v.y/5.,-1.,1.));}}
#endif
#ifdef LAMP2
void model(vec3 q){A(cylY(q-vec3(0,2,0),2.8,2.),INK,.1);A(cylY(q-vec3(0,20,0),1.2,18.),INK,.12);A(cylY(q-vec3(0,42,0),3.4,4.4),AMBERG,.4,1.);for(float k=0.;k<4.;k++){vec2 g=vec2(cos(k*1.571),sin(k*1.571))*3.6;A(cap(q,vec3(g.x,37.6,g.y),vec3(g.x,46.4,g.y),.6),INK,.1);}A(cone(q,vec3(0,47,0),vec3(0,50,0),5.4,1.6)*.8,INK,.15);A(cone(q,vec3(0,49.4,0),vec3(0,51.6,0),4.8,1.6)*.8,SNOW,.1);A(cylY(q-vec3(0,37.4,0),4.,.8),INK,.15);}
#endif
#ifdef FENCE
// seven pickets, to be put end to end
void model(vec3 p){vec3 k=vec3(mod(p.x,9.)-4.5,p.y,p.z);float e=max(-p.x,p.x-63.);A(max(rbox(k-vec3(0,6,0),vec3(1.8,7,1.1),.4),e),WHITE,-.12);A(max(rbox(k-vec3(0,13.6,0),vec3(2.2,1.,1.5),.8),e),SNOW,.12);A(max(box(vec3(0,p.y-7.,p.z+1.2),vec3(9,1.2,.8)),e),WHITE,-.18);}
#endif
#ifdef LOT
// an empty lot, staked out with string
void model(vec3 p){vec3 q=p-vec3(42,2,42);vec3 a=vec3(abs(q.x)-36.,q.y,abs(q.z)-36.);A(rbox(a-vec3(0,3,0),vec3(1.4,8,1.4),.4),WOOD,.1);A(rbox(a-vec3(0,11,0),vec3(2,1,2),.7),SNOW,.1);A(min(length(vec3(max(a.x,0.),a.y-7.,a.z)),length(vec3(a.x,a.y-7.,max(a.z,0.))))-.6,ROPE,.1);}
#endif
#ifdef SIGN
void model(vec3 q){A(min(cap(q,vec3(-9,0,0),vec3(-9,26,0),1.3),cap(q,vec3(9,0,0),vec3(9,26,0),1.3)),WOODD);rb(q,vec3(-13,11,-1.6),vec3(13,28,1.6),.8,WOOD,max(abs(q.x)-11.4,abs(q.y-19.5)-7.)>0.?.16:-.08);vec2 u=q.xy-vec2(0,20);float t=min(length((u-vec2(0,1.6))/vec2(5.,3.6)),min(length((u-vec2(2.4,-2.6))/vec2(1.7,3.6)),length((u+vec2(2.4,2.6))/vec2(1.7,3.6))));A(max(max((t-1.)*2.,abs(q.z-1.8)-.8),-1e3)*.7,ENAMEL,.25);A(rbox(q-vec3(0,29.2,0),vec3(13.6,1.8,2.6),1.4),SNOW,.12);}
#endif
#ifdef MAILBOX
void model(vec3 q){A(cap(q,vec3(0,0,0),vec3(0,10,0),1.2),WOODD);A(cap(q,vec3(0,13,-4),vec3(0,13,4),3.8),CORAL,.08+(abs(q.z-6.)<.8?-.2:0.));A(cap(q,vec3(3.8,13,1),vec3(3.8,19,1),.6),BRASS,.2);A(rbox(q-vec3(0,17,0),vec3(2.8,1.2,6),1.),SNOW,.12);}
#endif
#ifdef LIGHTH
// the lighthouse, out on its rock
void model(vec3 p){A(rock(p-vec3(0,-6,0),21.,3.)*.8,STONE,-.05);A(rock(p-vec3(15,-9,6),11.,8.)*.8,STONE,-.1);float y=p.y;A(cone(p,vec3(0,2,0),vec3(0,62,0),10.,6.4)*.9,mod(y+4.,26.)<13.?WHITE:CORAL,-.06);A(cylY(p-vec3(0,69,0),9.,1.2),INK,.15);A(cylY(p-vec3(0,76,0),5.2,6.),AMBERG,.4,1.);for(float i=0.;i<6.;i++){float a=i*1.047;A(cap(p,vec3(cos(a)*5.6,70,sin(a)*5.6),vec3(cos(a)*5.6,82,sin(a)*5.6),.6),INK,.1);A(cap(p,vec3(cos(a)*8.6,69,sin(a)*8.6),vec3(cos(a)*8.6,74,sin(a)*8.6),.45),INK,.1);}A(torY(p-vec3(0,74,0),8.6,.5),INK,.1);A(cone(p,vec3(0,83,0),vec3(0,91,0),7.4,.8)*.8,CORAL,.05);A(sph(p-vec3(0,93,0),1.5),BRASS,.2);
  rb(p,vec3(-3,3,7),vec3(3,13,11.4),1.,WOODD,.05);for(float i=0.;i<2.;i++)rb(p,vec3(-1.8,28.+i*20.,5.),vec3(1.8,33.+i*20.,9.4-i*1.6),.6,AMBERG,.3);}
#endif
#ifdef BOAT
// P: 0 bob, 1 which: a fishing boat, or one under sail
void model(vec3 p){p.y-=.8*sin(P[0]);p.xy=rot(.05*sin(P[0]+.8))*p.xy;vec3 h=p;h.x/=1.+.012*p.y;float u=min(abs(p.x+1.)/20.,1.),w=6.4*sqrt(1.-pow(u,2.6)),e=abs(p.x+1.)-19.6;float d=max(max(max(abs(p.z)-w,p.y-4.-.0045*p.x*p.x),-p.y-3.),e)*.6;A(d,P[1]<.5?CORAL:TEAL,p.y>2.4+.0045*p.x*p.x?.35:-.02);A(max(max(abs(p.z)-w+1.2,abs(p.y-4.2-.0045*p.x*p.x)-.5),e+1.)*.6,WOOD,.1);
  if(P[1]<.5){rb(p,vec3(-9,4,-4),vec3(2,15,4),.8,WHITE,-.08);rb(p,vec3(-10.4,14.6,-5),vec3(3.4,16.6,5),.6,CORAL,.12);rb(p,vec3(-6,8,3),vec3(0,12.6,4.6),.4,BLUEG,.2);rb(p,vec3(1,8,-3),vec3(2.6,12.6,3),.4,BLUEG,.2);A(cap(p,vec3(-4,16,0),vec3(-4,26,0),.7),WOODD);A(sph(p-vec3(-4,27,0),1.5),AMBERG,.4,1.);for(float i=0.;i<3.;i++)A(torY((p-vec3(9.+i*.8,5.4+i*1.1,0)),2.6,.8),ROPE,.1);}
  else{A(cap(p,vec3(1,3,0),vec3(1,46,0),.9),WOOD,.1);A(cap(p,vec3(1,8,0),vec3(-17,8.6,0),.7),WOOD,.1);vec3 s=p-vec3(0,0,3.*sin(clamp((p.y-9.)/34.,0.,1.)*3.14));float t=max(max(p.x-.2,9.6-p.y),dot(p.xy-vec2(.2,44.),normalize(vec2(-34.,17.))));A(max(t,abs(s.z)-.5)*.55,WHITE,mod(p.y,9.)<.9?-.25:-.06);float j=max(max(1.6-p.x,7.-p.y),dot(p.xy-vec2(1.8,40.),normalize(vec2(32.,15.))));A(max(j,abs(s.z)-.5)*.55,CREAM,-.02);}
}
#endif
#ifdef SNOWCAP
// snow on top of a wall that runs away from the corner at 0,0 along +z. P: 0 which stretch of it, 1 it turns the corner
void model(vec3 q){float k=P[0],o=k*84.;vec3 w=q;float sn=rbox(w-vec3(-2.,48.8+1.2*sin((w.z+o)*.16+k*2.),40),vec3(4.6,2.6,47),1.6);A(max(sn,w.z-84.)*.9,SNOW,.12);for(float i=0.;i<5.;i++)A(cone(q,vec3(1.9,46.,8.+i*16.5+4.*h11(i+k)),vec3(2.1,41.-3.*h11(i*2.+k),8.+i*16.5+4.*h11(i+k)),1.,.2),GLASS,.2);
  if(P[1]>.5){vec3 v=q.zyx;float s2=rbox(v-vec3(-2.,48.8+1.2*sin((v.z)*.16+2.),40),vec3(4.6,2.6,47),1.6);A(max(s2,v.z-84.)*.9,SNOW,.12);}}
#endif
