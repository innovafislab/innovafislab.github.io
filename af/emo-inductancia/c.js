/* ================= estado ================= */
// Lo que cambia de un laboratorio a otro y se conserva durante la sesión: inductancia de cada solenoide (respecto a la que le toca por sus medidas), capacidad de los condensadores, base de tiempos y sensibilidad del osciloscopio y mando de frecuencia del generador. v: versión de los mandos (las escalas cambiaron: lo guardado con otra no vale)
function newLab(){const u=k=>1+(rnd()-.5)*k;return {v:2,kL:SOL.map(()=>u(.014)),kC:u(.014),gT:u(.010),gV:u(.03),gF:u(.03)}}
let LAB=newLab();const SESV=1;
// partes: qué solenoides se comparan en cada una
const PAR=[[2,5,6],[0,3,4],[0,1,2]];
// al abrir, todo encendido y con la onda en la pantalla. c: solenoide; td, vd: base de tiempos y sensibilidad; px, py: posición del trazo (cuadros); gm, gr: frecuencia del generador, gr × GMU[gm]; gs, forma (0 senoidal, 1 triangular, 2 cuadrada); ga, amplitud (V); mg: qué mandos enseña el panel; m, lo que se mide (de 0 a 6, el diámetro de cada solenoide; de 7 a 13, su longitud; 14, nada: se están cambiando); mr: 0, el diámetro, y 1, la longitud; q: lo que se abre el calibre (mm); rx: dónde está el cero de la regla, contado desde el extremo izquierdo del devanado (mm)
const initState=()=>({part:0,c:2,td:15,vd:8,px:0,py:-1.6,gm:3,gr:5,gs:2,ga:5,on:1,mg:0,m:0,mr:0,q:46,rx:-12});let S=initState();const D={};
/* ================= física ================= */
const CN=1.47e-9,CI=20e-12,L1=35e-3,R1=14; // condensadores, entrada del osciloscopio y bobina de excitación (con la salida del generador)
// solenoide i: inductancia (con la de los cables), resistencia en continua y flujo que recibe de la bobina de excitación por cada amperio
const FIS=SOL.map((q,i)=>{const R=q.d/2-q.w/2,A=Math.PI*R*R,rc=1.72e-8*q.n*2*Math.PI*R/(Math.PI*q.w*q.w/4),a=.0275,l1=.0592,F=x=>Math.sqrt((x+l1)*(x+l1)+a*a)-Math.sqrt(x*x+a*a),x0=SO.e+SO.mg+.0050;return {R,L0:inducS(q.n,R,q.l,q.w),rc,M:MU0*1200/(2*l1)*(F(x0+q.l)-F(x0))*q.n/q.l*A}});
const Lc=i=>FIS[i].L0*LAB.kL[i]+.35e-6,Ct=()=>CN*LAB.kC+CI,fG=()=>S.gr*GMU[S.gm]*LAB.gF;
// oscilador que forma el solenoide i: frecuencia propia, amortiguamiento (la resistencia del hilo sube con la frecuencia; la bobina de excitación, que está al lado, también absorbe energía) y seudofrecuencia
function osci(i){const L=Lc(i),w0=1/Math.sqrt(L*Ct()),de=66.1e-6/Math.sqrt(w0/(2*Math.PI)/1e6*1)*1,r=FIS[i].rc*(1+.55*SOL[i].w/de)*1.7,g=r/(2*L)+1/(2*1e6*Ct());return {L,w0,g,w:Math.sqrt(w0*w0-g*g)}}
// Tensión en los condensadores, t segundos después de que el generador pase a positivo. Con la onda cuadrada, cada cambio de signo es un golpe tras el que el circuito oscila libremente alrededor del nuevo valor: base, la parte lenta; env, la envolvente de la oscilación; v, el valor
function onda(){const o=osci(cu>=0?cu:S.c),f=fG(),H=.5/f,E=S.on&&cu>=0&&pl===1?FIS[cu].M*S.ga/L1:0,tau=L1/R1,W=2*Math.PI*f;
 if(S.gs===2){const c=Math.cos(o.w*H),s=Math.sin(o.w*H),e=Math.exp(-o.g*H),dr=1+e*c,di=e*s,d2=dr*dr+di*di,wr=-2*E,wi=2*E*o.g/o.w,zr=(wr*dr+wi*di)/d2,zi=(wi*dr-wr*di)/d2,E0=E*(1+Math.tanh(H/(2*tau)));
  return {E,H,o,v(t,q){t=((t%(2*H))+2*H)%(2*H);const n=t>=H,r=n?t-H:t,k=Math.exp(-o.g*r),b=E0*Math.exp(-r/tau),x=k*(zr*Math.cos(o.w*r)-zi*Math.sin(o.w*r)),sg=n?-1:1;if(q){q.b=sg*b;q.e=k*Math.hypot(zr,zi)}return sg*(b+x)}}}
 // senoidal y triangular: suma de armónicos, cada uno con la respuesta del circuito a su frecuencia
 const A=[];for(let k=0;k<(S.gs?9:1);k++){const n=2*k+1,w=n*W,a=S.gs?8/(Math.PI*Math.PI)*(k%2?-1:1)/(n*n):1,x=w*tau,h0=x/Math.hypot(1,x),p0=Math.atan2(1,x),re=o.w0*o.w0-w*w,im=2*o.g*w;A.push([w,E*a*h0*o.w0*o.w0/Math.hypot(re,im),p0-Math.atan2(im,re)])}
 return {E,H,o,v(t,q){let s=0;for(const [w,a,p] of A)s+=a*Math.sin(w*t+p);if(q){q.b=s;q.e=0}return s}}}
