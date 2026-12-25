/* ================= el sitio de cada cosa ================= */
// Como en el laboratorio: a la izquierda la fuente; en el centro el soporte, con el módulo a su derecha, y delante, a la derecha, el polímetro. En el móvil en vertical, el polímetro va delante y el módulo, detrás y más alto.
// fue y pol: [x, z, giro]; sop: [x, z]; yc: altura de la varilla que sujeta el módulo; mod: [x, z] del centro del módulo
const MW=.160,MH=.105,MD=.025,MXC=.0570+MW/2,MZC=-.0240,YTOP=.0120; // módulo: ancho, alto y fondo; su centro respecto de la varilla del soporte, y lo que sobresale por encima de su varilla
const LAY={S:{fue:[-.278,-.030,.14],sop:[0,0],yc:.216,pol:[.258,.120,-.22]},T:{fue:[-.108,-.125,.08],sop:[.045,.030],yc:.262,pol:[.130,.212,-.06]}};
for(const k in LAY){const l=LAY[k];l.mod=[l.sop[0]+MXC,l.sop[1]+MZC]}
const LY=()=>LAY[TALL?'T':'S'];
/* ================= la fuente: regulada, de 0 a 12 V de continua, y alterna de 6 y 12 V. 230 × 168 × 236 mm ================= */
// Posiciones en mm, medidas en la foto de su frente: x, desde el centro; y, desde el borde de abajo. La toma de alterna de 12 V va del borne de arriba al de abajo de su columna. El interruptor general está detrás, junto al cable de red
const FW=.230,FH=.168,FD=.236,YF=.0110,FUE=new THREE.Group();SC.add(FUE);const PF=MX(0,YF,0),FX=(x,y,z=0)=>mul(PF,MX(mm(x),mm(y),CUZ+z)),GSK={s6:[-75.8,43.3],c6:[-75.8,24],s12:[-50.4,43.3],c12:[-50.4,24],dp:[45.8,43.3],dn:[45.8,24]},GMA=[[15,90],[75.7,90.3]],FDY=[-63.4,89],GBO=[.0980,.0420];
const FUB=new Body(FUE);{FUB.push(PF);cajaIN(FUB,FW,FH,FD);espaldaIN(FUB,FW,FH,FD,-.066,.042,['Fuente regulada 0…12 V','230 V ~  50/60 Hz','Fusible  T 1 A','90 VA'],'fg');
 for(const s of[-1,1])for(const z of[-.0230,-FD+.0250])FUB.add(lathe([[0,-YF+.0002],[.0095,-YF+.0002],[.0110,-YF+.0020],[.0110,.0010],[0,.0010]],.0010,30),M.gom,MX(s*(FW/2-.0240),0,z));
 for(const [k,c] of[['s6',CU.neg],['c6',CU.neg],['s12',CU.neg],['c12',CU.neg],['dp',CU.roj],['dn',M.blu]])sockIN(FUB,MX(mm(GSK[k][0]),mm(GSK[k][1]),CUZ),c);
 // disyuntor de la salida de alterna: casquillo de níquel y botón negro; pilotos
 {const q=mul(MX(mm(FDY[0]),mm(FDY[1]),CUZ),AZ);FUB.add(lathe([[.0036,-.0002],[.0072,-.0002],[.0072,.0008],[.0066,.0016],[.0060,.0040],[.0052,.0050],[.0036,.0050]].slice(1).concat([[0,.0050]]),.0004,40),M.nik,q).add(lathe([[0,.0048],[.0034,.0048],[.0034,.0100],[.0028,.0110],[0,.0110]],.0005,28),CU.neg,q)}ledAt(FUB,MX(mm(75.6),mm(115),CUZ),LEDO,.0016);
 cuRot(FUB,.204,.148,9,(x,w,h)=>{const c='#22262b',X=v=>w/2+v,Y=v=>h-(v-11),t=(s,a,b,z,al='center',q=600)=>{x.fillStyle=c;cuT(x,s,X(a),Y(b),z,al,q)},L=(p,g=.55)=>{x.lineWidth=g;x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(X(a),Y(b)):x.moveTo(X(a),Y(b)));x.stroke()};x.fillStyle=x.strokeStyle=c;x.lineJoin='miter';
  t('FUENTE REGULADA  0…12 V ⎓',-97,148.4,4.7,'left',600);t('TENSIÓN Y CORRIENTE CONTINUAS',-97,143,4.7,'left',600);t('ENCENDIDO',-63.4,118.8,3.5);
  L([[-74.6,101.2],[-69,101.2],[-58.6,105.4]]);L([[-59.2,101.2],[-52.6,101.2]]);L([[-66.6,102.4],[-67.8,106]],.45);x.beginPath();x.moveTo(X(-68.3),Y(107.6));x.lineTo(X(-69),Y(105.4));x.lineTo(X(-66.8),Y(106.1));x.closePath();x.fill();L([[-62.4,103.8],[-61.6,106.2],[-59.8,105.6],[-61,108],[-63.2,107.4],[-63.8,109.2]],.45);
  const esc=(cx,cy,T,q)=>{x.lineWidth=.55;x.beginPath();x.arc(X(cx),Y(cy),8.7,0,7);x.stroke();T.forEach((s,i)=>{const a=(-135+270*i/(T.length-1))*DEG,u=Math.sin(a),v=Math.cos(a);L([[cx+9*u,cy+9*v],[cx+12*u,cy+12*v]],.6);t(s,cx+q*u,cy+q*v-1.3,3.7)})};esc(...GMA[0],['0','2','4','6','8','10','12'],15.4);esc(...GMA[1],['0','0,2','0,4','0,6','0,8','1','1,2','1,4','1,6','1,8','2'],16.2);t('V',15.4,69.4,4.4);t('A',76,69.4,4.4);
  t('6 V ∼',-76.4,58.6,4.1);t('12 V ∼',-50.4,58.6,4.1);t('MÁX. 5 A',-63.4,51.8,4.1);L([[-69.6,24],[-56.6,24]],.8);t('0…12 V',45.8,58.6,4.1);t('0…2 A',45.8,52.4,4.1);t('+',56.6,41,6.6);t('−',56.8,21.8,6.6)},'fu',MX(0,.0850,CUZ+.0002));
 FUB.push(MX(0,0,-FD,0,Math.PI));FUB.add(rbox(.0150,.0220,.0022,.0008,.01),CU.neg,MX(-GBO[0]+.0600,GBO[1],.0018));FUB.pop();FUB.pop()}FUB.done();
