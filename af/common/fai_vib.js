/* ================= ondas en una cuerda: el material del laboratorio ================= */
// Medido en las fotos del 21 de abril de 2023 (el montaje), del 20 de septiembre de 2024 (el vibrador, el generador y las mordazas, de cerca) y del 16 de noviembre de 2020 (el portaplacas), y en las hojas de los fabricantes (la rueda de la polea, 50 mm). Va detrás de mec_piezas.js, fai_sop.js y fai_mal.js. Sin marcas y con los rótulos en español
// MBV: lo que sube la membrana del vibrador, que va con el vástago: entera en el centro y cada vez menos hacia el borde (m)
const MBV={value:0},VM={
 neg:mat('#18191c',.41,.04,{grain:.000030,gs:.0095,cloud:.16,scr:.24,wear:.16,wcol:'#6a6d70',dust:.04,id:'vne'}),      // cuerpo del vibrador
 lis:mat('#141517',.24,.02,{cloud:.2,scr:.2,dust:.03,id:'vli'}),                                                        // sus bornes y el portafusibles
 fie:mat('#121214',.94,0,{grain:.00012,gs:.0060,cloud:.3,dust:.09,id:'vfi'}),                                            // el fieltro de su pie
 pos:mat('#54585c',.46,.05,{cloud:.2,scr:.2,id:'vpo'}),
 mem:mat('#8f5b3b',.86,0,{grain:.00005,gs:.004,cloud:.25,id:'vme',uniforms:{uMb:MBV},vhead:'uniform float uMb;',vert:'transformed.y+=uMb*smoothstep(.0432,.0150,length(position.xz))*step(.0395,position.y);',frag:'{vec2 p=vOP.xz*1000./1.1,g=abs(fract(p)-.5);float px=max(fwidth(p.x),fwidth(p.y)),w=clamp(1.2-px*1.6,0.,1.);diffuseColor.rgb*=1.-.30*w*smoothstep(.26,.40,max(g.x,g.y));}'}), // tela de la membrana
 alu:mat('#c7c8c7',.30,.90,{brush:1,scr:.30,cloud:.25,dust:.03,id:'val'}),
 cad:mat('#b4b6b0',.38,.86,{brush:2,scr:.50,cloud:.30,dust:.04,id:'vca'}),                                              // aluminio del portaplacas
 gri:mat('#999e9f',.46,0,{grain:.000016,gs:.018,cloud:.20,scr:.28,wear:.25,wcol:'#c4c8c8',dust:.05,id:'vgr'}),            // plástico gris: moletas, palomillas y platos
 mor:mat('#2b2d44',.44,.04,{grain:.000075,gs:.0100,cloud:.20,scr:.22,wear:.36,wcol:'#7b7f95',dust:.06,id:'vmo'}),        // esmalte azul marino de las mordazas
 pla:mat('#1d1e24',.45,.04,{grain:.000024,gs:.0090,cloud:.18,scr:.26,wear:.30,wcol:'#7a7c84',dust:.04,id:'vpl'}),        // chapas de la polea
 rue:mat('#2b2c31',.36,.05,{cloud:.2,scr:.2,id:'vru'}),
 lat:mat('#bba46c',.30,.88,{cloud:.25,scr:.35,id:'vla'}),
 osc:mat('#0a0a0b',.60,0,{id:'vos'}),
 caj:mat('#30353c',.42,.10,{grain:.000020,gs:.018,cloud:.14,scr:.24,wear:.26,wcol:'#7f858c',id:'vcj'}),                 // caja del generador
 fre:mat('#d5cbb6',.44,.03,{grain:.000008,gs:.02,cloud:.12,scr:.16,dust:.03,id:'vfr'}),                                  // su frontal, marfil
 tec:mat('#2c60a2',.42,0,{grain:.000012,gs:.02,cloud:.15,scr:.2,id:'vte'}),tek:mat('#2a2b2e',.42,0,{grain:.000012,gs:.02,cloud:.15,scr:.2,id:'vtk'}),
 azu:mat('#2b5594',.40,0,{cloud:.2,scr:.2,id:'vaz'}),mar:mat('#263f70',.44,0,{grain:.000010,gs:.02,cloud:.2,scr:.2,id:'vma'}),roj:mat('#b2343c',.44,0,{grain:.000010,gs:.02,cloud:.2,scr:.2,id:'vro'}),
 caR:mat('#b5342f',.38,0,{cloud:.25,dust:.03,id:'vcr'}),caA:mat('#24406f',.40,0,{cloud:.25,dust:.03,id:'vcb'})};           // cables, rojo y azul
