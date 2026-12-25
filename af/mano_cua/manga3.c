// manga.c: la manga de la bata, como tela que cuelga del antebrazo: puntos unidos por hilos que no se estiran, algo de rigidez al doblarse, peso y roce con el brazo.
// gcc -O3 -march=native -ffast-math -o manga manga.c -lm ; ./manga salida.bin
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#ifndef NA
#define NA 112
#define NL 224
#endif
#define N (NA*NL)
static float OND=.0022f;static float x[N][3],q[N][3],w[N];static int nc=0;typedef struct{int a,b;float l,k,kc;}Co;static Co *C;
static float ss(float a,float b,float t){t=(t-a)/(b-a);if(t<0)t=0;if(t>1)t=1;return t*t*(3-2*t);}
static float rnd(){return rand()/(float)RAND_MAX;}
// el brazo: elipse (medio ancho y medio grueso) según la distancia a la muñeca; hacia arriba (y) toca la tela
static void brazo(float z,float*a,float*b){float k=ss(.02f,.24f,z);*a=.0290f+.0165f*k;*b=.0262f+.0165f*k;}
static void con(int a,int b,float k,float kc,float ex){float l=0;for(int i=0;i<3;i++){float d=q[a][i]-q[b][i];l+=d*d;}C[nc++]=(Co){a,b,sqrtf(l)*ex,k,kc};}
int main(int c,char**v){int semilla=c>2?atoi(v[2]):5;if(c>10)OND=atof(v[10]);srand(semilla);C=malloc(sizeof(Co)*N*8);float L0=.043f,L1=.620f,sobra=c>5?atof(v[5]):1.10f,roce=c>6?atof(v[6]):.9f,pz=c>7?atof(v[7]):.12f,az_=c>8?atof(v[8]):.0016f;
 // la tela en reposo: un tubo algo cónico, más largo que el trozo de brazo que cubre
 #define I(i,j) ((j)*NA+((i)+NA)%NA)
 for(int j=0;j<NL;j++){float t=j/(float)(NL-1),s=t*(L1-L0)*sobra,R=(.216f+.124f*ss(0,.24f,s))/(2*M_PI);for(int i=0;i<NA;i++){float a=2*M_PI*i/NA;q[I(i,j)][0]=R*cosf(a);q[I(i,j)][1]=R*sinf(a);q[I(i,j)][2]=s;}}
 for(int j=0;j<NL;j++)for(int i=0;i<NA;i++){const float ignora=0;const int K1=NA>80?4:2,K2=NA>80?8:4;const float RI=c>9?atof(v[9]):.06f;float dob=j<(NA>80?9:5)?1.f:0.f; // el dobladillo, más rígido
  con(I(i,j),I(i+1,j),1,1,1);if(j<NL-1){con(I(i,j),I(i,j+1),1,1,1);con(I(i,j),I(i+1,j+1),.35f,.10f,1);con(I(i+1,j),I(i,j+1),.35f,.10f,1);}
  con(I(i,j),I(i+K1,j),0,dob>0?.40f:RI,1);if(j<NL-K1)con(I(i,j),I(i,j+K1),0,dob>0?.40f:RI,1);con(I(i,j),I(i+K2,j),0,dob>0?.25f:RI*.4f,1);if(j<NL-K2)con(I(i,j),I(i,j+K2),0,RI*.4f,1);}
 // sitio de partida: comprimida a lo largo, algo torcida y con un poco de azar
 float tor=c>3?atof(v[3]):.75f;for(int j=0;j<NL;j++){float t=j/(float)(NL-1);for(int i=0;i<NA;i++){int k=I(i,j);float R=hypotf(q[k][0],q[k][1]),a=2*M_PI*i/NA-tor*(1-t)*(1-t);x[k][0]=R*cosf(a);x[k][1]=R*sinf(a)-.010f;{const int NF=NA>80?10:5;float d=(L1-L0)*sobra/(NL-1),z0=L0+(NF-1)*d;x[k][2]=j<NF?L0+j*d:z0+(L1-z0)*(j-NF+1)/(float)(NL-NF);float u=0;static float F[7][4];static int ini=0;if(!ini){ini=1;for(int m=0;m<7;m++){F[m][0]=70+150*rnd();F[m][1]=1+(int)(2.99f*rnd());F[m][2]=6.283f*rnd();F[m][3]=.5f+.5f*rnd();if(rnd()<.5f)F[m][1]=-F[m][1];}}for(int m=0;m<7;m++)u+=F[m][3]*sinf(F[m][0]*x[k][2]+F[m][1]*a+F[m][2]);float e_=OND*ss(0,.03f,x[k][2]-z0)*ss(0,.03f,L1-x[k][2])*u;x[k][0]*=1+e_/R;x[k][1]*=1+e_/R;}for(int e=0;e<3;e++)x[k][e]+=(rnd()-.5f)*az_;w[k]=1;}}
 for(int i=0;i<NA;i++){w[I(i,NL-1)]=0;w[I(i,NL-2)]=0;}
 for(int k=0;k<N;k++)for(int e=0;e<3;e++)q[k][e]=x[k][e];
 const int NF=NA>80?10:5;float ZF[16];for(int j=0;j<NF;j++)ZF[j]=L0+j*(L1-L0)*sobra/(NL-1);
 float in=35*M_PI/180,g[3]={0,-9.8f*cosf(in),-9.8f*sinf(in)*pz},dt=1/240.f;int P=c>4?atoi(v[4]):2600;
 for(int n=0;n<P;n++){float am=n<P*.75f?.985f:.95f;
  for(int k=0;k<N;k++){if(!w[k])continue;for(int e=0;e<3;e++){float v_=(x[k][e]-q[k][e])*am;q[k][e]=x[k][e];x[k][e]+=v_+g[e]*dt*dt;}}
  for(int it=0;it<22;it++){int r=it&1;for(int m=0;m<nc;m++){Co*o=&C[r?nc-1-m:m];float*a=x[o->a],*b=x[o->b],wa=w[o->a],wb=w[o->b],W=wa+wb;if(!W)continue;float d[3]={b[0]-a[0],b[1]-a[1],b[2]-a[2]},l=sqrtf(d[0]*d[0]+d[1]*d[1]+d[2]*d[2])+1e-9f,k=l>o->l?o->k:o->kc,f=k*(l-o->l)/(l*W);for(int e=0;e<3;e++){a[e]+=wa*f*d[e];b[e]-=wb*f*d[e];}}
   // el brazo por dentro, con roce
   for(int k=0;k<N;k++){if(!w[k])continue;float A,B;brazo(x[k][2],&A,&B);A+=.0012f;B+=.0012f;float u=x[k][0]/A,h=x[k][1]/B,r=u*u+h*h;if(r<1){r=sqrtf(r)+1e-6f;float X=x[k][0]/r,Y=x[k][1]/r;x[k][0]=X;x[k][1]=Y;for(int e=0;e<3;e++)q[k][e]+=roce*(x[k][e]-q[k][e]);}
    if(k<NA*NF)x[k][2]=ZF[k/NA];}}
  // las capas no se atraviesan: puntos cercanos que no son vecinos se separan (rejilla)
  if(n%2==0){static int H[1<<16],nx[N];const float h=.0052f*112/NA;memset(H,-1,sizeof H);for(int k=0;k<N;k++){int a=(int)floorf(x[k][0]/h),b=(int)floorf(x[k][1]/h),c_=(int)floorf(x[k][2]/h);unsigned u=((a*73856093)^(b*19349663)^(c_*83492791))&65535;nx[k]=H[u];H[u]=k;}
   for(int k=0;k<N;k++){int a=(int)floorf(x[k][0]/h),b=(int)floorf(x[k][1]/h),c_=(int)floorf(x[k][2]/h),ik=k%NA,jk=k/NA;for(int da=-1;da<2;da++)for(int db=-1;db<2;db++)for(int dc=-1;dc<2;dc++){unsigned u=(((a+da)*73856093)^((b+db)*19349663)^((c_+dc)*83492791))&65535;for(int m=H[u];m>=0;m=nx[m]){if(m<=k)continue;int di=abs(m%NA-ik),dj=abs(m/NA-jk);if(di>NA/2)di=NA-di;if(di<3&&dj<3)continue;float d[3],l=0;for(int e=0;e<3;e++){d[e]=x[m][e]-x[k][e];l+=d[e]*d[e];}if(l<h*h*.72f&&l>1e-12f){l=sqrtf(l);float f=.5f*(h*.85f-l)/l*.5f;for(int e=0;e<3;e++){if(w[k])x[k][e]-=f*d[e];if(w[m])x[m][e]+=f*d[e];}}}}}}
 }
 FILE*f=fopen(v[1],"wb");fwrite(x,4,3*N,f);fclose(f);float mv=0;for(int k=0;k<N;k++)for(int e=0;e<3;e++)mv=fmaxf(mv,fabsf(x[k][e]-q[k][e]));printf("aún se mueve %.4f mm por paso\n",mv*1000);return 0;}
