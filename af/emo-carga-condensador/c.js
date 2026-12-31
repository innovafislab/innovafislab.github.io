/* ================= estado ================= */
// Lo que cambia de un laboratorio a otro y se conserva durante la sesión: el valor real de cada resistencia y de cada condensador, y el error del polímetro y de la escala de la fuente
function newLab(){const u=k=>1+(rnd()-.5)*2*k;return {kR:[0,1,2,3].map(()=>u(.020)),kC:[0,1,2].map(()=>u(.030)),gA:u(.004),gV:u(.008)}}
let LAB=newLab();const SESV=1;
// montaje de partida de cada parte: n, resistencias en serie; c, condensador (0: 4,7 µF; 1: 32 µF; 2: los dos de 32 µF); V, tensión
const PAR=[{n:4,c:0,V:10},{n:1,c:1,V:10},{n:2,c:1,V:10}],NOC=['4,7','32','64'];
// al abrir, todo encendido y el condensador cargándose. sw: conmutador (0, en a; 1, en b); t, run, pa: cronómetro (segundos, en marcha, parcial); vel: a qué paso va el tiempo; d: selector del polímetro; u: tensión de cada condensador
const initState=()=>({part:0,n:4,c:0,V:10,A:1,on:1,sw:0,t:0,run:1,pa:null,vel:1,d:'DCA20µ',u:[0,0,0]});let S=initState();
const D={sw:0,V:10,I:0,tl:9,tr:9,ch:true,pend:0,av:0};
/* ================= física ================= */
const gauss=()=>{let u=0;for(let i=0;i<6;i++)u+=Math.random();return (u-3)*1.414};
const RA=1e4,CNOM=[4.7e-6,32e-6,32e-6],Ck=i=>CNOM[i]*LAB.kC[i]; // RA: resistencia del polímetro en microamperios
const Rs=()=>{let r=RA;for(let i=0;i<S.n;i++)r+=1e6*LAB.kR[i];return r},Cs=()=>S.c===2?Ck(1)+Ck(2):Ck(S.c),con=()=>S.on&&!SRC.sinRed,fem=()=>con()&&S.A>.004?S.V*LAB.gV:0,uC=()=>S.u[S.c?1:0];
// el circuito está abierto mientras se cambia de sitio una clavija o el conmutador pasa de un contacto a otro
const cerr=()=>D.sw===S.sw&&!MOV.some(q=>q.ci&&q.u<1);
// carga o descarga durante dt segundos: solución exacta mientras no cambia nada
function fisica(dt){if(!cerr()){D.I=0;return}const E=S.sw?0:fem(),R=Rs(),u=uC(),v=E+(u-E)*Math.exp(-dt/(R*Cs()));if(S.c){S.u[1]=v;if(S.c===2)S.u[2]=v}else S.u[0]=v;D.I=(E-v)/R}
/* ================= mover cosas ================= */
const sig=()=>{mcSync();D.ch=true;D.tl=9;invalidate()},PCR=()=>CRO.g.position;
// el conmutador cambia de contacto y, a la vez, el cronómetro arranca desde cero. Si una clavija está en el aire, se espera a que entre
function conmuta(){if(MOV.some(q=>q.u<1)){D.pend=1;return}S.sw=S.sw?0:1;S.t=0;S.run=1;S.pa=null;if(S.vel===0)S.vel=1;SON.palanca(SWB.g.position);sig()}
// antes de cambiar un elemento: conmutador en b y cronómetro a cero, listo para la siguiente carga
function prepara(){if(S.sw!==1){S.sw=1;SON.palanca(SWB.g.position)}S.t=0;S.run=0;S.pa=null}
function setN(n){n=cl(Math.round(n),1,4);if(n===S.n)return;prepara();S.n=n;PM_.t.va();rotulos();sig()}
function setC(c){c=cl(Math.round(c),0,2);if(c===S.c)return;const a=S.c;prepara();S.c=c;
 // primero se quitan los puentes y después las clavijas; al poner, al revés. El condensador que se quita se guarda descargado
 if(!a!==!c){S.u=[0,0,0];const e=a===2?.5:0;PM_.p.va(e);PM_.n.va(e)}
 if((a===2)!==(c===2))for(const q of PM_.b)q.va(a?0:.5);rotulos();sig()}
