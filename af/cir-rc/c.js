//@@FILE ../common/emo_fin.js
/* ================= estado ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: el valor real de la resistencia (marcada con un 5 %) y del condensador (con un 10 %), y la calibración de los dos canales
function newLab(){const u=k=>(rnd()-.5)*2*k;return {r:1000*(1+u(.025)),c:1e-6*(.968+u(.045)),g:[1+u(.012),1+u(.012)],z:[u(.03),u(.03)]}}
let LAB=newLab();const SESV=1;
// al abrir: onda cuadrada de 1 V de amplitud y 50 Hz, los dos canales a la vista y los cursores en seguimiento sobre el canal 2. p: 0, se mide el condensador; 1, la resistencia. tb: lo que mueven los dos deslizadores
const initState=()=>({p:0,tb:4,g:gdIni(),o:osIni({c:[{on:1,v:7,p:2.6,ac:0,inv:0},{on:1,v:6,p:-1.4,ac:0,inv:0}],t:osT(1e-3),x:-6,cu:{on:1,t:3,l:1,s:1,x:[-6,-3],y:[1,-1]}})});let S=initState();
/* ================= física ================= */
// En régimen periódico, con la salida del generador (50 Ω) en serie con R y C. vg: la onda en circuito abierto; vc: la tensión del condensador; las dos, en función de la fase u (0…1)
const RGE=50;
function regimen(g,tau){const T=1/g.f,A=g.a/2,o=g.o,P=2*Math.PI;if(!g.on)return {T,vg:()=>0,vc:()=>0};
 if(g.w===0){const w=P*g.f*tau,k=A/Math.hypot(1,w),f=Math.atan(w);return {T,vg:u=>o+A*Math.sin(P*u),vc:u=>o+k*Math.sin(P*u-f)}}
 if(g.w===1){const d=g.d/100,h=o+A,l=o-A,E1=Math.exp(-d*T/tau),E2=Math.exp(-(1-d)*T/tau),vi=(l+(h*(1-E1)-l)*E2)/(1-E1*E2),vm=h+(vi-h)*E1;return {T,vg:u=>u<d?h:l,vc:u=>u<d?h+(vi-h)*Math.exp(-u*T/tau):l+(vm-l)*Math.exp(-(u-d)*T/tau)}}
 const s=4*A/T,K=2*s*tau/(1+Math.exp(-T/2/tau));return {T,vg:u=>gdOnda(g,u),vc:u=>{let q=u+.25;q-=Math.floor(q);const t=(q<.5?q:q-.5)*T;return o+(q<.5?1:-1)*(-A+s*(t-tau)+K*Math.exp(-t/tau))}}}
