/* ================= el montaje de la ficha ================= */
// El circuito de Thévenin, con sus seis resistencias en la placa de inserción, alimenta una caja de décadas. En serie con ella, el amperímetro; en paralelo, el voltímetro. En circuito abierto se saca de la caja su clavija roja, con la del voltímetro enchufada encima
const EX={}; // salida de cada cable, en las medidas de su aparato
const SRC=fuente({k:'src',cl:{p:['r',-22],n:['b',-58]}});SRC.A.pon(1);SRC.V.d.position.z=.0008; // el disco donde se toca la escala, pegado al panel: así se elige el número que se ve
const AM=polimetro({k:'am',col:'na',pos:'DCA20m',cl:{mA:['y',-112],COM:['y',-75]}}),VM=polimetro({k:'vm',col:'az',pos:'DCV20',cl:{V:['g',-80],COM:['g',-105]}});
/* ----- la placa, con las seis resistencias puestas y sus cuatro pinzas ----- */
const PLA=rdPlaca('pla'),RES=new Resis(6),RR=[0,1,2,3,4,5].map(i=>rdResis(RES,i));[1000,2200,1500,3300,4700,6800].forEach((r,i)=>RES.pinta(i,r));
const PZ={r:rdPinza('r'),b:rdPinza('b'),y:rdPinza('y'),k:rdPinza('k')};
/* ----- caja de décadas: la carga ----- */
const CAJ=cajaNum('caj');
// en cada borne, una clavija y otra enchufada encima, la del voltímetro; las del borne rojo se sacan juntas. Las de encima se giran sobre su espiga (a, grados) para que el cable salga hacia el voltímetro, esté donde esté
const cima=()=>{const B=new Cuerpo(null,{mov:true}),g=B.g,b=clav(B,MX(),'g',0);B.done();return {B,g,pon(m,a){mul(m,MX(0,0,0,0,0,a*DEG)).decompose(g.position,g.quaternion,g.scale);g.updateMatrixWorld(true)},sal:()=>({p:b.p.clone().applyMatrix4(g.matrixWorld),d:b.d.clone().transformDirection(g.matrixWorld),c:b.c})}},GN=cima();
{const B=EX.B=new Cuerpo(CAJ.g);EX.kn=clav(B,CAJ.bn.n,'k',-160);B.done()}
const TOR=(()=>{const B=new Cuerpo(null,{mov:true}),g=B.g,a=clav(B,MX(),'y',150),G=cima();B.done();const s=e=>()=>({p:e.p.clone().applyMatrix4(g.matrixWorld),d:e.d.clone().transformDirection(g.matrixWorld),c:e.c});return {B,g,cur:{p:V3(),q:new THREE.Quaternion(),s:0},pon(P){this.cur=P;g.position.copy(P.p);g.quaternion.copy(P.q);g.updateMatrixWorld(true);G.pon(mul(g.matrixWorld,a.m),LAY[LK].gi[1]);cable('Y2');cable('G1')},y:s(a),G}})();
/* ================= los cables ================= */
// Rojo y azul, de la fuente a la placa; amarillo, de A al amperímetro y del amperímetro a la caja; negro, de la caja a B; verde, el voltímetro
const HF=hazC(SC,{R:['or',90],B:['oa',90]},{r:.0017}),HM=hazC(SC,{Y1:['oy',90],K:['on',90],Y2:['oy',90],G1:['g',80],G2:['g',80]},{r:.0017}),HN=haz(SC,{N:['n',170]},{r:.0032});
/* ================= la corriente, los nudos y la potencia (vista añadida) ================= */
const NUD=rdNudos(PLA,{r:1}),COF=corrientes(HF,['R','B'],{r:.0017}),COM_=corrientes(HM,['Y1','Y2','K'],{r:.0017}),HR={c:{}},COR=corrientes(HR,['1','2','3','4','5','6'],{r:PIHR});
for(const k in COR.L){const m=COR.L[k].m;m.fragmentShader=m.fragmentShader.replace('vec4(1.,.97,.80,a*uA)','vec4(1.,.60,.06,min(1.,a*uA*1.3))');m.uniforms.uE.value=.00030} // en las patillas, de metal claro, el destello va en naranja
/* ================= lo que se mueve ================= */
mueven(CAJ.S.g);
