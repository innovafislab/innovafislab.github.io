
/* ================= cámara ================= */
const PM=()=>matchMedia('(max-width:820px),(max-height:520px)').matches;
const V0=()=>{const v=TALL?VW.T:PM()?VW.P:VW.S;return {az:v[0],el:v[1]}};
let az,el,dist;const TG=V3();
let frame=0,dirty=true,VRS=0;function invalidate(cam){dirty=true;if(cam!==true)VRS++;if(!frame&&!document.hidden)frame=requestAnimationFrame(loop)} // cam: solo ha cambiado el punto de vista (los recuadros de lectura siguen igual). VRS: versión de lo que hay en la mesa
/* El encuadre de partida se calcula con lo que de verdad se ve (cada pieza del montaje) y deja libres las esquinas de los botones, del panel y de los recuadros: el montaje sale lo más grande que cabe. */
const DESK={pts:null,src:null,memo:new Map(),extra:[],more:null,ready:false,res:null},PINS=[];
//@@FILE fit.js
function deskLayout(){const c=document.querySelector('.ctls');if(c)c.style.setProperty('--mcw',(PM()?0:mcBox.offsetWidth+50)+'px');if(window.pcSitio)pcSitio()}
function deskReady(){DESK.ready=true;DESK.pts=null;DESK.res=null;const go=()=>{deskLayout();DESK.res=null;DISP=null;if(!touched)camReset()};go();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(go);addEventListener('resize',deskLayout)}
// El panel de mandos puede ir arriba o abajo, a la derecha; y los recuadros de lectura, en fila abajo o en columna a la izquierda (mejor para los montajes altos): se queda la combinación que deja el montaje más grande; a igualdad, si el montaje es alto, la columna
// En un móvil apaisado, con cuatro recuadros o más, también en dos columnas (c=2): en una no caben, y en fila dejan un montaje alto en dos tercios de la ventana
// Si no caben con su tamaño, los recuadros se encogen un poco (los rótulos, no)
function columna(c){for(const p of PINS)if(p.zone!==false){const e=p.el,L=e.querySelectorAll('.rz,canvas');for(const q of L){q.style.removeProperty('width');q.style.removeProperty('height')}e.classList.toggle('col',!!c);e.classList.toggle('dos',c===2);if(!e.offsetParent)continue;
  // en fila, si no caben a lo ancho (en un móvil estrecho), también
  if(!c){const F=[...e.querySelectorAll('figure')].filter(f=>f.offsetParent&&getComputedStyle(f).position!=='absolute');if(F.length<2)continue;const x0=box.getBoundingClientRect().left,B=[...L].filter(q=>q.offsetParent).map(q=>[q,q.offsetWidth,q.offsetHeight]),so=()=>Math.max(...F.map(f=>f.getBoundingClientRect().right))-x0-box.clientWidth+6;let k=1;for(let i=0;i<5;i++){const s=so();if(s<=0)break;k*=Math.max(.8,1-s/B.reduce((s,q)=>s+q[1]*k,0));if(k<.6)break;for(const [q,w,g] of B){if(q.tagName!=='CANVAS')q.style.setProperty('width',Math.floor(w*k)+'px','important');q.style.setProperty('height',Math.floor(g*k)+'px','important')}}continue}
  const av=box.getBoundingClientRect().bottom-8-e.getBoundingClientRect().top,F=[...e.querySelectorAll('figure')].filter(f=>f.offsetParent),h=e.offsetHeight;if(h<=av||!F.length)continue;const B=[...L].filter(q=>q.offsetParent).map(q=>[q,q.offsetWidth,q.offsetHeight]),t=B.reduce((s,q)=>s+q[2],0),k=(av-(h-t))/t;if(k<.66)continue;
  for(const [q,w,g] of B){if(q.tagName!=='CANVAS')q.style.setProperty('width',Math.floor(w*k)+'px','important');q.style.setProperty('height',Math.floor(g*k)+'px','important')}}}
function cabeCol(){const b=box.getBoundingClientRect();return PINS.some(p=>p.zone!==false&&p.el.offsetParent)&&PINS.every(p=>{if(p.zone===false||!p.el.offsetParent)return true;const r=p.el.getBoundingClientRect();return r.bottom<b.bottom-5&&r.width<b.width*.45})}
// Una vez elegida, la disposición se mantiene al ocultar la guía o cambiar la ventana, salvo que otra deje el montaje bastante más grande: los recuadros no van de un lado a otro. A pantalla completa se elige aparte (DISPS), y al volver sigue la que había
let DISP=null;const DISPS={};function fitV0(){const v=V0(),R=[],kd=TALL+'|'+['pcom','pcl'].map(c=>document.body.classList.contains(c));if(!DISP||!Object.values(DISPS).includes(DISP)){for(const k in DISPS)delete DISPS[k];if(DISP)DISPS[kd]=DISP}DISP=DISPS[kd];
 const nf=PM()&&!TALL?PINS.reduce((n,p)=>n+(p.zone===false?0:[...p.el.querySelectorAll('figure')].filter(f=>f.offsetParent).length),0):0;
 for(const c of nf>3?[0,1,2]:[0,1]){columna(c);if(c&&!cabeCol())continue;for(const p of(PM()?[false]:[false,true])){mcBox.classList.toggle('bt',p);if(p&&pisa()||c&&!PM()&&pisa())continue;const r=fitDesk(v);if(r)R.push(Object.assign(r,{c,p}))}}
 let b=null;for(const r of R)if(!b||r.m<b.m*(r.c&&!b.c?r.alto>.8?1.012:.97:r.p&&!b.p?.98:1)-1e-4)b=r;
 const q=b&&DISP&&DISP.t===TALL&&R.find(r=>r.c===DISP.c&&r.p===DISP.p);if(q&&q.m<b.m*1.12)b=q;if(b&&DESK.ready)DISPS[kd]=DISP={c:b.c,p:b.p,t:TALL};
 columna(b?b.c:0);mcBox.classList.toggle('bt',!!b&&b.p);return b||{az:v.az,el:v.el,dist:TALL?2.6:1.9,tg:V3(0,.12,.05)}}
function camReset(){const v=fitV0();az=v.az;el=v.el;dist=D0=v.dist;TG.copy(v.tg);TG0.copy(v.tg);FOC=null}
function camSet(){CAM.position.set(TG.x+dist*Math.cos(el)*Math.sin(az),TG.y+dist*Math.sin(el),TG.z+dist*Math.cos(el)*Math.cos(az));CAM.lookAt(TG)}
function size(){const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;const ratio=Math.max(Math.min(1,window.devicePixelRatio||1),Math.min(window.devicePixelRatio||1,COARSE?2.5:2,Math.sqrt((COARSE?1750000:2600000)/(w*h))));if(R3.getPixelRatio()!==ratio)R3.setPixelRatio(ratio);R3.setSize(w,h,false);CAM.aspect=w/h;CAM.updateProjectionMatrix();invalidate()}
// una disposición para pantallas apaisadas y otra para el móvil en vertical: si la ventana pasa de una forma a la otra, el montaje se recoloca y la vista de partida se vuelve a calcular
let touched=false;new ResizeObserver(()=>{size();if(box.clientWidth>50&&box.clientHeight>50){const t=TALL0();if(t!==TALL){TALL=t;touched=false;fly=null;zb=null;relayout()}}if(!touched&&CAM.aspect){camReset();if(MDAQ)MDAQ.va()}}).observe(box);
// en pantallas estrechas, abajo a la derecha el panel de mandos taparía las ventanas de lectura: ahí no vale
function pisa(){const a=mcBox.getBoundingClientRect();return PINS.some(p=>{if(!p.el.offsetParent)return false;const b=p.el.getBoundingClientRect();return b.right+6>a.left&&b.left<a.right&&b.bottom>a.top&&b.top<a.bottom})}
function relayout(){layout();SC.updateMatrixWorld(true);DESK.pts=null;DESK.res=null;if(BAKE.done){BAKE.request();BAKE.nuevo=false}invalidate()}
function pan(dx,dy){const k=2*dist*Math.tan(CAM.fov*Math.PI/360)/box.clientHeight,ca=Math.cos(az),sa=Math.sin(az),ce=Math.cos(el),se=Math.sin(el);
 TG.x+=k*(-dx*ca-dy*se*sa);TG.y+=k*dy*ce;TG.z+=k*(dx*sa-dy*se*ca);TG.x=cl(TG.x,-1.8,1.8);TG.y=cl(TG.y,-1,1.6);TG.z=cl(TG.z,-1.6,1.4);invalidate(true)}
