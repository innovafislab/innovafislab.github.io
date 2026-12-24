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
// La atmósfera: luz del sol que dispersan el aire (más la azul) y la bruma a lo largo de la mirada, con la que se pierde por el camino. La profundidad óptica hacia el sol, con la aproximación de Schüler a la función de Chapman
const ATM=`const float RT=1.0157,HR=.001256,HM=.00019;const vec3 BR=vec3(36.95,86.,210.9);const float BM=60.;
float cha(float X,float m){float c=sqrt(X*1.5708);if(m>=0.)return c/((c-1.)*m+1.);float s=sqrt(max(1.-m*m,1e-6));return 2.*c*sqrt(s)*exp(min(X-X*s,60.))-c/((c-1.)*-m+1.);}
vec3 pro(float h,float m){return BR*HR*exp(-h/HR)*cha((1.+h)/HR,m)+BM*1.1*HM*exp(-h/HM)*cha((1.+h)/HM,m);}
vec3 alSol(vec3 p,vec3 s){float r=length(p),m=dot(p,s)/r;if(m<0.&&r*sqrt(max(0.,1.-m*m))<1.)return vec3(0.);return exp(-pro(max(r-1.,0.),m));}
// b: P·v; w: punto de la mirada más cercano al centro; rm: su distancia; suelo: si llega a la superficie. Devuelve la luz que añade el aire y, en T, la parte de la del suelo que llega
vec3 aire(vec3 v,vec3 w,float rm,bool su,vec3 s,out vec3 T){T=vec3(1.);if(rm>=RT)return vec3(0.);float z1=sqrt(RT*RT-rm*rm),z0=su?sqrt(max(0.,1.-rm*rm)):-z1,L=z1-z0;vec3 S=vec3(0.),t=vec3(0.);float c=dot(v,s),pR=.0597*(1.+c*c),g=.76,pM=.0796*(1.-g*g)/pow(1.+g*g-2.*g*c,1.5);const int N=14;
 for(int i=0;i<N;i++){float u=(float(i)+.5)/float(N),z,dz;if(su){z=z0+L*(1.-u)*(1.-u);dz=2.*L*(1.-u)/float(N);}else{float q=1.-2.*u;z=.5*L*q*abs(q);dz=2.*L*abs(q)/float(N);}
  vec3 p=w-v*z;float h=max(length(p)-1.,0.),dR=exp(-h/HR),dM=exp(-h/HM);vec3 e=(BR*dR+BM*1.1*dM)*dz;t+=.5*e;S+=exp(-t)*alSol(p,s)*(BR*dR*pR+BM*dM*pM)*dz;t+=.5*e;}
 T=exp(-t);return S*3.14159;}
`;
const FRG=CAB+CAMG+`uniform vec3 uS;uniform int uM,uIso;uniform vec4 uL;uniform vec2 uReg;uniform float uNi,uMal,uDpr;uniform sampler2D tDia,tLuz,tRel,tCg,tCr,tMg,tMr,tRam,tMet;uniform sampler2DArray tAlt;uniform int uTe[9];uniform float uMet;out vec4 o;
const float PI=3.14159265;
`+ATM+`
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
// un campo, suavizado (B-spline cúbica con cuatro lecturas): así ni los colores ni las isobaras enseñan la cuadrícula
vec2 cub(sampler2D t,vec2 x,vec2 n){vec2 i=floor(x),f=x-i,a=1.-f,w0=a*a*a/6.,w1=(4.-6.*f*f+3.*f*f*f)/6.,w3=f*f*f/6.,w2=1.-w0-w1-w3,g0=w0+w1,g1=w2+w3,p=(i-.5+w1/g0)/n,q=(i+1.5+w3/g1)/n;return (textureLod(t,vec2(p.x,p.y),0.).rg*g0.x+textureLod(t,vec2(q.x,p.y),0.).rg*g1.x)*g0.y+(textureLod(t,vec2(p.x,q.y),0.).rg*g0.x+textureLod(t,vec2(q.x,q.y),0.).rg*g1.x)*g1.y;}
vec2 campo(sampler2D g,sampler2D r,vec2 l){float m=clamp(min(min(l.x+22.,19.-l.x),min(55.-l.y,l.y-23.)),0.,1.);vec2 v=cub(g,vec2(l.x,90.-l.y),vec2(360.,181.));return m>0.?mix(v,cub(r,vec2(l.x+22.,55.-l.y)*4.,vec2(165.,129.)),m):v;}
// la imagen del día: el mapa general y, de cerca, las teselas con más detalle
vec3 dia(vec2 l,vec2 uv,vec2 gx,vec2 gy){vec3 c=textureGrad(tDia,uv,gx,gy).rgb;float e=max(length(gx*vec2(5760.,2880.)),length(gy*vec2(5760.,2880.)));if(e<1.9){int i=int(floor((l.x+180.)/90.))%4,j=l.y>=0.?0:1,t=uTe[i+4*j];float k=smoothstep(1.9,1.2,e);if(t>=0)c=mix(c,textureLod(tAlt,vec3(fract((l.x+180.)/90.),fract((90.-l.y)/90.),float(t)),0.).rgb,k);
  vec2 q=vec2(l.x+22.5,67.5-l.y)/45.;if(uTe[8]>=0&&e<1.3){float m=min(min(q.x,1.-q.x),min(q.y,1.-q.y));if(m>0.)c=mix(c,textureLod(tAlt,vec3(q,float(uTe[8])),0.).rgb,smoothstep(0.,.03,m)*smoothstep(1.3,.9,e));}}return c;}
float ruido(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){vec2 q=(gl_FragCoord.xy-uC)/uF;vec3 v=normalize(uFw+q.x*uR+q.y*uU);float b=dot(uP,v);vec3 w=uP-b*v;float rm=length(w),px=-b/uF,cb=b<0.?clamp((1.-rm)/px+.5,0.,1.):0.;vec3 n=rm<1.?w-v*sqrt(1.-rm*rm):w/rm;
 vec2 l=vec2(atan(n.y,n.x),asin(clamp(n.z,-1.,1.)))*180./PI,uv=vec2(l.x/360.+.5,.5-l.y/180.);float x2=fract(uv.x+.5)-.5;vec2 u2=vec2(x2,uv.y),gx=dFdx(uv),gy=dFdy(uv),hx=dFdx(u2),hy=dFdy(u2);if(abs(hx.x)+abs(hy.x)<abs(gx.x)+abs(gy.x)){gx=hx;gy=hy;}
 vec3 s=uM==0?uS:normalize(uP),T,A=aire(v,w,rm,rm<1.,s,T),c=vec3(0.);float mu=max(0.,-dot(n,v));
 if(cb>0.){if(uM==0){vec3 a=lin(dia(l,uv,gx,gy));float so=dot(n,s),de=smoothstep(-.02,.14,so),no=1.-smoothstep(-.14,.02,so),f=0.,nm=0.;vec3 em=vec3(0.);
   // el recuadro de Meteosat, de la hora elegida, con el color ajustado al del otro satélite; al ponerse el sol, el propio Meteosat pasa a la imagen de noche (nm)
   vec2 m=vec2((l.x+14.)/23.,(47.-l.y)/15.);if(uMet>0.&&m.x>0.&&m.x<1.&&m.y>0.&&m.y<1.){vec2 z=min(m,1.-m)*vec2(23.,15.);f=smoothstep(0.,1.6,min(z.x,z.y))*uMet;vec3 g=textureGrad(tMet,m,gx*vec2(360./23.,12.),gy*vec2(360./23.,12.)).rgb,h=lin(clamp(vec3(.0443,.004,.0176)+g*(vec3(-.0598,-.0306,.118)+g*(vec3(2.9317,3.0797,2.839)-g*vec3(1.7913,1.9501,1.904))),0.,1.));a=mix(a,h,f);nm=1.-smoothstep(.03,.26,so);em=lin(g)*vec3(.34,.36,.40);}
   float cla=max(a.r,max(a.g,a.b)),mar=(1.-smoothstep(.010,.40,cla))*smoothstep(-.005,.003,a.b-a.r);vec3 I=so>-.1?alSol(n*1.00001,s):vec3(0.);
   vec3 am=vec3(.42,.63,1.)*.055*smoothstep(-.06,.45,so);c=a*(I*max(so,0.)+am);
   // el mar refleja el sol; el viento lo emborrona
   vec3 H=normalize(s-v);float k=max(dot(n,H),0.);c+=mar*I*(.42*pow(k,220.)+.10*pow(k,46.)+.022*pow(k,12.))*smoothstep(0.,.1,so);
   // de noche: las ciudades y las nubes, a la luz de la luna
   float lu=texture(tLuz,uv).r;c+=no*(1.-f)*(vec3(1.,.70,.36)*lu*lu*1.6*smoothstep(.55,.12,cla)+a*vec3(.040,.050,.074));c=mix(c,em*T,f*nm);
   c=c*T+A;}
  else{vec2 d=campo(tCg,tCr,l);float val=uL.w>.5&&uL.w<1.5?length(d):d.x+uL.z,k=uL.w>1.5?log(1.+max(0.,val))/log(1.+uL.y):(val-uL.x)/(uL.y-uL.x);vec3 r=textureGrad(tRel,uv,gx,gy).rgb;float re=dot(lin(r),vec3(.3,.6,.1)),mar=smoothstep(.030,.010,re);
   c=lin(texture(tRam,vec2((clamp(k,0.,1.)*255.+.5)/256.,.5)).rgb);c*=mix(.90+.42*sqrt(re),.90,mar);
   if(uNi>0.){vec2 g=campo(tMg,tMr,l);float z=min(g.x,g.y*.1),e=fwidth(z)+1e-5,t=smoothstep(-e,e,z);vec3 gr=mix(vec3(.052,.058,.068),vec3(.12,.125,.13),clamp(sqrt(re)*1.5,0.,1.));c=mix(gr,c,t);}
   if(uIso==1){float z=val/4.,e=length(vec2(dFdx(z),dFdy(z))),t=abs(fract(z-.5)-.5)/max(e,1e-5),gr=abs(fract(val/20.-.5)-.5)*5./max(e,1e-5);float li=max(1.-smoothstep(.25*uDpr,.95*uDpr,t),1.-smoothstep(.55*uDpr,1.25*uDpr,gr))*smoothstep(.30,.12,e);c=mix(c,vec3(.97,.98,1.),.86*li);}
   // paralelos y meridianos
   {vec2 z=vec2(l.x,l.y)/uMal,e=vec2(length(vec2(gx.x,gy.x))*360.,length(vec2(gx.y,gy.y))*180.)/uMal,t=abs(fract(z-.5)-.5)/max(e,vec2(1e-6));float li=max((1.-smoothstep(.25*uDpr,.95*uDpr,t.x))*step(abs(l.y),80.01),1.-smoothstep(.25*uDpr,.95*uDpr,t.y));c=mix(c,vec3(1.),.17*li);}
   c*=.66+.34*pow(mu,.42);c=c*mix(vec3(1.),T,.35)+A*.42*pow(1.-mu,2.2);}}
 vec3 f=A*(uM==0?1.:.55);c=mix(f,c,cb);c*=uM==0?vec3(2.20,2.32,2.62):vec3(1.);
 // la película: comprime las luces más vivas sin quemarlas
 vec3 e=c/(1.+max(vec3(0.),c-.55)*.62);e=min(e,vec3(1.));e=pow(e,vec3(1./2.2));e+=(ruido(gl_FragCoord.xy)-.5)/200.;o=vec4(e,1.);}`;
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
 const pg=prog(VTX,FRG,['a']),pc=prog(VCO,FCO,['a','p','q']),pv=prog(VVI,FVI,['a','s','k']),pp=prog(VTX,FCP,['a']);
 const buf=d=>{const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);if(d)g.bufferData(g.ARRAY_BUFFER,d,g.STATIC_DRAW);return b},bT=buf(new Float32Array([-1,-1,3,-1,-1,3])),bQ=buf(new Float32Array([0,0,1,0,0,1,1,1]));
 const vao=f=>{const v=g.createVertexArray();g.bindVertexArray(v);f();g.bindVertexArray(null);return v},at=(i,b,n,st,of,dv)=>{g.bindBuffer(g.ARRAY_BUFFER,b);g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,g.FLOAT,false,st,of);if(dv)g.vertexAttribDivisor(i,1)};
 const vT=vao(()=>at(0,bT,2,0,0));
 /* texturas */
 const TX={},pon=(k,wS,wT,mi,ma)=>{const t=TX[k]||(TX[k]={t:g.createTexture()});g.bindTexture(g.TEXTURE_2D,t.t);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,wS);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,wT);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,mi);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,ma);return t},C=g.CLAMP_TO_EDGE,R=g.REPEAT,Li=g.LINEAR;g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);
 const vacia=(k,q)=>{pon(k,C,C,Li,Li);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(q))};for(const k of['tDia','tLuz','tRel','tRam','tMet'])vacia(k,[0,0,0,255]);
 const aniso=g.getExtension('EXT_texture_filter_anisotropic');
 T.imagen=(k,im,rep)=>{pon(k,rep?R:C,C,g.LINEAR_MIPMAP_LINEAR,Li);if(aniso)g.texParameterf(g.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,g.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,im);g.generateMipmap(g.TEXTURE_2D)};
 const HF=THREE.DataUtils.toHalfFloat,camp=(k,a,b,q,w,h,rep,of)=>{const d=new Uint16Array(w*h*2);for(let i=0;i<w*h;i++){d[2*i]=HF(a[i]-of);d[2*i+1]=b?HF(b[i]):0}pon(k,rep?R:C,C,Li,Li);g.texImage2D(g.TEXTURE_2D,0,g.RG16F,w,h,0,g.RG,g.HALF_FLOAT,d)};for(const k of['tCg','tCr','tMg','tMr'])camp(k,[0],null,0,1,1,false,0);
 T.campo=(k,a,b,of=0)=>{camp('t'+k+'g',a[0],b&&b[0],0,360,181,true,of);camp('t'+k+'r',a[1],b&&b[1],0,165,129,false,of)};
 T.rampa=L=>{const d=new Uint8Array(1024),c=L.map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)));for(let i=0;i<256;i++){const x=i/255*(c.length-1),j=Math.min(c.length-2,Math.floor(x));for(let q=0;q<3;q++)d[4*i+q]=Math.round(c[j][q]+(x-j)*(c[j+1][q]-c[j][q]));d[4*i+3]=255}pon('tRam',C,C,Li,Li);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,256,1,0,g.RGBA,g.UNSIGNED_BYTE,d)};
 /* teselas: hasta ocho a la vez; la que lleva más tiempo sin verse deja su sitio */
 const TE=T.te={n:COARSE?5:8,L:[],pos:new Int32Array(9).fill(-1),t:null};T.tesela=(i,im)=>{if(!TE.t){TE.t=g.createTexture();g.bindTexture(g.TEXTURE_2D_ARRAY,TE.t);g.texStorage3D(g.TEXTURE_2D_ARRAY,1,g.RGBA8,1440,1440,TE.n);for(const [p,v] of[[g.TEXTURE_WRAP_S,C],[g.TEXTURE_WRAP_T,C],[g.TEXTURE_MIN_FILTER,Li],[g.TEXTURE_MAG_FILTER,Li]])g.texParameteri(g.TEXTURE_2D_ARRAY,p,v);TE.L=Array.from({length:TE.n},()=>({i:-1,u:0}))}
  if(TE.pos[i]>=0)return;let j=0;TE.L.forEach((q,m)=>{if(q.i<0&&TE.L[j].i>=0||(q.i<0)===(TE.L[j].i<0)&&q.u<TE.L[j].u)j=m});if(TE.L[j].i>=0)TE.pos[TE.L[j].i]=-1;TE.L[j]={i,u:performance.now()};TE.pos[i]=j;g.bindTexture(g.TEXTURE_2D_ARRAY,TE.t);g.texSubImage3D(g.TEXTURE_2D_ARRAY,0,0,0,j,1440,1440,1,g.RGBA,g.UNSIGNED_BYTE,im)};
 T.usa=i=>{const j=TE.pos[i];if(j>=0)TE.L[j].u=performance.now()};
 /* costas */
 let vC=null,nC=0;T.costas=A=>{const o=[];for(let j=0;j<A.length;){const n=A[j++];let a=null;for(let i=0;i<n;i++,j+=2){const b=dirG(A[j]/160,A[j+1]/160);if(a)o.push(...a,...b);a=b}}nC=o.length/6;const b=buf(new Float32Array(o));vC=vao(()=>{at(0,bQ,2,0,0);at(1,b,3,24,0,1);at(2,b,3,24,12,1)})};
 /* trazos del viento */
 const NV=26000,bV=buf();g.bufferData(g.ARRAY_BUFFER,NV*20,g.DYNAMIC_DRAW);const vV=vao(()=>{at(0,bQ,2,0,0);at(1,bV,4,20,0,1);at(2,bV,1,20,16,1)});T.NV=NV;
 /* lienzo intermedio: el globo, que solo se rehace si cambia algo */
 const fb=g.createFramebuffer();let fw=0,fh=0;const lienzo=(w,h)=>{if(w===fw&&h===fh)return;fw=w;fh=h;pon('tFb',C,C,g.NEAREST,g.NEAREST);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,TX.tFb.t,0)};
 const cam=(P,k)=>{for(const [n,v] of[['uP',CM.P],['uR',CM.R],['uU',CM.U],['uFw',CM.F]])g.uniform3f(U(P,n),...v);g.uniform2f(U(P,'uC'),CM.cx*k,(CM.h-CM.cy)*k);g.uniform1f(U(P,'uF'),CM.f*k)};
 const SA=['tDia','tLuz','tRel','tCg','tCr','tMg','tMr','tRam','tMet'];
 // o: {M: 0, satélite; 1, datos; S: hacia el sol; iso; L: [a, b, lo que se restó al campo, forma]; ni: nivel; mal: grados entre líneas de la malla; met: cuánto se ve el recuadro de Meteosat; costa: grosor}
 T.globo=(o,k)=>{lis(pg);lis(pc);const w=Math.round(CM.w*k),h=Math.round(CM.h*k);lienzo(w,h);g.bindFramebuffer(g.FRAMEBUFFER,fb);g.viewport(0,0,w,h);g.disable(g.BLEND);g.useProgram(pg.p);cam(pg,k);SA.forEach((n,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,TX[n].t);g.uniform1i(U(pg,n),i)});g.activeTexture(g.TEXTURE0+9);g.bindTexture(g.TEXTURE_2D_ARRAY,TE.t);g.uniform1i(U(pg,'tAlt'),9);g.activeTexture(g.TEXTURE0);g.uniform1iv(U(pg,'uTe'),TE.pos);
  g.uniform1i(U(pg,'uM'),o.M);g.uniform3f(U(pg,'uS'),...o.S);g.uniform1i(U(pg,'uIso'),o.iso?1:0);g.uniform4f(U(pg,'uL'),...o.L);g.uniform1f(U(pg,'uNi'),o.ni);g.uniform1f(U(pg,'uMal'),o.mal);g.uniform1f(U(pg,'uMet'),o.met);g.uniform1f(U(pg,'uDpr'),k);g.bindVertexArray(vT);g.drawArrays(g.TRIANGLES,0,3);
  if(vC&&o.costa){g.enable(g.BLEND);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);g.useProgram(pc.p);cam(pc,k);g.uniform2f(U(pc,'uV'),w,h);g.bindVertexArray(vC);for(const [r,q] of o.color?[[o.costa*k*.42,o.color]]:[[o.costa*k*.5+.7*k,[.02,.05,.09,.42]],[o.costa*k*.5,[.97,.98,1,.92]]]){g.uniform1f(U(pc,'uG'),r);g.uniform4f(U(pc,'uK'),...q);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,nC)}g.disable(g.BLEND)}T.n++};
 // al lienzo de la página, con n trazos de viento encima (d: x0, y0, x1, y1 en puntos de la página, opacidad)
 T.pinta=(k,d,n,gr=1)=>{const w=Math.round(CM.w*k),h=Math.round(CM.h*k);lis(pp);g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,w,h);g.disable(g.BLEND);g.useProgram(pp.p);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,TX.tFb.t);g.uniform1i(U(pp,'t'),0);g.bindVertexArray(vT);g.drawArrays(g.TRIANGLES,0,3);
  if(n){lis(pv);g.bindBuffer(g.ARRAY_BUFFER,bV);g.bufferSubData(g.ARRAY_BUFFER,0,d,0,n*5);g.enable(g.BLEND);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);g.useProgram(pv.p);g.uniform2f(U(pv,'uV'),w,h);g.uniform1f(U(pv,'uKp'),k);g.bindVertexArray(vV);for(const [r,q] of[[1.25*k*gr,[.02,.05,.10,.38]],[.62*k*gr,[1,1,1,.95]]]){g.uniform1f(U(pv,'uG'),r);g.uniform4f(U(pv,'uK'),...q);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,n)}g.disable(g.BLEND)}g.bindVertexArray(null)};
 const KH=g.getExtension('KHR_parallel_shader_compile');T.listos=()=>!KH||[pg,pc,pv,pp].every(P=>P.ok||g.getProgramParameter(P.p,KH.COMPLETION_STATUS_KHR));cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',()=>location.reload());T.px=()=>{const b=new Uint8Array(4);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,b)};return T})();
