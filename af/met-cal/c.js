//@@FILE ../common/emo_fin.js
/* ================= estado ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: la resistencia (Ω), la temperatura de la sala (°C), la capacidad calorífica del vaso y de lo que lleva dentro (J/K), sus pérdidas (W/K) y la calibración de los dos polímetros
const u1=k=>1+(rnd()-.5)*k;function newLab(){return {R:6.8*u1(.05),Ta:22.3+(rnd()-.5)*1.4,C:9*u1(.2),G:.017*u1(.2),kv:u1(.005),ki:u1(.007)}}
let LAB=newLab();const SESV=1,M0=()=>Math.round((96+10*rnd())*10)/10;
// f: 0, el hielo está en la balanza; 1, en el calorímetro, con la resistencia sin conectar; 2, conectada; z: 1 si después se ha sacado la clavija. m: masa de hielo (g); U, A: mandos de la fuente (V, A); on: fuente encendida; e1, e2: polímetros encendidos; bo, bu, bt: balanza encendida, en qué unidad y cuánto se ha descontado (g); i: hielo que queda (kg); Ti, Tw, Tc, Th: temperaturas del hielo, del agua, del vaso y del termómetro (°C); g: lo revuelta que está la mezcla (0…1); d: lo que se aparta el agua junto al bulbo si no se agita; t: cronómetro (s)
const hielo0=(m,T)=>({m,i:m/1000,Ti:T,Tw:0,Tc:LAB.Ta,Th:LAB.Ta,g:0,d:0}),THI=()=>-1-1.6*rnd();
const nuevo=()=>Object.assign({f:0,z:0,U:12,A:2,on:1,vel:1,run:false,t:0,d1:'DCA10',d2:'DCV20',e1:1,e2:1,bo:1,bu:0,bt:MVA},hielo0(M0(),THI()));
// al abrir, una porción de hielo lleva cuatro minutos fundiéndose
const initState=()=>{const s=Object.assign(nuevo(),{f:2,run:true});S=s;s.Tc=s.Th=6;for(let k=0;k<960;k++){s.g=(k%240)<90?1:.2;fisica(.25)}s.t=240;s.g=.6;return s};
/* ================= física ================= */
// La resistencia calienta el agua; el agua cede calor al hielo, tanto mejor cuanto más hielo queda y más se agita, y el hielo se funde a 0 °C. El vaso, la resistencia y el termómetro se calientan con el agua, y por la tapa y el fieltro entra algo de calor de la sala
const LF=334400,CI=2100,CW=4186,D={I:0,V:0,n:0};let S=null;
let AB=false;const abre=()=>{AB=true;mide()}; // AB: la clavija ya ha salido del borne
const circ=()=>{const s=S;if(!s)return;const R=LAB.R,c=s.f===2&&!s.z&&!AB,U=s.on?s.U:0,I=c?Math.min(U/R,s.A):0;D.I=I;D.V=c?I*R:U;D.cc=c&&U/R>s.A+1e-6};
function fisica(h){const s=S,L=LAB,M=s.m/1000;circ();const P=D.I*D.V,s0=s.g;s.g+=((AGI.t>0?1:0)-s.g)*(1-Math.exp(-h/(AGI.t>0?2.5:30)));
 if(s.f===0){s.Tc+=(L.Ta-s.Tc)*h/400;s.Th+=(L.Ta-s.Th)*h/9;return}
 let mw=M-s.i;const fw=s.i>0?mw/(mw+.006):1,Tm=s.Tw*fw+s.Ti*(1-fw),qv=2.4*(s.Tc-Tm);s.Tc+=(-qv+L.G*(L.Ta-s.Tc))*h/L.C;let Pi=(P+qv)*(1-fw),Pw=(P+qv)*fw;
 if(s.i>0){const K=(14+190*s.g)*Math.sqrt(s.i/M);if(mw>1e-7){const T=(mw*CW*s.Tw+h*(Pw+K*s.Ti))/(mw*CW+h*K);Pi+=K*(T-s.Ti);s.Tw=T}else Pi+=Pw;
  let Q=Pi*h;if(s.Ti<0&&Q>0){const q=Math.min(Q,-s.Ti*s.i*CI);s.Ti+=q/(s.i*CI);if(s.Ti>-1e-9)s.Ti=0;Q-=q}if(Q>0&&s.Ti===0){const dm=Math.min(s.i,Q/LF),T=s.Tw*mw/(mw+dm);s.Tw=T;s.i-=dm;mw+=dm;if(s.i<2e-6){s.i=0;s.Ti=0}}}
 else s.Tw+=(Pw-21*Math.exp((s.Tw-97)/8))*h/(M*CW); // muy caliente, el vapor que escapa se lleva cada vez más calor: no llega a hervir
 // el bulbo está junto al fondo: con la mezcla quieta, el agua que lo rodea no está como la media
 const w=s.i>0?mw/(mw+.010):1,dd=(1-s.g)*P/21*(s.i>0?.35*w:-.75);s.d+=(dd-s.d)*(1-Math.exp(-h/(s.g>.4?3:40)));s.Th+=(s.Tw*w+s.Ti*(1-w)+s.d-s.Th)*(1-Math.exp(-h/6.5))}
