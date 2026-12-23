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
const senal=()=>{SIG=Object.assign(regimen(S.g,tauR()),{p:S.p,ab:CAM_B.on,on:S.g.on});OSE.per=SIG.on?SIG.T:0};
const iu=(q,u)=>q.ab?0:(q.vg(u)-q.vc(u))/(LAB.r+RGE);
const OSE={per:.02,n:.016,v(i,t){const q=SIG;let u=t/q.T;u-=Math.floor(u);const c=iu(q,u),v=i?(q.ab?0:q.p?c*LAB.r:q.vc(u)):q.vg(u)-c*RGE;return v*LAB.g[i]+LAB.z[i]*OSV[S.o.c[i].v]}};
/* ================= el osciloscopio y el generador ================= */
let TR=null,tA=0;
const PCV=document.createElement('canvas');PCV.className='osg';
let GPI=1.2;const pinta=()=>{if(!TR)return;TR.pt=AUGON&&S.o.run?ptx():null;OS.D.set({o:S.o,R:TR,E:OSE,msg:MO.msg});pintaP();OS.marcha(S.o.run)};
function pintaP(){const w=PCV.clientWidth;if(!w)return;const d=Math.min(3,Math.max(2,devicePixelRatio||1)),W=Math.round(w*d),H=Math.round(PCV.clientHeight*d);if(PCV.width!==W||PCV.height!==H){PCV.width=W;PCV.height=H}osGrande(PCV.getContext('2d'),W,H,{o:S.o,R:TR,E:OSE,msg:MO.msg,g:GPI,n:2})}
// una pasada nueva; si está parado, solo se vuelve a colocar la que había
function adq(){if(S.o.run||!SIG)senal();TR=osPasa(S.o,OSE,TR);pinta()}
const cambia=()=>{adq();refresca();mcSync()},HS_=typeof SON==='object';
// los tics de una rueda no se amontonan por deprisa que se gire
let tM=0;const tic=(v,r,p)=>{const t=performance.now();if(!HS_||t-tM<26)return;tM=t;SON.golpe('salto',{v,r,pos:p})},suena=q=>{if(!HS_)return;const p=()=>OS.cen();q==='muesca'?tic(.10,1.55,p):q==='rele'?SON.golpe('rele',{v:.34,r:1.05,pos:p}):SON.golpe('goma',{v:.30,r:1.5,pos:p})},suenaG=q=>{if(!HS_)return;const p=GE.g.position;q==='muesca'?tic(.09,1.35,p):(SON.golpe('goma',{v:.22,r:1.6,pos:p}),SON.golpe('pitido',{v:.05,r:.66,az:0,pos:p}))};
const MO=osMandos(OS,{o:()=>S.o,E:()=>OSE,al:suena,cam:cambia,t0:osT(2e-6),t1:osT(.1)}),pintaG=()=>GE.D.set({g:S.g}),MG=gdMandos(GE,{g:()=>S.g,al:suenaG,cam(){pintaG();cambia()}});
/* ================= cambiar R y C de sitio ================= */
// Se sacan los dos de sus agujeros, se cruzan en el aire y se vuelven a meter: nada más se toca
const CAM_B={on:false,t:0,u:0},XR=[(xN(0)+xN(1))/2,(xN(1)+xN(2))/2],ZH=PI.z('h');
function pone(u){const s=ease(cl((u-.30)/.40,0,1)),al=u<.30?ease(u/.30):u>.70?ease((1-u)/.30):1,x=XR[0]+(XR[1]-XR[0])*s;GR.position.set(x,.030*al,ZH);GC.position.set(XR[0]+XR[1]-x,.046*al,ZH);GR.updateMatrixWorld(true);GC.updateMatrixWorld(true)}
function setP(p){if(p===S.p)return;S.p=p;if(!CAM_B.on){CAM_B.on=true;CAM_B.u=p?0:1}saca();cambia();mcSync();invalidate()}
const saca=()=>{if(HS_){SON.golpe('plastico',{v:.10,r:1.5,pos:PLA.g.position});SON.golpe('plastico',{v:.08,r:1.8,t:.05,pos:PLA.g.position})}},mete=()=>{if(HS_){SON.golpe('plastico',{v:.14,r:1.2,pos:PLA.g.position});SON.golpe('plastico',{v:.11,r:1.4,t:.045,pos:PLA.g.position})}};
/* ================= disposición y cables ================= */
// sitio de cada aparato: [x, z, giro]. S: pantalla apaisada; T: móvil en vertical
const LAY={S:{osc:[.125,-.135,0],gen:[-.190,-.110,.05],pla:[.135,.160,0],bif:[-.010,.150,.75]},T:{osc:[.055,-.190,0],gen:[-.107,.118,.05],pla:[.100,.106,0],bif:[-.004,.172,.85]}};let LK='';
// por dónde pasan en la mesa los cables que, si no, rozarían algo. Los de masa, en las medidas de la placa: el del canal 1 pasa por debajo de la otra sonda y el del canal 2 lo rodea por fuera
const VIA={S:{G:{v:[[-.128,-.004],[-.070,.034],[-.036,.090]]},R:{v:[[.046,.197],[.072,.211]]},K:{v:[[.040,.208],[.078,.231],[.112,.226]]}},T:{}},VM={M0:[[-.0035,.0030,-.089],[.004,-.084],[.030,-.081],[.053,-.062]],M1:[[.045,-.098],[.080,-.086],[.101,-.052],[.094,.0115,-.020]]};
const sal=(O,k)=>O.sal(EXI[k]);
function cables(){const V=VIA[LK],s=(H,n,A,Z)=>{const q=V[n]||{};H.set(n,A,Z,q.v,q.o||{})};s(HG,'G',sal(GE,'g'),sal(BIF,'be'));for(const i of[0,1]){s(HS,'S'+i,sal(OS,'o'+i),sal(PLA,'s'+i));HM.set('M'+i,sal(PLA,'m'+i),sal(PLA,'n'+(1-i)),VM['M'+i].map(q=>{const p=hacia(PLA.W,q[0],q.length>2?q[1]:.0011,q[q.length-1]);return [p.x,p.y,p.z]}),{k:i?.010:.003,k2:.010})}s(HP,'R',sal(BIF,'br'),sal(PLA,'r'));s(HP,'K',sal(BIF,'bk'),sal(PLA,'k'));
 {const a=OS.red();HR.set('O',...redA(a,a.p.x-.028,[[a.p.x-.020,a.p.z-.055]]))}{const a=GE.red();HN.set('N',...redA(a,a.p.x+.016,[[a.p.x+.005,a.p.z-.034]]))}
 COP.pon();caminos()}
