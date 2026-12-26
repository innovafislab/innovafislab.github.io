/* ================= aparatos de sobremesa del laboratorio: caja, mandos, pilotos y fuentes ================= */
// Copia congelada de lo que ya hizo Electromagnetismo con las fotos de los mismos aparatos (la caja, en emo_apa.js; los mandos y pilotos, en emo_fue.js), y las fuentes de este bloque. Sin marcas y con los rótulos en español. Usa amp_base.js
// lo negro refleja el azul de la mesa mucho menos teñido de como lo ve el motor: aquí se le quita parte del color
const GRIS='{float g=dot(radiance,vec3(.2126,.7152,.0722));radiance=mix(radiance,vec3(g),.72);}';
// y la luz que le sube de la mesa, también: el frente de la caja salía azul marino, y en las fotos es del mismo gris azulado que la tapa
Object.assign(ME,{azm:mat('#272734',.48,.02,{grain:.000060,gs:.022,cloud:.16,scr:.34,wear:.20,wcol:'#53536a',id:'pyc',after:GRIS,frag:'{float g=dot(IR.rgb,vec3(.2126,.7152,.0722));IR.rgb=mix(IR.rgb,vec3(g),.78);}'}), // caja: plástico azul muy oscuro, casi negro
 ala:mat('#d6d0bf',.52,0,{grain:.000044,gs:.024,cloud:.25,scr:.30,id:'pya'}),                                            // costados y espalda, crema
 neg:mat('#191a1c',.52,0,{grain:.000024,gs:.022,cloud:.2,scr:.22,id:'pyn',after:GRIS})});                                // mandos
/* ----- la caja ----- */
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
/* tapa ranurada: x, medio ancho; z0…z1, fondo; F: [z, z] de la fila de delante (null, si no la lleva); l: lo que entran las ranuras de atrás; b: lo que bajan por la espalda; h: alto de los costados y de la espalda; hu: huecos de la tapa que se dejan sin tapar, [[x0, x1, z0, z1]…]; AB: qué ranuras van abiertas; RP, RW: paso y ancho */
const RPS=.0092,RWD=.0046;
function tapaR(B,c,x,z0,z1,F,l,b,h,hu,AB=ABI,RP=RPS,RW=RWD){const r=.0022,t=.0026,q=.0110,xi=x-q,W=RW/2,EP=new THREE.Matrix4().makeScale(RW/RWD,1,RW/RWD),ed=[],T=(X0,X1,a,e)=>B.add(losaE(X0,X1,a,e),c),zr=z1-l,hz=[z0,...(F||[]),...(hu?hu.z:[]),zr];
 // cantos de los lados, redondeados, con su costado
 const s=new THREE.Shape(),m=[[xi,0],[x-r,0]];for(let i=1;i<=4;i++){const a=i/4*Math.PI/2;m.push([x-r+r*Math.sin(a),-r+r*Math.cos(a)])}for(const y of pasosE(-r,-h,.014).slice(1))m.push([x,y]);m.push([x-t,-h],[x-t,-t],[xi,-t]);m.forEach((p,i)=>s[i?'lineTo':'moveTo'](...p));s.closePath();const G=crease(new THREE.ExtrudeGeometry(s,{depth:z1-z0,steps:Math.max(2,Math.round((z1-z0)/.013)),bevelEnabled:false}).translate(0,0,-z1),34);B.add(G,c).add(G,c,new THREE.Matrix4().makeScale(-1,1,1));
 // huecos entre ranuras, de izquierda a derecha
 let u=-xi;for(const i of AB){ed.push([u,i*RP-W]);u=i*RP+W}ed.push([u,xi]);
 if(F){for(const [a,e] of ed)a===-xi||e===xi?T(a,e,...F):B.add(tiraP([...pasosE(F[0],F[1],.010).map(z=>[z,0]),[F[1],-t],[F[0],-t]],e-a,.0004,e-a>.01?2:1),c,MX((a+e)/2,0,0));for(const i of AB)B.add(G_PUN,c,MX(i*RPS,0,-F[0])).add(G_PUN,c,MX(i*RPS,0,-F[1],0,Math.PI))}
 for(const [a,e] of ed){const P=[...pasosE(zr,z1-r,.010).map(z=>[z,0])];for(let i=1;i<=4;i++){const v=i/4*Math.PI/2;P.push([z1-r+r*Math.sin(v),-r+r*Math.cos(v)])}for(const y of pasosE(-r,-b,.009).slice(1))P.push([z1,y]);P.push([z1-t,-b],[z1-t,-t],[zr,-t]);const f=a===-xi||e===xi;B.add(tiraP(P,e-a,f?0:.0004,f||e-a>.01?2:1),c,MX((a+e)/2,0,0))}
 for(const i of AB)B.add(G_PUN,c,mul(MX(i*RP,0,-zr),EP)).add(G_PUN,c,mul(MX(i*RP,-b,-z1),MX(0,0,0,-Math.PI/2),EP));
 // banda lisa de la espalda, debajo de las ranuras; y las esquinas
 if(h-b>.002)B.add(rbox(2*x-2*t,h-b,t,.0001,.013,1),c,MX(0,-(h+b)/2,-z1+t/2));for(const s of[-1,1])B.add(rbox(q,b+.0002,t,.0001,.011,1),c,MX(s*(xi+q/2-.0001),-b/2-.0003,-z1+t/2+.00004));
 // lo liso de la tapa
 const H=[z0,...(F||[]),zr];for(let i=0;i<H.length;i+=2){let a=H[i],e=H[i+1];if(hu&&hu.z[0]>a&&hu.z[1]<e){T(-xi,xi,a,hu.z[0]);T(-xi,xi,hu.z[1],e);for(const q of hu.r)T(...q)}else T(-xi,xi,a,e)}
 // ranuras ciegas
 if(AB===ABI)for(const i of CIE){const f=(a,e)=>B.add(rbox(RWD,.0004,e-a,.0002,.012,1),M.blk2,MX(i*RPS,.00002,-(a+e)/2)).add(rbox(RWD-.0009,.0006,e-a-.0009,.0002,.012,1),c,MX(i*RPS,.00004,-(a+e)/2));if(F)f(...F);f(zr,z1-.0024)}return B}
