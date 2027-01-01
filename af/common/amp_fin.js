/* ================= lo que cambia sin volver a dibujar la escena ================= */
// Un polímetro o un cronómetro cambia de cifras varias veces por segundo, y todo lo demás está quieto: entonces solo se rehace, ya afinado, el trocito de imagen que ocupa su pantalla. Así no se nota ningún cambio de nitidez y no cuesta casi nada.
// refresca(): lo que hay que llamar cuando solo ha cambiado una pantalla; si la imagen aún se está afinando, el trozo se rehace al acabar. PAN: las que han cambiado desde el último dibujo
// parcial(q, …): lo mismo cuando lo que ha cambiado es una parte pequeña de la escena, como un mando que gira y lo que regula. En la tarjeta gráfica de un portátil, la escena entera tarda 30 o 40 ms, y el deslizador iba detrás del cursor; así son unos 10. Mientras se mueve, cada trozo se rehace con una sola imagen por fotograma, y al parar se afina. El resto de la imagen no se toca: sigue afinada
// q: {k: su nombre; p(): puntos de la sala que lo encierran, los mismos mientras no cambie la vista; m: puntos de margen; so: 1, si solo cambia lo de la segunda pasada (el vidrio y lo que hay dentro), y lo opaco de detrás sigue igual; r: 1, si también cambian los recuadros}. trzDe(cuerpo): el de un cuerpo que gira en su sitio
// TLUZ: si además cambia un poco la luz de lo demás (un haz, a oscuras), se pone a 6: la imagen entera se pone al día por turnos, un sexto en cada fotograma
const PAN={c:new Set(),m:null,de(d){if(!PAN.m){PAN.m=new Map();SC.traverse(q=>{const t=q.isMesh&&q.material.map;if(t)(PAN.m.get(t)||PAN.m.set(t,[]).get(t)).push(q)})}return PAN.m.get(d.t)||[]}},TRZ=new Map(),TZD=new Map();let TLUZ=0;
{const f=Disp.prototype.set;Disp.prototype.set=function(s){const r=f.call(this,s);if(r)PAN.c.add(this);return r}}
// los puntos del contorno de una esfera, vista desde la cámara
const bolaP=(c,r)=>{const d=V3().copy(c).sub(CAM.position),l=d.length(),R=r/Math.sqrt(Math.max(.05,1-(r/l)**2)),u=V3(0,1,0).cross(d).normalize(),w=d.normalize().clone().cross(u);return Array.from({length:24},(_,i)=>V3().copy(c).addScaledVector(u,R*Math.cos(i*Math.PI/12)).addScaledVector(w,R*Math.sin(i*Math.PI/12)))},
 trzDe=B=>{let q=TZD.get(B);if(!q){let z0=1e9,z1=-1e9,r=0;for(const e of B.casters){const g=e.geometry,P=g.attributes.position;for(let i=0;i<P.count;i++){const z=P.getZ(i);z0=Math.min(z0,z);z1=Math.max(z1,z);r=Math.max(r,Math.hypot(P.getX(i),P.getY(i)))}}const c=V3(0,0,(z0+z1)/2);TZD.set(B,q={k:'c'+TZD.size,m:9,p:()=>bolaP(c.clone().applyMatrix4(B.g.matrixWorld),Math.hypot(r,(z1-z0)/2))})}return q};