const tauR=()=>(LAB.r+RGE)*LAB.c;
let SIG=null; // lo que llega ahora al osciloscopio; si está parado, se queda con lo último
const senal=()=>{{const g=gdSale(GE,S.g);SIG=Object.assign(regimen(g,tauR()),{p:S.p,ab:CAM_B.on,on:g.on})}OSE.per=SIG.on?SIG.T:0};
const iu=(q,u)=>q.ab?0:(q.vg(u)-q.vc(u))/(LAB.r+RGE);
const OSE={per:.02,n:.016,v(i,t){const q=SIG;let u=t/q.T;u-=Math.floor(u);const c=iu(q,u),v=i?(q.ab?0:q.p?c*LAB.r:q.vc(u)):q.vg(u)-c*RGE;return v*LAB.g[i]+LAB.z[i]*OSV[S.o.c[i].v]}};
/* ================= el osciloscopio y el generador ================= */
let TR=null,tA=0;
const pinta=()=>{if(!TR)return;TR.pt=AUGON&&osAnda()?ptx():null;OS.D.set({o:S.o,R:TR,E:OSE,msg:MO.msg,off:OS.off});if(PAN_O)PAN_O.pinta();OS.luces(!OS.off,S.o.run)};
let PAN_O=null; // el recuadro con la pantalla ampliada
// una pasada nueva; si está parado, solo se vuelve a colocar la que había
function adq(){if(S.o.run||!SIG)senal();TR=osPasa(S.o,OSE,TR);pinta()}
const cambia=()=>{adq();refresca();mcSync()},KEYS={},HLG={},BAN=bancoOG({E:OSE,cam:()=>cambia(),cur(){pinta();refresca();mcSync()}}),{MO,MG,DE,pintaG}=BAN;
/* ================= cambiar R y C de sitio ================= */
// Se sacan los dos de sus agujeros, se cruzan en el aire y se vuelven a meter: nada más se toca
const CAM_B={on:false,t:0,u:0},XR=[(xN(0)+xN(1))/2,(xN(1)+xN(2))/2],ZH=PI.z('h'),ZG=PI.z('g');
function pone(u){const s=ease(cl((u-.30)/.40,0,1)),al=u<.30?ease(u/.30):u>.70?ease((1-u)/.30):1,x=XR[0]+(XR[1]-XR[0])*s;GR.position.set(x,.030*al,ZH);GC.position.set(XR[0]+XR[1]-x,.046*al,ZG);GR.updateMatrixWorld(true);GC.updateMatrixWorld(true)}
function setP(p){if(p===S.p)return;S.p=ESP=p;HOJ.cambia();if(!CAM_B.on){CAM_B.on=true;CAM_B.u=p?0:1}cambia();mcSync();invalidate()}
/* ================= disposición y cables ================= */
// sitio de cada aparato: [x, z, giro]. he: tamaño de la hoja del esquema. S: pantalla apaisada; W: ventana ancha y baja; T: móvil en vertical
const LAY={S:{osc:[.125,-.135,0],gen:[-.195,-.170,.05],pla:[.135,.160,0],bif:[-.010,.150,.75],hoj:[-.170,.020,.04],he:.96},W:{osc:[.130,-.150,-.04],gen:[-.200,-.085,.08],pla:[.130,.118,-.03],bif:[-.034,.112,.75],hoj:[.000,-.024,0],he:1.1},
 T:{osc:[.094,-.190,-.02],gen:[-.155,-.030,.07],pla:[.060,.130,0],bif:[-.085,.150,.85],hoj:[.099,.300,0],he:.86}};let LK='';
// por dónde pasan en la mesa los cables que, si no, rozarían algo. Los de masa, en las medidas de la placa: el del canal 1 pasa por debajo de la otra sonda y el del canal 2 lo rodea por fuera
const VIA={W:{},S:{G:{v:[[-.088,-.036],[-.060,.045]]}},T:{}},VM={M0:[[-.0035,.0030,-.089],[.004,-.086],[.024,-.087],[.040,-.079],[.043,-.062]],M1:[[.045,-.101],[.076,-.099],[.098,-.084],[.101,-.062],[.086,.0060,-.046]]},CO={h:.090,s:.024};
const sal=(O,k)=>O.sal(EXI[k]);
function cables(){const V=VIA[LK],s=(H,n,A,Z)=>{const q=V[n]||{};H.set(n,A,Z,q.v,q.o||CO)};s(HG,'G',sal(GE,'g'),sal(BIF,'be'));for(const i of[0,1]){s(HS,'S'+i,sal(OS,'o'+i),sal(PLA,'s'+i));HM.set('M'+i,sal(PLA,'m'+i),sal(PLA,'n'+(1-i)),VM['M'+i].map(q=>{const p=hacia(PLA.W,q[0],q.length>2?q[1]:.0011,q[q.length-1]);return [p.x,p.y,p.z]}),{k:i?.010:.003,k2:.010})}s(HP,'R',sal(BIF,'br'),sal(PLA,'r'));s(HP,'K',sal(BIF,'bk'),sal(PLA,'k'));
 {const a=OS.red();HR.set('O',...redS(a,a.p.x-.028,[[a.p.x-.020,a.p.z-.055]]))}{const a=GE.red();HN.set('N',...redS(a,a.p.x+.016,[[a.p.x+.005,a.p.z-.034]]))}
 COP.pon();caminos()}
