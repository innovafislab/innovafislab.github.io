/* ================= la imagen: siempre acabada y sin tirones ================= */
// Con la vista quieta se guarda la última imagen, ya afinada (la media de 16, cada una movida menos de un píxel). Cuando algo se mueve o cambia una cifra, solo se vuelve a dibujar el trozo de imagen donde está: lo demás no pierde nitidez ni cuesta nada.
// Con la vista en marcha se dibuja todo; si la tarjeta gráfica no llega a 60 imágenes por segundo, mientras gira se calcula con menos puntos y se amplía (las ventanitas de lectura no: se copian tal cual). No hay profundidad de campo ni cambia la resolución de la imagen quieta.
// Para que el motor sepa qué ha cambiado, paso(dt) lo dice con ZN: esf(centro, radio), malla(m) o cifra(m), y devuelve true. Si devuelve true sin decirlo, o si alguien llama a invalidate(), se redibuja la imagen entera. Si devuelve un número n, no hay nada más que ver y se le vuelve a llamar dentro de n milisegundos. sigue() pide otro fotograma sin dar por cambiado nada.
const ZN={L:[],X:[],esf(c,r){this.L.push([c.x,c.y,c.z,r])},cifra(m){this.X.push(m)},
 malla(m,k=.002){const g=m.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const s=g.boundingSphere,c=s.center.clone().applyMatrix4(m.matrixWorld);this.L.push([c.x,c.y,c.z,s.radius*m.matrixWorld.getMaxScaleOnAxis()+k])}};
