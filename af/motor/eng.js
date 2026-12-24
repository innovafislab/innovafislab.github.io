/* ================= renderizador ================= */
// Con WebGL 2 la escena se dibuja en salas propias (drawView), con los bordes suavizados y del tamaño que haga falta, y después se lleva al lienzo: así el lienzo no necesita suavizado y cuesta menos
const GL2=(()=>{try{return cv.getContext('webgl2',{alpha:false,depth:true,stencil:true,antialias:false,premultipliedAlpha:true,preserveDrawingBuffer:false,powerPreference:'high-performance'})}catch(e){return null}})();
const R3=new THREE.WebGLRenderer(GL2?{canvas:cv,context:GL2}:{canvas:cv,antialias:true,powerPreference:'high-performance'});
// Tono: los colores se ven con su color (curva neutra: solo se comprimen las luces más vivas, y sin que se vuelvan grises), con algo de contraste. Los rojos y los naranjas más vivos se apagan un poco: el plástico y la goma de verdad nunca son un color puro. La misma función para los materiales y para el vidrio y los líquidos (wet.js)
const ROJO=`vec3 rojo(vec3 e){float v=max(e.r,1e-4),x=smoothstep(.70,.88,1.-min(e.g,e.b)/v)*smoothstep(.22,.50,1.-max(e.g,e.b)/v);return mix(e,vec3(dot(e,vec3(.2126,.7152,.0722))),.22*x);}\n`,TONO=ROJO+`vec3 tonoN(vec3 c){c*=${(SCN.expo||1).toFixed(3)};float x=min(c.r,min(c.g,c.b));c-=x<.08?x-6.25*x*x:.04;float p=max(c.r,max(c.g,c.b));if(p>.72){float d=.28,q=1.-d*d/(p+d-.72);c*=q/p;c=mix(c,vec3(q),1.-1./(.12*(p-q)+1.));}c=max(c,0.);return pow(rojo(pow(mix(c,c*c*(3.-2.*c),.22),vec3(.4545))),vec3(2.2));}`;
THREE.ShaderChunk.tonemapping_pars_fragment=THREE.ShaderChunk.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\(\s*vec3 color\s*\)\s*\{[^}]*\}/,TONO+'\nvec3 CustomToneMapping(vec3 color){return tonoN(color*toneMappingExposure);}');
R3.outputEncoding=THREE.sRGBEncoding;R3.toneMapping=THREE.CustomToneMapping;R3.toneMappingExposure=.88;R3.physicallyCorrectLights=true;R3.sortObjects=true;
const GLX=R3.getContext(),HQ=R3.capabilities.isWebGL2&&!!(GLX.getExtension('EXT_color_buffer_float')||GLX.getExtension('EXT_color_buffer_half_float')); // luz calculada en la tarjeta gráfica; sin ella, el montaje se ve sin sombras
const COARSE=matchMedia('(pointer:coarse)').matches,ANI=Math.min(8,R3.capabilities.getMaxAnisotropy());
const SC=new THREE.Scene();SC.background=new THREE.Color(dk()?'#0f141a':'#ffffff');
const CAM=new THREE.PerspectiveCamera(SCN.fov||30,1,.02,12);
const V3=(x,y,z)=>new THREE.Vector3(x,y,z),mm=v=>v/1000,FONT='Inter,system-ui,sans-serif';
const lin=h=>new THREE.Color(h).convertSRGBToLinear();
const rnd=(()=>{let s=Math.floor(Math.random()*2147483646)+1;return()=>(s=s*16807%2147483647)/2147483647})();
function canvasTex(w,h,draw,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);if(srgb)t.encoding=THREE.sRGBEncoding;t.anisotropy=ANI;return t}
function rr(x,X,Y,W,H,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+W,Y,X+W,Y+H,r);x.arcTo(X+W,Y+H,X,Y+H,r);x.arcTo(X,Y+H,X,Y,r);x.arcTo(X,Y,X+W,Y,r);x.closePath()}

/* ================= de dónde viene la luz: un laboratorio de verdad ================= */
//@@FILE env.js
// La misma vista sirve para los reflejos, para el fondo y para la luz que llega a cada punto de las piezas.
// La luz de la ventana (q[8]) pesa más que la que devuelven las paredes, y es algo más cálida que el cielo: así las cosas tienen un lado claro y otro en sombra
for(const k of['g','m'])for(const q of ENVD[k]){const w=q[8]?[2.20,2.10,1.93]:[.70,.70,.70];for(let i=0;i<3;i++)q[3+i]*=w[i]}
const KEYL=(()=>{const s=[0,0,0];for(const q of ENVD.g)if(q[8])for(let i=0;i<3;i++)s[i]+=q[i]*q[4]*q[1];const l=Math.hypot(...s);return s.map(v=>v/l)})(); // hacia dónde está la ventana
const sst=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const TBL=SCN.tbl;
const MESA=Object.assign({alb:[.172,.278,.398],col:'#7390a9'},SCN.mesa||{}),E0V=(()=>{const e=[0,0,0];for(const q of ENVD.g)if(q[1]>0)for(let i=0;i<3;i++)e[i]+=q[3+i]*q[1];return e})(); // luz sobre una superficie horizontal despejada
const ENT=(()=>{const t=new THREE.DataTexture(new Uint16Array(32).fill(THREE.DataUtils.toHalfFloat(.3)),4,2,THREE.RGBAFormat,THREE.HalfFloatType);t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.ClampToEdgeWrapping;t.minFilter=THREE.LinearMipMapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t})();
const ROOM={a:[-2.1,-.90,TBL.z0-.11],b:[4.4,2.75,6.6],c:[0,.18,0],alb:[.72,.72,.70],p:[TBL.x0-.45,TBL.x1+.45,-.16,1.20]}; // la sala: suelo, techo y paredes (a y b, esquinas; la pared de azulejo queda 11 cm detrás de la mesa), punto desde el que se calculó su vista (c), color del azulejo y trozo de pared que recibe la sombra del montaje (p: x0, x1, y0, y1)
const EPV=(()=>{const e=[0,0,0];for(const q of ENVD.g)if(q[1]>0&&q[2]>0)for(let i=0;i<3;i++)e[i]+=q[3+i]*q[2];return e})(); // luz sobre la pared despejada
const uEN={tEn:{value:ENT},uBn:{value:V3(...MESA.alb.map((a,i)=>a*E0V[i]/Math.PI))},tBk:{value:null},tSk:{value:null},tBc:{value:null},uFb:{value:1}};
const SKYG=`
#ifndef TXL
#if __VERSION__ >= 300
#define TXL(s,u,l) textureLod(s,u,l)
#else
#define TXL(s,u,l) texture2D(s,u)
#endif
#endif
uniform sampler2D tEn;uniform vec3 uBn;vec2 envU(vec3 d){return vec2(atan(d.x,d.z)*.15915494+.5,acos(clamp(d.y,-1.,1.))*.31830989);}
vec3 envL(vec3 d,float l){return TXL(tEn,envU(d),l).rgb;}
vec3 skyE(vec3 d){return mix(envL(d,0.),uBn,smoothstep(-.01,.05,-d.y));}
`;
let ENV=null;const envMake=()=>{const m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,toneMapped:false,uniforms:uEN,vertexShader:'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec3 vD;'+SKYG+`vec3 cb(vec2 u,out vec3 a,out vec3 b){vec2 s=vec2(512.,256.),p=u*s-.5,f=fract(p),i=floor(p);vec2 w[4];w[0]=(1.-f)*(1.-f)*(1.-f)/6.;w[1]=(4.-6.*f*f+3.*f*f*f)/6.;w[2]=(1.+3.*f+3.*f*f-3.*f*f*f)/6.;w[3]=f*f*f/6.;vec3 c=vec3(0.);a=vec3(1e3);b=vec3(0.);for(int y=0;y<4;y++)for(int x=0;x<4;x++){vec3 q=TXL(tEn,(i+vec2(float(x),float(y))-.5)/s,0.).rgb;c+=q*(x==0?w[0].x:x==1?w[1].x:x==2?w[2].x:w[3].x)*(y==0?w[0].y:y==1?w[1].y:y==2?w[2].y:w[3].y);a=min(a,q);b=max(b,q);}return c;}
void main(){vec3 d=normalize(vD),a,b,c=cb(envU(d),a,b);float A=dot(a,vec3(.33)),B=dot(b,vec3(.33)),t=clamp((dot(c,vec3(.33))-A)/max(B-A,1e-4),0.,1.),k=smoothstep(.6,2.5,B-A);c=mix(c,mix(a,b,smoothstep(.36,.60,t)),k);gl_FragColor=vec4(c,1.);
#include <encodings_fragment>
}`});
 const s=new THREE.Scene();s.add(new THREE.Mesh(new THREE.SphereGeometry(5,48,32),m));const pm=new THREE.PMREMGenerator(R3),tm=R3.toneMapping;R3.toneMapping=THREE.NoToneMapping;const t=pm.fromScene(s,0,.1,20).texture;SC.environment=t;if(ENV)ENV.dispose();ENV=t;if(HQ)cubMake(t);R3.toneMapping=tm;pm.dispose()};