/* ----- cordón elástico negro. R: su radio ----- */
const COR={R:.0006,m:mat('#1e1e21',.78,0,{grain:.00004,gs:.0022,cloud:.2,dust:.03,id:'vco'})};
/* ================= el vibrador ================= */
// Origen: su eje, en la mesa. a: hacia dónde miran el portafusibles y, a cada lado, los dos bornes (de z hacia x). yc: altura del agujero del vástago por el que pasa la cuerda. VBR: a qué distancia del eje queda el origen de cada clavija, metida del todo
const VBA=.50,VBR=.0563,VBY=.0505;
function vibraN(par,a,yc){const B=new Body(par),O={B};B.push(MX(0,0,0,0,a));
 // pie de fieltro, base con su cuello, plato, y arriba el aro y la tapa, con el canto redondo
 B.add(lathe([[0,.0004],[.0405,.0004],[.0412,.0012],[.0412,.0092],[0,.0092]],.0006,72,{cell:.010}),VM.fie);
 B.add(lathe([[0,.0090],[.0464,.0090],[.0476,.0102],[.0476,.0238],[.0462,.0252],[.0420,.0253],[.0420,.0302],[.0404,.0308],[.0374,.0309],[.0374,.0364],[0,.0364]],.0010,92,{cell:.007}),VM.neg).add(lathe([[0,.0362],[.0472,.0362],[.0472,.0394],[0,.0394]],.0008,92,{cell:.010}),VM.neg);
 B.add(lathe([[.0300,.0616],[.0476,.0616],[.0481,.0622],[.0481,.0650],[.0476,.0655],[.0300,.0655]],.0005,96,{cl:true,cell:.008}),VM.neg);
 B.add(lathe([[.0088,.0660],[.0482,.0660,.0006],[.0482,.0800,.0044],[.0120,.0800],[.0090,.0781]],.0004,96,{cl:true,cell:.007,fs:4}),VM.neg);
 B.add(ring(.0434,.0437,.07985,.08004,.00005,96),VM.lis); // el borde de la carátula
 // membrana de tela, ondulada, con el tubo negro de la bobina; las cuatro columnas
 {const p=[[0,.0392],[.0440,.0392],[.0440,.0400]];for(let i=0;i<=30;i++)p.push([.0432-i*.00090,.0406+.0006*Math.cos(i*1.25)+.0010*i/30]);p.push([.0150,.0416],[0,.0416]);B.add(lathe(p,.0002,84,{cell:.006}),VM.mem)}
 B.add(lathe([[.0080,.0410],[.0137,.0410],[.0137,.0660],[.0080,.0660]],.0005,48,{cl:true,cell:.008}),VM.neg);
 for(let i=0;i<4;i++){const t=(i*90+57)*DEG;B.add(cyl(.0028,.0390,.0620,.0003,18,{cell:.008}),VM.pos,MX(.0385*Math.sin(t),0,.0385*Math.cos(t)))}
 // tornillos negros de la tapa, dos agujeros roscados y los rótulos; la parte de abajo del texto, hacia el portafusibles
 for(let i=0;i<4;i++){const t=(26+i*90)*DEG,x=.0260*Math.cos(t),z=.0260*Math.sin(t);B.add(ring(.0040,.0047,.0792,.08006,.0003,34),VM.lis,MX(x,0,z));tornM(B,MX(x,.0782,z),.0040,'cruz',VM.lis,.4+i*1.3)}
 for(const t of[-17,167]){const x=.0400*Math.cos(t*DEG),z=.0400*Math.sin(t*DEG);B.add(ring(.0021,.0027,.0785,.0801,.0002,26),VM.lat,MX(x,0,z)).add(cyl(.0022,.0790,.08003,.00002,20),VM.osc,MX(x,0,z))}
 rotulo(B,.0900,.0900,14,(x,w,h)=>{x.fillStyle=x.strokeStyle='#e6e4df';x.textAlign='center';x.textBaseline='alphabetic';const c=w/2,T=(t,X,Y,s,p=700)=>{x.font=p+' '+s+'px '+FONT;x.fillText(t,c+X,c+Y)},cur=(t,a0,s,r=37.2)=>{x.save();x.translate(c,c);x.font='700 '+s+'px '+FONT;const k=[...t].map(q=>x.measureText(q).width+s*.03),W=k.reduce((p,q)=>p+q,0);let a=-W/2;[...t].forEach((q,i)=>{const b=a0-(a+k[i]/2)/r;x.save();x.rotate(b);x.fillText(q,0,r+s*.36);x.restore();a+=k[i]});x.restore()};
  T('Generador',1,-29.4,5.2);T('de vibraciones',1,-23.6,5.2);T('Máx. 1 A',5.5,18.6,4.8);cur('Libre',.48,5);cur('Bloqueado',-.80,5);
  // flecha doble, a lo largo del borde
  x.save();x.translate(c,c);x.lineWidth=.6;x.beginPath();x.arc(0,0,37.2,1.385,1.79);x.stroke();for(const [q,s] of[[1.385,-1],[1.79,1]]){x.save();x.rotate(q);x.translate(37.2,0);x.beginPath();x.moveTo(0,s*2.1);x.lineTo(-1.25,-s*.4);x.lineTo(1.25,-s*.4);x.fill();x.restore()}x.restore()},'vbt',MX(0,.08007,0,-Math.PI/2));
 // palanca del bloqueo, que asoma por su ranura
 for(let i=0;i<5;i++)B.add(rbox(.0062,.0030,.0008,.0002,.01,1),VM.osc,mul(MX(0,.0657,0,0,-.12+i*.120),MX(0,0,.0480)));B.add(rbox(.0118,.0009,.0130,.0003,.01,1),VM.alu,mul(MX(0,.0660,0,0,-.18),MX(0,0,.0495))).add(rbox(.0118,.0060,.0009,.0003,.01,1),VM.alu,mul(MX(0,.0634,0,0,-.18),MX(0,0,.0558,-.20)));
 // portafusibles y bornes
 {const m=mul(MX(0,VBY,0,0,0),MX(0,0,.0462),AZ);B.add(lathe([[0,0],[.0072,0],[.0076,.0005],[.0076,.0030],[.0068,.0036],[.0068,.0050],[0,.0050]],.0004,40),VM.lis,m).add(lathe([[0,.0048],[.0054,.0048],[.0054,.0128],[.0047,.0138],[0,.0138]],.0006,60,{mod:KN(9,.12),r0:.0046,cell:.004}),VM.lis,m).add(rbox(.0074,.0012,.0011,.0002,.01,1),VM.osc,mul(MX(0,VBY,.0462),MX(0,0,.0134,0,0,.35)))}
 O.bor=[-1,1].map(s=>{const m=mul(MX(0,VBY,0,0,s*VBA),MX(0,0,.0455));B.add(lathe([[0,0],[.0074,0],[.0076,.0004],[.0076,.0086],[.0072,.0108],[.0060,.0126],[.0050,.0135],[.0026,.0135],[.0026,.0060],[0,.0060]],.0006,44,{cell:.004}),VM.lis,mul(m,AZ)).add(ring(.0021,.0026,.0060,.0130,.0002,24),VM.lat,mul(m,AZ));return mul(MX(0,VBY,0,0,a+s*VBA),MX(0,0,VBR))});
 B.pop();B.done();
 // el aro transparente
 {const L=(r,p,q)=>new THREE.CylinderGeometry(r,r,q-p,72,1,true).translate(0,(p+q)/2,0);wetMesh(par,L(.0462,.0396,.0615),glassMat({a:.02,e:.35,k:.6,p:2.4,side:THREE.BackSide}),3);wetMesh(par,L(.0476,.0394,.0617),glassMat({a:.04,e:.75,k:1,p:2.2}),3)}
 // vástago de aluminio: dos tubos, el cuello entre ellos y el tornillo negro que aprieta la cuerda. La cuerda lo atraviesa y asoma un poco por el otro lado
 const g=O.eje=new THREE.Group(),E=O.E=new Body(g);par.add(g);E.add(lathe([[0,.0480],[.0048,.0480],[.0048,.0986],[.0040,.0996],[0,.0996]],.0003,34,{cell:.009}),VM.alu).add(cyl(.0031,.0990,.1024,.0002,26),M.ste).add(lathe([[0,.1016],[.0034,.1016],[.0041,.1024],[.0041,yc+.0032],[0,yc+.0032]],.0003,32,{cell:.007}),VM.alu).add(lathe([[0,yc+.0031],[.0044,yc+.0031],[.0049,yc+.0036],[.0049,yc+.0062],[.0044,yc+.0070],[.0024,yc+.0070],[.0021,yc+.0050],[0,yc+.0050]],.0004,6*6),VM.lis);
 for(const s of[-1,1])E.add(cyl(.00095,-.0002,.00006,.00002,18),VM.osc,mul(MX(s*.0041,yc,0),MX(0,0,0,0,0,-s*Math.PI/2)));
 E.add(tube([[-.0030,yc,0],[-.0062,yc+.0001,0],[-.0110,yc+.0010,.0004],[-.0158,yc+.0024,.0006]],COR.R,20,10),COR.m);E.done();return O}
