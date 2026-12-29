/* ================= estado y física: la misma que en la simulación con código ================= */
// Péndulo ideal: θ'' = −(g/ℓ) sen θ, sin rozamiento, con ℓ = L + dL. Se suelta desde la separación x, así que la amplitud cumple sen θ0 = x/L. El contador mide de una pasada por el haz a la siguiente en el mismo sentido: una oscilación completa
const GR=HP.g,LMIN=.2,LMAX=.8,XMIN=.02,XMAX=.25,LAB={c:COD.c||''},SESV=1,gauss=s=>{let u=0,v=0;while(u===0)u=Math.random();while(v===0)v=Math.random();return s*Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
// l: longitud que se lee con la cinta (m); x: separación (m); r: 0, la mano la sujeta en su punto de partida; 1, suelta; pa: parado; m: lo que se está midiendo (1, L con la cinta; 2, x con la regla; 0, nada). Al abrir, ya oscila y el contador mide
const initState=()=>({l:LMAX,x:XMIN,r:1,pa:0,m:0});let S=initState();
// las dos lecturas van de medio en medio milímetro, lo que se aprecia en la cinta; con el hilo muy corto, la separación no puede pasar de 0,95 L
const med_=v=>Math.round(v*2000)/2000,xef=()=>Math.min(S.x,Math.floor(1900*S.l+1e-6)/2000),ange=()=>Math.asin(Math.min(.97,D.x/D.l));
// l, x: por dónde van la puerta y la esfera (siguen a los deslizadores); f: 0, la mano sujeta la esfera; 1, la lleva a su sitio; 2, oscila; 3, cuelga en reposo, sin la mano, para medir L; 4, la mano la recoge de ahí y la lleva a su sitio; 5, la deja en reposo; c, k: el camino de la cinta y el de la regla, de la mesa (0) a donde miden (1); th, w: ángulo y velocidad; t: tiempo desde que se suelta; lc: última pasada; T: los cinco primeros periodos; v: lo que marca el contador (s); co: la esfera corta el haz
const D={l:LMAX,x:XMIN,f:0,th:0,w:0,u:0,a0:0,w0:0,ep:0,tm:0,h:0,t:0,lc:null,T:[],v:0,co:false,c:0,k:0};
// Los mandos de la puerta. En la cuarta posición del conmutador, la de esta práctica, mide oscilaciones completas; en las otras tres cuenta cortes o mide otros tiempos. «A cero» borra la lectura y la memoria. Al soltar otra vez, vuelve sola a la de la práctica
const GA=contador('pf',3),borra=()=>{D.T=[];D.v=0;D.lc=null};
function aCero(){TEC.toca(PVG.t);SNM.tecla();GA.cero();borra();sig()}
function modoP(i=(GA.e.m+1)%PVG.n){SNM.tecla();GA.modo(i);borra();sig()}
const largo=()=>D.l,quieto=()=>D.f===0&&D.l===S.l&&D.x===xef();
function oscila(dt){const L=S.l+HP.dL,n=Math.max(1,Math.ceil(dt/.0025-1e-9)),h=dt/n,f=a=>-GR/L*Math.sin(a);
 for(let i=0;i<n;i++){const k1=D.w,l1=f(D.th),k2=D.w+h/2*l1,l2=f(D.th+h/2*k1),k3=D.w+h/2*l2,l3=f(D.th+h/2*k2),k4=D.w+h*l3,l4=f(D.th+h*k3),b=D.th+h/6*(k1+2*k2+2*k3+k4);D.w+=h/6*(l1+2*l2+2*l3+l4);D.t+=h;
  if(!GA.bien){const c=Math.abs(S.l*Math.sin(b))<RS;if(c!==D.co){D.co=c;c?GA.corta():GA.abre()}GA.paso(h)}
  else if(D.th<0&&b>=0){const tc=D.t-h*b/(b-D.th);if(D.lc!==null){const T=Math.round((tc-D.lc+gauss(.0008))*1000)/1000;D.v=T;if(D.T.length<5)D.T=[...D.T,T]}D.lc=tc}D.th=b}}
/* ----- la cinta y la regla: van a su sitio y vuelven a la mesa. La cinta sube cuando la esfera cuelga ya sola; la regla llega cuando la mano sujeta la esfera ----- */
const cPo=m=>{const p=V3(),q=new THREE.Quaternion(),s=V3();m.decompose(p,q,s);return {p,q}},enC=()=>S.m===1&&D.c>=1&&CTA.e>=CEX-1e-6,enR=()=>S.m===2&&D.k>=1,libre=()=>!D.c&&!D.k;
function cPon(){if(D.c>=1)rme(CTA.e).decompose(RGG.position,RGG.quaternion,RGG.scale);else if(D.c<=0)RRE[+TALL].decompose(RGG.position,RGG.quaternion,RGG.scale);else{const a=cPo(RRE[+TALL]),b=cPo(rme(CTA.e)),s=ease(D.c);RGG.position.copy(ruta([a.p,a.p.clone().add(V3(0,.09,0)),b.p.clone().addScaledVector(CNZ,.07).add(V3(0,.09,0)),b.p.clone().add(V3(0,.012,0)).addScaledVector(CNZ,.008),b.p],s));RGG.quaternion.copy(a.q).slerp(b.q,ease(cl((s-.12)/.7,0,1)))}RGG.updateMatrixWorld(true)}
// la regla se levanta y gira detrás, y entra hacia el péndulo por la izquierda, sin tocar la puerta, su cable ni la otra mano; la mano que la sujeta aparece por el camino
const PMR=V3();function kPon(){const b=cPo(rre(PY-D.l*Math.cos(D.th)));if(D.k<=0)RRG[+TALL].decompose(REG.position,REG.quaternion,REG.scale);else if(D.k>=1){REG.position.copy(b.p);REG.quaternion.copy(b.q)}else{const a=cPo(RRG[+TALL]),s=ease(D.k),y=b.p.y;REG.position.copy(ruta([a.p,V3(a.p.x-.050,.06+.30*y,a.p.z+.030),V3(-.270,.05+.80*y,-.200),V3(XRG-.045,y+.010,-.030),b.p],s));REG.quaternion.copy(a.q).slerp(b.q,ease(cl((s-.04)/.50,0,1)))}REG.updateMatrixWorld(true);MAR.pon(REG.localToWorld(PMR.set(ZRG,-RGW/2000,RGT/2)),1,sst(.55,.85,D.k),0)}
function cPaso(dt){let mv=false;const q=S.m===1&&D.f===3&&!D.mn[0],u=S.m===2&&D.f===0&&GMA.cogida;
 if(D.c>=1){const v=enC();if(CTA.ext(CTA.e+cl((q?CEX:CIN.e0)-CTA.e,-dt*1.7,dt*1.3))){mv=true;cPon();if(v!==enC())mcSync()}}
 if(q?D.c<1:D.c>0&&CTA.e<=CIN.e0+1e-6){D.c=cl(D.c+(q?dt:-dt)/.95,0,1);cPon();mv=true}
 if(u?D.k<1:D.k>0){const v=enR();D.k=cl(D.k+(u?dt:-dt)/1.15,0,1);mv=true;if(v!==enR())mcSync()}return mv}
const TLL=.42; // lo que tarda la mano en llevar la esfera a su sitio (s)
// La mano llega y se va por delante, en la dirección en la que oscila la esfera: así ningún dedo la cruza. Para pararla no mete los dedos en la puerta: si la esfera está pasando por ella, la espera fuera, a la separación mínima, con los dedos abiertos (ep), y los cierra cuando llega. Al soltarla, los abre y se aparta deprisa (VMN)
// Mientras la sujeta quieta no hay nada que volver a dibujar
const DIM=V3(0,0,1),VMN=2.5,DVM=V3(),PMN=V3(),thm=()=>Math.asin(Math.min(.97,XMIN/D.l)),GMA=guion(MAN,D,()=>{const t=D.ep?Math.max(D.th,thm()):D.th;return PMN.set(0,PY-D.l*Math.cos(t),D.l*Math.sin(t))},DIM),manoP=dt=>{const a=D.mn.slice(),m=GMA.paso(D.mn[0]===2?dt*VMN:dt);if(D.ep)D.mn[2]=0;return m&&D.mn.some((v,i)=>Math.abs(v-a[i])>1e-6)};
// la mano gira con el hilo, como la esfera: con mucha amplitud la coge desde más arriba. tm: el ángulo con el que la tiene cogida, o con el que la soltó
// y cuando llega la regla se aparta hacia la derecha, alrededor de la esfera (GIM, en radianes), para que la manga no la toque
const GIM=.30;let TM_=null,KM_=0;function manoW(){const m=D.mn;if(m[0]!==2)D.tm=D.ep?Math.max(D.th,thm()):D.th;if(D.tm!==TM_||D.k!==KM_){TM_=D.tm;KM_=D.k;const c=Math.cos(TM_),s=Math.sin(TM_),g=GIM*ease(D.k),cg=Math.cos(g),sg=Math.sin(g),R=v=>{const x=v.x*cg+v.z*sg,z=v.z*cg-v.x*sg;return V3(x,v.y*c+z*s,z*c-v.y*s)};MAN.ejes(R(EJM[0]),R(EJM[1]));DVM.copy(R(DIM)).sub(DIM)}GMA.pon();if(m[0])MAN.g.position.addScaledVector(DVM,m[3])}
function paso(dt){if(dt<=0)return true;let mv=TEC.paso(dt);
 for(const [k,t] of[['l',S.l],['x',xef()]])if(D[k]!==t){const d=t-D[k];D[k]=Math.abs(d)<=.0006?t:D[k]+Math.sign(d)*Math.min(Math.abs(d),Math.max(.0006,Math.min(1.6*dt,Math.abs(d)*(1-Math.exp(-16*dt)))));mv=true}
 if(cPaso(dt))mv=true;
 if(S.pa){wSync();return mv}
 if(D.f===1){D.u=Math.min(1,D.u+dt/TLL);const u=D.u,c=1-u,b=ange();D.th=b+(D.a0-b)*c*c*(1+2*u)+D.w0*TLL*u*c*c;mv=true;if(D.th>=thm()-1e-5)D.ep=0;if(u>=1){D.f=0;D.w=0;D.ep=0}}
 else if(D.f===2){oscila(dt);mv=true}
 // para medir L, la mano deja la esfera en reposo y se aparta; después, cuando la cinta ya no está, vuelve a por ella
 else if(D.f===5){mv=true;D.u=Math.min(1,D.u+dt/.55);D.th=D.a0*(1-ease(D.u));if(S.m!==1){D.f=4;D.a0=D.th;D.u=0}else if(D.u>=1){D.f=3;D.th=0;GMA.suelta()}}
 else if(D.f===3){D.th=0;if(S.m!==1&&!D.c){D.f=4;D.a0=0;D.u=0}}
 else if(D.f===4){mv=true;GMA.coge();if(GMA.cogida)D.u=Math.min(1,D.u+dt/.55);D.th=D.a0+(ange()-D.a0)*ease(D.u);if(S.m===1){D.f=5;D.a0=D.th;D.u=0}else if(D.u>=1)D.f=0}
 if(D.f===0){D.th=ange();if(S.m===1){if(GMA.cogida&&!D.k){D.f=5;D.a0=D.th;D.u=0}mv=true}else if(S.r){mv=true;if(quieto()&&libre()&&GMA.cogida&&(D.h+=dt)>=.14){suelta();GMA.suelta()}}}
 if(manoP(dt))mv=true;
 wSync();return mv}
function suelta(){D.f=2;D.ep=0;D.th=ange();D.w=0;D.t=0;D.lc=null;D.h=0}
/* ================= todo en su sitio ================= */
const O_=V3(0,0,0),P_=V3();
function wSync(){const L=largo(),y=PY-L;HILOS.pon();if(PUE._y!==y||PUE._t!==TALL){PUE._y=y;PUE._t=TALL;PUE.position.y=y;cables(y);SOB.pon(LMAX-L);uPu.value.set(0,y,0);BOL.position.y=-L;HI.pon(O_,P_.set(0,ENG-L,0))}PEN.rotation.x=-D.th;manoW();kPon();PVG.modo(GA.e.m);LED.set(GA.bien?D.v.toFixed(3):GA.txt);lista();haz();if(AUGON)augStep()}
const sig=()=>{mcSync();wSync();invalidate()};
// deja de oscilar: la mano coge la esfera y la lleva a su punto de partida; el contador y su memoria se borran
function para(){if(D.f===2){D.w0=D.w;D.a0=D.th;D.f=1;D.u=0;D.ep=D.th<thm()?1:0;GMA.coge(true);if(D.ep)D.mn[2]=0}S.r=0;S.pa=0;borra();D.h=0}
function setL(v){v=med_(cl(v,LMIN,LMAX));if(v===S.l)return;para();S.l=v;sig()}
function setX(v){v=med_(cl(v,XMIN,Math.min(XMAX,Math.floor(1900*S.l+1e-6)/2000)));if(v===xef())return;para();if(S.m===1)S.m=0;S.x=v;sig()}
// medir: k = 1, L con la cinta, con la esfera colgada en reposo; k = 2, x con la regla, con la esfera sujeta en su punto de partida. Otra vez, lo guarda. Si oscila, antes se para
function medir(k){if(S.r)para();S.m=S.m===k?0:k;sig()}
function soltar(){if(S.r)para();else{GA.nuevo();S.m=0;S.pa=0;S.r=1;D.h=0}sig()}
function pausa(){if(!S.r)return;S.pa=S.pa?0:1;sig()}
function applyState(){D.l=S.l;D.x=xef();S.pa=0;D.f=0;D.w=D.h=D.ep=0;if(S.r)S.m=0;D.c=+(S.m===1);D.k=+(S.m===2);CTA.ext(D.c?CEX:CIN.e0);cPon();borra();GA.nuevo();D.th=ange();GMA.fuera();if(S.r)suelta();else if(S.m===1){D.f=3;D.th=0}else{GMA.coge(true);GMA.paso(1)}PUE._y=null;wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;S={l:med_(f('l',LMIN,LMAX,LMAX)),x:med_(f('x',XMIN,XMAX,XMIN)),r:Math.round(f('r',0,1,0)),pa:0,m:Math.round(f('m',0,2,0))}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.66,.35],T:[-.60,.30],P:[-.62,.30]};
function layout(){const t=TALL;coloca(t);cPon();box.classList.toggle('alto',t);PUE._y=null;wSync()}
// la puerta y la esfera suben y bajan juntas, y con ellas cambia la longitud
const sLar=h=>{const n=V3(Math.sin(az),0,Math.cos(az)),p=planePt(n,h.point);if(!p)return null;const y0=p.y,l0=S.l;return {move(){const q=planePt(n,h.point);if(q)setL(l0-(q.y-y0))}}},KEYS={pue:{grab:porGesto({v:sLar}),mar:1,dbl:()=>[V3(0,PUE.position.y-.035,0),.44,-.42,.36]},
 // la esfera se aparta arrastrándola por el plano en el que oscila; con un toque se suelta
 bol:{des:1,mar:1,tap:soltar,grab:porGesto({v:sLar,h(h){const n=V3(1,0,0),p=planePt(n,V3(0,0,0));if(!p)return null;const z0=p.z,x0=Math.abs(D.f===2?D.l*Math.sin(D.th):xef());return {move(){const q=planePt(n,V3(0,0,0));if(q)setX(x0+q.z-z0)}}}}),dbl:()=>[V3(0,PUE.position.y+.004,0),.17,-.40,.20]},
 sop:{dbl:()=>[V3(.030,PY+.012,0),.36,-.55,.10]},
 cin:{tap:()=>medir(1),des:1,dbl:()=>D.c?[V3(-.008,PUE.position.y,0),.20,CFI,.04]:[RGG.position.clone().add(V3(.02,.02,0)),.30,-.3,.5]},
 reg:{tap:()=>medir(2),des:1,dbl:()=>D.k?[V3(XRG,PY-D.l*Math.cos(D.th),D.l*Math.sin(D.th)),.24,-1.35,.12]:[REG.position.clone().add(V3(-.01,.0,.15)),.42,-.8,.7]}};
