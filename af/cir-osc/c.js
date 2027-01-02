//@@FILE ../common/emo_fin.js
/* ================= estado ================= */
// Lo que cambia de un aparato a otro y se conserva durante la sesión: la calibración del canal y la amplitud real del generador
function newLab(){const u=k=>(rnd()-.5)*2*k;return {g:[1+u(.012),1+u(.012)],z:[u(.03),u(.03)],a:1+u(.012)}}
let LAB=newLab();const SESV=1;
// al abrir: una onda senoidal de 1 kHz y 2 V de amplitud, disparada, y los cursores de tiempo puestos. tb: el menú con el que trabaja el panel
const initState=()=>({tb:0,g:gdIni({f:1000,a:4,w:0}),o:osIni({c:[{on:1,v:7,p:0,ac:0,inv:0},{on:0,v:7,p:-2,ac:0,inv:0}],t:osT(2e-4),x:0,cu:{on:1,t:0,l:1,s:0,x:[-5,-1.6],y:[1.4,-1]}})});let S=initState();
/* ================= la señal ================= */
// el canal 1 ve la tensión del generador en circuito abierto: la entrada, de 1 MΩ, casi no pide corriente. En el canal 2 no hay nada enchufado
let SIG=null;const senal=()=>{SIG=Object.assign({},gdSale(GE,S.g));OSE.per=SIG.on&&SIG.a?1/SIG.f:0};
const OSE={per:1e-3,n:.016,v:(i,t)=>(i||!SIG.on?0:SIG.o+(gdOnda(SIG,t*SIG.f)-SIG.o)*LAB.a)*LAB.g[i]+LAB.z[i]*OSV[S.o.c[i].v]};
let TR=null,tA=0,fL=0,PAN_O=null;const TL=6,ptx=()=>osPt(S.o,TR,OSE.per,fL*OSE.per);
const pinta=()=>{if(!TR)return;TR.pt=AUGON&&osAnda()&&TR.ok?ptx():null;OS.D.set({o:S.o,R:TR,E:OSE,msg:MO.msg,off:OS.off});if(PAN_O)PAN_O.pinta();OS.luces(!OS.off,S.o.run)};
// una pasada nueva; si está parado, solo se vuelve a colocar la que había
function adq(){if(S.o.run||!SIG)senal();TR=osPasa(S.o,OSE,TR);pinta()}
const cambia=()=>{adq();refresca();mcSync()},KEYS={},HLG={},BAN=bancoOG({E:OSE,cam:()=>cambia(),cur(){pinta();refresca();mcSync()},f0:20,f1:20000,t0:osT(1e-6),t1:osT(.05)}),{MO,MG,DE,pintaG}=BAN;
/* ================= disposición y cables ================= */
// sitio de cada aparato: [x, z, giro]. S: pantalla apaisada; W: ventana ancha y baja; T: móvil en vertical
const LAY={S:{osc:[.125,-.135,0],gen:[-.190,-.110,.05],sue:[.116,.140,0],bif:[-.006,.146,.75]},W:{osc:[.165,-.125,-.05],gen:[-.205,-.085,.08],sue:[.045,.085,0],bif:[-.060,.105,.9]},
 T:{osc:[.094,-.180,-.02],gen:[-.158,-.030,.07],sue:[.070,.120,0],bif:[-.030,.140,.95]}};let LK='';
const VIA={W:{},S:{},T:{}},CO={h:.090,s:.024}; // los cables bajan poco a poco hasta la mesa y dan curvas amplias
const sal=(O,k)=>O.sal(EXI[k]);
function cables(){const V=VIA[LK],s=(H,n,A,Z)=>{const q=V[n]||{};H.set(n,A,Z,q.v,q.o||CO)};s(HG,'G',sal(GE,'g'),sal(BIF,'be'));s(HS,'S0',sal(OS,'o0'),sal(SUE,'s'));s(HP,'R',sal(BIF,'br'),sal(SUE,'r'));s(HP,'K',sal(BIF,'bk'),sal(SUE,'k'));s(HM,'M0',sal(SUE,'m'),sal(SUE,'n'));
 {const a=OS.red();HR.set('O',...redS(a,a.p.x-.028,[[a.p.x-.020,a.p.z-.055]]))}{const a=GE.red();HN.set('N',...redS(a,a.p.x+.016,[[a.p.x+.005,a.p.z-.034]]))}}
