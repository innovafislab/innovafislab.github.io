
/* ================= vidrio, metacrilato y líquidos ================= */
// Lo opaco se dibuja primero; la imagen se copia y los líquidos la leen por detrás: en cada punto se sigue el rayo de luz dentro del recipiente (entra, se refracta, recorre el líquido, sale), así que lo que se ve a través del agua queda desplazado como en la realidad.
// Capa 6: lo que se dibuja en esa segunda pasada, por este orden: caras traseras del vidrio (0), líquido (1), caras delanteras (2).
const WET={vs:[],n:0,tex:null,w:0,h:0,u:{tBg:{value:null},uBR:{value:new THREE.Vector4(0,0,1,1)},uVP:{value:new THREE.Matrix4()},uOr:{value:0},uVd:{value:V3()},uCm:{value:V3()},uCB:{value:new THREE.Color('#ffffff')},tEn:uEN.tEn,uBn:uEN.uBn,tBk:uEN.tBk,tSk:uEN.tSk,tBc:uEN.tBc,uFb:uEN.uFb,uTb:{value:new THREE.Vector4(TBL.x0,TBL.z0,TBL.x1,TBL.z1)},uDz:uL.uDz}};
// El vidrio y el agua se calculan en una luz que es el cuadrado del tono de la pantalla: pasar de una a otro es una raíz o un producto
const tonJ=c=>{c=c.map(v=>v*(SCN.expo||1)*.88);const x=Math.min(...c),o=x<.08?x-6.25*x*x:.04;c=c.map(v=>v-o);const p=Math.max(...c);if(p>.72){const q=1-.0784/(p-.44),k=1-1/(.12*(p-q)+1);c=c.map(v=>v*q/p*(1-k)+q*k)}return c.map(v=>{v=Math.max(v,0);return v*(v*89.376+11.58)/(v*(v*50.427+49.175)+1)})},g5=a=>'vec3('+a.map(v=>v.toFixed(5)).join(',')+')';
// Hueco del fregadero (SCN.hole; SCN.hon, su profundidad): lo que se ve a través de un recipiente que está dentro son sus paredes y su fondo
const HUEG=SCN.hon?(()=>{const [a,b,c,d]=SCN.hole,e=.0064,v=(x,y,z)=>'vec3('+[x,y,z].map(q=>q.toFixed(4)).join(',')+')';return `#define HUE
// distancia a la que un rayo que sale de dentro del hueco da en él; -1, si se va por arriba. n: a qué eje es perpendicular esa cara
float hue(vec3 p,vec3 d,out vec3 n){const vec3 A=${v(a+e,-SCN.hon,c+e)},B=${v(b-e,0,d-e)};n=vec3(0.);if(p.y>=0.||any(lessThan(p,A-.01))||any(greaterThan(p,B+.01)))return -1.;vec3 r=1./(d+vec3(lessThan(abs(d),vec3(1e-6)))*1e-6),t=max((A-p)*r,(B-p)*r);float m=min(t.x,min(t.y,t.z));if(m==t.y){n.y=1.;return d.y<0.?m:-1.;}if(m==t.x)n.x=1.;else n.z=1.;return m;}
`})():'';
const WETG=CORTO?`#define TX0(s,u) textureLod(s,u,0.)
#define TXL(s,u,l) textureLod(s,u,l)
uniform samplerCube tSk,tBc;uniform vec3 uBn;uniform sampler2D tBg;uniform mat4 uVP;uniform float uOr;uniform vec3 uVd,uCm,uCB;
${TONS}
vec3 dec(vec3 c){return c*c;}vec3 enc(vec3 c){return sqrt(max(c,0.));}
vec3 tm(vec3 c){c=tonS(c);return c*c;}
// luz que se suma a lo ya dibujado: la suma es de luz, no de tono
vec3 addL(vec3 c){return enc(c+.20)-.4472;}
// reflejo en un vidrio: la ventana se refleja, pero sin quemar lo que hay dentro
vec3 sua(vec3 c){return c*(1.25/(1.+max(c.r,max(c.g,c.b))*.2222));}
float fres(float c,float f0){c=1.-clamp(c,0.,1.);float q=c*c;return f0+(1.-f0)*q*q*c;}
uniform float uFb;uniform vec4 uTb;float lR=0.; // lR: lo emborronado que sale un reflejo, según lo que gira la superficie dentro de un píxel
// lo que se ve desde p en la dirección d: la mesa, si el rayo cae en ella; si no, la sala (l: lo borrosa que está; -1, como se ve al fondo). Dentro del fregadero, sus paredes
${SCN.hon?`const vec3 ACF=vec3(${MESA.alb.map((v,i)=>([.32,.305,.265][i]/v).toFixed(4)).join(',')});bool msH(vec2 q){return q.x>${SCN.hole[0].toFixed(4)}&&q.x<${SCN.hole[1].toFixed(4)}&&q.y>${SCN.hole[2].toFixed(4)}&&q.y<${SCN.hole[3].toFixed(4)};}
`:''}vec3 salaE(vec3 p,vec3 d,float l){${SCN.hon?`bool fr=uOr<.5&&p.y<-.002&&msH(p.xz);if(fr&&(d.y<1e-3||!msH(p.xz+d.xz*(-p.y/max(d.y,1e-4)))))return uBn*ACF;`:''}vec3 c=l<0.?textureLod(tBc,d,0.).rgb*uFb:textureLod(tSk,d,l>0.?l+1.:0.).rgb;if(d.y<-1e-3){vec2 q=p.xz+d.xz*(max(p.y,0.)/-d.y),e=min(q-uTb.xy,uTb.zw-q);c=mix(c,${SCN.hon?'uOr<.5&&msH(q)?uBn*ACF:':''}uBn,smoothstep(-.02,.06,min(e.x,e.y)));}return c;}
#define bkE(d) salaE(vW,(d),-1.)
#define skyE(d) salaE(vW,(d),max(lR-1.,0.))
// lo que se ve desde p mirando hacia d: la imagen ya dibujada, allí donde el rayo llega a la mesa; si no llega, a una distancia L (.25 o más: el fondo). Lo que cae fuera de la imagen sale de la vista de la sala
// La opacidad de esa imagen dice a qué distancia está lo que hay en cada punto: 0, hasta uDz.x; 1, desde 1/uDz.y más allá (en pasos de 2 mm). Lo que queda más cerca que el recipiente no puede estar detrás, y en su lugar se pone la sala o la mesa. Se miran también los puntos de al lado, para que no asomen los bordes. wR y dR: distancia y dirección del rayo, si a bgAt ya le llega el punto (L = 0). rB: el rayo ha rebotado antes por dentro del agua
uniform vec2 uDz;bool rB=false;float opa(float z){return clamp((z-uDz.x)*uDz.y,0.,1.)-.002;}
#define HZ (uDz.y>0.&&uOr<.5)
float wR=-1.;vec3 dR=vec3(0.,1.,0.),cF=vec3(-1.);
#ifdef APO
uniform vec4 uAp;
// distancia a la que el rayo da en la base del recipiente; 1e3, si no da
float apo(vec3 p,vec3 d){if(d.y>-1e-4)return 1e3;float t=(p.y-uAp.z)/-d.y;vec2 q=p.xz+d.xz*t-uAp.xy;return t>0.&&dot(q,q)<uAp.w*uAp.w?t:1e3;}
#endif
// si el punto q del plano del tablero cae en él; hasta dónde llega el rayo, si L es lejos
${HUEG}bool msa(vec2 q){return q.x>uTb.x&&q.x<uTb.z&&q.y>uTb.y&&q.y<uTb.w;}
float lej(vec3 p,vec3 d,float L){if(L>.24&&uOr<.5)L=1.6;if(d.y<-1e-4&&p.y>0.){float t=p.y/-d.y;if(t<L&&msa(p.xz+d.xz*t))L=t;}
#ifdef APO
 L=min(L,apo(p,d));
#endif
 return L;}
vec3 fdo(vec3 d,bool m){return tm(m?uBn:textureLod(tBc,d,0.).rgb*uFb);}
#ifdef TAB
uniform vec4 uTa;uniform vec2 uTy;uniform vec3 uT0,uT1;
// si en la imagen el punto x lo tapa el tablero de al lado
bool tapT(vec3 x){vec3 e=uOr>.5?x-uVd*3.:uCm,v=x-e,w=v+vec3(lessThan(abs(v),vec3(1e-6)))*1e-6,a=(uT0-e)/w,b=(uT1-e)/w,m=min(a,b),M=max(a,b);float s=max(m.x,max(m.y,m.z));return s<min(M.x,min(M.y,M.z))&&s>0.&&s<.999;}
#endif
#ifdef CIL
// Piezas redondas que hay en la pared del recipiente o justo detrás (un tapón, un tubo). uQa: un extremo de su eje, y su radio; uQb: hacia dónde va el eje, y su longitud; uQc: su color, y el radio de su agujero. El rayo que da en una la ve en su sitio, agrandada por el agua, con el color que tiene en la imagen, si ese punto se ve; si no, con uQc. Van en grupos, cada uno en su caja [uC0, uC1] (la cuarta cifra: primera pieza y siguiente a la última); lo que en la imagen está dentro de una caja no se toma por algo que esté lejos
uniform vec4 uQa[CIL],uQb[CIL],uQc[CIL],uC0[GRU],uC1[GRU];
bool enC(vec3 x){for(int i=0;i<GRU;i++)if(all(greaterThan(x,uC0[i].xyz))&&all(lessThan(x,uC1[i].xyz)))return true;return false;}
float cil(vec3 p,vec3 d,vec4 A,vec4 B,float ri){vec3 c=p-A.xyz;float dk=dot(d,B.xyz),ck=dot(c,B.xyz);dk=abs(dk)<1e-5?1e-5:dk;vec3 u=d-dk*B.xyz,w=c-ck*B.xyz;float a=max(dot(u,u),1e-9),b=dot(u,w),h=b*b-a*(dot(w,w)-A.w*A.w);if(h<=0.)return 1e3;h=sqrt(h);
 float k1=-ck/dk,k2=(B.w-ck)/dk,t=min(k1,k2),s=max(max((-b-h)/a,t),0.);if(s>=min((-b+h)/a,max(k1,k2)))return 1e3;if(ri>0.&&s<=max(t,0.)){vec3 m=w+u*s;if(dot(m,m)<ri*ri)return 1e3;}return s;}
vec4 pieza(vec3 p,vec3 d,float L){vec3 r=1./(d+vec3(lessThan(abs(d),vec3(1e-6)))*1e-6);int j=-1;
 for(int g=0;g<GRU;g++){vec3 a=(uC0[g].xyz-p)*r,b=(uC1[g].xyz-p)*r,m=min(a,b),M=max(a,b);if(min(M.x,min(M.y,M.z))<=max(max(m.x,max(m.y,m.z)),0.))continue;
  for(int i=int(uC0[g].w);i<int(uC1[g].w);i++){float s=cil(p,d,uQa[i],uQb[i],uQc[i].a);if(s<L){L=s;j=i;}}}
 if(j<0)return vec4(0.);
 vec4 c=uVP*vec4(p+d*L,1.);vec2 u=c.xy/max(c.w,1e-3)*.5+.5,e=min(u,1.-u);if(min(e.x,e.y)>0.){vec4 t=textureLod(tBg,u,0.);float z=uDz.x+t.a/uDz.y;if(t.a<.99&&z>c.w-.007&&enC(uCm+(p+d*L-uCm)*(z/c.w)))return vec4(dec(t.rgb),1.);}
 return vec4(uQc[j].rgb,1.);}
#endif
#ifdef REL
// Donde lo que se busca lo tapa algo que queda por delante, el color que tiene alrededor: doce puntos en tres círculos, en el plano de a1 y a2 (su radio mayor), de los que se cuentan los que están al menos a la distancia w. f, si alrededor tampoco se ve. k, lo que se busca: 0, la mesa; 1, la base del recipiente; 2, el tablero de al lado; 3, lo que hay lejos. Cuentan más los que están a la misma distancia que x; si se busca el tablero o la pared, los más claros: el azulejo antes que sus juntas
vec3 alre(vec3 x,vec3 a1,vec3 a2,float w,vec3 f,int k){vec4 s=vec4(0.);for(int i=0;i<12;i++){float a=float(i)*.5236,r=.28+.36*float(i-i/3*3);vec3 q=x+(a1*cos(a)+a2*sin(a))*r;
#ifdef APO
  if(k==1&&length(q.xz-uAp.xy)>uAp.w-.001)continue;
#endif
#ifdef TAB
  if(k==0&&tapT(q))continue;
#endif
  vec4 c=uVP*vec4(q,1.);if(c.w<.01)continue;vec2 u=c.xy/c.w*.5+.5,e=min(u,1.-u);if(min(e.x,e.y)<0.)continue;vec4 t=textureLod(tBg,u,0.);if(t.a<w)continue;
#ifdef CIL
  if(t.a<.99&&enC(uCm+(q-uCm)*((uDz.x+t.a/uDz.y)/c.w)))continue;
#endif
  float h=(uDz.x+t.a/uDz.y-c.w)*25.;s+=vec4(dec(t.rgb),1.)*(k>1?pow(max(t.g,.05),9.):1./(1.+h*h))/r;}return s.a>0.?s.rgb/s.a:f;}
#endif
// la menor de las distancias que hay en el punto u de la imagen y a su lado
float cerc(vec2 u,float a){vec2 g=2./vec2(textureSize(tBg,0));return min(a,min(min(textureLod(tBg,u+vec2(g.x,0.),0.).a,textureLod(tBg,u-vec2(g.x,0.),0.).a),min(textureLod(tBg,u+vec2(0.,g.y),0.).a,textureLod(tBg,u-vec2(0.,g.y),0.).a)));}
vec3 bgAt(vec3 p,vec3 d,float L){bool s=L>0.,lj=L>.24&&HZ,fo=false,me=false,tb=false,ap=false,fr=false;if(L>.24&&uOr<.5)L=1.6;
#ifdef HUE
 vec3 nh;if(s&&uOr<.5){float t=hue(p,d,nh);if(t>0.&&t<L){L=t;me=fr=true;}}
#define FDO(d,m) (fr?vec3(.20,.20,.195):fdo(d,m))
#else
#define FDO(d,m) fdo(d,m)
#endif
#ifdef TAB
 if(s){float t=(uTa.x-p.z)/(abs(d.z)<1e-5?1e-5:d.z);vec2 h=p.xy+d.xy*t;if(t>0.&&t<L&&h.x>uTa.y&&h.x<uTa.z&&h.y>uTy.x&&h.y<uTy.y){L=t;tb=true;}}
#endif
 if(d.y<-1e-4&&p.y>0.){float t=p.y/-d.y;if(t<L&&msa(p.xz+d.xz*t)){L=t;me=true;tb=false;}else if(uOr<.5&&L>1.)fo=true;}
#ifdef APO
 if(s){float t=apo(p,d);if(t<L){L=t;me=ap=true;tb=fo=false;}}
#endif
#ifdef CIL
 if(lj&&!rB){vec4 h=pieza(p,d,L);if(h.a>0.)return h.rgb;}
#endif
 vec3 x=p+d*L;vec4 c=uVP*vec4(x,1.);vec2 u=c.xy/max(c.w,1e-3)*.5+.5,e=min(u,1.-u);bool ba=cF.x>=0.&&HZ;float k=c.w>0.?smoothstep(-.02,.0,min(e.x,e.y)):0.; // ba: es la base del recipiente; si no se ve, cF
 if(ba){k=1.;u=clamp(u,.003,.997);}
 if(k>=1.){
#ifdef TAB
  if(s&&!tb&&tapT(x))return FDO(d,me);
#endif
  vec4 t=textureLod(tBg,u,0.);if(HZ&&!ap){float w=ba?c.w-.02:wR>0.?wR:s&&(me||L>1.)?(uVP*vec4(p,1.)).w:tb?c.w-.03:-1.;if(w>0.){float a=cerc(u,t.a);w=opa(w-.003);if(a<w
#ifdef CIL
   ||s&&a<.99&&enC(uCm+(x-uCm)*((uDz.x+a/uDz.y)/c.w))
#endif
   ){vec3 f=ba?cF:s?FDO(d,me):fdo(dR,p.y<.004&&msa(p.xz));
#ifdef REL
    if(ba||s){bool m=ba||me;vec3 e1=m||tb?vec3(ba?.028:.055,0.,0.):normalize(vec3(-d.z,1e-5,d.x))*.17,e2=m?e1.zyx:tb?e1.yxz:cross(e1,d);
#ifdef HUE
     if(fr&&!ba){e1=nh.x>.5?vec3(0.,.055,0.):vec3(.055,0.,0.);e2=nh.z>.5?vec3(0.,.055,0.):vec3(0.,0.,.055);}
#endif
     f=alre(x,e1,e2,w,f,ba?1:me?0:tb?2:3);}
#endif
    return f;}}}
  return dec(t.rgb);}
 vec3 f=uOr>.5?dec(uCB):tm(fo?textureLod(tBc,d,0.).rgb*uFb:s?salaE(p,d,-1.):uBn);return k<=0.?f:mix(f,dec(textureLod(tBg,clamp(u,vec2(.001),vec2(.999)),0.).rgb),k);}
#ifdef REL
// lo mismo, sin tantos cuidados, para lo que llega después de rebotar en la pared
vec3 bgR(vec3 p,vec3 d,float L){bool s=L>0.,me=!s;if(s&&uOr<.5)L=1.6;if(s&&d.y<-1e-4&&p.y>0.){float t=p.y/-d.y;if(t<L&&msa(p.xz+d.xz*t)){L=t;me=true;}}vec4 c=uVP*vec4(p+d*L,1.);vec2 u=c.xy/max(c.w,1e-3)*.5+.5,e=min(u,1.-u);if(c.w>0.&&min(e.x,e.y)>0.){vec4 t=textureLod(tBg,u,0.);if(!(s&&HZ&&t.a<opa((uVP*vec4(p,1.)).w-.003)))return dec(t.rgb);}return uOr>.5?dec(uCB):fdo(d,me);}
#endif
`:'#if __VERSION__ >= 300\n#define TX0(s,u) textureLod(s,u,0.)\n#else\n#define TX0(s,u) texture2D(s,u)\n#endif\n'+SKYG+`uniform sampler2D tBg;uniform mat4 uVP;uniform float uOr;uniform vec3 uVd,uCm,uCB;
vec3 dec(vec3 c){return pow(max(c,0.),vec3(2.2));}vec3 enc(vec3 c){return pow(max(c,0.),vec3(.45455));}
${TONO}
vec3 tm(vec3 c){return tonoN(c*${R3.toneMappingExposure.toFixed(3)});}
// luz que se suma a lo ya dibujado: la suma es de luz, no de tono
vec3 addL(vec3 c){return enc(c+.20)-.4813;}
// reflejo en un vidrio: la ventana se refleja, pero sin quemar lo que hay dentro
vec3 sua(vec3 c){return c/(1.+max(c.r,max(c.g,c.b))/4.5)*1.25;}
float fres(float c,float f0){c=1.-clamp(c,0.,1.);float q=c*c;return f0+(1.-f0)*q*q*c;}
uniform sampler2D tBk;uniform float uFb;uniform vec4 uTb;
float wR=-1.;vec3 dR=vec3(0.,1.,0.),cF=vec3(-1.);
float lej(vec3 p,vec3 d,float L){if(d.y<-1e-4&&p.y>0.)L=min(L,p.y/-d.y);return L;}
// lo que se ve desde p en la dirección d: la mesa, si el rayo cae en ella; si no, la sala (l: lo borrosa que está; -1, como se ve al fondo)
vec3 salaE(vec3 p,vec3 d,float l){vec3 c=l<0.?TXL(tBk,envU(d),0.).rgb*uFb:envL(d,l);if(d.y<-1e-3){vec2 q=p.xz+d.xz*(max(p.y,0.)/-d.y),e=min(q-uTb.xy,uTb.zw-q);c=mix(c,uBn,smoothstep(-.02,.06,min(e.x,e.y)));}return c;}
#define bkE(d) salaE(vW,(d),-1.)
#define skyE(d) salaE(vW,(d),0.)
// lo que se ve desde p mirando hacia d: la imagen ya dibujada, allí donde el rayo llega a la mesa; si no llega, a una distancia L (.25 o más: el fondo). Lo que cae fuera de la imagen sale de la fotografía del laboratorio
vec3 bgAt(vec3 p,vec3 d,float L){vec3 f;if(uOr>.5)f=dec(uCB);else f=tm(L>0.?salaE(p,d,-1.):uBn);if(L>.24&&uOr<.5)L=1.6;if(d.y<-1e-4&&p.y>0.){float t=p.y/-d.y;vec2 q=p.xz+d.xz*t;if(t<L&&q.x>uTb.x&&q.x<uTb.z&&q.y>uTb.y&&q.y<uTb.w)L=t;else if(uOr<.5&&L>1.)f=tm(TXL(tBk,envU(d),0.).rgb*uFb);}vec4 c=uVP*vec4(p+d*L,1.);vec2 u=c.xy/(c.w>1e-3?c.w:1e-3)*.5+.5;if(!(u.x>-40.&&u.x<40.&&u.y>-40.&&u.y<40.))return f;vec2 e=min(u,1.-u);float k=c.w>0.?smoothstep(-.02,.0,min(e.x,e.y)):0.;return mix(f,dec(TX0(tBg,clamp(u,vec2(.001),vec2(.999))).rgb),k);}
`;
function wetMat(o,name){WET.n++;const m=new THREE.ShaderMaterial(Object.assign({toneMapped:false,transparent:true},o));m.uniforms=Object.assign({},WET.u,o.uniforms||{});return m}
// Todo lo opaco deja en la opacidad de la imagen a qué distancia está (uDz), también los hilos y las piezas sueltas que no pasan por mat(); si no, un hilo que cuelga por delante del vaso sale dibujado en su fondo. Los rótulos y las calcas dejan la de la pieza que tienen debajo
if(CORTO)for(const k of['MeshStandardMaterial','MeshBasicMaterial'])THREE[k].prototype.onBeforeCompile=function(s){s.uniforms.uDz=this.transparent?{value:new THREE.Vector2()}:uL.uDz;s.fragmentShader='uniform vec2 uDz;\n'+s.fragmentShader.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );','gl_FragColor=vec4(outgoingLight,uDz.y>0.?clamp((1./gl_FragCoord.w-uDz.x)*uDz.y,0.,1.):diffuseColor.a);')};
const calcas=()=>{WET.cp=true;if(uL.uDz.value.y>0)SC.traverse(o=>{if(o.layers.mask&1)for(const m of[].concat(o.material||[]))if(m.transparent&&m.blending===THREE.NormalBlending&&!m.premultipliedAlpha){m.blending=THREE.CustomBlending;m.blendSrc=THREE.SrcAlphaFactor;m.blendDst=THREE.OneMinusSrcAlphaFactor;m.blendSrcAlpha=THREE.ZeroFactor;m.blendDstAlpha=THREE.OneFactor}})};
const wetMesh=(par,g,m,ord=1)=>{const q=new THREE.Mesh(g,m);q.layers.set(6);q.renderOrder=ord;par.add(q);return q};
const WVS='varying vec3 vW,vL,vN;void main(){vL=position;vN=mat3(modelMatrix)*normal;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
// Piezas finas o curvas (mangueras, tubos, gotas, bordes de un vaso): dentro de un solo píxel la superficie gira mucho, y mirando un único punto salen motas y líneas a trozos que tiemblan al moverse. Ahí el color se calcula en dos o cuatro puntos del píxel y se promedia. decl: declaraciones; body: cuerpo de «vec4 pinta(vec3 vW, vec3 vN)»; pre: lo que se lee una sola vez
const WVC=CORTO?WVS.replace('varying','centroid varying'):WVS,PINTA=CORTO?(decl,body,pre='')=>decl.replace('varying vec3 vW','centroid varying vec3 vW')+'vec4 pinta(vec3 vW,vec3 vN){'+body+'}void main(){vec3 n0=normalize(vN),dx=dFdx(n0),dy=dFdy(n0),px=dFdx(vW),py=dFdy(vW);float w=sqrt(max(dot(dx,dx),dot(dy,dy)));lR=clamp(log2(max(w,1e-4)*163.),0.,5.);'+pre+'int n=w<.24?1:w<.45?2:4;float k=min(1.,.7/w);dx*=k;dy*=k;px*=k;py*=k;vec4 s=vec4(0.);for(int i=0;i<n;i++){vec2 o=n==1?vec2(0.):n==2?vec2(i==0?.22:-.22):i<2?vec2(.125,.375)*(i==0?1.:-1.):vec2(.375,-.125)*(i==2?1.:-1.);s+=pinta(vW+px*o.x+py*o.y,n0+dx*o.x+dy*o.y);}gl_FragColor=s/float(n);}'
 :(decl,body,pre='')=>'#define lR 0.\n'+decl+'vec4 pinta(vec3 vW,vec3 vN){'+body+'}void main(){'+pre+'gl_FragColor=pinta(vW,vN);}';
