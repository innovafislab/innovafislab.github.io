
/* ================= el depósito, en alto ================= */
// Medidas (m): TX, eje; RI y RO, radios; YJ, bandeja del elevador; YF, fondo; YO, eje del tubo fino, que es el origen de alturas; YT, borde
const TX=-.270,RI=.070,RO=.074,YJ=.124,YF=YJ+.030,YO=YF+.022,YT=YO+.448,TL=.420,XE=TX+RI+TL; // TL: longitud del tubo fino; XE: su boca
const DEP=new Body(SC);labJack(DEP,TX,0,YJ,.170,-.0);DEP.add(lathe([[0,.0003],[.086,.0003],[.088,.0020],[.088,.0150],[.0855,.0175],[.0800,.0175],[.0800,.0300],[.0748,.0300],[.0694,.0300],[.0400,.0300],[0,.0300]],.0010,80),M.wht,MX(TX,YJ,0));DEP.done();
const LG=new THREE.Group();LG.position.x=TX;SC.add(LG);glassCyl(LG,RI,RO,YF+.0001,YT);
const ESC=escala({agua:1,R:RO+.0003,y0:YO,u:10,p:[.1,.5,1],l:[3.2,4.8,6.4],n:1,m:43,w:9,x0:9,xn:-3.6,H:5.4,ro:5,b1:4});LG.add(ESC);
const LIQ=aguaCil(LG,RI,YF,YT-.002,{mat:{col:'#c9dfe4',per:.12,tx:.15,sc:[.49,.615,.665,.40],esc:ESC.tras,dif:true,pz:piezas([[[[TX+RI-.001,YO,0],[1,0,0],.0140,.0098,.0027,'#1d2022']],[[[TX-RO+.004,YF+.014,0],[-1,0,0],.0160,.0085,0,'#b98d2f'],[[TX-RO-.012,YF+.014,0],[-1,0,0],.0200,.0112,0,'#b98d2f'],[[TX-RO-.030,YF+.014,0],[-1,0,0],.0160,.0050,0,'#b98d2f'],[[TX-RO-.022,YF+.020,0],[0,1,0],.0140,.0050,0,'#b98d2f'],[[TX-RO-.022,YF+.035,-.006],[0,0,1],.0460,.0040,0,'#cf3a33'],[[TX-RO-.036,YF+.014,0],[-.031,-.009,-.008],.0340,.0062,0,'#a9bcc2']]]),apo:[TX,0,YF,.0800],cf:[.8,.8,.78]}});LIQ.u.uRp.value.set(0,0,.012,-.030);
/* ================= el tubo fino ================= */
// Vidrio de 5,4 mm por fuera y 1,4 mm por dentro; por dentro va lleno de agua. Atraviesa la pared con un tapón de goma, del que se saca para medirlo
const TUB=new THREE.Group();SC.add(TUB);TUB.position.set(TX+RI,YO,0);aguaTubo(TUB,new THREE.CylinderGeometry(.0027,.0027,TL,32,1).rotateZ(Math.PI/2).translate(TL/2,0,0),.0027,{eje:[1,0,0],n:1.5,bo:.0007,col:'#e1ebe8',ord:3});
// su sombra en la mesa cuando se deja en ella: oscura a los lados y con la raya de luz que junta el vidrio en medio
const TSO=(()=>{const c=document.createElement('canvas');c.width=4;c.height=64;const x=c.getContext('2d'),d=x.createImageData(4,64);for(let j=0;j<64;j++){const z=(j-31.5)/64*18+.9,s=.20*Math.exp(-Math.pow(Math.abs(z)/3.6,2.4)),l=.56*Math.exp(-Math.pow(z/.95,2)),a=s+l*(1-s);for(let i=0;i<4;i++)d.data.set([255*l/Math.max(a,1e-3),255*l/Math.max(a,1e-3),255*l/Math.max(a,1e-3),255*a],(j*4+i)*4)}x.putImageData(d,0,0);const T=new THREE.CanvasTexture(c),q=new THREE.Mesh(new THREE.PlaneGeometry(TL,.018).rotateX(-Math.PI/2).translate(TL/2,.0003,0),new THREE.MeshBasicMaterial({map:T,transparent:true,depthWrite:false,toneMapped:false}));q.visible=false;SC.add(q);return q})();
const TAP=new THREE.Group();TAP.position.copy(TUB.position);SC.add(TAP);const TBC=new Body(TAP);TBC.add(lathe([[.0027,-.0010],[.0075,-.0010],[.0082,.0030],[.0098,.0032],[.0100,.0120],[.0092,.0130],[.0027,.0130]],.0006,36,{cl:true}),M.gom,AXX);TBC.done();
// soporte, cerca de la boca: pie, varilla, nuez doble y pinza. La varilla de la pinza va por detrás del tubo y cruza la del pie por un lado, a NZD
const XPI=XE-.080,XS=XPI-NZD,ZS=-.110,SOP=new Body(SC);barrelBase(SOP,XS,ZS,2.6,.058,.0365,.0053);rodV(SOP,XS,ZS,.0187,.290);nuezD(SOP,MX(XS,YO,ZS));pinzaC(SOP,new THREE.Matrix4().makeBasis(V3(0,0,-1),V3(-1,0,0),V3(0,1,0)).setPosition(XPI,YO,0),.0027,-ZS+.030);SOP.done();

