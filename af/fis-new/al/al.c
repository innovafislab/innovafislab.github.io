// Cómo refleja la luz del laboratorio un perfil de aluminio anodizado: camino a camino, para cada punto de su contorno y cada dirección desde la que se mira.
// La escena es la de un perfil sin fin: contornos en el plano (z, y), estirados a lo largo de x. Sale una tabla [f][p][s][3]: s, el punto del contorno; p, desde dónde se mira en ese plano; f, cuánto se mira a lo largo.
// uso: al escena.txt luz.raw salida.raw muestras
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#include <pthread.h>
typedef struct{float x,y,z;}V;
static inline V v(float x,float y,float z){V r={x,y,z};return r;} static inline V add(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);} static inline V sub(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);} static inline V mul(V a,float k){return v(a.x*k,a.y*k,a.z*k);} static inline V had(V a,V b){return v(a.x*b.x,a.y*b.y,a.z*b.z);}
static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} static inline V cross(V a,V b){return v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);} static inline V nor(V a){float l=sqrtf(dot(a,a));return l>0?mul(a,1/l):a;}
typedef struct{V c;int me;float at,ab,dif;}M; // me: metal; at, ab: rugosidad a lo largo y de través; dif: parte que se reparte por igual
typedef struct{int i0,n;float b[4];M m;}B;
static B bo[16];static int nb;static float PZ[4096],PY[4096],NZ[4096],NY[4096],PS[4096];static int np;
static float*env;static int EW=512,EH=256;static double*cdfv,*cdfc;
static int S_,P_,F_,SPP;static float p0,p1,f0_,f1_;static float*out;
typedef struct{unsigned long long s;}R;static inline float rn(R*r){r->s^=r->s>>12;r->s^=r->s<<25;r->s^=r->s>>27;return (float)((r->s*2685821657736338717ULL)>>40)/16777216.f;}
static V sky(V d){float u=(atan2f(d.x,d.z)*.15915494f+.5f)*EW-.5f,w=acosf(fmaxf(-1,fminf(1,d.y)))*.31830989f*EH-.5f;int i=(int)floorf(u),j=(int)floorf(w);float a=u-i,b=w-j;V r={0,0,0};for(int y=0;y<2;y++)for(int x=0;x<2;x++){int I=((i+x)%EW+EW)%EW,J=j+y;J=J<0?0:J>=EH?EH-1:J;float k=(x?a:1-a)*(y?b:1-b);float*q=env+3*(J*EW+I);r.x+=q[0]*k;r.y+=q[1]*k;r.z+=q[2]*k;}return r;}
static float skyPdf(V d){float u=(atan2f(d.x,d.z)*.15915494f+.5f)*EW,w=acosf(fmaxf(-1,fminf(1,d.y)))*.31830989f*EH;int i=(int)u,j=(int)w;i=i<0?0:i>=EW?EW-1:i;j=j<0?0:j>=EH?EH-1:j;double p=(j?cdfv[j]-cdfv[j-1]:cdfv[0])*(i?cdfc[j*EW+i]-cdfc[j*EW+i-1]:cdfc[j*EW]);float s=sinf((j+.5f)/EH*3.14159265f);return (float)(p*EW*EH/(2*9.8696044*fmaxf(s,1e-4f)));}
static V skySam(R*r,float*pdf){double a=rn(r),b=rn(r);int lo=0,hi=EH-1;while(lo<hi){int m=(lo+hi)/2;if(cdfv[m]<a)lo=m+1;else hi=m;}int j=lo;lo=0;hi=EW-1;double*c=cdfc+j*EW;while(lo<hi){int m=(lo+hi)/2;if(c[m]<b)lo=m+1;else hi=m;}int i=lo;float u=((i+rn(r))/EW-.5f)*6.2831853f,t=(j+rn(r))/EH*3.14159265f;V d=v(sinf(t)*sinf(u),cosf(t),sinf(t)*cosf(u));*pdf=skyPdf(d);return d;}
static float Dg(V h,float at,float ab){float x=h.x/at,y=h.y/ab,k=x*x+y*y+h.z*h.z;return 1/(3.14159265f*at*ab*k*k);}
static float Gl(V w,float at,float ab){float z2=w.z*w.z;if(z2<1e-9f)return 0;return 2/(1+sqrtf(1+(at*at*w.x*w.x+ab*ab*w.y*w.y)/z2));}
static V loc(V d,V t,V b,V n){return v(dot(d,t),dot(d,b),dot(d,n));}
static V fr(V f0,float c){float k=powf(1-fmaxf(0,fminf(1,c)),5);return v(f0.x+(1-f0.x)*k,f0.y+(1-f0.y)*k,f0.z+(1-f0.z)*k);}
// so: solo el brillo (lo que se reparte por igual va aparte, con la luz calculada en la página)
static V eval(const M*m,V wo,V wi,float*pdf,int so){*pdf=0;V r={0,0,0};if(wo.z<=0||wi.z<=0)return r;V h=nor(add(wo,wi));float D=Dg(h,m->at,m->ab),go=Gl(wo,m->at,m->ab),gi=Gl(wi,m->at,m->ab);V f0=m->me?m->c:v(.04f,.04f,.04f),F=fr(f0,dot(h,wo));float s=D*go*gi/(4*wo.z*wi.z),kd=m->me?m->dif:1;r=mul(F,s*(m->me?1-m->dif:1));if(!so)r=add(r,mul(m->c,kd*.31830989f*(m->me?1:.95f)));float ps=so?1:m->me?.75f:.3f;*pdf=ps*D*go/(4*wo.z)+(1-ps)*wi.z*.31830989f;return r;}
static V sam(const M*m,V wo,R*r,int so){float ps=so?1:m->me?.75f:.3f;if(rn(r)<ps){V vh=nor(v(m->at*wo.x,m->ab*wo.y,wo.z));float l=vh.x*vh.x+vh.y*vh.y;V t1=l>0?mul(v(-vh.y,vh.x,0),1/sqrtf(l)):v(1,0,0),t2=cross(vh,t1);float q=sqrtf(rn(r)),f=6.2831853f*rn(r),a=q*cosf(f),b=q*sinf(f),s=.5f*(1+vh.z);b=(1-s)*sqrtf(fmaxf(0,1-a*a))+s*b;V n=add(add(mul(t1,a),mul(t2,b)),mul(vh,sqrtf(fmaxf(0,1-a*a-b*b))));V h=nor(v(m->at*n.x,m->ab*n.y,fmaxf(1e-6f,n.z)));return sub(mul(h,2*dot(wo,h)),wo);}float q=sqrtf(rn(r)),f=6.2831853f*rn(r);return v(q*cosf(f),q*sinf(f),sqrtf(fmaxf(0,1-q*q)));}
// el contorno más cercano en la dirección d; devuelve el cuerpo y deja la normal
static int hit(V o,V d,float*tm,V*n,V*g,int any){int k=-1;float T=1e9f;for(int b=0;b<nb;b++){const B*q=&bo[b];float iz=1/(d.z==0?1e-12f:d.z),iy=1/(d.y==0?1e-12f:d.y),a0=(q->b[0]-o.z)*iz,a1=(q->b[1]-o.z)*iz,b0=(q->b[2]-o.y)*iy,b1=(q->b[3]-o.y)*iy,lo=fmaxf(fminf(a0,a1),fminf(b0,b1)),hi=fminf(fmaxf(a0,a1),fmaxf(b0,b1));if(hi<fmaxf(lo,0)||lo>T)continue;
 int i0=q->i0,e=q->i0+q->n-1,j=-1;float bt=T,bu=0;for(int i=i0;i<e;i++){float ez=PZ[i+1]-PZ[i],ey=PY[i+1]-PY[i],de=d.z*ey-d.y*ez,wz=PZ[i]-o.z,wy=PY[i]-o.y,t=(wz*ey-wy*ez)/de,u=(wz*d.y-wy*d.z)/de;if(t>2e-6f&&t<bt&&u>=0&&u<=1){bt=t;bu=u;j=i;}}
 if(j>=0){T=bt;k=b;if(any)return k;float ez=PZ[j+1]-PZ[j],ey=PY[j+1]-PY[j];*g=nor(v(0,-ez,ey));*n=nor(v(0,NY[j]+(NY[j+1]-NY[j])*bu,NZ[j]+(NZ[j+1]-NZ[j])*bu));}}*tm=T;return k;}
