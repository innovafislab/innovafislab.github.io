
/* ================= estado y física ================= */
const G=9.8,ROW=998.2,ROS=[2700,7870,8450,8960,11340],LRE=GAN+HCW,HTOP=VH+.012+R0+LRE+.102,HLOW=.0022+R0+.007+LRE+.003,XMX=.102,ZF=.0024+R0; // LRE: de donde cuelga el dinamómetro al centro de la esfera, sin carga; XMX: tope del indicador; ZF: altura del centro con la esfera apoyada en el fondo
// Lo que cambia de un montaje a otro y se conserva durante la sesión: diámetro (mm) y densidad de cada esfera y calibración de cada dinamómetro
function newLab(){return {D:ROS.map(()=>35+(rnd()-.5)*.34),r:ROS.map(r=>r*(1+(rnd()-.5)*.012)),k:DIN.map(()=>1+(rnd()-.5)*.010)}}
let LAB=newLab();const SESV=2;
// al abrir: la esfera de aluminio, colgada del dinamómetro de 1 N, fuera del agua
const H00=HTOP-.030,initState=()=>({e:0,d:0,h:H00,m:0,q:45}); // esfera y dinamómetro elegidos, altura del brazo (m), esfera que se mide y abertura del calibre (mm)
let S=initState();const D={e:0,d:0,h:H00,x:0,v:0,z:0,y:VA0,t:0,tr:0,oe:0,od:0,rip:0,F:0,E:0,busy:false};
const rad=i=>LAB.D[i]/2000,vol=i=>4/3*Math.PI*rad(i)**3,pes=i=>LAB.r[i]*vol(i)*G,casq=(z,y,r)=>{const d=cl(y-z+r,0,2*r);return Math.PI*d*d*(3*r-d)/3};
// nivel del agua y volumen sumergido con el centro de la esfera a la altura z
function nivel(z,r){let y=VA0,v=0;for(let k=0;k<6;k++){v=casq(z,y,r);y=VA0+v/VAC}return [y,v]}
function paso(dt){if(dt<=0)return true;const n=Math.max(1,Math.ceil(dt/.0025)),h=dt/n,Kd=DIN[D.d].n/.1*LAB.k[D.d];let mv=false;
 // cambio de esfera o de dinamómetro: primero sube el brazo; después, las piezas van y vienen
 const ch=D.e!==S.e||D.d!==S.d;if(ch&&!D.tr&&D.h>HTOP-.0015){D.tr=1e-6;D.oe=D.e;D.od=D.d;D.x=D.v=0;D.te=S.e;D.td=S.d}
 if(D.tr){D.tr+=dt/1.05;mv=true;if(D.tr>=1){D.tr=0;D.e=D.te;D.d=D.td;D.x=D.v=0;if(D.e===S.e&&D.d===S.d){S.h=H00;mcSync()}}}
 const med=CM.on&&S.m===D.e,sue=CM.u[D.e]>0,go=(ch||D.tr||med||sue)?HTOP:S.h,r=rad(D.e),m=LAB.r[D.e]*vol(D.e),w=m*G,z0=D.z;
 for(let i=0;i<n;i++){const dh=cl(go-D.h,-h*.26,h*.26);if(dh){D.h+=dh;mv=true}if(D.tr)continue;if(sue){if(D.x){D.x=D.x<1e-5?0:D.x*Math.exp(-h/.09);mv=true}D.v=D.E=0;D.y=VA0;continue}const z=D.h-LRE-D.x,[y,v]=nivel(z,r),E=ROW*v*G,me=m+.5*ROW*v,c=2*Math.sqrt(Kd*me)*(.10+.30*v/vol(D.e));D.v+=(w-E-Kd*D.x-c*D.v)/me*h;D.x+=D.v*h;
  if(D.x>XMX){D.x=XMX;D.v=Math.min(0,D.v)*-.2}if(D.x<0){D.x=0;D.v=0}const zf=ZF-R0+r;if(D.h-LRE-D.x<zf){D.x=Math.max(0,D.h-LRE-zf);D.v=0}D.y=y;D.E=E}
 D.z=D.h-LRE-D.x;D.F=Kd*D.x;const moj=!sue&&D.z-r<D.y&&D.z+r>D.y-.004;D.rip+=((moj?Math.min(1,Math.abs(D.z-z0)/Math.max(dt,.004)/.05):0)-D.rip)*Math.min(1,dt*(moj?8:2.2));
 D.t+=dt;if(Math.abs(D.v)>2e-5||D.rip>.015)mv=true;if(CM.paso(dt))mv=true;wSync();return mv}
