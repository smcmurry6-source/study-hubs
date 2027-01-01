// what every set shares. FB turns a thing round for its back; WQ is a wall thing's own frame: x to the right, y up, z off the wall
#define FB if(P[1]>.5)p.xz=-p.xz;
#define WQ vec3 q=vec3(-p.z,p.y,p.x);
#define STAR5(u,r) (length(u)-(r)*(.62+.38*cos(atan((u).x,(u).y)*5.)))
void bx(vec3 p,vec3 a,vec3 b,float m,float bi,float e){A(inBox(p,a,b),m,bi,e);}
