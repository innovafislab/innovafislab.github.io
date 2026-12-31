
/* ================= estado y física ================= */
const G=9.8,YMX=.386,YAB=.378; // altura máxima (por debajo del borde) y altura al abrir (m, desde el centro del tubo de salida)
// Lo que cambia de un montaje a otro y se conserva durante la sesión: diámetros del depósito y del tubo (mm) y coeficiente de descarga
function newLab(){return {D:120+(rnd()-.5)*.7,d:8+(rnd()-.5)*.14,al:.43+(rnd()-.5)*.018}}
let LAB=newLab();const SESV=2;
// al abrir: el depósito lleno por encima de la marca de 35 cm, el tubo tapado y el grifo cerrado
const initState=()=>({y:YAB,g:0,p:1,t:0,st:0,m:0,q:96}); // nivel (m), grifo abierto, tapón puesto, cronómetro (s; 0 a cero, 1 en marcha, 2 parado), qué se mide (0, el depósito; 1, el tubo) y abertura del calibre (mm)
let S=initState();const D={tp:1,gr:0,t:0,q:0,as:0,y:YAB,ta:1,ga:0};const GIR=2.6; // GIR: lo que gira el mando del grifo de cerrado a abierto del todo (rad) // as: el depósito está vacío para medir el tubo; mientras, y, ta y ga son el nivel, el tapón y el grifo que se ven
const YMN=-RD+.0002; // el depósito se vacía hasta el borde de abajo del tubo
const vO=y=>Math.sqrt(2*G*LAB.al*Math.max(0,y)); // velocidad de salida
// caudal de salida (mL/s). Cuando el agua ya no cubre el tubo entero, corre por el fondo del tubo y sale cada vez menos, hasta que no sale nada
const qO=y=>{const f=cl((y-YMN)/(RD-YMN),0,1);return f<.05?0:Math.PI*(LAB.d/2)**2*vO(Math.max(y,RD))*Math.pow(f,1.5)};
function flow(h){const A=Math.PI*(LAB.D/2000)**2;D.q=!S.p&&D.tp<.35?qO(S.y):0;S.y=cl(S.y+(-D.q*1e-6/A+.0180*D.gr)*h,YMN,YMX);if(S.g&&S.y>=YMX){S.g=0;mcSync()}}
// Para medir el tubo hay que vaciar el depósito: se destapa y el agua sale, y al acabar se vuelve a llenar con la manguera hasta donde estaba. Todo a cámara rápida (un segundo y medio), con la práctica parada mientras tanto
function vacia(dt){const v=CM.on&&S.m===1;if(!v&&!D.as)return false;if(!D.as){D.as=1;D.y=S.y;D.ta=D.tp;D.ga=D.gr}const a=Math.max(.02,S.y-YMN)/1.5,ir=(k,x,r)=>{D[k]+=cl(x-D[k],-dt/r,dt/r)};
 if(v){ir('ta',0,.25);ir('ga',0,.2);if(D.ta<.35)D.y=Math.max(YMN,D.y-a*dt);D.q=D.ta<.35&&D.y>YMN+1e-6?Math.max(12,qO(D.y)):0}
 else{D.q=0;const ll=D.y<S.y-1e-6;ir('ta',ll?1:D.tp,.25);if(D.ta>=1&&ll)D.y=Math.min(S.y,D.y+a*dt);ir('ga',ll&&D.ta>=1?1:D.gr,.2);if(!ll&&Math.abs(D.ta-D.tp)<1e-6&&Math.abs(D.ga-D.gr)<1e-6)D.as=0}return true}
function paso(dt){if(dt<=0)return true;const cr=CR.paso(dt),mv=CM.paso(dt)|vacia(dt);if(D.as){D.t+=dt;wSync(dt);return cr||!CM.dentro()||D.q>0||JO.q>0||POOL.u.uIm.value.z>.004}const n=Math.max(1,Math.ceil(dt/.02)),h=dt/n;for(let i=0;i<n;i++){flow(h);if(S.st===1)S.t+=h}D.t+=dt;const a=S.p?1:0;D.tp+=cl(a-D.tp,-dt/.28,dt/.28);D.gr+=cl(S.g-D.gr,-dt/.35,dt/.35);wSync(dt);
 const run=S.st===1||S.g||D.gr>0||D.tp!==a||D.q>0||JO.q>0||POOL.u.uIm.value.z>.004;return run||cr||!!mv}
