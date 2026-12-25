/* ================= estado y física ================= */
// La misma que en la simulación con código: f_n = n·v/2L, con v = √(Mg/μ), y un rozamiento que da a todas las resonancias la misma anchura, f1/40
const G=9.81,FMN=10,FMX=100,VEL=Math.sqrt(HP.M*G/HP.mu),F1=VEL/(2*HP.L),WR=F1/40; // VEL: velocidad de las ondas (m/s); F1: frecuencia del primer modo (Hz)
const LAB={c:COD.c||''},SESV=1;
// f: frecuencia (Hz); a: amplitud del generador (%); dg: cifra que cambian sus botones, desde la derecha, o −1; du: la última que se eligió; on: su interruptor; wv: forma de la señal. Al abrir, la cuerda vibra cerca del segundo modo
const initState=()=>({f:Math.round((2*F1+.4)*10)/10,a:70,dg:0,du:0,on:1,wv:0});let S=initState();const N0=CU.n,D={A:new Float32Array(N0+1),Y:new Float32Array(N0+1),C:new Float32Array(N0+1),E:new Float32Array(N0+1),t:0,ph:0,x:X0,mx:0};
const arm=n=>n*F1;
// lo que se mueve el vástago del vibrador (m), menos cuanto más deprisa va
const VAS=f=>S.a/100*.00135/Math.sqrt(1+(f/95)**2);
// Las cuatro formas de la señal, todas con la misma altura, como suma de senos: [orden, amplitud, fase]
const ONDA=[[[1,1,0]],[1,3,5,7].map((m,i)=>[m,8/(Math.PI*m)**2,i%2*Math.PI]),[1,2,3,4,5,6,7,8].map(m=>[m,2/(Math.PI*m),(m+1)%2*Math.PI]),[1,3,5,7,9].map(m=>[m,4/(Math.PI*m),0])];
// Cada seno pone a la cuerda en régimen estacionario, con un extremo en el vástago y el otro fijo en la polea: y = Im{ X e^(imwt) sen(Ku)/sen(KL) }, con u la distancia a la polea y K = k(1 − id), que tiene en cuenta el rozamiento
const SAT=v=>.032*Math.tanh(v/.032);
function modos(){const L=HP.L;return ONDA[S.wv].map(([m,q,fa])=>{const f=m*S.f,k=2*Math.PI*f/VEL,d=WR/(2*f),b=k*d,X=q*VAS(f),sr=Math.sin(k*L)*Math.cosh(b*L),si=-Math.cos(k*L)*Math.sinh(b*L),n2=sr*sr+si*si,re=new Float32Array(N0+1),im=new Float32Array(N0+1);
 for(let i=0;i<=N0;i++){const u=L*(1-i/N0),a=Math.sin(k*u)*Math.cosh(b*u),c=-Math.cos(k*u)*Math.sinh(b*u);re[i]=X*(a*sr+c*si)/n2;im[i]=X*(c*sr-a*si)/n2}return {m,X,fa,re,im}})}
// fase t: lo que sube el vástago y la forma de la cuerda
const vast=(M,t)=>{let y=0;for(const q of M)y+=q.X*Math.sin(q.m*t+q.fa);return y},forma=(M,t,o)=>{o.fill(0);for(const q of M){const s=Math.sin(q.m*t+q.fa),c=Math.cos(q.m*t+q.fa);for(let i=0;i<=N0;i++)o[i]+=q.re[i]*s+q.im[i]*c}for(let i=0;i<=N0;i++)o[i]=SAT(o[i]);return o};
// MO: los senos de ahora; AT y CT: entre qué alturas se mueve cada punto (la mitad de lo que recorre y su centro); MT: lo que se abre la cuerda. Con el generador apagado, nada
let MO=[],AT=new Float32Array(N0+1),CT=new Float32Array(N0+1),MT=0;const NUL=new Float32Array(N0+1);
function reA(){if(!S.on){AT=NUL;CT=NUL;return}MO=modos();const A=new Float32Array(N0+1),C=new Float32Array(N0+1);if(MO.length===1){const q=MO[0];for(let i=0;i<=N0;i++)A[i]=SAT(Math.hypot(q.re[i],q.im[i]))}
 else{const hi=new Float32Array(N0+1).fill(-1),lo=new Float32Array(N0+1).fill(1),o=new Float32Array(N0+1);for(let j=0;j<72;j++){forma(MO,j/72*2*Math.PI,o);for(let i=0;i<=N0;i++){if(o[i]>hi[i])hi[i]=o[i];if(o[i]<lo[i])lo[i]=o[i]}}for(let i=0;i<=N0;i++){A[i]=(hi[i]-lo[i])/2;C[i]=(hi[i]+lo[i])/2}}AT=A;CT=C;MT=Math.max(...A)}
