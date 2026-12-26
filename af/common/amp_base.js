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
// lo que refleja el plástico, casi sin color: con el azul de la mesa tal cual, las caras que miran hacia atrás salían moradas en las clavijas rojas y azules en las negras
const GRP='{float g=dot(radiance,vec3(.2126,.7152,.0722));radiance=mix(radiance,vec3(g),.75)*.80;}';
const PLC=c=>mat(c,.46,0,{grain:.000014,gs:.016,cloud:.22,scr:.18,dust:.03,envMapIntensity:.62,after:GRP});
const CSI=c=>mat(c,.52,0,{grain:.000010,gs:.02,cloud:.30,dust:.03,envMapIntensity:.72,after:GRP});
const ME={
 gri:mat('#98a3a5',.52,0,{grain:.000036,gs:.024,cloud:.22,scr:.28}),                               // plástico gris de las bobinas
 grv:mat('#5f6d6c',.52,0,{grain:.000040,gs:.024,cloud:.22,scr:.28}),                               // plástico gris verdoso
 bla:mat('#ebeae4',.46,0,{grain:.000012,gs:.020,cloud:.2,scr:.12}),                                // cajas de conexiones, blancas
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
const G_CLR=lathe([[0,-.0075],[.0040,-.0075],[.0040,-.0010],[.0035,.0002],[.0035,.0016],[.0039,.0020],[.0039,.0032],[.0033,.0036],[.0033,.0050],[.0036,.0054],[.0036,.0064],[.0029,.0070],[0,.0070]],.0003,14),G_CLS=ring(.0021,.0036,-.0004,.0002,.0002,28);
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
const G_HB=lathe([[.0068,0],[.0068,.0016],[.0060,.0026],[.0044,.0026],[.0040,.0020],[.0022,.0018],[.0022,-.0008]],.0004,36);
const SKC=(()=>{const f=(c,k)=>mat(c,.38,0,{cloud:.2,scr:.15,dust:.03,envMapIntensity:.62,id:'sk'+k});return {r:f('#a01d19','r'),b:f('#1c4a8f','b'),y:f('#d8ae20','y'),k:f('#1d1e20','k'),g:f('#287a3f','g')}})();
const hemb=(B,m,c)=>B.add(G_HB,SKC[c],mul(m,AZ)).add(ring(.0020,.0026,-.0006,.0021,.0002,24),M.nik,mul(m,AZ)).add(lathe([[.0021,.0004],[0,.0004]],.0001,16),M.blk2,mul(m,AZ));
/* ----- marcos y paneles ----- */
const rrS=(p,x0,y0,x1,y1,r)=>{p.moveTo(x0+r,y0);p.lineTo(x1-r,y0);p.quadraticCurveTo(x1,y0,x1,y0+r);p.lineTo(x1,y1-r);p.quadraticCurveTo(x1,y1,x1-r,y1);p.lineTo(x0+r,y1);p.quadraticCurveTo(x0,y1,x0,y1-r);p.lineTo(x0,y0+r);p.quadraticCurveTo(x0,y0,x0+r,y0);return p};
const marcoG=(W,H,x0,y0,x1,y1,re,ri,d,b)=>{const s=rrS(new THREE.Shape(),-W/2,0,W/2,H,re);s.holes.push(rrS(new THREE.Path(),x0,y0,x1,y1,ri));return crease(new THREE.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:3,curveSegments:5}).translate(0,0,b),40)};
// lámina de w × h (cara a +z) con filas de vértices muy cerca del borde: la sombra del marco se queda en el borde
const panG=(w,h,c=.013)=>{const ax=L=>{const a=L/2,o=[-a,-a+.0006,-a+.0028,-a+.0075],n=Math.max(1,Math.round((L-.015)/c));for(let i=1;i<n;i++)o.push(-a+.0075+(L-.015)*i/n);o.push(a-.0075,a-.0028,a-.0006,a);return o},X=ax(w),Y=ax(h),P=[],N=[],U=[],I=[],m=Y.length;for(const x of X)for(const y of Y){P.push(x,y,0);N.push(0,0,1);U.push(x/w+.5,y/h+.5)}for(let i=0;i<X.length-1;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+m;I.push(a,b,a+1,b,b+1,a+1)}return geo(P,N,I,U)};
const PIX=.0100,PIB=.0140,PIT=.0110; // margen del panel a los lados, abajo y arriba
// textos y diales en los frentes (x en milímetros)
const tx=(x,t,X,Y,h,al='center',w=600)=>{x.font=w+' '+h+'px '+FONT;x.textAlign=al;x.fillText(t,X,Y)};
const dialR=(x,cx,cy,n,r0,r1,a0,a1,g)=>{for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*DEG,s=Math.sin(a),c=-Math.cos(a),q=g&&i%g?.55:1;x.beginPath();x.moveTo(cx+r0*s,cy+r0*c);x.lineTo(cx+(r0+(r1-r0)*q)*s,cy+(r0+(r1-r0)*q)*c);x.stroke()}};
// rótulo en la mesa, delante de un aparato: como serigrafiado en ella. t1, t2: los dos renglones; w: ancho máximo (m); .pon(t1, t2) los cambia; «_x» pone x de subíndice
const mesaT=(x,z,a,t1,t2,w=.150,W=1500)=>{const H=330,h=w*H/W,T=[t1,t2],f=c=>{c.clearRect(0,0,W,H);c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='rgba(22,28,33,.92)';const r=(t,p,s,y)=>{const Q=t.split(/_(.)/),f=k=>{c.font=p+' '+k+'px '+FONT;return k},an=k=>Q.reduce((a,q,i)=>{f(i%2?k*.68:k);return a+c.measureText(q).width},0);let l=an(s);if(l>W-20){s=Math.floor(s*(W-20)/l);l=an(s)}if(Q.length<2){f(s);c.fillText(t,W/2,y);return}c.textAlign='left';let x=W/2-l/2;Q.forEach((q,i)=>{f(i%2?s*.68:s);c.fillText(q,x,y+(i%2?s*.17:0));x+=c.measureText(q).width});c.textAlign='center'};r(T[0],800,112,T[1]?130:200);if(T[1])r(T[1],600,96,262)},t=canvasTex(W,H,f);t.minFilter=THREE.LinearMipMapLinearFilter;const re=()=>{f(t.image.getContext('2d'));t.needsUpdate=true};FONTS.push(re);
 const m=mat('#ffffff',.55,0,{map:t,transparent:true,opacity:.82,depthWrite:false,nocast:true,id:'mesaT',plane:'r'}),q=new THREE.Mesh(new THREE.PlaneGeometry(w,h).rotateX(-Math.PI/2),m);q.renderOrder=0;q.position.set(x,.0003,z);q.rotation.y=a;q.userData.noFit=true;q.userData.noFis=true;q.raycast=()=>{};SC.add(q);q.pon=(a,b)=>{if(a===T[0]&&b===T[1])return;T[0]=a;T[1]=b;re()};return q};
