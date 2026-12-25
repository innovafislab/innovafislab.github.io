/* ================= el montaje, como en las fotos del 21 de abril de 2023 ================= */
// Los valores salen del código de FAI: mu, masa por unidad de longitud de la cuerda (kg/m); L, longitud que vibra (m); M, masa que cuelga (kg)
const HP=COD.ini('cuerda');
// La cuerda va según x, a la altura YC. XP: donde se apoya en la polea; X0: el vástago del vibrador, a la distancia L. AY: altura del eje de la polea; RCU, RGA: radio de la cuerda y de la circunferencia que describe su centro en la garganta; XE: el extremo de la mesa, con su canto de goma, contra el que se apoya la mordaza; ZH: el plano del portaplacas y de la mordaza, algo por delante del de la cuerda
const YC=.1140,XP=.300,X0=XP-HP.L,RCU=COR.R,RGA=PLN.r,AY=YC-RGA,XE=TBL.x1+.0023,XRO=XE+mm(29),ZH=.0046;
// la sombra del tablero sobre lo que hay debajo acaba donde acaba la mesa
for(const b of BODIES)if(b.tapa)for(const q of b.casters){const P=q.geometry.attributes.position.array,a=TBL.x0+.02,k=(TBL.x1-.001-a)/1.1;for(let i=0;i<P.length;i+=3)P[i]=a+(P[i]+.55)*k;q.geometry.computeBoundingSphere();b.deforma(q)}
// el canto que queda al otro lado baja solo lo justo para no asomar: en esta práctica se ve la esquina de la mesa, y tres milímetros se notan
for(const m of MATS)if(m.userData.o.id==='canto')m.userData.o.vert=m.userData.o.vert.replace('transformed.y-=.003','transformed.y-=.0005');
// el perfil del canto está dado del revés en el motor (se ve su cara de dentro): de lejos no se nota, pero aquí la esquina queda a la vista
for(const b of BODIES)for(const q of b.g.children)if(q.isMesh&&q.material.userData.o&&q.material.userData.o.id==='canto'){const I=q.geometry.index.array,N=q.geometry.attributes.normal.array;for(let i=0;i<I.length;i+=3){const t=I[i];I[i]=I[i+1];I[i+1]=t}for(let i=0;i<N.length;i++)N[i]=-N[i];b.L.N.set(N,3*q.userData.v0)}
/* ================= el vibrador ================= */
// El cuerpo se puede girar en la mesa; el vástago, no: su agujero mira siempre a la polea
const VIB=new THREE.Group();VIB.position.x=X0;SC.add(VIB);const VBN=vibraN(VIB,.25,YC),VBO=VBN.B,EJE=VBN.eje,EJB=VBN.E;const VAG=new THREE.Group();VAG.position.x=X0;SC.add(VAG);VAG.add(EJE);
/* ================= la polea, en su portaplacas, sujeto por la mordaza al extremo de la mesa ================= */
const PSO=new Body(SC),YHB=AY+mm(PLN.b-5.8);portaN(PSO,MX(XRO,YHB,ZH),2*PLN.g+.1,-38-YHB*1000);mordN(PSO,XE,ZH,SCN.edge.t*1000);PSO.done();
const PLG=new THREE.Group();PLG.position.set(XP,AY,0);SC.add(PLG);const POL=poleaN(PLG);
/* ================= la cuerda ================= */
const CU=cuerda(SC,{n:240,r:RCU,col:'#1f1f22',env:'#2b2c31',em:0,ro:.78,op:2.1,vel:.045});CU.G.position.y=YC;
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
  let sl=PXC-.004;const p=h.attributes.position.array,u=h.attributes.normal.array;for(let i=0;i<=n;i++){if(i)sl+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;for(let j=0;j<k;j++){const f=j/(k-1)*6.28319,c=Math.cos(f),e=Math.sin(f),o=(i*k+j)*3;U[(i*k+j)*2]=sl;U[(i*k+j)*2+1]=j/(k-1);u[o]=nx*c;u[o+1]=ny*c;u[o+2]=e;p[o]=P[i][0]+RCU*nx*c;p[o+1]=P[i][1]+RCU*ny*c;p[o+2]=RCU*e}}h.attributes.position.needsUpdate=h.attributes.normal.needsUpdate=h.attributes.uv.needsUpdate=true};return q})();
