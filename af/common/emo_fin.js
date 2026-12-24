/* ================= pantallas que cambian sin volver a dibujar la escena ================= */
// Un polímetro o un cronómetro cambia de cifras varias veces por segundo, y todo lo demás está quieto: entonces solo se rehace, ya afinado, el trocito de imagen que ocupa su pantalla. Así no se nota ningún cambio de nitidez y no cuesta casi nada.
// refresca(): lo que hay que llamar cuando solo ha cambiado una pantalla; si la imagen aún se está afinando, el trozo se rehace al acabar. PAN: las que han cambiado desde el último dibujo
const PAN={c:new Set(),m:null,de(d){if(!PAN.m){PAN.m=new Map();SC.traverse(q=>{const t=q.isMesh&&q.material.map;if(t)(PAN.m.get(t)||PAN.m.set(t,[]).get(t)).push(q)})}return PAN.m.get(d.t)||[]}};
{const f=Disp.prototype.set;Disp.prototype.set=function(s){const r=f.call(this,s);if(r)PAN.c.add(this);return r}}
// El afinado, como el del motor (foto.js), con los trozos aparte. listo: en el lienzo está la imagen afinada de la vista actual
if(HQ){const A=AFI,NIT=t=>'vec2 e=1./vec2(textureSize('+t+',0));vec3 c=G(u),n=G(u+vec2(0.,e.y)),s=G(u-vec2(0.,e.y)),o=G(u+vec2(e.x,0.)),w=G(u-vec2(e.x,0.));c=clamp(c+.85*(c-(n+s+o+w)*.25),min(c,min(min(n,s),min(o,w))),max(c,max(max(n,s),max(o,w))));',
 S=new THREE.Scene(),C=new THREE.Camera(),mk=(f,o,h='')=>new THREE.ShaderMaterial(Object.assign({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{a:{value:null},b:{value:null},k:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D a,b;uniform float k;varying vec2 u;'+h+'void main(){'+f+'}'},o||{})),
 mA=mk('gl_FragColor=vec4(pow(texture2D(a,u).rgb,vec3(2.2)),1.)*k;',{blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,transparent:true}),mP=mk(NIT('b')+'gl_FragColor=vec4(foto(mix(texture2D(a,u).rgb,c,k),u),1.);',{},FOTO+'vec3 G(vec2 p){return pow(max(texture2D(b,p).rgb,0.),vec3(.454545));}'),mG=mk('gl_FragColor=vec4(texture2D(a,u).rgb,1.);'),mV=mk('gl_FragColor=vec4(foto(texture2D(a,u).rgb,u),1.);',{},FOTO),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),mA);q.frustumCulled=false;S.add(q);
 let W=0,H=0,B=null,R=null;const Z=new THREE.Vector2(),P0=new THREE.Matrix4(),PC=new THREE.PerspectiveCamera(),N=A.n,
 quad=m=>{q.material=m;const ac=R3.autoClear;R3.autoClear=false;R3.render(S,C);R3.autoClear=ac},en=(rt,m)=>{R3.setRenderTarget(rt);quad(m);R3.setRenderTarget(null)},
 rt=t=>new THREE.WebGLRenderTarget(W,H,{type:t||THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,stencilBuffer:false,generateMipmaps:false}),mide=()=>{R3.getDrawingBufferSize(Z);if(!R||W!==Z.x||H!==Z.y){W=Z.x;H=Z.y;for(const x of[B,R])if(x)x.dispose();B=rt(THREE.UnsignedByteType);R=rt()}},
 vacia=()=>{const cc=R3.getClearColor(new THREE.Color()),ca=R3.getClearAlpha();R3.setRenderTarget(R);R3.setClearColor(0,0);R3.clear(true,false,false);R3.setRenderTarget(null);R3.setClearColor(cc,ca)},J=i=>[((i*.7548777+.5)%1-.5)*.85,((i*.5698403+.5)%1-.5)*.85];
 for(const m of[mP,mV])Object.assign(m.uniforms,uFO);A.programas=()=>[[mV,null],[mG,null],[mP,null],[mA,LM.v],[mG,LM.v]]; // los programas de esta capa, para el arranque (pre.js)
 A.listo=false;A.reset=now=>{A.k=0;A.f=0;A.t=now;A.listo=false};A.pres=k=>{mP.uniforms.a.value=B.texture;mP.uniforms.b.value=R.texture;mP.uniforms.k.value=k;quad(mP)};
 A.pega=r=>{mG.uniforms.a.value=r.t;R3.setViewport(r.x,r.y,r.w,r.h);quad(mG);R3.setViewport(0,0,box.clientWidth,box.clientHeight)};
 A.vista=()=>{A.listo=false;PAN.c.clear();const t=drawView(CAM,null);uFO.esc.value.set(box.clientWidth/128,box.clientHeight/128);mV.uniforms.a.value=t;quad(mV)};A.propia=A.vista;
 A.step=now=>{if(!A.on||A.k<0)return false;if(now-A.t<170)return true;mide();
  if(A.k>=N){if(!A.f&&PAN.c.size)A.trozos();A.f=Math.min(1,A.f+.16);A.pres(A.f);insDraw();if(A.f>=1){A.k=-1;A.ok=A.listo=true;return false}return true}
  camSet();CAM.updateMatrixWorld();if(A.k===0){RF.v=0;PAN.c.clear();mG.uniforms.a.value=mV.uniforms.a.value=drawView(CAM,null);en(B,mG);quad(mV);insDraw();vacia()}
  const [x,y]=J(A.k++),e=CAM.projectionMatrix.elements;P0.copy(CAM.projectionMatrix);e[8]-=2*x/W;e[9]+=2*y/H;mA.uniforms.a.value=drawView(CAM,null,1,64,true);CAM.projectionMatrix.copy(P0);mA.uniforms.k.value=1/N;en(R,mA);return true};
 // rehace el trozo de cada pantalla que ha cambiado: se dibuja con una cámara que solo ve ese rectángulo
 const v=V3();A.trozos=()=>{mide();camSet();CAM.updateMatrixWorld();const L=[];for(const d of PAN.c)for(const m of PAN.de(d)){let vi=true;for(let o=m;o;o=o.parent)if(!o.visible)vi=false;if(!vi)continue;const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,f=false;for(let i=0;i<8;i++){v.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).applyMatrix4(m.matrixWorld).project(CAM);if(v.z>1)f=true;x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y)}if(f)continue;
   const X=Math.max(0,Math.floor((x0*.5+.5)*W)-5),Y=Math.max(0,Math.floor((.5-y1*.5)*H)-5),w=Math.min(W,Math.ceil((x1*.5+.5)*W)+5)-X,h=Math.min(H,Math.ceil((.5-y0*.5)*H)+5)-Y;if(w>6&&h>6)L.push([X,Y,w,h])}
  PAN.c.clear();if(!L.length)return false;const pr=R3.getPixelRatio();PC.fov=CAM.fov;PC.aspect=CAM.aspect;PC.near=CAM.near;PC.far=CAM.far;PC.position.copy(CAM.position);PC.quaternion.copy(CAM.quaternion);
  L.forEach(([X,Y,w,h],j)=>{R.viewport.set(X,H-Y-h,w,h);R.scissor.copy(R.viewport);R.scissorTest=true;vacia();for(let i=0;i<N;i++){const [x,y]=J(i);PC.setViewOffset(W,H,X+x,Y+y,w,h);mA.uniforms.a.value=drawView(PC,{x:0,y:0,w:(w+.02)/pr,h:(h+.02)/pr,sala:'pan'+j});mA.uniforms.k.value=1/N;en(R,mA)}});
  R.viewport.set(0,0,W,H);R.scissor.set(0,0,W,H);R.scissorTest=false;return true};
 A.parche=()=>{if(A.trozos()){A.pres(1);insDraw()}}}
