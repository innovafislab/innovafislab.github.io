/* ================= el laboratorio, detrás ================= */
salaH({az:-80,k:1.05,jx:-.62});
//@@FILE gen_n.js
/* ================= el montaje, como en las fotos del 21 de abril de 2023 ================= */
// Los aparatos son los de la práctica de Física Aplicada a la Ingeniería (common/fai_vib.js). Aquí, además, el vibrador se desplaza por la mesa hasta dejar 0,600 m de cuerda, la longitud se mide con la cinta métrica y el generador tiene todos sus mandos
// La cuerda va según x, a la altura YC. XP: donde se apoya en la polea; AY: altura del eje de la polea; RCU, RGA: radio de la cuerda y de la circunferencia que describe su centro en la garganta; XE: el extremo de la mesa, con su canto de goma, contra el que se apoya la mordaza; ZH: el plano del portaplacas y de la mordaza, algo por delante del de la cuerda
const YC=.1140,XP=.300,RCU=COR.R,RGA=PLN.r,AY=YC-RGA,XE=TBL.x1+.0023,XRO=XE+mm(29),ZH=.0046;
// la sombra del tablero sobre lo que hay debajo acaba donde acaba la mesa
for(const b of BODIES)if(b.tapa)for(const q of b.casters){const P=q.geometry.attributes.position.array,a=TBL.x0+.02,k=(TBL.x1-.001-a)/1.1;for(let i=0;i<P.length;i+=3)P[i]=a+(P[i]+.55)*k;q.geometry.computeBoundingSphere();b.deforma(q)}
// el canto que queda al otro lado baja solo lo justo para no asomar: en esta práctica se ve la esquina de la mesa, y tres milímetros se notan
for(const m of MATS)if(m.userData.o.id==='canto')m.userData.o.vert=m.userData.o.vert.replace('transformed.y-=.003','transformed.y-=.0005');
// el perfil del canto está dado del revés en el motor (se ve su cara de dentro): de lejos no se nota, pero aquí la esquina queda a la vista
for(const b of BODIES)for(const q of b.g.children)if(q.isMesh&&q.material.userData.o&&q.material.userData.o.id==='canto'){const I=q.geometry.index.array,N=q.geometry.attributes.normal.array;for(let i=0;i<I.length;i+=3){const t=I[i];I[i]=I[i+1];I[i+1]=t}for(let i=0;i<N.length;i++)N[i]=-N[i];b.L.N.set(N,3*q.userData.v0)}
/* ================= el vibrador ================= */
// VMO se desplaza por la mesa con todo el aparato. El cuerpo (VIB) se puede girar; el vástago, no: su agujero mira siempre a la polea
const VMO=new THREE.Group(),VIB=new THREE.Group(),VAG=new THREE.Group();SC.add(VMO);VMO.add(VIB,VAG);const VBN=vibraN(VIB,.25,YC),VBO=VBN.B,EJE=VBN.eje,EJB=VBN.E;VAG.add(EJE);
/* ================= la polea, en su portaplacas, sujeto por la mordaza al extremo de la mesa ================= */
const PSO=new Body(SC),YHB=AY+mm(PLN.b-5.8);portaN(PSO,MX(XRO,YHB,ZH),2*PLN.g+.1,-38-YHB*1000);mordN(PSO,XE,ZH,SCN.edge.t*1000);PSO.done();
const PLG=new THREE.Group();PLG.position.set(XP,AY,0);SC.add(PLG);const POL=poleaN(PLG);
/* ================= la cuerda ================= */
const CU=cuerda(SC,{n:240,r:RCU,col:'#1f1f22',env:'#1d1e22',em:0,ro:.78,op:3.4,vel:.045});CU.G.position.y=YC;
// Altura de la garganta de la polea a una distancia u de su punto más alto, contada desde la cuerda en reposo: por debajo no puede pasar
const GAR=u=>u<RGA?Math.sqrt(RGA*RGA-u*u)-RGA:-1;
/* ================= el portapesas de 10 g con una pesa de 10 g: los 20 g de la ficha ================= */
// XH, YH: el centro del alambre del gancho, en lo más alto. El gancho se ve de lado; el lazo de la cuerda, de canto. YN: el nudo que cierra el lazo
const XH=XP+RGA,YH=-.0850,YN=YH+.0180,PEB=new Body(SC);PEB.push(MX(XH,YH,0,0,.25));portaF(PEB);PEB.push(MX(0,-PP.L+PP.h+.00006,0,0,.55));pesaRan(PEB,10);PEB.pop();PEB.pop();
{const r=PP.a+RCU+.00005,z=[];for(let i=0;i<=12;i++){const t=(82+196*i/12)*DEG;z.push([.0001*(i-6)/6,YH-YN+r*Math.cos(t),r*Math.sin(t)])}const m=MX(XH,YN,0,0,.25),t=(p,n)=>PEB.add(tube(p,RCU,n,10),COR.m,m);
 // el lazo rodea el gancho por dentro y se cierra en el nudo; el cabo que sobra queda tieso, hacia un lado
 t([[0,.0004,.0003],[0,-.0030,.0011],[0,-.0110,.0016],...z,[0,-.0110,-.0016],[0,-.0030,-.0011],[0,.0004,-.0003]],110);
 {const s=.00125,p=[];for(let i=0;i<=40;i++){const a=i/40*2*Math.PI;p.push([s*(Math.sin(a)+2*Math.sin(2*a))*.36,s*(Math.cos(a)-2*Math.cos(2*a))*.36,-s*Math.sin(3*a)*.42])}t(p,90)}
 t([[.0004,-.0002,.0002],[-.0022,.0024,.0006],[-.0052,.0072,.0010],[-.0080,.0128,.0008],[-.0100,.0192,.0002]],28)}PEB.done();
