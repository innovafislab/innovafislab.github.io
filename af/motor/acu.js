/* ================= amplificador de baja frecuencia y contador digital ================= */
// Los del montaje de Vibración de cuerdas del laboratorio (foto del 20 sep 2024), con el frente enderezado y medido sobre la foto. Sin marcas y con los rótulos en español. Usa amp_base.js, amp_py.js y caja.js, en el mismo ámbito
// Sitios en milímetros: x, desde el centro de la caja; y, desde su borde de abajo
const ACW=.2250,ACH=.1680,ACD=.2000,PNL=(x,y,z=0)=>MX(mm(x),mm(y),z);
const ABF={in:[-63.4,45.8],sel:[-63.4,85.8],amp:[57.9,86.4],ac:[-23.1,85.4],led:[57.9,128],y:[28.1,46],b1:[49.1,46],r:[69.1,46],b2:[90,46],k1:[28.1,28.2],k2:[69.1,28.2]},
 CDG={v:[-46.9,127.55,91.2,29.9],l1:9,l2:29.2,l3:49.4,ly:i=>141.1-5.5*i,g:[-85.7,100.4],bot:[-85.7,-65.3,-44.9,9,29.2,49.4,84.6],by:86.4,bnc:[-85.6,46],p:[-65,46],n:[-65,28.3],s1:[41.6,46],s2:[41.6,28.2],t1:[59.4,46],t2:[59.4,28.2],v1:[85,46],v2:[85,28.2]};
// mando que no se toca, como los de mandoG; a: hacia dónde apunta (grados, 0 arriba)
const mandoQ=(B,m,a)=>{const e=mul(m,MX(0,0,0,0,0,-a*DEG));return B.add(G_MP1,ME.neg,mul(e,AZ)).add(G_MP2,MTA,mul(e,AZ)).add(rbox(.0008,.0060,.0004,.0001,.01,1),M.blk2,mul(e,MX(0,.0036,.0153))).add(rbox(.0009,.0008,.0118,.0002,.01,1),M.wht,mul(e,MX(0,.00762,.0076,.084)))};
// pulsador blanco, con la holgura de su agujero
const G_PUL=lathe([[0,0],[.0060,0],[.0060,.0086],[0,.0086]],.0010,34),pulsaB=(B,m)=>B.add(ring(.0059,.0067,0,.0002,.0001,34),M.blk2,mul(m,AZ)).add(G_PUL,M.wht,mul(m,AZ));
// conector coaxial de panel, con su arandela de plástico
const bncR=(B,m,mt=M.wht)=>{B.add(lathe([[0,0],[.0072,0],[.0072,.0016],[0,.0016]],.0005,36),mt,mul(m,AZ)).add(G_BNC,M.nik,mul(m,MX(0,0,.0012),AZ)).add(cyl(.0009,.003,.0095,.0002,10),M.bra,mul(m,AZ));for(const s of[-1,1])B.add(cyl(.0009,.0046,.0060,.0002,10),M.nik,mul(m,MX(0,0,.0097),MX(0,0,0,0,0,-s*Math.PI/2)));return B};
/* ----- adaptador de coaxial a dos clavijas de 4 mm: se enchufa en un conector del panel (m) y deja dos bornes negros, a los lados. Devuelve sus dos hembrillas, a AD4 del panel ----- */
const AD4=.0400;function adap4(B,m){B.add(lathe([[0,.0036],[.0072,.0036],[.0076,.0046],[.0076,.0126],[.0066,.0138],[.0066,.0160],[0,.0160]],.0004,36,{mod:KN(16,.05),r0:.0074}),M.nik,mul(m,AZ)).add(rbox(.0350,.0165,.0150,.0030,.010,2),M.pla,mul(m,MX(0,0,.0232)));
 return [-1,1].map(s=>{const q=mul(m,MX(s*.0095,0,0));B.add(lathe([[0,.0300],[.0044,.0300],[.0044,.0312],[.0056,.0318],[.0056,.0392],[.0050,.0400],[0,.0400]],.0004,40,{mod:KN(18,.06),r0:.0055}),M.pla,mul(q,AZ)).add(ring(.0020,.0027,.0396,.0404,.0002,18),M.nik,mul(q,AZ)).add(lathe([[.0021,.0402],[0,.0402]],.0001,14),M.blk2,mul(q,AZ));return mul(q,MX(0,0,AD4+.0004))})}
