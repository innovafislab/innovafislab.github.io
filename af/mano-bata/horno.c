// horno.c: cuánta luz llega a cada punto desde cada lado, con lo que la propia mano tapa, resumido en 9 números (armónicos esféricos). gcc -O3 -march=native -ffast-math -fopenmp -shared -fPIC
#include <stdlib.h>
#include <math.h>
#include <string.h>
typedef struct{float a[3],b[3];int l,n;}No;
static float *T;static int *I;static No *B;static int nb;
static void caja(int s,int e,float*a,float*b){for(int k=0;k<3;k++){a[k]=1e9;b[k]=-1e9;}for(int i=s;i<e;i++)for(int v=0;v<3;v++)for(int k=0;k<3;k++){float q=T[9*I[i]+3*v+k];if(q<a[k])a[k]=q;if(q>b[k])b[k]=q;}}
static int ej;static int cmp(const void*x,const void*y){int i=*(int*)x,j=*(int*)y;float a=T[9*i+ej]+T[9*i+3+ej]+T[9*i+6+ej],b=T[9*j+ej]+T[9*j+3+ej]+T[9*j+6+ej];return a<b?-1:a>b;}
static int haz(int s,int e){int q=nb++;caja(s,e,B[q].a,B[q].b);if(e-s<=4){B[q].l=s;B[q].n=e-s;return q;}int k=0;float m=0;for(int i=0;i<3;i++)if(B[q].b[i]-B[q].a[i]>m){m=B[q].b[i]-B[q].a[i];k=i;}ej=k;qsort(I+s,e-s,sizeof(int),cmp);int c=(s+e)/2;haz(s,c);B[q].l=haz(c,e);B[q].n=0;return q;}
static int tapa(const float*o,const float*d,float t0,float t1){float iv[3];for(int k=0;k<3;k++)iv[k]=1.f/(fabsf(d[k])<1e-9f?1e-9f:d[k]);int st[64],n=0,q=0;for(;;){No*N=B+q;float a=t0,b=t1;for(int k=0;k<3;k++){float x=(N->a[k]-o[k])*iv[k],y=(N->b[k]-o[k])*iv[k];if(x>y){float z=x;x=y;y=z;}if(x>a)a=x;if(y<b)b=y;}
 if(a<=b){if(!N->n){st[n++]=N->l;q=q+1;continue;}for(int i=N->l;i<N->l+N->n;i++){float*t=T+9*I[i],e1[3],e2[3],p[3],s[3],u[3];for(int k=0;k<3;k++){e1[k]=t[3+k]-t[k];e2[k]=t[6+k]-t[k];s[k]=o[k]-t[k];}
   p[0]=d[1]*e2[2]-d[2]*e2[1];p[1]=d[2]*e2[0]-d[0]*e2[2];p[2]=d[0]*e2[1]-d[1]*e2[0];float D=e1[0]*p[0]+e1[1]*p[1]+e1[2]*p[2];if(fabsf(D)<1e-12f)continue;D=1/D;float x=(s[0]*p[0]+s[1]*p[1]+s[2]*p[2])*D;if(x<0||x>1)continue;u[0]=s[1]*e1[2]-s[2]*e1[1];u[1]=s[2]*e1[0]-s[0]*e1[2];u[2]=s[0]*e1[1]-s[1]*e1[0];float y=(d[0]*u[0]+d[1]*u[1]+d[2]*u[2])*D;if(y<0||x+y>1)continue;float w=(e2[0]*u[0]+e2[1]*u[1]+e2[2]*u[2])*D;if(w>t0&&w<t1)return 1;}}
 if(!n)return 0;q=st[--n];}}
// tr: triángulos (nt × 9); p, n: puntos y normales; d: direcciones; o: 9 números por punto, y el décimo, la parte del cielo que ve
void hornea(float*tr,int nt,float*p,float*n,int np,float*d,int nd,float t0,float*o){T=tr;I=malloc(nt*sizeof(int));B=malloc(2*nt*sizeof(No)+64);nb=0;for(int i=0;i<nt;i++)I[i]=i;haz(0,nt);float dw=4*M_PI/nd;
 #pragma omp parallel for schedule(dynamic,64)
 for(int i=0;i<np;i++){float*q=o+10*i;memset(q,0,40);float w[3];for(int k=0;k<3;k++)w[k]=p[3*i+k]+n[3*i+k]*.25f;for(int j=0;j<nd;j++){float*v=d+3*j,c=v[0]*n[3*i]+v[1]*n[3*i+1]+v[2]*n[3*i+2];if(c<=0.02f)continue;if(tapa(w,v,t0+1.2f*(1-c),400.f))continue;c*=dw;float x=v[0],y=v[1],z=v[2];
  q[0]+=c*.282095f;q[1]+=c*.488603f*y;q[2]+=c*.488603f*z;q[3]+=c*.488603f*x;q[4]+=c*1.092548f*x*y;q[5]+=c*1.092548f*y*z;q[6]+=c*.315392f*(3*z*z-1);q[7]+=c*1.092548f*x*z;q[8]+=c*.546274f*(x*x-y*y);q[9]+=c/M_PI;}}
 free(I);free(B);}