// La cuerda sigue sin cortes: llega a la polea, se ciñe a la garganta desde el punto en que es tangente a ella y baja hasta el nudo. P: puntos (x, y) de su eje, siempre los mismos en número
const PXC=XP,PYC=AY,COL=(()=>{const n=64,k=11,h=new THREE.BufferGeometry(),Q=new Float32Array((n+1)*k*3),J=[];for(let i=0;i<n;i++)for(let j=0;j<k-1;j++){const a=i*k+j,b=a+1;J.push(a,b,a+k,b,b+k,a+k)}const U=new Float32Array((n+1)*k*2);h.setAttribute('uv',new THREE.BufferAttribute(U,2));h.setAttribute('position',new THREE.BufferAttribute(Q,3));h.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(Q.length),3));h.setIndex(J);const q=new THREE.Mesh(h,CU.T.material);q.frustumCulled=false;q.userData.noFit=true;SC.add(q);
 const P=[];for(let i=0;i<=n;i++)P.push([0,0]);
 // y1, y0: altura de la cuerda, sobre su sitio en reposo, 4 y 0 mm antes de la vertical de la polea; t: ángulo, desde esa vertical, en el que empieza a tocarla
 q.pon=(y1,y0,t)=>{P[0][0]=PXC-.004;P[0][1]=YC+y1;P[1][0]=PXC-.002;P[1][1]=YC+(y0+y1)/2;P[2][0]=PXC;P[2][1]=YC+y0;for(let i=0;i<=44;i++){const a=t+(Math.PI/2-t)*i/44;P[3+i][0]=PXC+RGA*Math.sin(a)+(i?0:1e-6);P[3+i][1]=PYC+RGA*Math.cos(a)}for(let i=1;i<=n-47;i++){P[47+i][0]=PXC+RGA;P[47+i][1]=PYC+(YN-PYC)*i/(n-47)}
  let sl=PXC-.004;const p=h.attributes.position.array,u=h.attributes.normal.array;for(let i=0;i<=n;i++){if(i)sl+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;for(let j=0;j<k;j++){const f=j/(k-1)*6.28319,c=Math.cos(f),e=Math.sin(f),o=(i*k+j)*3;U[(i*k+j)*2]=sl;U[(i*k+j)*2+1]=j/(k-1);u[o]=nx*c;u[o+1]=ny*c;u[o+2]=e;p[o]=P[i][0]+RCU*nx*c;p[o+1]=P[i][1]+RCU*ny*c;p[o+2]=RCU*e}}h.attributes.position.needsUpdate=h.attributes.normal.needsUpdate=h.attributes.uv.needsUpdate=true};return q})();/* ================= el generador de funciones ================= */
