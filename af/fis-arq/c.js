/* ================= estado y física ================= */
// El dinamómetro marca F = P − ρ·g·V: P, el peso de lo que cuelga; V, el volumen que está dentro del agua
const GR=9.81,RA=HP.rhoA,SPX=DT.s/2,LAB={c:COD.c||''},SESV=1,rad=i=>HP.D[i]/2,vol=i=>4/3*Math.PI*rad(i)**3,pes=i=>HP.rhoE[i]*vol(i)*GR,masa=n=>{let m=HP.mp;for(let i=0;i<n;i++)m+=HP.w[i];return m},hPila=n=>POR.h+n*HPE,casq=(z,y,r)=>{const d=cl(y-z+r,0,2*r);return Math.PI*d*d*(3*r-d)/3};
// p: parte (0, esferas; 1, cilindros); e: esfera; n: pesas; u: 1, dentro del agua
const initState=()=>({p:0,e:0,n:2,u:0});let S=initState();
// k: lo que cuelga (0…3, una esfera; 4, el portapesas); p: qué recipiente está debajo; h: altura del brazo; x: alargamiento; z: altura del centro de la esfera o de la base del portapesas; y0, y1: agua del vaso y de la probeta; tr: cambio en marcha (0…1), de ok a tk; a[i]: por dónde va la pesa i (0, en el paño; 1, en el portapesas); de: la esfera, descolgada para medirla (0, en el gancho; 1, en el paño); m: a qué altura ha dejado el brazo quien lo arrastra (nulo: nadie lo ha movido)
const D={k:0,p:0,h:0,x:0,v:0,z:0,y0:VA0,y1:PR.y(V70),V:0,F:0,E:0,tr:0,T:1,ok:0,tk:0,op:0,tp:0,a:[0,0,0,0,0],rip:0,t:0,de:0,m:null};
const enP2=()=>D.a.reduce((s,v)=>s+(v>=1?1:0),0),MC5=masa(NP)*GR*SPX;
// alturas del brazo: fuera del agua, la misma para todo lo que se cuelga en esa parte; dentro, la que deja la pieza cubierta
const HF=[VH+.010+.0268+LH+DT.g+1.04*SPX,PR.h+.008+POR.L+DT.g+MC5],hDen=()=>{if(D.k<4){const i=D.k,r=rad(i),V=vol(i),y=VA0+V/VAC;return y-.0105-r+r+LH+DT.g+(pes(i)-RA*GR*V)*SPX}const n=enP2(),m=masa(n),V=m/HP.rhoS;return PR.y(V70+V*1e6)-.012-hPila(n)+POR.L+DT.g+(m*GR-RA*GR*V)*SPX}; // las pesas, 12 mm por debajo del agua: más cerca, su canto de arriba se confunde con el menisco al leer el volumen
// lo más que baja el brazo a mano: la esfera, sin tocar el fondo; las pesas, algo más de dos centímetros por debajo de donde se quedan al sumergirlas
const FON_=.0022+.0025,hMin=()=>{if(D.k<4){const i=D.k,r=rad(i);return FON_+2*r+LH+DT.g+(pes(i)-RA*GR*vol(i))*SPX}return hDen()-.024};
// volumen sumergido y nivel del agua: esfera con el centro en z, o pila de pesas con la base en z
function moja(z){if(D.k<4){const r=rad(D.k);let y=VA0,v=0;for(let i=0;i<6;i++){v=casq(z,y,r);y=VA0+v/VAC}return [y,v]}
 const n=enP2(),h=hPila(n),V=masa(n)/HP.rhoS;let y=PR.y(V70),v=0;for(let i=0;i<14;i++){v=V*cl((y-z)/h,0,1);y=PR.y(V70+v*1e6)}return [y,v]}
