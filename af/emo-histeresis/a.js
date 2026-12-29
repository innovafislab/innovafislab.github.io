/* ================= el montaje de la ficha ================= */
// Núcleo en U metido en su pie, con las dos bobinas en serie; el yugo lo cierra y en el entrehierro, sobre la rama de la derecha, está la sonda Hall. El otro núcleo espera en la mesa
const PIE=apa('pie');{const B=PIE.B=new Cuerpo(PIE.g);pieH(B);B.done()}
const NUH=[0,1].map(i=>nucleoH('n'+i,i)),COB=bobinasH('cob',{i2:[-1,2,'r',-90],i0:[-1,0,'k',-90],d2:[1,2,'b',-90],d0:[1,0,'k',-90]});
const PRB=sondaH('prb',HI.b0+HI.H[0]+.0003,{tri:Math.PI/3}),TES=teslaF('tes'),SRB=fuente12({k:'srb'}),MIB=polimetro({k:'mb',col:'na',pos:'DCA10',cl:{'10A':['r',-128],COM:['r',-56]}});
// las dos clavijas de la salida de la fuente cambian de sitio al invertir la conexión. CPS: 0, la roja, del amperímetro; 1, la azul, de las bobinas
const CPS=[['r',-114],['b',-64]].map(([c,a],i)=>{const O=apa('cp'+i),B=O.B=new Cuerpo(O.g),e=clav(B,MX(),c,a);espiga(B,MX());B.done();O.cab=()=>O.sal(e);return O});
/* ================= los cables ================= */
// A1, de la fuente al amperímetro; A2, del amperímetro a la bobina de la izquierda; P1, el puente entre las dos bobinas; A3, de la bobina de la derecha a la fuente
const HZ=haz(SC,{A1:['r'],A2:['r',150],P1:['k',150],A3:['b',210]}),HR=haz(SC,{M1:['n',110],M2:['n',110]},{r:.0032}),HS=haz(SC,{S1:['n',200]},{r:.0024}),COR=corrientes(HZ,['A1','A2','P1','A3']);
/* ================= rótulos en la mesa ================= */
const RT={mb:mesaT(0,0,0,'CORRIENTE','I, por las dos bobinas',.115),te:mesaT(0,0,0,'CAMPO MAGNÉTICO','B, en el entrehierro',.130)};
/* ================= lo que no se ve: el campo dentro del núcleo ================= */
const FLU=new THREE.Group();PIE.g.add(FLU);FLU.visible=false;
/* ================= para medir el núcleo: el calibre (cal.js) ================= */
CMV.userData.noFit=CAL_T.userData.noFit=true;
/* ================= lo que se mueve ================= */
mueven(CMV,...NUH.flatMap(n=>[n.U.g,n.Y.g]),COB.g,PRB.b,...CPS.map(o=>o.g),HZ.B.g,HS.B.g);const FIJA=()=>[CMV,...NUH.flatMap(n=>[n.U.g,n.Y.g]),COB.g,PRB.b,...CPS.map(o=>o.g)]; // lo que se lleva de un sitio a otro (emo_des.js)
