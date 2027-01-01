/* ================= estado y física ================= */
// Parte 1: el eje está sujeto; una pesa cae desde una altura h y su hilo, que sale del tambor por delante, hace girar el disco. Parte 2: el eje está libre; se tira de una cuerda, que sale del tambor por arriba, y con la pesa colgada en la ranura de atrás el giróscopo precesa, en el sentido de las agujas del reloj visto desde arriba
const GR=9.80,MPg=.070,TAU=2*Math.PI,HMN=.20,HMX=.80,VEL=[1,4],MST=MPg*GR*HP.rs,ITR=.078,WLE=TAU*2.2,WFI=TAU*1.5,TNU=9,UT=4.6,BEA=Math.asin((YE-YH)/(HP.R+.0125)),
 CXA=-24,CXB=36,TOX=.25,MCP=2*HP.I/(HP.R*HP.R)*XD/-XCO,TPA=22.2*DEG,TPD=24.6*DEG; // MST: momento de la pesa; ITR: inercia al cabecear; WLE: más lento, el disco ya no sirve para medir; WFI: tan lento, el eje se vendría abajo y la mano lo sujeta; TNU: lo que tarda en apagarse el cabeceo del principio, por el roce del pivote (s); UT: vueltas de cuerda de las que se tira; BEA: ángulo en que la lengüeta corta el haz; CXA, CXB: de dónde a dónde se mueve el contrapeso, desde el sitio en el que equilibra al disco, hacia el pivote (mm); TOX: con menos que eso, el roce del pivote mantiene quieto el eje; MCP: masa del contrapeso (kg); TPA, TPD: lo que se puede inclinar el eje hacia el contrapeso y hacia el disco, hasta apoyarse en el borde del bloque de la cabeza
const LAB={c:COD.c||''},SESV=1,gau=()=>Math.sqrt(-2*Math.log(1-rnd()*.99999))*Math.cos(TAU*rnd());
// p: parte; h: altura de la pesa sobre el suelo (m); t, tp: lo que marca el cronómetro en cada parte (s); tr: lo que marca el contador (s); r: velocidad de la imagen; m: lo que se mide (0, el diámetro del disco; 1, su anchura; 2, el diámetro del tambor; 3, de la ranura al pivote); q: abertura del calibre (mm); x0, x3: dónde está el cero de la regla (mm), en el disco y en el eje; cx: dónde está el contrapeso (mm)
const initState=()=>({p:0,h:.60,t:0,tp:0,tr:0,r:0,m:0,q:33,x0:-6,x3:-8,cx:-14});let S=initState();
// e: en la parte 1, 0, la pesa sujeta con la mano; 1, cayendo; 2, en el suelo; 3, la mano recoge el hilo. En la parte 2, 4, sin equilibrar todavía, con el disco parado y la cuerda enrollada; 0, el eje sujeto o en equilibrio; 5, precesión, que no se para sola; 6, la mano devuelve el eje a su sitio; 10, frena el disco; 11, enrolla la cuerda; 12, tira de ella; 13, la cuerda se va
// y: altura de la pesa; sl: hilo que sobra; w, a: velocidad y ángulo del disco; u: vueltas de cuerda en el tambor; g, gt: puerta, de 0 (apartada) a 1 (junto al disco), y adónde va; c, ct: pesa, de 0 (en la mesa) a 1 (colgada), y adónde va; ph, pi: ángulo de precesión y cabeceo; np: fase del cabeceo; vt: si ya ha dado la primera vuelta, que es la que mide el cronómetro; ar: el contador espera a la lengüeta; su: lo que falta para que la mano suelte el eje (s), pv: lo deprisa que se inclina, co: si la cuerda aún cuelga del tambor
const D={e:0,y:.6,sl:0,T:0,rb:0,ti:0,w:0,a:0,u:0,g:0,gt:0,c:0,ct:0,ph:0,pi:0,np:0,vt:0,ar:0,tm:0,t1:0,go:0,nx:0,cu:0,sw:0,dv:0,su:0,pv:0,co:0};
const acel=()=>MPg*GR*HP.r*HP.r/(HP.I+MPg*HP.r*HP.r),OMP=()=>MST/(HP.I*Math.max(D.w,1)),lento=()=>S.p===1&&D.w<WLE&&D.e<10,sig=()=>{mcSync();invalidate()};
// el contador, que la práctica usa en «dos impulsos», y el cronómetro
const GA=contador('pf',2),CR=cronoV(CRO,'cr',()=>S.p?D.e===5&&!D.vt?[Math.max(0,D.T-D.k0),true]:[S.tp,false]:D.e===1?[Math.max(0,D.T-D.k0),true]:[S.t,false]);
// el gancho al entrar en la ranura
const clinc=(k=1,d=0)=>SNM.toma('pesa',.040*k,{r:1.45,en:d});
/* ----- parte 1 ----- */
const HS=y=>S.h-y;
// El vaivén de la pesa (pende.js): al soltarla y mientras baja, al levantarla del suelo y al pararse arriba. En el suelo se queda donde ha caído. vaS: estaba en el suelo
const VAI=pende(()=>YE+H0-D.y-LCR*.3,{c:.7});let vaS=false;
function cuelga(dt){const s=D.y<=0;if(vaS&&!s)VAI.mece(.0012);vaS=s;if(s){VAI.para();return false}return VAI.paso(dt,D.e===1?.0005:0)}
function suelta(){VAI.mece(.0016);D.e=1;D.T=0;D.y0=S.h;D.k0=gau()*.024;D.k1=gau()*.024;S.t=0;D.sl=0;CR.libre();sig()}
function sube(k){D.e=3;D.T=0;D.y0=D.y;D.s0=D.sl;D.rb=k;D.ti=0;D.Tr=.35+.95*Math.abs(S.h-D.y);D.w=0;sig()}
function soltar(){SNM.abre();if(D.e===3){D.rb=1;return}if(D.e||D.sl||Math.abs(D.y-S.h)>1e-4){sube(1);return}suelta()}
function setH(v){v=cl(v,HMN,HMX);if(v===S.h&&!D.e)return;S.h=v;if(D.e){D.e=0;D.w=0;S.t=0}D.sl=0;sig()}
/* ----- parte 2 ----- */
// El eje se equilibra como en el laboratorio: la mano lo sujeta en horizontal mientras se mueve el contrapeso y, al dejar de moverlo, lo suelta. Si no está en su sitio, el eje se vence hacia el lado cuyo peso hace más momento, tanto más despacio cuanto menos le falta
const equ=()=>D.e===4&&D.su<=0&&!D.pi&&!D.pv&&Math.abs(S.cx)<=TOX;
function setCx(v){v=Math.round(cl(v,CXA,CXB)*10)/10;if(D.e!==4||v===S.cx)return;S.cx=v;D.su=.55;sig()}
function libre(dt,ds){if(CM.on)D.su=Math.max(D.su,.25);if(D.su>0){D.su-=dt;D.pv=0;const q=dt*1.7;D.pi=Math.abs(D.pi)<=q?0:D.pi-Math.sign(D.pi)*q;if(D.pi)D.su=Math.max(D.su,.25);return true}
 const F=MCP*GR*TOX/1000,M=-MCP*GR*S.cx/1000;if(!D.pv&&(Math.abs(M)<=F||M>0&&D.pi>=TPA||M<0&&D.pi<=-TPD))return false;
 const n=Math.max(1,Math.ceil(ds/.008)),h=ds/n;for(let i=0;i<n;i++){D.pv+=(M*Math.cos(D.pi)-Math.sign(D.pv||M)*F*.6-D.pv*.012)/ITR*h;D.pi+=D.pv*h;const t=D.pi>TPA?TPA:D.pi<-TPD?-TPD:0;if(t){D.pi=t;const v=Math.abs(D.pv);if(v>.10)SNM.toma('pesa',.030*cl(v,.2,1.4),{r:.86,ag:2600});D.pv=v>.16?-D.pv*.16:0;if(!D.pv)break}}return true}
