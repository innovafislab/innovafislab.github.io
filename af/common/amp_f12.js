/* ================= fuente regulada de 0 a 12 V y de 0 a 2 A ================= */
// La de la foto del 30 de octubre de 2026, medida sobre ella: arriba, los mandos de la tensión y de la intensidad máxima, con sus coronas azules, que bajan hasta la salida de continua; abajo a la izquierda, la salida fija de alterna, que aquí no se usa, y encima su protección. El interruptor de red está detrás, como en las demás fuentes. Usa amp_py.js
const F12={W:.2250,H:.1680,D:.2000,V:[.0151,.1011],A:[.0739,.1011],p:[.0329,.0346],n:[.0552,.0346],ac:[[-.0824,.0336],[-.0598,.0336],[-.0371,.0336]],led:[-.0821,.1319],lim:[.0741,.1319],dis:[-.0822,.1003]};
const F12C='#9dcdd9';
// o: k, clave; cl: clavijas que van siempre puestas en p y n. O.hem(j): la hembrilla p o n, para enchufar en ella
function fuente12(o){const O=apa(o.k),B=O.B=new Cuerpo(O.g),{W,H,D}=F12,F=O.F=cajaM(0,0,0,.10),Q=(x,y,z=0)=>MX(x,y,z),s0=new THREE.Group(),sg=new THREE.Group(),SW=new Cuerpo(sg);O.g.add(s0);s0.add(sg);
 B.push(F);cajaAZ(B,W,H,D,{n:2});espaldaAZ(B,W,H,D,-.0600,RYE,['Fuente regulada','230 V ∼  50/60 Hz','Fusible  T 0,63 A','0 … 12 V ⎓ · 0 … 2 A'],'f12',SW);tomaRed(O,B,F,D,-.0600,RYE);SW.done();s0.applyMatrix4(mul(F,MX(0,0,-D,0,Math.PI),MX(...SW.sit)));
 hemb(B,Q(...F12.p),'r');hemb(B,Q(...F12.n),'b');for(const q of F12.ac)hemb(B,Q(...q),'k');
 // protección de la salida de alterna: corona moleteada, escalón y botón
 {const m=mul(Q(...F12.dis),AZ);B.add(lathe([[.0060,0],[.0090,0],[.0090,.0026],[.0082,.0034],[.0066,.0036]],.0005,84,{mod:KN(46,.026),r0:.0085}),ME.neg,m).add(lathe([[.0044,.0030],[.0067,.0030],[.0065,.0056],[.0058,.0064],[.0044,.0066]],.0005,44),ME.neg,m);
  botonG(O,mul(F,Q(...F12.dis)),b=>{b.add(lathe([[0,.0036],[.0042,.0036],[.0041,.0104],[.0034,.0116],[0,.0118]],.0008,34),ME.neg,AZ);rotulo(b,.0056,.0040,26,(x,w,h)=>{x.fillStyle='#e9e9e4';x.textBaseline='alphabetic';tx(x,'6,3',w/2,h/2+1.0,2.9,'center',700)},'f12d',MX(0,0,.01186))},{d:.0022,r:.0085,z:.0125,son:1})}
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
 B.pop();pieAZ(B,F,W,.10,D);B.done();
 O.V=mandoG(O,F,...F12.V,{a0:-139,a1:138,v1:12,k:1.06,rd:.0240});O.A=mandoG(O,F,...F12.A,{a0:-139,a1:138,v1:2,k:1.06,rd:.0240});O.led=piloto(O,mul(F,Q(...F12.led)),PIV,PIVo,.0021);O.lim=piloto(O,mul(F,Q(...F12.lim)),PIR,PIRo,.0019);O.lim(0);
 O.pon=v=>{sg.rotation.y=v?.10:-.10;O.led(v)};O.pon(1);O.SW=SW;O.cen=()=>hacia(O.W,0,.11,0);O.hem=j=>mul(O.W,F,Q(...F12[j],.0016));
 O.vista=()=>{const n=rumbo(mul(O.W,F),0,0,1);return [hacia(mul(O.W,F),0,.084,0),TALL?.62:.44,Math.atan2(n.x,n.z),Math.asin(n.y)+.10]};
 O.detras=()=>{const n=rumbo(mul(O.W,F),0,0,-1);return [hacia(mul(O.W,F),.0300,.090,-D),.34,Math.atan2(n.x,n.z),.20]};return O}
