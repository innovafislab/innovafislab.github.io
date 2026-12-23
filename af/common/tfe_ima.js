/* ================= la imagen: siempre acabada y sin tirones ================= */
// Con la vista quieta se guarda la última imagen, ya afinada (la media de 16, cada una movida menos de un píxel). Cuando algo se mueve o cambia una cifra, solo se vuelve a dibujar el trozo de imagen donde está: lo demás no pierde nitidez ni cuesta nada.
// Con la vista en marcha se dibuja todo; si la tarjeta gráfica no llega a 60 imágenes por segundo, mientras gira se calcula con menos puntos y se amplía (las ventanitas de lectura no: se copian tal cual). No hay profundidad de campo ni cambia la resolución de la imagen quieta.
// Para que el motor sepa qué ha cambiado, paso(dt) lo dice con ZN: esf(centro, radio), malla(m) o cifra(m), y devuelve true. Si devuelve true sin decirlo, o si alguien llama a invalidate(), se redibuja la imagen entera. Si devuelve un número n, no hay nada más que ver y se le vuelve a llamar dentro de n milisegundos. sigue() pide otro fotograma sin dar por cambiado nada.
const ZN={L:[],X:[],esf(c,r){this.L.push([c.x,c.y,c.z,r])},cifra(m){this.X.push(m)},
 malla(m,k=.002){const g=m.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const s=g.boundingSphere,c=s.center.clone().applyMatrix4(m.matrixWorld);this.L.push([c.x,c.y,c.z,s.radius*m.matrixWorld.getMaxScaleOnAxis()+k])}};
let pide=false;function sigue(){pide=true;if(!frame&&!document.hidden)frame=requestAnimationFrame(loop)}
// Una pieza con muchas caras puede llevar otra más sencilla para cuando la vista gira y para el reflejo de la mesa: ligeras(cuerpo entero, cuerpo sencillo)
// ATRAS: lo que está en la trasera del mueble (las tomas de corriente), que solo se dibuja si se mira desde detrás
const ATRAS=[],atras=()=>{for(const g of ATRAS)g.visible=CAM.position.z<TBL.z0+.06};
const LIG=[];function ligeras(a,b){for(const q of b.casters){q.layers.disable(0);q.layers.disable(1);q.userData.noFit=true}LIG.push([a.casters,b.casters])}
let LGN=0;const aligera=q=>{LGN+=q?1:-1;const on=LGN>0;for(const [a,b] of LIG){for(const q of a)on?q.layers.disable(0):q.layers.enable(0);for(const q of b)on?q.layers.enable(0):q.layers.disable(0)}};
// El reflejo de los aparatos en el tablero sale pequeño y difuminado: basta el color de cada pieza con la luz que recibe. RFM: ese material, para todas
const RFM=new THREE.ShaderMaterial({uniforms:Object.assign({uC:{value:V3(1,1,1)},uS:{value:V3()}},{tVA:uL.tVA,tVB:uL.tVB,uMx:uL.uMx,uNm:uL.uNm}),vertexShader:'attribute float vid;uniform sampler2D tVA,tVB;uniform float uMx,uNm;uniform vec3 uC,uS;varying vec3 vL;void main(){ivec2 ij=ivec2(int(vid+.5)%'+VTW+',int(vid+.5)/'+VTW+');vec4 q=texelFetch(tVA,ij,0)*uNm;if(uMx>0.)q=mix(q,texelFetch(tVB,ij,0),uMx);vec3 n=normalize(mat3(modelMatrix)*normal);vL=uC*max(q.rgb,vec3(0.))*.31831+uS*(.30+.70*smoothstep(-.6,.9,n.y+n.z*.4-n.x*.3))*clamp(q.a,0.,1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 vL;void main(){gl_FragColor=vec4(vL,1.);\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}'});
// Lo que está a más de RFY metros de la mesa no se dibuja en el reflejo: desde donde se mira, el suyo caería fuera del tablero
const RFY=.15,masBajo=(()=>{const v=V3();return q=>{const g=q.geometry;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox;let y=1e9;for(let i=0;i<8;i++){v.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).applyMatrix4(q.matrixWorld);if(v.y<y)y=v.y}return y}})();
if(HQ&&R3.capabilities.isWebGL2)reflejo=(f=>{let L=null,H=null,EL=null;const pon=()=>{L=true;H=[];EL=[];SC.traverse(q=>{if(!q.isMesh||!(q.layers.mask&1||LIG.some(l=>l[1].includes(q))))return;const m=q.material;if(q.userData.noRf||!m.isMeshStandardMaterial||m.transparent||!q.geometry.attributes.vid){H.push(q);return}EL.push(q);const c=m.color,k=m.metalness,E=BAKE.E0.map(v=>v*.31831),d=V3(c.r,c.g,c.b).multiplyScalar(1-k),e=V3((.04+(c.r-.04)*k)*E[0],(.04+(c.g-.04)*k)*E[1],(.04+(c.b-.04)*k)*E[2]),o=q.onBeforeRender;q.onBeforeRender=function(...a){if(SC.overrideMaterial===RFM){RFM.uniforms.uC.value.copy(d);RFM.uniforms.uS.value.copy(e);RFM.uniformsNeedUpdate=true}else o.apply(this,a)}})};
 return()=>{if(!L)pon();const X=EL.filter(q=>q.visible&&masBajo(q)>RFY),v=H.map(q=>q.visible);for(const q of H)q.visible=false;for(const q of X)q.visible=false;SC.overrideMaterial=RFM;aligera(true);f();aligera(false);SC.overrideMaterial=null;H.forEach((q,i)=>q.visible=v[i]);for(const q of X)q.visible=true}})(reflejo);