// Una vista de la sala, en un cubo de N puntos de lado y L niveles: la tarjeta lo lee de una vez, sin buscar el ángulo ni interpolar a mano. src: GLSL de «vec3 luz(vec3 d, float n)», lo que hay hacia d en el nivel n. Con 32 bits por punto, si se puede, que se leen al doble de velocidad
const EC={value:null},R11=!!GLX.getExtension('EXT_color_buffer_float')&&!!GLX.R11F_G11F_B10F,CDIR=[[[0,0,-1],[0,-1,0],[1,0,0]],[[0,0,1],[0,-1,0],[-1,0,0]],[[1,0,0],[0,0,1],[0,1,0]],[[1,0,0],[0,0,-1],[0,-1,0]],[[1,0,0],[0,-1,0],[0,0,1]],[[-1,0,0],[0,-1,0],[0,0,-1]]];
function cubDe(E,N,L,src,uni){const c=E.rt||(E.rt=new THREE.WebGLCubeRenderTarget(N,{type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:L>1?THREE.LinearMipmapLinearFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:L>1,depthBuffer:false,stencilBuffer:false})),m=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:Object.assign({n:{value:0},X:{value:V3()},Y:{value:V3()},Z:{value:V3()}},uni),vertexShader:'varying vec2 u;void main(){u=position.xy;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:src+'\nuniform float n;uniform vec3 X,Y,Z;varying vec2 u;void main(){gl_FragColor=vec4(luz(normalize(Z+u.x*X+u.y*Y),n),1.);}'}),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m),z=new THREE.Scene(),o=R3.getRenderTarget(),K=new THREE.Camera();
 if(R11&&!c.r11){c.r11=true;R3.setRenderTarget(c,0,0);R3.state.bindTexture(GLX.TEXTURE_CUBE_MAP,R3.properties.get(c.texture).__webglTexture);for(let l=0;L>1?N>>l:l<1;l++)for(let f=0;f<6;f++)GLX.texImage2D(GLX.TEXTURE_CUBE_MAP_POSITIVE_X+f,l,GLX.R11F_G11F_B10F,N>>l,N>>l,0,GLX.RGB,GLX.HALF_FLOAT,null);R3.state.unbindTexture()}q.frustumCulled=false;z.add(q);let ok=true;
 for(let l=0;l<L&&ok;l++){c.texture.generateMipmaps=L>1&&l===0&&!R11;m.uniforms.n.value=l;c.viewport.set(0,0,N>>l,N>>l);c.scissor.set(0,0,N>>l,N>>l);for(let f=0;f<6;f++){['X','Y','Z'].forEach((k,i)=>m.uniforms[k].value.set(...CDIR[f][i]));R3.setRenderTarget(c,f,l);if(GLX.checkFramebufferStatus(GLX.FRAMEBUFFER)!==GLX.FRAMEBUFFER_COMPLETE){ok=false;break}R3.render(z,K)}}
 R3.setRenderTarget(o);m.dispose();q.geometry.dispose();if(ok)E.value=c.texture;return ok}
// los reflejos: el nivel n es el de una superficie de rugosidad 2^((n−7,43)/2)
function cubMake(t){if(!cubDe(EC,256,7,'#define ENVMAP_TYPE_CUBE_UV\nuniform sampler2D envMap;vec4 envMapTexelToLinear(vec4 c){return vec4(c.rgb*exp2(c.a*255.-128.),1.);}\n#include <cube_uv_reflection_fragment>\nvec3 luz(vec3 d,float n){return textureCubeUV(envMap,d,n>0.?exp2((n-7.43)*.5):.06).rgb;}',{envMap:{value:t}}))EC.no=true;
 // la sala tal como es, para el vidrio y el agua (cada nivel, el doble de borroso)
 else if(CEQ)cubDe(uEN.tSk,256,6,SKYG+'vec3 luz(vec3 d,float n){return envL(d,max(0.,n-1.));}',{tEn:uEN.tEn,uBn:uEN.uBn})}
let CEQ=false;envMake();
const CUBO=HQ&&!EC.no,CORTO=CUBO,RADI=CUBO?'uniform samplerCube tEC;vec3 radi(vec3 v,vec3 n,float r){vec3 d=reflect(-v,n);d=inverseTransformDirection(normalize(mix(d,n,r*r)),viewMatrix);return textureLod(tEC,d,clamp(7.43+2.*log2(max(r,.01)),0.,6.)).rgb*envMapIntensity;}vec3 getLightProbeIndirectRadiance(const in vec3 v,const in vec3 n,const in float r,const in int m){return radi(v,n,r);}':'#include <envmap_physical_pars_fragment>\nvec3 radi(vec3 v,vec3 n,float r){return getLightProbeIndirectRadiance(v,n,r,maxMipLevel);}';
// de luz a tono de pantalla, ya codificado: la curva de TONO y la de la pantalla, juntas (se aparta de ellas menos de un nivel de 255)
const TONS=ROJO.replace('rojo','rojS')+`vec3 tonS(vec3 c){c*=${((SCN.expo||1)*.88).toFixed(4)};float x=min(c.r,min(c.g,c.b));c-=x<.08?x-6.25*x*x:.04;float p=max(c.r,max(c.g,c.b));if(p>.72){float q=1.-.0784/(p-.44);c*=q/p;c=mix(c,vec3(q),1.-1./(.12*(p-q)+1.));}c=max(c,0.);return rojS(c*(c*89.376+11.580)/(c*(c*50.427+49.175)+1.));}\n`;
// Fondo: la sala. La pared de azulejo que hay detrás de la mesa se dibuja con su dibujo, sus brillos y la sombra del montaje (tPA); lo demás sale de la vista de la sala, algo desenfocada y corregida según dónde esté la cámara. Vista desde detrás, la pared no estorba
const uPA={tPA:{value:(()=>{const t=new THREE.DataTexture(new Uint16Array([...EPV,1].map(v=>THREE.DataUtils.toHalfFloat(v))),1,1,THREE.RGBAFormat,THREE.HalfFloatType);t.needsUpdate=true;return t})()},tEC:EC,uRoom:{value:1}}; // hasta que está calculada, la pared despejada
const FON=(()=>{const v3=a=>'vec3('+a.map(v=>v.toFixed(4)).join(',')+')',v2=(a,b)=>'vec2('+a.toFixed(4)+','+b.toFixed(4)+')',R=ROOM,W=[R.p[1]-R.p[0],R.p[3]-R.p[2]],m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:Object.assign({},uEN,uPA),vertexShader:'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=vec4(p.xy,p.w*.99999,p.w);}',
  fragmentShader:'varying vec3 vD;uniform sampler2D tBk,tPA;uniform samplerCube tEC;uniform float uFb,uRoom;'+SKYG+TONS+`
const vec3 A=${v3(R.a)},B=${v3(R.b)};
#if __VERSION__ >= 300
vec3 azulejo(vec3 P,vec3 d,float t){vec2 g=(P.xy+vec2(.047,.012))*5.,c=floor(g),f=g-c,e=min(f,1.-f)*.2,w=max(fwidth(P.xy),vec2(1e-5))+.0009*t;vec3 h=fract(vec3(dot(c,vec2(.7548777,.5698403)),dot(c,vec2(.3819660,.8191725)),dot(c,vec2(.6180340,.2451223)))*vec3(1.,1.7,2.3)+c.x*c.y*.137);
 vec2 j=clamp((vec2(.0011)-e)/w+.5,0.,1.)*min(vec2(1.),vec2(.0022)/w+.15),u=(P.xy-${v2(R.p[0],R.p[2])})*${v2(1/W[0],1/W[1])};float k=max(j.x,j.y);
 vec3 E=${v3(EPV)};if(u.x>0.&&u.x<1.&&u.y<1.){vec2 b=min(vec2(1.),min(u,1.-u)*${v2(1/.12,1/.10)});E=mix(E,textureLod(tPA,max(u,0.),0.).rgb,b.x*(P.y<0.?1.:b.y));}
 E*=1.03-.055*P.x;if(P.y>0.)E+=(vec3(dot(uBn,vec3(.33)))*.55+uBn*.45)*(1.5708-1.5708*P.y*inversesqrt(P.y*P.y+.55));else{vec2 q=clamp(vec2(P.x-(${TBL.x0.toFixed(4)}),${TBL.x1.toFixed(4)}-P.x)*6.25+.625,0.,1.);E*=1.-q.x*q.y*(1.-smoothstep(-.20,.015,P.y))*.75;}
 vec2 r=clamp(1.-e*222.,0.,1.);vec3 n=vec3((h.xy-.5)*.016+sign(f-.5)*r*r*.30*clamp(.003/max(w.x,w.y),0.,1.),1.);
 vec3 L=E*(${v3(R.alb.map(v=>v*.31831))}*(.975+.05*h.z)*(1.-.38*k)),Q=reflect(d,normalize(n));float F=1.-clamp(-d.z,0.,1.);F*=F*F*F*F;F=.04+.96*F;${CUBO?'L=L*(1.-F)+textureLod(tEC,Q,2.).rgb*(F*(1.-.7*k));':''}return L;}
#endif
void main(){vec3 d=normalize(vD),o=cameraPosition,c;
 if(isOrthographic)c=${v3(R.alb.map((a,i)=>a*EPV[i]/Math.PI*1.02))};
 else{
  #if __VERSION__ >= 300
  if(d.z<0.&&o.z>A.z){float t=(A.z-o.z)/d.z;vec3 P=o+d*t;if(P.x>A.x&&P.x<B.x&&P.y>A.y&&P.y<B.y){gl_FragColor=vec4(tonS(azulejo(P,d,t)*(uRoom*uFb)),1.);return;}}
  #endif
  if(o.z<A.z&&d.z>0.||o.z<=A.z)c=TXL(tBk,envU(d),0.).rgb;
  else{vec3 q=mix(A,B,step(0.,d)),t3=(q-o)/(d+vec3(equal(d,vec3(0.)))*1e-6);c=TXL(tBk,envU(normalize(o+d*max(min(t3.x,min(t3.y,t3.z)),0.)-${v3(R.c)})),0.).rgb;}
 }
 gl_FragColor=vec4(tonS(c*uFb),1.);}`}),
  q=new THREE.Mesh(new THREE.SphereGeometry(5,32,24),m);q.frustumCulled=false;q.renderOrder=1000;q.userData.noFit=true;q.raycast=()=>{};SC.add(q);return q})();
