//@@FILE ../common/emo_fin.js
/* ================= estado ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: la temperatura de la sala (°C), la capacidad calorífica de un frasco (J/K), lo que pierde por cada grado (W/K), lo que absorbe del foco (W) y lo que se diferencian los dos frascos
const u1=k=>1+(rnd()-.5)*k;function newLab(){const C=430*u1(.06),k=.100*u1(.09)/60;return {T0:22.2+(rnd()-.5)*2.2,C,G:C*k,P:C*k*19.2*u1(.08),d:u1(.012)}}
let LAB=newLab();const SESV=1;
// f: 0, los dos frascos cerrados y con aire; 1, el de la derecha abierto, con la reacción; 2, cerrado con su CO₂; 3, foco encendido; 4, foco apagado y apartado. T: temperatura de cada frasco; h: lo que marca su termómetro (°C); q: lo que queda de reacción (0…1); fr: parte de CO₂ que hay al taparlo; gv: las corrientes de aire de ese día; t: cronómetro (s); av: lo que falta por avanzar (s); de: es el experimento de muestra
const nuevo=()=>({f:0,vel:1,run:false,t:0,on:0,T:[LAB.T0,LAB.T0],h:[LAB.T0,LAB.T0],q:0,fr:.145+.075*rnd(),gv:u1(.03),av:0,de:false});
// al abrir, el foco lleva seis minutos encendido
const initState=()=>{const s=Object.assign(nuevo(),{f:3,on:1,run:true,de:true});S=s;for(let k=0;k<1440;k++)fisica(.25);s.t=360;return s};
/* ================= física ================= */
// Cada frasco absorbe una parte de la radiación del foco y pierde calor hacia la sala en proporción a lo que la supera: por convección, por conducción y por la radiación infrarroja que emite. Con CO₂ la pérdida es algo menor, y ese frasco lleva además unos 10 mL de líquido que también se calientan. El termómetro va con retraso, y mientras luce el foco su bulbo recibe luz directa y marca algo más que el gas
const CLQ=18,TAUT=50,DLZ=1.25,TAUQ=9,D={k:[0,0],p:[0,0],an:''};let S=null; // D.an: la animación en marcha; al deshacer los dos toques de un doble clic, dice si hay que quitarla
const par_=i=>{const L=LAB,c=i&&S.f>=2?S.fr:0;return {C:L.C*(i?L.d:1)+(i&&S.f>=1?CLQ:0),G:L.G*S.gv*(1-.55*c),P:luce()?L.P*(1+.15*c):0}},luce=()=>S.on&&S.f!==4; // apartado, el foco alumbra a otro lado
function fisica(h){const s=S,L=LAB;for(const i of[0,1]){const e=par_(i),x=s.T[i]-L.T0;s.T[i]+=(e.P-e.G*x)*h/e.C;D.p[i]=e.G*x;const fu=i&&(s.f===1||TFU>.5);s.h[i]+=((fu?L.T0:s.T[i]+(luce()?DLZ:0))-s.h[i])*(1-Math.exp(-h/TAUT))}
 if(s.q>0&&s.f<2){s.q*=Math.exp(-h/TAUQ);if(s.q<.002)s.q=0}else if(s.f===1&&s.q===0)s.fr*=Math.exp(-h/2600)} // abierto, el CO₂ se va escapando
let TFU=0; // 1: el tapón del frasco del CO₂ está fuera
/* ================= disposición ================= */
// l: pie del foco [x, z]; th: hacia dónde mira; a y c: frascos. En los tres, 0: juntos frente al foco; 1: con el foco apartado. ga, gc: giro de los frascos; p: placa; u: giro de la cucharilla; b: probeta; s: interruptor; r: cronómetro; t: dónde se deja el tapón [x, z, giro]; n: por dónde sale el cable de la red
// por dónde van los cables: vl, del mango del foco (a) al interruptor (e), por detrás del trípode; vn, del interruptor (p) a la red, por delante
const LAY={S:{l:[-.226,-.186],th:[.750,-.450],a0:[.012,.064],a1:[-.004,.104],c0:[.106,-.024],c1:[.158,-.036],ga:.05,gc:-.06,p:[.212,.106],u:-.42,b:[.284,.022],s:[-.238,.128,.25],r:[-.118,.208,.14],t:[-.044,.224,.06],n:-.334,
  vl:(a,e)=>[[a.x-.010,.030,a.z-.004],[Math.min(a.x-.026,-.290),Math.min(a.z+.010,-.331)],[-.313,-.298],[-.313,-.200],[-.313,(a.z+e.z)/2],[Math.max(-.313,e.x-.030),e.z-.020]],vn:(p,d)=>[[p.x+d.x*.026,p.z+d.z*.026+.010],[p.x+d.x*.022-.010,p.z+.044],[p.x-.046,p.z+.052],[-.326,p.z+.020],[-.334,p.z-.056],[-.334,(p.z+TBL.z0)/2-.020]]},
 // en el móvil, de pie, igual que en grande: el foco a la izquierda, sin nada delante de la bombilla, y los frascos a la derecha; lo pequeño, delante
 T:{l:[-.226,-.186],th:[.750,-.450],a0:[.020,.060],a1:[.000,.100],c0:[.120,-.024],c1:[.150,-.036],ga:.05,gc:-.06,p:[.046,.174],u:-.32,b:[.182,.096],s:[-.214,.110,.25],r:[-.112,.204,.14],t:[-.110,.297,.08],n:-.318,
  vl:(a,e)=>[[a.x-.010,.030,a.z-.004],[Math.min(a.x-.026,-.288),Math.min(a.z+.010,-.331)],[-.3065,-.300],[-.3065,-.200],[-.3065,(a.z+e.z)/2],[-.3060,e.z-.075],[Math.max(-.298,e.x-.030),e.z-.022]],vn:(p,d)=>[[p.x+d.x*.026,p.z+d.z*.026+.010],[p.x+d.x*.022-.010,p.z+.044],[p.x-.046,p.z+.052],[-.312,p.z+.020],[-.318,p.z-.056],[-.318,(p.z+TBL.z0)/2-.020]]}};