// GYE: hacia dónde queda el taladro de la esfera colgada: el cordón pasa por encima del alambre del gancho, así que va atravesado a él
const GYE=GYA-Math.PI/2;VA.W.u.uHi.value.set(Math.cos(GYE),-Math.sin(GYE));
// de la mesa al gancho o del gancho a la mesa: por un arco, sin atravesar nada
const arco=(a,b,t,al)=>{const s=ease(t);return a.clone().lerp(b,s).add(V3(0,al*Math.sin(Math.PI*s),0))};
// un dinamómetro se descuelga hacia arriba, hasta librar la punta del gancho del brazo, y se tumba por el camino; para colgarlo, al revés
const descuelga=(A,B,u)=>ruta([A,V3(A.x,A.y+.013,A.z),V3(A.x+.012,A.y+.017,A.z+.024),A.clone().lerp(B,.5).add(V3(0,.05,.10)),V3(B.x,B.y+.045,B.z+.010),B],ease(u)),tumba=(q,u)=>q.copy(Q1).slerp(QT,ease(cl((ease(u)-.10)/.70,0,1)));
function wSync(){const t=D.t%1000,hz=D.h;ARM.position.y=hz;const s=D.tr,cam=s>0&&D.oe!==D.te,cad=s>0&&D.od!==D.td,on=!(cam||cad);
 for(let i=0;i<3;i++){const q=DIN[i],hang=s>0?(i===D.od&&i===D.td):i===D.d;q.set(hang?D.x:0);if(hang){q.g.position.set(0,hz,0);q.g.quaternion.copy(Q1)}else if(s>0&&(i===D.od||i===D.td)){const sale=i===D.od,u=sale?cl(s/.72,0,1):cl((s-.28)/.72,0,1),A=V3(0,hz,0);const w=sale?u:1-u;q.g.position.copy(descuelga(A,DT[i],w));tumba(q.g.quaternion,w)}else{q.g.position.copy(DT[i]);q.g.quaternion.copy(QT)}}
 // cada esfera: dónde está, hacia dónde queda el taladro (g.rotation.y) y cómo cae su cordón (k: 0, estirado; 1, suelto). Por el aire va colgada de él
 const C=V3(0,hz-LRE-D.x,0);for(let i=0;i<NE;i++){const g=ESF[i].g,W=WH[i];W.y=PAN.y+rad(i);let w=0;if(s>0){if(i===D.oe&&i===D.te){const u=s<.5?cl(s/.5,0,1):cl((1-s)/.5,0,1);g.position.copy(cad?arco(C,V3(.075,hz-LRE,.05),u,0):C)}else if(i===D.oe)g.position.copy(arco(C,W,w=cl(s/.72,0,1),.06));else if(i===D.te)g.position.copy(arco(C,W,w=1-cl((s-.28)/.72,0,1),.06));else{g.position.copy(W);w=1}}else{w=i===D.e?0:1;g.position.copy(w?W:C)}
  let k=ease(cl((w-.62)/.38,0,1)),y=GYE+(WY[i]-GYE)*ease(w);const u=CM.u[i];if(u>0){const [x,z]=LME();g.position.copy(arco(g.position,V3(x,rad(i),z),u,TALL?.11:.05));k=Math.max(k*(1-ease(cl(u/.30,0,1))),ease(cl((u-.66)/.34,0,1)));y+=(YME-y)*ease(u)}g.rotation.y=y;CUE[i].set(k)}
 VA.W.u.uHl.value=D.y;VA.W.visible=true;CAU.upd(D.y);{const q=ESF[D.e].g.position,i=s>0||CM.u[D.e]>0?-1:D.e;VA.W.u.uOb.value.set(q.x,i<0?9:q.y,q.z,rad(D.e))}VA.W.u.uRp.value.set(.0011*D.rip,t*30,0,0);if(AUGON)augStep()}
