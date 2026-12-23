/* ================= el programa de cada pieza, escrito entero (prácticas de Termodinámica) ================= */
// Las mismas cuentas de luz del material estándar con lo que le añaden el motor y tfe_luz.js, pero cada una una sola vez y con el tono en un cociente en vez de seis raíces y potencias: así la escena entera cabe, a plena resolución, en un fotograma de un portátil sin tarjeta gráfica.
// El grano fino solo se lee si un píxel lo distingue. Lo que cambia de una pieza a otra (color y cantidad del desgaste) va en uniformes: las que tienen el mismo texto comparten programa, y la página arranca antes. Va detrás de tfe_luz.js
const TONT=LUZ.con===.40?`vec3 tonT(vec3 c){c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*(c*(toneMappingExposure*${(LUZ.ex/.6).toFixed(5)}));c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);
c=clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);c=max(mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,${LUZ.sat.toFixed(3)}),0.)*vec3(${LUZ.cal.map(v=>v.toFixed(3)).join(',')});
return c*(6.98330+c*(42.38329-33.46003*c))/(1.+c*(23.55031+c*(9.76131-18.35287*c)));}\n`:'vec3 tonT(vec3 c){return linearToOutputTexel(vec4(toneMapping(c),1.)).rgb;}\n';
const TRI3='vec4 tri(vec3 p,vec3 n){vec3 w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;return texture2D(tN,p.zy)*w.x+texture2D(tN,p.xz)*w.y+texture2D(tN,p.xy)*w.z;}',SUE=SCN.suelo?'vec3('+SCN.suelo.join(',')+')':'',
 uTq={value:new THREE.Vector4(TBL.x0,TBL.z0,1/(TBL.x1-TBL.x0),1/(TBL.z1-TBL.z0))};
