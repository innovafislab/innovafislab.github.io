/* ================= estado y física ================= */
// Parte I: el eje está sujeto; una pesa cae desde una altura h y su hilo, que sale del tambor por delante, hace girar el disco. Parte II: el eje está libre; se tira de una cuerda, que sale del tambor por arriba, y con la pesa colgada en la ranura de atrás el giróscopo precesa, en el sentido de las agujas del reloj visto desde arriba
const GR=9.80,MPg=.070,TAU=2*Math.PI,HMN=.20,HMX=.80,VEL=[1,4],MST=MPg*GR*HP.rs,ITR=.078,WLE=TAU*2.2,WFI=TAU*1.5,TNU=9,UT=4.6,BEA=Math.asin((YE-YH)/(HP.R+.0125)); // MST: momento de la pesa; ITR: inercia al cabecear; WLE: más lento, el disco ya no sirve para medir; WFI: tan lento, el eje se vendría abajo y la mano lo sujeta; TNU: lo que tarda en apagarse el cabeceo del principio, por el roce del pivote (s); UT: vueltas de cuerda de las que se tira; BEA: ángulo en que la lengüeta corta el haz
const LAB={c:COD.c||''},SESV=1,gau=()=>Math.sqrt(-2*Math.log(1-rnd()*.99999))*Math.cos(TAU*rnd());
// p: parte; h: altura de la pesa sobre el suelo (m); t, tp: lo que marca el cronómetro en cada parte (s); tr: lo que marca el contador (s); r: velocidad de la imagen; q: lo que se mide en la ventana; x0, x3: dónde está el cero de la regla (mm); s1, s2: abertura del calibre (mm)
const initState=()=>({p:0,h:.60,t:0,tp:0,tr:0,r:0,q:0,x0:-6,x3:-8,s1:33,s2:59});let S=initState();
// e: en la parte I, 0, la pesa sujeta con la mano; 1, cayendo; 2, en el suelo; 3, la mano recoge el hilo. En la parte II, 0, el eje sujeto o en equilibrio; 5, precesión, que no se para sola; 6, la mano devuelve el eje a su sitio; 10, frena el disco; 11, enrolla la cuerda; 12, tira de ella; 13, la cuerda se va
// y: altura de la pesa; sl: hilo que sobra; w, a: velocidad y ángulo del disco; u: vueltas de cuerda en el tambor; g, gt: puerta, de 0 (apartada) a 1 (junto al disco), y adónde va; c, ct: pesa, de 0 (en la mesa) a 1 (colgada), y adónde va; ph, pi: ángulo de precesión y cabeceo; np: fase del cabeceo; vt: si ya ha dado la primera vuelta, que es la que mide el cronómetro; ar: el contador espera a la lengüeta
const D={e:0,y:.6,sl:0,T:0,rb:0,ti:0,w:0,a:0,u:0,g:0,gt:0,c:0,ct:0,ph:0,pi:0,np:0,vt:0,ar:0,tm:0,t1:0,go:0,nx:0,cu:0,sw:0,dv:0};
const acel=()=>MPg*GR*HP.r*HP.r/(HP.I+MPg*HP.r*HP.r),OMP=()=>MST/(HP.I*Math.max(D.w,1)),lento=()=>S.p===1&&D.w<WLE&&D.e<10,sig=()=>{mcSync();invalidate()};
// el contador, que la práctica usa en «dos impulsos», y el cronómetro
const GA=contador('pf',2),CR=cronoV(CRO,'cr',()=>S.p?D.e===5&&!D.vt?[Math.max(0,D.T-D.k0),true]:[S.tp,false]:D.e===1?[Math.max(0,D.T-D.k0),true]:[S.t,false]);
// el gancho al entrar en la ranura
const clinc=(k=1,d=0)=>SNM.toma('pesa',.040*k,{r:1.45,en:d});
/* ----- parte I ----- */
const HS=y=>S.h-y;
function suelta(){D.e=1;D.T=0;D.y0=S.h;D.k0=gau()*.024;D.k1=gau()*.024;S.t=0;D.sl=0;CR.libre();sig()}
function sube(k){D.e=3;D.T=0;D.y0=D.y;D.s0=D.sl;D.rb=k;D.ti=0;D.Tr=.35+.95*Math.abs(S.h-D.y);D.w=0;sig()}
function soltar(){SNM.abre();if(D.e===3){D.rb=1;return}if(D.e||D.sl||Math.abs(D.y-S.h)>1e-4){sube(1);return}suelta()}
function setH(v){v=cl(v,HMN,HMX);if(v===S.h&&!D.e)return;S.h=v;if(D.e){D.e=0;D.w=0;S.t=0}D.sl=0;sig()}
/* ----- parte II ----- */
function tirar(){SNM.abre();if(D.e>=10)return;D.go=0;D.ct=0;D.ar=0;S.tr=0;S.tp=0;if(D.e===5||D.ph){vuelve();D.nx=1}else{D.e=10;D.T=0}sig()}
function medir(){SNM.abre();if(D.e!==0)return;D.go=0;D.gt=1;if(!GA.bien)GA.modo(GA.der);GA.cero();D.ar=1;D.tm=0;D.t1=-1;S.tr=0;sig()}
// el pulsador de la puerta y su conmutador
function aCero(){SNM.abre();TEC.toca(PVG.t);SNM.tecla(1.2);GA.cero();S.tr=0;D.tm=0;D.t1=-1;D.ar=GA.bien&&D.e===0&&D.g===1&&D.w>.5?1:0;sig()}
function modoP(){SNM.abre();SNM.tecla(1.2);GA.modo((GA.e.m+1)%PVG.n);D.tm=0;D.t1=-1;S.tr=0;D.ar=GA.bien&&D.e===0&&D.g===1&&D.w>.5?1:0;sig()}
function colgar(){SNM.abre();if(D.e===5){vuelve();return}if(D.e)return;if(lento()){tirar();return}D.gt=0;D.ct=1;D.go=1;D.ar=0;S.tp=0;sig()}
function suelta2(){D.e=5;D.go=0;D.T=0;D.ph=0;D.np=0;D.vt=0;S.tp=0;D.k0=gau()*.05;D.k1=gau()*.05;CR.libre();sig()}
function vuelve(){D.e=6;D.T=0;let d=(TAU-D.ph%TAU)%TAU;if(d>Math.PI)d-=TAU;D.p0=D.ph;D.pd=d;D.Tr=.35+.42*Math.abs(d);if(!D.vt)S.tp=0;sig()}
const principal=()=>S.p?colgar():soltar();
function setR(i){S.r=i;sig()}
function setPart(i){if(i===S.p)return;SNM.abre();S.p=i;entra();vista()}
// al entrar en una parte: en la primera, la pesa sujeta a su altura; en la segunda, con la cuerda enrollada, se tira de ella y la puerta mide
function entra(){Object.assign(D,{e:0,y:S.h,sl:0,T:0,rb:0,ti:0,w:0,a:0,u:0,g:0,gt:0,c:0,ct:0,ph:0,pi:0,ar:0,go:0,nx:0,cu:0,dv:0,np:0,vt:0});GA.nuevo();CR.libre();if(!S.p){D.u=1.3+D.y/(TAU*HP.r);D.a=-TAU*D.u}else{D.e=12;D.u=UT;D.T=-.55;D.wf=TAU*(9.7+1.6*rnd());D.a=-Math.PI/2-TAU*UT}coloca();wSync();LUZ.todo()}
function paso(dt){if(dt<=0||MED.on)return true;let mv=TEC.paso(dt);if(CR.paso(dt))mv=true;const ds=dt*VEL[S.r],va=(k,to,v)=>{const d=to-D[k];if(d){D[k]=Math.abs(d)<=v*dt?to:D[k]+Math.sign(d)*v*dt;mv=true}};D.dv=0;const a0=D.a;
 if(!S.p){const r=HP.r;
  if(D.e===0)va('y',S.h,2.4);
  else if(D.e===1){D.T+=ds;const a=acel(),tf=Math.sqrt(2*D.y0/a);D.w=a*Math.min(D.T,tf)/r;if(D.T>=tf){D.y=0;D.e=2;D.T-=tf;S.t=Math.max(.01,Math.round((tf+D.k1-D.k0)*100)/100);suelo(a*tf);sig()}else D.y=D.y0-.5*a*D.T*D.T;mv=true}
  else if(D.e===2){if(D.w>0){const n=Math.min(ds,D.w/30);D.sl+=(D.w-15*n)*n*r;D.w=Math.max(0,D.w-30*ds);mv=true}}
  else if(D.e===3){D.T+=dt;const u=Math.min(1,D.T/D.Tr),k=ease(u);D.y=D.y0+(S.h-D.y0)*k;D.sl=D.s0*(1-Math.min(1,u*4));mv=true;if(u>=1){D.y=S.h;D.ti+=dt;if(!D.rb){D.e=0;sig()}else if(D.ti>.34)suelta()}}
  D.u=1.3+(D.y-D.sl)/(TAU*r);D.a=-TAU*D.u}
 else{
  if(D.e===12){if(D.T<0){D.T+=dt;mv=true}else{const f=D.wf/TAU,Tp=2*UT/f;D.T=Math.min(Tp,D.T+dt);const x=D.T/Tp;D.w=D.wf*x;D.u=UT*(1-x*x);D.a=-Math.PI/2-TAU*D.u;mv=true;if(x>=1){D.u=0;D.e=13;D.T=0;D.cu=.05+UT*TAU*HP.r}}}
  else{if(D.w>0&&D.e!==11){const k=D.e===10?1:0,w0=D.w;D.w=k?Math.max(0,D.w-dt*150):Math.max(0,D.w-ds*(D.w/HP.tau+.04));if(D.w<.25&&!k)D.w=0;D.a+=(w0+D.w)/2*(k?dt:ds);mv=true}
   if(D.e===13){D.T+=dt;D.cu+=dt*2.6;mv=true;if(D.T>.22){D.e=0;D.cu=0;medir()}}
   else if(D.e===10){D.T+=dt;mv=true;if(!D.w&&D.c===0&&D.T>.2){D.e=11;D.T=0;D.a0=D.a;let d=(-Math.PI/2-TAU*UT-D.a)%TAU;if(d>0)d-=TAU;D.ad=d-TAU*(UT-1)}}
   else if(D.e===11){D.T+=dt;const u=Math.min(1,D.T/1.15);D.a=D.a0+D.ad*ease(u);D.u=UT*ease(u);mv=true;if(u>=1){D.u=UT;D.a=-Math.PI/2-TAU*UT;D.e=12;D.T=-.18;D.wf=TAU*(9.7+1.6*rnd())}}
   // al soltar el eje, baja un poco y cabecea a la vez que empieza a girar: la solución exacta para un disco rápido, con el cabeceo que se apaga despacio. Sigue dando vueltas, cada vez algo más deprisa, porque el disco se va frenando
   else if(D.e===5){const n=Math.max(1,Math.ceil(ds/.01)),h=ds/n,O=OMP(),wn=HP.I*D.w/ITR,A=Math.min(.075,MST*ITR/Math.pow(HP.I*D.w,2));for(let i=0;i<n;i++){D.T+=h;D.np+=wn*h;const q=1-Math.exp(-D.T/TNU)*Math.cos(D.np),dp=O*q*h;D.pi=A*q;D.ph+=dp;if(!D.vt&&D.ph>=TAU){D.vt=1;S.tp=Math.max(.01,Math.round((D.T-(D.ph-TAU)/dp*h+D.k1-D.k0)*100)/100);sig()}}if(D.vt&&D.ph>=TAU*2)D.ph-=TAU;if(D.w<WFI)vuelve();mv=true}
   else if(D.e===6){D.T+=dt;const u=Math.min(1,D.T/D.Tr);D.ph=D.p0+D.pd*ease(u);mv=true;if(u>=1){D.ph=0;D.e=0;if(D.nx){D.nx=0;D.e=10;D.T=0}sig()}}}
  if(D.e!==5&&D.pi){D.pi=Math.max(0,D.pi-dt*.12);mv=true}
  // la puerta y la pesa, cada una por su cuenta
  const g0=D.g,c0=D.c;va('g',D.gt,1/.60);if(!(D.ct&&D.gt===0&&D.g>.35))va('c',D.ct,1/1.05);if(D.c===1&&c0<1)clinc();if(D.c===0&&c0>0)SNM.toma('suelo',.09,{r:1.8});if(D.g!==g0&&(D.g===1||D.g===0))SNM.toma('suelo',.05,{r:2.2});
  if(D.go&&D.g===0&&D.c===1&&!D.pi)suelta2();
  // el contador, en la posición de dos impulsos: del primer corte del haz al siguiente
  if(D.ar&&D.g===1&&D.w>.5&&D.e===0){const p=TAU/D.w;D.tm+=ds;if(D.t1<0)D.t1=((BEA-D.a)%TAU+TAU)%TAU/D.w;if(D.tm>=D.t1+p){D.ar=0;S.tr=Math.min(9.999,Math.max(.001,Math.round((p+gau()*.0004)*1000)/1000));sig()}mv=true}
  // con el conmutador en otra posición: cuenta los pasos de la lengüeta o lo que tapa el haz
  if(!GA.bien&&D.g===1&&D.e===0&&D.w>.5){const n0=Math.floor((a0-BEA)/TAU),n1=Math.floor((D.a-BEA)/TAU),dl=2*Math.asin(.0140/(HP.R+.0125));for(let i=n0;i<n1;i++)GA.corta(0);if(GA.e.m===1&&n1>n0)GA.fin(Math.max(.001,Math.round(dl/D.w*1000)/1000));if(n1>n0)mv=true}else GA.paso(0)}
 D.dv=D.a-a0;{const q=lento();if(q!==D.lt){D.lt=q;mcSync()}}SNM.pon('giro',Math.round(cl(D.w/70,0,1)*60)/60);wSync();return mv}
