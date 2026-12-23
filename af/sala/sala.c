// Panorama de un laboratorio con luz de ventana, calculado trazando caminos de luz (para los reflejos, el fondo y la luz de las prácticas). Origen: la mesa donde está el montaje; y=0, el tablero; la pared de azulejo queda en z<0.
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#include <pthread.h>
typedef float F;typedef struct{F x,y,z;}V;
static inline V v(F x,F y,F z){V r={x,y,z};return r;}static inline V add(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);}static inline V mul(V a,F k){return v(a.x*k,a.y*k,a.z*k);}static inline V had(V a,V b){return v(a.x*b.x,a.y*b.y,a.z*b.z);}static inline F dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}static inline V nor(V a){return mul(a,1/sqrtf(dot(a,a)));}
typedef struct{unsigned long long s;}R;static inline F rn(R*r){r->s^=r->s<<13;r->s^=r->s>>7;r->s^=r->s<<17;return (F)((r->s>>40)*(1.0/16777216.0));}
#define X0 -2.1f
#define X1 4.4f
#define Y0 -.90f
#define Y1 2.75f
#define Z0 -.60f
#define Z1 6.6f
typedef struct{V a,b,c;}B;static B bx[128];static int nb=0;
static void box(F x0,F x1,F y0,F y1,F z0,F z1,F r,F g,F b){bx[nb].a=v(x0,y0,z0);bx[nb].b=v(x1,y1,z1);bx[nb].c=v(r,g,b);nb++;}
// ventanas en x=X0: z0, z1, y0, y1
static F W[4][4]={{.30f,1.95f,.12f,2.45f},{2.25f,3.90f,.12f,2.45f},{4.20f,5.85f,.12f,2.45f}};static int nw=3;
// paneles del techo: x0,x1,z0,z1
static F P[6][4]={{-.9f,.3f,1.1f,1.4f},{1.9f,3.1f,1.1f,1.4f},{-.9f,.3f,3.0f,3.3f},{1.9f,3.1f,3.0f,3.3f},{-.9f,.3f,5.0f,5.3f},{1.9f,3.1f,5.0f,5.3f}};static int np=6;static F LP=0;
static V SUN,SC;static F SKY=1;
static V sky(V d){F e=d.y;F k=e<.02f?0:1;V s=mul(v(.90f,.97f,1.08f),(8.f+10.f*fmaxf(e,0))*SKY);
 // edificios y árboles de enfrente
 F az=atan2f(d.z,-d.x),h=.055f+.045f*sinf(az*5.1f)+.03f*sinf(az*13.f+1.f)+.015f*sinf(az*31.f);if(e<h){F q=.5f+.5f*sinf(az*23.f);V t=q>.45f?v(1.6f,1.9f,1.1f):v(3.2f,2.9f,2.6f);return mul(t,SKY*(.8f+.4f*q));}(void)k;return s;}
static int frame_(F z,F y,const F*w){F a=(z-w[0])/(w[1]-w[0]),b=(y-w[2])/(w[3]-w[2]),dz=(w[1]-w[0]),dy=(w[3]-w[2]);F fz=fminf(fminf(a,1-a),fabsf(a-.5f))*dz,fy=fminf(fminf(b,1-b),fabsf(b-.70f))*dy;return fz<.035f||fy<.035f;}
static V tex(V p,int face){ // color de las paredes
 if(face==0){ // izquierda
  return v(.80f,.79f,.755f);}
 if(face==1){if(p.z>.95f&&p.z<1.95f&&p.y<1.2f){F e=fminf(fminf(p.z-.95f,1.95f-p.z),1.2f-p.y);return e<.06f?v(.62f,.62f,.60f):v(.33f,.185f,.095f);}return v(.80f,.78f,.735f);}
 if(face==2)return v(.47f,.45f,.405f); // suelo de terrazo claro
 if(face==3)return v(.86f,.86f,.84f);
 if(face==4)return v(.80f,.80f,.775f); // azulejo
 // pared del fondo, con la pizarra
 if(p.x>-1.0f&&p.x<2.2f&&p.y>.05f&&p.y<1.25f){F e=fminf(fminf(p.x+1.0f,2.2f-p.x),fminf(p.y-.05f,1.25f-p.y));return e<.05f?v(.42f,.42f,.42f):v(.84f,.85f,.86f);} // pizarra blanca
 if(p.x>2.7f&&p.x<4.0f&&p.y>.2f&&p.y<1.2f)return v(.46f,.30f,.16f);
 return v(.80f,.785f,.74f);}