function zAt(cx,cy,f){const b=box.getBoundingClientRect();camSet();CAM.updateMatrixWorld();const v=TG.clone().project(CAM);const sx=cx-b.left-(v.x+1)/2*box.clientWidth,sy=cy-b.top-(1-v.y)/2*box.clientHeight;pan(-(1-f)*sx,-(1-f)*sy)}
// Acercar o alejar, con el punto (x, y) de la pantalla quieto. Al alejar, la cámara no pasa de LEJ veces la distancia de la vista inicial, para que el montaje no quede perdido en medio de la sala, y desde ahí la vista vuelve poco a poco a centrarse en él. TG0: el centro de la vista inicial
const TG0=V3(),LEJ=1.4;
function zoomA(x,y,nd){const f=nd/dist;if(f>1&&D0){const r=box.getBoundingClientRect();camSet();CAM.updateMatrixWorld();ndc.set((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1);ray.setFromCamera(ndc,CAM);
  const o=ray.ray.origin,d=ray.ray.direction,t=dist/Math.max(.2,d.dot(CAM.getWorldDirection(V3()))),B=o.clone().addScaledVector(d,t).sub(TG0),b=-t*d.dot(B),q=b*b-t*t*(B.lengthSq()-Math.pow(LEJ*D0,2));nd=Math.max(dist,Math.min(nd,q>0?dist*(Math.sqrt(q)-b)/(t*t):dist))}
 nd=cl(nd,.05,7);zAt(x,y,nd/dist);dist=nd;if(f>1&&D0){camSet();TG.lerp(TG0,1-Math.pow(f,-1.6*sst(.8,1.3,CAM.position.distanceTo(TG0)/D0)))}}
// Giro con el ratón o el dedo: el punto alrededor del que se gira no se mueve de su sitio en la pantalla. Es el eje del aparato principal (SCN.piv: [x, z, y de abajo, y de arriba]), a la altura que se está mirando; si se ha acercado la vista a otra pieza, esa pieza
// Al acercar la vista a una pieza (rueda, dos dedos o doble clic) se recuerda cuál es, y se gira alrededor de ella; al alejarse o volver a la vista inicial se olvida. Se mira también un poco alrededor del puntero, por si pasa por un agujero o junto a una pieza fina. A una pieza pequeña se la rodea por su eje; a una grande, por el punto señalado
let FOC=null,D0=0;const FB=new THREE.Box3();
// La vista se acerca y se traslada según la distancia a TG: antes de hacerlo, TG se pone a la misma distancia que lo que hay bajo el puntero, sin mover la cámara. Así esa pieza sigue al dedo, esté cerca o lejos
function ancla(p){camSet();CAM.updateMatrixWorld();const d=CAM.getWorldDirection(V3()),z=p.clone().sub(CAM.position).dot(d);if(z<.04||z>6)return;TG.copy(CAM.position).addScaledVector(d,z);dist=z}
function enMesa_(x,y){const b=cv.getBoundingClientRect();ndc.set((x-b.left)/b.width*2-1,-(y-b.top)/b.height*2+1);camSet();CAM.updateMatrixWorld();ray.setFromCamera(ndc,CAM);const o=ray.ray.origin,d=ray.ray.direction;if(d.y>-.02)return null;const t=-o.y/d.y,p=o.clone().addScaledVector(d,t);return p.x>TBL.x0-.05&&p.x<TBL.x1+.05&&p.z>TBL.z0-.05&&p.z<TBL.z1+.05?p:null}
function foco(x,y){let h=null;for(const [i,j] of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]]){const q=pick({clientX:x+16*i,clientY:y+16*j});if(q&&!(q.object.userData.noFit&&!q.object.userData.k)&&(!h||q.distance<h.distance-.05))h=q}if(!h){const p=enMesa_(x,y);if(p)ancla(p);return}const g=h.object.geometry;if(!g.boundingBox)g.computeBoundingBox();FB.copy(g.boundingBox).applyMatrix4(h.object.matrixWorld);const c=FB.getCenter(V3());FOC=Math.hypot(c.x-h.point.x,c.z-h.point.z)<.06?V3(c.x,h.point.y,c.z):h.point.clone();ancla(h.point)}
const PVT=V3();function pivote(){camSet();CAM.updateMatrixWorld();if(FOC&&D0&&dist>.88*D0)FOC=null;if(FOC){const w=FOC.clone().project(CAM);if(w.z<1&&Math.abs(w.x)<.95&&Math.abs(w.y)<.95){PVT.copy(FOC);return}}
 const q=SCN.piv?(typeof SCN.piv==='function'?SCN.piv():SCN.piv):[0,0,0,.2],v=V3();let b=1e9;for(let i=0;i<=12;i++){v.set(q[0],q[2]+(q[3]-q[2])*i/12,q[1]);const w=v.clone().project(CAM),d=Math.hypot(w.x,w.y*.8);if(w.z<1&&Math.abs(w.x)<.62&&Math.abs(w.y)<.8&&d<b){b=d;PVT.copy(v)}}if(b<1e8)return;
 ndc.set(0,0);ray.setFromCamera(ndc,CAM);const h=toca();if(h){PVT.copy(h.point);return}if(ray.ray.direction.y<-.02){const t=-ray.ray.origin.y/ray.ray.direction.y;if(t<dist*1.6){PVT.copy(ray.ray.origin).addScaledVector(ray.ray.direction,t);return}}PVT.copy(TG)}
const camB=()=>{const ca=Math.cos(az),sa=Math.sin(az),ce=Math.cos(el),se=Math.sin(el);return [V3(ca,0,-sa),V3(-se*sa,ce,-se*ca),V3(ce*sa,se,ce*ca)]};
function gira(da,de){const o=PVT.clone().sub(TG),k=camB().map(e=>e.dot(o));az+=da;el=cl(el+de,MDAQ&&MDAQ.em||.02,1.45);const n=camB();TG.copy(PVT);n.forEach((e,i)=>TG.addScaledVector(e,-k[i]));invalidate(true)}
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
let fly=null;function flyTo(tg,d,a,e){touched=true;fly={t0:performance.now(),dur:650,a:{az,el,dist,tg:TG.clone()},b:{az:a===undefined?az:a,el:e===undefined?el:e,dist:d,tg:tg.clone()}};invalidate(true)}
// doble clic: acerca; otro doble clic sobre lo mismo devuelve la vista anterior
let zb=null;function zoomTo(key,tg,d,a,e){const cT=fly?fly.b.tg:TG,cD=fly?fly.b.dist:dist,en=zb&&cT.distanceTo(zb.tg)<Math.max(.05,zb.d*.5)&&cD<zb.d*1.7;if(en&&zb.key===key){const p=zb.prev;zb=null;FOC=null;flyTo(p.tg,p.dist,p.az,p.el);touched=p.touched;return}zb={key,tg:tg.clone(),d,prev:en?zb.prev:{az,el,dist,tg:TG.clone(),touched}};FOC=tg.clone();flyTo(tg,d,a,e)}

