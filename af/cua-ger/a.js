/* ================= el sitio de cada cosa ================= */
// Como en la foto de la ficha: a la izquierda la fuente; en el centro el soporte, con el módulo a su derecha, y delante, a la derecha, el polímetro. En el móvil en vertical, la fuente y el polímetro van delante y el módulo, detrás y más alto.
// fue y pol: [x, z, giro]; sop: [x, z, giro de la base]; yc: altura de la varilla que sujeta el módulo; mod: [x, z] del centro del módulo
const MW=.160,MH=.105,MD=.025,MXC=.0570+MW/2,MZC=.0240,YTOP=.0120; // módulo: ancho, alto y fondo; su centro respecto de la varilla del soporte, y lo que sobresale por encima de su varilla
const LAY={S:{fue:[-.232,-.062,.16],sop:[0,0,Math.PI/2],yc:.212,pol:[.300,.108,-.24]},T:{fue:[-.085,.100,.05],sop:[-.105,-.150,Math.PI/2],yc:.262,pol:[.105,.130,-.06]}};
for(const k in LAY){const l=LAY[k];l.mod=[l.sop[0]+MXC,l.sop[1]+MZC]}
const LY=()=>LAY[TALL?'T':'S'],CTF=-.13,YF=.030; // inclinación de la fuente y altura de su borde
/* ================= la fuente: continua de 0 a 12 V y alterna de 6 y 12 V. 194 × 140 × 130 mm ================= */
const FW=.194,FH=.140,FD=.130,FUE=new THREE.Group();SC.add(FUE);const PF=mul(MX(0,YF,0),MX(0,0,0,CTF)),FX=(x,y,z=0)=>mul(PF,MX(mm(x),mm(y),CUZ+z)),FSK={a0:[-78,26],a6:[-59,26],a12:[-40,26],dp:[29,26],dn:[52,26]},FMA=[[8,75],[63,75]],FBO=[-76,82];
const FUB=new Body(FUE);{FUB.push(PF);cajaIN(FUB,FW,FH,FD);espaldaPH(FUB,FW,FH,FD,-.052,.044,['Fuente de alimentación','230 V ~  50/60 Hz','Fusible  T 1 A','90 VA'],'fg');
 for(const [k,c] of[['a0',CU.neg],['a6',CU.neg],['a12',CU.neg],['dp',CU.roj],['dn',M.blu]])sockIN(FUB,MX(mm(FSK[k][0]),mm(FSK[k][1]),CUZ),c);
 // interruptor de pulsador: aro, vástago y tecla con su punto blanco
 {const q=MX(mm(FBO[0]),mm(FBO[1]),CUZ);FUB.add(ring(.0040,.0070,-.0004,.0016,.0005,34),CU.neg,mul(q,AZ)).add(ring(.0026,.0042,0,.0060,.0005,28),CU.neg,mul(q,AZ))}
 ledAt(FUB,MX(mm(63),mm(104),CUZ),LEDO,.0015);
 cuRot(FUB,.180,.126,9,(x,w,h)=>{const X=v=>w/2+v,Y=v=>h-(v-7),t=(s,a,b,z,al='center',q=600)=>{x.fillStyle='#22262b';cuT(x,s,X(a),Y(b),z,al,q)};x.fillStyle=x.strokeStyle='#22262b';t('Fuente de alimentación',-83,121,5.2,'left',700);t('Continua regulada  0…12 V',-83,113.6,4.2,'left');t('Encendido',FBO[0],92.6,3.6);
  escMando(x,X(8),Y(75),11.5,12,{0:'0',2:'2',4:'4',6:'6',8:'8',10:'10',12:'12'});t('V ⎓',8,53.4,4.4,'center',700);escMando(x,X(63),Y(75),11.5,10,{0:'0',2:'0,4',4:'0,8',6:'1,2',8:'1,6',10:'2'});t('A',63,53.4,4.4,'center',700);
  t('∼  máx. 5 A',-59,44,3.9);t('0',-78,35.4,4);t('6 V',-59,35.4,4);t('12 V',-40,35.4,4);t('0…12 V ⎓   2 A',40.5,44,3.9);t('+',29,35.8,5.4);t('−',52,35.8,5.4)},'fu',MX(0,FH/2,CUZ+.0002));
 FUB.pop();pataIN(FUB,PF,FW,FD,CTF,YF)}FUB.done();
