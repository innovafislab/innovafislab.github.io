/* ================= materiales de esta práctica ================= */
const GS={
 tap:mat('#8c322b',.55,0,{grain:.000020,gs:.012,cloud:.25,scr:.12,dust:.06,id:'tpn'}), // goma roja de los tapones
 man:mat('#9c4636',.56,0,{grain:.000024,gs:.012,cloud:.25,scr:.12,dust:.06,id:'mgn',uv:true,vhead:'uniform vec4 uTe;',vert:'transformed+=uTe.xyz*sin(3.14159*uv.x)*sin(6.2832*(uv.x*1.5-uTe.w));',uniforms:{uTe:{value:new THREE.Vector4()}}}), // manguera de goma: tiembla con un golpe en la mesa
 hil:mat('#8f8a84',.38,.80,{id:'hil'}),                                             // hilo de cromo-níquel
 caj:mat('#2b3a93',.40,0,{grain:.000024,gs:.010,cloud:.18,scr:.30,wear:.22,wcol:'#7f8ac4',dust:.05,id:'cjb'}), // caja azul del pulsador
 bla:mat('#efeee8',.42,0,{grain:.000010,gs:.014,cloud:.14,scr:.18,dust:.03,id:'bla'}), // plástico blanco
 tpa:mat('#4f7fd0',.42,0,{grain:.000010,gs:.010,cloud:.16,scr:.12,dust:.03,id:'tpa'}), // tapones azules de las llaves
 mel:mat('#dfe6d2',.36,0,{grain:.000008,gs:.02,cloud:.16,scr:.30,dust:.05,id:'mel'}), // melamina del taco
 agl:mat('#c89f6a',.90,0,Object.assign({},CORCHO.userData.o,{id:'agl'})), // aglomerado
 est:mat('#d9dcdd',.42,0,{grain:.000020,gs:.014,cloud:.2,scr:.22,dust:.05,id:'est'}), // plástico de la estación
 rjo:mat('#a12a30',.42,0,{cloud:.12,id:'crj'}),azu:mat('#2a589e',.42,0,{cloud:.12,id:'caz'}),ama:mat('#d9b21b',.44,0,{cloud:.12,id:'cam'})};
// el vidrio transparente toma poco color de lo que lo rodea
const NEU='o=mix(vec3(dot(o,vec3(.30,.59,.11))),o,.36)*vec3(.98,1.,1.015);r=mix(vec3(dot(r,vec3(.30,.59,.11))),r,.42);',GLV=o=>glassMat(Object.assign({frag:NEU},o)),VMZ=(o={})=>GLV(Object.assign({a:.020,e:.88,p:1.55,k:1.25},o)),VMB=(o={})=>GLV(Object.assign({a:.012,e:.66,p:1.8,k:.85,side:THREE.BackSide},o)),VID=(par,g,n,o)=>{wetMesh(par,g,VMB(o),n-1);return wetMesh(par,g,VMZ(o),n)},MV=movs();
const TZ=(x,y,z)=>mul(MX(x,y,z),AZ); // coloca un torneado con su eje hacia el visitante (z)

/* ================= la botella de 10 litros ================= */
// Origen: el centro de la base, que está a YTA de la mesa, sobre un taco de aglomerado. El cuello de abajo mira hacia +z
const GB=new THREE.Group();SC.add(GB);const BOT=new Body(GB),RBO=.1095,YA=.0360,YK=.4130,YTA=.0222;
BOT.add(rbox(.1800,YTA-.0018,.1800,.0008,.010),GS.agl,MX(.004,-YTA/2-.0008,-.004,0,-.30)).add(rbox(.1802,.0016,.1802,.0004,.012),GS.mel,MX(.004,-.00085,-.004,0,-.30));
// cuello que sale de la pared, con su acuerdo: R, radio; f, lo que abre al llegar a la pared; z1, dónde acaba
const cuello=(R,f,z1,n=46)=>{const P=[],N=[],I=[],U=[],K=[[R+f,0,0],[R+f*.45,f*.16,.35],[R+f*.12,f*.5,.75],[R,f,1],[R,-1,1]],m=K.length;for(let i=0;i<=n;i++){const t=i/n*2*Math.PI,c=Math.cos(t),s=Math.sin(t);K.forEach(([r,h,q],j)=>{const x=r*c,w=Math.sqrt(RBO*RBO-x*x);P.push(x,YA+r*s,h<0?z1:w+h);const v=V3((1-q)*x/RBO+q*c,q*s,(1-q)*w/RBO).normalize();N.push(v.x,v.y,v.z);U.push(i/n,j/(m-1))})}
 for(let i=0;i<n;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+m;I.push(a,b,a+1,b,b+1,a+1)}return geo(P,N,I,U)};
{const F=lathe([[0,.0032],[.0640,.0022],[.0965,.0004],[.1070,.0040],[RBO,.0150],[RBO,.2380],[.1010,.2570],[.0372,.3215],[.0305,.3330],[.0305,.3590],[.0362,.3660],[.0362,.3735],[.0282,.3745]],.0090,88,{cell:.06}),
  D=lathe([[0,.0066],[.0640,.0060],[.0960,.0060],[.1040,.0100],[.1063,.0190],[.1063,.2370],[.0985,.2540],[.0346,.3190],[.0266,.3330],[.0270,.3745]],.0080,80,{cell:.06}),
  L=lathe([[.0184,.1402],[.0216,.1398],[.0244,.1418],[.0244,.1452],[.0218,.1472],[.0184,.1472]],.0012,46,{cl:true}).applyMatrix4(TZ(0,YA,0)),
  B=lathe([[.0282,.3732],[.0340,.3732],[.0352,.3745],[.0340,.3752],[.0290,.3752]],.0005,64,{cl:true});
 const S=juntaG([F,cuello(.0216,.0060,.1420)]);
 wetMesh(GB,S,GLV({a:.010,e:.60,p:2.7,k:.75,side:THREE.BackSide}),0);
 wetMesh(GB,juntaG([D,cuello(.0184,.0010,.1460)]),GLV({a:.006,e:.60,p:3.0,k:.55}),1);
 wetMesh(GB,S,GLV({a:.014,e:.82,p:2.7,k:1.1}),6);
 VID(GB,juntaG([L,B]),7)}
