/* ================= más ligero, más claro y siempre nítido: ajustes de las prácticas de Cuántica sobre el motor común ================= */
// No cambia el código común: retoca, antes de que se compilen, los materiales y las funciones que el motor deja a la vista
const CUM={mesa:null,seg:false};
// 1. Grano y manchas de los materiales: se leen de una vez, en la cara que más mira hacia el punto (el motor lee las tres); donde cambia de cara, el relieve se apaga para que no se vea la junta
const CUTRI='vec4 tri(vec3 p,vec3 n){vec3 w=abs(n);float a=max(w.x,max(w.y,w.z)),b=w.x+w.y+w.z-a-min(w.x,min(w.y,w.z));return mix(vec4(.5,.5,0.,.5),texture2D(tN,w.x>=a?p.zy:w.y>=a?p.xz:p.xy),smoothstep(.0,.09,a-b));}';
function cuLigero(m){if(m.userData.cul||!m.onBeforeCompile)return m;m.userData.cul=true;const f=m.onBeforeCompile,k=m.customProgramCacheKey;m.onBeforeCompile=s=>{f(s);let t=s.fragmentShader;t=t.replace(/vec4 tri\(vec3 p,vec3 n\)\{[^}]*\}/,CUTRI);
  // el reflejo del tablero, con cinco lecturas en vez de nueve
  t=t.replace('for(int i=0;i<9;i++){float k=float(i)-4.;R+=textureLod(tRf,u+vec2((mod(float(i),2.)-.5)*.011,k*.0085),2.6+abs(k)*.22)*(.19-abs(k)*.0395);}','for(int i=0;i<5;i++){float k=(float(i)-2.)*1.9;R+=textureLod(tRf,u+vec2((mod(float(i),2.)-.5)*.011,k*.0085),2.9+abs(k)*.22)*(.306-abs(k)*.0560);}');
  s.fragmentShader=t};m.customProgramCacheKey=()=>k.call(m)+'|cu';return m}
for(const m of MATS)cuLigero(m);mat=(f=>function(...a){return cuLigero(f(...a))})(mat);
// 2. La mesa: madera clara laminada, con su veta y su poro. BANCO ya existe; su material se compila más tarde
{let q=null;BANCO.traverse(o=>{if(o.isMesh&&o.renderOrder===-1)q=o});if(q){CUM.mesa=q;const o=q.material.userData.o,i=o.frag.indexOf('{vec2 p=vWP.xz;');if(i>0)o.frag=o.frag.slice(0,i)+`
{vec2 p=vWP.xz;vec4 g0=texture2D(tN,vec2(p.x*.42,p.y*1.9)+.13),g1=texture2D(tN,vec2(p.x*1.6+.4,p.y*17.)+g0.g*.05),g2=texture2D(tN,vec2(p.x*5.5+.2,p.y*96.));float px=fwidth(p.x)+fwidth(p.y),h=clamp((.0016/max(px,1e-6)-.4)/1.4,0.,1.),h1=clamp((.010/max(px,1e-6)-.5)/1.5,0.,1.);
float r=(p.y+(g0.g-.5)*.075+p.x*.018)*21.,q=fract(r),v=smoothstep(0.,.65,q)*(1.-smoothstep(.72,1.,q)),pr=smoothstep(.62,.86,g2.r)*h;v=mix(.45,v,h1);
diffuseColor.rgb*=mix(vec3(1.075,1.07,1.05),vec3(.865,.80,.715),clamp(v*.50+(g1.r-.5)*.70*h1+(g0.g-.5)*.35,0.,1.))*(1.-.22*pr);roughnessFactor=clamp(roughnessFactor+(g0.g-.5)*.18+(v-.4)*.06+pr*.12,.26,.8);}`}}
// 3. El fondo se pinta el último y solo donde se ve; los cantos lejanos de la mesa se funden con él
FON.renderOrder=100;FON.material.depthTest=true;if(CUM.mesa){CUM.mesa.renderOrder=50;CUM.mesa.material.transparent=false;CUM.mesa.material.alphaToCoverage=true}
uEN.uFb.value*=dk()?1.15:1.42;
{const e=document.querySelector('.foto');if(e){e.style.backgroundImage='radial-gradient(ellipse 86% 90% at 50% 46%,rgba(30,20,10,0) 62%,rgba(30,20,10,.10) 100%)'}}
// 4. Sin polvo gris encima de los aparatos
setTimeout(()=>{for(const m of MATS){const u=m.userData.u;if(u&&u.uDs)u.uDs.value*=.45}},0);
// 5. Nítido siempre: sin profundidad de campo y sin mezclar fotogramas cuando algo se mueve
AFI.sinT=true;enfoca=(f=>function(){f();AFI.th=0})(enfoca);
// 6. Cuando solo cambia la lectura de una pantalla, no se rehace toda la imagen: se vuelve a poner la que había, ya afinada, y se redibuja nada más el trozo de cada pantalla
// L: láminas (mallas) que han cambiado o pueden cambiar. Devuelve false si la imagen no estaba acabada: entonces hay que redibujarla entera
CUM.v=[V3(),V3(),V3(),V3(),V3(),V3(),V3(),V3()];
CUM.parche=L=>{if(!AFI.on||!AFI.ok||!AFI.pres||WIN||fly||mode||HL.on||window.__draw===false)return false;camSet();CAM.updateMatrixWorld();const W=box.clientWidth,H=box.clientHeight,pr=R3.getPixelRatio(),Z=[];
 for(const q of L){if(!q.visible)continue;const g=q.geometry;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,ok=true;CUM.v.forEach((v,i)=>{v.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).applyMatrix4(q.matrixWorld).project(CAM);if(v.z>1)ok=false;x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y)});if(!ok)continue;
  const f=v=>Math.floor(v*pr)/pr,c=v=>Math.ceil(v*pr)/pr,X=f(cl((x0+1)/2*W-2,0,W)),Y=f(cl((1-y1)/2*H-2,0,H)),x=c(cl((x1+1)/2*W+2,0,W)),y=c(cl((1-y0)/2*H+2,0,H));if(x-X>1&&y-Y>1)Z.push({x:X,y:Y,w:x-X,h:y-Y})}
 AFI.pres(1);R3.setScissorTest(true);for(const z of Z){CAM.setViewOffset(W,H,z.x,z.y,z.w,z.h);drawView(CAM,z)}CAM.clearViewOffset();CAM.updateProjectionMatrix();R3.setScissorTest(false);R3.setViewport(0,0,W,H);R3.setScissor(0,0,W,H);insDraw();return true};