for(const b of[CTA.T,CTA.H,CTA.K])tag(b,'cin');tag(RGB,'reg');
for(const k of['pfr','pfm']){teclaV(k,k==='pfr'?aCero:modoP,'pue');KEYS[k].grab=KEYS.pue.grab}
Object.assign(KEYS.pfm,puertaK(PVG,PUE,new THREE.Matrix4(),()=>GA.e.m,modoP,KEYS.pue.grab)); // el selector de la puerta corre por su ranura; de arriba abajo, se mueve la puerta
tag(PB,'pue');tag(BB,'bol');tag(SOP,'sop');
{const q=new THREE.Mesh(new THREE.SphereGeometry(Math.min(.030,Math.max(.021,DED)),12,8),new THREE.MeshBasicMaterial({visible:false}));q.userData={k:'bol',pick:true,noFit:true,noFis:true};BOL.add(q)}
const HLG={pue:[PB],bol:[BB],cin:[CTA.T,CTA.H,CTA.K],reg:[RGB]};
// el encuadre es el mismo con cualquier longitud y cualquier amplitud: cuenta con la puerta y la esfera en los extremos
for(const g of[PUE,PEN,RGG,REG,...ALI.todo.map(o=>o.isObject3D?o:o.g)])g.userData.noFit=true;
DESK.more=()=>{const o=[];for(const l of[LMIN,LMAX]){const y=PY-l,a=Math.asin(Math.min(XMAX,.95*l)/l);for(const z of[-.013,.013])o.push(V3(-.087,y+.013,z),V3(-.087,y-.096,z),V3(.185,y+YV,z));for(const s of[-1,1])o.push(V3(0,PY-l*Math.cos(a)-RS,s*(l*Math.sin(a)+RS)))}for(const s of[-.018,.018])o.push(V3(RX+s,YRT+.004,RZ));for(const s of[-.037,.006])o.push(V3().addScaledVector(CUX,s).addScaledVector(CNZ,CDN+.054));return o};

