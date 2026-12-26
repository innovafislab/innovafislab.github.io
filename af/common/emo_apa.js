/* ================= aparatos de Electromagnetismo: lo común ================= */
// Copiados de las fotos de las fichas, sin marcas y con los rótulos en español. Usa phy.js (cajas, mandos, espalda) y fino.js (tornillos)
// lo negro refleja el azul de la mesa mucho menos teñido de como lo ve el motor: aquí se le quita parte del color
const GRIS='{float g=dot(radiance,vec3(.2126,.7152,.0722));radiance=mix(radiance,vec3(g),.72);}';
const ME={
 azm:mat('#242435',.48,.02,{grain:.000060,gs:.022,cloud:.16,scr:.34,wear:.20,wcol:'#53536a',id:'azm',after:'{float g=dot(radiance,vec3(.2126,.7152,.0722));radiance=mix(radiance,vec3(g),.5)*vec3(.62,.58,.74);}'}),   // caja de los aparatos: plástico azul muy oscuro, casi negro
 ala:mat('#d6d0bf',.52,0,{grain:.000044,gs:.024,cloud:.25,scr:.30}),                               // costados y espalda, crema
 gri:mat('#98a3a5',.52,0,{grain:.000036,gs:.024,cloud:.22,scr:.28}),                               // plástico gris de las bobinas
 grv:mat('#5f6d6c',.52,0,{grain:.000040,gs:.024,cloud:.22,scr:.28}),                               // plástico gris verdoso
 bla:mat('#ebeae4',.46,0,{grain:.000012,gs:.020,cloud:.2,scr:.12}),                                // cajas de conexiones, blancas
 neg:mat('#191a1c',.52,0,{grain:.000024,gs:.022,cloud:.2,scr:.22,id:'neg',after:GRIS}),                                // mandos y pomos negros
 rj:mat('#b71d20',.40,0,{grain:.000012,gs:.02,cloud:.2,scr:.15}),az:mat('#1d5fb0',.40,0,{grain:.000012,gs:.02,cloud:.2,scr:.15}),
 am:mat('#e2d32c',.40,0,{grain:.000012,gs:.02,cloud:.2,scr:.15}),ng:mat('#24272a',.42,0,{grain:.000012,gs:.02,cloud:.2,scr:.15}),ve:mat('#2f8d4d',.42,0,{grain:.000012,gs:.02,cloud:.2,scr:.15}),
 // cables de silicona: mate, con un brillo suave y desigual
 crj:mat('#b31c20',.52,0,{grain:.000010,gs:.02,cloud:.30,dust:.03}),caz:mat('#1b59a6',.52,0,{grain:.000010,gs:.02,cloud:.30,dust:.03}),cam:mat('#dccb34',.50,0,{grain:.000010,gs:.02,cloud:.30,dust:.03}),cng:mat('#222528',.52,0,{grain:.000010,gs:.02,cloud:.30,dust:.03}),cve:mat('#2a8247',.52,0,{grain:.000010,gs:.02,cloud:.30,dust:.03})};
const CLC={r:[ME.rj,ME.crj],b:[ME.az,ME.caz],y:[ME.am,ME.cam],k:[ME.ng,ME.cng],g:[ME.ve,ME.cve],s:[M.gry,mat('#8f9598',.50,0,{grain:.000010,gs:.02,cloud:.30,dust:.03})],n:[M.pla,M.cab]}; // s: el cable gris de una sonda; n: el negro de la red
// pieza viva del cuerpo B (emo_m2.js); donde no las hay, se dibuja sin más
const vivaE=(B,o,f)=>{B.viva?B.viva(o,f):f();return B};
const hacia=(m,x,y,z)=>V3(x,y,z).applyMatrix4(m),rumbo=(m,x,y,z)=>V3(x,y,z).transformDirection(m);
/* ----- clavija de 4 mm, apilable, con la salida del cable acodada, como las de las fotos: el eje z de m sale de la hembrilla; a, hacia dónde sale el cable en el plano del panel (grados: 0 a la derecha, 90 arriba) -----
   Devuelve la salida del cable {p, d} y m: la hembrilla de su espalda, donde se enchufa otra */
const CLH=.0300,CLP=[.0108,.0268],CLD=[.79,.61]; // alto de la clavija; salida del cable (lateral, altura) y su dirección
const G_CLA=(()=>{const s=new THREE.Shape(),q=[[-4.1,.2],[4.1,.2],[4.1,3.6],[5.6,9.4],[5.6,30],[-5.0,30],[-5.0,9.4],[-4.1,6.0]],n=q.length,f=[.6,.6,1.2,1.6,1.4,1.4,1.6,1.2];q.forEach((b,i)=>{const a=q[(i+n-1)%n],c=q[(i+1)%n],t=u=>{const l=Math.hypot(u[0]-b[0],u[1]-b[1]),k=Math.min(f[i],l*.45)/l;return [mm(b[0]+(u[0]-b[0])*k),mm(b[1]+(u[1]-b[1])*k)]},A=t(a),C=t(c);i?s.lineTo(...A):s.moveTo(...A);s.quadraticCurveTo(mm(b[0]),mm(b[1]),...C)});s.closePath();const h=.0013;
 return crease(new THREE.ExtrudeGeometry(s,{depth:.0096-2*h,bevelEnabled:true,bevelThickness:h,bevelSize:h,bevelOffset:-h,bevelSegments:2,curveSegments:3}).translate(0,0,h-.0048),36).rotateX(Math.PI/2).scale(1,-1,1)})();
