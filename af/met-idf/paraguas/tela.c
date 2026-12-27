// tela.c: la tela de un paraguas cerrado. Ocho paños doblados y enrollados en hélice; cada uno, una lámina delgada (Föppl-von Kármán) a la que le sobra tela y que solo puede abombarse hacia fuera. Con la cinta que lo cierra. Escribe el mapa de radios, r(ángulo, altura)
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#include <omp.h>
#define NS 400
#define NY 1200
#define LY 480.0f
typedef float F;typedef double D;
static F u[NY][NS],v[NY][NS],w[NY][NS],U[NY][NS],V[NY][NS],W[NY][NS],fu[NY][NS],fv[NY][NS],fw[NY][NS];
static F exx[NY][NS],eyy[NY][NS],exy[NY][NS],Exx[NY][NS],Eyy[NY][NS],Exy[NY][NS],lap[NY][NS],hold[NY][NS];
static unsigned char cx[NY][NS],cy[NY][NS];
static short id[NY][NS];static F ph[NY][NS],Rv[NY];
static unsigned long long sd=88172645463325252ULL;static D rnd(){sd^=sd<<13;sd^=sd>>7;sd^=sd<<17;return (sd>>11)/9007199254740992.0;}
static D gau(){D a=rnd()+1e-12,b=rnd();return sqrt(-2*log(a))*cos(6.283185307*b);}
static D sst(D a,D b,D x){x=(x-a)/(b-a);if(x<0)x=0;if(x>1)x=1;return x*x*(3-2*x);}
static D sq(D x){return x*x;}
static void ruido(F (*o)[NS],D ls,D ly){int n=(int)fmax(4,LY/ly+3),m=(int)fmax(4,140/ls);D *g=malloc(sizeof(D)*n*m);for(int i=0;i<n*m;i++)g[i]=gau();D s2=0,s1=0;
 for(int j=0;j<NY;j++)for(int i=0;i<NS;i++){D y=j*(LY/NY)/ly,x=(D)i/NS*m;int a=(int)y,b=(int)x;D p=y-a,q=x-b;p=p*p*p*(p*(p*6-15)+10);q=q*q*q*(q*(q*6-15)+10);D z=(g[a*m+b%m]*(1-q)+g[a*m+(b+1)%m]*q)*(1-p)+(g[(a+1)*m+b%m]*(1-q)+g[(a+1)*m+(b+1)%m]*q)*p;o[j][i]=z;s1+=z;s2+=z*z;}
 s1/=NY*NS;s2=sqrt(s2/(NY*NS)-s1*s1);for(int j=0;j<NY;j++)for(int i=0;i<NS;i++)o[j][i]=(o[j][i]-s1)/s2;free(g);}
