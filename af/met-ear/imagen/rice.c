// Codifica n enteros de 16 bits (malla de ancho w): diferencia con la predicción por los vecinos y códigos de Rice en bloques de 32. La inversa es desdobla(), en tierra.js. gcc -O3 -shared -fPIC -o rice.so rice.c
#include <stdint.h>
int rice(const int16_t*o,int n,int w,uint8_t*B){uint64_t q=0;int b=0,p=0;uint32_t v[32];
#define PON(x,l) do{q|=(uint64_t)(x)<<b;b+=(l);while(b>=8){B[p++]=q&255;q>>=8;b-=8;}}while(0)
 for(int i=0;i<n;i+=32){int m=n-i<32?n-i:32,any=0;for(int j=0;j<m;j++){int t=i+j,x=t%w,e=x?o[t-1]:0,f=t>=w?o[t-w]:0,g=(x&&t>=w)?o[t-1-w]:0,lo=e<f?e:f,hi=e<f?f:e,d=o[t]-(g>=hi?lo:g<=lo?hi:e+f-g);v[j]=d>=0?2*d:-2*d-1;any|=v[j];}
  if(!any){PON(15,4);continue;}
  int k=0;long best=-1;for(int c=0;c<13;c++){long s=0;for(int j=0;j<m;j++)s+=(v[j]>>c)+1+c;if(best<0||s<best){best=s;k=c;}}
  PON(k,4);for(int j=0;j<m;j++){uint32_t z=v[j]>>k;while(z>=32){PON(0,32);z-=32;}PON(1ull<<z,z+1);if(k)PON(v[j]&((1u<<k)-1),k);}}
 if(b)B[p++]=q&255;B[p++]=1;B[p++]=1;return p;}