// lo que se dibuja encima sin ser una pieza: ni da sombra ni se refleja en la mesa
const capa=(par,g,m,o)=>{const q=new THREE.Mesh(g,m);q.renderOrder=o;q.frustumCulled=false;q.raycast=()=>{};par.add(q);return q};
/* ================= el haz de la puerta ================= */
// En el laboratorio no se ve. En el recuadro se dibuja siempre; en el montaje, con el botón naranja. Cuando la esfera lo corta, no llega al otro brazo
const HAZ=new THREE.Group();HAZ.visible=false;HAZ.userData.noFit=true;PUE.add(HAZ);const HZ=(()=>{const g=new THREE.CylinderGeometry(1,1,1,10,1,true).translate(0,.5,0).rotateZ(-Math.PI/2),k=(c,o,n)=>capa(HAZ,g,new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,transparent:true,opacity:o,depthWrite:false}),n),a=k('#ff3a24',.95,10),b=k('#ff5a3c',.22,9);for(const q of[a,b])q.position.x=-.0350;return [a,b]})();
function haz(){const z=largo()*Math.sin(D.th),y=largo()*(1-Math.cos(D.th)),r=RS*RS-z*z-y*y,x=r>0?.0350-Math.sqrt(r):.0700;HZ[0].scale.set(x,.00042,.00042);HZ[1].scale.set(x,.0013,.0013)}

