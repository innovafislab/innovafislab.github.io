/* ================= generador de funciones ================= */
// Copia congelada de emo_gen.js (Electromagnetismo), con el mando de nivel de continua y la tecla del interruptor de red en piezas aparte, para que se muevan
// El del laboratorio: caja azul pequeña con el asa levantada; frente marfil con dos mandos para la frecuencia (la década y el factor de 1 a 10), uno para la forma de la onda, otro para la amplitud y uno pequeño para el nivel de continua; los que van juntos están unidos por una banda turquesa. Usa emo_pq.js y emo_fue.js (mandos y piloto)
// Sitios en milímetros del panel, desde su esquina de abajo a la izquierda, medidos en las fotos
const GF={mu:[31,64.5],fr:[70.5,64.5],on:[109.5,64.5],am:[149,64.5],of:[149,39.5],bn:[109,19.5],s:[139,19.5],m:[158,19.5],led:[158.5,101.5]};
const GMU=[.1,1,10,100,1e3,1e4]; // década del mando de la izquierda (Hz)
// espalda, como espaldaPQ (emo_pq.js), con la tecla del interruptor en su propio cuerpo (O.SW)
function espaldaPQ2(O,B,F,L,id){const {W,H,D,m}=CPQ,bw=W-2*m,xr=-.0480,T=mul(F,MX(0,0,-D,0,Math.PI));B.push(MX(0,0,-D,0,Math.PI));B.add(rbox(bw-.0120,.0660,.0024,.0008,.014,2),ME.ala,MX(0,.0665,.0004)).add(rbox(.0300,.0330,.0030,.0020,.012,2),M.pla,MX(-xr,CPY+.0040,.0016)).add(rbox(.0220,.0142,.0026,.0008,.012,2),M.pla,MX(-xr,CPY+.0300,.0016));placaC(B,.0640,.0350,L,'esp'+id,MX(-xr-.0580,.0680,.00172));B.pop();
 const s0=new THREE.Group(),sg=O.sg=new THREE.Group();O.g.add(s0);s0.applyMatrix4(mul(T,MX(-xr,CPY+.0300,.0018)));s0.add(sg);const S=O.SW=new Cuerpo(sg,{quieto:true});S.add(rbox(.0190,.0112,.0050,.0010,.012,2),MP.cas);rotulo(S,.0170,.0080,12,(x,a,h)=>{x.fillStyle=x.strokeStyle='#e8e9e6';x.lineWidth=.55;x.beginPath();x.arc(4,h/2,1.6,0,7);x.stroke();x.fillRect(12.6,h/2-1.7,.7,3.4)},'iop',MX(0,0,.00262));S.done();
 const q=mul(MX(xr,CPY,-D-.0022),MX(0,0,0,0,Math.PI));cableRed(B,q);O.red=()=>O.sal(enM(F,{p:hacia(q,0,0,.0400),d:rumbo(q,0,0,1),m:q,c:'n'}))}
