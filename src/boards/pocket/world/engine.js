/* Crown Harbor's renderer. Sprites are stored as material, shade, glow, surface direction and depth, not as finished
   colors, so every lantern, spark and headlamp lights them pixel by pixel. Everything is drawn small and scaled up. */
'use strict';
{
  const VS_SPR = `#version 300 es
  layout(location=0) in vec3 aP;layout(location=1) in vec4 aR;layout(location=2) in vec2 aO;layout(location=3) in vec4 aM;layout(location=4) in vec2 aZ;layout(location=5) in vec4 aE;layout(location=6) in vec4 aS;layout(location=7) in vec4 aT;
  uniform vec2 uV;out vec2 vC;flat out vec4 vR,vE,vS,vT;flat out vec3 vZ,vF;
  void main(){vec2 c=vec2(gl_VertexID&1,gl_VertexID>>1);vC=c*aR.zw;vec2 l=vC-aO;vec2 p=aP.xy+vec2(aM.x*l.x+aM.y*l.y,aM.z*l.x+aM.w*l.y);vR=aR;vE=aE;vS=aS;vT=aT;vZ=vec3(aP.z,aZ);vF=vec3(sign(aM.x+.0001),aO.y,aO.x);gl_Position=vec4(p.x/uV.x*2.-1.,1.-p.y/uV.y*2.,0,1);}`;
  const FS_SPR = `#version 300 es
  precision highp float;precision highp int;uniform highp sampler2D uA[7];uniform sampler2D uB[7];uniform vec2 uS[7];in vec2 vC;flat in vec4 vR,vE,vS,vT;flat in vec3 vZ,vF;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
  vec3 tx(ivec2 p){int i=int(vE.x+.5);return i==0?texelFetch(uA[0],p,0).rgb:i==1?texelFetch(uA[1],p,0).rgb:i==2?texelFetch(uA[2],p,0).rgb:i==3?texelFetch(uA[3],p,0).rgb:i==4?texelFetch(uA[4],p,0).rgb:i==5?texelFetch(uA[5],p,0).rgb:texelFetch(uA[6],p,0).rgb;}
  float s1(vec2 q){int i=int(vE.x+.5);return i==0?textureLod(uB[0],q,0.).r:i==1?textureLod(uB[1],q,0.).r:i==2?textureLod(uB[2],q,0.).r:i==3?textureLod(uB[3],q,0.).r:i==4?textureLod(uB[4],q,0.).r:i==5?textureLod(uB[5],q,0.).r:textureLod(uB[6],q,0.).r;}
  vec3 shape(ivec2 p){int i=int(vE.x+.5);vec2 q=(vec2(p)+.5)/vec2(uS[i].x*3.,uS[i].y);return vec3(s1(q),s1(q+vec2(1./3.,0)),s1(q+vec2(2./3.,0)));}
  void main(){ivec2 c=ivec2(clamp(floor(vC),vec2(0),vR.zw-1.));ivec2 p=ivec2(vR.xy)+c;vec3 a=tx(p);if(a.r<.004)discard;if(vE.w<1.&&float(c.y)<vR.w*(1.-vE.w)+2.*sin(float(c.x)*.7))discard;
   vec3 b=shape(p);float m=floor(a.r*255./4.+.5),m0=m;for(int i=0;i<4;i++)if(vS[i]>0.&&abs(m-vS[i])<.5){m=vT[i];break;}
   // 128 and up: not a ramp, but where a wallpaper is in the decorations' sheet, or (131072 more) a floor. A wall's is as wide as the wall, from the corner out, and starts over the rail; only
   // what's right on the wall takes it. What the baker shaded there, the seams and the corners, still counts for half
   if(m>=128.){float v=m-128.,w=131072.;ivec2 o=c-ivec2(vF.z,vF.y),t;bool wall=v<w;if(wall){int k=o.x<0?-o.x-1:o.x,h=k/2-o.y;t=ivec2(k,39-h);if(h<15||h>39||k>79||abs(mix(vZ.y,vZ.z,b.b)-float(k)*.866-float(h)*.577)>7.)v=-1.;}else{v-=w;t=o+ivec2(80,0);if(t.x<0||t.x>159||t.y<0||t.y>79)v=-1.;}
    m=m0;if(v>=0.){vec3 q=texelFetch(uA[6],2*ivec2(mod(v,512.),floor(v/512.))+t,0).rgb;if(q.r>.004){m=floor(q.r*255./4.+.5);if(a.g>.004)a.g=clamp(q.g+min(a.g-.5,0.)*.5,.01,1.);}}}
   float z=vZ.x+mix(vZ.y,vZ.z,b.b);
   // show 2: the ground from above. It's too wide for its own depth picture, but flat: the lawn, the street a step down, and the water
   if(vE.w>1.5){float f=vZ.x+(floor(vC.y)+.5-vF.y)*1.7320508;if(m0==19.||m0==18.||m0==40.||m0==31.)z=f;else if(m0==42.)z=f-18.;else if(m0==44.)z=f-54.;}float e=clamp((z+1024.)/2048.,0.,1.);gl_FragDepth=1.-e;float q=floor(e*65535.);if(vS.w<0.)m+=128.;o0=vec4(m/255.,a.g<.004?0.:clamp(a.g+vE.z*.5,.01,1.),a.b,vE.y);o1=vec4((b.r*2.-1.)*vF.x*.5+.5,b.g,floor(q/256.)/255.,mod(q,256.)/255.);}`;
  const VS_FULL = `#version 300 es
  void main(){vec2 p=vec2(gl_VertexID%2,gl_VertexID/2)*4.-1.;gl_Position=vec4(p,0,1);}`;
  const FS_LIT = `#version 300 es
  precision highp float;precision highp int;uniform highp sampler2D uG0,uG1,uP;uniform vec2 uV,uPixel,uGrid;uniform int uN,uK;uniform vec4 uL[40],uD[40];uniform float uHa[40];uniform vec4 uS[24];uniform vec3 uUp;uniform vec4 uAmb;uniform vec4 uMoon,uMoonC,uSun,uFog,uFogC,uEdge,uRay;uniform vec3 uBg0,uBg1,uWarm;uniform float uT;out vec4 o;
  const float B[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
  void main(){ivec2 f=ivec2(gl_FragCoord.xy);vec4 a=texelFetch(uG0,f,0),b=texelFetch(uG1,f,0);ivec2 d=ivec2(floor(gl_FragCoord.xy*uPixel-uGrid));float by=(B[(d.x&3)+(d.y&3)*4]+.5)/16.-.5;int m=int(a.r*255.+.5);bool dusty=m>127;if(dusty)m-=128;vec2 pos=gl_FragCoord.xy*uPixel;float y=pos.y/uV.y;vec3 c;float glow=0.;float z=-900.;
   if(m==0){c=mix(uBg0,uBg1,floor(clamp(y+by*.05,0.,1.)*18.)/18.);}
   else{vec2 n2=b.xy*2.-1.;vec3 n=vec3(n2,sqrt(max(0.,1.-dot(n2,n2))));z=(b.z*65280.+b.w*255.)/65535.*2048.-1024.;vec3 P=vec3(pos,z);float bi=a.g*2.-1.;float L=uAmb.x+uAmb.y*n.y+bi*.95,K=0.;vec3 T=vec3(0);
    float md=max(0.,dot(n,uMoon.xyz)*.8+.2)*uMoon.w;
    if(uSun.x>0.&&md>0.){float s=2.5+by;for(int i=0;i<16;i++){vec3 q=P+uMoon.xyz*s;ivec2 g=ivec2(q.xy/uPixel);if(q.x<0.||q.y<0.||q.x>=uV.x||q.y>=uV.y)break;vec4 e=texelFetch(uG1,g,0);float h=(e.z*65280.+e.w*255.)/65535.*2048.-1024.-q.z;if(h>1.6&&h<uSun.y&&texelFetch(uG0,g,0).r>0.){md*=1.-uSun.x;break;}s*=1.24;s+=1.;}}L+=md;T+=md*(uMoonC.rgb-1.)*uMoonC.a;
    for(int i=0;i<uN;i++){vec3 d=uL[i].xyz-P;float l=dot(d,d);if(l>uL[i].w*uL[i].w)continue;l=sqrt(l);float at=pow(1.-l/uL[i].w,1.3)*uD[i].w*max(0.,dot(n,d)/(l+.001)*.8+.2);K+=at;T+=at*(uD[i].rgb-1.);}L+=K/(1.+.62*K);
    for(int i=0;i<uK;i++){vec3 r=P-uS[i].xyz;float h=dot(r,uUp);r-=h*uUp;float k=length(r)/uS[i].w;if(k<1.&&h<7.&&h>-26.)L-=(1.-k*k)*.34*(1.-smoothstep(1.,7.,h));}
    float lf=a.g<.002?0.:clamp(L*8.+by*.05,0.,7.);int lv=int(floor(lf));c=texelFetch(uP,ivec2(lv,m),0).rgb;if((m==32||m==25||m==2||m==24||m==75||m==76||(m>79&&m<86)||m==95)&&lv<7)c=mix(c,texelFetch(uP,ivec2(lv+1,m),0).rgb,floor(fract(lf)*4.)/4.);
   // under dust (spr's gray): how light it is, and none of its color
   if(dusty)c=(.09+.8*dot(c,vec3(.34,.5,.16)))*vec3(1.02,.97,1.01);c*=1.+clamp(T,-.6,.85)*(dusty?.3:.6);float em=dusty?a.b*.2:a.b;c+=em*c*.85;glow=em;c=mix(c,vec3(1.,.97,.86)*(.72+.28*float(lv)/7.),a.a*.72);glow=max(glow,a.a*.12);
    float fg=clamp((uFog.x-z)/uFog.y,0.,1.)*uFog.z*(1.-em*.75);fg=floor(fg*48.+by*.5+.5)/48.;c=mix(c,uFogC.rgb,clamp(fg,0.,1.));}
   vec3 ha=vec3(0);for(int i=0;i<uN;i++)if(uHa[i]>0.){float r=uL[i].w*.72;float d=length(pos-uL[i].xy)/r;if(d<1.)ha+=uD[i].rgb*uHa[i]*(1.-d)*(1.-d);}
   if(uRay.x>0.){float u=pos.x+(uV.y-pos.y)*.55-uRay.y;float s=.5+.5*sin(u*.05+uT*.13)+.35*sin(u*.121-uT*.09);ha+=uRay.x*max(0.,s-.45)*vec3(.62,.9,1.)*smoothstep(uRay.z,uRay.w,pos.y)*(z<uRay.y*0.-30.||m==0?1.:.45);}
   c+=floor(ha*64.+by*.7+.5)/64.;c=mix(c,c*uWarm,1.);
   if(uEdge.w>0.){vec2 q=pos-uEdge.xy;float d=length(q*vec2(1.,1.68))/uEdge.z;float k=floor(smoothstep(.72,1.12,d)*14.+by+.5)/14.;c=mix(c,uBg0,clamp(k,0.,1.)*uEdge.w);}
   o=vec4(c,clamp(glow,0.,1.));}`;
  const VS_FX = `#version 300 es
  layout(location=0) in vec4 aP;layout(location=1) in vec4 aQ;layout(location=2) in vec4 aC;layout(location=3) in float aA;uniform vec2 uV;out vec2 vP;flat out vec4 vQ,vC;flat out vec3 vX;flat out vec2 vG;
  void main(){vec2 c=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;vec2 h=vec2(aP.w,aQ.x);vP=c*(h+1.)/h;vec2 l=c*(h+1.);float s=sin(aQ.y),k=cos(aQ.y);vec2 p=aP.xy+vec2(l.x*k-l.y*s,l.x*s+l.y*k);vQ=aQ;vC=aC;vX=vec3(h,aA);vG=fract(aP.xy-h);gl_Position=vec4(p.x/uV.x*2.-1.,1.-p.y/uV.y*2.,1.-2.*clamp((aP.z+1024.)/2048.,0.,1.),1);}`;
  const FS_FX = `#version 300 es
  precision highp float;in vec2 vP;flat in vec4 vQ,vC;flat in vec3 vX;flat in vec2 vG;uniform vec2 uV,uGrid;uniform float uPx;out vec4 o;const float B[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
  // Drawn finer than the art (fine, below), a spark still has the art's own pixels, counted from its edge, so it keeps its shape as it drifts
  void main(){int k=int(vQ.z+.5);vec2 P=vP;if(uPx<.99){vec2 q=vec2(gl_FragCoord.x*uPx,uV.y-gl_FragCoord.y*uPx)-vG,d=floor(q)+.5-q;float s=sin(vQ.y),r=cos(vQ.y);P+=vec2(d.x*r+d.y*s,d.y*r-d.x*s)/vX.xy;}
   float t=vQ.w,l=length(P),a=0.;vec3 c=vC.rgb;ivec2 f=ivec2(floor(gl_FragCoord.xy*min(uPx,1.)-uGrid));float by=(B[(f.x&3)+(f.y&3)*4]+.5)/16.;
   if(k==0){a=max(abs(P.x),abs(P.y))<=1.?1.:0.;}
   else if(k==1){a=max(0.,1.-l);a=floor(a*a*9.+by*.9)/9.;}
   else if(k==2){vec2 q=abs(P);float s=1.-t*.6;a=step(min(q.x*7.+q.y,q.y*7.+q.x),s)+step(l,.22*s);a=min(a,1.);c=mix(c,vec3(1),step(l,.4));}
   else if(k==3){float w=.17*(1.-t)+.025;a=step(abs(l-1.+w),w)*step(by,1.7-t*1.4);c=mix(vec3(1),c,min(1.,t*2.+.2));}
   else if(k==4){float an=atan(P.y,P.x);float u=(an+1.9)/3.8;float w=.42*sin(clamp(u,0.,1.)*3.1416)*(1.-t*.8);float r=.92;float h=step(u,min(1.,t*4.+.1))*step(t*1.5-.55,u);a=(l<r&&l>r-w&&u>0.&&u<1.)?h:0.;c=l>r-w*.35?vec3(1.):l>r-w*.7?mix(vec3(1),c,.6):c;}
   else if(k==5){float d=l+.12*sin(atan(P.y,P.x)*5.+vX.x);a=step(d,1.)*step(by,1.35-t*1.35);c*=d<.55&&P.y<.1?1.12:P.y>.25?.74:.92;}
   else if(k==6){float w=abs(P.y)*(1.+.12*sin(P.x*26.-t*60.));a=step(w,1.);c=w<.36?vec3(1.):w<.66?mix(vec3(1),c,.55):c;a*=w>.82?step(by,.55):1.;}
   else if(k==7){a=step(l,1.);vec2 q=P-vec2(-.3,-.35);c=l>.76?c*.32:length(q)<.32?mix(c,vec3(1),.75):P.y>.35?c*.72:c;}
   else if(k==8){vec2 q=vec2(abs(P.x),-P.y+.15);a=step(length(q-vec2(.42,.3)),.5)+step(q.x+abs(q.y+.05)*.9-(q.y<0.?0.:-.1),.78)*step(q.y,.35);a=min(a,1.);c=length(P-vec2(-.35,-.4))<.24?vec3(1):c;}
   else if(k==9){float an=atan(P.y,P.x)+t;a=step(l,.62+.36*cos(an*5.));c=l<.3?vec3(1.,.85,.35):c*(1.-.25*step(l,.5));}
   if(a<=0.)discard;a*=vC.a;o=vec4(c*a,vX.z>.5?0.:a);}`;
  const FS_DOWN = `#version 300 es
  precision highp float;uniform sampler2D uX;uniform vec2 uD,uM;uniform float uFirst;out vec4 o;
  vec3 g(vec2 p){vec4 c=texture(uX,min(p,uM));return uFirst>.5?c.rgb*c.a*1.05+max(c.rgb-.93,0.)*.6:c.rgb;}
  void main(){vec2 p=gl_FragCoord.xy*2.*uD;o=vec4((g(p+uD*vec2(-1,-1))+g(p+uD*vec2(1,-1))+g(p+uD*vec2(-1,1))+g(p+uD*vec2(1,1)))*.25,1);}`;
  const FS_UP = `#version 300 es
  precision highp float;uniform sampler2D uX;uniform vec2 uD,uM;uniform float uK;out vec4 o;void main(){vec2 p=gl_FragCoord.xy*.5*uD;vec3 c=vec3(0);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)c+=texture(uX,min(p+vec2(i,j)*uD,uM)).rgb*(2.-abs(float(i)))*(2.-abs(float(j)));o=vec4(c/16.*uK,1);}`;
  const FS_OUT = `#version 300 es
  precision highp float;uniform sampler2D uX,uY;uniform vec2 uRatio,uC,uO,uTs,uYs,uZc;uniform float uSc,uZ,uAb,uFl,uVg,uBl;uniform vec3 uFc;out vec4 o;
  vec3 px(vec2 q){vec2 w=max(fwidth(q),vec2(1e-4));vec2 i=floor(q+.5);vec2 s=i+clamp((q-i)/w,-.5,.5);return texture(uX,s*uTs).rgb;}
  void main(){vec2 s=vec2(gl_FragCoord.x,gl_FragCoord.y);vec2 q=(s-uZc)/uZ+uZc;q=(q/uSc+uO)*uRatio;vec3 c=px(q);if(uAb>0.){c.r=px(q+vec2(uAb,0)).r;c.b=px(q-vec2(uAb,0)).b;}
   vec3 b=texture(uY,q*.5*uYs).rgb;c=c+b*uBl*(1.-c*.45);vec2 v=s/uC-.5;c*=1.-uVg*smoothstep(.32,.95,length(v*vec2(1.05,1.15)));c=mix(c,c*c*(3.-2.*c),.22);c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.08);c=mix(c,uFc,uFl);o=vec4(c,1);}`;

  module.exports = async function Engine(canvas, ART, url, onLost, simple) {
    const g = !simple && canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: simple == null });
    const prog = (v, f) => { const p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]]) { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o)); g.attachShader(p, o); } g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p)); const u = {}, n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const k = g.getActiveUniform(p, i).name.replace('[0]', ''); u[k] = g.getUniformLocation(p, k); } return { p, u }; };
    const P = g && { spr: prog(VS_SPR, FS_SPR), lit: prog(VS_FULL, FS_LIT), fx: prog(VS_FX, FS_FX), down: prog(VS_FULL, FS_DOWN), up: prog(VS_FULL, FS_UP), out: prog(VS_FULL, FS_OUT) };
    if (g) { g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL, g.NONE); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); g.pixelStorei(g.UNPACK_ALIGNMENT, 1); }
    const tex = (f, w, h) => { const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, f], [g.TEXTURE_MAG_FILTER, f], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v); if (w) g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, null); return t; };
    /* the sheets, two pictures each: what every pixel is made of, exact, and its shape (which way it faces and how near), in gray at half the
       size. There is room for seven at a time. The first three are always here; the others take turns: the burrow or the practice's rooms, a region's own
       sheet or the practice's people, and one season. The last is the decorations', which atlas.js doesn't know: add(name, where its pictures are); tile(name, is it a floor?) is a wallpaper's number for a sprite's map. use(name) says whose turn it is. A sprite of a sheet that isn't in yet, or whose turn it isn't, isn't drawn */
    const PLACE = { pocket: 0, burrow: 1, rooms: 1, clinic: 2, gumwood: 3, enamel: 3, canals: 3, bridgeworks: 3, papilla: 3, echo: 3, redline: 3, fair: 3, finale: 3, people: 3, yard: 4, stands: 4, winter: 5, spring: 5, summer: 5, fall: 5, every: 5, decor: 6, opening: 6 }, PLACES = 7;
    const names = Object.keys(ART.sheets), sheets = names.map(() => null), SPR = {}, turn = [0, 1, 2, 3, names.indexOf('yard'), names.indexOf('winter'), names.indexOf('decor')], picture = n => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('Could not load ' + n)); url.sheet(i, n + '.webp'); });
    const UNITS = [0, PLACES].map(k => Array.from({ length: PLACES }, (_, i) => i + k)), none = g && [tex(g.NEAREST, 1, 1), tex(g.LINEAR, 1, 1)];
    /* unpacked off the page's own thread: handed over as it came, a region's sheet stopped the picture for as long as it took to unpack */
    const flat = s => Promise.all([s.a, s.b].map(i => g && window.createImageBitmap ? createImageBitmap(i, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }).catch(() => i) : i));
    async function warm(n) { const s = sheets[names.indexOf(n)]; if (!g || !s || s.t) return; const by = await flat(s); if (!s.t && !E.dead) up(s, by); by.forEach(i => i.close && i.close()); }
    async function load(n, now = () => true) {
      const at = names.indexOf(n); if (sheets[at]) return; const [a, b, s] = await Promise.all([picture(n), picture(n + '-shape'), ART.sheets[n].s || fetch(url(n + '.json')).then(r => { if (!r.ok) throw new Error('Could not load ' + n); return r.json(); })]); if (sheets[at] || E.dead) return;
      ART.sheets[n].s = s;      // frames in LATER come with their pictures (tools/boards/frames.cjs)
      sheets[at] = { a, b }; if (now()) await warm(n); learn(at);
    }
    /* on the graphics chip. A region that isn't tonight's is let go of there (free), and put back when it's its turn: its pictures stay, for the page's own */
    const up = (s, [a, b] = [s.a, s.b]) => { if (!g) return s; s.t = tex(g.NEAREST); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, g.RGBA, g.UNSIGNED_BYTE, a); s.u = tex(g.LINEAR); g.texImage2D(g.TEXTURE_2D, 0, g.R8, g.RED, g.UNSIGNED_BYTE, b); return s; };
    /* its sprites by name. Seasons share some names, and then it's the one whose turn it is */
    const learn = at => { if (!sheets[at]) return; const s = ART.sheets[names[at]].s; for (const k in s) if (!SPR[k] || turn.includes(at)) SPR[k] = { sheet: at, place: PLACE[names[at]], ...s[k] }; };
    const RAMPS = 128, ramp = new Uint8Array(8 * RAMPS * 4); ART.ramps.forEach((r, i) => { for (let j = 0; j < r.length / 6; j++) { const v = parseInt(r.substr(j * 6, 6), 16); ramp.set([v >> 16, v >> 8 & 255, v & 255, 255], (i * 8 + j) * 4); } });
    const pal = g && tex(g.NEAREST); if (g) g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, 8, RAMPS, 0, g.RGBA, g.UNSIGNED_BYTE, ramp);
    const NI = 27, NF = 13, ib = new Float32Array(640 * NI), fb = new Float32Array(1400 * NF); let ni = 0, nf = 0;
    const inst = (n, spec) => { const v = g.createVertexArray(), b = g.createBuffer(); g.bindVertexArray(v); g.bindBuffer(g.ARRAY_BUFFER, b); let o = 0; spec.forEach((s, i) => { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, s, g.FLOAT, false, n * 4, o * 4); g.vertexAttribDivisor(i, 1); o += s; }); return { v, b }; };
    const vs = g && inst(NI, [3, 4, 2, 4, 2, 4, 4, 4]), vf = g && inst(NF, [4, 4, 4, 1]), v0 = g && g.createVertexArray();
    let W = 0, H = 0, R = null; const fbo = (ts, d) => { const f = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, f); ts.forEach((t, i) => g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0 + i, g.TEXTURE_2D, t, 0)); if (d) g.framebufferRenderbuffer(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.RENDERBUFFER, d); g.drawBuffers(ts.map((_, i) => g.COLOR_ATTACHMENT0 + i)); return f; };
    function alloc(w, h) { if (R) { R.t.forEach(t => g.deleteTexture(t)); R.f.forEach(f => g.deleteFramebuffer(f)); g.deleteRenderbuffer(R.d); } /* the second time it's somebody zooming out: room to spare, or it's all made again every few frames */ const by = R ? 256 : 32; W = Math.ceil(w / by) * by; H = Math.ceil(h / by) * by; const d = g.createRenderbuffer(); g.bindRenderbuffer(g.RENDERBUFFER, d); g.renderbufferStorage(g.RENDERBUFFER, g.DEPTH_COMPONENT24, W, H); const a = tex(g.NEAREST, W, H), b = tex(g.NEAREST, W, H), l = tex(g.LINEAR, W, H), m = [1, 2, 3, 4].map(k => tex(g.LINEAR, W >> k, H >> k)); R = { t: [a, b, l, ...m], d, a, b, l, m, gf: fbo([a, b], d), lf: fbo([l], d), mf: m.map(t => fbo([t])) }; R.f = [R.gf, R.lf, ...R.mf]; }
    const bind = (i, t) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t); };
    const li = new Float32Array(160), ld = new Float32Array(160), lh = new Float32Array(40), sh = new Float32Array(96); let nl = 0, ns = 0, VH = 0, K = 1;
    // Only read a small frame on the first tap near it. The material index, unlike the
    // alpha of the sheet, is zero in transparent corners. Cache by frame, including mirrors.
    const masks = new WeakMap();
    const E = {
      distance(n, f, x, y, reach) {
        const s = SPR[n], r = s.f[f], [a, b, w, h] = r;
        if (x < -reach || y < -reach || x > w + reach || y > h + reach) return Infinity;
        let mask = masks.get(r);
        if (!mask) {
          const c = document.createElement('canvas'); c.width = w; c.height = h;
          const ctx = c.getContext('2d');
          ctx.drawImage(sheets[s.sheet].a, a, b, w, h, 0, 0, w, h);
          mask = ctx.getImageData(0, 0, w, h).data; masks.set(r, mask);
        }
        let d = Infinity;
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
          if (!mask[(j * w + i) * 4]) continue;
          const dx = Math.max(0, i - x, x - i - 1), dy = Math.max(0, j - y, y - j - 1);
          d = Math.min(d, dx * dx + dy * dy);
          if (!d) return 0;
        }
        return Math.sqrt(d);
      },
      SPR, load, warm, tile(n, floor) { const s = SPR[n], r = s && E.on(n) && s.f[0]; return r ? 128 + r[0] / 2 + r[1] * 256 + (floor ? 131072 : 0) : 0; }, add(n, sheet) { if (names.includes(n)) return; ART.sheets[n] = sheet; names.push(n); sheets.push(null); }, use(n) { const at = names.indexOf(n), s = sheets[at]; turn[PLACE[n]] = at; if (s && !s.t) up(s); learn(at); }, rest(n) { const s = sheets[names.indexOf(n)]; if (s && s.t) { g.deleteTexture(s.t); g.deleteTexture(s.u); s.t = s.u = null; } }, has: n => !!sheets[names.indexOf(n)], on: n => !!SPR[n] && turn[SPR[n].place] === SPR[n].sheet,
      /* how many of ours to one of the art's, each way. A layer that goes by slower than the camera can only be put down on a whole one of ours: one to one, it stands still and then jumps by all the screen gives an art pixel,
         over and over. So as many as the screen can show, and the machine can light (most) */
      fine: (vw, vh, scale, most) => { let k = Math.max(1, Math.min(4, Math.ceil(scale - .15))); while (k > 1 && vw * vh * k * k > most) k--; return k; }, snap: x => Math.round(x * K) / K,
      begin(vw, vh, k = 1) { ni = nf = nl = ns = 0; VH = vh; K = k; if (vw * k > W || vh * k > H) alloc(Math.max(vw * k, W), Math.max(vh * k, H)); E.vw = vw; E.vh = vh; },
      spr(n, f, x, y, z, o) { const s = SPR[n], r = s && s.f[f]; if (!r || ni >= 640 || turn[s.place] !== s.sheet) return; const sx = o && o.sx || 1, sy = o && o.sy || 1, a = o && o.rot || 0, c = Math.cos(a), q = Math.sin(a), i = ni++ * NI, m = o && o.map; if (!a && !(o && o.free)) { x = Math.round(x * K) / K; y = Math.round(y * K) / K; } ib.set([x, y, z, r[0], r[1], r[2], r[3], r[4], r[5], c * sx, -q * sy, q * sx, c * sy, s.z[0], s.z[1], s.place, o && o.flash || 0, o && o.bias || 0, o && o.show != null ? o.show : 1], i); for (let k = 0; k < 4; k++) { ib[i + 19 + k] = m && m[k] ? m[k][0] : 0; ib[i + 23 + k] = m && m[k] ? m[k][1] : 0; } if (o && o.gray) ib[i + 22] = -1; },
      /* the first forty, and only what reaches the picture */
      light(x, y, z, r, k, c, halo) { if (nl >= 40 || k <= 0 || x < -r || y < -r || x > E.vw + r || y > E.vh + r) return; li.set([x, VH - y, z, r], nl * 4); ld.set([c[0], c[1], c[2], k], nl * 4); lh[nl++] = halo || 0; },
      shadow(x, y, z, r) { if (ns < 24 && x > -r && y > -r && x < E.vw + r && y < E.vh + r) sh.set([x, VH - y, z, r], ns++ * 4); },
      fx(k, x, y, z, hx, hy, rot, t, c, a, add) { if (nf >= 1400) return; fb.set([x, y, z, hx, hy, rot, k, t, c[0], c[1], c[2], a, add ? 1 : 0], nf++ * NF); },
      end(e) {
        // Zooming out over the harbor can cost over a million lighting samples per pass.
        // On slow hardware shade fewer pixels, keeping world coordinates and hit targets intact.
        // E.level says how few (governor in motion.js). Never more than the screen can show: zoomed out, that alone is a third.
        const cheap = e.practice && E.level > 1, most = [Infinity, 450000, 150000][E.level];
        const ratio = e.practice ? Math.min(1, e.scale, Math.sqrt(most / (E.vw * E.vh))) : K, glow = Math.min(1, ratio);
        const vw = Math.ceil(E.vw * ratio), vh = Math.ceil(E.vh * ratio), cw = canvas.width, ch = canvas.height; g.disable(g.BLEND); g.enable(g.DEPTH_TEST); g.depthMask(true); g.depthFunc(g.LEQUAL);
        g.bindFramebuffer(g.FRAMEBUFFER, R.gf); g.viewport(0, 0, vw, vh); g.clearColor(0, 0, 0, 0); g.clearDepth(1); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
        g.useProgram(P.spr.p); let u = P.spr.u; for (let i = 0; i < PLACES; i++) { const s = sheets[turn[i]]; bind(i, s && s.t || none[0]); bind(PLACES + i, s && s.u || none[1]); } g.uniform1iv(u.uA, UNITS[0]); g.uniform1iv(u.uB, UNITS[1]); g.uniform2fv(u.uS, turn.flatMap(i => names[i] ? [ART.sheets[names[i]].w, ART.sheets[names[i]].h] : [2, 2])); g.uniform2f(u.uV, E.vw, E.vh); g.bindVertexArray(vs.v); g.bindBuffer(g.ARRAY_BUFFER, vs.b); g.bufferData(g.ARRAY_BUFFER, ib.subarray(0, ni * NI), g.STREAM_DRAW); g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, ni);
        g.bindFramebuffer(g.FRAMEBUFFER, R.lf); g.disable(g.DEPTH_TEST); g.useProgram(P.lit.p); u = P.lit.u; bind(0, R.a); bind(1, R.b); bind(2, pal); g.uniform1i(u.uG0, 0); g.uniform1i(u.uG1, 1); g.uniform1i(u.uP, 2); g.uniform2f(u.uV, E.vw, E.vh); g.uniform2f(u.uPixel, E.vw / vw, E.vh / vh); g.uniform2f(u.uGrid, e.gx, E.vh - e.gy); g.uniform1i(u.uN, cheap ? Math.min(nl, 12) : nl); g.uniform1i(u.uK, cheap ? 0 : ns); g.uniform4fv(u.uL, li); g.uniform4fv(u.uD, ld); g.uniform1fv(u.uHa, lh); g.uniform4fv(u.uS, sh); g.uniform3fv(u.uUp, e.up); g.uniform4fv(u.uAmb, e.amb); g.uniform4fv(u.uMoon, e.moon); g.uniform4fv(u.uMoonC, e.moonC); g.uniform4fv(u.uSun, !cheap && e.sun || [0, 0, 0, 0]); g.uniform4fv(u.uFog, e.fog); g.uniform4fv(u.uFogC, e.fogC); g.uniform4fv(u.uEdge, e.edge || [0, 0, 1, 0]); g.uniform4fv(u.uRay, e.ray || [0, 0, 0, 1]); g.uniform3fv(u.uBg0, e.bg0); g.uniform3fv(u.uBg1, e.bg1); g.uniform3fv(u.uWarm, e.warm || [1, 1, 1]); g.uniform1f(u.uT, e.t); g.bindVertexArray(v0); g.drawArrays(g.TRIANGLES, 0, 3);
        if (nf) { g.enable(g.DEPTH_TEST); g.depthMask(false); g.enable(g.BLEND); g.blendFuncSeparate(g.ONE, g.ONE_MINUS_SRC_ALPHA, g.ZERO, g.ONE); g.useProgram(P.fx.p); g.uniform2f(P.fx.u.uV, E.vw, E.vh); g.uniform1f(P.fx.u.uPx, E.vw / vw); g.uniform2f(P.fx.u.uGrid, e.gx, E.vh - e.gy); g.bindVertexArray(vf.v); g.bindBuffer(g.ARRAY_BUFFER, vf.b); g.bufferData(g.ARRAY_BUFFER, fb.subarray(0, nf * NF), g.STREAM_DRAW); g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, nf); g.disable(g.DEPTH_TEST); g.disable(g.BLEND); g.depthMask(true); g.bindVertexArray(v0); }
        g.useProgram(P.down.p); u = P.down.u; g.uniform1i(u.uX, 0); /* the glow is as wide however fine the picture */ const bw = Math.ceil(E.vw * glow), bh = Math.ceil(E.vh * glow), f = ratio / glow; let src = R.l, w = W / f, h = H / f, aw = bw, ah = bh; for (let k = 0; k < 4; k++) { g.bindFramebuffer(g.FRAMEBUFFER, R.mf[k]); g.viewport(0, 0, Math.ceil(aw / 2), Math.ceil(ah / 2)); bind(0, src); g.uniform2f(u.uD, 1 / w, 1 / h); g.uniform2f(u.uM, (aw - .5) / w, (ah - .5) / h); g.uniform1f(u.uFirst, k ? 0 : 1); g.drawArrays(g.TRIANGLES, 0, 3); src = R.m[k]; w = W >> k + 1; h = H >> k + 1; aw = Math.ceil(aw / 2); ah = Math.ceil(ah / 2); }
        g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE); g.useProgram(P.up.p); u = P.up.u; g.uniform1i(u.uX, 0); for (let k = 3; k > 0; k--) { const d = 2 ** (k + 1), d2 = 2 ** k; g.bindFramebuffer(g.FRAMEBUFFER, R.mf[k - 1]); g.viewport(0, 0, Math.ceil(bw / d2), Math.ceil(bh / d2)); bind(0, R.m[k]); g.uniform2f(u.uD, 1 / (W >> k + 1), 1 / (H >> k + 1)); g.uniform2f(u.uM, (bw / d - .5) / (W >> k + 1), (bh / d - .5) / (H >> k + 1)); g.uniform1f(u.uK, .85); g.drawArrays(g.TRIANGLES, 0, 3); } g.disable(g.BLEND);
        g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, cw, ch); g.useProgram(P.out.p); u = P.out.u; bind(0, R.l); bind(1, R.m[0]); g.uniform1i(u.uX, 0); g.uniform1i(u.uY, 1); g.uniform2f(u.uC, cw, ch); g.uniform2f(u.uRatio, vw / E.vw, vh / E.vh); g.uniform2f(u.uO, e.ox, E.vh - ch / e.scale - e.oy); g.uniform2f(u.uTs, 1 / W, 1 / H); g.uniform2f(u.uYs, 1 / f / (W >> 1), 1 / f / (H >> 1)); g.uniform2f(u.uZc, e.zx, ch - e.zy); g.uniform1f(u.uSc, e.scale); g.uniform1f(u.uZ, e.zoom); g.uniform1f(u.uAb, (e.ab || 0) * ratio); g.uniform1f(u.uFl, e.flash || 0); g.uniform3fv(u.uFc, e.flashC || [1, .97, .85]); g.uniform1f(u.uVg, e.vig); g.uniform1f(u.uBl, e.bloom); g.drawArrays(g.TRIANGLES, 0, 3);
      },
      still(n, f, o = {}) {    // one frame, lit once on the page's side: card art and portraits
        const s = SPR[n], r = s.f[f], S = sheets[s.sheet], hw = ART.sheets[names[s.sheet]].w / 2, c = document.createElement('canvas'), pad = o.pad || 0, q = o.crop || [0, 0, r[2], r[3]]; c.width = q[2] + pad * 2; c.height = q[3] + pad * 2; const t = document.createElement('canvas'); t.width = r[2]; t.height = r[3] * 4; const tg = t.getContext('2d', { willReadFrequently: true }); tg.drawImage(S.a, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]); for (let k = 0; k < 3; k++) tg.drawImage(S.b, hw * k + r[0] / 2, r[1] / 2, r[2] / 2, r[3] / 2, 0, r[3] * (k + 1), r[2], r[3]); const d = tg.getImageData(0, 0, r[2], r[3] * 4).data, cx = c.getContext('2d'), out = cx.createImageData(q[2], q[3]);
        for (let y = 0; y < q[3]; y++) for (let x = 0; x < q[2]; x++) { const X = x + q[0], Y = y + q[1], i = (Y * r[2] + X) * 4, j = i + r[2] * r[3] * 4, j2 = j + r[2] * r[3] * 4, m0 = Math.round(d[i] / 4), m = o.map ? (o.map.find(p => p[0] === m0) || [0, m0])[1] : m0; if (!m || X < 0 || Y < 0 || X >= r[2] || Y >= r[3]) continue; const nx = d[j] / 127.5 - 1, ny = d[j2] / 127.5 - 1, nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny)), L = (o.amb || .3) + .16 * ny + (d[i + 1] / 127.5 - 1) * .95 + .62 * (o.key || 1) * Math.max(0, (-nx * .5 + ny * .62 + nz * .6) * .8 + .2), lv = d[i + 1] < 2 ? 0 : Math.max(0, Math.min(7, Math.floor(L * 8))), k = (m * 8 + lv) * 4, e = 1 + d[i + 2] / 400, p = (y * q[2] + x) * 4; out.data[p] = Math.min(255, ramp[k] * e); out.data[p + 1] = Math.min(255, ramp[k + 1] * e); out.data[p + 2] = Math.min(255, ramp[k + 2] * e); out.data[p + 3] = 255; }
        if (o.layer) {
          const depth = new Uint8Array(r[2] * r[3]);
          for (let i = 0; i < depth.length; i++) depth[i] = d[(i + depth.length * 3) * 4];
          return { width: r[2], height: r[3], colors: new Uint32Array(out.data.buffer), depth, range: s.z };
        }
        cx.putImageData(out, pad, pad); return o.canvas ? c : c.toDataURL(); }
    };
    /* frames handed over but not drawn yet, and how long one really takes: the page's own clock can't tell, since a slow
       machine lets it run ahead while frames pile up. waiting(now) is how many are left; E.cost is in ms */
    await Promise.all(names.slice(0, 3).map(n => load(n)));
    if (!g) {
      // Reuse the portrait painter. Cache only a few megapixels, even after a long film.
      const ctx = canvas.getContext('2d'), cache = new Map(), list = [];
      let pixels = 0;
      // A whole room has a single foot but its furniture can be both in front of and
      // behind the patient. Compare the baked depths at native resolution before scaling.
      const layer = document.createElement('canvas'), paint = layer.getContext('2d');
      let colors, depth, buffer;
      function compose(pic, r, x, y, z, o) {
        const { width: w, height: h, range } = pic, stride = layer.width;
        const sx = o.sx || 1, sy = o.sy || 1;
        // Clip axis-aligned frames once, including mirrors. Only transformed
        // sprites need the inverse rotation and scale at each pixel.
        const plain = !o.rot && Math.abs(sx) === 1 && sy === 1 && Number.isInteger(r[4]) && Number.isInteger(r[5]);
        const c = Math.cos(o.rot || 0), s = Math.sin(o.rot || 0);
        const W = Math.max(r[4], w - r[4]) * Math.abs(sx), H = Math.max(r[5], h - r[5]) * Math.abs(sy);
        const dx = Math.ceil(Math.abs(c) * W + Math.abs(s) * H), dy = Math.ceil(Math.abs(s) * W + Math.abs(c) * H);
        const left = x - (plain ? sx < 0 ? w - r[4] : r[4] : dx), top = y - (plain ? r[5] : dy);
        const right = Math.min(E.vw, plain ? left + w : x + dx), bottom = Math.min(E.vh, plain ? top + h : y + dy);
        const start = Math.max(0, left), cut = o.show < 1 ? Math.ceil(h * (1 - o.show)) : 0;
        for (let j = Math.max(0, plain ? top + cut : top); j < bottom; j++) {
          let src = (j - top) * w + (sx < 0 ? w - 1 - (start - left) : start - left);
          for (let i = start, dst = j * stride + start; i < right; i++, dst++, src += sx) {
            if (!plain) {
              const a = i - x + .5, b = j - y + .5;
              const u = Math.floor(r[4] + (a * c + b * s) / sx), v = Math.floor(r[5] + (b * c - a * s) / sy);
              if (u < 0 || v < cut || u >= w || v >= h) continue;
              src = v * w + u;
            }
            if (!pic.colors[src]) continue;
            const d = z + range[0] + pic.depth[src] * (range[1] - range[0]) / 255;
            if (d >= depth[dst]) { depth[dst] = d; colors[dst] = pic.colors[src]; }
          }
        }
      }
      const skip = () => {};
      return Object.assign(E, {
        simple: true, cost: 0, level: 0, waiting: () => 0, sent: skip, free() { cache.clear(); pixels = 0; },
        light: skip, shadow: skip, fx: skip,
        begin(vw, vh) { list.length = 0; E.vw = vw; E.vh = vh; },
        spr(n, f, x, y, z, o = {}) {
          if (!E.on(n)) return;
          const s = SPR[n], r = s.f[f]; if (!r || o && o.show === 0) return;
          // Skip offscreen frames before decoding them into the portrait cache.
          if (o && !o.rot && !o.sx && !o.sy &&
              (x + r[2] < r[4] || x - r[4] > E.vw || y + r[3] < r[5] || y - r[5] > E.vh)) return;
          list.push({ n, f, x, y, z: o && o.show === 2 ? -Infinity : z, o: o || {}, r, sheet: s.sheet });
        },
        end({ scale, ox, oy, practice }) {
          ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#302344'; ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.imageSmoothingEnabled = false;
          if (practice) {
            if (!colors || layer.width < E.vw || layer.height < E.vh) {
              layer.width = Math.max(layer.width, E.vw); layer.height = Math.max(layer.height, E.vh);
              buffer = paint.createImageData(layer.width, layer.height);
              colors = new Uint32Array(buffer.data.buffer); depth = new Float32Array(colors.length);
            }
            colors.fill(0); depth.fill(-Infinity);
          }
          for (const { n, f, x, y, z, o, r, sheet } of list.sort((a, b) => a.z - b.z)) {
            const map = o.map && o.map.filter(pair => pair[1] < 128);
            const stack = practice && o.show !== 2, key = [!!stack, sheet, n, f, map].join(':');
            let pic = cache.get(key);
            if (!pic) {
              pic = E.still(n, f, { map, canvas: true, layer: stack });
              pixels += pic.width * pic.height;
            } else cache.delete(key);
            cache.set(key, pic);
            while (pixels > 4000000 && cache.size > 1) {
              const id = cache.keys().next().value, old = cache.get(id);
              pixels -= old.width * old.height; cache.delete(id);
            }
            if (stack) { compose(pic, r, Math.round(x), Math.round(y), z, o); continue; }
            ctx.setTransform(scale, 0, 0, scale, (Math.round(x) - ox) * scale, (Math.round(y) - oy) * scale);
            if (o.rot) ctx.rotate(o.rot);
            ctx.scale(o.sx || 1, o.sy || 1);
            ctx.drawImage(pic, -r[4], -r[5]);
          }
          if (practice) {
            paint.putImageData(buffer, 0, 0, 0, 0, E.vw, E.vh);
            ctx.setTransform(scale, 0, 0, scale, -ox * scale, -oy * scale);
            ctx.drawImage(layer, 0, 0, E.vw, E.vh, 0, 0, E.vw, E.vh);
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.fillStyle = 'rgba(43,31,67,.18)'; ctx.fillRect(0, 0, canvas.width, canvas.height);
          }
        },
      });
    }
    const due = []; let freeAt = 0; E.cost = E.level = 0;
    E.sent = now => { const s = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0); g.flush(); if (s) due.push({ s, at: now }); };
    E.waiting = now => {
      // Some phones never signal a fence that was waiting when the page was put away or memory ran short.
      // Waiting for it would hold the last picture on the screen for good, so after a second it's let go.
      while (due.length && now - due[0].at > 1000) { const d = due.shift(); g.deleteSync(d.s); freeAt = now; }
      while (due.length && g.clientWaitSync(due[0].s, 0, 0) !== g.TIMEOUT_EXPIRED) { const d = due.shift(); g.deleteSync(d.s); E.cost += (Math.min(!d.waited && now - d.at < 40 ? 17 : 120, now - Math.max(d.at, freeAt)) - E.cost) * .2; freeAt = now; }
      // A fence that passed on the very next poll only tells us the display cadence.
      // At 30 Hz, treating that as 33 ms of GPU work cuts a healthy device down to 10 fps.
      if (due.length) due[0].waited = true;
      return due.length;
    };
    E.free = () => { const x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); };
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); if (!E.dead) { E.dead = true; onLost(); } }); return E;
  };
}