/* ================= vistas de frente y recuadros ================= */
const DARK=new THREE.Color(0x050608),PAG=new THREE.Color(dk()?'#0f141a':'#ffffff'),CLARO=new THREE.Color(dk()?'#9aa1a8':'#e9ebea');WET.u.uCB.value.copy(PAG);
function rectIn(el,br,b=0){const r=el.getBoundingClientRect();if(el._off)return {el,x:0,y:0,w:0,h:0};return {el,x:Math.round(r.left-br.left)+b,y:Math.round(r.top-br.top)+b,w:Math.round(r.width)-2*b,h:Math.round(r.height)-2*b}}
// vista sin perspectiva: un milímetro mide lo mismo en toda la imagen. cen: punto al que mira; dir: hacia dónde mira; up: arriba; sx: metros a lo ancho; pl: distancia delante y detrás del punto que se dibuja
const OCAM=new THREE.OrthographicCamera(-1,1,1,-1,.01,2);
function drawOrtho(q,cen,dir,up,sx,o={}){if(RECU.on&&q.el)RECU.pon(q.el,cen,dir,sx,o);if(q.w<20||q.h<14)return;{const i=INS.L.length,r=INS.P[i];if(HQ&&r&&r.w===q.w&&r.h===q.h&&(i+INS.n)%2){r.x=q.x;r.y=box.clientHeight-q.y-q.h;INS.L.push(r);AFI.pega(r);INS.f=true;return}}const zr=q.el&&q.el._rz;if(zr&&zr.z>1){cen=cen.clone().addScaledVector(dir.clone().cross(up).normalize(),zr.x*sx).addScaledVector(up,-zr.y*sx*q.h/q.w);sx/=zr.z}
 // o.e: hay una escala a la vista; [eje ('x' o 'y'), dónde está su origen, división (m), cuánto se puede acercar como mucho]. Se ajustan un poco el tamaño y el centro para que cada división mida un número entero de puntos de la pantalla: así todas las rayas se ven iguales
 const pr=R3.getPixelRatio(),W_=Math.floor(q.w*pr),H_=Math.floor(q.h*pr),ss=HQ&&pr<1.9&&W_*H_<1.2e5?2:1,sy=ss<2&&o.sy&&HQ&&pr<1.9?2:ss; // los recuadros se dibujan al doble y se reducen, se mueva algo o no: así no cambia su aspecto al pararse. o.sy: una vista más grande, solo el doble de alta (para que la línea del agua no salga a escalones)
 if(o.e){const [k,g,st=.001,mz=1.2]=o.e,A=k==='x'?dir.clone().cross(up).normalize():up,n=W_*st/sx;let N=Math.ceil(n-.35);if(N>n*mz)N--;if(N>=2&&(!(zr&&zr.z>1)||Math.abs(N/n-1)<.03)){sx=W_*st/N;const t=((g.isVector3?g.dot(A):g)-cen.dot(A))/st*N+(k==='x'?W_:H_)/2;cen=cen.clone().addScaledVector(A,(t-Math.floor(t)-.5)*st/N)}}
 const hw=sx/2,hh=hw*q.h/q.w,a=o.near??.4,b=o.far??.4;OCAM.left=-hw;OCAM.right=hw;OCAM.top=hh;OCAM.bottom=-hh;OCAM.near=.001;OCAM.far=a+b;OCAM.up.copy(up);OCAM.position.copy(cen).addScaledVector(dir,-a);OCAM.lookAt(cen.clone().add(dir.clone().multiplyScalar(b||.1)));OCAM.updateProjectionMatrix();OCAM.updateMatrixWorld();
 const bg=SC.background,cb=WET.u.uCB.value.clone(),vy=box.clientHeight-q.y-q.h,fv=FON.visible;SC.background=null;R3.setClearColor(o.bg||CLARO,1);WET.u.uCB.value.copy(o.bg||CLARO);LODV.o=sx/(q.w*pr*ss);LODV.k=1.6;if(o.bg)FON.visible=false;q.sala='r'+INS.L.length;
 if(HQ){const r={t:drawView(OCAM,q,o.mk??1,o.wk??64,false,ss,sy),x:q.x,y:vy,w:q.w,h:q.h};INS.L.push(r);AFI.pega(r)}
 else{R3.setScissorTest(true);R3.setViewport(q.x,vy,q.w,q.h);R3.setScissor(q.x,vy,q.w,q.h);R3.clear();const ac=R3.autoClear;R3.autoClear=false;drawView(OCAM,q,o.mk??1,o.wk??64);R3.autoClear=ac;R3.setScissorTest(false);R3.setViewport(0,0,box.clientWidth,box.clientHeight)}
 FON.visible=fv;SC.background=bg;WET.u.uCB.value.copy(cb)}
// recuadro fijo sobre la escena. o.draw(br): qué se dibuja en él; o.click: qué hace al pulsarlo. La rueda sobre un recuadro se queda en él: no mueve la escena de detrás
function mkPin(id,html,lab,o={}){const el=document.createElement(o.click?'button':'div');if(o.click){el.type='button';el.onclick=o.click}el.id=id;el.className='pin '+(o.cls||'');if(lab)el.setAttribute('aria-label',lab);el.innerHTML=html;box.appendChild(el);for(const k of['pointerdown','dblclick'])el.addEventListener(k,e=>e.stopPropagation());el.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation()},{passive:false});const p=Object.assign({el},o);PINS.push(p);return p}
// «Vista inicial» y ↺ devuelven también los recuadros a su tamaño: _ini lo pone quien los amplía
const pinIni=()=>{for(const p of PINS)for(const e of p.el.querySelectorAll('*'))if(e._ini)e._ini()};
let WIN=null; // ventana de medida abierta
// Los recuadros solo se vuelven a dibujar si ha cambiado algo en la mesa; si solo se mueve la vista, se llevan otra vez al lienzo como estaban
// Mientras algo se mueve se rehace en cada fotograma la mitad de los recuadros, por turno; al pararse se rehacen todos, ya con el dibujo fino (INS.f: falta hacerlo)
const INS={v:-1,L:[],P:[],n:0,f:false};
// Los recuadros que repiten lo que ya se lee en el aparato. Con RECU.on=true (lo pide cada práctica), uno de lectura se retira cuando lo que enseña se ve en el propio aparato casi igual de grande, de frente y sin nada delante, y deja ver lo que tapaba; al alejarse o ponerse de lado, vuelve. Si se ha ampliado a propósito, se queda. De los que dibuja drawOrtho ya se sabe qué punto enseñan, desde dónde y cuánto abarcan; la malla que lleva cada pantalla se busca sola; rep, en las opciones de drawOrtho: lo de frente que hay que estar (coseno; .94, si no se dice) o una función de la dirección en que se mira; si no, RECU.disp(su lienzo, la malla plana del aparato)
const RECU=(()=>{const L=[],p=V3(),d=V3(),w=V3(),q=V3(),R={on:false,L,k:0},de=el=>{if(el._rep===undefined){const g=el.closest('.pin.lect figure');el._rep=g&&!el.closest('#pinE')?{el,g,on:false,t:0}:null;if(el._rep)L.push(el._rep)}return el._rep};
 R.pon=(el,c,n,a,o)=>{const s=de(el);if(s)Object.assign(s,{c,n:n.clone().negate(),a,fr:o.rep??.94,e:(o.near??.02)+.008})};
 R.disp=(el,m,fr=.74)=>{const s=de(el);if(s)Object.assign(s,{m,fr,e:.006})};
 // la vista principal: ¿se ve ahí el punto, a la escala del recuadro, sin un panel encima ni una pieza delante?
 const ve=(s,br)=>{const an=s.el.clientWidth;if(s.m){const g=s.m.geometry;if(!g.boundingBox)g.computeBoundingBox();s.c=q.setFromMatrixPosition(s.m.matrixWorld);s.n=w.set(0,0,1).transformDirection(s.m.matrixWorld).clone();s.a=(g.boundingBox.max.x-g.boundingBox.min.x)*s.m.matrixWorld.getMaxScaleOnAxis()}
  if(!an||!s.c||s.g.classList.contains('gra'))return false;const l=p.copy(s.c).sub(CAM.position).length(),z=p.dot(CAM.getWorldDirection(d));if(z<.01||(s.fr.call?!s.fr(w.copy(p).divideScalar(l),s.on):-p.dot(s.n)/l<s.fr-(s.on?.02:0))||box.clientHeight/(2*Math.tan(CAM.fov*Math.PI/360)*z)*s.a/an<(s.on?.68:.80))return false;
  w.copy(s.c).project(CAM);if(Math.abs(w.x)>.94||Math.abs(w.y)>.94)return false;const e=document.elementFromPoint(br.left+(w.x+1)/2*br.width,br.top+(1-w.y)/2*br.height);if(e&&e!==cv&&e!==box&&!s.g.contains(e))return false;
  const n=performance.now();if(n-s.t>150){s.t=n;ray.set(CAM.position,p.divideScalar(l));ray.near=0;ray.far=Math.max(.01,l-s.e);const h=toca();ray.far=Infinity;s.li=!h||!!h.object.userData.vid}else R.k="";return s.li};
 R.mira=()=>{const k=[az,el,dist,TG.x,TG.y,TG.z,VRS,box.clientWidth,box.clientHeight].join();if(k===R.k)return false;R.k=k;if(!R.ini){R.ini=true;for(const c of box.querySelectorAll('.pin.lect figure canvas'))if(c._dsp&&!c._rep)SC.traverse(o=>{if(!c._rep&&o.isMesh&&o.material.map===c._dsp.t)R.disp(c,o)})}let m=false;const br=box.getBoundingClientRect();
  for(const s of L){const v=ve(s,br);if(v===s.on)continue;s.on=v;s.g.classList.toggle('sob',v);s.el._off=v||s.g.style.visibility==='hidden';m=true}return m};return R})();