const G_CLR=lathe([[0,-.0075],[.0040,-.0075],[.0040,-.0010],[.0035,.0002],[.0035,.0016],[.0039,.0020],[.0039,.0032],[.0033,.0036],[.0033,.0050],[.0036,.0054],[.0036,.0064],[.0029,.0070],[0,.0070]],.0003,14),G_CLS=ring(.0021,.0036,-.0004,.0002,.0002,16);
const clav=(B,m,c,a=0)=>{const mt=CLC[c][0],q=mul(m,MX(0,0,0,0,0,a*DEG)),u=Math.atan2(CLD[0],CLD[1]);B.add(G_CLA,mt,q).add(G_CLR,mt,mul(q,MX(CLP[0]-CLD[0]*.0062,0,CLP[1]-CLD[1]*.0062),MX(0,0,0,0,u),AZ)).add(G_CLS,M.nik,mul(q,MX(0,0,CLH),AZ)).add(G_HOLE,M.blk2,mul(q,MX(0,0,CLH-.0001),AZ));
 return {p:hacia(q,CLP[0],0,CLP[1]),d:rumbo(q,CLD[0],0,CLD[1]),m:mul(m,MX(0,0,CLH)),c}};
// espiga de una clavija que se ve suelta: 19 mm de latón niquelado, con su lámina de muelle; la punta queda a ESPL por debajo de m
const ESPL=.0190,G_ESP=lathe([[0,-ESPL],[.0011,-ESPL],[.0018,-ESPL+.0012],[.00190,-.0158],[.00215,-.0110],[.00215,-.0086],[.00190,-.0040],[.0019,.0004],[0,.0004]],.0005,22),espiga=(B,m)=>B.add(G_ESP,M.nik,mul(m,AZ));
const enM=(F,e)=>({p:e.p.clone().applyMatrix4(F),d:e.d.clone().transformDirection(F),m:mul(F,e.m),c:e.c}); // la misma salida, vista desde fuera del marco F
/* ----- cable entre dos salidas: sale recto de cada clavija, cae y se tiende en la mesa pasando por v ([x, z] en la mesa, o [x, y, z]). Devuelve el trazado, para la corriente que se dibuja encima ----- */
const CABR=.00185;
const cabE=(B,p,mt,r=CABR,o={})=>{const c=relaja(new PathM(p,o.libre?0:r+.0001),r,o),L=c.getLength();B.add(new THREE.TubeGeometry(c,Math.min(420,Math.max(48,Math.round(L/.0034))),r,o.k||10,false),mt);c.L=L;c.r=r;return c};
// la curva entre dos salidas A y Z ({p, d}). o.k, o.k2: lo que sale recto de cada una; o.q, o.h: como en tendido, si no hay puntos de paso; o.s: radio con el que se suaviza
function cabC(A,Z,v,o={}){const r=o.r||CABR,P=q=>[q.x,q.y,q.z],k=o.k??.014,k2=o.k2??k,f=(E,l)=>P(E.p.clone().addScaledVector(E.d,l)),S=Object.assign({s:.016},o);let w;
 if(v)w=v.map(q=>q.length===2?[q[0],r+.0002,q[1]]:q);else{const a=E=>{const h=V3(E.d.x,0,E.d.z);return h.lengthSq()>1e-4?h.normalize():V3()};w=tendido(A.p.clone().addScaledVector(A.d,k),a(A),Z.p.clone().addScaledVector(Z.d,k2),a(Z),o.q,r+.0002,o.h||.05).slice(1,-1)}
 return relaja(new PathM([f(A,-.004),P(A.p),...(v?[f(A,k)]:[]),...w,...(v?[f(Z,k2)]:[]),P(Z.p),f(Z,-.004)],o.libre?0:r+.0001),r,S)}
function cabo(B,A,Z,v,o={}){const r=o.r||CABR,c=cabC(A,Z,v,o),L=c.getLength();B.add(new THREE.TubeGeometry(c,Math.min(420,Math.max(48,Math.round(L/.0034))),r,o.kr||10,false),o.mt||CLC[A.c||Z.c][1]);c.L=L;c.r=r;return c}
/* ----- hembrilla de panel: aro de color con su tuerca, y el hueco metálico ----- */
const G_HB=lathe([[.0068,0],[.0068,.0016],[.0060,.0026],[.0044,.0026],[.0040,.0020],[.0022,.0018],[.0022,-.0008]],.0004,24);
const SKC={r:mat('#9c1916',.32,0,{cloud:.2,id:'skr'}),b:mat('#1b4a93',.32,0,{cloud:.2,id:'skb'}),y:mat('#dcb31c',.34,0,{cloud:.2,id:'sky'}),k:mat('#1c1e21',.34,0,{cloud:.2,id:'skk'}),g:mat('#287d3f',.34,0,{cloud:.2,id:'skg'})};
const hemb=(B,m,c)=>B.add(G_HB,SKC[c],mul(m,AZ)).add(ring(.0020,.0026,-.0006,.0021,.0002,14),M.nik,mul(m,AZ)).add(lathe([[.0021,.0004],[0,.0004]],.0001,16),M.blk2,mul(m,AZ));
/* ----- caja de sobremesa de los aparatos del laboratorio, con el frente marfil hundido en su marco -----
   Origen: borde de abajo del frente, en el centro; z = 0 es la cara del panel */
