// the germs' eyes: a big round one with a brass ring, a slit of ink, a glint, and a heavy lid. P[4] is the brow's slant, P[3] how shut it is
// P, for every germ: 0 time 1 squash 2 mouth 3 lid 4 brow 5 armL reach 6 armR raise 7 lean 8 look x 9 look y 10 puff 11 its own (a spin, a swing) 12 wobble
float eyeBall(vec3 p,vec3 c,float r,vec2 look,float lid,float side){
  vec3 q=p-c;float d=sph(q,r);vec3 n=normalize(q);vec3 ax=normalize(vec3(look,1.));float a=acos(clamp(dot(n,ax),-1.,1.));float m=EYEW,b=.05,e=0.;
  if(a<.62){m=BRASS;b=-.05+(a<.45?.15:-.25);}vec3 t=n-ax*dot(n,ax);if(length(vec2(t.x*1.9,t.y))<.36&&dot(n,ax)>0.){m=INK;b=-.4;}if(length(n-normalize(vec3(look+vec2(-.28,.32),1.)))<.2){m=WHITE;b=.7;e=.35;}A(d,m,b,e);
  // the heavy lid, cut on a slant so it scowls
  vec3 lq=q;lq.xy=rot(side*P[4])*lq.xy;float ld=max(sph(q,r+1.5),-(lq.y-r*(1.-lid*2.)));ld=smax(ld,-(lq.y-r*(1.-lid*2.)),1.);A(ld,SLIME,-.1);A(max(sph(q,r+2.1),abs(lq.y-r*(1.-lid*2.)-.8)-1.),SPOT,-.2);float bl=max(sph(q,r+1.2),q.y+r*.72);A(bl,SLIME,0.);return d;}
