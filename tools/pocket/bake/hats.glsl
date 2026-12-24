// What a kit puts on Timmy's head (data/kits.js, world/heads.js). P: 0 which. The origin is the dip between his four cusps, so the brim is drawn a little under it: the cusps
// poke out round it. His colors are swapped as he's drawn (world/looks.js KITS); these are baked in theirs.
void model(vec3 p){float w=P[0];
  if(w<.5){ // Hygienist: a soft paper cap, gathered at the band, with a tooth on it
    float a=atan(p.z,p.x);vec3 q=p-vec3(0,4.5,0);A(ell(q,vec3(11.6,7.4,10.4))+.35*sin(a*14.),BLUEG,.12+.1*sin(a*14.));A(max(ell(p-vec3(0,1.,0),vec3(11.4,6.,10.2)),abs(p.y+.2)-1.5),WHITE,.05);
    vec3 t=p-vec3(-1.5,5.4,9.4);A(ell(t,vec3(2.6,2.2,1.6)),WHITE,.5);A(sph(t-vec3(-1.3,-2.1,0),1.2),WHITE,.4);A(sph(t-vec3(1.3,-2.1,0),1.2),WHITE,.4);
  }else if(w<1.5){ // Prosthodontist: a gold crown, the dental sort
    vec3 q=p-vec3(0,4.6,0);float d=rbox(q,vec3(8.4,5.,7.2),3.4);for(float i=0.;i<4.;i++){vec2 c=vec2(mod(i,2.)*2.-1.,floor(i/2.)*2.-1.);d=smin(d,ell(q-vec3(c.x*4.4,4.2,c.y*3.6),vec3(4.4,4.4,4.)),2.2);}
    d=smax(d,-cap(q,vec3(0,9.6,-12),vec3(0,9.6,12),2.4),1.5);A(d,BRASS,.2+.12*n3(p*.5));A(max(rbox(q-vec3(0,-4.4,0),vec3(9.,1.3,7.8),1.2),-1e3),BRASS,-.1);A(sph(p-vec3(-4.5,8.6,8.),1.1),WHITE,.7,.7);
  }else if(w<2.5){ // Pharmacist: a white pillbox cap with a capsule on it
    A(cylY(p-vec3(0,4.,0),9.6,4.)-.8,WHITE,-.02);A(max(abs(length(p.xz)-9.9)-.9,abs(p.y-1.8)-1.3),CORAL,.05);
    vec3 a=vec3(-4.6,11.,1.),b=vec3(5.,13.,1.);A(cap(p,a,b,3.1),p.x<.2?CORAL:CREAM,.2);A(sph(p-vec3(3.,14.4,3.),.8),WHITE,.7,.4);
  }else if(w<3.5){ // Surgeon: a green cap, flat on top, tied at the back
    vec3 q=p-vec3(0,4.4,0);A(smax(ell(q,vec3(11.,8.,10.)),q.y-4.6,2.),LEAF,.02+.05*sin(p.x*1.4));A(max(ell(p-vec3(0,1.2,0),vec3(11.6,7.,10.6)),abs(p.y-.4)-1.7),LEAF,-.18);
    vec3 k=vec3(-11.,1.,-3.);A(sph(p-k,2.),LEAF,-.05);A(cone(p,k,k+vec3(-5.,-3.5,-1.),1.1,1.9),LEAF,.1);A(cone(p,k,k+vec3(-3.,-6.,-1.),1.1,1.8),LEAF,0.);
  }else{ // Guardian: a steel helmet with a plume the color of a mouthguard
    vec3 q=p-vec3(0,2.6,0);A(max(ell(q,vec3(11.4,10.,10.6)),-(p.y+1.2)),STEEL,.1);A(max(abs(length(p.xz/vec2(1.,.94))-11.4)-1.1,abs(p.y)-1.5),BRASS,.05);A(max(ell(q,vec3(12.,10.7,11.2)),abs(p.z)-1.3),BRASS,.08);
    for(float i=0.;i<5.;i++){float a=1.35-i*.42;vec3 c=vec3(cos(a)*-1.*11.6-1.+0.,sin(a)*11.4+3.,0);A(ell(p-c-vec3(-1.,2.,0),vec3(3.6,4.4,2.7)),CAPR,.1*sin(i*2.4)+.08);}
  }
}
