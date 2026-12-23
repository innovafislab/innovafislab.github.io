
/* ================= la cámara: reflejo en el tablero, nitidez y grano ================= */
// El tablero laminado refleja un poco el montaje: se dibuja pequeño, visto desde debajo de la mesa, y el material de la mesa lo toma ya difuminado; en movimiento, en uno de cada dos fotogramas (RF.v=0 obliga a rehacerlo)
const RF={rt:null,n:0,v:0,t:0,c:new THREE.PerspectiveCamera(),b:new THREE.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),hide:[BANCO,FON]};
function reflejo(){if(!HQ||CAM.position.y<.01){uFT.uRk.value=0;RF.v=0;return}const ya=performance.now();if(RF.v&&++RF.n%2&&ya-RF.t<90)return;RF.t=ya;RF.n=0;const w=Math.max(64,Math.round(box.clientWidth*(COARSE?.5:.36))),h=Math.max(64,Math.round(box.clientHeight*(COARSE?.5:.36)));
 if(!RF.rt||RF.rt.width!==w||RF.rt.height!==h){if(RF.rt)RF.rt.dispose();RF.rt=new THREE.WebGLRenderTarget(w,h,{format:THREE.RGBAFormat,minFilter:THREE.LinearMipMapLinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:true,encoding:THREE.sRGBEncoding,stencilBuffer:false});uFT.tRf.value=null}
 const c=RF.c,p=CAM.position,d=CAM.getWorldDirection(V3()),u=V3(0,1,0).applyQuaternion(CAM.quaternion);c.position.set(p.x,-p.y,p.z);c.up.set(u.x,-u.y,u.z);c.lookAt(p.x+d.x,-(p.y+d.y),p.z+d.z);c.updateMatrixWorld();c.projectionMatrix.copy(CAM.projectionMatrix);
 // solo lo que está por encima del tablero: el plano cercano de la cámara es la propia mesa
 const pl=new THREE.Plane(V3(0,1,0),-.0004).applyMatrix4(c.matrixWorldInverse),e=c.projectionMatrix.elements,q=new THREE.Vector4((Math.sign(pl.normal.x)+e[8])/e[0],(Math.sign(pl.normal.y)+e[9])/e[5],-1,(1+e[10])/e[14]),k=new THREE.Vector4(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant);k.multiplyScalar(2/k.dot(q));e[2]=k.x;e[6]=k.y;e[10]=k.z+1;e[14]=k.w;
 uFT.uRM.value.multiplyMatrices(RF.b,c.projectionMatrix).multiply(c.matrixWorldInverse);
 const vs=RF.hide.map(o=>{const v=o.visible;o.visible=false;return v}),bg=SC.background,cc=R3.getClearColor(new THREE.Color()),ca=R3.getClearAlpha(),old=R3.getRenderTarget();SC.background=null;R3.setClearColor(0,0);LODV.a=2*Math.tan(CAM.fov*Math.PI/360)/h;LODV.k=2.4;R3.setRenderTarget(RF.rt);R3.clear();c.layers.mask=1;const ac=R3.autoClear;R3.autoClear=false;R3.render(SC,c);R3.autoClear=ac;R3.setRenderTarget(old);R3.setClearColor(cc,ca);SC.background=bg;RF.hide.forEach((o,i)=>o.visible=vs[i]);uFT.tRf.value=RF.rt.texture;uFT.uRk.value=1;RF.v=1}
// distancia de lo que se mira: a mitad de lo que se ve del montaje. Solo sirve para desdibujar un poco los cantos lejanos de la mesa; los aparatos se ven siempre nítidos, estén a la distancia que estén
function enfoca(){const d0=CAM.getWorldDirection(V3());let a=1e9,b=0,n=0;const v=V3(),P=DESK.pts||[],mira=st=>{for(let i=0;i<P.length;i+=st){v.copy(P[i]).project(CAM);if(Math.abs(v.x)<1&&Math.abs(v.y)<1&&v.z<1){const z=v.copy(P[i]).sub(CAM.position).dot(d0);if(z>.03){a=Math.min(a,z);b=Math.max(b,z);n++}}}},st=Math.max(1,Math.floor(P.length/500));mira(st);if(n<8&&st>1)mira(1);
 if(b>0)uFT.uFo.value=2*a*b/(a+b);else{const q=typeof SCN.piv==='function'?SCN.piv():SCN.piv||[0,0,0,.2];uFT.uFo.value=cl(V3(q[0],cl(TG.y,q[2],q[3]),q[1]).sub(CAM.position).dot(d0),.06,4)}}
