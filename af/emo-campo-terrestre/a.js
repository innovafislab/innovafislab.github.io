/* ================= el montaje de las fotos ================= */
// En serie: fuente, amperímetro y las dos bobinas de Helmholtz, unidas por sus bornes n.º 1. En la parte I la sonda Hall está en el centro de las bobinas y el magnetómetro espera detrás; en las otras dos, la sonda se retira hacia fuera y el magnetómetro ocupa su sitio
const HEL=helmholtz('hel',{gra:1,cl:{i1:['y',-112],i2:['b',-68],d1:['y',-112],d2:['k',-68]}}),MAG=magnetometro('mag'),SOA=sondaAx('soa'),SRC=fuenteGW({k:'src',cl:{p:['r',-78],n:['b',-102]}}),TES=teslametro({k:'tes'});
// amperímetro: la clavija que trae la corriente se puede poner en el borne de 10 A o en el de mA
const A1=polimetro({k:'a1',col:'az',pos:'DCA10',cl:{COM:['k',-70]}});{const g=new THREE.Group();A1.g.add(g);const B=new Cuerpo(g);A1.JB=B;A1.jm=g;const e=clav(B,mul(A1.F,MX(PO.J['10A'],PO.ys,.0008)),'r',-110);B.done();
 A1.jx=PO.J.mA-PO.J['10A'];A1.sj=()=>{const s=A1.sal(e);s.p.add(rumbo(A1.W,1,0,0).multiplyScalar(g.position.x));return s}}
/* ================= los cables ================= */
// P1, de la fuente al amperímetro; P2, a la bobina derecha; PU, el puente entre los bornes 1; P3, de vuelta a la fuente. S, el de la sonda; R1 y R2, los de la red
const HZ=haz(SC,{P1:['r',130],P2:['k',130],PU:['y',150],P3:['b']}),HS=haz(SC,{S:['s',150]},{r:.0028}),HR=haz(SC,{R1:['n',110],R2:['n',110]},{r:.0032}),COR=corrientes(HZ,['P1','P2','PU','P3']);
/* ================= rótulos en la mesa ================= */
const RT={a1:mesaT(0,0,0,'INTENSIDAD','I, por las bobinas',.130),tes:mesaT(0,0,0,'CAMPO DE LAS BOBINAS','en militeslas',.165)};
/* ================= lo que no se ve: corriente por los devanados y campos ================= */
const AUG=new THREE.Group();HEL.g.add(AUG);AUG.visible=false;
/* ================= lo que se mueve ================= */
mueven();const FIJA=()=>[MAG.g,SOA.g]; // lo que se lleva de un sitio a otro (emo_des.js)
