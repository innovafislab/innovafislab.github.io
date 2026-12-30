/* ================= estado y física: la misma que la simulación con código ================= */
// Los dos modos normales: en fase, con la frecuencia w1; en oposición, con w2, que crece con la masa M del centro (g). x: separación de cada pesa de su sitio (m), positiva hacia la derecha. A0: desde dónde se sueltan, a unos 2 cm, como dice la ficha, y hacia la izquierda: en oposición, el 1 a la izquierda y el 2 a la derecha
const G9=9.81,W1=Math.sqrt(G9/HP.Le),A0=-.02,W2=M=>Math.sqrt(W1*W1+HP.c*M),AMP_={1:[A0,0],2:[0,A0],3:[A0/2,A0/2]},xde=(m,M,t)=>{const a=AMP_[m][0]*Math.cos(W1*t),b=AMP_[m][1]*Math.cos(W2(M)*t);return [a+b,a-b]};
const LAB={c:COD.c||''},SESV=1;
// m: cómo se sueltan (1, en fase; 2, en oposición; 3, solo el 1); M: masa del centro, con el portapesas (g); v: 1, oscilando; 0, en reposo; c: 1, la cinta, midiendo L; 0, en la mesa
const initState=()=>({m:1,M:30,v:1,c:0});let S=initState();
// e: 0, en reposo; 1, sueltos; 2, las manos los llevan, cada una el suyo: f: 0, al punto de equilibrio; 1, de ahí a donde los sueltan (to). Cada tramo dura Tr, y salen de x0 con la velocidad v0. os: cómo y con qué masa oscilan, mientras van sueltos; vx: su velocidad. t: segundos desde que se soltaron; x: separaciones; ct, con: cronómetro y si corre; pa: todo parado; es: cómo hay que soltarlos cuando la mano acabe con las pesas
// c: el camino de la cinta, de la mesa (0) a donde mide (1). pi: pesas puestas en el portapesas, de abajo arriba; mo: la que se está moviendo; Me: masa que ya cuelga (kg)
const D={e:0,f:0,t:0,x:[0,0],x0:[0,0],v0:[0,0],os:null,vx:[0,0],T:0,Tr:.45,to:null,ct:0,con:false,pa:false,es:0,pi:[0],mo:null,Me:.030,pMe:0,c:0};
const PUE=()=>{const q=[0];if(S.M===50||S.M===60)q.push(1);if(S.M===40||S.M===60)q.push(2);return q},puestas=()=>!D.mo&&(q=>q.length===D.pi.length&&q.every(i=>D.pi.includes(i)))(PUE()),mPi=()=>.010+D.pi.reduce((s,i)=>s+PES[i].m/1000,0);
const sig=()=>{mcSync();invalidate()};
// Las manos: guion lleva el estado de cada una en D.mn; aquí hay dos, D.ma y D.mb. Cada una llega y se va por donde tiene los dedos abiertos: así ninguno cruza la pesa ni su varilla. Al soltarlas en fase se apartan deprisa (VMN), porque la del 2 tiene detrás la pesa que acaba de soltar; en los otros dos casos la pesa se va hacia el otro lado, y se ve cómo se abren los dedos
const VMN=()=>S.m===1?2.2:1.2,GMA=['ma','mb'].map((k,i)=>guion(MANS[i],{get mn(){return D[k]},set mn(v){D[k]=v}},()=>{const o=ORO[i].g,a=o.rotation.z;return V3(o.position.x+PO5.c*Math.sin(a),o.position.y-PO5.c*Math.cos(a),0)},V3(i?.52:-.52,.50,.70)));
// Las manos cogen las dos pesas, las paran sin tirones en su punto de equilibrio y se quedan ahí un momento (TQ, s). Desde él, despacio (TS), las llevan a donde las van a soltar: en fase, las dos hacia el mismo lado; en oposición, se abren; con «Solo el 1», una lo lleva y la otra sujeta el 2 en su sitio. Esperan (TE) y las sueltan a la vez.
// El profesor, 30 dic 2026: «partiendo del punto de equilibrio, que se vea que se abren las dos manos […]; no sé si es que se hace muy rápido o no se aprecia bien». Antes iban derechas de donde estuvieran, en 0,4 s
const TQ=.50,TS=1.10,TE=.50;
function lleva(to,s){if(D.e!==2)for(const g of GMA)g.coge();D.e=2;D.f=0;D.T=0;D.to=to;D.es=s}
const oscila=dt=>{const a=D.x;D.t+=dt;D.x=xde(D.os[0],D.os[1],D.t);D.vx=[0,1].map(i=>(D.x[i]-a[i])/dt)};
function soltar(m=S.m){S.m=m;S.v=1;D.pa=false;D.ct=0;D.con=false;CR.libre();S.c=0;if(D.c)D.es=1;else if(puestas())lleva(xde(m,S.M,0),1);else{D.es=1;if(D.e!==2)lleva([0,0],0),D.es=1}sig()}
function suelta(){D.e=1;D.t=0;D.os=[S.m,S.M];D.x=xde(S.m,S.M,0);D.es=0;D.ct=0;D.con=S.m<3;CR.libre();for(const g of GMA)g.suelta()}
function setM(v){v=cl(Math.round(v/10)*10,30,60);if(v===S.M)return;S.M=v;S.v=S.c=0;D.pa=false;D.ct=0;D.con=false;CR.libre();if(D.e!==0||D.x[0]||D.x[1])lleva([0,0],0);D.es=0;sig()}
// medir L: los péndulos se dejan en reposo y la cinta va al 1; otra vez, se guarda. También se guarda sola al soltarlos o al cambiar la masa
function medir(){S.c=S.c?0:1;if(S.c){S.v=0;D.es=0;D.pa=false;D.ct=0;D.con=false;CR.libre();if(D.e||D.x[0]||D.x[1])lleva([0,0],0)}sig()}
function pausa(){D.pa=!D.pa;sig()}
// el cronómetro, con sus tres pulsadores vivos; se pone en marcha y se para también al tocarlo, con la barra espaciadora y con los botones del panel
const CR=cronoF(CRO,{t:()=>D.ct,run:()=>D.con,marcha(){D.pa=false;D.con=!D.con},cero(){D.con=false;D.ct=0}}),crono=()=>CR.toca(0),acero=()=>CR.cero();
/* ----- las pesas de ranura: se ponen y se quitan de una en una, siempre la de más arriba ----- */
const TPE=.62;
function mueve(){if(D.mo||D.e||D.x[0]||D.x[1]||D.ma[0]||D.mb[0])return;const q=PUE(),k=D.pi.findIndex(i=>!q.includes(i));if(k>=0){const j=D.pi[D.pi.length-1];D.mo={j,s:-1,t:0};D.pi.pop();return}const j=q.find(i=>!D.pi.includes(i));if(j!==undefined)D.mo={j,s:1,t:0}}
function pesasT(dt){if(D.mo){D.mo.t+=dt/TPE;if(D.mo.t>=1){if(D.mo.s>0)D.pi.push(D.mo.j);D.mo=null}}mueve();const m=mPi(),d=m-D.Me;if(Math.abs(d)<2e-7&&!D.pMe){D.Me=m;return !!D.mo}
 // al cargar o descargar, la uve cede y se asienta sin apenas rebote
 const n=Math.ceil(dt/.004),h=dt/n;for(let i=0;i<n;i++){D.pMe+=h*(900*(m-D.Me)-42*D.pMe);D.Me+=h*D.pMe}if(Math.abs(m-D.Me)<2e-7&&Math.abs(D.pMe)<2e-6){D.Me=m;D.pMe=0}return true}
