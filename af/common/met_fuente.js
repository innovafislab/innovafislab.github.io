/* ================= fuente regulada de continua, de 0 a 12 V y de 0 a 2 A ================= */
// La de las fotos del laboratorio, a su tamaño (194 × 140 × 130 mm), sin marcas y con los rótulos en español. Usa emo_apa.js (caja, hembrillas, frente) y emo_fue.js (mandos y pilotos)
// Medidas del frente (m), desde el centro del borde de abajo de la caja
const FD={W:.1940,H:.1400,D:.1300,y0:.0045,V:[.0131,.0834],A:[.0629,.0840],p:[.0279,.0297],n:[.0469,.0297],ac:[-.0702,-.0507,-.0313],yac:.0296,led:[-.0696,.1090],lim:[.0630,.1088],fus:[-.0701,.0834]};
// la espalda, como la de las demás cajas (espaldaAZ), con la tecla del interruptor de red aparte, para que bascule. Devuelve su sitio
function espaldaI(B,W,H,D,xr,yr,L,id){const bw=W-2*CJ.m,y0=H*CJ.y0,y1=H*CJ.y1,n=8,p=(y1-y0)/n,E=MX(0,0,-D,0,Math.PI);B.push(E);B.add(rbox(bw-.0300,y1-y0-.0006,.0030,.0004,.012,1),ME.ala,MX(0,(y0+y1)/2,-.0022)).add(rbox(bw,y0-.0004,.0060,.0012,.014,2),ME.azm,MX(0,y0/2+.0002,-.0030));
 for(const s of[-1,1]){B.add(rbox(.0158,y1-y0-.0002,.0040,.0006,.012,1),ME.ala,MX(s*(bw/2-.0072),(y0+y1)/2,-.0022));for(let i=0;i<n;i++)B.add(rbox(.0156,p-.0030,.0024,.0008,.016,1),ME.ala,MX(s*(bw/2-.0071),y0+(i+.5)*p,.0002))}
 for(const i of ABI)B.add(rbox(.0044,.0200,.0012,.0005,.02,1),M.blk2,MX(i*.0092,y0*.46,-.0004));
 B.add(rbox(.0300,.0420,.0030,.0020,.012,2),M.pla,MX(xr,yr+.0085,.0002)).add(rbox(.0230,.0092,.0040,.0008,.012,2),M.pla,MX(xr,yr+.0225,.0006)).add(rbox(.0100,.0012,.0010,.0003,.01,1),M.blk2,MX(xr,yr+.0225,.0026)).add(rbox(.0220,.0142,.0026,.0008,.012,2),M.pla,MX(xr,y1-.0098,.0002));
 placaC(B,.0640,.0350,L,'esp'+id,MX(xr+.0580,(y0+y1)/2-.0040,-.0006));B.pop();return mul(E,MX(xr,y1-.0098,.0004))}
