// mapas.c: a partir de mapa.bin (radios), pone la cinta y calcula, para la textura, las pendientes, la luz que llega a cada punto (oclusión) y el tono. Salida: mapas.bin
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#include <omp.h>
typedef float F;typedef double D;
enum{MT=2048,MY=4096,AT=1024,AY=2048};static const D LY=480,PI2=6.283185307179586;
static F r[MY][MT],mk[MY][MT],st[MY][MT],h2[MY][MT],a2[AY][AT],ao[AY][AT],ra[AY][AT],na[AY][AT][3],to[MY][MT];
static D sst(D a,D b,D x){x=(x-a)/(b-a);if(x<0)x=0;if(x>1)x=1;return x*x*(3-2*x);}
static unsigned rs(unsigned *s){*s^=*s<<13;*s^=*s>>17;*s^=*s<<5;return *s;}
static D rf(unsigned*s){return (rs(s)>>8)/16777216.0;}
static F V[64][256];static D ru(D x,D y){int i=(int)floor(x),j=(int)floor(y);D a=x-i,b=y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);
 #define VV(I,J) V[(J)&63][(I)&255]
 return (VV(i,j)*(1-a)+VV(i+1,j)*a)*(1-b)+(VV(i,j+1)*(1-a)+VV(i+1,j+1)*a)*b;}
