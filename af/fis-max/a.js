/* ================= parámetros del montaje ================= */
// Los valores que cambian con el código: los mismos que daba la versión anterior con cada código
const HP=COD.q('maxwell',985094330,'Y14Wpgi+jxlt5MMTO/qbh71goCD25Nr3mULZThQx5eWphr0SaLBvtASjxkmEvtIwUx4eDfNixQ6Ir0Bzdni80d4=');
paredSuave();
/* ================= dónde va cada cosa ================= */
// MO: todo el montaje, girado sobre la mesa para verlo de lado, como en la figura de la ficha: se ven los brazos de la rueda y ninguna varilla tapa a otra. En él, la barra y el eje de la rueda van según x, la rueda baja en z = 0 y lo de atrás queda en z < 0
const BET=-65*DEG,MOX=-.115,MOZ=.005,MO=new THREE.Group();MO.position.set(MOX,0,MOZ);MO.rotation.y=BET;SC.add(MO);
const r=HP.r,YS=.8600,TOP=.9850,LMAX=.6600,ZT=r+HRR,ZB=.0028,ZV=ZB-NLZ,XR=.1621,XL=XR-2*BA.l,XM=(XL+XR)/2,ZA=ZV-BA.f; // YS: altura del eje arriba del todo; TOP: altura de la barra; LMAX: hilo que se enrolla; ZT: del eje a su hilo; ZB, ZV: la barra y las varillas de delante; XM, ZA: la de atrás
/* ================= soporte: base en A, tres varillas y barra con sus nueces ================= */
const SOP=new Body(MO);baseA(SOP,MX(XM,0,ZV));varilla(SOP,XL,ZV,.0290,1.0050,.0060);varilla(SOP,XR,ZV,.0290,1.0050,.0060);varilla(SOP,XM,ZA,.0290,.9800,.0060);SOP.done();
const BAR=new Body(MO);BAR.add(lathe([[0,XL-.0420],[.0050,XL-.0420],[.0050,XR+.0400],[0,XR+.0400]],.0009,30,{cell:.02}),MP.cro,MX(0,TOP,ZB,0,0,-Math.PI/2));
nuezL(BAR,MX(XL,TOP,ZV),{a:.45,b:.35,c:2.7,d:.9});nuezL(BAR,MX(XR,TOP,ZV),{a:-.5,b:.45,c:.5,d:-1.0});tensorM(BAR,MX(.0450,TOP,ZB));
const HIV=hiloT({vuelta:1}),HI1=hiloT(),HI2=hiloT();lazoM(BAR,MX(-.0450,TOP,ZB),.0050,MF.hir);BAR.done();
/* ================= la regla y sus dos cursores ================= */
// El cero, a 10 mm de la base: el eje, arriba, queda a la altura de los 800 mm. El cursor de abajo baja con la puerta
const RX=.1195,RZ=-.1360,YR0=.0600,REA=reglaA(MO,RX,YR0,RZ),REG=new Body(MO);pieRegla(REG,MX(RX,YR0,RZ),BA.h-YR0,XM+BA.mx-RX,ZV-BA.mz-RZ);cursorA(REG,MX(RX,YS,RZ));REG.done();
const CU2=new THREE.Group();MO.add(CU2);const CUB=new Body(CU2);cursorA(CUB,MX(RX,0,RZ),true);CUB.done();
/* ================= el sujetador con disparador de cable ================= */
// Sujeta la rueda arriba: su pasador, horizontal, entra en el taladro de la llanta. La varilla que lo lleva pasa por la nuez de la varilla de atrás
const DZ=-.0634,DU=(()=>{const x=XM-NLZ-.0020,z=ZA-DZ,l=Math.hypot(x,z);return [-x/l,-z/l]})(),YD=YS-.0190,DIS=(()=>{const o=disparador(MO);for(const q of o.B.casters)if(q.material===MQ.aca)q.material=MF.caj;return o})(),aD=Math.atan2(DU[0],DU[1]);
DIS.g.matrixAutoUpdate=false;{const m=mul(MX(.0020,YS,DZ,0,aD),new THREE.Matrix4().makeBasis(V3(0,-1,0),V3(0,0,1),V3(-1,0,0)),Mm(-DS.x,-DS.h/2-DS.pin,0));DIS.g.matrix.copy(m);m.decompose(DIS.g.position,DIS.g.quaternion,DIS.g.scale);DIS.g.matrixAutoUpdate=true;DIS.g.updateMatrixWorld(true)}
const DB=new Body(MO),aL=(s,y)=>[.0020-DU[0]*s,y,DZ-DU[1]*s];{const L=Math.hypot(XM-NLZ-.0020,ZA-DZ),a=mm(DS.pin+DS.h)-.0002;DB.add(lathe([[0,-L-.0300],[.0050,-L-.0300],[.0050,-a],[0,-a]],.0009,28,{cell:.02}),MP.cro,mul(MX(.0020,YD,DZ,0,aD),AZ));nuezL(DB,MX(XM,YD,ZA,0,aD-Math.PI/2),{a:.4,b:.5,c:.4,d:.9})}
// el cable de disparo cuelga por detrás
const y0D=mm(DS.pin+DS.h)+.0150,CDI=new THREE.CatmullRomCurve3([V3(...aL(y0D-.004,YS)),V3(...aL(y0D+.010,YS)),V3(...aL(y0D+.030,YS-.010)).add(V3(.008,0,0)),V3(...aL(y0D+.042,YS-.050)).add(V3(.017,0,0)),V3(...aL(y0D+.040,YS-.110)).add(V3(.021,0,0)),V3(...aL(y0D+.032,YS-.175)).add(V3(.022,0,0))],false,'centripetal');DB.add(new THREE.TubeGeometry(CDI,80,.0019,10,false),M.cab);
const EMB=(()=>{const p=CDI.getPointAt(1),t=CDI.getTangentAt(1),q=new THREE.Quaternion().setFromUnitVectors(V3(0,1,0),t);return emboloP(DB,MO,new THREE.Matrix4().compose(p,q,V3(1,1,1)))})();DB.done();
/* ================= la rueda y su hilo ================= */
// W baja con el eje; WR gira con la rueda; WH, las vueltas de hilo, que giran con el eje
const W=new THREE.Group(),WR=new THREE.Group(),WH=new THREE.Group();MO.add(W);W.add(WR);W.add(WH);const RUB=ruedaM(WR,r);
const NVT=LMAX/(2*Math.PI*r),NVE=Math.ceil(NVT),XIN=.0450-NVE*HPS,VUE=[-1,1].map(s=>vueltasM(WH,r,s,XIN,NVE,HIV)),HL1=hiloL(MO,HI1,HRR),HL2=hiloL(MO,HI2,HRR);
/* ================= la puerta fotoeléctrica, tumbada, con su varilla y su nuez ================= */
// PUE se corre por la varilla de delante, a la derecha. El haz va según z y cruza el eje entre el hilo y el tope. La cara de la pantalla mira hacia arriba y las clavijas entran por debajo
const XH=.0560,PUE=new THREE.Group();MO.add(PUE);const SX=XH+.0856,SZ=ZV+Math.sqrt(NLP*NLP-(XR-SX)**2),ZP=SZ+.0030,LED=ledDisp(),PB=new Body(PUE),MP_=mul(MX(XH,0,ZP),new THREE.Matrix4().makeBasis(V3(0,0,-1),V3(-1,0,0),V3(0,1,0)));
PB.push(MP_);puertaF(PB,LED,{k:'pue',modo:1});clavR(PB,pfSock(PFS.mas),M.red);clavR(PB,pfSock(PFS.men),M.pla);PB.pop();
varilla(PB,SX,SZ,.0121,.1240,.0050);PB.add(ring(.0051,.0072,.0124,.0130,.0002,34),M.blk2,MX(SX,0,SZ));nuezLP(PB,[XR,ZV],[SX,SZ],.0880,{a:.5,b:.4,c:.35,d:.8});PB.done();
/* ================= el cronómetro y el calibre, en la mesa ================= */
// Tienen dos sitios: a la izquierda y, en el móvil en vertical, delante
const CRG=new THREE.Group();SC.add(CRG);const CRO=cronoM(new THREE.Matrix4(),[[-9,30],[-20,44],[-44,40],[-52,14],[-40,-4],[-46,-34],[-30,-52]]);{const g=CRO.B.g;SC.remove(g);CRG.add(g)}
/* ================= la alimentación de la puerta: los dos hilos, el conector y el cable hasta el adaptador ================= */
const ALI=new Alim(270),ADP=(()=>{const B=new Body(SC),A=adapta(B,MX(.385,0,-.120,0,-1.02)),a=A.ac,d=A.acd,z=SCN.tbl.z0;B.g.userData.noFit=true;cableAt(B,[a,d,[d[0]+.034,.0031,d[2]-.010],[d[0]+.060,.0031,d[2]-.050],[d[0]+.062,.0031,z+.050],[d[0]+.061,.0010,z-.0020],[d[0]+.060,-.0150,z-.0125],[d[0]+.060,-.0700,z-.0140],[d[0]+.060,-.3000,z-.0145]],ME_N,.0029);B.done();return {B,A}})();
// El cable siempre mide lo mismo: lo que sobra está recogido en la mesa, en dos vueltas, que se estrechan al subir la puerta. Sale por encima de ellas hacia el adaptador
let RUTA=null;ALI.c.pon=()=>CabV.prototype.pon.call(ALI.c,RUTA,{recto:true});
const RCA=.0021,LCA=1.46,CEN_=[.172,.098],herm=(a,u,b,v,n,o)=>{for(let i=1;i<=n;i++){const t=i/n,q=t*t,c=q*t,A=2*c-3*q+1,B=c-2*q+t,C=3*q-2*c,E=c-q;o.push([0,1,2].map(k=>{const x=A*a[k]+B*u[k]+C*b[k]+E*v[k];return k===1?Math.max(RCA,x):x}))}return o},larg=p=>{let l=0;for(let i=1;i<p.length;i++)l+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1],p[i][2]-p[i-1][2]);return l};
// e, d: dónde acaba el conector y hacia dónde apunta; R: radio de las vueltas. Cae por delante de la base, pasa por delante del pie de la derecha y entra en las vueltas por delante, hacia la derecha
const PTB=[-.040,.204,.998,-.06];
function rutaC(e,d,R){const [X,Z]=CEN_,g=.0044,F=4.20*Math.PI,m=66,T=ADP.A.dcd,G=ADP.A.dc,p=[e],at=a=>{const q=R-g*a/(2*Math.PI),c=Math.cos(a),n=Math.sin(a);return [X+q*n,Z+q*c,c,-n]},u=at(0),[tx,tz,ux,uz]=PTB,k=Math.max(.06,e[1]*1.25);
 herm(e,[d.x*k,d.y*k,d.z*k],[tx,RCA,tz],[ux*.26,0,uz*.26],26,p);{const w=Math.hypot(u[0]-tx,u[1]-tz);herm([tx,RCA,tz],[ux*w,0,uz*w],[u[0],RCA,u[1]],[u[2]*w,0,u[3]*w],12,p)}
 for(let i=1;i<=m;i++){const a=F*i/m,q=at(a);p.push([q[0],RCA+.0044*sst(F-.75,F,a),q[1]])}
 const o=p[p.length-1],f=at(F),w=Math.hypot(T[0]-o[0],T[2]-o[2]),n=[G[0]-T[0],G[1]-T[1],G[2]-T[2]],l=Math.hypot(...n);herm(o,[f[2]*w,.004,f[3]*w],T,n.map(x=>x/l*w*.8),12,p);p.push(G);return p}
// el conector cuelga de las dos clavijas, por debajo de la puerta
function cables(y){PUE.updateMatrixWorld(true);const q=PUE.localToWorld(V3(XH+.079,-.012-CLR-.026,ZP+.0596)),d=V3(.10,-1,.16).normalize(),c=[q.x,q.y,q.z],e=[c[0]+d.x*(CNL-.004),c[1]+d.y*(CNL-.004),c[2]+d.z*(CNL-.004)];let a=.022,b=.150;for(let i=0;i<14;i++){const m=(a+b)/2;if(larg(rutaC(e,d,m))<LCA)a=m;else b=m}RUTA=rutaC(e,d,a);ALI.pon(mul(PUE.matrixWorld,MP_),c,d,[]);cables.R=a}
// lo que se mueve: su luz y su sombra se calculan en cada fotograma
movil(PUE,CU2,WR,DIS.p,EMB.g,CAL,...ALI.todo.map(o=>o.isObject3D?o:o.g));
