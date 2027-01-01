// Old Calculus: years of tartar, one layer over another, that stood up one day. P[11] is how far its fists are over its head
float slab(vec3 p,vec3 r,float s){float d=rbox(p,r,min(r.y,min(r.x,r.z))*.62);for(float i=0.;i<5.;i++){vec3 n=normalize(vec3(h11(s+i)-.5,(h11(s+i+31.)-.5)*.7,h11(s+i+67.)-.5));d=smax(d,dot(p,n)-dot(abs(n),r)*(.72+.14*h11(s+i*3.)),1.6);}return d;}
void crust(float d,vec3 p,float s,float b0){ // the layers show at the sides, and lichen and cracks over them
  float y=p.y+2.4*n3(p*.09+s)+p.x*.05,band=fract(y/8.5),b=b0+.2*(fbm(p*.12+s)-.5)+(band<.14?-.3:band<.3?.1:0.),m=STONE;if(h11(floor(y/8.5)+s)>.62){m=BONE;b-=.12;}float ck=abs(n3(vec3(p.xy*.075,s))-.5);if(ck<.012)b-=.3;if(n3(p*.17+s*3.)>.76){m=MOSS;b=.12*(n3(p*.9)-.3);}A(d*.72,m,b);}
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],up=P[11],w=P[12];p.x-=P[7]*p.y*.36;p.y/=1.-sq*.2;p.xz/=1.+sq*.1;float br=sin(t)*.9;p.x-=w*sin(p.y*.2+t*4.)*1.4;
  // feet, a skirt of rubble, the trunk in three slabs
  for(float i=-1.;i<2.;i+=2.)crust(smax(slab(p-vec3(i*21.,7,4.+i*2.),vec3(14.5,9.5,16.),i+4.),-(p.y-.2),1.),p,i+9.,-.08);
  float tr=smin(slab(p-vec3(0,27,0),vec3(33,16,24),2.),slab(p-vec3(1,49.+br*.5,-2),vec3(41,18.5,28),7.),5.);tr=smin(tr,slab(p-vec3(2,67.+br,-6),vec3(33,12.,23),13.),4.);crust(tr,p,1.,.03);
  // shoulders like boulders, arms like fence posts, fists like anvils
  for(float i=-1.;i<2.;i+=2.){float re=i<0.?P[5]:P[6];vec3 sh=vec3(i*40.,59.+br,2.),el=sh+vec3(i*(9.-up*5.),-19.+re*17.+up*29.,6.+re*5.),fi=el+vec3(i*2.-(i<0.?re*30.:-re*9.)-i*up*13.,-20.+re*26.+up*41.,9.+re*4.);
    crust(slab(p-sh,vec3(17.,14.5,17.),i*3.+21.),p,i+15.,.08);crust(cone(p,sh,el,9.5,8.),p,5.,-.08);crust(cone(p,el,fi,8.,10.),p,6.,-.02);crust(slab(p-fi,vec3(14.,12.5,13.5),i*5.+33.),p,i+27.,.07);
    for(float k=-1.;k<2.;k++)A(max(abs(p.x-fi.x-k*7.)-.8,sph(p-fi-vec3(0,-3.,9.),8.5)),INK,.05);}
  // the head sits low between them, all brow
  vec3 h=p-vec3(-5.,69.+br*1.2,20.);h.xy=rot(P[7]*.2)*h.xy;float hd=slab(h,vec3(20.,14.5,15.),41.);hd=smin(hd,slab(h-vec3(-1.,-9.-mo*5.,4.),vec3(16.,6.5,12.),43.),2.);float cav=ell(h-vec3(-1.5,-5.-mo*2.5,16.),vec3(12.,1.6+mo*6.,9.));hd=smax(hd,-cav,1.2);crust(hd,p,31.,.1);A(max(cav+.8,hd-9.),INK,-.35);
  for(float i=0.;i<4.;i++){float x=-9.5+i*5.2;A(slab(h-vec3(x,-10.5-mo*7.,16.6),vec3(2.3,3.2+h11(i)*1.6,2.),i+3.),TOOTHY,-.05);}
  for(float i=-1.;i<2.;i+=2.){vec3 e=h-vec3(-1.5+i*8.6,3.4,13.4);float r=4.6*(1.-P[3]*.5);A(ell(e,vec3(6.4,5.4,3.6)),INK,-.25);float gl=max(ell(e-vec3(P[8]*2.,P[9]*1.4,2.2),vec3(r*.82,r*.74,2.6)),(e.y-3.6*(1.-P[3]*1.5)));A(gl,AMBERG,-.12,.5);A(ell(e-vec3(P[8]*2.6,P[9]*1.4-.4,4.2),vec3(1.5,1.9,1.4)),INK,-.3);
    vec3 bw=h-vec3(-1.5+i*9.,9.6-P[4]*1.6,14.5);bw.xy=rot(-i*(.12+P[4]*.5))*bw.xy;float bd=ell(bw,vec3(10.5,3.8,6.));bd+=(n3(bw*vec3(.5,.5,.5)+i)-.5)*2.6;A(bd*.7,MOSS,.3*(n3(bw*.9)-.5)+.02);}
  // a beard of moss and drips, and what has grown on it since: a sapling, ivy, a toadstool, somebody's old brush
  float be=ell(h-vec3(-1.5,-19.-mo*6.,13.),vec3(13.,11.5,7.5));be+=(n3(h*vec3(.6,.14,.6))-.5)*6.;A(be*.6,MOSS,.3*(n3(h*vec3(1.,.2,1.))-.5));
  float ca=ell(p-vec3(8,80.+br,-8),vec3(31,7.5,20));ca+=(n3(p*vec3(.5,.2,.5))-.5)*6.;A(ca*.65,MOSS,.28*(n3(p*vec3(.9,.3,.9))-.42));float sm=ell(p-vec3(43,72.5+br,-1),vec3(14.,4.4,13.));sm+=(n3(p*.5)-.5)*4.;A(sm*.7,MOSS,.25*(n3(p*.9)-.4));
  vec3 s=p-vec3(24,84.+br,-10);float sw=sin(t+.5)*1.8;A(min(cone(s,vec3(0),vec3(3,14,0),2.6,1.8),cone(s,vec3(3,14,0),vec3(8.+sw,22,1),1.8,1.)),BARK,.05);A(cone(s,vec3(2,10,0),vec3(-6.+sw*.6,18,2),1.5,.9),BARK);float lf=1e3;for(float i=0.;i<6.;i++){vec3 c=vec3(i<3.?8.+sw:-6.+sw*.6,i<3.?23.:19.,i<3.?1.:2.)+vec3(cos(i*2.3)*5.5,sin(i*1.9)*3.4,sin(i*2.7)*4.5);lf=min(lf,ell(s-c,vec3(5.4,4.1,5.)));}lf+=(n3(s*.7)-.5)*2.2;A(lf*.7,LEAF,.32*(n3(s*.7)-.45));
  vec3 mu=p-vec3(-44,73.+br,8);A(cone(mu,vec3(0,-4,0),vec3(-1,5,0),2.4,1.9),CREAM);A(max(ell(mu-vec3(-1,5,0),vec3(7.5,6.2,7.5)),-(mu.y-4.4)),CAPT,.02);for(float i=0.;i<4.;i++)A(sph(mu-vec3(-1.+cos(i*1.7)*4.6,9.6-abs(sin(i))*1.2,sin(i*1.7)*4.6+1.),1.2),CREAM,.15);
  vec3 bs=p-vec3(33,35,27);bs.xy=rot(-.85)*bs.xy;A(cone(bs,vec3(0,-6,0),vec3(0,15,2),2.,1.7),CORAL);A(rbox(bs-vec3(0,20,2.4),vec3(2.3,5.6,1.4),1.1),CORAL,.08);A(box(bs-vec3(0,20,5.4),vec3(1.9,4.4,2.)),WHITE,mod(floor(bs.y*.8),2.)<1.?-.25:-.05);
}