function insDraw(){if(RECU.on&&!WIN&&RECU.mira())INS.v=-1;if(HQ&&!WIN&&INS.v===VRS&&!(INS.f&&!RUN)){for(const r of INS.L)AFI.pega(r);return}INS.P=RUN&&!WIN&&INS.v>=0?INS.L:[];INS.L=[];INS.f=false;INS.n++;INS.v=WIN?-1:VRS;const br=box.getBoundingClientRect();if(WIN){if(WIN.draw)WIN.draw(br);return}
 for(const p of PINS)if(p.draw&&p.el.offsetParent){if(!p.zr){p.zr=true;for(const e of p.el.querySelectorAll('.rz'))detalle(e,p.el)}p.draw(br)}
 if(RUN)INS.f=true}
// Los recuadros de detalle también se amplían: rueda o dos dedos, en el punto donde están (el segundo dedo puede caer fuera del recuadro); arrastrando se desplaza lo ampliado, y con doble clic o doble toque el recuadro entero se hace grande y vuelve
function detalle(el,pin){const Z=el._rz={z:1,x:0,y:0},P=new Map(),fg=el.closest('figure')||el,ap=()=>{const m=.5-.5/Z.z;Z.x=cl(Z.x,-m,m);Z.y=cl(Z.y,-m,m);el.style.cursor=Z.z>1?'grab':'zoom-in';invalidate()},zp=(X,Y,z1)=>{const r=el.getBoundingClientRect(),q=1/Z.z-1/z1;Z.x+=(cl((X-r.left)/r.width,0,1)-.5)*q;Z.y+=(cl((Y-r.top)/r.height,0,1)-.5)*q;Z.z=z1};let d0=0,t0=0,mv=0,dn=null;
 el.style.touchAction='none';el.style.cursor='zoom-in';el.title='Rueda o dos dedos para acercar; doble clic para agrandar o reducir';
 el.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();zp(e.clientX,e.clientY,cl(Z.z*Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015)),1,10));ap()},{passive:false});
 const dos=()=>{const p=[...P.values()];return [Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]),(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2]},abre=e=>{P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===2){d0=dos()[0];mv=9}};
 el.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();if(!P.size){mv=0;dn=[e.clientX,e.clientY]}abre(e)});
 addEventListener('pointerdown',e=>{if(P.size===1&&!P.has(e.pointerId)&&e.pointerType==='touch'){e.stopPropagation();e.preventDefault();abre(e)}},true);
 addEventListener('pointermove',e=>{const o=P.get(e.pointerId);if(!o)return;e.stopPropagation();P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size>=2){const [d,x,y]=dos();if(d0>0)zp(x,y,cl(Z.z*d/d0,1,10));d0=d;ap();return}if(dn&&Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>5)mv=9;if(Z.z>1){Z.x-=(e.clientX-o[0])/el.clientWidth/Z.z;Z.y-=(e.clientY-o[1])/el.clientHeight/Z.z;ap()}},true);
 // El recuadro ampliado se abre junto a los demás, sin taparlos, ni a ellos ni al panel, y entero dentro de la escena: en el hueco en el que cabe más grande, el más cercano a su sitio, que se le guarda (hu). Si no hay hueco (en un móvil), se retiran los que tape
 let hu=null,G0=null;const sitio=()=>{const B=box.getBoundingClientRect(),Q=pin.getBoundingClientRect(),[w,h,c]=G0,a=hu.getBoundingClientRect(),FG=PINS.flatMap(p=>[...p.el.querySelectorAll('figure')]).filter(f=>f!==fg),O=[...FG,mcBox,...document.querySelectorAll('.pcb,.calov.esc.on .x')].filter(f=>f&&f.offsetParent).map(f=>f.getBoundingClientRect()),km=Math.min(.64*B.height/h,3.2),kn=Math.min(1.5,km*.9),X0=B.left+10,X1=B.right-10,Y0=B.top+50,Y1=B.bottom-10;let m=null;
  const pr=(x0,y0,x1,y1,l)=>{const k=Math.min(km,(x1-x0)/w,(y1-y0-c)/h);if(!l&&(k<kn||O.some(r=>r.right>x0+1&&r.left<x1-1&&r.bottom>y0+1&&r.top<y1-1)))return;const W=w*k,H=h*k+c,x=cl(a.left,x0,x1-W),y=cl(a.top,y0,y1-H),s=k-.003*Math.hypot(x+W/2-a.left-a.width/2,y+H/2-a.top-a.height/2);if(!m||s>m.s)m={s,k,x,y,W,H}};
  for(const x0 of[X0,...O.map(r=>r.right+8)])for(const y0 of[Y0,...O.map(r=>r.bottom+8)])for(const x1 of[X1,...O.map(r=>r.left-8)])for(const y1 of[Y1,...O.map(r=>r.top-8)])if(x1-x0>w&&y1-y0>h+c)pr(x0,y0,x1,y1);
  if(!m){const q=document.querySelector('.pcb');pr(X0,q&&q.offsetWidth?q.getBoundingClientRect().bottom+8:Y0,X1,Y1,true)}
  for(const f of FG){const r=f.getBoundingClientRect(),t=r.right>m.x&&r.left<m.x+m.W&&r.bottom>m.y&&r.top<m.y+m.H;f.style.visibility=t?'hidden':'';for(const q of f.querySelectorAll('.rz'))q._off=t||f.classList.contains('sob')}
  Object.assign(fg.style,{position:'absolute',left:Math.round(m.x-Q.left)+'px',top:Math.round(m.y-Q.top)+'px',zIndex:4});el.style.setProperty('width',Math.round(w*m.k)+'px','important');el.style.setProperty('height',Math.round(h*m.k)+'px','important')};
 const gran=()=>{const on=!fg.classList.contains('gra');if(on){G0=[el.offsetWidth,el.offsetHeight,fg.offsetHeight-el.offsetHeight];hu=document.createElement('div');hu.style.cssText='flex:none;visibility:hidden;width:'+fg.offsetWidth+'px;height:'+fg.offsetHeight+'px';fg.before(hu);fg.style.position='absolute';sitio()}else{hu.remove();hu=null;for(const f of PINS.flatMap(p=>[...p.el.querySelectorAll('figure')])){f.style.visibility='';for(const q of f.querySelectorAll('.rz'))q._off=f.classList.contains('sob')}fg.style.position=fg.style.left=fg.style.top=fg.style.zIndex='';el.style.width=el.style.height='';if(pin.classList.contains('col'))columna(true);Z.z=1;Z.x=Z.y=0}fg.classList.toggle('gra',on);ap()};
 new ResizeObserver(()=>{if(hu)sitio()}).observe(box);
 el._ini=()=>{if(fg.classList.contains('gra'))gran();else if(Z.z>1){Z.z=1;ap()}};
 const up=e=>{if(!P.has(e.pointerId))return;P.delete(e.pointerId);d0=0;if(e.type==='pointerup'&&!P.size&&mv<5){const t=e.timeStamp;if(t-t0<380){t0=0;gran()}else t0=t}};addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true);el.addEventListener('dblclick',e=>e.stopPropagation())}
