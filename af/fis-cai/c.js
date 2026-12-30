/* ================= estado y física ================= */
// La bola cae s en t = √(2s/g). El cronómetro lleva los dos desajustes del código, uno en la altura y otro en el arranque, y la dispersión de cada medida. Son las mismas cuentas de la versión anterior
const GR=9.80,SMIN=.10,SMAX=.80,LAB={c:COD.c||''},SESV=1,LENTO=.1,Y0=mm(CAI.yz),gauss=s=>{let u=0,v=0;while(u===0)u=Math.random();while(v===0)v=Math.random();return s*Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
// s: distancia del deslizador (m); r: 1, suelta; l: cámara lenta
const initState=()=>({s:.50,r:0,l:0});let S=initState();
// f: 0, sujeta por el electroimán; 1, suelta; 2, vuelve arriba. s: por dónde va la plataforma (sigue al deslizador); y: altura de la parte baja de la bola sobre el sensor; t: tiempo desde que se suelta; tf: lo que va a marcar el cronómetro; tt: lo que marca; med: ya se ha parado; nb: −1, ya ha dado en la plataforma, donde se queda; vi: con qué velocidad; mm: los últimos tiempos, que guarda el cronómetro; mi: cuál de ellos enseña (−1, ninguno); fu: el piloto de la función
const D={f:0,s:.50,y:.50,t:0,tf:0,tt:0,med:0,nb:0,vi:0,u:0,y0:0,vs:0,mm:[],mi:-1,fu:0};
const quieto=()=>D.f===0&&D.s===S.s;
function cae(h){D.t+=h;if(!D.med){if(D.t>=D.tf){D.tt=D.tf;D.med=1;D.mm=[...D.mm.slice(-9),D.tf]}else D.tt=D.t}
 // la tapa de la plataforma cede y la amortigua: la bola no rebota
 if(D.nb===0){D.y=Math.max(0,D.s-.5*GR*D.t*D.t);if(D.y<=0){D.vi=Math.sqrt(2*GR*D.s);D.nb=-1}}}
const TVU=.62; // lo que se tarda en volver a colocar la bola (s)
function paso(dt){if(dt<=0)return true;let mv=false;D.vs=0;
 if(D.s!==S.s){const d=S.s-D.s,q=Math.sign(d)*Math.min(Math.abs(d),Math.max(.0006,Math.min(1.4*dt,Math.abs(d)*(1-Math.exp(-16*dt)))));D.s=Math.abs(d)<=.0006?S.s:D.s+q;D.vs=q/dt;mv=true}
 if(TEC.paso(dt))mv=true;
 if(D.f===2){D.u=Math.min(1,D.u+dt/TVU);D.y=D.y0+(D.s-D.y0)*ease(D.u);if(D.u>=1){D.f=0;D.y=D.s}mv=true}
 // sujeta: va con la plataforma; al soltarla, espera a que esté en su sitio
 else if(D.f===0){D.y=D.s;if(S.r&&D.s===S.s){D.f=1;D.t=D.tt=D.nb=D.med=0;mv=true}}
 if(D.f===1&&!(D.med&&D.nb<0)){cae(dt*(S.l?LENTO:1));mv=true}
 wSync();return mv}
/* ================= todo en su sitio ================= */
function wSync(){const y=Y0+D.s;if(PUP._y!==y){PUP._y=y;PUP.position.y=y;coax()}
 BOL.position.set(mm(CAI.xe),Y0+D.y+RBO,0);CRN.PIL.pon(D.fu);
 TMP.set((Math.floor((D.mi<0?D.tt:D.mm[D.mi])*1e4)/1e4).toFixed(4));if(AUGON)augStep()}
const sig=()=>{mcSync();wSync();invalidate()};
// la bola vuelve al electroimán y el cronómetro, a cero
function sube(){if(D.f===1){D.f=2;D.u=0;D.y0=D.y}if(S.r)TEC.toca(CRN.T.cer);S.r=0;D.tt=D.med=0;D.mi=-1}
function setS(v){v=cl(v,SMIN,SMAX);if(v===S.s)return;if(S.r||D.f===1)sube();S.s=v;sig()}
function soltar(){if(S.r)sube();else{S.r=1;D.tt=0;D.mi=-1;D.fu=0;TEC.toca(CRN.T.mar);D.tf=Math.sqrt(2*Math.max(.001,S.s+HP.ds)/GR)+HP.t0+gauss(.0002);USO.ev('soltar')}sig()}
function lenta(){S.l=S.l?0:1;USO.ev('lenta');sig()}
// las demás teclas del cronómetro: «Paro» para la cuenta; «Cero» la borra; las dos azules enseñan los últimos tiempos, que guarda en su memoria, y las negras cambian la función, que vuelve sola a la de esta práctica al soltar la bola
function paro(){TEC.toca(CRN.T.par);if(D.f===1&&!D.med){D.med=1;D.tf=D.tt=D.t}sig()}
function cero(){if(S.r)sube();else{TEC.toca(CRN.T.cer);D.tt=0;D.mi=-1}sig()}
function memo(d){TEC.toca(d<0?CRN.T.mea:CRN.T.meb);const n=D.mm.length;if(n&&(D.f!==1||D.med))D.mi=D.mi<0?n-1:cl(D.mi+d,0,n-1);sig()}
function func(d){TEC.toca(d<0?CRN.T.fua:CRN.T.fub);D.fu=(D.fu+d+4)%4;sig()}
function applyState(){Object.assign(D,{f:0,s:S.s,y:S.s,t:0,tf:0,tt:0,med:0,nb:0,u:0,mi:-1,fu:0});S.r=0;PUP._y=null;wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;S={s:f('s',SMIN,SMAX,.50),r:0,l:Math.round(f('l',0,1,0))}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.24,.23],T:[-.26,.25],P:[-.24,.19]};
// el cronómetro, a la izquierda del aparato
CRG.position.set(-.280,0,.045);CRG.rotation.y=.16;CRG.updateMatrixWorld(true);hilos();alim();
function layout(){box.classList.toggle('alto',TALL);wSync()}
const KEYS={pup:{mar:1,grab:porGesto({v(h){const n=V3(Math.sin(az),0,Math.cos(az)),p=planePt(n,h.point);if(!p)return null;const y0=p.y,l0=S.s;return {move(){const q=planePt(n,h.point);if(q)setS(l0+q.y-y0)}}}}),dbl:()=>[PUP.localToWorld(V3(-.018,.012,.004)),.34,-.22,.16]},bol:{tap:soltar,des:1,dbl:()=>[BOL.getWorldPosition(V3()),.26,-.25,.30]},cro:{dbl:()=>[CRG.localToWorld(V3(0,.052,.030)),.44,CRG.rotation.y-.10,.42]},sen:{dbl:()=>[MO.localToWorld(V3(-.030,.046,0)),.32,-.30,.42]},reg:{dbl:()=>[MO.localToWorld(V3(0,Y0+D.s-.030,.016)),.34,-.02,.05]}};
tag(PB,'pup');tag(BB,'bol');tag(CRN.B,'cro');for(const [k,f] of[['mar',()=>{if(!S.r)soltar();else TEC.toca(CRN.T.mar)}],['par',paro],['cer',cero],['mea',()=>memo(-1)],['meb',()=>memo(1)],['fua',()=>func(-1)],['fub',()=>func(1)]]){tag(CRN.T[k].B,k);teclaV(k,f,'cro')}CRN.D.userData.k='cro';tag(SEN,'sen');tag(BAS,'reg');tag(HOJ.B,'hoj');
// la hoja, a la derecha, en A3, porque esta mesa se ve de lejos; si la ventana es tan estrecha que ahí no cabe, más pequeña y más atrás
cabeH(HOJ,t=>{const L=[],f=(z,k,a,b)=>{for(let x=a;x>b;x-=.015)L.push([x,z,-.32,k])};f(-.05,1.41,.52,.36);for(const k of[1.41,1.2,1])f(-.13,k,.52,.24);for(const k of[1,.8])f(-.45,k,.42,-.12);return L},{gr:MO,ev:[[-.104,0,-.095,.146,.065,.095],[-.03,0,-.03,.03,1.14,.03]]});
KEYS.hoj={dbl:()=>HOJ.vista()};
const HLG={pup:[PB]};
// el encuadre es el mismo con cualquier distancia: lo decide la columna, que no se mueve
for(const g of[PUP,BOL,LIM.B.g,LAL.B.g])g.userData.noFit=true;
DESK.more=()=>[SMIN,SMAX].flatMap(s=>[[-.076,.024],[.046,.030],[-.050,-.024]].map(([x,z])=>MO.localToWorld(V3(x,Y0+s+.050,z))));

