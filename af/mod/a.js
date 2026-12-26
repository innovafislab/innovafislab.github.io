/* ================= el laboratorio, detrás ================= */
// detrás, una pared lisa: AZL, el giro del laboratorio con la pantalla apaisada y en un móvil en vertical, donde se ve más pared y menos ancho
const AZL=[174,154],LABO=salaH({az:AZL[+TALL],k:1.05,jx:-.62});mate();
//@@FILE gen_n.js
/* ================= el montaje, como en las fotos del 21 de abril de 2023 ================= */
// Los aparatos son los de la práctica de Física Aplicada a la Ingeniería (common/fai_vib.js). Aquí, además, el vibrador se desplaza por la mesa hasta dejar 0,600 m de cuerda, la longitud se mide con la cinta métrica y el generador tiene todos sus mandos
// XV1, XV2: hasta dónde se desplaza el vibrador (su eje). La cuerda entera, del vástago a la pesa, mide siempre lo mismo: lo que se acorta la parte horizontal lo baja la pesa. YNM: altura del nudo del que cuelga con el vibrador en XV1, lo más lejos: más arriba, la pesa tocaría la palomilla de la mordaza, y el nudo, la polea
// La cuerda va según x, a la altura YC. XP: donde se apoya en la polea; AY: altura del eje de la polea; RCU, RGA: radio de la cuerda y de la circunferencia que describe su centro en la garganta; XE: el extremo de la mesa, con su canto de goma, contra el que se apoya la mordaza; ZH: el plano del portaplacas y de la mordaza, algo por delante del de la cuerda
const YC=.1140,XP=.300,XV1=-.400,XV2=-.160,YNM=.0580,yNudo=x=>YNM-(x-XV1),RCU=COR.R,RGA=PLN.r,AY=YC-RGA,XE=TBL.x1+.0023,XRO=XE+mm(29),ZH=.0046;
// la sombra del tablero sobre lo que hay debajo acaba donde acaba la mesa
for(const b of BODIES)if(b.tapa)for(const q of b.casters){const P=q.geometry.attributes.position.array,a=TBL.x0+.02,k=(TBL.x1-.001-a)/1.1;for(let i=0;i<P.length;i+=3)P[i]=a+(P[i]+.55)*k;q.geometry.computeBoundingSphere();b.deforma(q)}
// el canto que queda al otro lado baja solo lo justo para no asomar: en esta práctica se ve la esquina de la mesa, y tres milímetros se notan
for(const m of MATS)if(m.userData.o.id==='canto')m.userData.o.vert=m.userData.o.vert.replace('transformed.y-=.003','transformed.y-=.0005');
// el perfil del canto está dado del revés en el motor (se ve su cara de dentro): de lejos no se nota, pero aquí la esquina queda a la vista
for(const b of BODIES)for(const q of b.g.children)if(q.isMesh&&q.material.userData.o&&q.material.userData.o.id==='canto'){const I=q.geometry.index.array,N=q.geometry.attributes.normal.array;for(let i=0;i<I.length;i+=3){const t=I[i];I[i]=I[i+1];I[i+1]=t}for(let i=0;i<N.length;i++)N[i]=-N[i];b.L.N.set(N,3*q.userData.v0)}
/* ================= el vibrador ================= */
// VMO se desplaza por la mesa con todo el aparato. El cuerpo (VIB) se puede girar; el vástago, no: su agujero mira siempre a la polea
const VMO=new THREE.Group(),VIB=new THREE.Group(),VAG=new THREE.Group();SC.add(VMO);VMO.add(VIB,VAG);const VBN=vibraN(VIB,.25,YC,'Vibrador'),VBO=VBN.B,EJE=VBN.eje,EJB=VBN.E;VAG.add(EJE);
/* ================= la polea, en su portaplacas, sujeto por la mordaza al extremo de la mesa ================= */
const PSO=new Body(SC),YHB=AY+mm(PLN.b-5.8);portaN(PSO,MX(XRO,YHB,ZH),2*PLN.g+.1,-38-YHB*1000);mordN(PSO,XE,ZH,SCN.edge.t*1000,1.42);PSO.done();
const PLG=new THREE.Group();PLG.position.set(XP,AY,0);SC.add(PLG);const POL=poleaN(PLG);
/* ================= la cuerda ================= */
const CU=cuerda(SC,{n:240,r:RCU,col:'#1f1f22',env:'#1d1e22',em:0,ro:.78,op:3.4,vel:.045});CU.G.position.y=YC;
// Altura de la garganta de la polea a una distancia u de su punto más alto, contada desde la cuerda en reposo: por debajo no puede pasar
const GAR=u=>u<RGA?Math.sqrt(RGA*RGA-u*u)-RGA:-1;
/* ================= el portapesas de 10 g con una pesa de 10 g: los 20 g de la ficha ================= */
// PEG: el nudo que cierra el lazo de la cuerda, con todo lo que cuelga de él; sube y baja con él. LZO: de ahí al centro del alambre del gancho, en lo más alto. El gancho se ve de lado; el lazo, de canto
const XH=XP+RGA,LZO=.0120,PEG=new THREE.Group();PEG.position.set(XH,yNudo(XV1),0);SC.add(PEG);const PEB=new Body(PEG);PEB.push(MX(0,-LZO,0,0,.25));portaF(PEB);PEB.push(MX(0,-PP.L+PP.h+.00006,0,0,.55));pesaRan(PEB,10);PEB.pop();PEB.pop();
{const r=PP.a+RCU+.00005,z=[];for(let i=0;i<=12;i++){const t=(82+196*i/12)*DEG;z.push([.0001*(i-6)/6,-LZO+r*Math.cos(t),r*Math.sin(t)])}const m=MX(0,0,0,0,.25),t=(p,n)=>PEB.add(tube(p,RCU,n,10),COR.m,m);
 // el lazo rodea el gancho por dentro y se cierra en el nudo; el cabo que sobra queda tieso, hacia fuera
 t([[0,.0004,.0003],[0,-.0026,.0011],[0,-.0068,.0016],...z,[0,-.0068,-.0016],[0,-.0026,-.0011],[0,.0004,-.0003]],96);
 {const s=.00125,p=[];for(let i=0;i<=40;i++){const a=i/40*2*Math.PI;p.push([s*(Math.sin(a)+2*Math.sin(2*a))*.36,s*(Math.cos(a)-2*Math.cos(2*a))*.36,-s*Math.sin(3*a)*.42])}t(p,90)}
 t([[-.0004,-.0002,.0002],[.0020,.0020,.0006],[.0042,.0056,.0010],[.0062,.0100,.0008],[.0074,.0144,.0002]],24)}PEB.done();