let LK='S',UA=0; // UA: 0, juntos; 1, con el foco apartado
const mix=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u);
// foco y frascos: se afloja la palanca y el foco gira alrededor de su varilla, hasta mirar a otro lado; después se separan los frascos
function aparta(u){UA=u;const L=LAY[LK],a=sst(0,.72,u),b=sst(.45,1,u),p=mix(L.a0,L.a1,b),q=mix(L.c0,L.c1,b);FCO.G.position.set(L.l[0],0,L.l[1]);FCO.R.rotation.y=L.th[0]+(L.th[1]-L.th[0])*a;FA.g.position.set(p[0],0,p[1]);FC.g.position.set(q[0],0,q[1]);FA.g.rotation.y=L.ga;FC.g.rotation.y=L.gc;FCO.G.updateMatrixWorld(true);FA.g.updateMatrixWorld(true);FC.g.updateMatrixWorld(true);cable();const [bp,bd]=LUZF.at();FOP.value.copy(bp);FOD.value.copy(bd)}
function cable(){const m=FCO.H.matrixWorld,p=FCO.sal.p.clone().applyMatrix4(m),d=FCO.sal.d.clone().transformDirection(m),z=SWI.sal(-1),v=[],a=p.clone().addScaledVector(d,.026),e=z.p.clone().addScaledVector(z.d,.040);
 v.push([a.x,a.y-.014,a.z],...LAY[LK].vl(a,e));HL_.set('L',{p,d,c:'n'},z,v,{})}
/* ----- el tapón del frasco del CO₂: puesto (0) o tumbado en la mesa (1) ----- */
const TP={a:new THREE.Matrix4(),b:new THREE.Matrix4(),pa:V3(),pb:V3(),qa:new THREE.Quaternion(),qb:new THREE.Quaternion()};
function tumba(){const L=LAY[LK],[x,z,g]=L.t,be=.0962,a=V3(Math.cos(g)*Math.cos(be),Math.sin(be),-Math.sin(g)*Math.cos(be)),Z=V3(0,1,.42).normalize();Z.addScaledVector(a,-a.dot(Z)).normalize();const X=a.clone().cross(Z);TP.b.makeBasis(X,a,Z);TP.pb.set(x+.112*Math.cos(g),.0142,z-.112*Math.sin(g));TP.qb.setFromRotationMatrix(TP.b);
 TP.b.compose(TP.pb,TP.qb,V3(1,1,1));TP.b.premultiply(FC.g.matrixWorld.clone().invert());TP.b.decompose(TP.pb,TP.qb,V3());TP.pa.set(0,YTP,0);TP.qa.setFromEuler(new THREE.Euler(-.010,0,.012))}
