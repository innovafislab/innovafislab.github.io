/* ================= materiales de esta práctica ================= */
const MT={
 al:torneado('al','#c6ccd4',.19,'vec3(.86,.88,.90)',{pie:1}),cu:torneado('cu','#e9b299',.17,'vec3(.82,.66,.56)',{pie:1}),
 nai:mat('#eceae0',.46,0,{grain:.000010,gs:.010,cloud:.14,id:'nai'}),epo:mat('#1b1c1f',.58,0,{grain:.000030,gs:.006,cloud:.2,scr:.2,id:'epo'}),rsi:mat('#6fa3c4',.36,0,{cloud:.12,id:'rsi',frag:'{float x=vOP.x*1000.;float k=0.;for(int i=0;i<4;i++)k=max(k,1.-smoothstep(.20,.26,abs(x-('+(-12-1.35).toFixed(2)+'+float(i)*.85+step(2.5,float(i))*.3))));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.030,.022),k);}'}),blo:mat('#17181a',.46,0,{grain:.000030,gs:.014,cloud:.2,scr:.35,wear:.3,wcol:'#55585c',id:'blo'}),
 crj:mat('#a81a22',.42,0,{cloud:.12,id:'crj'}),caz:mat('#1f55a8',.42,0,{cloud:.12,id:'caz'}),cne:mat('#1a1b1d',.45,0,{cloud:.12,id:'cne'})};
const MV=movs(6);

/* ================= los aparatos, cada uno en su grupo ================= */
const GF=new THREE.Group(),GP=new THREE.Group(),GC=new THREE.Group(),GD=new THREE.Group();SC.add(GF,GP,GC,GD); // fuente, polímetro, cilindro conectado, el otro cilindro
const FUE=fuenteB(GF,MV,0),POL=polimG(GP,12,'t');

/* ----- cilindros de 48 mm de diámetro y 50 de alto. Arriba, un collar con el prisionero que aprieta la sonda; abajo, una pestaña. En la tapa, el calefactor: un transistor de potencia, sujeto por su lengüeta a la hembrilla del +, y una resistencia azul que lo une a la del −, que está aislada del metal por una arandela de nailon ----- */
const CYH=.0500,CYR=.0240,XCH=-.0120,HEM=[[XCH,-.0093],[XCH,.0107]],YHE=CYH+.0064; // HEM: hembrillas de 2 mm del − y del +, en [x, z]; YHE: la altura de su boca
const G_CIL=lathe([[0,.0002],[.0232,.0002],[CYR,.0010],[CYR,.0052],[.0223,.0069],[.0223,.0313],[CYR,.0334],[CYR,.0491],[.0232,CYH],[.0036,CYH],[.0036,.0160],[0,.0160]],.0004,88,{cell:.0065});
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
/* ----- cabezal del termopar: barra negra que apoya en el cilindro, con la sonda dentro del agujero y un tornillo que la sujeta al borde ----- */
const CABZ=new Body(GC),BY=CYH+.0002,BJX=[.0140,.0330];
CABZ.add(rbox(.0530,.0145,.0165,.0016,.008,2),MT.blo,MX(.0215,BY+.00725,0)).add(cyl(.0032,.0170,BY+.002,.0006,24),M.alu).add(rbox(.0060,.0150,.0140,.0012,.006),MT.blo,MX(.0290,BY-.0060,0)).add(cyl(.0020,-.0010,.0120,.0003,16),M.nik,MX(.0252,BY-.0072,0,0,0,-Math.PI/2)).add(lathe([[0,.0098],[.0056,.0098],[.0060,.0108],[.0060,.0190],[.0052,.0200],[0,.0200]],.0006,40,{mod:KN(18,.05),r0:.0058}),M.pla,MX(.0250,BY-.0072,0,0,0,-Math.PI/2));
for(const x of BJX)sockAt(CABZ,MX(x,BY+.0144,0,-Math.PI/2),M.pla);
rotulo(CABZ,.0110,.0110,16,(x,w,h)=>{x.fillStyle='#d8dadb';x.textBaseline='middle';TXT(x,'K',w/2,h/2,5,'center',700)},'tk',MX(.0018,BY+.01458,0,-Math.PI/2));
// clavijas de 4 mm, en el cabezal, y de 2 mm, en el calefactor: cuerpo cuadrado con otra hembrilla encima y, a un lado, el brazo por el que sale el cable. Origen: la boca de la hembrilla; y, hacia arriba
const BRA=[-.0022,.0042,-.0076,.0222],G_CL2=(()=>{const [a,b,c,d]=BRA,t=Math.atan2(a-c,d-b),L=Math.hypot(c-a,d-b);return juntaG([cyl(.0024,.0001,.0012,.0002,16),rbox(.0060,.0158,.0062,.0010,.006,2).translate(0,.0089,0),lathe([[0,0],[.0026,0],[.0027,.0060],[.0018,L],[0,L]],.0006,16).applyMatrix4(MX(a,b,0,0,0,t)),rbox(.0040,.0090,.0030,.0006,.006,1).translate(-.0034,.0074,0)])})();
plugAt(CABZ,MX(BJX[0],BY+.0156,0,-Math.PI/2),M.red);plugAt(CABZ,MX(BJX[1],BY+.0156,0,-Math.PI/2),M.pla);HEM.forEach(([x,z],i)=>{const m=MX(x,YHE,z);CABZ.add(G_CL2,i?MT.crj:MT.caz,m).add(lathe([[.0014,.01684],[0,.01684]],.0001,12),M.blk2,m)});CABZ.done();
// clavijas en la fuente y en el polímetro
{const B=new Body(GF);clavL(B,FUE.J(0),MT.caz);clavL(B,FUE.J(2),MT.crj);B.done();const P=new Body(GP);plugAt(P,POL.J(2),M.red);plugAt(P,POL.J(3),M.pla);P.done()}
enchufeM();