// vidrio: cada pared refleja el laboratorio (más cuanto más de canto se mira) y deja pasar el resto; en los bordes, donde se mira a lo largo de la pared, se ve el laboratorio doblado por la refracción. col: tinte del canto; a: velo de la superficie (polvo, roces); e: cuánto se ve el canto; p: lo estrecho que es; k: brillo; solid: pieza maciza (bordes, varillas); vl: color del velo, como se ve (0 a 1); si no se da, el de la luz que sube de la mesa. rg: lo borroso que sale el reflejo (0 a 5). Un plástico lechoso lleva mucho velo (a), vl blanco y rg de 3 o 4
function glassMat(o={}){return wetMat({side:o.side??THREE.FrontSide,depthWrite:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,vertexShader:WVC,
  uniforms:{uGc:{value:new THREE.Color(o.col||'#b9cfc9')},uGa:{value:new THREE.Vector4(o.a??.02,o.e??.8,o.k??1,o.p??3.2)},tN:{value:NOISE}},
  // F2 y q: lo que refleja la pared y cuánto se ve su canto, promediados en cuatro puntos del píxel
  fragmentShader:'#define CSA .40\n'+WETG+(CORTO?'centroid ':'')+'varying vec3 vW,vL,vN;uniform vec3 uGc;uniform vec4 uGa;uniform sampler2D tN;void main(){vec3 V=uOr>.5?-uVd:normalize(uCm-vW),N=normalize(vN);'+
   (CORTO?'vec3 dx=dFdx(N),dy=dFdy(N);float w=sqrt(max(dot(dx,dx),dot(dy,dy)));lR=clamp(log2(max(w,1e-4)*163.),0.,5.);w=min(1.,.7/max(w,1e-4));dx*=w;dy*=w;vec3 a1=dx*.125+dy*.375,a2=dx*.375-dy*.125;vec4 k4=1.-min(abs(vec4(dot(N+a1,V),dot(N-a1,V),dot(N+a2,V),dot(N-a2,V))),1.),f4=k4*k4;f4=.043+.957*f4*f4*k4;if(dot(N,V)<0.)N=-N;float c=clamp(dot(N,V),0.,1.),F=dot(f4,vec4(.25)),F2=dot(f4/(1.+f4),vec4(.5));'+(o.rg?`lR=max(lR,${o.rg.toFixed(1)});`:''):'if(dot(N,V)<0.)N=-N;float c=clamp(dot(N,V),0.,1.),F=fres(c,.043),F2=2.*F/(1.+F);')+'vec3 R=reflect(-V,N);'+
   (o.solid?'vec3 g=refract(-V,N,.66),h=normalize(g-N*.62*(1.-.35*c));vec3 b=uOr>.5?dec(uCB)*mix(.45,1.,c):tm(mix(bkE(h),salaE(vW,h,2.),.45));b=mix(vec3(dot(b,vec3(.2126,.7152,.0722))),b,CSA);float a=.90;gl_FragColor=vec4('+(o.vl?`mix(enc(b*mix(dec(uGc),vec3(1.),c*.5)),${g5(o.vl)}*(.72+.28*N.y),.62)`:'enc(b*mix(dec(uGc),vec3(1.),c*.5))')+'*a+addL(tm(sua(salaE(vW,R,max(1.6,lR-1.)))*F*uGa.z*1.15)),a);}':
   // de frente, la pared solo refleja y tiene algo de polvo; el laboratorio doblado por la refracción se ve en los bordes
   'vec4 nz=texture2D(tN,vec2(vL.x*3.7+vL.z*2.9,vL.y*3.9));vec3 r=tm((uOr>.5?salaE(vW,R,4.)*.5:sua(skyE(R)))*F2*uGa.z*1.15*mix(.45,1.,smoothstep(0.,.55,c))),o=vec3(0.);r=mix(vec3(dot(r,vec3(.2126,.7152,.0722))),r,mix(CSA,1.,smoothstep(.1,.6,c)));float q='+(CORTO?'dot(pow(k4,vec4(uGa.w)),vec4(.25))':'pow(1.-c,uGa.w)')+'*uGa.y,v=uGa.x*'+(o.vl?'(1.1+.18*nz.g+.5*nz.b)':'(.4+1.3*nz.g+.9*nz.b)')+',a=clamp(q+v*(1.-q),0.,1.);if(q>.003){vec3 h1=normalize(-V*.75-N*(1.25-c)),h2=normalize(-V*.6+N*.9);vec3 b=uOr>.5?dec(uCB)*mix(.30,.75,smoothstep(0.,.35,c)):tm(mix(salaE(vW,h2,2.),bkE(h1),smoothstep(.04,.20,c)))*1.05;b=mix(vec3(dot(b,vec3(.2126,.7152,.0722))),b,CSA);o='+(o.vl?`mix(enc(b)*uGc,${g5(o.vl)}*.92,.55)`:'enc(b)*uGc')+'*q;}o+='+(o.vl?g5(o.vl):CORTO?g5(tonJ(uEN.uBn.value.toArray().map(v=>v*1.6))):'enc(tm(uBn*1.6))')+'*v*(1.-q);float t=sqrt(1.-F2);a=1.-(1.-a)*t;gl_FragColor=vec4(o*t+addL(r),a);}')})}