function layout(){LK=ciDis();const L=LAY[LK];for(const [k,o] of[['osc',OS],['gen',GE],['sue',SUE],['bif',BIF]])o.sit(...L[k]);cables()}
/* ================= vistas y piezas que se manejan ================= */
const VW={S:[-.02,.47],T:[0,.47],P:[-.02,.47]};
function applyState(){pintaG();adq();mcSync();invalidate()}
// a cámara lenta, una vuelta de la señal dura 6 s: en las pinzas se ve qué signo tiene cada una, y en la pantalla, el punto que se está dibujando
const QS=[[-.010,.020,.004],[.028,.020,.010]].map(p=>[1,-1].map(q=>cargas(SUE.g,[p],q,.006)));for(const l of QS)for(const q of l)q.q.material.depthTest=false;
let VIS=false;function signos(v){const m=Math.max(1e-6,S.g.a/2+Math.abs(S.g.o)),x=Math.min(1,Math.abs(v)/m),h=Math.max(.0050,(PM()?15:18)*2*dist*Math.tan(CAM.fov*DEG/2)/box.clientHeight);QS.forEach((l,i)=>l.forEach((q,j)=>{q.n((v>=0)===(i===j)?x:0);q.q.material.uniforms.uH.value=h}))}signos(0);
function paso(dt){let mv=false;PAN_O.ver();tA+=dt;const ap=TR&&!TR.ok&&OSE.per?.08:.19; // sin disparo, la imagen corre
 if(AUGON&&OSE.per){fL=(fL+dt/TL)%1;VIS=true;signos(OSE.v(0,fL*OSE.per));if(tA>.05){tA=0;osAnda()?adq():pinta()}mv=true}else{if(VIS){VIS=false;signos(0);mv=true}if(tA>ap&&osAnda()){tA=0;adq();refresca()}}return mv?true:osAnda()?2:false}
function augSync(){tA=1;if(!AUGON){TR&&(TR.pt=null);pinta()}invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){const ok=(v,a,b)=>typeof v==='number'&&v>=a&&v<=b;if(!([0,1].every(i=>ok(x.g[i],.98,1.02)&&ok(x.z[i],-.04,.04))&&ok(x.a,.98,1.02)))return;LAB={g:x.g.map(Number),z:x.z.map(Number),a:x.a};S=initState();S.tb=Math.round(f('tb',0,4,0));S.g=ogG(s.g,S.g);S.o=ogO(s.o,S.o,osT(1e-6),osT(.05))}
KEYS.sue={dbl:()=>[hacia(SUE.W,.012,.008,-.020),.30,.10,.70]};KEYS.bif={dbl:()=>[hacia(BIF.W,0,.005,.016),.20]};tag(SUE.B,'sue');tag(BIF.B,'bif');
/* ================= lectura: la pantalla, ampliada ================= */
PAN_O=pantO({o:()=>S.o,R:()=>TR,E:OSE,msg:()=>MO.msg,cam(){pinta();refresca();mcSync()},lab:'Pantalla del osciloscopio con la señal del generador en el canal 1'});
/* ================= panel ================= */
const TBS=[[0,'Señal'],[1,'Vertical'],[2,ogR('Horizontal','Horiz.')],[3,'Disparo'],[4,'Cursores']];mcTabs(TBS,()=>S.tb,k=>{S.tb=k;mcSync()},'Menús').classList.add('tbs');
const CXT=[{lab:'Forma de la onda',L:[[0,'Seno'],[1,ogR('Cuadrada','Cuadr.')],[2,ogR('Triangular','Triáng.')]],cur:()=>S.g.w,go(w){if(w===S.g.w)return;MG.onda(w);tecla(GE.B,'onda',1)}},{lab:'Acoplo del canal 1',L:[[0,'CC'],[1,'CA'],[2,'Tierra']],cur:()=>S.o.c[0].ac,go(a){if(OS.off||a===S.o.c[0].ac)return;S.o.c[0].ac=a;BAN.suena('rele');cambia()}},
 {lab:'Dónde se dibuja el disparo',L:[[0,ogR('En el centro','Centro')],[1,ogR('A la izquierda','Izquierda')]],cur:()=>Math.abs(S.o.x)<.03?0:Math.abs(S.o.x+6)<.03?1:-1,go(i){if(OS.off)return;const x=i?-6:0;OS.gira('hp',(OS.ka.hp||0)+Math.sign(x-S.o.x)*.8);S.o.x=x;cambia()}},{lab:'Sentido del disparo',L:[[0,'Al subir'],[1,'Al bajar']],cur:()=>S.o.tr.e,go(e){if(OS.off||e===S.o.tr.e)return;S.o.tr.e=e;tecla(OS.B,'tme',1);cambia()}},
 {lab:'Tipo de cursores',L:[[0,'Tiempo'],[1,'Voltaje'],[3,ogR('Seguimiento','Seguir')]],cur:()=>S.o.cu.on?S.o.cu.t:-1,go(t){if(OS.off)return;const u=S.o.cu;u.on=1;u.t=t;tecla(OS.B,'cur',1);cambia()}}];
mcCx(()=>CXT[S.tb]);
const DEF=[[DE.f,DE.a],[DE.e(0),DE.p(0)],[DE.t,DE.x],[DE.l,null],[DE.c(0),DE.c(1)]];for(const i of[0,1])mcSl(()=>DEF[S.tb][i]);
mcActs(BAN.act);
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,HN,HR,fase:v=>{fL=v},nuevo(){LAB=newLab();SIG=null;adq()},OS,GE,SUE,BIF,HG,HS,HP,HM,EXI,LAY,VIA,layout,cables,adq,cambia,MO,MG,OSE,osLee,osMide,TR:()=>TR,grande:()=>PAN_O.grande(),OST,OSV,osT};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({osc:h=>{const q=OS.en(h.point);return !q||q[0]!=='k'},gen:h=>!GE.en(h.point)});