/* ================= lo que marcan los aparatos ================= */
let RED=0; // la red fluctúa un poco
function mide(){circ();const a=podP(S.d1),v=podP(S.d2);let c=PA.lee(a.id==='DCA10'?D.I*LAB.ki*(1+RED*.0006):0);c=PV.lee(v.fn==='DCV'?D.V*LAB.kv*(1+RED*.0006):0)||c;SRC.lim(D.cc?1:0);for(const [H,n,k] of[[CO1,'V1',.06],[CO1,'V2',-.06],[CO2,'R',1],[CO2,'B1',1],[CO2,'B2',1]])H.set(n,D.I>.01?k*D.I/1.9:0);if(c)refresca();return c}
// la balanza: lo que hay en el plato menos lo descontado, en gramos, onzas o quilates; contando piezas, las que hay si la primera vez eran 25
const BUN=[['g',1,1],['oz',1/28.3495,3],['ct',5,1]];let BPZ=0;
function balanza(W){if(W===undefined)W=S.f===0?MVA+S.m:MVA;BAD.W=W;if(!S.bo)return BAD.set('');if(BPZ>0)return BAD.set(String(Math.max(0,Math.round((W-S.bt)/BPZ)))+'|pzs');const [u,k,d]=BUN[S.bu];let v=(W-S.bt)*k,t=v.toFixed(d);if(!+t)t=(0).toFixed(d);return BAD.set(t.replace('.',',')+'|'+u)}
// un dedo que aprieta el vaso contra el plato: la balanza marca de más mientras dura
let EMP=0,EMK=-1;const TEM=.85,empuja=()=>{if(!EMP){EMP=TEM;sig()}},apreton=dt=>{if(!EMP)return false;EMP=Math.max(0,EMP-dt);const x=1-EMP/TEM,k=Math.floor(x*7);if(k===EMK)return false;EMK=EMP?k:-1;const w=S.f===0?MVA+S.m:MVA;return balanza(w+(EMP?46*Math.pow(Math.sin(Math.PI*Math.min(1,(k+.5)/6)),2):0))};
setInterval(()=>{if(document.hidden||!S)return;RED=cl(RED*.7+(Math.random()-.5)*1.1,-1,1);mide()},900);
const CO1=corrientes(HZ,['V1','V2']),CO2=corrientes(HM,['R','B1','B2']);
/* ================= el hielo, donde esté ================= */
const e0=HIE.f.map((_,i)=>.36+.64*Math.pow((HIE.f[i]-.55)/.45,.8)),R3S=HIE.r.reduce((s,r)=>s+r*r*r,0),TAB=(()=>{const o=[];for(let k=0;k<=80;k++){const t=k/80;o.push(HIE.r.reduce((s,r,i)=>s+r*r*r*Math.max(0,1-t/e0[i]),0)/R3S)}return o})();
const resto=q=>{if(q>=1)return 0;if(q<=0)return 1;let k=0;while(k<80&&TAB[k+1]>q)k++;return (k+(TAB[k]-q)/Math.max(1e-9,TAB[k]-TAB[k+1]))/80}; // avance de la fusión con el que queda la fracción q de hielo
const H0=Math.max(...HIE.B.map((p,i)=>p.y+HIE.r[i]*.8))-KF,HA0=Math.max(...HIE.A.map((p,i)=>p.y+HIE.r[i]*.9)),AV=Math.PI*KR*KR,YA={h:0,q:1};
const VIS={q:-1,k:''};function pinta(fz){const f=S.f,an=AN&&AN.k==='hielo'?AN:null;
 if(f===0&&!an){const m=GC.matrixWorld,k='0|'+GC.position.x.toFixed(4)+GC.position.z.toFixed(4);if(!fz&&VIS.k===k)return false;VIS.k=k;GC.updateMatrixWorld(true);const P=HIE.A.map(p=>p.clone().applyMatrix4(m)),y0=GC.position.y,T=Math.cbrt(S.m/100);hieloM(HA0*T,.01,0,0);hieloG(i=>P[i],()=>T,(i,y)=>cl(.80+5*(y-y0-.004),.80,1),()=>GC.quaternion,()=>1,()=>0);YA.h=0;return true}
 if(an){return true}
 const q=S.i/(S.m/1000),k='1|'+Math.round(q*260)+'|'+(AUGON?1:0)+GK.position.x.toFixed(4)+GK.position.z.toFixed(4);if(!fz&&VIS.k===k)return false;VIS.k=k;
 // agua: primero llena los huecos entre los trozos, que se apoyan en el fondo; cuando hay bastante, el hielo flota
 const hf=S.m*1e-6/AV+.0006,hw=Math.min((1-q)*S.m*1e-6/(.45*AV),hf),Hp=H0*q,fl=Math.max(0,hw-.92*Hp),t=resto(q),a=GK.position,T=Math.cbrt(S.m/100);YA.h=hw;YA.q=q;
 hieloM(.01,Math.max(.004,fl+Hp),hw,0);hieloG(i=>{const z=Math.cbrt(Math.max(0,1-t/e0[i]));if(!z)return null;const p=HIE.B[i],s=1+.10*(1-q),y=fl+Math.max(HIE.r[i]*.8*z,(p.y-KF)*q);return V3(a.x+p.x*Math.min(s,1.0),KF+y,a.z+p.z*Math.min(s,1.0))},i=>T*Math.cbrt(Math.max(0,1-t/e0[i])),(i,y)=>cl(.80+5*(y-KF),.80,1),null,()=>1,()=>1,t);
 VK.W.u.uHl.value=VK.e+hw;VK.W.visible=hw>.0006;return true}
/* ================= animaciones: echar el hielo, conectar y agitar ================= */
// Lo que se mueve en ellas solo cuenta como móvil mientras lo hace: quieto, su sombra se calcula con todo el detalle, como la de lo demás. La animación espera a que la luz de lo fijo se rehaga sin esas piezas (dos décimas de segundo), y así ninguna deja atrás su sombra
let AN=null;
// un doble clic solo acerca la vista: al deshacer sus dos toques, el motor devuelve S y D a como estaban, y con D.an se quita la animación que hubiera empezado el primero
Object.defineProperty(D,'an',{enumerable:true,get:()=>AN?AN.k:'',set:v=>{if(AN&&v!==AN.k)applyState()}});
const AGI={t:0,f:0,a:0},sueltas=on=>{for(const b of MOV){b.mov=on;if(!on)b.w=null}if(HQ&&on)BAKE.re=BAKE.want=true;else if(HQ)BAKE.request();invalidate()},lista=(o,dt)=>{if(!o.esp)return true;o.w=(o.w||0)+dt;if((BAKE.busy||BAKE.want)&&o.w<1.5)return false;o.esp=false;return true};
const TPA={dur:3.7},GRV=9.81;
function echar(){if(S.f!==0||AN)return;const o={k:'hielo',t:0,p0:GC.position.clone(),r0:GC.rotation.y,done:0,L:[]};
 // el vaso se acerca al calorímetro por el lado en que está la balanza
 const d=V3(.94,0,.34).normalize();o.d=d;o.ax=V3(0,1,0).cross(d).normalize().multiplyScalar(-1);o.lip=GK.position.clone().addScaledVector(d,.013).add(V3(0,YTP+.034,0));
 const ord=[...Array(NH).keys()].sort((a,b)=>HIE.A[b].y-HIE.A[a].y);ord.forEach((i,j)=>{o.L[i]={t0:1.42+.62*j/NH+.10*Math.random(),w:(Math.random()-.5)*.020,s:new THREE.Quaternion().setFromAxisAngle(V3(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),(Math.random()-.5)*9),c:false}});o.esp=true;AN=o;HSO.g.visible=false;sueltas(true);balanza();sig()}