// 7. Menos triángulos cuando se mira de lejos: de cada pieza se guardan, además de la completa, dos versiones en las que se juntan los vértices que caen en el mismo píxel. Usan los mismos vértices (y la misma luz ya calculada): solo cambia qué triángulos se dibujan
const CULOD=[0,.00045,.00095],CUB=[];
function cuJunta(g,e,I=g.index.array){const P=g.attributes.position,N=g.attributes.normal,n=P.count,C=new Map(),cl_=new Int32Array(n),X=[],K=v=>Math.round(v/e);
 for(let i=0;i<n;i++){const k=K(P.getX(i))+','+K(P.getY(i))+','+K(P.getZ(i));let c=C.get(k);if(c===undefined){c=X.length;C.set(k,c);X.push([0,0,0,0,1e9,0])}cl_[i]=c;const q=X[c];q[0]+=P.getX(i);q[1]+=P.getY(i);q[2]+=P.getZ(i);q[3]++}
 // en cada celda manda el vértice más cercano a su centro; los que tienen otra orientación eligen el suyo lo más cerca posible de ese, para que no se abran juntas
 for(let i=0;i<n;i++){const q=X[cl_[i]],d=(P.getX(i)-q[0]/q[3])**2+(P.getY(i)-q[1]/q[3])**2+(P.getZ(i)-q[2]/q[3])**2;if(d<q[4]){q[4]=d;q[5]=i}}
 const R=new Map(),rep=new Int32Array(n),B=v=>v>.55?2:v<-.55?0:1,D=new Map();for(let i=0;i<n;i++){const c=cl_[i],m=X[c][5],k=c*27+B(N.getX(i))*9+B(N.getY(i))*3+B(N.getZ(i)),d=(P.getX(i)-P.getX(m))**2+(P.getY(i)-P.getY(m))**2+(P.getZ(i)-P.getZ(m))**2,o=R.get(k);if(o===undefined||d<D.get(k)-1e-14){R.set(k,i);D.set(k,d)}rep[i]=k}
 const O=[],S=new Set();for(let t=0;t<I.length;t+=3){const a=R.get(rep[I[t]]),b=R.get(rep[I[t+1]]),c=R.get(rep[I[t+2]]),A=cl_[a],Q=cl_[b],E=cl_[c];if(A===Q||Q===E||A===E)continue;const k=[a,b,c].sort((x,y)=>x-y).join();if(S.has(k))continue;S.add(k);O.push(a,b,c)}return O}
