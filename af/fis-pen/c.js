/* ================= estado y física ================= */
// Péndulo ideal: θ'' = −(g/l) sen θ, sin rozamiento, soltado siempre desde el mismo ángulo, pequeño. El contador mide de una pasada por el haz a la siguiente en el mismo sentido: una oscilación completa
const GR=HP.g,TH0=.12,LMIN=.2,LMAX=.8,LAB={c:COD.c||''},SESV=1,gauss=s=>{let u=0,v=0;while(u===0)u=Math.random();while(v===0)v=Math.random();return s*Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
// l: lo que marca el deslizador (m); la longitud del péndulo es l + HP.dL. r: 0, en reposo; 1, en marcha; pa: parado; c: la cinta, junto al hilo (1) o en la mesa (0)
const initState=()=>({l:LMAX,r:0,pa:0,c:0});let S=initState();
// l: por dónde va la puerta (sigue al deslizador); f: 0, colgada en reposo; 1, la mano la aparta; 2, oscila; 3, la mano la para; 4, la lleva quien la arrastra, hasta el ángulo at; th, w: ángulo y velocidad; t: tiempo desde que se suelta; lc: última pasada; T: los cinco primeros periodos; v: lo que marca el contador (s); co: la esfera corta el haz; c: el camino de la cinta, de la mesa (0) al hilo (1)
const D={l:LMAX,f:0,th:0,w:0,u:0,a0:0,w0:0,h:0,t:0,lc:null,T:[],v:0,vl:0,co:false,c:0,at:0};
// Los mandos de la puerta. En la cuarta posición del conmutador, la de esta práctica, mide oscilaciones completas; en las otras tres cuenta cortes o mide otros tiempos. «Retorno a cero» borra la lectura y la memoria. Al soltar otra vez, vuelve sola a la de la práctica
const GA=contador('pf',3);
function aCero(){TEC.toca(PVG.t);SNM.tecla();GA.cero();D.T=[];D.v=0;D.lc=null;sig()}
function modoP(i=(GA.e.m+1)%PVG.n){SNM.tecla();GA.modo(i);D.T=[];D.v=0;D.lc=null;sig()}
const largo=()=>D.l+HP.dL,corta=()=>Math.abs(largo()*Math.sin(D.th))<RS,quieto=()=>D.f===0&&D.l===S.l;
function oscila(dt){const L=S.l+HP.dL,n=Math.max(1,Math.ceil(dt/.0025-1e-9)),h=dt/n,f=a=>-GR/L*Math.sin(a);
 for(let i=0;i<n;i++){const k1=D.w,l1=f(D.th),k2=D.w+h/2*l1,l2=f(D.th+h/2*k1),k3=D.w+h/2*l2,l3=f(D.th+h/2*k2),k4=D.w+h*l3,l4=f(D.th+h*k3),b=D.th+h/6*(k1+2*k2+2*k3+k4);D.w+=h/6*(l1+2*l2+2*l3+l4);D.t+=h;
  if(!GA.bien){const c=Math.abs(L*Math.sin(b))<RS;if(c!==D.co){D.co=c;c?GA.corta():GA.abre()}GA.paso(h)}
  else if(D.th<0&&b>=0){const tc=D.t-h*b/(b-D.th);if(D.lc!==null){const T=Math.round((tc-D.lc+gauss(.0008))*1000)/1000;D.v=T;if(D.T.length<5)D.T=[...D.T,T]}D.lc=tc}D.th=b}}
/* ----- la mano, que aparta la esfera, la suelta y, si oscila, la para ----- */
const PMN=V3(),GMA=guion(MAN,D,()=>PMN.set(0,PY-largo()*Math.cos(D.th),largo()*Math.sin(D.th)),V3(0,0,1));
/* ----- la cinta: la caja va a su sitio, delante de la puerta, y allí sube la cinta; al guardarla, al revés ----- */
const cPo=m=>{const p=V3(),q=new THREE.Quaternion(),s=V3();m.decompose(p,q,s);return {p,q}},enC=()=>S.c&&D.c>=1&&CTA.e>=CEX-1e-6;
function cPon(){if(D.c>=1)rme(CTA.e).decompose(RGG.position,RGG.quaternion,RGG.scale);else if(D.c<=0)RRE[+TALL].decompose(RGG.position,RGG.quaternion,RGG.scale);else{const a=cPo(RRE[+TALL]),b=cPo(rme(CTA.e)),s=ease(D.c);RGG.position.copy(ruta([a.p,a.p.clone().add(V3(0,.09,0)),b.p.clone().addScaledVector(CNZ,.07).add(V3(0,.09,0)),b.p.clone().add(V3(0,.012,0)).addScaledVector(CNZ,.008),b.p],s));RGG.quaternion.copy(a.q).slerp(b.q,ease(cl((s-.12)/.7,0,1)))}RGG.updateMatrixWorld(true)}
function cPaso(dt){let mv=false;if(D.c>=1){const v=enC();if(CTA.ext(CTA.e+cl((S.c?CEX:CIN.e0)-CTA.e,-dt*1.7,dt*1.3))){mv=true;cPon();if(v!==enC())mcSync()}}
 if(S.c?D.c<1:D.c>0&&CTA.e<=CIN.e0+1e-6){D.c=cl(D.c+(S.c?dt:-dt)/.95,0,1);cPon();mv=true}return mv}
function paso(dt){if(dt<=0)return true;let mv=false;D.vl=0;
 if(D.l!==S.l){const d=S.l-D.l,q=Math.sign(d)*Math.min(Math.abs(d),Math.max(.0006,Math.min(1.6*dt,Math.abs(d)*(1-Math.exp(-16*dt)))));D.l=Math.abs(d)<=.0006?S.l:D.l+q;D.vl=q/dt;mv=true}
 if(TEC.paso(dt))mv=true;if(cPaso(dt))mv=true;
 if(S.pa){wSync();return mv}
 if(D.f===1){mv=true;if(D.l===S.l&&!D.c){GMA.coge();if(GMA.cogida)D.u=Math.min(1,D.u+dt/.62);D.th=D.a0+(TH0-D.a0)*ease(D.u);if(D.u>=1){D.h+=dt;if(D.h>=.14){D.f=2;D.th=TH0;D.w=0;D.t=0;D.lc=null;GMA.suelta()}}}}
 else if(D.f===2){oscila(dt);mv=true}
 else if(D.f===4){D.th+=(D.at-D.th)*Math.min(1,dt*24);mv=true}
 else if(D.f===3){D.u=Math.min(1,D.u+dt/.42);const u=D.u,c=1-u;D.th=D.a0*c*c*(1+2*u)+D.w0*.42*u*c*c;mv=true;if(u>=1){D.f=0;D.th=0;D.w=0;GMA.suelta()}}
 if(GMA.paso(dt))mv=true;
 wSync();return mv}
/* ================= todo en su sitio ================= */
const O_=V3(0,0,0),P_=V3();
function wSync(){const L=largo(),y=PY-L;HILOS.pon();if(PUE._y!==y||PUE._t!==TALL){PUE._y=y;PUE._t=TALL;PUE.position.y=y;BAKE.zona.c.y=y;cables(y);SOB.pon(LMAX+HP.dL-L);uPu.value.set(0,y,0);BOL.position.y=-L;HI.pon(O_,P_.set(0,ENG-L,0))}PEN.rotation.x=-D.th;GMA.pon();PVG.modo(GA.e.m);LED.set(GA.bien?D.v.toFixed(3):GA.txt);lista();haz();if(AUGON)augStep()}
const sig=()=>{mcSync();wSync();invalidate()};
// deja de oscilar: la mano sujeta la esfera y la lleva a su sitio; el contador y su memoria se borran
function para(){if(D.f){D.w0=D.f===2?D.w:0;D.a0=D.th;D.f=3;D.u=0;GMA.coge(true)}S.r=0;S.pa=0;D.T=[];D.v=0;D.lc=null;D.h=0}
function setL(v){v=cl(v,LMIN,LMAX);if(v===S.l)return;para();S.l=v;sig()}
// medir l: la cinta, al hilo o a la mesa. Si oscila, antes se para; y al soltar la esfera, la cinta se guarda sola
function medir(){if(S.r)para();S.c=S.c?0:1;if(S.c)USO.ev('medir');sig()}
function soltar(){if(S.r)para();else{GA.nuevo();S.c=0;S.pa=0;S.r=1;D.f=1;D.u=0;D.h=0;D.a0=D.th;USO.ev('soltar')}sig()}
// apartar la esfera con el dedo o el ratón y soltarla: lo mismo que hace la mano, y como mucho hasta el mismo ángulo. Su plano se ve de lado; si está casi de canto, no se puede. Con la cinta puesta, antes se guarda
function lleva(h){if(D.l!==S.l||Math.abs(Math.sin(az))<.2)return null;if(S.c||D.c){if(S.c)medir();return null}const n=V3(Math.sin(az),0,Math.cos(az)),r=V3(Math.cos(az),0,-Math.sin(az)),p=planePt(n,h.point);if(!p)return null;const t0=D.f===2?D.th:0;GMA.suelta();S.r=0;S.pa=0;D.T=[];D.v=0;D.lc=null;D.h=0;D.f=4;D.w=0;D.at=t0;sig();
 return {move(){const q=planePt(n,h.point);if(q){D.at=cl(t0-q.sub(p).dot(r)/Math.sin(az)/largo(),-TH0,TH0);invalidate()}},end(){D.w=0;if(Math.abs(D.th)>.045){GA.nuevo();S.r=1;D.f=2;D.t=0;USO.ev('soltar')}else{D.f=3;D.u=0;D.a0=D.th;D.w0=0}sig()}}}
function pausa(){if(!S.r)return;S.pa=S.pa?0:1;sig()}
function applyState(){D.l=S.l;D.c=S.c;CTA.ext(S.c?CEX:CIN.e0);cPon();S.r=0;S.pa=0;D.f=0;GMA.fuera();D.th=D.w=D.v=0;D.T=[];D.lc=null;GA.nuevo();PUE._y=null;wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;S={l:f('l',LMIN,LMAX,LMAX),r:0,pa:0,c:s.c?1:0}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.66,.35],T:[-.60,.30],P:[-.62,.30]};
function layout(){const t=TALL;coloca(t);cPon();box.classList.toggle('alto',t);PUE._y=null;wSync()}
// la puerta y la esfera suben y bajan juntas, y con ellas cambia la longitud
const sLar=h=>{const n=V3(Math.sin(az),0,Math.cos(az)),p=planePt(n,h.point);if(!p)return null;const y0=p.y,l0=S.l;return {move(){const q=planePt(n,h.point);if(q)setL(l0-(q.y-y0))}}},KEYS={pue:{grab:porGesto({v:sLar}),mar:1,dbl:()=>[V3(0,PUE.position.y-.035,0),.44,-.42,.36]},bol:{tap:soltar,grab:porGesto({v:sLar,h:lleva}),mar:1,des:1,dbl:()=>[V3(0,PUE.position.y+.004,0),.17,-.40,.20]},sop:{dbl:()=>[V3(.030,PY+.012,0),.36,-.55,.10]},cin:{tap:medir,des:1,dbl:()=>S.c?[V3(-.008,PUE.position.y,0),.20,CFI,.04]:[RGG.position.clone().add(V3(.02,.02,0)),.30,-.3,.5]}};for(const b of[CTA.T,CTA.H,CTA.K])tag(b,'cin');
for(const k of['pfr','pfm']){teclaV(k,k==='pfr'?aCero:modoP,'pue');KEYS[k].grab=KEYS.pue.grab}
Object.assign(KEYS.pfm,puertaK(PVG,PUE,new THREE.Matrix4(),()=>GA.e.m,modoP,KEYS.pue.grab)); // el selector de la puerta corre por su ranura; de arriba abajo, se mueve la puerta
tag(PB,'pue');tag(BB,'bol');tag(SOP,'sop');
{const q=new THREE.Mesh(new THREE.SphereGeometry(Math.min(.030,Math.max(.021,DED)),12,8),new THREE.MeshBasicMaterial({visible:false}));q.userData={k:'bol',pick:true,noFit:true,noFis:true};BOL.add(q)}
const HLG={pue:[PB],bol:[BB],cin:[CTA.T,CTA.H,CTA.K]};
// el encuadre es el mismo con cualquier longitud: cuenta con la puerta y la esfera en los dos extremos
for(const g of[PUE,PEN,RGG,...ALI.todo.map(o=>o.isObject3D?o:o.g)])g.userData.noFit=true;
DESK.more=()=>{const o=[];for(const l of[LMIN,LMAX]){const L=l+HP.dL,y=PY-L;for(const z of[-.013,.013])o.push(V3(-.087,y+.013,z),V3(-.087,y-.096,z),V3(.185,y+YV,z));for(const s of[-1,1])o.push(V3(0,PY-L*Math.cos(TH0)-RS,s*(L*Math.sin(TH0)+RS)))}for(const s of[-.018,.018])o.push(V3(RX+s,YRT+.004,RZ));for(const s of[-.037,.006])o.push(V3().addScaledVector(CUX,s).addScaledVector(CNZ,CDN+.054));return o};