function paso(dt){if(dt<=0)return true;uHp.value=R3.domElement.height;let mv=pesasT(dt),re=false;if(cPaso(dt))mv=true;if(!D.pa){
 if(D.con){D.ct=Math.min(5999.99,D.ct+dt);re=true}
 const dm=Math.min(dt,.05); // si el ordenador se atasca un momento, las manos siguen por donde iban, sin saltarse nada: el cronómetro aún no corre
 if(D.e===2){mv=true;if(!GMA.every(g=>g.cogida)){if(D.os)oscila(dt)} // hasta que las manos llegan, siguen como iban
  else{const a=D.x,q=D.f?D.to:[0,0];if(!D.T){D.x0=a.slice();D.v0=D.vx;D.os=null;const m=Math.max(Math.abs(a[0]),Math.abs(a[1]));D.Tr=D.f?TS:m>1e-5?.25+11*m:.001}
   D.T+=dm;const u=Math.min(1,D.T/D.Tr),c=1-u;D.x=[0,1].map(i=>q[i]+(D.x0[i]-q[i])*c*c*(1+2*u)+D.v0[i]*D.Tr*u*c*c);D.vx=[0,1].map(i=>(D.x[i]-a[i])/dm);
   if(u>=1){D.x=q.slice();D.vx=[0,0];if(!D.es||!D.to[0]&&!D.to[1]){D.e=0;for(const g of GMA)g.suelta();mcSync()}else if(D.T>D.Tr+(D.f?TE:TQ)){D.T=0;if(D.f)suelta(),mcSync();else D.f=1}}}}
 else if(D.e===1){oscila(dt);mv=true}
 if(!D.e&&D.es&&!D.c&&puestas()&&Math.abs(D.Me-mPi())<2e-6)lleva(xde(S.m,S.M,0),1),mv=true;
 GMA.forEach((g,i)=>{if(g.paso(D[i?'mb':'ma'][0]===2?dt*VMN():dm))mv=true})}
 if(CR.paso(dt))re=true;CHR.set(CR.txt);if(mv)wSync();return mv||re}
