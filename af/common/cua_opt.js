/* ================= óptica del laboratorio: base de tonel, tubo con abrazadera y discos de 120 mm (prácticas de Cuántica) ================= */
// Medidos en las fotos. Usa cua_aparatos.js y cua_banco.js. En los discos, el eje óptico va según x y el vástago baja por −y
CU.ton=mat('#5f6c78',.44,.04,{grain:.000060,gs:.050,cloud:.28,scr:.25,wear:.50,wcol:'#a4afb6',id:'ton'}); // esmalte gris azulado
CU.dis=mat('#10141b',.46,.02,{grain:.000014,gs:.018,cloud:.25,scr:.32,wear:.35,wcol:'#5c5d61',id:'dis'}); // baquelita negra de los discos
CU.tub=mat('#8f9496',.36,.86,{brush:1,cloud:.22,scr:.35,id:'tub'});                                              // acero satinado del tubo
CU.mar=mat('#5e5c53',.50,0,{grain:.000020,gs:.020,cloud:.22,scr:.2,id:'mari'});                             // plástico gris de los tornillos de palomilla
const cuCir=(r,n=72,x=0,y=0)=>Array.from({length:n},(_,i)=>{const t=i/n*2*Math.PI;return [x+r*Math.cos(t),y+r*Math.sin(t)]});
// base de tonel, de 64 mm: el eje de la varilla pasa por el origen de m, al fondo de la ranura; w: hacia dónde sale el tornillo de palomilla (radianes, en planta)
const TOH=.0560,G_TON=(()=>{const L=[];for(const s of[-1,1]){const o=[],a0=Math.asin(13/32);for(let i=0;i<=22;i++){const t=a0+(Math.PI-2*a0)*i/22;o.push([32*Math.cos(t),s*32*Math.sin(t)])}L.push(cuExt(s>0?o:o.reverse(),.0064,.0009,1,[],.012,30).rotateX(-Math.PI/2).rotateY(Math.PI/2).translate(0,.0002,0))}return L})();
function tonelIN(B,m,w=Math.PI){B.push(mul(m,MX(0,0,.0080)));for(const g of G_TON)B.add(g,CU.ton);
 B.add(lathe([[0,.0064],[.0320,.0064],[.0320,.0424],[.0303,.0452],[.0268,.0460],[.0246,.0462],[0,.0462]],.0011,64,{cell:.010}),CU.ton);
 B.add(cuExt(cuCir(24.6,56),.0100,.0022,2,[cuRR(-6.8,-14.6,6.8,15.6,.8,2).reverse()],.012,34),CU.ton,MX(0,.0460,0,-Math.PI/2)).add(rbox(.0150,.0006,.0310,.0002,.02),M.blk2,MX(0,.0466,-.0005));
 // tornillo: vástago de rosca y palomilla de plástico
 B.push(mul(MX(0,.0270,0,0,-w),MX(0,0,0,0,0,-Math.PI/2),MX(0,0,0,0,.45)));B.add(lathe([[0,.0290],[.0064,.0290],[.0064,.0326],[0,.0326]],.0006,26),CU.ton).add(cyl(.0036,.0300,.0450,.0002,16),M.nik).add(lathe([[0,.0420],[.0044,.0420],[.0058,.0500],[.0058,.0530],[0,.0530]],.0008,24),CU.mar).add(rbox(.0050,.0150,.0270,.0012,.012),CU.mar,MX(0,.0590,0));B.pop();B.pop();return B}
// tubo de 13 mm con su abrazadera arriba, entre las alturas y0 e y1; k: hacia dónde mira el pomo
function tuboIN(B,m,y0,y1,k=Math.PI){B.push(m);B.add(cyl(.0065,y0,y1-.0120,.0003,30),CU.tub).add(lathe([[0,y1-.0190],[.0078,y1-.0190],[.0106,y1-.0164],[.0106,y1],[.0054,y1],[.0054,y1-.0060],[0,y1-.0060]],.0008,40,{cell:.012}),CU.tub);
 B.push(mul(MX(0,y1-.0085,0,0,-k),MX(0,0,0,0,0,-Math.PI/2)));B.add(cyl(.0030,.0095,.0150,.0002,16),M.nik).add(lathe([[0,.0136],[.0050,.0136],[.0076,.0156],[.0076,.0226],[.0064,.0240],[0,.0240]],.0012,36),CU.gtr);B.pop();B.pop();return B}
