// The Cavity: a hole in a hill of enamel that has started to look back. P[11]: how deep it goes, 0 enamel, 1 dentin, 2 nearly the pulp. P[13] shuts it: plugged
void model0(vec3 p0){
  vec3 p=p0;float t=P[0],sq=P[1],mo=P[2],w=P[12],dp=P[11];p.x-=P[7]*p.y*.34;p.y/=1.-sq*.2;p.xz/=1.+sq*.12;p.x-=w*sin(p.y*.09+t*4.)*2.2;
  // the hill: a molar's worth of enamel, cusps and all, gone gray where it's soft
  vec3 q=p-vec3(0,52,-8);float d=rbox(q,vec3(66,52,42),26.);for(float i=0.;i<4.;i++){vec2 e=vec2(mod(i,2.)*2.-1.,floor(i*.5)*2.-1.);d=smin(d,ell(q-vec3(e.x*34.,42.+5.*h11(i+3.)+sin(t+i)*.6,e.y*20.),vec3(29.,24.,24.)),12.);}d+=2.4*(fbm(p*.055)-.5)*2.;d=smax(d,-(p.y+.2),2.);
  // the way in: a ragged ring that opens and shuts like a mouth
  vec3 c=p-vec3(-4,45.-mo*3.,36.);float an=atan(c.y,c.x),rg=1.+.07*sin(an*5.+1.)+.05*sin(an*11.);float wd=31.+dp*3.5,hh=(15.+mo*17.+dp*3.);vec3 cs=c/vec3(wd*rg,hh*rg,46.);float hole=(length(cs)-1.)*min(hh,wd)*.8;
  float sk=smax(d,-hole,3.);float ck=abs(n3(vec3(p.xy*.045,4.))-.5),near=smoothstep(26.,2.,hole);float m=ENAMEL2,b=.06+.2*(fbm(p*.05)-.5)-(ck<.012?.3:0.);if(near>.35+.3*n3(p*.13)){m=SLIME;b=-.02-.1*near+.16*(n3(p*.3)-.5);}A(sk*.85,m,b);
  // what it's gone through: enamel, then dentin in rings, then something warm at the back
  float in1=max(hole+2.6,d-60.),z=c.z;float lay=z<-14.+dp*3.?(z<-24.+dp*7.&&dp>1.5?CORAL:AMBERG):BONE;if(dp<.5)lay=z<-12.?BONE:ENAMEL2;float inside=max(d+7.,-(hole+5.));A(max(-(hole+4.),d+4.)*.8,lay==AMBERG?SPOT:lay,-.24+.16*sin(z*.8+n3(p*.2)*3.),lay==CORAL?.5:0.);
  A(ell(c-vec3(0,-2,-34),vec3(24,18,8)),INK,-.35);if(dp>.6)A(ell(c-vec3(4,-11,-33),vec3(9.+dp*4.,6.+dp*3.+sin(t*2.)*1.2,6.)),CORAL,.1+.1*sin(t*2.),.35+.3*dp);
  // teeth of its own: what's left of the edge, top and bottom
  for(float i=0.;i<7.;i++){float a=(i-3.)*.36,x=sin(a)*wd*.92,yy=cos(a)*hh*.93;float L=8.+5.*h11(i+2.);A(cone(c,vec3(x,yy+3.,3.-abs(x)*.16),vec3(x*.95,yy-(abs(i-3.)>2.5?L:3.5),5.-abs(x)*.16),abs(i-3.)>2.5?4.4:3.4,.9),TOOTHY,.04);if(i!=1.&&i!=5.)A(cone(c,vec3(x,-yy-2.,5.-abs(x)*.16),vec3(x*.93,-yy+L*.8,7.-abs(x)*.16),4.6,1.),TOOTHY,-.04);}
  // two eyes in the dark of it
  vec2 lk=vec2(P[8],P[9]);for(float i=-1.;i<2.;i+=2.){vec3 e=c-vec3(-1.+i*11.5,1.+mo*5.,-4.);float r=7.2;A(ell(e,vec3(r,r*(1.-P[3]*.75),4.)),AMBERG,.12,.85);A(ell(e-vec3(lk*3.,3.4),vec3(1.7,r*.78*(1.-P[3]*.75),1.8)),INK,-.4);vec3 br=e-vec3(0,7.6-P[4]*4.,2.5);br.xy=rot(-i*(.1+P[4]*.55))*br.xy;A(rbox(br,vec3(10.,2.6,3.),1.6),SPOT,.0);}
  // arms: rubble it has pulled in around itself
  for(float i=-1.;i<2.;i+=2.){float re=i<0.?P[5]:P[6];vec3 sh=vec3(i*60.,46.,6.),el=sh+vec3(i*10.,-16.+re*24.,10.+re*4.),fi=el+vec3(i*3.-(i<0.?re*30.:-re*4.),-18.+re*40.,8.);A(cone(p,sh,el,11.,9.)*.85,SLIME,-.05+.2*(n3(p*.2)-.5));A(cone(p,el,fi,9.,10.)*.85,SLIME,.2*(n3(p*.2)-.5));A(rock(p-fi,16.,i+6.)*.8,ENAMEL2,.05);for(float j=0.;j<3.;j++)A(rock(p-fi-vec3(i*-2.+(j-1.)*8.,-8.,9.),6.4,j+i*5.)*.8,ENAMEL2,-.04);}
  // sugar crystals along the top, a mine's lamp somebody left, and a sign
  for(float i=0.;i<9.;i++){float a=i*.7-2.6;vec3 b0=vec3(-46.+i*11.5,101.+6.*cos(i*1.6),2.+8.*sin(i*3.1)),b1=b0+vec3((i-4.)*2.2,16.+13.*h11(i+8.),3.*sin(i));vec3 pa=p-b0,ba=b1-b0;float u=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);vec3 o=pa-ba*u;float R1=5.4*(u>.72?(1.-u)/.28:1.)*(.7+.5*h11(i+1.));float s=max(max(abs(o.x),abs(o.x)*.5+abs(o.z)*.866)-R1,max(dot(pa,normalize(ba))-length(ba),-dot(pa,normalize(ba))-2.));A(s*.7,GLASS,.18+.12*sin(i*2.),.12);}
  vec3 g=p-vec3(49.,17.,37.);g.xy=rot(.12)*g.xy;A(cap(g,vec3(0,-18,0),vec3(0,6,0),1.7),WOODD);A(rbox(g-vec3(0,9,1),vec3(13.,8.,1.3),.6),WOOD,max(abs(g.x)-11.4,abs(g.y-9.)-6.4)>0.?-.2:(abs(g.y-11.5)<.9&&abs(g.x)<8.&&mod(g.x+20.,4.)<2.7||abs(g.y-7.)<.9&&abs(g.x)<6.&&mod(g.x+20.,5.)<3.6)?-.35:.1);
}
