/* ================= estado ================= */
// Lo que cambia de un laboratorio a otro y se conserva durante la sesión: el valor real de lo que se mide y de las tres referencias (respecto al nominal), y el mando de frecuencia del generador
function newLab(){const u=k=>1+(rnd()-.5)*2*k;return {v:1,k0:[u(.006),u(.006),u(.010)],kR:[0,1,2].map(()=>u(.035)),kC:[0,1,2].map(()=>u(.035)),kL:[0,1,2].map(()=>u(.030)),gF:u(.02)}}
let LAB=newLab();const SESV=1;
// al abrir, todo encendido. part: qué se mide (0, resistencias; 1, capacidades; 2, autoinducciones); u: cuál de las tres desconocidas está puesta en cada parte; x: posición del cursor (mm); gm, gr: frecuencia del generador, gr × GMU[gm]; gs, forma de la onda; ga, amplitud (V)
const initState=()=>({part:0,u:[0,0,0],x:500,gm:4,gr:2,gs:0,ga:4});let S=initState();
const D={um:1,ju:false,xo:null,n:-1,L:0,ab:0};
//@@FILE esq.js
/* ================= física ================= */
// Valores nominales: resistencias (Ω), capacidades (F) y bobinas (autoinducción, resistencia en continua y cuánto sube esta a 2 kHz). Las referencias: 1 kΩ, 1 nF y 15 mH con 6 Ω
const XR=[470,1500,2200],XC=[470e-12,2.2e-9,4.7e-9],XL=[[2e-3,.8,2.2],[9e-3,2.5,1.6],[35e-3,12,1.25]],ZAU=4000,UMB=7.5e-4; // ZAU: impedancia de los auriculares; UMB: tensión más pequeña que se oye, respecto a la que hay entre los extremos del hilo
const xDiv=(a,b)=>{const d=b[0]*b[0]+b[1]*b[1];return [(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d]},xMul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
// impedancias de la desconocida y de la conocida para la frecuencia angular w
function zPar(w){const p=S.part,i=S.u[p],k=LAB.k0[p];if(p===0)return [[XR[i]*LAB.kR[i],0],[1000*k,0]];if(p===1)return [[0,-1/(w*XC[i]*LAB.kC[i])],[0,-1/(w*1e-9*k)]];const [L,R,q]=XL[i];return [[R*q,w*L*LAB.kL[i]],[7.8,w*15e-3*k]]}
// tensión que llega a los auriculares con el cursor en x (mm), respecto a la que hay entre los extremos del hilo: [parte real, parte imaginaria], sin carga, y lo que queda de ella con los auriculares puestos
function vAur(w,x){const [a,b]=zPar(w),s=[a[0]+b[0],a[1]+b[1]],r=D.ab?[1,0]:xDiv(a,s),z=D.ab?b:xDiv(xMul(a,b),s);return [x/1000-r[0],-r[1],ZAU/Math.hypot(ZAU+z[0],z[1])]}
const fG=()=>S.gr*GMU[S.gm]*LAB.gF,x0R=()=>{const w=2*Math.PI*fG(),[a,b]=zPar(w);return 1000*xDiv(a,[a[0]+b[0],a[1]+b[1]])[0]};
// sensibilidad del oído a la frecuencia f, respecto a 2 kHz (curva A, en veces)
const oido=f=>{const q=f*f,c=148693636;return 1.0945*c*q*q/((q+424.36)*Math.sqrt((q+11599.29)*(q+544496.41))*(q+c))};
const ARM=[[[1,1]],[[1,.811],[3,.090],[5,.032]],[[1,1.273],[3,.424],[5,.255],[7,.182],[9,.141]]];
// lo fuerte que se oye, en dB sobre lo mínimo que se oye
function nivel(x=S.x){const f=fG();let s=0;for(const [n,a] of ARM[S.gs]){const [p,q,k]=vAur(2*Math.PI*f*n,x),v=a*Math.hypot(p,q)*k*oido(f*n);s+=v*v}return 20*Math.log10(Math.max(1e-9,Math.sqrt(s)*S.ga/4/(UMB*D.um)))}
/* ----- el tono de los auriculares. Entre el más fuerte y el más débil hay 26 dB: así, el momento en que deja de oírse se nota también con el altavoz de un portátil ----- */
['tos','tot','toc'].forEach((n,i)=>SON.capa(n,{osc:ARM[i],g:.065}));
const NB=12,oir=()=>{const L=D.L=GEN.sinRed?-99:nivel();if(L>20&&D.ju){D.ju=false;D.um=1+(Math.random()-.5)*.24}else if(L<8)D.ju=true; // lo mínimo que se oye cambia un poco de una vez a otra
 const v=L<=0?0:Math.pow(10,-26*(1-Math.min(1,L/58))/20),f=fG();['tos','tot','toc'].forEach((n,i)=>SON.pon(n,S.gs===i?v:0,f,.025));
 const n=L<=0?0:Math.min(NB,1+Math.floor(L/5));if(n!==D.n){D.n=n;BARR.forEach((b,i)=>b.classList.toggle('on',i<n));EAR.setAttribute('aria-label',n?'Se oye el tono, nivel '+n+' de '+NB:'No se oye nada')}};
// el navegador tarda un momento en poner en marcha el sonido: hasta entonces, el nivel no se puede fijar
const resuena=()=>{mcSync();for(const t of[0,70,250,700])setTimeout(oir,t)};SON.alAbrir(resuena);{const b=$('#sndBtn');if(b)b.addEventListener('click',resuena)}
/* ================= mover cosas ================= */
const sig=()=>{mcSync();oir();invalidate()};GEN.alRed=()=>sig();
const ent=(v,n)=>cl(Math.round(v),0,n);
function setX(v){v=cl(v,20,980);if(Math.abs(v-S.x)<1e-4)return;S.x=v;ponCur();sig()}
// el cursor va solo, deslizándose, hasta un punto de la escala
function vaX(v){D.xo=cl(v,20,980);invalidate()}
function setGm(v){v=ent(v,5);if(v===S.gm)return;S.gm=v;GEN.M.pon(v);SON.muesca(GEN.g.position);sig()}
function setGr(v){v=cl(v,1,10);if(v===S.gr)return;S.gr=v;GEN.R.pon(v);sig()}
function setGs(v){v=ent(v,2);if(v===S.gs)return;S.gs=v;GEN.S.pon(v);SON.muesca(GEN.g.position);sig()}
function setGa(v){v=cl(v,0,10);if(v===S.ga)return;S.ga=v;GEN.A.pon(v);sig()}
function setPart(p){if(p===S.part)return;S.part=p;for(const q of MOV)q.u=1;coloca();esquema();sig()}
// otra desconocida: en las dos primeras partes, la cápsula de la caja vuelve a la mesa y entra la nueva; en la tercera, las dos clavijas pasan a la otra bobina
function setU(i){const p=S.part,a=S.u[p];if(i===a)return;S.u[p]=i;if(p<2){const L=p?MCO:MRE;for(let j=1;j<4;j++)if(j!==i+1&&L[j].en!==0)L[j].va(0);L[i+1].va(1,.62)}else for(const q of MBO)q.va();sig()}
/* ----- piezas que cambian de sitio: salen de donde están, van por el aire y entran en el nuevo ----- */
const MOV=[],QA=new THREE.Quaternion(),QB=new THREE.Quaternion(),PA=V3(),PB=V3(),VS=V3(),ES=V3(1,1,1),MB=new THREE.Matrix4();
const pon=(O,m)=>{m.decompose(O.g.position,O.g.quaternion,O.g.scale);O.g.updateMatrixWorld(true);O.W.copy(O.g.matrixWorld)};
// m(): matriz de su sitio, según el estado; ej: columna de esa matriz que da el eje por el que entra y sale (sin ella, la vertical); h: lo que se separa; cab: el cable que lleva detrás; w: lo que espera antes de salir (s)
function traslada(O,m,o){const q=Object.assign({O,m,u:1,w:0,A:new THREE.Matrix4(),h:.062,T:.95},o),eje=(M_,v)=>q.ej===undefined?v.set(0,1,0):v.setFromMatrixColumn(M_,q.ej),n=V3(),w=V3();MOV.push(q);
 q.pon=()=>{pon(O,m());if(q.cab)cable(q.cab)};
 q.sale=(t=0)=>{q.A.copy(O.W);q.C=null;q.u=0;q.w=t};
 q.paso=dt=>{if(q.u>=1)return false;if(q.w>0){q.w-=dt;return true}if(q.u===0)SON.saca(O.g.position.clone());const a=q.u;q.u=Math.min(1,a+dt/q.T);const B=m(),u=q.u,k1=sst(0,.26,u),k2=sst(.16,.80,u),k3=1-sst(.70,1,u);eje(q.A,n);eje(B,w);q.A.decompose(PA,QA,VS);B.decompose(PB,QB,VS);PA.addScaledVector(n,q.h);PB.addScaledVector(w,q.h);if(!q.C){const l=PA.distanceTo(PB);q.C=new THREE.CatmullRomCurve3([PA.clone(),PA.clone().lerp(PB,.5).add(V3(0,l*.14,0)),PB.clone()],false,'centripetal')}q.C.getPointAt(k2,PA);PA.addScaledVector(n,q.h*(k1-1)).addScaledVector(w,q.h*(k3-1));QA.slerp(QB,k2);MB.compose(PA,QA,ES);pon(O,MB);if(q.cab)cable(q.cab);
  if(a<.93&&u>=.93){if(q.en===0)SON.capsula(O.g.position.clone(),.8);else SON.enchufa(O.g.position.clone())}if(u>=1){q.pon();llega()}return true};return q}
function llega(){if(MOV.some(q=>q.u<1))return;COR.pon();mcSync()}
const Z4=MX(0,0,.0004);
// cápsulas: en la caja, la conocida entre el nudo del centro y el de la derecha, y la desconocida entre el de la izquierda y el del centro; las demás, tumbadas en la mesa
const caps=(L,t)=>L.map((O,j)=>{const q=traslada(O,()=>q.en?mul(CAJ.W,MX(j?-.0250:.0250,CN6.h,-CN6.zo,0,-Math.PI/2)):mul(LAY[LK][t][j].length?capTum(...LAY[LK][t][j]):null),{en:0,T:.85});q.va=(en,w)=>{q.en=en;q.sale(w)};return q}),MRE=caps(CRE,'re'),MCO=caps(CCO,'co');
// clavijas de las bobinas: las cuatro de la caja, siempre en el mismo sitio; las de los bornes, dos en la bobina desconocida y dos en la conocida
const SKA=[[0,1],[1,-1],[1,1],[2,-1]],AKC=[104,94,86,76],AKB=[[10,46],[16,58],[24,90]],AKR=[90,156],FKK=[[.44,.50,.62],[.44,.50,.62]],borne=j=>{const b=j<2?BOB[S.u[2]+1]:BOB[0],e=[0,1,1,0][j];return mul(b.W,b.j(e),Z4,MX(0,0,0,0,0,(j<2?AKB[S.u[2]][j]:AKR[j-2])*DEG))},MBO=KBO.slice(0,2).map((O,j)=>{const q=traslada(O,()=>borne(j),{ej:2,h:.034,cab:'K'+(j+1),T:.95});q.va=()=>q.sale(j*.12);return q});
// deja cada cosa donde le toca, según la parte y lo que se mide
function coloca(){const p=S.part;MRE.forEach((q,j)=>{q.en=+(p===0&&(j===0||j===S.u[0]+1));q.u=1;q.pon()});MCO.forEach((q,j)=>{q.en=+(p===1&&(j===0||j===S.u[1]+1));q.u=1;q.pon()});const v=p===2;for(const O of [...KCA,...KBO])O.g.visible=v;
 KCA.forEach((O,j)=>pon(O,mul(CAJ.W,cn6(SKA[j][0],SKA[j][1],-1,1),Z4,MX(0,0,0,0,0,AKC[j]*DEG))));KBO.forEach((O,j)=>pon(O,borne(j)));for(const k of['K1','K2','K3','K4'])if(v)cable(k);else{HK.quita(k,hacia(CAJ.W,0,.015,0));HTO.c[k]=null}COR.pon()}
/* ================= disposición y cables ================= */
// Todo menos el generador va en un marco común, el del montaje: x, a lo largo del puente; z, hacia delante. En el móvil en vertical ese marco va girado y el puente queda en diagonal, con el cero delante, a la izquierda
// m: marco [x, z, giro]; gen: el generador, en la mesa; bo: bobinas (la primera, la conocida); re, co: cápsulas que esperan, en la mesa. S: pantalla apaisada; T: móvil en vertical
const LAY={S:{m:[0,0,0],gen:[-.366,-.232,.10],pue:[0,.150],caj:[.0155,-.035],bo:[[.094,-.262],[-.206,-.262],[-.123,-.262],[-.040,-.262]],re:[[.150,-.080,.05],[.191,-.079,-.04],[.232,-.081,.03],[.273,-.080,-.05]],co:[[.143,-.142,-.05],[.184,-.141,.04],[.225,-.142,-.03],[.265,-.141,.04]],ho:[.357,.335,-.02],he:.85},
 T:{m:[0,0,.97],gen:[-.285,-.345,.24],pue:[0,.150],caj:[.0155,-.035],ho:[.205,.345,.05],he:.78}};
// en vertical, lo que no se dice está en el mismo sitio del marco que en apaisado; las cápsulas de la fila de detrás, un poco más a la derecha, para que pasen los cables del generador
{const {S:a,T:b}=LAY,c=Math.cos(b.m[2]),s=Math.sin(b.m[2]);b.bo=a.bo;for(const k of['re','co'])b[k]=a[k].map(([x,z,g])=>{if(k==='co')x+=.012;return [b.m[0]+x*c+z*s,b.m[1]-x*s+z*c,g+b.m[2]]})}
let LK='',MTX=new THREE.Matrix4(),MAZ=0;const enMon=(O,x,z,a=0)=>{const p=hacia(MTX,x,0,z);O.sit(p.x,p.z,a+MAZ)},viaM=L=>L.map(q=>{const p=hacia(MTX,q[0],q.length===3?q[1]:0,q[q.length-1]);return q.length===3?[p.x,p.y,p.z]:[p.x,p.z]});
const KK=k=>({G1:()=>[GEN.sal(GEN.cl.s),CAJ.sal(CAJ.cl.ga)],G2:()=>[GEN.sal(GEN.cl.m),CAJ.sal(CAJ.cl.gb)],P1:()=>[CAJ.sal(CAJ.cl.pa),PTH.sal(PTH.cl.i)],P2:()=>[CAJ.sal(CAJ.cl.pb),PTH.sal(PTH.cl.d)],K1:()=>[KCA[0].cab(),KBO[0].cab()],K2:()=>[KCA[1].cab(),KBO[1].cab()],K3:()=>[KCA[2].cab(),KBO[2].cab()],K4:()=>[KCA[3].cab(),KBO[3].cab()]})[k]();
// cable corto entre dos clavijas: sale recto de cada una y se curva como un hilo algo rígido, sin bajar de la mesa. f, g: cuánto tira cada extremo (respecto a la distancia); s: lo que además cede por su peso (m)
const curva2=(a,b,f=.42,s=.010,g=f,n=6)=>{const k=.014,A=a.p.clone().addScaledVector(a.d,k),D_=b.p.clone().addScaledVector(b.d,k),l=A.distanceTo(D_),B=A.clone().addScaledVector(a.d,l*f),C=D_.clone().addScaledVector(b.d,l*g),L=[],m=CABR+.0004;for(let i=1;i<=n;i++){const t=i/(n+1),u=1-t,q=[u*u*u,3*u*u*t,3*u*t*t,t*t*t],e=c=>A[c]*q[0]+B[c]*q[1]+C[c]*q[2]+D_[c]*q[3],y=e('y')-s*4*t*u;L.push([e('x'),y>m+.02?y:m+.02*Math.exp((y-m)/.02-1),e('z')])}return L};
const VIA={S:{G1:[[-.282,-.140],[-.236,-.112],[-.170,-.102],[-.108,-.101]],G2:[[-.262,-.158],[-.206,-.130],[-.120,-.120],[-.020,-.121],[.026,-.120],[.054,.0120,-.110]]},T:{G1:[[.164,-.318],[.157,-.258],[.1405,-.197],[.110,-.166],[.050,-.157],[-.022,-.148],[-.084,-.130],[-.116,.0070,-.102]],G2:[[.180,-.306],[.171,-.250],[.153,-.194],[.124,-.156],[.092,.0060,-.134]]},
 P1:[[-.104,-.026],[-.160,-.003],[-.230,.004],[-.310,.008],[-.376,.0030,.022],[-.430,.0150,.052],[-.470,.0440,.092],[-.503,.0640,.126]],P2:[[.128,.006],[.176,.030],[.250,.036],[.316,.038],[.380,.0030,.046],[.432,.0150,.064],[.471,.0440,.095],[.503,.0640,.126]]};
function cable(k){const e=KK(k),H=k[0]==='K'?HK:HZ;H.set(k,...e,k[0]==='K'?curva2(...e,...(f=>[f,.004,f])(k[1]<3?FKK[k[1]-1][S.u[2]]:.62)):viaM(k[0]==='P'?VIA[k]:VIA[LK][k]),{k:.014});HTO.c[k]=H.c[k]}
/* ----- el cable amarillo, de la caja al cursor: mide siempre lo mismo. Lo que sobra queda en la mesa, en una vuelta hacia la izquierda que se abre o se cierra al mover el cursor ----- */
const YL=.600,YZ=.038,YR=.026,yBz=(P,t)=>{const u=1-t,q=[u*u*u,3*u*u*t,3*u*t*t,t*t*t];return [P[0][0]*q[0]+P[1][0]*q[1]+P[2][0]*q[2]+P[3][0]*q[3],P[0][1]*q[0]+P[1][1]*q[1]+P[2][1]*q[2]+P[3][1]*q[3]]};
// suelo sobre el que descansa: la mesa o, junto al puente, su cara de arriba
const ySue=z=>PH.h*sst(.0765,.0925,z)+CABR+.0006,sMax=(a,b,k=.004)=>{const h=cl(.5+.5*(a-b)/k,0,1);return b+(a-b)*h+k*h*(1-h)};
function amarillo(){for(let k=0;k<3;k++)amarilloT(k<2)}
function amarilloT(so){const c=hacia(new THREE.Matrix4().copy(MTX).invert().multiply(CAJ.W),0,0,0),e=CAJ.cl.cu,A={x:c.x+e.p.x,y:e.p.y,z:c.z+e.p.z},rx=S.x/1000-.5,al=CUR.q.rotation.y,R={x:rx+CUR.e.p.x*Math.cos(al),y:PH.ys+PC.yp+CUR.e.p.y,z:LAY[LK].pue[1]+PH.zs+PC.zp-CUR.e.p.x*Math.sin(al)};
 // en planta: sale hacia la izquierda, da media vuelta en xs con radio YR y va recto hasta el cursor. xs se ajusta para que el largo sea siempre el mismo
 const x1=A.x-.040,trz=xs=>{const L=[],N=k=>Math.max(1,Math.round(k/.008)),C=[xs,YZ+YR],v=[R.x-C[0],R.z-C[1]],d=Math.hypot(...v),be=Math.atan2(v[0],v[1])+Math.acos(cl(-YR/d,-1,1)),B=[[A.x,A.z],[A.x-.020,A.z+.012],[x1+.014,YZ],[x1,YZ]],add=q=>{const a=L[L.length-1],s=a?a[2]+Math.hypot(q[0]-a[0],q[1]-a[1]):0;L.push([q[0],q[1],s])},E=b=>[C[0]-YR*Math.sin(b),C[1]-YR*Math.cos(b)];
  for(let i=0;i<=8;i++)add(yBz(B,i/8));for(let i=1,n=N(x1-xs);i<=n;i++)add([x1+(xs-x1)*i/n,YZ]);for(let i=1,n=N(YR*be)*2;i<=n;i++)add(E(be*i/n));const e=E(be);for(let i=1,n=N(Math.hypot(R.x-e[0],R.z-e[1]));i<=n;i++)add([e[0]+(R.x-e[0])*i/n,e[1]+(R.z-e[1])*i/n]);return L};
 let a=-.75,b=x1;for(let i=0;i<22;i++){const m=(a+b)/2,L=trz(m);L[L.length-1][2]>YL?a=m:b=m}const L=trz((a+b)/2),T=L[L.length-1][2],P=[];{const e=L[L.length-1],f=L[L.length-2];CUR.gira(Math.atan2(e[1]-f[1],f[0]-e[0]))}if(so)return; // la clavija del cursor se orienta con el cable
 // altura: cae desde cada clavija con la inclinación con la que sale de ella y se tiende
 const cae=(y,s,e,f)=>{const k=(y+.70*e-f)/(e*e);return s<e?y+.70*s-k*s*s:-1},n=32;for(let i=1;i<n;i++){const s=T*i/n;let j=1;while(L[j][2]<s)j++;const u=(s-L[j-1][2])/(L[j][2]-L[j-1][2]),x=L[j-1][0]+(L[j][0]-L[j-1][0])*u,z=L[j-1][1]+(L[j][1]-L[j-1][1])*u,f=ySue(z);P.push([x,sMax(sMax(f,cae(A.y,s,.080,.002)),cae(R.y,T-s,.075,PH.h)),z])}
 HY.set('Y1',CAJ.sal(CAJ.cl.cu),CUR.cab(),viaM(P),{k:.006,s:.010});HTO.c.Y1=HY.c.Y1}
function ponCur(){pon(CUR,mul(PTH.W,PTH.en(S.x)));amarillo();const y=PH.yw,z=PH.zw,x=S.x/1000-.5,f=(a,b)=>{const c=new THREE.CatmullRomCurve3([0,.33,.66,1].map(u=>hacia(PTH.W,a+(b-a)*u,y,z)));c.L=c.getLength();return c};if(AUGON||!HHI.c.i){HHI.c={i:f(-.5,x-.001),d:f(x+.001,.5)};COH.pon();COR.pon()}}
function layout(){LK=TALL?'T':'S';const L=LAY[LK];MAZ=L.m[2];MTX=MX(L.m[0],0,L.m[1],0,MAZ);GEN.sit(...L.gen);enMon(PTH,...L.pue);enMon(CAJ,...L.caj);enMon(AUR,...L.caj);BOB.forEach((o,i)=>enMon(o,...L.bo[i],-Math.PI/2));ponCur();coloca();for(const k of['G1','G2','P1','P2'])cable(k);
 {const s=GEN.red();HR.set('M1',...redC(s,s.p.x-.020,[[s.p.x-.008,s.p.z-.090]]))}COR.pon();
 HOJA.tam(L.he||1);HOJA.sit(...L.ho)}
/* ================= vistas ================= */
const VW={S:[0,.60],T:[0,.62],P:[0,.62]};
function applyState(){GEN.M.pon(S.gm);GEN.R.pon(S.gr);GEN.S.pon(S.gs);GEN.A.pon(S.ga);GEN.led(1);D.xo=null;for(const q of MOV)q.u=1;if(LK){ponCur();coloca()}esquema(true);oir();invalidate()}
let fa=0;function paso(dt){let mv=HOJA.paso(dt);for(const q of MOV)if(q.paso(dt))mv=true;const ab=+MOV.some(q=>q.u<1);if(ab!==D.ab){D.ab=ab;oir()}
 if(D.xo!==null){const e=D.xo-S.x,p=dt*900;if(Math.abs(e)<=p){setX(D.xo);D.xo=null}else setX(S.x+Math.sign(e)*p);mv=true}
 if(AUGON||fa)mv=augPaso(dt)||mv;return mv}
/* ----- a cámara lenta: la corriente alterna va y viene por los cables y por el hilo. La que pasa por los auriculares es la del cable amarillo: disminuye al acercarse al equilibrio y se anula en él ----- */
function augPaso(dt){const on=AUGON;if(!on){fa=0;COR.anda(false,0);COH.anda(false,0);return true}fa=(fa||0)+dt;const g=Math.sqrt(S.ga/4),ra=D.ab?0:[.40,.24,.50][S.part]*g,[p,q]=vAur(2*Math.PI*fG(),S.x),v=Math.sign(p)*Math.hypot(p,q);for(const [k,i] of[['G1',1],['G2',-1],['P1',.95],['P2',-.95],['K1',ra],['K2',-ra],['K3',ra],['K4',-ra],['Y1',1.7*v]])COR.set(k,k[0]==='K'&&S.part<2?0:k[0]==='Y'?i*g:k[0]==='K'?i:i*g);for(const k of['i','d'])COH.set(k,g);const s=Math.sin(2*Math.PI*fa/1.7);COR.anda(true,dt,s);COH.anda(true,dt,s);return true}
function augSync(){ponCur();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){const n=(v,a,b)=>typeof v==='number'&&v>=a&&v<=b,t=(v,k)=>Array.isArray(v)&&v.length===3&&v.every(q=>n(q,1-k,1+k));if(!(x.v===1&&t(x.k0,.02)&&t(x.kR,.05)&&t(x.kC,.05)&&t(x.kL,.05)&&n(x.gF,.95,1.05)))return;LAB={v:1,k0:x.k0.slice(),kR:x.kR.slice(),kC:x.kC.slice(),kL:x.kL.slice(),gF:x.gF};const o=initState(),r=(k,a,b)=>Math.round(f(k,a,b,o[k]));S={part:r('part',0,2),u:Array.isArray(s.u)&&s.u.length===3&&s.u.every(v=>[0,1,2].includes(v))?s.u.slice():[0,0,0],x:f('x',20,980,500),gm:r('gm',0,5),gr:f('gr',1,10,2),gs:r('gs',0,2),ga:f('ga',0,10,4)}}
/* ================= piezas que se manejan ================= */
const xEn=p=>p.clone().applyMatrix4(new THREE.Matrix4().copy(PTH.W).invert()).x*1000+500,verCur=()=>[hacia(CUR.W,0,.012,.004),.26,PTH.g.rotation.y,.95];
const KEYS={gen:{dbl:()=>GEN.vista()},cur:{grab(h){const n=V3(0,1,0),p=planePt(n,h.point);if(!p)return null;const d=S.x-xEn(p);D.xo=null;return {move(){const q=planePt(n,h.point);if(q)setX(xEn(q)+d)}}},dbl:verCur},pue:{dcl:1,tap(h){const q=h.point.clone().applyMatrix4(new THREE.Matrix4().copy(PTH.W).invert());if(q.y>PH.ys-.001&&Math.abs(q.x)<.5)vaX(q.x*1000+500)},dbl:h=>verCur()},
 caj:{dbl:()=>[CAJ.cen(),.34,CAJ.g.rotation.y,.80]},aur:{dbl:()=>[AUR.cen(),.46,AUR.g.rotation.y,.62]},ho:{dbl:hojaV}};
tag(HOJA.B,'ho');tag(GEN.B,'gen');tag(PTH.B,'pue');tag(CUR.B,'cur');tag(CUR.Q,'cur');tag(CAJ.B,'caj');tag(AUR.B,'aur');for(const o of [...KCA,...KBO])tag(o.B,'caj');
// tocar una cápsula o una bobina de las que esperan la pone en el circuito
[[CRE,'re',0],[CCO,'co',1],[BOB,'bo',2]].forEach(([L,k,p])=>L.forEach((o,i)=>{tag(o.B,k+i);KEYS[k+i]={dcl:()=>!i||S.part===p&&S.u[p]===i-1,tap(){if(!i)return;if(S.part!==p){S.u[p]=i-1;setPart(p)}else setU(i-1)},dbl:()=>[hacia(o.W,0,.018,0),p===2?.34:.17,PTH.g.rotation.y+(!i&&p===0?-.18:0),!i&&p===0?.80:.62]}}));
mandoK('gM',GEN.M,{get:()=>S.gm,set:setGm,p:1,r:1,mx:1},KEYS.gen.dbl);mandoK('gR',GEN.R,{get:()=>S.gr,set:setGr,p:.05,r:1},KEYS.gen.dbl);mandoK('gS',GEN.S,{get:()=>S.gs,set:setGs,p:1,r:1,mx:1},KEYS.gen.dbl);mandoK('gA',GEN.A,{get:()=>S.ga,set:setGa,p:.1,r:1},KEYS.gen.dbl);
const HLG={x:[CUR.B,CUR.Q]};
/* ================= lectura: la escala en el cursor, desde arriba, y lo que se oye ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},RZ=document.createElement('div');RZ.className='rz';RZ.setAttribute('role','img');RZ.setAttribute('aria-label','La escala del puente, en el cursor');
const EAR=document.createElement('div');EAR.className='oye';EAR.setAttribute('role','img');EAR.innerHTML='<svg viewBox="0 0 40 36" aria-hidden="true"><path d="M5 22 V18 a15 15 0 0 1 30 0 V22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="2.5" y="20" width="9" height="13.5" rx="3.6" fill="currentColor"/><rect x="28.5" y="20" width="9" height="13.5" rx="3.6" fill="currentColor"/></svg><span>'+Array.from({length:NB},(_,i)=>'<i style="height:'+Math.round(24+76*i/(NB-1))+'%"></i>').join('')+'</span>';const BARR=[...EAR.querySelectorAll('i')];
const FGR=fig('Posición <i>x</i>, en la escala (cm)',RZ),PIN=mkPin('pinP','','La posición del cursor y lo que se oye en los auriculares',{cls:'lect fix',draw(br){const c=hacia(PTH.W,S.x/1000-.5,PH.ys,PH.zf-.0089),v=COH.L.i.q.visible;for(const k of['i','d'])COH.L[k].q.visible=false;drawOrtho(rectIn(RZ,br,2),c,V3(0,-1,0),rumbo(PTH.W,0,0,-1),.0360,{near:.0118,far:.014,bg:new THREE.Color('#1c1d20'),e:['x',hacia(PTH.W,-.5,PH.ys,PH.zf),.001]});for(const k of['i','d'])COH.L[k].q.visible=v}});
// arrastrando la escala del recuadro se mueve el cursor, para el ajuste fino; si está ampliada, se desplaza la imagen
{let id=null,x0=0,n=0;RZ.addEventListener('pointerdown',e=>{n++;if(n>1){id=null;return}id=e.pointerId;x0=e.clientX});addEventListener('pointermove',e=>{if(e.pointerId!==id||RZ._rz&&RZ._rz.z>1.001)return;const d=e.clientX-x0;x0=e.clientX;if(d){D.xo=null;setX(S.x-d*36/RZ.clientWidth)}},true);for(const t of['pointerup','pointercancel'])addEventListener(t,()=>{n=0;id=null},true)}
const FGO=fig('Lo que se oye',EAR);PIN.el.append(FGR,FGO);
// al ampliar la escala, lo que se oye no se esconde: se queda encima
const grande=()=>{const on=FGR.classList.contains('gra'),s=FGO.style;s.visibility='';if(on){const c=PIN.el.classList.contains('col'),pc=document.querySelector('.pcb'),h=box.clientHeight-(pc&&pc.offsetWidth?pc.getBoundingClientRect().bottom-box.getBoundingClientRect().top+8:PM()?46:52)-FGO.offsetHeight-FGR.lastChild.offsetHeight-30,r=RZ.offsetHeight/RZ.offsetWidth;if(RZ.offsetHeight>h){RZ.style.setProperty('height',Math.round(h)+'px','important');RZ.style.setProperty('width',Math.round(h/r)+'px','important')}const y=Math.round(FGR.offsetHeight+8)+'px';s.position='absolute';s.left='0';s.zIndex=5;s[c?'top':'bottom']=y}else s.position=s.left=s.zIndex=s.top=s.bottom='';mcSync();invalidate()};
new MutationObserver(grande).observe(FGR,{attributes:true,attributeFilter:['class']});
ventanitas(PIN,{port:['vfi','vsi','vsd','viz'],movil:['vde','vfi'],tumb:['vfi','vsi','vsd']});
// de cerca, la escala y lo que se oye se quedan solo donde hacen falta, con el cursor y con el generador: en las demás vistas taparían la caja, las piezas o los auriculares
for(const k of['gen','gM','gR','gS','gA','cur','pue'])if(KEYS[k])KEYS[k].rec=1;soloLejos();
// el encuadre cuenta con todos los sitios de las cápsulas y con el puente entero
DESK.more=()=>{const L=[];for(const t of['re','co'])for(const q of LAY[LK][t])for(const s of[-1,1])L.push(V3(q[0]+s*.018,.018,q[1]+.034));for(const x of[-1,1])for(const z of[-1,1])L.push(hacia(PTH.W,x*PH.L/2,PH.h,z*PH.D/2));return L};
/* ================= panel ================= */
partes([['1','resistencias'],['2','capacidades'],['3','autoinducciones']],()=>S.part,setPart);
// un botón por desconocida
{const row=mcRow('segs cob');row.setAttribute('role','group');row.setAttribute('aria-label','Lo que se mide');for(let j=0;j<3;j++){const b=document.createElement('button');b.type='button';b.className='mmbtn seg';b.onclick=()=>setU(j);row.appendChild(b);MC.push(()=>{const t='<span><i>'+'RCL'[S.part]+'</i><sub>x</sub> '+(j+1)+'</span>',on=S.u[S.part]===j;if(b._t!==t){b._t=t;b.innerHTML=t}if(b._on!==on){b._on=on;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}})}}
mcSl(()=>({l:()=>'Cursor',n:'Posición del cursor en el hilo',a:20,b:980,s:.5,f:.5,g:()=>S.x,w:v=>{D.xo=null;setX(v)},hl:'x'}));
mcActs([{go:true,h:()=>FGR.classList.contains('gra')?'<span class="two">Reducir<br>la escala</span>':'<span class="two">Ampliar<br>la escala</span>',on(){if(hojaCe())zoomTo('ho',...hojaV());agranda(RZ,PIN);mcSync()}},{h:()=>zb&&zb.key==='ho'?'<span class="two">Volver al<br>montaje</span>':'<span class="two">Ver el<br>esquema</span>',on(){if(FGR.classList.contains('gra'))agranda(RZ,PIN);zoomTo('ho',...hojaV());mcSync()}}]);
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,HOJA,AKC,KK,curva2,cabC,HZc:()=>HZ.c,GEN,PTH,CUR,CAJ,AUR,CRE,CCO,BOB,KCA,KBO,HZ:HTO,HR,COR,D,MOV,LAY,XR,XC,XL,nivel,vAur,zPar,x0R,fG,setX,vaX,setGm,setGr,setGs,setGa,setPart,setU,layout,ponCur,cable,VIA,amarillo,salta(){for(const q of MOV)if(q.u<1)q.u=1;if(D.xo!==null){S.x=D.xo;D.xo=null}D.ab=0;ponCur();coloca();oir();mcSync();invalidate()},pasa(t,h=.04){for(let q=0;q<t;q+=h)paso(h);invalidate()},paso};