function tirar(){SNM.abre();if(D.e>=10||D.e===4&&!equ())return;if(D.e===4){Object.assign(D,{e:12,T:-.55,co:1,wf:TAU*(9.7+1.6*rnd())});S.tr=S.tp=0;sig();return}D.go=0;D.ct=0;D.ar=0;S.tr=0;S.tp=0;if(D.e===5||D.ph){vuelve();D.nx=1}else{D.e=10;D.T=0}sig()}
function medir(){SNM.abre();if(D.e!==0)return;D.go=0;D.gt=1;if(!GA.bien)GA.modo(GA.der);GA.cero();D.ar=1;D.tm=0;D.t1=-1;S.tr=0;sig()}
// el pulsador de la puerta y su conmutador
function aCero(){SNM.abre();TEC.toca(PVG.t);SNM.tecla(1.2);GA.cero();S.tr=0;D.tm=0;D.t1=-1;D.ar=GA.bien&&D.e===0&&D.g===1&&D.w>.5?1:0;sig()}
function modoP(i=(GA.e.m+1)%PVG.n){SNM.abre();SNM.tecla(1.2);GA.modo(i);D.tm=0;D.t1=-1;S.tr=0;D.ar=GA.bien&&D.e===0&&D.g===1&&D.w>.5?1:0;sig()}
function colgar(){SNM.abre();if(D.e===4){tirar();return}if(D.e===5){vuelve();return}if(D.e)return;if(lento()){tirar();return}D.gt=0;D.ct=1;D.go=1;D.ar=0;S.tp=0;sig()}
function suelta2(){D.e=5;D.go=0;D.T=0;D.ph=0;D.np=0;D.vt=0;S.tp=0;D.k0=gau()*.05;D.k1=gau()*.05;CR.libre();sig()}
function vuelve(){D.e=6;D.T=0;let d=(TAU-D.ph%TAU)%TAU;if(d>Math.PI)d-=TAU;D.p0=D.ph;D.pd=d;D.Tr=.35+.42*Math.abs(d);if(!D.vt)S.tp=0;sig()}
const principal=()=>S.p?colgar():soltar();
function setR(i){S.r=i;sig()}
function setPart(i){if(i===S.p)return;SNM.abre();S.p=i;entra();CM.sync();vista()}
// al entrar en una parte: en la primera, la pesa sujeta a su altura; en la segunda, la cuerda enrollada, y el eje vencido, si aún no se ha equilibrado; si ya lo está, se tira de la cuerda y la puerta mide
function entra(){VAI.quieto();vaS=false;S.m=S.p?3:S.m===3?0:S.m;Object.assign(D,{e:0,y:S.h,sl:0,T:0,rb:0,ti:0,w:0,a:0,u:0,g:0,gt:0,c:0,ct:0,ph:0,pi:0,ar:0,go:0,nx:0,cu:0,dv:0,np:0,vt:0,su:0,pv:0,co:0});GA.nuevo();CR.libre();if(!S.p){D.u=1.3+D.y/(TAU*HP.r);D.a=-TAU*D.u}else if(Math.abs(S.cx)>TOX)Object.assign(D,{e:4,u:UT,a:-Math.PI/2-TAU*UT,pi:S.cx<0?TPA:-TPD});else{D.e=12;D.u=UT;D.T=-.55;D.wf=TAU*(9.7+1.6*rnd());D.a=-Math.PI/2-TAU*UT}coloca();wSync();LUZ.todo()}
function paso(dt){if(dt<=0)return true;let mv=TEC.paso(dt);if(CR.paso(dt))mv=true;if(CM.paso(dt))mv=true;const ds=dt*VEL[S.r],va=(k,to,v)=>{const d=to-D[k];if(d){D[k]=Math.abs(d)<=v*dt?to:D[k]+Math.sign(d)*v*dt;mv=true}};D.dv=0;const a0=D.a;
 if(!S.p){const r=HP.r;
  if(D.e===0)va('y',S.h,2.4);
  else if(D.e===1){D.T+=ds;const a=acel(),tf=Math.sqrt(2*D.y0/a);D.w=a*Math.min(D.T,tf)/r;if(D.T>=tf){D.y=0;D.e=2;D.T-=tf;S.t=Math.max(.01,Math.round((tf+D.k1-D.k0)*100)/100);suelo(a*tf);sig()}else D.y=D.y0-.5*a*D.T*D.T;mv=true}
  else if(D.e===2){if(D.w>0){const n=Math.min(ds,D.w/30);D.sl+=(D.w-15*n)*n*r;D.w=Math.max(0,D.w-30*ds);mv=true}}
  else if(D.e===3){D.T+=dt;const u=Math.min(1,D.T/D.Tr),k=ease(u);D.y=D.y0+(S.h-D.y0)*k;D.sl=D.s0*(1-Math.min(1,u*4));mv=true;if(u>=1){if(!D.ti)VAI.mece(.0006);D.y=S.h;D.ti+=dt;if(!D.rb){D.e=0;sig()}else if(D.ti>.34)suelta()}}
  D.u=1.3+(D.y-D.sl)/(TAU*r);D.a=-TAU*D.u;if(cuelga(D.e===1?ds:dt))mv=true}
 else{
  if(D.e===12){if(D.T<0){D.T+=dt;mv=true}else{const f=D.wf/TAU,Tp=2*UT/f;D.T=Math.min(Tp,D.T+dt);const x=D.T/Tp;D.w=D.wf*x;D.u=UT*(1-x*x);D.a=-Math.PI/2-TAU*D.u;mv=true;if(x>=1){D.u=0;D.e=13;D.co=0;D.T=0;D.cu=.05+UT*TAU*HP.r}}}
  else{if(D.w>0&&D.e!==11){const k=D.e===10?1:0,w0=D.w;D.w=k?Math.max(0,D.w-dt*150):Math.max(0,D.w-ds*(D.w/HP.tau+.04));if(D.w<.25&&!k)D.w=0;D.a+=(w0+D.w)/2*(k?dt:ds);mv=true}
   if(D.e===4){if(libre(dt,ds))mv=true}
   else if(D.e===13){D.T+=dt;D.cu+=dt*2.6;mv=true;if(D.T>.22){D.e=0;D.cu=0;medir()}}
   else if(D.e===10){D.T+=dt;mv=true;if(!D.w&&D.c===0&&D.T>.2){D.e=11;D.T=0;D.a0=D.a;let d=(-Math.PI/2-TAU*UT-D.a)%TAU;if(d>0)d-=TAU;D.ad=d-TAU*(UT-1)}}
   else if(D.e===11){D.T+=dt;const u=Math.min(1,D.T/1.15);D.a=D.a0+D.ad*ease(u);D.u=UT*ease(u);mv=true;if(u>=1){D.u=UT;D.a=-Math.PI/2-TAU*UT;D.e=12;D.T=-.18;D.wf=TAU*(9.7+1.6*rnd())}}
   // al soltar el eje, baja un poco y cabecea a la vez que empieza a girar: la solución exacta para un disco rápido, con el cabeceo que se apaga despacio. Sigue dando vueltas, cada vez algo más deprisa, porque el disco se va frenando
   else if(D.e===5){const n=Math.max(1,Math.ceil(ds/.01)),h=ds/n,O=OMP(),wn=HP.I*D.w/ITR,A=Math.min(.075,MST*ITR/Math.pow(HP.I*D.w,2));for(let i=0;i<n;i++){D.T+=h;D.np+=wn*h;const q=1-Math.exp(-D.T/TNU)*Math.cos(D.np),dp=O*q*h;D.pi=A*q;D.ph+=dp;if(!D.vt&&D.ph>=TAU){D.vt=1;S.tp=Math.max(.01,Math.round((D.T-(D.ph-TAU)/dp*h+D.k1-D.k0)*100)/100);sig()}}if(D.vt&&D.ph>=TAU*2)D.ph-=TAU;if(D.w<WFI)vuelve();mv=true}
   else if(D.e===6){D.T+=dt;const u=Math.min(1,D.T/D.Tr);D.ph=D.p0+D.pd*ease(u);mv=true;if(u>=1){D.ph=0;D.e=0;if(D.nx){D.nx=0;D.e=10;D.T=0}sig()}}}
  if(D.e!==5&&D.e!==4&&D.pi){D.pi=Math.max(0,D.pi-dt*.12);mv=true}
  // la puerta y la pesa, cada una por su cuenta
  const g0=D.g,c0=D.c;va('g',D.gt,1/.60);if(!(D.ct&&D.gt===0&&D.g>.35))va('c',D.ct,1/1.05);if(D.c===1&&c0<1)clinc();if(D.c===0&&c0>0)SNM.toma('suelo',.09,{r:1.8});if(D.g!==g0&&(D.g===1||D.g===0))SNM.toma('suelo',.05,{r:2.2});
  if(D.go&&D.g===0&&D.c===1&&!D.pi)suelta2();
  // el contador, en la posición de dos impulsos: del primer corte del haz al siguiente
  if(D.ar&&D.g===1&&D.w>.5&&D.e===0){const p=TAU/D.w;D.tm+=ds;if(D.t1<0)D.t1=((BEA-D.a)%TAU+TAU)%TAU/D.w;if(D.tm>=D.t1+p){D.ar=0;S.tr=Math.min(9.999,Math.max(.001,Math.round((p+gau()*.0004)*1000)/1000));sig()}mv=true}
  // con el conmutador en otra posición: cuenta los pasos de la lengüeta o lo que tapa el haz
  if(!GA.bien&&D.g===1&&D.e===0&&D.w>.5){const n0=Math.floor((a0-BEA)/TAU),n1=Math.floor((D.a-BEA)/TAU),dl=2*Math.asin(.0140/(HP.R+.0125));for(let i=n0;i<n1;i++)GA.corta(0);if(GA.e.m===1&&n1>n0)GA.fin(Math.max(.001,Math.round(dl/D.w*1000)/1000));if(n1>n0)mv=true}else GA.paso(0)}
 D.dv=D.a-a0;{const q=lento()+2*equ();if(q!==D.lt){D.lt=q;mcSync()}}SNM.pon('giro',Math.round(cl(D.w/70,0,1)*60)/60);wSync();return mv}