/* ================= la puerta de cerca y los periodos que guarda, a la izquierda ================= */
// Sin recuadro «Contador (s)»: repetía la lectura, que ya está en la lista y en la propia puerta (26 dic 2026)
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
// mientras el recuadro no tiene tamaño, drawPers no sabe cuánto abarca (0/0): sin esto, el motor lo daría por visto en el aparato y lo quitaría para siempre
{const h=RECU.pon;RECU.pon=(el,c,n,a,o)=>{if(a>0)h(el,c,n,a,o)}}
const RZ1=rz('La puerta fotoeléctrica de cerca, con el haz en rojo','r1'),OJO=V3(-.255,.170,.455),PIN=mkPin('pinL','','La puerta fotoeléctrica, de cerca, y los periodos que guarda',{cls:'lect fix',draw(br){const y=PUE.position.y;
 // midiendo, el recuadro enseña la escala de frente y, detrás, la esfera, sin la puerta ni las manos, que la taparían
 if(enC()||enR()){const q=rectIn(RZ1,br),a=MAN.g.visible,b=MAR.g.visible;AG.visible=MAN.g.visible=MAR.g.visible=false;PUE.visible=false;
  if(enC())drawOrtho(q,V3(0,y,0).addScaledVector(CUX,-.0092),CNZ.clone().negate(),V3(0,1,0),.0470,{near:CDN+.006,far:.0135,bg:CLARO});else drawOrtho(q,V3(XRG,PY-D.l*Math.cos(D.th)+.007,D.l*Math.sin(D.th)),V3(1,0,0),V3(0,1,0),.0470,{near:.012,far:.120,bg:CLARO});
  AG.visible=AUGON;MAN.g.visible=a;MAR.g.visible=b;PUE.visible=true;return}
 drawPers(rectIn(RZ1,br),V3(OJO.x,y+OJO.y,OJO.z),V3(-.002,y-.034,0),20.5,{antes(){AG.visible=false;HAZ.visible=true},luego(){AG.visible=HAZ.visible=AUGON}})}});
