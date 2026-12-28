/* ================= parámetros del montaje ================= */
// Los valores salen del código de FAI: g, la gravedad (m/s²); dL, lo que el péndulo es más largo de lo que se lee con la cinta (m): el hilo no gira justo donde asoma, sino algo más arriba, entre las placas. Por eso la recta de T² frente a L no pasa por el origen
const HP=COD.ini('pendulo');
// El montaje es el mismo que en el Laboratorio de Física (af/fis-pen/a.js). No se toma de allí con //@@FILE porque el motor ya usa el nombre «ruta»: aquí se llama «vueltas»
// detrás, a casi un metro, la pared de baldosa blanca, y a los lados el laboratorio; y la sombra de lo que se mueve en la mesa, muy difuminada
pared();mate();mesaSuave();
/* ================= soporte: trípode azul marino, varilla de 12 mm, nuez gris y portaplacas ================= */
// El hilo sale de las placas en (0, PY, 0) y la esfera oscila según z. El haz de la puerta va según x. RX, RZ: la varilla, a la derecha y algo por detrás, para que las dos varillas horizontales queden encima una de otra
const PY=.9750,RS=.0125,RX=.1130,RZ=-NLZ,YRT=PY+HPL+.0560,SOP=new Body(SC);tripodeP(SOP,RX,RZ,-150*DEG);varilla(SOP,RX,RZ,.0200,YRT,.0060);
nuezL(SOP,MX(RX,PY+HPL,RZ));placasL(SOP,MX(0,PY,0),RX+.0330);SOP.done();
/* ================= el hilo que sobra, enrollado en la varilla del portaplacas ================= */
// Con el péndulo más corto sobra más hilo: se ven más vueltas. sobra(l): metros de hilo recogidos
const HSR=.00026,HSV=.0050+HSR,HSP=.00056,HSN=24,SOB=(()=>{const n=HSN*20,p=[],q=Math.PI/4,at=(x,r,a)=>V3(x,PY+HPL+r*Math.sin(a),r*Math.cos(a));
 // sale de entre las placas por el borde de arriba, rodea la de dentro y da las vueltas
 p.push(at(0,.0165,q),at(.0003,.0186,q),at(.0033,.0188,q),at(.0066,.0186,q),at(.0070,.0150,q),at(.0070,.0090,q));for(let i=0;i<=n;i++)p.push(at(.0074+HSP*i/20,HSV,q+i/20*2*Math.PI));
 const c=new THREE.CatmullRomCurve3(p,false,'centripetal'),g=new THREE.TubeGeometry(c,HSN*26+40,HSR,6,false),T=c.getLength(),v=2*Math.PI*HSV,B=new Body(SC);B.add(g,MF.hil).done();const L=B.casters[0].geometry.userData.lod,N=L[0][1];
 // solo se dibuja el hilo que sobra: vuelta y media, más lo recogido
 return {B,pon(s){const k=Math.round(N/6*Math.min(1,(T-(HSN-1.5)*v+s)/T))*6;for(const q of L){q[0]=0;q[1]=k}}}})();