// aristas de una pieza de metacrilato: listones finos y oscuros que dibujan su contorno; w, h, d: medidas; c: centro; t: grueso
function edgeBox(par,w,h,d,c,m,t=.0007,ord=3){const L=[],a=[-1,1],add=(x,y,z,l,k)=>L.push([k===0?l:t,k===1?l:t,k===2?l:t,x,y,z]);for(const i of a)for(const j of a){add(0,i*h/2,j*d/2,w,0);add(i*w/2,0,j*d/2,h,1);add(i*w/2,j*h/2,0,d,2)}
 const P=[],N=[],I=[];for(const [x,y,z,X,Y,Z] of L){const g=new THREE.BoxGeometry(x,y,z).translate(X+c[0],Y+c[1],Z+c[2]),o=P.length/3;P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);for(const i of g.index.array)I.push(i+o)}return wetMesh(par,geo(P,N,I),m,ord)}
const edgeMat=(o={})=>glassMat({solid:true,col:o.col||'#a9c4bd'});
// líquido. o.cyl: recipiente cilíndrico (radio uB.x); si no, caja (semilados uB.x en x, uB.z en z); uB.y: fondo; uB.w: hasta dónde sube la envolvente
// o.ob: GLSL de «float obH(vec3 p, vec3 d)», distancia a un objeto que está dentro del líquido (o -1 si el rayo no lo toca): donde lo toca se ve el objeto, ya desplazado por la refracción
// o.obC: lo que devuelve obH puede traer ya su color, en «vec4 oC» (con a = 1; en el cuadrado de su tono en la pantalla): para lo que solo existe dentro del agua y no se dibuja aparte
// o.obW: cómo es ese objeto, para no verlo dos veces (true, esfera uOb; 'cil', cilindros verticales uOc[nOb]: x, z, radio y altura de su extremo de arriba; con obL, uOl[nOb] es la altura del de abajo)
// o.obX: con obW = true, GLSL que aparta también el punto x de lo que cuelga de la esfera (su cordón), visto desde e
// o.seg: lo que hay dentro son piezas rectas (varillas, un serpentín, un termómetro apoyado), en las coordenadas del recipiente: [x0, y0, z0, x1, y1, z1, radio, radio de dentro, 1 si es opaca], de un extremo al otro del eje. Las verticales, sueltas; las inclinadas, en listas de las que quedan cerca unas de otras: si el rayo no pasa por allí, no se miran. Las opacas llevan un material propio con opacity: .5 (sin transparent): no cambia cómo se ven, pero deja una marca en la imagen y así se sabe en qué puntos están, y donde la pieza real no llega (entre dos espiras) el rayo sigue
// o.tab: un tablero que hay al lado del recipiente y se aleja de la cámara, {pl: [z, x0, x1, 0], py: [y0, y1]}: a través del agua solo se ve si el rayo da en él, no porque en la imagen quede cerca
// o.apo: [x, z, y, radio], la cara de arriba de la base sobre la que está (un plato, un zócalo); o.cf: el color de esa base, si no es la mesa (o.cfv: el cuadrado de su tono en la pantalla)
// o.pz: lo que devuelve piezas(…): las piezas redondas que atraviesan su pared (un tapón, un tubo). A través del agua se ven donde les toca, no como si estuvieran lejos
// o.esc: lo que devuelve escala(…).tras: la cinta o las rayas pegadas al recipiente, vistas a través del líquido
// o.dif: el fondo no hace de espejo: se ve la mesa a través de él
// o.h: GLSL de «float hs(vec2 q)», la altura de la superficie en cada punto; o.head: uniformes propios; col: color de la luz que deja pasar 1 cm de líquido; sc: [color que devuelve, por metro]; tx: el camino que más cuenta para el color (m), para que un depósito hondo no se vea verde desde arriba
const SEGH=S=>{const f=v=>{const t=(+v).toFixed(5);return t},V=(...a)=>'vec'+a.length+'('+a.map(f).join(',')+')',P=[],G=[];for(const q of S){const L=Array.isArray(q[0])?q:[q],g=[];for(const p of L){g.push(P.length);P.push(p)}G.push(Array.isArray(q[0])?g:g[0])}
 const ax=p=>{const d=[p[3]-p[0],p[4]-p[1],p[5]-p[2]],l=Math.hypot(...d);return V(d[0]/l,d[1]/l,d[2]/l,l)},cir=g=>{const X=g.flatMap(i=>[P[i][0],P[i][3]]),Z=g.flatMap(i=>[P[i][2],P[i][5]]),x=(Math.min(...X)+Math.max(...X))/2,z=(Math.min(...Z)+Math.max(...Z))/2;return V(x,z,Math.max(...g.flatMap(i=>[[0,2],[3,5]].map(([a,b])=>Math.hypot(P[i][a]-x,P[i][b]-z)+P[i][6]*1.1)))) },
  hV=i=>{const p=P[i];return `cV(p,d,a,${V(p[0],p[2],p[6],p[7]||0)},${V(p[1],p[4])},${i},${p[8]?'1.':'0.'},m);`},hT=i=>{const p=P[i];return `cT(p,d,${V(p[0],p[1],p[2],p[6])},${ax(p)},${i},${p[8]?'1.':'0.'},m);`},
  bV=i=>{const p=P[i];return `x=bV(x,e,v,D,${V(p[0],p[2],p[6])},${V(p[1],p[4])});`},bT=i=>{const p=P[i];return `x=bT(x,e,${V(p[0],p[1],p[2],p[6])},${ax(p)});`},fin=P.map((p,i)=>i).filter(i=>P[i][6]<.005&&!P[i][8]),den=G.filter(g=>!Array.isArray(g)&&!P[g][8]).map(g=>P[g]);
 return `int hJ=0;float hF=0.; // la última pieza tocada y si es opaca
// cilindro vertical, macizo o hueco: distancia a su costado, a su extremo o, si el rayo entra por el hueco, a la pared de dentro
void cV(vec3 p,vec3 d,float a,vec4 O,vec2 y,int j,float k,inout float m){vec2 c=p.xz-O.xy;float b=dot(c,d.xz),q=dot(c,c),h=b*b-a*(q-O.z*O.z);if(h<=0.)return;h=sqrt(h);vec2 t=(y-p.y)/d.y;t=vec2(min(t.x,t.y),max(t.x,t.y));float s0=(-b-h)/a,s1=min((-b+h)/a,t.y),s=max(s0,t.x);if(s>s1||s1<=0.||s>=m)return;
 if(s<=0.||s>s0&&q+s*(2.*b+a*s)<O.w*O.w){float g=b*b-a*(q-O.w*O.w);if(O.w<=0.||g<=0.)return;s=(-b+sqrt(g))/a;if(s<t.x||s>t.y)return;}if(s>0.&&s<m){m=s;hJ=j;hF=k;}}
// varilla inclinada
void cT(vec3 p,vec3 d,vec4 A,vec4 B,int j,float f,inout float m){vec3 c=p-A.xyz;float dk=dot(d,B.xyz),ck=dot(c,B.xyz);vec3 u=d-dk*B.xyz,w=c-ck*B.xyz;float a=max(dot(u,u),1e-7),b=dot(u,w),h=b*b-a*(dot(w,w)-A.w*A.w);if(h<=0.)return;float s=(-b-sqrt(h))/a,k=ck+dk*s;if(s>0.&&s<m&&k>=0.&&k<=B.w){m=s;hJ=j;hF=f;}}
bool pasa(vec3 p,vec3 d,float a,vec3 G){vec2 g=p.xz-G.xy;float c=g.x*d.z-g.y*d.x;return c*c<G.z*G.z*a;}
float obH(vec3 p,vec3 d){float m=1e3,a=max(dot(d.xz,d.xz),1e-7);if(abs(d.y)<1e-5)d.y=1e-5;${G.map(g=>Array.isArray(g)?`if(pasa(p,d,a,${cir(g)})){${g.map(hT).join('')}}`:hV(g)).join('\n ')}return m<1e3?m:-1.;}
// si el rayo llega al agua por dentro de un tubo de vidrio que asoma: ahí no hay agua, y se deja la imagen
bool denT(vec3 p){return ${den.map(p=>`length(p.xz-${V(p[0],p[2])})<${f(p[6])}&&p.y>${f(p[1])}&&p.y<${f(p[4])}`).join('||')||'false'};}
// cuánto se ve una pieza opaca en el punto q de la imagen ya dibujada
float tapa(vec3 q){${CORTO?'vec4 c=uVP*(uMM*vec4(q,1.));vec2 u=c.xy/c.w*.5+.5,e=min(u,1.-u);return min(e.x,e.y)<0.?1.:clamp((1.-textureLod(tBg,u,0.).a)*2.,0.,1.);':'return 1.;'}}
// la primera pieza que se ve de verdad en el camino, hasta la distancia tm
float obM(vec3 p,vec3 d,float tm){float z=0.;for(int i=0;i<4;i++){float s=obH(p,d);if(s<0.||z+s>=tm)return -1.;z+=s;if(hF<.5||tapa(p+d*s)>.3)return z;s+=2e-4;z+=2e-4;p+=d*s;}return -1.;}
// el punto x de la imagen, corrido al borde de la pieza si desde el ojo e queda tapado por ella
vec3 bV(vec3 x,vec3 e,vec2 v,float D,vec3 O,vec2 y){float s=dot(O.xy-e.xz,v);vec2 r=e.xz+v*s-O.xy;float l=length(r),R=O.z*1.03+.0006;if(l<R&&s<D&&s>0.){float k=abs(x.y-e.y)/D*sqrt(R*R-l*l),h=mix(e.y,x.y,s/D);if(h+k>y.x&&h-k<y.y)x.xz+=r/max(l,1e-6)*(R-l)*(uOr>.5?1.:D/s);}return x;}
vec3 bT(vec3 x,vec3 e,vec4 A,vec4 B){vec3 v=x-e,w=e-A.xyz;float D=length(v),R=A.w*1.03+.0009;v/=D;float b=dot(v,B.xyz),q=1.-b*b;if(q<1e-4)return x;float e1=dot(B.xyz,w),s=(b*e1-dot(v,w))/q;vec3 P=A.xyz+B.xyz*clamp(e1+b*s,0.,B.w);s=dot(P-e,v);vec3 r=e+v*s-P;float l=length(r);if(l<R&&s<D&&s>0.)x+=r/max(l,1e-6)*(R-l)*(uOr>.5?1.:D/s);return x;}
vec3 ptO(vec3 p,vec3 d,float L){L=lej(p,d,L);vec3 x=p+d*L,e=(uIM*vec4(uOr>.5?x-uVd:uCm,1.)).xyz;x=(uIM*vec4(x,1.)).xyz;vec3 w=x-e;vec2 v=w.xz;float D=max(length(v),1e-6),a=dot(v,v);v/=D;${G.map(g=>Array.isArray(g)?`if(pasa(e,w,a,${cir(g)})){${g.map(bT).join('')}}`:bV(g)).join('\n ')}return (uMM*vec4(x,1.)).xyz;}
// el color de la pieza tocada, sin las finas de vidrio que en la imagen quedan delante de ella
vec3 ptH(vec3 x){${fin.length?`vec3 e=(uIM*vec4(uOr>.5?x-uVd:uCm,1.)).xyz;x=(uIM*vec4(x,1.)).xyz;${fin.map(i=>`if(hJ!=${i})${bT(i)}`).join('')}x=(uMM*vec4(x,1.)).xyz;`:''}return x;}`};
// G: grupos de piezas que están juntas, [[[x, y, z de un extremo], [dirección del eje], longitud, radio, radio del agujero, color], …], …; mar: lo que sobresale la caja de cada grupo
const piezas=(G,mar=.006)=>{const l=[],g=G.map(L=>{const B=new THREE.Box3(),i0=l.length;for(const [p,d,n,r,ri,c] of L){const x=V3(...d).normalize(),q=new THREE.Color(c),e=V3(...['x','y','z'].map(k=>r*Math.sqrt(Math.max(0,1-x[k]*x[k]))+mar));for(const k of[0,n]){const v=V3(...p).addScaledVector(x,k);B.expandByPoint(v.clone().add(e)).expandByPoint(v.sub(e))}l.push({a:[...p,r],b:[x.x,x.y,x.z,n],c:[q.r**2,q.g**2,q.b**2,ri||0]})}return [[...B.min.toArray(),i0],[...B.max.toArray(),l.length]]});return {l,g}};
function liquidMat(o){if(CORTO&&!WET.sg){WET.sg=!!o.seg;uL.uDz.value.y=o.seg?0:2} // con piezas marcadas (seg), la opacidad ya dice otra cosa
 const s=new THREE.Color(o.col||'#cfe6ee'),tb=CORTO&&o.tab,ec=o.esc,ab=CORTO&&o.apo,ce=CORTO&&o.pz,sg=[s.r,s.g,s.b].map(v=>-Math.log(Math.pow(v,CORTO?2:2.2))/(o.per||.12));
 const u=Object.assign({uB:{value:new THREE.Vector4(...o.B)},uSg:{value:V3(...sg)},uSc:{value:new THREE.Vector4(...(o.sc||[.50,.66,.74,.35]))},uMM:{value:new THREE.Matrix4()},uIM:{value:new THREE.Matrix4()}},tb?{uTa:{value:new THREE.Vector4(...tb.pl)},uTy:{value:new THREE.Vector2(...tb.py)},uT0:{value:V3(tb.pl[1]-.002,tb.py[0]-.003,tb.pl[0]-.007)},uT1:{value:V3(tb.pl[2]+.002,tb.py[1]+.002,tb.pl[0]+.022)}}:{},ec&&ec.num?{tD:{value:DIG}}:{},ab?{uAp:{value:new THREE.Vector4(...o.apo)}}:{},ce?{uC0:{value:ce.g.map(v=>new THREE.Vector4(...v[0]))},uC1:{value:ce.g.map(v=>new THREE.Vector4(...v[1]))},...['a','b','c'].reduce((q,k)=>(q['uQ'+k]={value:ce.l.map(v=>new THREE.Vector4(...v[k]))},q),{})}:{},o.uniforms||{});
 const m=wetMat({side:THREE.FrontSide,depthWrite:true,transparent:true,...(o.seg?{stencilWrite:true,stencilRef:1,stencilZPass:THREE.ReplaceStencilOp}:{}),defines:Object.assign(CORTO?{REL:1}:{},tb?{TAB:1}:{},ab?{APO:1}:{},ce?{CIL:ce.l.length,GRU:ce.g.length}:{}),vertexShader:WVS,uniforms:u,fragmentShader:WETG+`varying vec3 vW,vL,vN;uniform vec4 uB,uSc;uniform vec3 uSg;uniform mat4 uMM,uIM;float MS=1.; // menisco: de lejos, más fino que un píxel, no se dibuja
${ec?ec.g:''}${o.head||''}
${o.h||'uniform float uHl;float hs(vec2 q){return uHl;}'}
${o.seg?SEGH(o.seg):o.ob?'float obH(vec3 p,vec3 d){'+o.ob+'}':''}
${o.obW==='cil'?'vec3 bgC(vec3 x,vec3 e,vec3 O,vec2 y0){vec2 v=x.xz-e.xz;float R=O.z*1.08,D=length(v);v/=max(D,1e-6);float s=dot(O.xy-e.xz,v);float y=mix(e.y,x.y,clamp(s/max(D,1e-6),0.,1.));if(y>y0.x||y<y0.y)return x;vec2 r=e.xz+v*s-O.xy;float l=length(r);if(l<R&&s<D)x.xz+=r/max(l,1e-6)*(R-l)*(uOr>.5?1.:D/max(s,1e-3));return x;}\nvec3 ptO(vec3 p,vec3 d,float L){L=lej(p,d,L);vec3 x=p+d*L,e=uOr>.5?x-uVd:uCm;for(int i=0;i<'+(o.nOb||1)+';i++){vec4 O=uOc[i];x=bgC(x,e,vec3((uMM*vec4(O.x,0.,O.y,1.)).xz,O.z),vec2(O.w,'+(o.obL?'uOl[i]':'-9.')+'));}return x;}':o.obW?'// fondo sin el objeto sumergido: si en la imagen ya dibujada ese punto lo tapa el objeto, se toma el fondo justo al lado de su contorno\nvec3 ptO(vec3 p,vec3 d,float L){L=lej(p,d,L);vec4 O=vec4((uMM*vec4(uOb.xyz,1.)).xyz,uOb.w*1.05);vec3 x=p+d*L,e=uOr>.5?x-uVd:uCm,v=x-e;float D=length(v);v/=D;float s=dot(O.xyz-e,v);vec3 r=e+v*s-O.xyz;float l=length(r);if(l<O.w&&s<D)x+=r/max(l,1e-6)*(O.w-l)*(uOr>.5?1.:D/max(s,1e-3));'+(o.obX||'')+'return x;}':''}
// salida del recipiente desde dentro: distancia y normal hacia fuera
float xit(vec3 p,vec3 d,out vec3 n){float t=1e3;n=vec3(0.,1.,0.);
${o.cyl?'float a=dot(d.xz,d.xz),b=dot(p.xz,d.xz),c=dot(p.xz,p.xz)-uB.x*uB.x;if(a>1e-8){t=(-b+sqrt(max(b*b-a*c,0.)))/a;vec2 q=(p.xz+t*d.xz)/uB.x;n=vec3(q.x,0.,q.y);}':
 'if(abs(d.x)>1e-6){t=(sign(d.x)*uB.x-p.x)/d.x;n=vec3(sign(d.x),0.,0.);}if(abs(d.z)>1e-6){float s=(sign(d.z)*uB.z-p.z)/d.z;if(s<t){t=s;n=vec3(0.,0.,sign(d.z));}}'}
 if(d.y<-1e-6){float s=(uB.y-p.y)/d.y;if(s<t){t=s;n=vec3(0.,-1.,0.);}}else if(d.y>1e-6){float s=(uB.w-p.y)/d.y;if(s<t){t=s;n=vec3(0.,1.,0.);}}return max(t,0.);}
// primer cruce con la superficie en [0, tm]; -1 si no la cruza. sg: de qué lado se parte (1, encima; -1, dentro del agua)
float srf(vec3 p,vec3 d,float tm,float sg){float a=0.,b=tm;${o.sl?`float h=${o.sl},y0=uHl-h-p.y,y1=uHl+h-p.y;int n=${o.steps||14};if(abs(d.y)>1e-4){vec2 t=vec2(y0,y1)/d.y;a=max(0.,min(t.x,t.y));b=min(tm,max(t.x,t.y));if(b<=a)return -1.;if(abs(d.y)>.08)n=4;}else if(y0>0.||y1<0.)return -1.;`:`const int n=${o.steps||14};`}
 float s0=a,L=b-a,fa=p.y+d.y*a-hs(p.xz+d.xz*a);if(a<=0.&&fa*sg<3e-5)fa=sg*1e-6;bool ok=false;for(int i=1;i<=${o.steps||14};i++){if(i>n)break;float c=s0+L*float(i)/float(n);vec3 q=p+d*c;float f=q.y-hs(q.xz);if(fa*f<=0.&&f!=fa){ok=true;b=c;break;}a=c;fa=f;}
 if(!ok)return -1.;for(int k=0;k<${o.sl?5:7};k++){float c=.5*(a+b);vec3 r=p+d*c;float f=r.y-hs(r.xz);if(fa*f<=0.)b=c;else{a=c;fa=f;}}return .5*(a+b);}
vec3 srn(vec2 q){const float e=.0005;return normalize(vec3(hs(q-vec2(e,0.))-hs(q+vec2(e,0.)),2.*e,hs(q-vec2(0.,e))-hs(q+vec2(0.,e))));}
void main(){MS=1.-smoothstep(.00022,.00060,length(fwidth(vL))*.7);vec3 rw=uOr>.5?uVd:normalize(vW-uCm),d=normalize(mat3(uIM)*rw),p=vL,n;${o.cyl?'if(p.y>uB.y+1e-5&&p.y<uB.w-1e-5){float a=dot(d.xz,d.xz),b=dot(p.xz,d.xz);if(a>1e-6)p+=d*((-b-sqrt(max(b*b-a*(dot(p.xz,p.xz)-uB.x*uB.x),0.)))/a);} // del polígono de la malla al cilindro de verdad: si no, se ven sus caras como rayas\n ':''}float f0=p.y-hs(${o.cyl?'p.xz*(p.y>uB.y+1e-5?uB.x/max(length(p.xz),1e-5):1.)':'p.xz'}),T=0.,ed=0.,zf;{vec4 c=uVP*(uMM*vec4(p+d*.0012,1.));zf=clamp(c.z/c.w*.5+.5,0.,1.);} // un milímetro más atrás que la cara de dentro del recipiente, que está en el mismo sitio: si no, unas veces la tapa y otras no, y salen rayas
 vec3 R=vec3(0.);float F=0.;
 ${o.cyl?'vec3 wn=abs(p.y-uB.y)<1e-5?vec3(0.,-1.,0.):vec3(p.x/uB.x,0.,p.z/uB.x);':'vec3 wn;{vec3 g=vec3(abs(abs(p.x)-uB.x),abs(p.y-uB.y),abs(abs(p.z)-uB.z));wn=g.y<min(g.x,g.z)?vec3(0.,-1.,0.):g.x<g.z?vec3(sign(p.x),0.,0.):vec3(0.,0.,sign(p.z));}'}
 // orilla: donde el agua solo ocupa una parte del punto de la imagen, solo tapa esa parte. f0 y fE: alturas sobre el agua a las que el rayo entra en el recipiente y sale de él
 float w0=max(fwidth(f0),1e-6),tE=xit(p+d*1e-5,d,n),fE=p.y+d.y*tE-hs(p.xz+d.xz*tE),a0=.5-f0/w0,aE=.5-fE/max(fwidth(fE),1e-6),al=clamp(max(a0,aE),0.,1.),t0=0.;bool ag=f0<0.;
 if(!ag){t0=srf(p,d,tE,1.);if(t0>=0.){if(fE>0.)al=1.;}else{if(al<=0.)discard;if(a0>=aE)ag=true;else t0=tE;}}
 if(ag){ed=1.-smoothstep(0.,1.4,abs(f0)/w0);d=refract(d,wn,.7502);}
 else{${o.ob?'{float s=obH(p,d);if(s>0.&&s<t0)discard;}':o.seg?'if(denT(p)||obM(p,d,t0)>0.)discard;':''}ed=1.-smoothstep(0.,1.,f0/w0);p+=d*t0;{vec4 cp=uVP*(uMM*vec4(p,1.));zf=clamp(cp.z/cp.w*.5+.5,0.,1.);}n=srn(p.xz);if(dot(n,d)>0.)n=-n;F=fres(-dot(n,d),.021);R=${CORTO&&o.rl?`sua(salaE(vW,mat3(uMM)*reflect(d,n),${o.rl.toFixed(2)}))`:'skyE(mat3(uMM)*reflect(d,n))'};d=refract(d,n,.7502);}
 vec3 q=p,rf=vec3(0.);float Fx=0.;bool out1=false,hit=false,fon=false;${ec?'vec4 EB=vec4(0.);float pE=length(fwidth(vL))*700.*(!ag&&abs(n.y)<.99?12.:1.);':''}for(int k=0;k<4;k++){if(!out1){vec3 p1=q+d*2e-5;float tm=xit(p1,d,n),t=srf(p1,d,tm,-1.);if(t>=0.){vec3 m=srn((p1+d*t).xz);if(dot(m,d)<0.)m=-m;if(dot(m,d)>.03){tm=t;n=m;${ec?'if(abs(m.y)<.99)pE*=12.;':''}}}${o.ob?'float so=obH(p1,d);if(so>0.&&so<tm){tm=so;hit=true;}':o.seg?'float so=obM(p1,d,tm);if(so>0.){tm=so;hit=true;}':''}T+=tm;q=p1+d*tm;if(hit)out1=true;${o.dif?'else if(n.y<-.5&&q.y<uB.y+2e-4){out1=true;fon=true;}':''}else{vec3 g=refract(d,-n,1.333);${ec?'vec4 z=abs(n.y)<.5?escB(q+d*('+(ec.R-o.B[0]).toFixed(5)+'/max(dot(d,n),.3)),pE/clamp(dot(d,n),.04,1.)):vec4(0.);if(z.a>.5||dot(g,g)>.01)EB=z;if(z.a>.5&&dot(g,g)<.01)g=d;':''}if(dot(g,g)>.01){float ci=abs(dot(d,n)),ct=abs(dot(g,n)),r1=(1.333*ci-ct)/(1.333*ci+ct),r2=(ci-1.333*ct)/(ci+1.333*ct);Fx=.5*(r1*r1+r2*r2);rf=reflect(d,-n);d=g;out1=true;}else{d=reflect(d,-n);rB=true;}}}}
 vec3 pw=(uMM*vec4(q,1.)).xyz,dw=normalize(mat3(uMM)*d);if(!hit){wR=(uVP*vec4(pw,1.)).w;dR=dw;${CORTO?'if(fon){':'if(false){'}wR-=.02;cF=${o.cfv?g5(o.cfv):`tm(${o.cf?g5(o.cf.map((v,i)=>v*E0V[i]*.29)):'uBn'})`};}}vec3 po=pw,dp=dw;float Lp=hit||fon?0.:${(o.L||.30).toFixed(3)};${o.obW||o.seg?`if(hit)${o.seg?'po=ptH(pw)':'Lp=0.'};else{po=ptO(pw,dw,Lp);dp=vec3(0.,1.,0.);Lp=0.;}`:''}vec3 b=bgAt(po,dp,Lp);${o.obC?'if(hit&&oC.a>.5)b=oC.rgb;':''}wR=-1.;cF=vec3(-1.);rB=true;if(Fx>.02&&!hit&&!fon){vec3 z=q+rf*1e-5,m;float t=xit(z,rf,m);z+=rf*t;b=mix(b,${CORTO?'bgR':'bgAt'}((uMM*vec4(z,1.)).xyz,normalize(mat3(uMM)*rf),m.y<-.5?0.:.3)*exp(-uSg*t),Fx);}${ec?'b=mix(b,dec(EB.rgb),EB.a);':''}vec3 A=exp(-uSg*${o.tx?`min(T,${o.tx.toFixed(3)})`:'T'});vec3 c=b*A+dec(uSc.rgb)*(1.-exp(-T*uSc.w));
 c=c*(1.-F)+tm(R*F);c=mix(c,c*.45,ed*${(o.ed??.8).toFixed(2)});${o.frag||''}
 gl_FragColor=vec4(enc(c),al);gl_FragDepthEXT=zf;}`}); // la profundidad es la de la superficie: lo que está por encima del agua la tapa
 m.extensions.fragDepth=true;m.userData.sync=q=>{u.uMM.value.copy(q.matrixWorld);u.uIM.value.copy(q.matrixWorld).invert()};return m}