// u: 0, puesto; .3, encima de la boca; 1, en la mesa
function tapon(u){TFU=u;const g=FC.T.g,s=sst(0,.34,u),w=sst(.26,.94,u),up=.176;g.position.copy(TP.pa);g.position.y+=up*s;if(w>0){const p=TP.pb;g.position.x+=(p.x-TP.pa.x)*w;g.position.z+=(p.z-TP.pa.z)*w;g.position.y+=(p.y-TP.pa.y-up)*sst(.40,1,u)}g.quaternion.copy(TP.qa).slerp(TP.qb,sst(.34,.92,u));g.updateMatrixWorld(true)}
/* ================= animaciones ================= */
// Lo que se mueve en ellas solo cuenta como móvil mientras lo hace: quieto, su sombra se calcula con todo el detalle, como la de lo demás
let AN=null;const sueltas=on=>{for(const b of MOV){b.mov=on;if(!on)b.w=null}if(HQ&&on)BAKE.re=BAKE.want=true;else if(HQ)BAKE.request();invalidate()},lista=(o,dt)=>{if(!o.esp)return true;o.w=(o.w||0)+dt;if((BAKE.busy||BAKE.want)&&o.w<1.5)return false;o.esp=false;return true};
const empieza=(k,o={})=>{AN=Object.assign({k,t:0,esp:true},o);D.an=AN.toca?'':k;sueltas(true);sig()},acaba=()=>{AN=null;D.an='';sueltas(false);sig()};
const bocaF=y=>V3(FC.g.position.x,FRA.H+y,FC.g.position.z),TPR={v0:4.05,v1:5.00,fin:6.15},QX=new THREE.Quaternion(),QY=new THREE.Quaternion();
// cucharilla y probeta: su sitio en la mesa
const SIT={};function sitios(){const L=LAY[LK],ug=L.u;PET.g.position.set(L.p[0],0,L.p[1]);SIT.cp=V3(L.p[0]-.004,.0152,L.p[1]+.002);SIT.cq=new THREE.Quaternion().setFromEuler(new THREE.Euler(0,-ug,-.121,'YXZ'));SIT.cl=new THREE.Quaternion().setFromEuler(new THREE.Euler(0,-ug,0)); // el cuenco, en el polvo; el mango, apoyado en el borde de la placa. cl: en la mano, nivelada
CUC.g.position.copy(SIT.cp);CUC.g.quaternion.copy(SIT.cq);SIT.pp=V3(L.b[0],0,L.b[1]);PRO.g.position.copy(SIT.pp);PRO.g.rotation.set(0,.25,0);SIT.pq=PRO.g.quaternion.clone()}
// echar el bicarbonato y el vinagre
function animaPrep(o,dt){o.t+=dt;const t=o.t;tapon(sst(0,1.45,t)<1?cl(t/1.45,0,1):1);
 // la cucharilla: sube, va a la boca del frasco, se vuelca sobre su mango y vuelve
 {const go=sst(1.25,2.0,t)*(1-sst(2.75,3.45,t)),up=Math.sin(Math.PI/2*Math.min(1,go*1.25)),ro=sst(2.0,2.42,t)*(1-sst(2.70,3.0,t)),p=SIT.cp.clone(),q=bocaF(.0215);p.x+=(q.x+.004-p.x)*go;p.z+=(q.z-p.z)*go;p.y+=(q.y-p.y)*up;CUC.g.position.copy(p);QX.setFromAxisAngle(V3(1,0,0),1.95*ro);CUC.g.quaternion.copy(SIT.cq).slerp(SIT.cl,Math.min(1,go*2.5)).multiply(QX);const k=1-sst(2.12,2.50,t);CUC.K.visible=k>.02;CUC.K.scale.set(1,Math.max(k,.02),1);POL.paso(t-2.10,bocaF(.018),.36,FRA.H+.018-FRA.Y0-.002)}
 // la probeta: igual, y se inclina hasta que cae el vinagre
 {const go=sst(2.95,3.70,t)*(1-sst(5.25,6.05,t)),up=Math.sin(Math.PI/2*Math.min(1,go*1.3)),ro=(sst(3.45,4.05,t)*1.62+sst(4.05,4.95,t)*.32)*(1-sst(5.10,5.55,t)),h=.1370,lp=V3(-.0074,h,0);
  // el borde de la boca queda siempre sobre el cuello del frasco
  QX.setFromAxisAngle(V3(0,0,1),ro);QY.copy(SIT.pq).slerp(new THREE.Quaternion(),go);const Q=QX.clone().multiply(QY),q=bocaF(.0100).add(V3(.0060,0,0)).sub(lp.clone().applyQuaternion(QX)),p=SIT.pp.clone();p.x+=(q.x-p.x)*go;p.z+=(q.z-p.z)*go;p.y+=(q.y-p.y)*up;PRO.g.position.copy(p);PRO.g.quaternion.copy(Q);
  const e=cl((t-TPR.v0)/(TPR.v1-TPR.v0),0,1),V=10*(1-e);if(t<3.62)PRO.set(10);else{PRO.set(0);const yb=PRO.yb+10*PRO.u/1000,L_=yb-PRO.yb,sl=sst(3.62,TPR.v0,t)*(h-.002-yb);VIN.pon(PRO.yb+sl+L_*(1-V/10),yb+sl);if(e>=1)VIN.pon(0,0)}
  const on=t>TPR.v0&&t<TPR.v1+.02;CHO.visible=on;if(on){const u=CHO.u,b=lp.clone().applyQuaternion(PRO.g.quaternion.clone().multiply(QY.clone().invert())).add(PRO.g.position),w=Math.min(1,(t-TPR.v0)/.12)*Math.min(1,(TPR.v1+.03-t)/.12);u.uP0.value.copy(b).add(V3(-.0006,-.0008,0));u.uV0.value.set(-.10,-.30,0);u.uR.value=.0021*Math.sqrt(Math.max(w,.05));const H=b.y-FRA.Y0-.003;u.uLt.value=Math.min((-.30+Math.sqrt(.09+19.6*H))/9.8,Math.max(.02,(t-TPR.v0)*1.15));u.uTt.value=t}}
 if(t>TPR.v0+.16&&!o.r){o.r=true;S.q=1;o.tr=t}if(o.r&&t<TPR.v1+.2)S.q=1;REA=o.r?t-o.tr:0;
 if(t>=TPR.fin){PRO.set(0);VIN.pon(0,0);CHO.visible=false;POL.q.visible=false;PRO.g.position.copy(SIT.pp);PRO.g.quaternion.copy(SIT.pq);CUC.g.position.copy(SIT.cp);CUC.g.quaternion.copy(SIT.cq);CUC.K.visible=false;tapon(1);S.f=1;acaba()}return true}
let REA=99,FAS=0; // REA: segundos desde que el vinagre llega al bicarbonato
// coger una pieza y dejarla como estaba, cuando no toca hacer nada con ella: girar un tapón en su boca, levantar la cucharilla o la probeta. El experimento sigue mientras tanto
const TOQ={gira:.95,cuch:1.15,prob:1.25};function juega(k,i=0){if(AN)return;if(k==='gira'){AN={k,t:0,toca:true,i};sig()}else empieza(k,{toca:true,i})}
function pasoToca(o){const u=Math.min(1,o.t/TOQ[o.k]),a=Math.sin(Math.PI*u);if(o.k==='gira'){const g=FRS[o.i].T.g;if(!o.q)o.q=g.quaternion.clone();g.quaternion.copy(o.q).multiply(QX.setFromAxisAngle(V3(0,1,0),.62*Math.sin(2*Math.PI*u)*a));g.updateMatrixWorld(true);if(u===1){g.quaternion.copy(o.q);g.updateMatrixWorld(true);AN=null;sig()}return}
 if(o.k==='cuch'){CUC.g.position.copy(SIT.cp);CUC.g.position.y+=.026*a*a;CUC.g.quaternion.copy(SIT.cq).slerp(SIT.cl,a).multiply(QX.setFromAxisAngle(V3(1,0,0),.30*Math.sin(3*Math.PI*u)*a))}
 else{PRO.g.position.copy(SIT.pp);PRO.g.position.y+=.030*sst(0,.34,u)*(1-sst(.62,1,u));PRO.g.quaternion.copy(QX.setFromAxisAngle(V3(0,1,0),.9*Math.sin(2*Math.PI*u)*a)).multiply(SIT.pq)}
 if(u===1)acaba()}
