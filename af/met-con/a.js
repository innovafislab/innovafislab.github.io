/* ================= convección térmica: el montaje ================= */
const TOR=new THREE.Group();SC.add(TOR);const TUN=tunel(TOR),CON=consolaC('con');
/* ----- cables: verdes, los termopares; rojo y negro, el calefactor; gris, el anemómetro; negros más gruesos, el del ventilador y el de la red. El de la red, que cae por el canto de la mesa, dobla con el radio que pide su grosor (emo_fle.js); los demás ya van peinados (R: 0) ----- */
const HTC=haz(SC,{t1:['g',150],t2:['g',190]},{r:.0016,R:0}),HCA=haz(SC,{r:['r',190],k:['k',190]},{R:0}),HAN=haz(SC,{a:['s',190]},{r:.0019,R:0}),HFA=haz(SC,{f:['n',190]},{r:.0028,R:0}),HRE=haz(SC,{N:['n',170]},{r:.0032,R:.022});
/* ----- lo que se mueve ----- */
movil(CON.K.g,CON.K0.g,CON.P.g,CON.V.g,CON.R.g);mueven();mesaSuave();