// instante en que salta el disparo: la primera vez que la señal sube por encima de un nivel algo positivo
function disparo(q){if(!q.E)return 0;const lv=S.gs===2?1.15*q.E:0,n=S.gs===2?Math.min(4000,Math.ceil(q.H/(.02/q.o.w*2*Math.PI))):4000,h=(S.gs===2?Math.min(q.H,3*2*Math.PI/q.o.w):2*q.H)/n;let a=q.v(0);for(let i=1;i<=n;i++){const b=q.v(i*h);if(a<lv&&b>=lv)return (i-(b-lv)/(b-a||1))*h;a=b}return 0}
/* ----- lo que se ve en la pantalla ----- */
// s lleva escrito todo lo que cambia el dibujo; la señal se calcula aquí mismo
// OSC.ent, x10, pend: su palanca de entrada (1, MASA: llega 0 V), la tecla × 10 y la de la pendiente del disparo
function senal(x,X,Y,s,u){const q=onda();if(OSC.ent===1){q.E=0;q.v=(t,z)=>{if(z)z.b=z.e=0;return 0}}const t0=disparo(q)+(OSC.pend?q.H:0),td=OTD[S.td]*LAB.gT*(OSC.x10?.1:1),vd=OVD[S.vd]/LAB.gV,SW=10.6,n=1300,P=[],B=[],z={},yy=v=>Y(cl(v/vd+S.py,-4.6,4.6)),wd=2*Math.PI/q.o.w/td; // wd: cuadros que ocupa un periodo
 if(wd>.055||!q.E||S.gs!==2)for(let i=0;i<=n;i++){const d=i/n*SW,a=d+S.px;if(a<-.1||a>10.1){P.push(null);continue}P.push([X(a),yy(q.v(t0+d*td))])}
 else{// no se distinguen las oscilaciones: una banda entre las dos envolventes, que se apaga hasta quedar en una línea
  const m=700;for(let i=0;i<m;i++){const d=(i+.5)/m*SW,a=d+S.px;if(a<-.1||a>10.1){P.push(null);continue}q.v(t0+d*td,z);if(z.e/vd>.03){B.push([X(a)-u*SW/m*.55,yy(z.b+z.e),yy(z.b-z.e),Math.min(1,.55+.4*z.e/(2*q.E)),u*SW/m*1.1]);P.push(null)}else P.push([X(a),yy(z.b)])}}
 oxTrazo(x,P,u,B)}
const oscSync=()=>{const k=[S.on,cu,pl===1,S.td,S.vd,S.px.toFixed(3),S.py.toFixed(3),S.gm,S.gr.toFixed(3),S.gs,S.ga.toFixed(2)].join('|');if(OSC.D.set(k))invalidate();};
/* ================= mover cosas ================= */
const sig=()=>{mcSync();oscSync();invalidate()};
const ent=(v,n)=>cl(Math.round(v),0,n);
function setTd(v){v=ent(v,19);if(v===S.td)return;S.td=v;OSC.T.pon(v);SON.muesca(OSC.g.position);sig()}
function setVd(v){v=ent(v,9);if(v===S.vd)return;S.vd=v;OSC.V.pon(v);SON.muesca(OSC.g.position);sig()}
function setPx(v){v=cl(v,-5,5);if(v===S.px)return;S.px=v;OSC.X.pon(v);sig()}
function setPy(v){v=cl(v,-4,4);if(v===S.py)return;S.py=v;OSC.Y.pon(v);sig()}
function setGm(v){v=ent(v,5);if(v===S.gm)return;S.gm=v;GEN.M.pon(v);SON.muesca(GEN.g.position);sig()}
function setGr(v){v=cl(v,1,10);if(v===S.gr)return;S.gr=v;GEN.R.pon(v);sig()}
function setGs(v){v=ent(v,2);if(v===S.gs)return;S.gs=v;GEN.S.pon(v);SON.muesca(GEN.g.position);sig()}
function setGa(v){v=cl(v,0,10);if(v===S.ga)return;S.ga=v;GEN.A.pon(v);sig()}
// su interruptor está detrás. mu: ya ha sonado
function setOn(v,mu){v=v?1:0;if(v===S.on)return;S.on=v;GEN.led(v);vivPon(GEN.B,'red',v);if(!mu)SON.bascula(GEN.g.position);sig()}GEN.B.enc=v=>setOn(v,1);
function setC(i){if(i===S.c)return;S.c=i;if(!PAR[S.part].includes(i)){const p=PAR.findIndex(q=>q.includes(i));if(p>=0)S.part=p}rotulos();sig()}
// cada parte se abre con la onda entera en la pantalla: la sensibilidad mayor en la que cabe
function encaja(){const E=FIS[S.c].M*S.ga/L1;if(S.gs===2&&E)for(let i=9;i>5;i--){const a=E/OVD[i];if(3*a+S.py<4.05&&S.py-a>-4.05){if(i!==S.vd){S.vd=i;OSC.V.pon(i)}return}}}
function setPart(p){if(p===S.part)return;S.part=p;esquema(p);if(!PAR[p].includes(S.c)){S.c=PAR[p][0];rotulos()}encaja();sig()}
const rotulos=()=>{const q=SOL[S.c];RT.so.pon('SOLENOIDE, '+q.n+' ESPIRAS','Ø '+Math.round(q.d*1000)+' mm,  l = '+Math.round(q.l*1000)+' mm')};
/* ----- el relevo de los solenoides: primero salen las clavijas; después, el que estaba vuelve a su sitio y el nuevo ocupa el suyo, llevados por encima de los demás; al final se enchufan las clavijas ----- */
let cu=S.c,pl=1;const us=SOL.map((_,i)=>+(i===cu)),QY=V3(0,1,0),Q0=new THREE.Quaternion(),Q1=new THREE.Quaternion(),MB=new THREE.Matrix4(),VC=V3(),V1=V3(),TIE=new THREE.Matrix4().makeBasis(V3(0,0,1),V3(-1,0,0),V3(0,-1,0)); // de pie → tumbado, con las hembrillas hacia −x
const pon=(O,m)=>{m.decompose(O.g.position,O.g.quaternion,O.g.scale);O.g.updateMatrixWorld(true);O.W.copy(O.g.matrixWorld)};
function pose(i,u){const o=SOS[i],s=LAY[LK].sit[i],h=o.H/2,um=sst(.24,.78,u);Q0.setFromAxisAngle(QY,s[2]);Q1.setFromRotationMatrix(mul(MX(0,0,0,0,EXC.g.rotation.y),TIE));VC.set(s[0],h,s[1]);V1.copy(hacia(EXC.W,-EXB.L/2-.0006-h,SO.ch,0));VC.lerp(V1,um);VC.y=u<.28?h+.190*sst(0,.28,u):u<.70?h+.190+(.250-h-.190)*sst(.28,.62,u):.250+(V1.y-.250)*sst(.70,1,u);Q0.slerp(Q1,sst(.26,.66,u));MB.compose(VC,Q0,V3(1,1,1));pon(o,mul(MB,MX(0,-h,0)))}
const RZ90=MX(0,0,0,0,0,-Math.PI/2),QA=new THREE.Quaternion(),QB=new THREE.Quaternion(),PA=V3(),PB=V3(),ES=V3(1,1,1);
// clavijas: 1, metidas; 0, tumbadas en la mesa, junto al sitio de las hembrillas
function clavijas(){const i=cu>=0?cu:S.c,o=SOS[i],D=lying(i);for(const p of PLG){const m1=mul(D,o.j(p.s),MX(0,0,.0004),RZ90),e=EXC.g.rotation.y,q=hacia(EXC.W,-EXB.L/2-o.H-.038,.0050,p.s*.024),m0=mul(MX(q.x,q.y,q.z,0,e),new THREE.Matrix4().makeBasis(V3(0,0,p.s),V3(0,p.s,0),V3(-1,0,0)));
  const k1=sst(0,.66,pl),k2=sst(.60,1,pl);m0.decompose(PA,QA,VC);m1.decompose(PB,QB,VC);const n=rumbo(m1,0,0,1);PB.addScaledVector(n,.030*(1-k2));PA.lerp(PB,k1);PA.y+=.030*Math.sin(Math.PI*k1)*(1-k2);QA.slerp(QB,k1);MB.compose(PA,QA,ES);pon(p,MB)}cable('Y1');cable('Y2')}
