/* ================= fuente regulada de 0 a 12 V y de 0 a 2 A ================= */
// La de la foto del 30 de octubre de 2026, medida sobre ella: arriba, los mandos de la tensión y de la intensidad máxima, con sus coronas azules, que bajan hasta la salida de continua; abajo a la izquierda, la salida fija de alterna, que aquí no se usa, y encima su protección. El interruptor de red está detrás, como en las demás fuentes. La espalda no sale en ninguna foto: lleva lo mismo que la de las otras, en el plástico de esta caja. Usa amp_py.js
const F12={W:.2250,H:.1680,D:.1660,V:[.0151,.1011],A:[.0739,.1011],p:[.0329,.0346],n:[.0552,.0346],ac:[[-.0824,.0336],[-.0598,.0336],[-.0371,.0336]],led:[-.0821,.1319],lim:[.0741,.1319],dis:[-.0822,.1003]};
const F12C='#a7cccc';
/* ----- la caja: la del modelo de asa, distinta de la de las demás fuentes ----- */
// Medida en la foto del 28 de marzo de 2023, desde arriba (cámara resuelta con el frente, cuyas medidas se conocen). Todo del mismo plástico azul casi negro: marco del frente, de 34 mm de fondo; cuerpo algo más estrecho; en la mitad de atrás de la tapa, doce ranuras largas y una ciega en medio, que doblan por la espalda; en las esquinas, un recuadro en relieve; y un asa de fleje que gira en dos discos y se queda echada hacia atrás
// m: lo que entra el cuerpo; f: fondo del marco; p, w, l: paso, ancho y largo de las ranuras; eje: dónde gira el asa (y, z); L: del eje al fleje; an: inclinación; xa: medio ancho; e, a: grueso y ancho del fleje
const CAS={m:.0065,f:.0340,p:.0106,w:.0056,l:.0480,eje:[.0800,-.0420],L:.0905,an:-.45,xa:.1165,e:.0046,a:.0270},RAS=[-6,-5,-4,-3,-2,-1,1,2,3,4,5,6];
const G_ASA=(()=>{const {xa,e,L,a}=CAS,T=L+e/2,R=.0085,r=R-e,b=.0010,y0=-.0060,s=new THREE.Shape();s.moveTo(-xa,y0);s.lineTo(-xa,T-R);s.absarc(-xa+R,T-R,R,Math.PI,Math.PI/2,true);s.lineTo(xa-R,T);s.absarc(xa-R,T-R,R,Math.PI/2,0,true);s.lineTo(xa,y0);s.lineTo(xa-e,y0);s.lineTo(xa-e,T-R);s.absarc(xa-R,T-R,r,0,Math.PI/2,false);s.lineTo(-xa+R,T-e);s.absarc(-xa+R,T-R,r,Math.PI/2,Math.PI,false);s.lineTo(-xa+e,y0);s.closePath();return fina(crease(new THREE.ExtrudeGeometry(s,{depth:a-2*b,steps:2,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:2,curveSegments:7}).translate(0,0,b-a/2),34),.0150)})();
const G_DAS=lathe([[0,0],[.0150,0],[.0162,.0010],[.0162,.0122],[.0150,.0136],[.0128,.0142],[0,.0142]],.0008,48);
function cajaAS(B,W,H,D,n=0){const c=ME.azm,q=CAS,zf=.0024,bw=W-2*q.m,yt=H-.0022,z0=q.f-zf-.0008,yc=H*.525;
 B.add(marcoG(W,H,-W/2+PIX,PIB,W/2-PIX,H-PIT,.0078,.0030,q.f,.0020),c,MX(0,0,zf-q.f)).add(panG(W-2*PIX,H-PIB-PIT),MP.pan,MX(0,(H+PIB-PIT)/2,0));
 // la junta de las dos mitades, a media altura
 for(const s of[-1,1])B.add(rbox(.0004,.0008,q.f-.0040,.0001,.02,1),M.blk2,MX(s*(W/2-.0001),yc,zf-q.f/2)).add(rbox(PIX-.0010,.0008,.0004,.0001,.02,1),M.blk2,MX(s*(W/2-PIX/2),yc,zf-.0001)).add(rbox(.0004,.0008,D-z0-.0060,.0001,.02,1),M.blk2,MX(s*(bw/2+.0000),yc,-(D+z0)/2));
 // cuerpo macizo hasta donde empiezan las ranuras; encima, hueco y oscuro
 B.add(rbox(bw,H*.700,D-z0-.0062,.0030,.018,2),c,MX(0,H*.350+.0004,-(D+z0-.0062)/2)).add(rbox(bw-.0050,.0010,D-z0-.0050,.0003,.03,1),M.blk2,MX(0,H-.0360,-(D+z0)/2)).add(rbox(bw-.0050,H*.290,.0010,.0002,.03,1),M.blk2,MX(0,yt-.0030-H*.150,-z0-.0010)).add(rbox(bw-.0300,H*.160,.0010,.0002,.03,1),M.blk2,MX(0,H-.0160-H*.080,-D+.0140));
 B.push(MX(0,yt,0));tapaR(B,c,bw/2,z0,D,null,q.l,.0330,H*.288,null,RAS,q.p,q.w);
 // ranura ciega: una acanaladura del mismo plástico
 for(const s of[-1,1])B.add(rbox(.0005,.0009,q.l-.0040,.0002,.012,1),c,MX(s*q.w/2,.0000,-D+q.l/2));
 // recuadros de las esquinas
 for(const s of[-1,1])for(const [x,z,a,b] of[[s*.0885,-.0435,.0230,.0180],[s*.0905,-D+.0160,.0190,.0190]]){for(const t of[-1,1])B.add(rbox(a,.0007,.0006,.0002,.010,1),c,MX(x,.0001,z+t*b/2)).add(rbox(.0006,.0007,b,.0002,.010,1),c,MX(x+t*a/2,.0001,z))}
 B.pop();
 // asa y sus discos
 B.add(G_ASA,c,MX(0,q.eje[0],q.eje[1],q.an));for(const s of[-1,1])B.add(G_DAS,c,mul(MX(s*(bw/2-.0010),q.eje[0],q.eje[1]),new THREE.Matrix4().makeBasis(V3(0,0,-s),V3(s,0,0),V3(0,-1,0))));
 // pies de goma
 for(const a of[-1,1])for(const z of[-.0200,-D+.0200])B.add(cyl(.0085,-.0045,.0010,.0010,24),M.gom,MX(a*(W/2-.0260),0,z));
 rotulo(B,.0400,.0200,12,(x,a,h)=>{x.fillStyle='#d9dad6';x.beginPath();x.roundRect?x.roundRect(.2,.2,a-.4,h-.4,1.4):x.rect(.2,.2,a-.4,h-.4);x.fill();x.fillStyle='#33373b';x.textBaseline='alphabetic';x.textAlign='center';x.font='700 3.5px '+FONT;x.fillText('Laboratorio de Física',a/2,5.2);let u=6.2;for(let i=0;i<44&&u<a-6.4;i++){const g=.22+.22*((i*7919)%5)/2;if(i%2===0)x.fillRect(u,7.2,g,6.6);u+=g+.12}x.font='600 3.1px '+FONT;x.fillText('000815'+n,a/2,17.6)},'inv'+n,MX(bw/2+.00012,H*.300,-D*.60,0,Math.PI/2));return B}
