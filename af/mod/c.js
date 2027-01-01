/* ================= estado y física ================= */
// LAF: los valores de Física Aplicada a la Ingeniería, que hace la práctica con este mismo montaje (af/fai-cue/a.js). Aquí no hay
const LFA=typeof LAF==='object'?LAF:null,G=LFA?LFA.g:9.8,MAS=.0200,FMN=1,FMX=120,RXM=Math.round((XV2-X00)*1000); // masa que cuelga (kg), recorrido de la frecuencia (Hz) y lo más que se acerca a la polea el cero de la cinta (mm)
// Lo que cambia de un montaje a otro y se conserva durante la sesión: densidad lineal de la cuerda (kg/m), rozamiento de la polea y anchura de las resonancias (Hz)
function newLab(){return LFA?LFA.lab:{mu:.70e-3*(1+(rnd()-.5)*.10),p:1-rnd()*.006,w:.34+rnd()*.05}}
let LAB=newLab();const SESV=5;
// Al abrir, la cuerda, de unos 64 cm, vibra en su modo fundamental (encargo del 31 dic 2026), cerca de su máximo, y las teclas cambian las décimas. x: sitio del vibrador (m); f: frecuencia (Hz); a: amplitud (%); dg: cifra que cambian los botones, desde la derecha, o −1; du: la última que se eligió; on: interruptor; wv: forma de la señal; rx: sitio del cero de la cinta métrica (mm)
const initState=()=>{const x=LFA&&LFA.x||-.340,L=XP-x,c=Math.sqrt(MAS*G*LAB.p/LAB.mu);return {x,f:Math.round((c/(2*L)+.2)*10)/10,a:85,dg:0,du:0,on:1,wv:0,rx:0,W:0}};
let S=initState();const N0=CU.n,D={A:new Float32Array(N0+1),C:new Float32Array(N0+1),Y:new Float32Array(N0+1),Z:new Float32Array(N0+1),t:0,ph:0,x:S.x,mx:0,qt:0,en:0,qx:0,qz:0,wx:0,wz:0,u:0,m0:-1,sz:0,sm:1};
const cel=()=>Math.sqrt(MAS*G*LAB.p/LAB.mu),arm=n=>n*cel()/(2*(XP-S.x));
// Las cuatro formas de la señal, todas con la misma altura, como suma de senos: [orden, amplitud, fase]
const ONDA=[[[1,1,0]],[1,3,5,7].map((m,i)=>[m,8/(Math.PI*m)**2,i%2*Math.PI]),[1,2,3,4,5,6,7,8].map(m=>[m,2/(Math.PI*m),(m+1)%2*Math.PI]),[1,3,5,7,9].map(m=>[m,4/(Math.PI*m),0])],ONDN=['senoidal','triangular','diente de sierra','cuadrada'];
// El vástago sigue la señal, menos cuanto más deprisa va. Cada seno pone a la cuerda en régimen estacionario, con un extremo en el vástago y el otro fijo en la polea: y = Im{ X e^(imwt) sen(Ku)/sen(KL) }, con u la distancia a la polea y K = k(1 − id), que tiene en cuenta el rozamiento
const SAT=v=>.032*Math.tanh(v/.032);
function modos(){const L=XP-S.x;return ONDA[S.wv].map(([m,q,fa])=>{const f=m*S.f,k=2*Math.PI*f/cel(),d=LAB.w/(2*f),b=k*d,X=q*S.a/100*.00135/Math.hypot(1,f/95),sr=Math.sin(k*L)*Math.cosh(b*L),si=-Math.cos(k*L)*Math.sinh(b*L),n2=sr*sr+si*si,re=new Float32Array(N0+1),im=new Float32Array(N0+1);
 for(let i=0;i<=N0;i++){const u=L*(1-i/N0),a=Math.sin(k*u)*Math.cosh(b*u),c=-Math.cos(k*u)*Math.sinh(b*u);re[i]=X*(a*sr+c*si)/n2;im[i]=X*(c*sr-a*si)/n2}return {m,X,fa:fa-Math.atan(f/95),re,im,g:X/Math.sqrt(n2)}})}
