/* ================= estado y física ================= */
// El carro, sobre ruedas con rodamientos, queda en equilibrio: el dinamómetro de 2 N marca F = mg sen α y el que tira perpendicularmente al plano, N = mg cos α. α es el ángulo del deslizador más el pequeño desajuste del código
const GR=9.80,LAB={c:COD.c||''},SESV=1,AMX=60,K2=2/DT.s,K5=5/DT.s,masa=n=>{let m=HP.mc;for(let i=0;i<n;i++)m+=HP.w[i];return m},rad=a=>(a+HP.da)*DEG,XT=.1147; // XT: tope de la varilla del dinamómetro, algo más allá del final de la escala
// p: parte (0, fuerza paralela al plano; 1, perpendicular); al: ángulo del deslizador (grados); n: pesas en el carro
const initState=()=>({p:0,al:20,n:0});let S=initState();
// al: ángulo al que está el plano; x, v: alargamiento del muelle de 2 N y su rapidez; x5: el del de 5 N; a[i]: por dónde va la pesa i (0, en la mesa; 1, en el carro); t5: por dónde va el dinamómetro de 5 N (0, en la mesa; 1, enganchado); g: a qué alargamiento lo lleva quien arrastra el carro (nulo: nadie)
const D={al:20,x:0,v:0,x5:0,a:[0,0,0,0],t5:0,c2:0,c5:0,u:0,g:null};
const enP=()=>D.a.reduce((s,v)=>s+(v>=1?1:0),0),mAct=()=>{let m=HP.mc;for(let i=0;i<NP;i++)if(D.a[i]>=1)m+=HP.w[i];return m},F2=(m,a)=>m*GR*Math.sin(a),N5=(m,a)=>m*GR*Math.cos(a),quieto=()=>D.al===S.al&&D.v===0&&D.g===null&&D.a.every((v,i)=>v===(i<S.n?1:0))&&D.t5===(S.p?1:0);
function paso(dt){if(dt<=0)return true;let mv=false;
 if(D.al!==S.al){const d=S.al-D.al,q=Math.sign(d)*Math.min(Math.abs(d),Math.max(.02,Math.min(85*dt,Math.abs(d)*(1-Math.exp(-15*dt)))));D.al=Math.abs(d)<=.02?S.al:D.al+q;mv=true}
 // las pesas van y vienen de una en una, con algo de solape
 for(let i=0;i<NP;i++){const on=i<S.n,v=D.a[i],so=.60;if(on&&v<1&&(i===0||D.a[i-1]>=(v>0?0:1-so))){const w=Math.min(1,v+dt/.62);D.a[i]=i>0&&w>=1&&D.a[i-1]<1?.9999:w;mv=true}else if(!on&&v>0&&(i===NP-1||D.a[i+1]<=(v<1?1:so))){D.a[i]=Math.max(0,v-dt/.62);mv=true}}
 {const g=S.p?1:0;if(D.t5!==g){D.t5=g?Math.min(1,D.t5+dt/.95):Math.max(0,D.t5-dt/.85);mv=true}}
 // el carro cuelga del muelle de 2 N: al cambiar la carga o el ángulo, o al soltarlo después de llevarlo a otro sitio, oscila un poco y se para
 {const m=mAct(),a=rad(D.al),F=F2(m,a),me=m*1.05,c=2*.20*Math.sqrt(K2*me),n=Math.max(1,Math.ceil(dt/.003)),h=dt/n;let x=D.x,v=D.v;const xe=Math.max(0,Math.min(XT,F/K2));
  if(D.g!==null){x+=(D.g-x)*(1-Math.exp(-28*dt));if(Math.abs(x-D.g)<2e-6)x=D.g;v=(x-D.x)/dt}else for(let i=0;i<n;i++){v+=(F-K2*x-c*v)/me*h;x+=v*h;if(x<0){x=0;v=0}if(x>XT){x=XT;v=v>0?-.15*v:v;if(Math.abs(v)<.02)v=0}}
  if(D.g===null&&(Math.abs(v)<2.5e-4&&Math.abs(x-xe)<6e-6||F>K2*XT&&x>=XT-1e-6&&v===0)){x=xe;v=0}if(x!==D.x||v!==D.v)mv=true;D.x=x;D.v=v;
  const N=N5(m,a)/K5;if(D.x5!==N){D.x5=Math.abs(N-D.x5)<4e-6?N:D.x5+(N-D.x5)*(1-Math.exp(-11*dt));mv=true}}
 // los recuadros siguen al indicador con suavidad
 for(const [k,q] of[['c2',D.x],['c5',v5()]])if(D[k]!==q){D[k]=Math.abs(q-D[k])<8e-6?q:D[k]+(q-D[k])*Math.min(1,dt*9);mv=true}
 wSync();return mv}
