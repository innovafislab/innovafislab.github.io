/* ================= el sitio de cada cosa ================= */
// Los mismos aparatos de las fotos de la ficha y del fabricante, uno al lado de otro, para que ninguno tape a otro: la estufa con el tubo, el polímetro, el aparato de control y el osciloscopio. En el móvil de pie, donde esa fila quedaría diminuta, en dos: delante van los más bajos. [x, z, giro]
const LAY={S:{est:[-.372,-.150,.17],m1:[-.206,-.110,.08],uni:[-.020,-.120,.0],osc:[.292,-.180,-.13],rot:[.004,.214]},T:{est:[-.170,-.250,.16],osc:[.112,-.240,-.05],m1:[-.212,.165,.10],uni:[.074,.180,-.04],rot:[0,.112]}},LY=()=>LAY[TALL?'T':'S'];
const enM=q=>MX(q[0],0,q[1],0,q[2]);
CLM.g=[M.gre,M.gre];CLM.h=[CU.neg,M.cgr]; // clavijas y cables verdes; coaxial gris
/* ================= aparato de control ================= */
// Caja de chapa azul acero de 210 × 132 × 160 mm, en dos mitades, con el asa de correa. En el frente, la pantalla con las tensiones; una fila de mandos: caldeo del filamento, rejilla, aceleración (mínima y máxima, con el pulsador de rampa o manual) y frenado (con su signo); y, sobre el esquema del tubo, los bornes, la amplificación de la corriente y las salidas para el osciloscopio. Posiciones en mm, medidas en la foto de frente: x, desde el centro; y, desde el borde de abajo
const UN={W:.210,H:.132,D:.160,Y:.0090},unM=MX(0,UN.Y,0),UNZ=.0006,unX=(x,y,z=0)=>mul(unM,MX(mm(x),mm(y),UNZ+z)),
 USK={F:[-73.6,43],K:[-73.6,30.6],G:[-41,19],A:[9.7,19],E:[43.5,36.8],X:[43.5,19],N:[60.2,19],Y:[77,19]},UKN={uf:[-73.7,63.4],ug:[-40.6,63.4],um:[-8,63.4],ux:[26.7,63.4],ue:[60,63.4],gn:[77,36.9]},UMX={uf:12,ug:12,um:80,ux:80,ue:12,gn:1},UBT={mb:[9.5,60.6],pb:[78.4,60.6]},UPH=.0142;