const quieto=()=>!D.tr&&!D.de&&D.k===(S.p?4:S.e)&&D.p===S.p,pesOk=()=>D.a.every((v,i)=>v===(i<S.n?1:0));
function paso(dt){if(dt<=0)return true;let mv=false;const ks=S.p?4:S.e;
 // para medir una esfera se descuelga y se deja en el paño, con las demás; si entonces se elige otra, no hay nada que colgar hasta el final
 {const o=CM.on?1:0;if(D.de!==o&&!D.tr&&D.k<4&&(D.de>0||D.h>HF[0]-.0015)){if(!D.de)D.xs=D.x;D.de=o?Math.min(1,D.de+dt/.80):CM.s<.35?D.de:Math.max(0,D.de-dt/.80);if(!D.de)D.x=D.v=0;mv=true}if(D.de===1&&D.k!==S.e){D.k=S.e;mv=true}}
 // cambio de esfera o de parte: primero sube el brazo; después, las piezas van y vienen
 if(!quieto()&&!D.tr&&!D.de&&!CM.on&&D.h>HF[D.p]-.0015&&D.a.every(v=>v===0||v===1)){D.tr=1e-6;D.ok=D.k;D.tk=ks;D.op=D.p;D.tp=S.p;D.T=D.op===D.tp?1.05:TALL?3.2:2.3;D.xs=D.x}
 if(D.tr){D.tr+=dt/D.T;mv=true;const f=D.op===D.tp?.12:.05;D.x=D.xs*Math.max(0,1-D.tr/f)**2;D.v=0;if(D.tr>=1){D.tr=0;D.k=D.tk;D.p=D.tp;D.x=0;D.v=0;mcSync()}}
 // las pesas, de una en una, con el brazo arriba
 if(quieto()&&D.k===4&&!pesOk()&&D.h>HF[1]-.0015)for(let i=0;i<NP;i++){const on=i<S.n,v=D.a[i];if(on&&v<1&&(i===0||D.a[i-1]>=(v>0?0:.45))){const w=Math.min(1,v+dt/.80);D.a[i]=i>0&&w>=1&&D.a[i-1]<1?.9999:w;mv=true}else if(!on&&v>0&&(i===NP-1||D.a[i+1]<=(v<1?1:.55))){D.a[i]=Math.max(0,v-dt/.80);mv=true}}
 const mano=D.m!==null&&!D.tr&&quieto(),go=D.tr?HF[D.tp]:mano?D.m:quieto()&&S.u&&(D.k<4||pesOk())?hDen():HF[D.p],vm=dt*(D.tr?.30:mano?1.2:.12),dh=cl(mano&&Math.abs(go-D.h)>2e-5?(go-D.h)*(1-Math.exp(-24*dt)):go-D.h,-vm,vm),z0=D.z;if(Math.abs(dh)>1e-9)mv=true;
 if(D.de>0){D.x=D.xs*Math.max(0,1-D.de/.12)**2;D.v=0}
 if(D.tr||D.de>0){D.h+=dh;D.F=D.x/SPX;D.E=D.V=0;D.y0=VA0;D.y1=PR.y(V70);D.z=9}
 else{const n=Math.max(1,Math.ceil(dt/.0025)),h=dt/n,L=D.k<4?LH+rad(D.k):POR.L,m=D.k<4?pes(D.k)/GR:masa(enP2()),Vt=D.k<4?vol(D.k):m/HP.rhoS,K=1/SPX;for(let i=0;i<n;i++){D.h+=dh/n;const z=D.h-DT.g-D.x-L,[y,v]=moja(z),E=RA*GR*v,me=m+.5*RA*v,c=2*Math.sqrt(K*me)*(.10+.34*v/Vt);D.v+=(m*GR-E-K*D.x-c*D.v)/me*h;D.x+=D.v*h;if(D.x<0){D.x=0;D.v=0}if(D.k<4)D.y0=y;else D.y1=y;D.V=v;D.E=E}
  D.z=D.h-DT.g-D.x-L;D.F=D.x/SPX;const a=D.k<4?rad(D.k):0,b=D.k<4?a:hPila(enP2()),y=D.k<4?D.y0:D.y1,moj=D.z-a<y&&D.z+b>y-.004;D.rip+=((moj?Math.min(1,Math.abs(D.z-z0)/Math.max(dt,.004)/.05):0)-D.rip)*Math.min(1,dt*(moj?8:2.2))}
 if(CM.paso(dt))mv=true;
 D.t+=dt;if(Math.abs(D.v)>2e-5||D.rip>.015)mv=true;wSync();return mv}
