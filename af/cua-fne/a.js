/* ================= el sitio de cada cosa ================= */
// El montaje con el tubo de neón de la foto del 23 de marzo de 2023: el tubo en su zócalo, el aparato de control y el osciloscopio analógico, y el polímetro que pide la ficha. En fila, un poco en abanico; en el móvil de pie, en dos filas. [x, z, giro]
const LAY={S:{tub:[-.345,-.105,.17],m1:[-.206,-.110,.08],uni:[-.020,-.120,.0],osc:[.290,-.085,-.21],rot:[-.012,.082]},T:{tub:[-.134,.176,.08],m1:[-.246,-.130,.12],uni:[.098,.250,-.06],osc:[.056,-.105,-.05],rot:[-.020,.074]}},LY=()=>LAY[TALL?'T':'S'];
const enM=q=>MX(q[0],0,q[1],0,q[2]);
const VIO=mat('#6b3f9a',.40,0,{grain:.000014,gs:.02,cloud:.2,id:'vio'});CLM.g=[M.gre,M.gre];CLM.h=[CU.neg,M.cgr];CLM.v=[VIO,VIO];CLM.n=[M.red,mat('#c9582a',.44,0,{id:'cna'})]; // clavijas y cables verdes, violetas y naranjas
//@@FILE ../cua-fra/uni.js
/* ================= los aparatos, en su sitio ================= */
const UNI=controlIN(SC),NEO=neonIN(SC),OSC=osciIN(SC),M1=polim('TENSIÓN U_A_','ua',{col:'na'});
const ROT=(()=>{const g=new THREE.Group();SC.add(g);const B=new Body(g);rotMesa(B,0,0,0,'TENSIÓN U_A_','entre los bornes A y K','ua');B.done();return g})();
/* ================= clavijas y cables ================= */
// De borne a borne, como en la foto. Al tubo: amarillo, el caldeo, F; azul, el cátodo, K; violeta, la rejilla de control, G; rojo, el ánodo, A; coaxial negro, el colector, E, al conector de arriba. Al osciloscopio, con un adaptador de conector coaxial a dos hembrillas en cada canal: verde, U_X, a la roja del canal 1; naranja, U_Y, a la roja del canal 2; y de la masa salen dos negros, uno enchufado encima del otro, a la negra de cada canal. Rojo y negro: el polímetro, enchufado encima de A y de K
const CLV={},CBC={S:{},T:{}},CBS={};
{const P=(B,m,c,a)=>clavA(B,m,c,a),U=new Body(UNI.g),E=new Body(NEO.g),O=new Body(OSC.g),G=new Body(M1.G);
 CLV.uF=P(U,UNI.sk('F'),'y',-158);CLV.uK=P(U,UNI.sk('K'),'b',-146);CLV.uG=P(U,UNI.sk('G'),'v',-120);CLV.uA=P(U,UNI.sk('A'),'r',-112);CLV.mA=P(U,CLV.uA.m,'r',-138);CLV.mK=P(U,CLV.uK.m,'k',-122);
 CLV.uX=P(U,UNI.sk('X'),'g',-72);CLV.uN=P(U,UNI.sk('N'),'k',-60);CLV.uM=P(U,CLV.uN.m,'k',-74);CLV.uY=P(U,UNI.sk('Y'),'n',-58);
 CLV.eF=P(E,NEO.sk('F'),'y',-84);CLV.eK=P(E,NEO.sk('K'),'b',-98);CLV.eA=P(E,NEO.sk('A'),'r',-74);CLV.eG=P(E,NEO.sk('G'),'v',-62);
 const co=(B,m,c)=>{bncPlug(B,m);return {p:V3(0,0,BNCL-.001).applyMatrix4(m),d:V3(0,0,1).transformDirection(m),c}};CLV.uE=co(U,unX(...USK.E,.0002),'k');CLV.eE=co(E,NEO.E,'k');
 const a1=adapBN(O,OSC.sk(0),180),a2=adapBN(O,OSC.sk(1),180);CLV.oX=P(O,a1.r,'g',90);CLV.oN=P(O,a1.k,'k',80);CLV.oY=P(O,a2.r,'n',84);CLV.oM=P(O,a2.k,'k',74); // el adaptador va girado media vuelta: la hembrilla roja, a la izquierda, como en la foto
 CLV.V=P(G,M1.jack('V'),'r',-72);CLV.C=P(G,M1.jack('COM'),'k',-104);for(const b of[U,E,O,G])b.done()}
