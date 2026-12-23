function applyLayout(){layTags(TALL?-Math.PI/2:0);scrSync();SC.updateMatrixWorld(true);DESK.pts=null;DESK.res=null;invalidate()}
/* ================= cámara ================= */
//@@EXT /home/claude/w/bc/build/base_de.html 738-738
// El montaje se mira desde delante y algo a la izquierda, como en la foto de la ficha: se ven la cara graduada de los discos y la cara blanca de las dos pantallas. En el móvil en vertical, desde el extremo de los espejos M1 y M2, con la placa en profundidad y la pantalla SC1 al fondo, de cara.
const VW={S:[-.50,.60],T:[-1.25,.56],P:[-.46,.46]};const V0=()=>{const v=TALL?VW.T:PM()?VW.P:VW.S;return {az:v[0],el:v[1]}};
//@@EXT /home/claude/w/bc/build/base_de.html 740-743
const DESK={pts:null,src:null,memo:new Map(),extra:[],more:null,ready:false,res:null};
//@@FILE bc_fit.js
//@@EXT /home/claude/w/bc/build/base_de.html 777-779
function fitV0(){const v=V0();let best=null,bp=false;
//@@EXT /home/claude/w/bc/build/base_de.html 782-782
 PIN.rl.classList.toggle('pb',bp);
//@@EXT /home/claude/w/bc/build/base_de.html 783-797
/* ================= vistas de frente: la pantalla, el nonio y la regla ================= */
//@@EXT /home/claude/w/bc/build/base_de.html 799-807
// Sin perspectiva, para que un milímetro mida lo mismo en toda la imagen. Capas: 3, la pantalla y el calibre; 4, la regla y el cursor de la pantalla, vistos desde arriba.
const FCAM=new THREE.OrthographicCamera(-1,1,1,-1,.01,2),TCAM=new THREE.OrthographicCamera(-1,1,1,-1,.01,2),DARK=new THREE.Color(0x050608),PAG=new THREE.Color(dk()?'#0f141a':'#ffffff'),CLARO=new THREE.Color('#d3d6da');FCAM.layers.set(3);TCAM.layers.set(4);
for(const q of SC1.casters)q.layers.enable(3);for(const q of[...RUL.casters])q.layers.enable(4);IDX.g.traverse(q=>{if(q.isMesh)q.layers.enable(4)});CAL.traverse(q=>{if(q.isMesh)q.layers.enable(3)});
function vport(q){const vy=box.clientHeight-q.y-q.h;R3.setViewport(q.x,vy,q.w,q.h);R3.setScissor(q.x,vy,q.w,q.h);R3.clear()}
// lo que queda alrededor del punto (cx, cy), en milímetros desde el centro de la pantalla, con sx milímetros a lo ancho
function drawFront(q,cx,cy,sx){if(q.w<30||q.h<20)return;const hw=mm(sx/2),hh=hw*q.h/q.w,c=G1.position;FCAM.left=-hw;FCAM.right=hw;FCAM.top=hh;FCAM.bottom=-hh;FCAM.near=.5-.013;FCAM.far=.52;FCAM.updateProjectionMatrix();FCAM.position.set(c.x-.5,c.y+mm(cy),c.z+mm(cx));FCAM.lookAt(c.x,c.y+mm(cy),c.z+mm(cx));FCAM.updateMatrixWorld();vport(q);R3.render(SC,FCAM)}
// detalle del nonio: del cero menos 3 mm a la última raya, con las cifras de la regla y las del nonio
const NZ={x0:-3.4,x1:23.4,y:.85};const nzRect=(w,h,Z=1,px=0,py=0)=>{const sx=Math.max(NZ.x1-NZ.x0,13.4*w/h),sy=sx*h/w;return {cx:S.cx+S.s+(NZ.x0+NZ.x1)/2+px*sx,cy:20+S.cy+NZ.y-py*sy,sx:sx/Z,sy:sy/Z}};
function drawNonio(el,br){const q=rectIn(el,br,0),r=nzRect(q.w,q.h,el._z||1,el._px||0,el._py||0);drawFront(q,r.cx,r.cy,r.sx)}
// la regla de la mesa, desde arriba, con el cursor de la pantalla SC1
const GZ=30;function drawRule(el,br){const q=rectIn(el,br,0);if(q.w<30||q.h<14)return;const Z=el._z||1,hw=mm(GZ/Z),hh=hw*q.h/q.w,h1=mm(GZ)*q.h/q.w,x=G1.position.x+(el._px||0)*2*mm(GZ),z=RZ+RW/2+.0012-h1+(el._py||0)*2*h1;TCAM.left=-hw;TCAM.right=hw;TCAM.top=hh;TCAM.bottom=-hh;TCAM.near=.05;TCAM.far=.6;TCAM.updateProjectionMatrix();TCAM.up.set(0,0,-1);TCAM.position.set(x,.5,z);TCAM.lookAt(x,0,z);TCAM.updateMatrixWorld();vport(q);R3.render(SC,TCAM)}
// recuadros de abajo: a la izquierda, la pantalla SC1 de frente y a oscuras, siempre a la vista mientras se mueven los polarizadores; a la derecha, solo con SC1 elegida, la regla de cerca
const mkPin=(id,lab,txt)=>{const el=document.createElement(id==='pin'?'button':'div');if(id==='pin')el.type='button';el.id=id;el.setAttribute('aria-label',lab);el.innerHTML='<span>'+txt+'</span>'+(id==='pin'?'':'<div class="rz" role="img" aria-label="'+lab+'"></div>');box.appendChild(el);for(const k of['pointerdown','dblclick'])el.addEventListener(k,e=>e.stopPropagation());return el};
const PIN={el:mkPin('pin','Pantalla SC1 vista de frente. Pulsa para medir los anillos','SC1'),rl:mkPin('pinr','La regla de cerca: el hilo rojo del cursor de SC1 marca la distancia d','Distancia <i>d</i>, en la regla')};PIN.el.onclick=()=>MEAS.show();PIN.rz=PIN.rl.querySelector('.rz');
function insDraw(){const br=box.getBoundingClientRect(),ac=R3.autoClear,bg=SC.background,r0=uL.uRoom.value,c0=CALU.uRoom.value,d0=U1.uDm.value,vis=AUG.ok&&AUG.G.visible;if(vis)AUG.G.visible=false;
 R3.autoClear=false;R3.setScissorTest(true);SC.background=null;
 if(MEAS.on){R3.setClearColor(dark?DARK:CLARO,1);U1.uFr.value=CALU.uFr.value=1;CALU.uRoom.value=dark?.55:1;if(dark){uL.uRoom.value=.022;U1.uR.value.w=1.6}MEAS.draw(br);U1.uFr.value=CALU.uFr.value=0}
 else{R3.setClearColor(DARK,1);uL.uRoom.value=.014;U1.uDm.value=1;U1.uR.value.w=1.7;U1.uCl.value.w=0;drawFront(rectIn(PIN.el,br,1),0,0,50);U1.uCl.value.w=1;if(SEL==='sc1'){R3.setClearColor(dark?DARK:CLARO,1);uL.uRoom.value=dark?.45:1;drawRule(PIN.rz,br)}}
 uL.uRoom.value=r0;CALU.uRoom.value=c0;U1.uDm.value=d0;U1.uR.value.w=1;SC.background=bg;R3.autoClear=ac;R3.setScissorTest(false);R3.setViewport(0,0,box.clientWidth,box.clientHeight);if(vis)AUG.G.visible=true}

/* ================= interacción ================= */
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2(),PICK=[];ray.layers.set(0);
const tag=(o,k)=>o.traverse(q=>{if(q.isMesh)q.userData.k=k});for(const k in POL)tag(POL[k].g,k);SCREW.forEach((b,i)=>tag(b.g,'k'+i));tag(G1,'sc1');tag(CAL,'cal');tag(G2,'sc2');for(const k in MI)MI[k].g.children.forEach(q=>{if(!q.userData.k)q.traverse(m=>{if(m.isMesh&&!m.userData.k)m.userData.k=k})});tag(BS1.g,'BS1');tag(BS2.g,'BS2');tag(LENS.g,'lens');tag(QWP.g,'qwp');tag(LAS.g,'las');
for(const b of BODIES)for(const q of b.casters)PICK.push(q);
function setRay(e){const b=cv.getBoundingClientRect();ndc.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);camSet();CAM.updateMatrixWorld();ray.setFromCamera(ndc,CAM)}
function pick(e){setRay(e);const h=ray.intersectObjects(PICK,false);return h.length?h[0]:null}
const isPol=k=>k==='p1'||k==='p2'||k==='p3';
const onDisc=h=>h&&isPol(h.object.userData.k)&&h.point.y>YB-.057?h.object.userData.k:null; // el disco; más abajo, la varilla y el pie, por donde se aparta
const PL=new THREE.Plane(),PQ=V3();
// ángulo del puntero en el plano del disco, de cara a su escala: 0 arriba, positivo hacia la derecha
function discAng(k){const g=POL[k].g;PL.setFromNormalAndCoplanarPoint(V3(-1,0,0),V3(g.position.x-.0045,0,0));if(!ray.ray.intersectPlane(PL,PQ))return null;const x=PQ.z-g.position.z,y=PQ.y-YB,r=Math.hypot(x,y);return r<.008?null:{a:Math.atan2(x,y)/DEG,r}}
function floorPt(y){PL.set(V3(0,1,0),-y);return ray.ray.intersectPlane(PL,PQ)?PQ.clone():null}
//@@EXT /home/claude/w/bc/build/base_de.html 844-849
 down={x:e.clientX,y:e.clientY,moved:false,k:null};const h=pick(e),k=h&&h.object.userData.k,left=e.button===0&&!e.shiftKey;down.k=k;
 if(left&&h){const dc=onDisc(h);
  if(dc){const q=discAng(dc);if(q){selPart(dc);mode='rot';down.p=dc;down.off=q.r>.030&&Math.abs(q.a)<=95?0:S['t'+dc[1]]-q.a;if(down.off===0)setPol(dc,q.a,null);box.classList.add('dragging');return}}
  if(isPol(k)){selPart(k);mode='slide';down.p=k;down.gy=h.point.y;down.off=S['s'+k[1]]-PX[k][2]*h.point.z*1000;box.classList.add('dragging');return}
  if(k==='k0'||k==='k1'){selPart('m4');mode='screw';down.i=+k[1];box.classList.add('dragging');return}
  if(k==='sc1'){selPart('sc1');mode='scr';down.gy=h.point.y;down.off=S.d-h.point.x*1000;box.classList.add('dragging');return}
  if(k==='M4')selPart('m4')}
 mode=(e.button===2||e.shiftKey)?'pan':'orbit';touched=true;box.classList.add('dragging')});
