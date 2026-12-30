{
//@@FILE cua_dib.js
// Los dibujos de la guía (af/esq/fis_max.py): la rueda baja y gira en cada caso, primero con las fuerzas, después con la energía y después con el cronómetro
for(const p of[1,2])DIBG('.mx'+p,(s,P)=>{const E=DE(P),X=104,A=56,D=70,Q=.9,F=3;return {T:[5,5.2,5.6],ini:[0,.6],pinta(k,q,dt){
 const r=q<.6&&dt?1-DSU(q/.6):0,t=DTR(q,Q,Q+F),h=r||t*t,y=A+D*h;DX(E.ru,X,y,D*h/9*180/Math.PI);E.hi.setAttribute('d',`M${X-9} 8V${DF(y)}`);
 const a=k===0?DTR(q,.3,.7):0;DFL(E.pe,X,y,X,y+34);DX(E.tp,X,y);DFL(E.te,X-9,y,X-9,y-28);for(const e of[E.pe,E.te,E.tp,E.tt])DV(e,a);
 const g=k<2?r?h:t*t:1;DV(E.ba,k<2?1:0);DA(E.ep,{y:22+108*g,height:108*(1-g)});DA(E.er,{y:130-108*g,height:102*g});DA(E.ec,{y:130-6*g,height:6*g});DV(E.cr,k===2?1:0);
 const c=t*300*Math.PI/180;DA(E.se,{d:`M270 66V39A27 27 0 ${c>Math.PI?1:0} 1 ${DF(270+27*Math.sin(c))} ${DF(66-27*Math.cos(c))}Z`,opacity:.4});E.ag.setAttribute('d',`M270 66L${DF(270+27*Math.sin(c))} ${DF(66-27*Math.cos(c))}`);DX(E.ej,X,y);E.ha.setAttribute('d',`M${X-19} 126H${t>=1&&!r?X-9:X+19}`);if(p===2)DV(E.ve,k===2?DTR(q,Q+F,Q+F+.4):0)}}});
}
