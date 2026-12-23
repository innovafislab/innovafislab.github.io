// luz.c: trazador de caminos para dos cosas. (1) «sala»: la fotografía esférica (radiancia) de una sala modelada con triángulos, vista desde el sitio del montaje. (2) «hornea»: la luz que llega a cada vértice del montaje y a la mesa, con sus rebotes de color, sin contar el sol directo, que la página dibuja en vivo.
// gcc -O3 -march=native -ffast-math -o luz luz.c -lm -lpthread
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <pthread.h>
#include <immintrin.h>
typedef struct{float x,y,z;}V;
static inline V v3(float a,float b,float c){V r={a,b,c};return r;}
static inline V add(V a,V b){return v3(a.x+b.x,a.y+b.y,a.z+b.z);}
static inline V sub(V a,V b){return v3(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline V mul(V a,float k){return v3(a.x*k,a.y*k,a.z*k);}
static inline V had(V a,V b){return v3(a.x*b.x,a.y*b.y,a.z*b.z);}
static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline V cro(V a,V b){return v3(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
static inline V nor(V a){float l=sqrtf(dot(a,a));return mul(a,1.f/(l>1e-20f?l:1.f));}
typedef struct{V p,e1,e2,n;int id;}Tri; // n: normal geométrica
typedef struct{float b[2][6];int c[2];int k[2];}Nodo; // cajas de los dos hijos; c: índice; k: triángulos si es hoja (0: nodo)
typedef struct{Tri*t;int n;Nodo*nd;int nn;}Bvh;
static int nT;static float*Vt,*Al,*Em,*Es;static unsigned char*Gr;
static float bmin(float a,float b){return a<b?a:b;}static float bmax(float a,float b){return a>b?a:b;}
typedef struct{float lo[3],hi[3],c[3];}Cj;
static Cj*CJ;static int*IX;
static void uni(float*a,const float*lo,const float*hi){for(int k=0;k<3;k++){a[k]=bmin(a[k],lo[k]);a[3+k]=bmax(a[3+k],hi[k]);}}
static float area(const float*a){float x=a[3]-a[0],y=a[4]-a[1],z=a[5]-a[2];return x<0?0:x*y+y*z+z*x;}
static void vacia(float*a){for(int k=0;k<3;k++){a[k]=1e30f;a[3+k]=-1e30f;}}
static int hoja=4;
static int parte(int a,int b,int*eje,float*corte){float cb[6];vacia(cb);for(int i=a;i<b;i++)uni(cb,CJ[IX[i]].c,CJ[IX[i]].c);float mejor=1e30f;int me=-1;float mc=0;enum{NB=24};
 for(int e=0;e<3;e++){float w=cb[3+e]-cb[e];if(w<1e-9f)continue;float bx[NB][6];int n[NB]={0};for(int i=0;i<NB;i++)vacia(bx[i]);for(int i=a;i<b;i++){Cj*q=&CJ[IX[i]];int s=(int)((q->c[e]-cb[e])/w*NB);if(s>=NB)s=NB-1;n[s]++;uni(bx[s],q->lo,q->hi);}
  float L[6],R[NB][6];int nr[NB];float acc[6];vacia(acc);int c=0;for(int i=NB-1;i>0;i--){uni(acc,bx[i],bx[i]+3);c+=n[i];memcpy(R[i],acc,24);nr[i]=c;}vacia(L);int l=0;for(int i=0;i<NB-1;i++){uni(L,bx[i],bx[i]+3);l+=n[i];if(!l||!nr[i+1])continue;float co=area(L)*l+area(R[i+1])*nr[i+1];if(co<mejor){mejor=co;me=e;mc=cb[e]+w*(i+1)/NB;}}}
 *eje=me;*corte=mc;return me>=0;}
static int cons(Bvh*B,int a,int b,float*caja){vacia(caja);for(int i=a;i<b;i++)uni(caja,CJ[IX[i]].lo,CJ[IX[i]].hi);int n=b-a;if(n<=hoja)return -1;int e;float c;int m;if(!parte(a,b,&e,&c)){m=(a+b)/2;}else{int i=a,j=b-1;while(i<=j){if(CJ[IX[i]].c[e]<c)i++;else{int t=IX[i];IX[i]=IX[j];IX[j]=t;j--;}}m=i;if(m==a||m==b)m=(a+b)/2;}
 int me=B->nn++;Nodo q;float ca[6],cb[6];int l=cons(B,a,m,ca),r=cons(B,m,b,cb);memcpy(q.b[0],ca,24);memcpy(q.b[1],cb,24);q.c[0]=l<0?a:l;q.k[0]=l<0?m-a:0;q.c[1]=r<0?m:r;q.k[1]=r<0?b-m:0;B->nd[me]=q;return me;}
static Bvh haz(int g){Bvh B;int n=0;for(int i=0;i<nT;i++)n+=Gr[i]==g;B.n=n;B.t=malloc(sizeof(Tri)*(n+1));B.nd=malloc(sizeof(Nodo)*(2*n+2));B.nn=0;if(!n)return B;CJ=malloc(sizeof(Cj)*nT);IX=malloc(sizeof(int)*n);int k=0;
 for(int i=0;i<nT;i++){if(Gr[i]!=g)continue;IX[k++]=i;for(int c=0;c<3;c++){float a=Vt[9*i+c],b=Vt[9*i+3+c],d=Vt[9*i+6+c];CJ[i].lo[c]=bmin(a,bmin(b,d))-1e-6f;CJ[i].hi[c]=bmax(a,bmax(b,d))+1e-6f;CJ[i].c[c]=(CJ[i].lo[c]+CJ[i].hi[c])*.5f;}}
 float ca[6];int r=cons(&B,0,n,ca);if(r<0){Nodo q;memcpy(q.b[0],ca,24);vacia(q.b[1]);q.c[0]=0;q.k[0]=n;q.c[1]=0;q.k[1]=0;for(int c=0;c<6;c++)q.b[1][c]=c<3?1e30f:1e30f;q.k[1]=-1;B.nd[0]=q;B.nn=1;}
 for(int i=0;i<n;i++){int j=IX[i];float*f=Vt+9*j;Tri*t=&B.t[i];t->p=v3(f[0],f[1],f[2]);t->e1=sub(v3(f[3],f[4],f[5]),t->p);t->e2=sub(v3(f[6],f[7],f[8]),t->p);t->n=nor(cro(t->e1,t->e2));t->id=j;}
 free(CJ);free(IX);return B;}
typedef struct{float t;Tri*h;}Imp;
static inline int caja(const float*b,V o,V i,float tm,float*t0){float a=(b[0]-o.x)*i.x,c=(b[3]-o.x)*i.x,mn=bmin(a,c),mx=bmax(a,c);a=(b[1]-o.y)*i.y;c=(b[4]-o.y)*i.y;mn=bmax(mn,bmin(a,c));mx=bmin(mx,bmax(a,c));a=(b[2]-o.z)*i.z;c=(b[5]-o.z)*i.z;mn=bmax(mn,bmin(a,c));mx=bmin(mx,bmax(a,c));*t0=mn;return mx>=bmax(mn,0.f)&&mn<tm;}
static void choca(const Bvh*B,V o,V d,Imp*r,int sombra){if(!B->nn)return;V i=v3(1.f/(fabsf(d.x)>1e-12f?d.x:1e-12f),1.f/(fabsf(d.y)>1e-12f?d.y:1e-12f),1.f/(fabsf(d.z)>1e-12f?d.z:1e-12f));int st[96],s=0;st[s++]=0;
 while(s){int q=st[--s];const Nodo*N=&B->nd[q];float t[2];int h[2];for(int k=0;k<2;k++)h[k]=N->k[k]>=0&&caja(N->b[k],o,i,r->t,&t[k]);int f=h[0]&&h[1]&&t[1]<t[0];int nod[2],m=0;
  for(int j=0;j<2;j++){int k=j^f;if(!h[k])continue;if(N->k[k]){Tri*T=B->t+N->c[k];for(int z=0;z<N->k[k];z++,T++){V p=cro(d,T->e2);float a=dot(T->e1,p);if(fabsf(a)<1e-14f)continue;float iv=1.f/a;V w=sub(o,T->p);float u=dot(w,p)*iv;if(u<0||u>1)continue;V g=cro(w,T->e1);float v=dot(d,g)*iv;if(v<0||u+v>1)continue;float tt=dot(T->e2,g)*iv;if(tt>1e-6f&&tt<r->t){r->t=tt;r->h=T;if(sombra)return;}}}else nod[m++]=N->c[k];}
  for(int j=m-1;j>=0;j--)st[s++]=nod[j];}}
/* ---- números de poca discrepancia, iguales para todos los puntos: el error es el mismo en puntos vecinos y no se ve grano ---- */
static inline float fr(float x){return x-floorf(x);}
static inline float qmc(int i,int d){static const double a[12]={.7548776662466927,.5698402909980532,.8191725133961645,.6710436067037893,.5497004779019703,.8566748838545029,.7338918566271259,.6287067210378087,.5385972572236101,.8812714616335696,.7766393890897682,.6844301295853426};double v=.5+(double)(i+1)*a[d%12]+.137*(d/12);return (float)(v-floor(v));}
static inline void base(V n,V*a,V*b){float s=n.z>=0?1.f:-1.f,q=-1.f/(s+n.z),r=n.x*n.y*q;*a=v3(1+s*n.x*n.x*q,s*r,-s*n.x);*b=v3(r,s+n.y*n.y*q,-n.y);}
static inline V coseno(V n,float u,float v){float r=sqrtf(u),f=6.2831853f*v,x=r*cosf(f),y=r*sinf(f),z=sqrtf(bmax(0,1-u));V a,b;base(n,&a,&b);return add(add(mul(a,x),mul(b,y)),mul(n,z));}
/* ---- lo que se ve fuera de la escena ---- */
static int EW,EH;static float*EN;static V SOL,SOLC;static int MODO;
static V fuera(V d){if(MODO==0){ // al otro lado de las ventanas: cielo claro con alguna nube y, abajo, árboles y edificios
   float h=d.y,a=atan2f(d.x,d.z);if(h>.02f){float c=.5f+.5f*sinf(a*3.1f+h*7.f+1.3f*sinf(a*7.7f-h*11.f));c=bmax(0,c-.35f)*1.3f;V s=v3(5.2f-2.4f*h,6.9f-2.0f*h,9.6f-1.4f*h),w=v3(11.f,11.2f,11.4f);float k=bmin(1,c);return add(mul(s,1-k),mul(w,k));}
   float t=.5f+.5f*sinf(a*23.f)*sinf(a*9.f+1.f);V g=v3(.9f+.5f*t,1.5f+.7f*t,.6f+.3f*t),e=v3(3.2f,2.9f,2.5f);float k=sinf(a*5.f)>.35f?1.f:0.f;return add(mul(g,1-k),mul(e,k));}
 float u=atan2f(d.x,d.z)*.15915494f+.5f,v=acosf(bmax(-1,bmin(1,d.y)))*.31830989f,x=u*EW-.5f,y=v*EH-.5f;int i=(int)floorf(x),j=(int)floorf(y);float fx=x-i,fy=y-j;V c=v3(0,0,0);for(int b=0;b<2;b++)for(int a=0;a<2;a++){int X=((i+a)%EW+EW)%EW,Y=j+b;Y=Y<0?0:Y>=EH?EH-1:Y;float w=(a?fx:1-fx)*(b?fy:1-fy),*p=EN+3*(Y*EW+X);c=add(c,mul(v3(p[0],p[1],p[2]),w));}return c;}
static Bvh BF,BG[256];static int nG;
static inline void impacta(V o,V d,int g,Imp*r,int s){choca(&BF,o,d,r,s);if(g&&!(s&&r->h))choca(&BG[g],o,d,r,s);}
static inline V col(const float*a,int i){return v3(a[3*i],a[3*i+1],a[3*i+2]);}
static inline V sol(V p,V n,int g){if(SOLC.x<=0)return v3(0,0,0);float c=dot(n,SOL);if(c<=0)return v3(0,0,0);Imp r={1e9f,0};impacta(add(p,mul(n,2e-4f)),SOL,g,&r,1);return r.h?v3(0,0,0):mul(SOLC,c);}
// radiancia que llega a o desde d. i: número de muestra; prof: rebotes que quedan
static V camino(V o,V d,int g,int i,int dim,int prof,unsigned*rg,float*lib,int*dentro){V L=v3(0,0,0),T=v3(1,1,1);for(int k=0;k<=prof;k++){Imp r={1e9f,0};impacta(o,d,g,&r,0);if(!r.h){L=add(L,had(T,fuera(d)));if(!k&&lib)*lib=1;return L;}
  int id=r.h->id;V n=r.h->n,p=add(o,mul(d,r.t));if(dot(n,d)>0){if(!k&&dentro){*dentro=1;return L;}n=mul(n,-1);}L=add(L,had(T,col(Em,id)));if(k==prof)return L;V al=col(Al,id);
  if(MODO==0&&Es[id]>0){float c=1+dot(n,d);float F=Es[id]+(1-Es[id])*c*c*c*c*c;*rg=*rg*1664525u+1013904223u;float u=(*rg>>8)*5.9604645e-8f;if(u<F){d=sub(d,mul(n,2*dot(d,n)));o=add(p,mul(n,1e-4f));continue;}}
  L=add(L,mul(had(had(T,al),sol(p,n,g)),.31830989f));T=had(T,al);float u,v;if(rg){*rg=*rg*1664525u+1013904223u;u=(*rg>>8)*5.9604645e-8f;*rg=*rg*1664525u+1013904223u;v=(*rg>>8)*5.9604645e-8f;}else{u=qmc(i,dim+2*k);v=qmc(i,dim+2*k+1);}d=coseno(n,u,v);o=add(p,mul(n,2e-4f));}return L;}
/* ---- reparto entre los núcleos ---- */
static int NH=2,SIG,TOT;static pthread_mutex_t MX=PTHREAD_MUTEX_INITIALIZER;static void(*OBR)(int);
static void*obrero(void*a){(void)a;for(;;){pthread_mutex_lock(&MX);int i=SIG;SIG+=1;pthread_mutex_unlock(&MX);if(i>=TOT)return 0;OBR(i);}}
static void corre(int n,void(*f)(int)){pthread_t h[16];SIG=0;TOT=n;OBR=f;for(int i=0;i<NH;i++)pthread_create(&h[i],0,obrero,0);for(int i=0;i<NH;i++)pthread_join(h[i],0);}
static float*OUT;static int W,H,SPP;static V OJO;
static void fila(int j){for(int i=0;i<W;i++){V c=v3(0,0,0);unsigned rg=(unsigned)(j*W+i)*2654435761u+12345u;for(int k=0;k<8;k++)rg=rg*1664525u+1013904223u;for(int s=0;s<SPP;s++){float a=((i+fr(s*.7548777f+.1f))/W-.5f)*6.2831853f,h=(j+fr(s*.5698403f+.3f))/H*3.14159265f;V d=v3(sinf(h)*sinf(a),cosf(h),sinf(h)*cosf(a)),q=camino(OJO,d,0,s,0,7,&rg,0,0);float m=bmax(q.x,bmax(q.y,q.z));if(m>40)q=mul(q,40/m);c=add(c,q);}OUT[3*(j*W+i)]=c.x/SPP;OUT[3*(j*W+i)+1]=c.y/SPP;OUT[3*(j*W+i)+2]=c.z/SPP;}}
static int nV;static float*VP,*VN;static unsigned char*VG;static int PROF=3;
static void punto(V p,V n,int g,float*o,int fino){V c=v3(0,0,0);float li=0;int de=0;V q=add(p,mul(n,fino?3e-4f:6e-4f));for(int s=0;s<SPP;s++){V d=coseno(n,qmc(s,0),qmc(s,1));float l=0;int e=0;V r=camino(q,d,g,s,2,PROF,0,&l,&e);if(e){de++;continue;}li+=l;c=add(c,r);}int b=SPP-de;float k=b?3.14159265f/b:0;o[0]=c.x*k;o[1]=c.y*k;o[2]=c.z*k;o[3]=b?li/b:0;o[4]=(float)de/SPP;}
static void bloque(int b){for(int i=b*64;i<nV&&i<(b+1)*64;i++)punto(v3(VP[3*i],VP[3*i+1],VP[3*i+2]),v3(VN[3*i],VN[3*i+1],VN[3*i+2]),VG[i],OUT+5*i,0);}
static float*TO,TR[4];static void ftab(int j){for(int i=0;i<W;i++)punto(v3(TR[0]+(i+.5f)/W*TR[2],0,TR[1]+(j+.5f)/H*TR[3]),v3(0,1,0),0,TO+5*(j*W+i),1);}
static void lee(FILE*f,void*p,size_t n){if(fread(p,1,n,f)!=n){fprintf(stderr,"archivo corto\n");exit(1);}}
int main(int c,char**v){if(c<4)return 1;FILE*f=fopen(v[2],"rb");if(!f)return 2;lee(f,&nT,4);Vt=malloc(36L*nT);Al=malloc(12L*nT);Em=malloc(12L*nT);Es=malloc(4L*nT);Gr=malloc(nT);lee(f,Vt,36L*nT);lee(f,Al,12L*nT);lee(f,Em,12L*nT);lee(f,Es,4L*nT);lee(f,Gr,nT);if(getenv("NH"))NH=atoi(getenv("NH"));
 for(int i=0;i<nT;i++)if(Gr[i]>nG)nG=Gr[i];BF=haz(0);for(int g=1;g<=nG;g++)BG[g]=haz(g);
 if(!strcmp(v[1],"sala")){MODO=0;W=atoi(v[4]);H=W/2;SPP=atoi(v[5]);OJO=v3(0,.15f,0);SOL=nor(v3(-.47f,.64f,.61f));SOLC=v3(0,0,0);OUT=malloc(12L*W*H);corre(H,fila);FILE*o=fopen(v[3],"wb");fwrite(OUT,12,W*H,o);fclose(o);return 0;}
 // hornea escena.bin salida.bin ambiente.f32 EW muestras
 MODO=1;EW=atoi(v[5]);EH=EW/2;SPP=atoi(v[6]);EN=malloc(12L*EW*EH);{FILE*e=fopen(v[4],"rb");lee(e,EN,12L*EW*EH);fclose(e);}
 float s[6];lee(f,s,24);SOL=nor(v3(s[0],s[1],s[2]));SOLC=v3(s[3],s[4],s[5]);lee(f,&nV,4);VP=malloc(12L*nV);VN=malloc(12L*nV);VG=malloc(nV);lee(f,VP,12L*nV);lee(f,VN,12L*nV);lee(f,VG,nV);int tw[2];lee(f,tw,8);lee(f,TR,16);
 OUT=malloc(20L*nV);corre((nV+63)/64,bloque);W=tw[0];H=tw[1];TO=malloc(20L*W*H);corre(H,ftab);FILE*o=fopen(v[3],"wb");fwrite(OUT,20,nV,o);fwrite(TO,20,W*H,o);fclose(o);fprintf(stderr,"%d triángulos, %d vértices, mesa %dx%d\n",nT,nV,W,H);return 0;}