const rrS=(p,x0,y0,x1,y1,r)=>{p.moveTo(x0+r,y0);p.lineTo(x1-r,y0);p.quadraticCurveTo(x1,y0,x1,y0+r);p.lineTo(x1,y1-r);p.quadraticCurveTo(x1,y1,x1-r,y1);p.lineTo(x0+r,y1);p.quadraticCurveTo(x0,y1,x0,y1-r);p.lineTo(x0,y0+r);p.quadraticCurveTo(x0,y0,x0+r,y0);return p};
const marcoG=(W,H,x0,y0,x1,y1,re,ri,d,b)=>{const s=rrS(new THREE.Shape(),-W/2,0,W/2,H,re);s.holes.push(rrS(new THREE.Path(),x0,y0,x1,y1,ri));return crease(new THREE.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:3,curveSegments:5}).translate(0,0,b),40)};
// lámina de w × h (cara a +z) con filas de vértices muy cerca del borde: la sombra del marco se queda en el borde
const panG=(w,h,c=.013)=>{const ax=L=>{const a=L/2,o=[-a,-a+.0006,-a+.0028,-a+.0075],n=Math.max(1,Math.round((L-.015)/c));for(let i=1;i<n;i++)o.push(-a+.0075+(L-.015)*i/n);o.push(a-.0075,a-.0028,a-.0006,a);return o},X=ax(w),Y=ax(h),P=[],N=[],U=[],I=[],m=Y.length;for(const x of X)for(const y of Y){P.push(x,y,0);N.push(0,0,1);U.push(x/w+.5,y/h+.5)}for(let i=0;i<X.length-1;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+m;I.push(a,b,a+1,b,b+1,a+1)}return geo(P,N,I,U)};
const PIX=.0100,PIB=.0140,PIT=.0110; // margen del panel a los lados, abajo y arriba
// parte por la mitad los lados de los triángulos que miden más de L: así una chapa recortada tiene puntos de sobra donde la luz cambia
const fina=(g,L)=>{const P=Array.from(g.attributes.position.array),N=Array.from(g.attributes.normal.array),U=Array.from(g.attributes.uv.array),d=(a,b)=>Math.hypot(P[3*a]-P[3*b],P[3*a+1]-P[3*b+1],P[3*a+2]-P[3*b+2])>L;let I=Array.from(g.index.array);
 for(let it=0;it<8;it++){const M=new Map(),o=[];let c=0;const m=(a,b)=>{const k=a<b?a*1048576+b:b*1048576+a;let i=M.get(k);if(i===undefined){i=P.length/3;M.set(k,i);const n=[0,1,2].map(j=>N[3*a+j]+N[3*b+j]),l=Math.hypot(...n)||1;for(let j=0;j<3;j++){P.push((P[3*a+j]+P[3*b+j])/2);N.push(n[j]/l)}U.push((U[2*a]+U[2*b])/2,(U[2*a+1]+U[2*b+1])/2)}return i};
  for(let i=0;i<I.length;i+=3){let a=I[i],b=I[i+1],e=I[i+2],x=d(a,b),y=d(b,e),z=d(e,a);const n=x+y+z;if(!n){o.push(a,b,e);continue}c++;
   if(n===3){const p=m(a,b),q=m(b,e),r=m(e,a);o.push(a,p,r,p,b,q,r,q,e,p,q,r);continue}
   if(n===2){if(!x)[a,b,e]=[b,e,a];else if(!y)[a,b,e]=[e,a,b];const p=m(a,b),q=m(b,e);o.push(p,b,q,a,p,q,a,q,e);continue}
   if(y)[a,b,e]=[b,e,a];else if(z)[a,b,e]=[e,a,b];const p=m(a,b);o.push(a,p,e,p,b,e)}
  I=o;if(!c)break}
 const q=geo(P,N,I,U);return q};