/* ================= fregadero, grifo y manguera ================= */
const FRG=new Body(SC);{const m=INOX([SX0,SX1,SZ0,SZ1]),cx=(SX0+SX1)/2,cz=(SZ0+SZ1)/2,W=SX1-SX0,D=SZ1-SZ0,t=.006;FRG.push(MX(cx,0,cz));
 FRG.add(rbox(W-.001,t,D-.001,.002,.03),m,MX(0,-SD-t/2+.001,0));for(const s of[-1,1])FRG.add(rbox(W-.001,SD,t,.002,.03),m,MX(0,-SD/2,s*(D/2-t/2-.0004))).add(rbox(t,SD,D-2*t,.002,.03),m,MX(s*(W/2-t/2-.0004),-SD/2,0));
 FRG.add(frameSweep([[.0170,.0004],[.0160,.0040],[.0140,.0052],[.0010,.0052],[-.0062,.0020],[-.0062,-.0060],[-.0010,-.0060],[0,.0004]],W/2,D/2,.004,.0008),m).add(ring(.012,.020,-SD+.0008,-SD+.0030,.0006,40),M.ste,MX(.10,0,-.05)).add(cyl(.0121,-SD+.0006,-SD+.0012,.0002,30),M.blk2,MX(.10,0,-.05));FRG.pop()}FRG.done();
const YP0=-SD+.0065,POOL=pool(SC,new THREE.PlaneGeometry(SX1-SX0-.013,SZ1-SZ0-.013).rotateX(-Math.PI/2).translate((SX0+SX1)/2,YP0,(SZ0+SZ1)/2),{hue:[SX0,SX1,SZ0,SZ1]});POOL.userData.noFit=true;
const GX=-.020,GZ=-.330,GRI=new Body(SC),MAN=new THREE.Group();SC.add(MAN);{const ep=EPOX();
 GRI.push(MX(GX,0,GZ,0,-.6));GRI.add(lathe([[0,.0004],[.0250,.0004],[.0265,.0020],[.0265,.0090],[.0240,.0120],[.0135,.0135],[.0125,.0150],[.0125,.2350],[.0165,.2400],[.0165,.2700],[.0140,.2730],[0,.2730]],.0014,48),ep);
 GRI.add(lathe([[0,.010],[.0125,.010],[.0125,.034],[.0105,.037],[.0075,.040],[.0075,.052],[0,.052]],.0010,36),ep,mul(MX(0,.2550,0),AZ));
 GRI.add(lathe([[0,-.0360],[.0032,-.0360],[.0050,-.0290],[.0040,-.0288],[.0052,-.0215],[.0042,-.0213],[.0054,-.0140],[.0044,-.0138],[.0044,-.0020],[.0070,0],[0,0]],.0003,30),M.nik,MX(0,.2550,.0440));GRI.pop();GRI.done();MAN.position.set(GX,.2730,GZ)}
const MND=new Body(MAN);MND.add(cyl(.0060,-.001,.010,.0006,24),M.nik).add(lathe([[0,.0085],[.0200,.0085],[.0215,.0100],[.0215,.0190],[.0190,.0225],[0,.0235]],.0012,60,{mod:t=>1+.085*Math.cos(4*t),r0:.010}),M.gre);MND.done();
const hm=MANG(),[HX,HY,HZ]=mangueraBorde([GX+Math.sin(-.6)*.0440,.2360,GZ+Math.cos(-.6)*.0440],TX,RI,RO,YT,YT-.030);
/* ================= llave de vaciado ================= */
// En el lado izquierdo del depósito, a la vista, con una manguera que pasa sobre el borde del fregadero. VX, VY: donde atraviesa la pared; XFM, ZFM: el extremo de la manguera
const VLV=new Body(SC),PAL=new THREE.Group();SC.add(PAL);const VY=YF+.014,VX=TX-RO,XFM=-.407,ZFM=-.2350;{const a=mul(MX(TX,VY,0),MX(0,0,0,0,0,Math.PI/2));VLV.add(lathe([[0,RO-.004],[.0085,RO-.004],[.0085,RO+.004],[.0060,RO+.006],[.0060,RO+.030],[0,RO+.030]],.0006,32),M.bra,a).add(lathe([[0,RO+.012],[.0105,RO+.012],[.0112,RO+.016],[.0112,RO+.028],[.0105,RO+.032],[0,RO+.032]],.0008,32),M.bra,a).add(cyl(.0050,0,.014,.0005,22),M.bra,MX(VX-.022,VY+.006,0));
 VLV.add(lathe([[0,RO+.030],[.0046,RO+.030],[.0052,RO+.034],[.0044,RO+.046],[0,RO+.046]],.0004,24),M.bra,a);cableAt(VLV,[[VX-.036,VY,0],[VX-.050,VY-.0008,-.0006],[VX-.067,VY-.0090,-.0080],[VX-.079,VY-.0330,-.0300],[VX-.083,VY-.0680,-.0680],[VX-.081,.0620,-.1120],[VX-.077,.0352,-.1520],[VX-.0715,.0162,-.1900],[-.4115,.0120,-.2070],[-.4095,-.0008,-.2230],[-.4080,-.0270,-.2320],[XFM,-.0580,ZFM]],hm,.0062,{hueca:.74,s:.014})}VLV.done();PAL.position.set(VX-.022,VY+.0200,0);
