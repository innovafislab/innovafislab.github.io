/* ================= renderizador ================= */
const R3=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R3.outputEncoding=THREE.sRGBEncoding;R3.toneMapping=THREE.ACESFilmicToneMapping;R3.toneMappingExposure=.80;R3.physicallyCorrectLights=true;R3.sortObjects=true;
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
// La misma fotografía sirve para los reflejos, para el fondo desenfocado y para la luz que llega a cada punto de las piezas. Hacia abajo, lo que se refleja es la mesa.
// La ventana de la izquierda manda: las demás luces bajan algo y ella sube, con la misma luz en total sobre la mesa. Así las sombras tienen un lado claro
const KEYL=[-.47,.64,.61]; // hacia dónde está
for(const k of['g','m']){const L=ENVD[k],c=KEYL,E=()=>L.reduce((a,q)=>q[1]>0?a+q[4]*q[1]:a,0),e0=E();for(const q of L){const a=Math.acos(Math.min(1,q[0]*c[0]+q[1]*c[1]+q[2]*c[2]));if(q[8]&&a>.62)q[8]=2;const w=q[8]?.42+1.30*Math.exp(-a*a/.20):.80;for(let i=3;i<6;i++)q[i]*=w}const r=e0/E();for(const q of L)for(let i=3;i<6;i++)q[i]*=r}
const sst=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const MESA=Object.assign({alb:[.205,.210,.212],col:'#7d8081'},SCN.mesa||{}),E0V=(()=>{const e=[0,0,0];for(const q of ENVD.g)if(q[1]>0)for(let i=0;i<3;i++)e[i]+=q[3+i]*q[1];return e})(); // luz sobre una superficie horizontal despejada
const ENT=(()=>{const t=new THREE.DataTexture(new Uint16Array(32).fill(THREE.DataUtils.toHalfFloat(.3)),4,2,THREE.RGBAFormat,THREE.HalfFloatType);t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.ClampToEdgeWrapping;t.minFilter=THREE.LinearMipMapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t})();
const uEN={tEn:{value:ENT},uBn:{value:V3(...MESA.alb.map((a,i)=>a*E0V[i]/Math.PI))},tBk:{value:null},uFb:{value:dk()?.75:2.15},uLn:{value:new THREE.Vector2()}};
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
void main(){vec3 d=normalize(vD),a,b,c=cb(envU(d),a,b);float A=dot(a,vec3(.33)),B=dot(b,vec3(.33)),t=clamp((dot(c,vec3(.33))-A)/max(B-A,1e-4),0.,1.),k=smoothstep(.6,2.5,B-A);c=mix(c,mix(a,b,smoothstep(.36,.60,t)),k);gl_FragColor=vec4(mix(c,uBn,smoothstep(-.01,.05,-d.y)),1.);
#include <encodings_fragment>
}`});
 const s=new THREE.Scene();s.add(new THREE.Mesh(new THREE.SphereGeometry(5,48,32),m));const pm=new THREE.PMREMGenerator(R3),tm=R3.toneMapping;R3.toneMapping=THREE.NoToneMapping;const t=pm.fromScene(s,0,.1,20).texture;SC.environment=t;if(ENV)ENV.dispose();ENV=t;if(HQ)cubMake(t);R3.toneMapping=tm;pm.dispose()};
// los reflejos, en un cubo cuyos niveles son cada vez más borrosos: la tarjeta lo lee de una vez, sin buscar la cara ni interpolar a mano. El nivel n es el de una superficie de rugosidad 2^((n−7,43)/2)
const EC={value:null};function cubMake(t){const N=256,c=EC.rt||(EC.rt=new THREE.WebGLCubeRenderTarget(N,{type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:true,depthBuffer:false,stencilBuffer:false})),m=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{envMap:{value:t},r:{value:0},X:{value:V3()},Y:{value:V3()},Z:{value:V3()}},vertexShader:'varying vec2 u;void main(){u=position.xy;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'#define ENVMAP_TYPE_CUBE_UV\nuniform sampler2D envMap;uniform float r;uniform vec3 X,Y,Z;varying vec2 u;vec4 envMapTexelToLinear(vec4 c){return vec4(c.rgb*exp2(c.a*255.-128.),1.);}\n#include <cube_uv_reflection_fragment>\nvoid main(){gl_FragColor=vec4(textureCubeUV(envMap,normalize(Z+u.x*X+u.y*Y),r).rgb,1.);}'}),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m),z=new THREE.Scene(),o=R3.getRenderTarget(),K=new THREE.Camera();q.frustumCulled=false;z.add(q);
 const D=[[[0,0,-1],[0,-1,0],[1,0,0]],[[0,0,1],[0,-1,0],[-1,0,0]],[[1,0,0],[0,0,1],[0,1,0]],[[1,0,0],[0,0,-1],[0,-1,0]],[[1,0,0],[0,-1,0],[0,0,1]],[[-1,0,0],[0,-1,0],[0,0,-1]]];
 for(let l=0;l<7;l++){c.texture.generateMipmaps=l===0;m.uniforms.r.value=l?Math.pow(2,(l-7.43)/2):.06;c.viewport.set(0,0,N>>l,N>>l);c.scissor.set(0,0,N>>l,N>>l);for(let f=0;f<6;f++){['X','Y','Z'].forEach((k,i)=>m.uniforms[k].value.set(...D[f][i]));R3.setRenderTarget(c,f,l);if(GLX.checkFramebufferStatus(GLX.FRAMEBUFFER)!==GLX.FRAMEBUFFER_COMPLETE){EC.no=true;R3.setRenderTarget(o);return}R3.render(z,K)}}
 R3.setRenderTarget(o);m.dispose();q.geometry.dispose();EC.value=c.texture}envMake();
const CUBO=HQ&&!EC.no,RADI=CUBO?'uniform samplerCube tEC;vec3 radi(vec3 v,vec3 n,float r){vec3 d=reflect(-v,n);d=inverseTransformDirection(normalize(mix(d,n,r*r)),viewMatrix);return textureLod(tEC,d,clamp(7.43+2.*log2(max(r,.01)),0.,6.)).rgb*envMapIntensity;}vec3 getLightProbeIndirectRadiance(const in vec3 v,const in vec3 n,const in float r,const in int m){return radi(v,n,r);}':'#include <envmap_physical_pars_fragment>\nvec3 radi(vec3 v,vec3 n,float r){return getLightProbeIndirectRadiance(v,n,r,maxMipLevel);}';
// fondo: la fotografía, desenfocada como la vería una cámara enfocada en el montaje (cada punto de luz es un disco)
const FON=(()=>{const V='varying vec3 vD;uniform vec2 uLn;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);p.xy+=uLn*p.w;gl_Position=p.xyww;}',m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,depthTest:false,uniforms:uEN,vertexShader:V,
  fragmentShader:'varying vec3 vD;uniform sampler2D tBk;uniform float uFb;'+SKYG+'vec3 cub(vec2 u){vec2 s=vec2(1024.,512.),p=u*s-.5,f=fract(p),i=p-f,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,o=w2/w;vec2 a=(i-.5)/s,b=(i+.5+o)/s,c=(i+2.5)/s;return max(TXL(tBk,vec2(b.x,b.y),0.).rgb*w.x*w.y+TXL(tBk,vec2(a.x,b.y),0.).rgb*w0.x*w.y+TXL(tBk,vec2(c.x,b.y),0.).rgb*w3.x*w.y+TXL(tBk,vec2(b.x,a.y),0.).rgb*w.x*w0.y+TXL(tBk,vec2(b.x,c.y),0.).rgb*w.x*w3.y,0.)/((w.x+w0.x+w3.x)*w.y+w.x*(w0.y+w3.y));}void main(){gl_FragColor=vec4(cub(envU(normalize(vD)))*uFb,1.);\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}'}),
  q=new THREE.Mesh(new THREE.SphereGeometry(5,32,24),m);q.frustumCulled=false;q.renderOrder=-100;q.userData.noFit=true;q.raycast=()=>{};SC.add(q);return q})();
function fonMake(){const FW=1024,rt=new THREE.WebGLRenderTarget(FW,FW/2,{type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,stencilBuffer:false,generateMipmaps:false});rt.texture.wrapS=THREE.RepeatWrapping;
 const m=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:uEN,vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 vU;'+SKYG+'void main(){float t=(vU.x-.5)*6.2831853,h=vU.y*3.14159265;vec3 d=vec3(sin(h)*sin(t),cos(h),sin(h)*cos(t)),a=normalize(cross(d,vec3(.01,1.,.013))),b=cross(d,a),c=vec3(0.);float W=0.;for(int i=0;i<110;i++){float f=float(i)*2.399963,r=sqrt((float(i)+.5)/110.)*'+(SCN.bok||.012).toFixed(3)+';vec3 L=min(envL(normalize(d+(a*cos(f)+b*sin(f))*r),0.),vec3(14.));c+=L;W+=1.;}gl_FragColor=vec4(c/W,1.);}'}),s=new THREE.Scene(),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);q.frustumCulled=false;s.add(q);const o=R3.getRenderTarget();R3.setRenderTarget(rt);R3.render(s,new THREE.Camera());R3.setRenderTarget(o);uEN.tBk.value=rt.texture}
{const im=new Image();im.onload=()=>{const w=im.width,h=im.height,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0);const p=x.getImageData(0,0,w,h).data,T=new Uint16Array(256),o=new Uint16Array(w*h*4),l=Math.log1p(ENVD.K*ENVD.M),u=THREE.DataUtils.toHalfFloat(1);for(let i=0;i<256;i++)T[i]=THREE.DataUtils.toHalfFloat((Math.exp(i/255*l)-1)/ENVD.K);for(let i=0;i<w*h*4;i+=4){o[i]=T[p[i]];o[i+1]=T[p[i+1]];o[i+2]=T[p[i+2]];o[i+3]=u}ENT.image={data:o,width:w,height:h};ENT.needsUpdate=true;envMake();if(HQ)fonMake();window.__env=true;if(typeof invalidate==='function')invalidate()};im.src=ENVD.img}

// La cámara: enfoca el montaje. uFo: distancia enfocada; uTh: abertura (radio del disco de lo que está muy lejos, en radianes); uPx: ángulo de un píxel; tRf, uRM: el montaje reflejado en el tablero
const uFT={uFo:{value:1.2},uTh:{value:.012},uPx:{value:.0006},tRf:{value:null},uRM:{value:new THREE.Matrix4()},uRk:{value:0}};
// cuántos píxeles mide el desenfoque en este punto, y si está en un canto de la mesa que queda al otro lado de la cámara
const LEJG='uniform float uFo,uTh,uPx;float dsf(vec3 p){float z=length(cameraPosition-p);return uTh*max(0.,abs(z-uFo)-.05*uFo)/(z*uPx);}\n';

/* ================= luz calculada: sombras suaves y oclusión en cada vértice y en las superficies planas ================= */
// Para cada dirección de donde llega luz se dibuja el montaje visto desde ella (mapa de profundidad) y se suma, en cada vértice, la luz de esa dirección si nada la tapa.
// Con más de cien direcciones salen sombras suaves, contactos oscuros y el rebote de la mesa blanca, y no dependen de la cámara: al girar la vista no se recalcula nada.
const VTW=1024,LM={a:null,b:null},uL={tVA:{value:null},tVB:{value:null},tPA:{value:null},tPB:{value:null},tTA:{value:null},tTB:{value:null},uMx:{value:0},uNm:{value:1},uRoom:{value:1}};
let NV=0;const BODIES=[]; // vértices numerados hasta ahora; piezas que reciben y dan sombra
const TBL=SCN.tbl,PLT=SCN.plt||null,YP=SCN.yp||0; // mesa y, si la hay, cara de arriba de un tablero o una caja (a la altura YP), con su propia luz
const BAKE=(()=>{const B={busy:false,live:false,n:0,at:0,k:0,per:COARSE?6:9,want:false,t0:0,done:0};if(!HQ){B.init=B.request=()=>{};B.step=()=>false;B.E0=[8.98,9.01,9.1];return B}
 // direcciones: las del cielo del laboratorio (techo y paredes, y las ventanas, que son la luz principal) y la luz que devuelve la mesa
 const D=(COARSE?ENVD.m:ENVD.g).map(q=>({d:V3(q[0],q[1],q[2]),c:[q[3],q[4],q[5]],o:q[6],t:q[7]})),NA=COARSE?84:104;for(let i=0;i<NA;i++){const y=1-2*(i+.5)/NA,r=Math.sqrt(1-y*y),f=i*2.399963;if(y<0)D.push({d:V3(r*Math.cos(f),y,r*Math.sin(f)),c:uEN.uBn.value.toArray().map(v=>v*4*Math.PI/NA),o:4*Math.PI/NA/Math.PI,t:1.05*Math.sqrt(4/NA)})}
 // orden barajado, para que cada tanda tenga un poco de todo
 D.forEach((q,i)=>q.s=(i*.7548776)%1);D.sort((a,b)=>a.s-b.s);
 let e0=[0,0,0];for(const q of D)if(q.d.y>0)for(let i=0;i<3;i++)e0[i]+=q.c[i]*q.d.y;B.E0=e0;const NL=Math.round(D.length*.45),GL=(()=>{const a=[0,0,0];for(let k=0;k<NL;k++){const q=D[k];if(q.d.y>0)for(let i=0;i<3;i++)a[i]+=q.c[i]*q.d.y}return a.map((v,i)=>e0[i]/v)})(); // luz sobre una superficie horizontal despejada
 const SZ=1024,dt=new THREE.WebGLRenderTarget(SZ,SZ,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,stencilBuffer:false,generateMipmaps:false});dt.depthTexture=new THREE.DepthTexture(SZ,SZ,THREE.UnsignedIntType);dt.depthTexture.minFilter=dt.depthTexture.magFilter=THREE.NearestFilter;
 const LC=new THREE.OrthographicCamera(-1,1,1,-1,.01,4);LC.layers.set(1);const zMat=new THREE.MeshBasicMaterial({colorWrite:false,side:THREE.DoubleSide});
 const hf=(w,h,f)=>new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:f,magFilter:f,depthBuffer:false,stencilBuffer:false,generateMipmaps:false});
 const U={tZ:{value:dt.depthTexture},uM:{value:new THREE.Matrix4()},uD:{value:V3()},uX:{value:V3()},uY:{value:V3()},uC:{value:V3()},uG:{value:V3()},uO:{value:0},uIs:{value:1},uRg:{value:1},uTn:{value:.18},uPh:{value:0}};
 // Cada dirección representa un trocito de cielo: la sombra es nítida junto a lo que la da y se difumina con la distancia (radio = distancia al obstáculo por la abertura de ese trocito).
 const VIS=(nb,np)=>`uniform sampler2D tZ;uniform mat4 uM;uniform vec3 uD,uX,uY,uC,uG;uniform float uO,uIs,uRg,uTn,uPh;