/* ================= la esfera y su hilo ================= */
// lo que la esfera refleja de la puerta: los dos brazos y el travesaño, con las medidas de esta
{const o=MF.bol.userData.o;for(const [a,b] of[['vec3(-.0595,-.0415,0.),vec3(.0255,.0535,.0125)','vec3(-.0575,-.0410,0.),vec3(.0225,.0525,.0125)'],['vec3(.0595,-.0415,0.),vec3(.0255,.0535,.0125)','vec3(.0575,-.0410,0.),vec3(.0225,.0525,.0125)'],['vec3(0.,-.0770,0.),vec3(.0340,.0180,.0125)','vec3(0.,-.0765,0.),vec3(.0350,.0170,.0125)']])o.after=o.after.replace(a,b)}
const PEN=new THREE.Group();PEN.position.set(0,PY,0);SC.add(PEN);const BOL=new THREE.Group();PEN.add(BOL);const BB=new Body(BOL);bolaP(BB);BB.done();
const HIM=hiloM({c:'#4a4c4e',ro:.6,r:.00026}),HI=hiloL(PEN,HIM,.00026);
/* ================= la puerta fotoeléctrica, su varilla y su nuez ================= */
// Se corre por la varilla del soporte con la esfera. LED: lo que marca su contador; el conmutador está en la cuarta posición, la de la oscilación completa
const PUE=new THREE.Group();SC.add(PUE);const LED=ledDispN(),PB=new Body(PUE),PVG=puertaNV(PUE,PB,LED,{k:'pue'});PVG.modo(3);clavR(PB,pnClav(PNS.mas),MQ.frb);clavR(PB,pnClav(PNS.men),M.pla);
const YV=-.0770;PB.add(lathe([[0,.0788],[.0050,.0788],[.0050,.1840],[0,.1840]],.0009,30,{cell:.03}),MP.cro,MX(0,YV,0,0,0,-Math.PI/2)).add(ring(.0051,.0072,.0799,.0805,.0002,34),M.blk2,MX(0,YV,0,0,0,-Math.PI/2));
nuezP(PB,MX(RX,YV-NZB,RZ,0,-Math.PI/2),MQ.nav,{a:.9,b:.55});PB.done();
/* ================= la alimentación: los dos hilos, el conector y el cable hasta el adaptador ================= */
// Dos sitios para el adaptador: a la izquierda, y, en el móvil en vertical, a la derecha, por detrás del trípode. Solo se ve uno
const ALI=new AlimN(270),ADPS=[[MX(-.300,0,-.318,0,1.34),-1],[MX(.466,0,-.326,0,-1.22),1]].map(([m,s])=>{const B=new Body(SC),A=adapta(B,m),a=A.ac,d=A.acd,z=SCN.tbl.z0;B.g.userData.noFit=true;cableAt(B,[a,d,[d[0]+s*.034,.0031,d[2]-.004],[d[0]+s*.062,.0031,d[2]-.026],...porBorde(d[0]+s*.072,z,.0029)],ME_N,.0029);B.done();return {B,A,s}});
let ADA_=ADPS[0];function coloca(t){ADA_=ADPS[t?1:0];ADPS.forEach(o=>{const v=o===ADA_;o.B.g.visible=v;o.B.g.position.y=v?0:-9;o.B.g.updateMatrixWorld(true)})}coloca(TALL);
// El cable siempre mide lo mismo: lo que sobra está recogido en la mesa, en dos vueltas; al subir la puerta se estrechan. Sale por dentro y pasa por encima de ellas hacia el adaptador
let RUTA=null;ALI.c.pon=()=>CabV.prototype.pon.call(ALI.c,RUTA,{recto:true});
const RCA=.0021,herm=(a,u,b,v,n,o)=>{for(let i=1;i<=n;i++){const t=i/n,q=t*t,c=q*t,A=2*c-3*q+1,B=c-2*q+t,C=3*q-2*c,E=c-q;o.push([0,1,2].map(k=>{const x=A*a[k]+B*u[k]+C*b[k]+E*v[k];return k===1?Math.max(RCA,x):x}))}return o},larg=p=>{let l=0;for(let i=1;i<p.length;i++)l+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1],p[i][2]-p[i-1][2]);return l};
// El cable no dobla nunca de golpe: al llegar a la mesa lo hace con un radio RDO, y el conector se inclina lo justo para que quepa esa curva. Con la puerta alta cuelga derecho y el cable baja con una curva más abierta. incl(cy): lo que se inclina, con el extremo de arriba a la altura cy; reparte(p, n): n puntos igual de separados a lo largo de p
const RDO=.030,CNP=CNL-.004,incl=cy=>{const f=a=>cy-CNP*Math.sin(a)-RCA-RDO*(1-Math.cos(a));let a=0,b=Math.PI/2;if(f(b)>=0)return b;for(let i=0;i<30;i++){const m=(a+b)/2;if(f(m)>0)a=m;else b=m}return a},
 reparte=(p,n)=>{const S=[0];for(let i=1;i<p.length;i++)S.push(S[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1],p[i][2]-p[i-1][2]));const T=S[S.length-1],o=[];let k=1;for(let i=0;i<n;i++){const t=T*i/(n-1);while(k<p.length-1&&S[k]<t)k++;const w=(t-S[k-1])/Math.max(1e-9,S[k]-S[k-1]);o.push(p[k-1].map((v,q)=>v+(p[k][q]-v)*w))}return o};