const libre=()=>{if(AN&&AN.toca){AN.t=9;pasoToca(AN)}return !AN};
function anima(dt){if(!AN)return false;const o=AN;if(!lista(o,dt))return true;if(o.k==='prep')return animaPrep(o,dt);o.t+=dt;const t=o.t;
 if(o.toca){pasoToca(o);return true}
 if(o.k==='tapa'){tapon(1-cl(t/1.25,0,1));if(t>=1.25){if(S.q>.12){Object.assign(o,{k:'salta',t:0});D.an='salta'}else{S.f=2;REA=99;acaba()}}}
 // la reacción sigue: el gas empuja el tapón y lo hace saltar
 else if(o.k==='salta'){if(t<.45){const y=t<.10?0:.055*Math.sin(Math.PI*.5*(t-.10)/.35);FC.T.g.position.y=YTP+y;FC.T.g.updateMatrixWorld(true);TFU=y>0?1:0}else tapon(.34*Math.sqrt(.055/.176)+(1-.34*Math.sqrt(.055/.176))*cl((t-.45)/1.0,0,1));if(t>=1.45){tapon(1);acaba()}}
 else if(o.k==='apaga'){aparta(cl((t-.30)/1.9,0,1));if(t>=2.2){aparta(1);acaba()}}
 else if(o.k==='junta'){aparta(1-cl(t/1.5,0,1));if(t>=1.5){aparta(0);acaba()}}
 return true}
/* ================= lo que hace el alumno ================= */
const sig=()=>{mcSync();invalidate()};
function preparar(){if(!libre()||S.f!==0)return;S.fr=.145+.075*rnd();empieza('prep')}
function tapar(){if(!libre()||S.f!==1)return;empieza('tapa')}
function encender(){if(!libre()||S.f!==2)return;S.on=1;S.f=3;S.t=0;S.run=true;S.av=0;SWI.pon(true);sig()}
function apagar(){if(!libre()||S.f!==3)return;S.on=0;S.f=4;S.t=0;S.run=true;S.av=0;SWI.pon(false);empieza('apaga')}
function otra(){if(!libre())return;const {vel}=S;S=Object.assign(nuevo(),{vel:vel||1});SWI.pon(false);POS.pon(0);ESP.pon(0,0,0);const u=UA;estado();if(u>0){aparta(u);empieza('junta')}else sig()}
// el interruptor del foco funciona siempre; en su momento, además, arranca el cronómetro
function conmuta(){if(!libre())return;if(S.f===2&&!S.on)return encender();if(S.f===3)return apagar();S.on=S.on?0:1;SWI.pon(!!S.on);sig()}
const ACC=()=>S.f===3&&S.de?otra:[preparar,tapar,encender,apagar,otra][S.f];
function setVel(v){S.av=0;if(v===S.vel){sig();return}S.vel=v;sig()}
// avanza deprisa hasta el siguiente múltiplo de 30 s del cronómetro y se detiene ahí
function mas30(){if(!libre()||S.f===0||S.f===2)return;if(S.av>0)S.av+=30;else S.av=S.run?(Math.floor(S.t/30+1e-6)+1)*30-S.t:30;sig()}
/* ================= el tiempo ================= */
const HF=.25;let ac=0,TD=[99,99],KL=0;
function paso(dt){dt=Math.min(dt,.1);let mv=anima(dt),viv=false;const s=S,an=AN&&!AN.toca;
 const avan=k=>{ac+=k;let n=0;while(ac>=HF&&n<80){fisica(HF);ac-=HF;n++}if(n>=80)ac=0;if(s.run)s.t+=k};
 if(!an&&s.av>0){const k=Math.min(s.av,Math.max(s.av*dt*5,dt*22));avan(k);s.av-=k;viv=true;if(s.av<1e-6){s.av=0;if(s.run){s.t=Math.round(s.t);s.vel=0}mcSync()}}
 else{const v=an?(AN.esp?0:s.f===4||s.f===1?Math.min(1,s.vel||1):0):s.vel;if(v&&(s.f===1||s.f>2||an||s.on||s.T[0]-LAB.T0>.03)){avan(dt*v);viv=true}else if(s.run&&s.vel){s.t+=dt*s.vel;viv=true}}
 // la bombilla se enciende y se apaga en unas décimas de segundo
 {const m=s.on?1:0,k=KL+(m-KL)*(1-Math.exp(-dt/(m?.055:.10)));KL=Math.abs(m-k)<.004?m:k;if(LUZF.luz(KL)||KL!==m)mv=true}
 // reacción: la espuma sube, burbujea y se deshace
 {const q=AN&&AN.k==='prep'?(REA>0&&AN.r?1:0):s.q;if(AN&&AN.k==='prep'||s.f===1){const a=REA<90?Math.min(1,REA/.9):1;FAS+=dt*(s.vel||1)*(.4+q);ESP.pon(.0040*a+.0125*a*Math.pow(q,.8),Math.min(1,q*2.6)*a,FAS*1.8);POS.pon(q>0&&AN&&AN.k==='prep'?a:s.q<.998||s.f===1?1:0);if(REA<90)REA+=AN&&AN.k==='prep'?0:dt;if(q>.002)mv=true}}
 for(const i of[0,1])if(Math.abs(s.h[i]-TD[i])>.018){TD[i]=s.h[i];FRS[i].T.ter.set(TD[i]);mv=true}
 if(CRO.paso(dt))mv=true;CRO.set(Math.min(5999.99,s.t));if(radStep(dt))mv=true;return mv?true:viv?2:false}
