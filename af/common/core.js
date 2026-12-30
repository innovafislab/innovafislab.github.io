
/* ================= cámara ================= */
const PM=()=>matchMedia('(max-width:820px),(max-height:520px)').matches;
const V0=()=>{const v=TALL?VW.T:PM()?VW.P:VW.S;return {az:v[0],el:v[1]}};
let az,el,dist;const TG=V3();
let frame=0,dirty=true;function invalidate(){dirty=true;if(!frame&&!document.hidden)frame=requestAnimationFrame(loop)}
/* El encuadre de partida se calcula con lo que de verdad se ve (cada pieza del montaje) y deja libres las esquinas de los botones, del panel y de los recuadros: el montaje sale lo más grande que cabe. */
const DESK={pts:null,src:null,memo:new Map(),extra:[],more:null,ready:false,res:null},PINS=[];
//@@FILE fit.js
function deskLayout(){const c=document.querySelector('.ctls');if(c)c.style.setProperty('--mcw',(PM()?0:mcBox.offsetWidth+50)+'px');if(window.pcSitio)pcSitio()}
function deskReady(){DESK.ready=true;DESK.pts=null;DESK.res=null;const go=()=>{deskLayout();DESK.res=null;if(!touched)camReset()};go();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(go);addEventListener('resize',deskLayout)}
// el panel de mandos puede ir arriba o abajo, a la derecha: se queda el sitio que deja el montaje más grande
function fitV0(){const v=V0();let best=null,bp=false;
 for(const p of(PM()?[false]:[false,true])){mcBox.classList.toggle('bt',p);if(p&&pisa())continue;const r=fitDesk(v);if(r&&(!best||r.dist<best.dist*(p&&!bp?.98:1)-1e-4)){best=r;bp=p}}
 mcBox.classList.toggle('bt',bp);return best||{az:v.az,el:v.el,dist:TALL?2.6:1.9,tg:V3(0,.12,.05)}}
function camReset(){const v=fitV0();az=v.az;el=v.el;dist=D0=v.dist;TG.copy(v.tg);FOC=null}
function camSet(){CAM.position.set(TG.x+dist*Math.cos(el)*Math.sin(az),TG.y+dist*Math.sin(el),TG.z+dist*Math.cos(el)*Math.cos(az));CAM.lookAt(TG)}
// si el ordenador o el móvil no puede con tanta resolución mientras algo se mueve, se baja un poco
let CAL_R=1,_lk=0,_ln=0;const lento=d=>{if(navigator.webdriver||d>400)return;_lk+=(d-_lk)*.08;if(++_ln>45&&_lk>23&&AFI.on&&!AFI.sinT){AFI.sinT=true;_ln=0;_lk=16;return}if(_ln>45&&_lk>27&&CAL_R>.55){CAL_R*=.86;_ln=0;_lk=16;size()}};
function size(){const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;const ratio=Math.max(Math.min(1,window.devicePixelRatio||1),Math.min(window.devicePixelRatio||1,COARSE?2.5:2,Math.sqrt((COARSE?1750000:2600000)/(w*h)))*CAL_R);if(R3.getPixelRatio()!==ratio)R3.setPixelRatio(ratio);R3.setSize(w,h,false);CAM.aspect=w/h;CAM.updateProjectionMatrix();invalidate()}
// una disposición para pantallas apaisadas y otra para el móvil en vertical: si la ventana pasa de una forma a la otra, el montaje se recoloca y la vista de partida se vuelve a calcular
let touched=false;new ResizeObserver(()=>{size();if(box.clientWidth>50&&box.clientHeight>50){const t=TALL0();if(t!==TALL){TALL=t;touched=false;fly=null;zb=null;relayout()}}if(!touched&&CAM.aspect)camReset()}).observe(box);
// en pantallas estrechas, abajo a la derecha el panel de mandos taparía las ventanas de lectura: ahí no vale
function pisa(){const a=mcBox.getBoundingClientRect();return PINS.some(p=>{if(!p.el.offsetParent)return false;const b=p.el.getBoundingClientRect();return b.right+6>a.left&&b.left<a.right&&b.bottom>a.top&&b.top<a.bottom})}
function relayout(){layout();SC.updateMatrixWorld(true);DESK.pts=null;DESK.res=null;if(BAKE.done)BAKE.request();invalidate()}
function pan(dx,dy){const k=2*dist*Math.tan(CAM.fov*Math.PI/360)/box.clientHeight,ca=Math.cos(az),sa=Math.sin(az),ce=Math.cos(el),se=Math.sin(el);
 TG.x+=k*(-dx*ca-dy*se*sa);TG.y+=k*dy*ce;TG.z+=k*(dx*sa-dy*se*ca);TG.x=cl(TG.x,-1.4,1.4);TG.y=cl(TG.y,-.25,1.2);TG.z=cl(TG.z,-1.3,.9);invalidate()}
