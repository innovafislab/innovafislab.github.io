/* ================= estado y física ================= */
// La rueda baja con aceleración constante A = g/(1 + I/(m r²)) mientras se desenrolla el hilo; abajo da media vuelta alrededor de su extremo y vuelve a subir enrollándolo por el otro lado, con nueve décimas de la velocidad. Son las mismas cuentas de la versión anterior
const GR=9.80,ACE=GR/(1+HP.Iz/(HP.m*r*r)),FI=2*r,SMIN=.10,SMAX=.55,LAB={c:COD.c||''},SESV=1,gauss=s=>{let u=0,v=0;while(u===0)u=Math.random();while(v===0)v=Math.random();return s*Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
// p: parte (0, tiempo; 1, velocidad); s: distancia del deslizador (m); r: 1, suelta; pa: parada; l: cámara lenta
const initState=()=>({p:0,s:.40,r:0,pa:0,l:0});let S=initState();
// f: 0, sujeta arriba; 1, suelta; 2, se vuelve a enrollar. s: por dónde va la puerta (sigue al deslizador); d, v: lo que ha bajado el eje y su velocidad; t: tiempo; nb: rebotes; rot: giro; ta: ángulo de la media vuelta de abajo (−1, no está en ella), con su velocidad, la de llegada y dónde acaba; pr: 1, aún no ha llegado abajo; tc: lo que marca el cronómetro; ma: si está en marcha; dt: lo que marca la puerta; pn: pasador (0, dentro del taladro; 1, retirado)
const D={f:0,s:.40,d:0,v:0,t:0,nb:0,rot:0,ta:-1,tw:0,tv:0,te:0,pr:1,tc:0,ma:0,med:0,dt:0,pn:0,u:0,d0:0,r0:0,vs:0,h:0},LENTO=.2;
const quieto=()=>D.f===0&&D.s===S.s&&D.pn===0;
function cae(dt){const n=10,h=dt/n;if(D.ma)D.tc+=dt;for(let i=0;i<n;i++){
  if(D.ta>=0){D.t+=h;if(D.ta<D.te){const g=D.nb%2?-1:1,da=Math.min(D.tw*h,D.te-D.ta);D.ta+=da;D.rot-=g*da;D.d=LMAX+r*Math.sin(D.ta);if(D.ta>=D.te&&D.te>=Math.PI){D.ta=-1;D.nb++;D.d=LMAX;D.v=-.9*D.tv}}continue}
  D.v+=ACE*h;const a=D.d,g=D.nb%2?-1:1;D.d+=D.v*h;D.t+=h;
  // el eje corta el haz: se para el cronómetro y la puerta mide lo que tarda en cruzarlo
  if(D.pr&&!D.med&&D.d>=S.s){const T=Math.sqrt(2*S.s/ACE);D.med=1;D.dt=Math.round((FI/(ACE*T)+gauss(.0002))*1000)/1000;D.ma=0;D.tc=Math.round(Math.max(0,T+gauss(.012))*100)/100}
  if(D.d>=LMAX&&D.v>0){D.rot-=g*(LMAX-a)/r;D.d=LMAX;D.pr=0;D.ta=0;D.tw=D.v/r;D.tv=D.v;D.te=D.v<.012?Math.PI/2:Math.PI;D.v=0;continue}
  if(!D.pr&&D.v>0&&D.d<.02){D.d=.02;D.v=0}D.rot-=g*(D.d-a)/r}}
const TVU=1.15; // lo que se tarda en volver a enrollar el hilo (s)
function paso(dt){if(dt<=0)return true;let mv=false;D.vs=0;
 if(D.s!==S.s){const d=S.s-D.s,q=Math.sign(d)*Math.min(Math.abs(d),Math.max(.0006,Math.min(1.4*dt,Math.abs(d)*(1-Math.exp(-16*dt)))));D.s=Math.abs(d)<=.0006?S.s:D.s+q;D.vs=q/dt;mv=true}
 // el pasador sale de golpe y entra al volver la rueda
 {const go=D.f===1?1:D.f===0?0:1;if(D.pn!==go){D.pn=go?Math.min(1,D.pn+dt/.05):Math.max(0,D.pn-dt/.09);mv=true}}
 if(D.f===2){D.u=Math.min(1,D.u+dt/TVU);const e=ease(D.u);D.d=D.d0*(1-e);D.rot=-D.d/r+D.r0*(1-e);mv=true;if(D.u>=1){D.f=0;D.d=0;D.rot=0;D.r0=0}}
 // suelta: espera a que la puerta esté en su sitio
 else if(D.f===0&&S.r&&D.s===S.s&&D.pn===0){D.f=1;D.d=D.v=D.t=D.rot=D.nb=0;D.ta=-1;D.pr=1;D.med=0;D.tc=0;D.ma=1;D.dt=0;mv=true}
 if(D.f===1&&!S.pa){const h=dt*(S.l?LENTO:1);cae(h);if(!(D.ta>=0&&D.ta>=D.te))mv=true}
 // el calibre se cierra solo sobre el eje al abrir su ventana
 if(MED.on&&CQ<1){CQ=Math.min(1,CQ+dt/.75);calUb();mv=true}
 wSync();return mv}
/* ================= todo en su sitio ================= */
const P1=V3(),P2=V3();
function wSync(){const y=YS-D.d,ne=Math.min(NVT,Math.max(0,LMAX-D.d)/(2*Math.PI*r)),lado=D.nb%2?-1:1,a=D.ta>=0?(lado>0?D.ta:Math.PI-D.ta):lado>0?0:Math.PI,xb=XIN+ne*HPS;HILOS.pon();
 W.position.y=y;WR.rotation.x=D.rot;WH.rotation.x=lado>0?2*Math.PI*ne:-Math.PI-2*Math.PI*ne;for(const v of VUE)v.pon(ne,lado);
 P2.set(-xb,y+ZT*Math.sin(a),ZT*Math.cos(a));HL1.pon(P1.set(-.0450,TOP-.0061,ZB),P2);HI1.userData.u.uLg.value=P1.distanceTo(P2);P2.x=xb;HL2.pon(P1.set(.0450,TOP-TNS,ZB),P2);HI2.userData.u.uLg.value=P1.distanceTo(P2);
 VUE.ne=ne;VUE.z=ZT*Math.cos(a);DIS.p.position.y=-.0068*D.pn;EMB.g.position.copy(EMB.o||(EMB.o=EMB.g.position.clone())).addScaledVector(EMB.d||(EMB.d=V3(0,1,0).applyQuaternion(EMB.g.quaternion)),-.0075*(D.f?1:0));
 const yp=YS-D.s;if(PUE._y!==yp||PUE._t!==TALL){PUE._y=yp;PUE._t=TALL;PUE.position.y=yp;CU2.position.y=yp;cables(yp)}
 LED.set(D.dt.toFixed(3));CHR.set(chrTxt(D.tc));haz();if(AUGON)augStep()}
const sig=()=>{mcSync();wSync();invalidate()};
// la rueda vuelve arriba y el hilo se enrolla otra vez; el cronómetro y el contador se ponen a cero
function sube(){if(D.f===1){D.d0=Math.min(D.d,LMAX);D.r0=(()=>{let a=(D.rot+D.d0/r)%(2*Math.PI);if(a>Math.PI)a-=2*Math.PI;if(a<-Math.PI)a+=2*Math.PI;return a})();D.nb=0;D.ta=-1;D.f=2;D.u=0;D.v=0}S.r=0;S.pa=0;D.ma=0;D.tc=0;D.dt=0;D.med=0}
function setS(v){v=cl(v,SMIN,SMAX);if(v===S.s)return;sube();S.s=v;sig()}
function soltar(){if(S.r)sube();else{S.r=1;S.pa=0;USO.ev('soltar')}sig()}
function pausa(){if(!S.r)return;S.pa=S.pa?0:1;sig()}
function lenta(){S.l=S.l?0:1;USO.ev('lenta');sig()}
function setP(i){if(i===S.p)return;S.p=i;sube();USO.ev('parte-'+(i+1));sig()}
function applyState(){Object.assign(D,{f:0,s:S.s,d:0,v:0,t:0,nb:0,rot:0,ta:-1,pr:1,tc:0,ma:0,med:0,dt:0,pn:0,u:0});S.r=0;S.pa=0;PUE._y=null;wSync();invalidate()}
function reinicio(){const p=S.p;S=initState();S.p=p;applyState();mcSync()}
// los enlaces de la lista de prácticas abren cada parte: #parte1 y #parte2
const parteH=()=>{const m=/^#parte([12])$/.exec(location.hash);return m?+m[1]-1:-1};
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;const h=parteH();S={p:h<0?Math.round(f('p',0,1,0)):h,s:f('s',SMIN,SMAX,.40),r:0,pa:0,l:Math.round(f('l',0,1,0))}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.21,.24],T:[-.21,.24],P:[-.21,.20]};
// el cronómetro y el calibre: a la izquierda; en el móvil en vertical, delante
function layout(){const t=TALL;CRG.position.set(t?-.140:-.300,0,t?.245:.185);CRG.rotation.y=t?.10:.42;CAL_T.rotation.set(-Math.PI/2,0,0);CAL_T.rotation.z=t?.10:.16;CAL_T.position.set(t?.02:-.455,.0004,t?.262:.030);box.classList.toggle('alto',t);PUE._y=null;wSync()}
const KEYS={pue:{grab(h){const n=V3(Math.sin(az),0,Math.cos(az)),p=planePt(n,h.point);if(!p)return null;const y0=p.y,l0=S.s;return {move(){const q=planePt(n,h.point);if(q)setS(l0-(q.y-y0))}}},dbl:()=>[PUE.localToWorld(V3(.090,.010,-.002)),.46,-.25,.50]},rue:{tap:soltar,dbl:()=>[W.getWorldPosition(V3()),.36,-.18,.20]},dis:{tap:soltar,dbl:()=>[DIS.g.getWorldPosition(V3()),.38,.30,.24]},sop:{dbl:()=>[MO.localToWorld(V3(XM,TOP-.01,ZB)),.44,-.21,.10]},chr:{dbl:()=>[CRG.position.clone().add(V3(0,.010,0)),.24,0,1.0]},cal:{tap(){MED.show()},dbl:false}};
tag(PB,'pue');tag(CUB,'pue');tag(RUB,'rue');tag(DIS.B,'dis');tag(DIS.P,'dis');tag(EMB.P,'dis');tag(BAR,'sop');
const HLG={pue:[PB,CUB],rue:[RUB]};
// el encuadre es el mismo con cualquier distancia: cuenta con la puerta en los dos extremos
for(const g of[PUE,CU2,W,CAL_T,...ALI.todo.map(o=>o.isObject3D?o:o.g)])g.userData.noFit=true;
DESK.more=()=>{const o=[],q=(x,y,z)=>o.push(MO.localToWorld(V3(x,y,z)));for(const s of[-.087,.083])for(const x of[.044,.152])q(x,YS-SMIN,s),q(x,YS-SMAX,s);q(-.0755,YS,0);q(.0755,YS,0);for(const z of[-.066,.066])q(0,YS,z);return o};

