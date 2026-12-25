// ras.c: pinta triángulos en el plano de la imagen, interpolando k canales. gcc -O3 -march=native -shared -fPIC -o ras.so ras.c -lm
#include <math.h>
#include <string.h>
void ras(int nt,const float*uv,const float*at,int k,int W,int H,float*out,unsigned char*m,int*id){
 for(int t=0;t<nt;t++){const float*u=uv+6*t;const float*a=at+3*k*t;float x0=u[0],y0=u[1],x1=u[2],y1=u[3],x2=u[4],y2=u[5];float D=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(fabsf(D)<1e-9f)continue;
  int ax=(int)floorf(fminf(x0,fminf(x1,x2))-.5f),bx=(int)ceilf(fmaxf(x0,fmaxf(x1,x2))+.5f),ay=(int)floorf(fminf(y0,fminf(y1,y2))-.5f),by=(int)ceilf(fmaxf(y0,fmaxf(y1,y2))+.5f);if(ax<0)ax=0;if(ay<0)ay=0;if(bx>W-1)bx=W-1;if(by>H-1)by=H-1;
  for(int y=ay;y<=by;y++)for(int x=ax;x<=bx;x++){float px=x+.5f,py=y+.5f;float b=((px-x0)*(y2-y0)-(x2-x0)*(py-y0))/D,c=((x1-x0)*(py-y0)-(px-x0)*(y1-y0))/D,q=1-b-c;const float e=-1e-4f;if(q<e||b<e||c<e)continue;int i=y*W+x;m[i]=1;if(id)id[i]=t;for(int j=0;j<k;j++)out[i*k+j]=q*a[j]+b*a[k+j]+c*a[2*k+j];}}}
