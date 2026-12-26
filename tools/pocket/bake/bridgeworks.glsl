// The Bridgeworks: a harbor where everything that had to be replaced was replaced in gold. Baked in WALLB (porcelain), BRASS (gold), GLASS (water) and STONE (the quay): the place swaps those for its sore or its healed colors
#define NEAR(q,r) if(length(q)>r){A(length(q)-r+7.,INK);}else
float wave(vec2 q){return .8*sin(q.x*.11+q.y*.3)+.6*sin(q.x*.27-q.y*.17+2.);}
float ripple(vec2 q){return .16*step(.72,sin(q.x*.16+2.6*sin(q.y*.13))*sin(q.y*.52+q.x*.03));}
float blocks(vec2 q,float w,float h,float s,out float mor){float row=floor(q.y/h);float x=q.x+mod(row,2.)*w*.5+3.*h11(row+s);vec2 f=vec2(mod(x,w),mod(q.y,h));mor=step(f.x,1.3)+step(f.y,1.2);mor=min(mor,1.);return h21(vec2(floor(x/w),row+s))-.5;}
float cog(vec2 q,float r,float n,float t,float a){float l=length(q),g=atan(q.y,q.x)+a;return (l-r-t*smoothstep(-.35,.35,cos(g*n)))*.75;}
// the thing they make here: a molar's crown, margin down, w across and h high
float crown(vec3 p,float w,float h){vec2 q=p.xz;float l=pow(dot(q*q,q*q),.25);float u=clamp(p.y/h,0.,1.);float an=atan(q.y,q.x);float gr=smoothstep(.2,.0,abs(q.x)/w)*smoothstep(.3,.7,u)*step(0.,q.y);float sd=l-w*(.76+.24*sin(u*2.5))+w*.07*gr;vec2 c=(abs(q)/w-vec2(.5,.46))*vec2(2.1,2.1);float cu=exp(-dot(c,c)*1.1);float tp=p.y-h*(.77+.23*cu);return smax(max(sd,-p.y),tp,h*.1)*.62;}
void gold(vec3 p,float w,float h,float b){float u=p.y/h;A(crown(p,w,h),BRASS,b+(u<.09?.2:0.)-(u>.34&&p.z>0.?.22*smoothstep(.07,.03,abs(p.x+w*.05*sin(p.y*20./h))/w):0.)+.05*sin(p.x*.4+p.y*.3));}
void lit(vec3 p){A(cone(p,vec3(0,5,0),vec3(0,8,0),4.6,1.),INK,.2);A(cylY(p,3.2,4.2),AMBERG,.4,1.);for(float i=0.;i<4.;i++){vec2 c=vec2(cos(i*1.571+.4),sin(i*1.571+.4))*3.6;A(cap(p,vec3(c.x,-4,c.y),vec3(c.x,4,c.y),.6),INK,.2);}A(cylY(p-vec3(0,-4.8,0),3.8,.8),INK,.25);}
// a window: round-topped, in a gold frame. on: whether anybody's home
void pane(vec3 p,float w,float h,float on){if(length(p)>h+w+12.){A(length(p)-h-w-6.,WALLB);return;}float a=max(length(vec2(p.x,max(p.y-h*.4,0.)))-w,-(p.y+h));A(max(a,abs(p.z)-1.),on>.5?AMBERG:INK,on>.5?.12+.3*n3(vec3(p.xy*.3,4.)):.14,on);A(max(abs(a-.9)-1.2,abs(p.z-.7)-1.8),BRASS,.04);A(max(a,min(abs(p.x)-.6,abs(p.y)-.6)+max(0.,abs(p.z-1.)-1.)),INK,.2);A(rbox(p-vec3(0,-h-1.4,2.),vec3(w+2.6,1.4,2.6),.5),WALLB,.2);}
// a porcelain tower: tiles, a gold band where each piece was joined to the next, and a crown on the top of it
void tower(vec3 p,float s,float w,float h,float ch,float b){float l=pow(dot(p.xz*p.xz,p.xz*p.xz),.25);float r=w*(1.-.1*clamp(p.y/h,0.,1.));float mor;float bk=blocks(vec2(abs(p.z)>r*.8?p.x+60.:p.z+60.,p.y+80.),11.,8.,s,mor);float d=max(l-r,max(p.y-h,-p.y-14.));A((d+mor*.4)*.8,WALLB,.1+.12*bk-mor*.12-smoothstep(22.,-6.,p.y)*.18+.06*(fbm(p*.1+s)-.5));
  float ck=abs(p.x-w*.4-3.*sin(p.y*.23+s)-1.6*sin(p.y*.71))-.55;if(p.z>0.&&p.y<h*.62&&p.y>h*.2&&ck<0.)A(d*.8-.12,BRASS,.12);
  A(max(l-r-1.8,abs(p.y-h*.33)-1.7)*.8,BRASS,-.02);A(max(l-r-2.6,abs(p.y-h+1.)-2.6)*.8,BRASS,.05);A(max(l-r-2.4,abs(p.y+3.)-5.)*.8,STONE,-.06);gold(p-vec3(0,h+1.,0),w*1.2,ch,.02);}