function setV(v,k){v=cl(Math.round(v*20)/20,0,12);if(v===S.V)return;S.V=v;if(!k)D.V=v;SRC.V.pon(D.V);sig()}
function setA(v){v=cl(v,0,2);if(v===S.A)return;S.A=v;SRC.A.pon(v);SRC.lim(con()&&v<=.004);sig()}
function setOn(v){v=v?1:0;if(v===S.on)return;S.on=v;SRC.pon(v);SRC.lim(con()&&S.A<=.004);SON.boton(SRC.g.position);sig()}
SRC.alRed=()=>{SRC.lim(con()&&S.A<=.004);sig()};
function setDial(id){if(id===S.d)return;S.d=id;MET.set(id);SON.dial(MET.g.position);sig()}
function setVel(v){S.vel=v;MET.ms=v>1?110:330;sig()}
function cronoD(){S.run=S.run?0:1;S.pa=null;CRO.pulsa(1);SON.boton(PCR(),.6);sig()}
function cronoI(){if(S.pa!==null)S.pa=null;else if(S.run)S.pa=S.t;else S.t=0;CRO.pulsa(0);SON.boton(PCR(),.6);sig()}
function setPart(p){if(p===S.part)return;S.part=p;esquema(p);const q=PAR[p];prepara();setC(q.c);setN(q.n);setV(q.V,1);if(!S.on)setOn(1);sig()}
//@@FILE esq.js
const NUM=['una resistencia','dos resistencias','tres resistencias','cuatro resistencias'],rotulos=()=>RT.rc.pon('R = '+S.n+' MΩ,  C = '+NOC[S.c]+' µF',NUM[S.n-1]+' de 1 MΩ'+(S.n>1?' en serie':''));
/* ----- clavijas y puentes que cambian de sitio: salen de donde están, van por el aire y entran en el nuevo ----- */
const MOV=[],QA=new THREE.Quaternion(),QB=new THREE.Quaternion(),PA=V3(),PB=V3(),VS=V3(),ES=V3(1,1,1),MB=new THREE.Matrix4();
const pon=(O,m)=>{m.decompose(O.g.position,O.g.quaternion,O.g.scale);O.g.updateMatrixWorld(true);O.W.copy(O.g.matrixWorld)};
// m(): matriz de su sitio, según el estado; h: lo que sube, derecha, antes de moverse, y lo que baja al llegar; por(): puntos por los que pasa, si hay algo que rodear; ci: cierra el circuito; cab: el cable que lleva detrás. va(e): cambia de sitio, después de esperar e segundos
// El cable la sigue sin saltos: sus puntos pasan poco a poco de donde están a donde quedarán (P0 → P1), levantados del lado de la clavija; y si ella da un rodeo, los que tiene más cerca lo dan también (rx, rz)
const mues=(c,n=9)=>Array.from({length:n},(_,i)=>c.getPointAt((i+1)/(n+1)));
function traslada(O,m,o){const q=Object.assign({O,m,u:1,A:new THREE.Matrix4(),h:.046,T:.95,ci:1},o);MOV.push(q);
 const sale=()=>SON.saca(O.g.position.clone(),q.ci?1:.8);
 q.pon=()=>{pon(O,m());if(q.cab)cable(q.cab)};
 q.va=(e=0)=>{q.A.copy(O.W);if(q.cab){q.P0=mues(HZ.c[q.cab]);pon(O,m());const e=K(q.cab);q.P1=mues(cabC(...e,vias(q.cab,e),{k:.014}));pon(O,q.A)}q.C=null;q.u=0;q.e=e;if(!e)sale()};
 q.paso=dt=>{if(q.u>=1)return false;if(q.e>0){q.e-=dt;if(q.e<=0)sale();return true}const a=q.u;q.u=Math.min(1,a+dt/q.T);const B=m(),u=q.u,k1=sst(0,.24,u),k2=sst(.14,.80,u),k3=1-sst(.70,1,u);q.A.decompose(PA,QA,VS);B.decompose(PB,QB,VS);PA.y+=q.h;PB.y+=q.h;if(!q.C){const l=PA.distanceTo(PB);q.C=new THREE.CatmullRomCurve3([PA.clone(),...(q.por?q.por():[PA.clone().lerp(PB,.5).add(V3(0,l*.10,0))]),PB.clone()],false,'centripetal')}q.C.getPointAt(k2,PA);const E=q.C.points,F=E[E.length-1],rx=PA.x-E[0].x-(F.x-E[0].x)*k2,rz=PA.z-E[0].z-(F.z-E[0].z)*k2;PA.y+=q.h*(k1+k3-2);QA.slerp(QB,k2);MB.compose(PA,QA,ES);pon(O,MB);
  if(q.cab&&u<1){const nu=q.P0.length+1,L=q.P0.map((p,i)=>{const r=p.clone().lerp(q.P1[i],k2),t=(i+1)/nu,w=q.cab==='B1'?t:1-t;return [r.x+rx*w*w,r.y+.062*Math.sin(Math.PI*Math.min(1,u*1.04))*sst(0,.75,w),r.z+rz*w*w]});HZ.set(q.cab,...K(q.cab),L,{k:.014})}
  if(a<.93&&u>=.93)SON.enchufa(O.g.position.clone(),q.ci?1:.8);if(u>=1){q.pon();llega()}return true};return q}