// La cuerda queda delante de todo, con la mesa lisa por fondo. El generador va atrás, sobre una tarima que lo sube por encima de ella, en una de dos colocaciones: con la pantalla apaisada, a la izquierda del vibrador; en un móvil en vertical, donde la cuerda ocupa todo el ancho, detrás de él y más lejos.
// SIT: sitio del generador, giro del vibrador, con los bornes hacia el generador, y sitio de la cinta métrica, atrás a la derecha (x, z y giro)
const SIT=[{g:[-.530,.060,-.270],v:3.84,c:[.105,-.520,.16]},{g:[-.415,.060,-.400],v:3.29,c:[.090,-.420,.18]}];
const GNG=new THREE.Group(),TAR=new Body(GNG);SC.add(GNG);TAR.add(rbox(.2060,SIT[0].g[1],.1660,.0024,.010,3),mat('#b4c0cb',.56,0,{grain:.000008,gs:.05,cloud:.10,scr:.12,wear:.10,wcol:'#98a5b0',id:'tar'}),MX(0,-SIT[0].g[1]/2,-.0010));TAR.done();
const GNN=geneN(GNG,MX()),GEN=GNN.B,DGM=GNN.dis,KNG=GNN.kn,KNB=GNN.KB,BTB=GNN.bt;
// Lo que marca. s: «texto|cifra|onda|encendido». cifra: la que cambian las teclas, contada desde la derecha (0, las décimas), que brilla más; o −1, el modo normal: sin ceros delante y con el piloto de la forma de onda. onda: 0 senoidal, 1 triangular, 2 diente de sierra, 3 cuadrada
const DSG=new Disp(1116,240,(x,w,h,s)=>{const [t,dg,wv,on]=s.split('|'),d=+dg,v=String(Math.round(parseFloat(t.replace(',','.'))*10)),C=[...v.padStart(5,'0').slice(-5)],n0=d>=0?0:Math.min(3,5-v.length),k=12.4/52*12,Y=60,NO='rgba(0,0,0,0)',AP='rgba(255,60,50,.055)';x.fillStyle='#100506';x.fillRect(0,0,w,h);
 C.forEach((c,i)=>{const X=(6.2+13*i)*12,el=d>=0&&i===4-d,ve=+on&&i>=n0,q=el?'#ff4a42':d>=0?'#c22c2b':'#e23a35';seg7Text(x,X,Y,'8',k,AP,NO);if(ve){x.shadowColor='rgba(255,40,40,.65)';x.shadowBlur=el?16:8;seg7Text(x,X,Y,c,k,q,NO);if(el){x.shadowBlur=0;x.globalAlpha=.6;seg7Text(x,X,Y,c,k,'#ff9a86',NO);x.globalAlpha=1}}
  if(i===3){x.fillStyle=ve?q:AP;x.beginPath();x.arc(X+40.5*k,Y+50.5*k,3.5*k,0,7);x.fill()}x.shadowBlur=0});
 x.fillStyle='#eceae4';x.font='600 58px '+FONT;x.textAlign='left';x.textBaseline='alphabetic';x.fillText('Hz',70.6*12,Y+52*k);
 x.strokeStyle='#eceae4';x.lineWidth=5;x.lineJoin='round';[q=>Math.sin(q*2*Math.PI),q=>1-4*Math.abs(((q+.25)%1)-.5),null,q=>q<.5?1:-1].forEach((f,j)=>{const y=(3.6+4.25*j)*12,e=u=>85*12+u*72;x.beginPath();if(f)for(let i=0;i<=48;i++)x[i?'lineTo':'moveTo'](e(i/48),y-15*f(Math.min(.9999,i/48)));else{x.moveTo(e(0),y);x.lineTo(e(.5),y-15);x.lineTo(e(.5),y+15);x.lineTo(e(1),y)}x.stroke();const p=+on&&d<0&&j===+wv;if(p){x.shadowColor='rgba(255,60,50,.8)';x.shadowBlur=9}x.fillStyle=p?'#ff4a42':'#4a1210';x.beginPath();x.arc(83*12,y,6.5,0,7);x.fill();x.shadowBlur=0})});