const PAB=new Body(PAL);PAB.add(rbox(.0460,.0050,.0100,.0020,.01),M.red,MX(.0170,.0010,0)).add(cyl(.0052,-.002,.0040,.0006,22),M.nik);PAB.done();

/* ================= bandeja, probeta y cronómetro ================= */
const BAN=new Body(SC),BX=XE+.035,BZ=.030;{const m=INOX(),W=.190,D=.170,H=.030;BAN.push(MX(BX,0,BZ));BAN.add(rbox(W-.0112,.0030,D-.0112,.001,.012),m,MX(0,.0018,0));BAN.add(frameSweep([[-.0030,.0010],[.0012,H-.003],[.0050,H-.002],[.0050,H],[0,H],[-.0016,H-.001],[-.0055,.0010]],W/2,D/2,.012,.0006),m);BAN.pop()}BAN.done();
// la lámina de agua sigue el contorno de la bandeja a esa altura, con sus esquinas redondeadas
const PBN=pool(SC,(()=>{const s=new THREE.Shape(),a=.0906,b=.0806,r=.0076;[[a-r,b-r],[r-a,b-r],[r-a,r-b],[a-r,r-b]].forEach(([x,y],i)=>s.absarc(x,y,r,i*Math.PI/2,(i+1)*Math.PI/2));return new THREE.ShapeGeometry(s,6)})().rotateX(-Math.PI/2).translate(BX,.0072,BZ),{dep:.30,hue:[BX-.0935,BX+.0935,BZ-.0835,BZ+.0835,.030]});PBN.userData.noFit=true;
const PRG=new THREE.Group();SC.add(PRG);const PR=probeta(PRG,{ri:.0095,ro:.0107,rb:.0270,h:.150,vol:25,mar:.0012,agua:{mat:{col:'#c9dfe4',per:.060,sc:[.49,.615,.665,1.2]}},es:{p:[.5,1,5],l:[3.4,5.6,8.6],n:5,H:3.6,x0:-1,xn:-5.2,n0:.5}});
const PZ0=.074,PZ1=0; // la probeta, a un lado de la bandeja o bajo la boca del tubo
const CAU=caustica({x:TX,z:0,ri:RI,ro:RO,h:YT-YF,y0:YF,n:150});CAU.upd(YO+.30,true);
const STW=cronoM(MX(XE-.128,0,.108,0,-.12),[[-8,30],[-17,40],[-19,54],[-4,63],[14,58],[17,43],[8,30]]);
/* ================= el agua que cae ================= */
const PB=V3(XE+.0004,YO-.0016,0),GOT=gotas(SC,PB),JO=jet(SC,{r:.00070,n:90,ond:.8}),JW=jet(SC,{r:.0010,n:40,ord:1,ond:.2}),JI=jet(SC,{r:.0040,n:60,ord:1,ond:.8}),JD=boca(SC,V3(XFM,-.0585,ZFM),{ond:.6});
/* ================= la regla ================= */
// De plástico blanco, de 50 cm, tumbada en la mesa detrás de la bandeja, con la graduación en el canto de atrás (ZRG). XT0: dónde se deja el extremo izquierdo del tubo para medirlo
const ZRG=-.2005,XT0=.070,RGG=new THREE.Group(),RGL=regla(RGG,500,26,{H:5.2,big:1.15,col:'#f4f3ee'}),RRE=x=>MX(XT0+x/1000,.0007,ZRG,-Math.PI/2);SC.add(RGG);
// lo que se mueve: su sombra se calcula en cada fotograma
movil(MAN,PAL,PRG,RGG,TUB);
// la mesa, sin manchas de sombra, y la luz de un día claro, como en las prácticas de Mecánica (mec_m2.js)
mesaLisa();revela({g:[1.030,1.020,1.004]});reflejoLigero();alcance();