// fase w·t: lo que sube el vástago y la forma de la cuerda
const vast=(M,t)=>{let y=0;for(const q of M)y+=q.X*Math.sin(q.m*t+q.fa);return y},forma=(M,t,o)=>{o.fill(0);for(const q of M){const s=Math.sin(q.m*t+q.fa),c=Math.cos(q.m*t+q.fa);for(let i=0;i<=N0;i++)o[i]+=q.re[i]*s+q.im[i]*c}for(let i=0;i<=N0;i++)o[i]=SAT(o[i]);return o};
// MO: los senos de ahora; AT y CT: entre qué alturas se mueve cada punto (la mitad de lo que recorre y su centro); SG: en qué sentido va cada huso; MT: lo que se abre la cuerda; NH: husos
let MO=[],AT=new Float32Array(N0+1),CT=new Float32Array(N0+1),SG=new Float32Array(N0+1),MT=0,NH=1;const NUL=new Float32Array(N0+1);
function reA(){if(!S.on){AT=NUL;CT=NUL;return}MO=modos();const A=new Float32Array(N0+1),C=new Float32Array(N0+1);if(MO.length===1){const q=MO[0];for(let i=0;i<=N0;i++)A[i]=SAT(Math.hypot(q.re[i],q.im[i]))}else{const hi=new Float32Array(N0+1).fill(-1),lo=new Float32Array(N0+1).fill(1),o=new Float32Array(N0+1);for(let j=0;j<72;j++){forma(MO,j/72*2*Math.PI,o);for(let i=0;i<=N0;i++){if(o[i]>hi[i])hi[i]=o[i];if(o[i]<lo[i])lo[i]=o[i]}}for(let i=0;i<=N0;i++){A[i]=(hi[i]-lo[i])/2;C[i]=(hi[i]+lo[i])/2}}
 AT=A;CT=C;MT=Math.max(...A);const q=MO.reduce((a,b)=>b.g>a.g?b:a);NH=Math.max(1,Math.round(q.m*S.f/arm(1)));for(let i=0;i<=N0;i++)SG[i]=Math.sin(NH*Math.PI*(1-i/N0))<0?-1:1}
reA();
// amplitud del vástago (m), y si se nota
const vib=()=>S.on&&S.a>0?MO.reduce((a,q)=>a+q.X,0):0;
// la cinta sale cuando su cero ya está en su sitio, y se recoge antes de volver a la mesa
function saca(dt){const e=CM.on&&CM.s>=1?ESA(S.rx):0;return CTA.ext(CTA.e+cl(e-CTA.e,-dt*2.2,dt*1.7))}
// El vaivén de la pesa (qx, qz), con sus velocidades (wx, wz). Al correr el vibrador, la cuerda tira de ella por la polea, y al arrancar y al parar se queda meciéndose unos segundos, un milímetro o poco más, como un péndulo que cuelga de la polea. También la sacude un poco la cuerda, cuando empieza a vibrar con fuerza o deja de hacerlo, y mientras vibra la mece unas décimas. Esto último, solo cuando se mira la pesa de cerca: de lejos no llega a medio píxel y obligaría a dibujarlo todo sin parar. Es solo lo que se ve: no cambia ninguna medida
// CER(): la pesa se ve, y lo bastante cerca para que se note medio milímetro. u: a qué velocidad iba el vibrador; m0: lo que se abría la cuerda; sz, sm: hacia dónde y cuánto se desvía, distinto cada vez. A cámara lenta va tan frenada como la cuerda. Probado el 1 ene 2027 solo en esta práctica: la de Física Aplicada (LFA) no lo lleva
const gaussP=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.28319*Math.random()),CPE=V3(),CER=()=>{const d=CPE.set(XH,YNU-LZO-PP.L*.6,0).distanceTo(CAM.position);if(box.clientHeight/(2*Math.tan(CAM.fov*Math.PI/360)*d)<1700)return false;CPE.project(CAM);return Math.abs(CPE.x)<1.1&&Math.abs(CPE.y)<1.3};
function mece(dt,u){if(LFA)return false;const w2=G/LPE(),w=Math.sqrt(w2),du=u-D.u,dm=D.m0<0?0:D.mx-D.m0;D.u=u;D.m0=D.mx;
 if(du||dm){if(!D.qx&&!D.qz&&!D.wx&&!D.wz){D.sz=(Math.random()-.5)*1.1;D.sm=(Math.random()<.5?-1:1)*(.7+.5*Math.random())}D.wx-=du*.052+dm*.85*D.sm;D.wz+=du*.052*D.sz+dm*.50*D.sm}
 const vi=S.on&&!AUGON&&D.mx>.0012&&CER()?Math.min(1,D.mx/.008)*Math.sqrt(dt)*.0046:0;if(vi){D.wx+=vi*gaussP();D.wz+=vi*.7*gaussP()}
 if(!D.qx&&!D.qz&&!D.wx&&!D.wz)return false;
 if(AUGON&&S.on)dt*=.42/S.f;const n=Math.max(1,Math.ceil(dt/.01)),h=dt/n;for(let i=0;i<n;i++){D.wx-=(w2*D.qx+1.1*D.wx)*h;D.qx+=D.wx*h;D.wz-=(w2*D.qz+1.1*D.wz)*h;D.qz+=D.wz*h}
 const e=Math.hypot(D.qx,D.qz,D.wx/w,D.wz/w);if(e>.0026){const k=.0026/e;D.qx*=k;D.qz*=k;D.wx*=k;D.wz*=k}else if(e<7e-5&&!u&&!vi&&Math.abs(dm)<2e-6){D.qx=D.qz=D.wx=D.wz=0;return true}return true}
