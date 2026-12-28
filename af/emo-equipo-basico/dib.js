{
//@@FILE cua_dib.js
//@@FILE cua_osc.js
// Los dibujos de la guía (af/esq/emo_equ.py). El tercero: el mando grueso lleva la tensión cerca de 5 V, y el fino la ajusta
DOS(1,'.oq1');DOS(2,'.oq2');
DIBG('.oq3',(s,P)=>{const E=DE(P),tx=E.lb.querySelector('text'),tv=E.lv.querySelector('text');return {T:[6,4.4],ini:[0,.2],pinta(k,q,dt){const a=k?1:DSU((q-.6)/2),b=k?1:DSU((q-3.1)/1.6),v=(dt||k?(k?5:1.2+(4.6-1.2)*a+.4*b):1.2);DX(E.gr,139,91,-120+110*a);DX(E.fi,187,91,-90+100*b);DTE(tx,DN(v,1));DTE(tv,DN(v*1.004+.01,2));DV(E.lv,k===1?(Math.floor(q*2.2)%2&&q<2?.35:1):1)}}});
}