int main(int c,char**av){omp_set_num_threads(2);FILE*f=fopen("mapa.bin","rb");int h[2];if(fread(h,4,2,f)!=2)return 1;if(fread(r,4,(size_t)MT*MY,f)!=(size_t)MT*MY)return 1;if(fread(mk,4,(size_t)MT*MY,f)!=(size_t)MT*MY)return 1;fclose(f);
 unsigned sd=20261227;for(int j=0;j<64;j++)for(int i=0;i<256;i++)V[j][i]=(F)rf(&sd);
 const D dy=LY/MY,TIP=(c>1?atof(av[1]):3.45),HW=8.6,R0=21; // TIP: ángulo del extremo de la cinta (rad; π, de frente)
 // la cinta: tensa, va por los puntos más salientes de la sección
 int j0=(int)((99-22)/dy),j1=(int)((99+22)/dy);
 #pragma omp parallel for schedule(dynamic,8)
 for(int j=j0;j<=j1;j++){static __thread D X[MT/4+1],Z[MT/4+1],T[MT/4+1];const int n=MT/4;int H[MT/4*2+4],m=0;for(int i=0;i<n;i++){D t=(i*4+2)*PI2/MT,q=0;for(int k=0;k<4;k++)q=fmax(q,r[j][i*4+k]);X[i]=q*cos(t);Z[i]=q*sin(t);T[i]=t;}
  // envolvente convexa, desde el punto más alejado
  int s=0;for(int i=1;i<n;i++)if(X[i]>X[s])s=i;for(int i=0;i<=n;i++){int p=(s+i)%n;while(m>=2){D ax=X[H[m-1]]-X[H[m-2]],az=Z[H[m-1]]-Z[H[m-2]],bx=X[p]-X[H[m-1]],bz=Z[p]-Z[H[m-1]];if(ax*bz-az*bx<=0)m--;else break;}H[m++]=p;}
  for(int i=0;i<MT;i++){D t=(i+.5)*PI2/MT;// corte del rayo con el lado que toca
   for(int k=0;k<m-1;k++){D ta=T[H[k]],tb=T[H[k+1]],d=t-ta,e=tb-ta;d-=PI2*floor(d/PI2);e-=PI2*floor(e/PI2);if(e==0)e=PI2;if(d<=e){D x0=X[H[k]],z0=Z[H[k]],x1=X[H[k+1]],z1=Z[H[k+1]],cx=cos(t),cz=sin(t),dx=x1-x0,dz=z1-z0,de=dx*cz-dz*cx;h2[j][i]=(F)(fabs(de)<1e-9?sqrt(x0*x0+z0*z0):(dx*z0-dz*x0)/-(-de));break;}}}}
 // el signo de la fórmula, por si acaso: nunca por debajo de la tela
 for(int j=j0;j<=j1;j++)for(int i=0;i<MT;i++){h2[j][i]=fabsf(h2[j][i]);if(h2[j][i]<r[j][i])h2[j][i]=r[j][i];if(h2[j][i]>r[j][i]+9)h2[j][i]=r[j][i];}
 #pragma omp parallel for schedule(static)
 for(int i=0;i<MT;i++){D t=(i+.5)*PI2/MT,ys=99+1.9*sin(t+.6)+.6*sin(2*t+1);for(int j=j0+20;j<=j1-20;j++){D y=(j+.5)*dy,d=y-ys;if(fabs(d)>HW+1)continue;
   D S=0,W=0;for(int k=-52;k<=52;k++){int J=j+k;D yy=(J+.5)*dy-ys;if(fabs(yy)>HW-1||J<j0||J>j1)continue;D g=exp(-k*k/900.);S+=g*h2[J][i];W+=g;}D b=W>0?S/W:h2[j][i];b=fmax(b,h2[j][i]-.10);
   D l=t*R0,e=HW-fabs(d),q=0;int si=0;D gr=.52;
   D lt=(TIP-t);lt-=PI2*floor(lt/PI2);lt*=R0; // distancia al extremo
   D hw=lt<9?HW*sqrt(fmax(0,1-(1-lt/9)*(1-lt/9))):HW,e2=lt<34?hw-fabs(d):-1;
   if(e>0){D k=e/.45;q=gr*(k<1?sqrt(1-(1-k)*(1-k)):1);si=1;}
   D e3=e;if(e2>0){D k=e2/.45;q=gr+(gr+1.5*exp(-lt/4.2)+.25*exp(-pow((lt-19)/7,2)))*(k<1?sqrt(1-(1-k)*(1-k)):1);e3=e2;si=2;}
   if(!si)continue;
   // costura
   D z=e3-2.0,u=l/2.7,p=u-floor(u);q+=-.07*exp(-pow(z/.34,2));if(p<.70)q+=.13*exp(-pow(z/.20,2))*sin(p/.70*3.14159);else q-=.10*exp(-pow(z/.30,2));
   // arrugas de la propia cinta y el tirón del botón
   q+=.20*(ru(l/2.6,d/11+7)-.5)+.12*(ru(l/1.1+30,d/6+3)-.5);{D x=lt-11;if(e2>0)q-=.38*exp(-(x*x+d*d)/36);}
   st[j][i]=(F)(b+q);if(st[j][i]<r[j][i]+.15)st[j][i]=r[j][i]+.15f;to[j][i]=(F)(p<.70?.10*exp(-pow(z/.22,2)):0);}}
 for(int j=0;j<MY;j++)for(int i=0;i<MT;i++)if(st[j][i]>0){r[j][i]=st[j][i];mk[j][i]=300;}
 // el tono: los dobleces y los bordes, algo gastados; alguna pelusa
 #pragma omp parallel for schedule(static)
 for(int j=0;j<MY;j++)for(int i=0;i<MT;i++){D y=(j+.5)*dy,l=(i+.5)*138./MT,m=mk[j][i],t=to[j][i];D g=ru(l/7,y/9),g2=ru(l/1.3+40,y/1.7),g3=ru(l/17+9,y/26);
  if(m>=100&&m<130){D e=m-100;t+=.34*exp(-e/.8)*sst(.25,.80,g+.25*g2);}else if(m<30){t+=.22*exp(-m/.6)*sst(.2,.8,g+.25*g2);D z=m-4.3,u=l/2.4,p=u-floor(u);if(p<.66)t+=.13*exp(-pow(z/.24,2));}
  t+=.16*(g3-.5)+.10*(g-.5)+.10*(g2-.5);to[j][i]=(F)t;}
 {unsigned s=77;for(int k=0;k<46;k++){D x=rf(&s)*MT,y=(20+rf(&s)*330)/dy,a=rf(&s)*PI2,b=(rf(&s)-.5)*.10,L=(2+7*rf(&s)*rf(&s)),v=.20+.45*rf(&s);for(D l=0;l<L;l+=.05){a+=b*.6;x+=cos(a)*.05*MT/138;y+=sin(a)*.05/dy;for(int p=-3;p<=3;p++)for(int q=-3;q<=3;q++){int I=((int)floor(x)+p+MT)%MT,J=(int)floor(y)+q;if(J<0||J>=MY)continue;D dx=((int)floor(x)+p+.5-x)*138/MT,dz=((int)floor(y)+q+.5-y)*dy,w=v*exp(-(dx*dx+dz*dz)/.010);if(to[J][I]<w)to[J][I]=(F)w;}}}}
 // oclusión
 for(int j=0;j<AY;j++)for(int i=0;i<AT;i++)ra[j][i]=(r[2*j][2*i]+r[2*j][2*i+1]+r[2*j+1][2*i]+r[2*j+1][2*i+1])/4;
 const D da=PI2/AT,ya=LY/AY;
 #pragma omp parallel for schedule(dynamic,16)
 for(int j=0;j<AY;j++){unsigned s=9973*(j+1);for(int i=0;i<AT;i++){D t=(i+.5)*da,R=ra[j][i],A=(ra[j][(i+1)%AT]-ra[j][(i+AT-1)%AT])/(2*da)/R,B=(ra[j<AY-1?j+1:j][i]-ra[j?j-1:j][i])/(2*ya);A=fmin(fmax(A,-3),3);B=fmin(fmax(B,-2),2);D sn=sin(t),cs=cos(t),n[3]={sn-A*cs,B,cs+A*sn},l=1/sqrt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]);for(int k=0;k<3;k++)n[k]*=l;
   D p[3]={(R+.04)*sn+n[0]*.12,-(j+.5)*ya+n[1]*.12,(R+.04)*cs+n[2]*.12},e[3],g[3];D ax=fabs(n[1])<.9?0:1;e[0]=n[1]*0-n[2]*(1-ax);e[1]=n[2]*ax;e[2]=n[0]*(1-ax)-n[1]*ax;D le=1/sqrt(e[0]*e[0]+e[1]*e[1]+e[2]*e[2]+1e-12);for(int k=0;k<3;k++)e[k]*=le;g[0]=n[1]*e[2]-n[2]*e[1];g[1]=n[2]*e[0]-n[0]*e[2];g[2]=n[0]*e[1]-n[1]*e[0];
   int hit=0;const int N=64;D o1=rf(&s),o2=rf(&s);for(int k=0;k<N;k++){D q=(k+o1)/N,w=PI2*(k*.61803398875+o2),x=sqrt(q),z=sqrt(1-q),cw=cos(w)*x,sw=sin(w)*x,d[3];for(int m=0;m<3;m++)d[m]=e[m]*cw+g[m]*sw+n[m]*z;D T=.22;int o=0;for(int m=0;m<16;m++){D X=p[0]+d[0]*T,Y=p[1]+d[1]*T,Z=p[2]+d[2]*T,ro=sqrt(X*X+Z*Z);if(ro>28)break;D y=-Y/ya;if(y<0||y>=AY)break;D an=atan2(X,Z);if(an<0)an+=PI2;int I=(int)(an/da);if(I>=AT)I=AT-1;if(ro<ra[(int)y][I]-.03){o=1;break;}T*=1.36;}hit+=o;}
   ao[j][i]=1-(F)hit/N;}}
 f=fopen("mapas.bin","wb");int hh[4]={MT,MY,AT,AY};fwrite(hh,4,4,f);fwrite(r,4,(size_t)MT*MY,f);fwrite(to,4,(size_t)MT*MY,f);fwrite(mk,4,(size_t)MT*MY,f);fwrite(ao,4,(size_t)AT*AY,f);fclose(f);return 0;}