// lo que está alargado de verdad el muelle de 5 N: nada en la mesa; al engancharlo, lo que pide N
const v5=()=>D.t5<=0?0:D.t5>=1?D.x5:D.x5*sst2(.90,1,D.t5);
/* ================= todo en su sitio ================= */
const UC0=mm(PLI.ud)-DT.g-mm(CRR.L+BAN.g),VC=mm(PLI.vl+CRR.h1+BAN.g)+.0004,arco=(a,b,t,al)=>{const s=ease(t);return a.clone().lerp(b,s).add(V3(0,al*Math.sin(Math.PI*s),0))},sst2=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)},EZ=V3(0,0,1),QP=new THREE.Quaternion(),QA=new THREE.Quaternion(),VT=V3();
// Q5: el dinamómetro de 5 N, enganchado: su eje es la normal del plano y la escala mira hacia la vista de partida (layout)
const Q5=new THREE.Quaternion();
function wSync(){const a=rad(D.al),c=Math.cos(a),s=Math.sin(a);PLA.rotation.z=a;
 // la varilla va del muñón de la base al del plano
 {const x=PLI.uv*c-PLI.vv*s-PLI.xv,y=PLI.h+PLI.uv*s+PLI.vv*c-PLI.yv,t=Math.atan2(-x,y);VAR.rotation.z=t;MUP.rotation.z=t-a}
 D.u=UC0-D.x;CAR.g.position.x=D.u;for(const q of CAR.R)q.g.rotation.z=-(D.u-UC0)/mm(CRR.rw);D2.set(D.x);
 MO.updateMatrixWorld(true);PLA.getWorldQuaternion(QP);
 for(let i=0;i<NP;i++){const g=PES_[i].g,v=D.a[i],q=SPE[i];enG([PES_[i].B],v>0);if(v<=0){g.position.copy(q.p);g.rotation.set(0,q.a,0);continue}
  const w=CRR.P[i],b=CAR.g.localToWorld(VT.set(mm(w[0]),mm(CRR.h1-CRR.p)+.0001,mm(w[1]))).clone();if(v>=1){g.position.copy(b);g.quaternion.copy(QP);continue}
  // sube de la mesa hasta encima de su pozo y baja dentro de él
  const up=V3(0,1,0).applyQuaternion(QP),e=b.clone().addScaledVector(up,.034);QA.setFromEuler(new THREE.Euler(0,q.a,0));if(v<.72){const t=v/.72;g.position.copy(arco(q.p,e,t,.050));g.quaternion.copy(QA).slerp(QP,sst2(.25,1,t))}else{const t=(v-.72)/.28;g.position.copy(e).lerp(b,t*t);g.quaternion.copy(QP)}}
 // el dinamómetro de 5 N
 {const t=D.t5;enG(D5L,t>0);const o=CAR.g.localToWorld(VT.set(0,VC-mm(PLI.vl)+DT.g+D.x5,0)).clone(),q=QP.clone().multiply(Q5);if(t<=0){D5G.position.copy(REP.p);D5G.quaternion.copy(REP.q);D5.set(0)}else if(t>=1){D5G.position.copy(o);D5G.quaternion.copy(q);D5.set(D.x5)}
  else{const up=V3(0,1,0).applyQuaternion(q),e=o.clone().addScaledVector(up,-D.x5+.012*(1-sst2(.80,.94,t))),u=cl(t/.82,0,1);D5G.quaternion.copy(REP.q).slerp(q,sst2(.05,.85,u));D5G.position.copy(REP.p).lerp(e,sst2(0,1,u)).add(V3(0,.09*Math.sin(Math.PI*sst2(0,1,u))*(1-u),.05*Math.sin(Math.PI*u)));const k=v5();D5G.position.addScaledVector(up,k);D5.set(k)}
  // en el móvil de pie el montaje está más girado: a 45° no da en la varilla ni con el plano tumbado, y la manga no apunta a quien mira
  antebrazo(TALL?45:48+20*sst2(0,60,D.al));MAN.pon(PMA,1,sst2(.22,.60,t))}
 if(AUGON)augStep()}