/* La caja de las fotos: marco del frente, cuerpo algo más estrecho con la tapa ranurada (la fila de atrás dobla por la espalda), el asa plegada en su hueco, costados crema con estrías y un pie negro.
   o.asas: costados que lleva; o.mt: otro color; o.nota: false, sin la etiqueta de inventario */
const CJ={m:.0070,z:.0225,y0:.265,y1:.700},RAN=Array.from({length:15},(_,i)=>i-7),ABI=RAN.filter((_,i)=>i%4!==3),CIE=RAN.filter((_,i)=>i%4===3);
const G_COS=(()=>{const c=new Map();return (H,D)=>{const k=H+'|'+D;if(c.has(k))return c.get(k);const y0=H*CJ.y0,y1=H*CJ.y1,z0=.0250,z1=D+.0012,s=new THREE.Shape(),f=new THREE.Shape(),q=.0140,zf=.0560;s.moveTo(z0,y0);s.lineTo(z1,y0);s.lineTo(z1,y1);s.lineTo(z0+q*1.2,y1);s.lineTo(z0,y1-q);s.closePath();f.moveTo(z0,y0);f.lineTo(zf,y0);f.lineTo(zf,y1);f.lineTo(z0+q*1.2,y1);f.lineTo(z0,y1-q);f.closePath();
 const n=8,p=(y1-y0)/n,r={b:plancha(s,.0054,.0005,.030,1),f:plancha(f,.0014,.0005,.024,1),l:rbox(z1-zf+.0010,p-.0030,.0020,.0008,.036,1),n,p,y0,zf,z1};c.set(k,r);return r}})();