const lying=i=>{const o=SOS[i];return mul(EXC.W,MX(-EXB.L/2-.0006,SO.ch,0),TIE)};
function relevo(dt){if(cu===S.c&&pl===1&&us[cu]===1)return false;const p0=EXC.g.position;
 if(cu!==S.c&&pl>0){if(pl===1){SON.saca(p0);SON.saca(p0,.8,.11)}const a=pl;pl=Math.max(0,pl-dt/.55);if(a===1)oscSync();if(a>.12&&pl<=.12)SON.capsula(p0,.5);clavijas();if(pl===0)cu=-1;return true}
 if(cu===-1){let li=true;for(let i=0;i<7;i++)if(i!==S.c&&us[i]>0){li=false;const a=us[i];us[i]=Math.max(0,a-dt/1.25);pose(i,us[i]);if(us[i]===0)SON.apoya(SOS[i].g.position,.9)}
  const ot=Math.max(...us.map((u,i)=>i===S.c?0:u));if(ot<.18&&us[S.c]<1){const a=us[S.c];us[S.c]=Math.min(1,a+dt/1.25);pose(S.c,us[S.c]);if(us[S.c]===1)SON.apoya(p0,.8)}
  if(li&&us[S.c]===1)cu=S.c;clavijas();return true}
 if(cu===S.c){const a=pl;pl=Math.min(1,pl+dt/.65);clavijas();if(a<.93&&pl>=.93){SON.enchufa(p0);SON.enchufa(p0,.8,.11)}if(pl===1){COR.pon();oscSync();mcSync()}return true}return false}
//@@FILE esq.js
/* ================= disposición y cables ================= */
// sitio de cada aparato: [x, z, giro]; sit: el de cada solenoide cuando está de pie. S: pantalla apaisada; T: móvil en vertical, en profundidad
const LAY={S:{osc:[-.186,-.175,.13],gen:[.106,-.215,-.03],caj:[-.250,.126,.06],exc:[.172,.118,.05],sit:[[.262,-.268,-.1],[.340,-.212,-.2],[.264,-.150,-.1],[.344,.028,-.2],[.270,.092,-.1],[.342,-.092,-.2],[.266,-.030,-.1]],ho:[[-.004,-.029,.02,.65]]},
 T:{osc:[-.118,-.196,.07],gen:[.172,-.216,-.12],caj:[-.180,.050,.04],exc:[.216,.080,.05],sit:[[-.044,.366,.1],[.039,.372,0],[.288,.366,-.1],[-.132,.352,.1],[-.217,.344,.2],[.122,.366,0],[.205,.372,0]],ho:[[.036,.492,.03,.70],[.356,-.212,-.08,.58],[.345,-.225,-.08,.46]]}};
