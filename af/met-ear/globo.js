/* ================= el globo ================= */
// Una esfera que se calcula punto a punto en la tarjeta gráfica, sin malla: el borde sale nítido a cualquier distancia. El radio de la Tierra vale 1; x sale por 0° N 0° E, y por 0° N 90° E y z por el polo norte
const G=Math.PI/180,FOV=28*G,GL=cv.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance',preserveDrawingBuffer:false}),HQ=!!GL,COARSE=matchMedia('(pointer:coarse)').matches;
const dirG=(lo,la)=>{const c=Math.cos(la*G);return [c*Math.cos(lo*G),c*Math.sin(lo*G),Math.sin(la*G)]},dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],suma=(a,b,k=1)=>[a[0]+k*b[0],a[1]+k*b[1],a[2]+k*b[2]],por=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],uni=a=>por(a,1/Math.hypot(...a)),lola=p=>[Math.atan2(p[1],p[0])/G,Math.asin(cl(p[2],-1,1))/G];
/* ----- la cámara: mira al punto (lon, lat) del suelo desde la distancia d; inc: inclinación desde la vertical; az: hacia dónde queda el norte ----- */
const CM={P:[0,0,0],R:[0,0,0],U:[0,0,0],F:[0,0,0],f:1,cx:0,cy:0,w:1,h:1};
function camara(V){const c=dirG(V.lon,V.lat),E=[-Math.sin(V.lon*G),Math.cos(V.lon*G),0],N=[-Math.sin(V.lat*G)*Math.cos(V.lon*G),-Math.sin(V.lat*G)*Math.sin(V.lon*G),Math.cos(V.lat*G)],ca=Math.cos(V.az),sa=Math.sin(V.az),H=suma(por(N,ca),E,sa),ci=Math.cos(V.inc),si=Math.sin(V.inc);
 CM.R=suma(por(E,ca),N,-sa);CM.F=suma(por(c,-ci),H,si);CM.U=suma(por(H,ci),c,si);CM.P=suma(c,CM.F,-V.d);CM.f=CM.h/2/Math.tan(FOV/2)}