const CEL=mat('#61779c',.34,.04,{grain:.000024,gs:.030,cloud:.22,scr:.30,wear:.30,wcol:'#aebbd0',id:'cel'}),CELJ=mat('#445577',.6,0,{id:'celj'}),PAGR=mat('#ebe9e4',.42,0,{grain:.000010,gs:.02,cloud:.2,scr:.2,id:'pag'}),MGR=mat('#bcc2ca',.40,0,{grain:.000010,gs:.02,id:'mgr'}),MCR=mat('#eddfbd',.36,0,{grain:.000008,gs:.02,id:'mcr'});
// borne de seguridad saliente
const posteIN=(B,m,mt)=>B.add(lathe([[.0061,.0003],[.0061,.0024],[.0054,UPH-.0008],[.0050,UPH],[.0043,UPH],[.0043,.0080]],.0005,30),mt,mul(m,AZ)).add(lathe([[.0034,.0080],[.0034,UPH-.0012],[.0022,UPH-.0012],[.0022,.0080]],.0002,20),mt,mul(m,AZ)).add(discoIN(.0045,.0082,18),M.blk2,mul(m,AZ));
// mando: cuerpo gris claro, acanalado y algo cónico, y tapa crema con su raya (ry: con raya o sin ella)
function mandoCR(par,m,ry=1,r=.0071,h=.0150){const o=new THREE.Group(),g=new THREE.Group();o.applyMatrix4(m);par.add(o);o.add(g);const B=new Body(g);B.add(lathe([[0,.0004],[r,.0004],[r*.885,h-.0010],[r*.85,h],[0,h]],.0005,60,{mod:KN(10,.050),r0:r*.80,cell:.02}),MGR,AZ).add(cyl(r*.815,h-.0006,h+.0022,.0007,36),MCR,AZ);if(ry)B.add(rbox(.0009,r*.70,.0005,.0002,.01),M.blk2,MX(0,r*.43,h+.0022));B.done();return {g,B,h:h+.0022}}
// pulsador negro, redondo y bajo
function pulsaUN(par,B,m,F=m){B.add(ring(.0043,.0055,-.0004,.0013,.0004,34),CU.neg,mul(m,AZ));const o=new THREE.Group(),g=new THREE.Group();o.applyMatrix4(F);par.add(o);o.add(g);const b=new Body(g);b.add(lathe([[.0042,-.0010],[.0042,.0036],[.0030,.0045],[0,.0049]],.0010,30),CU.neg,AZ);b.done();return {g,B:b}}
function controlIN(par,id='un'){const g=new THREE.Group();par.add(g);const B=new Body(g),{W,H,D}=UN,O={g,B,M:unM,sk:k=>unX(USK[k][0],USK[k][1],UPH)};B.push(unM);
 B.add(cuExt(cuRR(-W*500,0,W*500,H*1000,11,6),D,.0014,2,[],.040),CEL,MX(0,0,-D)).add(cuExt(cuRR(-W*500+2.9,2.9,W*500-2.9,H*1000-2.9,8.4,5),.0014,.0004,1,[],.0125),PAGR,MX(0,0,UNZ-.0014)).add(cuExt(cuRR(-W*500+2.2,2.2,W*500-2.2,H*1000-2.2,9,5),.0008,.0002,1,[],.06),CELJ,MX(0,0,-.0006));
 // junta de las dos mitades de la tapa, tornillos de los lados y del frente, y patas
 for(const s of[-1,1]){B.add(cuTaco(.0010,.0010,D-.004),CELJ,MX(s*(W/2-.0001),.0667,-D/2-.001)).add(cuTaco(.0028,.0010,.0008),CELJ,MX(s*(W/2-.0016),.0667,-.0001));for(const [y,z] of[[.0787,-.022],[.0547,-.022],[.0787,-D+.022],[.0547,-D+.022]])tornC(B,MX(s*W/2,y,z,0,0,-s*Math.PI/2),.0026,'cruz',M.nik,y*90+z*40);for(const y of[54.5,79])tornC(B,mul(MX(s*.0957,mm(y),UNZ),AZ),.0024,'cruz',M.nik,y+s);for(const z of[-.022,-D+.026])B.add(rbox(.0260,UN.Y+.0004,.0140,.0016,.02),M.gom,MX(s*(W/2-.030),-UN.Y/2+.0002,z))}
 for(const k in USK)if(k!=='E')posteIN(B,MX(mm(USK[k][0]),mm(USK[k][1]),UNZ),k==='F'?M.gre:k==='K'||k==='N'?CU.neg:k==='X'||k==='Y'?M.yel:M.red);
 {const m=MX(mm(USK.E[0]),mm(USK.E[1]),UNZ);B.add(ring(.0060,.0076,-.0004,.0010,.0004,36),M.nik,mul(m,AZ));bncAt(B,mul(m,MX(0,0,.0002)))}
 // ventana de la pantalla
 B.add(rbox(.0578,.0284,.0016,.0007,.02),PAGR,MX(-.0572,.1005,UNZ+.0004));
 cuRot(B,.2030,.1250,9,(x,w,h)=>{const X=v=>w/2+v,Y=v=>h-(v-3.5),c='#1f2226',t=(s,a,b,z,al='center',q=700)=>{x.fillStyle=c;cuT(x,s,X(a),Y(b),z,al,q)},R=(a,b,u,v,r)=>{x.beginPath();x.roundRect?x.roundRect(X(a),Y(v),u-a,v-b,r):x.rect(X(a),Y(v),u-a,v-b);x.stroke()},L=(...p)=>{x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(X(a),Y(b)):x.moveTo(X(a),Y(b)));x.stroke()},P=(a,b,r)=>{x.beginPath();x.arc(X(a),Y(b),r,0,7);x.fillStyle=c;x.fill()};x.strokeStyle=c;x.lineCap='butt';x.lineJoin='round';
  t('APARATO DE CONTROL FRANCK-HERTZ',-88.8,118.6,3.9,'left');x.lineWidth=.75;R(-88.4,84.6,-26.6,116,4);
  // recuadros de los mandos, con su nombre en la línea de arriba
  const caja=(a,b,m,s,s2)=>{const z=3.3;x.lineWidth=.8;R(a,51.7,b,77.7,1.8);x.font='700 '+z+'px '+FONT;const l=x.measureText(s).width+2.6;x.save();x.globalCompositeOperation='destination-out';x.fillRect(X(m)-l/2,Y(79.2),l,3);x.restore();t(s,m,76.5,z);if(s2)t(s2,m,73.4,z)};caja(-89,-59.3,-73.7,'Caldeo');caja(-55.3,-26,-40.6,'Rejilla');caja(-22.5,41.3,9.4,'Aceleración');caja(45.2,88.3,66.7,'Tensión','de frenado');
  // escalas: once marcas de 0 al fondo; en el caldeo y en la amplificación, una cuña que crece
  const frac=(s,a,b)=>{t(s,a,b+1.2,2.9);x.lineWidth=.4;L([a-2.9,b],[a+2.9,b]);t('V',a,b-2.9,2.9)},esc=(k,F)=>{const [a,b]=UKN[k];x.lineWidth=.5;for(let i=0;i<=10;i++){const u=(-135+27*i)*DEG,s=Math.sin(u),q=Math.cos(u);L([a+8.0*s,b+8.0*q],[a+9.4*s,b+9.4*q])}t('0',a-6.5,55.4,2.9);t(F,a+7.0,55.4,2.9)},cuna=(a,b,r)=>{x.fillStyle=c;x.beginPath();for(let i=0;i<=20;i++){const u=(-44+4.4*i)*DEG;x.lineTo(X(a)+(r+.1)*Math.sin(u),Y(b)-(r+.1)*Math.cos(u))}for(let i=20;i>=0;i--){const u=(-44+4.4*i)*DEG,q=r+.25+1.5*i/20;x.lineTo(X(a)+q*Math.sin(u),Y(b)-q*Math.cos(u))}x.closePath();x.fill()};
  cuna(UKN.uf[0],UKN.uf[1],8.3);cuna(UKN.gn[0],UKN.gn[1],8.3);esc('ug','12');esc('um','80');esc('ux','80');esc('ue','12');for(const [k,s] of[['uf','U_F_'],['ug','U_G_'],['um','U_mín_'],['ux','U_máx_'],['ue','U_e_']])frac(s,UKN[k][0],54.9);
  // pulsadores: rampa o manual, y signo del frenado
  {const a=9.5;x.lineWidth=.45;L([a-5,66.2],[a-3.4,66.2],[a-3.4,67.6],[a+3.4,69.6],[a+3.4,66.2],[a+5,66.2]);t('Man / Rampa',a,52.9,2.6)}t('+ / −',78.4,52.9,3);
  // esquema del tubo entre sus bornes
  x.lineWidth=.95;R(-58,27.4,32.7,46.8,9.7);x.lineWidth=.4;{const Z=(...p)=>{x.beginPath();x.moveTo(X(p[0]),Y(p[1]));x.bezierCurveTo(X(p[2]),Y(p[3]),X(p[4]),Y(p[5]),X(p[6]),Y(p[7]));x.stroke()};Z(-67.6,42.9,-61.5,43.2,-62.5,41.3,-56.9,41.3);Z(-67.6,30.9,-61.5,30.6,-62.5,32.7,-56.9,32.7);for(const r of[4.7,7.1]){x.beginPath();x.arc(X(-57.7),Y(37),r,-1.02,1.02);x.stroke()}}
  x.lineWidth=.75;x.setLineDash([.8,.7]);L([-41,44.4],[-41,29.4]);x.setLineDash([2.2,1.2]);L([9.7,44.8],[9.7,29.6]);x.setLineDash([]);x.lineWidth=.4;L([-41,29.4],[-41,24.6]);L([9.7,29.6],[9.7,24.6]);x.lineWidth=.75;L([19.9,41.6],[19.9,32.4]);x.lineWidth=.42;L([19.9,37.1],[36,37.1]);
  x.lineWidth=.5;x.setLineDash([1.5,1]);x.beginPath();x.arc(X(43.5),Y(36.8),8.9,0,7);x.stroke();L([52.4,38.7],[68.5,38.7]);L([52.4,35.5],[68.5,35.5]);x.setLineDash([]);x.lineWidth=.42;L([52.4,37.1],[68.5,37.1]);L([60.3,35.5],[60.3,27.7]);L([60.3,32.7],[68.5,32.7]);P(60.3,35.5,.75);P(60.3,32.7,.75);x.lineWidth=.7;L([56.8,27.6],[63.8,27.6]);
  x.lineWidth=.5;L([68.5,49.6],[68.5,24.9],[98.2,37.1],[68.5,49.6]);x.fillStyle=c;x.beginPath();x.moveTo(X(77),Y(25.4));x.lineTo(X(76.3),Y(27.4));x.lineTo(X(77.7),Y(27.4));x.closePath();x.fill();
  x.lineWidth=.4;L([15.8,19.2],[21,19.2]);L([32.4,19.2],[36,19.2]);R(21,14.6,32.4,24,.2);x.beginPath();x.moveTo(X(37.2),Y(19.2));x.lineTo(X(34.8),Y(18.5));x.lineTo(X(34.8),Y(19.9));x.closePath();x.fill();t('1',26.7,19.9,2.9,'center',500);x.lineWidth=.3;L([24.6,19.3],[28.8,19.3]);t('10',26.7,16.5,2.9,'center',500);
  t('F',-84.4,41.4,4.2);t('K',-84.4,29.2,4.2);t('G',-41,8.4,4.2);t('A',9.7,8.4,4.2);t('E',43.4,47.2,4.2);t('V',65,40.6,4.2);t('U_X_ = U_A_ / 10',43.5,8.8,2.6);t('⊥',60.2,8.8,3.6);t('U_Y_ ∝ I_s_',77,8.8,2.6)},id,MX(0,H/2,UNZ+.0002),.0125);
 B.pop();B.push(unM);espaldaIN(B,W,H,D,-.060,.034,['Aparato de control','230 V ~  50/60 Hz','Fusible  T 1 A','60 VA'],'e'+id,M.las);B.push(MX(0,0,-D,0,Math.PI));B.add(rbox(.0130,.0190,.0030,.0008,.01),CU.neg,MX(.0010,.0300,.0014)).add(rbox(.0096,.0150,.0030,.0010,.01),CU.neg,MX(.0010,.0300,.0024,.10));B.pop();
 // chapas pulidas de los extremos del asa
 for(const s of[-1,1])B.add(rbox(.0290,.0098,.0250,.0014,.008,2),M.ste,MX(s*.0610,H+.0047,-.0800)).add(rbox(.0030,.0070,.0216,.0008,.01),M.blk2,MX(s*.0462,H+.0052,-.0800));
 B.pop();B.done();
 // asa de correa, casi plana, con dos nervios
 {const a=new THREE.Group();a.position.set(0,UN.Y+H,-.0800);g.add(a);const b=new Body(a),n=30,y=x=>5.2+3.6*Math.pow(Math.cos(Math.PI*x/94),2),up=[],dn=[];for(let i=0;i<=n;i++){const x=-46+92*i/n,d=(y(x+.05)-y(x-.05))/.1,l=Math.hypot(1,d),e=2.4;up.push([x-e*d/l,y(x)+e/l]);dn.push([x+e*d/l,y(x)-e/l])}b.add(cuExt([...dn,...up.reverse()],.0206,.0014,2,[],.020,40),M.gom,MX(0,0,-.0103));for(const z of[-.0054,.0054])b.add(tube(Array.from({length:13},(_,i)=>{const x=-43+86*i/12,d=(y(x+.05)-y(x-.05))/.1,l=Math.hypot(1,d);return [mm(x-2.5*d/l),mm(y(x)+2.5/l),z]}),.0016,36,6),M.gom);b.done();O.asa=a}
 // pantalla de cristal líquido: el modo y las cinco tensiones
 O.D=new Disp(1024,498,(x,w,h,s)=>{const [on,ug,um,ux,md,ue,uf]=s.split('|');lcdF(x,w,h,+on);if(!+on)return;x.fillStyle=x.strokeStyle='#f3f6ff';const T=(t,X,Y,al='left')=>cuT(x,t,X,Y,68,al,600);T('Modo: '+md,28,96);x.lineWidth=7;x.lineJoin=x.lineCap='round';x.beginPath();if(md==='rampa'){x.moveTo(34,208);x.lineTo(92,150);x.lineTo(92,208);x.lineTo(114,208);x.lineTo(172,150);x.lineTo(172,208);x.lineTo(194,208)}else{x.moveTo(34,179);x.lineTo(194,179)}x.stroke();T('U_e_ = '+ue+' V',524,210);T('U_mín_ = '+um+' V',28,326);T('U_máx_ = '+ux+' V',524,326);T('U_F_ = '+uf+' V',28,442);T('U_G_ = '+ug+' V',524,442)});
 O.P=dispMesh(g,.0558,.0264,dispMat(O.D.t),unX(-57.2,100.5,.0014));O.P.userData.noFit=true;
 O.k={};for(const k in UKN)O.k[k]=mandoCR(g,unX(...UKN[k]),k!=='uf');{const b=new Body(g);O.bt={};for(const k in UBT){O.bt[k]=pulsaUN(g,b,unX(...UBT[k]))}b.done();O.Bb=b}
 O.ang=(k,v)=>-(v/UMX[k]*270-135)*DEG;return O}