// vástago de 10 mm, del canto del disco (radio 60 mm) a 180 mm del eje, con su casquillo negro
const vasIN=(B,mt=CU.ace)=>B.add(lathe([[0,-.0700],[.0062,-.0700],[.0062,-.0580],[0,-.0580]],.0008,28),CU.dis).add(cyl(.0050,-.1800,-.0700,.0004,24),mt);
// disco portalentes: casquillo de 44 mm por el lado de −x, en el que se enchufan las lentes; el plano medio del disco pasa por el origen
const lenIN=B=>{B.push(MX(0,0,0,0,0,-Math.PI/2));B.add(lathe([[.0220,-.0110],[.0262,-.0110],[.0270,-.0046],[.0535,-.0046],[.0548,-.0058],[.0600,-.0058],[.0600,.0046],[.0370,.0046],[.0360,.0036],[.0220,.0036]],.0007,84,{cl:true,cell:.010}),CU.dis);B.pop();return vasIN(B)};
// PDV: a qué distancia de la placa queda el vástago. Disco portadiafragmas, con una ventana cuadrada de 44 mm. La placa, de 50 × 50 mm, apoya por el lado de −x en una repisa y la sujeta por arriba una mordaza que se levanta con su lengüeta. El plano de la placa pasa por el origen
const PDX=.0014,PDV=PDX+.0045,porIN=B=>{B.add(cuExt(cuCir(60,84),.0090,.0010,1,[cuRR(-22,-22,22,22,2,3).reverse()],.012,34),CU.dis,ejeX(PDX,0));
 B.push(MX(0,0,0,0,0,-Math.PI/2));B.add(ring(.0545,.0600,PDX+.0086,PDX+.0102,.0006,84,{cell:.02}),CU.dis).add(ring(.0390,.0404,PDX+.0088,PDX+.0096,.0003,72,{cell:.02}),CU.dis);B.pop();
 // repisa, con un labio que no deja que la placa se venga hacia delante
 B.add(cuExt(cuRR(-39,-30.4,39,-25.2,1,2),.0062,.0006,1,[],.014),CU.dis,ejeX(PDX+.0004-.0062,0)).add(cuExt(cuRR(-39,-26,39,-23.6,.8,2),.0014,.0004,1,[],.014),CU.dis,ejeX(PDX-.0058,0));
 // mordaza y lengüeta
 {const a=[];for(let i=0;i<=8;i++){const t=(75.5+29*i/8)*DEG;a.push([69.5*Math.cos(t),69.5*Math.sin(t)])}for(let i=0;i<=8;i++){const t=(104.5-29*i/8)*DEG;a.push([60.3*Math.cos(t),60.3*Math.sin(t)])}B.add(cuExt(a,.0132,.0010,1,[],.012,34),CU.dis,ejeX(PDX-.0034,0)).add(cuExt([[-4.6,68],[4.6,68],[4.1,87],[3.2,88],[-3.2,88],[-4.1,87]],.0056,.0010,1,[],.014),CU.dis,ejeX(PDX-.0004,0));
  B.add(cuExt(cuRR(-13,25.3,13,64,1.2,2),.0033,.0006,1,[],.014),CU.dis,ejeX(PDX-.0031,0)).add(cuExt(cuRR(-17,23.4,17,30,1,2),.0014,.0004,1,[],.014),CU.dis,ejeX(PDX-.0046,0))}
 B.push(MX(PDV,0,0));vasIN(B);B.pop();return B};
// lente en su montura de 44 mm, que se enchufa en el disco portalentes: el eje va según y, el casquillo queda abajo (y < 0) y el reborde apoya en y = 0. t: su focal, escrita en el costado
const G_LEN=lathe([[.0195,-.0090],[.0217,-.0090],[.0217,0],[.0268,0],[.0268,.0022],[.0250,.0026],[.0250,.0170],[.0232,.0184],[.0212,.0184],[.0204,.0060],[.0195,.0050]],.0005,72,{cl:true,cell:.008}),G_LEK=lathe([[.0240,.0030],[.0261,.0030],[.0261,.0062],[.0240,.0062]],.0004,144,{cl:true,mod:KN(72,.022),r0:.0250}),
 G_LEV=(()=>{const p=[],r=.0050,h=.0017;for(let i=0;i<=6;i++)p.push([r*i/6,-h*(1-(i/6)**2)-.0004]);for(let i=6;i>=0;i--)p.push([r*i/6,h*(1-(i/6)**2)+.0004]);return lathe(p,.0001,32,{cell:.004})})();
const monIN=(B,t,id,ang=1.6)=>{B.add(G_LEN,CU.dis).add(G_LEK,CU.dis).add(lathe([[.0052,.0040],[.0196,.0040],[.0206,.0062],[.0066,.0062]],.0005,56,{cl:true}),CU.neg);
 const a=.9,q=canvasTex(560,200,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#eceeec';x.font='700 128px '+FONT;x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2,h/2+6)}),g=new THREE.CylinderGeometry(.02512,.02512,.0080,16,1,true,ang-a/2,a);return B.add(g,mat('#ffffff',.5,0,{map:q,transparent:true,depthWrite:false,nocast:true,id:'rtmo'+id,order:3}),MX(0,.0116,0))};