/* ================= todo en su sitio ================= */
const arco=(a,b,t,al)=>{const s=ease(t);return a.clone().lerp(b,s).add(V3(0,al*Math.sin(Math.PI*s),0))},Q0=new THREE.Quaternion(),EJY=V3(0,1,0),sst2=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)};
// el vaso y la probeta se cambian el sitio resbalando por la mesa, cada uno por un lado; f: 0, bajo el dinamómetro; 1, detrás
const via=(f,k)=>{const s=ease(f),w=Math.sin(Math.PI*s)*k/Math.hypot(ESP.x,ESP.z);return V3(ESP.x*s-ESP.z*w,0,ESP.z*s+ESP.x*w)};
function ponV(p){VA.g.position.copy(via(p,.056));PR.g.position.copy(via(1-p,-.046))}
function wSync(){const h=D.h,s=D.tr,G0=V3(0,h-DT.g-D.x,0),cp=D.op!==D.tp;ARM.position.y=h;DIN.g.position.set(0,h,0);DIN.set(D.x);
 const u1=s?cl(s/(cp?.40:.72),0,1):0,u3=s?cl(cp?(s-.60)/.40:(s-.28)/.72,0,1):0,uv=s&&cp?cl((s-.30)/.36,0,1):0;ponV(cp&&s?(D.op?1-uv:uv):D.p);
 let nh=0;for(let i=0;i<NE;i++){const g=ESF[i].g;const r=rad(i),C=G0.clone();C.y-=LH+r;let t=null;if(!s){if(i===D.k)t=D.de}else if(i===D.ok&&D.ok!==D.tk)t=u1;else if(i===D.tk&&D.ok!==D.tk)t=1-u3;
  enG(ESL[i],t!==null&&t<1);if(t===null||t>=1){g.position.copy(SIT[i].c).y=PAN.y+r;g.quaternion.copy(SIT[i].q);SUE[i].g.visible=true;continue}
  g.position.copy(t>0?arco(C,SIT[i].c,t,.055):C);g.quaternion.copy(Q0).slerp(SIT[i].q,sst2(.80,1,t));const k=sst2(.84,.985,t);SUE[i].g.visible=k>.97;if(nh<2){const H=HILA[nh++].g;H.visible=k<=.97;H.position.copy(g.position).add(V3(0,r+LH*(1-.86*k),0));H.scale.set(1+3*k,1-.86*k,1+3*k)}}
 for(;nh<2;nh++)HILA[nh].g.visible=false;
 // portapesas y pesas
 {const C=G0.clone();C.y-=POR.L;let t=1;if(!s){if(D.k===4)t=0}else if(cp)t=D.ok===4?u1:1-u3;POS.position.copy(t<=0?C:t>=1?SPO:arco(C,SPO,t,.030));enG(POL,t<1)}
 for(let i=0;i<NP;i++){const g=PEW[i].g,v=D.a[i],c=POS.position.clone();enG([PEW[i].B],v>0&&BAKE.grupo.has(POL[0]));c.y+=POR.h+i*(HPE+.00002);if(v>=1){g.position.copy(c);g.rotation.y=GIR[i]}else if(v<=0){g.position.copy(SPE[i].p);g.rotation.y=SPE[i].a}else{const e=V3(Math.cos(GIR[i]),0,-Math.sin(GIR[i])),up=.0065,c1=c.clone().addScaledVector(e,-.036);c1.y+=up;if(v<.60){const w=v/.60;g.position.copy(arco(SPE[i].p,c1,w,.045));g.rotation.y=SPE[i].a+(GIR[i]-SPE[i].a)*ease(w)}else{g.rotation.y=GIR[i];const w=(v-.60)/.40,a=ease(cl(w/.68,0,1)),b=cl((w-.68)/.32,0,1);g.position.copy(c1).addScaledVector(e,.036*a);g.position.y=c1.y-up*b*b}}}
 // agua: nivel, lo que hay dentro y rizado
 VA.W.u.uHl.value=D.y0;VA.W.visible=true;CAU.upd(D.y0);PR.W.u.uHl.value=D.y1;PR.W.visible=true;CAP.upd(D.y1);
 if(!s&&!D.de&&D.k<4)VA.W.u.uOb.value.set(0,D.z,0,rad(D.k));else VA.W.u.uOb.value.set(0,9,0,.001);
 if(!s&&D.k===4){const l=hPila(enP2());uOh.value.set(D.z,D.z+l,.0013,D.z+POR.L-.028);uOb.value.set(0,D.z+l/2,0,Math.max(PES.R,l*.52))}else{uOh.value.set(9,9,.0013,9);uOb.value.set(0,9,0,.001)}
 const w=D.t%1000;(D.k<4?VA:PR).W.u.uRp.value.set((D.k<4?.0009:.0006)*D.rip,w*30,0,0);if(AUGON)augStep()}