const SOMT=(o,fin)=>{const TO=(o.rad||'').includes('/*TORNO*/');return `#define STANDARD
uniform vec3 diffuse,emissive;uniform float roughness,metalness,opacity,envMapIntensity;uniform mat3 normalMatrix;varying vec3 vViewPosition,vNormal;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
struct PhysicalMaterial{float specularRoughness;};const int maxMipLevel=0;
varying vec3 vOP,vON,vWP;${o.uv?'varying vec2 vUU;':''}${CEN}varying vec4 vIr;uniform sampler2D tN,tTA,tTB;uniform samplerCube tEC;uniform float uMx,uNm,uRoom,uDs;uniform vec4 uGr,uTq,uWe;
${TONT}${o.tri3?TRI3:TRI1}
vec3 bumpG(vec3 N,vec3 P,float hx,float hy){vec3 dx=dFdx(P),dy=dFdy(P),r1=cross(dy,N),r2=cross(N,dx);float d=dot(dx,r1);vec3 g=sign(d)*(hx*r1+hy*r2);g*=min(1.,.45*abs(d)/max(length(g),1e-14));return normalize(abs(d)*N-g);}
vec3 bumpN(vec3 N,vec3 P,float h){vec3 dx=dFdx(P),dy=dFdy(P),r1=cross(dy,N),r2=cross(N,dx);float d=dot(dx,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);g*=min(1.,.30*abs(d)/max(length(g),1e-14));return normalize(abs(d)*N-g);}
vec3 radi(vec3 v,vec3 n,float r){return textureLod(tEC,(vec4(mix(reflect(-v,n),n,r*r),0.)*viewMatrix).xyz,clamp(7.43+2.*log2(max(r,.01)),0.,6.)).rgb*envMapIntensity;}
vec3 getLightProbeIndirectRadiance(vec3 v,vec3 n,float r,int m){return radi(v,n,r);}
// relieve del grano: la pendiente se mide en la textura, sin escalones de dos en dos píxeles
vec3 grano(vec3 n,vec3 oN,float lg){vec3 w=abs(oN);float a=max(w.x,max(w.y,w.z)),b=w.x+w.y+w.z-a-min(w.x,min(w.y,w.z)),l=max(lg-.35,0.),s=exp2(l)*.00390625;bool X=w.x>=a,Y=!X&&w.y>=a;vec3 p=vOP*uGr.y;vec2 u=X?p.zy:Y?p.xz:p.xy;float h=textureLod(tN,u,l).r;
vec2 g=(vec2(textureLod(tN,u+vec2(s,0.),l).r,textureLod(tN,u+vec2(0.,s),l).r)-h)*(uGr.y/s*uGr.x*smoothstep(2.4,1.2,lg));g*=min(1.,.30/max(length(g),1e-6))*smoothstep(0.,.09,a-b);return normalize(n-normalMatrix*(X?vec3(0.,g.y,g.x):Y?vec3(g.x,0.,g.y):vec3(g,0.)));}
${o.head||''}
void main(){vec4 diffuseColor=vec4(diffuse,opacity);
#ifdef USE_MAP
diffuseColor*=mapTexelToLinear(texture2D(map,vUv));
#endif
vec3 totalEmissiveRadiance=emissive,normal=normalize(vNormal);float roughnessFactor=roughness,metalnessFactor=metalness;
#ifdef DOUBLE_SIDED
if(!gl_FrontFacing)normal=-normal;
#endif
vec3 geometryNormal=normal;vec4 IR=max(vIr,vec4(0.));
${fin?`{vec3 oN=normalize(vON),dx=dFdx(vOP),dy=dFdy(vOP);float pw=sqrt(max(dot(dx,dx),dot(dy,dy)))*256.,lg=log2(max(pw*uGr.y,1e-5));vec4 nB=tri(vOP*uGr.y*.23+.37,oN);if(uGr.x>0.&&lg<2.4)normal=grano(normal,oN,lg);
roughnessFactor=clamp(roughnessFactor*(1.+uGr.z*(nB.g-.5)*2.),.03,1.);{float q=nB.b*uGr.w;roughnessFactor=mix(roughnessFactor,min(1.,roughnessFactor*1.9),q);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.35+.006,q);}
if(uWe.w>0.&&pw<.64){float cu=length(fwidth(vON))/max(length(fwidth(vOP)),1e-6),we=smoothstep(170.,420.,cu);if(we>0.){float wq=textureLod(tN,vOP.xy*9.+vOP.z*7.,max(log2(pw*9.),0.)).r*.6+nB.r*.4;we*=smoothstep(.72-.30*uWe.w,.92-.30*uWe.w,wq);diffuseColor.rgb=mix(diffuseColor.rgb,uWe.r<0.?diffuseColor.rgb*1.5+.03:uWe.rgb,we*.75);roughnessFactor=mix(roughnessFactor,.42,we*.5);}}
{float wy=dot(normal,viewMatrix[1].xyz);if(wy>.40){float du=smoothstep(.40,.95,wy)*(.585+.55*nB.g*nB.g)*uDs;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.33,.31),du);roughnessFactor=mix(roughnessFactor,.88,min(1.,du*2.6));metalnessFactor*=1.-du;}}
${o.brush?`{vec2 bu=${o.brush===1?'vec2(vOP.y*3.,atan(vOP.z,vOP.x)*1.2)':'vec2(vOP.x+vOP.z*.13,vOP.y*7.+vOP.z*5.3)*vec2(5.,2.2)'};float b=texture2D(tN,bu).a;roughnessFactor*=.72+.56*b;diffuseColor.rgb*=.90+.2*b;}
`:''}}
`:''}${o.wood?WOODG(o.wood):''}${o.frag||''}
GeometricContext geometry;geometry.position=-vViewPosition;geometry.normal=normal;geometry.viewDir=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);PhysicalMaterial material;
{vec3 d=max(abs(dFdx(geometryNormal)),abs(dFdy(geometryNormal)));material.specularRoughness=min(max(roughnessFactor,.0525)+max(max(d.x,d.y),d.z),1.);}
float zR=material.specularRoughness,zV=clamp(dot(normal,geometry.viewDir),0.,1.),zA=clamp(IR.a,0.,1.),zO;vec3 zF=mix(vec3(.04),diffuseColor.rgb,metalnessFactor),zD=diffuseColor.rgb*(1.-metalnessFactor),zW=(vec4(reflect(-geometry.viewDir,normal),0.)*viewMatrix).xyz,radiance=${TO?'vec3(0.)':'textureLod(tEC,mix(zW,(vec4(normal,0.)*viewMatrix).xyz,zR*zR),clamp(7.43+2.*log2(zR),0.,6.)).rgb*envMapIntensity'};
${o.rad||''}
zO=mix(clamp(pow(zV+zA,exp2(-16.*zR-1.))-1.+zA,0.,1.),zA,.35);
${TO?'':`if(zW.y<${SUE?'0.':'-.004'}){vec3 tb;float k=0.;if(vWP.y>-.002){vec2 q=(vWP.xz+zW.xz*(max(vWP.y,.0004)/max(-zW.y,.004))-uTq.xy)*uTq.zw,e=smoothstep(vec2(0.),vec2(.05),min(q,1.-q));k=e.x*e.y;if(k>0.&&zR<.42){tb=textureLod(tTA,q,0.).rgb*uNm;if(uMx>0.)tb=mix(tb,textureLod(tTB,q,0.).rgb,uMx);}}
${SUE?`radiance=mix(radiance,${SUE},(1.-k)*smoothstep(0.,.16,-zW.y));`:''}if(k>0.&&zR<.42)radiance=mix(radiance,tb*vec3(${MESA.alb.map(v=>(v*.3183).toFixed(4)).join(',')}),k*smoothstep(0.,.08,-zW.y)*(1.-smoothstep(.12,.42,zR)));}
`}radiance*=zO*uRoom;
${o.after||''}
vec4 zQ=zR*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float zN=min(zQ.x*zQ.x,exp2(-9.28*zV))*zQ.x+zQ.y;vec2 zB=vec2(-1.04,1.04)*zN+zQ.zw;vec3 zS=((max(vec3(1.-zR),zF)-zF)*exp2((-5.55473*zV-6.98316)*zV)+zF)*zB.x+zB.y,zX=(1.-zB.x-zB.y)*(zF*.952381+.047619),zM=zS*zX/(1.-zX),zI=IR.rgb*(uRoom*.3183099);
gl_FragColor=vec4(radiance*zS+(zM+zD*(1.-zS-zM))*zI+totalEmissiveRadiance,diffuseColor.a);
${o.end||''}
gl_FragColor.rgb=tonT(gl_FragColor.rgb);}`};
const somT=m=>{const o=m.userData.o;if(!o||m.userData.som||!m.isMeshStandardMaterial||m.isMeshPhysicalMaterial||!CUBO)return m;m.userData.som=true;const f=m.onBeforeCompile,k=m.customProgramCacheKey;
 // el tablero sigue con su programa; solo cambia el tono, que es más barato
 if(o.plane){m.onBeforeCompile=s=>{f(s);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+TONT).replace('#include <tonemapping_fragment>','gl_FragColor.rgb=tonT(gl_FragColor.rgb);').replace('#include <encodings_fragment>','')};m.customProgramCacheKey=()=>k.call(m)+'|ton';return m}
 const fin=!(o.transparent||o.nocast),w=o.wear?(o.wcol?lin(o.wcol).toArray():[-1,0,0]):[0,0,0],uWe={value:new THREE.Vector4(...w,o.wear||0)},K=JSON.stringify(['som',fin,o.brush||0,o.wood||0,o.uv?1:0,o.tri3?1:0,o.head||'',o.frag||'',o.rad||'',o.after||'',o.end||'',o.vhead||'',o.vert||'']);
 m.onBeforeCompile=s=>{f(s);s.uniforms.uTq=uTq;s.uniforms.uWe=uWe;s.fragmentShader=SOMT(o,fin)};m.customProgramCacheKey=()=>K;return m};