// el camino de la corriente por los componentes y por dentro de la placa
function caminos(){const w=(x,y,z)=>V3(x,y,z).applyMatrix4(PLA.W),y=PI.H,z=ZH,a=xN(0),b=xN(1),c=xN(2),lin3=P=>{const q=piCod(P.map(p=>w(...p).toArray()),.0011);q.L=q.getLength();return q};const m=(a+b)/2,n=(b+c)/2,hR=y+.0044,hC=y+.0034,R=(u,v,k)=>S.p===k?[[u,y,z],[u,hR,z],[v,hR,z]]:[[u,y,z],[u,hC,z],[v,hC+.0012,z]];HC.c={L1:lin3(R(a,m-.0028*1,0)),L2:lin3(R(b,m+.0028,0).reverse()),L3:lin3(R(b,n-.0028,1)),L4:lin3(R(c,n+.0028,1).reverse())};CORC.pon();for(const k in CORC.L){const e=CORC.L[k];if(e.c)e.m.uniforms.uL.value=e.c.L*7}}
function layout(){LK=TALL?'T':'S';const L=LAY[LK];for(const [k,o] of[['osc',OS],['gen',GE],['pla',PLA],['bif',BIF]])o.sit(...L[k]);pone(S.p);cables()}
/* ================= vistas y piezas que se manejan ================= */
const VW={S:[-.02,.47],T:[0,.54],P:[-.02,.47]};
function applyState(){CAM_B.on=false;CAM_B.u=S.p;pone(S.p);if(LK)caminos();pintaG();adq();mcSync();invalidate()}
// a cámara lenta, una vuelta de la señal dura 6 s
const TL=6;let fL=0;const ptx=()=>{const t=fL*SIG.T,o=S.o,td=OST[o.t];if(!OSE.per)return null;let x=o.x+(t-((TR.t0%SIG.T)+SIG.T)%SIG.T)/td;const p=SIG.T/td;while(x-p>=-7.6)x-=p;while(x<-7.6)x+=p;return x<=7.6?x:null};
const VIS={q:null};
function paso(dt){let mv=false;if(CAM_B.on){const z=S.p?1:0,d=z-CAM_B.u,q=dt/1.5;CAM_B.u=Math.abs(d)<=q?z:CAM_B.u+Math.sign(d)*q;pone(CAM_B.u);if(CAM_B.u===z){CAM_B.on=false;mete();caminos();cambia()}mv=true}
 tA+=dt;if(AUGON&&SIG&&SIG.on&&!CAM_B.on){fL=(fL+dt/TL)%1;const c=iu(SIG,fL),k=c/2e-3;COP.set('R',k);COP.set('K',-k);for(const n in HC.c)CORC.set(n,k);COP.anda(true,dt);CORC.anda(true,dt);carga(SIG.vc(fL));if(tA>.05){tA=0;S.o.run?adq():pinta()}mv=true}else{if(VIS.q){COP.anda(false,0);CORC.anda(false,0);carga(0);VIS.q=null;mv=true}if(tA>.19&&S.o.run){tA=0;adq();refresca()}}
 return mv?true:S.o.run?2:false}