// el camino de la corriente por los componentes y por dentro de la placa
function caminos(){const w=(x,y,z)=>V3(x,y,z).applyMatrix4(PLA.W),y=PI.H,a=xN(0),b=xN(1),c=xN(2),lin3=P=>{const q=piCod(P.map(p=>w(...p).toArray()),.0011);q.L=q.getLength();return q};const m=(a+b)/2,n=(b+c)/2,hR=y+.0036,hC=y+.0034,R=(u,v,k)=>S.p===k?[[u,y,ZH],[u,hR,ZH],[v,hR,ZH]]:[[u,y,ZG],[u,hC,ZG],[v,hC+.0012,ZG]];HC.c={L1:lin3(R(a,m-.0028*1,0)),L2:lin3(R(b,m+.0028,0).reverse()),L3:lin3(R(b,n-.0028,1)),L4:lin3(R(c,n+.0028,1).reverse())};CORC.pon();for(const k in CORC.L){const e=CORC.L[k];if(e.c)e.m.uniforms.uL.value=e.c.L*7}}
function layout(){LK=ciDis();const L=LAY[LK];HOJ.tam(L.he||1);for(const [k,o] of[['osc',OS],['gen',GE],['pla',PLA],['bif',BIF],['hoj',HOJ]])o.sit(...L[k]);pone(S.p);cables()}
/* ================= vistas y piezas que se manejan ================= */
const VW={S:[-.02,.47],T:[0,.47],P:[-.02,.47]};
function applyState(){CAM_B.on=false;CAM_B.u=S.p;pone(S.p);if(ESP!==S.p){ESP=S.p;HOJ.pinta()}if(LK)caminos();pintaG();adq();mcSync();invalidate()}
// a cámara lenta, una vuelta de la señal dura 6 s
const TL=6;let fL=0;const ptx=()=>osPt(S.o,TR,OSE.per,fL*SIG.T);
const VIS={q:null};
function paso(dt){let mv=HOJ.paso(dt);PAN_O.ver();if(CAM_B.on){const z=S.p?1:0,d=z-CAM_B.u,q=dt/1.5;CAM_B.u=Math.abs(d)<=q?z:CAM_B.u+Math.sign(d)*q;pone(CAM_B.u);if(CAM_B.u===z){CAM_B.on=false;caminos();cambia()}mv=true}
 tA+=dt;if(AUGON&&SIG&&SIG.on&&!CAM_B.on){fL=(fL+dt/TL)%1;const c=iu(SIG,fL),k=c/2e-3;COP.set('R',k);COP.set('K',-k);for(const n in HC.c)CORC.set(n,k);COP.anda(true,dt);CORC.anda(true,dt);carga(SIG.vc(fL));if(tA>.05){tA=0;osAnda()?adq():pinta()}mv=true}else{if(VIS.q){COP.anda(false,0);CORC.anda(false,0);carga(0);VIS.q=null;mv=true}if(tA>.19&&osAnda()){tA=0;adq();refresca()}}
 return mv?true:osAnda()?2:false}
// las cargas de las armaduras, + en la que está a mayor potencial: de cerca, cinco signos en cada lado; de lejos, uno solo más grande
const QG=new THREE.Group();GC.add(QG);const QD=[-1,1].map(s=>[[4.6,7.0],[4.6,10.0],[4.6,13.0],[7.6,8.5],[7.6,11.5]].map(([x,y])=>[s*x/1000,PI.H+y/1000,0])),QS=[-1,1].map((s,i)=>[1,-1].map(q=>[cargas(QG,QD[i],q,.0027),cargas(QG,[[s*.0088,PI.H+.0150,0]],q,.006)]));
for(const l of QS)for(const p of l)p[1].q.material.depthTest=false;
function carga(v){const m=Math.max(1e-6,S.g.a/2+Math.abs(S.g.o)),x=Math.min(1,Math.abs(v)/m),pm=box.clientHeight/(2*dist*Math.tan(CAM.fov*DEG/2)),le=.0027*pm<9;VIS.q=true;
 // el lado izquierdo es siempre el que da al generador
 QS.forEach((l,i)=>l.forEach((p,j)=>{const on=(v>=0)===(i===j)?x:0;p[0].n(le?0:5*on);p[1].n(le?on:0);if(le)p[1].q.material.uniforms.uH.value=(PM()?15:17)/pm}))}carga(0);VIS.q=null;