const sig=()=>{mcSync();invalidate()};
// quien arrastra el brazo, el dinamómetro o lo que cuelga lleva el brazo a la altura que quiera; al soltarlo, ahí se queda
const dentro=()=>D.k<4?D.z-rad(D.k)<D.y0:D.z<D.y1;
function lleva(h){if(D.tr||!quieto()||D.k===4&&!pesOk()||CM.on)return null;const n=V3(Math.sin(az),0,Math.cos(az)),p=planePt(n,h.point);if(!p)return null;const y0=p.y,h0=D.h;let mv=false;return {move(){const q=planePt(n,h.point);if(!q)return;mv=true;D.m=cl(h0+q.y-y0,hMin(),HF[D.p]);invalidate()},end(){if(!mv)return;S.u=dentro()?1:0;USO.ev('brazo');sig()}}}
function sumerge(){D.m=null;S.u=S.u?0:1;if(S.u)USO.ev('sumergir');sig()}
function esfera(i){if(i===S.e)return;S.e=i;S.u=0;D.m=null;CM.ir();sig()}
function setN(v){v=Math.round(cl(v,0,NP));if(v===S.n)return;S.n=v;S.u=0;D.m=null;sig()}
function setP(i){if(i===S.p)return;if(CM.on)CM.hide(false);S.p=i;S.u=0;D.m=null;USO.ev('parte-'+(i+1));sig();encuadra()}
// lleva todo a su sitio de una vez
function applyState(){D.tr=0;D.de=0;CM.fuera();D.m=null;D.p=S.p;D.k=S.p?4:S.e;D.a=D.a.map((_,i)=>i<S.n?1:0);D.v=0;D.rip=0;D.y0=VA0;D.y1=PR.y(V70);D.h=S.u?hDen():HF[D.p];const L=D.k<4?LH+rad(D.k):POR.L,P=D.k<4?pes(D.k):masa(S.n)*GR;D.x=P*SPX;for(let i=0;i<300;i++){const [y,v]=moja(D.h-DT.g-D.x-L);D.x+=((P-RA*GR*v)*SPX-D.x)*.2;if(D.k<4)D.y0=y;else D.y1=y;D.V=v;D.E=RA*GR*v}D.z=D.h-DT.g-D.x-L;D.F=D.x/SPX;for(let i=0;i<NE;i++)ESF[i].g.scale.setScalar(rad(i)/R0);wSync();invalidate()}
function reinicio(){const p=S.p;S=initState();applyState();mcSync();if(p!==S.p)encuadra()}
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;S={p:Math.round(f('p',0,1,0)),e:Math.round(f('e',0,3,0)),n:Math.round(f('n',0,NP,2)),u:Math.round(f('u',0,1,0))}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.17,.22],T:[-.22,.24],P:[-.15,.18]};
// en el móvil en vertical, el paño va delante y los recuadros, en la pared, a la derecha del dinamómetro: así el montaje llena la altura
function layout(){const t=TALL;ESP.set(t?.560:.140,0,t?-.100:-.150);tiende(t?.066:.264,t?.168:.036,t?-.05:-.035);CAL_T.rotation.set(-Math.PI/2,0,0);CAL_T.rotation.z=t?1.42:-.10;CAL_T.position.set(t?-.112:.232,.0004,t?.262:-.108);if(typeof PIN!=='undefined')PIN.zone=t?false:undefined;box.classList.toggle('alto',t);
 D.lay=1;CM.sync();if(D.h)wSync()}