// la pesa, al llegar al suelo: el golpe y un rebote pequeño
const suelo=v=>{const k=cl(v/.25,.3,1.2);SNM.toma('suelo',.115*k,{r:.95});SNM.toma('pesa',.030*k,{r:.92});SNM.toma('suelo',.030*k,{r:1.15,en:.095});SNM.toma('pesa',.008*k,{r:1.05,en:.095})};
/* ================= todo en su sitio ================= */
// MVI, MVA: la segunda varilla con su nuez, en su soporte y sujetando el eje, o echada en la mesa: el pie toca la mesa y, en el otro extremo, apoyan las cabezas de los dos tornillos
const W1=V3(),W2=V3(),MVI=MX(PX[0]-.145*Math.cos(RHO),.0262,PZE[0]+DNZ),MVE=(u,w,t)=>{const a=Math.asin((.0099-.0051)/(YE-.0262)),y=V3(-Math.cos(a)*Math.cos(t),Math.sin(a),-Math.cos(a)*Math.sin(t)),x=V3(0,1,0).addScaledVector(y,-y.y).normalize(),z=x.clone().cross(y);return new THREE.Matrix4().makeBasis(x,y,z).setPosition(u,.0051,w)},MVA=()=>TALL?MVE(-.470,-.090,Math.PI/2):MVE(-.050,-.350,.10);
const PRE=V3(-.255,LCR,.245); // la pesa, esperando en la mesa
const fuerza=(b,v)=>{for(const q of BODIES)for(let o=q.g;o;o=o.parent){if(o===DIS)break;if(o===b){q.mov=v;break}}};
// lo que cambia con la parte y con la ventana de medida
function coloca(){const p=S.p,on=MED.on;GIR.position.set(PX[p],0,PZE[p]);BAS.rotation.y=p?0:RHO;(p?MVA():MVI).decompose(VAR.position,VAR.quaternion,VAR.scale);SUE.visible=ZOC.g.visible=REG.visible=!p&&!on;for(const g of[PTA,ADP.g,...ALI.todo.map(o=>o.g||o)])g.visible=!!p&&!on;VAR.visible=PES.visible=CRO.B.g.visible=!on;
 CRO.B.g.position.set(p?-.115:-.030,0,p?.348:.300);CRO.B.g.rotation.y=p?-.20:-.12;fuerza(CAB,!!p);D.gg=null}
