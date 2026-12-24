/* ================= parámetros del montaje ================= */
// Los valores que cambian con el código: los mismos que daba la versión anterior con cada código
const HP=COD.q('pendulo',1539806946,'XqCB8myVG7fkDtKwngNrNQgX9B4k7GJKfx9c5ht0aMz6J0GJkFDESQ==');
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
const PEN=new THREE.Group();PEN.position.set(0,PY,0);SC.add(PEN);const BOL=new THREE.Group();PEN.add(BOL);const BB=new Body(BOL);bolaP(BB);BB.done();
const HIM=hiloM({c:'#4a4c4e',ro:.6,r:.00026}),HI=hiloL(PEN,HIM,.00026);
/* ================= la puerta fotoeléctrica, su varilla y su nuez ================= */
// Se corre por la varilla del soporte con la esfera. LED: lo que marca su contador; el conmutador está en la cuarta posición, la de la oscilación completa
const PUE=new THREE.Group();SC.add(PUE);const LED=ledDisp(),PB=new Body(PUE);puertaF(PB,LED,{k:'pue',per:true,modo:3});clavR(PB,pfSock(PFS.mas),M.red);clavR(PB,pfSock(PFS.men),M.pla);
const YV=-.0770;PB.add(lathe([[0,.0838],[.0050,.0838],[.0050,.1840],[0,.1840]],.0009,30,{cell:.03}),MP.cro,MX(0,YV,0,0,0,-Math.PI/2)).add(ring(.0051,.0072,.0849,.0855,.0002,34),M.blk2,MX(0,YV,0,0,0,-Math.PI/2));
nuezP(PB,MX(RX,YV-NZB,RZ,0,-Math.PI/2),MQ.nav,{a:.9,b:.55});PB.done();
/* ================= la alimentación: los dos hilos, el conector y el cable hasta el adaptador ================= */
// Dos sitios para el adaptador: a la izquierda, y, en el móvil en vertical, a la derecha, por detrás del trípode. Solo se ve uno
const ALI=new Alim(270),ADPS=[[MX(-.300,0,-.318,0,1.34),-1],[MX(.466,0,-.326,0,-1.22),1]].map(([m,s])=>{const B=new Body(SC),A=adapta(B,m),a=A.ac,d=A.acd,z=SCN.tbl.z0;B.g.userData.noFit=true;cableAt(B,[a,d,[d[0]+s*.034,.0031,d[2]-.004],[d[0]+s*.062,.0031,d[2]-.026],[d[0]+s*.070,.0031,z+.030],[d[0]+s*.068,.0010,z-.0020],[d[0]+s*.067,-.0150,z-.0125],[d[0]+s*.067,-.0700,z-.0140],[d[0]+s*.067,-.3000,z-.0145]],ME_N,.0029);B.done();return {B,A,s}});
let ADA_=ADPS[0];function coloca(t){ADA_=ADPS[t?1:0];ADPS.forEach(o=>{const v=o===ADA_;o.B.g.visible=v;o.B.g.position.y=v?0:-9;o.B.g.updateMatrixWorld(true)})}coloca(TALL);
// El cable siempre mide lo mismo: lo que sobra está recogido en la mesa, en dos vueltas; al subir la puerta se estrechan. Sale por dentro y pasa por encima de ellas hacia el adaptador
let RUTA=null;ALI.c.pon=()=>CabV.prototype.pon.call(ALI.c,RUTA,{recto:true});
const RCA=.0021,herm=(a,u,b,v,n,o)=>{for(let i=1;i<=n;i++){const t=i/n,q=t*t,c=q*t,A=2*c-3*q+1,B=c-2*q+t,C=3*q-2*c,E=c-q;o.push([0,1,2].map(k=>{const x=A*a[k]+B*u[k]+C*b[k]+E*v[k];return k===1?Math.max(RCA,x):x}))}return o},larg=p=>{let l=0;for(let i=1;i<p.length;i++)l+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1],p[i][2]-p[i-1][2]);return l};
// e, d: dónde acaba el conector y hacia dónde apunta; r: radio de las vueltas
function rutaC(e,d,r){const {A,s}=ADA_,iz=s<0,X=iz?-.158:.286,Z=iz?-.268:-.272,g=.0044,F=(iz?4.5:4.22)*Math.PI,m=66,D=A.dcd,G=A.dc,p=[e],
  // en cada ángulo, la posición y hacia dónde va: a la izquierda se entra por la derecha, hacia el fondo; a la derecha, por delante, hacia la derecha
  at=a=>{const q=r-g*a/(2*Math.PI),c=Math.cos(a),n=Math.sin(a);return iz?[X+q*c,Z-q*n,-n,-c]:[X+q*n,Z+q*c,c,-n]},u=at(0),v=Math.hypot(e[0]-u[0],e[2]-u[1])+e[1],k=.9*v+.03;
 herm(e,[d.x*k,d.y*k,d.z*k],[u[0],RCA,u[1]],[u[2]*k*.8,0,u[3]*k*.8],16,p);for(let i=1;i<=m;i++){const a=F*i/m,q=at(a);p.push([q[0],RCA+.0044*sst(F-.75,F,a),q[1]])}
 const o=p[p.length-1],f=at(F),w=Math.hypot(D[0]-o[0],D[2]-o[2]),n=[G[0]-D[0],G[1]-D[1],G[2]-D[2]],l=Math.hypot(...n);herm(o,[f[2]*w,.004,f[3]*w],D,n.map(x=>x/l*w*.8),12,p);p.push(G);return p}
function cables(y){PUE.updateMatrixWorld(true);const s=ADA_.s,ys=y-.079,h=sst(.070,.200,ys),cy=ys-.040-.052*h,co=Math.min(1,Math.max(0,cy-.0026)/CNL),si=Math.sqrt(1-co*co),u=s<0?V3(-.42,0,-.91):V3(.30,0,-.954),c=[-.0600+(s<0?-.012:.004)*(1-h),cy,-.076-.026*(1-h)],d=V3(u.x*si,-co,u.z*si),e=[c[0]+d.x*(CNL-.004),c[1]+d.y*(CNL-.004),c[2]+d.z*(CNL-.004)],LC=s<0?1.32:1.56;
 let a=.022,b=.120;for(let i=0;i<14;i++){const m=(a+b)/2;if(larg(rutaC(e,d,m))<LC)a=m;else b=m}RUTA=rutaC(e,d,a);ALI.pon(PUE.matrixWorld,c,d,[])}
// lo que se mueve: su luz y su sombra se calculan en cada fotograma
movil(PUE,BOL,...ALI.todo.map(o=>o.isObject3D?o:o.g));