function cajaAZ(B,W,H,D,o={}){const c=o.mt||ME.azm,zf=.0024,bw=W-2*CJ.m,yt=H-.0016;
 B.add(marcoG(W,H,-W/2+PIX,PIB,W/2-PIX,H-PIT,.0060,.0022,.0240,.0015),c,MX(0,0,zf-.0240)).add(panG(W-2*PIX,H-PIB-PIT),o.pan||MP.pan,MX(0,(H+PIB-PIT)/2,0));
 for(const s of[-1,1])B.add(rbox(.0004,.0008,.0212,.0001,.02,1),M.blk2,MX(s*(W/2-.0001),H*.462,-.0108)).add(rbox(PIX-.0010,.0008,.0004,.0001,.02,1),M.blk2,MX(s*(W/2-PIX/2),H*.462,zf-.0001));
 // cuerpo macizo hasta donde empiezan las ranuras; encima, hueco y oscuro
 B.add(rbox(bw,H*.700,D-CJ.z-.0030,.0030,.018,2),c,MX(0,H*.350+.0004,-(D+CJ.z-.0030)/2)).add(rbox(bw-.0050,.0010,D-CJ.z-.0050,.0003,.03,1),M.blk2,MX(0,H-.0230,-(D+CJ.z)/2)).add(rbox(bw-.0050,H*.290,.0010,.0002,.03,1),M.blk2,MX(0,yt-.0030-H*.150,-CJ.z-.0010));
 // tapa con sus dos filas de ranuras y el hueco del asa
 const A=bw/2-.0115,A1=A-.0180,Ya=D*.392,Yb=D*.628,Yd=D*.462;B.push(MX(0,yt,0));tapaR(B,c,bw/2,CJ.z,D,[D*.172,D*.318],.0310,.0260,H*.300,{z:[Ya,Yb],r:[[-A1,A1,Ya,Yd],[-bw/2+.0110,-A,Ya,Yb],[A,bw/2-.0110,Ya,Yb]]});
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
// espalda: chapa crema con la toma de red, su interruptor y la placa; abajo, otra fila de ranuras. (xr, yr): sitio de la toma, visto desde delante; sw: cuerpo aparte para la tecla del interruptor (su sitio queda en sw.sit)
// espaldaAZ.sw: lo mismo, para un aparato de otro módulo que no lo pide. al: material de la chapa, si no es crema
const RYE=.0700;function espaldaAZ(B,W,H,D,xr,yr,L,id,sw=espaldaAZ.sw,al=ME.ala){const bw=W-2*CJ.m,y0=H*CJ.y0,y1=H*CJ.y1,n=8,p=(y1-y0)/n;B.push(MX(0,0,-D,0,Math.PI));B.add(rbox(bw-.0300,y1-y0-.0006,.0030,.0004,.012,1),al,MX(0,(y0+y1)/2,-.0022)).add(rbox(bw,y0-.0004,.0060,.0012,.014,2),ME.azm,MX(0,y0/2+.0002,-.0030));
 for(const s of[-1,1]){B.add(rbox(.0158,y1-y0-.0002,.0040,.0006,.012,1),al,MX(s*(bw/2-.0072),(y0+y1)/2,-.0022));if(al===ME.ala)for(let i=0;i<n;i++)B.add(rbox(.0156,p-.0030,.0024,.0008,.016,1),al,MX(s*(bw/2-.0071),y0+(i+.5)*p,.0002))}
 for(const i of ABI)B.add(rbox(.0044,.0200,.0012,.0005,.02,1),M.blk2,MX(i*.0092,y0*.46,-.0004));
 // interruptor basculante y, encima de la toma, el cajetín del fusible
 const u=xr;B.add(rbox(.0300,.0420,.0030,.0020,.012,2),M.pla,MX(u,yr+.0085,.0002)).add(rbox(.0230,.0092,.0040,.0008,.012,2),M.pla,MX(u,yr+.0225,.0006)).add(rbox(.0100,.0012,.0010,.0003,.01,1),M.blk2,MX(u,yr+.0225,.0026));
 {const v=y1-.0098;B.add(rbox(.0220,.0142,.0026,.0008,.012,2),M.pla,MX(u,v,.0002));const R=sw||B,m=sw?MX(0,0,0):MX(u,v,.0004,0,.10);R.add(rbox(.0190,.0112,.0050,.0010,.012,2),MP.cas,m);rotulo(R,.0170,.0080,12,(x,a,h)=>{x.fillStyle=x.strokeStyle='#e8e9e6';x.lineWidth=.55;x.beginPath();x.arc(4,h/2,1.6,0,7);x.stroke();x.fillRect(12.6,h/2-1.7,.7,3.4)},'ior',mul(m,MX(0,0,.00262)));if(sw)sw.sit=[u,v,.0004]}
 placaC(B,.0640,.0350,L,'esp'+id,MX(u+.0580,(y0+y1)/2-.0040,-.0006));B.pop()}
// pie negro que inclina la caja hacia atrás; P: matriz de la caja; t: su inclinación
const pieAZ=(B,P,W,t,D=.2)=>{const s=new THREE.Shape(),w=W*.90/2;s.moveTo(-w,0);s.lineTo(-w+.030,0);s.lineTo(-w+.036,.0060);s.lineTo(w-.036,.0060);s.lineTo(w-.030,0);s.lineTo(w,0);s.lineTo(w-.0040,.0275);s.lineTo(-w+.0040,.0275);s.closePath();const b=.0014;B.add(crease(new THREE.ExtrudeGeometry(s,{depth:.026-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:2}).translate(0,0,b-.013),34),MP.cas,mul(P,MX(0,-.0002,-.032,t),MX(0,-(.0290-.0002*Math.cos(t)-.032*Math.sin(t)),0)));const y=.0290-(D-.030)*Math.sin(t);for(const q of[-1,1])B.add(cyl(.0090,0,y+.0030,.0012,24),M.gom,mul(P,MX(q*(W/2-.030),0,-D+.030,t),MX(0,-y,0)))};
// sitio de una caja: x, z del borde de abajo del frente; a: hacia dónde mira; t: inclinación (rad, positiva hacia atrás)
const cajaM=(x,z,a=0,t=.10)=>mul(MX(x,.0290,z,0,a),MX(0,0,0,-t));
// frente de una caja azul: dibujo sobre el panel; X(v), Y(v): de milímetros de la caja a los del dibujo
const frenteAZ=(B,W,H,f,id,k=7)=>{const w=W-2*PIX-.002,h=H-PIB-PIT-.002;return rotulo(B,w,h,k,(x,a,b)=>{x.fillStyle=x.strokeStyle='#14171a';x.textBaseline='alphabetic';f(x,v=>a/2+v,v=>b-(v-(PIB+.001)*1000))},id,MX(0,(H+PIB-PIT)/2,.00012))};
/* ----- mando de aparato: cuerpo negro con estrías anchas, algo cónico, tapa gris claro con una raya negra y otra blanca que baja por el costado. Gira con su grupo ----- */
const G_MP1=lathe([[0,.0002],[.0081,.0002],[.0080,.0016],[.0070,.0136],[0,.0136]],.0005,72,{mod:KN(12,.055),r0:.0074}),MTA=mat('#a6a49c',.48,0,{grain:.000020,gs:.022,cloud:.2,scr:.24,id:'mta'}),G_MP2=lathe([[0,.0130],[.0067,.0130],[.0067,.0146],[.0061,.0153],[0,.0154]],.0004,44);
// O: aparato; F: matriz de su frente; (x, y): sitio en el frente; o: a0, a1, ángulos de los extremos (grados, 0 arriba); v0, v1, sus valores; k, tamaño; rd, hasta dónde llega su escala, con sus números (m); nu, los números que lleva escritos: un toque en uno lleva su mando a él, aunque caiga en la zona del de al lado; dib(B, e), si el mando es de otra forma
function mandoG(O,F,x,y,o={}){const g0=new THREE.Group(),g=new THREE.Group(),m=mul(F,MX(x,y,0)),I=new THREE.Matrix4(),e=new THREE.Matrix4().makeScale(o.k||1,o.k||1,1);O.g.add(g0);g0.applyMatrix4(m);g0.add(g);const B=new Cuerpo(g,{quieto:true});if(o.dib)o.dib(B,e);else B.add(G_MP1,ME.neg,mul(e,AZ)).add(G_MP2,MTA,mul(e,AZ)).add(rbox(.0008,.0050,.0004,.0001,.01),M.blk2,mul(e,MX(0,.0036,.0153))).add(rbox(.0009,.0008,.0118,.0002,.01),M.wht,mul(e,MX(0,.00762,.0076,.084)));B.done();
 const K=Object.assign({a0:-135,a1:135,v0:0,v1:1,rd:.021},o,{B,g,O});K.an=v=>K.a0+(K.a1-K.a0)*(v-K.v0)/(K.v1-K.v0);K.va=a=>K.v0+(K.v1-K.v0)*(a-K.a0)/(K.a1-K.a0);K.pon=v=>{g.rotation.z=-K.an(v)*DEG};K.N=()=>rumbo(mul(O.W,F),0,0,1);K.ang=p=>{I.copy(mul(O.W,m));if(I.invert)I.invert();else I.getInverse(I.clone());const q=p.clone().applyMatrix4(I);return [Math.atan2(q.x,q.y)/DEG,Math.hypot(q.x,q.y)]};
 const d=new THREE.Mesh(new THREE.CircleGeometry(K.rd,36),new THREE.MeshBasicMaterial({visible:false}));d.position.z=.0040;d.userData={pick:true,noFit:true};g0.add(d);K.d=d;return K}
// manejarlo: arrastrar alrededor, la rueda (muesca a muesca, un paso; si se gira seguido, cada vez más) o tocar en su escala. c: get, set, p: paso de la rueda, r: redondeo al tocar (0: tocar no hace nada)
function mandoK(k,K,c,dbl){tag(K.B,k);K.d.userData.k=k;K.c=c;const lim=v=>cl(v,Math.min(K.v0,K.v1),Math.max(K.v0,K.v1)),D={gira(x){const a=Math.abs(x);c.set(lim(c.get()+Math.sign(x)*c.p*(a>1?Math.pow(a,1.7):a)))},
 grab(h){const n=K.N(),p=planePt(n,h.point);if(!p)return null;let a=K.ang(p)[0],s=K.an(c.get());const A=Math.min(K.a0,K.a1),B=Math.max(K.a0,K.a1);return {move(){const q=planePt(n,h.point);if(!q)return;const b=K.ang(q)[0],d=((b-a)%360+540)%360-180;a=b;s=cl(s+d,A,B);c.set(K.va(s))}}},dbl};
 if(c.r)D.des=1,D.tap=h=>{const [a,d]=K.ang(h.point);if(K.nu&&d>.0150){let b=null;for(const Q of K.O.V||[K])if(Q.nu&&Q.c){const [u,r]=Q.ang(h.point);for(const v of Q.nu){const t=Q.an(v)*DEG,l=Math.hypot(r*Math.sin(u*DEG)-.0188*Math.sin(t),r*Math.cos(u*DEG)-.0178*Math.cos(t));if(l<(b?b[0]:.0036))b=[l,Q,v]}}if(b){b[1].c.set(b[2]);return}}if(d>.0095&&a>K.a0-12&&a<K.a1+12)c.set(lim(Math.round(K.va(cl(a,K.a0,K.a1))/c.r)*c.r))};KEYS[k]=D}
// piloto: dos piezas, encendido y apagado, y se ve una de las dos
// su capuchón: una cúpula de radio r
const domoL=r=>lathe([[r,-.0004],[r,.0005],...[11,22,33,44,55,66,78].map(a=>[r*Math.cos(a*DEG),.0005+r*.82*Math.sin(a*DEG)]),[0,.0005+r*.82]],.00005,22);
const piloto=(O,m,on,off,r=.0021)=>{const L=[on,off].map(mt=>{const g=new THREE.Group();O.g.add(g);const B=new Cuerpo(g,{quieto:true});B.add(domoL(r),mt,mul(m,AZ));B.done();return g});return v=>{if(L[0].visible===!!v&&L[1].visible===!v)return;L[0].visible=!!v;L[1].visible=!v}};
// encendido, un capuchón translúcido con la luz dentro: el centro, casi blanco, y el borde, del color del plástico
const pilL=(id,c,e,n)=>mat(c,.20,0,{id,frag:'{float f=pow(clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.2);totalEmissiveRadiance+=mix(vec3('+e+'),vec3('+n+'),f*f);}'}),PIR=pilL('pir','#a3160c','.34,.010,.004','1.6,.30,.12'),PIV=pilL('piv','#1f7a30','.020,.200,.030','.62,1.75,.40'),PIRo=mat('#5a1512',.20,0,{id:'piro'}),PIVo=mat('#1c4224',.20,0,{id:'pivo'});
/* ================= fuente triple ================= */
// La de las fotos: tres salidas de continua regulables (0…12 V, 0…50 V y 0…300 V), cada una con su mando y su piloto de corriente máxima; además, una fija de 300 V, otra de alterna de 6,3 V, la toma de tierra y un disyuntor. El interruptor de red está detrás. Medidas del frente (m), sacadas de la foto de frente
// El primer mando llega más allá de su última cifra, como el de verdad: FT.v1 es la tensión con el mando a tope
const FT={W:.2250,H:.1680,D:.2000,X:[-.0725,-.0355,.0010],ym:.0828,yl:.1069,yp:.0445,yn:.0260,x4:.0510,x5:.0760,xt:.0262,dis:[.0762,.0825],led:[.0762,.1272],v1:13.1};
// o: k, clave; cl: clavijas puestas {p1, n1, p2, n2, p3, n3, te (tierra), h1, h2 (6,3 V): [color, hacia dónde sale el cable]}; enc: otras clavijas, enchufadas en la espalda de las ya puestas {nombre: [hembrilla, color, ángulo]}; si hay varias en la misma, una tras otra
function fuente3(o){const O=apa(o.k),B=O.B=new Cuerpo(O.g),{W,H,D,X,ym,yl,yp,yn,x4,x5,xt}=FT,F=O.F=cajaM(0,0,0,.10),Q=(x,y,z=0)=>MX(x,y,z),J=O.J={p1:[X[0],yp],n1:[X[0],yn],p2:[X[1],yp],n2:[X[1],yn],p3:[X[2],yp],n3:[X[2],yn],te:[xt,yn],h1:[x5,yp],h2:[x5,yn]};
 // tecla del interruptor de red, en la espalda
 const s0=new THREE.Group(),sg=new THREE.Group(),SW=new Cuerpo(sg);O.g.add(s0);s0.add(sg);
 B.push(F);cajaAZ(B,W,H,D,{n:3});espaldaAZ(B,W,H,D,-.0600,RYE,['Fuente regulada','230 V ∼  50/60 Hz','Fusible  T 1 A','0 … 600 V ⎓'],'f3'+o.k,SW);tomaRed(O,B,F,D,-.0600,RYE);SW.done();s0.applyMatrix4(mul(F,MX(0,0,-D,0,Math.PI),MX(...SW.sit)));
 for(const [j,[x,y]] of Object.entries(J))if(/[pn]/.test(j))hemb(B,Q(x,y),j[0]==='p'?'r':'b');hemb(B,Q(x4,yp),'r');hemb(B,Q(x4,yn),'b');hemb(B,Q(x5,yp),'k');hemb(B,Q(x5,yn),'k');
 {const m=mul(Q(xt,yn),AZ);B.add(lathe([[.0062,0],[.0070,0],[.0070,.0020],[.0062,.0028]],.0004,34,{cl:true}),SKC.y,m).add(ring(.0050,.0064,0,.0030,.0004,34),SKC.g,m).add(ring(.0021,.0052,0,.0022,.0004,30),SKC.y,m).add(ring(.0020,.0025,-.0006,.0026,.0002,14),M.nik,m).add(lathe([[.0021,.0004],[0,.0004]],.0001,16),M.blk2,m)}
 // disyuntor: collar negro moleteado y su botón
 B.add(lathe([[.0044,0],[.0075,0],[.0075,.0050],[.0068,.0058],[.0046,.0058]],.0006,60,{mod:KN(40,.030),r0:.0070}),ME.neg,mul(Q(...FT.dis),AZ));botonG(O,mul(F,Q(...FT.dis)),b=>b.add(lathe([[0,.0006],[.0041,.0006],[.0041,.0092],[.0033,.0104],[0,.0106]],.0008,30),ME.neg,AZ),{d:.0022,r:.0085,z:.0112,son:1});
 O.cl={};for(const [j,[c,a]] of Object.entries(o.cl||{}))O.cl[j]=enM(F,clav(B,Q(...J[j],.0016),c,a));{const nv={};for(const [j,[q,c,a]] of Object.entries(o.enc||{})){nv[q]=(nv[q]||0)+1;O.cl[j]=enM(F,clav(B,mul(Q(...J[q],.0016),MX(0,0,(CLH+.0001)*nv[q])),c,a))}}
 frenteAZ(B,W,H,(x,U,V)=>{const k=v=>v*1000,y0=k(ym),arc=(u,r,a,b)=>{x.beginPath();x.arc(U(u),V(y0),r,(a-90)*DEG,(b-90)*DEG);x.stroke()};tx(x,'Fuente de alimentación',U(-94.6),V(150.0),5.0,'left',600);tx(x,'regulada  0 … 600 V ⎓',U(-94.6),V(142.4),5.0,'left',600);
  // n: rayas de extremo a extremo; g: cada cuántas va una larga; L: cifras [valor, texto]
  const esc=(i,mx,n,g,L)=>{const u=k(X[i]);x.lineWidth=.55;arc(u,12.7,-138,138);x.lineWidth=.45;dialR(x,U(u),V(y0),n,12.7,15.0,-138,138,g);for(const v of L){const a=(-138+276*v/mx)*DEG;tx(x,String(v),U(u+18.6*Math.sin(a)+(v>=100?1.2*Math.sign(Math.sin(a)):0)),V(y0+18.2*Math.cos(a)-1.25),3.6)}tx(x,'I máx.',U(u),V(112.0),3.7)};
  esc(0,12,12,0,[0,5,12]);esc(1,50,10,2,[0,10,20,30,40,50]);esc(2,300,30,5,[0,100,200,300]);
  const ro=(u,a,b)=>{tx(x,a,U(k(u)),V(58.6),3.9);tx(x,b,U(k(u)),V(54.0),3.9)};ro(X[0],'0 … 12 V ⎓','0,5 A');ro(X[1],'0 … 50 V ⎓','50 mA');ro(X[2],'0 … 300 V ⎓','50 mA');ro(x4,'300 V ⎓','50 mA');ro(x5,'6,3 V ∼','2 A');
  for(const u of[X[0],X[1],X[2],x4]){tx(x,'+',U(k(u)+10.2),V(k(yp)-1.6),4.4);tx(x,'−',U(k(u)+10.2),V(k(yn)-1.6),4.4)}
  tx(x,'Encendida',U(k(FT.led[0])),V(132.2),3.7);
  // disyuntor: su símbolo
  {const u=U(76.2),v=V(95.0);x.lineWidth=.45;x.beginPath();x.moveTo(u-8,v);x.lineTo(u-4.6,v);x.lineTo(u+3.6,v-2.5);x.moveTo(u+4.8,v);x.lineTo(u+7.6,v);x.moveTo(u-3.6,v-1);x.lineTo(u-3.6,v-6);x.moveTo(u-4.5,v-4.6);x.lineTo(u-3.6,v-6);x.lineTo(u-2.7,v-4.6);x.moveTo(u-.6,v-6.2);x.lineTo(u-.6,v-4.4);x.lineTo(u+1.4,v-4.4);x.lineTo(u+1.4,v-2.4);x.stroke()}
  // peligro: tensión alta; y la tierra
  {const u=U(26.2),v=V(51.6);x.lineWidth=.62;x.lineJoin='round';x.beginPath();x.moveTo(u,v-8.6);x.lineTo(u+5.0,v);x.lineTo(u-5.0,v);x.closePath();x.stroke();x.beginPath();x.moveTo(u-.42,v-6.2);x.lineTo(u+.42,v-6.2);x.lineTo(u+.26,v-2.5);x.lineTo(u-.26,v-2.5);x.closePath();x.fill();x.beginPath();x.arc(u,v-1.35,.48,0,7);x.fill();const w=V(16.6);x.lineWidth=.5;x.beginPath();x.moveTo(u,w-1.9);x.lineTo(u,w);x.moveTo(u-2.6,w);x.lineTo(u+2.6,w);x.moveTo(u-1.7,w+1.0);x.lineTo(u+1.7,w+1.0);x.moveTo(u-.8,w+2.0);x.lineTo(u+.8,w+2.0);x.stroke()}},'f3');
 B.pop();pieAZ(B,F,W,.10,D);B.done();
 // mandos: 0…12 V (hasta el tope), 0…50 V y 0…300 V
 O.V=[mandoG(O,F,X[0],ym,{a0:-138,a1:-138+23*FT.v1,v1:FT.v1,rd:.0215,nu:[0,5,12]}),mandoG(O,F,X[1],ym,{a0:-138,a1:138,v1:50,rd:.0215,nu:[0,10,20,30,40,50]}),mandoG(O,F,X[2],ym,{a0:-138,a1:138,v1:300,rd:.0215,nu:[0,100,200,300]})];
 O.led=piloto(O,mul(F,Q(...FT.led)),PIV,PIVo,.0019);for(const u of X)B_led(O,mul(F,Q(u,yl)));O.led(1);
 O.pon=v=>{sg.rotation.y=v?.10:-.10;O.led(v)};O.pon(1);O.SW=SW;O.cen=()=>hacia(O.W,0,.11,0);
 O.vista=()=>{const n=rumbo(mul(O.W,F),0,0,1);return [hacia(mul(O.W,F),0,.084,0),TALL?.62:.44,Math.atan2(n.x,n.z),Math.asin(n.y)+.10]};
 O.detras=()=>{const n=rumbo(mul(O.W,F),0,0,-1);return [hacia(mul(O.W,F),.0300,.090,-D),.34,Math.atan2(n.x,n.z),.20]};return O}
// piloto que aquí nunca se enciende
const B_led=(O,m)=>{const g=new THREE.Group();O.g.add(g);const B=new Cuerpo(g,{quieto:true});B.add(domoL(.0017),PIRo,mul(m,AZ));B.done()};
