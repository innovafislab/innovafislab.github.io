{
//@@FILE cua_dib.js
// Los dibujos de la guía (af/esq/fis_new.py): el carrito sale del reposo y llega a la puerta, primero con las fuerzas, después con la velocidad a tiempos iguales y después con el cronómetro
for(const p of[1,2])DIBG('.nw'+p,(s,P)=>{const E=DE(P),Y=112,D=128,Q=.9,F=2.6;return {T:[4.6,5.2,5.4],ini:[0,.6],pinta(k,q,dt){
 const r=q<.6&&dt?1-DSU(q/.6):0,t=DTR(q,Q,Q+F),h=r||t*t,x=D*h,b=h*34;DX(E.ca,27+x,0);E.hi.setAttribute('d',`M${DF(89+x)} ${Y-20}H272`);E.hp.setAttribute('d',`M281 ${Y-11}V${DF(Y-2+b*.5)}`);DX(E.pe,281,Y-2+b*.5);
 const a=k===0?DTR(q,.3,.7):0;DFL(E.fp,281,Y+17+b*.5,281,Y+37+b*.5);DX(E.tp,274,Y+33+b*.5);DFL(E.fa,90+x,Y-20,90+x+24,Y-20);for(const e of[E.fp,E.tp,E.fa])DV(e,a);
 for(let i=0;i<4;i++)DV(E['e'+i],k===1&&q>Q&&t>=i/4-.001?1:0);for(let i=1;i<5;i++)DV(E['v'+i],k===1&&q>Q?DTR(t,i/4-.02,i/4+.02):0);DV(E.tv,k===1?DTR(q,Q+.6,Q+1):0);
 DV(E.cr,k===2?1:0);const c=t*300*Math.PI/180;DA(E.se,{d:`M312 38V20A18 18 0 ${c>Math.PI?1:0} 1 ${DF(312+18*Math.sin(c))} ${DF(38-18*Math.cos(c))}Z`,opacity:.4});E.ag.setAttribute('d',`M312 38L${DF(312+18*Math.sin(c))} ${DF(38-18*Math.cos(c))}`);DV(E.ha,t>=1?0:1);if(p===2)DV(E.ve,k===2?DTR(q,Q+F,Q+F+.4):0)}}});
}
