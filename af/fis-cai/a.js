/* ================= parámetros del montaje ================= */
// Los valores que cambian con el código: los mismos que daba la versión anterior con cada código
const HP=COD.q('caida',600802605,'0HywbzMvCv2llQW/ghOL8Do6yeNRmgbFmMKrQhMFF4lnRX+N78xz8ChjR09kPbEVzagxeqZ1FTeKgzY=');
{const u=sala({k:1.02});mate();fondoS(u)}mesaSuave();
/* ================= la base, la columna con su regla y la plataforma de contacto ================= */
// MO: el aparato; su origen, el eje de la columna, en la mesa
const MO=new THREE.Group();SC.add(MO);const BAS=new Body(MO);baseC(BAS);AYZ.pon('col');columnaC(BAS);AYZ.pon('');cajaB(BAS,MX(.0890,mm(CAI.yb),0));
const SEN=new Body(MO);SEN.push(MX(0,mm(CAI.yb),0));platC(SEN,0);SEN.pop();
// las dos hembrillas y sus clavijas: la roja, delante; la negra, detrás. GIB: hacia dónde sale cada cable
const GIB=[-.85,-1.35],BOR=[1,-1].map((s,i)=>mul(MX(mm(CAI.xs),mm(CAI.yz),s*mm(CAI.zs)),MX(0,.0030,0,-Math.PI/2),MX(0,0,0,0,0,GIB[i])));for(const s of[1,-1])bornN(SEN,MX(mm(CAI.xs),mm(CAI.yz),s*mm(CAI.zs)));clavS(SEN,BOR[0],M.red);clavS(SEN,BOR[1],M.pla);BAS.done();SEN.done();
/* ================= la plataforma del electroimán ================= */
// PUP: su origen, a la altura de su borde de abajo, que es la de la parte baja de la bola sujeta.
const PUP=new THREE.Group();MO.add(PUP);const PB=new Body(PUP);platC(PB,1);AYZ.pon('ima');imanC(PB);const RCE=rcaC(PB,MX(mm(CAI.xr),mm(CAI.h),.0130,0,2.95));AYZ.pon('');PB.done(); // RCE: de dónde sale el cable, ya doblado hacia atrás
/* ================= la bola, de acero, de 20 mm ================= */
const RBO=mm(CAI.rb),BOL=new THREE.Group();MO.add(BOL);const BB=new Body(BOL);BB.add(new THREE.SphereGeometry(RBO,64,40),M.ste).done();
/* ================= el cronómetro ================= */
const CRG=new THREE.Group();SC.add(CRG);const CRN=cronC(CRG);
/* ================= los cables ================= */
// Rojo y negro, de la plataforma de contacto a los dos bornes de «PARO»; el coaxial, del electroimán a la trasera del cronómetro; y el de la alimentación, por detrás de la mesa. CLT: clavijas del cronómetro, en su panel
const CRC_=[[HEM[2],M.red,.55],[HEM[3],M.pla,.75]].map(([h,mt,a])=>{const B=new Body(CRG),m=mul(enP_(h[0],h[1],3.4),MX(0,0,0,0,0,a));clavS(B,m,mt);B.done();return m});
const RCT=(()=>{const B=new Body(CRG),e=rcaC(B,mul(CRN.rca,MX(0,0,0,0,Math.PI)),ME_N,.5);B.done();return e})();{const B=new Body(CRG),m=mul(CRN.ali,AZ);B.add(lathe([[0,-.0010],[.0046,-.0010],[.0046,.0150],[.0036,.0190],[.0026,.0260],[0,.0260]],.0005,26),ME_N,m).done()}
const LRO=new CabV(M.red,.00145,120,8),LNE=new CabV(M.gom,.00145,120,8),LAL=new CabV(ME_N,.0020,120,8),LIM=new CabV(ME_N,.0022,300,8);
const R_=.0022,herm=(a,u,b,v,n,o)=>{for(let i=1;i<=n;i++){const t=i/n,q=t*t,c=q*t,A=2*c-3*q+1,B=c-2*q+t,C=3*q-2*c,E=c-q;o.push([0,1,2].map(k=>{const x=A*a[k]+B*u[k]+C*b[k]+E*v[k];return k===1?Math.max(R_,x):x}))}return o},larg=p=>{let l=0;for(let i=1;i<p.length;i++)l+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1],p[i][2]-p[i-1][2]);return l},A3=v=>[v.x,v.y,v.z];
// Los dos hilos: salen de su clavija, pasan por encima del faldón de la base, van por la mesa y suben al panel
function hilos(){CRG.updateMatrixWorld(true);MO.updateMatrixWorld(true);[LRO,LNE].forEach((L,i)=>{const s=i?-1:1,a=V3(...CLS).applyMatrix4(BOR[i]).applyMatrix4(MO.matrixWorld),da=V3(0,-.78,.62).transformDirection(BOR[i]).transformDirection(MO.matrixWorld),m=mul(CRG.matrixWorld,CRC_[i]),b=V3(...CLS).applyMatrix4(m),db=V3(0,-.78,.62).transformDirection(m),P=(v,d,l)=>A3(v.clone().addScaledVector(d,l)),H=HIL[i];
 L.pon([P(a,da,-.003),P(a,da,.004),P(a,da,.015),...H,P(b,db,.018),P(b,db,.004),P(b,db,-.003)],{s:.010})})}