function paso(dt){if(dt<=0)return true;let mv=saca(dt);if(CM.paso(dt))mv=true;if(mv)D.qt=.4;const e=1-Math.exp(-dt/.30);let m=0,df=0;for(let i=0;i<=N0;i++){const d=AT[i]-D.A[i],c=CT[i]-D.C[i];df=Math.max(df,Math.abs(d),Math.abs(c));D.A[i]+=d*e;D.C[i]+=c*e;if(D.A[i]>m)m=D.A[i]}if(df>4e-5)mv=true;else{D.A.set(AT);D.C.set(CT);m=0;for(const v of AT)if(v>m)m=v}D.mx=m;const x0=D.x;if(S.x!==x0)D.x+=cl(S.x-x0,-dt*.25,dt*.25);if(mece(dt,(D.x-x0)/dt)||D.x!==x0){D.qt=.4;mv=true}else if(D.qt>0&&!mv){D.qt-=dt;if(D.qt<=0)BAKE.fija(...SUEL);mv=true} // al quedarse quietos, el vibrador, los cables y la cinta vuelven a contar como fijos
 if(REP.t){REP.t-=dt;if(REP.t<=0){REP.t=.075;pulsa(REP.i)}mv=true}
 D.t+=dt;if(AUGON&&(S.on||m>4e-5)){D.ph+=dt*2*Math.PI*.42;mv=true}wSync();return mv||(!AUGON&&vib()>3e-5?'v':false)} // 'v': lo único que se mueve es la vibración
function wSync(){const x0=D.x;VMO.position.x=x0;cables(x0);pesa(x0,D.qx,D.qz);
 if(AUGON)lenta();else{CU.env(x0,XP,0,D.A,GAR,null,SG,D.C);if(window.__frz||!S.on)EJE.position.y=0;else vibra(Math.random());COL.pon(0,0,0)}
 MBV.value=EJE.position.y;DSG.set(S.f.toFixed(1).replace('.',',')+'|'+S.dg+'|'+S.wv+'|'+S.on);GN.ampl(S.a);GN.enc(S.on);for(let i=0;i<4;i++)GN.pul(i,REP.i===i&&REP.on||D['b'+i]&&performance.now()-D['b'+i]<160)}