// lo impreso en el vidrio: el volumen y el recuadro mate para escribir
rotuloC(BOT,RBO+.00012,.0560,.0620,12,(x,w,h)=>{x.fillStyle='rgba(250,250,246,.86)';TXT(x,'10 L',w/2,12,11.5,'center',700);TXT(x,'Vidrio borosilicato 3.3',w/2,17.5,3.2,'center',600);x.fillStyle='rgba(248,248,242,.62)';x.beginPath();x.roundRect(8,23,w-16,34,2.5);x.fill()},'bot',MX(0,.1560,0,0,-.86));
/* ----- tapones ----- */
BOT.add(lathe([[0,.3440],[.0234,.3440],[.0284,.3905],[0,.3905]],.0016,52),GS.tap).add(lathe([[0,.1255],[.0166,.1255],[.0194,.1585],[0,.1585]],.0014,46),GS.tap,TZ(0,YA,0));
/* ----- los dos electrodos, dos varillas de acero acodadas, con un borne negro en cada punta, y dentro, entre las otras dos puntas, el filamento, enrollado en muelle ----- */
const YE=YA-.0034,XEL=.0085,ZEL=[-.0420,.0130],ZCO=.2140,XBN=.0365,IBN=.30; // altura; separación (la mitad); puntas de dentro; dónde está el codo; dónde se pone el borne en el brazo; lo que mira hacia abajo
const BNM=s=>MX(s*XBN,YE,ZCO,IBN),BNL=.0212; // borne del lado s: el eje z, hacia la clavija; largo hasta su boca
[-1,1].forEach((s,i)=>{const m=TZ(s*XEL,YE,0),z=ZEL[i],e=s*XEL;BOT.add(tube([[e,YE,z],[e,YE,z+.05],[e,YE,ZCO-.0120],[e,YE,ZCO-.0062],[e+s*.0018,YE,ZCO-.0018],[e+s*.0062,YE,ZCO],[e+s*.0120,YE,ZCO],[s*.0480,YE,ZCO]],.0019,150,12),M.ste).add(cyl(.0041,z-.0030,z+.0080,.0008,22),M.nik,m).add(cyl(.0015,.0030,.0085,.0003,14,{cell:.0008}),M.bra,MX(e,YE,z+.0025)).add(lathe([[0,.0075],[.0036,.0075],[.0036,.0112],[.0028,.0120],[0,.0120]],.0004,30,{mod:KN(14,.06),r0:.0034}),M.bra,MX(e,YE,z+.0025));
 const b=mul(BNM(s),AZ);BOT.add(lathe([[0,-.0040],[.0046,-.0040],[.0046,.0036],[0,.0036]],.0004,26),M.nik,b).add(lathe([[0,-.0124],[.0044,-.0124],[.0050,-.0116],[.0050,-.0050],[.0044,-.0042],[0,-.0042]],.0004,36,{mod:KN(18,.05),r0:.0048}),M.nik,b).add(lathe([[.0030,.0032],[.0058,.0032],[.0063,.0060],[.0070,.0166],[.0066,.0204],[.0056,BNL],[.0024,BNL],[.0024,.0150]],.0006,36,{mod:KN(9,.12),r0:.0056}),UNM.neg,b).add(lathe([[.0025,.0156],[0,.0156]],.0001,12),M.blk2,b)});
const FIL=(()=>{const a=V3(-XEL,YE+.0060,ZEL[0]+.0025),b=V3(XEL,YE+.0060,ZEL[1]+.0025),v=b.clone().sub(a),L=v.length(),T=v.clone().normalize(),W=V3(0,1,0).cross(T).normalize(),H=T.clone().cross(W),n=18,N=n*14,P=[];for(let i=0;i<=N;i++){const u=i/N,k=sst(0,.06,u)*(1-sst(.94,1,u)),f=u*n*2*Math.PI,c=a.clone().addScaledVector(v,u);c.y-=.0060*4*u*(1-u)*(.8+.2*k);c.addScaledVector(W,.0034*k*Math.cos(f)).addScaledVector(H,.0034*k*Math.sin(f)-.0034*k*.2);P.push(c)}return new THREE.CatmullRomCurve3(P,false,'centripetal')})();
BOT.add(new THREE.TubeGeometry(FIL,270,.00017,4,false),GS.hil);
/* ----- llave de paso del tapón de abajo, siempre cerrada: por ella se cambia el gas. El macho entra por arriba y lo sujeta, por debajo, un tapón azul de rosca ----- */
// tapón de rosca, a lo largo de +y desde su base: estriado y más estrecho en la punta
const G_TPA=lathe([[0,0],[.0076,0],[.0082,.0008],[.0080,.0072],[.0072,.0080],[.0064,.0118],[.0056,.0130],[0,.0130]],.0009,54,{mod:a=>1-.055*Math.pow(Math.abs(Math.sin(a*9)),.6),r0:.0070});
{const y=YA+.0112,z=.1840,T=[lathe([[0,.1500],[.0038,.1500],[.0038,.1770],[0,.1770]],.0004,20,{cell:.02}).applyMatrix4(TZ(0,y,0)),lathe([[.0020,.1905],[.0040,.1905],[.0040,.2430],[.0036,.2442],[.0026,.2444],[.0020,.2436]],.0004,20,{cl:true,cell:.03}).applyMatrix4(TZ(0,y,0)),
  lathe([[0,-.0112],[.0066,-.0112],[.0076,-.0098],[.0078,.0074],[.0088,.0090],[0,.0090]],.0007,30).applyMatrix4(MX(0,y,z)),lathe([[.0010,.0088],[.0074,.0088],[.0108,.0112],[.0116,.0140],[.0110,.0168],[.0096,.0172],[.0082,.0150],[.0076,.0116],[.0010,.0104]],.0011,40,{cl:true}).applyMatrix4(MX(0,y,z))];
 VID(GB,juntaG(T),9);BOT.add(G_TPA,GS.tpa,mul(MX(0,y-.0104,z),MX(0,0,0,Math.PI))).add(ring(.0060,.0084,-.0108,-.0100,.0002,26),M.gom,MX(0,y,z))}