// o: k, clave; cl: {s: [color, salida], m: …}: clavijas puestas en la salida (s, señal, la amarilla; m, masa, la negra)
function generador(o){const O=apa(o.k),B=O.B=new Cuerpo(O.g),F=O.F=MX(0,CPQ.h0,0),Q=(q,z=0)=>pqX(q[0],q[1],z),k=.84;B.push(F);cajaPQ(B,{a:o.a||0});espaldaPQ2(O,B,F,['Generador de funciones','230 V ∼  50/60 Hz','Fusible  T 0,25 A','0,1 Hz … 100 kHz'],'gen'+o.k);
 // salida: coaxial sobre un aro negro, y dos hembrillas
 B.add(lathe([[0,0],[.0076,0],[.0076,.0012],[.0066,.0022],[0,.0022]],.0005,36),ME.neg,mul(Q(GF.bn),AZ));bncAt(B,Q(GF.bn,.0012));hemb(B,Q(GF.s),'y');hemb(B,Q(GF.m),'k');
 O.cl={};for(const [j,[c,a]] of Object.entries(o.cl||{}))O.cl[j]=enM(F,clav(B,Q(GF[j],.0016),c,a));
 frentePQ(B,(x,X,Y)=>{const pt=(q,a,r)=>[X(q[0]+r*Math.sin(a*DEG)),Y(q[1]+r*Math.cos(a*DEG))],ra=(q,a,r0,r1)=>{x.beginPath();x.moveTo(...pt(q,a,r0));x.lineTo(...pt(q,a,r1));x.stroke()},ar=(q,r,a,b)=>{x.beginPath();x.arc(X(q[0]),Y(q[1]),r,(a-90)*DEG,(b-90)*DEG);x.stroke()},T=(t,u,v,h,al='center',w=600)=>tx(x,t,X(u),Y(v),h,al,w),rr=(a,b,c,d,r)=>{x.beginPath();const u=X(a),v=Y(d),w=c-a,h=d-b;x.moveTo(u+r,v);x.arcTo(u+w,v,u+w,v+h,r);x.arcTo(u+w,v+h,u,v+h,r);x.arcTo(u,v+h,u,v,r);x.arcTo(u,v,u+w,v,r);x.closePath();x.fill()};
  // turquesa: alrededor de los mandos, de uno a otro y bajo la salida
  x.fillStyle=TQ;for(const j of['mu','fr','on','am']){x.beginPath();x.arc(X(GF[j][0]),Y(GF[j][1]),10,0,7);x.fill()}{const a=GF.mu[0],b=GF.fr[0],y=GF.mu[1];rr(a-2.6,38,b+2.6,43,1.2);x.fillRect(X(a-2.6),Y(y),5.2,y-40);x.fillRect(X(b-2.6),Y(y),5.2,y-40);const c=GF.am;x.fillRect(X(c[0]-2.9),Y(c[1]),5.8,c[1]-39.5)}rr(98,4.6,169.5,30.4,1.6);
  x.fillStyle=x.strokeStyle='#23262b';x.lineWidth=.42;x.lineCap='butt';
  T('Generador de funciones',9,115.6,6.0,'left',700);T('Encendido',GF.led[0],106.6,4.2);
  // frecuencia: década y factor
  T('Frecuencia',50,87.2,4.8,'center',700);T('Hz',50.5,45.6,4.6);ar(GF.mu,12.6,-75,75);for(let i=0;i<6;i++){const a=-75+30*i;ra(GF.mu,a,i%5?12.6:12.0,14.4);const p=pt(GF.mu,a,i===5?17.7:i?18.6:19.4);tx10(x,i-1,p[0],p[1]+1.5)}
  ar(GF.fr,12.6,-135,135);for(let i=0;i<10;i++){const a=-135+30*i;ra(GF.fr,a,12.6,14.4);const p=pt(GF.fr,a,i===9?18.6:17.6);tx(x,String(i+1),p[0],p[1]+1.55,4.3)}
  // forma de la onda
  ar(GF.on,13.4,-30,30);for(const a of[-30,0,30])ra(GF.on,a,13.4,15.4);for(const [i,a] of[[0,-30],[1,0],[2,30]]){const [u,v]=pt(GF.on,a,18.8);x.save();x.translate(u,v);x.rotate(a*DEG*.6);x.lineWidth=.55;x.lineJoin='round';x.beginPath();if(i===0)for(let j=0;j<=24;j++){const q=j/24;(j?x.lineTo:x.moveTo).call(x,-2.7+5.4*q,-1.5*Math.sin(2*Math.PI*q))}else if(i===1){x.moveTo(-2.3,1.0);x.lineTo(-1.1,-1.7);x.lineTo(1.1,1.7);x.lineTo(2.3,-1.0)}else{x.moveTo(-2.5,0);x.lineTo(-2.5,-1.7);x.lineTo(0,-1.7);x.lineTo(0,1.7);x.lineTo(2.5,1.7);x.lineTo(2.5,0)}x.stroke();x.restore()}
  // amplitud: una cuña que engorda hacia la derecha
  T('Amplitud',GF.am[0],87.2,4.8,'center',700);{x.beginPath();for(let i=0;i<=30;i++)(i?x.lineTo:x.moveTo).call(x,...pt(GF.am,-52+3.4*i,13.0));for(let i=30;i>=0;i--)x.lineTo(...pt(GF.am,-52+3.4*i,13.2+3.4*i/30));x.closePath();x.fill()}
  T('Nivel CC',GF.of[0],46.2,4.0);
  T('Salida',124,26.4,4.4,'center',700);x.lineWidth=.5;x.beginPath();x.moveTo(X(GF.bn[0]+7.6),Y(GF.bn[1]));x.lineTo(X(GF.s[0]-7),Y(GF.s[1]));x.stroke();T('máx. 10 Vpp   Ri = 50 Ω',103.5,7.0,3.6,'left')},'gen');
 B.pop();B.done();
 O.M=mandoG(O,F,Q(GF.mu).elements[12],Q(GF.mu).elements[13],{a0:-75,a1:75,v0:0,v1:5,rd:.0225,k});O.R=mandoG(O,F,Q(GF.fr).elements[12],Q(GF.fr).elements[13],{v0:1,v1:10,rd:.0200,k});O.S=mandoG(O,F,Q(GF.on).elements[12],Q(GF.on).elements[13],{a0:-30,a1:30,v0:0,v1:2,rd:.0215,k});O.A=mandoG(O,F,Q(GF.am).elements[12],Q(GF.am).elements[13],{v0:0,v1:10,rd:.0185,k});// nivel de continua: mando pequeño, negro, hueco por delante
 O.N=mandoG(O,F,Q(GF.of).elements[12],Q(GF.of).elements[13],{a0:-140,a1:140,v0:-5,v1:5,rd:.0090,dib(q,e){q.add(lathe([[0,0],[.0038,0],[.0038,.0012],[.0033,.0018],[.0031,.0100],[.0023,.0104],[.0021,.0082],[0,.0082]],.0004,30,{mod:KN(14,.04),r0:.0030}),ME.neg,AZ).add(rbox(.0006,.0022,.0004,.0001,.01,1),M.wht,MX(0,.0010,.0083))}});
 O.led=piloto(O,mul(F,Q(GF.led)),PIV,PIVo,.0017);O.pon=v=>{O.led(v);O.sg.rotation.y=v?.10:-.10};O.pon(1);
 O.vista=()=>{const m=mul(O.W,F),n=rumbo(m,0,0,1),t=2*Math.tan(CAM.fov*DEG/2),d=.165/t,w=.215/(t*CAM.aspect);return [hacia(m,0,.0700-(TALL?0:.030),0),Math.max(d*(TALL?1:1.22),w),Math.atan2(n.x,n.z),.20]};O.cen=()=>hacia(O.W,0,.08,-.03);return O}