// Imagen ampliable: v.cx, v.cy (centro) y v.z (aumento) en las unidades de o; rueda o dos dedos amplían donde está el puntero; al arrastrar el fondo se desplaza. o.hit(m, tol, dedo): qué hay en ese punto; devuelve {move(m), cur, tap()} o nada
function visor(el,o){const v={z:1,cx:o.cx,cy:o.cy},ZM=o.zm||16,P=new Map();let dr=null,d0=0,m0=null;el.style.touchAction='none';
 v.geo=()=>{const w=el.clientWidth||1,h=el.clientHeight||1,sx=Math.max(o.w,o.h*w/h)/v.z;return {w,h,sx,sy:sx*h/w,k:w/sx}};
 v.clamp=()=>{const g=v.geo(),L=o.lim,f=(c,a,b,s)=>b-a<=s?(a+b)/2:cl(c,a+s/2,b-s/2);if(L){v.cx=f(v.cx,L[0],L[1],g.sx);v.cy=f(v.cy,L[2],L[3],g.sy)}};
 v.at=(X,Y)=>{const r=el.getBoundingClientRect(),g=v.geo();return [v.cx-g.sx/2+(X-r.left)/g.k,v.cy+g.sy/2-(Y-r.top)/g.k]};
 v.px=(x,y)=>{const g=v.geo();return [(x-v.cx+g.sx/2)*g.k,(v.cy+g.sy/2-y)*g.k]};
 v.home=()=>{v.z=o.z0||1;v.cx=o.cx;v.cy=o.cy;if(o.onHome)o.onHome();v.clamp();invalidate()};
 v.zoomAt=(X,Y,z1)=>{const m=v.at(X,Y);v.z=cl(z1,1,ZM);const n=v.at(X,Y);v.cx+=m[0]-n[0];v.cy+=m[1]-n[1];v.clamp();invalidate()};
 const pd=()=>{const p=[...P.values()];return Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1])},pm=()=>{const p=[...P.values()];return [(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2]};
 el.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();v.zoomAt(e.clientX,e.clientY,v.z*Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015)))},{passive:false});
 el.addEventListener('pointerdown',e=>{e.stopPropagation();try{el.setPointerCapture(e.pointerId)}catch(_){}P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size>=2){dr={k:'pinch'};d0=pd();m0=pm();return}
  const g=v.geo(),t=e.pointerType==='touch',m=v.at(e.clientX,e.clientY),h=o.hit&&o.hit(m,(t?9:2)/g.k,t);dr=h&&h.move?{k:'obj',h}:{k:'pan',x:e.clientX,y:e.clientY,cx:v.cx,cy:v.cy,h};el.classList.add('mv')});
 el.addEventListener('pointermove',e=>{if(!P.has(e.pointerId)){const h=o.hit&&o.hit(v.at(e.clientX,e.clientY),2/v.geo().k,false);el.style.cursor=h?h.cur||'grab':'';return}e.stopPropagation();P.set(e.pointerId,[e.clientX,e.clientY]);if(!dr)return;
  if(dr.k==='pinch'){if(P.size<2)return;const d1=pd(),m1=pm();if(d0>0&&d1>0)v.zoomAt(m1[0],m1[1],v.z*d1/d0);const g=v.geo();v.cx-=(m1[0]-m0[0])/g.k;v.cy+=(m1[1]-m0[1])/g.k;v.clamp();d0=d1;m0=m1;invalidate();return}
  if(dr.k==='obj'){dr.h.move(v.at(e.clientX,e.clientY));return}
  const g=v.geo();if(Math.hypot(e.clientX-dr.x,e.clientY-dr.y)>4)dr.mv=true;v.cx=dr.cx-(e.clientX-dr.x)/g.k;v.cy=dr.cy+(e.clientY-dr.y)/g.k;v.clamp();invalidate()});
 const up=e=>{P.delete(e.pointerId);if(!dr)return;if(dr.k==='pinch'){if(P.size<2)dr=null;return}if(dr.k==='pan'&&!dr.mv&&dr.h&&dr.h.tap&&e.type==='pointerup')dr.h.tap();if(dr.k==='obj'&&dr.h.end)dr.h.end();dr=null;el.classList.remove('mv')};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 el.addEventListener('dblclick',e=>{e.stopPropagation();if(!(o.hit&&o.hit(v.at(e.clientX,e.clientY),2/v.geo().k,false)))v.home()});return v}
// Un detalle que también se amplía (rueda o dos dedos, en el punto donde está el puntero) y se desplaza: deja en el elemento _z, _px y _py (en fracciones de su tamaño)
function zoomable(el,apply){el._z=1;el._px=0;el._py=0;el.style.touchAction='none';const P=new Map();let d0=0;
 const lim=()=>{const m=.5-.5/el._z;el._px=cl(el._px,-m,m);el._py=cl(el._py,-m,m);apply()},zp=(cx,cy,z1)=>{const r=el.getBoundingClientRect(),q=1/el._z-1/z1;el._px+=((cx-r.left)/r.width-.5)*q;el._py+=((cy-r.top)/r.height-.5)*q;el._z=z1};
 el.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();zp(e.clientX,e.clientY,cl(el._z*Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015)),1,8));lim()},{passive:false});
 const two=()=>{const p=[...P.values()];return [Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]),(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2]};
 el.addEventListener('pointerdown',e=>{e.stopPropagation();P.set(e.pointerId,[e.clientX,e.clientY]);try{el.setPointerCapture(e.pointerId)}catch(_){}if(P.size===2)d0=two()[0]});
 el.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;e.stopPropagation();const o=P.get(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size>=2){const [d,x,y]=two();if(d0>0)zp(x,y,cl(el._z*d/d0,1,8));d0=d}else if(el._z>1){el._px-=(e.clientX-o[0])/el.clientWidth/el._z;el._py-=(e.clientY-o[1])/el.clientHeight/el._z}lim()});
 const up=e=>{P.delete(e.pointerId);d0=0};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('dblclick',e=>{e.stopPropagation();el._z=1;el._px=el._py=0;apply()})}
// Ventana de medida sobre la escena. o: title, html, open(), close(), draw(br), resize()
function ventana(o){const card=$('.left .card'),e=document.createElement('div'),W={on:false,el:e,draw:o.draw};e.className='calov zmw '+(o.cls||'');e.innerHTML='<div class="zl"><div class="ch"><h3>'+o.title+'</h3><button class="x" type="button">Cerrar</button></div>'+o.html+'</div>';card.appendChild(e);
 // en el ordenador el panel de mandos sigue a la vista, en su esquina; si está arriba, el título y «Cerrar» quedan a su izquierda
 const room=()=>{const pc=card.getBoundingClientRect(),q=mcBox.getBoundingClientRect(),in1=!PM(),top=in1&&(q.top+q.bottom)/2<(pc.top+pc.bottom)/2;e.style.setProperty('--zrp',top?Math.round(pc.right-q.left)+'px':'0px');e.style.setProperty('--mch',in1?Math.round((top?q.bottom-pc.top:pc.bottom-q.top)+5)+'px':'0px');e.classList.toggle('pt',top);e.classList.toggle('pb',in1&&!top)};
 W.show=()=>{if(WIN===W)return;if(WIN)WIN.hide();WIN=W;W.on=true;e.classList.add('on');card.classList.add('meas');room();if(o.open)o.open();mcSync();invalidate()};
 W.hide=()=>{if(WIN!==W)return;WIN=null;W.on=false;e.classList.remove('on');card.classList.remove('meas');if(o.close)o.close();mcSync();invalidate()};
 e.querySelector('.x').onclick=W.hide;new ResizeObserver(()=>{if(W.on){room();if(o.resize)o.resize();invalidate()}}).observe(e);return W}
// Medir en la propia escena, sin ventana: la cámara va al sitio en que se mide y, al cerrar, vuelve a donde estaba. o: vista(): [punto, distancia, giro, altura]; open(), close(). Se cierra con su botón, con «atrás», con Escape o con «Vista inicial»
let MDAQ=null;function medirAqui(o){const e=document.createElement('div'),W={on:false,el:e};let a=null;e.className='calov esc';e.innerHTML='<button class="x" type="button">Cerrar</button>';$('.left .card').appendChild(e);
 // «Cerrar», al lado de los recuadros si están en columna; si no cabe, debajo
 const sit=()=>{const c=[...document.querySelectorAll('.left .card .pin.fix.col')].find(q=>q.offsetParent),x=c?c.offsetLeft+c.offsetWidth+8:0,b=c&&x+e.offsetWidth+6>$('.left .card').clientWidth;e.style.left=c?(b?c.offsetLeft:x)+'px':'';e.style.top=b?c.offsetTop+c.offsetHeight+9+'px':''};
 W.va=()=>{const v=o.vista();sit();zb=null;FOC=null;flyTo(...v)};
 W.show=()=>{if(W.on)return;if(WIN)WIN.hide();if(MDAQ)MDAQ.hide();a=fly?[fly.b.tg,fly.b.dist,fly.b.az,fly.b.el,touched]:[TG.clone(),dist,az,el,touched];MDAQ=W;W.on=true;e.classList.add('on');if(o.open)o.open();
  W.va();mcSync();invalidate()};
 W.hide=q=>{if(!W.on)return;MDAQ=null;W.on=false;e.classList.remove('on');if(o.close)o.close();if(q!==false){zb=null;FOC=null;flyTo(a[0],a[1],a[2],a[3]);touched=a[4]}mcSync();invalidate()};
 e.querySelector('.x').onclick=()=>W.hide();return W}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#dlg').hidden)$('#dlg').hidden=true;else if(WIN)WIN.hide();else if(MDAQ)MDAQ.hide()}});

