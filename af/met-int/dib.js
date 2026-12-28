{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/met_int.py): se repite la lectura siete veces; al corregir, las del termómetro de vidrio se corren enteras hasta su sitio; tenues, donde estaban
DIBG('.cnt',(s,P)=>{const E=DE(P),a=[...E.r0.children],b=[...E.r1.children],A=[0,-3,3,-5,6,2,-1],B=[4,-16,13,-7,20,-1,-11],tx=E.dg.querySelector('text');return {T:[6.4,4.8,6],ini:[0,.2],pinta(k,q,dt){
 const j=k===0?Math.floor((q-.5)/.62):6,i=DCL(j,0,6),m=k===2?DSU((q-1.6)/1.4):k===0&&dt?0:0,x=-50*m;a.forEach((e,l)=>DV(e,l<=j?1:0));b.forEach((e,l)=>DV(e,l<=j?1:0));
 const z=k===0?i:Math.floor(q/.62)%7;E.te.setAttribute('d',`M64 112V${DF(38-B[z]*.32)}`);DTE(tx,DN(25+A[z]*.006,2));DV(E.al,k===0?DTR(q,5,5.4):1-DTR(m,.1,.4));DX(E.gv,x,0);DV(E.gw,k===2?.3:0);
 DCO(E.sc,254,130,304,130);DV(E.si,k===0?0:k===1?DTR(q,.4,.8):1);DV(E.co,k===2?DTR(m,.8,1):0)}}});
}
