/* ================= osciloscopio analógico, con todos sus mandos vivos ================= */
// El de osc.js (puesto 1), con la misma forma y los mismos rótulos. Cambian tres cosas: los mandos pequeños giran, los conmutadores se deslizan y el botón de encendido lo apaga; lo que se elige con ellos se nota en la pantalla; y el frente lleva la luz de una chapa lisa, con una sombra suave junto a cada mando: con la del motor, calculada en unos pocos puntos, parecía sucio.
// Caja gris, frente de plástico beis, pantalla de 10 × 8 cuadros de 1 cm a la izquierda y mandos a la derecha; inclinado sobre su propia asa.
// Origen de la caja: borde de abajo del frente, en el centro; x, a la derecha; y, hacia arriba; z, hacia fuera. OSW, OSH, OSD: ancho, alto y fondo; OSI: inclinación
const OSW=.300,OSH=.140,OSD=.270,OSI=.24,OSY=(()=>.0080*Math.cos(OSI)+(.250+.0070)*Math.sin(OSI))(),TDV=[.05,.02,.01,.005,.002,.001,5e-4,2e-4,1e-4,5e-5,2e-5,1e-5,5e-6,2e-6,1e-6,5e-7],TDT=['50','20','10','5','2','1','.5','.2','.1','50','20','10','5','2','1','.5'],VDV=[5,2,1,.5,.2,.1,.05,.02,.01,.005],VDT=['5','2','1','.5','.2','.1','50','20','10','5'];
const TDA=i=>(-150+20*i)*DEG,VDA=i=>(-135+30*i)*DEG,OCT=[.1210,.0620],OCV=[[.0156,.0545],[.0510,.0545]],OBN=[[.0156,.0185],[.0510,.0185],[.0835,.0185]]; // centros del mando de tiempo y de los de voltios, y conectores (m)
// mandos pequeños: su sitio en el frente y su radio; van de −1 a 1. Conmutadores: su sitio y cuántas posiciones tienen. OS0: cómo está todo al abrir
const OSG_={int:[-.0100,.1130,.0042],foc:[-.0100,.0880,.0042],rot:[-.0100,.0640,.0034],p1:[.0156,.1130,.0042],p2:[.0510,.1130,.0042],niv:[.0835,.1130,.0042],ret:[.1090,.1130,.0042],ph:[.1330,.1130,.0042]},OSD_={mod:[.0156,.0890,3],fue:[.0510,.0890,3],pen:[.0835,.0890,2],aco:[.0835,.0680,2],mdt:[.0835,.0460,2],c1:[.0156,.0335,2],c2:[.0510,.0335,2]};
// dónde queda, a lo largo de su ranura, el botón del conmutador k en el sitio i (m; con decimales, entre dos)
const osdX=(k,i)=>(OSD_[k][2]===3?i-1:2*i-1)*.0028;
const OS0={on:1,int:.21,foc:-.17,rot:.04,p1:0,p2:0,niv:0,ret:-.25,ph:0,v2:3,mod:0,fue:0,pen:0,aco:0,mdt:0,c1:1,c2:1};
const tdTxt=i=>TDT[i].replace(/^\./,'0,')+(i<9?' ms':' µs'),vdTxt=i=>VDT[i].replace(/^\./,'0,')+(i<6?' V':' mV');
// la pantalla: s es «trazo|…»; f(x, w, h, s) lo dibuja sobre la retícula
const osPant=trazo=>{const W=640,H=512,q=document.createElement('canvas');q.width=W;q.height=H;{const x=q.getContext('2d'),g=x.createRadialGradient(W/2,H/2,60,W/2,H/2,430);g.addColorStop(0,'#1d2b26');g.addColorStop(1,'#111a17');x.fillStyle=g;x.fillRect(0,0,W,H);const u=W/10.4,X=v=>W/2+(v-5)*u,Y=v=>H/2-v*u;x.strokeStyle='rgba(150,190,170,.42)';x.lineWidth=1.3;for(let i=0;i<=10;i++){x.beginPath();x.moveTo(X(i),Y(-4));x.lineTo(X(i),Y(4));x.stroke()}for(let i=-4;i<=4;i++){x.beginPath();x.moveTo(X(0),Y(i));x.lineTo(X(10),Y(i));x.stroke()}
  x.strokeStyle='rgba(170,210,190,.75)';x.beginPath();for(let i=0;i<=50;i++){const a=X(i/5);x.moveTo(a,Y(0)-4);x.lineTo(a,Y(0)+4)}for(let i=-20;i<=20;i++){const b=Y(i/5);x.moveTo(X(5)-4,b);x.lineTo(X(5)+4,b)}x.stroke()}
 return new Disp(W,H,(x,w,h,s)=>{x.drawImage(q,0,0);const u=w/10.4;x.save();x.beginPath();x.rect(w/2-5.1*u,h/2-4.12*u,10.2*u,8.24*u);x.clip();trazo(x,v=>w/2+(v-5)*u,v=>h/2-v*u,s);x.restore()})};