DGM.material=dispMat(DSG.t);FONTS.push(()=>{const s=DSG.s;DSG.s=null;if(s)DSG.set(s)});
// detrás, el interruptor general, entre la placa y la toma de la red: su marco y su tecla, que bascula
const SWG=new THREE.Group();GNG.add(SWG);SWG.position.set(-.0093,.0320,-.0665);SWG.rotation.order='YXZ';{const B=new Body(GNG);B.add(rbox(.0226,.0148,.0026,.0008,.012,2),VM.lis,MX(-.0093,.0320,-.0658)).done()}
const SWB=new Body(SWG);SWB.add(rbox(.0190,.0112,.0052,.0010,.012,2),VM.lis,MX(0,0,-.0006));rotulo(SWB,.0170,.0080,12,(x,a,h)=>{x.fillStyle=x.strokeStyle='#e8e9e6';x.lineWidth=.55;x.beginPath();x.arc(4,h/2,1.6,0,7);x.stroke();x.fillRect(12.6,h/2-1.7,.7,3.4)},'gio',MX(0,0,.00212));SWB.done();
// a: amplitud (%); on: encendido; i, v: tecla y si está pulsada
const GN={ampl(a){KNG.rotation.z=(140-2.8*a)*DEG},enc(v){SWG.rotation.set(0,Math.PI+(v?.16:-.16),0)},pul(i,v){BTB[i].g.position.z=v?-.0022:0}};
/* ================= los cables ================= */
// De la salida del generador a los bornes del vibrador: el rojo, del borne azul; el azul, del negro, sin cruzarse. Caen por delante de la tarima y entran en el vibrador por detrás. Al desplazarlo cambia su trazado: se calcula entero, con curvas suaves, para cinco posiciones (CBK), y entre ellas se interpola. El generador, enchufado a la red
// De cada colocación, B: las clavijas del generador, con los cables; C: las del vibrador; R: el cable de la red, que se va por detrás del generador, donde no se ve; H: de cada cable, su malla (q) y sus formas (F). Solo se ven los de la que toca
const CBK=[-.330,-.3075,-.285,-.2625,-.240],CAB=SIT.map(({g:G,v:VG},t)=>{const B=new Body(SC),C=new Body(VIB),R=new Body(SC),mg=MX(...G),q=(m,d,y=0)=>{const p=V3(0,0,d).applyMatrix4(m);return [p.x,p.y+y,p.z]};
 const H=[[VM.roj,VM.caR],[VM.mar,VM.caA]].map(([mp,mt],k)=>{const g=mul(mg,GNN.bor[k]),bv=VBN.bor[1-k],[X,Y,Z]=q(g,CLR);clavR(B,g,mp);clavR(C,bv,mp);
  const linea=x0=>{const v=mul(MX(x0,0,0,0,VG),bv),e=q(v,CLR+.046);return [q(g,CLR-.003),q(g,CLR+.010,-.002),...(t?[[X-(k?0:.005),Y*.56,Z+.029],[X-(k?0:.016),.0100,Z+.042],[X*.72+e[0]*.28-(k?0:.016),.0024,Z*.62+e[2]*.38+.018],[X*.26+e[0]*.74-(k?0:.010),.0026,Z*.24+e[2]*.76]]:
    k?[[X+.004,Y*.56,Z+.024],[X*.80+e[0]*.20,.0090,Z+.030],[X*.40+e[0]*.60,.0024,e[2]*.90+(Z+.030)*.10]]:[[X,Y*.56,Z+.029],[X-.004,.0100,Z+.044],[X*.94+e[0]*.06,.0024,e[2]*.52+(Z+.044)*.48]]),q(v,CLR+.026,-.0230),q(v,CLR+.008,-.0030),q(v,CLR-.003)]},
   F=CBK.map(x0=>{const c=new THREE.TubeGeometry(relaja(new PathM(linea(x0),.0020),.0019,{}),84,.0019,9,false);if(x0===CBK[0])B.add(c,mt);return {p:c.attributes.position.array,n:c.attributes.normal.array}});return {mt,F}});B.done();C.done();for(const h of H)h.q=B.casters.find(m=>m.material===h.mt);
 cableRed(R,mul(mg,MX(-.040,.0320,-.0650,0,Math.PI)),(t?[[-.060,-.185],[-.130,-.300],[-.190,-.400]]:[[-.080,-.180],[-.210,-.310],[-.330,-.460]]).map(([x,z])=>[G[0]+x,G[2]+z]).concat([[G[0]-(t?.205:.375),TBL.z0]]));R.g.userData.noFit=true;R.done();return {B,C,R,H}});