const QA=new THREE.Quaternion(),QB=new THREE.Quaternion(),QI=new THREE.Quaternion();
function animaHielo(o,dt){o.t+=dt;const t=o.t,up=sst(0,.55,t)*(1-sst(3.05,3.55,t)),bk=sst(.32,.85,t)*(1-sst(2.70,3.20,t));tapa(up,bk);
 // el vaso: sube, va hasta la boca, vuelca y vuelve vacío
 const go=sst(.25,1.05,t)*(1-sst(2.45,3.25,t)),yb=Math.sin(Math.PI*cl((t<1.75?sst(.10,1.05,t):1-sst(2.45,3.35,t)),0,1)*.5),th=(sst(1.02,1.85,t)*2.12)*(1-sst(2.22,2.70,t));
 QA.setFromAxisAngle(o.ax,th);const lp=o.d.clone().multiplyScalar(-CRO_*1.10).add(V3(0,CHV+.0010,0)),q=o.lip.clone().sub(lp.clone().applyQuaternion(QA)),p=o.p0.clone().lerp(q,go);p.y=o.p0.y+(q.y-o.p0.y)*yb;GC.position.copy(p);GC.quaternion.copy(QA).multiply(QB.setFromAxisAngle(V3(0,1,0),o.r0));GC.updateMatrixWorld(true);
 balanza(t<.16?MVA+S.m:t<3.32?0:MVA);
 const M=GC.matrixWorld,Ri=GC.quaternion.clone().invert(),dl=o.d.clone().negate().applyQuaternion(Ri),T=Math.cbrt(S.m/100),a=GK.position,lipL=dl.clone().multiplyScalar(CRI*1.02).add(V3(0,CHV-.0005,0)),sd=V3(-dl.z,0,dl.x),P=[],G=[];
 for(let i=0;i<NH;i++){const e=o.L[i],B=HIE.B[i];if(t<e.t0){const s=sst(e.t0-.42,e.t0,t),q=HIE.A[i].clone().lerp(lipL.clone().addScaledVector(sd,e.w),s*s);P.push(q.applyMatrix4(M));G.push(GC.quaternion)}
  else{if(!e.p){e.p=lipL.clone().addScaledVector(sd,e.w).applyMatrix4(M);e.q=GC.quaternion.clone();e.f=Math.sqrt(2*Math.max(.02,e.p.y-B.y)/GRV)}const s=Math.min(1,(t-e.t0)/e.f);e.s1=s;const b=V3(a.x+B.x,B.y,a.z+B.z);P.push(V3(e.p.x+(b.x-e.p.x)*s,e.p.y+(b.y-e.p.y)*s*s,e.p.z+(b.z-e.p.z)*s));G.push(e.q.clone().slerp(QI.identity(),s).multiply(new THREE.Quaternion().slerp(e.s,Math.sin(Math.PI*s))));if(s>=1&&!e.c){e.c=true;o.cae=(o.cae||0)+1}}}
 // los trozos que siguen en el vaso, los que van por el aire y los que ya han caído
 const cA=V3();let nA=0,hA=-9,hB=.004;for(let i=0;i<NH;i++){if(t<o.L[i].t0){cA.add(P[i]);nA++;hA=Math.max(hA,P[i].y)}else if(o.L[i].c)hB=Math.max(hB,P[i].y+HIE.r[i]*.8-KF)}if(nA)cA.multiplyScalar(1/nA);else cA.copy(GC.position);cA.y-=.030;hieloM(Math.max(.02,hA-cA.y+.006),hB,0,cl(up*1.4,0,1),cA);
 hieloG(i=>P[i],()=>T,(i,y)=>t<o.L[i].t0+.2?1:cl(.80+5*(y-KF),.80,1),i=>G[i],i=>t<o.L[i].t0?(th<.02?1:.75):o.L[i].c?1:0,i=>o.L[i].s1||0);
 if(t>=TPA.dur){GC.position.copy(o.p0);GC.rotation.set(0,o.r0,0);tapa(0,0);AN=null;S.f=1;S.Tc=LAB.Ta;S.Th=LAB.Ta;S.Tw=0;S.g=0;S.d=0;VIS.k='';balanza(MVA);mide();sueltas(false);sig()}return true}