/* ----- llave de tres vías, en el tapón de arriba. Los brazos van según x: por el derecho, la manguera del manómetro; el izquierdo da al aire. El macho gira alrededor de z ----- */
const GK=new THREE.Group();GB.add(GK);GK.position.y=YK;const LAR=.0600;
{const X=(r,ri,a,b,q)=>lathe([[ri,a],[r,a],[r,b-.0016],[r+q,b-.0008],[r,b],[ri,b]],.0004,20,{cl:true,cell:.06}),R=MX(0,0,0,0,0,-Math.PI/2),L=MX(0,0,0,0,0,Math.PI/2),
  F=[X(.0045,.0024,.0095,LAR,.0003).applyMatrix4(R),X(.0045,.0024,.0095,LAR,.0003).applyMatrix4(L),lathe([[.0021,-.0790],[.0042,-.0790],[.0042,-.0094],[.0021,-.0094]],.0004,18,{cl:true,cell:.06}),lathe([[.0076,-.0140],[.0108,-.0140],[.0116,-.0128],[.0108,-.0112],[.0104,-.0100],[.0104,.0100],[.0108,.0112],[.0114,.0126],[.0106,.0136],[.0080,.0136]],.0008,34,{cell:.03}).applyMatrix4(AZ)];
 const S=juntaG(F);wetMesh(GK,S,GLV({a:.012,e:.70,p:2.1,k:.8,side:THREE.BackSide}),4);wetMesh(GK,S,GLV({a:.020,e:.86,p:1.9,k:1.15}),9)}
const GKY=new THREE.Group();GK.add(GKY);
{// macho de vidrio esmerilado: detrás, la palanca plana, que apunta hacia arriba (0) con la llave cerrada; delante, el tapón azul de rosca que lo sujeta
 const p=lathe([[0,-.0172],[.0082,-.0172],[.0086,-.0150],[.0078,.0128],[.0060,.0140],[.0060,.0150],[0,.0150]],.0006,34).applyMatrix4(AZ),pal=extU(redU([[-5.4,-7],[5.4,-7],[5.4,27.5],[-5.4,27.5]],5,6),.0062,.0018,4).translate(0,0,-.0236);
 wetMesh(GKY,p,GLV({a:.24,e:.70,p:1.7,k:.7,col:'#dfe9e6'}),5);VID(GKY,pal,3,{a:.10,e:.95,k:1.5});
 const B=new Body(GKY);B.add(G_TPA,GS.tpa,TZ(0,0,.0140)).add(ring(.0062,.0088,.0136,.0144,.0002,28),M.gom,AZ);B.done()}
BOT.done();

/* ================= el manómetro de tubo inclinado, en su trípode ================= */
// Bloque de metacrilato de 250 × 101 × 30 mm. A la izquierda, el depósito de aceite; de él sale el tubo, que sube 9,9°: 1 hPa son 68 mm de tubo. Origen: el eje del trípode, en la mesa
const GM=new THREE.Group();SC.add(GM);const MAN=new Body(GM),MW=.250,MH=.1010,MD=.030,YPL=.1320,TI=9.9*DEG,HPA=.068027,XBU=-.0975,RBU=.0200,YBU=YPL+.0310,YL0=YBU+.0010,X0=-.0650,SF=.1716,RT=.0020,XNR=.1070;
const TUB=mul(MX(X0,YL0,0,0,0,TI)),UT=V3(Math.cos(TI),Math.sin(TI),0),enT=(s,v=0,z=0)=>V3(s,v,z).applyMatrix4(TUB); // s: metros desde el cero, a lo largo del tubo
const GPO=new THREE.Group(),POM=new Body(GPO); // pomo que fija la inclinación
const GTR=new THREE.Group();GM.add(GTR);GTR.position.z=-.0040;{const B=new Body(GTR);B.push(MX(0,.0092,0));tripodeL(B,0,0,Math.PI/2);B.pop();for(let i=0;i<3;i++){const a=Math.PI/2+i*2*Math.PI/3;B.add(lathe([[0,.0012],[.0158,.0012],[.0166,.0024],[.0166,.0092],[.0154,.0106],[0,.0106]],.0010,40),MTLP,MX(.112*Math.cos(a),0,-.112*Math.sin(a))).add(cyl(.0130,.0001,.0014,.0004,24),M.gom,MX(.112*Math.cos(a),0,-.112*Math.sin(a)))}B.done()}rodV(MAN,0,-.0040,.0240,YPL-.0300,.0050,MP.cro);
{// soporte de chapa negra: repisa, frente con la ventanilla del alcance, el pomo que fija la inclinación y el tornillo del otro lado
 const y0=YPL-.0520,z0=.0085,ho=(x,y,r)=>{const c=new THREE.Path();c.absarc(mm(x),mm(y),mm(r),0,2*Math.PI,true);return c},ran=new THREE.Path();ran.moveTo(mm(60),mm(8));ran.lineTo(mm(60),mm(20));ran.absarc(mm(63.2),mm(20),mm(3.2),Math.PI,0,true);ran.lineTo(mm(66.4),mm(8));ran.absarc(mm(63.2),mm(8),mm(3.2),0,-Math.PI,true);
 const f=[[-76,0],[76,0],[79,3],[79,51.6],[-79,51.6],[-79,3]];MAN.add(sheet(f,.0026,.0004,[ho(31,19,8.6),ho(44.5,34.5,6.6),ran]),M.las,MX(0,y0,z0)).add(rbox(.1580,.0026,.0270,.0006,.012),M.las,MX(0,YPL-.0015,-.0030)).add(rbox(.0240,.0310,.0194,.0016,.01),MP.pas,MX(0,YPL-.0178,-.0009));
 MAN.add(lathe([[.0069,-.0006],[.0069,0],[0,0]],.0001,44,{cell:.0011}),mat('#f4f3ee',.55,0,{dust:0,id:'alp'}),mul(MX(.0445,y0+.0345,z0+.0008),AZ));rotulo(MAN,.0132,.0132,18,(x,w,h)=>{x.fillStyle='#101214';TXT(x,'2',w/2,6.1,5.6,'center',700);TXT(x,'mbar',w/2,10.4,3.9,'center',700)},'alc',MX(.0445,y0+.0345,z0+.0009));
 GM.add(GPO);GPO.position.set(.0632,y0+.0305,z0);POM.add(lathe([[0,.0026],[.0062,.0026],[.0100,.0034],[.0106,.0044],[.0106,.0120],[.0098,.0130],[0,.0130]],.0006,56,{mod:KN(26,.05),r0:.0103}),M.gry,AZ).add(rbox(.0010,.0070,.0006,.0002,.01),M.wht,MX(0,.0045,.0130)).done();tornC(MAN,TZ(-.0690,y0+.0360,z0+.0026),.0052,'ran',M.nik,.6);
 for(const x of[-.0500,.0500])MAN.add(lathe([[0,YPL-.0010],[.0036,YPL-.0010],[.0036,YPL+.0008],[.0027,YPL+.0014],[.0027,YPL+.0116],[.0016,YPL+.0132],[0,YPL+.0134]],.0006,20,{cell:.0012}),GS.bla,MX(x,0,0)).add(cyl(.0042,YPL-.0062,YPL-.0028,.0006,20),M.nik,MX(x,0,0))}
