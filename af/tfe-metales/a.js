/* ================= materiales de esta práctica ================= */
const MT={
 al:torneado('al','#c6ccd4',.19,'vec3(.86,.88,.90)',{pie:1}),cu:torneado('cu','#e9b299',.17,'vec3(.82,.66,.56)',{pie:1}),
 ais:mat('#8d9296',.55,0,{cloud:.2,id:'ais'}),blo:mat('#17181a',.46,0,{grain:.000030,gs:.014,cloud:.2,scr:.35,wear:.3,wcol:'#55585c',id:'blo'}),
 crj:mat('#a81a22',.42,0,{cloud:.12,id:'crj'}),caz:mat('#1f55a8',.42,0,{cloud:.12,id:'caz'}),cne:mat('#1a1b1d',.45,0,{cloud:.12,id:'cne'})};
const MV=movs(4);

/* ================= los aparatos, cada uno en su grupo ================= */
const GF=new THREE.Group(),GP=new THREE.Group(),GC=new THREE.Group(),GD=new THREE.Group();SC.add(GF,GP,GC,GD); // fuente, polímetro, cilindro conectado, el otro cilindro
const FUE=fuenteB(GF,MV,0),POL=polimG(GP,12,'t');

/* ----- cilindros: 48 mm de diámetro y 50 de alto, con la resistencia dentro. Arriba, el agujero de la sonda y las dos hembrillas de 2 mm de la resistencia; la del polo positivo va aislada ----- */
const CYH=.0500,CYR=.0240,HEM=[[-.0135,.0062],[-.0135,-.0062]];
const G_CIL=lathe([[0,.0002],[.0232,.0002],[CYR,.0010],[CYR,.0070],[.0229,.0078],[.0229,.0402],[CYR,.0410],[CYR,.0490],[.0233,CYH],[.0036,CYH],[.0036,.0160],[0,.0160]],.0005,88,{cell:.0065});
const cil=(par,m)=>{const B=new Body(par);B.add(G_CIL,m);HEM.forEach(([x,z],i)=>{if(i)B.add(cyl(.0046,CYH-.0010,CYH+.0004,.0002,28),MT.ais,MX(x,0,z));B.add(ring(.0010,.0021,CYH-.0010,CYH+.0009,.0002,20),M.nik,MX(x,0,z)).add(lathe([[.0011,CYH+.0006],[0,CYH+.0006]],.0001,14),M.blk2,MX(x,0,z))});B.done();return B};
// los dos cilindros, en los dos sitios: solo se ve en cada uno el que toca. CIL[metal][sitio]
const CIL=[MT.al,MT.cu].map(m=>[cil(GC,m),cil(GD,m)]);
/* ----- cabezal del termopar: barra negra que apoya en el cilindro, con la sonda dentro del agujero y un tornillo que la sujeta al borde ----- */
const CABZ=new Body(GC),BY=CYH+.0002,BJX=[.0140,.0330];
CABZ.add(rbox(.0560,.0145,.0165,.0016,.008,2),MT.blo,MX(.0200,BY+.00725,0)).add(cyl(.0032,.0170,BY+.002,.0006,24),M.alu).add(rbox(.0060,.0150,.0140,.0012,.006),MT.blo,MX(.0290,BY-.0060,0)).add(cyl(.0020,-.0010,.0120,.0003,16),M.nik,MX(.0252,BY-.0072,0,0,0,-Math.PI/2)).add(lathe([[0,.0098],[.0056,.0098],[.0060,.0108],[.0060,.0190],[.0052,.0200],[0,.0200]],.0006,40,{mod:KN(18,.05),r0:.0058}),M.pla,MX(.0250,BY-.0072,0,0,0,-Math.PI/2));
for(const x of BJX)sockAt(CABZ,MX(x,BY+.0144,0,-Math.PI/2),M.pla);
rotulo(CABZ,.0110,.0110,16,(x,w,h)=>{x.fillStyle='#d8dadb';x.textBaseline='middle';TXT(x,'K',w/2,h/2,5,'center',700)},'tk',MX(-.0010,BY+.01458,0,-Math.PI/2));
// clavijas: las de 4 mm, en el cabezal, y las de 2 mm, en la resistencia
const G_CL2=lathe([[0,0],[.0025,0],[.0028,.0008],[.0028,.0120],[.0023,.0135],[.0021,.0190],[.0017,.0225],[0,.0225]],.0004,22);
plugAt(CABZ,MX(BJX[0],BY+.0156,0,-Math.PI/2),M.red);plugAt(CABZ,MX(BJX[1],BY+.0156,0,-Math.PI/2),M.pla);HEM.forEach(([x,z],i)=>CABZ.add(G_CL2,i?M.red:M.blu,MX(x,CYH+.0010,z)));CABZ.done();
// clavijas en la fuente y en el polímetro
{const B=new Body(GF);plugAt(B,FUE.J(0),M.blu);plugAt(B,FUE.J(2),M.red);B.done();const P=new Body(GP);plugAt(P,POL.J(2),M.red);plugAt(P,POL.J(3),M.pla);P.done()}
enchufeM();