const sig=()=>{mcSync();invalidate()};
function setH(v){v=cl(v,HLOW,HTOP);if(v===S.h)return;S.h=v;sig()}
function esfera(i){if(CM.on){CM.ir(i);return}if(i===S.e)return;S.e=i;sig()}
function dinam(i){if(i===S.d)return;S.d=i;sig()}
function applyState(){D.tr=0;D.e=S.e;D.d=S.d;D.h=S.h;D.v=0;const K=DIN[D.d].n/.1*LAB.k[D.d];D.x=.02;for(let i=0;i<400;i++){const r=rad(D.e),z=D.h-LRE-D.x,[y,v]=nivel(z,r);let x=cl((pes(D.e)-ROW*v*G)/K,0,XMX);const zf=ZF-R0+r;if(D.h-LRE-x<zf)x=Math.max(0,D.h-LRE-zf);D.x+=(x-D.x)*.2;D.y=y;D.E=ROW*v*G}D.z=D.h-LRE-D.x;D.F=K*D.x;D.rip=0;for(let i=0;i<NE;i++)ESF[i].B.g.scale.setScalar(LAB.D[i]/2000/R0);CM.sync();wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){const ok=(a,n,p,q)=>Array.isArray(a)&&a.length===n&&a.every(v=>v>p&&v<q);if(!(ok(x.D,NE,34,36)&&ok(x.r,NE,1000,13000)&&ok(x.k,3,.9,1.1)))return;LAB={D:x.D,r:x.r,k:x.k};const e=Math.round(f('e',0,4,1)),d=Math.round(f('d',0,2,1)),m=Math.round(f('m',0,4,1));S={e,d,h:f('h',HLOW,HTOP,H00),m,q:f('q',LAB.D[m],70)}}

