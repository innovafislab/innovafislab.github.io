/* ================= estado y física ================= */
// La bola cae s en t = √(2s/g). El cronómetro lleva los dos desajustes del código, uno en la altura y otro en el arranque, y la dispersión de cada medida. Son las mismas cuentas de la versión anterior
const GR=9.80,SMIN=.10,SMAX=.80,LAB={c:COD.c||''},SESV=1,LENTO=.1,EBO=.30,Y0=mm(CAI.yz),gauss=s=>{let u=0,v=0;while(u===0)u=Math.random();while(v===0)v=Math.random();return s*Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
// s: distancia del deslizador (m); r: 1, suelta; l: cámara lenta
const initState=()=>({s:.50,r:0,l:0});let S=initState();
// f: 0, sujeta por el electroimán; 1, suelta; 2, vuelve arriba. s: por dónde va la plataforma (sigue al deslizador); y: altura de la parte baja de la bola sobre el sensor; t: tiempo desde que se suelta; tf: lo que va a marcar el cronómetro; tt: lo que marca; med: ya se ha parado; nb: botes (−1, quieta en la plataforma); w: velocidad en los botes; vi: la del último golpe; km, kc: teclas de marcha y de puesta a cero, y lo que les queda pulsadas
const D={f:0,s:.50,y:.50,t:0,tf:0,tt:0,med:0,nb:0,w:0,vi:0,u:0,y0:0,vs:0,km:0,kc:0,tm:0,tc:0};
const quieto=()=>D.f===0&&D.s===S.s&&D.km===0&&D.kc===0;
function cae(h){D.t+=h;if(!D.med){if(D.t>=D.tf){D.tt=D.tf;D.med=1}else D.tt=D.t}
 if(D.nb===0){const y=D.s-.5*GR*D.t*D.t;if(y>0){D.y=y;return}const tc=Math.sqrt(2*D.s/GR);h=D.t-tc;D.vi=GR*tc;D.w=EBO*D.vi;D.y=0;D.nb=1}
 if(D.nb<0)return;const n=Math.max(1,Math.ceil(h/.0015));h/=n;for(let i=0;i<n&&D.nb>0;i++){D.w-=GR*h;D.y+=D.w*h;if(D.y<=0&&D.w<0){D.vi=-D.w;D.w*=-EBO;D.y=0;D.nb++;if(D.w<.045){D.nb=-1;D.w=0}}}}
const TVU=.62; // lo que se tarda en volver a colocar la bola (s)
function paso(dt){if(dt<=0)return true;let mv=false;D.vs=0;
 if(D.s!==S.s){const d=S.s-D.s,q=Math.sign(d)*Math.min(Math.abs(d),Math.max(.0006,Math.min(1.4*dt,Math.abs(d)*(1-Math.exp(-16*dt)))));D.s=Math.abs(d)<=.0006?S.s:D.s+q;D.vs=q/dt;mv=true}
 // las teclas del cronómetro bajan y suben
 for(const [k,q] of[['km','tm'],['kc','tc']]){if(D[q]>0)D[q]=Math.max(0,D[q]-dt);const g=D[q]>0?1:0;if(D[k]!==g){D[k]=g?Math.min(1,D[k]+dt/.045):Math.max(0,D[k]-dt/.09);mv=true}else if(g)mv=true}
 if(D.f===2){D.u=Math.min(1,D.u+dt/TVU);D.y=D.y0+(D.s-D.y0)*ease(D.u);if(D.u>=1){D.f=0;D.y=D.s}mv=true}
 // sujeta: va con la plataforma; al soltarla, espera a que esté en su sitio
 else if(D.f===0){D.y=D.s;if(S.r&&D.s===S.s){D.f=1;D.t=D.tt=D.w=D.nb=D.med=0;mv=true}}
 if(D.f===1&&!(D.med&&D.nb<0)){cae(dt*(S.l?LENTO:1));mv=true}
 wSync();return mv}
/* ================= todo en su sitio ================= */
function wSync(){const y=Y0+D.s;if(PUP._y!==y){PUP._y=y;PUP.position.y=y;coax()}
 BOL.position.set(mm(CAI.xe),Y0+D.y+RBO,0);for(const [q,k] of[[CRN.T.mar,D.km],[CRN.T.cer,D.kc]])q.g.position.copy(q.p).addScaledVector(q.n,-.0016*k);
 TMP.set((Math.floor(D.tt*1e4)/1e4).toFixed(4));if(AUGON)augStep()}
const sig=()=>{mcSync();wSync();invalidate()};
// la bola vuelve al electroimán y el cronómetro, a cero
function sube(){if(D.f===1){D.f=2;D.u=0;D.y0=D.y}if(S.r)D.tc=.12;S.r=0;D.tt=D.med=D.w=0}
function setS(v){v=cl(v,SMIN,SMAX);if(v===S.s)return;if(S.r||D.f===1)sube();S.s=v;sig()}
function soltar(){if(S.r)sube();else{S.r=1;D.tt=0;D.tm=.12;D.tf=Math.sqrt(2*Math.max(.001,S.s+HP.ds)/GR)+HP.t0+gauss(.0002);USO.ev('soltar')}sig()}
function lenta(){S.l=S.l?0:1;USO.ev('lenta');sig()}
function applyState(){Object.assign(D,{f:0,s:S.s,y:S.s,t:0,tf:0,tt:0,med:0,nb:0,w:0,u:0,km:0,kc:0,tm:0,tc:0});S.r=0;PUP._y=null;wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;S={s:f('s',SMIN,SMAX,.50),r:0,l:Math.round(f('l',0,1,0))}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.24,.23],T:[-.26,.25],P:[-.24,.19]};
// el cronómetro, a la izquierda del aparato
CRG.position.set(-.280,0,.045);CRG.rotation.y=.16;CRG.updateMatrixWorld(true);hilos();alim();
function layout(){box.classList.toggle('alto',TALL);wSync()}
const KEYS={pup:{grab(h){const n=V3(Math.sin(az),0,Math.cos(az)),p=planePt(n,h.point);if(!p)return null;const y0=p.y,l0=S.s;return {move(){const q=planePt(n,h.point);if(q)setS(l0+q.y-y0)}}},dbl:()=>[PUP.localToWorld(V3(-.018,.012,.004)),.34,-.22,.16]},bol:{tap:soltar,dbl:()=>[BOL.getWorldPosition(V3()),.26,-.25,.30]},mar:{tap(){if(!S.r)soltar()},dbl:false},cer:{tap(){if(S.r)soltar()},dbl:false},cro:{dbl:()=>[CRG.localToWorld(V3(0,.052,.030)),.44,CRG.rotation.y-.10,.42]},sen:{dbl:()=>[MO.localToWorld(V3(-.030,.046,0)),.32,-.30,.42]},reg:{dbl:()=>[MO.localToWorld(V3(0,Y0+D.s-.030,.016)),.34,-.02,.05]}};
tag(PB,'pup');tag(AB,'pup');tag(BB,'bol');tag(CRN.B,'cro');tag(CRN.T.mar.B,'mar');tag(CRN.T.cer.B,'cer');CRN.D.userData.k='cro';tag(SEN,'sen');tag(BAS,'reg');
const HLG={pup:[PB,AB]};
// el encuadre es el mismo con cualquier distancia: lo decide la columna, que no se mueve
for(const g of[PUP,BOL,LIM.B.g,LAL.B.g])g.userData.noFit=true;
DESK.more=()=>[SMIN,SMAX].flatMap(s=>[[-.076,.024],[.046,.030],[-.050,-.024]].map(([x,z])=>MO.localToWorld(V3(x,Y0+s+.050,z))));

