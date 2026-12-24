/* ================= el montaje ================= */
// (en la comprobación física, las piezas de estos aparatos cuentan por separado: ,fuente12( ,placaMon( ,polimetro( ,cajaE( ,clavS( )
const FU=fuente12({k:'fu'}),PLA=placaMon('pla'),M1=polimetro({k:'m1',mod:'na',pos:'DCA200m'}),M2=polimetro({k:'m2',mod:'na',pos:'DCV20'});
// Piezas que se enchufan en la placa: cuatro resistencias, de las que se ve su código de colores (100, 220, 150 y 220 Ω, al 5 %), y cuatro puentes
const PZ=[['R1',{t:'1',q:'mnmo'}],['R2',{t:'2',q:'rrmo'}],['R3',{t:'3',q:'mvmo'}],['R4',{t:'4',q:'rrmo'}],['BK',{}],['BF',{}],['L3',{}],['L4',{}]].map(([k,o])=>cajaE(SC,k,o));
// Cables de cuatro colores, seis de cada uno. En la mesa se ve siempre uno de cada color sin usar; al enchufarlo, aparece otro. D: sus dos clavijas; H: el cable
const CCOL=['r','b','y','k'],CK=CCOL.flatMap(c=>[0,1,2,3,4,5].map(n=>c+n)),CB={},NPC=96;for(const k of CK)CB[k]={D:[clavS(SC,k[0]),clavS(SC,k[0])],H:haz(SC,{[k]:[k[0],NPC]},{mov:true})};
/* ================= rótulos en la mesa ================= */
const RT=[mesaT(0,0,0,'MULTÍMETRO 1','',.132),mesaT(0,0,0,'MULTÍMETRO 2','',.132)],RTC=[mesaT(0,0,0,'CABLES','arrastra cada clavija',.104),mesaT(0,0,0,'','a un borne',.104)],RTP=[mesaT(0,0,0,'RESISTENCIAS Y PUENTES','arrástralos a la placa;',.104),mesaT(0,0,0,'','un toque los gira',.104)],RTI=mesaT(0,0,0,'© INNOVA-FIS-LAB','Universidad Rey Juan Carlos',.118);RTI.material=RTI.material.clone();RTI.material.opacity=.55;
/* ================= lo que se mueve ================= */
mueven(...PZ.map(p=>p.g),...CK.flatMap(k=>CB[k].D.map(d=>d.g)));