function zAt(cx,cy,f){const b=box.getBoundingClientRect();camSet();CAM.updateMatrixWorld();const v=TG.clone().project(CAM);const sx=cx-b.left-(v.x+1)/2*box.clientWidth,sy=cy-b.top-(1-v.y)/2*box.clientHeight;pan(-(1-f)*sx,-(1-f)*sy)}
// Giro con el ratón o el dedo: el punto alrededor del que se gira no se mueve de su sitio en la pantalla. Es el eje del aparato principal (SCN.piv: [x, z, y de abajo, y de arriba]), a la altura que se está mirando; si se ha acercado la vista a otra pieza, esa pieza
// Al acercar la vista a una pieza (rueda, dos dedos o doble clic) se recuerda cuál es, y se gira alrededor de ella; al alejarse o volver a la vista inicial se olvida. Se mira también un poco alrededor del puntero, por si pasa por un agujero o junto a una pieza fina. A una pieza pequeña se la rodea por su eje; a una grande, por el punto señalado
let FOC=null,D0=0;const FB=new THREE.Box3();
function foco(x,y){let h=null;for(const [i,j] of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]]){const q=pick({clientX:x+16*i,clientY:y+16*j});if(q&&!(q.object.userData.noFit&&!q.object.userData.k)&&(!h||q.distance<h.distance-.05))h=q}if(!h)return;const g=h.object.geometry;if(!g.boundingBox)g.computeBoundingBox();FB.copy(g.boundingBox).applyMatrix4(h.object.matrixWorld);const c=FB.getCenter(V3());FOC=Math.hypot(c.x-h.point.x,c.z-h.point.z)<.06?V3(c.x,h.point.y,c.z):h.point.clone()}
const PVT=V3();function pivote(){camSet();CAM.updateMatrixWorld();if(FOC&&D0&&dist>.88*D0)FOC=null;if(FOC){const w=FOC.clone().project(CAM);if(w.z<1&&Math.abs(w.x)<.95&&Math.abs(w.y)<.95){PVT.copy(FOC);return}}
 const q=SCN.piv?(typeof SCN.piv==='function'?SCN.piv():SCN.piv):[0,0,0,.2],v=V3();let b=1e9;for(let i=0;i<=12;i++){v.set(q[0],q[2]+(q[3]-q[2])*i/12,q[1]);const w=v.clone().project(CAM),d=Math.hypot(w.x,w.y*.8);if(w.z<1&&Math.abs(w.x)<.62&&Math.abs(w.y)<.8&&d<b){b=d;PVT.copy(v)}}if(b<1e8)return;
 ndc.set(0,0);ray.setFromCamera(ndc,CAM);const h=ray.intersectObjects(PICK,false);if(h.length){PVT.copy(h[0].point);return}if(ray.ray.direction.y<-.02){const t=-ray.ray.origin.y/ray.ray.direction.y;if(t<dist*1.6){PVT.copy(ray.ray.origin).addScaledVector(ray.ray.direction,t);return}}PVT.copy(TG)}
const camB=()=>{const ca=Math.cos(az),sa=Math.sin(az),ce=Math.cos(el),se=Math.sin(el);return [V3(ca,0,-sa),V3(-se*sa,ce,-se*ca),V3(ce*sa,se,ce*ca)]};
function gira(da,de){const o=PVT.clone().sub(TG),k=camB().map(e=>e.dot(o));az+=da;el=cl(el+de,.02,1.45);const n=camB();TG.copy(PVT);n.forEach((e,i)=>TG.addScaledVector(e,-k[i]));invalidate()}
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
let fly=null;function flyTo(tg,d,a,e){touched=true;fly={t0:performance.now(),dur:650,a:{az,el,dist,tg:TG.clone()},b:{az:a===undefined?az:a,el:e===undefined?el:e,dist:d,tg:tg.clone()}};invalidate()}
// doble clic: acerca; otro doble clic sobre lo mismo devuelve la vista anterior
let zb=null;function zoomTo(key,tg,d,a,e){const cT=fly?fly.b.tg:TG,cD=fly?fly.b.dist:dist,en=zb&&cT.distanceTo(zb.tg)<Math.max(.05,zb.d*.5)&&cD<zb.d*1.7;if(en&&zb.key===key){const p=zb.prev;zb=null;FOC=null;flyTo(p.tg,p.dist,p.az,p.el);touched=p.touched;return}zb={key,tg:tg.clone(),d,prev:en?zb.prev:{az,el,dist,tg:TG.clone(),touched}};FOC=tg.clone();flyTo(tg,d,a,e)}