// el cronómetro: con PARCIAL/A CERO, parado, vuelve a cero
const CR=cronoP(STW,{pos:V3(-.205,.015,.150),run:()=>S.st===1,marcha:()=>crono(),cero(){S.st=0;S.t=0}});
// coloca el agua, los chorros, el tapón y el mando según el estado
function wSync(dt=0){const t=D.t%1000,as=D.as,y=as?D.y:S.y,gr=as?D.ga:D.gr;LQU.uHl.value=YO+y;CAU.upd(YO+y);LQU.uRp.value.set(.0011*gr,t*26,0,0);CHR.set(CR.txt);
 const e=ease(as?D.ta:D.tp);TAP.position.lerpVectors(TP0,TP1,e);TAP.position.y+=.06*Math.sin(Math.PI*e);TAP.rotation.set(0,(1-e)*2.4,(1-e)*.054);if(LQM.uniforms.uQa)LQM.uniforms.uQa.value[2].w=e<1?0:.0082;GR.M.rotation.y=gr*GIR;
 // si el agua ya no llena el tubo, el chorro sale pegado a su fondo; y las gotas, al final, cuelgan del labio de abajo
 {if(JO.jet||JO.q<=0)JO.p.set(XS-.001,YO-RD+Math.min(RD-.0002,JO.jet?JO.J.u.uR.value:RD),0);else JO.p.set(XS+.0004,YO-.0056,0);const v=vO(Math.max(y,RD));JO.set(D.q,[v,0,0],YO-YP0,dt,t);const a=POOL.u.uIm.value;if(JO.jet)a.set(JO.x,0,Math.min(1,.25+JO.q/60));else{a.x=XS;a.z=JO.q>0?.24*Math.max(0,1-JO.A.f*2.2):a.z*Math.exp(-dt*5)}}POOL.u.uTt.value=t;
 JI.visible=gr>.05;if(JI.visible){const u=JI.u,h=Math.max(.002,HY-(YO+y)),v0=.55;u.uP0.value.set(HX,HY,HZ);u.uV0.value.set(0,-v0,0);u.uLt.value=(-v0+Math.sqrt(v0*v0+2*G*h))/G;u.uTt.value=t;u.uR.value=.0042*gr}
 if(AUGON)augStep()}
const sig=()=>{mcSync();invalidate()};
function grifo(){if(D.as||CM.on)return;S.g=S.g?0:S.y<YMX-.002?1:0;sig()}
// con la mano, tanto como se gire
function setG(v){if(D.as||CM.on)return;v=cl(v,0,S.y<YMX-.002?1:0);if(v===S.g)return;S.g=D.gr=v;sig()}
function tapon(){if(D.as||CM.on)return;S.p=S.p?0:1;sig()}
function crono(){CR.libre();if(S.st===1)S.st=2;else{S.st=1;S.t=0}sig()}
function applyState(){D.tp=S.p;D.gr=S.g;D.q=0;JO.fin();D.as=0;CM.sync();wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if(!(x.D>118&&x.D<122&&x.d>7&&x.d<9&&x.al>.38&&x.al<.48))return;LAB={D:+x.D,d:+x.d,al:+x.al};S={y:f('y',YMN,YMX,YAB),g:0,p:s.p?1:0,t:f('t',0,1e5),st:s.st?2:0,m:s.m===1?1:0,q:f('q',.5,LAB.D,96)};if(!S.st)S.t=0}

