/* ================= caja azul pequeña, con el asa levantada ================= */
// La del generador de funciones y la del amplificador de medida de las fotos: 194 × 140 × 130 mm. Marco algo mayor que el cuerpo, frente marfil, costados crema con estrías, ranuras en la mitad de atrás de la tapa y un asa en U, ancha y plana, que gira en dos botones a media altura
// Origen: borde de abajo del frente, en el centro; z = 0, la cara del panel. Usa emo_apa.js
const CPQ={W:.1940,H:.1400,D:.1300,m:.0085,ix:.0070,ib:.0075,it:.0065,zm:.0200,h0:.0030,ya:.0640,za:-.0530,w:.1800,h:.1260};
const pqX=(x,y,z=0)=>MX(x/1000-CPQ.w/2,CPQ.ib+y/1000,z); // de milímetros del panel, desde su esquina de abajo a la izquierda, al marco de la caja
const G_PQ=(()=>{let r=null;return ()=>{if(r)return r;const {H,D}=CPQ,y0=.0500,y1=.1190,z0=.0690,z1=D+.0010,s=new THREE.Shape(),n=8,p=(y1-y0)/n;s.moveTo(z0,y0);s.lineTo(z1,y0);s.lineTo(z1,y1);s.lineTo(z0+.0120,y1);s.lineTo(z0,y1-.0090);s.closePath();
 // brazo del asa, visto de lado: redondo por abajo
 const a=new THREE.Shape(),w=.0112,L=H-CPQ.ya+.0135;a.moveTo(-w,0);a.absarc(0,0,w,Math.PI,2*Math.PI,false);a.lineTo(w,L-.0022);a.quadraticCurveTo(w,L,w-.0022,L);a.lineTo(-w+.0022,L);a.quadraticCurveTo(-w,L,-w,L-.0022);a.closePath();
 return r={c:plancha(s,.0052,.0006,.026,1),l:rbox(z1-z0-.0030,p-.0026,.0024,.0010,.030,1),n,p,y0,z0,z1,a:plancha(a,.0074,.0011,.020,2),w,L}}})();
function cajaPQ(B,o={}){const c=ME.azm,{W,H,D,m,ix,ib,it,zm}=CPQ,zf=.0026,bw=W-2*m,yt=H-.0022,G=G_PQ(),bn=yt-.0240;
 // marco y panel
 B.add(marcoG(W,H,-W/2+ix,ib,W/2-ix,H-it,.0040,.0014,zm+zf,.0012),c,MX(0,0,-zm)).add(panG(CPQ.w,CPQ.h),o.pan||MP.pan,MX(0,ib+CPQ.h/2,0));
 // junta entre las dos mitades de la caja
 for(const s of[-1,1])B.add(rbox(.0004,.0008,zm+.0008,.0001,.02,1),M.blk2,MX(s*(W/2-.0001),H*.462,-zm/2+.0008)).add(rbox(ix-.0010,.0008,.0004,.0001,.02,1),M.blk2,MX(s*(W/2-ix/2),H*.462,zf-.0001)).add(rbox(.0004,.0008,D-zm-.0040,.0001,.02,1),M.blk2,MX(s*(bw/2-.0001),H*.462,-(D+zm)/2));
 // cuerpo macizo hasta donde empiezan las ranuras; encima, hueco y oscuro
 B.add(rbox(bw,bn+.0004,D-zm+.0010,.0026,.016,2),c,MX(0,bn/2+.0004,-(D+zm-.0010)/2)).add(rbox(bw-.0060,.0010,D-zm-.0050,.0003,.03,1),M.blk2,MX(0,bn+.0008,-(D+zm)/2)).add(rbox(bw-.0050,yt-bn-.0030,.0010,.0002,.03,1),M.blk2,MX(0,(yt+bn)/2,-zm-.0010));
 B.push(MX(0,yt,0));tapaR(B,c,bw/2,zm-.0010,D,null,.0420,.0200,yt-bn+.0010,null,[-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]);
 // rebajes para los pies de otra caja que se apile encima
 for(const x of[-1,1])for(const z of[.0360,D-.0120])for(const q of[-1,1])B.add(rbox(.0170,.0005,.0007,.0002,.02,1),c,MX(x*(bw/2-.0112),.0001,-z+q*.0055));B.pop();
 // costados crema, detrás del asa
 for(const q of[-1,1]){const u=mul(MX(q*(bw/2-.0004),0,0),new THREE.Matrix4().makeBasis(V3(0,0,-1),V3(0,1,0),V3(q,0,0)));B.add(G.c,ME.ala,u);for(let i=0;i<G.n;i++)B.add(G.l,ME.ala,mul(u,MX((G.z0+G.z1)/2+.0010,G.y0+(i+.5)*G.p,.0056)))}
 // asa: dos brazos, la barra y los botones en los que gira. a: lo que está girada hacia atrás (0, derecha)
 {const A=mul(MX(0,CPQ.ya,CPQ.za),MX(0,0,0,-(o.a||0))),b=.0050;B.push(A);for(const q of[-1,1]){B.add(G.a,c,mul(MX(q*(bw/2+.0010),0,0),new THREE.Matrix4().makeBasis(V3(0,0,-q),V3(0,1,0),V3(q,0,0)))).add(lathe([[0,-.0020],[.0150,-.0020],[.0150,.0092],[.0138,.0104],[.0060,.0108],[0,.0108]],.0008,44),c,MX(q*(bw/2+.0006),0,0,0,0,-q*Math.PI/2))}
  B.add(rbox(bw+.0060,b,2*G.w-.0004,.0012,.014,2),c,MX(0,G.L-b/2,0));
  // por dentro, la barra lleva dos nervios con tabiques
  for(const z of[-1,1])B.add(rbox(bw-.0010,.0030,.0014,.0004,.02,1),c,MX(0,G.L-b-.0014,z*.0088));for(let i=0;i<=24;i++)B.add(rbox(.0012,.0028,.0166,.0003,.02,1),c,MX(-.0840+i*.0070,G.L-b-.0013,0));B.pop()}
 // pies
 for(const x of[-1,1])for(const z of[.0140,D-.0160])B.add(cyl(.0070,-CPQ.h0+.0001,.0010,.0008,22),M.gom,MX(x*(bw/2-.0120),0,-z));
 return B}