const sig=()=>{mcSync();invalidate()};
function setAl(v){v=cl(v,0,AMX);if(v===S.al)return;S.al=v;sig()}
function setN(v){v=Math.round(cl(v,0,NP));if(v===S.n)return;S.n=v;USO.ev('pesas');sig()}
function setP(i){if(i===S.p)return;S.p=i;USO.ev('parte-'+(i+1));sig()}
// quien arrastra el carro lo lleva por el plano; al soltarlo, vuelve a su equilibrio
function suelta(){if(D.g===null)return;D.g=null;D.v=cl(D.v,-.4,.4);USO.ev('carro');sig()}
function applyState(){D.g=null;D.al=S.al;D.a=D.a.map((_,i)=>i<S.n?1:0);D.t5=S.p?1:0;D.x=D.c2=Math.max(0,Math.min(XT,F2(masa(S.n),rad(S.al))/K2));D.v=0;D.x5=N5(masa(S.n),rad(S.al))/K5;D.c5=v5();wSync();invalidate()}
function reinicio(){const p=S.p;S=initState();S.p=p;applyState();mcSync()}
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;S={p:Math.round(f('p',0,1,0)),al:f('al',0,AMX,20),n:Math.round(f('n',0,NP,0))}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.30,.27],T:[-.30,.34],P:[-.26,.22]};
// en el móvil en vertical, el montaje va girado hacia la ventana, con el transportador casi de frente y el extremo que se levanta más cerca; las pesas y el dinamómetro de 5 N, delante
function layout(){const t=TALL,b=t?-.62:.05;box.classList.toggle('vert',t);MO.rotation.y=b;MO.position.set(t?-.270:-.330,0,t?-.235:-.045);MO.updateMatrixWorld(true);const w=(x,z)=>{const q=MO.localToWorld(V3(mm(x),0,mm(z)));return [q.x,q.z]};
 Q5.setFromAxisAngle(V3(0,1,0),V0().az-b);coloca(t?[[...w(190,112),.3],[...w(226,126),-.5],[...w(262,110),.9],[...w(298,124),-.2]]:[[...w(138,128),.3],[...w(176,142),-.5],[...w(214,126),.9],[...w(252,140),-.2]],t?[...w(330,190),b+.10]:[...w(455,150),b+.05]);wSync()}
const KEYS={pla:{grab(h){const o=PLA.getWorldPosition(V3()),n=V3(0,0,1).applyQuaternion(MO.getWorldQuaternion(new THREE.Quaternion())),p=planePt(n,h.point);if(!p)return null;const an=q=>{const v=MO.worldToLocal(q.clone());return Math.atan2(v.y-mm(PLI.h),v.x)/DEG},a0=an(p),l0=S.al;return {move(){const q=planePt(n,h.point);if(q)setAl(l0+an(q)-a0)}}},dbl:()=>[PLA.localToWorld(V3(.10,.02,.03)),.42,-.12,.20]},
 car:{grab(h){const n=EZ.clone().applyQuaternion(PLA.getWorldQuaternion(new THREE.Quaternion())),p=planePt(n,h.point);if(!p)return null;const u=q=>PLA.worldToLocal(q.clone()).x,u0=u(p),x0=D.x;return {move(){const q=planePt(n,h.point);if(q){D.g=cl(x0-(u(q)-u0),0,XT);invalidate()}},end:suelta}},dbl:()=>[CAR.g.localToWorld(V3(.01,.02,0)),.34,-.40,.45]},d2:{dbl:()=>[PLA.localToWorld(V3(mm(PLI.ud)-DT.z-D.x*.6,.034,0)),.34,-.15,.42]},d5:{tap(){setP(1)},dbl:()=>[D5G.localToWorld(V3(0,-DT.z-D.x5*.5*D.t5,0)),.34,-.22,.20]},tra:{dbl:()=>[MO.localToWorld(V3(.045,.070,.035)),.26,-.08,.10]}};