/* ================= dos disposiciones y sus cables ================= */
// [x, z, giro] de la fuente (f), el polímetro (p), el cilindro conectado (c), el otro (d) y el cronómetro (r)
const LAY=[{f:[-.110,-.045,.16],p:[.150,-.040,-.18],c:[.066,.095,-.10],d:[.026,-.030,.4],r:[-.094,.140,.06],
  a:[[[-.143,.050],[-.110,.068],[-.058,.078],[-.014,.090]],[[-.095,.040],[-.062,.054],[-.034,.062],[-.010,.069]]],n:[[-.160,-.270]]},
 {f:[-.080,-.080,.12],p:[.122,-.095,-.16],c:[.074,.090,-.10],d:[.018,.020,.4],r:[-.076,.150,.06],
  a:[[[-.112,.020],[-.086,.052],[-.044,.076],[-.006,.086]],[[-.066,.008],[-.042,.034],[-.020,.052],[.000,.064]]],n:[[-.140,-.285]]}];
const EN=(m,x,y,z)=>{const v=V3(x,y,z).applyMatrix4(m);return [v.x,v.y,v.z]},MLA=(o,k)=>MX(o[k][0],0,o[k][1],0,o[k][2]);
const CAB=LAY.map(o=>{const B=new Body(SC),F=MLA(o,'f'),P=MLA(o,'p'),C=MLA(o,'c'),r=.0015,O={B,cu:[]};
 // de la fuente a la resistencia: i = 0, azul, al polo negativo; 1, rojo
 [0,1].forEach(i=>{const J=mul(F,FUE.J(i*2)),[hx,hz]=HEM[i],t=CYH+.0235,p=[EN(J,0,0,PLUGL-.002),EN(J,0,-.0006,PLUGL+.012),EN(J,0,-.0120,PLUGL+.026),...o.a[i].map(q=>[q[0],r+.0002,q[1]]),EN(C,hx-.0460,.0260,hz*1.8),EN(C,hx-.0300,t+.0010,hz*1.5),EN(C,hx-.0130,t+.0240,hz*1.2),EN(C,hx-.0010,t+.0200,hz),EN(C,hx,t+.0080,hz),EN(C,hx,t-.002,hz)],c=relaja(new PathM(p,r+.0001),r,{s:.022}),L=c.getLength();B.add(new THREE.TubeGeometry(c,Math.min(420,Math.round(L/.0034)),r,10,false),i?MT.crj:MT.caz);O.cu.push(c)});
 // del cabezal al polímetro
 [0,1].forEach(i=>{const J=mul(P,POL.J(i?3:2)),x=BJX[i],y=BY+.0156+PLUGL,p=[EN(C,x,y-.002,0),EN(C,x,y+.0100,0),EN(C,x+.0100,y+.0280,-.0030),EN(C,x+.0340,y+.0300,-.0060-.004*i),EN(J,-.0100,.0230,PLUGL+.0440),EN(J,-.0010,.0030,PLUGL+.0220),EN(J,0,0,PLUGL+.0080),EN(J,0,0,PLUGL-.002)];cableAt(B,p,i?MT.cne:MT.crj,.0018,{s:.016})});
 redM(B,mul(F,MX(.0420,FBK.y0+.0380,-FBK.D,0,Math.PI)),o.n);B.done();return O});
const STW=stopwatch(MX(0,0,0));SC.remove(STW.B.g);const GR=new THREE.Group();SC.add(GR);GR.add(STW.B.g);
