
/* ================= estado y física ================= */
const G=9.8,YMX=.386,YAB=.378; // altura máxima (por debajo del borde) y altura al abrir (m, desde el centro del tubo de salida)
// Lo que cambia de un montaje a otro y se conserva durante la sesión: diámetros del depósito y del tubo (mm) y coeficiente de descarga
function newLab(){return {D:120+(rnd()-.5)*.7,d:8+(rnd()-.5)*.14,al:.43+(rnd()-.5)*.018}}
let LAB=newLab();const SESV=1;
// al abrir: el depósito lleno por encima de la marca de 35 cm, el tubo tapado y el grifo cerrado
const initState=()=>({y:YAB,g:0,p:1,t:0,st:0,qD:96,qd:4.2,md:'D'}); // nivel (m), grifo abierto, tapón puesto, cronómetro (s; 0 a cero, 1 en marcha, 2 parado), aberturas del calibre (mm), qué se mide
let S=initState();const D={tp:1,gr:0,t:0,q:0};
const YMN=-RD+.0002; // el depósito se vacía hasta el borde de abajo del tubo
const vO=y=>Math.sqrt(2*G*LAB.al*Math.max(0,y)); // velocidad de salida
// caudal de salida (mL/s). Cuando el agua ya no cubre el tubo entero, corre por el fondo del tubo y sale cada vez menos, hasta que no sale nada
const qO=y=>{const f=cl((y-YMN)/(RD-YMN),0,1);return f<.05?0:Math.PI*(LAB.d/2)**2*vO(Math.max(y,RD))*Math.pow(f,1.5)};
function flow(h){const A=Math.PI*(LAB.D/2000)**2;D.q=!S.p&&D.tp<.35?qO(S.y):0;S.y=cl(S.y+(-D.q*1e-6/A+(S.g?.0180*D.gr:0))*h,YMN,YMX);if(S.g&&S.y>=YMX){S.g=0;mcSync()}}
function paso(dt){if(dt<=0)return true;const n=Math.max(1,Math.ceil(dt/.02)),h=dt/n;for(let i=0;i<n;i++){flow(h);if(S.st===1)S.t+=h}D.t+=dt;const a=S.p?1:0;D.tp+=cl(a-D.tp,-dt/.28,dt/.28);D.gr+=cl((S.g?1:0)-D.gr,-dt/.35,dt/.35);wSync(dt);
 const run=S.st===1||S.g||D.gr>0||D.tp!==a||D.q>0||JO.q>0||POOL.u.uIm.value.z>.004;return run||AUGON&&false}
// coloca el agua, los chorros, el tapón y el mando según el estado
function wSync(dt=0){const t=D.t%1000;LQU.uHl.value=YO+S.y;CAU.upd(YO+S.y);LQU.uRp.value.set(.0011*D.gr,t*26,0,0);CHR.set(chrTxt(S.t));
 const e=ease(D.tp);TAP.position.lerpVectors(TP0,TP1,e);TAP.position.y+=.06*Math.sin(Math.PI*e);TAP.rotation.set(0,(1-e)*2.4,(1-e)*.054);if(LQM.uniforms.uQa)LQM.uniforms.uQa.value[2].w=e<1?0:.0082;MAN.rotation.y=-D.gr*2.6;
 {const v=vO(Math.max(S.y,RD));JO.set(D.q,[v,0,0],YO-YP0,dt,t);const a=POOL.u.uIm.value;if(JO.jet)a.set(JO.x,0,Math.min(1,.25+JO.q/60));else{a.x=XS;a.z=JO.q>0?.24*Math.max(0,1-JO.A.f*2.2):a.z*Math.exp(-dt*5)}}POOL.u.uTt.value=t;
 JI.visible=D.gr>.05;if(JI.visible){const u=JI.u,h=Math.max(.002,HY-(YO+S.y)),v0=.55;u.uP0.value.set(HX,HY,HZ);u.uV0.value.set(0,-v0,0);u.uLt.value=(-v0+Math.sqrt(v0*v0+2*G*h))/G;u.uTt.value=t;u.uR.value=.0042*D.gr}
 if(AUGON)augStep()}