// las cargas de las armaduras, + en la que está a mayor potencial: de cerca, cinco signos en cada lado; de lejos, uno solo más grande
const QG=new THREE.Group();GC.add(QG);const QD=[-1,1].map(s=>[[4.6,7.0],[4.6,10.0],[4.6,13.0],[7.6,8.5],[7.6,11.5]].map(([x,y])=>[s*x/1000,PI.H+y/1000,0])),QS=[-1,1].map((s,i)=>[1,-1].map(q=>[cargas(QG,QD[i],q,.0027),cargas(QG,[[s*.0088,PI.H+.0150,0]],q,.006)]));
for(const l of QS)for(const p of l)p[1].q.material.depthTest=false;
function carga(v){const m=Math.max(1e-6,S.g.a/2+Math.abs(S.g.o)),x=Math.min(1,Math.abs(v)/m),pm=box.clientHeight/(2*dist*Math.tan(CAM.fov*DEG/2)),le=.0027*pm<9;VIS.q=true;
 // el lado izquierdo es siempre el que da al generador
 QS.forEach((l,i)=>l.forEach((p,j)=>{const on=(v>=0)===(i===j)?x:0;p[0].n(le?0:5*on);p[1].n(le?on:0);if(le)p[1].q.material.uniforms.uH.value=(PM()?15:17)/pm}))}carga(0);VIS.q=null;
function augSync(){tA=1;if(!AUGON){TR&&(TR.pt=null);pinta()}invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){const ok=(v,a,b)=>typeof v==='number'&&v>=a&&v<=b;if(!(ok(x.r,970,1030)&&ok(x.c,9.2e-7,1.02e-6)&&[0,1].every(i=>ok(x.g[i],.98,1.02)&&ok(x.z[i],-.04,.04))))return;LAB={r:x.r,c:x.c,g:x.g.map(Number),z:x.z.map(Number)};S=initState();S.p=s.p?1:0;S.tb=Math.round(f('tb',0,4,4));
 const g=s.g||{},o=s.o||{},n=(q,k,a,b,d)=>{const v=+q[k];return isFinite(v)?cl(v,a,b):d};S.g=Object.assign(gdIni(),{f:n(g,'f',.01,1.5e7,50),a:n(g,'a',0,20,2),o:n(g,'o',-9.99,9.99,0),d:n(g,'d',.1,99.9,50),w:Math.round(n(g,'w',0,2,1)),on:g.on===0?0:1,s:Math.round(n(g,'s',0,3,0))});
 const O=S.o;for(const i of[0,1]){const c=(o.c||[])[i]||{};O.c[i]={on:c.on===0?0:1,v:Math.round(n(c,'v',0,9,i?6:7)),p:n(c,'p',-4,4,i?-1.4:2.6),ac:Math.round(n(c,'ac',0,2,0)),inv:c.inv?1:0}}O.run=o.run===0?0:1;O.t=Math.round(n(o,'t',osT(2e-6),osT(.1),osT(1e-3)));O.x=n(o,'x',-7.6,7.6,-6);const r=o.tr||{},u=o.cu||{};O.tr={s:r.s?1:0,l:n(r,'l',-40,40,0),e:r.e?1:0,m:r.m?1:0};const q=(v,m,d)=>[0,1].map(i=>{const z=+(v||[])[i];return isFinite(z)?cl(z,-m,m):d[i]});O.cu={on:u.on===0?0:1,t:Math.round(n(u,'t',0,3,3)),l:Math.round(n(u,'l',0,2,1)),s:u.s?1:0,x:q(u.x,7.6,[-6,-3]),y:q(u.y,4,[1,-1])};
 O.me=(Array.isArray(o.me)?o.me:[]).filter(m=>Array.isArray(m)&&(m[0]===0||m[0]===1)&&OSM[m[1]]).slice(0,8);O.aq=o.aq?1:0;O.ma=Math.round(n(o,'ma',0,2,0));O.mp=n(o,'mp',-4,4,0);O.mv=Math.round(n(o,'mv',0,9,6))}