/* ================= interacción ================= */
// KEYS[k]: qué se puede hacer con la pieza k. cur: puntero; grab(h, e): empieza a arrastrarla y devuelve {move(e), end()}; tap(h): un toque; mar: se coge también un poco al lado (junto, más abajo); dbl: [punto, distancia, giro, altura] de la vista de cerca; des: el doble clic deshace los dos toques; dcl: ver «el doble clic», más abajo
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2(),PICK=[];ray.layers.set(0);
function pickList(){PICK.length=0;for(const b of BODIES)for(const q of b.casters)if(q.layers.mask&1)PICK.push(q);SC.traverse(q=>{if(q.isMesh&&q.userData.pick)PICK.push(q)})}
function setRay(e){const b=cv.getBoundingClientRect();ndc.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);camSet();CAM.updateMatrixWorld();ray.setFromCamera(ndc,CAM)}
// Lo primero que toca el rayo, de lo que se ve: ni piezas guardadas ni lo que tapa la mesa. El vidrio de un recipiente (zonaV, en vas.js) solo cuenta si no hay nada dentro: vid es lo ancho que es
function toca(){let v=null,l=0;for(const h of ray.intersectObjects(PICK,false)){let o=h.object;while(o&&o.visible)o=o.parent;if(o)continue;if(v&&h.distance>l)break;if(h.object.userData.vid){v=h;l=h.distance+h.object.userData.vid;continue}
  const p=ray.ray.origin,d=ray.ray.direction,H=SCN.hole;if(TBL&&h.point.y<-.003&&p.y>0){const t=-p.y/d.y,x=p.x+d.x*t,z=p.z+d.z*t;if(x>TBL.x0&&x<TBL.x1&&z>TBL.z0&&z<TBL.z1&&!(H&&x>H[0]&&x<H[1]&&z>H[2]&&z<H[3]))return v}return h}return v}
function pick(e){if(window.__draw===false)SC.updateMatrixWorld();setRay(e);return toca()}
const PL=new THREE.Plane(),PQ=V3();
const planePt=(n,p)=>{PL.setFromNormalAndCoplanarPoint(n,p);return ray.ray.intersectPlane(PL,PQ)?PQ.clone():null};
// KEYS[k].mar: lo que se arrastra y es fino o pequeño (una varilla, un gancho, una pesa) se coge también un poco al lado, para no tener que acertarle: a 18 puntos con el ratón y a 28 con el dedo, por lo que diga mar (1, o una función, si solo vale a veces). No, si ahí mismo hay algo que ya se arrastra o si a la pieza la tapa otra. Un toque sin mover sigue siendo de lo que hay justo debajo
function junto(e,h){const L=[];for(const q of PICK){const K=KEYS[q.userData.k],m=K&&(typeof K.mar==='function'?K.mar():K.mar);if(m)L.push([q,+m])}if(!L.length)return null;const R=e.pointerType==='touch'?28:18;let v=null;
 for(let j=1;j<5&&!v;j++)for(let i=0;i<8&&!v;i++){const a=i*Math.PI/4,r=R*j/4,O=L.filter(q=>q[1]>=j/4).map(q=>q[0]);setRay({clientX:e.clientX+r*Math.cos(a),clientY:e.clientY+r*Math.sin(a)});v=ray.intersectObjects(O,false).find(g=>{let o=g.object;while(o&&o.visible)o=o.parent;return !o&&!(h&&g.distance>h.distance+.02)})}setRay(e);return v||null}
let mode=null,down=null;const PTR=new Map();let pd0=0,pm0=null;
const pdist=()=>{const p=[...PTR.values()];return Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1])},pmid=()=>{const p=[...PTR.values()];return [(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2]};
box.addEventListener('contextmenu',e=>e.preventDefault());
box.addEventListener('pointerdown',e=>{box.setPointerCapture(e.pointerId);PTR.set(e.pointerId,[e.clientX,e.clientY]);
 if(PTR.size>=2){if(down&&down.d&&down.d.end)down.d.end();mode='pinch';touched=true;pd0=pdist();pm0=pmid();foco(...pm0);return}
 down={x:e.clientX,y:e.clientY,moved:false,k:null};const h=pick(e),k=h&&h.object.userData.k,left=e.button===0&&!e.shiftKey,K=k&&KEYS[k];down.k=k;down.h=h;dclToma(k,h,e);
 if(left){let d=K&&K.grab?K.grab(h,e):null;if(!d){const g=junto(e,h);if(g)d=KEYS[g.object.userData.k].grab(g,e)}if(d){mode='obj';down.d=d;box.classList.add('dragging');return}}
 mode=(e.button===2||e.shiftKey)?'pan':'orbit';if(mode==='pan'){const p=h?h.point:enMesa_(e.clientX,e.clientY);if(p)ancla(p)}box.classList.add('dragging')});
box.addEventListener('pointermove',e=>{
 if(PTR.has(e.pointerId))PTR.set(e.pointerId,[e.clientX,e.clientY]);
 if(mode==='pinch'&&PTR.size>=2){const d1=pdist(),m1=pmid();if(pd0>0&&d1>0){zoomA(m1[0],m1[1],dist*pd0/d1)}if(pm0)pan(m1[0]-pm0[0],m1[1]-pm0[1]);pd0=d1;pm0=m1;return}
 if(!down){hover(e);return}
 if(Math.hypot(e.clientX-down.x,e.clientY-down.y)>5)down.moved=true;
 if(mode==='obj'){setRay(e);down.d.move(e);return}
 if(!down.moved)return;touched=true;
 if(mode==='orbit'){if(down.px===undefined)pivote();gira(-(e.clientX-(down.px??down.x))*.008,(e.clientY-(down.py??down.y))*.006);down.px=e.clientX;down.py=e.clientY}
 else if(mode==='pan'){pan(e.clientX-(down.px??down.x),e.clientY-(down.py??down.y));down.px=e.clientX;down.py=e.clientY}});
// KEYS[k].des: un doble clic en la pieza solo acerca la vista. Sus dos toques se deshacen: todo vuelve a como estaba antes del primero y se recorre el tiempo que ha pasado desde entonces, así que una medida en marcha sigue sin enterarse (S y D, con números y listas nada más)
let DSH=null,RELOJ=0;function deshaz(d){Object.assign(S,JSON.parse(d.S));Object.assign(D,JSON.parse(d.D));for(let r=RELOJ-d.r;r>1e-6;r-=.02)paso(Math.min(.02,r));mcSync();invalidate()}
function endPtr(e){PTR.delete(e.pointerId);if(mode==='pinch'){if(PTR.size<2){mode=null;down=null;box.classList.remove('dragging')}else{pd0=pdist();pm0=pmid()}return}
 if(down&&down.d&&down.d.end)down.d.end();
 if(down&&!down.moved&&e.type==='pointerup'&&down.k&&KEYS[down.k]&&KEYS[down.k].tap){const K=KEYS[down.k];if(K.des){const t=performance.now();if(!DSH||t-DSH.t>700||Math.hypot(e.clientX-DSH.x,e.clientY-DSH.y)>9)DSH={k:down.k,t,x:e.clientX,y:e.clientY,r:RELOJ,S:JSON.stringify(S),D:JSON.stringify(D)}}K.tap(down.h)}
 mode=null;down=null;box.classList.remove('dragging');if(!AFI.ok)invalidate()}
['pointerup','pointercancel'].forEach(k=>box.addEventListener(k,endPtr));
// la rueda acerca o aleja siempre, también sobre un mando: los mandos se mueven arrastrándolos o con su deslizador
let focT=0;box.addEventListener('wheel',e=>{e.preventDefault();
 if(e.deltaY<0&&performance.now()-focT>140)foco(e.clientX,e.clientY);focT=performance.now();zoomA(e.clientX,e.clientY,dist*Math.exp(e.deltaY*(e.ctrlKey?.01:.0012)));touched=true;invalidate(true)},{passive:false});
// El doble clic acerca la vista donde no hay nada que pulsar. Encima de una tecla, un botón, un mando o cualquier pieza que responda a un toque, dos pulsaciones seguidas son dos pulsaciones y la vista no se mueve (Rubén, 25 dic 2026, para todas las prácticas). Cuenta dónde cayó cada una de las dos: la primera puede haberse llevado la pieza
// KEYS[k].dcl, para lo que no sigue esa regla: 1, o h=>… que lo diga, si ahí el doble clic sí acerca (la caja de un cronómetro, que responde a un toque pero no es un botón; con des:1, sus dos toques se deshacen); 0, un mando que solo se arrastra, sin toque: tampoco acerca
// Con el dedo, lo que en la imagen mide menos de 30 puntos no se puede pulsar a propósito: si la vista no está ya de cerca, dos toques la acercan
const DCL=[],dclSi=(k,h)=>{const K=k&&KEYS[k];return !K||(K.dcl===undefined?!K.tap:!!(typeof K.dcl==='function'?K.dcl(h):K.dcl))},
 dclCerca=()=>!!zb&&(fly?fly.b.tg:TG).distanceTo(zb.tg)<Math.max(.05,zb.d*.5)&&(fly?fly.b.dist:dist)<zb.d*1.7,
 dclMide=k=>{let m=0;const p=V3();for(const q of PICK){if(q.userData.k!==k)continue;const g=q.geometry;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox,X=[],Y=[];for(let i=0;i<8;i++){p.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).applyMatrix4(q.matrixWorld).project(CAM);X.push(p.x);Y.push(p.y)}m=Math.max(m,Math.min((Math.max(...X)-Math.min(...X))*box.clientWidth,(Math.max(...Y)-Math.min(...Y))*box.clientHeight)/2)}return m},
 dclToma=(k,h,e)=>{DCL.push([dclSi(k,h)||e.pointerType==='touch'&&!dclCerca()&&dclMide(k)<30,e.clientX,e.clientY]);if(DCL.length>2)DCL.shift()};