static V rad(V o,V d,float pb,R*r){V L={0,0,0},T={1,1,1};for(int k=0;k<7;k++){float t;V n,g;int b=hit(o,d,&t,&n,&g,0);if(b<0){float w=1;if(pb>0){float ps=skyPdf(d);w=pb*pb/(pb*pb+ps*ps);}return add(L,mul(had(T,sky(d)),w));}
 const M*m=&bo[b].m;if(dot(g,d)>0){g=mul(g,-1);n=mul(n,-1);}V p=add(o,mul(d,t));if(dot(n,d)>-1e-3f)n=nor(add(n,mul(d,-dot(n,d)-.02f)));V tg=nor(sub(v(1,0,0),mul(n,n.x))),bt=cross(n,tg),wo=loc(mul(d,-1),tg,bt,n);if(wo.z<1e-3f)wo.z=1e-3f;V po=add(p,mul(g,3e-6f));
 {float ps,pf,q;V l=skySam(r,&ps),wi=loc(l,tg,bt,n),a,c;if(wi.z>0&&dot(l,g)>0){V f=eval(m,wo,wi,&pf,0);if(hit(po,l,&q,&a,&c,1)<0)L=add(L,mul(had(had(T,f),sky(l)),wi.z*ps/(ps*ps+pf*pf)));}}
 V wi=sam(m,wo,r,0);if(wi.z<=1e-4f)break;float pf;V f=eval(m,wo,wi,&pf,0);if(pf<=1e-7f)break;T=mul(had(T,f),wi.z/pf);pb=pf;d=nor(add(add(mul(tg,wi.x),mul(bt,wi.y)),mul(n,wi.z)));if(dot(d,g)<=0)break;o=po;float mx=fmaxf(T.x,fmaxf(T.y,T.z));if(k>1){float q=fminf(1,mx);if(rn(r)>q)break;T=mul(T,1/q);}}return L;}