// x: dónde está el vibrador
function cables(x){const u=cl((x-CBK[0])/(CBK[4]-CBK[0]),0,1)*4,i=Math.min(3,Math.floor(u)),t=u-i;for(const {B,H} of CAB)for(const {q,F} of H){if(q.userData.x===x)continue;q.userData.x=x;const a=F[i],b=F[i+1],P=q.geometry.attributes.position,N=q.geometry.attributes.normal;for(let j=0;j<P.array.length;j++){P.array[j]=a.p[j]+(b.p[j]-a.p[j])*t;N.array[j]=a.n[j]+(b.n[j]-a.n[j])*t}P.needsUpdate=N.needsUpdate=true;B.deforma(q)}}
function coloca(t){const {g,v}=SIT[+t];GNG.position.set(...g);VIB.rotation.y=v;CAB.forEach(({B,C,R},i)=>{const e=i===+t;for(const b of[B,C,R]){b.g.visible=e;b.g.position.y=e?0:-9;b.g.updateMatrixWorld(true)}})}coloca(TALL);
/* ================= la cinta métrica ================= */
// Recogida, está en la mesa, atrás a la derecha (RRE, en cada colocación). Para medir se lleva el cero cerca del vástago (X00) y se saca hasta pasar la polea (ESA), con el canto de las rayas al lado de la cuerda, a ZRG de ella y a su altura
const CTA=cinta(SC,{L:.80}),RGG=CTA.g,ZRG=.0108,X00=-.340,ESA=.725,RRE=SIT.map(({c:[x,z,a]})=>mul(MX(x,CIN.b+.0002,z,0,a),MX(0,0,0,-Math.PI/2))),RME=x=>MX(X00+x/1000,YC-.0004,ZRG,-Math.PI/2);
// el tablero no la refleja: tan difuminada, parecía una mancha separada de ella
CTA.g.traverse(q=>{if(q.isMesh)RF.hide.push(q)});
// lo que se mueve: su sombra se calcula en cada fotograma. El vibrador, sus cables y la cinta se mueven poco: cuentan como fijos mientras están quietos, que da una sombra más limpia (SUEL; c.js)
const SUEL=[VIB,RGG,...CAB.map(c=>c.B.g)];EJB.vib=.008;movil(EJE,KNG,SWG,...BTB.map(b=>b.g));
// la mesa, sin manchas de sombra
mesaLisa();limpiaF();reflejoLigero();alcance();