// lo que se dibuja encima sin ser una pieza: ni da sombra ni se refleja en la mesa
const capa=(par,g,m,o)=>{const q=new THREE.Mesh(g,m);q.renderOrder=o;q.frustumCulled=false;q.raycast=()=>{};par.add(q);return q};
/* ================= el haz de la puerta (vista añadida: en el laboratorio no se ve) ================= */
// Cuando el eje de la rueda lo corta, no llega al otro brazo
const HAZ=new THREE.Group();HAZ.visible=false;HAZ.userData.noFit=true;PUE.add(HAZ);const HZ=(()=>{const g=new THREE.CylinderGeometry(1,1,1,10,1,true).translate(0,.5,0).rotateX(-Math.PI/2),k=(c,o,n)=>capa(HAZ,g,new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,transparent:true,opacity:o,depthWrite:false}),n),a=k('#ff3a24',.95,10),b=k('#ff5a3c',.22,9);for(const q of[a,b])q.position.set(XH,0,ZP+.0338);return [a,b]})();
function haz(){const y=W.position.y-PUE.position.y,q=r*r-y*y,x=q>0?ZP+.0338-Math.sqrt(q):.0676;HZ[0].scale.set(.00042,.00042,x);HZ[1].scale.set(.0013,.0013,x)}