// bloque: caras, cantos y lo que va dentro
wetMesh(GM,rbox(MW,MH,MD,.0012,.05,1),GLV({a:.008,e:.42,p:2.0,k:.85,col:'#c9dfe8'}),11).position.set(0,YPL+MH/2,0);
edgeBox(GM,MW-.0010,MH-.0010,MD-.0010,[0,YPL+MH/2,0],GLV({a:.16,e:.95,p:.8,k:1.2,col:'#b8ced6'}),.0010,10);
{// depósito y conductos taladrados en el bloque
 const c=[lathe([[RBU,-.0100],[RBU,.0100]],.0001,56,{cell:.05}).applyMatrix4(TZ(XBU,YBU,0)),lathe([[.0026,YBU+.0190],[.0026,YPL+MH-.0100]],.0001,20,{cell:.06}).applyMatrix4(MX(XBU,0,0)),lathe([[.0027,-.0132],[.0027,SF]],.0001,24,{cell:.06}).applyMatrix4(mul(TUB,AXX)),lathe([[.0026,YL0+SF*Math.sin(TI)-.0010],[.0026,YPL+MH-.0100]],.0001,20,{cell:.06}).applyMatrix4(MX(XNR,0,0))],S=juntaG(c);
 wetMesh(GM,S,GLV({a:.010,e:.62,p:1.7,k:.5,col:'#b9d2dc',side:THREE.BackSide}),1);wetMesh(GM,S,GLV({a:.010,e:.75,p:1.7,k:.95,col:'#b9d2dc'}),8);
 wetMesh(GM,juntaG([-.0100,.0100].map(z=>new THREE.TorusGeometry(RBU,.00045,6,48).translate(XBU,YBU,z))),VMZ({col:'#9fbfcd'}),7)}
// nivel de burbuja
{const x=-.0400,y=YPL+MH-.0190;MAN.add(rbox(.0480,.0260,.0150,.0010,.008),GS.bla,MX(x,y,-.0030)).add(rbox(.0300,.0100,.0006,.0002,.01),mat('#c8c5b4',.45,0,{id:'nvh'}),MX(x,y,.0046));const v=lathe([[0,-.0130],[.0034,-.0130],[.0038,-.0110],[.0040,0],[.0038,.0110],[.0034,.0130],[0,.0130]],.0012,24).applyMatrix4(mul(MX(x,y,.0072),AXX));MAN.add(lathe([[0,-.0120],[.0028,-.0120],[.0032,0],[.0028,.0120],[0,.0120]],.0010,20),mat('#d8a90f',.12,0,{id:'nvl'}),mul(MX(x,y,.0072),AXX));
 wetMesh(GM,v,GLV({a:.02,e:.7,p:1.9}),12)}