// la tapa sube y se aparta hacia atrás, con todo lo que lleva y con sus cables
let TK='';function tapa(u,b){const k=u.toFixed(4)+b.toFixed(4);if(k===TK)return;TK=k;GL.position.set(-.088*b,.128*u,-.050*b);GL.updateMatrixWorld(true);cable('B1');cable('B2')}
// la clavija suelta: de la mesa al borne + de la fuente
const PLI={a:new THREE.Matrix4(),b:new THREE.Matrix4(),pa:V3(),pb:V3(),qa:new THREE.Quaternion(),qb:new THREE.Quaternion(),e:V3(1,1,1),u:1};
function clavija(u){PLI.u=u;const s=sst(0,.62,u),v=sst(.62,1,u),z=rumbo(PLI.b,0,0,1),p=PLI.pa.clone().lerp(PLI.pb.clone().addScaledVector(z,.030),s);p.y+=.045*Math.sin(Math.PI*s)*(1-s*.5);p.addScaledVector(z,-.030*v);GP.position.copy(p);GP.quaternion.copy(PLI.qa).slerp(PLI.qb,s);GP.updateMatrixWorld(true);cable('R')}
function conectar(){if(S.f!==1||AN)return;AN={k:'clav',t:0,esp:true};sueltas(true);sig()}
// con el experimento en marcha, la clavija se puede sacar y volver a meter: el tiempo sigue corriendo
function enchufa(){if(S.f!==2||AN)return;AN={k:S.z?'mete':'saca',t:0,esp:true};sueltas(true);sig()}
// otra porción: se saca la clavija y todo queda como al principio de la medida
const otra=()=>{const {U,A,d1,d2,on,e1,e2,vel}=S;S=Object.assign(nuevo(),{U,A,d1,d2,on,e1,e2,vel});AGI.t=0;applyState()};
function empezar(){if(AN)return;if(S.f!==2||S.z){otra();return}S.run=false;AN={k:'quita',t:0,esp:true};sueltas(true);sig()}
function agita(){if(AN||S.f===0)return;AGI.t=3.4;sig()}
function anima(dt){let mv=false;if(AN){if(!lista(AN,dt))mv=true;else if(AN.k==='hielo')mv=animaHielo(AN,dt);else{AN.t+=dt;const u=Math.min(1,AN.t/.62),k=AN.k,q=k==='quita'||k==='saca';clavija(q?1-u:u);mv=true;if(q&&D.I)abre();if(u===1){AN=null;if(k==='quita')otra();else if(k!=='clav'){S.z=k==='saca'?1:0;AB=false;mide();sueltas(false);sig()}else{S.f=2;S.t=0;S.run=true;D.n++;mide();sueltas(false);sig()}}}}
 if(AGI.t>0||AGI.a>.002){AGI.t=Math.max(0,AGI.t-dt);AGI.a+=((AGI.t>0?1:0)-AGI.a)*Math.min(1,dt*7);AGI.f+=dt*2*Math.PI*1.55;const c=Math.cos(AGI.f),s=Math.sin(AGI.f);if(AGI.a<=.002&&!AGI.t){AGI.a=0;AGI.f=0}GA.position.set(AGX+.0010*s*AGI.a,YL1+.0100*(1-c)*AGI.a,AGZ);GA.rotation.set(.035*s*AGI.a,.5*s*AGI.a,.030*c*AGI.a);mv=true}
 return mv}
/* ================= el tiempo ================= */
const HF=.25;let ac=0,TD=99;
function paso(dt){dt=Math.min(dt,.1);let mv=anima(dt),viv=false;
 if(S.vel&&S.f>0&&!(AN&&AN.k==='hielo')||S.f===0&&!AN&&S.vel){ac+=dt*S.vel;let n=0;while(ac>=HF&&n<60){fisica(HF);ac-=HF;n++}if(n>=60)ac=0;viv=true;if(S.run)S.t+=dt*S.vel}
 if(Math.abs(S.Th-TD)>.018){TD=S.Th;TER.set(TD);mv=true}if(!AN&&S.f>0&&pinta())mv=true;if(CRO.paso(dt))mv=true;if(CRO.set(S.t))refresca();if(apreton(dt))refresca();if(calorStep(dt))mv=true;
 if(S.f===0&&!S.run&&Math.abs(S.Th-LAB.Ta)<.01)viv=false;return mv?true:viv||EMP?2:false}
/* ================= mandos ================= */
const sig=()=>{mcSync();invalidate()};
function setU(v){v=cl(Math.round(v*20)/20,0,12);if(v===S.U)return;S.U=v;SRC.V.pon(v);mide();sig()}
function setA(v){v=cl(Math.round(v*100)/100,0,2);if(v===S.A)return;S.A=v;SRC.A.pon(v);mide();sig()}
function setVel(v){if(v===S.vel)return;S.vel=v;sig()}
function setOn(v){S.on=v?1:0;SRC.enc(v);mide();sig()}
function setEnc(i){const k=i?'e2':'e1';S[k]=S[k]?0:1;(i?PV:PA).enc(S[k]);mide();sig()}
function setDial(i,id){const k=i?'d2':'d1';if(S[k]===id)return;S[k]=id;(i?PV:PA).set(id);mide();sig()}
/* ================= disposición y cables ================= */
// sitio de cada aparato: [x, z, giro]. k: calorímetro; b: balanza; r: cronómetro; c: clavija suelta
const LAY={S:{src:[-.165,-.120,.06],k:[.158,-.050,0],b:[.282,.078,-.16],pa:[.020,.090,-.02],pv:[-.322,.082,.16],r:typeof muroG==='function'?[.176,.206,-.10]:[-.045,.203,-.10],c:[-.112,.034,-.35]},
 // en el móvil, de pie, a todo el ancho y con los recuadros abajo, en fila (el profesor, 31 dic 2026: «teniendo sitio por abajo en la parte inferior para poner las ventanitas»): detrás, la fuente y el calorímetro; delante, los dos polímetros y la balanza; a la izquierda, el cronómetro. Nada se tapa
 T:{src:[-.064,-.205,.04],k:[.177,-.070,0],b:[.172,.173,-.05],pa:[.052,.1915,0],pv:[-.068,.1915,.03],r:[-.209,-.100,.40],c:[.070,-.196,-.45]}};
// por dónde va cada cable: [x, z] en la mesa, o [x, y, z]. En R, u dice si la clavija está en la mesa (0) o en la fuente (1)
const VIA={S:{V1:{v:[[-.141,-.046],[-.150,.030],[-.190,.092],[-.244,.112]]},V2:{v:[[-.122,-.044],[-.132,.044],[-.186,.110],[-.256,.130],[-.288,.124]]},R:{v:u=>[[-.106-.030*u,.006*u,.074-.110*u],[-.100-.026*u,.0085*u,.100-.066*u],[-.078,.122],[-.046,.128]]},
 B1:{v:[[.060,.128],[.088,.102],[.093,.050],[.089,.000],[.086,.050,-.044],[.094,.132,-.066],[.116,.178,-.076]]},B2:{v:[[.128,.196,-.102],[.086,.150,-.116],[.062,.060,-.108],[.036,-.086],[-.030,-.060],[-.092,-.052]]}},
 T:{V1:{v:[[-.032,-.132],[-.022,-.060],[-.0135,.050],[-.0130,.168],[-.0140,.2155]]},V2:{v:[[-.018,-.134],[-.012,-.056],[-.0065,.050],[-.0065,.178],[-.0140,.2275],[-.032,.2315]]},R:{v:u=>[[.034-.060*u,.0074+.0026*u,-.127+.001*u],[.008-.018*u,.007*u,-.085+.025*u],[.0002,.030],[.0002,.170],[.0025,.2115]]},
 B1:{v:[[.084,.2240],[.101,.2140],[.1060,.160],[.1055,.090],[.1015,.030],[.100,.045,-.042],[.108,.130,-.078],[.133,.180,-.092]]},B2:{v:[[.147,.198,-.118],[.104,.152,-.126],[.099,.060,-.116],[.088,-.106],[.006,-.133]]}}};