/* ================= las fuerzas (vista añadida: en el laboratorio no se ven) ================= */
// Negra, el peso de la rueda; naranjas, las tensiones de los dos hilos, que juntas valen m(g − a): casi el peso mientras baja o sube, y más al dar la vuelta abajo
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;MO.add(AG);RF.hide.push(AG,HAZ);
const mkA=(()=>{const sh=new THREE.CylinderGeometry(1,1,1,14,1).translate(0,.5,0),hd=new THREE.ConeGeometry(1,1,18,1).translate(0,.5,0),m=c=>new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,depthTest:false,transparent:true}),bl=m('#ffffff');return c=>{const mt=m(c),g=new THREE.Group(),a=capa(g,sh,mt,12),b=capa(g,hd,mt,12),e=capa(g,sh,bl,11),f=capa(g,hd,bl,11);AG.add(g);return {g,a,b,e,f}}})();
const A_W=mkA('#1c2733'),A_1=mkA('#f0781c'),A_2=mkA('#f0781c');
const setArr=(o,p,d,q,hm)=>{const l=d.length();o.g.visible=l>.0015;if(!o.g.visible)return;const h=Math.min(hm,l*.6);o.g.position.copy(p);o.g.quaternion.setFromUnitVectors(V3(0,1,0),d.clone().divideScalar(l));o.a.scale.set(q,l-h,q);o.b.position.y=l-h;o.b.scale.set(q*3,h,q*3);const w=.0008;o.e.scale.set(q+w,l-h,q+w);o.f.position.y=l-h-w;o.f.scale.set(q*3+w*1.6,h+w*3.4,q*3+w*1.6)};
function augStep(){const k=.096,T=D.f===1?(D.ta>=0?1+(D.ta<D.te?r*D.tw*D.tw*Math.sin(D.ta)/GR:0):1-ACE/GR):1,y=W.position.y,x=XIN+VUE.ne*HPS;setArr(A_W,V3(0,y,0),V3(0,-k,0),.0018,.016);for(const [o,s] of[[A_1,-1],[A_2,1]])setArr(o,V3(s*x,y+.0010,VUE.z),V3(0,k*T/2,0),.0018,.016)}
function augSync(on){AG.visible=HAZ.visible=on;if(on)augStep()}