void door(vec3 p){float a=max(length(vec2(p.x,max(p.y-12.,0.)))-7.,-p.y-4.);A(max(a,abs(p.z)-1.3),TEAL,(mod(p.x+20.,4.)<.8?-.3:0.)-.05);A(max(abs(a-1.3)-1.5,abs(p.z-.8)-2.),BRASS,.0);A(rbox(p-vec3(0,-3.,4.),vec3(10.,1.6,5.),.5),STONE,.12);A(sph(p-vec3(4.,6,2),1.1),BRASS,.3);}
// a shed with a roof like a saw, a chimney, and a cog somebody hung on the front because they were proud of it
void shed(vec3 p,float s,float w,float h){float mor;float bk=blocks(vec2(abs(p.z)>22.?p.x+80.:p.z+80.,p.y+80.),9.,5.,s,mor);A((rbox(p-vec3(0,h*.5-6.,0),vec3(w,h*.5+8.,24),1.)+mor*.4)*.85,BRICK,.02+.2*bk-mor*.2-smoothstep(16.,-4.,p.y)*.14);float n=w*2./3.,x=mod(p.x+w,n),c=floor((p.x+w)/n);A(max(max(p.y-h-2.-x*.62,-(p.y-h)),max(abs(p.z)-26.,abs(p.x)-w-.5))*.72,x>n-2.4&&p.z>23.?BRASS:TEAL,-.02+.1*(h11(c+s)-.5)+(mod(p.z+90.,8.)<1.?-.14:0.));A(max(max(abs(p.z-26.)-.8,max(abs(x-n*.66)-n*.18,abs(p.x)-w)),abs(p.y-h-5.)-2.6),AMBERG,.2,1.);A(rbox(p-vec3(0,h,0),vec3(w+2.,1.8,26.),.6),STONE,.12);
  vec3 ch=p-vec3(w*.55,h,-8.);A(cone(ch,vec3(0,-6,0),vec3(0,44,0),7.,5.4)*.9,BRICK,.05+(mod(ch.y,9.)<1.2?.14:0.));A(cylY(ch-vec3(0,46,0),6.8,2.),BRASS,-.05);}