const FLD=[LEDO,LEDV].map(c=>{const b=new Body(FUE);ledAt(b,FX(FBO[0],101),c,.0015);b.done();return b}),FBT=new THREE.Group(),FBB=new Body(FBT);FBT.applyMatrix4(FX(FBO[0],FBO[1],.0060));FUE.add(FBT);{const g=new THREE.Group();while(FBT.children.length)g.add(FBT.children[0]);FBT.add(g);FBT.g=g}
FBB.add(cyl(.0025,-.0050,.0036,.0005,24),CU.neg,AZ).add(rbox(.0022,.0022,.0004,.0001,.01),M.wht,MX(0,0,.0037)).done();
const FMD=FMA.map(p=>mandoIN(FUE,FX(...p),.0078,.0140));
/* ================= el soporte: base en Y, varilla cuadrada, nuez y varilla del módulo ================= */
const SOP=new THREE.Group();SC.add(SOP);const SOB=new Body(SOP);tripIN(SOB,0,0,Math.PI/2);rodQ(SOB,0,0,.018,.268);SOB.done();
const NUZ=new THREE.Group();SOP.add(NUZ);const NUB=new Body(NUZ);nuezPH(NUB,0,0,0,0,MZC);NUB.done();
/* ================= el módulo de efecto Hall, con la placa de germanio ================= */
// WOB: gira alrededor de la nuez cuando la mesa recibe un golpe. MOD: origen en el centro del módulo
const WOB=new THREE.Group(),MOD=new THREE.Group();SOP.add(WOB);WOB.add(MOD);MOD.position.set(MXC,YTOP-MH/2,MZC);
const F2=(u,v,z=0)=>MX(mm(u-80),mm(52.5-v),MD/2+z),B2=(u,v,z=0)=>mul(MX(mm(u-80),mm(52.5-v),-MD/2-z),MX(0,0,0,0,Math.PI)); // punto (u, v) en mm desde la esquina de arriba a la izquierda, visto de frente: en la cara de delante y en la de detrás
const MSK={h1:[70.5,10.5],h2:[89.5,10.5],u1:[34,81],u2:[126,81]},MRE={r1:[15,81],r2:[34,81]},KIP=[20,62.5],KUC=[137,62.5],MDB=[137,33],MHB=[137,31],NOU=46.5,NOV=34;
const ABS=mat('#25282b',.52,.02,{grain:.000085,gs:.075,cloud:.25,scr:.20,wear:.12,wcol:'#5b5f62',id:'abs'}),VID=mat('#1a0807',.10,0,{cloud:.1,scr:.2,id:'vidr'});
const MOB=new Body(MOD);{const a=[[-80,-52.5],[-33.5,-52.5],[-33.5,18.5],[33.5,18.5],[33.5,-52.5],[80,-52.5],[80,52.5],[-80,52.5]],o=[],n=a.length;a.forEach((p,i)=>{const e=a[(i+n-1)%n],f=a[(i+1)%n],u=q=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]);return [(q[0]-p[0])/l,(q[1]-p[1])/l,l]},A=u(e),C=u(f),r=i===2||i===3?4:2.6,s=[p[0]+A[0]*r,p[1]+A[1]*r],t=[p[0]+C[0]*r,p[1]+C[1]*r];for(let k=0;k<=5;k++){const w=k/5,v=1-w;o.push([v*v*s[0]+2*v*w*p[0]+w*w*t[0],v*v*s[1]+2*v*w*p[1]+w*w*t[1]])}const L=C[2]-2*r,m=Math.floor(L/9);for(let k=1;k<m;k++)o.push([t[0]+C[0]*L*k/m,t[1]+C[1]*L*k/m])});
 MOB.add(cuExt(o,MD,.0013,3,[],.0095),ABS,MX(0,0,-MD/2));
 // junta entre las dos mitades de la caja, y ranura de los dos lados del hueco por la que entra la placa
 for(const s of[-1,1])MOB.add(rbox(.0004,MH-.006,.0009,.0001,.03),M.blk2,MX(s*(MW/2+.00002),0,-.002)).add(rbox(.0006,.069,.0040,.0002,.03),M.blk2,MX(s*(.0335-.0001),-.0170,0));
 // tornillos de hueco hexagonal, hundidos, delante y detrás
 for(const [u,v] of[[22,10.5],[22,96],[138,10.5],[138,96]])for(const q of[F2(u,v),B2(u,v)]){MOB.add(ring(.0026,.0034,-.0004,.0003,.0002,26),CU.neg,mul(q,AZ)).add(cyl(.0027,-.0006,.0001,.0001,22),M.blk2,mul(q,AZ));tornC(MOB,mul(q,MX(0,0,-.0010),AZ),.0021,'hex',M.nik,u*.7+v)}
 for(const k in MSK)sockUP(MOB,F2(...MSK[k]),k.endsWith('1')?M.yel:M.wht);for(const k in MRE)sockUP(MOB,B2(...MRE[k]),CU.neg);
 // taladro que centra la sonda de campo, ventana de la pantalla y aro del pulsador
 MOB.add(cyl(.0031,-.0006,.0001,.0001,26),M.blk2,mul(F2(80,10.5),AZ)).add(ring(.0031,.0037,-.0004,.0003,.0002,28),CU.neg,mul(F2(80,10.5),AZ)).add(rbox(.0300,.0165,.0012,.0004,.01),VID,F2(17.5,32,-.0001));
 for(const q of[F2(...MDB),B2(...MHB)])MOB.add(ring(.0040,.0056,-.0004,.0014,.0004,34),M.nik,mul(q,AZ));
 // varilla roscada en el costado
 MOB.add(cyl(.0050,-.0800,-.0002,.0008,26),M.ste,mul(MX(-MW/2,MH/2-YTOP,0),AXX)).add(cyl(.0066,-.0050,.0002,.0006,6,{cell:.01}),M.nik,mul(MX(-MW/2,MH/2-YTOP,0),AXX));
 // detrás: toma de datos de nueve patillas
 {const q=B2(137,78);MOB.add(cuExt(cuRR(-15.4,-6.2,15.4,6.2,2),.0012,.0003,1,[],.02),M.nik,q);const p=[[-8.6,-4.1],[8.6,-4.1],[9.6,-2.9],[9.6,3.2],[8.8,4.1],[-8.8,4.1],[-9.6,3.2],[-9.6,-2.9]].map(([x,y])=>[x*(y<0?.93:1),y]);MOB.add(cuExt(p,.0058,.0003,1,[p.map(([x,y])=>[x*.93,y*.84]).reverse()],.02),M.nik,q).add(cuExt(p.map(([x,y])=>[x*.94,y*.86]),.0040,.0002,1,[],.02),M.blk2,q);for(const s of[-1,1])MOB.add(cyl(.0024,0,.0050,.0004,6),M.nik,mul(q,MX(s*.0125,0,.0006),AZ));for(let i=0;i<9;i++)MOB.add(cyl(.0005,.0030,.0052,.0002,8),M.bra,mul(q,MX(mm(i<5?(i-2)*2.76:(i-6.5)*2.76),mm(i<5?1.4:-1.4),0),AZ))}
 // rótulos de delante, en blanco
 cuRot(MOB,MW,MH,14,(x,w,h)=>{const W='#e9ebe8',t=(s,a,b,z,al='center',q=600)=>{x.fillStyle=W;cuT(x,s,a,b,z,al,q)},lin2=(...p)=>{x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](...q));x.stroke()},cd=(c,r=6.6)=>{x.lineWidth=.7;const a0=218*DEG,a1=322*DEG;for(const [p,q] of[[a0,256*DEG],[284*DEG,a1]]){x.beginPath();x.arc(c[0],c[1],r,p,q);x.stroke()}for(const [a,s] of[[a0,-1],[a1,1]]){const X=c[0]+r*Math.cos(a),Y=c[1]+r*Math.sin(a),d=a+s*Math.PI/2;x.beginPath();x.moveTo(X+1.5*Math.cos(d),Y+1.5*Math.sin(d));for(const e of[2.45,-2.45])x.lineTo(X+1.5*Math.cos(d+e),Y+1.5*Math.sin(d+e));x.closePath();x.fill()}t('0',c[0],c[1]-r+1.1,3.4);t('−',c[0]-r-2.2,c[1]+.4,4.4);t('+',c[0]+r+2.2,c[1]+.4,4.4)};x.strokeStyle=x.fillStyle=W;x.lineJoin='miter';
  x.lineWidth=.75;lin2([70.5,16.4],[70.5,22],[75,22]);lin2([89.5,16.4],[89.5,22],[85,22]);t('U_H_',80,23.6,5);
  // piloto de la calefacción, corriente y temperatura
  x.lineWidth=.6;for(const d of[-1.6,0,1.6]){x.beginPath();x.moveTo(41.2+d,20.4);x.bezierCurveTo(40.2+d,19.2,42.2+d,18.2,41.2+d,16.8);x.stroke()}lin2([38.9,21.6],[43.5,21.6]);t('mA',38.9,30.4,3.9,'left');t('°C',38.9,37.8,3.9,'left');
  t('I_p_',KIP[0],52.4,4.6);cd(KIP);t('Pantalla',MDB[0],25,3.9);t('U_H_ comp.',KUC[0],52.4,4.2);cd(KUC);
  // fuente de corriente y líneas a los bornes de la muestra
  x.lineWidth=.75;for(const q of[7.2,12.2]){x.beginPath();x.arc(q,81,3.6,0,7);x.stroke()}lin2([15.8,81],[28.6,81]);lin2([39.4,81],[46.2,81]);lin2([113.8,81],[120.6,81]);lin2([131.4,81],[146,81],[146,86]);for(const [q,l] of[[86,3],[87.3,1.9],[88.6,.9]])lin2([146-l,q],[146+l,q]);x.setLineDash([2.6,1.1]);lin2([9.7,77.4],[9.7,62.5],[14.6,62.5]);x.setLineDash([]);
  t('U_p_',34,91.6,4.6);t('U_p_',126,91.6,4.6);t('Módulo de efecto Hall',4,102.4,3.5,'left',700)},'mo',MX(0,0,MD/2+.00012));
 // rótulos de detrás
 cuRot(MOB,MW,MH,10,(x,w,h)=>{const W='#e9ebe8',t=(s,a,b,z,al='center',q=600)=>{x.fillStyle=W;cuT(x,s,w-a,b,z,al,q)};t('12 V ∼',24.5,69.6,4.6);t('máx. 35 VA',24.5,93,3.2);t('Calefacción',MHB[0],22,3.8);t('encender / apagar',MHB[0],41,3);t('Datos',137,90,3.4)},'mt',MX(0,0,-MD/2-.00012,0,Math.PI));
 placaC(MOB,.0460,.0190,['Módulo Hall','12 V ~  35 VA'],'mp',mul(MX(0,.0355,-MD/2-.0004),MX(0,0,0,0,Math.PI)))}MOB.done();
