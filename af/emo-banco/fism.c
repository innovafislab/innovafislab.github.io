// (copia de f/fis.c; con un segundo argumento, el estado de referencia, solo mira las parejas en las que alguna pieza se ha movido respecto de él, y escribe antes cuáles son) Comprobación física: piezas (triángulos en el mundo) -> cruces entre piezas de objetos distintos, con su profundidad, y grafo de contactos.
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
typedef struct{float x,y,z;}V;typedef struct{int id,o,k,n;V*t;V a,b;int hid;}P;
#define S(a,b) ((V){(a).x-(b).x,(a).y-(b).y,(a).z-(b).z})
#define A(a,b) ((V){(a).x+(b).x,(a).y+(b).y,(a).z+(b).z})
#define K(a,k) ((V){(a).x*(k),(a).y*(k),(a).z*(k)})
#define D(a,b) ((a).x*(b).x+(a).y*(b).y+(a).z*(b).z)
static inline V X(V a,V b){return (V){a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
static inline float L(V a){return sqrtf(D(a,a));}
static void bb(const V*t,int n,V*a,V*b){*a=(V){1e9,1e9,1e9};*b=(V){-1e9,-1e9,-1e9};for(int i=0;i<n;i++){a->x=fminf(a->x,t[i].x);a->y=fminf(a->y,t[i].y);a->z=fminf(a->z,t[i].z);b->x=fmaxf(b->x,t[i].x);b->y=fmaxf(b->y,t[i].y);b->z=fmaxf(b->z,t[i].z);}}
static inline int ov(V a,V b,V c,V d,float e){return a.x<=d.x+e&&c.x<=b.x+e&&a.y<=d.y+e&&c.y<=b.y+e&&a.z<=d.z+e&&c.z<=b.z+e;}
static float pt2(V p,V a,V b,V c){V ab=S(b,a),ac=S(c,a),ap=S(p,a);float d1=D(ab,ap),d2=D(ac,ap);if(d1<=0&&d2<=0)return D(ap,ap);V bp=S(p,b);float d3=D(ab,bp),d4=D(ac,bp);if(d3>=0&&d4<=d3)return D(bp,bp);float vc=d1*d4-d3*d2;if(vc<=0&&d1>=0&&d3<=0){float v=d1/(d1-d3);V q=S(p,A(a,K(ab,v)));return D(q,q);}V cp=S(p,c);float d5=D(ab,cp),d6=D(ac,cp);if(d6>=0&&d5<=d6)return D(cp,cp);float vb=d5*d2-d1*d6;if(vb<=0&&d2>=0&&d6<=0){float w=d2/(d2-d6);V q=S(p,A(a,K(ac,w)));return D(q,q);}float va=d3*d6-d5*d4;if(va<=0&&(d4-d3)>=0&&(d5-d6)>=0){float w=(d4-d3)/((d4-d3)+(d5-d6));V q=S(p,A(b,K(S(c,b),w)));return D(q,q);}float s=va+vb+vc;if(s==0)return D(ap,ap);float dn=1/s;V q=S(p,A(a,A(K(ab,vb*dn),K(ac,vc*dn))));return D(q,q);}
static int seg(V p,V q,const V*t,V*o){V e1=S(t[1],t[0]),e2=S(t[2],t[0]),d=S(q,p),h=X(d,e2);double a=(double)D(e1,h);if(fabs(a)<1e-18)return 0;double f=1/a;V s=S(p,t[0]);double u=f*D(s,h);if(u<0||u>1)return 0;V r=X(s,e1);double v=f*D(d,r);if(v<0||u+v>1)return 0;double k=f*D(e2,r);if(k<0||k>1)return 0;*o=A(p,K(d,(float)k));return 1;}
static double wn(V p,const P*b){double s=0;for(int i=0;i<b->n;i++){V a=S(b->t[3*i],p),c=S(b->t[3*i+1],p),e=S(b->t[3*i+2],p);double la=L(a),lb=L(c),lc=L(e);V x=X(c,e);double nu=D(a,x),de=la*lb*lc+D(a,c)*lc+D(a,e)*lb+D(c,e)*la;s+=2*atan2(nu,de);}return s/(4*M_PI);}
static float dsurf(V p,const P*b){float m=1e9;for(int i=0;i<b->n;i++){float d=pt2(p,b->t[3*i],b->t[3*i+1],b->t[3*i+2]);if(d<m)m=d;}return sqrtf(m);}
// muestras de la superficie de A dentro de la caja (c,d)
static int samp(const P*a,V c,V d,float e,float h,V*o,int mx){int n=0;V q0=(V){0,0,0};(void)q0;for(int i=0;i<a->n;i++){const V*t=a->t+3*i;V u,v;bb(t,3,&u,&v);if(!ov(u,v,c,d,e))continue;float m=fmaxf(L(S(t[1],t[0])),fmaxf(L(S(t[2],t[0])),L(S(t[2],t[1]))));int k=(int)ceilf(m/h);if(k<1)k=1;if(k>60)k=60;for(int x=0;x<=k;x++)for(int y=0;y<=k-x;y++){V p=A(t[0],A(K(S(t[1],t[0]),(float)x/k),K(S(t[2],t[0]),(float)y/k)));if(p.x<c.x-e||p.x>d.x+e||p.y<c.y-e||p.y>d.y+e||p.z<c.z-e||p.z>d.z+e)continue;if(n<mx)o[n++]=p;else{int r=rand()%(n*2);if(r<mx)o[r]=p;}}}return n;}
static V SB[200000];
int main(int c,char**v){FILE*f=fopen(v[1],"rb");float tolC=.0006f;int np;fread(&np,4,1,f);P*p=calloc(np,sizeof(P));for(int i=0;i<np;i++){fread(&p[i].id,4,1,f);fread(&p[i].o,4,1,f);fread(&p[i].k,4,1,f);fread(&p[i].n,4,1,f);p[i].t=malloc(sizeof(V)*3*p[i].n);fread(p[i].t,sizeof(V),3*(size_t)p[i].n,f);bb(p[i].t,3*p[i].n,&p[i].a,&p[i].b);}fclose(f);
 char*mv=malloc(np);memset(mv,1,np);if(c>2){f=fopen(v[2],"rb");int nr;fread(&nr,4,1,f);for(int i=0;i<nr&&i<np;i++){int h[4];fread(h,4,4,f);V*t=malloc(sizeof(V)*3*h[3]);fread(t,sizeof(V),3*(size_t)h[3],f);if(h[3]==p[i].n&&!memcmp(t,p[i].t,sizeof(V)*3*(size_t)h[3]))mv[i]=0;free(t);}fclose(f);printf("C");for(int i=0;i<np;i++)if(mv[i])printf(" %d",i);printf("\n");}
 int smax=3000;
#pragma omp parallel for schedule(dynamic,1)
 for(int i=0;i<np;i++)for(int j=i+1;j<np;j++){P*a=p+i,*b=p+j;if(!mv[i]&&!mv[j])continue;if(a->k==2||b->k==2)continue;if(!ov(a->a,a->b,b->a,b->b,tolC))continue;int solid=a->k==0&&b->k==0;
   V lo={fmaxf(a->a.x,b->a.x)-tolC,fmaxf(a->a.y,b->a.y)-tolC,fmaxf(a->a.z,b->a.z)-tolC},hi={fminf(a->b.x,b->b.x)+tolC,fminf(a->b.y,b->b.y)+tolC,fminf(a->b.z,b->b.z)+tolC};
   int*ia=malloc(4*a->n),*ib=malloc(4*b->n),na=0,nb=0;V*ba=malloc(sizeof(V)*2*a->n),*bbx=malloc(sizeof(V)*2*b->n);
   for(int q=0;q<a->n;q++){V u,w;bb(a->t+3*q,3,&u,&w);if(ov(u,w,lo,hi,0)){ia[na]=q;ba[2*na]=u;ba[2*na+1]=w;na++;}}
   for(int q=0;q<b->n;q++){V u,w;bb(b->t+3*q,3,&u,&w);if(ov(u,w,lo,hi,0)){ib[nb]=q;bbx[2*nb]=u;bbx[2*nb+1]=w;nb++;}}
   int nx=0;V xa={1e9,1e9,1e9},xb={-1e9,-1e9,-1e9};float md=1e9;V mp=lo;
   if(na&&nb){for(int q=0;q<na;q++)for(int r=0;r<nb;r++){if(!ov(ba[2*q],ba[2*q+1],bbx[2*r],bbx[2*r+1],tolC))continue;const V*s=a->t+3*ia[q],*t=b->t+3*ib[r];V o;
      if(ov(ba[2*q],ba[2*q+1],bbx[2*r],bbx[2*r+1],1e-6f)){for(int e=0;e<3;e++){if(seg(s[e],s[(e+1)%3],t,&o)){nx++;V z[1]={o},u,w;bb(z,1,&u,&w);xa.x=fminf(xa.x,o.x);xa.y=fminf(xa.y,o.y);xa.z=fminf(xa.z,o.z);xb.x=fmaxf(xb.x,o.x);xb.y=fmaxf(xb.y,o.y);xb.z=fmaxf(xb.z,o.z);}if(seg(t[e],t[(e+1)%3],s,&o)){nx++;xa.x=fminf(xa.x,o.x);xa.y=fminf(xa.y,o.y);xa.z=fminf(xa.z,o.z);xb.x=fmaxf(xb.x,o.x);xb.y=fmaxf(xb.y,o.y);xb.z=fmaxf(xb.z,o.z);}}}
      if(!nx)for(int e=0;e<3;e++){float d=pt2(s[e],t[0],t[1],t[2]);if(d<md){md=d;mp=s[e];}d=pt2(t[e],s[0],s[1],s[2]);if(d<md){md=d;mp=t[e];}}}
    if(nx)md=0;}
   if(!nx&&md<1e8){ // distancia más fina: aristas por muestras
     V*o=malloc(sizeof(V)*4000);int n=samp(a,b->a,b->b,tolC,.0015f,o,2000);for(int q=0;q<n;q++)for(int r=0;r<nb;r++){float d=pt2(o[q],b->t[3*ib[r]],b->t[3*ib[r]+1],b->t[3*ib[r]+2]);if(d<md){md=d;mp=o[q];}}n=samp(b,a->a,a->b,tolC,.0015f,o,2000);for(int q=0;q<n;q++)for(int r=0;r<na;r++){float d=pt2(o[q],a->t[3*ia[r]],a->t[3*ia[r]+1],a->t[3*ia[r]+2]);if(d<md){md=d;mp=o[q];}}free(o);}
   float dep=0;V dp=mp;int cont=0;if(solid&&a->o!=b->o){if(nx){V*o=malloc(sizeof(V)*smax);for(int h=0;h<2;h++){P*u=h?b:a,*w=h?a:b;int n=samp(u,w->a,w->b,0,.0007f,o,smax);for(int q=0;q<n;q++){if(q%2&&n>smax*.9)continue;float d=dsurf(o[q],w);if(d<=dep+2e-5f)continue;if(fabs(wn(o[q],w))>.5){dep=d;dp=o[q];}}}free(o);if(dep==0)dp=K(A(xa,xb),.5f);}
     else {int q1=a->a.x>=b->a.x&&a->b.x<=b->b.x&&a->a.y>=b->a.y&&a->b.y<=b->b.y&&a->a.z>=b->a.z&&a->b.z<=b->b.z,q2=b->a.x>=a->a.x&&b->b.x<=a->b.x&&b->a.y>=a->a.y&&b->b.y<=a->b.y&&b->a.z>=a->a.z&&b->b.z<=a->b.z;if(q1&&fabs(wn(a->t[0],b))>.5)cont=1;else if(q2&&fabs(wn(b->t[0],a))>.5)cont=2;}}
   md=nx?0:sqrtf(md);
   if(nx||md<=tolC||cont){float ex=nx?L(S(xb,xa)):0;
#pragma omp critical
    printf("%d %d %d %.5f %.5f %.5f %.4f %.4f %.4f %d\n",i,j,nx,dep,ex,md,dp.x,dp.y,dp.z,cont);}
   free(ia);free(ib);free(ba);free(bbx);}
 return 0;}
