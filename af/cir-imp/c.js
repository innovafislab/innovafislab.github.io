//@@FILE ../common/emo_fin.js
/* ================= estado ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: el valor real de la resistencia (marcada con un 5 %) y de la bobina (con un 10 %), la resistencia del hilo de la bobina y la calibración de los dos canales
function newLab(){const u=k=>(rnd()-.5)*2*k;return {r:1000*(1+u(.025)),l:.0100*(1+u(.055)),d:31*(1+u(.07)),g:[1+u(.012),1+u(.012)],z:[u(.015),u(.015)]}}
let LAB=newLab();const SESV=1;
// al abrir: onda senoidal de 2 V de amplitud y 50 kHz, los dos canales centrados y los cursores de tiempo separados un periodo. p: 0, los dos componentes en el circuito; 1, la resistencia en el polímetro; 2, la bobina. tb: lo que mueven los dos deslizadores. pos: el selector del polímetro para cada una
const initState=()=>({p:0,tb:4,pos:['OHM2k','IND20m'],g:gdIni({f:5e4,a:4,w:0}),o:osIni({c:[{on:1,v:7,p:0,ac:0,inv:0},{on:1,v:6,p:0,ac:0,inv:0}],t:osT(5e-6),x:0,cu:{on:1,t:0,l:1,s:0,x:[-2,2],y:[2,-2]}})});let S=initState();
/* ================= física ================= */
// En régimen periódico, con la salida del generador (50 Ω) en serie con la bobina y la resistencia. vg: la onda en circuito abierto; vc: la caída en todas las resistencias, que sigue a vg con la constante de tiempo L/R; las dos, en función de la fase u (0…1)
const RGE=50,RT_=()=>LAB.r+LAB.d+RGE;
function regimen(g,tau){const T=1/g.f,A=g.a/2,o=g.o,P=2*Math.PI;if(!g.on)return {T,vg:()=>0,vc:()=>0};
 if(g.w===0){const w=P*g.f*tau,k=A/Math.hypot(1,w),f=Math.atan(w);return {T,vg:u=>o+A*Math.sin(P*u),vc:u=>o+k*Math.sin(P*u-f)}}
 if(g.w===1){const d=g.d/100,h=o+A,l=o-A,E1=Math.exp(-d*T/tau),E2=Math.exp(-(1-d)*T/tau),vi=(l+(h*(1-E1)-l)*E2)/(1-E1*E2),vm=h+(vi-h)*E1;return {T,vg:u=>u<d?h:l,vc:u=>u<d?h+(vi-h)*Math.exp(-u*T/tau):l+(vm-l)*Math.exp(-(u-d)*T/tau)}}
 const s=4*A/T,K=2*s*tau/(1+Math.exp(-T/2/tau));return {T,vg:u=>gdOnda(g,u),vc:u=>{let q=u+.25;q-=Math.floor(q);const t=(q<.5?q:q-.5)*T;return o+(q<.5?1:-1)*(-A+s*(t-tau)+K*Math.exp(-t/tau))}}}