function augSync(){tA=1;if(!AUGON){TR&&(TR.pt=null);pinta()}invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){const ok=(v,a,b)=>typeof v==='number'&&v>=a&&v<=b;if(!(ok(x.r,970,1030)&&ok(x.c,9.2e-7,1.02e-6)&&[0,1].every(i=>ok(x.g[i],.98,1.02)&&ok(x.z[i],-.04,.04))))return;LAB={r:x.r,c:x.c,g:x.g.map(Number),z:x.z.map(Number)};S=initState();S.p=s.p?1:0;S.tb=Math.round(f('tb',0,4,4));S.g=ogG(s.g,S.g);S.o=ogO(s.o,S.o)}
// tocar R o C los cambia de sitio
KEYS.pla={dbl:()=>[hacia(PLA.W,0,.012,-.004),.235,PLA.g.rotation.y,.72]};KEYS.com={tap(){setP(S.p?0:1)},dbl:KEYS.pla.dbl};KEYS.bif={dbl:()=>[hacia(BIF.W,0,.005,.016),.20]};KEYS.hoj={dbl:()=>HOJ.vista()};tag(HOJ.B,'hoj');tag(PLA.B,'pla');tag(PZR,'com');tag(PZC,'com');tag(BIF.B,'bif');HLG.com=[PZR,PZC];
/* ================= lectura: la pantalla, ampliada ================= */
PAN_O=pantO({o:()=>S.o,R:()=>TR,E:OSE,msg:()=>MO.msg,cam(){pinta();refresca();mcSync()},lab:'Pantalla del osciloscopio: arriba, el canal 1, la tensión del generador; abajo, el canal 2, la del componente que se mide'});
/* ================= panel ================= */
mcTabs([[0,'Medir <i>V</i><sub>C</sub>'],[1,'Medir <i>V</i><sub>R</sub>']],()=>S.p,setP,'Componente que mide el canal 2').classList.add('vcr');
const TBS=[[0,'Señal'],[1,'CH1'],[2,'CH2'],[3,'Tiempo'],[4,'Cursores']];mcTabs(TBS,()=>S.tb,k=>{S.tb=k;mcSync()},'Mandos').classList.add('tbs');
const DEF=[[DE.f,DE.a],[DE.e(0),DE.p(0)],[DE.e(1),DE.p(1)],[DE.t,DE.x],[DE.c(0),DE.c(1)]];for(const i of[0,1])mcSl(()=>DEF[S.tb][i]);
mcActs([{h:()=>'<span>Auto<span class="lg">ajuste</span></span>',on:()=>tecla(OS.B,'auto')},{go:true,h:()=>'<span data-l="Seguir" data-e="Freeze">'+(S.o.run?'Parar':'Seguir')+'</span>',on:()=>tecla(OS.B,'run')}]);ponEsq('hoj');
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,HN,HR,mov:()=>CAM_B.on,GRC:()=>[GR,GC],fase:v=>{fL=v},nuevo(){LAB=newLab();SIG=null;adq()},OS,GE,PLA,HOJ,BIF,HG,HS,HP,HM,EXI,LAY,VIA,layout,cables,setP,adq,cambia,MO,MG,OSE,osLee,TR:()=>TR,SIG:()=>SIG,tauR,grande:()=>PAN_O.grande(),osPasa,OST,OSV,osT};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({osc:h=>{const q=OS.en(h.point);return !q||q[0]!=='k'},gen:h=>!GE.en(h.point)});