let REF=false;function refresca(){if(AFI.on&&!WIN&&!mode&&!fly)REF=true;else dirty=true;if(!frame&&!document.hidden)frame=requestAnimationFrame(loop)}
/* ================= bucle ================= */
// Como el del motor (core.js: esperar a los programas, a la luz de las piezas nuevas…); además, si paso(dt) devuelve 2, el tiempo sigue corriendo pero no hay nada nuevo que dibujar, y si solo ha cambiado una pantalla se rehace su trozo. mv: algo se mueve
loop=function(now){frame=0;if(document.hidden||ESPERA_)return;
 const v0=VRS,sep=now-LT,dt=RUN?cl(sep/1000,0,1):0,an=window.__frz||AFI.w&&!dirty&&!REF&&!RUN||!RUN&&!REF&&VRS===VQ?false:(RELOJ+=dt,paso(dt,now)),mv=an===true;AFI.w=false;if(mv){dirty=true;VRS++}else{if(!an)VQ=v0;if(INS.f)dirty=true}
 if(fly){const u=ease(Math.min(1,(now-fly.t0)/fly.dur));az=fly.a.az+(((fly.b.az-fly.a.az)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI)*u;el=fly.a.el+(fly.b.el-fly.a.el)*u;dist=fly.a.dist+(fly.b.dist-fly.a.dist)*u;TG.copy(fly.a.tg).lerp(fly.b.tg,u);if(u>=1)fly=null;dirty=true}
 const hl=HL.step(now);if(hl){dirty=true;VRS++}const lit=BAKE.step(now);if(lit){dirty=true;VRS++;if(sep<400&&!BAKE.nuevo)BAKE.per=sep>38?Math.max(3,BAKE.per*.75):sep<21?Math.min(36,BAKE.per*1.2):BAKE.per}LT=now;RUN=mv;
 if(dirty&&!BAKE.nuevo){dirty=REF=false;if(window.__draw!==false){camSet();CAM.updateMatrixWorld();R3.setClearColor(WIN?PAG:SC.background,1);if(WIN)R3.clear();else AFI.vista();insDraw()}AFI.ok=false;AFI.k=-1}
 else if(REF&&AFI.listo&&AFI.ok){REF=false;if(window.__draw!==false)AFI.parche()}
 if(AFI.on&&!AFI.ok&&!WIN&&!mv&&!lit&&!hl&&!fly&&!mode&&!BAKE.nuevo&&window.__draw!==false){if(AFI.k<0)AFI.reset(now);else AFI.step(now);if(!AFI.ok&&!frame){AFI.w=true;frame=requestAnimationFrame(loop)}}
 RUN=!!an;if(mv||lit||hl||BAKE.want&&!BAKE.busy&&HQ)invalidate();else if(an&&!frame)frame=requestAnimationFrame(loop);
 if(fly&&!frame)frame=requestAnimationFrame(loop)};
// primer plano de un aparato girado g y, si se da, desde la altura e, para que no lo tapen los de delante (emo-banco/tapa.js lo mide)
const ladea=(v,g,e)=>{v[2]+=g;if(e)v[3]=e;return v};
// el segundo doble clic en un aparato vuelve a la vista de antes aunque caiga en otro de sus mandos: si la vista de cerca es la misma, cuenta como la misma pieza
{const z=zoomTo;zoomTo=(k,tg,d,a,e)=>z(zb&&zb.tg.distanceTo(tg)<.004&&Math.abs(zb.d-d)<.004?zb.key:k,tg,d,a,e)}
