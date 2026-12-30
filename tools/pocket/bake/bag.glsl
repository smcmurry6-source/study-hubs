// The supply bag (ui/bag.js): a doctor's bag, shut to wide open. P: 0 how far open, 1 the clasp (0 shut, 1 sprung), 2 squash, 3 how high what's inside is.
float bagW(float y){float t=smoothstep(2.,40.,y);return mix(25.,mix(3.2,30.,P[0]),t);}
void grip2(vec3 p,float m){A(cap(p,vec3(-9,0,0),vec3(9,0,0),3.1),m,mod(p.x,3.)<1.?-.25:.08);A(cylX(p-vec3(-11,0,0),3.4,1.4),BRASS,.1);A(cylX(p-vec3(11,0,0),3.4,1.4),BRASS,.1);}
void handle(vec3 p,float s){vec3 q=p-vec3(0,41,bagW(40.)*s);q.yz=rot(s*(.12+P[0]*1.15))*q.yz;vec3 r=q;r.x=abs(r.x);float d=cap(r,vec3(21,0,0),vec3(20,9,0),1.7);d=min(d,cap(r,vec3(20,9,0),vec3(11,15,0),1.7));A(d,LEATHER,-.05);grip2(q-vec3(0,15.5,0),LEATHER);A(sph(r-vec3(21,0,s),2.8),BRASS,.12);}
void tuck(vec3 p,vec3 at,float lean,float m,float k){vec3 q=(p-at-vec3(0,(P[3]-1.)*34.,0))/1.18;q.xy=rot(lean)*q.xy;
  A(cylY(q,2.4,15.)-.3,m,mod(q.y,3.)<1.?-.3:.08);
  if(k<.5){A(cylZ(q-vec3(0,22,0),7.4,1.2)-.4,length(q.xy-vec2(0,22))<5.6?GLASS:STEEL,length(q.xy-vec2(0,22))<5.6?(abs(q.x-q.y+23.5)<1.3||abs(q.x-q.y+20.2)<.5?.3:-.34):-.12,0.);}
  else if(k<1.5){A(cone(q,vec3(0,14,0),vec3(0,20,0),1.8,1.4),STEEL,.1);A(ell(q-vec3(3.4,23,0),vec3(5.4,3.2,2.4)),STEEL,.22);}
  else if(k<2.5){A(rbox(q-vec3(0,20,0),vec3(2.6,6,2),1.),q.z>0.&&mod(q.y,2.4)<1.2?WHITE:BLUEG,.15);}
  else {A(cylY(q-vec3(0,16,0),3.6,4.),STEEL,.05);A(cone(q,vec3(0,20,0),vec3(4,26,0),3.2,2.6),STEEL,.12);A(cylY(q-vec3(5,24.,0),1.1,3.4),BRASS,.25);}}
void model(vec3 p){
  p.y*=1.+P[2]*.16;p.xz*=1.-P[2]*.07;p.y+=24.;
  float y=p.y,t=smoothstep(2.,40.,y),w=bagW(y),hx=mix(54.,49.,t)+sin(y*.12)*.4;
  // leather, bellied and a little creased, and hollow from halfway up
  float belly=2.6*exp(-pow((y+6.)/16.,2.)),cr=(n3(p*vec3(.09,.16,.09))-.5)*1.1;
  vec2 q=abs(vec2(p.x,p.z))-vec2(hx-7.,w+belly-min(w,7.));float side=length(max(q,0.))+min(max(q.x,q.y),0.)-min(w,7.);
  float body=smax(side,abs(y-6.)-34.,3.5)+cr*(1.-t);
  vec2 qi=abs(vec2(p.x,p.z))-vec2(hx-5.,w-2.2);float inn=max(max(qi.x,qi.y),-(y+4.));
  float seam=(abs(abs(p.x)-37.)<.8&&p.z>0.)?-.42:0.,st=(abs(abs(p.x)-34.6)<.6||abs(abs(p.x)-39.4)<.6)&&mod(y,4.)<2.?.32:0.;
  float d=max(body,-inn);
  if(inn<.9&&y>-3.)A(d*.62,CORAL,-.12+smoothstep(4.,38.,y)*.12,.03+P[0]*.12*smoothstep(38.,4.,y));else A(d*.62,LEATHER,.04+seam+st+(n3(p*.22)-.5)*.2);
  // two straps down the front and round the bottom, each with its buckle
  for(float s=-1.;s<2.;s+=2.){vec3 r=p;r.x-=s*28.;float zf=bagW(min(y,30.))+belly+1.;A(max(max(abs(r.x)-4.2,abs(r.z-zf)-1.5),abs(y-1.)-27.)*.7,TEAL,(abs(abs(r.x)-3.)<.6&&mod(y,3.)<1.5)?.5:.12);vec3 b=r-vec3(0,-4,zf+1.6);A(max(rbox(b,vec3(6.2,5.2,1.3),1.),-box(b,vec3(3.4,2.4,4.))),BRASS,.15);A(cap(b,vec3(0,-3,.8),vec3(0,3,.8),.8),BRASS,.3);}
  // corners and feet
  vec3 c=vec3(abs(p.x),p.y,abs(p.z));A(max(sph(c-vec3(46,-21,19),10.5),-1e3),BRASS,(length(c-vec3(50,-20,28))<2.)?.6:.04);A(cylY(c-vec3(40,-30,15),3.6,2.2),BRASS,-.1);
  // the tooth on the front, enamel on a brass plate
  vec3 e=p-vec3(0,-1,25.+2.6+1.);A(cylZ(e,14.6,1.6)-.5,BRASS,length(e.xy)>12.4?.28:-.2);vec3 g=e-vec3(0,1,2.);g.x=abs(g.x);float th=rbox(g-vec3(0,2.6,0),vec3(7.6,5,1.6),2.);th=smin(th,cap(g,vec3(4,6.4,0),vec3(4,6.6,0),2.7),2.);th=smin(th,cone(g,vec3(4.2,-1,0),vec3(5,-8.6,0),3.1,1.4),2.);A(th,ENAMEL,.22,.05);
  // the jaws: a brass frame, two halves
  for(float s=-1.;s<2.;s+=2.){vec3 r=p-vec3(0,40,bagW(40.)*s);A(rbox(r,vec3(50.5,2.7,2.5),1.3),BRASS,abs(r.y)<.5?-.25:.14);A(cap(vec3(abs(p.x),p.y,p.z),vec3(49.5,40,bagW(40.)*s),vec3(51.5,22,0),1.9),BRASS,.05);handle(p,s);}
  // the clasp
  {vec3 r=p-vec3(0,40,bagW(40.)+3.);r.yz=rot(-P[1]*1.5)*r.yz;A(rbox(r-vec3(0,-3.,1.),vec3(6.4,6.4,1.5),1.),BRASS,.24,.1);A(sph(r-vec3(0,-4,2.8),2.3),CORAL,.45,.2);}
  if(P[3]>.02){tuck(p,vec3(-30,26,-6),.22,TEAL,0.);tuck(p,vec3(-12,30,4),.06,PINK,1.);tuck(p,vec3(9,29,-8),-.05,CREAM,2.);tuck(p,vec3(29,25,3),-.24,BRASS,3.);
    A(sph(p-vec3(19,32.+(P[3]-1.)*30.,10),7.),LILAC,.1);A(rbox(p-vec3(-22,27.+(P[3]-1.)*30.,10),vec3(7,8,4),2.),BLUEG,.15);}
}