// fondo azul de una pantalla
const lcdF=(x,w,h,on)=>{const g=x.createLinearGradient(0,0,w*.3,h);g.addColorStop(0,on?'#4650f0':'#171d33');g.addColorStop(1,on?'#2f34d4':'#10152a');x.fillStyle=g;x.fillRect(0,0,w,h)};
/* ================= estufa, con el tubo de mercurio ================= */
// Cuerpo de chapa blanca de 180 × 165 mm y 335 mm de alto, con dos ventanas (a la izquierda y detrás), separado de su base por cuatro aisladores de porcelana. Delante, la placa que lleva el tubo por dentro y, por fuera, su esquema y sus cuatro bornes, también en porcelana. En la base, el interruptor, el piloto del calentador, la pantalla y los pulsadores de la temperatura
const HO={W:.180,D:.165,F:.0080,B:.0520,G:.0190,H:.2560},HB=HO.F+HO.B+HO.G,HT=HB+HO.H,HZ=.0036,HSK={E:[0,32],A:[41,118.5],F:[-21,185],K:[20.5,185]},CEH=.0244,hoX=(x,y,z=0)=>MX(mm(x),HT-.0030-mm(y),HZ+z), // (x, y): milímetros desde el centro del borde de arriba de la placa, hacia abajo
 HBT={mas:[58.8,34.5],men:[58.8,17.7]},HTX={x:0,z:-.0780,y0:.1420,y1:.2900,r:.0135,yk:.2030,yg:.2130,ye:.2200}; // el tubo: eje, extremos, radio y alturas del cátodo, la rejilla y el colector