reA();
// amplitud del vástago (m)
const vaa=()=>S.on?MO.reduce((a,q)=>a+q.X,0):0;
// Subir y Bajar siguen mientras se mantienen pulsados
const REP={i:-1,t:0,on:false};
function paso(dt){if(dt<=0)return true;let mv=false;const e=1-Math.exp(-dt/.30);let m=0,df=0;for(let i=0;i<=N0;i++){const d=AT[i]-D.A[i],c=CT[i]-D.E[i];df=Math.max(df,Math.abs(d),Math.abs(c));D.A[i]+=d*e;D.E[i]+=c*e;if(D.A[i]>m)m=D.A[i]}if(df>4e-5)mv=true;else{D.A.set(AT);D.E.set(CT);m=0;for(const v of AT)if(v>m)m=v}D.mx=m;
 if(REP.t){REP.t-=dt;if(REP.t<=0){REP.t=.075;pulsa(REP.i)}mv=true}
 D.t+=dt;if(AUGON&&(S.on||m>4e-5)){D.ph+=dt*2*Math.PI*.42;mv=true}
 // 'v': lo único que se mueve es la vibración del vástago y de la membrana, que solo se ven temblar (core.js)
 const v=!AUGON&&vaa()>3e-5;if(mv||!v||!AFI.vok)wSync();return mv||(v?'v':false)}
// el vástago, la membrana y el principio de la cuerda, en un punto de su recorrido: u, de 0 (abajo) a 1 (arriba)
function vibra(u){const y=MBV.value=EJE.position.y=S.on&&MO.length?vast(MO,-MO[0].fa+Math.PI*(u-.5)):0;D.C.set(D.E);for(let i=0;i<14;i++)D.C[i]+=y*(1-i/14)**2;CU.env(X0,XP,0,D.A,GAR,null,null,D.C)}
function wSync(){if(AUGON){lenta();MBV.value=EJE.position.y}else{vibra(window.__frz?.5:Math.random());COL.pon(0,0,0)}
 GN.pon(S.f.toFixed(1).replace('.',',')+'|'+S.dg+'|'+S.wv+'|'+S.on);GN.ampl(S.a);GN.enc(S.on);for(let i=0;i<4;i++)GN.pul(i,REP.i===i&&REP.on||D['b'+i]&&performance.now()-D['b'+i]<160)}
