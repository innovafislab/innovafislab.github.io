/* ================= medidor de par: la escala, en su pie, y el freno Prony ================= */
// Medidas y acabados, de las fotos del laboratorio (15/11/2018, 2/12/2021 y 21/11/2023). La escala y su pie van en GSO, y el freno en GFR: son las dos piezas que la mano pone en la parte 2 (mano.js)
/* ----- la escala: arco de chapa blanca alrededor del volante, con el canto crema. El freno se inclina hasta que el par de su pesa iguala al del rozamiento: M = 25·10⁻³ sen φ. Origen del grupo: el eje del volante, en la cara de delante de la escala ----- */
const GSO=new THREE.Group();GM.add(GSO);const GES=new THREE.Group();GSO.add(GES);const BES=new Body(GES),PES=new Body(GSO),ZES=ZB-.0060;GES.position.set(AX,AY,ZC+ZES);
const ESM=mat('#eeeeea',.44,0,{cloud:.07,scr:.08,dust:.02,grain:.000006,gs:.0040,id:'epa',frag:`{float ca=step(.7,abs(vON.z));diffuseColor.rgb=mix(vec3(.72,.585,.40),diffuseColor.rgb,ca);diffuseColor.rgb*=.965+.06*tz(7.,.2).g;}if(vON.z>.7){vec2 p=vOP.xy*1000.;float r=length(p),th=atan(p.x,p.y),px=max(max(fwidth(p.x),fwidth(p.y)),1e-4),M=25.*sin(clamp(th,-.2,1.5708)),k=floor(M+.5),d=abs(th-asin(clamp(k/25.,0.,1.)))*r,g=1.-step(.5,abs(mod(k+2.5,5.)-2.5)),on=step(-.03,th)*step(k,25.5)*step(-.5,k);
 float t=clamp((mix(.17,.30,g)-d)/px+.5,0.,1.)*clamp((r-79.)/px+.5,0.,1.)*clamp((mix(88.6,92.8,g)-r)/px+.5,0.,1.)*on*clamp((3.1/px-1.6)/1.4,g,1.);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.016,.017,.020),t);}`});
const PAX=AX+.0892,PAZ=ZC+ZES,ALP=.0650; // el poste: su eje, su plano y su alto
{const q=[],R1=103,R0=75.5;q.push(...redon([[-20,R0],[-37,R0],[-37,R1],[-20,R1]],3.5,4));for(let i=0;i<=44;i++){const a=i/44*Math.PI/2;q.push([R1*Math.sin(a),R1*Math.cos(a)])}q.push([R1,-15.5],[R0,-15.5]);for(let i=44;i>=0;i--){const a=i/44*Math.PI/2;q.push([R0*Math.sin(a),R0*Math.cos(a)])}
 const B=BES;B.add(trocea(sheet(q.reverse(),.0016,.0002),.0090),ESM,MX(0,0,-.0016));
 rotulo(B,.0320,.0200,13,(x,w,h)=>{x.fillStyle='#15171a';TXT(x,'MEDIDOR',w/2,8.6,4.7,'center',800);TXT(x,'DE PAR',w/2,14.6,4.7,'center',800)},'mpa',MX(-.0195,.0895,.0001));
 rotulo(B,.0240,.0070,16,(x,w,h)=>{x.fillStyle='#15171a';x.textAlign='left';const y=4.9;x.font='600 3.7px '+FONT;x.fillText('×10',3.1,y);const a=x.measureText('×10').width;x.font='600 2.5px '+FONT;x.fillText('−3',3.3+a,y-1.6);const b=x.measureText('−3').width;x.font='600 3.7px '+FONT;x.fillText('N·m',4.3+a+b,y)},'nme',MX(.0892,-.0072,.0001));
 // los números, rectos, todos en una imagen: 0, 5, 10, 15, 20 y 25
 {const L=[0,5,10,15,20,25],k=20,w=9,h=5.4,W=w*k*L.length,H=Math.round(h*k),t=canvasTex(W,H,(x,a,b)=>{x.clearRect(0,0,a,b);x.setTransform(k,0,0,k,0,0);x.fillStyle='#121316';L.forEach((v,i)=>TXT(x,String(v),(i+.5)*w,4.35,4.75,'center',500));x.setTransform(1,0,0,1,0,0)});t.minFilter=THREE.LinearMipMapLinearFilter;
  const P=[],N=[],U=[],I=[];L.forEach((v,i)=>{const a=Math.asin(v/25),x=(97.9*Math.sin(a)+(v===25?.3:0))/1000,y=97.9*Math.cos(a)/1000,o=4*i;for(const [c,d] of[[-1,-1],[1,-1],[1,1],[-1,1]]){P.push(x+c*w/2000,y+d*h/2000,.0001);N.push(0,0,1);U.push((i+.5+c/2)/L.length,.5+d/2)}I.push(o,o+1,o+2,o,o+2,o+3)});B.add(geo(P,N,I,U),mat('#ffffff',.5,0,{map:t,transparent:true,depthWrite:false,nocast:true,id:'rtnum',order:3}))}B.done();
 // pie de chapa azul: el poste, que arriba se dobla hacia delante; sus dos alas; dos remaches, y la base, con sus dos pomos negros
 const P=PES,x=PAX,z=PAZ,yl=HB+.0018+ALP;P.add(rbox(.0276,ALP,.0018,.0005,.008),ST.nav,MX(x,HB+.0018+ALP/2,z+.0010));for(const s of[-1,1])P.add(rbox(.0016,ALP-.0060,.0092,.0004,.008),ST.nav,MX(x+s*.0130,HB+.0018+ALP/2-.0030,z-.0044));
 {const L=[[-13.9,0],[13.9,0],[13.9,8.9],[12.6,10.2],[-12.6,10.2],[-13.9,8.9]];P.add(trocea(sheet(L,.0017,.0004),.0060),ST.nav,mul(MX(x,yl-.0004,z+.0004,Math.PI/2),MX(0,0,-.0017)))}
 P.add(rbox(.0880,.0018,.0230,.0006,.010),ST.nav,MX(x,HB+.0011,z+.0015));
 for(const s of[-1,1]){P.add(lathe([[0,.0020],[.0034,.0020],[.0034,.0030],[.0052,.0034],[.0054,.0040],[.0054,.0094],[.0049,.0103],[.0040,.0106],[0,.0109]],.0006,108,{mod:KN(27,.022),r0:.0050,fs:2}),M.pla,MX(x+s*.0322,HB,z+.0015));
  P.add(lathe([[0,.0009],[.0008,.00085],[.0014,.0005],[.0015,0]].reverse(),.0002,20,{cell:.01}),BR.rem,TZ(x+s*.0086,yl-.0056,z+.0019))}P.done()}

