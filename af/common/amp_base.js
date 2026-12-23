/* ================= base de las prácticas de Ampliación de Física ================= */
// Copia congelada de emo_m2.js y emo_apa.js (Electromagnetismo), con los colores y las clavijas de las fotos de Ampliación
// Las prácticas de Electromagnetismo usan el motor 2 (af/motor), el de Acústica y Fluidos: su sala, su luz de ventana, su mesa y su cámara. Aquí, solo lo que falta
class Cuerpo extends Body{}
const lados=(r,k)=>Math.ceil(k*Math.sqrt(Math.max(r,1e-5)*1000)); // lados que hacen falta para que un círculo de radio r se vea redondo
// Al reflejar una forma en un espejo, el sentido de sus caras (y el de sus versiones con menos triángulos) se corrige solo
{const P=THREE.BufferGeometry.prototype,A=P.applyMatrix4,f=a=>{const b=a.slice();for(let i=0;i<b.length;i+=3){const u=b[i];b[i]=b[i+1];b[i+1]=u}return b};P.applyMatrix4=function(m){if(this.index&&m.determinant()<0){this.index.array.set(f(this.index.array));this.index.needsUpdate=true;if(this.userData.lo)this.userData=Object.assign({},this.userData,{lo:this.userData.lo.map(f)})}return A.call(this,m)}}
// Los mandos, agujas y demás piezas que giran o se deslizan cuelgan de un grupo dentro de su aparato: esos son los que se mueven. Se llama al final del montaje
const mueven=(...G)=>{for(const b of BODIES){let n=0;for(let o=b.g;o&&o!==SC;o=o.parent)n++;if(n>2)b.mov=true}if(G.length)movil(...G)};
// Copiados de las fotos de las fichas, sin marcas y con los rótulos en español. Usa phy.js (cajas, mandos, espalda) y fino.js (tornillos)
const PLC=c=>mat(c,.46,0,{grain:.000014,gs:.016,cloud:.22,scr:.18,dust:.03,envMapIntensity:.62});
const CSI=c=>mat(c,.52,0,{grain:.000010,gs:.02,cloud:.30,dust:.03,envMapIntensity:.72});
const ME={
 azm:mat('#243d5e',.52,.02,{grain:.000055,gs:.024,cloud:.14,scr:.30,wear:.22,wcol:'#4f678c'}),   // caja azul
 ala:mat('#b9bebb',.50,0,{grain:.000040,gs:.026,cloud:.25,scr:.30}),                               // asas laterales, gris claro
 gri:mat('#98a3a5',.52,0,{grain:.000036,gs:.024,cloud:.22,scr:.28}),                               // plástico gris de las bobinas
 grv:mat('#5f6d6c',.52,0,{grain:.000040,gs:.024,cloud:.22,scr:.28}),                               // plástico gris verdoso
 bla:mat('#ebeae4',.46,0,{grain:.000012,gs:.020,cloud:.2,scr:.12}),                                // cajas de conexiones, blancas
 neg:mat('#1e2023',.40,0,{grain:.000020,gs:.022,cloud:.2,scr:.22}),                                // mandos y pomos negros
 rj:PLC('#b2201f'),az:PLC('#1b5f97'),
 am:PLC('#dfb01c'),ng:PLC('#232527'),ve:PLC('#2f8449'),
 // cables de silicona: mate, con un brillo suave y desigual
 crj:CSI('#b2201f'),caz:CSI('#1f6b9b'),cam:CSI('#dcab18'),cng:CSI('#222427'),cve:CSI('#2b7d45')};
const CLC={r:[ME.rj,ME.crj],b:[ME.az,ME.caz],y:[ME.am,ME.cam],k:[ME.ng,ME.cng],g:[ME.ve,ME.cve],s:[M.gry,mat('#8f9598',.50,0,{grain:.000010,gs:.02,cloud:.30,dust:.03})],n:[M.pla,M.cab]}; // s: el cable gris de una sonda; n: el negro de la red
const hacia=(m,x,y,z)=>V3(x,y,z).applyMatrix4(m),rumbo=(m,x,y,z)=>V3(x,y,z).transformDirection(m);
/* ----- clavija de 4 mm, apilable, con la salida del cable acodada, como las de las fotos: el eje z de m sale de la hembrilla; a, hacia dónde sale el cable en el plano del panel (grados: 0 a la derecha, 90 arriba) -----
   Devuelve la salida del cable {p, d} y m: la hembrilla de su espalda, donde se enchufa otra */
