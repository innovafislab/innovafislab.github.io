paredLab(); // la pared de azulejo, la del motor (amp_lad.js); a los lados y por detrás, el laboratorio
/* ================= curvas IDF: el montaje ================= */
/* ----- pluviómetro en su trípode, con el vaso debajo y el cabezal de goteo encima ----- */
const TOR=new THREE.Group();SC.add(TOR);const PLU=pluviometro(TOR),VAS=vasoLL(TOR),CAB_=cabezal(TOR);
/* ----- agua que cae, hilo del embudo y agua de la cazoleta ----- */
const GOT=gotasLL(TOR),HIL=hiloLL(PLU.P.g.parent),ABA=aguaBal(PLU.b.parent);ABA.position.y=LU.py;
/* ----- bomba, y lámina en la pared ----- */
const BOM=bombaL('bom'),GLA=new THREE.Group();SC.add(GLA);const LAM=laminaIDF(GLA);cuelga(GLA);
/* ----- tubos de silicona y cables ----- */
const HTU=tubosL(SC,{i:['w',150],o:['w',240]},{di:{i:-1}}),HPL=haz(SC,{p:['s',190]},{r:.0019}),HRE=haz(SC,{N:['n',170]},{r:.0032});
// dos bridas sujetan a la varilla el tubo que sube
{const B=new Body(TOR),s=new THREE.Shape(),d=.0110,f=(q,a,b)=>{const t=Math.acos((b-a)/d);q.absarc(0,0,a,-t,t,false);q.absarc(-d,0,b,t,2*Math.PI-t,false);q.closePath();return q};f(s,.0072,.0054);s.holes.push(f(new THREE.Path(),.0061,.0043));const g=crease(new THREE.ExtrudeGeometry(s,{depth:.0040,bevelEnabled:false,curveSegments:18}).applyMatrix4(MX(0,0,0,-Math.PI/2)),34);for(const y of[.1900,.3300])B.add(g,LV.neg,MX(0,y,LU.zr));B.done()}
/* ----- lo que se mueve ----- */
movil(PLU.b,BOM.rotor.g,BOM.K.g,BOM.T.g,BOM.D.g,BOM.R.g);mueven();paredSuave(.55,.07);mesaSuave();
/* ----- en la pared, por si acaso ----- */
const PAR=paraguasM(muroG());