/* ----- freno: pinza blanca de una pieza, abierta hasta el agujero de abajo; un tornillo la cierra sobre el buje. Origen: el eje, a media pinza; y, hacia la aguja ----- */
const GFR=new THREE.Group();GM.add(GFR);const FRE=new Body(GFR),YTO=.0168,XTU=-.0372,XGO=-.0093; // YTO: altura del tornillo; XTU: la tuerca, con el freno suelto; XGO: donde acaba el manguito, contra la pinza
{const B=FRE,arc=(cx,cy,r,a,b,n)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*DEG;return [cx+r*Math.cos(t),cy+r*Math.sin(t)]}),h=1.35,rb=7.02,ra=4.2,ya=-23.6,a0=Math.acos(h/rb)/DEG,a1=Math.acos(h/ra)/DEG,X=mul(MX(0,YTO,0),AXX),
  q=[...redon([[-h,14],[-h,22.6],[-9.2,22.6],[-9.9,-12.1],[-3.9,-31.7],[3.9,-31.7],[9.9,-12.1],[9.2,22.6],[h,22.6],[h,14]],.9,3),...arc(0,0,rb,a0,-a0,24),...arc(0,ya,ra,a1,-180-a1,24),...arc(0,0,rb,-180+a0,-180-a0,24)];
 B.add(trocea(sheet(q,.0100,.00045),.0030),BR.pla,MX(0,0,-.0050));
 // boca por la que entra el tornillo, y las gotas de cola de los dos alambres
 B.add(cyl(.0020,.0091,.00935,.0001,20),M.blk2,X);for(const s of[-1,1])B.add(lathe([[.0011,-.0001],[.0009,.00022],[.0005,.00045]],.0002,14,{cell:.01}),BR.col,MX(s*.0055,.0226,0));
 // tornillo M3 de lado a lado, con su rosca: asoma por la izquierda, se ve en la abertura y llega a la cabeza moleteada de la derecha
 for(const [a,b] of[[-.0440,-.0384],[-.0021,.0021],[.0091,.0307]])B.add(rosca(.00122,.00150,a,b,.0005,{n:16,q:6}),BR.ace,X);B.add(lathe([[0,-.04455],[.0009,-.0445],[.00128,-.0440]],.0002,16),BR.ace,X);
 // varilla cromada que lleva la pesa, y el tornillito que la sujeta por dentro del agujero de la pinza
 B.add(cyl(.0031,-.0397,-.0315,.0003,30,{cell:.0020}),BR.cro).add(cyl(.00155,-.0560,-.0390,.0002,14),BR.ace).add(cyl(.0050,-.0563,-.05535,.0003,30),BR.ace);tornR(B,MX(0,-.02775,.0008,.10),.0016,.5,BR.osc,0);
 // pesa de 50 g
 {const m=mul(MX(0,-.0395,0),MX(0,0,0,0,.32));B.add(pesaR([[0,3],[0,5.8],[0,8.6],[0,11.4],[0,13.75],[-.10,14.08],[-.34,14.32],[-.75,14.42],[-3.6,14.46],[-6.6,14.50],[-9.6,14.54],[-12.2,14.58],[-12.45,14.44],[-12.8,14.44],[-13.05,14.68],[-15.0,14.72],[-15.45,14.56],[-15.7,14.15],[-15.7,11],[-15.7,7],[-15.7,3]].map(v=>v.map(e=>e/1000)),.0017,84),BR.pes,m);
  const L=[[[[1.95,3.4],[.32,3.36],[.12,1.92],[.95,2.18],[1.72,1.88],[1.98,1.12],[1.66,.34],[.95,.02],[.05,.34]],30],[[[4.35,3.42],[3.48,2.7],[3.40,1.7],[3.50,.7],[4.35,0],[5.20,.7],[5.30,1.7],[5.22,2.7]],26,1],[[[7.95,2.05],[7.10,2.38],[6.42,1.75],[6.42,.75],[7.10,.12],[7.95,.45]],20],[[[8.02,2.42],[8.02,1.2],[8.00,-.30],[7.55,-.98],[6.85,-1.02],[6.42,-.72]],18]];
  B.add(relieve(L.map(([p,k,c])=>[p.map(([a,b])=>[(a-4.0)*.98,(b-1.25)*.98]),k,c])),BR.pes,mul(m,MX(-.0036,.00006,.0080,0,-.25))).add(lathe([[.00545,-.0001],[.0053,.00026],[.0050,.00026],[.00485,-.0001]],.00012,44,{cell:.01}),BR.pes,mul(m,MX(-.0036,0,.0080)))}
 // aguja: un solo alambre de acero que sale de una pata, se cruza consigo mismo a la altura de las rayas largas, da la vuelta y baja a la otra
 {const yc=.0912,iz=s=>[[-.0055*s,.0165,0],[-.0055*s,.0232,0],[-.0052*s,.0275,-.0003],[-.0036*s,.0480,s>0?-.0016:-.0020],[-.0018*s,.0695,s>0?-.0030:-.0038],[0,yc,s>0?-.00405:-.00525]],la=[[.00092,.0956,-.0042],[.00160,.0986,-.0043],[.00178,.1005,-.0044],[.00128,.1022,-.0045],[0,.1030,-.0046],[-.00128,.1022,-.0047],[-.00178,.1005,-.0048],[-.00160,.0986,-.0049],[-.00092,.0956,-.0051]];B.add(tube([...iz(1),...la,...iz(-1).reverse()],.00055,190,8),BR.hil)}B.done()}