// Con todo quieto, la imagen se afina: se promedian varias, cada una movida menos de medio píxel. Desaparecen los dientes de los bordes y los detalles finos quedan más definidos que en la primera
const AFI=(()=>{const A={k:-1,n:COARSE?10:16,t:0,f:0,on:HQ};if(!HQ){A.pega=()=>{};A.reset=A.step=()=>false;A.vista=()=>drawView(CAM,null);return A}
 // al promediar se suavizan un poco los bordes; esto lo compensa, sin salirse de los tonos de alrededor (no deja halos)
 const NIT=t=>'vec2 e=1./vec2(textureSize('+t+',0));vec3 c=G(u),n=G(u+vec2(0.,e.y)),s=G(u-vec2(0.,e.y)),o=G(u+vec2(e.x,0.)),w=G(u-vec2(e.x,0.));c=clamp(c+.85*(c-(n+s+o+w)*.25),min(c,min(min(n,s),min(o,w))),max(c,max(max(n,s),max(o,w))));';
 const S=new THREE.Scene(),C=new THREE.Camera(),mk=(f,o,h='')=>new THREE.ShaderMaterial(Object.assign({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{a:{value:null},b:{value:null},k:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D a,b;uniform float k;varying vec2 u;'+h+'void main(){'+f+'}'},o||{})),
  mA=mk('gl_FragColor=vec4(pow(texture2D(a,u).rgb,vec3(2.2)),1.)*k;',{blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,transparent:true}),mP=mk(NIT('b')+'gl_FragColor=vec4(mix(texture2D(a,u).rgb,c,k),1.);',{},'vec3 G(vec2 p){return pow(max(texture2D(b,p).rgb,0.),vec3(.454545));}'),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),mA);q.frustumCulled=false;S.add(q);
 let W=0,H=0,B=null,R=null;const Z=new THREE.Vector2(),P0=new THREE.Matrix4();
 const quad=m=>{q.material=m;const ac=R3.autoClear;R3.autoClear=false;R3.render(S,C);R3.autoClear=ac},en=(rt,m)=>{R3.setRenderTarget(rt);quad(m);R3.setRenderTarget(null)};
 A.reset=now=>{A.k=0;A.f=0;A.t=now};
 A.pres=k=>{mP.uniforms.a.value=B.texture;mP.uniforms.b.value=R.texture;mP.uniforms.k.value=k;quad(mP)};
 const rt=t=>new THREE.WebGLRenderTarget(W,H,{type:t||THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,stencilBuffer:false,generateMipmaps:false}),mide=()=>{R3.getDrawingBufferSize(Z);if(!R||W!==Z.x||H!==Z.y){W=Z.x;H=Z.y;for(const x of[B,R])if(x)x.dispose();B=rt(THREE.UnsignedByteType);R=rt()}};
 const mG=mk('gl_FragColor=vec4(texture2D(a,u).rgb,1.);');
 // lleva al lienzo un recuadro {t: imagen, x, y, w, h}
 A.pega=r=>{mG.uniforms.a.value=r.t;R3.setViewport(r.x,r.y,r.w,r.h);quad(mG);R3.setViewport(0,0,box.clientWidth,box.clientHeight)};
 // toda la escena, siempre con toda la resolución
 A.vista=()=>{mG.uniforms.a.value=drawView(CAM,null);quad(mG)};
 // con todo quieto, un paso por fotograma; en el lienzo no cambia nada hasta que están todas las imágenes sumadas. Devuelve true mientras quede algo por hacer
 A.step=now=>{if(!A.on||A.k<0)return false;if(now-A.t<170)return true;mide();
  if(A.k>=A.n){A.f=Math.min(1,A.f+.16);A.pres(A.f);insDraw();if(A.f>=1){A.k=-1;A.ok=true;return false}return true}
  camSet();CAM.updateMatrixWorld();if(A.k===0){RF.v=0;mG.uniforms.a.value=drawView(CAM,null);en(B,mG);quad(mG);insDraw();const cc=R3.getClearColor(new THREE.Color()),ca=R3.getClearAlpha();R3.setRenderTarget(R);R3.setClearColor(0,0);R3.clear(true,false,false);R3.setRenderTarget(null);R3.setClearColor(cc,ca)}
  // desplazamiento dentro del píxel
  const i=A.k++,e=CAM.projectionMatrix.elements;P0.copy(CAM.projectionMatrix);e[8]+=((i*.7548777+.5)%1-.5)*1.7/W;e[9]+=((i*.5698403+.5)%1-.5)*1.7/H;
  mA.uniforms.a.value=drawView(CAM,null,1,64,true);CAM.projectionMatrix.copy(P0);mA.uniforms.k.value=1/A.n;en(R,mA);return true};
 return A})();
// grano muy fino y esquinas algo más oscuras, como en cualquier fotografía; no tocan los recuadros ni los botones
{const n=128,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),d=x.createImageData(n,n);for(let i=0;i<n*n;i++){const v=(rnd()+rnd()+rnd()-1.5)/1.5;d.data[4*i]=d.data[4*i+1]=d.data[4*i+2]=v>0?255:0;d.data[4*i+3]=Math.abs(v)*9}x.putImageData(d,0,0);const e=document.createElement('div');e.className='foto';e.style.backgroundImage='url('+c.toDataURL()+'),radial-gradient(ellipse 78% 82% at 50% 48%,rgba(8,10,14,0) 52%,rgba(8,10,14,.04) 80%,rgba(8,10,14,.14) 100%)';cv.after(e)}
