/* ================= curvas IDF: el montaje ================= */
/* ----- pluviómetro en su trípode, con el vaso debajo y el cabezal de goteo encima ----- */
const TOR=new THREE.Group();SC.add(TOR);const PLU=pluviometro(TOR),VAS=vasoLL(TOR),CAB_=cabezal(TOR);
// lastre con filtro, en la punta del tubo que toma el agua
const LAS=new Body(TOR);LAS.add(lathe([[0,.0030],[.0062,.0030],[.0070,.0040],[.0070,.0200],[.0060,.0212],[.0044,.0250],[0,.0250]],.0006,72,{mod:KN(20,.06),r0:.0068}),M.ste,MX(0,0,LU.tz));LAS.done();
/* ----- agua que cae, hilo del embudo y agua de la cazoleta ----- */
const GOT=gotasLL(TOR),HIL=hiloLL(PLU.P.g.parent),ABA=aguaBal(PLU.b.parent);ABA.position.y=LU.py;
/* ----- bomba y lámina ----- */
const BOM=bombaL('bom'),GLA=new THREE.Group();SC.add(GLA);const LAM=laminaIDF(GLA);
/* ----- tubos de silicona y cables ----- */
const HTU=haz(SC,{i:['w',150],o:['w',240]},{r:.0042,k:12}),HPL=haz(SC,{p:['s',190]},{r:.0019}),HRE=haz(SC,{N:['n',170]},{r:.0032});
/* ----- lo que se mueve ----- */
movil(PLU.b,BOM.rotor.g,BOM.K.g,BOM.T.g,BOM.D.g);mueven();