const tauL=()=>LAB.l/RT_();
const VL=rdVu(),fuera=k=>S.p===k||VL.L.has(k); // un componente está fuera del circuito mientras no vuelve a sus agujeros
let SIG=null; // lo que llega ahora al osciloscopio; si está parado, se queda con lo último
const senal=()=>{{const g=gdSale(GE,S.g);SIG=Object.assign(regimen(g,tauL()),{r:fuera(1),l:fuera(2),on:g.on})}OSE.per=SIG.on?SIG.T:0};
const iu=(q,u)=>q.r||q.l?0:q.vc(u)/RT_();
// sin la resistencia no pasa corriente, y al canal 2 le llega por la bobina la misma tensión que al 1; sin la bobina, la resistencia lo deja a cero
const OSE={per:2e-5,n:.016,v(i,t){const q=SIG;let u=t/q.T;u-=Math.floor(u);const c=iu(q,u),v=i?(q.l?0:q.r?q.vg(u):c*LAB.r):q.vg(u)-c*RGE;return v*LAB.g[i]+LAB.z[i]*OSV[S.o.c[i].v]}};
/* ================= el osciloscopio y el generador ================= */
let TR=null,tA=0;
const pinta=()=>{if(!TR)return;TR.pt=AUGON&&osAnda()?ptx():null;OS.D.set({o:S.o,R:TR,E:OSE,msg:MO.msg,off:OS.off});if(PAN_O)PAN_O.pinta();OS.luces(!OS.off,S.o.run)};
let PAN_O=null; // el recuadro con la pantalla ampliada
// una pasada nueva; si está parado, solo se vuelve a colocar la que había
function adq(){if(S.o.run||!SIG)senal();TR=osPasa(S.o,OSE,TR);pinta()}
const cambia=()=>{adq();refresca();mcSync()},KEYS={},HLG={},BAN=bancoOG({E:OSE,cam:()=>cambia(),cur(){pinta();refresca();mcSync()},f0:1000,f1:2e5,t0:osT(1e-6),t1:osT(1e-3)}),{MO,MG,DE,pintaG}=BAN;
/* ================= el polímetro ================= */
let RUI=1;
// en ohmios, la resistencia del hilo; en henrios, el coeficiente de autoinducción. Con las pinzas al aire o con lo que no puede medir, se sale de escala
const lleg=()=>{const p=podP(PM_.pos),q=S.p&&!VL.n?S.p:0;return p.fn==='OHM'?(q===1?LAB.r:q===2?LAB.d:null):p.fn==='IND'?(q===2?LAB.l:null):p.fn==='CAP'?null:0};
const mide=()=>{const v=lleg(),c=PM_.lee(v===null?null:v*RUI);if(c)refresca();return c};
setInterval(()=>{if(document.hidden)return;RUI=1+(Math.random()-.5)*3e-4;mide()},1100);
// sin pasar por set, que enseñaría un instante la lectura anterior en el alcance nuevo
const sel=id=>{PM_.pos=id;PM_.gs.rotation.z=-podP(id).an*DEG},cual=()=>S.p===2?1:0;
const rotM=()=>RT.forEach((r,i)=>{r.visible=S.p===i+1});
function setDial(id){if(PM_.pos===id)return;S.pos[cual()]=id;sel(id);SON.dial(PM_.g.position);mide();mcSync();invalidate()}
/* ================= llevar R o L al polímetro ================= */
const XC=[(xN(1)+xN(2))/2,(xN(0)+xN(1))/2],ZC=[PI.z('h'),PI.z('g')]; // sitio de R y de L en el circuito
const enS=(k,z)=>z?rdPo(MX(ZON.x,0,ZON.zc)):rdPo(MX(XC[k-1],0,ZC[k-1]));
function lleva(vuela){for(const [k,z] of[[1,CR],[2,CL_]]){const b=enS(k,S.p===k);if(!vuela){VL.L.delete(k);z.pon(b);continue}if(z.fu===(S.p===k))continue;VL.va(k,z,b,{T:1.35,h:k===1?.026:.044,ea:V3(0,.016,0),eb:V3(0,.016,0),fin(){caminos();mide();cambia()}})}CR.fu=S.p===1;CL_.fu=S.p===2}
function setP(p){if(p===S.p)return;S.p=p;const id=S.pos[cual()];if(p&&id!==PM_.pos){sel(id);SON.dial(PM_.g.position)}lleva(true);rotM();mide();cambia();invalidate()}
/* ================= disposición y cables ================= */
// sitio de cada aparato: [x, z, giro]. zo: el rincón del polímetro en la placa (columna, fila de los hilos y fila del componente); a: hacia dónde sale el cable de sus dos pinzas. he: tamaño de la hoja del esquema. S: pantalla apaisada; W: ventana ancha y baja; G: la misma en una ventana grande; T: móvil en vertical
const LAY={S:{osc:[.150,-.135,0],gen:[-.208,-.170,.06],pla:[.150,.165,0],bif:[.010,.165,.75],pol:[-.048,.030,.05],zo:[7,'j','g'],a:[[-2.25,.38],[-2.62,.36]],hoj:[-.186,.027,.05],he:.96},W:{osc:[.135,-.150,-.04],gen:[-.265,-.085,.10],pla:[.122,.120,-.03],bif:[-.040,.116,.75],pol:[-.090,-.020,.05],zo:[7,'j','g'],a:[[-2.25,.38],[-2.62,.36]],hoj:[-.093,.210,0],he:.98},
 // en vertical, la placa queda sola entre los aparatos; el polímetro, delante, al lado de la pantalla ampliada
 T:{osc:[.075,-.220,0],gen:[-.125,.090,.05],pla:[.085,.130,0],bif:[-.010,.215,1.1],pol:[.128,.660,-.05],zo:[50,'f','h'],a:[[.95,.40],[1.25,.36]],hoj:[-.130,.238,.03]}};LAY.G=Object.assign({},LAY.W,{hoj:[-.036,.257,0],he:.92});let LK='';
