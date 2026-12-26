/* ================= el sitio de cada cosa ================= */
// Los mismos aparatos de las fotos de la ficha y del fabricante, uno al lado de otro, para que ninguno tape a otro: la estufa con el tubo, el polímetro, el aparato de control y el osciloscopio. En el móvil de pie, donde esa fila quedaría diminuta, en dos: delante van los más bajos. [x, z, giro]
const LAY={S:{est:[-.372,-.150,.17],m1:[-.206,-.110,.08],uni:[-.020,-.120,.0],osc:[.292,-.140,-.13],rot:[-.022,.080]},T:{est:[-.154,-.145,.13],osc:[.183,-.124,-.10],m1:[-.019,.116,-.05],uni:[.145,.232,-.10],rot:[-.034,.076]}},LY=()=>LAY[TALL?'T':'S'];
const enM=q=>MX(q[0],0,q[1],0,q[2]);
CLM.g=[M.gre,M.gre];CLM.h=[CU.neg,M.cgr]; // clavijas y cables verdes; coaxial gris
//@@FILE ../cua-fra/uni.js
//@@FILE ../cua-fra/est.js
/* ================= los aparatos, en su sitio ================= */
const UNI=controlIN(SC),EST=estufaIN(SC),OSC=osciIN(SC),M1=polim('TENSIÓN U_A_','ua',{col:'na'});
const ROT=(()=>{const g=new THREE.Group();SC.add(g);const B=new Body(g);rotMesa(B,0,0,0,'TENSIÓN U_A_','entre los bornes A y K','ua');B.done();return g})();
/* ================= clavijas y cables ================= */
// Amarillo y azul: el filamento, de F y K del aparato de control a F y K del tubo. Rojo: el ánodo, A. Coaxial negro: el colector, E. Al osciloscopio, con adaptadores de conector coaxial a hembrillas de 4 mm: verde, U_X, al canal 1; negro, la masa común; naranja, U_Y, al canal 2. Rojo y negro: el polímetro, enchufado encima de A y de K
const CLV={},CBC={S:{},T:{}},CBS={};CLM.n=[M.red,mat('#c9582a',.44,0,{id:'cna'})];
{const P=(B,m,c,a)=>clavA(B,m,c,a),U=new Body(UNI.g),E=new Body(EST.g),O=new Body(OSC.g),G=new Body(M1.G);
 CLV.uF=P(U,UNI.sk('F'),'y',-158);CLV.uK=P(U,UNI.sk('K'),'b',-146);CLV.uA=P(U,UNI.sk('A'),'r',-112);CLV.mA=P(U,CLV.uA.m,'r',-138);CLV.mK=P(U,CLV.uK.m,'k',-122);
 CLV.uX=P(U,UNI.sk('X'),'g',-78);CLV.uN=P(U,UNI.sk('N'),'k',-64);CLV.uY=P(U,UNI.sk('Y'),'n',-48);
 CLV.eF=P(E,EST.sk('F'),'y',-104);CLV.eK=P(E,EST.sk('K'),'b',-122);CLV.eA=P(E,EST.sk('A'),'r',-68);
 const co=(B,m,c)=>{bncPlug(B,m);return {p:V3(0,0,BNCL-.001).applyMatrix4(m),d:V3(0,0,1).transformDirection(m),c}};CLV.uE=co(U,unX(...USK.E,.0002),'k');CLV.eE=co(E,hoX(...HSK.E,.0210),'k');
 const a1=adapBN(O,OSC.sk(0)),a2=adapBN(O,OSC.sk(1));CLV.oX=P(O,a1.r,'g',-80);CLV.oN=P(O,a1.k,'k',-90);CLV.oY=P(O,a2.r,'n',-96);
 CLV.V=P(G,M1.jack('V'),'r',-72);CLV.C=P(G,M1.jack('COM'),'k',-104);for(const b of[U,E,O,G])b.done()}