const sig=()=>{mcSync();invalidate()};
function setF(v){v=cl(Math.round(v*10)/10,FMN,FMX);if(v===S.f)return;S.f=v;reA();sig()}
function setA(v){v=cl(Math.round(v),0,100);if(v===S.a)return;S.a=v;reA();sig()}
/* ----- los botones del generador, como en el de verdad ----- */
// Subir y Bajar cambian la cifra elegida. Cifra: la primera vez enciende las cinco y elige la de la izquierda; luego va pasando a la derecha y, tras la última, la pantalla vuelve a su modo normal. Onda: la forma de la señal, que se ve en el piloto del modo normal
function pulsa(i){if(S.dg<0)S.dg=S.du;setF(S.f+(i?-1:1)*Math.pow(10,S.dg-1))}
function boton(i){D['b'+i]=performance.now();setTimeout(()=>{wSync();invalidate()},180);if(S.on){if(i<2)pulsa(i);else if(i===2){S.dg=S.dg<0?4:S.dg-1;if(S.dg>=0)S.du=S.dg}else{S.dg=-1;S.wv=(S.wv+1)%4;reA()}}wSync();sig()}
function red(v){if(S.on===v)return;S.on=v;if(v)S.dg=-1;reA();wSync();sig()}
function applyState(){reA();D.A.set(AT);D.E.set(CT);wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;S={f:Math.round(f('f',FMN,FMX,20)*10)/10,a:Math.round(f('a',0,100,70)),dg:Math.round(f('dg',-1,4,0)),du:Math.round(f('du',0,4,0)),on:Math.round(f('on',0,1,1)),wv:Math.round(f('wv',0,3,0))}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[.16,.20],T:[1.12,.46],P:[.34,.18]};
function layout(){coloca(TALL)}
// el generador, de cerca: por delante o, si se está mirando desde atrás, por detrás
// PDG: lo que el recuadro enseña de la pantalla del generador, en su sitio: así se sabe cuándo se lee ya en el aparato
const PDG=(()=>{const P=GN.P,g=P.geometry;g.computeBoundingBox();const c=g.boundingBox.getCenter(V3()).applyMatrix4(P.matrix),q=new THREE.Mesh(new THREE.PlaneGeometry(.0700,.0154),new THREE.MeshBasicMaterial({visible:false}));q.position.set(c.x+mm(5.2+35-GND.w/2),c.y+mm(GND.h/2-2.2-7.7),c.z+.0002);q.userData.noFit=q.userData.noFis=true;GNG.add(q);return q})();
const GVI=()=>Math.cos(az-GNG.rotation.y)<-.15?[V3(.008,.045,-.06).applyMatrix4(GNG.matrixWorld),.30,GNG.rotation.y+Math.PI+.12,.20]:[V3(0,.048,.05).applyMatrix4(GNG.matrixWorld),.30,GNG.rotation.y,.12];
const KEYS={dsp:{dbl:()=>[PDG.getWorldPosition(V3()),.185,GNG.rotation.y,.10]},gen:{dbl:GVI},amp:{grab(h,e){const x0=e.clientX,y0=e.clientY,a0=S.a;return {move(q){setA(a0+((q.clientX-x0)-(q.clientY-y0))*.6)}}},dbl:false},
 sw:{tap(){red(S.on?0:1)},dbl:false},
 vib:{dbl:()=>[V3(D.x,.072,0),.36,TALL?1.1:-.1,.25]},pol:{dbl:()=>[V3(XP-.012,.030,0),.44,-.30,.14]}};
for(let i=0;i<4;i++){KEYS['b'+i]=i<2?{grab(){REP.i=i;REP.on=true;REP.t=S.on?.45:0;boton(i);return {move(){},end(){REP.i=-1;REP.on=false;REP.t=0;wSync();invalidate()}}},dbl:false}:{tap(){boton(i)},dbl:false};tag(BTB[i],'b'+i)}tag(GEN,'gen');tag(GN.sb,'sw');DGM.userData={k:'dsp',pick:true,noFit:true};tag(KNB,'amp');tag(VBO,'vib');tag(EJB,'vib');tag(PSO,'pol');tag(POL,'pol');tag(PEB,'pol');
const HLG={amp:[KNB]};
DESK.more=()=>{const p=[];for(let i=1;i<12;i++)for(const y of[-.026,.026])p.push(V3(X0+(XP-X0)*i/12,YC+y,0));return p}; // al encuadrar se cuenta con lo que se abre la cuerda, para que no quede debajo de los botones

/* ================= la cuerda de cerca y el generador ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('Un trozo de la cuerda, cerca de la polea, visto de frente'),PIN=mkPin('pinL','','La frecuencia del generador y un trozo de la cuerda, de cerca',{cls:'lect fix',draw(br){drawOrtho(rectIn(RZ1,br),V3(XP-.118,YC,0),FZ,UPY,.112,{near:.028,far:.0300})}});
const DGC=GN.Dc.dom();PIN.el.append(fig('Cuerda',RZ1),fig('Generador (Hz)',DGC));

/* ================= a cámara lenta (vista añadida: en el laboratorio va demasiado deprisa para verla) ================= */
// La cuerda en cada instante, muy frenada. Su amplitud va cambiando poco a poco, como en el modo normal
function lenta(){const L=XP-D.x,g=MT>1e-7?D.mx/MT:0,yv=S.on?vast(MO,D.ph):0;forma(MO,D.ph,D.Y);for(let i=0;i<=N0;i++)D.Y[i]*=g;
 {const d=yv-D.Y[0];for(let i=0;i<=N0;i++){const e=Math.exp(-(((L*i/N0)/.05)**2));if(e<.002)break;D.Y[i]+=d*e}} // el extremo va siempre con el vástago
 // La cuerda llega recta y tangente a la garganta. s: su pendiente. Si viene de abajo, se ciñe a la polea antes de la vertical de su eje; si viene de arriba, después
 const s=-D.Y[N0-1]*N0/L,t=Math.atan(s),al=RGA*(1/Math.cos(t)-1),u0=RGA*Math.max(0,Math.sin(t));for(let i=N0;i>=0;i--){const u=L*(1-i/N0);if(u>.16)break;D.Y[i]=u<u0?GAR(u):D.Y[i]+al*Math.exp(-(((u-u0)/.05)**2))}
 {const q=N0*(1-.004/L),i=Math.floor(q);COL.pon(D.Y[i]+(D.Y[i+1]-D.Y[i])*(q-i),D.Y[N0],Math.max(0,-t))}
 CU.ins(D.x,XP,0,D.Y);EJE.position.y=yv}