/* ================= vistas de frente y recuadros ================= */
const DARK=new THREE.Color(0x050608),PAG=new THREE.Color(dk()?'#0f141a':'#ffffff'),CLARO=new THREE.Color(dk()?'#9aa1a8':'#c9cccd');WET.u.uCB.value.copy(PAG);
function rectIn(el,br,b=0){const r=el.getBoundingClientRect();if(el._off)return {x:0,y:0,w:0,h:0};return {el,x:Math.round(r.left-br.left)+b,y:Math.round(r.top-br.top)+b,w:Math.round(r.width)-2*b,h:Math.round(r.height)-2*b}}
// vista sin perspectiva: un milímetro mide lo mismo en toda la imagen. cen: punto al que mira; dir: hacia dónde mira; up: arriba; sx: metros a lo ancho; pl: distancia delante y detrás del punto que se dibuja
const OCAM=new THREE.OrthographicCamera(-1,1,1,-1,.01,2);
function drawOrtho(q,cen,dir,up,sx,o={}){if(q.w<20||q.h<14)return;const zr=q.el&&q.el._rz;if(zr&&zr.z>1){cen=cen.clone().addScaledVector(dir.clone().cross(up).normalize(),zr.x*sx).addScaledVector(up,-zr.y*sx*q.h/q.w);sx/=zr.z}const hw=sx/2,hh=hw*q.h/q.w,a=o.near??.4,b=o.far??.4;OCAM.left=-hw;OCAM.right=hw;OCAM.top=hh;OCAM.bottom=-hh;OCAM.near=.001;OCAM.far=a+b;OCAM.up.copy(up);OCAM.position.copy(cen).addScaledVector(dir,-a);OCAM.lookAt(cen.clone().add(dir.clone().multiplyScalar(b||.1)));OCAM.updateProjectionMatrix();OCAM.updateMatrixWorld();
 const bg=SC.background,cb=WET.u.uCB.value.clone();SC.background=null;R3.setClearColor(o.bg||CLARO,1);WET.u.uCB.value.copy(o.bg||CLARO);const vy=box.clientHeight-q.y-q.h;R3.setScissorTest(true);R3.setViewport(q.x,vy,q.w,q.h);R3.setScissor(q.x,vy,q.w,q.h);R3.clear();const ac=R3.autoClear;R3.autoClear=false;
 const fv=FON.visible;if(o.bg)FON.visible=false;drawView(OCAM,q,o.mk??1,o.wk??64);FON.visible=fv;R3.autoClear=ac;SC.background=bg;WET.u.uCB.value.copy(cb);R3.setScissorTest(false);R3.setViewport(0,0,box.clientWidth,box.clientHeight)}
