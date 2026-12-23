/* ================= osciloscopio analógico, de tubo ================= */
// Como el de la foto de la ficha de Vibración de cuerdas (Mecánica Clásica): caja gris, frente de plástico beis, pantalla de 10 × 8 cuadros de 1 cm a la izquierda y mandos a la derecha; inclinado sobre su propia asa.
// Origen de la caja: borde de abajo del frente, en el centro; x, a la derecha; y, hacia arriba; z, hacia fuera. OSW, OSH, OSD: ancho, alto y fondo; OSI: inclinación
const OSW=.300,OSH=.140,OSD=.270,OSI=.24,OSY=(()=>.0080*Math.cos(OSI)+(.250+.0070)*Math.sin(OSI))(),TDV=[.05,.02,.01,.005,.002,.001,5e-4,2e-4,1e-4,5e-5,2e-5,1e-5,5e-6,2e-6,1e-6,5e-7],TDT=['50','20','10','5','2','1','.5','.2','.1','50','20','10','5','2','1','.5'],VDV=[5,2,1,.5,.2,.1,.05,.02,.01,.005],VDT=['5','2','1','.5','.2','.1','50','20','10','5'];
const TDA=i=>(-150+20*i)*DEG,VDA=i=>(-135+30*i)*DEG,OCT=[.1210,.0620],OCV=[[.0156,.0545],[.0510,.0545]],OBN=[[.0156,.0185],[.0510,.0185],[.0835,.0185]]; // centros del mando de tiempo y de los de voltios, y conectores (m)
const tdTxt=i=>TDT[i].replace(/^\./,'0,')+(i<9?' ms':' µs'),vdTxt=i=>VDT[i].replace(/^\./,'0,')+(i<6?' V':' mV');
// la pantalla: s es «trazo|…»; f(x, w, h, s) lo dibuja sobre la retícula
const osPant=trazo=>{const W=640,H=512,q=document.createElement('canvas');q.width=W;q.height=H;{const x=q.getContext('2d'),g=x.createRadialGradient(W/2,H/2,60,W/2,H/2,430);g.addColorStop(0,'#1d2b26');g.addColorStop(1,'#111a17');x.fillStyle=g;x.fillRect(0,0,W,H);const u=W/10.4,X=v=>W/2+(v-5)*u,Y=v=>H/2-v*u;x.strokeStyle='rgba(150,190,170,.42)';x.lineWidth=1.3;for(let i=0;i<=10;i++){x.beginPath();x.moveTo(X(i),Y(-4));x.lineTo(X(i),Y(4));x.stroke()}for(let i=-4;i<=4;i++){x.beginPath();x.moveTo(X(0),Y(i));x.lineTo(X(10),Y(i));x.stroke()}
  x.strokeStyle='rgba(170,210,190,.75)';x.beginPath();for(let i=0;i<=50;i++){const a=X(i/5);x.moveTo(a,Y(0)-4);x.lineTo(a,Y(0)+4)}for(let i=-20;i<=20;i++){const b=Y(i/5);x.moveTo(X(5)-4,b);x.lineTo(X(5)+4,b)}x.stroke()}
 return new Disp(W,H,(x,w,h,s)=>{x.drawImage(q,0,0);const u=w/10.4;x.save();x.beginPath();x.rect(w/2-5.1*u,h/2-4.12*u,10.2*u,8.24*u);x.clip();trazo(x,v=>w/2+(v-5)*u,v=>h/2-v*u,s);x.restore()})};