const CLH=.0300,CLP=[.0108,.0268],CLD=[.79,.61]; // alto de la clavija; salida del cable (lateral, altura) y su dirección
const G_CLA=(()=>{const s=new THREE.Shape(),q=[[-4.1,.2],[4.1,.2],[4.1,3.6],[5.6,9.4],[5.6,30],[-5.0,30],[-5.0,9.4],[-4.1,6.0]],n=q.length,f=[.6,.6,1.2,1.6,1.4,1.4,1.6,1.2];q.forEach((b,i)=>{const a=q[(i+n-1)%n],c=q[(i+1)%n],t=u=>{const l=Math.hypot(u[0]-b[0],u[1]-b[1]),k=Math.min(f[i],l*.45)/l;return [mm(b[0]+(u[0]-b[0])*k),mm(b[1]+(u[1]-b[1])*k)]},A=t(a),C=t(c);i?s.lineTo(...A):s.moveTo(...A);s.quadraticCurveTo(mm(b[0]),mm(b[1]),...C)});s.closePath();const h=.0013;
 return crease(new THREE.ExtrudeGeometry(s,{depth:.0096-2*h,bevelEnabled:true,bevelThickness:h,bevelSize:h,bevelOffset:-h,bevelSegments:2,curveSegments:3}).translate(0,0,h-.0048),36).rotateX(Math.PI/2).scale(1,-1,1)})();
const G_CLR=lathe([[0,-.0075],[.0040,-.0075],[.0040,-.0010],[.0035,.0002],[.0035,.0016],[.0039,.0020],[.0039,.0032],[.0033,.0036],[.0033,.0050],[.0036,.0054],[.0036,.0064],[.0029,.0070],[0,.0070]],.0003,14),G_CLS=ring(.0021,.0036,-.0004,.0002,.0002,16);
const clav=(B,m,c,a=0)=>{const mt=CLC[c][0],q=mul(m,MX(0,0,0,0,0,a*DEG)),u=Math.atan2(CLD[0],CLD[1]);B.add(G_CLA,mt,q).add(G_CLR,mt,mul(q,MX(CLP[0]-CLD[0]*.0062,0,CLP[1]-CLD[1]*.0062),MX(0,0,0,0,u),AZ)).add(G_CLS,M.nik,mul(q,MX(0,0,CLH),AZ)).add(G_HOLE,M.blk2,mul(q,MX(0,0,CLH-.0001),AZ));
 return {p:hacia(q,CLP[0],0,CLP[1]),d:rumbo(q,CLD[0],0,CLD[1]),m:mul(m,MX(0,0,CLH)),c}};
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
const SKC=(()=>{const f=(c,k)=>mat(c,.38,0,{cloud:.2,scr:.15,dust:.03,envMapIntensity:.62,id:'sk'+k});return {r:f('#a01d19','r'),b:f('#1c4a8f','b'),y:f('#d8ae20','y'),k:f('#1d1e20','k'),g:f('#287a3f','g')}})();
const hemb=(B,m,c)=>B.add(G_HB,SKC[c],mul(m,AZ)).add(ring(.0020,.0026,-.0006,.0021,.0002,14),M.nik,mul(m,AZ)).add(lathe([[.0021,.0004],[0,.0004]],.0001,16),M.blk2,mul(m,AZ));
/* ----- caja de sobremesa azul marino, con el frente marfil hundido en su marco, peine de ventilación arriba y asas grises a los lados -----
   Origen: borde de abajo del frente, en el centro; z = 0 es la cara del panel */