// al terminar un cambio: si se ponen en paralelo los dos botes, se reparten la carga; la corriente vuelve a los cables
function llega(){if(MOV.some(q=>q.u<1))return;if(S.c===2){const a=Ck(1),b=Ck(2);S.u[1]=S.u[2]=(a*S.u[1]+b*S.u[2])/(a+b)}else S.u[2]=0;COR.pon();if(BAKE.done)BAKE.request(520);mcSync();if(D.pend){D.pend=0;conmuta()}}
// giro de una clavija alrededor de su eje para que el cable salga hacia (x, z), en la mesa
const haciaA=(W,x,z)=>{const v=V3(x,0,z).transformDirection(new THREE.Matrix4().copy(W).invert());return MX(0,0,0,0,0,Math.atan2(-v.z,v.x))},Z4=MX(0,0,.0004);
const PM_={t:traslada(QLT,()=>{const [c,s,f,e]=SITR[S.n-1],d=LAY[LK].dt[S.n-1];return mul(CRB.W,cn6(c,s,f,e),Z4,haciaA(CRB.W,...d))},{cab:'R3',h:.050}),
 p:traslada(QLP,()=>S.c?mul(BOT.W,b32(1,-1,1),Z4,haciaA(BOT.W,...LAY[LK].dp[1])):mul(CCB.W,cn6(1,1,1,0),Z4,haciaA(CCB.W,...LAY[LK].dp[0])),{cab:'B1',h:.060,T:1.45,por(){const L=LAY[LK].por.map(q=>V3(...q));return S.c?L:L.reverse()}}),
 n:traslada(QLN,()=>S.c?mul(BOT.W,b32(1,1,1),Z4,haciaA(BOT.W,...LAY[LK].dn[1])):mul(CCB.W,cn6(0,-1,1,0),Z4,haciaA(CCB.W,...LAY[LK].dn[0])),{cab:'B2',h:.092,T:1.3,por(){const L=(LAY[LK].pon||[]).map(q=>V3(...q));if(!L.length){const a=this.A.elements,b=this.m().elements,p=V3(a[12],a[13],a[14]),q=V3(b[12],b[13],b[14]);return [p.clone().lerp(q,.5).add(V3(0,.092+p.distanceTo(q)*.10,0))]}return S.c?L:L.reverse()}})};