// recuadro fijo sobre la escena. o.draw(br): qué se dibuja en él; o.click: qué hace al pulsarlo. La rueda sobre un recuadro se queda en él: no mueve la escena de detrás
function mkPin(id,html,lab,o={}){const el=document.createElement(o.click?'button':'div');if(o.click){el.type='button';el.onclick=o.click}el.id=id;el.className='pin '+(o.cls||'');if(lab)el.setAttribute('aria-label',lab);el.innerHTML=html;box.appendChild(el);for(const k of['pointerdown','dblclick'])el.addEventListener(k,e=>e.stopPropagation());el.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation()},{passive:false});const p=Object.assign({el},o);PINS.push(p);return p}
// «Vista inicial» y ↺ devuelven también los recuadros a su tamaño: _ini lo pone quien los amplía
const pinIni=()=>{for(const p of PINS)for(const e of p.el.querySelectorAll('*'))if(e._ini)e._ini()};
let WIN=null; // ventana de medida abierta
function insDraw(){const br=box.getBoundingClientRect();if(WIN){if(WIN.draw)WIN.draw(br);return}for(const p of PINS)if(p.draw&&p.el.offsetParent){if(!p.zr){p.zr=true;for(const e of p.el.querySelectorAll('.rz'))detalle(e,p.el)}p.draw(br)}}
// Los recuadros de detalle también se amplían: rueda o dos dedos, en el punto donde están (el segundo dedo puede caer fuera del recuadro); arrastrando se desplaza lo ampliado, y con doble clic o doble toque el recuadro entero se hace grande y vuelve
function detalle(el,pin){const Z=el._rz={z:1,x:0,y:0},P=new Map(),fg=el.closest('figure')||el,ap=()=>{const m=.5-.5/Z.z;Z.x=cl(Z.x,-m,m);Z.y=cl(Z.y,-m,m);el.style.cursor=Z.z>1?'grab':'zoom-in';invalidate()},zp=(X,Y,z1)=>{const r=el.getBoundingClientRect(),q=1/Z.z-1/z1;Z.x+=(cl((X-r.left)/r.width,0,1)-.5)*q;Z.y+=(cl((Y-r.top)/r.height,0,1)-.5)*q;Z.z=z1};let d0=0,t0=0,mv=0,dn=null;
 el.style.touchAction='none';el.style.cursor='zoom-in';el.title='Rueda o dos dedos para acercar; doble clic para agrandar o reducir';
 el.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();zp(e.clientX,e.clientY,cl(Z.z*Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015)),1,10));ap()},{passive:false});
 const dos=()=>{const p=[...P.values()];return [Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]),(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2]},abre=e=>{P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===2){d0=dos()[0];mv=9}};
 el.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();if(!P.size){mv=0;dn=[e.clientX,e.clientY]}abre(e)});
 addEventListener('pointerdown',e=>{if(P.size===1&&!P.has(e.pointerId)&&e.pointerType==='touch'){e.stopPropagation();e.preventDefault();abre(e)}},true);
 addEventListener('pointermove',e=>{const o=P.get(e.pointerId);if(!o)return;e.stopPropagation();P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size>=2){const [d,x,y]=dos();if(d0>0)zp(x,y,cl(Z.z*d/d0,1,10));d0=d;ap();return}if(dn&&Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>5)mv=9;if(Z.z>1){Z.x-=(e.clientX-o[0])/el.clientWidth/Z.z;Z.y-=(e.clientY-o[1])/el.clientHeight/Z.z;ap()}},true);
 const gran=()=>{const on=!fg.classList.contains('gra');for(const f of pin.querySelectorAll('figure')){f.style.visibility=on&&f!==fg?'hidden':'';for(const q of f.querySelectorAll('.rz'))q._off=on&&f!==fg}if(on){const w=el.offsetWidth,h=el.offsetHeight,k=Math.min((box.clientWidth-26)/w,(box.clientHeight*.64)/h,3.2);fg.style.cssText+=';position:absolute;left:0;bottom:0;z-index:4';el.style.width=Math.round(w*k)+'px';el.style.height=Math.round(h*k)+'px'}else{fg.style.position=fg.style.left=fg.style.bottom=fg.style.zIndex='';el.style.width=el.style.height='';Z.z=1;Z.x=Z.y=0}fg.classList.toggle('gra',on);if(on){const r=fg.getBoundingClientRect(),b=box.getBoundingClientRect(),d=Math.min(b.top+(parseFloat(getComputedStyle(box.parentElement).getPropertyValue('--pcy'))||50)-r.top,b.bottom-8-r.bottom),x=r.right-b.right+8;if(d>0)fg.style.bottom=-Math.round(d)+'px';if(x>0)fg.style.left=-Math.round(x)+'px'}ap()}; // la de un recuadro de arriba crece hacia abajo, sin salirse ni tapar los botones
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
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#dlg').hidden)$('#dlg').hidden=true;else if(WIN)WIN.hide()}});