// lo que se dibuja encima sin ser una pieza: ni da sombra ni se refleja en la mesa
const capa=(par,g,m,o)=>{const q=new THREE.Mesh(g,m);q.renderOrder=o;q.frustumCulled=false;q.raycast=()=>{};par.add(q);return q};
/* ================= el haz de la puerta ================= */
// En el laboratorio no se ve. En el recuadro se dibuja siempre; en el montaje, con el botón naranja. Cuando la esfera lo corta, no llega al otro brazo
const HAZ=new THREE.Group();HAZ.visible=false;HAZ.userData.noFit=true;PUE.add(HAZ);const HZ=(()=>{const g=new THREE.CylinderGeometry(1,1,1,10,1,true).translate(0,.5,0).rotateZ(-Math.PI/2),k=(c,o,n)=>capa(HAZ,g,new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,transparent:true,opacity:o,depthWrite:false}),n),a=k('#ff3a24',.95,10),b=k('#ff5a3c',.22,9);for(const q of[a,b])q.position.x=-.0338;return [a,b]})();
function haz(){const z=largo()*Math.sin(D.th),y=largo()*(1-Math.cos(D.th)),r=RS*RS-z*z-y*y,x=r>0?.0338-Math.sqrt(r):.0676;HZ[0].scale.set(x,.00042,.00042);HZ[1].scale.set(x,.0013,.0013)}