// puentes: puestos, uno en las hembrillas de dentro de cada lado; quitados, tumbados en la mesa. Van y vienen por ppu, sin tropezar con el polímetro, los botes ni las clavijas
PM_.b=PUS.map((O,i)=>traslada(O,()=>{if(S.c===2)return mul(BOT.W,MX(0,B32.h+.0005,(i?-1:1)*B32.z));const [x,z,a]=LAY[LK].pu[i];return mul(MX(x,PUE.w/2+.0002,z,0,a),MX(0,0,0,Math.PI/2))},{ci:0,h:.060,T:1.45,por(){const L=LAY[LK].ppu[i].map(q=>V3(...q));return S.c===2?L:L.reverse()}}));
/* ================= disposición y cables ================= */
// En S, de izquierda a derecha: la fuente, el condensador pequeño, los dos grandes y, el último, el polímetro (así lo quiere el profesor). pon: por dónde pasa, al cambiar de condensador, la clavija que viene de la fuente
// sitio de cada aparato: [x, z, giro]; pu: el de los puentes quitados, y ppu, por dónde va cada uno; por: por dónde pasa la clavija que va de un condensador a otro; dt, dp, dn: hacia dónde sale el cable de cada clavija móvil, según dónde esté; cl: hacia dónde sale el de las fijas: el rojo de la fuente (grados), los azules (grados, y 1 en la clavija que va enchufada en la otra) y los de a y b; ho: los sitios de la hoja (hojaA, emo_esq.js). S: pantalla apaisada; T: móvil en vertical, en profundidad
const LAY={S:{src:[-.268,-.155,.12],sw:[-.230,.085,.04],cr:[-.052,.105,0],cc:[-.030,-.100,0],bot:[.146,-.112,-.80],met:[.281,.004,-.10],cro:[.122,.150,-.05],pu:[[.206,.120,.5],[.250,.139,-.45]],ppu:[[[.150,.120,.060],[.098,.140,-.010]],[[.222,.130,.060],[.212,.165,-.060],[.206,.155,-.130]]],rc:-.062,por:[[.050,.130,-.040],[.140,.150,.020],[.208,.140,-.030]],pon:[[-.106,.112,-.036],[-.052,.140,-.012],[.030,.155,.004],[.108,.135,-.004]],di:[[.8,.6],[-1,.35]],dt:[[.15,.99],[.2,.98],[1,0],[.55,.84]],dp:[[1,.35],[.35,.94]],dn:[[-1,.45],[-.90,.44]],cl:[165,[10,0],[30,1],[-.82,-.57],[.91,-.42]],ho:[[-.356,.012,.05,.33]]},
 T:{src:[-.088,-.320,.08],sw:[-.150,-.135,0],cr:[-.100,.055,0],cc:[.024,-.150,0],bot:[.146,-.325,-1.0],met:[.158,.110,-.05],cro:[.038,.150,.06],pu:[[.146,.226,.5],[.192,.216,-.5]],ppu:[[[.076,.110,.150],[.070,.130,-.020],[.080,.140,-.230]],[[.228,.110,.150],[.234,.140,-.020],[.230,.150,-.230],[.214,.150,-.330]]],rc:0,rz:.040,por:[[.110,.120,-.180],[.180,.125,-.230],[.222,.115,-.290]],di:[[-.6,.8],[-.75,-.66]],dt:[[.15,.99],[.2,.98],[1,0],[.55,.84]],dp:[[1,.35],[.55,.83]],dn:[[.64,-.77],[-.95,.3]],cl:[150,[10,0],[175,1],[-.26,-.97],[.77,-.64]],ho:[[.052,-.012,-.04,.36]]}};
