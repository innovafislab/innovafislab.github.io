/* ================= convección térmica: el montaje ================= */
const TOR=new THREE.Group();SC.add(TOR);const TUN=tunel(TOR),CON=consolaC('con');
const GR=new THREE.Group();SC.add(GR);const CRO=cronoA(GR,MX(0,0,0));
/* ----- cables: verdes, los termopares; rojo y negro, el calefactor; gris, el anemómetro; negros más gruesos, el del ventilador y el de la red ----- */
const HTC=haz(SC,{t1:['g',150],t2:['g',190]},{r:.0016}),HCA=haz(SC,{r:['r',190],k:['k',190]}),HAN=haz(SC,{a:['s',190]},{r:.0019}),HFA=haz(SC,{f:['n',190]},{r:.0028}),HRE=haz(SC,{N:['n',170]},{r:.0032});
/* ----- lo que se mueve ----- */
movil(...CRO.bt.map(b=>b.g),CON.K.g,CON.P.g,CON.V.g);mueven();