/* ================= montaje ================= */
function layout(){LK=TALL?'T':'S';const L=LAY[LK];sitios();SWI.g.position.set(L.s[0],0,L.s[1]);SWI.g.rotation.y=L.s[2];SWI.g.updateMatrixWorld(true);GR.position.set(L.r[0],0,L.r[1]);GR.rotation.y=L.r[2];aparta(S&&S.f===4?1:0);tumba();tapon(S&&S.f===1?1:0);{const s=SWI.sal(1);HR.set('N',...redS(s))}if(S)pieza()}
const redS=s=>{const L=LAY[LK];return redA(s,L.n,L.vn(s.p,s.d))};
const pieza=()=>{CUC.K.visible=S.f===0;CUC.K.scale.set(1,1,1);PRO.set(S.f===0?10:0)};
/* ================= vistas y piezas que se manejan ================= */
const VW={S:[-.02,.40],T:[.0,.44],P:[-.02,.34]};
function estado(){AN=null;D.an='';TFU=S.f===1?1:0;pieza();tapon(TFU);aparta(S.f===4?1:0);SWI.pon(!!S.on);CRO.par=null;CRO.hora=false;VIN.pon(0,0);CHO.visible=false;POL.q.visible=false;REA=99;POS.pon(S.f>=1?1:0);ESP.pon(0,0,0);for(const i of[0,1]){TD[i]=S.h[i];FRS[i].T.ter.set(TD[i])}CRO.set(S.t);mcSync();sueltas(false)}
function applyState(){estado();KL=S.on?1:0;LUZF.luz(KL)}
function reinicio(){S=null;S=initState();applyState()}
function sesLoad(s,x,f){if(!(x.T0>20&&x.T0<25&&x.C>400&&x.C<460&&x.G>.5&&x.G<.95&&x.P>9&&x.P<19&&Math.abs(x.d-1)<.02))return;LAB={T0:+x.T0,C:+x.C,G:+x.G,P:+x.P,d:+x.d};const F=Math.round(f('f',0,4,3)),v=(a,i)=>{const q=a&&+a[i];return isFinite(q)&&q>15&&q<60?q:LAB.T0};S=Object.assign(nuevo(),{f:F,on:F===3||s.on?1:0,vel:[0,1,10,30].includes(s.vel)?s.vel:1,run:!!s.run,t:f('t',0,5999,0),T:[v(s.T,0),v(s.T,1)],h:[v(s.h,0),v(s.h,1)],q:F===1?f('q',0,1,0):0,fr:f('fr',.05,.25,.18),gv:f('gv',.95,1.05,1),av:0,de:!!s.de&&F===3})}
const cen=(g,y)=>g.position.clone().add(V3(0,y,0)),veT=i=>()=>{const t=FRS[i].T.ter;return [V3(0,t.y(30),0).applyMatrix4(t.g.matrixWorld),.24,.02,.14]};
const KEYS={fra:{dbl:()=>[cen(FA.g,.12),.62,-.02,.26]},frc:{dbl:()=>[cen(FC.g,.12),.62,.05,.26]},tta:{tap(){juega('gira',0)},dbl:veT(0),des:1},ttc:{tap(){if(S.f===1)tapar();else if(S.f)juega('gira',1);else preparar()},dbl:veT(1),des:1},foc:{dbl:()=>[V3(0,0,-.08).applyMatrix4(FCO.boca()),.72,.35,.28]},swi:{tap(){conmuta()},dbl:()=>[cen(SWI.g,.01),.30,SWI.g.rotation.y,.80],des:1},cuc:{tap(){S.f?juega('cuch'):preparar()},dbl:()=>[cen(PET.g,.01),.32,.1,.62],des:1},pro:{tap(){S.f?juega('prob'):preparar()},dbl:()=>[cen(PRO.g,.07),.34,.1,.20],des:1},cro:{tap(){if(CRO.hora)return;CRO.pulsa(1);S.run=!S.run;S.av=0;sig()},dbl:()=>[cen(GR,.015),.28,GR.rotation.y,.95],des:1}};
MC.push(()=>{if((AN&&!AN.toca?AN.k:'')!==D.an)estado()});tag(FA.f.B,'fra');tag(FC.f.B,'frc');for(const [f,k] of[[FA,'tta'],[FC,'ttc']]){tag(f.T.B,k);tag(f.T.ter.B,k)}for(const b of[FCO.B,FCO.P,FCO.Q])tag(b,'foc');tag(SWI.B,'swi');tag(SWI.K,'swi');for(const b of[PET.B,CUC.B,CUC.Q])tag(b,'cuc');tag(PRO.B,'pro');tag(CRO.B,'cro');tag(CRO.L,'cro');cronoK(CRO,{run:()=>S.run,marcha(){S.run=!S.run;S.av=0},cero(){S.t=0;S.av=0}},KEYS.cro.dbl);for(const b of CRO.bt)b.B.mov=false; // ceden un milímetro: no hace falta rehacer su luz
// el vidrio no es una pieza opaca: para tocar un frasco hay un cilindro que no se ve
for(const [f,k] of[[FA,'fra'],[FC,'frc']]){const z=new THREE.Mesh(new THREE.CylinderGeometry(FRA.R,FRA.R,.160,20,1).translate(0,.080,0),new THREE.MeshBasicMaterial({visible:false}));z.userData={k,pick:true,noFit:true,noFis:true};f.g.add(z)}
// de cerca, la pizarra cabe entera; en apaisado, a la derecha de las lecturas ampliadas
KEYS.piz={dbl:()=>{const a=box.clientWidth/box.clientHeight,t=Math.tan(CAM.fov*Math.PI/360),k=PIZA.g.scale.x,f=a>1?.74:.92,d=Math.max(.38*k/2/t,.53*k/(2*t*a*f)),c=PIZA.cen();if(a>1)c.x-=d*t*a*(1-f)*.80;return [c,d,0,.16]}};tocaM(PIZA.g,'piz');
const HLG={};
/* ================= lo que se lee, de cerca ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ=['El termómetro del frasco con aire, ampliado','El termómetro del frasco con aire y CO₂, ampliado'].map(t=>rz(t,'r1'));
// el recuadro solo se vuelve a dibujar si la columna se mueve o cambia algo de la vista
let VEZ=0;const quieto=(el,i,f)=>{let k='',r=null;return br=>{const q=rectIn(el,br),z=el._rz||{z:1,x:0,y:0},n=[q.x,q.y,q.w,q.h,z.z,z.x,z.y,TD[i].toFixed(3),TCW.toFixed(3),i?FC.T.g.position.toArray().map(v=>v.toFixed(4)):'',UA.toFixed(3),KL.toFixed(2),BAKE.done,TALL,R3.getPixelRatio(),VEZ].join();if(HQ&&r&&n===k&&INS.L.length===r.i){INS.L.push(r);AFI.pega(r);return}const j=INS.L.length;f(q);r=INS.L[j];if(r)r.i=j;k=n}};
// las dos lupas abarcan los mismos grados, para comparar de un vistazo; solo se desplazan cuando un extremo se acerca a uno de sus bordes, y no bajan hasta el tapón
let TCW=30;const dTer=[0,1].map(i=>quieto(RZ[i],i,q=>{const TR=q.h<170?19:26,t=FRS[i].T.ter,m=t.g.matrixWorld,at=y=>V3(0,y,0).applyMatrix4(m),up=V3(0,1,0).transformDirection(m),dir=V3(0,0,-1).transformDirection(m);drawOrtho(q,at(t.y(TCW)),dir,up,.0014*TR*q.w/q.h,{near:.0050,far:.0042,bg:CLARO,e:['y',at(t.y(0)),.0014,1.1]})}));
//@@FILE met_doble.js
const PIN=mkPin('pinL','','Los dos termómetros y el cronómetro, de cerca',{cls:'lect fix',draw(br){const a=Math.min(...TD),b=Math.max(...TD),g=RZ[0].offsetHeight<170?19:26,h=g*.36;if(b>TCW+h)TCW=b-h+3;if(a<TCW-h)TCW=a+h-3;TCW=Math.max(TCW,16.6+g/2);for(const d of dTer)d(br)}});
{const c=CHR.dom();const p=document.createElement('div');p.className='par';p.append(fig('Aire (°C)',RZ[0]),fig('Aire y CO₂ (°C)',RZ[1]));PIN.el.append(p,fig('Cronómetro',c));RECU.on=true;RECU.disp(c,CRO.pl)} // de cerca, cuando ya se lee en el aparato, su recuadro se retira
/* ================= radiación y CO₂ (vista añadida) ================= */
// Ondas: tramos cortos que avanzan. Las amarillas salen del foco y casi todas atraviesan los frascos; las rojas son la radiación infrarroja que cada frasco emite hacia fuera, más cuanto más caliente está. Moléculas: las del aire, en los dos frascos, y las de CO₂, en la proporción que hay de verdad; de vez en cuando una de CO₂ absorbe infrarrojo del vidrio y lo vuelve a emitir hacia cualquier lado
const NW=64,NMO=30,OND=(()=>{const g=new THREE.BufferGeometry(),A={};for(const [k,n] of[['position',3],['aD',3],['aQ',2],['aP',4]])g.setAttribute(k,A[k]=new THREE.BufferAttribute(new Float32Array(NW*4*n),n));const I=[];for(let i=0;i<NW;i++){[[-1,-1],[1,-1],[1,1],[-1,1]].forEach((q,j)=>A.aQ.array.set(q,(i*4+j)*2));I.push(4*i,4*i+1,4*i+2,4*i,4*i+2,4*i+3)}g.setIndex(I);
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,extensions:{derivatives:true},uniforms:{uA:{value:0}},vertexShader:'attribute vec3 aD;attribute vec2 aQ;attribute vec4 aP;varying vec2 vQ;varying vec4 vP;void main(){vP=aP;float h=aP.y*1.15+.0018;vQ=vec2(aQ.x*aP.x*.5,aQ.y*h);vec3 v=normalize(cameraPosition-position),s=cross(aD,v);s/=max(length(s),.05);gl_Position=projectionMatrix*viewMatrix*vec4(position+aD*vQ.x+s*vQ.y,1.);}',
  // vP: largo, amplitud, color (0, amarilla; 1, roja), cuánto se ve
  fragmentShader:'uniform float uA;varying vec2 vQ;varying vec4 vP;void main(){float u=vQ.x/(vP.x*.5),e=1.-u*u,la=mix(.0058,.0092,vP.z),k=6.28319/la;e*=e;float f=vP.y*e*sin(k*vQ.x),d=vP.y*e*k*cos(k*vQ.x),r=abs(vQ.y-f)/sqrt(1.+d*d),p=max(length(vec2(dFdx(vQ.y),dFdy(vQ.y))),1e-6),a=clamp((.00095-r)/p+.5,0.,1.)*smoothstep(0.,.10,e)*vP.w*uA;if(a<.01)discard;gl_FragColor=vec4(mix(vec3(1.,.70,.06),vec3(.86,.10,.06),vP.z),a);}'}),
 q=augN(new THREE.Mesh(g,m));q.frustumCulled=false;q.renderOrder=16;q.visible=false;q.userData.cjt=()=>{const c=[1e9,1e9,1e9,-1e9,-1e9,-1e9],P=A.position.array,V=A.aD.array,Q=A.aP.array;for(let i=0;i<NW;i++){const k=16*i,p=12*i;if(!(Q[k+3]>0))continue;const l=Q[k]/2,h=Q[k+1]*1.15+.0018;for(let j=0;j<3;j++){const e=Math.abs(V[p+j])*l+h;c[j]=Math.min(c[j],P[p+j]-e);c[j+3]=Math.max(c[j+3],P[p+j]+e)}}return c[3]<c[0]?[0,0,0,0,0,0]:c};SC.add(q);return {q,m,A,L:Array.from({length:NW},()=>({a:0})),f:[0,0,0,0,0]}})();
