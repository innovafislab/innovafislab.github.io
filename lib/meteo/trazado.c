/* Respaldo 3D para los equipos sin WebGL. Se usan las mismas mallas,
 * transformaciones, materiales y texturas de los instrumentos.
 * El sitio sirve el binario terminado. Para regenerarlo desde esta carpeta:
 * clang --target=wasm32 -std=c11 -O3 -ffast-math -mbulk-memory -nostdlib \
 *   -Wl,--no-entry -Wl,--export-memory -Wl,--export=__heap_base -Wl,--strip-all \
 *   -o trazado.wasm trazado.c
 * No requiere bibliotecas, hilos, permisos ni acceso a archivos.
 */
#define API(name) __attribute__((export_name(#name)))
typedef unsigned char U8;
typedef unsigned short U16;
typedef unsigned int U32;
typedef struct {float x,y,z;} V;
typedef struct {float x,y,z,q,r,g,b,a,u,v;} Vert;
typedef struct {U32 *pix; int w,h;} Img;

static inline float absf(float x){return __builtin_fabsf(x);}
static inline float max(float a,float b){return a>b?a:b;}
static inline float min(float a,float b){return a<b?a:b;}
static inline float sat(float a){return min(1,max(0,a));}
static inline float lerp(float a,float b,float t){return a+(b-a)*t;}
static inline float sq(float x){return x*x;}
static inline float smooth(float a,float b,float x){
    x=sat((x-a)/(b-a));return x*x*(3-2*x);
}
static inline V vec(float x,float y,float z){return (V){x,y,z};}
static inline V values(const float *a){return vec(a[0],a[1],a[2]);}
static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline V add(V a,V b){return vec(a.x+b.x,a.y+b.y,a.z+b.z);}
static inline V mul(V a,float b){return vec(a.x*b,a.y*b,a.z*b);}
static inline V prod(V a,V b){return vec(a.x*b.x,a.y*b.y,a.z*b.z);}
static inline V sub(V a,V b){return vec(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline V madd(V a,V b,float s){return add(a,mul(b,s));}
static inline V mix(V a,V b,float t){return madd(a,sub(b,a),t);}
static inline float norm(V a){return __builtin_sqrtf(dot(a,a));}
static inline V unit(V a){return mul(a,1/max(1e-12f,norm(a)));}
static inline V basis(V a,V b,V c,float x,float y,float z){
    return madd(madd(mul(a,x),b,y),c,z);
}
static inline float fract(float a){return a-__builtin_floorf(a);}
static inline U32 raw(V x){
    return (U32)x.x+((U32)x.y<<8)+((U32)x.z<<16)+0xff000000u;
}
static inline float byte(float n){return min(255,max(0,n));}
static inline U32 pack(V x){return raw(vec(byte(x.x),byte(x.y),byte(x.z)));}
static inline V rgb(U32 v){return vec(v&255,(v>>8)&255,(v>>16)&255);}
static inline float noise(int x,int y){
    U32 s=((U32)x*64217u+(U32)y*198491317u)*8312683u;
    s=(s^(s>>13))*1013904223u;return (float)(s>>24)*.003921569f-.5f;
}
static inline U32 bilinear(U32 a,U32 b,U32 f){
    U32 rb=0x00ff00ffu;
    return (((a&rb)*(256-f)+(b&rb)*f)>>8&rb)|
        (((a>>8&rb)*(256-f)+(b>>8&rb)*f)&(rb<<8));
}
static inline U32 sample(Img im,float x,float y){
    x=max(0,min(im.w-1.f,x));y=max(0,min(im.h-1.f,y));
    int i=(int)x,j=(int)y,u=i+1<im.w,v=j+1<im.h?im.w:0;
    U32 *t=im.pix+(i+j*im.w),f=(U32)((x-i)*256);
    return bilinear(bilinear(t[0],t[u],f),bilinear(t[v],t[v+u],f),(U32)((y-j)*256));
}
// Promediar el color premultiplicado evita los halos oscuros en las letras.
API(reduce) void reduce(U32 *p,int w,int h){
    U32 *next=p+w*h;
    for(int y=0;y+1<h;y+=2)for(int x=0;x+1<w;x+=2){
        U32 *v=p+(y*w+x);U32 a=v[0],b=v[1],c=v[w],d=v[w+1];
        U32 aa=a>>24,ab=b>>24,ac=c>>24,ad=d>>24,s=aa+ab+ac+ad;
        if(!s){*next++=0;continue;}
        if(s==1020){*next++=bilinear(bilinear(a,b,128),bilinear(c,d,128),128);continue;}
        V k=mul(add(add(mul(rgb(a),aa),mul(rgb(b),ab)),add(mul(rgb(c),ac),mul(rgb(d),ad))),1.f/s);
        *next++=(pack(k)&0x00ffffffu)|(((s+2)/4)<<24);
    }
}
enum {BRDF,PRINT,GLASS,ICE,FOAM,STREAM,DROP,RIPPLE,STEM,SHELL,BLOWN,WALL,WAVES,PEARL};
enum {WRITE=1,TEST=2,ADD=4,REPEAT=8,ROUGH=16,REPEATT=32,WETSTEM=64,TOPFACE=128,ERLEN=256,MARIOTTE=512,
      CELL=1024,LINER=2048};
typedef struct {
    V a,b,c,pos,na,nb,nc;
    int side,mode,flags,levels,level;
    float opacity,bias,alphaTest,metal,rough;
    V base,emission;
    float extra[4],uv[4],meniscus,eta,envGain,water;
    Img texture,grain;
} Surface;
typedef struct {
    int w,h,x0,x1,y0,y1,spot,multi;
    float f,near,dark,power,dimming,edge,exposure,roomLight,projector;
    V right,up,front,eye,key,bulb,paper,shine;
    Img lab,flux,metal,under;
    U32 *rgba,*table;
    float *z;
    U16 *cone;
} Frame;
static Frame f;
typedef struct {int l,t,r,b;} Rect;
static struct {Rect old,now;U32 *canvas;int clipped;} motion;
static Surface mat;
static const V white={1,1,1},warm={1,.837f,.58f};

// Un mapa de alturas de 448 × 448 sobre el plano de trabajo. Nunca se
// recalcula al girar la cámara, solo al mover las piezas que dan sombra.
#define SIDE 448
#define STEP 216.f
// En el banco óptico, la lámpara mira en el sentido −X. Se proyecta
// el mismo montaje desde el filamento, incluida la corredera. La cota
// 4000 / x conserva precisión submilimétrica a un metro y cabe en 16 bits
// a partir de los 63 mm del plano de recorte, justo fuera de la carcasa.
#define APERTURE (SIDE*.664589024f)
#define FRONT .063f
API(coneSize) unsigned coneSize(void){return SIDE*SIDE*sizeof(U16);}
static inline float visibility(V l,float bias){
    if(!f.cone||l.x<FRONT)return 1;
    float k=APERTURE/l.x;
    float a=SIDE*.5f-.5f+k*l.z,b=SIDE*.5f-.5f+k*l.y;
    if(a<0||b<0||a>=SIDE-1||b>=SIDE-1)return 1;
    int x=(int)a,y=(int)b;U16 *t=f.cone+x+y*SIDE;
    float h=4000/(l.x-bias)+1;
    float u=lerp(t[0]>h,t[1]>h,a-x),v=lerp(t[SIDE]>h,t[SIDE+1]>h,a-x);
    return 1-.89f*lerp(u,v,b-y);
}
static float shadow[SIDE*SIDE];
static V proj;
API(clearLight) void clearLight(void){
    for(int i=0;i<SIDE*SIDE;i++)shadow[i]=0;
    if(f.cone)__builtin_memset(f.cone,0,coneSize());
}
API(configure) void configure(float *m,U32 *rgba,U32 *table,float *z,int x0,int y0,int x1,int y1,U32 *lab,int w,int h,
                             U32 *field,int fw,int fh,U32 *metal,U16 *cone){
    f.cone=cone;
    f.right=values(m);f.up=values(m+4);f.front=mul(values(m+8),-1);f.eye=values(m+12);
    motion.canvas=0;motion.clipped=0;
    f.multi=m[38]!=0;f.projector=m[39];
    f.w=m[16];f.h=m[17];f.f=m[18];f.near=m[19];f.exposure=m[20];f.power=m[21];
    f.bulb=values(m+22);f.dark=m[25];f.spot=m[26];f.dimming=m[27];
    f.key=unit(values(m+28));proj=mul(f.key,1/max(.01f,f.key.y));
    f.edge=max(.98f,norm(f.eye)*.57f);
    f.x0=x0;f.x1=x1;f.y0=y0;f.y1=y1;
    f.roomLight=m[31];f.paper=mul(values(m+32),255);f.shine=values(m+35);
    f.metal=(Img){metal,96,192};f.lab=(Img){lab,w,h};f.flux=(Img){field,fw,fh};f.rgba=rgba;f.z=z;f.table=table;
}
// Coordenadas esféricas, en vueltas. Error inferior a un píxel en el
// panorama de iluminación. La tabla y los instrumentos usan el mismo eje.
static inline float bearing(float x,float z){
    float a=absf(x),b=absf(z),t=min(a,b)/max(1e-9f,max(a,b));
    float q=t*(.125f+(.03457351f+t*(.03228295f-.02223697f*t))*(1-t));
    if(a>b)q=.25f-q;
    if(z<0)q=.5f-q;
    return x<0?-q:q;
}
static inline V room(V ray){
    if(!f.lab.pix)return vec(166,187,209);
    float u=bearing(ray.x,-ray.z)+.5f;
    // La longitud recorre una vuelta y la latitud solo media vuelta.
    float v=.5f-2*bearing(ray.y,__builtin_sqrtf(sq(ray.x)+sq(ray.z)));
    return rgb(sample(f.lab,u*f.lab.w-.5f,v*f.lab.h-.5f));
}
// Proyectar una fuente extensa. Cada elemento de la silueta reparte
// su sombra en función de su altura. Las sumas parciales en dos ejes
// permiten precalcular la penumbra sin recorrer un disco por píxel.
static int coverage[SIDE*SIDE];
static inline void area(int i,int r,int weight){
    int w=2*r+1;
    int a=i-r*(SIDE+1);
    int q=weight/(w*w);
    coverage[a]+=q;coverage[a+w]-=q;coverage[a+w*SIDE]-=q;coverage[a+w*(SIDE+1)]+=q;
}
// Fuente de 3 × 16 mm como en el cálculo de las lecturas. El filamento
// vertical alarga la penumbra al alejar la pieza de la mesa. Para un punto
// situado a d y un obstáculo a b, la anchura angular es w (1/b − 1/d).
// Reutilizar la suma de áreas de la luz del aula una vez terminada.
static inline void zone(int x,int y,int rx,int ry,int weight){
    int w=2*rx+1,h=2*ry+1;
    int a=(y-ry)*SIDE+x-rx,b=a+w,c=a+h*SIDE,d=c+w;
    int k=weight/(w*h);
    coverage[a]+=k;coverage[b]-=k;coverage[c]-=k;coverage[d]+=k;
}
static void lampPenumbra(void){
    __builtin_memset(coverage,0,sizeof(coverage));
    const float scale=4000/(APERTURE*f.bulb.y);
    for(int y=SIDE/2;y<SIDE-1;y++){
        float floor=(y+.5f-SIDE*.5f)*scale;
        for(int x=1;x<SIDE-1;x++){
            float z=f.cone[y*SIDE+x]-floor;
            if(z<1)continue;
            float diff=APERTURE*z/4000;
            // Interpolar entre los anchos enteros vecinos en ambos
            // ejes. Una transición brusca hace parpadear los cables.
            float rx=min(max(0,.0015f*diff-.22f),min(2,min(x,SIDE-2-x)));
            float ry=min(max(0,.008f*diff-.22f),min(10,SIDE-2-y));
            int w=(int)rx,h=(int)ry,a=(int)(1048576*(rx-w)),b=(int)(1048576*(ry-h));
            int c=(int)(a*(ry-h));
            zone(x,y,w,h,1048576-a-b+c);
            if(a)zone(x,y,w+1,h,a-c);
            if(b)zone(x,y,w,h+1,b-c);
            if(c)zone(x,y,w+1,h+1,c);
        }
    }
    for(int y=SIDE/2-11;y<SIDE;y++){
        int n=0;
        for(int x=0;x<SIDE;x++){
            int i=x+y*SIDE;
            n+=coverage[i];coverage[i]=n+coverage[i-SIDE];
        }
    }
}
static inline float lampFloor(V l){
    float k=APERTURE/l.x;
    float a=SIDE*.5f-.5f+k*l.z,b=SIDE*.5f-.5f+k*l.y;
    if(a<0||b<0||a>=SIDE-1||b>=SIDE-1)return 1;
    int x=(int)a,y=(int)b;int *t=coverage+x+y*SIDE;
    float u=lerp(t[0],t[1],a-x),v=lerp(t[SIDE],t[SIDE+1],a-x);
    return 1-.89f*sat(lerp(u,v,b-y)/1048576);
}
API(soften) void soften(void){
    for(int i=0;i<SIDE*SIDE;i++)coverage[i]=0;
    for(int y=19;y<SIDE-19;y++)for(int x=19;x<SIDE-19;x++){
        int i=x+y*SIDE;
        if(shadow[i]<=0)continue;
        float r=min(18,.6f+shadow[i]*36);
        area(i,(int)r,555746);
        area(i,(int)(r*.56f),346030);
        area(i,(int)(r*.24f),146800);
    }
    for(int y=1;y<SIDE;y++){
        int n=0;
        for(int x=1;x<SIDE;x++){
            int i=x+y*SIDE;
            n+=coverage[i];coverage[i]=n+coverage[i-SIDE];
            shadow[i]=sat(coverage[i]/1048576.f)*.212f;
        }
    }
    if(f.cone)lampPenumbra();
}
static inline float shade(float x,float z){
    float a=SIDE*.5f+x*STEP-.5f,b=SIDE*.5f+z*STEP-.5f;
    if(a<1||b<1||a>=SIDE-1||b>=SIDE-1)return 0;
    int i=(int)a,j=(int)b;float *t=shadow+i+SIDE*j;
    return lerp(lerp(t[0],t[1],a-i),lerp(t[SIDE],t[SIDE+1],a-i),b-j);
}
static inline U32 board(V ray){
    float t=f.eye.y/max(1e-6f,-ray.y),x=f.eye.x+t*ray.x,z=f.eye.z+t*ray.z;
    float edge=max(.69f*absf(x),absf(z));
    float dim=f.roomLight*(1-.076f*f.power);
    if(ray.y>=0||edge>f.edge+.026f)return pack(mul(room(ray),dim));
    float d2=x*x+z*z;
    float k=.925f+.133f/sq(1+.896f*(sq(x+.43f)+sq(z+.11f)))-.15f*smooth(.185f,2.1f,d2);
    k+=noise((int)(x*307.f),(int)(z*307.f))*.037f+noise((int)(x*41.f),(int)(z*45.f))*.019f;
    V c=mul(f.paper,k);
    if(f.power>0){
        V d=sub(f.bulb,vec(x,0,z));float r=max(.01f,dot(d,d));
        float inv=1/__builtin_sqrtf(r);
        float pool=f.spot?.147f*smooth(.8f,.946f,d.x*inv)/r:1/sq(1+14.f*(sq(d.x)+sq(d.z)));
        pool*=max(0,d.y)*inv;
        if(f.cone&&pool>.0001f)pool*=lampFloor(d);
        float offset=max(absf(x),absf(z));
        if(f.flux.pix&&offset<.444f){
            float a=(x/.896f+.5f)*f.flux.w-.5f,b=(z/.896f+.5f)*f.flux.h-.5f;
            float e=(sample(f.flux,a,b)&255)*(1.f/(255*.87f));
            pool=lerp(1.41f*e*e,pool,smooth(.372f,.444f,offset));
        }
        V bounce=unit(vec(ray.x,-ray.y,ray.z));
        float spec=sq(sat((dot(d,bounce)*inv-1)*18+1));
        c=madd(c,f.shine,f.power*pool*(86.7f+19.38f*spec));
    }
    c=mul(c,1-shade(x,z)*(1+f.dark*.53f));
    if(edge>f.edge-.026f)c=mix(c,mul(room(ray),dim),smooth(f.edge-.026f,f.edge+.026f,edge));
    return pack(c);
}
// La mesa y el panorama son continuos y de baja frecuencia. El primer
// plano se calcula a resolución completa, incluido el microtexto.
API(background) void background(int update){
    if(update){
        for(int y=0;y<f.h;y+=2){
            V row=madd(mul(f.front,f.f),f.up,.5f*(f.h-1)-y);
            U32 *t=f.table+y*f.w;
            for(int x=0;x<f.w;x+=2){
                t[x]=board(madd(row,f.right,x-.5f*(f.w-1)));
                if(x)t[x-1]=bilinear(t[x-2],t[x],128);
            }
            if(f.w%2==0)t[f.w-1]=t[f.w-2];
            if(y)for(int x=0;x<f.w;x++)t[x-f.w]=bilinear(t[x-2*f.w],t[x],128);
        }
        if(f.h%2==0)for(int x=0;x<f.w;x++)f.table[x+f.w*(f.h-1)]=f.table[x+f.w*(f.h-2)];
    }
    for(int y=f.y0;y<f.y1;y++){
        int i=f.w*y+f.x0;
        if(f.multi){
            for(int x=f.x0;x<f.x1;x++,i++){
                U32 *p=f.rgba+4*i;
                p[0]=p[1]=p[2]=p[3]=f.table[i];
            }
            __builtin_memset(f.z+4*(f.w*y+f.x0),0,(f.x1-f.x0)*16);
        }else{
            __builtin_memcpy(f.rgba+i,f.table+i,(f.x1-f.x0)*4);
            __builtin_memset(f.z+i,0,(f.x1-f.x0)*4);
        }
    }
}

// Proyección del material sobre la mesa y visibilidad del contorno real.
static void silhouette(Vert a,Vert b,Vert c){
    int i=max(0,min(a.x,min(b.x,c.x))),j=max(0,min(a.y,min(b.y,c.y)));
    int m=min(SIDE-1,max(a.x,max(b.x,c.x))),n=min(SIDE-1,max(a.y,max(b.y,c.y)));
    float e=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
    if(i>m||j>n||absf(e)<1.e-6f)return;
    const float u=(c.y-a.y)/e,v=(a.x-c.x)/e,s=(a.y-b.y)/e,t=(b.x-a.x)/e;
    for(int y=j;y<=n;y++){
        float p=(i+.5f-a.x)*u+(y+.5f-a.y)*v,q=(i+.5f-a.x)*s+(y+.5f-a.y)*t;
        for(int x=i;x<=m;x++,p+=u,q+=s)if(p>=0&&q>=0&&p+q<=1){
            float *slot=shadow+x+y*SIDE,h=a.z+p*(b.z-a.z)+q*(c.z-a.z);
            *slot=max(*slot,h+.001f);
        }
    }
}

// En perspectiva, el carril se ve como triángulos largos y muy finos.
// Recorrer únicamente el intervalo cubierto de cada fila, interpolando
// la profundidad inversa. La misma decisión en ambos bordes evita fisuras.
static void coneTriangle(V a,V b,V c){
    float left=min(a.x,min(b.x,c.x)),right=max(a.x,max(b.x,c.x));
    if(left>=SIDE-.5f||right<.5f||(int)(left+.5f)==(int)(right+.5f))return;
    if(a.y>b.y){V tmp=a;a=b;b=tmp;}
    if(b.y>c.y){V tmp=b;b=c;c=tmp;}
    if(a.y>b.y){V tmp=a;a=b;b=tmp;}
    int first=max(0,a.y+.5f),last=min(SIDE,c.y+.5f);
    if(first>=last)return;
    V ca=mul(sub(c,a),1/(c.y-a.y)),ba=mul(sub(b,a),1/max(1e-8f,b.y-a.y)),cb=mul(sub(c,b),1/max(1e-8f,c.y-b.y));
    for(int y=first;y<last;y++){
        float row=y+.5f;
        V p=madd(a,ca,row-a.y),q=row<=b.y?madd(a,ba,row-a.y):madd(b,cb,row-b.y);
        if(q.x<p.x){V tmp=p;p=q;q=tmp;}
        int start=max(0,p.x+.5f),end=min(SIDE,q.x+.5f);
        if(start>=end)continue;
        float slope=(q.z-p.z)/(q.x-p.x),h=p.z+(start+.5f-p.x)*slope;
        U16 *dst=f.cone+y*SIDE;
        for(int x=start;x<end;x++,h+=slope)if(h>dst[x])dst[x]=(U16)(h+.5f);
    }
}
static inline V lampView(V d){
    float k=APERTURE/d.x;
    return vec(SIDE*.5f+k*d.z,SIDE*.5f+k*d.y,4000/d.x);
}
static inline V lampPoint(const Vert *a){return vec(a->u,a->v,a->q);}
static inline void litSilhouette(const Vert *a,const Vert *b,const Vert *c){
    if(a->q&&b->q&&c->q){
        coneTriangle(lampPoint(a),lampPoint(b),lampPoint(c));
        return;
    }
    if(!a->q&&!b->q&&!c->q)return;
    // Un carril largo atraviesa el plano del foco. Recortarlo antes
    // de dividir evita prolongar su sombra por detrás de la lámpara.
    V p[3]={vec(a->r,a->g,a->b),vec(b->r,b->g,b->b),vec(c->r,c->g,c->b)};
    V poly[4],prev=p[2];int count=0;
    for(int i=0;i<3;i++){
        V q=p[i];
        if((prev.x>=FRONT)!=(q.x>=FRONT))
            poly[count++]=lampView(mix(prev,q,(FRONT-prev.x)/(q.x-prev.x)));
        if(q.x>=FRONT)poly[count++]=lampView(q);
        prev=q;
    }
    if(count>=3)coneTriangle(poly[0],poly[1],poly[2]);
    if(count==4)coneTriangle(poly[0],poly[2],poly[3]);
}

static inline float gloss(float t,float spread){
    return sq(max(0,(t-1)/spread+1));
}
// Reflejo de la sala, filtrado para el acabado de la pieza. Las seis
// caras se guardan juntas. Compresión por raíz cuadrada hasta 7 unidades
// lineales. El mapa de 96 × 192 se obtiene del que se usa en WebGL.
static inline V specular(V ray,int level) {
    float x=absf(ray.x),y=absf(ray.y),z=absf(ray.z),u,v;
    int side;
    if(x>y&&x>z){
        side=ray.x>0?0:3;
        u=(side?-ray.z:ray.z)/x;v=ray.y/x;
    }else if(z>y){
        side=ray.z>0?2:5;
        u=(side==2?-ray.x:ray.x)/z;v=ray.y/z;
    }else{
        side=ray.y>0?1:4;
        y=max(1e-8f,y);u=-ray.x/y;v=(side==1?-ray.z:ray.z)/y;
    }
    int w=level?16:32;
    int i=level?48*((level-1)%2):0;
    int j=level?64+32*((level-1)/2):0;
    i+=w*(side%3);j+=w*(side/3);
    V c=rgb(sample(f.metal,i+(u+1)*(.5f*(w-1)),j+(v+1)*(.5f*(w-1))));
    return mul(prod(c,c),7.f/(255*255));
}
static inline V highlight(V ray,V lamp,float spread,float direct){
    float key=gloss(dot(ray,f.key),spread);
    float right=gloss(dot(ray,vec(.724f,.634f,-.27f)),spread);
    float back=gloss(dot(ray,vec(.29f,.42f,.86f)),spread);
    V c=vec(1.38f*key+.52f*right+.24f*back,1.3f*key+.59f*right+.24f*back,1.18f*key+.63f*right+.24f*back);
    if(direct>0)c=madd(c,warm,direct*4*gloss(dot(ray,lamp),.044f+spread*.5f));
    return c;
}
static inline V reflection(V ray,V eye,float spec,float direct){
    V roomColor=mul(room(ray),.003921569f);
    float sky=smooth(-.23f,.22f,ray.y);
    float side=smooth(.6f,.96f,absf(ray.x))*smooth(-.12f,.1f,ray.y);
    float top=gloss(ray.y,.18f);
    float w=gloss(dot(ray,f.key),spec);
    float fill=gloss(dot(ray,vec(.724f,.634f,-.27f)),spec+.05f);
    float panel=gloss(dot(ray,vec(-.23f,.45f,.862f)),spec);
    float pane=smooth(.74f,.95f,absf(ray.x))*smooth(-.09f,.056f,ray.y);
    float slats=smooth(.16f,.32f,absf(fract(4*ray.z+.17f)-.5f));
    float hot=side*(.35f+.5f*smooth(.71f,.89f,roomColor.y))+.45f*top+2.4f*w+.93f*fill+panel;
    hot+=pane*(.32f+slats*.53f)+.53f*smooth(.64f,.9f,roomColor.y);
    V base=mix(mul(white,.77f-f.dark*.34f),roomColor,sky);
    base=mul(base,.67f+.44f*smooth(-.21f,-.044f,-ray.y));
    if(direct>0)base=madd(base,warm,direct*4*gloss(dot(ray,eye),.044f+spec*.5f));
    return madd(base,white,hot);
}
// Las dos caras del vidrio tienen reflectancia distinta. El borde de
// las gotas es brillante incluso cuando la luz les llega desde atrás.
static V film(V n,V view,V p,float *alpha){
    float angle=absf(dot(n,view));
    V r=madd(mul(view,-1),n,2*dot(n,view));
    V L=f.power>0?unit(sub(f.bulb,p)):vec(0,0,0);
    V h=reflection(r,L,.039f,f.spot?0:f.power);
    if(f.spot&&f.power>0){
        float x=dot(r,L),beam=6*smooth(.955f,.9999f,x)+1.2f*sq(sq(sq(sq(max(0,x)))));
        h=madd(h,f.shine,f.power*smooth(.799f,.946f,L.x)*beam);
    }
    float rim=sq(1-sat(angle));
    float s=max(h.x,max(h.y,h.z));
    float shine=smooth(.7f,2.4f,s);
    if(mat.mode==GLASS||mat.mode==STEM||mat.mode==SHELL){
        if(f.spot)shine=smooth(.43f,3.7f,s);
        float g=shine*(mat.side==1?.34f:.76f)*mat.extra[2];
        float k=rim*lerp(1,1-angle,sat(mat.extra[3]-2));
        *alpha=min(.96f,mat.extra[0]*(1.47f-.75f*angle)+k*mat.extra[1]*1.68f+g);
        V edge=mul(mat.base,.25f+.45f*smooth(0,.27f,angle));
        V c=mix(mix(mat.base,h,.31f),edge,smooth(.05f,.82f,k));
        if(f.spot)h=vec(sat(h.x),sat(h.y),sat(h.z));
        return mul(mix(c,h,sat(g*1.41f)),255);
    }
    if(mat.mode==ICE){
        float a=smooth(mat.extra[0]-.00038f,mat.extra[0]+.00034f,p.y);
        float fac=.61f+.29f*angle+.1f*(1-n.z)+.11f*n.y;
        V col=mix(vec(.52f,.67f,.69f),vec(.91f,.95f,.97f),a*.77f+.08f);
        return mul(madd(mul(col,fac),h,shine*.27f+rim*.075f),255);
    }
    int foam=mat.mode==FOAM;
    *alpha=sat((foam?.29f:.13f)+rim*.77f+.81f*shine);
    V c=mix(foam?vec(.84f,.87f,.82f):vec(.62f,.76f,.81f),vec(.16f,.33f,.38f),rim);
    return mul(mix(c,h,shine),255);
}
static inline float srgb(float x){
    // Aproximación por raíces sucesivas, en el intervalo lineal 0 a 1.
    x=max(0,x);
    float a=__builtin_sqrtf(x),b=__builtin_sqrtf(a);
    return x<.0031308f?x*12.92f:.662f*a+.684f*b-.323f*__builtin_sqrtf(b)-.023f*x;
}
static inline V display(V x){return vec(srgb(x.x),srgb(x.y),srgb(x.z));}
// En las dos superficies iluminadas con textura se calcula la luz en
// espacio lineal antes de reducir las altas luces, igual que en WebGL.
// Aproximación de sRGB y curva ACES con las matrices de Three.js r128.
static inline float linear(float s){
    return s*(.012522878f+s*(.682171111f+s*.305306011f));
}
static inline float tonal(float x){
    return (x*(x+.0245786f)-.000090537f)/(x*(.983729f*x+.432951f)+.238081f);
}
static inline V develop(V c){
    c=mul(c,f.exposure/.6f);
    V a=basis(vec(.59719f,.076f,.0284f),vec(.35458f,.90834f,.13383f),vec(.04823f,.01566f,.83777f),c.x,c.y,c.z);
    V r=basis(vec(1.60475f,-.10208f,-.00327f),vec(-.53108f,1.10813f,-.07276f),vec(-.07367f,-.00605f,1.07602f),
              tonal(a.x),tonal(a.y),tonal(a.z));
    return mul(display(vec(sat(r.x),sat(r.y),sat(r.z))),255);
}
// La cara activa es opaca. Conservar en el cuarto canal el brillo
// independiente del color azul del silicio y de los contactos de plata.
static V solarCell(V n,V view,V p,float *glint){
    float sky=.237f,key=.624f*sat(dot(n,f.key)),fill=.213f*sat(dot(n,vec(.77f,.58f,-.26f)));
    float bounce=.102f*sat(dot(n,vec(.28f,.41f,.87f)));
    V light=mul(vec(sky+key+fill*.8f+bounce,sky+key*.965f+fill*.9f+bounce,sky+key*.9f+fill+bounce),
                f.dimming*(1-mat.metal));
    float nv=sat(dot(n,view));
    V r=madd(mul(view,-1),n,2*nv);
    V env=f.metal.pix?mul(specular(r,mat.level),mat.envGain):mul(white,.08f*f.dimming);
    float fresnel=sq(sq(1-nv))*(1-nv);
    *glint=(.04f*(1-mat.metal)+.63f*fresnel)*(.3f*env.x+.6f*env.y+.1f*env.z);
    // La última banda del mapa de entorno recoge la luz difusa
    // del laboratorio sobre el plano de la célula.
    if(f.metal.pix)light=madd(light,specular(n,7),mat.envGain*(1-mat.metal));
    V c=madd(add(mat.emission,light),env,mat.metal);
    if(f.projector<=0)return c;
    V ray=sub(f.bulb,p),l=unit(ray);
    float nl=sat(dot(l,n));
    if(nl<=0||l.x<.799f)return c;
    // Microfacetas GGX y atenuación geométrica de Smith.
    float flux=f.projector*nl*smooth(.799f,.946f,l.x)*visibility(ray,.002f)/max(.0036f,dot(ray,ray));
    V h=unit(add(l,view));
    float a=sq(sq(mat.rough)),nh=sat(dot(n,h)),lh=sat(dot(l,h));
    float D=.318309886f*a/sq(1+(a-1)*nh*nh);
    float G=.5f/max(1e-5f,nl*__builtin_sqrtf(a+(1-a)*nv*nv)+nv*__builtin_sqrtf(a+(1-a)*nl*nl));
    float reflection=sq(sq(1-lh))*(1-lh),amount=flux*D*G;
    *glint+=amount*lerp(.04f*(1-mat.metal),1,reflection);
    return madd(c,vec(1,.83137f,.62353f),flux*.318309886f*(1-mat.metal)+amount*mat.metal*(1-reflection));
}
// La base difusa incluye la oclusión precalculada de las piezas rígidas.
// Los brillos se evalúan en el ojo actual, también al mover un instrumento.
static inline V coat(V n,V view,V p,float ambient){
    V base=mat.base;
    float key=sat(dot(n,f.key)),up=sat(.5f+.5f*n.y);
    float fill=sat(dot(n,vec(.764f,.596f,-.24f)));
    float bounce=sat(dot(n,vec(.29f,.42f,.86f)));
    V light=vec(.348f+up*.112f,.309f+up*.134f,.292f+up*.171f);
    light=madd(light,vec(.678f,.609f,.538f),key);
    light=madd(light,vec(.175f,.201f,.227f),fill);
    light=madd(light,white,bounce*.118f);
    light=mul(light,f.dimming);
    V lamp=vec(0,0,0);float direct=f.power;
    if(f.power>0){
        lamp=sub(f.bulb,p);
        float r=max(.0036f,dot(lamp,lamp));lamp=mul(lamp,1/__builtin_sqrtf(r));
        if(f.spot){
            direct*=smooth(.799f,.946f,lamp.x);
            if(direct>0)direct*=visibility(sub(f.bulb,p),.0014f+.004f*(1-sat(dot(lamp,n))));
        }
        float amp=f.spot?.22f:.012f;
        light=madd(light,warm,direct*sat(dot(lamp,n))*amp/r);
    }
    V diffuse=prod(base,light);
    float nv=sat(dot(n,view)),fresnel=sq(sq(1-nv))*(1-nv);
    V r=madd(mul(view,-1),n,2*nv);
    float metal=mat.metal,rough=mat.rough;
    float glossAmt=sq(1-rough);
    V c=diffuse;
    if(metal>.12f||rough<.54f||fresnel>.16f){
        if(f.metal.pix){
            // Reflectividad de Schlick. En el acero la absorción reduce
            // la base difusa. En plástico domina la reflexión rasante.
            float scale=mat.envGain;
            float spread=.006f+.28f*sq(rough);
            V spec=specular(madd(r,n,sq(rough)*.36f),mat.level);
            V L=add(mul(spec,scale),mul(highlight(r,lamp,spread,direct),.34f+glossAmt));
            V f0=mix(mul(white,.031f),base,metal);
            V fr=mix(f0,white,(.24f+.76f*glossAmt)*fresnel);
            V radiance=prod(fr,L);
            c=add(mul(diffuse,1-.944f*metal),mul(radiance,.97f-.47f*sq(rough)));
        }else{
            V sky=reflection(r,lamp,.017f+.38f*sq(rough),direct);
            float metalAmt=(.204f+.885f*glossAmt)*metal;
            V spec=mul(sky,.032f*glossAmt+(.061f+.248f*glossAmt)*fresnel);
            c=madd(diffuse,prod(display(base),prod(sky,sky)),metalAmt);
            c=madd(c,diffuse,-metal*.936f);
            c=add(c,spec);
        }
    }
    if(mat.flags&LINER)return mul(c,ambient);
    c=madd(mat.emission,c,ambient*f.exposure);
    // Compresión de luces altas con un hombro suave.
    V h=vec(max(0,c.x-.64f),max(0,c.y-.64f),max(0,c.z-.64f));
    c=vec(c.x-h.x+.38f*h.x/(h.x+.38f),c.y-h.y+.38f*h.y/(h.y+.38f),c.z-h.z+.38f*h.z/(h.z+.38f));
    return mul(display(c),255);
}

static inline V inverseScale(V x){return mul(x,1/max(dot(x,x),1e-18f));}
static inline V transform(V a,V b,V c,const float *p){return basis(a,b,c,p[0],p[1],p[2]);}
static void surface(float *m,U32 *pix,int w,int h,int levels){
    mat.a=values(m);mat.b=values(m+4);mat.c=values(m+8);mat.pos=values(m+12);
    mat.na=inverseScale(mat.a);mat.nb=inverseScale(mat.b);mat.nc=inverseScale(mat.c);
    mat.base=values(m+16);mat.opacity=m[19];mat.mode=(int)m[20];mat.side=(int)m[21];
    mat.flags=(int)m[22];mat.rough=m[23];mat.metal=m[24];mat.emission=values(m+25);
    mat.alphaTest=m[28];mat.bias=m[29];
    mat.meniscus=m[30];mat.eta=m[31];mat.envGain=m[30];
    float q=mat.rough;
    mat.level=(int)min(7,max(0,q<.4f?.5f+(q-.115f)*10.526316f:3.5f+(q-.4f)*7.5f));
    for(int i=0;i<4;i++){mat.uv[i]=m[32+i];mat.extra[i]=m[36+i];}
    mat.texture=(Img){pix,w,h};mat.levels=levels;
    if(mat.mode==ICE||(mat.mode==WALL&&mat.uv[1]<0)){
        mat.grain=mat.texture;mat.texture.pix=0;mat.levels=0;
    }
    if(mat.mode==PRINT)mat.base=mul(display(mat.base),255);
}
static inline void project(Vert *p){
    p->q=1/p->z;
    p->x=.5f*f.w+p->x*p->q;
    p->y=.5f*f.h+p->y*p->q;
    p->u*=p->q;p->v*=p->q;
}
// Calcular el acabado solo si un triángulo puede incidir en un píxel.
// Los vértices aún sin iluminar guardan la posición mundial en el campo
// del color. Tras el primer uso sus vecinos reutilizan el resultado.
static inline void illuminate(Vert *r,int i,const float *normal,const U8 *ao){
    V p=vec(r->r,r->g,r->b),view=unit(sub(f.eye,p));
    V n=normal?unit(transform(mat.na,mat.nb,mat.nc,normal+3*i)):vec(0,1,0);
    if(mat.side==1||(mat.side==2&&dot(n,view)<0))n=mul(n,-1);
    V color;
    r->a=mat.opacity;
    if(mat.mode>=SHELL)color=n;
    else if(mat.flags&CELL)color=solarCell(n,view,p,&r->a);
    else if(mat.mode==BRDF)color=coat(n,view,p,ao?ao[3*i]*.003921569f:1);
    else color=film(n,view,p,&r->a);
    r->r=color.x;r->g=color.y;r->b=color.z;
}
static void vertices(Vert *v,int count,const float *pos,const float *normal,const float *uv,const U8 *ao,const float *heat,int pass){
    V axis=vec(dot(mat.b,f.up),dot(mat.b,f.right),0);
    if(mat.mode==STREAM)axis=unit(axis);
    for(int i=0;i<count;i++){
        V p=add(mat.pos,transform(mat.a,mat.b,mat.c,pos+3*i));
        Vert *r=v+i;
        if(pass==1){
            r->x=SIDE*.5f+(p.x-p.y*proj.x)*STEP;
            r->y=SIDE*.5f+(p.z-p.y*proj.z)*STEP;
            r->z=p.y;
            if(f.cone){
                V d=sub(f.bulb,p);
                r->r=d.x;r->g=d.y;r->b=d.z;
                if(d.x>=FRONT){
                    V t=lampView(d);r->u=t.x;r->v=t.y;r->q=t.z;
                }else r->q=0;
            }
            continue;
        }
        V rel=sub(p,f.eye);
        r->x=dot(rel,f.right)*f.f;r->y=-dot(rel,f.up)*f.f;r->z=dot(rel,f.front);
        r->u=uv?uv[i*2]*mat.uv[0]+mat.uv[2]:0;
        r->v=uv?uv[i*2+1]*mat.uv[1]+mat.uv[3]:0;
        float alpha=mat.opacity;
        V color=mat.base;
        if(mat.mode==STREAM){
            float x=uv[2*i],y=uv[2*i+1],k=heat[i];
            float offset=max(.00191f*f.f,1.37f*r->z)*x*(.52f+.64f*y);
            r->x+=axis.x*offset;r->y+=axis.y*offset;
            color=mix(mat.base,vec(.29f,.746f,.839f),smooth(0,.32f,k));
            color=mix(color,vec(1,.625f,.072f),smooth(.25f,.55f,k));
            color=mix(color,vec(.982f,.173f,.013f),smooth(.44f,.9f,k));
            color=mul(color,255);
            alpha=.86f*smooth(0,.81f,y)*(1-smooth(.9f,1,y));
        }else if(mat.mode==ICE&&mat.grain.pix){
            color=values(normal+3*i);
            V q=madd(mul(color,.36f),unit(values(pos+3*i)),.64f);
            V dir=unit(basis(mat.a,mat.b,mat.c,q.x,q.y,q.z));
            r->u=.25f*mat.uv[3]+.65f*dot(values(mat.uv),dir);
        }else if(mat.mode==RIPPLE){
            color=vec(235,249,255);alpha=.6f;
        }else if(mat.mode==PRINT){
            if(ao){color=vec(0,0,0);alpha*=1-ao[i*3]*.003921569f;}
        }else{
            color=p;alpha=-1;
        }
        r->r=color.x;r->g=color.y;r->b=color.z;r->a=alpha;
        if(pass!=3&&alpha<0)illuminate(r,i,normal,ao);
        if(r->z>=f.near)project(r);
        else r->q=0;
    }
}

// Antialias de los números grabados. El nivel depende de la huella
// proyectada, no de la distancia de la cámara al centro del aparato.
static Img mip(Vert a,Vert b,Vert c,float area){
    Img tex=mat.texture;
    if(mat.levels<1)return tex;
    float u=a.u/a.q,v=a.v/a.q;
    float footprint=absf((b.u/b.q-u)*(c.v/c.q-v)-(b.v/b.q-v)*(c.u/c.q-u))*tex.w*tex.h;
    for(int i=0;i<mat.levels&&footprint>area*3.35f;i++){
        tex.pix+=tex.w*tex.h;tex.w>>=1;tex.h>>=1;
        footprint*=.25f;
    }
    return tex;
}
static inline float wave(float r,float t){
    float a=absf(r-231*t);
    if(a>10||t<=0||t>=.132f)return 0;
    float v=absf(fract(a*.2244f)-.5f)*2;
    return (smooth(0,1,v)*2-1)*smooth(0,.011f,t)*(1-smooth(.047f,.132f,t))/(1+.11f*sq(a));
}
static inline void cover(int i,V col,float alpha){
    U32 *d=f.rgba+i;
    if(mat.flags&ADD)*d=pack(madd(rgb(*d),col,alpha));
    else if(alpha>.998f)*d=pack(col);
    else *d=pack(mix(rgb(*d),col,alpha));
}
// Reflejo en la cara interior del ramal de vidrio. Se conserva la
// componente axial del rayo. En la sección transversal la dirección gira
// pi - 2(theta - beta + gamma), con los dos ángulos en vidrio obtenidos
// de la ley de Snell. En el codo se usa el eje local de cada anillo.
static inline V innerRay(V eye,V n,V axis,V color,float *alpha){
    float k=mat.eta,h=norm(axis);
    if(h<.9f)return color;
    axis=mul(axis,1/h);
    float t=-dot(eye,axis),M=max(.0f,1-t*t);
    if(M<.045f)return color;
    float l=__builtin_sqrtf(M);
    V u=mul(madd(eye,axis,t),-1/l);
    float c=sat(-dot(u,n));
    float b=__builtin_sqrtf(max(0,1-sq(c)));
    if(b<=k-.088f)return color;
    float s1=b*__builtin_sqrtf(M/(2.169729f-t*t)),s2=s1/k;
    if(s2>=1)return color;
    float c1=__builtin_sqrtf(1-sq(s1)),c2=__builtin_sqrtf(1-sq(s2));
    float p=c*c1+b*s1,q=b*c1-c*s1,C=p*c2-q*s2,S=q*c2+p*s2;
    V ray=basis(axis,u,madd(n,u,c),t,l*(1-2*C*C),l*2*C*S/b);
    V sample=mul(room(ray),1.f/255.f);
    V bg=mix(prod(sample,sample),mul(f.paper,.65f/255.f),smooth(.05f,.32f,-ray.y));
    float light=smooth(.74f,.99f,sample.y)+.08f;
    V tint=add(mul(bg,.86f),vec(light*.95f,light,light));
    float w=(1-*alpha)*.92f*smooth(k-.088f,k+.024f,b)*smooth(.045f,.18f,M);
    *alpha+=w;
    return mix(color,vec(sat(tint.x),sat(tint.y),sat(tint.z)),w/max(.001f,*alpha));
}
// Reflejo de las ventanas y de los paneles de luz en el vidrio soplado.
// Resolverlo en el píxel evita las franjas triangulares en el balón y
// permite distinguir el tubo fino incluso delante de un soporte oscuro.
static inline V blown(int x,int y,V n,float *alpha,float u,float v){
    n=unit(n);
    V view=unit(basis(f.right,f.up,f.front,.5f*(f.w-1)-x,y-.5f*(f.h-1),-f.f));
    float ndv=dot(n,view);
    V r=madd(mul(view,-1),n,2*ndv);
    float a=sat(absf(ndv)),b=1-a;
    float k=b*b*lerp(1,b,sat(mat.extra[3]-2));
    V hdr=mul(room(r),1.f/255.f);
    V h=mix(prod(hdr,hdr),mul(f.paper,.54f/255.f),smooth(.08f,.42f,-r.y));
    float env=smooth(.832f,1,hdr.y)*2.94f;
    float z=max(.0001f,r.z);
    float left=absf(r.x/z+.345f),right=absf(r.x/z-.53f);
    float panel=(1-smooth(.071f,.152f,right))*(1-smooth(.45f,.69f,absf(r.y/z-.6f)));
    float rim=(1-smooth(.075f,.125f,left))*(1-smooth(.25f,.59f,absf(r.y/z-.63f)));
    float X=max(.001f,absf(r.x)),az=r.z/X;
    float stripe=(1-smooth(.32f,.52f,absf(az-.14f)))*(1-smooth(.51f,.82f,absf(r.y/X-.34f)));
    float seam=smooth(.014f,.043f,absf(fract(3*az+.16f)-.5f));
    float side=stripe*seam*(r.x<0?1.27f:.79f);
    V mid=add(madd(h,vec(.95f,.99f,1),env+side),vec(.08f,.096f,.11f));
    h=madd(mid,vec(1,.981f,.92f),panel*2.88f+rim*1.6f);
    float g=smooth(.57f,3.54f,max(h.x,max(h.y,h.z)))*(mat.side==1?.293f:.78f)*mat.extra[2];
    *alpha=min(.96f,mat.extra[0]*(.72f+.75f*b)+k*mat.extra[1]*1.78f+g);
    V edge=mul(mat.base,.24f+.4f*smooth(0,.22f,a));
    V c=mix(mix(mat.base,madd(mul(mat.base,.31f),h,.56f),.37f),edge,smooth(.04f,.77f,k));
    c=mix(c,vec(sat(h.x),sat(h.y),sat(h.z)),sat(1.65f*g));
    if(mat.eta>0)c=innerRay(view,n,add(mul(mat.a,u),mul(mat.b,v)),c,alpha);
    return mul(c,255);
}
// Envolvente hueca del oscilador. Mismos cuatro pasos aire / vidrio que
// en vidrieria.js. El tubo interior se compone después de desviar el fondo.
static inline V hollow(int x,int y,float w,V film,float *alpha){
    float nx=(x+.5f-.5f*f.w)/f.f,ny=(.5f*f.h-y-.5f)/f.f;
    V ray=basis(f.right,f.up,f.front,nx,ny,1);
    float h=mat.uv[3],radius=mat.uv[1],k=mat.uv[2];
    V center=madd(mat.pos,mat.b,mat.uv[0]);
    V P=mul(madd(sub(f.eye,center),ray,1/w),1/radius);
    V I=unit(ray);
    float radial=1,valid=1,n2=2.169729f;
    if(h>0){
        radial=dot(I,I)-sq(I.y);
        valid=(1-smooth(.88f,1.046f,absf(P.y)*radius/h))*smooth(.02f,.19f,radial);
        n2=(n2-I.y*I.y)/max(.0001f,radial);
        radial=__builtin_sqrtf(max(.000001f,radial));
        I=vec(I.x/radial,0,I.z/radial);P.y=0;
    }
    valid*=1-smooth(.005f,.051f,absf(norm(P)-1));
    float a=dot(I,P);
    V T=madd(P,I,-a);
    float b=norm(T);
    if(valid<=0||b>=k+.029f)return film;
    float b0=min(b,k),B=sq(b0),q=B/n2;
    float s1=(1/k-k)*b0/(__builtin_sqrtf(max(0,1-B))+__builtin_sqrtf(max(0,k*k-B)));
    float s2=(1/k-k)*__builtin_sqrtf(q)/(__builtin_sqrtf(1-q)+__builtin_sqrtf(k*k-q));
    float sf=s1*__builtin_sqrtf(1-sq(s2))-s2*__builtin_sqrtf(1-sq(s1));
    float ca=1-2*sq(sf),sa=2*sf*__builtin_sqrtf(1-sq(sf));
    const float L=1.42f;
    float shift=(b0*(1-ca)+L*sa)/ca;
    V dev=mul(T,valid*(1-smooth(k-.016f,k+.002f,b))*shift*radius/max(.0001f,b));
    float dz=dot(f.front,dev);
    float z=1/w+(L-a)*radius/(max(.05f,radial)*norm(ray))+dz;
    float gain=f.f/max(.001f,z);
    float dx=gain*(dot(f.right,dev)-nx*dz),dy=gain*(ny*dz-dot(f.up,dev));
    float border=min(min(x+.5f,f.w-x-.5f)/(absf(dx)+2),min(y+.5f,f.h-y-.5f)/(absf(dy)+2));
    V behind=rgb(sample(f.under,x+dx*sat(border),y+dy*sat(border)));
    float gleam=smooth(k-.052f,k,b)*(1-smooth(k,k+.029f,b))*valid;
    V tint=mix(mul(mat.base,.42f*255),film,.62f);
    behind=mix(behind,tint,.56f*gleam);
    float blend=*alpha;*alpha=1;
    return mix(behind,film,blend);
}

// Coordenada angular sobre la varilla torneada en vueltas. Funciona
// también después de refractar, cuando el eje aparente ya no es recto.
static inline float turnSin(float u){
    float a=fract(u+.5f)-.5f,y=(a<0?-1:1)*min(absf(a),.5f-absf(a))*6.283185307f;
    float q=y*y;
    return y*(1-q*(.1666666667f-q*(.0083333333f-q*(.0001984127f-q*(.00000275573f-q*.00000002505f)))));
}
// En una toma fija se conservan el brillo y la salida de los rayos
// de la pared exterior, nunca el color de los objetos de detrás. La
// banda donde cambia el nivel y los bordes subpíxel siguen en vivo.
typedef struct {U32 key;V tint;float weight,x,y;} Window;
_Static_assert(sizeof(Window)==28,"Formato de la imagen de vidrio");
static struct {Window *table;int start,count,fixed;U32 first,key;} pane;
// La imagen de salida sirve de espacio de trabajo para el interior
// del frasco. La imagen del cuadro anterior sigue en el lienzo.
API(layer) void layer(U32 *still,U32 *work){
    motion.old=motion.now;
    motion.now=(Rect){f.w,f.h,-1,-1};
    if(work){
        motion.canvas=f.rgba;
        f.rgba=work;
        __builtin_memcpy(work,still,4*f.w*f.h);
    }else __builtin_memcpy(still,f.rgba,4*f.w*f.h);
}
static void restoreLayer(void){
    if(!motion.canvas)return;
    __builtin_memcpy(motion.canvas,f.rgba,4*f.w*f.h);
    f.rgba=motion.canvas;
    motion.canvas=0;
}
static inline void include(Rect *a,int x,int y){
    if(x<a->l)a->l=x;
    if(x>a->r)a->r=x;
    if(y<a->t)a->t=y;
    if(y>a->b)a->b=y;
}
// La refracción aleja la imagen de una burbuja de su posición en la
// pantalla. Incluir tanto el punto de entrada como las cuatro muestras
// bilineales de cada rayo, en las posiciones nueva y anterior.
static void refractedBounds(const Window *table,U32 token){
    Rect a=motion.old,d=motion.now;
    if(d.l<=d.r){include(&a,d.l,d.t);include(&a,d.r,d.b);}
    if(a.l>a.r){
        f.x1=f.y1=0;
        return;
    }
    d=a;
    // En los bordes sample() limita las coordenadas al último píxel.
    float l=a.l>0?a.l-1:-1e20f,r=a.r<f.w-1?a.r+1:1e20f;
    float t=a.t>0?a.t-1:-1e20f,b=a.b<f.h-1?a.b+1:1e20f;
    for(int y=0;y<f.h;y++){
        const Window *p=table+f.w*y;
        for(int x=0;x<f.w;x++,p++){
            if(p->key!=token||p->x<l||p->x>r||p->y<t||p->y>b)continue;
            include(&d,x,y);
        }
    }
    f.x0=d.l;f.y0=d.t;f.x1=d.r+1;f.y1=d.b+1;
}
API(panel) void panel(Window *table,int count,U32 first,int fixed){
    restoreLayer();
    pane.table=table;pane.start=(f.w*f.h-count)/2;pane.count=count;
    pane.first=first;pane.fixed=fixed;
}
// Si la cámara está fija y la columna llena ocupa el campo, todos
// los puntos de salida siguen siendo válidos. Se toma la última cara
// visible de cada píxel, sin recorrer otra vez los triángulos.
API(projectGlass) void projectGlass(Window *table,U32 token){
    if(motion.canvas){
        refractedBounds(table,token);
        f.rgba=motion.canvas;motion.canvas=0;
        motion.clipped=1;
    }
    for(int y=f.y0;y<f.y1;y++){
        int i=y*f.w+f.x0;
        for(int x=f.x0;x<f.x1;x++,i++){
            const Window *p=table+i;
            if(p->key!=token){f.rgba[i]=f.under.pix[i];continue;}
            V behind=rgb(sample(f.under,p->x,p->y));
            f.rgba[i]=pack(mix(behind,p->tint,p->weight));
        }
    }
}

// Reflejo de las ventanas y los tubos del techo, con la misma orientación
// que el fondo panorámico del laboratorio. El vidrio de la cubeta también
// refleja la mesa cuando se observa desde arriba.
static inline V reflectedLab(V r){
    V hdr=mul(room(r),1.f/255.f);
    float h=max(.001f,absf(r.x)),w=r.z/h;
    float line=(1-smooth(.455f,.525f,absf(w-.14f)))*(1-smooth(.545f,.615f,absf(r.y/h-.46f)));
    line*=smooth(.011f,.026f,absf(fract(3*w+.16f)-.5f))*(r.x<0?2.42f:1.05f);
    float y=max(.001f,r.y),z=max(.001f,r.z);
    float ceiling=(1-smooth(.064f,.106f,absf(absf(r.x/y)-.55f)))*(1-smooth(.539f,.581f,absf(r.z/y+.26f)));
    float front=(1-smooth(.275f,.345f,absf(r.x/z+.34f)))*(1-smooth(.135f,.205f,absf(r.y/z-.66f)));
    V paper=mul(f.paper,1.f/255.f);
    V sky=f.dark?vec(.0784f,.118f,.169f):vec(.6706f,.757f,.8275f);
    V tone=mix(mul(paper,.68f),mul(sky,.48f),smooth(-.4f,.15f,r.y));
    tone=mul(tone,.64f+.32f*smooth(-.1f,.07f,-r.y)+.38f*smooth(0,.45f,r.y));
    tone=madd(tone,vec(.82f,.93f,1),line);
    tone=madd(tone,vec(1,.98f,.92f),ceiling*3.2f+front*1.72f);
    if(!f.lab.pix)return tone;
    V pano=mix(mul(prod(hdr,hdr),1.04f),mul(paper,.54f),smooth(.08f,.42f,-r.y));
    pano=madd(pano,vec(.93f,.985f,1),3.8f*smooth(.85f,1,hdr.y));
    return madd(pano,tone,.27f);
}
// En el corte del calorímetro el frente aislante deja ver el vaso
// interior. La luz se desvía también en su columna de agua. La pantalla
// de fondo está a una profundidad representativa próxima a la resistencia.
static void dewar(V p,V eye,V *color,float *opacity,float *x,float *y){
    V q=sub(p,mat.emission);
    float b=q.x*eye.x+q.z*eye.z,d=max(.001f,sq(eye.x)+sq(eye.z));
    float disc=b*b-d*(sq(q.x)+sq(q.z)-sq(mat.uv[2]));
    if(disc<=0||b<=0)return;
    V hit=madd(q,eye,(__builtin_sqrtf(disc)-b)/d);
    float band=hit.y-mat.uv[1];
    if(hit.y<0||hit.z<=.003f||band>=.0012f)return;
    V n=unit(vec(hit.x,0,hit.z));
    const float eta=.7502f;
    float c=eta*dot(n,eye);
    V ray=madd(mul(eye,-eta),n,c-__builtin_sqrtf(1-eta*eta+c*c));
    float path=-.91f*(ray.x*hit.x+ray.z*hit.z)/max(.001f,sq(ray.x)+sq(ray.z));
    path=min(path,.83f*hit.y/max(.0001f,-ray.y));
    V rel=sub(add(mat.emission,madd(hit,ray,path)),f.eye);
    float gain=f.f/max(.0001f,dot(rel,f.front));
    float m=smooth(.003f,.006f,hit.z)*smooth(0,.002f,hit.y)*(1-smooth(-.00022f,.00074f,band));
    *x+=m*(.5f*(f.w-1)+gain*dot(rel,f.right)-*x);
    *y+=m*(.5f*(f.h-1)-gain*dot(rel,f.up)-*y);
    float seam=1-smooth(0,.00115f,absf(band));
    V s=unit(vec(n.x,.42f,n.z));
    V r=reflectedLab(madd(mul(eye,-1),s,2*dot(eye,s)));
    V light=madd(vec(.11f,.145f,.16f),r,.76f);
    float shine=(.45f*seam+.042f)*m;
    *color=mix(*color,vec(sat(light.x),sat(light.y),sat(light.z)),shine/max(.001f,*opacity+shine));
    *opacity+=shine*(1-*opacity);
}
static inline V grain(float x,float y){
    Img tex=mat.grain;
    return mul(rgb(sample(tex,fract(x)*tex.w-.5f,(1-fract(y))*tex.h-.5f)),1/255.f);
}
// Condensación del vaso de pesada. Las gotas se adhieren al vidrio y
// se desvanecen después del trasvase sin modificar la masa registrada.
static void coldCup(V p,V *color,float *opacity,float *x,float *y,float scale){
    V s=sub(p,mat.pos);
    V local=vec(dot(s,mat.na),dot(s,mat.nb),dot(s,mat.nc));
    if(local.y>=77||local.y<=2||sq(local.x)+sq(local.z)<900||!mat.grain.pix)return;
    float u=232.477856f*bearing(local.x,local.z),v=local.y;
    V rough=grain(.018f*u,.018f*v),powder=grain(.0022f*u,.0022f*v);
    float d=mat.uv[2]-v+powder.x*9+rough.x*4-6.5f;
    if(d<=-10)return;
    float haze=-mat.uv[1]*smooth(-10,10,d);
    float fog=min(.48f,max(0,.38f*rough.y+.32f*powder.y-.11f));
    float a=u*.73f,b=v*.64f;
    V seed=grain((__builtin_floorf(a)+.5f)/256,(__builtin_floorf(b)+.5f)/256);
    float du=fract(a)-.5f-(seed.x-.5f)*.48f,dv=fract(b)-.5f-(seed.y-.5f)*.48f;
    float rad=.04f+.23f*sq(seed.z)*seed.z;
    float drop=1-smooth(.5f*rad,rad,__builtin_sqrtf(du*du+dv*dv));
    float glint=1-smooth(0,.11f,__builtin_sqrtf(sq(du+.42f*rad)+sq(dv-.34f*rad)));
    V mist=mix(vec(.74f,.816f,.855f),vec(.91f,.935f,.97f),mat.uv[3]);
    mist=madd(mist,white,drop*(.19f*(powder.y-.5f)-.33f*dv/rad-.09f)+.30f*glint);
    float layer=haze*min(.93f,fog+drop*.27f+glint*.76f);
    *x+=haze*scale*((rough.x-.5f)*.47f+du*drop*1.6f);
    *y-=haze*scale*((rough.y-.5f)*.47f+dv*drop*1.6f);
    *color=mix(*color,mist,layer/(layer+*opacity+.0001f));
    *opacity+=layer*(1-*opacity);
}
// Erlenmeyer de un litro. Unidades locales en mm. En la pared cónica
// el radio disminuye 39,8 mm en 132 mm de altura. La distancia normal
// entre sus dos caras es 1,95 / sqrt(1 + pendiente²). Una circunferencia
// tangente enlaza el fondo plano con el cono en el talón de la botella.
#define GLASS_N 1.473f
#define SLOPE .301515152f
#define BASE_R 69.23333333f
#define THICK 1.86698090f
typedef struct {V front,inside,back,outside,exitRay;float edge,weight;} Path;
static inline float radial(V p,V q){return p.x*q.x+p.z*q.z;}
static inline float erlenProfile(V p,V *normal){
    float r=__builtin_sqrtf(radial(p,p)),rim=r-49.2598856f,h=p.y-16.95f;
    if(h<=SLOPE*max(rim,0)){
        if(rim<=0){
            *normal=vec(0,-1,0);return -h-14.23f;
        }
        float len=__builtin_sqrtf(sq(rim)+sq(h)),inv=1/max(.0001f,len);
        float a=rim*inv/r;
        *normal=vec(p.x*a,h*inv,p.z*a);return len-14.23f;
    }
    const float cs=.95742610036f,sn=.28867847572f;
    float a=cs/max(.0001f,r);
    *normal=vec(p.x*a,sn,p.z*a);return cs*rim+sn*h-14.23f;
}
// Ley de Snell vectorial. Cero indica reflexión total interna.
static inline V snell(V i,V n,float eta){
    float t=dot(i,n),k=1-sq(eta)*(1-t*t);
    if(k<=0)return vec(0,0,0);
    return madd(mul(i,eta),n,-(eta*t+__builtin_sqrtf(k)));
}
// Pared delgada. Dos pasos de Newton corrigen el cambio de normal.
static inline V throughGlass(V p,V dir,V *n,float sign){
    float t=THICK/max(.5f,sign*dot(dir,*n)),target=sign>0?THICK:0;
    for(int j=0;j<2;j++){
        float f0=erlenProfile(madd(p,dir,t),n)-target;
        t-=sign*f0/max(.45f,sign*dot(dir,*n));
    }
    V hit=madd(p,dir,t);
    erlenProfile(hit,n);
    return hit;
}
// Salida de la cavidad de aire. Elegir primero la cara del cono o la
// base. Solo si se cruza el talón se corrige la intersección curva.
static inline V acrossAir(V p,V dir,V *n){
    float t=dir.y<0?min(208,(p.y-2.72f)/max(.0001f,-dir.y)):
        min(208,(168-p.y)/max(.0001f,dir.y));
    V q=madd(p,dir,t);
    float s=BASE_R-SLOPE*q.y;
    if(radial(q,q)>s*s){
        float r=BASE_R-SLOPE*p.y;
        float a=radial(dir,dir)-sq(SLOPE*dir.y);
        float b=radial(p,dir)+r*SLOPE*dir.y;
        float c=min(0,radial(p,p)-r*r);
        float z=__builtin_sqrtf(max(0,b*b-a*c));
        t=min(b>0?-c/max(.00001f,z+b):(z-b)/max(.00001f,a),t);
        q=madd(p,dir,t);
    }
    if(q.y<21.1f&&radial(q,q)>2426){
        for(int j=0;j<9;j++){
            float e=erlenProfile(q,n);
            if(e<.000006f)break;
            t=max(0,t-e/max(.0001f,dot(dir,*n)));
            q=madd(p,dir,t);
        }
    }
    erlenProfile(q,n);return q;
}
static inline Path erlenRay(V p,V ray){
    V n;
    float excess=erlenProfile(p,&n)-THICK;
    p=madd(p,n,-excess);
    Path q={0};
    q.weight=(1-smooth(153,164,p.y))*smooth(.015f,.16f,-dot(ray,n));
    if(q.weight<=0)return q;
    V first=snell(ray,n,1/GLASS_N);
    q.front=throughGlass(p,first,&n,-1);
    q.inside=snell(first,n,GLASS_N);
    if(dot(q.inside,q.inside)<.5f){q.edge=1;return q;}
    q.edge=1-smooth(0,.27f,-dot(q.inside,n));
    q.back=acrossAir(q.front,q.inside,&n);
    q.weight*=1-smooth(153,165,q.back.y);
    if(q.weight<=0)return q;
    V second=snell(q.inside,mul(n,-1),1/GLASS_N);
    q.outside=throughGlass(q.back,second,&n,1);
    q.exitRay=snell(second,mul(n,-1),GLASS_N);
    if(dot(q.exitRay,q.exitRay)<.5f){q.edge=1;return q;}
    q.edge=max(q.edge,1-smooth(0,.27f,dot(q.exitRay,n)));
    return q;
}

// Profundidad aproximada del fondo. La sonda y la muestra, dentro del
// recipiente, se ven solo a través de la primera pared. La pata, el cable
// y la mesa se ven a través de los cuatro cambios de medio.
static void flaskView(int x,int y,float w,V p,V eye,V *color,float *opacity,float *px,float *py){
    V local=mul(sub(p,mat.pos),1000);
    if(local.y>=164)return;
    V ray=mul(eye,-1);
    Path q=erlenRay(local,ray);
    if(q.weight<=0)return;
    float dx=0,dy=0,glint=q.edge;
    if(q.edge<1){
        V a=q.front,h=q.inside;
        float len=dot(sub(q.back,a),h);
        float axis=min(len,max(0,-radial(a,h)/max(.0001f,radial(h,h))));
        V closest=madd(a,h,axis);
        float pin=mat.uv[3]*smooth(65,74,closest.y)*(1-smooth(3,10,__builtin_sqrtf(radial(closest,closest))));
        float path=max(0,min(74,(q.outside.y+49)/max(.01f,-q.exitRay.y)));
        V target=madd(q.outside,q.exitRay,path);
        if(mat.uv[2]>0){
            float ground=max(0,min(len,(a.y-6)/max(.001f,-h.y)));
            V content=madd(a,h,ground);
            float wet=(1-smooth(13,23,content.y))*(1-smooth(mat.uv[2],mat.uv[2]+7,__builtin_sqrtf(radial(content,content))));
            target=mix(target,content,wet);
        }
        V rel=mul(sub(mix(target,closest,pin),local),.001f);
        float z=dot(rel,f.front),inv=w/max(.001f,1+w*z);
        dx=(f.f*dot(rel,f.right)-z*(x+.5f-.5f*f.w))*inv;
        dy=(-f.f*dot(rel,f.up)-z*(y+.5f-.5f*f.h))*inv;
        float scale=.024f*f.f*w,mag2=(dx*dx+dy*dy)/sq(scale);
        float fit=1/__builtin_sqrtf(1+mag2);
        dx*=fit;dy*=fit;
        glint=max(glint,.62f*smooth(.28f,4,mag2));
    }
    float blend=q.weight*(1-q.edge);
    *px+=blend*(x+dx-*px);
    *py+=blend*(y+dy-*py);
    float t=.69f*glint*q.weight;
    V tint=prod(*color,vec(.54f,.66f,.69f));
    *color=mix(*color,tint,t);
    *opacity+=t*(1-*opacity);
}
// Frasco de Mariotte. Dos cilindros concéntricos de vidrio y una
// cámara de aire sobre el agua. Las cotas del perfil están en mm.
typedef struct {
    V at,inside,axis,back,beyond,outside;
    float height,weight,wet,rim,half;
} Column;
static inline Column enterColumn(V p,V i,float level){
    const float r=59.43f,a=56.32f,delta=r*r-a*a;
    Column path={0};
    float weight=smooth(501,509,p.y)*(1-smooth(712,723,p.y))*smooth(.08f,.36f,radial(i,i));
    if(weight<=0)return path;
    V n=unit(vec(p.x,0,p.z));
    p.x=r*n.x;p.z=r*n.z;
    V glass=snell(i,n,1/GLASS_N);
    float b=-radial(p,glass),t=delta/(b+__builtin_sqrtf(max(0,b*b-radial(glass,glass)*delta)));
    path.at=madd(p,glass,t);
    V front=mul(vec(path.at.x,0,path.at.z),1/a);
    path.height=path.at.y-level;
    path.wet=path.height<0;
    float eta=GLASS_N/(path.wet?1.333f:1);
    V mid=path.inside=snell(glass,front,eta);
    path.weight=weight;
    float ca=-dot(mid,front);
    path.rim=1-smooth(.027f,.284f,ca);
    if(ca<=0)return path;
    // En el aire y en el agua se conserva n·sen θ. En el cruce
    // por el eje la imagen del tubo tiene aumentos distintos.
    path.half=a*ca/max(.0001f,radial(mid,mid));
    path.axis=madd(path.at,mid,path.half);
    path.back=madd(path.axis,mid,path.half);
    V rear=mul(vec(-path.back.x,0,-path.back.z),1/a);
    V through=snell(mid,rear,1/eta);
    b=radial(path.back,through);
    t=delta/(b+__builtin_sqrtf(b*b+radial(through,through)*delta));
    path.beyond=madd(path.back,through,t);
    path.outside=snell(through,mul(vec(-path.beyond.x,0,-path.beyond.z),1/r),GLASS_N);
    return path;
}
static inline void columnCoat(V *color,float *alpha,V tone,float weight){
    float a=weight*(1-*alpha);
    *alpha+=a;
    *color=mix(*color,tone,a/max(.00001f,*alpha));
}
static void mariotte(int x,int y,float w,V p,V eye,V *color,float *opacity,float *px,float *py){
    V local=mul(sub(p,mat.pos),1000);
    if(local.y<=501||local.y>=723)return;
    Column u=enterColumn(local,mul(eye,-1),mat.uv[2]);
    if(u.weight<=0)return;
    float film=u.rim*u.weight;
    if(film>0)columnCoat(color,opacity,vec(.095f,.177f,.193f),.85f*film);
    if(u.rim>=1)return;
    float radius=__builtin_sqrtf(radial(u.axis,u.axis));
    float pixel=min(1.63f,max(.19f,1000/(w*f.f)));
    float fill=1-smooth(-.62f*pixel,.62f*pixel,u.height);
    float weight=u.weight*(1-u.rim);
    columnCoat(color,opacity,mul(vec(.455f,.66f,.722f),.65f+.35f*f.roomLight),.103f*weight*fill);
    // El tubo y las burbujas se muestrean cerca del eje. Para la
    // abrazadera se desplaza el plano hacia la pared posterior.
    V hit=mix(u.axis,u.beyond,(1-.49f*fill)*smooth(17,34,radius));
    float over=u.back.y-mat.uv[2];
    float cross=smooth(-pixel,pixel,over*(u.wet?1:-1));
    float len=min(2*u.half,absf(u.height)/max(.0001f,absf(u.inside.y)));
    if(cross>0){
        V surface=madd(u.at,u.inside,len);
        hit=mix(hit,surface,cross);
        V refl=vec(u.inside.x,-u.inside.y,u.inside.z);
        V tone=madd(vec(.047f,.082f,.093f),room(refl),.86f*f.roomLight/255);
        float glancing=1-absf(u.inside.y),reflect=u.wet?1:.0204f+.9796f*glancing*sq(sq(glancing));
        columnCoat(color,opacity,tone,weight*cross*(.12f+.55f*reflect));
    }
    V rel=mul(sub(hit,local),.001f);
    float z=dot(rel,f.front),inv=w/max(.001f,1+w*z);
    float dx=(f.f*dot(rel,f.right)-z*(x+.5f-.5f*f.w))*inv;
    float dy=(-f.f*dot(rel,f.up)-z*(y+.5f-.5f*f.h))*inv;
    float limit=min(1,min(min(x,f.w-1-x)/(absf(dx)+2),min(y,f.h-1-y)/(absf(dy)+2)));
    *px+=weight*(x+dx*limit-*px);*py+=weight*(y+dy*limit-*py);
    // El perímetro refleja el laboratorio y enmascara el límite
    // del fondo en pantalla. El centro permanece transparente.
    float outer=smooth(19,43,radius);
    float side=outer*fill*(1-cross);
    if(side>0){
        V wall=madd(vec(.024f,.057f,.065f),room(u.outside),.924f*f.roomLight/255);
        columnCoat(color,opacity,wall,weight*side*(.317f+.55f*smooth(38,46.2f,radius)));
    }
    // Perfil cóncavo en el contacto. La cota central del agua se
    // calcula por volumen, descontando el radio del tubo de aire.
    float dark=1-smooth(.09f,.47f+.58f*pixel,absf(u.height+.32f));
    float line=1-smooth(.06f,.53f+.41f*pixel,absf(u.height-1.08f));
    columnCoat(color,opacity,vec(.068f,.128f,.148f),.86f*dark*weight);
    columnCoat(color,opacity,vec(.803f,.944f,.976f),.8f*line*weight);
}

#undef GLASS_N
#undef SLOPE
#undef BASE_R
#undef THICK

// Coeficientes de Fresnel de una burbuja o una gota, sin polarizador.
static inline V droplet(float a,V r,float *alpha){
    float ratio=mat.eta?1.333f:.7502f;
    float ct=__builtin_sqrtf(max(0,1-sq(ratio)*(1-a*a)));
    float rs=(ratio*a-ct)/max(.0001f,ratio*a+ct);
    float rp=(a-ratio*ct)/max(.0001f,a+ratio*ct);
    float fresnel=.5f*(rs*rs+rp*rp);
    float glow=smooth(.828f,.968f,dot(r,vec(-.44f,.81f,.39f)));
    V light=mul(room(r),1.f/255.f);
    float spec=glow+.84f*smooth(.68f,.964f,light.y);
    V c=mix(vec(.12f,.286f,.376f),vec(.739f,.904f,.964f),smooth(-.76f,.045f,-r.y));
    c=mix(c,madd(vec(.074f,.074f,.074f),light,.93f),.41f+.47f*fresnel);
    c=madd(c,vec(.104f,.134f,.16f),sq(1-a));
    *alpha=min(.986f,(mat.eta?.193f:.684f)+.715f*fresnel+spec);
    return mul(madd(c,white,spec),255);
}
static inline void capillaryWave(V *n,V p,V wave,float gain){
    if(gain<=0)return;
    float dx=p.x-wave.x,dz=p.z-wave.y,r=__builtin_sqrtf(dx*dx+dz*dz);
    float s=(r-1.23f*wave.z)*.086f;
    float k=gain*turnSin((r-wave.z)*.10f)/((1+sq(s*s))*max(1,r));
    n->x+=k*dx;n->z+=k*dz;
}

static inline V glassPanel(int x,int y,float w,V normal,float *alpha,int full){
    Window *cache=0;
    int slot=y*f.w+x-pane.start;
    U32 token=pane.key;
    V ray=basis(f.right,f.up,f.front,(x+.5f-.5f*f.w)/f.f,(.5f*f.h-y-.5f)/f.f,1);
    if(mat.mode==WALL&&pane.fixed){
        cache=pane.table+slot;token=pane.first;
    }else if(mat.mode==WALL&&full&&token&&(U32)slot<(U32)pane.count){
        if(mat.flags&MARIOTTE){
            // Pendiente axial máxima en aire. En vidrio o agua la
            // refracción solo la reduce. Se reservan 3 mm para el
            // menisco y el antialias. Cada triángulo dispone de tres
            // claves consecutivas, una para seco y otra para mojado.
            float dy=1000*(f.eye.y-mat.pos.y+ray.y/w)-mat.uv[2];
            float span=126*ray.y/__builtin_sqrtf(max(.000001f,radial(ray,ray)));
            if(dy+max(0,span)<-3)token++;
            else if(dy+min(0,span)<=3)token=0;
        }
        if(token)cache=pane.table+slot;
        if(cache&&cache->key==token){
            *alpha=1;
            return mix(rgb(sample(f.under,cache->x,cache->y)),cache->tint,cache->weight);
        }
    }
    V p=madd(f.eye,ray,1/w),eye=mul(unit(ray),-1);
    if(mat.mode==WAVES&&(mat.flags&MARIOTTE)){
        V u=mul(sub(p,mat.pos),1000);
        capillaryWave(&normal,u,values(mat.uv),mat.uv[3]);
        capillaryWave(&normal,u,mat.emission,mat.eta);
    }else if(mat.mode==WAVES&&mat.eta>0){
        V u=mul(p,1000),s=vec(u.x+13,0,u.z+52);
        float d=norm(s),t=mat.meniscus;
        float k=.056f*turnSin(.25f+.159154943f*(d*.41f-t*4.2f))/((1+.013f*d)*max(.0001f,d));
        normal.x+=mat.eta*(k*s.x+.015f*turnSin(.159154943f*(u.x*.11f+u.z*.16f-t*1.41f)));
        normal.z+=mat.eta*(k*s.z+.015f*turnSin(.25f+.159154943f*(u.z*.21f-t*3.1f)));
    }
    V n=unit(normal);
    if(dot(n,eye)<0)n=mul(n,-1);
    float a=sat(dot(n,eye)),b=1-a;
    V r=madd(mul(eye,-1),n,2*a);
    float k=b*b*lerp(1,b,sat(mat.extra[3]-2));
    if(mat.mode==PEARL){
        if(mat.eta)include(&motion.now,x,y);
        return droplet(a,r,alpha);
    }
    V h=reflectedLab(r);
    if(f.power>0){
        float dotL=sat(dot(r,unit(sub(f.bulb,p))));
        h=madd(h,f.shine,f.power*(6*smooth(.955f,.9999f,dotL)+1.2f*sq(sq(sq(sq(dotL))))));
    }
    float g=smooth(.43f,3.7f,max(h.x,max(h.y,h.z)))*.78f*mat.extra[2];
    float opacity=min(.96f,mat.extra[0]*(.72f+.75f*b)+k*mat.extra[1]*1.78f+g);
    V edge=mul(mat.base,.24f+.4f*smooth(0,.22f,a));
    V c=mix(mix(mat.base,madd(mul(mat.base,.31f),h,.56f),.37f),edge,smooth(.04f,.77f,k));
    c=mix(c,vec(sat(h.x),sat(h.y),sat(h.z)),sat(1.65f*g));
    if(mat.mode==WAVES){*alpha=opacity;return mul(c,255);}
    float water=mat.meniscus;
    if(water>0&&p.y<water+.00115f){
        float side=smooth(.72f,.93f,__builtin_sqrtf(n.x*n.x+n.z*n.z));
        float corner=side*smooth(.01f,.55f,absf(2*n.x*n.z));
        float wet=1-smooth(water-.001f,water+.0008f,p.y);
        float seam=side*(1-smooth(0,.00115f,absf(water-p.y)));
        float strength=(.095f+.31f*corner+.18f*(1-smooth(.008f,.015f,p.y)))*wet;
        V other=unit(madd(n,vec(n.z,0,-n.x),.054f));
        V light=reflectedLab(madd(mul(eye,-1),other,2*dot(eye,other)));
        float t=min(.68f,strength*(.38f+.58f*dot(light,vec(.18f,.65f,.17f)))+.59f*seam);
        V tint=prod(vec(.69f,.85f,.89f),madd(mul(white,.27f),light,.79f));
        c=mix(c,vec(sat(tint.x),sat(tint.y),sat(tint.z)),t/max(.001f,t+opacity));
        opacity+=t*(1-opacity);
    }
    // Espesor real del recipiente. El punto de salida en la cara opuesta
    // determina qué porción del fondo queda detrás de esta muestra.
    float eta=mat.eta,ct=__builtin_sqrtf(max(0,1-sq(eta)*(1-a*a)));
    V bend=madd(mul(eye,1-eta),n,eta*a-ct);
    float scale=mat.uv[0]*f.f*w/max(.6f,ct);
    float px=x,py=y;
    if(mat.uv[1]>0)dewar(p,eye,&c,&opacity,&px,&py);
    if(mat.uv[1]<0)coldCup(p,&c,&opacity,&px,&py,mat.uv[0]*f.f*w);
    px+=scale*dot(bend,f.right);py-=scale*dot(bend,f.up);
    if(mat.flags&MARIOTTE)mariotte(x,y,w,p,eye,&c,&opacity,&px,&py);
    if(mat.flags&ERLEN)flaskView(x,y,w,p,eye,&c,&opacity,&px,&py);
    V tinta=mul(c,255);
    if(cache&&(!water||p.y<.128f||p.y>.135f)){
        *cache=(Window){token,tinta,opacity,px,py};
    }
    *alpha=1;
    return mix(rgb(sample(f.under,px,py)),tinta,opacity);
}
// Rayo que atraviesa la varilla en la versión sin WebGL. Se mide en mm
// desde el eje del termómetro. Reutiliza el sombreado de la cara de vidrio.
static inline V capillary(int x,int y,float w,V film,float *alpha,float u0,float v0){
    V ray=basis(f.right,f.up,f.front,(x+.5f-.5f*f.w)/f.f,(.5f*f.h-y-.5f)/f.f,1);
    V p=mul(madd(sub(f.eye,mat.pos),ray,1/w),1000);
    if(mat.flags&WETSTEM){
        p=vec(mat.uv[0]*turnSin(u0),v0,mat.uv[0]*turnSin(u0+.25f));
        ray=madd(sub(mat.pos,f.eye),p,.001f);
    }
    if(p.y<mat.uv[2]||p.y>mat.uv[3])return film;
    V n=unit(vec(p.x,0,p.z)),d=unit(ray);
    float rad=mat.uv[0],r=mat.uv[1],eta=mat.eta,t=dot(n,d);
    V dir=madd(mul(d,eta),n,-(eta*t+__builtin_sqrtf(max(0,1-sq(eta)*(1-t*t)))));
    float q=1/max(.0001f,sq(dir.x)+sq(dir.z)),root=__builtin_sqrtf(q);
    float near=-rad*q*dot(n,dir);
    float wet=mat.meniscus-p.y-dir.y*near;
    float b=rad*(dir.x*n.z-dir.z*n.x)*root;
    float px=max(.006f,480/(w*f.f)),u=max(-1,min(1,b/r)),look=-dir.z*root;
    float path=__builtin_sqrtf(max(0,1-u*u));
    float glow=1-smooth(r*1.31f-px,r*1.43f+px,absf(b));
    float limb=min(1,absf((n.z*d.x-n.x*d.z))/__builtin_sqrtf(max(.0001f,1-sq(d.y))));
    float edge=1-smooth(0,.116f,absf(limb-.828f));
    // En macro, los extremos pueden verse rasantes aunque el menisco
    // esté de frente. Acotar la contribución interpolada de Fresnel con
    // el ángulo local evita que el reflejo tape la columna de líquido.
    *alpha=min(*alpha,.095f+.84f*sq(1-sat(absf(t))));
    float shade=1-.18f*edge-.16f*smooth(.625f,.853f,limb);
    V core=mul(vec(231,231,219),shade*(1+.05f*dir.x));
    core=mix(core,vec(103,114,112),.6f*glow);
    if(absf(b)<r+px){
        float tilt=px/(max(.26f,__builtin_sqrtf(max(0,1-d.y*d.y))));
        float fill=smooth(-tilt,tilt,wet+.97f*r*(1-path));
        V red=vec(74+131*path,5+7*path,6+7*path);
        red=madd(red,vec(71,57,44),1-smooth(0,.21f,absf(u+.54f)));
        red=mul(red,.66f+.34f*smooth(-.02f,r,wet));
        V dye=mix(vec(235,236,224),red,fill);
        core=mix(core,dye,1-smooth(r-px,r+px,absf(b)));
    }
    V reflected=madd(d,n,-2*t);
    float glare=.38f*(1-smooth(.011f,.109f,absf(reflected.x+.916f)));
    glare+=.23f*(1-smooth(.026f,.119f,absf(reflected.x-.992f)));
    glare+=.37f*(1-smooth(0,.029f,absf(limb-.867f)));
    core=mix(core,vec(253,255,255),glare);
    core=mix(vec(209,213,201),core,smooth(-.32f,.08f,look));
    float e=(-.51f-n.z*rad)/(absf(dir.z)<1e-5f?1e-5f:dir.z);
    float opal=(e>=0&&e<=2*near)?1-smooth(.775f*rad,.83f*rad,absf(n.x*rad+e*dir.x)):0;
    float mask=max(opal,glow*smooth(-.42f,.05f,look)),k=mask*(1-*alpha);
    *alpha+=k;
    return mix(film,core,k/max(.0001f,*alpha));
}
// Los mismos planos de fractura de hielo.js sirven para localizar la
// salida del rayo en coordenadas del grano. Las normales no se vuelven
// a rotar en cada fragmento. Los planos están en mm y la vista en m.
static struct {const float *hull;int count;V x,y,z;float scale;} chip;
static inline V worldDir(V v){return basis(chip.x,chip.y,chip.z,v.x,v.y,v.z);}
static inline V localDir(V v){return vec(dot(v,chip.x),dot(v,chip.y),dot(v,chip.z));}
static inline float shoulder(float x){
    float above=max(0,x-.83f);
    return min(.83f,x)+above/(1+4.74f*above);
}
static inline V crystal(int x,int y,float w,V n,float occlusion){
    V r=basis(f.right,f.up,f.front,(x+.5f-.5f*f.w)/f.f,(.5f*f.h-y-.5f)/f.f,1);
    V p=madd(f.eye,r,1/w),v=mul(unit(r),-1);
    V q=mul(localDir(sub(p,mat.pos)),1000/chip.scale);
    V eye=localDir(v),tint=mat.base;
    float u=absf(n.x)>max(absf(n.y),absf(n.z))?q.z:q.x;
    float t=absf(n.y)>max(absf(n.x),absf(n.z))?q.z:q.y;
    u+=tint.x*51;t+=tint.y*51;
    float wet=mat.eta,h=1000*(p.y-mat.extra[0]);
    float water=1-smooth(-.18f,.15f,h),frost=(1-water)*(1-.56f*wet);
    float pixels=chip.scale*.001f*f.f*w;
    float resolve=sat(pixels*.54f);
    V micro=mul(madd(grain(u*.0174f,t*.0174f),white,-.5f),resolve);
    V flaws=mul(madd(grain(u*.0038f,t*.0038f),white,-.5f),sat(1.7f*pixels));
    V N=unit(madd(n,madd(mul(micro,.164f),flaws,.085f),.36f+.73f*frost));
    float cosine=sat(dot(N,eye)),eta=lerp(1,1.333f,water)/1.309f;
    float k=1-eta*eta*(1-cosine*cosine);
    V ray=madd(mul(eye,-eta),N,eta*cosine-__builtin_sqrtf(max(0,k)));
    float distance=32,seam=8;
    V back=mul(n,-1);
    if(pixels<.86f||mat.rough>0){
        // En movimiento o por debajo de un píxel por mm solo se usa la
        // anchura media. Se mantiene la mezcla con el fondo sumergido.
        distance=5.1f;
    }else{
        const float *plane=chip.hull;
        for(int i=0;i<chip.count;i++,plane+=4){
            V b=values(plane);
            float d=plane[3]-dot(q,b),a=dot(ray,b);
            if(a>.001f&&d<distance*a){distance=max(0,d)/a;back=b;}
            if(dot(n,b)<.997f)seam=min(seam,d);
        }
    }
    distance*=chip.scale;
    V path=worldDir(ray);
    float exit=h+path.y*distance;
    float ratio=1.309f/lerp(1.333f,1,smooth(-.18f,.15f,exit));
    float c=sat(dot(ray,back)),j=1-sq(ratio)*(1-c*c);
    V out=j<0?madd(ray,back,-2*c):madd(mul(ray,ratio),back,__builtin_sqrtf(j)-ratio*c);
    V behind=worldDir(out),mirror=worldDir(madd(mul(eye,-1),N,2*dot(eye,N)));
    float wall=room(mirror).y/255,inside=room(behind).y/255;
    V key=vec(-.43f,.815f,.39f),S=worldDir(N);
    float rim=1-cosine,edge=(1-smooth(.008f,.142f,seam*chip.scale))*(.73f+.58f*micro.y);
    float sparkle=smooth(.954f,.999f,dot(mirror,key))+.61f*smooth(.78f,.97f,wall);
    float glint=smooth(.941f,.998f,dot(behind,key))+.47f*smooth(.72f,.94f,inside);
    float radius=1000*__builtin_sqrtf(sq(p.x-mat.extra[2])+sq(p.z-mat.extra[3]));
    float depth=sat((mat.extra[1]-p.y)*48)*max(.24f,sat((36-radius)*.073f));
    float shade=smooth(.04f,1.21f,occlusion);
    float scattered=.791f-.13f*depth+.184f*(tint.x-.45f)+.126f*dot(S,key)+.062f*S.y;
    float vein=1-smooth(.006f,.148f,absf(flaws.x+.112f*micro.y));
    float dust=.232f*micro.x+.261f*flaws.y+.067f*vein;
    float light=.625f+.417f*inside+.125f*behind.y+.05f*glint;
    float a=lerp(light,scattered,.32f+.23f*tint.z+.18f*frost)+dust*(.32f+.51f*frost);
    a+=.26f*(wall-.38f)+.083f*rim*rim+.034f*edge;
    a+=.071f*(.53f-tint.y)+.124f*tint.z*frost-.071f*water-.047f*wet-(.127f+.079f*frost)*shade;
    V ice=mul(mix(vec(.936f,.966f,1),vec(1,.992f,.977f),tint.y),a);
    if(water>0&&wet>0){
        V dev=madd(mul(add(path,v),distance),add(behind,v),.64f);
        float gain=.001f*f.f*w;
        V base=mul(rgb(sample(f.under,x+dot(dev,f.right)*gain,y-dot(dev,f.up)*gain)),1/255.f);
        float transmission=water*(.37f+.39f*wet)*(.96f-.36f*tint.z-.13f*edge);
        ice=mix(ice,base,transmission*(1-smooth(.52f,1,rim)));
    }
    ice=madd(ice,white,(.41f*sparkle+.121f*glint+.051f*edge*edge)*(1-.63f*water)*(1-.41f*shade));
    if(k<0)ice=mix(ice,mul(white,.51f+.45f*wall),.81f);
    return mul(vec(shoulder(ice.x),shoulder(ice.y),shoulder(ice.z)),255);
}
static void triangle(Vert a,Vert b,Vert c){
    float det=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
    if((!mat.side&&det>=0)||(mat.side==1&&det<=0)||absf(det)<1.e-7f)return;
    const int multi=f.multi;
    const float offset=multi?.125f:0,band=offset*3;
    float minX=max(f.x0+.5f,min(a.x,min(b.x,c.x))-band),minY=max(f.y0+.5f,min(a.y,min(b.y,c.y))-band);
    float maxX=min(f.x1-.5f,max(a.x,max(b.x,c.x))+band),maxY=min(f.y1-.5f,max(a.y,max(b.y,c.y))+band);
    if(minX>maxX||minY>maxY)return;
    int x0=(int)__builtin_ceilf(minX-.5f),y0=(int)__builtin_ceilf(minY-.5f);
    int x1=(int)(maxX-.5f),y1=(int)(maxY-.5f);
    if(x1<x0||y1<y0)return;
    float inv=1/det;
    float ux=(c.y-a.y)*inv,uy=(a.x-c.x)*inv;
    float vx=(a.y-b.y)*inv,vy=(b.x-a.x)*inv;
    Img tex=mip(a,b,c,absf(det));
    int flags=mat.flags;
    // Cuatro muestras de cobertura en cuadrícula girada. El color y la
    // textura se evalúan una sola vez en el centroide de la zona cubierta.
    // El búfer Z sí conserva la profundidad de cada muestra, para que una
    // raya fina tras vidrio siga visible incluso entre dos triángulos.
    const float du=(ux+3*uy)*offset,eu=(3*ux-uy)*offset;
    const float dv=(vx+3*vy)*offset,ev=(3*vx-vy)*offset;
    const float ds=-du-dv,es=-eu-ev;
    const float ru=max(absf(du),absf(eu));
    const float rv=max(absf(dv),absf(ev));
    const float rs=max(absf(ds),absf(es));
    const float dz=(b.q-a.q)*du+(c.q-a.q)*dv,ez=(b.q-a.q)*eu+(c.q-a.q)*ev;
    // Las tapas, índices y mandos redondos tienen sectores muy estrechos.
    // Acotar cada fila antes de evaluar los atributos de sus fragmentos.
    int thin=(x1-x0)>11&&(x1-x0)*(y1-y0)>absf(det)*1.8f;
    float wx=-(ux+vx);
    const float pu=ux?1/ux:0,pv=vx?1/vx:0,pw=wx?1/wx:0;
    for(int y=y0;y<=y1;y++){
        float p=(x0+.5f-a.x)*ux+(y+.5f-a.y)*uy;
        float q=(x0+.5f-a.x)*vx+(y+.5f-a.y)*vy;
        int first=x0,last=x1;
        if(thin){
            float lo=0,hi=x1-x0;
            if(ux>0)lo=max(lo,(-p-ru)*pu);else if(ux<0)hi=min(hi,(-p-ru)*pu);
            if(vx>0)lo=max(lo,(-q-rv)*pv);else if(vx<0)hi=min(hi,(-q-rv)*pv);
            if(wx>0)lo=max(lo,(p+q-1-rs)*pw);else if(wx<0)hi=min(hi,(p+q-1-rs)*pw);
            if(lo>hi+.0001f)continue;
            first=x0+(int)lo;last=x0+(int)max(0,hi);
        }
        // Calcular las coordenadas respecto al triángulo, también cuando
        // solo se vuelve a pintar un rectángulo de la pantalla.
        float pt=(y+.5f-a.y)*uy,qt=(y+.5f-a.y)*vy;
        int i=y*f.w+first;
        for(int x=first;x<=last;x++,i++){
            p=(x+.5f-a.x)*ux+pt;q=(x+.5f-a.x)*vx+qt;
            float s=1-p-q;
            if(p < -ru||q < -rv||s < -rs)continue;
            int k=multi?4*i:i;
            int mask=15;
            float w=a.q*s+b.q*p+c.q*q,z=w+mat.bias;
            if(multi){
                if(p<ru||q<rv||s<rs){
                    mask=(p>=-du&&q>=-dv&&s>=-ds)
                        |((p>=du&&q>=dv&&s>=ds)<<1)
                        |((p>=-eu&&q>=-ev&&s>=-es)<<2)
                        |((p>=eu&&q>=ev&&s>=es)<<3);
                    if(!mask)continue;
                }
                if(flags&TEST){
                    float *d=f.z+k;
                    mask&=(z+dz>=d[0])|((z-dz>=d[1])<<1)|((z+ez>=d[2])<<2)|((z-ez>=d[3])<<3);
                    if(!mask)continue;
                }
                if(mask!=15){
                    float a0=(mask&1)-((mask>>1)&1),a1=((mask>>2)&1)-(mask>>3);
                    float invN=1.f/__builtin_popcount(mask);
                    p+=(a0*du+a1*eu)*invN;
                    q+=(a0*dv+a1*ev)*invN;
                    s=1-p-q;
                    w+=(a0*dz+a1*ez)*invN;
                }
            }else if((flags&TEST)&&z<f.z[k])continue;
            if(flags&TOPFACE){
                // El borde superior tiene cuatro arcos de 22 mm. El
                // recorte rectangular ya ha descartado los lados rectos.
                V ray=basis(f.right,f.up,f.front,x+.5f-.5f*f.w,.5f*f.h-y-.5f,f.f);
                if(ray.y>=0)continue;
                V hit=madd(f.eye,ray,(mat.water-f.eye.y)/ray.y);
                float dx=max(0,absf(hit.x)-.0501f-.05f*mat.water);
                float dy=max(0,absf(hit.z)-.10605f-.05f*mat.water);
                if(dx*dx+dy*dy>=.022f*.022f)continue;
            }
            float alpha=a.a*s+b.a*p+c.a*q;
            V col=vec(a.r*s+b.r*p+c.r*q,a.g*s+b.g*p+c.g*q,a.b*s+b.b*p+c.b*q);
            if(tex.pix){
                float u=(a.u*s+b.u*p+c.u*q)/w,v=(a.v*s+b.v*p+c.v*q)/w;
                if(flags&REPEAT)u=fract(u);
                if(flags&REPEATT)v=fract(v);
                U32 t=sample(tex,u*tex.w-.5f,v*tex.h-.5f);
                if(flags&(CELL|LINER)){
                    V dye=mul(rgb(t),.003921569f);
                    V ink=vec(linear(dye.x),linear(dye.y),linear(dye.z));
                    if(flags&CELL){
                        col=madd(prod(col,ink),mix(warm,white,sat(f.dimming)),alpha);
                        alpha=mat.opacity;
                    }else col=add(col,prod(mat.emission,ink));
                    col=develop(col);
                }else col=mul(prod(col,rgb(t)),.003921569f);
                alpha*=((t>>24)*.003921569f);
            }else if(mat.mode==STREAM){
                float u=(a.u*s+b.u*p+c.u*q)/w;alpha*=1-smooth(.17f,1,absf(u));
            }else if(mat.mode==RIPPLE){
                float u=(a.u*s+b.u*p+c.u*q)/w-.5f,v=(a.v*s+b.v*p+c.v*q)/w-.5f;
                float r=__builtin_sqrtf(sq(u)+sq(v))*51;
                const float *t=mat.extra;
                float slope=wave(r,t[0])+.84f*wave(r,t[1])+.79f*wave(r,t[2]);
                alpha*=t[3]*absf(slope)*(1-smooth(17,25,r));
                if(slope<0)col=vec(15,57,79);
            }else if(mat.mode==STEM)col=capillary(x,y,w,col,&alpha,(a.u*s+b.u*p+c.u*q)/w,(a.v*s+b.v*p+c.v*q)/w);
            else if(mat.mode>=WALL)col=glassPanel(x,y,w,col,&alpha,mask==15);
            else if(mat.mode==SHELL||mat.mode==BLOWN){
                float u=0,v=0;
                if(mat.eta>0){
                    u=(a.u*s+b.u*p+c.u*q)/w;
                    v=(a.v*s+b.v*p+c.v*q)/w;
                }
                col=blown(x,y,col,&alpha,u,v);
                if(mat.mode==SHELL)col=hollow(x,y,w,col,&alpha);
            }
            else if(mat.mode==ICE&&mat.grain.pix)col=crystal(x,y,w,col,(a.u*s+b.u*p+c.u*q)/w);
            else if(flags&ROUGH)col=mul(col,1+.054f*noise(x,y));
            if(alpha<mat.alphaTest||alpha<.001f)continue;
            if(!multi){
                if(flags&WRITE)f.z[k]=z;
                cover(k,col,alpha);
            }else{
                if(flags&WRITE){
                    float *d=f.z+k;
                    if(mask&1)d[0]=z+dz;
                    if(mask&2)d[1]=z-dz;
                    if(mask&4)d[2]=z+ez;
                    if(mask&8)d[3]=z-ez;
                }
                if(alpha>.998f&&!(flags&ADD)){
                    U32 o=pack(col),*d=f.rgba+k;
                    if(mask&1)d[0]=o;
                    if(mask&2)d[1]=o;
                    if(mask&4)d[2]=o;
                    if(mask&8)d[3]=o;
                }else{
                    if(mask&1)cover(k,col,alpha);
                    if(mask&2)cover(k+1,col,alpha);
                    if(mask&4)cover(k+2,col,alpha);
                    if(mask&8)cover(k+3,col,alpha);
                }
            }
        }
    }
}
// Intersección con el plano de recorte. Una arista que cruza el ojo no
// arrastra el plano de fondo ni genera triángulos invertidos al ampliar.
static Vert cut(Vert a,Vert b){
    float t=(f.near-a.z)/(b.z-a.z);
    Vert c={lerp(a.x,(b.x-.5f*f.w)*b.z,t),lerp(a.y,(b.y-.5f*f.h)*b.z,t),f.near,0,
        lerp(a.r,b.r,t),lerp(a.g,b.g,t),lerp(a.b,b.b,t),lerp(a.a,b.a,t),
        lerp(a.u,b.u*b.z,t),lerp(a.v,b.v*b.z,t)};
    project(&c);return c;
}
static void clipped(Vert a,Vert b,Vert c){
    if(!a.q&&!b.q&&!c.q)return;
    Vert v[3]={a,b,c},out[4];int n=0;
    for(int i=0;i<3;i++){
        Vert m=v[i],k=v[(i+1)%3];
        if(m.q){
            out[n++]=m;
            if(!k.q)out[n++]=cut(k,m);
        }else if(k.q)out[n++]=cut(m,k);
    }
    triangle(out[0],out[1],out[2]);
    if(n>3)triangle(out[0],out[2],out[3]);
}
static inline int indexOf(const void *idx,int bytes,int i){
    if(!bytes)return i;
    if(bytes==2)return ((const U16 *)idx)[i];
    if(bytes==4)return (int)((const U32 *)idx)[i];
    return ((const U8 *)idx)[i];
}
static inline int samples(const Vert *a,const Vert *b,const Vert *c){
    if(!(a->q&&b->q&&c->q))return a->q||b->q||c->q;
    float det=(b->x-a->x)*(c->y-a->y)-(b->y-a->y)*(c->x-a->x);
    if((!mat.side&&det>=0)||(mat.side==1&&det<=0)||absf(det)<1.e-7f)return 0;
    float band=f.multi?.375f:0;
    float x0=max(f.x0+.5f,min(a->x,min(b->x,c->x))-band);
    float x1=min(f.x1-.5f,max(a->x,max(b->x,c->x))+band);
    if(__builtin_ceilf(x0-.5f)>x1-.5f)return 0;
    float y0=max(f.y0+.5f,min(a->y,min(b->y,c->y))-band);
    float y1=min(f.y1-.5f,max(a->y,max(b->y,c->y))+band);
    return __builtin_ceilf(y0-.5f)<=y1-.5f;
}
// Baño de calibración. Una imagen directa en el aire y, de cada parte
// sumergida, solo las porciones que se ven por la superficie libre o las
// paredes próximas. Las copias 5..7 representan el reflejo del fondo.
// Las distancias se expresan en metros, como en bano.js.
typedef struct {
    Vert v;
    V ray;
    float d[5];
    unsigned mask;
} Wet;
_Static_assert(sizeof(Wet)<=80,"Espacio de trabajo insuficiente");
typedef struct {V n;float k,air;} Plane;
static inline Plane wall(float nx,float nz){
    V n=vec(nx,-.05f*(absf(nx)+absf(nz)),nz);
    float s=1/norm(n),k=(.022f+absf(nx)*.0501f+absf(nz)*.10605f)*s;
    n=mul(n,s);
    return (Plane){n,k,dot(f.eye,n)-k};
}
// Cociente tan(theta agua) / tan(theta aire). Para cada altura aparente
// se busca el rayo que, al salir al aire, llega a la pupila.
static inline V virtualPoint(V p,Plane s){
    float depth=s.k-dot(p,s.n);
    V tangent=madd(sub(f.eye,p),s.n,-s.air-depth);
    float k=.77778f*dot(tangent,tangent),q=.75f,d=max(0,depth);
    // Mismo paso de Halley que en la vista acelerada. Cerca de la pared
    // el método de punto fijo no converge en tres iteraciones.
    int n=s.air>.35f*d?2:s.air>.025f*d?3:s.air>.00065f*d?5:7;
    for(int j=0;j<n;j++){
        float z=max(.000001f,s.air)+q*d;
        float inv=1/__builtin_sqrtf(1.77778f*z*z+k),u=z*inv;
        float e=q-u,g=d*k*inv*inv*inv,t=1-g;
        q=min(.75f,max(0,q-e*t/max(1.e-10f,t*t-2.66667f*e*g*d*u*inv)));
    }
    // Separar la proyección sobre la pared de la profundidad aparente.
    // Evita perder q por redondeo en una vista casi tangente.
    return madd(madd(p,s.n,depth),s.n,-q*depth);
}
static inline float tangentError(V p,float t,float sx,float sz,V *image,float *height){
    float r=1/__builtin_sqrtf(t*t+sq(1-t)),a=t*r,b=(1-t)*r;
    Plane s=wall(sx*a,sz*b);
    *image=virtualPoint(p,s);
    float u=s.air/max(.000001f,dot(sub(f.eye,*image),s.n));
    V h=mix(f.eye,*image,u);
    *height=h.y;
    return (h.x*sx-.0501f-.05f*h.y)*b-(h.z*sz-.10605f-.05f*h.y)*a;
}
static V arcImage(V p,float sx,float sz,float *margin,float *height){
    V left,right,image;
    float lo=0,hi=1,lh,rh;
    float a=tangentError(p,lo,sx,sz,&left,&lh);
    float b=tangentError(p,hi,sx,sz,&right,&rh);
    *margin=min(-a,b)+.0002f;
    if(a>0){*height=lh;return left;}
    if(b<0){*height=rh;return right;}
    // La pared redondeada de 22 mm forma una imagen invertida. Se
    // selecciona la tangente que pasa por el punto de salida del rayo.
    for(int j=0;j<5;j++){
        float m=(lo+hi)*.5f,y=tangentError(p,m,sx,sz,&image,height);
        if(y>0){hi=m;b=y;}else{lo=m;a=y;}
    }
    tangentError(p,lerp(lo,hi,-a/max(.000001f,b-a)),sx,sz,&image,height);
    return image;
}
static inline int immersed(V p,float h){
    float x=max(0,absf(p.x)-.0501f-.05f*p.y),z=max(0,absf(p.z)-.10605f-.05f*p.y);
    return p.y<h&&p.y>.009f&&x*x+z*z<.022f*.022f;
}
// Las cinco desigualdades son lineales antes de la división de
// perspectiva. Se recortan solo los triángulos que atraviesan un borde,
// incluidos los muy largos de la sonda. No se evalúan por píxel.
static void boundaryTriangle(const Wet *a,const Wet *b,const Wet *c,unsigned cuts){
    Wet out[2][9];
    const Wet *v[3]={a,b,c};
    for(int j=0;j<3;j++){
        Wet *p=&out[0][j];
        *p=*v[j];
        Vert *r=&p->v;
        if(!r->q)continue;
        r->x=(r->x-f.w*.5f)*r->z;
        r->y=(r->y-f.h*.5f)*r->z;
        r->u*=r->z;r->v*=r->z;
    }
    int row=0,n=3;
    while(cuts){
        int i=__builtin_ctz(cuts);
        cuts&=cuts-1;
        Wet *src=out[row],*dst=out[row^1],*last=src+n-1;
        int count=0;
        for(int j=0;j<n;j++){
            Wet *cur=src+j;
            float l=last->d[i],r=cur->d[i];
            if((l>=0)!=(r>=0)){
                float t=l/(l-r);
                Vert u=last->v,w=cur->v;
                Wet *p=dst+count++;
                p->v=(Vert){lerp(u.x,w.x,t),lerp(u.y,w.y,t),lerp(u.z,w.z,t),0,
                            lerp(u.r,w.r,t),lerp(u.g,w.g,t),lerp(u.b,w.b,t),lerp(u.a,w.a,t),
                            lerp(u.u,w.u,t),lerp(u.v,w.v,t)};
                for(int k=0;k<5;k++)p->d[k]=lerp(last->d[k],cur->d[k],t);
            }
            if(r>=0)dst[count++]=*cur;
            last=cur;
        }
        if(count<3)return;
        n=count;row^=1;
    }
    Wet *p=out[row];
    for(int j=0;j<n;j++){
        Vert *r=&p[j].v;
        if(r->z>=f.near)project(r);else r->q=0;
    }
    for(int j=2;j<n;j++){
        Vert u=p[0].v,v0=p[j-1].v,w=p[j].v;
        if(u.q&&v0.q&&w.q)triangle(u,v0,w);else clipped(u,v0,w);
    }
}
static inline void wetShading(Wet *v,int i,const float *normal,const U8 *ao,int face,int coil,int side){
    Vert *r=&v->v;
    if(r->a>=0)return;
    V p=vec(r->r,r->g,r->b),eye=unit(v->ray);
    V n=normal?unit(transform(mat.na,mat.nb,mat.nc,normal+3*i)):vec(0,1,0);
    if(side==1||(side==2&&dot(n,eye)<0))n=mul(n,-1);
    V color=mat.base;
    r->a=mat.opacity;
    if(mat.mode==BRDF){
        float ambient=ao?ao[3*i]*.003921569f:1;
        if(coil&&p.y<.06f){
            V w=madd(mul(eye,-1),n,2*dot(n,eye));
            float k=dot(w,unit(vec(p.x,0,p.z+.074f)));
            ambient*=.22f+.78f*smooth(.33f,.56f,absf(k)/max(.001f,absf(w.y)));
            ambient*=.32f+.68f*smooth(-.86f,-.38f,k);
        }
        color=coat(n,eye,p,ambient);
        if(face>=5)color=mix(vec(137.7f,158.1f,165.75f),color,.64f);
    }else if(mat.mode==PRINT){
        if(ao){color=vec(0,0,0);r->a*=1-ao[3*i]*.003921569f;}
    }else color=film(n,eye,p,&r->a);
    r->r=color.x;r->g=color.y;r->b=color.z;
}
static void waterImages(Wet *v,int count,int start,int end,const float *pos,const float *normal,const float *uv,
                        const U8 *ao,const void *index,int bytes,float h,unsigned faces,int coil){
    float sx=f.eye.x<0?-1:1,sz=f.eye.z<0?-1:1;
    Plane x=wall(sx,0),z=wall(0,sz),top={vec(0,1,0),h,f.eye.y-h};
    int side=mat.side,inside=immersed(f.eye,h);
    if(inside)faces=1;
    while(faces){
        int face=__builtin_ctz(faces);
        faces&=faces-1;
        int reflected=face>=5,corner=face==4||face==7;
        int panel=reflected?face-4:face;
        Plane s=panel==1?x:panel==2?z:top;
        if(corner?(x.air<=0||z.air<=0):(face&&s.air<=0))continue;
        mat.side=(face>=4&&face<=6&&side<2)?1-side:side;
        if(mat.mode==STEM&&face)mat.flags|=WETSTEM;
        if(panel==3){mat.flags|=TOPFACE;mat.water=h;}
        else mat.flags&=~TOPFACE;
        unsigned reject=31;
        for(int i=0;i<count;i++){
            Wet *o=v+i;
            Vert *r=&o->v;
            V p=add(mat.pos,transform(mat.a,mat.b,mat.c,pos+3*i));
            V img=p;
            float *d=o->d;
            d[0]=inside?1:face?h-p.y:p.y-h;
            d[1]=d[2]=d[3]=d[4]=1;
            if(reflected)img.y=.018f-img.y;
            if(corner){
                float height;
                img=arcImage(img,sx,sz,d+1,&height);
                d[2]=height-.009f;d[3]=h-height;
            }else if(face){
                img=virtualPoint(img,s);
                // Salida en coordenadas homogéneas. Las paredes de la
                // cubeta se abren cinco milímetros por cada diez cm.
                float w=s.k-dot(img,s.n),den=s.air+w;
                V q=madd(mul(f.eye,w),img,s.air);
                if(panel==3){
                    float dx=.0721f+.05f*h,dz=.12805f+.05f*h;
                    d[1]=dx*den-q.x;d[2]=dx*den+q.x;
                    d[3]=dz*den-q.z;d[4]=dz*den+q.z;
                }else{
                    float u=panel==1?q.z:q.x;
                    float edge=(panel==1?.10605f:.0501f)*den+.05f*q.y;
                    d[1]=q.y-.009f*den;d[2]=h*den-q.y;
                    d[3]=edge-u;d[4]=edge+u;
                }
            }
            o->mask=(d[0]<0)|((d[1]<0)<<1)|((d[2]<0)<<2)|((d[3]<0)<<3)|((d[4]<0)<<4);
            reject&=o->mask;
            V rel=sub(img,f.eye),ray=mul(rel,-1);
            if(face&&!corner&&mat.mode==BRDF){
                V n=s.n,u=unit(ray);
                float c=.75f*dot(u,n);
                ray=madd(mul(u,.75f),n,__builtin_sqrtf(.4375f+c*c)-c);
                if(reflected)ray.y=-ray.y;
            }else if(reflected)ray.y=-ray.y;
            o->ray=ray;
            r->x=dot(rel,f.right)*f.f;r->y=-dot(rel,f.up)*f.f;r->z=dot(rel,f.front);
            if(mat.flags&WETSTEM){
                r->u=uv?uv[i*2]:0;r->v=(p.y-mat.pos.y)*1000;
            }else{
                r->u=uv?uv[i*2]*mat.uv[0]+mat.uv[2]:0;
                r->v=uv?uv[i*2+1]*mat.uv[1]+mat.uv[3]:0;
            }
            r->r=p.x;r->g=p.y;r->b=p.z;r->a=-1;
            if(r->z>=f.near)project(r);else r->q=0;
        }
        if(reject)continue;
        for(int i=start;i+2<end;i+=3){
            int a=indexOf(index,bytes,i),b=indexOf(index,bytes,i+1),c=indexOf(index,bytes,i+2);
            if((U32)a>=(U32)count||(U32)b>=(U32)count||(U32)c>=(U32)count)continue;
            Wet *p=v+a,*q=v+b,*u=v+c;
            if((p->mask&q->mask&u->mask)||!samples(&p->v,&q->v,&u->v))continue;
            wetShading(p,a,normal,ao,face,coil,side);
            wetShading(q,b,normal,ao,face,coil,side);
            wetShading(u,c,normal,ao,face,coil,side);
            unsigned cuts=p->mask|q->mask|u->mask;
            if(cuts)boundaryTriangle(p,q,u,cuts);
            else if(p->v.q&&q->v.q&&u->v.q)triangle(p->v,q->v,u->v);
            else clipped(p->v,q->v,u->v);
        }
    }
}

// Para cada lote se reutiliza el bloque de vértices transformados.
API(mesh) void mesh(int pass,float *m,Vert *v,int count,int start,int end,
    float *pos,float *normal,float *uv,U8 *ao,float *heat,void *index,int bytes,
    U32 *pix,int w,int h,int levels,float height,unsigned faces,int coil){
    surface(m,pix,w,h,levels);
    if(mat.mode==ICE&&mat.grain.pix){
        chip.hull=heat;
        chip.count=(int)mat.meniscus;
        chip.x=unit(mat.a);chip.y=unit(mat.b);chip.z=unit(mat.c);
        chip.scale=max(norm(mat.a)*1000,1e-6f);
    }
    if(faces){
        waterImages((Wet *)v,count,start,end,pos,normal,uv,ao,index,bytes,height,faces,coil);
        return;
    }
    // 0 = escena, 1 = silueta, 2 = misma proyección de la escena.
    // 3 = iluminación a demanda, en los lotes grandes sin caché de vista.
    if(pass==3&&(count<86||mat.mode==STREAM||mat.mode==PRINT||mat.mode==RIPPLE))pass=0;
    if(pass!=2)vertices(v,count,pos,normal,uv,ao,heat,pass);
    for(int i=start;i+2<end;i+=3){
        int a=indexOf(index,bytes,i),b=indexOf(index,bytes,i+1),c=indexOf(index,bytes,i+2);
        if((U32)a>=(U32)count||(U32)b>=(U32)count||(U32)c>=(U32)count)continue;
        if(pass==3){
            if(!samples(v+a,v+b,v+c))continue;
            if(v[a].a<0)illuminate(v+a,a,normal,ao);
            if(v[b].a<0)illuminate(v+b,b,normal,ao);
            if(v[c].a<0)illuminate(v+c,c,normal,ao);
        }
        if(mat.mode==WALL)
            pane.key=pane.first&&v[a].q&&v[b].q&&v[c].q?pane.first+i:0;
        if(pass==1){
            silhouette(v[a],v[b],v[c]);
            if(f.cone)litSilhouette(v+a,v+b,v+c);
        }else if(v[a].q&&v[b].q&&v[c].q)triangle(v[a],v[b],v[c]);
        else clipped(v[a],v[b],v[c]);
    }
}

// Suavizado local de los escalones en siluetas oblicuas. No altera
// trazos rectos, caracteres finos ni el contenido del búfer de trabajo.
static inline int luma(U32 t){
    return ((t&255)+((t>>7)&510)+((t>>16)&255))>>2;
}
API(finish) void finish(U32 *out){
    restoreLayer();
    if(motion.clipped){f.x0=f.y0=0;f.x1=f.w;f.y1=f.h;}
    if(f.multi){
        const unsigned rb=0x00ff00ffu;
        for(int y=f.y0;y<f.y1;y++){
            int i=y*f.w+f.x0;
            for(int x=f.x0;x<f.x1;x++,i++){
                const U32 *t=f.rgba+4*i;
                U32 a=(t[0]&rb)+(t[1]&rb)+(t[2]&rb)+(t[3]&rb);
                U32 b=((t[0]>>8)&rb)+((t[1]>>8)&rb)+((t[2]>>8)&rb)+((t[3]>>8)&rb);
                out[i]=((a+0x20002u)>>2&rb)|(((b+0x20002u)>>2&rb)<<8);
            }
        }
        return;
    }
    for(int y=f.y0;y<f.y1;y++){
        int i=y*f.w+f.x0;
        for(int x=f.x0;x<f.x1;x++,i++){
            U32 *t=f.rgba+i,c=*t;
            out[i]=c;
            if(x<1||y<1||x>=f.w-1||y>=f.h-1)continue;
            int k=luma(c),l=luma(t[-1])-k,r=luma(t[1])-k;
            if((l<30&&l>-30&&r<30&&r>-30)||l*r>640)continue;
            int u=luma(t[-f.w])-k,d=luma(t[f.w])-k;
            if((u<30&&u>-30&&d<30&&d>-30)||u*d>640)continue;
            int dx=l*l>=r*r?-1:1,dy=u*u>=d*d?-f.w:f.w;
            int a=dx<0?l:r,b=dy<0?u:d;
            if(a*b<890)continue;
            int v=luma(t[dx+dy])-k;
            if(v*a<440&&v*b<440)continue;
            out[i]=bilinear(c,bilinear(t[dx],t[dy],128),78);
        }
    }
}
// Se reutiliza el búfer de salida para el fondo de los frascos. El resto
// de las prácticas no necesita copiarlo ni reservar otra imagen.
API(snapshot) void snapshot(U32 *out){
    f.under=(Img){out,f.w,f.h};
    if(out==f.rgba)return;
    if(f.multi)finish(out);
    else for(int y=f.y0;y<f.y1;y++){
        int i=y*f.w+f.x0;
        __builtin_memcpy(out+i,f.rgba+i,(f.x1-f.x0)*4);
    }
}