const BUR=wetMesh(GM,new THREE.SphereGeometry(1,20,12).scale(.0042,.0013,.0017),GLV({a:.55,e:.9,p:1.4,k:1.2,col:'#f6e7a8'}),13);BUR.position.set(-.0400,YPL+MH-.0190+.0018,.0088);
MAN.add(rbox(.0004,.0076,.0004,.0001,.01),M.blk2,MX(-.0458,YPL+MH-.0190,.0113)).add(rbox(.0004,.0076,.0004,.0001,.01),M.blk2,MX(-.0342,YPL+MH-.0190,.0113));
// boquillas de arriba y tornillo de limpieza del extremo del tubo
for(const x of[XBU,XNR])boquilla(MAN,MX(x,YPL+MH+.0040,0),.0230,.0032).add(cyl(.0066,YPL+MH-.0002,YPL+MH+.0046,.0005,6),M.nik,MX(x,0,0)).add(cyl(.0044,YPL+MH-.0110,YPL+MH-.0002,.0004,20,{cell:.0010}),M.bra,MX(x,0,0));
MAN.add(cyl(.0036,.0060,.0170,.0004,20,{cell:.0010}),M.bra,mul(MX(XNR,YL0+SF*Math.sin(TI)+.0020,0),AXX)).add(lathe([[0,.0181],[.0054,.0181],[.0060,.0189],[.0060,.0229],[.0052,.0239],[0,.0239]],.0006,34),M.gom,mul(MX(XNR,YL0+SF*Math.sin(TI)+.0020,0),AXX));
/* ----- la regleta blanca con la escala: 20 divisiones y dos numeraciones, cada una de un color, como en el aparato: la negra, pegada a las rayas, para el alcance de 2 mbar (0,1 mbar por división), y la roja, más arriba, para el de 4, con el tubo más empinado. Cada una acaba con su unidad. Se dibuja en la propia superficie, nítida a cualquier distancia ----- */
const ESA=.0757,ESB=.0063,ESH=.0139,ESW=.1726,ENG='#0c0d10',ERO='#b3161b',REG=mat('#f1f1ec',.60,0,{cloud:.10,dust:0,id:'esg',uniforms:uD,head:GLSL_NUM,frag:`if(vON.z>.7){vec2 p=vec2(vOP.x+${ESA.toFixed(4)},vOP.y+${ESB.toFixed(4)})*1000.,fw=fwidth(p);float px=max(max(fw.x,fw.y),1e-4),H=${(HPA*1000).toFixed(3)},on=step(-.3,p.x)*step(p.x,2.*H+.3)*step(3.0,p.y);
 float g=.80*px,t=tick(p.x,H*.1,max(.17,g),px)*step(p.y,5.7)*clamp((H*.1/px-1.6)/1.4,0.,1.);t=max(t,tick(p.x,H*.5,max(.20,g),px)*step(p.y,7.0));t=max(t,tick(p.x,H,max(.26,g*1.15),px)*step(p.y,7.8));t*=on;
 // números: 0, 1 y 2, en negro, abajo; 2 y 4, en rojo, arriba
 float k=floor(p.x/H+.5),X=p.x-k*H,h=5.3,m=4.8,a=(p.y-8.0)/h,b=(p.y-13.9)/m,ok=step(-.5,k)*step(k,2.5)*clamp((h/px-1.6)/1.6,0.,1.);a=a<0.||a>1.?-1.:a;b=b<0.||b>1.?-1.:b;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${lin(ENG).toArray().map(v=>v.toFixed(4)).join(',')}),max(t,glyph(vec2(X/h+.3335,a),k)*ok));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${lin(ERO).toArray().map(v=>v.toFixed(4)).join(',')}),glyph(vec2(X/m+.3335,b),2.*k)*step(.5,k)*ok);}`});
{const g=new THREE.Group(),B=new Body(g),ho=(x,y,r)=>{const c=new THREE.Path();c.absarc(mm(x),mm(y),mm(r),0,2*Math.PI,true);return c},w=ESW*500,l=ESH*1000,H=HPA*1000,x0=ESA*1000,y0=ESB*1000;GM.add(g);g.applyMatrix4(mul(TUB,MX(ESA,ESB,-.0050)));B.add(sheet(redU([[-w,-l],[w,-l],[w,l],[-w,l]],9,7),.0012,.0002,[ho(H*.76-x0,16.3-y0,2.8),ho(H*1.76-x0,16.3-y0,2.8)]).translate(0,0,-.0006),REG);B.done()}
for(const [y,h,c,k] of[[.00894,4.6,ENG,'n'],[.01475,4.2,ERO,'r']])rotulo(MAN,.0140,.0070,20,(x,w,l)=>{x.fillStyle=c;TXT(x,'mbar',.4,5,h,'left',600)},'hp'+k,mul(TUB,MX(2*HPA+.0024+.0070,y+.0015,-.0043))); // la línea de las letras, en y
rotulo(MAN,.0460,.0076,12,(x,w,h)=>{x.fillStyle='rgba(30,33,36,.85)';TXT(x,'Solo con su aceite especial',w-.6,3.0,2.7,'right',600);TXT(x,'ρ = 0,88 g/cm³',w-.6,6.6,2.7,'right',600)},'ace',MX(.0980,YPL+.0100,MD/2+.00012));
MAN.done();
/* ----- el aceite: rojo, en el depósito y en el tubo. uLv: altura a la que llega en el depósito ----- */
const uLv={value:YL0},ACE=mat('#8f0b10',.10,0,{id:'ace',nocast:true,uniforms:{uLv},dust:0,head:'uniform float uLv;',vhead:'',frag:'if(vOP.y>uLv)discard;{vec2 u=vOP.xy-vec2('+XBU.toFixed(5)+','+YBU.toFixed(5)+');float q=length(u)/'+RBU.toFixed(5)+',d=(uLv-vOP.y);diffuseColor.rgb*=mix(1.12,.50,smoothstep(.45,1.,q))*mix(1.,.72,smoothstep(0.,.018,d))*(1.+.55*(1.-smoothstep(0.,.0011,d)));}'}),AC2=mat('#8f0b10',.08,0,{id:'ac2',nocast:true,dust:0});
{const B=new Body(GM);B.add(lathe([[0,-.0094],[RBU-.0006,-.0094],[RBU-.0006,.0094],[0,.0094]],.0003,48,{cell:.005}),ACE,TZ(XBU,YBU,0));B.done()}
const GAS=new THREE.Group(),SUP=new Body(GAS);GM.add(GAS);SUP.add(rbox(2*(RBU-.0008),.0006,.0184,.0002,.004),AC2);SUP.done(); // superficie del aceite del depósito
const GCO=new THREE.Group(),COL=new Body(GCO);GM.add(GCO);GCO.applyMatrix4(mul(TUB,MX(-.0140,0,0)));COL.add(lathe([[0,0],[RT,0],[RT,1],[0,1]],.00001,24,{cell:.2}).applyMatrix4(AXX),AC2);COL.done();
const GME=new THREE.Group(),MEN=new Body(GME);GM.add(GME);GME.quaternion.setFromRotationMatrix(TUB);MEN.add(lathe([[0,-.0012],[RT,-.0012],[RT,.0000],[.0016,-.0003],[.0008,-.0009],[0,-.0010]],.00015,24,{cell:.001}).applyMatrix4(AXX),AC2);MEN.done(); // menisco
// pone el aceite a s metros del cero
const uSv=V3();function aceite(s){const L=Math.max(.0004,s+.0140),y=YL0-s*Math.PI*RT*RT/(2*RBU*.0188);uLv.value=y;GCO.scale.x=L;GME.position.copy(enT(s));const c=Math.sqrt(Math.max(1e-6,(RBU-.0006)**2-(y-YBU)**2));GAS.position.set(XBU,y-.0003,0);GAS.scale.x=c/(RBU-.0008)}

