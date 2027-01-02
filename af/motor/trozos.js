/* ================= solo se vuelve a dibujar lo que cambia ================= */
// En la tarjeta gráfica de un portátil normal, la escena entera tarda de 25 a 40 ms, y un deslizador iba detrás del cursor. Pero casi siempre cambia muy poco: un mando que gira, unas cifras, una aguja. Aquí se mira, antes de cada dibujo, qué piezas han cambiado desde el último (de sitio, de forma, de color, de dibujo o de encendido) y, si la vista es la misma, solo se rehacen los rectángulos de la imagen que ocupaban y ocupan, con su sombra y su reflejo en la mesa. Lo demás se queda como estaba, ya afinado. No hay que avisar de nada: se descubre solo.
// Lo que va por encima de todo sin dar sombra (los pulsos de la corriente, las líneas de campo, las flechas), mientras cambia, ni siquiera obliga a rehacer esos rectángulos: se dibuja aparte y se pone encima de la imagen guardada.
// Lo que una práctica puede decir, si hace falta (todo es opcional):
//  malla.userData.cjt = [x0, y0, z0, x1, y1, z1]: la caja que la encierra siempre, en sus coordenadas, cuando la forma la pone la tarjeta y no los vértices; 1: la caja de sus vértices vale, aunque no se recorte nunca (frustumCulled=false)
//  TZ.suave(u): un valor de los materiales que cambia muy poco la imagen (la luz que da un haz): no obliga a rehacerla entera; se pone al día por turnos, un sexto en cada fotograma
//  TZ.todo = () => true: mientras lo diga, cada cambio rehace la imagen entera
//  TZ.no(u): un valor que se pone al dibujar y depende de la vista: no cuenta
const TZ={on:true,todo:null,suave(){},no(){},n:{e:0,p:0,a:0}};
if(HQ&&AFI.on)(()=>{const A=AFI,N=A.n,Z=new THREE.Vector2(),v=V3(),FIN=typeof FINO==='object'&&/FINO/.test(A.step.toString())?FINO:{value:0},
 S=new THREE.Scene(),C=new THREE.Camera(),mk=(f,o,h='')=>new THREE.ShaderMaterial(Object.assign({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{a:{value:null},b:{value:null},k:{value:1},d:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D a,b;uniform float k,d;varying vec2 u;'+h+'void main(){'+f+'}'},o||{})),
 // las imágenes que se guardan llevan el cuadrado del tono, para poder sumarlas; su transparencia es 1 donde están afinadas, que es donde se les da nitidez
 NIT='vec3 G(sampler2D t,vec2 p){return pow(max(texture2D(t,p).rgb,0.),vec3(.454545));}vec3 nit(sampler2D t){vec2 e=1./vec2(textureSize(t,0));float y=texture2D(t,u).a;vec3 c=G(t,u);if(y<.004)return c;vec3 n=G(t,u+vec2(0.,e.y)),s=G(t,u-vec2(0.,e.y)),o=G(t,u+vec2(e.x,0.)),w=G(t,u-vec2(e.x,0.));return clamp(c+.85*y*(c-(n+s+o+w)*.25),min(c,min(min(n,s),min(o,w))),max(c,max(max(n,s),max(o,w))));}',
 mA=mk('gl_FragColor=vec4(pow(texture2D(a,u).rgb,vec3(2.2)),1.)*k;',{blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,transparent:true}),
 mW=mk('gl_FragColor=vec4(pow(texture2D(a,u).rgb,vec3(2.2)),d);'),mD=mk('gl_FragColor=vec4(texture2D(a,u).rgb*k,d);'),mC=mk('gl_FragColor=texture2D(a,u);'),mG=mk('gl_FragColor=vec4(texture2D(a,u).rgb,1.);'),mE=mk('vec4 o=texture2D(b,u);gl_FragColor=vec4(texture2D(a,u).rgb*(1.-o.a)+o.rgb,1.);'),
 mV=mk('gl_FragColor=vec4(foto(texture2D(a,u).rgb,u),1.);',{},FOTO),mP=mk('vec3 c=nit(b);if(k<1.)c=mix(nit(a),c,k);gl_FragColor=vec4(foto(c,u),1.);',{},FOTO+NIT),
 q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),mA);q.frustumCulled=false;S.add(q);for(const m of[mP,mV])Object.assign(m.uniforms,uFO);
 A.programas=()=>[[mV,null],[mG,null],[mE,null],[mC,null],[mP,LM.v],[mA,LM.v],[mW,LM.v],[mD,LM.v],[mC,LM.v],[mG,LM.v]];
 let W=0,H=0,R=null,R2=null,OP=null,F=null,DF=null;const PC=new THREE.PerspectiveCamera(),P0=new THREE.Matrix4(),P1=new THREE.Matrix4(),KM=new THREE.Matrix4(),KP=new THREE.Matrix4(),PV=new THREE.Matrix4(),E=PV.elements;
 const quad=m=>{q.material=m;const ac=R3.autoClear;R3.autoClear=false;R3.render(S,C);R3.autoClear=ac},en=(r,m)=>{R3.setRenderTarget(r);quad(m);R3.setRenderTarget(null)},
 rt=(t,w=W,h=H)=>new THREE.WebGLRenderTarget(w,h,{type:t||THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,stencilBuffer:false,generateMipmaps:false}),
 // F: la que va a la pantalla, ya con su nitidez y su grano; DF: los trozos de ella que no están al día (null: toda). R: la imagen que se ve (va: es la de esta vista; fino: está toda afinada, menos PEN, los rectángulos pendientes); R2: la que se está afinando; OP: lo opaco, que es lo que enseña, desviado, lo que refracta
 mide=()=>{R3.getDrawingBufferSize(Z);if(R&&W===Z.x&&H===Z.y)return;W=Z.x;H=Z.y;for(const x of[R,R2,OP,F])if(x)x.dispose();R=rt();R2=rt();OP=F=DF=null;va=false;CO=.018*W*H},
 vacia=r=>{const cc=R3.getClearColor(new THREE.Color()),ca=R3.getClearAlpha();R3.setRenderTarget(r);R3.setClearColor(0,0);R3.clear(true,false,false);R3.setRenderTarget(null);R3.setClearColor(cc,ca)},
 // en r solo se escribe en el trozo t; sin él, en toda
 zona=(r,t)=>{if(t)r.viewport.set(t[0],H-t[1]-t[3],t[2],t[3]);else r.viewport.set(0,0,W,H);r.scissor.copy(r.viewport);r.scissorTest=!!t},
 J=i=>[((i*.7548777+.5)%1-.5)*.85,((i*.5698403+.5)%1-.5)*.85];
 let va=false,fino=false,resto=false,CO=2e4,PEN=[],tC=0;

 /* ---------- qué ha cambiado ---------- */
 // nv: número de la vuelta. Cada malla guarda en __tz cómo estaba en la última: f, la vuelta; m, su matriz; b, su caja
 let nv=1,VL=[],VA=[],RE=[],CH=[];const UM=new Map(),UL=[],MM=new Map(),NOM=new Set(Object.values(THREE.ShaderLib).flatMap(s=>Object.keys(s.uniforms))),EX=new Set([WET.u.uOr,WET.u.uCm,WET.u.uVd,WET.u.tBg,WET.u.uVP,uL.uDz,uFT.uRM,uFT.tRf,uFT.uRk,uD.uIW]);if(typeof FINO==='object')EX.add(FINO);if(typeof LAB3==='object'&&LAB3.u)for(const k of['uLv','uLr','tL'])if(LAB3.u[k])EX.add(LAB3.u[k]);
 const n_=(c,i,y)=>c[i]===y||y!==y&&c[i]!==c[i]?0:(c[i]=y,1),
 tip=x=>x===null||typeof x!=='object'?0:x.isTexture?1:x.elements?2:ArrayBuffer.isView(x)?3:Array.isArray(x)?4:x.isColor?5:x.isVector2?6:x.isVector3?7:x.isVector4||x.isQuaternion?8:0,
 // ¿vale x otra cosa que la última vez? Deja apuntado lo nuevo en e
 dif=(e,x)=>{const t=tip(x),a=t===2?x.elements:x;if(e.t!==t||t>1&&t<5&&e.c.length!==a.length){e.t=t;e.c=t===4?a.map(()=>({t:-1,c:[]})):t===2||t===3?new Array(a.length).fill(NaN):[NaN,NaN,NaN,NaN]}const c=e.c;let r=0;
  switch(t){case 0:return n_(c,0,x);case 1:return n_(c,0,x)|n_(c,1,x.version);case 2:case 3:for(let i=0;i<a.length;i++)if(c[i]!==a[i]){c[i]=a[i];r=1}return r;case 4:for(let i=0;i<a.length;i++)r|=dif(c[i],a[i]);return r;
   case 5:return n_(c,0,x.r)|n_(c,1,x.g)|n_(c,2,x.b);case 6:return n_(c,0,x.x)|n_(c,1,x.y);case 7:return n_(c,0,x.x)|n_(c,1,x.y)|n_(c,2,x.z);default:return n_(c,0,x.x)|n_(c,1,x.y)|n_(c,2,x.z)|n_(c,3,x.w)}},
 uni=u=>{let e=UM.get(u);if(!e){e={u,t:-1,c:[],f:0,x:EX.has(u),s:false};dif(e,u.value);UM.set(u,e);UL.push(e)}return e};
 TZ.suave=u=>{uni(u).s=true};TZ.no=u=>{EX.add(u);if(UM.has(u))UM.get(u).x=true};
 // ¿toma de la imagen ya dibujada lo que tiene detrás? Lo que usan todos (WETG) está declarado en todos: cuenta si lo llama
 const refr=m=>m.isShaderMaterial&&!!m.uniforms.tBg&&/bgAt\(|bgR\(|tBg/.test(m.fragmentShader.split(WETG).join('')),
 mate=m=>{let e=MM.get(m);if(e&&e.w===nv)return e;const P=m.isShaderMaterial?m.uniforms:R3.properties.get(m).uniforms||null;let d=0;
  if(!e||e.v!==m.version||e.P!==P){const L=[];if(P)for(const k in P)if(P[k]&&(m.isShaderMaterial||!NOM.has(k))){const u=uni(P[k]);if(!u.x)L.push(u)}d=e&&e.v!==m.version;e={v:m.version,P,L,c:e?e.c:[],f:e?e.f:0,w:0,re:refr(m),mar:m.side===THREE.BackSide&&m.transparent?12:4};MM.set(m,e)}
  e.w=nv;const c=e.c;d|=n_(c,0,m.opacity)|n_(c,1,m.emissiveIntensity)|n_(c,2,m.roughness)|n_(c,3,m.metalness)|n_(c,4,m.envMapIntensity);if(m.color)d|=n_(c,5,m.color.r)|n_(c,6,m.color.g)|n_(c,7,m.color.b);if(m.emissive)d|=n_(c,8,m.emissive.r)|n_(c,9,m.emissive.g)|n_(c,10,m.emissive.b);
  const t=m.map;if(t)d|=n_(c,11,t)|n_(c,12,t.version)|n_(c,13,t.offset.x)|n_(c,14,t.offset.y)|n_(c,15,t.repeat.x)|n_(c,16,t.repeat.y)|n_(c,17,t.rotation);else d|=n_(c,11,null);
  for(const u of e.L)if(u.f===nv&&!u.s){d=1;break}if(d)e.f=nv;return e},
 // la versión de la forma: cambia si cambian sus vértices o cuántos se dibujan (lo que depende de la distancia, LODF, no cuenta)
 forma=(o,g)=>{const a=g.attributes;let n=0;for(const k in a){const t=a[k];n+=t.version===undefined?t.data.version:t.version}if(g.index)n+=g.index.version;if(o.isInstancedMesh)n+=o.instanceMatrix.version+o.count*.001+(o.instanceColor?o.instanceColor.version:0);if(!g.userData.lod){const r=g.drawRange;n+=r.start*.0137+(r.count===Infinity?0:r.count*.00091+.5)}return n},
 // la caja de una malla, en sus coordenadas
 _b=new THREE.Box3(),_m=new THREE.Matrix4(),caja=(o,g,s)=>{const h=o.userData.cjt;if(Array.isArray(h))return h;if(o.isSprite){const e=o.matrixWorld.elements,a=Math.hypot(e[0],e[1],e[2])||1,b=Math.hypot(e[4],e[5],e[6])||1,c=Math.hypot(e[8],e[9],e[10])||1,R_=Math.hypot(a,b)*(.5+Math.hypot(o.center.x-.5,o.center.y-.5));return [-R_/a,-R_/b,-R_/c,R_/a,R_/b,R_/c]}const p=g.attributes.position,pv=p?p.version===undefined?p.data.version:p.version:0;if(!g.boundingBox||s.pv!==pv&&s.pv!==-1)g.computeBoundingBox();s.pv=pv;const b=g.boundingBox;if(!o.isInstancedMesh){const h=!o.frustumCulled&&o.material.isShaderMaterial&&b.max.x>=b.min.x?.005:0;return [b.min.x-h,b.min.y-h,b.min.z-h,b.max.x+h,b.max.y+h,b.max.z+h]}
  const c=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let i=0;i<o.count;i++){o.getMatrixAt(i,_m);_b.copy(b).applyMatrix4(_m);if(_b.max.x<_b.min.x)continue;c[0]=Math.min(c[0],_b.min.x);c[1]=Math.min(c[1],_b.min.y);c[2]=Math.min(c[2],_b.min.z);c[3]=Math.max(c[3],_b.max.x);c[4]=Math.max(c[4],_b.max.y);c[5]=Math.max(c[5],_b.max.z)}return c},
 // se fía de la caja: la de una malla que no se recorta nunca puede no ser la suya, si la mueve su propio programa. En las láminas que van por encima (pulsos, signos), ese programa las aparta unos milímetros, y se le da ese margen
 fia=o=>{if(o.frustumCulled||o.userData.cjt||o.isInstancedMesh)return true;const m=o.material;return !m.isShaderMaterial||m.transparent&&m.depthWrite===false||/\*\s*vec4\(position,1\.?0?\)/.test(m.vertexShader)},
 baja=(o,go,u)=>{if(o.visible===false)return;if(o.isGroup){if(o.layers.mask&1)go=o.renderOrder}else if(o.isMesh||o.isLine||o.isPoints||o.isSprite){const m=Array.isArray(o.material)?o.material[0]:o.material;if(m&&m.visible!==false&&o.geometry){if(!u)u=o;
    const g=o.geometry,M=o.matrixWorld.elements,e=mate(m),fv=forma(o,g);let s=o.__tz,c=0;if(!s)s=o.__tz={f:0,m:new Float32Array(16),b:null,g:null,fv:NaN,mt:null,pv:-1,u:null,go:0,x:0,y:0,r:-1,mar:4};
    if(s.f!==nv-1)c=8;else{const a=s.m;for(let i=0;i<16;i++)if(Math.abs(a[i]-M[i])>1.5e-6){c|=1;break}if(s.g!==g||s.fv!==fv)c|=2;if(s.mt!==m||e.f===nv)c|=4}
    if(c){const h={o,c,m0:null,b0:null,m1:s.m,b1:null,k:o.layers.mask,mar:e.mar};if(c&8){s.pv=-1}else{h.b0=s.b;h.m0=c&1?s.m.slice():s.m}if(c&11)s.m.set(M);if(c&10||!s.b||o.isSprite)s.b=caja(o,g,s);h.b1=s.b;s.r=-1;CH.push(h)}
    s.f=nv;s.g=g;s.fv=fv;s.mt=m;s.u=u;s.go=go;s.mar=e.mar;VL.push(o);if(e.re)RE.push(o)}}
  const c=o.children;for(let i=0,l=c.length;i<l;i++)baja(c[i],go,u)},
 // recorre lo que se ve y deja en CH lo que ha cambiado; tur: queda por poner al día, por turnos, un cambio suave
 mira=()=>{nv++;CH=[];RE=[];const t=VA;VA=VL;VL=t;VL.length=0;for(let i=0;i<UL.length;i++){const e=UL[i];if(!e.x&&dif(e,e.u.value)){e.f=nv;if(e.s)tur=6}}for(const o of SC.children)baja(o,0,null);
  for(const o of VA){const s=o.__tz;if(s.f===nv-1)CH.push({o,c:16,m0:s.m,b0:s.b,m1:null,b1:null,k:o.layers.mask,mar:s.mar})}};
 let CZ=[],tur=0,nt=0,cnt=0,tM=0,REB_=null;const MVS=[]; // cnt: cuántos dibujos seguidos lleva moviéndose algo que da sombra; MVS: dónde está; REB_: lo que la recibe

 /* ---------- qué parte de la imagen ocupa ---------- */
 // rectángulo que encierra la caja b puesta con la matriz m: [x0, y0, x1, y1], en puntos del lienzo; null: no se ve; 0: llega hasta la cámara
 const rect=(b,m,mar)=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,d=0;for(let i=0;i<8;i++){const x=b[i&1?3:0],y=b[i&2?4:1],z=b[i&4?5:2],X=m[0]*x+m[4]*y+m[8]*z+m[12],Y=m[1]*x+m[5]*y+m[9]*z+m[13],T=m[2]*x+m[6]*y+m[10]*z+m[14],w=E[3]*X+E[7]*Y+E[11]*T+E[15];if(!(w>.03)){d++;continue}const p=(E[0]*X+E[4]*Y+E[8]*T+E[12])/w,r=(E[1]*X+E[5]*Y+E[9]*T+E[13])/w;if(p<x0)x0=p;if(p>x1)x1=p;if(r<y0)y0=r;if(r>y1)y1=r}
  if(d===8)return null;if(d)return 0;return corta([(x0*.5+.5)*W-mar,(.5-y1*.5)*H-mar,(x1*.5+.5)*W+mar,(.5-y0*.5)*H+mar])},
 corta=r=>{r[0]=Math.max(0,r[0]);r[1]=Math.max(0,r[1]);r[2]=Math.min(W,r[2]);r[3]=Math.min(H,r[3]);return r[2]-r[0]>.5&&r[3]-r[1]>.5?r:null},
 ar=r=>(r[2]-r[0])*(r[3]-r[1]),uno=(a,b)=>[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[2],b[2]),Math.max(a[3],b[3])],toca=(a,b)=>a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3],
 // añade r a la lista L, junto con los que le quedan cerca: cada trozo de más también cuesta (CO, en puntos)
 mete=(L,r)=>{for(let i=0;i<L.length;i++){const a=uno(L[i],r);if(ar(a)<=ar(L[i])+ar(r)+CO){L.splice(i,1);return mete(L,a)}}L.push(r);if(L.length>7){let b=1e12,m=null;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const d=ar(uno(L[i],L[j]))-ar(L[i])-ar(L[j]);if(d<b){b=d;m=[i,j]}}const a=uno(L[m[0]],L[m[1]]);L.splice(m[1],1);L.splice(m[0],1);return mete(L,a)}return L},
 // la sombra de una esfera (centro c, radio r) en la mesa y en la pared, para las direcciones de las que llega más luz; solo si se llega a notar
 PL=[{O:V3(TBL.x0,0,TBL.z0),A:V3(1,0,0),B:V3(0,0,1),N:V3(0,1,0),a:TBL.x1-TBL.x0,b:TBL.z1-TBL.z0,ym:-2},...(SCN.sinPared?[]:[{O:V3(ROOM.p[0],ROOM.p[2],ROOM.a[2]),A:V3(1,0,0),B:V3(0,1,0),N:V3(0,0,1),a:ROOM.p[1]-ROOM.p[0],b:ROOM.p[3]-ROOM.p[2],ym:0}])],lum=c=>.2126*c[0]+.7152*c[1]+.0722*c[2],DS=(BAKE.J||[]).slice(0,COARSE?3:5),
 sombra=(c,r,L)=>{for(const P of PL){const h=v.copy(c).sub(P.O).dot(P.N);if(h<-r)continue;let t=0;for(const e of BAKE.J)t+=lum(e.c)*Math.max(0,e.d.dot(P.N));for(const e of DS){const k=e.d.dot(P.N);if(k<.2||e.d.y<P.ym)continue;const l=Math.max(0,h)/k,pe=l*e.t*.6,f=lum(e.c)*k/t*(r/(r+pe))**2;if(f<.014)continue;
   v.copy(c).addScaledVector(e.d,-l).sub(P.O);const R_=(r+pe*.6)/k,x=v.dot(P.A),y=v.dot(P.B),x0=Math.max(0,x-R_),x1=Math.min(P.a,x+R_),y0=Math.max(0,y-R_),y1=Math.min(P.b,y+R_);if(x1<=x0||y1<=y0)continue;
   const b=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(const [i,j] of[[x0,y0],[x1,y1]]){v.copy(P.O).addScaledVector(P.A,i).addScaledVector(P.B,j);b[0]=Math.min(b[0],v.x);b[1]=Math.min(b[1],v.y);b[2]=Math.min(b[2],v.z);b[3]=Math.max(b[3],v.x);b[4]=Math.max(b[4],v.y);b[5]=Math.max(b[5],v.z)}const q=rect(b,I16,4);if(q===0)return false;if(q)L.push(q)}}return true},
 I16=new THREE.Matrix4().elements,ESP=new THREE.Matrix4().makeScale(1,-1,1),_e=new THREE.Matrix4(),
 cen=(b,m,o)=>o.set((b[0]+b[3])/2,(b[1]+b[4])/2,(b[2]+b[5])/2).applyMatrix4(_m.fromArray(m)),rad=(b,m)=>Math.hypot(b[3]-b[0],b[4]-b[1],b[5]-b[2])/2*Math.hypot(m[0],m[1],m[2]),c0=V3(),c1=V3(),
 alt=(b,m)=>{let a=1e9,c=-1e9;for(let i=0;i<8;i++){const y=m[1]*b[i&1?3:0]+m[5]*b[i&2?4:1]+m[9]*b[i&4?5:2]+m[13];a=Math.min(a,y);c=Math.max(c,y)}return [a,c]};
 // los rectángulos que hay que rehacer, o null si es mejor la imagen entera. mv: se ha movido algo que da sombra; rf: cambia el reflejo de la mesa
 let mv=false,rf=false;const no=(m,o)=>{TZ.mot=m;TZ.por=o||null;return null},zonas=()=>{TZ.mot='';mv=rf=false;MVS.length=0;const L=[];if(TZ.todo&&TZ.todo())return no('pedido');
  for(const h of CZ){if(!(h.k&65))continue;if(!fia(h.o))return no('sin caja',h.o);for(const [b,m] of[[h.b0,h.m0],[h.b1,h.m1]]){if(!b||b[3]<b[0])continue;const r=rect(b,m,h.mar);if(r===0)return no('cerca',h.o);if(r){if(h.c&25&&h.k&2){const m=Math.max(4,Math.min(40,.18*Math.max(r[2]-r[0],r[3]-r[1])));corta([0,1,2,3].reduce((a,i)=>(a[i]+=i<2?-m:m,a),r))}mete(L,r)}if(h.c===4||h.c===2)break} // la que da sombra, con un margen: la que deja justo al lado
   // su sombra, si cambia de sitio o de forma: un mando redondo que gira donde está da siempre la misma
   if(h.c&25&&h.k&2){const a=h.b0||h.b1,d=h.m0||h.m1,r=rad(a,d);cen(a,d,c0);let n=!!(h.c&24);if(h.c&1){cen(h.b1,h.m1,c1);const e=c0.distanceTo(c1);n=e>3e-4||r>.03}mv=true;if(n){resto=true;MVS.push(c0.clone(),r);if(!sombra(c0,r,S_)||h.c&1&&!sombra(c1,r,S_))return no('sombra',h.o)}}
   if(h.c&25&&h.k&1&&!h.o.material.transparent)for(const [b,m] of[[h.b0,h.m0],[h.b1,h.m1]])if(b){const [y0,y1]=alt(b,m);if(y0<.10&&y1>0){const r=rect(b,_e.multiplyMatrices(ESP,_m.fromArray(m)).elements,10);if(r){rf=true;S_.push(r)}}}}
  for(const r of S_)mete(L,r);S_.length=0;
  // lo que refracta enseña, desviado, lo que tiene cerca: si se toca, entero
  for(const o of RE){const r=rect(o.__tz.b,o.__tz.m,4);if(r===0){if(L.length)return no('refracta',o)}else if(r&&L.some(a=>toca(a,r)))mete(L,r)}
  let a=0;for(const r of L)a+=ar(r);TZ.a=a/(W*H);return a>.5*W*H?no('mucho '+Math.round(100*TZ.a)+'%',mayor()):L},S_=[],mayor=()=>{let b=null,m=-1;for(const h of CH)for(const [c,d] of[[h.b0,h.m0],[h.b1,h.m1]])if(c&&h.k&65){const q=rect(c,d,0),a=q?ar(q):0;if(a>m){m=a;b=h.o}}return b};

 // lo que puede recibir la sombra de lo que se mueve, aparte de la mesa y la pared, que van con ella: sus rectángulos
 const reciben=()=>{const L=[],c=V3(),q=V3();for(const o of VL){const s=o.__tz;if(!(o.layers.mask&1)||!s.b||s.b[3]<s.b[0]||o.material.transparent)continue;const r=rad(s.b,s.m);cen(s.b,s.m,c);let d=false;for(let i=0;i<MVS.length&&!d;i+=2)for(const e of DS){q.copy(MVS[i]).sub(c);const t=q.dot(e.d),R_=MVS[i+1]+r;if(t<-R_)continue;if(q.addScaledVector(e.d,-t).length()<R_){d=true;break}}if(!d)continue;const a=rect(s.b,s.m,2);if(a&&ar(a)<.35*W*H)mete(L,a)}return L};

 /* ---------- dibujar un trozo ---------- */
 // dónde cae cada malla en la imagen, con su radio: para dar a la tarjeta solo las de cada trozo
 let pk='';const situa=()=>{const k=KM.elements.join()+KP.elements[0]+W+'x'+H,f=E[5]; // f no vale con la vista girada: se toma de la proyección
  const g=CAM.projectionMatrix.elements[5]*H/2;if(k!==pk){pk=k;for(const o of VL)o.__tz.r=-1}for(const o of VL){const s=o.__tz;if(s.r>=0)continue;if(!o.frustumCulled||!s.b||s.b[3]<s.b[0]){s.r=1e9;s.x=s.y=0;continue}const r=rad(s.b,s.m);cen(s.b,s.m,v);const w=E[3]*v.x+E[7]*v.y+E[11]*v.z+E[15];if(w<r+.03){if(w<-r){s.r=0;s.x=s.y=-1e9}else{s.r=1e9;s.x=s.y=0}continue}s.x=((E[0]*v.x+E[4]*v.y+E[8]*v.z+E[12])/w*.5+.5)*W;s.y=(.5-(E[1]*v.x+E[5]*v.y+E[9]*v.z+E[13])/w*.5)*H;s.r=r*g/(w-r)*1.05+2}},
 GP=new Map();let qn=0;const lista=t=>{qn++;const L=[];let n=0,z=0;for(const g of GP.values())g.children=[];const [X,Y,w,h]=t;for(const o of VL){const s=o.__tz;if(s.x+s.r<X||s.x-s.r>X+w||s.y+s.r<Y||s.y-s.r>Y+h)continue;if(o.layers.mask&64)z++;const u=s.u;if(u.__tz.q===qn)continue;u.__tz.q=qn;let g=GP.get(s.go);if(!g){g=new THREE.Group();g.renderOrder=s.go;g.matrixAutoUpdate=false;GP.set(s.go,g)}g.children.push(u);n++}
  for(const g of GP.values())if(g.children.length)L.push([g,g.children]);return {L,z,n}},
 // redondea el rectángulo, para que las salas se aprovechen de un fotograma a otro
 redo=r=>{const x=Math.floor(r[0]),y=Math.floor(r[1]),w=Math.min(W,Math.ceil((r[2]-x)/32-1e-4)*32),h=Math.min(H,Math.ceil((r[3]-y)/32-1e-4)*32);return [Math.max(0,Math.min(W-w,x)),Math.max(0,Math.min(H-h,y)),w,h]},
 SA=[],sala=(w,h)=>{const k='pan'+w+'x'+h,i=SA.indexOf(k);if(i>=0)SA.splice(i,1);SA.push(k);if(SA.length>12){const z=SA.shift();if(SAL[z]){SAL[z].dispose();delete SAL[z]}}return k},
 NO4=new THREE.Vector4();NO4.set=()=>NO4;
 // la segunda pasada, sobre lo opaco, que ya está en r. P: la proyección de la imagen entera
 const encima=(cam,r,P)=>{const bg=SC.background,ac=R3.autoClear,L0=cam.layers.mask;WET.u.uOr.value=0;WET.u.uCm.value.setFromMatrixPosition(CAM.matrixWorld);CAM.getWorldDirection(WET.u.uVd.value);WET.u.tBg.value=OP?OP.texture:null;WET.u.uVP.value.multiplyMatrices(P,CAM.matrixWorldInverse);R3.setRenderTarget(r);SC.background=null;R3.autoClear=false;cam.layers.mask=64;R3.render(SC,cam);SC.background=bg;R3.autoClear=ac;cam.layers.mask=L0;R3.setRenderTarget(null);return r.texture},
 // el trozo t, con la imagen corrida (x, y) dentro del punto
 trz=(t,x,y)=>{const [X,Y,w,h]=t,pr=R3.getPixelRatio(),k=sala(w,h),n0=WET.n,l=t.l||(t.l=lista(t)),sc=SC.children;PC.setViewOffset(W,H,X-x,Y-y,w,h);if(!TZ.sinLista)SC.children=l.L.map(([g,c])=>{g.children=c;return g});WET.n=0;let a;try{a=drawView(PC,{x:0,y:0,w:(w+.02)/pr,h:(h+.02)/pr,sala:k},1,0);WET.n=n0;const r=SAL[k];
   if(OP&&(l.z||RE.length)){mC.uniforms.a.value=a;zona(OP,t);en(OP,mC);zona(OP)}
   if(l.z){P1.copy(CAM.projectionMatrix);const e=P1.elements;e[8]-=2*x/W;e[9]+=2*y/H;a=encima(PC,r,P1)}}finally{SC.children=sc;WET.n=n0}return a},
 // f, con la cámara de los trozos en su sitio y el mismo detalle que la imagen afinada
 con=f=>{PC.fov=CAM.fov;PC.aspect=CAM.aspect;PC.near=CAM.near;PC.far=CAM.far;PC.zoom=CAM.zoom;PC.position.copy(CAM.position);PC.quaternion.copy(CAM.quaternion);LODV.a=2*Math.tan(CAM.fov*Math.PI/360)/H;LODV.k=1.2;R3.setClearColor(SC.background,1);const au=SC.autoUpdate,iw=uD.uIW.value;SC.autoUpdate=false;uD.uIW.value=NO4;FIN.value=1;try{situa();f()}finally{FIN.value=0;uD.uIW.value=iw;SC.autoUpdate=au}},
 suma=(r,a,k)=>{mA.uniforms.a.value=a;mA.uniforms.k.value=k;en(r,mA)},pone=(r,a,d)=>{mW.uniforms.a.value=a;mW.uniforms.d.value=d;en(r,mW)};
 // la escena entera; con OP, guardando de paso lo opaco
 const entera=()=>{TZ.n.e++;let t;if(RE.length){if(!OP)OP=rt(THREE.UnsignedByteType);const n0=WET.n;WET.n=0;try{t=drawView(CAM,null,1,0)}finally{WET.n=n0}mC.uniforms.a.value=t;en(OP,mC);SC.autoUpdate=false;t=encima(CAM,SAL.g,CAM.projectionMatrix);SC.autoUpdate=true}else t=drawView(CAM,null);return t};

 /* ---------- lo que va por encima ---------- */
 // EV: las láminas transparentes que están cambiando. No están en la imagen guardada: se dibujan en SAL.g, sobre nada, con la profundidad que dejó ahí la escena (hz: sigue valiendo), y se ponen encima. Al parar, vuelven a la imagen guardada y se afinan con ella. sinEV: se ha movido algo opaco hace poco, y lo que puede quedar detrás va como siempre
 const EV=new Set(),lam=(o,m)=>!Array.isArray(m)&&m.transparent&&m.depthWrite===false&&!m.stencilWrite&&(o.layers.mask&67)===1&&(m.blending===1||m.blending===2||m.blending===5&&m.blendEquation===100&&m.blendSrc===201&&m.blendDst===205)&&!MM.get(m).re;let hz=false,sinEV=0;
 const rc=s=>s.rn===nv?s.rc:(s.rn=nv,s.rc=!s.b||s.b[3]<s.b[0]?null:rect(s.b,s.m,2)),lj=s=>{cen(s.b,s.m,v);return E[3]*v.x+E[7]*v.y+E[11]*v.z+E[15]},
 // ¿hay algo que se dibuje después que o y caiga en el mismo sitio? C: las que también irían encima; en J_ se apuntan las láminas quietas que tendrían que ir con ella (una letra delante de unas líneas de campo)
 tapado=(o,C,J_)=>{const s=o.__tz,a=rc(s);if(!a)return a===0;let z=null;for(const q of VL){if(q===o||EV.has(q)||C.has(q))continue;const l=q.layers.mask,t=q.__tz,m=q.material;if(!(l&64)){if(!(l&1)||!m.transparent||t.go<s.go||t.go===s.go&&q.renderOrder<o.renderOrder)continue;if(t.go===s.go&&q.renderOrder===o.renderOrder){if(z===null)z=lj(s);if(!t.b||lj(t)>=z)continue}}const b=rc(t);if(b===0||b&&toca(a,b)){if(l&64||!lam(q,m)||!fia(q)||sinEV&&m.depthTest!==false)return true;J_.add(q)}}return false},
 // reparte los cambios: CZ, los que hay que llevar a la imagen guardada
 capas=()=>{PV.multiplyMatrices(CAM.projectionMatrix,CAM.matrixWorldInverse);const C=new Set();let op=false;CZ=[];for(const h of CH){const o=h.o,m=o.material;if(h.c&16){if(!EV.delete(o))CZ.push(h);if(h.k&1&&!m.transparent)op=true}else if(EV.has(o))continue;else if(fia(o)&&lam(o,m))C.add(o);else{CZ.push(h);if(h.c&11&&h.k&1&&!m.transparent)op=true}}
  if(op){hz=false;sinEV=8}else if(sinEV>0)sinEV--;if(sinEV)for(const o of[...EV,...C])if(o.material.depthTest!==false){C.delete(o);if(EV.delete(o))CZ.push({o,c:8,m0:null,b0:null,m1:o.__tz.m,b1:o.__tz.b,k:o.layers.mask,mar:o.__tz.mar})}
  {const NO=new Set();for(let i=0,d=true;d&&i<9;i++){d=false;for(const o of[...C]){const N_=new Set();let b=tapado(o,C,N_);for(const q of N_)if(NO.has(q))b=true;if(b){C.delete(o);NO.add(o);d=true}else for(const q of N_){C.add(q);d=true}}}}
  for(const h of CH)if(!(h.c&16)&&!EV.has(h.o)&&lam(h.o,h.o.material)&&!CZ.some(q=>q.o===h.o)){if(C.has(h.o)){if(h.b0)CZ.push({o:h.o,c:16,m0:h.m0,b0:h.b0,m1:null,b1:null,k:h.k,mar:h.mar})}else CZ.push(h)}for(const o of C){EV.add(o);const t=o.__tz;if(!CH.some(h=>h.o===o))CZ.push({o,c:16,m0:t.m,b0:t.b,m1:null,b1:null,k:o.layers.mask,mar:t.mar})}},
 oculta=f=>{for(const o of EV){o.__lm=o.layers.mask;o.layers.mask=0}try{return f()}finally{for(const o of EV)o.layers.mask=o.__lm}},
 encimaEV=()=>{let z=false;for(const o of EV)if(o.material.depthTest!==false)z=true;if(!SAL.g||SAL.g.width!==W||SAL.g.height!==H||!hz&&z){oculta(entera);hz=true}
  const r=SAL.g,bg=SC.background,ch=SC.children,ac=R3.autoClear,au=SC.autoUpdate,L0=CAM.layers.mask,cc=R3.getClearColor(new THREE.Color()),ca=R3.getClearAlpha(),G=new Map(),AD=new Set(),HI=[];
  for(const o of EV){const k=o.__tz.go;let g=G.get(k);if(!g){g=new THREE.Group();g.renderOrder=k;g.matrixAutoUpdate=false;G.set(k,g)}g.children.push(o);HI.push(o.children);o.children=[];if(o.material.blending===2)AD.add(o.material)}
  for(const m of AD){m.blending=5;m.blendEquation=100;m.blendSrc=m.premultipliedAlpha?201:204;m.blendDst=201;m.blendSrcAlpha=200;m.blendDstAlpha=201}
  WET.u.uOr.value=0;WET.u.uCm.value.setFromMatrixPosition(CAM.matrixWorld);CAM.getWorldDirection(WET.u.uVd.value);R3.setRenderTarget(r);R3.setClearColor(0,0);R3.clear(true,false,false);SC.background=null;R3.autoClear=false;SC.autoUpdate=false;SC.children=[...G.values()];CAM.layers.mask=1;
  try{R3.render(SC,CAM)}finally{for(const m of AD){m.blending=2;m.blendSrc=204;m.blendDst=205;m.blendSrcAlpha=m.blendDstAlpha=null}let i=0;for(const o of EV)o.children=HI[i++];CAM.layers.mask=L0;SC.children=ch;SC.background=bg;SC.autoUpdate=au;R3.autoClear=ac;R3.setRenderTarget(null);R3.setClearColor(cc,ca)}TZ.n.v=(TZ.n.v||0)+1;return r.texture};

 /* ---------- el dibujo de cada fotograma ---------- */
 A.pres=(k=1)=>{uFO.esc.value.set(box.clientWidth/128,box.clientHeight/128);mP.uniforms.a.value=R.texture;mP.uniforms.b.value=k<1?R2.texture:R.texture;mP.uniforms.k.value=k;if(k<1){DF=null;quad(mP);return}
  if(!F)F=rt(THREE.UnsignedByteType);zona(F);let a=0;if(DF)for(const t of DF)a+=(t[2]+2)*(t[3]+2);if(!DF||a>.6*W*H)en(F,mP);else for(const [x,y,w,h] of DF){F.scissor.set(x-1,H-y-h-1,w+2,h+2);F.scissorTest=true;en(F,mP);F.scissorTest=false}DF=[];if(EV.size){const t=encimaEV();mE.uniforms.a.value=F.texture;mE.uniforms.b.value=t;quad(mE)}else{mC.uniforms.a.value=F.texture;quad(mC)}};
 A.pega=r=>{mG.uniforms.a.value=r.t;R3.setViewport(r.x,r.y,r.w,r.h);quad(mG);R3.setViewport(0,0,box.clientWidth,box.clientHeight)};
 // ¿sigue la luz de lo fijo como en el último dibujo?
 let bk=-1,gr=0;const luzI=()=>{const k=BAKE.done*1e4+(BAKE.busy?BAKE.k:0),d=k!==bk;bk=k;return !d},hueco=()=>{const d=BAKE.done;BAKE.done=0;try{BAKE.mueve()}finally{BAKE.done=d}};
 const fin=()=>{if(A.f>0){A.f=0;const t=R;R=R2;R2=t;DF=null;fino=true;resto=false;PEN.length=0}}; // estaba fundiendo la imagen afinada con la de antes: se queda ya con ella
 let fundir=0;
 A.vista=()=>{mide();fin();SC.updateMatrixWorld();const cq=KM.equals(CAM.matrixWorld)&&KP.equals(CAM.projectionMatrix);KM.copy(CAM.matrixWorld);KP.copy(CAM.projectionMatrix);const li=luzI();
  // la vista se está moviendo: la escena entera, sin más
  if(!cq||!TZ.on||!BAKE.done){va=hz=false;sucio=true;TZ.n.e++;const t=drawView(CAM,null);uFO.esc.value.set(box.clientWidth/128,box.clientHeight/128);mV.uniforms.a.value=t;quad(mV);return}
  hueco();mira();capas();const L=sucio||!li?null:zonas();if(sucio||!li)for(const s of SL)s.d=true;else marca();sucio=false;
  if(L&&va){if(parte(L))return}
  // entera: si lo que cambia es poco, se guarda lo que hace falta para seguir por trozos
  const po=!!L||gr++>20;if(po)gr=0;va=false;if(!po&&L===null&&CH.length){TZ.n.e++;const t=drawView(CAM,null);uFO.esc.value.set(box.clientWidth/128,box.clientHeight/128);mV.uniforms.a.value=t;quad(mV);return}
  guarda();A.pres(1)};A.propia=A.vista;
 let sucio=true;const guarda=()=>{const t=oculta(entera);hz=true;pone(R,t,0);DF=null;va=true;fino=false;resto=false;PEN.length=0;tur=0};
 const parte=L=>{TZ.n.p++;const T=L.map(redo);if(mv)BAKE.mueve();if(rf)reflejo();if(tur>0){tur--;fino=false;const i=nt++%6,w=Math.ceil(W/3),h=Math.ceil(H/2);T.push([i%3*w,i>2?H-h:0,Math.min(w,W-i%3*w),h])}
  else{const t=performance.now();cnt=MVS.length?t-tM<400?cnt+1:1:cnt;if(MVS.length){tM=t;if(cnt>24){if(!REB_||cnt%90===25)REB_=reciben();for(let j=0;j<12;j++){const i=nt++%12,w=Math.ceil(W/4),h=Math.ceil(H/3),c=[i%4*w,(i>>2)*h,Math.min(W,(i%4+1)*w),Math.min(H,((i>>2)+1)*h)];let u=null;for(const q of REB_)if(toca(q,c)){const d=[Math.max(q[0],c[0]),Math.max(q[1],c[1]),Math.min(q[2],c[2]),Math.min(q[3],c[3])];u=u?uno(u,d):d}if(u){T.push(redo(u));break}}}}}
  oculta(()=>con(()=>{for(const t of T){const a=trz(t,0,0);zona(R,t);pone(R,a,0);zona(R);if(DF)DF.push(t)}}));for(const t of T)mete(PEN,[t[0],t[1],t[0]+t[2],t[1]+t[3]]);let a=0;for(const r of PEN)a+=ar(r);if(a>.5*W*H){fino=false;PEN.length=0}TZ.u=T;A.pres(1);return true};
 /* ---------- con todo quieto, se afina ---------- */
 // Primero, lo que se ha tocado; después, si también han cambiado la luz o el reflejo de lo demás, la imagen entera, en R2, y se pasa de una a otra poco a poco. Si entretanto cambia algo, se sigue sobre la que se ve
 const ACU=[];let ia=0,TA=null;A.listo=true;A.ok=false;A.f=0;
 A.reset=now=>{A.k=0;A.t=now;ia=0;TA=null};
 A.step=now=>{if(!A.on||A.k<0)return false;if(typeof REF!=='undefined'&&REF&&va&&A.k===0){REF=false;A.parche();return true}if(now-A.t<170)return true;mide();camSet();CAM.updateMatrixWorld();
  if(!va){SC.updateMatrixWorld();KM.copy(CAM.matrixWorld);KP.copy(CAM.projectionMatrix);luzI();hueco();mira();EV.clear();for(const s of SL)s.d=true;sucio=false;RF.v=0;guarda();A.pres(1);INS.v=-1;insDraw();return true}
  // lo que iba por encima vuelve a la imagen guardada
  if(EV.size){PV.multiplyMatrices(CAM.projectionMatrix,CAM.matrixWorldInverse);const L=[];let c=false;for(const o of EV){const r=rect(o.__tz.b,o.__tz.m,o.__tz.mar);if(r===0)c=true;else if(r)mete(L,r)}EV.clear();MVS.length=0;if(c){va=false;return true}parte(L);return true}
  if(fino&&PEN.length||TA){if(!TA){TA=PEN.map(redo);if(mv)BAKE.mueve()}let a=0;for(const t of TA)a+=t[2]*t[3];const n=Math.max(1,Math.min(4,Math.round(.16*W*H/a)));
   con(()=>{for(let c=0;c<n&&ia<N;c++,ia++)TA.forEach((t,j)=>{let r=ACU[j];if(!r||r.width!==t[2]||r.height!==t[3]){if(r)r.dispose();r=ACU[j]=rt(0,t[2],t[3])}if(!ia)vacia(r);suma(r,trz(t,...J(ia)),1/N)})});
   if(ia>=N){TA.forEach((t,j)=>{mD.uniforms.a.value=ACU[j].texture;mD.uniforms.k.value=mD.uniforms.d.value=1;zona(R,t);en(R,mD);zona(R);if(DF)DF.push(t)});ia=0;TA=null;PEN.length=0;A.pres(1);insDraw();if(!resto){A.ok=true;A.k=-1;return false}A.t=now+600}return true}
  if(!fino||resto){if(A.k===0){BAKE.mueve();RF.v=0;reflejo();vacia(R2)}
   if(A.k>=N){A.f=Math.min(1,A.f+.16);A.pres(A.f);if(A.f>=1){fin();for(const s of SL)s.d=true;INS.v=-1;insDraw();A.ok=true;A.k=-1;return false}insDraw();return true}
   const [x,y]=J(A.k++),e=CAM.projectionMatrix.elements;P0.copy(CAM.projectionMatrix);e[8]-=2*x/W;e[9]+=2*y/H;FIN.value=1;hz=false;const t=drawView(CAM,null,1,64,true);FIN.value=0;CAM.projectionMatrix.copy(P0);suma(R2,t,1/N);return true}
  A.ok=true;A.k=-1;return false};
 // solo ha cambiado una pantalla (refresca): si hace rato del último cambio, sale ya afinada; si cambia sin parar, con una imagen, y se afina al quedarse quieta
 A.parche=()=>{if(!va){dirty=true;return}mide();fin();camSet();CAM.updateMatrixWorld();SC.updateMatrixWorld();if(!KM.equals(CAM.matrixWorld)||!KP.equals(CAM.projectionMatrix)){dirty=true;return}hueco();mira();capas();const L=zonas();if(!L){dirty=true;sucio=true;return}marca();if(typeof PAN==='object')PAN.c.clear();const t=performance.now(),s=t-tC>110;tC=t;if(L.length||tur)parte(L);else A.pres(1);if(SL.some(s=>s.d))INS.v=-1;insDraw();A.ok=false;A.k=-1;A.reset(s?t-171:t)};A.trozos=()=>false;

 /* ---------- los recuadros ---------- */
 // Un recuadro solo se rehace si cambia algo de lo que enseña. SL: cómo estaba cada uno la última vez; d: ha cambiado algo suyo
 const SL=[],VS={},c8=V3(),caW=h=>{if(h.w)return h.w;const a=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(const [b,m] of[[h.b0,h.m0],[h.b1,h.m1]])if(b&&b[3]>=b[0])for(let i=0;i<8;i++){const x=b[i&1?3:0],y=b[i&2?4:1],z=b[i&4?5:2];for(let j=0;j<3;j++){const p=m[j]*x+m[4+j]*y+m[8+j]*z+m[12+j];if(p<a[j])a[j]=p;if(p>a[3+j])a[3+j]=p}}return h.w=a},
 marca=()=>{for(const s of SL){if(s.d)continue;for(const h of CH){if(!fia(h.o)){s.d=true;break}const a=caW(h);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<8;i++){c8.set(a[i&1?3:0],a[i&2?4:1],a[i&4?5:2]).sub(s.c);const x=c8.dot(s.x),y=c8.dot(s.y),z=c8.dot(s.z);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);z0=Math.min(z0,z);z1=Math.max(z1,z)}if(x0<s.w&&x1>-s.w&&y0<s.h&&y1>-s.h&&z0<s.f&&z1>-s.n){s.d=true;break}}}};
 drawView=(f=>function(cam,q_,...a){const k=q_?q_.sala||'r0':'g';VS[k]=(VS[k]||0)+1;return f(cam,q_,...a)})(drawView);
 drawOrtho=(f=>function(q,cen,dir,up,sx,o={}){const i=INS.L.length,z=q.el&&q.el._rz||{z:1,x:0,y:0},s=SL[i],k=[q.w,q.h,cen.x,cen.y,cen.z,dir.x,dir.y,dir.z,up.x,up.y,up.z,sx,o.near,o.far,o.mk,o.wk,o.sy,o.bg&&o.bg.getHex(),z.z,z.x,z.y,R3.getPixelRatio()].join();
  if(TZ.on&&s&&s.k===k&&!s.d&&s.v===VS['r'+i]){if(RECU.on&&q.el)RECU.pon(q.el,cen,dir,sx,o);const r=s.r;r.x=q.x;r.y=box.clientHeight-q.y-q.h;INS.L.push(r);AFI.pega(r);return}
  f(q,cen,dir,up,sx,o);const r=INS.L[i];if(!r||s&&s.r===r)return;SL[i]={k,r,d:false,v:VS['r'+i],c:cen.clone(),x:dir.clone().cross(up).normalize(),y:up.clone(),z:dir.clone(),w:sx/2,h:sx/2*q.h/q.w,n:o.near??.4,f:o.far??.4}})(drawOrtho);
 insDraw=(f=>function(){if(INS.v===VRS&&SL.some(s=>s.d))INS.v=-1;return f.apply(this,arguments)})(insDraw);
 TZ.ver=()=>({W,H,va,fino,resto,PEN:PEN.length,pen:PEN.map(r=>r.map(Math.round)),CH:CH.length,VL:VL.length,UL:UL.length,MM:MM.size,RE:RE.length,a:TZ.a,por:TZ.por&&[TZ.por.userData.k||TZ.por.name||'',TZ.por.material.type,TZ.por.material.userData.o&&TZ.por.material.userData.o.id||'',(TZ.por.geometry.attributes.position||{}).count].join(' '),mot:TZ.mot,EV:EV.size,sinEV,T:TZ.u});TZ.ch=()=>CH;TZ.zonas=zonas;TZ.img=()=>R;TZ.fin=d=>{if(d)DF=null;A.pres(1);return F};TZ.guarda=()=>{guarda();A.pres(1)};A.TZ=TZ})();