/* ----- mandos del osciloscopio y del generador: las ruedas se giran arrastrándolas alrededor de su centro; una pulsación las pone a cero; las teclas se pulsan ----- */
const TOC={p:null};
// giro de una rueda de centro C (en la escena) y radio r: en pantalla, de muesca en muesca; f(n)
const girar=(C,r,e,f)=>{const [cx,cy]=__app.scrP(C),b=__app.scrP(C.clone().add(V3(r,0,0))),R=Math.max(16,Math.hypot(b[0]-cx,b[1]-cy)*.75);let x=e.clientX-cx,y=e.clientY-cy,a=0;return {move(q){const X=q.clientX-cx,Y=q.clientY-cy,u=(x+X)/2,v=(y+Y)/2;a+=(u*(Y-y)-v*(X-x))/Math.max(u*u+v*v,R*R);x=X;y=Y;const n=Math.trunc(a/(15*DEG));if(n){a-=n*15*DEG;f(n)}}}};
const KEYS={osc:{grab(h,e){TOC.p=h.point;const q=OS.en(h.point);return q&&q[0]==='k'?girar(OS.pt(q[2],q[3],.012),.0073,e,n=>MO.rueda(q[1],n)):null},tap(h){const q=OS.en(h.point);if(!q)return;q[0]==='k'?MO.cero(q[1]):q[0]==='b'?MO.pulsa(q[1]):q[0]==='s'?MO.menu(q[1]):0},dbl(){const q=TOC.p&&OS.en(TOC.p);return OS.vista(q&&q[0]==='p')}},
 gen:{grab(h,e){const q=GE.en(h.point);return q&&q[0]==='k'?girar(GE.pt(...GD.K,.016),.0112,e,n=>MG.rueda(n)):null},tap(h){const q=GE.en(h.point);if(!q)return;q[0]==='b'?MG.pulsa(q[1]):q[0]==='s'?MG.menu(q[1]):0},dbl:()=>GE.vista()},
 pla:{dbl:()=>[hacia(PLA.W,0,.012,-.004),.235,PLA.g.rotation.y,.72]}};
