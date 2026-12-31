/* ================= materiales de esta práctica ================= */
const MT={
 al:torneado('al','#ced3d9',.17,'vec3(.88,.90,.92)',{pie:1,man:.6,sat:.12,ani:.065}),cu:torneado('cu','#eeb698',.15,'vec3(.80,.62,.50)',{pie:1,man:.5,sat:.10,ani:.060}),
 nai:mat('#eceae0',.46,0,{grain:.000010,gs:.010,cloud:.14,id:'nai'}),epo:mat('#1b1c1f',.58,0,{grain:.000030,gs:.006,cloud:.2,scr:.2,id:'epo'}),rsi:mat('#6fa3c4',.36,0,{cloud:.12,id:'rsi',frag:'{float x=vOP.x*1000.;float k=0.;for(int i=0;i<4;i++)k=max(k,1.-smoothstep(.20,.26,abs(x-('+(-12-1.35).toFixed(2)+'+float(i)*.85+step(2.5,float(i))*.3))));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.030,.022),k);}'}),man:mat('#232528',.58,0,{grain:.000040,gs:.0060,cloud:.2,scr:.25,wear:.25,wcol:'#5b5e62',dust:.05,id:'smg'}),kam:mat('#d8b21c',.46,0,{grain:.000016,gs:.0080,cloud:.14,scr:.18,wear:.18,wcol:'#efd978',dust:.03,id:'kam'}),
 crj:mat('#a81a22',.42,0,{cloud:.12,id:'crj'}),caz:mat('#1f55a8',.42,0,{cloud:.12,id:'caz'}),cne:mat('#1a1b1d',.45,0,{cloud:.12,id:'cne'})};
const MV=movs();

/* ================= los aparatos, cada uno en su grupo ================= */
const GF=new THREE.Group(),GP=new THREE.Group(),GC=new THREE.Group(),GD=new THREE.Group(),GR=new THREE.Group();SC.add(GF,GP,GC,GD,GR); // fuente, polímetro, cilindro conectado, el otro cilindro y cronómetro
// MV: 0 a 3, la fuente (corriente, ajuste fino, tensión, interruptor); 4 a 6, el cronómetro
const DTE=new Disp(780,400,pintaL('#a9b09a','#959d85',true)),FUE=fuenteB(GF,MV,0),POL=polN(GP,DTE),CRO=cronoT(GR,MV,4);

