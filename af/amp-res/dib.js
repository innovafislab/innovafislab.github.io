{
//@@FILE cua_dib.js
// Los dibujos de la guía (af/esq/amp_res.py): sin corriente, con corriente y con más; a la derecha, lo que llega a los bornes y lo que se queda dentro
for(const p of[1,2])DIBG('.ri'+p,(s,P)=>{const E=DE(P),C=DCA([[28,84],[28,36],[252,36],[252,134],[28,134],[28,84]]);let f=0;return {T:[4.4,5,5.6],ini:[0,.8],pinta(k,q,dt){
 const c=k===0?(dt?2.4*(1-DSU(q/.5)):0):k===1?DSU((q-.5)/.6):1+1.4*DSU((q-.5)/2),a=k===0?(q<.3&&dt?0:1):k===1?1-DTR(q,.2,.5):0;f+=dt*26*c;DCO_(E.io,C,f,c>.05?Math.min(1,c*2):0);
 E.sw.setAttribute('transform',`rotate(${DF(-32*a)} 110 36)`);const h=15*c;DA(E.b1,{y:36+h,height:98-h});DA(E.b2,{y:36,height:h});DX(E.t1,0,36+h+(98-h)/2+5);DX(E.t2,0,36+h/2+5);DV(E.t2,c>.4?1:0);E.fl.setAttribute('transform',`translate(${DF(196+(c-1)*8)} 36)`)}}});
}