/* ================= interacción ================= */
// KEYS[k]: qué se puede hacer con la pieza k. cur: puntero; grab(h, e): empieza a arrastrarla y devuelve {move(e), end()}; tap(h): un toque; wheel(q, h, e): muescas de la rueda; dbl: [punto, distancia, giro, altura] de la vista de cerca; dcl: ver «el doble clic», más abajo
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2(),PICK=[];ray.layers.set(0);
function pickList(){PICK.length=0;for(const b of BODIES)for(const q of b.casters)if(q.layers.mask&1)PICK.push(q);SC.traverse(q=>{if(q.isMesh&&q.userData.pick)PICK.push(q)})}
function setRay(e){const b=cv.getBoundingClientRect();ndc.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);camSet();CAM.updateMatrixWorld();ray.setFromCamera(ndc,CAM)}
function pick(e){if(window.__draw===false)SC.updateMatrixWorld();setRay(e);const h=ray.intersectObjects(PICK,false);return h.length?h[0]:null}
const PL=new THREE.Plane(),PQ=V3();
const planePt=(n,p)=>{PL.setFromNormalAndCoplanarPoint(n,p);return ray.ray.intersectPlane(PL,PQ)?PQ.clone():null};
let ruedaT=0,ruedaG=1,ruedaS=0;function ruedaGan(e,k,g=1.3,mx=32){const s=Math.sign(k),dt=e.timeStamp-ruedaT;ruedaG=(dt<350&&s===ruedaS)?Math.min(mx,ruedaG*g):1;ruedaT=e.timeStamp;ruedaS=s;return ruedaG}
let mode=null,down=null;const PTR=new Map();let pd0=0,pm0=null;
const pdist=()=>{const p=[...PTR.values()];return Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1])},pmid=()=>{const p=[...PTR.values()];return [(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2]};
box.addEventListener('contextmenu',e=>e.preventDefault());
box.addEventListener('pointerdown',e=>{box.setPointerCapture(e.pointerId);PTR.set(e.pointerId,[e.clientX,e.clientY]);
 if(PTR.size>=2){if(down&&down.d&&down.d.end)down.d.end();mode='pinch';touched=true;pd0=pdist();pm0=pmid();foco(...pm0);return}
 down={x:e.clientX,y:e.clientY,moved:false,k:null};const h=pick(e),k=h&&h.object.userData.k,left=e.button===0&&!e.shiftKey,K=k&&KEYS[k];down.k=k;down.h=h;dclToma(k,h,e);
 if(left&&K&&K.grab){const d=K.grab(h,e);if(d){mode='obj';down.d=d;box.classList.add('dragging');return}}
 mode=(e.button===2||e.shiftKey)?'pan':'orbit';box.classList.add('dragging')});
box.addEventListener('pointermove',e=>{
 if(PTR.has(e.pointerId))PTR.set(e.pointerId,[e.clientX,e.clientY]);
 if(mode==='pinch'&&PTR.size>=2){const d1=pdist(),m1=pmid();if(pd0>0&&d1>0){const nd=cl(dist*pd0/d1,.05,7);zAt(m1[0],m1[1],nd/dist);dist=nd}if(pm0)pan(m1[0]-pm0[0],m1[1]-pm0[1]);pd0=d1;pm0=m1;return}
 if(!down){hover(e);return}
 if(Math.hypot(e.clientX-down.x,e.clientY-down.y)>5)down.moved=true;
 if(mode==='obj'){setRay(e);down.d.move(e);return}
 if(!down.moved)return;touched=true;
 if(mode==='orbit'){if(down.px===undefined)pivote();gira(-(e.clientX-(down.px??down.x))*.008,(e.clientY-(down.py??down.y))*.006);down.px=e.clientX;down.py=e.clientY}
 else if(mode==='pan'){pan(e.clientX-(down.px??down.x),e.clientY-(down.py??down.y));down.px=e.clientX;down.py=e.clientY}});
function endPtr(e){PTR.delete(e.pointerId);if(mode==='pinch'){if(PTR.size<2){mode=null;down=null;box.classList.remove('dragging')}else{pd0=pdist();pm0=pmid()}return}
 if(down&&down.d&&down.d.end)down.d.end();
 if(down&&!down.moved&&e.type==='pointerup'&&down.k&&KEYS[down.k]&&KEYS[down.k].tap)KEYS[down.k].tap(down.h);
 mode=null;down=null;box.classList.remove('dragging');if(!AFI.ok)invalidate()}
['pointerup','pointercancel'].forEach(k=>box.addEventListener(k,endPtr));
let focT=0;box.addEventListener('wheel',e=>{e.preventDefault();const h=e.ctrlKey?null:pick(e),q=-cl((e.deltaMode===1?e.deltaY*33:e.deltaY)/100,-1,1),K=h&&KEYS[h.object.userData.k];
 if(K&&K.wheel){K.wheel(q,h,e);return}
 if(e.deltaY<0&&performance.now()-focT>140)foco(e.clientX,e.clientY);focT=performance.now();const nd=cl(dist*Math.exp(e.deltaY*(e.ctrlKey?.01:.0012)),.05,7);zAt(e.clientX,e.clientY,nd/dist);dist=nd;touched=true;invalidate()},{passive:false});
// El doble clic acerca la vista donde no hay nada que pulsar. Encima de una tecla, un botón, un mando o cualquier pieza que responda a un toque, dos pulsaciones seguidas son dos pulsaciones y la vista no se mueve (Rubén, 25 dic 2026, para todas las prácticas). Cuenta dónde cayó cada una de las dos: la primera puede haberse llevado la pieza
// KEYS[k].dcl, para lo que no sigue esa regla: 1, o h=>… que lo diga, si ahí el doble clic sí acerca (la caja de un cronómetro, que responde a un toque pero no es un botón); 0, un mando que solo se arrastra, sin toque: tampoco acerca
// Con el dedo, lo que en la imagen mide menos de 30 puntos no se puede pulsar a propósito: si la vista no está ya de cerca, dos toques la acercan
const DCL=[],dclSi=(k,h)=>{const K=k&&KEYS[k];return !K||(K.dcl===undefined?!K.tap:!!(typeof K.dcl==='function'?K.dcl(h):K.dcl))},
 dclCerca=()=>!!zb&&(fly?fly.b.tg:TG).distanceTo(zb.tg)<Math.max(.05,zb.d*.5)&&(fly?fly.b.dist:dist)<zb.d*1.7,
 dclMide=k=>{let m=0;const p=V3();for(const q of PICK){if(q.userData.k!==k)continue;const g=q.geometry;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox,X=[],Y=[];for(let i=0;i<8;i++){p.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).applyMatrix4(q.matrixWorld).project(CAM);X.push(p.x);Y.push(p.y)}m=Math.max(m,Math.min((Math.max(...X)-Math.min(...X))*box.clientWidth,(Math.max(...Y)-Math.min(...Y))*box.clientHeight)/2)}return m},
 dclToma=(k,h,e)=>{DCL.push([dclSi(k,h)||e.pointerType==='touch'&&!dclCerca()&&dclMide(k)<30,e.clientX,e.clientY]);if(DCL.length>2)DCL.shift()};