function wSync(){HILOS.pon();const p=S.p,on=MED.on,X=PX[p],r=HP.r+.00045,a=on?(S.q===1?Math.PI/2:-Math.PI/2):D.a;
 CAB.rotation.y=on?0:-D.ph;EJE.rotation.z=on?0:D.pi;DIS.rotation.y=a;uDI.uGi.value=a;{const c=on?1:Math.cos(D.ph),q=on?0:Math.sin(D.ph);luzD(uDI.uEo,c,q);luzD(uDI.uEi,-c,-q)}const b=Math.abs(D.dv);uDI.uNi.value=on?1:cl(1.25-b*3,0,1);
 // de prisa, la lengüeta se ve como un arco borroso
 {const f=!on&&b>.30;FLG.g.visible=!f;FAN.m.visible=f;if(f){FAN.u.uA.value=a%TAU;FAN.u.uW.value=Math.min(6.4,b*1.6);FAN.u.uK.value=1}}
 const ye=XHI-.0040+PAS*D.u;HEL.pon(on?0:D.u,p?-Math.PI/2:0);HNU.visible=HSE.visible=HLg.m.visible=false;
 if(!on){if(!p){const x=X+ye,y=-H0+D.y+LCR,z=PZE[0]+r,s=D.sl;PES.position.set(x,y,z);PES.rotation.y=0;HLg.m.visible=HNU.visible=true;const l=s>.002;HSE.visible=l;HLg.pon(W1.set(x+(l?.0084:0),y-(l?0:.0006),z),W2.set(x,YE,z));if(l){HSE.position.set(x+.0042,y,z);HSE.scale.y=s/2}HNU.position.set(x,y-.0004,z);uSU.uP.value.set(x,D.y,z)}
  else{// cuerda: el tramo del que se tira, hacia delante
   const q=D.e===12||D.e===13;if(q){const l=.05+(UT-D.u)*TAU*HP.r,o=D.e===13?D.cu-l:0;W1.set(X+ye,YE+r,0).addScaledVector(DCU,o);W2.copy(W1).addScaledVector(DCU,l);HLg.m.visible=HNU.visible=true;HLg.pon(W1,W2);HNU.position.copy(W2)}
   // pesa: de la mesa a la ranura de atrás, y con el eje cuando está colgada
   const H=W1.set(-HP.rs,.00455,0).applyAxisAngle(EZ,D.pi).applyAxisAngle(EYY,-D.ph).add(W2.set(X,YE,0));if(D.c>=1){PES.position.copy(H);PES.rotation.y=-D.ph}else if(D.c<=0){PES.position.copy(PRE);PES.rotation.y=.6}else{const u=ease(D.c),v=1-u,k=[v*v*v,3*v*v*u,3*v*u*u,u*u*u],P=[PRE,W2.set(PRE.x,YE+.075,PRE.z),V3(H.x,H.y+.09,H.z+.0425),H.clone()];PES.position.set(0,0,0);P.forEach((q,i)=>PES.position.addScaledVector(q,k[i]));PES.rotation.y=.6*v}
   if(D.gg!==D.g){D.gg=D.g;cables(X+XD,ZF+(ZH-ZF)*ease(D.g))}}}
 CHR.set(CR.txt);LED.set(GA.bien?(D.ar&&D.t1>=0&&D.tm>D.t1?Math.min(9.999,D.tm-D.t1):S.tr).toFixed(3):GA.txt);PVG.modo(GA.e.m);if(AUGON)augStep()}