// 10 elevado a e
const diez=(x,e,X,Y,h)=>{x.font='500 '+h+'px '+FONT;x.textAlign='left';const w=x.measureText('10').width;x.fillText('10',X-w/2-.6,Y);x.font='500 '+h*.62+'px '+FONT;x.fillText(e,X+w/2-.4,Y-h*.42)};
const tierra=(x,X,Y)=>{x.beginPath();x.moveTo(X,Y);x.lineTo(X,Y+2.9);for(const [d,w] of[[2.9,2.9],[4.5,1.9],[6,1]]){x.moveTo(X-w,Y+d);x.lineTo(X+w,Y+d)}x.stroke()};
// o.cl: clavijas puestas: {nombre: [hembrilla, color, hacia dónde sale el cable]}; las dos de la entrada, i1 e i2, van en el adaptador
function ampliBF(o){const O=apa(o.k),B=O.B=new Cuerpo(O.g),F=O.F=cajaM(0,0,0,o.t??.10);B.push(F);cajaAZ(B,ACW,ACH,ACD,{n:4});espaldaAZ(B,ACW,ACH,ACD,-.0600,RYE,['Amplificador de BF','230 V ∼  50/60 Hz','Fusible  T 0,2 A','20 VA'],'abf'+o.k);tomaRed(O,B,F,ACD,-.0600,RYE);
 const A=ABF,H={};mandoQ(B,PNL(...A.sel),15);mandoQ(B,PNL(...A.amp),134);pulsaB(B,PNL(...A.ac));ledAt(B,PNL(...A.led),LEDV,.0016);bncR(B,PNL(...A.in));bncR(B,PNL(...A.b1));bncR(B,PNL(...A.b2));hemb(B,PNL(...A.y),'y');hemb(B,PNL(...A.r),'r');hemb(B,PNL(...A.k1),'k');hemb(B,PNL(...A.k2),'k');
 [H.i1,H.i2]=adap4(B,PNL(...A.in));for(const j of['y','k1','r','k2'])H[j]=PNL(...A[j],.0016);O.cl={};for(const [n,[j,c,a]] of Object.entries(o.cl||{}))O.cl[n]=enM(F,clav(B,H[j],c,a));O.bnc=enM(F,{p:hacia(PNL(...A.b1),0,0,BNCL),d:V3(0,0,1),m:PNL(...A.b1),c:'n'});if(o.bnc)bncPlug(B,PNL(...A.b1));
 frenteAZ(B,ACW,ACH,(x,X,Y)=>{const T=(t,a,b,h=3.9,al='center',w=500)=>tx(x,t,X(a),Y(b),h,al,w);x.lineWidth=.55;T('AMPLIFICADOR DE BAJA FRECUENCIA',-96,147.8,4.9,'left');T('ENCENDIDO',57.9,132.6,3.5);T('AMPLITUD',57.9,108.6);T('CAL',68.2,76.4,3.9,'left');
  // arco de la amplitud, cada vez más grueso
  {const n=26,[a,b]=A.amp;x.beginPath();for(const s of[1,-1])for(let i=0;i<=n;i++){const u=s>0?i/n:1-i/n,t=(-42+88*u)*DEG,r=s>0?10.6+1.7*u:10.4;x.lineTo(X(a+r*Math.sin(t)),Y(b+r*Math.cos(t)))}x.closePath();x.fill()}
  T('AMPLIFICACIÓN',-63.8,108.3);{const [a,b]=A.sel;x.lineWidth=.62;x.beginPath();x.arc(X(a),Y(b),9.2,(-45-90)*DEG,(45-90)*DEG);x.stroke();for(let i=0;i<4;i++){const t=(-45+30*i)*DEG;x.beginPath();x.moveTo(X(a+9.2*Math.sin(t)),Y(b+9.2*Math.cos(t)));x.lineTo(X(a+12.4*Math.sin(t)),Y(b+12.4*Math.cos(t)));x.stroke();diez(x,'⁰¹²³'.length?String(i):'',X(a+[-14.2,-6.0,5.0,13.0][i]),Y([94.8,100,100.2,95.2][i]),3.7)}}
  T('AC',-28.2,101);T('DC',-17.9,101);x.lineWidth=.6;x.beginPath();x.moveTo(X(-22.4),Y(105));x.lineTo(X(-23.8),Y(102.6));x.lineTo(X(-22.3),Y(102.6));x.lineTo(X(-23.6),Y(100));x.stroke();x.lineWidth=.5;
  for(const [q,u] of[[-28.2,2.2],[-17.9,1]]){x.beginPath();x.moveTo(X(q-1.8),Y(95.8));x.lineTo(X(q-1.1),Y(95.8));x.lineTo(X(q-1.1),Y(95.8+u));x.lineTo(X(q+1.1),Y(95.8+u));x.lineTo(X(q+1.1),Y(95.8));x.lineTo(X(q+1.8),Y(95.8));x.stroke()}
  T('SEÑAL',38.9,57.4);T('EFICAZ',79.4,57.4);T('SALIDA',59.2,35.6);T('ENTRADA',-83.5,33.2);x.lineWidth=.6;tierra(x,X(28.1),Y(22.6));tierra(x,X(69.1),Y(22.6))},'abf');
 B.pop();pieAZ(B,F,ACW,o.t??.10,ACD);B.done();O.h=j=>mul(O.W,F,H[j]);O.cen=()=>hacia(O.W,0,.105,0);return O}