const sig=()=>{mcSync();invalidate()};
function grifo(){S.g=S.g?0:S.y<YMX-.002?1:0;sig()}
function tapon(){S.p=S.p?0:1;sig()}
function crono(){if(S.st===1)S.st=2;else{S.st=1;S.t=0}sig()}
function applyState(){D.tp=S.p;D.gr=S.g;D.q=0;JO.fin();calUb();wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if(!(x.D>118&&x.D<122&&x.d>7&&x.d<9&&x.al>.38&&x.al<.48))return;LAB={D:+x.D,d:+x.d,al:+x.al};S={y:f('y',YMN,YMX,YAB),g:0,p:s.p?1:0,t:f('t',0,1e5),st:s.st?2:0,qD:f('qD',60,LAB.D),qd:f('qd',.5,LAB.d),md:s.md==='d'?'d':'D'};if(!S.st)S.t=0}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.30,.40],T:[-.62,.42],P:[-.26,.34]};
function layout(){}
const KEYS={gri:{tap:grifo,des:1,dbl:()=>[V3(GX,.25,GZ+.02),.36,-.2,.35]},tpn:{tap:tapon,des:1,dbl:()=>[V3(XS,YO,0),.30,-.15,.30]},tub:{tap:tapon,des:1,dbl:()=>[V3(XS,YO,0),.30,-.15,.30]},chr:{tap:crono,des:1,dbl:()=>[V3(-.205,.015,.150),.26,.05,.95]},cal:{tap(){MED.show()},dbl:false},dep:{dbl:()=>[V3(TX,YO+S.y,.03),.34,-.12,.16]}};
tag(GRI,'gri');tag(MAN,'gri');tag(TAP,'tpn');tag(TUB,'tub');tag(DEP,'dep');zonaV(SC,'dep',RO,YF,YT,TX);
const HLG={gri:[MND],tpn:[TPN],chr:[STW.B]};

/* ================= el nivel, de cerca ================= */
// Recuadro: el depósito visto de frente a la altura del agua, para saber cuándo pasa por una marca
const UPY=V3(0,1,0),PIN=mkPin('pinL','<figure class="niv"><div class="rz" role="img" aria-label="El nivel del agua visto de frente y de cerca, junto a la escala"></div><figcaption>Nivel del agua</figcaption></figure>','El nivel del agua y el cronómetro, de cerca',{cls:'lect fix',draw(br){const q=rectIn(PZ,br,0);drawOrtho(q,V3(TX+.010,YO+cl(S.y,.004,.38),0),V3(0,0,-1),UPY,.050,{near:.09,far:.09,e:['y',YO]})}}),PZ=PIN.el.querySelector('.rz');
{const g=document.createElement('figure');g.innerHTML='<figcaption>Cronómetro</figcaption>';g.prepend(CHR.dom());PIN.el.append(g)}

