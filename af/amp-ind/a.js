/* ================= el montaje ================= */
// (en la comprobación física, las piezas de estos aparatos cuentan por separado: ,sobremesa( ,generador( ,primaria( ,polimetro( ,solenoide( )
// Detrás, en el banco elevado, el generador, el polímetro de sobremesa y las bobinas de inducción que no se usan; delante, en la mesa, la bobina de campo y los dos polímetros de mano
banco({z:-.415,h:.195,xe:-.250});
// Circuito de la primaria (rojo y azul): el generador, el amperímetro y la bobina de campo. En la salida del generador, el polímetro de sobremesa mide la frecuencia. La bobina de inducción (amarillo y negro) va dentro de la de campo, y el voltímetro mide la tensión que aparece en ella
// Las siete bobinas de inducción, en el orden de siempre: espiras, diámetro y longitud del devanado, grueso del hilo y corriente máxima
SOL.splice(0,7,{n:300,d:.041,l:.160,w:.00050,i:'1,2 A'},{n:200,d:.041,l:.105,w:.00050,i:'1,2 A'},{n:100,d:.041,l:.053,w:.00050,i:'1,2 A'},{n:300,d:.033,l:.160,w:.00050,i:'1,2 A'},{n:300,d:.026,l:.160,w:.00050,i:'1,2 A'},{n:150,d:.026,l:.160,w:.00100,i:'4 A'},{n:75,d:.026,l:.160,w:.00100,i:'4 A'});
const BMU=sobremesa({k:'bmu',cl:{Hz:['r',-138],COM:['b',-146]}}),GEN=generador({k:'gen',a:-143.7*DEG,cl:{s:['r',-112],m:['b',-100]}}),PRI=primaria('pri',{cl:{i:['r',-155],d:['b',-90]}});
const AMM=polimetro({k:'amm',col:'am',pos:'ACA200m',cl:{mA:['r',-112],COM:['r',-62]}}),VOL=polimetro({k:'vol',col:'az',pos:'ACV2',cl:{V:['y',-84],COM:['k',-96]}});
// (al cerrar cada una, el fondo oscuro de sus dos hembrillas, cerca de la boca)
const SEC=(()=>{const C=Cuerpo.prototype,f=C.done;let H=0;C.done=function(...a){for(const s of[-1,1])this.add(cyl(.00205,SO.sh-.0019,SO.sh-.0015,.0001,14),M.blk2,MX(s*SO.sk,H,-SO.sy));return f.apply(this,a)};const L=SOL.map((_,i)=>{H=soH(i);return solenoide('so'+i,i)});C.done=f;return L})();
// el hueco de cada una se oscurece hacia dentro: uv.x, lo hondo que está cada punto desde la boca de arriba, en radios
{const o=soCar.userData.o;o.uv=true;o.frag+='IR*=.05+.92*exp(-vUU.x*.70);';for(const O of SEC)for(const q of O.B.casters)if(q.material===soCar){const p=q.geometry.attributes.position,u=q.geometry.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,Math.max(0,O.H-p.getY(i))/SO.hz,0)}}
// las clavijas del polímetro de sobremesa, enchufadas en la espalda de las del circuito
{const B=new Cuerpo(GEN.g);GEN.cl.s2=clav(B,GEN.cl.s.m,'r',-72);GEN.cl.m2=clav(B,GEN.cl.m.m,'b',-30);GEN.B2=B;B.done()}
// las dos clavijas que se cambian de una bobina de inducción a otra, cada una en su grupo: la amarilla va al borne V del voltímetro y la negra, al COM
const G_ESA=lathe([[0,-.0190],[.0011,-.0190],[.0018,-.0178],[.00190,-.0158],[.00215,-.0110],[.00215,-.0086],[.00190,-.0040],[.0019,.0004],[0,.0004]],.0005,22),PLG=[['y',-1],['k',1]].map(([c,s])=>{const O=apa('plg');O.B=new Cuerpo(O.g);O.e=clav(O.B,MX(0,0,0),c,0);O.B.add(G_ESA,M.nik,AZ);O.B.done();O.s=s;O.cab=()=>O.sal(O.e);return O});
/* ================= los cables ================= */
// P1, del generador al amperímetro; P2, del amperímetro a la primaria; P3, de la primaria al generador; F1 y F2, del generador al polímetro de sobremesa; S1 y S2, de la bobina de inducción al voltímetro; M1 y M2, los de la red
const HZ=haz(SC,{P1:['r',190],P2:['r',270],P3:['b',150],F1:['r',100],F2:['b',100]}),HS=haz(SC,{S1:['y',270],S2:['k',270]},{mov:true}),HR=haz(SC,{M1:['n',110],M2:['n',110]},{r:.0032});
/* ================= rótulos en la mesa ================= */
const RT={amm:mesaT(0,0,0,'INTENSIDAD I_e_f','en la bobina primaria',.195),vol:mesaT(0,0,0,'TENSIÓN V_e_f','en la bobina secundaria',.195),pri:mesaT(0,0,0,'PRIMARIA: 485 ESPIRAS/m, Ø 75 mm','longitud 750 mm',.260,2400),sec:mesaT(0,0,0,'SECUNDARIA: 300 ESPIRAS, Ø 41 mm','toca otra bobina para cambiarla',.260,2400),not:mesaT(0,0,0,'','toca otra bobina para cambiarla',.260,2400)};
/* ================= lo que se mueve ================= */
mueven(...SEC.map(o=>o.g),...PLG.map(o=>o.g));
// altas y esbeltas: su sombra en la mesa la lleva SOM, limpia y suave
for(const o of SEC)SOM.pieza(o.B,.0036,.60,{al:.26,sl:.014,geo:[new THREE.CylinderGeometry(SO.R-.001,SO.R-.001,SO.e,40,1).translate(0,SO.e/2,0),new THREE.CylinderGeometry(SOL[o.i].d/2,SOL[o.i].d/2,o.H,20,6),new THREE.CylinderGeometry(SO.R-.001,SO.R-.001,SO.e,40,1).translate(0,o.H-SO.e/2,0)].map((g,i)=>i===1?g.translate(0,o.H/2,0):g)});
