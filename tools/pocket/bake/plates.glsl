float P0;
void model(vec3 p){float s=P[0]*7.+3.,r=P[1];p.xy=rot(P[2])*p.xy;float d=rock(p,r,s);d=min(d,rock(p-vec3(r*.75,-r*.35,r*.2),r*.6,s+5.));d=min(d,rock(p-vec3(-r*.7,-r*.3,r*.3),r*.55,s+9.));float n=n3(p*vec3(.25,1.2,.25)+s);A(d*.85,STONE,.14*(n3(p*.6)-.5)+(n>.62?-.16:n<.3?.1:0.));}