let LK='';const K=k=>({R1:()=>[QSP.cab(),QSA.cab()],R2:()=>[QLC.cab(),QLI.cab()],R3:()=>[QLT.cab(),MET.sal(MET.cl.mA)],B1:()=>[MET.sal(MET.cl.COM),QLP.cab()],B2:()=>[QLN.cab(),QS2.cab()],B3:()=>[QS3.cab(),QSB.cab()]})[k]();
// cable corto entre dos clavijas: sale recto de cada una y se curva como un hilo algo rígido, sin bajar de la mesa. f, g: cuánto tira cada extremo (respecto a la distancia); s: lo que además cede por su peso (m)
const curva2=(a,b,f=.42,s=.010,g=f,n=6)=>{const k=.014,A=a.p.clone().addScaledVector(a.d,k),D=b.p.clone().addScaledVector(b.d,k),l=A.distanceTo(D),B=A.clone().addScaledVector(a.d,l*f),C=D.clone().addScaledVector(b.d,l*g),L=[],m=CABR+.0004;for(let i=1;i<=n;i++){const t=i/(n+1),u=1-t,q=[u*u*u,3*u*u*t,3*u*t*t,t*t*t],e=c=>A[c]*q[0]+B[c]*q[1]+C[c]*q[2]+D[c]*q[3],y=e('y')-s*4*t*u;L.push([e('x'),y>m+.02?y:m+.02*Math.exp((y-m)/.02-1),e('z')])}return L};
const VIA={S:{R1:e=>curva2(...e,.42,.012,.32),B3:e=>curva2(...e,.40,.012,.34),R3:()=>[...[[[-.0645,.0600,.130],[-.0600,.0560,.153],[-.048,.0500,.172],[-.016,.0440,.180],[.022,.036,.172],[.051,.013,.146]],[[-.004,.0600,.118],[-.002,.0580,.138],[.008,.056,.158],[.034,.041,.157],[.057,.013,.134]],[[.040,.054,.140],[.056,.018,.124]],[[-.046,.0600,.163],[-.020,.0560,.170],[.010,.047,.170],[.036,.033,.160],[.056,.010,.134]]][S.n-1],[.068,.0024,.106],[.094,.086],[.134,.077],[.178,.075],[.214,.0050,.063],[.235,.022,.043],[.245,.046,.023]],B1:e=>[[.315,.026,.034],[.304,.0040,.052],[.278,.054],...(S.c?[[.248,.040],[.230,.010],[.222,.0050,-.040],[.215,.036,-.088]]:[[.246,.044],[.214,.030],[.172,.016],[.130,.005],[.098,-.007],[.071,.0120,-.022],[.045,.046,-.047]])],B2:e=>S.c?[[.094,.046,-.038],[.062,.0120,-.030],[.026,-.029],[-.034,-.029],[-.088,-.032],[-.130,.0080,-.052],[-.166,.036,-.094]]:curva2(...e,.52,.004,.42)},
 T:{R1:e=>curva2(...e,.42,0,.32),B3:e=>curva2(...e,.32,.004,.32),B1:e=>S.c?[[.196,.146],[.224,.130],[.234,.060],[.224,-.100],[.216,-.230]]:[[.196,.146],[.224,.130],[.234,.050],[.214,-.060],[.150,.0070,-.120],[.098,.0560,-.136]],B2:e=>S.c?[[.090,-.222],[.040,-.226]]:curva2(...e,.32,.012,.32),R3:()=>[...[[[-.1125,.0600,.080],[-.108,.0560,.103],[-.096,.0500,.122],[-.064,.0440,.130],[-.028,.036,.122],[.008,.016,.100]],[[-.052,.060,.068],[-.050,.058,.090],[-.042,.052,.110],[-.018,.036,.113],[.012,.014,.095]],[[-.004,.050,.094],[.020,.016,.088]],[[-.094,.060,.113],[-.068,.057,.122],[-.034,.0475,.119],[-.004,.0330,.111],[.022,.0140,.098]]][S.n-1],[.046,.0050,.084],[.078,.092],[.098,.120],[.112,.148]]}};
const vias=(k,e)=>{const v=VIA[LK][k];return v?v(e):curva2(...e,.45,.006,.45)};
function cable(k){const e=K(k);HZ.set(k,...e,vias(k,e),{k:.014})}
function layout(){LK=TALL?'T':'S';const L=LAY[LK];PM_.n.h=TALL?.060:.080;for(const [k,o] of[['src',SRC],['sw',SWB],['cr',CRB],['cc',CCB],['bot',BOT],['met',MET],['cro',CRO]])o.sit(...L[k]);hojaA(L.ho);{const [g,b2,b3,da,db]=L.cl,P=(q,l,a)=>mul(SRC.W,SRC.F,MX(F12[q][0],F12[q][1],.0016+(l?CLH+.0001:0)),MX(0,0,0,0,0,a*DEG)),C=(q,d)=>mul(SWB.W,cajaH(...CO2.sit[q],CO2.h),Z4,haciaA(SWB.W,...d));pon(QSP,P('p',0,g));pon(QS2,P('n',b2[1],b2[0]));pon(QS3,P('n',b3[1],b3[0]));pon(QSA,C('a',da));pon(QSB,C('b',db))}pon(QLC,mul(SWB.W,cajaH(...CO2.sit.c,CO2.h),Z4,haciaA(SWB.W,...L.di[0])));pon(QLI,mul(CRB.W,cn6(0,-1,-1,0),Z4,haciaA(CRB.W,...L.di[1])));for(const q of MOV)q.pon();for(const k of['R1','R2','B3'])cable(k);
 {const s=SRC.red();HR.set('M1',...redC(s,s.p.x-.020,[[s.p.x-.008,s.p.z-.090]]))}COR.pon();
 {const p=hacia(MET.W,0,0,.0230);RT.met.position.set(p.x,.0003,p.z);RT.met.rotation.y=MET.g.rotation.y;const q=hacia(CRB.W,L.rc,0,CN6.d/2+(L.rz||.0210));RT.rc.position.set(q.x,.0003,q.z);RT.rc.rotation.y=CRB.g.rotation.y;const s=hacia(SWB.W,0,0,CO2.d/2+.0215);RT.sw.position.set(s.x,.0003,s.z);RT.sw.rotation.y=SWB.g.rotation.y;RT.sw.visible=!TALL;for(const k in RT)RT[k].updateMatrixWorld(true)}}
