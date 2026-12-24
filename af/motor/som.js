
/* ================= sombreado ================= */
// El programa con el que se pinta cada pieza. Lo que cambia de una práctica a otra (el tablero, uTq: esquina e inverso de sus lados) va aparte, para que el texto sea el mismo en todas: el navegador guarda cada programa ya traducido, y el que se usó en una práctica no hay que traducirlo en la siguiente. Hace las mismas cuentas de luz que el material estándar, pero cada una una sola vez: el grano se lee en las dos caras que más miran hacia el punto; el relieve, solo donde se distingue; los reflejos, de una lectura; y el tono, con un cociente en vez de tres potencias. Así cabe a plena resolución en un portátil sin tarjeta gráfica.
const f5=v=>v.toFixed(5);
// Lectura de la textura de grano (tN) sobre la pieza. gA y gB: el punto en las dos caras que más miran hacia él; gK: cuánto cuenta la segunda; gL: nivel de la textura para una repetición por metro; gW: metros que mide un píxel sobre la pieza
const GRANO=`vec2 gA,gB;float gK,gL,gW;bvec2 gX;
void caras(){vec3 n=abs(vON),p=vOP,dx=dFdx(p),dy=dFdy(p);gL=log2(max(sqrt(max(dot(dx,dx),dot(dy,dy)))*256.,1e-5))-.35;gW=max(length(abs(dx)+abs(dy)),1e-7);bool x=n.x>=n.y&&n.x>=n.z,y=!x&&n.y>=n.z;gX=bvec2(x,y);float a,b;
if(x){gA=p.zy;a=n.x;if(n.y>=n.z){gB=p.xz;b=n.y;}else{gB=p.xy;b=n.z;}}else if(y){gA=p.xz;a=n.y;if(n.x>=n.z){gB=p.zy;b=n.x;}else{gB=p.xy;b=n.z;}}else{gA=p.xy;a=n.z;if(n.x>=n.y){gB=p.zy;b=n.x;}else{gB=p.xz;b=n.y;}}b/=a;b*=b;b*=b;gK=b/(1.+b);}
vec4 tz(float f,float o){float l=gL+log2(f);vec4 a=textureLod(tN,gA*f+o,l);if(gK>.12)a=mix(a,textureLod(tN,gB*f+o,l),gK);return a;}
// valor y pendiente (por metro) del grano fino a f repeticiones por metro
vec3 grd(float f,float o){float l=max(gL+log2(f),0.),s=exp2(l)*.00390625;vec2 u=gA*f+o;float h=textureLod(tN,u,l).r;return vec3(h,(vec2(textureLod(tN,u+vec2(s,0.),l).r,textureLod(tN,u+vec2(0.,s),l).r)-h)*(f/s));}
// inclina la normal con esa pendiente
vec3 incl(vec3 n,vec2 g){g*=min(1.,.30/max(length(g),1e-6))*(1.-1.6*gK);return normalize(n-normalMatrix*(gX.x?vec3(0.,g.y,g.x):gX.y?vec3(g.x,0.,g.y):vec3(g,0.)));}
`,GRANO0='vec4 tz(float f,float o){return tri(vOP*f+o,normalize(vON));}vec3 grd(float f,float o){return vec3(tz(f,o).r,0.,0.);}vec3 incl(vec3 n,vec2 g){return n;}\n#define gW max(length(fwidth(vOP)),1e-7)\n';
// Funciones que solo entran en el programa si el material las nombra. tri: el grano leído por las tres caras a la vez (cuesta el triple que tz); bumpG: relieve con las diferencias de altura ya medidas
const OTRAS={tri:'vec4 tri(vec3 p,vec3 n){vec3 w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;return texture2D(tN,p.zy)*w.x+texture2D(tN,p.xz)*w.y+texture2D(tN,p.xy)*w.z;}\n',
 bumpG:'vec3 bumpG(vec3 N,vec3 P,float hx,float hy){vec3 dx=dFdx(P),dy=dFdy(P),r1=cross(dy,N),r2=cross(N,dx);float d=dot(dx,r1);vec3 g=sign(d)*(hx*r1+hy*r2);g*=min(1.,.45*abs(d)/max(length(g),1e-14));return normalize(abs(d)*N-g);}\n'};