// e, d: dónde acaba el conector y hacia dónde apunta; h: esa dirección, en planta; r: radio de las vueltas
function vueltas(e,d,h,r){const {A,s}=ADA_,iz=s<0,X=iz?-.158:.286,Z=iz?-.268:-.272,g=.0044,F=(iz?4.5:4.22)*Math.PI,m=66,D=A.dcd,G=A.dc,
  // en cada ángulo, la posición y hacia dónde va: a la izquierda se entra por la derecha, hacia el fondo; a la derecha, por delante, hacia la derecha
  at=a=>{const q=r-g*a/(2*Math.PI),c=Math.cos(a),n=Math.sin(a);return iz?[X+q*c,Z-q*n,-n,-c]:[X+q*n,Z+q*c,c,-n]},u=at(0),v=Math.hypot(e[0]-u[0],e[2]-u[1])+e[1],k=.9*v+.03,
  y0=e[1]-RCA,fi=Math.asin(Math.min(1,-d.y)),R=Math.min(.060,y0/Math.max(1e-6,1-Math.cos(fi))),l0=Math.max(0,y0-R*(1-Math.cos(fi)))/Math.max(.05,Math.sin(fi)),lo=[e],hi=[e];
 // con la puerta baja: recto, un arco hasta quedar tendido y, ya por la mesa, a las vueltas
 if(l0>.001)lo.push([e[0]+d.x*l0,e[1]+d.y*l0,e[2]+d.z*l0]);{const b=lo[lo.length-1];for(let i=1;i<=12;i++){const t=fi*i/12,x=R*(Math.sin(fi)-Math.sin(fi-t));lo.push([b[0]+h.x*x,Math.max(RCA,b[1]-R*(Math.cos(fi-t)-Math.cos(fi))),b[2]+h.z*x])}const q=lo[lo.length-1],w=.95*Math.hypot(q[0]-u[0],q[2]-u[1]);q[1]=RCA;herm(q,[h.x*w,0,h.z*w],[u[0],RCA,u[1]],[u[2]*w*1.35,0,u[3]*w*1.35],20,lo)}
 // con la puerta alta: de una vez, en el aire
 herm(e,[d.x*k,d.y*k,d.z*k],[u[0],RCA,u[1]],[u[2]*k*.8,0,u[3]*k*.8],32,hi);
 const w=sst(.045,.150,y0),a=reparte(lo,40),b=reparte(hi,40),p=a.map((q,i)=>q.map((v,j)=>v+(b[i][j]-v)*w));
 for(let i=1;i<=m;i++){const a=F*i/m,q=at(a);p.push([q[0],RCA+.0044*sst(F-.75,F,a),q[1]])}
 const o=p[p.length-1],f=at(F),z=Math.hypot(D[0]-o[0],D[2]-o[2]),n=[G[0]-D[0],G[1]-D[1],G[2]-D[2]],l=Math.hypot(...n);herm(o,[f[2]*z,.004,f[3]*z],D,n.map(x=>x/l*z*.8),12,p);p.push(G);return p}
function cables(y){PUE.updateMatrixWorld(true);const s=ADA_.s,ys=y-.0825,h=sst(.070,.200,ys),cy=ys-.040-.052*h,fi=incl(cy),co=Math.sin(fi),si=Math.cos(fi),u=(s<0?V3(-.42,0,-.91):V3(.30,0,-.954)).normalize(),c=[-.0600+(s<0?-.012:.004)*(1-h),cy,-.076-.026*(1-h)],d=V3(u.x*si,-co,u.z*si),e=[c[0]+d.x*CNP,c[1]+d.y*CNP,c[2]+d.z*CNP],LC=s<0?1.32:1.56;
 let a=.022,b=.120;for(let i=0;i<14;i++){const m=(a+b)/2;if(larg(vueltas(e,d,u,m))<LC)a=m;else b=m}RUTA=vueltas(e,d,u,a);ALI.pon(PUE.matrixWorld,c,d,[])}