let pide=false;function sigue(){pide=true;if(!frame&&!document.hidden)frame=requestAnimationFrame(loop)}
const IM=(()=>{const S=new THREE.Scene(),C=new THREE.Camera(),VS='void main(){gl_Position=vec4(position.xy,0.,1.);}',mk=(f,u,o)=>new THREE.ShaderMaterial(Object.assign({depthTest:false,depthWrite:false,toneMapped:false,uniforms:Object.assign({a:{value:null}},u||{}),vertexShader:VS,fragmentShader:'uniform sampler2D a;'+f},o||{})),
 mF=mk('void main(){gl_FragColor=vec4(texelFetch(a,ivec2(gl_FragCoord.xy),0).rgb,1.);}'),
 mV=mk('uniform vec4 z;uniform float c;void main(){vec2 p=gl_FragCoord.xy-z.xy,q=p/z.zw*2.-1.;if(c>.5&&dot(q,q)>.990)discard;gl_FragColor=vec4(texelFetch(a,ivec2(p),0).rgb,1.);}',{z:{value:new THREE.Vector4()},c:{value:0}}),
 mA=mk('uniform float k;void main(){gl_FragColor=vec4(pow(texelFetch(a,ivec2(gl_FragCoord.xy),0).rgb,vec3(2.2)),1.)*k;}',{k:{value:0}},{blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,transparent:true}),
 // la media, con los bordes algo realzados para que la suma no los ablande; k: cuánto entra sobre la imagen que había
 mP=mk('uniform sampler2D b;uniform float k;uniform vec4 z;vec3 r(ivec2 p){return pow(max(texelFetch(b,clamp(p,ivec2(z.xy),ivec2(z.zw)),0).rgb,0.),vec3(.454545));}void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec3 c=r(p),n=r(p+ivec2(0,1)),s=r(p-ivec2(0,1)),e=r(p+ivec2(1,0)),w=r(p-ivec2(1,0));c=clamp(c+(c-(n+s+e+w)*.25)*.75,min(c,min(min(n,s),min(e,w))),max(c,max(max(n,s),max(e,w))));gl_FragColor=vec4(mix(texelFetch(a,p,0).rgb,c,k),1.);}',{b:{value:null},k:{value:0},z:{value:new THREE.Vector4()}}),
 // ampliación con curva cúbica: cinco lecturas
 mG=mk('uniform vec2 z,t;void main(){vec2 p=gl_FragCoord.xy*t/z,f0=floor(p-.5)+.5,f=p-f0,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,g=(f0+w2/w)/t,l=(f0-1.)/t,h=(f0+2.)/t;vec3 c=texture2D(a,g).rgb*w.x*w.y+texture2D(a,vec2(l.x,g.y)).rgb*w0.x*w.y+texture2D(a,vec2(h.x,g.y)).rgb*w3.x*w.y+texture2D(a,vec2(g.x,l.y)).rgb*w.x*w0.y+texture2D(a,vec2(g.x,h.y)).rgb*w.x*w3.y;gl_FragColor=vec4(max(c/((w.x+w0.x+w3.x)*w.y+w.x*(w0.y+w3.y)),0.),1.);}',{z:{value:new THREE.Vector2()},t:{value:new THREE.Vector2()}}),
 q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),mF);q.frustumCulled=false;S.add(q);
 const I={W:0,H:0,F:null,T:null,R:null,ok:false,fin:false,k:'',uk:'',U:null,P:[],n:-1,f:0,t0:0,tm:-1e9,esc:1,ms:0,w:false,N:COARSE?10:16,pv:0},Z=new THREE.Vector2(),VPF=new THREE.Matrix4(),
 tex=(w,h,l)=>{const t=new THREE.DataTexture(null,w,h,THREE.RGBFormat);t.minFilter=t.magFilter=l?THREE.LinearFilter:THREE.NearestFilter;t.generateMipmaps=false;t.needsUpdate=true;R3.initTexture(t);return t},
 // copia a t, desde el punto (x, y) de la imagen, el trozo w × h; lo deja en (X, Y)
 copia=(t,x,y,w,h,X=x,Y=y)=>{R3.state.activeTexture(GLX.TEXTURE0);R3.state.bindTexture(GLX.TEXTURE_2D,R3.properties.get(t).__webglTexture);GLX.copyTexSubImage2D(GLX.TEXTURE_2D,0,X,Y,x,y,w,h)},
 quad=m=>{q.material=m;const ac=R3.autoClear;R3.autoClear=false;R3.render(S,C);R3.autoClear=ac},
 vista=(x,y,w,h)=>{const k=1/R3.getPixelRatio(),e=.02*k;R3.setViewport(x*k+e,y*k+e,w*k+e,h*k+e);R3.setScissor(x*k+e,y*k+e,w*k+e,h*k+e)},
 todo=()=>({x:0,y:0,w:I.W,h:I.H}),une=(a,b)=>{const x=Math.min(a.x,b.x),y=Math.min(a.y,b.y);return {x,y,w:Math.max(a.x+a.w,b.x+b.w)-x,h:Math.max(a.y+a.h,b.y+b.h)-y}};
 I.tam=()=>{R3.getDrawingBufferSize(Z);if(I.W===Z.x&&I.H===Z.y)return;I.W=Z.x;I.H=Z.y;for(const t of[I.F,I.T,I.R])if(t)t.dispose();I.F=tex(I.W,I.H);I.T=tex(I.W,I.H);I.R=HQ?new THREE.WebGLRenderTarget(I.W,I.H,{type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:false,stencilBuffer:false,generateMipmaps:false}):null;I.ok=false;I.calc()};
 I.clave=()=>az+','+el+','+dist+','+TG.x+','+TG.y+','+TG.z+','+I.W+','+I.H;
 // ---- una vista de la escena (sustituye a la de wet.js): mk, capas de lo opaco; wk, vidrio y líquidos. q: recuadro en px de la página; q.px: trozo de la imagen, en puntos de la tarjeta y desde abajo
 const TV=new Map();let ES=1;
 drawView=function(cam,q,mk=1,wk=64,seg=false){const ent=cam===CAM&&!q,pr=R3.getPixelRatio(),ch=box.clientHeight;R3.getDrawingBufferSize(Z);let X=0,Y=0,w=Z.x,h=Z.y;
  if(ent){if(!seg){enfoca();reflejo()}uFT.uPx.value=2*Math.tan(CAM.fov*Math.PI/360)/(h*ES);if(ES<1){w=Math.round(w*ES);h=Math.round(h*ES)}}else if(q.px){X=q.px.x;Y=q.px.y;w=q.px.w;h=q.px.h}else if(q){X=Math.floor(q.x*pr);Y=Math.floor((ch-q.y-q.h)*pr);w=Math.floor(q.w*pr);h=Math.floor(q.h*pr)}
  vista(X,Y,w,h);cam.updateMatrixWorld();WET.u.uOr.value=cam.isOrthographicCamera?1:0;WET.u.uCm.value.setFromMatrixPosition(cam.matrixWorld);cam.getWorldDirection(WET.u.uVd.value);
  const L0=cam.layers.mask;cam.layers.mask=mk;R3.render(SC,cam);
  if(WET.n){const pz=q&&q.px,k=pz?'t':w+'x'+h;let T=pz?I.T:TV.get(k);if(!T){if(TV.size>6)for(const [a,b] of TV){b.dispose();TV.delete(a);break}T=tex(w,h,true);TV.set(k,T)}
   if(pz){const m=20,x=Math.max(0,X-m),y=Math.max(0,Y-m);copia(T,x,y,Math.min(Z.x,X+w+m)-x,Math.min(Z.y,Y+h+m)-y)}else copia(T,X,Y,w,h,0,0);WET.u.tBg.value=T;if(pz)WET.u.uVP.value.copy(VPF);else WET.u.uVP.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
   const bg=SC.background,ac=R3.autoClear;SC.background=null;R3.autoClear=false;cam.layers.mask=wk;R3.render(SC,cam);SC.background=bg;R3.autoClear=ac}
  cam.layers.mask=L0;if(!q)vista(0,0,Z.x,Z.y)};
 // la escena entera, con e veces la resolución
 I.toda=e=>{camSet();CAM.updateMatrixWorld();R3.setClearColor(SC.background,1);ES=e;drawView(CAM,null);ES=1;if(e<1){const w=Math.round(I.W*e),h=Math.round(I.H*e),k='g'+w+'x'+h;let T=TV.get(k);if(!T){T=tex(w,h,true);TV.set(k,T)}copia(T,0,0,w,h);mG.uniforms.a.value=T;mG.uniforms.z.value.set(I.W,I.H);mG.uniforms.t.value.set(w,h);vista(0,0,I.W,I.H);quad(mG)}};
 const pinta=()=>{mF.uniforms.a.value=I.F;vista(0,0,I.W,I.H);quad(mF)},corta=(z,f)=>{vista(z.x,z.y,z.w,z.h);R3.setScissorTest(true);f();R3.setScissorTest(false);vista(0,0,I.W,I.H)},
 cam0=()=>{camSet();CAM.updateMatrixWorld();VPF.multiplyMatrices(CAM.projectionMatrix,CAM.matrixWorldInverse);R3.setClearColor(SC.background,1)},
 trozo=(z,jx=0,jy=0)=>{CAM.setViewOffset(I.W,I.H,z.x,I.H-z.y-z.h,z.w,z.h);if(jx||jy){const e=CAM.projectionMatrix.elements;e[8]+=jx*2/z.w;e[9]+=jy*2/z.h}R3.setScissorTest(true);drawView(CAM,{px:z});R3.setScissorTest(false);CAM.clearViewOffset();CAM.updateProjectionMatrix();vista(0,0,I.W,I.H)};
 // de lo que ha cambiado a trozos de imagen: el rectángulo que lo contiene, y los que están cerca, juntos
 const V=V3(),caja=(x0,x1,y0,y1,m)=>{const a=Math.max(0,Math.floor((x0+1)/2*I.W-m)),b=Math.min(I.W,Math.ceil((x1+1)/2*I.W+m)),c=Math.max(0,Math.floor((y0+1)/2*I.H-m)),d=Math.min(I.H,Math.ceil((y1+1)/2*I.H+m));return b-a>1&&d-c>1?{x:a,y:c,w:b-a,h:d-c}:null},
 zEsf=s=>{const e=CAM.projectionMatrix.elements,r=s[3];V.set(s[0],s[1],s[2]).applyMatrix4(CAM.matrixWorldInverse);const z=-V.z;if(z<r+.03)return todo();const f=(v,k)=>[Math.min((v-r)/(z-r),(v-r)/(z+r))*k,Math.max((v+r)/(z-r),(v+r)/(z+r))*k],a=f(V.x,e[0]),b=f(V.y,e[5]);return caja(a[0],a[1],b[0],b[1],3)},
 zMal=m=>{const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox;let a=[9,-9,9,-9];for(let i=0;i<8;i++){V.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).applyMatrix4(m.matrixWorld).project(CAM);if(V.z>1)return todo();a=[Math.min(a[0],V.x),Math.max(a[1],V.x),Math.min(a[2],V.y),Math.max(a[3],V.y)]}return caja(...a,2)},
 junta=L=>{L=L.filter(z=>z);const lim=.16*I.W*I.H;for(;;){let m=lim,a=-1,b=-1;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const u=une(L[i],L[j]),e=u.w*u.h-L[i].w*L[i].h-L[j].w*L[j].h;if(e<m){m=e;a=i;b=j}}if(a<0)return L;L[a]=une(L[a],L[b]);L.splice(b,1)}};
 let ant=[];
 // solo lo que ha cambiado. Lo grande vuelve a afinarse cuando se para; las cifras, no hace falta
 I.parcial=now=>{cam0();const g=ZN.L.map(zEsf).filter(z=>z),x=ZN.X.map(zMal).filter(z=>z),L=junta([...g,...ant,...x]);ant=g;pinta();for(const z of L){trozo(z);copia(I.F,z.x,z.y,z.w,z.h)}
  if(g.length){I.pv++;for(const z of g)I.U=I.U?une(I.U,z):z;I.n=-1;I.t0=now;I.fin=false}else if(!I.fin)I.P.push(...L)};
 // ---- una vez quieto todo: se suman imágenes y la media entra poco a poco sobre la que hay. Devuelve true cuando acaba
 I.afina=now=>{if(!I.R||!I.U){I.fin=true;return}cam0();const U=I.U,o=null;
  if(I.n<0){I.n=0;I.f=0;I.P=[];const cc=R3.getClearColor(new THREE.Color()),ca=R3.getClearAlpha();I.R.scissor.set(U.x,U.y,U.w,U.h);I.R.scissorTest=true;R3.setRenderTarget(I.R);R3.setClearColor(0,0);R3.clear(true,false,false);R3.setRenderTarget(o);R3.setClearColor(cc,ca)}
  if(I.n<I.N){const a=U.w*U.h/(I.W*I.H),c=navigator.webdriver?1:cl(Math.floor(9/((I.ms||20)*a+3)),1,4);for(let j=0;j<c&&I.n<I.N;j++){const i=I.n++;trozo(U,(i*.7548777+.5)%1-.5,(i*.5698403+.5)%1-.5);copia(I.T,U.x,U.y,U.w,U.h);R3.setRenderTarget(I.R);mA.uniforms.a.value=I.T;mA.uniforms.k.value=1/I.N;quad(mA);R3.setRenderTarget(o)}pinta();return}
  I.f=Math.min(1,I.f+(navigator.webdriver?.5:.17));pinta();const u=mP.uniforms;u.a.value=I.F;u.b.value=I.R.texture;u.k.value=I.f;u.z.value.set(U.x,U.y,U.x+U.w-1,U.y+U.h-1);corta(U,()=>quad(mP));if(I.P.length){mF.uniforms.a.value=I.F;for(const z of I.P)corta(z,()=>quad(mF))}
  if(I.f>=1){copia(I.F,U.x,U.y,U.w,U.h);I.U=null;I.P=[];I.fin=true}};
 I.guarda=()=>{copia(I.F,0,0,I.W,I.H);I.ok=true;I.k=I.clave();I.U=todo();I.P=[];ant=[]};
 // ---- cuánto tarda la tarjeta en dibujar la escena entera, y con qué resolución llegaría a 60 por segundo mientras gira
 I.calc=()=>{if(!I.ms)return;const t=3.5+(I.ms-3.5)*(I.W*I.H)/I.mp;I.esc=t<14?1:cl(Math.sqrt(9/(t-3.5)),.55,1)};
 I.mide=()=>{I.med=true;if(navigator.webdriver&&!window.__mide)return;const b=new Uint8Array(4),f=()=>{const t=performance.now();RF.v=0;I.toda(1);GLX.readPixels(0,0,1,1,GLX.RGBA,GLX.UNSIGNED_BYTE,b);return performance.now()-t};f();f();I.ms=Math.min(f(),f(),f());I.mp=I.W*I.H;I.calc()};
 // ---- las ventanitas: mientras no cambie lo que enseñan, se pegan las que ya estaban dibujadas
 const cache=(f,red)=>(q,...a)=>{const e=q.el;if(!e||q.w<20||q.h<14)return f(q,...a);const pr=R3.getPixelRatio(),X=Math.floor(q.x*pr+.01),Y=Math.floor((box.clientHeight-q.y-q.h)*pr+.01),w=Math.floor(q.w*pr+.01),h=Math.floor(q.h*pr+.01),r=e._rz,k=[w,h,r?r.z+','+r.x+','+r.y:''].join();let m=e._im;
  if(X<0||Y<0||X+w>I.W||Y+h>I.H)return f(q,...a);if(m&&m.k===k&&m.v===I.pv){mV.uniforms.a.value=m.t;mV.uniforms.z.value.set(X,Y,w,h);mV.uniforms.c.value=red?1:0;corta({x:X,y:Y,w,h},()=>quad(mV));return}
  f(q,...a);if(!m||m.w!==w||m.h!==h){if(m)m.t.dispose();m=e._im={t:tex(w,h),w,h}}m.k=k;m.v=I.pv;copia(m.t,X,Y,w,h,0,0);vista(0,0,I.W,I.H)};
 drawOrtho=cache(drawOrtho,false);dibujaR=cache(dibujaR,true);
 return I})();