/* ================= el diámetro de cada esfera, con el calibre ================= */
// La esfera se deja en la mesa, delante del vaso (en el móvil de pie, a la derecha: delante está el paño), con el taladro de delante atrás, para medirla donde no hay agujero. El calibre va inclinado (TCA), con la cara hacia arriba: la regla toca la esfera por detrás y las patas bajan por los lados sin llegar a la mesa
const LME=()=>TALL?[.290,.055]:[.012,.165],YME=-Math.PI/2,TCA=.90,CM=calAqui({open(){S.m=S.e},listo:i=>i!==D.e||!D.tr&&D.h>HTOP-.0015,P:ESN.map((n,i)=>({q0:45,a:30,b:60,sal:V3(0,.060,0),lo:()=>LAB.D[i],via:()=>TALL?[V3(-.02,.16,.21),V3(.18,.16,.13)]:[],m(){const [x,z]=LME();return mul(MX(x,rad(i),z,-TCA),MX(-rad(i),rad(i),-.0015))},v(){const [x,z]=LME(),K=2*Math.tan(CAM.fov*Math.PI/360)*CAM.aspect;return CAM.aspect>1?[V3(x+(innerHeight<=520?-.003:.006),.026,z-.004),Math.max(.205,.170/K),-.08,.62]:[V3(x+.018,.015,z+.003),.124/K,-.08,.62]}}))});

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.18,.36],T:[-.20,.29],P:[-.16,.32]};
// en el móvil de pie, el paño y los otros dos dinamómetros van delante, y los recuadros, en la pared, a la derecha: así el montaje llena la altura. La varilla sigue más arriba
function layout(){const t=TALL;tiende(t?.062:.256,t?.163:-.062);DT.forEach((p,i)=>p.set(t?.200:.410,.0080,(t?.236:.030)+i*(t?.0285:.0300)));CAL_T.rotation.z=t?1.42:.05;CAL_T.position.set(t?-.118:-.150,.0004,t?.281:.120);SOP.g.userData.noFit=t;PIN.zone=t?false:undefined;box.classList.toggle('alto',t);CM.sync();wSync()}
const PIE=(()=>{const o=[],v=V3();SOP.g.updateMatrixWorld(true);SOP.g.traverse(q=>{const p=q.isMesh&&q.geometry.attributes.position;if(p)for(let i=0;i<p.count;i+=7){v.fromBufferAttribute(p,i).applyMatrix4(q.matrixWorld);if(v.y<.06)o.push(v.clone())}});return o})();
DESK.more=()=>TALL?PIE.concat(V3(RX-.03,HTOP+.030,RZ),V3(.012,HTOP+.014,0),V3(.245,0,.20)):[];
// lo que cuelga se sube y se baja arrastrándolo
const subir=h=>{if(D.tr||D.e!==S.e||D.d!==S.d)return null;const n=V3(Math.sin(az),0,Math.cos(az)),p=planePt(n,h.point);if(!p)return null;const o=S.h-p.y;return {move(){const q=planePt(n,h.point);if(q)setH(q.y+o)},end(){}}};
// se coge de cualquier sitio de lo que cuelga, o de su alrededor (gesto.js). Solo con un gesto de arriba abajo: de lado, gira la vista
const SUB=porGesto({v:subir});zonaG(ARM,'arm',()=>D.tr||D.e!==S.e||D.d!==S.d?null:[D.z-D.h-rad(D.e)-.006,.022]);
const KEYS={arm:{grab:SUB,mar:1,dbl:()=>[V3(-.03,D.h,0),.34,-.2,.2]},vas:{grab:(h,e)=>!D.tr&&ray.ray.distanceToPoint(V3(0,D.z,0))<DED?SUB(h,e):null,dbl:()=>[V3(0,.075,0),.34,-.10,.22]},...CM.keys};
for(let i=0;i<NE;i++){tag(ESF[i].B,'e'+i);tag(CUE[i].B,'e'+i);KEYS['e'+i]={grab:(h,e)=>D.e===i?SUB(h,e):null,mar:()=>D.e===i,tap(){esfera(i)},dbl:()=>D.e===i?[V3(0,D.z+.022,0),.30,-.12,.16]:false}}
for(let i=0;i<3;i++){tag(DIN[i].B,'d'+i);{const q=new THREE.Mesh(new THREE.CylinderGeometry(.0110,.0110,DR.L,14,1).translate(0,-DR.T0-DR.L/2,0),new THREE.MeshBasicMaterial({visible:false}));q.userData={k:'d'+i,pick:true,noFit:true,noFis:true};DIN[i].g.add(q)}tag(DIN[i].S,'d'+i);KEYS['d'+i]={grab:(h,e)=>D.d===i?SUB(h,e):null,mar:()=>D.d===i,tap(){dinam(i)},dbl:()=>D.d===i?[V3(0,D.h-LT0-.040,0),.30,-.05,.06]:false}}
for(const k in KEYS){const K=KEYS[k];if(K.dbl&&/^[ed]\d/.test(k)){const f=K.dbl;K.dbl=()=>f()||(TALL?[V3(.050,.01,.220),.44,.0,.72]:[V3(.24,.03,.02),.36,.0,.62])}}
tag(AR,'arm');zonaV(SC,'vas',.0464,.001,VH);
const HLG={arm:[AR]};for(let i=0;i<NE;i++)HLG['e'+i]=[ESF[i].B,CUE[i].B];for(let i=0;i<3;i++)HLG['d'+i]=[DIN[i].B,DIN[i].S];