// de un punto de la superficie a la pantalla; null si está al otro lado
function aPant(p){if(dot(p,CM.P)<1.0005)return null;const q=suma(p,CM.P,-1),z=dot(q,CM.F);return z<=0?null:[CM.cx+CM.f*dot(q,CM.R)/z,CM.cy-CM.f*dot(q,CM.U)/z]}
// y de la pantalla a la superficie; borde: si se señala fuera del globo, el punto del borde más cercano
function aTierra(x,y,borde){const v=uni(suma(suma(CM.F,CM.R,(x-CM.cx)/CM.f),CM.U,-(y-CM.cy)/CM.f)),b=dot(CM.P,v),w=suma(CM.P,v,-b),r=Math.hypot(...w);if(r>=1||b>0)return borde?uni(w):null;return suma(w,v,-Math.sqrt(1-r*r))}
/* ----- programas ----- */
const VTX='#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',CAB='#version 300 es\nprecision highp float;precision highp sampler2DArray;\n';
const CAMG='uniform vec3 uP,uR,uU,uFw;uniform vec2 uC;uniform float uF;';
const LUNA=`// la parte del Sol que deja ver la Luna desde un punto; uM: dónde está la Luna, en radios terrestres, y a qué distancia está el Sol (0, si no hay eclipse)
uniform vec4 uM;
float vis(float a){return pow(clamp(a,0.,1.),.7);} // el ojo y la cámara se acostumbran a la penumbra
float luna(vec3 p,vec3 s){if(uM.w<=0.)return 1.;vec3 n=normalize(p),e=n*vec3(1.,1.,.993306);e*=length(p)/sqrt(dot(n,e));vec3 a=normalize(s*uM.w-e),b=uM.xyz-e;float d=length(b),k=length(a-b/d),r=109.076/uM.w,q=.272507/d;if(k>=r+q||dot(a,b)<0.)return 1.;if(k<=abs(q-r))return q>=r?0.:vis(1.-q*q/(r*r));
 float x=(k*k+r*r-q*q)/(2.*k),y=k-x,A=r*r*acos(clamp(x/r,-1.,1.))-x*sqrt(max(r*r-x*x,0.))+q*q*acos(clamp(y/q,-1.,1.))-y*sqrt(max(q*q-y*y,0.));return vis(1.-A/(3.14159265*r*r));}
`;
// La atmósfera: luz del sol que dispersan el aire (más la azul) y la bruma a lo largo de la mirada, con la que se pierde por el camino. La profundidad óptica hacia el sol, con la aproximación de Schüler a la función de Chapman
const ATM=(ecl,malla)=>`const float RT=1.0157,HR=.001256,HM=.00019;const vec3 BR=vec3(36.95,86.,210.9);const float BM=60.;
float cha(float X,float m){float c=sqrt(X*1.5708);if(m>=0.)return c/((c-1.)*m+1.);float s=sqrt(max(1.-m*m,1e-6));return 2.*c*sqrt(s)*exp(min(X-X*s,60.))-c/((c-1.)*-m+1.);}
vec3 pro(float h,float m){return BR*HR*exp(-h/HR)*cha((1.+h)/HR,m)+BM*1.1*HM*exp(-h/HM)*cha((1.+h)/HM,m);}
${ecl?LUNA:'float luna(vec3 p,vec3 s){return 1.;}\n'}vec3 alSol(vec3 p,vec3 s){float r=length(p),m=dot(p,s)/r;if(m<0.&&r*sqrt(max(0.,1.-m*m))<1.)return vec3(0.);return exp(-pro(max(r-1.,0.),m))*luna(p,s);}
// b: P·v; w: punto de la mirada más cercano al centro; rm: su distancia; suelo: si llega a la superficie. Devuelve la luz que añade el aire y, en T, la parte de la del suelo que llega
vec3 aire(vec3 v,vec3 w,float rm,bool su,vec3 s,out vec3 T){T=vec3(1.);if(rm>=RT)return vec3(0.);float z1=sqrt(RT*RT-rm*rm),z0=su?sqrt(max(0.,1.-rm*rm)):-z1,L=z1-z0;vec3 S=vec3(0.),t=vec3(0.);float c=dot(v,s),pR=.0597*(1.+c*c),g=.76,pM=.0796*(1.-g*g)/pow(1.+g*g-2.*g*c,1.5);int N=${malla?'7':'su&&rm<.93?7:14'}; // lejos del borde el aire se cruza casi de frente, y bastan la mitad de pasos
 for(int i=0;i<N;i++){float u=(float(i)+.5)/float(N),z,dz;if(su){z=z0+L*(1.-u)*(1.-u);dz=2.*L*(1.-u)/float(N);}else{float q=1.-2.*u;z=.5*L*q*abs(q);dz=2.*L*abs(q)/float(N);}
  vec3 p=w-v*z;float h=max(length(p)-1.,0.),dR=exp(-h/HR),dM=exp(-h/HM);vec3 e=(BR*dR+BM*1.1*dM)*dz;t+=.5*e;S+=exp(-t)*alSol(p,s)*(BR*dR*pR+BM*dM*pM)*dz;t+=.5*e;}
 T=exp(-t);return S*3.14159;}
`;
// El aire se calcula en una malla de puntos de la pantalla y se reparte entre ellos: de frente cambia tan despacio que no se nota, y en una gráfica integrada es mucho menos trabajo. Cerca del borde del globo (rm, desde .88), donde cambia deprisa, se calcula en cada punto. uV: ancho y alto de la imagen. Con eclipse no se usa: la sombra de la Luna es pequeña
const MAX_=64,MAY=40,VAI=sol=>'#version 300 es\nprecision highp float;\n'+CAMG+`uniform vec2 uV;${sol?'uniform vec3 uS;':''}out vec3 vA,vT;
`+ATM(false,true)+`void main(){vec2 g=vec2(gl_VertexID>>1,gl_InstanceID+(gl_VertexID&1))/vec2(${MAX_}.,${MAY}.),q=(g*uV-uC)/uF;vec3 v=normalize(uFw+q.x*uR+q.y*uU);float b=dot(uP,v);vec3 w=uP-b*v;float rm=length(w);vA=vec3(0.);vT=vec3(1.);if(rm<.98&&b<0.)vA=aire(v,w,rm,true,${sol?'uS':'normalize(uP)'},vT);gl_Position=vec4(g*2.-1.,0.,1.);}`;
const PRE=ecl=>'const float PI=3.14159265;\n'+ATM(ecl)+`vec3 lin(vec3 c){return pow(c,vec3(2.2));}
float ruido(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
// la película: comprime las luces más vivas sin quemarlas
vec4 revela(vec3 c){vec3 e=c/(1.+max(vec3(0.),c-.55)*.62);e=min(e,vec3(1.));e=pow(e,vec3(1./2.2));e+=(ruido(gl_FragCoord.xy)-.5)/200.;return vec4(e,1.);}
`,
// lo que se mira desde cada punto de la pantalla: v, hacia dónde; n, el punto de la Tierra; l, su longitud y su latitud; uv, su sitio en un mapa del mundo; gx y gy, lo que cambia uv de un punto al de al lado; cb, cuánto del punto cae dentro del globo
MIRA=`vec2 q=(gl_FragCoord.xy-uC)/uF;vec3 v=normalize(uFw+q.x*uR+q.y*uU);float b=dot(uP,v);vec3 w=uP-b*v;float rm=length(w),px=-b/uF,cb=b<0.?clamp((1.-rm)/px+.5,0.,1.):0.;vec3 n=rm<1.?w-v*sqrt(1.-rm*rm):w/rm;
 vec2 l=vec2(atan(n.y,n.x),asin(clamp(n.z,-1.,1.)))*180./PI,uv=vec2(l.x/360.+.5,.5-l.y/180.);float x2=fract(uv.x+.5)-.5;vec2 u2=vec2(x2,uv.y),gx=dFdx(uv),gy=dFdy(uv),hx=dFdx(u2),hy=dFdy(u2);if(abs(hx.x)+abs(hy.x)<abs(gx.x)+abs(gy.x)){gx=hx;gy=hy;}
`;
/* ----- la imagen de satélite ----- */
// El suelo es un mapa sin nubes; encima van las nubes de esa hora, y el sol alumbra donde toca. Hay hasta tres recuadros, cada uno con más detalle que el anterior: todo el planeta, Europa (o el tifón) y la península
// Se dibuja en dos pasos. Primero, en un lienzo aparte, cuánto tapan las nubes en cada punto de la pantalla, un recuadro cada vez y el de más detalle encima; después, el globo, que lo lee de ahí las dos veces que le hace falta (para la nube y para su relieve). Todo junto, en una gráfica Intel tardaba 13 s en prepararse y, de cerca, iba a tirones (portátil del profesor, 25 dic 2026)
const PESO_=`// un recuadro no pesa nada en su borde y manda del todo un poco más adentro
float peso(vec2 m,vec2 e,float k){vec2 z=min(m,1.-m)*e;return k*smoothstep(0.,min(e.x,e.y)*.085,min(z.x,z.y));}
`,
// uRr: oeste, norte, ancho y alto del recuadro; uT: por dónde va entre sus dos imágenes, cuánto se ve y si es el planeta entero; uR1, uR2 y uW: los que van encima. Donde uno de ellos manda del todo, este no hace falta
FNU=CAB+CAMG+`uniform vec4 uRr,uR1,uR2;uniform vec3 uT;uniform vec2 uW;uniform sampler2D tA,tB,tF;out vec4 o;const float PI=3.14159265;
`+PESO_+`// ampliada, la imagen se lee suavizada (B-spline cúbica, cuatro lecturas), para que no enseñe sus puntos. x: así; y: sin suavizar
vec2 lee(sampler2D t,vec2 u,vec2 gx,vec2 gy){vec2 n=vec2(textureSize(t,0));float k=max(length(gx*n),length(gy*n)),s=smoothstep(.8,.5,k),c=textureGrad(t,u,gx,gy).r,d=c;
 if(s>0.){vec2 x=u*n-.5,i=floor(x),f=x-i,a=1.-f,w0=a*a*a/6.,w1=(4.-6.*f*f+3.*f*f*f)/6.,w3=f*f*f/6.,g0=w0+w1,g1=1.-g0,w2=g1-w3,p=(i-.5+w1/g0)/n,q=(i+1.5+w3/g1)/n;d=mix(c,(textureLod(t,p,0.).r*g0.x+textureLod(t,vec2(q.x,p.y),0.).r*g1.x)*g0.y+(textureLod(t,vec2(p.x,q.y),0.).r*g0.x+textureLod(t,q,0.).r*g1.x)*g1.y,s);}return vec2(d,c);}
// Entre dos imágenes, cada nube va de su sitio en la primera al que tiene en la segunda: f, los grados que se mueve. Donde está despejado queda siempre un rastro muy tenue del suelo. Lo que es igual en las dos, hasta una décima (fija), no se mueve: si no, las nubes de al lado arrastraban ese rastro y las costas se deformaban. Lo que sí se mueve pasa por encima de ese velo quieto
float fija(float a,float b){return min(min(a,b),.11);}
float sobra(float a,float f){return (a-f)/(1.-f);}
void main(){`+MIRA+`if(rm>1.+3.*px)discard;vec2 e=uRr.zw,z=vec2(360.,180.)/e,m=uT.z>.5?uv:vec2(l.x-uRr.x,uRr.y-l.y)/e,a=gx*z,d=gy*z;float k=uT.z>.5?uT.y:peso(m,e,uT.y);
 if(k<=0.||peso(vec2(l.x-uR1.x,uR1.y-l.y)/uR1.zw,uR1.zw,uW.x)>=1.||peso(vec2(l.x-uR2.x,uR2.y-l.y)/uR2.zw,uR2.zw,uW.y)>=1.)discard;
 vec2 f=uT.x>0.?textureLod(tF,m,0.).rg/e:vec2(0.),p=m-f*uT.x,A=lee(tA,p,a,d);float c=A.x;
 if(uT.x>0.){vec2 q=m+f*(1.-uT.x),B=lee(tB,q,a,d);float x=sobra(A.x,fija(A.y,textureGrad(tB,p,a,d).r)),y=sobra(B.x,fija(textureGrad(tA,q,a,d).r,B.y));c=1.-(1.-fija(textureGrad(tA,m,a,d).r,textureGrad(tB,m,a,d).r))*(1.-mix(x,y,uT.x));}
 o=vec4(clamp(c,0.,1.),0.,0.,k);}`,