// rótulos en la mesa, delante del polímetro: lo que mide en cada caso
const RT=['RESISTENCIA','AUTOINDUCCIÓN'].map((t,i)=>rotC(t,i?.150:.125));
const CO={h:.090,s:.024}; // los cables bajan poco a poco hasta la mesa y dan curvas amplias
// por dónde pasan en la mesa los cables que, si no, rozarían algo (los del polímetro, desde la pinza). Los de masa, en las medidas de la placa: el del canal 1 pasa por debajo de la otra sonda y el del canal 2 lo rodea por fuera
const DX=PI.x(27)-PI.x(25),VIA={W:{},G:{},S:{G:{v:[[-.107,-.040],[-.084,.050]]}},T:{G:{v:[[-.066,.168]]},a:{v:[[.172,.220],[.196,.336],[.198,.492],[.195,.615],[.182,.671],[.160,.689]]},b:{v:[[.199,.205],[.219,.336],[.222,.492],[.221,.012,.585],[.216,.034,.645]]}}},VM={M0:[[-.0035+DX,.0030,-.089],[.004+DX,-.086],[.024+DX,-.087],[.040+DX,-.079],[.043+DX,-.062]],M1:[[.045+DX,-.101],[.076+DX,-.099],[.098,-.084],[.101,-.062],[.086,.0060,-.046]]};
const sal=(O,k)=>O.sal(EXI[k]),CB={a:()=>HO.set('a',PZ.a.sal(),PM_.sal(PM_.cl.COM),(VIA[LK].a||{}).v,CO),b:()=>HO.set('b',PZ.b.sal(),PM_.sal(PM_.cl.V),(VIA[LK].b||{}).v,CO)},cable=k=>{if(LK)CB[k]()};
function cables(){const V=VIA[LK],s=(H,n,A,Z)=>{const q=V[n]||{};H.set(n,A,Z,q.v,q.o||{})};s(HG,'G',sal(GE,'g'),sal(BIF,'be'));for(const i of[0,1]){s(HS,'S'+i,sal(OS,'o'+i),sal(PLA,'s'+i));HM.set('M'+i,sal(PLA,'m'+i),sal(PLA,'n'+(1-i)),VM['M'+i].map(q=>{const p=hacia(PLA.W,q[0],q.length>2?q[1]:.0011,q[q.length-1]);return [p.x,p.y,p.z]}),{k:i?.010:.003,k2:.010})}s(HP,'R',sal(BIF,'br'),sal(PLA,'r'));s(HP,'K',sal(BIF,'bk'),sal(PLA,'k'));
 {const a=OS.red();HR.set('O',...redS(a,a.p.x-.028,[[a.p.x-.020,a.p.z-.055]]))}{const a=GE.red();HN.set('N',...redS(a,a.p.x+.016,[[a.p.x+.005,a.p.z-.034]]))}
 COP.pon();caminos()}