const MOL=(()=>{const N=NMO*2*2+8*3,m=new THREE.ShaderMaterial({toneMapped:false,vertexShader:'varying vec3 vN,vC;void main(){vC=instanceColor;vN=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 vN,vC;void main(){vec3 n=normalize(vN);float l=.70+.24*n.y-.12*n.x+.14*n.z,s=pow(max(dot(n,normalize(vec3(-.45,.75,.48))),0.),26.);gl_FragColor=vec4(sqrt(clamp(vC*l*l+s*.30,0.,1.)),1.);}'}),q=augN(new THREE.InstancedMesh(new THREE.SphereGeometry(1,16,12),m,N));q.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(3*N),3);q.frustumCulled=false;q.visible=false;SC.add(q);const r=rnS(4242),L=[];
 for(const i of[0,1])for(let j=0;j<NMO+(i?8:0);j++){const a=r()*6.283,d=.036*Math.sqrt(r()),v=.010+.010*r(),f=r()*6.283,y=r()*2-1;L.push({i,c:j>=NMO,p:V3(d*Math.cos(a),.022+.112*r(),d*Math.sin(a)),v:V3(v*Math.cos(f)*Math.sqrt(1-y*y),v*y,v*Math.sin(f)*Math.sqrt(1-y*y)),q:new THREE.Quaternion().setFromEuler(new THREE.Euler(r()*6,r()*6,r()*6)),w:V3(r()-.5,r()-.5,r()-.5).normalize(),o:r()<.22,x:0,n:j-NMO})}return {q,L,k:0}})();