/* ================= los dos diámetros interiores, con las orejas del calibre ================= */
// El depósito se mide por la boca: el calibre se apoya en el borde, algo inclinado, con las orejas por dentro. El tubo, por su boca, con el depósito vacío: el calibre va de pie, con las orejas dentro del tubo
const BIN=.46,KV=()=>2*Math.tan(CAM.fov*Math.PI/360)*CAM.aspect,AN=()=>CAM.aspect>1,CM=calAqui({esp:.12,listo:i=>i===0||D.as&&D.y<=YMN+1e-6,P:[
 {in:1,q0:104,a:90,b:125,sal:V3(0,.045,.030),lo:()=>LAB.D,m:()=>MX(TX-LAB.D/2000,YT-.0022,0,-Math.PI/2-BIN).multiply(MX(0,-.030,0)),v:()=>AN()?[V3(TX+(innerHeight<=520?-.012:.004),YT,.002),Math.max(.28,.235/KV()),-.04,1.38]:[V3(TX+.022,YT,.020),.200/KV(),-.04,1.38]},
 {in:1,q0:5,a:3,b:12,sal:V3(.055,.010,0),lo:()=>LAB.d,m:()=>MX(XS+.0235,YO-LAB.d/2000,-.0015,0,0,Math.PI/2),v:()=>AN()?[V3(XS-.006,YO+.030,0),Math.max(.22,.13/KV()),.52,.24]:[V3(XS+.010,YO+.012,0),.105/KV(),.52,.24]}]});
const medir=i=>CM.ir(i);

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.30,.40],T:[-.62,.42],P:[-.26,.34]};
function layout(){}
const KEYS={gri:{grab:agarra({k:'gri',c:()=>GR.M.localToWorld(V3(0,.032,0)),n:()=>V3(0,1,0).transformDirection(GR.M.matrixWorld),R:.022,g:()=>S.g*GIR,s:t=>setG(t/GIR),a0:0,a1:GIR,tap:grifo,fin(){if(S.g<.04)setG(0)}}),tap:grifo,mar:1,dbl:()=>KEYS.grc.dbl()},grc:{tap:grifo,dbl:()=>[V3(GX,.265,GZ+.015),TALL?.54:.40,-.5,.30]},tpn:{tap:tapon,des:1,dbl:()=>[V3(XS,YO,0),.30,-.15,.30]},tub:{tap:tapon,des:1,dbl:()=>[V3(XS,YO,0),.30,-.15,.30]},...CR.keys(()=>[V3(-.205,.015,.150),.26,.05,.95]),...CM.keys,dep:{dbl:()=>[V3(TX,YO+S.y,.03),.34,-.12,.16]}};
tag(GR.B,'grc');tag(GR.K,'gri');tag(TAP,'tpn');tag(TUB,'tub');tag(DEP,'dep');zonaV(SC,'dep',RO,YF,YT,TX);
const HLG={gri:[GR.K],tpn:[TPN],chr:[STW.B]};

/* ================= el nivel, de cerca ================= */
// Recuadro: el depósito visto de frente a la altura del agua, para saber cuándo pasa por una marca
const UPY=V3(0,1,0),PIN=mkPin('pinL','<figure class="niv"><div class="rz" role="img" aria-label="El nivel del agua visto de frente y de cerca, junto a la escala"></div><figcaption>Nivel del agua (cm)</figcaption></figure>','El nivel del agua y el cronómetro, de cerca',{cls:'lect fix',draw(br){const q=rectIn(PZ,br,0);drawOrtho(q,V3(TX+.010,YO+cl(D.as?D.y:S.y,.004,.38),0),V3(0,0,-1),UPY,.050,{near:.09,far:.09,e:['y',YO]})}}),PZ=PIN.el.querySelector('.rz');
{const g=document.createElement('figure');g.innerHTML='<figcaption>Cronómetro</figcaption>';g.prepend(CHR.dom());PIN.el.append(g)}
RECU.on=true; // el recuadro que repite lo que ya se lee en el aparato se retira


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
const R3b=mcTabs([[0,'Depósito, <i>D</i>'],[1,'Tubo, <i>d</i>']],()=>S.m,medir,'Qué se mide');
const R4=mcSl(()=>CM.on?CM.sl():null).parentNode;
mcActs([{h:()=>CM.on?IB+'<span>Ver el montaje</span>':'<span>Medir <i>D</i> y <i>d</i></span>',on:()=>CM.on?CM.hide():CM.show()}]);
MC.push(()=>{const o=CM.on;if(R1._o===o)return;R1._o=o;R1.style.display=R2.style.display=o?'none':'';R3b.style.display=R4.style.display=o?'':'none'});
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,JO,POOL,D,CM,CMV,YMN,medir,grifo,tapon,crono,vO,LQU,wSync,flow};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({tpn:1,tub:1,chr:1});
