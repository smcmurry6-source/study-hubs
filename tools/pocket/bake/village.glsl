// what Gumwood puts out once it's well. WHAT: 0 a line of flags and lamps between two houses, 1 the map of the pocket. P: 0 phase
#if WHAT==0
void model(vec3 p){float x=p.x/92.,sag=-22.*(1.-x*x);vec3 q=vec3(p.x,p.y-sag,p.z);if(abs(q.y)>16.){A(abs(q.y)-13.,ROPE);return;}
  A(max(length(q.yz)-.8,abs(p.x)-92.),ROPE,.1);float c=floor(p.x/11.5),l=p.x-(c+.5)*11.5,k=mod(c+40.,4.);if(abs((c+.5)*11.5)<90.){float y0=-22.*(1.-pow((c+.5)*11.5/92.,2.));vec3 f=vec3(l,p.y-y0,p.z);
    if(k==2.){A(cap(f,vec3(0,0,0),vec3(0,-3,0),.6),WOODD);A(ell(f-vec3(0,-6.,0),vec3(2.9,3.6,2.9)),AMBERG,.4,1.);A(cylY(f-vec3(0,-2.9,0),1.8,.7),BRASS);}
    else{f.yz=rot(.16*sin(P[0]+c))*f.yz;A(max(max(abs(f.x)-4.4-f.y*.42,-f.y-10.4),max(f.y-.2,abs(f.z)-.6))*.8,k==0.?CORAL:k==1.?TEAL:LILAC,.12+(abs(f.y+3.)<.7?.25:0.));}}}
#else
// the pocket cut down the middle, from the gumline to the bottom: the tooth's root on the left, the gum on the right, the path between them
void lamp(vec3 p){A(ell(p,vec3(1.9,2.5,1.9)),AMBERG,.4,1.);A(cylY(p-vec3(0,2.8,0),2.,.6),BRASS);A(cap(p,vec3(0,3,0),vec3(0,8,0),.5),WOODD);}
void hut(vec3 p,float s){vec3 q=p/s;float d=rbox(q-vec3(0,9,0),vec3(9,9,7),4.);for(float i=-1.;i<2.;i+=2.)d=smin(d,ell(q-vec3(i*4.6,17.,0),vec3(5.,4.4,6.)),3.);A(d*s,ENAMEL2,.1);A(max(ell(q-vec3(0,17.6,0),vec3(11,7,9)),-(q.y-17.6))*s,MOSS,.2*(n3(q)-.5));A(max(length(q.xy-vec2(3.6,11))-2.4,abs(q.z-7.)-1.)*s,AMBERG,.3,1.);A(max(max(abs(q.x+3.2)-2.4,abs(q.y-3.8)-3.8),abs(q.z-7.)-1.)*s,WOODD,.1);}
void model(vec3 p){float Y=-p.y,k=clamp(Y/300.,0.,1.);
  float lw=-68.-16.*k+7.*sin(Y*.034+.6)+3.*sin(Y*.09),rw=64.+20.*k+8.*sin(Y*.028+2.)+4.*sin(Y*.083);
  // the back of the pocket, in shadow
  float bk=p.z+16.-3.*n3(vec3(p.xy*.06,2.))*2.;A(bk*.7,GUMD,-.34+.16*(fbm(vec3(p.xy*.05,1.))-.5)-.1*k);
  // the root: enamel at the top, then cementum, with old tartar on it further down
  float t=smax(p.x-lw,p.z-14.,14.);t=smax(t,p.y-6.-7.*sin(p.x*.05+1.),10.);float en=smoothstep(48.,40.,Y+4.*sin(p.x*.12));A(t*.8,en>.5?ENAMEL2:BONE,en>.5?.08:-.12+.16*(fbm(vec3(p.x*.05,p.y*.02,1.))-.5));
  for(float i=0.;i<8.;i++){float y=-82.-i*27.;vec3 q=p-vec3(-68.-16.*(-y/300.)+7.*sin(-y*.034+.6)+3.*sin(-y*.09)-4.,y,12.);if(length(q)<26.)A(rock(q,8.+4.*h11(i+3.),i+2.)*.8,STONE,-.02);}
  // the gum, with grass on every edge
  float g=smax(rw-p.x,p.z-16.,16.);g=smax(g,p.y+6.-8.*sin(p.x*.06),12.);A(g*.75,GUM,.2*(fbm(vec3(p.xy*.05,4.))-.5)-.12*k);if(g<9.&&Y<40.){float e=max(g-2.4-2.6*n3(p*.5),-(p.y+14.-8.*sin(p.x*.06)+5.*n3(p*.4)));A(e*.6,TUFT,.3*(n3(p*.6)-.5));}
  // ledges to walk down, left and right by turns, grass and a lamp on each. The flowers are bud colored until it's well
  for(float i=0.;i<9.;i++){float s=mod(i,2.)*2.-1.,y=-34.-i*29.,kk=-y/300.;float w=s<0.?-68.-16.*kk+7.*sin(-y*.034+.6):64.+20.*kk+8.*sin(-y*.028+2.);vec3 q=p-vec3(w-s*6.,y,2.);if(length(q)>52.){A(length(q)-44.,GUM);continue;}
    float l=ell(q-vec3(0,-5.,0),vec3(33.+6.*h11(i),8.5,13.));l=smax(l,q.y,3.);A(l*.7,GUM,-.02+.14*(n3(p*.2)-.5));float tu=max(l-1.8-2.*n3(q*.7),-(q.y+1.8+3.*n3(vec3(q.x*.4,0,1.))));A(tu*.6,TUFT,.3*(n3(q*.8)-.5));
    for(float j=0.;j<6.;j++){vec3 f=q-vec3((h11(i*7.+j)-.5)*52.,2.4+1.6*h11(j+i),5.+5.*h11(j*3.+i));A(sph(f,2.1),mod(j,2.)<1.?FLOW:CAPT,.15);}if(mod(i,2.)<1.||i==5.)lamp(q-vec3(-s*20.,9,4));}
  // the village at the top, and the raft at the bottom
  hut(p-vec3(86,-13,4),1.05);hut(p-vec3(108,-19,6),.8);hut(p-vec3(-96,4,6),.95);
  float wy=-286.+1.2*sin(p.x*.2);A(max(p.y-wy,p.z-9.)*.8,WATER,.04+.16*sin(p.x*.16+p.y*.5));vec3 r=p-vec3(0,-279,4);for(float i=-3.;i<4.;i++)A(cap(r,vec3(i*8.,0,-7),vec3(i*8.,0,8),4.),WOODD,.12);A(cap(r,vec3(12,0,0),vec3(13,25,0),1.),WOOD);vec3 sl=r-vec3(5,15,0);A(max(max(abs(sl.x)-6.5+sl.y*.2,abs(sl.y)-8.),abs(sl.z)-1.),CORAL,.05);lamp(r-vec3(-17,6,4));}
#endif
