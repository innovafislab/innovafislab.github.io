/* ================= amplificador de baja frecuencia y contador digital, con todos sus mandos vivos ================= */
// Los de acu.js (puesto 1), medidos en la foto del montaje de Vibración de cuerdas del laboratorio (20 sep 2024). Aquí los mandos giran, los pulsadores se hunden, los pilotos siguen lo que se elige y el interruptor de detrás los apaga. Va detrás de amp_base.js, amp_py.js, caja.js y acu.js, en su mismo ámbito
const aroP=(B,m)=>B.add(ring(.0059,.0067,0,.0002,.0001,34),M.blk2,mul(m,AZ)),pulsaV=(O,F,q)=>botonG(O,mul(F,PNL(...q)),b=>b.add(G_PUL,M.wht,AZ),{d:.0022,r:.0085,z:.0092});
// interruptor de la red, en la espalda: SW, la tecla; pon(1), encendido
const interD=O=>{const s0=new THREE.Group(),sg=new THREE.Group(),SW=new Cuerpo(sg);O.g.add(s0);s0.add(sg);return {SW,fin(F,D){SW.done();s0.applyMatrix4(mul(F,MX(0,0,-D,0,Math.PI),MX(...SW.sit)))},pon(v){sg.rotation.y=v?.10:-.10}}};
// vistas de cerca, por delante y por detrás
const vistaF=(O,F)=>()=>{const n=rumbo(mul(O.W,F),0,0,1);return [hacia(mul(O.W,F),0,.084,0),TALL?.60:.42,Math.atan2(n.x,n.z),Math.asin(n.y)+.08]},vistaD=(O,F,x)=>()=>{const n=rumbo(mul(O.W,F),0,0,-1);return [hacia(mul(O.W,F),x,.090,-ACD),.34,Math.atan2(n.x,n.z),.20]};
// o.cl: clavijas puestas: {nombre: [hembrilla, color, hacia dónde sale el cable]}; las dos de la entrada, i1 e i2, van en el adaptador
function ampliV(o){const O=apa(o.k),B=O.B=new Cuerpo(O.g),F=O.F=cajaM(0,0,0,o.t??.10);B.push(F);cajaAZ(B,ACW,ACH,ACD,{n:4});const RD=interD(O);espaldaAZ(B,ACW,ACH,ACD,-.0600,RYE,['Amplificador de BF','230 V ∼  50/60 Hz','Fusible  T 0,2 A','20 VA'],'abf'+o.k,RD.SW);RD.fin(F,ACD);tomaRed(O,B,F,ACD,-.0600,RYE);
 const A=ABF,H={};aroP(B,PNL(...A.ac));bncR(B,PNL(...A.in));bncR(B,PNL(...A.b1));bncR(B,PNL(...A.b2));hemb(B,PNL(...A.y),'y');hemb(B,PNL(...A.r),'r');hemb(B,PNL(...A.k1),'k');hemb(B,PNL(...A.k2),'k');
 if(o.bin)bncPlug(B,PNL(...A.in));for(const j of['y','k1','r','k2'])H[j]=PNL(...A[j],.0016);O.cl={};for(const [n,[j,c,a]] of Object.entries(o.cl||{}))O.cl[n]=enM(F,clav(B,H[j],c,a));O.bnc=enM(F,{p:hacia(PNL(...A.b1),0,0,BNCL),d:V3(0,0,1),m:PNL(...A.b1),c:'n'});if(o.bnc)bncPlug(B,PNL(...A.b1));
 frenteAZ(B,ACW,ACH,(x,X,Y)=>{const T=(t,a,b,h=3.9,al='center',w=500)=>tx(x,t,X(a),Y(b),h,al,w);x.lineWidth=.55;T('AMPLIFICADOR DE BAJA FRECUENCIA',-96,147.8,4.9,'left');T('ENCENDIDO',57.9,132.6,3.5);T('AMPLITUD',57.9,108.6);T('CAL',68.2,76.4,3.9,'left');
  // arco de la amplitud, cada vez más grueso
  {const n=26,[a,b]=A.amp;x.beginPath();for(const s of[1,-1])for(let i=0;i<=n;i++){const u=s>0?i/n:1-i/n,t=(-42+88*u)*DEG,r=s>0?10.6+1.7*u:10.4;x.lineTo(X(a+r*Math.sin(t)),Y(b+r*Math.cos(t)))}x.closePath();x.fill()}
  T('AMPLIFICACIÓN',-63.8,108.3);{const [a,b]=A.sel;x.lineWidth=.62;x.beginPath();x.arc(X(a),Y(b),9.2,(-45-90)*DEG,(45-90)*DEG);x.stroke();for(let i=0;i<4;i++){const t=(-45+30*i)*DEG;x.beginPath();x.moveTo(X(a+9.2*Math.sin(t)),Y(b+9.2*Math.cos(t)));x.lineTo(X(a+12.4*Math.sin(t)),Y(b+12.4*Math.cos(t)));x.stroke();diez(x,'⁰¹²³'.length?String(i):'',X(a+[-14.2,-6.0,5.0,13.0][i]),Y([94.8,100,100.2,95.2][i]),3.7)}}
  T('AC',-28.2,101);T('DC',-17.9,101);x.lineWidth=.6;x.beginPath();x.moveTo(X(-22.4),Y(105));x.lineTo(X(-23.8),Y(102.6));x.lineTo(X(-22.3),Y(102.6));x.lineTo(X(-23.6),Y(100));x.stroke();x.lineWidth=.5;
  for(const [q,u] of[[-28.2,2.2],[-17.9,1]]){x.beginPath();x.moveTo(X(q-1.8),Y(95.8));x.lineTo(X(q-1.1),Y(95.8));x.lineTo(X(q-1.1),Y(95.8+u));x.lineTo(X(q+1.1),Y(95.8+u));x.lineTo(X(q+1.1),Y(95.8));x.lineTo(X(q+1.8),Y(95.8));x.stroke()}
  T('SEÑAL',38.9,57.4);T('EFICAZ',79.4,57.4);T('SALIDA',59.2,35.6);T('ENTRADA',-83.5,33.2);x.lineWidth=.6;tierra(x,X(28.1),Y(22.6));tierra(x,X(69.1),Y(22.6))},'abf');
 B.pop();pieAZ(B,F,ACW,o.t??.10,ACD);B.done();
 O.sel=mandoG(O,F,mm(A.sel[0]),mm(A.sel[1]),{a0:-45,a1:45,v0:0,v1:3,rd:.0165});O.amp=mandoG(O,F,mm(A.amp[0]),mm(A.amp[1]),{a0:-134,a1:134,v0:0,v1:1,rd:.0150});O.ac=pulsaV(O,F,A.ac);O.led=piloto(O,mul(F,PNL(...A.led)),PIV,PIVo,.0016);
 O.bin=enM(F,{p:hacia(PNL(...A.in),0,0,BNCL),d:V3(0,0,1),m:PNL(...A.in),c:'n'});O.vista=vistaF(O,F);O.detras=vistaD(O,F,-.0300);
 // s: am, amplificación (0 a 3); av, amplitud (0 a 1); cp, acoplo (1, continua); on, encendido
 O.pon=s=>{O.sel.pon(s.am);O.amp.pon(s.av);O.ac.g.position.z=s.cp?-.0026:0;O.led(s.on);RD.pon(s.on)};O.SW=RD.SW;O.h=j=>mul(O.W,F,H[j]);O.cen=()=>hacia(O.W,0,.105,0);return O}
