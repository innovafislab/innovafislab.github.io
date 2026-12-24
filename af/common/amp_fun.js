/* ================= fuente de alimentación universal ================= */
// Copia congelada de la de Electromagnetismo (emo_fue.js), hecha con las fotos del mismo aparato: continua regulable, de 0 a 18 V y de 0 a 5 A, con un mando para cada cosa; a la derecha, su salida de alterna por tomas, que aquí no se usa. El interruptor de red está detrás. Usa amp_py.js
const FF={W:.2250,H:.1680,D:.2000,V:[-.0760,.0845],A:[-.0255,.0845],p:[-.0505,.0460],n:[-.0505,.0275],t:[-.0002,.0270],ac:[.0510,.0975],a:[.0505,.0455],b:[.0505,.0273],dis:[.0500,.0690],r:.0190};
const FTO=[2,4,6,8,10,12,15],ftA=i=>-135+45*i; // tomas de alterna (V) y su sitio en el corro (grados, 0 arriba)
const G_TOM=lathe([[.0040,-.0004],[.0040,0],[.0032,.0002],[.0031,.0042],[.0021,.0042],[.0021,-.0004]],.0003,20);
// puente negro que une la hembrilla del centro con la de una toma (O.T, un mando de siete sitios); el eje y va del centro a la toma
const puenteAC=(B,m)=>{const s=new THREE.Shape(),q=[[-5.2,4.6],[-5.2,18.6],[-1.4,23.6],[20.4,23.6],[24.2,18.6],[24.2,4.6],[14.2,4.6],[14.2,9.2]];q.forEach((a,i)=>s[i?'lineTo':'moveTo'](mm(a[0]),mm(a[1])));s.quadraticCurveTo(mm(14.2),mm(13.8),mm(9.5),mm(13.8));s.quadraticCurveTo(mm(4.8),mm(13.8),mm(4.8),mm(9.2));s.lineTo(mm(4.8),mm(4.6));s.closePath();const b=.0008,w=.0088;
 B.add(crease(new THREE.ExtrudeGeometry(s,{depth:w-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:2,curveSegments:6}).translate(0,0,b-w/2),36),ME.neg,mul(m,new THREE.Matrix4().makeBasis(V3(0,1,0),V3(0,0,1),V3(1,0,0))));for(const y of[0,.019])B.add(cyl(.0020,-.0030,.0052,.0002,16),M.nik,mul(m,MX(0,y,0),AZ))};