static int hit(V o,V d,F tm,F*T,V*n,V*c,int*em){V i=v(1/d.x,1/d.y,1/d.z);F t=1e9;int k=-1;
 for(int j=0;j<nb;j++){F x0=(bx[j].a.x-o.x)*i.x,x1=(bx[j].b.x-o.x)*i.x,y0=(bx[j].a.y-o.y)*i.y,y1=(bx[j].b.y-o.y)*i.y,z0=(bx[j].a.z-o.z)*i.z,z1=(bx[j].b.z-o.z)*i.z;F a=fmaxf(fmaxf(fminf(x0,x1),fminf(y0,y1)),fminf(z0,z1)),b=fminf(fminf(fmaxf(x0,x1),fmaxf(y0,y1)),fmaxf(z0,z1));if(a>1e-4f&&a<=b&&a<t){t=a;k=j;}}
 if(T==0){return t<tm;}
 F tx=d.x>0?(X1-o.x)*i.x:(X0-o.x)*i.x,ty=d.y>0?(Y1-o.y)*i.y:(Y0-o.y)*i.y,tz=d.z>0?(Z1-o.z)*i.z:(Z0-o.z)*i.z;F w=fminf(tx,fminf(ty,tz));*em=0;
 if(t<w){*T=t;V p=add(o,mul(d,t));B*q=&bx[k];F e=1e-4f*(1+t);*n=fabsf(p.x-q->a.x)<e?v(-1,0,0):fabsf(p.x-q->b.x)<e?v(1,0,0):fabsf(p.y-q->a.y)<e?v(0,-1,0):fabsf(p.y-q->b.y)<e?v(0,1,0):fabsf(p.z-q->a.z)<e?v(0,0,-1):v(0,0,1);*c=q->c;return 1;}
 *T=w;V p=add(o,mul(d,w));int f=w==tx?(d.x>0?1:0):w==ty?(d.y>0?3:2):(d.z>0?5:4);
 *n=f==0?v(1,0,0):f==1?v(-1,0,0):f==2?v(0,1,0):f==3?v(0,-1,0):f==4?v(0,0,1):v(0,0,-1);
 if(f==0)for(int j=0;j<nw;j++)if(p.z>W[j][0]&&p.z<W[j][1]&&p.y>W[j][2]&&p.y<W[j][3]){if(frame_(p.z,p.y,W[j])){*c=v(.82f,.82f,.80f);return 1;}*em=1;return 1;}
 if(f==3)for(int j=0;j<np;j++)if(p.x>P[j][0]&&p.x<P[j][1]&&p.z>P[j][2]&&p.z<P[j][3]&&LP>0){*em=2;return 1;}
 *c=tex(p,f);return 1;}
static V cosd(V n,R*r){F a=6.2831853f*rn(r),u=rn(r),s=sqrtf(u),c=sqrtf(1-u);V t=fabsf(n.x)>.5f?v(0,1,0):v(1,0,0);V b=nor(v(n.y*t.z-n.z*t.y,n.z*t.x-n.x*t.z,n.x*t.y-n.y*t.x)),e=v(b.y*n.z-b.z*n.y,b.z*n.x-b.x*n.z,b.x*n.y-b.y*n.x);return add(add(mul(b,s*cosf(a)),mul(e,s*sinf(a))),mul(n,c));}
static V path(V o,V d,R*r){V L=v(0,0,0),k=v(1,1,1);int spec=1;for(int i=0;i<7;i++){F t;V n,c;int em;hit(o,d,1e9,&t,&n,&c,&em);V p=add(o,mul(d,t));if(em){if(spec)L=add(L,had(k,em==1?sky(d):v(LP,LP*.97f,LP*.88f)));return L;}
  V q=add(p,mul(n,2e-3f));k=had(k,c);
  // sol
  {F e=dot(n,SUN);if(e>0){F T=(X0-q.x)/SUN.x;if(T>0){V w=add(q,mul(SUN,T));for(int j=0;j<nw;j++)if(w.z>W[j][0]&&w.z<W[j][1]&&w.y>W[j][2]&&w.y<W[j][3]&&!frame_(w.z,w.y,W[j])&&!hit(q,SUN,T,0,0,0,0)){L=add(L,mul(had(k,SC),e/3.14159265f));}}}}
  // ventanas y paneles
  for(int j=0;j<nw;j++){V w=v(X0,W[j][2]+rn(r)*(W[j][3]-W[j][2]),W[j][0]+rn(r)*(W[j][1]-W[j][0]));if(frame_(w.z,w.y,W[j]))continue;V e=add(w,mul(q,-1));F l2=dot(e,e),l=sqrtf(l2);e=mul(e,1/l);F a=dot(n,e),b=-e.x;if(a<=0||b<=0)continue;if(hit(q,e,l-1e-3f,0,0,0,0))continue;F A=(W[j][1]-W[j][0])*(W[j][3]-W[j][2]);L=add(L,mul(had(k,sky(e)),a*b*A/l2/3.14159265f));}
  if(LP>0)for(int j=0;j<np;j++){V w=v(P[j][0]+rn(r)*(P[j][1]-P[j][0]),Y1,P[j][2]+rn(r)*(P[j][3]-P[j][2]));V e=add(w,mul(q,-1));F l2=dot(e,e),l=sqrtf(l2);e=mul(e,1/l);F a=dot(n,e),b=e.y;if(a<=0||b<=0)continue;if(hit(q,e,l-1e-3f,0,0,0,0))continue;F A=(P[j][1]-P[j][0])*(P[j][3]-P[j][2]);L=add(L,mul(had(k,v(LP,LP*.97f,LP*.88f)),a*b*A/l2/3.14159265f));}
  spec=0;if(i>2){F m=fmaxf(k.x,fmaxf(k.y,k.z));if(rn(r)>m)return L;k=mul(k,1/m);}
  d=cosd(n,r);o=q;}return L;}
