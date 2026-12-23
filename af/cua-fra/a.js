/* ================= el sitio de cada cosa ================= */
// Los mismos aparatos de las fotos de la ficha y del fabricante, en dos filas para poder verlos de cerca sin que ninguno tape a otro. Detrás, la estufa con el tubo y el osciloscopio; delante, el polímetro y el aparato de control, que son más bajos. [x, z, giro]
const LAY={est:[-.170,-.250,.16],osc:[.112,-.240,-.05],m1:[-.212,.165,.10],uni:[.074,.180,-.04],rot:[0,.112]};
const enM=q=>MX(q[0],0,q[1],0,q[2]);
CLM.g=[M.gre,M.gre];CLM.h=[CU.neg,M.cgr]; // clavijas y cables verdes; coaxial gris
/* ================= aparato de control ================= */
// Caja de chapa azul claro de 210 × 132 × 160 mm, con el asa de correa. En el frente, la pantalla con las tensiones; una fila de mandos: caldeo del cátodo, rejilla, aceleración (mínima y máxima, con el pulsador de rampa o manual) y frenado (con su signo); y, sobre el esquema del tubo, los bornes, la amplificación de la corriente y las salidas para el osciloscopio
const UN={W:.210,H:.132,D:.160,Y:.0090},unM=MX(0,UN.Y,0),UNZ=.0006,unX=(x,y,z=0)=>mul(unM,MX(mm(x),mm(y),UNZ+z)),
 USK={F:[-71,43],K:[-71,27],G:[-39,15],A:[9,15],E:[41.5,36],X:[41.5,14.5],N:[57.5,14.5],Y:[73.5,14.5]},UKN={uf:[-72,60],ug:[-40,60],um:[-11.5,60],ux:[29.5,60],ue:[58,60],gn:[74.5,36.5]},UMX={uf:12,ug:12,um:80,ux:80,ue:12,gn:1},UBT={mb:[9,58.6],pb:[77.5,58.6]},UPH=.0142;
