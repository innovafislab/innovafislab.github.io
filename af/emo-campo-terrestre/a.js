/* ================= el montaje de la ficha ================= */
// En serie: fuente, reóstato, amperímetro y las dos bobinas de Helmholtz, unidas por sus bornes n.º 1. En la parte I la sonda Hall está en el centro de las bobinas y el magnetómetro espera detrás; en las otras dos se cambian el sitio
const HEL=helmholtz('hel',{cl:{i1:['y',-112],i2:['b',-68],d1:['y',-112],d2:['r',-68]}}),MAG=magnetometro('mag'),SOA=sondaAx('soa'),SRC=fuente({k:'src',cl:{p:['r',-118],n:['b',-78]}}),TES=teslametro({k:'tes'});
const RHE=reostato({k:'rhe',R:100,I:'1,8 A',n:230,cl:{w:['r',-30],e:['r',-75]}});
// amperímetro: la clavija que trae la corriente se puede poner en el borne de 10 A o en el de mA
const A1=polimetro({k:'a1',col:'am',pos:'DCA10',cl:{COM:['r',-70]}});{const g=new THREE.Group();A1.g.add(g);const B=new Cuerpo(g);A1.JB=B;A1.jm=g;const e=clav(B,mul(A1.F,MX(PO.J['10A'],PO.ys,.0008)),'r',-110);B.done();
 A1.jx=PO.J.mA-PO.J['10A'];A1.sj=()=>{const s=A1.sal(e);s.p.add(rumbo(A1.W,1,0,0).multiplyScalar(g.position.x));return s}}
/* ================= los cables ================= */
// P1, de la fuente al reóstato; P2, al amperímetro; P3, a la bobina derecha; PU, el puente entre los bornes 1; P4, de vuelta a la fuente. S, el de la sonda; R1 y R2, los de la red
const HZ=haz(SC,{P1:['r'],P2:['r',150],P3:['r',130],PU:['y',150],P4:['b']}),HS=haz(SC,{S:['s',150]},{r:.0028}),HR=haz(SC,{R1:['n',110],R2:['n',110]},{r:.0032}),COR=corrientes(HZ,['P1','P2','P3','PU','P4']);
/* ================= rótulos en la mesa ================= */
const RT={a1:mesaT(0,0,0,'INTENSIDAD','I, por las bobinas',.130),tes:mesaT(0,0,0,'CAMPO DE LAS BOBINAS','en militeslas',.165)};
/* ================= lo que no se ve: corriente por los devanados y campos ================= */
const AUG=new THREE.Group();HEL.g.add(AUG);AUG.visible=false;
/* ================= lo que se mueve ================= */
mueven();