#ifdef GROUND
void model(vec3 p){
  // the wharf: cobbles, with a pair of rails let into them that a crane used to run on
  float mor;float bk=blocks(vec2(p.x,p.z+90.),12.,8.,1.,mor);float y=.5*sin(p.x*.03);float rl=min(abs(p.z+15.),abs(p.z-29.));bool tr=rl<3.6;float top=p.y-y-(tr?-.5:.7*bk+.4)+mor*(tr?0.:.9);float edge=p.z-56.,back=-p.z-27.-1.5*sin(p.x*.05);float g=max(max(top,edge),max(back,-p.y-12.));
  float oil=n3(vec3(p.xz*vec2(.03,.08),7.));A(g*.8,tr?INK:STONE,tr?.12:oil>.74&&mor<.5?-.2:.02+.22*bk-mor*.26+.12*(fbm(p*.12)-.5));A(max(rl-1.1,abs(p.y-y-.6)-1.1)*.8,STEEL,.14);
  // its edge: gold, and riveted, because somebody had some left over
  float xb=mod(p.x+400.,40.)-20.;A(rbox(vec3(xb,p.y+3.4,p.z-57.),vec3(19.3,5.,3.4),1.)*.85,BRASS,-.05+.12*(h11(floor((p.x+400.)/40.))-.5));for(float i=-1.;i<2.;i+=2.)A(ell(vec3(xb-i*15.5,p.y+3.4,p.z-60.6),vec3(1.7,1.7,1.)),BRASS,.3);A(rbox(vec3(xb,p.y+9.6,p.z-54.),vec3(19.6,2.,4.),.5)*.85,INK,.2);A(rbox(vec3(xb,p.y-y-.2,p.z+27.),vec3(19.2,1.8,3.4),.9)*.85,STONE,.1);
  // and what it stands on: teeth, in a row, in braces. It's the straightest wharf anywhere
  float wy=-58.+wave(p.xz);if(p.y<-8.){A(max(max(p.z-20.,p.y+8.),max(-p.y-130.,-p.z-22.))*.9,INK,-.1+.1*fbm(p*.07));
    float k=floor((p.x+400.)/30.),s=h11(k+3.);for(float i=0.;i<1.;i++){vec3 q=vec3(p.x+400.-(k+.5)*30.,p.y+34.,p.z-42.);float l=pow(pow(abs(q.x),3.4)+pow(abs(q.z),3.4),1./3.4);float u=clamp((q.y+30.)/60.,0.,1.);float d=max(l-9.6-3.6*u-1.1*sin(q.y*.13+s*2.),abs(q.y)-40.);A(d*.75,WALLB,.12+.1*(s-.5)-(p.y<wy+7.+3.*s?.2:0.)+.08*(fbm(p*.1)-.5));
      if(p.y<wy+6.+4.*n3(vec3(p.x*.2,k,1.)))A(d*.75-.3,MOSS,-.1+.2*(n3(p*.5)-.5));
      vec3 b=q-vec3(0,8,14.4);A(rbox(b,vec3(5.2,5.2,2.4),1.),STEEL,.1);for(float a=-1.;a<2.;a+=2.)A(rbox(b-vec3(0,a*4.,2.6),vec3(5.6,1.5,1.4),.5),STEEL,.22);A(max(abs(length(b.xy)-4.9)-.8,abs(b.z-3.4)-.8),s<.34?CORAL:s<.67?TEAL:PINK,.08);}
    float wv=p.y+26.-.8*sin(p.x*.05);A(length(vec2(wv,p.z-59.))-1.2,STEEL,.26);}
  // the harbor itself, cut open, and what's been dropped in it
  float wf=max(p.y-wy,p.z-68.-1.2*sin(p.x*.09));wf=max(wf,max(-p.y-130.,20.-p.z));float dep=clamp((wy-p.y)/44.,0.,1.);if(p.y>wy-1.6)A(wf*.75,GLASS,.14+ripple(p.xz)+(p.z>65.5?.3:0.),.12);else{vec2 c=vec2(mod(p.x+400.,128.)-64.,p.y+98.);if(h11(floor((p.x+400.)/128.)+2.)<.4)c.x=60.;float cr=max(max(abs(c.x+c.y*.3)-11.+.02*c.y*c.y,-c.y-8.),c.y-5.-3.4*abs(sin((c.x+c.y*.3)*.3)));A(wf*.8,cr<0.?BRASS:GLASS,cr<0.?-.3+(cr>-1.4?.2:0.):-.04-dep*.24+.1*step(.8,sin(p.x*.05+p.y*.09+2.*sin(p.y*.05)))*(1.-dep),.06+.08*(1.-dep));}
  // tires, for boats that come in too fast. A ladder, for anyone who comes in without one
  for(float i=0.;i<3.;i++){vec3 q=p-vec3(-196.+i*176.,-21,62.);A(torZ(q,8.,3.2),INK,.18+.1*step(.5,sin(atan(q.y,q.x)*14.)));A(cap(q,vec3(0,8,0),vec3(0,18,-2.),.8),ROPE);}
  vec3 ld=p-vec3(176,-30,62);if(length(ld)<46.){for(float i=-1.;i<2.;i+=2.)A(cap(ld,vec3(i*6.,-34,0),vec3(i*6.,32,0),1.2),STEEL,.05);float ry=mod(ld.y+60.,8.)-4.;A(max(length(vec2(ry,ld.z))-.9,max(abs(ld.x)-6.,abs(ld.y)-32.)),STEEL,.2);}
  // bollards made of crowns that came back; crates of ones that didn't; a coil of wire; a jar of cement with the brush left in it
  for(float i=0.;i<6.;i++){vec3 q=p-vec3(-262.+i*102.,.6,46.);NEAR(q,24.){A(cylY(q-vec3(0,2.,0),4.6,2.6),INK,.2);gold(q-vec3(0,4.,0),6.8,9.4,.05);if(i==1.||i==4.)A(torY(q-vec3(0,3.4,0),7.4,1.5),ROPE,.1*sin(atan(q.z,q.x)*14.));}}
  vec3 cr=p-vec3(-222,0,-10);NEAR(cr-vec3(8,12,0),48.){cr.xz=rot(.28)*cr.xz;A(max(rbox(cr-vec3(0,8,0),vec3(13,8,10),.6),-rbox(cr-vec3(0,12,0),vec3(11.4,8,8.4),.4)),WOOD,(mod(cr.y+30.,5.4)<.9?-.28:0.)+.08);for(float i=0.;i<5.;i++){vec3 q=cr-vec3(-8.+mod(i,3.)*8.,11.+(i>2.?5.:0.),i>2.?0.:2.-i*2.);q.xy=rot(.5*sin(i*2.1))*q.xy;gold(q,5.,7.,.06);}A(rbox(cr-vec3(27,6,4),vec3(9,6,8),.6),WOODD,.08+(abs(abs(cr.y-6.)-4.6)<.8?.14:.0));A(max(max(abs(cr.x-27.)-4.,abs(cr.y-6.)-2.6),abs(cr.z-12.)-.4),PAPER,.05);}
  vec3 cw=p-vec3(212,0,-12);NEAR(cw-vec3(6,9,0),36.){for(float i=0.;i<4.;i++)A(torY(cw-vec3(.8*sin(i*2.),2.+i*3.1,0),12.-.6*i,1.7),STEEL,.06+.16*sin(atan(cw.z,cw.x)*3.+i));A(cap(cw,vec3(11,13,2),vec3(22,24,3),1.),STEEL,.2);vec3 j=cw-vec3(27,0,6);A(cylY(j-vec3(0,6,0),6.,6.),WHITE,abs(j.y-6.)<2.6?-.62:-.05);A(torY(j-vec3(0,12,0),5.4,1.2),WHITE,.1);A(cap(j,vec3(0,9,0),vec3(6,23,0),1.1),WOOD,.1);A(cap(j,vec3(6,23,0),vec3(7.6,27,0),2.),INK,.2);}
  // a signpost with a gauge on it that's been in the red since before anybody asked
  vec3 s=p-vec3(-82,0,-9);NEAR(s-vec3(0,20,0),46.){A(cap(s,vec3(0,-2,0),vec3(0,38,0),1.7),INK,.3);A(cylY(s-vec3(0,1.6,0),4.,1.8),INK,.3);vec3 q=s-vec3(0,41,2);A(cylZ(q,9.4,2.6),BRASS,.0);A(max(length(q.xy)-7.6,abs(q.z-2.6)-.6),CREAM,q.x>2.&&length(q.xy)>5.?-.6:.1);A(cap(q,vec3(0,-1,3.6),vec3(4.6,3.,3.6),.8),INK);vec3 b=s-vec3(8,22,2.6);float a=max(box(b,vec3(14.,4.4,1.2)),(b.x-9.6+abs(b.y)*1.1)*.7);A(a,TEAL,(a>-1.1?.3:0.)-.05);A(max(max(abs(b.y)-.8,abs(b.x+2.)-7.),abs(b.z-1.3)-.4),WHITE,.1);}
}
#endif
#ifdef VILLAGE
void model(vec3 p){
  float wy=-9.+wave(p.xz*1.2);A(max(max(p.y-wy,p.z+22.),-p.z-170.)*.8,GLASS,-.02+ripple(p.xz)+.1*smoothstep(-60.,-30.,p.z),.1);
  // the quay on the far side
  {float mor;float bk=blocks(vec2(p.x+400.,p.y+60.),18.,7.,2.,mor);A((max(max(p.y+1.,p.z+58.),-p.z-170.)+mor*.5)*.85,STONE,-.02+.18*bk-mor*.22);A(max(length(vec2(p.y+.4,p.z+58.))-1.8,-900.),BRASS,-.05);}
  vec3 a=p-vec3(-318,0,-98);NEAR(a-vec3(0,46,0),96.){shed(a,2.,36.,50.);door(a-vec3(-16,3,25));vec3 q=a-vec3(12,24,26.);A(max(cog(q.xy,11.,10.,3.,.1),abs(q.z)-1.6),BRASS,.0);A(max(length(q.xy)-5.,abs(q.z-1.)-1.4),INK,.1);}
  vec3 b=p-vec3(-248,0,-96);NEAR(b-vec3(0,66,0),104.){tower(b,5.,24.,104.,30.,.0);door(b-vec3(0,3,23.6));for(float i=0.;i<2.;i++){pane(b-vec3(-9,48.+i*30.,22.6),4.,7.,i);pane(b-vec3(9,48.+i*30.,22.6),4.,7.,1.);}}
  // a crane, with a crown on its hook, waiting for someone to say when
  vec3 c=p-vec3(-172,0,-92);NEAR(c-vec3(4,74,0),112.){float w=8.-c.y*.02;vec3 q=vec3(abs(c.x),c.y,abs(c.z));A(max(length(q.xz-w)-1.5,max(c.y-120.,-c.y-10.)),INK,.3);float z=mod(c.y+20.,20.)-10.;float xx=abs(abs(c.x)/w*10.-abs(z)*1.);A(max(max(xx-1.6,abs(q.z-w)-.9),max(abs(c.x)-w,abs(c.y-56.)-64.))*.45,INK,.22);A(rbox(c-vec3(0,2,0),vec3(13,6,13),1.),STONE,.05);
    A(rbox(c-vec3(-2,126,0),vec3(11,8,10),1.4),CORAL,.04);pane(c-vec3(2,126,10.),4.,3.,1.);A(rbox(c-vec3(17,138,0),vec3(52,1.6,3.4),.5),BRASS,-.05);float tx=abs(mod(c.x+60.,10.)-5.);A(max(max(abs(abs(c.y-143.)-0.-tx)-1.,abs(c.z)-3.),max(abs(c.x-17.)-51.,abs(c.y-143.)-5.))*.6,INK,.3);A(rbox(c-vec3(17,148,0),vec3(51,1.2,3.),.4),BRASS,.0);A(rbox(c-vec3(-28,134,0),vec3(7,8,7),1.),INK,.25);A(cap(c,vec3(62,138,0),vec3(62,92,0),.8),INK,.3);A(rbox(c-vec3(62,90,0),vec3(3,4,3),1.),INK,.35);vec3 h=c-vec3(62,64,0);h.xy=rot(.12)*h.xy;gold(h,13.,20.,.08);A(cap(h,vec3(-9,14,0),vec3(0,24,0),.7),INK,.3);A(cap(h,vec3(9,14,0),vec3(0,24,0),.7),INK,.3);}
  // the clock tower. It's right twice a day, and proud of both
  vec3 t=p-vec3(-76,0,-126);NEAR(t-vec3(0,88,0),116.){float mor;float bk=blocks(vec2(abs(t.z)>14.?t.x+50.:t.z+50.,t.y+40.),10.,7.,3.,mor);A((rbox(t-vec3(0,48,0),vec3(16,58,16),1.4)+mor*.4)*.85,WALLB,.02+.14*bk-mor*.12);for(float i=0.;i<4.;i++)A(rbox(t-vec3(0,18.+i*25.,0),vec3(17.4,1.6,17.4),.5),BRASS,-.05);A(rbox(t-vec3(0,108,0),vec3(20,17,20),1.4),WALLB,.12);A(rbox(t-vec3(0,126,0),vec3(22,2.,22),.6),BRASS,.05);vec3 q=t-vec3(0,108,20);A(cylZ(q,14.6,1.8),BRASS,.05);A(max(length(q.xy)-12.4,abs(q.z-1.4)-1.),AMBERG,.34,.9);float an=atan(q.y,q.x);A(max(max(abs(length(q.xy)-10.4)-1.3,abs(fract(an*12./6.2832+.5)-.5)*length(q.xy)*.52-.5),abs(q.z-2.4)-.5),INK,.0);A(cap(q,vec3(0,0,3.2),vec3(-6.,2.4,3.2),1.),INK);A(cap(q,vec3(0,0,3.2),vec3(2.2,9.,3.2),.8),INK);gold(t-vec3(0,128,0),21.,22.,.0);A(cap(t,vec3(0,140,0),vec3(0,156,0),.9),BRASS,.2);for(float i=0.;i<2.;i++)pane(t-vec3(0,31.+i*25.,16.4),4.,8.,i);}
  // the bridge that the place is named for: two towers, crowned, and one more hung between them with nothing under it at all
  vec3 g=p-vec3(42,0,-90);NEAR(g*vec3(.72,1,1)-vec3(0,52,0),108.){for(float i=-1.;i<2.;i+=2.){vec3 q=g-vec3(i*54.,0,0);float r=20.-q.y*.05;float l=pow(dot(q.xz*q.xz,q.xz*q.xz),.25);float mor;float bk=blocks(vec2(abs(q.z)>r*.8?q.x+60.:q.z+60.,q.y+80.),11.,8.,i+7.,mor);A((max(l-r,max(q.y-62.,-q.y-14.))+mor*.4)*.8,WALLB,.12+.12*bk-mor*.12-smoothstep(20.,-6.,q.y)*.16);A(max(l-r-3.,abs(q.y+1.)-6.)*.8,STONE,-.02);gold(q-vec3(0,58,0),27.,40.,.06);pane(q-vec3(0,34,19.),4.4,9.,1.);}
    vec3 o=g-vec3(0,60,0);gold(o,26.,37.,.1);A(ell(o-vec3(0,0,0),vec3(20,8,19)),BRASS,-.12);for(float i=-1.;i<2.;i+=2.)A(ell(g-vec3(i*27.,76,0),vec3(9,10,14)),BRASS,.02);
    // a walk across the bottom of it, for people who don't mind looking down
    A(rbox(g-vec3(0,49.5,15),vec3(36,1.2,5),.5),INK,.3);for(float i=0.;i<5.;i++)A(cap(g,vec3(-28.+i*14.,49,19.4),vec3(-28.+i*14.,57,19.4),.7),INK,.3);A(max(length(vec2(g.y-57.,g.z-19.4))-.8,abs(g.x)-35.),BRASS,.1);for(float i=-1.;i<2.;i+=2.)lit(g-vec3(i*14.,42,16));}
  // where the cable cars come in: a porch on legs, and the big wheel the cable goes around
  vec3 d=p-vec3(158,0,-102);NEAR(d-vec3(0,54,0),96.){float mor;float bk=blocks(vec2(abs(d.z)>20.?d.x+60.:d.z+60.,d.y+60.),11.,7.,13.,mor);A((rbox(d-vec3(0,20,0),vec3(26,32,22),1.2)+mor*.4)*.85,WALLB,.08+.14*bk-mor*.12-smoothstep(16.,-4.,d.y)*.14);door(d-vec3(-12,3,23));pane(d-vec3(12,22,22.6),6.,7.,1.);A(rbox(d-vec3(0,53,2),vec3(30,2.,28),.6),BRASS,.0);for(float i=-1.;i<2.;i+=2.)for(float j=0.;j<2.;j++)A(cap(d,vec3(i*24.,54,26.-j*44.),vec3(i*24.,86,26.-j*44.),1.8),INK,.3);A(max((d.y-86.)+abs(d.x)*.36-10.,max(abs(d.z-2.)-30.,max(abs(d.x)-32.,84.-d.y)))*.8,CORAL,(mod(d.x+60.,8.)<1.?-.2:0.)-.04);vec3 q=d-vec3(0,69,18);A(max(abs(length(q.xy)-12.)-2.,abs(q.z)-2.4),BRASS,.05);A(cylZ(q,3.4,3.6),INK,.3);for(float i=0.;i<3.;i++){vec2 e=rot(i*1.047+.3)*q.xy;A(max(abs(e.x)-1.,max(abs(e.y)-11.,abs(q.z)-1.4)),BRASS,-.08);}
    A(max(max(abs(d.y-102.)-0.,abs(d.x)-0.),0.),INK);A(cap(d,vec3(0,94,2),vec3(0,112,2),1.),INK,.3);vec3 f=d-vec3(8,108,2);f.y+=f.x*.1;A(max(max(abs(f.y)-4.+f.x*.24,abs(f.x)-8.),abs(f.z)-.7)*.8,TEAL,.1);}
  vec3 e=p-vec3(236,0,-112);NEAR(e-vec3(0,70,0),108.){tower(e,17.,27.,112.,32.,.05);door(e-vec3(0,3,26.6));for(float i=0.;i<3.;i++)pane(e-vec3(i==1.?9.:-8.,50.+i*22.,25.6),4.2,7.,i==1.?0.:1.);}
  vec3 f=p-vec3(312,0,-96);NEAR(f-vec3(0,46,0),96.){shed(f,21.,34.,44.);door(f-vec3(14,3,25));A(max(abs(f.x+12.)-13.,max(abs(f.y-14.)-13.,abs(f.z-24.4)-1.)),AMBERG,-.1+.2*n3(vec3(f.xy*.2,2.)),.9);for(float i=0.;i<4.;i++)A(rbox(f-vec3(-22.+i*6.6,14,25.6),vec3(.8,14,.8),.3),INK,.2);A(rbox(f-vec3(-12,6,26),vec3(9,2,2),.6),INK,.05);A(rbox(f-vec3(-12,2,26),vec3(4,4,2),.6),INK,.05);}
  // a tug, tied up, with a tooth for a wheelhouse
  vec3 bo=p-vec3(-136,-9,-42);NEAR(bo,58.){float u=bo.x/32.;float w=11.*sqrt(max(0.,1.-u*u*u*u));vec3 q=bo-vec3(0,5.*u*u,0);A(max(max(length(vec2(q.z/max(w,.5)*10.,max(-q.y+3.,0.)))-10.,q.y-6.),abs(bo.x)-31.6)*.5,q.y>3.6?BRASS:TEAL,q.y>3.6?.1:-.05);A(rbox(bo-vec3(-6,14,0),vec3(9,8,7),2.4),WALLB,.2);A(rbox(bo-vec3(-6,16,7),vec3(6,3.4,.8),.4),AMBERG,.2,1.);A(rbox(bo-vec3(-6,23,0),vec3(11,1.6,9),.6),CORAL);A(cone(bo,vec3(10,6,0),vec3(10,26,0),4.,3.4),INK,.2+(abs(bo.y-20.)<2.?.4:0.));}
}
#endif
#ifdef FAR
void model(vec3 p){ // more of it than you'd think: towers and cranes and masts, and a hill that nobody asks about
  A(p.y-2.-1.2*sin(p.x*.05),GLASS,-.1+.14*step(.8,sin(p.x*.11+2.*sin(p.z*.06))*sin(p.z*.21)));
  // the crown they made for someone too big to come and get it, and, behind it, the hill that it would fit
  vec3 s=p-vec3(-74,-4,-120);{float l=pow(dot(s.xz*s.xz,s.xz*s.xz),.25);float d=smax(l-56.+s.y*.2,s.y-104.-7.*sin(s.x*.12)*sin(s.z*.1),12.);d=smin(d,max(l-70.,s.y-22.),6.);A(d*.75,s.y>92.+8.*n3(vec3(s.xz*.1,1.))?MOSS:WALLB,-.2+.2*(fbm(p*.05)-.5)+(mod(s.y+3.*sin(s.x*.05),17.)<1.4?-.1:0.));for(float i=0.;i<4.;i++){vec3 q=s-vec3(-26.+i*17.,104.+4.*sin(i*2.),30.-4.*i);A(cone(q,vec3(0,0,0),vec3(0,15.+4.*h11(i),0),5.6,.4),LEAF,-.3);}A(max(max(abs(s.x-16.)-2.4,abs(s.y-112.)-3.),abs(s.z-40.)-2.),AMBERG,.1,1.);}
  vec3 c=p-vec3(98,-10,-76);c.xy=rot(-.15)*c.xy;{float d=crown(c,68.,112.);float u=c.y/112.;A(d,BRASS,-.12+(u<.08?.16:0.)+.1*(fbm(p*.06)-.5)+(abs(c.x+14.-4.*sin(c.y*.1))<.8&&u>.3?-.2:0.));for(float i=-1.;i<2.;i+=2.){vec3 q=c-vec3(i*62.,46,30);A(cap(q,vec3(0,0,0),vec3(i*30.,-44,20),1.4),INK,.1);}for(float i=0.;i<3.;i++)A(max(max(abs(c.x+20.-i*20.)-2.2,abs(c.y-18.-mod(i,2.)*9.)-3.4),abs(c.z-62.)-8.),AMBERG,.1,.8);}
  float g0=floor(p.x/44.);for(float i=-1.;i<2.;i++){float k=g0+i,h=h11(k+3.),h2=h11(k+11.);float X=(k+.5)*44.+10.*(h-.5);if(X>18.&&X<186.&&h2<.8)h*=.24;if(X<-14.&&X>-140.)h*=.3;vec3 q=p-vec3(X,0,-14.-30.*h2);float H=34.+66.*h,w=11.+5.*h2;float l=pow(dot(q.xz*q.xz,q.xz*q.xz),.25);A(max(l-w,q.y-H)*.8,WALLB,-.16+.1*(fbm(p*.05)-.5));
    if(h2<.6)A(crown(q-vec3(0,H,0),w*1.24,w*1.2),BRASS,-.14);else if(h2<.82){A(cap(q,vec3(0,H,0),vec3(0,H+34.,0),1.4),INK,.2);A(cap(q,vec3(-12,H+30.,0),vec3(30,H+34.,0),1.4),INK,.2);A(cap(q,vec3(28,H+33.,0),vec3(28,H+12.,0),.6),INK,.2);A(cap(q,vec3(0,H+42.,0),vec3(28,H+34.,0),.6),INK,.2);A(cap(q,vec3(0,H+42.,0),vec3(-11,H+30.,0),.6),INK,.2);}else A(cone(q,vec3(0,H,0),vec3(0,H+24.,0),w*1.1,.5)*.8,TEAL,-.1);
    for(float j=0.;j<3.;j++)for(float n=-1.;n<2.;n+=2.){if(h21(vec2(k*7.+n,j))<.5||14.+j*20.>H-6.)continue;vec3 u=q-vec3(n*w*.42,14.+j*20.,w);A(max(max(abs(u.x)-1.8,abs(u.y)-3.),abs(u.z)-1.2),AMBERG,.0,.55);}}
}
#endif
#ifdef CEIL
void model(vec3 p){ // the gantry you look out from under: girders, a wheel or two, and chains that go up to something
  float x=mod(p.x+95.,190.)-95.,c=floor((p.x+95.)/190.);for(float i=0.;i<2.;i++){A(rbox(vec3(mod(p.x+20.,60.)-30.,p.y-2.-i*26.,p.z),vec3(29.7,3.,9.),.6)*.85,INK,.26);A(rbox(vec3(0,p.y-2.-i*26.,p.z-8.),vec3(400.,1.,2.),.3)*.85,BRASS,-.08);}
  float t=mod(p.x+400.,26.)-13.;A(max(abs(abs(t)-(p.y-2.)*.5)*.88-1.7,max(abs(p.y-15.)-13.,abs(p.z)-4.))*.8,INK,.2);A(ell(vec3(t,p.y-2.,p.z-10.),vec3(1.7,1.7,1.4)),BRASS,.2);
  // a cog that isn't connected to anything, and one that is
  vec3 q=vec3(x-40.,p.y-6.,p.z-8.);A(max(cog(q.xy,16.,12.,3.6,c),abs(q.z)-3.),BRASS,-.12);A(max(length(q.xy)-10.,abs(q.z-2.)-2.6),BRASS,-.3);A(cylZ(q,4.4,6.5),INK,.35);vec3 r=vec3(x-65.4,p.y+3.,p.z-8.);A(max(cog(r.xy,8.6,8.,3.,c+.3),abs(r.z)-2.4),STEEL,-.1);A(cylZ(r,3.,5.),INK,.35);
  // a lamp on a chain, a hook, and a crown somebody left up there
  for(float i=0.;i<3.;i++){float X=i<1.?-95.:i<2.?-52.:14.;float xx=p.x-X-floor((p.x-X+95.)/190.)*190.;float L=i<1.?52.:i<2.?40.:24.;vec3 k=vec3(xx,p.y,p.z-3.);float ly=mod(p.y+200.,8.)-4.;bool od=mod(floor((p.y+200.)/8.),2.)<1.;float lk=length(vec2(length(vec2(od?k.x:k.z,max(abs(ly)-2.,0.)))-1.7,od?k.z:k.x))-.75;A(max(lk,max(p.y,-p.y-L)),i<1.?BRASS:INK,i<1.?0.:.3);
    if(i<1.)lit(k-vec3(0,-L-9.,0));else if(i<2.){vec3 h=k-vec3(0,-L-9.,0);A(rbox(h-vec3(0,7,0),vec3(3.6,3.6,3.),1.),CORAL);A(max(torZ(h-vec3(0,-3,0),5.4,1.8),min(-h.x,h.y+3.))*.9,STEEL,.05);A(sph(h-vec3(-5.4,-3,0),2.1),STEEL,.1);}else{vec3 h=k-vec3(0,-L-15.,0);h.xy=rot(.16)*h.xy;gold(h,8.4,12.,.02);}}
}
#endif
#ifdef FORE
void model(vec3 p){ // soft shapes close to the lens: a cog half sunk, a chain, a pile of wire
  vec3 q=(p-vec3(-250,-46,0))/1.;A(max(cog(q.xy,42.,14.,9.,.1),abs(q.z)-8.),BRASS,-.2);A(max(abs(length(q.xy)-24.)-5.,abs(q.z-6.)-5.),BRASS,-.34);A(cylZ(q,9.,14.),INK,.2);
  vec3 e=p-vec3(262,-30,0);A(cone(e,vec3(0,-30,0),vec3(0,14,0),11.,9.),INK,.12);A(ell(e-vec3(0,20,0),vec3(16,8,14)),INK,.2);for(float i=0.;i<3.;i++)A(torY(e-vec3(0,-8.+i*5.,0),12.6,2.8),ROPE,-.1+.12*sin(atan(e.z,e.x)*12.));
  float l=mod(p.x+400.,15.)-7.5;bool od=mod(floor((p.x+400.)/15.),2.)<1.;float yy=p.y+22.+20.*cos((p.x-10.)*.0065);float ch=length(vec2(length(vec2(od?yy:p.z,max(abs(l)-3.6,0.)))-3.6,od?p.z:yy))-1.5;A(max(ch,abs(p.x-6.)-246.)*.7,INK,.24);
  float y=3.*sin(p.x*.05)+smoothstep(150.,340.,abs(p.x))*16.-50.;A(max(p.y-y,abs(p.z)-20.)*.7,GLASS,-.05+.2*step(.7,sin(p.x*.13)*sin(p.z*.3+p.x*.02)),.08);}