// uW: cuánto se ve cada recuadro de cerca, para el suelo y las luces; uNu: puntos que sobran a cada lado en el lienzo de las nubes, y uno partido por su ancho y por su alto. ecl: con la sombra de la Luna
FRS=ecl=>CAB+CAMG+(ecl?'':'in vec3 vA,vT;')+`uniform vec3 uS,uNu;uniform vec4 uR1,uR2;uniform vec2 uQ,uW;uniform sampler2D tSu,tS1,tS2,tLz,tL1,tL2,tNi,tNu;out vec4 o;
`+PRE(ecl)+PESO_+`const vec2 E0=vec2(360.,180.),SG=vec2(1.,-1.);
void main(){`+MIRA+`vec3 T,A,c=vec3(0.);${ecl?'':'if(rm<.88){A=vA;T=vT;}else '}A=aire(v,w,rm,rm<1.,uS,T);
 if(cb>0.){vec2 dx=gx*E0*SG,dy=gy*E0*SG;float mp=.24,nq=texelFetch(tNu,ivec2(gl_FragCoord.xy+uNu.x),0).r,n0=1.-pow(1.-nq,1.3),nu=1.-pow(1.-nq,mix(1.3,3.,smoothstep(.10,.55,nq))),lu=textureGrad(tLz,uv,gx,gy).r,k,so=dot(n,uS);vec3 g=textureGrad(tSu,uv,gx,gy).rgb;
  {vec2 m=vec2(l.x-uR1.x,uR1.y-l.y)/uR1.zw,a=dx*SG/uR1.zw,b=dy*SG/uR1.zw;if((k=peso(m,uR1.zw,uW.x))>0.){g=mix(g,textureGrad(tS1,m,a,b).rgb,k*uQ.x);lu=mix(lu,textureGrad(tL1,m,a,b).r,k*uQ.y);mp=mix(mp,.10,k);}m=vec2(l.x-uR2.x,uR2.y-l.y)/uR2.zw;a=dx*SG/uR2.zw;b=dy*SG/uR2.zw;if((k=peso(m,uR2.zw,uW.y))>0.){g=mix(g,textureGrad(tS2,m,a,b).rgb,k);lu=mix(lu,textureGrad(tL2,m,a,b).r,k);mp=mix(mp,.055,k);}}
  // la nieve y el hielo del mar de ese día; el bosque nevado queda más oscuro
  float ni=textureGrad(tNi,uv,gx,gy).r;{float y=dot(g,vec3(.3,.6,.1)),ag=smoothstep(.17,.09,max(g.r,g.b))*smoothstep(-.004,.012,g.b-g.r);g=mix(g,vec3(.90,.925,.95)*mix(.50+.46*smoothstep(.05,.55,y),.84,ag),ni);}
  // el relieve de las nubes, con el sol bajo: más clara la cara que le da la luz y más oscura la otra
  float re=1.;if(so>-.03&&so<.9&&nq>.015){vec3 E=normalize(vec3(-n.y,n.x,1e-5)),N=cross(n,E);vec2 d=vec2(dot(uS,E),dot(uS,N));float hz=length(d),gp=max(length(dx),length(dy)),pa=min(max(min(1.6*gp,.24),mp),gp*(uNu.x-1.5));
   // a cuántos puntos de la pantalla queda el sitio de al lado, hacia el sol
   d*=pa/max(hz,1e-4)*vec2(1./max(.2,cos(l.y*PI/180.)),1.);vec2 z=vec2(d.x*dy.y-d.y*dy.x,dx.x*d.y-dx.y*d.x)/(dx.x*dy.y-dx.y*dy.x);re=clamp(1.+(nq-textureLod(tNu,(gl_FragCoord.xy+uNu.x+z)*uNu.yz,0.).r)*.026/pa*min(hz/max(so,.13),5.),.55,1.18);}
  float mx=max(g.r,max(g.g,g.b)),mar=max(smoothstep(.17,.09,mx)*smoothstep(-.004,.012,g.b-g.r),smoothstep(.075,.045,mx))*(1.-ni),bri=mar*(1.-nu*nu*nu),no=1.-smoothstep(-.14,.02,so);mar*=(1.-nu)*(1.-nu);g=mix(vec3(dot(g,vec3(.3,.6,.1))),g,.84);vec3 cn=mix(vec3(.80,.81,.82),vec3(.968,.972,.975),smoothstep(.55,.98,nq));if(nu>.001)cn=(cn*n0+dot(textureLod(tSu,uv,2.5).rgb,vec3(.3,.6,.1))*vec3(.985,1.,1.03)*(nu-n0))/nu;vec3 a=lin(mix(g,cn,nu))+mar*vec3(.0015,.0065,.0150);
  float ec=luna(n,uS);vec3 I=so>-.1?alSol(n*(1.00001+.0014*nu),uS):vec3(0.),am=vec3(.42,.63,1.)*.055*smoothstep(-.06,.45,so)*(.02+.98*ec);
  // como en las fotos de satélite, se aclara un poco lo que el sol alumbra de lado, y el blanco de las nubes queda neutro
  I=mix(vec3(dot(I,vec3(.3,.5,.2))),I,mix(1.,.5,smoothstep(.02,.30,so)));c=a*(I*pow(max(so+.012*nu,0.),.56)*re+am);
  // el mar refleja el sol; el viento lo emborrona, y una nube tenue apenas lo tapa
  {vec3 H=normalize(uS-v);float h=max(dot(n,H),0.);c+=bri*I*(.30*pow(h,220.)+.085*pow(h,46.)+.022*pow(h,12.))*smoothstep(0.,.1,so);}
  // de noche: las ciudades, apagadas donde las tapa una nube, y las nubes, a la luz de la luna
  c+=no*(vec3(1.,.70,.36)*lu*lu*2.4*(1.-.92*smoothstep(.1,.8,nu))+a*vec3(.052,.066,.098)*(1.-.5*ni*(1.-nu)));c=c*T+A*.68;}
 o=revela(mix(A,c,cb)*vec3(2.20,2.32,2.62));}`,
