{
//@@FILE cua_dib.js
//@@FILE cua_arq.js
// Parte 2: las pesas bajan, el nivel sube y las dos magnitudes crecen; después, con el doble de pesas
DIBG('.ar2',(s,P)=>{const E=DE(P),X=112;return {T:[5.2,4.6,5.6],ini:[0,.4],pinta(k,q,dt){
 // z: cuánto han bajado; n: juegos de pesas, uno o dos
 const z=k===0?DSU((q-.7)/1.8):1,n=k===2?1+DSU((q-.6)/1.4):k===0&&dt?2-DSU(q/.6):1,b=k===0&&q<.7&&dt?1-DSU(q/.6):z,y=8+44*b,nv=140-20*n*b,r=.62*n*.42+.12*(1-b)*n*.9,D=6+r*42;
 DX(E.di,X,y);E.hl.setAttribute('d',`M${X} 8V${DF(y+1)}`);E.mu.setAttribute('d',DMU(0,12,0,9+D,5,7));E.ag.setAttribute('d',`M-6 ${DF(9+D)}H6`);E.hi.setAttribute('d',`M0 ${DF(9+D)}V74`);const g=[...E.ps.children];g.forEach((e,i)=>{DA(e,{y:74+11*i});DV(e,i<2?1:DTR(n,1+.5*(i-2),1.5+.5*(i-2)))});
 DA(E.agu,{d:`M${X-23} ${DF(nv)}H${X+23}V188q0 3 -3 3H${X-20}q-3 0 -3 -3Z`,fill:'#5583c4','fill-opacity':.28,stroke:'none'});E.niv.setAttribute('d',`M${X-23} ${DF(nv)}H${X+23}`);
 const v=(k===0?DTR(q,2.5,3):1);DX(E.vf,X,nv);DV(E.vf,k?1:DTR(b,.8,.98));DCO(E.dv,X+34,140,X+34,nv);DX(E.tv,X+41,(140+nv)/2);DV(E.dv,v);DV(E.tv,v);DV(E.lf,k?1:0);
 const h=55*n;DA(E.bv,{y:162-h*b,height:h*b});DA(E.bf,{y:162-h*(k?1:0)*(k===1?DTR(q,0,.6):1),height:h*(k?1:0)*(k===1?DTR(q,0,.6):1)})}}});
}