// la probeta con su portapesas pide mucha más altura que el vaso: en la primera parte la vista está más cerca. Al cambiar de parte se acerca o se aleja despacio, si nadie la ha movido
const encuadra=()=>{if(touched||!DESK.ready)return;DESK.pts=null;DESK.res=null;const v=fitV0();flyTo(v.tg,v.dist,v.az,v.el);touched=false};
// a través del vidrio también se coge lo que cuelga
// se coge de cualquier sitio de lo que cuelga, o de su alrededor (gesto.js), también a través del vidrio. Solo con un gesto de arriba abajo: de lado, gira la vista
const LLE=porGesto({v:lleva}),dentroV=k=>(h,e)=>D.k===4===k&&!D.tr&&ray.ray.distanceToPoint(V3(0,D.k<4?D.z:D.z+hPila(enP2())/2,0))<DED?LLE(h,e):null;
zonaG(ARM,'arm',()=>D.tr||D.de>0?null:[D.z-D.h-(D.k<4?rad(D.k)+.006:.004),.022]);
const KEYS={arm:{grab:LLE,mar:1,dbl:()=>[V3(-.03,D.h,0),.34,-.2,.2]},din:{grab:LLE,mar:1,dbl:()=>[V3(0,D.h-DT.z-D.x*.6,0),.30,-.05,.06]},vas:{grab:dentroV(false),dbl:()=>[VA.g.position.clone().add(V3(0,.070,0)),.36,-.10,.22]},pro:{grab:dentroV(true),dbl:()=>[PR.g.position.clone().add(V3(0,.135,0)),.44,-.10,.14]},por:{grab:(h,e)=>D.k===4?LLE(h,e):null,mar:()=>D.k===4,dbl:()=>[POS.position.clone().add(V3(0,.045,0)),.30,-.10,.16]}};
tag(HOJ.B,'hoj');
// la hoja, a la derecha, detrás del paño; en el móvil de pie ahí la taparían los recuadros, y va delante, a la izquierda, más pequeña
cabeH(HOJ,t=>t?[[-.212,.124,-.04,.62]]:[1.2,1.05,.9].flatMap(k=>Array.from({length:10},(_,i)=>[.57-i*.015,-.34,-.42,k])));
KEYS.hoj={dbl:()=>HOJ.vista()};
for(let i=0;i<NE;i++){tag(ESF[i].B,'e'+i);tag(SUE[i],'e'+i);KEYS['e'+i]={grab:(h,e)=>i===D.k?LLE(h,e):null,mar:()=>i===D.k,des:1,tap(){if(!S.p)esfera(i)},dbl:()=>[ESF[i].g.position.clone(),.24,-.12,.42]}}
for(let i=0;i<NP;i++){tag(PEW[i].B,'w'+i);KEYS['w'+i]={grab:(h,e)=>D.k===4&&D.a[i]>=1?LLE(h,e):null,mar:()=>D.k===4&&D.a[i]>=1,des:1,tap(){if(S.p)setN(i<S.n?S.n-1:S.n+1)},dbl:()=>[PEW[i].g.position.clone(),.24,-.12,.42]}}
tag(AR,'arm');tag(DIN.B,'din');tag(DIN.S,'din');tag(PB,'por');for(const h of HILA)tag(h.B,'arm');
// el vidrio no se señala: unos cilindros invisibles hacen de vaso, de probeta y de tubo del dinamómetro
for(const [par,r,h,y,k] of[[VA.g,VRI,VH,0,'vas'],[PR.g,PR.ro,PR.h,0,'pro'],[DIN.g,DT.R+.001,DT.L,-DT.T0-DT.L,'din']]){const q=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,18,1).translate(0,y+h/2,0),new THREE.MeshBasicMaterial({visible:false}));q.userData={k,pick:true,noFit:true,noFis:true};par.add(q)}
const HLG={};for(let i=0;i<NE;i++)HLG['e'+i]=[ESF[i].B];HLG.por=[PB];
// el encuadre de cada parte: el pie, lo que hay en la mesa y hasta donde sube el brazo en ella. La varilla sigue más arriba
SOP.g.userData.noFit=ARM.userData.noFit=true;for(const o of[DIN.g,VA.g,PR.g,POS,...ESF.map(e=>e.g),...HILA.map(h=>h.g),...PEW.map(p=>p.g)])o.userData.noFit=true;
const PIE=(()=>{const o=[],v=V3();SOP.g.updateMatrixWorld(true);SOP.g.traverse(q=>{const p=q.isMesh&&q.geometry.attributes.position;if(p)for(let i=0;i<p.count;i+=7){v.fromBufferAttribute(p,i).applyMatrix4(q.matrixWorld);if(v.y<.06)o.push(v.clone())}});return o})();
DESK.more=()=>{const o=PIE.slice(),c=(x,z,r,h)=>{for(const a of[0,1,2,3])for(const y of[0,h])o.push(V3(x+r*Math.cos(a*1.571),y,z+r*Math.sin(a*1.571)))},p=S.p;if(TALL){c(0,0,p?.018:.047,p?PR.h:VH);for(const x of[-1,1])for(const z of[-1,1])o.push(V3(-.212+x*.067,0,.124+z*.094))}else{c(p?ESP.x:0,p?ESP.z:0,.047,VH);c(p?0:ESP.x,p?0:ESP.z,.018,PR.h)}o.push(V3(RX,HF[p]+.030,RZ),V3(-.17,HF[p]+.02,RZ-.03),V3(.012,HF[p]+.012,0));for(const x of[-1,1])for(const z of[-1,1])o.push(GPA.localToWorld(V3(x*PW/2,0,z*PD/2)));if(p)o.push(V3(RX,YRT,RZ));return o};