static int sig;static pthread_mutex_t mu=PTHREAD_MUTEX_INITIALIZER;
static void*th(void*a){const B*q=&bo[0];for(;;){pthread_mutex_lock(&mu);int s=sig++;pthread_mutex_unlock(&mu);if(s>=S_)break;R r={0x9E3779B97F4A7C15ULL*(s+1)+777};for(int k=0;k<9;k++)rn(&r);
 int i=q->i0;while(i<q->i0+q->n-2&&PS[i+1]<s)i++;float ds=PS[i+1]-PS[i],u=ds>0?(s-PS[i])/ds:0;u=u<0?0:u>1?1:u;V p=v(0,PY[i]+(PY[i+1]-PY[i])*u,PZ[i]+(PZ[i+1]-PZ[i])*u),n=nor(v(0,NY[i]+(NY[i+1]-NY[i])*u,NZ[i]+(NZ[i+1]-NZ[i])*u)),g=nor(v(0,-(PZ[i+1]-PZ[i]),PY[i+1]-PY[i]));V tg=v(1,0,0),bt=cross(n,tg),po=add(p,mul(g,4e-6f));
 for(int f=0;f<F_;f++)for(int k=0;k<P_;k++){float fi=f0_+(f1_-f0_)*f/(F_-1),ps=p0+(p1-p0)*k/(P_-1);V w=v(sinf(fi),cosf(fi)*sinf(ps),cosf(fi)*cosf(ps)),wo=loc(w,tg,bt,n);float*O=out+3*((f*P_+k)*S_+s);
  // si desde ahí no se ve, lo que se vería casi de canto: así no se cuela nada raro al mezclar con la casilla de al lado
  if(wo.z<.05f){wo.z=.05f;wo=nor(wo);}
  V L={0,0,0};for(int c=0;c<SPP;c++){{float pl,pf,q_;V l=skySam(&r,&pl),wi=loc(l,tg,bt,n),a_,c_;if(wi.z>0&&dot(l,g)>0){V e=eval(&q->m,wo,wi,&pf,1);if(hit(po,l,&q_,&a_,&c_,1)<0)L=add(L,mul(had(e,sky(l)),wi.z*pl/(pl*pl+pf*pf)));}}
   V wi=sam(&q->m,wo,&r,1);if(wi.z<=1e-4f)continue;float pf;V e=eval(&q->m,wo,wi,&pf,1);if(pf<=1e-7f)continue;V d=nor(add(add(mul(tg,wi.x),mul(bt,wi.y)),mul(n,wi.z)));if(dot(d,g)<=0)continue;V c_=had(mul(e,wi.z/pf),rad(po,d,pf,&r));float mx=fmaxf(c_.x,fmaxf(c_.y,c_.z));if(mx>25)c_=mul(c_,25/mx);if(mx==mx)L=add(L,c_);}
  O[0]=L.x/SPP;O[1]=L.y/SPP;O[2]=L.z/SPP;}}return 0;}