// chapa de contorno s (THREE.Shape), de grueso t, con los cantos matados (b); la cara de fuera mira a +z y está en z = t
const plancha=(s,t,b=.0004,L=.013,sg=2)=>fina(crease(new THREE.ExtrudeGeometry(s,{depth:t-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:sg,curveSegments:5}).translate(0,0,b),36),L);
const ranura=(x,y0,y1,w)=>{const p=new THREE.Path(),r=w/2;p.moveTo(x-r,y0+r);p.absarc(x,y0+r,r,Math.PI,2*Math.PI,false);p.lineTo(x+r,y1-r);p.absarc(x,y1-r,r,0,Math.PI,false);p.closePath();return p};
// tira de ancho w (en x, centrada) cuyo perfil es P, una lista de puntos [profundidad, altura]: la profundidad va hacia −z. b: canto matado a los dos lados; n: tramos a lo ancho
const tiraP=(P,w,b=.0004,n=1)=>{const s=new THREE.Shape();P.forEach((q,i)=>s[i?'lineTo':'moveTo'](q[0],q[1]));s.closePath();return crease(new THREE.ExtrudeGeometry(s,{depth:w-2*b,steps:n,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:1,curveSegments:4}).translate(0,0,b-w/2),34).applyMatrix4(new THREE.Matrix4().makeBasis(V3(0,0,-1),V3(0,1,0),V3(1,0,0)))};
// pasos de no más de p entre a y b
const pasosE=(a,b,p)=>{const n=Math.max(1,Math.round(Math.abs(b-a)/p));return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)};
// lámina horizontal que mira hacia arriba: x de x0 a x1, profundidad de z0 a z1
const losaE=(x0,x1,z0,z1,p=.012)=>{const X=pasosE(x0,x1,p),Z=pasosE(z0,z1,p),P=[],N=[],U=[],I=[],m=Z.length;for(const x of X)for(const z of Z){P.push(x,0,-z);N.push(0,1,0);U.push(x,z)}for(let i=0;i<X.length-1;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+m;I.push(a,b,a+1,b,b+1,a+1)}return geo(P,N,I,U)};
// relleno que redondea el final de una ranura de ancho w
const G_PUN=(()=>{const h=.0023,s=new THREE.Shape();s.moveTo(-h,0);s.lineTo(h,0);s.lineTo(h,h);s.absarc(0,h,h,0,-Math.PI,true);s.closePath();return crease(new THREE.ExtrudeGeometry(s,{depth:.0026,bevelEnabled:false,curveSegments:8}),36).rotateX(-Math.PI/2).translate(0,-.0026,0)})();
/* tapa ranurada: x, medio ancho; z0…z1, fondo; F: [z, z] de la fila de delante (null, si no la lleva); l: lo que entran las ranuras de atrás; b: lo que bajan por la espalda; h: alto de los costados y de la espalda; hu: huecos de la tapa que se dejan sin tapar, [[x0, x1, z0, z1]…] */
const RPS=.0092,RWD=.0046;
function tapaR(B,c,x,z0,z1,F,l,b,h,hu,AB=ABI){const r=.0022,t=.0026,q=.0110,xi=x-q,W=RWD/2,ed=[],T=(X0,X1,a,e)=>B.add(losaE(X0,X1,a,e),c),zr=z1-l,hz=[z0,...(F||[]),...(hu?hu.z:[]),zr];
 // cantos de los lados, redondeados, con su costado
 const s=new THREE.Shape(),m=[[xi,0],[x-r,0]];for(let i=1;i<=4;i++){const a=i/4*Math.PI/2;m.push([x-r+r*Math.sin(a),-r+r*Math.cos(a)])}for(const y of pasosE(-r,-h,.014).slice(1))m.push([x,y]);m.push([x-t,-h],[x-t,-t],[xi,-t]);m.forEach((p,i)=>s[i?'lineTo':'moveTo'](...p));s.closePath();const G=crease(new THREE.ExtrudeGeometry(s,{depth:z1-z0,steps:Math.max(2,Math.round((z1-z0)/.013)),bevelEnabled:false}).translate(0,0,-z1),34);B.add(G,c).add(G,c,new THREE.Matrix4().makeScale(-1,1,1));
 // huecos entre ranuras, de izquierda a derecha
 let u=-xi;for(const i of AB){ed.push([u,i*RPS-W]);u=i*RPS+W}ed.push([u,xi]);
 if(F){for(const [a,e] of ed)a===-xi||e===xi?T(a,e,...F):B.add(tiraP([...pasosE(F[0],F[1],.010).map(z=>[z,0]),[F[1],-t],[F[0],-t]],e-a,.0004,e-a>.01?2:1),c,MX((a+e)/2,0,0));for(const i of AB)B.add(G_PUN,c,MX(i*RPS,0,-F[0])).add(G_PUN,c,MX(i*RPS,0,-F[1],0,Math.PI))}
 for(const [a,e] of ed){const P=[...pasosE(zr,z1-r,.010).map(z=>[z,0])];for(let i=1;i<=4;i++){const v=i/4*Math.PI/2;P.push([z1-r+r*Math.sin(v),-r+r*Math.cos(v)])}for(const y of pasosE(-r,-b,.009).slice(1))P.push([z1,y]);P.push([z1-t,-b],[z1-t,-t],[zr,-t]);const f=a===-xi||e===xi;B.add(tiraP(P,e-a,f?0:.0004,f||e-a>.01?2:1),c,MX((a+e)/2,0,0))}
 for(const i of AB)B.add(G_PUN,c,MX(i*RPS,0,-zr)).add(G_PUN,c,mul(MX(i*RPS,-b,-z1),MX(0,0,0,-Math.PI/2)));
 // banda lisa de la espalda, debajo de las ranuras; y las esquinas
 if(h-b>.002)B.add(rbox(2*x-2*t,h-b,t,.0001,.013,1),c,MX(0,-(h+b)/2,-z1+t/2));for(const s of[-1,1])B.add(rbox(q,b+.0002,t,.0001,.011,1),c,MX(s*(xi+q/2-.0001),-b/2-.0003,-z1+t/2+.00004));
 // lo liso de la tapa
 const H=[z0,...(F||[]),zr];for(let i=0;i<H.length;i+=2){let a=H[i],e=H[i+1];if(hu&&hu.z[0]>a&&hu.z[1]<e){T(-xi,xi,a,hu.z[0]);T(-xi,xi,hu.z[1],e);for(const q of hu.r)T(...q)}else T(-xi,xi,a,e)}
 // ranuras ciegas
 if(AB===ABI)for(const i of CIE){const f=(a,e)=>B.add(rbox(RWD,.0004,e-a,.0002,.012,1),M.blk2,MX(i*RPS,.00002,-(a+e)/2)).add(rbox(RWD-.0009,.0006,e-a-.0009,.0002,.012,1),c,MX(i*RPS,.00004,-(a+e)/2));if(F)f(...F);f(zr,z1-.0024)}return B}
