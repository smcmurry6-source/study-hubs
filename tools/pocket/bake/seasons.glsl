// What each season brings to the practice, outside and in. Each piece stands at its own foot.
void coat(vec3 q,float m){A(cone(q,vec3(0,0,0),vec3(0,-10,0),2.4,3.6)*.8,m,abs(q.y+5.)<.4?-.2:.05);A(cap(q,vec3(0,-1.5,2.6),vec3(0,-7.5,3.6),1.2),m,-.12);}
float tuft(vec2 g,float s){return h21(floor(g)+s);}
void leafy(vec3 p,float r,float s){vec2 q=p.xz;float k=length(q)/r;vec2 g=q/2.2,c=floor(g),f=fract(g)-.5;float h=h21(c+s);if(k<1.&&h>.35+k*.5){vec3 v=vec3((f.x+.3*(h-.5))*2.2,p.y-.5,f.y*2.2);A(ell(v,vec3(1.2,.55,.9))*.7,h>.85?TUFT:h>.68?AMBERG:LEAF,.15*(h-.5)+.05);}else A(max(length(vec3(f.x*2.2,p.y-.5,f.y*2.2))-.1,.45),LEAF);}
void pump(vec3 q,float r){float a=atan(q.z,q.x),k=length(q.xz);A((ell(q-vec3(0,r*.78,0),vec3(r,r*.8,r))+.5*pow(abs(sin(a*4.)),6.)*0.+.45*(1.-abs(sin(a*4.))))*.7,AMBERG,-.14-.2*step(abs(sin(a*4.)),.25));A(cap(q,vec3(0,r*1.4,0),vec3(.8,r*1.9,.3),.75),LEAF,-.1);}
void model(vec3 p){vec3 q=p;
#if WHAT==0
  A(sph(q-vec3(0,6,0),8.),SNOW,.12);A(sph(q-vec3(0,17,0),6.),SNOW,.14);A(sph(q-vec3(0,26,0),4.8),SNOW,.16);A(cone(q,vec3(3,26,3),vec3(6.4,25.6,6.4),1.2,.4),AMBERG,0.);A(min(sph(q-vec3(4.4,28,1.4),.95),sph(q-vec3(1.4,28,4.4),.95)),INK);A(torY(q-vec3(0,22,0),4.2,1.7),CORAL,.1*sin(atan(q.z,q.x)*9.));A(cap(q,vec3(3,21,4),vec3(4.4,14,6.4),1.5),CORAL,.1);A(cylY(q-vec3(0,30.6,0),6.,.7),INK,.15);A(cylY(q-vec3(0,34,0),4.,3.6),INK,.12);A(cylY(q-vec3(0,32,0),4.4,1.),TEAL,.1);A(cap(q,vec3(-5,18,0),vec3(-13,24,-4),.8),BARK);A(cap(q,vec3(4,18,-4),vec3(12,25,-9),.8),BARK);
#elif WHAT==1
  for(float s=-1.;s<2.;s+=2.){A(cap(q,vec3(-9,1,s*3.6),vec3(8,1,s*3.6),.8),STEEL,.1);A(cap(q,vec3(8,1,s*3.6),vec3(12,5,s*3.),.8),STEEL,.15);for(float i=0.;i<3.;i++)A(cap(q,vec3(-7.+i*6.,1,s*3.6),vec3(-7.+i*6.,5,s*3.),.6),WOODD);}for(float i=-1.;i<2.;i++)rb(q,vec3(-10,5,i*2.7-1.15),vec3(10,6.4,i*2.7+1.15),.4,CORAL,.12);A(cap(q,vec3(12,5,-3),vec3(12,5,3),.7),WOODD);A(cap(q,vec3(12,5,0),vec3(15,1,6),.45),ROPE,.1);
#elif WHAT==2
  // plates of ice along the quay, x 0 to 126: the wall is behind them
  for(float i=0.;i<10.;i++){vec2 c=vec2(6.+i*12.8,4.+7.*h11(i+2.));float a=h11(i*3.)*6.;vec2 u=rot(a)*(q.xz-c);float r=6.5+2.5*h11(i+5.),d=max(max(abs(u.x)-r,abs(u.y)-r*.72),dot(abs(u),vec2(.7,.72))-r*.98);A(max(d,abs(q.y)-.8)*.8,SNOW,d>-1.2?.25:.04-.12*step(.7,n3(vec3(q.xz*.4,2.))));}
  for(float i=0.;i<7.;i++){vec2 c=vec2(10.+i*17.5,17.+5.*h11(i+9.));vec2 u=rot(h11(i)*5.)*(q.xz-c);float r=3.+1.6*h11(i+4.);A(max(max(abs(u.x)-r,abs(u.y)-r*.7),abs(q.y)-.6)*.8,SNOW,.1);}
#elif WHAT==3
  // what's left of the snow
  {float r=length(q.xz/vec2(22,13)+.16*vec2(n3(vec3(q.xz*.16,1.))-.5,n3(vec3(q.xz*.16,6.))-.5)*2.2);A(max((q.y-3.2*(1.-r*r))*.5,-q.y-.2),SNOW,.08+(h21(floor(q.xz))>.94?-.2:0.));}
#elif WHAT==4
  {float r=length(q.xz/vec2(20,11))+.35*(n3(vec3(q.xz*.12,3.))-.5);A(max(abs(q.y)-.5,(r-1.)*9.)*.8,GLASS,r>.86?-.3:-.12+.28*step(.62,n3(vec3(q.x*.09+q.z*.2,q.z*.3,1.))),.05);}
#elif WHAT==5
  rb(q,vec3(0,-1,-5),vec3(46,2.4,5),1.,WOODD,.05);A(inBox(q,vec3(1.4,0,-3.8),vec3(44.6,2.8,3.8)),BARK,-.1+.2*n3(q));for(float i=0.;i<17.;i++){vec3 b=vec3(3.+i*2.55,2,(mod(i,3.)-1.)*2.5),t=b+vec3(h11(i)-.5,6.+3.4*h11(i+4.),0);if(length(q.xz-b.xz)>5.){A(length(q.xz-b.xz)-3.5,LEAF);continue;}A(cap(q,b,t,.45),LEAF,-.05);A(cone(q,b,b+vec3(1.8*sin(i),4.,1.5*cos(i)),.9,.2),LEAF,.1);A(ell(q-t-vec3(0,1.2,0),vec3(1.55,2.1,1.55)),mod(i,4.)<1.?AMBERG:mod(i,4.)<2.?CORAL:mod(i,4.)<3.?FLOW:LILAC,mod(i,4.)<1.?-.1:.12);}
#elif WHAT==6
  for(float i=0.;i<7.;i++){vec3 b=vec3(4.+i*6.4,0,(mod(i,2.)-.5)*5.),t=b+vec3(h11(i)*2.-1.,20.+11.*h11(i+4.),0);if(length(q.xz-b.xz)>12.){A(length(q.xz-b.xz)-10.,LEAF);continue;}A(cap(q,b,t,.8),LEAF,-.12);for(float j=0.;j<3.;j++){vec3 l=q-mix(b,t,.3+j*.22);l.xz=rot(i+j*2.2)*l.xz;A(ell(l-vec3(3,0,0),vec3(3.4,.8,1.9))*.8,LEAF,.1);}vec3 f=q-t-vec3(1.2,1,1.2);f.xz=rot(-.785)*f.xz;f.yz=rot(.35)*f.yz;float a=atan(f.y,f.x);A(max(length(f.xy)-4.6-.9*sin(a*9.),abs(f.z)-.7)*.6,AMBERG,.14);A(ell(f-vec3(0,0,.6),vec3(2.3,2.3,1.1)),BARK,.05);}
#elif WHAT==7
  // a parasol, a deck chair under it and a cold drink
  A(cap(q,vec3(0,0,0),vec3(0,34,0),.9),WOOD,.1);{vec3 u=q-vec3(0,33,0);float a=atan(u.z,u.x),k=length(u.xz);float d=max(length(vec3(u.x,(u.y+17.)*1.02,u.z))-22.+.5*cos(a*8.),-(u.y+1.))*.8;d=max(d,-(length(vec3(u.x,u.y+18.,u.z))-21.4));A(d,mod(floor(a*8./6.2832+.0),2.)<1.?CORAL:WHITE,mod(floor(a*8./6.2832),2.)<1.?.1:-.1);A(sph(u-vec3(0,5.6,0),1.),BRASS,.2);}
  {vec3 c=q-vec3(7,0,8);A(min(cap(c,vec3(-6,0,-4),vec3(7,8,-4),.7),cap(c,vec3(-6,0,4),vec3(7,8,4),.7)),WOOD);A(min(cap(c,vec3(7,0,-4),vec3(-9,15,-4),.7),cap(c,vec3(7,0,4),vec3(-9,15,4),.7)),WOOD,.08);float d=min(cap(vec3(c.x,c.y,c.z*.3),vec3(-9,14.4,0),vec3(-2,6,0),.8),cap(vec3(c.x,c.y,c.z*.3),vec3(-2,6,0),vec3(7,7.6,0),.8));A(max(d,abs(c.z)-3.8)*.7,TEAL,mod(c.z+8.,2.6)<1.2?.35:.05);}A(cylY(q-vec3(-8,2.4,10),2.6,2.4),WOOD,.1);A(cylY(q-vec3(-8,6.2,10),1.1,1.5),AMBERG,0.);A(cap(q,vec3(-8,7,10),vec3(-7,10,10),.35),CORAL,.2);
#elif WHAT==8
  {float r=length(q.xz/vec2(15,12)),n=n3(q*.7)+.6*n3(q*1.7);float d=(q.y-9.*exp(-r*r*2.4)+1.2-1.1*(n-.8))*.5;float h=h31(floor(q*.62));A(max(max(d,(r-1.15)*8.),-q.y-.2),h>.72?TUFT:h>.45?AMBERG:LEAF,.3*(h-.5)-(h>.45&&h<=.72?.2:0.));}A(cap(q,vec3(13,0,5),vec3(3,26,-2),.8),WOOD,.1);for(float i=-3.;i<4.;i++)A(cap(q,vec3(13.5+i*.4,1.5,5.5-i*1.3),vec3(16.+i*.7,-.5,7.-i*1.6),.35),INK,.25);
#elif WHAT==9
  pump(q-vec3(-4,0,2),7.);pump(q-vec3(8,0,5),5.);pump(q-vec3(4,0,-7),4.4);for(float i=0.;i<4.;i++){vec3 l=q-vec3(-11.+i*6.5,1,9.-i*1.);A(ell(l,vec3(2.6,.7,1.6)),LEAF,-.05);}
#elif WHAT==10
  leafy(q,32.,0.);
#elif WHAT==11
  {vec2 g=q.xz/4.6,c=floor(g),f=(fract(g)-.5)*4.6;float h=h21(c),k=length(q.xz)/31.;vec3 v=vec3(f.x+2.*(h-.5),q.y,f.y+1.5*(h21(c+3.)-.5));if(k<1.&&h>.5+k*.35){float t=.7+h*.8;A(ell(v-vec3(.4,.2,.5),vec3(1.9,.7,1.5))*.8,LEAF,.02);A(ell(v-vec3(0,t+.4,0),vec3(1.35,.7,1.35))*.8,h>.86?CORAL:h>.74?AMBERG:WHITE,h>.86?.1:-.08);A(sph(v-vec3(0,t+.9,0),.55)*.8,AMBERG,.1);}else A(1.2,LEAF);}
#elif WHAT==12
  // the coat rack: coats, raincoats, sun hats, scarves
  A(cylY(q-vec3(0,.8,0),5.,.6)-.4,WOODD);A(cap(q,vec3(0,0,0),vec3(0,31,0),1.),WOODD,.08);A(sph(q-vec3(0,32.4,0),1.7),BRASS,.2);for(float i=0.;i<4.;i++){float a=i*1.571+.4;vec3 h=vec3(cos(a)*4.6,28.6,sin(a)*4.6);A(cap(q,vec3(0,26.6,0),h,.6),WOODD,.12);vec3 v=q-h;float k=P[0];v.xz=rot(a-1.571)*v.xz;
    if(k<.5){if(i<3.)coat(v-vec3(0,-1,.5),i<1.?CORAL:i<2.?TEAL:BRASS);else{A(cap(v,vec3(0,-.6,.6),vec3(0,-12.,1.6),1.5),CREAM,mod(v.y,4.)<1.6?-.25:.05);}}
    else if(k<1.5){if(i<2.)coat(v-vec3(0,-1,.5),AMBERG);}
    else if(k<2.5){if(i<3.){vec3 u=v-vec3(0,-3.2,2.4);u.yz=rot(1.2)*u.yz;A(cylY(u,4.6,.4)-.3,CREAM,.02);A(max(sph(u,2.9),-u.y),CREAM,.12);A(cylY(u-vec3(0,.9,0),3.,.7),i<1.?CORAL:i<2.?BLUEG:LEAF,.05);}}
    else A(cap(v,vec3(0,-.6,.6),vec3(0,-10.-3.*h11(i),1.8),1.5),i<1.?CORAL:i<2.?AMBERG:i<3.?TEAL:LILAC,(i==1.?-.3:0.)+(mod(v.y+i,4.)<1.6?-.2:.06));}
#elif WHAT==13
  for(float i=0.;i<4.;i++){vec3 b=q-vec3(-6.+i*3.6+(i>1.?1.4:0.),0,0);float m=i<2.?CORAL:TEAL;A(cap(b,vec3(0,1.4,0),vec3(0,5.4,0),1.35),m,b.y>4.6?.4:0.);A(cap(b,vec3(0,1.1,0),vec3(0,1.1,2.4),1.2),m,.1);}
#elif WHAT==14
  rb(q,vec3(-6,1.6,-2.6),vec3(6,17,2.6),1.4,CREAM,-.12);for(float i=0.;i<4.;i++)A(cap(q,vec3(-3.6+i*2.4,4,2.9),vec3(-3.6+i*2.4,14,2.9),.75),AMBERG,-.1,.95);for(float s=-1.;s<2.;s+=2.)A(sph(q-vec3(s*4.,1.,0),1.2),INK);A(cap(q,vec3(-6,3,0),vec3(-9,0,-2),.4),INK,.2);
#elif WHAT==15
  A(cone(q,vec3(0,1.6,0),vec3(0,5,0),2.4,1.6),BLUEG,.05);A(torY(q-vec3(0,6,0),1.6,.45),BLUEG,.25);for(float i=0.;i<6.;i++){float a=i*2.4;vec3 t=vec3(cos(a)*3.,11.+3.*h11(i),sin(a)*3.);A(cap(q,vec3(0,5,0),t,.4),LEAF,-.05);A(ell(q-t-vec3(0,1.2,0),vec3(1.5,2.,1.5)),mod(i,3.)<1.?AMBERG:mod(i,3.)<2.?CORAL:FLOW,mod(i,3.)<1.?-.1:.12);}
#elif WHAT==16
  // an open umbrella: where a walker's hand would be is at 0,0
  A(cap(q,vec3(0,-4,0),vec3(0,12,0),.6),WOOD,.1);{vec3 u=q-vec3(0,12,0);float a=atan(u.z,u.x);float d=max(length(vec3(u.x,u.y+8.,u.z))-13.+.6*abs(cos(a*3.)),-(u.y-.6+.8*abs(cos(a*3.))))*.7;d=max(d,-(length(vec3(u.x,u.y+8.6,u.z))-12.4));A(d,CLOTH1,.05+(abs(sin(a*3.))<.12?-.25:0.));A(cap(u,vec3(0,4,0),vec3(0,6.6,0),.5),INK,.2);}
#elif WHAT==17
  A(cylY(q-vec3(0,.8,0),5.,.6)-.4,TEAL,.05);A(cap(q,vec3(0,1,0),vec3(0,24,0),.9),STEEL,.1);{vec3 u=q-vec3(0,27,1);u.xz=rot(-.6)*u.xz;A(cap(u,vec3(0,0,-3),vec3(0,0,-.4),2.),TEAL,.1);vec2 k=rot(P[0])*u.xy;float a=atan(k.y,k.x);float w=abs(sin(a*1.5));A(max(max(length(u.xy)-6.4,abs(u.z-1.)-.5),(.42-w)*3.)*.7,CREAM,.1);A(sph(u-vec3(0,0,1.4),1.4),CORAL,.2);A(torZ(u-vec3(0,0,1.),7.6,.55),STEEL,.25);for(float i=0.;i<3.;i++){float b=i*1.047;vec2 e=vec2(cos(b),sin(b))*7.6;A(cap(u,vec3(-e,2.),vec3(e,2.),.28),STEEL,.2);}}
#elif WHAT==18
  pump(q,4.);
#elif WHAT==19
  // Floss, flat out on the cool tiles
  {float b=.3*sin(P[0]);vec3 u=q;float s=sin(u.x*1.1+u.z*.3);A(cap(vec3(u.x,u.y*1.25,u.z),vec3(-6,2.6,0),vec3(4,2.8+b,0),3.5),CATF,s>.5?-.28:.06);vec3 h=u-vec3(9.4,2.8,1);A(ell(h,vec3(3.7,3.1,3.6)),CATF,.08);A(cone(h,vec3(.4,2.2,-2.2),vec3(1.,5.,-3.),1.4,.4),CATF);A(cone(h,vec3(.4,2.2,2.2),vec3(1.,5.,3.),1.4,.4),CATF);A(ell(h-vec3(2.9,-.7,.6),vec3(1.2,1.1,1.5)),WHITE,-.1);for(float i=-1.;i<2.;i+=2.){A(cap(u,vec3(3.5,1.2,i*2.6),vec3(8.,1.,i*5.4),1.2),CATF,.05);A(cap(u,vec3(-6,1.2,i*2.6),vec3(-10.,1.,i*4.6),1.2),CATF,-.05);A(sph(u-vec3(8.6,1.,i*5.7),1.3),WHITE,-.1);A(cap(h,vec3(3.,.7,i*1.1+.4),vec3(2.6,.6,i*2.4+.4),.4),INK);}for(float i=0.;i<5.;i++)A(sph(u-vec3(-9.5-i*1.8,1.4,(i>3.?.9*sin(P[0]):0.)+i*i*.22),1.3),i>3.?WHITE:CATF,mod(i,2.)<1.?-.1:.05);}
#elif WHAT==20
  {float w=P[0];if(P[1]<.5){vec3 u=q;u.xy=rot(w*.7)*(u.xy-vec2(0,3.4))+vec2(0,3.4);A(ell(u-vec3(0,3.6,0),vec3(3.2,2.4,2.3)),CORAL,.0);A(ell(u-vec3(.8,2.8,0),vec3(2.4,1.6,1.9)),CREAM,.05);A(sph(u-vec3(2.8,5.8,0),1.9),BARK,.1);A(cone(u,vec3(4.2,5.8,0),vec3(6.,5.5,0),.7,.15),AMBERG);A(cap(u,vec3(-2.6,4,0),vec3(-5.6,4.8,0),.8),BARK);A(min(cap(q,vec3(0,1.6,1),vec3(.3,0,1),.3),cap(q,vec3(0,1.6,-1),vec3(.3,0,-1),.3)),INK);}
   else{float f=sin(w*1.571)*4.4-1.;A(ell(q-vec3(0,4,0),vec3(3.6,1.7,1.7)),WHITE,-.05);A(sph(q-vec3(3.2,4.6,0),1.4),WHITE,0.);A(cone(q,vec3(4.4,4.6,0),vec3(6.,4.3,0),.6,.15),AMBERG);for(float s=-1.;s<2.;s+=2.)A(cone(q,vec3(0,4.6,s),vec3(-1.2,4.6+f,s*6.6),1.2,.4),STEEL,.1);}}
#elif WHAT==21
  leafy(q,32.,5.);
#elif WHAT==22
  {vec3 u=q;float t=max(max(abs(u.x)-9.-.35*(u.y-6.),abs(u.z)-5.-.35*(u.y-6.)),max(4.-u.y,u.y-11.));A(max(t,-max(max(abs(u.x)-8.-.35*(u.y-6.),abs(u.z)-4.-.35*(u.y-6.)),5.-u.y))*.7,TEAL,u.y>10.2?.35:.05);A(cylZ(u-vec3(11,2.6,0),2.9,.8),INK,.15);A(cylZ(u-vec3(11,2.6,0),1.2,1.1),STEEL,.2);for(float s=-1.;s<2.;s+=2.){A(cap(u,vec3(11,3,s*2.),vec3(-16,8.4,s*5.),.7),WOOD,.1);A(cap(u,vec3(-7,5,s*4.),vec3(-8,0,s*4.6),.7),STEEL);}float n=n3(u*.8);A((ell(u-vec3(0,9.6,0),vec3(9.4,5.2,5.6))-1.2*n)*.6,h31(floor(u*.6))>.6?TUFT:h31(floor(u*.6))>.3?AMBERG:LEAF,.35*(h31(floor(u*.6))-.6));}
#elif WHAT==23
  A(cylY(q-vec3(0,1,0),2.8,.7)-.2,INK,.1);A(cylY(q-vec3(0,4.6,0),2.,2.8),AMBERG,.4,1.);A(cone(q,vec3(0,8,0),vec3(0,10,0),3.2,1.)*.8,INK,.15);A(torZ(q-vec3(0,12,0),1.9,.35),INK,.2);for(float k=0.;k<4.;k++){vec2 g=vec2(cos(k*1.571),sin(k*1.571))*2.3;A(cap(q,vec3(g.x,1.4,g.y),vec3(g.x,7.8,g.y),.4),INK);}
#elif WHAT==24
  // umbrellas in their stand
  A(max(cylY(q-vec3(0,4.5,0),3.6,4.5),-cylY(q-vec3(0,6.,0),2.8,4.6))*.8,BLUEG,abs(q.y-6.5)<.7?.4:.02);for(float i=0.;i<3.;i++){float a=i*2.1+.5;vec3 b=vec3(cos(a)*1.2,3,sin(a)*1.2),t=vec3(cos(a)*3.2,15.,sin(a)*3.2);A(cone(q,mix(b,t,.25),mix(b,t,.85),1.,1.7),i<1.?CORAL:i<2.?AMBERG:TEAL,.08*sin(q.y*2.+i));A(cap(q,t-vec3(0,1,0),t+vec3(0,3,0),.55),WOODD,.1);A(cap(q,t+vec3(0,3,0),t+vec3(1.6,3.6,.6),.55),WOODD,.2);}
#elif WHAT==25
  // a window swung open, on the wall at x = 0: both sides stand out into the room and the curtain breathes. P: how far
  {float b=P[0];for(float s=-1.;s<2.;s+=2.){vec3 u=q-vec3(2.,0,s*9.);u.xz=rot(s*.35)*u.xz;float o=max(max(abs(u.y-8.5)-8.5,abs(u.x-4.4)-4.4),abs(u.z)-.6),n=max(max(abs(u.y-8.5)-7.,abs(u.x-4.4)-3.),abs(u.z)-2.);A(max(o,-n),WOOD,.2);A(max(max(abs(u.y-8.5)-7.,abs(u.x-4.4)-3.),abs(u.z)-.2),BLUEG,.35,.1);}
   A(inBox(q,vec3(-1,0,-8.4),vec3(2.6,17,8.4)),BLUEG,.62-.02*q.y,.25);for(float s=-1.;s<2.;s+=2.){float k=(17.-q.y)/17.;vec3 v=q-vec3(3.6+(2.4+1.8*b)*k*k,0,s*(9.6-1.5*k));A(max(max(abs(v.z)-2.4,abs(v.y-7.5)-9.6),abs(v.x)-.7-.3*sin(q.z*2.4))*.6,WHITE,-.05+.1*sin(q.z*2.4+b));}}
#elif WHAT==26
  // the fire in the waiting room's hearth, for the days that need one: it stands at the hearth, on the wall at x = 0
  {vec3 f=q.zyx;float t=P[0];for(float i=-1.;i<2.;i++){float w=sin(t+i*2.1),v=sin(t*2.+i);A(cone(f,vec3(i*3.,4,8.6),vec3(i*3.4+.9*w,10.6-abs(i)*2.8+1.5*v,8.6),2.2,.4),AMBERG,.4-abs(i)*.15,1.);}A(sph(f-vec3(2.*sin(t),12.+2.*sin(t*2.),8.8),.7),AMBERG,.5,1.);}
#elif WHAT==27
  // stockings along the mantel
  for(float i=-1.;i<2.;i++){vec3 s=q.zyx-vec3(i*8.,21.5,9.6);float d=min(cap(s,vec3(0,2.5,0),vec3(0,-1.6,0),1.6),cap(s,vec3(0,-1.6,0),vec3(1.8,-2.2,.4),1.5));A(d,i==0.?TEAL:CORAL,.05);A(cylY(s-vec3(0,3,0),1.8,.9),WHITE,-.05);}
#endif
}