/* ================= el generador de funciones ================= */
// Caja de metal con dos costados de plástico y el frontal marfil. m: el centro de su base; el frontal mira a +z. FG: medidas del frontal impreso, en décimas de milímetro desde su esquina de arriba a la izquierda, tomadas de la foto; cl, lo que sobresale del frontal el origen de una clavija metida del todo (m). Devuelve los cuerpos que se mueven (kn, el mando; bt, las teclas), la pantalla y las matrices de sus bornes
const FG={w:1440,h:580,y:.0500,z:.0672,cl:.0014,bt:[410,565,720,871],by:438,kn:[1258,186],bo:[[1168,449],[1349,449]],pan:[60,35,950,215]},fgP=(X,Y)=>[mm((X-FG.w/2)/10),FG.y+mm((FG.h/2-Y)/10)];
// lo que marca: cinco cifras rojas, con las que sobran en cero, la que cambian las teclas más viva, y la forma de onda. s: frecuencia y cifra elegida (de derecha a izquierda), «24,1|0». ic: con las formas de onda; sin ellas, para el recuadro
const pantG=(W,x0,ic)=>new Disp(Math.round(W*12),240,(x,w,h,s)=>{x.fillStyle='#100506';x.fillRect(0,0,w,h);const [t,d]=s.split('|'),C=[...t.replace(',','.').padStart(6,'0').replace('.','')],e=v=>(v-x0)*12,k=12.4/52*12,Y=5.0*12;
  C.forEach((c,i)=>{const X=e(6.2+13*i),v=i===4-(+d);seg7Text(x,X,Y,'8',k,'rgba(255,60,50,.055)','rgba(0,0,0,0)');x.shadowColor='rgba(255,40,40,.65)';x.shadowBlur=v?16:7;seg7Text(x,X,Y,c,k,v?'#ff4a42':'#c22c2b','rgba(0,0,0,0)');if(v){x.shadowBlur=0;x.globalAlpha=.6;seg7Text(x,X,Y,c,k,'#ff9a86','rgba(0,0,0,0)');x.globalAlpha=1}if(i===3){x.fillStyle=v?'#ff4a42':'#c22c2b';x.beginPath();x.arc(X+40.5*k,Y+50.5*k,3.5*k,0,7);x.fill()}x.shadowBlur=0});
  x.fillStyle='#eceae4';x.font='600 58px '+FONT;x.textAlign='left';x.textBaseline='alphabetic';x.fillText('Hz',e(70.6),Y+52*k);if(!ic)return;
  x.strokeStyle='#eceae4';x.lineWidth=5;x.lineJoin='round';[q=>Math.sin(q*2*Math.PI),q=>1-4*Math.abs(((q+.25)%1)-.5),q=>q<.5?1:-1,q=>q<.5?2*q:2*q-2].forEach((f,j)=>{const y=(3.6+4.25*j)*12;x.beginPath();for(let i=0;i<=48;i++)x[i?'lineTo':'moveTo'](e(85+i/8),y-15*f(Math.min(.9999,i/48)));x.stroke();x.fillStyle=j?'#4a1210':'#ff4a42';x.beginPath();x.arc(e(83),y,6.5,0,7);x.fill()})});