// el camino de la corriente por las patillas de la bobina y por la resistencia
function caminos(){const w=(x,y,z)=>V3(x,y,z).applyMatrix4(PLA.W),y=PI.H,[r,l]=ZC,a=xN(0),b=xN(1),c=xN(2),li=P=>{const q=piCod(P.map(p=>w(...p).toArray()),.0011);q.L=q.getLength();return q},m=(a+b)/2,n=(b+c)/2,hL=y+.0008,hR=y+.0036;HC.c={L1:li([[a,y,l],[a,hL,l],[m-.0025,hL+.0016,l]]),L2:li([[m+.0025,hL+.0016,l],[b,hL,l],[b,y,l]]),L3:li([[b,y,r],[b,hR,r],[n-.0028,hR,r]]),L4:li([[n+.0028,hR,r],[c,hR,r],[c,y,r]])};CORC.pon();for(const k in CORC.L){const e=CORC.L[k];if(e.c)e.m.uniforms.uL.value=e.c.L*7}}
function layout(){LK=ciDis();const L=LAY[LK];HOJ.tam(L.he||1);for(const [k,o] of[['osc',OS],['gen',GE],['pla',PLA],['bif',BIF],['pol',PM_],['hoj',HOJ]])o.sit(...L[k]);ZON.pon(L.zo);[PZ.a,PZ.b].forEach((q,i)=>q.pon(rdPo(mul(PLA.W,ciEje([ZON.x+(i?SEP:-SEP),PI.H+.0056,ZON.zh],rdDi(...L.a[i]))))));lleva(false);cables();for(const r of RT){const p=hacia(PM_.W,0,0,LK==='T'?.011:.022);r.position.set(p.x,.0003,p.z);r.rotation.y=PM_.g.rotation.y}}
/* ================= vistas y piezas que se manejan ================= */
const VW={S:[-.02,.47],T:[0,.54],P:[-.02,.47]};
function applyState(){sel(S.pos[cual()]);rotM();if(LK){lleva(false);caminos()}pintaG();mide();adq();mcSync();invalidate()}
// a cámara lenta, una vuelta de la señal dura 6 s
const TL=6;let fL=0,VIS=false;const ptx=()=>osPt(S.o,TR,OSE.per,fL*SIG.T);
// al acercarse al polímetro, los recuadros de la izquierda lo taparían y no hacen falta: se quitan, y al alejarse, vuelven
let cerc=false;const verP=()=>{const H=box.clientHeight,[a,b]=[0,PO.H].map(y=>hacia(PM_.M,0,y,0).project(CAM)),q=a.z<1&&Math.abs(a.x+b.x)<1.7&&Math.abs(a.y-b.y)/2>(cerc?.56:.64);if(q!==cerc){cerc=q;PAN_O.pin.el.classList.toggle('fuera',q)}};
function paso(dt){let mv=false;PAN_O.ver();verP();if(VL.anda(dt))mv=true;
 tA+=dt;if(AUGON&&SIG&&SIG.on){fL=(fL+dt/TL)%1;const k=iu(SIG,fL)/1e-3;COP.set('R',k);COP.set('K',-k);for(const n in HC.c)CORC.set(n,k);COP.anda(true,dt);CORC.anda(true,dt);CAB.pon(cl(k,-1,1),Math.atan2(CAM.position.x-CL_.g.matrixWorld.elements[12],CAM.position.z-CL_.g.matrixWorld.elements[14])-PLA.g.rotation.y);VIS=true;if(tA>.05){tA=0;osAnda()?adq():pinta()}mv=true}else{if(VIS){COP.anda(false,0);CORC.anda(false,0);CAB.no();VIS=false;mv=true}if(tA>.19&&osAnda()){tA=0;adq();refresca()}}
 return mv?true:osAnda()?2:false}