/* La caja de las fotos: marco del frente, cuerpo algo más estrecho con la tapa ranurada (la fila de atrás dobla por la espalda), el asa plegada en su hueco, costados crema con estrías y un pie negro.
   o.asas: costados que lleva; o.mt: otro color; o.ab: qué ranuras lleva la tapa, si no son las de siempre; o.nota: false, sin la etiqueta de inventario */
const CJ={m:.0070,z:.0225,y0:.265,y1:.700},RAN=Array.from({length:15},(_,i)=>i-7),ABI=RAN.filter((_,i)=>i%4!==3),CIE=RAN.filter((_,i)=>i%4===3);
const G_COS=(()=>{const c=new Map();return (H,D)=>{const k=H+'|'+D;if(c.has(k))return c.get(k);const y0=H*CJ.y0,y1=H*CJ.y1,z0=.0250,z1=D+.0012,s=new THREE.Shape(),f=new THREE.Shape(),q=.0140,zf=.0560;s.moveTo(z0,y0);s.lineTo(z1,y0);s.lineTo(z1,y1);s.lineTo(z0+q*1.2,y1);s.lineTo(z0,y1-q);s.closePath();f.moveTo(z0,y0);f.lineTo(zf,y0);f.lineTo(zf,y1);f.lineTo(z0+q*1.2,y1);f.lineTo(z0,y1-q);f.closePath();
 const n=8,p=(y1-y0)/n,r={b:plancha(s,.0054,.0005,.030,1),f:plancha(f,.0014,.0005,.024,1),l:rbox(z1-zf+.0010,p-.0030,.0020,.0008,.036,1),n,p,y0,zf,z1};c.set(k,r);return r}})();