int main(int c,char**a){FILE*f=fopen(a[1],"r");if(fscanf(f,"%d %d %d %f %f %f %f %d",&S_,&P_,&F_,&p0,&p1,&f0_,&f1_,&nb)!=8)return 1;for(int b=0;b<nb;b++){B*q=&bo[b];if(fscanf(f,"%d %d %f %f %f %f %f %f",&q->n,&q->m.me,&q->m.c.x,&q->m.c.y,&q->m.c.z,&q->m.at,&q->m.ab,&q->m.dif)!=8)return 1;q->i0=np;q->b[0]=q->b[2]=1e9;q->b[1]=q->b[3]=-1e9;for(int i=0;i<q->n;i++,np++){if(fscanf(f,"%f %f %f %f %f",&PZ[np],&PY[np],&NZ[np],&NY[np],&PS[np])!=5)return 1;q->b[0]=fminf(q->b[0],PZ[np]);q->b[1]=fmaxf(q->b[1],PZ[np]);q->b[2]=fminf(q->b[2],PY[np]);q->b[3]=fmaxf(q->b[3],PY[np]);}}fclose(f);SPP=atoi(a[4]);
 f=fopen(a[2],"rb");env=malloc(12*EW*EH);if(fread(env,12,EW*EH,f)!=EW*EH)return 1;fclose(f);cdfv=malloc(8*EH);cdfc=malloc(8*EW*EH);double s=0;for(int j=0;j<EH;j++){double q=0,k=sin((j+.5)/EH*M_PI);for(int i=0;i<EW;i++){float*e=env+3*(j*EW+i);q+=(.2126*e[0]+.7152*e[1]+.0722*e[2]+.02)*k;cdfc[j*EW+i]=q;}for(int i=0;i<EW;i++)cdfc[j*EW+i]/=q;s+=q;cdfv[j]=s;}for(int j=0;j<EH;j++)cdfv[j]/=s;
 out=calloc(3*S_*P_*F_,4);pthread_t h[2];for(int i=0;i<2;i++)pthread_create(&h[i],0,th,0);for(int i=0;i<2;i++)pthread_join(h[i],0);f=fopen(a[3],"wb");fwrite(out,12,S_*P_*F_,f);fclose(f);return 0;}