/* ================= todo en su sitio ================= */
// Dónde quedan los nudos: con las dos pesas a una distancia dada de su sitio, los hilos se colocan de modo que el conjunto queda lo más bajo posible (los nudos no pesan). Ángulos de los hilos de arriba, por el método de Newton, desde los del fotograma anterior
const LC=LB+PO5.c,HX=[-DG/2,DG/2],K_={a:[.2,-.2],K:[[0,0],[0,0]],V:[0,0]},EQ_=new Map();
function cin(a,b){const k=K_.K,p=k[0],q=k[1];p[0]=HX[0]+LA*Math.sin(a);p[1]=-LA*Math.cos(a);q[0]=HX[1]+LA*Math.sin(b);q[1]=-LA*Math.cos(b);const dx=q[0]-p[0],dy=q[1]-p[1],s=Math.hypot(dx,dy),h=Math.sqrt(Math.max(1e-8,LV*LV-s*s/4));K_.V[0]=(p[0]+q[0])/2+dy/s*h;K_.V[1]=(p[1]+q[1])/2-dx/s*h}
const ene=(a,b,X,Y,Me)=>{cin(a,b);const p=K_.K[0],q=K_.K[1],u=X-p[0],v=Y-q[0];return MP5*(p[1]-Math.sqrt(LC*LC-u*u)+q[1]-Math.sqrt(LC*LC-v*v))+Me*K_.V[1]};
function nudos(X,Y,Me){let [a,b]=K_.a;const h=2e-4;for(let i=0;i<5;i++){const E=(p,q)=>ene(a+p*h,b+q*h,X,Y,Me),e0=E(0,0),e1=E(1,0),e2=E(-1,0),e3=E(0,1),e4=E(0,-1),g1=(e1-e2)/2,g2=(e3-e4)/2,h1=e1+e2-2*e0,h2=e3+e4-2*e0,m=(E(1,1)-E(1,-1)-E(-1,1)+E(-1,-1))/4,d=h1*h2-m*m;if(!(d>0))break;const da=(h2*g1-m*g2)/d*h,db=(h1*g2-m*g1)/d*h;a-=da;b-=db;if(Math.abs(da)+Math.abs(db)<1e-7)break}K_.a=[a,b];cin(a,b)}
const reposo=Me=>{const k=Math.round(Me*1e6);let v=EQ_.get(k);if(v===undefined){if(EQ_.size>400)EQ_.clear();v=DG/2-LA*Math.sin(equil(Me)[0]);EQ_.set(k,v)}return v}; // separación de cada pesa del centro, en reposo
/* ----- la cinta: la caja va a su sitio y allí sube la cinta; al guardarla, al revés ----- */
// En reposo el péndulo no queda vertical, porque el hilo de acoplamiento tira de él hacia dentro. La cinta va por la recta que une el punto de suspensión con el centro de la pesa. u: su sentido, hacia abajo; n: hacia la derecha; p: dónde queda el cero; ex: lo que sale hasta la caja, que apoya una esquina en la mesa
const cRec=()=>{const u=V3(DG/2-reposo(D.Me),-LA*Math.cos(equil(D.Me)[0])-LC,0).normalize(),n=V3(-u.y,u.x,0),p=V3(-DG/2,YS,CDN).addScaledVector(n,-CDU);return {u,n,p,ex:(p.y-.0004-.0228*u.x)/-u.y-CIN.l}},rme=e=>{const c=cRec();return new THREE.Matrix4().makeBasis(c.u,c.n,V3(0,0,1)).setPosition(c.p.addScaledVector(c.u,c.ex-e))};
const cPo=m=>{const p=V3(),q=new THREE.Quaternion(),s=V3();m.decompose(p,q,s);return {p,q}},enC=()=>!!S.c&&D.c>=1&&CTA.e>=cRec().ex-1e-6;
function cPon(){if(D.c>=1)rme(CTA.e).decompose(RGG.position,RGG.quaternion,RGG.scale);else if(D.c<=0)RRE[+TALL].decompose(RGG.position,RGG.quaternion,RGG.scale);else{const a=cPo(RRE[+TALL]),b=cPo(rme(CTA.e)),s=ease(D.c);RGG.position.copy(ruta([a.p,a.p.clone().add(V3(.01,.08,0)),b.p.clone().add(V3(0,.08,.07)),b.p.clone().add(V3(0,.012,.008)),b.p],s));RGG.quaternion.copy(a.q).slerp(b.q,ease(cl((s-.12)/.7,0,1)))}RGG.updateMatrixWorld(true)}
function cPaso(dt){let mv=false;const q=!!S.c&&!D.e&&!D.ma[0]&&!D.mb[0];if(D.c>=1){const v=enC(),x=q?cRec().ex:CIN.e0;if(CTA.ext(CTA.e+cl(x-CTA.e,-dt*1.7,dt*1.3))){mv=true;cPon();if(v!==enC())mcSync()}}
 if(q?D.c<1:D.c>0&&CTA.e<=CIN.e0+1e-6){D.c=cl(D.c+(q?dt:-dt)/.95,0,1);cPon();mv=true}return mv}