// El vidrio que va en la primera pasada, para que el agua lo enseñe refractado, lo borra el agua que en la imagen queda detrás de él, porque no deja su profundidad. asoma(q) lo dibuja otra vez encima, solo donde hay agua dibujada (la marca del estarcido, que pone el agua con o.seg) y por delante de su superficie
const asoma=q=>{const m=q.material.clone();m.uniforms=q.material.uniforms;Object.assign(m,{stencilWrite:true,stencilRef:1,stencilFunc:THREE.EqualStencilFunc});const e=new THREE.Mesh(q.geometry,m);e.layers.set(6);e.renderOrder=1.5+q.renderOrder*.01;e.userData.noFit=true;e.raycast=()=>{};q.add(e);return e};
const liquidMesh=(par,g,m)=>{const q=wetMesh(par,g,m,1);q.onBeforeRender=()=>m.userData.sync(q);WET.vs.push(q);return q};
// Desde dónde cuenta la distancia que se guarda en la opacidad: un poco antes del recipiente que está más cerca
const _la=V3(),_lb=V3(),lejania=cam=>{let z=9;cam.getWorldDirection(_lb);for(const q of WET.vs)if(q.visible&&q.parent.visible){const B=q.material.uniforms.uB.value;for(const y of[B.y,B.w])z=Math.min(z,_la.set(0,y,0).applyMatrix4(q.matrixWorld).sub(cam.position).dot(_lb)-B.x)}uL.uDz.value.x=Math.max(0,z-.02)};
// Salas: donde se dibuja cada vista antes de llevarla al lienzo. 'g', la escena entera; 'r0', 'r1'…, los recuadros
const SAL={},salaDe=(k,w,h)=>{let r=SAL[k];if(!r||r.width!==w||r.height!==h){if(r)r.dispose();r=SAL[k]=new THREE.WebGLMultisampleRenderTarget(w,h,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,encoding:THREE.sRGBEncoding,stencilBuffer:true,generateMipmaps:false});R3.setRenderTarget(r);r.depthBuffer=r.stencilBuffer=false}return r}; // la profundidad (24 bits) solo hace falta mientras se dibuja: quitando la marca después de crearla, no se copia
const copiaTex=(w,h)=>{const T=new THREE.DataTexture(null,w,h,THREE.RGBFormat);T.minFilter=T.magFilter=THREE.LinearFilter;T.generateMipmaps=false;T.needsUpdate=true;return T};
// ss: los recuadros pequeños se dibujan al doble y se reducen al llevarlos al lienzo, para que las rayas y los números finos salgan enteros
// dibuja una vista completa: lo opaco (capas de mk) y, encima, vidrio y líquidos (capas de wk). q: null, toda la escena; {x, y, w, h}, un recuadro (px de la página) en la sala q.sala. Devuelve la imagen; sin salas la deja directamente en el lienzo
const _db=new THREE.Vector2();
function drawView(cam,q,mk=1,wk=64,seg=false,ss=1,sy=ss){const H=box.clientHeight,pr=R3.getPixelRatio(),pal=!q,L0=cam.layers.mask;R3.getDrawingBufferSize(_db);const w=Math.max(16,pal?_db.x:ss*Math.floor(q.w*pr)),h=Math.max(16,pal?_db.y:sy*Math.floor(q.h*pr));
 if(pal){if(!seg){BAKE.mueve();reflejo()}if(uL.uDz.value.y>0)lejania(cam);LODV.a=2*Math.tan(CAM.fov*Math.PI/360)/h;LODV.k=seg?1.2:1.6}
 cam.updateMatrixWorld();WET.u.uOr.value=cam.isOrthographicCamera?1:0;WET.u.uCm.value.setFromMatrixPosition(cam.matrixWorld);cam.getWorldDirection(WET.u.uVd.value);
 if(!WET.cp)calcas();const rt=HQ?salaDe(pal?'g':q.sala||'r0',w,h):null,bg=SC.background,ac=R3.autoClear;if(rt){R3.setRenderTarget(rt);R3.autoClear=true}
 cam.layers.mask=mk;if(!pal)uD.uIW.value.set(rt?0:Math.floor(q.x*pr),rt?0:Math.floor((H-q.y-q.h)*pr),w,h);R3.render(SC,cam);
 if(WET.n){let T=rt&&rt.texture;if(!rt){const X=pal?0:Math.floor(q.x*pr),Y=pal?0:Math.floor((H-q.y-q.h)*pr),k=pal?'t1':'t2';T=WET[k];if(!T||T.image.width!==w||T.image.height!==h){if(T)T.dispose();T=WET[k]=copiaTex(w,h)}_db.set(X,Y);R3.copyFramebufferToTexture(_db,T)}
  WET.u.tBg.value=T;WET.u.uVP.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);SC.background=null;R3.autoClear=false;cam.layers.mask=wk;R3.render(SC,cam);SC.background=bg}
 R3.autoClear=ac;cam.layers.mask=L0;uD.uIW.value.set(0,0,0,0);if(rt)R3.setRenderTarget(null);return rt&&rt.texture}