/* ================= la escala del dinamómetro y el recipiente, de cerca ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),fig=(t,el,c)=>{const g=document.createElement('figure');g.className=c||'';g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('La escala del dinamómetro, junto al indicador rojo','r1'),RZ2=rz('La esfera y el vaso, de cerca','r2'),RZ3=rz('La probeta de cerca, a la altura del agua: la escala, el nivel y las pesas sumergidas','r2');
// El vaso se ve como en el montaje, un poco desde arriba. La probeta, a la altura de los ojos y desde lejos, para que la escala se lea sin error; detrás, el verde oscuro de una pizarra, contra el que se leen bien las rayas blancas (VERP; y VERL, la luz que da ese color a través del agua). V: mL que quedan en medio; H: alto de lo que se ve (m)
const VPR={V:78,H:.088,d:.75},VERP=new THREE.Color('#424c47'),VERL=new THREE.Vector4(.0848,.1002,.0923,1),sinAG=f=>br=>{AG.visible=false;f(br);AG.visible=AUGON},PIN=mkPin('pinL','','El dinamómetro y el recipiente, de cerca',{cls:'lect fix',draw:sinAG(br=>{drawOrtho(rectIn(RZ1,br),V3(0,D.h-DT.z-D.x,0),FZ,UPY,.0225,{near:.03,far:.03,bg:CLARO,e:['y',D.h-DT.z]});
 if(F3.offsetParent){const c=PR.g.position,y=PR.y(VPR.V),p=AGF.uAp.value;drawPers(rectIn(RZ3,br),V3(c.x-.02,y,c.z+VPR.d),V3(c.x,y,c.z),2*Math.atan(VPR.H/2/VPR.d)/DEG,{antes(){FON.visible=false;SC.background=VERP;p.copy(VERL)},luego(){FON.visible=true;p.w=0}})}
 else{const c=VA.g.position,q=rectIn(RZ2,br);/* si el recuadro es mucho más alto que ancho, se abre el campo lo justo para que el vaso quepa entero */drawPers(q,V3(c.x-.055,.150,c.z+.430),V3(c.x-.001,.0635,c.z),2*Math.atan(Math.tan(9.8*DEG)*Math.max(1,.82*q.h/q.w))/DEG,{antes(){SOP.g.visible=false},luego(){SOP.g.visible=true}})}})});