// luz que llega a una cara vertical que mira hacia x, z, sin nada delante; al otro lado del disco, algo más de la que devuelve la sala
const LJ=BAKE.J||[{d:V3(0,1,0),c:BAKE.E0}],luzD=(u,x,z)=>{const e=[0,0,0];for(const q of LJ){const c=q.d.x*x+q.d.z*z;if(c>0)for(let i=0;i<3;i++)e[i]+=q.c[i]*c}const m=Math.max(...e),k=Math.max(1,.84*BAKE.E0[0]/Math.max(m,1e-4)),l=(e[0]+e[1]+e[2])/3;u.value.set(...e.map((v,i)=>(v*.45+l*[1.045,1,.945][i]*.55)*k*.94))};
const EZ=V3(0,0,1),EYY=V3(0,1,0),DCU=V3(.06,-.10,1).normalize();
function applyState(){entra();invalidate()}
function reinicio(){const p=S.p;S=initState();applyState();if(p)vista();mcSync()}
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;const p=Math.round(f('p',0,1,0));S={p,h:f('h',HMN,HMX,.6),t:f('t',0,99,0),tp:f('tp',0,99,0),tr:0,r:Math.round(f('r',0,1,0)),q:Math.round(f('q',0,3,0)),x0:f('x0',-14,14,-6),x3:f('x3',-20,20,-8),s1:f('s1',0,112,33),s2:f('s2',0,112,59)};if(p){applyState();vista()}} // primero se coloca cada cosa en su sitio y luego se encuadra