function augSync(){tA=1;if(!AUGON){TR&&(TR.pt=null);pinta()}invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){const ok=(v,a,b)=>typeof v==='number'&&v>=a&&v<=b;if(!(ok(x.r,970,1030)&&ok(x.l,.0094,.0106)&&ok(x.d,28,34)&&[0,1].every(i=>ok(x.g[i],.98,1.02)&&ok(x.z[i],-.04,.04))))return;LAB={r:x.r,l:x.l,d:x.d,g:x.g.map(Number),z:x.z.map(Number)};const D=initState();S=initState();S.p=Math.round(f('p',0,2,0));S.tb=Math.round(f('tb',0,6,4));S.pos=D.pos.map((d,i)=>Array.isArray(s.pos)&&podP(s.pos[i])?s.pos[i]:d);S.g=ogG(s.g,S.g);S.o=ogO(s.o,S.o,osT(1e-6),osT(1e-3))}
// tocar un componente lo lleva al polímetro o lo devuelve al circuito
const vPla=()=>[hacia(PLA.W,0,.012,-.004),.235,PLA.g.rotation.y,.72];KEYS.pla={dbl:vPla};KEYS.cr={tap(){setP(S.p===1?0:1)},dbl:vPla};KEYS.cl={tap(){setP(S.p===2?0:2)},dbl:vPla};KEYS.bif={dbl:()=>[hacia(BIF.W,0,.005,.016),.20]};KEYS.hoj={dbl:()=>HOJ.vista()};tag(HOJ.B,'hoj');
tag(PLA.B,'pla');tag(ZON.B,'pla');for(const k in PZ)tag(PZ[k].B,'pla');tag(CR.B,'cr');tag(CL_.B,'cl');tag(BIF.B,'bif');polK(PM_,setDial);HLG.cr=[CR.B];HLG.cl=[CL_.B];
/* ================= lectura: la pantalla del osciloscopio, ampliada, y encima, la del polímetro mientras mide ================= */
PAN_O=pantO({o:()=>S.o,R:()=>TR,E:OSE,msg:()=>MO.msg,cam(){pinta();refresca();mcSync()},an:.60,lab:'Pantalla del osciloscopio: el canal 1, la tensión del generador; el canal 2, la de la resistencia'});
const LCD=document.createElement('figure');LCD.className='lpo';LCD.append(PM_.L.dom());PAN_O.pin.el.append(repite(LCD,PM_.L));MC.push(()=>{LCD.hidden=!S.p;PAN_O.pin.el.classList.toggle('conpo',!!S.p)});LCD.onclick=()=>zoomTo('pol',...PM_.vista());
/* ================= panel ================= */
mcTabs([[0,'Circuito'],[1,'Medir <i>R</i>'],[2,'Medir <i>L</i>']],()=>S.p,setP,'Dónde están los componentes').classList.add('vcr');
// los cursores, según lo que se mide: Δt, los de tiempo; ΔV₁ y ΔV₂, los de tensión, en la escala de cada canal
const curs=k=>{const u=S.o.cu;u.on=1;u.t=k===4?0:1;if(k>4)u.s=k-5};
const TBS=[[0,'Señal'],[1,'CH1'],[2,'CH2'],[3,'Tiempo'],[4,'Δ<i>t</i>'],[5,'Δ<i>V</i><sub>1</sub>'],[6,'Δ<i>V</i><sub>2</sub>']];mcTabs(TBS,()=>S.tb,k=>{S.tb=k;if(k>3&&!OS.off){curs(k);tecla(OS.B,'cur',1);cambia()}mcSync()},'Mandos').classList.add('tbs');
const DEF=[[DE.f,DE.a],[DE.e(0),DE.p(0)],[DE.e(1),DE.p(1)],[DE.t,DE.x],[DE.c(0),DE.c(1)],[DE.c(0),DE.c(1)],[DE.c(0),DE.c(1)]];for(const i of[0,1])mcSl(()=>DEF[S.tb][i]);
mcActs([{h:()=>'<span>Auto<span class="lg">ajuste</span></span>',on:()=>tecla(OS.B,'auto')},{go:true,h:()=>'<span data-l="Seguir" data-e="Freeze">'+(S.o.run?'Parar':'Seguir')+'</span>',on:()=>tecla(OS.B,'run')},{h:()=>'<span><span class="lg">Polímetro</span><span class="sm">Polím.</span></span>',on(){if(WIN)WIN.hide();zoomTo('pol',...PM_.vista())}}]).lastChild.classList.add('bpo');ponEsq('hoj');
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,HN,HR,mov:()=>VL.n>0,fase:v=>{fL=v},nuevo(){LAB=newLab();SIG=null;applyState()},OS,GE,PLA,HOJ,BIF,PM_,ZON,PZ,CR,CL_,CAB,VL,HG,HS,HP,HM,HO,EXI,LAY,VIA,CO,layout,cables,setP,setDial,mide,adq,cambia,MO,MG,OSE,osLee,osMide,TR:()=>TR,SIG:()=>SIG,tauL,RT_,grande:()=>PAN_O.grande(),osPasa,OST,OSV,osT,lcd:()=>PM_.L.s};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({osc:h=>{const q=OS.en(h.point);return !q||q[0]!=='k'},gen:h=>!GE.en(h.point)});