// O.D: la pantalla (Disp); O.D.set(texto) la cambia. O.puerta(v): piloto de la puerta, encendido mientras cuenta
function contadorD(o){const O=apa(o.k),B=O.B=new Cuerpo(O.g),F=O.F=cajaM(0,0,0,o.t??.10),C=CDG,H={};B.push(F);cajaAZ(B,ACW,ACH,ACD,{n:5});espaldaAZ(B,ACW,ACH,ACD,.0500,RYE,['Contador digital','230 V ∼  50/60 Hz','Fusible  T 0,5 A','30 VA'],'cdg'+o.k);tomaRed(O,B,F,ACD,.0500,RYE);
 B.add(rbox(mm(C.v[2]),mm(C.v[3]),.0014,.0004,.020,1),M.pla,PNL(C.v[0],C.v[1],.0004));for(const x of C.bot)pulsaB(B,PNL(x,C.by));
 for(let i=1;i<6;i++)ledAt(B,PNL(C.l1,C.ly(i)),i===3?LEDR:LEDO,.0014);for(let i=2;i<6;i++)ledAt(B,PNL(C.l2,C.ly(i)),i===4?LEDR:LEDO,.0014);for(let i=0;i<6;i++)ledAt(B,PNL(C.l3,C.ly(i)),i?LEDO:LEDR,.0014);ledAt(B,PNL(...C.g),M.gry,.0014);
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
 B.pop();pieAZ(B,F,ACW,o.t??.10,ACD);B.done();O.puerta=piloto(O,mul(F,PNL(C.l1,C.ly(0))),PIV,M.gry,.0014);O.puerta(0);
 O.D=new Disp(580,190,(x,w,h,s)=>{x.fillStyle='#150504';x.fillRect(0,0,w,h);const k=2.7,W=seg7W(s)*k;seg7Text(x,(w-W)/2+4,(h-52*k)/2,s,k,'#ff4a24','rgba(255,70,40,.07)')});O.P=dispMesh(O.g,mm(C.v[2]-3.2),mm(C.v[3]-1.4),dispMat(O.D.t),mul(F,PNL(C.v[0],C.v[1],.0012)));
 O.h=j=>mul(O.W,F,H[j]);O.cen=()=>hacia(O.W,0,.105,0);return O}