// El afinado, como el del motor (foto.js), con los trozos aparte. listo: en R, y en el lienzo, está la imagen de la vista actual; fino: y afinada. La transparencia de R es 1 donde la imagen está afinada, que es donde se le da nitidez; una sola imagen se deja como sale
if(HQ){const A=AFI,NIT=t=>'vec2 e=1./vec2(textureSize('+t+',0));float y=texture2D('+t+',u).a;vec3 c=G(u),n=G(u+vec2(0.,e.y)),s=G(u-vec2(0.,e.y)),o=G(u+vec2(e.x,0.)),w=G(u-vec2(e.x,0.));c=clamp(c+.85*y*(c-(n+s+o+w)*.25),min(c,min(min(n,s),min(o,w))),max(c,max(max(n,s),max(o,w))));',
 S=new THREE.Scene(),C=new THREE.Camera(),mk=(f,o,h='')=>new THREE.ShaderMaterial(Object.assign({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{a:{value:null},b:{value:null},k:{value:0},d:{value:new THREE.Vector2()}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D a,b;uniform float k;uniform vec2 d;varying vec2 u;'+h+'void main(){'+f+'}'},o||{})),
 mA=mk('gl_FragColor=vec4(pow(texture2D(a,u).rgb,vec3(2.2)),d.x)*k;',{blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,transparent:true}),mP=mk(NIT('b')+'gl_FragColor=vec4(foto(mix(texture2D(a,u).rgb,c,k),u),1.);',{},FOTO+'vec3 G(vec2 p){return pow(max(texture2D(b,p).rgb,0.),vec3(.454545));}'),mG=mk('gl_FragColor=vec4(texture2D(a,u).rgb,1.);'),mV=mk('gl_FragColor=vec4(foto(texture2D(a,u).rgb,u),1.);',{},FOTO),
 mC=mk('gl_FragColor=texture2D(a,u);'),mO=mk('gl_FragColor=texelFetch(a,ivec2(gl_FragCoord.xy+d),0);'), // tal cual, con su transparencia, que lleva la distancia; y el trozo que empieza en d
 q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),mA);q.frustumCulled=false;S.add(q);for(const m of[mP,mV])Object.assign(m.uniforms,uFO);A.programas=()=>[[mV,null],[mG,null],[mP,null],[mA,LM.v],[mG,LM.v],[mC,LM.v]];
 let W=0,H=0,B=null,R=null,OP=null,np=0,nt=0,ia=0;const Z=new THREE.Vector2(),P0=new THREE.Matrix4(),P1=new THREE.Matrix4(),PC=new THREE.PerspectiveCamera(),N=A.n,
 quad=m=>{q.material=m;const ac=R3.autoClear;R3.autoClear=false;R3.render(S,C);R3.autoClear=ac},en=(rt,m)=>{R3.setRenderTarget(rt);quad(m);R3.setRenderTarget(null)},
 rt=(t,w=W,h=H)=>new THREE.WebGLRenderTarget(w,h,{type:t||THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,stencilBuffer:false,generateMipmaps:false}),mide=()=>{R3.getDrawingBufferSize(Z);if(!R||W!==Z.x||H!==Z.y){W=Z.x;H=Z.y;for(const x of[B,R,OP])if(x)x.dispose();B=rt(THREE.UnsignedByteType);R=rt();OP=rt(THREE.UnsignedByteType)}},
 vacia=(r=R)=>{const cc=R3.getClearColor(new THREE.Color()),ca=R3.getClearAlpha();R3.setRenderTarget(r);R3.setClearColor(0,0);R3.clear(true,false,false);R3.setRenderTarget(null);R3.setClearColor(cc,ca)},J=i=>[((i*.7548777+.5)%1-.5)*.85,((i*.5698403+.5)%1-.5)*.85],
 // en r solo se escribe en el trozo t; sin él, en toda
 zona=(r,t)=>{if(t)r.viewport.set(t[0],H-t[1]-t[3],t[2],t[3]);else r.viewport.set(0,0,W,H);r.scissor.copy(r.viewport);r.scissorTest=!!t},
 // La segunda pasada, sobre lo opaco, que ya está en r: el vidrio toma lo que hay detrás de OP, la copia de lo opaco de toda la imagen. P: la proyección de la imagen entera
 encima=(cam,r,P)=>{const bg=SC.background,ac=R3.autoClear,L0=cam.layers.mask;WET.u.uOr.value=0;WET.u.uCm.value.setFromMatrixPosition(CAM.matrixWorld);CAM.getWorldDirection(WET.u.uVd.value);WET.u.tBg.value=OP.texture;WET.u.uVP.value.multiplyMatrices(P,CAM.matrixWorldInverse);R3.setRenderTarget(r);SC.background=null;R3.autoClear=false;cam.layers.mask=64;if(cam!==CAM)uD.uIW.value.set(0,0,r.width,r.height);R3.render(SC,cam);uD.uIW.value.set(0,0,0,0);SC.background=bg;R3.autoClear=ac;cam.layers.mask=L0;R3.setRenderTarget(null);return r.texture},
 // la escena entera, guardando de paso lo opaco
 viva=()=>{mC.uniforms.a.value=drawView(CAM,null,1,0);en(OP,mC);return encima(CAM,salaDe('g',W,H),CAM.projectionMatrix)},
 // Un trozo t: [x, y, ancho, alto, nombre, so], en puntos del lienzo, con una cámara que solo ve ese rectángulo, con la imagen corrida (x, y) dentro del punto, lo mismo que la entera. Con so se aprovecha lo opaco de la última vez: la profundidad sigue en su sala, y el color, en OP
 trz=(t,x,y,so)=>{const [X,Y,w,h,k]=t,sa='tz'+k,pr=R3.getPixelRatio();let r;PC.setViewOffset(W,H,X-x,Y-y,w,h);if(so){r=salaDe(sa,w,h);mO.uniforms.a.value=OP.texture;mO.uniforms.d.value.set(X,H-Y-h);en(r,mO)}else{mC.uniforms.a.value=drawView(PC,{x:0,y:0,w:(w+.02)/pr,h:(h+.02)/pr,sala:sa},1,0);r=SAL[sa];zona(OP,t);en(OP,mC);zona(OP)}
  P1.copy(CAM.projectionMatrix);const e=P1.elements;e[8]-=2*x/W;e[9]+=2*y/H;return encima(PC,r,P1)},
 // f, con la cámara de los trozos en su sitio y el mismo detalle que la imagen afinada
 con=f=>{PC.fov=CAM.fov;PC.aspect=CAM.aspect;PC.near=CAM.near;PC.far=CAM.far;PC.position.copy(CAM.position);PC.quaternion.copy(CAM.quaternion);LODV.a=2*Math.tan(CAM.fov*Math.PI/360)/H;LODV.k=1.2;R3.setClearColor(SC.background,1);SC.updateMatrixWorld();const au=SC.autoUpdate;SC.autoUpdate=false;FINO.value=1;f();FINO.value=0;SC.autoUpdate=au},
 suma=(r,a,k,f=1)=>{mA.uniforms.a.value=a;mA.uniforms.k.value=k;mA.uniforms.d.value.x=f;en(r,mA)};
 const v=V3(),RC=new Map(),SO=new Set(),PEN=new Map(),ACU={}; // RC: el rectángulo de cada trozo, en esta vista; SO: los que ya tienen hecho lo opaco; PEN: los que hay que afinar; ACU: donde se afinan
 const rec=(P,m,k)=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const p of P){v.copy(p).project(CAM);if(v.z>1)return null;x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y)}const X=Math.max(0,Math.floor((x0*.5+.5)*W)-m),Y=Math.max(0,Math.floor((.5-y1*.5)*H)-m),w=Math.min(W,Math.ceil((x1*.5+.5)*W)+m)-X,h=Math.min(H,Math.ceil((.5-y0*.5)*H)+m)-Y;return w>6&&h>6?[X,Y,w,h,k]:null},
 otra=()=>{RC.clear();SO.clear();PEN.clear();TRZ.clear();TLUZ=0;ia=0}; // se ha dibujado la escena entera
 A.listo=A.fino=false;A.reset=now=>{A.k=0;A.f=0;A.t=now;A.listo=A.fino=false;otra()};A.pres=k=>{mP.uniforms.a.value=B.texture;mP.uniforms.b.value=R.texture;mP.uniforms.k.value=k;quad(mP)};
 A.pega=r=>{mG.uniforms.a.value=r.t;R3.setViewport(r.x,r.y,r.w,r.h);quad(mG);R3.setViewport(0,0,box.clientWidth,box.clientHeight)};
 A.vista=()=>{A.listo=A.fino=false;PAN.c.clear();otra();const t=drawView(CAM,null);uFO.esc.value.set(box.clientWidth/128,box.clientHeight/128);mV.uniforms.a.value=t;quad(mV)};A.propia=A.vista;
 A.step=now=>{if(!A.on||A.k<0)return false;if(now-A.t<170)return true;mide();
  if(A.k>=N){if(!A.f&&PAN.c.size)A.trozos();A.f=Math.min(1,A.f+.16);A.pres(A.f);insDraw();if(A.f>=1){A.k=-1;A.ok=A.listo=A.fino=true;return false}return true}
  camSet();CAM.updateMatrixWorld();if(A.k===0){RF.v=0;PAN.c.clear();mG.uniforms.a.value=mV.uniforms.a.value=viva();en(B,mG);quad(mV);insDraw();vacia()}
  const [x,y]=J(A.k++),e=CAM.projectionMatrix.elements;P0.copy(CAM.projectionMatrix);e[8]-=2*x/W;e[9]+=2*y/H;FINO.value=1;const t=drawView(CAM,null,1,64,true);FINO.value=0;CAM.projectionMatrix.copy(P0);suma(R,t,1/N);return true};
 // las pantallas que han cambiado, si están de cara
 const pantallas=()=>{const L=[];for(const d of PAN.c)PAN.de(d).forEach((m,i)=>{for(let o=m;o;o=o.parent)if(!o.visible)return;const g=m.geometry,na=g.attributes.normal;if(na){v.set(na.getX(0),na.getY(0),na.getZ(0)).transformDirection(m.matrixWorld);const e=m.matrixWorld.elements;if(v.x*(CAM.position.x-e[12])+v.y*(CAM.position.y-e[13])+v.z*(CAM.position.z-e[14])<=0)return}
   if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox,r=rec([0,1,2,3,4,5,6,7].map(j=>V3(j&1?b.max.x:b.min.x,j&2?b.max.y:b.min.y,j&4?b.max.z:b.min.z).applyMatrix4(m.matrixWorld)),5,'p'+m.id);if(r)L.push(r)});PAN.c.clear();return L};
 // con todo lo demás quieto: cada pantalla que ha cambiado, afinada de una vez
 A.trozos=()=>{mide();camSet();CAM.updateMatrixWorld();const L=pantallas();if(!L.length)return false;con(()=>{for(const t of L){zona(R,t);vacia();zona(R);for(let i=0;i<N;i++){const a=trz(t,...J(i));zona(R,t);suma(R,a,1/N);zona(R)}}});return true};
 A.parche=()=>{if(A.trozos()){A.pres(1);insDraw()}};
 // Se está moviendo algo que ocupa poco. Si en R no está la imagen de esta vista, se dibuja entera una vez
 A.parte=now=>{camSet();CAM.updateMatrixWorld();mide();A.tp=now;if(ia){ia=0;SO.clear()}let r=false; // si estaba afinando, lo opaco de los trozos ha quedado corrido
  if(!A.listo||!A.ok){R3.setClearColor(SC.background,1);const t=viva();vacia();suma(R,t,1,0);otra();PAN.c.clear();A.k=-1;A.listo=A.ok=true;A.fino=false;r=true}
  else{const L=[];for(const q of TRZ.values()){if(q.r)r=true;if(!RC.has(q.k))RC.set(q.k,rec(q.p(),q.m||4,q.k));const t=RC.get(q.k);if(!t)continue;t[5]=q.so&&SO.has(q.k);if(q.so)SO.add(q.k);L.push(t)}TRZ.clear();L.push(...pantallas());for(const t of L)PEN.set(t[4],t);
   if(TLUZ>0){TLUZ--;A.fino=false;const i=nt++%6,w=Math.ceil(W/3),h=Math.ceil(H/2);L.push([i%3*w,i>2?h:0,w,h,'t'])}
   if(np++%2)BAKE.mueve();con(()=>{for(const t of L){const a=trz(t,0,0,t[5]);zona(R,t);vacia();suma(R,a,1,0);zona(R)}})}
  A.pres(1);if(r)INS.v=-1;insDraw()};
 // ¿queda algo por afinar? Al parar se afina lo tocado, dos imágenes por fotograma; si también ha cambiado la luz, o la imagen entera estaba sin afinar, todo
 A.falta=()=>A.listo&&A.ok&&(!A.fino||PEN.size>0||TLUZ>0);
 A.afina=now=>{if(TLUZ>0){A.parte(now);return}if(now-A.tp<170)return;if(!A.fino){A.ok=false;A.reset(now-171);return}
  camSet();CAM.updateMatrixWorld();mide();const L=[...PEN.values()];if(!ia)BAKE.mueve();con(()=>{for(let c=0;c<2&&ia<N;c++,ia++)for(const t of L){const k=t[4];let r=ACU[k];if(!r||r.width!==t[2]||r.height!==t[3]){if(r)r.dispose();r=ACU[k]=rt(0,t[2],t[3])}if(!ia)vacia(r);suma(r,trz(t,...J(ia)),1/N)}});
  if(ia>=N){ia=0;SO.clear();PEN.clear();for(const t of L){mC.uniforms.a.value=ACU[t[4]].texture;zona(R,t);en(R,mC);zona(R)}A.pres(1);insDraw()}}}