const giro=(g,x,y,a)=>{g.position.set(x,y,0);g.rotation.z=a},EY_=V3(0,1,0),QA=new THREE.Quaternion(),QB=new THREE.Quaternion(),PA_=V3();
function wSync(){const X=reposo(D.Me),x=[-X+D.x[0],X+D.x[1]];nudos(x[0],x[1],D.Me);const [K,V]=[K_.K,K_.V],be=Math.acos(cl(((K[0][0]-V[0])*(K[1][0]-V[0])+(K[0][1]-V[1])*(K[1][1]-V[1]))/(LV*LV),-1,1))/2,ab=Math.atan2(K[0][0]+K[1][0]-2*V[0],K[0][1]+K[1][1]-2*V[1]),hb=RVP/Math.sin(be); // be: mitad del ángulo de la uve; ab: hacia dónde abre
 for(let i=0;i<2;i++){const k=K[i],th=Math.asin(cl((x[i]-k[0])/LC,-1,1));giro(HA[i].g,HX[i],YS,Math.atan2(k[0]-HX[i],-k[1]));giro(NU[i].g,k[0],YS+k[1],th*.5);giro(HB[i].g,k[0],YS+k[1],th);giro(ORO[i].g,k[0]+LB*Math.sin(th),YS+k[1]-LB*Math.cos(th),th);giro(HV[i].g,k[0],YS+k[1],Math.atan2(V[0]-k[0],k[1]-V[1]));HV[i].g.scale.y=1-RVP/Math.tan(be)/LV}
 // el portapesas cuelga del hilo como otro péndulo, mucho más corto: se queda casi vertical
 giro(POR.g,V[0]+hb*Math.sin(ab),YS+V[1]+hb*Math.cos(ab),V[0]*W1*W1/G9);
 for(let j=0;j<PES.length;j++){const p=PES[j],q=D.mo&&D.mo.j===j?(D.mo.s>0?D.mo.t:1-D.mo.t):D.pi.includes(j)?1:0;pone(p,j,q)}
 for(const g of GMA)g.pon();if(AUGON)augStep()}