// el vástago, en un punto de su recorrido: u, de 0 (abajo) a 1 (arriba)
function vibra(u){MBV.value=EJE.position.y=MO.length?vast(MO,-MO[0].fa+Math.PI*(u-.5)):0}
const sig=()=>{mcSync();invalidate()};
function setF(v){v=cl(Math.round(v*10)/10,FMN,FMX);if(v===S.f)return;S.f=v;reA();sig()}
function setA(v){v=cl(Math.round(v),0,100);if(v===S.a)return;S.a=v;reA();sig()}
function setX(v){v=cl(Math.round(v*2e4)/2e4,XV1,XV2);if(v===S.x)return;S.x=v;reA();sig()}
/* ----- los botones del generador ----- */
// Subir y Bajar cambian la cifra elegida, y siguen mientras se mantienen pulsados (REP). Cifra: la primera vez enciende las cinco y elige la de la izquierda; luego va pasando a la derecha y, tras la última, la pantalla vuelve a su modo normal. Onda: la forma de la señal, que se ve en el piloto del modo normal
const REP={i:-1,t:0,on:false};
function pulsa(i){if(S.dg<0)S.dg=S.du;setF(S.f+(i?-1:1)*Math.pow(10,S.dg-1))}
function boton(i){D['b'+i]=performance.now();setTimeout(()=>{wSync();invalidate()},180);if(S.on){if(i<2)pulsa(i);else if(i===2){S.dg=S.dg<0?4:S.dg-1;if(S.dg>=0)S.du=S.dg}else{S.dg=-1;S.wv=(S.wv+1)%4;reA()}}wSync();sig()}
function red(v){if(S.on===v)return;S.on=v;if(v)S.dg=-1;reA();wSync();sig()}
function applyState(){CTA.ext(0);CM.sync();reA();D.A.set(AT);D.C.set(CT);D.x=S.x;D.qx=D.qz=D.wx=D.wz=D.u=0;D.m0=-1;wSync();invalidate()}
function reinicio(){S=initState();applyState();D.qt=.1;mcSync()}
function sesLoad(s,x,f){if(LFA){if(x.c!==LAB.c)return}else{if(!(x.mu>.6e-3&&x.mu<.8e-3&&x.p>.98&&x.p<=1&&x.w>.3&&x.w<.4))return;LAB={mu:+x.mu,p:+x.p,w:+x.w}}const e=(k,a,b,d)=>Math.round(f(k,a,b,d));S={x:f('x',XV1,XV2,-.340),f:Math.round(f('f',FMN,FMX,20)*10)/10,a:e('a',0,100,85),dg:e('dg',-1,4,0),du:e('du',0,4,0),on:e('on',0,1,1),wv:e('wv',0,3,0),rx:f('rx',0,RXM),W:0}}

/* ================= la longitud de la cuerda, con la cinta métrica ================= */
// Se mira desde arriba: el vástago, por un lado, y el eje de la polea, por el otro. Mientras se mide, el generador está apagado, para que la cuerda no se mueva; al cerrar vuelve a encenderse, si lo estaba
const KV=()=>2*Math.tan(CAM.fov*Math.PI/360)*CAM.aspect,CM=calAqui({esp:.1,open(){D.en=S.on;if(S.on)red(0)},close(){if(D.en)red(1)},P:[{rg:{g:RGG,rest:()=>RRE[+TALL],k:'cin',sal:V3(0,.11,0)},sal:V3(.020,.080,0),ok:()=>Math.abs(CTA.e-ESA(S.rx))<1e-6,m:()=>RME(S.rx),v:()=>CAM.aspect>1?[V3(.020,YC,.000),Math.max(.90,.90/KV()),0,1.20]:[V3(-.045,YC,.02),.80/KV(),0,1.36],
 sl:{l:()=>'Cinta',n:'Posición de la cinta métrica',a:0,b:RXM,s:.5,f:.5,g:()=>S.rx,w:setR},ex:[['Vástago (cm)',()=>D.x],['Eje de la polea (cm)',()=>XP]].map(([t,x])=>({t,c:()=>V3(x(),YC,.0095),ancho:.030,near:.0550,far:.1350}))}]});