static D inter(const D *P,int n,D y){if(y<=P[0])return P[1];for(int i=0;i<n-1;i++){D a=P[2*i],b=P[2*i+2];if(y<=b){D t=(y-a)/(b-a),p0=i?P[2*i-1]:P[2*i+1],p1=P[2*i+1],p2=P[2*i+3],p3=i<n-2?P[2*i+5]:p2;D a0=i?P[2*i-2]:a-(b-a),b1=i<n-2?P[2*i+4]:b+(b-a),m1=(p2-p0)/(b-a0)*(b-a),m2=(p3-p1)/(b1-a)*(b-a);if(!i)m1=p2-p1;if(i==n-2)m2=p2-p1;D t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*p1+(t3-2*t2+t)*m1+(-2*t3+3*t2)*p2+(t3-t2)*m2;}}return P[2*n-1];}
static F dent[NY][NS]; // abolladuras suaves de conjunto
static const D TL=.80,YS=99; // grueso de una capa con su aire; altura de la cinta (mm)
static struct{D e0,o[3],a[3],h,h1,YH,PH,ex,q[3];}K[8];
static D yhem(int k,D f){D z=1-f/K[k].PH;if(z<=0)return -9;D m=z*(1-z)*4;return K[k].YH*pow(z,K[k].ex)+m*(1.7*sin(f*1.9+K[k].q[0])+.9*sin(f*4.3+K[k].q[1]))+.35*sin(f*11+K[k].q[2]);}
static D edge(int k,D y){D z=.0095*K[k].a[0]*sin(y/62+K[k].o[0])+.0065*K[k].a[1]*sin(y/29+K[k].o[1])+.0022*K[k].a[2]*sin(y/11.5+K[k].o[2]);return K[k].e0+z*(1-.6*exp(-sq((y-YS)/14)));}
static const D P[]={0,20.2,48,20.2,72,20.6,120,22.8,165,24.0,230,23.6,300,21.4,370,17.2,430,12.6,465,9.4,480,8.2};
static D Rfr(D y){return inter(P,11,y);}
static D Rap(D y){return Rfr(y)*(1-.135*exp(-sq((y-YS)/11.5))-.040*exp(-sq((y-YS)/30)));} // con la cinta apretando
typedef struct{D r,f,ae,an,g;int k;}Q;
static Q base(D s,D y){Q q;s-=floor(s);D R=Rap(y),ci=6.283185307*R;int k=0;D af=9;for(int i=0;i<8;i++){D d=s-edge(i,y);d-=floor(d);if(d<af){af=d;k=i;}}
 int n=0,m=k;D f=0;for(;n<20;n++){m=((k-n)%8+8)%8;D d=s-edge(m,y);d-=floor(d);D tu=n/8+(m>k&&n%8?0:0);f=(d+tu)*6.283185307;if(n%8==0&&n)f=(af+n/8)*6.283185307;if(y>yhem(m,f))break;}
 q.k=m;q.f=f;D r=R-TL*f/.785398-4.2*sst(26,0,y);int k2=(k+1)%8;D dn=edge(k2,y)-s;dn-=floor(dn);q.an=dn*ci;q.ae=f/6.283185307*ci;q.g=99;D l=0,pin=exp(-sq((y-YS)/11));
 if(f<.9&&y>K[m].YH-3){D H=K[m].h*(.74+.26*sin(y/47+K[m].h1)+.15*sin(y/19+2*K[m].h1))*sst(480,395,y)*(1-.60*pin)*sst(K[m].YH-2,K[m].YH+12,y)+.30,t=q.ae/1.25,c=t<1?sqrt(fmax(0,1-(1-t)*(1-t))):1;l=H*c*(.26+.74*exp(-fmax(0,q.ae-1.2)/6.0));}
 if(y<78){D g=y-yhem(m,f);q.g=g;if(g<30){D t=g/.60,c=t<1?sqrt(fmax(0,1-(1-t)*(1-t))):1,h=.30*c*(1-sst(4.2,5.0,g))+.12*c;l=fmax(l,h);}}
 q.r=r+l;return q;}
static D lee(F (*o)[NS],D s,D y){s-=floor(s);D a=s*NS,b=fmin(fmax(y*(NY/LY),0),NY-1.001);int i=(int)a,j=(int)b,i1=(i+1)%NS;a-=i;b-=j;i%=NS;return (o[j][i]*(1-a)+o[j][i1]*a)*(1-b)+(o[j+1][i]*(1-a)+o[j+1][i1]*a)*b;}
// w en un punto, solo con los nodos de su misma capa
static D leew(D s,D y,int k,D f){s-=floor(s);D a=s*NS,b=fmin(fmax(y*(NY/LY),0),NY-1.001);int i=(int)a,j=(int)b;a-=i;b-=j;D S=0,T=0;for(int p=0;p<2;p++)for(int q=0;q<2;q++){int I=(i+q)%NS,J=j+p;if(id[J][I]!=k||fabs(ph[J][I]-f)>.4)continue;D c=(q?a:1-a)*(p?b:1-b)+1e-6;S+=c*w[J][I];T+=c;}
 if(T>0)return S/T;D m=1e9,z=0;for(int J=j-1;J<=j+2;J++)for(int q=-1;q<=2;q++){int I=((i+q)%NS+NS)%NS;if(J<0||J>=NY||id[J][I]!=k)continue;D d=sq(q-a)+sq(J-j-b);if(d<m){m=d;z=w[J][I];}}return z;}