// dclPon({k: dcl…}): para varias piezas a la vez
const dclPon=o=>{for(const k in o)if(KEYS[k])KEYS[k].dcl=o[k]};
box.addEventListener('dblclick',e=>{const [a,b]=DCL.splice(0);if(a&&!a[0]||b&&(!b[0]||Math.hypot(a[1]-b[1],a[2]-b[2])>30)){DSH=null;return}
 const d=DSH&&performance.now()-DSH.t<900&&Math.hypot(e.clientX-DSH.x,e.clientY-DSH.y)<9?DSH:null;DSH=null;if(d)deshaz(d);const h=d||pick(e);if(!h){if(zb)zoomTo(zb.key,zb.tg,zb.d,az,el);return}const k=d?d.k:h.object.userData.k,K=KEYS[k];if(K&&K.dbl===false)return;if(K&&K.dbl){const a=typeof K.dbl==='function'?K.dbl():K.dbl;if(!a)return;zoomTo(K.kz||k,a[0].isVector3?a[0]:V3(...a[0]),a[1],a[2],a[3]);return}const H=SCN.hole,P=h.point,fr=H&&P.y<-.004&&P.x>H[0]&&P.x<H[1]&&P.z>H[2]&&P.z<H[3];fr?zoomTo('pt',V3(P.x,Math.max(P.y,-.05),P.z),Math.max(.32,dist*.42),az,Math.max(el,.80)):zoomTo('pt',P,Math.max(.22,dist*.42))}); // lo que está dentro del fregadero se mira desde arriba: si no, la cámara quedaba metida en el canto de la mesa
let JUN=[0,false];function hover(e){const h=pick(e),K=h&&KEYS[h.object.userData.k],t=performance.now();let g=!!(K&&K.grab);if(!K||!K.grab&&!K.tap){if(t-JUN[0]>60)JUN=[t,!!junto(e,h)];g=JUN[1]}box.classList.toggle('grab',g);box.classList.toggle('ptr',!!(K&&K.tap&&!K.grab))}

/* ================= resalte de la pieza elegida ================= */
// Al elegir algo en el panel, la pieza que se va a mover se ilumina en azul un par de segundos, aunque la tape otra. HLG[k]: sus cuerpos
const HL=(()=>{const H={t0:0,k:null,on:false,L:new Map()},u={uA:{value:0},uC:{value:new THREE.Color('#1f8fff')}},V='varying vec3 vN,vP;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*p;}',o={uniforms:u,transparent:true,depthWrite:false,toneMapped:false},
  m1=new THREE.ShaderMaterial(Object.assign({vertexShader:V,depthTest:false,fragmentShader:'uniform float uA;uniform vec3 uC;varying vec3 vN,vP;void main(){gl_FragColor=vec4(uC,uA*.20);}'},o)),
  m2=new THREE.ShaderMaterial(Object.assign({vertexShader:V,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,fragmentShader:'uniform float uA;uniform vec3 uC;varying vec3 vN,vP;void main(){float f=pow(1.-abs(dot(normalize(vN),normalize(vP))),1.6);gl_FragColor=vec4(mix(uC,vec3(.72,.90,1.),f*.55),uA*(.34+.62*f));}'},o)),
  m3=new THREE.ShaderMaterial(Object.assign({side:THREE.BackSide,vertexShader:'void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);p.xyz+=n*.0011+n*.0016*-p.z;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform float uA;uniform vec3 uC;void main(){gl_FragColor=vec4(uC,uA*.95);}'},o));
 const get=k=>{let a=H.L.get(k);if(!a){a=[];for(const b of HLG[k]||[])for(const q of b.casters||[b])[m3,m1,m2].forEach((m,i)=>{const e=new THREE.Mesh(q.geometry,m);e.renderOrder=20+i;e.userData.noFit=true;e.visible=false;if(q.layers.mask&64)e.layers.set(6);e.matrixAutoUpdate=q.matrixAutoUpdate;e.position.copy(b.casters?V3():q.position);if(!b.casters){e.quaternion.copy(q.quaternion);e.scale.copy(q.scale)}q.parent.add(e);a.push(e)});H.L.set(k,a)}return a};
 H.show=k=>{if(!HLG[k])return;if(H.k&&H.k!==k)for(const e of get(H.k))e.visible=false;H.k=k;H.on=true;H.t0=0;for(const e of get(k))e.visible=true;invalidate()};
 H.step=now=>{if(!H.on)return false;if(!H.t0)H.t0=now;const t=(now-H.t0)/1000,T=1.9;if(t>=T){H.on=false;u.uA.value=0;for(const e of get(H.k))e.visible=false;return true}
  u.uA.value=Math.min(1,t/.12)*(1-Math.pow(Math.max(0,(t-1.2)/.7),1.5))*(.74+.26*Math.cos(2*Math.PI*t/.62));return true};return H})();

/* ================= bucle ================= */
// La escena se vuelve a dibujar cuando cambia algo; mientras paso(dt) devuelva true (algo se mueve solo), en cada fotograma. Si devuelve 'v', lo único que se mueve es una vibración muy pequeña (una membrana, un vástago): se dibuja unas treinta veces por segundo, sin rehacer los recuadros, y, si la práctica tiene vibra(u), con la cámara quieta se pasa a unas pocas imágenes ya hechas (AFI.viva)
// VQ: versión de la mesa con la que todo se quedó quieto; mientras no cambie, girar o acercar la vista no pone nada en marcha
let LT=0,RUN=false,VIV=false,TV=0,VQ=-1,ESPERA_=true; // ESPERA_: aún no se puede dibujar (pre.js)
function loop(now){frame=0;if(document.hidden||ESPERA_)return;
 const v0=VRS,cb=dirty,sep=now-LT,dt=RUN||VIV?cl(sep/1000,1e-4,1):0,ps=window.__frz||AFI.w&&!dirty||!RUN&&!VIV&&VRS===VQ?false:(RELOJ+=dt,paso(dt,now)),an=!!ps&&ps!=='v';AFI.w=false;VIV=ps==='v';if(an){dirty=true;VRS++}else{VQ=v0;if(INS.f||VIV&&(cb||!AFI.vok)&&now-TV>=30)dirty=true}if(dirty)TV=now;
 if(fly){const u=ease(Math.min(1,(now-fly.t0)/fly.dur));az=fly.a.az+(((fly.b.az-fly.a.az)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI)*u;el=fly.a.el+(fly.b.el-fly.a.el)*u;dist=fly.a.dist+(fly.b.dist-fly.a.dist)*u;TG.copy(fly.a.tg).lerp(fly.b.tg,u);if(u>=1)fly=null;dirty=true}
 const hl=HL.step(now);if(hl){dirty=true;VRS++}const lit=BAKE.step(now);if(lit){dirty=true;VRS++;if(sep<400&&!BAKE.nuevo)BAKE.per=sep>38?Math.max(3,BAKE.per*.75):sep<21?Math.min(36,BAKE.per*1.2):BAKE.per}LT=now;RUN=an;
 if(dirty&&!BAKE.nuevo){dirty=false;if(window.__draw!==false){camSet();CAM.updateMatrixWorld();R3.setClearColor(WIN?PAG:SC.background,1);if(WIN)R3.clear();else AFI.vista();insDraw()}AFI.ok=false;AFI.k=-1}
 if(AFI.on&&!AFI.ok&&!WIN&&!an&&!VIV&&!lit&&!hl&&!fly&&!mode&&!BAKE.nuevo&&window.__draw!==false){if(AFI.k<0)AFI.reset(now);else AFI.step(now);if(!AFI.ok&&!frame){AFI.w=true;frame=requestAnimationFrame(loop)}}
 if(HQ)AFI.vok=VIV&&!cb&&!WIN&&!lit&&!hl&&!fly&&!mode&&!BAKE.nuevo&&window.__draw!==false&&typeof vibra==='function'?AFI.viva(now):(AFI.vk=-1,false);
 if(an||lit||hl||BAKE.want&&!BAKE.busy&&HQ)invalidate();else if(VIV&&!frame)frame=requestAnimationFrame(loop);
 if(fly&&!frame)frame=requestAnimationFrame(loop)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(frame)cancelAnimationFrame(frame);frame=0;RUN=VIV=false}else invalidate()});
