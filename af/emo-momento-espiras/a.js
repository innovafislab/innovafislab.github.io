/* ================= el montaje de la ficha ================= */
// Bobinas de Helmholtz en serie con su fuente, de 2 A como mucho, y su polímetro (rojo y azul); espira colgada del dinamómetro de torsión, con la fuente de dos agujas, que llega a 5 A, y el otro polímetro (amarillo y negro). Las demás espiras esperan de pie en la mesa
const HEL=helmholtz('hel',{sep:1,esm:'granate',cl:{i1:['r',-112],i2:['b',-68],d1:['r',-112],d2:['r',-68]}}),BAL=balanza('bal',{cl:{a:['k',-112],b:['y',-68]},tri:2.05}),SRB=fuente12({k:'srb',cl:{p:['r',-112],n:['b',-72]}}),SRE=fuenteGW({k:'sre',cl:{p:['y',-68],n:['k',-112]}});
const MIB=polimetro({k:'mb',col:'na',pos:'DCA10',cl:{'10A':['r',-128],COM:['r',-56]}}),MIE=polimetro({k:'me',col:'az',pos:'DCA10',cl:{'10A':['k',-124],COM:['k',-52]}}),ESQ=ESP.map((_,i)=>espiraE('es'+i,i));
/* ================= los cables ================= */
// B1, de la fuente a su polímetro; B2, a la bobina de detrás; B3, el puente entre las dos bobinas; B4, de vuelta. E1, de la otra fuente a un bloque del distribuidor; E2, del otro bloque a su polímetro; E3, de vuelta a la fuente. H1 y H2, los dos hilos finos que van del distribuidor a la espira
const HZ=haz(SC,{B1:['r'],B2:['r',150],B3:['r',130],B4:['b',110],E1:['y',190],E2:['k',190],E3:['k']}),HR=haz(SC,{M1:['n',110],M2:['n',110]},{r:.0032}),HF=haz(SC,{H1:['r',190],H2:['k',190]},{r:.00075,k:6}),COR=corrientes(HZ,['B1','B2','B3','B4','E1','E2','E3']);
/* ================= rótulos en la mesa ================= */
const RT={mb:mesaT(0,0,0,'BOBINAS','I′, en amperios',.115),me:mesaT(0,0,0,'ESPIRA','I, en amperios',.115)};
/* ================= lo que no se ve: corriente, campo de las bobinas, momento de la espira y par ================= */
const AUG=new THREE.Group();HEL.g.add(AUG);AUG.visible=false;
/* ================= lo que se mueve ================= */
mueven(...ESQ.map(o=>o.g),HF.B.g);const FIJA=()=>ESQ.map(o=>o.g); // lo que se lleva de un sitio a otro (emo_des.js)