/* ----- los mapas de datos ----- */
FRG=hoy=>CAB+CAMG+`in vec3 vA,vT;uniform int uIso;uniform vec4 uL,uRe;uniform float uNi,uMal,uDpr,uT,uMo;uniform sampler2D tSu,tA0,tA1,tA2,tB0,tB1,tB2,tMo,tRam;out vec4 o;
`+PRE(false)+`// un campo, suavizado (B-spline cúbica con cuatro lecturas): así ni los colores ni las isobaras enseñan la cuadrícula. x, y: la magnitud (o las dos componentes del viento); z: cuánto falta para llegar al suelo, en hPa
vec3 cub(sampler2D t,vec2 x,vec2 n){vec2 i=floor(x),f=x-i,a=1.-f,w0=a*a*a/6.,w1=(4.-6.*f*f+3.*f*f*f)/6.,w3=f*f*f/6.,w2=1.-w0-w1-w3,g0=w0+w1,g1=w2+w3,p=(i-.5+w1/g0)/n,q=(i+1.5+w3/g1)/n;return (textureLod(t,vec2(p.x,p.y),0.).rgb*g0.x+textureLod(t,vec2(q.x,p.y),0.).rgb*g1.x)*g0.y+(textureLod(t,vec2(p.x,q.y),0.).rgb*g0.x+textureLod(t,vec2(q.x,q.y),0.).rgb*g1.x)*g1.y;}
`+(hoy?`// el día de hoy: una malla del mundo, cada medio grado
vec3 valor(vec2 l){vec2 n=vec2(720.,361.),x=vec2(l.x-360.*floor((l.x+180.)/360.),90.-l.y)*2.;vec3 a=cub(tA0,x,n);return uT<=0.?a:mix(a,cub(tB0,x,n),uT);}
`:`// uRe: oeste, norte, ancho y alto del recuadro especial (ancho 0, si no lo hay).
vec3 campo(sampler2D g,sampler2D r,sampler2D e,vec2 l){l.x-=360.*floor((l.x+180.)/360.);float m=clamp(min(min(l.x+22.,19.-l.x),min(55.-l.y,l.y-23.)),0.,1.),n=uRe.z>0.?clamp(min(min(l.x-uRe.x,uRe.x+uRe.z-l.x),min(uRe.y-l.y,l.y-uRe.y+uRe.w)),0.,1.):0.;vec3 v=max(m,n)<1.?cub(g,vec2(l.x,90.-l.y),vec2(360.,181.)):vec3(0.);if(m>0.)v=mix(v,cub(r,vec2(l.x+22.,55.-l.y)*4.,vec2(165.,129.)),m);if(n>0.)v=mix(v,cub(e,vec2(l.x-uRe.x,uRe.y-l.y)*4.,vec2(161.,121.)),n);return v;}
// entre dos mapas seguidos, cada cosa va de su sitio en el primero al que tiene en el segundo
vec3 valor(vec2 l){if(uT<=0.)return campo(tA0,tA1,tA2,l);vec2 f=uMo>0.?textureLod(tMo,vec2((l.x+180.)/360.,(90.-l.y)/180.),0.).rg*vec2(1.,-1.):vec2(0.);vec3 a=campo(tA0,tA1,tA2,l-f*uT),b=campo(tB0,tB1,tB2,l+f*(1.-uT));if(uNi>0.&&uMo>0.){a.z=campo(tA0,tA1,tA2,l).z;b.z=campo(tB0,tB1,tB2,l).z;}return mix(a,b,uT);}
`)+`void main(){`+MIRA+`vec3 T,A,c=vec3(0.);if(rm<.88){A=vA;T=vT;}else A=aire(v,w,rm,rm<1.,normalize(uP),T);float mu=max(0.,-dot(n,v));
 if(cb>0.){vec3 d=valor(l);float val=uL.w>.5&&uL.w<1.5?length(d.xy):d.x+uL.z,k=uL.w>1.5?log(1.+max(0.,val))/log(1.+uL.y):uL.w>.5?sqrt(max(0.,val)/uL.y):(val-uL.x)/(uL.y-uL.x);vec3 r=textureGrad(tSu,uv,gx,gy).rgb;float re=dot(lin(r),vec3(.3,.6,.1)),mar=smoothstep(.030,.010,re);
   c=lin(texture(tRam,vec2((clamp(k,0.,1.)*255.+.5)/256.,.5)).rgb);c*=mix(.90+.42*sqrt(re),.90,mar);
   if(uNi>0.){float z=d.z,e=fwidth(z)+1e-5,t=smoothstep(-e,e,z);vec3 gr=mix(vec3(.052,.058,.068),vec3(.12,.125,.13),clamp(sqrt(re)*1.5,0.,1.));c=mix(gr,c,t);}
   if(uIso==1){float z=val/4.,e=length(vec2(dFdx(z),dFdy(z))),t=abs(fract(z-.5)-.5)/max(e,1e-5),gr=abs(fract(val/20.-.5)-.5)*5./max(e,1e-5);float li=max(1.-smoothstep(.25*uDpr,.95*uDpr,t),1.-smoothstep(.55*uDpr,1.25*uDpr,gr))*smoothstep(.30,.12,e);c=mix(c,vec3(.97,.98,1.),.86*li);}
   // paralelos y meridianos
   {vec2 z=vec2(l.x,l.y)/uMal,e=vec2(length(vec2(gx.x,gy.x))*360.,length(vec2(gx.y,gy.y))*180.)/uMal,t=abs(fract(z-.5)-.5)/max(e,vec2(1e-6));float li=max((1.-smoothstep(.25*uDpr,.95*uDpr,t.x))*step(abs(l.y),80.01),1.-smoothstep(.25*uDpr,.95*uDpr,t.y));c=mix(c,vec3(1.),.17*li);}
   c*=.66+.34*pow(mu,.42);c=c*mix(vec3(1.),T,.35)+A*.42*pow(1.-mu,2.2);}
 o=revela(mix(A*.55,c,cb));}`;