/* ================= vistas ================= */
const VW={S:[.02,.58],T:[.02,.64],P:[.02,.58]};
function applyState(){D.V=S.V;D.sw=S.sw;D.pend=0;SRC.V.pon(S.V);SRC.A.pon(S.A);SRC.pon(S.on);SRC.lim(con()&&S.A<=.004);SWB.pon(S.sw);MET.set(S.d);MET.ms=S.vel>1?110:330;for(const q of MOV)q.u=1;if(LK){for(const q of MOV)q.pon();COR.pon()}rotulos();esquema(S.part,1);fisica(0);D.ch=true;D.tl=9;pantallas(0);invalidate()}
/* ----- las dos pantallas: el cronómetro cambia sin parar; la escena solo se vuelve a dibujar unas nueve veces por segundo ----- */
function pantallas(dt){D.tl+=dt;if(D.tl>=.030){D.tl=0;if(CRO.set(S.pa??S.t))D.ch=true}const p=podP(S.d),I=p.fn==='OHM'||p.fn==='CAP'?null:p.fn==='DCA'&&p.id!=='DCA10'?D.I*LAB.gA+(S.vel&&D.I?gauss()*1.5e-9:0):0;if(MET.lee(I))D.ch=true}
function paso(dt){let mv=false;for(const q of MOV)if(q.paso(dt))mv=true;if(CRO.paso(dt))mv=true;if(HOJA.paso(dt))mv=true;
 if(D.sw!==S.sw){D.sw=S.sw?Math.min(1,D.sw+dt/.10):Math.max(0,D.sw-dt/.10);SWB.pon(sst(0,1,D.sw));mv=true}
 if(D.V!==S.V){const e=S.V-D.V,p=dt*22;D.V=Math.abs(e)<=p?S.V:D.V+Math.sign(e)*p;SRC.V.pon(D.V);mv=true}
 const v=S.vel*dt;fisica(v);if(S.run)S.t+=v;pantallas(dt);D.tr+=dt;if(D.ch&&D.tr>.105){D.ch=false;D.tr=0;refresca()}
 if(AUGON||D.av)mv=augPaso(dt)||mv;return mv?true:S.vel&&(S.run||Math.abs(D.I)>2e-9)||D.ch?2:false}