/* ================= dos disposiciones y sus cables ================= */
// [x, z, giro] de la fuente (f), el polímetro (p), el cilindro conectado (c), el otro (d) y el cronómetro (r); a: por dónde van en la mesa los cables del − y del +, que se cruzan una vez, el rojo por encima
const LAY=[{f:[-.110,-.045,.16],p:[.150,-.040,-.18],c:[.066,.095,-.10],d:[.026,-.030,.4],r:[-.094,.150,.06],
  a:[[[-.150,.032],[-.126,.050],[-.080,.064],[-.036,.073],[-.004,.079]],[[-.119,.0028,.022],[-.113,.0064,.050],[-.098,.0028,.077],[-.056,.093],[-.012,.106],[.010,.111]]],n:[[-.160,-.270]]},
 {f:[-.080,-.080,.12],p:[.122,-.095,-.16],c:[.074,.090,-.10],d:[.018,.020,.4],r:[-.076,.156,.06],
  a:[[[-.124,-.010],[-.100,.016],[-.066,.038],[-.024,.058],[.006,.069]],[[-.091,.0028,-.012],[-.085,.0064,.022],[-.072,.0028,.052],[-.038,.078],[.000,.098],[.018,.106]]],n:[[-.140,-.285]]}];
const MLA=(o,k)=>MX(o[k][0],0,o[k][1],0,o[k][2]);
const CAB=LAY.map(o=>{const B=new Body(SC),F=MLA(o,'f'),P=MLA(o,'p'),C=MLA(o,'c'),r=.0015,O={B,cu:[]};
 // de la fuente al calefactor: i = 0, azul, al polo negativo; 1, rojo
 [0,1].forEach(i=>{const [hx,hz]=HEM[i],[a,b,c0,d]=BRA,l=Math.hypot(c0-a,d-b),u=(c0-a)/l,v=(d-b)/l,E=(k,z)=>EN(C,hx+c0+u*k,YHE+d+v*k,hz*z),p=[...sL(mul(F,FUE.J(i*2))),...o.a[i].map(q=>q.length===2?[q[0],r+.0002,q[1]]:q),EN(C,hx-.0420,.0220,hz*1.9),EN(C,hx-.0370,YHE+.0060,hz*1.7),EN(C,hx-.0270,YHE+.0320,hz*1.4),EN(C,hx-.0165,YHE+.0400,hz*1.15),E(.0090,1),E(.0020,1),E(-.0020,1)],c=relaja(new PathM(p,r+.0001),r,{s:.020}),L=c.getLength();B.add(new THREE.TubeGeometry(c,Math.min(560,Math.round(L/.0020)),r,12,false),i?MT.crj:MT.caz);O.cu.push(c)});
 // del cabezal al polímetro
 [0,1].forEach(i=>{const J=mul(P,POL.J(i?3:2)),x=BJX[i],y=BY+.0156+PLUGL,p=[EN(C,x,y-.002,0),EN(C,x,y+.0100,0),EN(C,x+.0100,y+.0280,-.0030),EN(C,x+.0340,y+.0300,-.0060-.004*i),EN(J,-.0100,.0230,PLUGL+.0440),EN(J,-.0010,.0030,PLUGL+.0220),EN(J,0,0,PLUGL+.0080),EN(J,0,0,PLUGL-.002)];cableAt(B,p,i?MT.cne:MT.crj,.0018,{s:.016})});
 redM(B,mul(F,MX(.0420,FBK.y0+.0380,-FBK.D,0,Math.PI)),o.n);B.done();return O});
const GR=new THREE.Group();SC.add(GR);const CRO=cronoA(GR,CORD,MV,4);