let LK='S';function cable(n){const l=c=>({p:c.p.clone().applyMatrix4(GL.matrixWorld),d:c.d.clone().transformDirection(GL.matrixWorld),c:c.c}),pl={p:CVE.p.clone().applyMatrix4(GP.matrixWorld),d:CVE.d.clone().transformDirection(GP.matrixWorld),c:'r'},q0=VIA[LK][n]||{},o=GL.position,lv=q0.v&&(typeof q0.v==='function'?q0.v(PLI.u):q0.v).map(q=>{const w=n[0]==='B'&&q.length===3?cl((q[1]-.03)/.13,0,1):0;return w?[q[0]+o.x*w,q[1]+o.y*w,q[2]+o.z*w]:q}),v=Object.assign({},q0,{v:lv}),
 E={V1:()=>[SRC.sal(SRC.cl.p[0]),PV.sal(PV.cl.V)],V2:()=>[SRC.sal(SRC.cl.n[0]),PV.sal(PV.cl.COM)],R:()=>[pl,PA.sal(PA.cl['10A'])],B1:()=>[PA.sal(PA.cl.COM),l(CLT[0])],B2:()=>[l(CLT[1]),SRC.sal(SRC.cl.n[1])]}[n]();(n[0]==='V'?HZ:HM).set(n,E[0],E[1],v.v,v);(n[0]==='V'?CO1:CO2).pon()}
function layout(){LK=TALL?'T':'S';const L=LAY[LK];SRC.sit(...L.src);PA.sit(...L.pa);PV.sit(...L.pv);GK.position.set(L.k[0],0,L.k[1]);GK.updateMatrixWorld(true);GB.position.set(L.b[0],0,L.b[1]);GB.rotation.y=L.b[2];GB.updateMatrixWorld(true);if(!(AN&&AN.k==='hielo')){const p=V3(0,YPL,ZPL).applyMatrix4(GB.matrixWorld);GC.position.copy(p);GC.rotation.set(0,L.b[2]+.3,0)}GR.position.set(L.r[0],0,L.r[1]);GR.rotation.y=L.r[2];{const h=LHO[LK];if(PARED)HOJA.sit(...h);else{HOJA.tam(h[3]);HOJA.sit(h[0],h[1],h[2])}}
 // clavija: enchufada en la espalda de la del voltímetro, y tumbada en la mesa
 PLI.b.copy(mul(SRC.W,SRC.cl.p[0].m));PLI.pb.setFromMatrixPosition(PLI.b);PLI.qb.setFromRotationMatrix(PLI.b);{const z=V3(Math.sin(L.c[2]),0,Math.cos(L.c[2])),y=V3(0,1,0),x=V3().crossVectors(y,z),m=new THREE.Matrix4().makeBasis(x,y,z).multiply(MX(0,0,0,0,0,112*DEG));PLI.pa.set(L.c[0],.0049,L.c[1]);PLI.qa.setFromRotationMatrix(m)}
 clavija(S.f===2&&!S.z?1:0);for(const n of['V1','V2','B1','B2'])cable(n);
 // el de red: la fuente está casi en el canto de la mesa, así que cuelga desde la propia clavija hasta la toma del mueble, que va entre el tirador de un cajón y la rendija (como redC, en emo_fle.js, que aquí puede no estar)
 {const s=SRC.red(),p=s.p,z=TBL.z0,c=(TBL.x0+TBL.x1)/2,q=c+Math.round((p.x-.015-c)/.45)*.45,d=p.x-.015-q,x=q+(d<0?-1:1)*cl(Math.abs(d),.112,.180),e=tomaX(x),f=Math.min(z-.026,p.z-.034),u=(p.x+x)/2,m=.4*u+.6*x,g=(f+RZT-.0200)/2;HR.set('N',s,{p:V3(e,RYT+.0300,RZT-.0200),d:V3(0,1,0)},p.z-z>.030?[[u,.0036,z+.012],[m,-.020,f+.004],[(x+e)/2,-.060,g]]:[[u,p.y*.45,f+.006],[m,-.030,f],[(x+e)/2,-.068,g]],{k2:.02,s:.012,k:.010,toma:e})}
 for(const [o,k] of[[PA,'pa'],[PV,'pv']]){const p=hacia(o.W,0,0,.036);RT[k].position.set(p.x,.0003,p.z);RT[k].rotation.y=o.g.rotation.y}VIS.k='';if(!AN)pinta(true)}
