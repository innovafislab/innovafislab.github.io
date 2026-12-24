/* ================= caja azul de los aparatos de sobremesa, ligera ================= */
// La misma caja de amp_py.js (cajaAZ y espaldaAZ, medidas en las fotos), con la quinta parte de triángulos: las ranuras se calculan en el dibujo (rejilla) y las estrías de los costados son una sola pieza.
// Va detrás de amp_py.js en su mismo ámbito ("en"), y sustituye a las dos funciones: quien las llama no cambia nada.
// estrías: n nervios de ancho a (x, centrados) y alto h, uno cada p, que sobresalen t; la cara mira a +z
const estrias=(()=>{const C=new Map();return (a,n,p,h,t,m=1)=>{const k=[a,n,p,h,t,m].join();if(C.has(k))return C.get(k);const P=[],N=[],I=[],b=.0006,Q=(q,u)=>{const i=P.length/3;for(const v of q){P.push(...v);N.push(...u)}I.push(i,i+1,i+2,i,i+2,i+3)};
 for(let i=0;i<n;i++){const y=(i+.5)*p,y0=y-h/2,y1=y+h/2,x1=a/2;for(let j=0;j<m;j++){const u=-x1+a*j/m,v=-x1+a*(j+1)/m;Q([[u,y0+b,t],[v,y0+b,t],[v,y1-b,t],[u,y1-b,t]],[0,0,1]);Q([[u,y1-b,t],[v,y1-b,t],[v,y1,t-b],[u,y1,t-b]],[0,.7071,.7071]);Q([[u,y0,t-b],[v,y0,t-b],[v,y0+b,t],[u,y0+b,t]],[0,-.7071,.7071]);Q([[u,y1,t-b],[v,y1,t-b],[v,y1,0],[u,y1,0]],[0,1,0]);Q([[u,y0,0],[v,y0,0],[v,y0,t-b],[u,y0,t-b]],[0,-1,0])}
  for(const s of[-1,1]){const x=s*x1,q=[[x,y0,0],[x,y1,0],[x,y1,t-b],[x,y1-b,t],[x,y0+b,t],[x,y0,t-b]],o=P.length/3;for(const v of q){P.push(...v);N.push(s,0,0)}for(let j=1;j<5;j++)s>0?I.push(o,o+j,o+j+1):I.push(o,o+j+1,o+j)}}
 const g=geo(P,N,I);C.set(k,g);return g}})();