/* ================= la regla, junto al borde de la plataforma, y el contador, a la izquierda ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),FCL=new THREE.Color('#e9ebea'),fig=(t,el,c)=>{const g=document.createElement('figure');g.className=c||'';g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
// de frente, a la altura del borde de abajo de la plataforma, que es la de la parte baja de la bola.  La plataforma, translúcida (velo), para que se lea entera la cifra de la raya en la que está. La raya roja dice en qué borde se lee: la plataforma tiene una muesca, y su otro borde queda más arriba
const MVE=[...new Set(PB.casters.flatMap(q=>q.material))],velo=v=>{for(const m of MVE){m.transparent=v;m.opacity=v?.42:1}};
const RAY=rayaR(MO,1),SXR=.0352,RZ1=rz('La regla, con una raya roja en el borde de abajo de la plataforma del electroimán, que es donde se lee','r1'),PIN=mkPin('pinL','','La regla, de cerca, y el cronómetro',{cls:'lect fix',draw(br){const a=AG.visible,r=rectIn(RZ1,br,2),z=mm(CAI.zr);AG.visible=false;velo(true);RAY.pon(0,0,Y0+D.s,z+.0095,.060,2.2*RAY.px(r,SXR));RAY.g.visible=true;drawOrtho(r,MO.localToWorld(V3(0,Y0+D.s-.0045,z)),FZ,UPY,SXR,{rep:2,near:.0105,far:.030,bg:FCL,e:['y',MO.localToWorld(V3(0,Y0,0))]});RAY.g.visible=false;velo(false);AG.visible=a}});
PIN.el.append(fig('Regla: <i>s</i> (cm)',RZ1,'f1'),fig('Cronómetro (s)',TMP.dom(),'f2'));

/* ================= la bola y sus fuerzas (vista añadida: en el laboratorio no se ven) ================= */
// La bola sujeta queda dentro de la plataforma: aquí se ve a través de ella. Negro, su peso; naranja, la fuerza del electroimán, que desaparece al soltarla; azul, su velocidad, que crece al caer
const capa=(par,g,m,o)=>{const q=new THREE.Mesh(g,m);q.renderOrder=o;q.frustumCulled=false;q.raycast=()=>{};par.add(q);return q},AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;MO.add(AG);RF.hide.push(AG);
const A_P=flecha(AG,'peso'),A_M=flecha(AG,'hilo'),A_V=flecha(AG,'vel'),FAN=capa(AG,new THREE.SphereGeometry(RBO,40,26),new THREE.MeshStandardMaterial({color:lin('#cfd2d5'),roughness:.25,metalness:.85,transparent:true,opacity:.86,depthTest:false}),10);
function augStep(){const p=BOL.position,k=.062,su=D.f===0,q=.0019;A_P.pon(p,V3(0,-k,0),q);A_M.pon(p,V3(0,su?k:0,0),q);
 const v=D.f===1&&D.nb===0?GR*Math.sqrt(2*Math.max(0,D.s-D.y)/GR):0;A_V.pon(V3(p.x-.020,p.y,p.z),V3(0,-v*.036,0),q);FAN.position.copy(p);FAN.visible=D.y>D.s-.045}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