/* ================= vistas de partida y piezas que se manejan ================= */
const VWP=[{S:[-.20,.17],T:[-.20,.17],P:[-.20,.17]},{S:[-.52,.35],T:[0,.50],P:[-.52,.35]}],VW=Object.assign({},VWP[0]);
SCN.piv=()=>S.p?[PX[1],0,.03,.40]:[PX[0]+.06,PZE[0],-H0,.38];
function vista(){Object.assign(VW,VWP[S.p]);SCN.ty=S.p?.12:-.19;mcSync();touched=false;fly=null;zb=null;FOC=null;DESK.pts=null;DESK.res=null;if(S.p)DISP={c:true,p:false,t:TALL};if(DESK.ready)camReset();invalidate()}
// los recuadros, en columna arriba a la izquierda también en la parte II: en fila, abajo, taparían el calibre y la regla. Al llegar los tipos de letra el motor vuelve a elegir (core.js, deskReady), y aquí se repite
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>setTimeout(()=>{if(S.p&&!touched)vista()},0));
SCN.ty=-.19;function layout(){MCT().decompose(CAL_T.position,CAL_T.quaternion,CAL_T.scale);coloca();mide();wSync()}
const PV=(x,y,z)=>V3(PX[S.p]+x,YE+y,PZE[S.p]+z),agH=o=>({grab(h){const n=V3(Math.sin(az),0,Math.cos(az)),p=planePt(n,h.point);if(!p||S.p||D.e===3)return null;let y=p.y,v=S.h;return {move(){const q=planePt(n,h.point);if(!q)return;v+=q.y-y;y=q.y;setH(v)},end(){}}},dbl:o});
const KEYS={pes:Object.assign(agH(()=>[PES.position.clone().add(V3(.02,-.09,0)),.34,-.30,.14]),{tap(){if(S.p)principal()}}),reg:{dbl:()=>[V3(RGX-.02,-H0+S.h,RGZ),.40,-.10,.10]},
 dis:{dbl:()=>[PV(XD,0,0),.62,S.p?.55:.45,.18]},tam:{dbl:()=>[PV(XHI,0,0),.30,-.60,.16]},cab:{dbl:()=>[PV(0,-.01,0),.36,-.20,.14]},eje:{dbl:()=>[PV(-.14,0,0),.42,-.30,.18]},cnt:{dbl:()=>[PV(XCO,0,0),.34,-.45,.20]},bas:{dbl:()=>[V3(PX[S.p]-.07,.03,PZE[S.p]),.55,-.30,.45]},var:{dbl:()=>S.p?[V3(-.28,.01,-.355),.42,-.30,.60]:[PV(-.142,-.01,.01),.32,-.40,.18]},
 pfr:{tap:aCero,des:1,dbl:()=>KEYS.pf.dbl()},pfm:{tap:modoP,des:1,dbl:()=>KEYS.pf.dbl()},cr0:{tap(){CR.toca(0)},des:1,dbl:()=>KEYS.chr.dbl()},cr1:{tap(){CR.toca(1)},des:1,dbl:()=>KEYS.chr.dbl()},cr2:{tap(){CR.toca(2)},des:1,dbl:()=>KEYS.chr.dbl()},
 pf:{tap:()=>medir(),des:1,dbl:()=>[V3(PTA.position.x,YH-.03,PTA.position.z),.44,-.10,.16]},chr:{dbl:()=>[CRO.B.g.position.clone().add(V3(0,.01,0)),.24,0,.95]},cal:{tap(){MED.show()},dbl:false},rgl:{tap(){MED.show()},dbl:false}};