let LK='';const K=k=>({R1:()=>[GEN.sal(GEN.cl.s),EXC.sal(EXC.cl.i)],R2:()=>[GEN.sal(GEN.cl.m),EXC.sal(EXC.cl.d)],Y1:()=>[CAJ.sal(CAJ.cl.ba),PLG[0].cab()],Y2:()=>[CAJ.sal(CAJ.cl.bb),PLG[1].cab()],B1:()=>[OSC.sal(OSC.cl.s),CAJ.sal(CAJ.cl.ob)],B2:()=>[OSC.sal(OSC.cl.m),CAJ.sal(CAJ.cl.oa)]})[k]();
// cable corto entre dos clavijas: sale recto de cada una y se curva como un hilo algo rígido, sin bajar de la mesa. f: cuánto tira cada extremo (respecto a la distancia); s: lo que además cede por su peso (m)
const curva2=(a,b,f=.42,s=.010,g=f,n=6)=>{const k=.014,A=a.p.clone().addScaledVector(a.d,k),D=b.p.clone().addScaledVector(b.d,k),l=A.distanceTo(D),B=A.clone().addScaledVector(a.d,l*f),C=D.clone().addScaledVector(b.d,l*g),L=[],m=CABR+.0004;for(let i=1;i<=n;i++){const t=i/(n+1),u=1-t,q=[u*u*u,3*u*u*t,3*u*t*t,t*t*t],e=c=>A[c]*q[0]+B[c]*q[1]+C[c]*q[2]+D[c]*q[3],y=e('y')-s*4*t*u;L.push([e('x'),y>m+.02?y:m+.02*Math.exp((y-m)/.02-1),e('z')])}return L};
const VIA={S:{R1:()=>[[.138,-.148],[.118,-.112],[.107,-.064],[.106,-.012],[.113,.028,.026],[.123,.108,.066]],R2:()=>[[.186,-.150],[.206,-.110],[.216,-.052],[.217,.0024,.012],[.215,.034,.067],[.210,.092,.097]],Y1:e=>curva2(...e,.50,.012,.55),Y2:e=>curva2(...e,.50,.012,.55),B1:()=>[[-.195,.082,-.062],[-.220,.074,-.012],[-.246,.076,.036],[-.260,.083,.080],[-.253,.080,.118]],B2:()=>[[-.160,.086,-.076],[-.172,.077,-.038],[-.194,.075,-.004],[-.217,.078,.020],[-.234,.075,.042]]},T:{R1:()=>[[.180,-.152],[.142,-.110],[.114,-.066],[.116,-.020,.003],[.138,.014,.030],[.163,.112,.032]],R2:()=>[[.244,-.158],[.274,-.140],[.302,-.100],[.318,-.044],[.320,.0024,.016],[.306,.034,.058],[.276,.096,.066]],Y1:e=>curva2(...e,.50,.012,.55),Y2:e=>curva2(...e,.50,.012,.55),B1:()=>[[-.130,.084,-.088],[-.152,.076,-.046],[-.178,.077,-.004],[-.192,.083,.030],[-.184,.080,.060]],B2:()=>[[-.096,.088,-.098],[-.108,.079,-.068],[-.128,.076,-.046],[-.149,.079,-.032],[-.163,.075,-.017]]}};
function cable(k){const e=K(k);HZ.set(k,...e,VIA[LK][k](e),{k:.014})}
function layout(){LK=TALL?'T':'S';/* en una tableta de pie sí hay sitio delante: el calibre y la regla cuentan en el encuadre, para que no queden cortados por abajo */RGG.userData.noFit=CMV.userData.noFit=CAL_T.userData.noFit=!(TALL&&innerWidth>=600);{const q=UTI[TALL?'T':PM()?'P':'S'].cal;CAL_T.position.set(q[0],.0004,q[1]);CAL_T.rotation.set(-Math.PI/2,0,q[2]);CAL_T.updateMatrixWorld(true)}const L=LAY[LK];for(const [k,o] of[['osc',OSC],['gen',GEN],['caj',CAJ],['exc',EXC]])o.sit(...L[k]);hojaA(L.ho);SOL.forEach((_,i)=>pose(i,us[i]));clavijas();for(const k of['R1','R2','B1','B2'])cable(k);
 {const s=OSC.red(),t=GEN.red();HR.set('M1',...redC(s,s.p.x-.020,[[s.p.x-.008,s.p.z-.090]]));HR.set('M2',...redC(t,t.p.x+.020,[[t.p.x+.008,t.p.z-.090]]))}COR.pon();
 // los rótulos (rotSit, emo_rot.js). Si el panel taparía el de la bobina, se corre hacia el solenoide, y el de este, lo mismo, para que no se monten
 {const x=-EXB.L/2,E=(u,v,e,d)=>[[RT.exc,EXC,u,v,e],[RT.so,EXC,x-.0950-d,d?.0590:.0640]];rotSit([TALL?[[[RT.exc,EXC,.0800,.0180],[RT.so,EXC,x-.1720,-.1120]]]:[E(0,.0640,1,0),E(-.040,.046,1,.036),E(-.050,.038,.88,.040)],[[[RT.caj,CAJ,0,CX6.d/2+.0230]]]])}CM.sync()}