let REF=false;function refresca(){if(AFI.on&&!WIN&&!mode&&!fly)REF=true;else dirty=true;if(!frame&&!document.hidden)frame=requestAnimationFrame(loop)}
function parcial(...L){if(!AFI.parte||!AFI.on||dirty||RUN||WIN||fly||BAKE.nuevo)return invalidate();for(const q of L)TRZ.set(q.k,q);REF=true;if(!frame&&!document.hidden)frame=requestAnimationFrame(loop)}
// Al iluminarse una pieza no hace falta la escena entera: bastan su trozo y, si había otra iluminada, el de esa. (HL se define más abajo: por eso se espera a que esté todo)
if(AFI.parte)queueMicrotask(()=>{const f=HL.show,de=k=>HLG[k]||[];HL.show=k=>{const d=dirty,v=VRS,a=HL.on&&HL.k!==k?de(HL.k):[],L=[...de(k),...a];f(k);if(d||!AFI.on||WIN||mode||BAKE.nuevo||!HL.on||HL.t0||!L.every(b=>b.casters))return;dirty=false;VRS=v;for(const b of a){const q=trzDe(b);TRZ.set(q.k,q)}}});
/* ================= bucle ================= */
// Como el del motor (core.js); además, si solo ha cambiado una pantalla (REF) o una parte pequeña (TRZ), se rehace su trozo. El resalte de la pieza que se va a mover (HL) también va así
loop=function(now){frame=0;if(document.hidden||ESPERA_)return;if(SOM.pinta())dirty=true;
 const v0=VRS,sep=now-LT,dt=RUN?cl(sep/1000,0,1):0,an=window.__frz||AFI.w&&!dirty&&!REF||!RUN&&!REF&&VRS===VQ?false:(RELOJ+=dt,paso(dt,now));AFI.w=false;if(an){dirty=true;VRS++}else{VQ=v0;if(INS.f)dirty=true}
 if(fly){const u=ease(Math.min(1,(now-fly.t0)/fly.dur));az=fly.a.az+(((fly.b.az-fly.a.az)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI)*u;el=fly.a.el+(fly.b.el-fly.a.el)*u;dist=fly.a.dist+(fly.b.dist-fly.a.dist)*u;TG.copy(fly.a.tg).lerp(fly.b.tg,u);if(u>=1)fly=null;dirty=true}
 const hk=HL.k;let hl=HL.step(now),hp=false;const lit=BAKE.step(now);if(lit){dirty=true;VRS++;if(sep<400&&!BAKE.nuevo)BAKE.per=sep>38?Math.max(3,BAKE.per*.75):sep<21?Math.min(36,BAKE.per*1.2):BAKE.per}
 if(hl){if(AFI.parte&&AFI.on&&!dirty&&!WIN&&!BAKE.nuevo&&(HLG[hk]||[]).every(b=>b.casters)){hp=true;hl=false;for(const b of HLG[hk]){const q=trzDe(b);TRZ.set(q.k,q)}}else{dirty=true;VRS++}}LT=now;RUN=!!an;
 if(dirty&&!BAKE.nuevo){dirty=REF=false;if(window.__draw!==false){camSet();CAM.updateMatrixWorld();R3.setClearColor(WIN?PAG:SC.background,1);if(WIN)R3.clear();else AFI.vista();insDraw()}AFI.ok=false;AFI.k=-1}
 else if(TRZ.size&&!BAKE.nuevo){REF=false;if(window.__draw!==false)AFI.parte(now)}
 else if(REF&&AFI.listo&&AFI.ok){REF=false;if(window.__draw!==false)AFI.falta()?AFI.parte(now):AFI.parche()}
 else if(AFI.falta&&AFI.falta()&&!mode&&!WIN&&window.__draw!==false)AFI.afina(now);
 if(AFI.on&&!AFI.ok&&!WIN&&!an&&!lit&&!hl&&!fly&&!mode&&!BAKE.nuevo&&window.__draw!==false){if(AFI.k<0)AFI.reset(now);else AFI.step(now);if(!AFI.ok&&!frame){AFI.w=true;frame=requestAnimationFrame(loop)}}
 if(an||lit||hl||BAKE.want&&!BAKE.busy&&HQ)invalidate();
 if((fly||hp||AFI.falta&&AFI.falta())&&!frame){AFI.w=!fly;frame=requestAnimationFrame(loop)}};