const rrS=(p,x0,y0,x1,y1,r)=>{p.moveTo(x0+r,y0);p.lineTo(x1-r,y0);p.quadraticCurveTo(x1,y0,x1,y0+r);p.lineTo(x1,y1-r);p.quadraticCurveTo(x1,y1,x1-r,y1);p.lineTo(x0+r,y1);p.quadraticCurveTo(x0,y1,x0,y1-r);p.lineTo(x0,y0+r);p.quadraticCurveTo(x0,y0,x0+r,y0);return p};
const marcoG=(W,H,x0,y0,x1,y1,re,ri,d,b)=>{const s=rrS(new THREE.Shape(),-W/2,0,W/2,H,re);s.holes.push(rrS(new THREE.Path(),x0,y0,x1,y1,ri));return crease(new THREE.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:3,curveSegments:5}).translate(0,0,b),40)};
// lámina de w × h (cara a +z) con filas de vértices muy cerca del borde: la sombra del marco se queda en el borde
const panG=(w,h,c=.013)=>{const ax=L=>{const a=L/2,o=[-a,-a+.0006,-a+.0028,-a+.0075],n=Math.max(1,Math.round((L-.015)/c));for(let i=1;i<n;i++)o.push(-a+.0075+(L-.015)*i/n);o.push(a-.0075,a-.0028,a-.0006,a);return o},X=ax(w),Y=ax(h),P=[],N=[],U=[],I=[],m=Y.length;for(const x of X)for(const y of Y){P.push(x,y,0);N.push(0,0,1);U.push(x/w+.5,y/h+.5)}for(let i=0;i<X.length-1;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+m;I.push(a,b,a+1,b,b+1,a+1)}return geo(P,N,I,U)};
const PIX=.0100,PIB=.0140,PIT=.0110; // margen del panel a los lados, abajo y arriba
const G_ALA=(()=>{const s=new THREE.Shape(),h=.050;s.moveTo(0,-h);s.lineTo(.0060,-h);s.quadraticCurveTo(.0085,-h,.0088,-h+.0035);for(let i=0;i<5;i++){const y=-h+.014+i*.0160,x=.0088+.0012*Math.sin((i+.5)/5*Math.PI);s.lineTo(x,y);s.lineTo(x+.0016,y+.0022);s.lineTo(x+.0016,y+.0058);s.lineTo(x+.0004,y+.0080)}s.lineTo(.0088,h-.0035);s.quadraticCurveTo(.0085,h,.0060,h);s.lineTo(0,h);s.closePath();const b=.0010;return crease(new THREE.ExtrudeGeometry(s,{depth:.112-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:2}).translate(0,0,b-.056),34)})();
function cajaAZ(B,W,H,D,o={}){const c=o.mt||ME.azm,zf=.0024;B.add(marcoG(W,H,-W/2+PIX,PIB,W/2-PIX,H-PIT,.0060,.0022,.0240,.0015),c,MX(0,0,zf-.0240)).add(rbox(W-.0034,H-.0034,D-.0220,.0048,.018,3),c,MX(0,H/2,-(D+.0220)/2+.0006)).add(panG(W-2*PIX,H-PIB-PIT),o.pan||MP.pan,MX(0,(H+PIB-PIT)/2,0));
 // peine de ventilación: dos filas de dientes sobre un hueco oscuro
 const n=Math.round((W-.060)/.0098);for(const [z,l] of(D>.16?[[-.070,.034],[-D+.050,.040]]:[[-D/2-.010,.034]])){B.add(rbox(n*.0098+.004,.0012,l+.004,.0004,.03),M.blk2,MX(0,H-.0019,z));for(let i=0;i<n;i++)B.add(rbox(.0054,.0040,l,.0011,.03),c,MX((i-(n-1)/2)*.0098,H-.0010,z))}
 for(const s of o.asas||[-1,1])B.add(G_ALA,ME.ala,mul(MX(s*(W/2-.0018),H*.54,-.090),MX(0,0,0,0,s<0?Math.PI:0)));
 // tornillos de los costados
 for(const s of[-1,1])for(const z of[-.034,-D+.022])tornC(B,mul(MX(s*(W/2-.0018),H*.14,z),MX(0,0,0,0,0,-s*Math.PI/2)),.0024,'cruz',M.nik,z*31);return B}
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
// rótulo en la mesa, delante de un aparato: como serigrafiado en ella. t1, t2: los dos renglones; w: ancho máximo (m); .pon(t1, t2) los cambia; «_x» pone x de subíndice
const mesaT=(x,z,a,t1,t2,w=.150)=>{const W=1500,H=330,h=w*H/W,T=[t1,t2],f=c=>{c.clearRect(0,0,W,H);c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='rgba(22,28,33,.92)';const r=(t,p,s,y)=>{const Q=t.split(/_(.)/),f=k=>{c.font=p+' '+k+'px '+FONT;return k},an=k=>Q.reduce((a,q,i)=>{f(i%2?k*.68:k);return a+c.measureText(q).width},0);let l=an(s);if(l>W-20){s=Math.floor(s*(W-20)/l);l=an(s)}if(Q.length<2){f(s);c.fillText(t,W/2,y);return}c.textAlign='left';let x=W/2-l/2;Q.forEach((q,i)=>{f(i%2?s*.68:s);c.fillText(q,x,y+(i%2?s*.17:0));x+=c.measureText(q).width});c.textAlign='center'};r(T[0],800,112,T[1]?130:200);if(T[1])r(T[1],600,96,262)},t=canvasTex(W,H,f);t.minFilter=THREE.LinearMipMapLinearFilter;const re=()=>{f(t.image.getContext('2d'));t.needsUpdate=true};FONTS.push(re);
 const m=mat('#ffffff',.55,0,{map:t,transparent:true,opacity:.82,depthWrite:false,nocast:true,id:'mesaT',plane:'r'}),q=new THREE.Mesh(new THREE.PlaneGeometry(w,h).rotateX(-Math.PI/2),m);q.renderOrder=0;q.position.set(x,.0003,z);q.rotation.y=a;q.userData.noFit=true;q.userData.noFis=true;q.raycast=()=>{};SC.add(q);q.pon=(a,b)=>{if(a===T[0]&&b===T[1])return;T[0]=a;T[1]=b;re()};return q};