KEYS.com={tap(){setP(S.p?0:1)},dbl:KEYS.pla.dbl};KEYS.bif={dbl:()=>[hacia(BIF.W,0,.005,.016),.20]};
tag(OS.B,'osc');tag(OS.R.B,'osc');tag(GE.B,'gen');tag(GE.R.B,'gen');tag(PLA.B,'pla');tag(PZR,'com');tag(PZC,'com');tag(BIF.B,'bif');
// las piezas que se iluminan al usar los deslizadores
const HLG={com:[PZR,PZC]};{const g=new THREE.CylinderGeometry(.0076,.0078,.0150,28).rotateX(Math.PI/2).translate(0,0,.0072),mk=(P,F,x,y,z,s)=>{const q=new THREE.Mesh(g,new THREE.MeshBasicMaterial({visible:false}));q.applyMatrix4(mul(F,MX(x/1000,y/1000,z)));if(s)q.scale.setScalar(s);q.userData.noFit=true;q.visible=false;P.g.add(q);return [q]};for(const [k,x,y] of DO.K)HLG[k]=mk(OS,OS.F0,x,y,DO.zp);HLG.gen=mk(GE,GE.F0,...GD.K,GD.zp,1.55)}
/* ================= lectura: la pantalla, ampliada ================= */
const PIN=mkPin('pinL','','La pantalla del osciloscopio, ampliada, con las lecturas de los cursores debajo',{cls:'lect fix'});{const f=document.createElement('figure');f.className='fos';PCV.setAttribute('role','img');PCV.setAttribute('aria-label','Pantalla del osciloscopio: arriba, el canal 1, la tensión del generador; abajo, el canal 2');f.append(PCV);PIN.el.append(f)}
// en la pantalla ampliada, los cursores se arrastran; con doble clic o doble toque se ve en grande y vuelve
{let dr=null,t0=0,mv=0;const pos=e=>{const r=PCV.getBoundingClientRect(),k=800/r.width;return [((e.clientX-r.left)*k-402)/50,(30*GPI+200+4-(e.clientY-r.top)*k)/50]};PCV.style.touchAction='none';
 PCV.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();mv=0;const u=S.o.cu,[x,y]=pos(e);dr=null;if(u.on){const w=u.t===1?u.y:u.x,v=u.t===1?y:x,d=w.map(q=>Math.abs(q-v)),j=d[0]<=d[1]?0:1;if(d[j]<(e.pointerType==='touch'?1.3:.7)&&Math.abs(y)<4.4)dr={j,o:w[j]-v,w,t:u.t===1};if(dr){u.l=j;try{PCV.setPointerCapture(e.pointerId)}catch(_){}}}});
 PCV.addEventListener('pointermove',e=>{const [x,y]=pos(e);if(!dr){const u=S.o.cu;PCV.style.cursor=u.on&&Math.abs(y)<4.4&&(u.t===1?u.y.some(q=>Math.abs(q-y)<.3):u.x.some(q=>Math.abs(q-x)<.3))?(u.t===1?'ns-resize':'ew-resize'):'default';return}mv=1;const m=dr.t?4:7.6,v=cl(Math.round(((dr.t?y:x)+dr.o)/.02)*.02,-m,m);if(v!==dr.w[dr.j]){dr.w[dr.j]=v;pinta();refresca();mcSync()}});
 const up=e=>{dr=null;if(e.type==='pointerup'&&!mv){if(e.timeStamp-t0<380){t0=0;grande()}else t0=e.timeStamp}};PCV.addEventListener('pointerup',up);PCV.addEventListener('pointercancel',up)}