/* ================= la escala y la esfera, de cerca ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
// El vaso se ve como en el montaje, un poco desde arriba, y más de cerca: ahí se ve cómo entra la esfera en el agua y si la cubre del todo
const RZ1=rz('La escala del dinamómetro, junto al indicador rojo','r1'),RZ2=rz('La esfera y el vaso, de cerca','r2'),
 PIN=mkPin('pinL','','El dinamómetro y el vaso, de cerca',{cls:'lect fix',draw(br){AG.visible=false;drawOrtho(rectIn(RZ1,br),V3(0,D.h-LT0-D.x,0),FZ,UPY,.0225,{near:.03,far:.03,bg:CLARO,e:['y',D.h-LT0]});drawPers(rectIn(RZ2,br),V3(-.055,.150,.430),V3(-.001,.0635,0),19.6,{antes(){SOP.g.visible=false},luego(){SOP.g.visible=true}});AG.visible=AUGON}});
PIN.el.append(fig('Dinamómetro (N)',RZ1),fig('La esfera',RZ2));
RECU.on=true; // el recuadro que repite lo que ya se lee en el aparato se retira

/* ================= las fuerzas sobre la esfera (vista añadida: en el laboratorio no se ve) ================= */
// Negra, el peso; azul, el empuje; naranja, la fuerza que hace el dinamómetro, que es lo que marca; verde, la del fondo del vaso, solo cuando la esfera se apoya en él. La escala es la misma para todas y se adapta al dinamómetro que se usa
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;SC.add(AG);
const mkA=(()=>{const sh=new THREE.CylinderGeometry(1,1,1,14,1).translate(0,.5,0),hd=new THREE.ConeGeometry(1,1,18,1).translate(0,.5,0);return c=>{const mt=new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,depthTest:false,transparent:true}),g=new THREE.Group(),a=wetMesh(g,sh,mt,9),b=wetMesh(g,hd,mt,9);a.frustumCulled=b.frustumCulled=false;AG.add(g);return {g,a,b}}})();
const A_W=mkA(dk()?'#e8edf2':'#1c2733'),A_E=mkA('#1f6fd0'),A_T=mkA('#f0781c'),A_N=mkA(dk()?'#4fc08a':'#2a9461');
const setArr=(o,p,d,r,hm)=>{const l=d.length();o.g.visible=l>.0015;if(!o.g.visible)return;const h=Math.min(hm,l*.6);o.g.position.copy(p);o.g.quaternion.setFromUnitVectors(V3(0,1,0),d.clone().divideScalar(l));o.a.scale.set(r,l-h,r);o.b.position.y=l-h;o.b.scale.set(r*3,h,r*3)};
function augStep(){if(D.tr||CM.u[D.e]>0){A_W.g.visible=A_E.g.visible=A_T.g.visible=A_N.g.visible=false;return}const k=.110/DIN[D.d].n,q=V3(Math.cos(az),0,-Math.sin(az)),c=V3(0,D.z,0),r=rad(D.e);setArr(A_W,c.clone(),V3(0,-pes(D.e)*k,0),.0015,.013);setArr(A_E,c.clone().addScaledVector(q,-.0085),V3(0,D.E*k,0),.0015,.013);setArr(A_T,c.clone().addScaledVector(q,.0085),V3(0,D.F*k,0),.0015,.013);
 setArr(A_N,V3(q.x*.0064,D.z-r,q.z*.0064),V3(0,(D.z-(ZF-R0+r)<2e-5?Math.max(0,pes(D.e)-D.E-D.F):0)*k,0),.0015,.013)}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
const IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const R0b=mcTabs(DIN.map((d,i)=>[i,d.n+' N']),()=>S.d,i=>{if(i!==S.d)HL.show('d'+i);dinam(i)},'Dinamómetro');
const R1=mcTabs(ESN.map((n,i)=>[i,n]),()=>CM.on?S.m:S.e,i=>{if(!CM.on&&i!==S.e)HL.show('e'+i);esfera(i)},'Esfera');
R1.classList.add('s5');
mcSl(()=>CM.on?CM.sl():{l:()=>'Altura',n:'Altura del dinamómetro',a:0,b:100,s:.5,f:.5,g:()=>(S.h-HLOW)/(HTOP-HLOW)*100,w:v=>setH(HLOW+v/100*(HTOP-HLOW)),hl:'arm'});
mcActs([{h:()=>CM.on?IB+'<span>Ver el montaje</span>':'<span>Medir diámetros</span>',on:()=>CM.on?CM.hide():CM.show()}]);
apaga(R0b,()=>CM.on);
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,VAC,rad,D,CM,CMV,WHB:i=>WH[i].toArray(),LAB:()=>LAB,setH,esfera,dinam,pes,vol,nivel,DIN,ESF,CUE,wSync,HTOP,HLOW,LRE,applyState};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
for(let i=0;i<NE;i++)dclPon({['e'+i]:()=>D.e===i});for(let i=0;i<3;i++)dclPon({['d'+i]:()=>D.d===i});