function fonMake(){const FW=1024,rt=new THREE.WebGLRenderTarget(FW,FW/2,{type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,stencilBuffer:false,generateMipmaps:false});rt.texture.wrapS=THREE.RepeatWrapping;
 const m=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:uEN,vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 vU;'+SKYG+'void main(){float t=(vU.x-.5)*6.2831853,h=vU.y*3.14159265;vec3 d=vec3(sin(h)*sin(t),cos(h),sin(h)*cos(t)),a=normalize(cross(d,vec3(.01,1.,.013))),b=cross(d,a),c=vec3(0.);float W=0.;for(int i=0;i<110;i++){float f=float(i)*2.399963,r=sqrt((float(i)+.5)/110.)*'+(SCN.bok||.016).toFixed(3)+';vec3 L=min(envL(normalize(d+(a*cos(f)+b*sin(f))*r),0.),vec3(14.));c+=L;W+=1.;}gl_FragColor=vec4(c/W,1.);}'}),s=new THREE.Scene(),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);q.frustumCulled=false;s.add(q);const o=R3.getRenderTarget();R3.setRenderTarget(rt);R3.render(s,new THREE.Camera());R3.setRenderTarget(o);uEN.tBk.value=rt.texture;if(CORTO)cubDe(uEN.tBc,256,1,SKYG+'uniform sampler2D tBk;vec3 luz(vec3 d,float n){return TXL(tBk,envU(d),0.).rgb;}',{tBk:uEN.tBk,tEn:uEN.tEn,uBn:uEN.uBn})}
{const im=new Image();im.onload=()=>{const w=im.width,h=im.height,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0);const p=x.getImageData(0,0,w,h).data,T=new Uint16Array(256),o=new Uint16Array(w*h*4),l=Math.log1p(ENVD.K*ENVD.M),u=THREE.DataUtils.toHalfFloat(1);for(let i=0;i<256;i++)T[i]=THREE.DataUtils.toHalfFloat((Math.exp(i/255*l)-1)/ENVD.K);for(let i=0;i<w*h*4;i+=4){o[i]=T[p[i]];o[i+1]=T[p[i+1]];o[i+2]=T[p[i+2]];o[i+3]=u}ENT.image={data:o,width:w,height:h};ENT.needsUpdate=true;CEQ=true;envMake();if(HQ)fonMake();window.__env=true;if(typeof salaLista==='function')salaLista();else if(typeof invalidate==='function')invalidate()};im.src=ENVD.img}

// tRf, uRM: el montaje reflejado en el tablero; uRk: si lo hay
const uFT={tRf:{value:null},uRM:{value:new THREE.Matrix4()},uRk:{value:0}};

//@@FILE luz.js

