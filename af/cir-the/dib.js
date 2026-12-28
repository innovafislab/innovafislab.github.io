{
//@@FILE cua_dib.js
// Los dibujos de la guía (af/esq/cir_the.py): la misma carga en los dos circuitos. r, su cociente con Rth
for(const p of[1,2])DIBG('.th'+p,(s,P)=>{const ca=P.l('ca'),rs=P.l('rs'),cc=P.l('cc'),bv=P.l('bv'),bi=P.l('bi');return {T:[4.6,6,6],ini:[0,1],pinta(k,q,dt){
 let r=1,ab=0,ct=0;if(k===1)r=q<1.8?DMZ(1,.25,DSU((q-.4)/1)):q<4.2?DMZ(.25,4,DSU((q-2)/1.2)):DMZ(4,1,DSU((q-4.4)/1));if(k===2&&p===2){ab=q<3?DSU((q-.3)/.6):0;ct=q>=3?DSU((q-3)/.5):0}
 const V=ab?DMZ(.5,1,ab):ct?DMZ(1,0,ct):r/(1+r),I=ab?DMZ(.5,0,ab):ct?DMZ(0,1,ct):1/(1+r);ca.forEach(e=>DV(e,ct||!(k===2&&p===2)?1:1-ab));rs.forEach(e=>DV(e,ct?0:1));cc.forEach(e=>DV(e,ct?1:0));bv.forEach(e=>DA(e,{width:100*V}));bi.forEach(e=>DA(e,{width:100*I}))}}});
}