// q: 0, en la mesa; 1, en el portapesas; entre medias, por el aire hasta un lado de la varilla, hacia ella por la ranura y abajo
function pone(p,j,q){const n=D.pi.indexOf(j),b=n<0?D.pi:D.pi.slice(0,n);let y=-PP.L+PP.h+.00002;for(const i of b)y+=PES[i].h+.00003;QA.setFromAxisAngle(V3(0,0,1),POR.g.rotation.z);
 if(q<=0){p.g.position.copy(p.s);p.g.quaternion.setFromAxisAngle(EY_,p.sa);return}
 const T=PA_.set(0,y,0).applyQuaternion(QA).add(POR.g.position);QB.setFromAxisAngle(EY_,p.a);if(q>=1){p.g.position.copy(T);p.g.quaternion.copy(QA).multiply(QB);return}
 const e=V3(Math.cos(p.a),0,-Math.sin(p.a)),up=.0075,c=T.clone().addScaledVector(e,-.036);c.y+=up;
 if(q<.58){const s=ease(q/.58);p.g.position.copy(p.s).lerp(c,s);p.g.position.y=p.s.y+(c.y-p.s.y)*ease(Math.min(1,q/.44));p.g.position.z+=.030*Math.sin(Math.PI*s);p.g.quaternion.setFromAxisAngle(EY_,p.sa+(p.a-p.sa)*s)}
 else{const w=(q-.58)/.42,a=ease(cl(w/.66,0,1)),d=cl((w-.66)/.34,0,1);p.g.position.copy(c).addScaledVector(e,.036*a);p.g.position.y=c.y-up*d*d;p.g.quaternion.copy(QB)}}