/* ================= lo que no se ve: la corriente por los cables y la carga de las armaduras ================= */
function augPaso(dt){const i=D.I/1e-5,on=AUGON;D.av=on;COR.set('R1',S.sw?0:i);COR.set('B3',S.sw?i:0);for(const k of['R2','R3','B1','B2'])COR.set(k,i);COR.anda(on,dt);CAG.forEach((c,j)=>{c.g.visible=on;if(!on)return;c.g.rotation.y=az-c.O.g.rotation.y;const n=Math.abs(S.u[j]*Ck(j))/QSG;for(const q of c.q)q.n(n)});NIV.forEach((q,j)=>q.pon(on?Math.abs(S.u[j])/12:-1));return true}
function augSync(){invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){const n=(v,a,b)=>typeof v==='number'&&v>=a&&v<=b;if(!(Array.isArray(x.kR)&&x.kR.length===4&&x.kR.every(v=>n(v,.97,1.03))&&Array.isArray(x.kC)&&x.kC.length===3&&x.kC.every(v=>n(v,.96,1.04))&&n(x.gA,.99,1.01)&&n(x.gV,.98,1.02)))return;LAB={kR:x.kR.slice(),kC:x.kC.slice(),gA:x.gA,gV:x.gV};const r=(k,a,b,d)=>Math.round(f(k,a,b,d));S={part:r('part',0,2,0),n:r('n',1,4,4),c:r('c',0,2,0),V:f('V',0,12,10),A:f('A',0,2,1),on:r('on',0,1,1),sw:r('sw',0,1,0),t:f('t',0,6000,0),run:r('run',0,1,1),pa:n(s.pa,0,6000)?s.pa:null,vel:[0,1,5,15].includes(s.vel)?s.vel:1,d:POD.some(p=>p.id===s.d)?s.d:'DCA20µ',u:Array.isArray(s.u)&&s.u.length===3&&s.u.every(v=>n(v,-13,13))?s.u.slice():[0,0,0]}}
/* ================= piezas que se manejan ================= */
// en: un punto tocado, en los ejes de un aparato. Con dcl (motor/core.js), el doble clic solo acerca donde no hay nada que pulsar: ni el mando del conmutador, ni los pulsadores del cronómetro, ni una resistencia o un condensador que esté por elegir
const enP=(h,O)=>h.point.clone().applyMatrix4(new THREE.Matrix4().copy(O.W).invert()),cualR=h=>{const p=enP(h,CRB);return p.x<-.025?1:p.z<.018?(p.x<.050?1:2):p.x>.050?3:4};
const KEYS={ho:{dbl:hojaV},src:{dbl:()=>SRC.vista()},sw:{dcl:h=>{const p=enP(h,SWB);return Math.hypot(p.x,p.z)>.026},tap:conmuta,dbl:()=>[SWB.cen(),.30,SWB.g.rotation.y,.80]},cr:{dbl:()=>[CRB.cen(),TALL?.48:.34,CRB.g.rotation.y,.72],dcl:h=>cualR(h)===S.n,tap(h){setN(cualR(h))}},
 cc:{dcl:()=>S.c===0,tap(){setC(0)},dbl:()=>[CCB.cen(),TALL?.48:.32,CCB.g.rotation.y,.62]},bot:{dcl:()=>S.c>0,tap(){if(!S.c)setC(1)},dbl:()=>[BOT.cen(),TALL?.62:.50,BOT.g.rotation.y+.62,.46]},pu:{tap(){setC(S.c===2?1:2)},dbl:()=>[V3().setFromMatrixPosition(PUS[0].W).add(V3().setFromMatrixPosition(PUS[1].W)).multiplyScalar(.5),S.c===2?.40:.34,S.c===2?BOT.g.rotation.y+1.35:0,S.c===2?1.02:.70]},
 crd:{tap:cronoD,dbl:()=>[CRO.cen(),.26,CRO.g.rotation.y,1.0]},cri:{tap:cronoI},cro:{dcl:h=>enP(h,CRO).z>=-.0130,tap(h){const p=enP(h,CRO);if(p.z<-.0130)(p.x>0?cronoD:cronoI)()}},int:{tap(){setOn(!S.on)},dbl:()=>SRC.vista()}};KEYS.cri.dbl=KEYS.cro.dbl=KEYS.crd.dbl;KEYS.plt={dbl:KEYS.cr.dbl};KEYS.plc={dbl:()=>S.c?KEYS.bot.dbl():KEYS.cc.dbl()};