/* ================= la rueda de cerca, el cronómetro y el contador, a la izquierda ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),fig=(t,el,c)=>{const g=document.createElement('figure');g.className=c||'';g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
// la cámara del recuadro baja y sube con la rueda
const RZ1=rz('La rueda de cerca, con el hilo enrollado en su eje','r1'),OJO=V3(-.075,.135,.600),CR_=V3(),PIN=mkPin('pinL','','La rueda de cerca, el cronómetro y el contador de la puerta',{cls:'lect fix',draw(br){W.getWorldPosition(CR_);CR_.y-=.002;drawPers(rectIn(RZ1,br),CR_.clone().add(OJO),CR_,17.5)}});
const F3=fig('Contador Δ<i>t</i> (s)',LED.dom(),'f3');PIN.el.append(fig('La rueda, de cerca',RZ1,'f1'),fig('Cronómetro <i>t</i>',CHR.dom(),'f2'),F3);MC.push(()=>{const p=S.p;if(PIN._p===p)return;PIN._p=p;F3.style.display=p?'':'none';invalidate()});

/* ================= ventana de medida: el diámetro del eje, con el calibre ================= */
// Vista de frente, a lo largo del eje: el corte pasa entre el tope y el calibre, que abraza el eje por fuera del hilo. Detrás, la rueda
const CAL_d=new THREE.Group(),YJ=33,XK=.0520,FIL=Math.round(FI*1e3/.05)*.05,MWD=MX(0,2.2,0,0,-Math.PI/2),MW_=new THREE.Matrix4();SC.add(CAL_d);let CQ=0;
function calUb(){const on=typeof MED!=='undefined'&&MED.on,par=on?CAL_d:CAL_T;if(CAL.parent!==par)par.add(CAL);const q=on?FIL+11*(1-ease(CQ)):14;D.q=q;calSet(q);CAL_d.position.set(-mm(FIL/2),2.2+mm(YJ),XK)}
const mv=(q,cx,cy,sx)=>drawOrtho(q,V3(mm(cx),2.2+mm(cy),XK),FZ,UPY,mm(sx),{near:.0083,far:.14});
var MED=ventana({title:'El diámetro φ del eje, con el calibre',cls:'cw',html:'<div class="zg"><div class="zi" role="img" aria-label="El calibre, con el eje de la rueda entre sus patas; detrás, la rueda"><div class="mk"></div></div><div class="zc"><figure class="nz"><figcaption>Detalle del nonio</figcaption><div class="vnz" role="img" aria-label="Detalle del nonio del calibre: la parte recuadrada en rojo, ampliada"></div></figure></div></div>',
 open(){CQ=0;calUb();V.home();USO.ev('calibre');sig()},close(){calUb();wSync()},resize(){V.clamp()},
 draw(br){const a0=AG.visible,h0=HAZ.visible;AG.visible=HAZ.visible=false;CALU.uFr.value=1;W.updateMatrixWorld(true);W.matrixAutoUpdate=false;MW_.copy(W.matrix);W.matrix.copy(MO.matrixWorld).invert().multiply(MWD);W.updateMatrixWorld(true);CAL_d.updateMatrixWorld(true);
  const g=V.geo(),vz=$('.cw .vnz'),q0=nzRect(vz.clientWidth||1,vz.clientHeight||1,D.q),X=-FIL/2+q0.x,Y=YJ+q0.y;mv(rectIn($('.cw .zi'),br),V.cx,V.cy,g.sx);const q=rectIn(vz,br),z=vz._z||1;mv(q,X+(vz._px||0)*q0.sx,Y-(vz._py||0)*q0.sy,q0.sx/z);const [a,b]=V.px(X-q0.sx/2,Y+q0.sy/2);$('.cw .mk').style.cssText='left:'+a.toFixed(1)+'px;top:'+b.toFixed(1)+'px;width:'+(q0.sx*g.k).toFixed(1)+'px;height:'+(q0.sy*g.k).toFixed(1)+'px';
  W.matrix.copy(MW_);W.matrixAutoUpdate=true;W.updateMatrixWorld(true);CALU.uFr.value=0;AG.visible=a0;HAZ.visible=h0}});