// la pesa, al llegar al suelo: el golpe y un rebote pequeño
const suelo=v=>{const k=cl(v/.25,.3,1.2);SNM.toma('suelo',.115*k,{r:.95});SNM.toma('pesa',.030*k,{r:.92});SNM.toma('suelo',.030*k,{r:1.15,en:.095});SNM.toma('pesa',.008*k,{r:1.05,en:.095})};
/* ================= todo en su sitio ================= */
// MVI, MVA: la segunda varilla con su nuez, en su soporte y sujetando el eje, o echada en la mesa: el pie toca la mesa y, en el otro extremo, apoyan las cabezas de los dos tornillos
const W1=V3(),W2=V3(),W3=V3(),MVI=MX(PX[0]-.145*Math.cos(RHO),.0262,PZE[0]+DNZ),MVE=(u,w,t)=>{const a=Math.asin((.0099-.0051)/(YE-.0262)),y=V3(-Math.cos(a)*Math.cos(t),Math.sin(a),-Math.cos(a)*Math.sin(t)),x=V3(0,1,0).addScaledVector(y,-y.y).normalize(),z=x.clone().cross(y);return new THREE.Matrix4().makeBasis(x,y,z).setPosition(u,.0051,w)},MVA=()=>TALL?MVE(-.470,-.090,Math.PI/2):MVE(-.050,-.350,.10);
const PRE=V3(-.255,LCR,.245); // la pesa, esperando en la mesa
const fuerza=(b,v)=>{for(const q of BODIES)for(let o=q.g;o;o=o.parent){if(o===DIS)break;if(o===b){q.mov=v;break}}};
// lo que cambia con la parte
function coloca(){const p=S.p;GIR.position.set(PX[p],0,PZE[p]);BAS.rotation.y=p?0:RHO;(p?MVA():MVI).decompose(VAR.position,VAR.quaternion,VAR.scale);SUE.visible=ZOC.g.visible=REG.visible=!p;for(const g of[PTA,ADP.g,...SOL,...ALI.todo.map(o=>o.g||o)])g.visible=!!p;
 CRO.B.g.position.set(p?-.115:-.030,0,p?.348:.300);CRO.B.g.rotation.y=p?-.20:-.12;fuerza(CAB,!!p);D.gg=null}