const _m4=new THREE.Matrix4(),_q=new THREE.Quaternion(),_v3=V3(),COLM={n:[.20,.36,.62],o:[.55,.62,.70],c:[.055,.060,.070],r:[.68,.035,.030],x:[1.,.50,.16]};
const nCO=()=>S.f===1||S.f===2||S.f>2?Math.max(0,Math.min(8,Math.round(NMO*S.fr/(1-S.fr)*(1-S.q)))):0; // cuántas de CO₂ por cada NMO de aire
function lanza(o){const e=OND.L.find(e=>!(e.a>0));if(e)Object.assign(e,{t:0,a:1,k:1,cx:null},o)}
const vaz=()=>{const y=Math.random()*2-1,f=Math.random()*6.2832,c=Math.sqrt(1-y*y);return V3(c*Math.cos(f),y,c*Math.sin(f))};
function radStep(dt){const on=AUGON&&!WIN&&!!S,U=OND.m.uniforms;U.uA.value=cl(U.uA.value+(on?dt*3.5:-dt*5),0,1);const v=on||U.uA.value>0;OND.q.visible=MOL.q.visible=v;if(!v)return false;if(on&&!S.vel&&!S.av&&U.uA.value===1&&MOL.k===VISM())return false;const h=S.vel||S.av?Math.min(dt,.05):0,R=Math.random;
 // del foco a cada frasco: salen de la bombilla, repartidas, y van a un punto del frasco
 if(KL>.3&&UA<.5){const [p,d]=LUZF.at();for(const i of[0,1]){OND.f[i]+=h*4.6*KL;if(OND.f[i]>1){OND.f[i]-=1+.4*(R()-.5);const c=FRS[i].g.position,z=V3(c.x,.030+.130*R(),c.z),s=V3(d.z,0,-d.x),a=p.clone().addScaledVector(s,(R()-.5)*.075).add(V3(0,(R()-.5)*.070,0)).addScaledVector(d,.012),w=z.clone().addScaledVector(s,(R()-.5)*.070).sub(a).normalize(),o=a.clone().sub(V3(c.x,0,c.z)),A=w.x*w.x+w.z*w.z,B=o.x*w.x+o.z*w.z,C=o.x*o.x+o.z*o.z-FRA.R*FRA.R,q=B*B-A*C,s0=q>0?(-B-Math.sqrt(q))/A:.2,s1=q>0?(-B+Math.sqrt(q))/A:.3,abs=R()<.22;lanza({p:a,d:w,v:.17,l:abs?s0+.006:s1+.060,L:.026,A:.0021,z:0,s0,s1})}}}
 // de cada frasco hacia fuera, más cuanto más caliente
 for(const i of[0,1]){OND.f[2+i]+=h*Math.max(0,S.T[i]-LAB.T0)*.33*(i&&S.f===1?0:1);if(OND.f[2+i]>1){OND.f[2+i]-=1+.4*(R()-.5);const c=FRS[i].g.position,f=R()*6.2832,y=.016+.132*R(),d=V3(Math.cos(f),(R()-.42)*.9,Math.sin(f)).normalize();lanza({p:V3(c.x+(FRA.R+.013)*Math.cos(f),y+.004,c.z+(FRA.R+.013)*Math.sin(f)),d,v:.066,l:.078,L:.028,A:.0026,z:1})}}
 // una molécula de CO₂ absorbe infrarrojo que viene del vidrio y, al rato, lo emite
 const n=nCO();if(n&&S.f>=2){OND.f[4]+=h*(.25+.075*Math.max(0,S.T[1]-LAB.T0));if(OND.f[4]>1){OND.f[4]-=1;const M=MOL.L.filter(e=>e.c&&e.n<n&&!e.x&&!e.w8);if(M.length){const e=M[Math.floor(R()*M.length)],f=R()*6.2832,a=V3(.043*Math.cos(f),cl(e.p.y+(R()-.5)*.05,.016,.146),.043*Math.sin(f)),d=e.p.clone().sub(a),l=d.length();d.divideScalar(l);if(l>.022){e.w8=true;lanza({p:a.add(V3(FC.g.position.x,0,FC.g.position.z)),d,v:.070,l:l-.004,L:.024,A:.0024,z:1,cx:e})}}}}
 const A=OND.A;OND.L.forEach((e,i)=>{let al=0;if(e.a>0){e.t+=h*e.v;const u=e.t;if(u>=e.l){e.a=0;if(e.cx){e.cx.x=1;e.cx.w8=false}}else{const s=e.l-u;al=Math.min(1,u/.014)*Math.min(1,s/(e.cx?.006:.022));if(e.s1!==undefined&&u>e.s0)al*=.72;_v3.copy(e.p).addScaledVector(e.d,u);for(let j=0;j<4;j++){const k=4*i+j;A.position.setXYZ(k,_v3.x,_v3.y,_v3.z);A.aD.setXYZ(k,e.d.x,e.d.y,e.d.z);A.aP.setXYZW(k,e.L,e.A,e.z,al)}}}if(!al)for(let j=0;j<4;j++)A.aP.setXYZW(4*i+j,e.L||.02,.002,0,0)});for(const k of['position','aD','aP'])A[k].needsUpdate=true;
 // moléculas
 let k=0;const pon=(p,r,c)=>{_m4.makeScale(r,r,r).setPosition(p);MOL.q.setMatrixAt(k,_m4);MOL.q.instanceColor.setXYZ(k,...c);k++},Rm=.0405;for(const e of MOL.L){const f=FRS[e.i].g.position;e.p.addScaledVector(e.v,h);const d=Math.hypot(e.p.x,e.p.z);if(d>Rm){const nx=e.p.x/d,nz=e.p.z/d,w=e.v.x*nx+e.v.z*nz;if(w>0){e.v.x-=2*w*nx;e.v.z-=2*w*nz}e.p.x=nx*Rm;e.p.z=nz*Rm}if(e.p.y<.016&&e.v.y<0||e.p.y>.142&&e.v.y>0)e.v.y*=-1;e.q.multiply(_q.setFromAxisAngle(e.w,h*(.5+(e.x>0?2.2:0))));
  if(e.x>0){e.x-=h/.9;if(e.x<=0){e.x=0;lanza({p:e.p.clone().add(V3(f.x,0,f.z)),d:vaz(),v:.066,l:.085,L:.026,A:.0025,z:1})}}
  if(e.c&&e.n>=n)continue;const c=e.p.clone().add(V3(f.x,0,f.z)),a=_v3.set(1,0,0).applyQuaternion(e.q).clone();if(e.c){const w=e.x>0?.0006*Math.sin(e.x*34):0,x=e.x>0?.45*Math.min(1,e.x*4):0,mz=(p,q)=>p.map((v,i)=>v+(q[i]-v)*x),b=V3(0,1,0).cross(a).normalize();pon(c.clone().addScaledVector(b,w*1.3),.0025,mz(COLM.c,COLM.x));for(const s of[-1,1])pon(c.clone().addScaledVector(a,s*.0039).addScaledVector(b,-w),.0022,mz(COLM.r,COLM.x))}else{const q=e.o?COLM.o:COLM.n;for(const s of[-1,1])pon(c.clone().addScaledVector(a,s*.0012),.0016,q)}}
 MOL.q.count=k;MOL.q.instanceMatrix.needsUpdate=MOL.q.instanceColor.needsUpdate=true;MOL.k=VISM();return !on||h>0||U.uA.value<1}