static int WW=512,HH=256,SP=200;static F*im;static V CP;
typedef struct{int id,n;}Th;
static void*run(void*a){Th*t=a;for(int y=t->id;y<HH;y+=t->n){R r={0x9E3779B97F4A7C15ull*(y*7919+13)+0x1234567ull};for(int i=0;i<8;i++)rn(&r);for(int x=0;x<WW;x++){V s=v(0,0,0);for(int i=0;i<SP;i++){F u=(x+rn(&r))/WW,w=(y+rn(&r))/HH,th=3.14159265f*w,ph=6.2831853f*(u-.5f);V d=v(sinf(th)*sinf(ph),cosf(th),sinf(th)*cosf(ph));if(fabsf(d.x)<1e-6f)d.x=1e-6f;if(fabsf(d.y)<1e-6f)d.y=1e-6f;if(fabsf(d.z)<1e-6f)d.z=1e-6f;V c=path(CP,d,&r);{union{F f;unsigned u;}q0={c.x+c.y+c.z};if((q0.u>>23&255)==255||q0.u>>31)c=v(0,0,0);}F m=fmaxf(c.x,fmaxf(c.y,c.z));if(m>60)c=mul(c,60/m);s=add(s,c);}F*q=im+3*(y*WW+x);q[0]=s.x/SP;q[1]=s.y/SP;q[2]=s.z/SP;}}return 0;}
int main(int c,char**a){SP=c>1?atoi(a[1]):60;LP=c>2?atof(a[2]):0;SKY=c>3?atof(a[3]):1;F sol=c>4?atof(a[4]):55;SUN=nor(v(-.78f,.50f,-.37f));SC=mul(v(1.f,.92f,.78f),sol);CP=v(0,.18f,0);
 // islas: tablero azul, canto oscuro y mueble blanco
 F zz[2]={1.75f,3.95f};for(int i=0;i<2;i++){F z=zz[i];box(-1.1f,3.0f,-.012f,0,z,z+.80f,.20f,.33f,.50f);box(-1.105f,3.005f,-.040f,-.0125f,z-.005f,z+.805f,.05f,.055f,.06f);box(-1.02f,2.92f,-.88f,-.041f,z+.08f,z+.72f,.74f,.74f,.72f);
  // aparatos encima
  box(-.7f,-.40f,.001f,.19f,z+.25f,z+.50f,.045f,.05f,.06f);box(-.705f,-.395f,.02f,.17f,z+.24f,z+.2495f,.72f,.71f,.67f);box(.15f,.55f,.001f,.24f,z+.35f,z+.52f,.70f,.69f,.64f);box(.9f,.915f,.001f,.55f,z+.40f,z+.415f,.35f,.36f,.38f);box(1.35f,1.75f,.05f,.34f,z+.30f,z+.33f,.03f,.03f,.035f);box(1.5f,1.6f,.001f,.05f,z+.28f,z+.40f,.03f,.03f,.035f);box(2.25f,2.5f,.001f,.16f,z+.25f,z+.5f,.06f,.12f,.30f);
  // taburetes
  for(int j=0;j<3;j++){F x=-.6f+1.2f*j;box(x-.16f,x+.16f,-.32f,-.285f,z-.42f,z-.10f,.42f,.27f,.14f);box(x-.02f,x+.02f,-.88f,-.321f,z-.28f,z-.24f,.10f,.10f,.11f);}}
 // armario oscuro con puertas, a la derecha; radiador bajo las ventanas; armario blanco al fondo a la izquierda
 box(3.95f,4.39f,-.9f,1.15f,2.7f,4.7f,.085f,.115f,.165f);box(3.94f,3.95f,-.8f,1.05f,3.68f,3.72f,.5f,.5f,.5f);box(-2.09f,-1.96f,-.75f,-.15f,.4f,5.6f,.72f,.72f,.70f);box(-2.0f,-1.25f,-.9f,1.1f,6.15f,6.59f,.66f,.66f,.64f);
 // vigas del techo
 box(-2.09f,4.39f,2.52f,2.749f,1.95f,2.25f,.84f,.84f,.82f);box(-2.09f,4.39f,2.52f,2.749f,3.90f,4.20f,.84f,.84f,.82f);
 im=malloc(sizeof(F)*3*WW*HH);pthread_t th[4];Th t[4];int n=2;for(int i=0;i<n;i++){t[i].id=i;t[i].n=n;pthread_create(&th[i],0,run,&t[i]);}for(int i=0;i<n;i++)pthread_join(th[i],0);FILE*f=fopen("sala.bin","wb");fwrite(im,sizeof(F),3*WW*HH,f);fclose(f);return 0;}