// La escena se dibuja en un lugar aparte (MS, con cuatro muestras por punto) y al lienzo solo va la imagen ya hecha; SS, de una muestra, sirve para sumar la imagen afinada.
const IM=(()=>{const gl=GLX,S=new THREE.Scene(),C=new THREE.Camera(),VS='void main(){gl_Position=vec4(position.xy,0.,1.);}',mk=(f,u,o)=>new THREE.ShaderMaterial(Object.assign({depthTest:false,depthWrite:false,toneMapped:false,uniforms:Object.assign({a:{value:null}},u||{}),vertexShader:VS,fragmentShader:'uniform sampler2D a;'+f},o||{})),
 mF=mk('void main(){gl_FragColor=vec4(texelFetch(a,ivec2(gl_FragCoord.xy),0).rgb,1.);}'),
 mV=mk('uniform vec4 z;uniform float c;void main(){vec2 p=gl_FragCoord.xy-z.xy,q=p-z.zw*.5;float r=min(z.z,z.w)*.5;gl_FragColor=vec4(texelFetch(a,ivec2(p),0).rgb,c>.5?clamp(r-length(q),0.,1.):1.);}',{z:{value:new THREE.Vector4()},c:{value:0}},{transparent:true}),
 mA=mk('uniform float k;void main(){gl_FragColor=vec4(pow(texelFetch(a,ivec2(gl_FragCoord.xy),0).rgb,vec3(2.2)),1.)*k;}',{k:{value:0}},{blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,transparent:true}),
 mX=mk('uniform sampler2D b;uniform float k;void main(){ivec2 p=ivec2(gl_FragCoord.xy);gl_FragColor=vec4(mix(texelFetch(b,p,0).rgb,texelFetch(a,p,0).rgb,k),1.);}',{b:{value:null},k:{value:0}}),
 // la media, con los bordes algo realzados para que la suma no los ablande; k: cuánto entra sobre la imagen que había
 mP=mk('uniform sampler2D b;uniform float k;uniform vec4 z;vec3 r(ivec2 p){return pow(max(texelFetch(b,clamp(p,ivec2(z.xy),ivec2(z.zw)),0).rgb,0.),vec3(.454545));}void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec3 c=r(p),n=r(p+ivec2(0,1)),s=r(p-ivec2(0,1)),e=r(p+ivec2(1,0)),w=r(p-ivec2(1,0));c=clamp(c+(c-(n+s+e+w)*.25)*.75,min(c,min(min(n,s),min(e,w))),max(c,max(max(n,s),max(e,w))));gl_FragColor=vec4(mix(texelFetch(a,p,0).rgb,c,k),1.);}',{b:{value:null},k:{value:0},z:{value:new THREE.Vector4()}}),
 // ampliación con curva cúbica: cinco lecturas
 mG=mk('uniform vec2 z,t;void main(){vec2 p=gl_FragCoord.xy*t/z,f0=floor(p-.5)+.5,f=p-f0,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,g=(f0+w2/w)/t,l=(f0-1.)/t,h=(f0+2.)/t;vec3 c=texture2D(a,g).rgb*w.x*w.y+texture2D(a,vec2(l.x,g.y)).rgb*w0.x*w.y+texture2D(a,vec2(h.x,g.y)).rgb*w3.x*w.y+texture2D(a,vec2(g.x,l.y)).rgb*w.x*w0.y+texture2D(a,vec2(g.x,h.y)).rgb*w.x*w3.y;gl_FragColor=vec4(max(c/((w.x+w0.x+w3.x)*w.y+w.x*(w0.y+w3.y)),0.),1.);}',{z:{value:new THREE.Vector2()},t:{value:new THREE.Vector2()}}),
 q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),mF);q.frustumCulled=false;S.add(q);
 const I={W:0,H:0,ok:false,fin:false,k:'',uk:'',U:null,P:[],n:-1,f:0,t0:0,tm:-1e9,esc:1,ms:0,w:false,N:COARSE?12:16,pv:0,win:false,X6:[]},Z=new THREE.Vector2(),VPF=new THREE.Matrix4();let E=null,F=null,T=null,SS=null,R=null,MS=null,RC=null,RD=null,RS=null,CUR=null,ES=1;
 // en(f): a partir de aquí, el motor dibuja en f como si fuera el lienzo (null, el lienzo de verdad)
 const en=f=>{CUR=f;R3.state.bindXRFramebuffer(f);R3.state.bindFramebuffer(36160,null)},
 rt=(w,h,o)=>{const t=new THREE.WebGLRenderTarget(w,h,Object.assign({format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,stencilBuffer:false,generateMipmaps:false},o||{})),a=R3.getRenderTarget();R3.setRenderTarget(t);R3.setRenderTarget(a);t.fb=R3.properties.get(t).__webglFramebuffer;return t},
 // copia un trozo de src en dst, en el mismo sitio o en (X, Y)
 pasa=(src,dst,x,y,w,h,X=x,Y=y)=>{R3.setScissorTest(false);gl.bindFramebuffer(gl.READ_FRAMEBUFFER,src);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,dst);gl.blitFramebuffer(x,y,x+w,y+h,X,Y,X+w,Y+h,gl.COLOR_BUFFER_BIT,gl.NEAREST);gl.bindFramebuffer(gl.FRAMEBUFFER,CUR)},
 quad=m=>{q.material=m;const ac=R3.autoClear;R3.autoClear=false;R3.render(S,C);R3.autoClear=ac},
 vista=(x,y,w,h)=>{const k=1/R3.getPixelRatio(),e=.02*k;R3.setViewport(x*k+e,y*k+e,w*k+e,h*k+e);R3.setScissor(x*k+e,y*k+e,w*k+e,h*k+e)},
 todo=()=>({x:0,y:0,w:I.W,h:I.H}),une=(a,b)=>{const x=Math.min(a.x,b.x),y=Math.min(a.y,b.y);return {x,y,w:Math.max(a.x+a.w,b.x+b.w)-x,h:Math.max(a.y+a.h,b.y+b.h)-y}};
 I.tam=()=>{R3.getDrawingBufferSize(Z);if(I.W===Z.x&&I.H===Z.y)return;I.W=Z.x;I.H=Z.y;const w=I.W,h=I.H;for(const t of[E,F,T,SS,R])if(t)t.dispose();E=null;I.fu=null;F=rt(w,h);T=rt(w,h);SS=rt(w,h);R=HQ?rt(w,h,{type:THREE.HalfFloatType}):null;
  if(!MS){MS=gl.createFramebuffer();RC=gl.createRenderbuffer();RD=gl.createRenderbuffer();RS=gl.createRenderbuffer()}
  gl.bindRenderbuffer(gl.RENDERBUFFER,RS);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);gl.bindFramebuffer(gl.FRAMEBUFFER,SS.fb);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,RS);gl.bindRenderbuffer(gl.RENDERBUFFER,null);gl.bindFramebuffer(gl.FRAMEBUFFER,CUR);
  for(let n=Math.min(4,gl.getParameter(gl.MAX_SAMPLES));;n=n>2?2:0){for(const [b,f] of[[RC,gl.RGBA8],[RD,gl.DEPTH_COMPONENT24]]){gl.bindRenderbuffer(gl.RENDERBUFFER,b);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,n,f,w,h)}gl.bindRenderbuffer(gl.RENDERBUFFER,null);gl.bindFramebuffer(gl.FRAMEBUFFER,MS);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,RC);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,RD);const ok=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;gl.bindFramebuffer(gl.FRAMEBUFFER,CUR);if(ok||!n)break}
  I.ok=false;I.calc()};
 I.clave=()=>az+','+el+','+dist+','+TG.x+','+TG.y+','+TG.z+','+I.W+','+I.H;
 // ---- una vista de la escena (sustituye a la de wet.js): mk, capas de lo opaco; wk, vidrio y líquidos. q: recuadro en px de la página; q.px: trozo de la imagen, en puntos de la tarjeta y desde abajo
 const TV=new Map(),tv=(w,h,p)=>{const k=p+w+'x'+h;let t=TV.get(k);if(!t){if(TV.size>7)for(const [a,b] of TV){b.dispose();TV.delete(a);break}t=rt(w,h);TV.set(k,t)}return t};
 drawView=function(cam,q,mk=1,wk=64,seg=false){I.tam();if(!CUR)en(MS);const ent=cam===CAM&&!q,pr=R3.getPixelRatio(),ch=box.clientHeight;let X=0,Y=0,w=I.W,h=I.H;
  if(ent){if(!seg){enfoca();reflejo()}uFT.uPx.value=2*Math.tan(CAM.fov*Math.PI/360)/(h*ES);if(ES<1){w=Math.round(w*ES);h=Math.round(h*ES)}}else if(q.px){X=q.px.x;Y=q.px.y;w=q.px.w;h=q.px.h}else if(q){X=Math.floor(q.x*pr+.01);Y=Math.floor((ch-q.y-q.h)*pr+.01);w=Math.floor(q.w*pr+.01);h=Math.floor(q.h*pr+.01)}
  vista(X,Y,w,h);cam.updateMatrixWorld();WET.u.uOr.value=cam.isOrthographicCamera?1:0;WET.u.uCm.value.setFromMatrixPosition(cam.matrixWorld);cam.getWorldDirection(WET.u.uVd.value);
  const L0=cam.layers.mask;cam.layers.mask=mk;R3.render(SC,cam);
  // el vidrio y los líquidos ven a través de ellos lo que ya se ha dibujado. IM.X6: otras cosas de la capa 6 que se dibujan encima (lo que enseña el botón naranja)
  const x6=!q||q.px?I.X6.some(o=>o.visible):false;if(WET.n||x6){let B=T;if(WET.n){if(q&&q.px){const m=20,x=Math.max(0,X-m),y=Math.max(0,Y-m);pasa(CUR,T.fb,x,y,Math.min(I.W,X+w+m)-x,Math.min(I.H,Y+h+m)-y)}else if(q){pasa(CUR,T.fb,X,Y,w,h);B=tv(w,h,'v');pasa(T.fb,B.fb,X,Y,w,h,0,0)}else{if(ES<1)B=tv(w,h,'b');pasa(CUR,B.fb,0,0,w,h)}if(q)R3.setScissorTest(true);
   WET.u.tBg.value=B.texture;if(q&&q.px)WET.u.uVP.value.copy(VPF);else WET.u.uVP.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)}
   const bg=SC.background,ac=R3.autoClear;SC.background=null;R3.autoClear=false;cam.layers.mask=wk;R3.render(SC,cam);SC.background=bg;R3.autoClear=ac}
  cam.layers.mask=L0;if(!q)vista(0,0,I.W,I.H)};
 const sale=()=>{en(null);R3.setScissorTest(false);vista(0,0,I.W,I.H)},pinta=()=>{sale();if(I.fu){const u=mX.uniforms,t=cl((performance.now()-I.fu.t)/I.fu.ms,0,1);u.a.value=F.texture;u.b.value=E.texture;u.k.value=t*t*(3-2*t);quad(mX);if(t>=1)I.fu=null;return}mF.uniforms.a.value=F.texture;quad(mF)},corta=(z,f)=>{vista(z.x,z.y,z.w,z.h);R3.setScissorTest(true);f();R3.setScissorTest(false);vista(0,0,I.W,I.H)},
 cam0=()=>{camSet();CAM.updateMatrixWorld();atras();VPF.multiplyMatrices(CAM.projectionMatrix,CAM.matrixWorldInverse);R3.setClearColor(SC.background,1)},
 trozo=(z,jx=0,jy=0)=>{CAM.setViewOffset(I.W,I.H,z.x,I.H-z.y-z.h,z.w,z.h);if(jx||jy){const e=CAM.projectionMatrix.elements;e[8]+=jx*2/z.w;e[9]+=jy*2/z.h}vista(z.x,z.y,z.w,z.h);R3.setScissorTest(true);drawView(CAM,{px:z});R3.setScissorTest(false);CAM.clearViewOffset();CAM.updateProjectionMatrix()};
 // la escena entera, con e veces la resolución, ya en el lienzo
 I.toda=e=>{cam0();en(MS);ES=e;if(e<1)I.fu=null;if(e<1)aligera(true);drawView(CAM,null);if(e<1)aligera(false);ES=1;if(e<1){const w=Math.round(I.W*e),h=Math.round(I.H*e),G=tv(w,h,'g');pasa(MS,G.fb,0,0,w,h);mG.uniforms.a.value=G.texture;mG.uniforms.z.value.set(I.W,I.H);mG.uniforms.t.value.set(w,h);sale();quad(mG)}else{pasa(MS,F.fb,0,0,I.W,I.H);pinta()}};
 // de lo que ha cambiado a trozos de imagen: el rectángulo que lo contiene, y los que están cerca, juntos
 const V=V3(),caja=(x0,x1,y0,y1,m)=>{const a=Math.max(0,Math.floor((x0+1)/2*I.W-m)),b=Math.min(I.W,Math.ceil((x1+1)/2*I.W+m)),c=Math.max(0,Math.floor((y0+1)/2*I.H-m)),d=Math.min(I.H,Math.ceil((y1+1)/2*I.H+m));return b-a>1&&d-c>1?{x:a,y:c,w:b-a,h:d-c}:null},
 zEsf=s=>{const e=CAM.projectionMatrix.elements,r=s[3];V.set(s[0],s[1],s[2]).applyMatrix4(CAM.matrixWorldInverse);const z=-V.z;if(z<r+.03)return todo();const f=(v,k)=>[Math.min((v-r)/(z-r),(v-r)/(z+r))*k,Math.max((v+r)/(z-r),(v+r)/(z+r))*k],a=f(V.x,e[0]),b=f(V.y,e[5]);return caja(a[0],a[1],b[0],b[1],3)},
 zMal=(m,mg=2)=>{const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox;let a=[9,-9,9,-9];for(let i=0;i<8;i++){V.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).applyMatrix4(m.matrixWorld).project(CAM);if(V.z>1)return todo();a=[Math.min(a[0],V.x),Math.max(a[1],V.x),Math.min(a[2],V.y),Math.max(a[3],V.y)]}return caja(...a,mg)},
 junta=L=>{L=L.filter(z=>z);const lim=.14*I.W*I.H;for(;;){let m=lim,a=-1,b=-1;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const u=une(L[i],L[j]),e=u.w*u.h-L[i].w*L[i].h-L[j].w*L[j].h;if(e<m){m=e;a=i;b=j}}if(a<0)return L;L[a]=une(L[a],L[b]);L.splice(b,1)}};
 let ant=[];
 // solo han cambiado cifras: se vuelve a dibujar cada pantalla encima de sí misma (MS conserva lo que hay delante y detrás de ella)
 const cifras=()=>{cam0();const z=[];for(const m of ZN.X){const r=zMal(m,0);if(r){m.layers.enable(9);z.push([m,r])}}if(!z.length)return;en(MS);vista(0,0,I.W,I.H);R3.setScissorTest(false);const ac=R3.autoClear,bg=SC.background,l=CAM.layers.mask;R3.autoClear=false;SC.background=null;CAM.layers.mask=1<<9;R3.render(SC,CAM);CAM.layers.mask=l;SC.background=bg;R3.autoClear=ac;for(const [m,r] of z){m.layers.disable(9);pasa(MS,F.fb,r.x,r.y,r.w,r.h);if(!I.fin&&!I.P.some(q=>q.x===r.x&&q.y===r.y&&q.w===r.w&&q.h===r.h))I.P.push(r)}};
 // solo lo que ha cambiado. Lo grande vuelve a afinarse cuando se para; las cifras, no hace falta
 I.parcial=now=>{if(!ZN.L.length&&!ant.length){cifras();if(I.fin)pinta();return}cam0();const g=ZN.L.map(zEsf).filter(z=>z),x=ZN.X.map(zMal).filter(z=>z),L=junta([...g,...ant,...x]);ant=g;en(MS);for(const z of L){trozo(z);pasa(MS,F.fb,z.x,z.y,z.w,z.h)}pinta();
  // vivo: algo no para nunca de moverse (un motor en marcha). Lo demás se afina igual, y esos trozos se dejan como están
  if(I.vivo&&g.length){if(ZN.ins){I.pv++;ZN.ins=false}if(!I.fin)I.P=junta([...I.P,...L]);return}
  if(g.length){I.pv++;for(const z of g)I.U=I.U?une(I.U,z):z;I.n=-1;I.t0=now;I.fin=false}else if(!I.fin)I.P.push(...L)};
 // ---- una vez quieto todo: se suman imágenes y la media entra poco a poco sobre la que hay
 I.afina=now=>{if(!R||!I.U){I.fin=true;return}cam0();const U=I.U;
  if(I.n<0){I.n=0;I.f=0;I.P=[];const cc=R3.getClearColor(new THREE.Color()),ca=R3.getClearAlpha();R.scissor.set(U.x,U.y,U.w,U.h);R.scissorTest=true;R3.setRenderTarget(R);R3.setClearColor(0,0);R3.clear(true,false,false);R3.setRenderTarget(null);R3.setClearColor(cc,ca)}
  if(I.n<I.N){const a=U.w*U.h/(I.W*I.H),c=navigator.webdriver?1:cl(Math.floor(9/((I.ms||20)*.62*a+2.5)),1,5);for(let j=0;j<c&&I.n<I.N;j++){const i=I.n++;en(SS.fb);trozo(U,(i*.7548777+.5)%1-.5,(i*.5698403+.5)%1-.5);R3.setRenderTarget(R);mA.uniforms.a.value=SS.texture;mA.uniforms.k.value=1/I.N;quad(mA);R3.setRenderTarget(null)}pinta();return}
  I.f=Math.min(1,I.f+(navigator.webdriver?.5:.17));const u=mP.uniforms,mez=()=>{u.a.value=F.texture;u.b.value=R.texture;u.z.value.set(U.x,U.y,U.x+U.w-1,U.y+U.h-1);corta(U,()=>quad(mP));if(I.P.length){mF.uniforms.a.value=F.texture;for(const z of I.P)corta(z,()=>quad(mF))}};u.k.value=I.f;
  if(I.f<1){pinta();mez();return}
  // la imagen acabada pasa a ser la que se conserva
  en(SS.fb);vista(0,0,I.W,I.H);mez();pasa(SS.fb,F.fb,U.x,U.y,U.w,U.h);pinta();I.U=null;I.P=[];I.fin=true};
 I.pinta=pinta;
 // la imagen que se ve ahora se funde en ms milisegundos con lo que se dibuje a continuación: para cambiar una pieza por otra
 I.funde=ms=>{if(!F||!I.ok||WIN||window.__draw===false)return;E=E||rt(I.W,I.H);const c=CUR;pasa(F.fb,E.fb,0,0,I.W,I.H);en(c);I.fu={t:performance.now(),ms}};
 I.guarda=()=>{I.ok=true;I.k=I.clave();I.U=todo();I.P=[];ant=[]};
 // ---- cuánto tarda la tarjeta en dibujar la escena entera, y con qué resolución llegaría a 60 por segundo mientras gira
 I.calc=()=>{if(!I.ms)return;const t=5+Math.max(0,I.ms-5)*(I.W*I.H)/I.mp;I.esc=t<14?1:cl(Math.sqrt(8/(t-5)),.55,1)};
 I.mide=()=>{I.med=true;if(navigator.webdriver&&!window.__mide)return;const b=new Uint8Array(4),f=()=>{const t=performance.now();RF.v=0;I.toda(1);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,b);return performance.now()-t};f();f();I.ms=Math.min(f(),f(),f());I.mp=I.W*I.H;I.calc()};
 // ---- las ventanitas: se dibujan aparte y se pegan; mientras no cambie lo que enseñan, se pegan las que ya estaban. Las de clase cir, redondas
 const cache=f=>(q,...a)=>{const e=q.el;if(q.w<20||q.h<14)return;if(I.win||!e)return f(q,...a);const pr=R3.getPixelRatio(),X=Math.floor(q.x*pr+.01),Y=Math.floor((box.clientHeight-q.y-q.h)*pr+.01),w=Math.floor(q.w*pr+.01),h=Math.floor(q.h*pr+.01),r=e._rz,k=[w,h,r?r.z+','+r.x+','+r.y:''].join();if(X<0||Y<0||X+w>I.W||Y+h>I.H)return;let m=e._im;
  if(!m||m.k!==k||m.v!==I.pv){if(!m||m.w!==w||m.h!==h){if(m)m.t.dispose();m=e._im={t:rt(w,h),w,h}}m.k=k;m.v=I.pv;en(MS);f(q,...a);pasa(MS,T.fb,X,Y,w,h);pasa(T.fb,m.t.fb,X,Y,w,h,0,0);sale()}
  mV.uniforms.a.value=m.t.texture;mV.uniforms.z.value.set(X,Y,w,h);mV.uniforms.c.value=e.classList.contains('cir')?1:0;corta({x:X,y:Y,w,h},()=>quad(mV))};
 drawOrtho=cache(drawOrtho);
 // una ventana de medida que ocupa toda la escena: se dibuja entera
 I.ventana=()=>{I.tam();cam0();en(MS);vista(0,0,I.W,I.H);R3.setClearColor(PAG,1);R3.clear();I.win=true;insDraw();I.win=false;pasa(MS,F.fb,0,0,I.W,I.H);pinta();I.ok=false};
 I.dbg=()=>({F,T,SS,R,MS,en,pasa,trozo,pinta});return I})();
