/* ================= el montaje de la ficha ================= */
// En serie: fuente, conmutador, resistencias, polímetro y condensador. Con el conmutador en a, la fuente carga el condensador; en b, se descarga por las mismas resistencias. Rojo, de la fuente al polímetro; azul, del polímetro de vuelta a la fuente
const SRC=fuente12({k:'src'}),SWB=conmu('sw');
// las cuatro resistencias van en cadena; la clavija roja móvil sale del nudo que sigue a la primera, a la segunda, a la tercera o a la cuarta
const CRB=cajaN('cr',{pon(B){const y=CN6.h,a=-Math.PI/2;resE(B,MX(-.0250,y,-CN6.zo,0,a));resE(B,MX(.0250,y,-CN6.zo,0,a));resE(B,MX(CN6.cx[2]+CN6.xi,y,0));resE(B,MX(.0250,y,CN6.zo,0,a))}}),SITR=[[1,-1,-1,0],[2,-1,-1,0],[2,1,1,1],[1,-1,1,1]];
const CCB=cajaN('cc',{pon(B){capE(B,MX(-.0250,CN6.h,CN6.zi,0,-Math.PI/2))}}),BOT=caja32('bot',{gir:.70}),CRO=cronometro('cro'),MET=polimetro({k:'a1',col:'ve',pos:'DCA20µ',cl:{mA:['r',-168],COM:['b',-12]}});
// clavijas de la fuente (roja; azules, una enchufada en la espalda de la otra) y de los contactos a y b del conmutador: en cada disposición, el cable sale de ellas hacia donde va
const fija=(k,c)=>{const O=apa(k);O.B=new Cuerpo(O.g);O.e=clav(O.B,MX(0,0,0),c,0);O.B.done();O.cab=()=>O.sal(O.e);return O},QSP=fija('src','r'),QS2=fija('src','b'),QS3=fija('src','b'),QSA=fija('sw','r'),QSB=fija('sw','b');
// clavijas sueltas. QLC y QLI: común del conmutador y entrada de las resistencias, siempre en su sitio. Las que cambian: QLT, la que elige las resistencias; QLP y QLN, las del condensador que se usa
const suelta=(k,c)=>{const O=apa(k);O.B=new Cuerpo(O.g);O.e=clav(O.B,MX(0,0,0),c,0);espiga(O.B,MX());O.B.done();O.cab=()=>O.sal(O.e);return O},QLC=suelta('sw','r'),QLI=suelta('cr','r'),QLT=suelta('plt','r'),QLP=suelta('plp','b'),QLN=suelta('pln','b');
// los dos puentes blancos que ponen en paralelo los condensadores de 32 µF
const PUS=[0,1].map(()=>{const O=apa('pu');O.B=new Cuerpo(O.g);puente(O.B,new THREE.Matrix4());O.B.done();return O});
/* ================= la hoja con el esquema (lo que lleva impreso, en esq.js) ================= */
let ESQ=null;const HOJA=hoja('ho',{w:.2970,h:.2100,K:5.2,pinta:(x,W)=>{if(ESQ){x.scale(W/210,W/210);ESQ(x)}}});HOJA.g.userData.noFit=true; // en el encuadre cuentan solo sus esquinas (DESK.more)
/* ================= los cables ================= */
// R1, de la fuente al contacto a; R2, del común a las resistencias; R3, de estas al polímetro; B1, del polímetro al condensador; B2, del condensador a la fuente; B3, de la fuente al contacto b
const HZ=haz(SC,{R1:['r'],R2:['r'],R3:['r'],B1:['b',150],B2:['b',150],B3:['b']}),HR=haz(SC,{M1:['n',110]},{r:.0032}),COR=corrientes(HZ,['R1','R2','R3','B1','B2','B3']);
/* ================= rótulos en la mesa ================= */
const RT={sw:mesaT(0,0,0,'CONMUTADOR','a: carga · b: descarga',.112),met:mesaT(0,0,0,'INTENSIDAD','I, en microamperios',.120),rc:mesaT(0,0,0,'R = 4 MΩ,  C = 4,7 µF','cuatro resistencias de 1 MΩ en serie',.138)};
/* ================= lo que no se ve: las cargas de las armaduras (cada signo, 16 µC) ================= */
// a cada lado del eje del condensador, las positivas y las negativas, por delante de su superficie; el conjunto gira para verse siempre de frente
const QSG=16e-6,CAG=(()=>{const G=(O,x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);O.g.add(g);g.visible=false;return g},col=(s,X,y0,dy,n,z)=>Array.from({length:n},(_,i)=>[s*X[i%X.length],y0+dy*Math.floor(i/X.length),z]),L=[];
 const a=G(CCB,-.0250,CN6.h,CN6.zi);L.push({g:a,O:CCB,q:[1,-1].map(s=>cargas(a,col(s,[.0056],.0150,.0064,4,.0188),s,.0056))});
 for(const s of[1,-1]){const b=G(BOT,s*B32.x,B32.h,0);L.push({g:b,O:BOT,q:[1,-1].map(q=>cargas(b,col(q,[.0050,.0116],.0160,.0098,26,B32.R+.0008),q,.0058))})}return L})();
//@@FILE niv.js
/* ================= lo que se mueve ================= */
mueven(QLT.g,QLP.g,QLN.g,...PUS.map(o=>o.g),HZ.B.g);const FIJA=()=>[QLT.g,QLP.g,QLN.g,...PUS.map(o=>o.g)]; // lo que se lleva de un sitio a otro (emo_des.js)