function cajaAZ(B,W,H,D,o={}){const c=o.mt||ME.azm,zf=.0024,bw=W-2*CJ.m,yt=H-.0016;
 B.add(marcoG(W,H,-W/2+PIX,PIB,W/2-PIX,H-PIT,.0060,.0022,.0240,.0015),c,MX(0,0,zf-.0240)).add(panG(W-2*PIX,H-PIB-PIT),o.pan||MP.pan,MX(0,(H+PIB-PIT)/2,0));
 for(const s of[-1,1])B.add(rbox(.0004,.0008,.0212,.0001,.02,1),M.blk2,MX(s*(W/2-.0001),H*.462,-.0108)).add(rbox(PIX-.0010,.0008,.0004,.0001,.02,1),M.blk2,MX(s*(W/2-PIX/2),H*.462,zf-.0001));
 // cuerpo macizo hasta donde empiezan las ranuras; encima, hueco y oscuro
 B.add(rbox(bw,H*.700,D-CJ.z-.0030,.0030,.018,2),c,MX(0,H*.350+.0004,-(D+CJ.z-.0030)/2)).add(rbox(bw-.0050,.0010,D-CJ.z-.0050,.0003,.03,1),M.blk2,MX(0,H-.0230,-(D+CJ.z)/2)).add(rbox(bw-.0050,H*.290,.0010,.0002,.03,1),M.blk2,MX(0,yt-.0030-H*.150,-CJ.z-.0010));
 // tapa con sus dos filas de ranuras y el hueco del asa
 const A=bw/2-.0115,A1=A-.0180,Ya=D*.392,Yb=D*.628,Yd=D*.462;B.push(MX(0,yt,0));tapaR(B,c,bw/2,CJ.z,D,[D*.172,D*.318],.0310,.0260,H*.300,{z:[Ya,Yb],r:[[-A1,A1,Ya,Yd],[-bw/2+.0110,-A,Ya,Yb],[A,bw/2-.0110,Ya,Yb]]},o.ab);
 for(const x of[-1,1])for(const y of[D*.200,D-.0200])B.add(ring(.0098,.0104,-.0005,.00028,.0002,40),c,MX(x*(bw/2-.0215),0,-y));
 // asa: dos brazos con su bisagra y la barra; delante, el hueco para los dedos. Paredes del hueco
 B.add(rbox(2*A+.0040,.0012,Yb-Ya+.0040,.0003,.014,1),c,MX(0,-.0118,-(Ya+Yb)/2)).add(rbox(2*A1,.0114,.0010,.0001,.014,1),c,MX(0,-.0058,-Yd+.0005)).add(rbox(2*A,.0114,.0010,.0001,.014,1),c,MX(0,-.0058,-Yb-.0005));
 for(const q of[-1,1]){const x=q*(A+A1)/2;B.add(rbox(.0010,.0114,Yb-Ya,.0001,.014,1),c,MX(q*(A+.0005),-.0058,-(Ya+Yb)/2)).add(rbox(.0010,.0114,Yd-Ya,.0001,.014,1),c,MX(q*(A1-.0005),-.0058,-(Ya+Yd)/2)).add(rbox(A-A1,.0114,.0010,.0001,.014,1),c,MX(x,-.0058,-Ya+.0005));
  B.add(rbox(A-A1-.0016,.0070,Yb-Ya-.0086,.0009,.012,2),c,MX(x,-.0037,-(Yb+Ya+.0072)/2)).add(cyl(.0016,-.0091,.0091,.0002,12),M.nik,MX(x,-.0042,-Ya-.0040,0,0,Math.PI/2)).add(rbox(.0060,.0040,.0050,.0006,.01,1),c,MX(x,-.0040,-Ya-.0050))}
 B.add(rbox(2*A1+.0020,.0066,.0150,.0012,.012,2),c,MX(0,-.0036,-Yb+.0083));B.pop();
 // costados crema
 const G=G_COS(H,D);for(const q of o.asas||[-1,1]){const m=mul(MX(q*(bw/2),0,0),new THREE.Matrix4().makeBasis(V3(0,0,-1),V3(0,1,0),V3(q,0,0)));B.add(G.b,ME.ala,m).add(G.f,ME.ala,mul(m,MX(0,0,.0052)));for(let i=0;i<G.n;i++)B.add(G.l,ME.ala,mul(m,MX((G.zf+G.z1)/2,G.y0+(i+.5)*G.p,.0056)))}
 // etiqueta de inventario, pegada en el costado
 if(o.nota!==false)rotulo(B,.0400,.0200,12,(x,a,h)=>{x.fillStyle='#d9dad6';x.beginPath();x.roundRect?x.roundRect(.2,.2,a-.4,h-.4,1.4):x.rect(.2,.2,a-.4,h-.4);x.fill();x.fillStyle='#33373b';x.textBaseline='alphabetic';x.textAlign='center';x.font='700 3.5px '+FONT;x.fillText('Laboratorio de Física',a/2,5.2);let u=6.2;for(let i=0;i<44&&u<a-6.4;i++){const g=.22+.22*((i*7919)%5)/2;if(i%2===0)x.fillRect(u,7.2,g,6.6);u+=g+.12}x.font='600 3.1px '+FONT;x.fillText('00081'+(10+(Math.round((W*7+(o.n||0))*1e4)%89)),a/2,17.6)},'inv'+(o.n||0),MX(bw/2+.00012,H*.838,-D*.44,0,Math.PI/2));
 return B}
// espalda: chapa crema con la toma de red, su interruptor y la placa; abajo, otra fila de ranuras. (xr, yr): sitio de la toma, visto desde delante
const RYE=.0700;function espaldaAZ(B,W,H,D,xr,yr,L,id){const bw=W-2*CJ.m,y0=H*CJ.y0,y1=H*CJ.y1,n=8,p=(y1-y0)/n;B.push(MX(0,0,-D,0,Math.PI));B.add(rbox(bw-.0300,y1-y0-.0006,.0030,.0004,.012,1),ME.ala,MX(0,(y0+y1)/2,-.0022)).add(rbox(bw,y0-.0004,.0060,.0012,.014,2),ME.azm,MX(0,y0/2+.0002,-.0030));
 for(const s of[-1,1]){B.add(rbox(.0158,y1-y0-.0002,.0040,.0006,.012,1),ME.ala,MX(s*(bw/2-.0072),(y0+y1)/2,-.0022));for(let i=0;i<n;i++)B.add(rbox(.0156,p-.0030,.0024,.0008,.016,1),ME.ala,MX(s*(bw/2-.0071),y0+(i+.5)*p,.0002))}
 for(const i of ABI)B.add(rbox(.0044,.0200,.0012,.0005,.02,1),M.blk2,MX(i*.0092,y0*.46,-.0004));
 // interruptor basculante y, encima de la toma, el cajetín del fusible
 const u=xr;B.add(rbox(.0300,.0420,.0030,.0020,.012,2),M.pla,MX(u,yr+.0085,.0002)).add(rbox(.0230,.0092,.0040,.0008,.012,2),M.pla,MX(u,yr+.0225,.0006)).add(rbox(.0100,.0012,.0010,.0003,.01,1),M.blk2,MX(u,yr+.0225,.0026));
 {const v=y1-.0098;B.add(rbox(.0220,.0142,.0026,.0008,.012,2),M.pla,MX(u,v,.0002));vivaE(B,{n:'red',t:'bas',m:MX(u,v,.0004),w:.0190,h:.0112,z:.0040,eje:'y',a:[-.10,.10],x0:1,f:x=>B.enc&&B.enc(x)},()=>{B.add(rbox(.0190,.0112,.0050,.0010,.012,2),MP.cas,MX(u,v,.0004,0,.10));rotulo(B,.0170,.0080,12,(x,a,h)=>{x.fillStyle=x.strokeStyle='#e8e9e6';x.lineWidth=.55;x.beginPath();x.arc(4,h/2,1.6,0,7);x.stroke();x.fillRect(12.6,h/2-1.7,.7,3.4)},'ior',mul(MX(u,v,.0004,0,.10),MX(0,0,.00262)))})}
 placaC(B,.0640,.0350,L,'esp'+id,MX(u+.0580,(y0+y1)/2-.0040,-.0006));B.pop()}