/* ================= la regla, junto al borde de la plataforma, y el contador, a la izquierda ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),FCL=new THREE.Color('#e9ebea'),fig=(t,el,c)=>{const g=document.createElement('figure');g.className=c||'';g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
// de frente, a la altura del borde de abajo de la plataforma, que es la de la parte baja de la bola. La abrazadera no se dibuja: taparía las cifras
const RZ1=rz('La regla, junto al borde de abajo de la plataforma del electroimán','r1'),PIN=mkPin('pinL','','La regla, de cerca, y el contador',{cls:'lect fix',draw(br){const a=AG.visible;AG.visible=ABZ.visible=false;const c=MO.localToWorld(V3(0,Y0+D.s-.0045,mm(CAI.zr)));drawOrtho(rectIn(RZ1,br,2),c,FZ,UPY,.0352,{near:.0105,far:.030,bg:FCL,e:['y',MO.localToWorld(V3(0,Y0,0))]});ABZ.visible=true;AG.visible=a}});
PIN.el.append(fig('Regla (cm)',RZ1,'f1'),fig('Contador (s)',TMP.dom(),'f2'));

/* ================= la bola y sus fuerzas (vista añadida: en el laboratorio no se ven) ================= */
// La bola sujeta queda dentro de la plataforma: aquí se ve a través de ella. Negro, su peso; naranja, la fuerza del electroimán, que desaparece al soltarla; azul, su velocidad, que crece al caer
const capa=(par,g,m,o)=>{const q=new THREE.Mesh(g,m);q.renderOrder=o;q.frustumCulled=false;q.raycast=()=>{};par.add(q);return q},AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;MO.add(AG);RF.hide.push(AG);
const mkA=(()=>{const sh=new THREE.CylinderGeometry(1,1,1,14,1).translate(0,.5,0),hd=new THREE.ConeGeometry(1,1,18,1).translate(0,.5,0),m=c=>new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,depthTest:false,transparent:true}),bl=m('#ffffff');return c=>{const mt=m(c),g=new THREE.Group(),a=capa(g,sh,mt,12),b=capa(g,hd,mt,12),e=capa(g,sh,bl,11),f=capa(g,hd,bl,11);AG.add(g);return {g,a,b,e,f}}})();
const setArr=(o,p,d,q,hm)=>{const l=d.length();o.g.visible=l>.004;if(!o.g.visible)return;const h=Math.min(hm,l*.6);o.g.position.copy(p);o.g.quaternion.setFromUnitVectors(V3(0,1,0),d.clone().divideScalar(l));o.a.scale.set(q,l-h,q);o.b.position.y=l-h;o.b.scale.set(q*3,h,q*3);const w=.0008;o.e.scale.set(q+w,l-h,q+w);o.f.position.y=l-h-w;o.f.scale.set(q*3+w*1.6,h+w*3.4,q*3+w*1.6)};
const A_P=mkA('#1c2733'),A_M=mkA('#f0781c'),A_V=mkA('#2a66b8'),FAN=capa(AG,new THREE.SphereGeometry(RBO,40,26),new THREE.MeshStandardMaterial({color:lin('#cfd2d5'),roughness:.25,metalness:.85,transparent:true,opacity:.86,depthTest:false}),10);
function augStep(){const p=BOL.position,k=.062,su=D.f===0,q=.0019;setArr(A_P,p,V3(0,-k,0),q,.016);setArr(A_M,p,V3(0,su?k:0,0),q,.016);
 const v=D.f===1?(D.nb===0?GR*Math.sqrt(2*Math.max(0,D.s-D.y)/GR):-D.w):0;setArr(A_V,V3(p.x-.020,p.y,p.z),V3(0,-v*.036,0),q,.016);FAN.position.copy(p);FAN.visible=D.y>D.s-.045}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