#endif
#ifdef GARLAND
// a line over the water with the week's work hung out on it: P[0] is the wind in it
void model(vec3 p){float x=p.x/92.,sag=-16.*(1.-x*x);if(abs(p.y-sag+6.)>26.){A(abs(p.y-sag+6.)-22.,ROPE);return;}
  A(max(length(vec2(p.y-sag,p.z))-.8,abs(p.x)-92.),STEEL,.1);float c=floor(p.x/23.),l=p.x-(c+.5)*23.,k=mod(c+40.,4.);float X=(c+.5)*23.;if(abs(X)<90.){float y0=-16.*(1.-pow(X/92.,2.));vec3 f=vec3(l,p.y-y0,p.z);float sw=.22*sin(P[0]+c*1.3);f.yz=rot(sw)*f.yz;f.xy=rot(sw*.4)*f.xy;
    if(k==0.||k==2.){A(cap(f,vec3(0),vec3(0,-4,0),.6),INK,.3);gold(f-vec3(0,-15.,0),k<1.?6.4:5.4,k<1.?10.:8.6,.1);}
    else if(k==1.){A(cap(f,vec3(0),vec3(0,-4,0),.6),INK,.3);vec3 q=f-vec3(0,-10.,0);A(ell(q,vec3(4.2,5.2,4.2)),AMBERG,.36,1.);A(cylY(q-vec3(0,5.,0),2.6,1.2),BRASS);}
    else for(float i=-1.;i<2.;i++){vec3 q=f-vec3(i*7.,0,0);q.z-=.8*sin(q.y*.5+P[0]+i);A(max(max(abs(q.x)-3.+(-q.y)*.24,abs(q.y+5.6)-5.6),abs(q.z)-.7)*.8,i<0.?CORAL:i<1.?CREAM:TEAL,.06+(i==0.&&abs(q.y+5.)<1.4?-.4:0.));}}}