/* ----- qué disposición toca (LAY, de c.js) ----- */
// T: móvil en vertical. W, en las prácticas que la tengan: ventana ancha y baja, la que deja el navegador en un portátil; más ancha y menos honda que S, para que el montaje salga más grande. Va por la forma de la ventana, no del hueco de la escena: al ocultar la guía nada cambia de sitio
let DSP='';const ANCHA=()=>innerWidth>1.9*innerHeight,disp=()=>DSP=TALL?'T':LAY.W&&ANCHA()?'W':'S';
addEventListener('resize',()=>{if(DSP&&!TALL&&DSP!=='T'&&LAY.W&&(DSP==='W')!==ANCHA()){touched=false;fly=null;zb=null;relayout()}});
/* ----- aparato que se coloca en la mesa: su grupo, su sitio y lo que hay que rehacer al moverlo ----- */
// O.g: grupo; O.W: su matriz; O.sit(x, z, a): lo coloca; O.re: funciones que se llaman después
function apa(k){const g=new THREE.Group();SC.add(g);const O={g,k,W:new THREE.Matrix4(),re:[]};O.sit=(x,z,a=0,y=0)=>{g.position.set(x,y,z);g.rotation.y=a;g.updateMatrixWorld(true);O.W.copy(g.matrixWorld);for(const f of O.re)f();return O};O.w=m=>mul(O.W,m);
 // salida de una clavija puesta en el aparato, en la escena
 O.sal=e=>({p:e.p.clone().applyMatrix4(O.W),d:e.d.clone().transformDirection(O.W),c:e.c});return O}
// toma de red en la espalda, con su enchufe: devuelve por dónde sale el cable
const tomaRed=(O,B,F,D,x,y)=>{const m=mul(MX(-x,y,-D-.0006),MX(0,0,0,0,Math.PI));cableRed(B,m);O.red=()=>O.sal(enM(F,{p:hacia(m,0,0,.0400),d:rumbo(m,0,0,1),m,c:'n'}))};
// cable de red por la mesa hasta el canto de atrás, por donde cae. v: puntos (x, z) por los que pasa; x: dónde cae
const redA=(A,x,v=[])=>{const z=TBL.z0,r=.0032,P=[...v,[x,r+.0002,z+.0340],[x,r+.0036,z+.0070],[x,r+.0012,z-.0095],[x,-.0140,z-.0215],[x,-.0600,z-.0240],[x,-.3000,z-.0240]];return [A,{p:V3(x,-.6400,z-.0240),d:V3(0,1,0)},P,{k2:.02,s:.012}]}; // baja hasta el suelo, como el del adaptador: no se queda cortado en el aire
// FINO.value: 1 mientras se suman las imágenes de la foto fina (amp_fin.js); lo rayado muy fino, como las espiras vistas de lejos, solo se dibuja entonces: en una imagen suelta haría aguas
const FINO={value:0};
/* ----- pieza que se pulsa: cede y vuelve. m: marco del aparato, con el eje z hacia fuera; f(B): lo que lleva; d: cuánto cede; r: radio de la zona que responde al toque. Se dan de alta con vivosK (amp_rue.js) ----- */
// piezas que ceden al pulsarlas y vuelven solas. g: grupo de la tecla, con su recorrido según z; d: cuánto; fija: se queda dentro mientras fija sea verdad
const PULS=new Map(),pulsa=(g,d=.0012,fija)=>{if(g._z0===undefined)g._z0=g.position.z;clearTimeout(PULS.get(g));g.position.z=g._z0-d;invalidate();PULS.set(g,setTimeout(()=>{g.position.z=g._z0-(fija?d*.55:0);invalidate()},130))};
const botonG=(O,m,f,o={})=>{const g0=new THREE.Group(),g=new THREE.Group();O.g.add(g0);g0.applyMatrix4(m);g0.add(g);const B=new Cuerpo(g,{quieto:true});f(B);B.done();const q=Object.assign({g,B,d:.0012,r:.0075,z:.0080},o),e=q.e=new THREE.Mesh(new THREE.CircleGeometry(q.r,22),new THREE.MeshBasicMaterial({visible:false}));e.position.z=q.z;e.userData={pick:true,noFit:true,noFis:true};g0.add(e);(O.bot=O.bot||[]).push(q);return q};