/* ================= sesión: al salir y volver a entrar, la práctica sigue como se dejó; al actualizar la página en el navegador, empieza de cero ================= */
// SESF: 1, la página se ha cerrado. Se queda en 0 si es ella la que se recarga al perder la imagen (window.__sola) o si el móvil la ha quitado de la memoria mientras se miraba otra cosa: ahí el alumno no ha pedido empezar. Lo que se dejó hace más de tres horas es de otra sesión: también de cero
const SESK='ifl:ses:'+location.pathname;let SESF=0;
const SES0=(()=>{try{const o=JSON.parse(sessionStorage.getItem(SESK)||'null'),n=performance.getEntriesByType('navigation')[0];if(o)o.r=!(Date.now()-o.t<108e5)||!!o.f&&(n?n.type==='reload':performance.navigation.type===1);return o}catch(e){return null}})(); // lo guardado; r: hay que empezar de cero
function sesPut(){try{sessionStorage.setItem(SESK,JSON.stringify({v:SESV,S,x:LAB,f:SESF,t:Date.now()}))}catch(e){}}
function sesIni(f){addEventListener('pagehide',()=>{SESF=window.__sola?0:1;sesPut()});addEventListener('pageshow',()=>{SESF=0});document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')sesPut()});
 const o=SES0,pon=s=>f(s,o.x,(k,a,b,d=0)=>{const v=+s[k];return isFinite(v)?cl(v,a,b):d});if(!o||o.v!==SESV||!o.S||!o.x)return;if(!o.r)return pon(o.S);
 // de cero, como con ↺: el estado de partida con los mismos aparatos (LAB), y así lo que ya se hubiera apuntado sigue valiendo. Los aparatos los recupera f; la parte es la que diga la dirección (#parte2)
 const q=JSON.parse(JSON.stringify(S));pon(q);if(typeof initState==='function'){S=initState();if(/^#parte\d/.test(location.hash))S.p=q.p}}

/* ================= mandos: en el ordenador, en un panel pequeño en una esquina; en el móvil, bajo la escena ================= */
const MC=[],mcBox=$('#mctl');
function mcRow(c){const r=document.createElement('div');r.className='mrow'+(c?' '+c:'');mcBox.appendChild(r);return r}
function mcSync(){for(const f of MC)f()}
// fila de pestañas: [clave, rótulo]; cur(): la elegida; go(k)
function mcTabs(L,cur,go,lab){const row=mcRow('segs');row.setAttribute('role','group');row.setAttribute('aria-label',lab||'Pieza que se maneja');for(const [k,t] of L){const b=document.createElement('button');b.type='button';b.className='mmbtn seg';b.innerHTML=t;b.onclick=()=>go(k);row.appendChild(b);MC.push(()=>{const on=cur()===k;if(b._on!==on){b._on=on;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}})}return row}
// deslizador; C(): {l(): rótulo, n: nombre, a, b, s: paso, f: ajuste fino, g(): valor, w(v): lo cambia, hl: pieza que se resalta} o null si no toca
function mcSl(C){const l=document.createElement('div'),s=document.createElement('span'),i=document.createElement('input'),bt=(t,q)=>{const b=document.createElement('button');b.type='button';b.className='mst';b.textContent=t;let T=0;const go=()=>{const c=C();if(c)c.w(cl(c.g()+q*c.f,c.a,c.b))},off=()=>{clearTimeout(T);clearInterval(T);T=0};
  b.onclick=e=>{if(!e.detail)go()};b.addEventListener('pointerdown',e=>{if(e.button)return;go();off();T=setTimeout(()=>{T=setInterval(go,70)},420)});for(const k of['pointerup','pointerleave','pointercancel'])b.addEventListener(k,off);b.addEventListener('contextmenu',e=>e.preventDefault());return b},m=bt('−',-1),p=bt('+',1);
 l.className='msl';i.type='range';l.append(s,m,i,p);mcRow().appendChild(l);i.oninput=()=>{const c=C();if(c)c.w(+i.value)};const hl=()=>{const c=C();if(c&&c.hl&&!WIN)HL.show(c.hl)};for(const q of[i,m,p])q.addEventListener('pointerdown',hl);let was=null;
 MC.push(()=>{const c=C();l.style.visibility=c?'':'hidden';if(!c)return;const k=c.n+' '+c.a+' '+c.b;if(was!==k){was=k;i.min=c.a;i.max=c.b;i.step=c.s;i.setAttribute('aria-label',c.n);m.setAttribute('aria-label','Bajar: '+c.n);p.setAttribute('aria-label','Subir: '+c.n);i.value=c.g()}const v=c.g();if(Math.abs(+i.value-v)>c.s*.51)i.value=v;const t=c.l();if(l._t!==t){l._t=t;s.innerHTML=t}});return l}
// fila de botones: [{h(): contenido, on(): acción, go: principal, act(): pulsado, off(): apagado}]
function mcActs(L){const row=mcRow('acts');for(const o of L){const b=document.createElement('button'),d=document.createElement('div');b.type='button';b.className='mmbtn'+(o.go?' go':'');d.className='msel';d.appendChild(b);row.appendChild(d);b.onclick=o.on;MC.push(()=>{const t=o.h();if(b._t!==t){b._t=t;b.innerHTML=t}if(o.act){const a=!!o.act();if(b._a!==a){b._a=a;b.classList.toggle('act',a)}}if(o.off){const f=!!o.off();if(b.disabled!==f)b.disabled=f}});o.el=b}return row}
$('#gbtn').onclick=()=>{if(PM()){document.documentElement.style.setProperty('--gtop',$('header').getBoundingClientRect().bottom+'px');document.body.classList.toggle('guide');return}const h=document.body.classList.toggle('noside');$('#gbtn').innerHTML='<span>'+(h?'Mostrar':'Ocultar')+' </span>guía'};
$('#vwBtn').onclick=()=>{if(WIN)WIN.hide();if(MDAQ)MDAQ.hide(false);pinIni();const v=fitV0();zb=null;FOC=null;D0=v.dist;flyTo(v.tg,v.dist,v.az,v.el);touched=false};
$('#rstBtn').onclick=()=>{$('#dlg').hidden=false};$('#dlgNo').onclick=()=>{$('#dlg').hidden=true};
$('#dlg').addEventListener('click',e=>{if(e.target.id==='dlg')$('#dlg').hidden=true});
$('#dlgYes').onclick=()=>{$('#dlg').hidden=true;if(WIN)WIN.hide();if(MDAQ)MDAQ.hide(false);reinicio();setAug(false);$('#vwBtn').onclick()};
/* ================= lo que no se ve en el laboratorio (botón naranja) ================= */
let AUGON=false;function setAug(on){AUGON=!!on;const b=$('#augBtn');if(b){b.classList.toggle('on',AUGON);b.setAttribute('aria-pressed',AUGON)}augSync(AUGON);mcSync();invalidate()}
if($('#augBtn'))$('#augBtn').onclick=()=>setAug(!AUGON);
try{document.querySelectorAll('.eq[data-tex]').forEach(e=>katex.render(e.dataset.tex,e,{displayMode:true,throwOnError:false}))}catch(e){}