// Lo que el motor común pregunta de AFI sigue valiendo: ok, imagen acabada
AFI.on=HQ;AFI.sinT=true;if('th' in AFI)enfoca=(f=>()=>{f();AFI.th=0})(enfoca);
let PT=0,dorm=0;loop=function(now){frame=0;if(document.hidden)return;const d=now-LT,solo=IM.w&&!dirty&&!pide;IM.w=pide=false;ZN.L.length=ZN.X.length=0;let an=false;
 if(!solo&&!window.__frz){const dt=RUN?cl((now-PT)/1000,0,1):0;PT=now;an=paso(dt,now);RUN=an!==false}const zo=ZN.L.length+ZN.X.length>0;if(an===true&&!zo)dirty=true;
 if(fly){const u=ease(Math.min(1,(now-fly.t0)/fly.dur));az=fly.a.az+(((fly.b.az-fly.a.az)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI)*u;el=fly.a.el+(fly.b.el-fly.a.el)*u;dist=fly.a.dist+(fly.b.dist-fly.a.dist)*u;TG.copy(fly.a.tg).lerp(fly.b.tg,u);if(u>=1)fly=null}
 const hk=HL.k,hl=HL.step(now);if(hl)for(const e of HL.L.get(hk)||[])ZN.malla(e,.006);
 // la luz: mientras se recalcula no se redibuja nada; al acabar, la nueva entra poco a poco
 const lit=BAKE.step(now);if(lit&&d<400)BAKE.per=d>38?Math.max(3,BAKE.per*.75):d<21?Math.min(36,BAKE.per*1.2):BAKE.per;if(lit&&(!BAKE.done||uL.uMx.value>0||!BAKE.busy))dirty=true;
 LT=now;const D=window.__draw!==false;
 if(WIN){if(dirty){dirty=false;if(D){IM.pv++;IM.ventana()}}IM.fin=true}
 else if(!D){if(dirty||zo)IM.ok=IM.fin=false;dirty=false}
 else{IM.tam();const k=IM.clave(),mv=k!==IM.uk;IM.uk=k;if(mv)IM.tm=now;const z=ZN.L.length+ZN.X.length>0;
  if(dirty||mv||z&&(!IM.ok||k!==IM.k)){const qu=!mv&&!fly;if(!mv||an===true||hl)IM.pv++;dirty=false;IM.toda(qu?1:IM.esc);IM.ok=false;if(qu)IM.guarda();IM.n=-1;IM.t0=now;IM.fin=false;insDraw();if(BAKE.done&&!IM.med){IM.mide();invalidate()}}
  else{const x=z&&!ZN.L.length;let nu=z;if(z)IM.parcial(now);if((!z||x||IM.vivo)&&!IM.fin&&an!==true&&!lit&&!hl&&!fly){const e=now-IM.tm;
   if(!IM.ok||IM.k!==k){if(e>(mode?160:70)){IM.toda(1);IM.guarda();IM.pv++;IM.t0=now;nu=true}}
   else if(now-IM.t0>170&&(!mode||e>400)){IM.afina(now);nu=true}else if(x)IM.pinta()}else if(x&&!IM.fin)IM.pinta();if(IM.fu&&!nu){IM.pinta();nu=true}if(nu)insDraw()}}
 AFI.ok=IM.fin&&!WIN;if(!IM.fin&&!WIN&&D&&!frame){IM.w=true;frame=requestAnimationFrame(loop)}
 clearTimeout(dorm);if(typeof an==='number'&&an>1&&!hl)dorm=setTimeout(sigue,an);else if(an||hl)sigue();if((lit||BAKE.want&&!BAKE.busy&&HQ||fly||IM.fu)&&!frame)frame=requestAnimationFrame(loop)};