function grande(){const f=PIN.el.querySelector('.fos'),on=f.classList.toggle('gra');if(on){let w=Math.min(box.clientWidth-26,1040);const g=cl(620/w,1,1.95),a=800/osGA(g,2);w=Math.min(w,(box.clientHeight-(PM()?56:20))*a);GPI=g;PCV.style.setProperty('width',Math.round(w)+'px','important');PCV.style.setProperty('height',Math.round(w/a)+'px','important')}else{PCV.style.removeProperty('width');PCV.style.removeProperty('height');PCV._h=0;ajP()}pinta()}
// el tamaño de las cifras y la altura del recuadro salen de su anchura
const ajP=()=>{const w=PCV.offsetWidth;if(!w||PIN.el.querySelector('.fos').classList.contains('gra'))return false;const g=cl(620/w,1.12,1.95);if(Math.abs(g-GPI)<.01&&PCV._h)return false;GPI=g;PCV._h=1;PCV.style.setProperty('--asp',(800/osGA(g,2)).toFixed(4));return true};
ajP();ventanitas(PIN,{port:['vfi'],movil:['vfi'],tumb:['vfi']});{const f=fitV0;fitV0=()=>{const r=f();return PM()&&ciEnc(r)||r}}new ResizeObserver(()=>{if(ajP()&&!touched&&CAM.aspect)camReset();pinta()}).observe(PCV);
/* ================= panel ================= */
mcTabs([[0,'Medir <i>V</i><sub>C</sub>'],[1,'Medir <i>V</i><sub>R</sub>']],()=>S.p,setP,'Componente que mide el canal 2').classList.add('vcr');
const TBS=[[0,'Señal'],[1,'CH1'],[2,'CH2'],[3,'Tiempo'],[4,'Cursores']];mcTabs(TBS,()=>S.tb,k=>{S.tb=k;mcSync()},'Mandos').classList.add('tbs');
const co=v=>String(v).replace('.',','),FLI=[1,3.7],pF=v=>{const f=Math.pow(10,v),e=Math.pow(10,Math.floor(Math.log10(f)+1e-9)-1);return Math.round(f/e)*e},escC=i=>({l:()=>'Escala <b>'+osVx(S.o.c[i].v)+'</b>',n:'Voltios por división del canal '+(i+1),a:-9,b:0,s:1,f:1,g:()=>-S.o.c[i].v,w:v=>MO.rueda('v'+i,Math.round(v)+S.o.c[i].v),hl:'v'+i}),posC=i=>({l:()=>'Posición',n:'Posición vertical del canal '+(i+1),a:-4,b:4,s:.04,f:.04,g:()=>S.o.c[i].p,w:v=>{const n=Math.round((v-S.o.c[i].p)/.04);if(n)pasos('y'+i,n)},hl:'y'+i});
// mueve una rueda tantos pasos de los finos, sin el acelerón de girarla deprisa
const pasos=(k,n)=>{const s=Math.sign(n);let q=Math.abs(n);const o=S.o;if(k[0]==='y'){const i=+k[1];MO.nivel(i,()=>{o.c[i].p=cl(Math.round((o.c[i].p+n*.04)*25)/25,-4,4)})}else if(k==='hp')o.x=cl(Math.round((o.x+n*.04)*50)/50,-7.6,7.6);OS.gira(k,(OS.ka[k]||0)+s*Math.min(q,6)*15*DEG);suena('muesca',k);cambia()};
const curC=j=>({l:()=>'Cursor '+'ab'[j],n:'Cursor '+'ab'[j],a:S.o.cu.t===1?-4:-7.6,b:S.o.cu.t===1?4:7.6,s:.02,f:.02,g:()=>(S.o.cu.t===1?S.o.cu.y:S.o.cu.x)[j],w:v=>{const u=S.o.cu,w=u.t===1?u.y:u.x;if(!u.on)u.on=1;u.l=j;const q=Math.round(v*50)/50;if(q!==w[j]){OS.gira('m',(OS.ka.m||0)+Math.sign(q-w[j])*15*DEG);w[j]=q;suena('muesca','m');cambia()}},hl:'m'});
const DEF=[[{l:()=>'<i>f</i> = <b>'+co(+S.g.f.toPrecision(3))+' Hz</b>',n:'Frecuencia del generador',a:1,b:3.7,s:.01,f:.01,g:()=>Math.log10(cl(S.g.f,10,5000)),w:v=>{let f=pF(v);if(f===S.g.f){const e=Math.pow(10,Math.floor(Math.log10(f)+1e-9)-1);f+=Math.sign(v-Math.log10(S.g.f))*e}S.g.s=0;GE.gira(GE.a+Math.sign(f-S.g.f)*15*DEG);suenaG('muesca');MG.pon(0,cl(f,10,5000))},hl:'gen'},{l:()=>'Amplitud <b>'+co(+(S.g.a/2).toPrecision(3))+' V</b>',n:'Amplitud de la onda',a:.1,b:5,s:.1,f:.1,g:()=>S.g.a/2,w:v=>{S.g.s=1;GE.gira(GE.a+Math.sign(v-S.g.a/2)*15*DEG);suenaG('muesca');MG.pon(1,2*v)},hl:'gen'}],[escC(0),posC(0)],[escC(1),posC(1)],
 [{l:()=>'Escala <b>'+osTx(S.o.t)+'</b>',n:'Tiempo por división',a:-osT(.1),b:-osT(2e-6),s:1,f:1,g:()=>-S.o.t,w:v=>MO.rueda('hs',Math.round(v)+S.o.t),hl:'hs'},{l:()=>'Posición',n:'Posición horizontal',a:-7.6,b:7.6,s:.04,f:.04,g:()=>S.o.x,w:v=>{const n=Math.round((v-S.o.x)/.04);if(n)pasos('hp',n)},hl:'hp'}],[null,null]];
for(const i of[0,1])mcSl(()=>S.tb===4?curC(i):DEF[S.tb][i]);
mcActs([{h:()=>'<span class="lg">Ajuste automático</span><span class="sm">Auto</span>',on:()=>MO.pulsa('auto')},{go:true,h:()=>S.o.run?'<span>Parar<span class="lg"> la imagen</span></span>':'<span>Seguir<span class="lg"> midiendo</span></span>',on:()=>MO.pulsa('run')}]);
const API={mov:()=>CAM_B.on,GRC:()=>[GR,GC],fase:v=>{fL=v},nuevo(){LAB=newLab();SIG=null;adq()},OS,GE,PLA,BIF,HG,HS,HP,HM,EXI,LAY,VIA,layout,cables,setP,adq,cambia,MO,MG,OSE,osLee,TR:()=>TR,SIG:()=>SIG,tauR,grande,PCV,osPasa,OST,OSV,osT};
