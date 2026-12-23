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
enum {BRDF,PRINT,GLASS,ICE,FOAM,STREAM,DROP,RIPPLE,STEM,SHELL,BLOWN};
enum {WRITE=1,TEST=2,ADD=4,REPEAT=8,ROUGH=16,REPEATT=32};
typedef struct {
    V a,b,c,pos,na,nb,nc;
    int side,mode,flags,levels,level;
    float opacity,bias,alphaTest,metal,rough;
    V base,emission;
    float extra[4],uv[4],meniscus,eta,envGain;
    Img texture;
} Surface;
typedef struct {
    int w,h,x0,x1,y0,y1,spot,multi;
    float f,near,dark,power,dimming,edge,exposure,roomLight;
    V right,up,front,eye,key,bulb,paper,shine;
    Img lab,flux,metal,under;
    U32 *rgba,*table;
    float *z;
} Frame;
static Frame f;
static Surface mat;
static const V white={1,1,1},warm={1,.837f,.58f};

// Un mapa de alturas de 448 × 448 sobre el plano de trabajo. Nunca se
// recalcula al girar la cámara, solo al mover las piezas que dan sombra.
#define SIDE 448
#define STEP 216.f
static float shadow[SIDE*SIDE];
static V proj;
API(clearLight) void clearLight(void){
    for(int i=0;i<SIDE*SIDE;i++)shadow[i]=0;
}
API(configure) void configure(float *m,U32 *rgba,U32 *table,float *z,int x0,int y0,int x1,int y1,U32 *lab,int w,int h,
                             U32 *field,int fw,int fh,U32 *metal){
    f.right=values(m);f.up=values(m+4);f.front=mul(values(m+8),-1);f.eye=values(m+12);
    f.multi=m[38]!=0;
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
static inline V highlight(V ray,V lamp,float spread){
    float key=gloss(dot(ray,f.key),spread);
    float right=gloss(dot(ray,vec(.724f,.634f,-.27f)),spread);
    float back=gloss(dot(ray,vec(.29f,.42f,.86f)),spread);
    V c=vec(1.38f*key+.52f*right+.24f*back,1.3f*key+.59f*right+.24f*back,1.18f*key+.63f*right+.24f*back);
    if(f.power>0)c=madd(c,warm,f.power*4*gloss(dot(ray,lamp),.044f+spread*.5f));
    return c;
}
static inline V reflection(V ray,V eye,float spec){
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
    if(f.power>0)base=madd(base,warm,f.power*4*gloss(dot(ray,eye),.044f+spec*.5f));
    return madd(base,white,hot);
}
// Las dos caras del vidrio tienen reflectancia distinta. El borde de
// las gotas es brillante incluso cuando la luz les llega desde atrás.
static V film(V n,V view,V p,float *alpha){
    float angle=absf(dot(n,view));
    V r=madd(mul(view,-1),n,2*dot(n,view));
    V L=f.power>0?unit(sub(f.bulb,p)):vec(0,0,0);
    V h=reflection(r,L,.039f);
    float rim=sq(1-sat(angle));
    float s=max(h.x,max(h.y,h.z));
    float shine=smooth(.7f,2.4f,s);
    if(mat.mode==GLASS||mat.mode==STEM||mat.mode==SHELL){
        float g=shine*(mat.side==1?.34f:.76f)*mat.extra[2];
        float k=rim*lerp(1,1-angle,sat(mat.extra[3]-2));
        *alpha=min(.96f,mat.extra[0]*(1.47f-.75f*angle)+k*mat.extra[1]*1.68f+g);
        V edge=mul(mat.base,.25f+.45f*smooth(0,.27f,angle));
        V c=mix(mix(mat.base,h,.31f),edge,smooth(.05f,.82f,k));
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
    V lamp=vec(0,0,0);
    if(f.power>0){
        lamp=sub(f.bulb,p);
        float r=max(.0036f,dot(lamp,lamp));lamp=mul(lamp,1/__builtin_sqrtf(r));
        float amp=f.spot?.22f*smooth(.799f,.946f,lamp.x):.012f;
        light=madd(light,warm,f.power*sat(dot(lamp,n))*amp/r);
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
            V L=add(mul(spec,scale),mul(highlight(r,lamp,spread),.34f+glossAmt));
            V f0=mix(mul(white,.031f),base,metal);
            V fr=mix(f0,white,(.24f+.76f*glossAmt)*fresnel);
            V radiance=prod(fr,L);
            c=add(mul(diffuse,1-.944f*metal),mul(radiance,.97f-.47f*sq(rough)));
        }else{
            V sky=reflection(r,lamp,.017f+.38f*sq(rough));
            float metalAmt=(.204f+.885f*glossAmt)*metal;
            V spec=mul(sky,.032f*glossAmt+(.061f+.248f*glossAmt)*fresnel);
            c=madd(diffuse,prod(display(base),prod(sky,sky)),metalAmt);
            c=madd(c,diffuse,-metal*.936f);
            c=add(c,spec);
        }
    }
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
    if(mat.mode==SHELL||mat.mode==BLOWN)color=n;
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
// Reflejo de las ventanas y de los paneles de luz en el vidrio soplado.
// Resolverlo en el píxel evita las franjas triangulares en el balón y
// permite distinguir el tubo fino incluso delante de un soporte oscuro.
static inline V blown(int x,int y,V n,float *alpha){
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
    return mul(mix(c,vec(sat(h.x),sat(h.y),sat(h.z)),sat(1.65f*g)),255);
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

// Rayo que atraviesa la varilla en la versión sin WebGL. Se mide en mm
// desde el eje del termómetro. Reutiliza el sombreado de la cara de vidrio.
static inline V capillary(int x,int y,float w,V film,float *alpha){
    V ray=basis(f.right,f.up,f.front,(x+.5f-.5f*f.w)/f.f,(.5f*f.h-y-.5f)/f.f,1);
    V p=mul(madd(sub(f.eye,mat.pos),ray,1/w),1000);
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
            float alpha=a.a*s+b.a*p+c.a*q;
            V col=vec(a.r*s+b.r*p+c.r*q,a.g*s+b.g*p+c.g*q,a.b*s+b.b*p+c.b*q);
            if(tex.pix){
                float u=(a.u*s+b.u*p+c.u*q)/w,v=(a.v*s+b.v*p+c.v*q)/w;
                if(flags&REPEAT)u=fract(u);
                if(flags&REPEATT)v=fract(v);
                U32 t=sample(tex,u*tex.w-.5f,v*tex.h-.5f);
                alpha*=((t>>24)*.003921569f);
                col=mul(prod(col,rgb(t)),.003921569f);
            }else if(mat.mode==STREAM){
                float u=(a.u*s+b.u*p+c.u*q)/w;alpha*=1-smooth(.17f,1,absf(u));
            }else if(mat.mode==RIPPLE){
                float u=(a.u*s+b.u*p+c.u*q)/w-.5f,v=(a.v*s+b.v*p+c.v*q)/w-.5f;
                float r=__builtin_sqrtf(sq(u)+sq(v))*51;
                const float *t=mat.extra;
                float slope=wave(r,t[0])+.84f*wave(r,t[1])+.79f*wave(r,t[2]);
                alpha*=t[3]*absf(slope)*(1-smooth(17,25,r));
                if(slope<0)col=vec(15,57,79);
            }else if(mat.mode==STEM)col=capillary(x,y,w,col,&alpha);
            else if(mat.mode==SHELL||mat.mode==BLOWN){
                col=blown(x,y,col,&alpha);
                if(mat.mode==SHELL)col=hollow(x,y,w,col,&alpha);
            }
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
// Para cada lote se reutiliza el bloque de vértices transformados.
API(mesh) void mesh(int pass,float *m,Vert *v,int count,int start,int end,
    float *pos,float *normal,float *uv,U8 *ao,float *heat,void *index,int bytes,
    U32 *pix,int w,int h,int levels){
    surface(m,pix,w,h,levels);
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
        if(pass==1)silhouette(v[a],v[b],v[c]);
        else if(v[a].q&&v[b].q&&v[c].q)triangle(v[a],v[b],v[c]);
        else clipped(v[a],v[b],v[c]);
    }
}

// Suavizado local de los escalones en siluetas oblicuas. No altera
// trazos rectos, caracteres finos ni el contenido del búfer de trabajo.
static inline int luma(U32 t){
    return ((t&255)+((t>>7)&510)+((t>>16)&255))>>2;
}
API(finish) void finish(U32 *out){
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
    if(f.multi)finish(out);
    else for(int y=f.y0;y<f.y1;y++){
        int i=y*f.w+f.x0;
        __builtin_memcpy(out+i,f.rgba+i,(f.x1-f.x0)*4);
    }
}