/* ----- cilindros de 48 mm de diámetro y 50 de alto. Arriba, un collar con el prisionero que aprieta la sonda; abajo, una pestaña. En la tapa, el calefactor: un transistor de potencia, sujeto por su lengüeta a la hembrilla del +, y una resistencia azul que lo une a la del −, que está aislada del metal por una arandela de nailon ----- */
const CYH=.0500,CYR=.0240,XCH=-.0120,HEM=[[XCH,-.0093],[XCH,.0107]],YHE=CYH+.0064; // HEM: hembrillas de 2 mm del − y del +, en [x, z]; YHE: la altura de su boca
const G_CIL=lathe([[0,.0002],[.0232,.0002],[CYR,.0010],[CYR,.0052],[.0223,.0069],[.0223,.0313],[CYR,.0334],[CYR,.0491],[.0232,CYH],[.0024,CYH],[.0021,CYH-.0004],[.0021,.0160],[0,.0160]],.0004,88,{cell:.0065});
const G_CAL=juntaG([rbox(.0100,.0044,.0092,.0005,.004,2).translate(XCH,CYH+.0025,.0025),lathe([[0,.0002],[.0007,.0002],[.0008,.0005]],.0001,14).translate(XCH-.0032,CYH+.0045,.0053)]); // cuerpo del transistor
const cil=(par,m)=>{const B=new Body(par),y=CYH,x=XCH;B.add(G_CIL,m);
 // prisionero de cabeza hueca, en el collar
 {const q=mul(MX(0,.0412,0,0,.44),AXX);B.add(ring(.0024,.0029,CYR-.0012,CYR+.00016,.0001,30),M.blk2,q).add(cyl(.0024,CYR-.0012,CYR+.00004,.0003,30),M.nik,q).add(cyl(.0013,CYR-.0008,CYR+.00010,.0001,6),M.blk2,q)}
 // transistor: lengüeta de metal, cuerpo negro y patillas; la resistencia
 B.add(rbox(.0100,.0013,.0070,.0003,.004,1),M.nik,MX(x,y+.00065,.0103)).add(G_CAL,MT.epo).add(rbox(.0094,.0011,.0092,.0002,.004,1),M.nik,MX(x,y+.00055,.0025));for(const d of[-.0025,0,.0025])B.add(rbox(.0008,.0005,.0030,.0001,.002,1),M.nik,MX(x+d,y+.0024,-.0034));
 B.add(lathe([[0,-.0032],[.0009,-.0031],[.0013,-.0024],[.0011,-.0012],[.0011,.0012],[.0013,.0024],[.0009,.0031],[0,.0032]],.0004,16,{cell:.0010}).applyMatrix4(AXX),MT.rsi,MX(x,y+.0036,-.0050)).add(tube([[x-.0030,y+.0036,-.0050],[x-.0044,y+.0036,-.0050],[x-.0050,y+.0032,-.0060],[x-.0036,y+.0030,-.0078]],.0003,20,6),M.nik).add(tube([[x+.0030,y+.0036,-.0050],[x+.0036,y+.0036,-.0048],[x+.0036,y+.0028,-.0040],[x+.0027,y+.0024,-.0036]],.0003,20,6),M.nik);
 // las dos hembrillas
 HEM.forEach(([a,b],i)=>{if(!i)B.add(lathe([[.0020,y+.0001],[.0066,y+.0001],[.0068,y+.0006],[.0062,y+.0014],[.0030,y+.0020],[.0020,y+.0020]],.0005,32),MT.nai,MX(a,0,b));else B.add(rbox(.0062,.0016,.0062,.0004,.003,1),M.nik,MX(a,y+.0020,b));B.add(lathe([[.0011,y+.0018],[.0032,y+.0018],[.0032,y+.0048],[.0026,y+.0052],[.0026,YHE],[.0011,YHE],[.0011,YHE-.0020]],.0003,34,{mod:KN(20,.04),r0:.0031}),M.nik,MX(a,0,b)).add(lathe([[.0012,YHE-.0016],[0,YHE-.0016]],.0001,10),M.blk2,MX(a,0,b))});B.done();return B};
// los dos cilindros, en los dos sitios: solo se ve en cada uno el que toca. CIL[metal][sitio]
const CIL=[MT.al,MT.cu].map(m=>[cil(GC,m),cil(GD,m)]);
/* ----- sonda del termopar: una varilla de acero de 3 mm, metida en el agujero y sujeta por el prisionero, con un mango delgado del que sale el cable ----- */
const SON_Y=[.0168,.0765,.1330],SONB=new Body(GC); // punta, pie del mango y su final
SONB.add(lathe([[0,SON_Y[0]],[.0009,SON_Y[0]],[.0015,SON_Y[0]+.0010],[.0015,SON_Y[1]+.0020],[0,SON_Y[1]+.0020]],.0003,24,{cell:.012}),M.ste).add(lathe([[.0014,SON_Y[1]-.0030],[.0026,SON_Y[1]-.0030],[.0028,SON_Y[1]],[.0014,SON_Y[1]]],.0003,28),M.nik)
 .add(lathe([[0,SON_Y[1]-.0002],[.0036,SON_Y[1]-.0002],[.0050,SON_Y[1]+.0040],[.0054,SON_Y[1]+.0130],[.0044,SON_Y[1]+.0300],[.0050,SON_Y[2]-.0070],[.0050,SON_Y[2]-.0014],[.0038,SON_Y[2]],[0,SON_Y[2]]],.0014,44,{cell:.004}),MT.man).add(lathe([[0,SON_Y[2]-.0010],[.0027,SON_Y[2]-.0010],[.0024,SON_Y[2]+.0060],[.0021,SON_Y[2]+.0110],[0,SON_Y[2]+.0110]],.0006,24),MT.man);