const VISM=()=>[S.f,UA.toFixed(3),FC.g.position.x,TALL].join();
function augSync(on){sig()}
/* ================= panel ================= */
const IC={ga:'<svg width="14" height="13" viewBox="0 0 14 13" aria-hidden="true"><circle cx="4" cy="8.800" r="2.600" fill="none" stroke="currentColor" stroke-width="1.500"/><circle cx="9.600" cy="5" r="2" fill="none" stroke="currentColor" stroke-width="1.500"/><circle cx="4.800" cy="2.200" r="1.100" fill="currentColor"/><circle cx="10.800" cy="10.800" r="1.100" fill="currentColor"/></svg>',ta:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M3 1.300 H10 L8.900 6.500 H4.100 Z" fill="currentColor"/><path d="M4.300 8 V12 M8.700 8 V12" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/></svg>',on:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M6.500 1 V6" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/><path d="M3.700 2.900 A4.500 4.500 0 1 0 9.300 2.900" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round"/></svg>',nu:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M10.900 6.500 A4.400 4.400 0 1 1 9.300 3.100 M9.600 .900 V3.500 H7" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"/></svg>'},RO=[['ga','Preparar el CO₂'],['ta','Tapar'],['on','Encender el foco'],['on','Apagar y separar'],['nu','Nuevo experimento']];
mcTabs([[0,'Pausa'],[1,'×1'],[10,'×10'],[30,'×30']],()=>S.vel,setVel,'Paso del tiempo').classList.add('vel');
mcActs([{go:true,h:()=>{const [i,t]=RO[S.f===3&&S.de?4:S.f];return IC[i]+'<span>'+t+'</span>'},on:()=>ACC()(),off:()=>!!AN&&!AN.toca},{h:()=>'<span title="Avanza hasta la siguiente lectura">+30 s</span>',on:mas30,off:()=>!!AN&&!AN.toca||S.f===0||S.f===2}]);
viste(PIZA,{p:()=>LK==='T'?[-.16,.46]:[-.27,.36],get k(){return LK==='T'?[.44,.40]:[1,.40]},r:[.22,.3],li:()=>[FCO.B,FCO.P,FCO.Q,FA.T.ter.B,FC.T.ter.B,FA.T.B,FC.T.B,FA.f.B,FC.f.B]});
S=initState();
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,PIZA,CRO,reini:reinicio,layout,D,LAY,LABF:()=>LAB,fisica,preparar,tapar,encender,apagar,otra,mas30,setVel,AN:()=>AN,KL:()=>KL,FA,FC,FCO,SWI,LUZF,RES,PET,CUC,PRO,ESP,POS,VIN,CHO,HL_,HR,GR,aparta,tapon,tumba,cable,paso,estado,par_,UA:()=>UA,avanza(t){for(let i=0;i<t/HF;i++)fisica(HF);S.t+=t}};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({tta:1,ttc:1,cuc:1,pro:1,cro:1});