const FLD=[LEDO,LEDV].map(c=>{const b=new Body(FUE);ledAt(b,FX(-63.4,114.5),c,.0016);b.done();return b}),FBT=new THREE.Group(),FBB=new Body(FBT),FBM=mul(PF,MX(GBO[0]-.0600,GBO[1],-FD-.0022,0,Math.PI));FBT.applyMatrix4(FBM);FUE.add(FBT);{const g=new THREE.Group();while(FBT.children.length)g.add(FBT.children[0]);FBT.add(g);FBT.g=g}
FBB.add(rbox(.0112,.0170,.0050,.0012,.006),CU.neg,MX(0,0,.0006));rotulo(FBB,.0090,.0150,16,(x,a,h)=>{x.strokeStyle='#f2f4f2';x.lineWidth=.8;x.beginPath();x.moveTo(a/2,h/2-5.4);x.lineTo(a/2,h/2-1.8);x.stroke();x.beginPath();x.arc(a/2,h/2+3.6,1.9,0,7);x.stroke()},'fbt',MX(0,0,.0032));FBB.done();
const FMD=GMA.map(p=>mandoIN(FUE,FX(...p),.0076,.0150));
/* ================= el soporte: base en Y, varilla redonda, nuez doble y varilla del módulo ================= */
const SOP=new THREE.Group();SC.add(SOP);const SOB=new Body(SOP);tripPH(SOB,0,0,-Math.PI/2);SOB.add(cyl(.0060,.0180,.2700,.0010,28,{cell:.03}),M.ste);SOB.done();
const NUZ=new THREE.Group();SOP.add(NUZ);const NUB=new Body(NUZ);nuezGR(NUB,MZC);NUB.done();
/* ================= el módulo de efecto Hall, con la placa de germanio ================= */
// WOB: gira alrededor de la nuez cuando la mesa recibe un golpe. MOD: origen en el centro del módulo. (u, v): milímetros desde la esquina de arriba a la izquierda, medidos en la foto de su frente
const WOB=new THREE.Group(),MOD=new THREE.Group();SOP.add(WOB);WOB.add(MOD);MOD.position.set(MXC,YTOP-MH/2,MZC);
const F2=(u,v,z=0)=>MX(mm(u-80),mm(52.5-v),MD/2+z),B2=(u,v,z=0)=>mul(MX(mm(u-80),mm(52.5-v),-MD/2-z),MX(0,0,0,0,Math.PI)); // un punto visto de frente: en la cara de delante y en la de detrás
const MSK={h1:[68.7,11.8],h2:[91.1,12],u1:[34.8,81.5],u2:[125.2,81.4]},MRE={r1:[121,14],r2:[140,14]},KIP=[22,62],KUC=[138,62],MDB=[138,33],MHB=[130.5,46];
const ABS=mat('#25282b',.52,.02,{grain:.000085,gs:.075,cloud:.25,scr:.20,wear:.12,wcol:'#5b5f62',id:'abs'}),VID=mat('#2a0609',.10,0,{cloud:.1,scr:.2,id:'vidr'});
const MOB=new Body(MOD);{const a=[[-80,-52.5],[-34.5,-52.5],[-34.5,18.5],[34.5,18.5],[34.5,-52.5],[80,-52.5],[80,52.5],[-80,52.5]],o=[],n=a.length;a.forEach((p,i)=>{const e=a[(i+n-1)%n],f=a[(i+1)%n],u=q=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]);return [(q[0]-p[0])/l,(q[1]-p[1])/l,l]},A=u(e),C=u(f),r=i===2||i===3?4:3,s=[p[0]+A[0]*r,p[1]+A[1]*r],t=[p[0]+C[0]*r,p[1]+C[1]*r];for(let k=0;k<=5;k++){const w=k/5,v=1-w;o.push([v*v*s[0]+2*v*w*p[0]+w*w*t[0],v*v*s[1]+2*v*w*p[1]+w*w*t[1]])}const L=C[2]-2*r,m=Math.floor(L/9);for(let k=1;k<m;k++)o.push([t[0]+C[0]*L*k/m,t[1]+C[1]*L*k/m])});
 MOB.add(cuExt(o,MD,.0013,2,[],.013),ABS,MX(0,0,-MD/2));
 // junta entre las dos mitades de la caja, y ranura de los dos lados del hueco por la que entra la placa
 for(const s of[-1,1])MOB.add(rbox(.0004,MH-.006,.0009,.0001,.03),M.blk2,MX(s*(MW/2+.00002),0,-.002)).add(rbox(.0006,.069,.0040,.0002,.03),M.blk2,MX(s*(.0345-.0001),-.0170,0));
 // tornillos de ranura, hundidos, delante y detrás; taladro para otra varilla y tapón del que centra la sonda de campo
 for(const [u,v,d] of[[21.9,11.8,1],[137.9,12,1],[22.1,89.7,1],[138.6,89,1],[22,11.8,0],[22,96,0],[138,96,0]]){const q=d?F2(u,v):B2(u,v);MOB.add(ring(.0028,.0033,-.0004,.0002,.0002,26),CU.neg,mul(q,AZ)).add(cyl(.0029,-.0006,.0001,.0001,22),M.blk2,mul(q,AZ));tornC(MOB,mul(q,MX(0,0,-.0004),AZ),.0024,'ran',M.nik,u*.7+v)}
 MOB.add(cyl(.0031,-.0006,.0001,.0001,26),M.blk2,mul(F2(11,11.5),AZ)).add(lathe([[0,0],[.0040,0],[.0038,.0010],[.0028,.0019],[0,.0023]],.0008,30),CU.neg,mul(F2(80,12),AZ));
 for(const k in MSK)sockUP(MOB,F2(...MSK[k]),k.endsWith('1')?M.yel:M.wht);for(const k in MRE)sockUP(MOB,B2(...MRE[k]),CU.neg);
 // ventana de la pantalla
 MOB.add(rbox(.0256,.0135,.0012,.0004,.01),VID,F2(15.7,33.3,-.0001));MOB.add(ring(.0047,.0053,-.0004,.0003,.0002,30),CU.neg,mul(F2(...MDB),AZ)).add(ring(.0040,.0056,-.0004,.0014,.0004,34),M.nik,mul(B2(...MHB),AZ));
 // varilla en el costado, con su tuerca
 MOB.add(cyl(.0050,-.1150,-.0002,.0008,26,{cell:.03}),M.ste,mul(MX(-MW/2,MH/2-YTOP,0),AXX)).add(cyl(.0066,-.0050,.0002,.0006,6,{cell:.01}),M.nik,mul(MX(-MW/2,MH/2-YTOP,0),AXX));
 // detrás: toma de datos de nueve patillas
 {const q=B2(137,78);MOB.add(cuExt(cuRR(-15.4,-6.2,15.4,6.2,2),.0012,.0003,1,[],.02),M.nik,q);const p=[[-8.6,-4.1],[8.6,-4.1],[9.6,-2.9],[9.6,3.2],[8.8,4.1],[-8.8,4.1],[-9.6,3.2],[-9.6,-2.9]].map(([x,y])=>[x*(y<0?.93:1),y]);MOB.add(cuExt(p,.0058,.0003,1,[p.map(([x,y])=>[x*.93,y*.84]).reverse()],.02),M.nik,q).add(cuExt(p.map(([x,y])=>[x*.94,y*.86]),.0040,.0002,1,[],.02),M.blk2,q);for(const s of[-1,1])MOB.add(cyl(.0024,0,.0050,.0004,6),M.nik,mul(q,MX(s*.0125,0,.0006),AZ));for(let i=0;i<9;i++)MOB.add(cyl(.0005,.0030,.0052,.0002,8),M.bra,mul(q,MX(mm(i<5?(i-2)*2.76:(i-6.5)*2.76),mm(i<5?1.4:-1.4),0),AZ))}
 // rótulos de delante, en blanco
 cuRot(MOB,MW,MH,14,(x,w,h)=>{const W='#eceeea',t=(s,a,b,z,al='center',q=600)=>{x.fillStyle=W;cuT(x,s,a,b,z,al,q)},L=(g,...p)=>{x.lineWidth=g;x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](...q));x.stroke()},C=(a,b,r,g=.7)=>{x.lineWidth=g;x.beginPath();x.arc(a,b,r,0,7);x.stroke()},calor=(a,b,k=1)=>{x.lineWidth=.62*k;for(const d of[-1.9,0,1.9]){x.beginPath();x.moveTo(a+d*k,b);x.bezierCurveTo(a+(d-1.2)*k,b-1.4*k,a+(d+1.2)*k,b-2.7*k,a+d*k,b-4.2*k);x.stroke()}L(.7*k,[a-2.6*k,b+1.4*k],[a+2.6*k,b+1.4*k])};x.strokeStyle=x.fillStyle=W;x.lineJoin='miter';
  // escala de los dos mandos: un arco con dos flechas y el cero
  const arco=u=>{const r=13.4,c=64.4;x.lineWidth=.62;for(const [a,b] of[[-41,-7],[7,41]]){x.beginPath();x.arc(u,c,r,(a-90)*DEG,(b-90)*DEG);x.stroke()}for(const s of[-1,1]){const a=s*42*DEG,X=u+r*Math.sin(a),Y=c-r*Math.cos(a),d=s>0?a:a+Math.PI;x.beginPath();x.moveTo(X+1.3*Math.cos(d),Y+1.3*Math.sin(d));for(const e of[2.5,-2.5])x.lineTo(X+2*Math.cos(d+e),Y+2*Math.sin(d+e));x.closePath();x.fillStyle=W;x.fill()}t('0',u,52.4,3.6,'center',700);t('−',u-10.2,58.4,4.6,'center',700);t('+',u+10.2,58.4,4.6,'center',700)};arco(21.8);arco(137.8);
  L(.62,[68.6,17.2],[68.6,24.2],[75.4,24.2]);L(.62,[84.8,24.2],[91.1,24.2],[91.1,17.2]);t('U_H_',80,25.9,5,'center',700);calor(37.6,21.9);t('mA',34.8,31.2,4.8,'left',700);t('°C',34.8,39.2,4.8,'left',700);t('I_p_',21.8,48.4,5,'center',700);t('U_H_ comp.',137.8,47.6,4.8,'center',700);
  t('Pantalla',137.9,23.6,5,'center',700);t('I_p_',125.2,31,4.4,'center',700);t('T_p_',150.8,31,4.4,'center',700);L(.5,[121.9,37.6],[128.5,37.6]);x.fillRect(123.4,35.6,3.8,2);L(.5,[147.4,37.6],[154.2,37.6]);x.fillRect(148.5,33.2,4.6,4.4);
  // fuente de corriente, a la izquierda; amperímetro y masa, a la derecha
  C(6.8,81.5,4.3);C(11.7,81.5,4.3);L(.62,[16,81.5],[29.6,81.5]);L(.62,[40.2,81.5],[43.8,81.5]);x.setLineDash([3.4,1.4]);L(.62,[13.8,63.6],[9.2,63.6],[9.2,77]);x.setLineDash([]);L(.62,[116.4,81.4],[119.8,81.4]);L(.62,[130.6,81.4],[146.1,81.4]);C(150.4,81.4,4.3);t('A',150.4,83.1,4.6,'center',700);t('I_p_',150.6,75.4,3.8,'center',700);L(.62,[150.4,85.7],[150.4,91.9]);L(1,[147.3,92],[153.5,92]);
  t('Módulo de efecto Hall',2.9,101.4,3.9,'left',700)},'mo',MX(0,0,MD/2+.00012));
 // rótulos de detrás
 cuRot(MOB,MW,MH,10,(x,w,h)=>{const W='#e9ebe8',t=(s,a,b,z,al='center',q=600)=>{x.fillStyle=W;cuT(x,s,w-a,b,z,al,q)};t('12 V ∼',130.5,25.4,4.6);t('máx. 35 VA',130.5,30,3.2);t('Calefacción',MHB[0],38.4,3.8);t('encender / apagar',MHB[0],55.4,3);t('Datos',137,90,3.4)},'mt',MX(0,0,-MD/2-.00012,0,Math.PI));
 placaC(MOB,.0460,.0190,['Módulo Hall','12 V ~  35 VA'],'mp',mul(MX(-.0300,.0355,-MD/2-.0004),MX(0,0,0,0,Math.PI)))}MOB.done();