static D giro(D y){return -(2.35*(y/480)+.16*sin(y/95));} // lo que gira la hélice (rad)
int main(int c,char**a){int IT=c>1?atoi(a[1]):6000;const F dy=LY/NY;omp_set_num_threads(2);
 static F n1[NY][NS],n2[NY][NS],n3[NY][NS],n4[NY][NS],n5[NY][NS];
 for(int k=0;k<8;k++){K[k].e0=(k+.30*(rnd()-.5)*2)/8;for(int q=0;q<3;q++){K[k].o[q]=rnd()*6.283;K[k].a[q]=.5+rnd();K[k].q[q]=rnd()*6.283;}K[k].h=1.5+1.7*rnd();K[k].h1=rnd()*6.283;K[k].YH=50+16*(rnd()-.35);K[k].PH=6.4+2.6*(rnd()-.5);K[k].ex=1.25+.4*rnd();}
 for(int j=0;j<NY;j++){Rv[j]=Rap(j*dy);for(int i=0;i<NS;i++){Q q=base((D)i/NS,j*dy);id[j][i]=q.k;ph[j][i]=q.f;hold[j][i]=(F)(.05*exp(-sq(q.an/2.4))*(q.f<.9));}}
 for(int j=0;j<NY;j++)for(int i=0;i<NS;i++){int i1=(i+1)%NS;cx[j][i]=id[j][i]==id[j][i1]&&fabs(ph[j][i]-ph[j][i1])<.3;cy[j][i]=j<NY-1&&id[j][i]==id[j+1][i]&&fabs(ph[j][i]-ph[j+1][i])<.3;}
 ruido(n1,13,30);ruido(n2,16,15);ruido(n3,12,22);ruido(n4,24,46);ruido(n5,30,38);
 for(int j=0;j<NY;j++){D y=j*dy;for(int i=0;i<NS;i++)dent[j][i]=(F)(.50*n5[j][i]*sst(470,360,y)*(.35+.65*sst(20,70,y)));}
 for(int j=0;j<NY;j++){D y=j*dy,pin=exp(-sq((y-YS)/15)),pi2=exp(-sq((y-YS)/36)),cu=sst(36,2,y),fi=sst(330,470,y),al=sst(82,58,y);for(int i=0;i<NS;i++){D b=.55+.45*tanh(n4[j][i]);
   Exx[j][i]=(F)(.120*pin+.040*pi2+.080*cu+.035*fi+.026*b*fmax(0,n1[j][i]+.25));
   Eyy[j][i]=(F)((.005+.030*b*fmax(0,n2[j][i]+.15)+.012*pi2)*(1-.6*al));
   Exy[j][i]=(F)(-.014-.016*n3[j][i]*b-.020*pi2);}}
 for(int j=0;j<NY;j++)for(int i=0;i<NS;i++)w[j][i]=(F)(.12+.05*n2[j][i]+.02*gau());
 const F B=.014f,KC=.9f,KP=.0024f,KF=.016f,iy=1/dy;static F au[NY],av[NY],aw[NY];for(int j=0;j<NY;j++){F ix=NS/(6.2831853f*Rv[j]);au[j]=.9f/(4*ix*ix+2*iy*iy);av[j]=.9f/(4*iy*iy+2*ix*ix);F q=4*ix*ix+4*iy*iy;aw[j]=.9f/(B*q*q+KC+.25f*q);}D t0=omp_get_wtime();
 for(int it=0;it<IT;it++){F mu=it<IT*.8?.992f:.96f;
  #pragma omp parallel
  {
  #pragma omp for schedule(static)
  for(int j=0;j<NY;j++){F ix=NS/(6.2831853f*Rv[j]);int j1=j<NY-1?j+1:j,j0=j?j-1:j;for(int i=0;i<NS;i++){int i1=i+1<NS?i+1:0,i0=i?i-1:NS-1;F wx=(w[j][i1]-w[j][i])*ix;exx[j][i]=cx[j][i]?(u[j][i1]-u[j][i])*ix+.5f*wx*wx-Exx[j][i]:0;
    F wy=(w[j1][i]-w[j][i])*iy;eyy[j][i]=cy[j][i]?(v[j1][i]-v[j][i])*iy+.5f*wy*wy-Eyy[j][i]:0;
    exy[j][i]=(cx[j][i]&&cy[j][i]&&cx[j1][i]&&cy[j][i1])?.5f*(.5f*(u[j1][i]-u[j][i]+u[j1][i1]-u[j][i1])*iy+.5f*(v[j][i1]-v[j][i]+v[j1][i1]-v[j1][i])*ix+.25f*(w[j][i1]-w[j][i]+w[j1][i1]-w[j1][i])*ix*(w[j1][i]-w[j][i]+w[j1][i1]-w[j][i1])*iy)-Exy[j][i]:0;
    F l=0;if(cx[j][i]&&cx[j][i0])l+=(w[j][i1]-2*w[j][i]+w[j][i0])*ix*ix;if(cy[j][i]&&j&&cy[j0][i])l+=(w[j1][i]-2*w[j][i]+w[j0][i])*iy*iy;lap[j][i]=l;}}
  #pragma omp for schedule(static)
  for(int j=0;j<NY;j++){F ix=NS/(6.2831853f*Rv[j]);int j1=j<NY-1?j+1:j,j0=j?j-1:j;for(int i=0;i<NS;i++){int i1=i+1<NS?i+1:0,i0=i?i-1:NS-1;
    F Fu=0,Fv=0,Fw=0;F a=exx[j][i],b=exx[j][i0];Fu+=(a-b)*ix;Fw+=(a*(w[j][i1]-w[j][i])-b*(w[j][i]-w[j][i0]))*ix*ix;
    a=eyy[j][i];b=j?eyy[j0][i]:0;Fv+=(a-b)*iy;Fw+=(a*(w[j1][i]-w[j][i])-b*(w[j][i]-w[j0][i]))*iy*iy;
    F q0=exy[j][i],q1=exy[j][i0],q2=j?exy[j0][i]:0,q3=j?exy[j0][i0]:0;
    Fu+=.5f*iy*(q0+q1-q2-q3);Fv+=.5f*ix*(q0-q1+q2-q3);
    #define G1(J,I) ((w[J][(I)+1<NS?(I)+1:0]-w[J][I]+w[(J)+1<NY?(J)+1:J][(I)+1<NS?(I)+1:0]-w[(J)+1<NY?(J)+1:J][I]))
    #define G2(J,I) ((w[(J)+1<NY?(J)+1:J][I]-w[J][I]+w[(J)+1<NY?(J)+1:J][(I)+1<NS?(I)+1:0]-w[J][(I)+1<NS?(I)+1:0]))
    F k=.25f*ix*iy;Fw+=k*(q0*(G1(j,i)+G2(j,i))+q1*(-G2(j,i0)+G1(j,i0)));if(j)Fw+=k*(q2*(G2(j0,i)-G1(j0,i))-q3*(G1(j0,i0)+G2(j0,i0)));
    F l=0;l+=(cx[j][i]&&cx[j][i0]?-2*lap[j][i]:0)*ix*ix;if(cx[j][i])l+=lap[j][i1]*ix*ix*(cx[j][i1]?1:0);if(cx[j][i0])l+=lap[j][i0]*ix*ix*(cx[j][i0?i0-1:NS-1]?1:0);
    l+=(j&&cy[j][i]&&cy[j0][i]?-2*lap[j][i]:0)*iy*iy;if(cy[j][i]&&j<NY-1)l+=lap[j1][i]*iy*iy*(cy[j1][i]?1:0);if(j&&cy[j0][i])l+=lap[j0][i]*iy*iy*(j>1&&cy[j-2][i]?1:0);
    Fw-=B*l;F z=w[j][i];if(z<0)Fw-=KC*z;Fw-=(KP+hold[j][i])*z;{F kf=KF+(cx[j][i]&&cx[j][i0]?0:.20f);Fu-=kf*u[j][i];Fv-=kf*v[j][i];}
    fu[j][i]=Fu;fv[j][i]=Fv;fw[j][i]=Fw;}}
  #pragma omp for schedule(static)
  for(int j=0;j<NY;j++)for(int i=0;i<NS;i++){U[j][i]=mu*(U[j][i]+au[j]*fu[j][i]);V[j][i]=mu*(V[j][i]+av[j]*fv[j][i]);W[j][i]=mu*(W[j][i]+aw[j]*fw[j][i]);F m=.12f;if(W[j][i]>m)W[j][i]=m;if(W[j][i]<-m)W[j][i]=-m;u[j][i]+=U[j][i];v[j][i]+=V[j][i];w[j][i]+=W[j][i];}
  }
  if(it%2000==1999){D m=0,s=0;for(int j=0;j<NY;j++)for(int i=0;i<NS;i++){m=fmax(m,w[j][i]);s+=w[j][i];}printf("%d  max w %.3f  med %.3f  %.0f s\n",it+1,m,s/(NS*NY),omp_get_wtime()-t0);fflush(stdout);if(!(m<50)){printf("se va\n");return 1;}}
 }
 // ----- mapa final: MT ángulos (0: de cara a la pared) × MY alturas, cada punto con SS × SS muestras
 enum{MT=2048,MY=4096};static F r[MY][MT],mk[MY][MT];
 #pragma omp parallel for schedule(dynamic,16)
 for(int j=0;j<MY;j++){D y=(j+.5)*LY/MY;for(int i=0;i<MT;i++){D s=(i+.5)/MT-giro(y)/6.283185307;Q q=base(s,y);r[j][i]=(F)(q.r+leew(s,y,q.k,q.f)+lee(dent,s,y));mk[j][i]=(F)(q.g<30&&y<78?q.g:q.ae<30&&q.f<.9?100+q.ae:200);}}
 {FILE*g=fopen("bordes.bin","wb");for(int k=0;k<8;k++)for(int j=0;j<=960;j++){D y=j*.5,e=edge(k,y)+giro(y)/6.283185307;fwrite(&e,8,1,g);}fclose(g);}
 FILE*f=fopen("mapa.bin","wb");int h[2]={MT,MY};fwrite(h,4,2,f);fwrite(r,4,(size_t)MT*MY,f);fwrite(mk,4,(size_t)MT*MY,f);fclose(f);return 0;}