/* ================= materiales ================= */
// Grano, veta y roces: una textura pequeña que se repite, proyectada según las tres caras de cada pieza; R: grano fino, G: manchas suaves, B: rayas, A: veta a lo largo de u.
const NOISE=(()=>{const N=256,r=(s=>()=>(s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)(77),lat=(cx,cy)=>{const g=new Float32Array(cx*cy).map(()=>r()),q=t=>t*t*(3-2*t);return (u,v)=>{const x=u*cx,y=v*cy,i=Math.floor(x),j=Math.floor(y),fx=q(x-i),fy=q(y-j),a=(p,o)=>g[(((j+o)%cy)+cy)%cy*cx+(((i+p)%cx)+cx)%cx];return (a(0,0)*(1-fx)+a(1,0)*fx)*(1-fy)+(a(0,1)*(1-fx)+a(1,1)*fx)*fy}};
 const f1=lat(128,128),f2=lat(56,56),c1=lat(7,7),c2=lat(17,17),v1=lat(3,200),v2=lat(9,90),sc=document.createElement('canvas');sc.width=sc.height=N;const x=sc.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,N,N);x.lineCap='round';
 for(let i=0;i<34;i++){const px=r()*N,py=r()*N,a=r()*6.28,L=20+70*r(),k=(r()-.5)*14,o=.25+.6*r();for(const dx of[-N,0,N])for(const dy of[-N,0,N]){x.strokeStyle='rgba(255,255,255,'+o+')';x.lineWidth=.6+.5*r();x.beginPath();x.moveTo(px+dx,py+dy);x.quadraticCurveTo(px+dx+Math.cos(a)*L/2+k,py+dy+Math.sin(a)*L/2-k,px+dx+Math.cos(a)*L,py+dy+Math.sin(a)*L);x.stroke()}}
 const S=x.getImageData(0,0,N,N).data,by=new Uint8Array(N*N*4);for(let j=0,o=0;j<N;j++)for(let i=0;i<N;i++,o+=4){const u=i/N,v=j/N;by[o]=255*(.62*f1(u,v)+.38*f2(u,v));by[o+1]=255*(.65*c1(u,v)+.35*c2(u,v));by[o+2]=S[o];by[o+3]=255*(.6*v1(u,v)+.4*v2(u,v))}
 const t=new THREE.DataTexture(by,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipMapLinearFilter;t.generateMipmaps=true;t.anisotropy=CORTO?1:2;t.needsUpdate=true;return t})();
// Material de una pieza: el estándar, con la luz calculada en vez de focos, los reflejos del plató atenuados donde el hueco no deja ver el plató y los defectos de una superficie real.
// o: grain (relieve del grano), gs (tamaño del grano, m), cloud (brillo desigual), scr (rayas), brush (metal cepillado: 1 veta a lo largo de y; 2, de x o z), plane ('t': es la mesa), frag (código propio)
// Madera maciza: anillos de crecimiento cortados según la cara, veta y poros a lo largo del eje ax. w: {ax:'x'|'y'|'z', s: escala, k: contraste, o: [dónde queda la médula]}
const WOODG=w=>{const a=w.ax||'x',P=a==='x'?'vOP.xyz':a==='y'?'vOP.yxz':'vOP.zxy',o=w.o||[.031,-.052],s=(w.s||1).toFixed(3),k=(w.k??1).toFixed(3);return '{vec3 p='+P+'*'+s+';vec4 n1=texture2D(tN,vec2(p.x*.9,p.y*2.1+p.z*1.7)+.13),n2=texture2D(tN,vec2(p.x*4.1+.4,p.y*9.+p.z*8.));vec2 q=p.yz-vec2('+o[0].toFixed(4)+','+o[1].toFixed(4)+')+(vec2(n1.g,n2.g)-.5)*.0042+p.x*vec2(.021,-.013);float r=length(q)*'+(w.f||260).toFixed(1)+'+(n1.g-.5)*.9,f=fract(r),g=smoothstep(.0,.72,f)*(1.-smoothstep(.80,1.,f)),px=fwidth(r);g=mix(g,.42,clamp(px*1.3-.25,0.,1.));float po=texture2D(tN,vec2(p.x*7.,(p.y+p.z*.83)*150.)).r,ve=texture2D(tN,vec2(p.x*2.3+.2,(p.y+p.z*.77)*46.)).r;float h=clamp((.0012/max(fwidth(p.y)+fwidth(p.z),1e-6)-.6)/1.4,0.,1.);diffuseColor.rgb*=mix(vec3(1.10,1.09,1.06),vec3(.80,.70,.58),clamp(g*.62*'+k+'+(ve-.5)*.55*'+k+'*(.4+.6*h),0.,1.))*(1.+(n1.g-.5)*.14);float d=smoothstep(.60,.78,po)*h;diffuseColor.rgb*=1.-.26*d*'+k+';roughnessFactor=clamp(roughnessFactor*(.86+.22*g+.30*(n2.g-.5))+.10*d,.2,1.);normal=bumpN(normal,-vViewPosition,-(d*.00005+g*.00002));}'};
// dos materiales con el mismo programa escrito lo comparten, tengan el nombre que tengan: cada programa de menos son unos 100 ms menos la primera vez
const cifra=t=>{let a=5381,b=52711;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=(a*33^c)|0;b=(b*31+c)|0}return (a>>>0).toString(36)+(b>>>0).toString(36)+t.length};
const MATS=[],CEN=R3.capabilities.isWebGL2?'centroid ':''; // en los bordes, la luz se toma dentro de la cara
//@@FILE som.js
function mat(hex,rough,metal=0,o={}){const p={color:lin(hex),roughness:rough,metalness:metal};for(const k of['map','side','transparent','opacity','depthWrite','clearcoat','clearcoatRoughness','envMapIntensity','polygonOffset','polygonOffsetFactor','polygonOffsetUnits'])if(o[k]!==undefined)p[k]=o[k];
 const m=o.clearcoat?new THREE.MeshPhysicalMaterial(p):new THREE.MeshStandardMaterial(p),pl=o.plane,g=o.grain??0,uni=Object.assign({},uL,{tN:{value:NOISE},tEC:EC},o.uniforms||{}),fin=!(o.transparent||o.nocast),key=JSON.stringify([pl,fin,o.brush||0,o.id||0,o.wear||0,o.wcol||0,HQ,o.uv?1:0]);m.userData.o=o;
 uni.uGr={value:new THREE.Vector4(g,1/(o.gs||.02),o.cloud||0,o.scr||0)};uni.uDs={value:o.dust??.055};m.userData.u=uni;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,uni);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float vid;varying vec3 vOP,vON,vWP;'+(o.uv?'varying vec2 vUU;':'')+CEN+'varying vec4 vIr;uniform highp sampler2D tVA;'+(o.vhead||''))
   .replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=position;vON=normal;'+(o.uv?'vUU=uv;':'')+(o.vert||'')+'vWP=(modelMatrix*vec4(transformed,1.)).xyz;'+(HQ&&!pl?'{ivec2 ij=ivec2(int(vid+.5)%'+VTW+',int(vid+.5)/'+VTW+');vIr=texelFetch(tVA,ij,0);}':'vIr=vec4('+BAKE.E0.map(v=>(v*.62).toFixed(3)).join(',')+',.8);'));
  if(CORTO){s.fragmentShader=SOMB(o,pl,fin);m.userData.sh=s;return}
  s.fragmentShader=s.fragmentShader.replace('#include <cube_uv_reflection_fragment>',m=>CUBO?'':m).replace('#include <envmap_physical_pars_fragment>',RADI).replace('#include <common>','#include <common>\nvarying vec3 vOP,vON,vWP;'+(o.uv?'varying vec2 vUU;':'')+CEN+'varying vec4 vIr;uniform sampler2D tN,tTA;uniform float uRoom,uDs;uniform vec4 uGr;\n'+
    'vec4 tri(vec3 p,vec3 n){vec3 w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;return texture2D(tN,p.zy)*w.x+texture2D(tN,p.xz)*w.y+texture2D(tN,p.xy)*w.z;}\n'+
    'vec3 bumpG(vec3 N,vec3 P,float hx,float hy){vec3 dx=dFdx(P),dy=dFdy(P),r1=cross(dy,N),r2=cross(N,dx);float d=dot(dx,r1);vec3 g=sign(d)*(hx*r1+hy*r2);g*=min(1.,.45*abs(d)/max(length(g),1e-14));return normalize(abs(d)*N-g);}\n'+ // con las diferencias de altura ya medidas: sin escalones de dos en dos píxeles
    'vec3 bumpN(vec3 N,vec3 P,float h){vec3 dx=dFdx(P),dy=dFdy(P),r1=cross(dy,N),r2=cross(N,dx);float d=dot(dx,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);g*=min(1.,.30*abs(d)/max(length(g),1e-14));return normalize(abs(d)*N-g);}\n'+GRANO0+(o.head||''))
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nvec4 IR=max(vIr,vec4(0.));'+(pl&&HQ?'IR=texture2D(tTA,(vWP.xz-vec2('+TBL.x0.toFixed(4)+','+TBL.z0.toFixed(4)+'))/vec2('+(TBL.x1-TBL.x0).toFixed(4)+','+(TBL.z1-TBL.z0).toFixed(4)+'));':'')+
    '{vec3 oN=normalize(vON);'+(fin?'vec4 nA=tri(vOP*uGr.y,oN),nB=tri(vOP*uGr.y*.23+.37,oN);'+
     'normal=bumpN(normal,-vViewPosition,(nA.r-.5)*uGr.x);roughnessFactor=clamp(roughnessFactor*(1.+uGr.z*(nB.g-.5)*2.),.03,1.);{float q=nB.b*uGr.w;roughnessFactor=mix(roughnessFactor,min(1.,roughnessFactor*1.9),q);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.35+.006,q);}'+
     (o.wear?'{float cu=length(fwidth(vON))/max(length(fwidth(vOP)),1e-6),wq=texture2D(tN,vOP.xy*9.+vOP.z*7.).r*.6+nB.r*.4,we=smoothstep(170.,420.,cu)*smoothstep('+(.72-.30*o.wear).toFixed(3)+','+(.92-.30*o.wear).toFixed(3)+',wq);diffuseColor.rgb=mix(diffuseColor.rgb,'+(o.wcol?'vec3('+lin(o.wcol).toArray().map(v=>v.toFixed(4)).join(',')+')':'diffuseColor.rgb*1.5+.03')+',we*.75);roughnessFactor=mix(roughnessFactor,.42,we*.5);}':'')+
     '{float wy=inverseTransformDirection(normal,viewMatrix).y,du=smoothstep(.40,.95,wy)*(.36+.55*nB.g*nB.g+.45*nA.r)*uDs;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.33,.31),du);roughnessFactor=mix(roughnessFactor,.88,min(1.,du*2.6));metalnessFactor*=1.-du;}':'')+
     (o.brush?'{vec2 bu='+(o.brush===1?'vec2(vOP.y*3.,atan(vOP.z,vOP.x)*1.2)':'vec2(vOP.x+vOP.z*.13,vOP.y*7.+vOP.z*5.3)*vec2(5.,2.2)')+';float b=texture2D(tN,bu).a;roughnessFactor*=.72+.56*b;metalnessFactor*=1.;diffuseColor.rgb*=.90+.2*b;}':'')+'}'+(o.wood?WOODG(o.wood):'')+(o.frag||''))
   .replace('#include <lights_fragment_maps>','{vec3 rd=radi(geometry.viewDir,geometry.normal,material.specularRoughness);if(isOrthographic)rd=mix(rd,rd*.5/(1.+max(rd.r,max(rd.g,rd.b))/1.7),smoothstep(.6,.9,metalnessFactor));radiance+=rd;}\n'+(o.rad||'')+'{float ao=clamp(IR.a,0.,1.),nv=saturate(dot(geometry.normal,geometry.viewDir));float so=clamp(pow(nv+ao,exp2(-16.*material.specularRoughness-1.))-1.+ao,0.,1.);so=mix(so,ao,.35);iblIrradiance=IR.rgb*uRoom;'+(pl?'':'{vec3 Rv=inverseTransformDirection(reflect(-geometry.viewDir,geometry.normal),viewMatrix);if(Rv.y<-.004&&vWP.y>-.002&&vWP.y<1.4){vec2 q=(vWP.xz+Rv.xz*(max(vWP.y,.0004)/-Rv.y)-vec2('+TBL.x0.toFixed(4)+','+TBL.z0.toFixed(4)+'))/vec2('+(TBL.x1-TBL.x0).toFixed(4)+','+(TBL.z1-TBL.z0).toFixed(4)+'),e=smoothstep(vec2(0.),vec2(.05),min(q,1.-q));float rg=smoothstep(.12,.42,material.specularRoughness);vec3 tb=mix(texture2D(tTA,q).rgb,vec3('+E0V.map(v=>v.toFixed(3)).join(',')+')*.9,rg*.8);radiance=mix(radiance,tb*vec3('+MESA.alb.map(v=>(v*.3183).toFixed(4)).join(',')+'),e.x*e.y*smoothstep(0.,mix(.08,.5,rg),-Rv.y));}}')+(pl==='t'&&HQ?'{vec4 q=uRM*vec4(vWP,1.);vec2 u=q.xy/q.w;vec4 R=vec4(0.);if(uRk>0.&&!isOrthographic){R=textureLod(tRf,u,3.2)*.30+textureLod(tRf,u+vec2(.0055,.012),3.4)*.19+textureLod(tRf,u-vec2(.0055,.012),3.4)*.19+textureLod(tRf,u+vec2(-.0055,.026),3.8)*.12+textureLod(tRf,u-vec2(-.0055,.026),3.8)*.12;}so=mix(so,1.,.45);vec3 c=pow(clamp(R.rgb/max(R.a,.001),0.,'+(SCN.rfx??1).toFixed(2)+'),vec3(2.2));float p=max(c.r,max(c.g,c.b));if(p>.72)c*=min(.0784/max(1.-p,.022)+.44,4.)/p;c=(c+.04)*'+(1/R3.toneMappingExposure).toFixed(3)+';radiance=mix(radiance,c/so*.9,clamp(R.a,0.,1.));}':'')+'radiance*=so*uRoom;'+
     '}'+(o.after||''));
  if(o.end)s.fragmentShader=s.fragmentShader.replace('#include <tonemapping_fragment>',o.end+'\n#include <tonemapping_fragment>');
  m.userData.sh=s};
 m.extensions={derivatives:true};let kk;m.customProgramCacheKey=()=>CORTO?kk||(kk=cifra(SOMB(o,pl,fin)+(o.vhead||'')+(o.vert||'')+(o.uv?1:0)+(pl||''))):key;MATS.push(m);return m}