CM.ME.em=1.19; // con la cinta junto a la cuerda se mira desde arriba, como hay que leerla: más tumbada, la vista enseñaría la cinta en el aire
// la caja se queda en su sitio: la cinta se saca o se recoge lo que se mueve el gancho
function setR(v){v=cl(v,0,RXM);if(v===S.rx)return;const f=CM.dentro();S.rx=v;if(f)CTA.ext(ESA(v));CM.sync();sig()}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[0,.28],T:[0,.30],P:[0,.28]}; // siempre de frente, también de pie en el móvil, aunque salga más pequeño: los modos hay que verlos de frente (31 dic 2026)
function layout(){CM.sync()}
// el generador, de cerca: por delante o, si se está mirando desde atrás, por detrás. cabG: a qué distancia cabe entero, también en una pantalla estrecha
const cabG=()=>Math.max(.30,.185/KV()+.04),enG=(x,y,z)=>V3(x,y,z).applyMatrix4(GNG.matrixWorld),cerG=()=>Math.cos(az-GNG.rotation.y)<-.15?[enG(.006,.045,-.065),cabG(),GNG.rotation.y+Math.PI+.12,.20]:[enG(0,.052,.05),cabG(),GNG.rotation.y,.12];
const KEYS={...CM.keys,dsp:{dbl:cerG,kz:'gen'},gen:{dbl:cerG},amp:{grab(h,e){const x0=e.clientX,y0=e.clientY,a0=S.a;return {move(q){setA(a0+((q.clientX-x0)-(q.clientY-y0))*.6)}}},dbl:false},sw:{tap(){red(S.on?0:1)},dbl:false},
 vib:{grab(h){const n=V3(Math.sin(az),0,Math.cos(az)),p=planePt(n,h.point);if(!p)return null;const o=S.x-p.x;return {move(){const q=planePt(n,h.point);if(q)setX(q.x+o)}}},dbl:()=>[V3(D.x,.072,0),.36,.20,.34]},pol:{dbl:()=>[V3(XP-.012,.030,0),.44,-.30,.14]},pes:{dbl:()=>[V3(XH-.02,YNU-.050,0),.32,-.30,.10]}};
for(let i=0;i<4;i++){KEYS['b'+i]=i<2?{grab(h,e){if(AYT.primero(e))return null;REP.i=i;REP.on=true;REP.t=S.on?.45:0;boton(i);return {move(){},end(){REP.i=-1;REP.on=false;REP.t=0;wSync();invalidate()}}},dbl:false}:{tap(){boton(i)},dbl:false};tag(BTB[i],'b'+i)}tag(GEN,'gen');for(const b of[CTA.T,CTA.H,CTA.K])tag(b,'cin');DGM.userData={k:'dsp',pick:true,noFit:true};tag(KNB,'amp');tag(SWB,'sw');tag(VBO,'vib');tag(EJB,'vib');tag(CAB.C,'vib');tag(PSO,'pol');tag(POL,'pol');tag(PEB,'pes');
// al encuadrar se cuenta con lo que se abre la cuerda, para que no quede debajo de los botones, y con todo el recorrido: el vibrador y sus cables, lo más a la izquierda, y la pesa, lo más abajo
DESK.more=()=>{const p=[];for(let i=1;i<12;i++)for(const y of[-.026,.026])p.push(V3(XV1+(XP-XV1)*i/12,YC+y,0));for(const y of[0,.08])p.push(V3(XV1-.048,y,0));for(const [y,z] of[[.114,ZCN],[.105,ZCN+.083],[.003,ZCN+.09]])p.push(V3(UCR(0,0)-.005,y,z));for(const s of[-1,1])p.push(V3(XH+s*PP.R,yNudo(XV2)-LZO-PP.L,0));return p};
const HLG={amp:[KNB],vib:[VBO],dsp:[],sw:[SWB]};

