// lib.c: ruido, celdas y volcado de la malla al mapa. gcc -O3 -march=native -ffast-math -fopenmp -shared -fPIC -o lib.so lib.c -lm
#include <math.h>
#include <stdint.h>
#include <stdlib.h>
#include <string.h>
static inline uint32_t H(int x,int y,int z,int s){uint32_t h=(uint32_t)x*73856093u^(uint32_t)y*19349663u^(uint32_t)z*83492791u^(uint32_t)s*2654435761u;h^=h>>15;h*=2246822519u;h^=h>>13;h*=3266489917u;h^=h>>16;return h;}
static inline float gr(uint32_t h,float x,float y,float z){h&=15;float u=h<8?x:y,v=h<4?y:(h==12||h==14?x:z);return ((h&1)?-u:u)+((h&2)?-v:v);}
static inline float fd(float t){return t*t*t*(t*(t*6-15)+10);}
static float per(float x,float y,float z,int s){int X=floorf(x),Y=floorf(y),Z=floorf(z);x-=X;y-=Y;z-=Z;float u=fd(x),v=fd(y),w=fd(z),r[2][2];for(int k=0;k<2;k++)for(int j=0;j<2;j++){float a=gr(H(X,Y+j,Z+k,s),x,y-j,z-k),b=gr(H(X+1,Y+j,Z+k,s),x-1,y-j,z-k);r[k][j]=a+u*(b-a);}float a=r[0][0]+v*(r[0][1]-r[0][0]),b=r[1][0]+v*(r[1][1]-r[1][0]);return a+w*(b-a);}
// ruido de Perlin por octavas; p: n×3 (mm), l: tamaño (mm)
void ruido(const float*p,int n,float l,int oc,float g,int s,float*o){
#pragma omp parallel for schedule(static,4096)
 for(int i=0;i<n;i++){float a=1,t=0,f=1/l;for(int k=0;k<oc;k++){t+=a*per(p[3*i]*f,p[3*i+1]*f,p[3*i+2]*f,s+k*17);a*=g;f*=2.03f;}o[i]=t;}}
// celdas de Worley: distancia al punto más cercano, al segundo, y un número por celda. p ya viene en unidades de celda
void celdas(const float*p,int n,int s,float jit,float*f1,float*f2,float*id){
#pragma omp parallel for schedule(static,2048)
 for(int i=0;i<n;i++){float x=p[3*i],y=p[3*i+1],z=p[3*i+2];int X=floorf(x),Y=floorf(y),Z=floorf(z);float a=9e9,b=9e9;uint32_t q=0;for(int k=-1;k<2;k++)for(int j=-1;j<2;j++)for(int h=-1;h<2;h++){uint32_t r=H(X+h,Y+j,Z+k,s);float u=X+h+.5f+jit*((r&1023)/1023.f-.5f)-x,v=Y+j+.5f+jit*(((r>>10)&1023)/1023.f-.5f)-y,w=Z+k+.5f+jit*(((r>>20)&1023)/1023.f-.5f)-z,d=u*u+v*v+w*w;if(d<a){b=a;a=d;q=r;}else if(d<b)b=d;}f1[i]=sqrtf(a);f2[i]=sqrtf(b);id[i]=(H(q,1,2,3)&0xffff)/65535.f;}}
// vuelca triángulos al mapa: T: nt×3 vértices (índices a A), uv: nt×3×2 (en puntos), A: nv×c valores; sale M: h×w×c y cubre: h×w
void volca(const int*T,const float*uv,int nt,const float*A,int c,int w,int h,float*M,uint8_t*C){for(int t=0;t<nt;t++){const float*q=uv+6*t;float x0=q[0],y0=q[1],x1=q[2],y1=q[3],x2=q[4],y2=q[5],d=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(fabsf(d)<1e-9)continue;int a=fmaxf(0,floorf(fminf(x0,fminf(x1,x2))-.5f)),b=fminf(w-1,ceilf(fmaxf(x0,fmaxf(x1,x2))+.5f)),e=fmaxf(0,floorf(fminf(y0,fminf(y1,y2))-.5f)),f=fminf(h-1,ceilf(fmaxf(y0,fmaxf(y1,y2))+.5f));
  for(int y=e;y<=f;y++)for(int x=a;x<=b;x++){float px=x+.5f-x0,py=y+.5f-y0,u=(px*(y2-y0)-py*(x2-x0))/d,v=(py*(x1-x0)-px*(y1-y0))/d;const float z=-1e-4f;if(u<z||v<z||u+v>1-z)continue;float k=1-u-v;float*m=M+(size_t)c*(y*w+x);const float*p0=A+(size_t)c*T[3*t],*p1=A+(size_t)c*T[3*t+1],*p2=A+(size_t)c*T[3*t+2];for(int i=0;i<c;i++)m[i]=k*p0[i]+u*p1[i]+v*p2[i];C[y*w+x]=1;}}}
// rellena hacia fuera los bordes de las piezas, n pasadas
void orilla(float*M,uint8_t*C,int c,int w,int h,int n){uint8_t*D=malloc(w*h);for(int k=0;k<n;k++){memcpy(D,C,w*h);
#pragma omp parallel for
 for(int y=0;y<h;y++)for(int x=0;x<w;x++)if(!D[y*w+x]){float s[64]={0};int m=0;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){int X=x+i,Y=y+j;if(X<0||Y<0||X>=w||Y>=h||!D[Y*w+X])continue;const float*p=M+(size_t)c*(Y*w+X);for(int q=0;q<c;q++)s[q]+=p[q];m++;}if(m){float*p=M+(size_t)c*(y*w+x);for(int q=0;q<c;q++)p[q]=s[q]/m;C[y*w+x]=1;}}}free(D);}