// cabeza moleteada de la derecha: en su propio cuerpo, con el eje y a lo largo del tornillo, para que el torneado siga la pieza
const MOL=(y,r=.0060)=>lathe([[.0014,-y],[r*.80,-y],[r,-y+.0006],[r,y-.0006],[r*.80,y],[.0014,y]],.00022,144,{mod:KN(36,.055),r0:r*.93,cell:.0022}),CAB_=new Body(GFR);CAB_.g.applyMatrix4(mul(MX(.0322,YTO,0),AXX));CAB_.add(MOL(.0015),BR.tue).add(lathe([[0,.00215],[.0011,.0021],[.0015,.0016],[.0015,.0012]].reverse(),.0002,18),BR.osc);CAB_.done();
// manguito de goma: al apretar, la tuerca avanza por la rosca y lo aplasta contra la pinza
const GMG=new THREE.Group();GFR.add(GMG);GMG.position.set(XGO,YTO,0);const LGO=XGO-(XTU+.0035),MAG=new Body(GMG);{const g=lathe([[.0016,-LGO],[.0040,-LGO],[.00418,-LGO+.0006],[.00408,-LGO*.75],[.0040,-LGO*.5],[.00408,-LGO*.25],[.00422,-.0006],[.0040,0],[.0016,0]],.0005,34,{cell:.0024,fs:2}).applyMatrix4(AXX),p=g.attributes.position;for(let i=0;i<p.count;i++){const s=cl(-p.getX(i)/LGO,0,1);p.setY(i,p.getY(i)-.00050*Math.sin(s*Math.PI)+.00012*Math.sin(s*9))}MAG.add(g,BR.goma)}MAG.done();
const GTU=new THREE.Group();GFR.add(GTU);const TUE=new Body(GTU);TUE.g.applyMatrix4(AXX);TUE.add(MOL(.0020),BR.tue).add(ring(.0015,.0047,.0020,.0035,.0003,34),BR.nyl);TUE.done();
// u: cuánto está apretado (0 a 1); d: lo que ha girado la tuerca (rad): avanza medio milímetro por vuelta
function ponTuerca(d){const x=XTU+cl(d,0,22)/DPI*.0005;GTU.position.set(x,YTO,0);GTU.rotation.x=d;GMG.scale.x=(XGO-x-.0035)/LGO}
function ponFreno(phi=0){GFR.rotation.z=-phi}