// Lo que el motor común pregunta de AFI sigue valiendo: ok, imagen acabada
AFI.on=HQ;AFI.sinT=true;if('th' in AFI)enfoca=(f=>()=>{f();AFI.th=0})(enfoca);
let PT=0,dorm=0;loop=function(now){frame=0;if(document.hidden)return;const d=now-LT,solo=IM.w&&!dirty&&!pide;IM.w=pide=false;ZN.L.length=ZN.X.length=0;let an=false;
 if(!solo&&!window.__frz){const dt=RUN?cl((now-PT)/1000,0,1):0;PT=now;an=paso(dt,now);RUN=an!==false}const zo=ZN.L.length+ZN.X.length>0;if(an===true&&!zo)dirty=true;
 if(fly){const u=ease(Math.min(1,(now-fly.t0)/fly.dur));az=fly.a.az+(((fly.b.az-fly.a.az)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI)*u;el=fly.a.el+(fly.b.el-fly.a.el)*u;dist=fly.a.dist+(fly.b.dist-fly.a.dist)*u;TG.copy(fly.a.tg).lerp(fly.b.tg,u);if(u>=1)fly=null}
 const hk=HL.k,hl=HL.step(now);if(hl)for(const e of HL.L.get(hk)||[])ZN.malla(e,.006);
 // la luz: mientras se recalcula no se redibuja nada; al acabar, la nueva entra poco a poco
 const lit=BAKE.step(now);if(lit&&d<400)BAKE.per=d>38?Math.max(3,BAKE.per*.75):d<21?Math.min(36,BAKE.per*1.2):BAKE.per;if(lit&&(!BAKE.done||uL.uMx.value>0||!BAKE.busy))dirty=true;
 LT=now;const D=window.__draw!==false;
 if(WIN){if(dirty){dirty=false;if(D){camSet();CAM.updateMatrixWorld();R3.setClearColor(PAG,1);R3.clear();IM.pv++;insDraw()}IM.ok=false}IM.fin=true}
 else if(!D){if(dirty||zo)IM.ok=IM.fin=false;dirty=false}
 else{IM.tam();const k=IM.clave(),mv=k!==IM.uk;IM.uk=k;if(mv)IM.tm=now;const z=ZN.L.length+ZN.X.length>0;
  if(dirty||mv||z&&(!IM.ok||k!==IM.k)){const qu=!mv&&!fly;if(!mv||an===true||hl)IM.pv++;dirty=false;IM.toda(qu?1:IM.esc);IM.ok=false;if(qu)IM.guarda();IM.n=-1;IM.t0=now;IM.fin=false;insDraw();if(BAKE.done&&!IM.med){IM.mide();invalidate()}}
  else if(z){IM.parcial(now);insDraw()}
  else if(!IM.fin&&an!==true&&!lit&&!hl&&!fly){const e=now-IM.tm;
   if(!IM.ok||IM.k!==k){if(e>(mode?160:70)){IM.toda(1);IM.guarda();IM.pv++;IM.t0=now;insDraw()}}
   else if(now-IM.t0>170&&(!mode||e>400)){IM.afina(now);insDraw()}}}
 AFI.ok=IM.fin&&!WIN;if(!IM.fin&&!WIN&&D&&!frame){IM.w=true;frame=requestAnimationFrame(loop)}
 clearTimeout(dorm);if(typeof an==='number'&&an>1&&!hl)dorm=setTimeout(sigue,an);else if(an||hl)sigue();if((lit||BAKE.want&&!BAKE.busy&&HQ||fly)&&!frame)frame=requestAnimationFrame(loop)};