// dclPon({k: dcl…}): para varias piezas a la vez
const dclPon=o=>{for(const k in o)if(KEYS[k])KEYS[k].dcl=o[k]};
box.addEventListener('dblclick',e=>{const [a,b]=DCL.splice(0);if(a&&!a[0]||b&&(!b[0]||Math.hypot(a[1]-b[1],a[2]-b[2])>30))return;
 const h=pick(e);if(!h){if(zb)zoomTo(zb.key,zb.tg,zb.d,az,el);return}const k=h.object.userData.k,K=KEYS[k];if(K&&K.dbl===false)return;if(K&&K.dbl){const a=typeof K.dbl==='function'?K.dbl():K.dbl;zoomTo(k,a[0].isVector3?a[0]:V3(...a[0]),a[1],a[2],a[3]);return}zoomTo('pt',h.point,Math.max(.22,dist*.42))});
function hover(e){const h=pick(e),K=h&&KEYS[h.object.userData.k];box.classList.toggle('grab',!!(K&&K.grab));box.classList.toggle('ptr',!!(K&&K.tap&&!K.grab))}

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
// La escena se vuelve a dibujar cuando cambia algo; mientras paso(dt) devuelva true (algo se mueve solo), en cada fotograma
let LT=0,RUN=false;
function loop(now){frame=0;if(document.hidden)return;
 const dt=RUN?cl((now-LT)/1000,0,1):0;if(RUN&&!BAKE.busy)lento(now-LT);const an=window.__frz||AFI.w&&!dirty?false:paso(dt,now);AFI.w=false;if(an)dirty=true;
 if(fly){const u=ease(Math.min(1,(now-fly.t0)/fly.dur));az=fly.a.az+(((fly.b.az-fly.a.az)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI)*u;el=fly.a.el+(fly.b.el-fly.a.el)*u;dist=fly.a.dist+(fly.b.dist-fly.a.dist)*u;TG.copy(fly.a.tg).lerp(fly.b.tg,u);if(u>=1)fly=null;dirty=true}
 const hl=HL.step(now);if(hl)dirty=true;const lit=BAKE.step(now);if(lit){dirty=true;const d=now-LT;if(d<400)BAKE.per=d>38?Math.max(3,BAKE.per*.75):d<21?Math.min(36,BAKE.per*1.2):BAKE.per}LT=now;RUN=!!an;
 if(dirty){dirty=false;if(window.__draw!==false){camSet();CAM.updateMatrixWorld();R3.setClearColor(WIN?PAG:SC.background,1);if(WIN)R3.clear();else if(an&&!fly&&!mode)AFI.anda();else drawView(CAM,null);insDraw()}AFI.ok=false;AFI.k=-1}
 if(AFI.on&&!AFI.ok&&!WIN&&!an&&!lit&&!hl&&!fly&&!mode&&window.__draw!==false){if(AFI.k<0)AFI.reset(now);else AFI.step(now);if(!AFI.ok&&!frame){AFI.w=true;frame=requestAnimationFrame(loop)}}
 if(an||lit||hl||BAKE.want&&!BAKE.busy&&HQ)invalidate();
 if(fly&&!frame)frame=requestAnimationFrame(loop)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(frame)cancelAnimationFrame(frame);frame=0;RUN=false}else invalidate()});