const CHB=mat('#e6edf4',.36,.03,{grain:.000030,gs:.030,cloud:.20,scr:.28,wear:.25,wcol:'#b9bcbc',id:'chb'}),PLA=mat('#c3c6c9',.40,.42,{cloud:.25,scr:.30,brush:0,id:'pla'}),AIS=mat('#58463a',.84,0,{grain:.000060,gs:.020,cloud:.4,id:'ais'}),POR=mat('#f6f7f5',.16,0,{cloud:.12,id:'por'}),PORS=mat('#f6f7f5',.20,0,{id:'pors',frag:'totalEmissiveRadiance+=vec3(.20,.21,.22);'}),RES_=mat('#4a4441',.55,.30,{cloud:.3,id:'resi'});
// aislador de porcelana con su hembrilla del color mt (o, sin ella, para el conector coaxial)
const cerIN=(B,m,mt)=>{B.add(lathe([[.0104,.0002],[.0106,.0020],[.0128,.0050],[.0130,.0092],[.0125,.0102],[.0128,.0112],[.0126,.0146],[.0112,.0178],[.0092,.0194],...(mt?[[.0060,.0196],[.0060,.0180]]:[[.0074,.0212],[0,.0212]])],.0008,38,{cell:.012}),POR,mul(m,AZ));if(mt)B.add(lathe([[.0061,.0186],[.0061,CEH-.0014],[.0055,CEH],[.0040,CEH],[.0040,.0190]],.0004,32),mt,mul(m,AZ)).add(lathe([[.0036,.0190],[.0036,CEH-.0014],[.0022,CEH-.0014],[.0022,.0190]],.0002,20),M.nik,mul(m,AZ)).add(discoIN(.0045,.0192,18),M.blk2,mul(m,AZ))};
const pomoNI=(B,m)=>B.add(lathe([[0,0],[.0072,0],[.0079,.0007],[.0079,.0060],[.0070,.0071],[0,.0075]],.0006,40),M.nik,mul(m,AZ));
function estufaIN(par,id='es'){const g=new THREE.Group();par.add(g);const B=new Body(g),O={g,B,sk:k=>hoX(HSK[k][0],HSK[k][1],CEH)},{W,H,D,F}=HO,w=W*500,h=H*1000;
 // base
 const yb=F,Hb=HO.B;B.add(cuExt(cuRR(-w+1,0,w-1,Hb*1000,2.6,3),D-.004,.0010,2,[],.034),CHB,MX(0,yb,-D+.002));for(const s of[-1,1])for(const z of[-.024,-D+.026])B.add(cyl(.0125,.0002,F+.0006,.0014,30),M.gom,MX(s*.064,0,z));
 for(const s of[-1,1])for(const z of[-.030,-D+.030])tornC(B,MX(s*(W/2-.0010),yb+.018,z,0,0,-s*Math.PI/2),.0028,'cruz',M.nik,z*50);
 // pantalla térmica y aisladores entre la base y el cuerpo
 B.add(rbox(W-.004,.0014,D-.006,.0005,.026),CHB,MX(0,yb+Hb+.0096,-D/2));for(const s of[-1,1])for(const z of[-.026,-D+.028])B.add(lathe([[0,0],[.0115,0],[.0123,.0022],[.0123,.0068],[.0115,.0088],[0,.0088]],.0008,36),PORS,MX(s*.0620,yb+Hb,z)).add(lathe([[0,0],[.0115,0],[.0123,.0022],[.0123,.0064],[.0115,.0086],[0,.0086]],.0008,36),PORS,MX(s*.0620,yb+Hb+.0104,z));
 // cuerpo: paredes, techo y suelo de chapa; la de la izquierda y la de detrás, con ventana. Por dentro, el aislante: solo la cara que se ve desde las ventanas y el grueso de cada hueco
 const t=.0016,q=.0125,wy=138,win=(u=29,v=55)=>[cuRR(-u,wy-v,u,wy+v,1.2,2).reverse()];B.push(MX(0,HB,0));
 const plana=(x0,y0,x1,y1,h)=>{const s=new THREE.Shape([[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(p=>new THREE.Vector2(mm(p[0]),mm(p[1]))));if(h)s.holes.push(new THREE.Path(h.map(p=>new THREE.Vector2(mm(p[0]),mm(p[1])))));const g=new THREE.ShapeGeometry(s),p=g.attributes.position.array,I=g.index.array,V=[],T=[];for(let i=0;i<p.length;i+=3)V.push([p[i],p[i+1]]);for(let i=0;i<I.length;i+=3)T.push([I[i],I[i+1],I[i+2]]);const P=cuMalla(V,T,.034).flatMap(q=>q.flatMap(i=>[V[i][0],V[i][1],0])),o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(P,3));o.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));return crease(o,20)},
  // m: marco con el eje z hacia fuera y el origen en la chapa; a: medio ancho
  pared=(m,a,w_,c)=>{B.add(cuExt(cuRR(-w_,0,w_,h,1.4,2),t,.0005,1,c?win():[],.034),CHB,mul(m,MX(0,0,-t)));B.add(plana(-a,5,a,h-5,c?cuRR(-29,wy-55,29,wy+55,1.2,2).reverse():null),AIS,mul(m,MX(0,0,-q),MX(0,0,0,0,Math.PI)));if(c)for(const [x,y,l,r] of[[-29,wy,110,0],[29,wy,110,Math.PI],[0,wy-55,58,Math.PI/2],[0,wy+55,58,-Math.PI/2]])B.add(new THREE.PlaneGeometry(q-t,mm(l),1,4).rotateY(Math.PI/2),AIS,mul(m,MX(mm(x),mm(y),-(q+t)/2),MX(0,0,0,0,0,r)))};
 pared(MX(-W/2,0,-D/2,0,-Math.PI/2),D*500-12,D*500,true);pared(MX(W/2,0,-D/2,0,Math.PI/2),D*500-12,D*500,false);pared(MX(0,0,-D-.0004,0,Math.PI),w-12,w-1.6,true);
 for(const [y,r] of[[H-.0125,Math.PI/2],[.0125,-Math.PI/2]])B.add(plana(-w+12,-D*500+12,w-12,D*500-3,null),AIS,mul(MX(0,y,-D/2),MX(0,0,0,r)));
 B.add(rbox(W-.0032,t,D-.0010,.0005,.030),CHB,MX(0,H-t/2,-D/2)).add(rbox(W-.0032,t,D-.0010,.0005,.05),CHB,MX(0,t/2,-D/2));
 // las esquinas, soldadas: por las juntas de las chapas no se ve el hueco
 for(const s of[-1,1])B.add(cuTaco(.0022,H-.0004,.0022),CHB,MX(s*(W/2-.00125),H/2,-.00125)).add(cuTaco(.0022,.0022,D-.0004),CHB,MX(s*(W/2-.00125),H-.00125,-D/2)).add(cuTaco(.0022,H-.0004,.0022),CHB,MX(s*(W/2-.00125),H/2,-D+.00085));
 // frente: marco de chapa con la placa del tubo, atornillada con seis pomos
 B.add(cuExt(cuRR(-w+1.6,0,w-1.6,h,1,2),t,.0005,1,[cuRR(-78,30,78,h-8,1,1).reverse()],.022),CHB,MX(0,0,-t+.0002));B.pop();
 B.add(cuExt(cuRR(-83,0,83,237,1.6,2),.0024,.0005,1,[],.022),PLA,MX(0,HT-.240,HZ-.0024));for(const s of[-1,1])for(const y of[9,118.5,229])pomoNI(B,hoX(s*71.5,y));
 for(const [k,m] of[['F',M.gre],['K',CU.neg],['A',M.red],['E',null]])cerIN(B,hoX(...HSK[k]),m);bncAt(B,hoX(...HSK.E,.0210));
 cuRot(B,.1660,.2370,8,(x,a,b)=>{const c='#1f2226',X=v=>a/2+v,T=(s,u,v,z,al='left',q=600)=>{x.fillStyle=c;cuT(x,s,X(u),v,z,al,q)},L=(...p)=>{x.beginPath();p.forEach(([u,v],i)=>i?x.lineTo(X(u),v):x.moveTo(X(u),v));x.stroke()};
  x.strokeStyle=c;x.lineJoin='round';x.lineCap='butt';T('Experimento de',-60.5,20.6,4.7,'left',600);T('Franck-Hertz',-60.5,26,4.7,'left',600);
  // avisos: superficie caliente y mercurio
  const tri=(u,v,f)=>{x.lineWidth=1.1;x.beginPath();x.moveTo(X(u),v-10);x.lineTo(X(u)+11.4,v+9.8);x.lineTo(X(u)-11.4,v+9.8);x.closePath();x.stroke();f()};
  tri(-46.5,51,()=>{x.lineWidth=.6;for(const d of[-3.1,0,3.1]){x.beginPath();x.moveTo(X(-46.5+d),56.2);x.bezierCurveTo(X(-48.2+d),53.8,X(-44.8+d),51.4,X(-46.5+d),48.6);x.stroke()}L([-50.8,57.8],[-42.2,57.8])});tri(-46.5,86,()=>T('Hg',-46.5,93.2,6.4,'center',700));
  // esquema del tubo
  x.lineWidth=1.05;x.beginPath();x.roundRect?x.roundRect(X(-22.5),73,45,91,22.5):x.rect(X(-22.5),73,45,91);x.stroke();x.lineWidth=.62;L([0,46],[0,106.7]);L([-10.5,106.7],[10.5,106.7]);x.setLineDash([4.6,2.6]);L([-18,119],[15,119]);x.setLineDash([]);L([14,119],[29,119]);
  x.beginPath();x.arc(X(0),154.5,14,-Math.PI/2-.92,-Math.PI/2+.92);x.stroke();x.beginPath();x.arc(X(0),155,9.5,-Math.PI,0);x.stroke();const Z=s=>{x.beginPath();x.moveTo(X(9.5*s),155);x.lineTo(X(9.5*s),165);x.quadraticCurveTo(X(9.5*s),169,X(13.4*s),173.6);x.stroke()};Z(1);Z(-1);L([9.2,152.4],[11.1,146]);x.fillStyle=c;x.beginPath();x.arc(X(-16.2),134.6,1.9,0,7);x.fill();x.lineWidth=.45;L([-28,127.4],[-17,134]);T('Hg',-34,128.8,5,'center',600);
  x.lineWidth=.6;x.setLineDash([3.6,2.4]);L([-4.6,46],[-4.6,71]);L([4.6,46],[4.6,71]);x.setLineDash([]);x.beginPath();x.arc(X(4.6),60,1.3,0,7);x.fill();L([4.6,60],[20.4,60],[20.4,67.4]);L([16.4,67.4],[24.4,67.4]);L([17.8,69.4],[23,69.4]);L([19.2,71.2],[21.6,71.2]);
  T('E',0,14.6,7.6,'center',700);T('A',41,101,7.6,'center',700);T('F',-27,167.4,7.6,'center',700);T('K',24.4,167.4,7.6,'center',700);T('U_e_  0…−12 V',8.6,51,5);T('U_A_  0…80 V',44.6,140.4,5,'center');T('U_F_  0…12 V',0,206,5,'center')},id,MX(0,HT-.1215,HZ+.0002),.014);
 // techo: asa de arco, de delante a atrás, con su base ovalada; pinza con tornillo para el termómetro; avisos, también en el costado derecho
 {const m=MX(-.0040,HT,-.0800);B.add(lathe([[.0001,.0001],[.0290,.0001],[.0300,.0016],[.0290,.0040],[.0200,.0058],[0,.0060]],.0010,44).scale(1,1,1.22),CU.ant,m);const o=[],n=22;for(let i=0;i<=n;i++){const u=i/n*Math.PI,c=Math.cos(u);o.push([Math.sign(c)*33*Math.pow(Math.abs(c),.80),4+47*Math.pow(Math.sin(u),.86)])}for(let i=n;i>=0;i--){const u=i/n*Math.PI,c=Math.cos(u);o.push([Math.sign(c)*18.5*Math.pow(Math.abs(c),.85),5+34*Math.pow(Math.sin(u),.80)])}
  B.add(cuExt(o,.0270,.0046,4,[],.018,44).translate(0,0,-.0135),CU.ant,mul(m,MX(0,0,0,0,Math.PI/2)));B.add(cyl(.0062,0,.0006,.0003,26).scale(1,1,1.15),M.blk2,mul(m,MX(0,.0215,.0318),MX(0,0,0,Math.PI/2-.16)));
  B.push(MX(.0440,HT,-.0600));B.add(cuTaco(.0240,.0004,.0022),M.blk2,MX(-.0030,-.0001,0)).add(rbox(.0012,.0150,.0110,.0004,.01),M.nik,MX(.0036,.0075,0)).add(rbox(.0012,.0150,.0110,.0004,.01),M.nik,MX(-.0036,.0075,0)).add(rbox(.0084,.0012,.0110,.0004,.01),M.nik,MX(0,.0150,0)).add(cyl(.0015,.0150,.0215,.0003,14),M.nik).add(cyl(.0034,.0212,.0236,.0006,20),M.nik).add(cuTaco(.0011,.0008,.0052),M.blk2,MX(0,.0236,0,0,.5));B.pop();
  const av=(k,m)=>cuRot(B,.0840,.0330,7,(x,a,b)=>{const c='#3c4046';x.strokeStyle=c;x.lineWidth=.55;x.lineJoin='round';for(const [u,f] of[[60,0],[74,1]]){x.beginPath();x.moveTo(u,6);x.lineTo(u+6.4,17.4);x.lineTo(u-6.4,17.4);x.closePath();x.stroke();if(f)for(const d of[-1.9,0,1.9]){x.beginPath();x.moveTo(u+d,16);x.bezierCurveTo(u-1+d,14.4,u+1+d,13,u+d,11.4);x.stroke()}else{x.fillStyle=c;cuT(x,'!',u,16,6,'center',700)}}x.fillStyle=c;cuT(x,'Alta temperatura',3,13.6,5.2,'left',600);cuT(x,'No tocar',3,21,5.2,'left',600)},id+k,m);
  av('t',MX(-.0640,HT+.0002,-.0800,-Math.PI/2,Math.PI/2));av('t',MX(W/2+.0002,HB+.1560,-.0480,0,Math.PI/2).multiply(MX(0,0,0,0,0,Math.PI/2)))}
 // espalda: tornillos de la ventana, toma de red, fusible y placa
 for(const x of[-37,37])for(const y of[wy-72,wy+72]){tornC(B,mul(MX(mm(x),HB+mm(y),-D-.0004),MX(0,0,0,-Math.PI/2)),.0024,'cruz',M.nik,x+y);tornC(B,MX(-W/2,HB+mm(y),-D/2+mm(x),0,0,Math.PI/2),.0024,'cruz',M.nik,x*2+y)}
 B.push(MX(0,F,-D+.002,0,Math.PI));placaC(B,.0440,.0260,['Estufa','230 V ~','800 W'],'esp'+id,MX(-.0420,.0270,.0004));B.add(lathe([[0,0],[.0076,0],[.0076,.0034],[.0066,.0044],[.0066,.0090],[0,.0096]],.0006,28),M.pla,mul(MX(-.0050,.0260,0),AZ)).add(cuTaco(.0072,.0011,.0008),M.blk2,MX(-.0050,.0260,.0096,0,0,.4));B.pop();
 // resistencia tubular, en el suelo del horno
 {const p=[],z=[-.040,-.062,-.084,-.106,-.128];z.forEach((v,i)=>{const s=i%2?-1:1;p.push([-s*.046,HB+.0250,v],[0,HB+.0250,v],[s*.046,HB+.0250,v])});B.add(tube([[-.046,HB+.0130,-.030],[-.050,HB+.0220,-.034],...p],.0036,150,8),RES_)}
 // el tubo: base de vidrio, electrodos en planos paralelos y sus hilos, sujeto por dos abrazaderas a la placa
 {const {x,z,y0,y1,r,yk,yg,ye}=HTX;B.push(MX(x,0,z));for(const y of[y0+.020,y1-.018]){B.add(ring(r+.0002,r+.0014,y-.0050,y+.0050,.0003,30),M.nik).add(rbox(.0080,.0090,-z-r+.0012,.0004,.02),M.nik,MX(0,y,(-z+r+.0016)/2))}
  B.add(cyl(.0062,yk-.0036,yk-.0008,.0003,26),M.nik).add(cyl(.0115,yk-.0052,yk-.0040,.0003,30),POR).add(ring(.0094,.0112,yg-.0008,yg+.0008,.0002,34),M.nik).add(cyl(.0094,yg-.0001,yg+.0001,.00005,30),mat('#b9bcc0',.35,.8,{id:'rej',transparent:true,opacity:.45,depthWrite:false,nocast:true})).add(cyl(.0092,ye-.0005,ye+.0005,.0002,30),M.nik);
  for(const [a,u,v] of[[.4,y0+.012,yg],[2.5,y0+.012,yg],[4.6,y0+.012,yk-.0040]])B.add(cyl(.0006,u,v,.0001,8),M.nik,MX(.0104*Math.cos(a),0,.0104*Math.sin(a)));B.add(cyl(.0005,ye,y1+.004,.0001,8),M.nik).add(cyl(.0005,y0-.004,yk-.0050,.0001,8),M.nik,MX(.0030,0,0)).add(cyl(.0005,y0-.004,yk-.0050,.0001,8),M.nik,MX(-.0030,0,0));
  for(const [u,v,k] of[[.004,.002,1.5],[-.005,-.003,1.1],[.001,-.007,.8]])B.add(new THREE.SphereGeometry(.0011*k,12,8).scale(1,.72,1),M.ste,MX(u,y0+.0002+.0008*k,v));B.pop();
  const hi=(k,a)=>{const p=V3(0,0,-.0020).applyMatrix4(hoX(...HSK[k]));B.add(tube([[p.x,p.y,p.z],[p.x*.94,p.y,p.z-.0110],...a],.0006,28,5),M.nik)};hi('E',[[0,y1+.006,z*.6],[0,y1+.003,z]]);hi('F',[[-.012,.150,z*.7],[-.0030,y0-.003,z]]);hi('K',[[.012,.150,z*.7],[.0030,y0-.003,z]]);hi('A',[[.030,yg,z*.8],[.0110,yg,z]])}
 // frente de la base
 B.push(MX(0,F,-.002));B.add(rbox(.0170,.0215,.0020,.0008,.01),CU.neg,MX(-.0695,.0215,.0006)).add(rbox(.0620,.0170,.0014,.0006,.02),CU.neg,MX(.0102,.0258,.0004)).add(ring(.0022,.0034,-.0002,.0006,.0002,22),CU.neg,mul(MX(-.0380,.0350,.0002),AZ)).add(cyl(.0011,-.0004,.0003,.0001,14),M.blk2,mul(MX(-.0380,.0178,.0001),AZ));
 cuRot(B,.1740,.0480,9,(x,a,b)=>{const T=(s,u,v,z,al='center',q=600)=>{x.fillStyle='#1f2226';cuT(x,s,a/2+u,b-(v-2),z,al,q)};T('Estufa',-56,43,4.6,'left',600);T('Temperatura',10.2,37.6,3.4);T('Calienta',-38,25.8,3.4);T('Ajuste',-38,9.6,3.4);T('+',71.5,32.2,7,'center',700);T('−',71.5,15.4,7,'center',700)},id+'b',MX(0,.0260,.0002),.014);
 O.bt={};for(const k in HBT)O.bt[k]=pulsaUN(g,B,MX(mm(HBT[k][0]),mm(HBT[k][1]),0),MX(mm(HBT[k][0]),F+mm(HBT[k][1]),-.002));B.pop();B.done();
 // interruptor de tecla, con su luz verde
 const tv=e=>mat(e?'#2fb27c':'#1d5f45',.30,0,{id:'tec'+e,frag:e?'totalEmissiveRadiance+=vec3(.05,.42,.24);':undefined});{const o=new THREE.Group();o.position.set(-.0695,F+.0215,-.0010);g.add(o);O.sw=o;O.swB=[0,1].map(e=>{const b=new Body(o);b.add(rbox(.0116,.0164,.0050,.0012,.006),tv(e),MX(0,0,.0010));rotulo(b,.0100,.0150,16,(x,a,h)=>{x.strokeStyle='#eafff4';x.lineWidth=.8;x.beginPath();x.moveTo(a/2,h/2-5.4);x.lineTo(a/2,h/2-1.8);x.stroke();x.beginPath();x.arc(a/2,h/2+3.6,1.9,0,7);x.stroke()},id+'i',MX(0,0,.0036));return b.done()})}
 O.led=[LEDO,LEDR].map(c=>{const b=new Body(g);ledAt(b,MX(-.0380,F+.0350,-.0018),c,.0022);return b.done()});
 O.D=new Disp(800,208,(x,w,h,s)=>{const [on,a,b]=s.split('|');lcdF(x,w,h,+on);if(!+on)return;x.fillStyle='#eef3ff';for(const [t,v,y] of[['Actual',a,88],['Ajuste',b,184]]){cuT(x,t,34,y,78,'left',600);cuT(x,v+' °C',w-34,y,78,'right',600)}});O.P=dispMesh(g,.0600,.0156,dispMat(O.D.t),MX(.0102,F+.0258,-.0006));O.P.userData.noFit=true;
 // vidrio de las dos ventanas y del tubo, cátodo incandescente y resplandor de la descarga
 const vw=(m,o)=>vidMesh(g,new THREE.PlaneGeometry(.0580,.1100,3,5).applyMatrix4(m),cuVid({a:.03,e:.35,p:3,side:THREE.DoubleSide}),o);vw(MX(-W/2+.0010,HB+mm(wy),-D/2,0,-Math.PI/2),114);vw(MX(0,HB+mm(wy),-D+.0010,0,Math.PI),114);
 const T=O.T=new THREE.Group();T.position.set(HTX.x,0,HTX.z);g.add(T);{const {y0,y1,r}=HTX,v=lathe([[.0020,y0-.001],[.0070,y0+.0002],[r-.0010,y0+.0030],[r,y0+.0070],[r,y1-.0090],[r-.0025,y1-.0035],[.0060,y1-.0006],[.0018,y1+.0002],[.0014,y1+.0050]],.0010,34,{cell:.02});vidMesh(T,v,cuVid({side:THREE.BackSide,a:.02,e:.40,p:2.8,glow:O.uG={value:V3()}}),108);vidMesh(T,v,cuVid({a:.02,e:.45,p:3,glow:O.uG}),112);
  O.cat=new THREE.Mesh(cyl(.0046,HTX.yk-.0009,HTX.yk+.0006,.0003,24),new THREE.MeshBasicMaterial({color:0x553322,toneMapped:false}));O.cat.userData.noFit=true;O.cat.raycast=()=>{};T.add(O.cat);
  // descarga: una nube entre el cátodo y la rejilla
  const m=O.des=new THREE.Mesh(new THREE.CylinderGeometry(.0088,.0088,.0090,28,1,true).translate(0,(HTX.yk+HTX.yg)/2+.0002,0),new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,blending:THREE.AdditiveBlending,uniforms:{uC:{value:new THREE.Color()}},vertexShader:'varying vec3 vN,vP;varying float vY;void main(){vY=uv.y;vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;vN=normalMatrix*normal;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform vec3 uC;varying vec3 vN,vP;varying float vY;void main(){float f=abs(dot(normalize(vN),normalize(-vP)));gl_FragColor=vec4(uC*f*f*(.75+.25*vY),1.);}'}));m.renderOrder=109;m.userData.noFit=true;m.raycast=()=>{};m.visible=false;T.add(m)}
 O.res=cuResplandor(T,0,HTX.yk+.004,0,.02);
 O.pon=(on,hot)=>{O.swB[0].g.visible=!on;O.swB[1].g.visible=!!on;O.sw.rotation.x=on?-.16:.16;O.led[0].g.visible=!hot;O.led[1].g.visible=!!hot};O.pon(1,0);return O}
