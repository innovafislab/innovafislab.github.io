/* ================= curvas IDF: el montaje ================= */
/* ----- pluviómetro en su trípode, con el vaso debajo y el cabezal de goteo encima ----- */
const TOR=new THREE.Group();SC.add(TOR);const PLU=pluviometro(TOR),VAS=vasoLL(TOR),CAB_=cabezal(TOR);
/* ----- agua que cae, hilo del embudo y agua de la cazoleta ----- */
const GOT=gotasLL(TOR),HIL=hiloLL(PLU.P.g.parent),ABA=aguaBal(PLU.b.parent);ABA.position.y=LU.py;
/* ----- bomba, y lámina en la pared ----- */
const BOM=bombaL('bom'),GLA=new THREE.Group();SC.add(GLA);const LAM=laminaIDF(GLA);
/* ----- tubos de silicona y cables ----- */
const HTU=tubosL(SC,{i:['w',150],o:['w',240]}),HPL=haz(SC,{p:['s',190]},{r:.0019}),HRE=haz(SC,{N:['n',170]},{r:.0032});
// dos bridas sujetan a la varilla el tubo que sube
{const B=new Body(TOR),s=new THREE.Shape(),f=(q,r)=>{q.absarc(0,0,r,-Math.PI/2,Math.PI/2,false);q.absarc(-.0092,0,r,Math.PI/2,Math.PI*1.5,false);q.closePath();return q};f(s,.0062);s.holes.push(f(new THREE.Path(),.0051));const g=crease(new THREE.ExtrudeGeometry(s,{depth:.0040,bevelEnabled:false,curveSegments:14}).applyMatrix4(MX(0,0,0,-Math.PI/2)),34);for(const y of[.1900,.3300])B.add(g,LV.neg,MX(0,y,LU.zr));B.done()}
/* ----- lo que se mueve ----- */
movil(PLU.b,BOM.rotor.g,BOM.K.g,BOM.T.g,BOM.D.g,BOM.R.g);mueven();paredSuave(.55,.07);mesaSuave();