function wSync(){HILOS.pon();const p=S.p,X=PX[p],r=HP.r+.00045,a=D.a;
 CAB.rotation.y=-D.ph;EJE.rotation.z=D.pi;CNB.g.position.y=mm(S.cx);DIS.rotation.y=a;uDI.uGi.value=a;{const c=Math.cos(D.ph),q=Math.sin(D.ph);luzD(uDI.uEo,c,q);luzD(uDI.uEi,-c,-q)}const b=Math.abs(D.dv);uDI.uNi.value=cl(1.25-b*3,0,1);
 // de prisa, la lengüeta se ve como un arco borroso
 {const f=b>.30;FLG.g.visible=!f;FAN.m.visible=f;if(f){FAN.u.uA.value=a%TAU;FAN.u.uW.value=Math.min(6.4,b*1.6);FAN.u.uK.value=1}}
 const ye=XHI-.0040+PAS*D.u;const kc=!p?0:D.e===4?0:D.co&&D.T<0?ease(1+D.T/.55):1;HEL.pon(D.u,-Math.PI/2*kc);HNU.visible=HSE.visible=HLg.m.visible=false;
 if(!p){const y=-H0+D.y+LCR,gi=D.y>0?1:0,ax=VAI.ax(),az=VAI.az(),xt=X+ye,zt=PZE[0]+r,x=xt+ax*(YE-y),z=zt+az*(YE-y),s=D.sl;PES.position.set(x,y,z);PES.rotation.set(-az*gi,0,ax*gi);HLg.m.visible=HNU.visible=true;const l=s>.002;HSE.visible=l;HLg.pon(W1.set(x+(l?.0084:0),y-(l?0:.0006),z),W2.set(xt,YE,zt));if(l){HSE.position.set(x+.0042,y,z);HSE.scale.y=s/2}HNU.position.set(x,y-.0004,z);uSU.uP.value.set(x+ax*gi*LCR,D.y,z+az*gi*LCR)}
  else{PES.rotation.x=PES.rotation.z=0;// cuerda: el tramo del que se tira, hacia delante
   // antes de tirar, su extremo cuelga por delante del tambor
   const q=D.e===4||D.e===12||D.e===13;if(q){const l=.05+(UT-D.u)*TAU*HP.r,o=D.e===13?D.cu-l:0,a=Math.PI/2*kc,d=kc<1?W3.set(0,-1,0).lerp(DCU,kc).normalize():DCU,c=Math.cos(D.pi),s=Math.sin(D.pi),y=r*Math.sin(a);W1.set(X+ye*c-y*s,YE+ye*s+y*c,r*Math.cos(a)).addScaledVector(d,o);W2.copy(W1).addScaledVector(d,l);HLg.m.visible=HNU.visible=true;HLg.pon(W1,W2);HNU.position.copy(W2)}
   // pesa: de la mesa a la ranura de atrás, y con el eje cuando está colgada
   const H=W1.set(-HP.rs,.00455,0).applyAxisAngle(EZ,D.pi).applyAxisAngle(EYY,-D.ph).add(W2.set(X,YE,0));if(D.c>=1){PES.position.copy(H);PES.rotation.y=-D.ph}else if(D.c<=0){PES.position.copy(PRE);PES.rotation.y=.6}else{const u=ease(D.c),v=1-u,k=[v*v*v,3*v*v*u,3*v*u*u,u*u*u],P=[PRE,W2.set(PRE.x,YE+.075,PRE.z),V3(H.x,H.y+.09,H.z+.0425),H.clone()];PES.position.set(0,0,0);P.forEach((q,i)=>PES.position.addScaledVector(q,k[i]));PES.rotation.y=.6*v}
   if(D.gg!==D.g){D.gg=D.g;cables(X+XD,ZF+(ZH-ZF)*ease(D.g))}}
 CHR.set(CR.txt);LED.set(GA.bien?(D.ar&&D.t1>=0&&D.tm>D.t1?Math.min(9.999,D.tm-D.t1):S.tr).toFixed(3):GA.txt);PVG.modo(GA.e.m);if(AUGON)augStep()}