// La cuerda sigue sin cortes: llega a la polea, se ciñe a la garganta desde el punto en que es tangente a ella y baja hasta el nudo. P: puntos (x, y) de su eje, siempre los mismos en número
let YNU=yNudo(XV1);const PXC=XP,PYC=AY,COL=(()=>{const n=64,k=11,h=new THREE.BufferGeometry(),Q=new Float32Array((n+1)*k*3),J=[];for(let i=0;i<n;i++)for(let j=0;j<k-1;j++){const a=i*k+j,b=a+1;J.push(a,b,a+k,b,b+k,a+k)}const U=new Float32Array((n+1)*k*2);h.setAttribute('uv',new THREE.BufferAttribute(U,2));h.setAttribute('position',new THREE.BufferAttribute(Q,3));h.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(Q.length),3));h.setIndex(J);const q=new THREE.Mesh(h,CU.T.material);q.frustumCulled=false;q.userData.noFit=true;SC.add(q);
 const P=[];for(let i=0;i<=n;i++)P.push([0,0]);
 // YNU: altura del nudo; y1, y0: altura de la cuerda, sobre su sitio en reposo, 4 y 0 mm antes de la vertical de la polea; t: ángulo, desde esa vertical, en el que empieza a tocarla
 q.pon=(y1,y0,t)=>{P[0][0]=PXC-.004;P[0][1]=YC+y1;P[1][0]=PXC-.002;P[1][1]=YC+(y0+y1)/2;P[2][0]=PXC;P[2][1]=YC+y0;for(let i=0;i<=44;i++){const a=t+(Math.PI/2-t)*i/44;P[3+i][0]=PXC+RGA*Math.sin(a)+(i?0:1e-6);P[3+i][1]=PYC+RGA*Math.cos(a)}for(let i=1;i<=n-47;i++){P[47+i][0]=PXC+RGA;P[47+i][1]=PYC+(YNU-PYC)*i/(n-47)}
  let sl=PXC-.004;const p=h.attributes.position.array,u=h.attributes.normal.array;for(let i=0;i<=n;i++){if(i)sl+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;for(let j=0;j<k;j++){const f=j/(k-1)*6.28319,c=Math.cos(f),e=Math.sin(f),o=(i*k+j)*3;U[(i*k+j)*2]=sl;U[(i*k+j)*2+1]=j/(k-1);u[o]=nx*c;u[o+1]=ny*c;u[o+2]=e;p[o]=P[i][0]+RCU*nx*c;p[o+1]=P[i][1]+RCU*ny*c;p[o+2]=RCU*e}}h.attributes.position.needsUpdate=h.attributes.normal.needsUpdate=h.attributes.uv.needsUpdate=true};return q})();