const V=visor($('.cw .zi'),{w:104,h:84,cx:22,cy:14,lim:[-70,190,-70,80],zm:16});
zoomable($('.cw .vnz'),invalidate);calUb();

/* ================= panel ================= */
const IP='<svg width="11" height="12" viewBox="0 0 11 12" role="img" aria-label="Parar"><path d="M2.800 1.500 V10.500 M8.200 1.500 V10.500" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/></svg>',IC='<svg width="11" height="12" viewBox="0 0 11 12" role="img" aria-label="Continuar"><path d="M2 1.200 L10 6 L2 10.800 Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/></svg>',IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const datS=()=>(Math.round(S.s*2000)/20).toFixed(2).replace('.',',')+' ± 0,05 cm';
mcSl(()=>({l:()=>'<span>Distancia</span> <i>s</i>',n:'Distancia s',a:SMIN,b:SMAX,s:.0005,f:.001,g:()=>S.s,w:setS,hl:'pue'}));
const FAC=mcActs([{go:true,h:()=>S.r?'<span>Volver a enrollar</span>':'<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2 1.200 L10 6 L2 10.800 Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/></svg><span>Soltar</span>',on:soltar,off:()=>MED.on},{h:()=>S.pa?IC:IP,on:pausa,off:()=>!S.r||MED.on},{h:()=>'<span>0,2×</span>',on:lenta,act:()=>S.l,off:()=>MED.on}]);FAC.classList.add('a1');FAC.children[1].classList.add('ico');FAC.children[2].classList.add('len');{const b=FAC.children[2].querySelector('button');b.title='Cámara lenta: la rueda va a la quinta parte de velocidad y el cronómetro sigue midiendo el tiempo real'}
const FA2=mcActs([{h:()=>MED.on?IB+'<span>Ver el montaje</span>':'<span>Medir φ</span>',on:()=>MED.on?MED.hide():MED.show()}]);FA2.classList.add('a2');
const FMA=document.createElement('div');FMA.className='mdat';FMA.innerHTML='<span><span>Distancia</span> <i>s</i> <span>(dato)</span></span><b></b>';FA2.appendChild(FMA);{const b=FMA.querySelector('b');MC.push(()=>{const t=datS();if(b._t!==t)b.textContent=b._t=t})}
partes([['Parte I: tiempo','Tiempo'],['Parte II: velocidad','Velocidad']],()=>S.p,setP);
{const f=()=>{const h=parteH();if(h>=0)setP(h)};f();addEventListener('hashchange',f)}
const API={MF,MQ,lin,HP,D,W,WR,WH,PUE,CU2,MO,RUB,VUE,MED,V,GR,ACE,FI,FIL,LMAX,SMIN,SMAX,YS,TOP,r,setS,setP,soltar,pausa,lenta,wSync,applyState,quieto,cae,sube,DIS,EMB,SOP,BAR,REG,REA,CUB,PB,DB,CRO,CRG,CAL_T,ALI,ADP,HAZ,cables,datS,LED,CHR};
LNG.mas({'Montaje en 3D: una rueda de Maxwell naranja, de seis brazos, cuelga de una barra por dos hilos enrollados en su eje; un sujetador con disparador de cable la retiene arriba. Al soltarla baja desenrollando los hilos y su eje cruza el haz de una puerta fotoeléctrica negra, en forma de U, con un contador de cifras rojas. Una regla de un metro con dos cursores rojos señala la distancia de caída; en la mesa hay un cronómetro amarillo':'3D setup: an orange Maxwell wheel with six spokes hangs from a bar by two threads wound on its axle; a holder with a cable release keeps it at the top. When released it descends, unwinding the threads, and its axle crosses the beam of a black U-shaped light gate with a counter with red digits. A one-metre ruler with two red sliders marks the distance of fall; on the table there is a yellow stopwatch','Detalle del nonio del calibre: la parte recuadrada en rojo, ampliada':'Close-up of the caliper’s vernier: the part framed in red, enlarged','Distancia s':'Distance s','Bajar: Distancia s':'Down: Distance s','Subir: Distancia s':'Up: Distance s','El calibre, con el eje de la rueda entre sus patas; detrás, la rueda':'The caliper, with the axle of the wheel between its jaws; behind, the wheel','La rueda de cerca, con el hilo enrollado en su eje':'The wheel close up, with the thread wound on its axle','La rueda de cerca, el cronómetro y el contador de la puerta':'The wheel close up, the stopwatch and the counter of the gate','Rueda de Maxwell':'Maxwell wheel','haz y fuerzas':'beam and forces','Parte I: tiempo':'Part I: time','Parte II: velocidad':'Part II: velocity','Tiempo':'Time','Velocidad':'Velocity','Distancia':'Distance','(dato)':'(data)','Soltar':'Release','Volver a enrollar':'Wind up again','Parar':'Pause','Continuar':'Continue','Medir φ':'Measure φ','0,2×':'0.2×','La rueda, de cerca':'The wheel, close up','Contador Δ':'Counter Δ','El diámetro φ del eje, con el calibre':'The diameter φ of the axle, with the caliper','Cámara lenta: la rueda va a la quinta parte de velocidad y el cronómetro sigue midiendo el tiempo real':'Slow motion: the wheel moves at one fifth of the speed and the stopwatch still measures the real time'});LNG.ini();USO.ini('rueda-maxwell');
