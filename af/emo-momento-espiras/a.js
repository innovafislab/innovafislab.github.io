/* ================= el montaje de la ficha ================= */
// Bobinas de Helmholtz en serie con su fuente y su polímetro (rojo y azul); espira colgada de la balanza de torsión, con la otra fuente y el otro polímetro (amarillo y negro). Las demás espiras esperan de pie en la mesa
const HEL=helmholtz('hel',{cl:{i1:['r',-112],i2:['b',-68],d1:['r',-112],d2:['r',-68]}}),BAL=balanza('bal',{cl:{a:['y',8],b:['k',40]},tri:Math.PI/2}),SRB=fuente({k:'srb',cl:{p:['r',-118],n:['b',-78]}}),STT=fuenteT({k:'stt',cl:{p:['y',-122],n:['k',-66]}});
const MIB=polimetro({k:'mb',col:'az',pos:'DCA10',cl:{'10A':['r',-128],COM:['r',-56]}}),MIE=polimetro({k:'me',col:'am',pos:'DCA10',cl:{'10A':['k',-124],COM:['k',-52]}}),ESQ=ESP.map((_,i)=>espiraE('es'+i,i));
/* ================= los cables ================= */
// B1, de la fuente a su polímetro; B2, a la bobina de detrás; B3, el puente entre las dos bobinas; B4, de vuelta. E1, de la otra fuente al primer borne de la balanza; E2, del segundo a su polímetro; E3, de vuelta a la fuente. H1 y H2, los dos hilos finos que cuelgan hasta la espira
const HZ=haz(SC,{B1:['r'],B2:['r',150],B3:['r',130],B4:['b',110],E1:['y',190],E2:['k',190],E3:['k']}),HR=haz(SC,{M1:['n',110],M2:['n',110]},{r:.0032}),HF=haz(SC,{H1:['r',190],H2:['k',190]},{r:.00075,k:6}),COR=corrientes(HZ,['B1','B2','B3','B4','E1','E2','E3']);
/* ================= rótulos en la mesa ================= */
const RT={mb:mesaT(0,0,0,'BOBINAS','I′, en amperios',.115),me:mesaT(0,0,0,'ESPIRA','I, en amperios',.115)};
/* ================= lo que no se ve: corriente, campo de las bobinas, momento de la espira y par ================= */
const AUG=new THREE.Group();HEL.g.add(AUG);AUG.visible=false;
/* ================= lo que se mueve ================= */
mueven(...ESQ.map(o=>o.g),HF.B.g);