// pilotos: rojo, calefacción (delante y detrás); verdes, lo que enseña la pantalla. Apagado [0] y encendido [1]
const MLD=[[F2(31.9,21),B2(143,46)],[F2(32,29.3)],[F2(32,37.4)]].map((L,i)=>[LEDO,i?LEDV:LEDR].map((c,j)=>{const b=new Body(MOD);for(const q of L)ledAt(b,q,j?c:i?CU.lvo:LEDO,.0015);b.done();return b}));
const MDD=new Disp(420,216,(x,w,h,s)=>{x.fillStyle='#2c0409';x.fillRect(0,0,w,h);const k=2.9,on=s!=='off',v=on?s.padStart(3,' '):'   ';for(let i=0;i<3;i++){x.save();x.translate(66+i*112,34);x.scale(k,k);seg7(x,0,0,on?v[i]:' ','#ff3b30','rgba(255,70,60,.07)');x.restore()}});
const MDP=dispMesh(MOD,.0244,.0125,dispMat(MDD.t),F2(15.7,33.3,.00062));MDP.userData.noFit=true;
// mandos: cuerpo negro acanalado con una raya blanca que sube a la tapa, gris clara
const mandoHA=(m,r=.0067,h=.0150)=>{const o=new THREE.Group(),g=new THREE.Group();o.applyMatrix4(m);MOD.add(o);o.add(g);const B=new Body(g);B.add(lathe([[0,.0004],[r,.0004],[r*.94,h-.0010],[r*.90,h],[0,h]],.0005,48,{mod:KN(8,.05),r0:r*.88,cell:.02}),CU.neg,AZ).add(cyl(r*.885,h-.0004,h+.0022,.0006,36),CU.tap2,AZ).add(rbox(.0007,.0004,h*.86,.0001,.02),M.wht,MX(0,r*.965,h*.50,.030)).add(rbox(.0008,r*.66,.0004,.0001,.01),M.blk2,MX(0,r*.42,h+.0022));B.done();return {g,B,h:h+.0022}};CU.tap2=mat('#dfe0dd',.40,0,{grain:.000010,gs:.02,cloud:.2,id:'tap2'});
const KNI=mandoHA(F2(...KIP)),KNU=mandoHA(F2(...KUC));
const PUL=(q,r,h,mt)=>{const o=new THREE.Group(),g=new THREE.Group();o.applyMatrix4(q);MOD.add(o);o.add(g);const B=new Body(g);B.add(cyl(r,-.0010,h,.0006,32),mt,AZ);B.done();return {g,B}},PDB=PUL(F2(...MDB),.0046,.0084,CU.tap2),PHB=PUL(B2(...MHB),.0039,.0040,CU.tap);
/* ================= la placa: circuito impreso con el cristal de germanio ================= */
const PLA=new Body(MOD),GEZ=.00125;{const FR4=mat('#a38750',.40,0,{grain:.000010,gs:.012,cloud:.2,id:'fr4',frag:'{vec2 p=vOP.xy*1000./.62;float w=clamp((.00035/max(length(fwidth(vOP.xy)),1e-7)-.5)/1.4,0.,1.);float a=sin(p.x*6.2832)*sin(p.y*6.2832);diffuseColor.rgb*=1.+.07*a*w;}'}),yk=79,y0=PLA.GY=mm(52.5-yk);
 PLA.add(cuExt([[-33.9,-49.2],[33.9,-49.2],[33.9,12.6],[27,19.4],[-27,19.4],[-33.9,12.6]],.0025,.0002,1,[],.010),FR4,MX(0,0,-.00125));
 const tr=(x,c,g)=>{x.lineJoin='round';x.lineCap='round';for(const [w,q] of[[1.55,'rgba(60,50,20,.35)'],[1.25,c],[.5,g]]){x.strokeStyle=q;x.lineWidth=w;x._t()}};
 // delante: las dos pistas estañadas de la corriente, a los extremos del cristal; las dos de la sonda, que bajan del peine; y la mancha oscura que ha dejado el calor alrededor del cristal
 cuRot(PLA,.0670,.0674,22,(x,w,h)=>{const X=u=>u-46.5,Y=v=>v-34.3,rr=(a,b,c,d,r)=>{x.beginPath();x.roundRect?x.roundRect(X(a),Y(b),c-a,d-b,r):x.rect(X(a),Y(b),c-a,d-b);x.fill()};
   x.fillStyle='#000';for(const [q,b,a0,b0,a1,b1] of[['rgba(120,62,16,.62)',150,57,62.6,102,93.6],['rgba(66,24,10,.80)',95,58.6,64,100.6,92.2],['rgba(38,12,9,.72)',60,61,66,98,90]]){x.shadowColor=q;x.shadowBlur=b;x.shadowOffsetX=4400;rr(a0-200,b0,a1-200,b1,3)}x.shadowColor='rgba(0,0,0,0)';x.shadowBlur=x.shadowOffsetX=0;
   x.strokeStyle='rgba(40,16,8,.16)';x.lineWidth=.9;x.beginPath();for(let i=0;i<9;i++){const y=Y(yk-13+i*3.2);x.moveTo(X(63),y);x.lineTo(X(96),y)}x.stroke();
   x._t=()=>{x.beginPath();x.moveTo(X(50),Y(yk));x.lineTo(X(66.8),Y(yk));x.moveTo(X(92.2),Y(yk));x.lineTo(X(109),Y(yk));x.stroke()};tr(x,'#8f8e86','#bdbcb4');
   x.lineJoin='round';for(const [g,q] of[[1.05,'rgba(50,36,14,.45)'],[.85,'#8a867a'],[.3,'#b5b1a4']]){x.strokeStyle=q;x.lineWidth=g;x.beginPath();x.moveTo(X(76.2),Y(36));x.lineTo(X(76.2),Y(37.6));x.lineTo(X(73),Y(41));x.lineTo(X(73),Y(66));x.moveTo(X(78.7),Y(36));x.lineTo(X(78.7),Y(37.6));x.lineTo(X(74.9),Y(41.6));x.lineTo(X(74.9),Y(66));x.stroke()}
   const oj=(u,v,r,q)=>{x.fillStyle='#8f908a';x.beginPath();x.arc(X(u),Y(v),r,0,7);x.fill();x.fillStyle='#b9bab4';x.beginPath();x.arc(X(u),Y(v),r*.74,0,7);x.fill();x.fillStyle='#2b2117';x.beginPath();x.arc(X(u),Y(v),q,0,7);x.fill()};for(const [u,v] of[[48.6,58.4],[110.6,58.3],[48.6,98.6],[110.6,98.6]])oj(u,v,1.5,.75);for(const [u,v] of[[48.9,yk],[110.4,yk],[79.4,98.4]])oj(u,v,2.2,.85);
   // avisos y rótulos, en estaño
   const S='#a9a79b';x.strokeStyle=x.fillStyle=S;x.lineJoin='miter';for(const [u,f] of[[58.7,0],[100.1,1]]){x.lineWidth=.42;x.beginPath();x.moveTo(X(u-4.5),Y(89.6));x.lineTo(X(u+4.5),Y(89.6));x.lineTo(X(u),Y(82));x.closePath();x.stroke();if(f){x.lineWidth=.32;for(const d of[-1.1,0,1.1]){x.beginPath();x.moveTo(X(u+d),Y(88));x.bezierCurveTo(X(u+d-.7),Y(87.3),X(u+d+.7),Y(86.6),X(u+d),Y(85.8));x.stroke()}x.beginPath();x.moveTo(X(u-1.7),Y(88.7));x.lineTo(X(u+1.7),Y(88.7));x.stroke()}else{x.fillStyle=S;cuT(x,'!',X(u),Y(88.5),4.6,'center',600)}}
   x.fillStyle='#8d8263';cuT(x,'Ge sin dopar',X(62.6),Y(99.6),3.5,'center',700);cuT(x,'11807.01',X(97),Y(99.6),3.7,'center',700)},'pd',MX(0,mm(52.5-68),.00125+.00006),.006);
 // detrás: el meandro de cobre que calienta
 cuRot(PLA,.0668,.0674,18,(x,w,h)=>{const c=w/2,k=yk-34.3;x._t=()=>{x.beginPath();x.moveTo(c-5,2);x.lineTo(c-5,9);x.lineTo(c-24,16);x.lineTo(c-24,k-13);for(let i=0;i<9;i++){const y=k-13+i*3.2,s=i%2?-1:1;x.lineTo(c-s*16,y);x.lineTo(c+s*16,y)}x.lineTo(c+24,k+12.6);x.lineTo(c+24,16);x.lineTo(c+5,9);x.lineTo(c+5,2);x.stroke()};tr(x,'#b4713a','#d9935a')},'pt',MX(0,mm(52.5-68),-.00125-.00006,0,Math.PI),.006);
 // las diez soldaduras del peine de contactos, que entra en el módulo por arriba; ojales de níquel
 for(let i=0;i<10;i++)PLA.add(cyl(.0010,-.0002,.0007,.0004,10),M.nik,mul(MX((i-4.5)*.00254,mm(52.5-35.8),.00125),AZ));
 // el cristal, una plaquita oscura de 20 × 10 × 1 mm, y el estaño que abraza sus dos extremos
 const GEM=mat('#454a45',.22,.55,{cloud:.35,scr:.25,brush:2,dust:.02,id:'gem'}),EST=mat('#b9bbba',.42,.70,{grain:.000060,gs:.010,cloud:.5,scr:.3,id:'est'});
 PLA.add(rbox(.0200,.0098,.0010,.0003,.004),GEM,MX(0,y0,GEZ+.0009));for(const s of[-1,1])PLA.add(rbox(.0046,.0104,.0024,.0008,.0022,2),EST,MX(s*.0104,y0,GEZ+.0009)).add(rbox(.0030,.0030,.0009,.0004,.004),EST,MX(s*.0134,y0,GEZ+.0004));
 // sonda de temperatura, en el canto de arriba del cristal, con sus dos hilos
 PLA.add(rbox(.0024,.0022,.0012,.0003,.004),M.wht,MX(-.0062,y0+.0060,GEZ+.0006));for(const [a,b] of[[-7,-6.7],[-5.1,-5.7]])PLA.add(tube([[mm(a),mm(52.5-65.6),GEZ+.0002],[mm(a+(b-a)*.4),mm(52.5-68),GEZ+.0009],[mm(b),y0+.0068,GEZ+.0007]],.00015,10,5),M.nik)}PLA.done();