/* ----- sus mandos ----- */
// Más largos que anchos: cuerpo negro mate, algo cónico, con estrías muy finas; una raya blanca baja por el costado; y la tapa, gris clara, metida en el borde negro, con una raya negra del centro al canto
const G_MF1=lathe([[0,.0002],[.0090,.0002],[.0093,.0012],[.0092,.0034],[.0082,.0220],[.0080,.0229],[.0077,.0231],[.0074,.0229],[.0073,.0218],[0,.0218]],.0004,80,{mod:KN(48,.008),r0:.0086}),G_MF2=lathe([[0,.0212],[.0072,.0212],[.0072,.0226],[.0067,.0232],[0,.0233]],.0004,44),MF2=mat('#aca9a1',.50,0,{grain:.000018,gs:.020,cloud:.2,scr:.24,id:'mf2'});
const mandoL=(B,e)=>B.add(G_MF1,ME.neg,mul(e,AZ)).add(G_MF2,MF2,mul(e,AZ)).add(rbox(.0011,.0068,.0003,.0001,.01),M.blk2,mul(e,MX(0,.0036,.02328))).add(rbox(.0010,.0007,.0190,.0002,.01),M.wht,mul(e,MX(0,.00870,.0122,.0540))).add(rbox(.0010,.0016,.0006,.0002,.01),M.wht,mul(e,MX(0,.0076,.0229)));
// o: k, clave; cl: clavijas que van siempre puestas en p y n. O.hem(j): la hembrilla p o n, para enchufar en ella
function fuente12(o){const O=apa(o.k),B=O.B=new Cuerpo(O.g),{W,H,D}=F12,F=O.F=MX(0,.0045,0),Q=(x,y,z=0)=>MX(x,y,z),s0=new THREE.Group(),sg=new THREE.Group(),SW=new Cuerpo(sg);O.g.add(s0);s0.add(sg);
 B.push(F);cajaAS(B,W,H,D,2);espaldaAZ(B,W,H,D,-.0600,RYE,['Fuente regulada','230 V ∼  50/60 Hz','Fusible  T 0,63 A','0 … 12 V ⎓ · 0 … 2 A'],'f12',SW,ME.azm);tomaRed(O,B,F,D,-.0600,RYE);SW.done();s0.applyMatrix4(mul(F,MX(0,0,-D,0,Math.PI),MX(...SW.sit)));
 hemb(B,Q(...F12.p),'r');hemb(B,Q(...F12.n),'b');for(const q of F12.ac)hemb(B,Q(...q),'k');
 // protección de la salida de alterna: corona moleteada, escalón y botón
 {const m=mul(Q(...F12.dis),AZ);B.add(lathe([[.0060,0],[.0092,0],[.0092,.0030],[.0084,.0040],[.0064,.0042]],.0005,84,{mod:KN(46,.022),r0:.0085}),ME.neg,m).add(lathe([[.0048,.0036],[.0064,.0036],[.0061,.0068],[.0055,.0078],[.0048,.0080]],.0005,44),ME.neg,m);
  botonG(O,mul(F,Q(...F12.dis)),b=>{b.add(lathe([[0,.0036],[.0046,.0036],[.0045,.0160],[.0038,.0174],[0,.0176]],.0008,34),ME.neg,AZ);rotulo(b,.0060,.0042,26,(x,w,h)=>{x.fillStyle='#e9e9e4';x.textBaseline='alphabetic';tx(x,'6,3',w/2,h/2+1.1,3.1,'center',700)},'f12d',MX(0,0,.01766))},{d:.0024,r:.0090,z:.0185,son:1})}
 O.cl={};for(const [j,[c,a]] of Object.entries(o.cl||{}))O.cl[j]=enM(F,clav(B,Q(...F12[j],.0016),c,a));
 frenteAZ(B,W,H,(x,X,Y)=>{const k=q=>q*1000,[vx,vy]=F12.V.map(k),[ax,ay]=F12.A.map(k),ti=x.fillStyle,az=F12C,caja=(x0,y0,x1,y1,r)=>{x.beginPath();const a=X(x0),b=Y(y1),w=x1-x0,h=y1-y0;x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();x.fill()};
  // lo que va en azul: las dos salidas, las coronas de los mandos y el camino de estos a la salida de continua
  x.fillStyle=az;caja(-97.5,20.6,-20.9,64.9,2);caja(11.4,20.7,76.6,65.1,2);x.beginPath();x.moveTo(X(11.5),Y(vy));x.lineTo(X(11.5),Y(76.9));x.quadraticCurveTo(X(11.5),Y(74.4),X(14),Y(74.4));x.lineTo(X(41.4),Y(74.4));x.lineTo(X(41.4),Y(64));x.lineTo(X(47.4),Y(64));x.lineTo(X(47.4),Y(74.4));x.lineTo(X(74.1),Y(74.4));x.quadraticCurveTo(X(76.6),Y(74.4),X(76.6),Y(76.9));x.lineTo(X(76.6),Y(ay));x.lineTo(X(70.5),Y(ay));x.lineTo(X(70.5),Y(80.4));x.lineTo(X(18.1),Y(80.4));x.lineTo(X(18.1),Y(vy));x.closePath();x.fill();
  for(const [u,v] of[[vx,vy],[ax,ay]]){x.beginPath();x.arc(X(u),Y(v),12,0,7);x.fill()}x.fillStyle=ti;
  tx(x,'Fuente regulada',X(-90.8),Y(145.6),5.6,'left',600);tx(x,'0 … 12 V ⎓',X(-90.8),Y(138.0),5.6,'left',600);tx(x,'Encendida',X(-82.1),Y(121.6),4.7);
  // escalas: un arco con el tope grueso, una raya por cada cifra
  const esc=(u,v,L)=>{const n=L.length-1,a=i=>-139+277*i/n;x.lineWidth=.80;x.beginPath();x.arc(X(u),Y(v),16.1,(-139-90)*DEG,(138-90)*DEG);x.stroke();x.lineWidth=1.7;x.beginPath();x.arc(X(u),Y(v),15.9,(-157-90)*DEG,(-139-90)*DEG);x.stroke();x.lineWidth=.62;L.forEach((t,i)=>{const s=Math.sin(a(i)*DEG),c=Math.cos(a(i)*DEG);x.beginPath();x.moveTo(X(u+16.1*s),Y(v+16.1*c));x.lineTo(X(u+18.6*s),Y(v+18.6*c));x.stroke();tx(x,t,X(u+22.0*s+(t.length>1?1.1*Math.sign(Math.round(s*10)):0)),Y(v+21.6*c-1.5),4.4,'center',600)})};
  esc(vx,vy,['0','2','4','6','8','10','12']);esc(ax,ay,['0','0,2','0,4','0,6','0,8','1','1,2','1,4','1,6','1,8','2']);
  tx(x,'V',X(vx),Y(75.7),4.6,'center',600);tx(x,'A',X(ax),Y(75.7),4.6,'center',600);
  tx(x,'DC',X(44.0),Y(59.0),4.9,'center',600);tx(x,'0…12 V⎓ / 0…2 A',X(44.0),Y(45.2),4.5,'center',600);tx(x,'+',X(21.8),Y(33.0),5.0,'center',600);tx(x,'−',X(66.4),Y(33.0),5.0,'center',600);
  tx(x,'AC',X(-59.6),Y(59.0),4.9,'center',600);tx(x,'máx. 5 A',X(-59.6),Y(52.8),4.4,'center',600);F12.ac.forEach((q,i)=>tx(x,['0','6 V∼','12 V∼'][i],X(k(q[0])),Y(45.2),4.4,'center',600))},'f12',8);
 B.pop();B.done();
 O.V=mandoG(O,F,...F12.V,{a0:-139,a1:138,v1:12,rd:.0240,dib:mandoL});O.A=mandoG(O,F,...F12.A,{a0:-139,a1:138,v1:2,rd:.0240,dib:mandoL});O.led=piloto(O,mul(F,Q(...F12.led)),PIV,PIVo,.0021);O.lim=piloto(O,mul(F,Q(...F12.lim)),PIR,PIRo,.0019);O.lim(0);
 O.pon=v=>{sg.rotation.y=v?.10:-.10;O.led(v)};O.pon(1);O.SW=SW;O.cen=()=>hacia(O.W,0,.11,0);O.hem=j=>mul(O.W,F,Q(...F12[j],.0016));
 O.vista=()=>{const n=rumbo(mul(O.W,F),0,0,1);return [hacia(mul(O.W,F),0,.084,0),TALL?.62:.44,Math.atan2(n.x,n.z),.30]};
 O.detras=()=>{const n=rumbo(mul(O.W,F),0,0,-1);return [hacia(mul(O.W,F),.0300,.090,-D),.34,Math.atan2(n.x,n.z),.20]};return O}