/* ================= la cinta métrica, para medir L ================= */
// Como en el péndulo de Física. Guardada, está en la mesa (RRE: con la pantalla apaisada y en un móvil en vertical). Para medir, la caja se pone de pie en la mesa delante de la puerta y la cinta, que es de acero y se aguanta sola, sube hasta el punto de fijación (CEX: lo que sale). Las cifras miran a quien mide (CFI: su giro), y el canto de las rayas pasa a CDU del hilo. CDN: lo que va por delante. rme(e): su sitio cuando han salido e metros
const CEX=PY-CIN.l-.0003,CTA=cinta(SC,{L:CEX}),RGG=CTA.g,CFI=-.35,CDU=.0145,CDN=.031,CNZ=V3(Math.sin(CFI),0,Math.cos(CFI)),CUX=V3(Math.cos(CFI),0,-Math.sin(CFI)),RRE=[[.270,.030,.5],[.180,.035,.5]].map(([x,z,a])=>mul(MX(x,CIN.b+.0002,z,0,a),MX(0,0,0,-Math.PI/2))),RMA=new THREE.Matrix4().makeBasis(V3(0,-1,0),CUX,CNZ),rme=e=>RMA.setPosition(V3(0,CIN.l+.0003+e,0).addScaledVector(CUX,-CDU).addScaledVector(CNZ,CDN));
/* ================= la regla, para medir x ================= */
// De 30 cm y horizontal, como en la ficha: el canto graduado, a la altura del centro de la esfera, y el cero, en la vertical del punto de fijación. Va por fuera de la puerta (XRG) y sus cifras miran a quien mide. La otra mano la sujeta por el extremo, en ZRG. RGW, RGT: su ancho (mm) y su grueso (m). Guardada, está tumbada en la mesa, detrás y a la izquierda (RRG: con la pantalla apaisada y en un móvil en vertical). rre(y): su sitio, con el canto a la altura y
const RGW=26.7,RGT=.0018,XRG=-.0885,ZRG=.2900,REG=new THREE.Group();SC.add(REG);const RGB=reglaP(REG,300,RGW,RGT),RRG=[[-.250,-.455],[-.230,-.300]].map(([x,z])=>mul(MX(x,.0002,z,0,.05),MX(0,0,0,-Math.PI/2))),RGA=new THREE.Matrix4().makeBasis(V3(0,0,1),V3(0,1,0),V3(-1,0,0)),rre=y=>RGA.setPosition(XRG,y,0);
/* ================= la mano que la suelta ================= */
// La mano y su postura son las del Laboratorio de Física: coge la esfera entre el pulgar y los dos primeros dedos, desde el lado del alumno y con los dedos apuntando al péndulo; cabe entre los brazos de la puerta y, al abrirse, la esfera sale entre ellos. EJM: el eje de la pieza y el antebrazo, con el hilo vertical
const EJM=[V3(0,1,0),V3(Math.sin(MANO_PEN.az),0,Math.cos(MANO_PEN.az))],MAN=mano(SC,MANO_PEN);
//@@FILE ../fai-aco/mano.js
// la otra, la izquierda, sujeta la regla por los dos cantos: el pulgar, por arriba, y los dedos, por debajo. La postura es la de las pesas de los péndulos acoplados, que son igual de anchas
const MAR=mano(SC,MANO_ACO,true).ejes(V3(-1,0,0),V3(0,0,1));aparta([MAN],[MAR,true]);
// lo que se mueve: su luz y su sombra se calculan en cada fotograma
movil(PUE,BOL,MAN.g,RGG,REG,MAR.g,...ALI.todo.map(o=>o.isObject3D?o:o.g));