#endif
#ifdef CAR
// a cable car, hung from its cable at 0, 0: P[0] swings it. There's room for two, if they get on
void model(vec3 p){float sw=.05*sin(P[0]);A(max(length(p.yz)-.9,abs(p.x)-15.),INK,.35);for(float i=-1.;i<2.;i+=2.){vec3 w=p-vec3(i*7.,2.6,0);A(max(abs(length(w.xy)-2.4)-1.,abs(w.z)-1.6),BRASS,.1);}
  p.xy=rot(sw)*p.xy;A(cap(p,vec3(-7,2.6,2),vec3(7,2.6,2),1.),INK,.35);A(cap(p,vec3(0,2.6,2),vec3(0,-14,0),1.5),INK,.3);vec3 q=p-vec3(0,-31,0);
  float bx=rbox(q,vec3(19,15,12),5.);float win=max(max(abs(q.y-3.)-6.,abs(mod(q.x+20.,13.4)-6.7)-5.4),abs(q.x)-19.6);float wz=max(max(abs(q.y-3.)-6.,abs(q.z)-7.),-1.);bool gl=(win<0.&&abs(q.z)>9.)||(wz<0.&&abs(q.x)>16.);A((bx+(gl?1.:0.))*.85,gl?AMBERG:q.y<-6.?CORAL:WALLB,gl?.1+.02*q.y:q.y<-6.?0.:.22,gl?.7:0.);A(max(abs(bx+.2)-.9,abs(q.y+6.)-1.1)*.8,BRASS,.1);A(crown((q-vec3(0,13,0))*vec3(1.,1.,1.4),18.,9.),BRASS,.02);A(rbox(q-vec3(0,-15.4,0),vec3(12,1.4,8),.6),INK,.3);A(torZ(q-vec3(0,-10.4,12.4),2.,.8),BRASS,.3);}