// al arrastrar una pieza, sus sombras se siguen con un cálculo más corto; cuando se para, se rehace entero
let liveT=0;function liveReq(w){if(w){BAKE.request(w);return}BAKE.live=true;BAKE.request();clearTimeout(liveT);liveT=setTimeout(()=>{BAKE.live=false;BAKE.request()},260)}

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
 MC.push(()=>{const c=C();l.style.visibility=c?'':'hidden';if(!c)return;if(was!==c.n){was=c.n;i.min=c.a;i.max=c.b;i.step=c.s;i.setAttribute('aria-label',c.n);m.setAttribute('aria-label','Bajar: '+c.n);p.setAttribute('aria-label','Subir: '+c.n);i.value=c.g()}const v=c.g();if(Math.abs(+i.value-v)>c.s*.51)i.value=v;const t=c.l();if(l._t!==t){l._t=t;s.innerHTML=t}});return l}
// fila de botones: [{h(): contenido, on(): acción, go: principal, act(): pulsado, off(): apagado}]
function mcActs(L){const row=mcRow('acts');for(const o of L){const b=document.createElement('button'),d=document.createElement('div');b.type='button';b.className='mmbtn'+(o.go?' go':'');d.className='msel';d.appendChild(b);row.appendChild(d);b.onclick=o.on;MC.push(()=>{const t=o.h();if(b._t!==t){b._t=t;b.innerHTML=t}if(o.act){const a=!!o.act();if(b._a!==a){b._a=a;b.classList.toggle('act',a)}}if(o.off){const f=!!o.off();if(b.disabled!==f)b.disabled=f}});o.el=b}return row}
$('#gbtn').onclick=()=>{if(PM()){document.documentElement.style.setProperty('--gtop',$('header').getBoundingClientRect().bottom+'px');document.body.classList.toggle('guide');return}const h=document.body.classList.toggle('noside');$('#gbtn').innerHTML='<span>'+(h?'Mostrar':'Ocultar')+' </span>guía'};
$('#vwBtn').onclick=()=>{if(WIN)WIN.hide();pinIni();const v=fitV0();zb=null;FOC=null;D0=v.dist;flyTo(v.tg,v.dist,v.az,v.el);touched=false};
$('#rstBtn').onclick=()=>{$('#dlg').hidden=false};$('#dlgNo').onclick=()=>{$('#dlg').hidden=true};
$('#dlg').addEventListener('click',e=>{if(e.target.id==='dlg')$('#dlg').hidden=true});
$('#dlgYes').onclick=()=>{$('#dlg').hidden=true;if(WIN)WIN.hide();reinicio();setAug(false);$('#vwBtn').onclick()};
/* ================= lo que no se ve en el laboratorio (botón naranja) ================= */
let AUGON=false;function setAug(on){AUGON=!!on;const b=$('#augBtn');if(b){b.classList.toggle('on',AUGON);b.setAttribute('aria-pressed',AUGON)}augSync(AUGON);mcSync();invalidate()}
if($('#augBtn'))$('#augBtn').onclick=()=>setAug(!AUGON);
try{document.querySelectorAll('.eq[data-tex]').forEach(e=>katex.render(e.dataset.tex,e,{displayMode:true,throwOnError:false}))}catch(e){}