function applyState(){D.pi=PUE();D.mo=null;D.Me=mPi();D.pMe=0;D.pa=false;D.es=0;D.e=0;D.x=[0,0];D.vx=[0,0];D.os=null;D.ct=0;D.con=false;CR.libre();if(S.v)S.c=0;D.c=S.c;CTA.ext(S.c?cRec().ex:CIN.e0);cPon();for(const g of GMA)g.fuera();K_.a=[equil(D.Me)[0],-equil(D.Me)[0]];if(S.v)suelta();CHR.set(CR.txt);wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;S={m:Math.round(f('m',1,3,1)),M:cl(Math.round(f('M',30,60,30)/10)*10,30,60),v:Math.round(f('v',0,1,1)),c:s.c?1:0}}
/* ================= vistas y piezas que se manejan ================= */
const VW={S:[-.09,.35],T:[-.05,.35],P:[.02,.33]};
function layout(){CRG.position.set(.168,0,.166);CRG.rotation.y=-.30;PES[1].s.set(-.018,.0001,.158);PES[1].sa=1.1;PES[2].s.set(.020,.0001,.166);PES[2].sa=-.5;PES[0].s.set(-.05,.0001,.16);RNU[0].position.x=-.058;RNU[1].position.x=.052;for(const q of RNU)q.position.z=.084;cPon();if(D.Me)wSync()}
const KEYS={bai:{dbl:()=>[V3(-XV,.05,ZV),.50,-.25,.62]},bad:{dbl:()=>[V3(XV,.05,ZV),.50,.15,.62]},gai:{dbl:()=>[V3(-.150,YC-.004,0),.34,.30,.16]},gad:{dbl:()=>[V3(.150,YC-.004,0),.34,-.30,.16]},por:{dbl:()=>[V3(0,POR.g.position.y-.052,0),.34,-.15,.30]},chr:{des:1,tap:crono,dbl:()=>[CRG.position.clone().add(V3(0,.01,0)),.215,.05,1.0]}};
for(const i of[0,1]){const k='o'+i,n='n'+i;KEYS[k]={dbl:()=>[V3(i?.0625:-.0625,YS-.660,0),.36,-.10,.30]};KEYS[n]={dbl:()=>[V3(NU[i].g.position.x,NU[i].g.position.y,0),.26,-.10,.12]};tag(ORO[i].B,k);tag(NU[i].B,n);tag(HA[i].B,n);tag(HB[i].B,n);tag(HV[i].B,n)}
// cada base lleva su varilla y su nuez: arriba, la nuez; abajo, la base
for(const [B,b,g] of[[SOI,'bai','gai'],[SOD,'bad','gad']]){tag(B,b);const q=new THREE.Mesh(new THREE.BoxGeometry(.150,.070,.070),new THREE.MeshBasicMaterial({visible:false}));q.position.set(B===SOI?-.160:.160,YC,ZV+.01);q.userData={k:g,pick:true,noFit:true,noFis:true};SC.add(q)}
KEYS.cin={tap:medir,des:1,dbl:()=>{if(!D.c)return [RGG.position.clone().add(V3(.02,.02,0)),.30,-.3,.5];const c=cRec();return [V3(-DG/2,YS,0).addScaledVector(c.u,HP.Lm).addScaledVector(c.n,-.008),.20,0,.04]}};for(const b of[CTA.T,CTA.H,CTA.K])tag(b,'cin');RGG.userData.noFit=true;
tag(POR.B,'por');PES.forEach((p,j)=>{const k='w'+j;tag(p.B,k);KEYS[k]={tap(){if(!j)return;const on=PUE().includes(j);setM(S.M+(on?-1:1)*p.m)},dbl:()=>D.pi.includes(j)?KEYS.por.dbl():[p.g.position.clone(),.24,-.1,.55]}});
CR.teclas();
// con doble clic, cualquier pieza solo se acerca: lo que haya hecho al tocarla se deshace
for(const k in KEYS)if(KEYS[k].tap)KEYS[k].des=1;
const HLG={m:[POR.B,...PES.map(p=>p.B)],cin:[CTA.T,CTA.H,CTA.K]};
/* ================= lecturas: las dos pesas, de frente y de cerca, y el cronómetro ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZP=[0,1].map(i=>rz('La pesa del péndulo '+(i+1)+', de cerca','rp')),FNP=new THREE.Color('#d5dbdc'),FZ_=V3(0,0,-1),UY_=V3(0,1,0);
const PIN=mkPin('pinA','','Las dos pesas, de cerca, y el cronómetro',{cls:'lect fix',draw(br){const v=AG.visible,h=uHp.value;AG.visible=false;const X=reposo(D.Me);for(const i of[0,1]){const q=rectIn(RZP[i],br);uHp.value=Math.max(40,q.h*R3.getPixelRatio());
 // midiendo, el del péndulo 1 enseña la cinta de frente, junto a su pesa
 if(!i&&enC()){const c=cRec(),w=V3(-X,YS-LA*Math.cos(equil(D.Me)[0])-LC,0);drawOrtho(q,w.addScaledVector(c.n,-.0092),FZ_,c.u.clone().negate(),.0470,{near:CDN+.006,far:.0135,bg:CLARO});continue}
 drawOrtho(q,V3(i?X:-X,YS-LA*Math.cos(equil(D.Me)[0])-LC+.0100,0),FZ_,UY_,.0760,{near:.30,far:.10,bg:FNP})}uHp.value=h;AG.visible=v}});
const F1=fig('Péndulo 1',RZP[0]);MC.push(()=>{const c=enC();if(F1._c===c)return;F1._c=c;F1.querySelector('figcaption').innerHTML=c?'<span>Cinta métrica</span> (cm)':'<span>Péndulo 1</span>';invalidate()});
PIN.el.append(F1,fig('Péndulo 2',RZP[1]),fig('Cronómetro <i>t</i>',CHR.dom()));ventanitas(PIN,{port:['vsi'],movil:['vsd','vsi'],tumb:['vsi']});
/* ================= las fuerzas (vista añadida: en el laboratorio no se ven) ================= */
// Roja, en cada pesa: la que la devuelve a su sitio por su propio peso, como si no hubiera otro péndulo. Naranja, en cada nudo: la que le hace el otro péndulo a través del hilo, a otra escala. Las líneas finas marcan el sitio de cada pesa en reposo; la cota, la longitud L
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;SC.add(AG);
const mAG=(c,o=1)=>new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,transparent:o<1,opacity:o}),F1_=[0,1].map(()=>flecha(AG,'peso',{orden:30})),F2_=[0,1].map(()=>flecha(AG,'hilo',{orden:30})), // flecha: fis_real.js
 EQL=[0,1].map(()=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(.0006,.0006,.150,6,1),mAG('#1b2430',.45));q.raycast=()=>{};q.renderOrder=29;AG.add(q);return q});
