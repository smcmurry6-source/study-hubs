#version 300 es
precision highp float; precision highp int;
uniform vec2 uOrg; uniform float uYaw,uPitch,uNear; uniform vec2 uZ; uniform float P[32]; uniform vec2 uTile;
layout(location=0) out vec4 oA; layout(location=1) out vec4 oB;
#define PI 3.14159265
vec4 R; // distance, material, bias, emission
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float h11(float n){return fract(sin(n*127.1)*43758.5453);} float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float h31(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return n3(p)*.55+n3(p*2.1+7.)*.3+n3(p*4.3+3.)*.15;}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;} float smax(float a,float b,float k){return -smin(-a,-b,k);}
float sph(vec3 p,float r){return length(p)-r;} float ell(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/max(b,1e-4);}
float box(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);} float rbox(vec3 p,vec3 b,float r){return box(p,b-r)-r;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.))-r;}
float cone(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-mix(r1,r2,h);}
float cylY(vec3 p,float r,float h){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h);return min(max(d.x,d.y),0.)+length(max(d,0.));} float cylZ(vec3 p,float r,float h){return cylY(p.xzy,r,h);} float cylX(vec3 p,float r,float h){return cylY(p.yxz,r,h);}
float torY(vec3 p,float R0,float r){return length(vec2(length(p.xz)-R0,p.y))-r;} float torZ(vec3 p,float R0,float r){return torY(p.xzy,R0,r);} float torX(vec3 p,float R0,float r){return torY(p.yxz,R0,r);}
void A(float d,float m,float b,float e){if(d<R.x)R=vec4(d,m,b,e);} void A(float d,float m){A(d,m,0.,0.);} void A(float d,float m,float b){A(d,m,b,0.);}
float rock(vec3 p,float r,float s){float d=sph(p,r);for(float i=0.;i<9.;i++){vec3 n=normalize(vec3(h11(s+i),h11(s+i+31.),h11(s+i+67.))-.5);d=max(d,dot(p,n)-r*(.66+.2*h11(s+i*3.)));}return d;}
