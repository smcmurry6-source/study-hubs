#ifdef D_couch
void model(vec3 p){FB vec3 q=p,m=vec3(abs(p.x),p.yz);A(cap(m,vec3(11,.4,4.4),vec3(10.6,3,4.),.55),WOOD,.1);A(cap(m,vec3(11,.4,-4.4),vec3(10.6,3,-4.),.55),WOOD);rb(q,vec3(-13,2.8,-6),vec3(13,5.4,6.2),1.,TILE,-.06);rb(m,vec3(.15,5,-3),vec3(11,8,6),1.1,TILE,.08);rb(m,vec3(.15,7,-6),vec3(11.4,13,-2.6),1.3,TILE,.04);rb(m,vec3(11,4,-6),vec3(13.4,10,6),1.,TILE,.02);vec3 a=q-vec3(-8,10,-1.4);a.yz=rot(-.3)*a.yz;A(rbox(a,vec3(2.6,2.5,1.),.9),TEAL,.1);a=q-vec3(8.4,9.8,-1.2);a.yz=rot(-.35)*a.yz;A(rbox(a,vec3(2.4,2.3,1.),.9),BRASS,.12);}
#endif
#ifdef D_egg
void model(vec3 p){FB vec3 q=p;A(cylY(q-vec3(0,.6,0),4.2,.4)-.2,STEEL,.05);A(cap(q,vec3(0,.8,0),vec3(0,5,0),.8),STEEL);vec3 e=q-vec3(0,12.4,-.4);e.yz=rot(.2)*e.yz;float o=ell(e,vec3(6.2,8.2,5.8)),i=ell(e-vec3(0,.6,2.),vec3(5.,6.8,5.6));A(max(max(o,-i),e.z-2.6)*.8,WHITE,-.05);A(max(max(o+.6,i-.5),-(i+.35))*.8+max(e.z-2.2,0.),CORAL,.0);A(ell(q-vec3(0,8.2,.8),vec3(4.5,1.9,4.2)),CORAL,.14);A(rbox(q-vec3(0,11.8,-1.4),vec3(2.6,2.2,1.),.9),AMBERG,.08);}
#endif
#ifdef D_glasstable
void model(vec3 p){vec3 q=p,m=vec3(abs(p.x),p.y,abs(p.z));A(cap(m,vec3(7.6,.4,4.4),vec3(3.,8.4,2.),.6),WOOD,.1);A(cap(m,vec3(0,3.6,0),vec3(5.6,3.6,3.2),.45),WOOD,.05);float d=max(length(q.xz/vec2(10,6.6))-1.,-1e3)*6.6;A(max(d,abs(q.y-9.)-.5)*.8,GLASS,.12+(abs(fract((q.x-q.z)*.11)-.5)<.1?.3:0.),.06);A(max(abs(d)-.3,abs(q.y-9.)-.7)*.8,BLUEG,.2);rb(q,vec3(-5.6,9.6,-2.4),vec3(-.8,10.6,1.6),.2,CORAL,.1);rb(q,vec3(-5,10.6,-1.8),vec3(-1.2,11.4,1.4),.2,WHITE,.02);A(ell(q-vec3(4,10.8,.4),vec3(2.4,1.5,2.4)),WHITE,-.05);A(sph(q-vec3(3.4,12.,.2),1.1),LEAF,.15);A(sph(q-vec3(4.9,12,.9),1.1),CORAL,.15);}
#endif
#ifdef D_arc
void model(vec3 p){FB vec3 q=p;rb(q,vec3(-6.6,0,-2.4),vec3(-2,1.8,2.4),.5,STONE,.08);vec2 c=q.xy-vec2(.6,16.);float l=length(c/vec2(5.,10.6));A(max(max(abs(l-1.)*5.-.45,abs(q.z)-.45),16.-q.y)*.7,STEEL,.15);A(cap(q,vec3(-4.4,1,0),vec3(-4.4,16,0),.45),STEEL,.12);A(max(ell(q-vec3(5.4,15.,0),vec3(3.4,3.6,3.4)),13.8-q.y)*.85,BRASS,.12);A(sph(q-vec3(5.4,13.6,0),1.9),AMBERG,.5,1.);}
#endif
#ifdef D_snake
void model(vec3 p){A(cone(p,vec3(0,.6,0),vec3(0,5.4,0),2.3,3.),WHITE,-.02);A(cylY(p-vec3(0,5.8,0),2.6,.25),WOODD,-.2);for(float i=0.;i<8.;i++){float a=i*2.4;vec3 b=vec3(cos(a)*1.3,5.6,sin(a)*1.3),t=vec3(cos(a)*(2.+h11(i)),12.+6.*h11(i+4.),sin(a)*(2.+h11(i)));vec3 v=p-b,n=t-b;float k=clamp(dot(v,n)/dot(n,n),0.,1.);A((length(v-n*k)-1.05*sqrt(1.-k*.94))*.8,k>.0&&h11(i+9.)>.5?LEAF:TEAL,.12*sin(p.y*2.4+i)+.02);}}
#endif
#ifdef D_records
void model(vec3 p){FB vec3 q=p,m=vec3(abs(p.x),p.yz);A(cap(m,vec3(5.8,.4,2.),vec3(5.2,3.4,1.8),.5),WOOD);A(cap(m,vec3(5.8,.4,-2.),vec3(5.2,3.4,-1.8),.5),WOOD);rb(q,vec3(-6.8,3,-3.2),vec3(6.8,10.4,3.2),.5,WOOD,.05);bx(q,vec3(-6,4,2.4),vec3(6,9.4,3.4),INK,-.1);float c=floor((q.x+6.)/.9),h=h11(c);A(max(box(q-vec3((c+.5)*.9-6.,6.1+h*.4,2.6),vec3(.36,2.1,.9)),abs(q.x)-5.8)*.8,h<.2?CORAL:h<.4?TEAL:h<.6?AMBERG:h<.8?LILAC:WHITE,.12);rb(q,vec3(-5.8,10.4,-2.8),vec3(3.2,11.8,2.8),.3,WHITE,-.02);vec3 d=q-vec3(-1.8,12.1,0);float a=atan(d.z,d.x)+P[0]*1.571;A(cylY(d,2.6,.25),INK,.12+(sin(a*2.)>.86?.4:0.)+(mod(length(d.xz),.8)<.3?.1:0.));A(cylY(d,.9,.32),CORAL,sin(a)>0.?.3:.05);A(cap(q,vec3(2.2,12.6,-1.8),vec3(.2,12.6,.8),.3),STEEL,.3);A(cone(q,vec3(5.2,10.6,0),vec3(5.2,12.4,0),1.,1.3),TEAL);A(sph(q-vec3(5.2,14,0),1.7),LEAF,.12);}
#endif
#ifdef D_ring
void model(vec3 p){WQ vec3 r=q-vec3(0,10.6,1.2);A(torZ(r,5.8,1.1),AMBERG,.42,.9);A(max(abs(length(r.xy)-5.8)-1.5,abs(r.z+.8)-.4),WHITE,-.05);A(cap(q,vec3(0,17,.6),vec3(0,20.6,.6),.3),STEEL,.2);A(cylZ(q-vec3(0,20.6,.6),.9,.5),STEEL,.2);}
#endif
#ifdef D_abstract
void model(vec3 p){WQ rb(q,vec3(-10,1,0),vec3(10,20.6,1.2),.2,WHITE,-.02);vec2 u=q.xy-vec2(0,10.8);float m=CREAM,b=.02;if(length(u-vec2(-3.6,2.8))<4.6){m=CORAL;b=.05;}if(length((u-vec2(3.4,-1.6))/vec2(5.2,3.8))<1.){m=TEAL;b=-.05;}if(length(u-vec2(4.6,5.4))<2.1){m=AMBERG;b=.1;}if(length((u-vec2(3.4,-1.6))/vec2(5.2,3.8))<1.&&length(u-vec2(-3.6,2.8))<4.6)m=WOODD;if(abs(u.y+6.4-.8*sin(u.x*.6))<.5)m=INK;bx(q,vec3(-9.2,1.8,0),vec3(9.2,19.8,1.5),m,b);}
#endif
#ifdef D_ledge
void model(vec3 p){WQ rb(q,vec3(-9.8,3,0),vec3(9.8,4.2,3.4),.3,WOOD,.15);rb(q,vec3(-8.6,4.2,.8),vec3(-7.4,9,2.8),.1,CORAL,.05);rb(q,vec3(-7.2,4.2,.8),vec3(-6.2,8.2,2.8),.1,TEAL,.05);rb(q,vec3(-6,4.2,.8),vec3(-4.7,9.4,2.8),.1,BRASS,.05);A(cone(q,vec3(-1,5,1.9),vec3(-1,6.4,1.9),1.,1.4),WHITE);A(sph(q-vec3(-1,8,1.9),1.8),LEAF,.12);A(cap(q,vec3(.4,7,2.2),vec3(2.4,2.2,3.4),.4),LEAF,.12);A(torZ(q-vec3(4.4,6.4,1.6),1.7,.5),WHITE,.0);A(cylY(q-vec3(8,5.4,1.8),1.,1.2),BLUEG,.1);A(sph(q-vec3(8,7.2,1.8),.7),BLUEG,.2);}
#endif
#ifdef D_whiterug
void model(vec3 p){float l=length(p.xz);A(max(l-10.,abs(p.y-.2)-.8-.4*n3(p*1.4))*.65,l>8.8?TILE:l>5.4&&l<6.2?TILE:WHITE,-.14+.2*(n3(p*1.7)-.5));}
#endif