// pilotos: rojo, calefacción (delante y detrás); verdes, lo que enseña la pantalla. Apagado [0] y encendido [1]
const MLD=[[F2(35.6,19.2),B2(149,31)],[F2(35.6,29)],[F2(35.6,36.4)]].map((L,i)=>[LEDO,i?LEDV:LEDR].map((c,j)=>{const b=new Body(MOD);for(const q of L)ledAt(b,q,j?c:i?CU.lvo:LEDO,.0015);b.done();return b}));
const MDD=new Disp(420,216,(x,w,h,s)=>{x.fillStyle='#170504';x.fillRect(0,0,w,h);const k=2.9,on=s!=='off',v=on?s.padStart(3,' '):'   ';for(let i=0;i<3;i++){x.save();x.translate(66+i*112,34);x.scale(k,k);seg7(x,0,0,on?v[i]:' ','#ff3a20','rgba(255,60,36,.05)');x.restore()}});
const MDP=dispMesh(MOD,.0270,.0139,dispMat(MDD.t),F2(17.5,32,.00062));MDP.userData.noFit=true;
const KNI=mandoIN(MOD,F2(...KIP),.0050,.0120),KNU=mandoIN(MOD,F2(...KUC),.0050,.0120);
const PUL=q=>{const o=new THREE.Group(),g=new THREE.Group();o.applyMatrix4(q);MOD.add(o);o.add(g);const B=new Body(g);B.add(cyl(.0039,-.0010,.0040,.0006,30),CU.tap,AZ);B.done();return {g,B}},PDB=PUL(F2(...MDB)),PHB=PUL(B2(...MHB));
/* ================= la placa: circuito impreso con el cristal de germanio ================= */
const PLA=new Body(MOD),GEZ=.00125,PYT=.0215,PYD=.0185;{const FR4=mat('#b7a538',.40,0,{grain:.000010,gs:.012,cloud:.2,id:'fr4',frag:'{vec2 p=vOP.xy*1000./.62;float w=clamp((.00035/max(length(fwidth(vOP.xy)),1e-7)-.5)/1.4,0.,1.);float a=sin(p.x*6.2832)*sin(p.y*6.2832);diffuseColor.rgb*=1.+.07*a*w;}'}),L=73.5,W=73;
 PLA.add(cuExt([[-W/2,-L+1],[W/2,-L+1],[W/2,-5],[W/2-5,0],[-W/2+5,0],[-W/2,-5]],.0025,.0002,1,[],.010),FR4,MX(0,PYT,-.00125));
 // dibujo de las dos caras. Delante, estañado: las dos pistas de la corriente, a los extremos del cristal, y las de la sonda y la calefacción, que bajan del peine. Detrás, el meandro de cobre que calienta
 const tr=(x,c,g)=>{x.lineJoin='round';x.lineCap='round';for(const [w,q] of[[1.55,'rgba(60,50,20,.35)'],[1.25,c],[.5,g]]){x.strokeStyle=q;x.lineWidth=w;x._t()}},yk=42.0;
 cuRot(PLA,.0668,.0700,22,(x,w,h)=>{const c=w/2;for(const [r,a] of[[17,.10],[13,.12],[9,.14]]){const g=x.createRadialGradient(c,yk,2,c,yk,r);g.addColorStop(0,'rgba(120,64,18,'+a*1.6+')');g.addColorStop(1,'rgba(120,64,18,0)');x.fillStyle=g;x.fillRect(0,0,w,h)}
   x.strokeStyle='rgba(116,72,24,.20)';x.lineWidth=1.6;x.beginPath();for(let i=0;i<9;i++){const y=yk-13+i*3.2;x.moveTo(c-15,y);x.lineTo(c+15,y)}x.stroke();
   x._t=()=>{for(const s of[-1,1]){x.beginPath();x.moveTo(c+s*10.4,yk);x.lineTo(c+s*28.4,yk);x.stroke()}for(const [a,b,y] of[[-3.8,-8.6,yk-5.6],[-1.27,-6.6,yk-5.6],[1.27,.6,yk-5.6],[3.8,2.6,yk-5.6]]){x.beginPath();x.moveTo(c+a,2);x.lineTo(c+a,7);x.lineTo(c+b,20);x.lineTo(c+b,y);x.stroke()}};tr(x,'#b9bcb6','#eceee9');
   for(const s of[-1,1]){x.fillStyle='#c9ccc6';x.beginPath();x.arc(c+s*28.4,yk,1.5,0,7);x.fill();x.fillStyle='#4a4124';x.beginPath();x.arc(c+s*28.4,yk,.55,0,7);x.fill()}
   for(const [a,b] of[[-29,12],[29,12],[-29,65],[29,65]]){x.fillStyle='#b9bcb6';x.beginPath();x.arc(c+a,b,1.5,0,7);x.fill();x.fillStyle='#3a3424';x.beginPath();x.arc(c+a,b,.8,0,7);x.fill()}
   // aviso de superficie caliente, a los dos lados
   const S='#f0f1ea';x.lineWidth=.42;x.strokeStyle=S;for(const s of[-1,1]){const X=c+s*21,Y=53.4;x.beginPath();x.moveTo(X-4.6,Y+3.6);x.lineTo(X+4.6,Y+3.6);x.lineTo(X,Y-4.4);x.closePath();x.stroke();for(const d of[-1.2,0,1.2]){x.beginPath();x.moveTo(X+d,Y+1.7);x.bezierCurveTo(X+d-.8,Y+.9,X+d+.8,Y+.2,X+d,Y-.7);x.stroke()}x.beginPath();x.moveTo(X-1.9,Y+2.5);x.lineTo(X+1.9,Y+2.5);x.stroke()}
   x.fillStyle=S;cuT(x,'Ge sin dopar',c,60.4,3.7,'center',700);cuT(x,'20 × 10 × 1 mm',c,65.2,2.7)},'pd',MX(0,PYD-.0350,.00125+.00006),.006);
 cuRot(PLA,.0668,.0700,18,(x,w,h)=>{const c=w/2;x._t=()=>{x.beginPath();x.moveTo(c-5,2);x.lineTo(c-5,9);x.lineTo(c-24,16);x.lineTo(c-24,yk-13);for(let i=0;i<9;i++){const y=yk-13+i*3.2,s=i%2?-1:1;x.lineTo(c-s*16,y);x.lineTo(c+s*16,y)}x.lineTo(c+24,yk+12.6);x.lineTo(c+24,16);x.lineTo(c+5,9);x.lineTo(c+5,2);x.stroke()};tr(x,'#b4713a','#d9935a')},'pt',MX(0,PYD-.0350,-.00125-.00006,0,Math.PI),.006);
 // las diez soldaduras del peine de contactos, que entra en el módulo por arriba
 for(let i=0;i<10;i++)PLA.add(cyl(.0010,-.0002,.0007,.0004,10),M.nik,mul(MX((i-4.5)*.00254,PYD-.0020,.00125),AZ));
 // el cristal, una plaquita gris de 20 × 10 × 1 mm, y sus dos contactos estañados, que lo abrazan por los extremos
 const y0=PYD-mm(yk);PLA.GY=y0;const GEM=mat('#a2a6a9',.20,.88,{cloud:.35,scr:.25,brush:2,dust:.02,id:'gem'}),EST=mat('#cfd2d1',.30,.85,{grain:.000030,gs:.012,cloud:.4,scr:.3,id:'est'});
 PLA.add(rbox(.0200,.0100,.0010,.0003,.004),GEM,MX(0,y0,GEZ+.0009));for(const s of[-1,1])PLA.add(rbox(.0024,.0108,.0024,.0007,.004,2),EST,MX(s*.0096,y0,GEZ+.0009)).add(rbox(.0034,.0044,.0009,.0004,.004),EST,MX(s*.0118,y0,GEZ+.0004));
 // sonda de temperatura, pegada debajo del cristal
 PLA.add(rbox(.0024,.0034,.0010,.0003,.004),M.wht,MX(-.0076,y0+.0068,GEZ+.0005))}PLA.done();
