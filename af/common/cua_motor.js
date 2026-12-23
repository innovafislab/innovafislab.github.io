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