const SOMB=(o,pl,fin)=>{const T=pl==='t',V2=(a,b)=>'vec2('+f5(a)+','+f5(b)+')',v3=a=>'vec3('+a.map(f5).join(',')+')';
 return `#define STANDARD
uniform vec3 diffuse,emissive;uniform float roughness,metalness,opacity,envMapIntensity;uniform mat3 normalMatrix;varying vec3 vViewPosition,vNormal;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
struct PhysicalMaterial{float specularRoughness;};
varying vec3 vOP,vON,vWP;${o.uv?'varying vec2 vUU;':''}${CEN}varying vec4 vIr;uniform sampler2D tN,tTA;uniform samplerCube tEC;uniform float uRoom,uDs;uniform vec2 uDz;uniform vec4 uGr,uTq;
${TONS}${GRANO}${Object.entries(OTRAS).filter(([k])=>[o.head,o.frag,o.rad,o.after,o.end].join().includes(k+'(')).map(e=>e[1]).join('')}vec3 bumpN(vec3 N,vec3 P,float h){vec3 dx=dFdx(P),dy=dFdy(P),r1=cross(dy,N),r2=cross(N,dx);float d=dot(dx,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);g*=min(1.,.30*abs(d)/max(length(g),1e-14));return normalize(abs(d)*N-g);}
vec3 alMundo(vec3 v){return (vec4(v,0.)*viewMatrix).xyz;}
vec3 radi(vec3 v,vec3 n,float r){return textureLod(tEC,alMundo(mix(reflect(-v,n),n,r*r)),clamp(7.43+2.*log2(max(r,.01)),0.,6.)).rgb*envMapIntensity;}
${o.head||''}
void main(){vec4 diffuseColor=vec4(diffuse,opacity);
#ifdef USE_MAP
diffuseColor*=mapTexelToLinear(texture2D(map,vUv));
#endif
vec3 totalEmissiveRadiance=emissive,normal=normalize(vNormal);float roughnessFactor=roughness,metalnessFactor=metalness;
#ifdef DOUBLE_SIDED
if(!gl_FrontFacing)normal=-normal;
#endif
vec3 geometryNormal=normal;GeometricContext geometry;geometry.position=-vViewPosition;geometry.viewDir=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);PhysicalMaterial material;
vec4 IR=${pl?`textureLod(tTA,(vWP.xz-uTq.xy)*uTq.zw,0.)`:'max(vIr,vec4(0.))'};
`+(fin||/\b(tz|grd|incl|gW)\b/.test(o.frag||'')?'caras();\n':'')+(fin?`{float lg=gL+log2(uGr.y);vec4 nB=tz(uGr.y*.23,.37);
if(uGr.x>0.&&lg<1.9)normal=incl(normal,grd(uGr.y,0.).yz*(uGr.x*smoothstep(1.9,.7,lg)));
roughnessFactor=clamp(roughnessFactor*(1.+uGr.z*(nB.g-.5)*2.),.03,1.);{float q=nB.b*uGr.w;roughnessFactor=mix(roughnessFactor,min(1.,roughnessFactor*1.9),q);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.35+.006,q);}
`+(o.wear?`if(gW<.0024){float cu=length(fwidth(vON))/gW,we=smoothstep(170.,420.,cu);if(we>0.){float wq=textureLod(tN,vOP.xy*9.+vOP.z*7.,gL+3.17).r*.6+nB.r*.4;we*=smoothstep(${(.72-.30*o.wear).toFixed(3)},${(.92-.30*o.wear).toFixed(3)},wq)*smoothstep(.0024,.0018,gW);diffuseColor.rgb=mix(diffuseColor.rgb,${o.wcol?v3(lin(o.wcol).toArray()):'diffuseColor.rgb*1.5+.03'},we*.75);roughnessFactor=mix(roughnessFactor,.42,we*.5);}}
`:'')+`{float wy=dot(normal,viewMatrix[1].xyz);if(wy>.40){float du=smoothstep(.40,.95,wy)*(.585+.55*nB.g*nB.g)*uDs;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.33,.31),du);roughnessFactor=mix(roughnessFactor,.88,min(1.,du*2.6));metalnessFactor*=1.-du;}}
`+(o.brush?`{vec2 bu=${o.brush===1?'vec2(vOP.y*3.,atan(vOP.z,vOP.x)*1.2)':'vec2(vOP.x+vOP.z*.13,vOP.y*7.+vOP.z*5.3)*vec2(5.,2.2)'};float b=texture2D(tN,bu).a;roughnessFactor*=.72+.56*b;diffuseColor.rgb*=.90+.2*b;}
`:'')+'}\n':'')+(o.wood?WOODG(o.wood):'')+(o.frag||'')+`
vec3 V=geometry.viewDir;geometry.normal=normal;float r;{vec3 d=max(abs(dFdx(geometryNormal)),abs(dFdy(geometryNormal)));r=material.specularRoughness=min(max(roughnessFactor,.0525)+max(max(d.x,d.y),d.z),1.);}
vec3 Df=diffuseColor.rgb*(1.-metalnessFactor),F0=mix(vec3(.04),diffuseColor.rgb,metalnessFactor),Rv=alMundo(reflect(-V,normal)),radiance=textureLod(tEC,mix(Rv,alMundo(normal),r*r),${T?'5.':'clamp(7.43+2.*log2(r),0.,6.)'}).rgb*envMapIntensity;float nv=clamp(dot(normal,V),0.,1.);
if(isOrthographic)radiance=mix(radiance,radiance*.5/(1.+max(radiance.r,max(radiance.g,radiance.b))/1.7),smoothstep(.6,.9,metalnessFactor));
${o.rad||''}
float ao=clamp(IR.a,0.,1.),so;{float x=min(nv+ao,1.),e=exp2(-16.*r-1.);so=mix(clamp(x/(e*(1.-x)+x)-1.+ao,0.,1.),ao,.35);}
`+(T?`if(uRk>0.&&!isOrthographic){vec4 q=uRM*vec4(vWP,1.);vec2 u=q.xy/q.w;vec4 R=textureLod(tRf,u,3.)*.36+textureLod(tRf,u+vec2(.0050,.0170),4.)*.28+textureLod(tRf,u-vec2(.0050,.0170),4.)*.28;so=mix(so,1.,.45);if(R.a>.002){vec3 c=min(R.rgb/R.a,${(SCN.rfx??1).toFixed(2)});c*=c*(.79+.21*c);float p=max(c.r,max(c.g,c.b));if(p>.72)c*=min(.0784/max(1.-p,.022)+.44,4.)/p;radiance=mix(radiance,(c+.04)*${(.9/.88).toFixed(4)}/so,min(R.a,1.));}}else so=mix(so,1.,.45);
`:pl?'':`{vec3 Rm=alMundo(reflect(-V,normalize(mix(geometryNormal,normal,.3))));if(Rm.y<-.004&&vWP.y>-.002&&vWP.y<1.4){vec2 q=(vWP.xz+Rm.xz*(max(vWP.y,.0004)/-Rm.y)-uTq.xy)*uTq.zw;float rg=smoothstep(.12,.42,r);vec2 e=smoothstep(vec2(-.6*rg),vec2(.05+.35*rg),min(q,1.-q));float k=e.x*e.y;if(k>0.){vec3 tb=${v3(E0V.map(v=>v*.9))};if(rg<.98)tb=mix(textureLod(tTA,q,0.).rgb,tb,rg);radiance=mix(radiance,tb*${v3(MESA.alb.map(v=>v*.3183))},k*smoothstep(0.,mix(.08,.5,rg),-Rm.y));}}}
`)+`radiance*=so*uRoom;
${o.after||''}
vec4 q=r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float a=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y;vec2 ab=vec2(-1.04,1.04)*a+q.zw;vec3 Fs=((max(vec3(1.-r),F0)-F0)*exp2((-5.55473*nv-6.98316)*nv)+F0)*ab.x+ab.y,x1=(1.-ab.x-ab.y)*(F0*.952381+.047619),Fm=Fs*x1*(1.+x1+x1*x1),ir=IR.rgb*(uRoom*.3183099);
gl_FragColor=vec4(radiance*Fs+(Fm+Df*(1.-Fs-Fm))*ir+totalEmissiveRadiance,${o.transparent?'diffuseColor.a':'uDz.y>0.?clamp((vViewPosition.z-uDz.x)*uDz.y,0.,1.):diffuseColor.a'});
${o.end||''}
gl_FragColor.rgb=tonS(gl_FragColor.rgb);}`};