/* ================= estación meteorológica de sobremesa: presión y temperatura del laboratorio ================= */
// cifras: 'presión|unidad|temperatura|unidad|aviso|luz'
const EMD=new Disp(760,330,(x,w,h,s)=>{const [p,up,t,ut,av='',luz='0']=s.split('|'),g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,luz==='1'?'#d9f0c8':'#aeb6a2');g.addColorStop(1,luz==='1'?'#c0dfa6':'#9aa38c');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle=lcdInk;x.textBaseline='alphabetic';TXT(x,'PRESIÓN',26,44,30,'left',700);TXT(x,ut==='%'?'HUMEDAD':'TEMPERATURA',404,44,30,'left',700);if(av){TXT(x,av,350,300,28,'right',700);TXT(x,av,736,300,28,'right',700)}let k=2.95,W=seg7W(p)*k;seg7Text(x,20,84,p,k,lcdInk,lcdOff);TXT(x,up,av?100:20+W/2,300,52,'center',700);k=2.55;W=seg7W(t)*k;seg7Text(x,398,84,t,k,lcdInk,lcdOff);TXT(x,ut,av?456:398+W/2,300,52,'center',700);x.fillRect(378,20,3,h-40)});
function estacion(par){const W=.1300,H=.0800,D=.0200,T=mul(MX(0,.0001+(D-.0060)*Math.sin(.22)+.0060*(1-Math.cos(.22)),0),MX(0,0,0,-.22)),G=new THREE.Group(),B=new Body(G),O={B,G,te:[]};G.applyMatrix4(T);par.add(G);B.add(rbox(W,H,D,.0060,.010,4),GS.est,MX(0,H/2,-D/2)).add(rbox(W-.0140,.0520,.0016,.0006,.010),M.pla,MX(0,.0470,.0004));
 for(let i=0;i<4;i++){B.add(rbox(.0144,.0066,.0006,.0002,.006,1),M.pla,MX(-.0390+i*.0260,.0120,.0001));const g=new THREE.Group();G.add(g);const b=new Body(g,{mov:true});b.add(rbox(.0130,.0052,.0022,.0009,.004,3),M.gry,MX(-.0390+i*.0260,.0120,.0008)).done();O.te.push({B:b,g,z:0,t:0})}
 rotulo(B,W-.014,.0080,12,(x,w,h)=>{x.fillStyle='#33393e';x.textBaseline='alphabetic';['MODO','MÁX / MÍN','UNIDAD','LUZ'].forEach((t,i)=>TXT(x,t,w/2-39+26*i,5.6,2.6,'center',600))},'em',MX(0,.0180,.00022));
 B.add(rbox(.0560,.0380,.0010,.0004,.01),M.pla,MX(0,.0440,-D-.0002));for(const s of[-1,1])tornC(B,mul(MX(s*.0500,.0640,-D),MX(0,0,0,0,Math.PI),AZ),.0022,'cruz',M.nik,s);
 const a=V3(0,.0500,-D).applyMatrix4(T),b=V3(0,.0014,a.z-.0240),v=b.clone().sub(a),L=v.length();v.normalize();B.add(rbox(.0400,L,.0026,.0010,.012),GS.est,T.clone().invert().multiply(new THREE.Matrix4().makeBasis(V3(1,0,0),v.clone().negate(),V3().crossVectors(V3(1,0,0),v.clone().negate())).setPosition(a.clone().add(b).multiplyScalar(.5))));
 B.add(new THREE.PlaneGeometry(.1100,.0478,8,4),mat('#ffffff',.12,0,{map:EMD.t,nocast:true,dust:0,cloud:0,id:'pnl',after:'radiance*=.30;'}),MX(0,.0470,.00155));B.done();return O}