function cables(k){const l=LAY[k],X={U:enM(l.uni),E:enM(l.est),O:enM(l.osc),G:enM(l.m1)},K=(m,c)=>enMar(X[m],CLV[c]),H=[],B=new Body(SC),C=CBC[k],T=(n,a,z,v,o)=>{C[n]=cuTub(B,cuCab(a,z,v,o,H),CLM[a.c][1])},V=L=>L.map(q=>q.length===2?[q[0],q[1]+l.uni[1]]:[q[0],q[1],q[2]+l.uni[1]]);
 if(k==='S'){ // las distancias al borde, desde el frente del aparato de control
  T('N',K('U','uN'),K('O','oN'),V([[.078,.092],[.160,.114],[.244,.132],[.286,.030,.116]]));
  T('X',K('U','uX'),K('O','oX'),V([[.056,.112],[.150,.136],[.262,.152],[.306,.030,.112]]));
  T('Y',K('U','uY'),K('O','oY'),V([[.098,.066],[.180,.074],[.300,.082],[.402,.090],[.424,.030,.082]]));
  T('m2',K('U','mK'),K('G','C'),V([[-.112,.078],[-.150,.094],[-.186,.084]]));
  T('m1',K('U','mA'),K('G','V'),V([[-.046,.092],[-.110,.108],[-.158,.088]]));
  T('K',K('U','uK'),K('E','eK'),V([[-.118,.108],[-.190,.126],[-.290,.116],[-.340,.030,.078]]));
  T('F',K('U','uF'),K('E','eF'),V([[-.126,.120],[-.200,.142],[-.310,.134],[-.378,.030,.088]]));
  T('A',K('U','uA'),K('E','eA'),V([[-.040,.130],[-.130,.162],[-.250,.156],[-.306,.034,.106],[-.316,.110,.072]]));
  T('E',K('U','uE'),K('E','eE'),V([[.018,.030,.110],[-.010,.156],[-.110,.184],[-.270,.184],[-.396,.156],[-.456,.030,.090],[-.462,.140,.046],[-.414,.250,.042]]),{r:.0028,s:.030});
 }else{ // de pie: los del tubo, por delante de la estufa y del polímetro; los del osciloscopio, por la derecha del aparato de control y por detrás
  T('N',K('U','uN'),K('O','oN'),[[.232,.302],[.270,.278],[.284,.215],[.288,.130],[.276,.062],[.232,.028],[.190,.018],[.177,.034,.000]]);
  T('X',K('U','uX'),K('O','oX'),[[.196,.312],[.245,.316],[.288,.284],[.298,.215],[.301,.120],[.286,.044],[.245,.010],[.212,.004],[.199,.034,-.006]]);
  T('Y',K('U','uY'),K('O','oY'),[[.254,.286],[.270,.240],[.274,.140],[.286,.070],[.310,.034],[.319,.034,.008]]);
  T('F',K('U','uF'),K('E','eF'),[[.024,.290],[-.022,.282],[-.092,.246],[-.148,.160],[-.168,.055],[-.184,.020,-.012],[-.186,.076,-.054]]);
  T('K',K('U','uK'),K('E','eK'),[[.028,.272],[-.014,.265],[-.082,.232],[-.132,.150],[-.147,.055],[-.156,.020,-.020],[-.152,.078,-.062]]);
  T('A',K('U','uA'),K('E','eA'),[[.122,.300],[.070,.312],[-.006,.302],[-.072,.266],[-.112,.196],[-.117,.100],[-.102,.016],[-.084,.030,-.035],[-.085,.110,-.066]]);
  T('E',K('U','uE'),K('E','eE'),[[.176,.024,.312],[.145,.324],[.080,.327],[-.020,.314],[-.125,.262],[-.205,.170],[-.250,.060],[-.262,.030,.000],[-.252,.130,-.026],[-.206,.246,-.036]],{r:.0028,s:.030});
  T('m1',K('U','mA'),K('G','V'),[[.105,.320],[.054,.318],[.018,.290],[.012,.250],[.016,.014,.206]]);T('m2',K('U','mK'),K('G','C'),[[.032,.306],[.006,.290],[-.007,.252],[-.015,.014,.206]]);
 }
 // cables de red, por detrás
 const at=(m,a,b,d,v)=>cuCabRed(B,mul(m,MX(a,b,d,0,Math.PI)),v),zr=k==='S'?-.694:-.692;at(X.U,-.060,UN.Y+.034,-UN.D,k==='S'?[[-.080,-.380],[-.070,-.540],[-.074,zr]]:[[.006,-.070],[-.040,-.170],[-.056,-.300],[-.060,zr]]);at(X.E,-.046,HO.F+.026,-HO.D+.002,k==='S'?[[-.390,-.420],[-.380,-.560],[-.384,zr]]:[[-.205,-.480],[-.212,zr]]);cuCabRed(B,mul(X.O,OCM,MX(-.100,.030,-OC.D-.0012,0,Math.PI)),k==='S'?[[.246,-.650],[.244,-.694]]:[[.030,-.664],[.026,-.694]]);
 B.done();sinTocar(B);B.g.visible=false;CBS[k]=B}
for(const k of['S','T'])cables(k);