const EJZ=(a,b,c)=>new THREE.Matrix4().makeBasis(V3(...a),V3(...b),V3(...c));
// fila de ranuras con el dibujo de las fotos: de cada cuatro, una ciega. l: largo; m: el centro de la fila, con x a lo largo de las ranuras y z hacia fuera
const filaR=(B,c,l,m)=>{B.push(m);rejilla(B,l,RAN.length,RPS,c,MX(0,0,.00012));for(const i of CIE)B.add(rbox(l+.0008,.0032,.0008,.0002,.02,1),c,MX(0,-i*RPS,.00002));B.pop()};
function cajaAZ(B,W,H,D,o={}){const c=o.mt||ME.azm,zf=.0024,bw=W-2*CJ.m,yt=H-.0016,L1=D*.146;
 B.add(marcoG(W,H,-W/2+PIX,PIB,W/2-PIX,H-PIT,.0060,.0022,.0240,.0015),c,MX(0,0,zf-.0240)).add(panG(W-2*PIX,H-PIB-PIT,.020),o.pan||MP.pan,MX(0,(H+PIB-PIT)/2,0));
 for(const s of[-1,1])B.add(rbox(.0004,.0008,.0212,.0001,.02,1),M.blk2,MX(s*(W/2-.0001),H*.462,-.0108)).add(rbox(PIX-.0010,.0008,.0004,.0001,.02,1),M.blk2,MX(s*(W/2-PIX/2),H*.462,zf-.0001));
 // cuerpo macizo hasta el fondo del hueco del asa; encima, la tapa
 B.add(rbox(bw,yt-.0150,D-CJ.z-.0030,.0030,.020,2),c,MX(0,(yt-.0150)/2+.0004,-(D+CJ.z-.0030)/2));
 const A=bw/2-.0115,A1=A-.0180,Ya=D*.392,Yb=D*.628,Yd=D*.462;B.push(MX(0,yt,0));tapaR(B,c,bw/2,CJ.z,D,null,.0310,.0260,H*.300,{z:[Ya,Yb],r:[[-A1,A1,Ya,Yd],[-bw/2+.0110,-A,Ya,Yb],[A,bw/2-.0110,Ya,Yb]]},[]);
 filaR(B,c,L1,mul(MX(0,0,-D*.245),EJZ([0,0,-1],[-1,0,0],[0,1,0])));filaR(B,c,.0286,mul(MX(0,0,-(D-.0167)),EJZ([0,0,-1],[-1,0,0],[0,1,0])));filaR(B,c,.0236,mul(MX(0,-.0142,-D),EJZ([0,1,0],[1,0,0],[0,0,-1])));
 for(const x of[-1,1])for(const y of[D*.200,D-.0200])B.add(ring(.0098,.0104,-.0004,.00028,.0001,30),c,MX(x*(bw/2-.0215),0,-y));
 // asa: dos brazos con su bisagra y la barra; delante, el hueco para los dedos. Paredes del hueco
 B.add(rbox(2*A+.0040,.0012,Yb-Ya+.0040,.0003,.020,1),c,MX(0,-.0118,-(Ya+Yb)/2)).add(rbox(2*A1,.0114,.0010,.0001,.020,1),c,MX(0,-.0058,-Yd+.0005)).add(rbox(2*A,.0114,.0010,.0001,.020,1),c,MX(0,-.0058,-Yb-.0005));
 for(const q of[-1,1]){const x=q*(A+A1)/2;B.add(rbox(.0010,.0114,Yb-Ya,.0001,.020,1),c,MX(q*(A+.0005),-.0058,-(Ya+Yb)/2)).add(rbox(.0010,.0114,Yd-Ya,.0001,.020,1),c,MX(q*(A1-.0005),-.0058,-(Ya+Yd)/2)).add(rbox(A-A1,.0114,.0010,.0001,.020,1),c,MX(x,-.0058,-Ya+.0005));
  B.add(rbox(A-A1-.0016,.0070,Yb-Ya-.0086,.0009,.020,1),c,MX(x,-.0037,-(Yb+Ya+.0072)/2)).add(cyl(.0016,-.0091,.0091,.0002,12),M.nik,MX(x,-.0042,-Ya-.0040,0,0,Math.PI/2))}
 B.add(rbox(2*A1+.0020,.0066,.0150,.0012,.020,1),c,MX(0,-.0036,-Yb+.0083));B.pop();
 // costados crema
 const y0=H*CJ.y0,y1=H*CJ.y1,z0=.0250,z1=D+.0012,q=.0140,zx=.0560,p=(y1-y0)/8,S=placaCos(z0,z1,y0,y1,q),R=estrias(z1-zx,8,p,p-.0030,.0022,5);
 for(const s of o.asas||[-1,1]){const m=mul(MX(s*(bw/2),0,0),EJZ([0,0,-1],[0,1,0],[s,0,0]));B.add(S,ME.ala,m).add(R,ME.ala,mul(m,MX((zx+z1)/2,y0,.0053)))}
 // etiqueta de inventario, pegada en el costado
 if(o.nota!==false)rotulo(B,.0400,.0200,12,(x,a,h)=>{x.fillStyle='#d9dad6';x.beginPath();x.roundRect?x.roundRect(.2,.2,a-.4,h-.4,1.4):x.rect(.2,.2,a-.4,h-.4);x.fill();x.fillStyle='#33373b';x.textBaseline='alphabetic';x.textAlign='center';x.font='700 3.5px '+FONT;x.fillText('Laboratorio de Física',a/2,5.2);let u=6.2;for(let i=0;i<44&&u<a-6.4;i++){const g=.22+.22*((i*7919)%5)/2;if(i%2===0)x.fillRect(u,7.2,g,6.6);u+=g+.12}x.font='600 3.1px '+FONT;x.fillText('00081'+(10+(Math.round((W*7+(o.n||0))*1e4)%89)),a/2,17.6)},'inv'+(o.n||0),MX(bw/2+.00012,H*.838,-D*.44,0,Math.PI/2));
 return B}