/* ================= medir el solenoide conectado: el diámetro, con el calibre, y la longitud del devanado, con la regla ================= */
// Con el calibre en la mesa o en el solenoide. UTI: su sitio y el de la regla, en la mesa: S, pantalla apaisada; P, móvil apaisado, y T, de pie, donde quedan delante, fuera de la vista de partida, porque no hay sitio
const UTI={S:{cal:[-.0740,.2330,.02],reg:[-.3120,.2240,-.015]},P:{cal:[-.0800,.3400,.02],reg:[-.3120,.3400,-.015]},T:{cal:[-.0900,.5050,0],reg:[-.1000,.4500,0]}},UTQ=()=>UTI[TALL?'T':PM()?'P':'S'];
// el devanado, en el marco de la bobina de excitación: XSO, dónde apoya el solenoide; xM, su mitad; xI y xD, sus extremos. La regla se apoya de canto en la mesa y contra las dos bridas
const KV=()=>2*Math.tan(CAM.fov*Math.PI/360)*CAM.aspect,XSO=EXB.L/2+.0006,xD=-(XSO+SO.e+SO.mg),xI=i=>xD-SOL[i].l,xM=i=>(xD+xI(i))/2,YRG=.0264,ZRG=SO.R+.0007,dmm=i=>Math.round(SOL[i].d*1e5)/100,
 quieto=()=>cu===S.c&&pl===1&&us[cu]===1,arr=()=>TALL?[V3(.02,.27,.45),V3(.06,.27,.20)]:[],gEX=()=>EXC.g.rotation.y,
 vCal=i=>!TALL?[hacia(EXC.W,xM(i),SO.ch+.012,.050),Math.max(.34,.27/KV()),gEX()-.78,.46]:[hacia(EXC.W,xM(i),SO.ch,.060),.240/KV(),gEX()-.62,1.00],vReg=i=>!TALL?[hacia(EXC.W,xM(i)+.012,.020,.030),Math.max(.42,.32/KV()),gEX(),.52]:[hacia(EXC.W,xM(i)+.006,.010,.062),.225/KV(),gEX(),1.05],
 mCal=i=>mul(EXC.W,new THREE.Matrix4().makeBasis(V3(0,0,1),V3(0,1,0),V3(-1,0,0)).setPosition(xM(i),SO.ch+SOL[i].d/2+.0030,-SOL[i].d/2)),RGR={g:RGG,rest:()=>{const q=UTQ().reg;return mul(MX(q[0],.0007,q[1],0,q[2]),MX(0,0,0,-Math.PI/2))},k:'reg'},
 EXR=i=>[0,1].map(k=>({t:k?'Extremo derecho (cm)':'Extremo izquierdo (cm)',c:()=>hacia(EXC.W,k?xD:xI(i),YRG-.0052,ZRG),ancho:.0285,near:.02,far:.034})),SLR={l:()=>'Regla',n:'Posición de la regla',a:-25,b:10,s:.1,f:.5,g:()=>S.rx,w:setR},
 CM=calAqui({esp:.25,open(){S.mr=S.m>6&&S.m<14?1:S.m===14?S.mr:0;S.m=quieto()?S.c+7*S.mr:14;if(AUGON)setAug(false)},P:[...SOL.map((q,i)=>({q0:Math.round(dmm(i))+8,a:15,b:60,sal:V3(0,.075,0),via:arr,lo:()=>dmm(i),m:()=>mCal(i),v:()=>vCal(i)})),
  ...SOL.map((q,i)=>({rg:RGR,sal:V3(0,.010,.050),via:arr,m:()=>mul(EXC.W,MX(xI(i)+mm(S.rx),YRG,ZRG)),v:()=>vReg(i),sl:SLR,ex:EXR(i)})),
  {rg:{g:new THREE.Group(),rest:()=>MX(),k:'nada'},sal:V3(0,0,0),m:()=>MX(),ok:()=>false,v:()=>(S.mr?vReg:vCal)(S.c),sl:SLR,ex:EXR(0)}]});
delete CM.keys.nada;
function setR(v){v=cl(Math.round(v*10)/10,-25,10);if(v===S.rx)return;S.rx=v;CM.sync();sig()}
// qué se mide; mientras se cambia de solenoide, el aparato espera en la mesa
const apunta=()=>{if(!CM.on)return;const m=quieto()?S.c+7*S.mr:14;if(m!==S.m)CM.ir(m)},medir=r=>{if(r===S.mr&&CM.on)return;S.mr=r;if(CM.on)apunta();else{S.m=S.c+7*r;CM.show()}sig()};
/* ================= vistas ================= */
const VW={S:[-.02,.54],T:[.02,.62],P:[-.02,.56]};
function applyState(){OSC.T.pon(S.td);OSC.V.pon(S.vd);OSC.X.pon(S.px);OSC.Y.pon(S.py);GEN.M.pon(S.gm);GEN.R.pon(S.gr);GEN.S.pon(S.gs);GEN.A.pon(S.ga);GEN.led(S.on);vivPon(GEN.B,'red',S.on,1);cu=S.c;pl=1;us.fill(0);us[cu]=1;if(LK){SOL.forEach((_,i)=>pose(i,us[i]));clavijas();COR.pon()}rotulos();esquema(S.part,1);oscSync();if(LK)CM.sync();invalidate()}
/* ----- a cámara lenta: el generador da un ciclo en 8 s. Con la onda cuadrada, cada salto es un golpe tras el que el circuito del solenoide oscila alrededor del nuevo valor y se amortigua: cuanto mayor es su inductancia, más despacio. Con la senoidal y la triangular, que no dan golpes, solo sigue al generador ----- */
// Cada golpe da unas once oscilaciones antes de la siguiente; en la pantalla del osciloscopio se ven otras tantas. AR: f, el momento del ciclo; g, tensión del generador; v y u, la de los condensadores y lo deprisa que cambia; i1 e i2, las corrientes de las dos bobinas; en, cuando oscila tan deprisa que el campo parpadearía, lo que se ve de él; H, lo último que ha pasado, para los cristales
const ARH=4,ART=8,AR={f:0,t:0,q:0,g:0,v:0,u:0,i1:0,i2:0,en:0,H:[]};
AR.paso=dt=>{const n=Math.max(1,Math.ceil(dt/.003)),h=dt/n,on=S.on&&S.ga>0?Math.sqrt(S.ga/10):0,al=on?Math.pow(on,-.4):1,si=pl===1&&cu>=0,T=si?.36*Math.sqrt(Lc(cu)/Lc(2)):1,w=2*Math.PI/T,cua=S.gs===2;let j=0;
 for(let i=0;i<n;i++){AR.f=(AR.f+h)%(2*ARH);const p=AR.f/(2*ARH);let e;[e,j]=cua?p<.5?[1,4*p-1]:[-1,3-4*p]:S.gs?p<.25?[4*p,16*p*p-1]:p<.75?[2-4*p,16*p-16*p*p-3]:[4*p-4,16*p*p-32*p+15]:[Math.sin(2*Math.PI*p),-Math.cos(2*Math.PI*p)];AR.g=on*e;if(!si)AR.v=AR.u=0;else if(cua){AR.u-=(w*w*(AR.v-AR.g)+2/1.8*AR.u)*h;AR.v+=AR.u*h}else{AR.v=AR.g;AR.u=0}AR.t+=h;if(AR.t-AR.q>.0055){AR.q=AR.t;AR.H.push([AR.t,AR.g*al,AR.v/3*al])}}
 AR.T=T;AR.i1=on*j;AR.i2=AR.u/(2*w);AR.en=T<.25?.64*Math.hypot(AR.i2,cua&&si?(AR.v-AR.g)/2:0):0;let k=0;while(k<AR.H.length&&AR.H[k][0]<AR.t-ART-.1)k++;if(k)AR.H.splice(0,k)};