for(let i=0;i<5;i++)SONB.add(ring(.0040,.00545,SON_Y[1]+.0050+i*.0021,SON_Y[1]+.0062+i*.0021,.0004,40),MT.man);
rotuloC(SONB,.0046,.0056,.0052,26,(x,w,h)=>{x.fillStyle='#e6e4dc';x.textBaseline='middle';TXT(x,'K',w/2,h/2+.2,4.2,'center',800)},'sk',MX(0,SON_Y[1]+.0300,0,0,.15));
// clavijas de 2 mm del calefactor: cuerpo cuadrado con otra hembrilla encima y, a un lado, el brazo por el que sale el cable. Origen: la boca de la hembrilla; y, hacia arriba
const BRA=[-.0022,.0042,-.0076,.0222],G_CL2=(()=>{const [a,b,c,d]=BRA,t=Math.atan2(a-c,d-b),L=Math.hypot(c-a,d-b);return juntaG([cyl(.0024,.0001,.0012,.0002,16),rbox(.0060,.0158,.0062,.0010,.006,2).translate(0,.0089,0),lathe([[0,0],[.0026,0],[.0027,.0060],[.0018,L],[0,L]],.0006,16).applyMatrix4(MX(a,b,0,0,0,t)),rbox(.0040,.0090,.0030,.0006,.006,1).translate(-.0034,.0074,0)])})();
const CLA=new Body(GC);HEM.forEach(([x,z],i)=>{const m=MX(x,YHE,z);CLA.add(G_CL2,i?MT.crj:MT.caz,m).add(lathe([[.0014,.01684],[0,.01684]],.0001,12),M.blk2,m)});CLA.done();SONB.done();
// clavijas en la fuente, y en el polímetro el conector doble del termopar, amarillo, con sus dos patas en los bornes °C y COM. KEX: por dónde sale su cable
const KEX=[[0,-.0150,.0100],[0,-.0235,.0106]].map(q=>V3(...q)),TKO=mul(POL.T,MX(0,mm(POL.jx[1][1]),.0012)),TKB=new Body(GP);
{const B=new Body(GF);clavL(B,FUE.J(0),MT.caz);clavL(B,FUE.J(2),MT.crj);B.done();for(const x of[-.0095,.0095])TKB.add(lathe([[0,.0002],[.0052,.0002],[.0055,.0012],[.0055,.0044],[0,.0044]],.0005,28),MT.kam,mul(TKO,MX(x,0,0),AZ));
 TKB.add(rbox(.0330,.0158,.0148,.0030,.008,3),MT.kam,mul(TKO,MX(0,0,.0112))).add(lathe([[0,.0060],[.0044,.0070],[.0042,.0100],[.0032,.0150],[.0026,.0168],[0,.0168]],.0008,24),MT.kam,mul(TKO,MX(0,0,.0106),MX(0,0,0,0,0,Math.PI))).add(cyl(.0024,.0182,.0192,.0003,20),M.nik,mul(TKO,MX(0,-.0036,0),AZ));
 rotulo(TKB,.0290,.0110,14,(x,w,h)=>{x.fillStyle='#2a2412';x.textBaseline='middle';TXT(x,'+',w/2-9.5,h/2-1.2,5.2,'center',700);TXT(x,'−',w/2+9.5,h/2-1.2,5.2,'center',700);TXT(x,'TIPO K',w/2,h/2-2.4,2.7,'center',800)},'tk',mul(TKO,MX(0,0,.01872)));TKB.done()}