// pie negro que inclina la caja hacia atrás; P: matriz de la caja; t: su inclinación
const pieAZ=(B,P,W,t,D=.2)=>{const s=new THREE.Shape(),w=W*.90/2;s.moveTo(-w,0);s.lineTo(-w+.030,0);s.lineTo(-w+.036,.0060);s.lineTo(w-.036,.0060);s.lineTo(w-.030,0);s.lineTo(w,0);s.lineTo(w-.0040,.0275);s.lineTo(-w+.0040,.0275);s.closePath();const b=.0014;B.add(crease(new THREE.ExtrudeGeometry(s,{depth:.026-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:2}).translate(0,0,b-.013),34),MP.cas,mul(P,MX(0,-.0002,-.032,t),MX(0,-(.0290-.0002*Math.cos(t)-.032*Math.sin(t)),0)));const y=.0290-(D-.030)*Math.sin(t);for(const q of[-1,1])B.add(cyl(.0090,0,y+.0030,.0012,24),M.gom,mul(P,MX(q*(W/2-.030),0,-D+.030,t),MX(0,-y,0)))};
// sitio de una caja: x, z del borde de abajo del frente; a: hacia dónde mira; t: inclinación (rad, positiva hacia atrás)
const cajaM=(x,z,a=0,t=.10)=>mul(MX(x,.0290,z,0,a),MX(0,0,0,-t));
/* ----- mando de los aparatos: faldón negro, cuerpo gris estriado y raya blanca ----- */
const G_MA1=lathe([[0,.0002],[.0094,.0002],[.0094,.0022],[.0080,.0034],[0,.0034]],.0006,44),G_MA2=lathe([[0,.0030],[.0072,.0030],[.0066,.0148],[.0058,.0158],[0,.0158]],.0006,72,{mod:KN(24,.05),r0:.0060});
const mandoAZ=(B,m,k=1,cu=M.gry)=>B.add(G_MA1,ME.neg,mul(m,AZ,new THREE.Matrix4().makeScale(k,1,k))).add(G_MA2,cu,mul(m,AZ,new THREE.Matrix4().makeScale(k,1,k))).add(rbox(.0011*k,.0088*k,.0008,.0002,.01),ME.neg,mul(m,MX(0,.0036*k,.0157))).add(rbox(.0010*k,.0016*k,.0014,.0002,.01),M.wht,mul(m,MX(0,.0086*k,.0024)));
// textos y diales en los frentes (x en milímetros)
const tx=(x,t,X,Y,h,al='center',w=600)=>{x.font=w+' '+h+'px '+FONT;x.textAlign=al;x.fillText(t,X,Y)};
const dialR=(x,cx,cy,n,r0,r1,a0,a1,g)=>{for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*DEG,s=Math.sin(a),c=-Math.cos(a),q=g&&i%g?.55:1;x.beginPath();x.moveTo(cx+r0*s,cy+r0*c);x.lineTo(cx+(r0+(r1-r0)*q)*s,cy+(r0+(r1-r0)*q)*c);x.stroke()}};
// frente de una caja azul: dibujo sobre el panel; X(v), Y(v): de milímetros de la caja a los del dibujo
const frenteAZ=(B,W,H,f,id,k=7)=>{const w=W-2*PIX-.002,h=H-PIB-PIT-.002;return rotulo(B,w,h,k,(x,a,b)=>{x.fillStyle=x.strokeStyle='#22262b';x.textBaseline='alphabetic';f(x,v=>a/2+v,v=>b-(v-(PIB+.001)*1000))},id,MX(0,(H+PIB-PIT)/2,.00012))};
// rótulo en la mesa, delante de un aparato: como serigrafiado en ella. t1, t2: los dos renglones; w: ancho máximo (m); .pon(t1, t2) los cambia
const mesaT=(x,z,a,t1,t2,w=.150)=>{const W=1500,H=330,h=w*H/W,T=[t1,t2],f=c=>{c.clearRect(0,0,W,H);c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='rgba(22,28,33,.92)';const r=(t,p,s,y)=>{c.font=p+' '+s+'px '+FONT;const l=c.measureText(t).width;if(l>W-20)c.font=p+' '+Math.floor(s*(W-20)/l)+'px '+FONT;c.fillText(t,W/2,y)};r(T[0],800,112,T[1]?130:200);if(T[1])r(T[1],600,96,262)},t=canvasTex(W,H,f);t.minFilter=THREE.LinearMipMapLinearFilter;const re=()=>{f(t.image.getContext('2d'));t.needsUpdate=true};FONTS.push(re);
 const m=mat('#ffffff',.55,0,{map:t,transparent:true,opacity:.82,depthWrite:false,nocast:true,id:'mesaT',plane:'r'}),q=new THREE.Mesh(new THREE.PlaneGeometry(w,h).rotateX(-Math.PI/2),m);q.renderOrder=0;q.position.set(x,.0003,z);q.rotation.y=a;q.userData.noFit=true;q.userData.noFis=true;q.raycast=()=>{};SC.add(q);q.pon=(a,b)=>{if(a===T[0]&&b===T[1])return;T[0]=a;T[1]=b;re()};return q};