const LST=document.createElement('div');LST.className='lst';LST.setAttribute('role','status');LST.innerHTML=[1,2,3,4,5].map(i=>'<div><span><i>T</i><sub>'+i+'</sub></span><b>–</b></div>').join('');const LSB=[...LST.querySelectorAll('b')];
function lista(){const e=LNG.en();if(LST._t===D.T&&LST._e===e)return;LST._t=D.T;LST._e=e;LSB.forEach((b,i)=>{const t=i<D.T.length?(e?D.T[i].toFixed(3):D.T[i].toFixed(3).replace('.',',')):'–';if(b.textContent!==t)b.textContent=t})}LNG.cambio.push(()=>lista());
const F1=fig('La puerta, de cerca',RZ1);MC.push(()=>{const c=enC()?1:enR()?2:0;if(F1._c===c)return;F1._c=c;F1.querySelector('figcaption').innerHTML=['<span>La puerta, de cerca</span>','<span>Cinta métrica</span> (cm)','<span>Regla</span> (cm)'][c];invalidate()});PIN.el.append(F1,fig('Periodos <i>T</i> (s)',LST));

/* ================= vista añadida: el ángulo y las fuerzas, que en el laboratorio no se ven ================= */
// Con la esfera sujeta, la figura de la ficha: la vertical, la separación x y el ángulo θ0. Al oscilar, las fuerzas: roja, el peso de la esfera; naranja, la tensión del hilo, m(g cos θ + ℓω²)
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;SC.add(AG);RF.hide.push(AG,HAZ);
const mAG=(c,o=1)=>new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,depthTest:false,transparent:true,opacity:o}),G_FC=new THREE.CylinderGeometry(1,1,1,14,1).translate(0,.5,0),A_W=flecha(AG,'peso'),A_T=flecha(AG,'hilo'); // flecha: fis_real.js
// la vertical, el arco del ángulo, la separación (una flecha con dos puntas) y sus letras
const GEOM=(()=>{const g=new THREE.Group(),m=mAG('#1c2733'),RA=.150,v=[mAG('#1c2733',.75)].map(t=>capa(g,G_FC,t,12))[0],X=[0,1].map(()=>{const f=flecha(g,'#1c2733');f.children[0].material.uniforms.y0.value=1;return f});AG.add(g);
 const N=28,K=6,P=new Float32Array((N+1)*K*3),I=[];for(let i=0;i<N;i++)for(let j=0;j<K;j++){const a=i*K+j,b=i*K+(j+1)%K,c=a+K,d=b+K;I.push(a,c,b,b,c,d)}const ga=new THREE.BufferGeometry();ga.setAttribute('position',new THREE.BufferAttribute(P,3));ga.setIndex(I);const ar=capa(g,ga,m,12);
 const letra=(t,sub)=>{const k=canvasTex(256,256,()=>{}),f=()=>{const x=k.image.getContext('2d');x.clearRect(0,0,256,256);x.textBaseline='alphabetic';x.lineJoin='round';x.strokeStyle='rgba(255,255,255,.95)';x.fillStyle='#1c2733';const L=[[t,'italic 400 176px "KaTeX_Math",Georgia,serif',sub?40:128-44,178,24]];if(sub)L.push([sub,'400 104px "KaTeX_Main",Georgia,serif',134,204,20]);for(const [s,o,a,b,w] of L){x.font=o;x.lineWidth=w;x.strokeText(s,a,b)}for(const [s,o,a,b] of L){x.font=o;x.fillText(s,a,b)}k.needsUpdate=true};f();FONTS.push(f);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:k,transparent:true,depthTest:false,depthWrite:false,toneMapped:false}));s.renderOrder=13;s.raycast=()=>{};g.add(s);return s},lx=letra('x'),lt=letra('θ','0');
 return {g,pon(L,th){const x=L*Math.sin(th),y=PY-L*Math.cos(th),r=.0011;v.position.set(0,PY-L-.045,0);v.scale.set(.0007,L+.045,.0007);
  // la flecha va de la vertical al centro de la esfera, a su altura
  const c=V3(0,y,x/2);X[0].pon(c,V3(0,0,x/2),r,12);X[1].pon(c,V3(0,0,-x/2),r,12);
  ar.visible=th>.05;if(ar.visible){for(let i=0;i<=N;i++){const a=th*i/N,s=Math.sin(a),q=Math.cos(a);for(let j=0;j<K;j++){const b=j/K*2*Math.PI,o=3*(i*K+j),R=RA+.0010*Math.cos(b);P[o]=.0010*Math.sin(b);P[o+1]=PY-R*q;P[o+2]=R*s}}ga.attributes.position.needsUpdate=true}
  const e=cl(dist/2.4,.35,1.25);lx.scale.set(.062*e,.062*e,1);lx.position.set(0,y+.030*e,x/2);lt.scale.set(.066*e,.066*e,1);lt.position.set(0,PY-RA*.94,-.040*e)}}})();