/* ================= el polímetro: tensión entre los extremos del cristal ================= */
const POL=polim('TENSIÓN V','v'),MESA_R=new THREE.Group();SC.add(MESA_R);{const B=new Body(MESA_R);rotMesa(B,0,0,0,'TENSIÓN V','en la muestra','v');B.done()}
/* ================= clavijas y cables ================= */
// Negros, los 12 V de alterna de la fuente al módulo, por detrás; rojo y azul, de los extremos del cristal al polímetro
const CLV={},CBS={},CBP={S:[],T:[]},CBV={S:[],T:[]},PLF=new Body(FUE),PLM=new Body(MOD),PLP=new Body(POL.G);CLV.s12=clavA(PLF,FX(...GSK.s12),'k',-72);CLV.c12=clavA(PLF,FX(...GSK.c12),'k',-90);CLV.r1=clavA(PLM,B2(...MRE.r1,CUS-.0002),'k',-90);CLV.r2=clavA(PLM,B2(...MRE.r2,CUS-.0002),'k',-90);CLV.u1=clavA(PLM,F2(...MSK.u1,CUS-.0002),'r',-84);CLV.u2=clavA(PLM,F2(...MSK.u2,CUS-.0002),'b',-84);CLV.V=clavA(PLP,POL.jack('V'),'r',-72);CLV.C=clavA(PLP,POL.jack('COM'),'b',-104);for(const b of[PLF,PLM,PLP])b.done();
for(const k of['S','T']){const l=LAY[k],B=CBS[k]=new Body(SC),X={F:MX(l.fue[0],0,l.fue[1],0,l.fue[2]),M:MX(l.mod[0],l.yc+YTOP-MH/2,l.mod[1]),P:MX(l.pol[0],0,l.pol[1],0,l.pol[2])},E=(m,c)=>enMar(X[m],CLV[c]),H=[],T=(a,z,v,o,ac)=>{const c=cuTub(B,cuCab(a,z,v,o,H),CLM[a.c][1]);CBV[k].push(c);if(ac)CBP[k].push(c)};
  if(k==='S'){T(E('F','s12'),E('M','r1'),[[-.325,.052],[-.250,.050],[-.176,.018],[-.150,-.050],[-.122,-.106],[-.040,-.124],[.070,-.128],[.140,-.122],[.172,.050,-.104]],{},1);T(E('F','c12'),E('M','r2'),[[-.335,.066],[-.245,.063],[-.166,.028],[-.140,-.046],[-.114,-.118],[-.030,-.138],[.080,-.142],[.160,-.134],[.192,.050,-.108]],{},1);
   T(E('M','u1'),E('P','V'),[[.104,.040,.062],[.122,.100],[.156,.170],[.208,.212],[.254,.222]]);T(E('M','u2'),E('P','C'),[[.180,.040,.066],[.178,.100],[.190,.156],[.216,.190]])}
  else{T(E('F','s12'),E('M','r1'),[[-.165,-.046],[-.120,-.052],[-.088,-.090],[-.040,-.107],[.060,-.110],[.150,-.106],[.200,.040,-.084],[.218,.130,-.076]],{},1);T(E('F','c12'),E('M','r2'),[[-.170,-.030],[-.112,-.040],[-.080,-.080],[-.030,-.097],[.070,-.099],[.165,-.096],[.222,.040,-.080],[.240,.130,-.076]],{},1);
   T(E('M','u1'),E('P','V'),[[.132,.120,.072],[.104,.040,.092],[.086,.150],[.060,.206],[.076,.266],[.120,.300],[.160,.296]]);T(E('M','u2'),E('P','C'),[[.228,.110,.080],[.226,.030,.116],[.214,.180],[.204,.260],[.176,.286],[.156,.278]])}
  {const mr=mul(X.F,MX(-.066,YF+.042,-FD-.0012,0,Math.PI));cuCabRed(B,mr,k==='S'?[[-.350,-.380],[-.346,-.462]]:[[-.172,-.420],[-.174,-.462]])}
  B.done();sinTocar(B);B.g.visible=k==='S'}