// pesa(x): con el vibrador en x, el nudo y lo que cuelga, a su altura
function pesa(x){YNU=PEG.position.y=yNudo(x)}
/* ================= el generador de funciones ================= */
// La cuerda queda delante de todo, cerca del borde de la mesa, con la cara lisa de la canaleta de enchufes por fondo. Encima de la canaleta van el generador, en el centro, y la cinta métrica, a su derecha. ZCN: el centro de la canaleta; GXY: sitio del generador; XEN: el del enchufe, en la cara de detrás; VGI: giro del vibrador, con los bornes hacia atrás y hacia la izquierda, por donde le llegan los cables
const ZCN=-.280,GXY=[-.074,CNLT.h,ZCN],XEN=-.181,VGI=-3.0,CNB=new Body(SC);canaleta(CNB,MX(0,0,ZCN),TBL.x0+.012,TBL.x1-.012);enchufe(CNB,MX(XEN,.0425,ZCN-CNLT.z,0,Math.PI));CNB.done();CNB.g.userData.noFit=true;
const GNG=new THREE.Group();GNG.position.set(...GXY);SC.add(GNG);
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
// De la salida del generador a los bornes del vibrador: el rojo, del borne azul; el azul, del negro. Para que no queden detrás de la cuerda, van por un lado: rodean el generador por la derecha, caen por detrás de la canaleta, siguen por la mesa hasta más allá del vibrador, cruzan la canaleta por encima y le llegan por la izquierda y por detrás, sin cruzarse. El generador está enchufado en la canaleta
// Al desplazar el vibrador cambia su trazado: se calcula entero, con curvas suaves, para nueve posiciones (CBK), y entre ellas se interpola. Cada cable mide siempre lo mismo (LAR, en m; lo comprueba t/mod_beh.js), así que el sitio por el que cruza la canaleta se corre también: UCR(k, t), con t de 0 a 1 en el recorrido. WCR: lo que se tumba el rojo hacia un lado al subir por detrás de ella
// B: las clavijas del generador, con los cables; C: las del vibrador; R: el cable de la red; H: de cada cable, su malla (q) y sus formas (F)
const NCB=8,CBK=Array.from({length:NCB+1},(_,i)=>XV1+(XV2-XV1)*i/NCB),UCR=(k,t)=>-.512+.1127*t-(k?0:.0115+.0165*Math.pow(Math.max(0,1-t/.4),2)+.010*Math.max(0,t-.5)),WCR=[.099,.050,.024,.0095,.003,0,0,0,0];
// los cables no entran en la canaleta: se apoyan en su tapa, doblan en su canto redondo o bajan pegados a su cara (lib_b.js)
SCN.fuera=(p,r)=>{const R=.0100,e=r+.0002,hz=CNLT.z+.0025,s=p.z<ZCN?-1:1,qy=p.y-(CNLT.h-R),qz=Math.abs(p.z-ZCN)-(hz-R);if(p.y<-.02||qy>=R+e||qz>=R+e)return;if(qy>0&&qz>0){const d=Math.hypot(qy,qz);if(d<R+e){p.y=CNLT.h-R+qy/d*(R+e);p.z=ZCN+s*(hz-R+qz/d*(R+e))}}else if(qy>=qz)p.y=CNLT.h+e;else p.z=ZCN+s*(hz+e)};
if(HQ)VM.caR.userData.o.nocast=VM.caA.userData.o.nocast=true;const CAB=(()=>{const B=new Body(SC),C=new Body(VIB),R=new Body(SC),mg=MX(...GXY),rc=.0019,q=(m,d,y=0)=>{const p=V3(0,0,d).applyMatrix4(m);return [p.x,p.y+y,p.z]},yT=CNLT.h+rc+.0002,ZF=ZCN+CNLT.z+.0025+rc+.0002,ZR=ZCN-CNLT.z-.0025-rc-.0002,ym=rc+.0002;
 // los puntos por los que pasa. k: 0, el rojo; 1, el azul; g y bv: los bornes que une; x0: sitio del vibrador; u: x por la que cruza la canaleta; w: lo que se tumba al subir
 const linea=(k,g,bv,x0,u,w)=>{const v=mul(MX(x0,0,0,0,VGI),bv),[X,Y,Z]=q(g,CLR),xs=GXY[0]+(k?.0915:.0980),r=(xs-X)/2,zo=Z+.008,zr=k?-.3752:-.3808,P=[q(g,CLR-.003),q(g,CLR+.004,-.0006)];
  for(const t of[25,55,90,125,155])P.push([X+r-r*Math.cos(t*DEG),Y-.0010-.0225*Math.pow(t/180,1.4),zo+r*Math.sin(t*DEG)]);
  P.push([xs,.1205,Z-.004],[xs+.0004,.1162,ZF+.001],[xs+.0002,yT,ZF-.020],[xs,yT,ZCN+.020],[xs-.0003,yT,ZCN-.030],[xs,yT,ZR+.018],[xs,.1040,ZR],[xs-.0003,.0620,ZR-.0006],[xs-.0008,.0230,ZR-.0010],[xs-.0050,.0062,ZR-.0030],[xs-.0200,ym,(zr+ZR)/2-.0015],[xs-.0500,ym,zr]);
  P.push([(xs+u+w)/2,ym,zr-.0004],[u+w+.0480,ym,zr],[u+w+.0190,ym,zr*.4+ZR*.6-.0020],[u+w+.0050,.0066,ZR-.0025],[u+w*.86+.0014,.0230,ZR-.0008],[u+w*.45+.0006,.0620,ZR-.0004],[u+w*.05,.1040,ZR],[u-.0002,yT,ZR+.018],[u-.0010,yT,ZCN-.030],[u-.0022,yT,ZCN+.020],[u-.0028,yT,ZF-.018],[u-.0030,.1040,ZF],[u-.0030,.0620,ZF+.0004],[u-.0030,.0230,ZF+.0006]);
  // en la mesa: del pie de la canaleta a la clavija del vibrador, a la que llega de frente
  const d=V3(0,0,1).transformDirection(v),b=V3(...q(v,CLR+.022,-.0150)),fx=u-.0030,fz=ZF+.0008,h=k?V3(1,0,.10).normalize():V3(b.x+d.x*.06-fx,0,b.z+d.z*.06-fz).normalize(),a=V3(fx+.022*h.x,ym,fz+.022*h.z),l=a.distanceTo(b)*.40,K=new THREE.CubicBezierCurve3(a,a.clone().addScaledVector(h,l),b.clone().addScaledVector(d,k?.034:.048).add(V3(0,-.040,0)),b);
  P.push([fx+.0030*h.x,.0080,fz+.0030*h.z],[fx+.0110*h.x,ym+.0008,fz+.0110*h.z]);for(let i=0;i<=8;i++){const c=K.getPoint(i/8);P.push([c.x,Math.max(ym,c.y),c.z])}
  P.push(q(v,CLR+.008,-.0022),q(v,CLR-.003));return P};
 // La curva se recorre por tramos, para que los vértices de cada forma y los de la siguiente caigan en los mismos dobleces, y entre las dos la canaleta no se corte: SA, lo que hay del generador a la mesa; sm, el sitio en el que cruza la canaleta por segunda vez; NT: segmentos de cada tramo
 const SA=.340,NT=[92,26,132,46],n=NT.reduce((a,b)=>a+b),forma=c=>{const Q=c.points,m=Q.length-1,L=[0];let sm=0;for(let i=1;i<=m;i++){L.push(L[i-1]+Q[i].distanceTo(Q[i-1]));if(Q[i].x<-.2&&Q[i-1].z<ZCN&&Q[i].z>=ZCN)sm=L[i-1]+(ZCN-Q[i-1].z)/(Q[i].z-Q[i-1].z)*(L[i]-L[i-1])}
   const A=[0,SA,sm-.245,sm+.235,L[m]],s=i=>{let j=0;while(j<3&&i>NT[j])i-=NT[j++];return A[j]+(A[j+1]-A[j])*i/NT[j]},p=s=>{let a=0,b=m;while(b-a>1){const k=(a+b)>>1;L[k]>s?b=k:a=k}return c.getPoint((a+cl((s-L[a])/(L[b]-L[a]),0,1))/m)},D=Array.from({length:n+1},(_,i)=>p(s(i)));
   const o=new THREE.Curve();o.getPointAt=u=>D[Math.round(u*n)].clone();o.getTangentAt=u=>{const i=Math.round(u*n);return D[Math.min(n,i+1)].clone().sub(D[Math.max(0,i-1)]).normalize()};o.L=L[m];return o};
 const LAR=[],H=[[VM.roj,VM.caR],[VM.mar,VM.caA]].map(([mp,mt],k)=>{const g=mul(mg,GNN.bor[k]),bv=VBN.bor[1-k];clavR(B,g,mp);clavR(C,bv,mp);const F=CBK.map((x0,i)=>{const o=forma(relaja(new PathM(linea(k,g,bv,x0,UCR(k,i/NCB),k?.012:WCR[i]),rc+.0001),rc,{})),c=new THREE.TubeGeometry(o,n,rc,8,false);LAR.push(o.L);if(!i)B.add(c,mt);return {p:c.attributes.position.array,n:c.attributes.normal.array}});return {mt,F}});B.done();C.done();for(const h of H)h.q=B.g.children.find(m=>m.material===h.mt);
 SCN.fuera=null;enchufado(R,mul(mg,MX(-.040,.0320,-.0650,0,Math.PI)),V3(0,0,ZCN),XEN);R.done();for(const q of R.casters)q.userData.noFit=true;return {B,C,R,H,LAR}})();VIB.rotation.y=VGI;
