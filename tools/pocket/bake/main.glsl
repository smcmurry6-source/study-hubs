#ifndef ZOOM
#define ZOOM 1. // how many pixels to a unit: 2 for what the page draws at its own size (win.js signs, menu.js)
#endif
vec4 M(vec3 p){R=vec4(1e5,0,0,0);model(p);return R;}
void main(){
  vec2 px=(floor(gl_FragCoord.xy)+.5+uTile-uOrg)/ZOOM; float cy=cos(uPitch),sy=sin(uPitch),ca=cos(uYaw),sa=sin(uYaw);
  vec3 rx=vec3(ca,0,-sa),f=vec3(sa*cy,sy,ca*cy),up=cross(f,rx); // f points at the viewer
  vec3 ro=rx*px.x+up*px.y+f*uNear,rd=-f; float t=0.,tmax=uNear*2.;vec4 h=vec4(1e5);bool hit=false;
  for(int i=0;i<220;i++){h=M(ro+rd*t);if(h.x<.06){hit=true;break;}t+=h.x*STEP;if(t>tmax)break;}
  if(!hit){oA=vec4(0);oB=vec4(.5,.5,0,1);return;}
  vec3 p=ro+rd*t;float e=NEPS;vec2 k=vec2(1,-1);
  vec3 n=normalize(k.xyy*M(p+k.xyy*e).x+k.yyx*M(p+k.yyx*e).x+k.yxy*M(p+k.yxy*e).x+k.xxx*M(p+k.xxx*e).x);
  float ao=0.,w=.5;for(int i=1;i<=5;i++){float s=float(i*i)*AOS;ao+=w*clamp((s-M(p+n*s).x)/s,0.,1.);w*=.62;}
  float hh=2.2,edge=clamp(1.+M(p-n*hh).x/hh,0.,1.);
  float bias=h.z-ao*.5+smoothstep(.12,.6,edge)*.16;
  vec3 v=vec3(dot(n,rx),dot(n,up),dot(n,f)); float z=dot(p,f);
  oA=vec4(h.y/255.,clamp(.5+bias*.5,1./255.,1.),clamp(h.w,0.,1.),1); oB=vec4(v.xy*.5+.5,clamp((z-uZ.x)/(uZ.y-uZ.x),1./255.,1.),1);
}