/* ----- aparato que se coloca en la mesa: su grupo, su sitio y lo que hay que rehacer al moverlo ----- */
// O.g: grupo; O.W: su matriz; O.sit(x, z, a): lo coloca; O.re: funciones que se llaman después
function apa(k){const g=new THREE.Group();SC.add(g);const O={g,k,W:new THREE.Matrix4(),re:[]};O.sit=(x,z,a=0,y=0)=>{g.position.set(x,y,z);g.rotation.y=a;g.updateMatrixWorld(true);O.W.copy(g.matrixWorld);for(const f of O.re)f();return O};O.w=m=>mul(O.W,m);
 // salida de una clavija puesta en el aparato, en la escena
 O.sal=e=>({p:e.p.clone().applyMatrix4(O.W),d:e.d.clone().transformDirection(O.W),c:e.c});return O}
// toma de red en la espalda, con su enchufe: devuelve por dónde sale el cable
const tomaRed=(O,B,F,D,x,y)=>{const m=mul(MX(-x,y,-D-.0006),MX(0,0,0,0,Math.PI));cableRed(B,m);O.red=()=>O.sal(enM(F,{p:hacia(m,0,0,.0400),d:rumbo(m,0,0,1),m,c:'n'}))};
// cable de red por la mesa hasta el canto de atrás, por donde cae. v: puntos (x, z) por los que pasa; x: dónde cae
// SCN.tomas: el cable no se queda cortado en el aire, entra en una toma del propio mueble, debajo de donde cae, como en Cuántica y en Termodinámica; sin él, cae y ya está (quien lo lleve al suelo lo alarga él). RYT: altura del centro de las tomas; RZT: la cara de atrás del mueble
const RYT=-.150,RZT=TBL.z0+(SCN.edge?.069:.028),ENCM=SCN.tomas?mat('#f1f0ea',.38,0,{grain:.00001,gs:.02,cloud:.15,id:'enc'}):null;
// dónde va la toma de un cable que cae en x: debajo, salvo que se salga del mueble o pise la junta de dos puertas
const tomaX=x=>{const c=(TBL.x0+TBL.x1)/2,h=RZT-TBL.z0+.0450;x=cl(x,TBL.x0+h,TBL.x1-h);const j=c+(Math.round((x-c)/.46-.5)+.5)*.46,d=x-j;return Math.abs(d)<.046?j+(d<0?-.046:.046):x};
// la toma del cable k, con la clavija puesta: el cable le entra por arriba. No da sombra en el cálculo de la luz, porque el mueble tiene muy pocos puntos y le saldría una mancha, ni cuenta para el encuadre
const TOMM=new Map(),tomaM=(k,x)=>{let g=TOMM.get(k);if(!g){TOMM.set(k,g=new THREE.Group());g.userData.noFit=true;SC.add(g);const T=new Body(g),q=z=>MX(0,RYT,RZT-z,0,Math.PI);T.add(rbox(.0700,.0800,.0090,.0030,.01,3),ENCM,q(.0045)).add(ring(.0195,.0228,0,.0030,.0006,40),ENCM,mul(q(.0088),AZ)).add(lathe([[0,0],[.0188,0],[.0188,.0060],[.0170,.0150],[.0150,.0260],[0,.0270]],.0020,40),M.pla,mul(q(.0094),AZ)).add(lathe([[0,.0100],[.0062,.0100],[.0062,.0210],[.0046,.0330],[0,.0330]],.0010,20),M.pla,MX(0,RYT,RZT-.0200)).done();T.L.I=T.L.I.subarray(0,0);for(const c of T.casters)c.raycast=()=>{}}g.position.x=x};
const redA=(A,x,v=[])=>{const z=TBL.z0,r=.0032;if(!SCN.tomas)return [A,{p:V3(x,-.3000,z-.0150),d:V3(0,1,0)},[...v,[x,r+.0002,z+.0240],[x,r+.0016,z-.0036],[x,-.0110,z-.0142],[x,-.0600,z-.0150]],{k2:.02,s:.012}];const e=tomaX(x),k=u=>x+(e-x)*u,P=[...v,[x,r+.0002,z+.0240],[x,r+.0016,z-.0036],[k(.05),-.0110,z-.0142],[k(.30),-.0380,z-.0145],[k(.75),-.0700,z-.0060]];return [A,{p:V3(e,RYT+.0300,RZT-.0200),d:V3(0,1,0)},P,{k2:.02,s:.012,toma:e}]};
