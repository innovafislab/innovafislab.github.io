// agua N C sc sb tau bed e sh ks a b semilla T salida.f32 : ladrillo de agua con burbujas en racimos
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define SR 44100
static double sd=7;static double rn(){sd=fmod(sd*16807.,2147483647.);return sd/2147483647.;}
static double gs(){double s=0;for(int i=0;i<6;i++)s+=rn();return (s-3)*1.41421;}
static void burb(float*o,int L,int i0,double r,double a,double xi){double d=.13/r+.0072*pow(r,-1.5),w=2*M_PI*3.26/r/SR,s=xi*d/SR;int n=fmin(L-1,ceil(6.2/d*SR));double k=exp(-d/SR),q=exp(-1/(SR*fmin(.0012,.35/d))),cd=cos(w*s),sD=sin(w*s),e=a,f=a,x=1,y=0,cw=cos(w),sw=sin(w);int j=((i0%L)+L)%L;for(int i=0;i<n;i++){o[j]+=(e-f)*y;double u=x*cw-y*sw;y=x*sw+y*cw;x=u;double v=cw*cd-sw*sD;sw=cw*sD+sw*cd;cw=v;e*=k;f*=q;if(++j==L)j=0;}}
static double rad(double a,double b){double h=.001,k=pow(h,1.8),m=fmin(b,h),n1=a<h?2*(pow(a,-.5)-pow(m,-.5)):0,c=fmax(a,h),n2=b>h?k*(pow(c,-2.3)-pow(b,-2.3))/2.3:0,u=rn()*(n1+n2);return u<n1?pow(pow(a,-.5)-u/2,-2):pow(pow(c,-2.3)-2.3*(u-n1)/k,-1/2.3);}
int main(int c,char**v){double N=atof(v[1]),C=atof(v[2]),sc=atof(v[3]),sb=atof(v[4]),tau=atof(v[5])*1e-3,bed=atof(v[6]),e=atof(v[7]),sh=atof(v[8]),ks=atof(v[9]),a=atof(v[10])*1e-3,b=atof(v[11])*1e-3;sd=atof(v[12]);double T=atof(v[13]);double hb=atof(v[15]),hf=atof(v[16]),hg=atof(v[17]);int L=T*SR;float*o=calloc(L,4);
 int nb=N*T*bed;for(int i=0;i<nb;i++){double r=rad(a,b);burb(o,L,rn()*L,r,pow(r/.001,e)*exp(sb*gs()),r>.0012&&rn()<.25?.05+rn()*.2:.015);}
 int nc=C*T;double per=N*(1-bed)/C;for(int i=0;i<nc;i++){int t=rn()*L;double A=exp(sc*gs()),z=exp(sh*gs()),ta=tau*(.4+1.6*rn());int m=per*(.3+1.4*rn())*pow(A,.3)+rn();for(int k=0;k<m;k++){double r=fmin(b,fmax(a*.8,rad(a,b)*z)),u=-log(1-rn()*.995);burb(o,L,t+u*ta*SR,r,A*pow(r/.001,e)*exp(sb*gs()),r>.0012&&rn()<.25?.05+rn()*.2:.015);}
  if(ks>0){double l=0,h=0,ts=.0012+.004*rn();int n=ts*7*SR,j=t;for(int q=0;q<n;q++){double w=rn()*2-1;l+=.75*(w-l);h+=.25*(l-h);o[j]+=ks*A*(l-h)*exp(-q/(ts*SR))*(1-exp(-q/20.));if(++j==L)j=0;}}}
 double m2=0;for(int i=0;i<L;i++)m2+=o[i]*(double)o[i];m2=sqrt(m2/L);
 // lecho de ruido: paso alto en hf/2 y paso bajo en hf*2, con vaivén lento de profundidad hg
 if(hb>0){float*n=calloc(L,4);double l=0,h=0,h2=0,a1=1-exp(-2*M_PI*fmin(hf*2,18000)/SR),a2=1-exp(-2*M_PI*hf*.5/SR),e2=0,mv=0;for(int i=0;i<L;i++){double w=rn()*2-1;l+=a1*(w-l);h+=a2*(l-h);if(i%64==0)mv+=.012*(rn()*2-1)*3-.02*mv;n[i]=(l-h)*exp(hg*mv*6);e2+=n[i]*(double)n[i];}e2=sqrt(e2/L);for(int i=0;i<L;i++)o[i]+=n[i]*hb*m2/e2;}
 FILE*f=fopen(v[14],"wb");fwrite(o,4,L,f);fclose(f);return 0;}