for(const m of MATS)somT(m);mat=(f=>function(...a){return somT(f(...a))})(mat);
/* ---- el tablero y el fondo, que son la mayor parte de la imagen ---- */
// El reflejo de los aparatos en la mesa se difumina una sola vez, en una imagen pequeña (RFB), y el tablero lo lee de un golpe; antes lo difuminaba cada punto de la mesa. En la cámara de siempre (vWP) todo lo demás es igual que antes
const RFB=TABL&&SCN.haya&&CUBO?{rt:null,m:new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{a:{value:null}},vertexShader:'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:'uniform sampler2D a;varying vec2 u;void main(){vec4 R=vec4(0.);for(int i=0;i<9;i++){float k=float(i)-4.;R+=textureLod(a,u+vec2((mod(float(i),2.)-.5)*.011,k*.0085),2.6+abs(k)*.22)*(.184-abs(k)*.0383);}vec3 c=pow(clamp(R.rgb/max(R.a,.001),0.,'+(SCN.rfx??1).toFixed(2)+'),vec3(2.2)),c4=c*c;c4*=c4;c*=1.03+.4*c4/(1.02-c);float k=clamp(R.a,0.,1.);gl_FragColor=vec4(c*k,k);}'})}:null;
if(RFB){const S=new THREE.Scene(),C=new THREE.Camera(),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),RFB.m);q.frustumCulled=false;S.add(q);
 reflejo=(f=>()=>{f();if(!RF.rt||uFT.tRf.value!==RF.rt.texture)return;const w=RF.rt.width>>1,h=RF.rt.height>>1;if(!RFB.rt||RFB.rt.width!==w||RFB.rt.height!==h){if(RFB.rt)RFB.rt.dispose();RFB.rt=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:false,depthBuffer:false,stencilBuffer:false})}
  const o=R3.getRenderTarget(),ac=R3.autoClear;R3.autoClear=false;RFB.m.uniforms.a.value=RF.rt.texture;R3.setRenderTarget(RFB.rt);R3.render(S,C);R3.setRenderTarget(o);R3.autoClear=ac;uFT.tRf.value=RFB.rt.texture})(reflejo);
 const o=TABL.material.userData.o,n=v=>v.toFixed(5),BOR=o.frag.slice(0,o.frag.indexOf('{vec2 p=vWP.xz;')),
 MESF=bo=>`varying vec3 vWP;varying vec2 vQ;varying vec4 vRq;uniform vec3 cameraPosition_;uniform sampler2D tN,tTA,tTB,tHy,tRf;uniform samplerCube tEC;uniform float uMx,uNm,uRoom,uRk,envMapIntensity;
#include <common>
${TONT}${bo?LEJG:''}
void main(){vec2 p=vWP.xz;vec4 a=texture2D(tHy,vQ),IR=texture2D(tTA,vQ)*uNm,diffuseColor=vec4(1.);if(uMx>0.)IR=mix(IR,texture2D(tTB,vQ),uMx);
${bo?BOR:''}
float fw=max(fwidth(p.x)+fwidth(p.y),1e-6),k2=clamp(.0007/fw-.35,0.,1.);vec3 c=a.rgb*a.rgb;if(k2>0.){vec4 b=texture2D(tN,vec2(p.x*5.3,p.y*97.)),d=texture2D(tN,vec2(p.x*13.,p.y*57.));c*=1.+k2*(.20*(b.r-.5)-.20*step(.63,d.r));}
float r=clamp(.30+.22*(a.a-.4),.2,.7),ao=clamp(IR.a,0.,1.);vec3 v=isOrthographic?vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(cameraPosition-vWP);float nv=clamp(v.y,0.,1.),so=mix(clamp(pow(nv+ao,exp2(-16.*r-1.))-1.+ao,0.,1.),ao,.35);
vec3 L=textureLod(tEC,mix(vec3(-v.x,v.y,-v.z),vec3(0.,1.,0.),r*r),clamp(7.43+2.*log2(r),0.,6.)).rgb*envMapIntensity;so=mix(so,1.,.45);if(uRk>0.&&!isOrthographic){vec4 R=textureLod(tRf,vRq.xy/vRq.w,0.);L=L*(1.-R.a)+R.rgb*(.86/so);}L*=so*uRoom;
vec4 q=r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float n=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y;vec2 b=vec2(-1.04,1.04)*n+q.zw;float s=((.96-r)*exp2((-5.55473*nv-6.98316)*nv)+.04)*b.x+b.y,x=(1.-b.x-b.y)*.0857143,m=s*x/(1.-x);
gl_FragColor=vec4(tonT(L*s+(m+c*(1.-s-m))*max(IR.rgb,0.)*(uRoom*.3183099)),diffuseColor.a);}`.replace('uniform vec3 cameraPosition_;',''),
 pon=(m,bo)=>{const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vQ;varying vec4 vRq;uniform mat4 uRM;').replace('vWP=(modelMatrix*vec4(transformed,1.)).xyz;','vWP=(modelMatrix*vec4(transformed,1.)).xyz;vQ=(vWP.xz-vec2('+n(TBL.x0)+','+n(TBL.z0)+'))/vec2('+n(TBL.x1-TBL.x0)+','+n(TBL.z1-TBL.z0)+');vRq=uRM*vec4(vWP,1.);');if(!s.uniforms.tHy)s.uniforms.tHy=RFB.hy;else RFB.hy=s.uniforms.tHy;s.fragmentShader=MESF(bo)};m.customProgramCacheKey=()=>'mesa'+bo};
 // el centro del tablero no tiene orilla que fundir: sin mezcla
 const mc=mat(MESA.col,.43,0,Object.assign({},o,{id:'mesac',transparent:false}));RFB.hy={value:null};pon(TABL.material,1);pon(mc,0);RFB.mc=mc;TABL.material.userData.hay=true;TABL.material=mc}