// costas y trazos del viento: segmentos con grosor en puntos de la pantalla
const VCO='#version 300 es\n'+CAMG+`uniform vec2 uV;uniform float uG;in vec2 a;in vec3 p,q;out float d,vi;
vec2 pr(vec3 x){vec3 k=x-uP;return uC+uF*vec2(dot(k,uR),dot(k,uU))/max(dot(k,uFw),1e-3);}
void main(){vec2 A=pr(p),B=pr(q),t=B-A;float l=length(t);t=l>1e-4?t/l:vec2(1.,0.);vec2 n=vec2(-t.y,t.x);vec3 m=a.x<.5?p:q;vec2 x=(a.x<.5?A-t*.4:B+t*.4)+n*(a.y-.5)*2.*(uG+1.);d=(a.y-.5)*2.*(uG+1.);vi=dot(m,uP)-1.;if(l>uV.y)x=vec2(-9.);gl_Position=vec4(x/uV*2.-1.,0.,1.);}`,
 FCO=CAB+'uniform float uG;uniform vec4 uK;in float d,vi;out vec4 o;void main(){if(vi<0.)discard;float k=clamp(uG+.5-abs(d),0.,1.)*smoothstep(0.,.02,vi);o=vec4(uK.rgb,uK.a*k);}',
 VVI='#version 300 es\nuniform vec2 uV;uniform float uG,uKp;in vec2 a;in vec4 s;in float k;out float d,al;void main(){vec4 S=vec4(s.x,uV.y/uKp-s.y,s.z,uV.y/uKp-s.w)*uKp;vec2 t=S.zw-S.xy;float l=length(t);t=l>1e-4?t/l:vec2(1.,0.);vec2 n=vec2(-t.y,t.x),x=(a.x<.5?S.xy:S.zw)+n*(a.y-.5)*2.*(uG+1.);d=(a.y-.5)*2.*(uG+1.);al=k;gl_Position=vec4(x/uV*2.-1.,0.,1.);}',
 FVI=CAB+'uniform float uG;uniform vec4 uK;in float d,al;out vec4 o;void main(){o=vec4(uK.rgb,uK.a*al*clamp(uG+.5-abs(d),0.,1.));}',
 FCP=CAB+'uniform sampler2D t;out vec4 o;void main(){o=texelFetch(t,ivec2(gl_FragCoord.xy),0);}';