/* ================= ventana de medida: los dos diámetros, con el calibre ================= */
// Las orejas del calibre se abren por dentro del depósito o del tubo hasta que tocan la pared: la abertura es el diámetro interior
const CAL_D=new THREE.Group(),CAL_d=new THREE.Group();SC.add(CAL_D,CAL_d);
// el agua, vista desde arriba en esa ventana: un disco más oscuro hacia la pared (capa 3: en la mesa no se ve). Mirando a plomo no hay nada que refractar
const SUP=new THREE.Mesh(new THREE.CircleGeometry(RI+.0002,96).rotateX(-Math.PI/2),new THREE.ShaderMaterial({toneMapped:false,vertexShader:'varying vec2 q;void main(){q=position.xz/'+RI.toFixed(4)+';gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;void main(){float r=length(q-vec2(-.05,.07));gl_FragColor=vec4(mix(vec3(.735,.850,.880),vec3(.560,.705,.750),smoothstep(.35,1.08,r)),1.);}'}));SUP.layers.set(3);SUP.position.set(TX,YT-.025,0);SUP.userData.noFit=SUP.userData.noFis=true;SC.add(SUP);CAL_D.rotation.x=-Math.PI/2;CAL_d.rotation.y=Math.PI/2;
const YJ=31.2; // altura, en el calibre, del punto de las orejas que toca (mm)
const qv=()=>S.md==='D'?S.qD:S.qd,lim=()=>S.md==='D'?LAB.D:LAB.d;
function calUb(){const on=typeof MED!=='undefined'&&MED.on,par=on?(S.md==='D'?CAL_D:CAL_d):CAL_T;if(CAL.parent!==par)par.add(CAL);calSet(on?qv():24);CAL_D.position.set(TX-mm(LAB.D/2),YT+.0008,mm(YJ));CAL_d.position.set(XS+.0008,YO-mm(YJ),mm(LAB.d/2))}
function setQ(v){v=cl(v,S.md==='D'?60:.5,lim());if(v===qv())return;S[S.md==='D'?'qD':'qd']=v;calUb();sig()}
const HAY=()=>S.md==='D'?{c:V3(TX,YT,0),d:V3(0,-1,0),u:V3(0,0,-1),o:[-LAB.D/2,-YJ],n:.012,f:.03}:{c:V3(XS,YO,0),d:V3(-1,0,0),u:UPY,o:[-LAB.d/2,-YJ],n:.05,f:.030};
const mv=(q,cx,cy,sx)=>{const h=HAY(),r=h.d.clone().cross(h.u);drawOrtho(q,h.c.clone().addScaledVector(r,mm(cx)).addScaledVector(h.u,mm(cy)),h.d,h.u,mm(sx),{near:h.n,far:h.f,mk:S.md==='D'?9:1})};
var MED=ventana({title:'Los dos diámetros, con el calibre',cls:'cw',html:'<div class="zg"><div class="zi" role="img" aria-label="El calibre, con sus orejas dentro de la pieza que se mide"><div class="mk"></div></div><div class="zc"><figure class="nz"><figcaption>Detalle del nonio</figcaption><div class="vnz" role="img" aria-label="Detalle del nonio del calibre: la parte recuadrada en rojo, ampliada"></div></figure></div></div>',
 open(){calUb();V.home()},close(){calUb()},resize(){V.clamp()},
 draw(br){CALU.uFr.value=1;const W=[HOS.g,AG,JI,JO.J,...JO.A.L].filter(q=>q.visible);for(const q of W)q.visible=false;TAP.visible=S.md==='D';LIQ.visible=S.md!=='D';const g=V.geo(),h=HAY(),vz=$('.cw .vnz'),r=nzRect(vz.clientWidth||1,vz.clientHeight||1,qv()),X=h.o[0]+r.x,Y=h.o[1]+r.y;mv(rectIn($('.cw .zi'),br),V.cx,V.cy,g.sx);const q=rectIn(vz,br),z=vz._z||1;mv(q,X+(vz._px||0)*r.sx,Y-(vz._py||0)*r.sy,r.sx/z);const [x0,y0]=V.px(X-r.sx/2,Y+r.sy/2);$('.cw .mk').style.cssText='left:'+x0.toFixed(1)+'px;top:'+y0.toFixed(1)+'px;width:'+(r.sx*g.k).toFixed(1)+'px;height:'+(r.sy*g.k).toFixed(1)+'px';CALU.uFr.value=0;for(const q of W)q.visible=true;TAP.visible=LIQ.visible=true}});
const V=visor($('.cw .zi'),{w:210,h:150,cx:18,cy:2,lim:[-90,190,-110,90],zm:14,onHome(){if(S.md==='d'){V.cx=12;V.cy=-17;V.z=210/82}},hit(m,tol,t){const h=HAY(),u=m[0]-h.o[0],v=m[1]-h.o[1],s=qv(),b=(a,c,d,e)=>u>a-tol&&u<c+tol&&v>d-tol&&v<e+tol;if(b(s-1.7,s+40,-8,20)||b(s,s+13,-40,-8)||b(s-6,s,19,34)||t&&b(s-8,s+40,-45,34)){const o=s-m[0];return {cur:'ew-resize',move(q){setQ(q[0]+o)}}}return null}});
zoomable($('.cw .vnz'),invalidate);
function medir(k){S.md=k;calUb();V.home();sig()}