const COT=(()=>{const g=new THREE.Group(),m=mAG('#1b2430'),L=[],pz=(q)=>{q.raycast=()=>{};q.renderOrder=29;g.add(q);return q},l=pz(new THREE.Mesh(new THREE.CylinderGeometry(.0008,.0008,1,8,1),m)),c=[0,1].map(i=>pz(new THREE.Mesh(new THREE.ConeGeometry(.0030,.0120,16,1).translate(0,-.006,0).rotateZ(i?Math.PI:0),m))),t=[0,1].map(()=>pz(new THREE.Mesh(new THREE.CylinderGeometry(.0006,.0006,.036,6,1).rotateZ(Math.PI/2),m)));AG.add(g);
 const k=canvasTex(256,256,()=>{}),f=()=>{const x=k.image.getContext('2d');x.clearRect(0,0,256,256);x.font='italic 700 190px "KaTeX_Math",Georgia,serif';x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';x.lineWidth=26;x.strokeStyle='rgba(255,255,255,.95)';x.fillStyle='#1b2430';x.strokeText('L',128,190);x.fillText('L',128,190);k.needsUpdate=true};f();FONTS.push(f);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:k,transparent:true,depthWrite:false,toneMapped:false}));s.scale.set(.046,.046,1);s.renderOrder=31;s.raycast=()=>{};g.add(s);
 return {g,pon(x,y0,y1){l.position.set(x,(y0+y1)/2,0);l.scale.y=y1-y0-.016;c[0].position.set(x,y1,0);c[1].position.set(x,y0,0);t[0].position.set(x+.010,y1,0);t[1].position.set(x+.010,y0,0);s.position.set(x-.026,(y0+y1)/2,0)}}})();
function augStep(){const X=reposo(D.Me),d=D.x[0]-D.x[1],yc=YS-LA*Math.cos(equil(D.Me)[0])-LC;for(const i of[0,1]){const o=ORO[i].g,x=o.position.x+PO5.c*Math.sin(o.rotation.z),y=o.position.y-PO5.c*Math.cos(o.rotation.z),k=NU[i].g.position;F1_[i].pon(V3(x,y,.0165),V3(-3*D.x[i],0,0),.0019,8);F2_[i].pon(V3(k.x,k.y,.0040),V3((i?1:-1)*12*HP.c*S.M/2/(W1*W1)*d,0,0),.0019,8);EQL[i].position.set(i?X:-X,yc-.010,-.0160)}
 COT.g.visible=!D.c;COT.pon(-X-.047,yc,YS)}
function augSync(on){AG.visible=on;if(on)augStep()}
/* ================= panel ================= */
const IS_='<svg width="17" height="14" viewBox="0 0 17 14" aria-hidden="true"><path d="M8.500 1 L3.800 10" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/><circle cx="3.400" cy="10.900" r="2.200" fill="currentColor"/><path d="M8.500 12.600 A11 11 0 0 0 14 9.800 M14.300 12.600 V9.500 H11.200" fill="none" stroke="currentColor" stroke-width="1.400" stroke-linecap="round" stroke-linejoin="round"/></svg>',IP_='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2.700 1.500 V10.500 M8.300 1.500 V10.500" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg>',IG_='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2 1.500 L9.500 6 L2 10.500 Z" fill="currentColor"/></svg>',IC_='<svg width="14" height="15" viewBox="0 0 14 15" aria-hidden="true"><circle cx="7" cy="8.600" r="5.200" fill="none" stroke="currentColor" stroke-width="1.500"/><path d="M7 8.800 V5.700 M5.400 1.300 H8.600" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/></svg>';
$('header h1').innerHTML='Péndulos acoplados<span class="lgt">: modos normales y batidos</span>'; // en el móvil, el título corto
mcTabs([[1,'En fase'],[2,'En oposición'],[3,'Solo el 1']],()=>S.m,soltar,'Cómo se sueltan los péndulos');
mcSl(()=>({l:()=>'Masa <i>M</i>: '+S.M+' g',n:'Masa del centro, en gramos',a:30,b:60,s:10,f:10,g:()=>S.M,w:setM,hl:'m'}));
{const R=mcActs([{go:true,h:()=>IS_+'<span>Soltar</span>',on:()=>soltar()},{h:()=>(D.pa?IG_:IP_).replace('aria-hidden="true"','role="img" aria-label="'+(D.pa?'Continuar':'Parar')+'"'),on:pausa,off:()=>!D.pa&&!D.e&&!D.con},{h:()=>S.c?'<span class="lar">Guardar cinta</span><span class="cor">Guardar</span>':'<span>Medir</span> <i>L</i>',on:medir},{h:()=>IC_+(D.con?'<span>Paro</span>':'<span>Marcha</span>'),on:crono},{h:()=>'<span>A cero</span>',on:acero}]).children;R[1].classList.add('ico');R[2].classList.add('mid')}
addEventListener('keydown',e=>{if(e.code!=='Space'||e.target.closest('input[type=text],input:not([type]),select,textarea,.gate')||WIN)return;e.preventDefault();if(e.target.blur)e.target.blur();if(!e.repeat)crono()});
limpio();RECU.on=true; // de cerca, cuando ya se lee en el aparato, su recuadro se retira
// la pizarra: a la derecha de los soportes o, si ahí no cabe (en un móvil tumbado), a la izquierda, sin meterse nunca detrás de ellos; con doble clic se ve de cerca (fis_muro.js)
KEYS.piz={dbl:PIZA.cerca};tocaM(PIZA.g,'piz');viste(PIZA,{p:[[.74,.42],[-.72,.46,.25]],k:[1.05,.36],r:[.45,.36],li:()=>[[[-XV-.062,0,ZV-.02],[XV+.062,YV,.05]],[[-XV-.13,0,ZV-.13],[XV+.13,.07,ZV+.13]]]});
const API={PIZA,CR,TEC,GMA,MANS,D,HP,S:()=>S,xde,W1,W2,soltar,setM,pausa,crono,acero,puestas,wSync,applyState,HA,HB,HV,NU,ORO,POR,PES,SOI,SOD,CRO,CRG,K_,equil,YS,LB,LC,LA,LV,DG,CTA,RGG,RRE,medir,enC,cPon,cRec};
LNG.mas({'Péndulos acoplados: modos normales y batidos':'Coupled pendulums: normal modes and beats','Péndulos acoplados':'Coupled pendulums',': modos normales y batidos':': normal modes and beats','Medir':'Measure','Guardar cinta':'Put tape away','Guardar':'Put away','Cinta métrica':'Tape measure','Parar':'Pause','Continuar':'Continue','En fase':'In phase','En oposición':'Antiphase','Solo el 1':'Only 1','Masa':'Mass','Masa del centro, en gramos':'Mass at the centre, in grams','Cómo se sueltan los péndulos':'How the pendulums are released','Péndulo 1':'Pendulum 1','Péndulo 2':'Pendulum 2','La pesa del péndulo 1, de cerca':'The weight of pendulum 1, close up','La pesa del péndulo 2, de cerca':'The weight of pendulum 2, close up','Las dos pesas, de cerca, y el cronómetro':'The two weights, close up, and the stopwatch','Montaje en 3D: dos soportes grises de tres pies con varillas de acero; de los ganchos de arriba cuelgan dos péndulos iguales, cada uno con un hilo y una pesa de latón; otro hilo une los dos péndulos en forma de V y de su centro cuelga un portapesas con pesas de ranura; delante, en la mesa, un cronómetro amarillo y una cinta métrica':'3D setup: two grey three-legged stands with steel rods; two equal pendulums hang from the hooks at the top, each with a thread and a brass weight; another thread joins the two pendulums in the shape of a V, and a hanger with slotted weights hangs from its centre; in front, on the table, a yellow stopwatch and a tape measure'});LNG.ini();
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({chr:1,w0:1,cin:1});
//@@FILE dib.js
//@@FILE ayu.js
API.AYU=AYU;