/* ================= los aparatos, en su sitio ================= */
const UNI=controlIN(SC),EST=estufaIN(SC),OSC=osciIN(SC),M1=polim('TENSIÓN U_A_','ua');
const ROT=(()=>{const g=new THREE.Group();SC.add(g);const B=new Body(g);rotMesa(B,0,0,0,'TENSIÓN U_A_','entre los bornes A y K','ua');B.done();return g})();
/* ================= clavijas y cables ================= */
// Amarillo y azul: el filamento, de F y K del aparato de control a F y K del tubo. Rojo: el ánodo, A. Coaxial negro: el colector, E. Al osciloscopio, con adaptadores de conector coaxial a hembrillas de 4 mm: verde, U_X, al canal 1; negro, la masa común; naranja, U_Y, al canal 2. Rojo y negro: el polímetro, enchufado encima de A y de K
const CLV={},CBC={S:{},T:{}},CBS={};CLM.n=[M.red,mat('#c9582a',.44,0,{id:'cna'})];
{const P=(B,m,c,a)=>clavA(B,m,c,a),U=new Body(UNI.g),E=new Body(EST.g),O=new Body(OSC.g),G=new Body(M1.G);
 CLV.uF=P(U,UNI.sk('F'),'y',-158);CLV.uK=P(U,UNI.sk('K'),'b',-146);CLV.uA=P(U,UNI.sk('A'),'r',-112);CLV.mA=P(U,CLV.uA.m,'r',-138);CLV.mK=P(U,CLV.uK.m,'k',-122);
 CLV.uX=P(U,UNI.sk('X'),'g',-78);CLV.uN=P(U,UNI.sk('N'),'k',-64);CLV.uY=P(U,UNI.sk('Y'),'n',-48);
 CLV.eF=P(E,EST.sk('F'),'y',-104);CLV.eK=P(E,EST.sk('K'),'b',-122);CLV.eA=P(E,EST.sk('A'),'r',-68);
 const co=(B,m,c)=>{bncPlug(B,m);return {p:V3(0,0,BNCL-.001).applyMatrix4(m),d:V3(0,0,1).transformDirection(m),c}};CLV.uE=co(U,unX(...USK.E,.0002),'k');CLV.eE=co(E,hoX(...HSK.E,.0210),'k');
 const a1=adapBN(O,OSC.sk(0)),a2=adapBN(O,OSC.sk(1));CLV.oX=P(O,a1.r,'g',-80);CLV.oN=P(O,a1.k,'k',-90);CLV.oY=P(O,a2.r,'n',-96);
 CLV.V=P(G,M1.jack('V'),'r',-72);CLV.C=P(G,M1.jack('COM'),'k',-104);for(const b of[U,E,O,G])b.done()}