/* ================= piezas: formas con los cantos matados ================= */
function geo(P,N,I,U){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U||new Float32Array(P.length/3*2),2));g.setIndex(I.length!==undefined&&I.BYTES_PER_ELEMENT?new THREE.BufferAttribute(I,1):I);return g}
// Perfil con las esquinas redondeadas y los tramos largos divididos en celdas: puntos y normales
function prof(pr,f,cl,cell,fs){const Q=[],M=pr.length,seg=(a,b)=>[b[0]-a[0],b[1]-a[1]];
 for(let i=0;i<M;i++){const a=pr[(i+M-1)%M],b=pr[i],c=pr[(i+1)%M],ff=b[2]??f;if(!cl&&(i===0||i===M-1)){const d=i?seg(a,b):seg(b,c),l=Math.hypot(...d);Q.push([b[0],b[1],d[1]/l,-d[0]/l]);continue}
  const d0=seg(a,b),d1=seg(b,c),l0=Math.hypot(...d0),l1=Math.hypot(...d1),t=Math.min(ff,l0*.45,l1*.45),A=[b[0]-d0[0]/l0*t,b[1]-d0[1]/l0*t],C=[b[0]+d1[0]/l1*t,b[1]+d1[1]/l1*t],k=fs||1;
  for(let j=0;j<=k;j++){const s=j/k,u=1-s,x=u*u*A[0]+2*u*s*b[0]+s*s*C[0],y=u*u*A[1]+2*u*s*b[1]+s*s*C[1],tx=u*d0[0]/l0+s*d1[0]/l1,ty=u*d0[1]/l0+s*d1[1]/l1,l=Math.hypot(tx,ty)||1;Q.push([x,y,ty/l,-tx/l])}}
 if(cl)Q.push(Q[0]);
 const R=[Q[0]];for(let i=1;i<Q.length;i++){const a=Q[i-1],b=Q[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),k=Math.max(1,Math.ceil(L/cell));for(let j=1;j<=k;j++){const s=j/k;R.push(j===k?b:[a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s,a[2],a[3]])}}return R}
function strip(n,m,I){for(let i=0;i<n;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+1,c=a+m,d=c+1;I.push(a,b,c,b,d,c)}}
// Torneado: perfil [radio, altura] de abajo arriba por fuera; cada esquina se redondea con radio f. mod(ángulo): variación relativa del radio (estriados). cl: perfil cerrado (aros).
function lathe(pr,f=.0004,n=40,o={}){const R=prof(pr,f,!!o.cl,o.cell||.009,o.fs),P=[],N=[],I=[],U=[],m=R.length;
 for(let i=0;i<=n;i++){const t=i/n*2*Math.PI,c=Math.cos(t),s=Math.sin(t),k=o.mod?o.mod(t):1,dk=o.mod?(o.mod(t+.001)-o.mod(t-.001))/.002:0;
  for(let j=0;j<m;j++){const q=R[j],w=o.mod&&q[0]>(o.r0||0),r=q[0]*(w?k:1);P.push(r*c,q[1],r*s);let nx=q[2]*c,nz=q[2]*s;if(w&&dk){const e=-dk*q[2];nx+=-s*e;nz+=c*e}const l=Math.hypot(nx,q[3],nz)||1;N.push(nx/l,q[3]/l,nz/l);U.push(i/n,j/(m-1))}}
 strip(n,m,I);const g=geo(P,N,I,U);g.userData.rj=[[0,n+1,m,1]];return g}
// Perfil barrido alrededor de un rectángulo de semilados hw y hd con esquinas de radio r (marcos): o es la distancia hacia fuera
function frameSweep(pr,hw,hd,r,f=.0004,cell=.02){const R=prof(pr,f,true,.03,2),W=[],k=5,q=(x,z,a)=>{for(let j=0;j<=k;j++){const t=a+j/k*Math.PI/2;W.push([x+r*Math.cos(t),z+r*Math.sin(t),Math.cos(t),Math.sin(t)])}},side=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/cell);for(let j=1;j<n;j++){const s=j/n;W.push([a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s,a[2],a[3]])}};
 const c=[[hw-r,hd-r,0],[r-hw,hd-r,Math.PI/2],[r-hw,r-hd,Math.PI],[hw-r,r-hd,1.5*Math.PI]];for(let i=0;i<4;i++){q(...c[i]);const a=W[W.length-1],d=c[(i+1)%4],t=d[2];side(a,[d[0]+r*Math.cos(t),d[1]+r*Math.sin(t)])}W.push(W[0]);
 const P=[],N=[],I=[],U=[];W.forEach((w,i)=>{for(const p of R){P.push(w[0]+w[2]*p[0],p[1],w[1]+w[3]*p[0]);N.push(w[2]*p[2],p[3],w[3]*p[2]);U.push(i/W.length,0)}});strip(W.length-1,R.length,I);const g=geo(P,N,I,U);g.userData.rj=[[0,W.length,R.length,1]];return g}