/* ----- aparato que se coloca en la mesa: su grupo, su sitio y lo que hay que rehacer al moverlo ----- */
// O.g: grupo; O.W: su matriz; O.sit(x, z, a): lo coloca; O.re: funciones que se llaman después
function apa(k){const g=new THREE.Group();SC.add(g);const O={g,k,W:new THREE.Matrix4(),re:[]};O.sit=(x,z,a=0,y=0)=>{g.position.set(x,y,z);g.rotation.y=a;g.updateMatrixWorld(true);O.W.copy(g.matrixWorld);for(const f of O.re)f();return O};O.w=m=>mul(O.W,m);
 // salida de una clavija puesta en el aparato, en la escena
 O.sal=e=>({p:e.p.clone().applyMatrix4(O.W),d:e.d.clone().transformDirection(O.W),c:e.c});return O}
// toma de red en la espalda, con su enchufe: devuelve por dónde sale el cable
const tomaRed=(O,B,F,D,x,y)=>{const m=mul(MX(-x,y,-D-.0006),MX(0,0,0,0,Math.PI));cableRed(B,m);O.red=()=>O.sal(enM(F,{p:hacia(m,0,0,.0400),d:rumbo(m,0,0,1),m,c:'n'}))};
// cable de red por la mesa hasta el canto de atrás, por donde cae. v: puntos (x, z) por los que pasa; x: dónde cae
const redA=(A,x,v=[])=>{const z=TBL.z0,r=.0032,P=[...v,[x,r+.0002,z+.0340],[x,r+.0036,z+.0070],[x,r+.0012,z-.0095],[x,-.0140,z-.0215],[x,-.0600,z-.0240]];return [A,{p:V3(x,-.3000,z-.0240),d:V3(0,1,0)},P,{k2:.02,s:.012}]};