// los cables son tubos: de lejos bastan uno de cada tres anillos y uno de cada dos puntos de cada anillo
function cuTubo(q,a,b){const O=[],R=q.r+1,A=[],B=[];for(let i=0;i<q.n;i+=a)A.push(i);A.push(q.n);for(let j=0;j<q.r;j+=b)B.push(j);B.push(q.r);for(let i=1;i<A.length;i++)for(let j=1;j<B.length;j++){const k=(u,v)=>q.v0+R*u+v,x=k(A[i-1],B[j-1]),y=k(A[i],B[j-1]),z=k(A[i],B[j]),w=k(A[i-1],B[j]);O.push(x,y,w,y,z,w)}return O}
function cuLod(b,partes=[]){let u=-1;for(const q of b.g.children){if(!q.isMesh)continue;u++;if(!q.geometry.index||q.userData.lod)continue;const g=q.geometry,I=g.index.array,n=I.length,T=(partes[u]||[]).filter(t=>t.n);if(n<600&&!T.length)continue;
  // lo que no es tubo, junto; los tubos, cada uno por su cuenta
  let base=I;if(T.length){const en=new Uint8Array(g.attributes.position.count);for(const t of T)en.fill(1,t.v0,t.v0+t.nv);base=[];for(let t=0;t<n;t+=3)if(!en[I[t]])base.push(I[t],I[t+1],I[t+2])}
  const L=[[0,n]],J=[Array.from(I)];let o=n;CULOD.forEach((e,i)=>{if(!i)return;const k=cuJunta(g,e,base);for(const t of T)for(const x of cuTubo(t,i>1?3:2,i>1?2:1))k.push(x);L.push([o,k.length]);J.push(k);o+=k.length});const W=new Uint32Array(o);let w=0;for(const j of J){W.set(j,w);w+=j.length}g.setIndex(new THREE.BufferAttribute(W,1));g.computeBoundingSphere();q.userData.lod=L;CUB.push(q)}}
{const d=Body.prototype.done;Body.prototype.done=function(){const P=[...this.m.values()].map(L=>{let v=0;return L.map(g=>{const t=g.userData.tubo,o={v0:v,nv:g.attributes.position.count,n:t&&t[0],r:t&&t[1]};v+=o.nv;return o})});d.call(this);cuLod(this,P);return this};
 const a=Body.prototype.add;Body.prototype.add=function(g,mt,m){if(g.type==='TubeGeometry'&&g.parameters)g.userData.tubo=[g.parameters.tubularSegments,g.parameters.radialSegments];return a.call(this,g,mt,m)}}
const _cs=new THREE.Vector3();
// ppm: píxeles por metro. En la vista normal depende de lo lejos que está cada pieza; en los recuadros, de su escala
function cuNivel(cam,q){const pr=R3.getPixelRatio(),or=cam.isOrthographicCamera,H=q?q.h:box.clientHeight,po=or?q.w*pr/(cam.right-cam.left):0,k=H*pr/(2*Math.tan(cam.fov*Math.PI/360)),vis=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};
 for(const m of CUB){if(!vis(m))continue;let p=po;if(!or){_cs.copy(m.geometry.boundingSphere.center).applyMatrix4(m.matrixWorld);const d=Math.max(.05,_cs.distanceTo(cam.position)-m.geometry.boundingSphere.radius*.6);p=k/d}const L=m.userData.lod;let n=0;for(let i=1;i<CULOD.length;i++)if(CULOD[i]*p<1.35)n=i;m.geometry.setDrawRange(L[n][0],L[n][1])}}
drawView=(f=>function(cam,q,...a){if(!(CAM.view&&CAM.view.enabled))cuNivel(cam,q);return f(cam,q,...a)})(drawView);
// la mesa se rehace con las divisiones justas: el canto de goma y el mueble de debajo
for(const b of BODIES.slice())if(b.g.parent===BANCO){const K=b.g.children.filter(q=>q.isMesh).map(q=>q.material),t=SCN.edge?SCN.edge.t:.030,W=TBL.x1-TBL.x0,D=TBL.z1-TBL.z0,st=SCN.edge?.075:.034,gm=K.find(m=>m.userData.o.id==='canto'),mb=K.find(m=>m.userData.o.id==='mueble');if(!gm||!mb)continue;BANCO.remove(b.g);BODIES.splice(BODIES.indexOf(b),1);
 const B=new Body(BANCO);B.push(MX((TBL.x0+TBL.x1)/2,0,(TBL.z0+TBL.z1)/2));B.add(frameSweep([[-.0012,0],[.0004,0],[.0022,-.0016],[.0022,-t+.0016],[.0004,-t],[-.030,-t],[-.030,-t+.002],[-.0012,-t+.002]],W/2,D/2,.006,.0007,.09),gm);for(const s of[-1,1])B.add(new THREE.BoxGeometry(W-2*st,.62,.012,8,4,1).translate(0,-t-.31,s*(D/2-st)),mb).add(new THREE.BoxGeometry(.012,.62,D-2*st,1,4,6).translate(s*(W/2-st),-t-.31,0),mb);B.pop();B.done();B.g.traverse(q=>{q.userData.noFit=true})}