tag(HOJA.B,'ho');tag(SRC.B,'src');tag(SRC.S,'int');tag(SWB.B,'sw');tag(SWB.P,'sw');tag(CRB.B,'cr');tag(CCB.B,'cc');tag(BOT.B,'bot');tag(CRO.B,'cro');tag(CRO.bt[0].B,'cri');tag(CRO.bt[1].B,'crd');tag(QLC.B,'sw');tag(QLI.B,'cr');tag(QLT.B,'plt');tag(QLP.B,'plc');tag(QLN.B,'plc');for(const p of PUS)tag(p.B,'pu');
polK(MET,setDial);mandoK('vV',SRC.V,{get:()=>S.V,set:setV,p:.1,r:1},KEYS.src.dbl);mandoK('vA',SRC.A,{get:()=>S.A,set:setA,p:.02,r:.2},KEYS.src.dbl);
const HLG={V:[SRC.V.B]};
/* ================= lectura: el polímetro y el cronómetro ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g};
const PIN=mkPin('pinL','','Lo que marcan el polímetro y el cronómetro',{cls:'lect fix lcds'});PIN.el.append(repite(fig('Intensidad <i>I</i>',MET.L.dom()),MET.L),repite(fig('Cronómetro <i>t</i> (min:s)',CHR.dom('dcr')),CHR,.74));
ventanitas(PIN,{port:['vfi','viz','vsd','vde'],movil:['vsi','vfi','viz','vsd'],tumb:['vfi','vsi','viz','vsd']});hojaFit(()=>LAY[LK].ho);
DESK.more=()=>{const L=[];for(const [q,w] of[[RT.met,.120],[RT.rc,.138]])for(const x of[-1,1])L.push(hacia(q.matrixWorld,x*w*.42,0,.0130));for(const [x,z] of LAY[LK].pu)for(const s of[-1,1])L.push(V3(x+.018*s,.006,z+.010*s));for(const s of[-1,1])for(const t of[-1,1])L.push(hacia(HOJA.W,s*HOJA.w/2,0,t*HOJA.h/2));return L};
/* ================= panel ================= */
partes([['1','capacidad'],['2','resistencia'],['3','tensión']],()=>S.part,setPart);
// un botón por condensador en la parte 1 y por número de resistencias en la 2; en la 3, la tensión de la fuente
{const row=mcRow('segs cob');row.setAttribute('role','group');for(let j=0;j<4;j++){const b=document.createElement('button');b.type='button';b.className='mmbtn seg';b.onclick=()=>S.part?setN(j+1):setC(j);row.appendChild(b);MC.push(()=>{const v=S.part===1||S.part===0&&j<3;if(b._v!==v){b._v=v;b.style.display=v?'':'none'}const t='<span>'+(S.part?(j+1)+' MΩ':NOC[j]+' µF')+'</span>',on=S.part?S.n===j+1:S.c===j;if(b._t!==t){b._t=t;b.innerHTML=t}if(b._on!==on){b._on=on;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}})}
 MC.push(()=>{const v=S.part<2;if(row._v===v)return;row._v=v;row.style.display=v?'':'none';row.setAttribute('aria-label',S.part?'Resistencias en serie':'Condensador')})}
{const r=mcSl(()=>S.part===2?{l:()=>'Tensión',n:'Tensión de la fuente',a:0,b:12,s:.05,f:.1,g:()=>S.V,w:setV,hl:'V'}:null).parentNode;r.classList.add('ten3');MC.push(()=>{const v=S.part===2;if(r._v===v)return;r._v=v;r.style.display=v?'':'none'})}
mcTabs([[0,'Pausa'],[1,'×1'],[5,'×5'],[15,'×15']],()=>S.vel,setVel,'Paso del tiempo').classList.add('vel');
mcActs([{go:true,h:()=>S.sw?'<span class="two">Cargar<br><small>posición a</small></span>':'<span class="two">Descargar<br><small>posición b</small></span>',on:conmuta},{h:()=>{const p=podP(MET.pos);return '<span class="two">Polímetro<br><small>'+p.sy+' '+p.lab+'</small></span>'},on(){zoomTo('a1',...MET.vista())}},{h:()=>zb&&zb.key==='ho'?'<span class="two">Volver al<br>montaje</span>':'<span class="two">Ver el<br>esquema</span>',on(){zoomTo('ho',...hojaV());mcSync()}}]);
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,HOJA,SRC,SWB,QSP,QS2,QS3,QSA,QSB,CRB,CCB,BOT,CRO,MET,QLT,QLP,QLN,PUS,HZ,HR,COR,D,MOV,PM_,Rs,Cs,fem,uC,cerr,fisica,conmuta,setN,setC,setV,setA,setOn,setDial,setVel,setPart,cronoD,cronoI,cable,VIA,LAY,layout,salta(){for(const q of MOV)if(q.u<1){q.u=1;q.pon()}D.sw=S.sw;D.V=S.V;SWB.pon(S.sw);SRC.V.pon(S.V);llega();fisica(0);D.ch=true;pantallas(0);invalidate()},pasa(t,h=.04){for(let q=0;q<t;q+=h)paso(h);invalidate()},paso};