/* ================= la frecuencia, de cerca ================= */
// La frecuencia se lee en la pantalla del generador, que en la escena queda pequeña. Por eso va también en un recuadro, abajo a la izquierda, siempre a la vista (encargo del 31 dic 2026). Se retira solo al acercarse al aparato, cuando sus cifras ya se ven así de grandes
const PIN=mkPin('pinL','<figure><figcaption>Frecuencia</figcaption></figure>','La pantalla del generador, de cerca',{cls:'lect fix'});PIN.el.firstChild.prepend(DSG.dom());RECU.on=true;

/* ================= a cámara lenta (vista añadida: en el laboratorio va demasiado deprisa para verla) ================= */
// La cuerda en cada instante, muy frenada. Su amplitud va cambiando poco a poco, como en el modo normal. Cuando se abre bastante, cada punto recorre una elipse estrecha: el movimiento hacia los lados va un cuarto de vuelta por detrás
function lenta(){const L=XP-D.x,g=MT>1e-7?D.mx/MT:0,yv=S.on?vast(MO,D.ph):0,q=MO.length?MO.reduce((a,b)=>b.g>a.g?b:a):null;forma(MO,D.ph,D.Y);for(let i=0;i<=N0;i++)D.Y[i]*=g;
 {const d=yv-D.Y[0];for(let i=0;i<=N0;i++){const e=Math.exp(-(((L*i/N0)/.05)**2));if(e<.002)break;D.Y[i]+=d*e}} // el extremo va siempre con el vástago
 // La cuerda llega recta y tangente a la garganta. s: su pendiente. Si viene de abajo, se ciñe a la polea antes de la vertical de su eje; si viene de arriba, después
 const s=-D.Y[N0-1]*N0/L,t=Math.atan(s),al=RGA*(1/Math.cos(t)-1),u0=RGA*Math.max(0,Math.sin(t));for(let i=N0;i>=0;i--){const u=L*(1-i/N0);if(u>.16)break;D.Y[i]=u<u0?GAR(u):D.Y[i]+al*Math.exp(-(((u-u0)/.05)**2))}
 {const q=N0*(1-.004/L),i=Math.floor(q);COL.pon(D.Y[i]+(D.Y[i+1]-D.Y[i])*(q-i),D.Y[N0],Math.max(0,-t))}
 if(q){const b=ELI(D.mx)*D.mx,c=Math.atan2(q.im[N0>>2]*Math.sign(SG[N0>>2]),q.re[N0>>2]*Math.sign(SG[N0>>2])),z=b*Math.sin(q.m*D.ph+q.fa+c-Math.PI/2);for(let i=0;i<=N0;i++)D.Z[i]=z*Math.sin(NH*Math.PI*(1-i/N0))}
 CU.ins(D.x,XP,0,D.Y,D.Z);EJE.position.y=yv}
function augSync(){wSync()}

/* ================= panel ================= */
const IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// Desplaza el vibrador, pero se llama por lo que cambia, la longitud (28 dic 2026). Por eso va en mm de cuerda: hacia la derecha y con +, más larga
mcSl(()=>({l:()=>'Longitud',n:'Longitud de la cuerda',a:Math.round((XP-XV2)*1000),b:Math.round((XP-XV1)*1000),s:.5,f:.5,g:()=>(XP-S.x)*1000,w:v=>setX(XP-v/1000),hl:'vib'}));
mcSl(()=>CM.on?CM.sl():{l:()=>'Frecuencia',n:'Frecuencia del generador',a:FMN,b:FMX,s:.1,f:.1,g:()=>S.f,w:setF});
mcSl(()=>CM.on?null:{l:()=>'Amplitud',n:'Amplitud del generador',a:0,b:100,s:1,f:2,g:()=>S.a,w:setA,hl:'amp'});
mcActs([{h:()=>CM.on?IB+'<span>Ver el montaje</span>':S.on?'<span>Medir <i>L</i></span>':'<span>Encender el generador</span>',on:()=>CM.on?CM.hide():S.on?CM.show():red(1)}]);
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,D,CM,CTA,X00,ESA,XV1,XV2,PEG,RXM,CBK,yNudo,setF,setA,setX,setR,boton,red,arm,modos,wSync,cel,CU,GN,GNG,SWG,VMO,EJE,MBV,CAB,XP,YC};