function geneN(par,m){const B=new Body(par),O={B,bt:[]},R3_=(x,a,b,c,d,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+c,b,a+c,b+d,r);x.arcTo(a+c,b+d,a,b+d,r);x.arcTo(a,b+d,a,b,r);x.arcTo(a,b,a+c,b,r);x.closePath()};B.push(m);
 B.add(rbox(.1500,.0800,.1300,.0025,.012),VM.caj,MX(0,.0485,0));for(const s of[-1,1]){B.add(rbox(.0110,.0940,.1440,.0040,.012),VM.neg,MX(s*.0795,.0490,0));for(const z of[-.055,.055])B.add(cyl(.0060,.0001,.0030,.0006,18),M.gom,MX(s*.0795,0,z))}
 B.add(rbox(.1460,.0600,.0030,.0008,.012),VM.fre,MX(0,FG.y,FG.z-.0015));
 {const [a,b,c,d]=FG.pan,[x,y]=fgP(a+c/2,b+d/2);B.add(rbox(mm(c/10),mm(d/10),.0014,.0005,.012,1),mat('#0e0a0b',.20,0,{cloud:.2,scr:.2,id:'vpt'}),MX(x,y,FG.z+.0003));O.pan=pantG(93,0,true);O.dis=dispMesh(B.g,.0930,.0200,dispMat(O.pan.t),mul(m,MX(x,y,FG.z+.00115)))}
 B.add(new THREE.PlaneGeometry(.1440,.0580),mat('#ffffff',.55,0,{map:canvasTex(2160,870,(x,W,H)=>{x.clearRect(0,0,W,H);x.setTransform(1.5,0,0,1.5,0,0);const n='#24211d',T=(t,X,Y,s,p=700,al='center')=>{x.font=p+' '+s+'px '+FONT;x.textAlign=al;x.textBaseline='alphabetic';x.fillText(t,X,Y)};x.strokeStyle=x.fillStyle=n;x.lineWidth=5;
   R3_(x,18,17,1022,528,26);x.stroke();R3_(x,1065,23,372,522,26);x.stroke();x.save();R3_(x,1065,23,372,522,26);x.clip();x.fillRect(1060,18,382,58);x.restore();x.fillStyle='#e9e2d2';T('SALIDA',1251,64,40,800);x.fillStyle=n;
   T('GENERADOR',84,314,70,800,'left');T('DE FUNCIONES',640,289,27,600,'left');T('SÍNTESIS DIGITAL',640,317,27,600,'left');T('0,1 Hz a 100 kHz',84,357,26,500,'left');
   for(const [a,c] of[[350,430],[808,126]]){R3_(x,a,335,c,31,15);x.fill()}x.fillStyle='#e9e2d2';['SUBIR','BAJAR','CIFRA','ONDA'].forEach((t,i)=>{const X=FG.bt[i],s=6.5;T(t,X-9,358,21,600);const u=X+(i===3?33:37),v=350.5;x.beginPath();if(i<2){const q=i?-1:1;x.moveTo(u-s,v+q*5);x.lineTo(u+s,v+q*5);x.lineTo(u,v-q*7)}else{x.moveTo(u-5,v-s);x.lineTo(u-5,v+s);x.lineTo(u+7,v)}x.fill()});x.fillStyle=n;
   x.save();x.translate(...FG.kn);x.lineWidth=4;for(let i=0;i<=10;i++){const a=(-140+i*28)*DEG,s=Math.sin(a),c=-Math.cos(a);x.beginPath();x.moveTo(108*s,108*c);x.lineTo(132*s,132*c);x.stroke()}x.restore();T('MÍN',1138,318,27,600);T('MÁX',1384,318,27,600);T('15 V p/p',1168,372,25,600);T('1 A MÁX',1349,372,25,600)}),transparent:true,depthWrite:false,nocast:true,id:'vft',order:3}),MX(0,FG.y,FG.z+.00012));
 // bornes de seguridad, hundidos en su collar: azul y negro
 O.bor=FG.bo.map((p,i)=>{const [x,y]=fgP(...p),q=MX(x,y,FG.z);B.add(lathe([[.0065,0],[.0065,.0042],[.0060,.0048],[.0052,.0048],[.0048,.0042],[.0048,.0006],[.0032,.0006],[.0032,.0038],[.0029,.0042],[.0025,.0042],[.0025,.0002],[0,.0002]],.0003,40,{cell:.004}),i?VM.tek:VM.azu,mul(q,AZ)).add(ring(.00205,.0025,.0002,.0036,.0001,20),VM.lat,mul(q,AZ));return mul(m,q,MX(0,0,FG.cl))});
 // por detrás: placa de datos, rejilla y tornillos
 B.push(MX(0,0,-.0650,0,Math.PI));placaC(B,.0520,.0310,['Generador de funciones','230 V ~  50/60 Hz','T 0,5 A   30 VA'],'gen',MX(-.0330,.0480,.0003));for(const x of[-.0680,.0680])for(const y of[.0160,.0810])tornC(B,mul(MX(x,y,0),AZ),.0023,'cruz',M.nik,x*40+y*90);for(let i=0;i<5;i++)B.add(rbox(.0480,.0022,.0010,.0004,.03),M.blk2,MX(.0330,.0580+i*.0050,.0000));B.pop();
 B.pop();B.done();
 FG.bt.forEach((X,i)=>{const [x,y]=fgP(X,FG.by),b=new Body(par);b.add(rbox(.0126,.0118,.0054,.0009,.006),i<3?VM.tec:VM.tek,mul(m,MX(x,y,FG.z+.0022)));b.done();O.bt.push(b)});
 // mando negro: faldón acanalado y, encima, la barra con su raya blanca
 {const g=O.kn=new THREE.Group(),[x,y]=fgP(...FG.kn);g.applyMatrix4(mul(m,MX(x,y,FG.z)));par.add(g);const b=O.KB=new Body(g);b.add(lathe([[0,.0004],[.0092,.0004],[.0095,.0010],[.0093,.0060],[.0086,.0068],[0,.0068]],.0007,72,{mod:KN(20,.06),r0:.0086,cell:.005}),VM.tek,AZ).add(lathe([[0,.0066],[.0076,.0066],[.0072,.0118],[.0064,.0126],[0,.0126]],.0008,44,{cell:.005}),VM.tek,AZ).add(rbox(.0062,.0176,.0076,.0016,.006,3),VM.tek,MX(0,.0006,.0122)).add(rbox(.0011,.0052,.0006,.0002,.01,1),M.wht,MX(0,.0066,.0159)).add(rbox(.0011,.0006,.0052,.0002,.01,1),M.wht,MX(0,.0092,.0130));b.done()}
 return O}