// espalda: chapa crema con la toma de red, el interruptor y la placa. L: renglones de la placa
const CPY=.0600;function espaldaPQ(O,B,F,L,id){const {W,H,D,m}=CPQ,bw=W-2*m,xr=-.0480;B.push(MX(0,0,-D,0,Math.PI));B.add(rbox(bw-.0120,.0660,.0024,.0008,.014,2),ME.ala,MX(0,.0665,.0004));
 B.add(rbox(.0300,.0330,.0030,.0020,.012,2),M.pla,MX(-xr,CPY+.0040,.0016)).add(rbox(.0220,.0142,.0026,.0008,.012,2),M.pla,MX(-xr,CPY+.0300,.0016));const viv=(o,f)=>B.viva?B.viva(o,f):f();viv({n:'red',t:'bas',m:MX(-xr,CPY+.0300,.0018),w:.0190,h:.0112,z:.0040,eje:'y',a:[-.10,.10],x0:1,f:x=>B.enc&&B.enc(x)},()=>{B.add(rbox(.0190,.0112,.0050,.0010,.012,2),MP.cas,MX(-xr,CPY+.0300,.0018,0,.10));
 rotulo(B,.0170,.0080,12,(x,a,h)=>{x.fillStyle=x.strokeStyle='#e8e9e6';x.lineWidth=.55;x.beginPath();x.arc(4,h/2,1.6,0,7);x.stroke();x.fillRect(12.6,h/2-1.7,.7,3.4)},'iop',mul(MX(-xr,CPY+.0300,.0018,0,.10),MX(0,0,.00262)))});
 placaC(B,.0640,.0350,L,'esp'+id,MX(-xr-.0580,.0680,.00172));B.pop();
 const q=mul(MX(xr,CPY,-D-.0022),MX(0,0,0,0,Math.PI));cableRed(B,q);O.red=()=>O.sal(enM(F,{p:hacia(q,0,0,.0400),d:rumbo(q,0,0,1),m:q,c:'n'}))}
// lo impreso en el panel: X(v), Y(v), de milímetros del panel a los del dibujo; TQ, el turquesa con el que se unen los mandos
const TQ='#bfe2dd',frentePQ=(B,f,id,k=COARSE?7:10)=>rotulo(B,CPQ.w-.0010,CPQ.h-.0010,k,(x,a,b)=>{x.fillStyle=x.strokeStyle='#23262b';x.textBaseline='alphabetic';f(x,v=>v-.5,v=>b-(v-.5))},id,MX(0,CPQ.ib+CPQ.h/2,.00012));
// potencia de diez
const tx10=(x,e,X,Y,h=4.3,w=600)=>{x.textAlign='left';x.font=w+' '+h+'px '+FONT;const a=x.measureText('10').width;x.font=w+' '+h*.62+'px '+FONT;const s=String(e).replace('-','−'),b=x.measureText(s).width,u=X-(a+b+.2)/2;x.fillText(s,u+a+.2,Y-h*.42);x.font=w+' '+h+'px '+FONT;x.fillText('10',u,Y)};