/* ================= la presión del agua (vista añadida: en el laboratorio no se ve) ================= */
// Flechas naranjas: la presión del agua sobre la pared, que crece con la profundidad; flecha azul: la velocidad con la que sale el agua
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;SC.add(AG);const ARR=[];
{const sh=new THREE.CylinderGeometry(1,1,1,14,1).translate(0,.5,0),hd=new THREE.ConeGeometry(1,1,18,1).translate(0,.5,0),mk=c=>{const mt=new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,depthTest:false,transparent:true}),g=new THREE.Group(),a=wetMesh(g,sh,mt,9),b=wetMesh(g,hd,mt,9);a.frustumCulled=b.frustumCulled=false;AG.add(g);return {g,a,b}};
 for(let i=0;i<9;i++)for(const s of[-1,1])ARR.push(Object.assign(mk('#f0781c'),{i,s}));ARR.push(Object.assign(mk('#1f6fd0'),{v:1}))}
const setArr=(o,p,d,r,hm)=>{const l=d.length();o.g.visible=l>.0025;if(!o.g.visible)return;const h=Math.min(hm,l*.6);o.g.position.copy(p);o.g.quaternion.setFromUnitVectors(UPY,d.clone().divideScalar(l));o.a.scale.set(r,l-h,r);o.b.position.y=l-h;o.b.scale.set(r*3,h,r*3)};
function augStep(){const q=V3(Math.cos(az),0,-Math.sin(az));for(const o of ARR){if(o.v){setArr(o,V3(XS+.004,YO,0),V3(!S.p?vO(S.y)*.075:0,0,0),.0013,.013);continue}const y=YF+.006+o.i*.042,p=YO+S.y-y;setArr(o,V3(TX,y,0).addScaledVector(q,o.s*(RI-.001)),q.clone().multiplyScalar(o.s*Math.max(0,p)*.17),.0010,.010)}}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
const IP='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2 1.200 9.600 6 2 10.800Z" fill="currentColor"/></svg>',IS='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><rect x="1.200" y="1.700" width="8.600" height="8.600" rx="1" fill="currentColor"/></svg>',IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const R1=mcActs([{h:()=>S.g?'<span>Cerrar grifo</span>':'<span>Abrir grifo</span>',on(){HL.show('gri');grifo()},act:()=>S.g},{h:()=>S.p?'<span>Destapar</span>':'<span>Tapar</span>',on(){HL.show('tpn');tapon()},act:()=>!S.p}]);
const R2=mcActs([{go:true,h:()=>S.st===1?IS+'<span>Parar</span>':IP+'<span>Cronómetro</span>',on:crono}]);
const R3b=mcTabs([['D','Depósito, <i>D</i>'],['d','Tubo, <i>d</i>']],()=>S.md,medir,'Qué se mide');
const R4=mcSl(()=>MED.on?{l:()=>'Abertura',n:'Abertura del calibre, '+S.md,a:S.md==='D'?90:0,b:S.md==='D'?125:12,s:.05,f:.05,g:qv,w:setQ}:null).parentNode;
mcActs([{h:()=>MED.on?IB+'<span>Ver el montaje</span>':'<span>Medir <i>D</i> y <i>d</i></span>',on:()=>MED.on?MED.hide():MED.show()}]);
MC.push(()=>{const o=MED.on;if(R1._o===o)return;R1._o=o;R1.style.display=R2.style.display=o?'none':'';R3b.style.display=R4.style.display=o?'':'none'});
const API={JO,POOL,D,MED,V,setQ,medir,grifo,tapon,crono,vO,LQU,wSync,flow};