/* ================= la polea de precisión ================= */
// Dos chapas negras unidas por el lado izquierdo y, entre ellas, la rueda, de 50 mm. Origen: el eje de la rueda, que es z. La cuerda llega según x, por arriba, y baja en x = PO5N.r. b: a qué altura queda su canto de abajo; g: cuánto se separan del centro las caras de fuera
const PLN={r:.0213+COR.R,b:-55.7,g:7.8};
function poleaN(par){const B=new Body(par),P=redon([[-36.7,PLN.b,1.5],[-13.7,PLN.b,2.5],[25.3,-17.3,2.5],[25.5,11.2,2.5],[10.6,26.5,2.5],[-19.4,26.5,2.5],[-36.7,5.5,1.5]]),ag=[91,180,-2,-97],G=placaR(P,.0026,.0005,ag.map(a=>hoyo(12*Math.cos(a*DEG),12*Math.sin(a*DEG),5.0)),1,.013);
 for(const s of[-1,1])B.add(G,VM.pla,Mm(0,0,s>0?5.2:-7.8));B.add(rbox(.0036,.0590,.0108,.0005,.012,1),VM.pla,Mm(-34.8,-25.4,0));
 // clavija de 4 mm y tornillo del canto; separador de la esquina; los dos tornillos del eje, de latón
 {const m=mul(Mm(-36.6,-1.5,0),MX(0,0,0,0,0,Math.PI/2));B.add(cyl(.0036,0,.0028,.0004,6),VM.lat,m).add(lathe([[0,.0026],[.0026,.0026],[.0026,.0040],[.0019,.0048],[.0019,.0062],[.0023,.0110],[.0021,.0165],[.0014,.0196],[0,.0200]],.0004,26),VM.lat,m);for(const s of[-1,1])B.add(rbox(.0004,.0110,.0042,.0001,.01,1),VM.osc,mul(m,MX(s*.0004,.0118,0,0,s*.5)));tornM(B,mul(Mm(-36.9,-46.5,0),MX(0,0,0,0,0,Math.PI/2)),.0038,'cruz',M.nik,.5)}
 B.add(cyl(.0024,-.0053,.0053,.0002,20),M.nik,mul(Mm(15.9,-20,0),AZ));for(const s of[-1,1]){const f=s>0?0:Math.PI;B.add(ring(.0013,.0027,.0077,.0084,.0003,28),M.nik,mul(Mm(15.9,-20,0,0,f),AZ)).add(cyl(.0014,.0072,.0079,.0001,6),VM.osc,mul(Mm(15.9,-20,0,0,f),AZ));tornM(B,mul(Mm(0,0,0,0,f),AZ,Mm(0,7.7,0)),.0028,'ran',VM.lat,.7*s)}B.add(cyl(.0014,-.0079,.0079,.0002,16),M.ste,AZ);
 rotulo(B,.0400,.0170,14,(x,w,h)=>{x.fillStyle='#dedcd7';x.textAlign='left';x.textBaseline='alphabetic';x.font='700 2.7px '+FONT;x.fillText('POLEA DE PRECISIÓN',.5,4);x.font='500 2.2px '+FONT;x.fillText('Carga máxima del eje: 0,2 N',.5,8.2)},'pln',Mm(-22,-28,-7.90,0,Math.PI,Math.PI/2));
 // la rueda: garganta en V, disco con cuatro agujeros y cubo
 const r=PLN.r-COR.R;B.add(lathe([[.0188,-.0021],[.0250,-.0021],[.0250,-.0016],[r+.0003,-.0005],[r,-.0002],[r,.0002],[r+.0003,.0005],[.0250,.0016],[.0250,.0021],[.0188,.0021]],.0002,96,{cl:true,cell:.004}),VM.rue,AZ).add(placaR(circ(19.4,72),.0016,.0003,[0,1,2,3].map(i=>hoyo(12*Math.cos((i*90+52)*DEG),12*Math.sin((i*90+52)*DEG),5.2)),1,.010).translate(0,0,-.0008),VM.rue).add(cyl(.0040,-.0030,.0030,.0005,28),VM.rue,AZ);B.done();return B}