tag(PSB,'pes');tag(RB,'reg');tag(DB,'dis');tag(FLG,'dis');tag(CB,'cab');tag(EB,'eje');tag(CNB,'cnt');tag(BB,'bas');tag(VB,'var');tag(PFB,'pf');tag(CRO.B,'chr');tag(RGB,'rgl');
{const q=(G,k,g,m)=>{const e=new THREE.Mesh(g,new THREE.MeshBasicMaterial({visible:false}));if(m)e.applyMatrix4(m);e.userData={k,pick:true,noFit:true,noFis:true};G.add(e)};q(PES,'pes',new THREE.CylinderGeometry(.018,.018,.150,12,1).translate(0,-.066,0));q(EY,'tam',new THREE.CylinderGeometry(HP.r,HP.r,LTB,24,1).translate(0,XTB+LTB/2,0))}
const HLG={pes:[PSB],pf:[PFB]};
// el giróscopo da la vuelta entera y la puerta se aparta: el encuadre lo tiene en cuenta
DESK.more=()=>{const o=[];if(!S.p){o.push(V3(PX[0]+XHI+.012,-H0,PZE[0]+.05),PV(XD,.152,0));return o}const c=(R,y)=>{for(let i=0;i<16;i++)o.push(V3(PX[1]+R*Math.cos(i*Math.PI/8),y,R*Math.sin(i*Math.PI/8)))};c(.286,YE);c(.200,YE+.110);c(.150,YE+.150);c(.275,.118);o.push(V3(PX[1]+XD-.095,.225,ZF),V3(PX[1]+XD+.095,.225,ZF),V3(PX[1]+XD,0,ZF+.036));return o};
/* ================= la regla, de cerca, y las pantallas ================= */
const fig=(t,el,c)=>{const g=document.createElement('figure');if(c)g.className=c;g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const FNDR=new THREE.Color('#dfe6ea'),RZ1=rz('La base de la pesa, delante de la regla','r1'),PIN=mkPin('pinL','','La regla, el cronómetro y el contador de la puerta, de cerca',{cls:'lect fix',draw(br){if(S.p)return;const v=AG.visible;AG.visible=false;drawOrtho(rectIn(RZ1,br),V3(RGX+.0065,-H0+S.h+.0008,RGZ+.0100),V3(0,0,-1),V3(0,1,0),0.0500,{near:.036,far:.012,bg:FNDR,e:['y',V3(RGX,-H0+.0002,RGZ),.001,1.2]});AG.visible=v}});
PIN.el.append(fig('Pesa: altura <i>h</i> (mm)',RZ1,'f1'),fig('Contador <i>t<sub>R</sub></i> (s)',LED.dom(),'f2'),fig('Cronómetro <i>t</i>',CHR.dom(),'f1'),fig('Cronómetro <i>t<sub>P</sub></i>',CHR.dom(),'f2'));

/* ================= ventana de medida: las piezas del giróscopo, con la regla de acero y con el calibre ================= */
// Con el disco parado. En cada una, el punto O desde el que se cuentan los milímetros de la imagen, hacia dónde se mira (d) y hacia dónde queda la derecha (r); n y f: lo que se dibuja por delante y por detrás
const CAL_d=new THREE.Group();SC.add(CAL_d);const VJ=PATA-9,DM_=HP.R*1000,CORD=Math.sqrt(DM_*DM_-6.6*6.6),EJC=new THREE.Mesh(new THREE.CircleGeometry(.0040,32).rotateY(-Math.PI/2),GM.eje);SC.add(EJC);EJC.visible=false;EJC.userData.noFit=true;
const PZ=[
 {k:'R',t:'El diámetro del disco, con la regla',c:'Los dos bordes del disco, ampliados',O:()=>PV(XD+HP.d/2,0,0),d:V3(-1,0,0),r:V3(0,0,-1),n:.12,f:.03,l:1.38,v:{w:292,h:128,cx:0,cy:-6,lim:[-200,200,-140,140]},z:()=>[[-CORD,-10.6],[CORD,-10.6]],s:'x0',a:-14,b:14,g:()=>-CORD},
 {k:'d',t:'La anchura del disco, con el calibre',c:'Detalle del nonio',O:()=>PV(XD,HP.R,0),d:V3(0,0,-1),r:V3(1,0,0),n:.14,f:.03,v:{w:150,h:98,cx:34,cy:20,lim:[-80,190,-70,100]},s:'s1',m:()=>HP.d*1000,g:()=>-HP.d*500},
 {k:'r',t:'El diámetro del tambor, con el calibre',c:'Detalle del nonio',O:()=>PV(XTB+.013,0,0),d:V3(1,0,0),r:V3(0,0,1),n:.0145-FTB-.0012,f:.05,l:1.15,v:{w:160,h:110,cx:28,cy:14,lim:[-80,190,-70,115]},s:'s2',m:()=>HP.r*2000,g:()=>-HP.r*1000},
 {k:'r*',t:'De la ranura de atrás al pivote, con la regla',c:'La ranura y el pasador del pivote, ampliados',O:()=>PV(-HP.rs,0,.0375),d:V3(0,0,-1),r:V3(1,0,0),n:.02,f:.075,v:{w:330,h:120,cx:135,cy:2,lim:[-60,340,-110,90]},z:()=>[[0,-4],[HP.rs*1000,-4]],s:'x3',a:-20,b:20,g:()=>0}];
const VO={w:292,h:128,cx:0,cy:-6,lim:[-200,200,-140,140],zm:16,hit(m,tol,t){const P=PZ[S.q],k=P.s,g=P.g(),b=(a,c,d,e)=>m[0]>a-tol&&m[0]<c+tol&&m[1]>d-tol&&m[1]<e+tol;
  if(P.m){const u=m[0]-g,v=m[1]-VJ,s=S[k],q=(a,c,d,e)=>u>a-tol&&u<c+tol&&v>d-tol&&v<e+tol;if(q(s-1.7,s+40,-8,20)||q(s,s+13,-PATA,-8)||q(s-6,s,19,34)||t&&q(s-2,s+40,-PATA-5,34)){const o=s-m[0];return {cur:'ew-resize',move(w){setM(w[0]+o)}}}return null}
  const y=S.q?0:-6.6;if(b(g+S[k]-6,g+S[k]+306,y-25,y)){const o=S[k]-m[0];return {cur:'ew-resize',move(w){setM(w[0]+o)}}}return null}};
function setM(v){const P=PZ[S.q],k=P.s;v=P.m?cl(v,P.m(),112):cl(v,P.a,P.b);if(v===S[k])return;S[k]=v;mide();sig()}
function verQ(i){if(i===S.q)return;S.q=i;Object.assign(VO,PZ[i].v);for(const z of MED.el.querySelectorAll('.vnz')){z._z=1;z._px=z._py=0}MED.el.dataset.q=i;mide();wSync();V.home();sig()}
// la regla y el calibre, en su pieza; al cerrar, en la mesa
function mide(){const on=MED.on,P=PZ[S.q],O=P.O(),U=V3(0,1,0),z=P.r.clone().cross(U),m=new THREE.Matrix4().makeBasis(P.r,U,z),cal=on&&!!P.m,par=cal?CAL_d:CAL_T;if(CAL.parent!==par)par.add(CAL);calSet(cal?S[P.s]:24);CAL_T.visible=RGG.visible=!on;
 if(cal){m.setPosition(O.clone().addScaledVector(P.r,mm(P.g())).addScaledVector(U,mm(VJ)).addScaledVector(z,-.0015));m.decompose(CAL_d.position,CAL_d.quaternion,CAL_d.scale)}else if(on){RGG.visible=true;m.setPosition(O.clone().addScaledVector(P.r,mm(P.g()+S[P.s])).addScaledVector(U,S.q?0:-.0066).addScaledVector(z,S.q?.0002:.0010));m.decompose(RGG.position,RGG.quaternion,RGG.scale)}
 if(!on)MRG().decompose(RGG.position,RGG.quaternion,RGG.scale);EJC.visible=on&&S.q===2;EJC.position.copy(PV(XTB+FTB+.0016,0,0))}
const FNDV=new THREE.Color('#aebcc6'),mvW=(q,cx,cy,sx)=>{const P=PZ[S.q],U=V3(0,1,0);drawOrtho(q,P.O().addScaledVector(P.r,mm(cx)).addScaledVector(U,mm(cy)),P.d,U,mm(sx),{near:P.n,far:P.f,bg:FNDV})};
var MED=ventana({title:PZ[0].t,cls:'pzs',html:'<div class="zg"><div class="zi" role="img" aria-label="La pieza que se mide, con la regla o el calibre"><div class="mk"></div><div class="mk m2"></div></div><figure class="nz"><figcaption class="cp"></figcaption><div class="vv"><div class="vnz v1" role="img" aria-label="Una parte de la imagen, ampliada"></div><div class="vnz v2" role="img" aria-label="Otra parte de la imagen, ampliada"></div></div></figure></div>',
 open(){MED.el.dataset.q=S.q;Object.assign(VO,PZ[S.q].v);coloca();mide();wSync();V.home();SNM.toma('suelo',.07,{r:2.3});sig()},close(){coloca();mide();wSync();sig()},resize(){V.clamp()},
 draw(br){BAKE.mueve();AG.visible=false;const P=PZ[S.q],ro=uL.uRoom.value;uL.uRoom.value=P.l||1;const g=V.geo(),mk=MED.el.querySelectorAll('.mk'),A=[];CALU.uFr.value=P.m?1:0;mvW(rectIn($('.pzs .zi'),br),V.cx,V.cy,g.sx);
  if(P.m){const e=$('.pzs .v1'),r=nzRect(e.clientWidth||1,e.clientHeight||1,S[P.s]);A.push([e,P.g()+r.x,VJ+r.y,r.sx])}else P.z().forEach(([x,y],i)=>{const e=$('.pzs .v'+(i+1)),w=e.clientWidth||1,h=e.clientHeight||1;A.push([e,x,y,Math.max(22,18*w/h)])});
  A.forEach(([e,x,y,sx],i)=>{const q=rectIn(e,br),z=e._z||1,sy=sx*q.h/Math.max(1,q.w);mvW(q,x+(e._px||0)*sx,y-(e._py||0)*sy,sx/z);const [a,b]=V.px(x-sx/2,y+sy/2);mk[i].style.cssText='left:'+a.toFixed(1)+'px;top:'+b.toFixed(1)+'px;width:'+(sx*g.k).toFixed(1)+'px;height:'+(sy*g.k).toFixed(1)+'px'});mk[1].style.display=A.length>1?'':'none';CALU.uFr.value=0;uL.uRoom.value=ro;AG.visible=AUGON}});
const V=visor($('.pzs .zi'),VO);for(const k of['.v1','.v2'])zoomable($('.pzs '+k),invalidate);

MC.push(()=>{const P=PZ[S.q];for(const [k,t] of[['.pzs .cp',P.c],['.pzs h3',P.t]]){const c=$(k);if(c._t!==t){c._t=t;c.textContent=t}}});

/* ================= los vectores (vista añadida: en el laboratorio no se ven) ================= */
// Negra, el peso; naranja, la tensión del hilo; azul, el momento de la fuerza; verde, el momento angular del disco, a lo largo del eje; amarilla, la velocidad angular de precesión, en el eje vertical
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;SC.add(AG);RF.hide.push(AG);
const mkA=(()=>{const sh=new THREE.CylinderGeometry(1,1,1,14,1).translate(0,.5,0),hd=new THREE.ConeGeometry(1,1,18,1).translate(0,.5,0);return c=>{const mt=new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,depthTest:false,transparent:true}),g=new THREE.Group(),a=new THREE.Mesh(sh,mt),b=new THREE.Mesh(hd,mt);for(const q of[a,b]){q.renderOrder=40;q.frustumCulled=false;q.raycast=()=>{};g.add(q)}AG.add(g);return {g,a,b}}})();
const A_P=mkA(dk()?'#e8edf2':'#1c2733'),A_F=mkA('#f0781c'),A_M=mkA('#1f6fd0'),A_L=mkA('#1f9d55'),A_W=mkA('#e0a21a');
const setArr=(o,p,d,r,hm)=>{const l=d.length();o.g.visible=l>.0015;if(!o.g.visible)return;const h=Math.min(hm,l*.6);o.g.position.copy(p);o.g.quaternion.setFromUnitVectors(V3(0,1,0),d.clone().divideScalar(l));o.a.scale.set(r,l-h,r);o.b.position.y=l-h;o.b.scale.set(r*3,h,r*3)};
function augStep(){const p=S.p,O=PV(0,0,0),k=.16,mg=MPg*GR,c=PES.position,on=p?D.c===1:D.e!==2,cae=!p&&D.e===1,T=!p&&on?mg-(cae?MPg*acel():0):0;setArr(A_P,c.clone().add(V3(0,-LCR+.006,0)),V3(0,-mg*k,0),p?.0022:.0034,p?.018:.028);setArr(A_F,c.clone().add(V3(0,.020,0)),V3(0,T*k,0),.0034,.028);
 const x=V3(Math.cos(D.ph),0,Math.sin(D.ph)),u=V3(-Math.sin(D.ph),0,Math.cos(D.ph));
 if(!p){setArr(A_M,PV(XF+.012,.014,0),V3(cae||D.e===0?T*HP.r*7:0,0,0),.0030,.024);setArr(A_L,PV(XF+.012,-.014,0),V3(HP.I*D.w*1.5,0,0),.0030,.024);A_W.g.visible=false;return}
 setArr(A_M,O,u.clone().multiplyScalar(D.c===1&&(D.e===5||D.e===0)?MST*.80:0),.0024,.020);setArr(A_L,O.clone().addScaledVector(x,XF+.006),x.clone().multiplyScalar(HP.I*D.w*.26),.0024,.020);setArr(A_W,O.clone().add(V3(0,.150,0)),V3(0,D.e===5?-OMP()*.26:0,0),.0024,.018)}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
const IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',IS='<svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><path d="M6 1.300 V12 M1.800 8 L6 12.300 L10.200 8" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',IG='<svg width="16" height="13" viewBox="0 0 16 13" aria-hidden="true"><path d="M1.600 6 C1.600 2.200 14.400 2.200 14.400 6 C14.400 9.800 5.600 10.400 3.200 8.200" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/><path d="M2.600 11.300 L2.900 7.900 L6.300 8.400" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',IP='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M3 1.500 V10.500 M8 1.500 V10.500" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
partes([['I','momento de inercia'],['II','precesión']],()=>S.p,i=>{if(MED.on)MED.hide();setPart(i)});
{const lb=(row,t)=>{const l=document.createElement('span');l.className='lab';l.textContent=t;row.prepend(l);return row},a=lb(mcTabs([[0,'×1'],[1,'×4']],()=>S.r,setR,'Velocidad de la imagen'),'Velocidad'),b=mcTabs(PZ.map((P,i)=>[i,i===3?'<i>r</i>*':'<i>'+P.k+'</i>']),()=>S.q,verQ,'Lo que se mide');MC.push(()=>{const on=MED.on;a.style.display=on?'none':'';b.style.display=on?'':'none'})}
const bt2=[{h:'Tirar de la cuerda',on:()=>{ayVe('tam');tirar()},off:()=>D.e>=10||lento()},{h:'Medir <i>t<sub>R</sub></i>',on:()=>{ayVe('pf');medir()},off:()=>D.e!==0||D.go||D.w<.5}];
{const l=mcSl(()=>MED.on?(P=>({l:()=>P.m?'Abertura':'Regla',n:P.m?'Abertura del calibre':'Posición de la regla',a:P.m?Math.floor(P.m())-1:P.a,b:P.m?112:P.b,s:P.m?.05:.1,f:P.m?.05:.1,g:()=>S[P.s],w:setM}))(PZ[S.q]):S.p?null:{l:()=>'Altura <i>h</i>',n:'Altura de la pesa',a:HMN,b:HMX,s:.001,f:.001,g:()=>S.h,w:setH,hl:'pes'}),d=document.createElement('div');d.className='dos';l.parentNode.classList.add('dob');{const t=l.querySelector('span');if(t&&!t.innerHTML)t.innerHTML='Altura <i>h</i>'} /* al abrir en la parte II aún no tiene rótulo, y la fila salía más baja */ for(const o of bt2){const b=document.createElement('button');b.type='button';b.className='mmbtn ext';b.innerHTML=o.h;b.onclick=o.on;d.appendChild(b);MC.push(()=>{const f=!!o.off();if(b.disabled!==f)b.disabled=f;b.style.visibility=o===bt2[0]&&lento()?'hidden':''})} /* con el disco ya lento, el botón de abajo es el que tira de la cuerda: este no se repite */ l.parentNode.appendChild(d);MC.push(()=>{d.style.display=S.p&&!MED.on?'':'none'})}
mcActs([{go:true,h:()=>MED.on?IB+'<span>Volver</span>':!S.p?IS+'<span>Soltar</span>':lento()?IG+'<span>Tirar de la cuerda</span>':D.e===5||D.e===6?IP+'<span>Parar</span>':D.ct&&!D.go?IG+'<span>Soltar el eje</span>':IS+'<span>Colgar la pesa</span>',on(){if(MED.on){MED.hide();return}if(!S.p)ayVe('pes');else if(lento())ayVe('tam');else if(D.e<5)ayVe(D.ct&&!D.go?'eje':'pes');principal()},off:()=>!MED.on&&S.p===1&&(D.e>=6||!!D.go)},{h:()=>'<span>Medir piezas</span>',on:()=>MED.show(),off:()=>MED.on}]);
/* ================= sonidos ================= */
// El disco gira sobre rodamientos y apenas se oye: solo, deprisa y de cerca, un soplo muy leve. Suenan la pesa al llegar al suelo y al engancharse, y las teclas
SNM.voz('giro',vozSoplo(.9,620));SNM.vol=1.8;SNM.ini();
//@@FILE ayu.js
const API={AYU,AYZ,GA,CR,PVG,TEC,aCero,modoP,LUZ,D,MED,V,HP,PZ,GM,GIR,CAB,EJE,DIS,DB,TB,CB,EB,CNB,BB,VB,VAR,PES,PSB,REG,PTA,ALI,CRO,FAN,FLG,HEL,HLg,SUE,ZOC,PFB,RB,setH,setPart,setR,setM,verQ,soltar,tirar,medir,colgar,vuelve,acel,OMP,wSync,coloca,LED,SNM,applyState,vista,H0,YE,PX};
LNG.mas({'El giróscopo':'The gyroscope','momentos':'torques','Parte':'Part',': momento de inercia':': moment of inertia',': precesión':': precession','Velocidad':'Speed','Pesa: altura':'Weight: height','Altura':'Height','Soltar':'Release','Colgar la pesa':'Hang the weight','Soltar el eje':'Release the axle','Parar':'Stop','Tirar de la cuerda':'Pull the cord','Medir':'Measure','Medir piezas':'Measure parts','Volver':'Back','Abertura':'Opening','Regla':'Ruler','Contador':'Counter','Cronómetro':'Stopwatch','El diámetro del disco, con la regla':'Diameter of the disc, with the ruler','La anchura del disco, con el calibre':'Width of the disc, with the caliper','El diámetro del tambor, con el calibre':'Diameter of the drum, with the caliper','De la ranura de atrás al pivote, con la regla':'From the rear groove to the pivot, with the ruler','Los dos bordes del disco, ampliados':'Both edges of the disc, enlarged','Detalle del nonio':'Vernier detail','La ranura y el pasador del pivote, ampliados':'The groove and the pivot pin, enlarged'});LNG.ini();
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({pes:()=>!S.p,pf:1});