function osciloscopio(xo,zo,pant){const MO=mul(MX(xo,OSY,zo),MX(0,0,0,-OSI)),B=new Body(SC),
 mb=mat('#d3ccb9',.50,0,{grain:.000022,gs:.028,cloud:.25,scr:.30,id:'osb'}),mp=mat('#c4bda9',.52,0,{grain:.000010,gs:.02,cloud:.2,scr:.15,id:'osp'}),mg=mat('#7d8486',.46,.10,{grain:.000040,gs:.030,cloud:.25,scr:.35,id:'osg'}),mk=mat('#3b3e40',.50,0,{grain:.00001,gs:.02,cloud:.15,id:'osk'}),
 rr=(p,x0,y0,x1,y1,r)=>{p.moveTo(x0+r,y0);p.lineTo(x1-r,y0);p.quadraticCurveTo(x1,y0,x1,y0+r);p.lineTo(x1,y1-r);p.quadraticCurveTo(x1,y1,x1-r,y1);p.lineTo(x0+r,y1);p.quadraticCurveTo(x0,y1,x0,y1-r);p.lineTo(x0,y0+r);p.quadraticCurveTo(x0,y0,x0+r,y0);return p},
 SX=-.0855,SY=.0760,SW=.104,SH=.0832,PX0=-.0190,PX1=.1435,PY0=.0065,PY1=.1335,W2=OSW/2;
 B.push(MO);
 // caja de chapa, con rejillas arriba y a los lados
 B.add(rbox(OSW-.006,OSH-.006,OSD-.012,.0040,.018),mg,MX(0,OSH/2,-OSD/2-.006));for(let i=0;i<12;i++)B.add(rbox(.120,.0010,.0030,.0004,.05),M.blk2,MX(.040,OSH-.0032,-.110-i*.0085));for(const s of[-1,1])for(let i=0;i<9;i++)B.add(rbox(.0010,.0400,.0030,.0004,.05),M.blk2,MX(s*(W2-.0032),.066,-.150-i*.0085));
 // frente: marco con dos huecos, el de la pantalla y el de los mandos
 {const s=rr(new THREE.Shape(),-W2,0,W2,OSH,.0070);s.holes.push(rr(new THREE.Path(),SX-SW/2-.0070,SY-SH/2-.0070,SX+SW/2+.0070,SY+SH/2+.0070,.0050),rr(new THREE.Path(),PX0,PY0,PX1,PY1,.0030));
  B.add(crease(new THREE.ExtrudeGeometry(s,{depth:.0240,bevelEnabled:true,bevelThickness:.0016,bevelSize:.0016,bevelOffset:-.0016,bevelSegments:3,curveSegments:6}).translate(0,0,-.0236),40),mb)}
 // embocadura inclinada, hasta el tubo
 {const a=[SX-SW/2-.0072,SX+SW/2+.0072,SY-SH/2-.0072,SY+SH/2+.0072],b=[SX-SW/2,SX+SW/2,SY-SH/2,SY+SH/2],za=.0004,zb=-.0100,P=[],q=(p1,p2,p3,p4)=>P.push(...p1,...p2,...p3,...p1,...p3,...p4),A=(i,j,k)=>k?[a[i],a[2+j],za]:[b[i],b[2+j],zb];q(A(0,0,1),A(1,0,1),A(1,0,0),A(0,0,0));q(A(1,0,1),A(1,1,1),A(1,1,0),A(1,0,0));q(A(1,1,1),A(0,1,1),A(0,1,0),A(1,1,0));q(A(0,1,1),A(0,0,1),A(0,0,0),A(0,1,0));const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));g.setIndex([...Array(P.length/3).keys()]);g.computeVertexNormals();B.add(g,mb)}
 B.add(rbox(SW+.016,SH+.016,.0040,.0010,.012),M.blk2,MX(SX,SY,-.0124));
 B.add(rbox(PX1-PX0+.004,PY1-PY0+.004,.0060,.0010,.012),mp,MX((PX0+PX1)/2,(PY0+PY1)/2,-.0060));
 B.add(rbox(.1080,.0062,.0012,.0004,.01),M.pla,MX(SX,.0150,.0020));
 const Z=-.0030,Q=(x,y,z=Z)=>MX(x,y,z),mando=(x,y,a,r=.0042,h=.0105)=>B.add(lathe([[0,0],[r+.0006,0],[r+.0006,.0014],[r,.0020],[r*.92,h],[0,h]],.0005,36,{mod:KN(14,.05),r0:r}),mk,mul(Q(x,y),AZ)).add(rbox(.0008,r*.95,.0008,.0002,.01),M.wht,mul(Q(x,y),MX(0,0,0,0,0,-a),MX(0,r*.45,h))),
  palan=(x,y,p=0)=>B.add(rbox(.0100,.0042,.0012,.0004,.006),M.blk2,Q(x,y,Z+.0005)).add(rbox(.0034,.0036,.0056,.0006,.006),mk,Q(x+p*.0028,y,Z+.0030));
 mando(-.0100,.1130,.5);mando(-.0100,.0880,-.4);mando(-.0100,.0640,.1,.0034);mando(.0156,.1130,.0);mando(.0510,.1130,.0);mando(.0835,.1130,.3);mando(.1090,.1130,-.6);mando(.1330,.1130,0);
 palan(.0156,.0890,-1);palan(.0510,.0890,-1);palan(.0156,.0335,1);palan(.0510,.0335,1);palan(.0835,.0890,-1);palan(.0835,.0680,-1);palan(.0835,.0460,0);
 ledAt(B,Q(-.0100,.0430),LEDV,.0017);B.add(rbox(.0090,.0090,.0012,.0006,.006),M.blk2,Q(-.0100,.0230,Z+.0005)).add(rbox(.0072,.0072,.0046,.0008,.006),mk,Q(-.0100,.0230,Z+.0020));
 for(const [x,y] of OBN)bncAt(B,Q(x,y));bncPlug(B,Q(...OBN[0]));B.add(lathe([[0,0],[.0036,0],[.0036,.0022],[.0014,.0026],[.0014,.0070],[0,.0070]],.0003,20),M.nik,mul(Q(.1080,.0185),AZ)).add(lathe([[0,0],[.0044,0],[.0044,.0060],[.0036,.0072],[0,.0072]],.0005,30,{mod:KN(16,.05),r0:.0042}),M.nik,mul(Q(.1330,.0185),AZ));
 // mando fijo del canal 2
 const perilla=(b,m,r,h,rf)=>{b.add(lathe([[0,0],[rf,0],[rf,.0016],[r,.0034],[r*.94,h],[0,h]],.0006,56,{mod:null}),mk,mul(m,AZ)).add(lathe([[r*.90,.0036],[r*1.03,.0036],[r*.97,h-.0010],[r*.88,h-.0010]],.0003,72,{mod:KN(26,.06),r0:r}),mk,mul(m,AZ)).add(rbox(.0011,rf*.86-r*.15,.0010,.0002,.01),M.wht,mul(m,MX(0,rf*.55,.0026))).add(rbox(.0011,r*.80,.0008,.0002,.01),M.wht,mul(m,MX(0,r*.48,h)));return b};
 perilla(B,mul(Q(...OCV[1]),MX(0,0,0,0,0,-VDA(3))),.0066,.0140,.0092);
 rotulo(B,PX1-PX0-.002,PY1-PY0-.002,9,(x,w,h)=>{const X=v=>(v-PX0)*1000-1,Y=v=>h-((v-PY0)*1000-1),T=(t,a,b,f=2.0,al='center',g=600)=>TXo(x,t,X(a),Y(b),f,al,g);x.fillStyle=x.strokeStyle='#2b2d2e';x.lineWidth=.25;
  for(const [t,a,b] of[['INTENS.',-.0100,.1202],['FOCO',-.0100,.0952],['ROTACIÓN',-.0100,.0698],['ENCEND.',-.0100,.0290],['POSICIÓN ↕',.0156,.1202],['POSICIÓN ↕',.0510,.1202],['NIVEL',.0835,.1202],['RETENCIÓN',.1090,.1202],['POS. ↔',.1330,.1202],['CAL 2 V',.1080,.0258],['TIERRA',.1330,.0258]])T(t,a,b,1.75);
  T('MODO',.0156,.0932,1.7);T('FUENTE',.0510,.0932,1.7);T('PENDIENTE',.0835,.0932,1.7);T('ACOPLO',.0835,.0722,1.7);T('MODO',.0835,.0502,1.7);T('EXT.',.0835,.0084,1.7);T('+  −',.0835,.0848,1.6);T('CA  CC',.0835,.0638,1.5);T('AUTO  NORM.',.0835,.0418,1.5);T('1  2  ALT.',.0156,.0848,1.5);T('1  2  EXT.',.0510,.0848,1.5);
  for(const i of[0,1]){const [a,b]=OCV[i];T('VOLTIOS/DIV',a,b+.0185,1.8);for(let j=0;j<10;j++){const t=VDA(j),r=.0128;T(VDT[j],a+r*Math.sin(t),b+r*Math.cos(t)-.0006,1.75,'center',700)}T('V',a-.0050,b-.0152,1.6);T('mV',a+.0075,b-.0152,1.6);T('CANAL '+(i+1),a,.0084,1.7);T('CA  CC',a,.0374,1.4)}
  {const [a,b]=OCT;T('TIEMPO/DIV',a,b+.0268,2.0);for(let j=0;j<16;j++){const t=TDA(j),r=.0205;T(TDT[j],a+r*Math.sin(t),b+r*Math.cos(t)-.0007,1.9,'center',700)}T('ms',a-.0135,b+.0205,1.8);T('µs',a+.0150,b-.0195,1.8)}
  x.beginPath();x.moveTo(X(.0335),Y(.128));x.lineTo(X(.0335),Y(.040));x.moveTo(X(.0700),Y(.128));x.lineTo(X(.0700),Y(.0100));x.moveTo(X(.0006),Y(.128));x.lineTo(X(.0006),Y(.0100));x.stroke();
  T('VERTICAL',.0335,.1292,2.0,'center',700);T('DISPARO',.0835,.1262,1.9,'center',700);T('HORIZONTAL',.1210,.1262,1.9,'center',700)},'os',MX((PX0+PX1)/2,(PY0+PY1)/2,Z+.0001));
 rotulo(B,.106,.0056,12,(x,w,h)=>{x.fillStyle='#d9d5c8';TXo(x,'OSCILOSCOPIO  20 MHz',3,h*.70,2.9,'left',700);TXo(x,'2 canales',w-3,h*.70,2.6,'right')},'ot',MX(SX,.0150,.00272));
 // patas de atrás, y las que recogen el cable de red
 for(const s of[-1,1]){B.add(cyl(.0070,-.0080,.0040,.0008,22),M.gom,MX(s*.115,0,-.250)).add(cyl(.0060,-.0060,.0040,.0008,22),M.gom,MX(s*.115,0,-.040));for(const y of[.022,.118])B.add(rbox(.0160,.0200,.0180,.0024,.012),M.gom,MX(s*(W2-.014),y,-OSD-.0060))}
 // asa: gira en dos botones, a los lados, y se apoya en la mesa por delante
 const PV=[.0720,-.0600];for(const s of[-1,1])B.add(cyl(.0150,0,.0052,.0010,40),mb,MX(s*(W2-.0032),PV[0],PV[1],0,0,-s*Math.PI/2));B.pop();
 {const La=.185,t=.0140,p=V3(0,PV[0],PV[1]).applyMatrix4(MO);let a=.5;for(let i=0;i<60;i++)a=Math.asin((p.y-t/2*Math.cos(a))/La);const x1=W2+.0150,x0=W2+.0020,s=new THREE.Shape(),k=.0240,r=.0120;s.moveTo(-x1,0);s.lineTo(-x1,La-k);s.quadraticCurveTo(-x1,La,-x1+k,La);s.lineTo(x1-k,La);s.quadraticCurveTo(x1,La,x1,La-k);s.lineTo(x1,0);const w=(x1-x0)/2;for(let i=0;i<=10;i++){const q=i/10*Math.PI;s.lineTo((x0+x1)/2+w*Math.cos(q),-.0085*Math.sin(q)-.0040)}s.lineTo(x0,La-.0200-r);s.quadraticCurveTo(x0,La-.0200,x0-r,La-.0200);s.lineTo(-x0+r,La-.0200);s.quadraticCurveTo(-x0,La-.0200,-x0,La-.0200-r);for(let i=0;i<=10;i++){const q=i/10*Math.PI;s.lineTo(-(x0+x1)/2+w*Math.cos(q),-.0085*Math.sin(q)-.0040)}s.closePath();
  const g=crease(new THREE.ExtrudeGeometry(s,{depth:t-.0064,bevelEnabled:true,bevelThickness:.0032,bevelSize:.0032,bevelOffset:-.0032,bevelSegments:4,curveSegments:8}).translate(0,0,.0032-t/2),46);
  // eje y de la pieza: del botón a la mesa, hacia delante y hacia abajo
  const Y=V3(0,-Math.sin(a),Math.cos(a)),X=V3(1,0,0),N=X.clone().cross(Y),H=new THREE.Matrix4().makeBasis(X,Y,N).setPosition(p);B.push(H);
  B.add(g,mb);for(const z of[-1,1])for(let i=0;i<4;i++)B.add(rbox(.150,.0010,.0006,.0002,.02),mat('#a49d8b',.6,0,{id:'osr'}),MX(0,La-.0052-i*.0032,z*(t/2+.0001)));B.pop()}
 B.done();
 const O={B,M:MO,D:osPant(pant),Q:(x,y,z=Z)=>mul(MO,Q(x,y,z))};O.P=dispMesh(B.g,SW,SH,dispMat(O.D.t),mul(MO,MX(SX,SY,-.0100)));
 // mandos que se giran
 const gir=(c,r,h,rf)=>{const g=new THREE.Group(),g0=new THREE.Group();SC.add(g0);g0.applyMatrix4(O.Q(...c));g0.add(g);const b=new Body(g);perilla(b,MX(0,0,0),r,h,rf);b.done();return {g,b,g0,c}};O.T=gir(OCT,.0112,.0160,.0160);O.V=gir(OCV[0],.0066,.0140,.0092);
 O.pon=(i,j)=>{O.T.g.rotation.z=-TDA(i);O.V.g.rotation.z=-VDA(j)};
 // ángulo de un punto de la mesa alrededor de un mando (0 arriba, crece hacia la derecha) y su distancia al centro
 const I=new THREE.Matrix4();if(I.invert)I.copy(MO).invert();else I.getInverse(MO);O.N=V3(0,0,1).transformDirection(MO);O.ang=(p,c)=>{const q=p.clone().applyMatrix4(I);return [Math.atan2(q.x-c[0],q.y-c[1]),Math.hypot(q.x-c[0],q.y-c[1])]};return O}
const TXo=(x,t,X,Y,h,al='center',w=600)=>{x.font=w+' '+h+'px '+FONT;x.textAlign=al;x.fillText(t,X,Y)};
/* ----- te coaxial: se enchufa en un conector del panel y deja dos, a izquierda y derecha; BTZ, su distancia al panel; BTX, dónde quedan sus conectores ----- */
const BTZ=.0225,BTX=.0135,bncT=(B,m)=>{B.add(lathe([[0,.0036],[.0070,.0036],[.0074,.0046],[.0074,.0110],[.0066,.0120],[.0066,.0150],[.0050,.0160],[.0050,BTZ],[0,BTZ]],.0004,40,{mod:KN(16,.05),r0:.0072}),M.nik,mul(m,AZ)).add(lathe([[0,-BTX-.0010],[.0058,-BTX-.0010],[.0058,BTX+.0010],[0,BTX+.0010]],.0009,30,{cell:.01}),M.nik,mul(m,MX(0,0,BTZ,0,0,Math.PI/2)));for(const s of[-1,1])B.add(G_BNC,M.nik,mul(m,MX(s*BTX,0,BTZ,0,s*Math.PI/2),AZ));return B};