/* ================= el generador de funciones y sus cables ================= */
// Dos colocaciones. En pantallas apaisadas, el generador va delante de la cuerda, de frente. En el móvil en vertical se mira la cuerda desde el lado de la polea, casi a lo largo, y el generador y los bornes del vibrador se vuelven hacia ese lado. SIT: sitio y giro del generador, y giro del vibrador
const SIT=[{g:[-.020,.150,0],v:0},{g:[.045,.165,.95],v:1.25}];
// El generador es el del motor (gen.js), el mismo de las prácticas de Acústica: con todas sus teclas y el interruptor de detrás
const GNG=new THREE.Group();SC.add(GNG);const GN=genD(GNG,MX()),GEN=GN.B,BTB=GN.bt,KNG=GN.kg,KNB=GN.kb,DGM=GN.P;
// De la salida del generador a los bornes del vibrador: el rojo, del borne azul; el azul, del negro, por fuera, sin cruzarse. El generador, enchufado a la red. Los cables de cada colocación están hechos; solo se ven unos
const CAB=SIT.map(({g:[gx,gz,ga],v:va},t)=>{const B=new Body(SC),R=new Body(SC),mg=MX(gx,0,gz,0,ga),mv=MX(X0,0,0,0,va),z=gz+GN.out[0][2]-.0030+CLR,L=(u,w,y)=>{const p=V3(u,y,w).applyMatrix4(mg);return [p.x,p.y,p.z]};
 [[VM.roj,VM.caR],[VM.mar,VM.caA]].forEach(([mp,mt],k)=>{const g=mul(mg,MX(...GN.out[k]),MX(0,0,-.0030)),v=mul(mv,VBN.bor[t?k:1-k]),q=(m,d,y=0)=>{const p=V3(0,0,d).applyMatrix4(m);return [p.x,p.y+y,p.z]},X=q(g,0)[0];clavR(B,g,mp);clavR(B,v,mp);
  cableAt(B,[q(g,CLR-.003),q(g,CLR+.010,-.002),...(t?[L(.055+k*.020,.150+k*.006,.0170),L(.072+k*.022,.161+k*.009,.0044),L(.100+k*.025,.144+k*.008,.0024),L(.113+k*.026,.096,.0024),L(.109+k*.026,.020,.0024),L(.100+k*.026,-.060,.0024),...(k?[[-.006,.0024,-.016],[X0+.246,.0024,-.044],[X0+.186,.0024,-.057]]:[[-.012,.0024,.066],[X0+.232,.0024,.084],[X0+.172,.0024,.087]])]:
   [[X-.012,.0170,z+.026+k*.007],[X-.040,.0044,z+.031+k*.011],[gx-.044,.0024,z+.031+k*.012],...(k?[[-.170,.0024,.306],[-.268,.0024,.276],[-.336,.0024,.214]]:[[-.118,.0024,.262],[-.158,.0024,.206],[-.190,.0024,.146]])]),q(v,CLR+.044,-.0440),q(v,CLR+.022,-.0190),q(v,CLR+.008,-.0030),q(v,CLR-.003)],mt,.0019)});B.done();
 {const m=mul(mg,GN.red),q=(y,z)=>{const p=V3(0,y,z).applyMatrix4(m);return [p.x,p.y,p.z]};if(!t)cableRed(R,m,[[gx-.046,.000],[gx-.070,-.060],[gx-.062,-.200],[gx-.080,-.360]]);
  // en vertical sale por el extremo izquierdo de la mesa
  else{cableRed(R,m);const x=TBL.x0,z=.190,y=.0034;cableAt(R,[q(0,.0380),q(-.0006,.0460),[-.0775,.0125,.1285],[-.098,y,.125],[-.140,y,.132],[-.220,y,.158],[-.380,y,.184],[x+.020,y,z],[x-.0040,.0024,z],[x-.0136,-.0110,z],[x-.0152,-.0600,z],[x-.0155,-.3200,z],[x-.0155,-.6480,z]],M.cab,.0032)}}R.g.userData.noFit=true;R.done();return [B,R]});
function coloca(t){const {g,v}=SIT[+t];GNG.position.set(g[0],0,g[1]);GNG.rotation.y=g[2];VIB.rotation.y=v;CAB.forEach((c,i)=>{for(const B of c){const e=i===+t;B.g.visible=e;B.g.position.y=e?0:-9;B.g.updateMatrixWorld(true)}})}coloca(TALL);
// lo que se mueve: su sombra se calcula en cada fotograma
EJB.vib=.008;movil(EJE,KNG,GN.sg,...BTB.map(b=>b.g));
// la mesa, sin manchas de sombra, y la luz de un día claro, como en las demás prácticas (mec_m2.js)
mesaLisa();revela({g:[1.028,1.012,1.007]});reflejoLigero();alcance();