/* ================= la puerta de cerca, su contador y su memoria, a la izquierda ================= */
const fig=(t,el,c)=>{const g=document.createElement('figure');g.className=c||'';g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('La puerta fotoeléctrica de cerca, con la esfera entre sus brazos y el haz en rojo','r1'),OJO=V3(-.255,.170,.455),PIN=mkPin('pinL','','La puerta fotoeléctrica, su contador y los periodos que guarda, de cerca',{cls:'lect fix',draw(br){const y=PUE.position.y;if(enC()){AG.visible=false;const q=rectIn(RZ1,br);drawOrtho(q,V3(0,y,0).addScaledVector(CUX,-.0092),CNZ.clone().negate(),V3(0,1,0),.0470,{near:CDN+.006,far:.0135,bg:CLARO});AG.visible=AUGON;return}drawPers(rectIn(RZ1,br),V3(OJO.x,y+OJO.y,OJO.z),V3(-.002,y-.034,0),20.5,{antes(){AG.visible=false;HAZ.visible=true},luego(){AG.visible=HAZ.visible=AUGON}})}});
const LST=document.createElement('div');LST.className='lst';LST.setAttribute('role','status');LST.innerHTML=[1,2,3,4,5].map(i=>'<div><span><i>T</i><sub>'+i+'</sub></span><b>–</b></div>').join('');const LSB=[...LST.querySelectorAll('b')];
function lista(){if(LST._t===D.T)return;LST._t=D.T;LSB.forEach((b,i)=>{const t=i<D.T.length?D.T[i].toFixed(3).replace('.',','):'–';if(b.textContent!==t)b.textContent=t})}
const F1=fig('La puerta, de cerca',RZ1,'f1');MC.push(()=>{const c=enC();if(F1._c===c)return;F1._c=c;F1.querySelector('figcaption').innerHTML=c?'<span>Cinta métrica</span> (cm)':'<span>La puerta, de cerca</span>';invalidate()});PIN.el.append(F1,fig('Contador (s)',LED.dom(),'f2'),fig('Periodos <i>T</i> (s)',LST,'f3'));

/* ================= las fuerzas (vista añadida: en el laboratorio no se ven) ================= */
// Roja, el peso de la esfera; naranja, la tensión del hilo, m(g cos θ + l ω²)
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;SC.add(AG);RF.hide.push(AG,HAZ);
const A_W=flecha(AG,'peso'),A_T=flecha(AG,'hilo');
function augStep(){const L=largo(),s=Math.sin(D.th),c=Math.cos(D.th),p=V3(0,PY-L*c,L*s),k=.100,w=D.f===2?D.w:0;A_W.pon(p,V3(0,-k,0));A_T.pon(p,V3(0,c,-s).multiplyScalar(k*(c+L*w*w/GR)))}
function augSync(on){AG.visible=HAZ.visible=on;if(on)augStep()}

/* ================= panel ================= */
const IP='<svg width="11" height="12" viewBox="0 0 11 12" role="img" aria-label="Parar"><path d="M2.800 1.500 V10.500 M8.200 1.500 V10.500" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/></svg>',IC='<svg width="11" height="12" viewBox="0 0 11 12" role="img" aria-label="Continuar"><path d="M2 1.200 L10 6 L2 10.800 Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/></svg>';
mcSl(()=>({l:()=>'<span>Longitud</span> <i>l</i>',n:'Longitud l',a:LMIN,b:LMAX,s:.0005,f:.001,g:()=>S.l,w:setL,hl:'pue'}));
const FAC=mcActs([{go:true,h:()=>S.r?'<span>Volver a empezar</span>':'<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2 1.200 L10 6 L2 10.800 Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/></svg><span>Soltar</span>',on:soltar},{h:()=>S.pa?IC:IP,on:pausa,off:()=>!S.r},{h:()=>S.c?'<span>Guardar cinta</span>':'<span>Medir</span> <i>l</i>',on:medir}]);FAC.children[1].classList.add('ico');
limpio();
RECU.on=true; // de cerca, cuando ya se lee en el aparato, su recuadro se retira
// la pizarra: dónde se cuelga en cada ventana, sin meterse detrás del hilo ni de la varilla, y cómo se ve de cerca (fis_muro.js)
KEYS.piz={dbl:PIZA.cerca};tocaM(PIZA.g,'piz');viste(PIZA,{p:[[-.60,.66],[.62,.62,.03]],k:[1,.36],r:[.45,.36],li:()=>[[[-.006,.14,-.02],[.006,PY,.02]],[[RX-.012,0,RZ-.012],[RX+.012,YRT,RZ+.012]],[[-.06,PY-.05,-.05],[RX+.05,YRT,.05]],[[-.12,0,-.12],[.22,.26,.12]]]});
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,GA,TEC,PVG,aCero,modoP,HP,D,GR,TH0,RS,PY,LMIN,LMAX,largo,corta,quieto,setL,soltar,pausa,para,wSync,applyState,PUE,PEN,BOL,PB,BB,SOP,SOB,PIZA,MAN,ALI,ADPS,LED,HAZ,cables,CTA,RGG,RRE,medir,enC,cPon};
LNG.mas({'Montaje en 3D: de un portaplacas sujeto a un soporte alto cuelga de un hilo una esfera de acero; la esfera oscila entre los brazos de una puerta fotoeléctrica negra, en forma de U, con un contador de cifras rojas, sujeta a la misma varilla y enchufada a su adaptador':'3D setup: from a plate holder on a tall stand a steel sphere hangs by a thread; the sphere swings between the arms of a black U-shaped light gate with a counter with red digits, clamped to the same rod and plugged into its adapter','La puerta fotoeléctrica de cerca, con la esfera entre sus brazos y el haz en rojo':'The light gate close up, with the sphere between its arms and the beam in red','La puerta fotoeléctrica, su contador y los periodos que guarda, de cerca':'The light gate, its counter and the periods it stores, close up','Longitud l':'Length l','Bajar: Longitud l':'Down: Length l','Subir: Longitud l':'Up: Length l','Péndulo simple':'Simple pendulum','haz y fuerzas':'beam and forces','Longitud':'Length','Medir':'Measure','Guardar cinta':'Put tape away','Cinta métrica':'Tape measure','Soltar':'Release','Volver a empezar':'Start again','Parar':'Pause','Continuar':'Continue','La puerta, de cerca':'The gate, close up','Contador (s)':'Counter (s)','Periodos':'Periods'});LNG.ini();USO.ini('pendulo');
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({bol:1,cin:1});