vec2 vd(int i,float n){float a=float(i)*2.39996+uPh;return sqrt((float(i)+.5)/n)*vec2(cos(a),sin(a));}
float vis(vec3 p,vec3 n,float c){vec3 s=(uM*vec4(p+n*.0010,1.)).xyz*.5+.5;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.)return 1.;vec2 g=vec2(dot(uX,n),dot(uY,n))/c;g*=min(1.,2.5/max(length(g),.001));s.z-=.0005/uRg;
 float S=0.,k=0.;for(int i=0;i<${nb};i++){vec2 o=vd(i,${nb}.)*.040;if(i==0)o=vec2(0.);float z=min(s.z+dot(g,o)/uRg,.99998),d=texture2D(tZ,s.xy+o*uIs).r;if(d<z){S+=z-d;k+=1.;}}if(k<.5)return 1.;
 float r=clamp(S/k*uRg*uTn,.0008,.050),A=0.;for(int i=0;i<${np};i++){vec2 o=vd(i,${np}.)*r;A+=step(min(s.z+dot(g,o)/uRg,.99998),texture2D(tZ,s.xy+o*uIs).r);}return A/${np}.;}
vec4 lit(vec3 p,vec3 n){float c=dot(n,uD);if(c<=.001)return vec4(0.);float v=vis(p,n,c);return vec4(mix(uG,uC,v)*c,v*c*uO);}`;
 const add={blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,depthTest:false,depthWrite:false,transparent:true,toneMapped:false};
 B.pMat=new THREE.ShaderMaterial(Object.assign({uniforms:Object.assign({uVT:{value:new THREE.Vector2()}},U),vertexShader:'attribute float vid;uniform vec2 uVT;varying vec4 vC;'+VIS(4,5)+
  'void main(){vec4 w=modelMatrix*vec4(position,1.);vC=lit(w.xyz,normalize(mat3(modelMatrix)*normal));float i=mod(vid,uVT.x),j=floor(vid/uVT.x);gl_Position=vec4((vec2(i,j)+.5)/uVT*2.-1.,0.,1.);gl_PointSize=1.;}',fragmentShader:'varying vec4 vC;void main(){gl_FragColor=vC;}'},add));
 const plane=(R,y)=>{const m=new THREE.ShaderMaterial(Object.assign({uniforms:Object.assign({uR:{value:new THREE.Vector4(R.x0,R.z0,R.x1-R.x0,R.z1-R.z0)},uY0:{value:y}},U),vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'varying vec2 vU;uniform vec4 uR;uniform float uY0;'+VIS(8,9)+'void main(){gl_FragColor=lit(vec3(uR.x+vU.x*uR.z,uY0,uR.y+vU.y*uR.w),vec3(0.,1.,0.));}'},add)),s=new THREE.Scene();const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);q.frustumCulled=false;s.add(q);return s};
 const sP=PLT&&plane(PLT,YP),sT=plane(TBL,0),RS=(R,w)=>[w,Math.max(8,Math.round(w*(R.z1-R.z0)/(R.x1-R.x0)))],C0=new THREE.Camera(),PC=new THREE.Camera();PC.layers.set(2);let T=null;
 B.init=()=>{const h=Math.ceil(NV/VTW);B.pMat.uniforms.uVT.value.set(VTW,h);const mk=()=>({v:hf(VTW,h,THREE.NearestFilter),p:PLT?hf(...RS(PLT,COARSE?640:832),THREE.LinearFilter):hf(4,4,THREE.LinearFilter),t:hf(...RS(TBL,SCN.tres||(PLT?480:COARSE?640:832)),THREE.LinearFilter)});LM.a=mk();LM.b=mk();use();B.request()};
 // la primera vez se va viendo según se calcula: lo sumado hasta ahora, llevado a escala
 const use=()=>{uL.tVA.value=LM.a.v.texture;uL.tVB.value=LM.b.v.texture;uL.tPA.value=LM.a.p.texture;uL.tPB.value=LM.b.p.texture;uL.tTA.value=LM.a.t.texture;uL.tTB.value=LM.b.t.texture};
 const bx=new THREE.Box3(),ctr=V3();
 function begin(){B.busy=true;B.want=false;B.k=0;B.n=B.live&&B.done?NL:D.length;B.g=B.n<D.length?GL:[1,1,1];SC.updateMatrixWorld(true);bx.makeEmpty();for(const b of BODIES)for(const q of b.casters){if(!q.geometry.boundingBox)q.geometry.computeBoundingBox();bx.union(q.geometry.boundingBox.clone().applyMatrix4(q.matrixWorld))}bx.getCenter(ctr);B.R=bx.min.distanceTo(bx.max)/2+.004;const old=R3.getRenderTarget(),cc=R3.getClearColor(new THREE.Color()),ca=R3.getClearAlpha();R3.setClearColor(0,0);for(const k of['v','p','t']){R3.setRenderTarget(LM.b[k]);R3.clear(true,false,false)}R3.setRenderTarget(old);R3.setClearColor(cc,ca)}
 function pass(q){const R=B.R;LC.left=LC.bottom=-R;LC.right=LC.top=R;LC.near=.02;LC.far=2*R+.1;LC.position.copy(ctr).addScaledVector(q.d,R+.05);LC.up.set(Math.abs(q.d.y)>.9?1:0,Math.abs(q.d.y)>.9?0:1,0);LC.lookAt(ctr);LC.updateProjectionMatrix();LC.updateMatrixWorld();
  U.uM.value.multiplyMatrices(LC.projectionMatrix,LC.matrixWorldInverse);U.uD.value.copy(q.d);U.uC.value.set(q.c[0]*B.g[0],q.c[1]*B.g[1],q.c[2]*B.g[2]);const dn=q.d.y<0;U.uG.value.copy(U.uC.value).multiplyScalar(dn?.16:.05);U.uO.value=q.o*D.length/B.n;U.uX.value.setFromMatrixColumn(LC.matrixWorld,0);U.uY.value.setFromMatrixColumn(LC.matrixWorld,1);U.uIs.value=1/(2*R);U.uRg.value=LC.far-LC.near;U.uTn.value=q.t;U.uPh.value=q.s*6.283;
  SC.overrideMaterial=zMat;R3.setRenderTarget(dt);R3.clear();R3.render(SC,LC);SC.overrideMaterial=null;
  R3.setRenderTarget(LM.b.v);R3.render(SC,PC);if(!dn){if(sP){R3.setRenderTarget(LM.b.p);R3.render(sP,C0)}R3.setRenderTarget(LM.b.t);R3.render(sT,C0)}}
 // espera: se aplaza un poco (giros de una palanca, que apenas cambian las sombras) para no repetir el cálculo en cada paso
 let tm=0;B.request=(wait=0)=>{B.want=true;B.at=performance.now()+wait;if(wait){clearTimeout(tm);tm=setTimeout(()=>invalidate(),wait+15)}else if(typeof invalidate==='function')invalidate()};
 // un paso por fotograma: unas cuantas direcciones; al acabar, la luz pasa suavemente de la anterior a la nueva
 B.step=now=>{if(!LM.a)return false;if(uL.uMx.value>0){const t=B.done===1?1:Math.min(1,(now-B.t1)/B.fd);uL.uMx.value=Math.max(.001,t);if(t>=1){const q=LM.a;LM.a=LM.b;LM.b=q;use();uL.uMx.value=0}return true}
  if(!B.busy){if(!B.want||now<B.at)return false;begin()}
  const bg=SC.background,au=R3.autoClear,old=R3.getRenderTarget(),sh=SC.autoUpdate,n=Math.ceil(B.per*(B.done?1:2));SC.background=null;R3.autoClear=false;SC.autoUpdate=false;for(let i=0;i<n&&B.k<B.n;i++)pass(D[B.k++]);R3.setRenderTarget(old);SC.background=bg;R3.autoClear=au;SC.autoUpdate=sh;
  if(!B.done){uL.tVA.value=LM.b.v.texture;uL.tPA.value=LM.b.p.texture;uL.tTA.value=LM.b.t.texture;uL.uNm.value=D.length/B.k}
  if(B.k>=B.n){B.busy=false;B.done++;B.fd=B.n!==B.ln?320:B.live?90:140;B.ln=B.n;if(B.done===1){use();uL.uNm.value=1}B.t1=now;uL.uMx.value=.001;if(B.done===1)B.step(now)}return true};
 B.N=D.length;return B})();

/* ================= materiales ================= */
// Grano, veta y roces: una textura pequeña que se repite, proyectada según las tres caras de cada pieza; R: grano fino, G: manchas suaves, B: rayas, A: veta a lo largo de u.
const NOISE=(()=>{const N=256,r=(s=>()=>(s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)(77),lat=(cx,cy)=>{const g=new Float32Array(cx*cy).map(()=>r()),q=t=>t*t*(3-2*t);return (u,v)=>{const x=u*cx,y=v*cy,i=Math.floor(x),j=Math.floor(y),fx=q(x-i),fy=q(y-j),a=(p,o)=>g[(((j+o)%cy)+cy)%cy*cx+(((i+p)%cx)+cx)%cx];return (a(0,0)*(1-fx)+a(1,0)*fx)*(1-fy)+(a(0,1)*(1-fx)+a(1,1)*fx)*fy}};
 const f1=lat(128,128),f2=lat(56,56),c1=lat(7,7),c2=lat(17,17),v1=lat(3,200),v2=lat(9,90),sc=document.createElement('canvas');sc.width=sc.height=N;const x=sc.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,N,N);x.lineCap='round';
 for(let i=0;i<34;i++){const px=r()*N,py=r()*N,a=r()*6.28,L=20+70*r(),k=(r()-.5)*14,o=.25+.6*r();for(const dx of[-N,0,N])for(const dy of[-N,0,N]){x.strokeStyle='rgba(255,255,255,'+o+')';x.lineWidth=.6+.5*r();x.beginPath();x.moveTo(px+dx,py+dy);x.quadraticCurveTo(px+dx+Math.cos(a)*L/2+k,py+dy+Math.sin(a)*L/2-k,px+dx+Math.cos(a)*L,py+dy+Math.sin(a)*L);x.stroke()}}
 const S=x.getImageData(0,0,N,N).data,by=new Uint8Array(N*N*4);for(let j=0,o=0;j<N;j++)for(let i=0;i<N;i++,o+=4){const u=i/N,v=j/N;by[o]=255*(.62*f1(u,v)+.38*f2(u,v));by[o+1]=255*(.65*c1(u,v)+.35*c2(u,v));by[o+2]=S[o];by[o+3]=255*(.6*v1(u,v)+.4*v2(u,v))}
 const t=new THREE.DataTexture(by,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipMapLinearFilter;t.generateMipmaps=true;t.anisotropy=2;t.needsUpdate=true;return t})();
// Material de una pieza: el estándar, con la luz calculada en vez de focos, los reflejos del plató atenuados donde el hueco no deja ver el plató y los defectos de una superficie real.
// o: grain (relieve del grano), gs (tamaño del grano, m), cloud (brillo desigual), scr (rayas), brush (metal cepillado: 1 veta a lo largo de y; 2, de x o z), plane ('p' placa, 't' mesa), frag (código propio)
// Madera maciza: anillos de crecimiento cortados según la cara, veta y poros a lo largo del eje ax. w: {ax:'x'|'y'|'z', s: escala, k: contraste, o: [dónde queda la médula]}
const WOODG=w=>{const a=w.ax||'x',P=a==='x'?'vOP.xyz':a==='y'?'vOP.yxz':'vOP.zxy',o=w.o||[.031,-.052],s=(w.s||1).toFixed(3),k=(w.k??1).toFixed(3);return '{vec3 p='+P+'*'+s+';vec4 n1=texture2D(tN,vec2(p.x*.9,p.y*2.1+p.z*1.7)+.13),n2=texture2D(tN,vec2(p.x*4.1+.4,p.y*9.+p.z*8.));vec2 q=p.yz-vec2('+o[0].toFixed(4)+','+o[1].toFixed(4)+')+(vec2(n1.g,n2.g)-.5)*.0042+p.x*vec2(.021,-.013);float r=length(q)*'+(w.f||260).toFixed(1)+'+(n1.g-.5)*.9,f=fract(r),g=smoothstep(.0,.72,f)*(1.-smoothstep(.80,1.,f)),px=fwidth(r);g=mix(g,.42,clamp(px*1.3-.25,0.,1.));float po=texture2D(tN,vec2(p.x*7.,(p.y+p.z*.83)*150.)).r,ve=texture2D(tN,vec2(p.x*2.3+.2,(p.y+p.z*.77)*46.)).r;float h=clamp((.0012/max(fwidth(p.y)+fwidth(p.z),1e-6)-.6)/1.4,0.,1.);diffuseColor.rgb*=mix(vec3(1.10,1.09,1.06),vec3(.80,.70,.58),clamp(g*.62*'+k+'+(ve-.5)*.55*'+k+'*(.4+.6*h),0.,1.))*(1.+(n1.g-.5)*.14);float d=smoothstep(.60,.78,po)*h;diffuseColor.rgb*=1.-.26*d*'+k+';roughnessFactor=clamp(roughnessFactor*(.86+.22*g+.30*(n2.g-.5))+.10*d,.2,1.);normal=bumpN(normal,-vViewPosition,-(d*.00005+g*.00002));}'};
const MATS=[],CEN=R3.capabilities.isWebGL2?'centroid ':''; // en los bordes, la luz se toma dentro de la cara
function mat(hex,rough,metal=0,o={}){const p={color:lin(hex),roughness:rough,metalness:metal};for(const k of['map','side','transparent','opacity','depthWrite','clearcoat','clearcoatRoughness','envMapIntensity','polygonOffset','polygonOffsetFactor','polygonOffsetUnits'])if(o[k]!==undefined)p[k]=o[k];
 const m=o.clearcoat?new THREE.MeshPhysicalMaterial(p):new THREE.MeshStandardMaterial(p),pl=o.plane,g=o.grain??0,uni=Object.assign({},uL,{tN:{value:NOISE},tEC:EC},o.uniforms||{}),fin=!(o.transparent||o.nocast),key=JSON.stringify([pl,fin,o.brush||0,o.id||0,o.wear||0,o.wcol||0,HQ,o.uv?1:0]);m.userData.o=o;
 uni.uGr={value:new THREE.Vector4(g,1/(o.gs||.02),o.cloud||0,o.scr||0)};uni.uDs={value:o.dust??.055};m.userData.u=uni;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,uni);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float vid;varying vec3 vOP,vON,vWP;'+(o.uv?'varying vec2 vUU;':'')+CEN+'varying vec4 vIr;uniform sampler2D tVA,tVB;uniform float uMx,uNm;'+(o.vhead||''))
   .replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=position;vON=normal;'+(o.uv?'vUU=uv;':'')+(o.vert||'')+'vWP=(modelMatrix*vec4(transformed,1.)).xyz;'+(HQ&&!pl?'{ivec2 ij=ivec2(int(vid+.5)%'+VTW+',int(vid+.5)/'+VTW+');vIr=texelFetch(tVA,ij,0)*uNm;if(uMx>0.)vIr=mix(vIr,texelFetch(tVB,ij,0),uMx);}':'vIr=vec4('+BAKE.E0.map(v=>(v*.62).toFixed(3)).join(',')+',.8);'));
  const lm=pl==='p'?['tPA','tPB',PLT]:pl==='t'?['tTA','tTB',TBL]:null;
  s.fragmentShader=s.fragmentShader.replace('#include <cube_uv_reflection_fragment>',m=>CUBO?'':m).replace('#include <envmap_physical_pars_fragment>',RADI).replace('#include <common>','#include <common>\nvarying vec3 vOP,vON,vWP;'+(o.uv?'varying vec2 vUU;':'')+CEN+'varying vec4 vIr;uniform sampler2D tN,tPA,tPB,tTA,tTB;uniform float uMx,uNm,uRoom,uDs;uniform vec4 uGr;\n'+
    'vec4 tri(vec3 p,vec3 n){vec3 w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;return texture2D(tN,p.zy)*w.x+texture2D(tN,p.xz)*w.y+texture2D(tN,p.xy)*w.z;}\n'+
    'vec3 bumpG(vec3 N,vec3 P,float hx,float hy){vec3 dx=dFdx(P),dy=dFdy(P),r1=cross(dy,N),r2=cross(N,dx);float d=dot(dx,r1);vec3 g=sign(d)*(hx*r1+hy*r2);g*=min(1.,.45*abs(d)/max(length(g),1e-14));return normalize(abs(d)*N-g);}\n'+ // con las diferencias de altura ya medidas: sin escalones de dos en dos píxeles
    'vec3 bumpN(vec3 N,vec3 P,float h){vec3 dx=dFdx(P),dy=dFdy(P),r1=cross(dy,N),r2=cross(N,dx);float d=dot(dx,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);g*=min(1.,.30*abs(d)/max(length(g),1e-14));return normalize(abs(d)*N-g);}\n'+(o.head||''))
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nvec4 IR=max(vIr,vec4(0.));'+(lm&&HQ?'{vec2 lu=(vWP.xz-vec2('+lm[2].x0.toFixed(4)+','+lm[2].z0.toFixed(4)+'))/vec2('+(lm[2].x1-lm[2].x0).toFixed(4)+','+(lm[2].z1-lm[2].z0).toFixed(4)+');IR=texture2D('+lm[0]+',lu)*uNm;if(uMx>0.)IR=mix(IR,texture2D('+lm[1]+',lu),uMx);}':'')+
    '{vec3 oN=normalize(vON);'+(fin?'vec4 nA=tri(vOP*uGr.y,oN),nB=tri(vOP*uGr.y*.23+.37,oN);'+
     'normal=bumpN(normal,-vViewPosition,(nA.r-.5)*uGr.x);roughnessFactor=clamp(roughnessFactor*(1.+uGr.z*(nB.g-.5)*2.),.03,1.);{float q=nB.b*uGr.w;roughnessFactor=mix(roughnessFactor,min(1.,roughnessFactor*1.9),q);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.35+.006,q);}'+
     (o.wear?'{float cu=length(fwidth(vON))/max(length(fwidth(vOP)),1e-6),wq=texture2D(tN,vOP.xy*9.+vOP.z*7.).r*.6+nB.r*.4,we=smoothstep(170.,420.,cu)*smoothstep('+(.72-.30*o.wear).toFixed(3)+','+(.92-.30*o.wear).toFixed(3)+',wq);diffuseColor.rgb=mix(diffuseColor.rgb,'+(o.wcol?'vec3('+lin(o.wcol).toArray().map(v=>v.toFixed(4)).join(',')+')':'diffuseColor.rgb*1.5+.03')+',we*.75);roughnessFactor=mix(roughnessFactor,.42,we*.5);}':'')+
     '{float wy=inverseTransformDirection(normal,viewMatrix).y,du=smoothstep(.40,.95,wy)*(.36+.55*nB.g*nB.g+.45*nA.r)*uDs;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.33,.31),du);roughnessFactor=mix(roughnessFactor,.88,min(1.,du*2.6));metalnessFactor*=1.-du;}':'')+
     (o.brush?'{vec2 bu='+(o.brush===1?'vec2(vOP.y*3.,atan(vOP.z,vOP.x)*1.2)':'vec2(vOP.x+vOP.z*.13,vOP.y*7.+vOP.z*5.3)*vec2(5.,2.2)')+';float b=texture2D(tN,bu).a;roughnessFactor*=.72+.56*b;metalnessFactor*=1.;diffuseColor.rgb*=.90+.2*b;}':'')+'}'+(o.wood?WOODG(o.wood):'')+(o.frag||''))
   .replace('#include <lights_fragment_maps>','radiance+=radi(geometry.viewDir,geometry.normal,material.specularRoughness);\n'+(o.rad||'')+'{float ao=clamp(IR.a,0.,1.),nv=saturate(dot(geometry.normal,geometry.viewDir));float so=clamp(pow(nv+ao,exp2(-16.*material.specularRoughness-1.))-1.+ao,0.,1.);so=mix(so,ao,.35);iblIrradiance=IR.rgb*uRoom;'+(pl?'':'{vec3 Rv=inverseTransformDirection(reflect(-geometry.viewDir,geometry.normal),viewMatrix);if(Rv.y<-.004&&vWP.y>-.002){vec2 q=(vWP.xz+Rv.xz*(max(vWP.y,.0004)/-Rv.y)-vec2('+TBL.x0.toFixed(4)+','+TBL.z0.toFixed(4)+'))/vec2('+(TBL.x1-TBL.x0).toFixed(4)+','+(TBL.z1-TBL.z0).toFixed(4)+'),e=smoothstep(vec2(0.),vec2(.05),min(q,1.-q));vec3 tb=texture2D(tTA,q).rgb*uNm;if(uMx>0.)tb=mix(tb,texture2D(tTB,q).rgb,uMx);radiance=mix(radiance,tb*vec3('+MESA.alb.map(v=>(v*.3183).toFixed(4)).join(',')+'),e.x*e.y*smoothstep(0.,.08,-Rv.y)*(1.-smoothstep(.12,.42,material.specularRoughness)));}}')+(pl==='t'&&HQ?'{vec4 q=uRM*vec4(vWP,1.);vec2 u=q.xy/q.w;vec4 R=vec4(0.);if(uRk>0.&&!isOrthographic){for(int i=0;i<9;i++){float k=float(i)-4.;R+=textureLod(tRf,u+vec2((mod(float(i),2.)-.5)*.011,k*.0085),2.6+abs(k)*.22)*(.19-abs(k)*.0395);}}so=mix(so,1.,.45);vec3 c=pow(clamp(R.rgb/max(R.a,.001),0.,'+(SCN.rfx??1).toFixed(2)+'),vec3(2.2)),c4=c*c;c4*=c4;c*=1.03+.4*c4/(1.02-c);radiance=mix(radiance,c/so*.86,clamp(R.a,0.,1.));}':'')+'radiance*=so*uRoom;'+
     '}'+(o.after||''));
  if(o.end)s.fragmentShader=s.fragmentShader.replace('#include <tonemapping_fragment>',o.end+'\n#include <tonemapping_fragment>');
  m.userData.sh=s};
 m.extensions={derivatives:true};m.customProgramCacheKey=()=>key;MATS.push(m);return m}

/* ================= piezas: formas con los cantos matados ================= */
function geo(P,N,I,U){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U||new Float32Array(P.length/3*2),2));g.setIndex(I);return g}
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
 strip(n,m,I);return geo(P,N,I,U)}
// Perfil barrido alrededor de un rectángulo de semilados hw y hd con esquinas de radio r (marcos): o es la distancia hacia fuera
function frameSweep(pr,hw,hd,r,f=.0004,cell=.02){const R=prof(pr,f,true,.03,2),W=[],k=5,q=(x,z,a)=>{for(let j=0;j<=k;j++){const t=a+j/k*Math.PI/2;W.push([x+r*Math.cos(t),z+r*Math.sin(t),Math.cos(t),Math.sin(t)])}},side=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/cell);for(let j=1;j<n;j++){const s=j/n;W.push([a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s,a[2],a[3]])}};
 const c=[[hw-r,hd-r,0],[r-hw,hd-r,Math.PI/2],[r-hw,r-hd,Math.PI],[hw-r,r-hd,1.5*Math.PI]];for(let i=0;i<4;i++){q(...c[i]);const a=W[W.length-1],d=c[(i+1)%4],t=d[2];side(a,[d[0]+r*Math.cos(t),d[1]+r*Math.sin(t)])}W.push(W[0]);
 const P=[],N=[],I=[],U=[];W.forEach((w,i)=>{for(const p of R){P.push(w[0]+w[2]*p[0],p[1],w[1]+w[3]*p[0]);N.push(w[2]*p[2],p[3],w[3]*p[2]);U.push(i/W.length,0)}});strip(W.length-1,R.length,I);return geo(P,N,I,U)}
// Caja de cantos redondeados (radio r), con las caras divididas en celdas para que la luz calculada tenga detalle
function rbox(w,h,d,r=.001,cell=.012,sg=Math.max(w,h,d)>.07?2:1){const ax=L=>{const h=L/2,i=h-r,o=[];for(let k=sg;k>0;k--)o.push(-i-r*Math.tan(k/sg*Math.PI/4));const n=Math.max(1,Math.round(2*i/cell));for(let k=0;k<=n;k++)o.push(-i+2*i*k/n);for(let k=1;k<=sg;k++)o.push(i+r*Math.tan(k/sg*Math.PI/4));return o},S=[w,h,d],A=S.map(ax),P=[],N=[],I=[],U=[];
 for(let k=0;k<3;k++)for(const s of[1,-1]){const a=(k+1)%3,b=(k+2)%3,u=A[a],v=A[b],o=P.length/3;for(let i=0;i<u.length;i++)for(let j=0;j<v.length;j++){const p=[0,0,0],q=[0,0,0],n=[0,0,0];p[k]=s*S[k]/2;p[a]=u[i];p[b]=v[j];let l=0;for(let e=0;e<3;e++){q[e]=Math.max(-(S[e]/2-r),Math.min(S[e]/2-r,p[e]));n[e]=p[e]-q[e];l+=n[e]*n[e]}l=Math.sqrt(l)||1;for(let e=0;e<3;e++){n[e]/=l;P.push(q[e]+n[e]*r);N.push(n[e])}U.push(u[i]/S[a]+.5,v[j]/S[b]+.5)}
  const m=v.length;for(let i=0;i<u.length-1;i++)for(let j=0;j<m-1;j++){const x=o+i*m+j,y=x+m;if(s>0)I.push(x,y,x+1,y,y+1,x+1);else I.push(x,x+1,y,y,x+1,y+1)}}return geo(P,N,I,U)}
// normales suaves salvo en los cantos vivos (más de ang grados)
function crease(g,ang=38){g=g.index?g.toNonIndexed():g;const p=g.attributes.position,n=p.count,F=[],H=new Map(),a=V3(),b=V3(),c=V3(),N=new Float32Array(n*3),cs=Math.cos(ang*Math.PI/180);
 for(let i=0;i<n;i+=3){a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,i+1).sub(a);c.fromBufferAttribute(p,i+2).sub(a);const q=b.clone().cross(c),l=q.length();F.push({n:q.multiplyScalar(1/(l||1)),w:l});for(let k=0;k<3;k++){const y=Math.round(p.getX(i+k)*1e5)+','+Math.round(p.getY(i+k)*1e5)+','+Math.round(p.getZ(i+k)*1e5);(H.get(y)||H.set(y,[]).get(y)).push(i+k)}}
 for(const L of H.values())for(const i of L){const f=F[(i/3)|0],s=V3(0,0,0);for(const j of L){const g=F[(j/3)|0];if(g.n.dot(f.n)>cs)s.addScaledVector(g.n,g.w)}s.normalize();N[3*i]=s.x;N[3*i+1]=s.y;N[3*i+2]=s.z}
 g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.clearGroups();const I=[];for(let i=0;i<n;i++)I.push(i);g.setIndex(I);return g}
// chapa recortada: contorno en milímetros, grosor en metros, cantos con bisel b; h: agujeros
function sheet(pts,t,b=.0003,h=[]){const s=new THREE.Shape(pts.map(q=>new THREE.Vector2(mm(q[0]),mm(q[1]))));for(const q of h)s.holes.push(q);return crease(new THREE.ExtrudeGeometry(s,{depth:t-2*b,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:1,curveSegments:16}).translate(0,0,b))}
const MX=(x=0,y=0,z=0,rx=0,ry=0,rz=0,o='YXZ')=>new THREE.Matrix4().compose(V3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,o)),V3(1,1,1));
const KN=(n,d)=>t=>1-d*Math.pow(Math.abs(Math.sin(t*n/2)),.6)*1; // estriado de n dientes
// Cuerpo rígido: junta sus piezas por materiales (un dibujo por material) y numera sus vértices para la luz calculada
class Body{constructor(par,o={}){this.g=new THREE.Group();(par||SC).add(this.g);this.m=new Map();this.o=o;this.M=[]}
 push(m){this.M.push(m);return this}pop(){this.M.pop();return this}
 add(g,mt,m){g=g.clone();if(m)g.applyMatrix4(m);for(let i=this.M.length-1;i>=0;i--)g.applyMatrix4(this.M[i]);(this.m.get(mt)||this.m.set(mt,[]).get(mt)).push(g);return this}
 done(){this.casters=[];const PP=[],PN=[],PV=[];for(const [mt,L] of this.m){let n=0,k=0;for(const g of L){n+=g.attributes.position.count;k+=g.index.count}const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2),V=new Float32Array(n),I=new Uint32Array(k);let o=0,q=0;
   for(const g of L){P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);U.set(g.attributes.uv.array,o*2);const a=g.index.array;for(let i=0;i<a.length;i++)I[q+i]=a[i]+o;o+=g.attributes.position.count;q+=a.length;g.dispose()}
   for(let i=0;i<n;i++)V[i]=NV+i;NV+=n;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setAttribute('vid',new THREE.BufferAttribute(V,1));g.setIndex(new THREE.BufferAttribute(I,1));
   const me=new THREE.Mesh(g,mt);if(!(mt.userData.o&&mt.userData.o.nocast)){me.layers.enable(1);this.casters.push(me)}if(mt.userData.o&&mt.userData.o.order)me.renderOrder=mt.userData.o.order;this.g.add(me);PP.push(P);PN.push(N);PV.push(V)}
  if(HQ){const n=PP.reduce((s,a)=>s+a.length/3,0),J=(A,k)=>{const o=new Float32Array(n*k);let q=0;for(const a of A){o.set(a,q);q+=a.length}return new THREE.BufferAttribute(o,k)},g=new THREE.BufferGeometry();g.setAttribute('position',J(PP,3));g.setAttribute('normal',J(PN,3));g.setAttribute('vid',J(PV,1));const p=new THREE.Points(g,BAKE.pMat);p.layers.set(2);p.frustumCulled=false;p.userData.noFit=true;this.g.add(p)}
  this.m=null;BODIES.push(this);return this}}