/* ================= el portaplacas ================= */
// Canal de aluminio en U, abierto hacia arriba, con su varilla de 10 mm por debajo; un tornillo de latón con moleta aprieta una placa de plástico contra lo que sujeta. Origen: el eje de la varilla, en la cara de abajo del canal; la moleta mira a +z. d: grueso de lo que sujeta, que se apoya en la pared de atrás; y1: hasta dónde baja la varilla (mm)
const PTN={w:21,h:25,g:31,t:3};
function portaN(B,m,d,y1){const {w,h,g,t}=PTN,q=g/2;B.push(m);B.add(placaR(redon([[-q,0],[q,0],[q,h],[q-t,h],[q-t,t],[-q+t,t],[-q+t,h],[-q,h]],.35,2),mm(w),.0005,[],1,.009).applyMatrix4(MX(mm(w/2),0,0,0,-Math.PI/2)),VM.cad).add(lathe([[0,mm(y1)],[.0044,mm(y1)],[.0050,mm(y1+.8)],[.0050,.0004],[0,.0004]],.0002,32,{cell:.007}),MP.cro);
 const z=-q+t+d,y=13;B.add(rbox(.0190,.0200,.0030,.0005,.010,1),VM.gri,Mm(0,y+1,z+1.55)).add(cyl(.0050,0,.0042,.0005,28),VM.gri,mul(Mm(0,y,z+3),AZ)).add(rosca(.0026,.0031,0,mm(q+6-z-7),.0010,{n:20,q:5}),VM.lat,mul(Mm(0,y,z+7),AZ)).add(cyl(.0044,0,.0016,.0004,28),VM.lat,mul(Mm(0,y,q+4.6),AZ));
 B.add(lathe([[0,.0060],[.0064,.0060],[.0067,.0066],[.0067,.0098],[0,.0098]],.0004,40),VM.gri,mul(Mm(0,y,q),AZ)).add(lathe([[0,.0096],[.0098,.0096],[.0105,.0104],[.0105,.0162],[.0098,.0170],[0,.0170]],.0006,120,{mod:KN(36,.045),r0:.0096,cell:.005}),VM.gri,mul(Mm(0,y,q),AZ));B.pop();return B}