mcSl(()=>({l:()=>'<span>Distancia</span> <i>s</i>',n:'Distancia s',a:SMIN,b:SMAX,s:.0005,f:.001,g:()=>S.s,w:setS,hl:'pup'}));
const FAC=mcActs([{go:true,h:()=>S.r?'<span>Volver a colocar</span>':'<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2 1.200 L10 6 L2 10.800 Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/></svg><span>Soltar</span>',on:soltar},{h:()=>'<span>Cámara lenta</span> ×0,1',on:lenta,act:()=>S.l}]);FAC.children[1].classList.add('len');
limpio();
RECU.on=true; // de cerca, cuando ya se lee en el aparato, su recuadro se retira; el de la regla no (rep: 2), porque solo él lleva la raya roja que dice dónde se lee
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,HOJ,MF,MQ,lin,HP,D,CAI,GR,SMIN,SMAX,MO,BAS,SEN,PUP,PB,BOL,BB,CRG,CRN,LRO,LNE,LAL,LIM,setS,soltar,paro,cero,memo,func,TEC,lenta,sube,wSync,applyState,quieto,cae,coax,hilos,alim,rutaI,HIL,CIL,ALX,CLS,BOR,CRC_,AG,A_P,A_M,A_V,TMP,PIN,larg};
LNG.mas({'Montaje en 3D: una columna vertical de aluminio con una regla de un metro, de pie sobre una base negra de chapa. Por ella corre una plataforma azul con un electroimán, que sujeta por debajo una bola de acero; abajo, otra plataforma igual, con la tapa verde, detecta la llegada de la bola. A la izquierda, un cronómetro digital de mesa con cifras rojas, unido por cables a las dos plataformas':'3D setup: a vertical aluminium column with a one-metre ruler stands on a black sheet-metal base. Along it slides a blue platform with an electromagnet, which holds a steel ball from below; at the bottom, a similar platform with a green lid detects the arrival of the ball. On the left, a digital bench timer with red digits, joined by cables to the two platforms','Distancia s':'Distance s','Bajar: Distancia s':'Down: Distance s','Subir: Distancia s':'Up: Distance s','La regla, de cerca, y el cronómetro':'The ruler, close up, and the timer','La regla, con una raya roja en el borde de abajo de la plataforma del electroimán, que es donde se lee':'The ruler, with a red line at the lower edge of the electromagnet’s platform, which is where it is read','Caída libre':'Free fall','bola y fuerzas':'ball and forces','Distancia':'Distance','Soltar':'Release','Volver a colocar':'Reset','Cámara lenta':'Slow motion','Regla:':'Ruler:','Cronómetro (s)':'Timer (s)'});LNG.ini();USO.ini('caida-libre');
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({bol:1});
// la luz de la plataforma y de la bola, en menos puntos (fis_flu.js)
pocaLuz(.006,PB,BB);