/* ================= vistas y piezas que se manejan ================= */
const VW={S:[-.03,.50],T:[.0,.61],P:[-.03,.40]};
DESK.more=()=>TALL?[PA,PV].map(o=>{const p=hacia(o.W,0,0,.050);return V3(p.x,.001,p.z)}):[]; // de pie, los rótulos de los polímetros también tienen que verse enteros, por encima de los recuadros
function applyState(){AB=false;SRC.V.pon(S.U);SRC.A.pon(S.A);PA.set(S.d1);PV.set(S.d2);PA.enc(S.e1);PV.enc(S.e2);SRC.enc(S.on);BPZ=0;AN=null;HSO.g.visible=S.f===0;TK='';tapa(0,0);clavija(S.f===2&&!S.z?1:0);balanza();VK.W.visible=false;VIS.k='';SC.updateMatrixWorld(true);if(GK.position.x||GK.position.z)pinta(true);TD=S.Th;TER.set(TD);CRO.par=null;CRO.hora=false;CRO.set(S.t);AGI.t=AGI.a=0;GA.position.set(AGX,YL1,AGZ);GA.rotation.set(0,0,0);mide();mcSync();sueltas(false)}
function reinicio(){S=null;S=initState();applyState()}
function sesLoad(s,x,f){if(!(x.R>6&&x.R<7.5&&x.Ta>20&&x.Ta<25&&x.C>7&&x.C<11&&x.G>.01&&x.G<.03&&Math.abs(x.kv-1)<.01&&Math.abs(x.ki-1)<.01))return;LAB={R:+x.R,Ta:+x.Ta,C:+x.C,G:+x.G,kv:+x.kv,ki:+x.ki};const n=nuevo();S=Object.assign(n,{f:Math.round(f('f',0,2,2)),z:Math.round(f('z',0,1,0)),U:f('U',0,12,12),A:f('A',0,2,2),vel:[0,1,10,30].includes(s.vel)?s.vel:1,run:!!s.run,t:f('t',0,5999,0),m:f('m',90,110,100),i:f('i',0,.11,.1),Ti:f('Ti',-12,0,0),Tw:f('Tw',0,99,0),Tc:f('Tc',-5,99,20),Th:f('Th',-10,99,20),g:0,d:0,d1:podP(s.d1)?s.d1:'DCA10',d2:podP(s.d2)?s.d2:'DCV20',on:f('on',0,1,1),e1:f('e1',0,1,1),e2:f('e2',0,1,1),bo:f('bo',0,1,1),bu:Math.round(f('bu',0,2,0)),bt:f('bt',0,300,MVA)});S.i=Math.min(S.i,S.m/1000)}
const cen=(g,y)=>()=>g.position.clone().add(V3(0,y,0));
const vCr=()=>[GR.position.clone().add(V3(0,.015,0)),.28,GR.rotation.y,.95],vBa=()=>[GB.position.clone().add(V3(0,.02,.01)),.42,GB.rotation.y,.85];
const KEYS={cal:{dbl:()=>[GK.position.clone().add(V3(0,.10,0)),.52,-.10,.34]},agi:{tap(){agita()},dbl:false},bal:{dbl:vBa},cub:{tap(){S.f?empuja():echar()},dbl:()=>[GC.position.clone().add(V3(0,.05,0)),.34,.1,.75],des:1},src:{dbl:()=>[SRC.cen(),.42,SRC.g.rotation.y,.24]},red:{tap(){setOn(!S.on)},dbl:()=>[SRC.cen(),.42,SRC.g.rotation.y,.24],des:1},clp:{tap(){S.f===2?enchufa():conectar()},dbl:false},cro:{tap(){if(CRO.hora)return;CRO.pulsa(1);S.run=!S.run;sig()},dbl:vCr,des:1}};
tag(FIE,'cal');tag(TAP,'cal');tag(TAR,'cal');tag(TER.B,'cal');zonaV(GK,'cal',KO2+.001,0,KH2);tag(BLZ,'bal');tag(SRC.B,'src');tag(CVS,'clp');tag(CRO.B,'cro');tag(CRO.L,'cro');tag(SRC.sw.B,'red');SRC.sw.z.userData.k=SRC.zl.userData.k='red';
cronoK(CRO,{run:()=>S.run,marcha(){S.run=!S.run},cero(){S.t=0}},vCr);
/* ================= el esquema del circuito ================= */
// El profesor, 31 dic 2026: «pon ahí el papel en la pared blanca, al lado a la derecha de la fuente y detrás del vaso Dewar, así un poco alto […] para que el alumno sepa realmente lo que está midiendo»; y «poner uno de los multímetros en verde o en azul para distinguirlo del otro, y así en el esquema puedes mostrar el que mide en naranja y el que mide en azul». El amperímetro es el naranja y el voltímetro, el azul, como en Circuitos
// Se dibuja lo que está conectado en la mesa, con los colores de sus cables: el voltímetro va a los bornes de la fuente, y el amperímetro, entre el positivo y la resistencia. En mm, con la y hacia abajo
const pintaEsq=q=>{const x=q.x,{T,R,A,N,P}=HOC,es=LNG.t('es','en')==='es',y0=45,y1=122,xs=31,xv=85,xa=119,ym=84,r=12.5,bx=[148,192],by=[63,112];esqTit(q);
 // palabra y letra de la magnitud, desde a
 const rot=(w,l,a,b,c)=>{x.font='600 8.6px '+FONT;const k=x.measureText(w).width;q.tx(w,a,b,8.6,'left',600,c);q.le([[l]],a+k+2.4,b,11.4,'left',c);return k+2.4+q.an([[l]],11.4)};
 // el vaso, con su hielo, y la resistencia dentro
 x.fillStyle='#d9ebf6';x.beginPath();x.moveTo(bx[0]+.8,by[0]+7);x.lineTo(bx[0]+.8,by[1]-4);x.quadraticCurveTo(bx[0]+.8,by[1],bx[0]+5,by[1]);x.lineTo(bx[1]-5,by[1]);x.quadraticCurveTo(bx[1]-.8,by[1],bx[1]-.8,by[1]-4);x.lineTo(bx[1]-.8,by[0]+7);x.fill();
 for(const [a,b,g] of[[154.6,78,.28],[170,76,-.22],[185.4,79.5,.35],[154.8,91.5,-.30],[185.4,93.5,-.18],[170.4,87.6,.42],[163.6,106,.16],[177.5,106.4,-.28]]){x.save();x.translate(a,b);x.rotate(g);x.fillStyle='#f8fcff';x.strokeStyle='#8db4d0';x.lineWidth=.9;x.beginPath();x.rect(-4.2,-4.2,8.4,8.4);x.fill();x.stroke();x.restore()}
 x.strokeStyle='#76858f';x.lineWidth=1.6;x.beginPath();x.moveTo(bx[0]-1.6,by[0]);x.lineTo(bx[0],by[0]+1.6);x.lineTo(bx[0],by[1]-4);x.quadraticCurveTo(bx[0],by[1]+.8,bx[0]+5,by[1]+.8);x.lineTo(bx[1]-5,by[1]+.8);x.quadraticCurveTo(bx[1],by[1]+.8,bx[1],by[1]-4);x.lineTo(bx[1],by[0]+1.6);x.lineTo(bx[1]+1.6,by[0]);x.stroke();
 // los hilos: del positivo, rojo; lo demás, azul
 q.ln(R,2.4,[xs,ym-1.9],[xs,y0],[xa-r,y0]);q.ln(R,2.4,[xv,y0],[xv,ym-r]);q.ln(A,2.4,[xa+r,y0],[160,y0],[160,98.6]);q.ln(A,2.4,[180,98.6],[180,54],[201,54],[201,y1],[xs,y1],[xs,ym+1.9]);q.ln(A,2.4,[xv,y1],[xv,ym+r]);
 x.fillStyle='#fff';x.fillRect(158,94.2,24,8.8);x.strokeStyle=T;x.lineWidth=1.8;x.strokeRect(158,94.2,24,8.8);
 q.pil(xs,ym);q.med(xv,ym,r,'V',P);q.med(xa,y0,r,'A',N);q.pu(xv,y0);q.pu(xv,y1);
 (es?['fuente']:['power','supply']).forEach((w,i,L)=>q.tx(w,xs+11,ym+3+(i-(L.length-1)/2)*9.4,8.6,'left'));
 rot(es?'tensión':'voltage','V',xv+r+4,ym+3,P);{x.font='600 8.6px '+FONT;const w=es?'corriente':'current',k=x.measureText(w).width+2.4+q.an([['I']],11.4);rot(w,'I',xa-k/2,y0+r+11,N)}
 q.tx(es?'resistencia, dentro del hielo':'resistor, inside the ice',201,y1+13.5,8.6,'right')};