/* El coaxial mide siempre lo mismo: sube del electroimán, pasa por detrás de la columna y cae a la mesa; lo que sobra está recogido en unas vueltas, que se estrechan al subir la plataforma, y de ahí va por detrás de la base al cronómetro */
const LIL=1.98,gd=V3();let RUI=null;
function rutaI(y,R){const c=CIL,[X,Z]=c.c,g=.0050,F=c.F,m=84,E=RCE.p.clone().setY(RCE.p.y+y).applyMatrix4(MO.matrixWorld),d=RCE.d.clone().transformDirection(MO.matrixWorld),t=E.y,p=[A3(E.clone().addScaledVector(d,-.003))],Q=(x,h,z)=>A3(V3(x,0,z).applyMatrix4(MO.matrixWorld).setY(h)),h2=Math.max(t-.075,t*.60);
 // rodea la esquina de la columna y cae por detrás de ella
 herm(p[0],[d.x*.034,d.y*.034,d.z*.034],Q(-.0268,t+.0050,-.0290),[.013,-.004,-.017],8,p);herm(p[8],[.022,-.007,-.029],Q(.0020,t-.0100,-.0400),[.038,-.024,-.004],10,p); // vueltas: at(a), punto y sentido de la marcha en el ángulo a; giran hacia la derecha por delante y vuelven por detrás
 const at=a=>{const q=R-g*a/(2*Math.PI),k=c.a-a,C=Math.cos(k),S=Math.sin(k);return [X+q*C,Z+q*S,S,-C]},o0=Q(.0300,h2,-.0560),u=at(0),w=Math.hypot(u[0]-o0[0],u[1]-o0[2]),k=w+.30*o0[1],cae=[.020+.25*w,-1.7*o0[1],-.012-.10*w];
 // los dos tramos llegan a o0 y salen de él en la misma dirección: si no, el cable hacía ahí un codo
 herm(p[18],[.050,-.032,-.005],o0,cae.map(v=>v*(t-h2)*.9/(1.7*o0[1])),14,p);herm(o0,cae,[u[0],R_,u[1]],[u[2]*k,0,u[3]*k],34,p);for(let i=1;i<=m;i++){const a=F*i/m,q=at(a);p.push([q[0],R_+.0048*sst(F-.9,F,a),q[1]])}
 // de las vueltas al cronómetro, por detrás
 const f=at(F),o=p[p.length-1],G=RCT.p.clone().applyMatrix4(CRG.matrixWorld).addScaledVector(gd.copy(RCT.d).transformDirection(CRG.matrixWorld),-.003),T=G.clone().addScaledVector(gd,.010);let z=o,dz=[f[2],0,f[3]];
 for(const h of c.v){const l=Math.hypot(h[0]-z[0],h[1]-z[2]),e=[h[2],0,h[3]];herm(z,dz.map(v=>v*l),[h[0],R_,h[1]],e.map(v=>v*l),16,p);z=[h[0],R_,h[1]];dz=e}
 const l=Math.hypot(T.x-z[0],T.z-z[2]),n=Math.hypot(gd.x,gd.z);herm(z,dz.map(v=>v*l*.9),A3(T),[-gd.x/n*l*.9,Math.max(.012,-gd.y*l*.5),-gd.z/n*l*.9],22,p);p.push(A3(G));return p}
function coax(){MO.updateMatrixWorld(true);CRG.updateMatrixWorld(true);const y=PUP.position.y;let a=.018,b=.135;for(let i=0;i<14;i++){const m=(a+b)/2;if(larg(rutaI(y,m))<LIL)a=m;else b=m}RUI=rutaI(y,a);coax.R=a;LIM.pon(RUI,{recto:true})}
function alim(){const m=mul(CRG.matrixWorld,CRN.ali),a=V3(0,0,.024).applyMatrix4(m),d=V3(0,0,1).transformDirection(m),z=SCN.tbl.z0,x=ALX;LAL.pon([A3(a),A3(a.clone().addScaledVector(d,.018)),[a.x+(x-a.x)*.35,.0021,a.z+(z-a.z)*.42],...porBorde(x,z,.0019)],{s:.012})}
// Por dónde va cada cable. HIL: los dos hilos, de la base al cronómetro; CIL: centro de las vueltas del coaxial, ángulo de entrada, lo que giran (rad) y puntos de paso hasta el cronómetro [x, z, sentido]; ALX: por dónde sale de la mesa la alimentación
const HIL=[[[-.0760,.0830,.0530],[-.1000,.0560,.0820],[-.1130,.0220,.1120],[-.1220,.0010,.1420],[-.1410,-.0010,.1660],[-.1660,.0040,.1770],[-.1870,.0230,.1680]],[[-.0720,.0880,-.0010],[-.1010,.0760,.0130],[-.1220,.0440,.0360],[-.1300,.0130,.0660],[-.1335,-.0010,.0930],[-.1390,-.0010,.1190],[-.1510,.0080,.1380],[-.1660,.0290,.1455]]],CIL={c:[.112,-.205],a:1.10,F:4.85*Math.PI,v:[]},ALX=-.320;
// lo que se mueve: su luz y su sombra se calculan en cada fotograma
movil(PUP,BOL,...TEC.L.map(q=>q.g),LIM.B.g);
// se mueven juntos, y por aquí: con eso no hay que rehacer nada a mitad de camino (fis_luz.js)
BAKE.grupo=new Set([PB,BB,LIM.B]);BAKE.zona={c:V3(-.091,.38,-.095),r:.63};sombraQ(PB);leve(...TEC.L.map(q=>q.g));
/* ================= un globo de la Luna, un martillo y una pluma ================= */
const LUN=apaH('lun');lunaM(LUN);const MAR=apaH('mar');martilloM(MAR);const PLM=apaH('plm');plumaM(PLM);
