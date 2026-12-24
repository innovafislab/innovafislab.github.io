/* ================= polea del laboratorio, con su pinza ================= */
// La de las fotos de la cuerda tensa (21 abr 2023), medida sobre ellas: dos chapas negras con cuatro taladros, cerradas por un lomo con una clavija de 4 mm, y entre ellas la rueda. Usa mec_piezas.js.
// Origen: el eje de la rueda, que es z. El hilo llega según x por arriba, a PF1.r, y baja en x = PF1.r. La varilla que la sostiene es vertical, en x = −PF1.v; por abajo acaba en y = PF1.y
const PF1={r:.0255,v:.0280,y:-.0660};
function poleaF(par){const g=new THREE.Group(),w=new THREE.Group();par.add(g);g.add(w);const B=new Body(g),W=new Body(w),P=redon([[-44,8.5,2],[-44,-66,2],[-10,-66,3],[32.2,-22.5,3],[32.2,13,3],[12.5,32.2,3],[-22,32.2,3]],2,3),G=placaR(P,.0026,.0005,[hoyo(0,14.2,6.2),hoyo(-14.2,0,6.2),hoyo(14.2,0,6.2),hoyo(-1.2,-14.2,6.2),hoyo(19.8,-23.6,2)],1,.020);
 for(const s of[-1,1])B.add(G,MQ.nav,Mm(0,0,s>0?5.2:-7.8));
 // el casquillo de abajo, que separa las chapas, y el lomo, con sus estrías, su tornillo y la clavija
 B.add(cyl(.0034,-.0053,.0053,.0002,20),M.pla,mul(Mm(19.8,-23.6,0),AZ));for(const s of[-1,1])B.add(ring(.0015,.0033,.0076,.0086,.0003,26),M.nik,mul(Mm(19.8,-23.6,0,0,s>0?0:Math.PI),AZ)).add(cyl(.0016,.0070,.0079,.0001,16),M.blk2,mul(Mm(19.8,-23.6,0,0,s>0?0:Math.PI),AZ));
 B.add(rbox(.0030,.0744,.0166,.0008,.012,2),MQ.nav,Mm(-45.3,-28.8,0));for(const z of[-6.4,-4.6,4.6,6.4])B.add(rbox(.0002,.0730,.0007,.00005,.03,1),M.blk2,Mm(-46.85,-28.8,z));
 const L=y=>mul(Mm(-46.8,y,0),MX(0,0,0,0,0,Math.PI/2));tornM(B,mul(L(-54),Mm(0,-.4,0)),.0036,'cruz',M.nik,.6);B.add(cyl(.0031,-.0006,.0040,.0004,20),M.nik,L(-.5)).add(lathe([[0,.0030],[.0019,.0030],[.0021,.0080],[.0021,.0170],[.0013,.0205],[0,.0212]],.0002,18),M.nik,L(-.5));
 // el eje, con un tornillo a cada lado
 B.add(cyl(.0016,-.0080,.0080,.0003,16),M.ste,AZ);for(const s of[-1,1])tornM(B,mul(Mm(0,0,0,0,s>0?0:Math.PI),AZ,Mm(0,7.7,0)),.0032,'ran',M.bra,.7);B.done();
 // la rueda: disco con seis taladros y llanta con garganta
 const q=mat('#26282b',.36,.04,{grain:.00001,gs:.02,cloud:.25,scr:.35,id:'ruf'}),H=[0,1,2,3,4,5].map(i=>hoyo(14.4*Math.cos(i*Math.PI/3+.2),14.4*Math.sin(i*Math.PI/3+.2),5.2));W.add(placaR(circ(24.4,72),.0022,.0004,H,2,.014).translate(0,0,-.0011),q).add(lathe([[.0234,-.0024],[.0270,-.0024],[.0270,-.0016],[PF1.r,-.0004],[PF1.r,.0004],[.0270,.0016],[.0270,.0024],[.0234,.0024]],.0003,90,{cl:true}),q,AZ).add(cyl(.0052,-.0034,.0034,.0006,28),M.nik,AZ);W.done();
 return {g,w,B,W}}
// La pinza que coge la polea por abajo: una U de chapa sobre una varilla corta, una quijada de plástico y el tornillo con su mando gris. y: la cara de abajo de la polea; y0: dónde empieza la varilla; en x = 0, la varilla
function pinzaF(B,y,y0){B.add(lathe([[0,y0],[.0060,y0],[.0060,y-.0018],[0,y-.0018]],.0006,30),M.nik);const X=PF1.v-.0245;
 B.add(rbox(.0350,.0020,.0276,.0004,.012,2),MQ.aca,MX(X,y-.0011,.0036)).add(rbox(.0350,.0280,.0020,.0004,.012,2),MQ.aca,MX(X,y+.0119,.0164)).add(rbox(.0350,.0280,.0020,.0004,.012,2),MQ.aca,MX(X,y+.0119,-.0092)).add(rbox(.0300,.0230,.0056,.0012,.012,2),MQ.gri,MX(X-.0030,y+.0122,.0112));
 const q=mul(MX(PF1.v-.0110,y+.0100,.0174),AZ);B.add(cyl(.0025,-.0040,.0050,.0003,18,{cell:.001}),M.nik,q).add(lathe([[0,.0030],[.0122,.0030],[.0125,.0042],[.0125,.0112],[.0114,.0122],[0,.0122]],.0008,96,{mod:KN(46,.045),r0:.0118}),MQ.gri,q);return B}
