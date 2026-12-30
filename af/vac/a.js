/* ================= el laboratorio, detrás ================= */
salaH({az:-110});mate();
/* ================= el depósito ================= */
// Medidas (m): RI y RO, radios interior y exterior; YF, fondo; YO, altura del centro del tubo de salida, que es el origen de alturas; YT, borde; XS, boca del tubo, que asoma por encima del fregadero: las últimas gotas caen a plomo de ella y tienen que caer dentro; LTB, largo del tubo; RD, su radio interior
const RI=.060,RO=.064,YF=.040,YO=.062,YT=.470,XS=TX+.130,LTB=XS-TX-.059,RD=.004;
const DEP=new Body(SC);DEP.add(lathe([[0,.0004],[.080,.0004],[.082,.0024],[.082,.0220],[.0795,.0245],[.0700,.0245],[.0700,.0400],[.0648,.0400],[.0594,.0400],[.0350,.0400],[0,.0400]],.0010,80),M.wht,MX(TX,0,0));DEP.done();
// tubo de salida, de latón torneado, con una brida de goma negra pegada a la pared: su cara de dentro sigue la curva del depósito
const LAT=mat('#cfb069',.21,.92,{cloud:.2,scr:.35,id:'lat',frag:'{float a=texture2D(tN,vec2(vOP.x*61.,.37)).a,b=texture2D(tN,vec2(vOP.x*9.,.71)).g;roughnessFactor*=.72+.60*a;diffuseColor.rgb*=.93+.10*a+.06*b;}'});
const TUB=new Body(SC);{const m=mul(MX(XS,YO,0),AXX),br=lathe([[.0061,.0010-LTB],[.0112,.0010-LTB],[.0112,.0105-LTB],[.0100,.0125-LTB],[.0074,.0128-LTB],[.0061,.0122-LTB]],.0007,56,{cl:true}).applyMatrix4(m),p=br.attributes.position;for(let i=0;i<p.count;i++)if(p.getX(i)<XS-LTB+.0060)p.setX(i,TX+Math.sqrt(RO*RO-p.getZ(i)**2)+.00005);
 TUB.add(lathe([[.0060,-LTB],[.0060,0],[RD,0],[RD,-LTB]],.0003,56,{cl:true}),LAT,m).add(br,M.pla).add(lathe([[RD,-.012],[0,-.012]],.0001,30),M.blk2,m)}TUB.done();
glassCyl(new THREE.Group().translateX(TX),RI,RO,YF+.0001,YT).forEach(q=>{if(!q.parent.parent)SC.add(q.parent)});
// Cinta de papel con una raya por milímetro y su número cada centímetro, con el cero en el centro del tubo de salida; cada 5 cm, de 5 a 35, una raya roja de rotulador alrededor del vidrio
const ESC=escala({agua:1,R:RO+.0003,y0:YO,u:10,p:[.1,.5,1],l:[3.2,4.8,6.4],n:1,m:37,w:9,x0:9,xn:-3.6,H:5.4,ro:5,b1:9.5,un:3.6});
const LQU={uHl:{value:YO+.3},uRp:{value:new THREE.Vector4()}};
const LQM=liquidMat({cyl:true,B:[RI,YF,0,YT-.002],esc:ESC.tras,dif:true,pz:piezas([[[[TX+RI,YO,0],[1,0,0],.0115,.0110,.0061,'#1d2022'],[[TX+.059,YO,0],[1,0,0],LTB,.0060,0,'#b98d2f'],[[XS+.0010,YO,0],[1,0,0],.0166,.0082,0,'#cf3a33']]]),apo:[TX,0,YF,.0700],cf:[.8,.8,.78],col:'#c9dfe4',per:.12,tx:.15,sc:[.49,.615,.665,.40],steps:12,sl:'(abs(uRp.x)+.00162)',uniforms:LQU,head:'uniform float uHl;uniform vec4 uRp;',h:'float hs(vec2 q){float r=length(q-vec2(.0339,-.0182));return uHl+uRp.x*sin(r*230.-uRp.y)*exp(-r*18.)+MS*.0016*exp((length(q)-.060)/.0018);}'});
const LG=new THREE.Group();LG.position.x=TX;SC.add(LG);LG.add(ESC);const LIQ=liquidMesh(LG,(()=>{const g=new THREE.CylinderGeometry(RI,RI,YT-.002-YF,72,1);g.translate(0,(YT-.002+YF)/2,0);return g})(),LQM);
/* ================= fregadero ================= */
const FRG=fregadero(SX0,SX1,-SZ,SZ,SD,.354,-.283,.0065),POOL=FRG.P,YP0=FRG.y;

/* ================= grifo de laboratorio y manguera ================= */
const GX=.150,GZ=-.205,GR=grifoLab(GX,GZ,0);
// manguera transparente de 12 mm: cuelga de la boquilla del grifo, sube y monta sobre el borde del depósito, con el extremo por dentro. Va toda en el plano vertical que pasa por el eje del depósito y la boquilla; r, distancia al eje
const HLR=.0385,HLL=Math.hypot(GX-TX,GZ+.0440),HX=TX+(GX-TX)/HLL*HLR,HZ=(GZ+.0440)/HLL*HLR,HY=.4300,HOS={g:new THREE.Group()};SC.add(HOS.g);{const q=(r,y)=>[TX+(GX-TX)/HLL*r,y,(GZ+.0440)/HLL*r],yb=YT+.0096,r0=.300,a=.108,C=r=>q(r,.1725+a*(Math.cosh((r0-r)/a)-1));
 const p=[q(HLL,.2360),q(HLL,.2200),q(HLL-.0045,.1990),q(HLL-.0170,.1810),C(r0),C(.265),C(.230),C(.195),C(.160),C(.128),C(.104),C(.0890),q(.0790,yb-.0070),q(.0625,yb),q(.0470,yb-.0065),q(.0395,yb-.0210),[HX,HY+.0100,HZ],[HX,HY,HZ]];
 mangT(HOS.g,p,.0060,.0042,{s:.006})}

/* ================= tapón, cronómetro y calibre ================= */
const TAP=new THREE.Group();SC.add(TAP);const TPN=new Body(TAP);TPN.add(lathe([[0,-.0100],[.0034,-.0100],[.0046,.0010],[.0076,.0012],[.0084,.0160],[.0078,.0170],[0,.0170]],.0006,40),M.red,AXX);TPN.done();
const TP1=V3(XS+.0006,YO,0),TP0=V3(TX+.074,.0076,.112); // puesto y en la mesa
const STW=cronoM(MX(-.205,0,.150,0,.14),[[-8,30],[-17,40],[-19,54],[-4,63],[14,58],[17,43],[8,30]]);const CAU=caustica({x:TX,z:0,ri:RI,ro:RO,h:YT-YF,y0:YF,n:150});CAU.upd(YO+.3,true);
CAL_T.rotation.set(-Math.PI/2,0,0);CAL_T.rotation.z=.05;CAL_T.position.set(.020,.0004,.215);
/* ================= el agua que cae ================= */
const JO=boca(SC,V3(XS-.001,YO-.0002,0),{n:110,ond:.55,ord:2}),JI=jet(SC,{r:.0040,n:60,ord:1,ond:.8});
// lo que se mueve: su sombra se calcula en cada fotograma
movil(GR.M,TAP,CAL);
// la mesa, sin manchas de sombra
mesaLisa();limpiaF();reflejoLigero();alcance();