// Caja de cantos redondeados (radio r), con las caras divididas en celdas para que la luz calculada tenga detalle
function rbox(w,h,d,r=.001,cell=.012,sg=Math.max(w,h,d)>.07?2:1){const ax=L=>{const h=L/2,i=h-r,o=[];for(let k=sg;k>0;k--)o.push(-i-r*Math.tan(k/sg*Math.PI/4));const n=Math.max(1,Math.round(2*i/cell));for(let k=0;k<=n;k++)o.push(-i+2*i*k/n);for(let k=1;k<=sg;k++)o.push(i+r*Math.tan(k/sg*Math.PI/4));return o},S=[w,h,d],A=S.map(ax),P=[],N=[],I=[],U=[],rj=[];
 for(let k=0;k<3;k++)for(const s of[1,-1]){const a=(k+1)%3,b=(k+2)%3,u=A[a],v=A[b],o=P.length/3;for(let i=0;i<u.length;i++)for(let j=0;j<v.length;j++){const p=[0,0,0],q=[0,0,0],n=[0,0,0];p[k]=s*S[k]/2;p[a]=u[i];p[b]=v[j];let l=0;for(let e=0;e<3;e++){q[e]=Math.max(-(S[e]/2-r),Math.min(S[e]/2-r,p[e]));n[e]=p[e]-q[e];l+=n[e]*n[e]}l=Math.sqrt(l)||1;for(let e=0;e<3;e++){n[e]/=l;P.push(q[e]+n[e]*r);N.push(n[e])}U.push(u[i]/S[a]+.5,v[j]/S[b]+.5)}
  const m=v.length;rj.push([o,u.length,m,-s]);for(let i=0;i<u.length-1;i++)for(let j=0;j<m-1;j++){const x=o+i*m+j,y=x+m;if(s>0)I.push(x,y,x+1,y,y+1,x+1);else I.push(x,x+1,y,y,x+1,y+1)}}const g=geo(P,N,I,U);g.userData.rj=rj;return g}
// normales suaves salvo en los cantos vivos (más de ang grados)
function crease(g,ang=38){g=g.index?g.toNonIndexed():g;const p=g.attributes.position,n=p.count,F=[],H=new Map(),a=V3(),b=V3(),c=V3(),N=new Float32Array(n*3),cs=Math.cos(ang*Math.PI/180);
 for(let i=0;i<n;i+=3){a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,i+1).sub(a);c.fromBufferAttribute(p,i+2).sub(a);const q=b.clone().cross(c),l=q.length();F.push({n:q.multiplyScalar(1/(l||1)),w:l});for(let k=0;k<3;k++){const y=Math.round(p.getX(i+k)*1e5)+','+Math.round(p.getY(i+k)*1e5)+','+Math.round(p.getZ(i+k)*1e5);(H.get(y)||H.set(y,[]).get(y)).push(i+k)}}
 for(const L of H.values())for(const i of L){const f=F[(i/3)|0],s=V3(0,0,0);for(const j of L){const g=F[(j/3)|0];if(g.n.dot(f.n)>cs)s.addScaledVector(g.n,g.w)}s.normalize();N[3*i]=s.x;N[3*i+1]=s.y;N[3*i+2]=s.z}
 // las esquinas que coinciden en sitio y en normal son un solo vértice: menos puntos que iluminar y que dibujar
 const K=new Map(),I=new Uint32Array(n),P=[],Q=[],U=[],uv=g.attributes.uv;let pid=0,m=0;for(const L of H.values()){pid++;for(const i of L){const k=((pid*101+Math.round(N[3*i]*50)+50)*101+Math.round(N[3*i+1]*50)+50)*101+Math.round(N[3*i+2]*50)+50;let q=K.get(k);if(q===undefined){q=m++;K.set(k,q);P.push(p.getX(i),p.getY(i),p.getZ(i));Q.push(N[3*i],N[3*i+1],N[3*i+2]);U.push(uv?uv.getX(i):0,uv?uv.getY(i):0)}I[i]=q}}
 return geo(P,Q,I,U)}
/* ================= piezas recortadas ================= */
// Sustituye a ExtrudeGeometry de la biblioteca, con las mismas opciones. Al matar el canto, el contorno se encoge (o crece) de verdad: el tramo que llega a medir cero desaparece y los de al lado se cortan entre sí, así que una esquina con un redondeo más cerrado que el canto no se cruza consigo misma. La cara plana se trocea por ese contorno. Si el canto no cabe (una pared más fina que él), se hace más pequeño en toda la pieza; el grosor y la silueta no cambian
THREE.ExtrudeGeometry=(()=>{const U=THREE.ShapeUtils,T=U.triangulateShape,
 // los puntos repetidos (a menos de 2 µm) sobran: entre ellos no hay canto que encoger
 li=r=>{const o=[];for(const p of r)if(!o.length||p.distanceTo(o[o.length-1])>2e-6)o.push(p);while(o.length>3&&o[0].distanceTo(o[o.length-1])<2e-6)o.pop();return o},
 sup=r=>r.reduce((s,a,i)=>{const b=r[(i+1)%r.length];return s+a.x*b.y-b.x*a.y},0)/2,
 // cuánto se mueve la esquina entre dos tramos de direcciones a y b cuando el contorno se desplaza una unidad hacia su izquierda
 esq=(a,b)=>{const c=a[0]*b[1]-a[1]*b[0];if(Math.abs(c)<1e-7)return [-a[1],a[0]];const t=(a[0]*b[0]+a[1]*b[1]-1)/c,k=Math.sqrt(Math.min(1,2/(1+t*t)));return [(a[0]*t-a[1])*k,(a[1]*t+a[0])*k]},
 // contorno r desplazado s: {A: esquinas que quedan, I: a cuál ha ido a parar cada punto de r}; null si no queda nada
 mueve=(r,s)=>{let A=r.map((p,i)=>{const b=r[(i+1)%r.length],l=Math.hypot(b.x-p.x,b.y-p.y)||1;return {x:p.x,y:p.y,d:[(b.x-p.x)/l,(b.y-p.y)/l],m:[i]}}),q=Math.abs(s);const g=Math.sign(s);
  while(q>0){const k=A.length;if(k<3)return null;const W=A.map((p,i)=>esq(A[(i+k-1)%k].d,p.d));let t=q,j=-1;for(let i=0;i<k;i++){const a=A[i],b=A[(i+1)%k],w=W[i],v=W[(i+1)%k],e=g*((v[0]-w[0])*a.d[0]+(v[1]-w[1])*a.d[1]);if(e<-1e-9){const u=Math.max(0,((b.x-a.x)*a.d[0]+(b.y-a.y)*a.d[1])/-e);if(u<t){t=u;j=i}}}
   A.forEach((p,i)=>{p.x+=g*t*W[i][0];p.y+=g*t*W[i][1]});q-=t;if(j<0)break;const a=A[j],b=A[(j+1)%k];a.x=(a.x+b.x)/2;a.y=(a.y+b.y)/2;a.d=b.d;a.m.push(...b.m);A.splice((j+1)%k,1)}
  if(A.length<3)return null;const I=[];A.forEach((p,i)=>{for(const m of p.m)I[m]=i});return {A,I}};
 return class extends THREE.BufferGeometry{constructor(S=new THREE.Shape(),o={}){super();this.type='ExtrudeGeometry';this.parameters={shapes:S,options:o};const P=[],UV=[],cs=o.curveSegments||12,ns=o.steps||1,h=o.depth??100,bv=o.bevelEnabled!==false,bT=bv?o.bevelThickness??6:0,bS=bv?o.bevelSize??bT-2:0,bO=bv?o.bevelOffset||0:0,nb=bv?o.bevelSegments??3:0;
  const tri=(L,u)=>{for(const p of L)P.push(...p);UV.push(...u)};
  for(const s of Array.isArray(S)?S:[S]){const e=s.extractPoints(cs);let c=li(e.shape),H=e.holes.map(li);if(!U.isClockWise(c)){c=c.slice().reverse();H=H.map(q=>U.isClockWise(q)?q.slice().reverse():q)}const R=[c,...H],i0=P.length/3;let N=null,F=null;
   for(const f of bv?[1,.75,.55,.4,.25,.12,0]:[1]){const z=[],w=bS+bO; // niveles: [altura, desplazamiento del contorno]
    for(let b=0;b<nb&&f;b++){const a=b/nb*Math.PI/2;z.push([-bT+bT*f*(1-Math.cos(a)),w-bS*f*(1-Math.sin(a))])}const za=bT*(1-f);for(let k=0;k<=ns;k++)z.push([-za+(h+2*za)*k/ns,w]);for(let b=nb-1;b>=0&&f;b--)z.push([h-z[b][0],z[b][1]]);
    const M=new Map(),L=z.map(q=>{if(!M.has(q[1]))M.set(q[1],R.map(r=>mueve(r,q[1])));return {z:q[0],r:M.get(q[1])}});if(L.some(l=>l.r.some(r=>!r))){if(f)continue}
    const C=L[0].r.map(r=>r.A.map(p=>new THREE.Vector2(p.x,p.y))),Q=C.flat(),G=T.call(U,C[0],C.slice(1)),A=C.reduce((s,r)=>s+sup(r),0),a=G.reduce((s,[i,j,k])=>s+Math.abs((Q[j].x-Q[i].x)*(Q[k].y-Q[i].y)-(Q[j].y-Q[i].y)*(Q[k].x-Q[i].x))/2,0);
    N=L;F=G.map(t=>t.map(i=>Q[i]));if(Math.abs(a-Math.abs(A))<1e-3*Math.abs(A)&&A<0)break}
   const zs=[N[0].z,N[N.length-1].z];for(const t of F)tri([2,1,0].map(i=>[t[i].x,t[i].y,zs[0]]),[2,1,0].flatMap(i=>[t[i].x,t[i].y]));for(const t of F)tri(t.map(p=>[p.x,p.y,zs[1]]),t.flatMap(p=>[p.x,p.y]));const i1=P.length/3;this.addGroup(i0,i1-i0,0);
   R.forEach((r,n)=>{for(let j=r.length-1;j>=0;j--){const k=(j+r.length-1)%r.length;for(let l=1;l<N.length;l++){const A=N[l-1],B=N[l],p=(q,i)=>{const o=q.r[n],v=o.A[o.I[i]];return [v.x,v.y,q.z]},a=p(A,j),b=p(A,k),c=p(B,k),d=p(B,j),x=Math.abs(r[j].y-r[k].y)<Math.abs(r[j].x-r[k].x)?0:1,u=q=>[q[x],1-q[2]];if(A.r[n].I[j]!==A.r[n].I[k])tri([a,b,d],[a,b,d].flatMap(u));if(B.r[n].I[j]!==B.r[n].I[k])tri([b,c,d],[b,c,d].flatMap(u))}}});this.addGroup(i1,P.length/3-i1,1)}
  this.setAttribute('position',new THREE.Float32BufferAttribute(P,3));this.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));this.computeVertexNormals()}}})();