// luz que llega a una cara vertical que mira hacia x, z, sin nada delante; al otro lado del disco, algo más de la que devuelve la sala
const LJ=BAKE.J||[{d:V3(0,1,0),c:BAKE.E0}],luzD=(u,x,z)=>{const e=[0,0,0];for(const q of LJ){const c=q.d.x*x+q.d.z*z;if(c>0)for(let i=0;i<3;i++)e[i]+=q.c[i]*c}const m=Math.max(...e),k=Math.max(1,.84*BAKE.E0[0]/Math.max(m,1e-4)),l=(e[0]+e[1]+e[2])/3;u.value.set(...e.map((v,i)=>(v*.45+l*[1.045,1,.945][i]*.55)*k*.94))};
const EZ=V3(0,0,1),EYY=V3(0,1,0),DCU=V3(.06,-.10,1).normalize();
function applyState(){entra();CM.sync();invalidate()}
function reinicio(){if(CM.on)CM.hide();const p=S.p;S=initState();applyState();if(p)vista();mcSync()}
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;const p=Math.round(f('p',0,1,0));S={p,h:f('h',HMN,HMX,.6),t:f('t',0,99,0),tp:f('tp',0,99,0),tr:0,r:Math.round(f('r',0,1,0)),m:Math.round(f('m',0,3,0)),q:f('q',18,112,33),x0:f('x0',-14,14,-6),x3:f('x3',-20,20,-8),cx:f('cx',CXA,CXB,-14)};if(p){applyState();vista()}} // primero se coloca cada cosa en su sitio y luego se encuadra

/* ================= medir las piezas, con la regla de acero y con el calibre, en el propio giróscopo (medc.js) ================= */
// En la parte 1, el diámetro del disco, con la regla en su cara de fuera, justo por debajo del eje; su anchura, con el calibre a caballo del borde; y el diámetro del tambor, con el calibre entre el hilo y el disco. En la parte 2, de la ranura de la pesa al pasador del pivote, con la regla por delante del eje. FL(): dónde está la lengüeta, desde arriba y hacia delante; si estorba, el calibre o la regla se ponen algo girados alrededor del eje
const VJ=mm(PATA-9),DM_=HP.R*1000,CORD=Math.sqrt(DM_*DM_-6.6*6.6),KV=()=>2*Math.tan(CAM.fov*Math.PI/360)*CAM.aspect,PV=(x,y,z)=>V3(PX[S.p]+x,YE+y,PZE[S.p]+z),FL=()=>D.a+Math.PI/2,lejosDe=(L,A,g)=>{const e=L.map(b=>Math.min(...A.map(a=>Math.abs(Math.atan2(Math.sin(FL()-a-b),Math.cos(FL()-a-b))))));const i=e.findIndex(v=>v>g*DEG);return L[i<0?e.indexOf(Math.max(...e)):i]},
 GIRD=()=>lejosDe([0,.52,-.52],[1.625,-1.625],25),GIRC=()=>lejosDe([-.61,-.09,.44],[0],29),enR=(x,y)=>V3(mm(x),mm(y),.0008).applyMatrix4(RGG.matrixWorld),reg=(k,a,b)=>({l:()=>'Regla',n:'Posición de la regla',a,b,s:.1,f:.1,g:()=>S[k],w:v=>{v=cl(v,a,b);if(v===S[k])return;S[k]=v;CM.sync();sig()}}),RGI={g:RGG,rest:()=>MRG(),k:'rgl'},AN=()=>CAM.aspect>1,A2=v=>CAM.aspect>1.9?v:0,
 CM=calAqui({esp:.55,open(){if(S.p){D.go=0;if(D.e===5||D.ph)vuelve()}else if(D.e||D.sl||Math.abs(D.y-S.h)>1e-4)sube(0)},listo:()=>(D.e===0||D.e===4)&&!D.ph&&!D.pi&&(S.p===1||!D.sl&&Math.abs(D.y-S.h)<1e-4),P:[
 {rg:RGI,sal:V3(.110,0,0),via:()=>[V3(-.30,.36,.42),V3(.10,.50,.48),V3(.58,.46,.44)],m:()=>{const o=PV(XD+HP.d/2,0,0);return mul(MX(o.x,o.y,o.z,GIRD()),MX(0,0,0,0,Math.PI/2),MX(mm(S.x0-CORD),-.0066,.0010))},v:()=>AN()?[PV(XD+.01,.052,.004),Math.max(.60,.43/KV()),1.42,.16]:[PV(XD+.01,.080,0),.34/KV(),1.42,.16],
  sl:reg('x0',-14,14),ex:[0,1].map(i=>({t:i?'Borde derecho (cm)':'Borde izquierdo (cm)',c:()=>enR(i?2*CORD-S.x0:-S.x0,-4),ancho:.0285,near:.02,far:.012}))},
 {q0:33,a:18,b:112,lo:()=>HP.d*1000,sal:V3(0,.080,0),via:()=>[V3(-.30,.34,.34),V3(.20,.52,.36)],m:()=>{const o=PV(XD,0,0);return mul(MX(o.x,o.y,o.z,GIRC()),MX(-HP.d/2,HP.R+VJ,-.0015))},v:()=>{const o=PV(XD+.018-A2(.016),0,-A2(.005)),b=GIRC(),y=HP.R+.040;return [V3(o.x,o.y+y*Math.cos(b),o.z+y*Math.sin(b)),AN()?Math.max(.38,.285/KV()):.25/KV(),-.32,.62]}},
 {q0:59,a:42,b:112,lo:()=>HP.r*2000,sal:V3(0,.140,0),via:()=>[V3(-.30,.34,.34),V3(.20,.54,.36)],m:()=>{const o=PV(XTB+.0205,0,0);return MX(o.x,o.y+VJ,o.z-HP.r,0,-Math.PI/2)},v:()=>[PV(XTB+.02-A2(.020),.040,.02-A2(.028)),AN()?Math.max(.38,.285/KV()):.25/KV(),-.95,.42]},
 {rg:RGI,sal:V3(0,0,.070),m:()=>{const o=PV(-HP.rs,0,.0377);return MX(o.x+mm(S.x3),o.y,o.z)},v:()=>AN()?[PV(-.125-A2(.050),.050,0),Math.max(.60,.43/KV()),-.05,.16]:[PV(-.128,.050,0),.34/KV(),-.05,.16],
  sl:reg('x3',-20,20),ex:[0,1].map(i=>({t:i?'Pivote (cm)':'Ranura (cm)',c:()=>enR(i?HP.rs*1000-S.x3:-S.x3,-4),ancho:.0285,near:.02,far:.045}))}]});