const F2=fig('La esfera',RZ2,'f2'),F3=fig('Probeta (mL)',RZ3,'f3');PIN.el.append(fig('Dinamómetro (N)',RZ1),F2,F3);MC.push(()=>{const p=S.p;if(PIN._p===p)return;PIN._p=p;F2.style.display=p?'none':'';F3.style.display=p?'':'none';invalidate()});

/* ================= medir el diámetro de la esfera, con el calibre ================= */
// La esfera que cuelga se deja en el paño, con las demás, y el calibre la abraza allí, de pie, con las patas hacia abajo y la cara rotulada hacia delante. Si se elige otra, va a esa
const CM=calFis({lo:()=>HP.D[S.e]*1000,ab:10,sal:V3(0,.058,0),puede:()=>!S.p,toca:()=>SON.golpe('pesa',{v:.013,r:1.9,pos:CM.g.position}),listo:()=>D.de===1&&D.k===S.e,
 m(){const c=SIT[S.e].c;return mul(MX(c.x,PAN.y+.0406,c.z,0,GPA.rotation.y),MX(-rad(S.e),0,-.0015))},
 v(){const K=2*Math.tan(CAM.fov*Math.PI/360)*CAM.aspect,c=SIT[S.e].c;return CAM.aspect>1?[V3(c.x+.006,PAN.y+.028,c.z),Math.max(.225,.185/K),-.12,.20]:[V3(c.x+.014,PAN.y+.030,c.z),.125/K,-.12,.20]},
 open(){S.u=0;D.m=null;USO.ev('calibre');sig()},close(){sig()}});
Object.assign(KEYS,CM.keys);

/* ================= las fuerzas (vista añadida: en el laboratorio no se ven) ================= */
// Negra, el peso; azul, el empuje; naranja, la fuerza que hace el dinamómetro, que es la que marca. La escala es la misma para las tres
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;SC.add(AG);
const A_W=flecha(AG,'peso'),A_E=flecha(AG,'empuje'),A_T=flecha(AG,'hilo');
// se dibujan al final, después del agua y del vidrio: si no, el agua, que hace de lente, las enseña ensanchadas y deformadas
for(const a of[A_W,A_E,A_T])for(const q of a.children)q.layers.set(6);
function augStep(){if(D.tr||D.de>0){A_W.visible=A_E.visible=A_T.visible=false;return}const k=.095,q=V3(Math.cos(az),0,-Math.sin(az)),c=V3(0,D.k<4?D.z:D.z+hPila(enP2())/2,0),P=D.k<4?pes(D.k):masa(enP2())*GR,rE=.0015*(1+.8*Math.max(0,1-D.E*k/.03)); // el empuje de una esfera es pequeño al lado de su peso: a la misma escala, su flecha es muy corta y va algo más gruesa
 A_W.pon(c.clone(),V3(0,-P*k,0),.0015);A_E.pon(c.clone().addScaledVector(q,-.0080),V3(0,D.E*k,0),rE,.01425/rE);A_T.pon(c.clone().addScaledVector(q,.0080),V3(0,D.F*k,0),.0015)}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
const IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',fl=(d)=>'<svg width="13" height="14" viewBox="0 0 13 14" aria-hidden="true"><path d="'+(d?'M6.500 1.200 V9 M3.200 5.900 L6.500 9.300 L9.800 5.900':'M6.500 9.300 V1.500 M3.200 4.700 L6.500 1.300 L9.800 4.700')+'" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/><path d="M.8 12.600 q1.400 -1.500 2.850 0 t2.850 0 t2.850 0 t2.850 0" fill="none" stroke="currentColor" stroke-width="1.300" stroke-linecap="round"/></svg>',fm=v=>(v*1000).toFixed(1).replace('.',',');
const FES=mcTabs(ESN.map((n,i)=>[i,n]),()=>S.e,i=>{if(!CM.on&&i!==S.e)HL.show('e'+i);esfera(i)},'Esfera');FES.classList.add('s4');
const FNP=mcSl(()=>({l:()=>'Pesas de 20 g',n:'Pesas de 20 g',a:0,b:NP,s:1,f:1,g:()=>S.n,w:setN})).parentNode;
const FAC=mcActs([{go:true,h:()=>S.u?fl(0)+'<span>Sacar del agua</span>':fl(1)+'<span>Sumergir</span>',on:sumerge,off:()=>CM.on},{h:()=>CM.on?IB+'<span>Ver el montaje</span>':'<span>Medir <i>D</i></span>',on:()=>CM.on?CM.hide():CM.show()}]);
// la masa, al lado del botón: así el panel mide lo mismo en las dos partes
const FMA=document.createElement('div');FMA.className='mdat';FMA.innerHTML='<span>Masa del cilindro (dato)</span><b></b>';FAC.appendChild(FMA);{const b=FMA.querySelector('b');MC.push(()=>{const t=fm(masa(S.n))+' ± 0,1 g';if(b._t!==t)b.textContent=b._t=t})}
MC.push(()=>{const p=S.p;if(FAC._p===p)return;FAC._p=p;FES.style.display=p?'none':'';FNP.style.display=FMA.style.display=p?'':'none';FAC.children[1].style.display=p?'none':'';deskLayout()});
partes([['1','esferas'],['2','cilindros']],()=>S.p,setP);
limpio();
RECU.on=true; // de cerca, cuando ya se lee en el aparato, su recuadro se retira
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,HOJ,HP,D,CM,rad,vol,pes,masa,moja,hDen,HF,esfera,setN,setP,sumerge,wSync,applyState,hMin,VPR,DIN,VA,PR,ESF,PEW,POS,HILA,SUE,SIT,SPE,SPO,ESP,quieto,pesOk,hPila,GR,RA,SPX,CAL_T};
LNG.mas({'Parte':'Part',': esferas':': spheres',': cilindros':': cylinders','Esfera':'Sphere','Montaje en 3D: un dinamómetro de 2 newton cuelga del brazo de un soporte con base azul de tres pies. En la primera parte sostiene una esfera de metal, colgada de un cordón, encima de un vaso con agua; en la segunda, un portapesas con pesas, encima de una probeta con agua. Al lado, sobre un paño blanco, las otras esferas y el calibre':'3D setup: a 2-newton dynamometer hangs from the arm of a stand with a blue three-legged base. In the first part it holds a metal sphere, hung from a cord, above a beaker of water; in the second, a weight hanger with weights, above a measuring cylinder with water. Beside it, on a white cloth, the other spheres and the caliper','El nonio del calibre, ampliado':'The caliper’s vernier, enlarged','El nonio del calibre, de cerca':'The caliper’s vernier, close up','Nonio (0,05 mm)':'Vernier (0.05 mm)','El dinamómetro y el recipiente, de cerca':'The dynamometer and the container, close up','La escala del dinamómetro, junto al indicador rojo':'The scale of the dynamometer, at the red pointer','La esfera y el vaso, de cerca':'The sphere and the beaker, close up','La probeta de cerca, a la altura del agua: la escala, el nivel y las pesas sumergidas':'The measuring cylinder close up, at the height of the water: the scale, the level and the submerged weights','Bajar: Pesas de 20 g':'Down: 20 g weights','Subir: Pesas de 20 g':'Up: 20 g weights','Principio de Arquímedes':'Archimedes’ principle','Esferas':'Spheres','Cilindros':'Cylinders','Aluminio':'Aluminium','Hierro':'Iron','Latón':'Brass','Plomo':'Lead','Sumergir':'Submerge','Sacar del agua':'Take out','Medir':'Measure','Pesas de 20 g':'20 g weights','Masa del cilindro (dato)':'Mass of the cylinder (data)','La esfera':'The sphere','Dinamómetro (N)':'Dynamometer (N)','Probeta (mL)':'Graduated cylinder (mL)',', con el calibre':', with the caliper'});LNG.ini();USO.ini('arquimedes');
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
for(let i=0;i<NE;i++)dclPon({['e'+i]:()=>!!S.p||S.e===i});