/* ================= pulsador, en su caja azul ================= */
// Una hembrilla a cada lado; el botón blanco, delante, cierra el contacto mientras se aprieta
const PK={W:.1160,H:.0305,D:.0860,x:.0505,p:[0,.0205],r:.0075};
function pulsadorG(par){const B=new Body(par),{W,H,D}=PK;B.add(rbox(W,H-.0014,D,.0018,.012,3),GS.caj,MX(0,(H+.0014)/2,0));for(const s of[-1,1])for(const t of[-1,1])B.add(cyl(.0045,0,.0024,.0005,18),M.gom,MX(s*(W/2-.010),0,t*(D/2-.010)));
 for(const s of[-1,1])sockL(B,MX(s*PK.x,H-.0001,0,-Math.PI/2),UNM.neg);B.add(ring(PK.r+.0004,PK.r+.0015,H-.0002,H+.0004,.0002,40),GS.caj,MX(PK.p[0],0,PK.p[1]));
 rotulo(B,W-.004,D-.004,11,(x,w,h)=>{const X=v=>w/2+v,Y=v=>h/2+v,L=(p,l)=>{x.lineWidth=l;x.beginPath();p.forEach((q,i)=>i?x.lineTo(X(q[0]),Y(q[1])):x.moveTo(X(q[0]),Y(q[1])));x.stroke()};x.strokeStyle=x.fillStyle='#eef0f2';x.lineCap='butt';
  // el símbolo: los dos conductores, el contacto abierto y su tecla
  L([[-45,0],[-12.6,0]],2.7);L([[12.6,0],[45,0]],2.7);x.lineWidth=1.2;for(const s of[-1,1]){x.beginPath();x.arc(X(s*10.6),Y(0),1.7,0,7);x.stroke()}L([[-8.9,-1.0],[6.6,-10.6]],2.5);L([[-1.2,-6.2],[-1.2,-10.4]],2.1);L([[-1.2,-12.2],[-1.2,-14.2]],2.1);L([[-1.2,-16.0],[-1.2,-20.4]],2.1);L([[-6.4,-21.4],[4.0,-21.4]],2.3);
  TXT(x,'PULSADOR',X(-54),Y(39.6),4.2,'left',700);TXT(x,'máx. 60 V⎓ / 25 V∼ / 2 A',X(54),Y(39.6),3.8,'right',600)},'pu',MX(0,H+.00012,0,-Math.PI/2));B.done();
 const g=new THREE.Group();par.add(g);const Q=new Body(g);Q.add(lathe([[0,-.0060],[PK.r,-.0060],[PK.r,.0032],[PK.r-.0009,.0040],[0,.0040]],.0010,44),GS.bla);Q.done();g.position.set(PK.p[0],H,PK.p[1]);return {B,g,Q,J:s=>MX(s*PK.x,H+.0017,0,-Math.PI/2)}}

/* ================= los aparatos, cada uno en su sitio ================= */
const GF=new THREE.Group(),GE=new THREE.Group(),GP=new THREE.Group(),GA=new THREE.Group(),GV=new THREE.Group(),GR=new THREE.Group();SC.add(GF,GE,GP,GA,GV,GR); // fuente, estación, pulsador, amperímetro, voltímetro y cronómetro
// el polímetro naranja mide la tensión, y el azul, la corriente. MV: 0 a 3, la fuente (tensión, corriente, puente y disyuntor); 4 a 6, el cronómetro
const YES=FUN.y0+FUN.H+.0001,DVO=new Disp(780,400,pintaL('#a9b09a','#959d85',true)),DAM=new Disp(780,416,pintaL('#a7ae98','#939b83',false));
const FUE=fuenteUni(GF,MV,0),EST=estacion(GE),PUL=pulsadorG(GP),AMP=polB(GA,DAM),VOL=polN(GV,DVO);
// el cronómetro va recostado en un taco de madera, con la pantalla hacia quien mide; su cordón, en la mesa. ALC: lo que se levanta
const ALC=.62,GRI=new THREE.Group();GR.add(GRI);const CRO=cronoA(GRI,null,MV,4);{const B=new Body(GR),h=.0220,c=Math.cos(ALC),s=Math.sin(ALC);
 // apoya el canto de abajo (z = 35 mm) en la mesa; el de arriba del taco lo sujeta por detrás
 GRI.rotation.x=ALC;GRI.position.set(0,.0350*s+.0003,.0350-.0350*c);const zt=.0350-h/Math.tan(ALC)-.0006;B.add(rbox(.0900,h-.0018,.0560,.0007,.010),GS.agl,MX(.004,(h-.0018)/2+.0001,zt-.0280)).add(rbox(.0902,.0016,.0562,.0004,.012),GS.mel,MX(.004,h-.0008,zt-.0280));
 correa(B,[[-7,36.4],[-8.4,40.5],[-20,44],[-34,42],[-46,33],[-52,20],[-51,6],[-58,2],[-64,9],[-65,22],[-59,37],[-44,49.5],[-26,54],[-10,52.5],[2,47],[7.6,40.5],[6.6,36.4]]);B.done()}enchufeM(1);