/* ================= vistas de partida y piezas que se manejan ================= */
const VWP=[{S:[-.20,.17],T:[-.20,.17],P:[-.20,.17]},{S:[-.52,.35],T:[0,.50],P:[-.52,.35]}],VW=Object.assign({},VWP[0]);
SCN.piv=()=>S.p?[PX[1],0,.03,.40]:[PX[0]+.06,PZE[0],-H0,.38];
function vista(){Object.assign(VW,VWP[S.p]);SCN.ty=S.p?.12:-.19;mcSync();touched=false;fly=null;zb=null;FOC=null;DESK.pts=null;DESK.res=null;DISP={c:1,p:false,t:TALL};if(DESK.ready)camReset();invalidate()}
// el encuadre se calcula siempre con los recuadros de medir, también mientras se equilibra el eje: así no cambia al pasar de una cosa a la otra
fitV0=(f=>()=>{const b=document.body.dataset,q=b.eq;delete b.eq;const v=f();if(q)b.eq=q;return v})(fitV0);
// los recuadros, en columna arriba a la izquierda en las dos partes: en fila, abajo, taparían el calibre y la regla. Al llegar los tipos de letra el motor vuelve a elegir (core.js, deskReady), y aquí se repite
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>setTimeout(()=>{if(!touched&&!CM.on)vista()},0));
SCN.ty=-.19;function layout(){MCT().decompose(CAL_T.position,CAL_T.quaternion,CAL_T.scale);coloca();wSync();CM.sync()}
const agH=o=>({mar:1,grab:porGesto({v(h){const n=V3(Math.sin(az),0,Math.cos(az)),p=planePt(n,h.point);if(!p||S.p||D.e===3)return null;let y=p.y,v=S.h;return {move(){const q=planePt(n,h.point);if(!q)return;v+=q.y-y;y=q.y;setH(v)},end(){}}}}),dbl:o});
const KEYS={pes:Object.assign(agH(()=>[PES.position.clone().add(V3(.02,-.09,0)),.34,-.30,.14]),{tap(){if(S.p&&D.e!==4)principal()}}),reg:{dbl:()=>[V3(RGX-.02,-H0+S.h,RGZ),.40,-.10,.10]},
 dis:{dbl:()=>[PV(XD,0,0),.62,S.p?.55:.45,.18]},tam:{dbl:()=>[PV(XHI,0,0),.30,-.60,.16]},cab:{dbl:()=>[PV(0,-.01,0),.36,-.20,.14]},eje:{dbl:()=>[PV(-.14,0,0),.42,-.30,.18]},cnt:{mar:()=>D.e===4&&!CM.on?1:0,grab:porGesto({h(h){const n=V3(0,Math.sin(el),Math.cos(az)*Math.cos(el));if(D.e!==4||CM.on||n.length()<.3)return null;n.normalize();const p=planePt(n,h.point);if(!p)return null;let x=p.x,v=S.cx;return {move(){const q=planePt(n,h.point);if(!q)return;v=cl(v+(q.x-x)*1000,CXA,CXB);x=q.x;setCx(v)},end(){}}}}),dbl:()=>[PV(XCO+mm(S.cx),0,0),.34,-.45,.20]},bas:{dbl:()=>[V3(PX[S.p]-.07,.03,PZE[S.p]),.55,-.30,.45]},var:{dbl:()=>S.p?[V3(-.28,.01,-.355),.42,-.30,.60]:[PV(-.142,-.01,.01),.32,-.40,.18]},
 pfr:{tap:aCero,des:1,dbl:()=>KEYS.pf.dbl()},pfm:{...puertaK(PVG,PTA,MPF,()=>GA.e.m,modoP),des:1,dbl:()=>KEYS.pf.dbl()},cr0:{tap(){CR.toca(0)},des:1,dbl:()=>KEYS.chr.dbl()},cr1:{tap(){CR.toca(1)},des:1,dbl:()=>KEYS.chr.dbl()},cr2:{tap(){CR.toca(2)},des:1,dbl:()=>KEYS.chr.dbl()},
 pf:{tap:()=>medir(),des:1,dbl:()=>[V3(PTA.position.x,YH-.03,PTA.position.z),.44,-.10,.16]},chr:{dbl:()=>[CRO.B.g.position.clone().add(V3(0,.01,0)),.24,0,.95]},...CM.keys};