// En Termodinámica cuelga de la pared: [x, y, tamaño], con la altura desde la mesa. En Meteorología detrás está el laboratorio abierto, sin pared donde pegarla: va en la mesa, [x, z, giro, tamaño]. No cuenta para el encuadre
const PARED=typeof muroG==='function',HOJA=PARED?hojaP('hoj',{pinta:pintaEsq}):hojaC('hoj',{pinta:pintaEsq}),LHO=PARED?{S:[.062,.124,1],T:[.167,.081,1.2]}:{S:[.150,.176,.04,.95],T:[-.186,.060,.06,.76]};
if(PARED){KEYS.hoj={dbl:()=>TALL?HOJA.cerca(.36,.28):HOJA.cerca()};tocaM(HOJA.g,'hoj')}else{KEYS.hoj={dbl:()=>cercaH([[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>V3(a*HOJA.w/2,.002,b*HOJA.h/2).applyMatrix4(HOJA.W)),HOJA.g.rotation.y,1.12)};tag(HOJA.B,'hoj')}
// teclas de la balanza: encendido, unidades, piezas y tara
BLT.forEach((q,i)=>{tag(q.B,'blt'+i);KEYS['blt'+i]={tap(){q.g.position.y=-.0010;setTimeout(()=>{q.g.position.y=0;invalidate()},130);if(typeof SON==='object')SON.golpe('boton',{v:.18,r:1.12,pos:GB.position});if(AN&&AN.k==='hielo')return;const W=BAD.W;if(i===0){S.bo=S.bo?0:1;S.bt=0;BPZ=0}else if(S.bo){if(i===1){BPZ=0;S.bu=(S.bu+1)%3}else if(i===2)BPZ=BPZ?0:(W-S.bt)/25>.02?(W-S.bt)/25:0;else S.bt=W}balanza();sig()},dbl:vBa,des:1}});
mandoK('mv',SRC.V,{get:()=>S.U,set:setU,p:.2,r:.5},()=>KEYS.src.dbl());mandoK('ma',SRC.A,{get:()=>S.A,set:setA,p:.05,r:.1},()=>KEYS.src.dbl());polK(PA,id=>setDial(0,id),()=>setEnc(0));polK(PV,id=>setDial(1,id),()=>setEnc(1));
for(const b of[...BLT.map(q=>q.B),...CRO.bt.map(q=>q.B),...[PA,PV].flatMap(o=>Object.values(o.T).map(t=>t.B))])b.mov=false; // ceden un milímetro al pulsarlas: no hace falta rehacer su luz
const HLG={mv:[SRC.V.B]};
/* ================= lo que se lee, de cerca ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d},col=(...L)=>{const g=document.createElement('div');g.className='co';g.append(...L);return g};
const RZ1=rz('El termómetro, ampliado junto al extremo de la columna','r1');
// el recuadro del termómetro solo se vuelve a dibujar si la columna se mueve o cambia algo de la vista
let VEZ=0;const quieto=(el,f)=>{let k='',r=null;return br=>{const q=rectIn(el,br),z=el._rz||{z:1,x:0,y:0},n=[q.x,q.y,q.w,q.h,z.z,z.x,z.y,TD.toFixed(3),TK,BAKE.done,TALL,R3.getPixelRatio(),VEZ].join();if(HQ&&r&&n===k&&INS.L.length===r.i){INS.L.push(r);AFI.pega(r);return}const i=INS.L.length;f(q);r=INS.L[i];if(r)r.i=i;k=n}};
// la lupa abarca TR grados y solo se desplaza cuando el extremo de la columna se acerca a uno de sus bordes
let TCW=9;const dTer=quieto(RZ1,q=>{const TR=q.h<115?16:q.h<170?19:26,m=TER.g.matrixWorld,at=y=>V3(0,y,0).applyMatrix4(m),up=V3(0,1,0).transformDirection(m),dir=V3(0,0,-1).transformDirection(m);TCW=cl(TCW,TD-.34*TR,TD+.34*TR);drawOrtho(q,at(TER.y(TCW)),dir,up,.0014*TR*q.w/q.h,{near:.0050,far:.0042,bg:CLARO,e:['y',at(TER.y(0)),.0014,1.1]})});
//@@FILE met_doble.js
const PIN=mkPin('pinL','','El termómetro, el cronómetro y la balanza, de cerca',{cls:'lect fix',draw(br){dTer(br)}});
{const c=CHR.dom();PIN.el.append(fig('<span class="ro">Termómetro (°C)</span><span class="rc">T (°C)</span>',RZ1),col(fig('Cronómetro',c),fig('Balanza',BAD.dom())));RECU.on=true;RECU.disp(c,CRO.pl)} // de cerca, cuando ya se lee en el aparato, su recuadro se retira
/* ================= interior, corriente y calor (vista añadida) ================= */
// El fieltro y la espuma se vuelven casi transparentes; por los cables, la corriente; de la resistencia sale el calor, que se apaga al llegar al hielo
const CAL_=(()=>{const n=90,g=new THREE.BufferGeometry(),P=new Float32Array(3*n),A=new Float32Array(n),Z=new Float32Array(n),L=[];for(let i=0;i<n;i++)L.push({u:rnd(),v:.7+.6*rnd(),a:6.2832*rnd(),b:rnd(),c:rnd()});g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('aA',new THREE.BufferAttribute(A,1));g.setAttribute('aZ',new THREE.BufferAttribute(Z,1));
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,toneMapped:false,uniforms:{uH:{value:900},uA:{value:0}},vertexShader:'attribute float aA,aZ;uniform float uH;varying float vA,vZ;void main(){vA=aA;vZ=aZ;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=max(2.,uH*(.0015+.0013*aZ)/-p.z);}',fragmentShader:'uniform float uA;varying float vA,vZ;void main(){float r=length(gl_PointCoord-.5)*2.,a=smoothstep(1.,.15,r)*vA*uA;if(a<.01)discard;gl_FragColor=vec4(mix(vec3(1.,.30,.10),vec3(1.,.62,.22),vZ),a);}'}),
 q=new THREE.Points(g,m);q.frustumCulled=false;q.renderOrder=16;q.visible=false;q.userData.noFit=q.userData.noFis=true;q.raycast=()=>{};SC.add(q);return {q,m,g,P,A,Z,L}})();