const CEL=mat('#9fbde8',.34,.04,{grain:.000024,gs:.030,cloud:.22,scr:.30,wear:.30,wcol:'#dfe7f0',id:'cel'}),CELJ=mat('#8ea3bf',.6,0,{id:'celj'}),PAGR=mat('#e9eae6',.42,0,{grain:.000010,gs:.02,cloud:.2,scr:.2,id:'pag'}),MGR=mat('#d5dde2',.40,0,{grain:.000010,gs:.02,id:'mgr'}),MCR=mat('#f0dfb4',.36,0,{grain:.000008,gs:.02,id:'mcr'});
// borne de seguridad saliente
const posteIN=(B,m,mt)=>B.add(lathe([[.0061,.0003],[.0061,.0024],[.0054,UPH-.0008],[.0050,UPH],[.0043,UPH],[.0043,.0080]],.0005,30),mt,mul(m,AZ)).add(lathe([[.0034,.0080],[.0034,UPH-.0012],[.0022,UPH-.0012],[.0022,.0080]],.0002,20),mt,mul(m,AZ)).add(discoIN(.0045,.0082,18),M.blk2,mul(m,AZ));
// mando marfil: cuerpo gris estriado y tapa crema con su raya
function mandoCR(par,m,r=.0068,h=.0150){const o=new THREE.Group(),g=new THREE.Group();o.applyMatrix4(m);par.add(o);o.add(g);const B=new Body(g);B.add(lathe([[0,.0004],[r,.0004],[r*.88,h-.0008],[r*.84,h],[0,h]],.0005,80,{mod:KN(20,.045),r0:r*.9,cell:.02}),MGR,AZ).add(cyl(r*.79,h-.0006,h+.0020,.0008,34),MCR,AZ).add(rbox(r*.15,r*.76,.0005,.0002,.01),M.blk2,MX(0,r*.37,h+.0020));B.done();return {g,B,h:h+.0020}}
function controlIN(par,id='un'){const g=new THREE.Group();par.add(g);const B=new Body(g),{W,H,D}=UN,O={g,B,M:unM,sk:k=>unX(USK[k][0],USK[k][1],UPH)};B.push(unM);
 B.add(cuExt(cuRR(-W*500,0,W*500,H*1000,11,6),D,.0014,2,[],.040),CEL,MX(0,0,-D)).add(cuExt(cuRR(-W*500+2.9,2.9,W*500-2.9,H*1000-2.9,8.4,5),.0014,.0004,1,[],.0125),PAGR,MX(0,0,UNZ-.0014)).add(cuExt(cuRR(-W*500+2.2,2.2,W*500-2.2,H*1000-2.2,9,5),.0008,.0002,1,[],.06),CELJ,MX(0,0,-.0006));
 // junta de las dos mitades de la tapa, tornillos de los lados y del frente, y patas
 for(const s of[-1,1]){B.add(cuTaco(.0010,.0009,D-.004),CELJ,MX(s*(W/2-.0001),H*.52,-D/2-.001));for(const [y,z] of[[H*.52+.012,-.022],[H*.52-.012,-.022],[H*.52+.012,-D+.022],[H*.52-.012,-D+.022]])tornC(B,MX(s*W/2,y,z,0,0,-s*Math.PI/2),.0026,'cruz',M.nik,y*90+z*40);for(const y of[52,77.5])tornC(B,mul(MX(s*.0945,mm(y),UNZ),AZ),.0024,'cruz',M.nik,y+s);for(const z of[-.022,-D+.026])B.add(rbox(.0260,UN.Y+.0004,.0140,.0016,.02),M.gom,MX(s*(W/2-.030),-UN.Y/2+.0002,z))}
 for(const k in USK)if(k!=='E')posteIN(B,MX(mm(USK[k][0]),mm(USK[k][1]),UNZ),k==='F'?M.gre:k==='K'||k==='N'?CU.neg:k==='X'||k==='Y'?M.yel:M.red);
 {const m=MX(mm(USK.E[0]),mm(USK.E[1]),UNZ);B.add(ring(.0062,.0086,-.0004,.0010,.0004,36),M.nik,mul(m,AZ));bncAt(B,mul(m,MX(0,0,.0002)))}
 // ventana de la pantalla
 B.add(rbox(.0590,.0300,.0016,.0007,.02),CU.neg,MX(-.0575,.1005,UNZ+.0004));
 cuRot(B,.2030,.1250,9,(x,w,h)=>{const X=v=>w/2+v,Y=v=>h-(v-3.5),c='#22262b',t=(s,a,b,z,al='center',q=700)=>{x.fillStyle=c;cuT(x,s,X(a),Y(b),z,al,q)},R=(a,b,u,v,r)=>{x.beginPath();x.roundRect?x.roundRect(X(a),Y(v),u-a,v-b,r):x.rect(X(a),Y(v),u-a,v-b);x.stroke()};x.strokeStyle=c;x.lineCap='round';
  t('APARATO DE CONTROL · FRANCK-HERTZ',-89.5,121.6,4.5,'left');x.lineWidth=.45;R(-90,82.6,-25,118.2,2.6);R(-88.9,83.7,-26.1,117.1,2);
  // recuadros de los mandos, con su nombre en la línea de arriba
  const caja=(a,b,s,z=3.6)=>{x.lineWidth=.55;R(a,48.8,b,80,2);x.font='700 '+z+'px '+FONT;const l=x.measureText(s).width+2.4,m=(a+b)/2;x.save();x.globalCompositeOperation='destination-out';x.fillRect(X(m)-l/2,Y(81.5),l,3);x.restore();t(s,m,78.7,z)};caja(-86,-58,'Caldeo');caja(-54,-26,'Rejilla');caja(-23.2,41.2,'Aceleración');caja(44,88,'Frenado');
  // escalas: once marcas de 0 al fondo
  const esc=(k,L)=>{const [a,b]=UKN[k];x.lineWidth=.42;for(let i=0;i<=10;i++){const u=(-135+27*i)*DEG,s=Math.sin(u),q=Math.cos(u),r=i%5?9.6:10.3;x.beginPath();x.moveTo(X(a)+8.4*s,Y(b)-8.4*q);x.lineTo(X(a)+r*s,Y(b)-r*q);x.stroke()}t('0',a-9.2,b-10,3);t(L,a+9.4,b-10,3)};esc('uf','12');esc('ug','12');esc('um','80');esc('ux','80');esc('ue','12');
  for(const [k,s] of[['uf','U_F_'],['ug','U_G_'],['um','U_mín_'],['ux','U_máx_'],['ue','U_e_']]){const [a,b]=UKN[k];t(s,a,b+12,3.1);t('V',a,b-10.4,2.7)}
  // pulsadores: rampa o manual, y signo del frenado
  {const [a,b]=UBT.mb;x.lineWidth=.5;x.beginPath();x.moveTo(X(a)-6,Y(b+9));x.lineTo(X(a)-4,Y(b+9));x.lineTo(X(a)-4,Y(b+10.6));x.lineTo(X(a)+4,Y(b+13.4));x.lineTo(X(a)+4,Y(b+9));x.lineTo(X(a)+6,Y(b+9));x.stroke();t('Man. / Rampa',a,b-9.2,2.35)}t('+ / −',UBT.pb[0],UBT.pb[1]+8.4,3.4);
  // esquema del tubo entre sus bornes
  x.lineWidth=.62;R(-55,25.5,31,47.5,11);x.lineWidth=.42;const L=(...p)=>{x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(X(a),Y(b)):x.moveTo(X(a),Y(b)));x.stroke()};
  L([-64,43],[-60,43],[-56,40.6],[-52,40.6]);L([-64,27],[-60,27],[-56,32.4],[-52,32.4]);for(const r of[4.1,5.7]){x.beginPath();x.arc(X(-53.4),Y(36.5),r,-1.05,1.05);x.stroke()}
  x.setLineDash([.7,.8]);L([-39,46],[-39,27]);x.setLineDash([2.2,1.2]);L([9,46],[9,27]);x.setLineDash([]);L([-39,25.5],[-39,21]);L([9,25.5],[9,21]);x.lineWidth=.7;L([22,42],[22,31]);x.lineWidth=.42;L([22,36.5],[33,36.5]);
  x.setLineDash([1.6,1]);x.beginPath();x.arc(X(41.5),Y(36),9.6,0,7);x.stroke();L([51,37.6],[62.5,37.6]);L([51,34.6],[62.5,34.6]);x.setLineDash([]);L([51,36.1],[62.5,36.1]);L([56.5,34.6],[56.5,28.6]);L([53.5,28.6],[59.5,28.6]);L([54.5,27.6],[58.5,27.6]);L([55.5,26.6],[57.5,26.6]);
  L([62.5,49-1.6],[62.5,25.6],[90,36.5],[62.5,47.4]);x.lineWidth=.42;{const [a,b]=UKN.gn;x.fillStyle=c;x.beginPath();for(let i=0;i<=20;i++){const u=(-135+13.5*i)*DEG;x.lineTo(X(a)+8.6*Math.sin(u),Y(b)-8.6*Math.cos(u))}for(let i=20;i>=0;i--){const u=(-135+13.5*i)*DEG,r=8.6+1.5*i/20;x.lineTo(X(a)+r*Math.sin(u),Y(b)-r*Math.cos(u))}x.closePath();x.fill()}L([73.5,24.6],[73.5,20.6]);t('V',59.6,40.8,3.9);
  L([15.2,15],[19.5,15]);x.lineWidth=.45;R(19.5,10.8,30,19.2,.6);x.lineWidth=.42;L([30,15],[34.6,15]);x.fillStyle=c;x.beginPath();x.moveTo(X(35.4),Y(15));x.lineTo(X(33.4),Y(15.9));x.lineTo(X(33.4),Y(14.1));x.closePath();x.fill();t('1',24.75,15.7,3);L([22.6,14.9],[26.9,14.9]);t('10',24.75,11.7,3);
  for(const [s,a,b] of[['F',-80,41.6],['K',-80,25.6],['G',-39,5],['A',9,5]])t(s,a,b,4.4);t('E',32.6,43.8,4.2);t('U_X_ = U_A_ / 10',38,5.2,2.9);t('⊥',57.5,5.2,3.6);t('U_Y_ ∝ I_s_',75.5,5.2,2.9)},id,MX(0,H/2,UNZ+.0002),.0125);
 B.pop();B.push(unM);espaldaIN(B,W,H,D,-.060,.034,['Aparato de control','230 V ~  50/60 Hz','Fusible  T 1 A','60 VA'],'e'+id);B.push(MX(0,0,-D,0,Math.PI));B.add(rbox(.0130,.0190,.0030,.0008,.01),CU.neg,MX(.0010,.0300,.0014)).add(rbox(.0096,.0150,.0030,.0010,.01),CU.neg,MX(.0010,.0300,.0024,.10));B.pop();
 // chapas de los extremos del asa
 for(const s of[-1,1])B.add(rbox(.0420,.0082,.0250,.0026,.008,3),M.ste,MX(s*.0660,H+.0038,-.0800)).add(rbox(.0060,.0062,.0214,.0010,.01),M.blk2,MX(s*.0450,H+.0034,-.0800));
 B.pop();B.done();
 // asa de correa, con dos nervios
 {const a=new THREE.Group();a.position.set(0,UN.Y+H,-.0800);g.add(a);const b=new Body(a),n=30,y=x=>3.6+27*Math.pow(Math.cos(Math.PI*x/94),2),up=[],dn=[];for(let i=0;i<=n;i++){const x=-46+92*i/n,d=(y(x+.05)-y(x-.05))/.1,l=Math.hypot(1,d),e=2.5;up.push([x-e*d/l,y(x)+e/l]);dn.push([x+e*d/l,y(x)-e/l])}b.add(cuExt([...dn,...up.reverse()],.0200,.0013,2,[],.020,40),M.gom,MX(0,0,-.0100));for(const z of[-.0052,0,.0052])b.add(tube(Array.from({length:13},(_,i)=>{const x=-43+86*i/12,d=(y(x+.05)-y(x-.05))/.1,l=Math.hypot(1,d);return [mm(x-2.6*d/l),mm(y(x)+2.6/l),z]}),.0007,36,6),M.pla);b.done();O.asa=a}
 // pantalla de cristal líquido: 128 × 64 puntos
 O.D=new Disp(1024,498,(x,w,h,s)=>{const [on,ug,um,ux,md,ue,uf]=s.split('|');lcdF(x,w,h,+on);if(!+on)return;x.fillStyle='#eef3ff';const T=(t,X,Y,al='left')=>cuT(x,t,X,Y,70,al,600);T('U_G_ = '+ug+' V',26,102);T('U_mín_ = '+um+' V',26,218);T('U_máx_ = '+ux+' V',w-26,218,'right');T('Modo '+md,26,334);T('U_e_ = '+ue+' V',26,450);T('U_F_ = '+uf+' V',w-26,450,'right');});
 O.P=dispMesh(g,.0555,.0270,dispMat(O.D.t),unX(-57.5,100.5,.0018));O.P.userData.noFit=true;
 O.k={};for(const k in UKN)O.k[k]=mandoCR(g,unX(...UKN[k]));{const b=new Body(g);O.bt={};for(const k in UBT){O.bt[k]=pulsaIN(g,b,unX(...UBT[k]),unX(...UBT[k]),CU.neg,false)}b.done();O.Bb=b}
 O.ang=(k,v)=>-(v/UMX[k]*270-135)*DEG;return O}