// dos cristales, uno encima de cada bobina: la señal que le llega a la de excitación y cómo responde el solenoide (encargo del 1 ene 2027). Con los colores de sus cables
const CRI=[cristal(AUG,{w:.128,h:.070,lt:10.5,t:'Bobina de excitación',col:'#ff9c8a'}),cristal(AUG,{w:.128,h:.070,lt:10.5,lw:.95,t:'Solenoide',col:'#ffd659'})],CRP={S:[1,.180,.008,-.134],T:[1.32,.195,.024,-.162]},CRM=V3(),CRA=V3();
AUG.cri=()=>{const [k,y,a,b]=CRP[TALL?'T':'S'],i=cu>=0?cu:S.c;CRI[0].g.position.set(a,y,0);CRI[1].g.position.set(b,y,0);CRM.set((a+b)/2,y,0);for(const q of CRI){q.g.scale.setScalar(k);q.pv=CRM;q.mira()}CRI[0].hilo(CRA.set(0,EXB.y2,0));CRI[1].hilo(CRA.set(-EXB.L/2-.0006-SOS[i].H/2,SO.ch+SOL[i].d/2,0));CRI[1].lw=.95*cl(AR.T/.2,.42,1);CRI[0].pinta(AR.H.map(q=>[q[0],q[1]]),ART);CRI[1].pinta(AR.H.map(q=>[q[0],q[2]]),ART)};
function paso(dt){let mv=relevo(dt);apunta();if(CM.paso(dt))mv=true;if(HOJA.paso(dt))mv=true;if(AUGON){if(!AUG.visible){campos();AR.H.length=0;for(let q=0;q<ART+2*ARH;q+=.02)AR.paso(.02)}AR.paso(dt);COR.set('R1',AR.i1);COR.set('R2',-AR.i1);COR.set('Y1',AR.i2*1.3);COR.set('Y2',-AR.i2*1.3);COR.anda(true,dt);AUG.lin(AR.i1,AR.i2,AR.en);AUG.cri();mv=true}else if(AUG.visible){AUG.visible=false;COR.anda(false,0);mv=true}return mv}
/* ----- líneas de los dos campos (se calculan la primera vez que se piden; las del solenoide, una vez por solenoide) ----- */
const CB={e:null,s:{},m:{e:new THREE.MeshBasicMaterial({color:lin(LB_COL),transparent:true,opacity:0,depthTest:false,depthWrite:false,toneMapped:false}),s:new THREE.MeshBasicMaterial({color:lin('#7a16e6'),transparent:true,opacity:0,depthTest:false,depthWrite:false,toneMapped:false})}};
const bobC=(R,l,n)=>(x,y)=>{let a=0,b=0;for(let i=0;i<n;i++){const q=espira(R,x-(-l/2+l*(i+.5)/n),Math.abs(y),.004);a+=q[0];b+=q[1]*Math.sign(y||1)}return [a,b]};
function lineas(R,l,x0,yc,Y0,m,L){const f=bobC(R,l,24),G=new THREE.Group(),A=[];AUG.add(G);for(const y of Y0){const a=lineaC(f,0,y,.0030,L),p=a.c?a.P:lineaC(f,0,y,-.0030,L).P.reverse().concat(a.P.slice(1));A.push(lineaB(G,p.map(q=>[x0+q[0],yc+q[1],0]),{cerrada:a.c,n:a.c?150:130,r:.00115,m,flechas:a.c?[.02,.52]:[.5]}))}return {G,A}}
function campos(){AUG.visible=true;if(!CB.e)CB.e=lineas(.0275,.0590,0,EXB.yh,[-.020,-.0125,-.005,.005,.0125,.020],CB.m.e,[-.170,.110,-EXB.yh+.0015,.120])}
AUG.lin=(i1,i2,en)=>{const c=cu>=0?cu:-1;if(c>=0&&!CB.s[c]){const o=SOS[c],q=SOL[c],e=q.d/2;CB.s[c]=lineas(q.d/2,q.l,-EXB.L/2-.0006-o.H/2,SO.ch,[-.78,-.42,.42,.78].map(k=>k*(e-.0015)),CB.m.s,[-o.H/2-.040,o.H/2+.040,-SO.ch+.0015,.095])}for(const k in CB.s)CB.s[k].G.visible=+k===c&&pl===1;CB.m.e.opacity=.85*Math.min(1,Math.sqrt(Math.abs(i1))*1.1);CB.m.s.opacity=.95*Math.min(1,Math.sqrt(en||Math.abs(i2))*1.15);if(AUG.s1!==(i1<0)){AUG.s1=i1<0;for(const l of CB.e.A)l.sen(i1<0?-1:1)}if(c>=0&&(!en&&AUG.s2!==(i2<0)||AUG.c2!==c)){AUG.s2=i2<0;AUG.c2=c;for(const l of CB.s[c].A)l.sen(i2<0?-1:1)}};
function augSync(){invalidate()}
function reinicio(){CM.hide(false);S=initState();applyState();mcSync()}
function sesLoad(s,x,f){const n=(v,a,b)=>typeof v==='number'&&v>=a&&v<=b;if(!(x.v===2&&Array.isArray(x.kL)&&x.kL.length===7&&x.kL.every(v=>n(v,.98,1.02))&&n(x.kC,.98,1.02)&&n(x.gT,.99,1.01)&&n(x.gV,.97,1.03)&&n(x.gF,.97,1.03)))return;LAB={v:2,kL:x.kL.slice(),kC:x.kC,gT:x.gT,gV:x.gV,gF:x.gF};const o=initState(),r=(k,a,b)=>Math.round(f(k,a,b,o[k]));S={part:r('part',0,2),c:r('c',0,6),td:r('td',0,19),vd:r('vd',0,9),px:f('px',-5,5,0),py:f('py',-4,4,o.py),gm:r('gm',0,5),gr:f('gr',1,10,5),gs:r('gs',0,2),ga:f('ga',0,10,5),on:r('on',0,1),mg:r('mg',0,1),m:0,mr:0,q:46,rx:f('rx',-25,10,-12)};if(!PAR[S.part].includes(S.c))S.c=PAR[S.part][0]}
/* ================= piezas que se manejan ================= */
const vP=()=>deFrente(OSC.pan(),OX.sw,OX.sh),KEYS={osc:{dbl:()=>OSC.vista()},pan:{dbl:vP},gen:{dbl:()=>{const v=GEN.vista();v[3]=.46;return v}},exc:{dbl:()=>[EXC.cen(),.34,EXC.g.rotation.y-.35,.45]},caj:{dbl:()=>[CAJ.cen(),.30,CAJ.g.rotation.y,.75]},ho:{dbl:hojaV},...CM.keys};tag(HOJA.B,'ho');tag(RGL,'reg');
tag(OSC.B,'osc');{const p=OSC.pan(),q=new THREE.Mesh(new THREE.PlaneGeometry(OX.sw,OX.sh),new THREE.MeshBasicMaterial({visible:false})),r=p.u.clone().cross(p.n);q.applyMatrix4(new THREE.Matrix4().copy(OSC.W).invert().multiply(new THREE.Matrix4().makeBasis(r,p.u,p.n).setPosition(p.c.clone().addScaledVector(p.n,.0012))));q.userData={pick:true,noFit:true,k:'pan'};OSC.g.add(q)}tag(GEN.B,'gen');tag(EXC.B,'exc');tag(CAJ.B,'caj');for(const p of PLG)tag(p.B,'plg');KEYS.plg={dbl:()=>KEYS['so'+S.c].dbl()};
mandoK('oT',OSC.T,{get:()=>S.td,set:setTd,p:1,r:1,mx:1},KEYS.osc.dbl);mandoK('oV',OSC.V,{get:()=>S.vd,set:setVd,p:1,r:1,mx:1},KEYS.osc.dbl);mandoK('oX',OSC.X,{get:()=>S.px,set:setPx,p:.05,r:.5},KEYS.osc.dbl);mandoK('oY',OSC.Y,{get:()=>S.py,set:setPy,p:.05,r:.5},KEYS.osc.dbl);
mandoK('gM',GEN.M,{get:()=>S.gm,set:setGm,p:1,r:1,mx:1},KEYS.gen.dbl);mandoK('gR',GEN.R,{get:()=>S.gr,set:setGr,p:.05,r:1},KEYS.gen.dbl);mandoK('gS',GEN.S,{get:()=>S.gs,set:setGs,p:1,r:1,mx:1},KEYS.gen.dbl);mandoK('gA',GEN.A,{get:()=>S.ga,set:setGa,p:.1,r:1},KEYS.gen.dbl);
// tocar un solenoide de los que esperan lo pone en el montaje
SOS.forEach((o,i)=>{tag(o.B,'so'+i);KEYS['so'+i]={dcl:()=>S.c===i,tap(){setC(i)},dbl:()=>us[i]===1?[hacia(o.W,0,o.H/2,0),TALL?.56:.34,EXC.g.rotation.y-(TALL?0:.55),TALL?.95:.42]:[hacia(o.W,0,o.H*.72,0),.30,o.g.rotation.y+(i===4&&!TALL?.18:0),i===3&&!TALL?.73:.55]}});
const HLG={td:[OSC.T.B],vd:[OSC.V.B],px:[OSC.X.B],py:[OSC.Y.B],gm:[GEN.M.B],gr:[GEN.R.B],gs:[GEN.S.B],ga:[GEN.A.B]};
ventanitas([]);hojaFit(()=>LAY[LK].ho);
// el encuadre vale para los siete solenoides: cuenta con el más largo en su sitio y con todos los demás de pie
DESK.more=()=>{const L=[],s=LAY[LK].sit;s.forEach((p,i)=>{for(const y of[0,soH(i)+SO.sh])for(const [a,b] of[[-1,0],[1,0],[0,1],[0,-1]])L.push(V3(p[0]+a*SO.R,y,p[1]+b*SO.R))});for(const [q,w] of[[RT.caj,.140],[RT.so,.150]])for(const x of[-1,1])L.push(hacia(q.matrixWorld,x*w*.36,0,.0130));return L};
/* ================= panel ================= */
partes([['1','número de vueltas'],['2','longitud'],['3','radio']],()=>S.part,setPart);
// un botón por solenoide de la parte en marcha
const TXC=[i=>'<i>N</i> = '+SOL[i].n,i=>'<i>l</i> = '+Math.round(SOL[i].l*1000)+' mm',i=>'<i>r</i> = '+Math.round(SOL[i].d*500)+' mm'];
{const row=mcRow('segs cob');row.setAttribute('role','group');row.setAttribute('aria-label','Solenoide que se mide');for(let j=0;j<3;j++){const b=document.createElement('button');b.type='button';b.className='mmbtn seg';b.onclick=()=>setC(PAR[S.part][j]);row.appendChild(b);MC.push(()=>{const i=PAR[S.part][j],t='<span>'+TXC[S.part](i)+'</span>',on=S.c===i;if(b._t!==t){b._t=t;b.innerHTML=t}if(b._on!==on){b._on=on;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}})}}
const SL1=mcSl(()=>S.mg?{l:()=>'Frec<span class="pq">uencia</span><span class="gq">.</span>',n:'Mando de frecuencia del generador',a:1,b:10,s:.01,f:.1,g:()=>S.gr,w:setGr,hl:'gr'}:{l:()=>otTxt(S.td).replace(' ','&nbsp;')+'<small>/div</small>',n:'Base de tiempos del osciloscopio',a:0,b:19,s:1,f:1,g:()=>S.td,w:setTd,hl:'td'});
const RMD=mcTabs([[0,'Diámetro, 2<i>r</i>'],[1,'Longitud, <i>l</i>']],()=>S.mr,medir,'Qué se mide');RMD.classList.add('rmd');SL1.parentNode.classList.add('sl1');MC.push(()=>{const o=CM.on;if(RMD._o===o)return;RMD._o=o;RMD.style.display=o?'':'none';SL1.parentNode.style.display=o?'none':''});
mcSl(()=>CM.on?S.mr?SLR:CM.P[S.c]&&{l:()=>'Abertura',n:'Abertura del calibre',a:15,b:60,s:.05,f:.05,g:()=>S.q,w:v=>{if(S.m<7)CM.set(v)}}:S.mg?{l:()=>'Escala',n:'Escala de frecuencias del generador',a:0,b:5,s:1,f:1,g:()=>S.gm,w:setGm,hl:'gm'}:{l:()=>ovTxt(S.vd).replace(' ','&nbsp;')+'<small>/div</small>',n:'Sensibilidad del canal 1',a:0,b:9,s:1,f:1,g:()=>S.vd,w:setVd,hl:'vd'});
mcSl(()=>CM.on?null:S.mg?{l:()=>'Forma',n:'Forma de la onda',a:0,b:2,s:1,f:1,g:()=>S.gs,w:setGs,hl:'gs'}:{l:()=>'Pos<span class="pq">ición</span><span class="gq">.</span> ↔',n:'Posición horizontal del trazo',a:-5,b:5,s:.01,f:.02,g:()=>S.px,w:setPx,hl:'px'});
mcSl(()=>CM.on?null:S.mg?{l:()=>'Amplitud',n:'Amplitud de la onda',a:0,b:10,s:.05,f:.1,g:()=>S.ga,w:setGa,hl:'ga'}:{l:()=>'Pos<span class="pq">ición</span><span class="gq">.</span> ↕',n:'Posición vertical del trazo',a:-4,b:4,s:.01,f:.02,g:()=>S.py,w:setPy,hl:'py'});
mcActs([{go:true,h:()=>zb&&zb.key==='pan'?'<span class="two">Volver al<br>montaje</span>':'<span class="two">Ampliar<br>pantalla</span>',on(){if(WIN)WIN.hide();zoomTo('pan',...vP());mcSync()},off:()=>CM.on},{h:()=>S.mg?'<span class="two">Mandos del<br>osciloscopio</span>':'<span class="two">Mandos del<br>generador</span>',on(){S.mg=S.mg?0:1;mcSync()},off:()=>CM.on},// el tercero: con los mandos del generador en el panel, su interruptor; si no, medir el solenoide
{h:()=>CM.on?'<span class="two">Volver al<br>montaje</span>':S.mg?S.on?'<span class="two">Apagar<br>generador</span>':'<span class="two">Encender<br>generador</span>':'<span class="two">Medir<br>2<i>r</i> y <i>l</i></span>',on(){if(CM.on)CM.hide();else if(S.mg)setOn(!S.on);else medir(S.mr)}},{h:()=>zb&&zb.key==='ho'?'<span class="two">Volver al<br>montaje</span>':'<span class="two">Ver el<br>esquema</span>',on(){zoomTo('ho',...hojaV());mcSync()},off:()=>CM.on}]);
//@@FILE dib.js
//@@FILE ayu.js
const API={CM,CMV,AR,CRI,AUG,CRP,medir,setR,quieto,RGG,AYU,HOJA,OSC,GEN,EXC,CAJ,SOS,PLG,HZ,HR,COR,FIS,osci,onda,disparo,Lc,Ct,fG,setTd,setVd,setPx,setPy,setGm,setGr,setGs,setGa,setOn,setC,setPart,cable,VIA,LAY,layout,pose,clavijas,us:()=>us,cu:()=>cu,pl:()=>pl,salta(){cu=S.c;pl=1;us.fill(0);us[cu]=1;SOL.forEach((_,i)=>pose(i,us[i]));clavijas();COR.pon();oscSync();mcSync();invalidate()},pasa(t,h=.04){for(let q=0;q<t;q+=h)relevo(h);invalidate()},paso};