for(let i=0;i<NP;i++){tag(PES_[i].B,'w'+i);KEYS['w'+i]={des:1,tap(){setN(i<S.n?S.n-1:S.n+1)},dbl:()=>[PES_[i].g.position.clone(),.24,-.2,.42]}}
tag(PB,'pla');tag(PZ,'pla');tag(MB,'pla');tag(CAR.B,'car');for(const q of CAR.R)tag(q.B,'car');for(const [d,k,g] of[[D2,'d2',D2G],[D5,'d5',D5G]]){tag(d.B,k);tag(d.S,k);const q=new THREE.Mesh(new THREE.CylinderGeometry(DT.R+.001,DT.R+.001,DT.L,16,1).translate(0,-DT.T0-DT.L/2,0),new THREE.MeshBasicMaterial({visible:false}));q.userData={k,pick:true,noFit:true,noFis:true};g.add(q)}
tag(BAS,'tra');tag(HOJ.B,'hoj');
// la hoja, a la derecha del plano, donde se mira más desde arriba y se lee mejor; si no cabe, detrás, a la izquierda, sin que la tape el recuadro del dinamómetro de 5 N, que sale en la segunda parte
cabeH(HOJ,t=>t?[[-.20,-.73,-.05,1.2]]:[...[[.56,-.02,1.15],[.51,-.005,1.02],[.475,.01,.95],[.485,-.005,.95],[.495,-.02,.95],[.505,-.035,.95],[.47,.01,.85],[.49,-.02,.85]].map(([x,z,k])=>[x,z,-.62,k]),...[1.2,1,.85,.7].flatMap(k=>Array.from({length:12},(_,i)=>[-.50+i*.012,-.47,-.07,k]))],{mas(){if(TALL||PM())return [];const e=$('#pinV'),c=getComputedStyle(e),q=getComputedStyle($('#pinV .r3')),x=parseFloat(c.left),y=parseFloat(c.top);return [[x,y,x+parseFloat(q.width)+4,y+Math.max(parseFloat(q.minHeight)||0,Math.min(parseFloat(q.height),parseFloat(q.maxHeight)||1e4))+26]]}});
KEYS.hoj={dbl:()=>HOJ.vista()};
const HLG={pla:[PB],car:[CAR.B,...CAR.R.map(q=>q.B)]};
// el encuadre es el mismo en las dos partes y con cualquier ángulo hasta AEN: con más, el dinamómetro de 2 N ya no llega a sostener el carro con sus cuatro pesas. Si el plano está más levantado, «Vista inicial» lo tiene en cuenta
const AEN=38;for(const g of[PLA,VAR,D5G])g.userData.noFit=true;
DESK.more=()=>{const o=[],G=TALL||PM(),A=S.al>AEN+2?[0,15,30,45,S.al]:[0,10,20,30,AEN],M=A[4],q=(a,u,v,z)=>{const c=Math.cos(a),s=Math.sin(a);o.push(MO.localToWorld(V3(u*c-v*s,mm(PLI.h)+u*s+v*c,z||0)))};for(const g of A){const a=g*DEG;q(a,mm(PLI.u1),.020,.032);q(a,mm(PLI.u1),-.009,-.032);q(a,mm(PLI.ud)+.004,mm(PLI.vd))}
 if(G)for(const [g,k] of TALL?[[0,.93],[10,.93],[20,.93],[34,.93]]:[[0,.91],[15,.91],[30,.91],[M,.88]]){const a=g*DEG,t=DT.g+N5(masa(2),a)/K5;for(const e of[.4,.7,1])q(a,UC0-F2(masa(2),a)/K2,VC+t*k*e)}
 // en el portátil, los recuadros van en una franja arriba: la varilla queda por debajo, y el dinamómetro de 5 N, por debajo de los botones
 if(!G){const alto=y=>o.push(MO.localToWorld(V3(.36,y,0)));for(const g of[0,20,AEN]){const a=g*DEG,x=mm(PLI.uv)*Math.cos(a)-mm(PLI.xv),y=mm(PLI.h-PLI.yv)+mm(PLI.uv)*Math.sin(a);alto(mm(PLI.yv)+y/Math.hypot(x,y)*mm(PLI.Lv)+.125)}
  for(const g of[0,15,26,34]){const a=g*DEG;alto(mm(PLI.h)+(UC0-F2(masa(0),a)/K2)*Math.sin(a)+(VC+DT.g+N5(masa(0),a)/K5)*Math.cos(a)+.030)}
  if(S.al>AEN+2)alto(mm(PLI.h)+(mm(PLI.ud)+.004)*Math.sin(M*DEG)+.150)}
 return o};