/* ================= el polímetro: tensión entre los extremos del cristal ================= */
const POL=polim('TENSIÓN V','v'),MESA_R=new THREE.Group();SC.add(MESA_R);{const B=new Body(MESA_R);rotMesa(B,0,0,0,'TENSIÓN V','en la muestra','v');B.done()}
/* ================= clavijas y cables ================= */
// Negros, los 12 V de alterna de la fuente al módulo, por detrás; rojo y azul, de los extremos del cristal al polímetro
const PLF=new Body(FUE),PLM=new Body(MOD),PLP=new Body(POL.G);for(const k of['a0','a12'])plugAt(PLF,FX(...FSK[k]),CU.neg);for(const k in MRE)plugAt(PLM,B2(...MRE[k],CUS-.0004),CU.neg);plugAt(PLM,F2(...MSK.u1,CUS-.0004),M.red);plugAt(PLM,F2(...MSK.u2,CUS-.0004),M.blu);plugAt(PLP,mul(POL.T,PMX(206,PJY,.0002)),M.red);plugAt(PLP,mul(POL.T,PMX(152,PJY,.0002)),M.blu);for(const b of[PLF,PLM,PLP])b.done();
const CBS={},CBP={S:[],T:[]};for(const k of['S','T']){const l=LAY[k],B=CBS[k]=new Body(SC),f=mul(MX(l.fue[0],0,l.fue[1],0,l.fue[2])),m=MX(l.mod[0],l.yc+YTOP-MH/2,l.mod[1]),p=mul(MX(l.pol[0],0,l.pol[1],0,l.pol[2]),POL.T),
  E={a0:mul(f,FX(...FSK.a0)),a12:mul(f,FX(...FSK.a12)),r1:mul(m,B2(...MRE.r1,CUS)),r2:mul(m,B2(...MRE.r2,CUS)),u1:mul(m,F2(...MSK.u1,CUS)),u2:mul(m,F2(...MSK.u2,CUS)),V:mul(p,PMX(206,PJY)),C:mul(p,PMX(152,PJY))},
  q=(e,z,dy=0)=>{const v=V3(0,0,PLUGL+z).applyMatrix4(E[e]);return [v.x,v.y+dy,v.z]},hilo2=(a,W,b,mt,r=.0021)=>{const p=[q(a,-.003),q(a,.006),q(a,.018,-.0025),...W,q(b,.018,-.0025),q(b,.006),q(b,-.003)];if(mt===M.cab)CBP[k].push(p);return cableAt(B,p,mt,r)};
  if(k==='S'){hilo2('a0',[[-.285,.010,.045],[-.225,.0025,.060],[-.150,.0025,.030],[-.090,.0060,-.026],[-.040,.0420,-.062],[.022,.0860,-.092]],'r1',M.cab);
   hilo2('a12',[[-.250,.012,.026],[-.205,.0025,.032],[-.140,.0025,.004],[-.085,.0070,-.048],[-.030,.0460,-.082],[.045,.0880,-.104]],'r2',M.cab);
   hilo2('u1',[[.094,.095,.120],[.104,.030,.146],[.136,.0025,.176],[.198,.0025,.212],[.262,.0025,.226]],'V',M.red);
   hilo2('u2',[[.186,.090,.118],[.194,.026,.140],[.212,.0025,.168],[.246,.0025,.200]],'C',M.blu)}
  else{hilo2('a0',[[-.150,.006,.196],[-.080,.0025,.214],[.010,.0025,.180],[.034,.0025,.080],[.044,.0025,-.040],[.030,.020,-.140],[-.010,.090,-.212]],'r1',M.cab);
   hilo2('a12',[[-.105,.006,.186],[-.060,.0025,.196],[.002,.0025,.160],[.027,.0025,.070],[.036,.0025,-.040],[.036,.030,-.150],[.010,.100,-.218]],'r2',M.cab);
   hilo2('u1',[[.008,.186,-.046],[.034,.140,-.012],[.046,.050,.050],[.050,.0040,.130],[.066,.0025,.205],[.104,.0025,.236]],'V',M.red);
   hilo2('u2',[[.090,.120,-.040],[.140,.040,-.020],[.172,.0025,.060],[.172,.0025,.190],[.140,.0025,.232]],'C',M.blu)}
  {const mr=mul(f,PF,MX(-.052,.044,-FD,0,Math.PI)),e=z=>{const v=V3(0,0,z).applyMatrix4(mr);return [v.x,v.y,v.z]};if(k==='S')cableRed(B,mr,[[-.262,-.345],[-.255,-.400]]);else{cableRed(B,mr);cableAt(B,[e(.0380),e(.0460),[-.139,.0480,-.092],[-.141,.0468,-.112],[-.143,.0470,-.142],[-.146,.0370,-.172],[-.150,.0060,-.205],[-.152,.0034,-.250],[-.152,.0034,-.380],[-.152,.0022,-.403],[-.152,-.0120,-.4125],[-.152,-.0600,-.4145],[-.152,-.3000,-.4150]],M.cab,.0032)}} // en el móvil, el cable de red pasa por encima de una pata
  B.done();B.g.visible=k==='S'}
