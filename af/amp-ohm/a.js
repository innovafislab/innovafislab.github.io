/* ================= el montaje ================= */
// (en la comprobación física, las piezas de estos aparatos cuentan por separado: ,fuente12( ,placaMon( ,polimetro( ,cajaE( ,clavS( ,hoja( )
const FU=fuente12({k:'fu'}),PLA=placaMon('pla'),M1=polimetro({k:'m1',col:'am',pos:'DCA200m'}),M2=polimetro({k:'m2',col:'az',pos:'DCV20'});
// Piezas que se enchufan en la placa: cuatro resistencias, de las que se ve su código de colores (100, 220, 150 y 220 Ω, al 5 %). Lo que hay que unir sin resistencia se une con un cable
const PZ=[['R1',{t:'1',q:'mnmo'}],['R2',{t:'2',q:'rrmo'}],['R3',{t:'3',q:'mvmo'}],['R4',{t:'4',q:'rrmo'}]].map(([k,o])=>cajaE(SC,k,o));
// Cables de cuatro colores, seis de cada uno. En la mesa se ve siempre uno de cada color sin usar; al enchufarlo, aparece otro. D: sus dos clavijas; H: el cable
const CCOL=['r','b','y','k'],CK=CCOL.flatMap(c=>[0,1,2,3,4,5].map(n=>c+n)),CB={},NPC=96;for(const k of CK)CB[k]={D:[clavS(SC,k[0]),clavS(SC,k[0])],H:haz(SC,{[k]:[k[0],NPC]},{mov:true})};
/* ================= el esquema del circuito, impreso en una hoja ================= */
let ESQ=null;const HOJA=hoja('ho',{w:.2970,h:.2100,K:4.6,pinta:(x,W)=>{if(ESQ){x.scale(W/210,W/210);ESQ(x,210)}}});
/* ================= rótulos en la mesa ================= */
const RT=[mesaT(0,0,0,'MULTÍMETRO 1','',.152),mesaT(0,0,0,'MULTÍMETRO 2','',.152)],RTC=[mesaT(0,0,0,'CABLES','',.168)],RTP=[mesaT(0,0,0,'RESISTENCIAS','arrástralas a la placa; un toque las gira',.160)],RTI=mesaT(0,0,0,'© INNOVA-FIS-LAB','Universidad Rey Juan Carlos',.118);RTI.material=RTI.material.clone();RTI.material.opacity=.55;
/* ================= lo que se mueve ================= */
mueven(HOJA.B.g,...PZ.map(p=>p.g),...CK.flatMap(k=>CB[k].D.map(d=>d.g)));