// yo: altura a la que está apoyado, si no es la mesa (m)
function osciloscopioV(xo,zo,pant,yo=0){const uOl={value:1},MO=mul(MX(xo,OSY+yo,zo),MX(0,0,0,-OSI)),B=new Body(SC),
 mb=mat('#d3ccb9',.50,0,{grain:.000022,gs:.028,cloud:.25,scr:.30,id:'osb'}),uOp={value:V3(1,1,1)},uOm={value:new THREE.Matrix4()},mp=mat('#c9c2af',.55,0,{grain:.000010,gs:.02,cloud:.04,scr:.04,dust:0,id:'osp',uniforms:{uOp,uOm},head:'uniform vec3 uOp;uniform mat4 uOm;',frag:'{vec3 q=(uOm*vec4(vOP,1.)).xyz*1000.;if((mat3(uOm)*vON).z>.7)IR=vec4(uOp*(1.-.30*exp((q.y-133.)*.24))*(1.-.18*exp((-18.4-q.x)*.30))*(1.-.10*exp((6.4-q.y)*.35)),1.);}'}),
 mg=mat('#7d8486',.46,.10,{grain:.000040,gs:.030,cloud:.25,scr:.35,id:'osg'}),mk=mat('#3b3e40',.50,0,{grain:.00001,gs:.02,cloud:.15,id:'osk'}),
 rr=(p,x0,y0,x1,y1,r)=>{p.moveTo(x0+r,y0);p.lineTo(x1-r,y0);p.quadraticCurveTo(x1,y0,x1,y0+r);p.lineTo(x1,y1-r);p.quadraticCurveTo(x1,y1,x1-r,y1);p.lineTo(x0+r,y1);p.quadraticCurveTo(x0,y1,x0,y1-r);p.lineTo(x0,y0+r);p.quadraticCurveTo(x0,y0,x0+r,y0);return p},
 SX=-.0855,SY=.0760,SW=.104,SH=.0832,PX0=-.0190,PX1=.1435,PY0=.0065,PY1=.1335,W2=OSW/2;
 B.push(MO);
 // caja de chapa, con rejillas arriba y a los lados
 B.add(rbox(OSW-.006,OSH-.006,OSD-.012,.0040,.018),mg,MX(0,OSH/2,-OSD/2-.006));rejilla(B,.120,12,.0085,mg,MX(.040,OSH-.0029,-.1568,-Math.PI/2));for(const s of[-1,1])rejilla(B,.0400,9,.0085,mg,MX(s*(W2-.0029),.066,-.184,0,s*Math.PI/2,Math.PI/2));
 // frente: marco con dos huecos, el de la pantalla y el de los mandos
 {const s=rr(new THREE.Shape(),-W2,0,W2,OSH,.0070);s.holes.push(rr(new THREE.Path(),SX-SW/2-.0070,SY-SH/2-.0070,SX+SW/2+.0070,SY+SH/2+.0070,.0050),rr(new THREE.Path(),PX0,PY0,PX1,PY1,.0030));
  B.add(crease(new THREE.ExtrudeGeometry(s,{depth:.0240,bevelEnabled:true,bevelThickness:.0016,bevelSize:.0016,bevelOffset:-.0016,bevelSegments:3,curveSegments:6}).translate(0,0,-.0236),40),mb)}
 // embocadura inclinada, hasta el tubo
 {const a=[SX-SW/2-.0072,SX+SW/2+.0072,SY-SH/2-.0072,SY+SH/2+.0072],b=[SX-SW/2,SX+SW/2,SY-SH/2,SY+SH/2],za=.0004,zb=-.0100,P=[],q=(p1,p2,p3,p4)=>P.push(...p1,...p2,...p3,...p1,...p3,...p4),A=(i,j,k)=>k?[a[i],a[2+j],za]:[b[i],b[2+j],zb];q(A(0,0,1),A(1,0,1),A(1,0,0),A(0,0,0));q(A(1,0,1),A(1,1,1),A(1,1,0),A(1,0,0));q(A(1,1,1),A(0,1,1),A(0,1,0),A(1,1,0));q(A(0,1,1),A(0,0,1),A(0,0,0),A(0,1,0));const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));g.setIndex([...Array(P.length/3).keys()]);g.computeVertexNormals();B.add(g,mb)}
 B.add(rbox(SW+.016,SH+.016,.0040,.0010,.012),M.blk2,MX(SX,SY,-.0124));
 B.add(rbox(PX1-PX0+.004,PY1-PY0+.004,.0060,.0010,.012),mp,MX((PX0+PX1)/2,(PY0+PY1)/2,-.0060));
 B.add(rbox(.1080,.0062,.0012,.0004,.01),M.pla,MX(SX,.0150,.0020));
 const Z=-.0030,Q=(x,y,z=Z)=>MX(x,y,z),mando=(B,r=.0042,h=.0105)=>B.add(lathe([[0,0],[r+.0006,0],[r+.0006,.0014],[r,.0020],[r*.92,h],[0,h]],.0005,36,{mod:KN(14,.05),r0:r}),mk,AZ).add(rbox(.0008,r*.95,.0008,.0002,.01),M.wht,MX(0,r*.45,h));
 for(const k in OSD_)B.add(rbox(.0100,.0042,.0012,.0004,.006),M.blk2,Q(OSD_[k][0],OSD_[k][1],Z+.0005));
 B.add(rbox(.0090,.0090,.0012,.0006,.006),M.blk2,Q(-.0100,.0230,Z+.0005));ledAt(B,Q(-.0100,.0430),mat('#3c8a3c',.25,0,{id:'osl',uniforms:{uOl},head:'uniform float uOl;',frag:'diffuseColor.rgb*=mix(.30,1.,uOl);totalEmissiveRadiance+=vec3(.12,.75,.14)*uOl;'}),.0017);
 for(const [x,y] of OBN)bncAt(B,Q(x,y));bncPlug(B,Q(...OBN[0]));B.add(lathe([[0,0],[.0036,0],[.0036,.0022],[.0014,.0026],[.0014,.0070],[0,.0070]],.0003,20),M.nik,mul(Q(.1080,.0185),AZ)).add(lathe([[0,0],[.0044,0],[.0044,.0060],[.0036,.0072],[0,.0072]],.0005,30,{mod:KN(16,.05),r0:.0042}),M.nik,mul(Q(.1330,.0185),AZ));
 // mandos grandes
 const perilla=(b,m,r,h,rf)=>{b.add(lathe([[0,0],[rf,0],[rf,.0016],[r,.0034],[r*.94,h],[0,h]],.0006,56,{mod:null}),mk,mul(m,AZ)).add(lathe([[r*.90,.0036],[r*1.03,.0036],[r*.97,h-.0010],[r*.88,h-.0010]],.0003,72,{mod:KN(26,.06),r0:r}),mk,mul(m,AZ)).add(rbox(.0011,rf*.86-r*.15,.0010,.0002,.01),M.wht,mul(m,MX(0,rf*.55,.0026))).add(rbox(.0011,r*.80,.0008,.0002,.01),M.wht,mul(m,MX(0,r*.48,h)));return b};
 rotulo(B,PX1-PX0-.002,PY1-PY0-.002,9,(x,w,h)=>{const X=v=>(v-PX0)*1000-1,Y=v=>h-((v-PY0)*1000-1),T=(t,a,b,f=2.0,al='center',g=600)=>TXo(x,t,X(a),Y(b),f,al,g);
  // la sombra de cada mando y de cada conector: la luz viene de arriba a la izquierda. Va dibujada con los rótulos, lisa
  const so=(a,b,r,k=.34)=>{const cx=X(a)+r*.28,cy=Y(b)+r*.42,R=r*1.75,q=x.createRadialGradient(cx,cy,r*.55,cx,cy,R);q.addColorStop(0,'rgba(38,34,26,'+k+')');q.addColorStop(.45,'rgba(38,34,26,'+k*.42+')');q.addColorStop(1,'rgba(38,34,26,0)');x.fillStyle=q;x.beginPath();x.arc(cx,cy,R,0,7);x.fill()};
  for(const k in OSG_)so(OSG_[k][0],OSG_[k][1],OSG_[k][2]*1000+.6);for(const k in OSD_)so(OSD_[k][0],OSD_[k][1],3.4,.22);for(const c of OCV)so(...c,9.4,.38);so(...OCT,16,.40);for(const c of OBN)so(...c,6.6,.30);so(-.0100,.0230,4.6,.26);so(.1080,.0185,3.4,.24);so(.1330,.0185,4.6,.26);
  x.fillStyle=x.strokeStyle='#2b2d2e';x.lineWidth=.25;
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
 {const La=.185,t=.0140,p=V3(0,PV[0],PV[1]).applyMatrix4(MO);let a=.5;for(let i=0;i<60;i++)a=Math.asin((p.y-yo-t/2*Math.cos(a))/La);const x1=W2+.0150,x0=W2+.0020,s=new THREE.Shape(),k=.0240,r=.0120;s.moveTo(-x1,0);s.lineTo(-x1,La-k);s.quadraticCurveTo(-x1,La,-x1+k,La);s.lineTo(x1-k,La);s.quadraticCurveTo(x1,La,x1,La-k);s.lineTo(x1,0);const w=(x1-x0)/2;for(let i=0;i<=10;i++){const q=i/10*Math.PI;s.lineTo((x0+x1)/2+w*Math.cos(q),-.0085*Math.sin(q)-.0040)}s.lineTo(x0,La-.0200-r);s.quadraticCurveTo(x0,La-.0200,x0-r,La-.0200);s.lineTo(-x0+r,La-.0200);s.quadraticCurveTo(-x0,La-.0200,-x0,La-.0200-r);for(let i=0;i<=10;i++){const q=i/10*Math.PI;s.lineTo(-(x0+x1)/2+w*Math.cos(q),-.0085*Math.sin(q)-.0040)}s.closePath();
  const g=crease(new THREE.ExtrudeGeometry(s,{depth:t-.0064,bevelEnabled:true,bevelThickness:.0032,bevelSize:.0032,bevelOffset:-.0032,bevelSegments:4,curveSegments:8}).translate(0,0,.0032-t/2),46);
  // eje y de la pieza: del botón a la mesa, hacia delante y hacia abajo
  const Y=V3(0,-Math.sin(a),Math.cos(a)),X=V3(1,0,0),N=X.clone().cross(Y),H=new THREE.Matrix4().makeBasis(X,Y,N).setPosition(p);B.push(H);
  B.add(g,mb);for(const z of[-1,1])for(let i=0;i<4;i++)B.add(rbox(.150,.0010,.0006,.0002,.02),mat('#a49d8b',.6,0,{id:'osr'}),MX(0,La-.0052-i*.0032,z*(t/2+.0001)));B.pop()}
 B.done();
 const O={B,M:MO,D:osPant(pant),Q:(x,y,z=Z)=>mul(MO,Q(x,y,z))};O.P=dispMesh(B.g,SW,SH,dispMat(O.D.t),mul(MO,MX(SX,SY,-.0100)));
 // mandos que se giran
 const gir=(c,r,h,rf)=>{const g=new THREE.Group(),g0=new THREE.Group();SC.add(g0);g0.applyMatrix4(O.Q(...c));g0.add(g);const b=new Body(g);perilla(b,MX(0,0,0),r,h,rf);b.done();return {g,b,g0,c}};O.T=gir(OCT,.0112,.0160,.0160);O.V=gir(OCV[0],.0066,.0140,.0092);O.V2=gir(OCV[1],.0066,.0140,.0092);
 const viva=(x,y,z,f)=>{const g=new THREE.Group(),g0=new THREE.Group();SC.add(g0);g0.applyMatrix4(O.Q(x,y,z));g0.add(g);const b=new Body(g);f(b);b.done();return {g,b,g0,c:[x,y]}};O.G={};O.S={};
 for(const k in OSG_)O.G[k]=viva(OSG_[k][0],OSG_[k][1],Z,b=>mando(b,OSG_[k][2]));for(const k in OSD_)O.S[k]=viva(OSD_[k][0],OSD_[k][1],Z+.0030,b=>b.add(rbox(.0034,.0036,.0056,.0006,.006),mk));O.E=viva(-.0100,.0230,Z+.0020,b=>b.add(rbox(.0072,.0072,.0046,.0008,.006),mk));
 // s: como OS0. O.S[k].x: por dónde va un conmutador, si se está arrastrando o acaba de encajar
 O.os=s=>{for(const k in OSG_)O.G[k].g.rotation.z=-135*s[k]*DEG;for(const k in OSD_)O.S[k].g.position.x=osdX(k,O.S[k].x??s[k]);O.V2.g.rotation.z=-VDA(s.v2);O.E.g.position.z=s.on?-.0016:0;uOl.value=s.on?1:0};
 // la luz que llega a una chapa inclinada como el frente, sin nada delante
 {const N=V3(0,0,1).transformDirection(MO),e=[0,0,0];for(const q of BAKE.J||[{d:V3(0,1,0),c:BAKE.E0}]){const c=q.d.dot(N);if(c>0)for(let i=0;i<3;i++)e[i]+=q.c[i]*c}const l=(e[0]+e[1]+e[2])/3;uOp.value.set(...e.map((v,i)=>(v*.35+l*[1.01,1,.965][i]*.65)));uOm.value.copy(MO);if(uOm.value.invert)uOm.value.invert();else uOm.value.getInverse(MO)}
 O.pon=(i,j)=>{O.T.g.rotation.z=-TDA(i);O.V.g.rotation.z=-VDA(j)};
 // ángulo de un punto de la mesa alrededor de un mando (0 arriba, crece hacia la derecha) y su distancia al centro
 const I=new THREE.Matrix4();if(I.invert)I.copy(MO).invert();else I.getInverse(MO);O.N=V3(0,0,1).transformDirection(MO);O.ang=(p,c)=>{const q=p.clone().applyMatrix4(I);return [Math.atan2(q.x-c[0],q.y-c[1]),Math.hypot(q.x-c[0],q.y-c[1])]};return O}
const TXo=(x,t,X,Y,h,al='center',w=600)=>{x.font=w+' '+h+'px '+FONT;x.textAlign=al;x.fillText(t,X,Y)};
/* ----- te coaxial: se enchufa en un conector del panel y deja dos, a izquierda y derecha; BTZ, su distancia al panel; BTX, dónde quedan sus conectores ----- */
const BTZ=.0225,BTX=.0135,bncT=(B,m)=>{B.add(lathe([[0,.0036],[.0070,.0036],[.0074,.0046],[.0074,.0110],[.0066,.0120],[.0066,.0150],[.0050,.0160],[.0050,BTZ],[0,BTZ]],.0004,40,{mod:KN(16,.05),r0:.0072}),M.nik,mul(m,AZ)).add(lathe([[0,-BTX-.0010],[.0058,-BTX-.0010],[.0058,BTX+.0010],[0,BTX+.0010]],.0009,30,{cell:.01}),M.nik,mul(m,MX(0,0,BTZ,0,0,Math.PI/2)));for(const s of[-1,1])B.add(G_BNC,M.nik,mul(m,MX(s*BTX,0,BTZ,0,s*Math.PI/2),AZ));return B};
/* ----- lo que se ve en la pantalla ----- */
// s: lista en JSON. A, amplitud de la vibración (m); p, parte del tercer modo; f, frecuencia (Hz); td, vd: mandos de tiempo y de voltios; a, b: forma de los modos 1 y 3 en la rendija; ph: fase, a cámara lenta, o −1; G: ganancia del amplificador respecto a la de partida; dc: lo que añade en continua (V); o: mandos del osciloscopio, como OS0; lu: fase de la imagen que no se sincroniza
const TRV=(A,p,a,b,G,f)=>3*Math.tanh(G*A*(a*Math.cos(f)-p*b*Math.cos(3*f))/.005); // tensión a la salida del amplificador (V): crece con lo que se mueve la sombra y se satura
function trazaV(x,X,Y,s){const [A,p,f,td,vd,a,b,ph,G,dc,o,lu]=JSON.parse(s);if(!o.on)return;
 const T=10*TDV[td],N=f*T,g=VDV[vd],P=[],lento=ph>=0,off=4*o.p1+(o.c1?dc/g:0),V=q=>cl(TRV(A,p,a,b,G,q)/g+off,-6,6),br=cl((o.int+1)/1.21,0,1.6),fo=1+2.6*Math.abs(o.foc+.17),Xh=v=>X(v+5*o.ph),am=Math.abs(TRV(A,p,a,b,G,0))/g,sig=A>0&&am>.12,ok=sig&&!o.fue&&Math.abs(o.niv)<.96;
 const F0=ok?(o.pen?1:-1)*Math.acos(cl(o.niv,-1,1)):lu;x.lineJoin=x.lineCap='round';x.translate(X(5),Y(0));x.rotate((o.rot-.04)*-.075);x.translate(-X(5),-Y(0));
 const linea=P=>{for(const [w,c]of[[13,.10],[7,.22],[3.2,1]]){x.strokeStyle='rgba(124,255,178,'+cl(c*(lento?.45:1)*br/(w<4?fo:1),0,1)+')';x.lineWidth=w*fo;x.beginPath();P.forEach((q,i)=>x[i?'lineTo':'moveTo'](q[0],q[1]));x.stroke()}};
 if(o.mod>0&&br>.02)linea([[Xh(0),Y(4*o.p2)],[Xh(10),Y(4*o.p2)]]); // canal 2, sin nada enchufado
 if(o.mod===1||br<=.02||o.mdt&&!ok)return;
 if(sig&&N>90){let hi=-9,lo=9;for(let i=0;i<60;i++){const v=V(i/30*Math.PI);hi=Math.max(hi,v);lo=Math.min(lo,v)}const q=x.createLinearGradient(0,Y(hi),0,Y(lo)),c=k=>'rgba(116,252,175,'+cl(k*br,0,1)+')';q.addColorStop(0,c(.75));q.addColorStop(.12,c(.34));q.addColorStop(.88,c(.34));q.addColorStop(1,c(.75));x.fillStyle=q;x.fillRect(Xh(0),Y(hi),X(10)-X(0),Y(lo)-Y(hi));return}
 const n=A>0?Math.round(cl(N*28,260,1500)):1;for(let i=0;i<=n;i++)P.push([Xh(10*i/n),Y(V(F0+2*Math.PI*N*i/n))]);linea(P);
 // a cámara lenta se ve el punto que dibuja la señal, a la vez que se mueve el hilo
 if(lento&&A>0){const W=2*Math.PI*N,q=((ph-F0)%(2*Math.PI*Math.ceil(N+.02))+2*Math.PI*Math.ceil(N+.02))%(2*Math.PI*Math.ceil(N+.02));if(q<=W){const h=Xh(10*q/W),v=Y(V(F0+q));for(const [r,c]of[[17,.16],[10,.35],[5.5,1]]){x.fillStyle='rgba(200,255,222,'+cl(c*br,0,1)+')';x.beginPath();x.arc(h,v,r*fo,0,7);x.fill()}}}}
/* ----- cómo se manejan ----- */
// KEYS de todos sus mandos. g(): lo elegido (como OS0); s(k, v): lo cambia; dbl: la vista de cerca
function oscMandos(O,g,s,dbl){const pon=(k,b,K)=>{KEYS['o_'+k]=Object.assign({des:1,dbl},K);tag(b,'o_'+k)},caja=(x,y,w,h,k)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,.006),new THREE.MeshBasicMaterial({visible:false}));m.applyMatrix4(O.Q(x,y,.0010));m.userData={pick:true,k:'o_'+k,noFit:true};SC.add(m)};
 for(const k in OSG_){const [x,y]=OSG_[k],q=mando('o_'+k,{m:O.Q(x,y,.0078),R:.0066,r:9,a0:-135,a1:135,v0:-1,v1:1,g:()=>g()[k],s:v=>s(k,Math.round(v*200)/200)});pon(k,O.G[k].b,{grab:q.grab})}
 // los conmutadores se cogen por el botón y corren por su ranura (desliza.js). Se tocan la ranura y sus rótulos, que van debajo o, en las entradas, encima; y el botón, con una zona algo mayor que él, que se mueve con él. A: los que acaban de encajar solos
 const A=new Set(),va=k=>{const q=O.S[k];if(q.x===undefined)q.x=g()[k];A.add(k);invalidate()};for(const k in OSD_){const [x,y,n]=OSD_[k],q=O.S[k],P=[...Array(n)].map((_,i)=>[osdX(k,i),0]),M=O.Q(x,y).multiply(MX(0,0,.0013)),zo=(e,p)=>{e.userData={pick:true,k:'o_'+k,noFit:true};p.add(e);return e},mt=new THREE.MeshBasicMaterial({visible:false}),z=ranuraG(P,.0062,.0072,k[0]==='c'?[0,0,0,.0024]:[0,0,.0026,0]);
  zo(new THREE.Mesh(z,mt),SC).applyMatrix4(M);const bo=zo(new THREE.Mesh(new THREE.BoxGeometry(.0058,.0062,.0064),mt),q.g);
  pon(k,q.b,desliza({P,F:()=>M,h:.0045,r:.0024,bot:e=>e===bo||q.b.casters.includes(e),x:()=>q.x??g()[k],pinta(v){q.x=v;q.g.position.x=osdX(k,v)},i:()=>g()[k],pon:i=>s(k,i),coge(){A.delete(k);q.x=q.x??g()[k]},suelta:()=>va(k),va(i){q.x=q.x??g()[k];s(k,i);va(k)}}))}
 paso=(f=>(dt,now)=>{const r=f(dt,now);if(!A.size)return r;for(const k of A){const q=O.S[k],o=g()[k],d=o-q.x,m=16*dt;if(Math.abs(d)<=m){q.x=undefined;A.delete(k)}else q.x+=Math.sign(d)*m;q.g.position.x=osdX(k,q.x??o)}return true})(paso);
 pon('on',O.E.b,{tap(){s('on',g().on?0:1)}});caja(-.0100,.0230,.0110,.0110,'on');
 const c=OCV[1],q=mando('o_v2',{m:O.Q(c[0],c[1],.0010),R:.0158,r:.0095,a0:-135,a1:135,v0:0,v1:9,sn:1,g:()=>g().v2,s:v=>s('v2',Math.round(v))});pon('v2',O.V2.b,{grab:q.grab,tap:q.tap})}