// con el plano más levantado que AEN, otro encuadre (la vista de partida se guarda según cuántos puntos hay en DESK.extra)
MC.push(()=>{const n=S.al>AEN+2?Math.round(S.al):0;if(DESK.extra.length!==n)DESK.extra=Array(n).fill(V3(0,.02,0))});
// el panel, siempre arriba a la derecha
pisa=(f=>()=>mcBox.classList.contains('bt')||f())(pisa);cabeCol=()=>false;

/* ================= el transportador y las escalas de los dinamómetros ================= */
// Cada escala, en el sentido en que está su dinamómetro: la del rojo, casi tumbado, a lo ancho, arriba; la del azul, casi de pie, a lo alto, a la izquierda. El transportador, abajo a la izquierda
const fig=(t,el,c)=>{const g=document.createElement('figure');g.className=c||'';g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const FCL=new THREE.Color('#e9ebea'); // el fondo de los recuadros, claro también en el modo oscuro
const RZ1=rz('El transportador, junto al índice rojo','r1'),RZ2=rz('La escala del dinamómetro de 2 N, junto al indicador rojo','r2'),RZ3=rz('La escala del dinamómetro de 5 N, junto al indicador rojo','r3'),FUE=document.createElement('span');FUE.className='fue';FUE.textContent='fuera de escala';RZ2.appendChild(FUE);
const sinAG=f=>br=>{const av=AG.visible;AG.visible=PZG.visible=false;f(br);PZG.visible=true;AG.visible=av};
// el transportador, de frente: el centro del recuadro va con la punta del índice
const PIN=mkPin('pinL','','El transportador, de cerca',{cls:'lect fix',draw:sinAG(br=>{const a=rad(D.al),R=.0790,n=V3(0,0,-1).applyQuaternion(MO.getWorldQuaternion(new THREE.Quaternion()));drawOrtho(rectIn(RZ1,br,2),MO.localToWorld(V3(R*Math.cos(a)+.004,mm(PLI.h)+R*Math.sin(a),.0354)),n,V3(0,1,0),PM()||TALL?.0470:.0530,{near:.06,far:.05,bg:FCL})})});PIN.el.append(fig('Transportador (°)',RZ1,'f1'));
// una escala: g, el dinamómetro; x, por dónde va el indicador; w, lo que se ve a lo ancho del tubo (m); tu: a lo ancho del recuadro, con el cero a la derecha y las cifras derechas
const esca=(r,br,g,x,w,tu,fijo)=>{const b=rectIn(r,br,2),q=g.getWorldQuaternion(new THREE.Quaternion()),Y=V3(0,1,0).applyQuaternion(q),X=V3(-1,0,0).applyQuaternion(q),n=V3(0,0,-1).applyQuaternion(q),z=g.localToWorld(V3(0,-DT.z,0));drawOrtho(b,z.clone().addScaledVector(Y,-x),n,tu?X:Y,tu?w*b.w/Math.max(1,b.h):w,Object.assign({near:.0102,far:.0089,bg:FCL},fijo?{e:[tu?'x':'y',z]}:{}))};
const PIT=mkPin('pinT','','La escala del dinamómetro de 2 N, de cerca',{cls:'lect fix',zone:false,draw:sinAG(br=>{GI2.value=1;esca(RZ2,br,D2G,D.c2,.0196,true,true);GI2.value=0})}),PIV=mkPin('pinV','','La escala del dinamómetro de 5 N, de cerca',{cls:'lect fix',zone:false,draw:sinAG(br=>esca(RZ3,br,D5G,D.c5,.0196,false,D.t5>=.94))});
PIT.el.append(fig('Dinamómetro de 2 N',RZ2,'f2'));PIV.el.append(fig('Dinamómetro de 5 N',RZ3,'f3'));
MC.push(()=>{const p=S.p;if(PIT._p===p)return;PIT._p=p;PIT.el.style.display=p?'none':'';PIV.el.style.display=p?'':'none';invalidate()});
{const f=()=>{const o=!S.p&&F2(masa(S.n),rad(S.al))>2;if(FUE._o!==o){FUE._o=o;FUE.classList.toggle('on',o)}};MC.push(f);f()}

/* ================= las fuerzas (vista añadida: en el laboratorio no se ven) ================= */
// Roja, el peso P; sus dos partes: naranja, F, paralela al plano, y verde, N, perpendicular. Salen del carro, como en la figura de la ficha
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;SC.add(AG);RF.hide.push(AG);
const capa=(par,g,m,o)=>{const q=new THREE.Mesh(g,m);q.renderOrder=o;q.frustumCulled=false;q.raycast=()=>{};par.add(q);return q};
// Las letras tienen siempre el mismo tamaño en la pantalla; x, y: a qué lado de la punta de la flecha quedan
const LTS=[],letra=(t,col,x,y)=>{const c=canvasTex(128,128,(x,W,H)=>{x.clearRect(0,0,W,H);x.fillStyle=col;x.strokeStyle='rgba(255,255,255,.94)';x.lineWidth=13;x.lineJoin='round';x.textAlign='center';x.textBaseline='alphabetic';x.font='italic 700 92px "KaTeX_Math",Georgia,serif';x.strokeText(t,W/2,94);x.fillText(t,W/2,94)}),s=new THREE.Sprite(new THREE.SpriteMaterial({map:c,transparent:true,depthTest:false,depthWrite:false,toneMapped:false,sizeAttenuation:false}));s.center.set(x,y);s.renderOrder=13;s.raycast=()=>{};AG.add(s);LTS.push(s);return s};
const A_P=flecha(AG,'peso'),A_F=flecha(AG,'hilo'),A_N=flecha(AG,'normal'),L_P=letra('P',TINTE.peso,.98,.42),L_F=letra('F','#d98a10',.72,-.02),L_N=letra('N',TINTE.normal,.02,.42),conL=(o,l,p,d,q)=>{o.pon(p,d,q);l.visible=o.visible&&d.length()>.004;l.position.copy(p).add(d)};

function augStep(){const k=.044,r=TALL?.0024:.0018,a=rad(D.al),P=mAct()*GR,q=MO.getWorldQuaternion(new THREE.Quaternion()),t=V3(-Math.cos(a),-Math.sin(a),0).applyQuaternion(q),n=V3(Math.sin(a),-Math.cos(a),0).applyQuaternion(q),o=CAR.g.localToWorld(V3(0,.0175,0)),l=(PM()?34:40)/Math.max(200,box.clientHeight)*2*Math.tan(CAM.fov*Math.PI/360);for(const s of LTS)s.scale.set(l,l,1);
 conL(A_P,L_P,o,V3(0,-P*k,0),r);conL(A_F,L_F,o,t.clone().multiplyScalar(P*Math.sin(a)*k),r);conL(A_N,L_N,o,n.clone().multiplyScalar(P*Math.cos(a)*k),r)}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
const fm=v=>(v*1000).toFixed(1).replace('.',',');
mcSl(()=>({l:()=>'<span>Ángulo</span> α',n:'Ángulo α',a:0,b:AMX,s:.05,f:.5,g:()=>S.al,w:setAl,hl:'pla'}));
mcSl(()=>({l:()=>'Pesas de 50 g',n:'Pesas de 50 g',a:0,b:NP,s:1,f:1,g:()=>S.n,w:setN}));
const FMA=document.createElement('div');FMA.className='mdat md1';FMA.innerHTML='<span>Masa <i>m</i> (dato)</span><b></b>';mcRow().appendChild(FMA);{const b=FMA.querySelector('b');MC.push(()=>{const t=fm(masa(S.n))+' ± 0,1 g';if(b._t!==t)b.textContent=b._t=t})}
partes([['Parte I: fuerza tangencial','Tangencial'],['Parte II: fuerza normal','Normal']],()=>S.p,setP);
limpio();
RECU.on=true; // de cerca, cuando ya se lee en el aparato, su recuadro se retira
//@@FILE ayu.js
const API={AYU,HOJ,HP,D,masa,mAct,F2,N5,rad,setAl,setN,setP,suelta,wSync,applyState,quieto,enP,MO,BAS,PLA,PB,VAR,VB,MUP,MB,PZ,PZG,CAR,PES_,D2,D5,D2G,D5G,REP,SPE,MAN,GR,K2,K5,XT,PLI,CRR,BAN,DT,UC0,VC,FUE,AG,A_P,A_F,A_N};
LNG.mas({'Montaje en 3D: un plano inclinado de aluminio, articulado con su base y sujeto por una varilla vertical. Sobre sus repisas rueda un carro azul de ruedas rojas, retenido por un dinamómetro paralelo al plano; un transportador blanco, con un índice rojo, marca el ángulo. En la mesa hay cuatro pesas de 50 g y un dinamómetro de 5 N, que en la segunda parte sostiene una mano y tira del carro perpendicularmente al plano':'3D setup: an aluminium inclined plane, hinged to its base and held by a vertical rod. A blue cart with red wheels rolls on its ledges, held back by a spring scale parallel to the plane; a white protractor with a red pointer shows the angle. On the table there are four 50 g weights and a 5 N spring scale, which in the second part is held by a hand and pulls the cart perpendicular to the plane','El transportador, de cerca':'The protractor, close up','La escala del dinamómetro de 2 N, de cerca':'The 2 N spring scale, close up','La escala del dinamómetro de 5 N, de cerca':'The 5 N spring scale, close up','El transportador, junto al índice rojo':'The protractor, at the red pointer','La escala del dinamómetro de 2 N, junto al indicador rojo':'The scale of the 2 N spring scale, at the red pointer','La escala del dinamómetro de 5 N, junto al indicador rojo':'The scale of the 5 N spring scale, at the red pointer','Ángulo α':'Angle α','Bajar: Ángulo α':'Down: Angle α','Subir: Ángulo α':'Up: Angle α','Bajar: Pesas de 50 g':'Down: 50 g weights','Subir: Pesas de 50 g':'Up: 50 g weights','Plano inclinado':'Inclined plane','Parte I: fuerza tangencial':'Part I: tangential force','Parte II: fuerza normal':'Part II: normal force','Tangencial':'Tangential','Normal':'Normal','Ángulo':'Angle','Pesas de 50 g':'50 g weights','Masa':'Mass','(dato)':'(data)','Transportador (°)':'Protractor (°)','Dinamómetro de 2 N':'2 N spring scale','Dinamómetro de 5 N':'5 N spring scale','fuera de escala':'off the scale'});LNG.ini();USO.ini('plano-inclinado');
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({d5:()=>S.p===1});
// la luz de lo que se mueve, en menos puntos (fis_flu.js). Los muelles no: cambian de forma; el plano, tampoco: ya tiene los justos
pocaLuz(.006,CAR.B,...CAR.R.map(q=>q.B),VB,PZ,MB,D2.B,D5.B,...PES_.map(p=>p.B));