function augSync(){wSync()}

/* ================= panel ================= */
mcSl(()=>({l:()=>'Frecuencia',n:'Frecuencia del generador',a:FMN,b:FMX,s:.1,f:.1,g:()=>S.f,w:setF}));
mcSl(()=>({l:()=>'Amplitud',n:'Amplitud del generador',a:0,b:100,s:1,f:2,g:()=>S.a,w:setA,hl:'amp'}));
/* ----- los datos de este montaje, en la guía y en el panel ----- */
const TXL=()=>{const t=(HP.L*100).toFixed(2);return (LNG.en()?t+' ± 0.05':t.replace('.',',')+' ± 0,05')+' cm'};{const r=mcRow('dat');r.innerHTML='<span>Longitud</span><b></b>';mcBox.prepend(r);LNG.cambio.push(()=>{r.lastChild.innerHTML='<i>L</i> = '+TXL().replace(/ /g,'\u202f')})}
LNG.guias.push(()=>{const e=$('#side .datos'),l='<i>L</i>&nbsp;=&nbsp;'+TXL().replace(/ /g,'&nbsp;');if(e)e.innerHTML=LNG.t('La longitud de la cuerda que vibra es '+l+'. Está medida con la cinta métrica, desde el vástago del vibrador hasta el punto de apoyo en la polea, y su error es media división de la cinta. La masa que cuelga es <i>M</i>&nbsp;=&nbsp;20,0&nbsp;±&nbsp;0,1&nbsp;g.','The length of the string that vibrates is '+l+'. It was measured with a tape measure, from the rod of the vibrator to the point where the string rests on the pulley, and its error is half a division of the tape. The hanging mass is <i>M</i>&nbsp;=&nbsp;20.0&nbsp;±&nbsp;0.1&nbsp;g.')});
RECU.on=true;RECU.disp(DGC,PDG); // cuando ya se lee en el aparato, su recuadro se retira: en una pantalla grande, desde la vista inicial
// se lee desde que sus cifras miden 14 píxeles de alto, que es cuando los 70 mm de PDG miden 80; para el motor (RECU), eso es verlo a 0,8 veces el tamaño del recuadro
PDG.matrixWorld.getMaxScaleOnAxis=()=>Math.max(1,.80*DGC.clientWidth/80);
const API={GN,red,modos,D,HP,VEL,F1,S:()=>S,setF,setA,boton,arm,wSync,applyState,CU,VIB,EJE,GNG,XP};
LNG.mas({'Modos normales de una cuerda tensa':'Normal modes of a stretched string','Longitud':'Length','Frecuencia':'Frequency','Frecuencia del generador':'Frequency of the generator','Amplitud':'Amplitude','Amplitud del generador':'Amplitude of the generator','Cuerda':'String','Generador':'Generator','Generador (Hz)':'Generator (Hz)','Un trozo de la cuerda, cerca de la polea, visto de frente':'A piece of the string, near the pulley, seen from the front','La frecuencia del generador y un trozo de la cuerda, de cerca':'The frequency of the generator and a piece of the string, close up','Montaje en 3D: una cuerda elástica horizontal, unida por un extremo a un vibrador mecánico y tensada en el otro por una pesa que cuelga de una polea; delante, el generador de funciones, con la frecuencia en cifras rojas; la cuerda vibra y dibuja los husos de la onda estacionaria':'3D setup: a horizontal elastic string, attached at one end to a mechanical vibrator and stretched at the other by a weight that hangs over a pulley; in front, the function generator, with the frequency in red digits; the string vibrates and draws the loops of the standing wave'});LNG.ini();
//@@FILE ayu.js
API.AYU=AYU;