mcSl(()=>({l:()=>'<span>Distancia</span> <i>s</i>',n:'Distancia s',a:SMIN,b:SMAX,s:.0005,f:.001,g:()=>S.s,w:setS,hl:'pup'}));
const FAC=mcActs([{go:true,h:()=>S.r?'<span>Volver a colocar</span>':'<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2 1.200 L10 6 L2 10.800 Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/></svg><span>Soltar</span>',on:soltar},{h:()=>'<span>Cámara lenta</span> ×0,1',on:lenta,act:()=>S.l}]);FAC.children[1].classList.add('len');
limpio();
const API={MF,MQ,lin,HP,D,CAI,GR,SMIN,SMAX,MO,BAS,SEN,PUP,PB,ABZ,AB,BOL,BB,CRG,CRN,LRO,LNE,LAL,LIM,setS,soltar,lenta,sube,wSync,applyState,quieto,cae,coax,hilos,alim,rutaI,HIL,CIL,ALX,CLS,BOR,CRC_,AG,A_P,A_M,A_V,TMP,PIN,larg};
LNG.mas({'Montaje en 3D: una columna vertical de aluminio con una regla de un metro, de pie sobre una base negra de chapa. Por ella corre una plataforma azul con un electroimán, que sujeta por debajo una bola de acero; abajo, otra plataforma igual, con la tapa verde, detecta la llegada de la bola. A la izquierda, un cronómetro digital de mesa con cifras rojas, unido por cables a las dos plataformas':'3D setup: a vertical aluminium column with a one-metre ruler stands on a black sheet-metal base. Along it slides a blue platform with an electromagnet, which holds a steel ball from below; at the bottom, a similar platform with a green lid detects the arrival of the ball. On the left, a digital bench timer with red digits, joined by cables to the two platforms','Distancia s':'Distance s','Bajar: Distancia s':'Down: Distance s','Subir: Distancia s':'Up: Distance s','La regla, de cerca, y el contador':'The ruler, close up, and the timer','La regla, junto al borde de abajo de la plataforma del electroimán':'The ruler, at the lower edge of the electromagnet’s platform','Caída libre':'Free fall','bola y fuerzas':'ball and forces','Distancia':'Distance','Soltar':'Release','Volver a colocar':'Reset','Cámara lenta':'Slow motion','Regla (cm)':'Ruler (cm)','Contador (s)':'Counter (s)'});LNG.ini();USO.ini('caida-libre');