// [x, z, giro] de cada cosa, en apaisado (S) y en vertical (T). b: botella; k: giro de la llave de tres vías; ho: el brazo por el que sale la manguera; m: manómetro; mt: giro de su trípode; t: fuente; e: estación, encima de la fuente; i: pulsador; a, v: amperímetro y voltímetro; r: cronómetro
// en apaisado, todo en fila, para que nada tape a nada: amperímetro, manómetro, voltímetro, botella y fuente; delante, solo lo que es bajo
const LAY={S:{b:[.035,-.190,.21],k:.06,ho:-1,m:[-.340,-.080,0],mt:0,t:[.312,-.050,0],e:[0,-.0230],i:[.150,.140,0],a:[-.556,-.006,.38],v:[-.142,-.020,0],r:[.330,.195,-.08]},T:{b:[0,-.200,.21],k:.06,ho:-1,m:[-.262,-.245,0],mt:0,t:[.258,-.060,0],e:[0,-.0230],i:[.150,.165,0],a:[-.300,.205,.30],v:[-.185,.205,0],r:[.290,.200,-.06]}};
const MLA=(L,k)=>MX(L[k][0],k==='b'?YTA:0,L[k][1],0,L[k][2]);
/* ================= cables y manguera, en cada disposición ================= */
// las doce clavijas, dos por cable, cada una girada hacia donde va su cable. En cada electrodo, la del voltímetro va pegada a él, y encima, la del circuito; de pie, en el de la izquierda es al revés: así ningún cable cruza a otro al salir de ellos
const JCA=(S,F,G,I,MA,MV_,bo,sube)=>{const h=Math.PI/2,P=S?[-h,.55,-.5,0,0,-h,2.4,0,-.2,.25,-.35,0]:[-h,.55,-.8,0,0,-.7,2.95,0,-.1,.25,-.3,0],[ci,vo]=S?[sube(bo(-1)),bo(-1)]:[bo(-1),sube(bo(-1))],Q=[mul(F,FUE.J('jp')),sube(bo(1)),ci,mul(MA,AMP.J(1)),mul(MA,AMP.J(2)),mul(I,PUL.J(-1)),mul(I,PUL.J(1)),mul(F,FUE.J('jn')),bo(1),mul(MV_,VOL.J(3)),vo,mul(MV_,VOL.J(2))];return Q.map((m,i)=>[rol(m,P[i]),'rryyyyaarraa'[i]])};
// por dónde pasa cada cable: puntos [x, z] en la mesa o [x, altura, z]
const WCA={S:[
  [[.2240,.0300,.010],[.2060,.0080,.044],[.1830,.0030,.070],[.1580,.0045,.0795]],
  [[.020,.0040,.094],[-.040,.104],[-.160,.106],[-.320,.092],[-.440,.080],[-.5225,.0030,.0671],[-.5523,.0100,.0604]],
  [[-.5067,.0260,.0638],[-.4705,.0130,.0894],[-.420,.0040,.120],[-.340,.132],[-.160,.142],[-.030,.150],[.028,.0060,.150],[.062,.0300,.146]],
  [[.236,.0480,.100],[.250,.0220,.066],[.252,.0050,.040],[.250,.016]],
  [[.092,.0050,.028],[.066,.006],[.020,.000],[-.030,.012],[-.082,.0030,.034],[-.106,.0060,.040]],
  [[.020,.0050,.052],[-.020,.058],[-.070,.068],[-.110,.0030,.070],[-.1310,.0060,.052]]],
 T:[
  [[.1720,.0300,-.002],[.1650,.0080,.034],[.1460,.0030,.060],[.1230,.0045,.0695]],
  [[-.008,.0050,.062],[-.050,.078],[-.120,.090],[-.210,.096],[-.300,.100],[-.356,.122],[-.372,.180],[-.362,.245],[-.3282,.0040,.2803],[-.3079,.0130,.2710]],
  [[-.2686,.0260,.2713],[-.2326,.0130,.2910],[-.188,.0040,.311],[-.110,.314],[-.030,.296],[.030,.0060,.262],[.072,.0300,.214]],
  [[.2100,.0400,.110],[.2145,.0170,.080],[.2160,.0050,.054],[.2145,.030]],
  [[.080,.0050,.050],[.062,.105],[.028,.165],[-.020,.215],[-.068,.0040,.245],[-.109,.0075,.257],[-.137,.0110,.271]],
  [[.001,.0045,.096],[-.018,.125],[-.050,.169],[-.085,.213],[-.115,.248],[-.149,.0040,.275]]]};
const CAB={};for(const k of['S','T']){const L=LAY[k],S=k==='S',B=new Body(SC),O=CAB[k]={B,cu:[]},r=.0017,R=GS.rjo,A=GS.azu,Y=GS.ama,F=MLA(L,'t'),G=MLA(L,'b'),I=MLA(L,'i'),MA=MLA(L,'a'),MV_=MLA(L,'v'),q=(...a)=>a.map(p=>p.length===2?[p[0],r+.0002,p[1]]:p),
  bo=s=>mul(G,BNM(s),MX(0,0,BNL-.0004)),sube=m=>mul(m,MX(0,0,CLH)),J=JCA(S,F,G,I,MA,MV_,bo,sube);
 for(const [m,t] of J.map(e=>[e[0],{r:R,a:A,y:Y}[e[1]]]))clavL(B,m,t);
 const pon=(p,t,s,cor)=>{const c=relaja(new PathM(p,r+.0001),r,{s}),l=c.getLength();B.add(new THREE.TubeGeometry(c,Math.min(300,Math.round(l/.0054)),r,7,false),t);if(cor!==undefined)O.cu[cor]=c};
 const W=WCA[k];[[0,1,R,0],[2,3,Y,1],[4,5,Y,2],[6,7,A,3],[8,9,R],[10,11,A]].forEach(([a,b,t,c],n)=>pon([...sL(J[a][0]),...q(...W[n]),...inv(sL(J[b][0]))],t,.018,c));
 // red eléctrica de la fuente
 redM(B,mul(F,MX(.0620,FUN.y0+.0400,-FUN.D,0,Math.PI)),S?[[.2600,-.330],[.1200,-.410],[-.060,-.436]]:[[.206,-.340],[.090,-.420],[-.060,-.436]]);
 // manguera: del brazo de la llave a la boquilla del manómetro
 {const s=L.ho,K=mul(G,MX(0,YK,0,0,L.k-L.b[2])),M=MLA(L,'m'),a=EN(K,s*.0400,0,0),b=EN(K,s*.0560,0,0),c=EN(M,XBU,YPL+MH+.0060,0),n=[c[0]-b[0],c[2]-b[2]];
  const p=s<0?[a,b,EN(K,s*.0760,.0025,0),[b[0]+n[0]*.62,b[1]-.010,b[2]+n[1]*.62],[b[0]+n[0]*.90,b[1]-.055,b[2]+n[1]*.90],[c[0]+.0010,c[1]+.075,c[2]],[c[0],c[1]+.030,c[2]],[c[0],c[1]+.012,c[2]],c]:[a,b,EN(K,s*.0760,.0020,0),[b[0]+n[0]*.45,b[1]-.004,b[2]+n[1]*.45],[b[0]+n[0]*.80,b[1]-.040,b[2]+n[1]*.80],[b[0]+n[0]*.98,b[1]-.095,b[2]+n[1]*.98],[c[0],c[1]+.045,c[2]],[c[0],c[1]+.018,c[2]],c],h=relaja(new PathM(p,0),.0050,{libre:1,s:.030});B.add(new THREE.TubeGeometry(h,84,.0056,14,false),GS.man);O.ho=h}
 B.done();for(const q of B.casters)q.userData.noRf=true} // los cables, tan finos, no se notan en el reflejo de la mesa
movil(GKY,PUL.g,GCO,GME,GAS,GPO);
