/* ================= el sitio de cada cosa ================= */
// El montaje con el tubo de mercurio de la foto del 23 de marzo de 2023: la estufa, el aparato de control y el osciloscopio digital, uno al lado de otro, y el polímetro que pide la ficha. En el móvil de pie, en dos filas. [x, z, giro]
const LAY={S:{est:[-.372,-.150,.17],m1:[-.206,-.110,.08],uni:[-.020,-.120,.0],osc:[.286,-.062,-.24],rot:[-.022,.080]},T:{est:[-.168,-.150,.12],uni:[.074,-.140,-.05],m1:[-.200,.206,.14],osc:[.056,.215,-.05],rot:[-.004,.104]}},LY=()=>LAY[TALL?'T':'S'];
const enM=q=>MX(q[0],0,q[1],0,q[2]);
CLM.g=[M.gre,M.gre];CLM.h=[CU.neg,M.cgr]; // clavijas y cables verdes; coaxial gris
//@@FILE ../cua-fra/uni.js
//@@FILE ../cua-fra/est.js
/* ================= los aparatos, en su sitio ================= */
const UNI=controlIN(SC),EST=estufaIN(SC),OSD=osciDG(SC,OSL.pinta),M1=polim('TENSIÓN U_A_','ua',{col:'na'});
const ROT=(()=>{const g=new THREE.Group();SC.add(g);const B=new Body(g);rotMesa(B,0,0,0,'TENSIÓN U_A_','entre los bornes A y K','ua');B.done();return g})();
/* ================= clavijas y cables ================= */
// De borne a borne, como en la foto. Al tubo: amarillo, el filamento, F; azul, el cátodo, K; rojo, la rejilla, A; coaxial negro, el colector, E. Al osciloscopio, con un adaptador de conector coaxial a dos hembrillas en cada canal: U_X, a la roja del canal 1, y U_Y, a la roja del canal 2; de la masa salen dos cables, uno enchufado encima del otro, a la negra de cada canal. Rojo y negro: el polímetro, enchufado encima de A y de K
const CLV={},CBC={S:{},T:{}},CBS={};CLM.n=[M.red,mat('#c9582a',.44,0,{id:'cna'})];
{const P=(B,m,c,a)=>clavA(B,m,c,a),U=new Body(UNI.g),E=new Body(EST.g),O=new Body(OSD.g),G=new Body(M1.G);
 CLV.uF=P(U,UNI.sk('F'),'y',-158);CLV.uK=P(U,UNI.sk('K'),'b',-146);CLV.uA=P(U,UNI.sk('A'),'r',-112);CLV.mA=P(U,CLV.uA.m,'r',-138);CLV.mK=P(U,CLV.uK.m,'k',-122);
 CLV.uX=P(U,UNI.sk('X'),'g',-72);CLV.uN=P(U,UNI.sk('N'),'k',-60);CLV.uM=P(U,CLV.uN.m,'k',-74);CLV.uY=P(U,UNI.sk('Y'),'n',-58);
 CLV.eF=P(E,EST.sk('F'),'y',-104);CLV.eK=P(E,EST.sk('K'),'b',-122);CLV.eA=P(E,EST.sk('A'),'r',-68);
 const co=(B,m,c)=>{bncPlug(B,m);return {p:V3(0,0,BNCL-.001).applyMatrix4(m),d:V3(0,0,1).transformDirection(m),c}};CLV.uE=co(U,unX(...USK.E,.0002),'k');CLV.eE=co(E,hoX(...HSK.E,.0210),'k');
 const a1=adapBN(O,OSD.sk(0),180),a2=adapBN(O,OSD.sk(1),180);CLV.oX=P(O,a1.r,'g',24);CLV.oN=P(O,a1.k,'k',54);CLV.oY=P(O,a2.r,'n',66);CLV.oM=P(O,a2.k,'k',80); // el adaptador va girado media vuelta: la hembrilla roja, a la izquierda, como en la foto
 CLV.V=P(G,M1.jack('V'),'r',-72);CLV.C=P(G,M1.jack('COM'),'k',-104);for(const b of[U,E,O,G])b.done()}