// x: dónde está el vibrador. EJC, el eje de cada cable (el centro de cada corte de su malla, de 9 puntos), y SCB, su sombra en la canaleta y en la mesa (somc.js), que se rehace solo al cambiar de sitio
let SCB=null;const EJC=CAB.H.map(({mt,F})=>({c:{points:Array.from({length:F[0].p.length/27},()=>V3())},r:.0019,mt}));function cables(x){let ca=false;const u=cl((x-XV1)/(XV2-XV1),0,1)*NCB,i=Math.min(NCB-1,Math.floor(u)),t=u-i,{B,H}=CAB;H.forEach(({q,F},k)=>{if(q.userData.x===x)return;q.userData.x=x;ca=true;const a=F[i],b=F[i+1],P=q.geometry.attributes.position,N=q.geometry.attributes.normal;for(let j=0;j<P.array.length;j++){P.array[j]=a.p[j]+(b.p[j]-a.p[j])*t;N.array[j]=a.n[j]+(b.n[j]-a.n[j])*t}P.needsUpdate=N.needsUpdate=true;B.deforma(q);if(SCB)EJC[k].c.points.forEach((v,j)=>{const o=27*j,A=P.array;v.set((A[o]+A[o+12])/2,(A[o+1]+A[o+13])/2,(A[o+2]+A[o+14])/2)})});if(ca&&SCB)SCB(EJC)}
/* ================= la cinta métrica ================= */
// Recogida, está encima de la canaleta, a la derecha del generador (RRE: con la pantalla apaisada y en un móvil en vertical). Para medir, la caja se sujeta pasada la polea, en XCJ, y se tira del gancho, que lleva el cero, hasta pasar el vástago: X00, lo más lejos. El canto de las rayas queda al lado de la cuerda, a ZRG de ella y a su altura. x: lo que se acerca el cero a la polea desde X00 (mm)
const CTA=cinta(SC,{L:.83}),RGG=CTA.g,ZRG=.0108,X00=-.425,XCJ=.385,RRE=[.060,.085].map(x=>mul(MX(x,CNLT.h+CIN.b+.0002,ZCN+.018,0,-.10),MX(0,0,0,-Math.PI/2))),RME=x=>MX(X00+x/1000,YC-.0004,ZRG,-Math.PI/2),ESA=x=>XCJ-X00-x/1000;
// el tablero no la refleja: tan difuminada, parecía una mancha separada de ella
CTA.g.traverse(q=>{if(q.isMesh)RF.hide.push(q)});
// lo que se mueve: su sombra se calcula en cada fotograma. El vibrador, sus cables, lo que cuelga de la cuerda y la cinta se mueven poco: cuentan como fijos mientras están quietos, que da una sombra más limpia (SUEL; c.js)
const SUEL=[VIB,RGG,CAB.B.g,PEG];EJB.vib=.008;movil(EJE,KNG,SWG,...BTB.map(b=>b.g));
// la mesa, sin manchas de sombra
SCB=SOMC.vivo([supC(ZCN,-.615,.115,CNLT.z,.155),SOMC.mesa(-.615,.115,ZCN+CNLT.z+.0026,.040),SOMC.mesa(-.615,.115,TBL.z0+.0005,ZCN-CNLT.z-.0026)],{paso:COARSE?.0011:.0008,dl:.3});mesaLisa();limpiaF();reflejoLigero();alcance();