function augStep(){const L=largo(),s=Math.sin(D.th),c=Math.cos(D.th),p=V3(0,PY-L*c,L*s),k=.100,os=D.f===2||D.f===3;GEOM.g.visible=!os;A_W.visible=A_T.visible=false;if(os){A_W.pon(p,V3(0,-k,0));A_T.pon(p,V3(0,c,-s).multiplyScalar(k*(c+(S.l+HP.dL)*D.w*D.w/GR)))}else GEOM.pon(L,D.th)}
function augSync(on){AG.visible=HAZ.visible=on;if(on)augStep()}

/* ================= panel ================= */
$('header h1').innerHTML='Péndulo simple<span class="lgt">: periodo y amplitud</span>'; // en el móvil, el título corto
const IS_='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2 1.200 L10 6 L2 10.800 Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/></svg>',IP_='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2.700 1.500 V10.500 M8.300 1.500 V10.500" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg>';
mcSl(()=>({l:()=>'<span>Longitud</span> <i>L</i>',n:'Longitud L',a:LMIN,b:LMAX,s:.0005,f:.001,g:()=>S.l,w:setL,hl:'pue'}));
mcSl(()=>({l:()=>'<span>Separación</span> <i>x</i>',n:'Separación x',a:XMIN,b:XMAX,s:.0005,f:.001,g:xef,w:setX,hl:'bol'}));
mcActs([{go:true,h:()=>S.r?'<span>Volver a empezar</span>':IS_+'<span>Soltar</span>',on:soltar},{h:()=>S.pa?IS_.replace('aria-hidden="true"','role="img" aria-label="Continuar"'):IP_.replace('aria-hidden="true"','role="img" aria-label="Parar"'),on:pausa,off:()=>!S.r}]).children[1].classList.add('ico');
mcActs([{h:()=>S.m===1?'<span>Guardar cinta</span>':'<span>Medir</span> <i>L</i>',on:()=>medir(1)},{h:()=>S.m===2?'<span>Guardar regla</span>':'<span>Medir</span> <i>x</i>',on:()=>medir(2)}]).classList.add('mide');
limpio();RECU.on=true; // de cerca, cuando ya se lee en el aparato, su recuadro se retira
const API={CTA,RGG,REG,RRG,RRE,MAR,medir,enC,enR,cPon,kPon,GA,TEC,PVG,MAN,GMA,aCero,modoP,HP,D,S:()=>S,GR,RS,PY,LMIN,LMAX,XMIN,XMAX,largo,xef,ange,quieto,setL,setX,soltar,pausa,para,wSync,applyState,PUE,PEN,BOL,PB,BB,SOP,SOB,ALI,ADPS,LED,HAZ,GEOM,cables};
LNG.mas({'Péndulo simple: periodo y amplitud':'Simple pendulum: period and amplitude','Péndulo simple':'Simple pendulum',': periodo y amplitud':': period and amplitude','ángulo y fuerzas':'angle and forces','Longitud':'Length','Separación':'Displacement','Medir':'Measure','Guardar cinta':'Put tape away','Guardar regla':'Put ruler away','Cinta métrica':'Tape measure','Regla':'Ruler','Parar':'Pause','Continuar':'Continue','Longitud L':'Length L','Separación x':'Displacement x','Soltar':'Release','Volver a empezar':'Start again','La puerta, de cerca':'The gate, close up','Periodos':'Periods','La puerta fotoeléctrica de cerca, con el haz en rojo':'The light gate close up, with its beam in red','La puerta fotoeléctrica, de cerca, y los periodos que guarda':'The light gate, close up, and the periods it stores','Montaje en 3D: de un portaplacas sujeto a un soporte alto cuelga de un hilo una esfera de acero, separada de su posición de reposo; al soltarla oscila entre los brazos de una puerta fotoeléctrica negra, en forma de U, con un contador de cifras rojas, sujeta a la misma varilla y enchufada a su adaptador. En la mesa hay una cinta métrica y una regla':'3D setup: a steel sphere hangs by a thread from a plate holder fixed to a tall stand, displaced from its rest position; when released it swings between the arms of a black U-shaped light gate, with a counter with red digits, fixed to the same rod and plugged into its adapter. On the table there are a tape measure and a ruler'});LNG.ini();
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({bol:1,cin:1,reg:1});
//@@FILE dib.js
//@@FILE ayu.js
API.AYU=AYU;