function cables(k){const l=LAY[k],X={U:enM(l.uni),E:enM(l.est),O:enM(l.osc),G:enM(l.m1)},K=(m,c)=>enMar(X[m],CLV[c]),H=[],B=new Body(SC),C=CBC[k],T=(n,a,z,v,o)=>{C[n]=cuTub(B,cuCab(a,z,v,o,H),CLM[a.c][1])},V=L=>L.map(q=>q.length===2?[q[0],q[1]+l.uni[1]]:[q[0],q[1],q[2]+l.uni[1]]);
 if(k==='S'){ // las distancias al borde, desde el frente del aparato de control
  T('X',K('U','uX'),K('O','oX'),V([[.052,.066],[.100,.074],[.160,.090],[.212,.110]]));
  T('N',K('U','uN'),K('O','oN'),V([[.072,.084],[.120,.094],[.180,.112],[.232,.134]]));
  T('Y',K('U','uY'),K('O','oY'),V([[.084,.104],[.135,.116],[.195,.134],[.252,.154]]));
  T('M',K('U','uM'),K('O','oM'),V([[.076,.128],[.135,.142],[.205,.160],[.276,.172]]));
  T('m2',K('U','mK'),K('G','C'),V([[-.112,.078],[-.150,.094],[-.186,.084]]));
  T('m1',K('U','mA'),K('G','V'),V([[-.046,.092],[-.110,.108],[-.158,.088]]));
  T('K',K('U','uK'),K('E','eK'),V([[-.118,.108],[-.190,.126],[-.290,.116],[-.340,.030,.078]]));
  T('F',K('U','uF'),K('E','eF'),V([[-.126,.120],[-.200,.142],[-.310,.134],[-.378,.030,.088]]));
  T('A',K('U','uA'),K('E','eA'),V([[-.040,.130],[-.130,.162],[-.250,.156],[-.306,.034,.106],[-.316,.110,.072]]));
  T('E',K('U','uE'),K('E','eE'),V([[.018,.030,.110],[-.010,.156],[-.110,.184],[-.270,.184],[-.396,.156],[-.456,.030,.090],[-.462,.140,.046],[-.414,.250,.042]]),{r:.0028,s:.030});
 }else{ // de pie: detrás, la estufa y el aparato de control; delante, el polímetro y el osciloscopio, que así se ve grande. Los del osciloscopio lo rodean por la derecha
  T('X',K('U','uX'),K('O','oX'),[[.150,-.062],[.196,-.040],[.222,.010],[.228,.090],[.226,.180],[.208,.262],[.150,.304],[.070,.312]]);
  T('N',K('U','uN'),K('O','oN'),[[.176,-.066],[.212,-.040],[.234,.014],[.239,.090],[.237,.180],[.220,.270],[.160,.316],[.090,.326]]);
  T('Y',K('U','uY'),K('O','oY'),[[.196,-.068],[.226,-.042],[.246,.014],[.250,.090],[.248,.182],[.230,.280],[.172,.330],[.110,.338]]);
  T('M',K('U','uM'),K('O','oM'),[[.176,-.036],[.216,-.024],[.257,.020],[.261,.090],[.259,.184],[.240,.292],[.180,.344],[.128,.346]]);
  T('F',K('U','uF'),K('E','eF'),[[-.016,-.050],[-.080,-.038],[-.146,-.044],[-.192,.030,-.070]]);
  T('K',K('U','uK'),K('E','eK'),[[-.014,-.066],[-.066,-.060],[-.112,-.066],[-.146,.030,-.084]]);
  T('A',K('U','uA'),K('E','eA'),[[.056,-.030],[-.014,-.014],[-.078,-.026],[-.108,.034,-.060],[-.116,.110,-.080]]);
  T('E',K('U','uE'),K('E','eE'),[[.096,-.004],[.026,.016],[-.090,.022],[-.196,.012],[-.258,.030,-.030],[-.262,.140,-.054],[-.212,.250,-.062]],{r:.0028,s:.030});
  T('m2',K('U','mK'),K('G','C'),[[-.036,-.020],[-.082,.040],[-.110,.130],[-.122,.230],[-.146,.276],[-.180,.284]]);T('m1',K('U','mA'),K('G','V'),[[.036,-.004],[-.030,.030],[-.086,.090],[-.108,.170],[-.112,.232],[-.132,.268],[-.154,.274]]);
 }
 // cables de red, por detrás; el del osciloscopio sale de su costado izquierdo
 const at=(m,a,b,d,v)=>cuCabRed(B,mul(m,MX(a,b,d,0,Math.PI)),v),zr=k==='S'?-.694:-.692;at(X.U,-.060,UN.Y+.034,-UN.D,k==='S'?[[-.080,-.380],[-.070,-.540],[-.074,zr]]:[[.040,-.400],[.034,-.540],[.030,zr]]);at(X.E,-.046,HO.F+.026,-HO.D+.002,k==='S'?[[-.390,-.420],[-.380,-.560],[-.384,zr]]:[[-.190,-.480],[-.196,zr]]);cuCabRed(B,mul(X.O,OSD.red),k==='S'?[[.092,-.250],[.120,-.400],[.136,-.560],[.134,-.694]]:[[-.112,.150],[-.066,.080],[-.054,-.080],[-.050,-.300],[-.050,-.500],[-.052,-.692]]);
 B.done();sinTocar(B);B.g.visible=false;CBS[k]=B}
for(const k of['S','T'])cables(k);