/* ================= la mordaza de mesa ================= */
// De fundición, en C, para el extremo derecho del tablero. El lomo queda por fuera del canto: arriba tiene una ranura abierta en la que entra la varilla, y por fuera, la palomilla que la aprieta. Por debajo, el husillo con su plato y su asa. MN: u, hacia dentro de la mesa desde el canto; v, altura; w, a lo ancho. x: el canto de la mesa; z: el centro; th: grosor del tablero (mm)
const MN={rod:-29,out:-41,hus:21,pal:-9,w:14,b:1.5},MRN=[-23.6,1,5.4]; // MRN, la ranura: hasta dónde entra, a qué altura acaba y la mitad de su ancho
const G_MRN=(()=>{const T=triN(),[ur,vr,wr]=MRN,C=trozosN(redon([[0,0,3],[46,0,1.8],[46,13,2.6],[ur,14.2,0],[MN.out,14.5,2.6],[MN.out,vr,0],[MN.out,-30,5],[-16,-88,7],[-8,-94,5],[38,-87,2.6],[38,-73,1.8],[0,-72,5]],2,4),9),en=p=>p[0]<=ur+1e-6&&p[1]>=vr-1e-6,N=[],b=MN.b;
 for(let i=0;i<=3;i++){const a=i/3*Math.PI/2;N.push([-MN.w+b*(1-Math.cos(a)),b*(1-Math.sin(a))])}N.push([-wr,0],[wr,0]);for(let i=3;i>=0;i--){const a=i/3*Math.PI/2;N.push([MN.w-b*(1-Math.cos(a)),b*(1-Math.sin(a))])}
 const L=N.map(([w,e])=>contN(C,e).map(p=>[p[0],p[1],w]));for(let i=1;i<L.length;i++){if(N[i][0]===wr&&N[i-1][0]===-wr)C.forEach((p,k)=>{const j=(k+1)%C.length;if(en(p)&&en(C[j]))return;const A=L[i-1],B=L[i];T.t(A[k],A[j],B[k]).t(A[j],B[j],B[k])});else T.banda(L[i-1],L[i])}
 caraN(T,contN(C,b),[],MN.w,1,9);caraN(T,contN(C,b),[],-MN.w,-1,9);
 // la ranura: dos paredes, el suelo y el fondo
 const i0=C.findIndex((p,k)=>en(p)&&!en(C[(k+C.length-1)%C.length])),Q=[];for(let k=i0;en(C[k%C.length]);k++)Q.push(C[k%C.length]);const S=[0,1,2,3].map(k=>[MN.out+(ur-MN.out)*k/3,vr]),W=[...Q,...S.slice(1)];W.push([ur,(vr+Q[0][1])/2]);caraN(T,W,[],wr,-1,5);caraN(T,W,[],-wr,1,5);
 for(let k=0;k<3;k++)T.t([...S[k],wr],[...S[k+1],wr],[...S[k+1],-wr]).t([...S[k],wr],[...S[k+1],-wr],[...S[k],-wr]);const h=Q[0][1];T.t([ur,vr,-wr],[ur,vr,wr],[ur,h,wr]).t([ur,vr,-wr],[ur,h,wr],[ur,h,-wr]);return T.geo(40)})();