box.addEventListener('pointermove',e=>{
//@@EXT /home/claude/w/bc/build/base_de.html 856-859
 if(mode==='rot'){setRay(e);const q=discAng(down.p);if(q){let a=q.a+down.off;a=((a+180)%360+360)%360-180;if(Math.abs(a)<=150)setPol(down.p,a,null)}return}
 if(mode==='slide'){setRay(e);const p=floorPt(down.gy);if(p)setPol(down.p,null,PX[down.p][2]*p.z*1000+down.off);return}
 if(mode==='scr'){setRay(e);const p=floorPt(down.gy);if(p&&down.moved)setD(p.x*1000+down.off);return}
 if(mode==='screw'){const v=((e.clientX-(down.px??down.x))-(e.clientY-(down.py??down.y)))/500;down.px=e.clientX;down.py=e.clientY;down.ac=(down.ac||0)+v;const q=Math.round(down.ac*200)/200;if(q){down.ac-=q;setM4(S.mx+(down.i?0:q),S.my+(down.i?q:0))}return}
//@@EXT /home/claude/w/bc/build/base_de.html 861-863
 if(down&&!down.moved&&down.k==='cal'&&e.type==='pointerup')MEAS.show(); // un toque en el calibre abre la ventana de medida
//@@EXT /home/claude/w/bc/build/base_de.html 865-866
box.addEventListener('wheel',e=>{e.preventDefault();const h=e.ctrlKey?null:pick(e),k=-Math.max(-1,Math.min(1,(e.deltaMode===1?e.deltaY*33:e.deltaY)/100)),dc=onDisc(h),sk=h&&h.object.userData.k;
 if(dc){selPart(dc);WAC+=k*ruedaGan(e,k,1.22,8);const n=Math.trunc(WAC);if(n){WAC-=n;setPol(dc,S['t'+dc[1]]+n,null)}return}
 if(sk==='k0'||sk==='k1'){selPart('m4');const n=k*.01*Math.max(1,ruedaGan(e,k,1.2,6));setM4(S.mx+(sk==='k0'?n:0),S.my+(sk==='k1'?n:0));return}
 const nd=Math.max(.05,Math.min(7,dist*Math.exp(e.deltaY*(e.ctrlKey?.01:.0012))));zAt(e.clientX,e.clientY,nd/dist);dist=nd;touched=true;invalidate()},{passive:false});
let WAC=0;
box.addEventListener('dblclick',e=>{const h=pick(e);if(!h)return;const k=h.object.userData.k,W=(o)=>o.getWorldPosition(V3());
 if(isPol(k)){zoomTo(k,W(POL[k].g),.34,-1.25,.16);return} // al disco, casi de frente a su escala
 if(k==='qwp'){zoomTo(k,W(QWP.g),.34,.50,.26);return}if(k==='lens'){zoomTo(k,W(LENS.g),.32,-1.1,.22);return}
 if(k==='sc1'){zoomTo(k,W(G1),.36,-.80,.42);return}if(k==='sc2'){zoomTo(k,W(G2),.36,-.10,.40);return}
 if(k==='k0'||k==='k1'||MI[k]){const g=MI[k[0]==='k'?'M4':k];zoomTo(k[0]==='k'?'M4':k,W(g.g),.26,{M1:.25,M2:-1.05,M3:.2,M4:.55}[k[0]==='k'?'M4':k],.42);return}
 if(k==='cal')return;zoomTo('pt',h.point,Math.max(.22,dist*.42))});
function hover(e){const h=pick(e),k=h&&h.object.userData.k;box.classList.toggle('grab',!!(isPol(k)||k==='sc1'||k==='k0'||k==='k1'));box.classList.toggle('ptr',k==='cal')}

/* ================= resalte de la pieza elegida ================= */
// Al elegir una pieza en el panel, se ilumina en azul durante un par de segundos, también lo que quede tapado por otra, para saber cuál se va a mover.
const HL=(()=>{const H={t0:0,k:null,on:false,L:new Map()},u={uA:{value:0},uC:{value:new THREE.Color('#1f8fff')}},V='varying vec3 vN,vP;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*p;}',o={uniforms:u,transparent:true,depthWrite:false,toneMapped:false},
  m1=new THREE.ShaderMaterial(Object.assign({vertexShader:V,depthTest:false,fragmentShader:'uniform float uA;uniform vec3 uC;varying vec3 vN,vP;void main(){gl_FragColor=vec4(uC,uA*.20);}'},o)),
  m2=new THREE.ShaderMaterial(Object.assign({vertexShader:V,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,fragmentShader:'uniform float uA;uniform vec3 uC;varying vec3 vN,vP;void main(){float f=pow(1.-abs(dot(normalize(vN),normalize(vP))),1.6);gl_FragColor=vec4(mix(uC,vec3(.72,.90,1.),f*.55),uA*(.34+.62*f));}'},o)),
  m3=new THREE.ShaderMaterial(Object.assign({side:THREE.BackSide,vertexShader:'void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);p.xyz+=n*.0011+n*.0016*-p.z;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform float uA;uniform vec3 uC;void main(){gl_FragColor=vec4(uC,uA*.95);}'},o));
 const G=()=>({p1:[POL.p1.B,POL.p1.R],p2:[POL.p2.B,POL.p2.R],p3:[POL.p3.B,POL.p3.R],m4:[MI.M4,...SCREW],sc1:[SC1,IDX],k0:[SCREW[0]],k1:[SCREW[1]]});
 const get=k=>{let a=H.L.get(k);if(!a){a=[];for(const b of G()[k])for(const q of b.casters)[m3,m1,m2].forEach((m,i)=>{const e=new THREE.Mesh(q.geometry,m);e.renderOrder=20+i;e.userData.noFit=true;e.visible=false;q.parent.add(e);a.push(e)});H.L.set(k,a)}return a};
 H.show=k=>{if(H.k&&H.k!==k)for(const e of get(H.k))e.visible=false;H.k=k;H.on=true;H.t0=0;for(const e of get(k))e.visible=true;invalidate()};
 H.step=now=>{if(!H.on)return false;if(!H.t0)H.t0=now;const t=(now-H.t0)/1000,T=1.9;if(t>=T){H.on=false;u.uA.value=0;for(const e of get(H.k))e.visible=false;return true}
  u.uA.value=Math.min(1,t/.12)*(1-Math.pow(Math.max(0,(t-1.2)/.7),1.5))*(.74+.26*Math.cos(2*Math.PI*t/.62));return true};return H})();

/* ================= bucle ================= */
// La escena solo se vuelve a dibujar cuando cambia algo
let LT=0,MKEY='',MPEND=false,MT=0,MTM=0;
function loop(now){frame=0;if(document.hidden)return;
 if(fly){const u=ease(Math.min(1,(now-fly.t0)/fly.dur));az=fly.a.az+(((fly.b.az-fly.a.az)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI)*u;el=fly.a.el+(fly.b.el-fly.a.el)*u;dist=fly.a.dist+(fly.b.dist-fly.a.dist)*u;TG.copy(fly.a.tg).lerp(fly.b.tg,u);if(u>=1)fly=null;dirty=true}
 const hl=HL.step(now);if(hl)dirty=true;const lit=BAKE.step(now);if(lit){dirty=true;const dt=now-LT;if(dt<400)BAKE.per=dt>38?Math.max(3,BAKE.per*.75):dt<21?Math.min(36,BAKE.per*1.2):BAKE.per}LT=now; // al mover una pieza, sus sombras se recalculan en unos pocos fotogramas; cuántas direcciones caben en cada uno depende del equipo
 if(dirty){dirty=false;augStep(now);camSet();CAM.updateMatrixWorld();if(!MEAS.on){SC.updateMatrixWorld(true);const k=CAM.position.x.toFixed(5)+CAM.position.y.toFixed(5)+CAM.position.z.toFixed(5)+dark+[S.t1,S.t2,S.t3,S.s1,S.s2,S.s3,S.d,S.mx,S.my]+BAKE.done+BAKE.k,mv=fly||down||now-MT<120;if(k!==MKEY||MPEND){MPEND=!!mv&&HQ;drawMirrors(CAM.position,!MPEND);MKEY=k;MT=now;if(MPEND){clearTimeout(MTM);MTM=setTimeout(invalidate,140)}}}R3.setClearColor(MEAS.on?PAG:SC.background,1);if(MEAS.on)R3.clear();else R3.render(SC,CAM);insDraw()}
 if(lit||hl||AUG.on&&AUG.run&&!MEAS.on&&!fly)invalidate();
 if(fly&&!frame)frame=requestAnimationFrame(loop)}
//@@EXT /home/claude/w/bc/build/base_de.html 885-886
//@@FILE bc_aug.js

/* ================= interfaz ================= */
$('#augBtn').onclick=()=>setAug(!AUG.on);$('#luzBtn').onclick=()=>setDark(!dark);
//@@EXT /home/claude/w/bc/build/base_de.html 920-923
$('#dlgYes').onclick=()=>{$('#dlg').hidden=true;S=initState();MEAS.home();selPart('p1');applyState();setAug(false);setDark(false)};
//@@EXT /home/claude/w/bc/build/base_de.html 925-925
//@@FILE bc_meas.js

/* ================= mandos: en el ordenador, en un panel pequeño en una esquina; en el móvil, bajo la escena ================= */
//@@EXT /home/claude/w/bc/build/base_de.html 971-972
function mcSync(){for(const f of MC)f()}
//@@EXT /home/claude/w/bc/build/base_de.html 978-978
// Una pieza cada vez: arriba se elige y debajo quedan sus dos mandos. Tocar una pieza en la escena también la elige.
const PARTS={p1:'P1',p2:'P2',p3:'P3',m4:'M4',sc1:'SC1'};let SEL='p1';
const polCfg=k=>[{l:()=>'Ángulo '+String(S['t'+k[1]]).replace('-','−')+'°',n:'Ángulo de '+PARTS[k],a:-90,b:90,s:1,f:1,g:()=>S['t'+k[1]],w:v=>setPol(k,v,null)},{l:()=>'Apartar',n:'Apartar '+PARTS[k]+' del haz',a:0,b:OUT[k],s:.5,f:.5,g:()=>S['s'+k[1]],w:v=>setPol(k,null,v)}];
const CFG={p1:polCfg('p1'),p2:polCfg('p2'),p3:polCfg('p3'),m4:[{l:()=>'Tornillo 1',n:'Tornillo 1 del espejo M4',a:-TM,b:TM,s:.005,f:.005,g:()=>S.mx,w:v=>setM4(v,S.my)},{l:()=>'Tornillo 2',n:'Tornillo 2 del espejo M4',a:-TM,b:TM,s:.005,f:.005,g:()=>S.my,w:v=>setM4(S.mx,v)}],
 cal:[{l:()=>'Calibre',n:'Posición del calibre',a:-30,b:10,s:.05,f:.05,g:()=>S.cx,w:v=>setCal(v,S.cy,S.s)},{l:()=>'Abertura',n:'Abertura del calibre',a:0,b:40,s:.05,f:.05,g:()=>S.s,w:v=>setCal(S.cx,S.cy,v)}],
 sc1:[{l:()=>'Distancia',n:'Distancia de la pantalla SC1',a:DR[0],b:DR[1],s:.5,f:.5,g:()=>S.d,w:v=>setD(v)},null]};
{const row=mcRow();row.classList.add('segs');row.setAttribute('role','group');row.setAttribute('aria-label','Pieza que se maneja');for(const k in PARTS){const b=document.createElement('button');b.type='button';b.className='mmbtn seg';b.textContent=PARTS[k];b.onclick=()=>{if(MEAS.on)MEAS.hide();selPart(k);HL.show(k)};row.appendChild(b);MC.push(()=>{const on=SEL===k;if(b._on!==on){b._on=on;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}})}}
for(const j of[0,1]){const l=document.createElement('div'),s=document.createElement('span'),i=document.createElement('input'),C=()=>CFG[SEL][j],bt=(t,q)=>{const b=document.createElement('button');b.type='button';b.className='mst';b.textContent=t;b.onclick=()=>{const c=C();if(c)c.w(cl(c.g()+q*c.f,c.a,c.b))};return b},m=bt('−',-1),p=bt('+',1);
 l.className='msl';i.type='range';l.append(s,m,i,p);mcRow().appendChild(l);i.oninput=()=>{const c=C();if(c)c.w(+i.value)};{const f=()=>{if(SEL==='m4')HL.show('k'+j)};i.addEventListener('pointerdown',f);m.addEventListener('pointerdown',f);p.addEventListener('pointerdown',f)}let was='';
 MC.push(()=>{const c=C();l.style.visibility=c?'':'hidden';if(!c)return;if(was!==SEL){was=SEL;i.min=c.a;i.max=c.b;i.step=c.s;i.setAttribute('aria-label',c.n);m.setAttribute('aria-label','Bajar: '+c.n);p.setAttribute('aria-label','Subir: '+c.n);i.value=c.g()}const v=c.g();if(Math.abs(+i.value-v)>c.s*.51)i.value=v;const t=c.l();if(s.textContent!==t)s.textContent=t})}
function selPart(k){if(SEL===k)return;SEL=k;PIN.rl.classList.toggle('on',k==='sc1');mcSync();invalidate()}
//@@EXT /home/claude/w/bc/build/base_de.html 983-986
TALL=TALL0();applyLayout();size();applyState();camReset();deskReady();sesIni();BAKE.init();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{DIG.draw();invalidate()});
window.__bc={HL,IDX,VW,R3,SC,CAM,BAKE,BODIES,POL,MI,BS1,BS2,LENS,QWP,LAS,G1,G2,SC1,SC2,CAL,RUL,SCREW,MEAS,AUG,PIN,DESK,U1,U2,setAug,setDark,S:()=>S,LAB:()=>LAB,ringR,kap,ZS1,setPol,setD,setM4,setCal,selPart,SEL:()=>SEL,TALL:()=>TALL,NV:()=>NV,MIRR,uL,camState:()=>({az,el,dist,TG}),view:(a,e,d,x,y,z)=>{az=a;el=e;dist=d;TG.set(x,y,z);touched=true;invalidate()},flyTo,V0,HQ,
 refit:()=>{touched=false;fly=null;zb=null;DESK.pts=null;DESK.res=null;camReset();invalidate()},scrP:p=>{camSet();CAM.updateMatrixWorld();const w=p.clone().project(CAM),b=cv.getBoundingClientRect();return [b.left+(w.x+1)/2*b.width,b.top+(1-w.y)/2*b.height]},setLab:o=>{Object.assign(LAB,o);physSync();invalidate()}};