// fondo azul de una pantalla
const lcdF=(x,w,h,on)=>{const g=x.createLinearGradient(0,0,w*.3,h);g.addColorStop(0,on?'#3346d6':'#171d33');g.addColorStop(1,on?'#2331b4':'#10152a');x.fillStyle=g;x.fillRect(0,0,w,h)};
/* ================= estufa, con el tubo de mercurio ================= */
// Cuerpo de chapa blanca de 180 × 165 mm y 335 mm de alto, con dos ventanas (a la izquierda y detrás), separado de su base por cuatro aisladores de porcelana. Delante, la placa que lleva el tubo por dentro y, por fuera, su esquema y sus cuatro bornes, también en porcelana. En la base, el interruptor, el piloto del calentador, la pantalla y los pulsadores de la temperatura
const HO={W:.180,D:.165,F:.0080,B:.0520,G:.0190,H:.2560},HB=HO.F+HO.B+HO.G,HT=HB+HO.H,HZ=.0036,HSK={E:[0,37],A:[43.5,119],F:[-21.5,182],K:[21.5,182]},CEH=.0244,hoX=(x,y,z=0)=>MX(mm(x),HT-.0030-mm(y),HZ+z), // (x, y): milímetros desde el centro del borde de arriba de la placa, hacia abajo
 HBT={mas:[64,33.5],men:[64,17]},HTX={x:0,z:-.0780,y0:.1420,y1:.2900,r:.0135,yk:.2030,yg:.2130,ye:.2200}; // el tubo: eje, extremos, radio y alturas del cátodo, la rejilla y el colector