// chapa recortada: contorno en milímetros, grosor en metros, cantos con bisel b; h: agujeros
function sheet(pts,t,b=.0003,h=[]){const s=new THREE.Shape(pts.map(q=>new THREE.Vector2(mm(q[0]),mm(q[1]))));for(const q of h)s.holes.push(q);return crease(new THREE.ExtrudeGeometry(s,{depth:t-2*b,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:1,curveSegments:16}).translate(0,0,b))}
const MX=(x=0,y=0,z=0,rx=0,ry=0,rz=0,o='YXZ')=>new THREE.Matrix4().compose(V3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,o)),V3(1,1,1));
const KN=(n,d)=>t=>1-d*Math.pow(Math.abs(Math.sin(t*n/2)),.6)*1; // estriado de n dientes
// De lejos, una pieza no necesita todos sus triángulos: se guardan cuatro versiones más de cada una, con los que hacen falta para que ninguna superficie se aparte más de una fracción de h (metros) ni cambie su sombreado. Al dibujar se toma la que toca según lo que mide un píxel a esa distancia, así que no se nota
const LODH=[.0007,.0013,.0022,.0040],LODV={a:.0005,o:0,k:1.6}; // a: ángulo de un píxel (vista con perspectiva); o: metros por píxel (vista de frente); k: cuántos píxeles puede medir lo que se quita
// rejas: [primer vértice, filas, columnas, sentido] de las superficies hechas con una cuadrícula (torneados, tubos, cajas…): de cada una se quitan las filas y columnas que sobran
const REJ={TubeGeometry:q=>[[0,q.tubularSegments+1,q.radialSegments+1,-1]],SphereGeometry:q=>[[0,Math.floor(q.heightSegments)+1,Math.floor(q.widthSegments)+1,-1]],TorusGeometry:q=>[[0,Math.floor(q.radialSegments)+1,Math.floor(q.tubularSegments)+1,1]]};
// Cierra las dos puntas de un tubo (TubeGeometry): sin tapa, por la punta de un gancho o de un alambre se vería que está hueco. hu: 0, punta maciza y algo redondeada; si no, parte del radio que es hueca, como en una manguera
function conTapas(g,hu=0){const q=g.parameters,k=q.radialSegments,n=q.tubularSegments,r=q.radius,A=g.attributes.position.array,P=[...A],N=[...g.attributes.normal.array],U=[...g.attributes.uv.array],I=[...g.index.array],rj=[[0,n+1,k+1,-1]],cen=i=>{const c=[0,0,0];for(let j=0;j<k;j++)for(let e=0;e<3;e++)c[e]+=A[3*(i*(k+1)+j)+e]/k;return c};
 for(const [i,v] of[[0,1],[n,n-1]]){const c=cen(i),d=cen(v),t=c.map((x,e)=>x-d[e]),l=Math.hypot(...t)||1;for(let e=0;e<3;e++)t[e]/=l;
  // cada fila: parte del radio, cuánto sale (en radios) y cuánto mira hacia fuera del tubo y hacia la punta
  const G=hu?[[[1,0,0,1],[hu,0,0,1]],[[hu,0,-1,0],[hu,-1.6,-1,0]],[[hu,-1.6,0,1],[0,-1.6,0,1]]]:[[[1,0,.94,.34],[.80,.26,.60,.80],[.42,.42,.28,.96],[0,.46,0,1]]];
  for(const R of G){const o=P.length/3,s=i?1:-1;for(const [f,h,a,b] of R)for(let j=0;j<=k;j++){const m=3*(i*(k+1)+j);for(let e=0;e<3;e++){const u=(A[m+e]-c[e])/r;P.push(c[e]+u*r*f+t[e]*r*h);N.push(u*a+t[e]*b)}U.push(i?1:0,j/k)}
   for(let y=1;y<R.length;y++)for(let j=1;j<=k;j++){const a=o+(y-1)*(k+1)+j-1,b=a+1,c1=a+k+1,e=c1+1;if(s>0)I.push(a,c1,b,c1,e,b);else I.push(a,b,c1,b,e,c1)}rj.push([o,R.length,k+1,-s])}}
 const z=geo(P,N,I,U);z.userData.rj=rj;return z}
function rala(P,N,[o,na,nb,w],h,Lm,out){const tol=h*.33,sel=(n,at,ms)=>{const S=[],st=Math.max(1,Math.floor(ms/7));for(let q=0;q<ms;q+=st)S.push(q);const K=[0],rec=(a,b)=>{if(b-a<2){K.push(b);return}let mx=0,x=(a+b)>>1,L=0;for(const q of S){const A=3*at(a,q),B=3*at(b,q),ux=P[B]-P[A],uy=P[B+1]-P[A+1],uz=P[B+2]-P[A+2],l2=ux*ux+uy*uy+uz*uz,l=Math.sqrt(l2);L=Math.max(L,l);for(let k=a+1;k<b;k++){const C=3*at(k,q),px=P[C]-P[A],py=P[C+1]-P[A+1],pz=P[C+2]-P[A+2],t=l2>1e-14?Math.max(0,Math.min(1,(px*ux+py*uy+pz*uz)/l2)):0;let d=Math.hypot(px-t*ux,py-t*uy,pz-t*uz)/tol;if(l>1.2*h){const nx=N[C]-N[A]-t*(N[B]-N[A]),ny=N[C+1]-N[A+1]-t*(N[B+1]-N[A+1]),nz=N[C+2]-N[A+2]-t*(N[B+2]-N[A+2]);d=Math.max(d,Math.hypot(nx,ny,nz)/.22)}if(d>mx){mx=d;x=k}}}
   if(mx>1){rec(a,x);rec(x,b)}else if(L>Lm){x=(a+b)>>1;rec(a,x);rec(x,b)}else K.push(b)};rec(0,n-1);return K};
 const I=sel(na,(k,q)=>o+k*nb+q,nb),J=sel(nb,(k,q)=>o+q*nb+k,na);for(let i=1;i<I.length;i++)for(let j=1;j<J.length;j++){const a=o+I[i-1]*nb+J[j-1],b=o+I[i-1]*nb+J[j],c=o+I[i]*nb+J[j-1],d=o+I[i]*nb+J[j];if(w>0)out.push(a,b,c,b,d,c);else out.push(a,c,b,c,d,b)}}