function cables(k){const l=LAY[k],X={U:enM(l.uni),E:enM(l.est),O:enM(l.osc),G:enM(l.m1)},K=(m,c)=>enMar(X[m],CLV[c]),H=[],B=new Body(SC),C=CBC[k],T=(n,a,z,v,o)=>{C[n]=cuTub(B,cuCab(a,z,v,o,H),CLM[a.c][1])},V=L=>L.map(q=>q.length===2?[q[0],q[1]+l.uni[1]]:[q[0],q[1],q[2]+l.uni[1]]);
 if(k==='S'){ // las distancias al borde, desde el frente del aparato de control
  T('N',K('U','uN'),K('O','oN'),V([[.078,.092],[.160,.114],[.244,.108],[.286,.030,.076]]));
  T('X',K('U','uX'),K('O','oX'),V([[.056,.112],[.150,.136],[.262,.126],[.306,.030,.072]]));
  T('Y',K('U','uY'),K('O','oY'),V([[.098,.066],[.180,.074],[.300,.056],[.402,.052],[.424,.030,.042]]));
  T('m2',K('U','mK'),K('G','C'),V([[-.112,.078],[-.150,.094],[-.186,.084]]));
  T('m1',K('U','mA'),K('G','V'),V([[-.046,.092],[-.110,.108],[-.158,.088]]));
  T('K',K('U','uK'),K('E','eK'),V([[-.118,.108],[-.190,.126],[-.290,.116],[-.340,.030,.078]]));
  T('F',K('U','uF'),K('E','eF'),V([[-.126,.120],[-.200,.142],[-.310,.134],[-.378,.030,.088]]));
  T('A',K('U','uA'),K('E','eA'),V([[-.040,.130],[-.130,.162],[-.250,.156],[-.306,.034,.106],[-.316,.110,.072]]));
  T('E',K('U','uE'),K('E','eE'),V([[.018,.030,.110],[-.010,.156],[-.110,.184],[-.270,.184],[-.396,.156],[-.456,.030,.090],[-.462,.140,.046],[-.414,.250,.042]]),{r:.0028,s:.030});
 }else{
 T('N',K('U','uN'),K('O','oN'),[[.178,.240],[.204,.200],[.209,.120],[.206,.030],[.180,-.022],[.138,-.050],[.118,.030,-.098]]);
  T('X',K('U','uX'),K('O','oX'),[[.150,.262],[.196,.250],[.221,.200],[.224,.110],[.220,.010],[.194,-.040],[.158,-.066],[.136,.030,-.104]]);
  T('Y',K('U','uY'),K('O','oY'),[[.184,.224],[.196,.190],[.200,.140],[.218,.070],[.238,.000],[.248,-.050],[.252,.030,-.102]]);
  T('F',K('U','uF'),K('E','eF'),[[-.044,.190],[-.058,.120],[-.070,.010],[-.112,-.084],[-.184,-.140],[-.226,.022,-.172],[-.224,.084,-.200]]);T('K',K('U','uK'),K('E','eK'),[[-.034,.214],[-.050,.120],[-.060,.010],[-.100,-.074],[-.170,-.122],[-.206,.018,-.152],[-.198,.074,-.180]]);
  T('A',K('U','uA'),K('E','eA'),[[.050,.250],[-.010,.252],[-.036,.190],[-.044,.080],[-.046,-.020],[-.052,-.100],[-.060,.022,-.160],[-.078,.090,-.186],[-.100,.166,-.196]]);
  T('E',K('U','uE'),K('E','eE'),[[.118,.030,.262],[.100,.276],[.020,.280],[-.050,.262],[-.080,.180],[-.084,.050],[-.130,-.050],[-.216,-.098],[-.262,.026,-.128],[-.266,.120,-.150],[-.226,.236,-.152]],{r:.0028,s:.030});
  T('m1',K('U','mA'),K('G','V'),[[.040,.262],[-.030,.274],[-.100,.264],[-.150,.236]]);T('m2',K('U','mK'),K('G','C'),[[-.030,.240],[-.080,.238],[-.140,.228],[-.190,.220]]);
 }
 // cables de red, por detrás
 const at=(m,a,b,d,v)=>cableRed(B,mul(m,MX(a,b,d,0,Math.PI)),v),zr=k==='S'?-.694:-.692;at(X.U,-.060,UN.Y+.034,-UN.D,k==='S'?[[-.080,-.380],[-.070,-.540],[-.074,zr]]:[[.006,-.070],[-.040,-.170],[-.056,-.300],[-.060,zr]]);at(X.E,-.046,HO.F+.026,-HO.D+.002,k==='S'?[[-.390,-.420],[-.380,-.560],[-.384,zr]]:[[-.205,-.480],[-.212,zr]]);cableRed(B,mul(X.O,OCM,MX(-.100,.030,-OC.D-.0012,0,Math.PI)),k==='S'?[[.246,-.650],[.244,-.694]]:[[.030,-.664],[.026,-.694]]);
 B.done();sinTocar(B);B.g.visible=false;CBS[k]=B}
for(const k of['S','T'])cables(k);