// O.D: la pantalla (Disp); O.D.set(texto) la cambia. O.puerta(v): piloto de la puerta, encendido mientras cuenta
function contadorV(o){const O=apa(o.k),B=O.B=new Cuerpo(O.g),F=O.F=cajaM(0,0,0,o.t??.10),C=CDG,H={};B.push(F);cajaAZ(B,ACW,ACH,ACD,{n:5});const RD=interD(O);espaldaAZ(B,ACW,ACH,ACD,-.0600,RYE,['Contador digital','230 V ∼  50/60 Hz','Fusible  T 0,5 A','30 VA'],'cdg'+o.k,RD.SW);RD.fin(F,ACD);tomaRed(O,B,F,ACD,-.0600,RYE);
 B.add(rbox(mm(C.v[2]),mm(C.v[3]),.0014,.0004,.020,1),M.pla,PNL(C.v[0],C.v[1],.0004));for(const x of C.bot)aroP(B,PNL(x,C.by));
 // los pilotos, en una sola pieza: uL dice cuáles lucen. 0 a 5, la primera columna; 6 a 11, la segunda (empieza en la tercera fila); 12 a 17, la tercera
 const uL={value:new Float32Array(18)},LM=mat('#5a1512',.26,0,{id:'cled'+o.k,uv:true,uniforms:{uL},head:'uniform float uL[18];',frag:'{float e=0.;for(int i=0;i<18;i++)if(abs(vUU.x-float(i))<.5)e=uL[i];diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.07,.03),e);totalEmissiveRadiance+=vec3(.95,.07,.02)*e;}'}),luz=(i,x,y)=>{const g=cyl(.0014,0,.0012,.0005,14).clone(),n=g.attributes.position.count,u=new Float32Array(2*n);for(let k=0;k<n;k++)u[2*k]=i;g.setAttribute('uv',new THREE.BufferAttribute(u,2));B.add(g,LM,mul(PNL(x,y),AZ))};
 for(let i=0;i<6;i++){luz(i,C.l1,C.ly(i));if(i>1)luz(6+i,C.l2,C.ly(i));luz(12+i,C.l3,C.ly(i))}ledAt(B,PNL(...C.g),M.gry,.0014);
 bncR(B,PNL(...C.bnc),M.pla);for(const j of['p','s1','t1','v1'])hemb(B,PNL(...C[j]),'r');for(const j of['n','s2','t2','v2'])hemb(B,PNL(...C[j]),'b');for(const j of['p','n','v1','v2'])H[j]=PNL(...C[j],.0016);O.cl={};for(const [n,[j,c,a]] of Object.entries(o.cl||{}))O.cl[n]=enM(F,clav(B,H[j],c,a));
 frenteAZ(B,ACW,ACH,(x,X,Y)=>{const T=(t,a,b,h=3.7,al='center',w=500)=>tx(x,t,X(a),Y(b),h,al,w);T('CONTADOR DIGITAL',-92.5,147.3,5.1,'left');['PUERTA','ms','s','kHz','imp','imp/s'].forEach((t,i)=>T(t,12.4,C.ly(i)-1.3,3.6,'left'));['CRONO','TIEMPO','FREC.','IMP.'].forEach((t,i)=>T(t,32.6,C.ly(i+2)-1.3,3.6,'left'));
  // flancos y pulsos con los que se dispara
  x.lineWidth=.5;const fl=(a,b,u)=>{x.beginPath();x.moveTo(X(a-1.1),Y(b-1.5*u));x.lineTo(X(a),Y(b-1.5*u));x.lineTo(X(a),Y(b+1.5*u));x.lineTo(X(a+1.1),Y(b+1.5*u));x.stroke()},pu=(a,b,u)=>{x.beginPath();x.moveTo(X(a-2),Y(b-1.6*u));x.lineTo(X(a-1.3),Y(b-1.6*u));x.lineTo(X(a-1.3),Y(b+1.6*u));x.lineTo(X(a+1.3),Y(b+1.6*u));x.lineTo(X(a+1.3),Y(b-1.6*u));x.lineTo(X(a+2),Y(b-1.6*u));x.stroke()};
  [[-1,1],[1,-1],[-1,-1],[1,1]].forEach((q,i)=>{fl(54.4,C.ly(i),q[0]);fl(64,C.ly(i),q[1])});pu(55.4,C.ly(4),1);pu(55.4,C.ly(5),-1);
  // altavoz: ranuras y dibujo
  for(let i=0;i<4;i++)x.fillRect(X(77.6),Y(142.5-3.8*i)-.75,13.6,1.5);x.lineWidth=.55;x.beginPath();x.moveTo(X(80.2),Y(99.6));x.lineTo(X(80.2),Y(102.6));x.lineTo(X(83),Y(102.6));x.lineTo(X(87),Y(105.6));x.lineTo(X(87),Y(96.6));x.lineTo(X(83),Y(99.6));x.closePath();x.moveTo(X(83),Y(99.6));x.lineTo(X(83),Y(102.6));x.stroke();
  ['INICIO','PARO','CERO','PANTALLA','FUNCIÓN','DISPARO'].forEach((t,i)=>T(t,C.bot[i],73.8,3.6));T('ENTRADA',-75,35.6);T('INICIO/PARO',39.8,35.6);T('PARO',59.4,35.6);T('5 V',85,35.6);
  // tubo contador
  x.lineWidth=.55;x.beginPath();x.moveTo(X(-90),Y(57.4));x.lineTo(X(-90),Y(63.7));x.lineTo(X(-81),Y(63.7));x.arc(X(-81),Y(60.55),3.15,-Math.PI/2,Math.PI/2);x.closePath();x.moveTo(X(-85.8),Y(60.5));x.lineTo(X(-77.6),Y(60.5));x.stroke();x.beginPath();x.arc(X(-87.8),Y(61.7),.6,0,7);x.fill()},'cdg');
 B.pop();pieAZ(B,F,ACW,o.t??.10,ACD);B.done();
 O.bt=C.bot.map(x=>pulsaV(O,F,[x,C.by]));O.SW=RD.SW;O.vista=vistaF(O,F);O.detras=vistaD(O,F,-.0300);
 // s: on, encendido; fn, función (0, crono; 1, tiempo; 2, frecuencia; 3, impulsos); un, unidad (1, ms; 2, s; 3, kHz; 4, imp; 5, imp/s); tr, disparo (0 a 5); al, altavoz; pu, la puerta, abierta
 O.pon=s=>{const L=uL.value;L.fill(0);if(s.on){L[0]=s.pu;L[s.un]=1;L[8+s.fn]=1;L[12+s.tr]=1}O.bt[6].g.position.z=s.al?-.0026:0;RD.pon(s.on)};
 O.D=new Disp(580,190,(x,w,h,s)=>{x.fillStyle='#150504';x.fillRect(0,0,w,h);if(!s.trim())return;const k=2.7,W=seg7W(s)*k;seg7Text(x,(w-W)/2+4,(h-52*k)/2,s,k,'#ff4a24','rgba(255,70,40,.07)')});O.P=dispMesh(O.g,mm(C.v[2]-3.2),mm(C.v[3]-1.4),dispMat(O.D.t),mul(F,PNL(C.v[0],C.v[1],.0012)));
 O.h=j=>mul(O.W,F,H[j]);O.cen=()=>hacia(O.W,0,.105,0);return O}