// el calibre solo se usa en la parte 1: en la 2, el disco no para de girar, y tocarlo no hace nada
for(const k of['cal','csl']){const q=CM.keys[k];KEYS[k]=Object.assign({},q,{tap(){if(!S.p)q.tap()},dbl:()=>S.p?[CAL_T.position.clone().add(V3(TALL?0:.06,.01,TALL?-.06:0)),.42,TALL?.2:-.1,.80]:q.dbl()})}
tag(PSB,'pes');tag(RB,'reg');tag(DB,'dis');tag(FLG,'dis');tag(CB,'cab');tag(EB,'eje');tag(CNB,'cnt');tag(BB,'bas');tag(VB,'var');tag(PFB,'pf');tag(CRO.B,'chr');tag(RGB,'rgl');
{const q=(G,k,g,m)=>{const e=new THREE.Mesh(g,new THREE.MeshBasicMaterial({visible:false}));if(m)e.applyMatrix4(m);e.userData={k,pick:true,noFit:true,noFis:true};G.add(e)};q(PES,'pes',new THREE.CylinderGeometry(.018,.018,.150,12,1).translate(0,-.066,0));q(EY,'tam',new THREE.CylinderGeometry(HP.r,HP.r,LTB,24,1).translate(0,XTB+LTB/2,0))}
const HLG={pes:[PSB],pf:[PFB]};
// el giróscopo da la vuelta entera, la puerta se aparta y, sin equilibrar, el disco queda en alto: el encuadre lo tiene en cuenta
DESK.more=()=>{const o=[];if(!S.p){o.push(V3(PX[0]+XHI+.012,-H0,PZE[0]+.05),PV(XD,.152,0));return o}const c=(R,y)=>{for(let i=0;i<16;i++)o.push(V3(PX[1]+R*Math.cos(i*Math.PI/8),y,R*Math.sin(i*Math.PI/8)))};{const s=Math.sin(TPA),k=Math.cos(TPA);for(let i=-4;i<=4;i++){const v=i*Math.PI/8,q=HP.R*Math.cos(v);o.push(PV(XD*k-q*s+.010*k,XD*s+q*k+.010*s,HP.R*Math.sin(v)))}}c(.286,YE);c(.200,YE+.110);c(.150,YE+.150);c(.275,.118);o.push(V3(PX[1]+XD-.095,.225,ZF),V3(PX[1]+XD+.095,.225,ZF),V3(PX[1]+XD,0,ZF+.036));return o};
/* ================= la regla, de cerca, y las pantallas ================= */
const fig=(t,el,c)=>{const g=document.createElement('figure');if(c)g.className=c;g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const FNDR=new THREE.Color('#dfe6ea'),RZ1=rz('La base de la pesa, delante de la regla','r1'),RZ3=rz('El puntero, delante de la escala de inclinación del eje','r3'),PIN=mkPin('pinL','','La regla, el cronómetro y el contador de la puerta, de cerca',{cls:'lect fix',draw(br){if(S.p){if(D.e===4){const v=AG.visible;AG.visible=false;drawOrtho(rectIn(RZ3,br),V3(PX[1]-.0335,YE,.0178),V3(0,0,-1),V3(0,1,0),.0560,{near:.030,far:.030,bg:FNDR});AG.visible=v}return}const v=AG.visible;AG.visible=false;drawOrtho(rectIn(RZ1,br),V3(RGX+.0065,-H0+S.h+.0008,RGZ+.0100),V3(0,0,-1),V3(0,1,0),0.0500,{near:.036,far:.012,bg:FNDR,e:['y',V3(RGX,-H0+.0002,RGZ),.001,1.2]});AG.visible=v}});
PIN.el.append(fig('Inclinación (°)',RZ3,'f3'),fig('Pesa: altura <i>h</i> (mm)',RZ1,'f1'),fig('Contador <i>t<sub>R</sub></i> (s)',LED.dom(),'f2'),fig('Cronómetro <i>t</i>',CHR.dom(),'f1'),fig('Cronómetro <i>t<sub>P</sub></i>',CHR.dom(),'f2'));

/* ================= los vectores (vista añadida: en el laboratorio no se ven) ================= */
// Roja, el peso; naranja, la tensión del hilo; azul, el momento de la fuerza; verde, el momento angular del disco, a lo largo del eje; morada, la velocidad angular de precesión, en el eje vertical
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;SC.add(AG);RF.hide.push(AG);
const A_P=flecha(AG,'peso'),A_F=flecha(AG,'hilo'),A_M=flecha(AG,'#1f6fd0'),A_L=flecha(AG,'#1f9d55'),A_W=flecha(AG,'vel'),A_D=flecha(AG,'peso'),A_C=flecha(AG,'peso');
// al equilibrar el eje: el peso del disco, el del contrapeso y el momento de los dos juntos
function augStep(){const p=S.p,b=p&&D.e===4,kb=.0062;A_D.visible=A_C.visible=false;if(b){const c=Math.cos(D.pi),s=Math.sin(D.pi),xc=XCO+mm(S.cx);A_P.visible=A_F.visible=A_L.visible=A_W.visible=false;A_D.pon(PV(XD*c,XD*s,0),V3(0,MCP*GR*XCO/XD*kb,0),.0034);A_C.pon(PV(xc*c,xc*s,0),V3(0,-MCP*GR*kb,0),.0034);A_M.pon(PV(0,0,0),V3(0,0,Math.abs(S.cx)<=TOX?0:-MCP*GR*mm(S.cx)*c*.80),.0028);return}const O=PV(0,0,0),k=.16,mg=MPg*GR,c=PES.position,on=p?D.c===1:D.e!==2,cae=!p&&D.e===1,T=!p&&on?mg-(cae?MPg*acel():0):0,g=p?.0022:.0034;A_P.pon(c.clone().add(V3(0,-LCR+.006,0)),V3(0,-mg*k,0),g);A_F.pon(c.clone().add(V3(0,.020,0)),V3(0,T*k,0),.0034);
 const x=V3(Math.cos(D.ph),0,Math.sin(D.ph)),u=V3(-Math.sin(D.ph),0,Math.cos(D.ph));
 if(!p){A_M.pon(PV(XF+.012,.014,0),V3(cae||D.e===0?T*HP.r*7:0,0,0),.0030);A_L.pon(PV(XF+.012,-.014,0),V3(HP.I*D.w*1.5,0,0),.0030);A_W.visible=false;return}
 A_M.pon(O,u.clone().multiplyScalar(D.c===1&&(D.e===5||D.e===0)?MST*.80:0),.0024);A_L.pon(O.clone().addScaledVector(x,XF+.006),x.clone().multiplyScalar(HP.I*D.w*.26),.0024);A_W.pon(O.clone().add(V3(0,.150,0)),V3(0,D.e===5?-OMP()*.26:0,0),.0024)}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
// mientras se equilibra el eje, el recuadro es el del puntero; el contador y el cronómetro, que aún no miden nada, vuelven al tirar de la cuerda
const equS=()=>{const b=document.body,q=S.p===1&&D.e===4;if((b.dataset.eq==='1')!==q){if(q)b.dataset.eq='1';else delete b.dataset.eq}};
const IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',IS='<svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><path d="M6 1.300 V12 M1.800 8 L6 12.300 L10.200 8" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',IG='<svg width="16" height="13" viewBox="0 0 16 13" aria-hidden="true"><path d="M1.600 6 C1.600 2.200 14.400 2.200 14.400 6 C14.400 9.800 5.600 10.400 3.200 8.200" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/><path d="M2.600 11.300 L2.900 7.900 L6.300 8.400" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',IP='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M3 1.500 V10.500 M8 1.500 V10.500" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
partes([['1','momento de inercia'],['2','precesión']],()=>S.p,i=>{if(i!==S.p&&CM.on)CM.hide();setPart(i)});
{const lb=(row,t)=>{const l=document.createElement('span');l.className='lab';l.textContent=t;row.prepend(l);return row},a=lb(mcTabs([[0,'×1'],[1,'×4']],()=>S.r,setR,'Velocidad de la imagen'),'Velocidad'),b=mcTabs([[0,'<i>R</i>'],[1,'<i>d</i>'],[2,'<i>r</i>']],()=>S.m,i=>CM.ir(i),'Lo que se mide');MC.push(()=>{const q=CM.on&&!S.p;a.style.display=q?'none':'';b.style.display=q?'':'none'})}
const bt2=[{h:'Tirar de la cuerda',on:()=>{ayVe('tam');tirar()},off:()=>D.e>=10||lento()},{h:'Medir <i>t<sub>R</sub></i>',on:()=>{ayVe('pf');medir()},off:()=>D.e!==0||D.go||D.w<.5}];
{const l=mcSl(()=>CM.on?CM.sl():S.p?D.e===4?{l:()=>'Contrapeso',n:'Posición del contrapeso',a:CXA,b:CXB,s:.1,f:.1,g:()=>S.cx,w:setCx,hl:'cnt'}:null:{l:()=>'Altura <i>h</i>',n:'Altura de la pesa',a:HMN,b:HMX,s:.001,f:.001,g:()=>S.h,w:setH,hl:'pes'}),d=document.createElement('div');d.className='dos';l.parentNode.classList.add('dob');{const t=l.querySelector('span');if(t&&!t.innerHTML)t.innerHTML='Altura <i>h</i>'} /* al abrir en la parte 2 aún no tiene rótulo, y la fila salía más baja */ for(const o of bt2){const b=document.createElement('button');b.type='button';b.className='mmbtn ext';b.innerHTML=o.h;b.onclick=o.on;d.appendChild(b);MC.push(()=>{const f=!!o.off();if(b.disabled!==f)b.disabled=f;b.style.visibility=o===bt2[0]&&lento()?'hidden':''})} /* con el disco ya lento, el botón de abajo es el que tira de la cuerda: este no se repite */ l.parentNode.appendChild(d);MC.push(()=>{d.style.display=S.p&&!CM.on&&D.e!==4?'':'none';equS()})}
mcActs([{go:true,h:()=>CM.on?IB+'<span>Ver el montaje</span>':!S.p?IS+'<span>Soltar</span>':lento()?IG+'<span>Tirar de la cuerda</span>':D.e===5||D.e===6?IP+'<span>Parar</span>':D.ct&&!D.go?IG+'<span>Soltar el eje</span>':IS+'<span>Colgar la pesa</span>',on(){if(CM.on){CM.hide();return}if(!S.p)ayVe('pes');else if(lento())ayVe('tam');else if(D.e<5)ayVe(D.ct&&!D.go?'eje':'pes');principal()},off:()=>!CM.on&&S.p===1&&(D.e===4?!equ():D.e>=6||!!D.go)},{h:()=>S.p?'<span>Medir <i>r</i>*</span>':'<span>Medir piezas</span>',on:()=>CM.show(),off:()=>CM.on}]);
/* ================= sonidos ================= */
// El disco gira sobre rodamientos y apenas se oye: solo, deprisa y de cerca, un soplo muy leve. Suenan la pesa al llegar al suelo y al engancharse, y las teclas
SNM.voz('giro',vozSoplo(.9,620));SNM.vol=1.8;SNM.ini();
//@@FILE fai_voz.js
RECU.on=true;
// con doble clic, cualquier pieza solo se acerca: lo que haya hecho al tocarla se deshace
for(const k in KEYS)if(KEYS[k].tap)KEYS[k].des=1;
//@@FILE dib.js
//@@FILE ayu.js
const API={setCx,equ,VAI,CNB,TPA,TPD,TOX,AYU,AYZ,GA,CR,PVG,TEC,aCero,modoP,LUZ,CAL_T,RGG,D,CM,HP,GM,GIR,CAB,EJE,DIS,DB,TB,CB,EB,CNB,BB,VB,VAR,PES,PSB,REG,PTA,ALI,CRO,FAN,FLG,HEL,HLg,SUE,ZOC,PFB,RB,setH,setPart,setR,soltar,tirar,medir,colgar,vuelve,acel,OMP,wSync,coloca,LED,SNM,applyState,vista,H0,YE,PX};
LNG.mas({'El giróscopo':'The gyroscope','momentos':'torques','Parte':'Part',': momento de inercia':': moment of inertia',': precesión':': precession','Velocidad':'Speed','Pesa: altura':'Weight: height','Altura':'Height','Soltar':'Release','Colgar la pesa':'Hang the weight','Soltar el eje':'Release the axle','Parar':'Stop','Tirar de la cuerda':'Pull the cord','Medir':'Measure','Medir piezas':'Measure parts','Volver':'Back','Abertura':'Opening','Regla':'Ruler','Contador':'Counter','Cronómetro':'Stopwatch','Borde izquierdo (cm)':'Left edge (cm)','Borde derecho (cm)':'Right edge (cm)','Ranura (cm)':'Groove (cm)','Pivote (cm)':'Pivot (cm)','Nonio (0,05 mm)':'Vernier (0.05 mm)','Lo que se mide':'What is measured','Contrapeso':'Counterweight','Posición del contrapeso':'Position of the counterweight','Inclinación (°)':'Tilt (°)','El puntero, delante de la escala de inclinación del eje':'The pointer, in front of the tilt scale of the axle','Posición de la regla':'Position of the ruler','Abertura del calibre':'Opening of the caliper','Altura de la pesa':'Height of the weight','Velocidad de la imagen':'Speed of the image','El nonio del calibre, ampliado':'The vernier of the caliper, enlarged','El nonio del calibre, de cerca':'The vernier of the caliper, close up','Un extremo, junto a la regla, ampliado':'One end, next to the ruler, enlarged','El otro extremo, junto a la regla, ampliado':'The other end, next to the ruler, enlarged','Los dos extremos, junto a la regla, de cerca':'Both ends, next to the ruler, close up','Montaje en 3D: un giróscopo con un disco de color crema en un eje de acero y un contrapeso en el otro extremo, sobre una base azul; en la primera parte, una pesa cuelga de un hilo enrollado en su tambor, fuera de la mesa, junto a una regla vertical apoyada en el suelo; en la segunda, el eje queda libre y una puerta fotoeléctrica mide la rotación del disco':'3D setup: a gyroscope with a cream disc on a steel axle and a counterweight at the other end, on a blue base; in the first part, a weight hangs from a thread wound on its drum, beyond the edge of the table, next to a vertical ruler standing on the floor; in the second one, the axle is free and a light gate measures the rotation of the disc','La base de la pesa, delante de la regla':'The base of the weight, in front of the ruler','La regla, el cronómetro y el contador de la puerta, de cerca':'The ruler, the stopwatch and the counter of the gate, close up'});LNG.ini();
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({pes:()=>!S.p,pf:1,cal:()=>S.p===1,csl:()=>S.p===1});