function calorStep(dt){const on=AUGON&&!WIN&&!!S,k=S.vel===0?0:Math.min(2.2,Math.sqrt(S.vel)),U=CAL_.m.uniforms;CO1.anda(on&&S.vel>0||on,k?dt*Math.min(1.6,k):0);const mv=CO2.anda(on,k?dt*Math.min(1.6,k):0);U.uA.value=cl(U.uA.value+(on&&D.I>.02&&S.f===2?dt*3:-dt*4),0,.95);CAL_.q.visible=U.uA.value>0;if(!CAL_.q.visible)return on&&mv&&k>0;U.uH.value=box.clientHeight*R3.getPixelRatio()/(2*Math.tan(CAM.fov*Math.PI/360));
 const c=GK.position,w=Math.min(1,D.I*D.V/21),hw=Math.max(.012,YA.h);CAL_.L.forEach((e,i)=>{e.u=(e.u+dt*k*e.v*(.10+.22*w))%1;// sale del hilo, a lo largo de la espiral, y sube con el agua, que lo reparte
  const u=e.u,q=(e.b-.5)*.0165,g=.0043+.0020*u,h=Math.max(hw,.030*YA.q),y=Math.min(YHI+g*Math.sin(e.a)+u*(.006+.022*e.c),KF+h-.0012),f=u*u*.017*(.3+e.c),x=q*Math.cos(BKA)+f*Math.cos(e.a*3.7+1);CAL_.P[3*i]=c.x+BKX+x+.0012*Math.sin(9*u+e.a);CAL_.P[3*i+1]=y;CAL_.P[3*i+2]=c.z+BKZ-q*Math.sin(BKA)+g*Math.cos(e.a)*.6+f*Math.sin(e.a*3.7+1)+.006*u;CAL_.A[i]=Math.sin(Math.PI*Math.min(1,u*1.02))*(.25+.55*w);CAL_.Z[i]=1-u});for(const n of['position','aA','aZ'])CAL_.g.attributes[n].needsUpdate=true;return k>0||U.uA.value<.95}
// lo que se vuelve transparente deja de dar sombra, para que dentro haya luz
const SOM_=[FIE,TAP];
function sombras(on){let c=false;for(const b of SOM_){const I0=b.I0||(b.I0=b.L.I),I=on?(b.I1||(b.I1=new Uint32Array(0))):I0;if(b.L.I===I)continue;b.L.I=I;b.D=null;c=true}if(c)BAKE.re=BAKE.want=BAKE.sucio=true}
function augSync(on){sombras(on);for(const [m,q] of[[CS.fie,.10],[CS.esp,.34],[CS.cor,.12]]){m.transparent=on;m.opacity=on?q:1;m.depthWrite=!on;m.needsUpdate=true}VIS.k='';if(S&&!AN&&S.f>0)pinta(true);sig()}
/* ================= panel ================= */
const IGO=['<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M2.500 1.500 H8.500 L7.700 7 H3.300 Z M9.500 7.500 L10.500 9.500 A1.200 1.200 0 1 1 8.500 9.500 Z" fill="currentColor"/></svg>','<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M7.300 .800 L2.600 7.200 H6 L5.200 12.200 L10.400 5.400 H6.800 Z" fill="currentColor"/></svg>','<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M10.900 6.500 A4.400 4.400 0 1 1 9.300 3.100 M9.600 .900 V3.500 H7" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"/></svg>'];
mcSl(()=>({l:()=>'Tensión',n:'Tensión de la fuente',a:0,b:12,s:.05,f:.1,g:()=>S.U,w:setU,hl:'mv'}));
mcTabs([[0,'Pausa'],[1,'×1'],[10,'×10'],[30,'×30']],()=>S.vel,setVel,'Paso del tiempo').classList.add('vel');
const IPO='<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M6.500 1.200 V6 M3.700 2.900 A4.600 4.600 0 1 0 9.300 2.900" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/></svg>';
mcActs([{go:true,h:()=>IGO[S.f]+'<span>'+['Echar el hielo','Conectar','Nuevo hielo'][S.f]+'</span>',on:()=>[echar,conectar,empezar][S.f](),off:()=>!!AN},{h:()=>'<span>Agitar</span>',on:agita,off:()=>!!AN||S.f===0}]);
mcActs([{h:()=>IPO+'<span>Fuente</span>',on:()=>setOn(!S.on),act:()=>!!S.on},...[['V',PV],['I',PA]].map(([t,o])=>({h:()=>{const p=o.p();return '<span><i>'+t+'</i>&ensp;<small>'+p.sy+' '+p.lab+'</small></span>'},on(){if(WIN)WIN.hide();zoomTo(o.k,...o.vista())}}))]).classList.add('apa');
S=initState();
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,HOJA,LHO,reini:reinicio,layout,D,LAY,VIA,LABF:()=>LAB,fisica,echar,conectar,empezar,agita,setU,setA,setVel,AGI,AN:()=>AN,HIE,GK,GL,GC,GB,GR,GP,GA,SRC,PA,PV,TER,HM,HZ,CVS,CVE,CLT,YA,paso,pinta,tapa,clavija,mide,TAP,TAR,FIE,VF,CUB,HSO,BLZ,balanza,setOn,setEnc,setDial,CRO,HLO,cable,BAD,avanza(t,ag){for(let i=0;i<t/HF;i++){if(ag)S.g=1;fisica(HF)}S.t+=t}};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({cub:1,cro:1});