// El fondo, ya desenfocado, se pasa una vez a un cubo: cada punto cuesta una lectura
const FCB={value:null};if(FON.material.fragmentShader.includes('#include <tonemapping_fragment>')){const m=FON.material,F=m.fragmentShader.replace('varying vec3 vD;','varying vec3 vD;\n'+TONT).replace('#include <tonemapping_fragment>','gl_FragColor.rgb=tonT(gl_FragColor.rgb);').replace('#include <encodings_fragment>','');
 m.fragmentShader=F;m.needsUpdate=true;
 if(CUBO)fonMake=(f=>()=>{f();const N=COARSE?384:512,c=new THREE.WebGLCubeRenderTarget(N,{type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:false,depthBuffer:false,stencilBuffer:false}),k=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{tBk:uEN.tBk,tEn:uEN.tEn,uBn:uEN.uBn,uFb:{value:1},X:{value:V3()},Y:{value:V3()},Z:{value:V3()}},vertexShader:'varying vec3 vD;uniform vec3 X,Y,Z;void main(){vD=Z+position.x*X+position.y*Y;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:F.replace(TONT,'').replace('gl_FragColor.rgb=tonT(gl_FragColor.rgb);','')}),S=new THREE.Scene(),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),k),K=new THREE.Camera(),o=R3.getRenderTarget();q.frustumCulled=false;S.add(q);
  [[[0,0,-1],[0,-1,0],[1,0,0]],[[0,0,1],[0,-1,0],[-1,0,0]],[[1,0,0],[0,0,1],[0,1,0]],[[1,0,0],[0,0,-1],[0,-1,0]],[[1,0,0],[0,-1,0],[0,0,1]],[[-1,0,0],[0,-1,0],[0,0,-1]]].forEach((d,i)=>{['X','Y','Z'].forEach((e,j)=>k.uniforms[e].value.set(...d[j]));R3.setRenderTarget(c,i);R3.render(S,K)});const ok=GLX.checkFramebufferStatus(GLX.FRAMEBUFFER)===GLX.FRAMEBUFFER_COMPLETE;R3.setRenderTarget(o);k.dispose();q.geometry.dispose();if(!ok)return;
  FCB.value=c.texture;m.uniforms=Object.assign({},m.uniforms,{tFC:FCB});m.fragmentShader='varying vec3 vD;uniform samplerCube tFC;uniform float uFb;\n'+TONT+'void main(){gl_FragColor=vec4(tonT(textureCube(tFC,vD).rgb*uFb),1.);}';m.needsUpdate=true})(fonMake)}
