/* ================= el montaje de la ficha ================= */
// Bobinas de Helmholtz en serie con su fuente y su polímetro (rojo y azul); espira colgada de la balanza de torsión, con la otra fuente y el otro polímetro (amarillo y negro). Las demás espiras esperan de pie en la mesa
const HEL=helmholtz('hel',{cl:{i1:['r',-112],i2:['b',-68],d1:['r',-112],d2:['r',-68]}}),BAL=balanza('bal',{cl:{a:['y',-52],b:['k',-66]},tri:-1.05}),SRB=fuente({k:'srb',cl:{p:['r',-118],n:['b',-78]}}),STT=fuenteT({k:'stt',cl:{p:['y',-60],n:['k',-112]}});
const MIB=polimetro({k:'mb',col:'az',pos:'DCA10',cl:{'10A':['r',-168],COM:['r',-12]}}),MIE=polimetro({k:'me',col:'am',pos:'DCA10',cl:{'10A':['y',-168],COM:['y',-12]}}),ESQ=ESP.map((_,i)=>espiraE('es'+i,i));
/* ================= los cables ================= */
// B1, de la fuente a su polímetro; B2, a la bobina de detrás; B3, el puente entre las dos bobinas; B4, de vuelta. E1, de la otra fuente a su polímetro; E2, al primer borne de la balanza; E3, del segundo a la fuente. H1 y H2, los dos hilos finos que cuelgan hasta la espira
const HZ=haz(SC,{B1:['r'],B2:['r',150],B3:['r',130],B4:['b',110],E1:['y'],E2:['y',190],E3:['k',190]}),HR=haz(SC,{M1:['n',110],M2:['n',110]},{r:.0032}),HF=haz(SC,{H1:['r',190],H2:['k',190]},{r:.00075,k:6}),COR=corrientes(HZ,['B1','B2','B3','B4','E1','E2','E3']);
/* ================= rótulos en la mesa ================= */
const RT={mb:mesaT(0,0,0,'BOBINAS','I′, en amperios',.115),me:mesaT(0,0,0,'ESPIRA','I, en amperios',.115)};
/* ================= lo que no se ve: corriente, campo de las bobinas, momento de la espira y par ================= */
const AUG=new THREE.Group();HEL.g.add(AUG);AUG.visible=false;