#endif
#ifdef MAP
// a tooth the size of a harbor, cut down the middle and put back together with metal. A cable goes the whole way down; the cars don't stop everywhere
void lampm(vec3 p){A(ell(p,vec3(1.9,2.5,1.9)),AMBERG,.4,1.);A(cylY(p-vec3(0,2.8,0),2.,.6),INK,.3);A(cap(p,vec3(0,3,0),vec3(0,8,0),.5),INK,.2);}
void towm(vec3 p,float s,float w,float h){A(cylY(p-vec3(0,h*.5,0),w,h*.5),WALLB,.12+.1*(h11(s)-.5));A(crown(p-vec3(0,h,0),w*1.26,w*1.3),BRASS,.05);for(float i=0.;i<2.;i++){vec2 q=vec2(p.x,p.y-h*(.36+.36*i));A(max(length(vec2(q.x,max(q.y,0.)))-1.7,max(-q.y-2.2,abs(p.z-w)-1.)),AMBERG,.25,1.);}}
void model(vec3 p){p/=.84;float Y=-p.y;
  float sx=26.*sin(Y*.026+.4)*smoothstep(-10.,40.,Y);float hol=abs(p.x-sx)-15.-3.*sin(Y*.11);for(float i=0.;i<9.;i++){float s=mod(i,2.)*2.-1.,y=-34.-i*29.;hol=smin(hol,ell(vec3(p.x-s*32.,p.y-y-8.,0),vec3(39.,14.5,30.)),10.);}hol=smin(hol,ell(vec3(p.x,p.y+272.,0.),vec3(74.,26.,30.)),12.);hol+=2.6*(n3(vec3(p.xy*.09,1.))-.5);
  float top=p.y-3.+3.*sin(p.x*.06);float mor;float bk=blocks(vec2(p.x+300.,p.y+400.),17.,11.,2.,mor);float rk=smax(max(top,p.z-14.),-hol,5.);A((rk+mor*.8)*.7,Y>8.+4.*n3(vec3(p.x*.1,1,1))?WALLB:STONE,-.08+.16*bk-mor*.2-Y*.0005);
  A(max(abs(rk-1.)-1.8,max(abs(hol)-3.,abs(p.z-12.)-3.))*.6,BRASS,-.04);
  A((p.z+15.-2.*n3(vec3(p.xy*.08,2.)))*.8,INK,-.02+.14*(fbm(vec3(p.xy*.06,1.))-.5)+.08*step(.9,sin(p.x*.4)*sin(p.y*.4)));
  // big wheels in the back wall, a post down each side with its screw thread, and bands across where it cracked once
  for(float i=0.;i<4.;i++){vec3 q=p-vec3((mod(i,2.)*2.-1.)*-34.,-52.-i*58.,-11);A(max(cog(q.xy,14.,11.,3.,i),abs(q.z)-2.),BRASS,-.34);A(max(length(q.xy)-8.,abs(q.z-1.)-2.),INK,.05);}
  for(float i=-1.;i<2.;i+=2.){vec3 q=p-vec3(i*96.,-110,12);A(max(length(q.xz)-5.2-1.2*sin(q.y*1.1+atan(q.z,q.x)),abs(q.y)-84.)*.7,STEEL,.05);A(cylY(q-vec3(0,86,0),9.,3.),BRASS);}
  for(float i=0.;i<2.;i++){float yb=-78.-i*118.;A(max(max(abs(p.y-yb-3.*sin(p.x*.03))-3.,abs(p.z-13.)-3.),min(hol+0.,0.)*-1.)*.8,BRASS,-.02);}
  A(ell(p-vec3(0,-290,-8),vec3(56,14,10)),GLASS,.12+ripple(p.xy),.4);vec3 dr=p-vec3(0,-268,-10);float da=max(length(vec2(dr.x,max(dr.y-4.,0.)))-11.,-dr.y-14.);A(max(da,abs(dr.z)-2.),INK,-.1);A(max(abs(da-1.6)-2.,abs(dr.z-1.)-3.),BRASS,.1);A(max(length(dr.xy-vec2(0,5))-2.2,abs(dr.z-2.)-1.),AMBERG,.3,1.);
  for(float i=0.;i<9.;i++){float s=mod(i,2.)*2.-1.,y=-34.-i*29.;vec3 q=p-vec3(s*34.,y,2.);if(length(q)>50.){A(length(q)-42.,WALLB);continue;}
    A(rbox(q-vec3(0,-3.4,0),vec3(29,2.2,10),.6),INK,.34);A(max(max(abs(q.y+3.)-1.2,abs(q.x)-29.),abs(q.z-10.)-1.4),BRASS,.08+(mod(q.x+60.,8.)<1.4?.25:0.));for(float j=-1.;j<2.;j+=2.)A(cap(q,vec3(j*20.+s*4.,-5,4),vec3(j*20.+s*14.,-15,4),1.2),INK,.3);if(mod(i,2.)<1.||i==5.)lampm(q-vec3(s*18.,8,4));}
  towm(p-vec3(-92,2,-2),1.,8.,26.);towm(p-vec3(-68,2,0),2.,7.,17.);towm(p-vec3(88,2,1),4.,9.,29.);towm(p-vec3(110,2,-1),5.,7.,15.);
  vec3 g=p-vec3(-14,2,0);for(float i=-1.;i<2.;i+=2.)A(cylY(g-vec3(i*17.,8,0),5.4,8.),WALLB,.15);for(float i=-1.;i<2.;i++)A(crown(g-vec3(i*17.,15,0),9.2,12.),BRASS,.1);
  vec3 t=p-vec3(48,2,-2);A(cap(t,vec3(0,0,0),vec3(0,40,0),1.5),INK,.3);A(cap(t,vec3(-22,38,0),vec3(16,42,0),1.4),BRASS,.05);A(cap(t,vec3(0,46,0),vec3(-20,38,0),.6),INK,.3);A(cap(t,vec3(-20,38,0),vec3(-20,26,0),.6),INK,.3);A(crown(t-vec3(-20,18,0),5.,7.),BRASS,.1);
  R.x*=.84;}
#endif