const CHB=mat('#e6edf4',.36,.03,{grain:.000030,gs:.030,cloud:.20,scr:.28,wear:.25,wcol:'#b9bcbc',id:'chb'}),PLA=mat('#d8e0e8',.38,.10,{cloud:.25,scr:.30,brush:0,id:'pla'}),AIS=mat('#58463a',.84,0,{grain:.000060,gs:.020,cloud:.4,id:'ais'}),POR=mat('#f6f7f5',.16,0,{cloud:.12,id:'por'}),PORS=mat('#f6f7f5',.20,0,{id:'pors',frag:'totalEmissiveRadiance+=vec3(.20,.21,.22);'}),RES_=mat('#4a4441',.55,.30,{cloud:.3,id:'resi'});
// aislador de porcelana con su hembrilla (o, sin ella, para el conector coaxial)
const cerIN=(B,m,h)=>{B.add(lathe([[.0098,.0002],[.0100,.0026],[.0125,.0060],[.0130,.0100],[.0126,.0142],[.0106,.0180],[.0084,.0196],[.0076,.0206],...(h?[[.0076,CEH-.0010],[.0070,CEH],[.0043,CEH],[.0043,.0190]]:[[.0074,.0212],[0,.0212]])],.0008,34,{cell:.012}),POR,mul(m,AZ));if(h)B.add(lathe([[.0036,.0190],[.0036,CEH-.0010],[.0021,CEH-.0010],[.0021,.0190]],.0002,20),M.nik,mul(m,AZ)).add(discoIN(.0045,.0192,18),M.blk2,mul(m,AZ))};
const pomoNE=(B,m)=>B.add(cyl(.0086,0,.0012,.0004,32),M.nik,mul(m,AZ)).add(lathe([[0,.0010],[.0073,.0010],[.0073,.0112],[.0060,.0124],[.0030,.0118],[0,.0112]],.0006,44,{mod:KN(24,.05),r0:.0072}),CU.neg,mul(m,AZ));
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
 B.add(cuExt(cuRR(-83,0,83,228,1.6,2),.0024,.0005,1,[],.022),PLA,MX(0,HT-.231,HZ-.0024));for(const s of[-1,1])for(const y of[10,118,219])pomoNE(B,hoX(s*72,y));
 for(const k in HSK)cerIN(B,hoX(...HSK[k]),k!=='E');bncAt(B,hoX(...HSK.E,.0210));
 cuRot(B,.1660,.2280,8,(x,a,b)=>{const c='#25282c',X=v=>a/2+v,T=(s,u,v,z,al='left',q=600)=>{x.fillStyle=c;cuT(x,s,X(u),v,z,al,q)},L=(...p)=>{x.beginPath();p.forEach(([u,v],i)=>i?x.lineTo(X(u),v):x.moveTo(X(u),v));x.stroke()};
  // el calor ha amarilleado la parte de abajo
  {const y=x.createLinearGradient(0,150,0,228);y.addColorStop(0,'rgba(214,176,112,0)');y.addColorStop(1,'rgba(214,176,112,.17)');x.fillStyle=y;x.fillRect(0,150,a,78)}
  x.strokeStyle=c;x.lineJoin='round';x.lineCap='round';T('TUBO DE',-59,21,4.8,'left',700);T('FRANCK-HERTZ',-59,27.2,4.8,'left',700);
  const tri=(u,v,f)=>{x.lineWidth=1;x.fillStyle='#f7cf1e';x.beginPath();x.moveTo(X(u),v-8.6);x.lineTo(X(u)+10.4,v+9.4);x.lineTo(X(u)-10.4,v+9.4);x.closePath();x.fill();x.stroke();f()};
  tri(-47,50,()=>{x.lineWidth=.8;for(const d of[-3.2,0,3.2]){x.beginPath();x.moveTo(X(-47+d),55.6);x.bezierCurveTo(X(-48.6+d),53.4,X(-45.4+d),51.6,X(-47+d),49.4);x.stroke()}L([-52,57],[-42,57])});tri(-47,80,()=>T('Hg',-47,87.2,6.6,'center',700));
  // esquema del tubo
  x.lineWidth=.95;x.beginPath();x.roundRect?x.roundRect(X(-22.5),74,45,86,22.5):x.rect(X(-22.5),74,45,86);x.stroke();x.lineWidth=.62;L([0,51],[0,94]);L([-9,94],[9,94]);x.setLineDash([3.4,2]);L([-16,119],[16,119]);x.setLineDash([]);L([16,119],[31,119]);
  for(const r of[8.6,12]){x.beginPath();x.arc(X(0),156.6,r,-Math.PI*.82,-Math.PI*.18);x.stroke()}L([-7.6,152.6],[-7.6,161],[-13,171]);L([7.6,152.6],[7.6,161],[13,171]);x.fillStyle=c;x.beginPath();x.arc(X(-16.5),133,1.4,0,7);x.fill();L([-24.5,128.6],[-17.8,132.3]);T('Hg',-33.6,129.6,5.4,'left',600);
  x.setLineDash([2.6,2]);L([5.4,53],[5.4,72]);x.setLineDash([]);L([5.4,61],[19,61],[19,66]);L([15.6,66],[22.4,66]);L([16.8,67.6],[21.2,67.6]);L([18,69.2],[20,69.2]);x.beginPath();x.arc(X(5.4),61,1,0,7);x.fill();
  T('E',0,20.6,7,'center',700);T('A',43.5,102.4,7,'center',700);T('F',-33,166,7,'center',700);T('K',33,166,7,'center',700);T('U_e_  0…−12 V',11,50.4,4.6);T('U_A_  0…80 V',43.5,141.5,4.6,'center');T('U_F_  0…12 V',0,204.6,4.6,'center')},id,MX(0,HT-.117,HZ+.0002),.014);
 cuRot(B,.1700,.0250,5,(x,a,b)=>{const y=x.createLinearGradient(0,0,0,b);y.addColorStop(0,'rgba(206,160,92,.26)');y.addColorStop(1,'rgba(206,160,92,.06)');x.fillStyle=y;x.fillRect(0,0,a,b)},id+'a',MX(0,HB+.0135,.0004),.02);
 // techo: pomo de asa y pinza para el termómetro
 {const m=MX(0,HT,-.0780);B.add(lathe([[0,.0001],[.0225,.0001],[.0228,.0018],[.0190,.0050],[.0110,.0066],[0,.0070]],.0010,50),CU.ant,m);const o=[],n=20;for(let i=0;i<=n;i++){const u=i/n*Math.PI;o.push([20.5*Math.cos(u),5+36*Math.pow(Math.sin(u),.78)])}for(let i=n;i>=0;i--){const u=i/n*Math.PI;o.push([11.2*Math.cos(u),6+25.5*Math.pow(Math.sin(u),.85)])}B.add(cuExt(o,.0165,.0024,3,[],.016,44).translate(0,0,-.00825),CU.ant,mul(m,MX(0,0,0,0,Math.PI/2)));
  B.push(MX(.0400,HT,-.0640));B.add(ring(.0034,.0062,-.0002,.0006,.0002,26),M.nik).add(cyl(.0034,-.0006,.0002,.0001,20),M.blk2);B.add(rbox(.0010,.0160,.0090,.0003,.01),M.nik,MX(.0056,.0082,0,0,0,.12)).add(rbox(.0010,.0135,.0090,.0003,.01),M.nik,MX(-.0054,.0068,0,0,0,-.10)).add(rbox(.0050,.0010,.0090,.0003,.01),M.nik,MX(.0072,.0166,0,0,0,.5));B.pop();
  cuRot(B,.0560,.0230,7,(x,a,b)=>{x.fillStyle='#4a4e53';cuT(x,'¡CALIENTE!',a/2+8,14,6.4,'center',700);x.strokeStyle='#4a4e53';x.lineWidth=.8;x.lineJoin='round';x.beginPath();x.moveTo(9,4.6);x.lineTo(16.6,17.6);x.lineTo(1.4,17.6);x.closePath();x.stroke();for(const d of[-2.4,0,2.4]){x.beginPath();x.moveTo(9+d,15.4);x.bezierCurveTo(7.8+d,13.6,10.2+d,12.2,9+d,10.4);x.stroke()}},id+'t',MX(-.0560,HT+.0002,-.0780,-Math.PI/2,Math.PI/2))}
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
 B.push(MX(0,F,-.002));B.add(rbox(.0170,.0215,.0020,.0008,.01),CU.neg,MX(-.0660,.0250,.0006)).add(rbox(.0640,.0190,.0014,.0006,.02),CU.neg,MX(.0170,.0250,.0004)).add(ring(.0022,.0034,-.0002,.0006,.0002,22),CU.neg,mul(MX(-.0330,.0315,.0002),AZ)).add(cyl(.0011,-.0004,.0003,.0001,14),M.blk2,mul(MX(-.0330,.0150,.0001),AZ));
 cuRot(B,.1740,.0480,9,(x,a,b)=>{const T=(s,u,v,z,al='center',q=600)=>{x.fillStyle='#23272d';cuT(x,s,a/2+u,b-(v-2),z,al,q)};T('ESTUFA',-46,42.4,5.4,'left',700);T('Temperatura (°C)',17,37.6,3.6);T('Calienta',-33,24,3.4);T('°C / °F',-33,7.6,3.2);T('+',76,31.6,6.4,'center',700);T('−',76,15,6.4,'center',700)},id+'b',MX(0,.0260,.0002),.014);
 O.bt={};for(const k in HBT)O.bt[k]=pulsaIN(g,B,MX(mm(HBT[k][0]),mm(HBT[k][1]),0),MX(mm(HBT[k][0]),F+mm(HBT[k][1]),-.002),CU.neg,false);B.pop();B.done();
 // interruptor de tecla, con su luz verde
 const tv=e=>mat(e?'#2fb27c':'#1d5f45',.30,0,{id:'tec'+e,frag:e?'totalEmissiveRadiance+=vec3(.05,.42,.24);':undefined});{const o=new THREE.Group();o.position.set(-.0660,F+.0250,-.0010);g.add(o);O.sw=o;O.swB=[0,1].map(e=>{const b=new Body(o);b.add(rbox(.0116,.0164,.0050,.0012,.006),tv(e),MX(0,0,.0010));rotulo(b,.0100,.0150,16,(x,a,h)=>{x.strokeStyle='#eafff4';x.lineWidth=.8;x.beginPath();x.moveTo(a/2,h/2-5.4);x.lineTo(a/2,h/2-1.8);x.stroke();x.beginPath();x.arc(a/2,h/2+3.6,1.9,0,7);x.stroke()},id+'i',MX(0,0,.0036));return b.done()})}
 O.led=[LEDO,LEDR].map(c=>{const b=new Body(g);ledAt(b,MX(-.0330,F+.0315,-.0018),c,.0022);return b.done()});
 O.D=new Disp(800,208,(x,w,h,s)=>{const [on,a,b]=s.split('|');lcdF(x,w,h,+on);if(!+on)return;x.fillStyle='#eef3ff';for(const [t,v,y] of[['Actual',a,88],['Ajuste',b,184]]){cuT(x,t,34,y,78,'left',600);cuT(x,v+' °C',w-34,y,78,'right',600)}});O.P=dispMesh(g,.0600,.0156,dispMat(O.D.t),MX(.0170,F+.0250,-.0006));O.P.userData.noFit=true;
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
// Verde y negro: el filamento, de F y K del aparato de control a F y K del tubo. Rojo: el ánodo, A. Coaxial negro: el colector, E. A cada canal del osciloscopio llega un coaxial que por el otro extremo acaba en dos clavijas: la roja, en su salida; la negra, en masa. Rojo y azul: el polímetro, enchufado encima de A y de K
const CLV={},CBC={};
{const P=(B,m,c,a)=>clavA(B,m,c,a),U=new Body(UNI.g),E=new Body(EST.g),O=new Body(OSC.g),G=new Body(M1.G);
 CLV.uF=P(U,UNI.sk('F'),'g',-158);CLV.uK=P(U,UNI.sk('K'),'k',-146);CLV.uA=P(U,UNI.sk('A'),'r',-112);CLV.mA=P(U,CLV.uA.m,'r',-138);CLV.mK=P(U,CLV.uK.m,'b',-122);
 CLV.uX=P(U,UNI.sk('X'),'r',-62);CLV.n1=P(U,UNI.sk('N'),'k',-66);CLV.uY=P(U,UNI.sk('Y'),'r',-48);CLV.n2=P(U,CLV.n1.m,'k',-40);
 CLV.eF=P(E,EST.sk('F'),'g',-104);CLV.eK=P(E,EST.sk('K'),'k',-122);CLV.eA=P(E,EST.sk('A'),'r',-68);
 const co=(B,m,c)=>{bncPlug(B,m);return {p:V3(0,0,BNCL-.001).applyMatrix4(m),d:V3(0,0,1).transformDirection(m),c}};CLV.uE=co(U,unX(...USK.E,.0002),'k');CLV.eE=co(E,hoX(...HSK.E,.0210),'k');CLV.o1=co(O,OSC.sk(0),'k');CLV.o2=co(O,OSC.sk(1),'h');
 CLV.V=P(G,M1.jack('V'),'r',-72);CLV.C=P(G,M1.jack('COM'),'b',-104);for(const b of[U,E,O,G])b.done()}
{const l=LAY,X={U:enM(l.uni),E:enM(l.est),O:enM(l.osc),G:enM(l.m1)},K=(m,c)=>enMar(X[m],CLV[c]),H=[],B=new Body(SC),T=(n,a,z,v,o)=>{CBC[n]=cuTub(B,cuCab(a,z,v,o,H),CLM[a.c][1])};
 // empalme: de aquí salen los dos hilos de las clavijas; por el otro lado sigue el coaxial. x, z, giro: sitio en la mesa; el eje va de los hilos al coaxial
 const emp=(x,z,a,c)=>{const m=MX(x,.0056,z,0,a);B.add(lathe([[0,-.0150],[.0046,-.0150],[.0053,-.0135],[.0053,.0070],[.0040,.0135],[.0028,.0160],[0,.0160]],.0008,26),CU.neg,mul(m,AZ));for(let i=0;i<3;i++)B.add(ring(.0040-.00044*i,.0055-.00044*i,.0080+.0022*i,.0091+.0022*i,.0003,22),CU.neg,mul(m,AZ));const f=(u,d,w,k)=>({p:V3(u,0,w).applyMatrix4(m),d:V3(0,0,d).transformDirection(m),c:k});return {r:f(-.0023,-1,-.0145,'r'),k:f(.0023,-1,-.0145,'k'),z:f(0,1,.0155,c)}},e2=emp(.1960,.2350,1.66,'k'),e1=emp(.1980,.2620,1.60,'h'),fi={r:.0014,s:.012},cx={r:.0025,s:.026};
 T('x1',K('U','uX'),e2.r,null,Object.assign({h:.03},fi));T('x2',K('U','n1'),e2.k,null,Object.assign({h:.03},fi));T('y1',K('U','uY'),e1.r,null,Object.assign({h:.03},fi));T('y2',K('U','n2'),e1.k,null,Object.assign({h:.03},fi));
 T('X',e2.z,K('O','o1'),[[.232,.216],[.238,.150],[.236,.020],[.224,-.070],[.188,-.120],[.152,.026,-.142]],cx);T('Y',e1.z,K('O','o2'),[[.243,.244],[.254,.160],[.254,.020],[.246,-.070],[.222,-.116],[.202,.026,-.140]],cx);
 T('F',K('U','uF'),K('E','eF'),[[-.044,.190],[-.058,.120],[-.070,.010],[-.110,-.080],[-.180,-.124],[-.216,.022,-.150],[-.212,.084,-.186]]);T('K',K('U','uK'),K('E','eK'),[[-.034,.214],[-.050,.120],[-.060,.010],[-.098,-.070],[-.170,-.112],[-.204,.022,-.136],[-.194,.082,-.174],[-.172,.128,-.194]]);
 T('A',K('U','uA'),K('E','eA'),[[.050,.250],[-.010,.252],[-.036,.190],[-.044,.080],[-.046,-.020],[-.052,-.100],[-.060,.022,-.160],[-.078,.090,-.186],[-.100,.166,-.196]]);
 T('E',K('U','uE'),K('E','eE'),[[.118,.030,.262],[.100,.276],[.020,.280],[-.050,.262],[-.080,.180],[-.084,.050],[-.126,-.044],[-.200,-.086],[-.238,.030,-.112],[-.240,.120,-.142],[-.208,.232,-.148]],{r:.0028,s:.030});
 T('m1',K('U','mA'),K('G','V'),[[.040,.262],[-.030,.274],[-.100,.264],[-.150,.236]]);T('m2',K('U','mK'),K('G','C'),[[-.030,.240],[-.080,.238],[-.140,.228],[-.190,.220]]);
 // cables de red, por detrás
 for(const [m,a,b,d,v] of[[X.U,-.060,UN.Y+.034,-UN.D,[[.006,-.070],[-.040,-.170],[-.056,-.300],[-.060,-.610]]],[X.E,-.046,HO.F+.026,-HO.D+.002,[[-.205,-.480],[-.212,-.610]]]])cableRed(B,mul(m,MX(a,b,d,0,Math.PI)),v);cableRed(B,mul(X.O,OCM,MX(-.100,.030,-OC.D-.0012,0,Math.PI)),[[.030,-.590],[.026,-.612]]);
 B.done()}