// chapa del costado, con la esquina de delante achaflanada. x va hacia el fondo; en el costado izquierdo se refleja (amp_base.js corrige el sentido de las caras)
const placaCos=(()=>{const C=new Map();return (z0,z1,y0,y1,q)=>{const k=[z0,z1,y0,y1].join();if(C.has(k))return C.get(k);const s=new THREE.Shape(),t=.0054;[[z0,y0],[z1,y0],[z1,y1],[z0+q*1.2,y1],[z0,y1-q]].forEach((q,i)=>s[i?'lineTo':'moveTo'](...q));s.closePath();const g=fina(crease(new THREE.ExtrudeGeometry(s,{depth:t-.0010,bevelEnabled:true,bevelThickness:.0005,bevelSize:.0005,bevelOffset:-.0005,bevelSegments:1}).translate(0,0,.0005),36),.040);C.set(k,g);return g}})();
// espalda: chapa crema con la toma de red, su interruptor y la placa; abajo, otra fila de ranuras. (xr, yr): sitio de la toma, visto desde delante; sw: cuerpo aparte para la tecla del interruptor (su sitio queda en sw.sit)
function espaldaAZ(B,W,H,D,xr,yr,L,id,sw){const bw=W-2*CJ.m,y0=H*CJ.y0,y1=H*CJ.y1,p=(y1-y0)/8;B.push(MX(0,0,-D,0,Math.PI));B.add(rbox(bw-.0300,y1-y0-.0006,.0030,.0004,.030,1),ME.ala,MX(0,(y0+y1)/2,-.0022)).add(rbox(bw,y0-.0004,.0060,.0012,.020,1),ME.azm,MX(0,y0/2+.0002,-.0030));
 for(const s of[-1,1])B.add(rbox(.0158,y1-y0-.0002,.0040,.0006,.030,1),ME.ala,MX(s*(bw/2-.0072),(y0+y1)/2,-.0022)).add(estrias(.0156,8,p,p-.0030,.0014,1),ME.ala,MX(s*(bw/2-.0071),y0,-.0002));
 filaR(B,ME.azm,.0190,mul(MX(0,y0*.46,0),EJZ([0,1,0],[-1,0,0],[0,0,1])));
 // interruptor basculante y, encima de la toma, el cajetín del fusible
 const u=xr;B.add(rbox(.0300,.0420,.0030,.0020,.012,2),M.pla,MX(u,yr+.0085,.0002)).add(rbox(.0230,.0092,.0040,.0008,.012,2),M.pla,MX(u,yr+.0225,.0006)).add(rbox(.0100,.0012,.0010,.0003,.01,1),M.blk2,MX(u,yr+.0225,.0026));
 {const v=y1-.0098;B.add(rbox(.0220,.0142,.0026,.0008,.012,2),M.pla,MX(u,v,.0002));const R=sw||B,m=sw?MX(0,0,0):MX(u,v,.0004,0,.10);R.add(rbox(.0190,.0112,.0050,.0010,.012,2),MP.cas,m);rotulo(R,.0170,.0080,12,(x,a,h)=>{x.fillStyle=x.strokeStyle='#e8e9e6';x.lineWidth=.55;x.beginPath();x.arc(4,h/2,1.6,0,7);x.stroke();x.fillRect(12.6,h/2-1.7,.7,3.4)},'ior',mul(m,MX(0,0,.00262)));if(sw)sw.sit=[u,v,.0004]}
 placaC(B,.0640,.0350,L,'esp'+id,MX(u+.0580,(y0+y1)/2-.0040,-.0006));B.pop()}