function aligera(g){if(g.userData.lo)return g.userData.lo;const P=g.attributes.position.array,N=g.attributes.normal.array,I=g.index.array,n=P.length/3,c=[0,0,0],rj=g.userData.rj||(REJ[g.type]&&g.parameters?REJ[g.type](g.parameters):null);for(let i=0;i<P.length;i++)c[i%3]+=P[i]/n;let mk=16;while(mk<n*2)mk<<=1;const H=new Int32Array(mk),X=new Int32Array(n*4),R=new Int32Array(n),Q=new Int32Array(n),D=new Float32Array(n);let dm=0;for(let i=0;i<n;i++){D[i]=(P[3*i]-c[0])**2+(P[3*i+1]-c[1])**2+(P[3*i+2]-c[2])**2;dm=Math.max(dm,D[i])}const gr=Math.sqrt(dm)>.040;let U=I;
 // con cuadrícula, se quitan filas y columnas; sin ella (piezas recortadas),
 return g.userData.lo=LODH.map((h,q0)=>{if(rj){const B=[];for(const r of rj)rala(P,N,r,h,gr?[.016,.022,.030,.044][q0]:1,B);if(B.length<U.length*.95)U=new Uint32Array(B);return U}if(I.length<270)return I;const B=I;
  // … se juntan los vértices que distan menos de h y miran al mismo lado; hacia donde mira la cara no se mueve nada más de 0,12 mm (F), para que lo que sobresale poco, como una placa, no se hunda
  H.fill(-1);const q=1/h,F=8000;for(let i=0;i<n;i++){const a=3*i,u=N[a],v=N[a+1],w=N[a+2],au=Math.abs(u),av=Math.abs(v),aw=Math.abs(w),b=au>=av&&au>=aw?(u>0?0:1):av>=aw?(v>0?2:3):(w>0?4:5),x=Math.round(P[a]*(b<2?F:q)),y=Math.round(P[a+1]*(b>>1===1?F:q)),z=Math.round(P[a+2]*(b>3?F:q));let s=(Math.imul(x,73856093)^Math.imul(y,19349663)^Math.imul(z,83492791)^Math.imul(b+1,40503))&(mk-1);
   for(;;){const e=H[s],f=4*e;if(e<0){H[s]=i;const o=4*i;X[o]=x;X[o+1]=y;X[o+2]=z;X[o+3]=b;R[i]=i;Q[i]=i;break}if(X[f]===x&&X[f+1]===y&&X[f+2]===z&&X[f+3]===b){R[i]=e;if(D[i]>D[Q[e]]+1e-10)Q[e]=i;break}s=(s+1)&(mk-1)}}
  const o=[];for(let i=0;i<B.length;i+=3){const a=Q[R[B[i]]],b=Q[R[B[i+1]]],e=Q[R[B[i+2]]];if(a!==b&&b!==e&&a!==e)o.push(a,b,e)}if(o.length<U.length*.9)U=new Uint32Array(o);return U})}
// sp: una esfera por cada pieza que se juntó en la malla; manda la que está más cerca de la cámara
const _lc=new THREE.Vector3(),_li=new THREE.Matrix4(),LODF=function(r,s,cam){const g=this.geometry,L=g.userData.lod;let p=LODV.o;if(!cam.isOrthographicCamera){const S=g.userData.sp;_lc.setFromMatrixPosition(cam.matrixWorld).applyMatrix4(_li.copy(this.matrixWorld).invert());p=1e9;for(let i=0;i<S.length&&p>0;i+=4)p=Math.min(p,Math.hypot(S[i]-_lc.x,S[i+1]-_lc.y,S[i+2]-_lc.z)-S[i+3]);this.zn=p;p=Math.max(0,p)*LODV.a}p*=LODV.k;const q=L[p>LODH[3]?4:p>LODH[2]?3:p>LODH[1]?2:p>LODH[0]?1:0];g.setDrawRange(q[0],q[1])};
// lo opaco se pinta de delante atrás, para no pintar dos veces el mismo punto (zn: a qué distancia estaba cada malla en el fotograma anterior)
R3.setOpaqueSort((a,b)=>a.groupOrder-b.groupOrder||a.renderOrder-b.renderOrder||(a.object.zn??a.z)-(b.object.zn??b.z)||a.id-b.id);
// Cuerpo rígido: junta sus piezas por materiales (un dibujo por material) y numera sus vértices para la luz calculada
class Body{constructor(par,o={}){this.g=new THREE.Group();(par||SC).add(this.g);this.m=new Map();this.o=o;this.M=[];this.mov=!!o.mov}
 push(m){this.M.push(m);return this}pop(){this.M.pop();return this}
 add(g,mt,m){aligera(g);g=g.clone();if(m)g.applyMatrix4(m);for(let i=this.M.length-1;i>=0;i--)g.applyMatrix4(this.M[i]);(this.m.get(mt)||this.m.set(mt,[]).get(mt)).push(g);return this}
 done(){this.casters=[];const PP=[],PN=[],PV=[],PI=[];let base=0;for(const [mt,L] of this.m){let n=0,k=0;for(const g of L){n+=g.attributes.position.count;k+=g.index.count}const J=LODH.map((_,j)=>L.reduce((a,g)=>a+g.userData.lo[j].length,0)),P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2),V=new Float32Array(n),q=[0],lod=[[0,k]],sp=[];for(const j of J){const a=lod[lod.length-1];q.push(a[0]+a[1]);lod.push([a[0]+a[1],j])}const I=new Uint32Array(k+J.reduce((a,b)=>a+b,0));let o=0;
   for(const g of L){P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);U.set(g.attributes.uv.array,o*2);[g.index.array,...g.userData.lo].forEach((a,j)=>{const b=q[j];for(let i=0;i<a.length;i++)I[b+i]=a[i]+o;q[j]+=a.length});g.computeBoundingSphere();{const b=g.boundingSphere;sp.push(b.center.x,b.center.y,b.center.z,b.radius)}o+=g.attributes.position.count;g.dispose()}
   for(let i=0;i<n;i++)V[i]=NV+i;NV+=n;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setAttribute('vid',new THREE.BufferAttribute(V,1));g.setIndex(new THREE.BufferAttribute(I,1));
   g.userData.lod=lod;g.userData.sp=sp;g.setDrawRange(0,k);const me=new THREE.Mesh(g,mt);me.onBeforeRender=LODF;if(!(mt.userData.o&&mt.userData.o.nocast)){me.layers.enable(1);this.casters.push(me);PI.push(I.subarray(lod[1][0],lod[1][0]+lod[1][1]).map(i=>i+base))}me.userData.v0=base;base+=n;if(mt.userData.o&&mt.userData.o.order)me.renderOrder=mt.userData.o.order;this.g.add(me);PP.push(P);PN.push(N);PV.push(V)}
  {const une=(A,T)=>{const o=new T(A.reduce((s,a)=>s+a.length,0));let q=0;for(const a of A){o.set(a,q);q+=a.length}return o};this.L={P:une(PP,Float32Array),N:une(PN,Float32Array),V:une(PV,Float32Array),I:une(PI,Uint32Array),n:PP.reduce((s,a)=>s+a.length/3,0)}} // sus vértices, juntos: para la luz calculada
  this.m=null;BODIES.push(this);return this}
 // hay que llamarla si cambian los vértices de una de sus mallas (un cable que se estira): su sombra cambia con ella
 deforma(q){this.L.P.set(q.geometry.attributes.position.array,3*q.userData.v0);if(this.D)this.D.p.needsUpdate=true;if(this.w)this.w[15]=0}}