function cables(k){const l=LAY[k],X={U:enM(l.uni),E:enM(l.tub),O:enM(l.osc),G:enM(l.m1)},K=(m,c)=>enMar(X[m],CLV[c]),H=[],B=new Body(SC),C=CBC[k],T=(n,a,z,v,o)=>{C[n]=cuTub(B,cuCab(a,z,v,o,H),CLM[a.c][1])},V=L=>L.map(q=>q.length===2?[q[0],q[1]+l.uni[1]]:[q[0],q[1],q[2]+l.uni[1]]);
 const Q=(x,y,z)=>{const v=V3(x,y,z).applyMatrix4(X.O);return [v.x,v.y,v.z]}; // un sitio visto desde el osciloscopio: sus cables cuelgan por delante del asa en la que se apoya
 if(k==='S'){ // las distancias al borde, desde el frente del aparato de control
  T('X',K('U','uX'),K('O','oX'),[...V([[.052,.066],[.105,.084],[.170,.118],[.226,.150]]),Q(-.006,.040,.124)]);
  T('N',K('U','uN'),K('O','oN'),[...V([[.072,.084],[.125,.102],[.190,.136],[.246,.168]]),Q(.013,.040,.128)]);
  T('Y',K('U','uY'),K('O','oY'),[...V([[.084,.104],[.140,.120],[.210,.152],[.290,.186],[.346,.196]]),Q(.118,.040,.126)]);
  T('M',K('U','uM'),K('O','oM'),[...V([[.076,.128],[.140,.142],[.215,.172],[.300,.204],[.366,.214]]),Q(.137,.040,.130)]);
  T('m2',K('U','mK'),K('G','C'),V([[-.112,.078],[-.150,.094],[-.186,.084]]));
  T('m1',K('U','mA'),K('G','V'),V([[-.046,.092],[-.110,.108],[-.158,.088]]));
  T('F',K('U','uF'),K('E','eF'),V([[-.124,.112],[-.190,.132],[-.280,.134],[-.334,.126],[-.356,.050,.112]]));
  T('K',K('U','uK'),K('E','eK'),V([[-.118,.128],[-.190,.148],[-.290,.151],[-.362,.140],[-.390,.050,.112]]));
  T('G',K('U','uG'),K('E','eG'),V([[-.076,.126],[-.130,.160],[-.196,.168],[-.240,.012,.156],[-.262,.070,.104]]));
  T('A',K('U','uA'),K('E','eA'),V([[-.030,.130],[-.100,.174],[-.190,.186],[-.250,.012,.176],[-.284,.070,.118]]));
  T('E',K('U','uE'),K('E','eE'),V([[.018,.030,.110],[-.008,.168],[-.110,.198],[-.250,.206],[-.370,.194],[-.436,.146],[-.460,.030,.070],[-.458,.130,.018],[-.430,.212,.004],[-.390,.250,.010]]),{r:.0028,s:.030});
 }else{ // de pie: delante, el tubo y el aparato de control; detrás, el polímetro y el osciloscopio. Los del polímetro y el del colector van por el hueco que queda entre los dos de delante; los del osciloscopio rodean el aparato de control por la derecha
  T('E',K('U','uE'),K('E','eE'),[[.124,.350],[.080,.374],[.020,.374],[-.030,.348],[-.044,.280],[-.044,.030,.214],[-.050,.120,.196],[-.074,.212,.186],[-.104,.248,.180]],{r:.0028,s:.030});
  T('m2',K('U','mK'),K('G','C'),[[-.008,.310],[-.028,.280],[-.032,.190],[-.040,.090],[-.096,.024],[-.190,.002],[-.233,-.040]]);
  T('m1',K('U','mA'),K('G','V'),[[.060,.338],[.012,.326],[-.016,.286],[-.021,.190],[-.028,.080],[-.084,.000],[-.170,-.024],[-.203,-.046]]);
  T('F',K('U','uF'),K('E','eF'),[[-.022,.300],[-.070,.304],[-.126,.298],[-.156,.046,.284]]);
  T('K',K('U','uK'),K('E','eK'),[[-.014,.316],[-.072,.322],[-.146,.316],[-.182,.046,.288]]);
  T('G',K('U','uG'),K('E','eG'),[[.022,.326],[-.014,.338],[-.046,.330],[-.068,.052,.286]]);
  T('A',K('U','uA'),K('E','eA'),[[.070,.334],[.020,.354],[-.046,.352],[-.086,.052,.298]]);
  T('Y',K('U','uY'),K('O','oY'),[[.198,.312],[.222,.290],[.226,.200],[.223,.108],[.206,.072],[.186,.040,.052]]);
  T('N',K('U','uN'),K('O','oN'),[[.176,.326],[.214,.324],[.232,.292],[.234,.190],[.230,.098],[.196,.052],[.112,.034],[.080,.040,.036]]);
  T('M',K('U','uM'),K('O','oM'),[[.176,.346],[.218,.342],[.240,.300],[.242,.190],[.238,.104],[.219,.064],[.202,.040,.046]]);
  T('X',K('U','uX'),K('O','oX'),[[.152,.336],[.214,.358],[.247,.310],[.250,.190],[.245,.092],[.206,.038],[.110,.020],[.062,.040,.032]]);
 }
 // cables de red, por detrás
 const at=(m,a,b,d,v)=>cuCabRed(B,mul(m,MX(a,b,d,0,Math.PI)),v),zr=k==='S'?-.694:-.692;at(X.U,-.060,UN.Y+.034,-UN.D,k==='S'?[[-.080,-.380],[-.070,-.540],[-.074,zr]]:[[.006,-.070],[-.040,-.170],[-.056,-.300],[-.060,zr]]);cuCabRed(B,mul(X.O,OCM,MX(-.100,.030,-OC.D-.0012,0,Math.PI)),k==='S'?[[.246,-.650],[.244,-.694]]:[[.030,-.664],[.026,-.694]]);
 B.done();sinTocar(B);B.g.visible=false;CBS[k]=B}
for(const k of['S','T'])cables(k);