// o: k, clave; cl: clavijas puestas en p, n (continua), a, b (alterna); toma: dónde está el puente de la alterna
function fuente(o){const O=apa(o.k),B=O.B=new Cuerpo(O.g),{W,H,D,ac}=FF,F=O.F=cajaM(0,0,0,.10),Q=(x,y,z=0)=>MX(x,y,z),s0=new THREE.Group(),sg=new THREE.Group(),SW=new Cuerpo(sg);O.g.add(s0);s0.add(sg);
 B.push(F);cajaAZ(B,W,H,D,{n:1});espaldaAZ(B,W,H,D,-.0600,RYE,['Fuente universal','230 V ∼  50/60 Hz','Fusible  T 2 A','0 … 18 V ⎓ · 2 … 15 V ∼ · 5 A'],'fue',SW);tomaRed(O,B,F,D,-.0600,RYE);SW.done();s0.applyMatrix4(mul(F,MX(0,0,-D,0,Math.PI),MX(...SW.sit)));
 hemb(B,Q(...FF.p),'r');hemb(B,Q(...FF.n),'b');hemb(B,Q(...FF.a),'k');hemb(B,Q(...FF.b),'k');
 // tierra: aros amarillo y verde
 {const m=mul(Q(...FF.t),AZ);B.add(lathe([[.0062,0],[.0070,0],[.0070,.0020],[.0062,.0028]],.0004,34,{cl:true}),SKC.y,m).add(ring(.0050,.0064,0,.0030,.0004,34),SKC.g,m).add(ring(.0021,.0052,0,.0022,.0004,30),SKC.y,m).add(ring(.0020,.0025,-.0006,.0026,.0002,14),M.nik,m).add(lathe([[.0021,.0004],[0,.0004]],.0001,16),M.blk2,m)}
 // salida de alterna: siete tomas en corro alrededor de otra, y un puente que une la del centro con la que se elige
 for(let i=-1;i<7;i++){const a=ftA(i)*DEG,r=i<0?0:FF.r,m=mul(Q(ac[0]+r*Math.sin(a),ac[1]+r*Math.cos(a)),AZ);B.add(G_TOM,ME.neg,m).add(lathe([[.0021,.0008],[0,.0008]],.0001,14),M.blk2,m)}
 // disyuntor: tuerca niquelada y botón negro
 B.add(lathe([[.0046,0],[.0070,0],[.0070,.0022],[.0062,.0040],[.0046,.0044]],.0005,40,{cl:true}),M.nik,mul(Q(...FF.dis),AZ));botonG(O,mul(F,Q(...FF.dis)),b=>b.add(lathe([[0,.0004],[.0043,.0004],[.0043,.0056],[.0035,.0068],[0,.0070]],.0008,30),ME.neg,AZ),{d:.0020,r:.0080,z:.0076,son:1});
 O.cl={};for(const [j,[c,a]] of Object.entries(o.cl||{}))O.cl[j]=enM(F,clav(B,Q(...FF[j],.0016),c,a));
 frenteAZ(B,W,H,(x,X,Y)=>{const k=q=>q*1000,arc=(u,v,r,a,b)=>{x.beginPath();x.arc(X(u),Y(v),r,(a-90)*DEG,(b-90)*DEG);x.stroke()};tx(x,'Fuente de alimentación universal',X(-93.5),Y(149.4),5.2,'left',600);x.lineWidth=.42;const [vx,vy]=FF.V.map(k),[ax,ay]=FF.A.map(k),[cx,cy]=ac.map(k);
  arc(vx,vy,13.6,-135,135);dialR(x,X(vx),Y(vy),18,13.6,16.4,-135,135);for(const v of[0,5,10,15]){const a=(-135+15*v)*DEG,r=v?19.4:19.8;tx(x,String(v),X(vx+r*Math.sin(a)),Y(vy+r*Math.cos(a)-1.4),3.8)}tx(x,'V',X(vx),Y(vy+29.0),4.2);
  arc(ax,ay,13.6,-135,135);dialR(x,X(ax),Y(ay),10,13.6,16.4,-135,95);{const a=135*DEG;x.beginPath();x.moveTo(X(ax)+13.6*Math.sin(a),Y(ay)-13.6*Math.cos(a));x.lineTo(X(ax)+15.6*Math.sin(a),Y(ay)-15.6*Math.cos(a));x.stroke()}for(let v=0;v<6;v++){const a=(-135+46*v)*DEG;tx(x,String(v),X(ax+19.6*Math.sin(a)),Y(ay+19.6*Math.cos(a)-1.4),3.8)}tx(x,'A',X(ax),Y(ay+29.0),4.2);
  tx(x,'0 … 18 V ⎓',X(-50.5),Y(56.6),3.8);tx(x,'0 … 5 A',X(-50.5),Y(52.0),3.8);tx(x,'+',X(-39.6),Y(44.2),5.0);tx(x,'−',X(-39.6),Y(25.8),5.0);
  FTO.forEach((v,i)=>{const a=ftA(i)*DEG,r=27.0;tx(x,String(v),X(cx+r*Math.sin(a)*(i===3?1:1)),Y(cy+(i===3?26.4:r*Math.cos(a))-1.3),3.8)});tx(x,'2 … 15 V ∼',X(50.2),Y(57.0),3.8);tx(x,'máx. 5 A',X(50.2),Y(52.6),3.8);tx(x,'AC',X(50.5),Y(35.0),3.6);tx(x,'Encendida',X(cx),Y(cy+35.6),3.8);
  const [u,v]=[X(k(FF.t[0])),Y(18.0)];x.lineWidth=.45;x.beginPath();x.moveTo(u,v-1.8);x.lineTo(u,v);x.moveTo(u-2.6,v);x.lineTo(u+2.6,v);x.moveTo(u-1.7,v+1);x.lineTo(u+1.7,v+1);x.moveTo(u-.8,v+2);x.lineTo(u+.8,v+2);x.stroke()},'fue');
 B.pop();pieAZ(B,F,W,.10,D);B.done();
 O.T=mandoG(O,F,...ac,{a0:-135,a1:135,v0:0,v1:6,rd:.0310,dib(q,e){puenteAC(q,e)}});O.T.pon(o.toma??0);O.V=mandoG(O,F,...FF.V,{v1:18,rd:.0235});O.A=mandoG(O,F,...FF.A,{a1:95,v1:5,rd:.0235});O.led=piloto(O,mul(F,Q(ac[0],ac[1]+.0311)),PIV,PIVo,.0019);O.lim=piloto(O,mul(F,Q(FF.A[0],FF.A[1]+.0240)),PIR,PIRo,.0017);O.lim(0);
 O.pon=v=>{sg.rotation.y=v?.10:-.10;O.led(v)};O.pon(1);O.SW=SW;O.cen=()=>hacia(O.W,0,.11,0);
 O.vista=()=>{const n=rumbo(mul(O.W,F),0,0,1);return [hacia(mul(O.W,F),0,.084,0),TALL?.62:.44,Math.atan2(n.x,n.z),Math.asin(n.y)+.10]};
 O.detras=()=>{const n=rumbo(mul(O.W,F),0,0,-1);return [hacia(mul(O.W,F),.0300,.090,-D),.34,Math.atan2(n.x,n.z),.20]};return O}