function mordN(B,x,z,th){B.push(MX(x,0,z,0,Math.PI));B.add(G_MRN,VM.mor);const u=MN.hus,y=-th-.1;
 // husillo, plato y asa de varilla doblada
 {const G=rosca(.0033,.0040,-.1040,mm(y-9),.0015,{n:18,q:4}),I=G.index.array,O=new Uint32Array(0);G.userData.lo=[I,I,O,O];B.add(G,M.nik,Mm(u,0,0))}B.add(cyl(.0033,-.1055,mm(y-6),.0004,18,{cell:.02}),M.nik,Mm(u,0,0)).add(lathe([[0,mm(y-10)],[.0062,mm(y-10)],[.0072,mm(y-8)],[.0110,mm(y-4.4)],[.0172,mm(y-3.6)],[.0176,mm(y-3)],[.0176,mm(y)],[0,mm(y)]],.0006,48,{cell:.006}),VM.gri,Mm(u,0,0));
 {const p=[[0,0],[7.6,-6.2],[12.6,-11.6],[13.8,-16.6],[10.4,-20.2],[5.2,-19.8],[0,-18.4],[-5.2,-19.8],[-10.4,-20.2],[-13.8,-16.6],[-12.6,-11.6],[-7.6,-6.2]].map(([a,b])=>V3(mm(a),mm(b),0)),c=new THREE.CatmullRomCurve3(p,true,'centripetal');B.add(new THREE.TubeGeometry(c,96,.0024,12,true),M.nik,mul(Mm(u,-105.4,0),MX(0,0,0,0,.35))).add(new THREE.SphereGeometry(.0034,18,14),M.nik,Mm(u,-105.6,0))}
 // palomilla: el cubo y una pala ancha y plana
 {const m=mul(Mm(MN.out,MN.pal,0),MX(0,0,0,0,0,Math.PI/2));B.add(lathe([[0,0],[.0096,0],[.0100,.0005],[.0100,.0030],[.0096,.0034],[.0096,.0042],[.0100,.0046],[.0100,.0080],[.0094,.0086],[0,.0086]],.0004,44),VM.gri,m).add(rbox(.0048,.0190,.0600,.0014,.012,2),VM.gri,mul(m,MX(0,.0163,0,0,-.13)))}
 B.pop();return B}