const TIE=(()=>{const g=GL,T={ok:HQ,n:0};if(!g)return T;
 const prog=(v,f,A)=>{const p=g.createProgram();for(const [t,s] of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);g.attachShader(p,h)}A.forEach((n,i)=>g.bindAttribLocation(p,i,n));g.linkProgram(p);return {p,A,u:{}}},lis=P=>{if(P.ok)return;if(!g.getProgramParameter(P.p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(P.p)+g.getAttachedShaders(P.p).map(s=>g.getShaderInfoLog(s)).join(''));P.ok=true},U=(P,n)=>P.u[n]===undefined?P.u[n]=g.getUniformLocation(P.p,n):P.u[n];
 // los programas grandes se preparan cuando van a hacer falta, no todos al abrir. nu: las nubes; sat y ecl: el globo de satélite, sin eclipse y con él; hoy y mapa: los mapas del día de hoy y los de los guardados. pc: las costas; pv: el viento; pp: al lienzo de la página
 const FTE={nu:()=>[VTX,FNU],sat:()=>[VAI(true),FRS(false)],ecl:()=>[VTX,FRS(true)],hoy:()=>[VAI(false),FRG(true)],mapa:()=>[VAI(false),FRG(false)]},PG={},gra=n=>PG[n]||(PG[n]=prog(...FTE[n](),['a']));
 const pc=prog(VCO,FCO,['a','p','q']),pv=prog(VVI,FVI,['a','s','k']),pp=prog(VTX,FCP,['a']);
 const buf=d=>{const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);if(d)g.bufferData(g.ARRAY_BUFFER,d,g.STATIC_DRAW);return b},bT=buf(new Float32Array([-1,-1,3,-1,-1,3])),bQ=buf(new Float32Array([0,0,1,0,0,1,1,1]));
 const vao=f=>{const v=g.createVertexArray();g.bindVertexArray(v);f();g.bindVertexArray(null);return v},at=(i,b,n,st,of,dv)=>{g.bindBuffer(g.ARRAY_BUFFER,b);g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,g.FLOAT,false,st,of);if(dv)g.vertexAttribDivisor(i,1)};
 const vT=vao(()=>at(0,bT,2,0,0));
 /* texturas */
 const TX={},pon=(k,wS,wT,mi,ma)=>{const t=TX[k]||(TX[k]={t:g.createTexture()});g.bindTexture(g.TEXTURE_2D,t.t);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,wS);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,wT);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,mi);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,ma);return t},C=g.CLAMP_TO_EDGE,R=g.REPEAT,Li=g.LINEAR;g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);
 const vacia=(k,q)=>{pon(k,C,C,Li,Li);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(q))};for(const k of['suelo','tRam','nada'])vacia(k,[0,0,0,255]);
 const aniso=g.getExtension('EXT_texture_filter_anisotropic');
 // una imagen, en color o en gris (un byte por punto); rep: si da la vuelta al mundo
 T.imagen=(k,im,rep,gris)=>{pon(k,rep?R:C,C,g.LINEAR_MIPMAP_LINEAR,Li);if(aniso)g.texParameterf(g.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,g.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));if(gris)g.texImage2D(g.TEXTURE_2D,0,g.R8,g.RED,g.UNSIGNED_BYTE,im);else g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,im);g.generateMipmap(g.TEXTURE_2D)};
 // un mapa en la ranura k (0 o 1): a, b: la magnitud, o las dos componentes del viento, en cada malla, y lo que vale cada paso; of: lo que se le resta; ps, p: presión del suelo (medio hPa por paso) y nivel
 const HF=THREE.DataUtils.toHalfFloat;for(const k of[0,1])for(const i of[0,1,2]){vacia('tC'+k+i,[0,0,0,255]);TX['tC'+k+i].v=0}
 T.campo=(k,a,b,f,of,ps,p,ML=MAL)=>{for(let i=0;i<3;i++){const n='tC'+k+i;if(!a[i]){if(!TX[n]||TX[n].v!==0){vacia(n,[0,0,0,255]);TX[n].v=0}continue}const {w,h}=ML[i],d=new Uint16Array(w*h*4);for(let j=0;j<w*h;j++){d[4*j]=HF(a[i][j]*f-of);d[4*j+1]=b?HF(b[i][j]*f):0;d[4*j+2]=ps?HF(ps[i][j]*.5-p):0}pon(n,i?C:R,C,Li,Li);TX[n].v=1;g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,w,h,0,g.RGBA,g.HALF_FLOAT,d)}};
 // para calcular imágenes en la propia tarjeta (vivo.js). T.hoja: una textura vacía, de 1 o 4 bytes por punto; T.pasa: la rellena con un programa entre dos alturas (0…1), con las texturas TT y lo que ponga un(sitio); sobre: se mezcla con lo que haya, con su opacidad; T.mip: sus reducciones; T.mira: la lee, reducida a w × h puntos de un byte
 const fd=g.createFramebuffer(),fija=k=>{g.bindFramebuffer(g.FRAMEBUFFER,fd);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,TX[k].t,0)};T.prog=f=>prog(VTX,f,['a']);T.hay=k=>!!TX[k];
 // los pesos de una red van en un bloque: como variables sueltas no caben en la tarjeta de muchos móviles
 T.pesos=a=>{const b=g.createBuffer();g.bindBuffer(g.UNIFORM_BUFFER,b);g.bufferData(g.UNIFORM_BUFFER,a,g.STATIC_DRAW);g.bindBuffer(g.UNIFORM_BUFFER,null);return b};
 T.hoja=(k,w,h,can,rep)=>{const t=pon(k,rep?R:C,C,g.LINEAR_MIPMAP_LINEAR,Li);if(can===1&&aniso)g.texParameterf(g.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,g.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));if(can===1)g.texImage2D(g.TEXTURE_2D,0,g.R8,w,h,0,g.RED,g.UNSIGNED_BYTE,null);else g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);t.w=w;t.h=h};
 // una textura vacía para leer punto por punto, sin reducciones, y una franja de una imagen, que va a la altura y
 T.vacia=(k,w,h)=>{const t=pon(k,C,C,Li,Li);if(t.w!==w||t.h!==h)g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);t.w=w;t.h=h};T.franja=(k,im,y)=>{g.bindTexture(g.TEXTURE_2D,TX[k].t);g.texSubImage2D(g.TEXTURE_2D,0,0,y,g.RGBA,g.UNSIGNED_BYTE,im)};
 T.pasa=(P,k,TT,un,a=0,b=1,sobre=false)=>{lis(P);const {w,h}=TX[k],y=Math.round(a*h);fija(k);g.viewport(0,0,w,h);g.enable(g.SCISSOR_TEST);g.scissor(0,y,w,Math.round(b*h)-y);if(sobre){g.enable(g.BLEND);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA)}else g.disable(g.BLEND);g.useProgram(P.p);TT.forEach(([n,t],i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,(TX[t]||TX.nada).t);g.uniform1i(U(P,n),i)});g.activeTexture(g.TEXTURE0);un(n=>U(P,n),g);g.bindVertexArray(vT);g.drawArrays(g.TRIANGLES,0,3);g.bindVertexArray(null);g.disable(g.SCISSOR_TEST);g.disable(g.BLEND);g.bindFramebuffer(g.FRAMEBUFFER,null)};
 T.cambia=(a,b)=>{if(TX[b])g.deleteTexture(TX[b].t);TX[b]=TX[a];delete TX[a]};
 T.mip=k=>{g.bindTexture(g.TEXTURE_2D,TX[k].t);g.generateMipmap(g.TEXTURE_2D)};
 let pr=null;T.mira=(k,w,h)=>{pr=pr||T.prog(CAB+'uniform sampler2D t;uniform vec2 uZ;out vec4 o;float r(vec2 p,float i){return textureLod(t,vec2(p.x*4.+i+.5,p.y+.5)/uZ,log2(float(textureSize(t,0).x)/uZ.x)).r;}void main(){vec2 p=floor(gl_FragCoord.xy);o=vec4(r(p,0.),r(p,1.),r(p,2.),r(p,3.));}');const n='mira'+w;if(!TX[n])T.hoja(n,w/4,h,4,false);T.pasa(pr,n,[['t',k]],u=>g.uniform2f(u('uZ'),w,h));fija(n);const b=g.createBuffer();g.bindBuffer(g.PIXEL_PACK_BUFFER,b);g.bufferData(g.PIXEL_PACK_BUFFER,w*h,g.STREAM_READ);g.readPixels(0,0,w/4,h,g.RGBA,g.UNSIGNED_BYTE,0);g.bindBuffer(g.PIXEL_PACK_BUFFER,null);g.bindFramebuffer(g.FRAMEBUFFER,null);const s=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);g.flush();return new Promise(si=>{let i=0;const m=()=>{if(i++<120&&g.clientWaitSync(s,0,0)===g.TIMEOUT_EXPIRED){setTimeout(m,12);return}g.deleteSync(s);const d=new Uint8Array(w*h);g.bindBuffer(g.PIXEL_PACK_BUFFER,b);g.getBufferSubData(g.PIXEL_PACK_BUFFER,0,d);g.bindBuffer(g.PIXEL_PACK_BUFFER,null);g.deleteBuffer(b);si(d)};setTimeout(m,8)})};
 T.quita=k=>{if(TX[k]){g.deleteTexture(TX[k].t);delete TX[k]}};T.max=g.getParameter(g.MAX_TEXTURE_SIZE);
 // lo que se mueven las nubes de una imagen a la siguiente: grados hacia el este y hacia el sur
 T.flujo=(k,u,v,w,h,rep,z=.02)=>{const d=new Uint16Array(w*h*2);for(let i=0;i<w*h;i++){d[2*i]=HF(u[i]*z);d[2*i+1]=HF(v[i]*z)}pon(k,rep?R:C,C,Li,Li);g.texImage2D(g.TEXTURE_2D,0,g.RG16F,w,h,0,g.RG,g.HALF_FLOAT,d)};
 T.rampa=L=>{const d=new Uint8Array(1024),c=L.map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)));for(let i=0;i<256;i++){const x=i/255*(c.length-1),j=Math.min(c.length-2,Math.floor(x));for(let q=0;q<3;q++)d[4*i+q]=Math.round(c[j][q]+(x-j)*(c[j+1][q]-c[j][q]));d[4*i+3]=255}pon('tRam',C,C,Li,Li);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,256,1,0,g.RGBA,g.UNSIGNED_BYTE,d)};
 /* costas */
 let vC=null,nC=0;T.costas=A=>{const o=[];for(let j=0;j<A.length;){const n=A[j++];let a=null;for(let i=0;i<n;i++,j+=2){const b=dirG(A[j]/160,A[j+1]/160);if(a)o.push(...a,...b);a=b}}nC=o.length/6;const b=buf(new Float32Array(o));vC=vao(()=>{at(0,bQ,2,0,0);at(1,b,3,24,0,1);at(2,b,3,24,12,1)})};
 /* trazos del viento */
 const NV=26000,bV=buf();g.bufferData(g.ARRAY_BUFFER,NV*20,g.DYNAMIC_DRAW);const vV=vao(()=>{at(0,bQ,2,0,0);at(1,bV,4,20,0,1);at(2,bV,1,20,16,1)});T.NV=NV;
 /* lienzo intermedio: el globo, que solo se rehace si cambia algo */
 const fb=g.createFramebuffer();let fw=0,fh=0;const lienzo=(w,h)=>{if(w===fw&&h===fh)return;fw=w;fh=h;pon('tFb',C,C,g.NEAREST,g.NEAREST);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,TX.tFb.t,0)};
 // y el de las nubes, con BOR puntos de más a cada lado como mucho, para que su relieve llegue igual hasta el borde de la pantalla
 const BOR=50,fn=g.createFramebuffer(),F16=g.getExtension('EXT_color_buffer_float')||g.getExtension('EXT_color_buffer_half_float');let nw=0,nh=0;const lienzoN=(w,h)=>{if(w===nw&&h===nh)return;nw=w;nh=h;for(const f of F16?[1,0]:[0]){pon('tNu',C,C,Li,Li);if(f)g.texImage2D(g.TEXTURE_2D,0,g.R16F,w,h,0,g.RED,g.HALF_FLOAT,null);else g.texImage2D(g.TEXTURE_2D,0,g.R8,w,h,0,g.RED,g.UNSIGNED_BYTE,null);g.bindFramebuffer(g.FRAMEBUFFER,fn);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,TX.tNu.t,0);if(g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE)break}};
 // o: los puntos que sobran a cada lado
 const cam=(P,k,o=0)=>{for(const [n,v] of[['uP',CM.P],['uR',CM.R],['uU',CM.U],['uFw',CM.F]])g.uniform3f(U(P,n),...v);g.uniform2f(U(P,'uC'),CM.cx*k+o,(CM.h-CM.cy)*k+o);g.uniform1f(U(P,'uF'),CM.f*k)};
 const pinta=(P,k,TT,o)=>{g.useProgram(P.p);cam(P,k,o);TT.forEach(([n,t],i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,(TX[t]||TX.nada).t);g.uniform1i(U(P,n),i)});g.activeTexture(g.TEXTURE0);g.bindVertexArray(vT)};
 // o: {sat: null, si son datos; o {S: hacia el sol; M: la Luna y la distancia al Sol; ni: textura de la nieve; N: los tres recuadros, [{a, b, f: texturas; t: por dónde va; w: cuánto se ve; r: [oeste, norte, ancho, alto]; s, l: suelo y luces}]}; hoy: si los mapas son los del día de hoy; iso; k: ranuras de los dos mapas; t: por dónde va entre uno y otro; mo: textura del movimiento; R: el recuadro especial; L: [a, b, lo que se restó al campo, forma]; ni: nivel; mal: grados entre líneas de la malla; costa: grosor}
 // si un recuadro manda del todo en toda la pantalla, no hace falta dibujar los de debajo
 const cubre=(z,b)=>{if(z.w<1)return false;const [o,n,a,h]=z.r,m=Math.min(a,h)*.085+.3;for(let i=0;i<=8;i++)for(let j=0;j<=8;j++){if(i%8&&j%8)continue;const p=aTierra(-b+(CM.w+2*b)*i/8,-b+(CM.h+2*b)*j/8);if(!p)return false;const [x,y]=lola(p);if(x<o+m||x>o+a-m||y>n-m||y<n-h+m)return false}return true};
 const NO=[0,0,1,1],nubes=(N,k,w,h)=>{const P=gra('nu');lis(P);lienzoN(w+2*BOR,h+2*BOR);const gp=(Math.hypot(...CM.P)-1)/(CM.f*k)/G,de=cubre(N[2],BOR/k)?2:cubre(N[1],BOR/k)?1:0,b=Math.ceil(Math.max(5,Math.min(BOR,[.24,.10,.055][de]/gp+2.5))),r=N.map(z=>z.r[2]?z.r:NO);
  g.bindFramebuffer(g.FRAMEBUFFER,fn);g.viewport(0,0,w+2*b,h+2*b);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.enable(g.BLEND);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);
  for(let i=de;i<3;i++){const z=N[i];if(!(z.w>0))continue;pinta(P,k,[['tA',z.a],['tB',z.b],['tF',z.f]],b);g.uniform4f(U(P,'uRr'),...r[i]);g.uniform3f(U(P,'uT'),z.t,z.w,i?0:1);g.uniform4f(U(P,'uR1'),...r[1]);g.uniform4f(U(P,'uR2'),...r[2]);g.uniform2f(U(P,'uW'),i<1?N[1].w:0,i<2?N[2].w:0);g.drawArrays(g.TRIANGLES,0,3)}
  g.disable(g.BLEND);return [b,1/nw,1/nh]};
 T.globo=(o,k)=>{const w=Math.round(CM.w*k),h=Math.round(CM.h*k),q=o.sat;let mal=true;lienzo(w,h);
  if(q){const N=q.N,b=nubes(N,k,w,h),P=gra(q.M?'ecl':'sat');mal=!q.M;lis(P);g.bindFramebuffer(g.FRAMEBUFFER,fb);g.viewport(0,0,w,h);pinta(P,k,[['tNu','tNu'],['tSu','suelo'],['tLz','luces'],['tS1',N[1].s],['tL1',N[1].l],['tS2',N[2].s],['tL2',N[2].l],['tNi',q.ni]]);g.uniform3f(U(P,'uNu'),...b);g.uniform3f(U(P,'uS'),...q.S);if(q.M)g.uniform4f(U(P,'uM'),...q.M);g.uniform2f(U(P,'uW'),N[1].w,N[2].w);g.uniform4f(U(P,'uR1'),...(N[1].r[2]?N[1].r:NO));g.uniform4f(U(P,'uR2'),...N[2].r);g.uniform2f(U(P,'uQ'),N[1].s?1:0,N[1].l?1:0)}
  else{const P=gra(o.hoy?'hoy':'mapa');lis(P);g.bindFramebuffer(g.FRAMEBUFFER,fb);g.viewport(0,0,w,h);g.disable(g.BLEND);pinta(P,k,[['tSu','suelo'],['tRam','tRam'],...[0,1,2].flatMap(i=>[['tA'+i,'tC'+o.k[0]+i],['tB'+i,'tC'+o.k[1]+i]]),['tMo',o.mo||'nada']]);g.uniform1f(U(P,'uT'),o.t);g.uniform1f(U(P,'uMo'),o.mo?1:0);g.uniform4f(U(P,'uRe'),...(o.R||[0,0,0,0]));g.uniform1i(U(P,'uIso'),o.iso?1:0);g.uniform4f(U(P,'uL'),...o.L);g.uniform1f(U(P,'uNi'),o.ni);g.uniform1f(U(P,'uMal'),o.mal);g.uniform1f(U(P,'uDpr'),k)}
  if(mal){const P=q?gra('sat'):gra(o.hoy?'hoy':'mapa');g.uniform2f(U(P,'uV'),w,h);g.bindVertexArray(null);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,2*MAX_+2,MAY)}else g.drawArrays(g.TRIANGLES,0,3);
  if(vC&&o.costa){lis(pc);g.enable(g.BLEND);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);g.useProgram(pc.p);cam(pc,k);g.uniform2f(U(pc,'uV'),w,h);g.bindVertexArray(vC);for(const [r,q] of o.color?[[o.costa*k*.42,o.color]]:[[o.costa*k*.5+.7*k,[.02,.05,.09,.42]],[o.costa*k*.5,[.97,.98,1,.92]]]){g.uniform1f(U(pc,'uG'),r);g.uniform4f(U(pc,'uK'),...q);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,nC)}g.disable(g.BLEND)}T.n++};
 // al lienzo de la página, con n trazos de viento encima (d: x0, y0, x1, y1 en puntos de la página, opacidad)
 T.pinta=(k,d,n,gr=1)=>{const w=Math.round(CM.w*k),h=Math.round(CM.h*k);lis(pp);g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,w,h);g.disable(g.BLEND);g.useProgram(pp.p);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,TX.tFb.t);g.uniform1i(U(pp,'t'),0);g.bindVertexArray(vT);g.drawArrays(g.TRIANGLES,0,3);
  if(n){lis(pv);g.bindBuffer(g.ARRAY_BUFFER,bV);g.bufferSubData(g.ARRAY_BUFFER,0,d,0,n*5);g.enable(g.BLEND);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);g.useProgram(pv.p);g.uniform2f(U(pv,'uV'),w,h);g.uniform1f(U(pv,'uKp'),k);g.bindVertexArray(vV);for(const [r,q] of[[1.25*k*gr,[.02,.05,.10,.38]],[.62*k*gr,[1,1,1,.95]]]){g.uniform1f(U(pv,'uG'),r);g.uniform4f(U(pv,'uK'),...q);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,n)}g.disable(g.BLEND)}g.bindVertexArray(null)};
 const KH=g.getExtension('KHR_parallel_shader_compile');T.lista=P=>!KH||!!P.ok||g.getProgramParameter(P.p,KH.COMPLETION_STATUS_KHR);T.prepara=n=>{gra(n)};T.listo=n=>[...(n==='sat'||n==='ecl'?['nu',n]:[n]).map(gra),pc,pv,pp].every(T.lista);cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',()=>{window.__sola=1;location.reload()});T.px=()=>{const b=new Uint8Array(4);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,b)};return T})();