enchufeM();
/* ----- la balanza de bolsillo, en la que se pesan los dos cilindros antes de empezar. Aprecia 0,1 g ----- */
const BAL=balL(SC);BAL.g.userData.noFit=true;movil(GD);

/* ================= dos disposiciones y sus cables ================= */
// [x, z, giro] de la fuente (f), el polímetro (p), el cilindro conectado (c), el otro (d), el cronómetro (r) y la balanza (w); a: por dónde van en la mesa los cables del − y del +, que se cruzan una vez, el rojo por encima; k: el del termopar
const LAY=[{f:[-.152,-.050,.15],p:[.170,-.040,-.15],c:[.030,.000,-.10],d:[.104,.118,.4],r:[-.128,.142,.05],w:[.0040,.1310,.03],
  a:[[[-.196,.026],[-.170,.036],[-.118,.030],[-.070,.012],[-.040,-.002]],[[-.164,.0030,.018],[-.150,.0066,.032],[-.126,.0030,.046],[-.088,.042],[-.052,.0026,.026]]],
  k:[[.070,.1180,.012],[.098,.0420,.030],[.120,.0030,.046],[.145,.054],[.158,.0060,.036]],n:[[-.215,-.300]]},
 {f:[-.080,-.100,.12],p:[.128,-.095,-.14],c:[.018,.078,-.10],d:[.130,.062,.4],r:[-.088,.180,.05],w:[.0870,.1850,-.05],
  a:[[[-.124,-.026],[-.112,.004],[-.088,.040],[-.054,.060]],[[-.091,.0028,-.030],[-.084,.0034,.002],[-.072,.0078,.036],[-.063,.0078,.060],[-.053,.0050,.080]]],
  k:[[.052,.1180,.066],[.076,.0500,.036],[.090,.0030,.014],[.104,.002],[.117,.0060,-.012]],n:[[-.140,-.300]]}];
const MLA=(o,k)=>MX(o[k][0],0,o[k][1],0,o[k][2]);
const CAB=LAY.map(o=>{const B=new Body(SC),F=MLA(o,'f'),P=MLA(o,'p'),C=MLA(o,'c'),r=.0015,O={B,cu:[]};
 // de la fuente al calefactor: i = 0, azul, al polo negativo; 1, rojo
 [0,1].forEach(i=>{const [hx,hz]=HEM[i],[a,b,c0,d]=BRA,l=Math.hypot(c0-a,d-b),u=(c0-a)/l,v=(d-b)/l,E=(k,z)=>EN(C,hx+c0+u*k,YHE+d+v*k,hz*z),p=[...sL(mul(F,FUE.J(i*2))),...o.a[i].map(q=>q.length===2?[q[0],r+.0002,q[1]]:q),EN(C,hx-.0420,.0220,hz*1.9),EN(C,hx-.0370,YHE+.0060,hz*1.7),EN(C,hx-.0270,YHE+.0320,hz*1.4),EN(C,hx-.0165,YHE+.0400,hz*1.15),E(.0090,1),E(.0020,1),E(-.0020,1)],c=relaja(new PathM(p,r+.0001),r,{s:.020}),L=c.getLength();B.add(new THREE.TubeGeometry(c,Math.min(560,Math.round(L/.0020)),r,12,false),i?MT.crj:MT.caz);O.cu.push(c)});
 // del mango de la sonda al conector del polímetro
 {const K=mul(P,TKO),y=SON_Y[2]+.0110,e=q=>EN(K,q.x,q.y,q.z);cableAt(B,[EN(C,0,y-.0030,0),EN(C,0,y,0),EN(C,.0010,y+.0090,0),EN(C,.0110,y+.0190,.0010),...o.k.map(q=>q.length===2?[q[0],.0016,q[1]]:q),e(KEX[1]),e(KEX[0])],MT.cne,.0014,{s:.018})}
 redM(B,mul(F,MX(.0420,FBK.y0+.0380,-FBK.D,0,Math.PI)),o.n);B.done();return O});