// tecla basculante de red, I a la derecha y O a la izquierda. m: su sitio en el aparato; .pon(encendida)
function teclaR(O,m,k=1){const g0=new THREE.Group(),g=new THREE.Group();O.g.add(g0);g0.applyMatrix4(m);g0.add(g);const B=new Cuerpo(g);B.add(rbox(.0190*k,.0112*k,.0050,.0010,.010,2),MP.cas);rotulo(B,.0170*k,.0080*k,14,(x,a,h)=>{x.fillStyle=x.strokeStyle='#e8e9e6';x.lineWidth=.55*k;x.beginPath();x.arc(4*k,h/2,1.6*k,0,7);x.stroke();x.fillRect(12.6*k,h/2-1.7*k,.7*k,3.4*k)},'ior'+k,MX(0,0,.00262));B.done();const z=new THREE.Mesh(new THREE.PlaneGeometry(.0250*k,.0180*k),new THREE.MeshBasicMaterial({visible:false}));z.position.z=.0060;z.userData={pick:true,noFit:true,noFis:true};g0.add(z);return {g,B,z,pon(v){g.rotation.y=v?.12:-.12}}}
// o: k, clave; cl: {p: [[color, hacia dónde sale el cable], …], n: […]}, clavijas apiladas en cada borne
function fuenteDC(o){const O=apa(o.k),B=O.B=new Cuerpo(O.g),{W,H,D,y0}=FD,F=O.F=MX(0,y0,0),Q=(q,z=0)=>MX(q[0],q[1],z);B.push(F);cajaAZ(B,W,H,D,{n:2});const sr=espaldaI(B,W,H,D,-.0460,.0590,['Fuente regulada','230 V ∼  50/60 Hz','Fusible  T 0,3 A','0…12 V ⎓ 2 A · 6 V, 12 V ∼ 5 A'],'fdc');tomaRed(O,B,F,D,-.0460,.0590);
 for(const s of[-1,1])for(const z of[-.022,-(D-.020)])B.add(cyl(.0088,-y0+.0001,.0008,.0010,24),M.gom,MX(s*(W/2-.022),0,z));
 hemb(B,Q(FD.p),'r');hemb(B,Q(FD.n),'b');for(const x of FD.ac)hemb(B,Q([x,FD.yac]),'k');
 // portafusibles: base moleteada y tapa que se desenrosca
 {const m=mul(Q(FD.fus),AZ);B.add(lathe([[0,.0002],[.0079,.0002],[.0079,.0030],[.0071,.0038],[.0050,.0040],[0,.0040]],.0005,72,{mod:KN(36,.03),r0:.0078}),ME.neg,m).add(lathe([[0,.0036],[.0049,.0036],[.0049,.0062],[.0043,.0068],[.0041,.0142],[.0034,.0150],[0,.0150]],.0005,48),ME.neg,m)}
 O.cl={};for(const [j,L] of Object.entries(o.cl||{})){let m=Q(FD[j],.0016);O.cl[j]=L.map(([c,a])=>{const e=clav(B,m,c,a);m=e.m;return enM(F,e)})}
 frenteAZ(B,W,H,(x,X,Y)=>{const k=q=>q*1000,az='#abd9e2',arc=(u,v,r,a,b)=>{x.beginPath();x.arc(X(u),Y(v),r,(a-90)*DEG,(b-90)*DEG);x.stroke()},caj=(a,b,c,d,r)=>{x.beginPath();x.roundRect(X(a),Y(d),b-a,d-c,r);x.fill()},[vx,vy]=FD.V.map(k),[ax,ay]=FD.A.map(k);
  // campos azules que unen cada mando con su salida
  x.fillStyle=az;caj(-82.6,-17.7,19.3,54.7,1.6);caj(9.9,64.9,19.3,54.7,1.6);caj(9.9,64.9,62.2,69.2,1.6);caj(9.9,16.3,64,vy,1.2);caj(ax-3.2,ax+3.2,64,ay,1.2);caj(35.1,40.4,53,64,.1);for(const [u,v] of[[vx,vy],[ax,ay]]){x.beginPath();x.arc(X(u),Y(v),10.8,0,7);x.fill()}
  x.fillStyle=x.strokeStyle='#22262b';tx(x,'Fuente de alimentación',X(-77.4),Y(119.4),5.6,'left',600);tx(x,'regulada 0…12 V',X(-77.4),Y(113.2),5.6,'left',600);tx(x,'Encendida',X(-69.6),Y(100.8),4.2);
  x.lineWidth=.55;arc(vx,vy,14,-135,135);arc(ax,ay,14,-135,135);x.lineWidth=.45;dialR(x,X(vx),Y(vy),6,14,16.4,-135,135);dialR(x,X(ax),Y(ay),10,14,16.4,-135,135);
  for(let v=0;v<=12;v+=2){const a=(-135+22.5*v)*DEG,r=19.6;tx(x,String(v),X(vx+r*Math.sin(a)),Y(vy+r*Math.cos(a)-1.5),4.2)}
  for(let i=0;i<=10;i++){const a=(-135+27*i)*DEG,r=i===0||i===5||i===10?19.4:20.6;tx(x,i%5?(i*.2).toFixed(1).replace('.',','):String(i/5),X(ax+r*Math.sin(a)),Y(ay+r*Math.cos(a)-1.4),3.9)}
  tx(x,'V',X(vx),Y(64.2),4.2);tx(x,'A',X(ax),Y(64.2),4.2);
  tx(x,'AC',X(-50.7),Y(49.6),4.4);tx(x,'máx. 5 A',X(-50.7),Y(44.4),4.0);['0','6 V∼','12 V∼'].forEach((t,i)=>tx(x,t,X(k(FD.ac[i])),Y(38.8),4.0));
  tx(x,'DC',X(37.4),Y(49.6),4.4);tx(x,'0…12 V ⎓ / 0…2 A',X(37.4),Y(38.8),4.0);tx(x,'+',X(18.6),Y(28.2),5.0);tx(x,'−',X(56.4),Y(28.2),5.0)},'fdc');
 B.pop();B.done();
 O.V=mandoG(O,F,...FD.V,{v1:12,rd:.0225});O.A=mandoG(O,F,...FD.A,{v1:2,rd:.0225});O.led=piloto(O,mul(F,Q(FD.led)),PIV,PIVo,.0021);O.lim=piloto(O,mul(F,Q(FD.lim)),PIR,PIRo,.0021);O.sw=teclaR(O,mul(F,sr));
 // encendida o apagada: la tecla de detrás, el piloto verde y el del límite de corriente
 O.enc=v=>{O.on=!!v;O.led(O.on);O.sw.pon(O.on);if(!O.on)O.lim(0)};O.enc(true);O.lim(0);{const z=O.zl=new THREE.Mesh(new THREE.PlaneGeometry(.0300,.0200),new THREE.MeshBasicMaterial({visible:false}));z.applyMatrix4(mul(F,MX(FD.led[0],FD.led[1]-.0040,.0010)));z.userData={pick:true,noFit:true,noFis:true};O.g.add(z)}O.cen=()=>hacia(O.W,0,.070,0);return O}
